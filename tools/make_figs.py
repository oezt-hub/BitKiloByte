#!/usr/bin/env python3
"""Erzeugt zusätzliche Abbildungen als SVG (data/figs.js).
Alle Werte stammen aus dem Startskript der Datenbank wheresoft bzw. aus den Blättern.
Die SVGs sind eigenständig (keine CSS-Variablen), damit man sie als PNG/SVG speichern kann."""
import json
from pathlib import Path
from html import escape
from schaubilder import SCHAUBILDER

OUT = Path(__file__).resolve().parent.parent / "src" / "data" / "figs.js"
INK = "#1f2a37"
SANS = 'font-family="system-ui, -apple-system, Segoe UI, Roboto, sans-serif"'
MONO = 'font-family="DejaVu Sans Mono, Menlo, Consolas, monospace"'
GELB, BLAU, GRUEN, ROSA, LILA, TUERKIS, ORANGE, GRAU = "#fff1a8", "#cfe3ff", "#d3f2d9", "#ffd6e2", "#e6dbff", "#c9f1ee", "#ffdcbc", "#e7e9ee"
DB = "#2b3a8f"
RED = "#d6293e"


def t(x, y, s, size=14, anchor="start", weight=400, fill=INK, mono=False, italic=False, extra=""):
    fam = MONO if mono else SANS
    st = ' font-style="italic"' if italic else ""
    return f'<text x="{x}" y="{y}" {fam} font-size="{size}" font-weight="{weight}" text-anchor="{anchor}" fill="{fill}"{st}{extra}>{escape(str(s))}</text>'


def rect(x, y, w, h, fill="#fff", stroke=INK, sw=2, rx=0, extra=""):
    return f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="{rx}" fill="{fill}" stroke="{stroke}" stroke-width="{sw}"{extra}/>'


def line(x1, y1, x2, y2, stroke=INK, sw=2, dash=None):
    d = f' stroke-dasharray="{dash}"' if dash else ""
    return f'<line x1="{x1}" y1="{y1}" x2="{x2}" y2="{y2}" stroke="{stroke}" stroke-width="{sw}"{d}/>'


def path(d, stroke=INK, sw=2, fill="none", dash=None):
    ds = f' stroke-dasharray="{dash}"' if dash else ""
    return f'<path d="{d}" fill="{fill}" stroke="{stroke}" stroke-width="{sw}" stroke-linejoin="round"{ds}/>'


def head(x, y, direction, size=11, fill=INK):
    s = size
    pts = {"left": [(x, y), (x + s, y - s / 2), (x + s, y + s / 2)], "right": [(x, y), (x - s, y - s / 2), (x - s, y + s / 2)],
           "down": [(x, y), (x - s / 2, y - s), (x + s / 2, y - s)], "up": [(x, y), (x - s / 2, y + s), (x + s / 2, y + s)]}[direction]
    return f'<polygon points="{" ".join(f"{a:.1f},{b:.1f}" for a, b in pts)}" fill="{fill}"/>'


def svg(w, h, body, label):
    return f'<svg viewBox="0 0 {w} {h}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="{escape(label)}">' + "".join(body) + "</svg>"


KUNDE = [(101, "Bäckerei Schmitz", "50667", "Köln"), (102, "Zweirad Brenner", "44135", "Dortmund"), (103, "Blumenhaus Thelen", "53111", "Bonn"),
         (104, "Getränke Quelle", "45127", "Essen"), (105, "Stadtwerke Rheinaue", "50679", "Köln"), (106, "Buchhandlung Lesezeichen", "40213", "Düsseldorf"),
         (107, "Fitnessstudio Kraftwerk", "44787", "Bochum")]
ARTIKEL = [(1, "Lagerverwaltung Basic", "Software", "490"), (2, "Rechnungsprogramm Pro", "Software", "790"), (3, "Kassensystem Start", "Software", "350"),
           (4, "Schulung (1 Tag)", "Dienstleistung", "680"), (5, "Wartungsvertrag (1 Monat)", "Dienstleistung", "59"), (6, "Barcode-Scanner", "Hardware", "129.5"),
           (7, "Etikettendrucker", "Hardware", "249"), (8, "Bondrucker", "Hardware", "189"), (9, "Kassenlade", "Hardware", "79.9")]
