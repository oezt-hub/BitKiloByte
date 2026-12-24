"""Schaubilder zu den Lerneinheiten: farbige Kästen und Pfeile (Stil und Bausteine in schaubild_stil.py).

Jede Funktion zeichnet ein Bild. Der Dekorator legt fest, wo es erscheint:
    @schaubild(Lerneinheit, Informationsabschnitt ab 0, Anker, Schlüssel, Bildunterschrift)
Anker „code:2“ heißt: hinter dem zweiten Baustein dieser Art im Abschnitt (Art wie im Inhalt:
p, code, table, ul, ol, uml, er, rel … oder bei Kästen merke, achtung, tipp).
make_figs.py nimmt alle Bilder nach src/data/figs.js auf."""
from schaubild_stil import Bild, Kasten, breite, W, WERT, PLAN, GUT, ROT, NEUTRAL, INK, SUB, RAND, FLAECHE

SCHAUBILDER = {}


def schaubild(sid, after, nach, key, cap):
    def d(fn):
        SCHAUBILDER.setdefault(sid, []).append({"after": after, "nach": nach, "key": key, "cap": cap, "svg": fn().svg()})
        return fn
    return d


# ---------------------------------------------------------------- 12.1 Java

@schaubild("12.1-E08", 0, "code:2", "argument", "Beim Aufruf wird das Argument in den Parameter kopiert.")
def argument():
    b = Bild(292, "Das Argument 200 aus dem Aufruf k1.gutschreiben(200) wird in den Parameter int anzahl im Methodenkopf kopiert")
    b.titel(50, 34, "Aufruf in main: Argument (Wert)", WERT)
    a, = b.zeile(50, 74, ["k1.gutschreiben(", ("200", WERT), ");"])
    p, = b.zeile(50, 184, ["public void gutschreiben(", ("int anzahl", PLAN), ")"])
    b.pfeil(a.mx, a.u + 2, p.mx, p.y - 2)
    b.text(p.mx + 22, 128, "Der Wert wird kopiert: anzahl = 200")
    b.titel(50, 222, "Methodenkopf: Parameter (Variable mit Datentyp)", PLAN)
    b.text(W - 50, 222, "ganze Zahl → int ✓", anker="end")
    b.strecke(50, 240, W - 50, 240, "#d5dae2", 1)
    b.text(50, 268, "Im Rumpf rechnet die Methode damit weiter:")
    b.zeile(368, 268, ["punkte = 340 + ", ("200", WERT), " → ", ("540", GUT)], 15)
    return b


@schaubild("12.1-E08", 1, "code:2", "rueckgabe", "Der Rückgabewert kommt an der Aufrufstelle an und wird dort gespeichert.")
def rueckgabe():
    b = Bild(262, "Die Methode berechneWert gibt mit return 54.0 zurück. Der Wert wird in main in der Variablen wert gespeichert")
    b.titel(50, 34, "Aufruf in main", WERT)
    v, a = b.zeile(50, 74, [("double wert", PLAN), " = ", ("k1.berechneWert()", WERT), ";"])
    b.titel(50, 142, "Methode in Bonuskonto", PLAN)
    t, = b.zeile(50, 180, ["public ", ("double", PLAN), " berechneWert()"])
    r, = b.zeile(82, 222, ["return ", ("punkte / 10.0", GUT), ";"])
    b.chip(r.r + 62, 222, "54.0", GUT)
    b.code(r.r + 26, 222, "→")
    x = 640
    b.weg([(r.r + 124, r.my), (x, r.my), (x, a.my), (a.r + 18, a.my)], GUT, "l")
    b.text(x - 12, 108, "Rückgabe: 54.0", 14, RAND[GUT], True, "end")
    b.text(x - 12, 180, "Rückgabetyp double passt ✓", anker="end")
    return b


@schaubild("12.1-E01", 0, "table:1", "bauplan", "Eine Klasse, viele Objekte: gleiche Attribute, eigene Werte.")
def bauplan():
    b = Bild(306, "Aus der Klasse Rechnung entstehen die Objekte Rechnung 1001 und Rechnung 1003 mit eigenen Attributwerten")
    b.titel(40, 32, "Klasse: der Bauplan", PLAN)
    k, z = b.karte(40, 92, 190, "Rechnung", ["nummer", "kunde", "netto", "bezahlt"], PLAN, 15, 26)
    b.titel(400, 32, "Objekte: Exemplare nach diesem Bauplan", WERT)
    o1, w = b.karte(400, 46, 340, "Rechnung 1001", ["nummer  = 1001", 'kunde   = "Bäckerei Schmitz"', "netto   = 1030.0", "bezahlt = true"], WERT, 14, 20)
    o2, _ = b.karte(400, 180, 340, "Rechnung 1003", ["nummer  = 1003", 'kunde   = "Blumenhaus Thelen"', "netto   = 708.0", "bezahlt = false"], WERT, 14, 20)
    b.pfeil(k.r + 3, k.my - 10, o1.x - 3, o1.my, PLAN, "r")
    b.pfeil(k.r + 3, k.my + 10, o2.x - 3, o2.my, PLAN, "r")
    b.text(40, 262, "links: Attribute (nur die Namen)")
    b.text(40, 284, "rechts: Attributwerte je Objekt")
    return b


@schaubild("12.1-E02", 1, "code:1", "deklaration", "Jedes Attribut wird nach demselben Muster deklariert.")
def deklaration():
    b = Bild(200, "Die Zeile private double netto; besteht aus Zugriff, Datentyp, Name und Semikolon")
    y = 60
    ks = b.zeile(150, y, [("private", NEUTRAL), "  ", ("double", PLAN), "  ", ("netto", WERT), "  ", (";", NEUTRAL)], 22)
    t = [("Zugriff", "nur die Klasse", "selbst darf ran", NEUTRAL, 110), ("Datentyp", "Was passt hinein?", "eine Kommazahl", PLAN, 290),
         ("Name", "Wie heißt", "das Attribut?", WERT, 465), ("Ende", "Jede Zeile endet", "mit Semikolon", NEUTRAL, 650)]
    for k, (h, z1, z2, art, x) in zip(ks, t):
        b.pfeil(x, 122, k.mx, k.u + 3, art, "o")
        b.titel(x, 140, h, art, "middle")
        b.text(x, 160, z1, anker="middle")
        b.text(x, 179, z2, anker="middle")
    return b


@schaubild("12.1-E03", 2, "code:1", "zuweisung", "Erst rechnet Java rechts, dann speichert es links.")
def zuweisung():
    b = Bild(226, "Bei double brutto = netto * 1.19 wird zuerst rechts gerechnet und dann das Ergebnis 238.0 links in brutto gespeichert")
    l, r = b.zeile(140, 66, [("double brutto", PLAN), "  =  ", ("netto * 1.19", WERT), " ;"], 20)
    b.nummer(r.mx - 62, 28, 1, WERT)
    b.text(r.mx - 44, 33, "rechts rechnen", 14.5, RAND[WERT], True)
    b.nummer(l.mx - 62, 28, 2, GUT)
    b.text(l.mx - 44, 33, "links speichern", 14.5, RAND[GUT], True)
    b.code(r.mx, 126, "200.0 * 1.19", 16, anker="middle")
    b.pfeil(r.mx, r.u + 2, r.mx, 110, WERT, "u")
    e = b.chip(r.mx, 174, "238.0", GUT, 18, mitte=True)
    b.pfeil(r.mx, 134, r.mx, e.y - 2, WERT, "u")
    b.pfeil(e.x - 4, e.my, l.mx, l.u + 3, GUT, "o", start="l", )
    b.text(l.mx + 24, 206, "brutto hat jetzt den Wert 238.0", 14)
    return b


@schaubild("12.1-E04", 0, "table:1", "eva", "Eingabe, Verarbeitung, Ausgabe am Beispiel 350 Euro netto.")
def eva():
    b = Bild(186, "Eingabe 350,0, Verarbeitung mal 1.19, Ausgabe 416.5 Euro")
    for x, h, z, wert, art, w in [(30, "Eingabe", "Netto eintippen", "350,0", WERT, 190), (295, "Verarbeitung", "Brutto ausrechnen", "350.0 * 1.19", PLAN, 190), (560, "Ausgabe", "Ergebnis anzeigen", "Brutto: 416.5 Euro", GUT, 190)]:
        b.rahmen(x, 24, w, 104, art)
        b.titel(x + w / 2, 52, h, art, "middle")
        b.text(x + w / 2, 74, z, anker="middle")
        b.code(x + w / 2, 108, wert, 15, anker="middle", fett=True)
    b.pfeil(224, 76, 291, 76, NEUTRAL, "r")
    b.pfeil(489, 76, 556, 76, NEUTRAL, "r")
    for x, s in [(125, "Tastatur"), (390, "Programm"), (655, "Bildschirm")]:
        b.text(x, 156, s, anker="middle")
    return b


