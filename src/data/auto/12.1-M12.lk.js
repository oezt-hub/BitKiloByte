window.LEHRKRAFT = window.LEHRKRAFT || {};
window.LEHRKRAFT["12.1-M12"] = {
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
"x": "Erste Schleife am Beamer starten. Die drei Zutaten (Startwert, Bedingung, Veränderung) farbig markieren. Die Wertetabelle zum zweiten Beispiel gemeinsam an der Tafel entwickeln: Eine Person liest die Zeile vor, eine zweite trägt ein. Danach die Zeile mit der Veränderung auskommentieren und die Endlosschleife zeigen (Java-Maschine zurücksetzen)."
},
{
"l": "Arbeitsphase",
"m": 35,
"so": "Einzelarbeit / Partnerarbeit",
"x": "Aufgaben 1 bis 4 auf Papier, Aufgabe 6 am Rechner."
},
{
"l": "Sicherung und Reflexion",
"m": 15,
"so": "Plenum",
"x": "Aufgabe 4 und Aufgabe 5 besprechen."
}
],
"qa": [],
"pool": [
{
"id": "12.1-M12-A1",
"afb": "I",
"p": 8,
"type": "open",
"q": "**Wertetabelle**. Verfolgen Sie das Programmstück. Füllen Sie die Tabelle aus und notieren Sie die Ausgabe. Ausgabe:",
"loesung": "Siehe Lösung im Blatt.",
"eh": [
{
"p": 4,
"x": "vollständig und fachlich richtig (siehe Lösung)"
},
{
"p": 4,
"x": "vollständig und fachlich richtig (siehe Lösung)"
}
],
"space": 100,
"auto": true,
"code": "int zaehler = 3;\nwhile (zaehler > 0) {\n    System.out.println(\"Noch \" + zaehler);\n    zaehler = zaehler - 1;\n}\nSystem.out.println(\"Start!\");",
"lines": false,
"lcode": "int zaehler = 3;\nwhile (zaehler > 0) {\n    System.out.println(\"Noch \" + zaehler);\n    zaehler = zaehler - 1;\n}\nSystem.out.println(\"Start!\");"
},
{
"id": "12.1-M12-A2",
"afb": "I",
"p": 4,
"type": "open",
"q": "**Wie oft?**. Wie oft wird der Schleifenrumpf ausgeführt?\na) `int i = 1; while (i <= 10) { i = i + 1; }`\nb) `int i = 5; while (i < 5) { i = i + 1; }`\nc) `int i = 0; while (i < 20) { i = i + 5; }`\nd) `int i = 10; while (i >= 0) { i = i - 2; }`",
"loesung": "a) 10-mal (i läuft von 1 bis 10). b) 0-mal (die Bedingung 5 < 5 ist schon am Anfang falsch). c) 4-mal (i hat am Anfang der Durchläufe die Werte 0, 5, 10 und 15). d) 6-mal (i hat am Anfang der Durchläufe die Werte 10, 8, 6, 4, 2 und 0, denn 0 >= 0 ist wahr).",
"eh": [
{
"p": 1,
"x": "a) 10-mal (i läuft von 1 bis 10)."
},
{
"p": 1,
"x": "b) 0-mal (die Bedingung 5 < 5 ist schon am Anfang falsch)."
},
{
"p": 1,
"x": "c) 4-mal (i hat am Anfang der Durchläufe die Werte 0, 5, 10 und 15)."
},
{
"p": 1,
"x": "d) 6-mal (i hat am Anfang der Durchläufe die Werte 10, 8, 6, 4, 2 und 0, denn 0 >= 0 ist wahr)."
}
],
"space": 160,
"auto": true
},
{
"id": "12.1-M12-A3",
"afb": "I",
"p": 2,
"type": "open",
"q": "**Lückencode**. Das Programmstück soll die Rechnungsnummern 2001 bis 2010 ausgeben. Ergänzen Sie die vier Lücken.",
"loesung": "Die Lücken der Reihe nach: 2001, while, 2010, + 1.",
"eh": [
{
"p": 2,
"x": "vollständig und fachlich richtig (siehe Lösung)"
}
],
"space": 70,
"auto": true,
"code": "int nummer = _____;\n_____ (nummer <= _____) {\n    System.out.println(\"Rechnung Nr. \" + nummer);\n    nummer = nummer _____;\n}",
"lines": false
},
{
"id": "12.1-M12-A4",
"afb": "II",
"p": 11,
"type": "open",
"q": "**Ratenzahlung**. Ein Kunde zahlt eine Rechnung über 500 Euro in Monatsraten von 150 Euro ab.\na) Füllen Sie die Tabelle aus, bis die Schleife endet.\nb) Was gibt das Programm aus?\nc) Die Restschuld ist am Ende negativ. Was bedeutet das für die letzte Rate?",
"loesung": "a) **b)** Monate: 4 c) Der Kunde hätte im vierten Monat 100 Euro zu viel bezahlt. Die letzte Rate beträgt deshalb nur 50 Euro: 3 mal 150 Euro plus 50 Euro ergeben 500 Euro.",
"eh": [
{
"p": 1,
"x": "a) vollständig und fachlich richtig (siehe Lösung)"
},
{
"p": 8,
"x": "vollständig und fachlich richtig (siehe Lösung)"
},
{
"p": 1,
"x": "b) vollständig und fachlich richtig (siehe Lösung)"
},
{
"p": 1,
"x": "c) vollständig und fachlich richtig (siehe Lösung)"
}
],
"space": 160,
"auto": true,
"code": "double restschuld = 500.0;\nint monate = 0;\nwhile (restschuld > 0) {\n    restschuld = restschuld - 150.0;\n    monate = monate + 1;\n}\nSystem.out.println(\"Monate: \" + monate);",
"lines": false
},
{
"id": "12.1-M12-A5",
"afb": "II",
"p": 10,
"type": "open",
"q": "**Fehlersuche**. Das Programmstück enthält drei Fehler. Zwei davon führen zu einer Endlosschleife und werden von BlueJ nicht rot markiert.",
"loesung": "Berichtigte Fassung:",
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
"code": "int i = 1;\nwhile (i <= 5); {\n    System.out.println(\"Position \" + i);\n}\nint n = 1\nwhile (n <= 3) {\n    System.out.println(\"Durchlauf \" + n);\n    n = n + 1;\n}",
"lines": false,
"lcode": "int i = 1;\nwhile (i <= 5) {\n    System.out.println(\"Position \" + i);\n    i = i + 1;\n}\nint n = 1;\nwhile (n <= 3) {\n    System.out.println(\"Durchlauf \" + n);\n    n = n + 1;\n}"
},
{
"id": "12.1-M12-A6",
"afb": "II",
"p": 4,
"type": "open",
"q": "**Sparen für den Server**. Die wheresoft GmbH legt jeden Monat 400 Euro für einen neuen Server zurück. Der Server kostet 3000 Euro. Schreiben Sie die Klasse Sparplan. Das Programm gibt für jeden Monat den Kontostand aus und nennt am Ende die Anzahl der Monate. Die ersten und die letzten Zeilen der Ausgabe:\nIhr Code (testen Sie ihn danach in BlueJ):",
"loesung": "Erklärung: Die Schleife läuft, solange das Geld noch nicht reicht. Nach sieben Monaten sind 2800 Euro gespart, das ist weniger als 3000 Euro. Deshalb gibt es einen achten Durchlauf.",
"eh": [
{
"p": 4,
"x": "vollständig und fachlich richtig (siehe Lösung)"
}
],
"space": 70,
"auto": true,
"lcode": "public class Sparplan {\n    public static void main(String[] args) {\n        double kontostand = 0.0;\n        int monat = 0;\n        while (kontostand < 3000.0) {\n            monat = monat + 1;\n            kontostand = kontostand + 400.0;\n            System.out.println(\"Monat \" + monat + \": \" + kontostand + \" Euro\");\n        }\n        System.out.println(\"Nach \" + monat + \" Monaten reicht das Geld.\");\n    }\n}"
},
{
"id": "12.1-M12-A7",
"afb": "III",
"p": 4,
"type": "open",
"q": "**Das vollständige Menü**. Verbinden Sie das Menü der Rechnungsverwaltung (fünf Punkte) mit der Schleife: Das Menü erscheint immer wieder. Bei den Auswahlen 1 bis 4 erscheint der passende Text (siehe Blatt M11, Aufgabe 4, oder eigene Texte). Bei einer ungültigen Zahl erscheint „Ungültige Eingabe“. Erst bei 5 endet das Programm mit „Auf Wiedersehen“.\nIhre Lösung:",
"loesung": "Die Schleife umschließt Menü, Eingabe und Mehrfachauswahl. Erklärung: Die letzte Bedingung `auswahl != 5` verhindert, dass bei der Eingabe 5 die Meldung „Ungültige Eingabe“ erscheint.",
"eh": [
{
"p": 4,
"x": "vollständig und fachlich richtig (siehe Lösung)"
}
],
"space": 70,
"auto": true,
"lcode": "import java.util.Scanner;\n\npublic class Terminal {\n\n    public static void zeigeRechnungsMenue() {\n        System.out.println(\"1. Neue Rechnung erstellen\");\n        System.out.println(\"2. Rechnung anzeigen\");\n        System.out.println(\"3. Rechnung bearbeiten\");\n        System.out.println(\"4. Rechnung löschen\");\n        System.out.println(\"5. Zurück zum Hauptmenü\");\n    }\n\n    public static void main(String[] args) {\n        Scanner scanner = new Scanner(System.in);\n        int auswahl = 0;\n        while (auswahl != 5) {\n            zeigeRechnungsMenue();\n            auswahl = scanner.nextInt();\n            if (auswahl == 1) {\n                System.out.println(\"Neue Rechnung wird erstellt.\");\n            } else if (auswahl == 2) {\n                System.out.println(\"Rechnung wird angezeigt.\");\n            } else if (auswahl == 3) {\n                System.out.println(\"Rechnung wird bearbeitet.\");\n            } else if (auswahl == 4) {\n                System.out.println(\"Rechnung wird gelöscht.\");\n            } else if (auswahl != 5) {\n                System.out.println(\"Ungültige Eingabe\");\n            }\n        }\n        System.out.println(\"Auf Wiedersehen\");\n        scanner.close();\n    }\n}"
},
{
"id": "12.1-M12-A8",
"afb": "III",
"p": 4,
"type": "open",
"q": "**Wann verdoppelt sich das Kapital?**. Die wheresoft GmbH legt 10000 Euro zu 3 Prozent Zinsen pro Jahr an. Die Zinsen bleiben auf dem Konto. Schreiben Sie ein Programm, das ermittelt, nach wie vielen Jahren mehr als 12000 Euro auf dem Konto sind. Geben Sie nur die Anzahl der Jahre aus. Ergebnis:                       Jahre\nIhr Code (testen Sie ihn danach in BlueJ):",
"loesung": "Ergebnis: 7 Jahre. Erklärung: Nach sechs Jahren sind rund 11940 Euro auf dem Konto, nach sieben Jahren rund 12299 Euro. Die Anzahl der Durchläufe steht vorher nicht fest. Genau dafür ist die while-Schleife gedacht.",
"eh": [
{
"p": 4,
"x": "vollständig und fachlich richtig (siehe Lösung)"
}
],
"space": 70,
"auto": true,
"lcode": "double kapital = 10000.0;\nint jahre = 0;\nwhile (kapital <= 12000.0) {\n    kapital = kapital + kapital * 3 / 100;\n    jahre = jahre + 1;\n}\nSystem.out.println(jahre);"
}
],
"ziel": "Die Lernenden programmieren Zählschleifen und bedingungsgesteuerte Schleifen mit while und verfolgen den Ablauf mit der Wertetabelle.",
"kopien": "Blatt M12 für alle.",
"vorbereitung": "Das Zurücksetzen der Java-Maschine in BlueJ vorher selbst ausprobieren (Rechtsklick auf den Arbeitsbalken oder Menü Werkzeuge).",
"stolpersteine": "Semikolon hinter der Schleifenbedingung. Fehlende Veränderung der Zählvariablen. Verwechslung von < und <= (ein Durchlauf zu viel oder zu wenig). Die Vorstellung, die Bedingung werde „ständig“ geprüft: Sie wird nur vor jedem Durchlauf geprüft.",
"hinweise": [
"**Hinweis zum Bildungsplan:** Der Plan verlangt „kopfgesteuerte Schleifen in Verbindung mit der Klasse ArrayList“. Dazu gehören while, for und for-each. Die for-Schleife folgt auf dem Ergänzungsblatt M12b, die for-each-Schleife auf Blatt M15."
]
};
