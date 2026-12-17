window.LEHRKRAFT = window.LEHRKRAFT || {};
window.LEHRKRAFT["12.1-S2"] = {
"auto": true,
"ablauf": [
{
"l": "Einweisung",
"m": 5,
"so": "Plenum / Einzelarbeit",
"x": "Arbeitsweise und Ruhe-Regel klären. Die Klausurschreibenden sitzen getrennt."
},
{
"l": "Aufwärmen und Spickzettel lesen",
"m": 15,
"so": "Einzelarbeit / Partnerarbeit",
"x": ""
},
{
"l": "Stationen 1 bis 7 in Einzelarbeit, leise Partnerhilfe ist erlaubt",
"m": 55,
"so": "Einzelarbeit / Partnerarbeit",
"x": "Stationen 8 und 9 für Schnelle."
},
{
"l": "Selbstkontrolle mit dem ausliegenden Lösungsblatt und Checkliste",
"m": 15,
"so": "Plenum / Einzelarbeit",
"x": ""
}
],
"qa": [],
"pool": [
{
"id": "12.1-S2-A1",
"afb": "I",
"p": 5,
"type": "open",
"q": "**Bedingungen auswerten**. Es gilt: bestand hat den Wert 4, mindestbestand hat den Wert 5, bezeichnung hat den Wert \"Barcode-Scanner\". Schreiben Sie wahr oder falsch.\na) `bestand < mindestbestand`\nb) `bestand >= 4`\nc) `bestand == mindestbestand`\nd) `bezeichnung.equals(\"Barcode-Scanner\")`\ne) `bestand != 4`",
"loesung": "a) wahr (4 ist kleiner als 5) b) wahr c) falsch d) wahr e) falsch (bestand ist 4)",
"eh": [
{
"p": 1,
"x": "a) wahr (4 ist kleiner als 5)"
},
{
"p": 1,
"x": "b) wahr"
},
{
"p": 1,
"x": "c) falsch"
},
{
"p": 1,
"x": "d) wahr"
},
{
"p": 1,
"x": "e) falsch (bestand ist 4)"
}
],
"space": 190,
"auto": true
},
{
"id": "12.1-S2-A2",
"afb": "I",
"p": 9,
"type": "open",
"q": "**Wertetabelle zur Schleife**. Jede Woche werden 3 Barcode-Scanner verkauft. Verfolgen Sie das Programmstück und notieren Sie die Ausgabe. Ausgabe:",
"loesung": "Siehe Lösung im Blatt.",
"eh": [
{
"p": 5,
"x": "vollständig und fachlich richtig (siehe Lösung)"
},
{
"p": 4,
"x": "vollständig und fachlich richtig (siehe Lösung)"
}
],
"space": 100,
"auto": true,
"code": "int bestand = 10;\nint wochen = 0;\nwhile (bestand >= 5) {\n    bestand = bestand - 3;\n    wochen = wochen + 1;\n}\nSystem.out.println(\"Nach \" + wochen + \" Wochen nachbestellen, Bestand: \" + bestand);",
"lines": false,
"lcode": "int bestand = 10;\nint wochen = 0;\nwhile (bestand >= 5) {\n    bestand = bestand - 3;\n    wochen = wochen + 1;\n}\nSystem.out.println(\"Nach \" + wochen + \" Wochen nachbestellen, Bestand: \" + bestand);"
},
{
"id": "12.1-S2-A3",
"afb": "I",
"p": 2,
"type": "open",
"q": "**Eine Liste verfolgen**. Welche Elemente stehen am Ende in der Liste? Was wird ausgegeben? Inhalt der Liste: Ausgabe:",
"loesung": "Inhalt der Liste: Index 0 Barcode-Scanner, Index 1 Kassenlade, Index 2 Bondrucker. Der Etikettendrucker wurde gelöscht, die Kassenlade ist aufgerückt.",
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
"code": "ArrayList<String> geraete = new ArrayList<String>();\ngeraete.add(\"Barcode-Scanner\");\ngeraete.add(\"Etikettendrucker\");\ngeraete.add(\"Kassenlade\");\ngeraete.remove(1);\ngeraete.add(\"Bondrucker\");\nSystem.out.println(geraete.size());\nSystem.out.println(geraete.get(1));",
"lines": false,
"lcode": "ArrayList<String> geraete = new ArrayList<String>();\ngeraete.add(\"Barcode-Scanner\");\ngeraete.add(\"Etikettendrucker\");\ngeraete.add(\"Kassenlade\");\ngeraete.remove(1);\ngeraete.add(\"Bondrucker\");\nSystem.out.println(geraete.size());\nSystem.out.println(geraete.get(1));"
},
{
"id": "12.1-S2-A4",
"afb": "I",
"p": 1,
"type": "open",
"q": "**Ausgabe vorhersagen**. Verwenden Sie die Klassen vom Spickzettel.",
"loesung": "Erklärung: Nachbestellt wird, wenn der Bestand kleiner als der Mindestbestand ist. Barcode-Scanner: 4 ist kleiner als 5. Kassenlade: 0 ist kleiner als 2. Etikettendrucker: 7 ist nicht kleiner als 3. Bondrucker: 6 ist nicht kleiner als 6 (der Grenzwert gehört bei < nicht dazu).",
"eh": [
{
"p": 1,
"x": "vollständig und fachlich richtig (siehe Lösung)"
}
],
"space": 70,
"auto": true,
"code": "public class Lagerprogramm {\n    public static void main(String[] args) {\n        Lager lager = new Lager();\n        lager.addArtikel(new Lagerartikel(\"Barcode-Scanner\", 4, 5));\n        lager.addArtikel(new Lagerartikel(\"Etikettendrucker\", 7, 3));\n        lager.addArtikel(new Lagerartikel(\"Kassenlade\", 0, 2));\n        lager.addArtikel(new Lagerartikel(\"Bondrucker\", 6, 6));\n        lager.zeigeNachbestellliste();\n    }\n}",
"lines": false
},
{
"id": "12.1-S2-A5",
"afb": "II",
"p": 1,
"type": "open",
"q": "**Die Klassen in BlueJ**. Legen Sie das Projekt lager an. Tippen Sie die Klassen Lagerartikel, Lager und Lagerprogramm ein und prüfen Sie Ihre Vorhersage aus Station 4. ☐ Das Programm läuft und meine Vorhersage stimmt (oder ich habe meinen Fehler verstanden).\nIhre Lösung:",
"loesung": "Die Ausgabe in BlueJ stimmt mit Station 4 überein.",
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
"id": "12.1-S2-A6",
"afb": "II",
"p": 2,
"type": "open",
"q": "**Eine neue Methode mit Schleife**. Ergänzen Sie in der Klasse Lager die Methode berechneGesamtbestand(). Sie gibt die Summe der Bestände aller Artikel zurück. Testen Sie mit den vier Artikeln aus Station 4. Gesamtbestand:",
"loesung": "Gesamtbestand: 17 (4 plus 7 plus 0 plus 6).",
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
"lcode": "public int berechneGesamtbestand() {\n    int summe = 0;\n    for (Lagerartikel a : this.artikelliste) {\n        summe = summe + a.getBestand();\n    }\n    return summe;\n}\nLager lager = new Lager();\nlager.addArtikel(new Lagerartikel(\"Barcode-Scanner\", 4, 5));\nlager.addArtikel(new Lagerartikel(\"Etikettendrucker\", 7, 3));\nlager.addArtikel(new Lagerartikel(\"Kassenlade\", 0, 2));\nlager.addArtikel(new Lagerartikel(\"Bondrucker\", 6, 6));\nSystem.out.println(lager.berechneGesamtbestand());"
},
{
"id": "12.1-S2-A7",
"afb": "II",
"p": 12,
"type": "open",
"q": "**Fehlersuche**. Das Programmstück enthält fünf Fehler. Notieren Sie die Zeile und die Korrektur.",
"loesung": "Berichtigte Fassung:",
"eh": [
{
"p": 12,
"x": "vollständig und fachlich richtig (siehe Lösung); Teilpunkte nach Anteil"
}
],
"space": 100,
"auto": true,
"code": "ArrayList<String> orte = ArrayList<String>();\norte.add(\"Köln\");\norte.add(Bonn);\nfor (String ort in orte) {\n    if (ort == \"Köln\") {\n        System.out.println(\"Hauptlager\");\n    } else (ort.equals(\"Bonn\")) {\n        System.out.println(\"Außenlager\");\n    }\n}",
"lines": false,
"lcode": "ArrayList<String> orte = new ArrayList<String>();\norte.add(\"Köln\");\norte.add(\"Bonn\");\nfor (String ort : orte) {\n    if (ort.equals(\"Köln\")) {\n        System.out.println(\"Hauptlager\");\n    } else if (ort.equals(\"Bonn\")) {\n        System.out.println(\"Außenlager\");\n    }\n}"
},
{
"id": "12.1-S2-A8",
"afb": "III",
"p": 4,
"type": "open",
"q": "**Lagerabgang mit Prüfung**. Ergänzen Sie in der Klasse Lagerartikel die Methode entnehmen. Sie bekommt eine Menge. Ist genug Bestand da, wird der Bestand verringert. Sonst bleibt der Bestand gleich und die Meldung „Nicht genug Bestand“ erscheint. Testen Sie am Barcode-Scanner (Bestand 4) mit den Mengen 3 und 5.",
"loesung": "Erklärung: Die Menge 3 ist vorhanden, der Bestand sinkt von 4 auf 1. Die Menge 5 ist nicht vorhanden, der Bestand bleibt bei 1.",
"eh": [
{
"p": 4,
"x": "vollständig und fachlich richtig (siehe Lösung)"
}
],
"space": 70,
"auto": true,
"lcode": "public void entnehmen(int menge) {\n    if (menge <= this.bestand) {\n        this.bestand = this.bestand - menge;\n    } else {\n        System.out.println(\"Nicht genug Bestand\");\n    }\n}\nLagerartikel scanner1 = new Lagerartikel(\"Barcode-Scanner\", 4, 5);\nscanner1.entnehmen(3);\nSystem.out.println(scanner1.getBestand());\nscanner1.entnehmen(5);\nSystem.out.println(scanner1.getBestand());"
},
{
"id": "12.1-S2-A9",
"afb": "III",
"p": 1,
"type": "open",
"q": "**Das Klassendiagramm**. Zeichnen Sie das UML-Klassendiagramm für die Klassen Lager und Lagerartikel mit der Assoziation und den Multiplizitäten.",
"loesung": "Erklärung: Das Lager hat ein Attribut vom Typ ArrayList. Daraus wird im Diagramm die Assoziation: Ein Lager lagert beliebig viele Lagerartikel, ein Lagerartikel liegt in genau einem Lager.",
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
"ziel": "Die Lernenden, die nicht mitschreiben, wenden Auswahl, while-Schleife, ArrayList und for-each an einem neuen Beispiel (Lager) selbstständig an und schätzen ihren Lernstand ein.",
"kopien": "Blatt S2 für alle Lernenden ohne Klausur. Die Seiten „Lösungen“ dieses Abschnitts (ohne Lehrkraft-Notiz) dreimal zum Auslegen.",
"vorbereitung": "Rechner für die Stationen 5, 6 und 8 einplanen. Die Klausur selbst dauert 135 Minuten und beginnt deshalb vor der Doppelstunde oder reicht über sie hinaus: Aufsicht absprechen.",
"hinweise": [
"**Hinweis:** Das Blatt wiederholt die Kern-Blätter M10, M12, M13 und M15. Vererbung (M17) kommt bewusst nicht vor, damit das Blatt auch eingesetzt werden kann, wenn die Klausur vor Blatt M17 liegt."
]
};
