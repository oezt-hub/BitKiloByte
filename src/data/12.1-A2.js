/* 12.1-A2 (erzeugt mit tools/reihen/r2.js) */
window.CONTENT = window.CONTENT || {};
window.CONTENT["12.1-A2"] = {
 "situation": "Abnahme: Herr Brandt testet die Klasse Position.",
 "ziel": {
  "e": "Sie zeigen Herrn Brandt, dass die Klasse Position alles kann, was vereinbart war. Sie erklären den Code.",
  "s": "Sie weisen nach, dass die Klasse Position alles kann, was vereinbart war, und übergeben sie mit Erklärungen an Herrn Brandt.",
  "f": "Sie weisen die Erfüllung der Anforderungen an die Klasse Position nach und übergeben sie dokumentiert an den Auftraggeber."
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
  "Ich kann Methoden mit und ohne Rückgabewert erklären.",
  "Ich kann Parameter und Argument an einem Aufruf zeigen.",
  "Ich kann erklären, warum ein Setter den Wert prüft."
 ],
 "begriffe": [
  "Methode",
  "Parameter",
  "Argument",
  "Rückgabewert",
  "Datenkapselung"
 ],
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
      "**Übergeben:** Erklären Sie den Code so, dass eine Kollegin ihn später pflegen kann, und schreiben Sie eine kurze Anleitung für Herrn Brandt.",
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
   "title": "Das Produkt: Klasse Position und Testprogramm",
   "blocks": [
    {
     "t": "code",
     "code": "public class Position\n{\n    private String artikel;\n    private int menge;\n    private double einzelpreis;\n\n    public Position(String artikel, int menge, double einzelpreis)\n    {\n        this.artikel = artikel;\n        this.menge = menge;\n        this.einzelpreis = einzelpreis;\n    }\n\n    public void anzeigen()\n    {\n        System.out.println(menge + \" x \" + artikel + \" zu je \" + einzelpreis + \" Euro\");\n    }\n\n    public double berechneNetto()\n    {\n        return menge * einzelpreis;\n    }\n\n    public double berechneBrutto()\n    {\n        return Math.round(berechneNetto() * 1.19 * 100) / 100.0;\n    }\n\n    public double berechneRabatt(double prozent)\n    {\n        double rabatt = berechneNetto() * prozent / 100;\n        return Math.round(rabatt * 100) / 100.0;\n    }\n\n    public int getMenge()\n    {\n        return menge;\n    }\n\n    public void setMenge(int menge)\n    {\n        if (menge > 0)\n        {\n            this.menge = menge;\n        }\n        else\n        {\n            System.out.println(\"Fehler: Die Menge muss größer als 0 sein.\");\n        }\n    }\n\n    public double getEinzelpreis()\n    {\n        return einzelpreis;\n    }\n\n    public void setEinzelpreis(double einzelpreis)\n    {\n        if (einzelpreis > 0)\n        {\n            this.einzelpreis = einzelpreis;\n        }\n        else\n        {\n            System.out.println(\"Fehler: Der Einzelpreis muss größer als 0 sein.\");\n        }\n    }\n\n    public String getArtikel()\n    {\n        return artikel;\n    }\n}",
     "title": "Position.java"
    },
    {
     "t": "code",
     "code": "public class PositionTest\n{\n    public static void main(String[] args)\n    {\n        Position p1 = new Position(\"Barcode-Scanner\", 3, 129.5);\n        p1.anzeigen();\n        System.out.println(\"Netto: \" + p1.berechneNetto() + \" Euro\");\n        System.out.println(\"Brutto: \" + p1.berechneBrutto() + \" Euro\");\n        System.out.println(\"Rabatt 3 %: \" + p1.berechneRabatt(3) + \" Euro\");\n        p1.setMenge(-2);\n        p1.setMenge(2);\n        System.out.println(\"Neue Menge: \" + p1.getMenge());\n        System.out.println(\"Netto: \" + p1.berechneNetto() + \" Euro\");\n    }\n}",
     "title": "PositionTest.java",
     "out": "3 x Barcode-Scanner zu je 129.5 Euro\nNetto: 388.5 Euro\nBrutto: 462.32 Euro\nRabatt 3 %: 11.66 Euro\nFehler: Die Menge muss größer als 0 sein.\nNeue Menge: 2\nNetto: 259.0 Euro"
    },
    {
     "t": "uml",
     "name": "Position",
     "attrs": [
      "- artikel : String",
      "- menge : int",
      "- einzelpreis : double"
     ],
     "meths": [
      "+ Position(artikel : String, menge : int, einzelpreis : double)",
      "+ anzeigen() : void",
      "+ berechneNetto() : double",
      "+ berechneBrutto() : double",
      "+ berechneRabatt(prozent : double) : double",
      "+ getMenge() : int",
      "+ setMenge(menge : int) : void",
      "+ getEinzelpreis() : double",
      "+ setEinzelpreis(einzelpreis : double) : void",
      "+ getArtikel() : String"
     ],
     "cap": "Die fertige Klasse Position"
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
      "Eine Position speichert Artikel, Menge und Einzelpreis – alle Attribute sind private.",
      "anzeigen() zeigt die Position einheitlich an.",
      "berechneNetto(), berechneBrutto() und berechneRabatt(prozent) rechnen richtig (auf Cent).",
      "setMenge und setEinzelpreis lehnen Werte ≤ 0 mit Meldung ab.",
      "Das Testprogramm prüft die Fälle −2 und 2."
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
    "Nutzen Sie in BlueJ den Objektinspektor (Doppelklick auf das Objekt), um Attributwerte zu prüfen."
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
   "tier": "basis",
   "title": "Übergabe: den Code erklären",
   "min": 12,
   "afb": "I",
   "vh": [
    4
   ],
   "pa": true,
   "x": {
    "e": "Erklären Sie den Code so, dass eine Kollegin ihn später versteht. Benutzen Sie Fachwörter.",
    "s": "Herr Brandt möchte, dass auch eine Kollegin das Programm später pflegen kann. Erklären Sie den Code in ganzen Sätzen mit Fachbegriffen.",
    "f": "Erläutern Sie den Code fachsprachlich für eine spätere Wartung."
   },
   "items": [
    {
     "id": "a",
     "type": "open",
     "lbl": "a",
     "q": "Erklären Sie `berechneBrutto()`: Rückgabetyp, return, Aufruf von berechneNetto(), Runden."
    },
    {
     "id": "b",
     "type": "open",
     "lbl": "b",
     "q": "Erklären Sie `setMenge(int menge)`: Parameter, Prüfung, this."
    },
    {
     "id": "c",
     "type": "open",
     "lbl": "c",
     "q": "Zeigen Sie an `p1.berechneRabatt(3)` Argument, Parameter und Rückgabewert."
    }
   ],
   "hints": [
    "Fachbegriffe: Methodenkopf, Rückgabetyp, return, Parameter, Argument, private, Datenkapselung.",
    "Satzanfänge: „Die Methode liefert …“ – „Der Setter speichert nur, wenn …“"
   ],
   "solution": [
    {
     "t": "ul",
     "items": [
      "a) Die Methode liefert eine Kommazahl (double). Sie ruft berechneNetto() auf, multipliziert mit 1.19, rundet mit Math.round auf Cent und gibt das Ergebnis mit return zurück.",
      "b) Der Parameter menge bringt den neuen Wert. Nur wenn er größer als 0 ist, wird er mit this.menge = menge im Attribut gespeichert; sonst erscheint eine Fehlermeldung.",
      "c) 3 ist das Argument, es wird in den Parameter prozent kopiert. Die Methode gibt den Rabatt in Euro zurück (bei 388,50 € netto: 11.66)."
     ]
    }
   ]
  },
  {
   "id": "A3",
   "nr": "3",
   "tier": "standard",
   "title": "Testlauf: Ausgabe vorhersagen und nachrechnen",
   "min": 8,
   "afb": "II",
   "vh": [
    4
   ],
   "x": {
    "e": "Was gibt PositionTest aus? Schreiben Sie jede Zeile auf.",
    "s": "Notieren Sie die Ausgabe von PositionTest und rechnen Sie die Beträge nach.",
    "f": "Bestimmen Sie die Ausgabe und verifizieren Sie die Beträge."
   },
   "items": [
    {
     "id": "a",
     "type": "predict",
     "q": "Ausgabe:",
     "lines": [
      "3 x Barcode-Scanner zu je 129.5 Euro",
      "Netto: 388.5 Euro",
      "Brutto: 462.32 Euro",
      "Rabatt 3 %: 11.66 Euro",
      "Fehler: Die Menge muss größer als 0 sein.",
      "Neue Menge: 2",
      "Netto: 259.0 Euro"
     ]
    },
    {
     "id": "b",
     "type": "open",
     "lbl": null,
     "q": "Rechenweg für Brutto und Rabatt:",
     "core": false
    }
   ],
   "hints": [
    "3 · 129,50 = 388,50; Brutto 388,50 · 1,19 = 462,315 → gerundet 462,32.",
    "setMenge(-2) wird abgelehnt."
   ],
   "solution": [
    {
     "t": "out",
     "x": "3 x Barcode-Scanner zu je 129.5 Euro\nNetto: 388.5 Euro\nBrutto: 462.32 Euro\nRabatt 3 %: 11.66 Euro\nFehler: Die Menge muss größer als 0 sein.\nNeue Menge: 2\nNetto: 259.0 Euro"
    },
    {
     "t": "p",
     "x": "Brutto: 462,315 → 462,32. Rabatt: 388,50 · 3 / 100 = 11,655 → 11,66. Nach setMenge(2): 2 · 129,50 = 259,00."
    }
   ]
  },
  {
   "id": "A4",
   "nr": "4",
   "tier": "standard",
   "title": "Kurzanleitung für Herrn Brandt",
   "min": 5,
   "afb": "II",
   "vh": [
    5
   ],
   "x": {
    "e": "Schreiben Sie in zwei oder drei Sätzen: Wie nutzt Herr Brandt die Klasse?",
    "s": "Schreiben Sie für Herrn Brandt in zwei bis drei Sätzen, wie er Positionen anlegt, ändert und berechnen lässt.",
    "f": "Verfassen Sie eine kurze Bedienungsanleitung für den Auftraggeber."
   },
   "items": [
    {
     "id": "a",
     "type": "open",
     "lbl": null,
     "q": "Ihre Kurzanleitung:"
    }
   ],
   "hints": [
    "Denken Sie an: Position anlegen, Menge ändern, Beträge abrufen."
   ],
   "solution": [
    {
     "t": "p",
     "x": "Zum Beispiel: Legen Sie jede Position mit Artikel, Menge und Einzelpreis an. Mit berechneNetto(), berechneBrutto() und berechneRabatt(Prozent) bekommen Sie die Beträge. Mengen und Preise ändern Sie mit setMenge bzw. setEinzelpreis – falsche Werte werden abgelehnt."
    }
   ]
  },
  {
   "id": "A5",
   "nr": "5",
   "tier": "standard",
   "title": "Rückfragen von Herrn Brandt",
   "min": 8,
   "afb": "III",
   "vh": [
    5
   ],
   "x": {
    "e": "Herr Brandt fragt nach. Antworten Sie.",
    "s": "Beantworten Sie die Rückfragen von Herrn Brandt.",
    "f": "Beantworten Sie die Rückfragen des Auftraggebers fachlich begründet."
   },
   "items": [
    {
     "id": "a",
     "type": "open",
     "lbl": "a",
     "q": "„Warum kann ich nicht einfach p1.menge = 2 schreiben?“"
    },
    {
     "id": "b",
     "type": "open",
     "lbl": "b",
     "q": "„Warum gibt es keine Methode setArtikel?“"
    }
   ],
   "hints": [
    "Denken Sie an Datenkapselung und an Beleg 1019.",
    "Ist es noch dieselbe Position, wenn der Artikel wechselt?"
   ],
   "solution": [
    {
     "t": "ul",
     "items": [
      "a) menge ist private. Änderungen laufen über setMenge, das falsche Werte wie −2 ablehnt (Datenkapselung).",
      "b) Ein anderer Artikel ist eine neue Position. Nur Werte, die sich ändern dürfen, bekommen einen Setter."
     ]
    }
   ]
  },
  {
   "id": "A6",
   "nr": "6",
   "tier": "experte",
   "title": "Änderungswunsch: Rabatt als Attribut",
   "min": 10,
   "afb": "III",
   "vh": [
    3
   ],
   "pc": true,
   "x": {
    "e": "Herr Brandt will den Rabatt in der Position speichern. Ergänzen Sie das Attribut `rabattProzent`, einen Setter mit Prüfung (0 bis 50) und `berechneNettoNachRabatt()`.",
    "s": "Herr Brandt möchte den Rabatt einer Position speichern. Ergänzen Sie das Attribut `rabattProzent` (Startwert 0), den Setter `setRabattProzent` mit Prüfung (0 bis 50) und die Methode `berechneNettoNachRabatt()`.",
    "f": "Erweitern Sie die Klasse um `rabattProzent` (0 ≤ Wert ≤ 50, Setter mit Prüfung) und `berechneNettoNachRabatt()`."
   },
   "items": [
    {
     "id": "c",
     "type": "code",
     "q": "Ihre Erweiterung:",
     "starter": "public class Position\n{\n    private String artikel;\n    private int menge;\n    private double einzelpreis;\n\n    public Position(String artikel, int menge, double einzelpreis)\n    {\n        this.artikel = artikel;\n        this.menge = menge;\n        this.einzelpreis = einzelpreis;\n    }\n\n    public void anzeigen()\n    {\n        System.out.println(menge + \" x \" + artikel + \" zu je \" + einzelpreis + \" Euro\");\n    }\n\n    public double berechneNetto()\n    {\n        return menge * einzelpreis;\n    }\n\n    public double berechneBrutto()\n    {\n        return Math.round(berechneNetto() * 1.19 * 100) / 100.0;\n    }\n\n    public double berechneRabatt(double prozent)\n    {\n        double rabatt = berechneNetto() * prozent / 100;\n        return Math.round(rabatt * 100) / 100.0;\n    }\n\n    public int getMenge()\n    {\n        return menge;\n    }\n\n    public void setMenge(int menge)\n    {\n        if (menge > 0)\n        {\n            this.menge = menge;\n        }\n        else\n        {\n            System.out.println(\"Fehler: Die Menge muss größer als 0 sein.\");\n        }\n    }\n\n    public double getEinzelpreis()\n    {\n        return einzelpreis;\n    }\n\n    public void setEinzelpreis(double einzelpreis)\n    {\n        if (einzelpreis > 0)\n        {\n            this.einzelpreis = einzelpreis;\n        }\n        else\n        {\n            System.out.println(\"Fehler: Der Einzelpreis muss größer als 0 sein.\");\n        }\n    }\n\n    public String getArtikel()\n    {\n        return artikel;\n    }\n}",
     "checks": [
      {
       "re": "private\\s+double\\s+rabattProzent",
       "ok": "Attribut rabattProzent",
       "bad": "private double rabattProzent;"
      },
      {
       "re": "public\\s+void\\s+setRabattProzent\\s*\\(\\s*double\\s+\\w+\\s*\\)",
       "ok": "Setter",
       "bad": "public void setRabattProzent(double rabattProzent)"
      },
      {
       "re": ">=\\s*0[\\s\\S]*<=\\s*50|<=\\s*50[\\s\\S]*>=\\s*0",
       "ok": "Prüfung 0 bis 50",
       "bad": "if (rabattProzent >= 0 && rabattProzent <= 50)"
      },
      {
       "re": "public\\s+double\\s+berechneNettoNachRabatt\\s*\\(\\s*\\)",
       "ok": "berechneNettoNachRabatt()",
       "bad": "public double berechneNettoNachRabatt()"
      }
     ]
    }
   ],
   "hints": [
    "Zwei Bedingungen verbindet man mit && (und).",
    "berechneNettoNachRabatt(): berechneNetto() - berechneRabatt(rabattProzent)"
   ],
   "solution": [
    {
     "t": "code",
     "code": "private double rabattProzent;\n\npublic void setRabattProzent(double rabattProzent)\n{\n    if (rabattProzent >= 0 && rabattProzent <= 50)\n    {\n        this.rabattProzent = rabattProzent;\n    }\n    else\n    {\n        System.out.println(\"Fehler: Rabatt nur von 0 bis 50 %.\");\n    }\n}\n\npublic double berechneNettoNachRabatt()\n{\n    return berechneNetto() - berechneRabatt(rabattProzent);\n}"
    }
   ]
  }
 ],
 "quiz": [
  {
   "type": "mc",
   "q": "Was liefert `p1.berechneRabatt(3)` bei 388,50 € netto?",
   "opts": [
    "11.66",
    "11.655",
    "3.0",
    "388.5"
   ],
   "a": [
    0
   ],
   "expl": "Gerundet auf Cent."
  },
  {
   "type": "mc",
   "q": "Was passiert bei `p1.setMenge(-2)`?",
   "opts": [
    "Eine Meldung erscheint, die Menge bleibt unverändert.",
    "Die Menge wird −2.",
    "Das Programm stürzt ab.",
    "Die Menge wird 0."
   ],
   "a": [
    0
   ],
   "expl": "Der Setter lehnt ab."
  },
  {
   "type": "mc",
   "q": "Welche Methode hat einen Parameter?",
   "opts": [
    "berechneRabatt(double prozent)",
    "berechneNetto()",
    "anzeigen()",
    "getMenge()"
   ],
   "a": [
    0
   ],
   "expl": "Der Parameter steht in der Klammer des Kopfs."
  }
 ],
 "reflexion": {
  "q": "Welche Rückfrage des Auftraggebers konnten Sie sicher beantworten, bei welcher haben Sie gezögert? Was arbeiten Sie bis zur nächsten Stunde nach?",
  "a": "Individuell. Erwartet wird eine konkrete Rückfrage oder ein Fachbegriff und ein konkreter Schritt zum Nacharbeiten."
 },
 "eigen": true,
 "bild": {
  "id": "IMG-12.1-A2-01",
  "alt": "Ein Auszubildender erklärt einem Buchhalter eine Rechnungskarte mit Zahnrad und Vorhängeschloss.",
  "cap": "Abnahme: Rechnet die Rechnung richtig, und ist der Betrag geschützt?",
  "prompt": "Flache Vektor-Illustration im freundlichen Lehrbuchstil, Pastellfarben (Gelb #FFF1A8, Hellblau #CFE3FF, Mintgrün #D3F2D9, Rosa #FFD9E1), klare dunkle Konturen, leicht verspielt, heller Hintergrund (#FBFAF6). Motiv: Ein Auszubildender und ein Buchhalter stehen vor einem großen Bildschirm an der Wand. Darauf ist eine stilisierte Rechnungskarte zu sehen, an der ein kleines Zahnrad (sie rechnet selbst) und ein Vorhängeschloss (der Betrag ist geschützt) befestigt sind. Ein Pfeil führt in die Karte hinein und einer heraus. Der Buchhalter hält ein Klemmbrett mit Häkchen-Symbolen und hebt anerkennend den Daumen, der Auszubildende erklärt mit offener Handgeste. Alle Personen sind divers dargestellt (Alter, Geschlecht, Herkunft). WICHTIG: keinerlei Text, Buchstaben, Ziffern, Zahlen oder Logos im Bild, auch nicht auf Bildschirmen, Papieren oder Schildern. Querformat 16:9."
 }
};
