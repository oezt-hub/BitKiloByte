/* 12.1-E07 (erzeugt mit tools/reihen/r2.js) */
window.CONTENT = window.CONTENT || {};
window.CONTENT["12.1-E07"] = {
 "situation": "Frau Roth will jedes Bonuskonto gleich angezeigt sehen.",
 "ziel": {
  "e": "Am Ende der Lerneinheit können Sie eine Methode schreiben, die ein Bonuskonto anzeigt. Sie können die Methode an einem Objekt aufrufen.",
  "s": "Am Ende der Lerneinheit können Sie Methoden ohne Parameter schreiben, sie an Objekten aufrufen und den Ablauf von Methodenaufrufen verfolgen."
 },
 "ichkann": [
  "Ich kann die Teile eines [[Methodenkopf|Methodenkopfs]] benennen.",
  "Ich kann eine Methode an einem Objekt aufrufen: `k1.anzeigen();`",
  "Ich kann sagen, was eine Methode am Objekt verändert."
 ],
 "begriffe": [
  "Methode",
  "Methodenkopf",
  "Objekt",
  "Konstruktor"
 ],
 "bild": {
  "id": "IMG-12.1-E07-01",
  "alt": "Eine Werkbank mit gleichen Werkzeugkästen.",
  "prompt": "Flache Vektor-Illustration im freundlichen Lehrbuchstil, Pastellfarben (Gelb #FFF1A8, Hellblau #CFE3FF, Mintgrün #D3F2D9, Rosa #FFD6E2) mit Akzenten in Dunkelblau #2B3A8F, klare dunkle Konturen, leicht verspielt, heller Hintergrund (#FBFAF6). Ort: das helle Büro der wheresoft GmbH, eines kleinen Softwarehauses. Personen jugendlich bis jung erwachsen, divers, freundlich. Motiv: Eine Werkbank mit gleichen Werkzeugkästen. Ein Roboterarm holt immer wieder denselben Kasten mit einem Listen-Symbol (Menü) heraus, statt alles neu zu bauen. Kein Text, keine Buchstaben, keine Ziffern, keine Logos im Bild.",
  "format": "16:9, mindestens 1600 × 900 Pixel",
  "cap": "Frau Roths Kontenliste: Jede Zeile von Hand. Geht das auch anders?"
 },
 "einstieg": [
  {
   "id": "a",
   "type": "mc",
   "lbl": "a",
   "q": {
    "e": "Was macht ein Konstruktor?",
    "s": "Welche Aufgabe hat ein Konstruktor?",
    "f": "Welche Aufgabe hat ein Konstruktor?"
   },
   "opts": [
    "Er setzt beim Erzeugen die Startwerte.",
    "Er zeigt das Objekt an.",
    "Er löscht das Objekt."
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
    "e": "Frau Roth schreibt jede Zeile der Kontenliste von Hand. Was kann dabei schiefgehen?",
    "s": "Frau Roth tippt jede Zeile der Kontenübersicht von Hand ab. Was kann dabei schiefgehen?",
    "f": "Frau Roth tippt jede Zeile der Kontenübersicht von Hand ab. Was kann dabei schiefgehen?"
   }
  }
 ],
 "einstiegLsg": [
  {
   "t": "ul",
   "items": [
    "a) Er setzt beim Erzeugen die Startwerte.",
    "b) Jede Zeile sieht anders aus, und beim Abtippen entstehen Fehler – zum Beispiel 430 statt 340 Punkte."
   ]
  }
 ],
 "info": [
  {
   "title": "Was ist eine Methode?",
   "blocks": [
    {
     "t": "p",
     "x": {
      "e": "Eine **Methode** ist eine Fähigkeit eines Objekts. Hier: Das Konto zeigt sich an.",
      "s": "Eine **Methode** ist eine Fähigkeit, die jedes Objekt einer Klasse hat. Die Klasse `Bonuskonto` bekommt die Methode `anzeigen()`.",
      "f": "Eine **Methode** ist eine Fähigkeit, die jedes Objekt einer Klasse hat. Die Klasse `Bonuskonto` bekommt die Methode `anzeigen()`."
     }
    },
    {
     "t": "code",
     "code": "public class Bonuskonto\n{\n    private String kunde;\n    private int punkte;\n\n    public Bonuskonto(String kunde, int punkte)\n    {\n        this.kunde = kunde;\n        this.punkte = punkte;\n    }\n\n    public void anzeigen()\n    {\n        System.out.println(kunde + \": \" + punkte + \" Punkte\");\n    }\n}",
     "title": "Bonuskonto.java"
    },
    {
     "t": "table",
     "head": [
      "**Teil**",
      "**Bedeutung**"
     ],
     "rows": [
      [
       "`public`",
       "von außen aufrufbar"
      ],
      [
       "`void`",
       "gibt nichts zurück"
      ],
      [
       "`anzeigen`",
       "der Name, ein Verb"
      ],
      [
       "`()`",
       "braucht keine Werte von außen"
      ],
      [
       "`{ … }`",
       "der Rumpf mit den Anweisungen"
      ]
     ]
    },
    {
     "t": "box",
     "kind": "merke",
     "x": {
      "e": "Eine Methode hat einen **Kopf** und einen **Rumpf**. Der Name ist ein Verb. Die Methode benutzt die Attribute ihres eigenen Objekts.",
      "s": "Eine Methode besteht aus **Methodenkopf** und **Rumpf**. Methodennamen sind Verben. In der Methode benutzt man die Attribute des eigenen Objekts direkt.",
      "f": "Eine Methode besteht aus **Methodenkopf** und **Rumpf**. Methodennamen sind Verben. In der Methode benutzt man die Attribute des eigenen Objekts direkt."
     }
    }
   ]
  },
  {
   "title": "Eine Methode am Objekt aufrufen",
   "blocks": [
    {
     "t": "anim",
     "kind": "java",
     "title": "Was passiert bei k1.anzeigen()?",
     "files": [
      {
       "name": "BonusTest.java – main",
       "code": "public class BonusTest\n{\n    public static void main(String[] args)\n    {\n        Bonuskonto k1 = new Bonuskonto(\"Zweirad Brenner\", 340);\n        Bonuskonto k2 = new Bonuskonto(\"Café Morgenrot\", 120);\n        k1.anzeigen();\n        k2.anzeigen();\n    }\n}"
      },
      {
       "name": "Bonuskonto.java – Methode anzeigen",
       "code": "public void anzeigen()\n{\n    System.out.println(kunde + \": \" + punkte + \" Punkte\");\n}"
      }
     ],
     "objs": [
      {
       "name": "k1",
       "cls": "Bonuskonto",
       "attrs": [
        [
         "kunde",
         "\"Zweirad Brenner\""
        ],
        [
         "punkte",
         "340"
        ]
       ]
      },
      {
       "name": "k2",
       "cls": "Bonuskonto",
       "attrs": [
        [
         "kunde",
         "\"Café Morgenrot\""
        ],
        [
         "punkte",
         "120"
        ]
       ]
      }
     ],
     "outs": [
      "Zweirad Brenner: 340 Punkte",
      "Café Morgenrot: 120 Punkte"
     ],
     "steps": [
      {
       "f": 0,
       "l": 4,
       "o": 1,
       "x": {
        "e": "`new` baut das erste Konto. Es heißt k1 und speichert Kunde und Punkte.",
        "s": "`new` erzeugt das Objekt k1 mit seinen eigenen Attributwerten: Zweirad Brenner, 340 Punkte.",
        "f": "`new` erzeugt das Objekt k1 mit seinen eigenen Attributwerten: Zweirad Brenner, 340 Punkte."
       }
      },
      {
       "f": 0,
       "l": 5,
       "o": 2,
       "x": {
        "e": "Ein zweites Konto entsteht: k2. Es hat eigene Werte.",
        "s": "Ein zweites Objekt k2 entsteht – nach demselben Bauplan, aber mit eigenen Werten.",
        "f": "Ein zweites Objekt k2 entsteht – nach demselben Bauplan, aber mit eigenen Werten."
       }
      },
      {
       "f": 0,
       "l": 6,
       "o": 2,
       "a": "k1",
       "x": {
        "e": "`k1.anzeigen();` heißt: Konto k1, zeig dich an!",
        "s": "`k1.anzeigen();` ruft die Methode anzeigen am Objekt k1 auf.",
        "f": "`k1.anzeigen();` ruft die Methode anzeigen am Objekt k1 auf."
       }
      },
      {
       "f": 1,
       "l": 2,
       "o": 2,
       "a": "k1",
       "at": [
        "kunde",
        "punkte"
       ],
       "out": 1,
       "x": {
        "e": "Java springt in die Methode. Sie nimmt die Werte von k1 und schreibt die Zeile.",
        "s": "Java springt in die Methode. `kunde` und `punkte` sind jetzt die Attribute von k1 – die Zeile erscheint im Terminal.",
        "f": "Java springt in die Methode. `kunde` und `punkte` sind jetzt die Attribute von k1 – die Zeile erscheint im Terminal."
       }
      },
      {
       "f": 0,
       "l": 7,
       "o": 2,
       "a": "k2",
       "out": 1,
       "x": {
        "e": "Zurück in main. Jetzt ist k2 dran.",
        "s": "Danach geht es in main weiter: `k2.anzeigen();`",
        "f": "Danach geht es in main weiter: `k2.anzeigen();`"
       }
      },
      {
       "f": 1,
       "l": 2,
       "o": 2,
       "a": "k2",
       "at": [
        "kunde",
        "punkte"
       ],
       "out": 2,
       "x": {
        "e": "Dieselbe Methode, jetzt mit den Werten von k2. Die Zeile sieht genauso aus.",
        "s": "Dieselbe Methode arbeitet jetzt mit den Attributen von k2 – das Format ist wieder genau gleich.",
        "f": "Dieselbe Methode arbeitet jetzt mit den Attributen von k2 – das Format ist wieder genau gleich."
       }
      },
      {
       "f": 0,
       "l": 8,
       "o": 2,
       "out": 2,
       "x": {
        "e": "Fertig. Die Methode steht nur einmal im Code. Jedes Konto zeigt sich gleich an.",
        "s": "Ergebnis: Das Format steht nur an einer Stelle. Jedes Objekt zeigt mit derselben Methode seine eigenen Werte.",
        "f": "Ergebnis: Das Format steht nur an einer Stelle. Jedes Objekt zeigt mit derselben Methode seine eigenen Werte."
       }
      }
     ]
    },
    {
     "t": "code",
     "code": "public class BonusTest\n{\n    public static void main(String[] args)\n    {\n        Bonuskonto k1 = new Bonuskonto(\"Zweirad Brenner\", 340);\n        Bonuskonto k2 = new Bonuskonto(\"Café Morgenrot\", 120);\n        k1.anzeigen();\n        k2.anzeigen();\n    }\n}",
     "title": "BonusTest.java",
     "out": "Zweirad Brenner: 340 Punkte\nCafé Morgenrot: 120 Punkte"
    },
    {
     "t": "box",
     "kind": "achtung",
     "x": {
      "e": "Ohne Objekt geht es nicht: `anzeigen();` allein in main kennt Java nicht. Richtig ist `k1.anzeigen();`",
      "s": "Ein Aufruf in main braucht immer ein Objekt und Klammern: `k1.anzeigen();` – nicht `anzeigen();` und nicht `k1.anzeigen;`",
      "f": "Ein Aufruf in main braucht immer ein Objekt und Klammern: `k1.anzeigen();` – nicht `anzeigen();` und nicht `k1.anzeigen;`"
     }
    },
    {
     "t": "box",
     "kind": "tipp",
     "x": "In ByteBach: Klicken Sie beim Beispiel auf **▶ Ausprobieren** und dann auf **▶ Ausführen**."
    }
   ]
  },
  {
   "title": "Eine Methode kann Attribute ändern",
   "blocks": [
    {
     "t": "p",
     "x": {
      "e": "Neue Kunden bekommen 50 Punkte. Die Methode `willkommensbonusGeben()` erhöht dafür `punkte`.",
      "s": "Jedes neue Konto bekommt 50 Willkommenspunkte: `willkommensbonusGeben()` erhöht das Attribut `punkte` des Objekts, an dem sie aufgerufen wird.",
      "f": "Jedes neue Konto bekommt 50 Willkommenspunkte: `willkommensbonusGeben()` erhöht das Attribut `punkte` des Objekts, an dem sie aufgerufen wird."
     }
    },
    {
     "t": "code",
     "code": "\n    public void willkommensbonusGeben()\n    {\n        punkte = punkte + 50;\n    }\n",
     "title": "weitere Methode in Bonuskonto"
    },
    {
     "t": "code",
     "code": "Bonuskonto k3 = new Bonuskonto(\"Blumenhaus Thelen\", 0);\nk3.willkommensbonusGeben();\nk3.anzeigen();",
     "title": "in main",
     "out": "Blumenhaus Thelen: 50 Punkte"
    },
    {
     "t": "p",
     "x": {
      "e": "Die Reihenfolge zählt: erst buchen, dann anzeigen.",
      "s": "Die Aufrufe laufen von oben nach unten: erst buchen, dann anzeigen.",
      "f": "Die Aufrufe laufen von oben nach unten: erst buchen, dann anzeigen."
     }
    },
    {
     "t": "uml",
     "name": "Bonuskonto",
     "attrs": [
      "- kunde : String",
      "- punkte : int"
     ],
     "meths": [
      "+ Bonuskonto(kunde : String, punkte : int)",
      "+ anzeigen() : void",
      "+ willkommensbonusGeben() : void"
     ],
     "cap": "Klasse Bonuskonto nach dieser Lerneinheit"
    }
   ]
  }
 ],
 "aufgaben": [
  {
   "id": "A1",
   "nr": "1",
   "tier": "basis",
   "title": "Den Methodenkopf lesen",
   "min": 3,
   "afb": "I",
   "vh": [
    1
   ],
   "x": {
    "e": "Ziehen Sie jede Bedeutung zum passenden Teil von `public void anzeigen()`.",
    "s": "Ordnen Sie jedem Teil des Methodenkopfs `public void anzeigen()` seine Bedeutung zu.",
    "f": "Ordnen Sie jedem Teil des Methodenkopfs `public void anzeigen()` seine Bedeutung zu."
   },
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
       "label": "`public`",
       "want": [
        "Andere Klassen dürfen die Methode aufrufen."
       ],
       "one": true
      },
      {
       "id": "z1",
       "label": "`void`",
       "want": [
        "Die Methode gibt nichts zurück."
       ],
       "one": true
      },
      {
       "id": "z2",
       "label": "`anzeigen`",
       "want": [
        "der Name der Methode, ein Verb"
       ],
       "one": true
      },
      {
       "id": "z3",
       "label": "`()`",
       "want": [
        "Die Methode braucht keine Werte von außen."
       ],
       "one": true
      }
     ],
     "cards": [
      {
       "id": "c0",
       "x": "Andere Klassen dürfen die Methode aufrufen.",
       "code": false,
       "why": "public sagt, wer die Methode benutzen darf."
      },
      {
       "id": "c1",
       "x": "Die Methode gibt nichts zurück.",
       "code": false,
       "why": "void heißt: kein Ergebnis zurück."
      },
      {
       "id": "c2",
       "x": "der Name der Methode, ein Verb",
       "code": false
      },
      {
       "id": "c3",
       "x": "Die Methode braucht keine Werte von außen.",
       "code": false,
       "why": "Leere Klammern: Es wird nichts mitgegeben."
      },
      {
       "id": "d0",
       "x": "Die Methode erzeugt ein neues Objekt.",
       "code": false,
       "why": "Neue Objekte erzeugt `new` mit dem Konstruktor, nicht eine Methode wie anzeigen()."
      }
     ]
    }
   ],
   "tips": [
    "Schauen Sie in die Tabelle im ersten Informationsabschnitt.",
    "`public` → Andere Klassen dürfen die Methode aufrufen. `anzeigen` → der Name. Jetzt fehlen noch `void` und `()`.",
    "Nur `void` ist noch offen: Liefert `anzeigen()` ein Ergebnis zurück – oder tut sie nur etwas?"
   ],
   "solution": [
    {
     "t": "ul",
     "items": [
      "`public`: Andere Klassen dürfen die Methode aufrufen.",
      "`void`: Die Methode gibt nichts zurück.",
      "`anzeigen`: der Name der Methode, ein Verb",
      "`()`: Die Methode braucht keine Werte von außen."
     ]
    }
   ]
  },
  {
   "id": "A2",
   "nr": "2",
   "tier": "basis",
   "title": "Die Methode anzeigen() zusammensetzen",
   "min": 5,
   "afb": "I",
   "vh": [
    3
   ],
   "x": {
    "e": "Bauen Sie die Methode `anzeigen()` aus den Bausteinen. Drei Bausteine passen nicht.",
    "s": "Setzen Sie die Methode `anzeigen()` aus den Bausteinen zusammen. Drei Bausteine sind Ablenker.",
    "f": "Setzen Sie die Methode `anzeigen()` aus den Bausteinen zusammen. Drei Bausteine sind Ablenker."
   },
   "items": [
    {
     "id": "a",
     "type": "dd",
     "lbl": null,
     "q": null,
     "lay": "order",
     "zones": [
      {
       "id": "z",
       "label": "Methode in der Klasse Bonuskonto",
       "head": "public class Bonuskonto\n{\n    private String kunde;\n    private int punkte;\n    // … Konstruktor …\n",
       "foot": "}",
       "want": [
        "public void anzeigen()",
        "{",
        "    System.out.println(kunde + \": \" + punkte + \" Punkte\");",
        "}"
       ],
       "ord": true,
       "ph": "Bausteine hierher ziehen"
      }
     ],
     "cards": [
      {
       "id": "p0",
       "x": "public void anzeigen()"
      },
      {
       "id": "p1",
       "x": "{"
      },
      {
       "id": "p2",
       "x": "    System.out.println(kunde + \": \" + punkte + \" Punkte\");"
      },
      {
       "id": "p3",
       "x": "}"
      },
      {
       "id": "d0",
       "x": "public anzeigen()",
       "why": "Im Methodenkopf fehlt der Rückgabetyp. Eine Methode, die nichts zurückgibt, hat `void`."
      },
      {
       "id": "d1",
       "x": "    System.out.println(\"kunde: punkte Punkte\");",
       "why": "In Anführungszeichen steht fester Text. Dann erscheint immer „kunde: punkte Punkte“ statt der Werte des Objekts."
      },
      {
       "id": "d2",
       "x": "public void anzeigen();",
       "why": "Nach dem Methodenkopf steht kein Semikolon. Danach folgt der Rumpf in geschweiften Klammern."
      }
     ]
    }
   ],
   "tips": [
    "Eine Methode besteht aus Kopf und Rumpf. Der Rumpf steht in geschweiften Klammern.",
    [
     {
      "t": "p",
      "x": "Das Gerüst:"
     },
     {
      "t": "code",
      "code": "public ___ anzeigen()\n{\n    System.out.println(___);\n}"
     }
    ],
    [
     {
      "t": "p",
      "x": "Fast fertig. Welcher println-Baustein zeigt die Werte des Objekts?"
     },
     {
      "t": "code",
      "code": "public void anzeigen()\n{\n    System.out.println(___);\n}"
     }
    ]
   ],
   "solution": [
    {
     "t": "code",
     "code": "public void anzeigen()\n{\n    System.out.println(kunde + \": \" + punkte + \" Punkte\");\n}"
    }
   ]
  },
  {
   "id": "A3",
   "nr": "3",
   "tier": "basis",
   "title": "Wo steht der Aufruf?",
   "min": 5,
   "afb": "I",
   "vh": [
    3
   ],
   "x": {
    "e": "Frau Roth will das Konto von Zweirad Brenner sehen. Ziehen Sie die passenden Zeilen in main. Achten Sie auf die Reihenfolge.",
    "s": "Frau Roth möchte das Konto von Zweirad Brenner sehen. Ziehen Sie die passenden Anweisungen in die main-Methode – in der richtigen Reihenfolge.",
    "f": "Frau Roth möchte das Konto von Zweirad Brenner sehen. Ziehen Sie die passenden Anweisungen in die main-Methode – in der richtigen Reihenfolge."
   },
   "items": [
    {
     "id": "a",
     "type": "dd",
     "lbl": null,
     "q": null,
     "lay": "nest",
     "zones": [
      {
       "id": "main",
       "label": "main-Methode",
       "want": [
        "Bonuskonto k1 = new Bonuskonto(\"Zweirad Brenner\", 340);",
        "k1.anzeigen();"
       ],
       "ord": true,
       "ordWhy": "Erst muss das Objekt erzeugt werden, dann kann es sich anzeigen.",
       "ph": "Anweisungen hierher ziehen"
      }
     ],
     "cards": [
      {
       "id": "c1",
       "x": "Bonuskonto k1 = new Bonuskonto(\"Zweirad Brenner\", 340);"
      },
      {
       "id": "c2",
       "x": "k1.anzeigen();"
      },
      {
       "id": "d1",
       "x": "anzeigen();",
       "why": "Ohne Objekt weiß Java nicht, welches Konto sich anzeigen soll. Richtig: `k1.anzeigen();`"
      },
      {
       "id": "d2",
       "x": "Bonuskonto.anzeigen();",
       "why": "Die Methode gehört zu einem Objekt, nicht zur Klasse. Richtig: `k1.anzeigen();`"
      },
      {
       "id": "d3",
       "x": "public void anzeigen()",
       "why": "Das ist ein Methodenkopf. Er steht in der Klasse Bonuskonto, nicht in main."
      }
     ],
     "frame": {
      "cls": "datei",
      "label": "Datei BonusTest.java",
      "kids": [
       {
        "cls": "klasse",
        "head": "public class BonusTest\n{",
        "foot": "}",
        "kids": [
         {
          "cls": "methode",
          "head": "public static void main(String[] args)\n{",
          "foot": "}",
          "kids": [
           {
            "zone": "main"
           }
          ]
         }
        ]
       }
      ]
     }
    }
   ],
   "tips": [
    "Zuerst braucht main ein Objekt. Erst dann kann dieses Objekt etwas tun.",
    [
     {
      "t": "p",
      "x": "Das Gerüst:"
     },
     {
      "t": "code",
      "code": "Bonuskonto k1 = new Bonuskonto(___, ___);\n___.anzeigen();"
     }
    ],
    [
     {
      "t": "p",
      "x": "Die erste Zeile steht schon. Welcher Aufruf folgt?"
     },
     {
      "t": "code",
      "code": "Bonuskonto k1 = new Bonuskonto(\"Zweirad Brenner\", 340);\n___"
     }
    ]
   ],
   "solution": [
    {
     "t": "code",
     "code": "Bonuskonto k1 = new Bonuskonto(\"Zweirad Brenner\", 340);\nk1.anzeigen();",
     "title": "in main",
     "out": "Zweirad Brenner: 340 Punkte"
    }
   ]
  },
  {
   "id": "A4",
   "nr": "4",
   "tier": "basis",
   "title": "Die Klasse Bonuskonto schreiben",
   "min": 10,
   "afb": "I",
   "vh": [
    3
   ],
   "pc": true,
   "produkt": true,
   "x": {
    "e": "Schreiben Sie im Code-Fenster die Klasse `Bonuskonto` mit Attributen, Konstruktor und `anzeigen()`. Klicken Sie dann auf **🔍 Code prüfen**. ByteBach erzeugt ein Konto und ruft `anzeigen()` auf.",
    "s": "Schreiben Sie im Code-Fenster die Klasse `Bonuskonto` aus der Information (Attribute, Konstruktor, `anzeigen()`). Mit **🔍 Code prüfen** erzeugt ByteBach ein Konto und ruft `anzeigen()` am Objekt auf.",
    "f": "Schreiben Sie im Code-Fenster die Klasse `Bonuskonto` aus der Information (Attribute, Konstruktor, `anzeigen()`). Mit **🔍 Code prüfen** erzeugt ByteBach ein Konto und ruft `anzeigen()` am Objekt auf."
   },
   "items": [
    {
     "id": "c",
     "type": "code",
     "q": "Ihre Klasse Bonuskonto:",
     "starter": "",
     "checks": [
      {
       "re": "public\\s+class\\s+Bonuskonto\\b",
       "ok": "Klasse Bonuskonto",
       "bad": "Klassenkopf: public class Bonuskonto",
       "tip": {
        "e": "Der Kopf der Klasse stimmt noch nicht. Die Klasse ist öffentlich. Sie heißt Bonuskonto.",
        "s": "Der Klassenkopf fehlt oder passt nicht. Die Klasse ist öffentlich und heißt genau Bonuskonto."
       }
      },
      {
       "re": "public\\s+Bonuskonto\\s*\\(\\s*String\\s+\\w+\\s*,\\s*int\\s+\\w+\\s*\\)",
       "ok": "Konstruktor richtig",
       "bad": "Konstruktor: public Bonuskonto(String kunde, int punkte)",
       "tip": {
        "e": "Der Konstruktor stimmt noch nicht. Er heißt wie die Klasse. Er bekommt erst den Kunden als Text, dann die Punkte als ganze Zahl.",
        "s": "Der Konstruktor passt noch nicht. Er heißt wie die Klasse und bekommt zuerst den Kunden als Text, dann die Punkte als ganze Zahl."
       }
      },
      {
       "re": "public\\s+void\\s+anzeigen\\s*\\(\\s*\\)",
       "ok": "Methode anzeigen()",
       "bad": "Methodenkopf: public void anzeigen()",
       "tip": {
        "e": "Die Methode anzeigen fehlt oder ihr Kopf stimmt nicht. Sie ist öffentlich. Sie gibt nichts zurück und bekommt nichts.",
        "s": "Die Methode anzeigen fehlt oder ihr Kopf passt nicht. Sie ist öffentlich, gibt nichts zurück und hat keine Parameter."
       }
      },
      {
       "re": "println\\s*\\(\\s*kunde\\s*\\+",
       "ok": "Ausgabe beginnt mit dem Kunden",
       "bad": "Ausgabe: kunde + \": \" + punkte + \" Punkte\"",
       "tip": {
        "e": "Die Ausgabe soll mit dem Kunden beginnen. Dann kommen ein Doppelpunkt, die Punkte und das Wort Punkte.",
        "s": "Die Ausgabe in anzeigen beginnt noch nicht mit dem Kunden. Danach folgen ein Doppelpunkt, die Punktzahl und das Wort Punkte."
       }
      }
     ],
     "fb": [
      [
       "public\\s+anzeigen\\s*\\(",
       "Im Methodenkopf fehlt `void`."
      ],
      [
       "println\\s*\\(\\s*\"kunde",
       "In Anführungszeichen steht fester Text. Schreiben Sie `kunde` ohne Anführungszeichen, dann erscheint der Wert des Objekts."
      ],
      [
       "anzeigen\\s*\\(\\s*\\)\\s*;\\s*\\n\\s*\\{",
       "Nach `public void anzeigen()` steht kein Semikolon."
      ]
     ]
    },
    {
     "id": "d",
     "type": "probe",
     "q": "ByteBach testet Ihren Code:",
     "tests": [
      {
       "t": "Das Konto „Zweirad Brenner“ mit 340 Punkten lässt sich erzeugen.",
       "code": "Bonuskonto k = new Bonuskonto(\"Zweirad Brenner\", 340);",
       "objs": {
        "k": {
         "kunde": "Zweirad Brenner",
         "punkte": 340
        }
       }
      },
      {
       "t": "`anzeigen()` zeigt: Zweirad Brenner: 340 Punkte",
       "code": "Bonuskonto k = new Bonuskonto(\"Zweirad Brenner\", 340);\nk.anzeigen();",
       "expect": "Zweirad Brenner: 340 Punkte"
      }
     ]
    }
   ],
   "tips": [
    "Attribute und Konstruktor stehen in der Information. Die Methode kommt unter den Konstruktor, vor die letzte Klammer.",
    [
     {
      "t": "p",
      "x": "Das Gerüst:"
     },
     {
      "t": "code",
      "code": "public class Bonuskonto\n{\n    private String kunde;\n    private int punkte;\n\n    public Bonuskonto(String kunde, int punkte)\n    {\n        this.kunde = kunde;\n        this.punkte = punkte;\n    }\n\n    public void anzeigen()\n    {\n        ___\n    }\n}"
     }
    ],
    [
     {
      "t": "p",
      "x": "Nur noch die Ausgabe fehlt. Sie setzt Text und Attribute mit + zusammen:"
     },
     {
      "t": "code",
      "code": "System.out.println(___ + \": \" + ___ + \" Punkte\");"
     }
    ]
   ],
   "tip3s": [
    {
     "t": "p",
     "x": "Nur noch die Ausgabe fehlt. Sie verbindet die beiden Attribute mit festem Text, zum Beispiel „: “ und „ Punkte“."
    }
   ],
   "solution": [
    {
     "t": "code",
     "code": "public class Bonuskonto\n{\n    private String kunde;\n    private int punkte;\n\n    public Bonuskonto(String kunde, int punkte)\n    {\n        this.kunde = kunde;\n        this.punkte = punkte;\n    }\n\n    public void anzeigen()\n    {\n        System.out.println(kunde + \": \" + punkte + \" Punkte\");\n    }\n}"
    }
   ]
  },
  {
   "id": "A5",
   "nr": "5",
   "tier": "standard",
   "title": "Ablauf verfolgen: der Willkommensbonus",
   "min": 6,
   "afb": "II",
   "vh": [
    1
   ],
   "x": {
    "e": "Was steht im Terminal? Schreiben Sie jede Zeile auf.",
    "s": "Notieren Sie die Ausgabe Zeile für Zeile.",
    "f": "Notieren Sie die Ausgabe Zeile für Zeile."
   },
   "blocks": [
    {
     "t": "code",
     "code": "public void willkommensbonusGeben()\n    {\n        punkte = punkte + 50;\n    }",
     "title": "in Bonuskonto"
    },
    {
     "t": "code",
     "code": "Bonuskonto k = new Bonuskonto(\"Café Morgenrot\", 120);\nk.anzeigen();\nk.willkommensbonusGeben();\nk.anzeigen();",
     "title": "in main"
    }
   ],
   "items": [
    {
     "id": "a",
     "type": "predict",
     "q": "Ausgabe:",
     "lines": [
      "Café Morgenrot: 120 Punkte",
      "Café Morgenrot: 170 Punkte"
     ],
     "fb": [
      [
       "120 Punkte\\s*\\n.*120 Punkte",
       "willkommensbonusGeben() ändert das Attribut punkte. Beim zweiten anzeigen() sind es 50 Punkte mehr."
      ],
      [
       "^\\s*Café Morgenrot: 170",
       "Beim ersten anzeigen() ist der Bonus noch nicht gebucht. Die Aufrufe laufen von oben nach unten."
      ],
      [
       "Punkte[^\\n]*\\n[^\\n]*Punkte[^\\n]*\\n\\s*\\S",
       "Es gibt nur zwei Ausgaben: willkommensbonusGeben() gibt selbst nichts aus."
      ]
     ]
    }
   ],
   "tips": [
    "Gehen Sie die vier Zeilen in main von oben nach unten durch. Nur anzeigen() schreibt etwas ins Terminal.",
    "Zeile 1 erzeugt das Konto mit 120 Punkten. Zeile 2 gibt aus: `Café Morgenrot: 120 Punkte`. Was macht Zeile 3 mit den Punkten?",
    "Erste Ausgabe: `Café Morgenrot: 120 Punkte`. Nach willkommensbonusGeben() hat das Konto 120 + 50 Punkte. Wie lautet die zweite Ausgabe?"
   ],
   "solution": [
    {
     "t": "out",
     "x": "Café Morgenrot: 120 Punkte\nCafé Morgenrot: 170 Punkte"
    }
   ]
  },
  {
   "id": "A6",
   "nr": "6",
   "tier": "standard",
   "title": "Die Kontenübersicht für Frau Roth",
   "min": 12,
   "afb": "II",
   "vh": [
    3
   ],
   "pc": true,
   "produkt": true,
   "x": {
    "e": "Nehmen Sie die Klasse Bonuskonto aus der Information oder aus Aufgabe 4. Ergänzen Sie die Methode `willkommensbonusGeben()`. Schreiben Sie dann `BonusTest`: drei Konten (Zweirad Brenner 340, Café Morgenrot 120, Blumenhaus Thelen 0). Blumenhaus Thelen ist neu und bekommt den Bonus. Dann zeigen sich alle drei an.",
    "s": "Ergänzen Sie `willkommensbonusGeben()` in der Klasse Bonuskonto (aus der Information oder aus Aufgabe 4). Schreiben Sie dann die Klasse `BonusTest`: Sie erzeugt die Konten Zweirad Brenner (340), Café Morgenrot (120) und Blumenhaus Thelen (0), bucht für den Neukunden Blumenhaus Thelen den Willkommensbonus und zeigt alle drei Konten an.",
    "f": "Ergänzen Sie `willkommensbonusGeben()` in der Klasse Bonuskonto (aus der Information oder aus Aufgabe 4). Schreiben Sie dann die Klasse `BonusTest`: Sie erzeugt die Konten Zweirad Brenner (340), Café Morgenrot (120) und Blumenhaus Thelen (0), bucht für den Neukunden Blumenhaus Thelen den Willkommensbonus und zeigt alle drei Konten an."
   },
   "items": [
    {
     "id": "c",
     "type": "code",
     "q": "Ihre Klasse BonusTest:",
     "starter": "",
     "checks": [
      {
       "re": "new\\s+Bonuskonto\\s*\\([^)]*\\)[\\s\\S]*new\\s+Bonuskonto\\s*\\([^)]*\\)[\\s\\S]*new\\s+Bonuskonto",
       "ok": "drei Konten erzeugt",
       "bad": "Erzeugen Sie drei Konten mit new."
      },
      {
       "re": "\\w+\\.willkommensbonusGeben\\s*\\(\\s*\\)\\s*;",
       "ok": "Bonus am Objekt gebucht",
       "bad": "Aufruf: k3.willkommensbonusGeben();",
       "tip": {
        "e": "Der Bonus wird noch nicht gebucht. Rufen Sie die Methode für den Bonus am richtigen Konto auf.",
        "s": "Der Willkommensbonus wird noch nicht gebucht. Rufen Sie die Methode an dem Konto auf, das den Bonus bekommen soll."
       }
      },
      {
       "re": "\\w+\\.anzeigen\\s*\\(\\s*\\)\\s*;[\\s\\S]*\\w+\\.anzeigen\\s*\\(\\s*\\)\\s*;[\\s\\S]*\\w+\\.anzeigen\\s*\\(\\s*\\)\\s*;",
       "ok": "drei Konten angezeigt",
       "bad": "Jedes Konto ruft anzeigen() auf: k1.anzeigen(); …",
       "tip": {
        "e": "Noch nicht alle drei Konten werden angezeigt. Jedes Konto braucht einen Aufruf von anzeigen.",
        "s": "Es werden noch nicht alle drei Konten angezeigt. Rufen Sie anzeigen an jedem Konto einmal auf."
       }
      }
     ],
     "fb": [
      [
       "(^|[;{}\\s])anzeigen\\s*\\(\\s*\\)\\s*;",
       "Ein Aufruf in main braucht ein Objekt: `k1.anzeigen();`"
      ],
      [
       "\\.anzeigen\\s*;",
       "Beim Aufruf fehlen die Klammern: `k1.anzeigen();`"
      ],
      [
       "Blumenhaus Thelen\"\\s*,\\s*50",
       "Starten Sie Blumenhaus Thelen mit 0 Punkten. Die 50 Punkte bucht willkommensbonusGeben()."
      ]
     ],
     "out": "Zweirad Brenner: 340 Punkte\nCafé Morgenrot: 120 Punkte\nBlumenhaus Thelen: 50 Punkte"
    }
   ],
   "tips": [
    "Die Klasse Bonuskonto steht in der Information. In main brauchen Sie: drei Objekte erzeugen, einmal den Bonus buchen, dreimal anzeigen.",
    [
     {
      "t": "p",
      "x": "Das Gerüst:"
     },
     {
      "t": "code",
      "code": "public class BonusTest\n{\n    public static void main(String[] args)\n    {\n        Bonuskonto k1 = new Bonuskonto(\"Zweirad Brenner\", 340);\n        Bonuskonto k2 = ___;\n        Bonuskonto k3 = ___;\n        ___.willkommensbonusGeben();\n        k1.anzeigen();\n        ___\n    }\n}"
     }
    ],
    [
     {
      "t": "p",
      "x": "Fast fertig. Welches Konto bekommt den Bonus?"
     },
     {
      "t": "code",
      "code": "Bonuskonto k1 = new Bonuskonto(\"Zweirad Brenner\", 340);\nBonuskonto k2 = new Bonuskonto(\"Café Morgenrot\", 120);\nBonuskonto k3 = new Bonuskonto(\"Blumenhaus Thelen\", 0);\n___.willkommensbonusGeben();\nk1.anzeigen();\nk2.anzeigen();\nk3.anzeigen();"
     }
    ]
   ],
   "tip3s": [
    {
     "t": "p",
     "x": "Erzeugen Sie die drei Konten wie k1. Dann bekommt der Neukunde den Bonus, und alle drei rufen anzeigen() auf."
    }
   ],
   "solution": [
    {
     "t": "code",
     "code": "public class BonusTest\n{\n    public static void main(String[] args)\n    {\n        Bonuskonto k1 = new Bonuskonto(\"Zweirad Brenner\", 340);\n        Bonuskonto k2 = new Bonuskonto(\"Café Morgenrot\", 120);\n        Bonuskonto k3 = new Bonuskonto(\"Blumenhaus Thelen\", 0);\n        k3.willkommensbonusGeben();\n        k1.anzeigen();\n        k2.anzeigen();\n        k3.anzeigen();\n    }\n}"
    }
   ]
  },
  {
   "id": "A7",
   "nr": "7",
   "tier": "experte",
   "title": "Methoden rufen Methoden auf",
   "min": 6,
   "afb": "III",
   "vh": [
    1
   ],
   "x": {
    "e": "Was steht im Terminal?",
    "s": "Notieren Sie die vollständige Ausgabe und erklären Sie den Ablauf.",
    "f": "Notieren Sie die vollständige Ausgabe und erklären Sie den Ablauf."
   },
   "blocks": [
    {
     "t": "code",
     "code": "public void zeigeLinie()\n{\n    System.out.println(\"----------\");\n}\n\npublic void anzeigenMitLinie()\n{\n    zeigeLinie();\n    anzeigen();\n    zeigeLinie();\n}\n// in main:\nBonuskonto k = new Bonuskonto(\"Zweirad Brenner\", 340);\nk.willkommensbonusGeben();\nk.anzeigenMitLinie();"
    }
   ],
   "items": [
    {
     "id": "a",
     "type": "predict",
     "q": "Ausgabe:",
     "lines": [
      "----------",
      "Zweirad Brenner: 390 Punkte",
      "----------"
     ],
     "fb": [
      [
       "340 Punkte",
       "Vor anzeigenMitLinie() wurde schon der Willkommensbonus gebucht: 340 + 50."
      ]
     ]
    },
    {
     "id": "b",
     "type": "open",
     "lbl": null,
     "q": "Warum steht in `anzeigenMitLinie()` nur `zeigeLinie();` und nicht `k.zeigeLinie();`?",
     "core": false
    }
   ],
   "tips": [
    "Folgen Sie den Sprüngen: main → anzeigenMitLinie() → zeigeLinie() → zurück → anzeigen() → zurück …",
    "Erst wird der Bonus gebucht. Dann ruft anzeigenMitLinie() nacheinander drei Methoden auf.",
    "Die erste und die letzte Zeile sind Linien. Was steht dazwischen – mit wie vielen Punkten?"
   ],
   "solution": [
    {
     "t": "out",
     "x": "----------\nZweirad Brenner: 390 Punkte\n----------"
    },
    {
     "t": "p",
     "x": "b) Innerhalb der Klasse ruft man eigene Methoden ohne Objekt auf. Sie gelten automatisch für dasselbe Objekt (this)."
    }
   ]
  },
  {
   "id": "A8",
   "nr": "8",
   "tier": "experte",
   "title": "Kurzanzeige für die Kundenkarte",
   "min": 8,
   "afb": "III",
   "vh": [
    2,
    3
   ],
   "pc": true,
   "x": {
    "e": "Auf der Kundenkarte ist wenig Platz. Schreiben Sie `anzeigenKurz()`. Sie zeigt nur die Punkte, zum Beispiel `340 P.` Ergänzen Sie auch die Zeile im Klassendiagramm.",
    "s": "Auf der Kundenkarte ist wenig Platz. Schreiben Sie die Methode `anzeigenKurz()`, die nur den Punktestand ausgibt (zum Beispiel `340 P.`), und ergänzen Sie das Klassendiagramm.",
    "f": "Auf der Kundenkarte ist wenig Platz. Schreiben Sie die Methode `anzeigenKurz()`, die nur den Punktestand ausgibt (zum Beispiel `340 P.`), und ergänzen Sie das Klassendiagramm."
   },
   "items": [
    {
     "id": "c",
     "type": "code",
     "q": "Ihre Methode:",
     "starter": "",
     "checks": [
      {
       "re": "public\\s+void\\s+anzeigenKurz\\s*\\(\\s*\\)",
       "ok": "Methodenkopf richtig",
       "bad": "public void anzeigenKurz()",
       "tip": {
        "e": "Die Methode anzeigenKurz fehlt oder ihr Kopf stimmt nicht. Sie ist öffentlich. Sie gibt nichts zurück und bekommt nichts.",
        "s": "Die Methode anzeigenKurz fehlt oder ihr Kopf passt nicht. Sie ist öffentlich, gibt nichts zurück und hat keine Parameter."
       }
      },
      {
       "re": "println\\s*\\(\\s*punkte\\s*\\+\\s*\" P\\.\"\\s*\\)",
       "ok": "Ausgabe richtig",
       "bad": "System.out.println(punkte + \" P.\");",
       "tip": {
        "e": "Die Ausgabe stimmt noch nicht. Sie zeigt nur die Punkte und dahinter ein Leerzeichen und P. mit Punkt, zum Beispiel 340 P.",
        "s": "Die Ausgabe passt noch nicht. Sie zeigt nur die Punktzahl, dahinter ein Leerzeichen und P. mit Punkt, zum Beispiel 340 P."
       }
      }
     ],
     "fb": [],
     "out": "340 P."
    },
    {
     "id": "b",
     "type": "field",
     "lbl": "b",
     "q": "Wie lautet die Zeile im Klassendiagramm?",
     "accept": [
      "+ anzeigenKurz() : void",
      "+anzeigenKurz():void",
      "+ anzeigenKurz(): void"
     ],
     "fb": [
      [
       "^[^+]",
       "In UML beginnt eine öffentliche Methode mit +."
      ],
      [
       "void\\s+anzeigenKurz",
       "In UML steht der Rückgabetyp hinten: `+ anzeigenKurz() : void`"
      ]
     ]
    }
   ],
   "tips": [
    "Wie anzeigen(), nur ohne den Kundennamen.",
    [
     {
      "t": "code",
      "code": "public void anzeigenKurz()\n{\n    System.out.println(___ + \" P.\");\n}"
     },
     {
      "t": "p",
      "x": "UML: Sichtbarkeit, Name, Klammern, Doppelpunkt, Rückgabetyp."
     }
    ],
    [
     {
      "t": "p",
      "x": "Methode fertig bis auf den Inhalt der Ausgabe. UML:"
     },
     {
      "t": "code",
      "code": "+ anzeigenKurz() : void"
     }
    ]
   ],
   "solution": [
    {
     "t": "code",
     "code": "public void anzeigenKurz()\n{\n    System.out.println(punkte + \" P.\");\n}"
    },
    {
     "t": "p",
     "x": "UML: `+ anzeigenKurz() : void`"
    }
   ]
  }
 ],
 "quiz": [
  {
   "type": "mc",
   "q": "Was bedeutet `void` im Methodenkopf?",
   "opts": [
    "Die Methode gibt nichts zurück.",
    "Die Methode ist privat.",
    "Die Methode hat Parameter.",
    "Die Methode ist fehlerhaft."
   ],
   "a": [
    0
   ],
   "expl": "void: kein Rückgabewert."
  },
  {
   "type": "mc",
   "q": "Wie ruft man `anzeigen()` am Objekt k2 auf?",
   "opts": [
    "k2.anzeigen();",
    "anzeigen(k2);",
    "Bonuskonto.anzeigen();",
    "k2 = anzeigen();"
   ],
   "a": [
    0
   ],
   "expl": "objekt.methode();"
  },
  {
   "type": "mc",
   "q": "Ein Konto hat 120 Punkte. Was zeigt es nach `k.willkommensbonusGeben();` und `k.anzeigen();`?",
   "opts": [
    "170 Punkte",
    "120 Punkte",
    "50 Punkte",
    "nichts"
   ],
   "a": [
    0
   ],
   "expl": "Die Methode erhöht punkte um 50."
  },
  {
   "type": "mc",
   "q": "Wie steht `anzeigen()` im Klassendiagramm?",
   "opts": [
    "+ anzeigen() : void",
    "- anzeigen : void",
    "anzeigen()",
    "+ void anzeigen"
   ],
   "a": [
    0
   ],
   "expl": "Sichtbarkeit, Name, Klammern, Rückgabetyp."
  }
 ],
 "reflexion": {
  "q": "Was ist für Frau Roth besser, seit jedes Bonuskonto die Methode anzeigen() hat?",
  "a": "Alle Konten sehen gleich aus, und niemand muss die Zeilen mehr abtippen. Eine Änderung am Format macht man nur an einer Stelle."
 },
 "eigen": true
};
