/* 12.1-E10 (erzeugt mit tools/reihen/r3.js) */
window.CONTENT = window.CONTENT || {};
window.CONTENT["12.1-E10"] = {
 "situation": "Herr Nowak will wissen: Päckchen oder Paket?",
 "ziel": {
  "e": "Am Ende der Lerneinheit können Sie mit if und else zwischen zwei Fällen entscheiden. Sie können Grenzwerte testen.",
  "s": "Am Ende der Lerneinheit können Sie Verzweigungen mit if und else programmieren, Bedingungen mit Vergleichsoperatoren formulieren und Grenzwerte gezielt testen."
 },
 "ichkann": [
  "Ich kann eine [[Verzweigung]] mit if und else schreiben.",
  "Ich kann eine Bedingung mit <, <=, >, >=, == oder != formulieren.",
  "Ich kann ein [[Struktogramm]] lesen und Grenzwerte testen."
 ],
 "begriffe": [
  "Verzweigung",
  "Struktogramm",
  "Testfall",
  "Methode"
 ],
 "einstieg": [
  {
   "id": "a",
   "type": "mc",
   "lbl": "a",
   "q": {
    "e": "Was liefert eine Methode mit dem Kopf `public double berechneKosten()`?",
    "s": "Was liefert eine Methode mit dem Kopf `public double berechneKosten()`?",
    "f": "Was liefert eine Methode mit dem Kopf `public double berechneKosten()`?"
   },
   "opts": [
    "eine Kommazahl",
    "nichts",
    "einen Text",
    "true oder false"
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
    "e": "Ein Päckchen darf bis 2 kg wiegen. Ist eine Sendung mit genau 2 kg noch ein Päckchen?",
    "s": "Laut Preisliste kostet eine Sendung „bis 2 kg“ 4,50 Euro. Gilt das auch für genau 2,0 kg? Begründen Sie.",
    "f": "Laut Preisliste kostet eine Sendung „bis 2 kg“ 4,50 Euro. Gilt das auch für genau 2,0 kg? Begründen Sie."
   }
  }
 ],
 "einstiegLsg": [
  {
   "t": "ul",
   "items": [
    "a) eine Kommazahl (double)",
    "b) Ja: „bis 2 kg“ heißt 2 kg und weniger, also gewicht <= 2."
   ]
  }
 ],
 "info": [
  {
   "title": "Die Verzweigung: if und else",
   "blocks": [
    {
     "t": "p",
     "x": {
      "e": "Ein Programm muss oft entscheiden. Bis 2 kg kostet der Versand 4,50 Euro, sonst 7,50 Euro. Dafür gibt es **if** (wenn) und **else** (sonst).",
      "s": "Programme müssen oft zwischen Fällen entscheiden: Bis 2 kg kostet der Versand 4,50 Euro, schwerere Sendungen 7,50 Euro. Dafür gibt es die **Verzweigung** mit `if` (wenn) und `else` (sonst).",
      "f": "Programme müssen oft zwischen Fällen entscheiden: Bis 2 kg kostet der Versand 4,50 Euro, schwerere Sendungen 7,50 Euro. Dafür gibt es die **Verzweigung** mit `if` (wenn) und `else` (sonst)."
     }
    },
    {
     "t": "code",
     "code": "public double berechneKosten()\n    {\n        if (gewicht <= 2)\n        {\n            return 4.5;\n        }\n        else\n        {\n            return 7.5;\n        }\n    }",
     "title": "in Sendung"
    },
    {
     "t": "nsd",
     "body": [
      {
       "if": "gewicht <= 2",
       "then": [
        "gib 4.5 zurück"
       ],
       "else": [
        "gib 7.5 zurück"
       ]
      }
     ],
     "title": "berechneKosten()"
    },
    {
     "t": "ul",
     "items": [
      {
       "e": "Hinter `if` steht die **Bedingung** in runden Klammern.",
       "s": "Hinter `if` steht in runden Klammern eine **Bedingung**. Sie ist entweder wahr (true) oder falsch (false).",
       "f": "Hinter `if` steht in runden Klammern eine **Bedingung**. Sie ist entweder wahr (true) oder falsch (false)."
      },
      {
       "e": "Ist sie wahr, läuft der if-Teil. Sonst läuft der else-Teil.",
       "s": "Ist die Bedingung wahr, läuft der if-Zweig, sonst der else-Zweig. Es läuft immer genau einer der beiden.",
       "f": "Ist die Bedingung wahr, läuft der if-Zweig, sonst der else-Zweig. Es läuft immer genau einer der beiden."
      },
      {
       "e": "`else` hat **keine** eigene Bedingung.",
       "s": "`else` hat **keine** eigene Bedingung – es gilt für alle übrigen Fälle.",
       "f": "`else` hat **keine** eigene Bedingung – es gilt für alle übrigen Fälle."
      }
     ]
    },
    {
     "t": "box",
     "kind": "merke",
     "x": {
      "e": "Struktogramm: Oben steht die Bedingung. Links der Ja-Fall, rechts der Nein-Fall.",
      "s": "Im **Struktogramm** steht die Bedingung im Dreieck. Links steht, was bei „ja“ (true) passiert, rechts der Fall „nein“ (false).",
      "f": "Im **Struktogramm** steht die Bedingung im Dreieck. Links steht, was bei „ja“ (true) passiert, rechts der Fall „nein“ (false)."
     }
    },
    {
     "t": "anim",
     "kind": "mal",
     "title": "An der Weggabelung",
     "szene": "<svg viewBox=\"0 0 1920 1080\" role=\"img\" aria-label=\"Eine Weggabelung mit Wegweiser. Eine Figur, die eine Sendung darstellt, geht einen der beiden Wege.\"><g class=\"ma-bild\"><image href=\"img/IMG-12.1-E10-01.webp\" width=\"1920\" height=\"1080\"/><image href=\"img/mal/12.1-E10-flicken0.webp\" x=\"1006\" y=\"475\" width=\"325\" height=\"529\"/></g><g class=\"ma-s\" data-k=\"bed\"><rect x=\"585.5\" y=\"166.5\" width=\"415\" height=\"77\" rx=\"12\"/><text x=\"793\" y=\"207\" font-size=\"44\">gewicht &lt;= 2 ?</text></g><g data-k=\"wegweiser\"><text x=\"752\" y=\"343\" font-size=\"40\" transform=\"rotate(-11 752 343)\">wahr</text><text x=\"850\" y=\"440\" font-size=\"40\" transform=\"rotate(12 850 440)\">falsch</text></g><g class=\"ma-s\" data-k=\"r1\" data-h><rect x=\"231.5\" y=\"277\" width=\"305\" height=\"70\" rx=\"12\"/><text x=\"384\" y=\"314\" font-size=\"40\">return 4.5;</text></g><g class=\"ma-s\" data-k=\"r2\" data-h><rect x=\"977.5\" y=\"265\" width=\"305\" height=\"70\" rx=\"12\"/><text x=\"1130\" y=\"302\" font-size=\"40\">return 7.5;</text></g><g data-s=\"zwei\" data-c=\"1168 733\"><image href=\"img/mal/12.1-E10-figur.webp\" x=\"1012\" y=\"481\" width=\"312\" height=\"504\"/><g class=\"ma-s\"><rect x=\"1025\" y=\"350.5\" width=\"286\" height=\"109\" rx=\"12\"/><text x=\"1168\" y=\"407\" font-size=\"62\">2.5 kg</text></g></g><g data-s=\"eins\" data-c=\"1168 733\"><image href=\"img/mal/12.1-E10-figur.webp\" x=\"1012\" y=\"481\" width=\"312\" height=\"504\"/><g class=\"ma-s\"><rect x=\"1025\" y=\"350.5\" width=\"286\" height=\"109\" rx=\"12\"/><text x=\"1168\" y=\"407\" font-size=\"62\">1.5 kg</text></g></g></svg>",
     "steps": [
      {
       "x": "Eine Sendung kommt an eine Weggabelung. Auf dem Schild steht die **Bedingung**: `gewicht <= 2`. Dahinter liegen zwei Wege."
      },
      {
       "x": "Die erste Sendung wiegt 1,5 kg. An der Gabelung prüft Java die Bedingung mit diesem Wert: `1.5 <= 2`.",
       "f": {
        "bed": "w"
       },
       "ort": {
        "eins": [
         790,
         745,
         0.52
        ]
       },
       "flug": [
        {
         "w": "eins",
         "ueber": [
          [
           960,
           850
          ],
          [
           800,
           860
          ]
         ],
         "huepf": 6,
         "dauer": 2600
        }
       ]
      },
      {
       "x": "Die Bedingung ist **wahr**. Die Sendung nimmt den `if`-Weg und kostet 4,50 Euro. Der andere Weg wird nicht betreten.",
       "an": [
        "r1"
       ],
       "f": {
        "bed": "g",
        "r1": "g"
       },
       "ort": {
        "eins": [
         600,
         660,
         0.46
        ]
       },
       "flug": [
        {
         "w": "eins",
         "ueber": [
          [
           700,
           715
          ]
         ],
         "huepf": 4,
         "dauer": 1900
        }
       ]
      },
      {
       "x": "Die zweite Sendung wiegt 2,5 kg. Java prüft wieder: `2.5 <= 2`.",
       "an": [
        "r1"
       ],
       "f": {
        "bed": "w"
       },
       "ort": {
        "eins": [
         600,
         660,
         0.46
        ],
        "zwei": [
         790,
         745,
         0.52
        ]
       },
       "flug": [
        {
         "w": "zwei",
         "huepf": 3,
         "dauer": 1700
        }
       ]
      },
      {
       "x": "Die Bedingung ist **falsch**. Die Sendung nimmt den `else`-Weg und kostet 7,50 Euro.",
       "an": [
        "r1",
        "r2"
       ],
       "f": {
        "bed": "r",
        "r2": "g"
       },
       "ort": {
        "eins": [
         600,
         660,
         0.46
        ],
        "zwei": [
         1035,
         455,
         0.3
        ]
       },
       "flug": [
        {
         "w": "zwei",
         "ueber": [
          [
           935,
           610
          ],
          [
           1050,
           575
          ],
          [
           960,
           490
          ]
         ],
         "huepf": 7,
         "dauer": 2700
        }
       ]
      },
      {
       "x": "Jede Sendung geht genau **einen** der beiden Wege, nie beide und nie keinen.",
       "an": [
        "r1",
        "r2"
       ],
       "ort": {
        "eins": [
         600,
         660,
         0.46
        ],
        "zwei": [
         1035,
         455,
         0.3
        ]
       }
      }
     ],
     "start": {
      "zwei": [
       790,
       905,
       0.6,
       0,
       0
      ]
     },
     "quiz": {
      "4": {
       "q": "Welchen Weg nimmt die Sendung mit 2,5 kg?",
       "opts": [
        "den if-Weg",
        "den else-Weg",
        "beide nacheinander"
       ],
       "ok": 1,
       "why": "2.5 <= 2 ist falsch. Deshalb läuft der else-Teil, und nur dieser."
      }
     }
    }
   ]
  },
  {
   "title": "Vergleichsoperatoren",
   "blocks": [
    {
     "t": "table",
     "head": [
      "**Operator**",
      "**Bedeutung**",
      "**Beispiel**"
     ],
     "rows": [
      [
       "`<`",
       "kleiner",
       "`gewicht < 2`"
      ],
      [
       "`<=`",
       "kleiner oder gleich (höchstens, bis)",
       "`gewicht <= 2`"
      ],
      [
       "`>`",
       "größer",
       "`gewicht > 31.5`"
      ],
      [
       "`>=`",
       "größer oder gleich (mindestens, ab)",
       "`gewicht >= 10`"
      ],
      [
       "`==`",
       "gleich",
       "`anzahl == 1`"
      ],
      [
       "`!=`",
       "ungleich",
       "`wahl != 0`"
      ]
     ]
    },
    {
     "t": "box",
     "kind": "achtung",
     "x": {
      "e": "`=` speichert einen Wert. `==` vergleicht. In der Bedingung steht `==`.",
      "s": "`=` ist eine Zuweisung, `==` ein Vergleich. Und `=<` oder `=>` gibt es in Java nicht: Es heißt `<=` und `>=`.",
      "f": "`=` ist eine Zuweisung, `==` ein Vergleich. Und `=<` oder `=>` gibt es in Java nicht: Es heißt `<=` und `>=`."
     }
    }
   ]
  },
  {
   "title": "Die Regel in der Klasse Sendung",
   "blocks": [
    {
     "t": "p",
     "x": {
      "e": "Die Klasse Sendung speichert Empfänger und Gewicht. Sie rechnet die Kosten selbst aus und zeigt sich an.",
      "s": "Die Klasse `Sendung` speichert Empfänger und Gewicht, berechnet die Versandkosten selbst und zeigt sich mit `anzeigen()` an.",
      "f": "Die Klasse `Sendung` speichert Empfänger und Gewicht, berechnet die Versandkosten selbst und zeigt sich mit `anzeigen()` an."
     }
    },
    {
     "t": "code",
     "code": "public class Sendung\n{\n    private String empfaenger;\n    private double gewicht;   // in kg\n\n    public Sendung(String empfaenger, double gewicht)\n    {\n        this.empfaenger = empfaenger;\n        this.gewicht = gewicht;\n    }\n\n    public double berechneKosten()\n    {\n        if (gewicht <= 2)\n        {\n            return 4.5;\n        }\n        else\n        {\n            return 7.5;\n        }\n    }\n\n    public void anzeigen()\n    {\n        System.out.println(empfaenger + \": \" + gewicht + \" kg, \" + berechneKosten() + \" Euro\");\n    }\n}",
     "title": "Sendung.java"
    },
    {
     "t": "code",
     "code": "Sendung s1 = new Sendung(\"Café Morgenrot\", 2.0);\ns1.anzeigen();",
     "title": "in main",
     "out": "Café Morgenrot: 2.0 kg, 4.5 Euro"
    },
    {
     "t": "uml",
     "name": "Sendung",
     "attrs": [
      "- empfaenger : String",
      "- gewicht : double"
     ],
     "meths": [
      "+ Sendung(empfaenger : String, gewicht : double)",
      "+ berechneKosten() : double",
      "+ anzeigen() : void"
     ],
     "cap": "Klasse Sendung nach dieser Lerneinheit"
    },
    {
     "t": "anim",
     "kind": "java",
     "auto": true,
     "title": "Welcher Weg wird genommen?",
     "files": [
      {
       "name": "VersandTest.java",
       "code": "public class VersandTest\n{\n    public static void main(String[] args)\n    {\n        Sendung s1 = new Sendung(\"Café Morgenrot\", 2.0);\n        Sendung s2 = new Sendung(\"Autohaus Ruhrblick\", 2.5);\n        double k1 = s1.berechneKosten();\n        double k2 = s2.berechneKosten();\n    }\n}"
      },
      {
       "name": "Sendung.java",
       "code": "public class Sendung\n{\n    private String empfaenger;\n    private double gewicht;\n\n    public Sendung(String empfaenger, double gewicht)\n    {\n        this.empfaenger = empfaenger;\n        this.gewicht = gewicht;\n    }\n\n    public double berechneKosten()\n    {\n        if (gewicht <= 2)\n        {\n            return 4.5;\n        }\n        else\n        {\n            return 7.5;\n        }\n    }\n}"
      }
     ],
     "main": "VersandTest",
     "max": 40,
     "vary": {
      "label": "Gewicht der ersten Sendung (kg)",
      "find": "\"Café Morgenrot\", 2.0",
      "tpl": "\"Café Morgenrot\", {v}",
      "values": [
       "2.0",
       "1.5",
       "2.1"
      ]
     }
    }
   ]
  },
  {
   "title": "Grenzwerte testen",
   "blocks": [
    {
     "t": "p",
     "x": {
      "e": "Fehler passieren oft genau an der Grenze. Testen Sie darum direkt an der Grenze und knapp daneben.",
      "s": "Fehler stecken oft genau an der Grenze: `<` statt `<=` fällt bei 1,5 kg nicht auf, aber bei 2,0 kg. Testen Sie deshalb den **Grenzwert** und je einen Wert knapp darunter und darüber.",
      "f": "Fehler stecken oft genau an der Grenze: `<` statt `<=` fällt bei 1,5 kg nicht auf, aber bei 2,0 kg. Testen Sie deshalb den **Grenzwert** und je einen Wert knapp darunter und darüber."
     }
    },
    {
     "t": "table",
     "head": [
      "**Testfall**",
      "**gewicht**",
      "**erwartet**"
     ],
     "rows": [
      [
       "unter der Grenze",
       "1.5",
       "4.5"
      ],
      [
       "genau auf der Grenze",
       "2.0",
       "4.5"
      ],
      [
       "knapp über der Grenze",
       "2.1",
       "7.5"
      ]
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
   "title": "Bedingungen auswerten",
   "min": 4,
   "afb": "I",
   "vh": [
    1
   ],
   "x": {
    "e": "Die Sendung wiegt genau 2.0 kg. Welche Bedingungen sind wahr, welche falsch? Ziehen Sie jede Karte auf die richtige Seite.",
    "s": "Eine Sendung wiegt genau 2.0 kg. Sortieren Sie: Welche Bedingungen sind wahr (true), welche falsch (false)?",
    "f": "Eine Sendung wiegt genau 2.0 kg. Sortieren Sie: Welche Bedingungen sind wahr (true), welche falsch (false)?"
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
       "label": "true",
       "want": [
        "gewicht <= 2",
        "gewicht >= 2",
        "gewicht == 2"
       ]
      },
      {
       "id": "g1",
       "label": "false",
       "want": [
        "gewicht < 2",
        "gewicht > 2",
        "gewicht != 2"
       ]
      }
     ],
     "cards": [
      {
       "id": "c0_0",
       "x": "gewicht <= 2",
       "why": "2 ist kleiner oder gleich 2 – das stimmt."
      },
      {
       "id": "c0_1",
       "x": "gewicht >= 2",
       "why": "2 ist größer oder gleich 2 – das stimmt."
      },
      {
       "id": "c0_2",
       "x": "gewicht == 2",
       "why": "2 ist gleich 2 – das stimmt."
      },
      {
       "id": "c1_0",
       "x": "gewicht < 2",
       "why": "2 ist nicht echt kleiner als 2."
      },
      {
       "id": "c1_1",
       "x": "gewicht > 2",
       "why": "2 ist nicht echt größer als 2."
      },
      {
       "id": "c1_2",
       "x": "gewicht != 2",
       "why": "!= heißt ungleich. 2 ist aber gleich 2."
      }
     ]
    }
   ],
   "tips": [
    "Setzen Sie für gewicht die Zahl 2 ein und lesen Sie die Bedingung laut: „2 kleiner oder gleich 2?“",
    "`<` und `>` sind „echt kleiner“ und „echt größer“. Bei genau 2 sind beide falsch. Wie ist es bei `<=`, `>=`, `==`, `!=`?",
    "Falsch sind `gewicht < 2` und `gewicht > 2`. Eine weitere Karte ist auch falsch: die mit „ungleich“."
   ],
   "solution": [
    {
     "t": "ul",
     "items": [
      "true: `gewicht <= 2`, `gewicht >= 2`, `gewicht == 2`",
      "false: `gewicht < 2`, `gewicht > 2`, `gewicht != 2`"
     ]
    }
   ]
  },
  {
   "id": "A2",
   "nr": "2",
   "tier": "basis",
   "title": "Die Kostenregel zusammensetzen",
   "min": 5,
   "afb": "I",
   "vh": [
    3
   ],
   "x": {
    "e": "Bauen Sie den Rumpf von `berechneKosten()`: bis 2 kg 4.5 Euro, sonst 7.5 Euro. Drei Bausteine passen nicht.",
    "s": "Setzen Sie den Rumpf von `berechneKosten()` zusammen: bis 2 kg 4.5 Euro, sonst 7.5 Euro. Drei Bausteine sind Ablenker.",
    "f": "Setzen Sie den Rumpf von `berechneKosten()` zusammen: bis 2 kg 4.5 Euro, sonst 7.5 Euro. Drei Bausteine sind Ablenker."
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
       "label": "Methode berechneKosten()",
       "head": "public double berechneKosten()\n{",
       "foot": "}",
       "want": [
        "if (gewicht <= 2)",
        "{",
        "    return 4.5;",
        "}",
        "else",
        "{",
        "    return 7.5;",
        "}"
       ],
       "ord": true,
       "ph": "Bausteine hierher ziehen"
      }
     ],
     "cards": [
      {
       "id": "p0",
       "x": "if (gewicht <= 2)"
      },
      {
       "id": "p1",
       "x": "{"
      },
      {
       "id": "p2",
       "x": "    return 4.5;"
      },
      {
       "id": "p3",
       "x": "}"
      },
      {
       "id": "p4",
       "x": "else"
      },
      {
       "id": "p5",
       "x": "{"
      },
      {
       "id": "p6",
       "x": "    return 7.5;"
      },
      {
       "id": "p7",
       "x": "}"
      },
      {
       "id": "d0",
       "x": "if (gewicht => 2)",
       "why": "`=>` gibt es in Java nicht. „Kleiner oder gleich“ heißt `<=`."
      },
      {
       "id": "d1",
       "x": "else (gewicht > 2)",
       "why": "`else` hat keine Bedingung. Es gilt einfach für alle anderen Fälle."
      },
      {
       "id": "d2",
       "x": "if gewicht <= 2",
       "why": "Die Bedingung steht immer in runden Klammern: `if (gewicht <= 2)`."
      }
     ]
    }
   ],
   "tips": [
    "Erst kommt `if` mit der Bedingung, dann der Block für „ja“. Danach `else` und der Block für „nein“.",
    [
     {
      "t": "p",
      "x": "Das Gerüst:"
     },
     {
      "t": "code",
      "code": "if (___)\n{\n    return ___;\n}\nelse\n{\n    return ___;\n}"
     }
    ],
    [
     {
      "t": "p",
      "x": "Fast fertig. Welche Bedingung gehört hinter if?"
     },
     {
      "t": "code",
      "code": "if (___)\n{\n    return 4.5;\n}\nelse\n{\n    return 7.5;\n}"
     }
    ]
   ],
   "solution": [
    {
     "t": "code",
     "code": "public double berechneKosten()\n    {\n        if (gewicht <= 2)\n        {\n            return 4.5;\n        }\n        else\n        {\n            return 7.5;\n        }\n    }"
    }
   ]
  },
  {
   "id": "A3",
   "nr": "3",
   "tier": "basis",
   "title": "Die Klasse Sendung schreiben",
   "min": 10,
   "afb": "I",
   "vh": [
    3
   ],
   "pc": true,
   "produkt": true,
   "x": {
    "e": "Schreiben Sie im Code-Fenster die Klasse `Sendung` aus der Information. Klicken Sie auf **🔍 Code prüfen**. ByteBach testet mit 1.5, 2.0 und 2.1 kg.",
    "s": "Schreiben Sie im Code-Fenster die Klasse `Sendung` aus der Information. **🔍 Code prüfen** testet `berechneKosten()` mit den drei Grenzwert-Testfällen.",
    "f": "Schreiben Sie im Code-Fenster die Klasse `Sendung` aus der Information. **🔍 Code prüfen** testet `berechneKosten()` mit den drei Grenzwert-Testfällen."
   },
   "items": [
    {
     "id": "c",
     "type": "code",
     "q": "Ihre Klasse Sendung:",
     "starter": "",
     "checks": [
      {
       "re": "public\\s+class\\s+Sendung\\b",
       "ok": "Klasse Sendung",
       "bad": "Klassenkopf: public class Sendung",
       "tip": {
        "e": "Der Kopf der Klasse stimmt noch nicht. Die Klasse ist öffentlich. Sie heißt Sendung.",
        "s": "Der Klassenkopf fehlt oder passt nicht. Die Klasse ist öffentlich und heißt genau Sendung."
       }
      },
      {
       "re": "public\\s+double\\s+berechneKosten\\s*\\(\\s*\\)",
       "ok": "Methode berechneKosten()",
       "bad": "public double berechneKosten()",
       "tip": {
        "e": "Die Methode berechneKosten fehlt oder ihr Kopf stimmt nicht. Sie gibt eine Kommazahl zurück. Sie bekommt nichts.",
        "s": "Die Methode berechneKosten fehlt oder ihr Kopf passt nicht. Sie ist öffentlich, gibt eine Kommazahl zurück und hat keine Parameter."
       }
      },
      {
       "re": "if\\s*\\(\\s*gewicht\\s*<=\\s*2(\\.0)?\\s*\\)",
       "ok": "Bedingung gewicht <= 2",
       "bad": "if (gewicht <= 2)",
       "tip": {
        "e": "Die Bedingung stimmt noch nicht. Bis 2 kg gilt der günstige Preis. Auch genau 2 kg sind noch günstig.",
        "s": "Die Bedingung für leichte Sendungen fehlt oder passt nicht. Bis einschließlich 2 kg gilt der günstige Preis."
       }
      },
      {
       "re": "\\belse\\b",
       "ok": "else-Zweig",
       "bad": "else { return 7.5; }",
       "tip": {
        "e": "Es fehlt der Fall „sonst“: Alle schwereren Sendungen kosten 7,50 Euro.",
        "s": "Der Fall für alle schwereren Sendungen fehlt noch. Sonst kostet der Versand 7,50 Euro."
       }
      }
     ],
     "fb": [
      [
       "if\\s*\\(\\s*gewicht\\s*<\\s*2(\\.0)?\\s*\\)",
       "Mit `<` kostet eine Sendung mit genau 2.0 kg schon 7.5 Euro. „Bis 2 kg“ heißt `<=`."
      ],
      [
       "=<|=>",
       "`=<` und `=>` gibt es nicht. Schreiben Sie `<=` oder `>=`."
      ],
      [
       "else\\s*\\(",
       "`else` hat keine Bedingung."
      ],
      [
       "if\\s*\\([^)]*\\)\\s*;",
       "Nach `if (…)` steht kein Semikolon. Sonst gehört der Block nicht mehr zum if."
      ]
     ]
    },
    {
     "id": "d",
     "type": "probe",
     "q": "ByteBach testet Ihren Code:",
     "tests": [
      {
       "t": "1.5 kg → 4.5",
       "code": "System.out.println(new Sendung(\"Test\", 1.5).berechneKosten());",
       "expect": "4.5"
      },
      {
       "t": "2.0 kg → 4.5",
       "code": "System.out.println(new Sendung(\"Test\", 2.0).berechneKosten());",
       "expect": "4.5"
      },
      {
       "t": "2.1 kg → 7.5",
       "code": "System.out.println(new Sendung(\"Test\", 2.1).berechneKosten());",
       "expect": "7.5"
      }
     ]
    }
   ],
   "tips": [
    "Die Klasse steht in der Information. Achten Sie besonders auf die Bedingung und die geschweiften Klammern.",
    [
     {
      "t": "p",
      "x": "Das Gerüst der Methode:"
     },
     {
      "t": "code",
      "code": "public double berechneKosten()\n{\n    if (___)\n    {\n        return 4.5;\n    }\n    else\n    {\n        return ___;\n    }\n}"
     }
    ],
    [
     {
      "t": "p",
      "x": "Alles steht bis auf die Bedingung. „Bis 2 kg“ – welcher Operator?"
     },
     {
      "t": "code",
      "code": "if (gewicht ___ 2)"
     }
    ]
   ],
   "tip3s": [
    {
     "t": "p",
     "x": "Methode und Zweige stehen wie in der Information. Prüfen Sie zum Schluss die Bedingung: „bis 2 kg“ schließt 2 kg mit ein."
    }
   ],
   "solution": [
    {
     "t": "code",
     "code": "public class Sendung\n{\n    private String empfaenger;\n    private double gewicht;   // in kg\n\n    public Sendung(String empfaenger, double gewicht)\n    {\n        this.empfaenger = empfaenger;\n        this.gewicht = gewicht;\n    }\n\n    public double berechneKosten()\n    {\n        if (gewicht <= 2)\n        {\n            return 4.5;\n        }\n        else\n        {\n            return 7.5;\n        }\n    }\n\n    public void anzeigen()\n    {\n        System.out.println(empfaenger + \": \" + gewicht + \" kg, \" + berechneKosten() + \" Euro\");\n    }\n}"
    }
   ]
  },
  {
   "id": "A4",
   "nr": "4",
   "tier": "standard",
   "title": "Testfälle mit Grenzwerten",
   "min": 6,
   "afb": "II",
   "vh": [
    1
   ],
   "x": {
    "e": "Füllen Sie die Tabelle aus. Was ergibt die Bedingung? Was kostet der Versand?",
    "s": "Ergänzen Sie für jeden Testfall den Wert der Bedingung und die Versandkosten.",
    "f": "Ergänzen Sie für jeden Testfall den Wert der Bedingung und die Versandkosten."
   },
   "items": [
    {
     "id": "a",
     "type": "trace",
     "head": [
      "gewicht",
      "gewicht <= 2",
      "Kosten in Euro"
     ],
     "rows": [
      [
       "0.5",
       "true",
       "4.5"
      ],
      [
       "2.0",
       "true",
       "4.5"
      ],
      [
       "2.1",
       "false",
       "7.5"
      ],
      [
       "12.0",
       "false",
       "7.5"
      ]
     ]
    }
   ],
   "tips": [
    "Setzen Sie jedes Gewicht in die Bedingung ein. true → 4.5, false → 7.5.",
    "0.5 und 2.0 erfüllen die Bedingung. Was ist mit 2.1 und 12.0?",
    "Die Bedingung ist true, true, false, false. Welche Kosten gehören dazu?"
   ],
   "solution": [
    {
     "t": "table",
     "head": [
      "gewicht",
      "gewicht <= 2",
      "Kosten"
     ],
     "rows": [
      [
       "0.5",
       "true",
       "4.5"
      ],
      [
       "2.0",
       "true",
       "4.5"
      ],
      [
       "2.1",
       "false",
       "7.5"
      ],
      [
       "12.0",
       "false",
       "7.5"
      ]
     ]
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
    "s": "Finden Sie die drei Fehler in dieser Methode.",
    "f": "Finden Sie die drei Fehler in dieser Methode."
   },
   "items": [
    {
     "id": "a",
     "type": "bugs",
     "lines": [
      "public double berechneKosten()",
      "{",
      "    if (gewicht < 2)",
      "    {",
      "        return 4.5;",
      "    }",
      "    else (gewicht > 2)",
      "    {",
      "        return \"7.5\";",
      "    }",
      "}"
     ],
     "errors": {
      "3": "Mit < kostet genau 2.0 kg schon 7.5 Euro. Richtig: gewicht <= 2",
      "7": "else hat keine Bedingung. Richtig: else",
      "9": "Die Methode liefert double, keinen Text. Richtig: return 7.5;"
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
    "Prüfen Sie: die Grenze, den else-Teil und den Rückgabewert.",
    "Ein Fehler steckt in der if-Bedingung, einer hinter else. Suchen Sie noch einen.",
    "Zwei Fehler haben Sie mit Tipp 2. Schauen Sie sich die Zeilen mit `return` an: Passt alles zum Rückgabetyp double?"
   ],
   "solution": [
    {
     "t": "ul",
     "items": [
      "Zeile 3: `if (gewicht <= 2)`",
      "Zeile 7: `else` ohne Bedingung",
      "Zeile 9: `return 7.5;` ohne Anführungszeichen"
     ]
    }
   ]
  },
  {
   "id": "A6",
   "nr": "6",
   "tier": "standard",
   "title": "Das Testprogramm für Herrn Nowak",
   "min": 12,
   "afb": "II",
   "vh": [
    3
   ],
   "pc": true,
   "produkt": true,
   "x": {
    "e": "Schreiben Sie `VersandTest`. Legen Sie drei Sendungen an: Zweirad Brenner 1.5 kg, Café Morgenrot 2.0 kg, Autohaus Ruhrblick GmbH 6.0 kg. Zeigen Sie alle drei an.",
    "s": "Schreiben Sie die Klasse `VersandTest`. Sie erzeugt drei Sendungen (Zweirad Brenner 1.5 kg, Café Morgenrot 2.0 kg, Autohaus Ruhrblick GmbH 6.0 kg) und zeigt sie an. Prüfen Sie, ob der Grenzfall richtig berechnet wird.",
    "f": "Schreiben Sie die Klasse `VersandTest`. Sie erzeugt drei Sendungen (Zweirad Brenner 1.5 kg, Café Morgenrot 2.0 kg, Autohaus Ruhrblick GmbH 6.0 kg) und zeigt sie an. Prüfen Sie, ob der Grenzfall richtig berechnet wird."
   },
   "items": [
    {
     "id": "c",
     "type": "code",
     "q": "Ihre Klasse VersandTest:",
     "starter": "",
     "checks": [
      {
       "re": "new\\s+Sendung\\s*\\([^)]*\\)[\\s\\S]*new\\s+Sendung\\s*\\([^)]*\\)[\\s\\S]*new\\s+Sendung",
       "ok": "drei Sendungen erzeugt",
       "bad": "Erzeugen Sie drei Sendungen mit new."
      },
      {
       "re": "new\\s+Sendung\\s*\\(\\s*\"Café Morgenrot\"\\s*,\\s*2(\\.0)?\\s*\\)",
       "ok": "Grenzfall 2.0 kg dabei",
       "bad": "Café Morgenrot mit 2.0 kg"
      },
      {
       "re": "\\w+\\.anzeigen\\s*\\(\\s*\\)\\s*;[\\s\\S]*\\w+\\.anzeigen\\s*\\(\\s*\\)\\s*;[\\s\\S]*\\w+\\.anzeigen\\s*\\(\\s*\\)\\s*;",
       "ok": "alle drei angezeigt",
       "bad": "s1.anzeigen(); s2.anzeigen(); s3.anzeigen();",
       "tip": {
        "e": "Noch nicht alle drei Sendungen werden angezeigt. Jede Sendung braucht einen Aufruf von anzeigen.",
        "s": "Es werden noch nicht alle drei Sendungen angezeigt. Rufen Sie anzeigen an jeder Sendung einmal auf."
       }
      }
     ],
     "fb": [
      [
       "new\\s+Sendung\\s*\\(\\s*[\\d.]+\\s*,",
       "Erst kommt der Empfänger, dann das Gewicht: new Sendung(\"Café Morgenrot\", 2.0)."
      ],
      [
       "(^|[;{}\\s])anzeigen\\s*\\(\\s*\\)\\s*;",
       "anzeigen() braucht ein Objekt: s1.anzeigen();"
      ]
     ],
     "out": "Zweirad Brenner: 1.5 kg, 4.5 Euro\nCafé Morgenrot: 2.0 kg, 4.5 Euro\nAutohaus Ruhrblick GmbH: 6.0 kg, 7.5 Euro"
    }
   ],
   "tips": [
    "Drei Objekte erzeugen, dann jedes anzeigen lassen.",
    [
     {
      "t": "p",
      "x": "Das Gerüst:"
     },
     {
      "t": "code",
      "code": "public class VersandTest\n{\n    public static void main(String[] args)\n    {\n        Sendung s1 = new Sendung(\"Zweirad Brenner\", 1.5);\n        Sendung s2 = ___;\n        Sendung s3 = ___;\n        s1.anzeigen();\n        ___\n    }\n}"
     }
    ],
    [
     {
      "t": "p",
      "x": "Fast fertig:"
     },
     {
      "t": "code",
      "code": "Sendung s1 = new Sendung(\"Zweirad Brenner\", 1.5);\nSendung s2 = new Sendung(\"Café Morgenrot\", 2.0);\nSendung s3 = new Sendung(\"Autohaus Ruhrblick GmbH\", 6.0);\ns1.anzeigen();\n___\n___"
     }
    ]
   ],
   "tip3s": [
    {
     "t": "p",
     "x": "Die drei Sendungen sind angelegt wie s1. Jetzt ruft jede Sendung anzeigen() auf."
    }
   ],
   "solution": [
    {
     "t": "code",
     "code": "public class VersandTest\n{\n    public static void main(String[] args)\n    {\n        Sendung s1 = new Sendung(\"Zweirad Brenner\", 1.5);\n        Sendung s2 = new Sendung(\"Café Morgenrot\", 2.0);\n        Sendung s3 = new Sendung(\"Autohaus Ruhrblick GmbH\", 6.0);\n        s1.anzeigen();\n        s2.anzeigen();\n        s3.anzeigen();\n    }\n}",
     "title": "VersandTest.java",
     "out": "Zweirad Brenner: 1.5 kg, 4.5 Euro\nCafé Morgenrot: 2.0 kg, 4.5 Euro\nAutohaus Ruhrblick GmbH: 6.0 kg, 7.5 Euro"
    }
   ]
  },
  {
   "id": "A7",
   "nr": "7",
   "tier": "experte",
   "title": "Sperrgut erkennen",
   "min": 6,
   "afb": "III",
   "vh": [
    2,
    3
   ],
   "pc": true,
   "x": {
    "e": "Über 31.5 kg ist eine Sendung Sperrgut. Schreiben Sie `istSperrgut()`. Sie gibt true oder false zurück.",
    "s": "Sendungen über 31.5 kg sind Sperrgut und gehen per Spedition. Schreiben Sie die Methode `istSperrgut()`, die true oder false zurückgibt. Zeichnen Sie dazu ein Struktogramm auf Papier.",
    "f": "Sendungen über 31.5 kg sind Sperrgut und gehen per Spedition. Schreiben Sie die Methode `istSperrgut()`, die true oder false zurückgibt. Zeichnen Sie dazu ein Struktogramm auf Papier."
   },
   "items": [
    {
     "id": "c",
     "type": "code",
     "q": "Ihre Methode:",
     "starter": "",
     "checks": [
      {
       "re": "public\\s+boolean\\s+istSperrgut\\s*\\(\\s*\\)",
       "ok": "Methodenkopf mit boolean",
       "bad": "public boolean istSperrgut()",
       "tip": {
        "e": "Der Kopf von istSperrgut stimmt noch nicht. Die Methode gibt true oder false zurück. Sie bekommt nichts.",
        "s": "Der Kopf von istSperrgut passt noch nicht. Die Methode liefert true oder false und hat keine Parameter."
       }
      },
      {
       "re": "gewicht\\s*>\\s*31\\.5",
       "ok": "Grenze 31.5 mit >",
       "bad": "gewicht > 31.5",
       "tip": {
        "e": "Die Grenze stimmt noch nicht. Sperrgut ist schwerer als 31,5 kg. Genau 31,5 kg ist noch kein Sperrgut.",
        "s": "Die Grenze fehlt oder passt nicht. Sperrgut ist alles, was schwerer als 31,5 kg ist. Genau 31,5 kg ist noch kein Sperrgut."
       }
      }
     ],
     "fb": [
      [
       "gewicht\\s*>=\\s*31\\.5",
       "Genau 31.5 kg ist noch ein Paket. „Über 31.5 kg“ heißt `>`."
      ]
     ]
    },
    {
     "id": "b",
     "type": "field",
     "lbl": "b",
     "q": "Was liefert `istSperrgut()` bei genau 31.5 kg?",
     "accept": [
      "false"
     ],
     "fb": [
      [
       "true",
       "31.5 > 31.5 ist falsch. Genau 31.5 kg ist noch kein Sperrgut."
      ]
     ]
    }
   ],
   "tips": [
    "Die Methode liefert einen Wahrheitswert. Ein Vergleich ist selbst schon true oder false.",
    [
     {
      "t": "code",
      "code": "public boolean istSperrgut()\n{\n    return ___;\n}"
     }
    ],
    [
     {
      "t": "p",
      "x": "Vergleichen Sie gewicht mit 31.5. „Über“ heißt …"
     },
     {
      "t": "code",
      "code": "return gewicht ___ 31.5;"
     }
    ]
   ],
   "solution": [
    {
     "t": "code",
     "code": "public boolean istSperrgut()\n{\n    return gewicht > 31.5;\n}"
    },
    {
     "t": "p",
     "x": "b) false"
    },
    {
     "t": "p",
     "x": "Auch richtig: mit if/else true bzw. false zurückgeben."
    }
   ]
  },
  {
   "id": "A8",
   "nr": "8",
   "tier": "experte",
   "title": "Zwei Bedingungen verbinden",
   "min": 6,
   "afb": "III",
   "vh": [
    1,
    2
   ],
   "x": {
    "e": "Ein Päckchen wiegt mehr als 0 kg und höchstens 2 kg. Welche Bedingung passt?",
    "s": "Ein gültiges Päckchen wiegt mehr als 0 kg und höchstens 2 kg. Wählen Sie die passende Bedingung und begründen Sie.",
    "f": "Ein gültiges Päckchen wiegt mehr als 0 kg und höchstens 2 kg. Wählen Sie die passende Bedingung und begründen Sie."
   },
   "items": [
    {
     "id": "a",
     "type": "mc",
     "lbl": "a",
     "q": "Welche Bedingung beschreibt ein gültiges Päckchen?",
     "opts": [
      "gewicht > 0 && gewicht <= 2",
      "gewicht > 0 || gewicht <= 2",
      "0 < gewicht <= 2",
      "gewicht > 0 & <= 2"
     ],
     "a": [
      0
     ],
     "why": [
      null,
      "Mit || (oder) reicht eine der beiden Bedingungen. Dann wäre auch −3 kg ein Päckchen, weil −3 <= 2 stimmt.",
      "So schreibt man es in Mathe. Java braucht zwei Vergleiche, verbunden mit &&.",
      "Nach && muss wieder ein vollständiger Vergleich stehen: gewicht <= 2."
     ]
    },
    {
     "id": "b",
     "type": "open",
     "lbl": "b",
     "q": "Wozu braucht Herr Nowak die Prüfung auf „mehr als 0 kg“?"
    }
   ],
   "tips": [
    "&& heißt „und“: Beide Bedingungen müssen stimmen. || heißt „oder“: Eine reicht.",
    "Prüfen Sie jede Möglichkeit mit gewicht = −3. Welche Bedingung lässt −3 kg nicht durch?",
    "Richtig ist eine Bedingung mit && und zwei vollständigen Vergleichen. Für b): Was passiert, wenn jemand 0 oder −3 eintippt?"
   ],
   "solution": [
    {
     "t": "p",
     "x": "a) `gewicht > 0 && gewicht <= 2`"
    },
    {
     "t": "p",
     "x": "b) Ein Gewicht von 0 kg oder weniger ist ein Tippfehler. Ohne Prüfung würde das Programm dafür trotzdem 4.5 Euro berechnen."
    }
   ]
  }
 ],
 "quiz": [
  {
   "type": "mc",
   "q": "Was passiert bei `if (gewicht <= 2)` mit gewicht = 2.0?",
   "opts": [
    "Der if-Zweig läuft.",
    "Der else-Zweig läuft.",
    "Beide Zweige laufen.",
    "Keiner läuft."
   ],
   "a": [
    0
   ],
   "expl": "2.0 <= 2 ist true."
  },
  {
   "type": "mc",
   "q": "Welche Zeile ist korrekt?",
   "opts": [
    "else",
    "else (gewicht > 2)",
    "else if;",
    "else {gewicht > 2}"
   ],
   "a": [
    0
   ],
   "expl": "else hat keine Bedingung."
  },
  {
   "type": "mc",
   "q": "Welcher Operator bedeutet „mindestens“?",
   "opts": [
    ">=",
    "=>",
    ">",
    "=="
   ],
   "a": [
    0
   ],
   "expl": "mindestens = größer oder gleich."
  },
  {
   "type": "mc",
   "q": "Mit welchen Werten testen Sie die Grenze 2 kg am besten?",
   "opts": [
    "1.5, 2.0 und 2.1",
    "1, 5 und 10",
    "nur 2.0",
    "0 und 100"
   ],
   "a": [
    0
   ],
   "expl": "Unter, auf und über der Grenze."
  }
 ],
 "reflexion": {
  "q": "Warum reicht es nicht, ein Programm nur mit „normalen“ Werten wie 1 kg oder 8 kg zu testen?",
  "a": "Fehler wie < statt <= zeigen sich nur genau an der Grenze. Darum testet man den Grenzwert und knapp daneben."
 },
 "fehlerAnim": {
  "t": "anim",
  "kind": "vgl",
  "lang": "java",
  "title": "Falsch und richtig im Ablauf",
  "wrong": {
   "files": [
    [
     "VersandTest.java",
     "public class VersandTest\n{\n    public static void main(String[] args)\n    {\n        Sendung s = new Sendung(2.0);\n        System.out.println(\"2,0 kg kosten \" + s.berechneKosten() + \" Euro\");\n    }\n}"
    ],
    [
     "Sendung.java",
     "public class Sendung\n{\n    private double gewicht;\n\n    public Sendung(double gewicht)\n    {\n        this.gewicht = gewicht;\n    }\n\n    public double berechneKosten()\n    {\n        if (gewicht < 2)\n        {\n            return 4.5;\n        }\n        else\n        {\n            return 7.5;\n        }\n    }\n}"
    ]
   ],
   "main": "VersandTest"
  },
  "right": {
   "files": [
    [
     "VersandTest.java",
     "public class VersandTest\n{\n    public static void main(String[] args)\n    {\n        Sendung s = new Sendung(2.0);\n        System.out.println(\"2,0 kg kosten \" + s.berechneKosten() + \" Euro\");\n    }\n}"
    ],
    [
     "Sendung.java",
     "public class Sendung\n{\n    private double gewicht;\n\n    public Sendung(double gewicht)\n    {\n        this.gewicht = gewicht;\n    }\n\n    public double berechneKosten()\n    {\n        if (gewicht <= 2)\n        {\n            return 4.5;\n        }\n        else\n        {\n            return 7.5;\n        }\n    }\n}"
    ]
   ],
   "main": "VersandTest"
  }
 },
 "eigen": true,
 "bild": {
  "id": "IMG-12.1-E10-01",
  "alt": "Eine Weggabelung mit Wegweiser ohne Schrift: Ein Weg führt zu einem Geschenk mit Prozentzeichen (Rabatt), der andere geradeaus weiter.",
  "prompt": "Flache Vektor-Illustration im freundlichen Lehrbuchstil, Pastellfarben (Gelb #FFF1A8, Hellblau #CFE3FF, Mintgrün #D3F2D9, Rosa #FFD6E2) mit Akzenten in Dunkelblau #2B3A8F, klare dunkle Konturen, leicht verspielt, heller Hintergrund (#FBFAF6). Ort: das helle Büro der wheresoft GmbH, eines kleinen Softwarehauses. Personen jugendlich bis jung erwachsen, divers, freundlich. Motiv: Eine Weggabelung mit Wegweiser ohne Schrift: Ein Weg führt zu einem Geschenk mit Prozentzeichen (Rabatt), der andere geradeaus weiter. Ein Rechnungsblatt mit Beinen steht davor und überlegt. Kein Text, keine Buchstaben, keine Ziffern, keine Logos im Bild.",
  "format": "16:9, mindestens 1600 × 900 Pixel"
 }
};
