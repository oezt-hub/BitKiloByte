window.CONTENT = window.CONTENT || {};
window.CONTENT["12.1-M07"] = {
"auto": true,
"situation": "Das Terminal der wheresoft GmbH soll ein Menü für die Rechnungsverwaltung anzeigen. Das Menü wird an vielen Stellen des Programms gebraucht. Niemand möchte dieselben sechs Zeilen immer wieder abtippen.",
"ziel": "Am Ende der Stunde können Sie eigene Methoden ohne Parameter schreiben, sie aufrufen und den Ablauf eines Programms mit Methodenaufrufen nachverfolgen.",
"einstieg": [
{
"id": "a",
"type": "open",
"lbl": "a",
"q": "Welche Zeile fehlt zwischen `int nummer = scanner.nextInt();` und `String name = scanner.nextLine();`? Warum?"
},
{
"id": "b",
"type": "field",
"lbl": "b",
"q": "Wie schreiben Sie die Zahl 12,5 im Programmcode?",
"num": 12.5
},
{
"id": "c",
"type": "field",
"lbl": "c",
"q": "Wie heißt die Methode, mit der jedes Java-Programm startet?",
"accept": [
"main"
]
}
],
"info": [
{
"title": "Was ist eine Methode?",
"blocks": [
{
"t": "p",
"x": "Eine Methode ist ein Block von Anweisungen, der einen Namen hat. In Methoden wird festgelegt, was ein Programm tun kann. Sie kennen schon eine Methode: die main-Methode. Jetzt schreiben Sie eigene."
},
{
"t": "code",
"code": "public class Terminal {\n\n    // Methode: zeigt das Menü der Rechnungsverwaltung\n    public static void zeigeRechnungsMenue() {\n        System.out.println(\"Willkommen im Rechnungsverwaltungs-Menü\");\n        System.out.println(\"1. Neue Rechnung erstellen\");\n        System.out.println(\"2. Rechnung anzeigen\");\n        System.out.println(\"3. Rechnung bearbeiten\");\n        System.out.println(\"4. Rechnung löschen\");\n        System.out.println(\"5. Zurück zum Hauptmenü\");\n    }\n\n    public static void main(String[] args) {\n        System.out.println(\"wheresoft GmbH\");\n        zeigeRechnungsMenue();                    // Methodenaufruf\n        System.out.println(\"Bitte wählen Sie.\");\n    }\n}",
"out": "wheresoft GmbH\nWillkommen im Rechnungsverwaltungs-Menü\n1. Neue Rechnung erstellen\n2. Rechnung anzeigen\n3. Rechnung bearbeiten\n4. Rechnung löschen\n5. Zurück zum Hauptmenü\nBitte wählen Sie."
},
{
"t": "p",
"x": "Die erste Zeile einer Methode heißt **Methodenkopf**. Lesen Sie `public static void zeigeRechnungsMenue()` von links nach rechts:"
},
{
"t": "ul",
"items": [
"`public`: Die Methode ist öffentlich.",
"`static`: Die Methode gehört zur Klasse. Zum Ausführen ist kein Objekt nötig. Mehr dazu erfahren Sie auf Blatt M09.",
"`void`: Die Methode gibt keinen Wert zurück. Das Wort bedeutet „leer“.",
"`zeigeRechnungsMenue`: der Name. Er beginnt mit einem Kleinbuchstaben und enthält meistens ein Verb.",
"`()`: Die runden Klammern sind leer. Die Methode braucht keine Werte für ihre Arbeit.",
"Zwischen `{` und `}` steht der **Methodenrumpf** mit den Anweisungen."
]
},
{
"t": "box",
"kind": "merke",
"x": "Eine Methode wird einmal geschrieben und kann beliebig oft aufgerufen werden. Der Aufruf besteht aus dem Namen, runden Klammern und einem Semikolon: `zeigeRechnungsMenue();`"
}
]
},
{
"title": "Der Ablauf: Sprung und Rücksprung",
"blocks": [
{
"t": "p",
"x": "Das Programm startet in der main-Methode. Beim Methodenaufruf springt es in die Methode, führt dort alle Anweisungen aus und springt danach zurück. Es geht in der Zeile nach dem Aufruf weiter. Im Beispiel oben erscheint deshalb zuerst wheresoft GmbH, dann das ganze Menü und zum Schluss Bitte wählen Sie."
}
]
},
{
"title": "Wo stehen Methoden?",
"blocks": [
{
"t": "p",
"x": "Jede Methode ist ein eigener Codeblock. Die Codeblöcke stehen in der Klasse nebeneinander, niemals ineinander. Die Reihenfolge der Methoden in der Klasse spielt keine Rolle."
},
{
"t": "code",
"code": "public class Aufbau {\n\n    public static void main(String[] args) {            // Codeblock 1\n        System.out.println(\"Willkommen bei der wheresoft GmbH\");\n        zeigeFusszeile();\n    }\n\n    public static void zeigeFusszeile() {               // Codeblock 2\n        System.out.println(\"Vielen Dank für Ihren Auftrag!\");\n    }\n}"
},
{
"t": "box",
"kind": "achtung",
"x": "Eine Methode darf nicht in eine andere Methode hineingeschrieben werden. Achten Sie auf die schließende Klammer } der ersten Methode, bevor die nächste beginnt."
},
{
"t": "box",
"kind": "achtung",
"x": "Im Programmcode stehen nur gerade Anführungszeichen (\"Text\"). Code, der aus einer Textverarbeitung kopiert wird, enthält oft typografische Anführungszeichen („Text“). BlueJ meldet dann einen Fehler."
}
]
},
{
"title": "Methoden rufen Methoden auf",
"blocks": [
{
"t": "p",
"x": "Eine Methode kann auch aus einer anderen Methode heraus aufgerufen werden. So lassen sich große Aufgaben in kleine Bausteine zerlegen."
}
]
},
{
"title": "Methoden in BlueJ direkt testen",
"blocks": [
{
"t": "box",
"kind": "bluej",
"x": "Eine Methode mit dem Wort static können Sie ohne main-Methode ausprobieren: Rechtsklick auf den Kasten der Klasse und zum Beispiel `void zeigeRechnungsMenue()` wählen. Die Ausgabe erscheint im Terminalfenster."
}
]
}
],
"aufgaben": [
{
"id": "A1",
"nr": "1",
"tier": "basis",
"title": "Den Methodenkopf lesen",
"x": "Erklären Sie die Teile des Methodenkopfs `public static void zeigeFusszeile()`.",
"items": [
{
"id": "a",
"type": "open",
"lbl": "a",
"q": "void bedeutet:",
"sol": "Die Methode gibt keinen Wert zurück."
},
{
"id": "b",
"type": "open",
"lbl": "b",
"q": "zeigeFusszeile ist:",
"sol": "Das ist der Name der Methode."
},
{
"id": "c",
"type": "open",
"lbl": "c",
"q": "Die leeren runden Klammern bedeuten:",
"sol": "Die Methode braucht keine Werte für ihre Arbeit (sie hat keine Parameter)."
}
],
"solution": [
{
"t": "p",
"x": "a) Die Methode gibt keinen Wert zurück. b) Das ist der Name der Methode. c) Die Methode braucht keine Werte für ihre Arbeit (sie hat keine Parameter)."
}
]
},
{
"id": "A2",
"nr": "2",
"tier": "basis",
"title": "Ausgabe vorhersagen",
"x": "Schreiben Sie auf, was das Programm im Terminal ausgibt.",
"items": [
{
"id": "s1",
"type": "show",
"blocks": [
{
"t": "code",
"code": "public class Ablauf {\n\n    public static void zeigeTrennlinie() {\n        System.out.println(\"--------------------\");\n    }\n\n    public static void zeigeFirma() {\n        System.out.println(\"wheresoft GmbH\");\n    }\n\n    public static void main(String[] args) {\n        zeigeTrennlinie();\n        zeigeFirma();\n        zeigeTrennlinie();\n        System.out.println(\"Rechnung Nr. 1001\");\n        zeigeTrennlinie();\n    }\n}"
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
"t": "out",
"x": "--------------------\nwheresoft GmbH\n--------------------\nRechnung Nr. 1001\n--------------------"
},
{
"t": "p",
"x": "Erklärung: Die main-Methode wird von oben nach unten ausgeführt. Jeder Aufruf springt in die Methode und kehrt danach zurück. Die Methode zeigeTrennlinie() wird dreimal aufgerufen, obwohl sie nur einmal geschrieben wurde."
}
]
},
{
"id": "A3",
"nr": "3",
"tier": "basis",
"title": "Das Menü in BlueJ",
"x": "Legen Sie die Klasse Terminal an und tippen Sie das Beispiel aus dem Informationsteil ein. Haken Sie ab.",
"items": [
{
"id": "s1",
"type": "show",
"blocks": [
{
"t": "p",
"x": "☐ Das Programm startet über die main-Methode und zeigt das Menü."
}
]
},
{
"id": "s2",
"type": "show",
"blocks": [
{
"t": "p",
"x": "☐ Ich habe die Methode zeigeRechnungsMenue() zusätzlich direkt per Rechtsklick auf die Klasse aufgerufen."
}
]
},
{
"id": "s3",
"type": "show",
"blocks": [
{
"t": "p",
"x": "☐ Ich habe den Aufruf in der main-Methode ein zweites Mal eingefügt. Das Menü erscheint jetzt zweimal."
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
"x": "Kontrolle am Bildschirm. Nach dem zweiten Aufruf in der main-Methode erscheint das Menü zweimal hintereinander."
}
]
},
{
"id": "A4",
"nr": "4",
"tier": "standard",
"title": "Die Reihenfolge der Ausführung",
"x": "In welcher Reihenfolge werden die Zeilen 3, 6, 7 und 8 ausgeführt? Notieren Sie die Zeilennummern in der Reihenfolge der Ausführung und die Ausgabe des Programms.",
"items": [
{
"id": "s1",
"type": "bugs",
"lines": [
"public class Reihenfolge {",
"    public static void zeigeGruss() {",
"        System.out.println(\"Guten Tag!\");",
"    }",
"    public static void main(String[] args) {",
"        System.out.println(\"Start\");",
"        zeigeGruss();",
"        System.out.println(\"Ende\");",
"    }",
"}"
],
"errors": {
"6": "Fehler",
"7": "Fehler",
"3": "Fehler",
"8": "Fehler"
}
},
{
"id": "s2",
"type": "show",
"blocks": [
{
"t": "p",
"x": "Reihenfolge der Zeilen:"
}
]
},
{
"id": "f3",
"type": "open",
"q": ""
},
{
"id": "s4",
"type": "show",
"blocks": [
{
"t": "p",
"x": "Ausgabe:"
}
]
},
{
"id": "f5",
"type": "open",
"q": ""
}
],
"solution": [
{
"t": "p",
"x": "Reihenfolge der Zeilen: 6, 7, 3, 8. Ausgabe: Start, dann Guten Tag!, dann Ende (jeweils in einer eigenen Zeile). Erklärung: Das Programm beginnt in main (Zeile 6). In Zeile 7 springt es in die Methode zeigeGruss() und führt Zeile 3 aus. Danach kehrt es zurück und macht mit Zeile 8 weiter."
}
]
},
{
"id": "A5",
"nr": "5",
"tier": "standard",
"title": "Fehlersuche",
"x": "Das Programm enthält vier Fehler. Notieren Sie die Zeile, den Fehler und die Korrektur.",
"items": [
{
"id": "s1",
"type": "bugs",
"lines": [
"public class Menue {",
"    public static void main(String[] args) {",
"        zeigeKopf;",
"        zeigefusszeile();",
"        public static void zeigeKopf() {",
"            System.out.println(„wheresoft GmbH“);",
"        }",
"    }",
"    public static void zeigeFusszeile() {",
"        System.out.println(\"Vielen Dank!\");",
"    }",
"}"
],
"errors": {
"3": "Fehler",
"4": "Fehler",
"5|6|7": "Fehler",
"6": "Fehler"
}
},
{
"id": "f2",
"type": "code",
"q": ""
}
],
"solution": [
{
"t": "ul",
"items": [
"Zeile 3: Beim Aufruf fehlen die runden Klammern. Richtig: `zeigeKopf();`",
"Zeile 4: Der Name ist falsch geschrieben. Richtig: `zeigeFusszeile();` mit großem F.",
"Zeilen 5 bis 7: Die Methode zeigeKopf() steht innerhalb der main-Methode. Sie muss als eigener Codeblock hinter der schließenden Klammer von main stehen.",
"Zeile 6: Der Text steht in typografischen Anführungszeichen. Im Code sind nur gerade Anführungszeichen erlaubt."
]
},
{
"t": "code",
"code": "public class Menue {\n    public static void main(String[] args) {\n        zeigeKopf();\n        zeigeFusszeile();\n    }\n    public static void zeigeKopf() {\n        System.out.println(\"wheresoft GmbH\");\n    }\n    public static void zeigeFusszeile() {\n        System.out.println(\"Vielen Dank!\");\n    }\n}",
"out": "wheresoft GmbH\nVielen Dank!"
}
]
},
{
"id": "A6",
"nr": "6",
"tier": "standard",
"title": "Rechnungsdruck programmieren",
"x": "Schreiben Sie die Klasse Rechnungsdruck mit zwei eigenen Methoden und der main-Methode.",
"items": [
{
"id": "s1",
"type": "show",
"blocks": [
{
"t": "ul",
"items": [
"Die Methode zeigeKopf() gibt drei Zeilen aus: wheresoft GmbH, darunter Softwarehaus, darunter eine Linie aus 20 Minuszeichen.",
"Die Methode zeigeFusszeile() gibt zwei Zeilen aus: Zahlbar innerhalb von 14 Tagen. und Vielen Dank für Ihren Auftrag!",
"Die main-Methode druckt zwei Rechnungen nacheinander: Kopf, die Zeile Rechnung Nr. 1001, Fußzeile, danach Kopf, die Zeile Rechnung Nr. 1002, Fußzeile."
]
}
]
},
{
"id": "s2",
"type": "show",
"blocks": [
{
"t": "p",
"x": "Zählen Sie: Wie viele Ausgabezeilen hätten Sie ohne Methoden tippen müssen?"
}
]
},
{
"id": "f3",
"type": "code",
"q": ""
}
],
"solution": [
{
"t": "code",
"code": "public class Rechnungsdruck {\n\n    public static void zeigeKopf() {\n        System.out.println(\"wheresoft GmbH\");\n        System.out.println(\"Softwarehaus\");\n        System.out.println(\"--------------------\");\n    }\n\n    public static void zeigeFusszeile() {\n        System.out.println(\"Zahlbar innerhalb von 14 Tagen.\");\n        System.out.println(\"Vielen Dank für Ihren Auftrag!\");\n    }\n\n    public static void main(String[] args) {\n        zeigeKopf();\n        System.out.println(\"Rechnung Nr. 1001\");\n        zeigeFusszeile();\n\n        zeigeKopf();\n        System.out.println(\"Rechnung Nr. 1002\");\n        zeigeFusszeile();\n    }\n}",
"out": "wheresoft GmbH\nSoftwarehaus\n--------------------\nRechnung Nr. 1001\nZahlbar innerhalb von 14 Tagen.\nVielen Dank für Ihren Auftrag!\nwheresoft GmbH\nSoftwarehaus\n--------------------\nRechnung Nr. 1002\nZahlbar innerhalb von 14 Tagen.\nVielen Dank für Ihren Auftrag!"
},
{
"t": "p",
"x": "Ohne Methoden wären es 12 Ausgabezeilen (zweimal 3 plus 1 plus 2). Mit Methoden werden 5 Ausgabezeilen einmal geschrieben und wiederverwendet. Bei 100 Rechnungen wäre der Unterschied riesig. Außerdem muss eine Änderung am Kopf nur an einer Stelle gemacht werden."
}
]
},
{
"id": "A7",
"nr": "7",
"tier": "experte",
"title": "Eine Methode ruft eine Methode auf",
"x": "Notieren Sie die vollständige Ausgabe des Programms.",
"items": [
{
"id": "s1",
"type": "show",
"blocks": [
{
"t": "code",
"code": "public class Kette {\n\n    public static void zeigeTrennlinie() {\n        System.out.println(\"====================\");\n    }\n\n    public static void zeigeHauptmenue() {\n        zeigeTrennlinie();\n        System.out.println(\"1. Rechnungen\");\n        System.out.println(\"2. Kunden\");\n        zeigeTrennlinie();\n    }\n\n    public static void main(String[] args) {\n        System.out.println(\"wheresoft GmbH\");\n        zeigeHauptmenue();\n        System.out.println(\"Ihre Auswahl:\");\n    }\n}"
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
"t": "out",
"x": "wheresoft GmbH\n====================\n1. Rechnungen\n2. Kunden\n====================\nIhre Auswahl:"
},
{
"t": "p",
"x": "Erklärung: main ruft zeigeHauptmenue() auf. Diese Methode ruft selbst zweimal zeigeTrennlinie() auf. Nach jedem Aufruf kehrt das Programm genau an die Stelle zurück, von der es gekommen ist."
}
]
},
{
"id": "A8",
"nr": "8",
"tier": "experte",
"title": "Das Menü mit Eingabe",
"x": "Erweitern Sie die Klasse Terminal: Nach dem Menü liest das Programm mit dem Scanner eine ganze Zahl ein und gibt den Satz „Sie haben Punkt 2 gewählt.“ aus (mit der eingegebenen Zahl). Das Programm reagiert noch nicht unterschiedlich auf die Auswahl. Das lernen Sie auf Blatt M10.",
"items": [
{
"id": "code",
"type": "code",
"q": "Ihr Code (testen Sie ihn danach in BlueJ):"
}
],
"solution": [
{
"t": "code",
"code": "import java.util.Scanner;\n\npublic class Terminal {\n\n    public static void zeigeRechnungsMenue() {\n        System.out.println(\"Willkommen im Rechnungsverwaltungs-Menü\");\n        System.out.println(\"1. Neue Rechnung erstellen\");\n        System.out.println(\"2. Rechnung anzeigen\");\n        System.out.println(\"3. Rechnung bearbeiten\");\n        System.out.println(\"4. Rechnung löschen\");\n        System.out.println(\"5. Zurück zum Hauptmenü\");\n    }\n\n    public static void main(String[] args) {\n        Scanner scanner = new Scanner(System.in);\n        System.out.println(\"wheresoft GmbH\");\n        zeigeRechnungsMenue();\n        System.out.println(\"Bitte wählen Sie:\");\n        int auswahl = scanner.nextInt();\n        System.out.println(\"Sie haben Punkt \" + auswahl + \" gewählt.\");\n        scanner.close();\n    }\n}",
"out": "wheresoft GmbH\nWillkommen im Rechnungsverwaltungs-Menü\n1. Neue Rechnung erstellen\n2. Rechnung anzeigen\n3. Rechnung bearbeiten\n4. Rechnung löschen\n5. Zurück zum Hauptmenü\nBitte wählen Sie:\n> 2\nSie haben Punkt 2 gewählt."
}
]
}
],
"reflexion": {
"q": "Erklären Sie einer Mitschülerin oder einem Mitschüler, die oder der heute gefehlt hat, in zwei Sätzen: Wozu sind Methoden gut?",
"a": "Mögliche Antwort: Mit Methoden schreibt man Anweisungen nur einmal und kann sie beliebig oft aufrufen. Das Programm wird kürzer und übersichtlicher, und Änderungen müssen nur an einer Stelle gemacht werden."
},
"bild": {
"id": "IMG-12.1-M07-01",
"alt": "Eine Werkbank mit gleichen Werkzeugkästen.",
"prompt": "Flache Vektor-Illustration im freundlichen Lehrbuchstil, Pastellfarben (Gelb #FFF1A8, Hellblau #CFE3FF, Mintgrün #D3F2D9, Rosa #FFD6E2) mit Akzenten in Dunkelblau #2B3A8F, klare dunkle Konturen, leicht verspielt, heller Hintergrund (#FBFAF6). Ort: das helle Büro der wheresoft GmbH, eines kleinen Softwarehauses. Personen jugendlich bis jung erwachsen, divers, freundlich. Motiv: Eine Werkbank mit gleichen Werkzeugkästen. Ein Roboterarm holt immer wieder denselben Kasten mit einem Listen-Symbol (Menü) heraus, statt alles neu zu bauen. Kein Text, keine Buchstaben, keine Ziffern, keine Logos im Bild.",
"format": "16:9, mindestens 1600 × 900 Pixel"
},
"einstiegLsg": [
{
"t": "p",
"x": "**a)** `scanner.nextLine();` Es räumt das Zeilenende weg, das nach nextInt() im Eingabespeicher liegen bleibt. b) 12.5 (mit Punkt). c) main."
}
]
};
