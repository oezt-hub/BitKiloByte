window.CONTENT = window.CONTENT || {};
window.CONTENT["12.1-M04"] = {
"auto": true,
"situation": "Ihr erstes Programm rechnet immer mit denselben Zahlen. Die Buchhaltung der wheresoft GmbH möchte den Empfänger und den Nettobetrag aber selbst eintippen können, ohne den Programmcode zu ändern.",
"ziel": "Am Ende der Stunde können Sie Texte, ganze Zahlen und Kommazahlen über die Tastatur einlesen und im Programm weiterverwenden.",
"einstieg": [
{
"id": "a",
"type": "field",
"lbl": "a",
"q": "Was erscheint im Terminal? `System.out.print(\"Netto\");` und danach `System.out.println(\"betrag\");`",
"accept": [
"Nettobetrag"
]
},
{
"id": "b",
"type": "open",
"lbl": "b",
"q": "Wie starten Sie in BlueJ die main-Methode einer Klasse?"
},
{
"id": "c",
"type": "field",
"lbl": "c",
"q": "Was ergibt `\"Summe: \" + 2 + 3` und was ergibt `\"Summe: \" + (2 + 3)`?",
"accept": [
"Summe"
]
}
],
"info": [
{
"title": "Das EVA-Prinzip",
"blocks": [
{
"t": "p",
"x": "Fast jedes Programm arbeitet in drei Schritten: **E**ingabe, **V**erarbeitung, **A**usgabe. Die Buchhaltung gibt Werte ein, das Programm rechnet, das Ergebnis wird ausgegeben."
}
]
},
{
"title": "Der Scanner in vier Schritten",
"blocks": [
{
"t": "p",
"x": "Für die Eingabe über die Tastatur gibt es in Java die fertige Klasse Scanner."
},
{
"t": "ul",
"items": [
"**Schritt 1 – importieren:** Ganz oben in der Datei, noch vor `public class`, steht `import java.util.Scanner;`",
"**Schritt 2 – Scanner-Objekt erzeugen:** In der main-Methode steht einmal `Scanner scanner = new Scanner(System.in);`",
"**Schritt 3 – einlesen und speichern:** Je nach Datentyp gibt es eine eigene Methode (siehe Tabelle).",
"**Schritt 4 – schließen:** Am Ende des Programms steht `scanner.close();`"
]
},
{
"t": "table",
"head": [
"**Methode**",
"**liefert**",
"**Beispiel**"
],
"rows": [
[
"`scanner.nextLine()`",
"String",
"`String ort = scanner.nextLine();`"
],
[
"`scanner.nextInt()`",
"int",
"`int menge = scanner.nextInt();`"
],
[
"`scanner.nextDouble()`",
"double",
"`double preis = scanner.nextDouble();`"
]
]
},
{
"t": "box",
"kind": "merke",
"x": "Die Eingabe muss zum Datentyp der Variablen passen: nextLine() für Text, nextInt() für ganze Zahlen, nextDouble() für Kommazahlen."
}
]
},
{
"title": "Ein vollständiges Programm",
"blocks": [
{
"t": "code",
"code": "import java.util.Scanner;\n\npublic class Rechnungseingabe {\n    public static void main(String[] args) {\n        Scanner scanner = new Scanner(System.in);\n\n        // Eingabe\n        System.out.println(\"Empfänger der Rechnung:\");\n        String empfaenger = scanner.nextLine();\n        System.out.println(\"Nettobetrag in Euro:\");\n        double nettobetrag = scanner.nextDouble();\n\n        // Verarbeitung\n        double bruttobetrag = nettobetrag * 1.19;\n\n        // Ausgabe\n        System.out.println(\"Rechnung an: \" + empfaenger);\n        System.out.println(\"Bruttobetrag: \" + bruttobetrag + \" Euro\");\n\n        scanner.close();\n    }\n}"
},
{
"t": "p",
"x": "So sieht ein Programmlauf im Terminal aus. Die Zeilen mit > sind die Eingaben über die Tastatur:"
},
{
"t": "out",
"x": "Empfänger der Rechnung:\n> Bäckerei Sonnenschein\nNettobetrag in Euro:\n> 200,0\nRechnung an: Bäckerei Sonnenschein\nBruttobetrag: 238.0 Euro"
},
{
"t": "box",
"kind": "bluej",
"x": "Wenn das Programm auf eine Eingabe wartet, erscheint im Terminalfenster unten eine Eingabezeile. Tippen Sie den Wert dort ein und drücken Sie die Eingabetaste. Erst dann läuft das Programm weiter."
}
]
},
{
"title": "Zwei Stolperfallen",
"blocks": [
{
"t": "box",
"kind": "achtung",
"x": "**Komma oder Punkt?** Im Programmcode steht bei Kommazahlen immer ein Punkt (200.0). Bei der Eingabe über die Tastatur erwartet der Scanner an unseren Schulrechnern ein Komma (200,0), weil Windows auf Deutsch eingestellt ist. Die Ausgabe mit println zeigt wieder einen Punkt."
},
{
"t": "box",
"kind": "achtung",
"x": "**Erst Texte, dann Zahlen.** Wenn nach einer Zahl (nextInt oder nextDouble) noch ein Text (nextLine) gelesen wird, überspringt das Programm die Texteingabe. Lesen Sie deshalb heute zuerst alle Texte ein und danach die Zahlen. Die Ursache und die Lösung dieser Falle behandeln wir in der Scanner-Wiederholung (Blatt M06)."
},
{
"t": "p",
"x": "Wenn jemand statt einer Zahl einen Text eintippt, zum Beispiel „zwölf“, bricht das Programm mit einer roten Fehlermeldung ab. Das ist nicht schlimm: Starten Sie das Programm einfach neu."
}
]
}
],
"aufgaben": [
{
"id": "A1",
"nr": "1",
"tier": "basis",
"title": "Die passende Methode wählen",
"x": "Schreiben Sie hinter jede Eingabe die Scanner-Methode: nextLine(), nextInt() oder nextDouble().",
"items": [
{
"id": "a",
"type": "field",
"lbl": "a",
"q": "der Firmenname des Kunden:",
"sol": "nextLine()",
"accept": [
"nextLine"
]
},
{
"id": "b",
"type": "field",
"lbl": "b",
"q": "die bestellte Menge (ganze Stück):",
"sol": "nextInt()",
"accept": [
"nextInt"
]
},
{
"id": "c",
"type": "field",
"lbl": "c",
"q": "der Einzelpreis 59,50 Euro:",
"sol": "nextDouble()",
"accept": [
"nextDouble"
]
},
{
"id": "d",
"type": "field",
"lbl": "d",
"q": "die Rechnungsnummer 1001:",
"sol": "nextInt()",
"accept": [
"nextInt"
]
},
{
"id": "e",
"type": "field",
"lbl": "e",
"q": "der Ort des Kunden:",
"sol": "nextLine().",
"accept": [
"nextLine"
]
}
],
"solution": [
{
"t": "p",
"x": "a) nextLine(), b) nextInt(), c) nextDouble(), d) nextInt(), e) nextLine()."
}
]
},
{
"id": "A2",
"nr": "2",
"tier": "basis",
"title": "Lückencode",
"x": "Ergänzen Sie die sechs Lücken.",
"items": [
{
"id": "s1",
"type": "show",
"blocks": [
{
"t": "code",
"code": "import java.util.________;\n\npublic class Preiseingabe {\n    public static void main(String[] args) {\n        Scanner scanner = ________ Scanner(System.in);\n        System.out.println(\"Artikel:\");\n        String artikel = scanner.________();\n        System.out.println(\"Menge:\");\n        ________ menge = scanner.nextInt();\n        System.out.println(\"Einzelpreis:\");\n        double einzelpreis = scanner.________();\n        System.out.println(artikel + \": \" + menge * einzelpreis + \" Euro\");\n        scanner.________();\n    }\n}"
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
"code": "import java.util.Scanner;\n\npublic class Preiseingabe {\n    public static void main(String[] args) {\n        Scanner scanner = new Scanner(System.in);\n        System.out.println(\"Artikel:\");\n        String artikel = scanner.nextLine();\n        System.out.println(\"Menge:\");\n        int menge = scanner.nextInt();\n        System.out.println(\"Einzelpreis:\");\n        double einzelpreis = scanner.nextDouble();\n        System.out.println(artikel + \": \" + menge * einzelpreis + \" Euro\");\n        scanner.close();\n    }\n}"
},
{
"t": "p",
"x": "Die Lücken der Reihe nach: Scanner, new, nextLine, int, nextDouble, close. Ein Testlauf:"
},
{
"t": "out",
"x": "Artikel:\n> Barcode-Scanner\nMenge:\n> 2\nEinzelpreis:\n> 129,5\nBarcode-Scanner: 259.0 Euro"
}
]
},
{
"id": "A3",
"nr": "3",
"tier": "basis",
"title": "Das Programm testen",
"x": "Tippen Sie das Programm Rechnungseingabe in BlueJ ein. Testen Sie es mit den folgenden Eingaben und notieren Sie den ausgegebenen Bruttobetrag.",
"items": [
{
"id": "a",
"type": "field",
"lbl": "a",
"q": "Empfänger: Zweirad Kettenblatt, Nettobetrag: 100,0 → Bruttobetrag:",
"sol": "119.0 Euro",
"accept": [
"119.0 Euro"
]
},
{
"id": "b",
"type": "field",
"lbl": "b",
"q": "Empfänger: Blumenhaus Tulpe, Nettobetrag: 50,0 → Bruttobetrag:",
"sol": "59.5 Euro.",
"accept": [
"59.5 Euro"
]
}
],
"solution": [
{
"t": "p",
"x": "a) 119.0 Euro, b) 59.5 Euro."
},
{
"t": "out",
"x": "Empfänger der Rechnung:\n> Zweirad Kettenblatt\nNettobetrag in Euro:\n> 100,0\nRechnung an: Zweirad Kettenblatt\nBruttobetrag: 119.0 Euro"
},
{
"t": "out",
"x": "Empfänger der Rechnung:\n> Blumenhaus Tulpe\nNettobetrag in Euro:\n> 50,0\nRechnung an: Blumenhaus Tulpe\nBruttobetrag: 59.5 Euro"
}
]
},
{
"id": "A4",
"nr": "4",
"tier": "standard",
"title": "Zeilen sortieren",
"x": "Bringen Sie die Zeilen in die richtige Reihenfolge. Notieren Sie die Buchstaben.",
"items": [
{
"id": "s1",
"type": "show",
"blocks": [
{
"t": "code",
"code": "A   int stunden = scanner.nextInt();\nB   import java.util.Scanner;\nC   System.out.println(\"Sie haben \" + stunden + \" Stunden eingegeben.\");\nD   Scanner scanner = new Scanner(System.in);\nE   public static void main(String[] args) {\nF   scanner.close();\nG   public class Stundeneingabe {\nH   System.out.println(\"Anzahl der Stunden:\");"
}
]
},
{
"id": "s2",
"type": "show",
"blocks": [
{
"t": "p",
"x": "Richtige Reihenfolge (am Ende folgen zwei schließende Klammern):"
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
"x": "B, G, E, D, H, A, C, F, danach zwei schließende Klammern. Erklärung: Der Import steht vor der Klasse. Der Scanner muss erzeugt sein, bevor gelesen wird. Die Aufforderung (H) kommt vor dem Einlesen (A). Geschlossen wird am Ende."
}
]
},
{
"id": "A5",
"nr": "5",
"tier": "standard",
"title": "Stundenabrechnung programmieren",
"x": "Die wheresoft GmbH rechnet Schulungen nach Stunden ab. Schreiben Sie die Klasse Stundenabrechnung. Das Programm fragt nach der Anzahl der Stunden (ganze Zahl) und nach dem Stundensatz in Euro (Kommazahl). Es gibt den Rechnungsbetrag aus. Testen Sie mit 8 Stunden und einem Stundensatz von 85,0 Euro. Erwartete Ausgabe in der letzten Zeile:",
"items": [
{
"id": "s1",
"type": "show",
"blocks": [
{
"t": "out",
"x": "Rechnungsbetrag: 680.0 Euro"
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
"code": "import java.util.Scanner;\n\npublic class Stundenabrechnung {\n    public static void main(String[] args) {\n        Scanner scanner = new Scanner(System.in);\n\n        System.out.println(\"Anzahl der Stunden:\");\n        int stunden = scanner.nextInt();\n        System.out.println(\"Stundensatz in Euro:\");\n        double stundensatz = scanner.nextDouble();\n\n        double rechnungsbetrag = stunden * stundensatz;\n\n        System.out.println(\"Rechnungsbetrag: \" + rechnungsbetrag + \" Euro\");\n        scanner.close();\n    }\n}",
"out": "Anzahl der Stunden:\n> 8\nStundensatz in Euro:\n> 85,0\nRechnungsbetrag: 680.0 Euro"
},
{
"t": "p",
"x": "Erklärung: Die Stunden sind eine ganze Zahl (nextInt), der Stundensatz ist eine Kommazahl (nextDouble). Das Produkt aus int und double ist ein double."
}
]
},
{
"id": "A6",
"nr": "6",
"tier": "standard",
"title": "Fehlersuche",
"x": "Das Programm enthält vier Fehler, die BlueJ rot markiert. Notieren Sie die Zeile und die Korrektur. Ein Fehler betrifft etwas, das vor Zeile 1 fehlt.",
"items": [
{
"id": "s1",
"type": "bugs",
"lines": [
"public class Eingabe {",
"    public static void main(String[] args) {",
"        Scanner scanner = Scanner(System.in);",
"        System.out.println(\"Menge:\");",
"        int menge = scanner.nextLine();",
"        System.out.println(\"Preis:\");",
"        double preis = scanner.nextdouble();",
"        System.out.println(\"Gesamt: \" + menge * preis);",
"    }",
"}"
],
"errors": {
"1": "Fehler",
"3": "Fehler",
"5": "Fehler",
"7": "Fehler"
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
"Vor Zeile 1 fehlt `import java.util.Scanner;`. Ohne Import kennt Java die Klasse Scanner nicht.",
"Zeile 3: Das Schlüsselwort new fehlt.",
"Zeile 5: nextLine() liefert einen Text. Für eine ganze Zahl braucht man nextInt().",
"Zeile 7: Die Methode heißt nextDouble() mit großem D.",
"Zusatz (kein roter Fehler): Am Ende fehlt scanner.close()."
]
},
{
"t": "code",
"code": "import java.util.Scanner;\n\npublic class Eingabe {\n    public static void main(String[] args) {\n        Scanner scanner = new Scanner(System.in);\n        System.out.println(\"Menge:\");\n        int menge = scanner.nextInt();\n        System.out.println(\"Preis:\");\n        double preis = scanner.nextDouble();\n        System.out.println(\"Gesamt: \" + menge * preis);\n        scanner.close();\n    }\n}"
}
]
},
{
"id": "A7",
"nr": "7",
"tier": "experte",
"title": "Eine Rechnungsposition berechnen",
"x": "Schreiben Sie die Klasse Positionsrechner. Das Programm liest die Bezeichnung eines Artikels (Text), die Menge (ganze Zahl) und den Einzelpreis (Kommazahl) ein. Es berechnet den Nettobetrag, die Umsatzsteuer (19 Prozent) und den Bruttobetrag und gibt alle drei Werte mit Text aus. Lesen Sie den Text zuerst ein. Testen Sie mit: Schulung (1 Tag), Menge 2, Einzelpreis 680,0.",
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
"code": "import java.util.Scanner;\n\npublic class Positionsrechner {\n    public static void main(String[] args) {\n        Scanner scanner = new Scanner(System.in);\n\n        // Eingabe\n        System.out.println(\"Bezeichnung:\");\n        String bezeichnung = scanner.nextLine();\n        System.out.println(\"Menge:\");\n        int menge = scanner.nextInt();\n        System.out.println(\"Einzelpreis in Euro:\");\n        double einzelpreis = scanner.nextDouble();\n\n        // Verarbeitung\n        double netto = menge * einzelpreis;\n        double umsatzsteuer = netto * 0.19;\n        double brutto = netto + umsatzsteuer;\n\n        // Ausgabe\n        System.out.println(bezeichnung);\n        System.out.println(\"Nettobetrag: \" + netto + \" Euro\");\n        System.out.println(\"Umsatzsteuer: \" + umsatzsteuer + \" Euro\");\n        System.out.println(\"Bruttobetrag: \" + brutto + \" Euro\");\n        scanner.close();\n    }\n}",
"out": "Bezeichnung:\n> Schulung (1 Tag)\nMenge:\n> 2\nEinzelpreis in Euro:\n> 680,0\nSchulung (1 Tag)\nNettobetrag: 1360.0 Euro\nUmsatzsteuer: 258.4 Euro\nBruttobetrag: 1618.4 Euro"
}
]
},
{
"id": "A8",
"nr": "8",
"tier": "experte",
"title": "Das Programm absichtlich zum Absturz bringen",
"x": "Starten Sie Ihr Programm aus Aufgabe 7 und geben Sie bei der Menge das Wort zwölf ein.",
"items": [
{
"id": "a",
"type": "open",
"lbl": "a",
"q": "Notieren Sie den Namen des Fehlers aus der roten Meldung im Terminal.",
"sol": "java.util.InputMismatchException."
},
{
"id": "b",
"type": "field",
"lbl": "b",
"q": "Erklären Sie mit eigenen Worten, warum das Programm abbricht.",
"sol": "nextInt() erwartet Ziffern. Das Wort zwölf lässt sich nicht in eine ganze Zahl umwandeln. Java kann die Anweisung nicht ausführen und bricht das Programm ab. Ausblick: Auf Blatt M19 wird ein solcher Fehler mit try und catch abgefangen.",
"accept": [
"nextInt erwartet Ziffern"
]
}
],
"solution": [
{
"t": "p",
"x": "a) java.util.InputMismatchException. b) nextInt() erwartet Ziffern. Das Wort zwölf lässt sich nicht in eine ganze Zahl umwandeln. Java kann die Anweisung nicht ausführen und bricht das Programm ab. Ausblick: Auf Blatt M19 wird ein solcher Fehler mit try und catch abgefangen."
}
]
}
],
"reflexion": {
"q": "An welcher Stelle haben Sie heute am längsten nach einem Fehler gesucht? Was war die Ursache?",
"a": "Individuelle Lösung. Häufige Antworten: Import vergessen, Tippfehler bei der Groß- und Kleinschreibung, Punkt statt Komma bei der Eingabe."
},
"bild": {
"id": "IMG-12.1-M04-01",
"alt": "Eine Person tippt auf einer Tastatur.",
"prompt": "Flache Vektor-Illustration im freundlichen Lehrbuchstil, Pastellfarben (Gelb #FFF1A8, Hellblau #CFE3FF, Mintgrün #D3F2D9, Rosa #FFD6E2) mit Akzenten in Dunkelblau #2B3A8F, klare dunkle Konturen, leicht verspielt, heller Hintergrund (#FBFAF6). Ort: das helle Büro der wheresoft GmbH, eines kleinen Softwarehauses. Personen jugendlich bis jung erwachsen, divers, freundlich. Motiv: Eine Person tippt auf einer Tastatur. Die Eingaben fliegen als kleine Kärtchen in einen Trichter, der in einen freundlichen Computer führt; rechts kommt ein fertiger Beleg heraus (Eingabe – Verarbeitung – Ausgabe). Kein Text, keine Buchstaben, keine Ziffern, keine Logos im Bild.",
"format": "16:9, mindestens 1600 × 900 Pixel"
},
"einstiegLsg": [
{
"t": "p",
"x": "**a)** Nettobetrag (in einer Zeile, danach folgt ein Zeilenwechsel). b) Rechtsklick auf den Kasten der Klasse, `void main(String[] args)` wählen, mit OK bestätigen. c) `Summe: 23` und `Summe: 5`."
}
]
};
