#!/usr/bin/env python3
"""Übernimmt die Word-Materialien (Unterrichtsmaterialien + Lösungen) in die Lernplattform.

Für jedes Blatt entstehen
  src/data/auto/<ID>.js      Inhalte für Lernende (Situation, Ziel, Einstieg, Information, Aufgaben, Reflexion)
  src/data/auto/<ID>.lk.js   nur Lehrkraft (Notiz mit Ablauf, Aufgabenpool für Überprüfungen)
  src/img/doc/<ID>-<n>.*     Abbildungen aus dem Word-Dokument

Blätter mit einer handgemachten Datei in src/data/ werden übersprungen.
Prüfbare Aufgaben entstehen automatisch, wenn es sicher geht: kurze Antworten aus der Lösung,
Lückencode mit „Die Lücken der Reihe nach“, Wertetabellen mit gleich großer Lösungstabelle,
Fehlersuche mit „Zeile n“ in der Lösung, SQL mit Lösungsabfrage.
"""
import json, re, sys
from pathlib import Path
import docx
from docx.oxml.ns import qn

ROOT = Path(__file__).resolve().parent.parent
SRC = ROOT / "src"
OUT = SRC / "data" / "auto"
IMGDIR = SRC / "img" / "doc"
A_NS = "{http://schemas.openxmlformats.org/drawingml/2006/main}"
R_EMBED = "{http://schemas.openxmlformats.org/officeDocument/2006/relationships}embed"

# ---------------------------------------------------------------- Hilfen fürs XML
def style(el):
    ppr = el.find(qn("w:pPr"))
    st = ppr.find(qn("w:pStyle")) if ppr is not None else None
    return st.get(qn("w:val")) if st is not None else ""


def fill(el):
    ppr = el.find(qn("w:pPr"))
    if ppr is not None and ppr.find(qn("w:shd")) is not None:
        return ppr.find(qn("w:shd")).get(qn("w:fill")) or ""
    return ""


def tblfill(el):
    for s in el.iter(qn("w:shd")):
        f = s.get(qn("w:fill"))
        if f and f not in ("auto",):
            return f
    return ""


def run_parts(el):
    """Liefert [(text, code, bold)] in Dokumentreihenfolge."""
    parts = []
    for r in el.iter(qn("w:r")):
        rpr = r.find(qn("w:rPr"))
        code = bold = False
        if rpr is not None:
            f = rpr.find(qn("w:rFonts"))
            if f is not None and "consolas" in (f.get(qn("w:ascii")) or "").lower():
                code = True
            b = rpr.find(qn("w:b"))
            if b is not None and (b.get(qn("w:val")) or "true") not in ("0", "false"):
                bold = True
        s = ""
        for c in r:
            if c.tag == qn("w:t"):
                s += c.text or ""
            elif c.tag in (qn("w:br"), qn("w:cr")):
                s += "\n"
            elif c.tag == qn("w:tab"):
                s += "\t"
            elif c.tag == qn("w:noBreakHyphen"):
                s += "-"
        if s:
            parts.append((s, code, bold))
    return parts


def plain(el):
    return "".join(p[0] for p in run_parts(el))


def markup(el, parts=None):
    """Text mit `Code` und **fett** für die Plattform."""
    parts = run_parts(el) if parts is None else parts
    out, cur = [], None
    for s, code, bold in parts:
        key = ("c" if code else "b" if bold else "")
        if cur and cur[0] == key:
            cur[1] += s
        else:
            cur = [key, s]
            out.append(cur)
    res = ""
    for key, s in out:
        s = s.replace("\t", " ")
        if not s.strip() or key == "":
            res += s
        elif key == "c":
            lead = s[: len(s) - len(s.lstrip())]
            trail = s[len(s.rstrip()):]
            res += lead + "`" + s.strip().replace("`", "'") + "`" + trail
        else:
            lead = s[: len(s) - len(s.lstrip())]
            trail = s[len(s.rstrip()):]
            res += lead + "**" + s.strip() + "**" + trail
    return res.replace("****", "").strip()


def is_mono(el):
    parts = run_parts(el)
    return bool(parts) and all(c for s, c, b in parts if s.strip())


def images(el):
    return [b.get(R_EMBED) for b in el.iter(A_NS + "blip") if b.get(R_EMBED)]


def cell_markup(tc):
    return "\n".join(markup(p) for p in tc.iter(qn("w:p")) if plain(p).strip())


def table_rows(tbl):
    rows = []
    for tr in tbl.findall(qn("w:tr")):
        rows.append([cell_markup(tc) for tc in tr.findall(qn("w:tc"))])
    return rows


