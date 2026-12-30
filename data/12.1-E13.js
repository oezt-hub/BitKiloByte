/* 12.1-E13 (erzeugt mit tools/reihen/r4.js) */
window.CONTENT = window.CONTENT || {};
window.CONTENT["12.1-E13"] = {
 "situation": "Herr Lindner will wissen: Wer liefert diesen Artikel?",
 "ziel": {
  "e": "Am Ende der Lerneinheit kennt jeder Artikel seinen Lieferanten. Sie können über den Artikel die Firma des Lieferanten abfragen.",
  "s": "Am Ende der Lerneinheit können Sie eine Assoziation zwischen Artikel und Lieferant im Klassendiagramm darstellen, programmieren und über den Artikel auf seinen Lieferanten zugreifen."
 },
 "ichkann": [
  "Ich kann eine [[Assoziation]] im Klassendiagramm lesen und zeichnen, auch mit 1 und *.",
  "Ich kann ein Attribut vom Typ einer anderen Klasse anlegen (`private Lieferant lieferant;`).",
  "Ich kann über einen Artikel auf seinen Lieferanten zugreifen: `a.getLieferant().getFirma()`."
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
   "q": "Was macht ein Getter wie `getFirma()`?",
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
   "q": {
    "e": "In Herrn Lindners Liste steht bei vier Artikeln „Scantec GmbH, Bielefeld“. Scantec zieht nach Gütersloh. Was muss er ändern?",
    "s": "In Herrn Lindners Bestandsliste steht bei vier Artikeln „Scantec GmbH, Bielefeld“. Scantec zieht nach Gütersloh um. Was muss Herr Lindner ändern – und was kann dabei schiefgehen?",
    "f": "In Herrn Lindners Bestandsliste steht bei vier Artikeln „Scantec GmbH, Bielefeld“. Scantec zieht nach Gütersloh um. Was muss Herr Lindner ändern – und was kann dabei schiefgehen?"
   }
  }
 ],
 "einstiegLsg": [
  {
   "t": "ul",
   "items": [
    "a) Er liefert den Wert eines Attributs.",
    "b) Er muss den Ort in allen vier Zeilen ändern. Vergisst er eine, steht Scantec mit zwei verschiedenen Orten in der Liste."
   ]
  }
 ],
 "info": [
  {
   "title": "Ein Artikel kennt seinen Lieferanten",
   "blocks": [
    {
     "t": "p",
     "x": {
      "e": "Der Lieferant wird nur **einmal** als Objekt angelegt. Jeder Artikel merkt sich, von welchem Lieferanten er kommt. Das nennt man **Assoziation**.",
      "s": "Statt Firma und Ort des Lieferanten in jeden Artikel zu schreiben, legt man den Lieferanten **einmal** als Objekt an. Jeder Artikel merkt sich nur, **welcher** Lieferant ihn liefert. Diese Beziehung zwischen zwei Klassen heißt **Assoziation**.",
      "f": "Statt Firma und Ort des Lieferanten in jeden Artikel zu schreiben, legt man den Lieferanten **einmal** als Objekt an. Jeder Artikel merkt sich nur, **welcher** Lieferant ihn liefert. Diese Beziehung zwischen zwei Klassen heißt **Assoziation**."
     }
    },
    {
     "t": "code",
     "code": "private Lieferant lieferant;",
     "title": "neues Attribut in Artikel"
    },
    {
     "t": "ul",
     "items": [
      {
       "e": "Der Datentyp ist eine **Klasse**: `Lieferant`.",
       "s": "Der Datentyp des Attributs ist eine **eigene Klasse**: `Lieferant`.",
       "f": "Der Datentyp des Attributs ist eine **eigene Klasse**: `Lieferant`."
      },
      {
       "e": "Gespeichert wird ein Verweis auf das Lieferant-Objekt, keine Kopie.",
       "s": "Gespeichert wird ein **Verweis** (eine Referenz) auf das Lieferant-Objekt, keine Kopie seiner Daten.",
       "f": "Gespeichert wird ein **Verweis** (eine Referenz) auf das Lieferant-Objekt, keine Kopie seiner Daten."
      }
     ]
    },
    {
     "t": "uml",
     "classes": [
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
       "la": "*",
       "lb": "1",
       "label": "kommt von"
      }
     ],
     "cap": "Assoziation: Jeder Artikel kennt genau einen Lieferanten; ein Lieferant kann viele Artikel liefern."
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
       "Der Artikel kennt seinen Lieferanten (nicht umgekehrt)."
      ],
      [
       "1 am Lieferanten",
       "Jeder Artikel hat genau einen Lieferanten."
      ],
      [
       "* am Artikel",
       "Ein Lieferant kann viele Artikel liefern (0 bis beliebig viele)."
      ]
     ]
    }
   ]
  },
  {
   "title": "Der Lieferant kommt über den Konstruktor",
   "blocks": [
    {
     "t": "code",
     "code": "public class Artikel\n{\n    private int artikelnr;\n    private String bezeichnung;\n    private int bestand;\n    private Lieferant lieferant;\n\n    public Artikel(int artikelnr, String bezeichnung, int bestand, Lieferant lieferant)\n    {\n        this.artikelnr = artikelnr;\n        this.bezeichnung = bezeichnung;\n        this.bestand = bestand;\n        this.lieferant = lieferant;\n    }\n    …\n}",
     "title": "Artikel.java (Auszug)"
    },
    {
     "t": "code",
     "code": "Lieferant l2 = new Lieferant(72, \"Printwerk AG\", \"Essen\");\nArtikel a2 = new Artikel(2002, \"Etikettendrucker\", 3, l2);\nArtikel a3 = new Artikel(2003, \"Thermorollen\", 40, l2);",
     "title": "in main"
    },
    {
     "t": "p",
     "x": {
      "e": "Zuerst macht man den Lieferanten. Dann gibt man ihn den Artikeln mit. a2 und a3 zeigen auf **denselben** Lieferanten.",
      "s": "Erst wird der Lieferant erzeugt, dann wird er den Artikeln im Konstruktor übergeben. a2 und a3 verweisen auf **dasselbe** Lieferant-Objekt.",
      "f": "Erst wird der Lieferant erzeugt, dann wird er den Artikeln im Konstruktor übergeben. a2 und a3 verweisen auf **dasselbe** Lieferant-Objekt."
     }
    }
   ]
  },
  {
   "title": "Über den Artikel zum Lieferanten",
   "blocks": [
    {
     "t": "code",
     "code": "System.out.println(a2.getLieferant().getFirma());\nSystem.out.println(a3.getLieferant().getOrt());",
     "out": "Printwerk AG\nEssen"
    },
    {
     "t": "p",
     "x": {
      "e": "`a2.getLieferant()` gibt den Lieferanten. Dann fragt `.getFirma()` den Lieferanten nach der Firma.",
      "s": "`a2.getLieferant()` liefert das Lieferant-Objekt, an dem dann `.getFirma()` aufgerufen wird. So „navigiert“ man vom Artikel zum Lieferanten.",
      "f": "`a2.getLieferant()` liefert das Lieferant-Objekt, an dem dann `.getFirma()` aufgerufen wird. So „navigiert“ man vom Artikel zum Lieferanten."
     }
    },
    {
     "t": "p",
     "x": {
      "e": "Auch `anzeigen()` fragt den Lieferanten nach seiner Firma:",
      "s": "Auch die Methode `anzeigen()` im Artikel fragt den Lieferanten nach seiner Firma:",
      "f": "Auch die Methode `anzeigen()` im Artikel fragt den Lieferanten nach seiner Firma:"
     }
    },
    {
     "t": "code",
     "code": "public void anzeigen()\n    {\n        System.out.println(artikelnr + \" | \" + bezeichnung + \" | \" + bestand + \" Stück | \" + lieferant.getFirma());\n    }",
     "title": "in Artikel"
    },
    {
     "t": "box",
     "kind": "tipp",
     "x": "Erst den Lieferanten erzeugen, dann den Artikel: Beim Artikel steht als vierter Wert der **Name des Lieferant-Objekts** (zum Beispiel `l1`), nicht der Firmenname in Anführungszeichen."
    },
    {
     "t": "box",
     "kind": "merke",
     "x": {
      "e": "Eine Assoziation ist ein Attribut vom Typ einer anderen Klasse. Im Diagramm ist sie eine Linie mit 1 und *.",
      "s": "Eine **Assoziation** ist eine Beziehung zwischen Klassen. Im Code ist sie ein Attribut vom Typ der anderen Klasse, im Klassendiagramm eine Linie mit **Multiplizitäten** (1, *).",
      "f": "Eine **Assoziation** ist eine Beziehung zwischen Klassen. Im Code ist sie ein Attribut vom Typ der anderen Klasse, im Klassendiagramm eine Linie mit **Multiplizitäten** (1, *)."
     }
    },
    {
     "t": "anim",
     "kind": "bild",
     "title": "Zwei Artikel, ein Lieferant",
     "szene": "<div><p class=\"ba-t w\">In main</p><div class=\"ba-b\"><div class=\"ba-z\" data-z=\"m1\">Lieferant l2 = new Lieferant(72, \"Printwerk AG\", \"Essen\");</div><div class=\"ba-z\" data-z=\"m2\">Artikel a2 = new Artikel(2002, \"Etikettendrucker\", 3, l2);</div><div class=\"ba-z\" data-z=\"m3\">Artikel a3 = new Artikel(2003, \"Thermorollen\", 40, l2);</div><div class=\"ba-z\" data-z=\"m4\">String firma = a2.getLieferant().getFirma();  <span class=\"k g\" data-k=\"e1\" data-h>\"Printwerk AG\"</span></div><div class=\"ba-z\" data-z=\"m5\">l2.setOrt(\"Köln\");</div><div class=\"ba-z\" data-z=\"m6\">String ort = a3.getLieferant().getOrt();  <span class=\"k g\" data-k=\"e2\" data-h>\"Köln\"</span></div></div></div>\n<div class=\"ba-2\" style=\"column-gap:90px;align-items:center\"><div class=\"ba-sp2\"><div class=\"ba-o\" data-k=\"a2\" data-h><p class=\"ba-t\">Objekt a2 : Artikel</p><p>artikelnr = 2002</p><p>bezeichnung = \"Etikettendrucker\"</p><p>lieferant = <span class=\"k\" data-k=\"v2\">●</span></p></div><div class=\"ba-o\" data-k=\"a3\" data-h><p class=\"ba-t\">Objekt a3 : Artikel</p><p>artikelnr = 2003</p><p>bezeichnung = \"Thermorollen\"</p><p>lieferant = <span class=\"k\" data-k=\"v3\">●</span></p></div></div>\n<div><div class=\"ba-o\" data-k=\"l2\" data-h><p class=\"ba-t\">Objekt l2 : Lieferant</p><p>nummer = 72</p><p>firma = <span class=\"k\" data-k=\"lf\">\"Printwerk AG\"</span></p><p>ort = <span class=\"k\" data-k=\"lo\">\"Essen\"</span></p></div></div></div>",
     "steps": [
      {
       "x": "main legt zuerst einen Lieferanten an und danach zwei Artikel. Achten Sie darauf, was im Attribut `lieferant` steht."
      },
      {
       "x": "Das Lieferant-Objekt entsteht. In main heißt es `l2`.",
       "z": [
        "m1"
       ],
       "f": {
        "l2": "g"
       },
       "an": [
        "l2"
       ]
      },
      {
       "x": "Der Artikel a2 bekommt `l2` übergeben. Er speichert keine Kopie, sondern einen **Verweis**: Der Pfeil zeigt auf das Lieferant-Objekt.",
       "z": [
        "m2"
       ],
       "f": {
        "a2": "g",
        "v2": "w"
       },
       "an": [
        "l2",
        "a2"
       ],
       "pf": [
        "p2"
       ]
      },
      {
       "x": "Auch a3 bekommt `l2`. Beide Pfeile zeigen auf dasselbe Objekt. Es gibt weiterhin nur **einen** Lieferanten.",
       "z": [
        "m3"
       ],
       "f": {
        "a3": "g",
        "v2": "w",
        "v3": "w"
       },
       "an": [
        "l2",
        "a2",
        "a3"
       ],
       "pf": [
        "p2",
        "p3"
       ]
      },
      {
       "x": "`a2.getLieferant()` folgt dem Pfeil zum Lieferanten. Dort liefert `getFirma()` den Namen der Firma.",
       "z": [
        "m4"
       ],
       "f": {
        "v2": "w",
        "lf": "g"
       },
       "an": [
        "l2",
        "a2",
        "a3",
        "e1"
       ],
       "pf": [
        "p2",
        "p3"
       ],
       "flug": [
        [
         "\"Printwerk AG\"",
         "lf",
         "e1",
         "g"
        ]
       ]
      },
      {
       "x": "Die Firma zieht um. Der Ort wird an einer einzigen Stelle geändert: im Lieferant-Objekt.",
       "z": [
        "m5"
       ],
       "f": {
        "l2": "g",
        "lo": "g"
       },
       "t": {
        "lo": "\"Köln\""
       },
       "an": [
        "l2",
        "a2",
        "a3",
        "e1"
       ],
       "pf": [
        "p2",
        "p3"
       ]
      },
      {
       "x": "Auch a3 kennt sofort den neuen Ort, denn sein Pfeil zeigt auf dasselbe Objekt. Am Artikel selbst hat sich nichts geändert.",
       "z": [
        "m6"
       ],
       "f": {
        "v3": "w",
        "lo": "g"
       },
       "t": {
        "lo": "\"Köln\""
       },
       "an": [
        "l2",
        "a2",
        "a3",
        "e1",
        "e2"
       ],
       "pf": [
        "p2",
        "p3"
       ],
       "flug": [
        [
         "\"Köln\"",
         "lo",
         "e2",
         "g"
        ]
       ]
      }
     ],
     "pfeile": {
      "p2": [
       "v2",
       "l2",
       "w"
      ],
      "p3": [
       "v3",
       "l2",
       "w"
      ]
     },
     "quiz": {
      "6": {
       "q": "Der Lieferant ist umgezogen. Was liefert <code>a3.getLieferant().getOrt()</code>?",
       "opts": [
        "Essen",
        "null",
        "Köln"
       ],
       "ok": 2,
       "why": "a3 zeigt auf dasselbe Lieferant-Objekt, also auf den neuen Ort."
      }
     }
    }
   ]
  },
  {
   "title": "Die Klassen Lieferant und Artikel",
   "blocks": [
    {
     "t": "code",
     "code": "public class Lieferant\n{\n    private int nummer;\n    private String firma;\n    private String ort;\n\n    public Lieferant(int nummer, String firma, String ort)\n    {\n        this.nummer = nummer;\n        this.firma = firma;\n        this.ort = ort;\n    }\n\n    public int getNummer()\n    {\n        return nummer;\n    }\n\n    public String getFirma()\n    {\n        return firma;\n    }\n\n    public String getOrt()\n    {\n        return ort;\n    }\n\n    public void setOrt(String ort)\n    {\n        this.ort = ort;\n    }\n}",
     "title": "Lieferant.java"
    },
    {
     "t": "code",
     "code": "public class Artikel\n{\n    private int artikelnr;\n    private String bezeichnung;\n    private int bestand;\n    private Lieferant lieferant;\n\n    public Artikel(int artikelnr, String bezeichnung, int bestand, Lieferant lieferant)\n    {\n        this.artikelnr = artikelnr;\n        this.bezeichnung = bezeichnung;\n        this.bestand = bestand;\n        this.lieferant = lieferant;\n    }\n\n    public int getArtikelnr()\n    {\n        return artikelnr;\n    }\n\n    public String getBezeichnung()\n    {\n        return bezeichnung;\n    }\n\n    public int getBestand()\n    {\n        return bestand;\n    }\n\n    public Lieferant getLieferant()\n    {\n        return lieferant;\n    }\n\n    public boolean istKnapp()\n    {\n        return bestand < 5;\n    }\n\n    public void auslagern(int menge)\n    {\n        bestand = bestand - menge;\n    }\n\n    public void anzeigen()\n    {\n        System.out.println(artikelnr + \" | \" + bezeichnung + \" | \" + bestand + \" Stück | \" + lieferant.getFirma());\n    }\n}",
     "title": "Artikel.java"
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
   "min": 4,
   "afb": "I",
   "vh": [
    1
   ],
   "x": {
    "e": "Schauen Sie auf das Diagramm. Ziehen Sie jede Bedeutung zum passenden Zeichen.",
    "s": "Lesen Sie das Klassendiagramm Artikel – Lieferant. Ordnen Sie jedem Zeichen seine Bedeutung zu.",
    "f": "Lesen Sie das Klassendiagramm Artikel – Lieferant. Ordnen Sie jedem Zeichen seine Bedeutung zu."
   },
   "blocks": [
    {
     "t": "uml",
     "classes": [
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
       "la": "*",
       "lb": "1",
       "label": "kommt von"
      }
     ],
     "cap": "Assoziation: Jeder Artikel kennt genau einen Lieferanten; ein Lieferant kann viele Artikel liefern."
    }
   ],
   "items": [
    {
     "id": "a",
     "type": "dd",
     "lbl": null,
     "q": null,
     "lay": "pairs",
     "zones": [
      {
       "id": "z0",
       "label": "die 1 am Lieferanten",
       "want": [
        "Jeder Artikel hat genau einen Lieferanten."
       ],
       "one": true
      },
      {
       "id": "z1",
       "label": "der * am Artikel",
       "want": [
        "Ein Lieferant kann viele Artikel liefern."
       ],
       "one": true
      },
      {
       "id": "z2",
       "label": "der Pfeil vom Artikel zum Lieferanten",
       "want": [
        "Der Artikel kennt seinen Lieferanten."
       ],
       "one": true
      },
      {
       "id": "z3",
       "label": "`- lieferant : Lieferant`",
       "want": [
        "das Attribut, mit dem die Assoziation programmiert wird"
       ],
       "one": true
      }
     ],
     "cards": [
      {
       "id": "c0",
       "x": "Jeder Artikel hat genau einen Lieferanten.",
       "code": false,
       "why": "Die Zahl steht am anderen Ende der Linie: Sie sagt, wie viele Lieferanten ein Artikel hat."
      },
      {
       "id": "c1",
       "x": "Ein Lieferant kann viele Artikel liefern.",
       "code": false,
       "why": "* heißt „beliebig viele“. Es steht beim Artikel, also: viele Artikel je Lieferant."
      },
      {
       "id": "c2",
       "x": "Der Artikel kennt seinen Lieferanten.",
       "code": false,
       "why": "Der Pfeil zeigt, wer wen kennt."
      },
      {
       "id": "c3",
       "x": "das Attribut, mit dem die Assoziation programmiert wird",
       "code": false,
       "why": "Ein Attribut vom Typ einer anderen Klasse setzt die Assoziation im Code um."
      },
      {
       "id": "d0",
       "x": "Der Lieferant kennt alle seine Artikel.",
       "code": false,
       "why": "Der Pfeil zeigt vom Artikel zum Lieferanten. Nur der Artikel kennt den Lieferanten, nicht umgekehrt."
      }
     ]
    }
   ],
   "tips": [
    "Lesen Sie die Zahl immer am **anderen** Ende der Linie: „Ein Artikel hat … Lieferanten.“",
    "Die 1 am Lieferanten heißt: genau ein Lieferant je Artikel. Der * am Artikel heißt: viele Artikel je Lieferant. Was bedeutet dann der Pfeil?",
    "Der Pfeil zeigt die Richtung „kennt“. Übrig bleibt das Attribut `lieferant` – es ist die Assoziation im Code."
   ],
   "solution": [
    {
     "t": "ul",
     "items": [
      "1 am Lieferanten: Jeder Artikel hat genau einen Lieferanten.",
      "* am Artikel: Ein Lieferant kann viele Artikel liefern.",
      "Pfeil: Der Artikel kennt seinen Lieferanten.",
      "`- lieferant : Lieferant`: das Attribut, mit dem die Assoziation programmiert wird."
     ]
    }
   ]
  },
  {
   "id": "A2",
   "nr": "2",
   "tier": "basis",
   "title": "Attribut und Konstruktor ergänzen",
   "min": 5,
   "afb": "I",
   "vh": [
    3
   ],
   "x": {
    "e": "Ziehen Sie die passenden Bausteine in die Lücken. Zwei Bausteine passen nicht.",
    "s": "Ergänzen Sie Attribut und Konstruktor der Klasse Artikel. Zwei Bausteine sind Ablenker.",
    "f": "Ergänzen Sie Attribut und Konstruktor der Klasse Artikel. Zwei Bausteine sind Ablenker."
   },
   "items": [
    {
     "id": "a",
     "type": "dd",
     "lbl": null,
     "q": null,
     "lay": "gaps",
     "zones": [
      {
       "id": "g0",
       "want": [
        "Lieferant"
       ],
       "one": true
      },
      {
       "id": "g1",
       "want": [
        "Lieferant"
       ],
       "one": true
      },
      {
       "id": "g2",
       "want": [
        "this.lieferant"
       ],
       "one": true
      }
     ],
     "cards": [
      {
       "id": "c0",
       "x": "Lieferant"
      },
      {
       "id": "c1",
       "x": "Lieferant"
      },
      {
       "id": "c2",
       "x": "this.lieferant"
      },
      {
       "id": "d0",
       "x": "String",
       "why": "Ein Text wäre eine Kopie des Namens. Der Artikel soll auf das ganze Lieferant-Objekt verweisen."
      },
      {
       "id": "d1",
       "x": "lieferant.getFirma()",
       "why": "Links vom = steht das Attribut, in das gespeichert wird: `this.lieferant`."
      }
     ],
     "code": "public class Artikel\n{\n    private int artikelnr;\n    private String bezeichnung;\n    private int bestand;\n    private ⟦g0⟧ lieferant;\n\n    public Artikel(int artikelnr, String bezeichnung, int bestand, ⟦g1⟧ lieferant)\n    {\n        this.artikelnr = artikelnr;\n        this.bezeichnung = bezeichnung;\n        this.bestand = bestand;\n        ⟦g2⟧ = lieferant;\n    }\n}"
    }
   ],
   "tips": [
    "Der Datentyp des neuen Attributs ist eine Klasse. Welche?",
    [
     {
      "t": "p",
      "x": "Das Gerüst:"
     },
     {
      "t": "code",
      "code": "private ___ lieferant;\n…\npublic Artikel(…, ___ lieferant)\n{\n    …\n    ___ = lieferant;\n}"
     }
    ],
    [
     {
      "t": "p",
      "x": "Typ von Attribut und Parameter ist `Lieferant`. Was steht links vom = ?"
     },
     {
      "t": "code",
      "code": "___ = lieferant;   // das Attribut des Objekts"
     }
    ]
   ],
   "solution": [
    {
     "t": "code",
     "code": "public class Artikel\n{\n    private int artikelnr;\n    private String bezeichnung;\n    private int bestand;\n    private Lieferant lieferant;\n\n    public Artikel(int artikelnr, String bezeichnung, int bestand, Lieferant lieferant)\n    {\n        this.artikelnr = artikelnr;\n        this.bezeichnung = bezeichnung;\n        this.bestand = bestand;\n        this.lieferant = lieferant;\n    }\n}"
    }
   ]
  },
  {
   "id": "A3",
   "nr": "3",
   "tier": "basis",
   "title": "Die Klasse Artikel schreiben",
   "min": 12,
   "afb": "I",
   "vh": [
    3
   ],
   "pc": true,
   "produkt": true,
   "kurz45": {
    "min": 7,
    "starter": "public class Artikel\n{\n    private int artikelnr;\n    private String bezeichnung;\n    private int bestand;\n    // Ergänzen: Attribut für den Lieferanten\n\n    // Ergänzen: vierter Parameter für den Lieferanten\n    public Artikel(int artikelnr, String bezeichnung, int bestand)\n    {\n        this.artikelnr = artikelnr;\n        this.bezeichnung = bezeichnung;\n        this.bestand = bestand;\n        // Ergänzen: den Lieferanten speichern\n    }\n\n    public int getArtikelnr()\n    {\n        return artikelnr;\n    }\n\n    public String getBezeichnung()\n    {\n        return bezeichnung;\n    }\n\n    public int getBestand()\n    {\n        return bestand;\n    }\n\n    public boolean istKnapp()\n    {\n        return bestand < 5;\n    }\n\n    public void auslagern(int menge)\n    {\n        bestand = bestand - menge;\n    }\n\n    public void anzeigen()\n    {\n        // Ergänzen: am Ende die Firma des Lieferanten anhängen\n        System.out.println(artikelnr + \" | \" + bezeichnung + \" | \" + bestand + \" Stück\");\n    }\n}"
   },
   "x": {
    "e": "Die Klasse `Lieferant` ist fertig. Sie steht als Reiter im Code-Fenster. Schreiben Sie selbst die Klasse `Artikel`. Klicken Sie dann auf **🔍 Code prüfen**. ByteBach erzeugt einen Lieferanten und einen Artikel und ruft `anzeigen()` auf.",
    "s": "Die fertige Klasse `Lieferant` aus der Information steht als Reiter im Code-Fenster. Schreiben Sie selbst die Klasse `Artikel`. **🔍 Code prüfen** erzeugt den Lieferanten 71 Scantec GmbH, Bielefeld, und den Artikel 2001 Barcode-Scanner mit 8 Stück und ruft `anzeigen()` am Artikel auf.",
    "f": "Die fertige Klasse `Lieferant` aus der Information steht als Reiter im Code-Fenster. Schreiben Sie selbst die Klasse `Artikel`. **🔍 Code prüfen** erzeugt den Lieferanten 71 Scantec GmbH, Bielefeld, und den Artikel 2001 Barcode-Scanner mit 8 Stück und ruft `anzeigen()` am Artikel auf."
   },
   "items": [
    {
     "id": "c",
     "type": "code",
     "q": "Ihre Klasse Artikel:",
     "starter": "",
     "checks": [
      {
       "re": "private\\s+Lieferant\\s+lieferant\\s*;",
       "ok": "Attribut vom Typ Lieferant",
       "bad": "private Lieferant lieferant;",
       "tip": {
        "e": "Das Attribut für den Lieferanten fehlt. Sein Typ ist die Klasse Lieferant.",
        "s": "Das Attribut für den Lieferanten fehlt. Es ist privat, und sein Datentyp ist die Klasse Lieferant."
       }
      },
      {
       "re": "public\\s+Artikel\\s*\\(\\s*int\\s+\\w+\\s*,\\s*String\\s+\\w+\\s*,\\s*int\\s+\\w+\\s*,\\s*Lieferant\\s+\\w+\\s*\\)",
       "ok": "Konstruktor mit Lieferant",
       "bad": "public Artikel(int artikelnr, String bezeichnung, int bestand, Lieferant lieferant)",
       "tip": {
        "e": "Der Konstruktor stimmt noch nicht. Er bekommt vier Werte: Nummer, Bezeichnung, Bestand und als Letztes den Lieferanten.",
        "s": "Der Konstruktor passt noch nicht. Er bekommt vier Werte: Artikelnummer, Bezeichnung, Bestand und als vierten das Lieferant-Objekt."
       }
      },
      {
       "re": "this\\.lieferant\\s*=\\s*lieferant\\s*;",
       "ok": "Lieferant gespeichert",
       "bad": "this.lieferant = lieferant;",
       "tip": {
        "e": "Der Konstruktor speichert den Lieferanten noch nicht im Attribut.",
        "s": "Der Konstruktor speichert den Lieferanten noch nicht im Attribut. Gehen Sie vor wie bei den anderen Attributen."
       }
      },
      {
       "re": "lieferant\\.getFirma\\s*\\(\\s*\\)",
       "ok": "anzeigen() fragt den Lieferanten",
       "bad": "lieferant.getFirma() in anzeigen()",
       "tip": {
        "e": "anzeigen zeigt den Lieferanten noch nicht. Fragen Sie das Lieferant-Objekt mit seinem Getter nach der Firma.",
        "s": "anzeigen zeigt den Lieferanten noch nicht. Fragen Sie das Lieferant-Objekt über seinen Getter nach der Firma."
       }
      }
     ],
     "fb": [
      [
       "private\\s+String\\s+lieferant",
       "Der Lieferant ist ein Objekt, kein Text: `private Lieferant lieferant;`"
      ],
      [
       "lieferant\\.firma\\b",
       "firma ist im Lieferanten privat. Fragen Sie mit dem Getter: `lieferant.getFirma()`."
      ],
      [
       "getLieferant\\s*\\(\\s*\\)\\s*\\.\\s*getFirma",
       "Innerhalb der Klasse Artikel reicht `lieferant.getFirma()`."
      ]
     ],
     "solution": "public class Artikel\n{\n    private int artikelnr;\n    private String bezeichnung;\n    private int bestand;\n    private Lieferant lieferant;\n\n    public Artikel(int artikelnr, String bezeichnung, int bestand, Lieferant lieferant)\n    {\n        this.artikelnr = artikelnr;\n        this.bezeichnung = bezeichnung;\n        this.bestand = bestand;\n        this.lieferant = lieferant;\n    }\n\n    public int getArtikelnr()\n    {\n        return artikelnr;\n    }\n\n    public String getBezeichnung()\n    {\n        return bezeichnung;\n    }\n\n    public int getBestand()\n    {\n        return bestand;\n    }\n\n    public Lieferant getLieferant()\n    {\n        return lieferant;\n    }\n\n    public boolean istKnapp()\n    {\n        return bestand < 5;\n    }\n\n    public void auslagern(int menge)\n    {\n        bestand = bestand - menge;\n    }\n\n    public void anzeigen()\n    {\n        System.out.println(artikelnr + \" | \" + bezeichnung + \" | \" + bestand + \" Stück | \" + lieferant.getFirma());\n    }\n}"
    },
    {
     "id": "d",
     "type": "probe",
     "q": "ByteBach testet Ihren Code:",
     "tests": [
      {
       "t": "Artikel 2001 Barcode-Scanner, 8 Stück, mit Lieferant 71 Scantec GmbH lässt sich erzeugen.",
       "code": "Lieferant l = new Lieferant(71, \"Scantec GmbH\", \"Bielefeld\");\nArtikel a = new Artikel(2001, \"Barcode-Scanner\", 8, l);",
       "objs": {
        "a": {
         "artikelnr": 2001,
         "bezeichnung": "Barcode-Scanner",
         "bestand": 8
        }
       }
      },
      {
       "t": "`anzeigen()` zeigt: 2001 | Barcode-Scanner | 8 Stück | Scantec GmbH",
       "code": "Lieferant l = new Lieferant(71, \"Scantec GmbH\", \"Bielefeld\");\nnew Artikel(2001, \"Barcode-Scanner\", 8, l).anzeigen();",
       "expect": "2001 | Barcode-Scanner | 8 Stück | Scantec GmbH"
      }
     ]
    }
   ],
   "tips": [
    "Erst die fertige Klasse `Lieferant` einfügen und übersetzen, dann `Artikel` schreiben. Beim Erzeugen des Artikels geben Sie als vierten Wert das Lieferant-Objekt an.",
    [
     {
      "t": "p",
      "x": "Das Gerüst der Klasse Artikel:"
     },
     {
      "t": "code",
      "code": "public class Artikel\n{\n    private int artikelnr;\n    private String bezeichnung;\n    private int bestand;\n    private ___ lieferant;\n\n    public Artikel(int artikelnr, String bezeichnung, int bestand, ___ lieferant)\n    {\n        …\n        this.lieferant = lieferant;\n    }\n    // Getter, istKnapp(), auslagern(…)\n\n    public void anzeigen()\n    {\n        System.out.println(artikelnr + \" | \" + bezeichnung + \" | \" + bestand + \" Stück | \" + ___);\n    }\n}"
     }
    ],
    [
     {
      "t": "p",
      "x": "Fast fertig. Wie fragt der Artikel seinen Lieferanten nach der Firma?"
     },
     {
      "t": "code",
      "code": "System.out.println(artikelnr + \" | \" + bezeichnung + \" | \" + bestand + \" Stück | \" + lieferant.___());"
     }
    ]
   ],
   "tip3s": [
    {
     "t": "p",
     "x": "Typ `Lieferant` bei Attribut und Parameter steht. In `anzeigen()` fragen Sie den Lieferanten mit seinem Getter nach der Firma."
    }
   ],
   "solution": [
    {
     "t": "code",
     "code": "public class Lieferant\n{\n    private int nummer;\n    private String firma;\n    private String ort;\n\n    public Lieferant(int nummer, String firma, String ort)\n    {\n        this.nummer = nummer;\n        this.firma = firma;\n        this.ort = ort;\n    }\n\n    public int getNummer()\n    {\n        return nummer;\n    }\n\n    public String getFirma()\n    {\n        return firma;\n    }\n\n    public String getOrt()\n    {\n        return ort;\n    }\n\n    public void setOrt(String ort)\n    {\n        this.ort = ort;\n    }\n}",
     "title": "Lieferant.java"
    },
    {
     "t": "code",
     "code": "public class Artikel\n{\n    private int artikelnr;\n    private String bezeichnung;\n    private int bestand;\n    private Lieferant lieferant;\n\n    public Artikel(int artikelnr, String bezeichnung, int bestand, Lieferant lieferant)\n    {\n        this.artikelnr = artikelnr;\n        this.bezeichnung = bezeichnung;\n        this.bestand = bestand;\n        this.lieferant = lieferant;\n    }\n\n    public int getArtikelnr()\n    {\n        return artikelnr;\n    }\n\n    public String getBezeichnung()\n    {\n        return bezeichnung;\n    }\n\n    public int getBestand()\n    {\n        return bestand;\n    }\n\n    public Lieferant getLieferant()\n    {\n        return lieferant;\n    }\n\n    public boolean istKnapp()\n    {\n        return bestand < 5;\n    }\n\n    public void auslagern(int menge)\n    {\n        bestand = bestand - menge;\n    }\n\n    public void anzeigen()\n    {\n        System.out.println(artikelnr + \" | \" + bezeichnung + \" | \" + bestand + \" Stück | \" + lieferant.getFirma());\n    }\n}",
     "title": "Artikel.java"
    }
   ]
  },
  {
   "id": "A4",
   "nr": "4",
   "tier": "standard",
   "title": "Der Lieferant zieht um",
   "min": 6,
   "afb": "II",
   "vh": [
    1,
    5
   ],
   "x": {
    "e": "Scantec zieht nach Gütersloh. Was steht im Terminal?",
    "s": "Scantec zieht nach Gütersloh. Bestimmen Sie die Ausgabe und erklären Sie sie.",
    "f": "Scantec zieht nach Gütersloh. Bestimmen Sie die Ausgabe und erklären Sie sie."
   },
   "blocks": [
    {
     "t": "code",
     "code": "Lieferant l1 = new Lieferant(71, \"Scantec GmbH\", \"Bielefeld\");\nArtikel a1 = new Artikel(2001, \"Barcode-Scanner\", 8, l1);\nArtikel a4 = new Artikel(2004, \"Handscanner\", 12, l1);\nl1.setOrt(\"Gütersloh\");\nSystem.out.println(a1.getLieferant().getOrt());\nSystem.out.println(a4.getLieferant().getOrt());",
     "title": "in main"
    }
   ],
   "items": [
    {
     "id": "a",
     "type": "predict",
     "q": "Ausgabe:",
     "lines": [
      "Gütersloh",
      "Gütersloh"
     ],
     "fb": [
      [
       "Bielefeld",
       "Der Ort wird geändert, bevor er ausgegeben wird. a1 und a4 fragen danach dasselbe Lieferant-Objekt."
      ]
     ]
    },
    {
     "id": "b",
     "type": "open",
     "lbl": "b",
     "q": "Warum muss man den Ort nur einmal ändern?",
     "core": false
    }
   ],
   "tips": [
    "Wie viele Lieferant-Objekte gibt es in diesem Code? Zählen Sie die `new Lieferant`.",
    "Es gibt nur ein Lieferant-Objekt l1. a1 und a4 verweisen beide darauf. Was steht nach `setOrt` in l1?",
    "Nach `l1.setOrt(\"Gütersloh\")` hat das einzige Lieferant-Objekt den Ort Gütersloh. Beide Zeilen fragen dieses Objekt."
   ],
   "solution": [
    {
     "t": "out",
     "x": "Gütersloh\nGütersloh"
    },
    {
     "t": "p",
     "x": "b) Beide Artikel verweisen auf dasselbe Lieferant-Objekt. Die Änderung gilt sofort für alle Artikel – es gibt keine Kopien, die sich widersprechen können."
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
    "e": "Klicken Sie die Zeilen mit Fehlern an.",
    "s": "Finden Sie die drei Fehler.",
    "f": "Finden Sie die drei Fehler."
   },
   "items": [
    {
     "id": "a",
     "type": "bugs",
     "lines": [
      "private String lieferant;",
      "public Artikel(int artikelnr, String bezeichnung, int bestand, Lieferant lieferant)",
      "{",
      "    this.lieferant = lieferant;",
      "}",
      "// in main:",
      "Artikel a1 = new Artikel(2001, \"Barcode-Scanner\", 8, \"Scantec GmbH\");",
      "System.out.println(a1.getFirma());"
     ],
     "errors": {
      "1": "Das Attribut muss den Typ Lieferant haben: private Lieferant lieferant;",
      "7": "Der Konstruktor erwartet ein Lieferant-Objekt, keinen Text. Erst den Lieferanten erzeugen und dann übergeben.",
      "8": "Artikel hat keine Methode getFirma(). Richtig: a1.getLieferant().getFirma()"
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
   "tips": [
    "Prüfen Sie: den Typ des Attributs, den vierten Wert beim Erzeugen und den Weg zur Firma.",
    "Zeile 1 passt nicht zum Parameter im Konstruktor. Suchen Sie die zwei Fehler in main.",
    "Der vierte Wert in Zeile 7 ist ein Text. Und in Zeile 8: Wer kennt die Firma – der Artikel oder der Lieferant?"
   ],
   "solution": [
    {
     "t": "ul",
     "items": [
      "Zeile 1: `private Lieferant lieferant;`",
      "Zeile 7: erst `Lieferant l1 = new Lieferant(71, \"Scantec GmbH\", \"Bielefeld\");`, dann `new Artikel(2001, \"Barcode-Scanner\", 8, l1)`",
      "Zeile 8: `a1.getLieferant().getFirma()`"
     ]
    }
   ]
  },
  {
   "id": "A6",
   "nr": "6",
   "tier": "standard",
   "title": "Das Testprogramm für Herrn Lindner",
   "min": 10,
   "afb": "II",
   "vh": [
    3
   ],
   "pc": true,
   "produkt": true,
   "x": {
    "e": "Schreiben Sie `LagerTest`. Erzeugen Sie die Lieferanten 71 und 72 und die Artikel 2001, 2002 und 2003 aus der Bestandsliste. Zeigen Sie alle drei Artikel an.",
    "s": "Schreiben Sie die Klasse `LagerTest`. Sie erzeugt die Lieferanten 71 und 72 und die Artikel 2001, 2002 und 2003 aus der Bestandsliste (siehe Gesamthandlung) und zeigt alle drei Artikel an.",
    "f": "Schreiben Sie die Klasse `LagerTest`. Sie erzeugt die Lieferanten 71 und 72 und die Artikel 2001, 2002 und 2003 aus der Bestandsliste (siehe Gesamthandlung) und zeigt alle drei Artikel an."
   },
   "items": [
    {
     "id": "c",
     "type": "code",
     "q": "Ihre Klasse LagerTest:",
     "starter": "",
     "checks": [
      {
       "re": "new\\s+Lieferant\\s*\\([\\s\\S]*new\\s+Lieferant\\s*\\(",
       "ok": "zwei Lieferanten",
       "bad": "Erzeugen Sie zwei Lieferanten."
      },
      {
       "re": "(new\\s+Artikel\\s*\\([\\s\\S]*){3}",
       "ok": "drei Artikel",
       "bad": "Erzeugen Sie drei Artikel."
      },
      {
       "re": "(\\w+\\.anzeigen\\s*\\(\\s*\\)\\s*;[\\s\\S]*){3}",
       "ok": "drei Artikel angezeigt",
       "bad": "Jeder Artikel ruft anzeigen() auf."
      }
     ],
     "fb": [
      [
       "new\\s+Artikel\\s*\\([^)]*\"[^\"]*\"\\s*\\)",
       "Der vierte Wert ist das Lieferant-Objekt, kein Text: new Artikel(2001, \"Barcode-Scanner\", 8, l1)."
      ],
      [
       "(^|[;{}\\s])anzeigen\\s*\\(\\s*\\)\\s*;",
       "anzeigen() braucht ein Objekt: a1.anzeigen();"
      ]
     ],
     "out": "2001 | Barcode-Scanner | 8 Stück | Scantec GmbH\n2002 | Etikettendrucker | 3 Stück | Printwerk AG\n2003 | Thermorollen | 40 Stück | Printwerk AG"
    }
   ],
   "tips": [
    "Zuerst die beiden Lieferanten erzeugen. Dann die Artikel – jeder bekommt seinen Lieferanten mit. Zum Schluss anzeigen.",
    [
     {
      "t": "p",
      "x": "Das Gerüst:"
     },
     {
      "t": "code",
      "code": "public class LagerTest\n{\n    public static void main(String[] args)\n    {\n        Lieferant l1 = new Lieferant(71, \"Scantec GmbH\", \"Bielefeld\");\n        Lieferant l2 = ___;\n        Artikel a1 = new Artikel(2001, \"Barcode-Scanner\", 8, l1);\n        Artikel a2 = ___;\n        Artikel a3 = ___;\n        a1.anzeigen();\n        ___\n    }\n}"
     }
    ],
    [
     {
      "t": "p",
      "x": "Fast fertig. Etikettendrucker und Thermorollen kommen beide von Printwerk:"
     },
     {
      "t": "code",
      "code": "Artikel a2 = new Artikel(2002, \"Etikettendrucker\", 3, ___);\nArtikel a3 = new Artikel(2003, \"Thermorollen\", 40, ___);"
     }
    ]
   ],
   "tip3s": [
    {
     "t": "p",
     "x": "Erzeugen Sie l2 wie l1 und die Artikel wie a1. Achten Sie darauf, welcher Lieferant zu welchem Artikel gehört."
    }
   ],
   "solution": [
    {
     "t": "code",
     "code": "public class LagerTest\n{\n    public static void main(String[] args)\n    {\n        Lieferant l1 = new Lieferant(71, \"Scantec GmbH\", \"Bielefeld\");\n        Lieferant l2 = new Lieferant(72, \"Printwerk AG\", \"Essen\");\n        Artikel a1 = new Artikel(2001, \"Barcode-Scanner\", 8, l1);\n        Artikel a2 = new Artikel(2002, \"Etikettendrucker\", 3, l2);\n        Artikel a3 = new Artikel(2003, \"Thermorollen\", 40, l2);\n        a1.anzeigen();\n        a2.anzeigen();\n        a3.anzeigen();\n    }\n}",
     "title": "LagerTest.java",
     "out": "2001 | Barcode-Scanner | 8 Stück | Scantec GmbH\n2002 | Etikettendrucker | 3 Stück | Printwerk AG\n2003 | Thermorollen | 40 Stück | Printwerk AG"
    }
   ]
  },
  {
   "id": "A7",
   "nr": "7",
   "tier": "experte",
   "title": "Modellieren: der Lagerplatz",
   "min": 7,
   "afb": "III",
   "vh": [
    2,
    3
   ],
   "x": {
    "e": "Jeder Artikel liegt an genau einem Lagerplatz (Regal, Fach). An einem Lagerplatz liegt höchstens ein Artikel. Zeichnen Sie das Klassendiagramm.",
    "s": "Jeder Artikel liegt an genau einem Lagerplatz (Regal und Fach). An einem Lagerplatz liegt höchstens ein Artikel. Zeichnen Sie das Klassendiagramm mit Assoziation und Multiplizitäten und notieren Sie das neue Attribut im Code.",
    "f": "Jeder Artikel liegt an genau einem Lagerplatz (Regal und Fach). An einem Lagerplatz liegt höchstens ein Artikel. Zeichnen Sie das Klassendiagramm mit Assoziation und Multiplizitäten und notieren Sie das neue Attribut im Code."
   },
   "items": [
    {
     "id": "a",
     "type": "open",
     "lbl": "a",
     "q": "Ihr Klassendiagramm (auf Papier) – beschreiben Sie Klassen, Linie, Pfeil und Multiplizitäten:"
    },
    {
     "id": "b",
     "type": "field",
     "lbl": "b",
     "q": "Neues Attribut in der Klasse Artikel:",
     "accept": [
      "private Lagerplatz lagerplatz;",
      "private Lagerplatz platz;"
     ],
     "fb": [
      [
       "String",
       "Der Lagerplatz ist eine eigene Klasse, kein Text."
      ]
     ]
    }
   ],
   "tips": [
    "Wer muss wen kennen? Herr Lindner fragt: „Wo liegt Artikel 2003?“",
    "Neue Klasse `Lagerplatz` mit `regal` und `fach`. Der Pfeil zeigt vom Artikel zum Lagerplatz. Welche Zahlen stehen an den Enden?",
    "Am Lagerplatz steht 1 (jeder Artikel hat genau einen). Am Artikel steht 0..1 (höchstens ein Artikel je Platz). Das Attribut: `private Lagerplatz lagerplatz;`"
   ],
   "solution": [
    {
     "t": "uml",
     "classes": [
      {
       "name": "Artikel",
       "attrs": [
        "- artikelnr : int",
        "- bezeichnung : String",
        "- lagerplatz : Lagerplatz"
       ],
       "meths": []
      },
      {
       "name": "Lagerplatz",
       "attrs": [
        "- regal : String",
        "- fach : int"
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
       "la": "0..1",
       "lb": "1",
       "label": "liegt an"
      }
     ]
    },
    {
     "t": "p",
     "x": "b) `private Lagerplatz lagerplatz;`"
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
    "e": "Ein Kollege sagt: „Schreiben wir die Firma des Lieferanten doch als Text in den Artikel.“ Was antworten Sie?",
    "s": "Ein Kollege schlägt vor: „Wir speichern im Artikel einfach `lieferantFirma` und `lieferantOrt` als Text – das ist doch einfacher.“ Beurteilen Sie den Vorschlag.",
    "f": "Ein Kollege schlägt vor: „Wir speichern im Artikel einfach `lieferantFirma` und `lieferantOrt` als Text – das ist doch einfacher.“ Beurteilen Sie den Vorschlag."
   },
   "items": [
    {
     "id": "a",
     "type": "mc",
     "lbl": "a",
     "q": "Was ist das Hauptproblem des Vorschlags?",
     "opts": [
      "Die Lieferantendaten stehen in vielen Artikeln doppelt. Bei einer Änderung können sie sich widersprechen.",
      "Java kann keine zwei Texte in einer Klasse speichern.",
      "Texte brauchen mehr Speicher als Objekte.",
      "Dann kann man die Artikel nicht mehr anzeigen."
     ],
     "a": [
      0
     ],
     "why": [
      null,
      "Eine Klasse kann beliebig viele Attribute vom Typ String haben.",
      "Der Speicher ist hier nicht das Problem, sondern widersprüchliche Daten.",
      "Anzeigen ginge weiterhin – nur mit möglicherweise veralteten Daten."
     ]
    },
    {
     "id": "b",
     "type": "open",
     "lbl": "b",
     "q": "Begründen Sie Ihre Antwort mit dem Umzug von Scantec.",
     "core": false
    }
   ],
   "tips": [
    "Denken Sie an Aufgabe 4: Was passiert beim Umzug, wenn der Ort in jedem Artikel einzeln steht?",
    "Steht der Ort in vier Artikeln, muss man ihn viermal ändern. Was passiert, wenn man eine Stelle vergisst?",
    "Doppelte Daten heißen **Redundanz**, widersprüchliche Daten heißen **Inkonsistenz**. Mit der Assoziation gibt es die Daten nur einmal."
   ],
   "solution": [
    {
     "t": "p",
     "x": "a) Die Lieferantendaten stünden in jedem Artikel doppelt (Redundanz). Beim Umzug von Scantec müsste man jeden Artikel ändern; vergisst man einen, widersprechen sich die Daten (Inkonsistenz). Mit der Assoziation gibt es die Lieferantendaten nur einmal, und alle Artikel verweisen darauf."
    }
   ]
  }
 ],
 "quiz": [
  {
   "type": "mc",
   "q": "Wie programmiert man „Ein Artikel kennt seinen Lieferanten“?",
   "opts": [
    "private Lieferant lieferant;",
    "private String lieferant;",
    "public class Lieferant extends Artikel",
    "Lieferant.artikel = true;"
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
   "q": "Wie kommt man vom Artikel a zur Firma des Lieferanten?",
   "opts": [
    "a.getLieferant().getFirma()",
    "a.getFirma()",
    "a.lieferant.firma",
    "Lieferant.getFirma(a)"
   ],
   "a": [
    0
   ],
   "expl": "Erst zum Lieferanten, dann zur Firma."
  },
  {
   "type": "mc",
   "q": "Zwei Artikel haben denselben Lieferanten. Wie oft gibt es das Lieferant-Objekt?",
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
  "q": "Wie verhindert die Assoziation, dass eine Nachbestellung an die alte Adresse geht?",
  "a": "Die Lieferantendaten gibt es nur einmal. Ändert man sie dort, gilt die Änderung sofort für alle Artikel dieses Lieferanten."
 },
 "eigen": true,
 "bild": {
  "id": "IMG-12.1-E13-01",
  "alt": "Zwei große Karten mit Gesichtern: eine Rechnung und ein Kunde mit Haus-Symbol.",
  "prompt": "Flache Vektor-Illustration im freundlichen Lehrbuchstil, Pastellfarben (Gelb #FFF1A8, Hellblau #CFE3FF, Mintgrün #D3F2D9, Rosa #FFD6E2) mit Akzenten in Dunkelblau #2B3A8F, klare dunkle Konturen, leicht verspielt, heller Hintergrund (#FBFAF6). Ort: das helle Büro der wheresoft GmbH, eines kleinen Softwarehauses. Personen jugendlich bis jung erwachsen, divers, freundlich. Motiv: Zwei große Karten mit Gesichtern: eine Rechnung und ein Kunde mit Haus-Symbol. Die Rechnung hält die Kundenkarte an einem Band und schickt ihr einen kleinen Briefumschlag (Botschaft). Kein Text, keine Buchstaben, keine Ziffern, keine Logos im Bild.",
  "format": "16:9, mindestens 1600 × 900 Pixel"
 }
};
