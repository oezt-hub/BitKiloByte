window.CONTENT = window.CONTENT || {};
window.CONTENT["12.1-M10"] = {
"auto": true,
"situation": "Die wheresoft GmbH möchte treue Kunden belohnen: Ab einem Rechnungsbetrag von 1000 Euro gibt es 3 Prozent Rabatt. Bisher laufen Ihre Programme immer gleich ab, Zeile für Zeile. Jetzt muss das Programm zum ersten Mal eine Entscheidung treffen.",
"ziel": "Am Ende der Stunde können Sie Bedingungen formulieren, Entscheidungen mit if und else programmieren und Texte richtig vergleichen.",
"einstieg": [
{
"id": "a",
"type": "open",
"lbl": "a",
"q": "Schreiben Sie den Getter für das Attribut `private String ort;` auf."
},
{
"id": "b",
"type": "field",
"lbl": "b",
"q": "Warum sind die Attribute einer Klasse private?",
"accept": [
"Wegen der Datenkapselung"
]
},
{
"id": "c",
"type": "field",
"lbl": "c",
"q": "Schreiben Sie den Aufruf auf: Der Rechnungsbetrag der Rechnung r1 wird auf 99.0 gesetzt.",
"accept": [
"r1.setRechnungsbetrag"
]
}
],
"info": [
{
"title": "Wenn – dann – sonst",
"blocks": [
{
"t": "p",
"x": "Die Auswahlstruktur kennen Sie aus der Tabellenkalkulation als WENN-Funktion: WENN(Bedingung; Dann-Wert; Sonst-Wert). In Java heißt sie if-Anweisung und besteht aus denselben drei Teilen."
},
{
"t": "code",
"code": "import java.util.Scanner;\n\npublic class Rabattpruefung {\n    public static void main(String[] args) {\n        Scanner scanner = new Scanner(System.in);\n        System.out.println(\"Rechnungsbetrag in Euro:\");\n        double betrag = scanner.nextDouble();\n\n        if (betrag >= 1000.0) {                          // Bedingung\n            double rabatt = betrag * 0.03;               // DANN-Weg\n            System.out.println(\"Rabatt: \" + rabatt + \" Euro\");\n        } else {\n            System.out.println(\"Kein Rabatt\");           // SONST-Weg\n        }\n\n        System.out.println(\"Vielen Dank!\");              // wird immer ausgeführt\n        scanner.close();\n    }\n}"
},
{
"t": "p",
"x": "Zwei Programmläufe:"
},
{
"t": "out",
"x": "Rechnungsbetrag in Euro:\n> 2000,0\nRabatt: 60.0 Euro\nVielen Dank!"
},
{
"t": "out",
"x": "Rechnungsbetrag in Euro:\n> 500,0\nKein Rabatt\nVielen Dank!"
},
{
"t": "ul",
"items": [
"Hinter `if` steht in runden Klammern die **Bedingung**. Sie ist entweder wahr (true) oder falsch (false).",
"Ist die Bedingung wahr, wird der Block direkt hinter der Bedingung ausgeführt (DANN-Weg).",
"Ist die Bedingung falsch, wird der Block hinter `else` ausgeführt (SONST-Weg).",
"Es wird immer genau einer der beiden Wege durchlaufen. Danach geht es hinter der if-Anweisung weiter."
]
},
{
"t": "box",
"kind": "merke",
"x": "Aufbau: `if (Bedingung) { DANN-Weg } else { SONST-Weg }`. Hinter der Bedingung steht kein Semikolon. Hinter else steht keine Bedingung."
}
]
},
{
"title": "Die Auswahl im Struktogramm",
"blocks": [
{
"t": "p",
"x": "Ein Struktogramm zeigt den Ablauf als Zeichnung. Die Auswahl erkennen Sie am Dreieck mit der Bedingung. Links geht es weiter, wenn die Bedingung wahr ist, rechts, wenn sie falsch ist."
},
{
"t": "pic",
"src": "img/doc/12.1-M10-2.png",
"alt": "Abbildung 2 zu 12.1-M10",
"key": "P2"
}
]
},
{
"title": "Vergleichsoperatoren",
"blocks": [
{
"t": "table",
"head": [
"**Zeichen**",
"**Bedeutung**",
"**Beispiel wahr**",
"**Beispiel falsch**"
],
"rows": [
[
"`==`",
"gleich",
"5 == 5",
"5 == 6"
],
[
"`!=`",
"ungleich",
"1 != 2",
"2 != 2"
],
[
"`>`",
"größer als",
"2 > 1",
"1 > 2"
],
[
"`<`",
"kleiner als",
"1 < 2",
"2 < 1"
],
[
"`>=`",
"größer oder gleich",
"1 >= 1",
"0 >= 1"
],
[
"`<=`",
"kleiner oder gleich",
"1 <= 1",
"2 <= 1"
]
]
},
{
"t": "box",
"kind": "achtung",
"x": "Ein einfaches = ist eine Zuweisung („bekommt den Wert“). Zum Vergleichen brauchen Sie zwei Gleichheitszeichen: ==."
}
]
},
{
"title": "Texte vergleichen",
"blocks": [
{
"t": "code",
"code": "public class Ampel {\n\n    public static void fussgaengerAmpelAusgabe(String farbe) {\n        if (farbe.equals(\"gruen\")) {\n            System.out.println(\"Bitte gehen!\");\n        } else {\n            System.out.println(\"Bitte stehen!\");\n        }\n    }\n\n    public static void main(String[] args) {\n        fussgaengerAmpelAusgabe(\"gruen\");\n        fussgaengerAmpelAusgabe(\"rot\");\n    }\n}",
"out": "Bitte gehen!\nBitte stehen!"
},
{
"t": "box",
"kind": "achtung",
"x": "Texte (Strings) werden mit der Methode equals verglichen: `farbe.equals(\"gruen\")`. Der Vergleich mit == funktioniert bei Texten nicht zuverlässig, besonders nicht bei Eingaben über die Tastatur. Die Groß- und Kleinschreibung zählt: \"Gruen\" und \"gruen\" sind verschieden."
}
]
},
{
"title": "Auswahl ohne else",
"blocks": [
{
"t": "p",
"x": "Der else-Teil darf fehlen. Dann passiert bei einer falschen Bedingung einfach nichts."
},
{
"t": "code",
"code": "double betrag = 1200.0;\nif (betrag >= 1000.0) {\n    System.out.println(\"Großauftrag: bitte der Geschäftsführung melden\");\n}"
}
]
}
],
"aufgaben": [
{
"id": "A1",
"nr": "1",
"tier": "basis",
"title": "Bedingungen auswerten",
"x": "Es gilt: betrag hat den Wert 1000.0, menge hat den Wert 5, ort hat den Wert \"Köln\". Schreiben Sie hinter jede Bedingung wahr oder falsch.",
"items": [
{
"id": "a",
"type": "open",
"lbl": "a",
"q": "`betrag >= 1000.0`"
},
{
"id": "b",
"type": "open",
"lbl": "b",
"q": "`betrag > 1000.0`"
},
{
"id": "c",
"type": "open",
"lbl": "c",
"q": "`menge == 5`"
},
{
"id": "d",
"type": "open",
"lbl": "d",
"q": "`menge != 5`"
},
{
"id": "e",
"type": "open",
"lbl": "e",
"q": "`menge <= 4`"
},
{
"id": "f",
"type": "open",
"lbl": "f",
"q": "`ort.equals(\"Köln\")`"
},
{
"id": "g",
"type": "open",
"lbl": "g",
"q": "`ort.equals(\"köln\")`"
}
],
"solution": [
{
"t": "p",
"x": "a) wahr, b) falsch, c) wahr, d) falsch, e) falsch, f) wahr, g) falsch. Erklärung zu b): 1000.0 ist nicht größer als 1000.0. Erklärung zu g): equals unterscheidet Groß- und Kleinschreibung."
}
]
},
{
"id": "A2",
"nr": "2",
"tier": "basis",
"title": "Ausgabe vorhersagen",
"x": "Was gibt das Programmstück aus, wenn menge den Wert 12 hat? Und bei 10? Und bei 9?",
"items": [
{
"id": "s1",
"type": "show",
"blocks": [
{
"t": "code",
"code": "if (menge >= 10) {\n    System.out.println(\"Mengenrabatt\");\n} else {\n    System.out.println(\"Normalpreis\");\n}\nSystem.out.println(\"Fertig\");"
}
]
},
{
"id": "a",
"type": "open",
"lbl": "a",
"q": "menge = 12:",
"sol": "Mengenrabatt, dann Fertig."
},
{
"id": "b",
"type": "open",
"lbl": "b",
"q": "menge = 10:",
"sol": "Mengenrabatt, dann Fertig (10 ist größer oder gleich 10)."
},
{
"id": "c",
"type": "open",
"lbl": "c",
"q": "menge = 9:",
"sol": "Normalpreis, dann Fertig. Die Zeile Fertig steht hinter der Auswahl und wird immer ausgegeben."
}
],
"solution": [
{
"t": "p",
"x": "a) Mengenrabatt, dann Fertig. b) Mengenrabatt, dann Fertig (10 ist größer oder gleich 10). c) Normalpreis, dann Fertig. Die Zeile Fertig steht hinter der Auswahl und wird immer ausgegeben."
}
]
},
{
"id": "A3",
"nr": "3",
"tier": "basis",
"title": "Lückencode",
"x": "Ab einem Bestellwert von 50 Euro liefert die wheresoft GmbH versandkostenfrei. Ergänzen Sie die vier Lücken.",
"items": [
{
"id": "s1",
"type": "gaps",
"code": "double bestellwert = 62.5;\n⟦⟧ (bestellwert ⟦⟧ 50.0) {\n    System.out.println(\"Versandkostenfrei\");\n} ⟦⟧ {\n    System.out.println(\"Versand: 4.9 Euro\");\n⟦⟧",
"gaps": [
[
"if"
],
[
">="
],
[
"else"
],
[
"}"
]
]
}
],
"solution": [
{
"t": "p",
"x": "Die Lücken der Reihe nach: if, >=, else, }."
},
{
"t": "code",
"code": "double bestellwert = 62.5;\nif (bestellwert >= 50.0) {\n    System.out.println(\"Versandkostenfrei\");\n} else {\n    System.out.println(\"Versand: 4.9 Euro\");\n}",
"out": "Versandkostenfrei"
}
]
},
{
"id": "A4",
"nr": "4",
"tier": "standard",
"title": "Drei Testfälle",
"x": "Die wheresoft GmbH gewährt 2 Prozent Skonto, aber nur bei Beträgen über 500 Euro.",
"items": [
{
"id": "s1",
"type": "show",
"blocks": [
{
"t": "code",
"code": "double skonto = 0.0;\nif (betrag > 500.0) {\n    skonto = betrag * 0.02;\n}\ndouble zahlbetrag = betrag - skonto;"
}
]
},
{
"id": "s2",
"type": "show",
"blocks": [
{
"t": "p",
"x": "Füllen Sie die Tabelle für die drei Testfälle aus."
}
]
},
{
"id": "s3",
"type": "trace",
"head": [
"**betrag**",
"**Bedingung wahr oder falsch?**",
"**skonto**",
"**zahlbetrag**"
],
"rows": [
[
"=400.0",
"falsch",
"0.0",
"400.0"
],
[
"=500.0",
"falsch",
"0.0",
"500.0"
],
[
"=1000.0",
"wahr",
"20.0",
"980.0"
]
]
}
],
"solution": [
{
"t": "table",
"head": [
"**betrag**",
"**Bedingung wahr oder falsch?**",
"**skonto**",
"**zahlbetrag**"
],
"rows": [
[
"400.0",
"falsch",
"0.0",
"400.0"
],
[
"500.0",
"falsch",
"0.0",
"500.0"
],
[
"1000.0",
"wahr",
"20.0",
"980.0"
]
]
},
{
"t": "p",
"x": "Erklärung: Die Bedingung lautet „größer als 500“. Genau 500.0 erfüllt sie nicht. Weil skonto vorher mit 0.0 belegt wurde, stimmt die Rechnung auch ohne else-Teil."
}
]
},
{
"id": "A5",
"nr": "5",
"tier": "standard",
"title": "Fehlersuche",
"x": "Das Programmstück enthält vier Fehler. Einen davon markiert BlueJ nicht rot. Notieren Sie die Zeile, den Fehler und die Korrektur.",
"items": [
{
"id": "s1",
"type": "bugs",
"lines": [
"double betrag = 1200.0;",
"String ort = \"Köln\";",
"if (betrag = 1000.0) {",
"    System.out.println(\"Genau 1000 Euro\");",
"}",
"if (ort == \"Köln\") {",
"    System.out.println(\"Lieferung per Kurier\");",
"}",
"if betrag > 1000.0 {",
"    System.out.println(\"Großauftrag\");",
"} else (betrag <= 1000.0) {",
"    System.out.println(\"Normalauftrag\");",
"}"
],
"errors": {
"3": "Fehler",
"6": "Fehler",
"9": "Fehler",
"11": "Fehler"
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
"Zeile 3: Ein einfaches = ist eine Zuweisung. Für den Vergleich braucht man ==.",
"Zeile 6: Texte werden mit equals verglichen: `if (ort.equals(\"Köln\"))`. Diesen Fehler markiert BlueJ nicht rot. Das Programm kann trotzdem falsch arbeiten.",
"Zeile 9: Die runden Klammern um die Bedingung fehlen.",
"Zeile 11: Hinter else steht keine Bedingung."
]
},
{
"t": "code",
"code": "double betrag = 1200.0;\nString ort = \"Köln\";\nif (betrag == 1000.0) {\n    System.out.println(\"Genau 1000 Euro\");\n}\nif (ort.equals(\"Köln\")) {\n    System.out.println(\"Lieferung per Kurier\");\n}\nif (betrag > 1000.0) {\n    System.out.println(\"Großauftrag\");\n} else {\n    System.out.println(\"Normalauftrag\");\n}",
"out": "Lieferung per Kurier\nGroßauftrag"
}
]
},
{
"id": "A6",
"nr": "6",
"tier": "standard",
"title": "Versandkosten programmieren",
"x": "Schreiben Sie die Klasse Versandrechner. Das Programm liest den Bestellwert ein. Ab 50 Euro ist der Versand kostenlos, sonst kostet er 4.9 Euro. Das Programm gibt die Versandkosten und den Gesamtbetrag aus. Testen Sie mit drei Werten: einem unter der Grenze, genau der Grenze und einem darüber. Ein Programmlauf:",
"items": [
{
"id": "s1",
"type": "show",
"blocks": [
{
"t": "out",
"x": "Bestellwert in Euro:\n> 30,0\nVersandkosten: 4.9 Euro\nGesamtbetrag: 34.9 Euro"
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
"code": "import java.util.Scanner;\n\npublic class Versandrechner {\n    public static void main(String[] args) {\n        Scanner scanner = new Scanner(System.in);\n        System.out.println(\"Bestellwert in Euro:\");\n        double bestellwert = scanner.nextDouble();\n\n        double versandkosten;\n        if (bestellwert >= 50.0) {\n            versandkosten = 0.0;\n        } else {\n            versandkosten = 4.9;\n        }\n        double gesamtbetrag = bestellwert + versandkosten;\n\n        System.out.println(\"Versandkosten: \" + versandkosten + \" Euro\");\n        System.out.println(\"Gesamtbetrag: \" + gesamtbetrag + \" Euro\");\n        scanner.close();\n    }\n}"
},
{
"t": "p",
"x": "Drei Testfälle (unter der Grenze, genau die Grenze, über der Grenze):"
},
{
"t": "out",
"x": "Bestellwert in Euro:\n> 30,0\nVersandkosten: 4.9 Euro\nGesamtbetrag: 34.9 Euro"
},
{
"t": "out",
"x": "Bestellwert in Euro:\n> 50,0\nVersandkosten: 0.0 Euro\nGesamtbetrag: 50.0 Euro"
},
{
"t": "out",
"x": "Bestellwert in Euro:\n> 80,0\nVersandkosten: 0.0 Euro\nGesamtbetrag: 80.0 Euro"
}
]
},
{
"id": "A7",
"nr": "7",
"tier": "experte",
"title": "Ein Setter, der prüft",
"x": "Der Betrag einer Rechnung darf nicht negativ sein. Ändern Sie den Setter setRechnungsbetrag in der Klasse Rechnung: Ist der neue Betrag kleiner als 0, bleibt der alte Betrag erhalten und die Meldung „Ungültiger Betrag“ erscheint. Sonst wird der Betrag geändert.",
"items": [
{
"id": "f1",
"type": "open",
"q": ""
},
{
"id": "s2",
"type": "show",
"blocks": [
{
"t": "p",
"x": "Testen Sie am Objekt mit den Werten -50.0 und 80.0."
}
]
}
],
"solution": [
{
"t": "p",
"x": "*Gemeinsame Lösung für die Aufgaben 7, 8."
},
{
"t": "p",
"x": "Beide Methoden stehen in der folgenden Klasse."
},
{
"t": "code",
"code": "public class Rechnung {\n    private int rechnungsnummer;\n    private String empfaenger;\n    private double rechnungsbetrag;\n    private boolean bezahlt;\n\n    public Rechnung(int nummer, String name, double betrag) {\n        this.rechnungsnummer = nummer;\n        this.empfaenger = name;\n        this.rechnungsbetrag = betrag;\n        this.bezahlt = false;\n    }\n\n    public double getRechnungsbetrag() {\n        return this.rechnungsbetrag;\n    }\n\n    // Aufgabe 7: Setter mit Prüfung\n    public void setRechnungsbetrag(double neuerBetrag) {\n        if (neuerBetrag < 0) {\n            System.out.println(\"Ungültiger Betrag\");\n        } else {\n            this.rechnungsbetrag = neuerBetrag;\n        }\n    }\n\n    public void bezahlen() {\n        this.bezahlt = true;\n    }\n\n    // Aufgabe 8\n    public void pruefeZahlung() {\n        if (this.bezahlt == false) {\n            System.out.println(\"Zahlungserinnerung an \" + this.empfaenger);\n        } else {\n            System.out.println(\"Rechnung ist bezahlt.\");\n        }\n    }\n}\npublic class Test {\n    public static void main(String[] args) {\n        Rechnung r1 = new Rechnung(1001, \"Bäckerei Sonnenschein\", 150.0);\n        r1.setRechnungsbetrag(-50.0);\n        System.out.println(r1.getRechnungsbetrag());\n        r1.setRechnungsbetrag(80.0);\n        System.out.println(r1.getRechnungsbetrag());\n        r1.pruefeZahlung();\n        r1.bezahlen();\n        r1.pruefeZahlung();\n    }\n}",
"out": "Ungültiger Betrag\n150.0\n80.0\nZahlungserinnerung an Bäckerei Sonnenschein\nRechnung ist bezahlt."
},
{
"t": "p",
"x": "Erklärung: Beim ungültigen Wert bleibt der alte Betrag 150.0 erhalten. Statt `this.bezahlt == false` ist auch die Kurzform `!this.bezahlt` möglich (das Ausrufezeichen bedeutet „nicht“)."
}
]
},
{
"id": "A8",
"nr": "8",
"tier": "experte",
"title": "Zahlungserinnerung",
"x": "Ergänzen Sie in der Klasse Rechnung die Methode pruefeZahlung(). Sie hat keinen Rückgabewert. Ist die Rechnung noch nicht bezahlt, gibt sie „Zahlungserinnerung an Bäckerei Sonnenschein“ aus (mit dem jeweiligen Empfänger). Ist sie bezahlt, gibt sie „Rechnung ist bezahlt.“ aus. Tipp: Ein Attribut vom Typ boolean können Sie direkt als Bedingung verwenden oder mit `== false` vergleichen.",
"items": [
{
"id": "f1",
"type": "code",
"q": ""
}
],
"solution": [
{
"t": "p",
"x": "*Gemeinsame Lösung für die Aufgaben 7, 8."
},
{
"t": "p",
"x": "Beide Methoden stehen in der folgenden Klasse."
},
{
"t": "code",
"code": "public class Rechnung {\n    private int rechnungsnummer;\n    private String empfaenger;\n    private double rechnungsbetrag;\n    private boolean bezahlt;\n\n    public Rechnung(int nummer, String name, double betrag) {\n        this.rechnungsnummer = nummer;\n        this.empfaenger = name;\n        this.rechnungsbetrag = betrag;\n        this.bezahlt = false;\n    }\n\n    public double getRechnungsbetrag() {\n        return this.rechnungsbetrag;\n    }\n\n    // Aufgabe 7: Setter mit Prüfung\n    public void setRechnungsbetrag(double neuerBetrag) {\n        if (neuerBetrag < 0) {\n            System.out.println(\"Ungültiger Betrag\");\n        } else {\n            this.rechnungsbetrag = neuerBetrag;\n        }\n    }\n\n    public void bezahlen() {\n        this.bezahlt = true;\n    }\n\n    // Aufgabe 8\n    public void pruefeZahlung() {\n        if (this.bezahlt == false) {\n            System.out.println(\"Zahlungserinnerung an \" + this.empfaenger);\n        } else {\n            System.out.println(\"Rechnung ist bezahlt.\");\n        }\n    }\n}\npublic class Test {\n    public static void main(String[] args) {\n        Rechnung r1 = new Rechnung(1001, \"Bäckerei Sonnenschein\", 150.0);\n        r1.setRechnungsbetrag(-50.0);\n        System.out.println(r1.getRechnungsbetrag());\n        r1.setRechnungsbetrag(80.0);\n        System.out.println(r1.getRechnungsbetrag());\n        r1.pruefeZahlung();\n        r1.bezahlen();\n        r1.pruefeZahlung();\n    }\n}",
"out": "Ungültiger Betrag\n150.0\n80.0\nZahlungserinnerung an Bäckerei Sonnenschein\nRechnung ist bezahlt."
},
{
"t": "p",
"x": "Erklärung: Beim ungültigen Wert bleibt der alte Betrag 150.0 erhalten. Statt `this.bezahlt == false` ist auch die Kurzform `!this.bezahlt` möglich (das Ausrufezeichen bedeutet „nicht“)."
}
]
}
],
"reflexion": {
"q": "Warum sollte man eine Auswahl immer auch genau mit dem Grenzwert testen (im Beispiel mit 1000.0)? Erklären Sie es mit den Zeichen > und >=.",
"a": "Bei > gehört der Grenzwert nicht dazu, bei >= gehört er dazu. Nur ein Test genau mit dem Grenzwert zeigt, ob das richtige Zeichen gewählt wurde. Bei 999 und bei 1001 verhalten sich beide Varianten gleich."
},
"bild": {
"id": "IMG-12.1-M10-01",
"alt": "Eine Weggabelung mit Wegweiser ohne Schrift: Ein Weg führt zu einem Geschenk mit Prozentzeichen (Rabatt), der andere geradeaus weiter.",
"prompt": "Flache Vektor-Illustration im freundlichen Lehrbuchstil, Pastellfarben (Gelb #FFF1A8, Hellblau #CFE3FF, Mintgrün #D3F2D9, Rosa #FFD6E2) mit Akzenten in Dunkelblau #2B3A8F, klare dunkle Konturen, leicht verspielt, heller Hintergrund (#FBFAF6). Ort: das helle Büro der wheresoft GmbH, eines kleinen Softwarehauses. Personen jugendlich bis jung erwachsen, divers, freundlich. Motiv: Eine Weggabelung mit Wegweiser ohne Schrift: Ein Weg führt zu einem Geschenk mit Prozentzeichen (Rabatt), der andere geradeaus weiter. Ein Rechnungsblatt mit Beinen steht davor und überlegt. Kein Text, keine Buchstaben, keine Ziffern, keine Logos im Bild.",
"format": "16:9, mindestens 1600 × 900 Pixel"
},
"einstiegLsg": [
{
"t": "p",
"x": "**a)** `public String getOrt() { return this.ort; }` b) Wegen der Datenkapselung: Andere Klassen sollen die Werte nicht unkontrolliert ändern. Der Zugriff läuft über Methoden. c) `r1.setRechnungsbetrag(99.0);`"
}
]
};