def strip_label(m, labels):
    """Entfernt ein fettes Etikett wie „Merke:“ am Anfang. Gibt (Titel, Rest) zurück."""
    mm = re.match(r"^\*\*([^*]{1,40}?):\s*\*\*\s*(.*)$", m, re.S) or re.match(r"^\*\*([^*:]{1,40}?):\s*(.*?)\*\*(.*)$", m, re.S)
    if mm and any(mm.group(1).startswith(l) for l in labels):
        if mm.lastindex == 3:
            rest = ("**" + mm.group(2) + "**" if mm.group(2).strip() else "") + mm.group(3)
            return mm.group(1), rest.strip()
        return mm.group(1), mm.group(2).strip()
    mm = re.match(r"^(" + "|".join(labels) + r")[^:]{0,30}:\s*(.*)$", m, re.S)
    if mm:
        return m.split(":")[0].strip("* "), mm.group(2).strip()
    return None, m


# ---------------------------------------------------------------- Abschnitte finden
def split_sections(doc, prefix=""):
    kids = list(doc.element.body)
    secs, start = [], 0
    for i, el in enumerate(kids):
        last = i == len(kids) - 2 and kids[-1].tag == qn("w:sectPr")
        ppr = el.find(qn("w:pPr")) if el.tag == qn("w:p") else None
        if (ppr is not None and ppr.find(qn("w:sectPr")) is not None) or last:
            secs.append(kids[start:i + 1])
            start = i + 1
    out = {}
    for n, els in enumerate(secs):
        sid = None
        for el in els[:4]:
            m = re.search(r"Material (1[23]\.[12]-[A-Z]\d*b?)\b", plain(el))
            if m:
                sid = m.group(1)
                break
        title = plain(els[0])
        if sid is None:
            half = re.search(r"1[23]\.[12]", plain(els[0]) + prefix)
            if "Datenblatt" in title:
                sid = prefix + "-D"
            elif n == 0:
                sid = prefix + "-Uebersicht"
            else:
                continue
        out[sid] = els
    return out


# ---------------------------------------------------------------- Blöcke bauen
BOX = {"DEEAF6": "merke", "FFF4D6": "achtung", "E9F1E4": "tipp", "EDEDED": "bluej"}


class Builder:
    def __init__(self, doc, sid):
        self.doc, self.sid, self.nimg = doc, sid, 0

    def pic(self, rid):
        part = self.doc.part.related_parts.get(rid)
        if part is None:
            return None
        ext = Path(part.partname).suffix or ".png"
        self.nimg += 1
        name = f"{self.sid}-{self.nimg}{ext}"
        (IMGDIR / name).write_bytes(part.blob)
        return {"t": "pic", "src": "img/doc/" + name, "alt": f"Abbildung {self.nimg} zu {self.sid}", "key": f"P{self.nimg}"}

    def blocks(self, els):
        """Wandelt eine Folge von Elementen in Darstellungsblöcke um (ohne Aufgabenlogik)."""
        out = []
        for el in els:
            b = self.block(el)
            if not b:
                continue
            prev = out[-1] if out else None
            if b["t"] == "li" and prev and prev["t"] == "ul":
                prev["items"].append(b["x"]); continue
            if b["t"] == "li":
                out.append({"t": "ul", "items": [b["x"]]}); continue
            if b["t"] == "code" and prev and prev["t"] == "code" and not prev.get("out"):
                prev["code"] += "\n" + b["code"]; continue
            if b["t"] == "box" and prev and prev["t"] == "box" and prev["kind"] == b["kind"] == "bluej" and not b.get("title"):
                prev.setdefault("items", []).append(b["x"]); continue
            if b["t"] == "out" and prev and prev["t"] == "code" and not prev.get("out") and not b.get("title"):
                prev["out"] = b["x"]; continue
            out.append(b)
        for b in out:  # Kästen mit mehreren Zeilen: erste Zeile als Text, Rest als Liste
            if b["t"] == "box" and b.get("items") and b.get("x"):
                b["items"].insert(0, b.pop("x"))
        return out

    def block(self, el):
        if el.tag == qn("w:tbl"):
            rows = table_rows(el)
            if not rows or not any(any(c.strip() for c in r) for r in rows):
                return {"t": "answer"}
            if "Name:" in rows[0][0]:
                return None
            if len(rows) == 1 and len(rows[0]) == 1:
                return {"t": "p", "x": rows[0][0]}
            return {"t": "table", "head": rows[0], "rows": rows[1:]}
        if el.tag != qn("w:p"):
            return None
        rids = images(el)
        if rids:
            return self.pic(rids[0])
        txt = plain(el)
        if not txt.strip():
            return None
        f, st = fill(el), style(el)
        if f == "F2F2F2" or (is_mono(el) and "\n" in txt and f not in ("FFFFFF",) and re.search(r"[;{}]\s*$|^\s*(public|import|class|int|double|String|if|while|for|SELECT|INSERT|UPDATE|DELETE|CREATE)\b", txt, re.M)):
            return {"t": "code", "code": txt.replace("\t", "    ").rstrip()}
        if re.match(r"^\s*Ausgabe im Terminal[^:]*:", txt):
            label, rest = txt.split(":", 1)
            return {"t": "out", "x": rest.lstrip("\n").rstrip(), "title": label.strip() if label.strip() != "Ausgabe im Terminal" else None}
        if is_mono(el):
            return {"t": "out", "x": txt.rstrip()}
        m = markup(el)
        if f in BOX:
            kind = BOX[f]
            title, rest = strip_label(m, ["Merke", "Achtung", "Tipp", "BlueJ", "Werkzeug", "Hinweis"])
            if kind == "bluej" and title and title.startswith("Werkzeug"):
                kind = "tipp"
            b = {"t": "box", "kind": kind, "x": rest}
            if title and title not in ("Merke", "Achtung", "Tipp", "BlueJ"):
                b["title"] = title
            return b
        if st.startswith("ListParagraph"):
            return {"t": "li", "x": m}
        return {"t": "p", "x": m}


