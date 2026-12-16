window.CONTENT = window.CONTENT || {};
window.CONTENT["12.2-S2"] = {
"auto": true,
"situation": "Heute schreiben einige aus dem Kurs die Klausur. Sie arbeiten in dieser Doppelstunde selbstständig und leise. Die Geschäftsführung der wheresoft GmbH hat eine ganze Liste neuer Fragen an die Datenbank geschickt. Sie beantworten sie mit SQL.",
"ziel": "Am Ende der Doppelstunde haben Sie Änderungsanweisungen, Abfragen, Aggregatfunktionen, Gruppierung und JOIN noch einmal angewendet und wissen, was Sie sicher können.",
"einstieg": [
{
"id": "a",
"type": "open",
"lbl": "a",
"q": "Schreiben Sie das Gerüst einer Abfrage mit SELECT, FROM und WHERE auf."
},
{
"id": "b",
"type": "open",
"lbl": "b",
"q": "Nennen Sie die fünf Aggregatfunktionen."
},
{
"id": "c",
"type": "open",
"lbl": "c",
"q": "Was ist der Unterschied zwischen INNER JOIN und LEFT JOIN?"
}
],
"info": [
{
"title": "Information",
"blocks": [
{
"t": "p",
"x": "**So arbeiten Sie:** Führen Sie zuerst das Startskript aus. Die Stationen 1 bis 4 sind Pflicht (Basis), die Stationen 5 bis 7 sind das Ziel (Standard), die Stationen 8 und 9 sind für Schnelle (Experte). Vergleichen Sie nach jeder Station mit dem ausliegenden Lösungsblatt. Legen Sie das Datenblatt bereit."
}
]
},
{
"title": "Der Spickzettel",
"blocks": [
{
"t": "code",
"code": "SELECT spalten                      -- welche Spalten? (Projektion)\nFROM tabelle1\nINNER JOIN tabelle2 ON …            -- Tabellen verbinden\nWHERE bedingung                     -- welche Zeilen? (Selektion)\nGROUP BY spalte                     -- Gruppen bilden, je Gruppe eine Zeile\nORDER BY spalte;                    -- sortieren"
},
{
"t": "ul",
"items": [
"**Daten ändern:** `INSERT INTO tabelle (spalten) VALUES (werte);` – `UPDATE tabelle SET spalte = wert WHERE bedingung;` – `DELETE FROM tabelle WHERE bedingung;`",
"**Aggregatfunktionen:** COUNT(*), SUM(spalte), AVG(spalte), MIN(spalte), MAX(spalte)",
"**Schreibweise:** Texte in einfachen Anführungszeichen ('Köln'), Kommazahlen mit Punkt (129.50), Datum als '2027-03-18'.",
"**JOIN:** Die Verbindungsbedingung hinter ON lautet immer: Fremdschlüssel = Primärschlüssel.",
"**LEFT JOIN:** alle Zeilen der linken Tabelle. Zeilen ohne Partner findet man mit `IS NULL`."
]
}
]
}
],
"aufgaben": [
{
"id": "A1",
"nr": "1",
"tier": "basis",
"title": "Abfragen lesen",
"x": "Benutzen Sie das Datenblatt. Notieren Sie das Ergebnis.",
"items": [
{
"id": "a",
"type": "field",
"lbl": "a",
"q": "`SELECT firma FROM kunde WHERE ort = 'Bonn';`",
"sol": "Blumenhaus Tulpe",
"accept": [
"Blumenhaus Tulpe"
]
},
{
"id": "b",
"type": "field",
"lbl": "b",
"q": "`SELECT COUNT(*) FROM artikel WHERE preis < 100;`",
"sol": "2 (Wartungsvertrag für 59 Euro und Kassenlade für 79.90 Euro)",
"num": 2.0
},
{
"id": "c",
"type": "field",
"lbl": "c",
"q": "`SELECT MAX(preis) FROM artikel WHERE kategorie = 'Software';`",
"sol": "790",
"num": 790.0
}
],
"kind": "Station",
"solution": [
{
"t": "p",
"x": "a) Blumenhaus Tulpe b) 2 (Wartungsvertrag für 59 Euro und Kassenlade für 79.90 Euro) c) 790"
}
]
},
{
"id": "A2",
"nr": "2",
"tier": "basis",
"title": "Die richtige Anweisung",
"x": "Schreiben Sie CREATE TABLE, INSERT, UPDATE, DELETE oder SELECT dahinter.",
"items": [
{
"id": "a",
"type": "field",
"lbl": "a",
"q": "Eine neue Tabelle wird angelegt.",
"sol": "CREATE TABLE",
"accept": [
"CREATE TABLE"
]
},
{
"id": "b",
"type": "field",
"lbl": "b",
"q": "Eine neue Zeile wird eingefügt.",
"sol": "INSERT",
"accept": [
"INSERT"
]
},
{
"id": "c",
"type": "field",
"lbl": "c",
"q": "Werte in vorhandenen Zeilen werden geändert.",
"sol": "UPDATE",
"accept": [
"UPDATE"
]
},
{
"id": "d",
"type": "field",
"lbl": "d",
"q": "Zeilen werden gelöscht.",
"sol": "DELETE",
"accept": [
"DELETE"
]
},
{
"id": "e",
"type": "field",
"lbl": "e",
"q": "Daten werden abgefragt, ohne sie zu ändern.",
"sol": "SELECT",
"accept": [
"SELECT"
]
}
],
"kind": "Station",
"solution": [
{
"t": "p",
"x": "a) CREATE TABLE b) INSERT c) UPDATE d) DELETE e) SELECT"
}
]
},
{
"id": "A3",
"nr": "3",
"tier": "basis",
"title": "Lückencode",
"x": "Die Rechnung 1008 wurde bezahlt. Ergänzen Sie die drei Lücken.",
"items": [
{
"id": "s1",
"type": "gaps",
"code": "UPDATE ⟦⟧\nSET status = ⟦⟧\n⟦⟧ rechnungsnr = 1008;",
"gaps": [
[
"rechnung"
],
[
"'bezahlt'"
],
[
"WHERE"
]
]
}
],
"kind": "Station",
"solution": [
{
"t": "p",
"x": "Die Lücken der Reihe nach: rechnung, 'bezahlt', WHERE."
}
]
},
{
"id": "A4",
"nr": "4",
"tier": "basis",
"title": "Einfache Abfragen",
"x": "Schreiben Sie die Abfragen, führen Sie sie aus und notieren Sie die Anzahl der Zeilen oder den Wert.",
"items": [
{
"id": "a",
"type": "sql",
"lbl": "a",
"q": "Bezeichnung und Preis aller Artikel der Kategorie Dienstleistung. Zeilen:",
"boxes": 2,
"solution": "SELECT bezeichnung, preis FROM artikel WHERE kategorie = 'Dienstleistung';"
},
{
"id": "b",
"type": "sql",
"lbl": "b",
"q": "Alle offenen Rechnungen ab dem 01.03.2027. Zeilen:",
"boxes": 2,
"solution": "SELECT * FROM rechnung WHERE status = 'offen' AND datum >= '2027-03-01';"
},
{
"id": "c",
"type": "sql",
"lbl": "c",
"q": "Die Anzahl der Artikel der Kategorie Hardware. Wert:",
"boxes": 2,
"solution": "SELECT COUNT(*) AS anzahl FROM artikel WHERE kategorie = 'Hardware';"
}
],
"kind": "Station",
"solution": [
{
"t": "p",
"x": "a) 2 Zeilen"
},
{
"t": "code",
"code": "SELECT bezeichnung, preis FROM artikel WHERE kategorie = 'Dienstleistung';"
},
{
"t": "p",
"x": "**Ergebnis (2 Zeilen):**"
},
{
"t": "table",
"head": [
"**bezeichnung**",
"**preis**"
],
"rows": [
[
"Schulung (1 Tag)",
"680"
],
[
"Wartungsvertrag (1 Monat)",
"59"
]
]
},
{
"t": "p",
"x": "**b)** 3 Zeilen"
},
{
"t": "code",
"code": "SELECT * FROM rechnung WHERE status = 'offen' AND datum >= '2027-03-01';"
},
{
"t": "p",
"x": "**Ergebnis (3 Zeilen):**"
},
{
"t": "table",
"head": [
"**rechnungsnr**",
"**datum**",
"**status**",
"**kundennr**"
],
"rows": [
[
"1008",
"2027-03-09",
"offen",
"102"
],
[
"1009",
"2027-03-16",
"offen",
"103"
],
[
"1010",
"2027-03-18",
"offen",
"105"
]
]
},
{
"t": "p",
"x": "**c)** 4"
},
{
"t": "code",
"code": "SELECT COUNT(*) AS anzahl FROM artikel WHERE kategorie = 'Hardware';"
},
{
"t": "p",
"x": "**Ergebnis (1 Zeile):**"
},
{
"t": "table",
"head": [
"**anzahl**"
],
"rows": [
[
"4"
]
]
}
]
},
{
"id": "A5",
"nr": "5",
"tier": "standard",
"title": "Gruppieren",
"x": "Zeigen Sie die Anzahl der Rechnungen je Status.",
"items": [
{
"id": "f1",
"type": "open",
"q": ""
},
{
"id": "s2",
"type": "show",
"blocks": [
{
"t": "p",
"x": "Ergebnis:"
}
]
},
{
"id": "f3",
"type": "open",
"q": ""
}
],
"kind": "Station",
"solution": [
{
"t": "code",
"code": "SELECT status, COUNT(*) AS anzahl FROM rechnung GROUP BY status;"
},
{
"t": "p",
"x": "**Ergebnis (2 Zeilen):**"
},
{
"t": "table",
"head": [
"**status**",
"**anzahl**"
],
"rows": [
[
"bezahlt",
"5"
],
[
"offen",
"5"
]
]
}
]
},
{
"id": "A6",
"nr": "6",
"tier": "standard",
"title": "Verbinden",
"x": "Zeigen Sie Rechnungsnummer, Datum und Firma aller Rechnungen an Kunden aus Dortmund. Zeilen:",
"items": [
{
"id": "f1",
"type": "sql",
"q": "",
"boxes": 2,
"solution": "SELECT rechnung.rechnungsnr, rechnung.datum, kunde.firma\nFROM rechnung\nINNER JOIN kunde ON rechnung.kundennr = kunde.kundennr\nWHERE kunde.ort = 'Dortmund';"
}
],
"kind": "Station",
"solution": [
{
"t": "p",
"x": "2 Zeilen"
},
{
"t": "code",
"code": "SELECT rechnung.rechnungsnr, rechnung.datum, kunde.firma\nFROM rechnung\nINNER JOIN kunde ON rechnung.kundennr = kunde.kundennr\nWHERE kunde.ort = 'Dortmund';"
},
{
"t": "p",
"x": "**Ergebnis (2 Zeilen):**"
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
"1002",
"2027-01-15",
"Zweirad Kettenblatt"
],
[
"1008",
"2027-03-09",
"Zweirad Kettenblatt"
]
]
}
]
},
{
"id": "A7",
"nr": "7",
"tier": "standard",
"title": "Fehlersuche",
"x": "Die Abfrage soll die Anzahl der Kunden je Ort zeigen, aber ohne den Ort Bonn. Sie enthält vier Fehler. Notieren Sie die Zeile und die Korrektur.",
"items": [
{
"id": "s1",
"type": "bugs",
"lines": [
"SELCT ort, COUNT(*) AS anzahl",
"FROM kunden",
"WHERE ort <> Bonn",
"GROUP ort;"
],
"errors": {
"1": "Fehler",
"2": "Fehler",
"3": "Fehler",
"4": "Fehler"
}
},
{
"id": "f2",
"type": "sql",
"q": "",
"solution": "SELECT ort, COUNT(*) AS anzahl\nFROM kunde\nWHERE ort <> 'Bonn'\nGROUP BY ort;"
}
],
"kind": "Station",
"solution": [
{
"t": "ul",
"items": [
"Zeile 1: SELCT ist falsch geschrieben. Richtig: SELECT",
"Zeile 2: Die Tabelle heißt kunde, nicht kunden.",
"Zeile 3: Der Text braucht Anführungszeichen: 'Bonn'",
"Zeile 4: Das Wort BY fehlt: GROUP BY ort"
]
},
{
"t": "code",
"code": "SELECT ort, COUNT(*) AS anzahl\nFROM kunde\nWHERE ort <> 'Bonn'\nGROUP BY ort;"
},
{
"t": "p",
"x": "**Ergebnis (5 Zeilen):**"
},
{
"t": "table",
"head": [
"**ort**",
"**anzahl**"
],
"rows": [
[
"Bochum",
"1"
],
[
"Dortmund",
"1"
],
[
"Düsseldorf",
"1"
],
[
"Essen",
"1"
],
[
"Köln",
"2"
]
]
}
]
},
{
"id": "A8",
"nr": "8",
"tier": "experte",
"title": "Ohne Partner",
"x": "Welche Kunden haben noch keine Rechnung erhalten? Zeigen Sie Kundennummer und Firma.",
"items": [
{
"id": "f1",
"type": "sql",
"q": "",
"solution": "SELECT kunde.kundennr, kunde.firma\nFROM kunde\nLEFT JOIN rechnung ON kunde.kundennr = rechnung.kundennr\nWHERE rechnung.rechnungsnr IS NULL;"
}
],
"kind": "Station",
"solution": [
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
}
]
},
{
"id": "A9",
"nr": "9",
"tier": "experte",
"title": "Der Umsatz je Kunde",
"x": "Zeigen Sie für jeden Kunden mit Rechnung die Firma und den Umsatz (Summe aus Menge mal Preis über alle seine Rechnungen). Dafür müssen Sie vier Tabellen verbinden. Ergänzen Sie das Gerüst.",
"items": [
{
"id": "s1",
"type": "show",
"blocks": [
{
"t": "code",
"code": "SELECT kunde.firma, SUM(________________ * ________________) AS umsatz\nFROM kunde\nINNER JOIN rechnung ON kunde.kundennr = rechnung.kundennr\nINNER JOIN rechnungsposition ON ________________ = ________________\nINNER JOIN artikel ON ________________ = ________________\nGROUP BY kunde.firma;"
}
]
},
{
"id": "s2",
"type": "show",
"blocks": [
{
"t": "p",
"x": "Kunde mit dem höchsten Umsatz:"
}
]
},
{
"id": "f3",
"type": "sql",
"q": "",
"solution": "SELECT kunde.firma, SUM(rechnungsposition.menge * artikel.preis) AS umsatz\nFROM kunde\nINNER JOIN rechnung ON kunde.kundennr = rechnung.kundennr\nINNER JOIN rechnungsposition\n        ON rechnung.rechnungsnr = rechnungsposition.rechnungsnr\nINNER JOIN artikel ON rechnungsposition.artikelnr = artikel.artikelnr\nGROUP BY kunde.firma;"
}
],
"kind": "Station",
"solution": [
{
"t": "p",
"x": "Den höchsten Umsatz hat der Kunde Stadtwerke Rheinaue."
},
{
"t": "code",
"code": "SELECT kunde.firma, SUM(rechnungsposition.menge * artikel.preis) AS umsatz\nFROM kunde\nINNER JOIN rechnung ON kunde.kundennr = rechnung.kundennr\nINNER JOIN rechnungsposition\n        ON rechnung.rechnungsnr = rechnungsposition.rechnungsnr\nINNER JOIN artikel ON rechnungsposition.artikelnr = artikel.artikelnr\nGROUP BY kunde.firma;"
},
{
"t": "p",
"x": "**Ergebnis (5 Zeilen):**"
},
{
"t": "table",
"head": [
"**firma**",
"**umsatz**"
],
"rows": [
[
"Blumenhaus Tulpe",
"1348.5"
],
[
"Bäckerei Sonnenschein",
"3385.0"
],
[
"Getränke Quelle",
"1170"
],
[
"Stadtwerke Rheinaue",
"6152.0"
],
[
"Zweirad Kettenblatt",
"1324.5"
]
]
},
{
"t": "p",
"x": "Erklärung: Der Weg führt vom Kunden über die Rechnung und die Position zum Artikel. Jede Verbindung folgt einem Fremdschlüssel. Erst danach wird je Firma summiert."
}
]
}
],
"reflexion": {
"q": "Kreuzen Sie an, was Sie ohne Hilfe können. Notieren Sie darunter, was Sie noch üben möchten.",
"a": "Individuelle Lösung. Wer bei den ersten drei Punkten der Checkliste unsicher ist, wiederholt die Basis-Aufgaben der Blätter M08, M09 und M11. Wer bei den letzten drei Punkten unsicher ist, wiederholt die Basis-Aufgaben der Blätter M12 bis M14.",
"blocks": [
{
"t": "p",
"x": "☐ Ich kann Daten mit INSERT, UPDATE und DELETE ändern."
},
{
"t": "p",
"x": "☐ Ich kann mit SELECT, FROM und WHERE Spalten und Zeilen auswählen."
},
{
"t": "p",
"x": "☐ Ich kann Kennzahlen mit Aggregatfunktionen berechnen."
},
{
"t": "p",
"x": "☐ Ich kann mit GROUP BY Gruppen bilden."
},
{
"t": "p",
"x": "☐ Ich kann zwei Tabellen mit INNER JOIN verbinden."
},
{
"t": "p",
"x": "☐ Ich kann mit LEFT JOIN Zeilen ohne Partner finden."
}
]
},
"bild": {
"id": "IMG-12.2-S2-01",
"alt": "Ein Stapel Kärtchen mit Fragezeichen liegt neben einem Laptop mit Datenbank-Zylinder-Symbol, aus dem Kärtchen mit Häkchen kommen.",
"prompt": "Flache Vektor-Illustration im freundlichen Lehrbuchstil, Pastellfarben (Gelb #FFF1A8, Hellblau #CFE3FF, Mintgrün #D3F2D9, Rosa #FFD6E2) mit Akzenten in Dunkelblau #2B3A8F, klare dunkle Konturen, leicht verspielt, heller Hintergrund (#FBFAF6). Ort: das helle Büro der wheresoft GmbH, eines kleinen Softwarehauses. Personen jugendlich bis jung erwachsen, divers, freundlich. Motiv: Ein Stapel Kärtchen mit Fragezeichen liegt neben einem Laptop mit Datenbank-Zylinder-Symbol, aus dem Kärtchen mit Häkchen kommen. Kein Text, keine Buchstaben, keine Ziffern, keine Logos im Bild.",
"format": "16:9, mindestens 1600 × 900 Pixel"
},
"einstiegLsg": [
{
"t": "p",
"x": "**a)** `SELECT spalten FROM tabelle WHERE bedingung;` b) COUNT, SUM, AVG, MIN, MAX c) Der INNER JOIN liefert nur Zeilen, die einen Partner in der anderen Tabelle haben. Der LEFT JOIN liefert alle Zeilen der linken Tabelle, auch die ohne Partner."
}
]
};
