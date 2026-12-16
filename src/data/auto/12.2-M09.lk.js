window.LEHRKRAFT = window.LEHRKRAFT || {};
window.LEHRKRAFT["12.2-M09"] = {
"auto": true,
"ablauf": [
{
"l": "Wiederholungseinstieg",
"m": 10,
"so": "Einzelarbeit / Partnerarbeit",
"x": "Startskript ausführen lassen."
},
{
"l": "Information",
"m": 25,
"so": "Plenum",
"x": "Die erste Abfrage am Beamer in drei Schritten aufbauen: erst SELECT * FROM kunde;, dann Spalten einschränken (Projektion), dann Zeilen einschränken (Selektion). Auf dem Datenblatt die ausgewählten Spalten und Zeilen farbig markieren lassen."
},
{
"l": "Arbeitsphase",
"m": 40,
"so": "Einzelarbeit / Partnerarbeit",
"x": "Aufgaben 1 bis 3 auf Papier mit Datenblatt, Aufgaben 4 und 6 am Rechner, Aufgabe 5 auf Papier."
},
{
"l": "Sicherung und Reflexion",
"m": 15,
"so": "Plenum",
"x": "Zeilenzahlen aus Aufgabe 4 vergleichen. Vergleich mit Bedingungen in Java."
}
],
"qa": [],
"pool": [
{
"id": "12.2-M09-A1",
"afb": "I",
"p": 5,
"type": "open",
"q": "**Projektion oder Selektion?**. Schreiben Sie P für Projektion, S für Selektion oder beides dahinter.\na) Es werden nur die Spalten firma und ort gezeigt.\nb) Es werden nur die Kunden aus Köln gezeigt.\nc) `SELECT * FROM artikel WHERE preis < 100;`\nd) `SELECT bezeichnung FROM artikel;`\ne) `SELECT firma FROM kunde WHERE ort = 'Essen';`",
"loesung": "a) P b) S c) S d) P e) beides: Es wird nur die Spalte firma gezeigt (Projektion) und nur für die Kunden aus Essen (Selektion).",
"eh": [
{
"p": 1,
"x": "a) P"
},
{
"p": 1,
"x": "b) S"
},
{
"p": 1,
"x": "c) S"
},
{
"p": 1,
"x": "d) P"
},
{
"p": 1,
"x": "e) beides: Es wird nur die Spalte firma gezeigt (Projektion) und nur für die Kunden aus Essen (Selektion)."
}
],
"space": 190,
"auto": true
},
{
"id": "12.2-M09-A2",
"afb": "I",
"p": 3,
"type": "open",
"q": "**Das Ergebnis vorhersagen**. Benutzen Sie das Datenblatt. Notieren Sie das Ergebnis jeder Abfrage.\na) `SELECT firma FROM kunde WHERE ort = 'Dortmund';`\nb) `SELECT bezeichnung FROM artikel WHERE kategorie = 'Dienstleistung';`\nc) `SELECT rechnungsnr FROM rechnung WHERE kundennr = 103;`",
"loesung": "a) Zweirad Kettenblatt b) Schulung (1 Tag) und Wartungsvertrag (1 Monat) c) 1004 und 1009",
"eh": [
{
"p": 1,
"x": "a) Zweirad Kettenblatt"
},
{
"p": 1,
"x": "b) Schulung (1 Tag) und Wartungsvertrag (1 Monat)"
},
{
"p": 1,
"x": "c) 1004 und 1009"
}
],
"space": 130,
"auto": true
},
{
"id": "12.2-M09-A3",
"afb": "I",
"p": 2,
"type": "open",
"q": "**Lückencode**. Die Abfrage soll Rechnungsnummer und Datum aller offenen Rechnungen zeigen. Ergänzen Sie die vier Lücken.",
"loesung": "Die Lücken der Reihe nach: rechnungsnr, FROM, WHERE, 'offen'.",
"eh": [
{
"p": 2,
"x": "vollständig und fachlich richtig (siehe Lösung)"
}
],
"space": 70,
"auto": true,
"code": "SELECT _____, datum\n_____ rechnung\n_____ status = _____;",
"lines": false
},
{
"id": "12.2-M09-A4",
"afb": "II",
"p": 12,
"type": "open",
"q": "**Abfragen schreiben**. Führen Sie das Startskript aus. Schreiben Sie die Abfragen, führen Sie sie aus und notieren Sie die Anzahl der Zeilen im Ergebnis.\na) Alle Spalten aller Artikel. Zeilen:\nb) Firma und Postleitzahl aller Kunden aus Köln. Zeilen:\nc) Bezeichnung und Preis aller Artikel, die höchstens 200 Euro kosten. Zeilen:\nd) Rechnungsnummer und Datum aller offenen Rechnungen. Zeilen:\ne) Alle Rechnungen des Kunden 101, die noch offen sind. Zeilen:\nf) Die Bezeichnung aller Artikel, die nicht zur Kategorie Hardware gehören. Zeilen:",
"loesung": "a) 9 Zeilen **Ergebnis (9 Zeilen), hier die ersten 3:** **b)** 2 Zeilen **Ergebnis (2 Zeilen):** **c)** 4 Zeilen **Ergebnis (4 Zeilen):** **d)** 5 Zeilen **Ergebnis (5 Zeilen):** **e)** 1 Zeile **Ergebnis (1 Zeile):** **f)** 5 Zeilen **Ergebnis (5 Zeilen):**",
"eh": [
{
"p": 12,
"x": "vollständig und fachlich richtig (siehe Lösung); Teilpunkte nach Anteil"
}
],
"space": 220,
"auto": true,
"lcode": "SELECT * FROM artikel;"
},
{
"id": "12.2-M09-A5",
"afb": "II",
"p": 6,
"type": "open",
"q": "**Fehlersuche**. Jede Abfrage enthält einen Fehler. Berichtigen Sie.\na) `SELECT firma, ort FROM kunde WHERE ort = Köln;`\nb) `SELECT firma WHERE ort = 'Bonn' FROM kunde;`\nc) `SELECT bezeichnung, preis FROM artikel WHERE preis > 300 AND < 500;`",
"loesung": "Siehe Lösung im Blatt.",
"eh": [
{
"p": 1,
"x": "a) vollständig und fachlich richtig (siehe Lösung)"
},
{
"p": 4,
"x": "b) vollständig und fachlich richtig (siehe Lösung)"
},
{
"p": 1,
"x": "c) vollständig und fachlich richtig (siehe Lösung)"
}
],
"space": 130,
"auto": true
},
{
"id": "12.2-M09-A6",
"afb": "II",
"p": 4,
"type": "open",
"q": "**Von der Frage zur Abfrage**. Die Geschäftsführung fragt: „Welche Software kostet mehr als 400 Euro?“ Schreiben Sie die Abfrage und notieren Sie das Ergebnis.",
"loesung": "**Ergebnis (2 Zeilen):**",
"eh": [
{
"p": 4,
"x": "vollständig und fachlich richtig (siehe Lösung)"
}
],
"space": 70,
"auto": true,
"lcode": "SELECT bezeichnung, preis\nFROM artikel\nWHERE kategorie = 'Software' AND preis > 400;"
},
{
"id": "12.2-M09-A7",
"afb": "III",
"p": 9,
"type": "open",
"q": "**Klammern entscheiden**. Gesucht sind alle Artikel der Kategorien Hardware oder Dienstleistung, die weniger als 100 Euro kosten.\na) Schreiben Sie die Abfrage mit Klammern um den OR-Teil. Zeilen im Ergebnis:\nb) Lassen Sie die Klammern weg und führen Sie die Abfrage erneut aus. Zeilen im Ergebnis:\nc) Erklären Sie den Unterschied.",
"loesung": "a) 2 Zeilen **Ergebnis (2 Zeilen):** **b)** 5 Zeilen **Ergebnis (5 Zeilen):** **c)** AND bindet stärker als OR, so wie in der Mathematik Punktrechnung vor Strichrechnung gilt. Ohne Klammern liest das Datenbanksystem: Hardware (egal zu welchem Preis) oder Dienstleistung unter 100 Euro. Deshalb erscheinen alle vier Hardware-Artikel. Die Klammern erzwingen, dass zuerst die Kategorie geprüft wird.",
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
"p": 1,
"x": "c) vollständig und fachlich richtig (siehe Lösung)"
}
],
"space": 130,
"auto": true,
"lcode": "SELECT bezeichnung, kategorie, preis\nFROM artikel\nWHERE (kategorie = 'Hardware' OR kategorie = 'Dienstleistung') AND preis < 100;"
},
{
"id": "12.2-M09-A8",
"afb": "III",
"p": 4,
"type": "open",
"q": "**Mit dem Datum vergleichen**. Welche Rechnungen wurden im Februar 2027 geschrieben? Tipp: Ein Datum lässt sich mit >= und <= vergleichen.",
"loesung": "**Ergebnis (3 Zeilen):** Erklärung: Weil das Datum in der Reihenfolge Jahr, Monat, Tag gespeichert ist, lässt es sich wie eine Zahl vergleichen.",
"eh": [
{
"p": 4,
"x": "vollständig und fachlich richtig (siehe Lösung)"
}
],
"space": 70,
"auto": true,
"lcode": "SELECT rechnungsnr, datum\nFROM rechnung\nWHERE datum >= '2027-02-01' AND datum <= '2027-02-28';"
}
],
"ziel": "Die Lernenden fragen mit SELECT bestimmte Spalten und Zeilen einer Tabelle ab und verknüpfen Bedingungen mit AND und OR.",
"kopien": "Blatt M09 für alle. Datenblatt liegt vor.",
"vorbereitung": "Startskript in Moodle.",
"stolpersteine": "Anführungszeichen bei Texten vergessen. `==` aus Java. Unvollständige Bedingung (`preis > 300 AND < 500`). Die Zahl 129.5 im Ergebnis irritiert: SQLite zeigt keine überflüssigen Nullen.",
"hinweise": [
"**Hinweis zu den Dialekten:** In SQLite wird beim Vergleich mit = zwischen Groß- und Kleinschreibung unterschieden, in MySQL in der Standardeinstellung nicht. Für ungleich verstehen beide Systeme `<>` und `!=`. Die Materialien verwenden `<>`, weil es zum Standard gehört."
]
};
