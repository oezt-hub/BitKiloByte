window.CONTENT = window.CONTENT || {};
window.CONTENT["12.2-M14"] = {
"auto": true,
"situation": "Der Vertrieb der wheresoft GmbH plant eine Werbeaktion für Kunden, die noch nie etwas gekauft haben. Die Abfrage mit INNER JOIN zeigt aber nur Kunden, zu denen es eine Rechnung gibt. Die anderen tauchen gar nicht auf. Dieselbe Frage stellt der Einkauf: Welche Artikel wurden noch nie verkauft?",
"ziel": "Am Ende der Stunde können Sie mit LEFT JOIN auch die Zeilen anzeigen, die keinen Partner in der anderen Tabelle haben, und diese Zeilen mit IS NULL gezielt finden.",
"einstieg": [
{
"id": "a",
"type": "field",
"lbl": "a",
"q": "Was steht bei einem INNER JOIN hinter dem Wort ON?",
"accept": [
"Die Verbindungsbedingung"
]
},
{
"id": "b",
"type": "open",
"lbl": "b",
"q": "Schreiben Sie eine Abfrage, die Rechnungsnummer und Firma aller Rechnungen zeigt."
},
{
"id": "c",
"type": "open",
"lbl": "c",
"q": "Benutzen Sie das Datenblatt: Wie viele Kunden hat die wheresoft GmbH?           Wie viele davon haben mindestens eine Rechnung?"
}
],
"info": [
{
"title": "Was der INNER JOIN nicht zeigt",
"blocks": [
{
"t": "p",
"x": "Der INNER JOIN liefert nur Paare: eine Rechnung mit ihrem Kunden. Ein Kunde ohne Rechnung findet keinen Partner und fehlt im Ergebnis."
}
]
},
{
"title": "Der LEFT JOIN",
"blocks": [
{
"t": "code",
"code": "SELECT kunde.firma, rechnung.rechnungsnr\nFROM kunde\nLEFT JOIN rechnung ON kunde.kundennr = rechnung.kundennr;"
},
{
"t": "p",
"x": "**Ergebnis (12 Zeilen):**"
},
{
"t": "table",
"head": [
"**firma**",
"**rechnungsnr**"
],
"rows": [
[
"Bäckerei Sonnenschein",
"1001"
],
[
"Bäckerei Sonnenschein",
"1003"
],
[
"Bäckerei Sonnenschein",
"1006"
],
[
"Zweirad Kettenblatt",
"1002"
],
[
"Zweirad Kettenblatt",
"1008"
],
[
"Blumenhaus Tulpe",
"1004"
],
[
"Blumenhaus Tulpe",
"1009"
],
[
"Getränke Quelle",
"1005"
],
[
"Stadtwerke Rheinaue",
"1007"
],
[
"Stadtwerke Rheinaue",
"1010"
],
[
"Buchhandlung Lesezeichen",
"NULL"
],
[
"Fitnessstudio Kraftwerk",
"NULL"
]
]
},
{
"t": "ul",
"items": [
"Beim `LEFT JOIN` bleiben alle Zeilen der linken Tabelle erhalten. Links ist die Tabelle, die vor den Wörtern LEFT JOIN steht, hier also kunde.",
"Findet eine Zeile keinen Partner, bleiben die Felder der rechten Tabelle leer. Das Datenbanksystem zeigt dann `NULL`.",
"NULL bedeutet „kein Wert vorhanden“. Sie kennen das aus Java: null bedeutet „kein Objekt“."
]
}
]
},
{
"title": "Die Zeilen ohne Partner finden",
"blocks": [
{
"t": "code",
"code": "SELECT kunde.kundennr, kunde.firma\nFROM kunde\nLEFT JOIN rechnung ON kunde.kundennr = rechnung.kundennr\nWHERE rechnung.rechnungsnr IS NULL;"
},
{
"t": "p",
"x": "**Ergebnis (2 Zeilen):**"
},
{
"t": "table",
"head": [
"**kundennr**",
"**firma**"
],
"rows": [
[
"106",
"Buchhandlung Lesezeichen"
],
[
"107",
"Fitnessstudio Kraftwerk"
]
]
},
{
"t": "box",
"kind": "achtung",
"x": "Ob ein Feld leer ist, prüft man mit `IS NULL`. Die Schreibweise `= NULL` liefert nie ein Ergebnis."
}
]
},
{
"title": "Zählen mit LEFT JOIN",
"blocks": [
{
"t": "code",
"code": "SELECT kunde.kundennr, kunde.firma, COUNT(rechnung.rechnungsnr) AS anzahl\nFROM kunde\nLEFT JOIN rechnung ON kunde.kundennr = rechnung.kundennr\nGROUP BY kunde.kundennr, kunde.firma;"
},
{
"t": "p",
"x": "**Ergebnis (7 Zeilen):**"
},
{
"t": "table",
"head": [
"**kundennr**",
"**firma**",
"**anzahl**"
],
"rows": [
[
"101",
"Bäckerei Sonnenschein",
"3"
],
[
"102",
"Zweirad Kettenblatt",
"2"
],
[
"103",
"Blumenhaus Tulpe",
"2"
],
[
"104",
"Getränke Quelle",
"1"
],
[
"105",
"Stadtwerke Rheinaue",
"2"
],
[
"106",
"Buchhandlung Lesezeichen",
"0"
],
[
"107",
"Fitnessstudio Kraftwerk",
"0"
]
]
},
{
"t": "p",
"x": "`COUNT(spalte)` zählt nur die Felder, die nicht NULL sind. Deshalb steht bei den Kunden ohne Rechnung eine 0."
},
{
"t": "box",
"kind": "merke",
"x": "INNER JOIN: nur Zeilen, die einen Partner haben. LEFT JOIN: alle Zeilen der linken Tabelle. Fehlt der Partner, wird mit NULL aufgefüllt."
}
]
}
],
"aufgaben": [
{
"id": "A1",
"nr": "1",
"tier": "basis",
"title": "INNER JOIN oder LEFT JOIN?",
"x": "Schreiben Sie den passenden JOIN dahinter.",
"items": [
{
"id": "a",
"type": "field",
"lbl": "a",
"q": "Eine Liste aller Rechnungen mit dem Namen der Firma.",
"sol": "INNER JOIN",
"accept": [
"INNER JOIN"
]
},
{
"id": "b",
"type": "field",
"lbl": "b",
"q": "Eine Liste aller Kunden mit ihren Rechnungen. Auch Kunden ohne Rechnung sollen erscheinen.",
"sol": "LEFT JOIN",
"accept": [
"LEFT JOIN"
]
},
{
"id": "c",
"type": "open",
"lbl": "c",
"q": "Alle Kunden, die noch nie eine Rechnung bekommen haben.",
"sol": "LEFT JOIN mit der Bedingung IS NULL"
},
{
"id": "d",
"type": "field",
"lbl": "d",
"q": "Alle Artikel mit ihrer verkauften Menge, auch die Artikel, die nie verkauft wurden.",
"sol": "LEFT JOIN",
"accept": [
"LEFT JOIN"
]
}
],
"solution": [
{
"t": "p",
"x": "a) INNER JOIN b) LEFT JOIN c) LEFT JOIN mit der Bedingung IS NULL d) LEFT JOIN"
}
]
},
{
"id": "A2",
"nr": "2",
"tier": "basis",
"title": "Zeilen zählen",
"x": "Die wheresoft GmbH hat 7 Kunden und 10 Rechnungen. Zwei Kunden haben keine Rechnung. Wie viele Zeilen liefert die Abfrage?",
"items": [
{
"id": "a",
"type": "field",
"lbl": "a",
"q": "kunde INNER JOIN rechnung:",
"sol": "10 (jede Rechnung findet ihren Kunden)",
"num": 10.0
},
{
"id": "b",
"type": "field",
"lbl": "b",
"q": "kunde LEFT JOIN rechnung:",
"sol": "12 (10 Paare und 2 Kunden ohne Rechnung)",
"num": 12.0
},
{
"id": "c",
"type": "field",
"lbl": "c",
"q": "kunde LEFT JOIN rechnung mit `WHERE rechnung.rechnungsnr IS NULL`:",
"sol": "2",
"num": 2.0
}
],
"solution": [
{
"t": "p",
"x": "a) 10 (jede Rechnung findet ihren Kunden) b) 12 (10 Paare und 2 Kunden ohne Rechnung) c) 2"
}
]
},
{
"id": "A3",
"nr": "3",
"tier": "basis",
"title": "Lückencode",
"x": "Gesucht sind die Artikel, die noch nie verkauft wurden. Ergänzen Sie die vier Lücken.",
"items": [
{
"id": "s1",
"type": "show",
"blocks": [
{
"t": "code",
"code": "SELECT artikel.bezeichnung\nFROM artikel\n________ JOIN rechnungsposition\n        ON artikel.artikelnr = rechnungsposition.________________\nWHERE rechnungsposition.rechnungsnr ____ ________;"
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
"x": "Die Lücken der Reihe nach: LEFT, artikelnr, IS NULL."
}
]
},
{
"id": "A4",
"nr": "4",
"tier": "standard",
"title": "Abfragen schreiben",
"x": "Führen Sie das Startskript aus. Schreiben Sie die Abfragen und notieren Sie die Ergebnisse.",
"items": [
{
"id": "a",
"type": "sql",
"lbl": "a",
"q": "Führen Sie die Abfrage aus Aufgabe 3 aus. Welche Artikel wurden noch nie verkauft?",
"solution": "SELECT artikel.bezeichnung\nFROM artikel\nLEFT JOIN rechnungsposition ON artikel.artikelnr = rechnungsposition.artikelnr\nWHERE rechnungsposition.rechnungsnr IS NULL;"
},
{
"id": "b",
"type": "sql",
"lbl": "b",
"q": "Zeigen Sie für jeden Kunden die Kundennummer, die Firma und die Anzahl seiner Rechnungen, auch wenn es 0 sind. Zeilen:",
"boxes": 2,
"solution": "SELECT artikel.bezeichnung, SUM(rechnungsposition.menge) AS gesamtmenge\nFROM artikel\nLEFT JOIN rechnungsposition ON artikel.artikelnr = rechnungsposition.artikelnr\nGROUP BY artikel.artikelnr, artikel.bezeichnung;"
},
{
"id": "c",
"type": "open",
"lbl": "c",
"q": "Zeigen Sie für jeden Artikel die Bezeichnung und die verkaufte Gesamtmenge, auch für Artikel, die nie verkauft wurden. Was steht bei der Kassenlade?",
"boxes": 2
}
],
"solution": [
{
"t": "p",
"x": "a) Rechnungsprogramm Pro und Kassenlade."
},
{
"t": "code",
"code": "SELECT artikel.bezeichnung\nFROM artikel\nLEFT JOIN rechnungsposition ON artikel.artikelnr = rechnungsposition.artikelnr\nWHERE rechnungsposition.rechnungsnr IS NULL;"
},
{
"t": "p",
"x": "**Ergebnis (2 Zeilen):**"
},
{
"t": "table",
"head": [
"**bezeichnung**"
],
"rows": [
[
"Rechnungsprogramm Pro"
],
[
"Kassenlade"
]
]
},
{
"t": "p",
"x": "**b)** 7 Zeilen. Die Abfrage steht im Informationsteil, Abschnitt 4. c) Bei der Kassenlade steht NULL (je nach Werkzeug ein leeres Feld)."
},
{
"t": "code",
"code": "SELECT artikel.bezeichnung, SUM(rechnungsposition.menge) AS gesamtmenge\nFROM artikel\nLEFT JOIN rechnungsposition ON artikel.artikelnr = rechnungsposition.artikelnr\nGROUP BY artikel.artikelnr, artikel.bezeichnung;"
},
{
"t": "p",
"x": "**Ergebnis (9 Zeilen):**"
},
{
"t": "table",
"head": [
"**bezeichnung**",
"**gesamtmenge**"
],
"rows": [
[
"Lagerverwaltung Basic",
"3"
],
[
"Rechnungsprogramm Pro",
"NULL"
],
[
"Kassensystem Start",
"4"
],
[
"Schulung (1 Tag)",
"7"
],
[
"Wartungsvertrag (1 Monat)",
"48"
],
[
"Barcode-Scanner",
"10"
],
[
"Etikettendrucker",
"5"
],
[
"Bondrucker",
"2"
],
[
"Kassenlade",
"NULL"
]
]
},
{
"t": "p",
"x": "Erklärung: Zur Kassenlade gibt es keine Position. Eine Summe über „nichts“ ist in SQL NULL und nicht 0."
}
]
},
{
"id": "A5",
"nr": "5",
"tier": "standard",
"title": "Denkfehler finden",
"x": "Alle drei Abfragen laufen ohne Fehlermeldung. Trotzdem liefern sie nicht das Gewünschte. Erklären Sie warum.",
"items": [
{
"id": "a",
"type": "open",
"lbl": "a",
"q": "Gesucht: Kunden ohne Rechnung. `… FROM kunde LEFT JOIN rechnung ON kunde.kundennr = rechnung.kundennr WHERE rechnung.rechnungsnr = NULL;`"
},
{
"id": "b",
"type": "open",
"lbl": "b",
"q": "Gesucht: alle Kunden, auch die ohne Rechnung. `… FROM rechnung LEFT JOIN kunde ON rechnung.kundennr = kunde.kundennr;`"
},
{
"id": "c",
"type": "open",
"lbl": "c",
"q": "Gesucht: Anzahl der Rechnungen je Kunde, auch 0. `SELECT kunde.firma, COUNT(*) … FROM kunde LEFT JOIN rechnung … GROUP BY kunde.firma;`"
}
],
"solution": [
{
"t": "ul",
"items": [
"a) Ein Vergleich mit `= NULL` ist nie wahr. Das Ergebnis ist leer. Richtig: `WHERE rechnung.rechnungsnr IS NULL`",
"b) Die Tabellen sind vertauscht. Links steht jetzt rechnung. Erhalten bleiben also alle Rechnungen (10 Zeilen), nicht alle Kunden. Die Kunden ohne Rechnung fehlen weiterhin. Richtig: `FROM kunde LEFT JOIN rechnung …`",
"c) `COUNT(*)` zählt Zeilen. Ein Kunde ohne Rechnung hat nach dem LEFT JOIN genau eine Zeile (mit NULL). Er bekommt deshalb die Anzahl 1 statt 0. Richtig: `COUNT(rechnung.rechnungsnr)`"
]
}
]
},
{
"id": "A6",
"nr": "6",
"tier": "standard",
"title": "Die Werbeaktion",
"x": "Der Vertrieb braucht für die Werbepost die Firma, die Postleitzahl und den Ort aller Kunden ohne Rechnung. Schreiben Sie die Abfrage und notieren Sie das Ergebnis.",
"items": [
{
"id": "f1",
"type": "sql",
"q": "",
"solution": "SELECT kunde.firma, kunde.plz, kunde.ort\nFROM kunde\nLEFT JOIN rechnung ON kunde.kundennr = rechnung.kundennr\nWHERE rechnung.rechnungsnr IS NULL;"
}
],
"solution": [
{
"t": "code",
"code": "SELECT kunde.firma, kunde.plz, kunde.ort\nFROM kunde\nLEFT JOIN rechnung ON kunde.kundennr = rechnung.kundennr\nWHERE rechnung.rechnungsnr IS NULL;"
},
{
"t": "p",
"x": "**Ergebnis (2 Zeilen):**"
},
{
"t": "table",
"head": [
"**firma**",
"**plz**",
"**ort**"
],
"rows": [
[
"Buchhandlung Lesezeichen",
"40213",
"Düsseldorf"
],
[
"Fitnessstudio Kraftwerk",
"44787",
"Bochum"
]
]
}
]
},
{
"id": "A7",
"nr": "7",
"tier": "experte",
"title": "Der Ladenhüter-Bericht",
"x": "Zeigen Sie für alle Artikel der Kategorie Hardware die Bezeichnung und die verkaufte Gesamtmenge. Auch Artikel ohne Verkauf sollen erscheinen.",
"items": [
{
"id": "f1",
"type": "sql",
"q": "",
"solution": "SELECT artikel.bezeichnung, SUM(rechnungsposition.menge) AS gesamtmenge\nFROM artikel\nLEFT JOIN rechnungsposition ON artikel.artikelnr = rechnungsposition.artikelnr\nWHERE artikel.kategorie = 'Hardware'\nGROUP BY artikel.artikelnr, artikel.bezeichnung;"
}
],
"solution": [
{
"t": "code",
"code": "SELECT artikel.bezeichnung, SUM(rechnungsposition.menge) AS gesamtmenge\nFROM artikel\nLEFT JOIN rechnungsposition ON artikel.artikelnr = rechnungsposition.artikelnr\nWHERE artikel.kategorie = 'Hardware'\nGROUP BY artikel.artikelnr, artikel.bezeichnung;"
},
{
"t": "p",
"x": "**Ergebnis (4 Zeilen):**"
},
{
"t": "table",
"head": [
"**bezeichnung**",
"**gesamtmenge**"
],
"rows": [
[
"Barcode-Scanner",
"10"
],
[
"Etikettendrucker",
"5"
],
[
"Bondrucker",
"2"
],
[
"Kassenlade",
"NULL"
]
]
},
{
"t": "p",
"x": "Erklärung: Die Bedingung bezieht sich auf die linke Tabelle artikel. Deshalb bleibt die Kassenlade im Ergebnis, obwohl sie nie verkauft wurde."
}
]
},
{
"id": "A8",
"nr": "8",
"tier": "experte",
"title": "Begründen",
"x": "Warum liefert `COUNT(*)` bei einem Kunden ohne Rechnung die Zahl 1 und `COUNT(rechnung.rechnungsnr)` die Zahl 0?",
"items": [
{
"id": "f1",
"type": "open",
"q": ""
}
],
"solution": [
{
"t": "p",
"x": "Nach dem LEFT JOIN gibt es für einen Kunden ohne Rechnung genau eine Ergebniszeile. In ihr sind die Felder der Tabelle rechnung leer (NULL). `COUNT(*)` zählt diese Zeile mit und liefert 1. `COUNT(rechnung.rechnungsnr)` zählt nur Felder, in denen ein Wert steht, und liefert 0."
}
]
}
],
"reflexion": {
"q": "Nennen Sie eine Frage aus einem Betrieb, die nur der LEFT JOIN beantworten kann, und eine Frage, für die der INNER JOIN reicht.",
"a": "Individuelle Lösung. Beispiele: Nur der LEFT JOIN beantwortet „Welche Kunden haben noch nie bestellt?“ oder „Welche Artikel liegen wie Blei im Lager?“. Der INNER JOIN reicht für „Welche Firma hat die Rechnung 1008 bekommen?“"
},
"bezug": "Bildungsplan 12.2 (Abfragen über mehrere Tabellen: LEFT JOIN)",
"bild": {
"id": "IMG-12.2-M14-01",
"alt": "Eine Reihe von Kunden-Kärtchen: Die meisten sind mit Rechnungs-Kärtchen verbunden, einige stehen allein und werden von einem Scheinwerfer angestrahlt (Werbeaktion).",
"prompt": "Flache Vektor-Illustration im freundlichen Lehrbuchstil, Pastellfarben (Gelb #FFF1A8, Hellblau #CFE3FF, Mintgrün #D3F2D9, Rosa #FFD6E2) mit Akzenten in Dunkelblau #2B3A8F, klare dunkle Konturen, leicht verspielt, heller Hintergrund (#FBFAF6). Ort: das helle Büro der wheresoft GmbH, eines kleinen Softwarehauses. Personen jugendlich bis jung erwachsen, divers, freundlich. Motiv: Eine Reihe von Kunden-Kärtchen: Die meisten sind mit Rechnungs-Kärtchen verbunden, einige stehen allein und werden von einem Scheinwerfer angestrahlt (Werbeaktion). Kein Text, keine Buchstaben, keine Ziffern, keine Logos im Bild.",
"format": "16:9, mindestens 1600 × 900 Pixel"
},
"einstiegLsg": [
{
"t": "p",
"x": "**a)** Die Verbindungsbedingung: Fremdschlüssel gleich Primärschlüssel. b) `SELECT rechnung.rechnungsnr, kunde.firma FROM rechnung INNER JOIN kunde ON rechnung.kundennr = kunde.kundennr;` c) 7 Kunden, davon haben 5 mindestens eine Rechnung."
}
]
};