# ---------------------------------------------------------------- Lösungen lesen
def read_solutions(doc_l):
    """Je Blatt: Notiz, Einstieg, Aufgabenlösungen, Reflexion."""
    kids = list(doc_l.element.body)
    res, cur, part, task = {}, None, None, None
    for el in kids:
        t = plain(el) if el.tag == qn("w:p") else ""
        st = style(el) if el.tag == qn("w:p") else ""
        m = re.search(r"Material (1[23]\.[12]-[A-Z]\d*b?)\b", t)
        if m:
            cur = res.setdefault(m.group(1), {"notiz": [], "einstieg": [], "tasks": {}, "reflexion": [], "order": []})
            part, task = None, None
            continue
        if cur is None:
            continue
        if st == "Heading1":
            cur, part = None, None
            continue
        if st == "Heading2":
            part = "notiz" if "Notiz" in t else "loes"
            task = None
            continue
        if st == "Heading3":
            if "Wiederholung" in t or "Aufwärmen" in t:
                part, task = "einstieg", None
            elif "Reflexion" in t:
                part, task = "reflexion", None
            else:
                part, task = "loes", None
            continue
        if part == "notiz":
            cur["notiz"].append(el)
        elif part == "einstieg":
            cur["einstieg"].append(el)
        elif part == "reflexion":
            cur["reflexion"].append(el)
        elif part == "loes":
            mm = re.match(r"^\s*(?:Aufgaben?|Station(?:en)?)\s+(\d+)((?:\s*(?:,|und|bis)\s*(?:Aufgabe\s*|Station\s*)?\d+)*)\s*:", t)
            if mm:
                nums = [mm.group(1)] + re.findall(r"\d+", mm.group(2))
                if "bis" in mm.group(2) and len(nums) == 2:
                    nums = [str(i) for i in range(int(nums[0]), int(nums[1]) + 1)]
                task = {"els": [el], "nums": nums}
                for n in nums:
                    cur["tasks"][n] = task
                continue
            if task is not None:
                task["els"].append(el)
    return res


def strip_aufgabe_label(m):
    return re.sub(r"^\*\*(?:Aufgaben?|Station(?:en)?)\s+\d+[^:]*:\s*\*\*\s*|^\*\*(?:Aufgaben?|Station(?:en)?)\s+\d+[^:]*:\s*|^(?:Aufgaben?|Station(?:en)?)\s+\d+[^:]*:\s*", "", m).strip()


def per_item_answers(text):
    """„a) wahr, b) falsch (…)“ → {'a': 'wahr', 'b': 'falsch'} (nur der Kern ohne Erklärung)."""
    ans = {}
    pat = re.compile(r"(?:^|[\s,;(])([a-h])\)\s*")
    pos = [(m.group(1), m.end(), m.start()) for m in pat.finditer(text)]
    letters = [p[0] for p in pos]
    if len(pos) < 2 or letters != sorted(letters) or letters[0] != "a":
        return ans
    for i, (l, s, _) in enumerate(pos):
        e = pos[i + 1][2] if i + 1 < len(pos) else len(text)
        a = text[s:e].strip().rstrip(",;")
        ans[l] = a
    return ans


def core(a):
    """Kurze, prüfbare Antwort? Gibt den Kern zurück oder None."""
    a = re.sub(r"\s*\(.*?\)\s*", " ", a).strip()
    a = re.split(r"\.\s+(?=[A-ZÄÖÜ])|\. Erklärung|: ", a)[0].strip().rstrip(".").strip()
    a = a.replace("`", "").replace("**", "")
    if not a or len(a) > 28 or len(a.split()) > 3:
        return None
    if re.search(r"\b(dann|weil|denn|und|oder|bzw)\b", a):
        return None
    return a


def accept_for(a):
    acc = [a]
    low = a.lower()
    if low in ("wahr", "true"):
        acc += ["wahr", "true", "w", "richtig"]
    if low in ("falsch", "false"):
        acc += ["falsch", "false", "f"]
    m = re.fullmatch(r"-?\d+(?:[.,]\d+)?", a)
    return acc, (float(a.replace(",", ".")) if m else None)


# ---------------------------------------------------------------- ein Blatt umwandeln
SQL_RE = re.compile(r"^\s*(PRAGMA[^;]*;\s*)?(SELECT|INSERT|UPDATE|DELETE|CREATE|DROP)\b", re.I)


