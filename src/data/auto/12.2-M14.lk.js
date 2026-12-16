window.LEHRKRAFT = window.LEHRKRAFT || {};
window.LEHRKRAFT["12.2-M14"] = {
"auto": true,
"ablauf": [
{
"l": "Wiederholungseinstieg",
"m": 10,
"so": "Einzelarbeit / Partnerarbeit",
"x": "Startskript ausführen lassen. Frage c) liefert das Problem: 7 Kunden, aber nur 5 tauchen im INNER JOIN auf."
},
{
"l": "Information",
"m": 30,
"so": "Plenum",
"x": "Dieselbe Abfrage zweimal am Beamer, einmal mit INNER JOIN (10 Zeilen), einmal mit LEFT JOIN (12 Zeilen). Die beiden zusätzlichen Zeilen suchen lassen. Dann IS NULL und das Zählen."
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
"x": "Aufgabe 5 besprechen. Rückblick auf das Halbjahr: von der Liste über das ER-Modell bis zur Auswertung."
}
],
"qa": [],
"pool": [
{
"id": "12.2-M14-A1",
"afb": "I",
"p": 4,
"type": "open",
"q": "**INNER JOIN oder LEFT JOIN?**. Schreiben Sie den passenden JOIN dahinter.\na) Eine Liste aller Rechnungen mit dem Namen der Firma.\nb) Eine Liste aller Kunden mit ihren Rechnungen. Auch Kunden ohne Rechnung sollen erscheinen.\nc) Alle Kunden, die noch nie eine Rechnung bekommen haben.\nd) Alle Artikel mit ihrer verkauften Menge, auch die Artikel, die nie verkauft wurden.",
"loesung": "a) INNER JOIN b) LEFT JOIN c) LEFT JOIN mit der Bedingung IS NULL d) LEFT JOIN",
"eh": [
{
"p": 1,
"x": "a) INNER JOIN"
},
{
"p": 1,
"x": "b) LEFT JOIN"
},
{
"p": 1,
"x": "c) LEFT JOIN mit der Bedingung IS NULL"
},
{
"p": 1,
"x": "d) LEFT JOIN"
}
],
"space": 160,
"auto": true
},
{
"id": "12.2-M14-A2",
"afb": "I",
"p": 3,
"type": "open",
"q": "**Zeilen zählen**. Die wheresoft GmbH hat 7 Kunden und 10 Rechnungen. Zwei Kunden haben keine Rechnung. Wie viele Zeilen liefert die Abfrage?\na) kunde INNER JOIN rechnung:\nb) kunde LEFT JOIN rechnung:\nc) kunde LEFT JOIN rechnung mit `WHERE rechnung.rechnungsnr IS NULL`:",
"loesung": "a) 10 (jede Rechnung findet ihren Kunden) b) 12 (10 Paare und 2 Kunden ohne Rechnung) c) 2",
"eh": [
{
"p": 1,
"x": "a) 10 (jede Rechnung findet ihren Kunden)"
},
{
"p": 1,
"x": "b) 12 (10 Paare und 2 Kunden ohne Rechnung)"
},
{
"p": 1,
"x": "c) 2"
}
],
"space": 130,
"auto": true
},
{
"id": "12.2-M14-A3",
"afb": "I",
"p": 1,
"type": "open",
"q": "**Lückencode**. Gesucht sind die Artikel, die noch nie verkauft wurden. Ergänzen Sie die vier Lücken.\nIhre Lösung:",
"loesung": "Die Lücken der Reihe nach: LEFT, artikelnr, IS NULL.",
"eh": [
{
"p": 1,
"x": "vollständig und fachlich richtig (siehe Lösung)"
}
],
"space": 70,
"auto": true,
"code": "SELECT artikel.bezeichnung\nFROM artikel\n________ JOIN rechnungsposition\n        ON artikel.artikelnr = rechnungsposition.________________\nWHERE rechnungsposition.rechnungsnr ____ ________;",
"lines": false
},
{
"id": "12.2-M14-A4",
"afb": "II",
"p": 9,
"type": "open",
"q": "**Abfragen schreiben**. Führen Sie das Startskript aus. Schreiben Sie die Abfragen und notieren Sie die Ergebnisse.\na) Führen Sie die Abfrage aus Aufgabe 3 aus. Welche Artikel wurden noch nie verkauft?\nb) Zeigen Sie für jeden Kunden die Kundennummer, die Firma und die Anzahl seiner Rechnungen, auch wenn es 0 sind. Zeilen:\nc) Zeigen Sie für jeden Artikel die Bezeichnung und die verkaufte Gesamtmenge, auch für Artikel, die nie verkauft wurden. Was steht bei der Kassenlade?",
"loesung": "a) Rechnungsprogramm Pro und Kassenlade. **Ergebnis (2 Zeilen):** **b)** 7 Zeilen. Die Abfrage steht im Informationsteil, Abschnitt 4. c) Bei der Kassenlade steht NULL (je nach Werkzeug ein leeres Feld). **Ergebnis (9 Zeilen):** Erklärung: Zur Kassenlade gibt es keine Position. Eine Summe über „nichts“ ist in SQL NULL und nicht 0.",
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
"lcode": "SELECT artikel.bezeichnung\nFROM artikel\nLEFT JOIN rechnungsposition ON artikel.artikelnr = rechnungsposition.artikelnr\nWHERE rechnungsposition.rechnungsnr IS NULL;"
},
{
"id": "12.2-M14-A5",
"afb": "II",
"p": 3,
"type": "open",
"q": "**Denkfehler finden**. Alle drei Abfragen laufen ohne Fehlermeldung. Trotzdem liefern sie nicht das Gewünschte. Erklären Sie warum.\na) Gesucht: Kunden ohne Rechnung. `… FROM kunde LEFT JOIN rechnung ON kunde.kundennr = rechnung.kundennr WHERE rechnung.rechnungsnr = NULL;`\nb) Gesucht: alle Kunden, auch die ohne Rechnung. `… FROM rechnung LEFT JOIN kunde ON rechnung.kundennr = kunde.kundennr;`\nc) Gesucht: Anzahl der Rechnungen je Kunde, auch 0. `SELECT kunde.firma, COUNT(*) … FROM kunde LEFT JOIN rechnung … GROUP BY kunde.firma;`",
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
"p": 1,
"x": "c) vollständig und fachlich richtig (siehe Lösung)"
}
],
"space": 130,
"auto": true
},
{
"id": "12.2-M14-A6",
"afb": "II",
"p": 4,
"type": "open",
"q": "**Die Werbeaktion**. Der Vertrieb braucht für die Werbepost die Firma, die Postleitzahl und den Ort aller Kunden ohne Rechnung. Schreiben Sie die Abfrage und notieren Sie das Ergebnis.",
"loesung": "**Ergebnis (2 Zeilen):**",
"eh": [
{
"p": 4,
"x": "vollständig und fachlich richtig (siehe Lösung)"
}
],
"space": 70,
"auto": true,
"lcode": "SELECT kunde.firma, kunde.plz, kunde.ort\nFROM kunde\nLEFT JOIN rechnung ON kunde.kundennr = rechnung.kundennr\nWHERE rechnung.rechnungsnr IS NULL;"
},
{
"id": "12.2-M14-A7",
"afb": "III",
"p": 4,
"type": "open",
"q": "**Der Ladenhüter-Bericht**. Zeigen Sie für alle Artikel der Kategorie Hardware die Bezeichnung und die verkaufte Gesamtmenge. Auch Artikel ohne Verkauf sollen erscheinen.",
"loesung": "**Ergebnis (4 Zeilen):** Erklärung: Die Bedingung bezieht sich auf die linke Tabelle artikel. Deshalb bleibt die Kassenlade im Ergebnis, obwohl sie nie verkauft wurde.",
"eh": [
{
"p": 4,
"x": "vollständig und fachlich richtig (siehe Lösung)"
}
],
"space": 70,
"auto": true,
"lcode": "SELECT artikel.bezeichnung, SUM(rechnungsposition.menge) AS gesamtmenge\nFROM artikel\nLEFT JOIN rechnungsposition ON artikel.artikelnr = rechnungsposition.artikelnr\nWHERE artikel.kategorie = 'Hardware'\nGROUP BY artikel.artikelnr, artikel.bezeichnung;"
},
{
"id": "12.2-M14-A8",
"afb": "III",
"p": 1,
"type": "open",
"q": "**Begründen**. Warum liefert `COUNT(*)` bei einem Kunden ohne Rechnung die Zahl 1 und `COUNT(rechnung.rechnungsnr)` die Zahl 0?",
"loesung": "Nach dem LEFT JOIN gibt es für einen Kunden ohne Rechnung genau eine Ergebniszeile. In ihr sind die Felder der Tabelle rechnung leer (NULL). `COUNT(*)` zählt diese Zeile mit und liefert 1. `COUNT(rechnung.rechnungsnr)` zählt nur Felder, in denen ein Wert steht, und liefert 0.",
"eh": [
{
"p": 1,
"x": "vollständig und fachlich richtig (siehe Lösung)"
}
],
"space": 70,
"auto": true
}
],
"ziel": "Die Lernenden zeigen mit LEFT JOIN auch Zeilen ohne Partner an, finden diese Zeilen mit IS NULL und zählen mit COUNT(spalte) richtig.",
"kopien": "Blatt M14 für alle. Datenblatt liegt vor.",
"stolpersteine": "`= NULL` statt IS NULL. Vertauschte Tabellen. COUNT(*) statt COUNT(spalte). Die Summe über eine Gruppe ohne Zeilen ist NULL und nicht 0 (Aufgabe 4 c).",
"hinweise": [
"**Hinweis:** Der RIGHT JOIN wird nicht behandelt. Er steht nicht im Bildungsplan und lässt sich durch Vertauschen der Tabellen immer durch einen LEFT JOIN ersetzen. Je nach Werkzeug wird NULL als leeres Feld oder als Wort NULL angezeigt."
]
};
