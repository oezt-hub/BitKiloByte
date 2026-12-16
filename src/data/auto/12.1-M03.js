window.CONTENT = window.CONTENT || {};
window.CONTENT["12.1-M03"] = {
"auto": true,
"situation": "Die Klasse Rechnung hat jetzt Attribute. Aber noch passiert nichts: Ein Bauplan allein tut nichts. Die Buchhaltung möchte endlich etwas sehen. Ihr erstes Programm soll einen Rechnungskopf im Terminalfenster ausgeben und den Bruttobetrag berechnen.",
"ziel": "Am Ende der Stunde können Sie ein Java-Programm mit der main-Methode starten, Texte und Variablen ausgeben und den Ablauf mit einer Wertetabelle nachverfolgen.",
"einstieg": [
{
"id": "a",
"type": "open",
"lbl": "a",
"q": "Nennen Sie den passenden Datentyp: 19.99 – \"Köln\" – true – 42"
},
{
"id": "b",
"type": "open",
"lbl": "b",
"q": "Was ist an dieser Zeile falsch? `private string ort`"
},
{
"id": "c",
"type": "open",
"lbl": "c",
"q": "Was bewirkt das Zeichen = in der Zeile `private double preis = 59.0;`?"
}
],
"info": [
{
"title": "Die main-Methode ist der Startpunkt",
"blocks": [
{
"t": "p",
"x": "Damit ein Java-Programm startet, braucht es die main-Methode. Sie hat immer denselben Aufbau:"
},
{
"t": "code",
"code": "    public static void main(String[] args) {\n        // hier steht der Ablauf des Programms\n    }"
},
{
"t": "p",
"x": "Sie müssen diese Zeile noch nicht in allen Einzelheiten verstehen. Schreiben Sie sie genau so ab. Zur Orientierung: `public` heißt öffentlich, `static` heißt, dass zum Starten kein Objekt nötig ist, `void` heißt, dass nichts zurückgegeben wird. `String[] args` sind Startwerte, die wir nicht benutzen."
},
{
"t": "box",
"kind": "merke",
"x": "Jedes Java-Programm beginnt in der main-Methode. Die Anweisungen werden von oben nach unten ausgeführt, eine nach der anderen. Diese Abfolge heißt **Sequenz**."
}
]
},
{
"title": "Texte ausgeben",
"blocks": [
{
"t": "code",
"code": "System.out.print(\"Rechnung \");\nSystem.out.print(\"Nr. 1001\");\nSystem.out.println();\nSystem.out.println(\"wheresoft GmbH\");\nSystem.out.println(\"Softwarehaus\");",
"out": "Rechnung Nr. 1001\nwheresoft GmbH\nSoftwarehaus"
},
{
"t": "ul",
"items": [
"`System.out.print(…)` gibt den Text aus und bleibt in derselben Zeile.",
"`System.out.println(…)` gibt den Text aus und beginnt danach eine neue Zeile. Die Buchstaben ln stehen für „line“ (Zeile).",
"Der Text steht in geraden Anführungszeichen."
]
},
{
"t": "box",
"kind": "achtung",
"x": "`print` setzt kein Leerzeichen. Aus `print(\"Hier steht\");` und `print(\"der Text\");` wird im Terminal `Hier stehtder Text`. Das Leerzeichen muss im Text selbst stehen."
}
]
},
{
"title": "Variablen in der main-Methode",
"blocks": [
{
"t": "p",
"x": "In der main-Methode können Sie Werte in Variablen speichern. Das funktioniert wie bei Attributen, nur ohne das Wort private: Datentyp, Name, Zuweisung, Semikolon."
},
{
"t": "code",
"code": "int menge = 3;\ndouble einzelpreis = 59.0;\ndouble gesamtpreis = menge * einzelpreis;\nSystem.out.println(gesamtpreis);\nSystem.out.println(\"Gesamtpreis: \" + gesamtpreis + \" Euro\");",
"out": "177.0\nGesamtpreis: 177.0 Euro"
},
{
"t": "ul",
"items": [
"Rechenzeichen in Java: `+` (plus), `-` (minus), `*` (mal), `/` (geteilt).",
"Das Pluszeichen verbindet auch Texte mit Variablen. Das heißt **Verkettung**."
]
},
{
"t": "box",
"kind": "achtung",
"x": "Vorsicht bei Text und Zahlen mit Pluszeichen. `\"Summe: \" + 5 + 10` ergibt den Text `Summe: 510`. Mit Klammern rechnet Java zuerst: `\"Summe: \" + (5 + 10)` ergibt `Summe: 15`."
}
]
},
{
"title": "Ein vollständiges Programm",
"blocks": [
{
"t": "code",
"code": "public class Rechnungsprogramm {\n    public static void main(String[] args) {\n        String empfaenger = \"Bäckerei Sonnenschein\";        // Text\n        double nettobetrag = 200.0;                         // Kommazahl\n        double umsatzsteuer = nettobetrag * 0.19;           // 19 Prozent berechnen\n        double bruttobetrag = nettobetrag + umsatzsteuer;   // addieren\n\n        System.out.println(\"Rechnung der wheresoft GmbH\");\n        System.out.println(\"Empfänger: \" + empfaenger);\n        System.out.println(\"Nettobetrag: \" + nettobetrag + \" Euro\");\n        System.out.println(\"Umsatzsteuer: \" + umsatzsteuer + \" Euro\");\n        System.out.println(\"Bruttobetrag: \" + bruttobetrag + \" Euro\");\n    }\n}",
"out": "Rechnung der wheresoft GmbH\nEmpfänger: Bäckerei Sonnenschein\nNettobetrag: 200.0 Euro\nUmsatzsteuer: 38.0 Euro\nBruttobetrag: 238.0 Euro"
}
]
},
{
"title": "Das Programm in BlueJ starten",
"blocks": [
{
"t": "box",
"kind": "bluej",
"x": "1. Legen Sie die Klasse Rechnungsprogramm an, tippen Sie den Code ein und klicken Sie auf **Übersetzen**.",
"items": [
"2. Klicken Sie mit der rechten Maustaste auf den Kasten Rechnungsprogramm. Wählen Sie `void main(String[] args)`.",
"3. Es erscheint ein kleines Fenster mit geschweiften Klammern. Bestätigen Sie einfach mit OK.",
"4. Das **Terminalfenster** öffnet sich und zeigt die Ausgabe. Falls es nicht erscheint: Menü **Ansicht**, Punkt **Terminal anzeigen**.",
"5. Tipp für Ordnung: Im Terminalfenster im Menü **Optionen** den Punkt **Bildschirm bei Methodenaufruf löschen** einschalten."
]
}
]
},
{
"title": "Die Wertetabelle",
"blocks": [
{
"t": "p",
"x": "Mit einer Wertetabelle verfolgen Sie Schritt für Schritt, welchen Wert jede Variable hat. Nach jeder Zeile des Programms schreiben Sie die aktuellen Werte auf. Eine Variable behält ihren Wert, bis ihr ein neuer Wert zugewiesen wird."
},
{
"t": "code",
"code": "int a = 5;\nint b = a + 3;\na = a * 2;"
},
{
"t": "table",
"head": [
"**Nach Zeile**",
"**a**",
"**b**"
],
"rows": [
[
"`int a = 5;`",
"5",
"–"
],
[
"`int b = a + 3;`",
"5",
"8"
],
[
"`a = a * 2;`",
"10",
"8"
]
]
},
{
"t": "box",
"kind": "merke",
"x": "Eine Zuweisung wird von rechts nach links gelesen: Erst wird die rechte Seite ausgerechnet, dann wird das Ergebnis in der Variablen links gespeichert. Der Wert von b ändert sich nicht nachträglich mit, wenn a sich ändert."
}
]
}
],
"aufgaben": [
{
"id": "A1",
"nr": "1",
"tier": "basis",
"title": "Ausgabe vorhersagen",
"x": "Schreiben Sie genau auf, was im Terminal erscheint. Achten Sie auf Leerzeichen und Zeilenwechsel.",
"items": [
{
"id": "s1",
"type": "show",
"blocks": [
{
"t": "code",
"code": "System.out.print(\"wheresoft\");\nSystem.out.print(\"GmbH\");\nSystem.out.println(\" - Softwarehaus\");\nSystem.out.println(\"Rechnung\");"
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
"code": "System.out.print(\"wheresoft\");\nSystem.out.print(\"GmbH\");\nSystem.out.println(\" - Softwarehaus\");\nSystem.out.println(\"Rechnung\");",
"out": "wheresoftGmbH - Softwarehaus\nRechnung"
},
{
"t": "p",
"x": "Erklärung: print bleibt in der Zeile und fügt kein Leerzeichen ein, deshalb steht wheresoftGmbH zusammen. Erst println beendet die Zeile."
}
]
},
{
"id": "A2",
"nr": "2",
"tier": "basis",
"title": "Zeilen sortieren",
"x": "Die Zeilen eines Programms sind durcheinandergeraten. Schreiben Sie die Buchstaben in der richtigen Reihenfolge auf.",
"items": [
{
"id": "s1",
"type": "show",
"blocks": [
{
"t": "code",
"code": "A   System.out.println(\"Preis: \" + preis + \" Euro\");\nB   }\nC   public class Preisanzeige {\nD   double preis = 59.0;\nE   public static void main(String[] args) {\nF   }"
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
"x": "C, E, D, A, B, F. Die Buchstaben B und F sind austauschbar, weil beide Zeilen nur eine schließende Klammer enthalten. Erklärung: Zuerst kommt der Rahmen der Klasse, darin der Rahmen der main-Methode. Die Variable muss deklariert sein, bevor sie ausgegeben wird."
}
]
},
{
"id": "A3",
"nr": "3",
"tier": "basis",
"title": "Das erste Programm",
"x": "Tippen Sie das Programm Rechnungsprogramm aus dem Informationsteil in BlueJ ein und starten Sie es. Vergleichen Sie die Ausgabe. Ändern Sie dann den Nettobetrag auf 350.0 und starten Sie erneut. Notieren Sie die neuen Werte.",
"items": [
{
"id": "a",
"type": "open",
"lbl": "a",
"q": "Umsatzsteuer:                       Euro"
},
{
"id": "b",
"type": "open",
"lbl": "b",
"q": "Bruttobetrag:                       Euro"
}
],
"solution": [
{
"t": "code",
"code": "public class Rechnungsprogramm {\n    public static void main(String[] args) {\n        String empfaenger = \"Bäckerei Sonnenschein\";\n        double nettobetrag = 350.0;\n        double umsatzsteuer = nettobetrag * 0.19;\n        double bruttobetrag = nettobetrag + umsatzsteuer;\n\n        System.out.println(\"Rechnung der wheresoft GmbH\");\n        System.out.println(\"Empfänger: \" + empfaenger);\n        System.out.println(\"Nettobetrag: \" + nettobetrag + \" Euro\");\n        System.out.println(\"Umsatzsteuer: \" + umsatzsteuer + \" Euro\");\n        System.out.println(\"Bruttobetrag: \" + bruttobetrag + \" Euro\");\n    }\n}",
"out": "Rechnung der wheresoft GmbH\nEmpfänger: Bäckerei Sonnenschein\nNettobetrag: 350.0 Euro\nUmsatzsteuer: 66.5 Euro\nBruttobetrag: 416.5 Euro"
},
{
"t": "p",
"x": "**a)** 66.5 Euro, b) 416.5 Euro. Erklärung: Es wurde nur ein Wert geändert. Weil die anderen Werte daraus berechnet werden, ändern sich Umsatzsteuer und Bruttobetrag mit."
}
]
},
{
"id": "A4",
"nr": "4",
"tier": "standard",
"title": "Wertetabelle",
"x": "Verfolgen Sie das Programmstück und füllen Sie die Tabelle aus. Tragen Sie einen Strich ein, solange eine Variable noch nicht existiert.",
"items": [
{
"id": "s1",
"type": "bugs",
"lines": [
"int menge = 3;",
"double einzelpreis = 50.0;",
"double gesamt = menge * einzelpreis;",
"menge = menge + 2;",
"gesamt = menge * einzelpreis;",
"einzelpreis = einzelpreis - 10.0;"
],
"errors": {
"4": "Fehler",
"5": "Fehler",
"6": "Fehler"
}
},
{
"id": "s2",
"type": "trace",
"head": [
"**Nach Zeile**",
"**menge**",
"**einzelpreis**",
"**gesamt**"
],
"rows": [
[
"=1",
"3",
"–",
"–"
],
[
"=2",
"3",
"50.0",
"–"
],
[
"=3",
"3",
"50.0",
"150.0"
],
[
"=4",
"5",
"50.0",
"150.0"
],
[
"=5",
"5",
"50.0",
"250.0"
],
[
"=6",
"5",
"40.0",
"250.0"
]
]
},
{
"id": "notiz",
"type": "open",
"q": "Notieren Sie für jeden Fehler: Zeile, Fehler, Korrektur.",
"core": false
}
],
"solution": [
{
"t": "table",
"head": [
"**Nach Zeile**",
"**menge**",
"**einzelpreis**",
"**gesamt**"
],
"rows": [
[
"1",
"3",
"–",
"–"
],
[
"2",
"3",
"50.0",
"–"
],
[
"3",
"3",
"50.0",
"150.0"
],
[
"4",
"5",
"50.0",
"150.0"
],
[
"5",
"5",
"50.0",
"250.0"
],
[
"6",
"5",
"40.0",
"250.0"
]
]
},
{
"t": "p",
"x": "Erklärung: Nach Zeile 4 bleibt gesamt bei 150.0, obwohl menge jetzt 5 ist. Erst die neue Zuweisung in Zeile 5 berechnet gesamt neu. Nach Zeile 6 ändert sich gesamt ebenfalls nicht mehr."
}
]
},
{
"id": "A5",
"nr": "5",
"tier": "standard",
"title": "Fehlersuche",
"x": "Das Programm enthält fünf Fehler. Notieren Sie die Zeilennummer und die Korrektur.",
"items": [
{
"id": "s1",
"type": "bugs",
"lines": [
"public class Start {",
"    public void main(String[] args) {",
"        String firma = \"wheresoft GmbH\"",
"        System.out.printn(\"Willkommen bei \" + firma);",
"        System.out.println(Guten Tag);",
"    }"
],
"errors": {
"2": "Fehler",
"3": "Fehler",
"4": "Fehler",
"5": "Fehler",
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
"Zeile 2: Das Wort static fehlt. BlueJ übersetzt die Klasse zwar, bietet die Methode aber nicht als Startpunkt an.",
"Zeile 3: Das Semikolon fehlt.",
"Zeile 4: printn muss println heißen.",
"Zeile 5: Die Anführungszeichen um den Text fehlen.",
"Nach Zeile 6: Die schließende Klammer der Klasse fehlt."
]
},
{
"t": "code",
"code": "public class Start {\n    public static void main(String[] args) {\n        String firma = \"wheresoft GmbH\";\n        System.out.println(\"Willkommen bei \" + firma);\n        System.out.println(\"Guten Tag\");\n    }\n}",
"out": "Willkommen bei wheresoft GmbH\nGuten Tag"
}
]
},
{
"id": "A6",
"nr": "6",
"tier": "standard",
"title": "Rechnungskopf programmieren",
"x": "Schreiben Sie die Klasse Rechnungskopf mit einer main-Methode. Speichern Sie die Rechnungsnummer 1001, den Empfänger „Zweirad Kettenblatt“ und den Betrag 150.5 in drei Variablen mit passendem Datentyp. Das Programm soll genau diese drei Zeilen ausgeben:",
"items": [
{
"id": "s1",
"type": "show",
"blocks": [
{
"t": "out",
"x": "Rechnung Nr. 1001\nEmpfänger: Zweirad Kettenblatt\nBetrag: 150.5 Euro"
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
"code": "public class Rechnungskopf {\n    public static void main(String[] args) {\n        int rechnungsnummer = 1001;\n        String empfaenger = \"Zweirad Kettenblatt\";\n        double betrag = 150.5;\n\n        System.out.println(\"Rechnung Nr. \" + rechnungsnummer);\n        System.out.println(\"Empfänger: \" + empfaenger);\n        System.out.println(\"Betrag: \" + betrag + \" Euro\");\n    }\n}",
"out": "Rechnung Nr. 1001\nEmpfänger: Zweirad Kettenblatt\nBetrag: 150.5 Euro"
},
{
"t": "p",
"x": "Erklärung: Die Rechnungsnummer ist eine ganze Zahl (int), der Empfänger ein Text (String), der Betrag eine Kommazahl (double). Die Leerzeichen hinter „Nr.“ und vor „Euro“ stehen im Text."
}
]
},
{
"id": "A7",
"nr": "7",
"tier": "experte",
"title": "Genau hinsehen",
"x": "Was gibt das Programmstück aus? Notieren Sie die drei Zeilen und erklären Sie den Unterschied.",
"items": [
{
"id": "s1",
"type": "show",
"blocks": [
{
"t": "code",
"code": "int a = 5;\nint b = 10;\nSystem.out.println(\"Summe: \" + a + b);\nSystem.out.println(\"Summe: \" + (a + b));\nSystem.out.println(a + b + \" ist die Summe\");"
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
"code": "int a = 5;\nint b = 10;\nSystem.out.println(\"Summe: \" + a + b);\nSystem.out.println(\"Summe: \" + (a + b));\nSystem.out.println(a + b + \" ist die Summe\");",
"out": "Summe: 510\nSumme: 15\n15 ist die Summe"
},
{
"t": "p",
"x": "Erklärung: Java arbeitet von links nach rechts. In der ersten Ausgabe wird zuerst der Text mit 5 verkettet, das Ergebnis ist ein Text. Danach wird 10 angehängt. In der zweiten Ausgabe wird wegen der Klammern zuerst gerechnet. In der dritten Ausgabe stehen links zwei Zahlen, also wird zuerst gerechnet und dann der Text angehängt."
}
]
},
{
"id": "A8",
"nr": "8",
"tier": "experte",
"title": "Skonto berechnen",
"x": "Ein Kunde der wheresoft GmbH bezahlt eine Rechnung über 1190.0 Euro sofort. Er darf dafür 2 Prozent Skonto abziehen. Schreiben Sie die Klasse Skontorechner. Das Programm berechnet den Skontobetrag und den Zahlbetrag und gibt beide Werte mit einem erklärenden Text aus.",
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
"code": "public class Skontorechner {\n    public static void main(String[] args) {\n        double bruttobetrag = 1190.0;\n        double skontobetrag = bruttobetrag * 0.02;      // 2 Prozent\n        double zahlbetrag = bruttobetrag - skontobetrag;\n\n        System.out.println(\"Skontobetrag: \" + skontobetrag + \" Euro\");\n        System.out.println(\"Zahlbetrag: \" + zahlbetrag + \" Euro\");\n    }\n}",
"out": "Skontobetrag: 23.8 Euro\nZahlbetrag: 1166.2 Euro"
},
{
"t": "p",
"x": "Erklärung: 2 Prozent entsprechen dem Faktor 0.02. Der Skontobetrag wird vom Bruttobetrag abgezogen."
}
]
}
],
"reflexion": {
"q": "Was hat Ihnen heute mehr geholfen: das Abtippen und Ausprobieren in BlueJ oder das Nachverfolgen mit der Wertetabelle? Begründen Sie in einem Satz.",
"a": "Individuelle Lösung. Wichtig für das Gespräch: Die Wertetabelle zwingt dazu, jede Zeile einzeln zu lesen. Das ist die beste Vorbereitung auf Klausuraufgaben ohne Rechner."
},
"bild": {
"id": "IMG-12.1-M03-01",
"alt": "Ein Laptop mit dunklem Terminalfenster.",
"prompt": "Flache Vektor-Illustration im freundlichen Lehrbuchstil, Pastellfarben (Gelb #FFF1A8, Hellblau #CFE3FF, Mintgrün #D3F2D9, Rosa #FFD6E2) mit Akzenten in Dunkelblau #2B3A8F, klare dunkle Konturen, leicht verspielt, heller Hintergrund (#FBFAF6). Ort: das helle Büro der wheresoft GmbH, eines kleinen Softwarehauses. Personen jugendlich bis jung erwachsen, divers, freundlich. Motiv: Ein Laptop mit dunklem Terminalfenster. Aus dem Bildschirm kommt wie aus einem Drucker ein Rechnungskopf heraus. Eine Buchhalterin daneben freut sich. Kein Text, keine Buchstaben, keine Ziffern, keine Logos im Bild.",
"format": "16:9, mindestens 1600 × 900 Pixel"
},
"einstiegLsg": [
{
"t": "p",
"x": "**a)** double, String, boolean, int. b) `string` muss `String` heißen und das Semikolon fehlt. c) Es ist eine Zuweisung: Der Wert 59.0 wird im Attribut preis gespeichert."
}
]
};
