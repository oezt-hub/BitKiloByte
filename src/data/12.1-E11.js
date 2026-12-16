/* 12.1-E11 (erzeugt mit tools/reihen/r3.js) */
window.CONTENT = window.CONTENT || {};
window.CONTENT["12.1-E11"] = {
 "situation": "Die Rabattstaffel hat mehr als zwei Stufen.",
 "ziel": {
  "e": "Am Ende der Stunde berechnet Ihr Angebot den Rabatt nach der ganzen Staffel und nach der Kundengruppe.",
  "s": "Am Ende der Stunde können Sie mehrere Fälle mit else if und switch-case unterscheiden und Texte richtig vergleichen.",
  "f": "Am Ende der Stunde können Sie Mehrfachverzweigungen mit else if und switch-case implementieren, die Reihenfolge der Bedingungen begründen und Strings mit equals vergleichen."
 },
 "ichkann": [
  "Ich kann mehrere Fälle mit else if unterscheiden und die richtige Reihenfolge wählen.",
  "Ich kann eine [[switch-case|Mehrfachauswahl mit switch]] schreiben (case, break, default).",
  "Ich kann erklären, warum man Texte mit equals vergleicht."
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
   "q": "Was gibt `berechneRabattProzent()` aus Stunde 1 bei netto = 6000 zurück?",
   "opts": [
    "3.0",
    "5.0",
    "0.0"
   ],
   "a": [
    0
   ]
  },
  {
   "id": "b",
   "type": "open",
   "lbl": "b",
   "q": "Schauen Sie auf die Rabattstaffel. Was müsste bei 6000 Euro herauskommen?"
  }
 ],
 "einstiegLsg": [
  {
   "t": "ul",
   "items": [
    "a) 3.0 – die Regel kennt nur eine Stufe.",
    "b) 5 % (ab 5000 €), bei Stammkunden 6 %, bei Großkunden 7 %."
   ]
  }
 ],
 "info": [
  {
   "title": "Mehrere Fälle mit else if",
   "blocks": [
    {
     "t": "code",
     "code": "double prozent;\nif (netto >= 5000)\n{\n    prozent = 5;\n}\nelse if (netto >= 1000)\n{\n    prozent = 3;\n}\nelse if (netto >= 500)\n{\n    prozent = 2;\n}\nelse\n{\n    prozent = 0;\n}"
    },
    {
     "t": "p",
     "x": {
      "e": "Java prüft die Bedingungen von oben nach unten. Die **erste wahre** Bedingung gewinnt. Alle anderen werden übersprungen.",
      "s": "Java prüft die Bedingungen von oben nach unten. Der Block der **ersten wahren** Bedingung wird ausgeführt, alle weiteren werden übersprungen.",
      "f": "Die Bedingungen werden sequenziell geprüft; nur der Zweig der ersten zutreffenden Bedingung wird ausgeführt."
     }
    },
    {
     "t": "nsd",
     "body": [
      {
       "if": "netto >= 5000",
       "then": [
        "prozent = 5"
       ],
       "else": [
        {
         "if": "netto >= 1000",
         "then": [
          "prozent = 3"
         ],
         "else": [
          {
           "if": "netto >= 500",
           "then": [
            "prozent = 2"
           ],
           "else": [
            "prozent = 0"
           ]
          }
         ]
        }
       ]
      },
      "gib prozent zurück"
     ],
     "title": "Rabattstaffel mit else if"
    },
    {
     "t": "box",
     "kind": "achtung",
     "x": {
      "e": "Die größte Grenze muss **oben** stehen. Steht `netto >= 500` oben, bekommen auch 6000 Euro nur 2 %.",
      "s": "Die Reihenfolge entscheidet: Die größte Grenze muss zuerst geprüft werden. Stünde `netto >= 500` oben, wäre diese Bedingung auch bei 6000 € wahr – es gäbe nur 2 %.",
      "f": "Bei absteigend geprüften Schwellen muss die größte Schwelle zuerst stehen, sonst sind die folgenden Zweige unerreichbar."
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
      "e": "Für die Kundengruppe gibt es feste Werte: N, S oder G. Dafür ist **switch** praktisch.",
      "s": "Für die Kundengruppe gibt es feste Werte – „N“, „S“ oder „G“. Für solche Fälle ist `switch` übersichtlicher als viele else if.",
      "f": "Bei Vergleichen eines Ausdrucks mit festen Werten ist `switch` übersichtlicher."
     }
    },
    {
     "t": "code",
     "code": "switch (gruppe)\n{\n    case \"S\":\n        prozent = prozent + 1;\n        break;\n    case \"G\":\n        prozent = prozent + 2;\n        break;\n    default:\n        break;\n}\n"
    },
    {
     "t": "ul",
     "items": [
      {
       "e": "`case \"S\":` ist ein Fall. Danach stehen die Anweisungen.",
       "s": "Jeder `case` nennt einen Wert. Passt der Wert, laufen die Anweisungen dahinter.",
       "f": "Jeder `case` vergleicht mit einem konstanten Wert."
      },
      {
       "e": "`break;` beendet den switch. Ohne break läuft Java in den nächsten Fall weiter.",
       "s": "`break;` beendet den switch. Fehlt es, läuft die Ausführung in den nächsten Fall weiter.",
       "f": "`break;` beendet den switch. Ohne `break` läuft die Ausführung im nächsten Fall weiter (fall-through)."
      },
      {
       "e": "`default:` gilt für alle anderen Werte.",
       "s": "`default:` gilt für alle anderen Werte (hier: Neukunden).",
       "f": "`default` behandelt alle übrigen Werte."
      }
     ]
    },
    {
     "t": "nsd",
     "body": [
      {
       "switch": "gruppe",
       "cases": [
        [
         "\"S\"",
         [
          "prozent = prozent + 1"
         ]
        ],
        [
         "\"G\"",
         [
          "prozent = prozent + 2"
         ]
        ],
        [
         "sonst",
         []
        ]
       ]
      }
     ],
     "title": "Zuschlag je Kundengruppe (switch)"
    }
   ]
  },
  {
   "title": "Texte vergleichen",
   "blocks": [
    {
     "t": "box",
     "kind": "achtung",
     "x": {
      "e": "Texte vergleicht man mit **equals**: `gruppe.equals(\"S\")`. `==` geht bei Text oft schief.",
      "s": "Texte (Strings) vergleicht man mit **equals**: `gruppe.equals(\"S\")`. `==` vergleicht bei Objekten, ob es dasselbe Objekt ist, nicht ob der Text gleich ist – das geht oft schief. `switch` vergleicht Texte automatisch richtig.",
      "f": "Strings sind Objekte: `==` vergleicht Referenzen, `equals` den Inhalt. `switch` über Strings nutzt intern `equals`."
     }
    }
   ]
  },
  {
   "title": "Die erweiterte Klasse Angebot",
   "blocks": [
    {
     "t": "code",
     "code": "public class Angebot\n{\n    private String kunde;\n    private double netto;\n    private String gruppe;   // \"N\" Neukunde, \"S\" Stammkunde, \"G\" Großkunde\n\n    public Angebot(String kunde, double netto, String gruppe)\n    {\n        this.kunde = kunde;\n        this.netto = netto;\n        this.gruppe = gruppe;\n    }\n\n    public double berechneRabattProzent()\n    {\n        double prozent;\n        if (netto >= 5000)\n        {\n            prozent = 5;\n        }\n        else if (netto >= 1000)\n        {\n            prozent = 3;\n        }\n        else if (netto >= 500)\n        {\n            prozent = 2;\n        }\n        else\n        {\n            prozent = 0;\n        }\n        switch (gruppe)\n        {\n            case \"S\":\n                prozent = prozent + 1;\n                break;\n            case \"G\":\n                prozent = prozent + 2;\n                break;\n            default:\n                break;\n        }\n        return prozent;\n    }\n\n    public double berechneRabatt()\n    {\n        double rabatt = netto * berechneRabattProzent() / 100;\n        return Math.round(rabatt * 100) / 100.0;\n    }\n\n    public double berechneEndbetrag()\n    {\n        return Math.round((netto - berechneRabatt()) * 100) / 100.0;\n    }\n}",
     "title": "Angebot.java"
    },
    {
     "t": "uml",
     "name": "Angebot",
     "attrs": [
      "- kunde : String",
      "- netto : double",
      "- gruppe : String"
     ],
     "meths": [
      "+ Angebot(kunde : String, netto : double, gruppe : String)",
      "+ berechneRabattProzent() : double",
      "+ berechneRabatt() : double",
      "+ berechneEndbetrag() : double"
     ],
     "cap": "Klasse Angebot mit Kundengruppe"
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
    "e": "Schauen Sie auf die Staffel mit else if. Wie viel Prozent gibt es?",
    "s": "Bestimmen Sie mit der Staffel (else if) den Prozentsatz – noch ohne Kundengruppe.",
    "f": "Ermitteln Sie den Prozentsatz der Staffel ohne Gruppenzuschlag."
   },
   "items": [
    {
     "id": "a",
     "type": "field",
     "lbl": "a",
     "q": "netto = 750",
     "num": 2
    },
    {
     "id": "b",
     "type": "field",
     "lbl": "b",
     "q": "netto = 4999.99",
     "num": 3
    },
    {
     "id": "c",
     "type": "field",
     "lbl": "c",
     "q": "netto = 5000",
     "num": 5
    },
    {
     "id": "d",
     "type": "field",
     "lbl": "d",
     "q": "netto = 300",
     "num": 0
    }
   ],
   "hints": [
    "Von oben nach unten prüfen – die erste wahre Bedingung gewinnt."
   ],
   "solution": [
    {
     "t": "p",
     "x": "a) 2 b) 3 c) 5 d) 0"
    }
   ]
  },
  {
   "id": "A2",
   "nr": "2",
   "tier": "basis",
   "title": "Lückencode: die Staffel",
   "min": 5,
   "afb": "I",
   "vh": [
    3
   ],
   "produkt": true,
   "x": {
    "e": "Füllen Sie die Lücken.",
    "s": "Ergänzen Sie die Lücken.",
    "f": "Vervollständigen Sie die Staffel."
   },
   "items": [
    {
     "id": "a",
     "type": "gaps",
     "code": "if (netto >= ⟦⟧)\n{\n    prozent = 5;\n}\n⟦⟧ (netto >= 1000)\n{\n    prozent = 3;\n}\nelse if (netto >= ⟦⟧)\n{\n    prozent = 2;\n}\n⟦⟧\n{\n    prozent = 0;\n}",
     "gaps": [
      [
       "5000"
      ],
      [
       "else if"
      ],
      [
       "500"
      ],
      [
       "else"
      ]
     ]
    }
   ],
   "hints": [
    "Die größte Grenze steht oben."
   ],
   "solution": [
    {
     "t": "code",
     "code": "double prozent;\nif (netto >= 5000)\n{\n    prozent = 5;\n}\nelse if (netto >= 1000)\n{\n    prozent = 3;\n}\nelse if (netto >= 500)\n{\n    prozent = 2;\n}\nelse\n{\n    prozent = 0;\n}\n"
    }
   ]
  },
  {
   "id": "A3",
   "nr": "3",
   "tier": "basis",
   "title": "Die Staffel in BlueJ",
   "min": 8,
   "afb": "I",
   "vh": [
    3
   ],
   "pc": true,
   "produkt": true,
   "x": {
    "e": "Ändern Sie `berechneRabattProzent()` in Ihrer Klasse Angebot. Benutzen Sie die ganze Staffel. Testen Sie mit 750, 1200 und 6000 Euro.",
    "s": "Ändern Sie `berechneRabattProzent()` so, dass die ganze Staffel gilt (noch ohne Kundengruppe). Testen Sie per Rechtsklick mit 750, 1200 und 6000 Euro.",
    "f": "Implementieren Sie die vollständige Staffel und testen Sie interaktiv."
   },
   "items": [
    {
     "id": "c",
     "type": "code",
     "q": "Ihre Methode:",
     "starter": "",
     "checks": [
      {
       "re": "netto\\s*>=\\s*5000[\\s\\S]*else\\s+if\\s*\\(\\s*netto\\s*>=\\s*1000[\\s\\S]*else\\s+if\\s*\\(\\s*netto\\s*>=\\s*500",
       "ok": "Staffel in richtiger Reihenfolge",
       "bad": "Reihenfolge: 5000, dann 1000, dann 500"
      },
      {
       "re": "else\\s*\\{",
       "ok": "letzter else-Zweig",
       "bad": "Ergänzen Sie else für 0 %."
      }
     ]
    },
    {
     "id": "d",
     "type": "check",
     "q": "Getestet:",
     "list": [
      "750 € → 2.0",
      "1200 € → 3.0",
      "6000 € → 5.0"
     ]
    }
   ],
   "hints": [
    "Nutzen Sie eine Variable prozent und am Ende return prozent;"
   ],
   "solution": [
    {
     "t": "code",
     "code": "public double berechneRabattProzent()\n{\n    double prozent;\n    if (netto >= 5000)\n    {\n        prozent = 5;\n    }\n    else if (netto >= 1000)\n    {\n        prozent = 3;\n    }\n    else if (netto >= 500)\n    {\n        prozent = 2;\n    }\n    else\n    {\n        prozent = 0;\n    }\n    return prozent;\n}"
    }
   ]
  },
  {
   "id": "A4",
   "nr": "4",
   "tier": "standard",
   "title": "Testfälle mit Kundengruppe",
   "min": 6,
   "afb": "II",
   "vh": [
    4
   ],
   "x": {
    "e": "Berechnen Sie die erwarteten Werte mit Staffel und Gruppe.",
    "s": "Ermitteln Sie die erwarteten Ergebnisse – Staffel plus Zuschlag der Kundengruppe.",
    "f": "Ermitteln Sie die Sollwerte (Staffel plus Gruppenzuschlag)."
   },
   "items": [
    {
     "id": "a",
     "type": "trace",
     "head": [
      "netto",
      "gruppe",
      "Prozent",
      "Rabatt",
      "Endbetrag"
     ],
     "rows": [
      [
       "750.0",
       "N",
       "2.0",
       "15.0",
       "735.0"
      ],
      [
       "1200.0",
       "S",
       "4.0",
       "48.0",
       "1152.0"
      ],
      [
       "5000.0",
       "G",
       "7.0",
       "350.0",
       "4650.0"
      ],
      [
       "300.0",
       "S",
       "1.0",
       "3.0",
       "297.0"
      ]
     ]
    }
   ],
   "hints": [
    "S: +1 Prozentpunkt, G: +2 Prozentpunkte, N: nichts.",
    "Auch unter 500 € bekommen Stammkunden 1 %."
   ],
   "solution": [
    {
     "t": "p",
     "x": "750/N: 2.0 · 15.0 · 735.0 — 1200/S: 4.0 · 48.0 · 1152.0 — 5000/G: 7.0 · 350.0 · 4650.0 — 300/S: 1.0 · 3.0 · 297.0"
    }
   ]
  },
  {
   "id": "A5",
   "nr": "5",
   "tier": "standard",
   "title": "Fehlersuche",
   "min": 7,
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
      "if (netto >= 500)",
      "{ prozent = 2; }",
      "else if (netto >= 5000)",
      "{ prozent = 5; }",
      "switch (gruppe)",
      "{",
      "    case \"S\"",
      "        prozent = prozent + 1;",
      "    case \"G\":",
      "        prozent = prozent + 2;",
      "        break;",
      "}"
     ],
     "errors": {
      "1": "Reihenfolge: zuerst die größte Grenze (5000)",
      "7": "Doppelpunkt fehlt: case \"S\":",
      "8": "break fehlt danach – sonst läuft S in G weiter"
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
    "Prüfen Sie die Reihenfolge der Grenzen.",
    "Jeder case endet mit Doppelpunkt; jeder Fall braucht break."
   ],
   "solution": [
    {
     "t": "ul",
     "items": [
      "Zeile 1/3: Grenzen tauschen, 5000 zuerst",
      "Zeile 7: `case \"S\":`",
      "nach Zeile 8: `break;`"
     ]
    }
   ]
  },
  {
   "id": "A6",
   "nr": "6",
   "tier": "standard",
   "title": "Die Kundengruppe mit switch",
   "min": 12,
   "afb": "II",
   "vh": [
    3
   ],
   "pc": true,
   "produkt": true,
   "x": {
    "e": "Schreiben Sie das Attribut `gruppe` in die Klasse Angebot. Ändern Sie den Konstruktor. Ergänzen Sie den switch. Ändern Sie AngebotTest: 750 N, 1200 S und 5000 G.",
    "s": "Ergänzen Sie das Attribut `gruppe`, erweitern Sie den Konstruktor und ergänzen Sie in `berechneRabattProzent()` den switch. Passen Sie `AngebotTest` an: Testfälle 750 € N, 1200 € S, 5000 € G.",
    "f": "Erweitern Sie die Klasse um die Kundengruppe (Attribut, Konstruktor, switch) und aktualisieren Sie die Testklasse."
   },
   "items": [
    {
     "id": "c",
     "type": "code",
     "q": "Ihre Klasse Angebot:",
     "starter": "",
     "checks": [
      {
       "re": "private\\s+String\\s+gruppe\\s*;",
       "ok": "Attribut gruppe",
       "bad": "private String gruppe;"
      },
      {
       "re": "public\\s+Angebot\\s*\\(\\s*String\\s+\\w+\\s*,\\s*double\\s+\\w+\\s*,\\s*String\\s+\\w+\\s*\\)",
       "ok": "Konstruktor mit drei Parametern",
       "bad": "public Angebot(String kunde, double netto, String gruppe)"
      },
      {
       "re": "switch\\s*\\(\\s*gruppe\\s*\\)",
       "ok": "switch über gruppe",
       "bad": "switch (gruppe)"
      },
      {
       "re": "break\\s*;",
       "ok": "break vorhanden",
       "bad": "Jeder Fall endet mit break;"
      },
      {
       "re": "default\\s*:",
       "ok": "default-Fall",
       "bad": "default: für Neukunden"
      }
     ],
     "out": "Rabatt: 15.0 Euro, Endbetrag: 735.0 Euro\nRabatt: 48.0 Euro, Endbetrag: 1152.0 Euro\nRabatt: 350.0 Euro, Endbetrag: 4650.0 Euro"
    }
   ],
   "hints": [
    "new Angebot(\"Café Morgenrot\", 750.0, \"N\")",
    "Der switch steht nach der Staffel und vor return prozent;"
   ],
   "solution": [
    {
     "t": "code",
     "code": "public class Angebot\n{\n    private String kunde;\n    private double netto;\n    private String gruppe;   // \"N\" Neukunde, \"S\" Stammkunde, \"G\" Großkunde\n\n    public Angebot(String kunde, double netto, String gruppe)\n    {\n        this.kunde = kunde;\n        this.netto = netto;\n        this.gruppe = gruppe;\n    }\n\n    public double berechneRabattProzent()\n    {\n        double prozent;\n        if (netto >= 5000)\n        {\n            prozent = 5;\n        }\n        else if (netto >= 1000)\n        {\n            prozent = 3;\n        }\n        else if (netto >= 500)\n        {\n            prozent = 2;\n        }\n        else\n        {\n            prozent = 0;\n        }\n        switch (gruppe)\n        {\n            case \"S\":\n                prozent = prozent + 1;\n                break;\n            case \"G\":\n                prozent = prozent + 2;\n                break;\n            default:\n                break;\n        }\n        return prozent;\n    }\n\n    public double berechneRabatt()\n    {\n        double rabatt = netto * berechneRabattProzent() / 100;\n        return Math.round(rabatt * 100) / 100.0;\n    }\n\n    public double berechneEndbetrag()\n    {\n        return Math.round((netto - berechneRabatt()) * 100) / 100.0;\n    }\n}",
     "title": "Angebot.java"
    }
   ]
  },
  {
   "id": "A7",
   "nr": "7",
   "tier": "experte",
   "title": "Logische Operatoren: das Begrüßungsgeschenk",
   "min": 6,
   "afb": "III",
   "vh": [
    3
   ],
   "x": {
    "e": "Neukunden über 2000 Euro bekommen ein Geschenk. Schreiben Sie `bekommtGeschenk()`. Sie gibt true oder false zurück.",
    "s": "Herr Wolff: „Neukunden mit einem Angebot über 2000 Euro bekommen ein Begrüßungsgeschenk.“ Schreiben Sie `bekommtGeschenk()` mit dem Operator `&&`.",
    "f": "Implementieren Sie `bekommtGeschenk()` (Neukunde UND netto > 2000) mit logischen Operatoren."
   },
   "items": [
    {
     "id": "c",
     "type": "code",
     "q": "Ihre Methode:",
     "starter": "",
     "checks": [
      {
       "re": "&&",
       "ok": "Operator && benutzt",
       "bad": "Verbinden Sie beide Bedingungen mit &&."
      },
      {
       "re": "equals\\s*\\(\\s*\"N\"\\s*\\)",
       "ok": "Text mit equals verglichen",
       "bad": "gruppe.equals(\"N\")"
      }
     ]
    },
    {
     "id": "b",
     "type": "mc",
     "lbl": "b",
     "q": "Was liefert sie für 2500 € und Gruppe G?",
     "opts": [
      "false",
      "true"
     ],
     "a": [
      0
     ]
    }
   ],
   "hints": [
    "&& heißt „und“: Beide Bedingungen müssen wahr sein.",
    "|| heißt „oder“, ! heißt „nicht“."
   ],
   "solution": [
    {
     "t": "code",
     "code": "public boolean bekommtGeschenk()\n{\n    return gruppe.equals(\"N\") && netto > 2000;\n}"
    },
    {
     "t": "p",
     "x": "b) false – die Gruppe ist nicht N."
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
    "e": "Wann nimmt man switch, wann else if? Begründen Sie an der Staffel und an der Gruppe.",
    "s": "Begründen Sie, warum die Staffel mit else if und die Kundengruppe mit switch programmiert ist.",
    "f": "Beurteilen Sie die Eignung von else if und switch für Staffel und Kundengruppe."
   },
   "items": [
    {
     "id": "a",
     "type": "open",
     "lbl": null,
     "q": "Ihre Begründung:"
    }
   ],
   "hints": [
    "Kann man mit switch „ab 1000“ prüfen?"
   ],
   "solution": [
    {
     "t": "p",
     "x": "Die Staffel prüft Bereiche („ab 1000“) – das geht nur mit Vergleichen, also else if. Die Gruppe hat wenige feste Werte – dafür ist switch übersichtlicher."
    }
   ]
  }
 ],
 "quiz": [
  {
   "type": "mc",
   "q": "Welcher Zweig läuft bei else if?",
   "opts": [
    "der Zweig der ersten wahren Bedingung",
    "alle wahren Zweige",
    "der letzte Zweig",
    "immer else"
   ],
   "a": [
    0
   ],
   "expl": "Erste wahre Bedingung gewinnt."
  },
  {
   "type": "mc",
   "q": "Was passiert ohne break im switch?",
   "opts": [
    "Die Ausführung läuft in den nächsten Fall weiter.",
    "Der switch endet sofort.",
    "Java meldet immer einen Fehler.",
    "default wird übersprungen."
   ],
   "a": [
    0
   ],
   "expl": "Fall-through."
  },
  {
   "type": "mc",
   "q": "Wie vergleicht man Texte richtig?",
   "opts": [
    "gruppe.equals(\"S\")",
    "gruppe == \"S\"",
    "gruppe = \"S\"",
    "equals(gruppe, S)"
   ],
   "a": [
    0
   ],
   "expl": "Strings mit equals."
  },
  {
   "type": "mc",
   "q": "Warum steht `netto >= 5000` ganz oben?",
   "opts": [
    "Sonst wäre schon eine kleinere Grenze wahr.",
    "Weil 5000 die größte Zahl ist.",
    "Java verlangt absteigende Zahlen.",
    "Ist egal."
   ],
   "a": [
    0
   ],
   "expl": "Reihenfolge entscheidet."
  }
 ],
 "reflexion": {
  "q": "Welcher Fehler aus dem Angebot für Zweirad Kettenblatt wäre jetzt nicht mehr passiert, und warum?",
  "a": "Der vergessene Stammkundenzuschlag: Der switch addiert für S automatisch einen Prozentpunkt."
 },
 "eigen": true,
 "bild": {
  "id": "IMG-12.1-E11-01",
  "alt": "Ein Kreisverkehr mit drei Ausfahrten.",
  "prompt": "Flache Vektor-Illustration im freundlichen Lehrbuchstil, Pastellfarben (Gelb #FFF1A8, Hellblau #CFE3FF, Mintgrün #D3F2D9, Rosa #FFD6E2) mit Akzenten in Dunkelblau #2B3A8F, klare dunkle Konturen, leicht verspielt, heller Hintergrund (#FBFAF6). Ort: das helle Büro der wheresoft GmbH, eines kleinen Softwarehauses. Personen jugendlich bis jung erwachsen, divers, freundlich. Motiv: Ein Kreisverkehr mit drei Ausfahrten. An jeder Ausfahrt steht ein unterschiedlich großes Geschenk mit Prozentzeichen (Rabattstaffel). Kein Text, keine Buchstaben, keine Ziffern, keine Logos im Bild.",
  "format": "16:9, mindestens 1600 × 900 Pixel"
 }
};
