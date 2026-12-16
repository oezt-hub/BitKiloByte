window.CONTENT = window.CONTENT || {};
window.CONTENT["12.1-M16"] = {
"auto": true,
"situation": "Die wheresoft GmbH führt ihre Artikel in einer Liste. Im Alltag tauchen immer dieselben Fragen auf: „Was kostet der Artikel mit der Nummer 4?“, „Welche Artikel bekommen wir vom Lieferanten Technikgroßhandel Nord?“ und „Zum Jahreswechsel steigen alle Preise um 10 Prozent.“ Das Programm muss die Liste durchsuchen und aktualisieren können.",
"ziel": "Am Ende der Stunde können Sie in einer ArrayList ein Objekt suchen, Objekte nach einem Merkmal auswählen und alle Objekte einer Liste ändern.",
"einstieg": [
{
"id": "a",
"type": "open",
"lbl": "a",
"q": "Mit welcher Methode fügen Sie ein Element an eine ArrayList an? Mit welcher erfahren Sie die Anzahl der Elemente?"
},
{
"id": "b",
"type": "field",
"lbl": "b",
"q": "Welchen Index hat das erste Element einer ArrayList?",
"accept": [
"Den Index 0"
]
},
{
"id": "c",
"type": "open",
"lbl": "c",
"q": "Lesen Sie die Zeile in Worten vor und schreiben Sie den Satz auf: `for (Rechnungsposition p : positionen)`"
}
],
"info": [
{
"title": "Die Klassen im Überblick",
"blocks": [
{
"t": "pic",
"src": "img/doc/12.1-M16-2.png",
"alt": "Abbildung 2 zu 12.1-M16",
"key": "P2"
},
{
"t": "p",
"x": "Die Klasse Artikelverwaltung sammelt alle Artikel in einer ArrayList. Die Klasse Artikel kennen Sie in ähnlicher Form vom Trainingsparcours. Neu ist das Attribut lieferant."
},
{
"t": "code",
"code": "public class Artikel {\n    private int artikelnummer;\n    private String bezeichnung;\n    private double preis;\n    private String lieferant;\n\n    public Artikel(int nummer, String name, double startpreis, String lieferantenname) {\n        this.artikelnummer = nummer;\n        this.bezeichnung = name;\n        this.preis = startpreis;\n        this.lieferant = lieferantenname;\n    }\n\n    public int getArtikelnummer() {\n        return this.artikelnummer;\n    }\n\n    public String getBezeichnung() {\n        return this.bezeichnung;\n    }\n\n    public double getPreis() {\n        return this.preis;\n    }\n\n    public void setPreis(double neuerPreis) {\n        this.preis = neuerPreis;\n    }\n\n    public String getLieferant() {\n        return this.lieferant;\n    }\n}"
}
]
},
{
"title": "Suchen mit for-each",
"blocks": [
{
"t": "code",
"code": "import java.util.ArrayList;\n\npublic class Artikelverwaltung {\n    private ArrayList<Artikel> artikelliste;\n\n    public Artikelverwaltung() {\n        this.artikelliste = new ArrayList<Artikel>();\n    }\n\n    public void addArtikel(Artikel neuerArtikel) {\n        this.artikelliste.add(neuerArtikel);\n    }\n\n    // Suche: liefert den Artikel mit der gesuchten Nummer\n    public Artikel sucheArtikel(int nummer) {\n        for (Artikel a : this.artikelliste) {\n            if (a.getArtikelnummer() == nummer) {\n                return a;                  // gefunden: Die Methode endet sofort.\n            }\n        }\n        return null;                       // die ganze Liste durchsucht, nichts gefunden\n    }\n\n    // Suche mit while: liefert die Stelle (den Index) des Artikels in der Liste\n    public int sucheIndex(int nummer) {\n        int index = 0;\n        while (index < this.artikelliste.size()) {\n            if (this.artikelliste.get(index).getArtikelnummer() == nummer) {\n                return index;\n            }\n            index = index + 1;\n        }\n        return -1;                         // -1 bedeutet: nicht gefunden\n    }\n\n    // Aktualisierung: alle Preise um einen Prozentsatz erhöhen\n    public void erhoehePreise(double prozent) {\n        for (Artikel a : this.artikelliste) {\n            a.setPreis(a.getPreis() + a.getPreis() * prozent / 100);\n        }\n    }\n\n    public void zeigeAlle() {\n        for (Artikel a : this.artikelliste) {\n            System.out.println(a.getArtikelnummer() + \" \" + a.getBezeichnung() + \": \" + a.getPreis() + \" Euro\");\n        }\n    }\n}"
},
{
"t": "ul",
"items": [
"In der Schleife steht eine Auswahl: Der Vergleich prüft bei jedem Artikel, ob es der gesuchte ist.",
"`return a;` gibt das gefundene Objekt zurück. Der Rückgabetyp der Methode ist deshalb die Klasse Artikel.",
"Wird nichts gefunden, gibt die Methode `null` zurück. null bedeutet „kein Objekt“."
]
},
{
"t": "box",
"kind": "achtung",
"x": "Wer das Ergebnis einer Suche benutzt, muss vorher prüfen, ob etwas gefunden wurde: `if (gefunden != null) { … }`. Ein Methodenaufruf an null führt zum Abbruch mit NullPointerException."
}
]
},
{
"title": "Suchen mit while und Index",
"blocks": [
{
"t": "p",
"x": "Die Methode sucheIndex zeigt die zweite Möglichkeit. Die while-Schleife läuft mit einer Zählvariablen über alle Stellen der Liste: von 0 bis size() minus 1. Das braucht man immer dann, wenn man die Stelle des Elements wissen will, zum Beispiel zum Löschen mit remove(index)."
}
]
},
{
"title": "Aktualisieren",
"blocks": [
{
"t": "p",
"x": "Die Methode erhoehePreise besucht jeden Artikel und ändert seinen Preis mit dem Setter. Die Liste enthält danach dieselben Objekte, aber mit neuen Preisen."
}
]
},
{
"title": "Die Verwaltung im Einsatz",
"blocks": [
{
"t": "code",
"code": "public class Artikelprogramm {\n    public static void main(String[] args) {\n        Artikelverwaltung verwaltung = new Artikelverwaltung();\n        verwaltung.addArtikel(new Artikel(1, \"Lagerverwaltung Basic\", 490.0, \"Eigenentwicklung\"));\n        verwaltung.addArtikel(new Artikel(3, \"Kassensystem Start\", 350.0, \"Eigenentwicklung\"));\n        verwaltung.addArtikel(new Artikel(4, \"Schulung (1 Tag)\", 680.0, \"Eigenentwicklung\"));\n        verwaltung.addArtikel(new Artikel(6, \"Barcode-Scanner\", 129.5, \"Technikgroßhandel Nord\"));\n\n        Artikel gefunden = verwaltung.sucheArtikel(4);\n        if (gefunden != null) {\n            System.out.println(\"Gefunden: \" + gefunden.getBezeichnung());\n        } else {\n            System.out.println(\"Kein Artikel mit dieser Nummer\");\n        }\n\n        System.out.println(\"Stelle in der Liste: \" + verwaltung.sucheIndex(4));\n        verwaltung.erhoehePreise(10.0);\n        verwaltung.zeigeAlle();\n    }\n}",
"out": "Gefunden: Schulung (1 Tag)\nStelle in der Liste: 2\n1 Lagerverwaltung Basic: 539.0 Euro\n3 Kassensystem Start: 385.0 Euro\n4 Schulung (1 Tag): 748.0 Euro\n6 Barcode-Scanner: 142.45 Euro"
},
{
"t": "box",
"kind": "merke",
"x": "Suchen heißt: Schleife über die Liste plus Auswahl im Rumpf. Aktualisieren heißt: Schleife über die Liste plus Setter-Aufruf im Rumpf."
}
]
}
],
"aufgaben": [
{
"id": "A1",
"nr": "1",
"tier": "basis",
"title": "Die Suche verfolgen",
"x": "Die Liste enthält die vier Artikel aus dem Informationsteil in dieser Reihenfolge: Nummer 1, Nummer 3, Nummer 4, Nummer 6. Verfolgen Sie den Aufruf `sucheIndex(4)`.",
"items": [
{
"id": "s1",
"type": "trace",
"head": [
"**Durchlauf**",
"**index am Anfang**",
"**Artikelnummer an dieser Stelle**",
"**gleich 4?**"
],
"rows": [
[
"=1",
"0",
"1",
"nein"
],
[
"=2",
"1",
"3",
"nein"
],
[
"=3",
"2",
"4",
"ja"
]
]
},
{
"id": "s2",
"type": "show",
"blocks": [
{
"t": "p",
"x": "Rückgabewert:"
}
]
},
{
"id": "f3",
"type": "open",
"q": ""
}
],
"solution": [
{
"t": "table",
"head": [
"**Durchlauf**",
"**index am Anfang**",
"**Artikelnummer an dieser Stelle**",
"**gleich 4?**"
],
"rows": [
[
"1",
"0",
"1",
"nein"
],
[
"2",
"1",
"3",
"nein"
],
[
"3",
"2",
"4",
"ja"
]
]
},
{
"t": "p",
"x": "Rückgabewert: 2. Der gesuchte Artikel steht an der dritten Stelle der Liste, also am Index 2."
}
]
},
{
"id": "A2",
"nr": "2",
"tier": "basis",
"title": "Was kommt zurück?",
"x": "Die Liste enthält dieselben vier Artikel.",
"items": [
{
"id": "a",
"type": "open",
"lbl": "a",
"q": "Was liefert `sucheArtikel(3)`?",
"sol": "Das Artikel-Objekt mit der Nummer 3 (Kassensystem Start)."
},
{
"id": "b",
"type": "open",
"lbl": "b",
"q": "Was liefert `sucheArtikel(9)`?",
"sol": "null, denn einen Artikel mit der Nummer 9 gibt es nicht."
},
{
"id": "c",
"type": "field",
"lbl": "c",
"q": "Was liefert `sucheIndex(9)`?",
"sol": "-1",
"num": -1.0
},
{
"id": "d",
"type": "field",
"lbl": "d",
"q": "Was liefert `sucheIndex(1)`?",
"sol": "0",
"num": 0.0
}
],
"solution": [
{
"t": "p",
"x": "a) Das Artikel-Objekt mit der Nummer 3 (Kassensystem Start). b) null, denn einen Artikel mit der Nummer 9 gibt es nicht. c) -1 d) 0"
}
]
},
{
"id": "A3",
"nr": "3",
"tier": "basis",
"title": "Lückencode",
"x": "Die Methode zeigt nur die Artikel, die höchstens einen bestimmten Betrag kosten. Ergänzen Sie die vier Lücken.",
"items": [
{
"id": "s1",
"type": "gaps",
"code": "public void zeigeGuenstigeArtikel(double hoechstpreis) {\n    ⟦⟧ (Artikel a : this.⟦⟧) {\n        ⟦⟧ (a.getPreis() ⟦⟧ hoechstpreis) {\n            System.out.println(a.getBezeichnung());\n        }\n    }\n}",
"gaps": [
[
"for"
],
[
"artikelliste"
],
[
"if"
],
[
"<="
]
]
}
],
"solution": [
{
"t": "p",
"x": "Die Lücken der Reihe nach: for, artikelliste, if, <=."
}
]
},
{
"id": "A4",
"nr": "4",
"tier": "standard",
"title": "Die Artikelverwaltung in BlueJ",
"x": "Legen Sie das Projekt artikelverwaltung an und tippen Sie die Klassen Artikel, Artikelverwaltung und Artikelprogramm ein (oder öffnen Sie das Projekt, das Ihre Lehrkraft in Moodle bereitstellt). Starten Sie das Programm Artikelprogramm.",
"items": [
{
"id": "a",
"type": "field",
"lbl": "a",
"q": "Notieren Sie den neuen Preis des Artikels „Kassensystem Start“ nach der Preiserhöhung:",
"sol": "385.0 Euro (350.0 plus 10 Prozent von 350.0).",
"accept": [
"385.0 Euro"
]
},
{
"id": "b",
"type": "open",
"lbl": "b",
"q": "Ändern Sie die gesuchte Nummer in 9. Was gibt das Programm jetzt in der ersten Zeile aus?",
"sol": "Kein Artikel mit dieser Nummer"
}
],
"solution": [
{
"t": "p",
"x": "a) 385.0 Euro (350.0 plus 10 Prozent von 350.0). b) Kein Artikel mit dieser Nummer"
}
]
},
{
"id": "A5",
"nr": "5",
"tier": "standard",
"title": "Artikel eines Lieferanten",
"x": "Ergänzen Sie in der Klasse Artikelverwaltung die Methode zeigeArtikelVonLieferant. Sie bekommt den Namen eines Lieferanten und gibt die Bezeichnungen aller Artikel dieses Lieferanten aus. Denken Sie daran, wie Texte verglichen werden. Testen Sie mit „Eigenentwicklung“ und mit „Technikgroßhandel Nord“.",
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
"code": "public void zeigeArtikelVonLieferant(String lieferantenname) {\n    for (Artikel a : this.artikelliste) {\n        if (a.getLieferant().equals(lieferantenname)) {\n            System.out.println(a.getBezeichnung());\n        }\n    }\n}"
},
{
"t": "p",
"x": "Test (in der main-Methode der Klasse Artikelprogramm):"
},
{
"t": "code",
"code": "Artikelverwaltung verwaltung = new Artikelverwaltung();\nverwaltung.addArtikel(new Artikel(1, \"Lagerverwaltung Basic\", 490.0, \"Eigenentwicklung\"));\nverwaltung.addArtikel(new Artikel(3, \"Kassensystem Start\", 350.0, \"Eigenentwicklung\"));\nverwaltung.addArtikel(new Artikel(4, \"Schulung (1 Tag)\", 680.0, \"Eigenentwicklung\"));\nverwaltung.addArtikel(new Artikel(6, \"Barcode-Scanner\", 129.5, \"Technikgroßhandel Nord\"));\nverwaltung.zeigeArtikelVonLieferant(\"Eigenentwicklung\");\nSystem.out.println(\"---\");\nverwaltung.zeigeArtikelVonLieferant(\"Technikgroßhandel Nord\");",
"out": "Lagerverwaltung Basic\nKassensystem Start\nSchulung (1 Tag)\n---\nBarcode-Scanner"
},
{
"t": "p",
"x": "Erklärung: Das Muster ist „Schleife plus Auswahl“. Der Lieferant ist ein Text, deshalb wird mit equals verglichen."
}
]
},
{
"id": "A6",
"nr": "6",
"tier": "standard",
"title": "Fehlersuche",
"x": "Die drei Programmstücke lassen sich übersetzen. Trotzdem steckt in jedem ein Fehler. Beschreiben Sie den Fehler und die Folge.",
"items": [
{
"id": "s1",
"type": "bugs",
"lines": [
"int index = 0;",
"while (index <= this.artikelliste.size()) {",
"    System.out.println(this.artikelliste.get(index).getBezeichnung());",
"    index = index + 1;",
"}"
],
"errors": {
"2": "Fehler"
}
},
{
"id": "f2",
"type": "open",
"q": ""
},
{
"id": "s3",
"type": "show",
"blocks": [
{
"t": "code",
"code": " 1  for (Artikel a : this.artikelliste) {\n 2      if (a.getLieferant() == lieferantenname) {\n 3          System.out.println(a.getBezeichnung());\n 4      }\n 5  }"
}
]
},
{
"id": "f4",
"type": "open",
"q": ""
},
{
"id": "s5",
"type": "show",
"blocks": [
{
"t": "code",
"code": " 1  Artikel gefunden = verwaltung.sucheArtikel(9);\n 2  System.out.println(gefunden.getBezeichnung());"
}
]
},
{
"id": "f6",
"type": "open",
"q": ""
}
],
"solution": [
{
"t": "ul",
"items": [
"Erstes Programmstück, Zeile 2: `<=` ist falsch. Beim letzten Durchlauf hat index den Wert size(). Diese Stelle gibt es nicht. Folge: Alle Artikel werden ausgegeben, danach bricht das Programm mit einer IndexOutOfBoundsException ab. Richtig ist `index < this.artikelliste.size()`.",
"Zweites Programmstück, Zeile 2: Texte werden mit == verglichen. Folge: Die Bedingung kann falsch sein, obwohl die Texte gleich lauten. Dann fehlen Artikel in der Ausgabe. Richtig ist `a.getLieferant().equals(lieferantenname)`.",
"Drittes Programmstück, Zeile 2: Einen Artikel mit der Nummer 9 gibt es nicht. In gefunden steht null. Folge: Der Aufruf getBezeichnung() führt zum Abbruch mit einer NullPointerException. Richtig ist die Prüfung `if (gefunden != null) { … }` vor dem Aufruf."
]
}
]
},
{
"id": "A7",
"nr": "7",
"tier": "experte",
"title": "Einen Artikel löschen",
"x": "Ergänzen Sie die Methode loescheArtikel. Sie bekommt eine Artikelnummer. Sie sucht mit sucheIndex die Stelle des Artikels. Wird der Artikel gefunden, löscht sie ihn mit remove und gibt true zurück. Sonst gibt sie false zurück.",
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
"x": "*Gemeinsame Lösung für die Aufgaben 7, 8."
},
{
"t": "code",
"code": "// Aufgabe 7\npublic boolean loescheArtikel(int nummer) {\n    int index = this.sucheIndex(nummer);\n    if (index >= 0) {\n        this.artikelliste.remove(index);\n        return true;\n    } else {\n        return false;\n    }\n}\n\n// Aufgabe 8\npublic double berechneDurchschnittspreis() {\n    if (this.artikelliste.size() == 0) {\n        return 0.0;\n    }\n    double summe = 0.0;\n    for (Artikel a : this.artikelliste) {\n        summe = summe + a.getPreis();\n    }\n    return summe / this.artikelliste.size();\n}\nArtikelverwaltung verwaltung = new Artikelverwaltung();\nSystem.out.println(verwaltung.berechneDurchschnittspreis());\nverwaltung.addArtikel(new Artikel(1, \"Lagerverwaltung Basic\", 490.0, \"Eigenentwicklung\"));\nverwaltung.addArtikel(new Artikel(3, \"Kassensystem Start\", 350.0, \"Eigenentwicklung\"));\nverwaltung.addArtikel(new Artikel(4, \"Schulung (1 Tag)\", 680.0, \"Eigenentwicklung\"));\nverwaltung.addArtikel(new Artikel(6, \"Barcode-Scanner\", 129.5, \"Technikgroßhandel Nord\"));\nSystem.out.println(verwaltung.berechneDurchschnittspreis());\nSystem.out.println(verwaltung.loescheArtikel(3));\nSystem.out.println(verwaltung.loescheArtikel(9));\nverwaltung.zeigeAlle();",
"out": "0.0\n412.375\ntrue\nfalse\n1 Lagerverwaltung Basic: 490.0 Euro\n4 Schulung (1 Tag): 680.0 Euro\n6 Barcode-Scanner: 129.5 Euro"
},
{
"t": "p",
"x": "Erklärung zu Aufgabe 7: sucheIndex liefert -1, wenn es den Artikel nicht gibt. Ein gültiger Index ist immer mindestens 0. Erklärung zu Aufgabe 8: Bei einer leeren Liste würde durch 0 geteilt. Bei Kommazahlen bricht Java dabei nicht ab, sondern liefert das Ergebnis NaN („keine Zahl“). Deshalb prüft die Methode zuerst, ob die Liste leer ist, und gibt dann 0.0 zurück."
}
]
},
{
"id": "A8",
"nr": "8",
"tier": "experte",
"title": "Der Durchschnittspreis",
"x": "Ergänzen Sie die Methode berechneDurchschnittspreis(). Sie addiert alle Preise und teilt die Summe durch die Anzahl der Artikel. Was muss die Methode beachten, wenn die Liste leer ist?",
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
"x": "*Gemeinsame Lösung für die Aufgaben 7, 8."
},
{
"t": "code",
"code": "// Aufgabe 7\npublic boolean loescheArtikel(int nummer) {\n    int index = this.sucheIndex(nummer);\n    if (index >= 0) {\n        this.artikelliste.remove(index);\n        return true;\n    } else {\n        return false;\n    }\n}\n\n// Aufgabe 8\npublic double berechneDurchschnittspreis() {\n    if (this.artikelliste.size() == 0) {\n        return 0.0;\n    }\n    double summe = 0.0;\n    for (Artikel a : this.artikelliste) {\n        summe = summe + a.getPreis();\n    }\n    return summe / this.artikelliste.size();\n}\nArtikelverwaltung verwaltung = new Artikelverwaltung();\nSystem.out.println(verwaltung.berechneDurchschnittspreis());\nverwaltung.addArtikel(new Artikel(1, \"Lagerverwaltung Basic\", 490.0, \"Eigenentwicklung\"));\nverwaltung.addArtikel(new Artikel(3, \"Kassensystem Start\", 350.0, \"Eigenentwicklung\"));\nverwaltung.addArtikel(new Artikel(4, \"Schulung (1 Tag)\", 680.0, \"Eigenentwicklung\"));\nverwaltung.addArtikel(new Artikel(6, \"Barcode-Scanner\", 129.5, \"Technikgroßhandel Nord\"));\nSystem.out.println(verwaltung.berechneDurchschnittspreis());\nSystem.out.println(verwaltung.loescheArtikel(3));\nSystem.out.println(verwaltung.loescheArtikel(9));\nverwaltung.zeigeAlle();",
"out": "0.0\n412.375\ntrue\nfalse\n1 Lagerverwaltung Basic: 490.0 Euro\n4 Schulung (1 Tag): 680.0 Euro\n6 Barcode-Scanner: 129.5 Euro"
},
{
"t": "p",
"x": "Erklärung zu Aufgabe 7: sucheIndex liefert -1, wenn es den Artikel nicht gibt. Ein gültiger Index ist immer mindestens 0. Erklärung zu Aufgabe 8: Bei einer leeren Liste würde durch 0 geteilt. Bei Kommazahlen bricht Java dabei nicht ab, sondern liefert das Ergebnis NaN („keine Zahl“). Deshalb prüft die Methode zuerst, ob die Liste leer ist, und gibt dann 0.0 zurück."
}
]
}
],
"reflexion": {
"q": "Für welche Aufgabe haben Sie heute die for-each-Schleife gewählt, für welche die while-Schleife? Woran haben Sie die Entscheidung festgemacht?",
"a": "Die for-each-Schleife passt, wenn jedes Element besucht wird und die Stelle in der Liste keine Rolle spielt (alle anzeigen, alle Preise erhöhen, Artikel eines Lieferanten zeigen, Artikel suchen). Die while-Schleife mit Index passt, wenn die Stelle des Elements gebraucht wird, zum Beispiel zum Löschen mit remove(index)."
},
"bezug": "Bildungsplan 12.1 (Suche und Aktualisierung einer Liste, while und for-each mit ArrayList)",
"bild": {
"id": "IMG-12.1-M16-01",
"alt": "Eine Person geht mit einer Lupe an einer langen Regalreihe mit gleichen Kartons entlang und findet einen leuchtenden Karton.",
"prompt": "Flache Vektor-Illustration im freundlichen Lehrbuchstil, Pastellfarben (Gelb #FFF1A8, Hellblau #CFE3FF, Mintgrün #D3F2D9, Rosa #FFD6E2) mit Akzenten in Dunkelblau #2B3A8F, klare dunkle Konturen, leicht verspielt, heller Hintergrund (#FBFAF6). Ort: das helle Büro der wheresoft GmbH, eines kleinen Softwarehauses. Personen jugendlich bis jung erwachsen, divers, freundlich. Motiv: Eine Person geht mit einer Lupe an einer langen Regalreihe mit gleichen Kartons entlang und findet einen leuchtenden Karton. Daneben hebt ein Etikettiergerät die Preisschilder aller Kartons mit einem Pfeil nach oben an. Kein Text, keine Buchstaben, keine Ziffern, keine Logos im Bild.",
"format": "16:9, mindestens 1600 × 900 Pixel"
},
"einstiegLsg": [
{
"t": "p",
"x": "**a)** Anfügen mit add(element), Anzahl mit size(). b) Den Index 0. c) „Für jede Rechnungsposition p in der Liste positionen: Führe den Rumpf aus.“"
}
]
};
