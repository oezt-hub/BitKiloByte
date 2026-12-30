#!/usr/bin/env python3
"""Baut aus dem Ordner src/ zwei Fassungen der Lernplattform:

  dist/github/   Website für GitHub Pages: alles anklickbar, Lehrkraft-Modus zuschaltbar
  dist/moodle/   SCORM-1.2-Pakete für Moodle:
                   WI-<Blatt>.zip            ein Paket je Doppelstunde, OHNE Lehrkraft-Daten
                   WI-Lehrkraft-Zentrale.zip alle Blätter mit Lösungen, QA-Check und Testgenerator
                                             (in Moodle verborgen anlegen)
  dist/schueler/ Schülerversion zum Durchklicken ohne Moodle (mit --moodle), dazu dist/ByteBach-Schuelerversion-komplett.zip

Aufruf:  python3 build.py [--base-url https://name.github.io/repo/] [--ohne-loesungen]
  --base-url        Adresse der GitHub-Fassung; damit führen QR-Codes in den Moodle-Paketen dorthin.
  --ohne-loesungen  In den Moodle-Paketen für Lernende gibt es nur Tipps, keine „Lösung zeigen“.
"""
import argparse, json, re, shutil, subprocess, sys, zipfile
from datetime import date
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent / "tools"))
from paketpruefung import pruefe_schuelerpaket

ROOT = Path(__file__).parent
SRC = ROOT / "src"
DIST = ROOT / "dist"
VERSION = date.today().strftime("%Y-%m-%d")


def sheets():
    """Alle Blätter mit Inhaltsdatei in der Reihenfolge der Kursdatei (handgemacht vor übernommen)."""
    course = (SRC / "data" / "course.js").read_text(encoding="utf-8")
    ids = re.findall(r'^\s*"(1[23]\.[12]-[A-Za-z]+\d*b?)":\s*\{\s*titel', course[course.index("blaetter: {"):], re.M)
    return [i for i in ids if data_file(i, ".js")]


def data_file(sid, suffix):
    for f in (SRC / "data" / f"{sid}{suffix}", SRC / "data" / "auto" / f"{sid}{suffix}"):
        if f.exists():
            return f
    return None


COMMON_DATA = ["course.js", "plan.js", "didaktik.js", "sql_start.js", "figs.js", "klausurpool.js", "ueben.js", "ergaenzung.js", "klausur_vorlage.js", "jlbasis.js", "karten.js"]


def reihe_von(sid):
    """Kennung der Reihe, zu der eine Lerneinheit gehört (z. B. 12.1-R4)."""
    course = (SRC / "data" / "course.js").read_text(encoding="utf-8")
    for rid, blaetter in re.findall(r'\{ id: "([^"]+)", nr:.*?blaetter: \[(.*?)\]', course, re.S):
        if f'"{sid}"' in blaetter:
            return rid
    raise SystemExit(f"Keine Reihe für {sid} gefunden")


def sheet_title(sid):
    course = (SRC / "data" / "course.js").read_text(encoding="utf-8")
    m = re.search(r'"%s":\s*\{\s*titel:\s*"([^"]+)"' % re.escape(sid), course)
    return m.group(1) if m else sid


def images():
    """Vorhandene Bilder im Ordner img/ (Dateiname = Bild-ID)."""
    out = {}
    for f in sorted((SRC / "img").glob("IMG-*")):
        if f.suffix.lower() in (".png", ".jpg", ".jpeg", ".webp"):
            out[f.stem] = f.name
    return out


def sprache_files(dst):
    """Sprachfassungen (einfach/fachlich) mitkopieren; liefert die Pfade relativ zu data/."""
    out = []
    for f in sorted((SRC / "data" / "sprache").glob("*.js")):
        (dst / "data" / "sprache").mkdir(parents=True, exist_ok=True)
        shutil.copy(f, dst / "data" / "sprache" / f.name)
        out.append(f"sprache/{f.name}")
    return out


