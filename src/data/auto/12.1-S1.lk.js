window.LEHRKRAFT = window.LEHRKRAFT || {};
window.LEHRKRAFT["12.1-S1"] = {
"auto": true,
"ablauf": [
{
"l": "Vor Beginn",
"m": 5,
"so": "Plenum / Einzelarbeit",
"x": "Arbeitsauftrag erklären, Ruhe für die Klausurschreibenden vereinbaren, Lösungsblätter auslegen."
},
{
"l": "Aufwärmen und Spickzettel",
"m": 15,
"so": "Einzelarbeit / Partnerarbeit",
"x": "In Einzelarbeit."
},
{
"l": "Stationen 1 bis 7",
"m": 60,
"so": "Einzelarbeit / Partnerarbeit",
"x": "In eigenem Tempo, Selbstkontrolle nach jeder Station."
},
{
"l": "Reflexion",
"m": 10,
"so": "Plenum / Einzelarbeit",
"x": "Checkliste ausfüllen, Blatt abgeben oder einheften."
}
],
"qa": [],
"pool": [
{
"id": "12.1-S1-A1",
"afb": "I",
"p": 1,
"type": "open",
"q": "**Vom Code zum Diagramm**. Zeichnen Sie das UML-Klassendiagramm der Klasse Artikel. Denken Sie an die Zeichen + und - und an die Datentypen.",
"loesung": "Erklärung: Die Attribute sind private (Minuszeichen), der Konstruktor und die Methoden sind public (Pluszeichen). Hinter dem Doppelpunkt steht bei den Methoden der Rückgabetyp.",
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
"id": "12.1-S1-A2",
"afb": "I",
"p": 1,
"type": "open",
"q": "**Die Klasse in BlueJ**. Legen Sie ein neues Projekt mit dem Namen training an. Tippen Sie die Klasse Artikel ab und übersetzen Sie sie. Erzeugen Sie per Rechtsklick diese drei Objekte und inspizieren Sie sie. Artikel 1: Lagerverwaltung Basic, 490.0 Euro · Artikel 3: Kassensystem Start, 350.0 Euro · Artikel 4: Schulung (1 Tag), 680.0 Euro ☐ Drei Objekte liegen auf der Objektleiste und die Werte stimmen.\nIhre Lösung:",
"loesung": "Kontrolle am Bildschirm. Texte werden im BlueJ-Dialog in Anführungszeichen eingegeben, Kommazahlen mit Punkt.",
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
"id": "12.1-S1-A3",
"afb": "I",
"p": 1,
"type": "open",
"q": "**Methoden am Objekt**. Rufen Sie am Objekt „Kassensystem Start“ nacheinander auf: getPreis(), dann setPreis mit dem Wert 375.0, dann anzeigen(). Notieren Sie die Ausgabe im Terminal.",
"loesung": "getPreis() zeigt 350.0. Nach setPreis(375.0) gibt anzeigen() aus: `3 Kassensystem Start: 375.0 Euro`",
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
"id": "12.1-S1-A4",
"afb": "I",
"p": 1,
"type": "open",
"q": "**Ausgabe vorhersagen**. Schreiben Sie auf, was das Programm ausgibt. Prüfen Sie danach in BlueJ.",
"loesung": "Erklärung: Der Preis von a2 wird um 25.0 erhöht (350.0 plus 25.0). Die Summe ist 490.0 plus 375.0. Wegen der Klammern wird zuerst gerechnet und dann mit dem Text verkettet.",
"eh": [
{
"p": 1,
"x": "vollständig und fachlich richtig (siehe Lösung)"
}
],
"space": 70,
"auto": true,
"code": "public class Artikelprogramm {\n    public static void main(String[] args) {\n        Artikel a1 = new Artikel(1, \"Lagerverwaltung Basic\", 490.0);\n        Artikel a2 = new Artikel(3, \"Kassensystem Start\", 350.0);\n        a1.anzeigen();\n        a2.setPreis(a2.getPreis() + 25.0);\n        a2.anzeigen();\n        System.out.println(\"Summe: \" + (a1.getPreis() + a2.getPreis()) + \" Euro\");\n    }\n}",
"lines": false
},
{
"id": "12.1-S1-A5",
"afb": "II",
"p": 5,
"type": "open",
"q": "**Die Klasse erweitern**. Die wheresoft GmbH möchte wissen, wie viele Stück eines Artikels im Lager liegen.\na) Ergänzen Sie das Attribut lagerbestand (ganze Zahl).\nb) Erweitern Sie den Konstruktor um einen vierten Parameter für den Lagerbestand.\nc) Schreiben Sie einen Getter und einen Setter für den Lagerbestand.\nd) Schreiben Sie die Methode berechneLagerwert(). Sie gibt den Preis mal den Lagerbestand zurück.\ne) Testen Sie: Der Artikel 6 „Barcode-Scanner“ kostet 129.5 Euro, 4 Stück liegen im Lager. Lagerwert:",
"loesung": "**Test zu e):**\n`Lagerwert: 518.0 Euro`",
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
}
],
"space": 190,
"auto": true,
"lcode": "public class Artikel {\n    private int artikelnummer;\n    private String bezeichnung;\n    private double preis;\n    private int lagerbestand;\n\n    public Artikel(int nummer, String name, double startpreis, int bestand) {\n        this.artikelnummer = nummer;\n        this.bezeichnung = name;\n        this.preis = startpreis;\n        this.lagerbestand = bestand;\n    }\n\n    public double getPreis() {\n        return this.preis;\n    }\n\n    public void setPreis(double neuerPreis) {\n        this.preis = neuerPreis;\n    }\n\n    public int getLagerbestand() {\n        return this.lagerbestand;\n    }\n\n    public void setLagerbestand(int neuerBestand) {\n        this.lagerbestand = neuerBestand;\n    }\n\n    public double berechneLagerwert() {\n        return this.preis * this.lagerbestand;\n    }\n\n    public void anzeigen() {\n        System.out.println(this.artikelnummer + \" \" + this.bezeichnung + \": \" + this.preis + \" Euro\");\n    }\n}\npublic class Lagertest {\n    public static void main(String[] args) {\n        Artikel a6 = new Artikel(6, \"Barcode-Scanner\", 129.5, 4);\n        System.out.println(\"Lagerwert: \" + a6.berechneLagerwert() + \" Euro\");\n    }\n}"
},
{
"id": "12.1-S1-A6",
"afb": "II",
"p": 12,
"type": "open",
"q": "**Fehlersuche**. Die Klasse Lieferant enthält sechs Fehler. Notieren Sie die Zeile und die Korrektur.",
"loesung": "Siehe Lösung im Blatt.",
"eh": [
{
"p": 12,
"x": "vollständig und fachlich richtig (siehe Lösung); Teilpunkte nach Anteil"
}
],
"space": 100,
"auto": true,
"code": "public class Lieferant {\n    private int lieferantennummer;\n    private string firma;\n\n    public void Lieferant(int nummer, String name) {\n        this.lieferantennummer = nummer;\n        this.firma = name\n    }\n\n    public String getFirma() {\n        this.firma;\n    }\n\n    public void setFirma(neueFirma) {\n        this.firma = neueFirma;\n    }\n\n    public int getLieferantennummer() {\n        return this.firma;\n    }\n}",
"lines": false,
"lcode": "public class Lieferant {\n    private int lieferantennummer;\n    private String firma;\n\n    public Lieferant(int nummer, String name) {\n        this.lieferantennummer = nummer;\n        this.firma = name;\n    }\n\n    public String getFirma() {\n        return this.firma;\n    }\n\n    public void setFirma(String neueFirma) {\n        this.firma = neueFirma;\n    }\n\n    public int getLieferantennummer() {\n        return this.lieferantennummer;\n    }\n}"
},
{
"id": "12.1-S1-A7",
"afb": "II",
"p": 4,
"type": "open",
"q": "**Einen Artikel über die Tastatur erfassen**. Schreiben Sie die Klasse Artikelerfassung mit einer main-Methode. Das Programm liest die Artikelnummer (ganze Zahl), die Bezeichnung (Text) und den Preis (Kommazahl) ein. Es erzeugt ein Artikel-Objekt und ruft anzeigen() auf. Denken Sie an die Stolperfalle nach nextInt(). Verwenden Sie die Klasse Artikel vom Spickzettel (mit drei Parametern im Konstruktor) in einem zweiten Projekt oder passen Sie den Aufruf an Ihre erweiterte Klasse an. Ein Programmlauf:\nIhr Code (testen Sie ihn danach in BlueJ):",
"loesung": "Siehe Lösung im Blatt.",
"eh": [
{
"p": 4,
"x": "vollständig und fachlich richtig (siehe Lösung)"
}
],
"space": 70,
"auto": true,
"lcode": "import java.util.Scanner;\n\npublic class Artikelerfassung {\n    public static void main(String[] args) {\n        Scanner scanner = new Scanner(System.in);\n\n        System.out.println(\"Artikelnummer:\");\n        int nummer = scanner.nextInt();\n        scanner.nextLine();                         // Zeilenende wegräumen\n        System.out.println(\"Bezeichnung:\");\n        String bezeichnung = scanner.nextLine();\n        System.out.println(\"Preis in Euro:\");\n        double preis = scanner.nextDouble();\n\n        Artikel artikel = new Artikel(nummer, bezeichnung, preis);\n        artikel.anzeigen();\n        scanner.close();\n    }\n}"
},
{
"id": "12.1-S1-A8",
"afb": "III",
"p": 2,
"type": "open",
"q": "**Eine Methode mit Parametern und Rückgabewert**. Ergänzen Sie in der Klasse Artikelprogramm die Methode berechneRabattpreis. Sie bekommt einen Preis und einen Rabatt in Prozent und gibt den verminderten Preis zurück. Rufen Sie die Methode in der main-Methode für den Artikel a1 mit 10 Prozent Rabatt auf und geben Sie das Ergebnis aus. Ergebnis für a1 (490.0 Euro, 10 Prozent):",
"loesung": "Ergebnis: 441.0. Erklärung: Die Methode ist static, weil sie zur Klasse Artikelprogramm gehört und kein Objekt braucht. Der Preis des Artikels wird mit dem Getter gelesen und als Argument übergeben.",
"eh": [
{
"p": 1,
"x": "vollständig und fachlich richtig (siehe Lösung)"
},
{
"p": 1,
"x": "vollständig und fachlich richtig (siehe Lösung)"
}
],
"space": 100,
"auto": true,
"lcode": "public class Artikelprogramm {\n\n    public static double berechneRabattpreis(double preis, double prozent) {\n        return preis - preis * prozent / 100;\n    }\n\n    public static void main(String[] args) {\n        Artikel a1 = new Artikel(1, \"Lagerverwaltung Basic\", 490.0);\n        double rabattpreis = berechneRabattpreis(a1.getPreis(), 10.0);\n        System.out.println(\"Rabattpreis: \" + rabattpreis + \" Euro\");\n    }\n}"
},
{
"id": "12.1-S1-A9",
"afb": "III",
"p": 5,
"type": "open",
"q": "**Wertetabelle**. Verfolgen Sie die Preise der beiden Objekte.",
"loesung": "**Kontrolle (Preise von a1 und a2 am Ende):**\n`562.0 und 281.0`",
"eh": [
{
"p": 5,
"x": "vollständig und fachlich richtig (siehe Lösung)"
}
],
"space": 70,
"auto": true,
"code": " 1  Artikel a1 = new Artikel(4, \"Schulung (1 Tag)\", 680.0);\n 2  Artikel a2 = new Artikel(5, \"Wartungsvertrag (1 Monat)\", 59.0);\n 3  a2.setPreis(a2.getPreis() * 2);\n 4  a1.setPreis(a1.getPreis() - a2.getPreis());\n 5  a2.setPreis(a1.getPreis() / 2);",
"lines": true,
"lcode": "Artikel a1 = new Artikel(4, \"Schulung (1 Tag)\", 680.0);\nArtikel a2 = new Artikel(5, \"Wartungsvertrag (1 Monat)\", 59.0);\na2.setPreis(a2.getPreis() * 2);\na1.setPreis(a1.getPreis() - a2.getPreis());\na2.setPreis(a1.getPreis() / 2);\nSystem.out.println(a1.getPreis() + \" und \" + a2.getPreis());"
}
],
"ziel": "Die Lernenden, die nicht an der Klausur teilnehmen, wiederholen selbstständig die Inhalte der Blätter M01 bis M09 an der neuen Klasse Artikel und schätzen ihren Lernstand ein.",
"kopien": "Blatt S1 für alle Nichtschreibenden. Diese Lösungsseiten dreimal zum Auslegen (ohne die Lehrkraft-Notiz) oder als Datei in Moodle.",
"vorbereitung": "Sitzordnung so wählen, dass die drei Klausurschreibenden ohne Blick auf Bildschirme sitzen. Die Klausur dauert 135 Minuten. Sie beginnt deshalb vor der Doppelstunde oder läuft danach weiter [ANNAHME].",
"hinweise": [
"**Hinweis:** Die Checkliste der Reflexion eignet sich als Rückmeldung für die sonstige Mitarbeit."
]
};