@schaubild("12.1-E04", 3, "achtung:2", "puffer", "Der Zeilenwechsel ↵ bleibt nach nextInt() liegen. Ein zusätzliches nextLine() räumt ihn weg.")
def puffer():
    b = Bild(330, "Nach der Eingabe 1001 bleibt der Zeilenwechsel im Eingabespeicher. Das nächste nextLine liest ihn als leeren Text")
    b.titel(40, 32, "Sie tippen 1001 und drücken Enter. Im Eingabespeicher liegt:", INK)
    z = b.chip(40, 74, "1001", WERT, 18)
    e = b.chip(z.r + 6, 74, "↵", ROT, 18, 40)
    b.text(e.r + 14, 73, "↵ ist der Zeilenwechsel durch die Enter-Taste")
    b.strecke(390, 104, 390, 312, "#d5dae2", 1.2)
    b.titel(40, 124, "Ohne Abhilfe: Text bleibt leer", ROT)
    b.titel(412, 124, "Mit zusätzlichem nextLine()", GUT)
    c = b.code(40, 162, "sc.nextInt()", 15)
    b.code(c, 162, "  nimmt ", 15, SUB)
    b.chip(228, 162, "1001", WERT, 15)
    b.code(40, 206, "sc.nextLine()", 15)
    b.code(172, 206, "nimmt", 15, SUB)
    b.chip(228, 206, "↵", ROT, 15, 40)
    b.text(280, 206, "→ leerer Text", 14, RAND[ROT], True)
    b.text(40, 246, "Das Programm wartet nicht auf")
    b.text(40, 266, "den Kunden, sondern läuft weiter.")
    b.code(412, 162, "sc.nextInt()", 15)
    b.code(544, 162, "nimmt", 15, SUB)
    b.chip(600, 162, "1001", WERT, 15)
    b.code(412, 206, "sc.nextLine()", 15, fett=True)
    b.code(544, 206, "nimmt", 15, SUB)
    b.chip(600, 206, "↵", ROT, 15, 40)
    b.text(652, 206, "→ weg damit")
    b.code(412, 250, "sc.nextLine()", 15)
    b.code(544, 250, "wartet auf den Kunden", 15, SUB)
    b.chip(544, 292, '"Bäckerei Schmitz"', GUT, 15)
    return b


@schaubild("12.1-E05", 2, "code:1", "konstruktor", "Die Argumente gehen der Reihe nach in die Parameter. Der Konstruktor speichert sie in den Attributen.")
def konstruktor():
    b = Bild(372, "Die drei Argumente von new Rechnung werden in die Parameter des Konstruktors kopiert und von dort in die Attribute des Objekts r1")
    b.titel(24, 30, "Aufruf in main: Argumente (Werte)", WERT)
    a = b.zeile(24, 70, ["r1 = new Rechnung(", ("1001", WERT), ",", ('"Bäckerei Schmitz"', WERT), ",", ("1030.0", WERT), ");"], 15)
    p = b.zeile(24, 172, ["public Rechnung(", ("int nummer", PLAN), ",", ("String kunde", PLAN), ",", ("double netto", PLAN), ")"], 15)
    b.titel(24, 206, "Parameter", PLAN)
    for i in range(3):
        b.pfeil(a[i].mx, a[i].u + 2, p[i].mx, p[i].y - 2, WERT)
    b.text(a[0].mx - 26, 118, "1. → 1.", anker="end")
    b.text(a[1].mx + 22, 112, "2. → 2.")
    b.text(a[2].mx + 14, 118, "3. → 3.")
    k, z = b.karte(230, 240, 440, "Objekt r1", ['nummer  = 1001', 'kunde   = "Bäckerei Schmitz"', "netto   = 1030.0", "bezahlt = false"], GUT, 14, 21)
    for i, x in enumerate((262, 430, 610)):
        b.pfeil(p[i].mx, p[i].u + 2, x, k.y - 2, PLAN)
    b.text(24, 268, "this.nummer = nummer;", 14, INK)
    b.text(24, 290, "speichert den Parameter")
    b.text(24, 312, "im Attribut des Objekts.")
    return b


@schaubild("12.1-E07", 1, "code:1", "aufruf", "Vor dem Punkt steht, welches Objekt gemeint ist. Jedes Objekt arbeitet mit seinen eigenen Werten.")
def aufruf():
    b = Bild(284, "k1.anzeigen() und k2.anzeigen() rufen dieselbe Methode an verschiedenen Objekten auf")
    b.titel(30, 30, "Aufruf", WERT)
    b.titel(280, 30, "Objekt mit eigenen Werten", PLAN)
    b.titel(570, 30, "Ausgabe", GUT)
    for i, (n, k, p) in enumerate([("k1", "Zweirad Brenner", 340), ("k2", "Café Morgenrot", 120)]):
        y = 48 + i * 104
        o, _ = b.karte(280, y, 240, f"{n} : Bonuskonto", [f'kunde  = "{k}"', f"punkte = {p}"], PLAN, 13.5, 22)
        a, = b.zeile(30, o.my + 5, [(n, WERT), ".anzeigen();"])
        b.pfeil(a.r + breite(".anzeigen();") + 10, o.my, o.x - 3, o.my, WERT, "r")
        b.pfeil(o.r + 4, o.my, 566, o.my, GUT, "r")
        b.code(572, o.my - 3, k + ":", 13.5)
        b.code(572, o.my + 17, f"{p} Punkte", 13.5)
    b.zeile(150, 270, [("Objekt", WERT), " . ", ("Methode", PLAN), " ( ) ;"], 15)
    b.text(410, 270, "So ist jeder Aufruf aufgebaut.")
    return b


@schaubild("12.1-E09", 0, "merke:1", "kapsel", "Datenkapselung: Von außen führt der Weg nur über die Methoden.")
def kapsel():
    b = Bild(300, "Der direkte Zugriff auf punkte ist gesperrt. Der Weg über die Methoden gutschreiben und einloesen ist erlaubt")
    b.titel(30, 32, "andere Klasse: BonusTest", WERT)
    b.titel(420, 32, "Objekt k3 der Klasse Bonuskonto", PLAN)
    b.rahmen(420, 46, 330, 226, PLAN, "#f4f6fe")
    p = b.rahmen(622, 66, 114, 184, ROT, "#ffffff", 2, 8, "6 4")
    b.code(p.mx, 94, "private", 14, RAND[ROT], True, "middle")
    b.code(p.mx, 162, "punkte", 15, anker="middle")
    b.code(p.mx, 186, "120", 17, INK, True, "middle")
    b.code(30, 96, "k3.punkte = -180;", 15)
    b.pfeil(214, 91, 408, 91, ROT, "r")
    b.text(432, 97, "✗ gesperrt", 15, RAND[ROT], True)
    for y, s, m in [(172, "k3.gutschreiben(50)", "gutschreiben(…)"), (232, "k3.einloesen(50)", "einloesen(…)")]:
        b.code(30, y, s, 15)
        c = b.chip(436, y, m, GUT, 14, 148)
        b.pfeil(214, y - 5, c.x - 3, y - 5, GUT, "r")
        b.pfeil(c.r + 3, y - 5, p.x - 3, y - 5, GUT, "r")
    b.text(226, 162, "✓ erlaubt", 14, RAND[GUT], True)
    b.text(226, 222, "✓ erlaubt", 14, RAND[GUT], True)
    return b


@schaubild("12.1-E10", 3, "table:1", "grenze", "Testen Sie knapp darunter, genau auf der Grenze und knapp darüber.")
def grenze():
    b = Bild(214, "Zahlenstrahl mit der Grenze 2 kg: 1.5 und 2.0 kosten 4.50 Euro, 2.1 kostet 7.50 Euro")
    b.code(W / 2, 32, "if (gewicht <= 2)", 17, INK, True, "middle")
    y, g = 128, 430
    b.rahmen(40, y - 9, g - 40, 18, GUT, rx=4)
    b.rahmen(g, y - 9, 300, 18, WERT, rx=4)
    b.strecke(g, 62, g, 176, INK, 2.4)
    b.text(g + 8, 74, "Grenze: 2 kg", 14, INK, True)
    b.titel(200, 72, "true → 4.5 Euro", GUT, "middle")
    b.titel(640, 72, "false → 7.5 Euro", WERT, "middle")
    for x, s, art, u in [(300, "1.5", GUT, "knapp darunter"), (g, "2.0", GUT, "genau auf der Grenze"), (560, "2.1", WERT, "knapp darüber")]:
        b.punkt(x, y, art, 8)
        b.chip(x, 168, s, art, 15, mitte=True)
        b.text(x, 200, u, anker="middle")
    b.text(40, 154, "0 kg")
    return b


@schaubild("12.1-E11", 0, "code:1", "kaskade", "Java prüft von oben nach unten. Die erste wahre Bedingung gewinnt.")
def kaskade():
    b = Bild(300, "Bei 8 kg ist gewicht <= 2 falsch und gewicht <= 10 wahr. Die übrigen Bedingungen werden übersprungen")
    b.zeile(40, 34, ["gewicht = ", ("8.0", WERT)])
    x = 40
    rows = [("gewicht <= 2", "nein", "kosten = 4.5", NEUTRAL), ("gewicht <= 10", "ja", "kosten = 7.5", GUT), ("gewicht <= 31.5", "", "kosten = 12.0", None), ("else", "", "kosten = 45.0", None)]
    last = None
    for i, (c, r, k, art) in enumerate(rows):
        y = 84 + i * 60
        if art:
            q = b.chip(x, y, c, art, 16, 200)
            if last:
                b.pfeil(q.mx, last.u + 2, q.mx, q.y - 2, NEUTRAL, "u")
                b.text(q.mx + 14, last.u + 20, "nein")
            last = q
        else:
            q = b.rahmen(x, y - 21, 200, 33, NEUTRAL, "#ffffff", 1.4, 8, "5 4")
            b.code(q.mx, y, c, 16, "#6b7686", anker="middle")
            b.code(330, y, k, 16, "#6b7686")
        if art == NEUTRAL:
            b.code(330, y, k, 16, "#6b7686")
            b.text(490, y, "trifft nicht zu")
        if art == GUT:
            e = b.chip(330, y, k, GUT)
            b.pfeil(q.r + 3, q.my, e.x - 3, e.my, GUT, "r")
            b.text(280, y - 14, "ja", 14.5, RAND[GUT], True, "middle")
            b.weg([(e.r + 3, e.my), (730, e.my), (730, 286)], GUT, "u")
            b.text(720, y - 14, "fertig", 14.5, RAND[GUT], True, "end")
    b.text(490, 204, "wird nicht mehr geprüft")
    b.text(490, 264, "wird nicht mehr geprüft")
    return b


