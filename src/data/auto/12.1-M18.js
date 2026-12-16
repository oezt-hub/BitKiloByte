window.CONTENT = window.CONTENT || {};
window.CONTENT["12.1-M18"] = {
"auto": true,
"situation": "Die Vererbung spart der wheresoft GmbH viel Code. Zwei Wünsche bleiben offen. Erstens: Bei einem Firmenkunden soll anzeigen() auch das Zahlungsziel zeigen. Zweitens: Firmenkunden bekommen 5 Prozent Rabatt, Privatkunden 2 Prozent. Jede Kundenart soll ihren Rabatt selbst berechnen. Und es fällt auf: Einen Kunden, der weder Firmen- noch Privatkunde ist, gibt es gar nicht.",
"ziel": "Am Ende der Stunde können Sie geerbte Methoden überschreiben, abstrakte Klassen und Methoden verwenden und Objekte verschiedener Unterklassen in einer Liste gemeinsam verarbeiten.",
"einstieg": [
{
"id": "a",
"type": "field",
"lbl": "a",
"q": "Mit welchem Schlüsselwort erbt eine Klasse von einer anderen?",
"accept": [
"extends"
]
},
{
"id": "b",
"type": "open",
"lbl": "b",
"q": "Was bewirkt die Zeile `super(nummer, kundenname, wohnort);`?"
},
{
"id": "c",
"type": "open",
"lbl": "c",
"q": "Nennen Sie eine geerbte und eine eigene Methode der Klasse Firmenkunde."
}
],
"info": [
{
"title": "Eine geerbte Methode überschreiben",
"blocks": [
{
"t": "p",
"x": "Die Unterklasse kann eine geerbte Methode durch eine eigene Fassung ersetzen. Dazu schreibt sie eine Methode mit demselben Namen, denselben Parametern und demselben Rückgabetyp."
},
{
"t": "code",
"code": "public class Firmenkunde extends Kunde {\n    private int zahlungszielTage;\n\n    public Firmenkunde(int nummer, String kundenname, String wohnort, int zahlungsziel) {\n        super(nummer, kundenname, wohnort);\n        this.zahlungszielTage = zahlungsziel;\n    }\n\n    @Override\n    public void anzeigen() {\n        super.anzeigen();                            // zuerst die Fassung der Oberklasse ausführen\n        System.out.println(\"Zahlungsziel: \" + this.zahlungszielTage + \" Tage\");\n    }\n}"
},
{
"t": "code",
"code": "Firmenkunde f1 = new Firmenkunde(101, \"Bäckerei Sonnenschein\", \"Köln\", 30);\nf1.anzeigen();",
"out": "Kunde 101: Bäckerei Sonnenschein aus Köln\nZahlungsziel: 30 Tage"
},
{
"t": "ul",
"items": [
"`@Override` ist ein Hinweis für Java: Diese Methode soll eine geerbte Methode überschreiben. Java prüft dann, ob es die Methode in der Oberklasse wirklich gibt. Tippfehler im Namen fallen sofort auf.",
"`super.anzeigen()` ruft die Fassung der Oberklasse auf. So muss deren Code nicht kopiert werden."
]
},
{
"t": "box",
"kind": "merke",
"x": "Java führt immer die Methode der Klasse aus, zu der das Objekt gehört. Hat die Unterklasse die Methode überschrieben, gilt ihre Fassung. Sonst gilt die geerbte Fassung."
}
]
},
{
"title": "Abstrakte Klassen und abstrakte Methoden",
"blocks": [
{
"t": "p",
"x": "Bei der wheresoft GmbH ist jeder Kunde entweder Firmenkunde oder Privatkunde. Objekte der Klasse Kunde selbst soll es nicht geben. Außerdem soll jede Kundenart ihren Rabatt selbst berechnen."
},
{
"t": "pic",
"src": "img/doc/12.1-M18-2.png",
"alt": "Abbildung 2 zu 12.1-M18",
"key": "P2"
},
{
"t": "code",
"code": "public abstract class Kunde {                        // abstract: keine Objekte dieser Klasse\n    private int kundennummer;\n    private String name;\n    private String ort;\n\n    public Kunde(int nummer, String kundenname, String wohnort) {\n        this.kundennummer = nummer;\n        this.name = kundenname;\n        this.ort = wohnort;\n    }\n\n    public String getName() {\n        return this.name;\n    }\n\n    public void anzeigen() {\n        System.out.println(\"Kunde \" + this.kundennummer + \": \" + this.name + \" aus \" + this.ort);\n    }\n\n    // abstrakte Methode: nur der Methodenkopf, kein Rumpf\n    public abstract double berechneRabatt(double betrag);\n}"
},
{
"t": "code",
"code": "public class Firmenkunde extends Kunde {\n    private int zahlungszielTage;\n\n    public Firmenkunde(int nummer, String kundenname, String wohnort, int zahlungsziel) {\n        super(nummer, kundenname, wohnort);\n        this.zahlungszielTage = zahlungsziel;\n    }\n\n    @Override\n    public double berechneRabatt(double betrag) {\n        return betrag * 0.05;                        // Firmenkunden: 5 Prozent\n    }\n}"
},
{
"t": "code",
"code": "public class Privatkunde extends Kunde {\n    private boolean newsletter;\n\n    public Privatkunde(int nummer, String kundenname, String wohnort, boolean mitNewsletter) {\n        super(nummer, kundenname, wohnort);\n        this.newsletter = mitNewsletter;\n    }\n\n    @Override\n    public double berechneRabatt(double betrag) {\n        return betrag * 0.02;                        // Privatkunden: 2 Prozent\n    }\n}"
},
{
"t": "ul",
"items": [
"Von einer **abstrakten Klasse** können keine Objekte erzeugt werden. `new Kunde(…)` ist jetzt ein Fehler. Die Klasse dient nur als Oberklasse.",
"Eine **abstrakte Methode** hat keinen Rumpf. Sie endet mit einem Semikolon. Sie legt fest: Jede Unterklasse muss diese Methode programmieren.",
"Im Klassendiagramm werden abstrakte Klassen und abstrakte Methoden kursiv geschrieben. Zusätzlich steht über dem Klassennamen das Wort abstract in doppelten spitzen Klammern."
]
}
]
},
{
"title": "Verschiedene Kunden in einer Liste",
"blocks": [
{
"t": "code",
"code": "import java.util.ArrayList;\n\npublic class Kundenprogramm {\n    public static void main(String[] args) {\n        ArrayList<Kunde> kunden = new ArrayList<Kunde>();\n        kunden.add(new Firmenkunde(101, \"Bäckerei Sonnenschein\", \"Köln\", 30));\n        kunden.add(new Privatkunde(201, \"Kim Schneider\", \"Bonn\", true));\n\n        for (Kunde k : kunden) {\n            k.anzeigen();\n            System.out.println(\"Rabatt bei 1000 Euro: \" + k.berechneRabatt(1000.0) + \" Euro\");\n        }\n    }\n}",
"out": "Kunde 101: Bäckerei Sonnenschein aus Köln\nRabatt bei 1000 Euro: 50.0 Euro\nKunde 201: Kim Schneider aus Bonn\nRabatt bei 1000 Euro: 20.0 Euro"
},
{
"t": "p",
"x": "Die Liste hat den Typ der Oberklasse. Sie nimmt Firmenkunden und Privatkunden auf, denn beide sind Kunden. In der Schleife bekommt jedes Objekt dieselbe Botschaft berechneRabatt. Jedes Objekt antwortet auf seine eigene Art."
}
]
}
],
"aufgaben": [
{
"id": "A1",
"nr": "1",
"tier": "basis",
"title": "Welche Fassung wird ausgeführt?",
"x": "Die Klasse Firmenkunde überschreibt anzeigen() wie in Abschnitt 1. Die Klasse Privatkunde überschreibt anzeigen() nicht. Die Klasse Kunde ist hier noch nicht abstrakt.",
"items": [
{
"id": "a",
"type": "field",
"lbl": "a",
"q": "Wie viele Zeilen gibt `f1.anzeigen()` für einen Firmenkunden aus?",
"sol": "2 Zeilen",
"accept": [
"2 Zeilen"
]
},
{
"id": "b",
"type": "field",
"lbl": "b",
"q": "Wie viele Zeilen gibt `p1.anzeigen()` für einen Privatkunden aus?",
"sol": "1 Zeile",
"accept": [
"1 Zeile"
]
},
{
"id": "c",
"type": "open",
"lbl": "c",
"q": "Begründen Sie den Unterschied.",
"sol": "Die Klasse Firmenkunde hat anzeigen() überschrieben. Ihre Fassung ruft erst die Fassung der Oberklasse auf (eine Zeile) und gibt dann das Zahlungsziel aus (zweite Zeile). Die Klasse Privatkunde hat die Methode nicht überschrieben. Für sie gilt die geerbte Fassung mit einer Zeile."
}
],
"solution": [
{
"t": "p",
"x": "a) 2 Zeilen b) 1 Zeile c) Die Klasse Firmenkunde hat anzeigen() überschrieben. Ihre Fassung ruft erst die Fassung der Oberklasse auf (eine Zeile) und gibt dann das Zahlungsziel aus (zweite Zeile). Die Klasse Privatkunde hat die Methode nicht überschrieben. Für sie gilt die geerbte Fassung mit einer Zeile."
}
]
},
{
"id": "A2",
"nr": "2",
"tier": "basis",
"title": "Richtig oder falsch?",
"x": "Kreuzen Sie die richtigen Aussagen an.",
"items": [
{
"id": "s1",
"type": "show",
"blocks": [
{
"t": "p",
"x": "☐ Von einer abstrakten Klasse kann man mit new ein Objekt erzeugen."
}
]
},
{
"id": "s2",
"type": "show",
"blocks": [
{
"t": "p",
"x": "☐ Eine abstrakte Methode hat keinen Methodenrumpf."
}
]
},
{
"id": "s3",
"type": "show",
"blocks": [
{
"t": "p",
"x": "☐ Eine Unterklasse muss die abstrakten Methoden ihrer Oberklasse programmieren."
}
]
},
{
"id": "s4",
"type": "show",
"blocks": [
{
"t": "p",
"x": "☐ Eine abstrakte Klasse darf keine normalen Methoden enthalten."
}
]
},
{
"id": "s5",
"type": "show",
"blocks": [
{
"t": "p",
"x": "☐ Mit super.anzeigen() ruft die Unterklasse die Fassung der Oberklasse auf."
}
]
},
{
"id": "notiz",
"type": "open",
"q": "Ihre Lösung:"
}
],
"solution": [
{
"t": "p",
"x": "Richtig sind die zweite, die dritte und die fünfte Aussage. Zur ersten Aussage: Von einer abstrakten Klasse gibt es keine Objekte. Zur vierten Aussage: Eine abstrakte Klasse darf normale Methoden enthalten, zum Beispiel anzeigen() in der Klasse Kunde."
}
]
},
{
"id": "A3",
"nr": "3",
"tier": "basis",
"title": "Lückencode",
"x": "Eine dritte Kundenart: Behörden bekommen 3 Prozent Rabatt. Ergänzen Sie die vier Lücken.",
"items": [
{
"id": "s1",
"type": "gaps",
"code": "public class Behoerde ⟦⟧ Kunde {\n\n    public Behoerde(int nummer, String kundenname, String wohnort) {\n        ⟦⟧(nummer, kundenname, wohnort);\n    }\n\n    @⟦⟧\n    public double berechneRabatt(double betrag) {\n        return betrag * ⟦⟧;\n    }\n}",
"gaps": [
[
"extends"
],
[
"super"
],
[
"Override"
],
[
"0.03"
]
]
}
],
"solution": [
{
"t": "p",
"x": "Die Lücken der Reihe nach: extends, super, Override, 0.03."
}
]
},
{
"id": "A4",
"nr": "4",
"tier": "standard",
"title": "Die Anzeige des Privatkunden",
"x": "Überschreiben Sie in der Klasse Privatkunde die Methode anzeigen(). Sie gibt zuerst die Zeile der Oberklasse aus und danach die Zeile „Newsletter: true“ oder „Newsletter: false“.",
"items": [
{
"id": "f1",
"type": "code",
"q": ""
}
],
"solution": [
{
"t": "code",
"code": "@Override\npublic void anzeigen() {\n    super.anzeigen();\n    System.out.println(\"Newsletter: \" + this.newsletter);\n}\nPrivatkunde p1 = new Privatkunde(201, \"Kim Schneider\", \"Bonn\", true);\np1.anzeigen();",
"out": "Kunde 201: Kim Schneider aus Bonn\nNewsletter: true"
}
]
},
{
"id": "A5",
"nr": "5",
"tier": "standard",
"title": "Fehlersuche",
"x": "Die Klasse Kunde ist abstrakt wie in Abschnitt 2. Beschreiben Sie in jedem Programmstück den Fehler.",
"items": [
{
"id": "s1",
"type": "show",
"blocks": [
{
"t": "code",
"code": "A   Kunde k1 = new Kunde(301, \"Stadtwerke Rheinaue\", \"Köln\");\n\nB   public class Behoerde extends Kunde {\n        public Behoerde(int nummer, String kundenname, String wohnort) {\n            super(nummer, kundenname, wohnort);\n        }\n    }\n\nC   public abstract double berechneRabatt(double betrag) {\n        return 0.0;\n    }"
}
]
},
{
"id": "s2",
"type": "show",
"blocks": [
{
"t": "p",
"x": "A:"
}
]
},
{
"id": "f3",
"type": "open",
"q": ""
},
{
"id": "s4",
"type": "show",
"blocks": [
{
"t": "p",
"x": "B:"
}
]
},
{
"id": "f5",
"type": "open",
"q": ""
},
{
"id": "s6",
"type": "show",
"blocks": [
{
"t": "p",
"x": "C:"
}
]
},
{
"id": "f7",
"type": "open",
"q": ""
}
],
"solution": [
{
"t": "ul",
"items": [
"A: Die Klasse Kunde ist abstrakt. Mit new kann kein Objekt dieser Klasse erzeugt werden. Möglich ist nur `new Firmenkunde(…)` oder `new Privatkunde(…)`.",
"B: Die Klasse Behoerde erbt die abstrakte Methode berechneRabatt, programmiert sie aber nicht. Java verlangt, dass jede (nicht abstrakte) Unterklasse alle abstrakten Methoden der Oberklasse programmiert. Die Methode muss ergänzt werden.",
"C: Eine abstrakte Methode hat keinen Rumpf. Entweder lautet die Zeile `public abstract double berechneRabatt(double betrag);` oder das Wort abstract wird gestrichen."
]
}
]
},
{
"id": "A6",
"nr": "6",
"tier": "standard",
"title": "Die Kundenliste in BlueJ",
"x": "Tippen Sie die Klassen aus Abschnitt 2 und 3 ein (neues Projekt wheresoft5) und starten Sie das Programm. Ergänzen Sie die Klasse Behoerde aus Aufgabe 3 und fügen Sie der Liste die Behörde 301 „Stadtwerke Rheinaue“ aus Köln hinzu. Notieren Sie die beiden zusätzlichen Ausgabezeilen.",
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
"x": "Die Klasse Behoerde und das erweiterte Kundenprogramm. Die Zeilen mit dem Kommentar „Aufgabe 7“ gehören zur Experten-Aufgabe."
},
{
"t": "code",
"code": "public class Behoerde extends Kunde {\n\n    public Behoerde(int nummer, String kundenname, String wohnort) {\n        super(nummer, kundenname, wohnort);\n    }\n\n    @Override\n    public double berechneRabatt(double betrag) {\n        return betrag * 0.03;                        // Behörden: 3 Prozent\n    }\n}\nimport java.util.ArrayList;\n\npublic class Kundenprogramm {\n    public static void main(String[] args) {\n        ArrayList<Kunde> kunden = new ArrayList<Kunde>();\n        kunden.add(new Firmenkunde(101, \"Bäckerei Sonnenschein\", \"Köln\", 30));\n        kunden.add(new Privatkunde(201, \"Kim Schneider\", \"Bonn\", true));\n        kunden.add(new Behoerde(301, \"Stadtwerke Rheinaue\", \"Köln\"));\n\n        double summe = 0.0;                                          // Aufgabe 7\n        for (Kunde k : kunden) {\n            k.anzeigen();\n            System.out.println(\"Rabatt bei 1000 Euro: \" + k.berechneRabatt(1000.0) + \" Euro\");\n            summe = summe + k.berechneRabatt(1000.0);                // Aufgabe 7\n        }\n        System.out.println(\"Summe aller Rabatte: \" + summe + \" Euro\");   // Aufgabe 7\n    }\n}",
"out": "Kunde 101: Bäckerei Sonnenschein aus Köln\nRabatt bei 1000 Euro: 50.0 Euro\nKunde 201: Kim Schneider aus Bonn\nRabatt bei 1000 Euro: 20.0 Euro\nKunde 301: Stadtwerke Rheinaue aus Köln\nRabatt bei 1000 Euro: 30.0 Euro\nSumme aller Rabatte: 100.0 Euro"
},
{
"t": "p",
"x": "Die beiden zusätzlichen Zeilen für Aufgabe 6 sind die fünfte und die sechste Ausgabezeile."
}
]
},
{
"id": "A7",
"nr": "7",
"tier": "experte",
"title": "Die Summe aller Rabatte",
"x": "Erweitern Sie das Kundenprogramm: Jeder Kunde der Liste kauft für 1000 Euro ein. Berechnen Sie in der Schleife die Summe aller Rabatte und geben Sie sie am Ende aus.",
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
"x": "Summe für die drei Kunden aus Aufgabe 6:                       Euro"
}
]
}
],
"solution": [
{
"t": "p",
"x": "Siehe die drei markierten Zeilen im Kundenprogramm oben. Summe für die drei Kunden: 100.0 Euro (50.0 plus 20.0 plus 30.0)."
}
]
},
{
"id": "A8",
"nr": "8",
"tier": "experte",
"title": "Begründen",
"x": "Erklären Sie mit eigenen Worten, welchen Vorteil die abstrakte Methode berechneRabatt hat, wenn später eine vierte Kundenart dazukommt.",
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
"x": "Die abstrakte Methode ist eine Verpflichtung: Jede neue Kundenart muss berechneRabatt programmieren, sonst lässt sich die Klasse nicht übersetzen. Niemand kann den Rabatt vergessen. Das Kundenprogramm muss nicht geändert werden: Die Schleife schickt jedem Kunden dieselbe Botschaft, und die neue Kundenart antwortet auf ihre eigene Art. Eine lange Mehrfachauswahl mit einem Zweig für jede Kundenart ist nicht nötig."
}
]
}
],
"reflexion": {
"q": "Überschreiben und Überladen klingen ähnlich. Überladen kennen Sie von Blatt M05 (zwei Konstruktoren). Formulieren Sie den Unterschied in je einem Satz.",
"a": "Überschreiben: Eine Unterklasse ersetzt eine geerbte Methode durch eine eigene Fassung mit demselben Namen und denselben Parametern. Überladen: In derselben Klasse gibt es mehrere Methoden oder Konstruktoren mit demselben Namen, aber mit unterschiedlichen Parametern."
},
"bezug": "Bildungsplan 12.1 (Überschreiben von Methoden, abstrakte Klassen)",
"bild": {
"id": "IMG-12.1-M18-01",
"alt": "Zwei unterschiedliche Rechenmaschinen (eine mit Firmengebäude-, eine mit Wohnhaus-Symbol) haben denselben großen Knopf, zeigen aber unterschiedlich große Prozent-Geschenke.",
"prompt": "Flache Vektor-Illustration im freundlichen Lehrbuchstil, Pastellfarben (Gelb #FFF1A8, Hellblau #CFE3FF, Mintgrün #D3F2D9, Rosa #FFD6E2) mit Akzenten in Dunkelblau #2B3A8F, klare dunkle Konturen, leicht verspielt, heller Hintergrund (#FBFAF6). Ort: das helle Büro der wheresoft GmbH, eines kleinen Softwarehauses. Personen jugendlich bis jung erwachsen, divers, freundlich. Motiv: Zwei unterschiedliche Rechenmaschinen (eine mit Firmengebäude-, eine mit Wohnhaus-Symbol) haben denselben großen Knopf, zeigen aber unterschiedlich große Prozent-Geschenke. Über ihnen schwebt eine nur gestrichelt gezeichnete, durchsichtige Vorlage-Maschine (abstrakte Klasse). Kein Text, keine Buchstaben, keine Ziffern, keine Logos im Bild.",
"format": "16:9, mindestens 1600 × 900 Pixel"
},
"einstiegLsg": [
{
"t": "p",
"x": "**a)** extends b) Sie ruft den Konstruktor der Oberklasse auf. Er belegt die geerbten Attribute kundennummer, name und ort. c) Geerbt zum Beispiel anzeigen(), getName() oder getOrt(). Eigene Methode: getZahlungszielTage()."
}
]
};