RECHNUNG = [(1001, "bezahlt", 101), (1002, "bezahlt", 102), (1003, "bezahlt", 101), (1004, "bezahlt", 103), (1005, "offen", 104),
            (1006, "offen", 101), (1007, "bezahlt", 105), (1008, "offen", 102), (1009, "offen", 103), (1010, "offen", 105)]


def schema():
    """Relationenmodell mit Fremdschlüsselpfeilen."""
    W, H = 920, 330
    tabs = [("kunde", 20, BLAU, [("kundennr", "INTEGER", "pk"), ("firma", "VARCHAR(60)", ""), ("plz", "CHAR(5)", ""), ("ort", "VARCHAR(40)", "")]),
            ("rechnung", 250, GELB, [("rechnungsnr", "INTEGER", "pk"), ("datum", "DATE", ""), ("status", "VARCHAR(10)", ""), ("kundennr", "INTEGER", "fk")]),
            ("rechnungsposition", 480, ROSA, [("rechnungsnr", "INTEGER", "pkfk"), ("artikelnr", "INTEGER", "pkfk"), ("menge", "INTEGER", "")]),
            ("artikel", 720, GRUEN, [("artikelnr", "INTEGER", "pk"), ("bezeichnung", "VARCHAR(60)", ""), ("kategorie", "VARCHAR(20)", ""), ("preis", "DECIMAL(8,2)", "")])]
    b = [rect(0, 0, W, H, "#ffffff", "none", 0)]
    y0, hh, rh, bw = 60, 32, 28, 186
    for name, x, col, cols in tabs:
        h = hh + rh * len(cols)
        b.append(rect(x + 4, y0 + 4, bw, h, INK, "none", 0, extra=' opacity="0.9"'))
        b.append(rect(x, y0, bw, h, "#fff", INK, 2))
        b.append(rect(x, y0, bw, hh, col, INK, 2))
        b.append(t(x + bw / 2, y0 + 22, name, 16, "middle", 700, mono=True))
        for i, (c, typ, k) in enumerate(cols):
            yy = y0 + hh + rh * i + 19
            label = ("🔑 " if "pk" in k else "") + c
            b.append(t(x + 10, yy, c, 14, weight=700 if "pk" in k else 400, mono=True,
                       extra=' text-decoration="underline"' if "pk" in k else ""))
            if "fk" in k:
                b.append(t(x + 10 + len(c) * 8.5 + 4, yy, "(FK)", 11, fill="#6b7686"))
            b.append(t(x + bw - 8, yy, typ, 11, "end", fill="#6b7686", mono=True))
    def ry(i):
        return y0 + hh + rh * i + 14
    # rechnung.kundennr -> kunde.kundennr
    b.append(path(f"M250,{ry(3)} H228 V{ry(0)} H{20 + bw + 12}"))
    b.append(head(20 + bw + 1, ry(0), "left"))
    b.append(t(238, ry(3) - 6, "n", 15, "middle", 700, fill=DB)); b.append(t(216, ry(0) - 6, "1", 15, "middle", 700, fill=DB))
    # rechnungsposition.rechnungsnr -> rechnung.rechnungsnr
    b.append(path(f"M480,{ry(0)} H{250 + bw + 12}"))
    b.append(head(250 + bw + 1, ry(0), "left"))
    b.append(t(470, ry(0) - 6, "n", 15, "middle", 700, fill=DB)); b.append(t(250 + bw + 16, ry(0) - 6, "1", 15, "middle", 700, fill=DB))
    # rechnungsposition.artikelnr -> artikel.artikelnr
    b.append(path(f"M{480 + bw},{ry(1)} H{700} V{ry(0)} H{720 - 12}"))
    b.append(head(719, ry(0), "right"))
    b.append(t(480 + bw + 10, ry(1) - 6, "n", 15, "middle", 700, fill=DB)); b.append(t(708, ry(0) - 6, "1", 15, "middle", 700, fill=DB))
    b.append(t(W / 2, 32, "Relationenmodell der Datenbank wheresoft", 19, "middle", 700))
    b.append(t(20, 262, "Unterstrichen: Primärschlüssel (PK).  (FK): Fremdschlüssel.  Der Pfeil zeigt vom Fremdschlüssel zum Primärschlüssel, auf den er verweist.", 13, fill="#4a5568"))
    b.append(t(20, 286, "Beispiel: Rechnung 1004 hat kundennr = 103 → in der Tabelle kunde ist 103 das Blumenhaus Thelen.", 13, fill="#4a5568"))
    b.append(t(20, 310, "Zeilen im Startzustand: kunde 7 · rechnung 10 · rechnungsposition 21 · artikel 9", 13, fill="#4a5568"))
    return svg(W, H, b, "Relationenmodell der Datenbank wheresoft mit vier Tabellen und Fremdschlüsseln")