def convert_sheet(sid, els, sol, doc, doc_l, half):
    B = Builder(doc, sid)
    BL = Builder(doc_l, sid + "-L")
    sheet = {"auto": True, "situation": "", "ziel": "", "einstieg": [], "info": [], "aufgaben": [], "reflexion": None}
    phase, info_sec, tier, task, item = "start", None, "basis", None, None
    pending_blocks = []

    def flush_info(blocks):
        nonlocal info_sec
        if info_sec is None:
            info_sec = {"title": "Information", "blocks": []}
            sheet["info"].append(info_sec)
        info_sec["blocks"].extend(blocks)

    i = 0
    title = plain(els[0])
    for el in els[1:]:
        t = plain(el) if el.tag == qn("w:p") else ""
        st = style(el) if el.tag == qn("w:p") else ""
        if el.tag == qn("w:p") and re.search(r"^Material 1[23]\.", t):
            bz = re.search(r"Bezug:\s*(Bildungsplan.*)$", t)
            if bz:
                sheet["bezug"] = bz.group(1).strip()
            continue
        if el.tag == qn("w:p") and fill(el) == "F3F6FA" and phase == "start":
            m = markup(el)
            if t.startswith("Situation"):
                sheet["situation"] = re.sub(r"^\*\*Situation:\s*\*\*\s*|^\*\*Situation:\*\*\s*|^Situation:\s*", "", m).strip()
            elif t.startswith("Ziel"):
                sheet["ziel"] = re.sub(r"^\*\*Ziel:\s*\*\*\s*|^\*\*Ziel:\*\*\s*|^Ziel:\s*", "", m).strip()
            continue
        if st == "Heading2":
            if re.match(r"Wiederholung|Aufwärmen", t):
                phase = "E"
            elif t.startswith("Information"):
                phase, info_sec = "I", None
                sub = t.split(":", 1)[1].strip() if ":" in t else ""
                if sub:
                    info_sec = {"title": sub, "blocks": []}; sheet["info"].append(info_sec)
            elif t.startswith("Aufgaben"):
                phase = "A"
            elif t.startswith("Reflexion"):
                phase = "R"
            else:  # Sonderblätter: jede Überschrift wird ein Informationsabschnitt
                phase = "I"
                info_sec = {"title": t.strip(), "blocks": []}
                sheet["info"].append(info_sec)
            task, item = None, None
            continue
        if st == "Heading3":
            if phase == "I" or phase == "start":
                phase = "I"
                info_sec = {"title": re.sub(r"^\d+\.\s*", "", t.strip()), "blocks": []}
                sheet["info"].append(info_sec)
            elif phase == "A":
                low = t.lower()
                tier = "basis" if "basis" in low else "experte" if "experte" in low else "standard"
                task, item = None, None
            continue
        if el.tag == qn("w:tbl") and "".join(x.text or "" for x in el.iter(qn("w:t"))).strip().startswith("Name:"):
            continue
        if phase == "start" and el.tag == qn("w:p") and not t.strip() and el.find(".//" + qn("w:drawing")) is None:
            continue
        if phase == "start" and st != "Heading1":
            phase = "I"
        b = B.block(el)
        if b is None:
            continue
        if phase in ("E", "R"):
            target = sheet["einstieg"] if phase == "E" else None
            if b["t"] == "answer":
                if phase == "E" and item is not None:
                    item["type"] = "open"
                continue
            if phase == "E":
                mm = re.match(r"^\s*([a-h])\)\s*", t) if b["t"] == "p" else None
                if mm:
                    item = {"id": mm.group(1), "type": "open", "lbl": mm.group(1), "q": re.sub(r"^(\*\*)?[a-h]\)(\*\*)?\s*", "", b["x"]).replace("****", "").strip("* ") if b["x"].startswith("**") and b["x"].count("**") == 2 else re.sub(r"^(\*\*)?[a-h]\)(\*\*)?\s*", "", b["x"])}
                    item["q"] = re.sub(r"^\*\*\s*", "**", item["q"]) if item["q"].startswith("**") else item["q"]
                    sheet["einstieg"].append(item)
                else:
                    if sheet["einstieg"] and item is not None:
                        item.setdefault("blocks", []).append(b)
                    else:
                        sheet.setdefault("einstiegIntro", []).append(b)
            else:
                if sheet["reflexion"] is None and b["t"] == "p":
                    sheet["reflexion"] = {"q": b["x"], "a": ""}
                elif sheet["reflexion"] is not None:
                    sheet["reflexion"].setdefault("blocks", []).append(b)
            continue
        if phase == "I":
            if b["t"] == "answer":
                flush_info([{"t": "ask", "key": f"I{len(sheet['info'])}-{len(info_sec['blocks']) if info_sec else 0}"}])
                continue
            flush_info(B.blocks([el]) if b["t"] != "li" else [{"t": "ul", "items": [b["x"]]}])
            # Listen zusammenführen
            blks = info_sec["blocks"]
            if len(blks) >= 2 and blks[-1]["t"] == "ul" and blks[-2]["t"] == "ul":
                x = blks.pop()["items"]; blks[-1]["items"].extend(x)
            if len(blks) >= 2 and blks[-1]["t"] == "out" and blks[-2]["t"] == "code" and not blks[-2].get("out") and not blks[-1].get("title"):
                x = blks.pop()["x"]; blks[-1]["out"] = x
            if len(blks) >= 2 and blks[-1]["t"] == "box" and blks[-2]["t"] == "box" and blks[-1]["kind"] == blks[-2]["kind"] == "bluej" and not blks[-1].get("title"):
                x = blks.pop()["x"]; blks[-1].setdefault("items", []).append(x)
            continue
        if phase == "A":
            mm = re.match(r"^\s*(Aufgabe|Station)\s+(\d+)\s*[–-]\s*", t) if b["t"] == "p" else None
            if mm:
                m = b["x"]
                mt = re.match(r"^\*\*(?:Aufgabe|Station)\s+\d+\s*[–-]\s*(.+?)\*\*\s*(.*)$", m, re.S)
                if mt:
                    ttl, rest = mt.group(1).strip(), mt.group(2).strip()
                else:
                    raw = re.sub(r"^\s*(?:Aufgabe|Station)\s+\d+\s*[–-]\s*", "", t)
                    ttl, rest = raw.split(".")[0], m
                ttl = ttl.rstrip(".").strip()
                if not mt and ". " in raw:
                    ttl = raw.split(". ")[0]
                task = {"id": "A" + mm.group(2), "nr": mm.group(2), "tier": tier, "title": ttl, "x": rest, "items": []}
                if mm.group(1) == "Station":
                    task["kind"] = "Station"
                sheet["aufgaben"].append(task)
                item = None
                continue
            if task is None:
                task = {"id": "A0", "nr": "0", "tier": tier, "title": "Arbeitsauftrag", "x": "", "items": []}
                sheet["aufgaben"].append(task)
            if b["t"] == "answer":
                if item is not None and item.get("type") == "pending":
                    item["type"] = "open"
                elif item is not None and item.get("type") == "open" and task["items"] and task["items"][-1] is item:
                    item["boxes"] = item.get("boxes", 1) + 1
                else:
                    item = {"id": "f" + str(len(task["items"]) + 1), "type": "open", "q": ""}
                    task["items"].append(item)
                continue
            mi = re.match(r"^\s*([a-h])\)\s*", t) if b["t"] in ("p", "box") else None
            if mi:
                q = re.sub(r"^(\*\*)?[a-h]\)\s*", lambda x: "**" if x.group(1) else "", b["x"]).replace("****", "")
                item = {"id": mi.group(1), "type": "pending", "lbl": mi.group(1), "q": q.strip()}
                task["items"].append(item)
                continue
            if b["t"] == "pic":
                b = b
            if b["t"] == "li" and task["items"] and task["items"][-1]["type"] == "show" and task["items"][-1]["blocks"][-1]["t"] == "ul":
                task["items"][-1]["blocks"][-1]["items"].append(b["x"]); continue
            if b["t"] == "out" and task["items"] and task["items"][-1]["type"] == "show" and task["items"][-1]["blocks"][-1]["t"] == "code" and not task["items"][-1]["blocks"][-1].get("out") and not b.get("title"):
                task["items"][-1]["blocks"][-1]["out"] = b["x"]; continue
            blk = {"t": "ul", "items": [b["x"]]} if b["t"] == "li" else b
            task["items"].append({"id": "s" + str(len(task["items"]) + 1), "type": "show", "blocks": [blk]})
            item = None
    for t in sheet["aufgaben"]:
        for it in t["items"]:
            if it["type"] == "pending":
                it["type"] = "open"
    if not sheet["info"]:
        sheet["info"] = [{"title": "Information", "blocks": []}]
    if not sheet["situation"]:
        sheet.pop("situation")
    from motive import bild as _bild
    if _bild(sid):
        sheet["bild"] = _bild(sid)
    # ------------------------------------------------ Lösungen zuordnen
    lk = {"auto": True, "ablauf": [], "qa": [], "pool": []}
    if sol:
        notiz = BL.blocks(sol["notiz"])
        parse_notiz(sol["notiz"], lk)
        if sol["einstieg"]:
            eb = BL.blocks(sol["einstieg"])
            sheet["einstiegLsg"] = eb
            first = plain(sol["einstieg"][0])
            ans = per_item_answers(first)
            for it in sheet["einstieg"]:
                a = ans.get(it.get("id"))
                c = core(a) if a else None
                if c:
                    acc, num = accept_for(c)
                    it["type"] = "field"
                    if num is not None:
                        it["num"] = num
                    else:
                        it["accept"] = acc
        if sol["reflexion"] and sheet["reflexion"]:
            sheet["reflexion"]["a"] = " ".join(markup(e) for e in sol["reflexion"] if e.tag == qn("w:p") and plain(e).strip())
        for t in sheet["aufgaben"]:
            s = sol["tasks"].get(t["nr"])
            if not s:
                continue
            blocks = BL.blocks(s["els"])
            if blocks and blocks[0]["t"] in ("p", "box"):
                blocks[0]["x"] = strip_aufgabe_label(blocks[0]["x"])
                if not blocks[0]["x"]:
                    blocks.pop(0)
            if len(s["nums"]) > 1:
                blocks.insert(0, {"t": "p", "x": "*Gemeinsame Lösung für die Aufgaben " + ", ".join(s["nums"]) + ".*".replace("*", "")})
            t["solution"] = blocks
            enrich_task(t, s, blocks, half)
    if not sheet["reflexion"]:
        sheet["reflexion"] = {"q": "Was war heute für Sie neu, und was ist noch unklar?", "a": "Individuelle Antwort."}
    return sheet, lk