@schaubild("12.1-E11", 1, "code:1", "sprung", "switch springt zum passenden case. break führt aus dem switch heraus.")
def sprung():
    b = Bild(272, "Bei art gleich E springt switch zu case E, addiert 7.5 und verlässt den switch mit break")
    a, = b.zeile(40, 50, ["switch ( ", ('"E"', WERT), " )"], 17)
    x = 260
    for i, (c, s, art) in enumerate([('case "E":', "kosten = kosten + 7.5;", GUT), ('case "A":', "kosten = 0;", NEUTRAL), ("default:", "", NEUTRAL)]):
        y = 30 + i * 66
        k = b.rahmen(x, y, 380, 56, art, None if art == GUT else "#ffffff", 2 if art == GUT else 1.4)
        fa = INK if art == GUT else "#6b7686"
        b.code(x + 14, y + 23, c, 15, fa, True)
        b.code(x + 124, y + 23, s, 15, fa)
        b.code(x + 124, y + 45, "break;", 15, fa, art == GUT)
        if art == GUT:
            b.pfeil(a.mx, a.u + 3, x - 3, k.my + 14, WERT, "r", start="u")
            b.weg([(x + 384, y + 40), (706, y + 40), (706, 244), (586, 244)], GUT, "l")
            b.text(712, y + 30, "raus", 14, RAND[GUT], True, "end")
    b.text(40, 124, "springt direkt zum")
    b.text(40, 144, "passenden Fall")
    e = b.chip(260, 249, "weiter hinter dem switch", GUT, 15, 322)
    return b


@schaubild("12.1-E12", 1, "table:1", "schleifen", "Der Unterschied ist die Stelle der Prüfung: vor oder nach dem Durchlauf.")
def schleifen():
    b = Bild(330, "while prüft vor dem Durchlauf, do-while nach dem Durchlauf")
    b.strecke(W / 2, 20, W / 2, 310, "#d5dae2", 1.2)
    def paar(x, titel, kopf, bed, rumpf, unten, u2):
        b.titel(x, 34, titel, INK)
        oben, unt = (90, 180)
        yb, yr = (oben, unt) if kopf else (unt, oben)
        q = b.chip(x + 40, yb, bed, PLAN, 15, 220)
        r = b.chip(x + 40, yr, rumpf, WERT, 15, 220)
        o, m = (q, r) if kopf else (r, q)
        b.pfeil(o.mx, 48, o.mx, o.y - 2, NEUTRAL, "u")
        b.pfeil(o.mx, o.u + 2, m.mx, m.y - 2, GUT if kopf else NEUTRAL, "u")
        if kopf:
            b.text(o.mx + 14, 134, "true", 14, RAND[GUT], True)
            b.weg([(r.x - 2, r.my), (x + 14, r.my), (x + 14, q.my), (q.x - 2, q.my)], NEUTRAL, "r")
            b.weg([(q.r + 2, q.my), (x + 300, q.my), (x + 300, 244), (x + 150, 244), (x + 150, 262)], ROT, "u")
            b.text(x + 294, 134, "false", 14, RAND[ROT], True, "end")
        else:
            b.weg([(q.x - 2, q.my), (x + 14, q.my), (x + 14, r.my), (r.x - 2, r.my)], GUT, "r")
            b.text(x + 22, 134, "true", 14, RAND[GUT], True)
            b.pfeil(q.mx, q.u + 2, q.mx, 262, ROT, "u")
            b.text(q.mx + 14, 226, "false", 14, RAND[ROT], True)
        b.text(x + 150, 282, unten, 14, INK, True, "middle")
        b.text(x + 150, 304, u2, anker="middle")
    paar(40, "while: erst prüfen", True, "gewicht <= 0", "neu eingeben", "läuft eventuell gar nicht", "Eingabe schon richtig? Gleich weiter.")
    paar(426, "do-while: erst ausführen", False, "wahl != 0", "Menü anzeigen", "läuft mindestens einmal", "Das Menü erscheint immer.")
    return b


@schaubild("12.1-E12b", 0, "table:1", "forkopf", "Der Start läuft nur einmal. Danach wechseln sich Bedingung, Rumpf und Schritt ab.")
def forkopf():
    b = Bild(296, "Reihenfolge der for-Schleife: Start, Bedingung, Rumpf, Schritt und zurück zur Bedingung")
    s, c, i = b.zeile(110, 78, ["for (", ("int i = 1", PLAN), " ; ", ("i <= 4", GUT), "   ;  ", ("i++", WERT), ")"], 19)
    r = b.chip(c.mx, 188, 'System.out.println("Paket " + i + " von 4");', NEUTRAL, 15, mitte=True)
    for k, n, t, art in [(s, 1, "Start", PLAN), (c, 2, "Bedingung", GUT), (i, 4, "Schritt", WERT)]:
        b.nummer(k.mx - 40, 30, n, art)
        b.text(k.mx - 22, 35, t, 14.5, RAND[art], True)
    b.pfeil(c.mx, c.u + 2, c.mx, r.y - 2, GUT, "u")
    b.text(c.mx - 12, 132, "true", 14, RAND[GUT], True, "end")
    b.nummer(r.x - 20, r.my, 3, NEUTRAL)
    b.pfeil(r.r - 30, r.y - 2, i.mx, i.u + 2, WERT, "o")
    b.text(i.mx + 46, 142, "nach jedem Durchlauf")
    b.pfeil(i.x + 4, i.u + 3, c.r - 14, c.u + 3, WERT, "o", start="u")
    b.text(80, 236, "Werte von i:")
    x = 180
    for v in ("1", "2", "3", "4"):
        k = b.chip(x, 237, v, GUT, 15)
        b.code(k.r + 6, 237, "→", 15)
        x = k.r + 26
    b.chip(x, 237, "5", ROT, 15)
    b.text(x + 40, 237, "5 <= 4 ist false: Die Schleife endet.", 14, RAND[ROT], True)
    b.text(80, 276, "Reihenfolge der Schritte: 1 → 2 → 3 → 4 → 2 → 3 → 4 → 2 … bis die Bedingung false ist")
    return b


@schaubild("12.1-E13", 1, "p:1", "verweis", "a2 und a3 zeigen auf dasselbe Lieferant-Objekt. Zieht die Firma um, ändert man den Ort nur einmal.")
def verweis():
    b = Bild(276, "Die Artikel a2 und a3 verweisen beide auf das Lieferant-Objekt l2, Printwerk AG in Essen")
    b.titel(30, 30, "zwei Artikel-Objekte", PLAN)
    b.titel(500, 74, "ein Lieferant-Objekt", WERT)
    l, _ = b.karte(500, 90, 250, "l2 : Lieferant", ["nummer = 72", 'firma  = "Printwerk AG"', 'ort    = "Essen"'], WERT, 13.5, 22)
    for i, (n, nr, bz, bs) in enumerate([("a2", 2002, "Etikettendrucker", 3), ("a3", 2003, "Thermorollen", 40)]):
        k, z = b.karte(30, 44 + i * 112, 300, f"{n} : Artikel", [f"{nr}, {bz}", f"bestand   = {bs}", "lieferant ="], PLAN, 13.5, 21)
        b.punkt(150, z[2].my, WERT, 6)
        b.pfeil(150, z[2].my, l.x - 3, l.my + (-14 if i == 0 else 14), WERT, "r")
    b.text(350, 62, "Verweis (Referenz)", 14, RAND[WERT], True)
    b.text(500, 222, "Gespeichert ist nur der Verweis,")
    b.text(500, 242, "keine Kopie der Firma.")
    return b


@schaubild("12.1-E13", 2, "p:1", "kette", "Lesen Sie die Kette von links nach rechts: erst der Lieferant, dann seine Firma.")
def kette():
    b = Bild(196, "a2.getLieferant().getFirma() liefert erst das Lieferant-Objekt l2 und dann den Text Printwerk AG")
    a, g, h = b.zeile(140, 56, [("a2", PLAN), ".", ("getLieferant()", WERT), ".", ("getFirma()", GUT)], 19)
    for k, x, t, u, art in [(a, 130, "a2 : Artikel", "hier beginnt es", PLAN), (g, 370, "l2 : Lieferant", "der Lieferant von a2", WERT), (h, 640, '"Printwerk AG"', "seine Firma als Text", GUT)]:
        q = b.chip(x, 138, t, art, 15, mitte=True)
        b.pfeil(k.mx, k.u + 2, x, q.y - 2, art, "u")
        b.text(x, 174, u, anker="middle")
    return b


@schaubild("12.1-E14", 1, "ol:1", "uebersetzen", "Jeder Aufruf im Code wird ein Pfeil im Sequenzdiagramm.")
def uebersetzen():
    b = Bild(292, "Die Zeilen suche(2001) und a.auslagern(5) aus dem Code werden zu Pfeilen im Sequenzdiagramm")
    b.titel(24, 30, "Code in Lager", PLAN)
    b.titel(420, 30, "Sequenzdiagramm", PLAN)
    b.code(24, 82, "lager.auslagern(2001, 5)", 14, SUB)
    z1, = b.zeile(24, 142, [("Artikel a = suche(2001);", WERT)], 14)
    b.code(24, 188, "if (a != null)", 14, SUB)
    z2, = b.zeile(44, 230, [("a.auslagern(5);", WERT)], 14)
    lx, ax = 480, 690
    for x, n in [(lx, "lager : Lager"), (ax, "a : Artikel")]:
        b.rahmen(x - 62, 46, 124, 28, PLAN, rx=3)
        b.code(x, 65, n, 13, anker="middle")
        b.strecke(x - breite(n, 13) / 2, 69, x + breite(n, 13) / 2, 69, INK, 1)
        b.strecke(x, 74, x, 280, RAND[NEUTRAL], 1.6, "6 5")
    b.nummer(z1.r + 18, z1.my, 1, WERT)
    b.nummer(z2.r + 18, z2.my, 2, WERT)
    b.weg([(lx, 122), (lx + 44, 122), (lx + 44, 148), (lx + 2, 148)], WERT, "l")
    b.nummer(lx - 22, 134, 1, WERT)
    b.code(lx + 54, 140, "suche(2001)", 13)
    b.pfeil(lx, 224, ax - 1, 224, WERT, "r")
    b.nummer(lx - 22, 224, 2, WERT)
    b.code((lx + ax) / 2, 214, "auslagern(5)", 13, anker="middle")
    b.pfeil(ax, 262, lx + 1, 262, NEUTRAL, "l", strich="7 5")
    b.text((lx + ax) / 2, 253, "Rückgabe", anker="middle")
    return b