# Kürzung A (16.12.2026, ergänzt 24.12.2026): Lernpakete bekommen keine Dateien des Klausurgenerators und keine QR-Codes.
NUR_LEHRKRAFT_DATA = ["klausur_vorlage.js", "klausurpool.js"]
NUR_LEHRKRAFT_JS = ["klausur.js", "qr.js"]


def write_index(dst, data_files, title, solo=None):
    data_files = (["sprache/sprache.js", "sprache/vx.js"] if solo else sprache_files(dst)) + list(data_files)
    html = (SRC / "index.html").read_text(encoding="utf-8")
    if solo:
        for f in NUR_LEHRKRAFT_DATA:
            html = html.replace(f'<script src="data/{f}"></script>\n', "")
        for f in NUR_LEHRKRAFT_JS:
            html = html.replace(f'<script src="js/{f}"></script>\n', "")
        if str(solo).startswith("12.2"):  # Java-Labor nur in den Java-Lerneinheiten
            for f in ("java.js", "javalab.js", "javablocks.js"):
                html = html.replace(f'<script src="js/{f}"></script>\n', "")
    block = "\n".join(f'<script src="data/{f}"></script>' for f in data_files)
    html = re.sub(r"<!-- DATA -->.*?<!-- /DATA -->", "<!-- DATA -->\n" + block + "\n<!-- /DATA -->", html, flags=re.S)
    if '<script src="img/bilder.js"></script>' not in html:
        html = html.replace('<script src="config.js"></script>', '<script src="config.js"></script>\n<script src="img/bilder.js"></script>')
    html = re.sub(r"<title>.*?</title>", f"<title>{title}</title>", html)
    (dst / "index.html").write_text(html, encoding="utf-8")


def write_config(dst, cfg):
    (dst / "config.js").write_text("/* Einstellungen dieser Fassung (vom Build-Skript erzeugt) */\nwindow.PLATFORM = "
                                   + json.dumps(cfg, ensure_ascii=False, indent=1) + ";\n", encoding="utf-8")


def copy_downloads(dst, only=None):
    """Downloads. Die Word-Arbeitsblätter sind seit dem 16.12.2026 entfallen; die Liste bleibt leer.
    Nur die Lehrerversion bekommt die Bildaufträge."""
    src = SRC / "downloads"
    (dst / "downloads").mkdir()
    liste = {}
    if only is None and (src / "Bildauftraege.docx").exists():
        shutil.copy(src / "Bildauftraege.docx", dst / "downloads" / "Bildauftraege.docx")
    (dst / "downloads" / "liste.js").write_text("window.DOWNLOADS = " + json.dumps(liste, ensure_ascii=False) + ";\n", encoding="utf-8")


def copy_common(dst, img_ids=None, downloads=None, mal=None):
    copy_downloads(dst, downloads)
    for d in ("css", "js"):
        shutil.copytree(SRC / d, dst / d)
    (dst / "data").mkdir()
    for f in COMMON_DATA:
        shutil.copy(SRC / "data" / f, dst / "data" / f)
    (dst / "img").mkdir()
    for f in ("schullogo.png", "wheresoft.png", "wheresoft-logo.png"):
        shutil.copy(SRC / "img" / f, dst / "img" / f)
    if img_ids is None:
        shutil.copytree(SRC / "img" / "doc", dst / "img" / "doc")
    else:  # Lernpaket für ein Blatt: nur die Bilder aus den Word-Vorlagen, die dieses Blatt wirklich zeigt
        (dst / "img" / "doc").mkdir()
        for f in sorted((SRC / "img" / "doc").glob("*")):
            if any(f"img/doc/{f.name}" in t for t in img_ids.get("_texte", [])):
                shutil.copy(f, dst / "img" / "doc" / f.name)
    imgs = images()
    used = "".join(data_file(x, ".js").read_text(encoding="utf-8") for x in sheets())  # nur Bilder, die ein Blatt verwendet
    imgs = {k: v for k, v in imgs.items() if k in used}
    if img_ids is not None:
        imgs = {k: v for k, v in imgs.items() if k in img_ids}
    for k, v in imgs.items():
        shutil.copy(SRC / "img" / v, dst / "img" / v)
    # bewegliche Teile der gemalten Bilder (tools/malbilder): im Lernpaket nur die der eigenen Lerneinheit
    teile = [f for f in sorted((SRC / "img" / "mal").glob("*.webp")) if img_ids is None or (mal and f.name.startswith(mal + "-"))]
    if teile:
        (dst / "img" / "mal").mkdir()
        for f in teile:
            shutil.copy(f, dst / "img" / "mal" / f.name)
    (dst / "img" / "bilder.js").write_text("window.IMAGES = " + json.dumps(imgs, ensure_ascii=False) + ";\n", encoding="utf-8")


