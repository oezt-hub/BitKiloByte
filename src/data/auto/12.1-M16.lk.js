window.LEHRKRAFT = window.LEHRKRAFT || {};
window.LEHRKRAFT["12.1-M16"] = {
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
"x": "Die Suche an der Tafel mit vier Karteikarten nachspielen (Artikelnummern 1, 3, 4, 6). Eine Person ist „die Schleife“ und fragt jede Karte: „Bist du die Nummer 4?“ Danach den Code lesen. Die Rückgabe null mit der Suche nach der Nummer 9 zeigen."
},
{
"l": "Arbeitsphase",
"m": 35,
"so": "Einzelarbeit / Partnerarbeit",
"x": "Aufgaben 1 bis 3 auf Papier, Aufgabe 4 und Aufgabe 5 am Rechner, Aufgabe 6 auf Papier."
},
{
"l": "Sicherung und Reflexion",
"m": 15,
"so": "Plenum",
"x": "Aufgabe 6 gemeinsam, Reflexionsfrage."
}
],
"qa": [],
"pool": [
{
"id": "12.1-M16-A1",
"afb": "I",
"p": 5,
"type": "open",
"q": "**Die Suche verfolgen**. Die Liste enthält die vier Artikel aus dem Informationsteil in dieser Reihenfolge: Nummer 1, Nummer 3, Nummer 4, Nummer 6. Verfolgen Sie den Aufruf `sucheIndex(4)`. Rückgabewert:",
"loesung": "Rückgabewert: 2. Der gesuchte Artikel steht an der dritten Stelle der Liste, also am Index 2.",
"eh": [
{
"p": 4,
"x": "vollständig und fachlich richtig (siehe Lösung)"
},
{
"p": 1,
"x": "vollständig und fachlich richtig (siehe Lösung)"
}
],
"space": 100,
"auto": true
},
{
"id": "12.1-M16-A2",
"afb": "I",
"p": 4,
"type": "open",
"q": "**Was kommt zurück?**. Die Liste enthält dieselben vier Artikel.\na) Was liefert `sucheArtikel(3)`?\nb) Was liefert `sucheArtikel(9)`?\nc) Was liefert `sucheIndex(9)`?\nd) Was liefert `sucheIndex(1)`?",
"loesung": "a) Das Artikel-Objekt mit der Nummer 3 (Kassensystem Start). b) null, denn einen Artikel mit der Nummer 9 gibt es nicht. c) -1 d) 0",
"eh": [
{
"p": 1,
"x": "a) Das Artikel-Objekt mit der Nummer 3 (Kassensystem Start)."
},
{
"p": 1,
"x": "b) null, denn einen Artikel mit der Nummer 9 gibt es nicht."
},
{
"p": 1,
"x": "c) -1"
},
{
"p": 1,
"x": "d) 0"
}
],
"space": 160,
"auto": true
},
{
"id": "12.1-M16-A3",
"afb": "I",
"p": 2,
"type": "open",
"q": "**Lückencode**. Die Methode zeigt nur die Artikel, die höchstens einen bestimmten Betrag kosten. Ergänzen Sie die vier Lücken.",
"loesung": "Die Lücken der Reihe nach: for, artikelliste, if, <=.",
"eh": [
{
"p": 2,
"x": "vollständig und fachlich richtig (siehe Lösung)"
}
],
"space": 70,
"auto": true,
"code": "public void zeigeGuenstigeArtikel(double hoechstpreis) {\n    _____ (Artikel a : this._____) {\n        _____ (a.getPreis() _____ hoechstpreis) {\n            System.out.println(a.getBezeichnung());\n        }\n    }\n}",
"lines": false
},
{
"id": "12.1-M16-A4",
"afb": "II",
"p": 2,
"type": "open",
"q": "**Die Artikelverwaltung in BlueJ**. Legen Sie das Projekt artikelverwaltung an und tippen Sie die Klassen Artikel, Artikelverwaltung und Artikelprogramm ein (oder öffnen Sie das Projekt, das Ihre Lehrkraft in Moodle bereitstellt). Starten Sie das Programm Artikelprogramm.\na) Notieren Sie den neuen Preis des Artikels „Kassensystem Start“ nach der Preiserhöhung:\nb) Ändern Sie die gesuchte Nummer in 9. Was gibt das Programm jetzt in der ersten Zeile aus?",
"loesung": "a) 385.0 Euro (350.0 plus 10 Prozent von 350.0). b) Kein Artikel mit dieser Nummer",
"eh": [
{
"p": 1,
"x": "a) 385.0 Euro (350.0 plus 10 Prozent von 350.0)."
},
{
"p": 1,
"x": "b) Kein Artikel mit dieser Nummer"
}
],
"space": 100,
"auto": true
},
{
"id": "12.1-M16-A5",
"afb": "II",
"p": 4,
"type": "open",
"q": "**Artikel eines Lieferanten**. Ergänzen Sie in der Klasse Artikelverwaltung die Methode zeigeArtikelVonLieferant. Sie bekommt den Namen eines Lieferanten und gibt die Bezeichnungen aller Artikel dieses Lieferanten aus. Denken Sie daran, wie Texte verglichen werden. Testen Sie mit „Eigenentwicklung“ und mit „Technikgroßhandel Nord“.",
"loesung": "Test (in der main-Methode der Klasse Artikelprogramm): Erklärung: Das Muster ist „Schleife plus Auswahl“. Der Lieferant ist ein Text, deshalb wird mit equals verglichen.",
"eh": [
{
"p": 4,
"x": "vollständig und fachlich richtig (siehe Lösung)"
}
],
"space": 70,
"auto": true,
"lcode": "public void zeigeArtikelVonLieferant(String lieferantenname) {\n    for (Artikel a : this.artikelliste) {\n        if (a.getLieferant().equals(lieferantenname)) {\n            System.out.println(a.getBezeichnung());\n        }\n    }\n}"
},
{
"id": "12.1-M16-A6",
"afb": "II",
"p": 5,
"type": "open",
"q": "**Fehlersuche**. Die drei Programmstücke lassen sich übersetzen. Trotzdem steckt in jedem ein Fehler. Beschreiben Sie den Fehler und die Folge.",
"loesung": "Siehe Lösung im Blatt.",
"eh": [
{
"p": 2,
"x": "vollständig und fachlich richtig (siehe Lösung)"
},
{
"p": 1,
"x": "vollständig und fachlich richtig (siehe Lösung)"
},
{
"p": 1,
"x": "vollständig und fachlich richtig (siehe Lösung)"
},
{
"p": 1,
"x": "vollständig und fachlich richtig (siehe Lösung)"
}
],
"space": 160,
"auto": true,
"code": "int index = 0;\nwhile (index <= this.artikelliste.size()) {\n    System.out.println(this.artikelliste.get(index).getBezeichnung());\n    index = index + 1;\n}\n\n 1  for (Artikel a : this.artikelliste) {\n 2      if (a.getLieferant() == lieferantenname) {\n 3          System.out.println(a.getBezeichnung());\n 4      }\n 5  }\n\n 1  Artikel gefunden = verwaltung.sucheArtikel(9);\n 2  System.out.println(gefunden.getBezeichnung());",
"lines": true
},
{
"id": "12.1-M16-A7",
"afb": "III",
"p": 4,
"type": "open",
"q": "**Einen Artikel löschen**. Ergänzen Sie die Methode loescheArtikel. Sie bekommt eine Artikelnummer. Sie sucht mit sucheIndex die Stelle des Artikels. Wird der Artikel gefunden, löscht sie ihn mit remove und gibt true zurück. Sonst gibt sie false zurück.",
"loesung": "*Gemeinsame Lösung für die Aufgaben 7, 8. Erklärung zu Aufgabe 7: sucheIndex liefert -1, wenn es den Artikel nicht gibt. Ein gültiger Index ist immer mindestens 0. Erklärung zu Aufgabe 8: Bei einer leeren Liste würde durch 0 geteilt. Bei Kommazahlen bricht Java dabei nicht ab, sondern liefert das Ergebnis NaN („keine Zahl“). Deshalb prüft die Methode zuerst, ob die Liste leer ist, und gibt dann 0.0 zurück.",
"eh": [
{
"p": 4,
"x": "vollständig und fachlich richtig (siehe Lösung)"
}
],
"space": 70,
"auto": true,
"lcode": "// Aufgabe 7\npublic boolean loescheArtikel(int nummer) {\n    int index = this.sucheIndex(nummer);\n    if (index >= 0) {\n        this.artikelliste.remove(index);\n        return true;\n    } else {\n        return false;\n    }\n}\n\n// Aufgabe 8\npublic double berechneDurchschnittspreis() {\n    if (this.artikelliste.size() == 0) {\n        return 0.0;\n    }\n    double summe = 0.0;\n    for (Artikel a : this.artikelliste) {\n        summe = summe + a.getPreis();\n    }\n    return summe / this.artikelliste.size();\n}\nArtikelverwaltung verwaltung = new Artikelverwaltung();\nSystem.out.println(verwaltung.berechneDurchschnittspreis());\nverwaltung.addArtikel(new Artikel(1, \"Lagerverwaltung Basic\", 490.0, \"Eigenentwicklung\"));\nverwaltung.addArtikel(new Artikel(3, \"Kassensystem Start\", 350.0, \"Eigenentwicklung\"));\nverwaltung.addArtikel(new Artikel(4, \"Schulung (1 Tag)\", 680.0, \"Eigenentwicklung\"));\nverwaltung.addArtikel(new Artikel(6, \"Barcode-Scanner\", 129.5, \"Technikgroßhandel Nord\"));\nSystem.out.println(verwaltung.berechneDurchschnittspreis());\nSystem.out.println(verwaltung.loescheArtikel(3));\nSystem.out.println(verwaltung.loescheArtikel(9));\nverwaltung.zeigeAlle();"
},
{
"id": "12.1-M16-A8",
"afb": "III",
"p": 4,
"type": "open",
"q": "**Der Durchschnittspreis**. Ergänzen Sie die Methode berechneDurchschnittspreis(). Sie addiert alle Preise und teilt die Summe durch die Anzahl der Artikel. Was muss die Methode beachten, wenn die Liste leer ist?",
"loesung": "*Gemeinsame Lösung für die Aufgaben 7, 8. Erklärung zu Aufgabe 7: sucheIndex liefert -1, wenn es den Artikel nicht gibt. Ein gültiger Index ist immer mindestens 0. Erklärung zu Aufgabe 8: Bei einer leeren Liste würde durch 0 geteilt. Bei Kommazahlen bricht Java dabei nicht ab, sondern liefert das Ergebnis NaN („keine Zahl“). Deshalb prüft die Methode zuerst, ob die Liste leer ist, und gibt dann 0.0 zurück.",
"eh": [
{
"p": 4,
"x": "vollständig und fachlich richtig (siehe Lösung)"
}
],
"space": 70,
"auto": true,
"lcode": "// Aufgabe 7\npublic boolean loescheArtikel(int nummer) {\n    int index = this.sucheIndex(nummer);\n    if (index >= 0) {\n        this.artikelliste.remove(index);\n        return true;\n    } else {\n        return false;\n    }\n}\n\n// Aufgabe 8\npublic double berechneDurchschnittspreis() {\n    if (this.artikelliste.size() == 0) {\n        return 0.0;\n    }\n    double summe = 0.0;\n    for (Artikel a : this.artikelliste) {\n        summe = summe + a.getPreis();\n    }\n    return summe / this.artikelliste.size();\n}\nArtikelverwaltung verwaltung = new Artikelverwaltung();\nSystem.out.println(verwaltung.berechneDurchschnittspreis());\nverwaltung.addArtikel(new Artikel(1, \"Lagerverwaltung Basic\", 490.0, \"Eigenentwicklung\"));\nverwaltung.addArtikel(new Artikel(3, \"Kassensystem Start\", 350.0, \"Eigenentwicklung\"));\nverwaltung.addArtikel(new Artikel(4, \"Schulung (1 Tag)\", 680.0, \"Eigenentwicklung\"));\nverwaltung.addArtikel(new Artikel(6, \"Barcode-Scanner\", 129.5, \"Technikgroßhandel Nord\"));\nSystem.out.println(verwaltung.berechneDurchschnittspreis());\nSystem.out.println(verwaltung.loescheArtikel(3));\nSystem.out.println(verwaltung.loescheArtikel(9));\nverwaltung.zeigeAlle();"
}
],
"ziel": "Die Lernenden suchen in einer ArrayList ein Objekt, wählen Objekte nach einem Merkmal aus, ändern alle Objekte einer Liste und prüfen das Suchergebnis auf null.",
"kopien": "Blatt M16 für alle. Vier Karteikarten.",
"vorbereitung": "Das Projekt artikelverwaltung mit den drei Klassen in Moodle bereitstellen. Das Abtippen kostet sonst rund 20 Minuten.",
"stolpersteine": "`<=` statt `<` bei der Schleife mit Index. Vergleich von Texten mit ==. Fehlende Prüfung auf null. Die Vorstellung, nach `return a;` laufe die Schleife weiter: return beendet die ganze Methode sofort.",
"hinweise": [
"**Hinweis zum Bildungsplan:** Suche und Aktualisierung einer Liste mit while und for-each sind Inhalte des Bildungsplans 12.1. Fällt das Blatt weg, mindestens die Methode sucheArtikel auf Blatt M15 als Zusatzbeispiel besprechen."
]
};
