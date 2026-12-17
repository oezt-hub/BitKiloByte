"""Zerlegt die Klausurvorlage (quellen/Klausur_Vorlage.docx) in Bausteine für den Klausurgenerator.
Ergebnis: src/data/klausur_vorlage.js (window.KLAUSUR_VORLAGE)."""
import base64, json, re, zipfile
from pathlib import Path
ROOT = Path(__file__).resolve().parent.parent
z = zipfile.ZipFile(ROOT / "quellen" / "Klausur_Vorlage.docx")
def rd(n): return z.read(n).decode("utf-8")
def clean(d): return re.sub(r' w:rsid\w*="[^"]*"', "", re.sub(r' w14:(paraId|textId)="[^"]*"', "", d))
files = {}
for n in ["[Content_Types].xml", "_rels/.rels", "word/_rels/document.xml.rels", "word/_rels/header1.xml.rels", "word/styles.xml", "word/numbering.xml",
          "word/fontTable.xml", "word/theme/theme1.xml", "word/webSettings.xml", "word/footnotes.xml", "word/endnotes.xml", "word/footer1.xml"]:
    files[n] = rd(n)
s = rd("word/settings.xml"); s = re.sub(r"<w:attachedTemplate[^>]*/>", "", s); files["word/settings.xml"] = s
files["docProps/app.xml"] = re.sub(r"<Template>.*?</Template>", "<Template>Normal.dotm</Template>", rd("docProps/app.xml"))
core = rd("docProps/core.xml")
core = re.sub(r"<dc:creator>.*?</dc:creator>", "<dc:creator>ByteBach</dc:creator>", core)
core = re.sub(r"<cp:lastModifiedBy>.*?</cp:lastModifiedBy>", "<cp:lastModifiedBy>ByteBach</cp:lastModifiedBy>", core)
core = re.sub(r"<cp:revision>.*?</cp:revision>", "<cp:revision>1</cp:revision>", core)
core = re.sub(r"<cp:lastPrinted>.*?</cp:lastPrinted>", "", core)
core = re.sub(r'(<dcterms:created[^>]*>).*?(</dcterms:created>)', r"\1{{DATUM}}\2", core)
core = re.sub(r'(<dcterms:modified[^>]*>).*?(</dcterms:modified>)', r"\1{{DATUM}}\2", core)
core = core.replace("<dc:title></dc:title>", "<dc:title>{{TITEL}}</dc:title>")
files["docProps/core.xml"] = core
hd = clean(rd("word/header1.xml"))
# „Klausur Nr. “ + „1“ → Platzhalter
i = hd.find("Klausur Nr. "); j = hd.find(">1</w:t>", i)
assert i > 0 and j > 0
hd = hd[:j] + ">{{NR}}</w:t>" + hd[j + len(">1</w:t>"):]
files["word/header1.xml"] = hd
doc = clean(rd("word/document.xml"))
b = doc.index("<w:body>") + len("<w:body>")
start, body = doc[:b], doc[b:]
# 1) Titel
t_end = body.index("</w:p>") + 6
titel = body[:t_end].replace("Klausur Nr. 4: Wirtschaftsinformatik", "{{TITEL}}")
assert "{{TITEL}}" in titel
rest = body[t_end:]
# 2) Kopftabelle (bis zum Ende der äußeren Tabelle)
depth, k = 0, 0
for m in re.finditer(r"<w:tbl>|</w:tbl>", rest):
    depth += 1 if m.group() == "<w:tbl>" else -1
    if depth == 0: k = m.end(); break
kopf = rest[:k]
kopf = re.sub(r"(<w:t xml:space=\"preserve\"> )UML-Klassendiagramme, Klassen und Attribute in Java, Datentypen, Main-Methode, Konsolenausgabe(</w:t>)", r"\1{{THEMEN}}\2", kopf)
assert "{{THEMEN}}" in kopf
pts = re.search(r"(<w:tbl><w:tblPr><w:tblStyle w:val=\"Tabellenraster\"/><w:tblW w:w=\"0\" w:type=\"auto\"/><w:tblLook[^>]*/></w:tblPr><w:tblGrid><w:gridCol w:w=\"1093\"/>.*?</w:tbl>)", kopf, re.S).group(1)
rows = re.findall(r"<w:tr(?: [^>]*)?>.*?</w:tr>", pts, re.S)
head_row, row1, summe, erreicht = rows[0], rows[1], rows[-2], rows[-1]
row_tpl = row1.replace(">1.1<", ">{{NR}}<").replace(">9<", ">{{PKT}}<")
assert "{{NR}}" in row_tpl and "{{PKT}}" in row_tpl, row1[:400]
summe_tpl = summe.replace(">100<", ">{{SUMME}}<"); assert "{{SUMME}}" in summe_tpl
pts_tpl = pts[:pts.index(head_row)] + head_row + "{{ZEILEN}}" + summe_tpl + erreicht + "</w:tbl>"
kopf = kopf.replace(pts, pts_tpl)
sect = body[body.index("<w:sectPr"):]
out = {"files": files, "bin": {"word/media/image1.png": base64.b64encode(z.read("word/media/image1.png")).decode()},
       "start": start, "titel": titel, "kopf": kopf, "zeile": row_tpl, "ende": sect}
(ROOT / "src" / "data" / "klausur_vorlage.js").write_text("/* Bausteine der Klausurvorlage (aus quellen/Klausur_Vorlage.docx, tools/make_klausur_vorlage.py) */\nwindow.KLAUSUR_VORLAGE = " + json.dumps(out, ensure_ascii=False) + ";\n", encoding="utf-8")
print("ok", len(json.dumps(out)) // 1024, "KB")
