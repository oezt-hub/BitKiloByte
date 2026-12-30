/* 12.1-E11 (erzeugt mit tools/reihen/r3.js) */
window.CONTENT = window.CONTENT || {};
window.CONTENT["12.1-E11"] = {
 "situation": "Die ganze Preisliste – und dazu Express und Abholung.",
 "ziel": {
  "e": "Am Ende der Lerneinheit können Sie mehr als zwei Fälle mit else if unterscheiden. Sie können mit switch auf eine Auswahl reagieren.",
  "s": "Am Ende der Lerneinheit können Sie Mehrfachverzweigungen mit else if und switch-case programmieren und begründen, wann welche Form passt."
 },
 "ichkann": [
  "Ich kann eine Preisstaffel mit else if programmieren.",
  "Ich kann eine [[switch-case|Mehrfachauswahl mit switch]] schreiben.",
  "Ich kann erklären, warum nach jedem case ein break steht."
 ],
 "begriffe": [
  "Verzweigung",
  "switch-case",
  "Struktogramm",
  "Testfall"
 ],
 "einstieg": [
  {
   "id": "a",
   "type": "mc",
   "lbl": "a",
   "q": {
    "e": "Was liefert `berechneKosten()` bei 2.0 kg, wenn die Regel `gewicht <= 2` lautet?",
    "s": "Welche Kosten liefert die Regel aus der letzten Lerneinheit für genau 2.0 kg?",
    "f": "Welche Kosten liefert die Regel aus der letzten Lerneinheit für genau 2.0 kg?"
   },
   "opts": [
    "4.5",
    "7.5",
    "0",
    "12.0"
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
    "e": "Die Preisliste hat vier Gewichtsstufen. Warum reicht if und else allein nicht?",
    "s": "Die vollständige Preisliste hat vier Gewichtsstufen. Warum reicht eine einfache Verzweigung mit if und else nicht aus?",
    "f": "Die vollständige Preisliste hat vier Gewichtsstufen. Warum reicht eine einfache Verzweigung mit if und else nicht aus?"
   }
  }
 ],
 "einstiegLsg": [
  {
   "t": "ul",
   "items": [
    "a) 4.5",
    "b) if und else unterscheiden nur zwei Fälle. Für vier Stufen braucht man mehrere Bedingungen nacheinander."
   ]
  }
 ],
 "info": [
  {
   "title": "Mehrere Fälle mit else if",
   "blocks": [
    {
     "t": "p",
     "x": {
      "e": "Herr Nowaks Preisliste hat vier Stufen. Mit **else if** prüft Java eine Bedingung nach der anderen. Die erste wahre gewinnt.",
      "s": "Herrn Nowaks Preisliste hat vier Gewichtsstufen. Mit `else if` prüft Java die Bedingungen der Reihe nach – die **erste** wahre Bedingung entscheidet, alle weiteren werden übersprungen.",
      "f": "Herrn Nowaks Preisliste hat vier Gewichtsstufen. Mit `else if` prüft Java die Bedingungen der Reihe nach – die **erste** wahre Bedingung entscheidet, alle weiteren werden übersprungen."
     }
    },
    {
     "t": "table",
     "head": [
      "**Gewicht**",
      "**Kosten**"
     ],
     "rows": [
      [
       "bis 2 kg",
       "4,50 €"
      ],
      [
       "bis 10 kg",
       "7,50 €"
      ],
      [
       "bis 31,5 kg",
       "12,00 €"
      ],
      [
       "darüber (Spedition)",
       "45,00 €"
      ]
     ]
    },
    {
     "t": "code",
     "code": "double kosten;\nif (gewicht <= 2)\n{\n    kosten = 4.5;\n}\nelse if (gewicht <= 10)\n{\n    kosten = 7.5;\n}\nelse if (gewicht <= 31.5)\n{\n    kosten = 12.0;\n}\nelse\n{\n    kosten = 45.0;\n}\n",
     "title": "Rumpf von berechneKosten() – Teil 1"
    },
    {
     "t": "nsd",
     "body": [
      {
       "if": "gewicht <= 2",
       "then": [
        "kosten = 4.5"
       ],
       "else": [
        {
         "if": "gewicht <= 10",
         "then": [
          "kosten = 7.5"
         ],
         "else": [
          {
           "if": "gewicht <= 31.5",
           "then": [
            "kosten = 12.0"
           ],
           "else": [
            "kosten = 45.0"
           ]
          }
         ]
        }
       ]
      },
      "gib kosten zurück"
     ],
     "title": "Preisstaffel mit else if"
    },
    {
     "t": "box",
     "kind": "merke",
     "x": {
      "e": "Die Reihenfolge zählt. Prüft man zuerst `<= 31.5`, kostet auch 1 kg schon 12 Euro.",
      "s": "Die Reihenfolge der Bedingungen ist entscheidend: Stünde `gewicht <= 31.5` oben, wäre diese Bedingung auch für 1 kg wahr – und jedes Päckchen kostete 12 Euro.",
      "f": "Die Reihenfolge der Bedingungen ist entscheidend: Stünde `gewicht <= 31.5` oben, wäre diese Bedingung auch für 1 kg wahr – und jedes Päckchen kostete 12 Euro."
     }
    },
    {
     "t": "anim",
     "kind": "java",
     "auto": true,
     "title": "Welcher Fall trifft zu?",
     "files": [
      {
       "name": "Preis.java",
       "code": "public class Preis\n{\n    public static void main(String[] args)\n    {\n        double gewicht = 12.0;\n        String art = \"E\";\n        double kosten;\n        if (gewicht <= 2)\n        {\n            kosten = 4.5;\n        }\n        else if (gewicht <= 10)\n        {\n            kosten = 7.5;\n        }\n        else if (gewicht <= 31.5)\n        {\n            kosten = 12.0;\n        }\n        else\n        {\n            kosten = 45.0;\n        }\n        switch (art)\n        {\n            case \"E\":\n                kosten = kosten + 7.5;\n                break;\n            case \"A\":\n                kosten = 0;\n                break;\n            default:\n                break;\n        }\n        System.out.println(\"Kosten: \" + kosten + \" Euro\");\n    }\n}"
      }
     ],
     "main": "Preis",
     "vary": {
      "label": "Gewicht (kg)",
      "find": "double gewicht = 12.0;",
      "tpl": "double gewicht = {v};",
      "values": [
       "12.0",
       "1.0",
       "8.0",
       "40.0"
      ]
     }
    }
   ]
  },
  {
   "title": "Mehrfachauswahl mit switch-case",
   "blocks": [
    {
     "t": "p",
     "x": {
      "e": "Neu ist die Versandart: S = Standard, E = Express, A = Abholung. Express kostet 7,50 Euro mehr. Abholung kostet nichts. Für so eine Auswahl gibt es **switch**.",
      "s": "Zusätzlich gibt es drei Versandarten: S (Standard), E (Express, 7,50 Euro Zuschlag) und A (Abholung, kostenlos). Wird ein Wert mit mehreren festen Möglichkeiten verglichen, ist `switch` übersichtlicher als viele `else if`.",
      "f": "Zusätzlich gibt es drei Versandarten: S (Standard), E (Express, 7,50 Euro Zuschlag) und A (Abholung, kostenlos). Wird ein Wert mit mehreren festen Möglichkeiten verglichen, ist `switch` übersichtlicher als viele `else if`."
     }
    },
    {
     "t": "code",
     "code": "switch (art)\n{\n    case \"E\":\n        kosten = kosten + 7.5;\n        break;\n    case \"A\":\n        kosten = 0;\n        break;\n    default:\n        break;\n}\n",
     "title": "Rumpf von berechneKosten() – Teil 2"
    },
    {
     "t": "nsd",
     "body": [
      {
       "switch": "art",
       "cases": [
        [
         "\"E\"",
         [
          "kosten = kosten + 7.5"
         ]
        ],
        [
         "\"A\"",
         [
          "kosten = 0"
         ]
        ],
        [
         "sonst",
         []
        ]
       ]
      }
     ],
     "title": "Versandart mit switch"
    },
    {
     "t": "ul",
     "items": [
      {
       "e": "Hinter `case` steht ein möglicher Wert.",
       "s": "Hinter `case` steht ein möglicher Wert, gefolgt von einem Doppelpunkt.",
       "f": "Hinter `case` steht ein möglicher Wert, gefolgt von einem Doppelpunkt."
      },
      {
       "e": "`break` beendet den switch. Ohne break läuft Java in den nächsten case weiter.",
       "s": "`break` beendet den switch. Fehlt es, läuft Java in den nächsten case weiter („Durchfallen“).",
       "f": "`break` beendet den switch. Fehlt es, läuft Java in den nächsten case weiter („Durchfallen“)."
      },
      {
       "e": "`default` gilt für alle anderen Werte.",
       "s": "`default` fängt alle übrigen Werte ab – hier Standardversand ohne Zuschlag.",
       "f": "`default` fängt alle übrigen Werte ab – hier Standardversand ohne Zuschlag."
      }
     ]
    },
    {
     "t": "box",
     "kind": "achtung",
     "x": {
      "e": "Texte stehen in doppelten Anführungszeichen: `case \"E\":`",
      "s": "Die Versandart ist ein String, darum `case \"E\":` mit doppelten Anführungszeichen. Texte vergleicht man außerhalb von switch mit `equals`: `art.equals(\"E\")`, nicht mit `==`.",
      "f": "Die Versandart ist ein String, darum `case \"E\":` mit doppelten Anführungszeichen. Texte vergleicht man außerhalb von switch mit `equals`: `art.equals(\"E\")`, nicht mit `==`."
     }
    },
    {
     "t": "anim",
     "kind": "mal",
     "title": "Jeder Fall hat seine Ausfahrt",
     "szene": "<svg viewBox=\"0 0 1920 1080\" role=\"img\" aria-label=\"Ein Kreisverkehr mit drei Ausfahrten. Ein kleines Auto fährt hinein und nimmt die passende Ausfahrt.\"><g class=\"ma-bild\"><image href=\"img/IMG-12.1-E11-01.webp\" width=\"1920\" height=\"1080\"/><image href=\"img/mal/12.1-E11-flicken0.webp\" x=\"683\" y=\"771\" width=\"238\" height=\"140\"/></g><g class=\"ma-s\" data-k=\"sw\"><rect x=\"1058.5\" y=\"1001.5\" width=\"313\" height=\"67\" rx=\"12\"/><text x=\"1215\" y=\"1037\" font-size=\"38\">switch (art)</text></g><g class=\"ma-s\" data-k=\"cE\"><rect x=\"1479.5\" y=\"1001.5\" width=\"221\" height=\"67\" rx=\"12\"/><text x=\"1590\" y=\"1037\" font-size=\"38\">case \"E\"</text></g><g class=\"ma-s\" data-k=\"cA\"><rect x=\"851.5\" y=\"256.5\" width=\"221\" height=\"67\" rx=\"12\"/><text x=\"962\" y=\"292\" font-size=\"38\">case \"A\"</text></g><g class=\"ma-s\" data-k=\"cS\"><rect x=\"319\" y=\"1001.5\" width=\"198\" height=\"67\" rx=\"12\"/><text x=\"418\" y=\"1037\" font-size=\"38\">default</text></g><g data-s=\"a\" data-c=\"831 838.5\"><image href=\"img/mal/12.1-E11-auto.webp\" x=\"750\" y=\"779\" width=\"162\" height=\"119\"/><g data-g><g class=\"ma-s\"><rect x=\"804\" y=\"720.5\" width=\"54\" height=\"60\" rx=\"12\"/><text x=\"831\" y=\"752.5\" font-size=\"34\">A</text></g></g></g><g data-s=\"s\" data-c=\"831 838.5\"><image href=\"img/mal/12.1-E11-auto.webp\" x=\"750\" y=\"779\" width=\"162\" height=\"119\"/><g data-g><g class=\"ma-s\"><rect x=\"804\" y=\"720.5\" width=\"54\" height=\"60\" rx=\"12\"/><text x=\"831\" y=\"752.5\" font-size=\"34\">S</text></g></g></g><g data-s=\"e\" data-c=\"831 838.5\"><image href=\"img/mal/12.1-E11-auto.webp\" x=\"750\" y=\"779\" width=\"162\" height=\"119\"/><g data-g><g class=\"ma-s\"><rect x=\"804\" y=\"720.5\" width=\"54\" height=\"60\" rx=\"12\"/><text x=\"831\" y=\"752.5\" font-size=\"34\">E</text></g></g></g></svg>",
     "steps": [
      {
       "x": "Der Kreisverkehr steht für `switch (art)`. Für jeden Fall gibt es eine Ausfahrt: `case \"E\"`, `case \"A\"` und für alles andere `default`.",
       "ort": {
        "e": [
         962,
         975,
         0.95,
         0
        ]
       }
      },
      {
       "x": "Das erste Auto hat die Versandart **E**. Gleich die erste Ausfahrt passt: Express, also 7,50 Euro Zuschlag. `break` heißt: abfahren, der switch ist zu Ende.",
       "f": {
        "cE": "g"
       },
       "ort": {
        "e": [
         1330,
         838,
         0.9
        ]
       },
       "flug": [
        {
         "w": "e",
         "ueber": [
          [
           1060,
           868
          ],
          [
           1190,
           838
          ]
         ],
         "dauer": 2300
        }
       ]
      },
      {
       "x": "Das zweite Auto hat die Versandart **A**. An `case \"E\"` fährt es vorbei und nimmt die Ausfahrt `case \"A\"`: Abholung, die Kosten sind 0.",
       "f": {
        "cA": "g"
       },
       "ort": {
        "e": [
         1330,
         838,
         0.9
        ],
        "a": [
         962,
         572,
         0.72
        ]
       },
       "flug": [
        {
         "w": "a",
         "ueber": [
          [
           1070,
           868
          ],
          [
           1195,
           800
          ],
          [
           1190,
           690
          ],
          [
           1060,
           640
          ]
         ],
         "dauer": 3000
        }
       ]
      },
      {
       "x": "Das dritte Auto hat die Versandart **S**. Kein `case` passt, deshalb nimmt es die Ausfahrt `default`. Dort ändert sich an den Kosten nichts.",
       "f": {
        "cS": "g"
       },
       "ort": {
        "e": [
         1330,
         838,
         0.9
        ],
        "a": [
         962,
         572,
         0.72
        ],
        "s": [
         592,
         838,
         0.9,
         0,
         1,
         -1
        ]
       },
       "flug": [
        {
         "w": "s",
         "ueber": [
          [
           1070,
           868
          ],
          [
           1200,
           800
          ],
          [
           1190,
           690
          ],
          [
           962,
           632
          ],
          [
           745,
           690
          ],
          [
           712,
           790
          ]
         ],
         "spiegelt": 0.5,
         "dauer": 3800
        }
       ]
      },
      {
       "x": "Der Wert von `art` entscheidet über die Ausfahrt. Fehlt das `break`, läuft Java einfach in den nächsten Fall weiter.",
       "ort": {
        "e": [
         1330,
         838,
         0.9
        ],
        "a": [
         962,
         572,
         0.72
        ],
        "s": [
         592,
         838,
         0.9,
         0,
         1,
         -1
        ]
       }
      }
     ],
     "start": {
      "e": [
       962,
       975,
       0.95,
       0,
       0
      ],
      "a": [
       962,
       975,
       0.95,
       0,
       0
      ],
      "s": [
       962,
       975,
       0.95,
       0,
       0
      ]
     },
     "quiz": {
      "3": {
       "q": "Das nächste Auto hat die Versandart <code>\"S\"</code>. Wohin fährt es?",
       "opts": [
        "zu case \"E\"",
        "zu case \"A\"",
        "zu default"
       ],
       "ok": 2,
       "why": "Für S gibt es kein eigenes case. Dann gilt default."
      }
     }
    }
   ]
  },
  {
   "title": "Die erweiterte Klasse Sendung",
   "blocks": [
    {
     "t": "code",
     "code": "public class Sendung\n{\n    private String empfaenger;\n    private double gewicht;   // in kg\n    private String art;       // \"S\" Standard, \"E\" Express, \"A\" Abholung\n\n    public Sendung(String empfaenger, double gewicht, String art)\n    {\n        this.empfaenger = empfaenger;\n        this.gewicht = gewicht;\n        this.art = art;\n    }\n\n    public double berechneKosten()\n    {\n        double kosten;\n        if (gewicht <= 2)\n        {\n            kosten = 4.5;\n        }\n        else if (gewicht <= 10)\n        {\n            kosten = 7.5;\n        }\n        else if (gewicht <= 31.5)\n        {\n            kosten = 12.0;\n        }\n        else\n        {\n            kosten = 45.0;\n        }\n        switch (art)\n        {\n            case \"E\":\n                kosten = kosten + 7.5;\n                break;\n            case \"A\":\n                kosten = 0;\n                break;\n            default:\n                break;\n        }\n        return kosten;\n    }\n\n    public void anzeigen()\n    {\n        System.out.println(empfaenger + \": \" + gewicht + \" kg, \" + berechneKosten() + \" Euro\");\n    }\n}",
     "title": "Sendung.java"
    },
    {
     "t": "code",
     "code": "Sendung s = new Sendung(\"Zweirad Brenner\", 8.0, \"E\");\ns.anzeigen();",
     "title": "in main",
     "out": "Zweirad Brenner: 8.0 kg, 15.0 Euro"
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
      "+ anzeigen() : void"
     ],
     "cap": "Klasse Sendung mit Versandart"
    }
   ]
  }
 ],
 "aufgaben": [
  {
   "id": "A1",
   "nr": "1",
   "tier": "basis",
   "title": "Welcher Zweig läuft?",
   "min": 4,
   "afb": "I",
   "vh": [
    1
   ],
   "x": {
    "e": "Welche Kosten berechnet die Preisstaffel? Ziehen Sie den Preis zum Gewicht.",
    "s": "Ordnen Sie jedem Gewicht die Kosten zu, die die Preisstaffel (Standardversand) berechnet.",
    "f": "Ordnen Sie jedem Gewicht die Kosten zu, die die Preisstaffel (Standardversand) berechnet."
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
       "label": "0.8 kg",
       "want": [
        "4.5 Euro"
       ],
       "one": true
      },
      {
       "id": "z1",
       "label": "7.0 kg",
       "want": [
        "7.5 Euro"
       ],
       "one": true
      },
      {
       "id": "z2",
       "label": "31.5 kg",
       "want": [
        "12.0 Euro"
       ],
       "one": true
      },
      {
       "id": "z3",
       "label": "40.0 kg",
       "want": [
        "45.0 Euro"
       ],
       "one": true
      }
     ],
     "cards": [
      {
       "id": "c0",
       "x": "4.5 Euro",
       "code": false
      },
      {
       "id": "c1",
       "x": "7.5 Euro",
       "code": false
      },
      {
       "id": "c2",
       "x": "12.0 Euro",
       "code": false,
       "why": "31.5 kg ist genau die Grenze: gewicht <= 31.5 ist noch wahr."
      },
      {
       "id": "c3",
       "x": "45.0 Euro",
       "code": false,
       "why": "40 kg ist über allen Grenzen. Dann läuft der else-Zweig."
      },
      {
       "id": "d0",
       "x": "0.0 Euro",
       "code": false,
       "why": "0 Euro kostet nur die Abholung (Versandart A). Hier geht es um Standardversand."
      }
     ]
    }
   ],
   "tips": [
    "Gehen Sie die Bedingungen von oben nach unten durch. Die erste wahre entscheidet.",
    "0.8 kg → 4.5 Euro. 7.0 kg: Ist 7.0 <= 2? Nein. Ist 7.0 <= 10? …",
    "Drei sind klar. Bei 31.5 kg: Ist `31.5 <= 31.5` wahr?"
   ],
   "solution": [
    {
     "t": "ul",
     "items": [
      "0.8 kg → 4.5 Euro",
      "7.0 kg → 7.5 Euro",
      "31.5 kg → 12.0 Euro",
      "40.0 kg → 45.0 Euro"
     ]
    }
   ]
  },
  {
   "id": "A2",
   "nr": "2",
   "tier": "basis",
   "title": "Lücken in der Preisstaffel",
   "min": 5,
   "afb": "I",
   "vh": [
    3
   ],
   "x": {
    "e": "Füllen Sie die Lücken mit den Bausteinen. Nicht alle passen.",
    "s": "Vervollständigen Sie die Preisstaffel. Einige Bausteine sind Ablenker.",
    "f": "Vervollständigen Sie die Preisstaffel. Einige Bausteine sind Ablenker."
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
        "<="
       ],
       "one": true
      },
      {
       "id": "g1",
       "want": [
        "else if"
       ],
       "one": true
      },
      {
       "id": "g2",
       "want": [
        "31.5"
       ],
       "one": true
      },
      {
       "id": "g3",
       "want": [
        "else"
       ],
       "one": true
      }
     ],
     "cards": [
      {
       "id": "c0",
       "x": "<="
      },
      {
       "id": "c1",
       "x": "else if"
      },
      {
       "id": "c2",
       "x": "31.5"
      },
      {
       "id": "c3",
       "x": "else"
      },
      {
       "id": "d0",
       "x": "=<",
       "why": "`=<` gibt es nicht. Es heißt `<=`."
      },
      {
       "id": "d1",
       "x": "if",
       "why": "Ein neues `if` ohne `else` würde immer zusätzlich geprüft. Für die Staffel braucht man `else if`."
      },
      {
       "id": "d2",
       "x": "elseif",
       "why": "In Java schreibt man `else if` getrennt."
      },
      {
       "id": "d3",
       "x": "else (gewicht > 31.5)",
       "why": "`else` hat keine Bedingung."
      }
     ],
     "code": "double kosten;\nif (gewicht ⟦g0⟧ 2)\n{\n    kosten = 4.5;\n}\n⟦g1⟧ (gewicht <= 10)\n{\n    kosten = 7.5;\n}\nelse if (gewicht <= ⟦g2⟧)\n{\n    kosten = 12.0;\n}\n⟦g3⟧\n{\n    kosten = 45.0;\n}"
    }
   ],
   "tips": [
    "Oben steht der Vergleich „bis 2“. Die mittleren Stufen beginnen mit `else if`, die letzte mit `else`.",
    [
     {
      "t": "p",
      "x": "Zwei Lücken sind schon gefüllt:"
     },
     {
      "t": "code",
      "code": "if (gewicht <= 2)\n…\n___ (gewicht <= 10)\n…\nelse if (gewicht <= 31.5)\n…\n___"
     }
    ],
    [
     {
      "t": "p",
      "x": "Nur noch die letzte Lücke ist offen. Sie gilt für alles über 31.5 kg und hat keine Bedingung."
     }
    ]
   ],
   "solution": [
    {
     "t": "code",
     "code": "double kosten;\nif (gewicht <= 2)\n{\n    kosten = 4.5;\n}\nelse if (gewicht <= 10)\n{\n    kosten = 7.5;\n}\nelse if (gewicht <= 31.5)\n{\n    kosten = 12.0;\n}\nelse\n{\n    kosten = 45.0;\n}\n"
    }
   ]
  },
  {
   "id": "A3",
   "nr": "3",
   "tier": "basis",
   "title": "Die Preisstaffel programmieren",
   "min": 8,
   "afb": "I",
   "vh": [
    3
   ],
   "pc": true,
   "produkt": true,
   "x": {
    "e": "Bauen Sie die Preisstaffel in `berechneKosten()` ein. **🔍 Code prüfen** testet mit 2, 10, 31.5 und 40 kg.",
    "s": "Ersetzen Sie in der Klasse Sendung die einfache Regel durch die Preisstaffel mit else if. **🔍 Code prüfen** testet die Grenzwerte 2, 10, 31.5 und einen Wert darüber.",
    "f": "Ersetzen Sie in der Klasse Sendung die einfache Regel durch die Preisstaffel mit else if. **🔍 Code prüfen** testet die Grenzwerte 2, 10, 31.5 und einen Wert darüber."
   },
   "items": [
    {
     "id": "c",
     "type": "code",
     "q": "Ihre Methode berechneKosten():",
     "starter": "",
     "checks": [
      {
       "re": "if\\s*\\(\\s*gewicht\\s*<=\\s*2(\\.0)?\\s*\\)",
       "ok": "erste Stufe bis 2 kg",
       "bad": "if (gewicht <= 2)",
       "tip": {
        "e": "Die erste Stufe fehlt oder stimmt nicht. Sie gilt bis 2 kg, auch für genau 2 kg.",
        "s": "Die erste Stufe fehlt oder passt nicht. Sie gilt bis einschließlich 2 kg."
       }
      },
      {
       "re": "else\\s+if\\s*\\(\\s*gewicht\\s*<=\\s*10(\\.0)?\\s*\\)",
       "ok": "zweite Stufe bis 10 kg",
       "bad": "else if (gewicht <= 10)",
       "tip": {
        "e": "Die zweite Stufe fehlt oder stimmt nicht. Sie gilt bis 10 kg, auch für genau 10 kg. Hängen Sie sie mit else if an die erste Stufe an.",
        "s": "Die zweite Stufe fehlt oder passt nicht. Sie gilt bis einschließlich 10 kg und schließt mit else if an die erste Stufe an."
       }
      },
      {
       "re": "else\\s+if\\s*\\(\\s*gewicht\\s*<=\\s*31\\.5\\s*\\)",
       "ok": "dritte Stufe bis 31.5 kg",
       "bad": "else if (gewicht <= 31.5)",
       "tip": {
        "e": "Die dritte Stufe fehlt oder stimmt nicht. Sie gilt bis 31,5 kg, auch für genau 31,5 kg.",
        "s": "Die dritte Stufe fehlt oder passt nicht. Sie gilt bis einschließlich 31,5 kg und schließt ebenfalls mit else if an."
       }
      },
      {
       "re": "45(\\.0)?",
       "ok": "Spedition 45.0",
       "bad": "else { kosten = 45.0; }",
       "tip": {
        "e": "Die letzte Stufe fehlt. Alles über 31,5 kg geht per Spedition. Den Preis finden Sie in der Preisstaffel.",
        "s": "Die letzte Stufe fehlt: Alles über 31,5 kg geht per Spedition. Den Preis dafür finden Sie in der Preisstaffel."
       }
      },
      {
       "re": "return\\s+kosten\\s*;",
       "ok": "kosten wird zurückgegeben",
       "bad": "return kosten;",
       "tip": {
        "e": "Die Methode gibt den Preis am Ende noch nicht zurück.",
        "s": "Am Ende gibt die Methode den gespeicherten Preis noch nicht zurück."
       }
      }
     ],
     "fb": [
      [
       "elseif",
       "Schreiben Sie `else if` getrennt."
      ],
      [
       "if\\s*\\(\\s*gewicht\\s*<=\\s*31\\.5[\\s\\S]*if\\s*\\(\\s*gewicht\\s*<=\\s*2",
       "Die Reihenfolge stimmt nicht: Prüfen Sie zuerst die kleinste Grenze (2 kg)."
      ],
      [
       "else\\s*\\(",
       "`else` hat keine Bedingung."
      ]
     ]
    },
    {
     "id": "d",
     "type": "probe",
     "q": "ByteBach testet Ihren Code:",
     "tests": [
      {
       "t": "2 kg → 4.5",
       "code": "System.out.println(new Sendung(\"Test\", 2).berechneKosten());",
       "expect": "4.5"
      },
      {
       "t": "10 kg → 7.5",
       "code": "System.out.println(new Sendung(\"Test\", 10).berechneKosten());",
       "expect": "7.5"
      },
      {
       "t": "31.5 kg → 12.0",
       "code": "System.out.println(new Sendung(\"Test\", 31.5).berechneKosten());",
       "expect": "12.0"
      },
      {
       "t": "40 kg → 45.0",
       "code": "System.out.println(new Sendung(\"Test\", 40).berechneKosten());",
       "expect": "45.0"
      }
     ]
    }
   ],
   "tips": [
    "Statt sofort `return` speichern Sie den Preis in der Variablen `kosten` und geben ihn am Ende zurück.",
    [
     {
      "t": "p",
      "x": "Das Gerüst:"
     },
     {
      "t": "code",
      "code": "double kosten;\nif (gewicht <= 2)\n{\n    kosten = 4.5;\n}\nelse if (___)\n{\n    kosten = 7.5;\n}\nelse if (___)\n{\n    kosten = 12.0;\n}\nelse\n{\n    kosten = ___;\n}\nreturn kosten;"
     }
    ],
    [
     {
      "t": "p",
      "x": "Fast fertig. Es fehlen nur die Bedingungen der beiden mittleren Stufen:"
     },
     {
      "t": "code",
      "code": "else if (gewicht <= ___)\n…\nelse if (gewicht <= ___)"
     }
    ]
   ],
   "tip3s": [
    {
     "t": "p",
     "x": "Das Gerüst mit `kosten` und `return kosten;` steht. Ergänzen Sie die Bedingungen der Stufen in aufsteigender Reihenfolge der Grenzen."
    }
   ],
   "solution": [
    {
     "t": "code",
     "code": "public double berechneKosten()\n{\n    double kosten;\n    if (gewicht <= 2)\n    {\n        kosten = 4.5;\n    }\n    else if (gewicht <= 10)\n    {\n        kosten = 7.5;\n    }\n    else if (gewicht <= 31.5)\n    {\n        kosten = 12.0;\n    }\n    else\n    {\n        kosten = 45.0;\n    }\n    return kosten;\n}"
    }
   ]
  },
  {
   "id": "A4",
   "nr": "4",
   "tier": "standard",
   "title": "Testfälle mit Versandart",
   "min": 6,
   "afb": "II",
   "vh": [
    1
   ],
   "x": {
    "e": "Was kostet der Versand? Rechnen Sie mit Staffel und Versandart.",
    "s": "Bestimmen Sie die Kosten für jeden Testfall: erst die Staffel, dann der switch.",
    "f": "Bestimmen Sie die Kosten für jeden Testfall: erst die Staffel, dann der switch."
   },
   "items": [
    {
     "id": "a",
     "type": "trace",
     "head": [
      "gewicht",
      "art",
      "nach der Staffel",
      "nach dem switch"
     ],
     "rows": [
      [
       "1.5",
       "=\"S\"",
       "4.5",
       "4.5"
      ],
      [
       "8.0",
       "=\"E\"",
       "7.5",
       "15.0"
      ],
      [
       "20.0",
       "=\"A\"",
       "12.0",
       "0"
      ],
      [
       "35.0",
       "=\"E\"",
       "45.0",
       "52.5"
      ]
     ]
    }
   ],
   "tips": [
    "Erst die Staffel: Welche Stufe passt zum Gewicht? Dann der switch: E +7.5, A → 0, sonst unverändert.",
    "Zeile 1: 4.5 und 4.5. Zeile 2: Staffel 7.5, Express +7.5 → …",
    "Staffel: 4.5, 7.5, 12.0, 45.0. Nach dem switch: 4.5, 15.0, 0, … – was ergibt 45.0 + 7.5?"
   ],
   "solution": [
    {
     "t": "table",
     "head": [
      "gewicht",
      "art",
      "Staffel",
      "switch"
     ],
     "rows": [
      [
       "1.5",
       "S",
       "4.5",
       "4.5"
      ],
      [
       "8.0",
       "E",
       "7.5",
       "15.0"
      ],
      [
       "20.0",
       "A",
       "12.0",
       "0.0"
      ],
      [
       "35.0",
       "E",
       "45.0",
       "52.5"
      ]
     ]
    }
   ]
  },
  {
   "id": "A5",
   "nr": "5",
   "tier": "standard",
   "title": "Fehlersuche im switch",
   "min": 7,
   "afb": "II",
   "vh": [
    4
   ],
   "x": {
    "e": "Klicken Sie die Zeilen mit Fehlern an.",
    "s": "Finden Sie die drei Fehler im switch.",
    "f": "Finden Sie die drei Fehler im switch."
   },
   "items": [
    {
     "id": "a",
     "type": "bugs",
     "lines": [
      "switch (art)",
      "{",
      "    case 'E':",
      "        kosten = kosten + 7.5;",
      "    case \"A\":",
      "        kosten = 0;",
      "        break;",
      "    default",
      "        break;",
      "}"
     ],
     "errors": {
      "3": "art ist ein String: case \"E\": mit doppelten Anführungszeichen.",
      "8": "Nach default fehlt der Doppelpunkt: default:",
      "4|5": "Nach dem Express-Zuschlag fehlt break; – sonst läuft Java in case \"A\" weiter und die Kosten werden 0."
     }
    },
    {
     "id": "b",
     "type": "open",
     "lbl": null,
     "q": "Was kostet eine Express-Sendung mit 8 kg in diesem fehlerhaften Code (wenn er übersetzt würde)?",
     "core": false
    }
   ],
   "tips": [
    "Prüfen Sie: Anführungszeichen, break und Doppelpunkte.",
    "Ein Fehler steckt in Zeile 3, einer in Zeile 8. Was fehlt zwischen dem Express-Zuschlag und case \"A\"?",
    "Zwei Fehler haben Sie. Lesen Sie den Express-Fall von oben nach unten: Wo endet er?"
   ],
   "solution": [
    {
     "t": "ul",
     "items": [
      "Zeile 3: `case \"E\":`",
      "Nach Zeile 4: `break;` fehlt",
      "Zeile 8: `default:`"
     ]
    },
    {
     "t": "p",
     "x": "b) 0 Euro: Ohne break läuft Java in case \"A\" weiter und setzt die Kosten auf 0."
    }
   ]
  },
  {
   "id": "A6",
   "nr": "6",
   "tier": "standard",
   "title": "Die Versandart mit switch",
   "min": 12,
   "afb": "II",
   "vh": [
    3
   ],
   "pc": true,
   "produkt": true,
   "x": {
    "e": "Ergänzen Sie in Sendung das Attribut `art` und den switch. Testen Sie: Zweirad Brenner 8 kg Express, Bäckerei Schmitz 40 kg Abholung.",
    "s": "Erweitern Sie die Klasse Sendung um das Attribut `art` (Konstruktor mit drei Parametern) und den switch für die Versandart. Testen Sie in VersandTest: Zweirad Brenner, 8 kg, Express, und Bäckerei Schmitz, 40 kg, Abholung.",
    "f": "Erweitern Sie die Klasse Sendung um das Attribut `art` (Konstruktor mit drei Parametern) und den switch für die Versandart. Testen Sie in VersandTest: Zweirad Brenner, 8 kg, Express, und Bäckerei Schmitz, 40 kg, Abholung."
   },
   "items": [
    {
     "id": "c",
     "type": "code",
     "q": "Ihre Klasse Sendung (Ausschnitt) und VersandTest:",
     "starter": "",
     "checks": [
      {
       "re": "private\\s+String\\s+art\\s*;",
       "ok": "Attribut art",
       "bad": "private String art;",
       "tip": {
        "e": "Es fehlt das Attribut art. Es ist privat. Es speichert die Versandart als Text.",
        "s": "Das Attribut art fehlt. Es ist privat und speichert die Versandart als Text."
       }
      },
      {
       "re": "public\\s+Sendung\\s*\\(\\s*String\\s+\\w+\\s*,\\s*double\\s+\\w+\\s*,\\s*String\\s+\\w+\\s*\\)",
       "ok": "Konstruktor mit drei Parametern",
       "bad": "public Sendung(String empfaenger, double gewicht, String art)",
       "tip": {
        "e": "Der Konstruktor bekommt die Versandart noch nicht. Er braucht drei Werte: Empfänger, Gewicht und Art.",
        "s": "Der Konstruktor bekommt die Versandart noch nicht mit. Er braucht drei Parameter: Empfänger, Gewicht und Art, in dieser Reihenfolge."
       }
      },
      {
       "re": "switch\\s*\\(\\s*art\\s*\\)",
       "ok": "switch über art",
       "bad": "switch (art)",
       "tip": {
        "e": "Es fehlt der switch für die Versandart.",
        "s": "Die Fallunterscheidung nach der Versandart fehlt. Der switch entscheidet anhand des Attributs für die Versandart."
       }
      },
      {
       "re": "case\\s+\"E\"\\s*:[\\s\\S]*?break\\s*;",
       "ok": "Express mit break",
       "bad": "case \"E\": kosten = kosten + 7.5; break;",
       "tip": {
        "e": "Der Fall Express fehlt oder hat am Ende kein break. Bei Express kommen 7,50 Euro dazu.",
        "s": "Der Fall Express fehlt oder endet nicht mit break. Bei Express kommen 7,50 Euro zu den Kosten dazu."
       }
      },
      {
       "re": "case\\s+\"A\"\\s*:",
       "ok": "Abholung",
       "bad": "case \"A\": kosten = 0; break;",
       "tip": {
        "e": "Der Fall Abholung fehlt. Bei Abholung kostet der Versand nichts.",
        "s": "Der Fall Abholung fehlt. Bei Abholung kostet der Versand nichts."
       }
      },
      {
       "re": "new\\s+Sendung\\s*\\(\\s*\"Zweirad Brenner\"\\s*,\\s*8(\\.0)?\\s*,\\s*\"E\"\\s*\\)",
       "ok": "Testfall Express",
       "bad": "new Sendung(\"Zweirad Brenner\", 8.0, \"E\")",
       "tip": {
        "e": "Der Testfall fehlt: Zweirad Brenner, 8 kg, Express. Achten Sie auf die Reihenfolge der Werte.",
        "s": "Der Testfall fehlt: Zweirad Brenner, 8 kg, Express. Achten Sie auf die Reihenfolge der Werte im Konstruktor."
       }
      }
     ],
     "fb": [
      [
       "case\\s+'",
       "art ist ein String: doppelte Anführungszeichen, also case \"E\":"
      ],
      [
       "art\\s*==\\s*\"",
       "Texte vergleicht man mit equals: art.equals(\"E\")."
      ],
      [
       "default\\s*\\n",
       "Nach default fehlt der Doppelpunkt."
      ]
     ],
     "out": "Zweirad Brenner: 8.0 kg, 15.0 Euro\nBäckerei Schmitz: 40.0 kg, 0.0 Euro"
    }
   ],
   "tips": [
    "Drei Schritte: Attribut ergänzen, Konstruktor erweitern, switch vor `return kosten;` einfügen. Dann testen.",
    [
     {
      "t": "p",
      "x": "Das Gerüst für den switch:"
     },
     {
      "t": "code",
      "code": "switch (art)\n{\n    case \"E\":\n        kosten = ___;\n        break;\n    case ___:\n        kosten = 0;\n        break;\n    default:\n        break;\n}"
     }
    ],
    [
     {
      "t": "p",
      "x": "Der switch fast fertig – nur der Express-Zuschlag fehlt:"
     },
     {
      "t": "code",
      "code": "case \"E\":\n    kosten = ___;\n    break;"
     }
    ]
   ],
   "tip3s": [
    {
     "t": "p",
     "x": "Attribut, Konstruktor und switch-Gerüst stehen. Ergänzen Sie im Express-Fall die Rechnung mit dem Zuschlag von 7.5 Euro."
    }
   ],
   "solution": [
    {
     "t": "code",
     "code": "public class Sendung\n{\n    private String empfaenger;\n    private double gewicht;   // in kg\n    private String art;       // \"S\" Standard, \"E\" Express, \"A\" Abholung\n\n    public Sendung(String empfaenger, double gewicht, String art)\n    {\n        this.empfaenger = empfaenger;\n        this.gewicht = gewicht;\n        this.art = art;\n    }\n\n    public double berechneKosten()\n    {\n        double kosten;\n        if (gewicht <= 2)\n        {\n            kosten = 4.5;\n        }\n        else if (gewicht <= 10)\n        {\n            kosten = 7.5;\n        }\n        else if (gewicht <= 31.5)\n        {\n            kosten = 12.0;\n        }\n        else\n        {\n            kosten = 45.0;\n        }\n        switch (art)\n        {\n            case \"E\":\n                kosten = kosten + 7.5;\n                break;\n            case \"A\":\n                kosten = 0;\n                break;\n            default:\n                break;\n        }\n        return kosten;\n    }\n\n    public void anzeigen()\n    {\n        System.out.println(empfaenger + \": \" + gewicht + \" kg, \" + berechneKosten() + \" Euro\");\n    }\n}",
     "title": "Sendung.java"
    },
    {
     "t": "code",
     "code": "Sendung s1 = new Sendung(\"Zweirad Brenner\", 8.0, \"E\");\nSendung s2 = new Sendung(\"Bäckerei Schmitz\", 40.0, \"A\");\ns1.anzeigen();\ns2.anzeigen();",
     "title": "in VersandTest",
     "out": "Zweirad Brenner: 8.0 kg, 15.0 Euro\nBäckerei Schmitz: 40.0 kg, 0.0 Euro"
    }
   ]
  },
  {
   "id": "A7",
   "nr": "7",
   "tier": "experte",
   "title": "Kein Express für Sperrgut",
   "min": 6,
   "afb": "III",
   "vh": [
    2,
    3
   ],
   "pc": true,
   "x": {
    "e": "Express gibt es nur bis 31.5 kg. Schreiben Sie `pruefeVersandart()`. Sie gibt eine Meldung aus, wenn Express und über 31.5 kg.",
    "s": "Express ist nur bis 31.5 kg möglich. Schreiben Sie die Methode `pruefeVersandart()`: Ist die Versandart Express und die Sendung schwerer als 31.5 kg, gibt sie „Express nicht möglich: Sperrgut.“ aus.",
    "f": "Express ist nur bis 31.5 kg möglich. Schreiben Sie die Methode `pruefeVersandart()`: Ist die Versandart Express und die Sendung schwerer als 31.5 kg, gibt sie „Express nicht möglich: Sperrgut.“ aus."
   },
   "items": [
    {
     "id": "c",
     "type": "code",
     "q": "Ihre Methode:",
     "starter": "",
     "checks": [
      {
       "re": "public\\s+void\\s+pruefeVersandart\\s*\\(\\s*\\)",
       "ok": "Methodenkopf",
       "bad": "public void pruefeVersandart()",
       "tip": {
        "e": "Der Kopf von pruefeVersandart stimmt noch nicht. Die Methode gibt nichts zurück. Sie bekommt nichts.",
        "s": "Der Kopf von pruefeVersandart passt noch nicht. Die Methode gibt nichts zurück und hat keine Parameter."
       }
      },
      {
       "re": "art\\.equals\\s*\\(\\s*\"E\"\\s*\\)",
       "ok": "Text mit equals verglichen",
       "bad": "art.equals(\"E\")",
       "tip": {
        "e": "Die Versandart wird noch nicht richtig verglichen. Bei Texten nehmen Sie equals, nicht ==. Express hat das Kürzel E.",
        "s": "Die Versandart wird noch nicht richtig verglichen. Texte vergleichen Sie mit equals, nicht mit ==. Express hat das Kürzel E."
       }
      },
      {
       "re": "&&",
       "ok": "beide Bedingungen mit &&",
       "bad": "Verbinden Sie beide Bedingungen mit &&."
      },
      {
       "re": "gewicht\\s*>\\s*31\\.5",
       "ok": "Grenze 31.5",
       "bad": "gewicht > 31.5",
       "tip": {
        "e": "Die Grenze stimmt noch nicht. Gemeint ist: schwerer als 31,5 kg.",
        "s": "Die Grenze fehlt oder passt nicht. Gemeint ist: schwerer als 31,5 kg."
       }
      }
     ],
     "fb": [
      [
       "art\\s*==\\s*\"E\"",
       "Mit == vergleicht Java nicht den Text. Nutzen Sie art.equals(\"E\")."
      ],
      [
       "\\|\\|",
       "Mit || reicht eine Bedingung. Dann bekäme auch jedes Express-Päckchen die Meldung."
      ]
     ]
    }
   ],
   "tips": [
    "Zwei Bedingungen müssen beide gelten: Express und schwerer als 31.5 kg.",
    [
     {
      "t": "code",
      "code": "public void pruefeVersandart()\n{\n    if (___ && ___)\n    {\n        System.out.println(\"Express nicht möglich: Sperrgut.\");\n    }\n}"
     }
    ],
    [
     {
      "t": "p",
      "x": "Die zweite Bedingung ist `gewicht > 31.5`. Wie vergleichen Sie den Text art mit \"E\"?"
     },
     {
      "t": "code",
      "code": "if (___ && gewicht > 31.5)"
     }
    ]
   ],
   "solution": [
    {
     "t": "code",
     "code": "public void pruefeVersandart()\n{\n    if (art.equals(\"E\") && gewicht > 31.5)\n    {\n        System.out.println(\"Express nicht möglich: Sperrgut.\");\n    }\n}"
    }
   ]
  },
  {
   "id": "A8",
   "nr": "8",
   "tier": "experte",
   "title": "switch oder else if?",
   "min": 6,
   "afb": "III",
   "vh": [
    5
   ],
   "x": {
    "e": "Wann nimmt man switch, wann else if? Ordnen Sie zu und begründen Sie.",
    "s": "Ordnen Sie die Fälle zu und begründen Sie, wann switch und wann else if passt.",
    "f": "Ordnen Sie die Fälle zu und begründen Sie, wann switch und wann else if passt."
   },
   "items": [
    {
     "id": "a",
     "type": "dd",
     "lbl": null,
     "q": null,
     "lay": "groups",
     "zones": [
      {
       "id": "g0",
       "label": "else if",
       "want": [
        "Gewicht in Stufen (bis 2, bis 10 …)",
        "Bestellwert ab 500 Euro versandkostenfrei"
       ]
      },
      {
       "id": "g1",
       "label": "switch",
       "want": [
        "Versandart S, E oder A",
        "Menüauswahl 1, 2 oder 0"
       ]
      }
     ],
     "cards": [
      {
       "id": "c0_0",
       "x": "Gewicht in Stufen (bis 2, bis 10 …)",
       "why": "Bereiche wie „bis 10 kg“ kann switch nicht prüfen, nur feste Werte."
      },
      {
       "id": "c0_1",
       "x": "Bestellwert ab 500 Euro versandkostenfrei",
       "why": "„ab 500“ ist ein Bereich. Dafür braucht man einen Vergleich mit >=."
      },
      {
       "id": "c1_0",
       "x": "Versandart S, E oder A",
       "why": "Drei feste Werte – genau dafür ist switch gemacht."
      },
      {
       "id": "c1_1",
       "x": "Menüauswahl 1, 2 oder 0",
       "why": "Feste Zahlen als Auswahl – passt zu switch."
      }
     ]
    },
    {
     "id": "b",
     "type": "open",
     "lbl": "b",
     "q": "Formulieren Sie eine Regel: Wann nehmen Sie switch, wann else if?"
    }
   ],
   "tips": [
    "switch vergleicht einen Wert mit festen Möglichkeiten. else if kann beliebige Bedingungen prüfen, auch Bereiche.",
    "Bei „bis 10 kg“ und „ab 500 Euro“ geht es um Bereiche. Wie ist es bei S, E, A und 1, 2, 0?",
    "Bereiche → else if. Feste Werte → switch. Formulieren Sie das als Satz mit „wenn …, dann …“."
   ],
   "solution": [
    {
     "t": "ul",
     "items": [
      "else if: Gewichtsstufen, Bestellwert ab 500 Euro",
      "switch: Versandart, Menüauswahl"
     ]
    },
    {
     "t": "p",
     "x": "b) Wenn ein Wert mit wenigen festen Möglichkeiten verglichen wird, ist switch übersichtlicher. Bei Bereichen oder zusammengesetzten Bedingungen braucht man else if."
    }
   ]
  }
 ],
 "quiz": [
  {
   "type": "mc",
   "q": "Welche Kosten liefert die Staffel für 10.0 kg (Standard)?",
   "opts": [
    "7.5",
    "4.5",
    "12.0",
    "45.0"
   ],
   "a": [
    0
   ],
   "expl": "10.0 <= 10 ist wahr."
  },
  {
   "type": "mc",
   "q": "Was passiert, wenn nach einem case das break fehlt?",
   "opts": [
    "Java läuft in den nächsten case weiter.",
    "Das Programm stürzt ab.",
    "Der switch wird übersprungen.",
    "Nichts, break ist freiwillig."
   ],
   "a": [
    0
   ],
   "expl": "Ohne break „fällt“ Java durch."
  },
  {
   "type": "mc",
   "q": "Wie vergleicht man den Text art mit \"E\" in einem if?",
   "opts": [
    "art.equals(\"E\")",
    "art == \"E\"",
    "art = \"E\"",
    "art.equals('E')"
   ],
   "a": [
    0
   ],
   "expl": "Texte vergleicht man mit equals."
  },
  {
   "type": "mc",
   "q": "Warum steht `gewicht <= 2` vor `gewicht <= 10`?",
   "opts": [
    "Die erste wahre Bedingung entscheidet.",
    "Java sortiert die Bedingungen selbst.",
    "Das ist egal.",
    "Wegen der Lesbarkeit."
   ],
   "a": [
    0
   ],
   "expl": "Sonst wäre schon <= 10 für 1 kg wahr."
  }
 ],
 "reflexion": {
  "q": "Erklären Sie an Herrn Nowaks Preisliste, warum die Reihenfolge der else-if-Bedingungen wichtig ist.",
  "a": "Java nimmt die erste wahre Bedingung. Stünde „bis 31,5 kg“ oben, würde auch ein Päckchen mit 1 kg 12 Euro kosten."
 },
 "fehlerAnim": {
  "t": "anim",
  "kind": "vgl",
  "lang": "java",
  "title": "Falsch und richtig im Ablauf",
  "wrong": {
   "files": [
    [
     "Preis.java",
     "public class Preis\n{\n    public static void main(String[] args)\n    {\n        double kosten = 12.0;\n        String art = \"E\";\n        switch (art)\n        {\n            case \"E\":\n                kosten = kosten + 7.5;\n            case \"A\":\n                kosten = 0;\n                break;\n        }\n        System.out.println(\"Kosten: \" + kosten + \" Euro\");\n    }\n}"
    ]
   ],
   "main": "Preis"
  },
  "right": {
   "files": [
    [
     "Preis.java",
     "public class Preis\n{\n    public static void main(String[] args)\n    {\n        double kosten = 12.0;\n        String art = \"E\";\n        switch (art)\n        {\n            case \"E\":\n                kosten = kosten + 7.5;\n                break;\n            case \"A\":\n                kosten = 0;\n                break;\n        }\n        System.out.println(\"Kosten: \" + kosten + \" Euro\");\n    }\n}"
    ]
   ],
   "main": "Preis"
  }
 },
 "eigen": true,
 "bild": {
  "id": "IMG-12.1-E11-01",
  "alt": "Ein Kreisverkehr mit drei Ausfahrten.",
  "prompt": "Flache Vektor-Illustration im freundlichen Lehrbuchstil, Pastellfarben (Gelb #FFF1A8, Hellblau #CFE3FF, Mintgrün #D3F2D9, Rosa #FFD6E2) mit Akzenten in Dunkelblau #2B3A8F, klare dunkle Konturen, leicht verspielt, heller Hintergrund (#FBFAF6). Ort: das helle Büro der wheresoft GmbH, eines kleinen Softwarehauses. Personen jugendlich bis jung erwachsen, divers, freundlich. Motiv: Ein Kreisverkehr mit drei Ausfahrten. An jeder Ausfahrt steht ein unterschiedlich großes Geschenk mit Prozentzeichen (Rabattstaffel). Kein Text, keine Buchstaben, keine Ziffern, keine Logos im Bild.",
  "format": "16:9, mindestens 1600 × 900 Pixel"
 }
};
