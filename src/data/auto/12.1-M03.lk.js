window.LEHRKRAFT = window.LEHRKRAFT || {};
window.LEHRKRAFT["12.1-M03"] = {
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
"x": "Main-Methode als fester Baustein, print und println live am Beamer zeigen, das Programm Rechnungsprogramm gemeinsam lesen, die Wertetabelle an der Tafel vormachen."
},
{
"l": "Arbeitsphase",
"m": 40,
"so": "Einzelarbeit / Partnerarbeit",
"x": "Aufgaben 1 und 2 auf Papier, Aufgabe 3 am Rechner, dann Standard."
},
{
"l": "Sicherung und Reflexion",
"m": 15,
"so": "Plenum",
"x": "Wertetabelle aus Aufgabe 4 vergleichen, Fehler aus Aufgabe 5 sammeln."
}
],
"qa": [],
"pool": [
{
"id": "12.1-M03-A1",
"afb": "I",
"p": 4,
"type": "open",
"q": "**Ausgabe vorhersagen**. Schreiben Sie genau auf, was im Terminal erscheint. Achten Sie auf Leerzeichen und Zeilenwechsel.",
"loesung": "Erklärung: print bleibt in der Zeile und fügt kein Leerzeichen ein, deshalb steht wheresoftGmbH zusammen. Erst println beendet die Zeile.",
"eh": [
{
"p": 4,
"x": "vollständig und fachlich richtig (siehe Lösung)"
}
],
"space": 70,
"auto": true,
"code": "System.out.print(\"wheresoft\");\nSystem.out.print(\"GmbH\");\nSystem.out.println(\" - Softwarehaus\");\nSystem.out.println(\"Rechnung\");",
"lines": false,
"lcode": "System.out.print(\"wheresoft\");\nSystem.out.print(\"GmbH\");\nSystem.out.println(\" - Softwarehaus\");\nSystem.out.println(\"Rechnung\");"
},
{
"id": "12.1-M03-A2",
"afb": "I",
"p": 1,
"type": "open",
"q": "**Zeilen sortieren**. Die Zeilen eines Programms sind durcheinandergeraten. Schreiben Sie die Buchstaben in der richtigen Reihenfolge auf. Richtige Reihenfolge:",
"loesung": "C, E, D, A, B, F. Die Buchstaben B und F sind austauschbar, weil beide Zeilen nur eine schließende Klammer enthalten. Erklärung: Zuerst kommt der Rahmen der Klasse, darin der Rahmen der main-Methode. Die Variable muss deklariert sein, bevor sie ausgegeben wird.",
"eh": [
{
"p": 1,
"x": "vollständig und fachlich richtig (siehe Lösung)"
}
],
"space": 70,
"auto": true,
"code": "A   System.out.println(\"Preis: \" + preis + \" Euro\");\nB   }\nC   public class Preisanzeige {\nD   double preis = 59.0;\nE   public static void main(String[] args) {\nF   }",
"lines": false
},
{
"id": "12.1-M03-A3",
"afb": "I",
"p": 2,
"type": "open",
"q": "**Das erste Programm**. Tippen Sie das Programm Rechnungsprogramm aus dem Informationsteil in BlueJ ein und starten Sie es. Vergleichen Sie die Ausgabe. Ändern Sie dann den Nettobetrag auf 350.0 und starten Sie erneut. Notieren Sie die neuen Werte.\na) Umsatzsteuer:                       Euro\nb) Bruttobetrag:                       Euro",
"loesung": "**a)** 66.5 Euro, b) 416.5 Euro. Erklärung: Es wurde nur ein Wert geändert. Weil die anderen Werte daraus berechnet werden, ändern sich Umsatzsteuer und Bruttobetrag mit.",
"eh": [
{
"p": 1,
"x": "a) vollständig und fachlich richtig (siehe Lösung)"
},
{
"p": 1,
"x": "b) vollständig und fachlich richtig (siehe Lösung)"
}
],
"space": 100,
"auto": true,
"lcode": "public class Rechnungsprogramm {\n    public static void main(String[] args) {\n        String empfaenger = \"Bäckerei Sonnenschein\";\n        double nettobetrag = 350.0;\n        double umsatzsteuer = nettobetrag * 0.19;\n        double bruttobetrag = nettobetrag + umsatzsteuer;\n\n        System.out.println(\"Rechnung der wheresoft GmbH\");\n        System.out.println(\"Empfänger: \" + empfaenger);\n        System.out.println(\"Nettobetrag: \" + nettobetrag + \" Euro\");\n        System.out.println(\"Umsatzsteuer: \" + umsatzsteuer + \" Euro\");\n        System.out.println(\"Bruttobetrag: \" + bruttobetrag + \" Euro\");\n    }\n}"
},
{
"id": "12.1-M03-A4",
"afb": "II",
"p": 12,
"type": "open",
"q": "**Wertetabelle**. Verfolgen Sie das Programmstück und füllen Sie die Tabelle aus. Tragen Sie einen Strich ein, solange eine Variable noch nicht existiert.\nNotieren Sie für jeden Fehler: Zeile, Fehler, Korrektur.",
"loesung": "Erklärung: Nach Zeile 4 bleibt gesamt bei 150.0, obwohl menge jetzt 5 ist. Erst die neue Zuweisung in Zeile 5 berechnet gesamt neu. Nach Zeile 6 ändert sich gesamt ebenfalls nicht mehr.",
"eh": [
{
"p": 12,
"x": "vollständig und fachlich richtig (siehe Lösung); Teilpunkte nach Anteil"
}
],
"space": 130,
"auto": true,
"code": "int menge = 3;\ndouble einzelpreis = 50.0;\ndouble gesamt = menge * einzelpreis;\nmenge = menge + 2;\ngesamt = menge * einzelpreis;\neinzelpreis = einzelpreis - 10.0;",
"lines": false
},
{
"id": "12.1-M03-A5",
"afb": "II",
"p": 12,
"type": "open",
"q": "**Fehlersuche**. Das Programm enthält fünf Fehler. Notieren Sie die Zeilennummer und die Korrektur.",
"loesung": "Siehe Lösung im Blatt.",
"eh": [
{
"p": 12,
"x": "vollständig und fachlich richtig (siehe Lösung); Teilpunkte nach Anteil"
}
],
"space": 100,
"auto": true,
"code": "public class Start {\n    public void main(String[] args) {\n        String firma = \"wheresoft GmbH\"\n        System.out.printn(\"Willkommen bei \" + firma);\n        System.out.println(Guten Tag);\n    }",
"lines": false,
"lcode": "public class Start {\n    public static void main(String[] args) {\n        String firma = \"wheresoft GmbH\";\n        System.out.println(\"Willkommen bei \" + firma);\n        System.out.println(\"Guten Tag\");\n    }\n}"
},
{
"id": "12.1-M03-A6",
"afb": "II",
"p": 4,
"type": "open",
"q": "**Rechnungskopf programmieren**. Schreiben Sie die Klasse Rechnungskopf mit einer main-Methode. Speichern Sie die Rechnungsnummer 1001, den Empfänger „Zweirad Kettenblatt“ und den Betrag 150.5 in drei Variablen mit passendem Datentyp. Das Programm soll genau diese drei Zeilen ausgeben:\nIhr Code (testen Sie ihn danach in BlueJ):",
"loesung": "Erklärung: Die Rechnungsnummer ist eine ganze Zahl (int), der Empfänger ein Text (String), der Betrag eine Kommazahl (double). Die Leerzeichen hinter „Nr.“ und vor „Euro“ stehen im Text.",
"eh": [
{
"p": 4,
"x": "vollständig und fachlich richtig (siehe Lösung)"
}
],
"space": 70,
"auto": true,
"lcode": "public class Rechnungskopf {\n    public static void main(String[] args) {\n        int rechnungsnummer = 1001;\n        String empfaenger = \"Zweirad Kettenblatt\";\n        double betrag = 150.5;\n\n        System.out.println(\"Rechnung Nr. \" + rechnungsnummer);\n        System.out.println(\"Empfänger: \" + empfaenger);\n        System.out.println(\"Betrag: \" + betrag + \" Euro\");\n    }\n}"
},
{
"id": "12.1-M03-A7",
"afb": "III",
"p": 4,
"type": "open",
"q": "**Genau hinsehen**. Was gibt das Programmstück aus? Notieren Sie die drei Zeilen und erklären Sie den Unterschied.",
"loesung": "Erklärung: Java arbeitet von links nach rechts. In der ersten Ausgabe wird zuerst der Text mit 5 verkettet, das Ergebnis ist ein Text. Danach wird 10 angehängt. In der zweiten Ausgabe wird wegen der Klammern zuerst gerechnet. In der dritten Ausgabe stehen links zwei Zahlen, also wird zuerst gerechnet und dann der Text angehängt.",
"eh": [
{
"p": 4,
"x": "vollständig und fachlich richtig (siehe Lösung)"
}
],
"space": 70,
"auto": true,
"code": "int a = 5;\nint b = 10;\nSystem.out.println(\"Summe: \" + a + b);\nSystem.out.println(\"Summe: \" + (a + b));\nSystem.out.println(a + b + \" ist die Summe\");",
"lines": false,
"lcode": "int a = 5;\nint b = 10;\nSystem.out.println(\"Summe: \" + a + b);\nSystem.out.println(\"Summe: \" + (a + b));\nSystem.out.println(a + b + \" ist die Summe\");"
},
{
"id": "12.1-M03-A8",
"afb": "III",
"p": 4,
"type": "open",
"q": "**Skonto berechnen**. Ein Kunde der wheresoft GmbH bezahlt eine Rechnung über 1190.0 Euro sofort. Er darf dafür 2 Prozent Skonto abziehen. Schreiben Sie die Klasse Skontorechner. Das Programm berechnet den Skontobetrag und den Zahlbetrag und gibt beide Werte mit einem erklärenden Text aus.\nIhr Code (testen Sie ihn danach in BlueJ):",
"loesung": "Erklärung: 2 Prozent entsprechen dem Faktor 0.02. Der Skontobetrag wird vom Bruttobetrag abgezogen.",
"eh": [
{
"p": 4,
"x": "vollständig und fachlich richtig (siehe Lösung)"
}
],
"space": 70,
"auto": true,
"lcode": "public class Skontorechner {\n    public static void main(String[] args) {\n        double bruttobetrag = 1190.0;\n        double skontobetrag = bruttobetrag * 0.02;      // 2 Prozent\n        double zahlbetrag = bruttobetrag - skontobetrag;\n\n        System.out.println(\"Skontobetrag: \" + skontobetrag + \" Euro\");\n        System.out.println(\"Zahlbetrag: \" + zahlbetrag + \" Euro\");\n    }\n}"
}
],
"ziel": "Die Lernenden starten ein Programm über die main-Methode, geben Texte und Variablen mit print und println aus, verketten mit + und verfolgen eine Sequenz mit der Wertetabelle.",
"kopien": "Blatt M03 für alle.",
"vorbereitung": "Im Terminalfenster von BlueJ die Option „Bildschirm bei Methodenaufruf löschen“ zeigen."
};
