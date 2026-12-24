"""Bausteine für die Schaubilder im Stil „farbige Kästen und Pfeile“ (seit 24.12.2026).

Farben haben überall dieselbe Bedeutung:
  WERT  (orange)  konkreter Wert, Argument, Aufruf, Eingabe
  PLAN  (blau)    Bauplan, Parameter, Methodenkopf, Tabelle, Schlüssel
  GUT   (grün)    Ergebnis, Rückgabe, trifft zu
  ROT   (rot)     abgelehnt, gibt es nicht, Abbruch
  NEUTRAL (grau)  Nebensache

Code-Text bekommt eine feste Breite (textLength). Deshalb sitzen Kästen und Pfeile richtig,
egal welche Festbreitenschrift der Rechner hat. Die SVGs brauchen keine CSS-Variablen und
lassen sich einzeln als Bild speichern."""
from html import escape

W = 780
INK, SUB = "#1f2a37", "#4a5568"
WERT, PLAN, GUT, ROT, NEUTRAL = "wert", "plan", "gut", "rot", "neutral"
RAND = {WERT: "#96480f", PLAN: "#2f4499", GUT: "#1a6b40", ROT: "#b3261e", NEUTRAL: "#5b6675"}
FLAECHE = {WERT: "#fde5cd", PLAN: "#dfe6fc", GUT: "#daf2e3", ROT: "#fbdfdc", NEUTRAL: "#eef1f5"}
SANS = 'font-family="system-ui, -apple-system, Segoe UI, Roboto, sans-serif"'
MONO = 'font-family="DejaVu Sans Mono, Menlo, Consolas, monospace"'
CW = 0.602  # Zeichenbreite der Festbreitenschrift je Punkt Schriftgröße


def f(v):
    return f"{v:.1f}".rstrip("0").rstrip(".")


def breite(s, size=16):
    return len(s) * CW * size


class Kasten:
    """Lage eines gezeichneten Kastens, damit Pfeile daran ansetzen können."""
    def __init__(self, x, y, w, h):
        self.x, self.y, self.w, self.h = x, y, w, h
        self.r, self.u = x + w, y + h
        self.mx, self.my = x + w / 2, y + h / 2


