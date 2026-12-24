#!/usr/bin/env python3
"""Erzeugt eine Moodle-Kurssicherung (.mbz) mit den ByteBach-Lernpaketen (SCORM 1.2).

Aufbau wie eine von Moodle selbst erstellte Sicherung (Vorlage: Test-Sicherung von Moodle 3.2, die Moodle bis 4.5
in seinen eigenen Tests wiederherstellt). Ein Abschnitt je Reihe, darin ein Lernpaket je Doppelstunde.
Version 13 (21.12.2026): Die Abschnitte sind verborgen (Abschnitt 0 bleibt sichtbar), die Lernpakete darin sind „mit dem
Abschnitt verborgen“ (visible 0, visibleold 1): Blendet die Lehrkraft einen Abschnitt ein, werden alle Lernpakete darin sichtbar –
ein Klick je Reihe statt eines Klicks je Lernpaket. Beim Zusammenführen in einen bestehenden Kurs behält Moodle die Sichtbarkeit
vorhandener Abschnitte; neue Lernpakete in einem schon sichtbaren Abschnitt bleiben verborgen, bis die Lehrkraft sie einblendet.

Aufruf:
  python3 tools/make_mbz.py --name "ByteBach Probe" --out dist/ByteBach-Probe.mbz \
      --abschnitt "Reihe 1: Rechnungen als Objekte" 12.1-E01 12.1-E02 … [--abschnitt "…" …]
Die Pakete kommen aus dist/moodle/WI-<Blatt>.zip (vorher: python3 build.py --moodle …).
Optionen: --im-fenster (Lernpaket in der Moodle-Seite statt im eigenen Fenster), --sichtbar (Abschnitte und Pakete sichtbar)
Standard: eigenes Fenster nach Klick auf „Betreten“ (Klick des Nutzers, daher kein Pop-up-Blocker), Abschnitte verborgen.
"""
import argparse, hashlib, io, json, mimetypes, re, tarfile, time, zipfile
from pathlib import Path
from xml.sax.saxutils import escape
from paketpruefung import pruefe_schuelerpaket

ROOT = Path(__file__).resolve().parent.parent
NULL = "$@NULL@$"
MIME = {"html": "text/html", "htm": "text/html", "js": "application/x-javascript", "css": "text/css", "png": "image/png",
        "jpg": "image/jpeg", "jpeg": "image/jpeg", "webp": "image/webp", "svg": "image/svg+xml", "xml": "application/xml",
        "json": "application/json", "zip": "application/zip",
        "docx": "application/vnd.openxmlformats-officedocument.wordprocessingml.document"}
EMPTY_SHA1 = hashlib.sha1(b"").hexdigest()
INTRO = ("<p>Klicken Sie auf <strong>Betreten</strong>. Das Arbeitsblatt öffnet sich in einem eigenen Fenster. "
         "Ihre Antworten speichert Moodle automatisch.</p>")


def x(v):
    """Wert für XML: None → Moodles NULL-Markierung, sonst maskiert."""
    if v is None:
        return NULL
    return escape(str(v))


def el(tag, v, ind):
    return f"{' ' * ind}<{tag}>{x(v)}</{tag}>"


def mime(name):
    ext = name.rsplit(".", 1)[-1].lower() if "." in name else ""
    return MIME.get(ext) or mimetypes.guess_type(name)[0] or "document/unknown"


def sheet_title(sid):
    if sid == "12.1-BlueJ-Ecke":
        return "Alle Code-Aufgaben aus 12.1 in BlueJ"
    course = (ROOT / "src" / "data" / "course.js").read_text(encoding="utf-8")
    m = re.search(r'"%s":\s*\{\s*titel:\s*"([^"]+)"' % re.escape(sid), course)
    return m.group(1) if m else sid


