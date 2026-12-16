window.LEHRKRAFT = window.LEHRKRAFT || {};
window.LEHRKRAFT["12.1-M04"] = {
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
"m": 20,
"so": "Plenum",
"x": "EVA-Prinzip, vier Schritte, Beispielprogramm am Beamer starten und die Eingabezeile im Terminal zeigen. Kommazahl einmal mit Komma und einmal mit Punkt eingeben."
},
{
"l": "Arbeitsphase",
"m": 45,
"so": "Einzelarbeit / Partnerarbeit",
"x": "Basis, dann Standard am Rechner."
},
{
"l": "Sicherung und Reflexion",
"m": 15,
"so": "Plenum",
"x": "Aufgabe 6 gemeinsam, typische Fehlermeldungen sammeln."
}
],
"qa": [],
"pool": [
{
"id": "12.1-M04-A1",
"afb": "I",
"p": 5,
"type": "open",
"q": "**Die passende Methode wählen**. Schreiben Sie hinter jede Eingabe die Scanner-Methode: nextLine(), nextInt() oder nextDouble().\na) der Firmenname des Kunden:\nb) die bestellte Menge (ganze Stück):\nc) der Einzelpreis 59,50 Euro:\nd) die Rechnungsnummer 1001:\ne) der Ort des Kunden:",
"loesung": "a) nextLine(), b) nextInt(), c) nextDouble(), d) nextInt(), e) nextLine().",
"eh": [
{
"p": 1,
"x": "a) nextLine()"
},
{
"p": 1,
"x": "b) nextInt()"
},
{
"p": 1,
"x": "c) nextDouble()"
},
{
"p": 1,
"x": "d) nextInt()"
},
{
"p": 1,
"x": "e) nextLine()."
}
],
"space": 190,
"auto": true
},
{
"id": "12.1-M04-A2",
"afb": "I",
"p": 4,
"type": "open",
"q": "**Lückencode**. Ergänzen Sie die sechs Lücken.\nIhr Code (testen Sie ihn danach in BlueJ):",
"loesung": "Die Lücken der Reihe nach: Scanner, new, nextLine, int, nextDouble, close. Ein Testlauf:",
"eh": [
{
"p": 4,
"x": "vollständig und fachlich richtig (siehe Lösung)"
}
],
"space": 70,
"auto": true,
"code": "import java.util.________;\n\npublic class Preiseingabe {\n    public static void main(String[] args) {\n        Scanner scanner = ________ Scanner(System.in);\n        System.out.println(\"Artikel:\");\n        String artikel = scanner.________();\n        System.out.println(\"Menge:\");\n        ________ menge = scanner.nextInt();\n        System.out.println(\"Einzelpreis:\");\n        double einzelpreis = scanner.________();\n        System.out.println(artikel + \": \" + menge * einzelpreis + \" Euro\");\n        scanner.________();\n    }\n}",
"lines": false,
"lcode": "import java.util.Scanner;\n\npublic class Preiseingabe {\n    public static void main(String[] args) {\n        Scanner scanner = new Scanner(System.in);\n        System.out.println(\"Artikel:\");\n        String artikel = scanner.nextLine();\n        System.out.println(\"Menge:\");\n        int menge = scanner.nextInt();\n        System.out.println(\"Einzelpreis:\");\n        double einzelpreis = scanner.nextDouble();\n        System.out.println(artikel + \": \" + menge * einzelpreis + \" Euro\");\n        scanner.close();\n    }\n}"
},
{
"id": "12.1-M04-A3",
"afb": "I",
"p": 2,
"type": "open",
"q": "**Das Programm testen**. Tippen Sie das Programm Rechnungseingabe in BlueJ ein. Testen Sie es mit den folgenden Eingaben und notieren Sie den ausgegebenen Bruttobetrag.\na) Empfänger: Zweirad Kettenblatt, Nettobetrag: 100,0 → Bruttobetrag:\nb) Empfänger: Blumenhaus Tulpe, Nettobetrag: 50,0 → Bruttobetrag:",
"loesung": "a) 119.0 Euro, b) 59.5 Euro.",
"eh": [
{
"p": 1,
"x": "a) 119.0 Euro"
},
{
"p": 1,
"x": "b) 59.5 Euro."
}
],
"space": 100,
"auto": true
},
{
"id": "12.1-M04-A4",
"afb": "II",
"p": 1,
"type": "open",
"q": "**Zeilen sortieren**. Bringen Sie die Zeilen in die richtige Reihenfolge. Notieren Sie die Buchstaben. Richtige Reihenfolge (am Ende folgen zwei schließende Klammern):",
"loesung": "B, G, E, D, H, A, C, F, danach zwei schließende Klammern. Erklärung: Der Import steht vor der Klasse. Der Scanner muss erzeugt sein, bevor gelesen wird. Die Aufforderung (H) kommt vor dem Einlesen (A). Geschlossen wird am Ende.",
"eh": [
{
"p": 1,
"x": "vollständig und fachlich richtig (siehe Lösung)"
}
],
"space": 70,
"auto": true,
"code": "A   int stunden = scanner.nextInt();\nB   import java.util.Scanner;\nC   System.out.println(\"Sie haben \" + stunden + \" Stunden eingegeben.\");\nD   Scanner scanner = new Scanner(System.in);\nE   public static void main(String[] args) {\nF   scanner.close();\nG   public class Stundeneingabe {\nH   System.out.println(\"Anzahl der Stunden:\");",
"lines": false
},
{
"id": "12.1-M04-A5",
"afb": "II",
"p": 4,
"type": "open",
"q": "**Stundenabrechnung programmieren**. Die wheresoft GmbH rechnet Schulungen nach Stunden ab. Schreiben Sie die Klasse Stundenabrechnung. Das Programm fragt nach der Anzahl der Stunden (ganze Zahl) und nach dem Stundensatz in Euro (Kommazahl). Es gibt den Rechnungsbetrag aus. Testen Sie mit 8 Stunden und einem Stundensatz von 85,0 Euro. Erwartete Ausgabe in der letzten Zeile:\nIhr Code (testen Sie ihn danach in BlueJ):",
"loesung": "Erklärung: Die Stunden sind eine ganze Zahl (nextInt), der Stundensatz ist eine Kommazahl (nextDouble). Das Produkt aus int und double ist ein double.",
"eh": [
{
"p": 4,
"x": "vollständig und fachlich richtig (siehe Lösung)"
}
],
"space": 70,
"auto": true,
"lcode": "import java.util.Scanner;\n\npublic class Stundenabrechnung {\n    public static void main(String[] args) {\n        Scanner scanner = new Scanner(System.in);\n\n        System.out.println(\"Anzahl der Stunden:\");\n        int stunden = scanner.nextInt();\n        System.out.println(\"Stundensatz in Euro:\");\n        double stundensatz = scanner.nextDouble();\n\n        double rechnungsbetrag = stunden * stundensatz;\n\n        System.out.println(\"Rechnungsbetrag: \" + rechnungsbetrag + \" Euro\");\n        scanner.close();\n    }\n}"
},
{
"id": "12.1-M04-A6",
"afb": "II",
"p": 12,
"type": "open",
"q": "**Fehlersuche**. Das Programm enthält vier Fehler, die BlueJ rot markiert. Notieren Sie die Zeile und die Korrektur. Ein Fehler betrifft etwas, das vor Zeile 1 fehlt.",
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
"code": "public class Eingabe {\n    public static void main(String[] args) {\n        Scanner scanner = Scanner(System.in);\n        System.out.println(\"Menge:\");\n        int menge = scanner.nextLine();\n        System.out.println(\"Preis:\");\n        double preis = scanner.nextdouble();\n        System.out.println(\"Gesamt: \" + menge * preis);\n    }\n}",
"lines": false,
"lcode": "import java.util.Scanner;\n\npublic class Eingabe {\n    public static void main(String[] args) {\n        Scanner scanner = new Scanner(System.in);\n        System.out.println(\"Menge:\");\n        int menge = scanner.nextInt();\n        System.out.println(\"Preis:\");\n        double preis = scanner.nextDouble();\n        System.out.println(\"Gesamt: \" + menge * preis);\n        scanner.close();\n    }\n}"
},
{
"id": "12.1-M04-A7",
"afb": "III",
"p": 4,
"type": "open",
"q": "**Eine Rechnungsposition berechnen**. Schreiben Sie die Klasse Positionsrechner. Das Programm liest die Bezeichnung eines Artikels (Text), die Menge (ganze Zahl) und den Einzelpreis (Kommazahl) ein. Es berechnet den Nettobetrag, die Umsatzsteuer (19 Prozent) und den Bruttobetrag und gibt alle drei Werte mit Text aus. Lesen Sie den Text zuerst ein. Testen Sie mit: Schulung (1 Tag), Menge 2, Einzelpreis 680,0.\nIhr Code (testen Sie ihn danach in BlueJ):",
"loesung": "Siehe Lösung im Blatt.",
"eh": [
{
"p": 4,
"x": "vollständig und fachlich richtig (siehe Lösung)"
}
],
"space": 70,
"auto": true,
"lcode": "import java.util.Scanner;\n\npublic class Positionsrechner {\n    public static void main(String[] args) {\n        Scanner scanner = new Scanner(System.in);\n\n        // Eingabe\n        System.out.println(\"Bezeichnung:\");\n        String bezeichnung = scanner.nextLine();\n        System.out.println(\"Menge:\");\n        int menge = scanner.nextInt();\n        System.out.println(\"Einzelpreis in Euro:\");\n        double einzelpreis = scanner.nextDouble();\n\n        // Verarbeitung\n        double netto = menge * einzelpreis;\n        double umsatzsteuer = netto * 0.19;\n        double brutto = netto + umsatzsteuer;\n\n        // Ausgabe\n        System.out.println(bezeichnung);\n        System.out.println(\"Nettobetrag: \" + netto + \" Euro\");\n        System.out.println(\"Umsatzsteuer: \" + umsatzsteuer + \" Euro\");\n        System.out.println(\"Bruttobetrag: \" + brutto + \" Euro\");\n        scanner.close();\n    }\n}"
},
{
"id": "12.1-M04-A8",
"afb": "III",
"p": 2,
"type": "open",
"q": "**Das Programm absichtlich zum Absturz bringen**. Starten Sie Ihr Programm aus Aufgabe 7 und geben Sie bei der Menge das Wort zwölf ein.\na) Notieren Sie den Namen des Fehlers aus der roten Meldung im Terminal.\nb) Erklären Sie mit eigenen Worten, warum das Programm abbricht.",
"loesung": "a) java.util.InputMismatchException. b) nextInt() erwartet Ziffern. Das Wort zwölf lässt sich nicht in eine ganze Zahl umwandeln. Java kann die Anweisung nicht ausführen und bricht das Programm ab. Ausblick: Auf Blatt M19 wird ein solcher Fehler mit try und catch abgefangen.",
"eh": [
{
"p": 1,
"x": "a) java.util.InputMismatchException."
},
{
"p": 1,
"x": "b) nextInt() erwartet Ziffern. Das Wort zwölf lässt sich nicht in eine ganze Zahl umwandeln. Java kann die Anweisung nicht ausführen und bricht das Programm ab. Ausblick: Auf Blatt M19 wird ein solcher Fehler mit try und catch abgefangen."
}
],
"space": 100,
"auto": true
}
],
"ziel": "Die Lernenden lesen Text, ganze Zahlen und Kommazahlen mit dem Scanner ein und strukturieren ein Programm nach dem EVA-Prinzip.",
"kopien": "Blatt M04 für alle.",
"vorbereitung": "Vor der Stunde an einem Schulrechner prüfen, ob nextDouble() das Komma erwartet (bei deutscher Windows-Einstellung ist das so). Falls die Rechner auf Englisch eingestellt sind, gilt der Punkt. Dann den Hinweis im Blatt mündlich anpassen oder useLocale(Locale.GERMANY) einführen (siehe Blatt M06).",
"stolpersteine": "import vergessen, new vergessen, Eingabe in den Editor statt in das Terminalfenster getippt."
};
