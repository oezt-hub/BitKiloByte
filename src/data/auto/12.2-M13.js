window.CONTENT = window.CONTENT || {};
window.CONTENT["12.2-M13"] = {
"auto": true,
"situation": "Die Buchhaltung der wheresoft GmbH braucht eine Liste aller offenen Rechnungen mit dem Namen der Firma. In der Tabelle rechnung steht aber nur die Kundennummer. Der Name steht in der Tabelle kunde. Die Normalisierung hat die Daten sauber getrennt. Für die Auswertung müssen sie wieder zusammengeführt werden.",
"ziel": "Am Ende der Stunde können Sie zwei und drei Tabellen mit INNER JOIN verbinden und die Verbindungsbedingung aus Fremdschlüssel und Primärschlüssel bilden.",
"einstieg": [
{
"id": "a",
"type": "open",
"lbl": "a",
"q": "Was ist ein Fremdschlüssel?"
},
{
"id": "b",
"type": "open",
"lbl": "b",
"q": "Welche Fremdschlüssel gibt es in den Tabellen rechnung und rechnungsposition?"
},
{
"id": "c",
"type": "field",
"lbl": "c",
"q": "Benutzen Sie das Datenblatt: Welche Firma hat die Rechnung 1008 erhalten? Beschreiben Sie Ihren Weg.",
"accept": [
"Zweirad Kettenblatt"
]
}
],
"info": [
{
"title": "Zwei Tabellen verbinden",
"blocks": [
{
"t": "p",
"x": "Was Sie im Wiederholungseinstieg von Hand gemacht haben, erledigt der JOIN für alle Rechnungen auf einmal."
},
{
"t": "code",
"code": "SELECT rechnung.rechnungsnr, rechnung.datum, kunde.firma\nFROM rechnung\nINNER JOIN kunde ON rechnung.kundennr = kunde.kundennr;"
},
{
"t": "p",
"x": "**Ergebnis (10 Zeilen), hier die ersten 5:**"
},
{
"t": "table",
"head": [
"**rechnungsnr**",
"**datum**",
"**firma**"
],
"rows": [
[
"1001",
"2027-01-12",
"Bäckerei Sonnenschein"
],
[
"1002",
"2027-01-15",
"Zweirad Kettenblatt"
],
[
"1003",
"2027-01-28",
"Bäckerei Sonnenschein"
],
[
"1004",
"2027-02-03",
"Blumenhaus Tulpe"
],
[
"1005",
"2027-02-10",
"Getränke Quelle"
]
]
},
{
"t": "ul",
"items": [
"`FROM rechnung INNER JOIN kunde` nennt die beiden Tabellen, die verbunden werden.",
"Hinter `ON` steht die Verbindungsbedingung: Der Fremdschlüssel der einen Tabelle muss gleich dem Primärschlüssel der anderen Tabelle sein.",
"Weil die Spalte kundennr in beiden Tabellen vorkommt, schreibt man den Tabellennamen davor: `rechnung.kundennr` und `kunde.kundennr`."
]
},
{
"t": "p",
"x": "So arbeitet das Datenbanksystem: Es nimmt jede Zeile der Tabelle rechnung, sucht in der Tabelle kunde die Zeile mit derselben Kundennummer und hängt sie an."
},
{
"t": "box",
"kind": "merke",
"x": "Aufbau: `FROM tabelle1 INNER JOIN tabelle2 ON tabelle1.fremdschluessel = tabelle2.primaerschluessel`. Die Verbindungsbedingung ist immer „Fremdschlüssel gleich Primärschlüssel“."
}
]
},
{
"title": "Verbinden und auswählen",
"blocks": [
{
"t": "code",
"code": "SELECT rechnung.rechnungsnr, kunde.firma, kunde.ort\nFROM rechnung\nINNER JOIN kunde ON rechnung.kundennr = kunde.kundennr\nWHERE rechnung.status = 'offen';"
},
{
"t": "p",
"x": "**Ergebnis (5 Zeilen):**"
},
{
"t": "table",
"head": [
"**rechnungsnr**",
"**firma**",
"**ort**"
],
"rows": [
[
"1005",
"Getränke Quelle",
"Essen"
],
[
"1006",
"Bäckerei Sonnenschein",
"Köln"
],
[
"1008",
"Zweirad Kettenblatt",
"Dortmund"
],
[
"1009",
"Blumenhaus Tulpe",
"Bonn"
],
[
"1010",
"Stadtwerke Rheinaue",
"Köln"
]
]
}
]
},
{
"title": "Die Positionen einer Rechnung",
"blocks": [
{
"t": "p",
"x": "Was steht auf der Rechnung 1001? Die Mengen stehen in der Tabelle rechnungsposition, die Bezeichnungen und Preise in der Tabelle artikel."
},
{
"t": "code",
"code": "SELECT artikel.bezeichnung, rechnungsposition.menge, artikel.preis\nFROM rechnungsposition\nINNER JOIN artikel ON rechnungsposition.artikelnr = artikel.artikelnr\nWHERE rechnungsposition.rechnungsnr = 1001;"
},
{
"t": "p",
"x": "**Ergebnis (3 Zeilen):**"
},
{
"t": "table",
"head": [
"**bezeichnung**",
"**menge**",
"**preis**"
],
"rows": [
[
"Kassensystem Start",
"1",
"350"
],
[
"Schulung (1 Tag)",
"2",
"680"
],
[
"Wartungsvertrag (1 Monat)",
"12",
"59"
]
]
}
]
},
{
"title": "Drei Tabellen verbinden",
"blocks": [
{
"t": "p",
"x": "Für jede weitere Tabelle kommt eine weitere Zeile mit INNER JOIN und ON dazu."
},
{
"t": "code",
"code": "SELECT kunde.firma, rechnung.rechnungsnr,\n       rechnungsposition.artikelnr, rechnungsposition.menge\nFROM kunde\nINNER JOIN rechnung ON kunde.kundennr = rechnung.kundennr\nINNER JOIN rechnungsposition\n        ON rechnung.rechnungsnr = rechnungsposition.rechnungsnr\nWHERE kunde.kundennr = 102;"
},
{
"t": "p",
"x": "**Ergebnis (4 Zeilen):**"
},
{
"t": "table",
"head": [
"**firma**",
"**rechnungsnr**",
"**artikelnr**",
"**menge**"
],
"rows": [
[
"Zweirad Kettenblatt",
"1002",
"6",
"3"
],
[
"Zweirad Kettenblatt",
"1002",
"7",
"1"
],
[
"Zweirad Kettenblatt",
"1008",
"7",
"2"
],
[
"Zweirad Kettenblatt",
"1008",
"8",
"1"
]
]
},
{
"t": "box",
"kind": "achtung",
"x": "Fehlt die Bedingung hinter ON, verbindet das Datenbanksystem jede Rechnung mit jedem Kunden. Aus 10 Rechnungen und 7 Kunden werden dann 70 sinnlose Zeilen."
}
]
}
],
"aufgaben": [
{
"id": "A1",
"nr": "1",
"tier": "basis",
"title": "Von Hand verbinden",
"x": "Benutzen Sie das Datenblatt. Ergänzen Sie die Kundennummer und die Firma.",
"items": [
{
"id": "s1",
"type": "trace",
"head": [
"**rechnungsnr**",
"**kundennr**",
"**firma**"
],
"rows": [
[
"=1004",
"103",
"Blumenhaus Tulpe"
],
[
"=1005",
"104",
"Getränke Quelle"
],
[
"=1007",
"105",
"Stadtwerke Rheinaue"
]
]
}
],
"solution": [
{
"t": "table",
"head": [
"**rechnungsnr**",
"**kundennr**",
"**firma**"
],
"rows": [
[
"1004",
"103",
"Blumenhaus Tulpe"
],
[
"1005",
"104",
"Getränke Quelle"
],
[
"1007",
"105",
"Stadtwerke Rheinaue"
]
]
}
]
},
{
"id": "A2",
"nr": "2",
"tier": "basis",
"title": "Die Verbindungsbedingung",
"x": "Über welche Spalte werden die Tabellen verbunden?",
"items": [
{
"id": "a",
"type": "field",
"lbl": "a",
"q": "rechnung und kunde:",
"sol": "kundennr",
"accept": [
"kundennr"
]
},
{
"id": "b",
"type": "field",
"lbl": "b",
"q": "rechnungsposition und artikel:",
"sol": "artikelnr",
"accept": [
"artikelnr"
]
},
{
"id": "c",
"type": "field",
"lbl": "c",
"q": "rechnungsposition und rechnung:",
"sol": "rechnungsnr",
"accept": [
"rechnungsnr"
]
}
],
"solution": [
{
"t": "p",
"x": "a) kundennr b) artikelnr c) rechnungsnr"
}
]
},
{
"id": "A3",
"nr": "3",
"tier": "basis",
"title": "Lückencode",
"x": "Gesucht sind die Rechnungsnummer und der Ort des Kunden für alle Rechnungen. Ergänzen Sie die vier Lücken.",
"items": [
{
"id": "s1",
"type": "show",
"blocks": [
{
"t": "code",
"code": "SELECT rechnung.rechnungsnr, kunde.ort\nFROM rechnung\n________ ________ kunde ____ rechnung.kundennr = ________.kundennr;"
}
]
},
{
"id": "notiz",
"type": "open",
"q": "Ihre Lösung:"
}
],
"solution": [
{
"t": "p",
"x": "Die Lücken der Reihe nach: INNER JOIN, ON, kunde."
}
]
},
{
"id": "A4",
"nr": "4",
"tier": "standard",
"title": "Abfragen schreiben",
"x": "Führen Sie das Startskript aus. Schreiben Sie die Abfragen und notieren Sie die Anzahl der Zeilen.",
"items": [
{
"id": "a",
"type": "sql",
"lbl": "a",
"q": "Rechnungsnummer, Datum und Firma aller Rechnungen. Zeilen:",
"boxes": 2,
"sol": "10 Zeilen. Die Abfrage steht im Informationsteil, Abschnitt 1.",
"result": {
"accept": [
"10 Zeilen"
],
"num": null
},
"solution": "SELECT rechnung.rechnungsnr, kunde.firma\nFROM rechnung\nINNER JOIN kunde ON rechnung.kundennr = kunde.kundennr\nWHERE kunde.ort = 'Köln';"
},
{
"id": "b",
"type": "field",
"lbl": "b",
"q": "Rechnungsnummer und Firma aller Rechnungen an Kunden aus Köln. Zeilen:",
"boxes": 2,
"sol": "5 Zeilen",
"accept": [
"5 Zeilen"
]
},
{
"id": "c",
"type": "sql",
"lbl": "c",
"q": "Bezeichnung und Menge aller Positionen der Rechnung 1007. Zeilen:",
"boxes": 2,
"solution": "SELECT artikel.bezeichnung, rechnungsposition.menge\nFROM rechnungsposition\nINNER JOIN artikel ON rechnungsposition.artikelnr = artikel.artikelnr\nWHERE rechnungsposition.rechnungsnr = 1007;"
},
{
"id": "d",
"type": "sql",
"lbl": "d",
"q": "Die Rechnungsnummern aller Rechnungen, auf denen der Artikel Barcode-Scanner steht. Zeilen:",
"boxes": 2,
"solution": "SELECT rechnungsposition.rechnungsnr\nFROM rechnungsposition\nINNER JOIN artikel ON rechnungsposition.artikelnr = artikel.artikelnr\nWHERE artikel.bezeichnung = 'Barcode-Scanner';"
}
],
"solution": [
{
"t": "p",
"x": "a) 10 Zeilen. Die Abfrage steht im Informationsteil, Abschnitt 1. b) 5 Zeilen"
},
{
"t": "code",
"code": "SELECT rechnung.rechnungsnr, kunde.firma\nFROM rechnung\nINNER JOIN kunde ON rechnung.kundennr = kunde.kundennr\nWHERE kunde.ort = 'Köln';"
},
{
"t": "p",
"x": "**Ergebnis (5 Zeilen):**"
},
{
"t": "table",
"head": [
"**rechnungsnr**",
"**firma**"
],
"rows": [
[
"1001",
"Bäckerei Sonnenschein"
],
[
"1003",
"Bäckerei Sonnenschein"
],
[
"1006",
"Bäckerei Sonnenschein"
],
[
"1007",
"Stadtwerke Rheinaue"
],
[
"1010",
"Stadtwerke Rheinaue"
]
]
},
{
"t": "p",
"x": "**c)** 3 Zeilen"
},
{
"t": "code",
"code": "SELECT artikel.bezeichnung, rechnungsposition.menge\nFROM rechnungsposition\nINNER JOIN artikel ON rechnungsposition.artikelnr = artikel.artikelnr\nWHERE rechnungsposition.rechnungsnr = 1007;"
},
{
"t": "p",
"x": "**Ergebnis (3 Zeilen):**"
},
{
"t": "table",
"head": [
"**bezeichnung**",
"**menge**"
],
"rows": [
[
"Lagerverwaltung Basic",
"2"
],
[
"Schulung (1 Tag)",
"3"
],
[
"Wartungsvertrag (1 Monat)",
"24"
]
]
},
{
"t": "p",
"x": "**d)** 4 Zeilen"
},
{
"t": "code",
"code": "SELECT rechnungsposition.rechnungsnr\nFROM rechnungsposition\nINNER JOIN artikel ON rechnungsposition.artikelnr = artikel.artikelnr\nWHERE artikel.bezeichnung = 'Barcode-Scanner';"
},
{
"t": "p",
"x": "**Ergebnis (4 Zeilen):**"
},
{
"t": "table",
"head": [
"**rechnungsnr**"
],
"rows": [
[
"1002"
],
[
"1004"
],
[
"1006"
],
[
"1010"
]
]
}
]
},
{
"id": "A5",
"nr": "5",
"tier": "standard",
"title": "Fehlersuche",
"x": "Beschreiben Sie den Fehler und seine Folge.",
"items": [
{
"id": "a",
"type": "open",
"lbl": "a",
"q": "`SELECT rechnung.rechnungsnr, kunde.firma FROM rechnung INNER JOIN kunde;`"
},
{
"id": "b",
"type": "open",
"lbl": "b",
"q": "`SELECT rechnung.rechnungsnr, kunde.firma FROM rechnung INNER JOIN kunde ON rechnung.rechnungsnr = kunde.kundennr;`"
},
{
"id": "c",
"type": "sql",
"lbl": "c",
"q": "`SELECT kundennr, firma FROM rechnung INNER JOIN kunde ON rechnung.kundennr = kunde.kundennr;`",
"solution": "SELECT kunde.kundennr, kunde.firma …",
"starter": "SELECT kundennr, firma FROM rechnung INNER JOIN kunde ON rechnung.kundennr = kunde.kundennr;"
}
],
"solution": [
{
"t": "ul",
"items": [
"a) Die Verbindungsbedingung mit ON fehlt. Folge: Jede Rechnung wird mit jedem Kunden verbunden. Das Ergebnis hat 70 Zeilen (10 mal 7) und ist wertlos.",
"b) Die Verbindungsbedingung vergleicht die falschen Spalten. Eine Rechnungsnummer (1001 und höher) ist nie gleich einer Kundennummer (101 bis 107). Folge: Das Ergebnis ist leer. Richtig: `ON rechnung.kundennr = kunde.kundennr`",
"c) Die Spalte kundennr gibt es in beiden Tabellen. Ohne Tabellennamen weiß das Datenbanksystem nicht, welche gemeint ist. Folge: Fehlermeldung, in SQLite `ambiguous column name: kundennr`. Richtig: `SELECT kunde.kundennr, kunde.firma …`"
]
}
]
},
{
"id": "A6",
"nr": "6",
"tier": "standard",
"title": "Von der Frage zur Abfrage",
"x": "Die Buchhaltung fragt: „Welche Firmen haben im März 2027 eine Rechnung bekommen?“ Zeigen Sie Rechnungsnummer, Datum und Firma.",
"items": [
{
"id": "f1",
"type": "sql",
"q": "",
"solution": "SELECT rechnung.rechnungsnr, rechnung.datum, kunde.firma\nFROM rechnung\nINNER JOIN kunde ON rechnung.kundennr = kunde.kundennr\nWHERE rechnung.datum >= '2027-03-01' AND rechnung.datum <= '2027-03-31';"
}
],
"solution": [
{
"t": "code",
"code": "SELECT rechnung.rechnungsnr, rechnung.datum, kunde.firma\nFROM rechnung\nINNER JOIN kunde ON rechnung.kundennr = kunde.kundennr\nWHERE rechnung.datum >= '2027-03-01' AND rechnung.datum <= '2027-03-31';"
},
{
"t": "p",
"x": "**Ergebnis (4 Zeilen):**"
},
{
"t": "table",
"head": [
"**rechnungsnr**",
"**datum**",
"**firma**"
],
"rows": [
[
"1007",
"2027-03-02",
"Stadtwerke Rheinaue"
],
[
"1008",
"2027-03-09",
"Zweirad Kettenblatt"
],
[
"1009",
"2027-03-16",
"Blumenhaus Tulpe"
],
[
"1010",
"2027-03-18",
"Stadtwerke Rheinaue"
]
]
}
]
},
{
"id": "A7",
"nr": "7",
"tier": "experte",
"title": "Der Rechnungsbetrag",
"x": "Hinter SELECT darf gerechnet werden: `rechnungsposition.menge * artikel.preis`.",
"items": [
{
"id": "a",
"type": "sql",
"lbl": "a",
"q": "Zeigen Sie für die Rechnung 1001 zu jeder Position die Bezeichnung und den Gesamtpreis (Menge mal Preis).",
"solution": "SELECT artikel.bezeichnung,\n       rechnungsposition.menge * artikel.preis AS gesamtpreis\nFROM rechnungsposition\nINNER JOIN artikel ON rechnungsposition.artikelnr = artikel.artikelnr\nWHERE rechnungsposition.rechnungsnr = 1001;"
},
{
"id": "b",
"type": "sql",
"lbl": "b",
"q": "Berechnen Sie mit SUM den Betrag der ganzen Rechnung 1001. Ergebnis:",
"boxes": 2,
"solution": "SELECT SUM(rechnungsposition.menge * artikel.preis) AS rechnungsbetrag\nFROM rechnungsposition\nINNER JOIN artikel ON rechnungsposition.artikelnr = artikel.artikelnr\nWHERE rechnungsposition.rechnungsnr = 1001;"
}
],
"solution": [
{
"t": "p",
"x": "a)"
},
{
"t": "code",
"code": "SELECT artikel.bezeichnung,\n       rechnungsposition.menge * artikel.preis AS gesamtpreis\nFROM rechnungsposition\nINNER JOIN artikel ON rechnungsposition.artikelnr = artikel.artikelnr\nWHERE rechnungsposition.rechnungsnr = 1001;"
},
{
"t": "p",
"x": "**Ergebnis (3 Zeilen):**"
},
{
"t": "table",
"head": [
"**bezeichnung**",
"**gesamtpreis**"
],
"rows": [
[
"Kassensystem Start",
"350"
],
[
"Schulung (1 Tag)",
"1360"
],
[
"Wartungsvertrag (1 Monat)",
"708"
]
]
},
{
"t": "p",
"x": "**b)** 2418 Euro. Das ist derselbe Betrag wie bei der Rechnung 1001 in 12.1 (Blatt M15)."
},
{
"t": "code",
"code": "SELECT SUM(rechnungsposition.menge * artikel.preis) AS rechnungsbetrag\nFROM rechnungsposition\nINNER JOIN artikel ON rechnungsposition.artikelnr = artikel.artikelnr\nWHERE rechnungsposition.rechnungsnr = 1001;"
},
{
"t": "p",
"x": "**Ergebnis (1 Zeile):**"
},
{
"t": "table",
"head": [
"**rechnungsbetrag**"
],
"rows": [
[
"2418"
]
]
}
]
},
{
"id": "A8",
"nr": "8",
"tier": "experte",
"title": "Alle Rechnungsbeträge",
"x": "Kombinieren Sie JOIN und GROUP BY: Zeigen Sie für jede Rechnungsnummer den Rechnungsbetrag. Welche Rechnung hat den höchsten Betrag?",
"items": [
{
"id": "f1",
"type": "sql",
"q": "",
"boxes": 2,
"solution": "SELECT rechnungsposition.rechnungsnr,\n       SUM(rechnungsposition.menge * artikel.preis) AS betrag\nFROM rechnungsposition\nINNER JOIN artikel ON rechnungsposition.artikelnr = artikel.artikelnr\nGROUP BY rechnungsposition.rechnungsnr;"
}
],
"solution": [
{
"t": "p",
"x": "Den höchsten Betrag hat die Rechnung 1007."
},
{
"t": "code",
"code": "SELECT rechnungsposition.rechnungsnr,\n       SUM(rechnungsposition.menge * artikel.preis) AS betrag\nFROM rechnungsposition\nINNER JOIN artikel ON rechnungsposition.artikelnr = artikel.artikelnr\nGROUP BY rechnungsposition.rechnungsnr;"
},
{
"t": "p",
"x": "**Ergebnis (10 Zeilen):**"
},
{
"t": "table",
"head": [
"**rechnungsnr**",
"**betrag**"
],
"rows": [
[
"1001",
"2418"
],
[
"1002",
"637.5"
],
[
"1003",
"708"
],
[
"1004",
"668.5"
],
[
"1005",
"1170"
],
[
"1006",
"259.0"
],
[
"1007",
"4436"
],
[
"1008",
"687"
],
[
"1009",
"680"
],
[
"1010",
"1716.0"
]
]
}
]
}
],
"reflexion": {
"q": "Warum wurden die Daten erst mühsam auf mehrere Tabellen verteilt, wenn man sie mit dem JOIN doch wieder zusammenführt? Nennen Sie den Vorteil.",
"a": "Gespeichert wird jede Information nur einmal. Deshalb gibt es keine Redundanz und keine Anomalien: Zieht ein Kunde um, wird eine einzige Zeile geändert. Der JOIN führt die Daten nur für die Anzeige zusammen. An den gespeicherten Tabellen ändert er nichts."
},
"bezug": "Bildungsplan 12.2 (Abfragen über mehrere Tabellen: INNER JOIN)",
"bild": {
"id": "IMG-12.2-M13-01",
"alt": "Zwei lange Tabellenstreifen werden wie die Hälften eines Reißverschlusses an passenden Stellen zusammengezogen.",
"prompt": "Flache Vektor-Illustration im freundlichen Lehrbuchstil, Pastellfarben (Gelb #FFF1A8, Hellblau #CFE3FF, Mintgrün #D3F2D9, Rosa #FFD6E2) mit Akzenten in Dunkelblau #2B3A8F, klare dunkle Konturen, leicht verspielt, heller Hintergrund (#FBFAF6). Ort: das helle Büro der wheresoft GmbH, eines kleinen Softwarehauses. Personen jugendlich bis jung erwachsen, divers, freundlich. Motiv: Zwei lange Tabellenstreifen werden wie die Hälften eines Reißverschlusses an passenden Stellen zusammengezogen. Kein Text, keine Buchstaben, keine Ziffern, keine Logos im Bild.",
"format": "16:9, mindestens 1600 × 900 Pixel"
},
"einstiegLsg": [
{
"t": "p",
"x": "**a)** Ein Attribut, das auf den Primärschlüssel einer anderen Tabelle verweist. b) In rechnung verweist kundennr auf die Tabelle kunde. In rechnungsposition verweisen rechnungsnr auf rechnung und artikelnr auf artikel. c) Zweirad Kettenblatt. Weg: In der Tabelle rechnung steht bei 1008 die Kundennummer 102. In der Tabelle kunde gehört 102 zu Zweirad Kettenblatt."
}
]
};
