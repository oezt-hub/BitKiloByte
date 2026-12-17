window.CONTENT = window.CONTENT || {};
window.CONTENT["12.1-S1"] = {
"auto": true,
"situation": "Heute schreiben einige aus dem Kurs die Klausur. Sie arbeiten in dieser Doppelstunde selbstständig und leise an diesem Trainingsparcours. Die wheresoft GmbH braucht für ihr Programm eine weitere Klasse: die Klasse Artikel für Software, Geräte und Schulungen.",
"ziel": "Am Ende der Doppelstunde haben Sie alle Grundlagen der letzten Wochen einmal selbst angewendet und wissen, was Sie sicher können und wo Sie noch üben müssen.",
"einstieg": [
{
"id": "a",
"type": "open",
"lbl": "a",
"q": "Klasse:"
},
{
"id": "b",
"type": "open",
"lbl": "b",
"q": "Objekt:"
},
{
"id": "c",
"type": "open",
"lbl": "c",
"q": "Attribut:"
},
{
"id": "d",
"type": "open",
"lbl": "d",
"q": "Konstruktor:"
},
{
"id": "e",
"type": "open",
"lbl": "e",
"q": "Getter:"
}
],
"info": [
{
"title": "Information",
"blocks": [
{
"t": "p",
"x": "**So arbeiten Sie:** Bearbeiten Sie die Stationen der Reihe nach. Die Stationen 1 bis 4 sind Pflicht (Basis), die Stationen 5 bis 7 sind das Ziel (Standard), die Stationen 8 und 9 sind für Schnelle (Experte). Vergleichen Sie nach jeder Station mit dem Lösungsblatt, das ausliegt. Haken Sie die Station erst ab, wenn Ihre Lösung stimmt oder Sie den Fehler verstanden haben."
}
]
},
{
"title": "Der Spickzettel",
"blocks": [
{
"t": "p",
"x": "Diese Klasse enthält alles, was Sie bisher gelernt haben. Lesen Sie den Code Zeile für Zeile."
},
{
"t": "code",
"code": "public class Artikel {\n    // Attribute: private, mit Datentyp\n    private int artikelnummer;\n    private String bezeichnung;\n    private double preis;\n\n    // Konstruktor: heißt wie die Klasse, gibt den Attributen Anfangswerte\n    public Artikel(int nummer, String name, double startpreis) {\n        this.artikelnummer = nummer;\n        this.bezeichnung = name;\n        this.preis = startpreis;\n    }\n\n    // Getter: liest einen Wert\n    public double getPreis() {\n        return this.preis;\n    }\n\n    // Setter: ändert einen Wert\n    public void setPreis(double neuerPreis) {\n        this.preis = neuerPreis;\n    }\n\n    // weitere Methode ohne Rückgabewert\n    public void anzeigen() {\n        System.out.println(this.artikelnummer + \" \" + this.bezeichnung + \": \" + this.preis + \" Euro\");\n    }\n}"
},
{
"t": "box",
"kind": "merke",
"x": "Reihenfolge in jeder Klasse: zuerst die Attribute, dann der Konstruktor, dann die Methoden."
}
]
}
],
"aufgaben": [
{
"id": "A1",
"nr": "1",
"tier": "basis",
"title": "Vom Code zum Diagramm",
"x": "Zeichnen Sie das UML-Klassendiagramm der Klasse Artikel. Denken Sie an die Zeichen + und - und an die Datentypen.",
"items": [
{
"id": "f1",
"type": "open",
"q": ""
}
],
"kind": "Station",
"solution": [
{
"t": "pic",
"src": "img/doc/12.1-S1-L-1.png",
"alt": "Abbildung 1 zu 12.1-S1-L",
"key": "P1"
},
{
"t": "p",
"x": "Erklärung: Die Attribute sind private (Minuszeichen), der Konstruktor und die Methoden sind public (Pluszeichen). Hinter dem Doppelpunkt steht bei den Methoden der Rückgabetyp."
}
]
},
{
"id": "A2",
"nr": "2",
"tier": "basis",
"title": "Die Klasse in BlueJ",
"x": "Legen Sie ein neues Projekt mit dem Namen training an. Tippen Sie die Klasse Artikel ab und übersetzen Sie sie. Erzeugen Sie per Rechtsklick diese drei Objekte und inspizieren Sie sie.",
"items": [
{
"id": "s1",
"type": "show",
"blocks": [
{
"t": "ul",
"items": [
"Artikel 1: Lagerverwaltung Basic, 490.0 Euro",
"Artikel 3: Kassensystem Start, 350.0 Euro",
"Artikel 4: Schulung (1 Tag), 680.0 Euro"
]
}
]
},
{
"id": "s2",
"type": "show",
"blocks": [
{
"t": "p",
"x": "☐ Drei Objekte liegen auf der Objektleiste und die Werte stimmen."
}
]
},
{
"id": "notiz",
"type": "open",
"q": "Ihre Lösung:"
}
],
"kind": "Station",
"solution": [
{
"t": "p",
"x": "Kontrolle am Bildschirm. Texte werden im BlueJ-Dialog in Anführungszeichen eingegeben, Kommazahlen mit Punkt."
}
]
},
{
"id": "A3",
"nr": "3",
"tier": "basis",
"title": "Methoden am Objekt",
"x": "Rufen Sie am Objekt „Kassensystem Start“ nacheinander auf: getPreis(), dann setPreis mit dem Wert 375.0, dann anzeigen(). Notieren Sie die Ausgabe im Terminal.",
"items": [
{
"id": "f1",
"type": "open",
"q": ""
}
],
"kind": "Station",
"solution": [
{
"t": "p",
"x": "getPreis() zeigt 350.0. Nach setPreis(375.0) gibt anzeigen() aus: `3 Kassensystem Start: 375.0 Euro`"
}
]
},
{
"id": "A4",
"nr": "4",
"tier": "basis",
"title": "Ausgabe vorhersagen",
"x": "Schreiben Sie auf, was das Programm ausgibt. Prüfen Sie danach in BlueJ.",
"items": [
{
"id": "s1",
"type": "show",
"blocks": [
{
"t": "code",
"code": "public class Artikelprogramm {\n    public static void main(String[] args) {\n        Artikel a1 = new Artikel(1, \"Lagerverwaltung Basic\", 490.0);\n        Artikel a2 = new Artikel(3, \"Kassensystem Start\", 350.0);\n        a1.anzeigen();\n        a2.setPreis(a2.getPreis() + 25.0);\n        a2.anzeigen();\n        System.out.println(\"Summe: \" + (a1.getPreis() + a2.getPreis()) + \" Euro\");\n    }\n}"
}
]
},
{
"id": "f2",
"type": "open",
"q": ""
}
],
"kind": "Station",
"solution": [
{
"t": "out",
"x": "1 Lagerverwaltung Basic: 490.0 Euro\n3 Kassensystem Start: 375.0 Euro\nSumme: 865.0 Euro"
},
{
"t": "p",
"x": "Erklärung: Der Preis von a2 wird um 25.0 erhöht (350.0 plus 25.0). Die Summe ist 490.0 plus 375.0. Wegen der Klammern wird zuerst gerechnet und dann mit dem Text verkettet."
}
]
},
{
"id": "A5",
"nr": "5",
"tier": "standard",
"title": "Die Klasse erweitern",
"x": "Die wheresoft GmbH möchte wissen, wie viele Stück eines Artikels im Lager liegen.",
"items": [
{
"id": "a",
"type": "open",
"lbl": "a",
"q": "Ergänzen Sie das Attribut lagerbestand (ganze Zahl)."
},
{
"id": "b",
"type": "open",
"lbl": "b",
"q": "Erweitern Sie den Konstruktor um einen vierten Parameter für den Lagerbestand."
},
{
"id": "c",
"type": "open",
"lbl": "c",
"q": "Schreiben Sie einen Getter und einen Setter für den Lagerbestand."
},
{
"id": "d",
"type": "open",
"lbl": "d",
"q": "Schreiben Sie die Methode berechneLagerwert(). Sie gibt den Preis mal den Lagerbestand zurück."
},
{
"id": "e",
"type": "open",
"lbl": "e",
"q": "Testen Sie: Der Artikel 6 „Barcode-Scanner“ kostet 129.5 Euro, 4 Stück liegen im Lager. Lagerwert:"
}
],
"kind": "Station",
"solution": [
{
"t": "code",
"code": "public class Artikel {\n    private int artikelnummer;\n    private String bezeichnung;\n    private double preis;\n    private int lagerbestand;\n\n    public Artikel(int nummer, String name, double startpreis, int bestand) {\n        this.artikelnummer = nummer;\n        this.bezeichnung = name;\n        this.preis = startpreis;\n        this.lagerbestand = bestand;\n    }\n\n    public double getPreis() {\n        return this.preis;\n    }\n\n    public void setPreis(double neuerPreis) {\n        this.preis = neuerPreis;\n    }\n\n    public int getLagerbestand() {\n        return this.lagerbestand;\n    }\n\n    public void setLagerbestand(int neuerBestand) {\n        this.lagerbestand = neuerBestand;\n    }\n\n    public double berechneLagerwert() {\n        return this.preis * this.lagerbestand;\n    }\n\n    public void anzeigen() {\n        System.out.println(this.artikelnummer + \" \" + this.bezeichnung + \": \" + this.preis + \" Euro\");\n    }\n}\npublic class Lagertest {\n    public static void main(String[] args) {\n        Artikel a6 = new Artikel(6, \"Barcode-Scanner\", 129.5, 4);\n        System.out.println(\"Lagerwert: \" + a6.berechneLagerwert() + \" Euro\");\n    }\n}"
},
{
"t": "p",
"x": "**Test zu e):**\n`Lagerwert: 518.0 Euro`"
}
]
},
{
"id": "A6",
"nr": "6",
"tier": "standard",
"title": "Fehlersuche",
"x": "Die Klasse Lieferant enthält sechs Fehler. Notieren Sie die Zeile und die Korrektur.",
"items": [
{
"id": "s1",
"type": "bugs",
"lines": [
"public class Lieferant {",
"    private int lieferantennummer;",
"    private string firma;",
"",
"    public void Lieferant(int nummer, String name) {",
"        this.lieferantennummer = nummer;",
"        this.firma = name",
"    }",
"",
"    public String getFirma() {",
"        this.firma;",
"    }",
"",
"    public void setFirma(neueFirma) {",
"        this.firma = neueFirma;",
"    }",
"",
"    public int getLieferantennummer() {",
"        return this.firma;",
"    }",
"}"
],
"errors": {
"3": "Fehler",
"5": "Fehler",
"7": "Fehler",
"11": "Fehler",
"14": "Fehler",
"19": "Fehler"
}
},
{
"id": "f2",
"type": "open",
"q": ""
}
],
"kind": "Station",
"solution": [
{
"t": "ul",
"items": [
"Zeile 3: `string` muss `String` heißen.",
"Zeile 5: Ein Konstruktor hat keinen Rückgabetyp. Das Wort void muss weg.",
"Zeile 7: Das Semikolon fehlt.",
"Zeile 11: Das Schlüsselwort return fehlt.",
"Zeile 14: Beim Parameter fehlt der Datentyp: `String neueFirma`.",
"Zeile 19: Die Methode soll eine ganze Zahl zurückgeben, gibt aber den Text firma zurück. Richtig: `return this.lieferantennummer;`"
]
},
{
"t": "code",
"code": "public class Lieferant {\n    private int lieferantennummer;\n    private String firma;\n\n    public Lieferant(int nummer, String name) {\n        this.lieferantennummer = nummer;\n        this.firma = name;\n    }\n\n    public String getFirma() {\n        return this.firma;\n    }\n\n    public void setFirma(String neueFirma) {\n        this.firma = neueFirma;\n    }\n\n    public int getLieferantennummer() {\n        return this.lieferantennummer;\n    }\n}"
}
]
},
{
"id": "A7",
"nr": "7",
"tier": "standard",
"title": "Einen Artikel über die Tastatur erfassen",
"x": "Schreiben Sie die Klasse Artikelerfassung mit einer main-Methode. Das Programm liest die Artikelnummer (ganze Zahl), die Bezeichnung (Text) und den Preis (Kommazahl) ein. Es erzeugt ein Artikel-Objekt und ruft anzeigen() auf. Denken Sie an die Stolperfalle nach nextInt(). Verwenden Sie die Klasse Artikel vom Spickzettel (mit drei Parametern im Konstruktor) in einem zweiten Projekt oder passen Sie den Aufruf an Ihre erweiterte Klasse an. Ein Programmlauf:",
"items": [
{
"id": "s1",
"type": "show",
"blocks": [
{
"t": "out",
"x": "Artikelnummer:\n> 5\nBezeichnung:\n> Wartungsvertrag (1 Monat)\nPreis in Euro:\n> 59,0\n5 Wartungsvertrag (1 Monat): 59.0 Euro"
}
]
},
{
"id": "code",
"type": "code",
"q": "Ihr Code (testen Sie ihn danach in BlueJ):"
}
],
"kind": "Station",
"solution": [
{
"t": "code",
"code": "import java.util.Scanner;\n\npublic class Artikelerfassung {\n    public static void main(String[] args) {\n        Scanner scanner = new Scanner(System.in);\n\n        System.out.println(\"Artikelnummer:\");\n        int nummer = scanner.nextInt();\n        scanner.nextLine();                         // Zeilenende wegräumen\n        System.out.println(\"Bezeichnung:\");\n        String bezeichnung = scanner.nextLine();\n        System.out.println(\"Preis in Euro:\");\n        double preis = scanner.nextDouble();\n\n        Artikel artikel = new Artikel(nummer, bezeichnung, preis);\n        artikel.anzeigen();\n        scanner.close();\n    }\n}",
"out": "Artikelnummer:\n> 5\nBezeichnung:\n> Wartungsvertrag (1 Monat)\nPreis in Euro:\n> 59,0\n5 Wartungsvertrag (1 Monat): 59.0 Euro"
}
]
},
{
"id": "A8",
"nr": "8",
"tier": "experte",
"title": "Eine Methode mit Parametern und Rückgabewert",
"x": "Ergänzen Sie in der Klasse Artikelprogramm die Methode berechneRabattpreis. Sie bekommt einen Preis und einen Rabatt in Prozent und gibt den verminderten Preis zurück. Rufen Sie die Methode in der main-Methode für den Artikel a1 mit 10 Prozent Rabatt auf und geben Sie das Ergebnis aus.",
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
"x": "Ergebnis für a1 (490.0 Euro, 10 Prozent):"
}
]
},
{
"id": "f3",
"type": "open",
"q": ""
}
],
"kind": "Station",
"solution": [
{
"t": "p",
"x": "Ergebnis: 441.0."
},
{
"t": "code",
"code": "public class Artikelprogramm {\n\n    public static double berechneRabattpreis(double preis, double prozent) {\n        return preis - preis * prozent / 100;\n    }\n\n    public static void main(String[] args) {\n        Artikel a1 = new Artikel(1, \"Lagerverwaltung Basic\", 490.0);\n        double rabattpreis = berechneRabattpreis(a1.getPreis(), 10.0);\n        System.out.println(\"Rabattpreis: \" + rabattpreis + \" Euro\");\n    }\n}",
"out": "Rabattpreis: 441.0 Euro"
},
{
"t": "p",
"x": "Erklärung: Die Methode ist static, weil sie zur Klasse Artikelprogramm gehört und kein Objekt braucht. Der Preis des Artikels wird mit dem Getter gelesen und als Argument übergeben."
}
]
},
{
"id": "A9",
"nr": "9",
"tier": "experte",
"title": "Wertetabelle",
"x": "Verfolgen Sie die Preise der beiden Objekte.",
"items": [
{
"id": "s1",
"type": "show",
"blocks": [
{
"t": "code",
"code": " 1  Artikel a1 = new Artikel(4, \"Schulung (1 Tag)\", 680.0);\n 2  Artikel a2 = new Artikel(5, \"Wartungsvertrag (1 Monat)\", 59.0);\n 3  a2.setPreis(a2.getPreis() * 2);\n 4  a1.setPreis(a1.getPreis() - a2.getPreis());\n 5  a2.setPreis(a1.getPreis() / 2);"
}
]
},
{
"id": "s2",
"type": "trace",
"head": [
"**Nach Zeile**",
"**Preis von a1**",
"**Preis von a2**"
],
"rows": [
[
"=1",
"680.0",
"–"
],
[
"=2",
"680.0",
"59.0"
],
[
"=3",
"680.0",
"118.0"
],
[
"=4",
"562.0",
"118.0"
],
[
"=5",
"562.0",
"281.0"
]
]
}
],
"kind": "Station",
"solution": [
{
"t": "table",
"head": [
"**Nach Zeile**",
"**Preis von a1**",
"**Preis von a2**"
],
"rows": [
[
"1",
"680.0",
"–"
],
[
"2",
"680.0",
"59.0"
],
[
"3",
"680.0",
"118.0"
],
[
"4",
"562.0",
"118.0"
],
[
"5",
"562.0",
"281.0"
]
]
},
{
"t": "code",
"code": "Artikel a1 = new Artikel(4, \"Schulung (1 Tag)\", 680.0);\nArtikel a2 = new Artikel(5, \"Wartungsvertrag (1 Monat)\", 59.0);\na2.setPreis(a2.getPreis() * 2);\na1.setPreis(a1.getPreis() - a2.getPreis());\na2.setPreis(a1.getPreis() / 2);\nSystem.out.println(a1.getPreis() + \" und \" + a2.getPreis());"
},
{
"t": "p",
"x": "**Kontrolle (Preise von a1 und a2 am Ende):**\n`562.0 und 281.0`"
}
]
}
],
"reflexion": {
"q": "Kreuzen Sie an, was Sie ohne Hilfe können. Notieren Sie darunter die zwei Punkte, die Sie bis zur nächsten Stunde noch einmal üben.",
"a": "Individuelle Lösung. Wer weniger als vier Kästchen ankreuzt, erhält in der Folgestunde gezielt die Basisaufgaben der betreffenden Blätter noch einmal.",
"blocks": [
{
"t": "p",
"x": "☐ Ich kann eine Klasse mit Attributen und passenden Datentypen schreiben."
},
{
"t": "p",
"x": "☐ Ich kann einen Konstruktor schreiben und Objekte mit new erzeugen."
},
{
"t": "p",
"x": "☐ Ich kann Getter und Setter schreiben und am Objekt aufrufen."
},
{
"t": "p",
"x": "☐ Ich kann eine Methode mit Parametern und Rückgabewert schreiben."
},
{
"t": "p",
"x": "☐ Ich kann Werte mit dem Scanner einlesen und kenne die beiden Stolperfallen."
},
{
"t": "p",
"x": "☐ Ich kann die Ausgabe eines Programms mit einer Wertetabelle vorhersagen."
}
]
},
"einstiegIntro": [
{
"t": "p",
"x": "Erklären Sie jeden Begriff in einem Satz. Schlagen Sie erst danach in Ihren Unterlagen nach."
}
],
"bild": {
"id": "IMG-12.1-S1-01",
"alt": "Ein Trainingsparcours im Sportstil: Hürden und Kegel sind aus geschweiften Klammern und Semikolons gebaut.",
"prompt": "Flache Vektor-Illustration im freundlichen Lehrbuchstil, Pastellfarben (Gelb #FFF1A8, Hellblau #CFE3FF, Mintgrün #D3F2D9, Rosa #FFD6E2) mit Akzenten in Dunkelblau #2B3A8F, klare dunkle Konturen, leicht verspielt, heller Hintergrund (#FBFAF6). Ort: das helle Büro der wheresoft GmbH, eines kleinen Softwarehauses. Personen jugendlich bis jung erwachsen, divers, freundlich. Motiv: Ein Trainingsparcours im Sportstil: Hürden und Kegel sind aus geschweiften Klammern und Semikolons gebaut. Schülerinnen und Schüler laufen konzentriert und gut gelaunt durch die Stationen. Kein Text, keine Buchstaben, keine Ziffern, keine Logos im Bild.",
"format": "16:9, mindestens 1600 × 900 Pixel"
},
"einstiegLsg": [
{
"t": "p",
"x": "**a)** Eine Klasse ist der Bauplan für Objekte. b) Ein Objekt ist ein konkretes Exemplar, das nach dem Bauplan erzeugt wurde. c) Ein Attribut ist eine Eigenschaft, die jedes Objekt der Klasse hat. d) Der Konstruktor wird beim Erzeugen eines Objekts ausgeführt und gibt den Attributen ihre Anfangswerte. e) Ein Getter ist eine Methode, die den Wert eines Attributs zurückgibt."
}
]
};
