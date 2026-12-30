/* 12.1-E05 (erzeugt mit tools/make_r1.js) */
window.CONTENT = window.CONTENT || {};
window.CONTENT["12.1-E05"] = {
 "situation": "Aus dem Bauplan sollen echte Rechnungen werden.",
 "ziel": {
  "e": "Am Ende der Stunde können Sie mehrere Rechnungen nach dem Bauplan erzeugen. Jede Rechnung bekommt gleich ihre eigenen Werte.",
  "s": "Am Ende der Stunde können Sie einen Konstruktor schreiben und mehrere Rechnungen als Objekte mit eigenen Werten erzeugen und sie unter dem Code als Objektkarten vergleichen.",
  "f": "Am Ende der Stunde können Sie einen parametrisierten Konstruktor implementieren, im Klassendiagramm notieren und mehrere Objekte mit individuellen Attributwerten instanziieren."
 },
 "ichkann": [
  "Ich kann erklären, was ein [[Konstruktor]] macht.",
  "Ich kann Objekte mit `new` erzeugen.",
  "Ich kann erklären, warum zwei Objekte eigene Attributwerte haben."
 ],
 "begriffe": [
  "Konstruktor",
  "Objekt",
  "Klasse",
  "Attribut"
 ],
 "einstieg": [
  {
   "id": "a",
   "type": "mc",
   "lbl": "a",
   "q": "Wie viele Objekte lassen sich aus einer Klasse erzeugen?",
   "opts": [
    "genau eins",
    "beliebig viele",
    "höchstens vier"
   ],
   "a": [
    1
   ]
  },
  {
   "id": "b",
   "type": "field",
   "lbl": "b",
   "q": "Wie heißen die vier Attribute der Klasse Rechnung?",
   "kw": [
    [
     "nummer"
    ],
    [
     "kunde"
    ],
    [
     "netto"
    ],
    [
     "bezahlt"
    ]
   ],
   "ph": "nummer, …"
  }
 ],
 "einstiegLsg": [
  {
   "t": "ul",
   "items": [
    "a) beliebig viele",
    "b) nummer, kunde, netto, bezahlt"
   ]
  }
 ],
 "info": [
  {
   "title": "Vom Bauplan zum Objekt",
   "blocks": [
    {
     "t": "p",
     "x": {
      "e": "Bis jetzt kennt das Programm nur einzelne Variablen. Jetzt entstehen nach dem Bauplan `Rechnung` echte **Objekte**. Jedes hat eigene Werte:",
      "s": "Bisher kennt das Programm nur einzelne Variablen. Jetzt sollen nach dem Bauplan `Rechnung` echte **Objekte** entstehen – jedes mit eigenen Werten:",
      "f": "Nun werden Instanzen der Klasse `Rechnung` erzeugt, jede mit eigenem Zustand:"
     }
    },
    {
     "t": "table",
     "head": [
      "**Attribut**",
      "**Objekt r1**",
      "**Objekt r2**"
     ],
     "rows": [
      [
       "nummer",
       "1001",
       "1002"
      ],
      [
       "kunde",
       "\"Bäckerei Schmitz\"",
       "\"Zweirad Brenner\""
      ],
      [
       "netto",
       "1030.0",
       "637.5"
      ],
      [
       "bezahlt",
       "false",
       "false"
      ]
     ]
    },
    {
     "t": "p",
     "x": {
      "e": "In Herrn Brandts Liste sind 1001 und 1002 schon bezahlt. Eine neue Rechnung ist aber erst einmal offen. Die Zahlung trägt man später ein.",
      "s": "In Herrn Brandts Liste sind 1001 und 1002 inzwischen bezahlt. Neu angelegt ist aber jede Rechnung zunächst offen – den Zahlungseingang trägt man später ein.",
      "f": "Der Zahlungsstatus der Liste ist der spätere Stand; bei der Erzeugung gilt jede Rechnung als offen."
     }
    }
   ]
  },
  {
   "title": "Der Konstruktor",
   "blocks": [
    {
     "t": "code",
     "code": "public Rechnung(int nummer, String kunde, double netto)\n{\n    this.nummer = nummer;\n    this.kunde = kunde;\n    this.netto = netto;\n    this.bezahlt = false;\n}",
     "title": "in der Klasse Rechnung, unter den Attributen"
    },
    {
     "t": "ul",
     "items": [
      {
       "e": "Der **Konstruktor** heißt genau wie die Klasse. Vor dem Namen steht kein Rückgabetyp, auch kein void.",
       "s": "Der **Konstruktor** heißt genauso wie die Klasse und hat **keinen** Rückgabetyp (auch kein void).",
       "f": "Der **Konstruktor** trägt den Klassennamen und besitzt keinen Rückgabetyp."
      },
      {
       "e": "Java ruft ihn bei jedem `new` auf. Er setzt die Startwerte.",
       "s": "Er wird bei jedem `new` aufgerufen und setzt die Startwerte.",
       "f": "Er wird bei der Instanziierung mit `new` aufgerufen und initialisiert die Attribute."
      },
      {
       "e": "Die **Parameter** in der Klammer bringen die Werte mit.",
       "s": "Die **Parameter** in der Klammer bringen die Werte mit.",
       "f": "Die **Parameter** übergeben die Initialwerte."
      },
      {
       "e": "`this.nummer` ist das Attribut. `nummer` ist der Parameter.",
       "s": "`this.nummer` ist das Attribut des Objekts, `nummer` der Parameter.",
       "f": "`this` referenziert das aktuelle Objekt; `this.nummer` unterscheidet das Attribut vom gleichnamigen Parameter."
      },
      {
       "e": "`bezahlt` wird immer auf false gesetzt. So will es Herr Brandt.",
       "s": "`bezahlt` wird immer auf false gesetzt – so verlangt es Herr Brandt.",
       "f": "`bezahlt` wird anforderungsgemäß mit false initialisiert."
      }
     ]
    },
    {
     "t": "p",
     "x": {
      "e": "Im Klassendiagramm steht der Konstruktor unten bei den Methoden:",
      "s": "Im Klassendiagramm steht der Konstruktor im unteren Teil bei den Methoden, mit Plus (öffentlich):",
      "f": "UML-Notation des Konstruktors im Methodenabschnitt (öffentlich: +):"
     }
    },
    {
     "t": "uml",
     "name": "Rechnung",
     "attrs": [
      "- nummer : int",
      "- kunde : String",
      "- netto : double",
      "- bezahlt : boolean"
     ],
     "meths": [
      "+ Rechnung(nummer : int, kunde : String, netto : double)"
     ],
     "cap": "Klassendiagramm mit Konstruktor"
    },
    {
     "t": "box",
     "kind": "merke",
     "x": {
      "e": "Ein Konstruktor sorgt dafür, dass jede Rechnung gleich alle Werte hat. Niemand kann mehr eine Nummer oder einen Betrag vergessen.",
      "s": "Ein Konstruktor sorgt dafür, dass jede Rechnung schon beim Erzeugen vollständig ist. Niemand kann mehr vergessen, eine Nummer oder einen Betrag einzutragen.",
      "f": "Der Konstruktor garantiert einen gültigen Anfangszustand jedes Objekts."
     }
    },
    {
     "t": "box",
     "kind": "achtung",
     "x": {
      "e": "Sobald Sie einen eigenen Konstruktor schreiben, gibt es `new Rechnung()` ohne Werte nicht mehr.",
      "s": "Sobald es einen eigenen Konstruktor gibt, legt Java keinen **Standardkonstruktor** `new Rechnung()` mehr an. Wer ihn trotzdem aufruft, bekommt einen Fehler.",
      "f": "Mit einem selbst definierten Konstruktor entfällt der implizite **Standardkonstruktor**."
     }
    }
   ]
  },
  {
   "title": "Objekte erzeugen mit new",
   "blocks": [
    {
     "t": "code",
     "code": "Rechnung r1 = new Rechnung(1001, \"Bäckerei Schmitz\", 1030.0);\nRechnung r2 = new Rechnung(1002, \"Zweirad Brenner\", 637.5);\nSystem.out.println(r1.kunde + \": \" + r1.netto + \" Euro\");\nSystem.out.println(r2.kunde + \": \" + r2.netto + \" Euro\");",
     "title": "in main",
     "out": "Bäckerei Schmitz: 1030.0 Euro\nZweirad Brenner: 637.5 Euro"
    },
    {
     "t": "ul",
     "items": [
      {
       "e": "`new Rechnung(…)` macht ein neues Objekt und ruft den Konstruktor auf.",
       "s": "`new Rechnung(…)` erzeugt ein Objekt und ruft den Konstruktor auf.",
       "f": "`new` instanziiert ein Objekt und ruft den Konstruktor auf."
      },
      {
       "e": "Die Werte stehen in derselben Reihenfolge wie die Parameter: Nummer, Kunde, Netto.",
       "s": "Die Argumente stehen in derselben Reihenfolge wie die Parameter: Nummer, Kunde, Netto.",
       "f": "Argumente werden positionsgleich an die Parameter übergeben."
      },
      {
       "e": "Mit `r1.netto` liest man das Attribut von r1. Das geht hier, weil main in der Klasse Rechnung steht.",
       "s": "Mit `r1.netto` liest man das Attribut eines bestimmten Objekts. Das geht hier, weil main in der Klasse Rechnung steht. Andere Klassen dürfen das wegen `private` nicht.",
       "f": "Der Zugriff `r1.netto` ist nur innerhalb der Klasse zulässig (private); fremde Klassen benötigen dafür später Getter."
      }
     ]
    },
    {
     "t": "anim",
     "kind": "bild",
     "title": "Vom Aufruf mit new zum fertigen Objekt",
     "szene": "<div class=\"ba-21 ba-ob\"><div class=\"ba-sp2\"><div><p class=\"ba-t w\">In main</p><div class=\"ba-b\"><div class=\"ba-z\" data-z=\"m1\">Rechnung r1 = new Rechnung(<span class=\"k\" data-k=\"a1\">1001</span>, <span class=\"k\" data-k=\"a2\">\"Bäckerei Schmitz\"</span>, <span class=\"k\" data-k=\"a3\">1030.0</span>);</div><div class=\"ba-z\" data-z=\"m2\">Rechnung r2 = new Rechnung(<span class=\"k\" data-k=\"b1\">1002</span>, <span class=\"k\" data-k=\"b2\">\"Zweirad Brenner\"</span>, <span class=\"k\" data-k=\"b3\">637.5</span>);</div></div></div>\n<div><p class=\"ba-t p\">Konstruktor in der Klasse Rechnung</p><div class=\"ba-b\" data-m=\"ko\"><div class=\"ba-z\" data-z=\"c0\">public Rechnung(int <span class=\"k\" data-k=\"p1\">nummer</span>, String <span class=\"k\" data-k=\"p2\">kunde</span>, double <span class=\"k\" data-k=\"p3\">netto</span>)</div><div class=\"ba-z i1\" data-z=\"c1\">this.nummer = <span class=\"k\" data-k=\"q1\">nummer</span>;</div><div class=\"ba-z i1\" data-z=\"c2\">this.kunde = <span class=\"k\" data-k=\"q2\">kunde</span>;</div><div class=\"ba-z i1\" data-z=\"c3\">this.netto = <span class=\"k\" data-k=\"q3\">netto</span>;</div><div class=\"ba-z i1\" data-z=\"c4\">this.bezahlt = <span class=\"k\" data-k=\"q4\">false</span>;</div><div class=\"ba-z i1\"><small data-k=\"pw\">&nbsp;</small></div></div></div></div>\n<div class=\"ba-sp2\"><div class=\"ba-o\" data-k=\"r1\" data-h><p class=\"ba-t\">Objekt r1 : Rechnung</p><p>nummer = <span class=\"k\" data-k=\"r1n\">0</span></p><p>kunde = <span class=\"k\" data-k=\"r1k\">null</span></p><p>netto = <span class=\"k\" data-k=\"r1e\">0.0</span></p><p>bezahlt = <span class=\"k\" data-k=\"r1b\">false</span></p></div><div class=\"ba-o\" data-k=\"r2\" data-h><p class=\"ba-t\">Objekt r2 : Rechnung</p><p>nummer = <span class=\"k\" data-k=\"r2n\">0</span></p><p>kunde = <span class=\"k\" data-k=\"r2k\">null</span></p><p>netto = <span class=\"k\" data-k=\"r2e\">0.0</span></p><p>bezahlt = <span class=\"k\" data-k=\"r2b\">false</span></p></div></div></div>",
     "steps": [
      {
       "x": "In main werden zwei Rechnungen erzeugt. Beide Male läuft derselbe **Konstruktor**, nur mit anderen Werten."
      },
      {
       "x": "`new` legt ein neues Objekt an. Darin stehen erst einmal nur Platzhalter, die Java selbst einsetzt.",
       "z": [
        "m1"
       ],
       "f": {
        "r1": "g"
       },
       "an": [
        "r1"
       ]
      },
      {
       "x": "Dann ruft Java den Konstruktor auf. Die drei Werte aus der Klammer kommen der Reihe nach in den **Parametern** an.",
       "z": [
        "m1",
        "c0"
       ],
       "m": [
        "ko"
       ],
       "f": {
        "a1": "w",
        "a2": "w",
        "a3": "w",
        "p1": "p",
        "p2": "p",
        "p3": "p"
       },
       "t": {
        "pw": "nummer = 1001, kunde = \"Bäckerei Schmitz\", netto = 1030.0"
       },
       "an": [
        "r1"
       ],
       "flug": [
        [
         "1001",
         "a1",
         "p1",
         "w"
        ],
        [
         "\"Bäckerei Schmitz\"",
         "a2",
         "p2",
         "w"
        ],
        [
         "1030.0",
         "a3",
         "p3",
         "w"
        ]
       ],
       "halt": [
        "pw"
       ]
      },
      {
       "x": "`this.nummer` ist das Attribut im Objekt, `nummer` ist der Parameter. Der Wert 1001 wandert ins Objekt.",
       "z": [
        "m1",
        "c1"
       ],
       "m": [
        "ko"
       ],
       "f": {
        "q1": "p",
        "r1n": "g"
       },
       "t": {
        "r1n": "1001",
        "pw": "nummer = 1001, kunde = \"Bäckerei Schmitz\", netto = 1030.0"
       },
       "an": [
        "r1"
       ],
       "flug": [
        [
         "1001",
         "q1",
         "r1n",
         "p"
        ]
       ]
      },
      {
       "x": "Genauso der Kunde.",
       "z": [
        "m1",
        "c2"
       ],
       "m": [
        "ko"
       ],
       "f": {
        "q2": "p",
        "r1k": "g"
       },
       "t": {
        "r1n": "1001",
        "r1k": "\"Bäckerei Schmitz\"",
        "pw": "nummer = 1001, kunde = \"Bäckerei Schmitz\", netto = 1030.0"
       },
       "an": [
        "r1"
       ],
       "flug": [
        [
         "\"Bäckerei Schmitz\"",
         "q2",
         "r1k",
         "p"
        ]
       ]
      },
      {
       "x": "Und der Nettobetrag.",
       "z": [
        "m1",
        "c3"
       ],
       "m": [
        "ko"
       ],
       "f": {
        "q3": "p",
        "r1e": "g"
       },
       "t": {
        "r1n": "1001",
        "r1k": "\"Bäckerei Schmitz\"",
        "r1e": "1030.0",
        "pw": "nummer = 1001, kunde = \"Bäckerei Schmitz\", netto = 1030.0"
       },
       "an": [
        "r1"
       ],
       "flug": [
        [
         "1030.0",
         "q3",
         "r1e",
         "p"
        ]
       ]
      },
      {
       "x": "`bezahlt` kommt nicht aus main. Der Konstruktor setzt es bei jeder neuen Rechnung auf false.",
       "z": [
        "m1",
        "c4"
       ],
       "m": [
        "ko"
       ],
       "f": {
        "q4": "g",
        "r1b": "g"
       },
       "t": {
        "r1n": "1001",
        "r1k": "\"Bäckerei Schmitz\"",
        "r1e": "1030.0",
        "pw": "nummer = 1001, kunde = \"Bäckerei Schmitz\", netto = 1030.0"
       },
       "an": [
        "r1"
       ],
       "flug": [
        [
         "false",
         "q4",
         "r1b",
         "g"
        ]
       ]
      },
      {
       "x": "Zweiter Aufruf: Wieder entsteht ein neues Objekt, und die Parameter bekommen die neuen Werte.",
       "z": [
        "m2",
        "c0"
       ],
       "m": [
        "ko"
       ],
       "f": {
        "r2": "g",
        "b1": "w",
        "b2": "w",
        "b3": "w",
        "p1": "p",
        "p2": "p",
        "p3": "p"
       },
       "t": {
        "r1n": "1001",
        "r1k": "\"Bäckerei Schmitz\"",
        "r1e": "1030.0",
        "pw": "nummer = 1002, kunde = \"Zweirad Brenner\", netto = 637.5"
       },
       "an": [
        "r1",
        "r2"
       ],
       "flug": [
        [
         "1002",
         "b1",
         "p1",
         "w"
        ],
        [
         "\"Zweirad Brenner\"",
         "b2",
         "p2",
         "w"
        ],
        [
         "637.5",
         "b3",
         "p3",
         "w"
        ]
       ],
       "halt": [
        "pw"
       ]
      },
      {
       "x": "Der Konstruktor füllt jetzt das zweite Objekt. Das erste bleibt unverändert.",
       "z": [
        "m2",
        "c4"
       ],
       "m": [
        "ko"
       ],
       "f": {
        "r2n": "g",
        "r2k": "g",
        "r2e": "g",
        "r2b": "g"
       },
       "t": {
        "r1n": "1001",
        "r1k": "\"Bäckerei Schmitz\"",
        "r1e": "1030.0",
        "r2n": "1002",
        "r2k": "\"Zweirad Brenner\"",
        "r2e": "637.5",
        "pw": "nummer = 1002, kunde = \"Zweirad Brenner\", netto = 637.5"
       },
       "an": [
        "r1",
        "r2"
       ],
       "flug": [
        [
         "1002",
         "q1",
         "r2n",
         "p"
        ],
        [
         "\"Zweirad Brenner\"",
         "q2",
         "r2k",
         "p"
        ],
        [
         "637.5",
         "q3",
         "r2e",
         "p"
        ]
       ]
      }
     ],
     "quiz": {
      "8": {
       "q": "Der Konstruktor läuft zum zweiten Mal. Was passiert mit dem Objekt r1?",
       "opts": [
        "Es wird überschrieben",
        "Es bleibt unverändert"
       ],
       "ok": 1,
       "why": "this ist beim zweiten Aufruf das neue Objekt r2."
      }
     }
    }
   ]
  },
  {
   "title": "Objekte sichtbar machen",
   "blocks": [
    {
     "t": "box",
     "kind": "tipp",
     "x": "In ByteBach: Erzeugen Sie die Objekte in main und klicken Sie auf **▶ Ausführen**. Unter dem Code erscheint jedes Objekt als Karte mit seinen eigenen Attributwerten, aufgebaut wie im Klassendiagramm. In Aufgabe 3 probieren Sie das aus."
    },
    {
     "t": "ul",
     "items": [
      "Häufige Fehler: `new` vergessen, Argumente in falscher Reihenfolge, `void` vor dem Konstruktor, `this` vergessen."
     ]
    }
   ]
  }
 ],
 "aufgaben": [
  {
   "id": "A1",
   "nr": "1",
   "tier": "basis",
   "title": "Begriffe zum Konstruktor",
   "min": 4,
   "afb": "I",
   "vh": [
    1
   ],
   "x": {
    "e": "Ergänzen Sie die Sätze.",
    "s": "Ergänzen Sie die Sätze.",
    "f": "Vervollständigen Sie die Definitionen."
   },
   "items": [
    {
     "id": "a",
     "type": "field",
     "lbl": "a",
     "q": "Der Bauplan heißt …",
     "accept": [
      "Klasse",
      "die Klasse"
     ]
    },
    {
     "id": "b",
     "type": "field",
     "lbl": "b",
     "q": "Mit dem Schlüsselwort … entsteht ein neues Objekt.",
     "accept": [
      "new"
     ]
    },
    {
     "id": "c",
     "type": "field",
     "lbl": "c",
     "q": "Die Methode, die beim Erzeugen die Startwerte setzt, heißt …",
     "accept": [
      "Konstruktor",
      "der Konstruktor"
     ]
    }
   ],
   "hints": [
    "Alle drei Wörter stehen in der Information fett gedruckt."
   ],
   "solution": [
    {
     "t": "p",
     "x": "a) Klasse b) new c) Konstruktor"
    }
   ]
  },
  {
   "id": "A2",
   "nr": "2",
   "tier": "basis",
   "title": "Objektkarte ausfüllen",
   "min": 5,
   "afb": "I",
   "vh": [
    1
   ],
   "x": {
    "e": "Im Programm steht: `Rechnung r3 = new Rechnung(1003, \"Blumenhaus Thelen\", 708.0);` Welche Werte hat r3?",
    "s": "Im Programm steht: `Rechnung r3 = new Rechnung(1003, \"Blumenhaus Thelen\", 708.0);` Welche Werte hat das Objekt r3?",
    "f": "Bestimmen Sie den Zustand des Objekts r3 nach `Rechnung r3 = new Rechnung(1003, \"Blumenhaus Thelen\", 708.0);`."
   },
   "items": [
    {
     "id": "a",
     "type": "field",
     "lbl": "a",
     "q": "`nummer` =",
     "num": 1003
    },
    {
     "id": "b",
     "type": "field",
     "lbl": "b",
     "q": "`kunde` =",
     "accept": [
      "Blumenhaus Thelen",
      "\"Blumenhaus Thelen\""
     ]
    },
    {
     "id": "c",
     "type": "field",
     "lbl": "c",
     "q": "`netto` =",
     "num": 708
    },
    {
     "id": "d",
     "type": "field",
     "lbl": "d",
     "q": "`bezahlt` =",
     "accept": [
      "false"
     ]
    }
   ],
   "hints": [
    "Die Argumente kommen der Reihe nach in die Parameter.",
    "bezahlt steht nicht in der Klammer – was macht der Konstruktor damit?"
   ],
   "solution": [
    {
     "t": "p",
     "x": "nummer 1003, kunde \"Blumenhaus Thelen\", netto 708.0, bezahlt false"
    }
   ]
  },
  {
   "id": "A3",
   "nr": "3",
   "tier": "basis",
   "title": "Den Konstruktor schreiben",
   "min": 10,
   "afb": "I",
   "vh": [
    3,
    4
   ],
   "pc": true,
   "produkt": true,
   "x": {
    "e": "Schreiben Sie den Konstruktor in Ihre Klasse `Rechnung`. Klicken Sie auf **▶ Ausführen**. Das vorgegebene Programm `Probelauf` erzeugt die Rechnungen 1001 und 1002. Vergleichen Sie die beiden Objekte unter dem Code. **🔍 Code prüfen** testet Ihren Konstruktor.",
    "s": "Ergänzen Sie Ihre Klasse `Rechnung` um den Konstruktor. Mit **▶ Ausführen** erzeugt das vorgegebene Programm `Probelauf` die Rechnungen 1001 und 1002 aus Herrn Brandts Liste. Vergleichen Sie die beiden Objektkarten unter dem Code. **🔍 Code prüfen** testet Ihren Konstruktor.",
    "f": "Implementieren Sie den Konstruktor, instanziieren Sie mit **▶ Ausführen** die Rechnungen 1001 und 1002 und vergleichen Sie ihren Zustand in der Objektansicht."
   },
   "items": [
    {
     "id": "c",
     "type": "code",
     "q": "Ihr Konstruktor:",
     "starter": "",
     "checks": [
      {
       "re": "public\\s+Rechnung\\s*\\(\\s*int\\s+\\w+\\s*,\\s*String\\s+\\w+\\s*,\\s*double\\s+\\w+\\s*\\)",
       "ok": "Konstruktorkopf richtig",
       "bad": "Kopf: public Rechnung(int nummer, String kunde, double netto)",
       "tip": {
        "e": "Der Kopf des Konstruktors stimmt noch nicht. Er heißt wie die Klasse. Er bekommt Nummer, Kunde und Netto, in dieser Reihenfolge.",
        "s": "Der Konstruktorkopf passt noch nicht. Der Konstruktor heißt wie die Klasse, hat keinen Rückgabetyp und bekommt Nummer, Kunde und Nettobetrag in dieser Reihenfolge."
       }
      },
      {
       "re": "this\\.nummer\\s*=",
       "ok": "this.nummer gesetzt",
       "bad": "this.nummer = nummer;",
       "tip": {
        "e": "Speichern Sie die Nummer im Attribut. Das Attribut erkennen Sie an this.",
        "s": "Die Nummer wird noch nicht im Attribut gespeichert. Mit this unterscheiden Sie das Attribut vom gleichnamigen Parameter."
       }
      },
      {
       "re": "this\\.bezahlt\\s*=\\s*false",
       "ok": "bezahlt = false",
       "bad": "this.bezahlt = false;",
       "tip": {
        "e": "Eine neue Rechnung ist noch nicht bezahlt. Setzen Sie bezahlt im Konstruktor auf false.",
        "s": "Eine neue Rechnung ist noch nicht bezahlt. Setzen Sie das Attribut bezahlt im Konstruktor auf false."
       }
      }
     ],
     "run": {
      "test": "public class Probelauf\n{\n    public static void main(String[] args)\n    {\n        Rechnung r1 = new Rechnung(1001, \"Bäckerei Schmitz\", 1030.0);\n        Rechnung r2 = new Rechnung(1002, \"Zweirad Brenner\", 637.5);\n    }\n}"
     }
    },
    {
     "id": "d",
     "type": "probe",
     "q": "ByteBach testet Ihren Code:",
     "tests": [
      {
       "t": "Rechnung 1001 (Bäckerei Schmitz, 1030.0 Euro) lässt sich erzeugen.",
       "code": "Rechnung r1 = new Rechnung(1001, \"Bäckerei Schmitz\", 1030.0);",
       "objs": {
        "r1": {
         "nummer": 1001,
         "kunde": "Bäckerei Schmitz",
         "netto": 1030
        }
       }
      },
      {
       "t": "Rechnung 1002 (Zweirad Brenner, 637.5 Euro) hat ihre eigenen Werte.",
       "code": "Rechnung r1 = new Rechnung(1001, \"Bäckerei Schmitz\", 1030.0);\nRechnung r2 = new Rechnung(1002, \"Zweirad Brenner\", 637.5);",
       "objs": {
        "r1": {
         "nummer": 1001
        },
        "r2": {
         "nummer": 1002,
         "kunde": "Zweirad Brenner",
         "netto": 637.5
        }
       }
      },
      {
       "t": "Eine neue Rechnung ist noch nicht bezahlt (`bezahlt` ist `false`).",
       "code": "Rechnung r1 = new Rechnung(1001, \"Bäckerei Schmitz\", 1030.0);",
       "objs": {
        "r1": {
         "bezahlt": false
        }
       }
      }
     ]
    },
    {
     "id": "e",
     "type": "check",
     "q": "Außerdem erledigt:",
     "list": [
      "Klassendiagramm um den Konstruktor ergänzt"
     ]
    }
   ],
   "hints": [
    "Der Konstruktor steht unter den Attributen und vor main.",
    "Text beim Erzeugen in Anführungszeichen: \"Bäckerei Schmitz\"."
   ],
   "solution": [
    {
     "t": "code",
     "code": "public Rechnung(int nummer, String kunde, double netto)\n{\n    this.nummer = nummer;\n    this.kunde = kunde;\n    this.netto = netto;\n    this.bezahlt = false;\n}"
    },
    {
     "t": "uml",
     "name": "Rechnung",
     "attrs": [
      "- nummer : int",
      "- kunde : String",
      "- netto : double",
      "- bezahlt : boolean"
     ],
     "meths": [
      "+ Rechnung(nummer : int, kunde : String, netto : double)"
     ],
     "cap": "Klassendiagramm mit Konstruktor"
    }
   ]
  },
  {
   "id": "A4",
   "nr": "4",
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
      "public void Rechnung(int nummer, String kunde, double netto)",
      "{",
      "    nummer = nummer;",
      "    this.kunde = kunde;",
      "    this.netto = netto;",
      "    this.bezahlt = \"nein\";",
      "}",
      "Rechnung r1 = Rechnung(1001, \"Bäckerei Schmitz\", 1030.0);"
     ],
     "errors": {
      "1": "kein void beim Konstruktor",
      "3": "this fehlt",
      "6": "false statt Text",
      "8": "new fehlt"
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
    "Vier Fehler: Kopf, Zuweisung, Datentyp, Erzeugen."
   ],
   "solution": [
    {
     "t": "ul",
     "items": [
      "Zeile 1: ohne `void`",
      "Zeile 3: `this.nummer = nummer;`",
      "Zeile 6: `this.bezahlt = false;`",
      "Zeile 8: `new Rechnung(…)`"
     ]
    }
   ]
  },
  {
   "id": "A5",
   "nr": "5",
   "tier": "standard",
   "title": "Ausgabe vorhersagen",
   "min": 5,
   "afb": "II",
   "vh": [
    1
   ],
   "x": {
    "e": "Was steht im Terminal?",
    "s": "Bestimmen Sie die Ausgabe.",
    "f": "Bestimmen Sie die Ausgabe und begründen Sie sie."
   },
   "blocks": [
    {
     "t": "code",
     "code": "Rechnung r1 = new Rechnung(1001, \"Bäckerei Schmitz\", 1030.0);\nRechnung r2 = new Rechnung(1002, \"Zweirad Brenner\", 637.5);\nr2.netto = 700.0;\nSystem.out.println(r1.netto);\nSystem.out.println(r2.netto);\nSystem.out.println(r1.bezahlt);"
    }
   ],
   "items": [
    {
     "id": "a",
     "type": "predict",
     "q": "Ausgabe:",
     "lines": [
      "1030.0",
      "700.0",
      "false"
     ]
    }
   ],
   "hints": [
    "Zeile 3 ändert nur das Objekt r2."
   ],
   "solution": [
    {
     "t": "out",
     "x": "1030.0\n700.0\nfalse"
    },
    {
     "t": "p",
     "x": "Jedes Objekt hat eigene Attributwerte. Die Änderung an r2 betrifft r1 nicht."
    }
   ]
  },
  {
   "id": "A6",
   "nr": "6",
   "tier": "standard",
   "title": "Das Testprogramm für Herrn Brandt",
   "min": 12,
   "afb": "II",
   "vh": [
    3
   ],
   "pc": true,
   "produkt": true,
   "x": {
    "e": "Schreiben Sie die main-Methode so, wie Herr Brandt testen will: Sie liest einen Nettobetrag ein. Damit macht sie die Rechnung 1001 an die Bäckerei Schmitz. Dazu macht sie die Rechnung 1002 an Zweirad Brenner über 200 Euro. Für beide zeigt sie Nummer, Kunde, Netto und Brutto (auf Cent gerundet).",
    "s": "Schreiben Sie die main-Methode so, wie Herr Brandt testen will: Sie liest einen Nettobetrag ein und erzeugt damit die Rechnung 1001 an die Bäckerei Schmitz. Außerdem erzeugt sie die Rechnung 1002 an Zweirad Brenner über 200 Euro. Für beide zeigt sie Nummer, Kunde, Netto und Brutto (auf Cent gerundet) an.",
    "f": "Implementieren Sie das Testprogramm für die Abnahme: Eingabe eines Nettobetrags, Instanziierung der Rechnungen 1001 (Bäckerei Schmitz, eingegebener Betrag) und 1002 (Zweirad Brenner, 200 €), Ausgabe aller Daten inklusive gerundetem Bruttobetrag."
   },
   "items": [
    {
     "id": "c",
     "type": "code",
     "q": "Ihre Klasse Rechnung:",
     "starter": "",
     "checks": [
      {
       "re": "nextDouble\\s*\\(\\s*\\)",
       "ok": "Nettobetrag wird eingelesen",
       "bad": "Lesen Sie den Nettobetrag mit nextDouble() ein."
      },
      {
       "re": "new\\s+Rechnung\\s*\\([^)]*\\)[\\s\\S]*new\\s+Rechnung\\s*\\(",
       "ok": "zwei Rechnungen erzeugt",
       "bad": "Erzeugen Sie zwei Rechnungen mit new."
      },
      {
       "re": "\\.netto\\s*\\*\\s*1\\.19",
       "ok": "Brutto aus dem Objekt berechnet",
       "bad": "Brutto: r1.netto * 1.19",
       "tip": {
        "e": "Rechnen Sie das Brutto mit dem Netto aus dem Objekt aus. Schreiben Sie dafür den Namen des Objekts, einen Punkt und das Attribut.",
        "s": "Berechnen Sie das Brutto aus dem Nettobetrag, der im Objekt gespeichert ist. Den Wert erreichen Sie über den Namen des Objekts und einen Punkt."
       }
      }
     ],
     "out": "Nettobetrag:\n> 100\nRechnung 1001 an Bäckerei Schmitz\nNetto: 100.0 Euro\nBrutto: 119.0 Euro\nRechnung 1002 an Zweirad Brenner\nNetto: 200.0 Euro\nBrutto: 238.0 Euro"
    }
   ],
   "hints": [
    "Kombinieren Sie das Scanner-Programm aus Lerneinheit E04 mit dem Konstruktor.",
    "Für die Ausgabe: r1.nummer, r1.kunde, r1.netto."
   ],
   "solution": [
    {
     "t": "code",
     "code": "import java.util.Scanner;\n\npublic class Rechnung\n{\n    private int nummer;\n    private String kunde;\n    private double netto;\n    private boolean bezahlt;\n\n    public Rechnung(int nummer, String kunde, double netto)\n    {\n        this.nummer = nummer;\n        this.kunde = kunde;\n        this.netto = netto;\n        this.bezahlt = false;\n    }\n\n    public static void main(String[] args)\n    {\n        Scanner sc = new Scanner(System.in);\n        System.out.println(\"Nettobetrag:\");\n        double eingabe = sc.nextDouble();\n        Rechnung r1 = new Rechnung(1001, \"Bäckerei Schmitz\", eingabe);\n        Rechnung r2 = new Rechnung(1002, \"Zweirad Brenner\", 200.0);\n        System.out.println(\"Rechnung \" + r1.nummer + \" an \" + r1.kunde);\n        System.out.println(\"Netto: \" + r1.netto + \" Euro\");\n        System.out.println(\"Brutto: \" + Math.round(r1.netto * 1.19 * 100) / 100.0 + \" Euro\");\n        System.out.println(\"Rechnung \" + r2.nummer + \" an \" + r2.kunde);\n        System.out.println(\"Netto: \" + r2.netto + \" Euro\");\n        System.out.println(\"Brutto: \" + Math.round(r2.netto * 1.19 * 100) / 100.0 + \" Euro\");\n    }\n}",
     "title": "Rechnung.java",
     "out": "Nettobetrag:\n> 100\nRechnung 1001 an Bäckerei Schmitz\nNetto: 100.0 Euro\nBrutto: 119.0 Euro\nRechnung 1002 an Zweirad Brenner\nNetto: 200.0 Euro\nBrutto: 238.0 Euro"
    }
   ]
  },
  {
   "id": "A7",
   "nr": "7",
   "tier": "experte",
   "title": "Ein zweiter Konstruktor (Überladen)",
   "min": 7,
   "afb": "III",
   "vh": [
    3
   ],
   "x": {
    "e": "Manchmal ist der Betrag noch nicht klar. Schreiben Sie einen zweiten Konstruktor. Er bekommt nur Nummer und Kunde und setzt netto auf 0.0.",
    "s": "Manchmal steht der Betrag einer Rechnung noch nicht fest. Ergänzen Sie einen zweiten Konstruktor, der nur Nummer und Kunde bekommt und netto auf 0.0 setzt.",
    "f": "Überladen Sie den Konstruktor: Eine zweite Variante erhält nur Nummer und Kunde und initialisiert netto mit 0.0."
   },
   "items": [
    {
     "id": "a",
     "type": "open",
     "lbl": "a",
     "q": "Ihr zweiter Konstruktor:"
    },
    {
     "id": "b",
     "type": "open",
     "lbl": "b",
     "q": "Woran erkennt Java, welcher Konstruktor gemeint ist?"
    }
   ],
   "hints": [
    "Zwei Konstruktoren dürfen gleich heißen, wenn ihre Parameter verschieden sind. Das nennt man **Überladen**."
   ],
   "solution": [
    {
     "t": "code",
     "code": "public Rechnung(int nummer, String kunde)\n{\n    this.nummer = nummer;\n    this.kunde = kunde;\n    this.netto = 0.0;\n    this.bezahlt = false;\n}"
    },
    {
     "t": "p",
     "x": "b) An der Anzahl, der Reihenfolge und den Datentypen der Argumente (Signatur). Mehrere Konstruktoren mit verschiedenen Parameterlisten nennt man **überladen**."
    }
   ]
  },
  {
   "id": "A8",
   "nr": "8",
   "tier": "experte",
   "title": "Was passiert ohne this?",
   "min": 5,
   "afb": "III",
   "vh": [
    5
   ],
   "x": {
    "e": "Lesen Sie den Konstruktor.",
    "s": "Untersuchen Sie diesen Konstruktor.",
    "f": "Analysieren Sie den Konstruktor."
   },
   "blocks": [
    {
     "t": "code",
     "code": "public Rechnung(int nummer, String kunde, double netto)\n{\n    nummer = nummer;\n    kunde = kunde;\n    netto = netto;\n}"
    }
   ],
   "items": [
    {
     "id": "a",
     "type": "open",
     "lbl": "a",
     "q": "Welche Werte hat das Objekt nach `new Rechnung(1001, \"Kiosk Ecke\", 50.0)`?"
    },
    {
     "id": "b",
     "type": "open",
     "lbl": "b",
     "q": "Erklären Sie, warum."
    }
   ],
   "hints": [
    "Ohne this meint Java mit nummer den Parameter, nicht das Attribut."
   ],
   "solution": [
    {
     "t": "p",
     "x": "a) nummer 0, kunde null, netto 0.0, bezahlt false. b) Ohne this wird der Parameter sich selbst zugewiesen (er verdeckt das Attribut); die Attribute behalten ihre Standardwerte."
    }
   ]
  }
 ],
 "quiz": [
  {
   "type": "mc",
   "q": "Wie heißt der Konstruktor der Klasse Rechnung?",
   "opts": [
    "Rechnung",
    "new",
    "konstruktor",
    "main"
   ],
   "a": [
    0
   ],
   "expl": "Gleicher Name wie die Klasse."
  },
  {
   "type": "mc",
   "q": "Was steht vor dem Namen eines Konstruktors?",
   "opts": [
    "nur public",
    "public void",
    "public static",
    "public int"
   ],
   "a": [
    0
   ],
   "expl": "Ein Konstruktor hat keinen Rückgabetyp."
  },
  {
   "type": "mc",
   "q": "Was macht `new Rechnung(1004, \"Getränke Quelle\", 300.0)`?",
   "opts": [
    "Es erzeugt ein neues Objekt mit diesen Werten.",
    "Es ändert die Klasse.",
    "Es gibt die Rechnung aus.",
    "Es löscht Rechnung 1004."
   ],
   "a": [
    0
   ],
   "expl": "new erzeugt ein Objekt und ruft den Konstruktor auf."
  },
  {
   "type": "mc",
   "q": "Wozu dient `this.netto = netto;`?",
   "opts": [
    "Der Parameter wird im Attribut gespeichert.",
    "netto wird verdoppelt.",
    "netto wird ausgegeben.",
    "Es ist ein Vergleich."
   ],
   "a": [
    0
   ],
   "expl": "this.netto ist das Attribut."
  }
 ],
 "reflexion": {
  "q": "Herr Brandt fragt: „Warum ist es mit dem Konstruktor sicherer als vorher?“ Antworten Sie ihm.",
  "a": "Weil jede Rechnung schon beim Erzeugen alle Werte bekommt und automatisch als nicht bezahlt startet. Man kann nichts mehr vergessen."
 },
 "eigen": true,
 "bild": {
  "id": "IMG-12.1-E05-01",
  "alt": "Eine Stempelmaschine mit einem Bauplan an der Seite presst aus leeren Formularen zwei verschiedene, ausgefüllte Rechnungen (Konstruktor erzeugt Objekte).",
  "prompt": "Flache Vektor-Illustration im freundlichen Lehrbuchstil, Pastellfarben (Gelb #FFF1A8, Hellblau #CFE3FF, Mintgrün #D3F2D9, Rosa #FFD6E2) mit Akzenten in Dunkelblau #2B3A8F, klare dunkle Konturen, leicht verspielt, heller Hintergrund (#FBFAF6). Ort: das helle Büro der wheresoft GmbH, eines kleinen Softwarehauses. Personen jugendlich bis jung erwachsen, divers, freundlich. Motiv: Eine Stempelmaschine mit einem Bauplan an der Seite presst aus leeren Formularen zwei verschiedene, ausgefüllte Rechnungen (Konstruktor erzeugt Objekte). Kein Text, keine Buchstaben, keine Ziffern, keine Logos im Bild.",
  "format": "16:9, mindestens 1600 × 900 Pixel"
 }
};