def grid(x, y, head_, rows, widths, rh=26, hl_cols=(), hl_rows=(), hcol=BLAU, rcol=GELB, size=13, mono_cols=(0,), head_fill="#eef1f6"):
    b = []
    tw = sum(widths)
    b.append(rect(x, y, tw, rh, head_fill, INK, 1.5))
    cx = x
    for i, (hd, w) in enumerate(zip(head_, widths)):
        if i in hl_cols:
            b.append(rect(cx, y, w, rh * (len(rows) + 1), hcol, "none", 0, extra=' opacity="0.55"'))
        b.append(t(cx + 8, y + rh - 8, hd, size, weight=700, mono=True))
        cx += w
    for r, row in enumerate(rows):
        yy = y + rh * (r + 1)
        if r in hl_rows:
            b.append(rect(x, yy, tw, rh, rcol, "none", 0, extra=' opacity="0.75"'))
        b.append(line(x, yy, x + tw, yy, "#b8c0cc", 1))
        cx = x
        for i, (v, w) in enumerate(zip(row, widths)):
            b.append(t(cx + 8, yy + rh - 8, v, size, mono=i in mono_cols))
            cx += w
    b.append(rect(x, y, tw, rh * (len(rows) + 1), "none", INK, 1.5))
    cx = x
    for w in widths[:-1]:
        cx += w
        b.append(line(cx, y, cx, y + rh * (len(rows) + 1), "#b8c0cc", 1))
    return b


def projektion_selektion():
    W, H = 900, 340
    b = [rect(0, 0, W, H, "#fff", "none", 0), t(W / 2, 30, "SELECT firma, ort FROM kunde WHERE ort = 'Köln';", 18, "middle", 700, mono=True)]
    rows = [(str(k), f, p, o) for k, f, p, o in KUNDE]
    hl = [i for i, r in enumerate(KUNDE) if r[3] == "Köln"]
    b += grid(30, 60, ["kundennr", "firma", "plz", "ort"], rows, [90, 220, 70, 110], hl_cols=(1, 3), hl_rows=hl)
    b.append(t(30 + 90 + 110, 52, "Projektion: Spalten auswählen", 13, "middle", 700, fill=DB))
    b.append(t(30 + 90 + 220 + 70 + 55, 52, "(hinter SELECT)", 12, "middle", fill=DB))
    b.append(path("M535,100 C 565,100 565,190 590,190"))
    b.append(head(598, 190, "right"))
    b.append(t(30, 300, "Gelb: Selektion – nur die Zeilen, für die die Bedingung hinter WHERE wahr ist.", 13, fill="#4a5568"))
    b.append(t(30, 322, "Blau: Projektion – nur die Spalten, die hinter SELECT stehen.", 13, fill="#4a5568"))
    res = [(f, o) for k, f, p, o in KUNDE if o == "Köln"]
    b.append(t(610, 150, "Ergebnis", 14, weight=700))
    b += grid(610, 160, ["firma", "ort"], res, [200, 80], mono_cols=(), head_fill=GELB)
    b.append(t(610, 160 + 26 * 3 + 22, "2 Zeilen, 2 Spalten", 13, fill="#4a5568"))
    return svg(W, H, b, "Projektion und Selektion an der Tabelle kunde")


