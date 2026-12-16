window.LEHRKRAFT = window.LEHRKRAFT || {};
window.LEHRKRAFT["12.1-M19"] = {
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
"m": 30,
"so": "Plenum",
"x": "Zuerst ein Programm ohne try starten und „zwölf“ eingeben: rote Meldung im Terminal lesen, den Namen der Ausnahme suchen. Dann das Programm SichereEingabe mit beiden Eingaben starten. Den Ablauf mit dem Finger am Code verfolgen (welche Zeilen werden übersprungen?). Danach die Schleife aus Abschnitt 3."
},
{
"l": "Arbeitsphase",
"m": 35,
"so": "Einzelarbeit / Partnerarbeit",
"x": "Aufgaben 1 bis 3 auf Papier, Aufgabe 4 am Rechner, Aufgaben 5 und 6 auf Papier."
},
{
"l": "Sicherung und Reflexion",
"m": 15,
"so": "Plenum",
"x": "Aufgabe 5 gemeinsam, Reflexionsfrage."
}
],
"qa": [],
"pool": [
{
"id": "12.1-M19-A1",
"afb": "I",
"p": 5,
"type": "open",
"q": "**Welche Eingabe führt zu einer Ausnahme?**. Das Programm liest mit `scanner.nextInt()`. Schreiben Sie hinter jede Eingabe „in Ordnung“ oder „Ausnahme“.\na) 12\nb) zwölf\nc) 12,5\nd) -3\ne) 12 Stück",
"loesung": "a) in Ordnung b) Ausnahme c) Ausnahme (12,5 ist keine ganze Zahl) d) in Ordnung (auch negative ganze Zahlen sind ganze Zahlen) e) in Ordnung: nextInt() liest nur die 12. Das Wort Stück bleibt aber im Eingabespeicher liegen und stört die nächste Eingabe.",
"eh": [
{
"p": 1,
"x": "a) in Ordnung"
},
{
"p": 1,
"x": "b) Ausnahme"
},
{
"p": 1,
"x": "c) Ausnahme (12,5 ist keine ganze Zahl)"
},
{
"p": 1,
"x": "d) in Ordnung (auch negative ganze Zahlen sind ganze Zahlen)"
},
{
"p": 1,
"x": "e) in Ordnung: nextInt() liest nur die 12. Das Wort Stück bleibt aber im Eingabespeicher liegen und stört die nächste Eingabe."
}
],
"space": 190,
"auto": true
},
{
"id": "12.1-M19-A2",
"afb": "I",
"p": 3,
"type": "open",
"q": "**Den Ablauf verfolgen**. Betrachten Sie das Programm SichereEingabe aus Abschnitt 2. Die Ausgabezeilen sind: (1) Bestellt: … Stück, (2) Fehler: Bitte eine ganze Zahl eingeben., (3) Das Programm läuft weiter.\na) Welche dieser Zeilen erscheinen bei der Eingabe 7?\nb) Welche dieser Zeilen erscheinen bei der Eingabe abc?\nc) Warum erscheint Zeile (3) in beiden Fällen?",
"loesung": "a) Die Zeilen (1) und (3). b) Die Zeilen (2) und (3). c) Zeile (3) steht hinter dem try-catch-Block. Egal ob eine Ausnahme aufgetreten ist oder nicht: Danach läuft das Programm normal weiter.",
"eh": [
{
"p": 1,
"x": "a) Die Zeilen (1) und (3)."
},
{
"p": 1,
"x": "b) Die Zeilen (2) und (3)."
},
{
"p": 1,
"x": "c) Zeile (3) steht hinter dem try-catch-Block. Egal ob eine Ausnahme aufgetreten ist oder nicht: Danach läuft das Programm normal weiter."
}
],
"space": 130,
"auto": true
},
{
"id": "12.1-M19-A3",
"afb": "I",
"p": 2,
"type": "open",
"q": "**Lückencode**. Ergänzen Sie die vier Lücken.",
"loesung": "Die Lücken der Reihe nach: try, catch, e, println.",
"eh": [
{
"p": 2,
"x": "vollständig und fachlich richtig (siehe Lösung)"
}
],
"space": 70,
"auto": true,
"code": "System.out.println(\"Stundensatz in Euro:\");\n_____ {\n    double stundensatz = scanner.nextDouble();\n    System.out.println(\"Stundensatz: \" + stundensatz);\n} _____ (InputMismatchException _____) {\n    System.out._____(\"Fehler: Bitte eine Zahl eingeben.\");\n}",
"lines": false
},
{
"id": "12.1-M19-A4",
"afb": "II",
"p": 4,
"type": "open",
"q": "**Eine sichere Preiseingabe**. Schreiben Sie die Klasse Preiseingabe. Das Programm fragt so lange nach einem Preis (Kommazahl), bis die Eingabe gültig ist. Danach gibt es den Bruttopreis aus (Preis mal 1.19). Ein Programmlauf:\nIhr Code (testen Sie ihn danach in BlueJ):",
"loesung": "Erklärung: Die Variable preis wird vor der Schleife deklariert, damit sie hinter der Schleife noch bekannt ist. Die Zeile `gueltig = true;` wird nur erreicht, wenn nextDouble() ohne Ausnahme durchgelaufen ist.",
"eh": [
{
"p": 4,
"x": "vollständig und fachlich richtig (siehe Lösung)"
}
],
"space": 70,
"auto": true,
"lcode": "import java.util.InputMismatchException;\nimport java.util.Scanner;\n\npublic class Preiseingabe {\n    public static void main(String[] args) {\n        Scanner scanner = new Scanner(System.in);\n        double preis = 0.0;\n        boolean gueltig = false;\n\n        while (gueltig == false) {\n            System.out.println(\"Preis in Euro:\");\n            try {\n                preis = scanner.nextDouble();\n                gueltig = true;\n            } catch (InputMismatchException e) {\n                System.out.println(\"Fehler: Bitte eine Zahl eingeben.\");\n                scanner.nextLine();\n            }\n        }\n\n        System.out.println(\"Bruttopreis: \" + preis * 1.19 + \" Euro\");\n        scanner.close();\n    }\n}"
},
{
"id": "12.1-M19-A5",
"afb": "II",
"p": 7,
"type": "open",
"q": "**Fehlersuche**. Das Programmstück enthält drei Fehler. Zwei markiert BlueJ rot. Der dritte ist ein Denkfehler: Bei einer falschen Eingabe läuft die Schleife endlos.",
"loesung": "Siehe Lösung im Blatt.",
"eh": [
{
"p": 6,
"x": "vollständig und fachlich richtig (siehe Lösung)"
},
{
"p": 1,
"x": "vollständig und fachlich richtig (siehe Lösung)"
}
],
"space": 100,
"auto": true,
"code": "boolean gueltig = false;\nint anzahl = 0;\nwhile (gueltig == false) {\n    System.out.println(\"Anzahl:\");\n    try {\n        anzahl = scanner.nextInt();\n        gueltig = true;\n    } catch (InputMismatchExeption e) {\n        System.out.println(\"Fehler!\");\n    }\n}\ncatch (InputMismatchException e) {\n    System.out.println(\"Noch ein Fehler!\");\n}",
"lines": false
},
{
"id": "12.1-M19-A6",
"afb": "II",
"p": 4,
"type": "open",
"q": "**Text in Zahl umwandeln**. Was gibt das Programmstück aus? Notieren Sie die Ausgabe und erklären Sie sie.",
"loesung": "Erklärung: Bei Texten hängt das Pluszeichen die Zeichenketten aneinander: Aus \"25\" und \"17\" wird \"2517\". Erst nach der Umwandlung mit Integer.parseInt sind es Zahlen. Dann rechnet das Pluszeichen: 25 plus 17 ergibt 42.",
"eh": [
{
"p": 4,
"x": "vollständig und fachlich richtig (siehe Lösung)"
}
],
"space": 70,
"auto": true,
"code": "String text1 = \"25\";\nString text2 = \"17\";\nSystem.out.println(text1 + text2);\nSystem.out.println(Integer.parseInt(text1) + Integer.parseInt(text2));",
"lines": false,
"lcode": "String text1 = \"25\";\nString text2 = \"17\";\nSystem.out.println(text1 + text2);\nSystem.out.println(Integer.parseInt(text1) + Integer.parseInt(text2));"
},
{
"id": "12.1-M19-A7",
"afb": "III",
"p": 4,
"type": "open",
"q": "**Komma erlaubt**. Die Methode Double.parseDouble versteht nur den Punkt. Die Buchhaltung tippt aber Kommas. Die String-Methode `text.replace(\",\", \".\")` ersetzt jedes Komma durch einen Punkt. Schreiben Sie die Methode wandleInZahl. Sie bekommt einen Text wie \"59,5\" und gibt die Kommazahl 59.5 zurück. Ist der Text keine Zahl, gibt sie die Meldung „Keine Zahl“ aus und liefert 0.0.",
"loesung": "Siehe Lösung im Blatt.",
"eh": [
{
"p": 4,
"x": "vollständig und fachlich richtig (siehe Lösung)"
}
],
"space": 70,
"auto": true,
"lcode": "public class Umwandler {\n\n    public static double wandleInZahl(String text) {\n        try {\n            String mitPunkt = text.replace(\",\", \".\");\n            return Double.parseDouble(mitPunkt);\n        } catch (NumberFormatException e) {\n            System.out.println(\"Keine Zahl\");\n            return 0.0;\n        }\n    }\n\n    public static void main(String[] args) {\n        System.out.println(wandleInZahl(\"59,5\"));\n        System.out.println(wandleInZahl(\"abc\"));\n    }\n}"
},
{
"id": "12.1-M19-A8",
"afb": "III",
"p": 4,
"type": "open",
"q": "**Nicht jede Zahl ist sinnvoll**. Eine Menge von 0 oder -5 ist technisch eine gültige ganze Zahl. Sinnvoll ist sie nicht. Erweitern Sie das Programm Mengeneingabe: Die Schleife endet erst, wenn eine ganze Zahl größer als 0 eingegeben wurde. Bei 0 oder einer negativen Zahl erscheint „Fehler: Die Menge muss größer als 0 sein.“\nIhr Code (testen Sie ihn danach in BlueJ):",
"loesung": "Im try-Block kommt eine Auswahl dazu.",
"eh": [
{
"p": 4,
"x": "vollständig und fachlich richtig (siehe Lösung)"
}
],
"space": 70,
"auto": true,
"lcode": "import java.util.InputMismatchException;\nimport java.util.Scanner;\n\npublic class Mengeneingabe {\n    public static void main(String[] args) {\n        Scanner scanner = new Scanner(System.in);\n        int menge = 0;\n        boolean gueltig = false;\n\n        while (gueltig == false) {\n            System.out.println(\"Menge:\");\n            try {\n                menge = scanner.nextInt();\n                if (menge > 0) {\n                    gueltig = true;\n                } else {\n                    System.out.println(\"Fehler: Die Menge muss größer als 0 sein.\");\n                }\n            } catch (InputMismatchException e) {\n                System.out.println(\"Fehler: Bitte eine ganze Zahl eingeben.\");\n                scanner.nextLine();\n            }\n        }\n\n        System.out.println(\"Bestellt: \" + menge + \" Stück\");\n        scanner.close();\n    }\n}"
}
],
"ziel": "Die Lernenden fangen Eingabefehler mit try und catch ab, wiederholen eine Eingabe bis zur Gültigkeit und wandeln Texte in Zahlen um.",
"kopien": "Blatt M19 für alle.",
"vorbereitung": "keine besondere.",
"stolpersteine": "Das Wegräumen der falschen Eingabe mit scanner.nextLine() im catch-Block fehlt (Endlosschleife). Die Variable wird im try-Block deklariert und ist dahinter nicht mehr bekannt. Der Import von InputMismatchException fehlt.",
"hinweise": [
"**Hinweis zum Bildungsplan:** Der Bildungsplan nennt die Ausnahmebehandlung im Zusammenhang mit Eingabefehlern in grafischen Oberflächen. Das Blatt führt try und catch zuerst im vertrauten Terminalfenster ein. Blatt M20 wendet es im Fenster an."
]
};
