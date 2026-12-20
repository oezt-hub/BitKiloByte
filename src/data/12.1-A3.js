/* 12.1-A3 (erzeugt mit tools/reihen/r3.js) */
window.CONTENT = window.CONTENT || {};
window.CONTENT["12.1-A3"] = {
 "situation": "Abnahme: Herr Nowak testet den Versandkostenrechner.",
 "ziel": {
  "e": "Sie zeigen Herrn Nowak, dass der Versandkostenrechner alles kann, was vereinbart war. Sie erklären den Code.",
  "s": "Sie weisen nach, dass der Versandkostenrechner alle vereinbarten Anforderungen erfüllt, und übergeben ihn mit Erklärungen an Herrn Nowak.",
  "f": "Sie weisen nach, dass der Versandkostenrechner alle vereinbarten Anforderungen erfüllt, und übergeben ihn mit Erklärungen an Herrn Nowak."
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
  "Ich kann if, else if und switch an der Preisliste erklären.",
  "Ich kann erklären, welche Schleife wofür benutzt wird.",
  "Ich kann Grenzwerte gezielt testen."
 ],
 "begriffe": [
  "Verzweigung",
  "switch-case",
  "do-while",
  "for-Schleife",
  "Testfall"
 ],
 "bild": {
  "id": "IMG-12.1-A3-01",
  "alt": "Ein Vertriebsleiter und eine Auszubildende testen ein Menü, das sich im Kreis wiederholt.",
  "cap": "Abnahme: Stimmen die Preise an jeder Grenze, und kommt das Menü zuverlässig wieder?",
  "prompt": "Flache Vektor-Illustration im freundlichen Lehrbuchstil, Pastellfarben (Gelb #FFF1A8, Hellblau #CFE3FF, Mintgrün #D3F2D9, Rosa #FFD9E1), klare dunkle Konturen, leicht verspielt, heller Hintergrund (#FBFAF6). Motiv: Eine Auszubildende und ein Buchhalter sitzen nebeneinander am Bildschirm. Auf dem Bildschirm sind drei große runde Menü-Knöpfe mit Symbolen zu sehen: ein Preisschild, ein Kalender, eine Tür. Ein kreisförmiger Pfeil um die Knöpfe zeigt, dass das Menü immer wiederkommt. Vor dem Bildschirm liegt ein langes Lineal mit zwei farbigen Markierungen (Grenzen), an die die Auszubildende eine kleine Lupe hält. Der Buchhalter hakt auf seinem Klemmbrett etwas ab. Alle Personen sind divers dargestellt (Alter, Geschlecht, Herkunft). WICHTIG: keinerlei Text, Buchstaben, Ziffern, Zahlen oder Logos im Bild, auch nicht auf Bildschirmen, Papieren oder Schildern. Querformat 16:9."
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
      "**Übergeben:** Erklären Sie den Code so, dass eine Kollegin ihn später pflegen kann, und schreiben Sie eine kurze Anleitung für Herrn Nowak.",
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
   "title": "Das Produkt: Sendung, VersandMenue und VersandTest",
   "blocks": [
    {
     "t": "code",
     "code": "public class Sendung\n{\n    private String empfaenger;\n    private double gewicht;   // in kg\n    private String art;       // \"S\" Standard, \"E\" Express, \"A\" Abholung\n\n    public Sendung(String empfaenger, double gewicht, String art)\n    {\n        this.empfaenger = empfaenger;\n        this.gewicht = gewicht;\n        this.art = art;\n    }\n\n    public double berechneKosten()\n    {\n        double kosten;\n        if (gewicht <= 2)\n        {\n            kosten = 4.5;\n        }\n        else if (gewicht <= 10)\n        {\n            kosten = 7.5;\n        }\n        else if (gewicht <= 31.5)\n        {\n            kosten = 12.0;\n        }\n        else\n        {\n            kosten = 45.0;\n        }\n        switch (art)\n        {\n            case \"E\":\n                kosten = kosten + 7.5;\n                break;\n            case \"A\":\n                kosten = 0;\n                break;\n            default:\n                break;\n        }\n        return kosten;\n    }\n\n    public void anzeigen()\n    {\n        System.out.println(empfaenger + \": \" + gewicht + \" kg, \" + berechneKosten() + \" Euro\");\n    }\n\n    public void druckeEtiketten(int anzahl)\n    {\n        for (int i = 1; i <= anzahl; i++)\n        {\n            System.out.println(\"Paket \" + i + \" von \" + anzahl + \" – \" + empfaenger);\n        }\n    }\n}",
     "title": "Sendung.java"
    },
    {
     "t": "code",
     "code": "public class VersandTest\n{\n    public static void main(String[] args)\n    {\n        Sendung s1 = new Sendung(\"Café Morgenrot\", 2.0, \"S\");\n        Sendung s2 = new Sendung(\"Zweirad Brenner\", 8.0, \"E\");\n        Sendung s3 = new Sendung(\"Bäckerei Schmitz\", 40.0, \"A\");\n        s1.anzeigen();\n        s2.anzeigen();\n        s3.anzeigen();\n        s2.druckeEtiketten(2);\n    }\n}",
     "title": "VersandTest.java",
     "out": "Café Morgenrot: 2.0 kg, 4.5 Euro\nZweirad Brenner: 8.0 kg, 15.0 Euro\nBäckerei Schmitz: 40.0 kg, 0.0 Euro\nPaket 1 von 2 – Zweirad Brenner\nPaket 2 von 2 – Zweirad Brenner"
    },
    {
     "t": "code",
     "code": "import java.util.Scanner;\n\npublic class VersandMenue\n{\n    public static void main(String[] args)\n    {\n        Scanner sc = new Scanner(System.in);\n        int wahl;\n        do\n        {\n            System.out.println(\"1 = Sendung berechnen, 0 = Ende\");\n            wahl = sc.nextInt();\n            if (wahl == 1)\n            {\n                System.out.println(\"Empfänger:\");\n                String empfaenger = sc.next();\n                System.out.println(\"Gewicht in kg:\");\n                double gewicht = sc.nextDouble();\n                while (gewicht <= 0)\n                {\n                    System.out.println(\"Bitte ein Gewicht über 0 eingeben:\");\n                    gewicht = sc.nextDouble();\n                }\n                Sendung s = new Sendung(empfaenger, gewicht, \"S\");\n                s.anzeigen();\n            }\n        }\n        while (wahl != 0);\n        System.out.println(\"Auf Wiedersehen.\");\n    }\n}",
     "title": "VersandMenue.java"
    },
    {
     "t": "uml",
     "name": "Sendung",
     "attrs": [
      "- empfaenger : String",
      "- gewicht : double",
      "- art : String"
     ],
     "meths": [
      "+ Sendung(empfaenger : String, gewicht : double, art : String)",
      "+ berechneKosten() : double",
      "+ anzeigen() : void",
      "+ druckeEtiketten(anzahl : int) : void"
     ],
     "cap": "Die fertige Klasse Sendung"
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
      "Die Preisstaffel stimmt an allen Grenzen (2, 10, 31.5 kg).",
      "Express kostet 7.5 Euro mehr, Abholung kostet nichts.",
      "Das Menü kommt wieder, bis 0 gewählt wird.",
      "Ein Gewicht von 0 oder weniger wird neu abgefragt.",
      "druckeEtiketten(n) druckt genau n Etiketten."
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
   "tier": "basis",
   "title": "Testfälle mit Grenzwerten",
   "min": 10,
   "afb": "I",
   "vh": [
    4
   ],
   "x": {
    "e": "Was muss der Rechner liefern? Füllen Sie die Tabelle aus und prüfen Sie Ihre Werte.",
    "s": "Bestimmen Sie die erwarteten Kosten und prüfen Sie Ihre Werte anschließend.",
    "f": "Bestimmen Sie die erwarteten Kosten und prüfen Sie Ihre Werte anschließend."
   },
   "items": [
    {
     "id": "a",
     "type": "trace",
     "head": [
      "Empfänger",
      "gewicht",
      "art",
      "erwartete Kosten"
     ],
     "rows": [
      [
       "Blumenhaus Thelen",
       "=2.0",
       "=\"S\"",
       "4.5"
      ],
      [
       "Café Morgenrot",
       "=10.0",
       "=\"E\"",
       "15.0"
      ],
      [
       "Autohaus Ruhrblick GmbH",
       "=31.5",
       "=\"S\"",
       "12.0"
      ],
      [
       "Bäckerei Schmitz",
       "=40.0",
       "=\"A\"",
       "0"
      ]
     ]
    }
   ],
   "tips": [
    "Erst die Gewichtsstufe bestimmen, dann die Versandart anwenden.",
    "2.0 kg liegt genau auf der ersten Grenze: 4.5. 10.0 kg Express: Stufe 7.5 plus Zuschlag …",
    "Die ersten beiden: 4.5 und 15.0. 31.5 kg ist noch Paket, 40 kg wird abgeholt."
   ],
   "solution": [
    {
     "t": "table",
     "head": [
      "Empfänger",
      "gewicht",
      "art",
      "Kosten"
     ],
     "rows": [
      [
       "Blumenhaus Thelen",
       "2.0",
       "S",
       "4.5"
      ],
      [
       "Café Morgenrot",
       "10.0",
       "E",
       "15.0"
      ],
      [
       "Autohaus Ruhrblick GmbH",
       "31.5",
       "S",
       "12.0"
      ],
      [
       "Bäckerei Schmitz",
       "40.0",
       "A",
       "0.0"
      ]
     ]
    }
   ]
  },
  {
   "id": "A3",
   "nr": "3",
   "tier": "standard",
   "title": "Testlauf: Ausgabe vorhersagen",
   "min": 8,
   "afb": "II",
   "vh": [
    4
   ],
   "x": {
    "e": "Was gibt VersandTest aus? Schreiben Sie jede Zeile auf.",
    "s": "Notieren Sie die Ausgabe von VersandTest Zeile für Zeile.",
    "f": "Notieren Sie die Ausgabe von VersandTest Zeile für Zeile."
   },
   "items": [
    {
     "id": "a",
     "type": "predict",
     "q": "Ausgabe:",
     "lines": [
      "Café Morgenrot: 2.0 kg, 4.5 Euro",
      "Zweirad Brenner: 8.0 kg, 15.0 Euro",
      "Bäckerei Schmitz: 40.0 kg, 0.0 Euro",
      "Paket 1 von 2 – Zweirad Brenner",
      "Paket 2 von 2 – Zweirad Brenner"
     ],
     "fb": [
      [
       "8.0 kg, 7.5",
       "Zweirad Brenner hat Express gewählt: 7.5 + 7.5 = 15.0."
      ],
      [
       "40.0 kg, 45",
       "Bäckerei Schmitz holt ab (A): Die Kosten werden 0."
      ],
      [
       "Paket 3",
       "druckeEtiketten(2) druckt nur zwei Etiketten."
      ]
     ]
    }
   ],
   "tips": [
    "Gehen Sie VersandTest Zeile für Zeile durch. Für jede Sendung: Stufe, dann Versandart.",
    "s1: 2.0 kg Standard → 4.5. s2: 8.0 kg Express → … s3: Abholung → …",
    "Die drei Sendungszeilen: 4.5, 15.0, 0.0 Euro. Danach druckt s2 zwei Etiketten."
   ],
   "solution": [
    {
     "t": "out",
     "x": "Café Morgenrot: 2.0 kg, 4.5 Euro\nZweirad Brenner: 8.0 kg, 15.0 Euro\nBäckerei Schmitz: 40.0 kg, 0.0 Euro\nPaket 1 von 2 – Zweirad Brenner\nPaket 2 von 2 – Zweirad Brenner"
    }
   ]
  },
  {
   "id": "A4",
   "nr": "4",
   "tier": "standard",
   "title": "Übergabe: den Code erklären",
   "min": 10,
   "afb": "II",
   "vh": [
    4
   ],
   "pa": true,
   "x": {
    "e": "Erklären Sie Herrn Nowak den Code. Benutzen Sie Fachwörter.",
    "s": "Erklären Sie Herrn Nowak den Code so, dass ein Kollege ihn später pflegen kann. Nutzen Sie Fachbegriffe.",
    "f": "Erklären Sie Herrn Nowak den Code so, dass ein Kollege ihn später pflegen kann. Nutzen Sie Fachbegriffe."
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
       "label": "Preisstaffel nach Gewicht",
       "want": [
        "else if"
       ],
       "one": true
      },
      {
       "id": "z1",
       "label": "Versandart S, E, A",
       "want": [
        "switch-case"
       ],
       "one": true
      },
      {
       "id": "z2",
       "label": "Menü bis „Ende“",
       "want": [
        "do-while"
       ],
       "one": true
      },
      {
       "id": "z3",
       "label": "Etiketten für n Pakete",
       "want": [
        "for"
       ],
       "one": true
      }
     ],
     "cards": [
      {
       "id": "c0",
       "x": "else if",
       "code": false
      },
      {
       "id": "c1",
       "x": "switch-case",
       "code": false
      },
      {
       "id": "c2",
       "x": "do-while",
       "code": false
      },
      {
       "id": "c3",
       "x": "for",
       "code": false
      },
      {
       "id": "d0",
       "x": "while",
       "code": false,
       "why": "while nutzt das Programm für die Eingabeprüfung, nicht für diese vier Teile."
      }
     ]
    },
    {
     "id": "a",
     "type": "open",
     "lbl": "b",
     "q": "Erklären Sie die Preisstaffel und die Versandart in ganzen Sätzen."
    },
    {
     "id": "b",
     "type": "open",
     "lbl": "c",
     "q": "Erklären Sie, warum das Menü do-while und die Eingabeprüfung while nutzt."
    }
   ],
   "tips": [
    "Fachbegriffe: Verzweigung, Bedingung, else if, switch-case, break, Schleife, kopfgesteuert, fußgesteuert.",
    "Satzanfänge: „Die Preisstaffel prüft der Reihe nach …“ – „Der switch reagiert auf …“",
    "Für c): „Das Menü soll mindestens einmal erscheinen, darum … Die Eingabeprüfung soll nur nachfragen, wenn …“"
   ],
   "solution": [
    {
     "t": "ul",
     "items": [
      "a) else if, switch-case, do-while, for",
      "b) Die Preisstaffel prüft mit else if die Grenzen von unten nach oben; die erste wahre Bedingung bestimmt den Preis. Danach passt der switch die Kosten an die Versandart an: Express +7.5, Abholung 0, sonst unverändert. break beendet jeden Fall.",
      "c) Das Menü soll mindestens einmal erscheinen, darum prüft do-while am Ende. Die Eingabeprüfung soll nur bei einer falschen Eingabe nachfragen, darum prüft while vorher."
     ]
    }
   ]
  },
  {
   "id": "A5",
   "nr": "5",
   "tier": "standard",
   "title": "Rückfragen von Herrn Nowak",
   "min": 6,
   "afb": "III",
   "vh": [
    5
   ],
   "x": {
    "e": "Herr Nowak fragt nach. Antworten Sie.",
    "s": "Beantworten Sie die Rückfragen von Herrn Nowak.",
    "f": "Beantworten Sie die Rückfragen von Herrn Nowak."
   },
   "items": [
    {
     "id": "a",
     "type": "open",
     "lbl": "a",
     "q": "„Was passiert, wenn ich aus Versehen ein kleines e für Express eingebe?“"
    },
    {
     "id": "b",
     "type": "open",
     "lbl": "b",
     "q": "„Warum haben Sie genau 2.0, 10.0 und 31.5 kg getestet?“"
    }
   ],
   "tips": [
    "Zu a): Was macht der switch mit Werten, für die es keinen case gibt?",
    "Zu b): Wo passieren Fehler wie < statt <= am ehesten?",
    "a) Der switch findet keinen case für \"e\" und nimmt default … b) An den Grenzen …"
   ],
   "solution": [
    {
     "t": "ul",
     "items": [
      "a) \"e\" ist nicht \"E\". Der switch nimmt default: Die Sendung wird ohne Express-Zuschlag berechnet. Abhilfe: Eingabe in Großbuchstaben umwandeln (toUpperCase) oder einen Hinweis ausgeben.",
      "b) Das sind die Grenzwerte der Preisliste. Ein Fehler wie < statt <= zeigt sich nur genau dort."
     ]
    }
   ]
  },
  {
   "id": "A6",
   "nr": "6",
   "tier": "experte",
   "title": "Änderungswunsch: Inselzuschlag",
   "min": 10,
   "afb": "III",
   "vh": [
    3
   ],
   "pc": true,
   "x": {
    "e": "Lieferungen auf eine Insel kosten 15 Euro mehr. Ergänzen Sie das Attribut `insel` (boolean) und den Zuschlag.",
    "s": "Herr Nowak hat einen Änderungswunsch: Zustellungen auf eine Insel kosten 15 Euro Aufschlag (außer bei Abholung). Ergänzen Sie ein Attribut `insel` vom Typ boolean und den Zuschlag in `berechneKosten()`.",
    "f": "Herr Nowak hat einen Änderungswunsch: Zustellungen auf eine Insel kosten 15 Euro Aufschlag (außer bei Abholung). Ergänzen Sie ein Attribut `insel` vom Typ boolean und den Zuschlag in `berechneKosten()`."
   },
   "items": [
    {
     "id": "c",
     "type": "code",
     "q": "Ihre Änderungen:",
     "starter": "",
     "checks": [
      {
       "re": "private\\s+boolean\\s+insel\\s*;",
       "ok": "Attribut insel",
       "bad": "private boolean insel;",
       "tip": {
        "e": "Es fehlt das Attribut insel. Es speichert nur ja oder nein, also true oder false.",
        "s": "Das Attribut insel fehlt. Es ist privat und speichert nur ja oder nein."
       }
      },
      {
       "re": "if\\s*\\(\\s*insel\\b",
       "ok": "Prüfung auf insel",
       "bad": "if (insel && !art.equals(\"A\"))",
       "tip": {
        "e": "Der Zuschlag hängt noch nicht von insel ab. Prüfen Sie mit if: Geht die Sendung auf eine Insel? Bei Abholung gibt es keinen Zuschlag.",
        "s": "Der Zuschlag hängt noch nicht von insel ab. Prüfen Sie in einer Bedingung, ob die Sendung auf eine Insel geht und keine Abholung ist."
       }
      },
      {
       "re": "kosten\\s*(=\\s*kosten\\s*\\+|\\+=)\\s*15",
       "ok": "Zuschlag 15 Euro",
       "bad": "kosten = kosten + 15;",
       "tip": {
        "e": "Zählen Sie die 15 Euro zu den Kosten dazu.",
        "s": "Die 15 Euro Zuschlag werden noch nicht zu den Kosten addiert."
       }
      }
     ],
     "fb": [
      [
       "insel\\s*==\\s*\"",
       "insel ist ein boolean, kein Text. Prüfen Sie einfach if (insel)."
      ]
     ]
    }
   ],
   "tips": [
    "Ein boolean speichert true oder false. Der Zuschlag kommt nach dem switch, aber nicht bei Abholung.",
    [
     {
      "t": "code",
      "code": "private boolean insel;\n…\nif (___ && !art.equals(\"A\"))\n{\n    kosten = ___;\n}\nreturn kosten;"
     }
    ],
    [
     {
      "t": "p",
      "x": "Fast fertig:"
     },
     {
      "t": "code",
      "code": "if (insel && !art.equals(\"A\"))\n{\n    kosten = kosten + ___;\n}"
     }
    ]
   ],
   "solution": [
    {
     "t": "code",
     "code": "private boolean insel;\n// Konstruktor um boolean insel erweitern: this.insel = insel;\n// in berechneKosten() nach dem switch:\nif (insel && !art.equals(\"A\"))\n{\n    kosten = kosten + 15;\n}\nreturn kosten;"
    }
   ]
  }
 ],
 "quiz": [
  {
   "type": "mc",
   "q": "Was kostet eine Sendung mit 10.0 kg Express?",
   "opts": [
    "15.0 Euro",
    "7.5 Euro",
    "19.5 Euro",
    "12.0 Euro"
   ],
   "a": [
    0
   ],
   "expl": "Stufe bis 10 kg: 7.5, Express +7.5."
  },
  {
   "type": "mc",
   "q": "Welche Schleife steuert das Menü?",
   "opts": [
    "do-while",
    "for",
    "while",
    "switch"
   ],
   "a": [
    0
   ],
   "expl": "Das Menü erscheint mindestens einmal."
  },
  {
   "type": "mc",
   "q": "Wie viele Etiketten druckt `druckeEtiketten(2)`?",
   "opts": [
    "2",
    "1",
    "3",
    "0"
   ],
   "a": [
    0
   ],
   "expl": "i = 1 und i = 2."
  }
 ],
 "reflexion": {
  "q": "Welche Rückfrage des Auftraggebers konnten Sie sicher beantworten, bei welcher haben Sie gezögert? Was arbeiten Sie bis zur nächsten Stunde nach?",
  "a": "Individuell. Erwartet wird eine konkrete Rückfrage oder ein Fachbegriff und ein konkreter Schritt zum Nacharbeiten."
 },
 "eigen": true
};
