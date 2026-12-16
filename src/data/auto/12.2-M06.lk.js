window.LEHRKRAFT = window.LEHRKRAFT || {};
window.LEHRKRAFT["12.2-M06"] = {
"auto": true,
"ablauf": [
{
"l": "Wiederholungseinstieg",
"m": 10,
"so": "Einzelarbeit / Partnerarbeit",
"x": ""
},
{
"l": "Auftrag klären",
"m": 10,
"so": "Plenum / Einzelarbeit",
"x": "Liste lesen, die fünf Schritte besprechen. Keine neue Theorie."
},
{
"l": "Arbeitsphase",
"m": 50,
"so": "Einzelarbeit / Partnerarbeit",
"x": "In Zweiergruppen: Aufgaben 1 bis 5. Die Lehrkraft gibt nach Aufgabe 3 das ER-Diagramm als Hilfekarte aus, damit niemand mit einem falschen Modell weiterarbeitet."
},
{
"l": "Kontrolle und Reflexion",
"m": 20,
"so": "Plenum / Einzelarbeit",
"x": "Relationenmodelle vergleichen, Aufgabe 6 im Plenum."
}
],
"qa": [],
"pool": [
{
"id": "12.2-M06-A1",
"afb": "I",
"p": 3,
"type": "open",
"q": "**Die Probleme der Liste**. \na) In welcher Spalte stehen mehrere Angaben in einem Feld?\nb) Welche Angaben stehen in der Liste mehrfach? Nennen Sie zwei Beispiele.\nc) Der Kurs „Kassensystem für Einsteiger“ kostet künftig 700.00 Euro pro Tag. In wie vielen Zeilen muss der Preis geändert werden?",
"loesung": "a) In der Spalte buchungen. b) Zum Beispiel: Kurs 10 mit Titel, Tagespreis und Raum (bei den Terminen 1 und 3) und der Kunde 101 Bäckerei Sonnenschein (bei den Terminen 1 und 3). c) In 2 Zeilen.",
"eh": [
{
"p": 1,
"x": "a) In der Spalte buchungen."
},
{
"p": 1,
"x": "b) Zum Beispiel: Kurs 10 mit Titel, Tagespreis und Raum (bei den Terminen 1 und 3) und der Kunde 101 Bäckerei Sonnenschein (bei den Terminen 1 und 3)."
},
{
"p": 1,
"x": "c) In 2 Zeilen."
}
],
"space": 130,
"auto": true
},
{
"id": "12.2-M06-A2",
"afb": "I",
"p": 4,
"type": "open",
"q": "**Entitätstypen und Beziehungen finden**. Lesen Sie die Beschreibung. „Ein Kurs hat eine Kursnummer, einen Titel und einen Tagespreis. Ein Kurs wird an mehreren Terminen angeboten. Ein Termin hat eine Terminnummer, ein Datum und einen Raum. Jeder Termin gehört zu genau einem Kurs. Ein Termin wird von mehreren Kunden gebucht. Ein Kunde hat eine Kundennummer und eine Firma. Ein Kunde bucht mehrere Termine. Bei jeder Buchung wird die Teilnehmerzahl gespeichert.“\na) Nennen Sie die drei Entitätstypen.\nb) Kardinalität zwischen Kurs und Termin:\nc) Kardinalität zwischen Termin und Kunde:\nd) Welches Attribut ist ein Beziehungsattribut?",
"loesung": "a) Kurs, Termin, Kunde b) 1:n (ein Kurs hat mehrere Termine, ein Termin gehört zu einem Kurs) c) n:m d) teilnehmerzahl",
"eh": [
{
"p": 1,
"x": "a) Kurs, Termin, Kunde"
},
{
"p": 1,
"x": "b) 1:n (ein Kurs hat mehrere Termine, ein Termin gehört zu einem Kurs)"
},
{
"p": 1,
"x": "c) n:m"
},
{
"p": 1,
"x": "d) teilnehmerzahl"
}
],
"space": 160,
"auto": true
},
{
"id": "12.2-M06-A3",
"afb": "II",
"p": 1,
"type": "open",
"q": "**Das ER-Diagramm**. Zeichnen Sie das ER-Diagramm der Schulungsverwaltung mit allen Attributen, Schlüsselattributen und Kardinalitäten.",
"loesung": "Siehe Lösung im Blatt.",
"eh": [
{
"p": 1,
"x": "vollständig und fachlich richtig (siehe Lösung)"
}
],
"space": 70,
"auto": true
},
{
"id": "12.2-M06-A4",
"afb": "II",
"p": 1,
"type": "open",
"q": "**Das Relationenmodell**. Überführen Sie Ihr ER-Modell in ein Relationenmodell. Notieren Sie alle Tabellen in Kurzschreibweise. Schreiben Sie hinter jede Tabelle die Regel, nach der sie entstanden ist.",
"loesung": "Siehe Lösung im Blatt.",
"eh": [
{
"p": 1,
"x": "vollständig und fachlich richtig (siehe Lösung)"
}
],
"space": 70,
"auto": true
},
{
"id": "12.2-M06-A5",
"afb": "II",
"p": 9,
"type": "open",
"q": "**Die Daten eintragen**. Übertragen Sie die Daten der Liste in Ihre Tabellen termin und buchung. **termin** **buchung**",
"loesung": "**termin** **buchung** Erklärung: Titel und Tagespreis stehen nur noch in der Tabelle kurs, die Firmen nur noch in der Tabelle kunde.",
"eh": [
{
"p": 4,
"x": "vollständig und fachlich richtig (siehe Lösung)"
},
{
"p": 5,
"x": "vollständig und fachlich richtig (siehe Lösung)"
}
],
"space": 100,
"auto": true
},
{
"id": "12.2-M06-A6",
"afb": "III",
"p": 3,
"type": "open",
"q": "**Kontrolle mit den Normalformen**. Ein Kollege schlägt vor, den Titel des Kurses zusätzlich in die Tabelle termin zu schreiben: termin(terminnr, datum, raum, ↑kursnr, titel).\na) Von welchem Attribut hängt der Titel ab?\nb) Welche Normalform wäre verletzt?\nc) Welche Anomalie droht?",
"loesung": "a) Von der kursnr. b) Die dritte Normalform: Der Titel hängt von der kursnr ab, und die kursnr ist in der Tabelle termin kein Schlüssel. c) Die Änderungsanomalie: Bekommt der Kurs einen neuen Titel, muss er bei jedem Termin dieses Kurses geändert werden. Wird ein Termin vergessen, hat derselbe Kurs zwei Titel.",
"eh": [
{
"p": 1,
"x": "a) Von der kursnr."
},
{
"p": 1,
"x": "b) Die dritte Normalform: Der Titel hängt von der kursnr ab, und die kursnr ist in der Tabelle termin kein Schlüssel."
},
{
"p": 1,
"x": "c) Die Änderungsanomalie: Bekommt der Kurs einen neuen Titel, muss er bei jedem Termin dieses Kurses geändert werden. Wird ein Termin vergessen, hat derselbe Kurs zwei Titel."
}
],
"space": 130,
"auto": true
},
{
"id": "12.2-M06-A7",
"afb": "III",
"p": 1,
"type": "open",
"q": "**Die Räume genauer verwalten**. Zu jedem Raum sollen jetzt die Raumnummer, der Name und die Anzahl der Plätze gespeichert werden. In einem Raum finden viele Termine statt, ein Termin findet in genau einem Raum statt. Wie ändert sich das Relationenmodell? Notieren Sie die neue und die geänderte Tabelle.",
"loesung": "Erklärung: Raum und Termin stehen in einer 1:n-Beziehung. Nach Regel 2 kommt die raumnr als Fremdschlüssel in die Tabelle termin und ersetzt dort das Attribut raum.",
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
"ziel": "Die Lernenden durchlaufen den Datenbankentwurf an einem neuen Beispiel selbstständig: Probleme erkennen, ER-Modell zeichnen, Relationenmodell ableiten, Daten eintragen, mit den Normalformen kontrollieren.",
"kopien": "Blatt M06 für alle. Hilfekarte mit dem ER-Diagramm (Lösung zu Aufgabe 3) in halber Kursstärke.",
"vorbereitung": "Blätter M02 bis M05 zum Nachschlagen mitbringen lassen.",
"stolpersteine": "Der Termin wird nicht als eigener Entitätstyp erkannt (Kurs und Termin werden vermischt). Die Beziehung zwischen Termin und Kunde wird als 1:n gezeichnet. In der Tabelle buchung wird nur ein Attribut unterstrichen.",
"hinweise": [
"**Einsatz:** Vertiefungsblatt. Es eignet sich als Vorbereitung auf Klausur 1 und folgt den Phasen der vollständigen Handlung. Fällt es weg, übernimmt das Selbstlernblatt S1 die Übung."
]
};