@schaubild("12.1-E15", 0, "table:1", "liste", "Die Liste wächst mit add. Der erste Eintrag hat den Index 0.")
def liste():
    b = Bild(262, "ArrayList mit den Artikeln 2001 und 2002 auf Index 0 und 1. Mit add(a3) kommt Index 2 dazu")
    b.code(40, 34, "ArrayList<Artikel> liste", 16, INK, True)
    b.rahmen(30, 88, 720, 84, PLAN, "#f4f6fe", 2, 10)
    xs = [44, 282, 520]
    for i, (n, t) in enumerate([("a1", "Barcode-Scanner"), ("a2", "Etikettendrucker"), ("a3", "Thermorollen")]):
        neu = i == 2
        k = b.rahmen(xs[i], 100, 216, 60, GUT if neu else WERT, None, 2, 8, "6 4" if neu else None)
        b.code(k.mx, 124, n, 15, INK, True, "middle")
        b.code(k.mx, 146, t, 14, anker="middle")
        b.code(k.mx, 196, f"Index {i}", 14, RAND[PLAN], True, "middle")
    b.code(520, 50, "liste.add(a3)", 16, RAND[GUT], True)
    b.pfeil(628, 58, 628, 98, GUT, "u")
    b.zeile(44, 240, ["liste.get(0) → ", ("a1", WERT)], 15)
    b.code(282, 240, "liste.size() → vorher 2, nachher 3", 15)
    return b


@schaubild("12.1-E15", 1, "p:1", "foreach", "In jedem Durchlauf steht a für den nächsten Artikel der Liste.")
def foreach():
    b = Bild(230, "Bei for (Artikel a : liste) steht a nacheinander für die Artikel 2001, 2002 und 2003")
    a, l = b.zeile(190, 52, ["for ( ", ("Artikel a", WERT), " : ", ("liste", PLAN), " )"], 19)
    b.text(a.x - 60, 92, "für jeden Artikel a", 14, RAND[WERT], True)
    b.text(l.x - 4, 92, "in der Liste", 14, RAND[PLAN], True)
    for i, t in enumerate(("2001 Barcode-Scanner", "2002 Etikettendrucker", "2003 Thermorollen")):
        x = 30 + i * 246
        b.text(x + 114, 132, f"{i + 1}. Durchlauf: a ist", anker="middle")
        k = b.chip(x + 114, 166, t, WERT, 14.5, 226, mitte=True)
        b.code(x + 114, 206, "a.anzeigen();", 14.5, anker="middle")
        if i < 2:
            b.pfeil(k.r + 1, k.my, k.r + 19, k.my, NEUTRAL, "r")
    return b


@schaubild("12.1-E16", 0, "merke:1", "suche", "Lineare Suche: Bei einem Treffer endet die Methode sofort, null kommt erst nach dem letzten Artikel.")
def suche():
    b = Bild(280, "suche(2002) vergleicht 2001 und 2002 und gibt den Artikel zurück. suche(2099) vergleicht alle drei Artikel und gibt null zurück")
    for r, (nr, wert) in enumerate([("2002", 1), ("2099", 9)]):
        y = 60 + r * 136
        b.zeile(24, y, ["suche(", (nr, WERT), ")"], 16)
        for i, n in enumerate(("2001", "2002", "2003")):
            x = 200 + i * 120
            treffer, weiter = i == wert, i > wert
            art = GUT if treffer else NEUTRAL
            if weiter:
                q = b.rahmen(x, y - 21, 76, 33, NEUTRAL, "#ffffff", 1.4, 8, "5 4")
                b.code(q.mx, y, n, 16, "#6b7686", anker="middle")
                b.text(q.mx, y + 34, "nicht geprüft", anker="middle")
            else:
                q = b.chip(x, y, n, art, 16, 76)
                b.text(q.mx, y + 34, "✓ passt" if treffer else "passt nicht", 14, RAND[GUT] if treffer else SUB, treffer, "middle")
            if i == 0:
                b.pfeil(158, y - 4, x - 3, y - 4, NEUTRAL, "r")
            elif not weiter:
                b.pfeil(x - 41, y - 4, x - 3, y - 4, NEUTRAL, "r")
            if treffer:
                b.weg([(q.mx, y + 42), (q.mx, y + 62), (596, y + 62)], GUT, "r")
                b.chip(600, y + 67, "return a;", GUT, 16)
            if r == 1 and i == 2:
                e = b.chip(600, y, "return null;", ROT, 16)
                b.pfeil(q.r + 3, y - 4, e.x - 3, y - 4, ROT, "r")
    b.text(600, 238, "kein Treffer: erst nach")
    b.text(600, 257, "der Schleife")
    return b


@schaubild("12.1-E17", 1, "code:2", "super", "super(…) gibt drei Werte an den Konstruktor von Kunde weiter. Die ustId speichert Firmenkunde selbst.")
def superaufruf():
    b = Bild(396, "Die Argumente von new Firmenkunde gehen in dessen Konstruktor. Drei davon gibt super an den Konstruktor von Kunde weiter")
    a = b.zeile(16, 48, ["new Firmenkunde(", ("601", WERT), ",", ('"Café Morgenrot"', WERT), ",", ('"Bonn"', WERT), ",", ('"DE123456789"', WERT), ")"], 14)
    b.titel(440, 138, "Konstruktor von Firmenkunde", PLAN)
    p = b.zeile(16, 138, ["Firmenkunde(", ("kundennr", PLAN), ",", ("name", PLAN), ",", ("ort", PLAN), ",", ("ustId", PLAN), ")"], 14)
    for x, y in zip(a, p):
        b.pfeil(x.mx, x.u + 2, y.mx, y.y - 2, WERT)
    s = b.zeile(48, 210, ["super(", ("kundennr", PLAN), ",", ("name", PLAN), ",", ("ort", PLAN), ");"], 14)
    for x, y in zip(p, s):
        b.pfeil(x.mx, x.u + 2, y.mx, y.y - 2, PLAN)
    b.code(500, 210, "this.ustId = ustId;", 14)
    b.pfeil(p[3].mx, p[3].u + 2, 575, 194, PLAN, "u")
    b.rahmen(16, 258, 748, 122, GUT, "#ffffff")
    b.titel(290, 282, "ein einziges Firmenkunde-Objekt", GUT)
    k = b.rahmen(30, 294, 440, 74, PLAN)
    b.text(k.x + 12, 314, "geerbt von Kunde", 14, RAND[PLAN], True)
    b.code(k.x + 12, 335, 'kundennr = 601   ort = "Bonn"', 14)
    b.code(k.x + 12, 356, 'name = "Café Morgenrot"', 14)
    e = b.rahmen(486, 294, 264, 74, WERT)
    b.text(e.x + 12, 314, "eigener Teil von Firmenkunde", 14, RAND[WERT], True)
    b.code(e.x + 12, 345, 'ustId = "DE123456789"', 14)
    b.pfeil(s[1].mx, s[1].u + 2, k.mx, k.y - 2, PLAN)
    b.pfeil(575, 218, e.mx, e.y - 2, WERT)
    return b


@schaubild("12.1-E18", 2, "merke:1", "polymorphie", "Polymorphie: derselbe Aufruf, aber jedes Objekt benutzt seine eigene Methode.")
def polymorphie():
    b = Bild(296, "Der Aufruf k.berechnePreis(680.0) ergibt je nach Objekt 659.6, 646.0 oder 680.0 Euro")
    b.titel(20, 30, "derselbe Aufruf", WERT)
    a = b.chip(20, 166, "k.berechnePreis(680.0)", WERT, 13.5)
    b.titel(280, 30, "Objekt und seine Methode", PLAN)
    b.titel(660, 30, "Preis", GUT)
    for i, (n, kl, r, p) in enumerate([("Café Morgenrot", "Firmenkunde", "immer: 3", "659.6"), ("Lena Hoffmann", "Privatkunde", "erste Bestellung: 5", "646.0"), ("Tim Weber", "Privatkunde", "sonst: 0", "680.0")]):
        y = 46 + i * 82
        k = b.rahmen(280, y, 320, 68, PLAN)
        b.text(k.x + 14, y + 21, n, 14, INK, True)
        b.code(k.r - 14, y + 21, kl, 13.5, RAND[PLAN], True, "end")
        b.code(k.x + 14, y + 41, "berechneRabattProzent()", 13.5)
        b.code(k.x + 14, y + 60, "→ " + r, 13.5)
        c = b.chip(660, k.my + 6, p, GUT, 16)
        b.pfeil(a.r + 2, a.my + (i - 1) * 7, k.x - 3, k.my, WERT, "r")
        b.pfeil(k.r + 3, k.my, c.x - 3, k.my, GUT, "r")
    return b