def parse_notiz(els, lk):
    """Lehrkraft-Notiz: Ziel, Ablauf mit Minuten, Kopien, Vorbereitung, Stolpersteine, weitere Hinweise."""
    weitere = []
    for el in els:
        t = plain(el).strip()
        if not t or t.startswith("Hinweis zum Wiki") or "Wiki" in t.split(":")[0]:
            continue
        m = re.match(r"^(\d+)\.\s*(.+?)\s*\((\d+)\s*Min\.?\)\s*[.:]?\s*(.*)$", t)
        if m:
            name = m.group(2).strip()
            so = "Einzelarbeit / Partnerarbeit" if re.search(r"Wiederholung|Arbeit|Aufwärm|Station|Training", name) else "Plenum" if re.search(r"Information|Sicherung|Einstieg|Rückgabe", name) else "Plenum / Einzelarbeit"
            xx = re.sub(r"^[,;.:\s]+", "", m.group(4)).strip()
            xx = xx[:1].upper() + xx[1:]
            lk["ablauf"].append({"l": name, "m": int(m.group(3)), "so": so, "x": xx})
            continue
        key = t.split(":", 1)[0].strip()
        val = markup(el)
        val = re.sub(r"^\*\*" + re.escape(key) + r":\s*\*\*\s*|^\*\*" + re.escape(key) + r":\*\*\s*|^" + re.escape(key) + r":\s*", "", val).strip()
        if key == "Ziel":
            lk["ziel"] = val
        elif key == "Kopien":
            lk["kopien"] = val
        elif key == "Vorbereitung":
            lk["vorbereitung"] = val
        elif key == "Stolpersteine":
            lk["stolpersteine"] = val
        elif key == "Ablauf":
            continue
        else:
            weitere.append(("**" + key + ":** " + val) if ":" in t else val)
    if weitere:
        lk["hinweise"] = weitere


