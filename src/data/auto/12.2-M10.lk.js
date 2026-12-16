window.LEHRKRAFT = window.LEHRKRAFT || {};
window.LEHRKRAFT["12.2-M10"] = {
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
"x": "Jede der fünf Neuerungen an einer Abfrage am Beamer zeigen, jeweils erst ohne und dann mit dem Zusatz."
},
{
"l": "Arbeitsphase",
"m": 40,
"so": "Einzelarbeit / Partnerarbeit",
"x": "Aufgaben 1 bis 3 auf Papier, Aufgaben 4 und 6 am Rechner, Aufgabe 5 auf Papier."
},
{
"l": "Sicherung und Reflexion",
"m": 15,
"so": "Plenum",
"x": "Bezug zum Online-Shop (Filter und Sortierung)."
}
],
"qa": [],
"pool": [
{
"id": "12.2-M10-A1",
"afb": "I",
"p": 3,
"type": "open",
"q": "**Muster lesen**. Benutzen Sie das Datenblatt. Welche Firmen aus der Tabelle kunde passen zum Muster?\na) `firma LIKE 'B%'`\nb) `firma LIKE '%e'`\nc) `firma LIKE '%rad%'`",
"loesung": "a) Bäckerei Sonnenschein, Blumenhaus Tulpe, Buchhandlung Lesezeichen b) Blumenhaus Tulpe, Getränke Quelle, Stadtwerke Rheinaue (alle enden auf e) c) Zweirad Kettenblatt",
"eh": [
{
"p": 1,
"x": "a) Bäckerei Sonnenschein, Blumenhaus Tulpe, Buchhandlung Lesezeichen"
},
{
"p": 1,
"x": "b) Blumenhaus Tulpe, Getränke Quelle, Stadtwerke Rheinaue (alle enden auf"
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
"id": "12.2-M10-A2",
"afb": "I",
"p": 1,
"type": "open",
"q": "**Die Reihenfolge vorhersagen**. In welcher Reihenfolge erscheinen die Bezeichnungen?",
"loesung": "Kassenlade, Barcode-Scanner, Bondrucker, Etikettendrucker. Ohne Angabe wird aufsteigend sortiert, der billigste Artikel steht oben.",
"eh": [
{
"p": 1,
"x": "vollständig und fachlich richtig (siehe Lösung)"
}
],
"space": 70,
"auto": true,
"code": "SELECT bezeichnung\nFROM artikel\nWHERE kategorie = 'Hardware'\nORDER BY preis;",
"lines": false
},
{
"id": "12.2-M10-A3",
"afb": "I",
"p": 1,
"type": "open",
"q": "**Lückencode**. Gesucht sind Firma und Ort aller Kunden aus Dortmund, Bochum oder Essen, sortiert nach dem Ort. Ergänzen Sie die drei Lücken.\nIhre Lösung:",
"loesung": "Die Lücken der Reihe nach: IN, ORDER BY.",
"eh": [
{
"p": 1,
"x": "vollständig und fachlich richtig (siehe Lösung)"
}
],
"space": 70,
"auto": true,
"code": "SELECT firma, ort\nFROM kunde\nWHERE ort ____ ('Dortmund', 'Bochum', 'Essen')\n________ ____ ort;",
"lines": false
},
{
"id": "12.2-M10-A4",
"afb": "II",
"p": 12,
"type": "open",
"q": "**Abfragen schreiben**. Führen Sie das Startskript aus. Schreiben Sie die Abfragen und notieren Sie die Anzahl der Zeilen oder die erste Zeile des Ergebnisses.\na) Alle Rechnungen, die neueste zuerst. Erste Rechnungsnummer:\nb) Bezeichnung und Preis aller Artikel zwischen 50 und 150 Euro. Zeilen:\nc) Alle Kategorien der Artikel, jede nur einmal. Zeilen:\nd) Alle Artikel, deren Bezeichnung mit „Kasse“ beginnt. Zeilen:\ne) Firma und Ort aller Kunden, sortiert nach dem Ort. Erster Ort:",
"loesung": "a) Erste Rechnungsnummer: 1010 **Ergebnis (10 Zeilen), hier die ersten 3:** **b)** 3 Zeilen **Ergebnis (3 Zeilen):** **c)** 3 Zeilen **Ergebnis (3 Zeilen):** **d)** 2 Zeilen **Ergebnis (2 Zeilen):** **e)** Erster Ort: Bochum **Ergebnis (7 Zeilen), hier die ersten 3:**",
"eh": [
{
"p": 12,
"x": "vollständig und fachlich richtig (siehe Lösung); Teilpunkte nach Anteil"
}
],
"space": 190,
"auto": true,
"lcode": "SELECT * FROM rechnung ORDER BY datum DESC;"
},
{
"id": "12.2-M10-A5",
"afb": "II",
"p": 6,
"type": "open",
"q": "**Fehlersuche**. Jede Abfrage enthält einen Fehler. Berichtigen Sie.\na) `SELECT bezeichnung FROM artikel ORDER BY preis WHERE kategorie = 'Hardware';`\nb) `SELECT firma FROM kunde WHERE firma LIKE B%;`\nc) `SELECT bezeichnung FROM artikel WHERE preis BETWEEN 100, 300;`",
"loesung": "Siehe Lösung im Blatt.",
"eh": [
{
"p": 4,
"x": "a) vollständig und fachlich richtig (siehe Lösung)"
},
{
"p": 1,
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
"id": "12.2-M10-A6",
"afb": "II",
"p": 4,
"type": "open",
"q": "**Von der Frage zur Abfrage**. Die Geschäftsführung möchte eine Preisliste der Hardware: Bezeichnung und Preis, der teuerste Artikel zuerst.",
"loesung": "**Ergebnis (4 Zeilen):**",
"eh": [
{
"p": 4,
"x": "vollständig und fachlich richtig (siehe Lösung)"
}
],
"space": 70,
"auto": true,
"lcode": "SELECT bezeichnung, preis\nFROM artikel\nWHERE kategorie = 'Hardware'\nORDER BY preis DESC;"
},
{
"id": "12.2-M10-A7",
"afb": "III",
"p": 2,
"type": "open",
"q": "**Zwei Sortiermerkmale**. Sortieren Sie alle Artikel zuerst nach der Kategorie und innerhalb der Kategorie nach dem Preis absteigend. Tipp: Hinter ORDER BY dürfen mehrere Spalten stehen, getrennt durch Kommas. Erste Zeile des Ergebnisses:",
"loesung": "Erste Zeile: Dienstleistung, Schulung (1 Tag), 680. **Ergebnis (9 Zeilen), hier die ersten 4:** Erklärung: Zuerst wird nach der Kategorie sortiert (alphabetisch). Nur innerhalb derselben Kategorie entscheidet der Preis.",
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
"lcode": "SELECT kategorie, bezeichnung, preis\nFROM artikel\nORDER BY kategorie, preis DESC;"
},
{
"id": "12.2-M10-A8",
"afb": "III",
"p": 4,
"type": "open",
"q": "**Das Gegenteil suchen**. Mit `NOT` wird eine Bedingung umgekehrt. Schreiben Sie eine Abfrage, die alle Kunden zeigt, die nicht aus Köln oder Bonn kommen. Zeilen:",
"loesung": "4 Zeilen **Ergebnis (4 Zeilen):**",
"eh": [
{
"p": 4,
"x": "vollständig und fachlich richtig (siehe Lösung)"
}
],
"space": 70,
"auto": true,
"lcode": "SELECT firma, ort\nFROM kunde\nWHERE ort NOT IN ('Köln', 'Bonn');"
}
],
"ziel": "Die Lernenden sortieren Ergebnisse mit ORDER BY, blenden doppelte Zeilen mit DISTINCT aus und suchen mit LIKE, BETWEEN und IN.",
"kopien": "Blatt M10 für alle. Datenblatt liegt vor.",
"stolpersteine": "ORDER BY vor WHERE. Muster ohne Anführungszeichen. Komma statt AND bei BETWEEN.",
"hinweise": [
"**Einsatz als Vertiefung:** Das Blatt eignet sich für die Doppelstunde der Klausurrückgabe 1 (zusammen mit Blatt R) oder für eine Pufferstunde. ORDER BY wird auf den folgenden Kernblättern nur in Experten-Aufgaben vorausgesetzt.",
"**Hinweis zu SQLite:** SQLite sortiert Umlaute hinter dem z: „Bäckerei“ steht nach „Buchhandlung“. Auf dem Blatt wird deshalb nicht nach der Firma sortiert. LIKE unterscheidet in SQLite bei den Buchstaben a bis z nicht zwischen Groß- und Kleinschreibung."
]
};