@schaubild("12.1-E20", 0, "table:1", "textzahl", "Das Fenster liefert immer Text. Zum Rechnen wird daraus mit parseInt eine Zahl.")
def textzahl():
    b = Bild(238, "Die Eingabe 3 im Fenster kommt als Text an und wird mit Integer.parseInt zur ganzen Zahl 3")
    b.rahmen(24, 40, 230, 130, NEUTRAL, "#ffffff")
    b.rahmen(24, 40, 230, 26, NEUTRAL)
    b.text(36, 58, "Eingabe")
    b.text(40, 92, "Wie viele Teilnehmende?", 14, INK)
    b.rahmen(40, 102, 198, 26, NEUTRAL, "#ffffff", 1.4, 3)
    b.code(50, 120, "3", 15)
    ok = b.rahmen(104, 138, 70, 24, NEUTRAL, sw=1.4, rx=4)
    b.text(ok.mx, 155, "OK", 14, INK, anker="middle")
    s = b.chip(386, 116, '"3"', WERT, 20, 80, mitte=True)
    z = b.chip(680, 116, "3", GUT, 20, 80, mitte=True)
    b.pfeil(258, s.my, s.x - 3, s.my, WERT, "r")
    b.pfeil(s.r + 3, s.my, z.x - 3, z.my, GUT, "r")
    b.code(533, 92, "Integer.parseInt", 14, INK, True, "middle")
    b.titel(386, 60, "Text: String", WERT, "middle")
    b.titel(680, 60, "Zahl: int", GUT, "middle")
    b.code(386, 160, '"3" + "3" → "33"', 14, anker="middle")
    b.code(680, 160, "3 + 3 → 6", 14, anker="middle")
    b.text(24, 212, "Bei „drei“ löst parseInt eine NumberFormatException aus. Deshalb steht die Zeile in einem try-Block.")
    return b


@schaubild("12.1-E20", 2, "p:1", "parallel", "Zwei Arrays, ein Index: Unter derselben Nummer stehen Kurs und Preis.")
def parallel():
    b = Bild(214, "Der gewählte Kurs Kassensystem Start steht in kurse auf Index 1. In preise steht auf Index 1 der Preis 680.0")
    xs, w = [130, 338, 546], 204
    for i in range(3):
        b.code(xs[i] + w / 2, 30, f"Index {i}", 14, RAND[GUT] if i == 1 else SUB, i == 1, "middle")
    for y, n, art, vs in [(42, "kurse", PLAN, ("Excel Grundlagen", "Kassensystem Start", "Datenschutz kompakt")), (128, "preise", WERT, ("340.0", "680.0", "190.0"))]:
        b.code(24, y + 25, n, 16, INK, True)
        for i, v in enumerate(vs):
            b.rahmen(xs[i], y, w - 4, 38, GUT if i == 1 else art, None if i == 1 else "#ffffff", 2, 5)
            b.code(xs[i] + w / 2 - 2, y + 24, v, 14, anker="middle")
    m = xs[1] + w / 2 - 2
    b.pfeil(m, 82, m, 126, GUT, "u")
    b.text(m + 14, 110, "gleiche Stelle: nr = 1", 14, RAND[GUT], True)
    b.code(24, 200, "kurse[1] gewählt → preise[1] ist 680.0", 15)
    return b


@schaubild("12.1-E21", 0, "code:1", "array", "Ein Name, fünf Plätze. Der Index zählt ab 0, deshalb ist 4 der letzte.")
def array():
    b = Bild(236, "Array ausgaenge mit den Werten 12, 7, 15, 4, 9 auf den Plätzen 0 bis 4. Den Index 5 gibt es nicht")
    b.code(24, 112, "ausgaenge", 17, INK, True)
    b.pfeil(122, 107, 146, 107, NEUTRAL, "r")
    for i, (v, t) in enumerate(zip((12, 7, 15, 4, 9), ("Mo", "Di", "Mi", "Do", "Fr"))):
        x = 150 + i * 88
        b.text(x + 42, 74, t, anker="middle")
        b.rahmen(x, 84, 84, 46, WERT, rx=4)
        b.code(x + 42, 113, str(v), 18, INK, True, "middle")
        b.code(x + 42, 152, str(i), 16, RAND[PLAN], True, "middle")
    b.text(24, 152, "Index", 14, RAND[PLAN], True)
    x = 602
    b.rahmen(x, 84, 84, 46, ROT, "#ffffff", 1.6, 4, "5 4")
    b.text(x + 42, 113, "✗", 18, RAND[ROT], True, "middle")
    b.code(x + 42, 152, "5", 16, RAND[ROT], True, "middle")
    b.text(x + 42, 174, "gibt es nicht", 14, RAND[ROT], anker="middle")
    b.zeile(150, 38, ["ausgaenge[0] → ", ("12", WERT)], 15)
    b.pfeil(170, 48, 170, 82, WERT, "u")
    b.zeile(400, 38, ["ausgaenge[3] → ", ("4", WERT)], 15)
    b.pfeil(434, 48, 434, 82, WERT, "u")
    for p, q in (((150, 166), (150, 178)), ((150, 178), (586, 178)), ((586, 178), (586, 166))):
        b.strecke(*p, *q, RAND[PLAN])
    b.code(150, 210, "ausgaenge.length → 5 Plätze, letzter Index 5 - 1 = 4", 15)
    return b


@schaubild("12.1-E22", 0, "table:1", "fensterteile", "Jeder Teil des Fensters ist ein Objekt einer Klasse aus javax.swing.")
def fensterteile():
    b = Bild(320, "Skizze des Buchungsfensters mit Pfeilen zu den Klassen JFrame, JLabel, JComboBox, JTextField und JButton")
    fx, fy, fw = 200, 40, 380
    b.rahmen(fx, fy, fw, 236, NEUTRAL, "#ffffff")
    kopf = b.rahmen(fx, fy, fw, 32, NEUTRAL)
    b.text(fx + 14, fy + 21, "Schulungsbuchung", 14, INK, True)
    b.text(fx + fw - 14, fy + 21, "✕", 14, INK, anker="end")
    def feld(sp, z, s, art, knopf=False):
        k = b.rahmen(fx + 14 + sp * 180, fy + 46 + z * 47, 170, 34, art, None if knopf else "#ffffff", 1.8, 5)
        b.text(k.mx if knopf else k.x + 10, k.y + 22, s, 14, INK, anker="middle" if knopf else "start")
        return k
    l = feld(0, 0, "Schulung:", NEUTRAL)
    c = feld(1, 0, "Excel Grundlagen  ▾", PLAN)
    feld(0, 1, "Teilnehmende:", NEUTRAL)
    t = feld(1, 1, "3", WERT)
    bu = feld(0, 2, "Buchen", GUT, True)
    le = feld(1, 2, "Leeren", GUT, True)
    feld(0, 3, "Meldung:", NEUTRAL)
    m = feld(1, 3, "Gebucht: 1020.0 Euro", NEUTRAL)
    for n, x, k, art, seite in [("JFrame", 20, kopf, NEUTRAL, "r"), ("JLabel", 20, l, NEUTRAL, "r"), ("JButton", 20, bu, GUT, "r"),
                                ("JComboBox", 640, c, PLAN, "l"), ("JTextField", 640, t, WERT, "l"), ("JButton", 640, le, GUT, "l"), ("JLabel", 640, m, NEUTRAL, "l")]:
        q = b.chip(x, k.my + 3.5, n, art, 14, 118)
        if seite == "r":
            b.pfeil(q.r + 2, q.my, k.x - 2, k.my, art, "r")
        else:
            b.pfeil(q.x - 2, q.my, k.r + 2, k.my, art, "l")
    b.text(W / 2, 304, "Raster GridLayout(4, 2): 4 Zeilen, 2 Spalten, gefüllt von links nach rechts", anker="middle")
    return b


@schaubild("12.1-E22", 1, "ol:1", "ereignis", "Das Programm wartet. Erst der Klick löst den Ablauf aus.")
def ereignis():
    b = Bild(262, "Klick auf Buchen, Java ruft actionPerformed auf, buchenGeklickt liest und rechnet, meldung.setText zeigt den Preis")
    def kasten(x, y, w, n, titel, code, art):
        k = b.rahmen(x, y, w, 72, art)
        b.nummer(x + 20, y + 22, n, art)
        b.text(x + 40, y + 27, titel, 14.5, RAND[art], True)
        b.code(x + 14, y + 56, code, 14)
        return k
    a = kasten(24, 24, 200, 1, "Klick", "[ Buchen ]", WERT)
    j = kasten(290, 24, 200, 2, "Java meldet", "ActionEvent e", NEUTRAL)
    p = kasten(556, 24, 204, 3, "Zuhörer", "actionPerformed(e)", PLAN)
    r = kasten(500, 162, 260, 4, "lesen und rechnen", "buchenGeklickt()", PLAN)
    m = kasten(160, 162, 260, 5, "anzeigen", "meldung.setText(…)", GUT)
    b.pfeil(a.r + 3, a.my, j.x - 3, j.my, WERT, "r")
    b.pfeil(j.r + 3, j.my, p.x - 3, p.my, NEUTRAL, "r")
    b.pfeil(p.mx, p.u + 3, p.mx, r.y - 3, PLAN, "u")
    b.text(p.mx - 14, 134, "e.getSource() == buchenKnopf", 14, anker="end")
    b.pfeil(r.x - 3, r.my, m.r + 3, m.my, GUT, "l")
    b.weg([(m.x - 3, m.my), (70, m.my), (70, a.u + 3)], NEUTRAL, "o", "6 5")
    b.text(82, 134, "wartet auf den nächsten Klick")
    return b


# ---------------------------------------------------------------- 12.2 Datenbanken

FAHRZEUG = [("1", "K-WS 101", "VW ID.3"), ("2", "K-WS 102", "Škoda Octavia"), ("3", "K-WS 12", "Ford Transit")]


@schaubild("12.2-E01", 2, "rel:1", "einmal", "Jede Fahrt merkt sich nur die Nummer. Das Kennzeichen steht nur einmal da.")
def einmal():
    b = Bild(256, "Drei Fahrten mit der Fahrzeugnummer 3 verweisen auf dieselbe Zeile K-WS 12, Ford Transit in der Tabelle fahrzeug")
    _, z = b.tabelle(30, 48, ["fahrtnr", "km", "fahrzeugnr"], [("501", "46", "1"), ("502", "112", "3"), ("503", "38", "1"), ("504", "95", "3"), ("505", "60", "3")], [80, 60, 106], 13, 25, {1: WERT, 3: WERT, 4: WERT}, name="fahrt", pk=(0,))
    _, k = b.tabelle(412, 73, ["fahrzeugnr", "kennzeichen", "modell"], FAHRZEUG, [104, 108, 126], 13, 25, {2: PLAN}, name="fahrzeug", pk=(0,))
    ziel = k(2, 0)
    for i in (1, 3, 4):
        c = z(i, 2)
        b.pfeil(c.r + 2, c.my, ziel.x - 2, ziel.my, WERT, "r")
    b.text(412, 206, "Neues Kennzeichen? Nur hier ändern.", 14, RAND[PLAN], True)
    b.text(30, 224, "Fremdschlüssel: verweist auf ein Fahrzeug", 14, RAND[WERT], True)
    b.text(412, 228, "Alle drei Fahrten bleiben richtig.", 14)
    return b


