window.CONTENT = window.CONTENT || {};
window.CONTENT["12.1-M11"] = {
"auto": true,
"situation": "Die Geschäftsführung der wheresoft GmbH verfeinert den Rabatt: Ab 5000 Euro gibt es 5 Prozent, ab 1000 Euro 3 Prozent, darunter keinen Rabatt. Außerdem soll das Menü der Rechnungsverwaltung endlich auf die Auswahl reagieren. Zwei Wege (dann und sonst) reichen dafür nicht mehr.",
"ziel": "Am Ende der Stunde können Sie Entscheidungen mit mehr als zwei Wegen programmieren und Bedingungen mit „und“ und „oder“ verknüpfen.",
"einstieg": [
{
"id": "a",
"type": "field",
"lbl": "a",
"q": "Schreiben Sie die Bedingung auf: „Der Betrag ist mindestens 1000 Euro.“",
"accept": [
"betrag >= 1000.0"
]
},
{
"id": "b",
"type": "field",
"lbl": "b",
"q": "Wie vergleichen Sie, ob in der Variablen farbe der Text gelb steht?",
"accept": [
"farbe.equals"
]
},
{
"id": "c",
"type": "open",
"lbl": "c",
"q": "Was ist der Unterschied zwischen = und ==?"
}
],
"info": [
{
"title": "Mehrere Wege mit else if",
"blocks": [
{
"t": "code",
"code": "public class Rabattstaffel {\n\n    public static double ermittleRabattsatz(double betrag) {\n        double rabattsatz;\n        if (betrag >= 5000.0) {              // 1. Prüfung\n            rabattsatz = 5.0;\n        } else if (betrag >= 1000.0) {       // 2. Prüfung, nur wenn die 1. falsch war\n            rabattsatz = 3.0;\n        } else {                             // wenn keine Bedingung wahr war\n            rabattsatz = 0.0;\n        }\n        return rabattsatz;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(ermittleRabattsatz(6000.0));\n        System.out.println(ermittleRabattsatz(2500.0));\n        System.out.println(ermittleRabattsatz(400.0));\n    }\n}",
"out": "5.0\n3.0\n0.0"
},
{
"t": "ul",
"items": [
"Java prüft die Bedingungen von oben nach unten.",
"Sobald eine Bedingung wahr ist, wird ihr Block ausgeführt. Alle weiteren Bedingungen werden übersprungen.",
"Der letzte else-Block wird ausgeführt, wenn keine Bedingung wahr war."
]
},
{
"t": "box",
"kind": "merke",
"x": "Bei einer Mehrfachauswahl wird immer genau ein Block ausgeführt: der Block der ersten wahren Bedingung oder der else-Block."
},
{
"t": "box",
"kind": "achtung",
"x": "Die Reihenfolge der Bedingungen ist entscheidend. Stünde `betrag >= 1000.0` an erster Stelle, bekäme auch ein Betrag von 6000 Euro nur 3 Prozent. BlueJ meldet dabei keinen Fehler."
}
]
},
{
"title": "Die Mehrfachauswahl im Struktogramm",
"blocks": [
{
"t": "pic",
"src": "img/doc/12.1-M11-2.png",
"alt": "Abbildung 2 zu 12.1-M11",
"key": "P2"
}
]
},
{
"title": "Auch Texte lassen sich mehrfach prüfen",
"blocks": [
{
"t": "code",
"code": "public class AutoAmpel {\n\n    public static void autoAmpelAusgabe(String farbe) {\n        if (farbe.equals(\"gruen\")) {\n            System.out.println(\"Bitte fahren!\");\n        } else if (farbe.equals(\"gelb\")) {\n            System.out.println(\"Vorsicht!\");\n        } else {\n            System.out.println(\"Bitte stehen!\");\n        }\n    }\n\n    public static void main(String[] args) {\n        autoAmpelAusgabe(\"gelb\");\n        autoAmpelAusgabe(\"rot\");\n    }\n}",
"out": "Vorsicht!\nBitte stehen!"
}
]
},
{
"title": "Bedingungen verknüpfen",
"blocks": [
{
"t": "p",
"x": "Manchmal müssen zwei Dinge gleichzeitig gelten. Dafür gibt es die logischen Operatoren."
},
{
"t": "ul",
"items": [
"`&&` bedeutet **und**: Beide Teilbedingungen müssen wahr sein.",
"`||` bedeutet **oder**: Mindestens eine Teilbedingung muss wahr sein.",
"`!` bedeutet **nicht**: Aus wahr wird falsch, aus falsch wird wahr."
]
},
{
"t": "table",
"head": [
"**Bedingung A**",
"**Bedingung B**",
"`A && B`",
"`A || B`"
],
"rows": [
[
"wahr",
"wahr",
"wahr",
"wahr"
],
[
"wahr",
"falsch",
"falsch",
"wahr"
],
[
"falsch",
"wahr",
"falsch",
"wahr"
],
[
"falsch",
"falsch",
"falsch",
"falsch"
]
]
},
{
"t": "code",
"code": "int tageUeberfaellig = 20;\nboolean bezahlt = false;\nif (tageUeberfaellig > 14 && bezahlt == false) {\n    System.out.println(\"Mahnung verschicken\");\n}\n\nint auswahl = 7;\nif (auswahl < 1 || auswahl > 5) {\n    System.out.println(\"Ungültige Eingabe\");\n}",
"out": "Mahnung verschicken\nUngültige Eingabe"
}
]
}
],
"aufgaben": [
{
"id": "A1",
"nr": "1",
"tier": "basis",
"title": "Die Rabattstaffel nachverfolgen",
"x": "Welchen Wert gibt die Methode ermittleRabattsatz aus dem Informationsteil zurück?",
"items": [
{
"id": "a",
"type": "field",
"lbl": "a",
"q": "betrag = 5000.0:",
"sol": "5.0",
"num": 5.0
},
{
"id": "b",
"type": "field",
"lbl": "b",
"q": "betrag = 4999.0:",
"sol": "3.0",
"num": 3.0
},
{
"id": "c",
"type": "field",
"lbl": "c",
"q": "betrag = 1000.0:",
"sol": "3.0",
"num": 3.0
},
{
"id": "d",
"type": "field",
"lbl": "d",
"q": "betrag = 999.0:",
"sol": "0.0. Erklärung: 5000.0 erfüllt die erste Bedingung, weil >= den Grenzwert einschließt. 4999.0 erfüllt erst die zweite Bedingung. 999.0 erfüllt keine Bedingung, also gilt der else-Block.",
"num": 0.0
}
],
"solution": [
{
"t": "p",
"x": "a) 5.0 b) 3.0 c) 3.0 d) 0.0. Erklärung: 5000.0 erfüllt die erste Bedingung, weil >= den Grenzwert einschließt. 4999.0 erfüllt erst die zweite Bedingung. 999.0 erfüllt keine Bedingung, also gilt der else-Block."
}
]
},
{
"id": "A2",
"nr": "2",
"tier": "basis",
"title": "Verknüpfte Bedingungen auswerten",
"x": "Es gilt: menge hat den Wert 8, betrag hat den Wert 1200.0, bezahlt hat den Wert false. Schreiben Sie wahr oder falsch.",
"items": [
{
"id": "a",
"type": "field",
"lbl": "a",
"q": "`menge > 5 && betrag > 1000.0`",
"sol": "wahr (beide Teile sind wahr)",
"accept": [
"wahr",
"wahr",
"true",
"w",
"richtig"
]
},
{
"id": "b",
"type": "field",
"lbl": "b",
"q": "`menge > 10 || betrag > 1000.0`",
"sol": "wahr (der zweite Teil ist wahr, das reicht bei „oder“)",
"accept": [
"wahr",
"wahr",
"true",
"w",
"richtig"
]
},
{
"id": "c",
"type": "field",
"lbl": "c",
"q": "`menge > 10 && betrag > 1000.0`",
"sol": "falsch (der erste Teil ist falsch)",
"accept": [
"falsch",
"falsch",
"false",
"f"
]
},
{
"id": "d",
"type": "field",
"lbl": "d",
"q": "`!bezahlt`",
"sol": "wahr (bezahlt ist false, das Ausrufezeichen kehrt den Wert um)",
"accept": [
"wahr",
"wahr",
"true",
"w",
"richtig"
]
},
{
"id": "e",
"type": "field",
"lbl": "e",
"q": "`menge >= 1 && menge <= 5`",
"sol": "falsch (8 ist nicht kleiner oder gleich 5)",
"accept": [
"falsch",
"falsch",
"false",
"f"
]
},
{
"id": "f",
"type": "field",
"lbl": "f",
"q": "`menge < 1 || menge > 5`",
"sol": "wahr (8 ist größer als 5).",
"accept": [
"wahr",
"wahr",
"true",
"w",
"richtig"
]
}
],
"solution": [
{
"t": "p",
"x": "a) wahr (beide Teile sind wahr) b) wahr (der zweite Teil ist wahr, das reicht bei „oder“) c) falsch (der erste Teil ist falsch) d) wahr (bezahlt ist false, das Ausrufezeichen kehrt den Wert um) e) falsch (8 ist nicht kleiner oder gleich 5) f) wahr (8 ist größer als 5)."
}
]
},
{
"id": "A3",
"nr": "3",
"tier": "basis",
"title": "Lückencode",
"x": "Die Versandkosten hängen vom Gewicht ab: bis 5 Kilogramm 4.9 Euro, bis 20 Kilogramm 9.9 Euro, darüber 19.9 Euro. Ergänzen Sie die vier Lücken.",
"items": [
{
"id": "s1",
"type": "gaps",
"code": "double versand;\nif (gewicht <= 5.0) {\n    versand = 4.9;\n} ⟦⟧ ⟦⟧ (gewicht <= 20.0) {\n    versand = ⟦⟧;\n} ⟦⟧ {\n    versand = 19.9;\n}",
"gaps": [
[
"else"
],
[
"if"
],
[
"9.9"
],
[
"else"
]
]
}
],
"solution": [
{
"t": "p",
"x": "Die Lücken der Reihe nach: else, if, 9.9, else. Probe mit 12 Kilogramm:"
},
{
"t": "code",
"code": "double gewicht = 12.0;\ndouble versand;\nif (gewicht <= 5.0) {\n    versand = 4.9;\n} else if (gewicht <= 20.0) {\n    versand = 9.9;\n} else {\n    versand = 19.9;\n}\nSystem.out.println(versand);",
"out": "9.9"
}
]
},
{
"id": "A4",
"nr": "4",
"tier": "standard",
"title": "Das Menü reagiert",
"x": "Erweitern Sie die Klasse Terminal von Blatt M07: Nach dem Menü liest das Programm eine ganze Zahl ein. Je nach Auswahl gibt es einen der folgenden Texte aus. Bei jeder anderen Zahl erscheint „Ungültige Eingabe“.",
"items": [
{
"id": "s1",
"type": "show",
"blocks": [
{
"t": "ul",
"items": [
"1: Neue Rechnung wird erstellt.",
"2: Rechnung wird angezeigt.",
"3: Rechnung wird bearbeitet.",
"4: Rechnung wird gelöscht.",
"5: Zurück zum Hauptmenü."
]
}
]
},
{
"id": "s2",
"type": "show",
"blocks": [
{
"t": "p",
"x": "Testen Sie alle sechs Wege."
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
"x": "Die main-Methode liest die Auswahl ein und prüft sie mit einer Mehrfachauswahl."
},
{
"t": "code",
"code": "import java.util.Scanner;\n\npublic class Terminal {\n\n    public static void zeigeRechnungsMenue() {\n        System.out.println(\"Willkommen im Rechnungsverwaltungs-Menü\");\n        System.out.println(\"1. Neue Rechnung erstellen\");\n        System.out.println(\"2. Rechnung anzeigen\");\n        System.out.println(\"3. Rechnung bearbeiten\");\n        System.out.println(\"4. Rechnung löschen\");\n        System.out.println(\"5. Zurück zum Hauptmenü\");\n    }\n\n    public static void main(String[] args) {\n        Scanner scanner = new Scanner(System.in);\n        zeigeRechnungsMenue();\n        int auswahl = scanner.nextInt();\n\n        if (auswahl == 1) {\n            System.out.println(\"Neue Rechnung wird erstellt.\");\n        } else if (auswahl == 2) {\n            System.out.println(\"Rechnung wird angezeigt.\");\n        } else if (auswahl == 3) {\n            System.out.println(\"Rechnung wird bearbeitet.\");\n        } else if (auswahl == 4) {\n            System.out.println(\"Rechnung wird gelöscht.\");\n        } else if (auswahl == 5) {\n            System.out.println(\"Zurück zum Hauptmenü.\");\n        } else {\n            System.out.println(\"Ungültige Eingabe\");\n        }\n        scanner.close();\n    }\n}"
},
{
"t": "out",
"x": "Willkommen im Rechnungsverwaltungs-Menü\n1. Neue Rechnung erstellen\n2. Rechnung anzeigen\n3. Rechnung bearbeiten\n4. Rechnung löschen\n5. Zurück zum Hauptmenü\nRechnung wird bearbeitet.",
"title": "Ausgabe im Terminal bei der Eingabe 3"
},
{
"t": "p",
"x": "Der sechste Weg (jede andere Zahl):"
},
{
"t": "out",
"x": "Willkommen im Rechnungsverwaltungs-Menü\n1. Neue Rechnung erstellen\n2. Rechnung anzeigen\n3. Rechnung bearbeiten\n4. Rechnung löschen\n5. Zurück zum Hauptmenü\n> 7\nUngültige Eingabe"
},
{
"t": "p",
"x": "Erklärung: Für sechs Wege braucht man fünf Bedingungen und einen else-Block. Getestet werden die Eingaben 1, 2, 3, 4, 5 und eine ungültige Zahl, zum Beispiel 7 oder 0."
}
]
},
{
"id": "A5",
"nr": "5",
"tier": "standard",
"title": "Ein Fehler, den BlueJ nicht findet",
"x": "Ein Kollege hat die Rabattstaffel so programmiert:",
"items": [
{
"id": "s1",
"type": "show",
"blocks": [
{
"t": "code",
"code": "if (betrag >= 1000.0) {\n    rabattsatz = 3.0;\n} else if (betrag >= 5000.0) {\n    rabattsatz = 5.0;\n} else {\n    rabattsatz = 0.0;\n}"
}
]
},
{
"id": "a",
"type": "field",
"lbl": "a",
"q": "Welchen Rabattsatz bekommt ein Betrag von 6000.0 Euro?",
"sol": "3.0 Prozent.",
"accept": [
"3.0 Prozent"
]
},
{
"id": "b",
"type": "open",
"lbl": "b",
"q": "Erklären Sie, warum der zweite Block nie ausgeführt wird.",
"sol": "Java prüft von oben nach unten. Bei 6000.0 ist schon die erste Bedingung betrag >= 1000.0 wahr. Ihr Block wird ausgeführt, alle weiteren Bedingungen werden übersprungen. Jeder Betrag ab 5000 ist auch mindestens 1000. Deshalb kommt Java nie bis zur zweiten Bedingung."
},
{
"id": "c",
"type": "open",
"lbl": "c",
"q": "Warum meldet BlueJ keinen Fehler?",
"sol": "Der Code hält alle Schreibregeln von Java ein. BlueJ prüft nur die Schreibweise (Syntax), nicht den Sinn. Es ist ein logischer Fehler. Ihn findet man nur durch Testen."
}
],
"solution": [
{
"t": "p",
"x": "a) 3.0 Prozent. b) Java prüft von oben nach unten. Bei 6000.0 ist schon die erste Bedingung `betrag >= 1000.0` wahr. Ihr Block wird ausgeführt, alle weiteren Bedingungen werden übersprungen. Jeder Betrag ab 5000 ist auch mindestens 1000. Deshalb kommt Java nie bis zur zweiten Bedingung. c) Der Code hält alle Schreibregeln von Java ein. BlueJ prüft nur die Schreibweise (Syntax), nicht den Sinn. Es ist ein logischer Fehler. Ihn findet man nur durch Testen."
}
]
},
{
"id": "A6",
"nr": "6",
"tier": "standard",
"title": "Testfälle planen",
"x": "Mit welchen Beträgen muss die richtige Rabattstaffel mindestens getestet werden, damit Sie sicher sind, dass sie stimmt? Nennen Sie fünf Beträge und das erwartete Ergebnis.",
"items": [
{
"id": "f1",
"type": "open",
"q": ""
}
],
"solution": [
{
"t": "p",
"x": "Getestet wird an den Grenzen und auf beiden Seiten davon. Eine mögliche Lösung:"
},
{
"t": "table",
"head": [
"**Betrag**",
"**erwarteter Rabattsatz**",
"**Grund**"
],
"rows": [
[
"999.0",
"0.0",
"knapp unter der ersten Grenze"
],
[
"1000.0",
"3.0",
"genau die erste Grenze"
],
[
"4999.0",
"3.0",
"knapp unter der zweiten Grenze"
],
[
"5000.0",
"5.0",
"genau die zweite Grenze"
],
[
"6000.0",
"5.0",
"deutlich über der zweiten Grenze"
]
]
}
]
},
{
"id": "A7",
"nr": "7",
"tier": "experte",
"title": "Mahnstufen",
"x": "Schreiben Sie die Methode ermittleMahnstufe. Sie bekommt die Anzahl der Tage, die eine Rechnung überfällig ist, und die Information, ob die Rechnung bezahlt ist. Sie gibt einen Text zurück:",
"items": [
{
"id": "s1",
"type": "show",
"blocks": [
{
"t": "ul",
"items": [
"bezahlt: „keine Mahnung“",
"nicht bezahlt und mehr als 30 Tage überfällig: „2. Mahnung“",
"nicht bezahlt und mehr als 14 Tage überfällig: „1. Mahnung“",
"sonst: „noch in der Frist“"
]
}
]
},
{
"id": "s2",
"type": "show",
"blocks": [
{
"t": "p",
"x": "Testen Sie mit (40, false), (20, false), (5, false) und (40, true)."
}
]
},
{
"id": "f3",
"type": "code",
"q": ""
}
],
"solution": [
{
"t": "code",
"code": "public class Mahnwesen {\n\n    public static String ermittleMahnstufe(int tageUeberfaellig, boolean bezahlt) {\n        String stufe;\n        if (bezahlt) {\n            stufe = \"keine Mahnung\";\n        } else if (tageUeberfaellig > 30) {\n            stufe = \"2. Mahnung\";\n        } else if (tageUeberfaellig > 14) {\n            stufe = \"1. Mahnung\";\n        } else {\n            stufe = \"noch in der Frist\";\n        }\n        return stufe;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(ermittleMahnstufe(40, false));\n        System.out.println(ermittleMahnstufe(20, false));\n        System.out.println(ermittleMahnstufe(5, false));\n        System.out.println(ermittleMahnstufe(40, true));\n    }\n}",
"out": "2. Mahnung\n1. Mahnung\nnoch in der Frist\nkeine Mahnung"
},
{
"t": "p",
"x": "Erklärung: Zuerst wird geprüft, ob bezahlt ist. Danach gilt in allen weiteren Zweigen automatisch „nicht bezahlt“. Die Prüfung auf mehr als 30 Tage muss vor der Prüfung auf mehr als 14 Tage stehen (siehe Aufgabe 5). Eine Lösung mit `bezahlt == false && tageUeberfaellig > 30` ist ebenfalls richtig."
}
]
},
{
"id": "A8",
"nr": "8",
"tier": "experte",
"title": "Gültig oder ungültig?",
"x": "Eine Menüauswahl ist nur gültig, wenn sie zwischen 1 und 5 liegt (beide Werte eingeschlossen).",
"items": [
{
"id": "a",
"type": "open",
"lbl": "a",
"q": "Schreiben Sie die Bedingung für eine gültige Auswahl mit &&.",
"sol": "auswahl >= 1 && auswahl <= 5"
},
{
"id": "b",
"type": "open",
"lbl": "b",
"q": "Schreiben Sie die Bedingung für eine ungültige Auswahl mit ||.",
"sol": "auswahl < 1 || auswahl > 5"
},
{
"id": "c",
"type": "field",
"lbl": "c",
"q": "Schreiben Sie die Bedingung für eine ungültige Auswahl mit dem Zeichen ! und Ihrer Lösung aus a).",
"sol": ":",
"accept": [
":"
]
}
],
"solution": [
{
"t": "p",
"x": "a) `auswahl >= 1 && auswahl <= 5` b) `auswahl < 1 || auswahl > 5` c) `!(auswahl >= 1 && auswahl <= 5)`. Probe mit der ungültigen Auswahl 7 (Ausgabe in der Reihenfolge a, b, c):"
},
{
"t": "code",
"code": "int auswahl = 7;\nSystem.out.println(auswahl >= 1 && auswahl <= 5);\nSystem.out.println(auswahl < 1 || auswahl > 5);\nSystem.out.println(!(auswahl >= 1 && auswahl <= 5));",
"out": "false\ntrue\ntrue"
}
]
}
],
"reflexion": {
"q": "Bei welcher Art von Fehler hilft Ihnen BlueJ, bei welcher nicht? Was folgt daraus für das Testen von Programmen?",
"a": "BlueJ hilft bei Syntaxfehlern, also bei Verstößen gegen die Schreibregeln (fehlendes Semikolon, fehlende Klammer, Tippfehler in einem Namen). BlueJ hilft nicht bei logischen Fehlern (falsche Reihenfolge der Bedingungen, falsches Vergleichszeichen). Folgerung: Ein Programm, das sich übersetzen lässt, ist noch nicht richtig. Man muss es planvoll testen, vor allem an den Grenzwerten, und das erwartete Ergebnis vorher notieren."
},
"bild": {
"id": "IMG-12.1-M11-01",
"alt": "Ein Kreisverkehr mit drei Ausfahrten.",
"prompt": "Flache Vektor-Illustration im freundlichen Lehrbuchstil, Pastellfarben (Gelb #FFF1A8, Hellblau #CFE3FF, Mintgrün #D3F2D9, Rosa #FFD6E2) mit Akzenten in Dunkelblau #2B3A8F, klare dunkle Konturen, leicht verspielt, heller Hintergrund (#FBFAF6). Ort: das helle Büro der wheresoft GmbH, eines kleinen Softwarehauses. Personen jugendlich bis jung erwachsen, divers, freundlich. Motiv: Ein Kreisverkehr mit drei Ausfahrten. An jeder Ausfahrt steht ein unterschiedlich großes Geschenk mit Prozentzeichen (Rabattstaffel). Kein Text, keine Buchstaben, keine Ziffern, keine Logos im Bild.",
"format": "16:9, mindestens 1600 × 900 Pixel"
},
"einstiegLsg": [
{
"t": "p",
"x": "**a)** `betrag >= 1000.0` b) `farbe.equals(\"gelb\")` c) Das einfache = ist eine Zuweisung: Der Wert rechts wird in der Variablen links gespeichert. Das doppelte == ist ein Vergleich: Das Ergebnis ist wahr oder falsch."
}
]
};
