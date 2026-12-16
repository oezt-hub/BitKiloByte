window.LEHRKRAFT = window.LEHRKRAFT || {};
window.LEHRKRAFT["12.2-M11"] = {
"auto": true,
"ablauf": [
{
"l": "Wiederholungseinstieg",
"m": 10,
"so": "Einzelarbeit / Partnerarbeit",
"x": "Startskript ausführen lassen. Brücke zur Tabellenkalkulation aus 11.1 (SUMME, MITTELWERT, ANZAHL)."
},
{
"l": "Information",
"m": 25,
"so": "Plenum",
"x": "Erst die neun Preise an der Tafel sammeln und von Hand den kleinsten und größten Wert suchen lassen. Dann die Abfragen am Beamer. Die Reihenfolge „erst auswählen, dann zusammenfassen“ am Datenblatt mit einem Lineal zeigen (Zeilen abdecken, die nicht zur Bedingung passen)."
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
"x": "Ergebnisse aus Aufgabe 4 vergleichen. Reflexionsfrage als Überleitung zu GROUP BY und JOIN."
}
],
"qa": [],
"pool": [
{
"id": "12.2-M11-A1",
"afb": "I",
"p": 5,
"type": "open",
"q": "**Die passende Funktion**. Schreiben Sie COUNT, SUM, AVG, MIN oder MAX dahinter.\na) Wie viele Artikel führt die wheresoft GmbH?\nb) Was kostet der billigste Artikel?\nc) Wie viele Stück wurden insgesamt verkauft?\nd) Was kostet ein Artikel im Durchschnitt?\ne) Was kostet der teuerste Hardware-Artikel?",
"loesung": "a) COUNT b) MIN c) SUM d) AVG e) MAX",
"eh": [
{
"p": 1,
"x": "a) COUNT"
},
{
"p": 1,
"x": "b) MIN"
},
{
"p": 1,
"x": "c) SUM"
},
{
"p": 1,
"x": "d) AVG"
},
{
"p": 1,
"x": "e) MAX"
}
],
"space": 190,
"auto": true
},
{
"id": "12.2-M11-A2",
"afb": "I",
"p": 4,
"type": "open",
"q": "**Das Ergebnis vorhersagen**. Benutzen Sie das Datenblatt.\na) `SELECT COUNT(*) FROM artikel WHERE kategorie = 'Hardware';`\nb) `SELECT MAX(preis) FROM artikel WHERE kategorie = 'Hardware';`\nc) `SELECT MIN(preis) FROM artikel;`\nd) `SELECT COUNT(*) FROM rechnung WHERE kundennr = 102;`",
"loesung": "a) 4 b) 249 c) 59 d) 2",
"eh": [
{
"p": 1,
"x": "a) 4"
},
{
"p": 1,
"x": "b) 249"
},
{
"p": 1,
"x": "c) 59"
},
{
"p": 1,
"x": "d) 2"
}
],
"space": 160,
"auto": true
},
{
"id": "12.2-M11-A3",
"afb": "I",
"p": 2,
"type": "open",
"q": "**Lückencode**. Gesucht ist die Anzahl der Kunden aus Köln. Die Ergebnisspalte soll koelner_kunden heißen. Ergänzen Sie die vier Lücken.",
"loesung": "Die Lücken der Reihe nach: COUNT, AS, kunde, 'Köln'.",
"eh": [
{
"p": 2,
"x": "vollständig und fachlich richtig (siehe Lösung)"
}
],
"space": 70,
"auto": true,
"code": "SELECT _____(*) _____ koelner_kunden\nFROM _____\nWHERE ort = _____;",
"lines": false
},
{
"id": "12.2-M11-A4",
"afb": "II",
"p": 12,
"type": "open",
"q": "**Kennzahlen berechnen**. Führen Sie das Startskript aus. Schreiben Sie die Abfragen und notieren Sie das Ergebnis.\na) Anzahl aller Artikel:\nb) Höchster Preis aller Artikel:\nc) Durchschnittspreis der Software, auf zwei Stellen gerundet:\nd) Anzahl der Rechnungen des Kunden 101:\ne) Gesamtmenge, die vom Artikel 4 (Schulung) verkauft wurde:",
"loesung": "a) 9 **Ergebnis (1 Zeile):** **b)** 790 **Ergebnis (1 Zeile):** **c)** 543.33 **Ergebnis (1 Zeile):** **d)** 3 **Ergebnis (1 Zeile):** **e)** 7 **Ergebnis (1 Zeile):**",
"eh": [
{
"p": 12,
"x": "vollständig und fachlich richtig (siehe Lösung); Teilpunkte nach Anteil"
}
],
"space": 190,
"auto": true,
"lcode": "SELECT COUNT(*) AS anzahl FROM artikel;"
},
{
"id": "12.2-M11-A5",
"afb": "II",
"p": 9,
"type": "open",
"q": "**Fehlersuche**. Jede Abfrage enthält einen Fehler. Berichtigen Sie.\na) `SELECT COUNT FROM kunde;`\nb) `SELECT AVG(preis) FROM artikel WHERE kategorie = Hardware;`\nc) `SELECT MAX(preis FROM artikel;`",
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
"p": 4,
"x": "c) vollständig und fachlich richtig (siehe Lösung)"
}
],
"space": 130,
"auto": true
},
{
"id": "12.2-M11-A6",
"afb": "II",
"p": 8,
"type": "open",
"q": "**Zwei Fragen der Geschäftsführung**. \na) Wie viele Rechnungen wurden im März 2027 geschrieben? Ergebnis:\nb) Wie viele Artikel kosten mehr als der Durchschnittspreis aller Artikel? Lösen Sie in zwei Schritten: erst den Durchschnitt berechnen, dann zählen. Ergebnis:",
"loesung": "a) 4 **Ergebnis (1 Zeile):** **b)** 4. Schritt 1 liefert den Durchschnitt 335.16 (siehe Informationsteil). Schritt 2 zählt die teureren Artikel: **Ergebnis (1 Zeile):**",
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
"lcode": "SELECT COUNT(*) AS anzahl\nFROM rechnung\nWHERE datum >= '2027-03-01' AND datum <= '2027-03-31';"
},
{
"id": "12.2-M11-A7",
"afb": "III",
"p": 8,
"type": "open",
"q": "**Verkaufszahlen**. \na) Wie viele Stück wurden insgesamt verkauft (über alle Rechnungen und Artikel)? Ergebnis:\nb) Wie viele verschiedene Artikel wurden mindestens einmal verkauft? Tipp: `COUNT(DISTINCT spalte)` zählt jeden Wert nur einmal. Ergebnis:",
"loesung": "a) 79 **Ergebnis (1 Zeile):** **b)** 7 **Ergebnis (1 Zeile):** Erklärung: Von neun Artikeln wurden sieben mindestens einmal verkauft. Die Artikel 2 und 9 stehen auf keiner Rechnung.",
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
"lcode": "SELECT SUM(menge) AS verkaufte_stueck FROM rechnungsposition;"
},
{
"id": "12.2-M11-A8",
"afb": "III",
"p": 4,
"type": "open",
"q": "**Rechnen im Ergebnis**. Hinter SELECT darf gerechnet werden. Berechnen Sie den Bruttopreis des teuersten Artikels (Preis mal 1.19), gerundet auf zwei Stellen. Ergebnis:",
"loesung": "940.1 **Ergebnis (1 Zeile):**",
"eh": [
{
"p": 4,
"x": "vollständig und fachlich richtig (siehe Lösung)"
}
],
"space": 70,
"auto": true,
"lcode": "SELECT ROUND(MAX(preis) * 1.19, 2) AS bruttopreis FROM artikel;"
}
],
"ziel": "Die Lernenden berechnen Kennzahlen mit COUNT, SUM, AVG, MIN und MAX, auch in Verbindung mit WHERE.",
"kopien": "Blatt M11 für alle. Datenblatt liegt vor.",
"stolpersteine": "`COUNT` ohne Klammern. Der Durchschnitt mit vielen Nachkommastellen (ROUND zeigen). Die Erwartung, MAX liefere die ganze Zeile.",
"hinweise": [
"**Hinweis zu den Dialekten:** `SELECT bezeichnung, MAX(preis) FROM artikel;` ist in Standard-SQL und in MySQL (Standardeinstellung) ein Fehler. SQLite führt die Abfrage trotzdem aus. Die Lernenden sollen sich darauf nicht verlassen."
]
};