def mengen(b, x, w, links, rechts, paare, tl, tr, y0=70, dy=42):
    """Zwei Mengen mit Verbindungslinien (Kardinalität an konkreten Daten)."""
    kw = (w - 60) / 2
    b.titel(x + kw / 2, y0 - 14, tl, WERT, "middle")
    b.titel(x + w - kw / 2, y0 - 14, tr, PLAN, "middle")
    n = max(len(links), len(rechts))
    def ys(m):
        return [y0 + (n - m) * dy / 2 + i * dy for i in range(m)]
    L = [b.rahmen(x, y, kw, 30, WERT) for y in ys(len(links))]
    R = [b.rahmen(x + w - kw, y, kw, 30, PLAN) for y in ys(len(rechts))]
    for k, s in list(zip(L, links)) + list(zip(R, rechts)):
        b.text(k.mx, k.my + 5, s, 14, INK, anker="middle")
    for i, j in paare:
        b.punkt(L[i].r, L[i].my, NEUTRAL, 3.5)
        b.punkt(R[j].x, R[j].my, NEUTRAL, 3.5)
        b.strecke(L[i].r, L[i].my, R[j].x, R[j].my, RAND[NEUTRAL], 2)
    return L, R


@schaubild("12.2-E02", 1, "ol:1", "einszuviele", "Von links nach rechts sind es viele, von rechts nach links genau einer: 1:n.")
def einszuviele():
    b = Bild(270, "Murat Aydın ist mit den Fahrten 502 und 504 verbunden, jede Fahrt aber nur mit einer Person")
    mengen(b, 30, 400, ["Sabine Krüger", "Murat Aydın", "Lena Vogt"], ["Fahrt 501", "Fahrt 502", "Fahrt 503", "Fahrt 504"], [(0, 0), (1, 1), (1, 3), (2, 2)], "Mitarbeiter", "Fahrt")
    b.titel(470, 82, "Frage 1: von einer Person aus", WERT)
    b.text(470, 104, "Murat Aydın hat zwei Fahrten: viele.")
    b.text(470, 124, "Das n steht bei Fahrt.", 14, INK, True)
    b.titel(470, 166, "Frage 2: von einer Fahrt aus", PLAN)
    b.text(470, 188, "Fahrt 502 hat eine Person: genau eine.")
    b.text(470, 208, "Die 1 steht bei Mitarbeiter.", 14, INK, True)
    b.text(230, 256, "Mitarbeiter  1  ——  unternimmt  ——  n  Fahrt", 15, INK, True, "middle")
    return b


@schaubild("12.2-E03", 1, "table:1", "dreiarten", "Zählen Sie die Linien an einem Kasten: Gehen irgendwo mehrere ab, heißt es auf der anderen Seite „viele“.")
def dreiarten():
    b = Bild(262, "Drei Zuordnungsbilder: 1 zu 1 Fahrzeug und Tankkarte, 1 zu n Fahrzeug und Fahrt, n zu m Mitarbeiter und Fahrzeug")
    for x, t, l, r, p, tl, tr, s in [
            (18, "1:1", ["K-WS 101", "K-WS 102", "K-WS 12"], ["Karte 1", "Karte 2", "Karte 3"], [(0, 0), (1, 1), (2, 2)], "Fahrzeug", "Tankkarte", "überall nur eine Linie"),
            (276, "1:n", ["K-WS 101", "K-WS 12"], ["501", "502", "503"], [(0, 0), (0, 2), (1, 1)], "Fahrzeug", "Fahrt", "nur links mehrere Linien"),
            (534, "n:m", ["Krüger", "Vogt", "Aydın"], ["K-WS 101", "K-WS 102", "K-WS 12"], [(0, 0), (0, 1), (1, 0), (2, 2)], "Mitarbeiter", "Fahrzeug", "auf beiden Seiten mehrere")]:
        mengen(b, x, 228, l, r, p, tl, tr, 88)
        b.code(x + 114, 34, t, 20, INK, True, "middle")
        b.text(x + 114, 238, s, anker="middle")
    b.strecke(261, 20, 261, 246, "#d5dae2", 1.2)
    b.strecke(519, 20, 519, 246, "#d5dae2", 1.2)
    return b


@schaubild("12.2-E04", 3, "ol:1", "nachschlagen", "Der Fremdschlüssel führt genau zu der Zeile, in der er Primärschlüssel ist.")
def nachschlagen():
    b = Bild(290, "Fahrt 502 verweist mit persnr 202 auf Murat Aydın und mit fahrzeugnr 3 auf K-WS 12, Ford Transit")
    _, z = b.tabelle(180, 38, ["fahrtnr", "datum", "km", "persnr", "fahrzeugnr"], [("502", "05.11.2026", "112", "202", "3")], [80, 104, 56, 76, 104], 13, 27, {0: WERT}, name="fahrt", pk=(0,))
    _, m = b.tabelle(20, 146, ["persnr", "name", "abteilung"], [("201", "Sabine Krüger", "Vertrieb"), ("202", "Murat Aydın", "Support"), ("203", "Lena Vogt", "Vertrieb")], [76, 130, 100], 13, 27, {1: PLAN}, name="mitarbeiter", pk=(0,))
    _, k = b.tabelle(424, 146, ["fahrzeugnr", "kennzeichen", "modell"], FAHRZEUG, [104, 108, 126], 13, 27, {2: PLAN}, name="fahrzeug", pk=(0,))
    p, f1 = z(0, 3), z(0, 4)
    b.weg([(p.mx, p.u + 2), (p.mx, 110), (346, 110), (346, m(1, 2).my), (m(1, 2).r + 2, m(1, 2).my)], WERT, "l")
    b.weg([(f1.mx, f1.u + 2), (f1.mx, 120), (394, 120), (394, k(2, 0).my), (k(2, 0).x - 2, k(2, 0).my)], WERT, "r")
    b.text(20, 278, "persnr 202 → Murat Aydın", 14, RAND[WERT], True)
    b.text(424, 278, "fahrzeugnr 3 → K-WS 12, Ford Transit", 14, RAND[WERT], True)
    return b


@schaubild("12.2-E05", 2, "table:1", "teilabhaengig", "Nur menge braucht beide Teile des Schlüssels. Alles andere wandert in eigene Tabellen.")
def teilabhaengig():
    b = Bild(268, "datum, fahrzeugnr, kennzeichen und modell hängen nur von auftragsnr ab, bezeichnung und preis nur von leistungsnr, menge von beiden")
    b.rahmen(150, 40, 480, 58, NEUTRAL, "#ffffff", 1.6, 10, "6 4")
    b.text(W / 2, 28, "zusammengesetzter Primärschlüssel", 14, SUB, True, "middle")
    a = b.chip(250, 75, "auftragsnr", PLAN, 16, 160, mitte=True)
    l = b.chip(530, 75, "leistungsnr", GUT, 16, 160, mitte=True)
    for x, w, zeilen, art, t in [(20, 270, ("datum, fahrzeugnr,", "kennzeichen, modell"), PLAN, "nur vom Auftrag"), (320, 140, ("menge",), WERT, "von beiden"), (490, 270, ("bezeichnung,", "preis"), GUT, "nur von der Leistung")]:
        k = b.rahmen(x, 164, w, 58, art)
        for i, s in enumerate(zeilen):
            b.code(k.mx, k.my + 5 + (i * 20 - 10 if len(zeilen) > 1 else 0), s, 15, anker="middle")
        b.text(k.mx, 248, t, 14.5, RAND[art], True, "middle")
    b.pfeil(a.mx - 30, a.u + 3, 155, 162, PLAN)
    b.pfeil(a.mx + 40, a.u + 3, 372, 162, WERT)
    b.pfeil(l.mx - 40, l.u + 3, 408, 162, WERT)
    b.pfeil(l.mx + 30, l.u + 3, 625, 162, GUT)
    return b


@schaubild("12.2-E05", 3, "p:1", "umweg", "Der Umweg über fahrzeugnr heißt transitive Abhängigkeit. Er bekommt eine eigene Tabelle.")
def umweg():
    b = Bild(224, "auftragsnr bestimmt fahrzeugnr, fahrzeugnr bestimmt kennzeichen und modell. Der hintere Teil wird zur Tabelle fahrzeug")
    b.rahmen(276, 58, 484, 112, GUT, "#f4fbf6", 1.8, 10, "7 5")
    a = b.chip(24, 112, "auftragsnr", PLAN, 16)
    z = b.chip(300, 112, "fahrzeugnr", WERT, 16)
    k = b.chip(580, 94, "kennzeichen", NEUTRAL, 16, 130)
    m = b.chip(580, 146, "modell", NEUTRAL, 16, 130)
    b.pfeil(a.r + 3, a.my, z.x - 3, z.my, PLAN, "r")
    b.text((a.r + 276) / 2, 90, "bestimmt", anker="middle")
    b.pfeil(z.r + 3, z.my, k.x - 3, k.my, WERT, "r")
    b.pfeil(z.r + 3, z.my, m.x - 3, m.my, WERT, "r")
    b.text(470, 84, "bestimmt", anker="middle")
    b.titel(24, 34, "auftrag", PLAN)
    b.titel(276, 46, "neue Tabelle fahrzeug", GUT)
    b.text(24, 204, "In auftrag bleibt nur fahrzeugnr als Fremdschlüssel. Kennzeichen und Modell stehen je Fahrzeug einmal.")
    return b


