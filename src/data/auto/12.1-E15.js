window.CONTENT = window.CONTENT || {};
window.CONTENT["12.1-E15"] = {
"auto": true,
"situation": "Eine echte Rechnung der wheresoft GmbH besteht aus mehreren Positionen: zwei Schulungstage, ein Kassensystem, zwölf Monate Wartung. Wie viele Positionen eine Rechnung hat, weiß vorher niemand. Mit einzelnen Attributen wie position1, position2 und position3 kommt man nicht weit. Die Rechnung braucht eine Liste, die mitwächst.",
"ziel": "Am Ende der Stunde können Sie Objekte in einer ArrayList sammeln, die Liste mit der for-each-Schleife durchlaufen und eine 1..*-Assoziation im Klassendiagramm darstellen.",
"einstieg": [
{
"id": "a",
"type": "field",
"lbl": "a",
"q": "In der Klasse Rechnung steht `private Kunde kunde;`. Wie nennt man eine solche Beziehung zwischen zwei Klassen?",
"accept": [
"Assoziation"
]
},
{
"id": "b",
"type": "field",
"lbl": "b",
"q": "Was bedeutet der Stern * an einer Assoziation?",
"accept": [
"Beliebig viele Objekte"
]
},
{
"id": "c",
"type": "field",
"lbl": "c",
"q": "Wie oft läuft diese Schleife? `int i = 0; while (i < 3) { i = i + 1; }`",
"accept": [
"3-mal"
]
}
],
"info": [
{
"title": "Die ArrayList: eine Liste, die mitwächst",
"blocks": [
{
"t": "code",
"code": "ArrayList<String> artikelnamen = new ArrayList<String>();   // leere Liste für Texte\nartikelnamen.add(\"Kassensystem Start\");                     // hinten anfügen\nartikelnamen.add(\"Schulung (1 Tag)\");\nartikelnamen.add(\"Barcode-Scanner\");\nSystem.out.println(artikelnamen.size());                    // Anzahl der Elemente\nSystem.out.println(artikelnamen.get(0));                    // Element an der Stelle 0\nartikelnamen.remove(1);                                     // Element an der Stelle 1 löschen\nSystem.out.println(artikelnamen.get(1));",
"out": "3\nKassensystem Start\nBarcode-Scanner"
},
{
"t": "ul",
"items": [
"In den spitzen Klammern steht, welche Art von Elementen die Liste aufnimmt: `ArrayList<String>` ist eine Liste von Texten.",
"Damit Java die Klasse ArrayList kennt, steht ganz oben in der Datei `import java.util.ArrayList;`"
]
},
{
"t": "table",
"head": [
"**Methode**",
"**Bedeutung**"
],
"rows": [
[
"`add(element)`",
"fügt das Element am Ende der Liste an"
],
[
"`get(index)`",
"liefert das Element an der Stelle index"
],
[
"`size()`",
"liefert die Anzahl der Elemente"
],
[
"`remove(index)`",
"löscht das Element an der Stelle index, die folgenden Elemente rücken auf"
]
]
},
{
"t": "box",
"kind": "achtung",
"x": "Die Zählung beginnt bei 0. Das erste Element hat den Index 0, das letzte den Index size() minus 1. Ein Zugriff auf einen Index, den es nicht gibt, führt zum Abbruch mit IndexOutOfBoundsException."
}
]
},
{
"title": "Die for-each-Schleife: jedes Element einmal",
"blocks": [
{
"t": "code",
"code": "ArrayList<String> artikelnamen = new ArrayList<String>();\nartikelnamen.add(\"Kassensystem Start\");\nartikelnamen.add(\"Barcode-Scanner\");\nfor (String name : artikelnamen) {\n    System.out.println(\"Artikel: \" + name);\n}",
"out": "Artikel: Kassensystem Start\nArtikel: Barcode-Scanner"
},
{
"t": "p",
"x": "Lesen Sie die Schleife so: „Für jeden Text name in der Liste artikelnamen: Führe den Rumpf aus.“ Bei jedem Durchlauf steht in der Variablen name das nächste Element. Eine Zählvariable ist nicht nötig. Auch die for-each-Schleife ist kopfgesteuert."
}
]
},
{
"title": "Eine Liste von Objekten",
"blocks": [
{
"t": "p",
"x": "Jetzt wird es ernst: Eine Rechnung sammelt ihre Rechnungspositionen. Zur besseren Übersicht lassen wir den Kunden in diesem Beispiel weg."
},
{
"t": "pic",
"src": "img/doc/12.1-E15-2.png",
"alt": "Abbildung 2 zu 12.1-E15",
"key": "P2"
},
{
"t": "p",
"x": "Lesen Sie die Assoziation: Eine Rechnung hat eine oder mehrere Rechnungspositionen (geschrieben `1..*`). Eine Rechnungsposition gehört zu genau einer Rechnung."
},
{
"t": "code",
"code": "public class Rechnungsposition {\n    private String bezeichnung;\n    private int menge;\n    private double einzelpreis;\n\n    public Rechnungsposition(String name, int anzahl, double preis) {\n        this.bezeichnung = name;\n        this.menge = anzahl;\n        this.einzelpreis = preis;\n    }\n\n    public String getBezeichnung() {\n        return this.bezeichnung;\n    }\n\n    public int getMenge() {\n        return this.menge;\n    }\n\n    public double berechneGesamtpreis() {\n        return this.menge * this.einzelpreis;\n    }\n}"
},
{
"t": "code",
"code": "import java.util.ArrayList;\n\npublic class Rechnung {\n    private int rechnungsnummer;\n    private ArrayList<Rechnungsposition> positionen;         // Liste von Rechnungspositionen\n\n    public Rechnung(int nummer) {\n        this.rechnungsnummer = nummer;\n        this.positionen = new ArrayList<Rechnungsposition>();   // leere Liste erzeugen\n    }\n\n    public void addPosition(Rechnungsposition neuePosition) {\n        this.positionen.add(neuePosition);\n    }\n\n    public double berechneNettobetrag() {\n        double summe = 0.0;\n        for (Rechnungsposition p : this.positionen) {        // für jede Position p der Liste\n            summe = summe + p.berechneGesamtpreis();         // Botschaft an die Position\n        }\n        return summe;\n    }\n\n    public void anzeigen() {\n        System.out.println(\"Rechnung \" + this.rechnungsnummer);\n        for (Rechnungsposition p : this.positionen) {\n            System.out.println(p.getBezeichnung() + \": \" + p.berechneGesamtpreis() + \" Euro\");\n        }\n        System.out.println(\"Nettobetrag: \" + this.berechneNettobetrag() + \" Euro\");\n    }\n}"
},
{
"t": "code",
"code": "public class Rechnungsprogramm {\n    public static void main(String[] args) {\n        Rechnung r1 = new Rechnung(1001);\n        r1.addPosition(new Rechnungsposition(\"Schulung (1 Tag)\", 2, 680.0));\n        r1.addPosition(new Rechnungsposition(\"Kassensystem Start\", 1, 350.0));\n        r1.addPosition(new Rechnungsposition(\"Wartungsvertrag (1 Monat)\", 12, 59.0));\n        r1.anzeigen();\n    }\n}",
"out": "Rechnung 1001\nSchulung (1 Tag): 1360.0 Euro\nKassensystem Start: 350.0 Euro\nWartungsvertrag (1 Monat): 708.0 Euro\nNettobetrag: 2418.0 Euro"
},
{
"t": "box",
"kind": "merke",
"x": "Eine 1..*-Assoziation wird in Java mit einem Attribut vom Typ ArrayList umgesetzt. Die Liste muss im Konstruktor mit new erzeugt werden. Mit der for-each-Schleife wird jedes Objekt der Liste einmal besucht."
}
]
}
],
"aufgaben": [
{
"id": "A1",
"nr": "1",
"tier": "basis",
"title": "Eine Liste verfolgen",
"x": "",
"items": [
{
"id": "s1",
"type": "show",
"blocks": [
{
"t": "code",
"code": "ArrayList<String> orte = new ArrayList<String>();\norte.add(\"Köln\");\norte.add(\"Dortmund\");\norte.add(\"Bonn\");\norte.remove(0);\norte.add(\"Essen\");"
}
]
},
{
"id": "a",
"type": "field",
"lbl": "a",
"q": "Schreiben Sie auf, welche Elemente nach diesen Zeilen in der Liste stehen. Notieren Sie den Index dazu.",
"sol": "Index 0: Dortmund, Index 1: Bonn, Index 2: Essen. Köln wurde gelöscht, die anderen Elemente sind aufgerückt, Essen wurde hinten angefügt.",
"accept": [
"Index 0"
]
},
{
"id": "b",
"type": "field",
"lbl": "b",
"q": "Was liefert `orte.size()`?",
"sol": "3",
"num": 3.0
},
{
"id": "c",
"type": "field",
"lbl": "c",
"q": "Was liefert `orte.get(1)`?",
"sol": "Bonn",
"accept": [
"Bonn"
]
},
{
"id": "d",
"type": "open",
"lbl": "d",
"q": "Was passiert bei `orte.get(3)`?",
"sol": "Das Programm bricht mit einer IndexOutOfBoundsException ab. Gültig sind nur die Indizes 0 bis 2."
}
],
"solution": [
{
"t": "p",
"x": "a) Index 0: Dortmund, Index 1: Bonn, Index 2: Essen. Köln wurde gelöscht, die anderen Elemente sind aufgerückt, Essen wurde hinten angefügt. b) 3 c) Bonn d) Das Programm bricht mit einer IndexOutOfBoundsException ab. Gültig sind nur die Indizes 0 bis 2."
}
]
},
{
"id": "A2",
"nr": "2",
"tier": "basis",
"title": "Ausgabe vorhersagen",
"x": "Die Liste orte hat den Inhalt aus Aufgabe 1. Was gibt die Schleife aus?",
"items": [
{
"id": "s1",
"type": "show",
"blocks": [
{
"t": "code",
"code": "for (String ort : orte) {\n    System.out.println(\"Lieferung nach \" + ort);\n}"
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
"code": "ArrayList<String> orte = new ArrayList<String>();\norte.add(\"Köln\");\norte.add(\"Dortmund\");\norte.add(\"Bonn\");\norte.remove(0);\norte.add(\"Essen\");\nfor (String ort : orte) {\n    System.out.println(\"Lieferung nach \" + ort);\n}",
"out": "Lieferung nach Dortmund\nLieferung nach Bonn\nLieferung nach Essen"
}
]
},
{
"id": "A3",
"nr": "3",
"tier": "basis",
"title": "Lückencode",
"x": "Ergänzen Sie die fünf Lücken.",
"items": [
{
"id": "s1",
"type": "gaps",
"code": "import java.util.⟦⟧;\n\npublic class Kundenliste {\n    public static void main(String[] args) {\n        ArrayList<⟦⟧> kunden = ⟦⟧ ArrayList<String>();\n        kunden.⟦⟧(\"Blumenhaus Thelen\");\n        kunden.add(\"Getränke Quelle\");\n        for (String kunde ⟦⟧ kunden) {\n            System.out.println(kunde);\n        }\n    }\n}",
"gaps": [
[
"ArrayList"
],
[
"String"
],
[
"new"
],
[
"add"
],
[
"der Doppelpunkt"
]
]
}
],
"solution": [
{
"t": "p",
"x": "Die Lücken der Reihe nach: ArrayList, String, new, add und der Doppelpunkt."
}
]
},
{
"id": "A4",
"nr": "4",
"tier": "standard",
"title": "Wertetabelle zur for-each-Schleife",
"x": "Die Rechnung r1 aus dem Informationsteil hat drei Positionen. Verfolgen Sie die Methode berechneNettobetrag().",
"items": [
{
"id": "s1",
"type": "trace",
"head": [
"**Durchlauf**",
"**Position p (Bezeichnung)**",
"**p.berechneGesamtpreis()**",
"**summe**"
],
"rows": [
[
"=vor der Schleife",
"=–",
"=–",
"=0.0"
],
[
"=1",
"Schulung (1 Tag)",
"1360.0",
"1360.0"
],
[
"=2",
"Kassensystem Start",
"350.0",
"1710.0"
],
[
"=3",
"Wartungsvertrag (1 Monat)",
"708.0",
"2418.0"
]
]
}
],
"solution": [
{
"t": "table",
"head": [
"**Durchlauf**",
"**Position p (Bezeichnung)**",
"**p.berechneGesamtpreis()**",
"**summe**"
],
"rows": [
[
"vor der Schleife",
"–",
"–",
"0.0"
],
[
"1",
"Schulung (1 Tag)",
"1360.0",
"1360.0"
],
[
"2",
"Kassensystem Start",
"350.0",
"1710.0"
],
[
"3",
"Wartungsvertrag (1 Monat)",
"708.0",
"2418.0"
]
]
},
{
"t": "p",
"x": "Erklärung: Die Schleife läuft genau dreimal, weil die Liste drei Positionen enthält. Der Rückgabewert ist 2418.0."
}
]
},
{
"id": "A5",
"nr": "5",
"tier": "standard",
"title": "Die Rechnung mit Positionen in BlueJ",
"x": "Legen Sie das Projekt wheresoft3 an und tippen Sie die drei Klassen aus dem Informationsteil ein. Starten Sie das Programm. Ergänzen Sie dann in der main-Methode eine vierte Position: 3 Stück „Barcode-Scanner“ zu je 129.5 Euro.",
"items": [
{
"id": "a",
"type": "field",
"lbl": "a",
"q": "Gesamtpreis der neuen Position:                       Euro",
"sol": "388.5 Euro (3 mal 129.5)",
"accept": [
"388.5 Euro"
]
},
{
"id": "b",
"type": "field",
"lbl": "b",
"q": "Neuer Nettobetrag der Rechnung:                       Euro",
"sol": "2806.5 Euro (2418.0 plus 388.5). Die main-Methode mit der vierten Position:",
"accept": [
"2806.5 Euro"
]
}
],
"solution": [
{
"t": "p",
"x": "a) 388.5 Euro (3 mal 129.5) b) 2806.5 Euro (2418.0 plus 388.5). Die main-Methode mit der vierten Position:"
},
{
"t": "code",
"code": "Rechnung r1 = new Rechnung(1001);\nr1.addPosition(new Rechnungsposition(\"Schulung (1 Tag)\", 2, 680.0));\nr1.addPosition(new Rechnungsposition(\"Kassensystem Start\", 1, 350.0));\nr1.addPosition(new Rechnungsposition(\"Wartungsvertrag (1 Monat)\", 12, 59.0));\nr1.addPosition(new Rechnungsposition(\"Barcode-Scanner\", 3, 129.5));\nr1.anzeigen();",
"out": "Rechnung 1001\nSchulung (1 Tag): 1360.0 Euro\nKassensystem Start: 350.0 Euro\nWartungsvertrag (1 Monat): 708.0 Euro\nBarcode-Scanner: 388.5 Euro\nNettobetrag: 2806.5 Euro"
}
]
},
{
"id": "A6",
"nr": "6",
"tier": "standard",
"title": "Zwei neue Methoden",
"x": "Ergänzen Sie in der Klasse Rechnung:",
"items": [
{
"id": "a",
"type": "open",
"lbl": "a",
"q": "die Methode zaehlePositionen(). Sie gibt die Anzahl der Positionen zurück."
},
{
"id": "b",
"type": "open",
"lbl": "b",
"q": "die Methode berechneGesamtmenge(). Sie gibt zurück, wie viele Stück insgesamt auf der Rechnung stehen (Summe aller Mengen)."
},
{
"id": "s3",
"type": "show",
"blocks": [
{
"t": "p",
"x": "Testen Sie beide Methoden mit der Rechnung r1 aus dem Informationsteil (drei Positionen). Anzahl der Positionen:           Gesamtmenge:"
}
]
},
{
"id": "f4",
"type": "open",
"q": ""
}
],
"solution": [
{
"t": "p",
"x": "Anzahl der Positionen: 3, Gesamtmenge: 15 (2 plus 1 plus 12)."
},
{
"t": "code",
"code": "// Aufgabe 6 a)\npublic int zaehlePositionen() {\n    return this.positionen.size();\n}\n\n// Aufgabe 6 b)\npublic int berechneGesamtmenge() {\n    int gesamtmenge = 0;\n    for (Rechnungsposition p : this.positionen) {\n        gesamtmenge = gesamtmenge + p.getMenge();\n    }\n    return gesamtmenge;\n}"
},
{
"t": "p",
"x": "Erklärung: Für die Anzahl reicht die Methode size() der Liste, eine Schleife ist nicht nötig. Für die Gesamtmenge wird jede Position nach ihrer Menge gefragt. Das Muster ist dasselbe wie bei berechneNettobetrag(): Startwert 0, in der Schleife aufsummieren, am Ende zurückgeben."
}
]
},
{
"id": "A7",
"nr": "7",
"tier": "experte",
"title": "Die teuerste Position",
"x": "Ergänzen Sie in der Klasse Rechnung die Methode ermittleTeuerstePosition(). Sie gibt die Bezeichnung der Position mit dem höchsten Gesamtpreis zurück. Tipp: Merken Sie sich in zwei Variablen den bisher höchsten Gesamtpreis und die dazugehörige Bezeichnung. Vergleichen Sie in der Schleife mit if.",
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
"code": "// Aufgabe 7\npublic String ermittleTeuerstePosition() {\n    double hoechsterPreis = 0.0;\n    String bezeichnung = \"\";\n    for (Rechnungsposition p : this.positionen) {\n        if (p.berechneGesamtpreis() > hoechsterPreis) {\n            hoechsterPreis = p.berechneGesamtpreis();\n            bezeichnung = p.getBezeichnung();\n        }\n    }\n    return bezeichnung;\n}"
},
{
"t": "p",
"x": "Test der Methoden aus Aufgabe 6 und Aufgabe 7 mit der Rechnung aus dem Informationsteil:"
},
{
"t": "code",
"code": "Rechnung r1 = new Rechnung(1001);\nr1.addPosition(new Rechnungsposition(\"Schulung (1 Tag)\", 2, 680.0));\nr1.addPosition(new Rechnungsposition(\"Kassensystem Start\", 1, 350.0));\nr1.addPosition(new Rechnungsposition(\"Wartungsvertrag (1 Monat)\", 12, 59.0));\nSystem.out.println(r1.zaehlePositionen());\nSystem.out.println(r1.berechneGesamtmenge());\nSystem.out.println(r1.ermittleTeuerstePosition());",
"out": "3\n15\nSchulung (1 Tag)"
},
{
"t": "p",
"x": "Erklärung: Die Schleife merkt sich den bisher höchsten Gesamtpreis. Ist eine Position teurer, werden Preis und Bezeichnung ausgetauscht. Am Ende steht die teuerste Position in den beiden Variablen."
}
]
},
{
"id": "A8",
"nr": "8",
"tier": "experte",
"title": "Begründen",
"x": "Ein Mitschüler schlägt vor, statt der ArrayList drei Attribute position1, position2 und position3 zu verwenden. Nennen Sie zwei Nachteile dieses Vorschlags.",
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
"x": "Zwei Nachteile reichen: (1) Die Anzahl ist fest. Eine Rechnung mit vier Positionen ist nicht möglich, bei einer Rechnung mit einer Position bleiben zwei Attribute leer. (2) Jede Methode muss jede Position einzeln ansprechen. Statt einer Schleife stehen dreimal fast gleiche Zeilen im Code. Kommt ein viertes Attribut dazu, müssen alle Methoden geändert werden."
}
]
}
],
"reflexion": {
"q": "Vergleichen Sie die while-Schleife und die for-each-Schleife. Wann ist die for-each-Schleife bequemer? Wann brauchen Sie weiterhin die while-Schleife?",
"a": "Die for-each-Schleife ist bequemer, wenn jedes Element einer Liste genau einmal besucht werden soll: Es gibt keine Zählvariable und keinen falschen Index. Die while-Schleife braucht man weiterhin, wenn vorher nicht feststeht, wie oft wiederholt wird (Eingabe wiederholen, sparen bis zu einem Ziel), oder wenn man die Stelle eines Elements in der Liste wissen will."
},
"bezug": "Bildungsplan 12.1 (Objektsammlungen, 1..*-Assoziation, ArrayList, for-each)",
"bild": {
"id": "IMG-12.1-E15-01",
"alt": "Ein Ordner, aus dem eine wachsende Kette von Kärtchen (Rechnungspositionen) hängt.",
"prompt": "Flache Vektor-Illustration im freundlichen Lehrbuchstil, Pastellfarben (Gelb #FFF1A8, Hellblau #CFE3FF, Mintgrün #D3F2D9, Rosa #FFD6E2) mit Akzenten in Dunkelblau #2B3A8F, klare dunkle Konturen, leicht verspielt, heller Hintergrund (#FBFAF6). Ort: das helle Büro der wheresoft GmbH, eines kleinen Softwarehauses. Personen jugendlich bis jung erwachsen, divers, freundlich. Motiv: Ein Ordner, aus dem eine wachsende Kette von Kärtchen (Rechnungspositionen) hängt. Eine Hand hängt gerade ein weiteres Kärtchen an (dynamische Liste). Kein Text, keine Buchstaben, keine Ziffern, keine Logos im Bild.",
"format": "16:9, mindestens 1600 × 900 Pixel"
},
"einstiegLsg": [
{
"t": "p",
"x": "**a)** Assoziation. b) Beliebig viele Objekte (keines, eines oder mehrere). c) 3-mal."
}
]
};
