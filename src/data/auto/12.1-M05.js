window.CONTENT = window.CONTENT || {};
window.CONTENT["12.1-M05"] = {
"auto": true,
"situation": "Die Klasse Rechnung ist bisher nur ein Bauplan. Die wheresoft GmbH hat aber echte Rechnungen: Nummer 1001 an die Bäckerei Sonnenschein über 150,00 Euro, Nummer 1002 an Zweirad Kettenblatt über 89,50 Euro. Aus dem Bauplan sollen jetzt einzelne Rechnungen entstehen.",
"ziel": "Am Ende der Stunde können Sie einen Konstruktor schreiben und damit Objekte erzeugen – per Mausklick in BlueJ und im Programmcode.",
"einstieg": [
{
"id": "a",
"type": "open",
"lbl": "a",
"q": "Nennen Sie die vier Schritte beim Scanner in der richtigen Reihenfolge."
},
{
"id": "b",
"type": "field",
"lbl": "b",
"q": "Welche Scanner-Methode liest eine Kommazahl ein?",
"accept": [
"nextDouble"
]
},
{
"id": "c",
"type": "field",
"lbl": "c",
"q": "Ergänzen Sie: Eine Klasse ist der                            , ein Objekt ist ein konkretes                            .",
"accept": [
"Bauplan, Exemplar"
]
}
],
"info": [
{
"title": "Vom Bauplan zum Objekt",
"blocks": [
{
"t": "p",
"x": "Stellen Sie sich die Klasse als Rezept vor und jedes Objekt als einen Kuchen, der nach diesem Rezept gebacken wurde. Das Rezept gibt es einmal. Kuchen können beliebig viele entstehen, jeder mit eigenen Zutatenmengen. Genauso gibt es die Klasse Rechnung einmal, aber viele Rechnungs-Objekte mit eigenen Attributwerten."
},
{
"t": "pic",
"src": "img/doc/12.1-M05-2.png",
"alt": "Abbildung 2 zu 12.1-M05",
"key": "P2"
}
]
},
{
"title": "Der Konstruktor",
"blocks": [
{
"t": "p",
"x": "Der Konstruktor ist ein besonderer Baustein der Klasse. Er wird automatisch ausgeführt, wenn ein neues Objekt entsteht, und gibt den Attributen ihre Anfangswerte."
},
{
"t": "code",
"code": "public class Rechnung {\n    private int rechnungsnummer;\n    private String empfaenger;\n    private double rechnungsbetrag;\n    private boolean bezahlt;\n\n    // Konstruktor: Er heißt genauso wie die Klasse.\n    public Rechnung(int nummer, String name, double betrag) {\n        this.rechnungsnummer = nummer;    // Wert des Parameters ins Attribut speichern\n        this.empfaenger = name;\n        this.rechnungsbetrag = betrag;\n        this.bezahlt = false;             // eine neue Rechnung ist noch nicht bezahlt\n    }\n\n    public static void main(String[] args) {\n        // zwei Objekte erzeugen\n        Rechnung r1 = new Rechnung(1001, \"Bäckerei Sonnenschein\", 150.0);\n        Rechnung r2 = new Rechnung(1002, \"Zweirad Kettenblatt\", 89.5);\n\n        // die Objekte verwenden\n        System.out.println(\"Rechnung \" + r1.rechnungsnummer + \" an \" + r1.empfaenger);\n        System.out.println(\"Betrag: \" + r1.rechnungsbetrag + \" Euro\");\n        System.out.println(\"Rechnung \" + r2.rechnungsnummer + \" an \" + r2.empfaenger);\n        System.out.println(\"Betrag: \" + r2.rechnungsbetrag + \" Euro\");\n    }\n}",
"out": "Rechnung 1001 an Bäckerei Sonnenschein\nBetrag: 150.0 Euro\nRechnung 1002 an Zweirad Kettenblatt\nBetrag: 89.5 Euro"
},
{
"t": "p",
"x": "**Der Konstruktor:**"
},
{
"t": "ul",
"items": [
"Er heißt genauso wie die Klasse: `Rechnung`.",
"Er hat keinen Rückgabetyp. Vor dem Namen steht auch nicht das Wort void.",
"In den runden Klammern stehen die **Parameter**: jeweils Datentyp und Name, getrennt durch Kommas.",
"`this` bedeutet „dieses Objekt“. `this.empfaenger = name;` heißt: Speichere den Wert von name im Attribut empfaenger dieses Objekts."
]
},
{
"t": "p",
"x": "**Der Aufruf:**"
},
{
"t": "ul",
"items": [
"`new Rechnung(1001, \"Bäckerei Sonnenschein\", 150.0)` erzeugt ein neues Objekt und ruft den Konstruktor auf.",
"Die Werte müssen in derselben Reihenfolge und mit demselben Datentyp stehen wie die Parameter.",
"`Rechnung r1 = …` speichert das neue Objekt in der Variablen r1. Der Datentyp der Variablen ist die Klasse.",
"`r1.empfaenger` lesen Sie als „der Empfänger von r1“. Der Punkt verbindet das Objekt mit seinem Attribut."
]
},
{
"t": "box",
"kind": "merke",
"x": "Ein Objekt entsteht mit dem Schlüsselwort **new** und dem Aufruf des Konstruktors. Der Konstruktor heißt wie die Klasse, hat keinen Rückgabetyp und gibt den Attributen ihre Anfangswerte."
},
{
"t": "box",
"kind": "achtung",
"x": "Die main-Methode steht hier in der Klasse Rechnung. Nur deshalb darf sie direkt auf die privaten Attribute zugreifen. Aus einer anderen Klasse heraus ist das verboten. Wie der Zugriff dann funktioniert, lernen Sie auf Blatt M09 (Getter und Setter)."
}
]
},
{
"title": "Objekte in BlueJ per Mausklick erzeugen",
"blocks": [
{
"t": "box",
"kind": "bluej",
"x": "1. Übersetzen Sie die Klasse Rechnung.",
"items": [
"2. Rechtsklick auf den Kasten Rechnung. Wählen Sie `new Rechnung(int nummer, String name, double betrag)`.",
"3. Im Dialog steht oben der Name des Objekts (zum Beispiel rechnung1). Tragen Sie darunter die drei Werte ein. Texte stehen in Anführungszeichen: `\"Bäckerei Sonnenschein\"`. Kommazahlen schreiben Sie mit Punkt: `150.0`.",
"4. Nach OK erscheint das Objekt als roter Kasten auf der Objektleiste.",
"5. Rechtsklick auf den roten Kasten und **Inspizieren** zeigt die Attributwerte dieses Objekts."
]
}
]
},
{
"title": "Häufige Fehler",
"blocks": [
{
"t": "ul",
"items": [
"**Falsche Anzahl:** `new Rechnung(1001, \"Bäckerei Sonnenschein\")` – der Konstruktor erwartet drei Werte.",
"**new vergessen:** `Rechnung r = Rechnung(1001, \"Bäckerei Sonnenschein\", 150.0);`",
"**Falsche Reihenfolge:** `new Rechnung(\"Bäckerei Sonnenschein\", 1001, 150.0)` – an erster Stelle wird eine ganze Zahl erwartet."
]
},
{
"t": "box",
"kind": "achtung",
"x": "Sobald eine Klasse einen eigenen Konstruktor mit Parametern hat, funktioniert `new Rechnung()` ohne Werte nicht mehr."
}
]
}
],
"aufgaben": [
{
"id": "A1",
"nr": "1",
"tier": "basis",
"title": "Lückentext",
"x": "Setzen Sie die Wörter ein: Anfangswerte, Bauplan, Klasse, Konstruktor, new, Objekt, Parameter.",
"items": [
{
"id": "s1",
"type": "show",
"blocks": [
{
"t": "p",
"x": "Eine Klasse ist der                       für Objekte. Mit dem Schlüsselwort                       wird ein neues                       erzeugt. Dabei wird automatisch der                       ausgeführt. Er heißt genauso wie die                      . In seinen runden Klammern stehen die                      . Der Konstruktor gibt den Attributen ihre                      ."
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
"x": "Bauplan – new – Objekt – Konstruktor – Klasse – Parameter – Anfangswerte."
}
]
},
{
"id": "A2",
"nr": "2",
"tier": "basis",
"title": "Objektkarte ausfüllen",
"x": "Im Programm steht die Zeile `Rechnung r3 = new Rechnung(1003, \"Blumenhaus Tulpe\", 420.0);`. Tragen Sie ein, welche Werte das neue Objekt hat.",
"items": [
{
"id": "a",
"type": "field",
"lbl": "a",
"q": "Name des Objekts:",
"sol": "r3",
"accept": [
"r3"
]
},
{
"id": "b",
"type": "field",
"lbl": "b",
"q": "rechnungsnummer =",
"sol": "1003",
"num": 1003.0
},
{
"id": "c",
"type": "field",
"lbl": "c",
"q": "empfaenger =",
"sol": "\"Blumenhaus Tulpe\"",
"accept": [
"\"Blumenhaus Tulpe\""
]
},
{
"id": "d",
"type": "field",
"lbl": "d",
"q": "rechnungsbetrag =",
"sol": "420.0",
"num": 420.0
},
{
"id": "e",
"type": "field",
"lbl": "e",
"q": "bezahlt =",
"sol": "false. Erklärung: Die drei Werte werden in der Reihenfolge der Parameter übergeben. Das Attribut bezahlt wird im Konstruktor immer auf false gesetzt.",
"accept": [
"false",
"falsch",
"false",
"f"
]
}
],
"solution": [
{
"t": "p",
"x": "a) r3, b) 1003, c) \"Blumenhaus Tulpe\", d) 420.0, e) false. Erklärung: Die drei Werte werden in der Reihenfolge der Parameter übergeben. Das Attribut bezahlt wird im Konstruktor immer auf false gesetzt."
}
]
},
{
"id": "A3",
"nr": "3",
"tier": "basis",
"title": "Objekte in BlueJ erzeugen",
"x": "Ergänzen Sie Ihre Klasse Rechnung um den Konstruktor (noch ohne main-Methode). Erzeugen Sie per Rechtsklick zwei Objekte mit den Werten aus der Situation oben. Haken Sie ab.",
"items": [
{
"id": "s1",
"type": "show",
"blocks": [
{
"t": "p",
"x": "☐ Der Konstruktor ist eingetippt und die Klasse ist übersetzt."
}
]
},
{
"id": "s2",
"type": "show",
"blocks": [
{
"t": "p",
"x": "☐ Auf der Objektleiste liegen zwei rote Kästen."
}
]
},
{
"id": "s3",
"type": "show",
"blocks": [
{
"t": "p",
"x": "☐ Ich habe beide Objekte inspiziert. Die Werte stimmen."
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
"x": "Kontrolle am Bildschirm. Auf der Objektleiste liegen zwei rote Kästen. Inspizieren zeigt 1001, \"Bäckerei Sonnenschein\", 150.0, false und 1002, \"Zweirad Kettenblatt\", 89.5, false."
}
]
},
{
"id": "A4",
"nr": "4",
"tier": "standard",
"title": "Fehlersuche",
"x": "Die Klasse Rechnung hat den Konstruktor aus dem Informationsteil. Welche der sechs Zeilen sind fehlerhaft? Beschreiben Sie jeweils den Fehler. Eine Zeile ist richtig.",
"items": [
{
"id": "s1",
"type": "show",
"blocks": [
{
"t": "code",
"code": "A   Rechnung r4 = new Rechnung(1004, \"Autohaus Rheinblick\");\nB   Rechnung r5 = Rechnung(1005, \"Getränke Quelle\", 75.0);\nC   Rechnung r6 = new Rechnung(\"Buchhandlung Lesezeit\", 1006, 39.5);\nD   Rechnung r7 = new Rechnung(1007, \"Möbelwerk Eiche\", 1250.0);\nE   Rechnung r8 = new Rechnung(1008, Café Morgenrot, 18.5);\nF   Rechnung r9 = new Rechnung(1009, \"Café Morgenrot\", 18,5);"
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
"t": "ul",
"items": [
"A: Fehler. Es werden nur zwei Werte übergeben, der Konstruktor erwartet drei.",
"B: Fehler. Das Schlüsselwort new fehlt.",
"C: Fehler. Die Reihenfolge stimmt nicht. An erster Stelle wird eine ganze Zahl erwartet, an zweiter ein Text.",
"D: Richtig.",
"E: Fehler. Der Text steht nicht in Anführungszeichen.",
"F: Fehler. Im Code steht bei Kommazahlen ein Punkt. Java liest 18,5 als zwei Werte (18 und 5) und findet deshalb vier statt drei Werte."
]
}
]
},
{
"id": "A5",
"nr": "5",
"tier": "standard",
"title": "Lückencode",
"x": "Ergänzen Sie den Konstruktor der Klasse Kunde.",
"items": [
{
"id": "s1",
"type": "gaps",
"code": "public class Kunde {\n    private int kundennummer;\n    private String firma;\n    private String ort;\n\n    public ⟦⟧(int nummer, String firmenname, ⟦⟧ wohnort) {\n        this.kundennummer = ⟦⟧;\n        this.⟦⟧ = firmenname;\n        this.ort = ⟦⟧;\n    }\n}",
"gaps": [
[
"Kunde"
],
[
"String"
],
[
"nummer"
],
[
"firma"
],
[
"wohnort"
]
]
}
],
"solution": [
{
"t": "p",
"x": "*Gemeinsame Lösung für die Aufgaben 5, 6."
},
{
"t": "p",
"x": "Die Lücken der Reihe nach: Kunde, String, nummer, firma, wohnort."
},
{
"t": "code",
"code": "public class Kunde {\n    private int kundennummer;\n    private String firma;\n    private String ort;\n\n    public Kunde(int nummer, String firmenname, String wohnort) {\n        this.kundennummer = nummer;\n        this.firma = firmenname;\n        this.ort = wohnort;\n    }\n\n    public static void main(String[] args) {\n        Kunde k1 = new Kunde(101, \"Bäckerei Sonnenschein\", \"Köln\");\n        Kunde k2 = new Kunde(102, \"Zweirad Kettenblatt\", \"Dortmund\");\n\n        System.out.println(\"Kunde \" + k1.kundennummer + \": \" + k1.firma + \" aus \" + k1.ort);\n        System.out.println(\"Kunde \" + k2.kundennummer + \": \" + k2.firma + \" aus \" + k2.ort);\n    }\n}",
"out": "Kunde 101: Bäckerei Sonnenschein aus Köln\nKunde 102: Zweirad Kettenblatt aus Dortmund"
},
{
"t": "p",
"x": "Erklärung: Der Konstruktor heißt wie die Klasse. Links vom Gleichheitszeichen steht das Attribut mit this, rechts der Parameter."
}
]
},
{
"id": "A6",
"nr": "6",
"tier": "standard",
"title": "Zwei Kunden im Programm",
"x": "Tippen Sie die Klasse Kunde aus Aufgabe 5 in BlueJ ein. Ergänzen Sie eine main-Methode in der Klasse Kunde. Erzeugen Sie darin die Kunden 101 „Bäckerei Sonnenschein“ aus Köln und 102 „Zweirad Kettenblatt“ aus Dortmund. Geben Sie für jeden Kunden eine Zeile aus, zum Beispiel:",
"items": [
{
"id": "s1",
"type": "show",
"blocks": [
{
"t": "out",
"x": "Kunde 101: Bäckerei Sonnenschein aus Köln"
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
"x": "*Gemeinsame Lösung für die Aufgaben 5, 6."
},
{
"t": "p",
"x": "Die Lücken der Reihe nach: Kunde, String, nummer, firma, wohnort."
},
{
"t": "code",
"code": "public class Kunde {\n    private int kundennummer;\n    private String firma;\n    private String ort;\n\n    public Kunde(int nummer, String firmenname, String wohnort) {\n        this.kundennummer = nummer;\n        this.firma = firmenname;\n        this.ort = wohnort;\n    }\n\n    public static void main(String[] args) {\n        Kunde k1 = new Kunde(101, \"Bäckerei Sonnenschein\", \"Köln\");\n        Kunde k2 = new Kunde(102, \"Zweirad Kettenblatt\", \"Dortmund\");\n\n        System.out.println(\"Kunde \" + k1.kundennummer + \": \" + k1.firma + \" aus \" + k1.ort);\n        System.out.println(\"Kunde \" + k2.kundennummer + \": \" + k2.firma + \" aus \" + k2.ort);\n    }\n}",
"out": "Kunde 101: Bäckerei Sonnenschein aus Köln\nKunde 102: Zweirad Kettenblatt aus Dortmund"
},
{
"t": "p",
"x": "Erklärung: Der Konstruktor heißt wie die Klasse. Links vom Gleichheitszeichen steht das Attribut mit this, rechts der Parameter."
}
]
},
{
"id": "A7",
"nr": "7",
"tier": "experte",
"title": "Ein zweiter Konstruktor",
"x": "Manchmal steht der Betrag einer Rechnung noch nicht fest. Ergänzen Sie in der Klasse Rechnung einen zweiten Konstruktor mit nur zwei Parametern (Nummer und Name). Er setzt den Rechnungsbetrag auf 0.0. Zwei Konstruktoren mit unterschiedlichen Parametern in einer Klasse nennt man **Überladen**.",
"items": [
{
"id": "a",
"type": "open",
"lbl": "a",
"q": "Schreiben Sie den zweiten Konstruktor auf."
},
{
"id": "b",
"type": "open",
"lbl": "b",
"q": "Welcher Konstruktor wird bei `new Rechnung(1010, \"Blumenhaus Tulpe\")` ausgeführt? Woran erkennt Java das?"
}
],
"solution": [
{
"t": "p",
"x": "a)"
},
{
"t": "code",
"code": "public class Rechnung {\n    private int rechnungsnummer;\n    private String empfaenger;\n    private double rechnungsbetrag;\n    private boolean bezahlt;\n\n    public Rechnung(int nummer, String name, double betrag) {\n        this.rechnungsnummer = nummer;\n        this.empfaenger = name;\n        this.rechnungsbetrag = betrag;\n        this.bezahlt = false;\n    }\n\n    // zweiter Konstruktor mit nur zwei Parametern\n    public Rechnung(int nummer, String name) {\n        this.rechnungsnummer = nummer;\n        this.empfaenger = name;\n        this.rechnungsbetrag = 0.0;\n        this.bezahlt = false;\n    }\n\n    public static void main(String[] args) {\n        Rechnung r10 = new Rechnung(1010, \"Blumenhaus Tulpe\");\n        System.out.println(\"Rechnung \" + r10.rechnungsnummer + \" an \" + r10.empfaenger);\n        System.out.println(\"Betrag: \" + r10.rechnungsbetrag + \" Euro\");\n    }\n}",
"out": "Rechnung 1010 an Blumenhaus Tulpe\nBetrag: 0.0 Euro"
},
{
"t": "p",
"x": "**b)** Der zweite Konstruktor wird ausgeführt. Java erkennt das an der Anzahl und den Datentypen der übergebenen Werte: eine ganze Zahl und ein Text."
}
]
},
{
"id": "A8",
"nr": "8",
"tier": "experte",
"title": "Was passiert ohne this?",
"x": "Jemand hat den Konstruktor so geschrieben. Die Parameter heißen genauso wie die Attribute.",
"items": [
{
"id": "s1",
"type": "show",
"blocks": [
{
"t": "code",
"code": "public Rechnung(int rechnungsnummer, String empfaenger, double rechnungsbetrag) {\n    rechnungsnummer = rechnungsnummer;\n    empfaenger = empfaenger;\n    rechnungsbetrag = rechnungsbetrag;\n}"
}
]
},
{
"id": "a",
"type": "open",
"lbl": "a",
"q": "Probieren Sie es in BlueJ aus: Erzeugen Sie ein Objekt mit den Werten 1001, \"Bäckerei Sonnenschein\", 150.0 und inspizieren Sie es. Notieren Sie die Attributwerte."
},
{
"id": "b",
"type": "open",
"lbl": "b",
"q": "Erklären Sie das Ergebnis und korrigieren Sie den Konstruktor."
}
],
"solution": [
{
"t": "p",
"x": "a)"
},
{
"t": "code",
"code": "public class Rechnung {\n    private int rechnungsnummer;\n    private String empfaenger;\n    private double rechnungsbetrag;\n\n    public Rechnung(int rechnungsnummer, String empfaenger, double rechnungsbetrag) {\n        rechnungsnummer = rechnungsnummer;\n        empfaenger = empfaenger;\n        rechnungsbetrag = rechnungsbetrag;\n    }\n\n    public static void main(String[] args) {\n        Rechnung r1 = new Rechnung(1001, \"Bäckerei Sonnenschein\", 150.0);\n        System.out.println(r1.rechnungsnummer + \" / \" + r1.empfaenger + \" / \" + r1.rechnungsbetrag);\n    }\n}"
},
{
"t": "p",
"x": "**Ausgabe der Attributwerte:**\n`0 / null / 0.0`"
},
{
"t": "p",
"x": "**b)** Die Attribute behalten ihre Standardwerte 0, null und 0.0. Ohne this meint der Name innerhalb des Konstruktors den Parameter. Der Parameter wird also sich selbst zugewiesen, das Attribut bleibt unberührt. Korrektur: `this.rechnungsnummer = rechnungsnummer;` und entsprechend `this.empfaenger = empfaenger;` sowie `this.rechnungsbetrag = rechnungsbetrag;`."
}
]
}
],
"reflexion": {
"q": "Was fiel Ihnen leichter: Objekte per Mausklick in BlueJ zu erzeugen oder im Programmcode mit new? Was ist der Vorteil des Programmcodes?",
"a": "Individuelle Lösung. Vorteil des Programmcodes: Die Objekte werden bei jedem Start automatisch wieder erzeugt. Per Mausklick erzeugte Objekte verschwinden beim nächsten Übersetzen."
},
"bild": {
"id": "IMG-12.1-M05-01",
"alt": "Eine Stempelmaschine mit einem Bauplan an der Seite presst aus leeren Formularen zwei verschiedene, ausgefüllte Rechnungen (Konstruktor erzeugt Objekte).",
"prompt": "Flache Vektor-Illustration im freundlichen Lehrbuchstil, Pastellfarben (Gelb #FFF1A8, Hellblau #CFE3FF, Mintgrün #D3F2D9, Rosa #FFD6E2) mit Akzenten in Dunkelblau #2B3A8F, klare dunkle Konturen, leicht verspielt, heller Hintergrund (#FBFAF6). Ort: das helle Büro der wheresoft GmbH, eines kleinen Softwarehauses. Personen jugendlich bis jung erwachsen, divers, freundlich. Motiv: Eine Stempelmaschine mit einem Bauplan an der Seite presst aus leeren Formularen zwei verschiedene, ausgefüllte Rechnungen (Konstruktor erzeugt Objekte). Kein Text, keine Buchstaben, keine Ziffern, keine Logos im Bild.",
"format": "16:9, mindestens 1600 × 900 Pixel"
},
"einstiegLsg": [
{
"t": "p",
"x": "**a)** Importieren, Scanner-Objekt erzeugen, einlesen und speichern, schließen. b) nextDouble(). c) Bauplan, Exemplar."
}
]
};
