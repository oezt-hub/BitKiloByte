#!/usr/bin/env python3
"""Erzeugt die Liste der Bildaufträge als Word-Datei (src/downloads/Bildauftraege.docx).
Jeder Auftrag hat eine feste Bild-ID. Das fertige Bild wird unter genau dieser ID gespeichert
(z. B. IMG-12.2-E09-01.png) und in den Ordner img/ gelegt – die Plattform setzt es dann selbst ein."""
import json, subprocess, sys
from pathlib import Path
from docx import Document
from docx.enum.section import WD_ORIENT
from docx.enum.table import WD_TABLE_ALIGNMENT
from docx.oxml import OxmlElement
from docx.oxml.ns import qn
from docx.shared import Cm, Pt, RGBColor

ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT / "tools"))
from make_index import data_files  # noqa: E402

JS = r"""
const vm = require('vm'), fs = require('fs'), path = require('path');
const ctx = { window: {} }; vm.createContext(ctx);
for (const f of ['data/course.js', ...process.argv.slice(1)]) vm.runInContext(fs.readFileSync(path.join(process.env.SRC, f), 'utf8'), ctx);
const C = ctx.window.COURSE, D = ctx.window.CONTENT, out = [];
const order = []; C.halbjahre.forEach(h => h.reihen.forEach(r => r.blaetter.forEach(b => order.push(b))));
for (const id of order) {
  const sh = D[id]; if (!sh) continue;
  const scan = (blocks, where) => (blocks || []).forEach(b => { if (b.t === 'img') out.push({ sheet: id, titel: C.blaetter[id].titel, where, ...b }); if (b.blocks) scan(b.blocks, where); });
  if (sh.bild) out.push({ sheet: id, titel: C.blaetter[id].titel, where: 'Situation (oben auf dem Blatt)', ...sh.bild });
  (sh.info || []).forEach((s, i) => scan(s.blocks, 'Information, Abschnitt ' + (i + 1)));
  (sh.aufgaben || []).forEach(t => scan(t.blocks, 'Aufgabe ' + t.nr));
}
console.log(JSON.stringify(out));
"""


def shade(cell, hexcolor):
    tcPr = cell._tc.get_or_add_tcPr()
    shd = OxmlElement("w:shd"); shd.set(qn("w:val"), "clear"); shd.set(qn("w:color"), "auto"); shd.set(qn("w:fill"), hexcolor)
    tcPr.append(shd)


def main():
    files = [f for f in data_files() if not f.endswith(".lk.js")]
    res = subprocess.run(["node", "-e", JS, *files], capture_output=True, text=True, env={"SRC": str(ROOT / "src"), "PATH": "/usr/bin:/usr/local/bin:/bin"})
    if res.returncode:
        print(res.stderr); sys.exit(1)
    prompts = json.loads(res.stdout)
    have = {p.stem for p in (ROOT / "src" / "img").glob("IMG-*")}
    doc = Document()
    sec = doc.sections[0]
    sec.orientation = WD_ORIENT.LANDSCAPE
    sec.page_width, sec.page_height = Cm(29.7), Cm(21.0)
    for m in ("left_margin", "right_margin"):
        setattr(sec, m, Cm(1.6))
    sec.top_margin = sec.bottom_margin = Cm(1.4)
    st = doc.styles["Normal"]; st.font.name = "Calibri"; st.font.size = Pt(10.5)
    doc.add_heading("ByteBach – Bildaufträge mit Bild-ID", 0)
    p = doc.add_paragraph()
    p.add_run("So geht es: ").bold = True
    p.add_run("Kopieren Sie den Prompt in ein Bildwerkzeug Ihrer Wahl. Speichern Sie das Ergebnis unter seiner Bild-ID, "
              "zum Beispiel IMG-12.2-E09-01.png (erlaubt sind .png, .jpg und .webp, mindestens 1600 × 900 Pixel). "
              "Geben Sie die Bilder mit ihren IDs zurück oder legen Sie sie selbst in den Ordner img/ der Plattform. "
              "Die Plattform setzt jedes Bild automatisch an die richtige Stelle. Im Bild soll kein Text stehen.")
    doc.add_paragraph(f"{len(prompts)} Aufträge · davon {sum(1 for x in prompts if x['id'] in have)} schon erledigt · Stand: automatisch erzeugt beim Bauen der Plattform.")
    t = doc.add_table(rows=1, cols=4)
    t.style = "Table Grid"; t.alignment = WD_TABLE_ALIGNMENT.CENTER
    widths = [Cm(4.2), Cm(5.0), Cm(14.6), Cm(2.6)]
    for c, (txt, w) in enumerate(zip(["Bild-ID / Dateiname", "Blatt und Stelle", "Prompt", "Erledigt"], widths)):
        cell = t.rows[0].cells[c]; cell.width = w; cell.text = ""
        r = cell.paragraphs[0].add_run(txt); r.bold = True; r.font.color.rgb = RGBColor(0xFF, 0xFF, 0xFF)
        shade(cell, "2B3A8F")
    for x in prompts:
        row = t.add_row().cells
        for c, w in enumerate(widths):
            row[c].width = w
        row[0].text = ""
        r = row[0].paragraphs[0].add_run(x["id"]); r.bold = True; r.font.name = "Consolas"; r.font.size = Pt(10)
        row[0].add_paragraph(f'{x["id"]}.png').runs[0].font.size = Pt(8.5)
        row[1].text = f'{x["sheet"]} {x["titel"]}\n{x["where"]}'
        row[2].text = x["prompt"] + ("\n\nFormat: " + x.get("format", "16:9, mindestens 1600 × 900 Pixel"))
        if x.get("alt"):
            q = row[2].add_paragraph(); rr = q.add_run("Alternativtext: " + x["alt"]); rr.italic = True; rr.font.size = Pt(9)
        row[3].text = "✓" if x["id"] in have else "☐"
        if x["id"] in have:
            shade(row[3], "D3F2D9")
    t.autofit = False
    for gc, w in zip(t._tbl.tblGrid.findall(qn("w:gridCol")), widths):
        gc.set(qn("w:w"), str(int(w.twips)))
    for row in t.rows:
        for c, w in zip(row.cells, widths):
            c.width = w
    hdr = t.rows[0]._tr.get_or_add_trPr(); th = OxmlElement("w:tblHeader"); th.set(qn("w:val"), "true"); hdr.append(th)
    out = ROOT / "src" / "downloads" / "Bildauftraege.docx"
    doc.save(out)
    print(out.name, len(prompts), "Aufträge")


if __name__ == "__main__":
    main()
