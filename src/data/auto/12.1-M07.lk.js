window.LEHRKRAFT = window.LEHRKRAFT || {};
window.LEHRKRAFT["12.1-M07"] = {
"auto": true,
"ablauf": [
{
"l": "Wiederholungseinstieg",
"m": 10,
"so": "Einzelarbeit / Partnerarbeit",
"x": "Scanner-Fragen aus M06."
},
{
"l": "Information",
"m": 20,
"so": "Plenum",
"x": "Menü der Rechnungsverwaltung als Methode, Methodenkopf Wort für Wort, Ablauf mit dem Finger am Beamer verfolgen."
},
{
"l": "Arbeitsphase",
"m": 45,
"so": "Einzelarbeit / Partnerarbeit",
"x": "Aufgaben 1 und 2 auf Papier, Aufgabe 3 am Rechner, dann Standard."
},
{
"l": "Sicherung und Reflexion",
"m": 15,
"so": "Plenum",
"x": "Aufgabe 5 gemeinsam, Nutzen von Methoden formulieren."
}
],
"qa": [],
"pool": [
{
"id": "12.1-M07-A1",
"afb": "I",
"p": 3,
"type": "open",
"q": "**Den Methodenkopf lesen**. Erklären Sie die Teile des Methodenkopfs `public static void zeigeFusszeile()`.\na) void bedeutet:\nb) zeigeFusszeile ist:\nc) Die leeren runden Klammern bedeuten:",
"loesung": "a) Die Methode gibt keinen Wert zurück. b) Das ist der Name der Methode. c) Die Methode braucht keine Werte für ihre Arbeit (sie hat keine Parameter).",
"eh": [
{
"p": 1,
"x": "a) Die Methode gibt keinen Wert zurück."
},
{
"p": 1,
"x": "b) Das ist der Name der Methode."
},
{
"p": 1,
"x": "c) Die Methode braucht keine Werte für ihre Arbeit (sie hat keine Parameter)."
}
],
"space": 130,
"auto": true
},
{
"id": "12.1-M07-A2",
"afb": "I",
"p": 1,
"type": "open",
"q": "**Ausgabe vorhersagen**. Schreiben Sie auf, was das Programm im Terminal ausgibt.",
"loesung": "Erklärung: Die main-Methode wird von oben nach unten ausgeführt. Jeder Aufruf springt in die Methode und kehrt danach zurück. Die Methode zeigeTrennlinie() wird dreimal aufgerufen, obwohl sie nur einmal geschrieben wurde.",
"eh": [
{
"p": 1,
"x": "vollständig und fachlich richtig (siehe Lösung)"
}
],
"space": 70,
"auto": true,
"code": "public class Ablauf {\n\n    public static void zeigeTrennlinie() {\n        System.out.println(\"--------------------\");\n    }\n\n    public static void zeigeFirma() {\n        System.out.println(\"wheresoft GmbH\");\n    }\n\n    public static void main(String[] args) {\n        zeigeTrennlinie();\n        zeigeFirma();\n        zeigeTrennlinie();\n        System.out.println(\"Rechnung Nr. 1001\");\n        zeigeTrennlinie();\n    }\n}",
"lines": false
},
{
"id": "12.1-M07-A3",
"afb": "I",
"p": 1,
"type": "open",
"q": "**Das Menü in BlueJ**. Legen Sie die Klasse Terminal an und tippen Sie das Beispiel aus dem Informationsteil ein. Haken Sie ab. ☐ Das Programm startet über die main-Methode und zeigt das Menü. ☐ Ich habe die Methode zeigeRechnungsMenue() zusätzlich direkt per Rechtsklick auf die Klasse aufgerufen. ☐ Ich habe den Aufruf in der main-Methode ein zweites Mal eingefügt. Das Menü erscheint jetzt zweimal.\nIhre Lösung:",
"loesung": "Kontrolle am Bildschirm. Nach dem zweiten Aufruf in der main-Methode erscheint das Menü zweimal hintereinander.",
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
"id": "12.1-M07-A4",
"afb": "II",
"p": 10,
"type": "open",
"q": "**Die Reihenfolge der Ausführung**. In welcher Reihenfolge werden die Zeilen 3, 6, 7 und 8 ausgeführt? Notieren Sie die Zeilennummern in der Reihenfolge der Ausführung und die Ausgabe des Programms. Reihenfolge der Zeilen: Ausgabe:",
"loesung": "Reihenfolge der Zeilen: 6, 7, 3, 8. Ausgabe: Start, dann Guten Tag!, dann Ende (jeweils in einer eigenen Zeile). Erklärung: Das Programm beginnt in main (Zeile 6). In Zeile 7 springt es in die Methode zeigeGruss() und führt Zeile 3 aus. Danach kehrt es zurück und macht mit Zeile 8 weiter.",
"eh": [
{
"p": 8,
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
"auto": true,
"code": "public class Reihenfolge {\n    public static void zeigeGruss() {\n        System.out.println(\"Guten Tag!\");\n    }\n    public static void main(String[] args) {\n        System.out.println(\"Start\");\n        zeigeGruss();\n        System.out.println(\"Ende\");\n    }\n}",
"lines": false
},
{
"id": "12.1-M07-A5",
"afb": "II",
"p": 12,
"type": "open",
"q": "**Fehlersuche**. Das Programm enthält vier Fehler. Notieren Sie die Zeile, den Fehler und die Korrektur.",
"loesung": "Siehe Lösung im Blatt.",
"eh": [
{
"p": 8,
"x": "vollständig und fachlich richtig (siehe Lösung)"
},
{
"p": 4,
"x": "vollständig und fachlich richtig (siehe Lösung)"
}
],
"space": 100,
"auto": true,
"code": "public class Menue {\n    public static void main(String[] args) {\n        zeigeKopf;\n        zeigefusszeile();\n        public static void zeigeKopf() {\n            System.out.println(„wheresoft GmbH“);\n        }\n    }\n    public static void zeigeFusszeile() {\n        System.out.println(\"Vielen Dank!\");\n    }\n}",
"lines": false,
"lcode": "public class Menue {\n    public static void main(String[] args) {\n        zeigeKopf();\n        zeigeFusszeile();\n    }\n    public static void zeigeKopf() {\n        System.out.println(\"wheresoft GmbH\");\n    }\n    public static void zeigeFusszeile() {\n        System.out.println(\"Vielen Dank!\");\n    }\n}"
},
{
"id": "12.1-M07-A6",
"afb": "II",
"p": 4,
"type": "open",
"q": "**Rechnungsdruck programmieren**. Schreiben Sie die Klasse Rechnungsdruck mit zwei eigenen Methoden und der main-Methode. Die Methode zeigeKopf() gibt drei Zeilen aus: wheresoft GmbH, darunter Softwarehaus, darunter eine Linie aus 20 Minuszeichen. · Die Methode zeigeFusszeile() gibt zwei Zeilen aus: Zahlbar innerhalb von 14 Tagen. und Vielen Dank für Ihren Auftrag! · Die main-Methode druckt zwei Rechnungen nacheinander: Kopf, die Zeile Rechnung Nr. 1001, Fußzeile, danach Kopf, die Zeile Rechnung Nr. 1002, Fußzeile. Zählen Sie: Wie viele Ausgabezeilen hätten Sie ohne Methoden tippen müssen?",
"loesung": "Ohne Methoden wären es 12 Ausgabezeilen (zweimal 3 plus 1 plus 2). Mit Methoden werden 5 Ausgabezeilen einmal geschrieben und wiederverwendet. Bei 100 Rechnungen wäre der Unterschied riesig. Außerdem muss eine Änderung am Kopf nur an einer Stelle gemacht werden.",
"eh": [
{
"p": 4,
"x": "vollständig und fachlich richtig (siehe Lösung)"
}
],
"space": 70,
"auto": true,
"lcode": "public class Rechnungsdruck {\n\n    public static void zeigeKopf() {\n        System.out.println(\"wheresoft GmbH\");\n        System.out.println(\"Softwarehaus\");\n        System.out.println(\"--------------------\");\n    }\n\n    public static void zeigeFusszeile() {\n        System.out.println(\"Zahlbar innerhalb von 14 Tagen.\");\n        System.out.println(\"Vielen Dank für Ihren Auftrag!\");\n    }\n\n    public static void main(String[] args) {\n        zeigeKopf();\n        System.out.println(\"Rechnung Nr. 1001\");\n        zeigeFusszeile();\n\n        zeigeKopf();\n        System.out.println(\"Rechnung Nr. 1002\");\n        zeigeFusszeile();\n    }\n}"
},
{
"id": "12.1-M07-A7",
"afb": "III",
"p": 1,
"type": "open",
"q": "**Eine Methode ruft eine Methode auf**. Notieren Sie die vollständige Ausgabe des Programms.",
"loesung": "Erklärung: main ruft zeigeHauptmenue() auf. Diese Methode ruft selbst zweimal zeigeTrennlinie() auf. Nach jedem Aufruf kehrt das Programm genau an die Stelle zurück, von der es gekommen ist.",
"eh": [
{
"p": 1,
"x": "vollständig und fachlich richtig (siehe Lösung)"
}
],
"space": 70,
"auto": true,
"code": "public class Kette {\n\n    public static void zeigeTrennlinie() {\n        System.out.println(\"====================\");\n    }\n\n    public static void zeigeHauptmenue() {\n        zeigeTrennlinie();\n        System.out.println(\"1. Rechnungen\");\n        System.out.println(\"2. Kunden\");\n        zeigeTrennlinie();\n    }\n\n    public static void main(String[] args) {\n        System.out.println(\"wheresoft GmbH\");\n        zeigeHauptmenue();\n        System.out.println(\"Ihre Auswahl:\");\n    }\n}",
"lines": false
},
{
"id": "12.1-M07-A8",
"afb": "III",
"p": 4,
"type": "open",
"q": "**Das Menü mit Eingabe**. Erweitern Sie die Klasse Terminal: Nach dem Menü liest das Programm mit dem Scanner eine ganze Zahl ein und gibt den Satz „Sie haben Punkt 2 gewählt.“ aus (mit der eingegebenen Zahl). Das Programm reagiert noch nicht unterschiedlich auf die Auswahl. Das lernen Sie auf Blatt M10.\nIhr Code (testen Sie ihn danach in BlueJ):",
"loesung": "Siehe Lösung im Blatt.",
"eh": [
{
"p": 4,
"x": "vollständig und fachlich richtig (siehe Lösung)"
}
],
"space": 70,
"auto": true,
"lcode": "import java.util.Scanner;\n\npublic class Terminal {\n\n    public static void zeigeRechnungsMenue() {\n        System.out.println(\"Willkommen im Rechnungsverwaltungs-Menü\");\n        System.out.println(\"1. Neue Rechnung erstellen\");\n        System.out.println(\"2. Rechnung anzeigen\");\n        System.out.println(\"3. Rechnung bearbeiten\");\n        System.out.println(\"4. Rechnung löschen\");\n        System.out.println(\"5. Zurück zum Hauptmenü\");\n    }\n\n    public static void main(String[] args) {\n        Scanner scanner = new Scanner(System.in);\n        System.out.println(\"wheresoft GmbH\");\n        zeigeRechnungsMenue();\n        System.out.println(\"Bitte wählen Sie:\");\n        int auswahl = scanner.nextInt();\n        System.out.println(\"Sie haben Punkt \" + auswahl + \" gewählt.\");\n        scanner.close();\n    }\n}"
}
],
"ziel": "Die Lernenden schreiben statische Methoden ohne Parameter und ohne Rückgabewert, rufen sie auf und verfolgen den Ablauf mit Sprung und Rücksprung.",
"kopien": "Blatt M07 für alle.",
"vorbereitung": "keine besondere.",
"stolpersteine": "Methode wird in die main-Methode hineingeschrieben. Beim Aufruf fehlen die runden Klammern. Das Wort static wird vergessen: Dann meldet BlueJ, dass eine nicht statische Methode nicht aus einem statischen Kontext aufgerufen werden kann."
};