@schaubild("12.2-E05", 4, "table:1", "treppe", "Die Normalformen als Treppe: Jede Stufe setzt die vorige voraus.")
def treppe():
    b = Bild(284, "Treppe mit drei Stufen: 1. NF ein Wert pro Feld, 2. NF ganzer Schlüssel, 3. NF kein Umweg")
    st = [("1. NF", "ein Wert pro Feld", "leistungen: L1, L5", "→ zwei Zeilen", WERT), ("2. NF", "ganzer Schlüssel", "preis hängt nur an", "leistungsnr → leistung", PLAN), ("3. NF", "kein Umweg", "modell hängt an", "fahrzeugnr → fahrzeug", GUT)]
    for i, (n, q, z1, z2, art) in enumerate(st):
        x, y = 20 + i * 250, 146 - i * 58
        b.rahmen(x, y, 240, 268 - y, art)
        b.code(x + 16, y + 32, n, 20, RAND[art], True)
        b.text(x + 16, y + 58, q, 15, INK, True)
        b.text(x + 16, y + 82, z1)
        b.text(x + 16, y + 102, z2)
        if i < 2:
            b.pfeil(x + 120, y - 4, x + 247, y - 26, NEUTRAL, "r", start="o")
    b.text(20, 34, "Beispiele aus der Werkstattliste")
    return b


@schaubild("12.2-E07", 2, "code:1", "spalte", "Jede Zeile in CREATE TABLE beschreibt eine Spalte.")
def spalte():
    b = Bild(284, "raumnr VARCHAR(5) PRIMARY KEY besteht aus Name, Datentyp und Zusatz und wird zur ersten Spalte der Tabelle raum")
    n, d, z = b.zeile(170, 62, [("raumnr", WERT), "  ", ("VARCHAR(5)", PLAN), "  ", ("PRIMARY KEY", GUT), " ,"], 18)
    for k, t, art in [(n, "Name", WERT), (d, "Datentyp", PLAN), (z, "Zusatz", GUT)]:
        b.titel(k.mx, 28, t, art, "middle")
    b.text(d.mx, 104, "höchstens 5 Zeichen", anker="middle")
    b.text(z.mx, 104, "eindeutig, nie leer", anker="middle")
    _, c = b.tabelle(170, 176, ["raumnr", "bezeichnung", "plaetze"], [("", "", "")], [130, 200, 130], 15, 32, spaltenfarbe={0: WERT}, name="raum", pk=(0,))
    b.pfeil(n.mx, n.u + 2, 235, 174, WERT)
    b.text(170, 266, "Die Tabelle ist angelegt, aber noch leer. Die Daten kommen in E08 mit INSERT.")
    return b


@schaubild("12.2-E07", 3, "merke:1", "reihenfolge", "Erst die Tabellen, auf die verwiesen wird, dann die mit Fremdschlüssel.")
def reihenfolge():
    b = Bild(250, "Zuerst raum und teilnehmer anlegen, dann kurs, zuletzt buchung")
    def tab(x, y, n, zeilen, nr, art):
        k, z = b.karte(x, y, 176, n, zeilen, art, 14, 23)
        b.nummer(x + 2, y + 2, nr, art)
        return k, z
    r, rz = tab(24, 24, "raum", ["raumnr"], 1, PLAN)
    t, tz = tab(24, 152, "teilnehmer", ["teilnehmernr"], 1, PLAN)
    k, kz = tab(302, 24, "kurs", ["kursnr", "raumnr ↑"], 2, WERT)
    c, cz = tab(580, 86, "buchung", ["kursnr ↑", "teilnehmernr ↑"], 3, GUT)
    b.pfeil(k.x - 3, kz[1].my, r.r + 3, rz[0].my, WERT, "l")
    b.pfeil(c.x - 3, cz[0].my, k.r + 3, kz[0].my, GUT, "l")
    b.pfeil(c.x - 3, cz[1].my, t.r + 3, tz[0].my, GUT, "l")
    b.text(230, 232, "Der Pfeil zeigt auf die Tabelle, die es schon geben muss.")
    return b


@schaubild("12.2-E08", 0, "code:1", "zuordnung", "Die Werte gehören der Reihe nach zu den Spalten.")
def zuordnung():
    b = Bild(300, "Die Werte 211, Jana, Krause, Personal gehören der Reihe nach zu den Spalten teilnehmernr, vorname, nachname, abteilung")
    b.titel(24, 28, "Spalten", PLAN)
    s = b.zeile(24, 66, ["INSERT INTO teilnehmer (", ("teilnehmernr", PLAN), " , ", ("vorname", PLAN), " , ", ("nachname", PLAN), " , ", ("abteilung", PLAN), ")"], 14)
    b.titel(24, 128, "Werte", WERT)
    b.code(24, 166, "VALUES", 14)
    v = [b.chip(k.mx, 166, t, WERT, 14, mitte=True) for k, t in zip(s, ("211", "'Jana'", "'Krause'", "'Personal'"))]
    b.code(v[0].x - 14, 166, "(", 14)
    b.code(v[3].r + 4, 166, ");", 14)
    for x, y in zip(v[:-1], v[1:]):
        b.code(x.r + 4, 166, ",", 14)
    b.text(24, 212, "neue Zeile in teilnehmer:")
    _, z = b.tabelle(222, 214, ["teilnehmernr", "vorname", "nachname", "abteilung"], [("211", "Jana", "Krause", "Personal")], [134, 116, 126, 126], 14, 30, {0: GUT})
    for i in range(4):
        b.pfeil(s[i].mx, s[i].u + 2, v[i].mx, v[i].y - 2, PLAN)
        b.pfeil(v[i].mx, v[i].u + 2, z(0, i).mx, 212, WERT)
    b.text(222, 294, "Texte in einfachen Anführungszeichen, Zahlen ohne", 14)
    return b


@schaubild("12.2-E09", 1, "code:1", "projsel2", "WHERE wählt Zeilen (Selektion), SELECT wählt Spalten (Projektion).")
def projsel2():
    b = Bild(336, "Aus der Tabelle teilnehmer werden die Zeilen mit Abteilung Vertrieb und davon die Spalten vorname und nachname ausgewählt")
    b.zeile(24, 38, ["SELECT ", ("vorname, nachname", PLAN), " FROM teilnehmer WHERE ", ("abteilung = 'Vertrieb'", WERT)], 13.5)
    rows = [("201", "Sabine", "Krüger", "Vertrieb"), ("202", "Murat", "Aydın", "Support"), ("203", "Lena", "Vogt", "Vertrieb"), ("204", "Paul", "Richter", "Support"), ("205", "Jonas", "Becker", "Buchhaltung")]
    t, z = b.tabelle(24, 108, ["teilnehmernr", "vorname", "nachname", "abteilung"], rows, [112, 84, 88, 106], 13, 27, {0: WERT, 2: WERT})
    b.text(24, 294, "Ausschnitt aus der Tabelle teilnehmer")
    x0, x1 = z(0, 1).x, z(0, 2).r
    b.rahmen(x0, 102, x1 - x0, t.u - 96, PLAN, "none", 3, 6)
    b.text((x0 + x1) / 2, 92, "diese Spalten", 14, RAND[PLAN], True, "middle")
    b.text(24, 318, "orange: diese Zeilen erfüllen die Bedingung", 14, RAND[WERT], True)
    _, e = b.tabelle(556, 146, ["vorname", "nachname"], [("Sabine", "Krüger"), ("Lena", "Vogt")], [98, 98], 13.5, 29, {0: GUT, 1: GUT})
    b.titel(556, 134, "Ergebnis", GUT)
    b.pfeil(t.r + 6, 189, 550, 189, GUT, "r")
    b.text(556, 256, "2 Zeilen, 2 Spalten")
    return b


@schaubild("12.2-E09", 2, "code:2", "undoder", "AND nimmt nur die Schnittmenge, OR alles aus beiden Kreisen.")
def undoder():
    b = Bild(330, "Zwei Kreise: Kategorie Software und Kosten unter 200. In der Schnittmenge liegt nur Tabellenkalkulation")
    for cx, art in ((290, PLAN), (490, WERT)):
        b.teile.append(f'<ellipse cx="{cx}" cy="150" rx="200" ry="112" fill="{FLAECHE[art]}" fill-opacity="0.6" stroke="{RAND[art]}" stroke-width="2.4"/>')
    b.code(170, 24, "kategorie = 'Software'", 14, RAND[PLAN], True, "middle")
    b.code(610, 24, "kosten < 200", 14, RAND[WERT], True, "middle")
    b.text(180, 146, "SQL für Einsteiger", 14, INK, anker="middle")
    b.text(180, 166, "240 Euro", anker="middle")
    k = b.rahmen(300, 124, 180, 56, GUT)
    b.text(k.mx, 147, "Tabellenkalkulation …", 14, INK, True, "middle")
    b.text(k.mx, 167, "180 Euro", anker="middle")
    for i, s in enumerate(("Datenschutz, 90", "Kundengespräche, 120", "Erste Hilfe, 60", "Präsentieren, 150", "Brandschutz, 75")):
        b.text(584, 106 + i * 23, s, 14, INK, anker="middle")
    b.zeile(60, 304, [("AND", GUT)], 15)
    b.text(116, 304, "nur die Mitte: 1 Kurs", 14.5, INK)
    b.zeile(400, 304, [("OR", NEUTRAL)], 15)
    b.text(448, 304, "beide Kreise zusammen: 7 Kurse", 14.5, INK)
    return b