def group_by():
    W, H = 920, 480
    b = [rect(0, 0, W, H, "#fff", "none", 0), t(W / 2, 30, "SELECT kategorie, COUNT(*) AS anzahl FROM artikel GROUP BY kategorie;", 17, "middle", 700, mono=True)]
    col = {"Software": BLAU, "Dienstleistung": GELB, "Hardware": GRUEN}
    y = 56
    b.append(t(30, y - 6, "artikel (9 Zeilen)", 13, weight=700))
    for i, (n, bez, kat, pr) in enumerate(ARTIKEL):
        yy = y + i * 30
        b.append(rect(30, yy, 300, 26, col[kat], INK, 1.2, rx=5))
        b.append(t(40, yy + 18, f"{n}  {bez}", 12.5))
        b.append(t(322, yy + 18, kat, 11.5, "end", 700))
    stacks = [("Software", 3), ("Dienstleistung", 2), ("Hardware", 4)]
    sx = 430
    for j, (kat, n) in enumerate(stacks):
        x = sx + j * 150
        for k in range(n):
            b.append(rect(x + k * 4, 230 - k * 22, 120, 34, col[kat], INK, 1.2, rx=5))
        b.append(t(x + 60, 290, kat, 13, "middle", 700))
        b.append(t(x + 60, 312, f"COUNT(*) = {n}", 13, "middle", 700, fill=DB, mono=True))
    b.append(path("M340,180 C 380,180 390,200 420,200"))
    b.append(head(428, 200, "right"))
    b.append(t(sx + 225, 80, "1. Stapel bilden: gleiche kategorie → ein Stapel", 13, "middle", fill="#4a5568"))
    b.append(t(sx + 225, 100, "2. je Stapel rechnen: COUNT, SUM, AVG …", 13, "middle", fill="#4a5568"))
    b.append(t(560, 352, "Ergebnis: eine Zeile je Gruppe", 13, weight=700))
    b += grid(560, 360, ["kategorie", "anzahl"], [("Software", "3"), ("Dienstleistung", "2"), ("Hardware", "4")], [160, 90], mono_cols=(1,), head_fill="#eef1f6")
    return svg(W, H, b, "GROUP BY bildet Stapel aus Zeilen mit gleicher Kategorie und zählt je Stapel")


def join(left_join=False):
    W, H = 920, 470
    sql = ("SELECT kunde.firma, rechnung.rechnungsnr FROM kunde LEFT JOIN rechnung ON kunde.kundennr = rechnung.kundennr;" if left_join
           else "SELECT … FROM rechnung INNER JOIN kunde ON rechnung.kundennr = kunde.kundennr;")
    b = [rect(0, 0, W, H, "#fff", "none", 0), t(W / 2, 28, sql, 13.5 if left_join else 15, "middle", 700, mono=True)]
    lx, rx, y0, rh = 40, 600, 70, 34
    b.append(t(lx, y0 - 12, "kunde", 15, weight=700, mono=True))
    b.append(t(rx, y0 - 12, "rechnung", 15, weight=700, mono=True))
    kpos, labels = {}, []
    for i, (k, f, p, o) in enumerate(KUNDE):
        yy = y0 + i * (rh + 8)
        lone = k in (106, 107)
        fill = (ROSA if left_join else "#f3f4f6") if lone else BLAU
        b.append(rect(lx, yy, 270, rh, fill, INK, 1.3, rx=6))
        b.append(t(lx + 10, yy + 22, str(k), 13, weight=700, mono=True))
        b.append(t(lx + 54, yy + 22, f, 13, fill=INK if (not lone or left_join) else "#8a94a6"))
        kpos[k] = yy + rh / 2
        if lone:
            labels.append((yy, left_join))
    rh2 = 26
    for j, (nr, st, k) in enumerate(RECHNUNG):
        yy = y0 + j * (rh2 + 4)
        b.append(path(f"M{lx + 270},{kpos[k]:.0f} C {lx + 420},{kpos[k]:.0f} {rx - 150},{yy + rh2 / 2} {rx},{yy + rh2 / 2}", stroke=DB, sw=1.6))
    for j, (nr, st, k) in enumerate(RECHNUNG):
        yy = y0 + j * (rh2 + 4)
        b.append(rect(rx, yy, 230, rh2, GELB, INK, 1.2, rx=5))
        b.append(t(rx + 8, yy + 18, f"{nr}  {st}", 12.5, mono=True))
        b.append(t(rx + 222, yy + 18, f"kundennr {k}", 11.5, "end", fill="#4a5568", mono=True))
    for yy, lj in labels:
        if lj:
            b.append(rect(lx + 280, yy + 4, 196, 26, "#fff", RED, 1.5, rx=6))
            b.append(t(lx + 290, yy + 22, "rechnungsnr = NULL", 13, weight=700, fill=RED, mono=True))
        else:
            b.append(t(lx + 282, yy + 23, "✗", 16, weight=700, fill="#8a94a6"))
    note_y = 400
    if left_join:
        b.append(t(lx, note_y, "LEFT JOIN: Alle Zeilen der linken Tabelle (kunde) bleiben im Ergebnis – auch 106 und 107 ohne Rechnung.", 13.5, fill="#4a5568"))
        b.append(t(lx, note_y + 24, "Ihre Spalten aus rechnung sind NULL. Mit WHERE rechnung.rechnungsnr IS NULL findet man genau diese Kunden.", 13.5, fill="#4a5568"))
        b.append(t(lx, note_y + 48, "Ergebnis: 12 Zeilen (10 mit Rechnung, 2 mit NULL).", 13.5, weight=700))
    else:
        b.append(t(lx, note_y, "INNER JOIN: Jede Linie wird eine Zeile im Ergebnis (10 Zeilen). Verbunden wird über Fremdschlüssel = Primärschlüssel.", 13.5, fill="#4a5568"))
        b.append(t(lx, note_y + 24, "Kunden ohne Rechnung (106, 107, ✗) haben keine Linie und fehlen im Ergebnis.", 13.5, fill="#4a5568"))
    return svg(W, H, b, "LEFT JOIN zeigt auch Kunden ohne Rechnung" if left_join else "INNER JOIN verbindet Rechnungen mit ihren Kunden")


