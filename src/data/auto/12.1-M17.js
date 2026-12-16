window.CONTENT = window.CONTENT || {};
window.CONTENT["12.1-M17"] = {
"auto": true,
"situation": "Die wheresoft GmbH hat zwei Arten von Kunden. Firmenkunden bekommen ein Zahlungsziel in Tagen. Privatkunden können den Newsletter abonnieren. Kundennummer, Name und Ort haben beide. Ein Kollege hat zwei getrennte Klassen programmiert und dabei die Hälfte des Codes kopiert. Als sich die Anzeige ändern sollte, musste er alles an zwei Stellen ändern – und hat eine vergessen.",
"ziel": "Am Ende der Stunde können Sie gemeinsame Attribute und Methoden in einer Oberklasse zusammenfassen, Unterklassen mit extends bilden und die Vererbung im Klassendiagramm darstellen.",
"einstieg": [
{
"id": "a",
"type": "open",
"lbl": "a",
"q": "Wie wird eine 1..*-Assoziation in Java umgesetzt?"
},
{
"id": "b",
"type": "open",
"lbl": "b",
"q": "Was macht der Konstruktor einer Klasse?"
},
{
"id": "c",
"type": "field",
"lbl": "c",
"q": "Warum kann eine andere Klasse nicht direkt auf `private String name;` zugreifen? Wie kommt sie trotzdem an den Wert?",
"accept": [
"private bedeutet"
]
}
],
"info": [
{
"title": "Das Problem: doppelter Code",
"blocks": [
{
"t": "p",
"x": "Zwei Klassen Firmenkunde und Privatkunde hätten jeweils die Attribute kundennummer, name und ort und jeweils die Methoden getName(), getOrt() und anzeigen(). Derselbe Code stünde doppelt da. Doppelte Daten und doppelter Code heißen **Redundanz**. Redundanz macht Arbeit und führt zu Fehlern."
}
]
},
{
"title": "Die Lösung: Ober- und Unterklassen",
"blocks": [
{
"t": "pic",
"src": "img/doc/12.1-M17-2.png",
"alt": "Abbildung 2 zu 12.1-M17",
"key": "P2"
},
{
"t": "ul",
"items": [
"Alles Gemeinsame steht einmal in der **Oberklasse** Kunde. Diesen Schritt nennt man **Generalisierung** (Verallgemeinerung).",
"Die **Unterklassen** Firmenkunde und Privatkunde übernehmen alles von der Oberklasse und ergänzen nur das Besondere. Das nennt man **Spezialisierung**.",
"Im Klassendiagramm zeigt ein Pfeil mit einem hohlen Dreieck von der Unterklasse zur Oberklasse.",
"Die Unterklasse **erbt** alle Attribute und Methoden der Oberklasse."
]
},
{
"t": "box",
"kind": "merke",
"x": "Der „ist ein“-Test: Vererbung passt, wenn der Satz „Ein Firmenkunde ist ein Kunde“ sinnvoll ist. „Eine Rechnung ist ein Kunde“ ist Unsinn: Eine Rechnung hat einen Kunden. Das ist eine Assoziation."
}
]
},
{
"title": "Vererbung in Java",
"blocks": [
{
"t": "code",
"code": "public class Kunde {\n    private int kundennummer;\n    private String name;\n    private String ort;\n\n    public Kunde(int nummer, String kundenname, String wohnort) {\n        this.kundennummer = nummer;\n        this.name = kundenname;\n        this.ort = wohnort;\n    }\n\n    public String getName() {\n        return this.name;\n    }\n\n    public String getOrt() {\n        return this.ort;\n    }\n\n    public void anzeigen() {\n        System.out.println(\"Kunde \" + this.kundennummer + \": \" + this.name + \" aus \" + this.ort);\n    }\n}"
},
{
"t": "code",
"code": "public class Firmenkunde extends Kunde {             // extends: Firmenkunde erbt von Kunde\n    private int zahlungszielTage;                    // nur das Besondere\n\n    public Firmenkunde(int nummer, String kundenname, String wohnort, int zahlungsziel) {\n        super(nummer, kundenname, wohnort);          // Konstruktor der Oberklasse aufrufen\n        this.zahlungszielTage = zahlungsziel;\n    }\n\n    public int getZahlungszielTage() {\n        return this.zahlungszielTage;\n    }\n}"
},
{
"t": "code",
"code": "public class Privatkunde extends Kunde {\n    private boolean newsletter;\n\n    public Privatkunde(int nummer, String kundenname, String wohnort, boolean mitNewsletter) {\n        super(nummer, kundenname, wohnort);\n        this.newsletter = mitNewsletter;\n    }\n\n    public boolean getNewsletter() {\n        return this.newsletter;\n    }\n}"
},
{
"t": "code",
"code": "public class Kundenprogramm {\n    public static void main(String[] args) {\n        Firmenkunde f1 = new Firmenkunde(101, \"Bäckerei Sonnenschein\", \"Köln\", 30);\n        Privatkunde p1 = new Privatkunde(201, \"Kim Schneider\", \"Bonn\", true);\n\n        f1.anzeigen();                                                 // geerbte Methode\n        System.out.println(\"Zahlungsziel: \" + f1.getZahlungszielTage() + \" Tage\");   // eigene Methode\n        p1.anzeigen();                                                 // geerbte Methode\n        System.out.println(\"Newsletter: \" + p1.getNewsletter());      // eigene Methode\n    }\n}",
"out": "Kunde 101: Bäckerei Sonnenschein aus Köln\nZahlungsziel: 30 Tage\nKunde 201: Kim Schneider aus Bonn\nNewsletter: true"
},
{
"t": "ul",
"items": [
"`extends Kunde` im Klassenkopf bedeutet: Diese Klasse erbt von Kunde.",
"`super(…)` ruft den Konstruktor der Oberklasse auf. Diese Zeile steht im Konstruktor der Unterklasse immer an erster Stelle. Die Oberklasse kümmert sich um ihre eigenen Attribute.",
"Ein Objekt der Klasse Firmenkunde hat vier Attribute: drei geerbte und ein eigenes."
]
},
{
"t": "box",
"kind": "achtung",
"x": "Die Attribute der Oberklasse sind private. Auch die Unterklasse darf nicht direkt darauf zugreifen. Sie benutzt die geerbten Getter, zum Beispiel `this.getName()`."
},
{
"t": "box",
"kind": "bluej",
"x": "BlueJ zeichnet die Vererbung nach dem Übersetzen automatisch als Pfeil mit hohlem Dreieck. Beim Rechtsklick auf ein Objekt der Unterklasse finden Sie die geerbten Methoden im Untermenü „geerbt von Kunde“."
}
]
}
],
"aufgaben": [
{
"id": "A1",
"nr": "1",
"tier": "basis",
"title": "Der „ist ein“-Test",
"x": "Ist eine Vererbung sinnvoll? Schreiben Sie ja oder nein. Bei nein: Welche Beziehung passt besser?",
"items": [
{
"id": "a",
"type": "field",
"lbl": "a",
"q": "Firmenkunde und Kunde:",
"sol": "ja (Ein Firmenkunde ist ein Kunde.)",
"accept": [
"ja"
]
},
{
"id": "b",
"type": "open",
"lbl": "b",
"q": "Rechnung und Kunde:",
"sol": "nein, besser eine Assoziation (Eine Rechnung hat einen Kunden.)"
},
{
"id": "c",
"type": "field",
"lbl": "c",
"q": "Softwareartikel und Artikel:",
"sol": "ja (Ein Softwareartikel ist ein Artikel.)",
"accept": [
"ja"
]
},
{
"id": "d",
"type": "open",
"lbl": "d",
"q": "Rechnungsposition und Rechnung:",
"sol": "nein, besser eine Assoziation (Eine Rechnung hat Rechnungspositionen.)"
},
{
"id": "e",
"type": "field",
"lbl": "e",
"q": "Auszubildender und Mitarbeiter:",
"sol": "ja (Ein Auszubildender ist ein Mitarbeiter.)",
"accept": [
"ja"
]
}
],
"solution": [
{
"t": "p",
"x": "a) ja (Ein Firmenkunde ist ein Kunde.) b) nein, besser eine Assoziation (Eine Rechnung hat einen Kunden.) c) ja (Ein Softwareartikel ist ein Artikel.) d) nein, besser eine Assoziation (Eine Rechnung hat Rechnungspositionen.) e) ja (Ein Auszubildender ist ein Mitarbeiter.)"
}
]
},
{
"id": "A2",
"nr": "2",
"tier": "basis",
"title": "Das Klassendiagramm lesen",
"x": "Betrachten Sie das Diagramm im Informationsteil.",
"items": [
{
"id": "a",
"type": "field",
"lbl": "a",
"q": "Welche Attribute hat ein Objekt der Klasse Firmenkunde insgesamt?",
"sol": "Vier Attribute: kundennummer, name und ort (geerbt) sowie zahlungszielTage (eigenes).",
"accept": [
"Vier Attribute"
]
},
{
"id": "b",
"type": "open",
"lbl": "b",
"q": "Welche Methoden können Sie an einem Objekt der Klasse Privatkunde aufrufen?",
"sol": "getName(), getOrt() und anzeigen() (geerbt) sowie getNewsletter() (eigene)."
},
{
"id": "c",
"type": "field",
"lbl": "c",
"q": "Wie heißt die Oberklasse?",
"sol": "Kunde",
"accept": [
"Kunde"
]
},
{
"id": "d",
"type": "open",
"lbl": "d",
"q": "Woran erkennen Sie die Vererbung im Diagramm?",
"sol": "An dem Pfeil mit dem hohlen Dreieck. Er zeigt von der Unterklasse zur Oberklasse."
}
],
"solution": [
{
"t": "p",
"x": "a) Vier Attribute: kundennummer, name und ort (geerbt) sowie zahlungszielTage (eigenes). b) getName(), getOrt() und anzeigen() (geerbt) sowie getNewsletter() (eigene). c) Kunde d) An dem Pfeil mit dem hohlen Dreieck. Er zeigt von der Unterklasse zur Oberklasse."
}
]
},
{
"id": "A3",
"nr": "3",
"tier": "basis",
"title": "Lückencode",
"x": "Ergänzen Sie die vier Lücken.",
"items": [
{
"id": "s1",
"type": "gaps",
"code": "public class Privatkunde ⟦⟧ Kunde {\n    private boolean newsletter;\n\n    public Privatkunde(int nummer, String kundenname, String wohnort, boolean mitNewsletter) {\n        ⟦⟧(nummer, kundenname, wohnort);\n        ⟦⟧.newsletter = mitNewsletter;\n    }\n\n    public ⟦⟧ getNewsletter() {\n        return this.newsletter;\n    }\n}",
"gaps": [
[
"extends"
],
[
"super"
],
[
"this"
],
[
"boolean"
]
]
}
],
"solution": [
{
"t": "p",
"x": "Die Lücken der Reihe nach: extends, super, this, boolean."
}
]
},
{
"id": "A4",
"nr": "4",
"tier": "standard",
"title": "Die Kundenklassen in BlueJ",
"x": "Legen Sie das Projekt wheresoft4 an und tippen Sie die vier Klassen ein. Starten Sie das Programm. Ergänzen Sie in der main-Methode den Firmenkunden 102 „Zweirad Kettenblatt“ aus Dortmund mit 14 Tagen Zahlungsziel und lassen Sie ihn anzeigen. Notieren Sie die zusätzliche Ausgabezeile.",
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
"x": "Die beiden neuen Zeilen der main-Methode und die zusätzliche Ausgabezeile:"
},
{
"t": "code",
"code": "Firmenkunde f2 = new Firmenkunde(102, \"Zweirad Kettenblatt\", \"Dortmund\", 14);\nf2.anzeigen();",
"out": "Kunde 102: Zweirad Kettenblatt aus Dortmund"
}
]
},
{
"id": "A5",
"nr": "5",
"tier": "standard",
"title": "Erlaubt oder nicht?",
"x": "Es gibt die Objekte f1 (Firmenkunde) und p1 (Privatkunde) aus dem Informationsteil. Entscheiden Sie für jeden Aufruf, ob er erlaubt ist. Begründen Sie kurz.",
"items": [
{
"id": "a",
"type": "open",
"lbl": "a",
"q": "`f1.getOrt()`"
},
{
"id": "b",
"type": "open",
"lbl": "b",
"q": "`p1.getZahlungszielTage()`"
},
{
"id": "c",
"type": "open",
"lbl": "c",
"q": "`p1.anzeigen()`"
},
{
"id": "d",
"type": "open",
"lbl": "d",
"q": "`Kunde k1 = new Kunde(301, \"Stadtwerke Rheinaue\", \"Köln\");` und danach `k1.getNewsletter()`"
}
],
"solution": [
{
"t": "ul",
"items": [
"a) Erlaubt. getOrt() ist von der Klasse Kunde geerbt.",
"b) Nicht erlaubt. getZahlungszielTage() gibt es nur in der Klasse Firmenkunde. Ein Privatkunde erbt von Kunde, nicht von Firmenkunde.",
"c) Erlaubt. anzeigen() ist von der Klasse Kunde geerbt.",
"d) Das Erzeugen ist erlaubt, denn Kunde ist hier eine normale Klasse. Der Aufruf k1.getNewsletter() ist nicht erlaubt. Die Oberklasse kennt die Methoden ihrer Unterklassen nicht. Vererbt wird nur von oben nach unten."
]
}
]
},
{
"id": "A6",
"nr": "6",
"tier": "standard",
"title": "Redundanz beseitigen",
"x": "Ein Kollege hat diese beiden Klassen entworfen. Zeichnen Sie ein verbessertes Klassendiagramm mit einer Oberklasse Artikel.",
"items": [
{
"id": "s1",
"type": "show",
"blocks": [
{
"t": "pic",
"src": "img/doc/12.1-M17-3.png",
"alt": "Abbildung 3 zu 12.1-M17",
"key": "P3"
}
]
},
{
"id": "f2",
"type": "open",
"q": ""
}
],
"solution": [
{
"t": "pic",
"src": "img/doc/12.1-M17-L-1.png",
"alt": "Abbildung 1 zu 12.1-M17-L",
"key": "P1"
},
{
"t": "p",
"x": "Erklärung: Die gemeinsamen Attribute artikelnummer, bezeichnung und preis und die gemeinsamen Methoden anzeigen() und getPreis() stehen nur noch einmal in der Oberklasse Artikel. In den Unterklassen bleibt das Besondere: lizenzen und dauerStunden mit ihren Gettern."
}
]
},
{
"id": "A7",
"nr": "7",
"tier": "experte",
"title": "Die Artikelklassen programmieren",
"x": "Setzen Sie Ihr Klassendiagramm aus Aufgabe 6 in Java um: die Oberklasse Artikel und die Unterklassen Softwareartikel und Dienstleistung. Schreiben Sie ein Testprogramm, das je ein Objekt erzeugt, anzeigt und das besondere Attribut ausgibt. Verwenden Sie die Werte: Softwareartikel 3, „Kassensystem Start“, 350.0 Euro, 5 Lizenzen. Dienstleistung 4, „Schulung (1 Tag)“, 680.0 Euro, 8 Stunden.",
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
"code": "public class Artikel {\n    private int artikelnummer;\n    private String bezeichnung;\n    private double preis;\n\n    public Artikel(int nummer, String name, double startpreis) {\n        this.artikelnummer = nummer;\n        this.bezeichnung = name;\n        this.preis = startpreis;\n    }\n\n    public double getPreis() {\n        return this.preis;\n    }\n\n    public void anzeigen() {\n        System.out.println(\"Artikel \" + this.artikelnummer + \": \" + this.bezeichnung\n                + \", \" + this.preis + \" Euro\");\n    }\n}\npublic class Softwareartikel extends Artikel {\n    private int lizenzen;\n\n    public Softwareartikel(int nummer, String name, double startpreis, int anzahlLizenzen) {\n        super(nummer, name, startpreis);\n        this.lizenzen = anzahlLizenzen;\n    }\n\n    public int getLizenzen() {\n        return this.lizenzen;\n    }\n}\npublic class Dienstleistung extends Artikel {\n    private int dauerStunden;\n\n    public Dienstleistung(int nummer, String name, double startpreis, int stunden) {\n        super(nummer, name, startpreis);\n        this.dauerStunden = stunden;\n    }\n\n    public int getDauerStunden() {\n        return this.dauerStunden;\n    }\n}\npublic class Artikelprogramm {\n    public static void main(String[] args) {\n        Softwareartikel s1 = new Softwareartikel(3, \"Kassensystem Start\", 350.0, 5);\n        Dienstleistung d1 = new Dienstleistung(4, \"Schulung (1 Tag)\", 680.0, 8);\n\n        s1.anzeigen();\n        System.out.println(\"Lizenzen: \" + s1.getLizenzen());\n        d1.anzeigen();\n        System.out.println(\"Dauer: \" + d1.getDauerStunden() + \" Stunden\");\n    }\n}",
"out": "Artikel 3: Kassensystem Start, 350.0 Euro\nLizenzen: 5\nArtikel 4: Schulung (1 Tag), 680.0 Euro\nDauer: 8 Stunden"
}
]
},
{
"id": "A8",
"nr": "8",
"tier": "experte",
"title": "Eine Methode der Unterklasse nutzt Geerbtes",
"x": "Ergänzen Sie in der Klasse Firmenkunde die Methode zeigeZahlungsinfo(). Für f1 soll sie ausgeben: „Bäckerei Sonnenschein zahlt innerhalb von 30 Tagen.“",
"items": [
{
"id": "a",
"type": "open",
"lbl": "a",
"q": "Schreiben Sie die Methode auf."
},
{
"id": "b",
"type": "open",
"lbl": "b",
"q": "Warum funktioniert in dieser Methode `this.name` nicht?"
}
],
"solution": [
{
"t": "p",
"x": "a)"
},
{
"t": "code",
"code": "public void zeigeZahlungsinfo() {\n    System.out.println(this.getName() + \" zahlt innerhalb von \"\n            + this.zahlungszielTage + \" Tagen.\");\n}\nFirmenkunde f1 = new Firmenkunde(101, \"Bäckerei Sonnenschein\", \"Köln\", 30);\nf1.zeigeZahlungsinfo();",
"out": "Bäckerei Sonnenschein zahlt innerhalb von 30 Tagen."
},
{
"t": "p",
"x": "**b)** Das Attribut name ist in der Klasse Kunde als private deklariert. Es ist nur innerhalb der Klasse Kunde sichtbar. Die Unterklasse erbt das Attribut zwar (jeder Firmenkunde hat einen Namen), darf aber nicht direkt darauf zugreifen. Sie benutzt den geerbten Getter getName()."
}
]
}
],
"reflexion": {
"q": "Ein neuer Kundentyp „Behörde“ kommt hinzu. Was müssen Sie dank der Vererbung programmieren und was bekommen Sie geschenkt?",
"a": "Programmiert werden muss nur das Besondere: die Klasse Behoerde mit `extends Kunde`, ein Konstruktor mit super(…) und die Attribute und Methoden, die nur eine Behörde hat. Geschenkt bekommt man alles Gemeinsame: die Attribute kundennummer, name und ort und die Methoden getName(), getOrt() und anzeigen()."
},
"bezug": "Bildungsplan 12.1 (Generalisierung und Spezialisierung, Vererbung von Attributen und Methoden)",
"bild": {
"id": "IMG-12.1-M17-01",
"alt": "Ein Stammbaum aus Karten: Oben eine allgemeine Kundenkarte mit drei Farbstreifen, darunter zwei speziellere Karten (Firmengebäude-Symbol und Wohnhaus-Symbol), die die drei Farbstreifen übernehmen und je einen eigenen Streifen ergänzen.",
"prompt": "Flache Vektor-Illustration im freundlichen Lehrbuchstil, Pastellfarben (Gelb #FFF1A8, Hellblau #CFE3FF, Mintgrün #D3F2D9, Rosa #FFD6E2) mit Akzenten in Dunkelblau #2B3A8F, klare dunkle Konturen, leicht verspielt, heller Hintergrund (#FBFAF6). Ort: das helle Büro der wheresoft GmbH, eines kleinen Softwarehauses. Personen jugendlich bis jung erwachsen, divers, freundlich. Motiv: Ein Stammbaum aus Karten: Oben eine allgemeine Kundenkarte mit drei Farbstreifen, darunter zwei speziellere Karten (Firmengebäude-Symbol und Wohnhaus-Symbol), die die drei Farbstreifen übernehmen und je einen eigenen Streifen ergänzen. Kein Text, keine Buchstaben, keine Ziffern, keine Logos im Bild.",
"format": "16:9, mindestens 1600 × 900 Pixel"
},
"einstiegLsg": [
{
"t": "p",
"x": "**a)** Mit einem Attribut vom Typ ArrayList. Die Liste wird im Konstruktor mit new erzeugt. b) Er wird beim Erzeugen eines Objekts ausgeführt und gibt den Attributen ihre Anfangswerte. c) private bedeutet: nur innerhalb der eigenen Klasse sichtbar. Andere Klassen bekommen den Wert über den öffentlichen Getter getName()."
}
]
};
