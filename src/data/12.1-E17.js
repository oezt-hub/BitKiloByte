/* 12.1-E17 (erzeugt mit tools/reihen/z1.js) */
window.CONTENT = window.CONTENT || {};
window.CONTENT["12.1-E17"] = {
 "situation": "Zwei Kundenklassen – zweimal derselbe Code.",
 "ziel": {
  "e": "Am Ende der Stunde gibt es eine Oberklasse Kunde. Firmenkunde und Privatkunde erben von ihr.",
  "s": "Am Ende der Stunde können Sie gemeinsamen Code in eine Oberklasse auslagern, Unterklassen mit extends bilden und den Konstruktor der Oberklasse mit super aufrufen.",
  "f": "Am Ende der Stunde können Sie Generalisierung und Spezialisierung modellieren und mit extends, super und protected implementieren."
 },
 "ichkann": [
  "Ich kann gemeinsame Attribute und Methoden in einer [[Oberklasse]] zusammenfassen.",
  "Ich kann eine [[Unterklasse]] mit `extends` schreiben und `super(…)` aufrufen.",
  "Ich kann [[Vererbung]] im Klassendiagramm darstellen."
 ],
 "begriffe": [
  "Vererbung",
  "Oberklasse",
  "Unterklasse",
  "Konstruktor"
 ],
 "einstieg": [
  {
   "id": "a",
   "type": "mc",
   "lbl": "a",
   "q": "Was macht `this.name = name;` im Konstruktor?",
   "opts": [
    "Es speichert den Parameter im Attribut.",
    "Es vergleicht zwei Namen.",
    "Es gibt den Namen aus."
   ],
   "a": [
    0
   ]
  },
  {
   "id": "b",
   "type": "open",
   "lbl": "b",
   "q": "Vergleichen Sie die beiden Klassen im Material. Was ist gleich, was ist verschieden?"
  }
 ],
 "einstiegLsg": [
  {
   "t": "ul",
   "items": [
    "a) Es speichert den Parameter im Attribut.",
    "b) Gleich: kundennr, name, ort, Konstruktorteil, anzeigen(). Verschieden: ustId beim Firmenkunden, ersteBestellung beim Privatkunden."
   ]
  }
 ],
 "info": [
  {
   "title": "Das Problem: doppelter Code",
   "blocks": [
    {
     "t": "p",
     "x": {
      "e": "Firmenkunde und Privatkunde haben viel gleichen Code. Ändert man etwas, muss man es zweimal ändern. Das vergisst man leicht.",
      "s": "Firmenkunde und Privatkunde enthalten zu großen Teilen denselben Code. Jede Änderung – etwa am Format von anzeigen() – muss zweimal gemacht werden. Vergisst man eine Stelle, verhalten sich die Klassen unterschiedlich.",
      "f": "Redundanter Code in mehreren Klassen erschwert die Wartung und birgt das Risiko inkonsistenter Änderungen."
     }
    },
    {
     "t": "box",
     "kind": "merke",
     "x": {
      "e": "Gemeinsames kommt in die **Oberklasse**. Besonderes bleibt in der **Unterklasse**.",
      "s": "**Generalisierung:** Das Gemeinsame wandert in eine **Oberklasse** (Kunde). **Spezialisierung:** Das Besondere bleibt in den **Unterklassen** (Firmenkunde, Privatkunde). Die Unterklassen **erben** alles von der Oberklasse.",
      "f": "Generalisierung abstrahiert gemeinsame Merkmale in eine Oberklasse; Spezialisierung ergänzt sie in Unterklassen, die Attribute und Methoden erben."
     }
    }
   ]
  },
  {
   "title": "Oberklasse und Unterklasse in Java",
   "blocks": [
    {
     "t": "code",
     "code": "public class Kunde\n{\n    protected int kundennr;\n    protected String name;\n    protected String ort;\n\n    public Kunde(int kundennr, String name, String ort)\n    {\n        this.kundennr = kundennr;\n        this.name = name;\n        this.ort = ort;\n    }\n\n    public void anzeigen()\n    {\n        System.out.println(kundennr + \" \" + name + \", \" + ort);\n    }\n}",
     "title": "Kunde.java"
    },
    {
     "t": "code",
     "code": "public class Firmenkunde extends Kunde\n{\n    private String ustId;\n\n    public Firmenkunde(int kundennr, String name, String ort, String ustId)\n    {\n        super(kundennr, name, ort);\n        this.ustId = ustId;\n    }\n\n    public String getUstId()\n    {\n        return ustId;\n    }\n}",
     "title": "Firmenkunde.java"
    },
    {
     "t": "ul",
     "items": [
      {
       "e": "`extends Kunde` heißt: Firmenkunde erbt von Kunde.",
       "s": "`extends Kunde`: Firmenkunde erbt alle Attribute und Methoden von Kunde.",
       "f": "`extends` deklariert die Vererbungsbeziehung."
      },
      {
       "e": "`super(kundennr, name, ort);` ruft den Konstruktor von Kunde auf. Das steht immer ganz oben.",
       "s": "`super(kundennr, name, ort);` ruft den Konstruktor der Oberklasse auf – immer als **erste** Anweisung.",
       "f": "`super(...)` muss die erste Anweisung im Unterklassenkonstruktor sein."
      },
      {
       "e": "`protected` heißt: Die Unterklassen dürfen die Attribute auch benutzen.",
       "s": "`protected`: Auch die Unterklassen dürfen direkt auf das Attribut zugreifen (im Diagramm #).",
       "f": "`protected` gewährt Unterklassen Zugriff (UML: #)."
      },
      {
       "e": "Ein Firmenkunde kann `anzeigen()`, obwohl die Methode nicht in Firmenkunde steht.",
       "s": "Ein Firmenkunde kann `anzeigen()` aufrufen, obwohl die Methode nur in Kunde steht – er hat sie geerbt.",
       "f": "Geerbte Methoden sind ohne Neuimplementierung verfügbar."
      }
     ]
    }
   ]
  },
  {
   "title": "Vererbung im Klassendiagramm",
   "blocks": [
    {
     "t": "uml",
     "classes": [
      {
       "name": "Kunde",
       "attrs": [
        "# kundennr : int",
        "# name : String",
        "# ort : String"
       ],
       "meths": [
        "+ Kunde(kundennr : int, name : String, ort : String)",
        "+ anzeigen() : void"
       ]
      },
      {
       "name": "Firmenkunde",
       "attrs": [
        "- ustId : String"
       ],
       "meths": [
        "+ Firmenkunde(…, ustId : String)",
        "+ getUstId() : String"
       ]
      },
      {
       "name": "Privatkunde",
       "attrs": [
        "- ersteBestellung : boolean"
       ],
       "meths": [
        "+ Privatkunde(…, ersteBestellung : boolean)"
       ]
      }
     ],
     "rel": [
      {
       "a": 1,
       "b": 0,
       "type": "inherit"
      },
      {
       "a": 2,
       "b": 0,
       "type": "inherit"
      }
     ],
     "cap": "Generalisierung: Firmenkunde und Privatkunde erben von Kunde."
    },
    {
     "t": "p",
     "x": {
      "e": "Der Pfeil mit dem hohlen Dreieck zeigt auf die Oberklasse. Man liest: „Firmenkunde **ist ein** Kunde.“",
      "s": "Der Pfeil mit hohlem Dreieck zeigt von der Unterklasse zur Oberklasse. Prüffrage: „Ein Firmenkunde **ist ein** Kunde“ – passt das, ist Vererbung richtig.",
      "f": "Die Generalisierung wird als Linie mit hohlem Dreieck zur Oberklasse notiert („ist-ein“-Beziehung)."
     }
    }
   ]
  }
 ],
 "aufgaben": [
  {
   "id": "A1",
   "nr": "1",
   "tier": "basis",
   "title": "Ober- oder Unterklasse?",
   "min": 4,
   "afb": "I",
   "vh": [
    1
   ],
   "x": {
    "e": "Ordnen Sie zu.",
    "s": "Ordnen Sie zu.",
    "f": "Ordnen Sie zu."
   },
   "items": [
    {
     "id": "a",
     "type": "mc",
     "lbl": "a",
     "q": "enthält kundennr, name, ort",
     "opts": [
      "Oberklasse Kunde",
      "Unterklasse Firmenkunde"
     ],
     "a": [
      0
     ]
    },
    {
     "id": "b",
     "type": "mc",
     "lbl": "b",
     "q": "enthält ustId",
     "opts": [
      "Oberklasse Kunde",
      "Unterklasse Firmenkunde"
     ],
     "a": [
      1
     ]
    },
    {
     "id": "c",
     "type": "mc",
     "lbl": "c",
     "q": "steht hinter extends",
     "opts": [
      "Oberklasse",
      "Unterklasse"
     ],
     "a": [
      0
     ]
    },
    {
     "id": "d",
     "type": "mc",
     "lbl": "d",
     "q": "„ist ein Kunde“",
     "opts": [
      "Firmenkunde",
      "Kunde"
     ],
     "a": [
      0
     ]
    }
   ],
   "hints": [
    "Gemeinsames oben, Besonderes unten."
   ],
   "solution": [
    {
     "t": "p",
     "x": "a) Oberklasse b) Unterklasse c) Oberklasse d) Firmenkunde"
    }
   ]
  },
  {
   "id": "A2",
   "nr": "2",
   "tier": "basis",
   "title": "Ausgabe vorhersagen",
   "min": 5,
   "afb": "I",
   "vh": [
    1
   ],
   "x": {
    "e": "Was steht im Terminal?",
    "s": "Bestimmen Sie die Ausgabe.",
    "f": "Bestimmen Sie die Ausgabe."
   },
   "blocks": [
    {
     "t": "code",
     "code": "Firmenkunde f = new Firmenkunde(601, \"Café Morgenrot\", \"Bonn\", \"DE123456789\");\nf.anzeigen();\nSystem.out.println(f.getUstId());"
    }
   ],
   "items": [
    {
     "id": "a",
     "type": "predict",
     "q": "Ausgabe:",
     "lines": [
      "601 Café Morgenrot, Bonn",
      "DE123456789"
     ]
    }
   ],
   "hints": [
    "anzeigen() ist geerbt."
   ],
   "solution": [
    {
     "t": "out",
     "x": "601 Café Morgenrot, Bonn\nDE123456789"
    }
   ]
  },
  {
   "id": "A3",
   "nr": "3",
   "tier": "basis",
   "title": "Die Oberklasse in BlueJ",
   "min": 12,
   "afb": "I",
   "vh": [
    3
   ],
   "pc": true,
   "produkt": true,
   "x": {
    "e": "Legen Sie das Projekt `wheresoft-kunden` an. Schreiben Sie Kunde, Firmenkunde und Privatkunde aus der Information.",
    "s": "Legen Sie das Projekt `wheresoft-kunden` an und schreiben Sie die Klassen Kunde, Firmenkunde und Privatkunde. BlueJ zeigt den Vererbungspfeil im Klassenfenster an.",
    "f": "Implementieren Sie die Klassenhierarchie im Projekt `wheresoft-kunden`."
   },
   "items": [
    {
     "id": "c",
     "type": "code",
     "q": "Ihre Klasse Privatkunde:",
     "starter": "",
     "checks": [
      {
       "re": "class\\s+Privatkunde\\s+extends\\s+Kunde",
       "ok": "extends Kunde",
       "bad": "public class Privatkunde extends Kunde"
      },
      {
       "re": "super\\s*\\(\\s*\\w+\\s*,\\s*\\w+\\s*,\\s*\\w+\\s*\\)\\s*;",
       "ok": "super(…) mit drei Werten",
       "bad": "super(kundennr, name, ort);"
      },
      {
       "re": "private\\s+boolean\\s+ersteBestellung",
       "ok": "eigenes Attribut",
       "bad": "private boolean ersteBestellung;"
      }
     ]
    },
    {
     "id": "d",
     "type": "check",
     "q": "In BlueJ erledigt:",
     "list": [
      "Vererbungspfeile von Firmenkunde und Privatkunde zu Kunde sichtbar",
      "Privatkunde erzeugt und anzeigen() aufgerufen"
     ]
    }
   ],
   "hints": [
    "Privatkunde ist wie Firmenkunde aufgebaut – nur mit boolean ersteBestellung."
   ],
   "solution": [
    {
     "t": "code",
     "code": "public class Privatkunde extends Kunde\n{\n    private boolean ersteBestellung;\n\n    public Privatkunde(int kundennr, String name, String ort, boolean ersteBestellung)\n    {\n        super(kundennr, name, ort);\n        this.ersteBestellung = ersteBestellung;\n    }\n}",
     "title": "Privatkunde.java"
    }
   ]
  },
  {
   "id": "A4",
   "nr": "4",
   "tier": "standard",
   "title": "Was erbt wer?",
   "min": 6,
   "afb": "II",
   "vh": [
    1
   ],
   "x": {
    "e": "Welche Aufrufe gehen? Welche nicht?",
    "s": "Entscheiden Sie, welche Aufrufe übersetzt werden.",
    "f": "Prüfen Sie die Gültigkeit der Aufrufe."
   },
   "blocks": [
    {
     "t": "code",
     "code": "Kunde k = new Kunde(600, \"Kiosk Ecke\", \"Köln\");\nFirmenkunde f = new Firmenkunde(601, \"Café Morgenrot\", \"Bonn\", \"DE123456789\");"
    }
   ],
   "items": [
    {
     "id": "a",
     "type": "mc",
     "lbl": "a",
     "q": "`f.anzeigen();`",
     "opts": [
      "geht",
      "Fehler"
     ],
     "a": [
      0
     ]
    },
    {
     "id": "b",
     "type": "mc",
     "lbl": "b",
     "q": "`k.getUstId();`",
     "opts": [
      "geht",
      "Fehler"
     ],
     "a": [
      1
     ]
    },
    {
     "id": "c",
     "type": "mc",
     "lbl": "c",
     "q": "`f.getUstId();`",
     "opts": [
      "geht",
      "Fehler"
     ],
     "a": [
      0
     ]
    },
    {
     "id": "d",
     "type": "mc",
     "lbl": "d",
     "q": "`Kunde k2 = f;`",
     "opts": [
      "geht",
      "Fehler"
     ],
     "a": [
      0
     ]
    }
   ],
   "hints": [
    "Die Oberklasse kennt die Methoden der Unterklasse nicht.",
    "Ein Firmenkunde ist ein Kunde."
   ],
   "solution": [
    {
     "t": "p",
     "x": "a) geht (geerbt) b) Fehler (Kunde hat keine ustId) c) geht d) geht – ein Firmenkunde ist ein Kunde."
    }
   ]
  },
  {
   "id": "A5",
   "nr": "5",
   "tier": "standard",
   "title": "Fehlersuche",
   "min": 6,
   "afb": "II",
   "vh": [
    4
   ],
   "x": {
    "e": "Klicken Sie die falschen Zeilen an.",
    "s": "Klicken Sie die Zeilen mit Fehlern an.",
    "f": "Identifizieren Sie die drei Fehler."
   },
   "items": [
    {
     "id": "a",
     "type": "bugs",
     "lines": [
      "public class Privatkunde extend Kunde",
      "{",
      "    private boolean ersteBestellung;",
      "    public Privatkunde(int kundennr, String name, String ort, boolean ersteBestellung)",
      "    {",
      "        this.ersteBestellung = ersteBestellung;",
      "        super(kundennr, name, ort);",
      "    }",
      "}",
      "// Kunde: private String name;"
     ],
     "errors": {
      "1": "extends mit s",
      "7": "super muss die erste Anweisung sein",
      "10": "private: Unterklassen dürfen nicht zugreifen – protected"
     }
    },
    {
     "id": "b",
     "type": "open",
     "lbl": null,
     "q": "Notieren Sie die Korrekturen.",
     "core": false
    }
   ],
   "hints": [
    "Schlüsselwort genau prüfen.",
    "Reihenfolge im Konstruktor."
   ],
   "solution": [
    {
     "t": "ul",
     "items": [
      "Zeile 1: `extends`",
      "Zeile 6/7 tauschen: zuerst `super(…)`",
      "Zeile 10: `protected String name;`"
     ]
    }
   ]
  },
  {
   "id": "A6",
   "nr": "6",
   "tier": "standard",
   "title": "Testprogramm mit drei Kunden",
   "min": 9,
   "afb": "II",
   "vh": [
    3
   ],
   "pc": true,
   "produkt": true,
   "x": {
    "e": "Schreiben Sie `KundenTest`. Machen Sie einen Firmenkunden und zwei Privatkunden. Zeigen Sie alle an.",
    "s": "Schreiben Sie `KundenTest`: Es erzeugt einen Firmenkunden (601) und zwei Privatkunden (602, 603) und zeigt alle drei an.",
    "f": "Implementieren Sie eine Testklasse mit drei Kundenobjekten beider Unterklassen."
   },
   "items": [
    {
     "id": "c",
     "type": "code",
     "q": "Ihre Klasse KundenTest:",
     "starter": "",
     "checks": [
      {
       "re": "new\\s+Firmenkunde\\s*\\(",
       "ok": "Firmenkunde erzeugt",
       "bad": "new Firmenkunde(…)"
      },
      {
       "re": "new\\s+Privatkunde\\s*\\([\\s\\S]*new\\s+Privatkunde\\s*\\(",
       "ok": "zwei Privatkunden",
       "bad": "zwei Privatkunden erzeugen"
      }
     ],
     "out": "601 Café Morgenrot, Bonn\n602 Lena Hoffmann, Köln\n603 Tim Weber, Bonn"
    }
   ],
   "hints": [
    "new Privatkunde(602, \"Lena Hoffmann\", \"Köln\", true)"
   ],
   "solution": [
    {
     "t": "code",
     "code": "Firmenkunde f = new Firmenkunde(601, \"Café Morgenrot\", \"Bonn\", \"DE123456789\");\nPrivatkunde p1 = new Privatkunde(602, \"Lena Hoffmann\", \"Köln\", true);\nPrivatkunde p2 = new Privatkunde(603, \"Tim Weber\", \"Bonn\", false);\nf.anzeigen();\np1.anzeigen();\np2.anzeigen();",
     "title": "in main"
    }
   ]
  },
  {
   "id": "A7",
   "nr": "7",
   "tier": "experte",
   "title": "Ist-ein oder hat-ein?",
   "min": 6,
   "afb": "III",
   "vh": [
    2,
    5
   ],
   "x": {
    "e": "Vererbung oder Assoziation? Begründen Sie.",
    "s": "Entscheiden Sie jeweils: Vererbung (ist ein) oder Assoziation (hat ein)? Begründen Sie.",
    "f": "Unterscheiden Sie Generalisierung und Assoziation an den Beispielen."
   },
   "items": [
    {
     "id": "a",
     "type": "open",
     "lbl": "a",
     "q": "Firmenkunde – Kunde"
    },
    {
     "id": "b",
     "type": "open",
     "lbl": "b",
     "q": "Rechnung – Kunde"
    },
    {
     "id": "c",
     "type": "open",
     "lbl": "c",
     "q": "Schulung – Trainer"
    }
   ],
   "hints": [
    "Prüfsatz: „Ein … ist ein …“ oder „Ein … hat einen …“"
   ],
   "solution": [
    {
     "t": "p",
     "x": "a) Vererbung: Ein Firmenkunde ist ein Kunde. b) Assoziation: Eine Rechnung hat einen Kunden. c) Assoziation: Eine Schulung hat einen Trainer."
    }
   ]
  },
  {
   "id": "A8",
   "nr": "8",
   "tier": "experte",
   "title": "Eine dritte Kundenart modellieren",
   "min": 7,
   "afb": "III",
   "vh": [
    2,
    3
   ],
   "x": {
    "e": "wheresoft bekommt Schulen als Kunden (mit Schulnummer). Ergänzen Sie das Klassendiagramm.",
    "s": "Künftig sind auch Schulen Kunden (zusätzliches Attribut: schulnummer). Ergänzen Sie das Klassendiagramm und schreiben Sie den Klassenkopf und den Konstruktor.",
    "f": "Erweitern Sie die Hierarchie um die Unterklasse Schulkunde."
   },
   "items": [
    {
     "id": "a",
     "type": "open",
     "lbl": null,
     "q": "Ihr Klassendiagramm und Ihr Code:"
    }
   ],
   "hints": [
    "Wie Firmenkunde – nur mit schulnummer."
   ],
   "solution": [
    {
     "t": "code",
     "code": "public class Schulkunde extends Kunde\n{\n    private String schulnummer;\n\n    public Schulkunde(int kundennr, String name, String ort, String schulnummer)\n    {\n        super(kundennr, name, ort);\n        this.schulnummer = schulnummer;\n    }\n}"
    }
   ]
  }
 ],
 "quiz": [
  {
   "type": "mc",
   "q": "Was bedeutet `class Firmenkunde extends Kunde`?",
   "opts": [
    "Firmenkunde erbt von Kunde.",
    "Kunde erbt von Firmenkunde.",
    "Firmenkunde kennt einen Kunden.",
    "Kunde wird gelöscht."
   ],
   "a": [
    0
   ],
   "expl": "extends = erbt von."
  },
  {
   "type": "mc",
   "q": "Wo steht `super(…)` im Konstruktor?",
   "opts": [
    "als erste Anweisung",
    "als letzte Anweisung",
    "egal wo",
    "außerhalb des Konstruktors"
   ],
   "a": [
    0
   ],
   "expl": "Immer zuerst."
  },
  {
   "type": "mc",
   "q": "Wofür steht # im Klassendiagramm?",
   "opts": [
    "protected",
    "private",
    "public",
    "static"
   ],
   "a": [
    0
   ],
   "expl": "protected."
  },
  {
   "type": "mc",
   "q": "Wohin zeigt der Vererbungspfeil?",
   "opts": [
    "zur Oberklasse",
    "zur Unterklasse",
    "zu keiner",
    "zum Objekt"
   ],
   "a": [
    0
   ],
   "expl": "Hohles Dreieck an der Oberklasse."
  }
 ],
 "reflexion": {
  "q": "Was spart die Oberklasse, wenn sich das Format von anzeigen() ändert?",
  "a": "Man ändert es nur einmal in Kunde – alle Unterklassen erben die Änderung."
 },
 "eigen": true,
 "bild": {
  "id": "IMG-12.1-E17-01",
  "alt": "Ein Stammbaum aus Karten: Oben eine allgemeine Kundenkarte mit drei Farbstreifen, darunter zwei speziellere Karten (Firmengebäude-Symbol und Wohnhaus-Symbol), die die drei Farbstreifen übernehmen und je einen eigenen Streifen ergänzen.",
  "prompt": "Flache Vektor-Illustration im freundlichen Lehrbuchstil, Pastellfarben (Gelb #FFF1A8, Hellblau #CFE3FF, Mintgrün #D3F2D9, Rosa #FFD6E2) mit Akzenten in Dunkelblau #2B3A8F, klare dunkle Konturen, leicht verspielt, heller Hintergrund (#FBFAF6). Ort: das helle Büro der wheresoft GmbH, eines kleinen Softwarehauses. Personen jugendlich bis jung erwachsen, divers, freundlich. Motiv: Ein Stammbaum aus Karten: Oben eine allgemeine Kundenkarte mit drei Farbstreifen, darunter zwei speziellere Karten (Firmengebäude-Symbol und Wohnhaus-Symbol), die die drei Farbstreifen übernehmen und je einen eigenen Streifen ergänzen. Kein Text, keine Buchstaben, keine Ziffern, keine Logos im Bild.",
  "format": "16:9, mindestens 1600 × 900 Pixel"
 }
};