def redundanz():
    W, H = 920, 360
    b = [rect(0, 0, W, H, "#fff", "none", 0), t(W / 2, 28, "Eine große Liste → zwei Tabellen ohne Redundanz", 18, "middle", 700)]
    liste = [("1001", "101", "Bäckerei Schmitz", "Köln"), ("1003", "101", "Bäckerei Schmitz", "Köln"), ("1006", "101", "Bäckerei Schmitz", "Köln"),
             ("1002", "102", "Zweirad Brenner", "Dortmund"), ("1004", "103", "Blumenhaus Thelen", "Bonn")]
    b += grid(20, 50, ["rechnungsnr", "kundennr", "firma", "ort"], liste, [100, 80, 190, 80], hl_rows=(0, 1, 2), rcol=ROSA, mono_cols=(0, 1))
    b.append(t(20, 230, "Rosa: Firma und Ort der Bäckerei stehen dreimal da (Redundanz).", 13, fill="#4a5568"))
    b.append(t(20, 252, "Zieht sie um, muss man drei Zeilen ändern – vergisst man eine,", 13, fill="#4a5568"))
    b.append(t(20, 274, "widersprechen sich die Daten (Änderungsanomalie).", 13, fill="#4a5568"))
    b.append(path("M480,120 H520"))
    b.append(head(530, 120, "right"))
    b.append(t(560, 54, "kunde", 14, weight=700, mono=True))
    b += grid(560, 62, ["kundennr", "firma", "ort"], [("101", "Bäckerei Schmitz", "Köln"), ("102", "Zweirad Brenner", "Dortmund"), ("103", "Blumenhaus Thelen", "Bonn")], [80, 170, 85], hl_cols=(0,), hcol=BLAU, mono_cols=(0,))
    b.append(t(560, 194, "rechnung", 14, weight=700, mono=True))
    b += grid(560, 202, ["rechnungsnr", "kundennr"], [("1001", "101"), ("1003", "101"), ("1006", "101"), ("1002", "102"), ("1004", "103")], [110, 90], hl_cols=(1,), hcol=GELB, mono_cols=(0, 1))
    b.append(t(790, 240, "Der Ort steht", 13, fill="#4a5568"))
    b.append(t(790, 260, "nur noch einmal.", 13, fill="#4a5568"))
    b.append(t(790, 290, "kundennr verweist", 13, fill="#4a5568"))
    b.append(t(790, 310, "auf den Kunden", 13, fill="#4a5568"))
    b.append(t(790, 330, "(Fremdschlüssel).", 13, fill="#4a5568"))
    return svg(W, H, b, "Redundanz in einer Liste und die Aufteilung in zwei Tabellen")


