window.LEHRKRAFT = window.LEHRKRAFT || {};
window.LEHRKRAFT["12.2-M05"] = {
"auto": true,
"ablauf": [
{
"l": "Wiederholungseinstieg",
"m": 10,
"so": "Einzelarbeit / Partnerarbeit",
"x": ""
},
{
"l": "Information",
"m": 35,
"so": "Plenum",
"x": "Die Tabelle des Praktikanten am Beamer. Für jede Normalform dieselbe Schrittfolge: Prüffrage stellen, Verstoß zeigen, Tabelle zerlegen. Die Prüffragen als Plakat aufhängen. Am Ende das Ergebnis neben das Relationenmodell von Blatt M04 halten: Es ist dasselbe."
},
{
"l": "Arbeitsphase",
"m": 30,
"so": "Einzelarbeit / Partnerarbeit",
"x": "Aufgaben 1 bis 3 allein, Aufgaben 4 und 5 in Partnerarbeit."
},
{
"l": "Sicherung und Reflexion",
"m": 15,
"so": "Plenum",
"x": "Aufgabe 6 im Plenum. Merksatz erklären lassen."
}
],
"qa": [],
"pool": [
{
"id": "12.2-M05-A1",
"afb": "I",
"p": 5,
"type": "open",
"q": "**Nur ein Wert im Feld?**. Schreiben Sie ja oder nein dahinter.\na) ort: Köln\nb) artikel: Barcode-Scanner, Etikettendrucker\nc) preis: 129.50\nd) kategorien: Hardware und Zubehör\ne) datum: 12.01.2027",
"loesung": "a) ja b) nein c) ja d) nein e) ja",
"eh": [
{
"p": 1,
"x": "a) ja"
},
{
"p": 1,
"x": "b) nein"
},
{
"p": 1,
"x": "c) ja"
},
{
"p": 1,
"x": "d) nein"
},
{
"p": 1,
"x": "e) ja"
}
],
"space": 190,
"auto": true
},
{
"id": "12.2-M05-A2",
"afb": "I",
"p": 4,
"type": "open",
"q": "**Die erste Normalform herstellen**. Die Tabelle lieferant ist nicht in der ersten Normalform. Überführen Sie die Tabelle in die erste Normalform.",
"loesung": "Erklärung: Jeder Artikel bekommt eine eigene Zeile. Die Lieferantennummer allein ist danach nicht mehr eindeutig. Die Firma steht jetzt mehrfach in der Tabelle. Diese Redundanz beseitigen erst die zweite und dritte Normalform.",
"eh": [
{
"p": 4,
"x": "vollständig und fachlich richtig (siehe Lösung)"
}
],
"space": 70,
"auto": true
},
{
"id": "12.2-M05-A3",
"afb": "I",
"p": 3,
"type": "open",
"q": "**Welche Normalform wird geprüft?**. Schreiben Sie 1NF, 2NF oder 3NF hinter die Prüffrage.\na) Hängt ein Attribut von einem anderen Attribut ab, das kein Schlüssel ist?\nb) Steht in jedem Feld nur ein Wert?\nc) Hängt jedes Attribut vom ganzen zusammengesetzten Schlüssel ab?",
"loesung": "a) 3NF b) 1NF c) 2NF",
"eh": [
{
"p": 1,
"x": "a) 3NF"
},
{
"p": 1,
"x": "b) 1NF"
},
{
"p": 1,
"x": "c) 2NF"
}
],
"space": 130,
"auto": true
},
{
"id": "12.2-M05-A4",
"afb": "II",
"p": 3,
"type": "open",
"q": "**Die zweite Normalform**. Gegeben ist die Tabelle bestellposition(bestellnr, artikelnr, bezeichnung, preis, bestellmenge).\na) Von welchem Teil des Schlüssels hängen bezeichnung und preis ab?\nb) Wovon hängt die bestellmenge ab?\nc) Zerlegen Sie die Tabelle so, dass die zweite Normalform erfüllt ist. Notieren Sie die Tabellen in Kurzschreibweise.",
"loesung": "a) Nur von der artikelnr. b) Von bestellnr und artikelnr zusammen. c) Erklärung: Bezeichnung und Preis gehören zum Artikel, egal in welcher Bestellung er vorkommt. Sie wandern in die Tabelle artikel. In der Tabelle bestellposition bleibt die artikelnr als Fremdschlüssel.",
"eh": [
{
"p": 1,
"x": "a) Nur von der artikelnr."
},
{
"p": 1,
"x": "b) Von bestellnr und artikelnr zusammen."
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
"id": "12.2-M05-A5",
"afb": "II",
"p": 3,
"type": "open",
"q": "**Die dritte Normalform**. Gegeben ist die Tabelle artikel(artikelnr, bezeichnung, preis, lieferantnr, lieferantfirma, lieferantort).\na) Welche Angaben stehen mehrfach in der Tabelle?\nb) Von welchem Attribut hängen lieferantfirma und lieferantort ab?\nc) Zerlegen Sie die Tabelle so, dass die dritte Normalform erfüllt ist.",
"loesung": "a) Die Lieferantennummer 501 mit der Firma Technikgroßhandel Nord und dem Ort Hamburg (zweimal). b) Von der lieferantnr. c) Die Spalten der neuen Tabelle können jetzt auch kurz firma und ort heißen.",
"eh": [
{
"p": 1,
"x": "a) Die Lieferantennummer 501 mit der Firma Technikgroßhandel Nord und dem Ort Hamburg (zweimal)."
},
{
"p": 1,
"x": "b) Von der lieferantnr."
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
"id": "12.2-M05-A6",
"afb": "II",
"p": 1,
"type": "open",
"q": "**Wozu der Aufwand?**. Der Lieferant Technikgroßhandel Nord zieht von Hamburg nach Bremen. Erklären Sie, welche Anomalie in der Tabelle aus Aufgabe 5 droht und warum sie nach Ihrer Zerlegung nicht mehr auftreten kann.",
"loesung": "Es droht die Änderungsanomalie: Der Ort Hamburg steht in zwei Zeilen. Wird nur eine geändert, hat derselbe Lieferant zwei verschiedene Orte. Nach der Zerlegung steht der Ort nur noch einmal in der Tabelle lieferant. Es gibt nur eine Stelle zum Ändern, ein Widerspruch ist nicht mehr möglich.",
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
"id": "12.2-M05-A7",
"afb": "III",
"p": 4,
"type": "open",
"q": "**Postleitzahl und Ort**. In der Tabelle kunde(kundennr, firma, plz, ort) stehen zwei Kunden aus 50667 Köln.\na) Von welchem Attribut hängt der Ort ab, wenn man es genau nimmt?\nb) Welche Normalform ist dann streng genommen verletzt?\nc) Notieren Sie die Zerlegung in Kurzschreibweise.\nd) In der Praxis lässt man plz und ort meistens zusammen in der Tabelle kunde. Nennen Sie einen Grund dafür.",
"loesung": "a) Von der plz. b) Die dritte Normalform: Der Ort hängt von der plz ab, und die plz ist nicht der Schlüssel der Tabelle kunde. c) kunde(kundennr, firma, ↑plz) und ortsverzeichnis(plz, ort). d) Ein Grund reicht: Postleitzahlen und Ortsnamen ändern sich so gut wie nie, die Änderungsanomalie spielt also praktisch keine Rolle. Eine zusätzliche Tabelle macht dagegen jede Adressabfrage aufwendiger. Außerdem teilen sich in Deutschland manche kleinen Orte eine Postleitzahl, sodass die plz den Ort nicht in jedem Fall eindeutig festlegt.",
"eh": [
{
"p": 1,
"x": "a) Von der plz."
},
{
"p": 1,
"x": "b) Die dritte Normalform: Der Ort hängt von der plz ab, und die plz ist nicht der Schlüssel der Tabelle kunde."
},
{
"p": 1,
"x": "c) kunde(kundennr, firma, ↑plz) und ortsverzeichnis(plz, ort)."
},
{
"p": 1,
"x": "d) Ein Grund reicht: Postleitzahlen und Ortsnamen ändern sich so gut wie nie, die Änderungsanomalie spielt also praktisch keine Rolle. Eine zusätzliche Tabelle macht dagegen jede Adressabfrage aufwendiger. Außerdem teilen sich in Deutschland manche kleinen Orte eine Postleitzahl, sodass die plz den Ort nicht in jedem Fall eindeutig festlegt."
}
],
"space": 160,
"auto": true
}
],
"ziel": "Die Lernenden überführen eine Tabelle schrittweise in die erste, zweite und dritte Normalform und begründen jeden Schritt mit einer Prüffrage.",
"kopien": "Blatt M05 für alle.",
"vorbereitung": "Plakat mit den drei Prüffragen.",
"stolpersteine": "2NF und 3NF werden verwechselt. Hilfe: Bei 2NF geht es immer um einen Teil eines zusammengesetzten Schlüssels, bei 3NF um ein Attribut, das gar nicht zum Schlüssel gehört. Beim Zerlegen wird der Fremdschlüssel vergessen (die kundennr muss in der Tabelle rechnung bleiben).",
"hinweise": [
"**Hinweis zum Bildungsplan:** Der Plan nennt die dritte Normalform als Ergebnis der Modellierung. Die Normalisierung wird deshalb als Kontrolle des ER-Entwurfs behandelt, nicht als eigene Theorie. Der Fachbegriff „funktionale Abhängigkeit“ wird durch die Alltagsformulierung „Wer X kennt, kennt auch Y“ ersetzt."
]
};
