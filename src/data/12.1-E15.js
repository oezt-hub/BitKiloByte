/* 12.1-E15 (erzeugt mit tools/reihen/r4.js) */
window.CONTENT = window.CONTENT || {};
window.CONTENT["12.1-E15"] = {
 "situation": "Rechnungen kommen jeden Tag dazu – die Liste muss mitwachsen.",
 "ziel": {
  "e": "Am Ende der Stunde sammelt Ihr Rechnungsbuch beliebig viele Rechnungen und rechnet die offene Summe aus.",
  "s": "Am Ende der Stunde können Sie Rechnungen in einer ArrayList sammeln, sie mit for-each durchlaufen und die Summe der offenen Rechnungen berechnen.",
  "f": "Am Ende der Stunde können Sie Objekte in einer generischen ArrayList verwalten, mit der erweiterten for-Schleife traversieren und bedingt aggregieren."
 },
 "ichkann": [
  "Ich kann eine [[ArrayList]] anlegen und mit `add` füllen.",
  "Ich kann alle Objekte einer Liste mit [[for-each]] durchlaufen.",
  "Ich kann die Summe nur der offenen Rechnungen berechnen."
 ],
 "begriffe": [
  "ArrayList",
  "for-each",
  "Array",
  "Assoziation"
 ],
 "einstieg": [
  {
   "id": "a",
   "type": "mc",
   "lbl": "a",
   "q": "Ein Array `new double[4]` ist voll. Eine fünfte Rechnung kommt. Was nun?",
   "opts": [
    "Es ist kein Platz mehr – man bräuchte ein neues, größeres Array.",
    "Das Array wächst automatisch.",
    "Die erste Rechnung wird überschrieben."
   ],
   "a": [
    0
   ]
  },
  {
   "id": "b",
   "type": "predict",
   "lbl": "b",
   "q": "`Rechnung r = new Rechnung(1031, 238.0, k1); r.bezahlen(); System.out.println(r.isBezahlt());` – Ausgabe?",
   "lines": [
    "true"
   ]
  }
 ],
 "einstiegLsg": [
  {
   "t": "ul",
   "items": [
    "a) Kein Platz – ein Array hat eine feste Länge.",
    "b) true"
   ]
  }
 ],
 "info": [
  {
   "title": "Die ArrayList: eine Liste, die mitwächst",
   "blocks": [
    {
     "t": "code",
     "code": "import java.util.ArrayList;\n…\nArrayList<Rechnung> rechnungen = new ArrayList<Rechnung>();\nrechnungen.add(r1);\nrechnungen.add(r2);\nSystem.out.println(rechnungen.size());\nrechnungen.get(0).anzeigen();",
     "out": "2\n1031 | Bäckerei Sonnenschein | 238.0 Euro | offen"
    },
    {
     "t": "table",
     "head": [
      "**Methode**",
      "**macht**"
     ],
     "rows": [
      [
       "`add(r)`",
       "hängt r hinten an"
      ],
      [
       "`size()`",
       "liefert die Anzahl der Einträge"
      ],
      [
       "`get(i)`",
       "liefert den Eintrag mit Index i (ab 0)"
      ],
      [
       "`remove(i)`",
       "entfernt den Eintrag mit Index i"
      ]
     ]
    },
    {
     "t": "ul",
     "items": [
      {
       "e": "In spitzen Klammern steht, was in die Liste kommt: `<Rechnung>`.",
       "s": "In den spitzen Klammern steht der Typ der Einträge: `ArrayList<Rechnung>`.",
       "f": "Der Typparameter `<Rechnung>` legt den Elementtyp fest (Generics)."
      },
      {
       "e": "Ganz oben braucht man `import java.util.ArrayList;`.",
       "s": "Wie beim Scanner braucht man `import java.util.ArrayList;`.",
       "f": "Die Klasse muss importiert werden."
      }
     ]
    },
    {
     "t": "box",
     "kind": "merke",
     "x": {
      "e": "Ein Array hat eine feste Länge. Eine ArrayList wächst mit jedem `add`.",
      "s": "Array: feste Länge, `length`, `[i]`. ArrayList: wächst mit `add`, `size()`, `get(i)`.",
      "f": "Array: statische Länge, Indexoperator; ArrayList: dynamische Länge, Zugriff über Methoden."
     }
    }
   ]
  },
  {
   "title": "Alle Rechnungen durchlaufen: for-each",
   "blocks": [
    {
     "t": "code",
     "code": "for (Rechnung r : rechnungen)\n{\n    r.anzeigen();\n}"
    },
    {
     "t": "p",
     "x": {
      "e": "Lies: „Für jede Rechnung r in rechnungen: zeig sie an.“ Einen Index braucht man nicht.",
      "s": "Lies: „Für jede Rechnung r in der Liste rechnungen …“. Die Schleife nimmt nacheinander jedes Objekt – ohne Index.",
      "f": "Die erweiterte for-Schleife iteriert über alle Elemente ohne expliziten Index."
     }
    }
   ]
  },
  {
   "title": "Die Klasse Rechnungsbuch",
   "blocks": [
    {
     "t": "code",
     "code": "import java.util.ArrayList;\n\npublic class Rechnungsbuch\n{\n    private ArrayList<Rechnung> rechnungen;\n\n    public Rechnungsbuch()\n    {\n        rechnungen = new ArrayList<Rechnung>();\n    }\n\n    public void hinzufuegen(Rechnung r)\n    {\n        rechnungen.add(r);\n    }\n\n    public int getAnzahl()\n    {\n        return rechnungen.size();\n    }\n\n    public void alleAnzeigen()\n    {\n        for (Rechnung r : rechnungen)\n        {\n            r.anzeigen();\n        }\n    }\n\n    public double summeOffen()\n    {\n        double summe = 0;\n        for (Rechnung r : rechnungen)\n        {\n            if (!r.isBezahlt())\n            {\n                summe = summe + r.getBetrag();\n            }\n        }\n        return Math.round(summe * 100) / 100.0;\n    }\n}",
     "title": "Rechnungsbuch.java"
    },
    {
     "t": "ul",
     "items": [
      {
       "e": "Das Rechnungsbuch hat eine Liste als Attribut. Der Konstruktor legt sie leer an.",
       "s": "Das Rechnungsbuch hat die Liste als **Attribut**; der Konstruktor legt sie leer an.",
       "f": "Die Liste ist gekapseltes Attribut; der Konstruktor initialisiert sie."
      },
      {
       "e": "`!r.isBezahlt()` heißt: r ist **nicht** bezahlt.",
       "s": "`!r.isBezahlt()` bedeutet „nicht bezahlt“ – das Ausrufezeichen verneint.",
       "f": "`!` negiert den booleschen Wert."
      },
      {
       "e": "Am Ende wird auf Cent gerundet.",
       "s": "Die Summe wird am Ende auf Cent gerundet.",
       "f": "Rundung des Akkumulators auf zwei Nachkommastellen."
      }
     ]
    },
    {
     "t": "uml",
     "classes": [
      {
       "name": "Rechnungsbuch",
       "attrs": [
        "- rechnungen : ArrayList<Rechnung>"
       ],
       "meths": [
        "+ hinzufuegen(r : Rechnung) : void",
        "+ getAnzahl() : int",
        "+ alleAnzeigen() : void",
        "+ summeOffen() : double",
        "+ suche(nummer : int) : Rechnung",
        "+ bezahlen(nummer : int) : void",
        "+ offeneFuerKunde(firma : String) : void"
       ]
      },
      {
       "name": "Rechnung",
       "attrs": [
        "- nummer : int",
        "- betrag : double",
        "- bezahlt : boolean",
        "- kunde : Kunde"
       ],
       "meths": [
        "+ Rechnung(nummer : int, betrag : double, kunde : Kunde)",
        "+ getBetrag() : double",
        "+ isBezahlt() : boolean",
        "+ getKunde() : Kunde",
        "+ bezahlen() : void",
        "+ anzeigen() : void"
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
      }
     ],
     "cap": "Ein Rechnungsbuch verwaltet viele Rechnungen."
    }
   ]
  }
 ],
 "aufgaben": [
  {
   "id": "A1",
   "nr": "1",
   "tier": "basis",
   "title": "Array oder ArrayList?",
   "min": 4,
   "afb": "I",
   "vh": [
    1
   ],
   "x": {
    "e": "Was gehört wozu?",
    "s": "Ordnen Sie zu.",
    "f": "Ordnen Sie zu."
   },
   "items": [
    {
     "id": "a",
     "type": "mc",
     "lbl": "a",
     "q": "`liste.size()`",
     "opts": [
      "Array",
      "ArrayList"
     ],
     "a": [
      1
     ]
    },
    {
     "id": "b",
     "type": "mc",
     "lbl": "b",
     "q": "`liste.length`",
     "opts": [
      "Array",
      "ArrayList"
     ],
     "a": [
      0
     ]
    },
    {
     "id": "c",
     "type": "mc",
     "lbl": "c",
     "q": "wächst mit add",
     "opts": [
      "Array",
      "ArrayList"
     ],
     "a": [
      1
     ]
    },
    {
     "id": "d",
     "type": "mc",
     "lbl": "d",
     "q": "`liste[2]`",
     "opts": [
      "Array",
      "ArrayList"
     ],
     "a": [
      0
     ]
    }
   ],
   "hints": [
    "ArrayList: Methoden mit Klammern."
   ],
   "solution": [
    {
     "t": "p",
     "x": "a) ArrayList b) Array c) ArrayList d) Array"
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
     "code": "ArrayList<Rechnung> liste = new ArrayList<Rechnung>();\nliste.add(new Rechnung(1031, 238.0, k1));\nliste.add(new Rechnung(1032, 462.32, k2));\nliste.add(new Rechnung(1034, 308.21, k2));\nSystem.out.println(liste.size());\nSystem.out.println(liste.get(1).getNummer());\nSystem.out.println(liste.get(2).getKunde().getFirma());"
    }
   ],
   "items": [
    {
     "id": "a",
     "type": "predict",
     "q": "Ausgabe:",
     "lines": [
      "3",
      "1032",
      "Zweirad Kettenblatt"
     ]
    }
   ],
   "hints": [
    "get(1) ist der zweite Eintrag."
   ],
   "solution": [
    {
     "t": "out",
     "x": "3\n1032\nZweirad Kettenblatt"
    }
   ]
  },
  {
   "id": "A3",
   "nr": "3",
   "tier": "basis",
   "title": "Das Rechnungsbuch in BlueJ",
   "min": 12,
   "afb": "I",
   "vh": [
    3
   ],
   "pc": true,
   "produkt": true,
   "x": {
    "e": "Schreiben Sie die Klasse `Rechnungsbuch` aus der Information. Ändern Sie BuchTest: Es legt ein Rechnungsbuch an, fügt die drei Rechnungen hinzu und zeigt alle an.",
    "s": "Schreiben Sie die Klasse `Rechnungsbuch` aus der Information. Ändern Sie `BuchTest`: Es legt ein Rechnungsbuch an, fügt die Rechnungen 1031, 1032 und 1034 hinzu, zeigt alle an und gibt die offene Summe aus.",
    "f": "Implementieren Sie `Rechnungsbuch` und passen Sie die Testklasse an (hinzufügen, anzeigen, offene Summe)."
   },
   "items": [
    {
     "id": "c",
     "type": "code",
     "q": "Ihre Klasse Rechnungsbuch:",
     "starter": "",
     "checks": [
      {
       "re": "import\\s+java\\.util\\.ArrayList\\s*;",
       "ok": "import",
       "bad": "import java.util.ArrayList;"
      },
      {
       "re": "private\\s+ArrayList\\s*<\\s*Rechnung\\s*>\\s+\\w+\\s*;",
       "ok": "Liste als Attribut",
       "bad": "private ArrayList<Rechnung> rechnungen;"
      },
      {
       "re": "new\\s+ArrayList\\s*<\\s*Rechnung\\s*>\\s*\\(\\s*\\)",
       "ok": "Liste im Konstruktor erzeugt",
       "bad": "rechnungen = new ArrayList<Rechnung>();"
      },
      {
       "re": "for\\s*\\(\\s*Rechnung\\s+\\w+\\s*:\\s*\\w+\\s*\\)",
       "ok": "for-each",
       "bad": "for (Rechnung r : rechnungen)"
      }
     ],
     "out": "1031 | Bäckerei Sonnenschein | 238.0 Euro | offen\n1032 | Zweirad Kettenblatt | 462.32 Euro | offen\n1034 | Zweirad Kettenblatt | 308.21 Euro | offen\nOffen: 1008.53 Euro"
    }
   ],
   "hints": [
    "rb.hinzufuegen(new Rechnung(1031, 238.0, k1));",
    "System.out.println(\"Offen: \" + rb.summeOffen() + \" Euro\");"
   ],
   "solution": [
    {
     "t": "code",
     "code": "import java.util.ArrayList;\n\npublic class Rechnungsbuch\n{\n    private ArrayList<Rechnung> rechnungen;\n\n    public Rechnungsbuch()\n    {\n        rechnungen = new ArrayList<Rechnung>();\n    }\n\n    public void hinzufuegen(Rechnung r)\n    {\n        rechnungen.add(r);\n    }\n\n    public int getAnzahl()\n    {\n        return rechnungen.size();\n    }\n\n    public void alleAnzeigen()\n    {\n        for (Rechnung r : rechnungen)\n        {\n            r.anzeigen();\n        }\n    }\n\n    public double summeOffen()\n    {\n        double summe = 0;\n        for (Rechnung r : rechnungen)\n        {\n            if (!r.isBezahlt())\n            {\n                summe = summe + r.getBetrag();\n            }\n        }\n        return Math.round(summe * 100) / 100.0;\n    }\n}",
     "title": "Rechnungsbuch.java"
    }
   ]
  },
  {
   "id": "A4",
   "nr": "4",
   "tier": "standard",
   "title": "Wertetabelle für summeOffen()",
   "min": 6,
   "afb": "II",
   "vh": [
    1
   ],
   "x": {
    "e": "1032 ist schon bezahlt. Verfolgen Sie die Schleife.",
    "s": "Die Rechnung 1032 wurde bereits bezahlt. Verfolgen Sie `summeOffen()`.",
    "f": "Verfolgen Sie summeOffen() bei bezahlter Rechnung 1032."
   },
   "items": [
    {
     "id": "a",
     "type": "trace",
     "head": [
      "r",
      "isBezahlt()",
      "summe danach"
     ],
     "rows": [
      [
       "1031",
       "false",
       "238.0"
      ],
      [
       "1032",
       "true",
       "238.0"
      ],
      [
       "1034",
       "false",
       "546.21"
      ]
     ]
    }
   ],
   "hints": [
    "Bezahlte Rechnungen werden übersprungen."
   ],
   "solution": [
    {
     "t": "p",
     "x": "238.0 → 238.0 → 546.21"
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
    "f": "Identifizieren Sie die vier Fehler."
   },
   "items": [
    {
     "id": "a",
     "type": "bugs",
     "lines": [
      "private ArrayList<Rechnung> rechnungen;",
      "public Rechnungsbuch()",
      "{",
      "}",
      "public void hinzufuegen(Rechnung r)",
      "{",
      "    rechnungen.add[r];",
      "}",
      "public int getAnzahl()",
      "{",
      "    return rechnungen.length;",
      "}",
      "for (Rechnung r in rechnungen)"
     ],
     "errors": {
      "4": "Liste wird nie erzeugt: rechnungen = new ArrayList<Rechnung>(); fehlt",
      "7": "runde Klammern: add(r)",
      "11": "size() statt length",
      "13": "Doppelpunkt statt in: for (Rechnung r : rechnungen)"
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
    "Was passiert bei add, wenn die Liste nie erzeugt wurde?"
   ],
   "solution": [
    {
     "t": "ul",
     "items": [
      "Zeile 3/4: im Konstruktor `rechnungen = new ArrayList<Rechnung>();`",
      "Zeile 7: `rechnungen.add(r);`",
      "Zeile 11: `rechnungen.size()`",
      "Zeile 13: `for (Rechnung r : rechnungen)`"
     ]
    }
   ]
  },
  {
   "id": "A6",
   "nr": "6",
   "tier": "standard",
   "title": "Die Offene-Posten-Liste von Frau Krüger",
   "min": 10,
   "afb": "II",
   "vh": [
    3
   ],
   "pc": true,
   "produkt": true,
   "x": {
    "e": "Schreiben Sie `zaehleOffen()`. Sie zählt die offenen Rechnungen. Testen Sie mit allen fünf Rechnungen aus der Liste (1033 und 1035 sind bezahlt).",
    "s": "Ergänzen Sie die Methode `zaehleOffen()`, die die Anzahl der offenen Rechnungen liefert. Testen Sie in `BuchTest` mit allen fünf Rechnungen aus Frau Krügers Liste (1033 und 1035 sind bezahlt).",
    "f": "Implementieren Sie `zaehleOffen()` und testen Sie mit dem vollständigen Datenbestand."
   },
   "items": [
    {
     "id": "c",
     "type": "code",
     "q": "Ihre Methode und Ihr Test:",
     "starter": "",
     "checks": [
      {
       "re": "public\\s+int\\s+zaehleOffen\\s*\\(\\s*\\)",
       "ok": "Methodenkopf",
       "bad": "public int zaehleOffen()"
      },
      {
       "re": "!\\s*\\w+\\.isBezahlt\\s*\\(\\s*\\)",
       "ok": "nur offene gezählt",
       "bad": "if (!r.isBezahlt())"
      }
     ],
     "out": "Offene Rechnungen: 3\nOffen: 1008.53 Euro"
    }
   ],
   "hints": [
    "Zähler-Muster aus der letzten Stunde, aber mit for-each.",
    "Für bezahlte Rechnungen nach dem Hinzufügen bezahlen() aufrufen."
   ],
   "solution": [
    {
     "t": "code",
     "code": "public int zaehleOffen()\n{\n    int anzahl = 0;\n    for (Rechnung r : rechnungen)\n    {\n        if (!r.isBezahlt())\n        {\n            anzahl = anzahl + 1;\n        }\n    }\n    return anzahl;\n}"
    }
   ]
  },
  {
   "id": "A7",
   "nr": "7",
   "tier": "experte",
   "title": "Die größte offene Rechnung",
   "min": 8,
   "afb": "III",
   "vh": [
    3
   ],
   "pc": true,
   "x": {
    "e": "Schreiben Sie `groessteOffene()`. Sie gibt die offene Rechnung mit dem höchsten Betrag zurück.",
    "s": "Schreiben Sie die Methode `groessteOffene()`, die die offene Rechnung mit dem höchsten Betrag zurückgibt (oder null, wenn alles bezahlt ist).",
    "f": "Implementieren Sie `groessteOffene()` (Maximumsuche über Objekte, Rückgabe null bei leerer Treffermenge)."
   },
   "items": [
    {
     "id": "a",
     "type": "open",
     "lbl": null,
     "q": "Ihre Methode:"
    }
   ],
   "hints": [
    "Merken Sie sich die bisher größte Rechnung in einer Variablen `Rechnung max = null;`."
   ],
   "solution": [
    {
     "t": "code",
     "code": "public Rechnung groessteOffene()\n{\n    Rechnung max = null;\n    for (Rechnung r : rechnungen)\n    {\n        if (!r.isBezahlt() && (max == null || r.getBetrag() > max.getBetrag()))\n        {\n            max = r;\n        }\n    }\n    return max;\n}"
    }
   ]
  },
  {
   "id": "A8",
   "nr": "8",
   "tier": "experte",
   "title": "for-each oder Zählschleife?",
   "min": 5,
   "afb": "III",
   "vh": [
    5
   ],
   "x": {
    "e": "Wann geht for-each nicht? Geben Sie ein Beispiel.",
    "s": "Nennen Sie eine Aufgabe, bei der for-each nicht reicht, und begründen Sie.",
    "f": "Beurteilen Sie Grenzen der for-each-Schleife."
   },
   "items": [
    {
     "id": "a",
     "type": "open",
     "lbl": null,
     "q": "Ihre Antwort:"
    }
   ],
   "hints": [
    "Braucht man manchmal den Index?"
   ],
   "solution": [
    {
     "t": "p",
     "x": "Wenn man den Index braucht, etwa „Position 3 von 5“ ausgeben oder ein Element über `remove(i)` entfernen, ist die Zählschleife mit `get(i)` nötig. Zum reinen Durchlaufen ist for-each einfacher und sicherer."
    }
   ]
  }
 ],
 "quiz": [
  {
   "type": "mc",
   "q": "Wie fügt man eine Rechnung hinzu?",
   "opts": [
    "rechnungen.add(r);",
    "rechnungen[r];",
    "rechnungen.length = r;",
    "add(rechnungen, r);"
   ],
   "a": [
    0
   ],
   "expl": "add hängt hinten an."
  },
  {
   "type": "mc",
   "q": "Wie viele Einträge hat die Liste?",
   "opts": [
    "rechnungen.size()",
    "rechnungen.length",
    "rechnungen.count",
    "size(rechnungen)"
   ],
   "a": [
    0
   ],
   "expl": "size()"
  },
  {
   "type": "mc",
   "q": "Was bedeutet `for (Rechnung r : rechnungen)`?",
   "opts": [
    "für jede Rechnung r in der Liste",
    "für die Rechnung mit Index r",
    "nur für die erste Rechnung",
    "für alle bezahlten Rechnungen"
   ],
   "a": [
    0
   ],
   "expl": "for-each."
  },
  {
   "type": "mc",
   "q": "Was fehlt, wenn `add` eine NullPointerException wirft?",
   "opts": [
    "Die Liste wurde nie mit new erzeugt.",
    "import fehlt.",
    "Die Rechnung ist bezahlt.",
    "for-each fehlt."
   ],
   "a": [
    0
   ],
   "expl": "Liste im Konstruktor erzeugen."
  }
 ],
 "reflexion": {
  "q": "Warum ist die ArrayList für das Rechnungsbuch besser als ein Array?",
  "a": "Jeden Tag kommen Rechnungen dazu; die Anzahl steht vorher nicht fest. Die ArrayList wächst mit, ein Array hätte eine feste Länge."
 },
 "eigen": true,
 "bild": {
  "id": "IMG-12.1-E15-01",
  "alt": "Ein Ordner, aus dem eine wachsende Kette von Kärtchen (Rechnungspositionen) hängt.",
  "prompt": "Flache Vektor-Illustration im freundlichen Lehrbuchstil, Pastellfarben (Gelb #FFF1A8, Hellblau #CFE3FF, Mintgrün #D3F2D9, Rosa #FFD6E2) mit Akzenten in Dunkelblau #2B3A8F, klare dunkle Konturen, leicht verspielt, heller Hintergrund (#FBFAF6). Ort: das helle Büro der wheresoft GmbH, eines kleinen Softwarehauses. Personen jugendlich bis jung erwachsen, divers, freundlich. Motiv: Ein Ordner, aus dem eine wachsende Kette von Kärtchen (Rechnungspositionen) hängt. Eine Hand hängt gerade ein weiteres Kärtchen an (dynamische Liste). Kein Text, keine Buchstaben, keine Ziffern, keine Logos im Bild.",
  "format": "16:9, mindestens 1600 × 900 Pixel"
 }
};