def normalformen():
    W, H = 920, 330
    b = [rect(0, 0, W, H, "#fff", "none", 0), t(W / 2, 30, "Drei Prüfungen, bevor eine Tabelle in die Datenbank kommt", 18, "middle", 700),
         t(W / 2, 54, "Leitfrage auf jeder Stufe: Wovon hängt dieser Wert ab?", 13.5, "middle", fill="#4a5568")]
    steps = [("1NF", "Atomar?", ["Jede Zelle enthält genau", "einen Wert."], "„Kasse, Scanner“ in einer Zelle → aufteilen", BLAU),
             ("2NF", "Ganzer Schlüssel?", ["Jedes Nicht-Schlüssel-Attribut hängt", "vom ganzen Schlüssel ab."], "bezeichnung hängt nur von artikelnr ab", GELB),
             ("3NF", "Nur vom Schlüssel?", ["Kein Nicht-Schlüssel-Attribut hängt", "von einem anderen ab."], "ort hängt von kundennr ab → Tabelle kunde", GRUEN)]
    for i, (nf, q, txt, bsp, col) in enumerate(steps):
        x, y = 24 + i * 300, 196 - i * 52
        b.append(rect(x + 4, y + 4, 276, 124, INK, "none", 0, rx=10))
        b.append(rect(x, y, 276, 124, col, INK, 2, rx=10))
        b.append(t(x + 14, y + 32, nf, 26, weight=800, mono=True))
        b.append(t(x + 86, y + 30, q, 16, weight=700))
        for j, ln in enumerate(txt):
            b.append(t(x + 14, y + 58 + j * 18, ln, 13))
        b.append(t(x + 14, y + 112, bsp, 11.5, fill="#4a5568", italic=True))
        if i < 2:
            b.append(path(f"M{x + 276},{y + 62} C {x + 290},{y + 62} {x + 286},{y + 10} {x + 296},{y + 10}"))
            b.append(head(x + 300, y + 10, "right", 10))
    return svg(W, H, b, "Treppe der Normalformen 1NF, 2NF, 3NF")


def arraylist():
    W, H = 900, 300
    b = [rect(0, 0, W, H, "#fff", "none", 0), t(W / 2, 28, "ArrayList<Rechnungsposition> positionen", 18, "middle", 700, mono=True)]
    pos = [("Schulung (1 Tag)", "2 × 680.0"), ("Kassensystem Start", "1 × 350.0"), ("Wartungsvertrag", "12 × 59.0")]
    for i, (bez, menge) in enumerate(pos):
        x = 40 + i * 190
        b.append(rect(x, 70, 170, 46, BLAU, INK, 2, rx=6))
        b.append(t(x + 10, 89, bez, 12.5, weight=700))
        b.append(t(x + 10, 107, menge, 12.5, mono=True))
        b.append(t(x + 85, 140, f"Index {i}", 13, "middle", 700, fill=DB, mono=True))
    x = 40 + 3 * 190
    b.append(rect(x, 70, 170, 46, "#fff", "#8a94a6", 2, rx=6, extra=' stroke-dasharray="6 5"'))
    b.append(t(x + 85, 98, "neue Position", 12.5, "middle", fill="#8a94a6", italic=True))
    b.append(t(x + 85, 140, "Index 3", 13, "middle", 700, fill="#8a94a6", mono=True))
    b.append(path(f"M{x + 85},40 V62"))
    b.append(head(x + 85, 68, "down"))
    b.append(t(x + 95, 50, "add(p)", 13, weight=700, mono=True))
    b.append(rect(30, 60, 760, 96, "none", INK, 1.5, rx=12, extra=' stroke-dasharray="3 4"'))
    lines = [("positionen.size()", "→ 3 (vor dem add)"), ("positionen.get(1)", "→ Kassensystem Start"), ("for (Rechnungsposition p : positionen) { … }", "→ jede Position genau einmal")]
    for i, (c, r) in enumerate(lines):
        b.append(t(40, 196 + i * 28, c, 14, mono=True, weight=700))
        b.append(t(470, 196 + i * 28, r, 14, fill="#4a5568"))
    b.append(t(40, 286, "Die Liste wächst mit: Wie viele Positionen eine Rechnung hat, muss vorher niemand wissen. Der Index beginnt bei 0.", 12.5, fill="#4a5568"))
    return svg(W, H, b, "Eine ArrayList mit drei Rechnungspositionen und Indizes")


