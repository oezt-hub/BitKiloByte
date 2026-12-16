window.LEHRKRAFT = window.LEHRKRAFT || {};
window.LEHRKRAFT["12.1-M10"] = {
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
"x": "Anknüpfen an die WENN-Funktion der Tabellenkalkulation aus 11.1. Beispielprogramm mit 2000,0 und 500,0 und 1000,0 starten. Struktogramm lesen. Vergleichsoperatoren, Unterschied = und ==, equals."
},
{
"l": "Arbeitsphase",
"m": 40,
"so": "Einzelarbeit / Partnerarbeit",
"x": "Basis auf Papier, Standard mit Aufgabe 6 am Rechner."
},
{
"l": "Sicherung und Reflexion",
"m": 15,
"so": "Plenum",
"x": "Aufgabe 5 gemeinsam, Grenzwerttest besprechen."
}
],
"qa": [],
"pool": [
{
"id": "12.1-M10-A1",
"afb": "I",
"p": 7,
"type": "open",
"q": "**Bedingungen auswerten**. Es gilt: betrag hat den Wert 1000.0, menge hat den Wert 5, ort hat den Wert \"Köln\". Schreiben Sie hinter jede Bedingung wahr oder falsch.\na) `betrag >= 1000.0`\nb) `betrag > 1000.0`\nc) `menge == 5`\nd) `menge != 5`\ne) `menge <= 4`\nf) `ort.equals(\"Köln\")`\ng) `ort.equals(\"köln\")`",
"loesung": "a) wahr, b) falsch, c) wahr, d) falsch, e) falsch, f) wahr, g) falsch. Erklärung zu b): 1000.0 ist nicht größer als 1000.0. Erklärung zu g): equals unterscheidet Groß- und Kleinschreibung.",
"eh": [
{
"p": 1,
"x": "a) vollständig und fachlich richtig (siehe Lösung)"
},
{
"p": 1,
"x": "b) vollständig und fachlich richtig (siehe Lösung)"
},
{
"p": 1,
"x": "c) vollständig und fachlich richtig (siehe Lösung)"
},
{
"p": 1,
"x": "d) vollständig und fachlich richtig (siehe Lösung)"
},
{
"p": 1,
"x": "e) vollständig und fachlich richtig (siehe Lösung)"
},
{
"p": 1,
"x": "f) vollständig und fachlich richtig (siehe Lösung)"
},
{
"p": 1,
"x": "g) vollständig und fachlich richtig (siehe Lösung)"
}
],
"space": 250,
"auto": true
},
{
"id": "12.1-M10-A2",
"afb": "I",
"p": 3,
"type": "open",
"q": "**Ausgabe vorhersagen**. Was gibt das Programmstück aus, wenn menge den Wert 12 hat? Und bei 10? Und bei 9?\na) menge = 12:\nb) menge = 10:\nc) menge = 9:",
"loesung": "a) Mengenrabatt, dann Fertig. b) Mengenrabatt, dann Fertig (10 ist größer oder gleich 10). c) Normalpreis, dann Fertig. Die Zeile Fertig steht hinter der Auswahl und wird immer ausgegeben.",
"eh": [
{
"p": 1,
"x": "a) Mengenrabatt, dann Fertig."
},
{
"p": 1,
"x": "b) Mengenrabatt, dann Fertig (10 ist größer oder gleich 10)."
},
{
"p": 1,
"x": "c) Normalpreis, dann Fertig. Die Zeile Fertig steht hinter der Auswahl und wird immer ausgegeben."
}
],
"space": 130,
"auto": true,
"code": "if (menge >= 10) {\n    System.out.println(\"Mengenrabatt\");\n} else {\n    System.out.println(\"Normalpreis\");\n}\nSystem.out.println(\"Fertig\");",
"lines": false
},
{
"id": "12.1-M10-A3",
"afb": "I",
"p": 2,
"type": "open",
"q": "**Lückencode**. Ab einem Bestellwert von 50 Euro liefert die wheresoft GmbH versandkostenfrei. Ergänzen Sie die vier Lücken.",
"loesung": "Die Lücken der Reihe nach: if, >=, else, }.",
"eh": [
{
"p": 2,
"x": "vollständig und fachlich richtig (siehe Lösung)"
}
],
"space": 70,
"auto": true,
"code": "double bestellwert = 62.5;\n_____ (bestellwert _____ 50.0) {\n    System.out.println(\"Versandkostenfrei\");\n} _____ {\n    System.out.println(\"Versand: 4.9 Euro\");\n_____",
"lines": false,
"lcode": "double bestellwert = 62.5;\nif (bestellwert >= 50.0) {\n    System.out.println(\"Versandkostenfrei\");\n} else {\n    System.out.println(\"Versand: 4.9 Euro\");\n}"
},
{
"id": "12.1-M10-A4",
"afb": "II",
"p": 4,
"type": "open",
"q": "**Drei Testfälle**. Die wheresoft GmbH gewährt 2 Prozent Skonto, aber nur bei Beträgen über 500 Euro. Füllen Sie die Tabelle für die drei Testfälle aus.",
"loesung": "Erklärung: Die Bedingung lautet „größer als 500“. Genau 500.0 erfüllt sie nicht. Weil skonto vorher mit 0.0 belegt wurde, stimmt die Rechnung auch ohne else-Teil.",
"eh": [
{
"p": 4,
"x": "vollständig und fachlich richtig (siehe Lösung)"
}
],
"space": 70,
"auto": true,
"code": "double skonto = 0.0;\nif (betrag > 500.0) {\n    skonto = betrag * 0.02;\n}\ndouble zahlbetrag = betrag - skonto;",
"lines": false
},
{
"id": "12.1-M10-A5",
"afb": "II",
"p": 12,
"type": "open",
"q": "**Fehlersuche**. Das Programmstück enthält vier Fehler. Einen davon markiert BlueJ nicht rot. Notieren Sie die Zeile, den Fehler und die Korrektur.",
"loesung": "Siehe Lösung im Blatt.",
"eh": [
{
"p": 8,
"x": "vollständig und fachlich richtig (siehe Lösung)"
},
{
"p": 4,
"x": "vollständig und fachlich richtig (siehe Lösung)"
}
],
"space": 100,
"auto": true,
"code": "double betrag = 1200.0;\nString ort = \"Köln\";\nif (betrag = 1000.0) {\n    System.out.println(\"Genau 1000 Euro\");\n}\nif (ort == \"Köln\") {\n    System.out.println(\"Lieferung per Kurier\");\n}\nif betrag > 1000.0 {\n    System.out.println(\"Großauftrag\");\n} else (betrag <= 1000.0) {\n    System.out.println(\"Normalauftrag\");\n}",
"lines": false,
"lcode": "double betrag = 1200.0;\nString ort = \"Köln\";\nif (betrag == 1000.0) {\n    System.out.println(\"Genau 1000 Euro\");\n}\nif (ort.equals(\"Köln\")) {\n    System.out.println(\"Lieferung per Kurier\");\n}\nif (betrag > 1000.0) {\n    System.out.println(\"Großauftrag\");\n} else {\n    System.out.println(\"Normalauftrag\");\n}"
},
{
"id": "12.1-M10-A6",
"afb": "II",
"p": 4,
"type": "open",
"q": "**Versandkosten programmieren**. Schreiben Sie die Klasse Versandrechner. Das Programm liest den Bestellwert ein. Ab 50 Euro ist der Versand kostenlos, sonst kostet er 4.9 Euro. Das Programm gibt die Versandkosten und den Gesamtbetrag aus. Testen Sie mit drei Werten: einem unter der Grenze, genau der Grenze und einem darüber. Ein Programmlauf:\nIhr Code (testen Sie ihn danach in BlueJ):",
"loesung": "Drei Testfälle (unter der Grenze, genau die Grenze, über der Grenze):",
"eh": [
{
"p": 4,
"x": "vollständig und fachlich richtig (siehe Lösung)"
}
],
"space": 70,
"auto": true,
"lcode": "import java.util.Scanner;\n\npublic class Versandrechner {\n    public static void main(String[] args) {\n        Scanner scanner = new Scanner(System.in);\n        System.out.println(\"Bestellwert in Euro:\");\n        double bestellwert = scanner.nextDouble();\n\n        double versandkosten;\n        if (bestellwert >= 50.0) {\n            versandkosten = 0.0;\n        } else {\n            versandkosten = 4.9;\n        }\n        double gesamtbetrag = bestellwert + versandkosten;\n\n        System.out.println(\"Versandkosten: \" + versandkosten + \" Euro\");\n        System.out.println(\"Gesamtbetrag: \" + gesamtbetrag + \" Euro\");\n        scanner.close();\n    }\n}"
},
{
"id": "12.1-M10-A7",
"afb": "III",
"p": 1,
"type": "open",
"q": "**Ein Setter, der prüft**. Der Betrag einer Rechnung darf nicht negativ sein. Ändern Sie den Setter setRechnungsbetrag in der Klasse Rechnung: Ist der neue Betrag kleiner als 0, bleibt der alte Betrag erhalten und die Meldung „Ungültiger Betrag“ erscheint. Sonst wird der Betrag geändert. Testen Sie am Objekt mit den Werten -50.0 und 80.0.",
"loesung": "*Gemeinsame Lösung für die Aufgaben 7, 8. Beide Methoden stehen in der folgenden Klasse. Erklärung: Beim ungültigen Wert bleibt der alte Betrag 150.0 erhalten. Statt `this.bezahlt == false` ist auch die Kurzform `!this.bezahlt` möglich (das Ausrufezeichen bedeutet „nicht“).",
"eh": [
{
"p": 1,
"x": "vollständig und fachlich richtig (siehe Lösung)"
}
],
"space": 70,
"auto": true,
"lcode": "public class Rechnung {\n    private int rechnungsnummer;\n    private String empfaenger;\n    private double rechnungsbetrag;\n    private boolean bezahlt;\n\n    public Rechnung(int nummer, String name, double betrag) {\n        this.rechnungsnummer = nummer;\n        this.empfaenger = name;\n        this.rechnungsbetrag = betrag;\n        this.bezahlt = false;\n    }\n\n    public double getRechnungsbetrag() {\n        return this.rechnungsbetrag;\n    }\n\n    // Aufgabe 7: Setter mit Prüfung\n    public void setRechnungsbetrag(double neuerBetrag) {\n        if (neuerBetrag < 0) {\n            System.out.println(\"Ungültiger Betrag\");\n        } else {\n            this.rechnungsbetrag = neuerBetrag;\n        }\n    }\n\n    public void bezahlen() {\n        this.bezahlt = true;\n    }\n\n    // Aufgabe 8\n    public void pruefeZahlung() {\n        if (this.bezahlt == false) {\n            System.out.println(\"Zahlungserinnerung an \" + this.empfaenger);\n        } else {\n            System.out.println(\"Rechnung ist bezahlt.\");\n        }\n    }\n}\npublic class Test {\n    public static void main(String[] args) {\n        Rechnung r1 = new Rechnung(1001, \"Bäckerei Sonnenschein\", 150.0);\n        r1.setRechnungsbetrag(-50.0);\n        System.out.println(r1.getRechnungsbetrag());\n        r1.setRechnungsbetrag(80.0);\n        System.out.println(r1.getRechnungsbetrag());\n        r1.pruefeZahlung();\n        r1.bezahlen();\n        r1.pruefeZahlung();\n    }\n}"
},
{
"id": "12.1-M10-A8",
"afb": "III",
"p": 4,
"type": "open",
"q": "**Zahlungserinnerung**. Ergänzen Sie in der Klasse Rechnung die Methode pruefeZahlung(). Sie hat keinen Rückgabewert. Ist die Rechnung noch nicht bezahlt, gibt sie „Zahlungserinnerung an Bäckerei Sonnenschein“ aus (mit dem jeweiligen Empfänger). Ist sie bezahlt, gibt sie „Rechnung ist bezahlt.“ aus. Tipp: Ein Attribut vom Typ boolean können Sie direkt als Bedingung verwenden oder mit `== false` vergleichen.",
"loesung": "*Gemeinsame Lösung für die Aufgaben 7, 8. Beide Methoden stehen in der folgenden Klasse. Erklärung: Beim ungültigen Wert bleibt der alte Betrag 150.0 erhalten. Statt `this.bezahlt == false` ist auch die Kurzform `!this.bezahlt` möglich (das Ausrufezeichen bedeutet „nicht“).",
"eh": [
{
"p": 4,
"x": "vollständig und fachlich richtig (siehe Lösung)"
}
],
"space": 70,
"auto": true,
"lcode": "public class Rechnung {\n    private int rechnungsnummer;\n    private String empfaenger;\n    private double rechnungsbetrag;\n    private boolean bezahlt;\n\n    public Rechnung(int nummer, String name, double betrag) {\n        this.rechnungsnummer = nummer;\n        this.empfaenger = name;\n        this.rechnungsbetrag = betrag;\n        this.bezahlt = false;\n    }\n\n    public double getRechnungsbetrag() {\n        return this.rechnungsbetrag;\n    }\n\n    // Aufgabe 7: Setter mit Prüfung\n    public void setRechnungsbetrag(double neuerBetrag) {\n        if (neuerBetrag < 0) {\n            System.out.println(\"Ungültiger Betrag\");\n        } else {\n            this.rechnungsbetrag = neuerBetrag;\n        }\n    }\n\n    public void bezahlen() {\n        this.bezahlt = true;\n    }\n\n    // Aufgabe 8\n    public void pruefeZahlung() {\n        if (this.bezahlt == false) {\n            System.out.println(\"Zahlungserinnerung an \" + this.empfaenger);\n        } else {\n            System.out.println(\"Rechnung ist bezahlt.\");\n        }\n    }\n}\npublic class Test {\n    public static void main(String[] args) {\n        Rechnung r1 = new Rechnung(1001, \"Bäckerei Sonnenschein\", 150.0);\n        r1.setRechnungsbetrag(-50.0);\n        System.out.println(r1.getRechnungsbetrag());\n        r1.setRechnungsbetrag(80.0);\n        System.out.println(r1.getRechnungsbetrag());\n        r1.pruefeZahlung();\n        r1.bezahlen();\n        r1.pruefeZahlung();\n    }\n}"
}
],
"ziel": "Die Lernenden formulieren Bedingungen mit Vergleichsoperatoren, programmieren ein- und zweiseitige Auswahlen und vergleichen Texte mit equals.",
"kopien": "Blatt M10 für alle.",
"vorbereitung": "keine besondere.",
"stolpersteine": "Semikolon direkt hinter der Bedingung. Bedingung hinter else. Verwechslung von > und >=."
};
