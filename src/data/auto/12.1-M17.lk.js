window.LEHRKRAFT = window.LEHRKRAFT || {};
window.LEHRKRAFT["12.1-M17"] = {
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
"x": "Zwei Klassenkarten Firmenkunde und Privatkunde ohne Vererbung an die Tafel. Gemeinsames farbig markieren lassen und in eine dritte Karte Kunde „nach oben ziehen“. Den „ist ein“-Test an Beispielen üben. Dann den Code lesen und in BlueJ ein Objekt der Klasse Firmenkunde inspizieren: Es zeigt vier Attribute."
},
{
"l": "Arbeitsphase",
"m": 35,
"so": "Einzelarbeit / Partnerarbeit",
"x": "Aufgaben 1 bis 3 auf Papier, Aufgabe 4 am Rechner, Aufgaben 5 und 6 auf Papier."
},
{
"l": "Sicherung und Reflexion",
"m": 15,
"so": "Plenum",
"x": "Aufgabe 6 an der Tafel. Reflexionsfrage."
}
],
"qa": [],
"pool": [
{
"id": "12.1-M17-A1",
"afb": "I",
"p": 5,
"type": "open",
"q": "**Der „ist ein“-Test**. Ist eine Vererbung sinnvoll? Schreiben Sie ja oder nein. Bei nein: Welche Beziehung passt besser?\na) Firmenkunde und Kunde:\nb) Rechnung und Kunde:\nc) Softwareartikel und Artikel:\nd) Rechnungsposition und Rechnung:\ne) Auszubildender und Mitarbeiter:",
"loesung": "a) ja (Ein Firmenkunde ist ein Kunde.) b) nein, besser eine Assoziation (Eine Rechnung hat einen Kunden.) c) ja (Ein Softwareartikel ist ein Artikel.) d) nein, besser eine Assoziation (Eine Rechnung hat Rechnungspositionen.) e) ja (Ein Auszubildender ist ein Mitarbeiter.)",
"eh": [
{
"p": 1,
"x": "a) ja (Ein Firmenkunde ist ein Kunde.)"
},
{
"p": 1,
"x": "b) nein, besser eine Assoziation (Eine Rechnung hat einen Kunden.)"
},
{
"p": 1,
"x": "c) ja (Ein Softwareartikel ist ein Artikel.)"
},
{
"p": 1,
"x": "d) nein, besser eine Assoziation (Eine Rechnung hat Rechnungspositionen.)"
},
{
"p": 1,
"x": "e) ja (Ein Auszubildender ist ein Mitarbeiter.)"
}
],
"space": 190,
"auto": true
},
{
"id": "12.1-M17-A2",
"afb": "I",
"p": 4,
"type": "open",
"q": "**Das Klassendiagramm lesen**. Betrachten Sie das Diagramm im Informationsteil.\na) Welche Attribute hat ein Objekt der Klasse Firmenkunde insgesamt?\nb) Welche Methoden können Sie an einem Objekt der Klasse Privatkunde aufrufen?\nc) Wie heißt die Oberklasse?\nd) Woran erkennen Sie die Vererbung im Diagramm?",
"loesung": "a) Vier Attribute: kundennummer, name und ort (geerbt) sowie zahlungszielTage (eigenes). b) getName(), getOrt() und anzeigen() (geerbt) sowie getNewsletter() (eigene). c) Kunde d) An dem Pfeil mit dem hohlen Dreieck. Er zeigt von der Unterklasse zur Oberklasse.",
"eh": [
{
"p": 1,
"x": "a) Vier Attribute: kundennummer, name und ort (geerbt) sowie zahlungszielTage (eigenes)."
},
{
"p": 1,
"x": "b) getName(), getOrt() und anzeigen() (geerbt) sowie getNewsletter() (eigene)."
},
{
"p": 1,
"x": "c) Kunde"
},
{
"p": 1,
"x": "d) An dem Pfeil mit dem hohlen Dreieck. Er zeigt von der Unterklasse zur Oberklasse."
}
],
"space": 160,
"auto": true
},
{
"id": "12.1-M17-A3",
"afb": "I",
"p": 2,
"type": "open",
"q": "**Lückencode**. Ergänzen Sie die vier Lücken.",
"loesung": "Die Lücken der Reihe nach: extends, super, this, boolean.",
"eh": [
{
"p": 2,
"x": "vollständig und fachlich richtig (siehe Lösung)"
}
],
"space": 70,
"auto": true,
"code": "public class Privatkunde _____ Kunde {\n    private boolean newsletter;\n\n    public Privatkunde(int nummer, String kundenname, String wohnort, boolean mitNewsletter) {\n        _____(nummer, kundenname, wohnort);\n        _____.newsletter = mitNewsletter;\n    }\n\n    public _____ getNewsletter() {\n        return this.newsletter;\n    }\n}",
"lines": false
},
{
"id": "12.1-M17-A4",
"afb": "II",
"p": 4,
"type": "open",
"q": "**Die Kundenklassen in BlueJ**. Legen Sie das Projekt wheresoft4 an und tippen Sie die vier Klassen ein. Starten Sie das Programm. Ergänzen Sie in der main-Methode den Firmenkunden 102 „Zweirad Kettenblatt“ aus Dortmund mit 14 Tagen Zahlungsziel und lassen Sie ihn anzeigen. Notieren Sie die zusätzliche Ausgabezeile.",
"loesung": "Die beiden neuen Zeilen der main-Methode und die zusätzliche Ausgabezeile:",
"eh": [
{
"p": 4,
"x": "vollständig und fachlich richtig (siehe Lösung)"
}
],
"space": 70,
"auto": true,
"lcode": "Firmenkunde f2 = new Firmenkunde(102, \"Zweirad Kettenblatt\", \"Dortmund\", 14);\nf2.anzeigen();"
},
{
"id": "12.1-M17-A5",
"afb": "II",
"p": 4,
"type": "open",
"q": "**Erlaubt oder nicht?**. Es gibt die Objekte f1 (Firmenkunde) und p1 (Privatkunde) aus dem Informationsteil. Entscheiden Sie für jeden Aufruf, ob er erlaubt ist. Begründen Sie kurz.\na) `f1.getOrt()`\nb) `p1.getZahlungszielTage()`\nc) `p1.anzeigen()`\nd) `Kunde k1 = new Kunde(301, \"Stadtwerke Rheinaue\", \"Köln\");` und danach `k1.getNewsletter()`",
"loesung": "Siehe Lösung im Blatt.",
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
}
],
"space": 160,
"auto": true
},
{
"id": "12.1-M17-A6",
"afb": "II",
"p": 1,
"type": "open",
"q": "**Redundanz beseitigen**. Ein Kollege hat diese beiden Klassen entworfen. Zeichnen Sie ein verbessertes Klassendiagramm mit einer Oberklasse Artikel.",
"loesung": "Erklärung: Die gemeinsamen Attribute artikelnummer, bezeichnung und preis und die gemeinsamen Methoden anzeigen() und getPreis() stehen nur noch einmal in der Oberklasse Artikel. In den Unterklassen bleibt das Besondere: lizenzen und dauerStunden mit ihren Gettern.",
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
"id": "12.1-M17-A7",
"afb": "III",
"p": 4,
"type": "open",
"q": "**Die Artikelklassen programmieren**. Setzen Sie Ihr Klassendiagramm aus Aufgabe 6 in Java um: die Oberklasse Artikel und die Unterklassen Softwareartikel und Dienstleistung. Schreiben Sie ein Testprogramm, das je ein Objekt erzeugt, anzeigt und das besondere Attribut ausgibt. Verwenden Sie die Werte: Softwareartikel 3, „Kassensystem Start“, 350.0 Euro, 5 Lizenzen. Dienstleistung 4, „Schulung (1 Tag)“, 680.0 Euro, 8 Stunden.\nIhr Code (testen Sie ihn danach in BlueJ):",
"loesung": "Siehe Lösung im Blatt.",
"eh": [
{
"p": 4,
"x": "vollständig und fachlich richtig (siehe Lösung)"
}
],
"space": 70,
"auto": true,
"lcode": "public class Artikel {\n    private int artikelnummer;\n    private String bezeichnung;\n    private double preis;\n\n    public Artikel(int nummer, String name, double startpreis) {\n        this.artikelnummer = nummer;\n        this.bezeichnung = name;\n        this.preis = startpreis;\n    }\n\n    public double getPreis() {\n        return this.preis;\n    }\n\n    public void anzeigen() {\n        System.out.println(\"Artikel \" + this.artikelnummer + \": \" + this.bezeichnung\n                + \", \" + this.preis + \" Euro\");\n    }\n}\npublic class Softwareartikel extends Artikel {\n    private int lizenzen;\n\n    public Softwareartikel(int nummer, String name, double startpreis, int anzahlLizenzen) {\n        super(nummer, name, startpreis);\n        this.lizenzen = anzahlLizenzen;\n    }\n\n    public int getLizenzen() {\n        return this.lizenzen;\n    }\n}\npublic class Dienstleistung extends Artikel {\n    private int dauerStunden;\n\n    public Dienstleistung(int nummer, String name, double startpreis, int stunden) {\n        super(nummer, name, startpreis);\n        this.dauerStunden = stunden;\n    }\n\n    public int getDauerStunden() {\n        return this.dauerStunden;\n    }\n}\npublic class Artikelprogramm {\n    public static void main(String[] args) {\n        Softwareartikel s1 = new Softwareartikel(3, \"Kassensystem Start\", 350.0, 5);\n        Dienstleistung d1 = new Dienstleistung(4, \"Schulung (1 Tag)\", 680.0, 8);\n\n        s1.anzeigen();\n        System.out.println(\"Lizenzen: \" + s1.getLizenzen());\n        d1.anzeigen();\n        System.out.println(\"Dauer: \" + d1.getDauerStunden() + \" Stunden\");\n    }\n}"
},
{
"id": "12.1-M17-A8",
"afb": "III",
"p": 2,
"type": "open",
"q": "**Eine Methode der Unterklasse nutzt Geerbtes**. Ergänzen Sie in der Klasse Firmenkunde die Methode zeigeZahlungsinfo(). Für f1 soll sie ausgeben: „Bäckerei Sonnenschein zahlt innerhalb von 30 Tagen.“\na) Schreiben Sie die Methode auf.\nb) Warum funktioniert in dieser Methode `this.name` nicht?",
"loesung": "a) **b)** Das Attribut name ist in der Klasse Kunde als private deklariert. Es ist nur innerhalb der Klasse Kunde sichtbar. Die Unterklasse erbt das Attribut zwar (jeder Firmenkunde hat einen Namen), darf aber nicht direkt darauf zugreifen. Sie benutzt den geerbten Getter getName().",
"eh": [
{
"p": 1,
"x": "a) vollständig und fachlich richtig (siehe Lösung)"
},
{
"p": 1,
"x": "b) vollständig und fachlich richtig (siehe Lösung)"
}
],
"space": 100,
"auto": true,
"lcode": "public void zeigeZahlungsinfo() {\n    System.out.println(this.getName() + \" zahlt innerhalb von \"\n            + this.zahlungszielTage + \" Tagen.\");\n}\nFirmenkunde f1 = new Firmenkunde(101, \"Bäckerei Sonnenschein\", \"Köln\", 30);\nf1.zeigeZahlungsinfo();"
}
],
"ziel": "Die Lernenden fassen gemeinsame Attribute und Methoden in einer Oberklasse zusammen, bilden Unterklassen mit extends und super und stellen die Vererbung im Klassendiagramm dar.",
"kopien": "Blatt M17 für alle. Drei Klassenkarten für die Tafel.",
"vorbereitung": "Projekt wheresoft4 mit den vier Klassen in Moodle bereitstellen.",
"stolpersteine": "super(…) steht nicht an erster Stelle oder fehlt. Die Unterklasse deklariert die geerbten Attribute noch einmal. Direkter Zugriff auf private Attribute der Oberklasse (Aufgabe 8). Pfeilrichtung im Diagramm: Der Pfeil zeigt zur Oberklasse."
};