def trycatch():
    W, H = 900, 340
    b = [rect(0, 0, W, H, "#fff", "none", 0), t(W / 2, 28, "try und catch: Der Tippfehler bringt das Programm nicht mehr zum Absturz", 17, "middle", 700)]
    b.append(rect(30, 60, 350, 150, GRUEN, INK, 2, rx=10))
    b.append(t(46, 86, "try {", 15, weight=700, mono=True))
    b.append(t(62, 112, "teilnehmer = Integer.parseInt(eingabe);", 13, mono=True))
    b.append(t(62, 136, "ok = true;", 13, mono=True))
    b.append(t(46, 196, "}", 15, weight=700, mono=True))
    b.append(rect(520, 60, 350, 150, ROSA, INK, 2, rx=10))
    b.append(t(534, 86, "catch (NumberFormatException e) {", 13.5, weight=700, mono=True))
    b.append(t(550, 112, "System.out.println(", 13, mono=True))
    b.append(t(566, 136, "\"Bitte eine ganze Zahl eingeben.\");", 13, mono=True))
    b.append(t(534, 196, "}", 15, weight=700, mono=True))
    b.append(path("M380,112 C 430,112 460,124 512,124", stroke=RED, sw=2.5))
    b.append(head(520, 124, "right", 11, RED))
    b.append(t(450, 100, "Eingabe „drei“", 12.5, "middle", 700, fill=RED))
    b.append(t(450, 150, "Ausnahme!", 12.5, "middle", 700, fill=RED))
    b.append(path("M205,210 V256 H695 V210"))
    b.append(path("M450,256 V282"))
    b.append(head(450, 290, "down"))
    b.append(rect(310, 292, 280, 34, BLAU, INK, 2, rx=8))
    b.append(t(450, 314, "Programm läuft weiter", 14, "middle", 700))
    b.append(t(214, 240, "Eingabe „3“: alles gut", 12.5, fill="#1f8a5b", weight=700))
    b.append(t(686, 240, "Hinweis statt Absturz", 12.5, "end", fill=RED, weight=700))
    return svg(W, H, b, "Ablauf von try und catch bei einer falschen Eingabe")


def aggregat():
    W, H = 900, 270
    b = [rect(0, 0, W, H, "#fff", "none", 0), t(W / 2, 28, "Aggregatfunktionen: viele Zeilen → eine Zahl", 18, "middle", 700)]
    prices = [a[3] for a in ARTIKEL]
    for i, p in enumerate(prices):
        b.append(rect(40, 48 + i * 22, 120, 19, GRUEN, INK, 1, rx=4))
        b.append(t(150, 62 + i * 22, p, 12.5, "end", mono=True))
    b.append(t(100, 260, "preis (9 Zeilen)", 12.5, "middle", 700))
    b.append(path("M175,60 L300,110 L300,170 L175,240 Z", fill="#eef3ff", sw=1.5))
    funcs = [("COUNT(*)", "9", "zählt Zeilen"), ("SUM(preis)", "3016.4", "addiert"), ("AVG(preis)", "335.155…", "Durchschnitt"), ("MIN(preis)", "59", "kleinster Wert"), ("MAX(preis)", "790", "größter Wert")]
    for i, (f, v, d) in enumerate(funcs):
        y = 62 + i * 40
        b.append(rect(330, y - 20, 250, 30, GELB, INK, 1.5, rx=6))
        b.append(t(342, y, f, 14, weight=700, mono=True))
        b.append(t(568, y, v, 14, "end", weight=700, mono=True, fill=DB))
        b.append(t(596, y, d, 13, fill="#4a5568"))
    b.append(t(330, 262, "Das Ergebnis ist genau eine Zeile – ohne GROUP BY gibt es nur eine Gruppe: die ganze Tabelle.", 12.5, fill="#4a5568"))
    return svg(W, H, b, "Aggregatfunktionen fassen alle Preise zu einer Zahl zusammen")