def enrich_task(t, s, blocks, half):
    """Macht Aufgaben automatisch prüfbar, wo die Lösung das sicher hergibt."""
    first = plain(s["els"][0])
    rest = re.sub(r"^\s*(?:Aufgaben?|Station(?:en)?)\s+\d+[^:]*:\s*", "", first)
    items = t["items"]
    # 1) Lückencode
    gm = re.search(r"Lücken der Reihe nach:\s*(.+?)(?:\.\s|\.$|$)", rest)
    if gm:
        gaps = [g.strip().strip("`") for g in re.split(r",\s*(?:und\s+)?|\s+und\s+", gm.group(1)) if g.strip()]
        for it in items:
            if it["type"] == "show" and it["blocks"][0]["t"] == "code":
                code = it["blocks"][0]["code"]
                n = len(re.findall(r"_{2,}", code))
                if n == len(gaps) and n > 0:
                    it["type"] = "gaps"
                    it["code"] = re.sub(r"_{2,}", "⟦⟧", code)
                    it["gaps"] = [[g] + ([g.rstrip("0").rstrip(".")] if re.fullmatch(r"\d+\.\d*0", g) else []) for g in gaps]
                    del it["blocks"]
                    break
    # 2) Teilantworten a), b) … als kurze prüfbare Felder
    ans = per_item_answers(rest)
    for it in items:
        if it["type"] == "open" and it.get("lbl") in ans:
            c = core(ans[it["lbl"]])
            it["sol"] = ans[it["lbl"]]
            if c:
                acc, num = accept_for(c)
                it["type"] = "field"
                if num is not None:
                    it["num"] = num
                else:
                    it["accept"] = acc
    # 3) Wertetabelle: Aufgabentabelle mit leeren Zellen + gleich große Lösungstabelle
    soltabs = [b for b in blocks if b["t"] == "table"]
    for it in items:
        if it["type"] == "show" and it["blocks"][0]["t"] == "table" and soltabs:
            tb = it["blocks"][0]
            empties = sum(1 for r in tb["rows"] for c in r if not c.strip())
            for st_ in soltabs:
                if empties and len(st_["rows"]) == len(tb["rows"]) and len(st_["head"]) == len(tb["head"]):
                    rows = []
                    for r_task, r_sol in zip(tb["rows"], st_["rows"]):
                        rows.append([(("=" + c) if c.strip() or j == 0 else s_.replace("`", "").replace("**", "")) for j, (c, s_) in enumerate(zip(r_task, r_sol))])
                        rows[-1][0] = "=" + (r_task[0] or r_sol[0]).replace("`", "").replace("**", "") if not rows[-1][0].startswith("=") else rows[-1][0].replace("`", "").replace("**", "")
                    it["type"] = "trace"
                    it["head"] = tb["head"]
                    it["rows"] = rows
                    del it["blocks"]
                    break
    # 4) Fehlersuche: nummerierte Codezeilen + „Zeile n“ in der Lösung
    zeilen = re.findall(r"Zeilen?\s+(\d+)(?:\s*(?:bis|und|–|-)\s*(\d+))?", " ".join(b.get("x", "") if isinstance(b.get("x"), str) else " ".join(b.get("items", [])) for b in blocks if b["t"] in ("p", "ul")))
    if zeilen:
        for it in items:
            if it["type"] == "show" and it["blocks"][0]["t"] == "code" and re.match(r"^\s*1\s{1,3}\S", it["blocks"][0]["code"]):
                lines = it["blocks"][0]["code"].split("\n")
                if all(re.match(r"^\s*\d+\s", l) or not l.strip() for l in lines):
                    clean = [re.sub(r"^\s*\d+\s{1,2}", "", l, count=1) for l in lines]
                    errs = {}
                    for a, b2 in zeilen:
                        grp = list(range(int(a), int(b2) + 1)) if b2 else [int(a)]
                        if all(1 <= g <= len(clean) for g in grp):
                            errs["|".join(map(str, grp))] = "Fehler"
                    if errs:
                        it["type"] = "bugs"
                        it["lines"] = clean
                        it["errors"] = errs
                        del it["blocks"]
                        if not any(x["type"] == "open" for x in items):
                            items.append({"id": "notiz", "type": "open", "q": "Notieren Sie für jeden Fehler: Zeile, Fehler, Korrektur.", "core": False})
                    break
    # 5) SQL: Lösung enthält eine Abfrage → ausführbar und prüfbar
    if half == "12.2":
        # a) Je Teilaufgabe: Buchstabe in der Lösung, darunter die SQL-Abfrage(n)
        per, cur = {}, None
        for bl in blocks:
            texts = [bl["x"]] if bl["t"] in ("p", "box") and isinstance(bl.get("x"), str) else bl.get("items", []) if bl["t"] == "ul" else []
            for tx in texts:
                lm = re.match(r"^(?:\*\*)?([a-h])\)", tx.strip())
                if lm:
                    cur = lm.group(1)
                    for code in re.findall(r"`([^`]*\b(?:SELECT|INSERT|UPDATE|DELETE|CREATE)\b[^`]*)`", tx, re.I):
                        per.setdefault(cur, []).append(code)
            if bl["t"] == "code" and SQL_RE.match(bl["code"]) and cur:
                per.setdefault(cur, []).append(bl["code"])
        hit = False
        for it in items:
            if it.get("lbl") in per and it["type"] in ("open", "field"):
                if it["type"] == "field":
                    it["result"] = {"accept": it.get("accept"), "num": it.get("num")}
                    it.pop("accept", None); it.pop("num", None)
                it["type"] = "sql"; it["solution"] = "\n".join(per[it["lbl"]]); hit = True
                fq = re.search(r"`([^`]*\b(?:SELECT|INSERT|UPDATE|DELETE|CREATE)\b[^`]*)`", it.get("q", ""), re.I)
                if fq:
                    it["starter"] = fq.group(1)
        if hit:
            sqls = []
        else:
            sqls = [b["code"] for b in blocks if b["t"] == "code" and SQL_RE.match(b["code"])]
        opens = [it for it in items if it["type"] == "open"]
        if sqls:
            if len(opens) == len(sqls):
                for it, q in zip(opens, sqls):
                    it["type"] = "sql"; it["solution"] = q
            elif len(opens) <= 1:
                if opens:
                    opens[0]["type"] = "sql"; opens[0]["solution"] = "\n".join(sqls)
                else:
                    items.append({"id": "sql", "type": "sql", "solution": "\n".join(sqls)})
    # 6) Programmieraufgaben ohne Antwortfeld bekommen ein Codefeld
    if half == "12.1" and not any(it["type"] not in ("show",) for it in items):
        if re.search(r"Schreiben Sie|Ergänzen Sie|Erweitern Sie|Ändern Sie|Programmieren Sie|Erstellen Sie", t["x"]):
            items.append({"id": "code", "type": "code", "q": "Ihr Code (testen Sie ihn danach in BlueJ):"})
        else:
            items.append({"id": "notiz", "type": "open", "q": "Ihre Lösung:"})
    if half == "12.2" and not any(it["type"] not in ("show",) for it in items):
        items.append({"id": "notiz", "type": "open", "q": "Ihre Lösung:"})
    # Code-Antworten als Codefeld darstellen
    for it in items:
        if it["type"] == "open" and t.get("solution") and half == "12.1" and any(b["t"] == "code" for b in t["solution"]) and re.search(r"Schreiben Sie|Ergänzen Sie|Programm|Methode", t["x"] + it.get("q", "")):
            if len([x for x in items if x["type"] == "open"]) == 1:
                it["type"] = "code"