def build_github(all_sheets):
    dst = DIST / "github"
    dst.mkdir(parents=True)
    copy_common(dst)
    files = []
    for s in all_sheets:
        for suffix in (".js", ".lk.js"):
            f = data_file(s, suffix)
            if f:
                shutil.copy(f, dst / "data" / f.name)
                files.append(f.name)
    if (SRC / "data" / "bluej.js").exists():  # BlueJ-Ecke (Version 12): nur Lehrerversion und eigenes Moodle-Paket
        shutil.copy(SRC / "data" / "bluej.js", dst / "data" / "bluej.js")
        files.append("bluej.js")
    write_index(dst, files, "ByteBach – Wirtschaftsinformatik")
    write_config(dst, {"name": "ByteBach", "mode": "github", "lehrkraft": True, "loesungen": True, "baseUrl": "", "sheet": None, "version": VERSION})
    (dst / ".nojekyll").write_text("")
    shutil.copy(ROOT / "LIESMICH.md", dst / "README.md")
    return dst


MANIFEST = """<?xml version="1.0" encoding="UTF-8"?>
<manifest identifier="{ident}" version="1.0"
  xmlns="http://www.imsproject.org/xsd/imscp_rootv1p1p2"
  xmlns:adlcp="http://www.adlnet.org/xsd/adlcp_rootv1p2"
  xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
  xsi:schemaLocation="http://www.imsproject.org/xsd/imscp_rootv1p1p2 imscp_rootv1p1p2.xsd http://www.imsglobal.org/xsd/imsmd_rootv1p2p1 imsmd_rootv1p2p1.xsd http://www.adlnet.org/xsd/adlcp_rootv1p2 adlcp_rootv1p2.xsd">
  <metadata>
    <schema>ADL SCORM</schema>
    <schemaversion>1.2</schemaversion>
  </metadata>
  <organizations default="ORG-{ident}">
    <organization identifier="ORG-{ident}">
      <title>{title}</title>
      <item identifier="ITEM-{ident}" identifierref="RES-{ident}" isvisible="true">
        <title>{title}</title>
      </item>
    </organization>
  </organizations>
  <resources>
    <resource identifier="RES-{ident}" type="webcontent" adlcp:scormtype="sco" href="index.html">
{files}
    </resource>
  </resources>
</manifest>
"""


def xml_escape(s):
    return s.replace("&", "&amp;").replace("<", "&lt;").replace(">", "&gt;").replace('"', "&quot;")


def zip_scorm(folder, zip_path, ident, title):
    files = sorted(p.relative_to(folder).as_posix() for p in folder.rglob("*") if p.is_file())
    listing = "\n".join(f'      <file href="{xml_escape(f)}"/>' for f in files)
    (folder / "imsmanifest.xml").write_text(MANIFEST.format(ident=ident, title=xml_escape(title), files=listing), encoding="utf-8")
    with zipfile.ZipFile(zip_path, "w", zipfile.ZIP_DEFLATED) as z:
        for p in sorted(folder.rglob("*")):
            if p.is_file():
                z.write(p, p.relative_to(folder).as_posix())


class ImgIds(set):
    """Bild-IDs eines Blatts; dazu die Blatt-Texte, um Bilder aus den Word-Vorlagen (img/doc) zu finden."""
    def get(self, k, d=None):
        return getattr(self, k, d)


