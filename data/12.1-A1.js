/* 12.1-A1 – Abnahme (erzeugt mit tools/make_abnahme.js) */
window.CONTENT = window.CONTENT || {};
window.CONTENT["12.1-A1"] = {
 "situation": "Abnahme: Herr Brandt testet die Klasse Rechnung.",
 "ziel": "Sie weisen nach, dass die Klasse Rechnung alles kann, was vereinbart war, und übergeben sie mit Erklärungen an Herrn Brandt.",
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
  "Ich kann eine Klasse mit Attributen und Konstruktor erklären.",
  "Ich kann erklären, wie aus einer Klasse Objekte entstehen.",
  "Ich kann die Ausgabe eines Programms mit Rechenweg bestimmen."
 ],
 "begriffe": [
  "Klasse",
  "Objekt",
  "Attribut",
  "Konstruktor",
  "Datentyp"
 ],
 "info": [
  {
   "title": "So läuft die Abnahme",
   "blocks": [
    {
     "t": "p",
     "x": "Die Abnahme ist der Abschluss der Reihe. Sie **kontrollieren** das Produkt mit der Checkliste und **bewerten** Ihre Arbeit. Es gibt keine Note. Die Abnahme zeigt, was schon sitzt und was Sie nacharbeiten."
    },
    {
     "t": "ol",
     "items": [
      "**Testen:** Gehen Sie die Checkliste „Fertig ist es, wenn …“ durch. Notieren Sie, was fehlt.",
      "**Testlauf:** Sagen Sie vorher, was das Programm ausgibt, und rechnen Sie nach, ob es stimmt.",
      "**Übergeben:** Erklären Sie den Code so, dass eine Kollegin ihn später pflegen kann, und schreiben Sie eine kurze Anleitung für die Buchhaltung.",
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
   "title": "Das Produkt: Klasse Rechnung",
   "blocks": [
    {
     "t": "code",
     "title": "Rechnung.java (Klasse mit Testprogramm)",
     "code": "import java.util.Scanner;\n\npublic class Rechnung\n{\n    private int nummer;\n    private String kunde;\n    private double netto;\n    private boolean bezahlt;\n\n    public Rechnung(int nummer, String kunde, double netto)\n    {\n        this.nummer = nummer;\n        this.kunde = kunde;\n        this.netto = netto;\n        this.bezahlt = false;\n    }\n\n    public static void main(String[] args)\n    {\n        Scanner sc = new Scanner(System.in);\n        System.out.println(\"Nettobetrag:\");\n        double eingabe = sc.nextDouble();\n        Rechnung r1 = new Rechnung(1001, \"Bäckerei Schmitz\", eingabe);\n        Rechnung r2 = new Rechnung(1002, \"Zweirad Brenner\", 200.0);\n        System.out.println(\"Rechnung \" + r1.nummer + \" an \" + r1.kunde);\n        System.out.println(\"Netto: \" + r1.netto + \" Euro\");\n        System.out.println(\"Brutto: \" + Math.round(r1.netto * 1.19 * 100) / 100.0 + \" Euro\");\n        System.out.println(\"Rechnung \" + r2.nummer + \" an \" + r2.kunde);\n        System.out.println(\"Netto: \" + r2.netto + \" Euro\");\n        System.out.println(\"Brutto: \" + Math.round(r2.netto * 1.19 * 100) / 100.0 + \" Euro\");\n    }\n}",
     "lines": true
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
   "vh": [
    4
   ],
   "afb": "I",
   "x": "Prüfen Sie das Produkt Punkt für Punkt. Haken Sie nur ab, was Sie selbst getestet haben.",
   "items": [
    {
     "id": "a",
     "type": "check",
     "q": "Fertig ist es, wenn …",
     "list": [
      "Es gibt ein Klassendiagramm der Klasse Rechnung.",
      "Die Klasse speichert Nummer, Kunde, Nettobetrag und ob bezahlt ist – alle Attribute sind private.",
      "Der Konstruktor setzt alle Werte; eine neue Rechnung ist noch nicht bezahlt.",
      "Das Testprogramm (main) zeigt für jede Rechnung Nummer, Kunde, Netto und Brutto.",
      "Der Nettobetrag lässt sich über die Tastatur eingeben.",
      "Zwei Rechnungen sind zwei Objekte mit eigenen Werten (in der Objektansicht geprüft)."
     ]
    },
    {
     "id": "b",
     "type": "open",
     "q": "Mängelliste: Was fehlt oder funktioniert noch nicht?",
     "ph": "– …",
     "core": false
    }
   ],
   "hints": [
    "Testen heißt: ausprobieren und Ergebnis mit der Erwartung vergleichen, nicht nur hinschauen.",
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
   "tier": "basis",
   "title": "Übergabe: den Code erklären",
   "min": 12,
   "vh": [
    4
   ],
   "afb": "I",
   "pa": true,
   "x": "Herr Brandt möchte, dass auch eine Kollegin das Programm später pflegen kann. Erklären Sie den Code in ganzen Sätzen mit Fachbegriffen. Nutzen Sie die Zeilennummern im Code oben.",
   "items": [
    {
     "id": "a",
     "type": "open",
     "lbl": "a",
     "q": "Erklären Sie die Zeilen 3 bis 8: Klasse und Attribute (Sichtbarkeit, Datentyp, Name)."
    },
    {
     "id": "b",
     "type": "open",
     "lbl": "b",
     "q": "Erklären Sie den Konstruktor (Zeilen 10 bis 16). Wozu dient `this`?"
    },
    {
     "id": "c",
     "type": "open",
     "lbl": "c",
     "q": "Erklären Sie im Testprogramm (main) die Zeilen 20 bis 24."
    }
   ],
   "hints": [
    "Benutzen Sie die Fachbegriffe: Klasse, Attribut, Datentyp, private, Konstruktor, Parameter, Objekt.",
    "Satzanfänge: „In Zeile … wird … deklariert.“ – „Der Konstruktor bekommt … und speichert …“ – „Mit new wird …“"
   ],
   "solution": [
    {
     "t": "ul",
     "items": [
      "a) Zeile 3 legt die öffentliche Klasse Rechnung an. Zeilen 5 bis 8 deklarieren vier private Attribute: nummer (ganze Zahl, int), kunde (Text, String), netto (Kommazahl, double), bezahlt (wahr/falsch, boolean). private heißt: nur innerhalb der Klasse sichtbar.",
      "b) Der Konstruktor heißt wie die Klasse und hat keinen Rückgabetyp. Er bekommt drei Parameter und speichert sie in den Attributen. `this.nummer` ist das Attribut des Objekts, `nummer` der Parameter. `bezahlt` wird immer auf `false` gesetzt.",
      "c) Zeile 20 erzeugt einen Scanner, der die Tastatur liest. Zeile 21 fordert zur Eingabe auf, Zeile 22 liest eine Kommazahl und speichert sie in eingabe. Zeilen 23 und 24 erzeugen mit new zwei Objekte der Klasse Rechnung; dabei wird jeweils der Konstruktor mit Nummer, Kunde und Nettobetrag aufgerufen. Jedes Objekt hat eigene Attributwerte."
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
   "vh": [
    4
   ],
   "afb": "II",
   "x": "Die Benutzerin tippt **100** ein. Notieren Sie nur die Zeilen, die das Programm ausgibt.",
   "items": [
    {
     "id": "a",
     "type": "predict",
     "q": "Ausgabe:",
     "lines": [
      "Nettobetrag:",
      "Rechnung 1001 an Bäckerei Schmitz",
      "Netto: 100.0 Euro",
      "Brutto: 119.0 Euro",
      "Rechnung 1002 an Zweirad Brenner",
      "Netto: 200.0 Euro",
      "Brutto: 238.0 Euro"
     ]
    },
    {
     "id": "b",
     "type": "open",
     "q": "Rechenweg für die beiden Bruttobeträge:",
     "core": false
    }
   ],
   "hints": [
    "Zuerst erscheint die Aufforderung. Dann gibt main für jede der beiden Rechnungen drei Zeilen aus.",
    "Brutto = netto · 1.19. Java schreibt Kommazahlen mit Punkt und mindestens einer Nachkommastelle."
   ],
   "solution": [
    {
     "t": "out",
     "x": "Nettobetrag:\nRechnung 1001 an Bäckerei Schmitz\nNetto: 100.0 Euro\nBrutto: 119.0 Euro\nRechnung 1002 an Zweirad Brenner\nNetto: 200.0 Euro\nBrutto: 238.0 Euro"
    },
    {
     "t": "p",
     "x": "100.0 · 1.19 = 119.0 und 200.0 · 1.19 = 238.0."
    }
   ]
  },
  {
   "id": "A4",
   "nr": "4",
   "tier": "standard",
   "title": "Kurzanleitung für den Auftraggeber",
   "min": 5,
   "vh": [
    5
   ],
   "afb": "II",
   "items": [
    {
     "id": "a",
     "type": "open",
     "q": "Schreiben Sie für Herrn Brandt in zwei bis drei Sätzen, wann und wie er das Programm nutzt."
    }
   ],
   "hints": [
    "Denken Sie an Herrn Brandt aus der Buchhaltung."
   ],
   "solution": [
    {
     "t": "p",
     "x": "Zum Beispiel: Herr Brandt aus der Buchhaltung erstellt nach einem Auftrag eine Rechnung. Er gibt den Nettobetrag ein, das Programm zeigt die Rechnung mit Bruttobetrag an. So entfallen Rechenfehler beim Bruttobetrag."
    }
   ]
  },
  {
   "id": "A5",
   "nr": "5",
   "tier": "standard",
   "title": "Rückfragen von Herrn Brandt",
   "min": 8,
   "vh": [
    5
   ],
   "afb": "III",
   "items": [
    {
     "id": "a",
     "type": "open",
     "lbl": "a",
     "q": "Warum sind die Attribute private?"
    },
    {
     "id": "b",
     "type": "open",
     "lbl": "b",
     "q": "Warum ist bezahlt kein Parameter des Konstruktors, sondern wird auf false gesetzt?"
    }
   ],
   "hints": [
    "Wer darf die Werte einer Rechnung ändern? Was könnte sonst passieren?",
    "Ist eine neu erstellte Rechnung schon bezahlt?"
   ],
   "solution": [
    {
     "t": "ul",
     "items": [
      "a) Von außen soll niemand die Werte direkt ändern können, zum Beispiel einen negativen Betrag eintragen. Das nennt man Datenkapselung.",
      "b) Eine neue Rechnung ist nie schon bezahlt. Deshalb muss man den Wert nicht übergeben, und ein Fehler beim Aufruf ist ausgeschlossen."
     ]
    }
   ]
  },
  {
   "id": "A6",
   "nr": "6",
   "tier": "experte",
   "title": "Änderungswunsch: Rechnungsdatum",
   "min": 10,
   "vh": [
    3
   ],
   "afb": "II",
   "pc": true,
   "x": "Herr Brandt möchte zusätzlich das Rechnungsdatum (als Text, z. B. \"12.01.2027\") speichern und anzeigen.",
   "items": [
    {
     "id": "c",
     "type": "code",
     "q": "Ergänzen Sie Attribut, Konstruktor und die Ausgabe im Testprogramm.",
     "starter": "import java.util.Scanner;\n\npublic class Rechnung\n{\n    private int nummer;\n    private String kunde;\n    private double netto;\n    private boolean bezahlt;\n\n    public Rechnung(int nummer, String kunde, double netto)\n    {\n        this.nummer = nummer;\n        this.kunde = kunde;\n        this.netto = netto;\n        this.bezahlt = false;\n    }\n\n    public static void main(String[] args)\n    {\n        Scanner sc = new Scanner(System.in);\n        System.out.println(\"Nettobetrag:\");\n        double eingabe = sc.nextDouble();\n        Rechnung r1 = new Rechnung(1001, \"Bäckerei Schmitz\", eingabe);\n        Rechnung r2 = new Rechnung(1002, \"Zweirad Brenner\", 200.0);\n        System.out.println(\"Rechnung \" + r1.nummer + \" an \" + r1.kunde);\n        System.out.println(\"Netto: \" + r1.netto + \" Euro\");\n        System.out.println(\"Brutto: \" + Math.round(r1.netto * 1.19 * 100) / 100.0 + \" Euro\");\n        System.out.println(\"Rechnung \" + r2.nummer + \" an \" + r2.kunde);\n        System.out.println(\"Netto: \" + r2.netto + \" Euro\");\n        System.out.println(\"Brutto: \" + Math.round(r2.netto * 1.19 * 100) / 100.0 + \" Euro\");\n    }\n}",
     "out": "Rechnung 1001 an Bäckerei Schmitz vom 12.01.2027\nNetto: 100.0 Euro\nBrutto: 119.0 Euro",
     "checks": [
      {
       "re": "private\\s+String\\s+datum\\s*;",
       "ok": "Attribut datum",
       "bad": "Deklarieren Sie: private String datum;",
       "tip": {
        "e": "Für das Datum fehlt ein Attribut. Das Datum ist ein Text. Schreiben Sie es so wie die anderen Attribute.",
        "s": "Für das Datum fehlt ein eigenes Attribut. Es speichert einen Text und ist wie die anderen Attribute privat."
       }
      },
      {
       "re": "Rechnung\\s*\\([^)]*String\\s+datum",
       "ok": "Parameter datum im Konstruktor",
       "bad": "Ergänzen Sie den Konstruktor um den Parameter String datum",
       "tip": {
        "e": "Der Konstruktor bekommt das Datum noch nicht. Schreiben Sie in die Klammer einen Wert mehr dazu.",
        "s": "Der Konstruktor bekommt das Datum noch nicht mit. Ergänzen Sie in der Klammer einen weiteren Parameter für das Datum."
       }
      },
      {
       "re": "this\\.datum\\s*=\\s*datum",
       "ok": "datum wird gespeichert",
       "bad": "Speichern Sie: this.datum = datum;",
       "tip": {
        "e": "Der Konstruktor speichert das Datum noch nicht. Machen Sie es wie bei den anderen Attributen.",
        "s": "Der Konstruktor speichert den Parameter noch nicht im Attribut. Gehen Sie vor wie bei nummer, kunde und netto."
       }
      },
      {
       "re": "println\\s*\\([^;]*datum",
       "ok": "datum wird angezeigt",
       "bad": "Geben Sie das Datum in main aus: r1.datum",
       "tip": {
        "e": "Das Datum wird noch nicht angezeigt. Ergänzen Sie in main eine Ausgabe.",
        "s": "Das Testprogramm zeigt das Datum noch nicht an. Ergänzen Sie in main eine Ausgabe dafür."
       }
      }
     ]
    }
   ],
   "hints": [
    "Drei Stellen: Attribut, Konstruktor (Parameter und Zuweisung), Ausgabe.",
    "Die beiden Aufrufe mit new in main brauchen danach ein viertes Argument."
   ],
   "solution": [
    {
     "t": "p",
     "x": "Attribut `private String datum;`, Konstruktor `public Rechnung(int nummer, String kunde, double netto, String datum)` mit `this.datum = datum;`, in main: `System.out.println(\"Rechnung \" + r1.nummer + \" an \" + r1.kunde + \" vom \" + r1.datum);`. Die Aufrufe mit new brauchen das Datum als viertes Argument."
    }
   ]
  }
 ],
 "quiz": [
  {
   "type": "mc",
   "q": "Was passiert bei `new Rechnung(1003, \"Kiosk Ecke\", 50.0)`?",
   "opts": [
    "Ein Objekt entsteht, der Konstruktor speichert die Werte.",
    "Eine neue Klasse wird angelegt.",
    "Die Rechnung wird sofort angezeigt.",
    "Die Klasse Rechnung wird geändert."
   ],
   "a": [
    0
   ],
   "expl": "new erzeugt ein Objekt und ruft den Konstruktor auf. Angezeigt wird erst mit println."
  },
  {
   "type": "mc",
   "q": "Wozu dient `this.netto = netto;`?",
   "opts": [
    "Der Parameter wird im Attribut des Objekts gespeichert.",
    "netto wird verdoppelt.",
    "netto wird ausgegeben.",
    "Eine neue Variable wird angelegt."
   ],
   "a": [
    0
   ],
   "expl": "this.netto ist das Attribut, netto der Parameter."
  },
  {
   "type": "mc",
   "q": "Welcher Datentyp passt zu bezahlt?",
   "opts": [
    "int",
    "double",
    "String",
    "boolean"
   ],
   "a": [
    3
   ],
   "expl": "Ja oder nein: boolean."
  }
 ],
 "reflexion": {
  "q": "Welche Rückfrage des Auftraggebers konnten Sie sicher beantworten, bei welcher haben Sie gezögert? Was arbeiten Sie bis zur nächsten Stunde nach?",
  "a": "Individuell. Erwartet wird eine konkrete Rückfrage oder ein Fachbegriff und ein konkreter Schritt zum Nacharbeiten."
 },
 "bild": {
  "id": "IMG-12.1-A1-01",
  "alt": "Eine Auszubildende zeigt einem Buchhalter mit Checkliste ihr Programm am Laptop.",
  "cap": "Abnahme: Der Auftraggeber prüft die Klasse Rechnung.",
  "prompt": "Flache Vektor-Illustration im freundlichen Lehrbuchstil, Pastellfarben (Gelb #FFF1A8, Hellblau #CFE3FF, Mintgrün #D3F2D9, Rosa #FFD9E1), klare dunkle Konturen, leicht verspielt, heller Hintergrund (#FBFAF6). Motiv: Besprechungsecke in einem kleinen Softwarehaus. Eine Auszubildende sitzt am Laptop und zeigt auf den Bildschirm. Auf dem Bildschirm ist abstrakt ein Bauplan (blaues Rasterblatt) zu sehen, aus dem drei gleich aufgebaute Karteikarten mit unterschiedlichen Farbstreifen entstehen (Bauplan und Exemplare). Neben ihr sitzt ein Buchhalter mittleren Alters mit Klemmbrett; auf seiner Checkliste sind Kästchen mit grünen Häkchen-Symbolen. Stimmung: konzentriert, freundlich, wie bei einer echten Übergabe an einen Kunden. Alle Personen sind divers dargestellt (Alter, Geschlecht, Herkunft). WICHTIG: keinerlei Text, Buchstaben, Ziffern, Zahlen oder Logos im Bild, auch nicht auf Bildschirmen, Papieren oder Schildern. Querformat 16:9."
 }
};
