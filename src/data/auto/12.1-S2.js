window.CONTENT = window.CONTENT || {};
window.CONTENT["12.1-S2"] = {
"auto": true,
"situation": "Heute schreiben einige aus dem Kurs die Klausur. Sie arbeiten in dieser Doppelstunde selbstständig und leise. Die wheresoft GmbH verkauft auch Geräte wie Barcode-Scanner und Etikettendrucker. Dafür gibt es ein kleines Lager. Das Lagerprogramm soll melden, welche Artikel nachbestellt werden müssen.",
"ziel": "Am Ende der Doppelstunde haben Sie Auswahl, Schleife und ArrayList an einem neuen Beispiel angewendet und wissen, was Sie sicher können.",
"einstieg": [
{
"id": "a",
"type": "open",
"lbl": "a",
"q": "Schreiben Sie das Gerüst einer Auswahl mit if und else auf."
},
{
"id": "b",
"type": "open",
"lbl": "b",
"q": "Schreiben Sie das Gerüst einer while-Schleife auf."
},
{
"id": "c",
"type": "open",
"lbl": "c",
"q": "Wie lautet die Zeile, die eine leere ArrayList für Texte mit dem Namen orte erzeugt?"
},
{
"id": "d",
"type": "open",
"lbl": "d",
"q": "Wie lesen Sie `for (String ort : orte)` in Worten?"
}
],
"info": [
{
"title": "Information",
"blocks": [
{
"t": "p",
"x": "**So arbeiten Sie:** Die Stationen 1 bis 4 sind Pflicht (Basis), die Stationen 5 bis 7 sind das Ziel (Standard), die Stationen 8 und 9 sind für Schnelle (Experte). Vergleichen Sie nach jeder Station mit dem ausliegenden Lösungsblatt."
}
]
},
{
"title": "Der Spickzettel",
"blocks": [
{
"t": "code",
"code": "public class Lagerartikel {\n    private String bezeichnung;\n    private int bestand;\n    private int mindestbestand;\n\n    public Lagerartikel(String name, int startbestand, int minimum) {\n        this.bezeichnung = name;\n        this.bestand = startbestand;\n        this.mindestbestand = minimum;\n    }\n\n    public String getBezeichnung() {\n        return this.bezeichnung;\n    }\n\n    public int getBestand() {\n        return this.bestand;\n    }\n\n    // Auswahl: Muss der Artikel nachbestellt werden?\n    public boolean mussNachbestelltWerden() {\n        if (this.bestand < this.mindestbestand) {\n            return true;\n        } else {\n            return false;\n        }\n    }\n}"
},
{
"t": "code",
"code": "import java.util.ArrayList;\n\npublic class Lager {\n    private ArrayList<Lagerartikel> artikelliste;        // 1..*-Assoziation\n\n    public Lager() {\n        this.artikelliste = new ArrayList<Lagerartikel>();\n    }\n\n    public void addArtikel(Lagerartikel neuerArtikel) {\n        this.artikelliste.add(neuerArtikel);\n    }\n\n    // Schleife mit Auswahl: alle Artikel zeigen, die nachbestellt werden müssen\n    public void zeigeNachbestellliste() {\n        for (Lagerartikel a : this.artikelliste) {\n            if (a.mussNachbestelltWerden()) {\n                System.out.println(\"Nachbestellen: \" + a.getBezeichnung());\n            }\n        }\n    }\n}"
},
{
"t": "box",
"kind": "merke",
"x": "Auswahl: if (Bedingung) { … } else { … }. Schleife: while (Bedingung) { … }. Liste durchlaufen: for (Typ name : liste) { … }."
}
]
}
],
"aufgaben": [
{
"id": "A1",
"nr": "1",
"tier": "basis",
"title": "Bedingungen auswerten",
"x": "Es gilt: bestand hat den Wert 4, mindestbestand hat den Wert 5, bezeichnung hat den Wert \"Barcode-Scanner\". Schreiben Sie wahr oder falsch.",
"items": [
{
"id": "a",
"type": "field",
"lbl": "a",
"q": "`bestand < mindestbestand`",
"sol": "wahr (4 ist kleiner als 5)",
"accept": [
"wahr",
"wahr",
"true",
"w",
"richtig"
]
},
{
"id": "b",
"type": "field",
"lbl": "b",
"q": "`bestand >= 4`",
"sol": "wahr",
"accept": [
"wahr",
"wahr",
"true",
"w",
"richtig"
]
},
{
"id": "c",
"type": "field",
"lbl": "c",
"q": "`bestand == mindestbestand`",
"sol": "falsch",
"accept": [
"falsch",
"falsch",
"false",
"f"
]
},
{
"id": "d",
"type": "field",
"lbl": "d",
"q": "`bezeichnung.equals(\"Barcode-Scanner\")`",
"sol": "wahr",
"accept": [
"wahr",
"wahr",
"true",
"w",
"richtig"
]
},
{
"id": "e",
"type": "field",
"lbl": "e",
"q": "`bestand != 4`",
"sol": "falsch (bestand ist 4)",
"accept": [
"falsch",
"falsch",
"false",
"f"
]
}
],
"kind": "Station",
"solution": [
{
"t": "p",
"x": "a) wahr (4 ist kleiner als 5) b) wahr c) falsch d) wahr e) falsch (bestand ist 4)"
}
]
},
{
"id": "A2",
"nr": "2",
"tier": "basis",
"title": "Wertetabelle zur Schleife",
"x": "Jede Woche werden 3 Barcode-Scanner verkauft. Verfolgen Sie das Programmstück und notieren Sie die Ausgabe.",
"items": [
{
"id": "s1",
"type": "show",
"blocks": [
{
"t": "code",
"code": "int bestand = 10;\nint wochen = 0;\nwhile (bestand >= 5) {\n    bestand = bestand - 3;\n    wochen = wochen + 1;\n}\nSystem.out.println(\"Nach \" + wochen + \" Wochen nachbestellen, Bestand: \" + bestand);"
}
]
},
{
"id": "s2",
"type": "trace",
"head": [
"**Zeitpunkt**",
"**Bedingung** `bestand >= 5`",
"**bestand**",
"**wochen**"
],
"rows": [
[
"=vor der Schleife",
"=–",
"10",
"0"
],
[
"=nach dem 1. Durchlauf",
"wahr",
"7",
"1"
],
[
"=nach dem 2. Durchlauf",
"wahr",
"4",
"2"
],
[
"=3. Prüfung",
"falsch, die Schleife endet",
"4",
"2"
]
]
},
{
"id": "s3",
"type": "show",
"blocks": [
{
"t": "p",
"x": "Ausgabe:"
}
]
},
{
"id": "f4",
"type": "code",
"q": ""
}
],
"kind": "Station",
"solution": [
{
"t": "table",
"head": [
"**Zeitpunkt**",
"**Bedingung** `bestand >= 5`",
"**bestand**",
"**wochen**"
],
"rows": [
[
"vor der Schleife",
"–",
"10",
"0"
],
[
"nach dem 1. Durchlauf",
"wahr",
"7",
"1"
],
[
"nach dem 2. Durchlauf",
"wahr",
"4",
"2"
],
[
"3. Prüfung",
"falsch, die Schleife endet",
"4",
"2"
]
]
},
{
"t": "code",
"code": "int bestand = 10;\nint wochen = 0;\nwhile (bestand >= 5) {\n    bestand = bestand - 3;\n    wochen = wochen + 1;\n}\nSystem.out.println(\"Nach \" + wochen + \" Wochen nachbestellen, Bestand: \" + bestand);",
"out": "Nach 2 Wochen nachbestellen, Bestand: 4"
}
]
},
{
"id": "A3",
"nr": "3",
"tier": "basis",
"title": "Eine Liste verfolgen",
"x": "Welche Elemente stehen am Ende in der Liste? Was wird ausgegeben?",
"items": [
{
"id": "s1",
"type": "show",
"blocks": [
{
"t": "code",
"code": "ArrayList<String> geraete = new ArrayList<String>();\ngeraete.add(\"Barcode-Scanner\");\ngeraete.add(\"Etikettendrucker\");\ngeraete.add(\"Kassenlade\");\ngeraete.remove(1);\ngeraete.add(\"Bondrucker\");\nSystem.out.println(geraete.size());\nSystem.out.println(geraete.get(1));"
}
]
},
{
"id": "s2",
"type": "show",
"blocks": [
{
"t": "p",
"x": "Inhalt der Liste:"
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
"x": "Ausgabe:"
}
]
},
{
"id": "f5",
"type": "open",
"q": ""
}
],
"kind": "Station",
"solution": [
{
"t": "p",
"x": "Inhalt der Liste: Index 0 Barcode-Scanner, Index 1 Kassenlade, Index 2 Bondrucker. Der Etikettendrucker wurde gelöscht, die Kassenlade ist aufgerückt."
},
{
"t": "code",
"code": "ArrayList<String> geraete = new ArrayList<String>();\ngeraete.add(\"Barcode-Scanner\");\ngeraete.add(\"Etikettendrucker\");\ngeraete.add(\"Kassenlade\");\ngeraete.remove(1);\ngeraete.add(\"Bondrucker\");\nSystem.out.println(geraete.size());\nSystem.out.println(geraete.get(1));",
"out": "3\nKassenlade"
}
]
},
{
"id": "A4",
"nr": "4",
"tier": "basis",
"title": "Ausgabe vorhersagen",
"x": "Verwenden Sie die Klassen vom Spickzettel.",
"items": [
{
"id": "s1",
"type": "show",
"blocks": [
{
"t": "code",
"code": "public class Lagerprogramm {\n    public static void main(String[] args) {\n        Lager lager = new Lager();\n        lager.addArtikel(new Lagerartikel(\"Barcode-Scanner\", 4, 5));\n        lager.addArtikel(new Lagerartikel(\"Etikettendrucker\", 7, 3));\n        lager.addArtikel(new Lagerartikel(\"Kassenlade\", 0, 2));\n        lager.addArtikel(new Lagerartikel(\"Bondrucker\", 6, 6));\n        lager.zeigeNachbestellliste();\n    }\n}"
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
"x": "Nachbestellen: Barcode-Scanner\nNachbestellen: Kassenlade"
},
{
"t": "p",
"x": "Erklärung: Nachbestellt wird, wenn der Bestand kleiner als der Mindestbestand ist. Barcode-Scanner: 4 ist kleiner als 5. Kassenlade: 0 ist kleiner als 2. Etikettendrucker: 7 ist nicht kleiner als 3. Bondrucker: 6 ist nicht kleiner als 6 (der Grenzwert gehört bei < nicht dazu)."
}
]
},
{
"id": "A5",
"nr": "5",
"tier": "standard",
"title": "Die Klassen in BlueJ",
"x": "Legen Sie das Projekt lager an. Tippen Sie die Klassen Lagerartikel, Lager und Lagerprogramm ein und prüfen Sie Ihre Vorhersage aus Station 4.",
"items": [
{
"id": "s1",
"type": "show",
"blocks": [
{
"t": "p",
"x": "☐ Das Programm läuft und meine Vorhersage stimmt (oder ich habe meinen Fehler verstanden)."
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
"x": "Die Ausgabe in BlueJ stimmt mit Station 4 überein."
}
]
},
{
"id": "A6",
"nr": "6",
"tier": "standard",
"title": "Eine neue Methode mit Schleife",
"x": "Ergänzen Sie in der Klasse Lager die Methode berechneGesamtbestand(). Sie gibt die Summe der Bestände aller Artikel zurück. Testen Sie mit den vier Artikeln aus Station 4.",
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
"x": "Gesamtbestand:"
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
"x": "Gesamtbestand: 17 (4 plus 7 plus 0 plus 6)."
},
{
"t": "code",
"code": "public int berechneGesamtbestand() {\n    int summe = 0;\n    for (Lagerartikel a : this.artikelliste) {\n        summe = summe + a.getBestand();\n    }\n    return summe;\n}\nLager lager = new Lager();\nlager.addArtikel(new Lagerartikel(\"Barcode-Scanner\", 4, 5));\nlager.addArtikel(new Lagerartikel(\"Etikettendrucker\", 7, 3));\nlager.addArtikel(new Lagerartikel(\"Kassenlade\", 0, 2));\nlager.addArtikel(new Lagerartikel(\"Bondrucker\", 6, 6));\nSystem.out.println(lager.berechneGesamtbestand());",
"out": "17"
}
]
},
{
"id": "A7",
"nr": "7",
"tier": "standard",
"title": "Fehlersuche",
"x": "Das Programmstück enthält fünf Fehler. Notieren Sie die Zeile und die Korrektur.",
"items": [
{
"id": "s1",
"type": "bugs",
"lines": [
"ArrayList<String> orte = ArrayList<String>();",
"orte.add(\"Köln\");",
"orte.add(Bonn);",
"for (String ort in orte) {",
"    if (ort == \"Köln\") {",
"        System.out.println(\"Hauptlager\");",
"    } else (ort.equals(\"Bonn\")) {",
"        System.out.println(\"Außenlager\");",
"    }",
"}"
],
"errors": {
"1": "Fehler",
"3": "Fehler",
"4": "Fehler",
"5": "Fehler",
"7": "Fehler"
}
},
{
"id": "f2",
"type": "code",
"q": ""
}
],
"kind": "Station",
"solution": [
{
"t": "ul",
"items": [
"Zeile 1: Das Wort new fehlt: `= new ArrayList<String>();`",
"Zeile 3: Die Anführungszeichen fehlen: `orte.add(\"Bonn\");`",
"Zeile 4: Statt in steht in Java ein Doppelpunkt: `for (String ort : orte) {`",
"Zeile 5: Texte werden mit equals verglichen: `if (ort.equals(\"Köln\")) {`",
"Zeile 7: Hinter else darf keine Bedingung stehen. Richtig ist `} else if (ort.equals(\"Bonn\")) {`"
]
},
{
"t": "p",
"x": "Berichtigte Fassung:"
},
{
"t": "code",
"code": "ArrayList<String> orte = new ArrayList<String>();\norte.add(\"Köln\");\norte.add(\"Bonn\");\nfor (String ort : orte) {\n    if (ort.equals(\"Köln\")) {\n        System.out.println(\"Hauptlager\");\n    } else if (ort.equals(\"Bonn\")) {\n        System.out.println(\"Außenlager\");\n    }\n}",
"out": "Hauptlager\nAußenlager"
}
]
},
{
"id": "A8",
"nr": "8",
"tier": "experte",
"title": "Lagerabgang mit Prüfung",
"x": "Ergänzen Sie in der Klasse Lagerartikel die Methode entnehmen. Sie bekommt eine Menge. Ist genug Bestand da, wird der Bestand verringert. Sonst bleibt der Bestand gleich und die Meldung „Nicht genug Bestand“ erscheint. Testen Sie am Barcode-Scanner (Bestand 4) mit den Mengen 3 und 5.",
"items": [
{
"id": "f1",
"type": "code",
"q": ""
}
],
"kind": "Station",
"solution": [
{
"t": "code",
"code": "public void entnehmen(int menge) {\n    if (menge <= this.bestand) {\n        this.bestand = this.bestand - menge;\n    } else {\n        System.out.println(\"Nicht genug Bestand\");\n    }\n}\nLagerartikel scanner1 = new Lagerartikel(\"Barcode-Scanner\", 4, 5);\nscanner1.entnehmen(3);\nSystem.out.println(scanner1.getBestand());\nscanner1.entnehmen(5);\nSystem.out.println(scanner1.getBestand());",
"out": "1\nNicht genug Bestand\n1"
},
{
"t": "p",
"x": "Erklärung: Die Menge 3 ist vorhanden, der Bestand sinkt von 4 auf 1. Die Menge 5 ist nicht vorhanden, der Bestand bleibt bei 1."
}
]
},
{
"id": "A9",
"nr": "9",
"tier": "experte",
"title": "Das Klassendiagramm",
"x": "Zeichnen Sie das UML-Klassendiagramm für die Klassen Lager und Lagerartikel mit der Assoziation und den Multiplizitäten.",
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
"src": "img/doc/12.1-S2-L-1.png",
"alt": "Abbildung 1 zu 12.1-S2-L",
"key": "P1"
},
{
"t": "p",
"x": "Erklärung: Das Lager hat ein Attribut vom Typ ArrayList. Daraus wird im Diagramm die Assoziation: Ein Lager lagert beliebig viele Lagerartikel, ein Lagerartikel liegt in genau einem Lager."
}
]
}
],
"reflexion": {
"q": "Kreuzen Sie an, was Sie ohne Hilfe können. Notieren Sie darunter, was Sie noch üben möchten.",
"a": "Individuelle Lösung. Wer bei den ersten drei Punkten der Checkliste unsicher ist, wiederholt die Basis-Aufgaben der Blätter M10 und M12. Wer bei den letzten drei Punkten unsicher ist, wiederholt die Basis-Aufgaben der Blätter M13 und M15.",
"blocks": [
{
"t": "p",
"x": "☐ Ich kann Bedingungen mit Vergleichsoperatoren auswerten."
},
{
"t": "p",
"x": "☐ Ich kann eine Auswahl mit if und else programmieren."
},
{
"t": "p",
"x": "☐ Ich kann eine while-Schleife mit der Wertetabelle verfolgen."
},
{
"t": "p",
"x": "☐ Ich kann Elemente in eine ArrayList einfügen und die Liste mit for-each durchlaufen."
},
{
"t": "p",
"x": "☐ Ich kann in einer for-each-Schleife mit if eine Auswahl treffen."
},
{
"t": "p",
"x": "☐ Ich kann eine Assoziation im Klassendiagramm lesen und zeichnen."
}
]
},
"bild": {
"id": "IMG-12.1-S2-01",
"alt": "Ein kleines Lager mit Regalen voller Geräte (Barcode-Scanner, Etikettendrucker).",
"prompt": "Flache Vektor-Illustration im freundlichen Lehrbuchstil, Pastellfarben (Gelb #FFF1A8, Hellblau #CFE3FF, Mintgrün #D3F2D9, Rosa #FFD6E2) mit Akzenten in Dunkelblau #2B3A8F, klare dunkle Konturen, leicht verspielt, heller Hintergrund (#FBFAF6). Ort: das helle Büro der wheresoft GmbH, eines kleinen Softwarehauses. Personen jugendlich bis jung erwachsen, divers, freundlich. Motiv: Ein kleines Lager mit Regalen voller Geräte (Barcode-Scanner, Etikettendrucker). Eine Ampel an einem fast leeren Regal leuchtet rot. Kein Text, keine Buchstaben, keine Ziffern, keine Logos im Bild.",
"format": "16:9, mindestens 1600 × 900 Pixel"
},
"einstiegLsg": [
{
"t": "p",
"x": "**a)** `if (Bedingung) { Anweisungen } else { Anweisungen }` b) `while (Bedingung) { Anweisungen }` c) `ArrayList<String> orte = new ArrayList<String>();` d) „Für jeden Text ort in der Liste orte: Führe den Rumpf aus.“"
}
]
};
