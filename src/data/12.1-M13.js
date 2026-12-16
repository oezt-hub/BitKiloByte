/* 12.1-M13 (erzeugt mit tools/reihen/r4.js) */
window.CONTENT = window.CONTENT || {};
window.CONTENT["12.1-M13"] = {
 "situation": "Jede Rechnung soll ihren Kunden kennen.",
 "ziel": {
  "e": "Am Ende der Stunde kennt jede Rechnung ihren Kunden. Sie können die Firma des Kunden über die Rechnung abfragen.",
  "s": "Am Ende der Stunde können Sie eine Assoziation zwischen Rechnung und Kunde im Klassendiagramm darstellen, programmieren und über die Rechnung auf den Kunden zugreifen.",
  "f": "Am Ende der Stunde können Sie gerichtete Assoziationen mit Multiplizitäten modellieren, als Referenzattribut implementieren und Objektbeziehungen navigieren."
 },
 "ichkann": [
  "Ich kann eine [[Assoziation]] im Klassendiagramm lesen und zeichnen, auch mit 1 und *.",
  "Ich kann ein Attribut vom Typ einer anderen Klasse anlegen (`private Kunde kunde;`).",
  "Ich kann über eine Rechnung auf ihren Kunden zugreifen: `r.getKunde().getFirma()`."
 ],
 "begriffe": [
  "Assoziation",
  "Objekt",
  "Attribut",
  "Konstruktor"
 ],
 "einstieg": [
  {
   "id": "a",
   "type": "mc",
   "lbl": "a",
   "q": {
    "e": "Was macht ein Getter?",
    "s": "Was macht ein Getter?",
    "f": "Welche Aufgabe hat ein Getter?"
   },
   "opts": [
    "Er liefert den Wert eines Attributs.",
    "Er ändert ein Attribut.",
    "Er erzeugt ein Objekt."
   ],
   "a": [
    0
   ]
  },
  {
   "id": "b",
   "type": "open",
   "lbl": "b",
   "q": "In der Offene-Posten-Liste steht bei jeder Rechnung „Zweirad Kettenblatt, Dortmund“ immer wieder neu. Was passiert, wenn der Kunde umzieht?"
  }
 ],
 "einstiegLsg": [
  {
   "t": "ul",
   "items": [
    "a) Er liefert den Wert eines Attributs.",
    "b) Man muss den Ort in jeder Zeile ändern – vergisst man eine, ist die Liste widersprüchlich."
   ]
  }
 ],
 "info": [
  {
   "title": "Eine Rechnung kennt ihren Kunden",
   "blocks": [
    {
     "t": "p",
     "x": {
      "e": "Der Kunde wird nur **einmal** als Objekt angelegt. Jede Rechnung merkt sich, zu welchem Kunden sie gehört. Das nennt man **Assoziation**.",
      "s": "Statt Firma und Ort in jede Rechnung zu schreiben, legt man den Kunden **einmal** als Objekt an. Jede Rechnung merkt sich nur, **welcher** Kunde dazugehört. Diese Beziehung heißt **Assoziation**.",
      "f": "Statt redundanter Kundendaten referenziert jede Rechnung ein Kunde-Objekt (Assoziation). Änderungen am Kunden wirken so konsistent für alle Rechnungen."
     }
    },
    {
     "t": "code",
     "code": "private Kunde kunde;",
     "title": "neues Attribut in Rechnung"
    },
    {
     "t": "ul",
     "items": [
      {
       "e": "Der Datentyp ist eine **Klasse**: `Kunde`.",
       "s": "Der Datentyp des Attributs ist eine **eigene Klasse**: `Kunde`.",
       "f": "Der Attributtyp ist ein Referenztyp (Klasse `Kunde`)."
      },
      {
       "e": "Gespeichert wird ein Verweis auf das Kunde-Objekt, keine Kopie.",
       "s": "Gespeichert wird ein **Verweis** auf das Kunde-Objekt – keine Kopie. Mehrere Rechnungen können auf denselben Kunden zeigen.",
       "f": "Gespeichert wird eine Referenz; mehrere Rechnungen können dasselbe Objekt referenzieren."
      }
     ]
    },
    {
     "t": "uml",
     "classes": [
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
      },
      {
       "name": "Kunde",
       "attrs": [
        "- kundennr : int",
        "- firma : String",
        "- ort : String"
       ],
       "meths": [
        "+ Kunde(kundennr : int, firma : String, ort : String)",
        "+ getFirma() : String"
       ]
      }
     ],
     "rel": [
      {
       "a": 0,
       "b": 1,
       "type": "assoc",
       "dir": true,
       "la": "*",
       "lb": "1",
       "label": "gehört zu"
      }
     ],
     "cap": "Assoziation: Jede Rechnung kennt genau einen Kunden; ein Kunde kann viele Rechnungen haben."
    },
    {
     "t": "table",
     "head": [
      "**Zeichen**",
      "**Bedeutung**"
     ],
     "rows": [
      [
       "Linie mit Pfeil →",
       "Die Rechnung kennt den Kunden (nicht umgekehrt)."
      ],
      [
       "1 am Kunden",
       "Jede Rechnung gehört zu genau einem Kunden."
      ],
      [
       "* an der Rechnung",
       "Ein Kunde kann viele Rechnungen haben (0 bis beliebig viele)."
      ]
     ]
    }
   ]
  },
  {
   "title": "Der Kunde kommt über den Konstruktor",
   "blocks": [
    {
     "t": "code",
     "code": "public class Rechnung\n{\n    private int nummer;\n    private double betrag;\n    private boolean bezahlt;\n    private Kunde kunde;\n\n    public Rechnung(int nummer, double betrag, Kunde kunde)\n    {\n        this.nummer = nummer;\n        this.betrag = betrag;\n        this.kunde = kunde;\n        this.bezahlt = false;\n    }\n\n    …\n}",
     "title": "Rechnung.java (Auszug)"
    },
    {
     "t": "code",
     "code": "Kunde k2 = new Kunde(502, \"Zweirad Kettenblatt\", \"Dortmund\");\nRechnung r1 = new Rechnung(1032, 462.32, k2);\nRechnung r2 = new Rechnung(1034, 308.21, k2);",
     "title": "in main"
    },
    {
     "t": "p",
     "x": {
      "e": "Zuerst macht man den Kunden. Dann gibt man ihn den Rechnungen mit. r1 und r2 zeigen auf **denselben** Kunden.",
      "s": "Erst wird der Kunde erzeugt, dann wird er den Rechnungen im Konstruktor übergeben. r1 und r2 verweisen auf **dasselbe** Kunde-Objekt.",
      "f": "Das Kunde-Objekt wird als Argument übergeben; r1 und r2 referenzieren dieselbe Instanz."
     }
    }
   ]
  },
  {
   "title": "Über die Rechnung zum Kunden",
   "blocks": [
    {
     "t": "code",
     "code": "System.out.println(r1.getKunde().getFirma());\nSystem.out.println(r2.getKunde().getOrt());",
     "out": "Zweirad Kettenblatt\nDortmund"
    },
    {
     "t": "p",
     "x": {
      "e": "`r1.getKunde()` gibt den Kunden. Dann fragt `.getFirma()` den Kunden nach der Firma.",
      "s": "`r1.getKunde()` liefert das Kunde-Objekt, an dem dann `.getFirma()` aufgerufen wird. So „navigiert“ man von der Rechnung zum Kunden.",
      "f": "Navigation über die Assoziation durch verkettete Methodenaufrufe."
     }
    },
    {
     "t": "box",
     "kind": "tipp",
     "x": "In BlueJ: Erst einen Kunden erzeugen. Beim Erzeugen der Rechnung tragen Sie als dritten Wert den **Namen des Kunde-Objekts** ein (zum Beispiel `kunde1`) – oder Sie klicken das rote Kunde-Objekt an."
    },
    {
     "t": "box",
     "kind": "merke",
     "x": {
      "e": "Eine Assoziation ist ein Attribut vom Typ einer anderen Klasse. Im Diagramm ist sie eine Linie mit 1 und *.",
      "s": "Eine **Assoziation** ist eine Beziehung zwischen Klassen. Im Code ist sie ein Attribut vom Typ der anderen Klasse, im Klassendiagramm eine Linie mit Multiplizitäten (1, *).",
      "f": "Assoziationen werden als Referenzattribute implementiert und in der UML als Linie mit Navigierbarkeit und Multiplizitäten modelliert."
     }
    }
   ]
  },
  {
   "title": "Die Klasse Kunde",
   "blocks": [
    {
     "t": "code",
     "code": "public class Kunde\n{\n    private int kundennr;\n    private String firma;\n    private String ort;\n\n    public Kunde(int kundennr, String firma, String ort)\n    {\n        this.kundennr = kundennr;\n        this.firma = firma;\n        this.ort = ort;\n    }\n\n    public int getKundennr()\n    {\n        return kundennr;\n    }\n\n    public String getFirma()\n    {\n        return firma;\n    }\n\n    public String getOrt()\n    {\n        return ort;\n    }\n}",
     "title": "Kunde.java"
    }
   ]
  }
 ],
 "aufgaben": [
  {
   "id": "A1",
   "nr": "1",
   "tier": "basis",
   "title": "Das Klassendiagramm lesen",
   "min": 5,
   "afb": "I",
   "vh": [
    1
   ],
   "x": {
    "e": "Schauen Sie auf das Diagramm Rechnung – Kunde.",
    "s": "Lesen Sie das Klassendiagramm mit der Assoziation.",
    "f": "Interpretieren Sie die Assoziation."
   },
   "blocks": [
    {
     "t": "uml",
     "classes": [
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
      },
      {
       "name": "Kunde",
       "attrs": [
        "- kundennr : int",
        "- firma : String",
        "- ort : String"
       ],
       "meths": [
        "+ Kunde(kundennr : int, firma : String, ort : String)",
        "+ getFirma() : String"
       ]
      }
     ],
     "rel": [
      {
       "a": 0,
       "b": 1,
       "type": "assoc",
       "dir": true,
       "la": "*",
       "lb": "1",
       "label": "gehört zu"
      }
     ],
     "cap": "Assoziation: Jede Rechnung kennt genau einen Kunden; ein Kunde kann viele Rechnungen haben."
    }
   ],
   "items": [
    {
     "id": "a",
     "type": "mc",
     "lbl": "a",
     "q": "Wie viele Kunden hat eine Rechnung?",
     "opts": [
      "genau einen",
      "beliebig viele",
      "keinen"
     ],
     "a": [
      0
     ]
    },
    {
     "id": "b",
     "type": "mc",
     "lbl": "b",
     "q": "Wie viele Rechnungen kann ein Kunde haben?",
     "opts": [
      "beliebig viele",
      "genau eine",
      "höchstens zwei"
     ],
     "a": [
      0
     ]
    },
    {
     "id": "c",
     "type": "mc",
     "lbl": "c",
     "q": "Wer kennt wen?",
     "opts": [
      "Die Rechnung kennt den Kunden.",
      "Der Kunde kennt die Rechnung.",
      "Keiner kennt den anderen."
     ],
     "a": [
      0
     ]
    }
   ],
   "hints": [
    "Lesen Sie die Zahl am anderen Ende der Linie.",
    "Der Pfeil zeigt die Richtung."
   ],
   "solution": [
    {
     "t": "p",
     "x": "a) genau einen b) beliebig viele c) Die Rechnung kennt den Kunden."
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
     "code": "Kunde k1 = new Kunde(501, \"Bäckerei Sonnenschein\", \"Köln\");\nRechnung r = new Rechnung(1031, 238.0, k1);\nSystem.out.println(r.getKunde().getFirma());\nSystem.out.println(r.getKunde().getKundennr());\nr.anzeigen();"
    }
   ],
   "items": [
    {
     "id": "a",
     "type": "predict",
     "q": "Ausgabe:",
     "lines": [
      "Bäckerei Sonnenschein",
      "501",
      "1031 | Bäckerei Sonnenschein | 238.0 Euro | offen"
     ]
    }
   ],
   "hints": [
    "r.getKunde() liefert k1.",
    "Eine neue Rechnung ist offen."
   ],
   "solution": [
    {
     "t": "out",
     "x": "Bäckerei Sonnenschein\n501\n1031 | Bäckerei Sonnenschein | 238.0 Euro | offen"
    }
   ]
  },
  {
   "id": "A3",
   "nr": "3",
   "tier": "basis",
   "title": "Kunde und Rechnung in BlueJ",
   "min": 12,
   "afb": "I",
   "vh": [
    3
   ],
   "pc": true,
   "produkt": true,
   "x": {
    "e": "Legen Sie das Projekt `wheresoft-rechnungsbuch` an. Schreiben Sie die Klassen `Kunde` und `Rechnung` aus der Information. Machen Sie per Rechtsklick einen Kunden und eine Rechnung dazu.",
    "s": "Legen Sie das Projekt `wheresoft-rechnungsbuch` an und schreiben Sie die Klassen `Kunde` und `Rechnung` aus der Information. Erzeugen Sie per Rechtsklick einen Kunden und eine Rechnung für diesen Kunden und rufen Sie `anzeigen()` auf.",
    "f": "Implementieren Sie `Kunde` und `Rechnung` (mit Assoziation) im Projekt `wheresoft-rechnungsbuch` und testen Sie interaktiv."
   },
   "items": [
    {
     "id": "c",
     "type": "code",
     "q": "Ihre Klasse Rechnung:",
     "starter": "",
     "checks": [
      {
       "re": "private\\s+Kunde\\s+kunde\\s*;",
       "ok": "Attribut vom Typ Kunde",
       "bad": "private Kunde kunde;"
      },
      {
       "re": "public\\s+Rechnung\\s*\\(\\s*int\\s+\\w+\\s*,\\s*double\\s+\\w+\\s*,\\s*Kunde\\s+\\w+\\s*\\)",
       "ok": "Konstruktor mit Kunde",
       "bad": "public Rechnung(int nummer, double betrag, Kunde kunde)"
      },
      {
       "re": "public\\s+Kunde\\s+getKunde\\s*\\(\\s*\\)",
       "ok": "getKunde()",
       "bad": "public Kunde getKunde()"
      },
      {
       "re": "kunde\\.getFirma\\s*\\(\\s*\\)",
       "ok": "anzeigen() nutzt die Firma des Kunden",
       "bad": "kunde.getFirma() in anzeigen()"
      }
     ]
    },
    {
     "id": "d",
     "type": "check",
     "q": "In BlueJ erledigt:",
     "list": [
      "Kunde 501 Bäckerei Sonnenschein erzeugt",
      "Rechnung 1031 über 238.0 für diesen Kunden erzeugt",
      "anzeigen() zeigt die Firma"
     ]
    }
   ],
   "hints": [
    "Erst Kunde.java, dann Rechnung.java übersetzen.",
    "Beim Erzeugen der Rechnung als Kunde den Namen des Kunde-Objekts eintragen."
   ],
   "solution": [
    {
     "t": "code",
     "code": "public class Kunde\n{\n    private int kundennr;\n    private String firma;\n    private String ort;\n\n    public Kunde(int kundennr, String firma, String ort)\n    {\n        this.kundennr = kundennr;\n        this.firma = firma;\n        this.ort = ort;\n    }\n\n    public int getKundennr()\n    {\n        return kundennr;\n    }\n\n    public String getFirma()\n    {\n        return firma;\n    }\n\n    public String getOrt()\n    {\n        return ort;\n    }\n}",
     "title": "Kunde.java"
    },
    {
     "t": "code",
     "code": "public class Rechnung\n{\n    private int nummer;\n    private double betrag;\n    private boolean bezahlt;\n    private Kunde kunde;\n\n    public Rechnung(int nummer, double betrag, Kunde kunde)\n    {\n        this.nummer = nummer;\n        this.betrag = betrag;\n        this.kunde = kunde;\n        this.bezahlt = false;\n    }\n\n    public int getNummer()\n    {\n        return nummer;\n    }\n\n    public double getBetrag()\n    {\n        return betrag;\n    }\n\n    public boolean isBezahlt()\n    {\n        return bezahlt;\n    }\n\n    public Kunde getKunde()\n    {\n        return kunde;\n    }\n\n    public void bezahlen()\n    {\n        bezahlt = true;\n    }\n\n    public void anzeigen()\n    {\n        String status = \"offen\";\n        if (bezahlt)\n        {\n            status = \"bezahlt\";\n        }\n        System.out.println(nummer + \" | \" + kunde.getFirma() + \" | \" + betrag + \" Euro | \" + status);\n    }\n}",
     "title": "Rechnung.java"
    }
   ]
  },
  {
   "id": "A4",
   "nr": "4",
   "tier": "standard",
   "title": "Der Kunde zieht um",
   "min": 6,
   "afb": "II",
   "vh": [
    1,
    5
   ],
   "x": {
    "e": "Zweirad Kettenblatt zieht nach Bochum. Was ändert sich?",
    "s": "Zweirad Kettenblatt zieht nach Bochum. Untersuchen Sie, was das für die Rechnungen bedeutet.",
    "f": "Analysieren Sie die Auswirkung einer Kundenänderung auf alle zugehörigen Rechnungen."
   },
   "blocks": [
    {
     "t": "code",
     "code": "Kunde k2 = new Kunde(502, \"Zweirad Kettenblatt\", \"Dortmund\");\nRechnung r1 = new Rechnung(1032, 462.32, k2);\nRechnung r2 = new Rechnung(1034, 308.21, k2);\nk2.setOrt(\"Bochum\");   // angenommen, Kunde hat einen Setter\nSystem.out.println(r1.getKunde().getOrt());\nSystem.out.println(r2.getKunde().getOrt());"
    }
   ],
   "items": [
    {
     "id": "a",
     "type": "predict",
     "q": "Ausgabe:",
     "lines": [
      "Bochum",
      "Bochum"
     ]
    },
    {
     "id": "b",
     "type": "open",
     "lbl": null,
     "q": "Warum muss man den Ort nur einmal ändern?",
     "core": false
    }
   ],
   "hints": [
    "r1 und r2 verweisen auf dasselbe Objekt."
   ],
   "solution": [
    {
     "t": "out",
     "x": "Bochum\nBochum"
    },
    {
     "t": "p",
     "x": "Beide Rechnungen verweisen auf dasselbe Kunde-Objekt. Die Änderung wirkt sofort für alle – es gibt keine widersprüchlichen Kopien."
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
      "private String kunde;",
      "public Rechnung(int nummer, double betrag, Kunde kunde)",
      "{",
      "    this.kunde = kunde;",
      "}",
      "// in main:",
      "Rechnung r = new Rechnung(1031, 238.0, \"Bäckerei Sonnenschein\");",
      "System.out.println(r.getKunde.getFirma());",
      "System.out.println(r.getFirma());"
     ],
     "errors": {
      "1": "Datentyp muss Kunde sein",
      "7": "Kunde-Objekt übergeben, nicht Text",
      "8": "Klammern fehlen: r.getKunde().getFirma()",
      "9": "Rechnung hat kein getFirma – über getKunde()"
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
    "Welchen Typ hat der Parameter?",
    "Erst zum Kunden, dann zur Firma."
   ],
   "solution": [
    {
     "t": "ul",
     "items": [
      "Zeile 1: `private Kunde kunde;`",
      "Zeile 7: erst `Kunde k1 = new Kunde(…)`, dann `new Rechnung(1031, 238.0, k1)`",
      "Zeile 8: `r.getKunde().getFirma()`",
      "Zeile 9: `r.getKunde().getFirma()`"
     ]
    }
   ]
  },
  {
   "id": "A6",
   "nr": "6",
   "tier": "standard",
   "title": "Ein Testprogramm mit zwei Kunden",
   "min": 10,
   "afb": "II",
   "vh": [
    3
   ],
   "pc": true,
   "produkt": true,
   "x": {
    "e": "Schreiben Sie `BuchTest`. Machen Sie die Kunden 501 und 502 und die Rechnungen 1031, 1032 und 1034 (siehe Liste). Zeigen Sie alle Rechnungen an.",
    "s": "Schreiben Sie die Klasse `BuchTest`: Sie erzeugt die Kunden 501 und 502 und die Rechnungen 1031, 1032 und 1034 aus der Offene-Posten-Liste und zeigt alle drei an.",
    "f": "Implementieren Sie eine Testklasse mit zwei Kunden und drei Rechnungen gemäß der Offene-Posten-Liste."
   },
   "items": [
    {
     "id": "c",
     "type": "code",
     "q": "Ihre Klasse BuchTest:",
     "starter": "",
     "checks": [
      {
       "re": "new\\s+Kunde\\s*\\([\\s\\S]*new\\s+Kunde\\s*\\(",
       "ok": "zwei Kunden",
       "bad": "Erzeugen Sie zwei Kunden."
      },
      {
       "re": "(new\\s+Rechnung\\s*\\([\\s\\S]*){3}",
       "ok": "drei Rechnungen",
       "bad": "Erzeugen Sie drei Rechnungen."
      },
      {
       "re": "\\.anzeigen\\s*\\(\\s*\\)",
       "ok": "anzeigen() aufgerufen",
       "bad": "r1.anzeigen();"
      }
     ],
     "out": "1031 | Bäckerei Sonnenschein | 238.0 Euro | offen\n1032 | Zweirad Kettenblatt | 462.32 Euro | offen\n1034 | Zweirad Kettenblatt | 308.21 Euro | offen"
    }
   ],
   "hints": [
    "1032 und 1034 bekommen beide k2."
   ],
   "solution": [
    {
     "t": "code",
     "code": "Kunde k1 = new Kunde(501, \"Bäckerei Sonnenschein\", \"Köln\");\nKunde k2 = new Kunde(502, \"Zweirad Kettenblatt\", \"Dortmund\");\nRechnung r1 = new Rechnung(1031, 238.0, k1);\nRechnung r2 = new Rechnung(1032, 462.32, k2);\nRechnung r3 = new Rechnung(1034, 308.21, k2);\nr1.anzeigen();\nr2.anzeigen();\nr3.anzeigen();",
     "title": "in main von BuchTest"
    }
   ]
  },
  {
   "id": "A7",
   "nr": "7",
   "tier": "experte",
   "title": "Modellieren: Ansprechpartner",
   "min": 7,
   "afb": "III",
   "vh": [
    2,
    3
   ],
   "x": {
    "e": "Jeder Kunde hat einen Ansprechpartner (Name, Telefon). Zeichnen Sie das Klassendiagramm mit Assoziation und Multiplizitäten.",
    "s": "Jeder Kunde hat genau einen Ansprechpartner (Name, Telefon); ein Ansprechpartner betreut genau einen Kunden. Erweitern Sie das Klassendiagramm um die Klasse und die Assoziation.",
    "f": "Modellieren Sie die 1:1-Assoziation Kunde – Ansprechpartner einschließlich Navigierbarkeit."
   },
   "items": [
    {
     "id": "a",
     "type": "open",
     "lbl": null,
     "q": "Ihr Klassendiagramm (Beschreibung oder Skizze):"
    }
   ],
   "hints": [
    "Welche Klasse soll die andere kennen? Die Buchhaltung fragt: „Wen rufe ich bei Kunde 502 an?“"
   ],
   "solution": [
    {
     "t": "uml",
     "classes": [
      {
       "name": "Kunde",
       "attrs": [
        "- kundennr : int",
        "- firma : String",
        "- ansprechpartner : Ansprechpartner"
       ],
       "meths": []
      },
      {
       "name": "Ansprechpartner",
       "attrs": [
        "- name : String",
        "- telefon : String"
       ],
       "meths": []
      }
     ],
     "rel": [
      {
       "a": 0,
       "b": 1,
       "type": "assoc",
       "dir": true,
       "la": "1",
       "lb": "1",
       "label": "hat"
      }
     ]
    }
   ]
  },
  {
   "id": "A8",
   "nr": "8",
   "tier": "experte",
   "title": "Warum nicht einfach Text?",
   "min": 5,
   "afb": "III",
   "vh": [
    5
   ],
   "x": {
    "e": "Eine Kollegin sagt: „Speichern wir die Firma doch als String in der Rechnung.“ Was antworten Sie?",
    "s": "Eine Kollegin schlägt vor: „Wir speichern in der Rechnung einfach firma und ort als String.“ Beurteilen Sie den Vorschlag.",
    "f": "Beurteilen Sie den Vorschlag, Kundendaten redundant als Strings in jeder Rechnung zu speichern."
   },
   "items": [
    {
     "id": "a",
     "type": "open",
     "lbl": null,
     "q": "Ihre Bewertung:"
    }
   ],
   "hints": [
    "Denken Sie an den Umzug aus Aufgabe 4."
   ],
   "solution": [
    {
     "t": "p",
     "x": "Dann stünden Firma und Ort in jeder Rechnung doppelt (Redundanz). Bei einem Umzug müsste man jede Rechnung ändern; vergisst man eine, ist die Liste widersprüchlich (Inkonsistenz). Mit der Assoziation gibt es die Daten nur einmal."
    }
   ]
  }
 ],
 "quiz": [
  {
   "type": "mc",
   "q": "Wie programmiert man „Eine Rechnung kennt ihren Kunden“?",
   "opts": [
    "private Kunde kunde;",
    "private String kunde;",
    "public class Kunde extends Rechnung",
    "Kunde.rechnung = true;"
   ],
   "a": [
    0
   ],
   "expl": "Attribut vom Typ der anderen Klasse."
  },
  {
   "type": "mc",
   "q": "Was bedeutet * am Ende einer Assoziation?",
   "opts": [
    "beliebig viele",
    "genau einer",
    "keiner",
    "private"
   ],
   "a": [
    0
   ],
   "expl": "Multiplizität."
  },
  {
   "type": "mc",
   "q": "Wie kommt man von Rechnung r zur Firma?",
   "opts": [
    "r.getKunde().getFirma()",
    "r.getFirma()",
    "r.kunde.firma",
    "Kunde.getFirma(r)"
   ],
   "a": [
    0
   ],
   "expl": "Erst zum Kunden, dann zur Firma."
  },
  {
   "type": "mc",
   "q": "Zwei Rechnungen haben denselben Kunden. Wie oft gibt es das Kunde-Objekt?",
   "opts": [
    "einmal",
    "zweimal",
    "gar nicht",
    "dreimal"
   ],
   "a": [
    0
   ],
   "expl": "Beide verweisen auf dasselbe Objekt."
  }
 ],
 "reflexion": {
  "q": "Wie verhindert die Assoziation den Fehler „falsche Adresse in der Mahnung“?",
  "a": "Die Kundendaten gibt es nur einmal. Ändert man sie dort, gilt die Änderung für alle Rechnungen."
 },
 "eigen": true,
 "bild": {
  "id": "IMG-12.1-M13-01",
  "alt": "Zwei große Karten mit Gesichtern: eine Rechnung und ein Kunde mit Haus-Symbol.",
  "prompt": "Flache Vektor-Illustration im freundlichen Lehrbuchstil, Pastellfarben (Gelb #FFF1A8, Hellblau #CFE3FF, Mintgrün #D3F2D9, Rosa #FFD6E2) mit Akzenten in Dunkelblau #2B3A8F, klare dunkle Konturen, leicht verspielt, heller Hintergrund (#FBFAF6). Ort: das helle Büro der wheresoft GmbH, eines kleinen Softwarehauses. Personen jugendlich bis jung erwachsen, divers, freundlich. Motiv: Zwei große Karten mit Gesichtern: eine Rechnung und ein Kunde mit Haus-Symbol. Die Rechnung hält die Kundenkarte an einem Band und schickt ihr einen kleinen Briefumschlag (Botschaft). Kein Text, keine Buchstaben, keine Ziffern, keine Logos im Bild.",
  "format": "16:9, mindestens 1600 × 900 Pixel"
 }
};
