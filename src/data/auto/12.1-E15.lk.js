window.LEHRKRAFT = window.LEHRKRAFT || {};
window.LEHRKRAFT["12.1-E15"] = {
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
"x": "Die Liste mit Karteikarten an der Tafel nachspielen (add hängt hinten an, remove lässt aufrücken, Index beginnt bei 0). Dann die for-each-Schleife vorlesen lassen. Zum Schluss die Rechnung mit Positionen: in BlueJ die Rechnung inspizieren und zeigen, dass im Attribut positionen eine Liste mit drei Objekten steckt."
},
{
"l": "Arbeitsphase",
"m": 30,
"so": "Einzelarbeit / Partnerarbeit",
"x": "Aufgaben 1 bis 4 auf Papier, Aufgabe 5 am Rechner."
},
{
"l": "Sicherung und Reflexion",
"m": 15,
"so": "Plenum",
"x": "Wertetabelle aus Aufgabe 4 gemeinsam. Vergleich while und for-each."
}
],
"qa": [],
"pool": [
{
"id": "12.1-E15-A1",
"afb": "I",
"p": 4,
"type": "open",
"q": "**Eine Liste verfolgen**. \na) Schreiben Sie auf, welche Elemente nach diesen Zeilen in der Liste stehen. Notieren Sie den Index dazu.\nb) Was liefert `orte.size()`?\nc) Was liefert `orte.get(1)`?\nd) Was passiert bei `orte.get(3)`?",
"loesung": "a) Index 0: Dortmund, Index 1: Bonn, Index 2: Essen. Köln wurde gelöscht, die anderen Elemente sind aufgerückt, Essen wurde hinten angefügt. b) 3 c) Bonn d) Das Programm bricht mit einer IndexOutOfBoundsException ab. Gültig sind nur die Indizes 0 bis 2.",
"eh": [
{
"p": 1,
"x": "a) Index 0: Dortmund, Index 1: Bonn, Index 2: Essen. Köln wurde gelöscht, die anderen Elemente sind aufgerückt, Essen wurde hinten angefügt."
},
{
"p": 1,
"x": "b) 3"
},
{
"p": 1,
"x": "c) Bonn"
},
{
"p": 1,
"x": "d) Das Programm bricht mit einer IndexOutOfBoundsException ab. Gültig sind nur die Indizes 0 bis 2."
}
],
"space": 160,
"auto": true,
"code": "ArrayList<String> orte = new ArrayList<String>();\norte.add(\"Köln\");\norte.add(\"Dortmund\");\norte.add(\"Bonn\");\norte.remove(0);\norte.add(\"Essen\");",
"lines": false
},
{
"id": "12.1-E15-A2",
"afb": "I",
"p": 1,
"type": "open",
"q": "**Ausgabe vorhersagen**. Die Liste orte hat den Inhalt aus Aufgabe 1. Was gibt die Schleife aus?",
"loesung": "Siehe Lösung im Blatt.",
"eh": [
{
"p": 1,
"x": "vollständig und fachlich richtig (siehe Lösung)"
}
],
"space": 70,
"auto": true,
"code": "for (String ort : orte) {\n    System.out.println(\"Lieferung nach \" + ort);\n}",
"lines": false,
"lcode": "ArrayList<String> orte = new ArrayList<String>();\norte.add(\"Köln\");\norte.add(\"Dortmund\");\norte.add(\"Bonn\");\norte.remove(0);\norte.add(\"Essen\");\nfor (String ort : orte) {\n    System.out.println(\"Lieferung nach \" + ort);\n}"
},
{
"id": "12.1-E15-A3",
"afb": "I",
"p": 2,
"type": "open",
"q": "**Lückencode**. Ergänzen Sie die fünf Lücken.",
"loesung": "Die Lücken der Reihe nach: ArrayList, String, new, add und der Doppelpunkt.",
"eh": [
{
"p": 2,
"x": "vollständig und fachlich richtig (siehe Lösung)"
}
],
"space": 70,
"auto": true,
"code": "import java.util._____;\n\npublic class Kundenliste {\n    public static void main(String[] args) {\n        ArrayList<_____> kunden = _____ ArrayList<String>();\n        kunden._____(\"Blumenhaus Thelen\");\n        kunden.add(\"Getränke Quelle\");\n        for (String kunde _____ kunden) {\n            System.out.println(kunde);\n        }\n    }\n}",
"lines": false
},
{
"id": "12.1-E15-A4",
"afb": "II",
"p": 4,
"type": "open",
"q": "**Wertetabelle zur for-each-Schleife**. Die Rechnung r1 aus dem Informationsteil hat drei Positionen. Verfolgen Sie die Methode berechneNettobetrag().",
"loesung": "Erklärung: Die Schleife läuft genau dreimal, weil die Liste drei Positionen enthält. Der Rückgabewert ist 2418.0.",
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
"id": "12.1-E15-A5",
"afb": "II",
"p": 2,
"type": "open",
"q": "**Die Rechnung mit Positionen in BlueJ**. Legen Sie das Projekt wheresoft3 an und tippen Sie die drei Klassen aus dem Informationsteil ein. Starten Sie das Programm. Ergänzen Sie dann in der main-Methode eine vierte Position: 3 Stück „Barcode-Scanner“ zu je 129.5 Euro.\na) Gesamtpreis der neuen Position:                       Euro\nb) Neuer Nettobetrag der Rechnung:                       Euro",
"loesung": "a) 388.5 Euro (3 mal 129.5) b) 2806.5 Euro (2418.0 plus 388.5). Die main-Methode mit der vierten Position:",
"eh": [
{
"p": 1,
"x": "a) 388.5 Euro (3 mal 129.5)"
},
{
"p": 1,
"x": "b) 2806.5 Euro (2418.0 plus 388.5). Die main-Methode mit der vierten Position:"
}
],
"space": 100,
"auto": true,
"lcode": "Rechnung r1 = new Rechnung(1001);\nr1.addPosition(new Rechnungsposition(\"Schulung (1 Tag)\", 2, 680.0));\nr1.addPosition(new Rechnungsposition(\"Kassensystem Start\", 1, 350.0));\nr1.addPosition(new Rechnungsposition(\"Wartungsvertrag (1 Monat)\", 12, 59.0));\nr1.addPosition(new Rechnungsposition(\"Barcode-Scanner\", 3, 129.5));\nr1.anzeigen();"
},
{
"id": "12.1-E15-A6",
"afb": "II",
"p": 3,
"type": "open",
"q": "**Zwei neue Methoden**. Ergänzen Sie in der Klasse Rechnung:\na) die Methode zaehlePositionen(). Sie gibt die Anzahl der Positionen zurück.\nb) die Methode berechneGesamtmenge(). Sie gibt zurück, wie viele Stück insgesamt auf der Rechnung stehen (Summe aller Mengen). Testen Sie beide Methoden mit der Rechnung r1 aus dem Informationsteil (drei Positionen). Anzahl der Positionen:           Gesamtmenge:",
"loesung": "Anzahl der Positionen: 3, Gesamtmenge: 15 (2 plus 1 plus 12). Erklärung: Für die Anzahl reicht die Methode size() der Liste, eine Schleife ist nicht nötig. Für die Gesamtmenge wird jede Position nach ihrer Menge gefragt. Das Muster ist dasselbe wie bei berechneNettobetrag(): Startwert 0, in der Schleife aufsummieren, am Ende zurückgeben.",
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
"x": "vollständig und fachlich richtig (siehe Lösung)"
}
],
"space": 130,
"auto": true,
"lcode": "// Aufgabe 6 a)\npublic int zaehlePositionen() {\n    return this.positionen.size();\n}\n\n// Aufgabe 6 b)\npublic int berechneGesamtmenge() {\n    int gesamtmenge = 0;\n    for (Rechnungsposition p : this.positionen) {\n        gesamtmenge = gesamtmenge + p.getMenge();\n    }\n    return gesamtmenge;\n}"
},
{
"id": "12.1-E15-A7",
"afb": "III",
"p": 4,
"type": "open",
"q": "**Die teuerste Position**. Ergänzen Sie in der Klasse Rechnung die Methode ermittleTeuerstePosition(). Sie gibt die Bezeichnung der Position mit dem höchsten Gesamtpreis zurück. Tipp: Merken Sie sich in zwei Variablen den bisher höchsten Gesamtpreis und die dazugehörige Bezeichnung. Vergleichen Sie in der Schleife mit if.",
"loesung": "Test der Methoden aus Aufgabe 6 und Aufgabe 7 mit der Rechnung aus dem Informationsteil: Erklärung: Die Schleife merkt sich den bisher höchsten Gesamtpreis. Ist eine Position teurer, werden Preis und Bezeichnung ausgetauscht. Am Ende steht die teuerste Position in den beiden Variablen.",
"eh": [
{
"p": 4,
"x": "vollständig und fachlich richtig (siehe Lösung)"
}
],
"space": 70,
"auto": true,
"lcode": "// Aufgabe 7\npublic String ermittleTeuerstePosition() {\n    double hoechsterPreis = 0.0;\n    String bezeichnung = \"\";\n    for (Rechnungsposition p : this.positionen) {\n        if (p.berechneGesamtpreis() > hoechsterPreis) {\n            hoechsterPreis = p.berechneGesamtpreis();\n            bezeichnung = p.getBezeichnung();\n        }\n    }\n    return bezeichnung;\n}"
},
{
"id": "12.1-E15-A8",
"afb": "III",
"p": 1,
"type": "open",
"q": "**Begründen**. Ein Mitschüler schlägt vor, statt der ArrayList drei Attribute position1, position2 und position3 zu verwenden. Nennen Sie zwei Nachteile dieses Vorschlags.",
"loesung": "Zwei Nachteile reichen: (1) Die Anzahl ist fest. Eine Rechnung mit vier Positionen ist nicht möglich, bei einer Rechnung mit einer Position bleiben zwei Attribute leer. (2) Jede Methode muss jede Position einzeln ansprechen. Statt einer Schleife stehen dreimal fast gleiche Zeilen im Code. Kommt ein viertes Attribut dazu, müssen alle Methoden geändert werden.",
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
"ziel": "Die Lernenden sammeln Objekte in einer ArrayList, durchlaufen die Liste mit for-each und setzen eine 1..*-Assoziation in Java um.",
"kopien": "Blatt M15 für alle. Karteikarten und Magnete für die Tafel.",
"vorbereitung": "Projekt wheresoft3 mit den drei Klassen in Moodle bereitstellen. Die Zeit zum Abtippen ist knapp, schwächere Lernende öffnen das fertige Projekt und ergänzen nur die vierte Position.",
"stolpersteine": "Der Import fehlt. Die Liste wird im Konstruktor nicht mit new erzeugt (NullPointerException beim ersten add). Zählung ab 1 statt ab 0. In den spitzen Klammern steht int statt einer Klasse (auf dem Blatt kommen deshalb nur String und eigene Klassen vor)."
};
