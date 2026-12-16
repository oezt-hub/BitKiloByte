window.LEHRKRAFT = window.LEHRKRAFT || {};
window.LEHRKRAFT["12.2-S2"] = {
"auto": true,
"ablauf": [
{
"l": "Einweisung",
"m": 5,
"so": "Plenum / Einzelarbeit",
"x": "Arbeitsweise und Ruhe-Regel klären. Die Klausurschreibenden sitzen getrennt."
},
{
"l": "Startskript ausführen, Aufwärmen und Spickzettel lesen",
"m": 15,
"so": "Einzelarbeit / Partnerarbeit",
"x": ""
},
{
"l": "Stationen 1 bis 7 in Einzelarbeit, leise Partnerhilfe ist erlaubt",
"m": 55,
"so": "Einzelarbeit / Partnerarbeit",
"x": "Stationen 8 und 9 für Schnelle."
},
{
"l": "Selbstkontrolle mit dem ausliegenden Lösungsblatt und Checkliste",
"m": 15,
"so": "Plenum / Einzelarbeit",
"x": ""
}
],
"qa": [],
"pool": [
{
"id": "12.2-S2-A1",
"afb": "I",
"p": 3,
"type": "open",
"q": "**Abfragen lesen**. Benutzen Sie das Datenblatt. Notieren Sie das Ergebnis.\na) `SELECT firma FROM kunde WHERE ort = 'Bonn';`\nb) `SELECT COUNT(*) FROM artikel WHERE preis < 100;`\nc) `SELECT MAX(preis) FROM artikel WHERE kategorie = 'Software';`",
"loesung": "a) Blumenhaus Thelen b) 2 (Wartungsvertrag für 59 Euro und Kassenlade für 79.90 Euro) c) 790",
"eh": [
{
"p": 1,
"x": "a) Blumenhaus Thelen"
},
{
"p": 1,
"x": "b) 2 (Wartungsvertrag für 59 Euro und Kassenlade für 79.90 Euro)"
},
{
"p": 1,
"x": "c) 790"
}
],
"space": 130,
"auto": true
},
{
"id": "12.2-S2-A2",
"afb": "I",
"p": 5,
"type": "open",
"q": "**Die richtige Anweisung**. Schreiben Sie CREATE TABLE, INSERT, UPDATE, DELETE oder SELECT dahinter.\na) Eine neue Tabelle wird angelegt.\nb) Eine neue Zeile wird eingefügt.\nc) Werte in vorhandenen Zeilen werden geändert.\nd) Zeilen werden gelöscht.\ne) Daten werden abgefragt, ohne sie zu ändern.",
"loesung": "a) CREATE TABLE b) INSERT c) UPDATE d) DELETE e) SELECT",
"eh": [
{
"p": 1,
"x": "a) CREATE TABLE"
},
{
"p": 1,
"x": "b) INSERT"
},
{
"p": 1,
"x": "c) UPDATE"
},
{
"p": 1,
"x": "d) DELETE"
},
{
"p": 1,
"x": "e) SELECT"
}
],
"space": 190,
"auto": true
},
{
"id": "12.2-S2-A3",
"afb": "I",
"p": 1,
"type": "open",
"q": "**Lückencode**. Die Rechnung 1008 wurde bezahlt. Ergänzen Sie die drei Lücken.",
"loesung": "Die Lücken der Reihe nach: rechnung, 'bezahlt', WHERE.",
"eh": [
{
"p": 1,
"x": "vollständig und fachlich richtig (siehe Lösung)"
}
],
"space": 70,
"auto": true,
"code": "UPDATE _____\nSET status = _____\n_____ rechnungsnr = 1008;",
"lines": false
},
{
"id": "12.2-S2-A4",
"afb": "I",
"p": 12,
"type": "open",
"q": "**Einfache Abfragen**. Schreiben Sie die Abfragen, führen Sie sie aus und notieren Sie die Anzahl der Zeilen oder den Wert.\na) Bezeichnung und Preis aller Artikel der Kategorie Dienstleistung. Zeilen:\nb) Alle offenen Rechnungen ab dem 01.03.2027. Zeilen:\nc) Die Anzahl der Artikel der Kategorie Hardware. Wert:",
"loesung": "a) 2 Zeilen **Ergebnis (2 Zeilen):** **b)** 3 Zeilen **Ergebnis (3 Zeilen):** **c)** 4 **Ergebnis (1 Zeile):**",
"eh": [
{
"p": 4,
"x": "a) vollständig und fachlich richtig (siehe Lösung)"
},
{
"p": 4,
"x": "b) vollständig und fachlich richtig (siehe Lösung)"
},
{
"p": 4,
"x": "c) vollständig und fachlich richtig (siehe Lösung)"
}
],
"space": 130,
"auto": true,
"lcode": "SELECT bezeichnung, preis FROM artikel WHERE kategorie = 'Dienstleistung';"
},
{
"id": "12.2-S2-A5",
"afb": "II",
"p": 2,
"type": "open",
"q": "**Gruppieren**. Zeigen Sie die Anzahl der Rechnungen je Status. Ergebnis:",
"loesung": "**Ergebnis (2 Zeilen):**",
"eh": [
{
"p": 1,
"x": "vollständig und fachlich richtig (siehe Lösung)"
},
{
"p": 1,
"x": "vollständig und fachlich richtig (siehe Lösung)"
}
],
"space": 100,
"auto": true,
"lcode": "SELECT status, COUNT(*) AS anzahl FROM rechnung GROUP BY status;"
},
{
"id": "12.2-S2-A6",
"afb": "II",
"p": 4,
"type": "open",
"q": "**Verbinden**. Zeigen Sie Rechnungsnummer, Datum und Firma aller Rechnungen an Kunden aus Dortmund. Zeilen:",
"loesung": "2 Zeilen **Ergebnis (2 Zeilen):**",
"eh": [
{
"p": 4,
"x": "vollständig und fachlich richtig (siehe Lösung)"
}
],
"space": 70,
"auto": true,
"lcode": "SELECT rechnung.rechnungsnr, rechnung.datum, kunde.firma\nFROM rechnung\nINNER JOIN kunde ON rechnung.kundennr = kunde.kundennr\nWHERE kunde.ort = 'Dortmund';"
},
{
"id": "12.2-S2-A7",
"afb": "II",
"p": 12,
"type": "open",
"q": "**Fehlersuche**. Die Abfrage soll die Anzahl der Kunden je Ort zeigen, aber ohne den Ort Bonn. Sie enthält vier Fehler. Notieren Sie die Zeile und die Korrektur.",
"loesung": "**Ergebnis (5 Zeilen):**",
"eh": [
{
"p": 8,
"x": "vollständig und fachlich richtig (siehe Lösung)"
},
{
"p": 4,
"x": "vollständig und fachlich richtig (siehe Lösung)"
}
],
"space": 100,
"auto": true,
"code": "SELCT ort, COUNT(*) AS anzahl\nFROM kunden\nWHERE ort <> Bonn\nGROUP ort;",
"lines": false,
"lcode": "SELECT ort, COUNT(*) AS anzahl\nFROM kunde\nWHERE ort <> 'Bonn'\nGROUP BY ort;"
},
{
"id": "12.2-S2-A8",
"afb": "III",
"p": 4,
"type": "open",
"q": "**Ohne Partner**. Welche Kunden haben noch keine Rechnung erhalten? Zeigen Sie Kundennummer und Firma.",
"loesung": "**Ergebnis (2 Zeilen):**",
"eh": [
{
"p": 4,
"x": "vollständig und fachlich richtig (siehe Lösung)"
}
],
"space": 70,
"auto": true,
"lcode": "SELECT kunde.kundennr, kunde.firma\nFROM kunde\nLEFT JOIN rechnung ON kunde.kundennr = rechnung.kundennr\nWHERE rechnung.rechnungsnr IS NULL;"
},
{
"id": "12.2-S2-A9",
"afb": "III",
"p": 4,
"type": "open",
"q": "**Der Umsatz je Kunde**. Zeigen Sie für jeden Kunden mit Rechnung die Firma und den Umsatz (Summe aus Menge mal Preis über alle seine Rechnungen). Dafür müssen Sie vier Tabellen verbinden. Ergänzen Sie das Gerüst. Kunde mit dem höchsten Umsatz:",
"loesung": "Den höchsten Umsatz hat der Kunde Stadtwerke Rheinaue. **Ergebnis (5 Zeilen):** Erklärung: Der Weg führt vom Kunden über die Rechnung und die Position zum Artikel. Jede Verbindung folgt einem Fremdschlüssel. Erst danach wird je Firma summiert.",
"eh": [
{
"p": 4,
"x": "vollständig und fachlich richtig (siehe Lösung)"
}
],
"space": 70,
"auto": true,
"code": "SELECT kunde.firma, SUM(________________ * ________________) AS umsatz\nFROM kunde\nINNER JOIN rechnung ON kunde.kundennr = rechnung.kundennr\nINNER JOIN rechnungsposition ON ________________ = ________________\nINNER JOIN artikel ON ________________ = ________________\nGROUP BY kunde.firma;",
"lines": false,
"lcode": "SELECT kunde.firma, SUM(rechnungsposition.menge * artikel.preis) AS umsatz\nFROM kunde\nINNER JOIN rechnung ON kunde.kundennr = rechnung.kundennr\nINNER JOIN rechnungsposition\n        ON rechnung.rechnungsnr = rechnungsposition.rechnungsnr\nINNER JOIN artikel ON rechnungsposition.artikelnr = artikel.artikelnr\nGROUP BY kunde.firma;"
}
],
"ziel": "Die Lernenden, die nicht mitschreiben, wiederholen Änderungsanweisungen, Abfragen, Aggregatfunktionen, Gruppierung und JOIN selbstständig und schätzen ihren Lernstand ein.",
"kopien": "Blatt S2 für alle Lernenden ohne Klausur. Die Seiten „Lösungen“ dieses Abschnitts (ohne Lehrkraft-Notiz) dreimal zum Auslegen. Datenblatt liegt vor.",
"vorbereitung": "Rechner mit Internetzugang für alle Lernenden ohne Klausur. Schreiben die drei Klausurschreibenden im selben Raum am Rechner, vorher klären, ob sie das SQL-Werkzeug benutzen dürfen.",
"hinweise": [
"**Hinweis:** Liegt die Klausur vor Blatt M14, entfällt Station 8. Station 9 ist bewusst als Gerüst mit Lücken angelegt."
]
};
