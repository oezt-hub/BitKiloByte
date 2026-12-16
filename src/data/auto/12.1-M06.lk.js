window.LEHRKRAFT = window.LEHRKRAFT || {};
window.LEHRKRAFT["12.1-M06"] = {
"auto": true,
"ablauf": [
{
"l": "Wiederholungseinstieg",
"m": 10,
"so": "Einzelarbeit / Partnerarbeit",
"x": "Konstruktor und Scanner-Methoden."
},
{
"l": "Problemaufriss",
"m": 15,
"so": "Plenum / Einzelarbeit",
"x": "Das Programm Falle am Beamer starten. Die Lernenden vermuten die Ursache. Den Eingabespeicher an der Tafel zeichnen: 1 0 0 1 ↵."
},
{
"l": "Information",
"m": 15,
"so": "Plenum",
"x": "Spickzettel, Lösung mit zusätzlichem nextLine(), Tabelle Komma und Punkt, Regeln für close()."
},
{
"l": "Arbeitsphase",
"m": 40,
"so": "Einzelarbeit / Partnerarbeit",
"x": "Basis, dann Aufgabe 5 als Kern der Stunde."
},
{
"l": "Sicherung und Reflexion",
"m": 10,
"so": "Plenum",
"x": "Checkliste ankreuzen, Aufgabe 6 gemeinsam."
}
],
"qa": [],
"pool": [
{
"id": "12.1-M06-A1",
"afb": "I",
"p": 10,
"type": "open",
"q": "**Der Spickzettel-Check**. In diesem Programm sind drei Dinge falsch oder vergessen. Notieren Sie die Fehler und die Korrektur.",
"loesung": "Siehe Lösung im Blatt.",
"eh": [
{
"p": 6,
"x": "vollständig und fachlich richtig (siehe Lösung)"
},
{
"p": 4,
"x": "vollständig und fachlich richtig (siehe Lösung)"
}
],
"space": 100,
"auto": true,
"code": "public class Bestellung {\n    public static void main(String[] args) {\n        Scanner scanner = new Scanner();\n        System.out.println(\"Artikel:\");\n        String artikel = scanner.nextline();\n        System.out.println(\"Bestellt: \" + artikel);\n        scanner.close();\n    }\n}",
"lines": false,
"lcode": "import java.util.Scanner;\n\npublic class Bestellung {\n    public static void main(String[] args) {\n        Scanner scanner = new Scanner(System.in);\n        System.out.println(\"Artikel:\");\n        String artikel = scanner.nextLine();\n        System.out.println(\"Bestellt: \" + artikel);\n        scanner.close();\n    }\n}"
},
{
"id": "12.1-M06-A2",
"afb": "I",
"p": 7,
"type": "open",
"q": "**Den Eingabespeicher verfolgen**. Ein Programm enthält diese drei Zeilen. Die Benutzerin tippt nacheinander ein: 5 ↵, dann Köln ↵, dann Getränke Quelle ↵.\na) Welcher Wert steht in menge?\nb) Welcher Wert steht in ort?\nc) Welcher Wert steht in firma?\nd) Was passiert mit der Eingabe Getränke Quelle?",
"loesung": "a) 5, b) ein leerer Text, c) Köln, d) Die Eingabe wird nicht mehr gelesen, weil das Programm schon alle drei Einlese-Anweisungen ausgeführt hat. Erklärung: nextInt() nimmt nur die 5. Das erste nextLine() findet sofort das liegen gebliebene Zeilenende und liefert einen leeren Text. Das zweite nextLine() liest die nächste Zeile, also Köln. Nachweis: **Kontrollausgabe (Werte in eckigen Klammern):**\n`menge = [5], ort = [], firma = [Köln]`",
"eh": [
{
"p": 1,
"x": "a) 5"
},
{
"p": 1,
"x": "b) ein leerer Text"
},
{
"p": 1,
"x": "c) Köln"
},
{
"p": 4,
"x": "d) Die Eingabe wird nicht mehr gelesen, weil das Programm schon alle drei Einlese-Anweisungen ausgeführt hat. Erklärung: nextInt() nimmt nur die 5. Das erste nextLine() findet sofort das liegen gebliebene Zeilenende und liefert einen leeren Text. Das zweite nextLine() liest die nächste Zeile, also Köln. Nachweis:"
}
],
"space": 160,
"auto": true,
"code": "int menge = scanner.nextInt();\nString ort = scanner.nextLine();\nString firma = scanner.nextLine();",
"lines": false,
"lcode": "Scanner scanner = new Scanner(System.in);\nint menge = scanner.nextInt();\nString ort = scanner.nextLine();\nString firma = scanner.nextLine();\nSystem.out.println(\"menge = [\" + menge + \"], ort = [\" + ort + \"], firma = [\" + firma + \"]\");"
},
{
"id": "12.1-M06-A3",
"afb": "I",
"p": 4,
"type": "open",
"q": "**Das Programm reparieren**. Tippen Sie das Programm Falle aus dem Informationsteil in BlueJ ein. Probieren Sie zuerst den Fehler aus. Ergänzen Sie dann die fehlende Zeile. Testen Sie mit der Rechnungsnummer 1001 und dem Empfänger Bäckerei Sonnenschein. Die letzte Zeile muss lauten:\nIhr Code (testen Sie ihn danach in BlueJ):",
"loesung": "Siehe Lösung im Blatt.",
"eh": [
{
"p": 4,
"x": "vollständig und fachlich richtig (siehe Lösung)"
}
],
"space": 70,
"auto": true,
"lcode": "import java.util.Scanner;\n\npublic class Falle {\n    public static void main(String[] args) {\n        Scanner scanner = new Scanner(System.in);\n        System.out.println(\"Rechnungsnummer:\");\n        int nummer = scanner.nextInt();\n        scanner.nextLine();                         // Zeilenende wegräumen\n        System.out.println(\"Empfänger:\");\n        String empfaenger = scanner.nextLine();\n        System.out.println(\"Rechnung \" + nummer + \" an \" + empfaenger);\n        scanner.close();\n    }\n}"
},
{
"id": "12.1-M06-A4",
"afb": "II",
"p": 4,
"type": "open",
"q": "**Komma oder Punkt?**. Entscheiden Sie für unsere Schulrechner: Funktioniert das oder gibt es einen Fehler? Begründen Sie in Stichworten.\na) im Programmcode: `double preis = 12,5;`\nb) Eingabe 12,5 bei `scanner.nextDouble()`\nc) Eingabe 12.5 bei `scanner.nextDouble()`\nd) Eingabe 12 bei `scanner.nextDouble()`",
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
},
{
"p": 1,
"x": "d) vollständig und fachlich richtig (siehe Lösung)"
}
],
"space": 160,
"auto": true
},
{
"id": "12.1-M06-A5",
"afb": "II",
"p": 4,
"type": "open",
"q": "**Eine Rechnung über die Tastatur erfassen**. Verwenden Sie die Klasse Rechnung mit dem Konstruktor aus der letzten Stunde. Schreiben Sie die main-Methode in der Klasse Rechnung neu: Das Programm liest die Rechnungsnummer (ganze Zahl), den Empfänger (Text) und den Betrag (Kommazahl) ein. Mit diesen Werten erzeugt es ein Rechnungs-Objekt und gibt dessen Daten aus. Denken Sie an beide Stolperfallen. Ein Programmlauf soll so aussehen:\nIhr Code (testen Sie ihn danach in BlueJ):",
"loesung": "Erklärung: Die eingelesenen Werte stehen zuerst in den Variablen nummer, name und betrag. Diese Variablen werden als Argumente an den Konstruktor übergeben. Das zusätzliche nextLine() steht direkt nach nextInt(), weil danach ein Text gelesen wird.",
"eh": [
{
"p": 4,
"x": "vollständig und fachlich richtig (siehe Lösung)"
}
],
"space": 70,
"auto": true,
"lcode": "import java.util.Scanner;\n\npublic class Rechnung {\n    private int rechnungsnummer;\n    private String empfaenger;\n    private double rechnungsbetrag;\n    private boolean bezahlt;\n\n    public Rechnung(int nummer, String name, double betrag) {\n        this.rechnungsnummer = nummer;\n        this.empfaenger = name;\n        this.rechnungsbetrag = betrag;\n        this.bezahlt = false;\n    }\n\n    public static void main(String[] args) {\n        Scanner scanner = new Scanner(System.in);\n\n        System.out.println(\"Rechnungsnummer:\");\n        int nummer = scanner.nextInt();\n        scanner.nextLine();                         // Zeilenende wegräumen\n        System.out.println(\"Empfänger:\");\n        String name = scanner.nextLine();\n        System.out.println(\"Betrag in Euro:\");\n        double betrag = scanner.nextDouble();\n\n        Rechnung r1 = new Rechnung(nummer, name, betrag);\n\n        System.out.println(\"Rechnung \" + r1.rechnungsnummer + \" an \" + r1.empfaenger\n                + \" über \" + r1.rechnungsbetrag + \" Euro\");\n        scanner.close();\n    }\n}"
},
{
"id": "12.1-M06-A6",
"afb": "II",
"p": 1,
"type": "open",
"q": "**Zeilen sortieren**. Bringen Sie die Zeilen in eine sinnvolle Reihenfolge. Notieren Sie die Buchstaben. Richtige Reihenfolge:",
"loesung": "D, C, E, A, F, B. Erklärung: Erst wird der Scanner erzeugt, dann die Zahl gelesen, dann das Zeilenende weggeräumt, dann der Text gelesen. Die Ausgabe folgt nach der Eingabe, geschlossen wird am Ende.",
"eh": [
{
"p": 1,
"x": "vollständig und fachlich richtig (siehe Lösung)"
}
],
"space": 70,
"auto": true,
"code": "A   String ort = scanner.nextLine();\nB   scanner.close();\nC   int kundennummer = scanner.nextInt();\nD   Scanner scanner = new Scanner(System.in);\nE   scanner.nextLine();\nF   System.out.println(\"Kunde \" + kundennummer + \" aus \" + ort);",
"lines": false
},
{
"id": "12.1-M06-A7",
"afb": "III",
"p": 4,
"type": "open",
"q": "**Zwei Rechnungen erfassen**. Erweitern Sie Ihr Programm aus Aufgabe 5: Es erfasst nacheinander zwei Rechnungen und erzeugt zwei Objekte. Am Ende gibt es die Summe beider Rechnungsbeträge aus. Überlegen Sie genau, an welchen Stellen das zusätzliche nextLine() nötig ist. Testen Sie mit 1001, Bäckerei Sonnenschein, 150,5 und 1002, Zweirad Kettenblatt, 89,5. Die letzte Zeile lautet dann:\nIhr Code (testen Sie ihn danach in BlueJ):",
"loesung": "Die main-Methode der Klasse Rechnung: Erklärung: Das zusätzliche nextLine() ist zweimal nötig, jeweils zwischen der Rechnungsnummer und dem Empfänger. Zwischen dem ersten Betrag und der zweiten Rechnungsnummer ist es nicht nötig, weil nextInt() ein liegen gebliebenes Zeilenende selbst überspringt.",
"eh": [
{
"p": 4,
"x": "vollständig und fachlich richtig (siehe Lösung)"
}
],
"space": 70,
"auto": true,
"lcode": "import java.util.Scanner;\n\npublic class Rechnung {\n    private int rechnungsnummer;\n    private String empfaenger;\n    private double rechnungsbetrag;\n    private boolean bezahlt;\n\n    public Rechnung(int nummer, String name, double betrag) {\n        this.rechnungsnummer = nummer;\n        this.empfaenger = name;\n        this.rechnungsbetrag = betrag;\n        this.bezahlt = false;\n    }\n\n    public static void main(String[] args) {\n        Scanner scanner = new Scanner(System.in);\n\n        System.out.println(\"Rechnungsnummer:\");\n        int nummer1 = scanner.nextInt();\n        scanner.nextLine();                         // nach der Zahl folgt ein Text\n        System.out.println(\"Empfänger:\");\n        String name1 = scanner.nextLine();\n        System.out.println(\"Betrag in Euro:\");\n        double betrag1 = scanner.nextDouble();\n        Rechnung r1 = new Rechnung(nummer1, name1, betrag1);\n\n        System.out.println(\"Rechnungsnummer:\");\n        int nummer2 = scanner.nextInt();            // Zahl nach Zahl: kein Problem\n        scanner.nextLine();                         // nach der Zahl folgt wieder ein Text\n        System.out.println(\"Empfänger:\");\n        String name2 = scanner.nextLine();\n        System.out.println(\"Betrag in Euro:\");\n        double betrag2 = scanner.nextDouble();\n        Rechnung r2 = new Rechnung(nummer2, name2, betrag2);\n\n        double summe = r1.rechnungsbetrag + r2.rechnungsbetrag;\n        System.out.println(\"Summe: \" + summe + \" Euro\");\n        scanner.close();\n    }\n}"
},
{
"id": "12.1-M06-A8",
"afb": "III",
"p": 2,
"type": "open",
"q": "**Zu früh geschlossen**. Verschieben Sie in einem Ihrer Programme die Zeile `scanner.close();` direkt hinter die erste Eingabe und starten Sie das Programm.\na) Notieren Sie die Fehlermeldung.\nb) Formulieren Sie eine Regel für die Zeile scanner.close().",
"loesung": "a) java.lang.IllegalStateException: Scanner closed. b) Die Zeile scanner.close() steht genau einmal als letzte Anweisung der main-Methode, nach der letzten Eingabe. Nachweis:",
"eh": [
{
"p": 1,
"x": "a) java.lang.IllegalStateException: Scanner closed."
},
{
"p": 1,
"x": "b) Die Zeile scanner.close() steht genau einmal als letzte Anweisung der main-Methode, nach der letzten Eingabe. Nachweis:"
}
],
"space": 100,
"auto": true,
"lcode": "Scanner scanner = new Scanner(System.in);\nString erste = scanner.nextLine();\nscanner.close();\nString zweite = scanner.nextLine();      // führt zum Abbruch"
}
],
"ziel": "Die Lernenden setzen den Scanner sicher ein: Import, nextLine(), nextInt(), nextDouble(), das zusätzliche nextLine() nach einer Zahl, Dezimalkomma bei deutscher Spracheinstellung, scanner.close(). Sie verbinden die Eingabe mit dem Erzeugen eines Objekts.",
"kopien": "Blatt M06 für alle.",
"vorbereitung": "Projekt mit der Klasse Rechnung (Stand M05) bereithalten. An einem Schulrechner prüfen, ob die Eingabe 12,5 funktioniert.",
"stolpersteine": "Das zusätzliche nextLine() wird vor statt nach nextInt() gesetzt. Zwei Scanner-Objekte werden angelegt. BlueJ wartet noch auf eine Eingabe aus einem alten Programmlauf."
};