def sheet_image_ids(sid):
    txt = data_file(sid, ".js").read_text(encoding="utf-8")
    ids = ImgIds(re.findall(r'"?id"?:\s*"(IMG-[^"]+)"', txt))
    ids._texte = [txt]
    return ids


def build_moodle(all_sheets, base_url, loesungen, zentrale=True):
    out = DIST / "moodle"
    out.mkdir(parents=True)
    tmp = DIST / "_tmp"
    made = []
    for s in all_sheets:
        folder = tmp / s
        folder.mkdir(parents=True)
        copy_common(folder, sheet_image_ids(s), downloads={s}, mal=s)
        shutil.copy(data_file(s, ".js"), folder / "data" / f"{s}.js")   # bewusst OHNE .lk.js
        for f in NUR_LEHRKRAFT_DATA:
            (folder / "data" / f).unlink(missing_ok=True)
        for f in NUR_LEHRKRAFT_JS:
            (folder / "js" / f).unlink(missing_ok=True)
        if s.startswith("12.2"):  # Java-Labor nur in den Java-Lerneinheiten
            for f in ("java.js", "javalab.js", "javablocks.js"):
                (folder / "js" / f).unlink(missing_ok=True)
        # Kürzung B: nur die Daten der eigenen Lerneinheit (Didaktik, Sprachfassungen, Abbildungen)
        subprocess.run(["node", str(ROOT / "tools" / "paketdaten.js"), s, str(SRC / "data"), str(folder / "data")], check=True)
        (folder / "img" / "reihen").mkdir()   # Überblick: kleines Bild nur für die eigene Reihe
        shutil.copy(SRC / "img" / "reihen" / f"{reihe_von(s)}.webp", folder / "img" / "reihen")
        title = f"{s} {sheet_title(s)}"
        write_index(folder, [f"{s}.js"], title, solo=s)
        write_config(folder, {"name": "ByteBach", "mode": "scorm", "lehrkraft": False, "loesungen": loesungen, "baseUrl": base_url, "sheet": s, "version": VERSION, "tour": True})
        ident = "WI-" + s.replace(".", "-")
        zp = out / f"WI-{s}.zip"
        zip_scorm(folder, zp, ident, title)
        pruefe_schuelerpaket(zp)
        made.append(zp)
    # BlueJ-Ecke (Version 12): eigenes Paket, in Moodle verborgen anlegen; nur wenn Java-Lerneinheiten dabei sind
    if any(s.startswith("12.1") for s in all_sheets) and (SRC / "data" / "bluej.js").exists():
        folder = tmp / "bluej"
        folder.mkdir(parents=True)
        copy_common(folder, ImgIds([]), downloads=set())
        shutil.copy(SRC / "data" / "bluej.js", folder / "data" / "bluej.js")
        for f in NUR_LEHRKRAFT_DATA:
            (folder / "data" / f).unlink(missing_ok=True)
        for f in NUR_LEHRKRAFT_JS:
            (folder / "js" / f).unlink(missing_ok=True)
        (folder / "data" / "sprache").mkdir(exist_ok=True)
        (folder / "data" / "sprache" / "vx.js").write_text("window.VX = {};\n", encoding="utf-8")
        (folder / "data" / "sprache" / "sprache.js").write_text("window.SPRACHE = {};\n", encoding="utf-8")
        title = "12.1 BlueJ-Ecke"
        write_index(folder, ["bluej.js"], title, solo="12.1-bluej")
        write_config(folder, {"name": "ByteBach", "mode": "scorm", "lehrkraft": False, "loesungen": loesungen, "baseUrl": base_url, "sheet": "bluej", "version": VERSION, "tour": False})
        zp = out / "WI-12.1-BlueJ-Ecke.zip"
        zip_scorm(folder, zp, "WI-12-1-BlueJ", title)
        pruefe_schuelerpaket(zp)
        made.append(zp)
    if not zentrale:
        shutil.rmtree(tmp)
        return made
    # Lehrkraft-Zentrale: alles, Lehrkraft-Modus von Anfang an eingeschaltet
    folder = tmp / "lehrkraft"
    folder.mkdir(parents=True)
    copy_common(folder)
    files = []
    for s in all_sheets:
        for suffix in (".js", ".lk.js"):
            f = data_file(s, suffix)
            if f:
                shutil.copy(f, folder / "data" / f.name)
                files.append(f.name)
    if (SRC / "data" / "bluej.js").exists():
        shutil.copy(SRC / "data" / "bluej.js", folder / "data" / "bluej.js")
        files.append("bluej.js")
    write_index(folder, files, "Lehrkraft-Zentrale Wirtschaftsinformatik")
    write_config(folder, {"name": "ByteBach", "mode": "scorm", "lehrkraft": True, "lehrkraftStart": True, "loesungen": True, "baseUrl": base_url, "sheet": None, "version": VERSION})
    zp = out / "WI-Lehrkraft-Zentrale.zip"
    zip_scorm(folder, zp, "WI-Lehrkraft", "Lehrkraft-Zentrale Wirtschaftsinformatik")
    made.append(zp)
    shutil.rmtree(tmp)
    return made


