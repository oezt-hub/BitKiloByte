window.CONTENT = window.CONTENT || {};
window.CONTENT["12.1-M12"] = {
"auto": true,
"situation": "Die Buchhaltung der wheresoft GmbH braucht eine Liste der Rechnungsnummern 1001 bis 1005. Fünf Ausgabezeilen könnte man noch tippen. Aber im nächsten Monat sind es 300 Rechnungen. Außerdem soll das Menü so lange immer wieder erscheinen, bis die Benutzerin „Beenden“ wählt. Das Programm muss Anweisungen wiederholen können.",
"ziel": "Am Ende der Stunde können Sie Wiederholungen mit der while-Schleife programmieren und den Ablauf mit einer Wertetabelle verfolgen.",
"einstieg": [
{
"id": "a",
"type": "open",
"lbl": "a",
"q": "Schreiben Sie den Aufbau einer Auswahl mit if und else auf (ohne Inhalt, nur das Gerüst)."
},
{
"id": "b",
"type": "open",
"lbl": "b",
"q": "Der Wert von menge ist 10. Wahr oder falsch? `menge > 10`           und `menge >= 10`"
},
{
"id": "c",
"type": "open",
"lbl": "c",
"q": "Wie vergleichen Sie zwei Texte in Java?"
}
],
"info": [
{
"title": "Solange – wiederhole",
"blocks": [
{
"t": "code",
"code": "int nummer = 1001;\nwhile (nummer <= 1005) {\n    System.out.println(\"Rechnung Nr. \" + nummer);\n    nummer = nummer + 1;\n}\nSystem.out.println(\"Fertig\");",
"out": "Rechnung Nr. 1001\nRechnung Nr. 1002\nRechnung Nr. 1003\nRechnung Nr. 1004\nRechnung Nr. 1005\nFertig"
},
{
"t": "ul",
"items": [
"Hinter `while` steht in runden Klammern eine Bedingung, genau wie bei if.",
"Die Bedingung wird **vor** jedem Durchlauf geprüft. Deshalb heißt die Schleife kopfgesteuert.",
"Ist die Bedingung wahr, werden die Anweisungen im Schleifenrumpf (zwischen den geschweiften Klammern) ausgeführt. Danach wird die Bedingung erneut geprüft.",
"Ist die Bedingung falsch, geht es hinter der Schleife weiter.",
"Ist die Bedingung schon am Anfang falsch, wird der Rumpf kein einziges Mal ausgeführt."
]
},
{
"t": "box",
"kind": "merke",
"x": "Aufbau: `while (Bedingung) { Anweisungen }`. Lesen Sie: „Solange die Bedingung wahr ist, wiederhole die Anweisungen.“"
}
]
},
{
"title": "Die drei Zutaten einer Zählschleife",
"blocks": [
{
"t": "ul",
"items": [
"**Startwert:** Vor der Schleife bekommt die Zählvariable einen Wert (`int nummer = 1001;`).",
"**Bedingung:** Sie legt fest, wie lange wiederholt wird (`nummer <= 1005`).",
"**Veränderung:** Im Rumpf wird die Zählvariable verändert (`nummer = nummer + 1;`). Die Kurzform dafür lautet `nummer++;`."
]
},
{
"t": "box",
"kind": "achtung",
"x": "Fehlt die Veränderung, bleibt die Bedingung für immer wahr. Das Programm hört nicht mehr auf. Das nennt man Endlosschleife."
},
{
"t": "box",
"kind": "bluej",
"x": "Eine Endlosschleife beenden Sie so: Rechtsklick auf den rot-weiß gestreiften Arbeitsbalken unten rechts im Hauptfenster und die Java-Maschine zurücksetzen."
}
]
},
{
"title": "Die Schleife in der Wertetabelle",
"blocks": [
{
"t": "code",
"code": "int i = 1;\nint summe = 0;\nwhile (i <= 4) {\n    summe = summe + i;\n    i = i + 1;\n}\nSystem.out.println(\"Summe: \" + summe);",
"out": "Summe: 10"
},
{
"t": "table",
"head": [
"**Zeitpunkt**",
"**Bedingung** `i <= 4`",
"**summe**",
"**i**"
],
"rows": [
[
"vor der Schleife",
"–",
"0",
"1"
],
[
"nach dem 1. Durchlauf",
"wahr",
"1",
"2"
],
[
"nach dem 2. Durchlauf",
"wahr",
"3",
"3"
],
[
"nach dem 3. Durchlauf",
"wahr",
"6",
"4"
],
[
"nach dem 4. Durchlauf",
"wahr",
"10",
"5"
],
[
"5. Prüfung",
"falsch, die Schleife endet",
"10",
"5"
]
]
}
]
},
{
"title": "Die Schleife im Struktogramm",
"blocks": [
{
"t": "pic",
"src": "img/doc/12.1-M12-2.png",
"alt": "Abbildung 2 zu 12.1-M12",
"key": "P2"
}
]
},
{
"title": "Wiederholen, bis die Eingabe passt",
"blocks": [
{
"t": "p",
"x": "Bei dieser Schleife steht vorher nicht fest, wie oft sie durchlaufen wird. Das hängt von der Eingabe ab."
},
{
"t": "code",
"code": "import java.util.Scanner;\n\npublic class Menueschleife {\n    public static void main(String[] args) {\n        Scanner scanner = new Scanner(System.in);\n        int auswahl = 0;                                 // Startwert: nicht 5\n        while (auswahl != 5) {                           // solange nicht „Beenden“ gewählt ist\n            System.out.println(\"1 = Rechnung anzeigen, 5 = Beenden\");\n            auswahl = scanner.nextInt();                 // Veränderung durch die Eingabe\n            if (auswahl == 1) {\n                System.out.println(\"Rechnung wird angezeigt.\");\n            }\n        }\n        System.out.println(\"Programm beendet.\");\n        scanner.close();\n    }\n}",
"out": "1 = Rechnung anzeigen, 5 = Beenden\n> 1\nRechnung wird angezeigt.\n1 = Rechnung anzeigen, 5 = Beenden\n> 3\n1 = Rechnung anzeigen, 5 = Beenden\n> 5\nProgramm beendet."
}
]
}
],
"aufgaben": [
{
"id": "A1",
"nr": "1",
"tier": "basis",
"title": "Wertetabelle",
"x": "Verfolgen Sie das Programmstück. Füllen Sie die Tabelle aus und notieren Sie die Ausgabe.",
"items": [
{
"id": "s1",
"type": "show",
"blocks": [
{
"t": "code",
"code": "int zaehler = 3;\nwhile (zaehler > 0) {\n    System.out.println(\"Noch \" + zaehler);\n    zaehler = zaehler - 1;\n}\nSystem.out.println(\"Start!\");"
}
]
},
{
"id": "s2",
"type": "trace",
"head": [
"**Zeitpunkt**",
"**Bedingung** `zaehler > 0`",
"**zaehler**"
],
"rows": [
[
"=vor der Schleife",
"=–",
"3"
],
[
"=nach dem 1. Durchlauf",
"wahr",
"2"
],
[
"=nach dem 2. Durchlauf",
"wahr",
"1"
],
[
"=nach dem 3. Durchlauf",
"wahr",
"0"
],
[
"=4. Prüfung",
"falsch, die Schleife endet",
"0"
]
]
},
{
"id": "s3",
"type": "show",
"blocks": [
{
"t": "p",
"x": "Ausgabe:"
}
]
},
{
"id": "f4",
"type": "code",
"q": ""
}
],
"solution": [
{
"t": "table",
"head": [
"**Zeitpunkt**",
"**Bedingung** `zaehler > 0`",
"**zaehler**"
],
"rows": [
[
"vor der Schleife",
"–",
"3"
],
[
"nach dem 1. Durchlauf",
"wahr",
"2"
],
[
"nach dem 2. Durchlauf",
"wahr",
"1"
],
[
"nach dem 3. Durchlauf",
"wahr",
"0"
],
[
"4. Prüfung",
"falsch, die Schleife endet",
"0"
]
]
},
{
"t": "code",
"code": "int zaehler = 3;\nwhile (zaehler > 0) {\n    System.out.println(\"Noch \" + zaehler);\n    zaehler = zaehler - 1;\n}\nSystem.out.println(\"Start!\");",
"out": "Noch 3\nNoch 2\nNoch 1\nStart!"
}
]
},
{
"id": "A2",
"nr": "2",
"tier": "basis",
"title": "Wie oft?",
"x": "Wie oft wird der Schleifenrumpf ausgeführt?",
"items": [
{
"id": "a",
"type": "field",
"lbl": "a",
"q": "`int i = 1; while (i <= 10) { i = i + 1; }`",
"sol": "10-mal (i läuft von 1 bis 10).",
"accept": [
"10-mal"
]
},
{
"id": "b",
"type": "field",
"lbl": "b",
"q": "`int i = 5; while (i < 5) { i = i + 1; }`",
"sol": "0-mal (die Bedingung 5 < 5 ist schon am Anfang falsch).",
"accept": [
"0-mal"
]
},
{
"id": "c",
"type": "field",
"lbl": "c",
"q": "`int i = 0; while (i < 20) { i = i + 5; }`",
"sol": "4-mal (i hat am Anfang der Durchläufe die Werte 0, 5, 10 und 15).",
"accept": [
"4-mal"
]
},
{
"id": "d",
"type": "field",
"lbl": "d",
"q": "`int i = 10; while (i >= 0) { i = i - 2; }`",
"sol": "6-mal (i hat am Anfang der Durchläufe die Werte 10, 8, 6, 4, 2 und 0, denn 0 >= 0 ist wahr).",
"accept": [
"6-mal"
]
}
],
"solution": [
{
"t": "p",
"x": "a) 10-mal (i läuft von 1 bis 10). b) 0-mal (die Bedingung 5 < 5 ist schon am Anfang falsch). c) 4-mal (i hat am Anfang der Durchläufe die Werte 0, 5, 10 und 15). d) 6-mal (i hat am Anfang der Durchläufe die Werte 10, 8, 6, 4, 2 und 0, denn 0 >= 0 ist wahr)."
}
]
},
{
"id": "A3",
"nr": "3",
"tier": "basis",
"title": "Lückencode",
"x": "Das Programmstück soll die Rechnungsnummern 2001 bis 2010 ausgeben. Ergänzen Sie die vier Lücken.",
"items": [
{
"id": "s1",
"type": "gaps",
"code": "int nummer = ⟦⟧;\n⟦⟧ (nummer <= ⟦⟧) {\n    System.out.println(\"Rechnung Nr. \" + nummer);\n    nummer = nummer ⟦⟧;\n}",
"gaps": [
[
"2001"
],
[
"while"
],
[
"2010"
],
[
"+ 1"
]
]
}
],
"solution": [
{
"t": "p",
"x": "Die Lücken der Reihe nach: 2001, while, 2010, + 1."
}
]
},
{
"id": "A4",
"nr": "4",
"tier": "standard",
"title": "Ratenzahlung",
"x": "Ein Kunde zahlt eine Rechnung über 500 Euro in Monatsraten von 150 Euro ab.",
"items": [
{
"id": "s1",
"type": "show",
"blocks": [
{
"t": "code",
"code": "double restschuld = 500.0;\nint monate = 0;\nwhile (restschuld > 0) {\n    restschuld = restschuld - 150.0;\n    monate = monate + 1;\n}\nSystem.out.println(\"Monate: \" + monate);"
}
]
},
{
"id": "a",
"type": "open",
"lbl": "a",
"q": "Füllen Sie die Tabelle aus, bis die Schleife endet."
},
{
"id": "s3",
"type": "trace",
"head": [
"**Zeitpunkt**",
"**Bedingung** `restschuld > 0`",
"**restschuld**",
"**monate**"
],
"rows": [
[
"=vor der Schleife",
"=–",
"500.0",
"0"
],
[
"=nach dem 1. Durchlauf",
"wahr",
"350.0",
"1"
],
[
"=nach dem 2. Durchlauf",
"wahr",
"200.0",
"2"
],
[
"=nach dem 3. Durchlauf",
"wahr",
"50.0",
"3"
],
[
"=nach dem 4. Durchlauf",
"wahr",
"-100.0",
"4"
],
[
"=5. Prüfung",
"falsch, die Schleife endet",
"-100.0",
"4"
]
]
},
{
"id": "b",
"type": "open",
"lbl": "b",
"q": "Was gibt das Programm aus?"
},
{
"id": "c",
"type": "open",
"lbl": "c",
"q": "Die Restschuld ist am Ende negativ. Was bedeutet das für die letzte Rate?"
}
],
"solution": [
{
"t": "p",
"x": "a)"
},
{
"t": "table",
"head": [
"**Zeitpunkt**",
"**Bedingung** `restschuld > 0`",
"**restschuld**",
"**monate**"
],
"rows": [
[
"vor der Schleife",
"–",
"500.0",
"0"
],
[
"nach dem 1. Durchlauf",
"wahr",
"350.0",
"1"
],
[
"nach dem 2. Durchlauf",
"wahr",
"200.0",
"2"
],
[
"nach dem 3. Durchlauf",
"wahr",
"50.0",
"3"
],
[
"nach dem 4. Durchlauf",
"wahr",
"-100.0",
"4"
],
[
"5. Prüfung",
"falsch, die Schleife endet",
"-100.0",
"4"
]
]
},
{
"t": "p",
"x": "**b)** Monate: 4 c) Der Kunde hätte im vierten Monat 100 Euro zu viel bezahlt. Die letzte Rate beträgt deshalb nur 50 Euro: 3 mal 150 Euro plus 50 Euro ergeben 500 Euro."
}
]
},
{
"id": "A5",
"nr": "5",
"tier": "standard",
"title": "Fehlersuche",
"x": "Das Programmstück enthält drei Fehler. Zwei davon führen zu einer Endlosschleife und werden von BlueJ nicht rot markiert.",
"items": [
{
"id": "s1",
"type": "bugs",
"lines": [
"int i = 1;",
"while (i <= 5); {",
"    System.out.println(\"Position \" + i);",
"}",
"int n = 1",
"while (n <= 3) {",
"    System.out.println(\"Durchlauf \" + n);",
"    n = n + 1;",
"}"
],
"errors": {
"2": "Fehler",
"3|4": "Fehler",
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
"Zeile 2: Hinter der Bedingung steht ein Semikolon. Damit ist die Schleife schon zu Ende, ihr Rumpf ist leer. Weil i immer 1 bleibt, läuft sie endlos. BlueJ markiert das nicht.",
"Zeilen 3 und 4: Im Rumpf fehlt die Veränderung `i = i + 1;`. Auch ohne das Semikolon aus Zeile 2 würde die Schleife endlos „Position 1“ ausgeben. BlueJ markiert das nicht.",
"Zeile 5: Hinter `int n = 1` fehlt das Semikolon. Diesen Fehler markiert BlueJ rot."
]
},
{
"t": "p",
"x": "Berichtigte Fassung:"
},
{
"t": "code",
"code": "int i = 1;\nwhile (i <= 5) {\n    System.out.println(\"Position \" + i);\n    i = i + 1;\n}\nint n = 1;\nwhile (n <= 3) {\n    System.out.println(\"Durchlauf \" + n);\n    n = n + 1;\n}",
"out": "Position 1\nPosition 2\nPosition 3\nPosition 4\nPosition 5\nDurchlauf 1\nDurchlauf 2\nDurchlauf 3"
}
]
},
{
"id": "A6",
"nr": "6",
"tier": "standard",
"title": "Sparen für den Server",
"x": "Die wheresoft GmbH legt jeden Monat 400 Euro für einen neuen Server zurück. Der Server kostet 3000 Euro. Schreiben Sie die Klasse Sparplan. Das Programm gibt für jeden Monat den Kontostand aus und nennt am Ende die Anzahl der Monate. Die ersten und die letzten Zeilen der Ausgabe:",
"items": [
{
"id": "s1",
"type": "show",
"blocks": [
{
"t": "out",
"x": "Monat 1: 400.0 Euro\nMonat 2: 800.0 Euro"
}
]
},
{
"id": "s2",
"type": "show",
"blocks": [
{
"t": "out",
"x": "Monat 8: 3200.0 Euro\nNach 8 Monaten reicht das Geld."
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
"code": "public class Sparplan {\n    public static void main(String[] args) {\n        double kontostand = 0.0;\n        int monat = 0;\n        while (kontostand < 3000.0) {\n            monat = monat + 1;\n            kontostand = kontostand + 400.0;\n            System.out.println(\"Monat \" + monat + \": \" + kontostand + \" Euro\");\n        }\n        System.out.println(\"Nach \" + monat + \" Monaten reicht das Geld.\");\n    }\n}",
"out": "Monat 1: 400.0 Euro\nMonat 2: 800.0 Euro\nMonat 3: 1200.0 Euro\nMonat 4: 1600.0 Euro\nMonat 5: 2000.0 Euro\nMonat 6: 2400.0 Euro\nMonat 7: 2800.0 Euro\nMonat 8: 3200.0 Euro\nNach 8 Monaten reicht das Geld."
},
{
"t": "p",
"x": "Erklärung: Die Schleife läuft, solange das Geld noch nicht reicht. Nach sieben Monaten sind 2800 Euro gespart, das ist weniger als 3000 Euro. Deshalb gibt es einen achten Durchlauf."
}
]
},
{
"id": "A7",
"nr": "7",
"tier": "experte",
"title": "Das vollständige Menü",
"x": "Verbinden Sie das Menü der Rechnungsverwaltung (fünf Punkte) mit der Schleife: Das Menü erscheint immer wieder. Bei den Auswahlen 1 bis 4 erscheint der passende Text (siehe Blatt M11, Aufgabe 4, oder eigene Texte). Bei einer ungültigen Zahl erscheint „Ungültige Eingabe“. Erst bei 5 endet das Programm mit „Auf Wiedersehen“.",
"items": [
{
"id": "notiz",
"type": "code",
"q": "Ihre Lösung:"
}
],
"solution": [
{
"t": "p",
"x": "Die Schleife umschließt Menü, Eingabe und Mehrfachauswahl."
},
{
"t": "code",
"code": "import java.util.Scanner;\n\npublic class Terminal {\n\n    public static void zeigeRechnungsMenue() {\n        System.out.println(\"1. Neue Rechnung erstellen\");\n        System.out.println(\"2. Rechnung anzeigen\");\n        System.out.println(\"3. Rechnung bearbeiten\");\n        System.out.println(\"4. Rechnung löschen\");\n        System.out.println(\"5. Zurück zum Hauptmenü\");\n    }\n\n    public static void main(String[] args) {\n        Scanner scanner = new Scanner(System.in);\n        int auswahl = 0;\n        while (auswahl != 5) {\n            zeigeRechnungsMenue();\n            auswahl = scanner.nextInt();\n            if (auswahl == 1) {\n                System.out.println(\"Neue Rechnung wird erstellt.\");\n            } else if (auswahl == 2) {\n                System.out.println(\"Rechnung wird angezeigt.\");\n            } else if (auswahl == 3) {\n                System.out.println(\"Rechnung wird bearbeitet.\");\n            } else if (auswahl == 4) {\n                System.out.println(\"Rechnung wird gelöscht.\");\n            } else if (auswahl != 5) {\n                System.out.println(\"Ungültige Eingabe\");\n            }\n        }\n        System.out.println(\"Auf Wiedersehen\");\n        scanner.close();\n    }\n}"
},
{
"t": "out",
"x": "1. Neue Rechnung erstellen\n2. Rechnung anzeigen\n3. Rechnung bearbeiten\n4. Rechnung löschen\n5. Zurück zum Hauptmenü\nRechnung wird angezeigt.\n1. Neue Rechnung erstellen\n2. Rechnung anzeigen\n3. Rechnung bearbeiten\n4. Rechnung löschen\n5. Zurück zum Hauptmenü\nUngültige Eingabe\n1. Neue Rechnung erstellen\n2. Rechnung anzeigen\n3. Rechnung bearbeiten\n4. Rechnung löschen\n5. Zurück zum Hauptmenü\nAuf Wiedersehen",
"title": "Ausgabe im Terminal bei den Eingaben 2, 9 und 5"
},
{
"t": "p",
"x": "Erklärung: Die letzte Bedingung `auswahl != 5` verhindert, dass bei der Eingabe 5 die Meldung „Ungültige Eingabe“ erscheint."
}
]
},
{
"id": "A8",
"nr": "8",
"tier": "experte",
"title": "Wann verdoppelt sich das Kapital?",
"x": "Die wheresoft GmbH legt 10000 Euro zu 3 Prozent Zinsen pro Jahr an. Die Zinsen bleiben auf dem Konto. Schreiben Sie ein Programm, das ermittelt, nach wie vielen Jahren mehr als 12000 Euro auf dem Konto sind. Geben Sie nur die Anzahl der Jahre aus.",
"items": [
{
"id": "s1",
"type": "show",
"blocks": [
{
"t": "p",
"x": "Ergebnis:                       Jahre"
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
"x": "Ergebnis: 7 Jahre."
},
{
"t": "code",
"code": "double kapital = 10000.0;\nint jahre = 0;\nwhile (kapital <= 12000.0) {\n    kapital = kapital + kapital * 3 / 100;\n    jahre = jahre + 1;\n}\nSystem.out.println(jahre);",
"out": "7"
},
{
"t": "p",
"x": "Erklärung: Nach sechs Jahren sind rund 11940 Euro auf dem Konto, nach sieben Jahren rund 12299 Euro. Die Anzahl der Durchläufe steht vorher nicht fest. Genau dafür ist die while-Schleife gedacht."
}
]
}
],
"reflexion": {
"q": "Wie finden Sie ohne Computer heraus, wie oft eine Schleife läuft und welche Werte am Ende in den Variablen stehen?",
"a": "Mit einer Wertetabelle: Für jede Variable gibt es eine Spalte, für jeden Durchlauf eine Zeile. Vor jedem Durchlauf wird die Bedingung mit den aktuellen Werten geprüft. Die letzte Zeile zeigt die Werte nach dem Ende der Schleife. Die Anzahl der Zeilen mit „wahr“ ist die Anzahl der Durchläufe."
},
"bezug": "Bildungsplan 12.1 (Kontrollstrukturen, kopfgesteuerte Schleifen)",
"bild": {
"id": "IMG-12.1-M12-01",
"alt": "Ein Karussell, auf dem Rechnungsblätter nacheinander an einem Stempel vorbeifahren.",
"prompt": "Flache Vektor-Illustration im freundlichen Lehrbuchstil, Pastellfarben (Gelb #FFF1A8, Hellblau #CFE3FF, Mintgrün #D3F2D9, Rosa #FFD6E2) mit Akzenten in Dunkelblau #2B3A8F, klare dunkle Konturen, leicht verspielt, heller Hintergrund (#FBFAF6). Ort: das helle Büro der wheresoft GmbH, eines kleinen Softwarehauses. Personen jugendlich bis jung erwachsen, divers, freundlich. Motiv: Ein Karussell, auf dem Rechnungsblätter nacheinander an einem Stempel vorbeifahren. Neben dem Karussell ein Zählwerk mit Punkten statt Ziffern (Wiederholung). Kein Text, keine Buchstaben, keine Ziffern, keine Logos im Bild.",
"format": "16:9, mindestens 1600 × 900 Pixel"
},
"einstiegLsg": [
{
"t": "p",
"x": "**a)** `if (Bedingung) { Anweisungen } else { Anweisungen }` b) `menge > 10` ist falsch, `menge >= 10` ist wahr. c) Mit der Methode equals, zum Beispiel `ort.equals(\"Köln\")`."
}
]
};
