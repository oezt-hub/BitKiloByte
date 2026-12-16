window.LEHRKRAFT = window.LEHRKRAFT || {};
window.LEHRKRAFT["12.2-M13"] = {
"auto": true,
"ablauf": [
{
"l": "Wiederholungseinstieg",
"m": 10,
"so": "Einzelarbeit / Partnerarbeit",
"x": "Startskript ausführen lassen. Frage c) ist der Einstieg: Der Weg „von Hand“ ist genau das, was der JOIN macht."
},
{
"l": "Information",
"m": 30,
"so": "Plenum",
"x": "Am Datenblatt mit zwei Fingern zeigen: linker Finger auf der Rechnung, rechter Finger sucht den Kunden mit derselben Nummer. Dann die Abfrage am Beamer. Die Bedingung hinter ON einmal weglassen und die 70 Zeilen zeigen."
},
{
"l": "Arbeitsphase",
"m": 35,
"so": "Einzelarbeit / Partnerarbeit",
"x": "Aufgaben 1 bis 3 auf Papier, Aufgaben 4 und 6 am Rechner, Aufgabe 5 auf Papier."
},
{
"l": "Sicherung und Reflexion",
"m": 15,
"so": "Plenum",
"x": "Aufgabe 4 d besprechen, Reflexionsfrage (Bogen zurück zu Blatt M01)."
}
],
"qa": [],
"pool": [
{
"id": "12.2-M13-A1",
"afb": "I",
"p": 3,
"type": "open",
"q": "**Von Hand verbinden**. Benutzen Sie das Datenblatt. Ergänzen Sie die Kundennummer und die Firma.",
"loesung": "Siehe Lösung im Blatt.",
"eh": [
{
"p": 3,
"x": "vollständig und fachlich richtig (siehe Lösung)"
}
],
"space": 70,
"auto": true
},
{
"id": "12.2-M13-A2",
"afb": "I",
"p": 3,
"type": "open",
"q": "**Die Verbindungsbedingung**. Über welche Spalte werden die Tabellen verbunden?\na) rechnung und kunde:\nb) rechnungsposition und artikel:\nc) rechnungsposition und rechnung:",
"loesung": "a) kundennr b) artikelnr c) rechnungsnr",
"eh": [
{
"p": 1,
"x": "a) kundennr"
},
{
"p": 1,
"x": "b) artikelnr"
},
{
"p": 1,
"x": "c) rechnungsnr"
}
],
"space": 130,
"auto": true
},
{
"id": "12.2-M13-A3",
"afb": "I",
"p": 1,
"type": "open",
"q": "**Lückencode**. Gesucht sind die Rechnungsnummer und der Ort des Kunden für alle Rechnungen. Ergänzen Sie die vier Lücken.\nIhre Lösung:",
"loesung": "Die Lücken der Reihe nach: INNER JOIN, ON, kunde.",
"eh": [
{
"p": 1,
"x": "vollständig und fachlich richtig (siehe Lösung)"
}
],
"space": 70,
"auto": true,
"code": "SELECT rechnung.rechnungsnr, kunde.ort\nFROM rechnung\n________ ________ kunde ____ rechnung.kundennr = ________.kundennr;",
"lines": false
},
{
"id": "12.2-M13-A4",
"afb": "II",
"p": 12,
"type": "open",
"q": "**Abfragen schreiben**. Führen Sie das Startskript aus. Schreiben Sie die Abfragen und notieren Sie die Anzahl der Zeilen.\na) Rechnungsnummer, Datum und Firma aller Rechnungen. Zeilen:\nb) Rechnungsnummer und Firma aller Rechnungen an Kunden aus Köln. Zeilen:\nc) Bezeichnung und Menge aller Positionen der Rechnung 1007. Zeilen:\nd) Die Rechnungsnummern aller Rechnungen, auf denen der Artikel Barcode-Scanner steht. Zeilen:",
"loesung": "a) 10 Zeilen. Die Abfrage steht im Informationsteil, Abschnitt 1. b) 5 Zeilen **Ergebnis (5 Zeilen):** **c)** 3 Zeilen **Ergebnis (3 Zeilen):** **d)** 4 Zeilen **Ergebnis (4 Zeilen):**",
"eh": [
{
"p": 12,
"x": "vollständig und fachlich richtig (siehe Lösung); Teilpunkte nach Anteil"
}
],
"space": 160,
"auto": true,
"lcode": "SELECT rechnung.rechnungsnr, kunde.firma\nFROM rechnung\nINNER JOIN kunde ON rechnung.kundennr = kunde.kundennr\nWHERE kunde.ort = 'Köln';"
},
{
"id": "12.2-M13-A5",
"afb": "II",
"p": 6,
"type": "open",
"q": "**Fehlersuche**. Beschreiben Sie den Fehler und seine Folge.\na) `SELECT rechnung.rechnungsnr, kunde.firma FROM rechnung INNER JOIN kunde;`\nb) `SELECT rechnung.rechnungsnr, kunde.firma FROM rechnung INNER JOIN kunde ON rechnung.rechnungsnr = kunde.kundennr;`\nc) `SELECT kundennr, firma FROM rechnung INNER JOIN kunde ON rechnung.kundennr = kunde.kundennr;`",
"loesung": "Siehe Lösung im Blatt.",
"eh": [
{
"p": 1,
"x": "a) vollständig und fachlich richtig (siehe Lösung)"
},
{
"p": 1,
"x": "b) vollständig und fachlich richtig (siehe Lösung)"
},
{
"p": 4,
"x": "c) vollständig und fachlich richtig (siehe Lösung)"
}
],
"space": 130,
"auto": true
},
{
"id": "12.2-M13-A6",
"afb": "II",
"p": 4,
"type": "open",
"q": "**Von der Frage zur Abfrage**. Die Buchhaltung fragt: „Welche Firmen haben im März 2027 eine Rechnung bekommen?“ Zeigen Sie Rechnungsnummer, Datum und Firma.",
"loesung": "**Ergebnis (4 Zeilen):**",
"eh": [
{
"p": 4,
"x": "vollständig und fachlich richtig (siehe Lösung)"
}
],
"space": 70,
"auto": true,
"lcode": "SELECT rechnung.rechnungsnr, rechnung.datum, kunde.firma\nFROM rechnung\nINNER JOIN kunde ON rechnung.kundennr = kunde.kundennr\nWHERE rechnung.datum >= '2027-03-01' AND rechnung.datum <= '2027-03-31';"
},
{
"id": "12.2-M13-A7",
"afb": "III",
"p": 8,
"type": "open",
"q": "**Der Rechnungsbetrag**. Hinter SELECT darf gerechnet werden: `rechnungsposition.menge * artikel.preis`.\na) Zeigen Sie für die Rechnung 1001 zu jeder Position die Bezeichnung und den Gesamtpreis (Menge mal Preis).\nb) Berechnen Sie mit SUM den Betrag der ganzen Rechnung 1001. Ergebnis:",
"loesung": "a) **Ergebnis (3 Zeilen):** **b)** 2418 Euro. Das ist derselbe Betrag wie bei der Rechnung 1001 in 12.1 (Blatt M15). **Ergebnis (1 Zeile):**",
"eh": [
{
"p": 4,
"x": "a) vollständig und fachlich richtig (siehe Lösung)"
},
{
"p": 4,
"x": "b) vollständig und fachlich richtig (siehe Lösung)"
}
],
"space": 100,
"auto": true,
"lcode": "SELECT artikel.bezeichnung,\n       rechnungsposition.menge * artikel.preis AS gesamtpreis\nFROM rechnungsposition\nINNER JOIN artikel ON rechnungsposition.artikelnr = artikel.artikelnr\nWHERE rechnungsposition.rechnungsnr = 1001;"
},
{
"id": "12.2-M13-A8",
"afb": "III",
"p": 4,
"type": "open",
"q": "**Alle Rechnungsbeträge**. Kombinieren Sie JOIN und GROUP BY: Zeigen Sie für jede Rechnungsnummer den Rechnungsbetrag. Welche Rechnung hat den höchsten Betrag?",
"loesung": "Den höchsten Betrag hat die Rechnung 1007. **Ergebnis (10 Zeilen):**",
"eh": [
{
"p": 4,
"x": "vollständig und fachlich richtig (siehe Lösung)"
}
],
"space": 70,
"auto": true,
"lcode": "SELECT rechnungsposition.rechnungsnr,\n       SUM(rechnungsposition.menge * artikel.preis) AS betrag\nFROM rechnungsposition\nINNER JOIN artikel ON rechnungsposition.artikelnr = artikel.artikelnr\nGROUP BY rechnungsposition.rechnungsnr;"
}
],
"ziel": "Die Lernenden verbinden zwei und drei Tabellen mit INNER JOIN und bilden die Verbindungsbedingung aus Fremdschlüssel und Primärschlüssel.",
"kopien": "Blatt M13 für alle. Datenblatt liegt vor.",
"stolpersteine": "ON vergessen. Falsche Spalten in der Verbindungsbedingung. Spaltennamen ohne Tabellennamen, wenn die Spalte in beiden Tabellen vorkommt.",
"hinweise": [
"**Hinweis:** Die Materialien schreiben die Tabellennamen immer aus (rechnung.kundennr). Kurznamen für Tabellen (Alias) sparen Tipparbeit, erhöhen aber für diese Lerngruppe die Fehlerzahl. Die ältere Schreibweise mit Komma und WHERE wird nicht eingeführt."
]
};