@schaubild("12.2-E10", 1, "table:1", "muster", "Das Muster muss auf den ganzen Text passen.")
def muster():
    b = Bild(282, "Das Muster Prozent für Prozent passt auf SQL für Einsteiger. Das Muster Unterstrich e Prozent passt auf Lena")
    for x, titel, teile, erg in [
            (30, "titel LIKE '%für%'", [("%", "SQL␣", WERT, "beliebig viele Zeichen"), ("für", "für", GUT, "genau so"), ("%", "␣Einsteiger", WERT, "beliebig viele Zeichen")], "passt auf „SQL für Einsteiger“"),
            (500, "vorname LIKE '_e%'", [("_", "L", PLAN, "ein Zeichen"), ("e", "e", GUT, "genau so"), ("%", "na", WERT, "beliebig viele")], "passt auf „Lena“")]:
        b.code(x, 34, titel, 16, INK, True)
        cx = x
        for i, (m, t, art, e) in enumerate(teile):
            w = max(breite(t, 17) + 22, 84 if x == 30 else 60)
            u = b.chip(cx, 146, t, art, 17, w)
            o = b.chip(u.mx, 82, m, art, 17, mitte=True)
            b.pfeil(o.mx, o.u + 2, u.mx, u.y - 2, art)
            cx = u.r + 8
        b.text(x, 184, "✓ " + erg, 14.5, RAND[GUT], True)
    b.strecke(30, 206, W - 30, 206, "#d5dae2", 1.2)
    b.zeile(30, 238, [("%", WERT), "  beliebig viele Zeichen, auch keines"], 15)
    b.zeile(440, 238, [("_", PLAN), "  genau ein Zeichen"], 15)
    b.text(30, 270, "␣ steht hier für das Leerzeichen.")
    return b


KAT = [("Kasse", ("1001", "1005", "1008", "1011", "1015")), ("Software", ("1002", "1004", "1006", "1009", "1012", "1013")), ("Drucker", ("1003", "1010", "1016")), ("Netzwerk", ("1007", "1014"))]


@schaubild("12.2-E11", 1, "table:1", "aggregat", "Eine Aggregatfunktion macht aus vielen Zeilen einen einzigen Wert.")
def aggregat():
    b = Bild(268, "Die 16 Werte der Spalte dauer_min ergeben COUNT 16, SUM 640, AVG 40, MIN 10, MAX 95")
    d = [45, 30, 20, 90, 60, 15, 95, 35, 40, 25, 50, 65, 30, 15, 10, 15]
    b.titel(24, 32, "dauer_min in 16 Tickets", PLAN)
    for i, v in enumerate(d):
        x, y = 24 + (i % 4) * 66, 48 + (i // 4) * 48
        art = GUT if v == 10 else ROT if v == 95 else PLAN
        b.rahmen(x, y, 58, 38, art, rx=5)
        b.code(x + 29, y + 24, str(v), 15, anker="middle", fett=art != PLAN)
    b.pfeil(296, 140, 366, 140, NEUTRAL, "r")
    b.text(331, 126, "alle", anker="middle")
    for i, (n, v, e, art) in enumerate([("COUNT(*)", "16", "Zeilen gezählt", WERT), ("SUM(dauer_min)", "640", "alle addiert", WERT), ("AVG(dauer_min)", "40", "640 : 16", WERT), ("MIN(dauer_min)", "10", "kleinster Wert", GUT), ("MAX(dauer_min)", "95", "größter Wert", ROT)]):
        y = 58 + i * 42
        b.code(380, y, n, 15)
        b.code(518, y, "→", 15)
        k = b.chip(544, y, v, art, 15, 60)
        b.text(k.r + 16, y, e)
    return b


@schaubild("12.2-E12", 0, "table:1", "stapel", "GROUP BY bildet Stapel. COUNT zählt dann je Stapel.")
def stapel():
    b = Bild(296, "16 Tickets werden nach Kategorie in vier Stapel sortiert: Kasse 5, Software 6, Drucker 3, Netzwerk 2")
    b.zeile(24, 38, ["SELECT kategorie, ", ("COUNT(*)", GUT), " FROM ticket GROUP BY ", ("kategorie", WERT)], 15)
    for i, (k, ts) in enumerate(KAT):
        x = 40 + i * 184
        for j, t in enumerate(ts):
            y = 194 - j * 23
            b.rahmen(x, y, 148, 23, WERT if i % 2 == 0 else PLAN, sw=1.4, rx=4)
            b.code(x + 74, y + 16, "Ticket " + t, 13, anker="middle")
        b.code(x + 74, 238, k, 15, INK, True, "middle")
        b.chip(x + 74, 274, str(len(ts)), GUT, 16, 50, mitte=True)
    return b


@schaubild("12.2-E12", 2, "table:1", "filterkette", "WHERE filtert vor dem Gruppieren, HAVING danach.")
def filterkette():
    b = Bild(262, "Ablauf: FROM 16 Tickets, WHERE filtert Zeilen, GROUP BY bildet Gruppen, HAVING filtert Gruppen, ORDER BY sortiert")
    xs = [16, 168, 320, 472, 624]
    ds = [("FROM", "Tabelle holen", "16 Tickets", NEUTRAL), ("WHERE", "filtert Zeilen", "hier nicht nötig", WERT), ("GROUP BY", "bildet Gruppen", "6 Kunden", PLAN), ("HAVING", "filtert Gruppen", "3 Kunden", GUT), ("ORDER BY", "sortiert", "zum Schluss", NEUTRAL)]
    for i, (n, t, e, art) in enumerate(ds):
        k = b.rahmen(xs[i], 40, 136, 84, art)
        b.code(k.mx, 66, n, 16, RAND[art], True, "middle")
        b.text(k.mx, 88, t, 14, INK, anker="middle")
        b.text(k.mx, 110, e, anker="middle")
        if i:
            b.pfeil(xs[i] - 15, 82, xs[i] - 1, 82, NEUTRAL, "r")
    b.text(16, 26, "So arbeitet die Datenbank die Abfrage ab:", 14, INK, True)
    b.text(16, 162, "HAVING COUNT(*) >= 3 prüft jede Gruppe:", 14, INK, True)
    for i, (k, n) in enumerate([("501", 4), ("502", 3), ("503", 2), ("504", 3), ("505", 2), ("506", 2)]):
        x, ja = 16 + i * 126, n >= 3
        q = b.rahmen(x, 176, 114, 62, GUT if ja else NEUTRAL, None if ja else "#ffffff", 2 if ja else 1.4, 8, None if ja else "5 4")
        b.text(q.mx, 200, "Kunde " + k, 14, INK if ja else "#6b7686", ja, "middle")
        b.text(q.mx, 224, f"{n} Tickets " + ("✓" if ja else "✗"), 14, RAND[GUT] if ja else "#6b7686", ja, "middle")
    return b


def verbund(b, links_kunde, y0=74):
    ku = [("501", "Bäckerei Hoffmann"), ("503", "Elektro Schmitz"), ("506", "Modehaus Krämer"), ("507", "Optik Brenner")]
    ti = [("1001", "501"), ("1003", "501"), ("1004", "503"), ("1009", "506")]
    kx, tx = (24, 540) if links_kunde else (510, 24)
    K, T = {}, []
    for i, (n, f1) in enumerate(ku):
        allein = n == "507"
        art = (GUT if links_kunde else NEUTRAL) if allein else PLAN
        k = b.rahmen(kx, y0 + i * 44 + (34 if allein and links_kunde else 0), 246, 34, art, None if (links_kunde or not allein) else "#ffffff", 2, 6, None if (links_kunde or not allein) else "5 4")
        b.code(k.x + 12, k.my + 5, n, 14, INK, True)
        b.text(k.x + 52, k.my + 5, f1, 14, INK)
        K[n] = k
    for i, (n, kn) in enumerate(ti):
        t = b.rahmen(tx, y0 + i * 44, 216, 34, WERT, rx=6)
        b.code(t.x + 12, t.my + 5, n, 14, INK, True)
        b.code(t.r - 12, t.my + 5, "kundennr " + kn, 13, anker="end")
        T.append((t, K[kn]))
    for t, k in T:
        l, r = (k, t) if links_kunde else (t, k)
        b.pfeil(l.r, l.my, r.x, r.my, NEUTRAL, "r", spitze=False)
    b.code(kx, y0 - 14, "kunde", 15, RAND[PLAN], True)
    b.code(tx, y0 - 14, "ticket", 15, RAND[WERT], True)
    return K


@schaubild("12.2-E13", 1, "code:1", "innen", "Jede Linie wird eine Zeile im Ergebnis. Wer keine Linie hat, fehlt.")
def innen():
    b = Bild(312, "Tickets sind über kundennr mit Kunden verbunden. Optik Brenner hat kein Ticket und fehlt im Ergebnis")
    b.zeile(24, 34, ["ON ", ("ticket.kundennr", WERT), " = ", ("kunde.kundennr", PLAN)], 15)
    K = verbund(b, False, 86)
    k = K["507"]
    b.text(k.x - 14, k.my + 5, "✗ kein Ticket", 14, RAND[ROT], True, "end")
    b.text(24, 288, "Ausschnitt mit vier Tickets: Das Ergebnis hat vier Zeilen. Optik Brenner kommt nicht vor.")
    return b


@schaubild("12.2-E14", 1, "table:1", "links", "LEFT JOIN behält alle Zeilen der linken Tabelle. Wo der Partner fehlt, steht NULL.")
def links():
    b = Bild(330, "Alle vier Kunden bleiben im Ergebnis. Optik Brenner hat kein Ticket, dort steht NULL")
    b.zeile(24, 34, ["FROM ", ("kunde", PLAN), " LEFT JOIN ", ("ticket", WERT), " ON …"], 15)
    K = verbund(b, True, 86)
    k = K["507"]
    q = b.chip(330, k.my + 5, "ticketnr = NULL", ROT, 14)
    b.pfeil(k.r + 3, k.my, q.x - 3, k.my, GUT, "r")
    b.text(24, 312, "Ausschnitt: vier Tickets ergeben vier Zeilen, dazu eine Zeile für Optik Brenner mit NULL.")
    return b
