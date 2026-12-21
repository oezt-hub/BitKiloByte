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
    },
    {
     "t": "anim",
     "kind": "java",
     "auto": true,
     "title": "Was passiert bei super(…)?",
     "files": [
      {
       "name": "KundenTest.java",
       "code": "public class KundenTest\n{\n    public static void main(String[] args)\n    {\n        Firmenkunde f = new Firmenkunde(601, \"Café Morgenrot\", \"Bonn\", \"DE123456789\");\n        f.anzeigen();\n    }\n}"
      },
      {
       "name": "Kunde.java",
       "code": "public class Kunde\n{\n    protected int kundennr;\n    protected String name;\n    protected String ort;\n\n    public Kunde(int kundennr, String name, String ort)\n    {\n        this.kundennr = kundennr;\n        this.name = name;\n        this.ort = ort;\n    }\n\n    public void anzeigen()\n    {\n        System.out.println(kundennr + \" \" + name + \", \" + ort);\n    }\n}"
      },
      {
       "name": "Firmenkunde.java",
       "code": "public class Firmenkunde extends Kunde\n{\n    private String ustId;\n\n    public Firmenkunde(int kundennr, String name, String ort, String ustId)\n    {\n        super(kundennr, name, ort);\n        this.ustId = ustId;\n    }\n}"
      }
     ],
     "main": "KundenTest"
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
   "solution": [
    {
     "t": "p",
     "x": "a) Oberklasse b) Unterklasse c) Oberklasse d) Firmenkunde"
    }
   ],
   "tips": [
    "Was alle Kunden haben, steht in der Oberklasse. Was nur eine Kundenart hat, steht in der Unterklasse.",
    "Lesen Sie `Firmenkunde extends Kunde` als „Firmenkunde erweitert Kunde“. Welche Klasse ist die allgemeine, welche die besondere?",
    "a) kundennr, name und ort haben alle Kunden: Oberklasse. b) ustId hat nur der Firmenkunde: Unterklasse. c) Hinter extends steht die Oberklasse. Bleibt d): Welche Klasse „ist ein Kunde“?"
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
   "solution": [
    {
     "t": "out",
     "x": "601 Café Morgenrot, Bonn\nDE123456789"
    }
   ],
   "tips": [
    "Firmenkunde hat selbst kein `anzeigen()`. Wo steht die Methode dann?",
    [
     {
      "t": "p",
      "x": "`anzeigen()` ist von Kunde geerbt. Sie gibt eine Zeile in diesem Aufbau aus:"
     },
     {
      "t": "code",
      "code": "kundennr + \" \" + name + \", \" + ort"
     }
    ],
    [
     {
      "t": "p",
      "x": "Die erste Zeile steht schon da. Was gibt `getUstId()` zurück?"
     },
     {
      "t": "out",
      "x": "601 Café Morgenrot, Bonn\n___"
     }
    ]
   ]
  },
  {
   "id": "A3",
   "nr": "3",
   "tier": "basis",
   "title": "Die Unterklasse Privatkunde",
   "min": 12,
   "afb": "I",
   "vh": [
    3
   ],
   "pc": true,
   "produkt": true,
   "kurz45": {
    "min": 7,
    "starter": "public class Privatkunde   // Ergänzen: erbt von Kunde\n{\n    private boolean ersteBestellung;\n\n    public Privatkunde(int kundennr, String name, String ort, boolean ersteBestellung)\n    {\n        // Ergänzen: 1. den Konstruktor von Kunde aufrufen\n        // Ergänzen: 2. ersteBestellung speichern\n    }\n}"
   },
   "x": {
    "e": "Kunde und Firmenkunde stehen fertig als Reiter im Code-Fenster. Schreiben Sie die Klasse Privatkunde. Klicken Sie dann auf **🔍 Code prüfen**.",
    "s": "Die Klassen Kunde und Firmenkunde aus der Information stehen fertig als Reiter im Code-Fenster. Schreiben Sie die Unterklasse Privatkunde und klicken Sie auf **🔍 Code prüfen**.",
    "f": "Ergänzen Sie die Klassenhierarchie um die Unterklasse Privatkunde."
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
       "bad": "public class Privatkunde extends Kunde",
       "tip": {
        "e": "Der Kopf der Klasse stimmt noch nicht. Privatkunde erbt von Kunde, genau wie Firmenkunde.",
        "s": "Der Klassenkopf passt noch nicht. Privatkunde erbt von Kunde, genau wie Firmenkunde."
       }
      },
      {
       "re": "super\\s*\\(\\s*\\w+\\s*,\\s*\\w+\\s*,\\s*\\w+\\s*\\)\\s*;",
       "ok": "super(…) mit drei Werten",
       "bad": "super(kundennr, name, ort);",
       "tip": {
        "e": "Der Konstruktor gibt die drei gemeinsamen Werte noch nicht an Kunde weiter. Schauen Sie in Firmenkunde nach.",
        "s": "Der Konstruktor gibt die drei gemeinsamen Werte noch nicht an die Oberklasse weiter. Schauen Sie in Firmenkunde nach, wie das geht."
       }
      },
      {
       "re": "private\\s+boolean\\s+ersteBestellung",
       "ok": "eigenes Attribut",
       "bad": "private boolean ersteBestellung;",
       "tip": {
        "e": "Das eigene Attribut ersteBestellung fehlt. Es ist privat. Es speichert nur ja oder nein.",
        "s": "Das eigene Attribut ersteBestellung fehlt. Es ist privat und speichert nur ja oder nein."
       }
      }
     ]
    },
    {
     "id": "d",
     "type": "probe",
     "q": "ByteBach testet Ihren Code:",
     "tests": [
      {
       "t": "Ein Privatkunde ist ein Kunde (`extends Kunde`).",
       "code": "Kunde k = new Privatkunde(602, \"Lea Muster\", \"Essen\", true);",
       "compile": true
      },
      {
       "t": "`anzeigen()` (geerbt von Kunde) zeigt: 602 Lea Muster, Essen",
       "code": "new Privatkunde(602, \"Lea Muster\", \"Essen\", true).anzeigen();",
       "expect": "602 Lea Muster, Essen"
      }
     ]
    }
   ],
   "solution": [
    {
     "t": "code",
     "code": "public class Privatkunde extends Kunde\n{\n    private boolean ersteBestellung;\n\n    public Privatkunde(int kundennr, String name, String ort, boolean ersteBestellung)\n    {\n        super(kundennr, name, ort);\n        this.ersteBestellung = ersteBestellung;\n    }\n}",
     "title": "Privatkunde.java"
    }
   ],
   "tips": [
    "Privatkunde ist genauso aufgebaut wie Firmenkunde. Nur das eigene Attribut ist anders: `boolean ersteBestellung`.",
    [
     {
      "t": "p",
      "x": "Das Gerüst:"
     },
     {
      "t": "code",
      "code": "public class Privatkunde ___ Kunde\n{\n    private boolean ersteBestellung;\n\n    public Privatkunde(int kundennr, String name, String ort, boolean ersteBestellung)\n    {\n        ___(kundennr, name, ort);\n        this.ersteBestellung = ___;\n    }\n}"
     }
    ],
    [
     {
      "t": "p",
      "x": "Fast fertig. Es fehlt nur noch die erste Anweisung im Konstruktor:"
     },
     {
      "t": "code",
      "code": "public class Privatkunde extends Kunde\n{\n    private boolean ersteBestellung;\n\n    public Privatkunde(int kundennr, String name, String ort, boolean ersteBestellung)\n    {\n        ___   // die drei gemeinsamen Werte an Kunde weitergeben\n        this.ersteBestellung = ersteBestellung;\n    }\n}"
     }
    ]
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
   "solution": [
    {
     "t": "p",
     "x": "a) geht (geerbt) b) Fehler (Kunde hat keine ustId) c) geht d) geht – ein Firmenkunde ist ein Kunde."
    }
   ],
   "tips": [
    "Fragen Sie bei jedem Aufruf: Hat die Klasse der Variablen diese Methode – selbst oder geerbt?",
    "Kunde kennt nur kundennr, name, ort und `anzeigen()`. Firmenkunde hat alles von Kunde und dazu ustId und `getUstId()`.",
    "a) geht, weil `anzeigen()` geerbt ist. b) Fehler: Kunde hat kein `getUstId()`. c) geht. Und d): Darf ein Firmenkunde in einer Variablen vom Typ Kunde stehen? Denken Sie an „ist ein“."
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
   "solution": [
    {
     "t": "ul",
     "items": [
      "Zeile 1: `extends`",
      "Zeile 6/7 tauschen: zuerst `super(…)`",
      "Zeile 10: `protected String name;`"
     ]
    }
   ],
   "tips": [
    "Prüfen Sie drei Dinge: die Schreibweise der Schlüsselwörter, die Reihenfolge im Konstruktor und den Zugriff auf die Attribute der Oberklasse.",
    "Ein Fehler steckt in der ersten Zeile, einer im Konstruktor und einer in der Kommentarzeile ganz unten.",
    "Zeile 1: Das Schlüsselwort heißt `extends`. Zeile 10: Mit private kommt die Unterklasse nicht an name heran. Im Konstruktor: Welche Anweisung muss ganz oben stehen?"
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
       "bad": "new Firmenkunde(…)",
       "tip": {
        "e": "Der Firmenkunde 601 wird noch nicht erzeugt.",
        "s": "Der Firmenkunde 601 wird noch nicht erzeugt. Die Daten stehen in der Aufgabe und im Material."
       }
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
   "solution": [
    {
     "t": "code",
     "code": "Firmenkunde f = new Firmenkunde(601, \"Café Morgenrot\", \"Bonn\", \"DE123456789\");\nPrivatkunde p1 = new Privatkunde(602, \"Lena Hoffmann\", \"Köln\", true);\nPrivatkunde p2 = new Privatkunde(603, \"Tim Weber\", \"Bonn\", false);\nf.anzeigen();\np1.anzeigen();\np2.anzeigen();",
     "title": "in main"
    }
   ],
   "tips": [
    "Sie brauchen drei Objekte und dreimal `anzeigen()`. Die Daten stehen in der Aufgabe und im Material.",
    [
     {
      "t": "p",
      "x": "Das Gerüst:"
     },
     {
      "t": "code",
      "code": "Firmenkunde f = new Firmenkunde(601, ___, ___, ___);\nPrivatkunde p1 = new Privatkunde(602, \"Lena Hoffmann\", \"Köln\", ___);\nPrivatkunde p2 = ___;\nf.anzeigen();\n___"
     }
    ],
    [
     {
      "t": "p",
      "x": "Fast fertig. Es fehlt nur der zweite Privatkunde:"
     },
     {
      "t": "code",
      "code": "Firmenkunde f = new Firmenkunde(601, \"Café Morgenrot\", \"Bonn\", \"DE123456789\");\nPrivatkunde p1 = new Privatkunde(602, \"Lena Hoffmann\", \"Köln\", true);\nPrivatkunde p2 = ___;   // 603 Tim Weber, Bonn, keine erste Bestellung\nf.anzeigen();\np1.anzeigen();\np2.anzeigen();"
     }
    ]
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
     "q": "Artikel – Lieferant"
    },
    {
     "id": "c",
     "type": "open",
     "lbl": "c",
     "q": "Schulung – Trainer"
    }
   ],
   "solution": [
    {
     "t": "p",
     "x": "a) Vererbung: Ein Firmenkunde ist ein Kunde. b) Assoziation: Ein Artikel hat einen Lieferanten. c) Assoziation: Eine Schulung hat einen Trainer."
    }
   ],
   "tips": [
    "Bilden Sie für jedes Paar zwei Sätze: „Ein … ist ein …“ und „Ein … hat einen …“. Welcher Satz stimmt?",
    "„Ist ein“ bedeutet Vererbung (extends). „Hat ein“ bedeutet Assoziation (ein Attribut). Beispiel: Ein Firmenkunde ist ein Kunde.",
    "a) Vererbung: Ein Firmenkunde ist ein Kunde. b) Ein Artikel ist kein Lieferant, er hat einen: Assoziation. Entscheiden und begründen Sie c) genauso."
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
   "solution": [
    {
     "t": "code",
     "code": "public class Schulkunde extends Kunde\n{\n    private String schulnummer;\n\n    public Schulkunde(int kundennr, String name, String ort, String schulnummer)\n    {\n        super(kundennr, name, ort);\n        this.schulnummer = schulnummer;\n    }\n}"
    }
   ],
   "tips": [
    "Eine Schule ist ein Kunde. Gehen Sie vor wie beim Firmenkunden – nur das eigene Attribut ändert sich.",
    [
     {
      "t": "p",
      "x": "Im Diagramm: neue Klasse Schulkunde mit `- schulnummer : String` und einem Vererbungspfeil zu Kunde. Im Code:"
     },
     {
      "t": "code",
      "code": "public class Schulkunde ___ Kunde\n{\n    private String schulnummer;\n\n    public Schulkunde(___)\n    {\n        ___\n        this.schulnummer = schulnummer;\n    }\n}"
     }
    ],
    [
     {
      "t": "p",
      "x": "Fast fertig. Es fehlt nur die erste Anweisung im Konstruktor:"
     },
     {
      "t": "code",
      "code": "public class Schulkunde extends Kunde\n{\n    private String schulnummer;\n\n    public Schulkunde(int kundennr, String name, String ort, String schulnummer)\n    {\n        ___\n        this.schulnummer = schulnummer;\n    }\n}"
     }
    ]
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