class Bild:
    def __init__(self, h, label):
        self.h, self.label, self.linien, self.teile = h, label, [], []

    # ---------- Text ----------
    def text(self, x, y, s, size=14, farbe=SUB, fett=False, anker="start"):
        self.teile.append(f'<text x="{f(x)}" y="{f(y)}" {SANS} font-size="{size}" font-weight="{700 if fett else 400}" text-anchor="{anker}" fill="{farbe}">{escape(s)}</text>')

    def titel(self, x, y, s, art, anker="start"):
        self.text(x, y, s, 15.5, RAND.get(art, INK), True, anker)

    def code(self, x, y, s, size=16, farbe=INK, fett=False, anker="start"):
        b = breite(s, size)
        x0 = x - b / 2 if anker == "middle" else x - b if anker == "end" else x
        roh, s2 = s, s.lstrip(" ")
        x0 += breite(roh[:len(roh) - len(s2)], size)
        s2 = s2.rstrip(" ")
        if s2:
            self.teile.append(f'<text x="{f(x0)}" y="{f(y)}" {MONO} font-size="{size}" font-weight="{700 if fett else 400}" textLength="{f(breite(s2, size))}" lengthAdjust="spacingAndGlyphs" fill="{farbe}" xml:space="preserve">{escape(s2)}</text>')
        return x + b

    # ---------- Kästen ----------
    def rahmen(self, x, y, w, h, art=NEUTRAL, flaeche=None, sw=2, rx=8, strich=None):
        d = f' stroke-dasharray="{strich}"' if strich else ""
        self.teile.append(f'<rect x="{f(x)}" y="{f(y)}" width="{f(w)}" height="{f(h)}" rx="{rx}" fill="{flaeche or FLAECHE[art]}" stroke="{RAND[art]}" stroke-width="{sw}"{d}/>')
        return Kasten(x, y, w, h)

    def chip(self, x, y, s, art, size=16, w=None, mitte=False):
        """Code in einem farbigen Kasten; y ist die Grundlinie des Texts."""
        b = w or breite(s, size) + 18
        x0 = x - b / 2 if mitte else x
        k = self.rahmen(x0, y - size - 5, b, size + 17, art)
        self.code(x0 + b / 2, y, s, size, anker="middle")
        return k

    def zeile(self, x, y, teile, size=16):
        """Codezeile aus Text und Kästen: "text" oder ("text", art). Liefert die Kästen."""
        ks = []
        for t in teile:
            if isinstance(t, tuple):
                k = self.chip(x + 2, y, t[0], t[1], size)
                ks.append(k)
                x = k.r + 2
            else:
                x = self.code(x, y, t, size)
        return ks

    def karte(self, x, y, w, kopf, zeilen, art, size=14, zh=24, unterstrichen=False):
        """Objekt, Klasse oder Tabelle mit Kopfzeile. Liefert Kasten der ganzen Karte und je Zeile einen."""
        kh = 30
        self.rahmen(x, y, w, kh + zh * len(zeilen) + 6, art, "#ffffff")
        self.teile.append(f'<path d="M{f(x)},{f(y + kh)} v-{kh - 8} a8,8 0 0 1 8,-8 h{f(w - 16)} a8,8 0 0 1 8,8 v{kh - 8} z" fill="{FLAECHE[art]}" stroke="{RAND[art]}" stroke-width="2"/>')
        self.code(x + w / 2, y + 20, kopf, size, RAND[art], True, "middle")
        if unterstrichen:
            b = breite(kopf, size)
            self.strecke(x + w / 2 - b / 2, y + 24, x + w / 2 + b / 2, y + 24, RAND[art], 1.3)
        ks = []
        for i, z in enumerate(zeilen):
            yy = y + kh + 3 + i * zh
            if z:
                self.code(x + 12, yy + zh / 2 + size * 0.35, z, size)
            ks.append(Kasten(x, yy, w, zh))
        return Kasten(x, y, w, kh + zh * len(zeilen) + 6), ks

    def tabelle(self, x, y, kopf, zeilen, breiten, size=13, zh=25, zeilenfarbe=None, spaltenfarbe=None, name=None, pk=()):
        """Datentabelle. zeilenfarbe {zeile: art}, spaltenfarbe {spalte: art}. Liefert Kasten und zelle(z, s)."""
        if name:
            self.code(x, y - 8, name, 15, INK, True)
        gw, gh = sum(breiten), zh * (len(zeilen) + 1)
        xs = [x + sum(breiten[:i]) for i in range(len(breiten))]
        self.teile.append(f'<rect x="{f(x)}" y="{f(y)}" width="{f(gw)}" height="{f(gh)}" fill="#ffffff"/>')
        self.teile.append(f'<rect x="{f(x)}" y="{f(y)}" width="{f(gw)}" height="{f(zh)}" fill="{FLAECHE[NEUTRAL]}"/>')
        for z, art in (zeilenfarbe or {}).items():
            self.teile.append(f'<rect x="{f(x)}" y="{f(y + zh * (z + 1))}" width="{f(gw)}" height="{f(zh)}" fill="{FLAECHE[art]}"/>')
        for (sp, art) in (spaltenfarbe or {}).items():
            self.teile.append(f'<rect x="{f(xs[sp])}" y="{f(y)}" width="{f(breiten[sp])}" height="{f(gh)}" fill="{FLAECHE[art]}"/>')
        for i in range(1, len(zeilen) + 1):
            self.strecke(x, y + zh * i, x + gw, y + zh * i, "#c3cad5", 1)
        for xx in xs[1:]:
            self.strecke(xx, y, xx, y + gh, "#c3cad5", 1)
        self.teile.append(f'<rect x="{f(x)}" y="{f(y)}" width="{f(gw)}" height="{f(gh)}" rx="3" fill="none" stroke="{RAND[NEUTRAL]}" stroke-width="1.6"/>')
        gl = zh / 2 + size * 0.36
        for i, k in enumerate(kopf):
            self.code(xs[i] + 8, y + gl, k, size, INK, True)
            if i in pk:
                self.strecke(xs[i] + 8, y + gl + 3, xs[i] + 8 + breite(k, size), y + gl + 3, INK, 1.2)
        for z, zl in enumerate(zeilen):
            for i, v in enumerate(zl):
                self.code(xs[i] + 8, y + zh * (z + 1) + gl, str(v), size, RAND[ROT] if v == "NULL" else INK, v == "NULL")

        def zelle(z, s):
            return Kasten(xs[s], y + zh * (z + 1), breiten[s], zh)
        return Kasten(x, y, gw, gh), zelle

    # ---------- Linien und Pfeile ----------
    def strecke(self, x1, y1, x2, y2, farbe=INK, sw=2, strich=None):
        d = f' stroke-dasharray="{strich}"' if strich else ""
        self.teile.append(f'<line x1="{f(x1)}" y1="{f(y1)}" x2="{f(x2)}" y2="{f(y2)}" stroke="{farbe}" stroke-width="{sw}"{d}/>')

    def spitze(self, x, y, richtung, farbe):
        s, b = 13, 6
        p = {"u": [(x, y), (x - b, y - s), (x + b, y - s)], "o": [(x, y), (x - b, y + s), (x + b, y + s)],
             "r": [(x, y), (x - s, y - b), (x - s, y + b)], "l": [(x, y), (x + s, y - b), (x + s, y + b)]}[richtung]
        self.teile.append('<polygon points="' + " ".join(f"{f(a)},{f(c)}" for a, c in p) + f'" fill="{farbe}"/>')

    def pfeil(self, x1, y1, x2, y2, art=WERT, richtung="u", start=None, strich=None, sw=2.4, spitze=True):
        """Geschwungener Pfeil. richtung: wohin die Spitze zeigt (u, o, l, r); start: Richtung am Anfang."""
        farbe = RAND.get(art, art)
        start = start or richtung
        v = {"u": (0, 1), "o": (0, -1), "r": (1, 0), "l": (-1, 0)}
        a, e = v[start], v[richtung]
        xe, ye = x2 - e[0] * (11 if spitze else 0), y2 - e[1] * (11 if spitze else 0)
        d = (abs(xe - x1) if e[0] else abs(ye - y1)) * 0.5
        d0 = (abs(xe - x1) if a[0] else abs(ye - y1)) * 0.5
        d, d0 = max(d, 10), max(d0, 10)
        dash = f' stroke-dasharray="{strich}"' if strich else ""
        self.teile.append(f'<path d="M{f(x1)},{f(y1)} C{f(x1 + a[0] * d0)},{f(y1 + a[1] * d0)} {f(xe - e[0] * d)},{f(ye - e[1] * d)} {f(xe)},{f(ye)}" fill="none" stroke="{farbe}" stroke-width="{sw}"{dash}/>')
        if spitze:
            self.spitze(x2, y2, richtung, farbe)

    def weg(self, punkte, art=NEUTRAL, richtung="u", strich=None, sw=2.4):
        """Eckiger Pfeil über mehrere Punkte."""
        farbe = RAND.get(art, art)
        e = {"u": (0, 1), "o": (0, -1), "r": (1, 0), "l": (-1, 0)}[richtung]
        x2, y2 = punkte[-1]
        p = list(punkte[:-1]) + [(x2 - e[0] * 11, y2 - e[1] * 11)]
        dash = f' stroke-dasharray="{strich}"' if strich else ""
        self.teile.append('<path d="M' + " L".join(f"{f(a)},{f(b)}" for a, b in p) + f'" fill="none" stroke="{farbe}" stroke-width="{sw}" stroke-linejoin="round"{dash}/>')
        self.spitze(x2, y2, richtung, farbe)

    def nummer(self, x, y, n, art=PLAN):
        self.teile.append(f'<circle cx="{f(x)}" cy="{f(y)}" r="12" fill="{RAND[art]}"/>')
        self.text(x, y + 5, str(n), 14, "#ffffff", True, "middle")

    def punkt(self, x, y, art=PLAN, r=5):
        self.teile.append(f'<circle cx="{f(x)}" cy="{f(y)}" r="{r}" fill="{RAND[art]}"/>')

    def svg(self):
        return (f'<svg viewBox="0 0 {W} {self.h}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="{escape(self.label)}">'
                f'<rect width="{W}" height="{self.h}" fill="#ffffff"/>' + "".join(self.teile) + "</svg>")
