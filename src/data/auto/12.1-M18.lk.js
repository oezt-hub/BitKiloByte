window.LEHRKRAFT = window.LEHRKRAFT || {};
window.LEHRKRAFT["12.1-M18"] = {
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
"m": 35,
"so": "Plenum",
"x": "Abschnitt 1 am Beamer: anzeigen() an einem Firmenkunden und an einem Privatkunden aufrufen und die Ausgaben vergleichen. Abschnitt 2: In BlueJ zeigen, dass new Kunde(…) nach dem Einfügen von abstract im Rechtsklick-Menü fehlt. Abschnitt 3: Die Schleife über die gemischte Liste starten."
},
{
"l": "Arbeitsphase",
"m": 30,
"so": "Einzelarbeit / Partnerarbeit",
"x": "Aufgaben 1 bis 3 auf Papier, Aufgaben 4 und 6 am Rechner, Aufgabe 5 auf Papier."
},
{
"l": "Sicherung und Reflexion",
"m": 15,
"so": "Plenum",
"x": "Aufgabe 5 gemeinsam. Überschreiben und Überladen abgrenzen."
}
],
"qa": [],
"pool": [
{
"id": "12.1-M18-A1",
"afb": "I",
"p": 3,
"type": "open",
"q": "**Welche Fassung wird ausgeführt?**. Die Klasse Firmenkunde überschreibt anzeigen() wie in Abschnitt 1. Die Klasse Privatkunde überschreibt anzeigen() nicht. Die Klasse Kunde ist hier noch nicht abstrakt.\na) Wie viele Zeilen gibt `f1.anzeigen()` für einen Firmenkunden aus?\nb) Wie viele Zeilen gibt `p1.anzeigen()` für einen Privatkunden aus?\nc) Begründen Sie den Unterschied.",
"loesung": "a) 2 Zeilen b) 1 Zeile c) Die Klasse Firmenkunde hat anzeigen() überschrieben. Ihre Fassung ruft erst die Fassung der Oberklasse auf (eine Zeile) und gibt dann das Zahlungsziel aus (zweite Zeile). Die Klasse Privatkunde hat die Methode nicht überschrieben. Für sie gilt die geerbte Fassung mit einer Zeile.",
"eh": [
{
"p": 1,
"x": "a) 2 Zeilen"
},
{
"p": 1,
"x": "b) 1 Zeile"
},
{
"p": 1,
"x": "c) Die Klasse Firmenkunde hat anzeigen() überschrieben. Ihre Fassung ruft erst die Fassung der Oberklasse auf (eine Zeile) und gibt dann das Zahlungsziel aus (zweite Zeile). Die Klasse Privatkunde hat die Methode nicht überschrieben. Für sie gilt die geerbte Fassung mit einer Zeile."
}
],
"space": 130,
"auto": true
},
{
"id": "12.1-M18-A2",
"afb": "I",
"p": 1,
"type": "open",
"q": "**Richtig oder falsch?**. Kreuzen Sie die richtigen Aussagen an. ☐ Von einer abstrakten Klasse kann man mit new ein Objekt erzeugen. ☐ Eine abstrakte Methode hat keinen Methodenrumpf. ☐ Eine Unterklasse muss die abstrakten Methoden ihrer Oberklasse programmieren. ☐ Eine abstrakte Klasse darf keine normalen Methoden enthalten. ☐ Mit super.anzeigen() ruft die Unterklasse die Fassung der Oberklasse auf.\nIhre Lösung:",
"loesung": "Richtig sind die zweite, die dritte und die fünfte Aussage. Zur ersten Aussage: Von einer abstrakten Klasse gibt es keine Objekte. Zur vierten Aussage: Eine abstrakte Klasse darf normale Methoden enthalten, zum Beispiel anzeigen() in der Klasse Kunde.",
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
"id": "12.1-M18-A3",
"afb": "I",
"p": 2,
"type": "open",
"q": "**Lückencode**. Eine dritte Kundenart: Behörden bekommen 3 Prozent Rabatt. Ergänzen Sie die vier Lücken.",
"loesung": "Die Lücken der Reihe nach: extends, super, Override, 0.03.",
"eh": [
{
"p": 2,
"x": "vollständig und fachlich richtig (siehe Lösung)"
}
],
"space": 70,
"auto": true,
"code": "public class Behoerde _____ Kunde {\n\n    public Behoerde(int nummer, String kundenname, String wohnort) {\n        _____(nummer, kundenname, wohnort);\n    }\n\n    @_____\n    public double berechneRabatt(double betrag) {\n        return betrag * _____;\n    }\n}",
"lines": false
},
{
"id": "12.1-M18-A4",
"afb": "II",
"p": 4,
"type": "open",
"q": "**Die Anzeige des Privatkunden**. Überschreiben Sie in der Klasse Privatkunde die Methode anzeigen(). Sie gibt zuerst die Zeile der Oberklasse aus und danach die Zeile „Newsletter: true“ oder „Newsletter: false“.",
"loesung": "Siehe Lösung im Blatt.",
"eh": [
{
"p": 4,
"x": "vollständig und fachlich richtig (siehe Lösung)"
}
],
"space": 70,
"auto": true,
"lcode": "@Override\npublic void anzeigen() {\n    super.anzeigen();\n    System.out.println(\"Newsletter: \" + this.newsletter);\n}\nPrivatkunde p1 = new Privatkunde(201, \"Kim Schneider\", \"Bonn\", true);\np1.anzeigen();"
},
{
"id": "12.1-M18-A5",
"afb": "II",
"p": 3,
"type": "open",
"q": "**Fehlersuche**. Die Klasse Kunde ist abstrakt wie in Abschnitt 2. Beschreiben Sie in jedem Programmstück den Fehler. A: B: C:",
"loesung": "Siehe Lösung im Blatt.",
"eh": [
{
"p": 1,
"x": "vollständig und fachlich richtig (siehe Lösung)"
},
{
"p": 1,
"x": "vollständig und fachlich richtig (siehe Lösung)"
},
{
"p": 1,
"x": "vollständig und fachlich richtig (siehe Lösung)"
}
],
"space": 130,
"auto": true,
"code": "A   Kunde k1 = new Kunde(301, \"Stadtwerke Rheinaue\", \"Köln\");\n\nB   public class Behoerde extends Kunde {\n        public Behoerde(int nummer, String kundenname, String wohnort) {\n            super(nummer, kundenname, wohnort);\n        }\n    }\n\nC   public abstract double berechneRabatt(double betrag) {\n        return 0.0;\n    }",
"lines": false
},
{
"id": "12.1-M18-A6",
"afb": "II",
"p": 4,
"type": "open",
"q": "**Die Kundenliste in BlueJ**. Tippen Sie die Klassen aus Abschnitt 2 und 3 ein (neues Projekt wheresoft5) und starten Sie das Programm. Ergänzen Sie die Klasse Behoerde aus Aufgabe 3 und fügen Sie der Liste die Behörde 301 „Stadtwerke Rheinaue“ aus Köln hinzu. Notieren Sie die beiden zusätzlichen Ausgabezeilen.",
"loesung": "Die Klasse Behoerde und das erweiterte Kundenprogramm. Die Zeilen mit dem Kommentar „Aufgabe 7“ gehören zur Experten-Aufgabe. Die beiden zusätzlichen Zeilen für Aufgabe 6 sind die fünfte und die sechste Ausgabezeile.",
"eh": [
{
"p": 4,
"x": "vollständig und fachlich richtig (siehe Lösung)"
}
],
"space": 70,
"auto": true,
"lcode": "public class Behoerde extends Kunde {\n\n    public Behoerde(int nummer, String kundenname, String wohnort) {\n        super(nummer, kundenname, wohnort);\n    }\n\n    @Override\n    public double berechneRabatt(double betrag) {\n        return betrag * 0.03;                        // Behörden: 3 Prozent\n    }\n}\nimport java.util.ArrayList;\n\npublic class Kundenprogramm {\n    public static void main(String[] args) {\n        ArrayList<Kunde> kunden = new ArrayList<Kunde>();\n        kunden.add(new Firmenkunde(101, \"Bäckerei Sonnenschein\", \"Köln\", 30));\n        kunden.add(new Privatkunde(201, \"Kim Schneider\", \"Bonn\", true));\n        kunden.add(new Behoerde(301, \"Stadtwerke Rheinaue\", \"Köln\"));\n\n        double summe = 0.0;                                          // Aufgabe 7\n        for (Kunde k : kunden) {\n            k.anzeigen();\n            System.out.println(\"Rabatt bei 1000 Euro: \" + k.berechneRabatt(1000.0) + \" Euro\");\n            summe = summe + k.berechneRabatt(1000.0);                // Aufgabe 7\n        }\n        System.out.println(\"Summe aller Rabatte: \" + summe + \" Euro\");   // Aufgabe 7\n    }\n}"
},
{
"id": "12.1-M18-A7",
"afb": "III",
"p": 1,
"type": "open",
"q": "**Die Summe aller Rabatte**. Erweitern Sie das Kundenprogramm: Jeder Kunde der Liste kauft für 1000 Euro ein. Berechnen Sie in der Schleife die Summe aller Rabatte und geben Sie sie am Ende aus. Summe für die drei Kunden aus Aufgabe 6:                       Euro",
"loesung": "Siehe die drei markierten Zeilen im Kundenprogramm oben. Summe für die drei Kunden: 100.0 Euro (50.0 plus 20.0 plus 30.0).",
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
"id": "12.1-M18-A8",
"afb": "III",
"p": 1,
"type": "open",
"q": "**Begründen**. Erklären Sie mit eigenen Worten, welchen Vorteil die abstrakte Methode berechneRabatt hat, wenn später eine vierte Kundenart dazukommt.",
"loesung": "Die abstrakte Methode ist eine Verpflichtung: Jede neue Kundenart muss berechneRabatt programmieren, sonst lässt sich die Klasse nicht übersetzen. Niemand kann den Rabatt vergessen. Das Kundenprogramm muss nicht geändert werden: Die Schleife schickt jedem Kunden dieselbe Botschaft, und die neue Kundenart antwortet auf ihre eigene Art. Eine lange Mehrfachauswahl mit einem Zweig für jede Kundenart ist nicht nötig.",
"eh": [
{
"p": 1,
"x": "vollständig und fachlich richtig (siehe Lösung)"
}
],
"space": 70,
"auto": true
}
],
"ziel": "Die Lernenden überschreiben geerbte Methoden, erklären abstrakte Klassen und Methoden und verarbeiten Objekte verschiedener Unterklassen in einer gemeinsamen Liste.",
"kopien": "Blatt M18 für alle.",
"vorbereitung": "Projekt wheresoft5 mit den Klassen aus Abschnitt 2 und 3 in Moodle bereitstellen.",
"stolpersteine": "Die überschreibende Methode hat andere Parameter (dann ist es Überladen, @Override meldet den Fehler). Eine abstrakte Methode bekommt einen Rumpf. Der Begriff „abstrakt“: mit „nur ein Oberbegriff, von dem es keine eigenen Exemplare gibt“ übersetzen.",
"hinweise": [
"**Hinweis zum Bildungsplan:** Überschreiben und abstrakte Klassen sind Inhalte des Bildungsplans 12.1. Fällt das Blatt weg, mindestens Abschnitt 1 (Überschreiben mit super.anzeigen()) an Blatt M17 anhängen (20 Minuten)."
]
};
