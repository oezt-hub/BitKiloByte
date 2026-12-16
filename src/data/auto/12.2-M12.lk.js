window.LEHRKRAFT = window.LEHRKRAFT || {};
window.LEHRKRAFT["12.2-M12"] = {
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
"m": 30,
"so": "Plenum",
"x": "Neun Karteikarten mit den Artikeln (Bezeichnung, Kategorie, Preis) an die Tafel. Drei Lernende sortieren sie nach der Kategorie auf drei Stapel und zählen. Dann fragen: „Welche Bezeichnung soll ich neben den Stapel schreiben?“ Daraus folgt die Regel für SELECT. Erst danach die Abfrage am Beamer."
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
"x": "Reflexionsaufgabe in Partnerarbeit mündlich, zwei Paare tragen vor."
}
],
"qa": [],
"pool": [
{
"id": "12.2-M12-A1",
"afb": "I",
"p": 3,
"type": "open",
"q": "**Stapel von Hand bilden**. Benutzen Sie das Datenblatt. Gruppieren Sie die Tabelle kunde nach dem Ort und zählen Sie.",
"loesung": "Die Reihenfolge der Zeilen ist beliebig.",
"eh": [
{
"p": 3,
"x": "vollständig und fachlich richtig (siehe Lösung)"
}
],
"space": 70,
"auto": true
},
{
"id": "12.2-M12-A2",
"afb": "I",
"p": 4,
"type": "open",
"q": "**Das Ergebnis vorhersagen**. Benutzen Sie das Datenblatt. Notieren Sie das Ergebnis.",
"loesung": "**Ergebnis (2 Zeilen):**",
"eh": [
{
"p": 4,
"x": "vollständig und fachlich richtig (siehe Lösung)"
}
],
"space": 70,
"auto": true,
"code": "SELECT status, COUNT(*) AS anzahl\nFROM rechnung\nGROUP BY status;",
"lines": false,
"lcode": "SELECT status, COUNT(*) AS anzahl\nFROM rechnung\nGROUP BY status;"
},
{
"id": "12.2-M12-A3",
"afb": "I",
"p": 1,
"type": "open",
"q": "**Lückencode**. Gesucht ist die Anzahl der Rechnungen je Kunde. Ergänzen Sie die drei Lücken.\nIhre Lösung:",
"loesung": "Die Lücken der Reihe nach: kundennr, GROUP BY.",
"eh": [
{
"p": 1,
"x": "vollständig und fachlich richtig (siehe Lösung)"
}
],
"space": 70,
"auto": true,
"code": "SELECT ________________, COUNT(*) AS anzahl\nFROM rechnung\n________ ____ kundennr;",
"lines": false
},
{
"id": "12.2-M12-A4",
"afb": "II",
"p": 12,
"type": "open",
"q": "**Abfragen schreiben**. Führen Sie das Startskript aus. Schreiben Sie die Abfragen und notieren Sie die verlangten Werte.\na) Anzahl der Kunden je Ort. Anzahl für Köln:\nb) Durchschnittspreis je Kategorie, auf zwei Stellen gerundet. Wert für Hardware:\nc) Verkaufte Gesamtmenge je Artikelnummer (Tabelle rechnungsposition). Wert für den Artikel 5:\nd) Anzahl der Positionen je Rechnung. Wert für die Rechnung 1007:",
"loesung": "a) Köln: 2 **Ergebnis (6 Zeilen):** **b)** Hardware: 161.85 **Ergebnis (3 Zeilen):** **c)** Artikel 5: 48 **Ergebnis (7 Zeilen):** **d)** Rechnung 1007: 3 **Ergebnis (10 Zeilen), hier die ersten 4:**",
"eh": [
{
"p": 12,
"x": "vollständig und fachlich richtig (siehe Lösung); Teilpunkte nach Anteil"
}
],
"space": 160,
"auto": true,
"lcode": "SELECT ort, COUNT(*) AS anzahl FROM kunde GROUP BY ort;"
},
{
"id": "12.2-M12-A5",
"afb": "II",
"p": 9,
"type": "open",
"q": "**Fehlersuche**. Jede Abfrage enthält einen Fehler. Berichtigen Sie.\na) `SELECT kategorie, COUNT(*) FROM artikel;`\nb) `SELECT bezeichnung, COUNT(*) FROM artikel GROUP BY kategorie;`\nc) `SELECT ort, COUNT(*) FROM kunde GROUP ort;`",
"loesung": "Siehe Lösung im Blatt.",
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
"auto": true
},
{
"id": "12.2-M12-A6",
"afb": "II",
"p": 2,
"type": "open",
"q": "**Von der Frage zur Abfrage**. Die Geschäftsführung fragt: „Von welchem Artikel wurde die größte Menge verkauft?“ Schreiben Sie eine Abfrage, die die Gesamtmenge je Artikelnummer zeigt, die größte Menge zuerst. Tipp: Am Ende steht `ORDER BY SUM(menge) DESC`. Artikelnummer mit der größten Menge:",
"loesung": "Artikelnummer mit der größten Menge: 5 (Wartungsvertrag, 48 Monate). **Ergebnis (7 Zeilen), hier die ersten 3:**",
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
"lcode": "SELECT artikelnr, SUM(menge) AS gesamtmenge\nFROM rechnungsposition\nGROUP BY artikelnr\nORDER BY SUM(menge) DESC;"
},
{
"id": "12.2-M12-A7",
"afb": "III",
"p": 4,
"type": "open",
"q": "**Nur große Gruppen**. Welche Artikel wurden insgesamt mindestens fünfmal verkauft? Zeigen Sie Artikelnummer und Gesamtmenge. Zeilen im Ergebnis:",
"loesung": "4 Zeilen **Ergebnis (4 Zeilen):**",
"eh": [
{
"p": 4,
"x": "vollständig und fachlich richtig (siehe Lösung)"
}
],
"space": 70,
"auto": true,
"lcode": "SELECT artikelnr, SUM(menge) AS gesamtmenge\nFROM rechnungsposition\nGROUP BY artikelnr\nHAVING SUM(menge) >= 5;"
},
{
"id": "12.2-M12-A8",
"afb": "III",
"p": 5,
"type": "open",
"q": "**WHERE oder HAVING?**. Welche Kategorien haben einen Durchschnittspreis von mehr als 200 Euro?\na) Schreiben Sie die Abfrage.\nb) Erklären Sie, warum die Bedingung hier nicht hinter WHERE stehen kann.",
"loesung": "a) **Ergebnis (2 Zeilen):** **b)** Den Durchschnittspreis einer Kategorie gibt es erst, nachdem die Gruppen gebildet wurden. WHERE wird vorher geprüft, und zwar für jede einzelne Zeile. Eine einzelne Zeile hat keinen Durchschnitt. Bedingungen für ganze Gruppen stehen deshalb hinter HAVING.",
"eh": [
{
"p": 4,
"x": "a) vollständig und fachlich richtig (siehe Lösung)"
},
{
"p": 1,
"x": "b) vollständig und fachlich richtig (siehe Lösung)"
}
],
"space": 100,
"auto": true,
"lcode": "SELECT kategorie, ROUND(AVG(preis), 2) AS durchschnitt\nFROM artikel\nGROUP BY kategorie\nHAVING AVG(preis) > 200;"
}
],
"ziel": "Die Lernenden fassen Zeilen mit GROUP BY zu Gruppen zusammen, berechnen Kennzahlen je Gruppe und begründen, welche Spalten hinter SELECT stehen dürfen.",
"kopien": "Blatt M12 für alle. Neun Karteikarten mit den Artikeln. Datenblatt liegt vor.",
"stolpersteine": "GROUP BY wird vergessen. Hinter SELECT steht eine Spalte, nach der nicht gruppiert wird. WHERE und HAVING werden verwechselt.",
"hinweise": [
"**Hinweis:** HAVING steht nicht ausdrücklich im Bildungsplan. Abschnitt 4 und die Experten-Aufgaben können entfallen. ORDER BY in Aufgabe 6 wird mit einem Tipp gestützt, weil Blatt M10 ein Vertiefungsblatt ist."
]
};
