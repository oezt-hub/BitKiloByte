window.CONTENT = window.CONTENT || {};
window.CONTENT["12.2-M10"] = {
"auto": true,
"situation": "Die Geschäftsführung ist begeistert und will mehr: die Artikel nach Preis sortiert, alle Kunden, deren Name mit B beginnt, alle Artikel in einer bestimmten Preisspanne. Für solche Wünsche hat SQL fünf nützliche Zusätze.",
"ziel": "Am Ende der Stunde können Sie Ergebnisse sortieren, doppelte Zeilen ausblenden und mit Mustern, Bereichen und Listen suchen.",
"einstieg": [
{
"id": "a",
"type": "field",
"lbl": "a",
"q": "Was bedeuten Projektion und Selektion?",
"accept": [
"Projektion"
]
},
{
"id": "b",
"type": "open",
"lbl": "b",
"q": "Schreiben Sie eine Abfrage, die alle Artikel der Kategorie Software zeigt."
},
{
"id": "c",
"type": "open",
"lbl": "c",
"q": "Was ist der Unterschied zwischen AND und OR?"
}
],
"info": [
{
"title": "Sortieren mit ORDER BY",
"blocks": [
{
"t": "code",
"code": "SELECT bezeichnung, preis\nFROM artikel\nORDER BY preis DESC;"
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
"Rechnungsprogramm Pro",
"790"
],
[
"Schulung (1 Tag)",
"680"
],
[
"Lagerverwaltung Basic",
"490"
],
[
"Kassensystem Start",
"350"
]
]
},
{
"t": "p",
"x": "`ORDER BY` steht am Ende der Abfrage. `DESC` sortiert absteigend (das Größte zuerst). `ASC` sortiert aufsteigend. Ohne Angabe wird aufsteigend sortiert."
}
]
},
{
"title": "Doppelte Zeilen ausblenden mit DISTINCT",
"blocks": [
{
"t": "code",
"code": "SELECT DISTINCT ort\nFROM kunde;"
},
{
"t": "p",
"x": "**Ergebnis (6 Zeilen):**"
},
{
"t": "table",
"head": [
"**ort**"
],
"rows": [
[
"Köln"
],
[
"Dortmund"
],
[
"Bonn"
],
[
"Essen"
],
[
"Düsseldorf"
],
[
"Bochum"
]
]
},
{
"t": "p",
"x": "Ohne DISTINCT erschiene Köln zweimal, weil zwei Kunden in Köln sitzen."
}
]
},
{
"title": "Mit Mustern suchen: LIKE",
"blocks": [
{
"t": "code",
"code": "SELECT firma\nFROM kunde\nWHERE firma LIKE 'B%';"
},
{
"t": "p",
"x": "**Ergebnis (3 Zeilen):**"
},
{
"t": "table",
"head": [
"**firma**"
],
"rows": [
[
"Bäckerei Sonnenschein"
],
[
"Blumenhaus Tulpe"
],
[
"Buchhandlung Lesezeichen"
]
]
},
{
"t": "p",
"x": "Das Prozentzeichen ist ein Platzhalter für beliebig viele Zeichen. 'B%' bedeutet: beginnt mit B. '%haus%' bedeutet: enthält irgendwo „haus“."
}
]
},
{
"title": "Bereiche und Listen: BETWEEN und IN",
"blocks": [
{
"t": "code",
"code": "SELECT bezeichnung, preis\nFROM artikel\nWHERE preis BETWEEN 100 AND 300;"
},
{
"t": "p",
"x": "**Ergebnis (3 Zeilen):**"
},
{
"t": "table",
"head": [
"**bezeichnung**",
"**preis**"
],
"rows": [
[
"Barcode-Scanner",
"129.5"
],
[
"Etikettendrucker",
"249"
],
[
"Bondrucker",
"189"
]
]
},
{
"t": "code",
"code": "SELECT firma, ort\nFROM kunde\nWHERE ort IN ('Köln', 'Bonn');"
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
},
{
"t": "p",
"x": "`BETWEEN 100 AND 300` bedeutet dasselbe wie `preis >= 100 AND preis <= 300`. Die Grenzen gehören dazu. `IN (…)` bedeutet dasselbe wie mehrere Bedingungen mit OR."
},
{
"t": "box",
"kind": "merke",
"x": "Reihenfolge der Teile: `SELECT … FROM … WHERE … ORDER BY …;` Diese Reihenfolge ist fest."
}
]
}
],
"aufgaben": [
{
"id": "A1",
"nr": "1",
"tier": "basis",
"title": "Muster lesen",
"x": "Benutzen Sie das Datenblatt. Welche Firmen aus der Tabelle kunde passen zum Muster?",
"items": [
{
"id": "a",
"type": "open",
"lbl": "a",
"q": "`firma LIKE 'B%'`",
"sol": "Bäckerei Sonnenschein, Blumenhaus Tulpe, Buchhandlung Lesezeichen"
},
{
"id": "b",
"type": "open",
"lbl": "b",
"q": "`firma LIKE '%e'`",
"sol": "Blumenhaus Tulpe, Getränke Quelle, Stadtwerke Rheinaue (alle enden auf"
},
{
"id": "c",
"type": "open",
"lbl": "c",
"q": "`firma LIKE '%rad%'`"
}
],
"solution": [
{
"t": "p",
"x": "a) Bäckerei Sonnenschein, Blumenhaus Tulpe, Buchhandlung Lesezeichen b) Blumenhaus Tulpe, Getränke Quelle, Stadtwerke Rheinaue (alle enden auf e) c) Zweirad Kettenblatt"
}
]
},
{
"id": "A2",
"nr": "2",
"tier": "basis",
"title": "Die Reihenfolge vorhersagen",
"x": "In welcher Reihenfolge erscheinen die Bezeichnungen?",
"items": [
{
"id": "s1",
"type": "show",
"blocks": [
{
"t": "code",
"code": "SELECT bezeichnung\nFROM artikel\nWHERE kategorie = 'Hardware'\nORDER BY preis;"
}
]
},
{
"id": "f2",
"type": "open",
"q": ""
}
],
"solution": [
{
"t": "p",
"x": "Kassenlade, Barcode-Scanner, Bondrucker, Etikettendrucker. Ohne Angabe wird aufsteigend sortiert, der billigste Artikel steht oben."
}
]
},
{
"id": "A3",
"nr": "3",
"tier": "basis",
"title": "Lückencode",
"x": "Gesucht sind Firma und Ort aller Kunden aus Dortmund, Bochum oder Essen, sortiert nach dem Ort. Ergänzen Sie die drei Lücken.",
"items": [
{
"id": "s1",
"type": "show",
"blocks": [
{
"t": "code",
"code": "SELECT firma, ort\nFROM kunde\nWHERE ort ____ ('Dortmund', 'Bochum', 'Essen')\n________ ____ ort;"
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
"x": "Die Lücken der Reihe nach: IN, ORDER BY."
}
]
},
{
"id": "A4",
"nr": "4",
"tier": "standard",
"title": "Abfragen schreiben",
"x": "Führen Sie das Startskript aus. Schreiben Sie die Abfragen und notieren Sie die Anzahl der Zeilen oder die erste Zeile des Ergebnisses.",
"items": [
{
"id": "a",
"type": "sql",
"lbl": "a",
"q": "Alle Rechnungen, die neueste zuerst. Erste Rechnungsnummer:",
"boxes": 2,
"solution": "SELECT * FROM rechnung ORDER BY datum DESC;"
},
{
"id": "b",
"type": "sql",
"lbl": "b",
"q": "Bezeichnung und Preis aller Artikel zwischen 50 und 150 Euro. Zeilen:",
"boxes": 2,
"solution": "SELECT bezeichnung, preis FROM artikel WHERE preis BETWEEN 50 AND 150;"
},
{
"id": "c",
"type": "sql",
"lbl": "c",
"q": "Alle Kategorien der Artikel, jede nur einmal. Zeilen:",
"boxes": 2,
"solution": "SELECT DISTINCT kategorie FROM artikel;"
},
{
"id": "d",
"type": "sql",
"lbl": "d",
"q": "Alle Artikel, deren Bezeichnung mit „Kasse“ beginnt. Zeilen:",
"boxes": 2,
"solution": "SELECT bezeichnung FROM artikel WHERE bezeichnung LIKE 'Kasse%';"
},
{
"id": "e",
"type": "sql",
"lbl": "e",
"q": "Firma und Ort aller Kunden, sortiert nach dem Ort. Erster Ort:",
"boxes": 2,
"solution": "SELECT firma, ort FROM kunde ORDER BY ort;"
}
],
"solution": [
{
"t": "p",
"x": "a) Erste Rechnungsnummer: 1010"
},
{
"t": "code",
"code": "SELECT * FROM rechnung ORDER BY datum DESC;"
},
{
"t": "p",
"x": "**Ergebnis (10 Zeilen), hier die ersten 3:**"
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
"1010",
"2027-03-18",
"offen",
"105"
],
[
"1009",
"2027-03-16",
"offen",
"103"
],
[
"1008",
"2027-03-09",
"offen",
"102"
]
]
},
{
"t": "p",
"x": "**b)** 3 Zeilen"
},
{
"t": "code",
"code": "SELECT bezeichnung, preis FROM artikel WHERE preis BETWEEN 50 AND 150;"
},
{
"t": "p",
"x": "**Ergebnis (3 Zeilen):**"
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
"Kassenlade",
"79.9"
]
]
},
{
"t": "p",
"x": "**c)** 3 Zeilen"
},
{
"t": "code",
"code": "SELECT DISTINCT kategorie FROM artikel;"
},
{
"t": "p",
"x": "**Ergebnis (3 Zeilen):**"
},
{
"t": "table",
"head": [
"**kategorie**"
],
"rows": [
[
"Software"
],
[
"Dienstleistung"
],
[
"Hardware"
]
]
},
{
"t": "p",
"x": "**d)** 2 Zeilen"
},
{
"t": "code",
"code": "SELECT bezeichnung FROM artikel WHERE bezeichnung LIKE 'Kasse%';"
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
"Kassensystem Start"
],
[
"Kassenlade"
]
]
},
{
"t": "p",
"x": "**e)** Erster Ort: Bochum"
},
{
"t": "code",
"code": "SELECT firma, ort FROM kunde ORDER BY ort;"
},
{
"t": "p",
"x": "**Ergebnis (7 Zeilen), hier die ersten 3:**"
},
{
"t": "table",
"head": [
"**firma**",
"**ort**"
],
"rows": [
[
"Fitnessstudio Kraftwerk",
"Bochum"
],
[
"Blumenhaus Tulpe",
"Bonn"
],
[
"Zweirad Kettenblatt",
"Dortmund"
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
"type": "sql",
"lbl": "a",
"q": "`SELECT bezeichnung FROM artikel ORDER BY preis WHERE kategorie = 'Hardware';`",
"solution": "SELECT bezeichnung FROM artikel WHERE kategorie = 'Hardware' ORDER BY preis;",
"starter": "SELECT bezeichnung FROM artikel ORDER BY preis WHERE kategorie = 'Hardware';"
},
{
"id": "b",
"type": "open",
"lbl": "b",
"q": "`SELECT firma FROM kunde WHERE firma LIKE B%;`"
},
{
"id": "c",
"type": "open",
"lbl": "c",
"q": "`SELECT bezeichnung FROM artikel WHERE preis BETWEEN 100, 300;`"
}
],
"solution": [
{
"t": "ul",
"items": [
"a) ORDER BY steht immer am Ende: `SELECT bezeichnung FROM artikel WHERE kategorie = 'Hardware' ORDER BY preis;`",
"b) Das Muster ist ein Text und braucht Anführungszeichen: `WHERE firma LIKE 'B%'`",
"c) Zwischen den Grenzen steht AND, kein Komma: `WHERE preis BETWEEN 100 AND 300`"
]
}
]
},
{
"id": "A6",
"nr": "6",
"tier": "standard",
"title": "Von der Frage zur Abfrage",
"x": "Die Geschäftsführung möchte eine Preisliste der Hardware: Bezeichnung und Preis, der teuerste Artikel zuerst.",
"items": [
{
"id": "f1",
"type": "sql",
"q": "",
"solution": "SELECT bezeichnung, preis\nFROM artikel\nWHERE kategorie = 'Hardware'\nORDER BY preis DESC;"
}
],
"solution": [
{
"t": "code",
"code": "SELECT bezeichnung, preis\nFROM artikel\nWHERE kategorie = 'Hardware'\nORDER BY preis DESC;"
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
"Etikettendrucker",
"249"
],
[
"Bondrucker",
"189"
],
[
"Barcode-Scanner",
"129.5"
],
[
"Kassenlade",
"79.9"
]
]
}
]
},
{
"id": "A7",
"nr": "7",
"tier": "experte",
"title": "Zwei Sortiermerkmale",
"x": "Sortieren Sie alle Artikel zuerst nach der Kategorie und innerhalb der Kategorie nach dem Preis absteigend. Tipp: Hinter ORDER BY dürfen mehrere Spalten stehen, getrennt durch Kommas.",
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
"x": "Erste Zeile des Ergebnisses:"
}
]
},
{
"id": "f3",
"type": "open",
"q": ""
}
],
"solution": [
{
"t": "p",
"x": "Erste Zeile: Dienstleistung, Schulung (1 Tag), 680."
},
{
"t": "code",
"code": "SELECT kategorie, bezeichnung, preis\nFROM artikel\nORDER BY kategorie, preis DESC;"
},
{
"t": "p",
"x": "**Ergebnis (9 Zeilen), hier die ersten 4:**"
},
{
"t": "table",
"head": [
"**kategorie**",
"**bezeichnung**",
"**preis**"
],
"rows": [
[
"Dienstleistung",
"Schulung (1 Tag)",
"680"
],
[
"Dienstleistung",
"Wartungsvertrag (1 Monat)",
"59"
],
[
"Hardware",
"Etikettendrucker",
"249"
],
[
"Hardware",
"Bondrucker",
"189"
]
]
},
{
"t": "p",
"x": "Erklärung: Zuerst wird nach der Kategorie sortiert (alphabetisch). Nur innerhalb derselben Kategorie entscheidet der Preis."
}
]
},
{
"id": "A8",
"nr": "8",
"tier": "experte",
"title": "Das Gegenteil suchen",
"x": "Mit `NOT` wird eine Bedingung umgekehrt. Schreiben Sie eine Abfrage, die alle Kunden zeigt, die nicht aus Köln oder Bonn kommen. Zeilen:",
"items": [
{
"id": "f1",
"type": "sql",
"q": "",
"boxes": 2,
"solution": "SELECT firma, ort\nFROM kunde\nWHERE ort NOT IN ('Köln', 'Bonn');"
}
],
"solution": [
{
"t": "p",
"x": "4 Zeilen"
},
{
"t": "code",
"code": "SELECT firma, ort\nFROM kunde\nWHERE ort NOT IN ('Köln', 'Bonn');"
},
{
"t": "p",
"x": "**Ergebnis (4 Zeilen):**"
},
{
"t": "table",
"head": [
"**firma**",
"**ort**"
],
"rows": [
[
"Zweirad Kettenblatt",
"Dortmund"
],
[
"Getränke Quelle",
"Essen"
],
[
"Buchhandlung Lesezeichen",
"Düsseldorf"
],
[
"Fitnessstudio Kraftwerk",
"Bochum"
]
]
}
]
}
],
"reflexion": {
"q": "Welche der fünf Neuerungen (ORDER BY, DISTINCT, LIKE, BETWEEN, IN) würden Sie in einem Online-Shop wiederfinden? Nennen Sie zwei Beispiele.",
"a": "Individuelle Lösung. Beispiele: Die Sortierung „Preis aufsteigend“ ist ein ORDER BY. Der Filter „Preis von 50 bis 150 Euro“ ist ein BETWEEN. Das Suchfeld arbeitet wie LIKE. Die Auswahl mehrerer Marken per Häkchen ist ein IN."
},
"bezug": "Bildungsplan 12.2 (Auswahlabfragen mit SELECT: Selektion) – Vertiefung mit ORDER BY, DISTINCT, LIKE, BETWEEN, IN",
"bild": {
"id": "IMG-12.2-M10-01",
"alt": "Eine Sortiermaschine ordnet Kärtchen der Größe nach.",
"prompt": "Flache Vektor-Illustration im freundlichen Lehrbuchstil, Pastellfarben (Gelb #FFF1A8, Hellblau #CFE3FF, Mintgrün #D3F2D9, Rosa #FFD6E2) mit Akzenten in Dunkelblau #2B3A8F, klare dunkle Konturen, leicht verspielt, heller Hintergrund (#FBFAF6). Ort: das helle Büro der wheresoft GmbH, eines kleinen Softwarehauses. Personen jugendlich bis jung erwachsen, divers, freundlich. Motiv: Eine Sortiermaschine ordnet Kärtchen der Größe nach. Daneben sucht eine Lupe Kärtchen mit einer bestimmten Form heraus. Kein Text, keine Buchstaben, keine Ziffern, keine Logos im Bild.",
"format": "16:9, mindestens 1600 × 900 Pixel"
},
"einstiegLsg": [
{
"t": "p",
"x": "**a)** Projektion: Spalten auswählen. Selektion: Zeilen auswählen. b) `SELECT * FROM artikel WHERE kategorie = 'Software';` c) Bei AND müssen beide Bedingungen wahr sein, bei OR reicht eine."
}
]
};
