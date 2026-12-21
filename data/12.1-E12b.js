/* 12.1-E12b (erzeugt mit tools/reihen/r3.js) */
window.CONTENT = window.CONTENT || {};
window.CONTENT["12.1-E12b"] = {
 "situation": "Vier Kassensysteme, vier Pakete, vier Etiketten.",
 "ziel": {
  "e": "Am Ende der Lerneinheit können Sie mit einer for-Schleife etwas genau n-mal wiederholen.",
  "s": "Am Ende der Lerneinheit können Sie Zählschleifen mit for programmieren, Start, Bedingung und Schritt erklären und begründen, wann for statt while passt."
 },
 "ichkann": [
  "Ich kann die drei Teile eines for-Kopfs benennen.",
  "Ich kann mit einer [[for-Schleife]] Etiketten drucken.",
  "Ich kann for, while und do-while begründet auswählen."
 ],
 "begriffe": [
  "for-Schleife",
  "do-while",
  "switch-case",
  "Variable"
 ],
 "einstieg": [
  {
   "id": "a",
   "type": "mc",
   "lbl": "a",
   "q": {
    "e": "Welche Schleife läuft mindestens einmal?",
    "s": "Welche Schleife wird mindestens einmal durchlaufen?",
    "f": "Welche Schleife wird mindestens einmal durchlaufen?"
   },
   "opts": [
    "do-while",
    "while",
    "keine"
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
    "e": "Herr Nowak schreibt für vier Pakete vier Etiketten von Hand. Was kann schiefgehen?",
    "s": "Herr Nowak beschriftet für eine Sendung mit vier Paketen jedes Etikett von Hand („Paket 1 von 4 …“). Was kann dabei schiefgehen?",
    "f": "Herr Nowak beschriftet für eine Sendung mit vier Paketen jedes Etikett von Hand („Paket 1 von 4 …“). Was kann dabei schiefgehen?"
   }
  }
 ],
 "einstiegLsg": [
  {
   "t": "ul",
   "items": [
    "a) do-while",
    "b) Er verzählt sich, vergisst ein Etikett oder schreibt zweimal „Paket 2“."
   ]
  }
 ],
 "info": [
  {
   "title": "Die Zählschleife for",
   "blocks": [
    {
     "t": "p",
     "x": {
      "e": "Weiß man vorher, **wie oft** etwas passieren soll, nimmt man **for**. Die Schleife zählt selbst mit.",
      "s": "Steht vorher fest, **wie oft** etwas wiederholt werden soll, ist die Zählschleife `for` am übersichtlichsten: Start, Bedingung und Schritt stehen zusammen im Kopf.",
      "f": "Steht vorher fest, **wie oft** etwas wiederholt werden soll, ist die Zählschleife `for` am übersichtlichsten: Start, Bedingung und Schritt stehen zusammen im Kopf."
     }
    },
    {
     "t": "code",
     "code": "for (int i = 1; i <= 4; i++)\n{\n    System.out.println(\"Paket \" + i + \" von 4\");\n}",
     "title": "Zählschleife",
     "out": "Paket 1 von 4\nPaket 2 von 4\nPaket 3 von 4\nPaket 4 von 4"
    },
    {
     "t": "table",
     "head": [
      "**Teil**",
      "**Bedeutung**"
     ],
     "rows": [
      [
       "`int i = 1`",
       "Start: Der Zähler beginnt bei 1."
      ],
      [
       "`i <= 4`",
       "Bedingung: Weiter, solange i höchstens 4 ist."
      ],
      [
       "`i++`",
       "Schritt: Nach jedem Durchlauf wird i um 1 erhöht."
      ]
     ]
    },
    {
     "t": "nsd",
     "body": [
      {
       "for": "für i von 1 bis anzahl",
       "body": [
        "Ausgabe: Paket i von anzahl – empfaenger"
       ]
      }
     ],
     "title": "druckeEtiketten(anzahl)"
    },
    {
     "t": "anim",
     "kind": "java",
     "auto": true,
     "title": "Wie zählt die for-Schleife?",
     "files": [
      {
       "name": "Etiketten.java",
       "code": "public class Etiketten\n{\n    public static void main(String[] args)\n    {\n        int anzahl = 3;\n        for (int i = 1; i <= anzahl; i++)\n        {\n            System.out.println(\"Paket \" + i + \" von \" + anzahl);\n        }\n        System.out.println(\"Fertig\");\n    }\n}"
      }
     ],
     "main": "Etiketten",
     "vary": {
      "label": "Anzahl Pakete",
      "find": "int anzahl = 3;",
      "tpl": "int anzahl = {v};",
      "values": [
       "3",
       "1",
       "5"
      ]
     }
    }
   ]
  },
  {
   "title": "Etiketten drucken in der Klasse Sendung",
   "blocks": [
    {
     "t": "p",
     "x": {
      "e": "Die Methode `druckeEtiketten(int anzahl)` druckt für jedes Paket ein Etikett. Die Anzahl gibt man beim Aufruf mit.",
      "s": "Die Methode `druckeEtiketten(int anzahl)` druckt für jedes Paket einer Sendung ein Etikett. Die Anzahl der Pakete wird als Parameter übergeben und steuert die Bedingung der Schleife.",
      "f": "Die Methode `druckeEtiketten(int anzahl)` druckt für jedes Paket einer Sendung ein Etikett. Die Anzahl der Pakete wird als Parameter übergeben und steuert die Bedingung der Schleife."
     }
    },
    {
     "t": "code",
     "code": "public void druckeEtiketten(int anzahl)\n    {\n        for (int i = 1; i <= anzahl; i++)\n        {\n            System.out.println(\"Paket \" + i + \" von \" + anzahl + \" – \" + empfaenger);\n        }\n    }",
     "title": "in Sendung"
    },
    {
     "t": "code",
     "code": "Sendung s = new Sendung(\"Autohaus Ruhrblick GmbH\", 24.0, \"S\");\ns.druckeEtiketten(4);",
     "title": "in main",
     "out": "Paket 1 von 4 – Autohaus Ruhrblick GmbH\nPaket 2 von 4 – Autohaus Ruhrblick GmbH\nPaket 3 von 4 – Autohaus Ruhrblick GmbH\nPaket 4 von 4 – Autohaus Ruhrblick GmbH"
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
      "+ anzeigen() : void",
      "+ druckeEtiketten(anzahl : int) : void"
     ],
     "cap": "Die fertige Klasse Sendung"
    }
   ]
  },
  {
   "title": "for, while oder do-while?",
   "blocks": [
    {
     "t": "table",
     "head": [
      "**Schleife**",
      "**passt, wenn …**",
      "**Beispiel**"
     ],
     "rows": [
      [
       "for",
       "die Anzahl der Durchläufe vorher feststeht",
       "4 Etiketten drucken"
      ],
      [
       "while",
       "es eventuell gar keinen Durchlauf braucht",
       "Eingabe prüfen"
      ],
      [
       "do-while",
       "es mindestens einen Durchlauf braucht",
       "Menü anzeigen"
      ]
     ]
    },
    {
     "t": "box",
     "kind": "achtung",
     "x": {
      "e": "`i < anzahl` statt `i <= anzahl` druckt ein Etikett zu wenig.",
      "s": "Ein häufiger Fehler ist `i < anzahl` statt `i <= anzahl`: Bei Start 1 fehlt dann das letzte Etikett.",
      "f": "Ein häufiger Fehler ist `i < anzahl` statt `i <= anzahl`: Bei Start 1 fehlt dann das letzte Etikett."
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
   "title": "Den Schleifenkopf lesen",
   "min": 4,
   "afb": "I",
   "vh": [
    1
   ],
   "x": {
    "e": "Ziehen Sie jede Bedeutung zum passenden Teil von `for (int i = 1; i <= anzahl; i++)`.",
    "s": "Ordnen Sie jedem Teil des Kopfs `for (int i = 1; i <= anzahl; i++)` seine Bedeutung zu.",
    "f": "Ordnen Sie jedem Teil des Kopfs `for (int i = 1; i <= anzahl; i++)` seine Bedeutung zu."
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
       "label": "`int i = 1`",
       "want": [
        "Start: Der Zähler beginnt bei 1."
       ],
       "one": true
      },
      {
       "id": "z1",
       "label": "`i <= anzahl`",
       "want": [
        "Bedingung: Weiter, solange sie stimmt."
       ],
       "one": true
      },
      {
       "id": "z2",
       "label": "`i++`",
       "want": [
        "Schritt: i wird um 1 erhöht."
       ],
       "one": true
      }
     ],
     "cards": [
      {
       "id": "c0",
       "x": "Start: Der Zähler beginnt bei 1.",
       "code": false,
       "why": "Hier wird der Zähler angelegt und auf den Startwert gesetzt."
      },
      {
       "id": "c1",
       "x": "Bedingung: Weiter, solange sie stimmt.",
       "code": false,
       "why": "Hier wird vor jedem Durchlauf geprüft."
      },
      {
       "id": "c2",
       "x": "Schritt: i wird um 1 erhöht.",
       "code": false,
       "why": "i++ ist die Kurzform von i = i + 1."
      },
      {
       "id": "d0",
       "x": "Rumpf: Das wird wiederholt.",
       "code": false,
       "why": "Der Rumpf steht nicht im Kopf, sondern in den geschweiften Klammern darunter."
      }
     ]
    }
   ],
   "tips": [
    "Ein for-Kopf hat drei Teile, getrennt durch Semikolons: Start; Bedingung; Schritt.",
    "`int i = 1` ist der Start. Was davon ist die Bedingung, was der Schritt?",
    "Start und Bedingung haben Sie. Was macht `i++`?"
   ],
   "solution": [
    {
     "t": "ul",
     "items": [
      "`int i = 1`: Start",
      "`i <= anzahl`: Bedingung",
      "`i++`: Schritt"
     ]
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
    "s": "Notieren Sie die Ausgabe Zeile für Zeile.",
    "f": "Notieren Sie die Ausgabe Zeile für Zeile."
   },
   "blocks": [
    {
     "t": "code",
     "code": "Sendung s = new Sendung(\"Bäckerei Schmitz\", 9.0, \"S\");\ns.druckeEtiketten(3);",
     "title": "in main"
    }
   ],
   "items": [
    {
     "id": "a",
     "type": "predict",
     "q": "Ausgabe:",
     "lines": [
      "Paket 1 von 3 – Bäckerei Schmitz",
      "Paket 2 von 3 – Bäckerei Schmitz",
      "Paket 3 von 3 – Bäckerei Schmitz"
     ],
     "fb": [
      [
       "Paket 0",
       "Der Zähler startet bei 1, nicht bei 0."
      ],
      [
       "Paket 4",
       "Bei i = 4 ist i <= 3 falsch. Die Schleife endet vorher."
      ]
     ]
    }
   ],
   "tips": [
    "Die Schleife läuft für i = 1, 2, 3. Bei jedem Durchlauf entsteht eine Zeile.",
    [
     {
      "t": "p",
      "x": "So sieht die erste Zeile aus:"
     },
     {
      "t": "out",
      "x": "Paket 1 von 3 – Bäckerei Schmitz"
     }
    ],
    "Erste Zeile: `Paket 1 von 3 – Bäckerei Schmitz`. Was ändert sich in Zeile 2 und 3?"
   ],
   "solution": [
    {
     "t": "out",
     "x": "Paket 1 von 3 – Bäckerei Schmitz\nPaket 2 von 3 – Bäckerei Schmitz\nPaket 3 von 3 – Bäckerei Schmitz"
    }
   ]
  },
  {
   "id": "A3",
   "nr": "3",
   "tier": "basis",
   "title": "Etiketten drucken",
   "min": 9,
   "afb": "I",
   "vh": [
    3
   ],
   "pc": true,
   "produkt": true,
   "x": {
    "e": "Ergänzen Sie in Sendung die Methode `druckeEtiketten(int anzahl)`. **🔍 Code prüfen** testet mit 4 Paketen.",
    "s": "Ergänzen Sie die Klasse Sendung um `druckeEtiketten(int anzahl)`. **🔍 Code prüfen** testet mit 4 Paketen.",
    "f": "Ergänzen Sie die Klasse Sendung um `druckeEtiketten(int anzahl)`. **🔍 Code prüfen** testet mit 4 Paketen."
   },
   "items": [
    {
     "id": "c",
     "type": "code",
     "q": "Ihre Methode:",
     "starter": "",
     "checks": [
      {
       "re": "public\\s+void\\s+druckeEtiketten\\s*\\(\\s*int\\s+\\w+\\s*\\)",
       "ok": "Methodenkopf mit Parameter",
       "bad": "public void druckeEtiketten(int anzahl)",
       "tip": {
        "e": "Der Kopf von druckeEtiketten stimmt noch nicht. Die Methode gibt nichts zurück. Sie bekommt die Anzahl der Pakete als ganze Zahl.",
        "s": "Der Kopf von druckeEtiketten passt noch nicht. Die Methode gibt nichts zurück und bekommt die Anzahl der Pakete als ganze Zahl."
       }
      },
      {
       "re": "for\\s*\\(\\s*int\\s+i\\s*=\\s*1\\s*;\\s*i\\s*<=\\s*anzahl\\s*;\\s*i\\+\\+\\s*\\)",
       "ok": "for-Kopf richtig",
       "bad": "for (int i = 1; i <= anzahl; i++)",
       "tip": {
        "e": "Der Kopf der for-Schleife stimmt noch nicht. Der Zähler i läuft von 1 bis anzahl. Auch anzahl selbst gehört dazu.",
        "s": "Der Kopf der for-Schleife passt noch nicht. Die Zählvariable i läuft von 1 bis einschließlich anzahl."
       }
      },
      {
       "re": "println\\s*\\(\\s*\"Paket \"\\s*\\+\\s*i",
       "ok": "Ausgabe mit Zähler",
       "bad": "System.out.println(\"Paket \" + i + \" von \" + anzahl + \" – \" + empfaenger);",
       "tip": {
        "e": "Die Ausgabe stimmt noch nicht. Jede Zeile beginnt mit dem Wort Paket und der Nummer aus dem Zähler.",
        "s": "Die Ausgabe passt noch nicht. Jede Zeile beginnt mit dem Wort Paket und der Nummer aus der Zählvariablen."
       }
      }
     ],
     "fb": [
      [
       "i\\s*<\\s*anzahl\\s*;",
       "Mit i < anzahl fehlt das letzte Etikett. Nutzen Sie i <= anzahl."
      ],
      [
       "for\\s*\\([^;)]*,[^;)]*,",
       "Im for-Kopf trennen Semikolons die Teile, keine Kommas."
      ],
      [
       "for\\s*\\([^)]*\\)\\s*;",
       "Kein Semikolon nach dem for-Kopf – sonst gehört der Rumpf nicht zur Schleife."
      ]
     ]
    },
    {
     "id": "d",
     "type": "probe",
     "q": "ByteBach testet Ihren Code:",
     "tests": [
      {
       "t": "`druckeEtiketten(4)` druckt vier Zeilen.",
       "code": "new Sendung(\"Blumenhaus Thelen\", 3, \"S\").druckeEtiketten(4);",
       "lines": 4
      },
      {
       "t": "Die letzte Zeile heißt „Paket 4 von 4 …“",
       "code": "new Sendung(\"Blumenhaus Thelen\", 3, \"S\").druckeEtiketten(4);",
       "re": "Paket 4 von 4[^\\n]*$"
      }
     ]
    }
   ],
   "tips": [
    "Kopf mit Parameter, darin eine for-Schleife von 1 bis anzahl, im Rumpf eine Ausgabe.",
    [
     {
      "t": "p",
      "x": "Das Gerüst:"
     },
     {
      "t": "code",
      "code": "public void druckeEtiketten(int anzahl)\n{\n    for (int i = ___; i ___ anzahl; i++)\n    {\n        System.out.println(___);\n    }\n}"
     }
    ],
    [
     {
      "t": "p",
      "x": "Der Kopf steht. Es fehlt nur die Ausgabe:"
     },
     {
      "t": "code",
      "code": "for (int i = 1; i <= anzahl; i++)\n{\n    System.out.println(\"Paket \" + ___ + \" von \" + ___ + \" – \" + empfaenger);\n}"
     }
    ]
   ],
   "tip3s": [
    {
     "t": "p",
     "x": "Methodenkopf und for-Schleife stehen. Setzen Sie die Ausgabe aus festem Text, dem Zähler i, der anzahl und dem empfaenger zusammen."
    }
   ],
   "solution": [
    {
     "t": "code",
     "code": "public void druckeEtiketten(int anzahl)\n    {\n        for (int i = 1; i <= anzahl; i++)\n        {\n            System.out.println(\"Paket \" + i + \" von \" + anzahl + \" – \" + empfaenger);\n        }\n    }"
    }
   ]
  },
  {
   "id": "A4",
   "nr": "4",
   "tier": "standard",
   "title": "Wertetabelle",
   "min": 6,
   "afb": "II",
   "vh": [
    1
   ],
   "x": {
    "e": "Füllen Sie die Tabelle für diese Schleife aus.",
    "s": "Verfolgen Sie die Schleife und füllen Sie die Wertetabelle aus.",
    "f": "Verfolgen Sie die Schleife und füllen Sie die Wertetabelle aus."
   },
   "blocks": [
    {
     "t": "code",
     "code": "double summe = 0;\nfor (int kg = 2; kg <= 8; kg = kg + 3)\n{\n    summe = summe + kg;\n}"
    }
   ],
   "items": [
    {
     "id": "a",
     "type": "trace",
     "head": [
      "Durchlauf",
      "kg",
      "kg <= 8",
      "summe danach"
     ],
     "rows": [
      [
       "1",
       "2",
       "true",
       "2"
      ],
      [
       "2",
       "5",
       "true",
       "7"
      ],
      [
       "3",
       "8",
       "true",
       "15"
      ],
      [
       "Ende",
       "11",
       "false",
       "=15 (unverändert)"
      ]
     ]
    }
   ],
   "tips": [
    "Der Zähler heißt hier kg, startet bei 2 und steigt jeweils um 3.",
    "kg: 2, 5, 8, 11. Für jeden Wert prüfen Sie kg <= 8 und addieren kg zur Summe.",
    "Durchlauf 1 und 2: summe 2 und 7. Was kommt bei kg = 8 dazu? Was passiert bei 11?"
   ],
   "solution": [
    {
     "t": "table",
     "head": [
      "Durchlauf",
      "kg",
      "kg <= 8",
      "summe"
     ],
     "rows": [
      [
       "1",
       "2",
       "true",
       "2"
      ],
      [
       "2",
       "5",
       "true",
       "7"
      ],
      [
       "3",
       "8",
       "true",
       "15"
      ],
      [
       "Ende",
       "11",
       "false",
       "15"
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
    "s": "Finden Sie die drei Fehler.",
    "f": "Finden Sie die drei Fehler."
   },
   "items": [
    {
     "id": "a",
     "type": "bugs",
     "lines": [
      "public void druckeEtiketten(int anzahl)",
      "{",
      "    for (int i = 1, i <= anzahl, i++)",
      "    {",
      "        System.out.println(\"Paket \" + i);",
      "    }",
      "    for (int k = 1; k < anzahl; k++)",
      "    {",
      "        System.out.println(\"Kontrolle \" + k);",
      "    }",
      "    for (int j = anzahl; j >= 1; j++)",
      "    {",
      "        System.out.println(\"Rückwärts \" + j);",
      "    }",
      "}"
     ],
     "errors": {
      "3": "Die Teile im for-Kopf trennt man mit Semikolons: for (int i = 1; i <= anzahl; i++)",
      "7": "k < anzahl druckt eine Kontrollzeile zu wenig. Richtig: k <= anzahl",
      "11": "Rückwärts zählen braucht j--. Mit j++ wird j immer größer: Endlosschleife."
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
    "Prüfen Sie bei jeder Schleife: Trennzeichen, Bedingung und Schritt.",
    "Zeile 3 hat ein Problem mit den Trennzeichen. Prüfen Sie bei den anderen beiden Schleifen Bedingung und Schritt.",
    "Zwei Fehler haben Sie. Bei der Rückwärts-Schleife: Wird j größer oder kleiner?"
   ],
   "solution": [
    {
     "t": "ul",
     "items": [
      "Zeile 3: Semikolons statt Kommas",
      "Zeile 7: `k <= anzahl`",
      "Zeile 11: `j--` statt `j++`"
     ]
    }
   ]
  },
  {
   "id": "A6",
   "nr": "6",
   "tier": "standard",
   "title": "Die Preistabelle für die Website",
   "min": 12,
   "afb": "II",
   "vh": [
    3
   ],
   "pc": true,
   "produkt": true,
   "x": {
    "e": "Herr Nowak will eine Preistabelle von 1 bis 12 kg. Schreiben Sie das in `VersandTest` mit einer for-Schleife. Ausgabe zum Beispiel: `1 kg: 4.5 Euro`",
    "s": "Für die Website braucht Herr Nowak eine Preistabelle für 1 bis 12 kg (Standardversand). Schreiben Sie in VersandTest eine for-Schleife, die für jedes Gewicht eine Sendung erzeugt und `1 kg: 4.5 Euro` usw. ausgibt.",
    "f": "Für die Website braucht Herr Nowak eine Preistabelle für 1 bis 12 kg (Standardversand). Schreiben Sie in VersandTest eine for-Schleife, die für jedes Gewicht eine Sendung erzeugt und `1 kg: 4.5 Euro` usw. ausgibt."
   },
   "items": [
    {
     "id": "c",
     "type": "code",
     "q": "Ihre Klasse VersandTest:",
     "starter": "",
     "checks": [
      {
       "re": "for\\s*\\(\\s*int\\s+\\w+\\s*=\\s*1\\s*;\\s*\\w+\\s*<=\\s*12\\s*;\\s*\\w+\\+\\+\\s*\\)",
       "ok": "for von 1 bis 12",
       "bad": "for (int kg = 1; kg <= 12; kg++)",
       "tip": {
        "e": "Die Schleife fehlt oder läuft nicht von 1 bis 12. Auch 12 gehört dazu.",
        "s": "Die Schleife fehlt oder läuft nicht von 1 bis einschließlich 12."
       }
      },
      {
       "re": "new\\s+Sendung\\s*\\(\\s*\"[^\"]*\"\\s*,\\s*\\w+\\s*,\\s*\"S\"\\s*\\)",
       "ok": "Sendung im Rumpf mit dem Zähler erzeugt",
       "bad": "Sendung s = new Sendung(\"Test\", kg, \"S\");",
       "tip": {
        "e": "In der Schleife wird noch keine Sendung erzeugt. Nehmen Sie den Zähler als Gewicht und die Versandart Standard.",
        "s": "Im Schleifenrumpf wird noch keine Sendung mit dem aktuellen Gewicht erzeugt. Nehmen Sie die Zählvariable als Gewicht und den Standardversand."
       }
      },
      {
       "re": "\\.berechneKosten\\s*\\(\\s*\\)",
       "ok": "Kosten berechnet",
       "bad": "s.berechneKosten()",
       "tip": {
        "e": "Die Kosten der Sendung werden noch nicht berechnet.",
        "s": "Die Kosten der Sendung werden noch nicht berechnet. Fragen Sie die Sendung danach."
       }
      },
      {
       "re": "\" kg: \"",
       "ok": "Ausgabeformat",
       "bad": "System.out.println(kg + \" kg: \" + s.berechneKosten() + \" Euro\");",
       "tip": {
        "e": "Die Ausgabe stimmt noch nicht. Jede Zeile sieht so aus wie in der Aufgabe: Gewicht, kg, Doppelpunkt, Preis, Euro.",
        "s": "Das Ausgabeformat passt noch nicht. Jede Zeile sieht aus wie in der Aufgabe: Gewicht, kg, Doppelpunkt, Preis, Euro."
       }
      }
     ],
     "fb": [
      [
       "\\w+\\s*<\\s*12\\s*;",
       "Mit < 12 fehlt die Zeile für 12 kg."
      ],
      [
       "for\\s*\\([^)]*\\)\\s*;",
       "Kein Semikolon nach dem for-Kopf."
      ]
     ],
     "out": "1 kg: 4.5 Euro\n2 kg: 4.5 Euro\n3 kg: 7.5 Euro\n…\n10 kg: 7.5 Euro\n11 kg: 12.0 Euro\n12 kg: 12.0 Euro"
    }
   ],
   "tips": [
    "In der Schleife: für jedes Gewicht eine Sendung erzeugen und deren Kosten ausgeben.",
    [
     {
      "t": "p",
      "x": "Das Gerüst:"
     },
     {
      "t": "code",
      "code": "for (int kg = 1; kg <= ___; kg++)\n{\n    Sendung s = new Sendung(\"Test\", ___, \"S\");\n    System.out.println(___ + \" kg: \" + ___ + \" Euro\");\n}"
     }
    ],
    [
     {
      "t": "p",
      "x": "Fast fertig. Was setzen Sie als Gewicht in die neue Sendung ein?"
     },
     {
      "t": "code",
      "code": "for (int kg = 1; kg <= 12; kg++)\n{\n    Sendung s = new Sendung(\"Test\", ___, \"S\");\n    System.out.println(kg + \" kg: \" + s.berechneKosten() + \" Euro\");\n}"
     }
    ]
   ],
   "tip3s": [
    {
     "t": "p",
     "x": "Der Schleifenkopf von 1 bis 12 steht, ebenso die Ausgabe. Erzeugen Sie im Rumpf die Sendung mit dem Zähler als Gewicht."
    }
   ],
   "solution": [
    {
     "t": "code",
     "code": "public class VersandTest\n{\n    public static void main(String[] args)\n    {\n        for (int kg = 1; kg <= 12; kg++)\n        {\n            Sendung s = new Sendung(\"Test\", kg, \"S\");\n            System.out.println(kg + \" kg: \" + s.berechneKosten() + \" Euro\");\n        }\n    }\n}"
    }
   ]
  },
  {
   "id": "A7",
   "nr": "7",
   "tier": "experte",
   "title": "Schwere Sendungen aufteilen",
   "min": 8,
   "afb": "III",
   "vh": [
    2,
    3
   ],
   "pc": true,
   "x": {
    "e": "Ein Paket darf höchstens 31.5 kg wiegen. Schreiben Sie `berechnePaketanzahl()`. Bei 70 kg kommt 3 heraus.",
    "s": "Ein Paket darf höchstens 31.5 kg wiegen. Schreiben Sie `berechnePaketanzahl()`, die mit einer Schleife ermittelt, wie viele Pakete nötig sind (70 kg → 3 Pakete).",
    "f": "Ein Paket darf höchstens 31.5 kg wiegen. Schreiben Sie `berechnePaketanzahl()`, die mit einer Schleife ermittelt, wie viele Pakete nötig sind (70 kg → 3 Pakete)."
   },
   "items": [
    {
     "id": "c",
     "type": "code",
     "q": "Ihre Methode:",
     "starter": "",
     "checks": [
      {
       "re": "public\\s+int\\s+berechnePaketanzahl\\s*\\(\\s*\\)",
       "ok": "Methodenkopf mit int",
       "bad": "public int berechnePaketanzahl()",
       "tip": {
        "e": "Der Kopf von berechnePaketanzahl stimmt noch nicht. Die Methode gibt eine ganze Zahl zurück. Sie bekommt nichts.",
        "s": "Der Kopf von berechnePaketanzahl passt noch nicht. Die Methode gibt eine ganze Zahl zurück und hat keine Parameter."
       }
      },
      {
       "re": "while\\s*\\(|for\\s*\\(",
       "ok": "Schleife",
       "bad": "Nutzen Sie eine while-Schleife."
      },
      {
       "re": "31\\.5",
       "ok": "Grenze 31.5",
       "bad": "31.5 pro Paket"
      },
      {
       "re": "return\\s+\\w+\\s*;",
       "ok": "Ergebnis zurückgeben",
       "bad": "return pakete;",
       "tip": {
        "e": "Die Methode gibt die gezählten Pakete noch nicht zurück.",
        "s": "Am Ende gibt die Methode die gezählten Pakete noch nicht zurück."
       }
      }
     ],
     "fb": [
      [
       "gewicht\\s*=\\s*gewicht\\s*-",
       "Ändern Sie nicht das Attribut gewicht. Rechnen Sie mit einer Hilfsvariablen rest."
      ]
     ]
    }
   ],
   "tips": [
    "Ziehen Sie so lange 31.5 kg ab, bis nichts mehr übrig ist. Zählen Sie dabei mit.",
    [
     {
      "t": "code",
      "code": "public int berechnePaketanzahl()\n{\n    double rest = gewicht;\n    int pakete = 0;\n    while (rest > 0)\n    {\n        rest = ___;\n        pakete = ___;\n    }\n    return pakete;\n}"
     }
    ],
    [
     {
      "t": "p",
      "x": "Fast fertig:"
     },
     {
      "t": "code",
      "code": "while (rest > 0)\n{\n    rest = rest - 31.5;\n    pakete = ___;\n}"
     }
    ]
   ],
   "solution": [
    {
     "t": "code",
     "code": "public int berechnePaketanzahl()\n{\n    double rest = gewicht;\n    int pakete = 0;\n    while (rest > 0)\n    {\n        rest = rest - 31.5;\n        pakete = pakete + 1;\n    }\n    return pakete;\n}"
    },
    {
     "t": "p",
     "x": "Hier passt while: Die Zahl der Durchläufe steht vorher nicht fest."
    }
   ]
  },
  {
   "id": "A8",
   "nr": "8",
   "tier": "experte",
   "title": "Die passende Schleife wählen",
   "min": 5,
   "afb": "III",
   "vh": [
    5
   ],
   "x": {
    "e": "Welche Schleife passt? Ziehen Sie jede Situation zur Schleife.",
    "s": "Ordnen Sie jede Situation der passenden Schleife zu.",
    "f": "Ordnen Sie jede Situation der passenden Schleife zu."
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
       "label": "for",
       "want": [
        "10 Rücksendeaufkleber drucken",
        "Preistabelle 1 bis 12 kg"
       ]
      },
      {
       "id": "g1",
       "label": "while",
       "want": [
        "Gewicht abfragen, bis es gültig ist",
        "Pakete abziehen, bis nichts übrig ist"
       ]
      },
      {
       "id": "g2",
       "label": "do-while",
       "want": [
        "Menü anzeigen, bis „Ende“ gewählt wird"
       ]
      }
     ],
     "cards": [
      {
       "id": "c0_0",
       "x": "10 Rücksendeaufkleber drucken",
       "why": "Die Anzahl steht vorher fest: for."
      },
      {
       "id": "c0_1",
       "x": "Preistabelle 1 bis 12 kg",
       "why": "Von 1 bis 12 – feste Anzahl: for."
      },
      {
       "id": "c1_0",
       "x": "Gewicht abfragen, bis es gültig ist",
       "why": "Ist die erste Eingabe richtig, braucht es keinen Durchlauf: while."
      },
      {
       "id": "c1_1",
       "x": "Pakete abziehen, bis nichts übrig ist",
       "why": "Wie oft, hängt vom Gewicht ab: while."
      },
      {
       "id": "c2_0",
       "x": "Menü anzeigen, bis „Ende“ gewählt wird",
       "why": "Das Menü erscheint mindestens einmal: do-while."
      }
     ]
    }
   ],
   "tips": [
    "Fragen Sie: Steht die Anzahl vorher fest? Muss es mindestens einmal laufen?",
    "Feste Anzahl → for. Mindestens einmal → do-while. Sonst → while.",
    "Zwei Situationen haben eine feste Anzahl. Bei welcher Situation muss etwas mindestens einmal passieren?"
   ],
   "solution": [
    {
     "t": "ul",
     "items": [
      "for: Rücksendeaufkleber, Preistabelle",
      "while: Gewicht abfragen, Pakete abziehen",
      "do-while: Menü"
     ]
    }
   ]
  }
 ],
 "quiz": [
  {
   "type": "mc",
   "q": "Wie oft läuft `for (int i = 1; i <= 5; i++)`?",
   "opts": [
    "5-mal",
    "4-mal",
    "6-mal",
    "endlos"
   ],
   "a": [
    0
   ],
   "expl": "i = 1, 2, 3, 4, 5."
  },
  {
   "type": "mc",
   "q": "Was bedeutet `i++`?",
   "opts": [
    "i wird um 1 erhöht.",
    "i wird verdoppelt.",
    "i wird auf 1 gesetzt.",
    "i wird ausgegeben."
   ],
   "a": [
    0
   ],
   "expl": "Kurzform von i = i + 1."
  },
  {
   "type": "mc",
   "q": "Welche Schleife passt, wenn die Anzahl der Durchläufe vorher feststeht?",
   "opts": [
    "for",
    "while",
    "do-while",
    "switch"
   ],
   "a": [
    0
   ],
   "expl": "Zählschleife."
  },
  {
   "type": "mc",
   "q": "Was trennt die drei Teile im for-Kopf?",
   "opts": [
    "Semikolons",
    "Kommas",
    "Doppelpunkte",
    "Leerzeichen"
   ],
   "a": [
    0
   ],
   "expl": "for (Start; Bedingung; Schritt)"
  }
 ],
 "reflexion": {
  "q": "Woran erkennen Sie, dass eine for-Schleife besser passt als while?",
  "a": "Wenn die Anzahl der Durchläufe vorher feststeht, zum Beispiel 4 Etiketten für 4 Pakete."
 },
 "fehlerAnim": {
  "t": "anim",
  "kind": "vgl",
  "lang": "java",
  "title": "Falsch und richtig im Ablauf",
  "wrong": {
   "files": [
    [
     "Etiketten.java",
     "public class Etiketten\n{\n    public static void main(String[] args)\n    {\n        int anzahl = 4;\n        for (int i = 1; i < anzahl; i++)\n        {\n            System.out.println(\"Paket \" + i + \" von \" + anzahl);\n        }\n    }\n}"
    ]
   ],
   "main": "Etiketten"
  },
  "right": {
   "files": [
    [
     "Etiketten.java",
     "public class Etiketten\n{\n    public static void main(String[] args)\n    {\n        int anzahl = 4;\n        for (int i = 1; i <= anzahl; i++)\n        {\n            System.out.println(\"Paket \" + i + \" von \" + anzahl);\n        }\n    }\n}"
    ]
   ],
   "main": "Etiketten"
  },
  "max": 60
 },
 "eigen": true,
 "bild": {
  "id": "IMG-12.1-E12b-01",
  "alt": "Ein Wandkalender mit sechs Feldern.",
  "prompt": "Flache Vektor-Illustration im freundlichen Lehrbuchstil, Pastellfarben (Gelb #FFF1A8, Hellblau #CFE3FF, Mintgrün #D3F2D9, Rosa #FFD6E2) mit Akzenten in Dunkelblau #2B3A8F, klare dunkle Konturen, leicht verspielt, heller Hintergrund (#FBFAF6). Ort: das helle Büro der wheresoft GmbH, eines kleinen Softwarehauses. Personen jugendlich bis jung erwachsen, divers, freundlich. Motiv: Ein Wandkalender mit sechs Feldern. Eine Hand legt sechs gleich hohe Münzstapel (Raten) nacheinander in die Felder. Kein Text, keine Buchstaben, keine Ziffern, keine Logos im Bild.",
  "format": "16:9, mindestens 1600 × 900 Pixel"
 }
};