def pool_from(sheet, sid):
    """Aufgabenpool für Überprüfungen aus den Übungsaufgaben (Punkte nach Umfang, AFB nach Niveau)."""
    pool = []
    afb = {"basis": "I", "standard": "II", "experte": "III"}
    for t in sheet["aufgaben"]:
        if not t.get("solution"):
            continue
        inputs = [it for it in t["items"] if it["type"] not in ("show",)]
        if not inputs:
            continue
        p = 0
        eh = []
        for it in inputs:
            w = 4 if it["type"] in ("code", "sql") else 2 if it["type"] in ("trace", "bugs", "gaps") else 1
            if it["type"] == "trace":
                w = max(2, sum(1 for r in it["rows"] for c in r[1:] if not c.startswith("=")) // 2)
            if it["type"] == "bugs":
                w = 2 * len(it["errors"])
            if it["type"] == "gaps":
                w = max(1, len(it["gaps"]) // 2)
            p += w
            lbl = (it.get("lbl") + ") ") if it.get("lbl") else ""
            eh.append({"p": w, "x": lbl + (it.get("sol") or "vollständig und fachlich richtig (siehe Lösung)")})
        q = "**" + t["title"] + "**. " + t["x"]
        parts = []
        for it in t["items"]:
            if it["type"] == "show":
                for b in it["blocks"]:
                    if b["t"] == "code":
                        parts.append(("code", b["code"]))
                    elif b["t"] in ("p",):
                        q += " " + b["x"]
                    elif b["t"] == "ul":
                        q += " " + " · ".join(b["items"])
            elif it["type"] in ("gaps",):
                parts.append(("code", it["code"].replace("⟦⟧", "_____")))
            elif it["type"] == "bugs":
                parts.append(("code", "\n".join(it["lines"])))
            elif it.get("q"):
                q += "\n" + (it.get("lbl") + ") " if it.get("lbl") else "") + it["q"]
        loes = " ".join(b.get("x", "") for b in t["solution"] if b["t"] == "p")[:600]
        lcode = next((b["code"] for b in t["solution"] if b["t"] == "code"), None)
        item = {"id": f"{sid}-{t['id']}", "afb": afb.get(t["tier"], "II"), "p": max(1, min(p, 12)), "type": "open", "q": q,
                "loesung": loes or "Siehe Lösung im Blatt.", "eh": eh, "space": 40 + 30 * len(inputs), "auto": True}
        if parts:
            item["code"] = "\n\n".join(c for k, c in parts)
            item["lines"] = any(k == "code" and re.search(r"^\s*1\s", c) for k, c in parts)
        if lcode:
            item["lcode"] = lcode
        tot = sum(e["p"] for e in eh)
        if tot != item["p"]:
            item["eh"] = [{"p": item["p"], "x": "vollständig und fachlich richtig (siehe Lösung); Teilpunkte nach Anteil"}]
        pool.append(item)
    return pool


def main():
    OUT.mkdir(parents=True, exist_ok=True)
    IMGDIR.mkdir(parents=True, exist_ok=True)
    handmade = {p.stem for p in (SRC / "data").glob("1*.js") if not p.stem.endswith(".lk")}
    made = []
    for half in ("12.1", "12.2"):
        doc = docx.Document(ROOT / "quellen" / f"Unterrichtsmaterialien_WI_{half}.docx")
        doc_l = docx.Document(ROOT / "quellen" / f"Loesungen_WI_{half}.docx")
        secs = split_sections(doc, half)
        sols = read_solutions(doc_l)
        for sid, els in secs.items():
            if sid in handmade:
                continue
            sheet, lk = convert_sheet(sid, els, sols.get(sid), doc, doc_l, half)
            lk["pool"] = pool_from(sheet, sid)
            (OUT / f"{sid}.js").write_text(f'window.CONTENT = window.CONTENT || {{}};\nwindow.CONTENT["{sid}"] = ' + json.dumps(sheet, ensure_ascii=False, indent=0) + ";\n", encoding="utf-8")
            (OUT / f"{sid}.lk.js").write_text(f'window.LEHRKRAFT = window.LEHRKRAFT || {{}};\nwindow.LEHRKRAFT["{sid}"] = ' + json.dumps(lk, ensure_ascii=False, indent=0) + ";\n", encoding="utf-8")
            kinds = {}
            for t in sheet["aufgaben"]:
                for it in t["items"]:
                    kinds[it["type"]] = kinds.get(it["type"], 0) + 1
            made.append((sid, len(sheet["aufgaben"]), kinds, len(lk["pool"])))
    for m in made:
        print(f"{m[0]:16} Aufgaben {m[1]:2}  Pool {m[3]:2}  {m[2]}")


if __name__ == "__main__":
    main()
