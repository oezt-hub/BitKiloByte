window.CONTENT = window.CONTENT || {};
window.CONTENT["12.1-M06"] = {
"auto": true,
"situation": "Die Buchhaltung der wheresoft GmbH testet Ihre Eingabeprogramme und meldet zwei Probleme: „Das Programm überspringt einfach den Empfänger!“ und „Wenn ich 12.5 eintippe, stürzt alles ab!“ Sie gehen beiden Meldungen auf den Grund.",
"ziel": "Am Ende der Stunde können Sie den Scanner sicher einsetzen: importieren, Text und Zahlen einlesen, die Falle nach nextInt() vermeiden, Kommazahlen richtig eingeben und den Scanner schließen.",
"einstieg": [
{
"id": "a",
"type": "open",
"lbl": "a",
"q": "Schreiben Sie die Zeile auf, die ein Objekt der Klasse Rechnung mit der Nummer 1001, dem Empfänger Bäckerei Sonnenschein und dem Betrag 150.0 erzeugt."
},
{
"id": "b",
"type": "open",
"lbl": "b",
"q": "Was ist die Aufgabe eines Konstruktors?"
},
{
"id": "c",
"type": "open",
"lbl": "c",
"q": "Welche Scanner-Methode liest eine ganze Zahl? Welche liest einen Text?"
}
],
"info": [
{
"title": "Der Scanner-Spickzettel",
"blocks": [
{
"t": "code",
"code": "import java.util.Scanner;                           // 1. importieren (ganz oben)\n\npublic class Spickzettel {\n    public static void main(String[] args) {\n        Scanner scanner = new Scanner(System.in);   // 2. Scanner-Objekt erzeugen (einmal)\n\n        System.out.println(\"Firma:\");\n        String firma = scanner.nextLine();          // 3. Text einlesen\n        System.out.println(\"Menge:\");\n        int menge = scanner.nextInt();              // 3. ganze Zahl einlesen\n        System.out.println(\"Preis:\");\n        double preis = scanner.nextDouble();        // 3. Kommazahl einlesen\n\n        System.out.println(firma + \": \" + menge + \" Stück zu \" + preis + \" Euro\");\n        scanner.close();                            // 4. am Ende schließen (einmal)\n    }\n}",
"out": "Firma:\n> Blumenhaus Tulpe\nMenge:\n> 3\nPreis:\n> 59,5\nBlumenhaus Tulpe: 3 Stück zu 59.5 Euro"
}
]
},
{
"title": "Stolperfalle 1: Nach einer Zahl folgt ein Text",
"blocks": [
{
"t": "p",
"x": "Dieses Programm sieht richtig aus, funktioniert aber nicht:"
},
{
"t": "code",
"code": "import java.util.Scanner;\n\npublic class Falle {\n    public static void main(String[] args) {\n        Scanner scanner = new Scanner(System.in);\n        System.out.println(\"Rechnungsnummer:\");\n        int nummer = scanner.nextInt();\n        System.out.println(\"Empfänger:\");\n        String empfaenger = scanner.nextLine();\n        System.out.println(\"Rechnung \" + nummer + \" an \" + empfaenger);\n        scanner.close();\n    }\n}",
"out": "Rechnungsnummer:\n> 1001\nEmpfänger:\nRechnung 1001 an"
},
{
"t": "p",
"x": "Das Programm wartet nicht auf den Empfänger. **Warum?**"
},
{
"t": "ul",
"items": [
"Sie tippen 1001 und drücken die Eingabetaste. Im Eingabespeicher des Computers liegen jetzt die Zeichen `1001` und dahinter das unsichtbare Zeichen für das Zeilenende. Wir schreiben dafür ↵.",
"`nextInt()` nimmt nur die Zahl 1001 aus dem Speicher. Das Zeilenende ↵ bleibt liegen.",
"`nextLine()` liest alles bis zum nächsten Zeilenende. Es findet sofort das liegen gebliebene ↵ und liefert einen leeren Text."
]
},
{
"t": "p",
"x": "**Die Lösung:** Nach nextInt() wird ein zusätzliches nextLine() aufgerufen. Es räumt das Zeilenende weg."
},
{
"t": "code",
"code": "Scanner scanner = new Scanner(System.in);\nSystem.out.println(\"Rechnungsnummer:\");\nint nummer = scanner.nextInt();\nscanner.nextLine();                    // Zeilenende wegräumen\nSystem.out.println(\"Empfänger:\");\nString empfaenger = scanner.nextLine();"
},
{
"t": "box",
"kind": "merke",
"x": "Folgt auf nextInt() oder nextDouble() ein nextLine(), dann gehört dazwischen ein zusätzliches `scanner.nextLine();`."
}
]
},
{
"title": "Stolperfalle 2: Komma oder Punkt?",
"blocks": [
{
"t": "p",
"x": "Der Scanner richtet sich nach der Spracheinstellung des Computers. Unsere Schulrechner sind auf Deutsch eingestellt. Deshalb gilt:"
},
{
"t": "table",
"head": [
"**Wo?**",
"**Schreibweise**",
"**Beispiel**"
],
"rows": [
[
"im Programmcode",
"immer Punkt",
"`double preis = 12.5;`"
],
[
"Eingabe über die Tastatur bei nextDouble()",
"Komma",
"12,5"
],
[
"Ausgabe mit println",
"Punkt",
"12.5"
]
]
},
{
"t": "p",
"x": "Tippt jemand 12.5 mit Punkt ein, bricht das Programm mit der Meldung InputMismatchException ab. Eine ganze Zahl wie 12 dürfen Sie bei nextDouble() eingeben. Daraus wird 12.0."
},
{
"t": "box",
"kind": "tipp",
"x": "Damit ein Programm auf jedem Computer das deutsche Komma erwartet, kann man es fest einstellen. Oben wird zusätzlich `import java.util.Locale;` geschrieben und nach dem Erzeugen des Scanners die Zeile `scanner.useLocale(Locale.GERMANY);` ergänzt."
}
]
},
{
"title": "Den Scanner schließen",
"blocks": [
{
"t": "ul",
"items": [
"`scanner.close();` steht genau einmal, ganz am Ende der main-Methode.",
"Nach dem Schließen kann das Programm nichts mehr einlesen. Ein weiterer Aufruf führt zur Meldung IllegalStateException: Scanner closed.",
"In einem Programm gibt es nur ein Scanner-Objekt. Es wird für alle Eingaben benutzt."
]
},
{
"t": "box",
"kind": "bluej",
"x": "Wartet ein Programm noch auf eine Eingabe, können Sie es nicht neu starten. Geben Sie den fehlenden Wert ein oder beenden Sie das Programm: Rechtsklick auf den rot-weiß gestreiften Arbeitsbalken unten rechts im Hauptfenster und die Java-Maschine zurücksetzen."
}
]
}
],
"aufgaben": [
{
"id": "A1",
"nr": "1",
"tier": "basis",
"title": "Der Spickzettel-Check",
"x": "In diesem Programm sind drei Dinge falsch oder vergessen. Notieren Sie die Fehler und die Korrektur.",
"items": [
{
"id": "s1",
"type": "bugs",
"lines": [
"public class Bestellung {",
"    public static void main(String[] args) {",
"        Scanner scanner = new Scanner();",
"        System.out.println(\"Artikel:\");",
"        String artikel = scanner.nextline();",
"        System.out.println(\"Bestellt: \" + artikel);",
"        scanner.close();",
"    }",
"}"
],
"errors": {
"1": "Fehler",
"3": "Fehler",
"5": "Fehler"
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
"Vor Zeile 1 fehlt `import java.util.Scanner;`.",
"Zeile 3: In den Klammern fehlt System.in. Richtig: `new Scanner(System.in)`.",
"Zeile 5: Die Methode heißt nextLine() mit großem L."
]
},
{
"t": "code",
"code": "import java.util.Scanner;\n\npublic class Bestellung {\n    public static void main(String[] args) {\n        Scanner scanner = new Scanner(System.in);\n        System.out.println(\"Artikel:\");\n        String artikel = scanner.nextLine();\n        System.out.println(\"Bestellt: \" + artikel);\n        scanner.close();\n    }\n}"
}
]
},
{
"id": "A2",
"nr": "2",
"tier": "basis",
"title": "Den Eingabespeicher verfolgen",
"x": "Ein Programm enthält diese drei Zeilen. Die Benutzerin tippt nacheinander ein: 5 ↵, dann Köln ↵, dann Getränke Quelle ↵.",
"items": [
{
"id": "s1",
"type": "show",
"blocks": [
{
"t": "code",
"code": "int menge = scanner.nextInt();\nString ort = scanner.nextLine();\nString firma = scanner.nextLine();"
}
]
},
{
"id": "a",
"type": "field",
"lbl": "a",
"q": "Welcher Wert steht in menge?",
"sol": "5",
"num": 5.0
},
{
"id": "b",
"type": "field",
"lbl": "b",
"q": "Welcher Wert steht in ort?",
"sol": "ein leerer Text",
"accept": [
"ein leerer Text"
]
},
{
"id": "c",
"type": "field",
"lbl": "c",
"q": "Welcher Wert steht in firma?",
"sol": "Köln",
"accept": [
"Köln"
]
},
{
"id": "d",
"type": "code",
"lbl": "d",
"q": "Was passiert mit der Eingabe Getränke Quelle?",
"sol": "Die Eingabe wird nicht mehr gelesen, weil das Programm schon alle drei Einlese-Anweisungen ausgeführt hat. Erklärung: nextInt() nimmt nur die 5. Das erste nextLine() findet sofort das liegen gebliebene Zeilenende und liefert einen leeren Text. Das zweite nextLine() liest die nächste Zeile, also Köln. Nachweis:"
}
],
"solution": [
{
"t": "p",
"x": "a) 5, b) ein leerer Text, c) Köln, d) Die Eingabe wird nicht mehr gelesen, weil das Programm schon alle drei Einlese-Anweisungen ausgeführt hat. Erklärung: nextInt() nimmt nur die 5. Das erste nextLine() findet sofort das liegen gebliebene Zeilenende und liefert einen leeren Text. Das zweite nextLine() liest die nächste Zeile, also Köln. Nachweis:"
},
{
"t": "code",
"code": "Scanner scanner = new Scanner(System.in);\nint menge = scanner.nextInt();\nString ort = scanner.nextLine();\nString firma = scanner.nextLine();\nSystem.out.println(\"menge = [\" + menge + \"], ort = [\" + ort + \"], firma = [\" + firma + \"]\");"
},
{
"t": "p",
"x": "**Kontrollausgabe (Werte in eckigen Klammern):**\n`menge = [5], ort = [], firma = [Köln]`"
}
]
},
{
"id": "A3",
"nr": "3",
"tier": "basis",
"title": "Das Programm reparieren",
"x": "Tippen Sie das Programm Falle aus dem Informationsteil in BlueJ ein. Probieren Sie zuerst den Fehler aus. Ergänzen Sie dann die fehlende Zeile. Testen Sie mit der Rechnungsnummer 1001 und dem Empfänger Bäckerei Sonnenschein. Die letzte Zeile muss lauten:",
"items": [
{
"id": "s1",
"type": "show",
"blocks": [
{
"t": "out",
"x": "Rechnung 1001 an Bäckerei Sonnenschein"
}
]
},
{
"id": "code",
"type": "code",
"q": "Ihr Code (testen Sie ihn danach in BlueJ):"
}
],
"solution": [
{
"t": "code",
"code": "import java.util.Scanner;\n\npublic class Falle {\n    public static void main(String[] args) {\n        Scanner scanner = new Scanner(System.in);\n        System.out.println(\"Rechnungsnummer:\");\n        int nummer = scanner.nextInt();\n        scanner.nextLine();                         // Zeilenende wegräumen\n        System.out.println(\"Empfänger:\");\n        String empfaenger = scanner.nextLine();\n        System.out.println(\"Rechnung \" + nummer + \" an \" + empfaenger);\n        scanner.close();\n    }\n}",
"out": "Rechnungsnummer:\n> 1001\nEmpfänger:\n> Bäckerei Sonnenschein\nRechnung 1001 an Bäckerei Sonnenschein"
}
]
},
{
"id": "A4",
"nr": "4",
"tier": "standard",
"title": "Komma oder Punkt?",
"x": "Entscheiden Sie für unsere Schulrechner: Funktioniert das oder gibt es einen Fehler? Begründen Sie in Stichworten.",
"items": [
{
"id": "a",
"type": "open",
"lbl": "a",
"q": "im Programmcode: `double preis = 12,5;`"
},
{
"id": "b",
"type": "open",
"lbl": "b",
"q": "Eingabe 12,5 bei `scanner.nextDouble()`"
},
{
"id": "c",
"type": "open",
"lbl": "c",
"q": "Eingabe 12.5 bei `scanner.nextDouble()`"
},
{
"id": "d",
"type": "open",
"lbl": "d",
"q": "Eingabe 12 bei `scanner.nextDouble()`"
}
],
"solution": [
{
"t": "ul",
"items": [
"a) Fehler. Im Programmcode steht bei Kommazahlen immer ein Punkt: 12.5.",
"b) Funktioniert. Bei deutscher Spracheinstellung erwartet der Scanner das Komma. Gespeichert wird 12.5.",
"c) Fehler. Das Programm bricht mit InputMismatchException ab, weil der Punkt bei deutscher Einstellung kein Dezimaltrennzeichen ist.",
"d) Funktioniert. Aus der ganzen Zahl 12 wird die Kommazahl 12.0."
]
}
]
},
{
"id": "A5",
"nr": "5",
"tier": "standard",
"title": "Eine Rechnung über die Tastatur erfassen",
"x": "Verwenden Sie die Klasse Rechnung mit dem Konstruktor aus der letzten Stunde. Schreiben Sie die main-Methode in der Klasse Rechnung neu: Das Programm liest die Rechnungsnummer (ganze Zahl), den Empfänger (Text) und den Betrag (Kommazahl) ein. Mit diesen Werten erzeugt es ein Rechnungs-Objekt und gibt dessen Daten aus. Denken Sie an beide Stolperfallen. Ein Programmlauf soll so aussehen:",
"items": [
{
"id": "s1",
"type": "show",
"blocks": [
{
"t": "out",
"x": "Rechnungsnummer:\n> 1001\nEmpfänger:\n> Bäckerei Sonnenschein\nBetrag in Euro:\n> 150,5\nRechnung 1001 an Bäckerei Sonnenschein über 150.5 Euro"
}
]
},
{
"id": "code",
"type": "code",
"q": "Ihr Code (testen Sie ihn danach in BlueJ):"
}
],
"solution": [
{
"t": "code",
"code": "import java.util.Scanner;\n\npublic class Rechnung {\n    private int rechnungsnummer;\n    private String empfaenger;\n    private double rechnungsbetrag;\n    private boolean bezahlt;\n\n    public Rechnung(int nummer, String name, double betrag) {\n        this.rechnungsnummer = nummer;\n        this.empfaenger = name;\n        this.rechnungsbetrag = betrag;\n        this.bezahlt = false;\n    }\n\n    public static void main(String[] args) {\n        Scanner scanner = new Scanner(System.in);\n\n        System.out.println(\"Rechnungsnummer:\");\n        int nummer = scanner.nextInt();\n        scanner.nextLine();                         // Zeilenende wegräumen\n        System.out.println(\"Empfänger:\");\n        String name = scanner.nextLine();\n        System.out.println(\"Betrag in Euro:\");\n        double betrag = scanner.nextDouble();\n\n        Rechnung r1 = new Rechnung(nummer, name, betrag);\n\n        System.out.println(\"Rechnung \" + r1.rechnungsnummer + \" an \" + r1.empfaenger\n                + \" über \" + r1.rechnungsbetrag + \" Euro\");\n        scanner.close();\n    }\n}",
"out": "Rechnungsnummer:\n> 1001\nEmpfänger:\n> Bäckerei Sonnenschein\nBetrag in Euro:\n> 150,5\nRechnung 1001 an Bäckerei Sonnenschein über 150.5 Euro"
},
{
"t": "p",
"x": "Erklärung: Die eingelesenen Werte stehen zuerst in den Variablen nummer, name und betrag. Diese Variablen werden als Argumente an den Konstruktor übergeben. Das zusätzliche nextLine() steht direkt nach nextInt(), weil danach ein Text gelesen wird."
}
]
},
{
"id": "A6",
"nr": "6",
"tier": "standard",
"title": "Zeilen sortieren",
"x": "Bringen Sie die Zeilen in eine sinnvolle Reihenfolge. Notieren Sie die Buchstaben.",
"items": [
{
"id": "s1",
"type": "show",
"blocks": [
{
"t": "code",
"code": "A   String ort = scanner.nextLine();\nB   scanner.close();\nC   int kundennummer = scanner.nextInt();\nD   Scanner scanner = new Scanner(System.in);\nE   scanner.nextLine();\nF   System.out.println(\"Kunde \" + kundennummer + \" aus \" + ort);"
}
]
},
{
"id": "s2",
"type": "show",
"blocks": [
{
"t": "p",
"x": "Richtige Reihenfolge:"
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
"x": "D, C, E, A, F, B. Erklärung: Erst wird der Scanner erzeugt, dann die Zahl gelesen, dann das Zeilenende weggeräumt, dann der Text gelesen. Die Ausgabe folgt nach der Eingabe, geschlossen wird am Ende."
}
]
},
{
"id": "A7",
"nr": "7",
"tier": "experte",
"title": "Zwei Rechnungen erfassen",
"x": "Erweitern Sie Ihr Programm aus Aufgabe 5: Es erfasst nacheinander zwei Rechnungen und erzeugt zwei Objekte. Am Ende gibt es die Summe beider Rechnungsbeträge aus. Überlegen Sie genau, an welchen Stellen das zusätzliche nextLine() nötig ist. Testen Sie mit 1001, Bäckerei Sonnenschein, 150,5 und 1002, Zweirad Kettenblatt, 89,5. Die letzte Zeile lautet dann:",
"items": [
{
"id": "s1",
"type": "show",
"blocks": [
{
"t": "out",
"x": "Summe: 240.0 Euro"
}
]
},
{
"id": "code",
"type": "code",
"q": "Ihr Code (testen Sie ihn danach in BlueJ):"
}
],
"solution": [
{
"t": "p",
"x": "Die main-Methode der Klasse Rechnung:"
},
{
"t": "code",
"code": "import java.util.Scanner;\n\npublic class Rechnung {\n    private int rechnungsnummer;\n    private String empfaenger;\n    private double rechnungsbetrag;\n    private boolean bezahlt;\n\n    public Rechnung(int nummer, String name, double betrag) {\n        this.rechnungsnummer = nummer;\n        this.empfaenger = name;\n        this.rechnungsbetrag = betrag;\n        this.bezahlt = false;\n    }\n\n    public static void main(String[] args) {\n        Scanner scanner = new Scanner(System.in);\n\n        System.out.println(\"Rechnungsnummer:\");\n        int nummer1 = scanner.nextInt();\n        scanner.nextLine();                         // nach der Zahl folgt ein Text\n        System.out.println(\"Empfänger:\");\n        String name1 = scanner.nextLine();\n        System.out.println(\"Betrag in Euro:\");\n        double betrag1 = scanner.nextDouble();\n        Rechnung r1 = new Rechnung(nummer1, name1, betrag1);\n\n        System.out.println(\"Rechnungsnummer:\");\n        int nummer2 = scanner.nextInt();            // Zahl nach Zahl: kein Problem\n        scanner.nextLine();                         // nach der Zahl folgt wieder ein Text\n        System.out.println(\"Empfänger:\");\n        String name2 = scanner.nextLine();\n        System.out.println(\"Betrag in Euro:\");\n        double betrag2 = scanner.nextDouble();\n        Rechnung r2 = new Rechnung(nummer2, name2, betrag2);\n\n        double summe = r1.rechnungsbetrag + r2.rechnungsbetrag;\n        System.out.println(\"Summe: \" + summe + \" Euro\");\n        scanner.close();\n    }\n}",
"out": "Rechnungsnummer:\n> 1001\nEmpfänger:\n> Bäckerei Sonnenschein\nBetrag in Euro:\n> 150,5\nRechnungsnummer:\n> 1002\nEmpfänger:\n> Zweirad Kettenblatt\nBetrag in Euro:\n> 89,5\nSumme: 240.0 Euro"
},
{
"t": "p",
"x": "Erklärung: Das zusätzliche nextLine() ist zweimal nötig, jeweils zwischen der Rechnungsnummer und dem Empfänger. Zwischen dem ersten Betrag und der zweiten Rechnungsnummer ist es nicht nötig, weil nextInt() ein liegen gebliebenes Zeilenende selbst überspringt."
}
]
},
{
"id": "A8",
"nr": "8",
"tier": "experte",
"title": "Zu früh geschlossen",
"x": "Verschieben Sie in einem Ihrer Programme die Zeile `scanner.close();` direkt hinter die erste Eingabe und starten Sie das Programm.",
"items": [
{
"id": "a",
"type": "open",
"lbl": "a",
"q": "Notieren Sie die Fehlermeldung.",
"sol": "java.lang.IllegalStateException: Scanner closed."
},
{
"id": "b",
"type": "open",
"lbl": "b",
"q": "Formulieren Sie eine Regel für die Zeile scanner.close().",
"sol": "Die Zeile scanner.close() steht genau einmal als letzte Anweisung der main-Methode, nach der letzten Eingabe. Nachweis:"
}
],
"solution": [
{
"t": "p",
"x": "a) java.lang.IllegalStateException: Scanner closed. b) Die Zeile scanner.close() steht genau einmal als letzte Anweisung der main-Methode, nach der letzten Eingabe. Nachweis:"
},
{
"t": "code",
"code": "Scanner scanner = new Scanner(System.in);\nString erste = scanner.nextLine();\nscanner.close();\nString zweite = scanner.nextLine();      // führt zum Abbruch"
}
]
}
],
"reflexion": {
"q": "Kreuzen Sie an, wie sicher Sie sich jetzt fühlen. Notieren Sie darunter, was Sie noch einmal üben möchten.",
"a": "Individuelle Lösung. Wer das dritte Kästchen nicht ankreuzt, bearbeitet Aufgabe 4 noch einmal am Rechner.",
"blocks": [
{
"t": "p",
"x": "☐ Ich kann den Scanner ohne Vorlage importieren, erzeugen und schließen."
},
{
"t": "p",
"x": "☐ Ich weiß, wann das zusätzliche nextLine() nötig ist."
},
{
"t": "p",
"x": "☐ Ich weiß, wann ich ein Komma und wann ich einen Punkt schreiben muss."
}
]
},
"bild": {
"id": "IMG-12.1-M06-01",
"alt": "Zwei Entwickler untersuchen mit einer großen Lupe einen Computer, aus dem eine kleine Warnwolke steigt.",
"prompt": "Flache Vektor-Illustration im freundlichen Lehrbuchstil, Pastellfarben (Gelb #FFF1A8, Hellblau #CFE3FF, Mintgrün #D3F2D9, Rosa #FFD6E2) mit Akzenten in Dunkelblau #2B3A8F, klare dunkle Konturen, leicht verspielt, heller Hintergrund (#FBFAF6). Ort: das helle Büro der wheresoft GmbH, eines kleinen Softwarehauses. Personen jugendlich bis jung erwachsen, divers, freundlich. Motiv: Zwei Entwickler untersuchen mit einer großen Lupe einen Computer, aus dem eine kleine Warnwolke steigt. Auf einem Klebezettel stehen nur ein großes Komma und ein großer Punkt nebeneinander. Kein Text, keine Buchstaben, keine Ziffern, keine Logos im Bild.",
"format": "16:9, mindestens 1600 × 900 Pixel"
},
"einstiegLsg": [
{
"t": "p",
"x": "**a)** `Rechnung r1 = new Rechnung(1001, \"Bäckerei Sonnenschein\", 150.0);` b) Er wird beim Erzeugen eines Objekts ausgeführt und gibt den Attributen ihre Anfangswerte. c) nextInt() liest eine ganze Zahl, nextLine() liest einen Text."
}
]
};
