window.LEHRKRAFT = window.LEHRKRAFT || {};
window.LEHRKRAFT["12.1-M11"] = {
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
"x": "Rabattstaffel am Beamer mit 6000.0, 2500.0 und 400.0 verfolgen. Struktogramm lesen. Danach die Reihenfolge der Bedingungen vertauschen und erneut starten (Aufgabe 5 vorbereiten). Wahrheitstabelle für && und || gemeinsam ausfüllen."
},
{
"l": "Arbeitsphase",
"m": 40,
"so": "Einzelarbeit / Partnerarbeit",
"x": "Basis auf Papier, Aufgabe 4 am Rechner, Aufgaben 5 und 6 auf Papier."
},
{
"l": "Sicherung und Reflexion",
"m": 15,
"so": "Plenum",
"x": "Aufgabe 6 gemeinsam. Begriffe Syntaxfehler und logischer Fehler an die Tafel."
}
],
"qa": [],
"pool": [
{
"id": "12.1-M11-A1",
"afb": "I",
"p": 4,
"type": "open",
"q": "**Die Rabattstaffel nachverfolgen**. Welchen Wert gibt die Methode ermittleRabattsatz aus dem Informationsteil zurück?\na) betrag = 5000.0:\nb) betrag = 4999.0:\nc) betrag = 1000.0:\nd) betrag = 999.0:",
"loesung": "a) 5.0 b) 3.0 c) 3.0 d) 0.0. Erklärung: 5000.0 erfüllt die erste Bedingung, weil >= den Grenzwert einschließt. 4999.0 erfüllt erst die zweite Bedingung. 999.0 erfüllt keine Bedingung, also gilt der else-Block.",
"eh": [
{
"p": 1,
"x": "a) 5.0"
},
{
"p": 1,
"x": "b) 3.0"
},
{
"p": 1,
"x": "c) 3.0"
},
{
"p": 1,
"x": "d) 0.0. Erklärung: 5000.0 erfüllt die erste Bedingung, weil >= den Grenzwert einschließt. 4999.0 erfüllt erst die zweite Bedingung. 999.0 erfüllt keine Bedingung, also gilt der else-Block."
}
],
"space": 160,
"auto": true
},
{
"id": "12.1-M11-A2",
"afb": "I",
"p": 6,
"type": "open",
"q": "**Verknüpfte Bedingungen auswerten**. Es gilt: menge hat den Wert 8, betrag hat den Wert 1200.0, bezahlt hat den Wert false. Schreiben Sie wahr oder falsch.\na) `menge > 5 && betrag > 1000.0`\nb) `menge > 10 || betrag > 1000.0`\nc) `menge > 10 && betrag > 1000.0`\nd) `!bezahlt`\ne) `menge >= 1 && menge <= 5`\nf) `menge < 1 || menge > 5`",
"loesung": "a) wahr (beide Teile sind wahr) b) wahr (der zweite Teil ist wahr, das reicht bei „oder“) c) falsch (der erste Teil ist falsch) d) wahr (bezahlt ist false, das Ausrufezeichen kehrt den Wert um) e) falsch (8 ist nicht kleiner oder gleich 5) f) wahr (8 ist größer als 5).",
"eh": [
{
"p": 1,
"x": "a) wahr (beide Teile sind wahr)"
},
{
"p": 1,
"x": "b) wahr (der zweite Teil ist wahr, das reicht bei „oder“)"
},
{
"p": 1,
"x": "c) falsch (der erste Teil ist falsch)"
},
{
"p": 1,
"x": "d) wahr (bezahlt ist false, das Ausrufezeichen kehrt den Wert um)"
},
{
"p": 1,
"x": "e) falsch (8 ist nicht kleiner oder gleich 5)"
},
{
"p": 1,
"x": "f) wahr (8 ist größer als 5)."
}
],
"space": 220,
"auto": true
},
{
"id": "12.1-M11-A3",
"afb": "I",
"p": 2,
"type": "open",
"q": "**Lückencode**. Die Versandkosten hängen vom Gewicht ab: bis 5 Kilogramm 4.9 Euro, bis 20 Kilogramm 9.9 Euro, darüber 19.9 Euro. Ergänzen Sie die vier Lücken.",
"loesung": "Die Lücken der Reihe nach: else, if, 9.9, else. Probe mit 12 Kilogramm:",
"eh": [
{
"p": 2,
"x": "vollständig und fachlich richtig (siehe Lösung)"
}
],
"space": 70,
"auto": true,
"code": "double versand;\nif (gewicht <= 5.0) {\n    versand = 4.9;\n} _____ _____ (gewicht <= 20.0) {\n    versand = _____;\n} _____ {\n    versand = 19.9;\n}",
"lines": false,
"lcode": "double gewicht = 12.0;\ndouble versand;\nif (gewicht <= 5.0) {\n    versand = 4.9;\n} else if (gewicht <= 20.0) {\n    versand = 9.9;\n} else {\n    versand = 19.9;\n}\nSystem.out.println(versand);"
},
{
"id": "12.1-M11-A4",
"afb": "II",
"p": 4,
"type": "open",
"q": "**Das Menü reagiert**. Erweitern Sie die Klasse Terminal von Blatt M07: Nach dem Menü liest das Programm eine ganze Zahl ein. Je nach Auswahl gibt es einen der folgenden Texte aus. Bei jeder anderen Zahl erscheint „Ungültige Eingabe“. 1: Neue Rechnung wird erstellt. · 2: Rechnung wird angezeigt. · 3: Rechnung wird bearbeitet. · 4: Rechnung wird gelöscht. · 5: Zurück zum Hauptmenü. Testen Sie alle sechs Wege.\nIhr Code (testen Sie ihn danach in BlueJ):",
"loesung": "Die main-Methode liest die Auswahl ein und prüft sie mit einer Mehrfachauswahl. Der sechste Weg (jede andere Zahl): Erklärung: Für sechs Wege braucht man fünf Bedingungen und einen else-Block. Getestet werden die Eingaben 1, 2, 3, 4, 5 und eine ungültige Zahl, zum Beispiel 7 oder 0.",
"eh": [
{
"p": 4,
"x": "vollständig und fachlich richtig (siehe Lösung)"
}
],
"space": 70,
"auto": true,
"lcode": "import java.util.Scanner;\n\npublic class Terminal {\n\n    public static void zeigeRechnungsMenue() {\n        System.out.println(\"Willkommen im Rechnungsverwaltungs-Menü\");\n        System.out.println(\"1. Neue Rechnung erstellen\");\n        System.out.println(\"2. Rechnung anzeigen\");\n        System.out.println(\"3. Rechnung bearbeiten\");\n        System.out.println(\"4. Rechnung löschen\");\n        System.out.println(\"5. Zurück zum Hauptmenü\");\n    }\n\n    public static void main(String[] args) {\n        Scanner scanner = new Scanner(System.in);\n        zeigeRechnungsMenue();\n        int auswahl = scanner.nextInt();\n\n        if (auswahl == 1) {\n            System.out.println(\"Neue Rechnung wird erstellt.\");\n        } else if (auswahl == 2) {\n            System.out.println(\"Rechnung wird angezeigt.\");\n        } else if (auswahl == 3) {\n            System.out.println(\"Rechnung wird bearbeitet.\");\n        } else if (auswahl == 4) {\n            System.out.println(\"Rechnung wird gelöscht.\");\n        } else if (auswahl == 5) {\n            System.out.println(\"Zurück zum Hauptmenü.\");\n        } else {\n            System.out.println(\"Ungültige Eingabe\");\n        }\n        scanner.close();\n    }\n}"
},
{
"id": "12.1-M11-A5",
"afb": "II",
"p": 3,
"type": "open",
"q": "**Ein Fehler, den BlueJ nicht findet**. Ein Kollege hat die Rabattstaffel so programmiert:\na) Welchen Rabattsatz bekommt ein Betrag von 6000.0 Euro?\nb) Erklären Sie, warum der zweite Block nie ausgeführt wird.\nc) Warum meldet BlueJ keinen Fehler?",
"loesung": "a) 3.0 Prozent. b) Java prüft von oben nach unten. Bei 6000.0 ist schon die erste Bedingung `betrag >= 1000.0` wahr. Ihr Block wird ausgeführt, alle weiteren Bedingungen werden übersprungen. Jeder Betrag ab 5000 ist auch mindestens 1000. Deshalb kommt Java nie bis zur zweiten Bedingung. c) Der Code hält alle Schreibregeln von Java ein. BlueJ prüft nur die Schreibweise (Syntax), nicht den Sinn. Es ist ein logischer Fehler. Ihn findet man nur durch Testen.",
"eh": [
{
"p": 1,
"x": "a) 3.0 Prozent."
},
{
"p": 1,
"x": "b) Java prüft von oben nach unten. Bei 6000.0 ist schon die erste Bedingung betrag >= 1000.0 wahr. Ihr Block wird ausgeführt, alle weiteren Bedingungen werden übersprungen. Jeder Betrag ab 5000 ist auch mindestens 1000. Deshalb kommt Java nie bis zur zweiten Bedingung."
},
{
"p": 1,
"x": "c) Der Code hält alle Schreibregeln von Java ein. BlueJ prüft nur die Schreibweise (Syntax), nicht den Sinn. Es ist ein logischer Fehler. Ihn findet man nur durch Testen."
}
],
"space": 130,
"auto": true,
"code": "if (betrag >= 1000.0) {\n    rabattsatz = 3.0;\n} else if (betrag >= 5000.0) {\n    rabattsatz = 5.0;\n} else {\n    rabattsatz = 0.0;\n}",
"lines": false
},
{
"id": "12.1-M11-A6",
"afb": "II",
"p": 1,
"type": "open",
"q": "**Testfälle planen**. Mit welchen Beträgen muss die richtige Rabattstaffel mindestens getestet werden, damit Sie sicher sind, dass sie stimmt? Nennen Sie fünf Beträge und das erwartete Ergebnis.",
"loesung": "Getestet wird an den Grenzen und auf beiden Seiten davon. Eine mögliche Lösung:",
"eh": [
{
"p": 1,
"x": "vollständig und fachlich richtig (siehe Lösung)"
}
],
"space": 70,
"auto": true
},
{
"id": "12.1-M11-A7",
"afb": "III",
"p": 4,
"type": "open",
"q": "**Mahnstufen**. Schreiben Sie die Methode ermittleMahnstufe. Sie bekommt die Anzahl der Tage, die eine Rechnung überfällig ist, und die Information, ob die Rechnung bezahlt ist. Sie gibt einen Text zurück: bezahlt: „keine Mahnung“ · nicht bezahlt und mehr als 30 Tage überfällig: „2. Mahnung“ · nicht bezahlt und mehr als 14 Tage überfällig: „1. Mahnung“ · sonst: „noch in der Frist“ Testen Sie mit (40, false), (20, false), (5, false) und (40, true).",
"loesung": "Erklärung: Zuerst wird geprüft, ob bezahlt ist. Danach gilt in allen weiteren Zweigen automatisch „nicht bezahlt“. Die Prüfung auf mehr als 30 Tage muss vor der Prüfung auf mehr als 14 Tage stehen (siehe Aufgabe 5). Eine Lösung mit `bezahlt == false && tageUeberfaellig > 30` ist ebenfalls richtig.",
"eh": [
{
"p": 4,
"x": "vollständig und fachlich richtig (siehe Lösung)"
}
],
"space": 70,
"auto": true,
"lcode": "public class Mahnwesen {\n\n    public static String ermittleMahnstufe(int tageUeberfaellig, boolean bezahlt) {\n        String stufe;\n        if (bezahlt) {\n            stufe = \"keine Mahnung\";\n        } else if (tageUeberfaellig > 30) {\n            stufe = \"2. Mahnung\";\n        } else if (tageUeberfaellig > 14) {\n            stufe = \"1. Mahnung\";\n        } else {\n            stufe = \"noch in der Frist\";\n        }\n        return stufe;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(ermittleMahnstufe(40, false));\n        System.out.println(ermittleMahnstufe(20, false));\n        System.out.println(ermittleMahnstufe(5, false));\n        System.out.println(ermittleMahnstufe(40, true));\n    }\n}"
},
{
"id": "12.1-M11-A8",
"afb": "III",
"p": 3,
"type": "open",
"q": "**Gültig oder ungültig?**. Eine Menüauswahl ist nur gültig, wenn sie zwischen 1 und 5 liegt (beide Werte eingeschlossen).\na) Schreiben Sie die Bedingung für eine gültige Auswahl mit &&.\nb) Schreiben Sie die Bedingung für eine ungültige Auswahl mit ||.\nc) Schreiben Sie die Bedingung für eine ungültige Auswahl mit dem Zeichen ! und Ihrer Lösung aus a).",
"loesung": "a) `auswahl >= 1 && auswahl <= 5` b) `auswahl < 1 || auswahl > 5` c) `!(auswahl >= 1 && auswahl <= 5)`. Probe mit der ungültigen Auswahl 7 (Ausgabe in der Reihenfolge a, b, c):",
"eh": [
{
"p": 1,
"x": "a) auswahl >= 1 && auswahl <= 5"
},
{
"p": 1,
"x": "b) auswahl < 1 || auswahl > 5"
},
{
"p": 1,
"x": "c) :"
}
],
"space": 130,
"auto": true,
"lcode": "int auswahl = 7;\nSystem.out.println(auswahl >= 1 && auswahl <= 5);\nSystem.out.println(auswahl < 1 || auswahl > 5);\nSystem.out.println(!(auswahl >= 1 && auswahl <= 5));"
}
],
"ziel": "Die Lernenden programmieren eine Mehrfachauswahl mit else if, begründen die Reihenfolge der Bedingungen und verknüpfen Bedingungen mit &&, || und !.",
"kopien": "Blatt M11 für alle.",
"vorbereitung": "Die Lernenden brauchen ihr Projekt mit der Klasse Terminal von Blatt M07. Für Lernende ohne Projekt die Klasse in Moodle bereitstellen.",
"stolpersteine": "`elseif` zusammengeschrieben. Ein einzelnes & oder | statt && und ||. Die zweite Bedingung als `betrag >= 1000.0 && betrag < 5000.0` ist richtig, aber unnötig: Der else-Zweig stellt schon sicher, dass der Betrag kleiner als 5000 ist.",
"hinweise": [
"**Einsatz als Vertiefung:** Das Blatt eignet sich für die Doppelstunde der Klausurrückgabe 1. Die drei Klausurschreibenden berichtigen, alle anderen bearbeiten Basis und Aufgabe 4."
]
};