class Backup:
    def __init__(self, name, popup, visible):
        self.name, self.popup, self.visible = name, popup, visible
        self.now = int(time.time())
        self.files = {}          # Pfad im Archiv → Inhalt (bytes)
        self.pool = {}           # contenthash → bytes
        self.file_recs = []      # Einträge für files.xml
        self.next_file = 1000
        self.sections, self.activities = [], []
        self.course_id, self.course_ctx = 2, 20

    def add_file_rec(self, ctx, component, area, path, name, data, userid=None, source=None):
        fid = self.next_file
        self.next_file += 1
        if name == ".":
            h, size, mt = EMPTY_SHA1, 0, None
        else:
            h, size, mt = hashlib.sha1(data).hexdigest(), len(data), mime(name)
            self.pool[h] = data
        self.file_recs.append(dict(id=fid, contenthash=h, contextid=ctx, component=component, filearea=area, itemid=0, filepath=path,
                                   filename=name, userid=userid, filesize=size, mimetype=mt, status=0, timecreated=self.now,
                                   timemodified=self.now, source=source, author=None, license=None, sortorder=0,
                                   repositorytype=None, repositoryid=None, reference=None))
        return fid

    def add_section(self, number, name):
        sid = 10 + number
        self.sections.append(dict(id=sid, number=number, name=name, seq=[]))
        return self.sections[-1]

    def add_scorm(self, section, zip_path, title):
        n = len(self.activities)
        modid, scormid, ctx, gradeid, sco_org, sco_item = 100 + n, 200 + n, 300 + n, 500 + n, 400 + 2 * n, 401 + 2 * n
        pkg = zip_path.read_bytes()
        z = zipfile.ZipFile(io.BytesIO(pkg))
        manifest = z.read("imsmanifest.xml").decode("utf-8")
        ident = re.search(r'<manifest identifier="([^"]+)"', manifest).group(1)
        org = re.search(r'<organization identifier="([^"]+)"', manifest).group(1)
        item = re.search(r'<item identifier="([^"]+)"', manifest).group(1)
        orgtitle = re.search(r"<organization[^>]*>\s*<title>(.*?)</title>", manifest, re.S).group(1)
        href = re.search(r'adlcp:scormtype="sco" href="([^"]+)"', manifest).group(1)
        fids = [self.add_file_rec(ctx, "mod_scorm", "package", "/", zip_path.name, pkg, userid=2, source=zip_path.name),
                self.add_file_rec(ctx, "mod_scorm", "package", "/", ".", b"", userid=2)]
        dirs = {"/"}
        for info in sorted(z.infolist(), key=lambda i: i.filename):
            if info.is_dir():
                continue
            parts = info.filename.split("/")
            path = "/" + "/".join(parts[:-1]) + ("/" if len(parts) > 1 else "")
            for k in range(1, len(parts)):
                dirs.add("/" + "/".join(parts[:k]) + "/")
            fids.append(self.add_file_rec(ctx, "mod_scorm", "content", path, parts[-1], z.read(info)))
        for d in sorted(dirs):
            fids.append(self.add_file_rec(ctx, "mod_scorm", "content", d, ".", b""))
        self.activities.append(dict(modid=modid, scormid=scormid, ctx=ctx, gradeid=gradeid, section=section, title=title,
                                    ref=zip_path.name, sha1=hashlib.sha1(pkg).hexdigest(), ident=ident, org=org, item=item,
                                    orgtitle=orgtitle, href=href, sco_org=sco_org, sco_item=sco_item, fids=fids))
        section["seq"].append(modid)

    # ---------- XML-Dateien ----------
    def put(self, path, text):
        self.files[path] = text.encode("utf-8")

    def write_activity(self, a):
        d = f"activities/scorm_{a['modid']}"
        P = lambda *ls: "\n".join(ls)
        scorm = [
            ("name", a["title"]), ("scormtype", "local"), ("reference", a["ref"]),
            ("intro", INTRO), ("introformat", 1), ("version", "SCORM_1.2"), ("maxgrade", 100), ("grademethod", 1), ("whatgrade", 0),
            ("maxattempt", 0), ("forcecompleted", 0), ("forcenewattempt", 0), ("lastattemptlock", 0), ("masteryoverride", 1),
            ("displayattemptstatus", 0), ("displaycoursestructure", 0), ("updatefreq", 0), ("sha1hash", a["sha1"]), ("md5hash", ""),
            ("revision", 1), ("launch", a["sco_item"]), ("skipview", 0 if self.popup else 2), ("hidebrowse", 1), ("hidetoc", 3), ("nav", 0),
            ("navpositionleft", -100), ("navpositiontop", -100), ("auto", 0), ("popup", 1 if self.popup else 0),
            ("options", "resizable=1,scrollbars=1,directories=0,location=0,menubar=0,toolbar=0,status=0" if self.popup else ""),
            ("width", 100), ("height", 100 if self.popup else 800), ("timeopen", 0), ("timeclose", 0), ("timemodified", self.now),
            ("completionstatusrequired", 4), ("completionscorerequired", None), ("completionstatusallscos", 0),
            ("displayactivityname", 1), ("autocommit", 0)]
        scoes = [
            dict(id=a["sco_org"], manifest=a["ident"], organization="", parent="/", identifier=a["org"], launch="", scormtype="",
                 title=a["orgtitle"], sortorder=1, data=[]),
            dict(id=a["sco_item"], manifest=a["ident"], organization=a["org"], parent=a["org"], identifier=a["item"], launch=a["href"],
                 scormtype="sco", title=a["orgtitle"], sortorder=2, data=[("isvisible", "true"), ("parameters", "")])]
        sx = []
        for s in scoes:
            datas = "\n".join(f'          <sco_data id="{s["id"] * 10 + i}">\n{el("name", k, 12)}\n{el("value", v, 12)}\n          </sco_data>'
                              for i, (k, v) in enumerate(s["data"]))
            sx.append(P(f'      <sco id="{s["id"]}">', *[el(k, s[k], 8) for k in ("manifest", "organization", "parent", "identifier", "launch", "scormtype", "title", "sortorder")],
                        "        <sco_datas>", *( [datas] if datas else [] ), "        </sco_datas>",
                        "        <seq_ruleconds>\n        </seq_ruleconds>", "        <seq_rolluprules>\n        </seq_rolluprules>",
                        "        <seq_objectives>\n        </seq_objectives>", "        <sco_tracks>\n        </sco_tracks>", "      </sco>"))
        self.put(f"{d}/scorm.xml", P('<?xml version="1.0" encoding="UTF-8"?>',
                                     f'<activity id="{a["scormid"]}" moduleid="{a["modid"]}" modulename="scorm" contextid="{a["ctx"]}">',
                                     f'  <scorm id="{a["scormid"]}">', *[el(k, v, 4) for k, v in scorm], "    <scoes>", *sx, "    </scoes>",
                                     "  </scorm>", "</activity>"))
        vis = 1 if self.visible else 0
        module = [("modulename", "scorm"), ("sectionid", a["section"]["id"]), ("sectionnumber", a["section"]["number"]), ("idnumber", ""),
                  ("added", self.now), ("score", 0), ("indent", 0), ("visible", vis), ("visibleold", 1), ("groupmode", 0),
                  ("groupingid", 0), ("completion", 2), ("completiongradeitemnumber", None), ("completionview", 0),
                  ("completionexpected", 0), ("availability", None), ("showdescription", 0)]
        self.put(f"{d}/module.xml", P('<?xml version="1.0" encoding="UTF-8"?>', f'<module id="{a["modid"]}" version="2016120501">',
                                      *[el(k, v, 2) for k, v in module], "  <tags>\n  </tags>", "</module>"))
        grade = [("categoryid", 1), ("itemname", a["title"]), ("itemtype", "mod"), ("itemmodule", "scorm"), ("iteminstance", a["scormid"]),
                 ("itemnumber", 0), ("iteminfo", None), ("idnumber", ""), ("calculation", None), ("gradetype", 1), ("grademax", "100.00000"),
                 ("grademin", "0.00000"), ("scaleid", None), ("outcomeid", None), ("gradepass", "0.00000"), ("multfactor", "1.00000"),
                 ("plusfactor", "0.00000"), ("aggregationcoef", "0.00000"), ("aggregationcoef2", "0.00000"), ("weightoverride", 0),
                 ("sortorder", 2 + len(self.activities)), ("display", 0), ("decimals", None), ("hidden", 1), ("locked", 0), ("locktime", 0),
                 ("needsupdate", 0), ("timecreated", self.now), ("timemodified", self.now)]
        self.put(f"{d}/grades.xml", P('<?xml version="1.0" encoding="UTF-8"?>', "<activity_gradebook>", "  <grade_items>",
                                      f'    <grade_item id="{a["gradeid"]}">', *[el(k, v, 6) for k, v in grade],
                                      "      <grade_grades>\n      </grade_grades>", "    </grade_item>", "  </grade_items>",
                                      "  <grade_letters>\n  </grade_letters>", "</activity_gradebook>"))
        self.put(f"{d}/inforef.xml", P('<?xml version="1.0" encoding="UTF-8"?>', "<inforef>", "  <fileref>",
                                       *[f"    <file>\n      <id>{f}</id>\n    </file>" for f in a["fids"]], "  </fileref>",
                                       "  <grade_itemref>", f"    <grade_item>\n      <id>{a['gradeid']}</id>\n    </grade_item>",
                                       "  </grade_itemref>", "</inforef>"))
        self.put(f"{d}/calendar.xml", '<?xml version="1.0" encoding="UTF-8"?>\n<events>\n</events>')
        self.put(f"{d}/competencies.xml", '<?xml version="1.0" encoding="UTF-8"?>\n<course_module_competencies>\n  <competencies>\n  </competencies>\n</course_module_competencies>')
        self.put(f"{d}/filters.xml", '<?xml version="1.0" encoding="UTF-8"?>\n<filters>\n  <filter_actives>\n  </filter_actives>\n  <filter_configs>\n  </filter_configs>\n</filters>')
        self.put(f"{d}/grade_history.xml", '<?xml version="1.0" encoding="UTF-8"?>\n<grade_history>\n  <grade_grades>\n  </grade_grades>\n</grade_history>')
        self.put(f"{d}/roles.xml", '<?xml version="1.0" encoding="UTF-8"?>\n<roles>\n  <role_overrides>\n  </role_overrides>\n  <role_assignments>\n  </role_assignments>\n</roles>')

    def write(self, out, shortname):
        P = lambda *ls: "\n".join(ls)
        fname = out.name
        for a in self.activities:
            self.write_activity(a)
        for s in self.sections:
            d = f"sections/section_{s['id']}"
            self.put(f"{d}/section.xml", P('<?xml version="1.0" encoding="UTF-8"?>', f'<section id="{s["id"]}">', el("number", s["number"], 2),
                                           el("name", s["name"], 2), el("summary", "", 2), el("summaryformat", 1, 2),
                                           el("sequence", ",".join(str(m) for m in s["seq"]), 2), el("visible", 1 if (s["number"] == 0 or self.visible) else 0, 2),
                                           el("availabilityjson", None, 2), "</section>"))
            self.put(f"{d}/inforef.xml", '<?xml version="1.0" encoding="UTF-8"?>\n<inforef>\n</inforef>')
        course = [("shortname", shortname), ("fullname", self.name), ("idnumber", ""), ("summary", ""), ("summaryformat", 1),
                  ("format", "topics"), ("showgrades", 1), ("newsitems", 0), ("startdate", self.now), ("enddate", 0), ("marker", 0),
                  ("maxbytes", 0), ("legacyfiles", 0), ("showreports", 0), ("visible", 1), ("groupmode", 0), ("groupmodeforce", 0),
                  ("defaultgroupingid", 0), ("lang", ""), ("theme", ""), ("timecreated", self.now), ("timemodified", self.now),
                  ("requested", 0), ("enablecompletion", 1), ("completionnotify", 0), ("numsections", max(s["number"] for s in self.sections)),
                  ("hiddensections", 0), ("coursedisplay", 0)]
        self.put("course/course.xml", P('<?xml version="1.0" encoding="UTF-8"?>', f'<course id="{self.course_id}" contextid="{self.course_ctx}">',
                                        *[el(k, v, 2) for k, v in course], '  <category id="1">', el("name", "Miscellaneous", 4),
                                        el("description", None, 4), "  </category>", "  <tags>\n  </tags>", "</course>"))
        self.put("course/inforef.xml", '<?xml version="1.0" encoding="UTF-8"?>\n<inforef>\n</inforef>')
        self.put("course/roles.xml", '<?xml version="1.0" encoding="UTF-8"?>\n<roles>\n  <role_overrides>\n  </role_overrides>\n  <role_assignments>\n  </role_assignments>\n</roles>')
        self.put("course/enrolments.xml", '<?xml version="1.0" encoding="UTF-8"?>\n<enrolments>\n  <enrols>\n  </enrols>\n</enrolments>')
        self.put("course/calendar.xml", '<?xml version="1.0" encoding="UTF-8"?>\n<events>\n</events>')
        self.put("course/competencies.xml", '<?xml version="1.0" encoding="UTF-8"?>\n<course_competencies>\n  <competencies>\n  </competencies>\n  <user_competencies>\n  </user_competencies>\n</course_competencies>')
        self.put("course/filters.xml", '<?xml version="1.0" encoding="UTF-8"?>\n<filters>\n  <filter_actives>\n  </filter_actives>\n  <filter_configs>\n  </filter_configs>\n</filters>')
        for f, t in (("completion.xml", "<course_completion>\n</course_completion>"), ("groups.xml", "<groups>\n  <groupings>\n  </groupings>\n</groups>"),
                     ("outcomes.xml", "<outcomes_definition>\n</outcomes_definition>"), ("questions.xml", "<question_categories>\n</question_categories>"),
                     ("roles.xml", "<roles_definition>\n</roles_definition>"), ("scales.xml", "<scales_definition>\n</scales_definition>")):
            self.put(f, '<?xml version="1.0" encoding="UTF-8"?>\n' + t)
        fx = []
        for r in self.file_recs:
            fx.append(P(f'  <file id="{r["id"]}">', *[el(k, r[k], 4) for k in ("contenthash", "contextid", "component", "filearea", "itemid",
                        "filepath", "filename", "userid", "filesize", "mimetype", "status", "timecreated", "timemodified", "source", "author",
                        "license", "sortorder", "repositorytype", "repositoryid", "reference")], "  </file>"))
        self.put("files.xml", P('<?xml version="1.0" encoding="UTF-8"?>', "<files>", *fx, "</files>"))
        # moodle_backup.xml
        acts = [P("        <activity>", el("moduleid", a["modid"], 10), el("sectionid", a["section"]["id"], 10), el("modulename", "scorm", 10),
                  el("title", a["title"], 10), el("directory", f"activities/scorm_{a['modid']}", 10), "        </activity>") for a in self.activities]
        secs = [P("        <section>", el("sectionid", s["id"], 10), el("title", s["name"] or s["number"], 10),
                  el("directory", f"sections/section_{s['id']}", 10), "        </section>") for s in self.sections]
        root = [("filename", fname), ("imscc11", 0), ("users", 0), ("anonymize", 0), ("role_assignments", 0), ("activities", 1), ("blocks", 1),
                ("filters", 1), ("comments", 0), ("badges", 0), ("calendarevents", 1), ("userscompletion", 0), ("logs", 0),
                ("grade_histories", 0), ("questionbank", 1), ("groups", 1), ("competencies", 1)]
        st = [P("      <setting>", el("level", "root", 8), el("name", k, 8), el("value", v, 8), "      </setting>") for k, v in root]
        for s in self.sections:
            for suf, v in (("included", 1), ("userinfo", 0)):
                st.append(P("      <setting>", el("level", "section", 8), el("section", f"section_{s['id']}", 8),
                            el("name", f"section_{s['id']}_{suf}", 8), el("value", v, 8), "      </setting>"))
            for a in [a for a in self.activities if a["section"] is s]:
                for suf, v in (("included", 1), ("userinfo", 0)):
                    st.append(P("      <setting>", el("level", "activity", 8), el("activity", f"scorm_{a['modid']}", 8),
                                el("name", f"scorm_{a['modid']}_{suf}", 8), el("value", v, 8), "      </setting>"))
        info = [("name", fname), ("moodle_version", "2016120504.02"), ("moodle_release", "3.2.4+ (Build: 20170720)"), ("backup_version", 2016120500),
                ("backup_release", "3.2"), ("backup_date", self.now), ("mnet_remoteusers", 0), ("include_files", 1),
                ("include_file_references_to_external_content", 0), ("original_wwwroot", "https://bytebach.example"),
                ("original_site_identifier_hash", hashlib.md5(b"ByteBach").hexdigest()), ("original_course_id", self.course_id),
                ("original_course_format", "topics"), ("original_course_fullname", self.name), ("original_course_shortname", shortname),
                ("original_course_startdate", self.now), ("original_course_enddate", 0), ("original_course_contextid", self.course_ctx),
                ("original_system_contextid", 1)]
        self.put("moodle_backup.xml", P('<?xml version="1.0" encoding="UTF-8"?>', "<moodle_backup>", "  <information>",
                                        *[el(k, v, 4) for k, v in info], "    <details>",
                                        f'      <detail backup_id="{hashlib.md5(fname.encode()).hexdigest()}">', el("type", "course", 8),
                                        el("format", "moodle2", 8), el("interactive", 1, 8), el("mode", 10, 8), el("execution", 1, 8),
                                        el("executiontime", 0, 8), "      </detail>", "    </details>", "    <contents>", "      <activities>",
                                        *acts, "      </activities>", "      <sections>", *secs, "      </sections>", "      <course>",
                                        el("courseid", self.course_id, 8), el("title", shortname, 8), el("directory", "course", 8), "      </course>",
                                        "    </contents>", "    <settings>", *st, "    </settings>", "  </information>", "</moodle_backup>"))
        self.put("moodle_backup.log", "")
        for h, data in self.pool.items():
            self.files[f"files/{h[:2]}/{h}"] = data
        # .ARCHIVE_INDEX wie bei Moodle (Liste aller Einträge), dann alles als tar.gz
        names = sorted(self.files)
        dirs = sorted({"/".join(n.split("/")[:k]) + "/" for n in names for k in range(1, len(n.split("/")))})
        idx = [f"Moodle archive file index. Count: {len(names) + len(dirs)}"]
        for e in sorted(dirs + names):
            idx.append(f"{e}\td\t0\t?" if e.endswith("/") else f"{e}\tf\t{len(self.files[e])}\t{self.now}")
        self.files[".ARCHIVE_INDEX"] = ("\n".join(idx) + "\n").encode("utf-8")
        out.parent.mkdir(parents=True, exist_ok=True)
        with tarfile.open(out, "w:gz") as tar:
            for n in [".ARCHIVE_INDEX"] + dirs + names:
                ti = tarfile.TarInfo(n.rstrip("/") if n.endswith("/") else n)
                ti.mtime = self.now
                if n.endswith("/"):
                    ti.type, ti.mode = tarfile.DIRTYPE, 0o755
                    tar.addfile(ti)
                else:
                    data = self.files[n]
                    ti.size, ti.mode = len(data), 0o644
                    tar.addfile(ti, io.BytesIO(data))
        return out


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--name", default="ByteBach")
    ap.add_argument("--kurz", default="bytebach")
    ap.add_argument("--out", default=str(ROOT / "dist" / "ByteBach.mbz"))
    ap.add_argument("--pakete", default=str(ROOT / "dist" / "moodle"))
    ap.add_argument("--im-fenster", action="store_true", help="Lernpaket in der Moodle-Seite statt im eigenen Fenster")
    ap.add_argument("--sichtbar", action="store_true")
    ap.add_argument("--abschnitt", nargs="+", action="append", required=True, metavar=("NAME", "BLATT"))
    a = ap.parse_args()
    b = Backup(a.name, not a.im_fenster, a.sichtbar)
    b.add_section(0, None)
    for i, (name, *ids) in enumerate(a.abschnitt, start=1):
        s = b.add_section(i, name)
        for sid in ids:
            if sid == "LEER":
                continue  # Platzhalter: Abschnitt ohne Pakete (für Teildateien mit gleicher Nummerierung)
            pruefe_schuelerpaket(Path(a.pakete) / f"WI-{sid}.zip")
            b.add_scorm(s, Path(a.pakete) / f"WI-{sid}.zip", f"{sid} {sheet_title(sid)}")
    out = b.write(Path(a.out), a.kurz)
    print("Sicherung:", out, f"{out.stat().st_size // 1024} KB,", len(b.activities), "Lernpakete,", len(b.file_recs), "Dateieinträge")


if __name__ == "__main__":
    main()
