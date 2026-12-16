window.CONTENT = window.CONTENT || {};
window.CONTENT["12.1-M13"] = {
"auto": true,
"situation": "Bisher speichert eine Rechnung ihren Empfänger nur als Text. Die Buchhaltung der wheresoft GmbH braucht aber mehr: den Ort für den Versand und den Rabatt, der mit dem Kunden vereinbart ist. Diese Daten gehören zum Kunden, nicht zur Rechnung. Die Rechnung soll deshalb ihren Kunden „kennen“ und ihn nach seinen Daten fragen.",
"ziel": "Am Ende der Stunde können Sie zwei Klassen über ein Attribut verbinden, die Beziehung im Klassendiagramm darstellen und Botschaften zwischen Objekten programmieren.",
"einstieg": [
{
"id": "a",
"type": "field",
"lbl": "a",
"q": "Was gibt dieses Programmstück aus? `int i = 3; while (i > 0) { System.out.print(i); i = i - 1; }`",
"num": 321.0
},
{
"id": "b",
"type": "open",
"lbl": "b",
"q": "Nennen Sie die drei Zutaten einer Zählschleife."
},
{
"id": "c",
"type": "field",
"lbl": "c",
"q": "Die Rechnung r1 hat den Getter getRechnungsbetrag(). Schreiben Sie eine Zeile auf, die den Betrag von r1 ausgibt.",
"accept": [
"System.out.println )"
]
}
],
"info": [
{
"title": "Zwei Klassen und eine Beziehung",
"blocks": [
{
"t": "pic",
"src": "img/doc/12.1-M13-2.png",
"alt": "Abbildung 2 zu 12.1-M13",
"key": "P2"
},
{
"t": "p",
"x": "Die Linie zwischen den Klassen heißt **Assoziation**. Die Zeichen an den Enden sind die **Multiplizitäten**. Sie geben an, wie viele Objekte beteiligt sind. Lesen Sie die Beziehung in beide Richtungen:"
},
{
"t": "ul",
"items": [
"Eine Rechnung gehört zu genau **1** Kunden.",
"Ein Kunde kann beliebig viele Rechnungen haben. Dafür steht der Stern `*`."
]
}
]
},
{
"title": "Die Klasse Kunde",
"blocks": [
{
"t": "code",
"code": "public class Kunde {\n    private int kundennummer;\n    private String firma;\n    private String ort;\n    private double rabattProzent;\n\n    public Kunde(int nummer, String firmenname, String wohnort, double rabatt) {\n        this.kundennummer = nummer;\n        this.firma = firmenname;\n        this.ort = wohnort;\n        this.rabattProzent = rabatt;\n    }\n\n    public String getFirma() {\n        return this.firma;\n    }\n\n    public String getOrt() {\n        return this.ort;\n    }\n\n    public void setOrt(String neuerOrt) {\n        this.ort = neuerOrt;\n    }\n\n    public double getRabattProzent() {\n        return this.rabattProzent;\n    }\n}"
}
]
},
{
"title": "Die Klasse Rechnung kennt ihren Kunden",
"blocks": [
{
"t": "code",
"code": "public class Rechnung {\n    private int rechnungsnummer;\n    private Kunde kunde;                      // Attribut vom Typ Kunde\n    private double rechnungsbetrag;\n\n    public Rechnung(int nummer, Kunde empfaenger, double betrag) {\n        this.rechnungsnummer = nummer;\n        this.kunde = empfaenger;              // das Kunden-Objekt merken\n        this.rechnungsbetrag = betrag;\n    }\n\n    public Kunde getKunde() {\n        return this.kunde;\n    }\n\n    public void anzeigen() {\n        System.out.println(\"Rechnung \" + this.rechnungsnummer);\n        // Botschaften an das Kunden-Objekt: „Nenne mir deine Firma und deinen Ort.“\n        System.out.println(\"an \" + this.kunde.getFirma() + \" in \" + this.kunde.getOrt());\n        System.out.println(\"Betrag: \" + this.rechnungsbetrag + \" Euro\");\n    }\n}"
},
{
"t": "code",
"code": "public class Rechnungsprogramm {\n    public static void main(String[] args) {\n        Kunde k1 = new Kunde(101, \"Bäckerei Sonnenschein\", \"Köln\", 3.0);\n        Rechnung r1 = new Rechnung(1001, k1, 150.0);      // das Kunden-Objekt wird übergeben\n        r1.anzeigen();\n    }\n}",
"out": "Rechnung 1001\nan Bäckerei Sonnenschein in Köln\nBetrag: 150.0 Euro"
},
{
"t": "ul",
"items": [
"Der Datentyp eines Attributs kann eine Klasse sein: `private Kunde kunde;`. Ein solcher Datentyp heißt **Objekttyp**. Die Datentypen int, double und boolean heißen dagegen einfache (primitive) Datentypen.",
"Beim Erzeugen der Rechnung wird ein fertiges Kunden-Objekt als Argument übergeben. Der Kunde muss also zuerst erzeugt werden.",
"Die Rechnung darf nicht direkt auf die privaten Attribute des Kunden zugreifen. Sie ruft seine Getter auf: `this.kunde.getFirma()`.",
"Ruft ein Objekt eine Methode eines anderen Objekts auf, sagt man: Es schickt ihm eine **Botschaft**."
]
},
{
"t": "box",
"kind": "merke",
"x": "Bei einer Assoziation hat eine Klasse ein Attribut, dessen Datentyp eine andere Klasse ist. Die Objekte arbeiten zusammen, indem sie sich Botschaften schicken, also gegenseitig Methoden aufrufen."
}
]
},
{
"title": "So geht es in BlueJ",
"blocks": [
{
"t": "box",
"kind": "bluej",
"x": "1. Sobald die Klasse Rechnung die Klasse Kunde benutzt, zeichnet BlueJ nach dem Übersetzen einen gestrichelten Pfeil von Rechnung zu Kunde.",
"items": [
"2. Erzeugen Sie per Rechtsklick zuerst ein Kunden-Objekt (zum Beispiel mit dem Namen kunde1).",
"3. Erzeugen Sie dann die Rechnung. Im Dialog klicken Sie beim Parameter vom Typ Kunde auf das rote Kunden-Objekt auf der Objektleiste oder tippen seinen Namen kunde1 ein.",
"4. Inspizieren Sie die Rechnung. Beim Attribut kunde zeigt BlueJ einen Pfeil. Ein Doppelklick darauf öffnet das Kunden-Objekt."
]
}
]
}
],
"aufgaben": [
{
"id": "A1",
"nr": "1",
"tier": "basis",
"title": "Das Klassendiagramm lesen",
"x": "Betrachten Sie das Diagramm im Informationsteil.",
"items": [
{
"id": "a",
"type": "field",
"lbl": "a",
"q": "Welche Klasse hat ein Attribut vom Typ der anderen Klasse?",
"sol": "Die Klasse Rechnung. Sie hat das Attribut kunde vom Typ Kunde.",
"accept": [
"Die Klasse Rechnung"
]
},
{
"id": "b",
"type": "open",
"lbl": "b",
"q": "Zu wie vielen Kunden gehört eine Rechnung?",
"sol": "Zu genau 1 Kunden."
},
{
"id": "c",
"type": "field",
"lbl": "c",
"q": "Wie viele Rechnungen kann ein Kunde haben?",
"sol": "Beliebig viele (keine, eine oder mehrere). Dafür steht der Stern.",
"accept": [
"Beliebig viele"
]
},
{
"id": "d",
"type": "field",
"lbl": "d",
"q": "Welchen Datentyp hat das Attribut kunde?",
"sol": "Kunde.",
"accept": [
"Kunde"
]
}
],
"solution": [
{
"t": "p",
"x": "a) Die Klasse Rechnung. Sie hat das Attribut kunde vom Typ Kunde. b) Zu genau 1 Kunden. c) Beliebig viele (keine, eine oder mehrere). Dafür steht der Stern. d) Kunde."
}
]
},
{
"id": "A2",
"nr": "2",
"tier": "basis",
"title": "Wer bekommt die Botschaft?",
"x": "Im Programm gibt es die Objekte k1 (Klasse Kunde) und r1 (Klasse Rechnung). Schreiben Sie hinter jeden Aufruf, welches Objekt die Botschaft bekommt und was es antwortet.",
"items": [
{
"id": "a",
"type": "open",
"lbl": "a",
"q": "`r1.anzeigen()`"
},
{
"id": "b",
"type": "open",
"lbl": "b",
"q": "`k1.getOrt()`"
},
{
"id": "c",
"type": "open",
"lbl": "c",
"q": "`r1.getKunde()`"
},
{
"id": "d",
"type": "open",
"lbl": "d",
"q": "`r1.getKunde().getFirma()` (hier sind es zwei Botschaften nacheinander)"
}
],
"solution": [
{
"t": "ul",
"items": [
"a) Die Botschaft geht an r1. Die Methode ist vom Typ void: r1 antwortet nicht mit einem Wert, sondern gibt drei Zeilen im Terminal aus.",
"b) Die Botschaft geht an k1. Antwort: der Ort als Text, hier \"Köln\".",
"c) Die Botschaft geht an r1. Antwort: das Kunden-Objekt der Rechnung, hier k1.",
"d) Die erste Botschaft getKunde() geht an r1, die Antwort ist das Objekt k1. Die zweite Botschaft getFirma() geht an dieses Objekt k1, die Antwort ist \"Bäckerei Sonnenschein\"."
]
}
]
},
{
"id": "A3",
"nr": "3",
"tier": "basis",
"title": "Die Klassen in BlueJ",
"x": "Legen Sie ein neues Projekt wheresoft2 an. Tippen Sie die Klassen Kunde und Rechnung ein und übersetzen Sie beide. Erzeugen Sie per Rechtsklick den Kunden 102 „Zweirad Kettenblatt“ aus Dortmund mit 0.0 Prozent Rabatt und danach die Rechnung 1002 für diesen Kunden über 89.5 Euro. Rufen Sie anzeigen() auf und notieren Sie die Ausgabe.",
"items": [
{
"id": "f1",
"type": "open",
"q": ""
}
],
"solution": [
{
"t": "code",
"code": "Kunde kunde1 = new Kunde(102, \"Zweirad Kettenblatt\", \"Dortmund\", 0.0);\nRechnung rechnung1 = new Rechnung(1002, kunde1, 89.5);\nrechnung1.anzeigen();",
"out": "Rechnung 1002\nan Zweirad Kettenblatt in Dortmund\nBetrag: 89.5 Euro"
},
{
"t": "p",
"x": "In BlueJ entstehen die beiden Objekte per Rechtsklick. Die Programmzeilen oben zeigen, was BlueJ dabei im Hintergrund ausführt."
}
]
},
{
"id": "A4",
"nr": "4",
"tier": "standard",
"title": "Ausgabe vorhersagen",
"x": "",
"items": [
{
"id": "s1",
"type": "show",
"blocks": [
{
"t": "code",
"code": "Kunde k1 = new Kunde(101, \"Bäckerei Sonnenschein\", \"Köln\", 3.0);\nKunde k2 = new Kunde(102, \"Zweirad Kettenblatt\", \"Dortmund\", 0.0);\nRechnung r1 = new Rechnung(1001, k1, 150.0);\nRechnung r2 = new Rechnung(1002, k2, 89.5);\nRechnung r3 = new Rechnung(1003, k1, 420.0);\nSystem.out.println(r2.getKunde().getOrt());\nSystem.out.println(r3.getKunde().getFirma());\nSystem.out.println(r1.getKunde().getRabattProzent());"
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
"t": "code",
"code": "Kunde k1 = new Kunde(101, \"Bäckerei Sonnenschein\", \"Köln\", 3.0);\nKunde k2 = new Kunde(102, \"Zweirad Kettenblatt\", \"Dortmund\", 0.0);\nRechnung r1 = new Rechnung(1001, k1, 150.0);\nRechnung r2 = new Rechnung(1002, k2, 89.5);\nRechnung r3 = new Rechnung(1003, k1, 420.0);\nSystem.out.println(r2.getKunde().getOrt());\nSystem.out.println(r3.getKunde().getFirma());\nSystem.out.println(r1.getKunde().getRabattProzent());",
"out": "Dortmund\nBäckerei Sonnenschein\n3.0"
},
{
"t": "p",
"x": "Erklärung: r2 kennt den Kunden k2 (Dortmund). r3 und r1 kennen beide den Kunden k1."
}
]
},
{
"id": "A5",
"nr": "5",
"tier": "standard",
"title": "Die Rechnung fragt nach dem Rabatt",
"x": "Die Klasse Rechnung bekommt die Methode berechneRabattbetrag(). Sie fragt den Kunden nach seinem Rabatt in Prozent und berechnet daraus den Rabatt in Euro.",
"items": [
{
"id": "a",
"type": "field",
"lbl": "a",
"q": "Ergänzen Sie die zwei Lücken.",
"sol": "Die Lücken: kunde und prozent.",
"accept": [
"Die Lücken"
]
},
{
"id": "s2",
"type": "show",
"blocks": [
{
"t": "code",
"code": "public double berechneRabattbetrag() {\n    double prozent = this.________.getRabattProzent();\n    return this.rechnungsbetrag * ________ / 100;\n}"
}
]
},
{
"id": "b",
"type": "field",
"lbl": "b",
"q": "Tippen Sie die Methode in BlueJ ein und testen Sie sie. Rabattbetrag der Rechnung 1001 (150.0 Euro, Bäckerei Sonnenschein mit 3.0 Prozent):",
"sol": "4.5 Euro (150.0 mal 3.0 geteilt durch 100).",
"accept": [
"4.5 Euro"
]
}
],
"solution": [
{
"t": "p",
"x": "a) Die Lücken: kunde und prozent. b) 4.5 Euro (150.0 mal 3.0 geteilt durch 100)."
},
{
"t": "code",
"code": "public double berechneRabattbetrag() {\n    double prozent = this.kunde.getRabattProzent();\n    return this.rechnungsbetrag * prozent / 100;\n}\nKunde k1 = new Kunde(101, \"Bäckerei Sonnenschein\", \"Köln\", 3.0);\nRechnung r1 = new Rechnung(1001, k1, 150.0);\nSystem.out.println(r1.berechneRabattbetrag());",
"out": "4.5"
}
]
},
{
"id": "A6",
"nr": "6",
"tier": "standard",
"title": "Die Anzeige erweitern",
"x": "Erweitern Sie die Methode anzeigen() der Klasse Rechnung um zwei Zeilen. Für die Rechnung 1001 soll die Ausgabe so aussehen:",
"items": [
{
"id": "s1",
"type": "show",
"blocks": [
{
"t": "out",
"x": "Rechnung 1001\nan Bäckerei Sonnenschein in Köln\nBetrag: 150.0 Euro\nRabatt: 4.5 Euro\nZahlbetrag: 145.5 Euro"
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
"x": "Die Klasse Rechnung mit der Methode aus Aufgabe 5 und der erweiterten Anzeige:"
},
{
"t": "code",
"code": "public class Rechnung {\n    private int rechnungsnummer;\n    private Kunde kunde;\n    private double rechnungsbetrag;\n\n    public Rechnung(int nummer, Kunde empfaenger, double betrag) {\n        this.rechnungsnummer = nummer;\n        this.kunde = empfaenger;\n        this.rechnungsbetrag = betrag;\n    }\n\n    public Kunde getKunde() {\n        return this.kunde;\n    }\n\n    public double berechneRabattbetrag() {\n        double prozent = this.kunde.getRabattProzent();\n        return this.rechnungsbetrag * prozent / 100;\n    }\n\n    public void anzeigen() {\n        System.out.println(\"Rechnung \" + this.rechnungsnummer);\n        System.out.println(\"an \" + this.kunde.getFirma() + \" in \" + this.kunde.getOrt());\n        System.out.println(\"Betrag: \" + this.rechnungsbetrag + \" Euro\");\n        double rabatt = this.berechneRabattbetrag();\n        System.out.println(\"Rabatt: \" + rabatt + \" Euro\");\n        System.out.println(\"Zahlbetrag: \" + (this.rechnungsbetrag - rabatt) + \" Euro\");\n    }\n}",
"out": "Rechnung 1001\nan Bäckerei Sonnenschein in Köln\nBetrag: 150.0 Euro\nRabatt: 4.5 Euro\nZahlbetrag: 145.5 Euro"
},
{
"t": "p",
"x": "Erklärung: Die Rechnung ruft ihre eigene Methode mit `this.berechneRabattbetrag()` auf. Das Ergebnis wird in der Variablen rabatt gemerkt, weil es zweimal gebraucht wird."
}
]
},
{
"id": "A7",
"nr": "7",
"tier": "experte",
"title": "Zwei Rechnungen, ein Kunde",
"x": "Die Bäckerei Sonnenschein zieht nach Bonn um.",
"items": [
{
"id": "s1",
"type": "show",
"blocks": [
{
"t": "code",
"code": "Kunde k1 = new Kunde(101, \"Bäckerei Sonnenschein\", \"Köln\", 3.0);\nRechnung r1 = new Rechnung(1001, k1, 150.0);\nRechnung r3 = new Rechnung(1003, k1, 420.0);\nk1.setOrt(\"Bonn\");\nr1.anzeigen();\nr3.anzeigen();"
}
]
},
{
"id": "a",
"type": "open",
"lbl": "a",
"q": "Welcher Ort steht in der Ausgabe von r1 und welcher in der Ausgabe von r3?"
},
{
"id": "b",
"type": "open",
"lbl": "b",
"q": "Erklären Sie das Ergebnis. Wie viele Kunden-Objekte gibt es in diesem Programm?"
},
{
"id": "c",
"type": "open",
"lbl": "c",
"q": "Welchen Vorteil hat das gegenüber der alten Lösung, bei der jede Rechnung den Empfänger als Text gespeichert hat?"
}
],
"solution": [
{
"t": "p",
"x": "a) In beiden Ausgaben steht Bonn."
},
{
"t": "code",
"code": "Kunde k1 = new Kunde(101, \"Bäckerei Sonnenschein\", \"Köln\", 3.0);\nRechnung r1 = new Rechnung(1001, k1, 150.0);\nRechnung r3 = new Rechnung(1003, k1, 420.0);\nk1.setOrt(\"Bonn\");\nr1.anzeigen();\nr3.anzeigen();",
"out": "Rechnung 1001\nan Bäckerei Sonnenschein in Bonn\nBetrag: 150.0 Euro\nRechnung 1003\nan Bäckerei Sonnenschein in Bonn\nBetrag: 420.0 Euro"
},
{
"t": "p",
"x": "**b)** Es gibt nur ein einziges Kunden-Objekt. Beide Rechnungen haben sich dasselbe Objekt gemerkt, keine Kopie. Wird der Ort an diesem Objekt geändert, sehen beide Rechnungen beim nächsten Nachfragen den neuen Ort. c) Die Adresse wird nur an einer Stelle gespeichert und nur an einer Stelle geändert. Es kann nicht passieren, dass eine Rechnung noch den alten Ort zeigt und eine andere schon den neuen."
}
]
},
{
"id": "A8",
"nr": "8",
"tier": "experte",
"title": "Eine dritte Klasse",
"x": "Jede Rechnung wird von einer Mitarbeiterin oder einem Mitarbeiter der Buchhaltung bearbeitet. Schreiben Sie die Klasse Mitarbeiter mit den Attributen personalnummer (ganze Zahl) und name (Text), einem Konstruktor und dem Getter getName(). Erweitern Sie die Klasse Rechnung um das Attribut bearbeiter vom Typ Mitarbeiter und den Konstruktor um einen vierten Parameter. Die Methode anzeigen() gibt zusätzlich die Zeile „Bearbeitet von: …“ aus. Zeichnen Sie auch die neue Assoziation in das Klassendiagramm ein.",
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
"code": "public class Mitarbeiter {\n    private int personalnummer;\n    private String name;\n\n    public Mitarbeiter(int nummer, String mitarbeitername) {\n        this.personalnummer = nummer;\n        this.name = mitarbeitername;\n    }\n\n    public String getName() {\n        return this.name;\n    }\n}\npublic class Rechnung {\n    private int rechnungsnummer;\n    private Kunde kunde;\n    private double rechnungsbetrag;\n    private Mitarbeiter bearbeiter;\n\n    public Rechnung(int nummer, Kunde empfaenger, double betrag,\n                    Mitarbeiter sachbearbeiter) {\n        this.rechnungsnummer = nummer;\n        this.kunde = empfaenger;\n        this.rechnungsbetrag = betrag;\n        this.bearbeiter = sachbearbeiter;\n    }\n\n    public void anzeigen() {\n        System.out.println(\"Rechnung \" + this.rechnungsnummer);\n        System.out.println(\"an \" + this.kunde.getFirma() + \" in \" + this.kunde.getOrt());\n        System.out.println(\"Betrag: \" + this.rechnungsbetrag + \" Euro\");\n        System.out.println(\"Bearbeitet von: \" + this.bearbeiter.getName());\n    }\n}\npublic class Rechnungsprogramm {\n    public static void main(String[] args) {\n        Kunde k1 = new Kunde(101, \"Bäckerei Sonnenschein\", \"Köln\", 3.0);\n        Mitarbeiter m1 = new Mitarbeiter(7, \"Kim Schneider\");\n        Rechnung r1 = new Rechnung(1001, k1, 150.0, m1);\n        r1.anzeigen();\n    }\n}",
"out": "Rechnung 1001\nan Bäckerei Sonnenschein in Köln\nBetrag: 150.0 Euro\nBearbeitet von: Kim Schneider"
},
{
"t": "pic",
"src": "img/doc/12.1-M13-L-1.png",
"alt": "Abbildung 1 zu 12.1-M13-L",
"key": "P1"
},
{
"t": "p",
"x": "Erklärung: Die zweite Assoziation funktioniert genau wie die erste. Eine Rechnung wird von genau einer Person bearbeitet, eine Person bearbeitet beliebig viele Rechnungen."
}
]
}
],
"reflexion": {
"q": "Die Klasse Rechnung könnte den Ort des Kunden auch selbst als Attribut speichern. Warum ist es besser, dass die Rechnung ihren Kunden fragt?",
"a": "Der Ort ist eine Eigenschaft des Kunden. Wird er nur im Kunden-Objekt gespeichert, gibt es ihn genau einmal. Ändert sich die Adresse, reicht eine Änderung, und alle Rechnungen zeigen sofort den richtigen Ort. Würde jede Rechnung den Ort selbst speichern, gäbe es dieselbe Angabe viele Male (Redundanz), und es könnten widersprüchliche Angaben entstehen."
},
"bezug": "Bildungsplan 12.1 (Botschaften zwischen Objekten verschiedener Klassen, Assoziation)",
"bild": {
"id": "IMG-12.1-M13-01",
"alt": "Zwei große Karten mit Gesichtern: eine Rechnung und ein Kunde mit Haus-Symbol.",
"prompt": "Flache Vektor-Illustration im freundlichen Lehrbuchstil, Pastellfarben (Gelb #FFF1A8, Hellblau #CFE3FF, Mintgrün #D3F2D9, Rosa #FFD6E2) mit Akzenten in Dunkelblau #2B3A8F, klare dunkle Konturen, leicht verspielt, heller Hintergrund (#FBFAF6). Ort: das helle Büro der wheresoft GmbH, eines kleinen Softwarehauses. Personen jugendlich bis jung erwachsen, divers, freundlich. Motiv: Zwei große Karten mit Gesichtern: eine Rechnung und ein Kunde mit Haus-Symbol. Die Rechnung hält die Kundenkarte an einem Band und schickt ihr einen kleinen Briefumschlag (Botschaft). Kein Text, keine Buchstaben, keine Ziffern, keine Logos im Bild.",
"format": "16:9, mindestens 1600 × 900 Pixel"
},
"einstiegLsg": [
{
"t": "p",
"x": "**a)** 321 (print setzt keinen Zeilenumbruch, deshalb stehen die Ziffern in einer Zeile). b) Startwert, Bedingung, Veränderung. c) `System.out.println(r1.getRechnungsbetrag());`"
}
]
};
