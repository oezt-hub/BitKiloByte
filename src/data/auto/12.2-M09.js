window.CONTENT = window.CONTENT || {};
window.CONTENT["12.2-M09"] = {
"auto": true,
"situation": "Die Geschäftsführung der wheresoft GmbH hat Fragen: Welche Kunden sitzen in Köln? Welche Rechnungen sind noch offen? Welche Artikel kosten mehr als 300 Euro? Niemand möchte dafür alle Tabellen von Hand durchsuchen. Die Datenbank beantwortet solche Fragen in Sekunden – wenn man sie in SQL stellt.",
"ziel": "Am Ende der Stunde können Sie mit SELECT bestimmte Spalten und bestimmte Zeilen einer Tabelle abfragen und Bedingungen mit AND und OR verknüpfen.",
"einstieg": [
{
"id": "a",
"type": "open",
"lbl": "a",
"q": "Welche Anweisung fügt Daten ein, welche ändert Daten, welche löscht Daten?"
},
{
"id": "b",
"type": "open",
"lbl": "b",
"q": "Wozu dient die Bedingung hinter WHERE?"
},
{
"id": "c",
"type": "open",
"lbl": "c",
"q": "Wie werden Texte und Kommazahlen in SQL geschrieben?"
}
],
"info": [
{
"title": "Der Aufbau einer Abfrage",
"blocks": [
{
"t": "code",
"code": "SELECT firma, ort\nFROM kunde\nWHERE ort = 'Köln';"
},
{
"t": "p",
"x": "**Ergebnis (2 Zeilen):**"
},
{
"t": "table",
"head": [
"**firma**",
"**ort**"
],
"rows": [
[
"Bäckerei Sonnenschein",
"Köln"
],
[
"Stadtwerke Rheinaue",
"Köln"
]
]
},
{
"t": "p",
"x": "Lesen Sie die Abfrage so: „Zeige die Spalten firma und ort aus der Tabelle kunde für alle Zeilen, in denen der Ort Köln ist.“ Eine Abfrage ändert nichts an den Daten. Sie können nichts kaputt machen."
},
{
"t": "box",
"kind": "merke",
"x": "Aufbau: `SELECT spalten FROM tabelle WHERE bedingung;` SELECT bestimmt die Spalten, FROM die Tabelle, WHERE die Zeilen."
}
]
},
{
"title": "Projektion: Spalten auswählen",
"blocks": [
{
"t": "p",
"x": "Hinter SELECT stehen die Spalten, die im Ergebnis erscheinen sollen. Das Auswählen von Spalten heißt **Projektion**. Der Stern `*` bedeutet: alle Spalten."
},
{
"t": "code",
"code": "SELECT bezeichnung, preis\nFROM artikel;"
},
{
"t": "p",
"x": "**Ergebnis (9 Zeilen), hier die ersten 4:**"
},
{
"t": "table",
"head": [
"**bezeichnung**",
"**preis**"
],
"rows": [
[
"Lagerverwaltung Basic",
"490"
],
[
"Rechnungsprogramm Pro",
"790"
],
[
"Kassensystem Start",
"350"
],
[
"Schulung (1 Tag)",
"680"
]
]
}
]
},
{
"title": "Selektion: Zeilen auswählen",
"blocks": [
{
"t": "p",
"x": "Die Bedingung hinter WHERE wird für jede Zeile geprüft. Nur die Zeilen, für die sie wahr ist, erscheinen im Ergebnis. Das Auswählen von Zeilen heißt **Selektion**."
},
{
"t": "table",
"head": [
"**Zeichen**",
"**Bedeutung**",
"**Zeichen**",
"**Bedeutung**"
],
"rows": [
[
"`=`",
"gleich",
"`<>`",
"ungleich"
],
[
"`<`",
"kleiner als",
"`>`",
"größer als"
],
[
"`<=`",
"kleiner oder gleich",
"`>=`",
"größer oder gleich"
]
]
},
{
"t": "code",
"code": "SELECT bezeichnung, preis\nFROM artikel\nWHERE preis > 300;"
},
{
"t": "p",
"x": "**Ergebnis (4 Zeilen):**"
},
{
"t": "table",
"head": [
"**bezeichnung**",
"**preis**"
],
"rows": [
[
"Lagerverwaltung Basic",
"490"
],
[
"Rechnungsprogramm Pro",
"790"
],
[
"Kassensystem Start",
"350"
],
[
"Schulung (1 Tag)",
"680"
]
]
},
{
"t": "box",
"kind": "achtung",
"x": "In SQL prüft das einfache Gleichheitszeichen auf Gleichheit. In Java war es das doppelte ==. Texte müssen genau so geschrieben werden, wie sie in der Tabelle stehen: Mit 'köln' findet SQLite den Ort Köln nicht."
}
]
},
{
"title": "Bedingungen verknüpfen mit AND und OR",
"blocks": [
{
"t": "p",
"x": "Wie in Java lassen sich Bedingungen verknüpfen. Statt && schreibt man `AND`, statt || schreibt man `OR`."
},
{
"t": "code",
"code": "SELECT bezeichnung, kategorie, preis\nFROM artikel\nWHERE kategorie = 'Hardware' AND preis < 200;"
},
{
"t": "p",
"x": "**Ergebnis (3 Zeilen):**"
},
{
"t": "table",
"head": [
"**bezeichnung**",
"**kategorie**",
"**preis**"
],
"rows": [
[
"Barcode-Scanner",
"Hardware",
"129.5"
],
[
"Bondrucker",
"Hardware",
"189"
],
[
"Kassenlade",
"Hardware",
"79.9"
]
]
},
{
"t": "code",
"code": "SELECT firma, ort\nFROM kunde\nWHERE ort = 'Köln' OR ort = 'Bonn';"
},
{
"t": "p",
"x": "**Ergebnis (3 Zeilen):**"
},
{
"t": "table",
"head": [
"**firma**",
"**ort**"
],
"rows": [
[
"Bäckerei Sonnenschein",
"Köln"
],
[
"Blumenhaus Tulpe",
"Bonn"
],
[
"Stadtwerke Rheinaue",
"Köln"
]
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
"title": "Projektion oder Selektion?",
"x": "Schreiben Sie P für Projektion, S für Selektion oder beides dahinter.",
"items": [
{
"id": "a",
"type": "field",
"lbl": "a",
"q": "Es werden nur die Spalten firma und ort gezeigt.",
"sol": "P",
"accept": [
"P"
]
},
{
"id": "b",
"type": "field",
"lbl": "b",
"q": "Es werden nur die Kunden aus Köln gezeigt.",
"sol": "S",
"accept": [
"S"
]
},
{
"id": "c",
"type": "field",
"lbl": "c",
"q": "`SELECT * FROM artikel WHERE preis < 100;`",
"sol": "S",
"accept": [
"S"
]
},
{
"id": "d",
"type": "field",
"lbl": "d",
"q": "`SELECT bezeichnung FROM artikel;`",
"sol": "P",
"accept": [
"P"
]
},
{
"id": "e",
"type": "field",
"lbl": "e",
"q": "`SELECT firma FROM kunde WHERE ort = 'Essen';`",
"sol": "beides: Es wird nur die Spalte firma gezeigt (Projektion) und nur für die Kunden aus Essen (Selektion).",
"accept": [
"beides"
]
}
],
"solution": [
{
"t": "p",
"x": "a) P b) S c) S d) P e) beides: Es wird nur die Spalte firma gezeigt (Projektion) und nur für die Kunden aus Essen (Selektion)."
}
]
},
{
"id": "A2",
"nr": "2",
"tier": "basis",
"title": "Das Ergebnis vorhersagen",
"x": "Benutzen Sie das Datenblatt. Notieren Sie das Ergebnis jeder Abfrage.",
"items": [
{
"id": "a",
"type": "field",
"lbl": "a",
"q": "`SELECT firma FROM kunde WHERE ort = 'Dortmund';`",
"sol": "Zweirad Kettenblatt",
"accept": [
"Zweirad Kettenblatt"
]
},
{
"id": "b",
"type": "open",
"lbl": "b",
"q": "`SELECT bezeichnung FROM artikel WHERE kategorie = 'Dienstleistung';`",
"sol": "Schulung (1 Tag) und Wartungsvertrag (1 Monat)"
},
{
"id": "c",
"type": "open",
"lbl": "c",
"q": "`SELECT rechnungsnr FROM rechnung WHERE kundennr = 103;`",
"sol": "1004 und 1009"
}
],
"solution": [
{
"t": "p",
"x": "a) Zweirad Kettenblatt b) Schulung (1 Tag) und Wartungsvertrag (1 Monat) c) 1004 und 1009"
}
]
},
{
"id": "A3",
"nr": "3",
"tier": "basis",
"title": "Lückencode",
"x": "Die Abfrage soll Rechnungsnummer und Datum aller offenen Rechnungen zeigen. Ergänzen Sie die vier Lücken.",
"items": [
{
"id": "s1",
"type": "gaps",
"code": "SELECT ⟦⟧, datum\n⟦⟧ rechnung\n⟦⟧ status = ⟦⟧;",
"gaps": [
[
"rechnungsnr"
],
[
"FROM"
],
[
"WHERE"
],
[
"'offen'"
]
]
}
],
"solution": [
{
"t": "p",
"x": "Die Lücken der Reihe nach: rechnungsnr, FROM, WHERE, 'offen'."
}
]
},
{
"id": "A4",
"nr": "4",
"tier": "standard",
"title": "Abfragen schreiben",
"x": "Führen Sie das Startskript aus. Schreiben Sie die Abfragen, führen Sie sie aus und notieren Sie die Anzahl der Zeilen im Ergebnis.",
"items": [
{
"id": "a",
"type": "sql",
"lbl": "a",
"q": "Alle Spalten aller Artikel. Zeilen:",
"boxes": 2,
"solution": "SELECT * FROM artikel;"
},
{
"id": "b",
"type": "sql",
"lbl": "b",
"q": "Firma und Postleitzahl aller Kunden aus Köln. Zeilen:",
"boxes": 2,
"solution": "SELECT firma, plz FROM kunde WHERE ort = 'Köln';"
},
{
"id": "c",
"type": "sql",
"lbl": "c",
"q": "Bezeichnung und Preis aller Artikel, die höchstens 200 Euro kosten. Zeilen:",
"boxes": 2,
"solution": "SELECT bezeichnung, preis FROM artikel WHERE preis <= 200;"
},
{
"id": "d",
"type": "sql",
"lbl": "d",
"q": "Rechnungsnummer und Datum aller offenen Rechnungen. Zeilen:",
"boxes": 2,
"solution": "SELECT rechnungsnr, datum FROM rechnung WHERE status = 'offen';"
},
{
"id": "e",
"type": "sql",
"lbl": "e",
"q": "Alle Rechnungen des Kunden 101, die noch offen sind. Zeilen:",
"boxes": 2,
"solution": "SELECT * FROM rechnung WHERE kundennr = 101 AND status = 'offen';"
},
{
"id": "f",
"type": "sql",
"lbl": "f",
"q": "Die Bezeichnung aller Artikel, die nicht zur Kategorie Hardware gehören. Zeilen:",
"boxes": 2,
"solution": "SELECT bezeichnung FROM artikel WHERE kategorie <> 'Hardware';"
}
],
"solution": [
{
"t": "p",
"x": "a) 9 Zeilen"
},
{
"t": "code",
"code": "SELECT * FROM artikel;"
},
{
"t": "p",
"x": "**Ergebnis (9 Zeilen), hier die ersten 3:**"
},
{
"t": "table",
"head": [
"**artikelnr**",
"**bezeichnung**",
"**kategorie**",
"**preis**"
],
"rows": [
[
"1",
"Lagerverwaltung Basic",
"Software",
"490"
],
[
"2",
"Rechnungsprogramm Pro",
"Software",
"790"
],
[
"3",
"Kassensystem Start",
"Software",
"350"
]
]
},
{
"t": "p",
"x": "**b)** 2 Zeilen"
},
{
"t": "code",
"code": "SELECT firma, plz FROM kunde WHERE ort = 'Köln';"
},
{
"t": "p",
"x": "**Ergebnis (2 Zeilen):**"
},
{
"t": "table",
"head": [
"**firma**",
"**plz**"
],
"rows": [
[
"Bäckerei Sonnenschein",
"50667"
],
[
"Stadtwerke Rheinaue",
"50679"
]
]
},
{
"t": "p",
"x": "**c)** 4 Zeilen"
},
{
"t": "code",
"code": "SELECT bezeichnung, preis FROM artikel WHERE preis <= 200;"
},
{
"t": "p",
"x": "**Ergebnis (4 Zeilen):**"
},
{
"t": "table",
"head": [
"**bezeichnung**",
"**preis**"
],
"rows": [
[
"Wartungsvertrag (1 Monat)",
"59"
],
[
"Barcode-Scanner",
"129.5"
],
[
"Bondrucker",
"189"
],
[
"Kassenlade",
"79.9"
]
]
},
{
"t": "p",
"x": "**d)** 5 Zeilen"
},
{
"t": "code",
"code": "SELECT rechnungsnr, datum FROM rechnung WHERE status = 'offen';"
},
{
"t": "p",
"x": "**Ergebnis (5 Zeilen):**"
},
{
"t": "table",
"head": [
"**rechnungsnr**",
"**datum**"
],
"rows": [
[
"1005",
"2027-02-10"
],
[
"1006",
"2027-02-17"
],
[
"1008",
"2027-03-09"
],
[
"1009",
"2027-03-16"
],
[
"1010",
"2027-03-18"
]
]
},
{
"t": "p",
"x": "**e)** 1 Zeile"
},
{
"t": "code",
"code": "SELECT * FROM rechnung WHERE kundennr = 101 AND status = 'offen';"
},
{
"t": "p",
"x": "**Ergebnis (1 Zeile):**"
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
"1006",
"2027-02-17",
"offen",
"101"
]
]
},
{
"t": "p",
"x": "**f)** 5 Zeilen"
},
{
"t": "code",
"code": "SELECT bezeichnung FROM artikel WHERE kategorie <> 'Hardware';"
},
{
"t": "p",
"x": "**Ergebnis (5 Zeilen):**"
},
{
"t": "table",
"head": [
"**bezeichnung**"
],
"rows": [
[
"Lagerverwaltung Basic"
],
[
"Rechnungsprogramm Pro"
],
[
"Kassensystem Start"
],
[
"Schulung (1 Tag)"
],
[
"Wartungsvertrag (1 Monat)"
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
"x": "Jede Abfrage enthält einen Fehler. Berichtigen Sie.",
"items": [
{
"id": "a",
"type": "open",
"lbl": "a",
"q": "`SELECT firma, ort FROM kunde WHERE ort = Köln;`"
},
{
"id": "b",
"type": "sql",
"lbl": "b",
"q": "`SELECT firma WHERE ort = 'Bonn' FROM kunde;`",
"solution": "SELECT firma FROM kunde WHERE ort = 'Bonn';",
"starter": "SELECT firma WHERE ort = 'Bonn' FROM kunde;"
},
{
"id": "c",
"type": "open",
"lbl": "c",
"q": "`SELECT bezeichnung, preis FROM artikel WHERE preis > 300 AND < 500;`"
}
],
"solution": [
{
"t": "ul",
"items": [
"a) Der Text steht nicht in Anführungszeichen. Richtig: `WHERE ort = 'Köln'`. Ohne Anführungszeichen hält das Datenbanksystem Köln für einen Spaltennamen.",
"b) Die Reihenfolge ist falsch. FROM steht vor WHERE: `SELECT firma FROM kunde WHERE ort = 'Bonn';`",
"c) Die zweite Bedingung ist unvollständig. Auf beiden Seiten von AND muss ein vollständiger Vergleich stehen: `WHERE preis > 300 AND preis < 500`."
]
}
]
},
{
"id": "A6",
"nr": "6",
"tier": "standard",
"title": "Von der Frage zur Abfrage",
"x": "Die Geschäftsführung fragt: „Welche Software kostet mehr als 400 Euro?“ Schreiben Sie die Abfrage und notieren Sie das Ergebnis.",
"items": [
{
"id": "f1",
"type": "sql",
"q": "",
"solution": "SELECT bezeichnung, preis\nFROM artikel\nWHERE kategorie = 'Software' AND preis > 400;"
}
],
"solution": [
{
"t": "code",
"code": "SELECT bezeichnung, preis\nFROM artikel\nWHERE kategorie = 'Software' AND preis > 400;"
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
"Lagerverwaltung Basic",
"490"
],
[
"Rechnungsprogramm Pro",
"790"
]
]
}
]
},
{
"id": "A7",
"nr": "7",
"tier": "experte",
"title": "Klammern entscheiden",
"x": "Gesucht sind alle Artikel der Kategorien Hardware oder Dienstleistung, die weniger als 100 Euro kosten.",
"items": [
{
"id": "a",
"type": "sql",
"lbl": "a",
"q": "Schreiben Sie die Abfrage mit Klammern um den OR-Teil. Zeilen im Ergebnis:",
"boxes": 2,
"solution": "SELECT bezeichnung, kategorie, preis\nFROM artikel\nWHERE (kategorie = 'Hardware' OR kategorie = 'Dienstleistung') AND preis < 100;"
},
{
"id": "b",
"type": "sql",
"lbl": "b",
"q": "Lassen Sie die Klammern weg und führen Sie die Abfrage erneut aus. Zeilen im Ergebnis:",
"solution": "SELECT bezeichnung, kategorie, preis\nFROM artikel\nWHERE kategorie = 'Hardware' OR kategorie = 'Dienstleistung' AND preis < 100;"
},
{
"id": "c",
"type": "open",
"lbl": "c",
"q": "Erklären Sie den Unterschied."
}
],
"solution": [
{
"t": "p",
"x": "a) 2 Zeilen"
},
{
"t": "code",
"code": "SELECT bezeichnung, kategorie, preis\nFROM artikel\nWHERE (kategorie = 'Hardware' OR kategorie = 'Dienstleistung') AND preis < 100;"
},
{
"t": "p",
"x": "**Ergebnis (2 Zeilen):**"
},
{
"t": "table",
"head": [
"**bezeichnung**",
"**kategorie**",
"**preis**"
],
"rows": [
[
"Wartungsvertrag (1 Monat)",
"Dienstleistung",
"59"
],
[
"Kassenlade",
"Hardware",
"79.9"
]
]
},
{
"t": "p",
"x": "**b)** 5 Zeilen"
},
{
"t": "code",
"code": "SELECT bezeichnung, kategorie, preis\nFROM artikel\nWHERE kategorie = 'Hardware' OR kategorie = 'Dienstleistung' AND preis < 100;"
},
{
"t": "p",
"x": "**Ergebnis (5 Zeilen):**"
},
{
"t": "table",
"head": [
"**bezeichnung**",
"**kategorie**",
"**preis**"
],
"rows": [
[
"Wartungsvertrag (1 Monat)",
"Dienstleistung",
"59"
],
[
"Barcode-Scanner",
"Hardware",
"129.5"
],
[
"Etikettendrucker",
"Hardware",
"249"
],
[
"Bondrucker",
"Hardware",
"189"
],
[
"Kassenlade",
"Hardware",
"79.9"
]
]
},
{
"t": "p",
"x": "**c)** AND bindet stärker als OR, so wie in der Mathematik Punktrechnung vor Strichrechnung gilt. Ohne Klammern liest das Datenbanksystem: Hardware (egal zu welchem Preis) oder Dienstleistung unter 100 Euro. Deshalb erscheinen alle vier Hardware-Artikel. Die Klammern erzwingen, dass zuerst die Kategorie geprüft wird."
}
]
},
{
"id": "A8",
"nr": "8",
"tier": "experte",
"title": "Mit dem Datum vergleichen",
"x": "Welche Rechnungen wurden im Februar 2027 geschrieben? Tipp: Ein Datum lässt sich mit >= und <= vergleichen.",
"items": [
{
"id": "f1",
"type": "sql",
"q": "",
"solution": "SELECT rechnungsnr, datum\nFROM rechnung\nWHERE datum >= '2027-02-01' AND datum <= '2027-02-28';"
}
],
"solution": [
{
"t": "code",
"code": "SELECT rechnungsnr, datum\nFROM rechnung\nWHERE datum >= '2027-02-01' AND datum <= '2027-02-28';"
},
{
"t": "p",
"x": "**Ergebnis (3 Zeilen):**"
},
{
"t": "table",
"head": [
"**rechnungsnr**",
"**datum**"
],
"rows": [
[
"1004",
"2027-02-03"
],
[
"1005",
"2027-02-10"
],
[
"1006",
"2027-02-17"
]
]
},
{
"t": "p",
"x": "Erklärung: Weil das Datum in der Reihenfolge Jahr, Monat, Tag gespeichert ist, lässt es sich wie eine Zahl vergleichen."
}
]
}
],
"reflexion": {
"q": "Was ist bei einer Bedingung in SQL genauso wie bei einer Bedingung in Java? Was ist anders?",
"a": "Gleich: die Vergleichszeichen <, >, <= und >=, die Verknüpfung mit „und“ und „oder“ und die Klammern. Anders: In SQL prüft ein einfaches = auf Gleichheit, ungleich heißt <>, statt && und || schreibt man AND und OR, und Texte werden direkt mit = verglichen (kein equals)."
},
"bezug": "Bildungsplan 12.2 (Auswahlabfragen mit SELECT: Projektion, Selektion)",
"bild": {
"id": "IMG-12.2-M09-01",
"alt": "Über einer großen Tabelle arbeiten eine Schere und ein Sieb: Die Schere schneidet einzelne Spalten heraus (Projektion), das Sieb lässt nur bestimmte Zeilen durch (Selektion).",
"prompt": "Flache Vektor-Illustration im freundlichen Lehrbuchstil, Pastellfarben (Gelb #FFF1A8, Hellblau #CFE3FF, Mintgrün #D3F2D9, Rosa #FFD6E2) mit Akzenten in Dunkelblau #2B3A8F, klare dunkle Konturen, leicht verspielt, heller Hintergrund (#FBFAF6). Ort: das helle Büro der wheresoft GmbH, eines kleinen Softwarehauses. Personen jugendlich bis jung erwachsen, divers, freundlich. Motiv: Über einer großen Tabelle arbeiten eine Schere und ein Sieb: Die Schere schneidet einzelne Spalten heraus (Projektion), das Sieb lässt nur bestimmte Zeilen durch (Selektion). Kein Text, keine Buchstaben, keine Ziffern, keine Logos im Bild.",
"format": "16:9, mindestens 1600 × 900 Pixel"
},
"einstiegLsg": [
{
"t": "p",
"x": "**a)** INSERT fügt ein, UPDATE ändert, DELETE löscht. b) Sie legt fest, für welche Zeilen die Anweisung gilt. c) Texte in einfachen Anführungszeichen, Kommazahlen mit Punkt."
}
]
};