def build_schueler(all_sheets):
    """Schülerversion zum Durchklicken: alle Lerneinheiten in einem Ordner, ohne Lehrkraft-Modus und Lehrkraft-Dateien."""
    dst = DIST / "schueler" / "ByteBach-Schuelerversion"
    dst.mkdir(parents=True)
    copy_common(dst, downloads=set())
    files = [f"{s}.js" for s in all_sheets]   # bewusst OHNE .lk.js
    for s in all_sheets:
        shutil.copy(data_file(s, ".js"), dst / "data" / f"{s}.js")
    if (SRC / "data" / "bluej.js").exists():
        shutil.copy(SRC / "data" / "bluej.js", dst / "data" / "bluej.js")
        files.append("bluej.js")
    write_index(dst, files, "ByteBach – Wirtschaftsinformatik")
    html = (dst / "index.html").read_text(encoding="utf-8")
    for f in [f"data/{x}" for x in NUR_LEHRKRAFT_DATA] + ["js/klausur.js"]:   # qr.js bleibt: Die App zeigt damit Links als QR-Code
        (dst / f).unlink()
        html = html.replace(f'<script src="{f}"></script>\n', "")
    (dst / "index.html").write_text(html, encoding="utf-8")
    write_config(dst, {"name": "ByteBach", "mode": "github", "lehrkraft": False, "loesungen": True, "baseUrl": "", "sheet": None, "version": VERSION, "tour": True})
    (dst / ".nojekyll").write_text("")
    zp = Path(shutil.make_archive(str(DIST / "ByteBach-Schuelerversion-komplett"), "zip", dst.parent))
    pruefe_schuelerpaket(zp)
    return zp


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--base-url", default="")
    ap.add_argument("--ohne-loesungen", action="store_true")
    ap.add_argument("--moodle", action="store_true", help="zusätzlich die SCORM-Pakete für Moodle bauen")
    ap.add_argument("--blaetter", default="", help="nur diese Blätter als Moodle-Pakete (kommagetrennt)")
    ap.add_argument("--ohne-zentrale", action="store_true", help="keine Lehrkraft-Zentrale bauen")
    a = ap.parse_args()
    if DIST.exists():
        shutil.rmtree(DIST)
    ss = sheets()
    gh = build_github(ss)
    shutil.make_archive(str(DIST / "ByteBach-GitHub"), "zip", gh)
    ms = [x for x in ss if x in a.blaetter.split(",")] if a.blaetter else ss
    made = build_moodle(ms, a.base_url, not a.ohne_loesungen, not a.ohne_zentrale) if a.moodle else []
    if a.moodle and not a.blaetter:
        made.append(build_schueler(ss))
    print("Blätter:", ", ".join(ss))
    print("GitHub:", gh)
    for m in made:
        print("Moodle:", m.name, f"{m.stat().st_size // 1024} KB")


if __name__ == "__main__":
    main()
