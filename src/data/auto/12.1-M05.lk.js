window.LEHRKRAFT = window.LEHRKRAFT || {};
window.LEHRKRAFT["12.1-M05"] = {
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
"x": "Rezept und Kuchen, Bild mit Klasse und zwei Objekten, Konstruktor Zeile für Zeile, danach in BlueJ zwei Objekte per Rechtsklick erzeugen und inspizieren."
},
{
"l": "Arbeitsphase",
"m": 40,
"so": "Einzelarbeit / Partnerarbeit",
"x": "Basis (Aufgabe 3 am Rechner), dann Standard."
},
{
"l": "Sicherung und Reflexion",
"m": 15,
"so": "Plenum",
"x": "Aufgabe 4 gemeinsam, Fehlermeldungen in BlueJ zeigen."
}
],
"qa": [],
"pool": [
{
"id": "12.1-M05-A1",
"afb": "I",
"p": 1,
"type": "open",
"q": "**Lückentext**. Setzen Sie die Wörter ein: Anfangswerte, Bauplan, Klasse, Konstruktor, new, Objekt, Parameter. Eine Klasse ist der                       für Objekte. Mit dem Schlüsselwort                       wird ein neues                       erzeugt. Dabei wird automatisch der                       ausgeführt. Er heißt genauso wie die                      . In seinen runden Klammern stehen die                      . Der Konstruktor gibt den Attributen ihre                      .\nIhre Lösung:",
"loesung": "Bauplan – new – Objekt – Konstruktor – Klasse – Parameter – Anfangswerte.",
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
"id": "12.1-M05-A2",
"afb": "I",
"p": 5,
"type": "open",
"q": "**Objektkarte ausfüllen**. Im Programm steht die Zeile `Rechnung r3 = new Rechnung(1003, \"Blumenhaus Tulpe\", 420.0);`. Tragen Sie ein, welche Werte das neue Objekt hat.\na) Name des Objekts:\nb) rechnungsnummer =\nc) empfaenger =\nd) rechnungsbetrag =\ne) bezahlt =",
"loesung": "a) r3, b) 1003, c) \"Blumenhaus Tulpe\", d) 420.0, e) false. Erklärung: Die drei Werte werden in der Reihenfolge der Parameter übergeben. Das Attribut bezahlt wird im Konstruktor immer auf false gesetzt.",
"eh": [
{
"p": 1,
"x": "a) r3"
},
{
"p": 1,
"x": "b) 1003"
},
{
"p": 1,
"x": "c) \"Blumenhaus Tulpe\""
},
{
"p": 1,
"x": "d) 420.0"
},
{
"p": 1,
"x": "e) false. Erklärung: Die drei Werte werden in der Reihenfolge der Parameter übergeben. Das Attribut bezahlt wird im Konstruktor immer auf false gesetzt."
}
],
"space": 190,
"auto": true
},
{
"id": "12.1-M05-A3",
"afb": "I",
"p": 4,
"type": "open",
"q": "**Objekte in BlueJ erzeugen**. Ergänzen Sie Ihre Klasse Rechnung um den Konstruktor (noch ohne main-Methode). Erzeugen Sie per Rechtsklick zwei Objekte mit den Werten aus der Situation oben. Haken Sie ab. ☐ Der Konstruktor ist eingetippt und die Klasse ist übersetzt. ☐ Auf der Objektleiste liegen zwei rote Kästen. ☐ Ich habe beide Objekte inspiziert. Die Werte stimmen.\nIhr Code (testen Sie ihn danach in BlueJ):",
"loesung": "Kontrolle am Bildschirm. Auf der Objektleiste liegen zwei rote Kästen. Inspizieren zeigt 1001, \"Bäckerei Sonnenschein\", 150.0, false und 1002, \"Zweirad Kettenblatt\", 89.5, false.",
"eh": [
{
"p": 4,
"x": "vollständig und fachlich richtig (siehe Lösung)"
}
],
"space": 70,
"auto": true
},
{
"id": "12.1-M05-A4",
"afb": "II",
"p": 1,
"type": "open",
"q": "**Fehlersuche**. Die Klasse Rechnung hat den Konstruktor aus dem Informationsteil. Welche der sechs Zeilen sind fehlerhaft? Beschreiben Sie jeweils den Fehler. Eine Zeile ist richtig.",
"loesung": "Siehe Lösung im Blatt.",
"eh": [
{
"p": 1,
"x": "vollständig und fachlich richtig (siehe Lösung)"
}
],
"space": 70,
"auto": true,
"code": "A   Rechnung r4 = new Rechnung(1004, \"Autohaus Rheinblick\");\nB   Rechnung r5 = Rechnung(1005, \"Getränke Quelle\", 75.0);\nC   Rechnung r6 = new Rechnung(\"Buchhandlung Lesezeit\", 1006, 39.5);\nD   Rechnung r7 = new Rechnung(1007, \"Möbelwerk Eiche\", 1250.0);\nE   Rechnung r8 = new Rechnung(1008, Café Morgenrot, 18.5);\nF   Rechnung r9 = new Rechnung(1009, \"Café Morgenrot\", 18,5);",
"lines": false
},
{
"id": "12.1-M05-A5",
"afb": "II",
"p": 2,
"type": "open",
"q": "**Lückencode**. Ergänzen Sie den Konstruktor der Klasse Kunde.",
"loesung": "*Gemeinsame Lösung für die Aufgaben 5, 6. Die Lücken der Reihe nach: Kunde, String, nummer, firma, wohnort. Erklärung: Der Konstruktor heißt wie die Klasse. Links vom Gleichheitszeichen steht das Attribut mit this, rechts der Parameter.",
"eh": [
{
"p": 2,
"x": "vollständig und fachlich richtig (siehe Lösung)"
}
],
"space": 70,
"auto": true,
"code": "public class Kunde {\n    private int kundennummer;\n    private String firma;\n    private String ort;\n\n    public _____(int nummer, String firmenname, _____ wohnort) {\n        this.kundennummer = _____;\n        this._____ = firmenname;\n        this.ort = _____;\n    }\n}",
"lines": false,
"lcode": "public class Kunde {\n    private int kundennummer;\n    private String firma;\n    private String ort;\n\n    public Kunde(int nummer, String firmenname, String wohnort) {\n        this.kundennummer = nummer;\n        this.firma = firmenname;\n        this.ort = wohnort;\n    }\n\n    public static void main(String[] args) {\n        Kunde k1 = new Kunde(101, \"Bäckerei Sonnenschein\", \"Köln\");\n        Kunde k2 = new Kunde(102, \"Zweirad Kettenblatt\", \"Dortmund\");\n\n        System.out.println(\"Kunde \" + k1.kundennummer + \": \" + k1.firma + \" aus \" + k1.ort);\n        System.out.println(\"Kunde \" + k2.kundennummer + \": \" + k2.firma + \" aus \" + k2.ort);\n    }\n}"
},
{
"id": "12.1-M05-A6",
"afb": "II",
"p": 4,
"type": "open",
"q": "**Zwei Kunden im Programm**. Tippen Sie die Klasse Kunde aus Aufgabe 5 in BlueJ ein. Ergänzen Sie eine main-Methode in der Klasse Kunde. Erzeugen Sie darin die Kunden 101 „Bäckerei Sonnenschein“ aus Köln und 102 „Zweirad Kettenblatt“ aus Dortmund. Geben Sie für jeden Kunden eine Zeile aus, zum Beispiel:\nIhr Code (testen Sie ihn danach in BlueJ):",
"loesung": "*Gemeinsame Lösung für die Aufgaben 5, 6. Die Lücken der Reihe nach: Kunde, String, nummer, firma, wohnort. Erklärung: Der Konstruktor heißt wie die Klasse. Links vom Gleichheitszeichen steht das Attribut mit this, rechts der Parameter.",
"eh": [
{
"p": 4,
"x": "vollständig und fachlich richtig (siehe Lösung)"
}
],
"space": 70,
"auto": true,
"lcode": "public class Kunde {\n    private int kundennummer;\n    private String firma;\n    private String ort;\n\n    public Kunde(int nummer, String firmenname, String wohnort) {\n        this.kundennummer = nummer;\n        this.firma = firmenname;\n        this.ort = wohnort;\n    }\n\n    public static void main(String[] args) {\n        Kunde k1 = new Kunde(101, \"Bäckerei Sonnenschein\", \"Köln\");\n        Kunde k2 = new Kunde(102, \"Zweirad Kettenblatt\", \"Dortmund\");\n\n        System.out.println(\"Kunde \" + k1.kundennummer + \": \" + k1.firma + \" aus \" + k1.ort);\n        System.out.println(\"Kunde \" + k2.kundennummer + \": \" + k2.firma + \" aus \" + k2.ort);\n    }\n}"
},
{
"id": "12.1-M05-A7",
"afb": "III",
"p": 2,
"type": "open",
"q": "**Ein zweiter Konstruktor**. Manchmal steht der Betrag einer Rechnung noch nicht fest. Ergänzen Sie in der Klasse Rechnung einen zweiten Konstruktor mit nur zwei Parametern (Nummer und Name). Er setzt den Rechnungsbetrag auf 0.0. Zwei Konstruktoren mit unterschiedlichen Parametern in einer Klasse nennt man **Überladen**.\na) Schreiben Sie den zweiten Konstruktor auf.\nb) Welcher Konstruktor wird bei `new Rechnung(1010, \"Blumenhaus Tulpe\")` ausgeführt? Woran erkennt Java das?",
"loesung": "a) **b)** Der zweite Konstruktor wird ausgeführt. Java erkennt das an der Anzahl und den Datentypen der übergebenen Werte: eine ganze Zahl und ein Text.",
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
"lcode": "public class Rechnung {\n    private int rechnungsnummer;\n    private String empfaenger;\n    private double rechnungsbetrag;\n    private boolean bezahlt;\n\n    public Rechnung(int nummer, String name, double betrag) {\n        this.rechnungsnummer = nummer;\n        this.empfaenger = name;\n        this.rechnungsbetrag = betrag;\n        this.bezahlt = false;\n    }\n\n    // zweiter Konstruktor mit nur zwei Parametern\n    public Rechnung(int nummer, String name) {\n        this.rechnungsnummer = nummer;\n        this.empfaenger = name;\n        this.rechnungsbetrag = 0.0;\n        this.bezahlt = false;\n    }\n\n    public static void main(String[] args) {\n        Rechnung r10 = new Rechnung(1010, \"Blumenhaus Tulpe\");\n        System.out.println(\"Rechnung \" + r10.rechnungsnummer + \" an \" + r10.empfaenger);\n        System.out.println(\"Betrag: \" + r10.rechnungsbetrag + \" Euro\");\n    }\n}"
},
{
"id": "12.1-M05-A8",
"afb": "III",
"p": 2,
"type": "open",
"q": "**Was passiert ohne this?**. Jemand hat den Konstruktor so geschrieben. Die Parameter heißen genauso wie die Attribute.\na) Probieren Sie es in BlueJ aus: Erzeugen Sie ein Objekt mit den Werten 1001, \"Bäckerei Sonnenschein\", 150.0 und inspizieren Sie es. Notieren Sie die Attributwerte.\nb) Erklären Sie das Ergebnis und korrigieren Sie den Konstruktor.",
"loesung": "a) **Ausgabe der Attributwerte:**\n`0 / null / 0.0` **b)** Die Attribute behalten ihre Standardwerte 0, null und 0.0. Ohne this meint der Name innerhalb des Konstruktors den Parameter. Der Parameter wird also sich selbst zugewiesen, das Attribut bleibt unberührt. Korrektur: `this.rechnungsnummer = rechnungsnummer;` und entsprechend `this.empfaenger = empfaenger;` sowie `this.rechnungsbetrag = rechnungsbetrag;`.",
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
"code": "public Rechnung(int rechnungsnummer, String empfaenger, double rechnungsbetrag) {\n    rechnungsnummer = rechnungsnummer;\n    empfaenger = empfaenger;\n    rechnungsbetrag = rechnungsbetrag;\n}",
"lines": false,
"lcode": "public class Rechnung {\n    private int rechnungsnummer;\n    private String empfaenger;\n    private double rechnungsbetrag;\n\n    public Rechnung(int rechnungsnummer, String empfaenger, double rechnungsbetrag) {\n        rechnungsnummer = rechnungsnummer;\n        empfaenger = empfaenger;\n        rechnungsbetrag = rechnungsbetrag;\n    }\n\n    public static void main(String[] args) {\n        Rechnung r1 = new Rechnung(1001, \"Bäckerei Sonnenschein\", 150.0);\n        System.out.println(r1.rechnungsnummer + \" / \" + r1.empfaenger + \" / \" + r1.rechnungsbetrag);\n    }\n}"
}
],
"ziel": "Die Lernenden schreiben einen Konstruktor mit Parametern, erzeugen Objekte in BlueJ per Mausklick und im Code mit new und lesen die Attributwerte eines Objekts.",
"kopien": "Blatt M05 für alle.",
"vorbereitung": "Klasse Rechnung mit den vier Attributen aus M02 muss vorhanden sein.",
"stolpersteine": "Im BlueJ-Dialog fehlen die Anführungszeichen um den Text. Kommazahl wird mit Komma eingegeben."
};