SCHEMA = schema()
FIGS = {
    "12.2-D": [{"after": 0, "pos": "start", "key": "schema", "cap": "Relationenmodell der Datenbank wheresoft. Im SQL-Labor können Sie mit genau diesen Tabellen arbeiten.", "svg": SCHEMA}],
    "12.2-E04": [{"after": 99, "pos": "end", "key": "schema", "cap": "Das Ergebnis aller Regeln: das Relationenmodell der wheresoft GmbH.", "svg": SCHEMA}],
    "12.2-E07": [{"after": 0, "pos": "end", "key": "schema", "cap": "Diese vier Tabellen legen Sie heute mit CREATE TABLE an.", "svg": SCHEMA}],
    "12.2-E01": [{"after": 1, "pos": "end", "key": "redundanz", "cap": "Aus der Liste mit Redundanz werden zwei Tabellen, die über die kundennr verbunden sind.", "svg": redundanz()}],
    "12.2-E05": [{"after": 0, "pos": "end", "key": "nf", "cap": "Die Normalformen als Treppe: Jede Stufe setzt die vorige voraus.", "svg": normalformen()}],
    "12.2-E09": [{"after": 2, "pos": "end", "key": "projsel", "cap": "Projektion wählt Spalten, Selektion wählt Zeilen. Gezeigt mit den echten Daten der Tabelle kunde.", "svg": projektion_selektion()}],
    "12.2-E11": [{"after": 1, "pos": "end", "key": "aggr", "cap": "Aggregatfunktionen über die Spalte preis der Tabelle artikel (Startdaten).", "svg": aggregat()}],
    "12.2-E12": [{"after": 0, "pos": "end", "key": "groupby", "cap": "GROUP BY bildet Stapel. Jede Aggregatfunktion rechnet je Stapel.", "svg": group_by()}],
    "12.2-E13": [{"after": 0, "pos": "end", "key": "innerjoin", "cap": "Jede Rechnung findet über die kundennr ihren Kunden. Kunden ohne Rechnung fallen heraus.", "svg": join(False)}],
    "12.2-E14": [{"after": 1, "pos": "end", "key": "leftjoin", "cap": "Beim LEFT JOIN bleiben alle Kunden im Ergebnis. Wo kein Partner existiert, steht NULL.", "svg": join(True)}],
    "12.1-E15": [{"after": 0, "pos": "end", "key": "arraylist", "cap": "Eine ArrayList sammelt Objekte. Jedes Element hat einen Index, die Liste wächst mit add().", "svg": arraylist()}],
    "12.1-E19": [{"after": 1, "pos": "end", "key": "trycatch", "cap": "Tritt im try-Block eine Ausnahme auf, springt das Programm in den catch-Block und läuft danach weiter.", "svg": trycatch()}],
}
for sid, liste in SCHAUBILDER.items():  # Schaubilder mit Kästen und Pfeilen (tools/schaubilder.py)
    FIGS[sid] = FIGS.get(sid, []) + liste
OUT.write_text("/* Zusätzliche Abbildungen (erzeugt von tools/make_figs.py). after = Nummer des Informationsabschnitts (ab 0), nach = Baustein im Abschnitt, hinter dem das Bild steht. */\n"
               "window.FIGS_COMMON = " + json.dumps({"schema": SCHEMA}, ensure_ascii=False) + ";\n"
               "window.FIGS = " + json.dumps(FIGS, ensure_ascii=False) + ";\n", encoding="utf-8")
# Vorschau-Seite zum Prüfen
prev = Path("/tmp/figs_preview.html")
prev.write_text("<html><body style='background:#ddd'>" + "".join(f"<h3>{k} {x['key']}</h3><div style='background:#fff;width:{780 if 'nach' in x else 920}px'>{x['svg']}</div>" for k, v in FIGS.items() for x in v) + "</body></html>", encoding="utf-8")
print("Abbildungen:", sum(len(v) for v in FIGS.values()))
