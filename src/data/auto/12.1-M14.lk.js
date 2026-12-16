window.LEHRKRAFT = window.LEHRKRAFT || {};
window.LEHRKRAFT["12.1-M14"] = {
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
"m": 25,
"so": "Plenum",
"x": "Den Aufruf r1.anzeigen(); als Rollenspiel durchführen: Drei Lernende stehen für main, r1 und k1 und reichen sich Karten mit den Botschaften und Antworten zu. Eine vierte Person zeichnet die Pfeile an die Tafel. Danach das fertige Diagramm auf dem Blatt lesen."
},
{
"l": "Arbeitsphase",
"m": 40,
"so": "Einzelarbeit / Partnerarbeit",
"x": "Aufgaben 1 bis 4 in Partnerarbeit, Aufgabe 5 für Schnelle."
},
{
"l": "Sicherung und Reflexion",
"m": 15,
"so": "Plenum",
"x": "Aufgabe 4 am Rechner prüfen. Reflexionsfrage im Plenum."
}
],
"qa": [],
"pool": [
{
"id": "12.1-M14-A1",
"afb": "I",
"p": 4,
"type": "open",
"q": "**Das Diagramm lesen**. Betrachten Sie das Sequenzdiagramm im Informationsteil.\na) Wie viele Objekte sind beteiligt und zu welchen Klassen gehören sie?\nb) Welche Methode ruft die main-Methode auf? An welchem Objekt?\nc) Welche Botschaften schickt das Objekt r1 an das Objekt k1?\nd) Was antwortet k1 auf die Botschaft getOrt()?",
"loesung": "a) Beteiligt sind zwei Objekte: r1 aus der Klasse Rechnung und k1 aus der Klasse Kunde. Ganz links steht zusätzlich die main-Methode als Auslöser. b) Die Methode anzeigen() am Objekt r1. c) getFirma() und getOrt(). d) \"Köln\".",
"eh": [
{
"p": 1,
"x": "a) Beteiligt sind zwei Objekte: r1 aus der Klasse Rechnung und k1 aus der Klasse Kunde. Ganz links steht zusätzlich die main-Methode als Auslöser."
},
{
"p": 1,
"x": "b) Die Methode anzeigen() am Objekt r1."
},
{
"p": 1,
"x": "c) getFirma() und getOrt()."
},
{
"p": 1,
"x": "d) \"Köln\"."
}
],
"space": 160,
"auto": true
},
{
"id": "12.1-M14-A2",
"afb": "I",
"p": 1,
"type": "open",
"q": "**Richtig oder falsch?**. Kreuzen Sie die richtigen Aussagen an. ☐ Ein Sequenzdiagramm zeigt die Attribute einer Klasse. ☐ Die Zeit läuft im Sequenzdiagramm von oben nach unten. ☐ Ein durchgezogener Pfeil bedeutet einen Methodenaufruf. ☐ Ein gestrichelter Pfeil bedeutet eine Vererbung. ☐ Der Pfeil einer Botschaft zeigt auf das Objekt, dessen Methode ausgeführt wird.\nIhre Lösung:",
"loesung": "Richtig sind die zweite, die dritte und die fünfte Aussage. Zur ersten Aussage: Attribute zeigt das Klassendiagramm. Zur vierten Aussage: Ein gestrichelter Pfeil im Sequenzdiagramm ist die Antwort auf eine Botschaft.",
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
"id": "12.1-M14-A3",
"afb": "II",
"p": 3,
"type": "open",
"q": "**Ein Diagramm ergänzen**. Im Programm steht die Zeile `double rabatt = r1.berechneRabattbetrag();`. Die Methode kennen Sie von Blatt M13, Aufgabe 5. Für die Rechnung 1001 über 150.0 Euro und den Kunden mit 3.0 Prozent Rabatt ergibt sich das folgende Diagramm. Drei Beschriftungen fehlen. Ergänzen Sie sie. (1) (2) (3)",
"loesung": "(1) getRabattProzent() (2) 3.0 (3) 4.5 Erklärung: Die Rechnung r1 fragt den Kunden k1 nach seinem Rabatt in Prozent. Mit der Antwort 3.0 rechnet sie 150.0 mal 3.0 geteilt durch 100 und gibt 4.5 an die main-Methode zurück.",
"eh": [
{
"p": 1,
"x": "vollständig und fachlich richtig (siehe Lösung)"
},
{
"p": 1,
"x": "vollständig und fachlich richtig (siehe Lösung)"
},
{
"p": 1,
"x": "vollständig und fachlich richtig (siehe Lösung)"
}
],
"space": 130,
"auto": true
},
{
"id": "12.1-M14-A4",
"afb": "II",
"p": 4,
"type": "open",
"q": "**Vom Diagramm zum Code**. Schreiben Sie die drei Zeilen der main-Methode auf, die zu diesem Diagramm gehören. Die Objekte k1 und r1 gibt es schon.",
"loesung": "Erklärung: Jeder durchgezogene Pfeil wird zu einem Methodenaufruf. Die Antworten k1 und \"Bonn\" werden in Variablen gespeichert. Die zweite und die dritte Zeile lassen sich auch zusammenfassen: `String ort = r1.getKunde().getOrt();`",
"eh": [
{
"p": 4,
"x": "vollständig und fachlich richtig (siehe Lösung)"
}
],
"space": 70,
"auto": true,
"lcode": "Kunde k1 = new Kunde(101, \"Bäckerei Sonnenschein\", \"Köln\", 3.0);\nRechnung r1 = new Rechnung(1001, k1, 150.0);\n// die drei gesuchten Zeilen:\nk1.setOrt(\"Bonn\");\nKunde kunde = r1.getKunde();\nString ort = kunde.getOrt();\n// zur Kontrolle:\nSystem.out.println(ort);"
},
{
"id": "12.1-M14-A5",
"afb": "III",
"p": 1,
"type": "open",
"q": "**Ein eigenes Sequenzdiagramm**. Die Methode anzeigen() der Klasse Rechnung wurde erweitert (Blatt M13, Aufgabe 6). Sie ruft jetzt nacheinander auf: getFirma() und getOrt() am Kunden, danach die eigene Methode berechneRabattbetrag(). Diese ruft getRabattProzent() am Kunden auf. Zeichnen Sie das Sequenzdiagramm für den Aufruf `r1.anzeigen();` aus der main-Methode. Ruft ein Objekt eine eigene Methode auf, zeichnen Sie einen Pfeil, der von der Lebenslinie zur selben Lebenslinie zurückführt.",
"loesung": "Erklärung: Der Aufruf der eigenen Methode berechneRabattbetrag() ist ein Pfeil von der Lebenslinie von r1 zurück zu derselben Lebenslinie. Erst danach fragt r1 den Kunden nach getRabattProzent(). Die Antwort an die main-Methode ist leer, weil anzeigen() vom Typ void ist.",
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
"ziel": "Die Lernenden lesen Sequenzdiagramme, ergänzen fehlende Botschaften und Rückgabewerte und übersetzen ein Diagramm in Java-Code.",
"kopien": "Blatt M14 für alle. Für das Rollenspiel sechs Karten: anzeigen(), getFirma(), \"Bäckerei Sonnenschein\", getOrt(), \"Köln\", leere Antwort.",
"vorbereitung": "Projekt wheresoft2 von Blatt M13 bereithalten.",
"stolpersteine": "Pfeilrichtung (der Pfeil zeigt auf das Objekt, dessen Methode ausgeführt wird). Verwechslung des gestrichelten Antwortpfeils mit dem gestrichelten „benutzt“-Pfeil in BlueJ. Die Antwort auf anzeigen() ist leer, weil die Methode void ist.",
"hinweise": [
"**Hinweis zum Bildungsplan:** Das Sequenzdiagramm ist Inhalt des Bildungsplans 12.1. Fällt das Blatt aus Zeitgründen weg, mindestens das Diagramm aus dem Informationsteil auf Blatt M13 mit besprechen (15 Minuten) und Aufgabe 1 als Hausaufgabe geben. Das Thema eignet sich auch für eine Präsentation."
]
};
