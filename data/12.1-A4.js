/* 12.1-A4 (erzeugt mit tools/reihen/r4.js) */
window.CONTENT = window.CONTENT || {};
window.CONTENT["12.1-A4"] = {
 "situation": "Abnahme: Herr Lindner testet die Lagerverwaltung.",
 "ziel": {
  "e": "Sie zeigen Herrn Lindner, dass die Lagerverwaltung alles kann, was vereinbart war. Sie erklären den Code.",
  "s": "Sie weisen nach, dass die Lagerverwaltung alle vereinbarten Anforderungen erfüllt, und übergeben sie mit Erklärungen an Herrn Lindner.",
  "f": "Sie weisen nach, dass die Lagerverwaltung alle vereinbarten Anforderungen erfüllt, und übergeben sie mit Erklärungen an Herrn Lindner."
 },
 "ablauf": [
  {
   "k": "E",
   "l": "Code des Tages",
   "m": 5
  },
  {
   "k": "I",
   "l": "Ablauf der Abnahme",
   "m": 10
  },
  {
   "k": "A",
   "l": "Abnahme im Rollenspiel",
   "m": 55
  },
  {
   "k": "V",
   "l": "Übergabe im Plenum",
   "m": 12
  },
  {
   "k": "R",
   "l": "Mängelliste und Reflexion",
   "m": 8
  }
 ],
 "ichkann": [
  "Ich kann die Assoziation zwischen Artikel und Lieferant erklären.",
  "Ich kann erklären, wie das Lager sucht, summiert und filtert.",
  "Ich kann die Ausgabe des Testprogramms vorhersagen."
 ],
 "begriffe": [
  "Assoziation",
  "ArrayList",
  "for-each",
  "Array"
 ],
 "bild": {
  "id": "IMG-12.1-A4-01",
  "alt": "Eine Auszubildende findet mit einer Lupe eine Rechnung in einer langen Reihe von Rechnungskarten.",
  "cap": "Abnahme: Die Lagerverwaltung summiert und findet jeden Artikel.",
  "prompt": "Flache Vektor-Illustration im freundlichen Lehrbuchstil, Pastellfarben (Gelb #FFF1A8, Hellblau #CFE3FF, Mintgrün #D3F2D9, Rosa #FFD9E1), klare dunkle Konturen, leicht verspielt, heller Hintergrund (#FBFAF6). Motiv: Über einen langen Schreibtisch läuft eine Reihe gleich aussehender Rechnungskarten, wie auf einem Förderband. Eine Auszubildende hält eine große Lupe über eine Karte, die dadurch hervorgehoben leuchtet. Am Ende der Reihe sammelt eine Ablageschale alle Karten zu einem ordentlichen Stapel (die Summe). Ein Buchhalter mit Klemmbrett steht daneben und lächelt zufrieden. Alle Personen sind divers dargestellt (Alter, Geschlecht, Herkunft). WICHTIG: keinerlei Text, Buchstaben, Ziffern, Zahlen oder Logos im Bild, auch nicht auf Bildschirmen, Papieren oder Schildern. Querformat 16:9."
 },
 "info": [
  {
   "title": "So läuft die Abnahme",
   "blocks": [
    {
     "t": "p",
     "x": {
      "e": "Die Abnahme ist der Abschluss der Reihe. Sie prüfen das Produkt mit der Checkliste. Es gibt keine Note. Sie sehen, was schon klappt und was Sie noch verbessern.",
      "s": "Die Abnahme ist der Abschluss der Reihe. Sie **kontrollieren** das Produkt mit der Checkliste und **bewerten** Ihre Arbeit. Es gibt keine Note. Die Abnahme zeigt, was schon sitzt und was Sie nacharbeiten.",
      "f": "Die Abnahme schließt die Reihe ab: Sie **kontrollieren** das Handlungsprodukt anhand der vereinbarten Anforderungen und **bewerten** Ihren Arbeitsprozess. Sie ist keine Leistungsüberprüfung, sondern zeigt Stärken und Nacharbeitsbedarf."
     }
    },
    {
     "t": "ol",
     "items": [
      "**Testen:** Gehen Sie die Checkliste „Fertig ist es, wenn …“ durch. Notieren Sie, was fehlt.",
      "**Testlauf:** Sagen Sie vorher, was das Programm ausgibt, und rechnen Sie nach, ob es stimmt.",
      "**Übergeben:** Erklären Sie den Code so, dass eine Kollegin ihn später pflegen kann, und schreiben Sie eine kurze Anleitung für Herrn Lindner.",
      "**Rückfragen beantworten:** Der Auftraggeber fragt nach, warum Sie etwas so gelöst haben.",
      "**Nachbessern:** Notieren Sie Mängel und beheben Sie sie oder setzen Sie einen Änderungswunsch um."
     ]
    },
    {
     "t": "box",
     "kind": "tipp",
     "x": "So läuft eine Abnahme auch im Betrieb: Der Auftraggeber prüft das Produkt gegen die vereinbarten Anforderungen und bestätigt die Übergabe im **Abnahmeprotokoll**. Offene Mängel werden mit einem Termin nachgebessert."
    },
    {
     "t": "box",
     "kind": "merke",
     "x": "**Rollenspiel:** Eine Person ist Entwickler/in und stellt das Produkt vor. Die andere spielt den Auftraggeber, prüft mit der Checkliste und fragt nach. Nach jedem Abschnitt tauschen Sie die Rollen."
    }
   ]
  },
  {
   "title": "Das Produkt: Lieferant, Artikel, Lager und LagerTest",
   "blocks": [
    {
     "t": "uml",
     "classes": [
      {
       "name": "Lager",
       "attrs": [
        "- artikelListe : ArrayList<Artikel>"
       ],
       "meths": [
        "+ Lager()",
        "+ hinzufuegen(a : Artikel) : void",
        "+ getAnzahl() : int",
        "+ alleAnzeigen() : void",
        "+ gesamtBestand() : int",
        "+ suche(artikelnr : int) : Artikel",
        "+ auslagern(artikelnr : int, menge : int) : void",
        "+ knappeVonLieferant(firma : String) : void"
       ]
      },
      {
       "name": "Artikel",
       "attrs": [
        "- artikelnr : int",
        "- bezeichnung : String",
        "- bestand : int",
        "- lieferant : Lieferant"
       ],
       "meths": [
        "+ Artikel(artikelnr : int, bezeichnung : String, bestand : int, lieferant : Lieferant)",
        "+ getArtikelnr() : int",
        "+ getBestand() : int",
        "+ getLieferant() : Lieferant",
        "+ istKnapp() : boolean",
        "+ auslagern(menge : int) : void",
        "+ anzeigen() : void"
       ]
      },
      {
       "name": "Lieferant",
       "attrs": [
        "- nummer : int",
        "- firma : String",
        "- ort : String"
       ],
       "meths": [
        "+ Lieferant(nummer : int, firma : String, ort : String)",
        "+ getFirma() : String",
        "+ getOrt() : String",
        "+ setOrt(ort : String) : void"
       ]
      }
     ],
     "rel": [
      {
       "a": 0,
       "b": 1,
       "type": "assoc",
       "dir": true,
       "la": "1",
       "lb": "*",
       "label": "verwaltet"
      },
      {
       "a": 1,
       "b": 2,
       "type": "assoc",
       "dir": true,
       "la": "*",
       "lb": "1",
       "label": "kommt von"
      }
     ],
     "cap": "Die fertige Lagerverwaltung"
    },
    {
     "t": "code",
     "code": "import java.util.ArrayList;\n\npublic class Lager\n{\n    private ArrayList<Artikel> artikelListe;\n\n    public Lager()\n    {\n        artikelListe = new ArrayList<Artikel>();\n    }\n\n    public void hinzufuegen(Artikel a)\n    {\n        artikelListe.add(a);\n    }\n\n    public int getAnzahl()\n    {\n        return artikelListe.size();\n    }\n\n    public void alleAnzeigen()\n    {\n        for (Artikel a : artikelListe)\n        {\n            a.anzeigen();\n        }\n    }\n\n    public int gesamtBestand()\n    {\n        int summe = 0;\n        for (Artikel a : artikelListe)\n        {\n            summe = summe + a.getBestand();\n        }\n        return summe;\n    }\n\n    public Artikel suche(int artikelnr)\n    {\n        for (Artikel a : artikelListe)\n        {\n            if (a.getArtikelnr() == artikelnr)\n            {\n                return a;\n            }\n        }\n        return null;\n    }\n\n    public void auslagern(int artikelnr, int menge)\n    {\n        Artikel a = suche(artikelnr);\n        if (a != null)\n        {\n            a.auslagern(menge);\n        }\n        else\n        {\n            System.out.println(\"Artikel \" + artikelnr + \" nicht gefunden.\");\n        }\n    }\n\n    public void knappeVonLieferant(String firma)\n    {\n        for (Artikel a : artikelListe)\n        {\n            if (a.istKnapp() && a.getLieferant().getFirma().equals(firma))\n            {\n                a.anzeigen();\n            }\n        }\n    }\n}",
     "title": "Lager.java"
    },
    {
     "t": "code",
     "code": "public class Artikel\n{\n    private int artikelnr;\n    private String bezeichnung;\n    private int bestand;\n    private Lieferant lieferant;\n\n    public Artikel(int artikelnr, String bezeichnung, int bestand, Lieferant lieferant)\n    {\n        this.artikelnr = artikelnr;\n        this.bezeichnung = bezeichnung;\n        this.bestand = bestand;\n        this.lieferant = lieferant;\n    }\n\n    public int getArtikelnr()\n    {\n        return artikelnr;\n    }\n\n    public String getBezeichnung()\n    {\n        return bezeichnung;\n    }\n\n    public int getBestand()\n    {\n        return bestand;\n    }\n\n    public Lieferant getLieferant()\n    {\n        return lieferant;\n    }\n\n    public boolean istKnapp()\n    {\n        return bestand < 5;\n    }\n\n    public void auslagern(int menge)\n    {\n        bestand = bestand - menge;\n    }\n\n    public void anzeigen()\n    {\n        System.out.println(artikelnr + \" | \" + bezeichnung + \" | \" + bestand + \" Stück | \" + lieferant.getFirma());\n    }\n}",
     "title": "Artikel.java"
    },
    {
     "t": "code",
     "code": "public class Lieferant\n{\n    private int nummer;\n    private String firma;\n    private String ort;\n\n    public Lieferant(int nummer, String firma, String ort)\n    {\n        this.nummer = nummer;\n        this.firma = firma;\n        this.ort = ort;\n    }\n\n    public int getNummer()\n    {\n        return nummer;\n    }\n\n    public String getFirma()\n    {\n        return firma;\n    }\n\n    public String getOrt()\n    {\n        return ort;\n    }\n\n    public void setOrt(String ort)\n    {\n        this.ort = ort;\n    }\n}",
     "title": "Lieferant.java"
    },
    {
     "t": "code",
     "code": "public class LagerTest\n{\n    public static void main(String[] args)\n    {\n        Lieferant l1 = new Lieferant(71, \"Scantec GmbH\", \"Bielefeld\");\n        Lieferant l2 = new Lieferant(72, \"Printwerk AG\", \"Essen\");\n        Lager lager = new Lager();\n        lager.hinzufuegen(new Artikel(2001, \"Barcode-Scanner\", 8, l1));\n        lager.hinzufuegen(new Artikel(2002, \"Etikettendrucker\", 3, l2));\n        lager.hinzufuegen(new Artikel(2003, \"Thermorollen\", 40, l2));\n        System.out.println(\"Bestand: \" + lager.gesamtBestand() + \" Stück\");\n        lager.auslagern(2001, 5);\n        lager.auslagern(2099, 1);\n        System.out.println(\"Bestand: \" + lager.gesamtBestand() + \" Stück\");\n        lager.knappeVonLieferant(\"Printwerk AG\");\n    }\n}",
     "title": "LagerTest.java",
     "out": "Bestand: 51 Stück\nArtikel 2099 nicht gefunden.\nBestand: 46 Stück\n2002 | Etikettendrucker | 3 Stück | Printwerk AG"
    },
    {
     "t": "p",
     "x": "Ihr eigener Code darf anders aussehen. Erklären Sie dann Ihren Code, und nutzen Sie diesen hier zum Vergleichen."
    }
   ]
  }
 ],
 "aufgaben": [
  {
   "id": "A1",
   "nr": "1",
   "tier": "basis",
   "title": "Testen mit der Checkliste",
   "min": 8,
   "afb": "I",
   "vh": [
    4
   ],
   "x": {
    "e": "Prüfen Sie das Produkt Punkt für Punkt. Haken Sie nur ab, was Sie selbst ausprobiert haben.",
    "s": "Prüfen Sie das Produkt Punkt für Punkt. Haken Sie nur ab, was Sie selbst getestet haben.",
    "f": "Prüfen Sie das Produkt systematisch gegen jede Anforderung. Haken Sie nur ab, was durch einen eigenen Test belegt ist."
   },
   "items": [
    {
     "id": "a",
     "type": "check",
     "q": "Fertig ist es, wenn …",
     "list": [
      "Jeder Artikel kennt seinen Lieferanten (Assoziation); Lieferantendaten gibt es nur einmal.",
      "Das Lager nimmt beliebig viele Artikel auf.",
      "gesamtBestand() addiert die Bestände aller Artikel.",
      "auslagern(nummer, menge) findet den Artikel; eine unbekannte Nummer wird gemeldet.",
      "knappeVonLieferant(firma) zeigt die Nachbestellliste eines Lieferanten."
     ]
    },
    {
     "id": "b",
     "type": "open",
     "lbl": null,
     "q": "Mängelliste: Was fehlt oder funktioniert noch nicht?",
     "ph": "– …",
     "core": false
    }
   ],
   "hints": [
    "Testen heißt: ausprobieren und das Ergebnis mit der Erwartung vergleichen, nicht nur hinschauen.",
    "Führen Sie das Testprogramm mit ▶ Ausführen aus. Unter dem Code sehen Sie dann alle Objekte mit ihren Attributwerten."
   ],
   "solution": [
    {
     "t": "p",
     "x": "Individuell. Jeder Punkt der Checkliste sollte durch einen Test belegt sein."
    }
   ]
  },
  {
   "id": "A2",
   "nr": "2",
   "tier": "standard",
   "title": "Testlauf: Ausgabe vorhersagen und nachrechnen",
   "min": 8,
   "afb": "II",
   "vh": [
    4
   ],
   "x": {
    "e": "Was gibt LagerTest aus? Rechnen Sie die Bestände nach.",
    "s": "Notieren Sie die Ausgabe von LagerTest Zeile für Zeile und rechnen Sie die Bestände nach.",
    "f": "Notieren Sie die Ausgabe von LagerTest Zeile für Zeile und rechnen Sie die Bestände nach."
   },
   "items": [
    {
     "id": "a",
     "type": "predict",
     "q": "Ausgabe:",
     "lines": [
      "Bestand: 51 Stück",
      "Artikel 2099 nicht gefunden.",
      "Bestand: 46 Stück",
      "2002 | Etikettendrucker | 3 Stück | Printwerk AG"
     ],
     "fb": [
      [
       "Bestand: 51 Stück\\s*\\n\\s*Bestand",
       "auslagern(2099, 1) findet keinen Artikel und meldet das, bevor der zweite Bestand ausgegeben wird."
      ],
      [
       "Bestand: 45",
       "Ausgelagert werden nur die 5 Barcode-Scanner. 2099 gibt es nicht, dort wird nichts abgezogen."
      ],
      [
       "Barcode-Scanner\\s*\\|\\s*3",
       "knappeVonLieferant(\"Printwerk AG\") zeigt nur Artikel von Printwerk. Der Barcode-Scanner kommt von Scantec."
      ]
     ]
    }
   ],
   "tips": [
    "Gehen Sie LagerTest Zeile für Zeile durch. Rechnen Sie den Bestand vor und nach dem Auslagern aus.",
    "Am Anfang: 8 + 3 + 40 = 51. Nach auslagern(2001, 5) hat 2001 nur noch 3 Stück. Was passiert bei 2099?",
    "Ausgabe bis hier: „Bestand: 51 Stück“, „Artikel 2099 nicht gefunden.“, „Bestand: 46 Stück“. Welcher Printwerk-Artikel ist knapp?"
   ],
   "solution": [
    {
     "t": "out",
     "x": "Bestand: 51 Stück\nArtikel 2099 nicht gefunden.\nBestand: 46 Stück\n2002 | Etikettendrucker | 3 Stück | Printwerk AG"
    },
    {
     "t": "p",
     "x": "Nachgerechnet: 8 + 3 + 40 = 51; 51 − 5 = 46. Von Printwerk ist nur der Etikettendrucker (3 Stück) knapp, die Thermorollen (40 Stück) nicht."
    }
   ]
  },
  {
   "id": "A3",
   "nr": "3",
   "tier": "basis",
   "title": "Übergabe: den Code erklären",
   "min": 12,
   "afb": "I",
   "vh": [
    4
   ],
   "pa": true,
   "x": {
    "e": "Erklären Sie Herrn Lindner den Code. Benutzen Sie Fachwörter.",
    "s": "Erklären Sie Herrn Lindner und einer Kollegin den Code so, dass sie ihn später pflegen können. Nutzen Sie Fachbegriffe.",
    "f": "Erklären Sie Herrn Lindner und einer Kollegin den Code so, dass sie ihn später pflegen können. Nutzen Sie Fachbegriffe."
   },
   "items": [
    {
     "id": "z",
     "type": "dd",
     "lbl": "a",
     "q": "Ordnen Sie zu, bevor Sie erklären:",
     "lay": "pairs",
     "zones": [
      {
       "id": "z0",
       "label": "Artikel kennt seinen Lieferanten",
       "want": [
        "Assoziation"
       ],
       "one": true
      },
      {
       "id": "z1",
       "label": "Das Lager wächst mit jedem neuen Artikel",
       "want": [
        "ArrayList"
       ],
       "one": true
      },
      {
       "id": "z2",
       "label": "jeden Artikel einmal ansehen",
       "want": [
        "for-each"
       ],
       "one": true
      },
      {
       "id": "z3",
       "label": "Artikel mit der Nummer finden",
       "want": [
        "lineare Suche"
       ],
       "one": true
      }
     ],
     "cards": [
      {
       "id": "c0",
       "x": "Assoziation",
       "code": false
      },
      {
       "id": "c1",
       "x": "ArrayList",
       "code": false
      },
      {
       "id": "c2",
       "x": "for-each",
       "code": false
      },
      {
       "id": "c3",
       "x": "lineare Suche",
       "code": false
      },
      {
       "id": "d0",
       "x": "Array",
       "code": false,
       "why": "Ein Array hat eine feste Länge. Das Lager wächst aber – dafür nutzt es die ArrayList."
      }
     ]
    },
    {
     "id": "a",
     "type": "open",
     "lbl": "b",
     "q": "Erklären Sie, wie das Lager mit dem Lieferanten zusammenhängt und warum die Lieferantendaten nur einmal gespeichert sind."
    },
    {
     "id": "b",
     "type": "open",
     "lbl": "c",
     "q": "Erklären Sie, wie auslagern(2099, 1) abläuft und warum das Programm nicht abstürzt."
    }
   ],
   "tips": [
    "Fachbegriffe: Assoziation, Referenz, ArrayList, for-each, lineare Suche, null.",
    "Satzanfänge: „Jeder Artikel speichert einen Verweis auf …“ – „Das Lager verwaltet die Artikel in …“",
    "Für c): „auslagern ruft zuerst suche auf. suche prüft jeden Artikel und liefert … Danach prüft if (a != null) …“"
   ],
   "solution": [
    {
     "t": "ul",
     "items": [
      "a) Assoziation, ArrayList, for-each, lineare Suche",
      "b) Jeder Artikel hat ein Attribut vom Typ Lieferant – eine Assoziation. Gespeichert ist ein Verweis auf das Lieferant-Objekt, keine Kopie. Mehrere Artikel verweisen auf denselben Lieferanten; ändert man dort den Ort, gilt das für alle. Das Lager verwaltet die Artikel in einer ArrayList.",
      "c) auslagern ruft suche(2099) auf. suche prüft mit for-each jeden Artikel; keiner hat die Nummer 2099, darum liefert suche nach der Schleife null. auslagern prüft mit if (a != null) und gibt im else-Zweig die Meldung aus – auslagern wird an null nie aufgerufen."
     ]
    }
   ]
  },
  {
   "id": "A4",
   "nr": "4",
   "tier": "standard",
   "title": "Kurzanleitung für Herrn Lindner",
   "min": 5,
   "afb": "II",
   "vh": [
    5
   ],
   "x": {
    "e": "Schreiben Sie in zwei oder drei Sätzen, wie Herr Lindner die Lagerverwaltung benutzt.",
    "s": "Schreiben Sie für Herrn Lindner eine Kurzanleitung (drei bis vier Sätze): Wie trägt er einen Warenausgang ein, und wie bekommt er die Nachbestellliste?",
    "f": "Schreiben Sie für Herrn Lindner eine Kurzanleitung (drei bis vier Sätze): Wie trägt er einen Warenausgang ein, und wie bekommt er die Nachbestellliste?"
   },
   "items": [
    {
     "id": "a",
     "type": "open",
     "lbl": null,
     "q": "Ihre Kurzanleitung:"
    }
   ],
   "tips": [
    "Herr Lindner programmiert nicht. Schreiben Sie, welche Methode er wofür aufruft – ohne Fachbegriffe wie for-each.",
    "Satzanfänge: „Für einen Warenausgang rufen Sie … auf und geben … ein.“ – „Die Nachbestellliste bekommen Sie mit …“",
    "Nennen Sie auslagern(nummer, menge), knappeVonLieferant(firma) und was bei einer falschen Nummer passiert."
   ],
   "solution": [
    {
     "t": "p",
     "x": "Beispiel: „Für einen Warenausgang rufen Sie am Lager `auslagern` auf und geben die Artikelnummer und die Menge ein. Bei einer falschen Nummer erscheint eine Meldung, und es wird nichts gebucht. Die Nachbestellliste bekommen Sie mit `knappeVonLieferant` und dem Namen des Lieferanten, zum Beispiel „Printwerk AG“. Knapp sind alle Artikel mit weniger als 5 Stück.“"
    }
   ]
  },
  {
   "id": "A5",
   "nr": "5",
   "tier": "standard",
   "title": "Rückfragen von Herrn Lindner",
   "min": 6,
   "afb": "III",
   "vh": [
    5
   ],
   "x": {
    "e": "Herr Lindner fragt nach. Antworten Sie.",
    "s": "Beantworten Sie Herrn Lindners Rückfragen.",
    "f": "Beantworten Sie Herrn Lindners Rückfragen."
   },
   "items": [
    {
     "id": "a",
     "type": "open",
     "lbl": "a",
     "q": "„Was passiert, wenn ich mehr auslagere, als da ist – zum Beispiel 10 Etikettendrucker?“"
    },
    {
     "id": "b",
     "type": "open",
     "lbl": "b",
     "q": "„Scantec zieht nach Gütersloh. Muss ich jetzt jeden Scantec-Artikel ändern?“"
    }
   ],
   "tips": [
    "Zu a): Schauen Sie in auslagern(int menge) in der Klasse Artikel. Wird dort etwas geprüft?",
    "Zu b): Wie viele Lieferant-Objekte für Scantec gibt es im Programm?",
    "a) Der Bestand würde negativ (3 − 10 = −7) … b) Nein, es gibt nur ein Lieferant-Objekt …"
   ],
   "solution": [
    {
     "t": "ul",
     "items": [
      "a) Der Bestand wird negativ: 3 − 10 = −7 Stück. Das ist ein Mangel. Abhilfe: In `auslagern(int menge)` prüfen, ob `menge <= bestand` ist, und sonst eine Meldung ausgeben.",
      "b) Nein. Es gibt nur ein Lieferant-Objekt für Scantec, auf das alle Artikel verweisen. Einmal `setOrt(\"Gütersloh\")` aufrufen – dann gilt der neue Ort für alle Artikel."
     ]
    }
   ]
  },
  {
   "id": "A6",
   "nr": "6",
   "tier": "experte",
   "title": "Änderungswunsch: Bestand je Lieferant",
   "min": 10,
   "afb": "III",
   "vh": [
    3
   ],
   "pc": true,
   "x": {
    "e": "Schreiben Sie `bestandVonLieferant(String firma)`. Sie liefert, wie viele Stück von einem Lieferanten im Lager liegen.",
    "s": "Herr Lindner möchte wissen, wie viele Stück eines Lieferanten insgesamt im Lager liegen. Schreiben Sie die Methode `bestandVonLieferant(String firma)` und testen Sie mit „Printwerk AG“ (erwartet: 43).",
    "f": "Herr Lindner möchte wissen, wie viele Stück eines Lieferanten insgesamt im Lager liegen. Schreiben Sie die Methode `bestandVonLieferant(String firma)` und testen Sie mit „Printwerk AG“ (erwartet: 43)."
   },
   "items": [
    {
     "id": "c",
     "type": "code",
     "q": "Ihre Methode:",
     "starter": "",
     "checks": [
      {
       "re": "public\\s+int\\s+bestandVonLieferant\\s*\\(\\s*String\\s+\\w+\\s*\\)",
       "ok": "Methodenkopf richtig",
       "bad": "public int bestandVonLieferant(String firma)",
       "tip": {
        "e": "Der Kopf der Methode stimmt noch nicht. Sie gibt eine ganze Zahl zurück. Sie bekommt den Namen der Firma als Text.",
        "s": "Der Methodenkopf passt noch nicht. Die Methode ist öffentlich, gibt eine ganze Zahl zurück und bekommt den Namen der Firma als Text."
       }
      },
      {
       "re": "int\\s+\\w+\\s*=\\s*0\\s*;",
       "ok": "Summe beginnt bei 0",
       "bad": "int summe = 0;",
       "tip": {
        "e": "Legen Sie vor der Schleife eine Summe an. Sie beginnt bei 0.",
        "s": "Es fehlt eine Variable für die Summe. Sie ist eine ganze Zahl und beginnt vor der Schleife bei 0."
       }
      },
      {
       "re": "\\.equals\\s*\\(",
       "ok": "Firma mit equals verglichen",
       "bad": "a.getLieferant().getFirma().equals(firma)",
       "tip": {
        "e": "Vergleichen Sie den Namen der Firma mit dem gesuchten Namen. Bei Texten nehmen Sie equals, nicht ==.",
        "s": "Vergleichen Sie die Firma des Lieferanten mit dem gesuchten Namen. Texte vergleichen Sie mit equals, nicht mit ==."
       }
      },
      {
       "re": "\\w+\\s*=\\s*\\w+\\s*\\+\\s*\\w+\\.getBestand\\s*\\(\\s*\\)|\\+=\\s*\\w+\\.getBestand\\s*\\(\\s*\\)",
       "ok": "Bestände addiert",
       "bad": "summe = summe + a.getBestand();",
       "tip": {
        "e": "Zählen Sie den Bestand des Artikels zur Summe dazu. Den Bestand bekommen Sie mit einem Getter.",
        "s": "Der Bestand des passenden Artikels wird noch nicht zur Summe addiert. Den Bestand liefert ein Getter des Artikels."
       }
      }
     ],
     "fb": [
      [
       "getFirma\\s*\\(\\s*\\)\\s*==",
       "Texte vergleicht man mit equals."
      ]
     ]
    }
   ],
   "tips": [
    "Das ist eine Mischung aus gesamtBestand() und knappeVonLieferant(): summieren, aber nur für einen Lieferanten.",
    [
     {
      "t": "p",
      "x": "Das Gerüst:"
     },
     {
      "t": "code",
      "code": "public int bestandVonLieferant(String firma)\n{\n    int summe = 0;\n    for (Artikel a : artikelListe)\n    {\n        if (___)\n        {\n            summe = ___;\n        }\n    }\n    return summe;\n}"
     }
    ],
    [
     {
      "t": "p",
      "x": "Fast fertig. Die Bedingung:"
     },
     {
      "t": "code",
      "code": "if (a.getLieferant().getFirma().equals(___))"
     }
    ]
   ],
   "solution": [
    {
     "t": "code",
     "code": "public int bestandVonLieferant(String firma)\n{\n    int summe = 0;\n    for (Artikel a : artikelListe)\n    {\n        if (a.getLieferant().getFirma().equals(firma))\n        {\n            summe = summe + a.getBestand();\n        }\n    }\n    return summe;\n}"
    },
    {
     "t": "p",
     "x": "Test: Printwerk AG liefert den Etikettendrucker (3) und die Thermorollen (40), zusammen 43."
    }
   ]
  }
 ],
 "quiz": [
  {
   "type": "mc",
   "q": "Wie viele Stück sind nach `auslagern(2001, 5)` im Lager, wenn es vorher 51 waren?",
   "opts": [
    "46",
    "51",
    "45",
    "5"
   ],
   "a": [
    0
   ],
   "expl": "51 − 5 = 46."
  },
  {
   "type": "mc",
   "q": "Was liefert `suche(2099)`, wenn es 2099 nicht gibt?",
   "opts": [
    "null",
    "0",
    "2099",
    "den letzten Artikel"
   ],
   "a": [
    0
   ],
   "expl": "null = kein Objekt."
  },
  {
   "type": "mc",
   "q": "Warum zeigt `knappeVonLieferant(\"Printwerk AG\")` die Thermorollen nicht?",
   "opts": [
    "40 Stück sind nicht knapp.",
    "Thermorollen kommen von Scantec.",
    "Die Liste ist leer.",
    "for-each überspringt den letzten Artikel."
   ],
   "a": [
    0
   ],
   "expl": "Knapp heißt: weniger als 5 Stück."
  }
 ],
 "reflexion": {
  "q": "Welche Rückfrage des Auftraggebers konnten Sie sicher beantworten, bei welcher haben Sie gezögert? Was arbeiten Sie bis zur nächsten Stunde nach?",
  "a": "Individuell. Erwartet wird eine konkrete Rückfrage oder ein Fachbegriff und ein konkreter Schritt zum Nacharbeiten."
 },
 "eigen": true
};
