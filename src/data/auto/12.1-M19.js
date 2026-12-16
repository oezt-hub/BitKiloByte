window.CONTENT = window.CONTENT || {};
window.CONTENT["12.1-M19"] = {
"auto": true,
"situation": "Eine neue Mitarbeiterin der Buchhaltung tippt bei der Menge versehentlich „zwölf“ statt 12 ein. Das Programm der wheresoft GmbH stürzt mit einer roten Fehlermeldung ab, alle bisherigen Eingaben sind verloren. Ein gutes Programm darf bei einem Tippfehler nicht abstürzen. Es soll den Fehler bemerken und freundlich um eine neue Eingabe bitten.",
"ziel": "Am Ende der Stunde können Sie Eingabefehler mit try und catch abfangen und eine Eingabe so lange wiederholen lassen, bis sie gültig ist.",
"einstieg": [
{
"id": "a",
"type": "field",
"lbl": "a",
"q": "Welche Scanner-Methode liest eine ganze Zahl ein?",
"accept": [
"nextInt"
]
},
{
"id": "b",
"type": "open",
"lbl": "b",
"q": "Was ist auf Blatt M04 passiert, als Sie statt einer Zahl ein Wort eingegeben haben?"
},
{
"id": "c",
"type": "open",
"lbl": "c",
"q": "Schreiben Sie eine while-Schleife auf, die läuft, solange die Variable gueltig den Wert false hat (nur den Schleifenkopf)."
}
],
"info": [
{
"title": "Was ist eine Ausnahme?",
"blocks": [
{
"t": "p",
"x": "Manche Fehler treten erst auf, während das Programm läuft, zum Beispiel durch eine falsche Eingabe. Java erzeugt dann eine **Ausnahme** (englisch: Exception) und bricht das Programm ab. Jede Art von Ausnahme hat einen Namen. Sie kennen schon die InputMismatchException: Die Eingabe passt nicht zum erwarteten Datentyp."
}
]
},
{
"title": "Versuchen und auffangen",
"blocks": [
{
"t": "code",
"code": "import java.util.InputMismatchException;\nimport java.util.Scanner;\n\npublic class SichereEingabe {\n    public static void main(String[] args) {\n        Scanner scanner = new Scanner(System.in);\n        System.out.println(\"Menge:\");\n        try {\n            int menge = scanner.nextInt();               // hier kann eine Ausnahme auftreten\n            System.out.println(\"Bestellt: \" + menge + \" Stück\");\n        } catch (InputMismatchException e) {\n            System.out.println(\"Fehler: Bitte eine ganze Zahl eingeben.\");\n        }\n        System.out.println(\"Das Programm läuft weiter.\");\n        scanner.close();\n    }\n}"
},
{
"t": "p",
"x": "Zwei Programmläufe:"
},
{
"t": "out",
"x": "Menge:\n> 12\nBestellt: 12 Stück\nDas Programm läuft weiter."
},
{
"t": "out",
"x": "Menge:\n> zwölf\nFehler: Bitte eine ganze Zahl eingeben.\nDas Programm läuft weiter."
},
{
"t": "ul",
"items": [
"Im **try-Block** stehen die Anweisungen, bei denen etwas schiefgehen kann. „try“ heißt „versuchen“.",
"Tritt im try-Block eine Ausnahme auf, werden die restlichen Zeilen des try-Blocks übersprungen. Das Programm springt in den **catch-Block**. „catch“ heißt „auffangen“.",
"Tritt keine Ausnahme auf, wird der catch-Block übersprungen.",
"In den runden Klammern hinter catch steht, welche Art von Ausnahme aufgefangen wird.",
"Die Klasse InputMismatchException muss wie der Scanner importiert werden."
]
},
{
"t": "box",
"kind": "merke",
"x": "Aufbau: `try { riskante Anweisungen } catch (Ausnahmetyp e) { Reaktion auf den Fehler }`. Danach läuft das Programm normal weiter."
}
]
},
{
"title": "Wiederholen, bis die Eingabe gültig ist",
"blocks": [
{
"t": "code",
"code": "import java.util.InputMismatchException;\nimport java.util.Scanner;\n\npublic class Mengeneingabe {\n    public static void main(String[] args) {\n        Scanner scanner = new Scanner(System.in);\n        int menge = 0;\n        boolean gueltig = false;\n\n        while (gueltig == false) {\n            System.out.println(\"Menge:\");\n            try {\n                menge = scanner.nextInt();\n                gueltig = true;                          // nur erreicht, wenn kein Fehler auftrat\n            } catch (InputMismatchException e) {\n                System.out.println(\"Fehler: Bitte eine ganze Zahl eingeben.\");\n                scanner.nextLine();                      // die falsche Eingabe wegräumen\n            }\n        }\n\n        System.out.println(\"Bestellt: \" + menge + \" Stück\");\n        scanner.close();\n    }\n}",
"out": "Menge:\n> zwölf\nFehler: Bitte eine ganze Zahl eingeben.\nMenge:\n> 1,5\nFehler: Bitte eine ganze Zahl eingeben.\nMenge:\n> 12\nBestellt: 12 Stück"
},
{
"t": "box",
"kind": "achtung",
"x": "Die falsche Eingabe bleibt im Eingabespeicher liegen. Ohne das `scanner.nextLine();` im catch-Block würde nextInt() immer wieder dieselbe falsche Eingabe lesen: eine Endlosschleife."
}
]
},
{
"title": "Texte in Zahlen umwandeln",
"blocks": [
{
"t": "p",
"x": "Manchmal liegt eine Zahl als Text vor, zum Beispiel aus einem Eingabefeld eines Fensters (siehe Blatt M20). Für die Umwandlung gibt es zwei Methoden. Passt der Text nicht, entsteht eine NumberFormatException."
},
{
"t": "code",
"code": "int menge = Integer.parseInt(\"12\");                 // Text in ganze Zahl umwandeln\ndouble preis = Double.parseDouble(\"59.5\");          // Text in Kommazahl umwandeln (mit Punkt)\nSystem.out.println(menge * preis);\n\ntry {\n    int falsch = Integer.parseInt(\"zwölf\");\n} catch (NumberFormatException e) {\n    System.out.println(\"Das ist keine ganze Zahl.\");\n}",
"out": "714.0\nDas ist keine ganze Zahl."
}
]
}
],
"aufgaben": [
{
"id": "A1",
"nr": "1",
"tier": "basis",
"title": "Welche Eingabe führt zu einer Ausnahme?",
"x": "Das Programm liest mit `scanner.nextInt()`. Schreiben Sie hinter jede Eingabe „in Ordnung“ oder „Ausnahme“.",
"items": [
{
"id": "a",
"type": "field",
"lbl": "a",
"q": "12",
"sol": "in Ordnung",
"accept": [
"in Ordnung"
]
},
{
"id": "b",
"type": "field",
"lbl": "b",
"q": "zwölf",
"sol": "Ausnahme",
"accept": [
"Ausnahme"
]
},
{
"id": "c",
"type": "field",
"lbl": "c",
"q": "12,5",
"sol": "Ausnahme (12,5 ist keine ganze Zahl)",
"accept": [
"Ausnahme"
]
},
{
"id": "d",
"type": "field",
"lbl": "d",
"q": "-3",
"sol": "in Ordnung (auch negative ganze Zahlen sind ganze Zahlen)",
"accept": [
"in Ordnung"
]
},
{
"id": "e",
"type": "field",
"lbl": "e",
"q": "12 Stück",
"sol": "in Ordnung: nextInt() liest nur die 12. Das Wort Stück bleibt aber im Eingabespeicher liegen und stört die nächste Eingabe.",
"accept": [
"in Ordnung"
]
}
],
"solution": [
{
"t": "p",
"x": "a) in Ordnung b) Ausnahme c) Ausnahme (12,5 ist keine ganze Zahl) d) in Ordnung (auch negative ganze Zahlen sind ganze Zahlen) e) in Ordnung: nextInt() liest nur die 12. Das Wort Stück bleibt aber im Eingabespeicher liegen und stört die nächste Eingabe."
}
]
},
{
"id": "A2",
"nr": "2",
"tier": "basis",
"title": "Den Ablauf verfolgen",
"x": "Betrachten Sie das Programm SichereEingabe aus Abschnitt 2. Die Ausgabezeilen sind: (1) Bestellt: … Stück, (2) Fehler: Bitte eine ganze Zahl eingeben., (3) Das Programm läuft weiter.",
"items": [
{
"id": "a",
"type": "open",
"lbl": "a",
"q": "Welche dieser Zeilen erscheinen bei der Eingabe 7?",
"sol": "Die Zeilen (1) und (3)."
},
{
"id": "b",
"type": "open",
"lbl": "b",
"q": "Welche dieser Zeilen erscheinen bei der Eingabe abc?",
"sol": "Die Zeilen (2) und (3)."
},
{
"id": "c",
"type": "open",
"lbl": "c",
"q": "Warum erscheint Zeile (3) in beiden Fällen?",
"sol": "Zeile (3) steht hinter dem try-catch-Block. Egal ob eine Ausnahme aufgetreten ist oder nicht: Danach läuft das Programm normal weiter."
}
],
"solution": [
{
"t": "p",
"x": "a) Die Zeilen (1) und (3). b) Die Zeilen (2) und (3). c) Zeile (3) steht hinter dem try-catch-Block. Egal ob eine Ausnahme aufgetreten ist oder nicht: Danach läuft das Programm normal weiter."
}
]
},
{
"id": "A3",
"nr": "3",
"tier": "basis",
"title": "Lückencode",
"x": "Ergänzen Sie die vier Lücken.",
"items": [
{
"id": "s1",
"type": "gaps",
"code": "System.out.println(\"Stundensatz in Euro:\");\n⟦⟧ {\n    double stundensatz = scanner.nextDouble();\n    System.out.println(\"Stundensatz: \" + stundensatz);\n} ⟦⟧ (InputMismatchException ⟦⟧) {\n    System.out.⟦⟧(\"Fehler: Bitte eine Zahl eingeben.\");\n}",
"gaps": [
[
"try"
],
[
"catch"
],
[
"e"
],
[
"println"
]
]
}
],
"solution": [
{
"t": "p",
"x": "Die Lücken der Reihe nach: try, catch, e, println."
}
]
},
{
"id": "A4",
"nr": "4",
"tier": "standard",
"title": "Eine sichere Preiseingabe",
"x": "Schreiben Sie die Klasse Preiseingabe. Das Programm fragt so lange nach einem Preis (Kommazahl), bis die Eingabe gültig ist. Danach gibt es den Bruttopreis aus (Preis mal 1.19). Ein Programmlauf:",
"items": [
{
"id": "s1",
"type": "show",
"blocks": [
{
"t": "out",
"x": "Preis in Euro:\n> hundert\nFehler: Bitte eine Zahl eingeben.\nPreis in Euro:\n> 100,0\nBruttopreis: 119.0 Euro"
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
"code": "import java.util.InputMismatchException;\nimport java.util.Scanner;\n\npublic class Preiseingabe {\n    public static void main(String[] args) {\n        Scanner scanner = new Scanner(System.in);\n        double preis = 0.0;\n        boolean gueltig = false;\n\n        while (gueltig == false) {\n            System.out.println(\"Preis in Euro:\");\n            try {\n                preis = scanner.nextDouble();\n                gueltig = true;\n            } catch (InputMismatchException e) {\n                System.out.println(\"Fehler: Bitte eine Zahl eingeben.\");\n                scanner.nextLine();\n            }\n        }\n\n        System.out.println(\"Bruttopreis: \" + preis * 1.19 + \" Euro\");\n        scanner.close();\n    }\n}",
"out": "Preis in Euro:\n> hundert\nFehler: Bitte eine Zahl eingeben.\nPreis in Euro:\n> 100,0\nBruttopreis: 119.0 Euro"
},
{
"t": "p",
"x": "Erklärung: Die Variable preis wird vor der Schleife deklariert, damit sie hinter der Schleife noch bekannt ist. Die Zeile `gueltig = true;` wird nur erreicht, wenn nextDouble() ohne Ausnahme durchgelaufen ist."
}
]
},
{
"id": "A5",
"nr": "5",
"tier": "standard",
"title": "Fehlersuche",
"x": "Das Programmstück enthält drei Fehler. Zwei markiert BlueJ rot. Der dritte ist ein Denkfehler: Bei einer falschen Eingabe läuft die Schleife endlos.",
"items": [
{
"id": "s1",
"type": "bugs",
"lines": [
"boolean gueltig = false;",
"int anzahl = 0;",
"while (gueltig == false) {",
"    System.out.println(\"Anzahl:\");",
"    try {",
"        anzahl = scanner.nextInt();",
"        gueltig = true;",
"    } catch (InputMismatchExeption e) {",
"        System.out.println(\"Fehler!\");",
"    }",
"}",
"catch (InputMismatchException e) {",
"    System.out.println(\"Noch ein Fehler!\");",
"}"
],
"errors": {
"8": "Fehler",
"12|13|14": "Fehler",
"8|9|10": "Fehler"
}
},
{
"id": "f2",
"type": "open",
"q": ""
}
],
"solution": [
{
"t": "ul",
"items": [
"Zeile 8: Der Name der Ausnahme ist falsch geschrieben. Richtig ist InputMismatchException. BlueJ markiert die Zeile rot.",
"Zeilen 12 bis 14: Hinter der Schleife steht ein catch-Block ohne try-Block. Ein catch gehört immer direkt hinter ein try. BlueJ markiert die Zeile rot. Der Block wird gestrichen.",
"Denkfehler im catch-Block (Zeilen 8 bis 10): Die Zeile `scanner.nextLine();` fehlt. Die falsche Eingabe bleibt im Eingabespeicher liegen. nextInt() liest sie bei jedem Durchlauf wieder: Die Schleife gibt endlos „Anzahl:“ und „Fehler!“ aus."
]
}
]
},
{
"id": "A6",
"nr": "6",
"tier": "standard",
"title": "Text in Zahl umwandeln",
"x": "Was gibt das Programmstück aus? Notieren Sie die Ausgabe und erklären Sie sie.",
"items": [
{
"id": "s1",
"type": "show",
"blocks": [
{
"t": "code",
"code": "String text1 = \"25\";\nString text2 = \"17\";\nSystem.out.println(text1 + text2);\nSystem.out.println(Integer.parseInt(text1) + Integer.parseInt(text2));"
}
]
},
{
"id": "f2",
"type": "code",
"q": ""
}
],
"solution": [
{
"t": "code",
"code": "String text1 = \"25\";\nString text2 = \"17\";\nSystem.out.println(text1 + text2);\nSystem.out.println(Integer.parseInt(text1) + Integer.parseInt(text2));",
"out": "2517\n42"
},
{
"t": "p",
"x": "Erklärung: Bei Texten hängt das Pluszeichen die Zeichenketten aneinander: Aus \"25\" und \"17\" wird \"2517\". Erst nach der Umwandlung mit Integer.parseInt sind es Zahlen. Dann rechnet das Pluszeichen: 25 plus 17 ergibt 42."
}
]
},
{
"id": "A7",
"nr": "7",
"tier": "experte",
"title": "Komma erlaubt",
"x": "Die Methode Double.parseDouble versteht nur den Punkt. Die Buchhaltung tippt aber Kommas. Die String-Methode `text.replace(\",\", \".\")` ersetzt jedes Komma durch einen Punkt. Schreiben Sie die Methode wandleInZahl. Sie bekommt einen Text wie \"59,5\" und gibt die Kommazahl 59.5 zurück. Ist der Text keine Zahl, gibt sie die Meldung „Keine Zahl“ aus und liefert 0.0.",
"items": [
{
"id": "f1",
"type": "code",
"q": ""
}
],
"solution": [
{
"t": "code",
"code": "public class Umwandler {\n\n    public static double wandleInZahl(String text) {\n        try {\n            String mitPunkt = text.replace(\",\", \".\");\n            return Double.parseDouble(mitPunkt);\n        } catch (NumberFormatException e) {\n            System.out.println(\"Keine Zahl\");\n            return 0.0;\n        }\n    }\n\n    public static void main(String[] args) {\n        System.out.println(wandleInZahl(\"59,5\"));\n        System.out.println(wandleInZahl(\"abc\"));\n    }\n}",
"out": "59.5\nKeine Zahl\n0.0"
}
]
},
{
"id": "A8",
"nr": "8",
"tier": "experte",
"title": "Nicht jede Zahl ist sinnvoll",
"x": "Eine Menge von 0 oder -5 ist technisch eine gültige ganze Zahl. Sinnvoll ist sie nicht. Erweitern Sie das Programm Mengeneingabe: Die Schleife endet erst, wenn eine ganze Zahl größer als 0 eingegeben wurde. Bei 0 oder einer negativen Zahl erscheint „Fehler: Die Menge muss größer als 0 sein.“",
"items": [
{
"id": "code",
"type": "code",
"q": "Ihr Code (testen Sie ihn danach in BlueJ):"
}
],
"solution": [
{
"t": "p",
"x": "Im try-Block kommt eine Auswahl dazu."
},
{
"t": "code",
"code": "import java.util.InputMismatchException;\nimport java.util.Scanner;\n\npublic class Mengeneingabe {\n    public static void main(String[] args) {\n        Scanner scanner = new Scanner(System.in);\n        int menge = 0;\n        boolean gueltig = false;\n\n        while (gueltig == false) {\n            System.out.println(\"Menge:\");\n            try {\n                menge = scanner.nextInt();\n                if (menge > 0) {\n                    gueltig = true;\n                } else {\n                    System.out.println(\"Fehler: Die Menge muss größer als 0 sein.\");\n                }\n            } catch (InputMismatchException e) {\n                System.out.println(\"Fehler: Bitte eine ganze Zahl eingeben.\");\n                scanner.nextLine();\n            }\n        }\n\n        System.out.println(\"Bestellt: \" + menge + \" Stück\");\n        scanner.close();\n    }\n}",
"out": "Menge:\n> 0\nFehler: Die Menge muss größer als 0 sein.\nMenge:\n> -5\nFehler: Die Menge muss größer als 0 sein.\nMenge:\n> zwölf\nFehler: Bitte eine ganze Zahl eingeben.\nMenge:\n> 3\nBestellt: 3 Stück"
}
]
}
],
"reflexion": {
"q": "Fehler, die BlueJ beim Übersetzen rot markiert, und Ausnahmen, die erst beim Ausführen auftreten: Worin besteht der Unterschied? Nennen Sie für jede Sorte ein Beispiel.",
"a": "Fehler beim Übersetzen sind Verstöße gegen die Schreibregeln von Java. BlueJ markiert sie rot, das Programm lässt sich gar nicht starten. Beispiel: ein fehlendes Semikolon. Ausnahmen treten erst auf, während das Programm läuft. Das Programm ist richtig geschrieben, aber es passiert etwas Unerwartetes. Beispiel: Jemand gibt „zwölf“ ein, obwohl nextInt() eine ganze Zahl erwartet (InputMismatchException)."
},
"bezug": "Bildungsplan 12.1 (Ausnahmebehandlung mit try und catch)",
"bild": {
"id": "IMG-12.1-M19-01",
"alt": "Ein Sicherheitsnetz fängt eine herunterfallende Eingabekarte mit Fragezeichen auf.",
"prompt": "Flache Vektor-Illustration im freundlichen Lehrbuchstil, Pastellfarben (Gelb #FFF1A8, Hellblau #CFE3FF, Mintgrün #D3F2D9, Rosa #FFD6E2) mit Akzenten in Dunkelblau #2B3A8F, klare dunkle Konturen, leicht verspielt, heller Hintergrund (#FBFAF6). Ort: das helle Büro der wheresoft GmbH, eines kleinen Softwarehauses. Personen jugendlich bis jung erwachsen, divers, freundlich. Motiv: Ein Sicherheitsnetz fängt eine herunterfallende Eingabekarte mit Fragezeichen auf. Ein freundlicher Roboter (das Programm) arbeitet unbeschadet weiter und hält eine neue, leere Karte hin. Kein Text, keine Buchstaben, keine Ziffern, keine Logos im Bild.",
"format": "16:9, mindestens 1600 × 900 Pixel"
},
"einstiegLsg": [
{
"t": "p",
"x": "**a)** nextInt() b) Das Programm ist mit einer roten Fehlermeldung (InputMismatchException) abgebrochen. c) `while (gueltig == false) {` oder kürzer `while (!gueltig) {`"
}
]
};
