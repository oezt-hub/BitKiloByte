/* 12.1-E19 (erzeugt mit tools/reihen/z2.js) */
window.CONTENT = window.CONTENT || {};
window.CONTENT["12.1-E19"] = {
 "situation": "Ein Tippfehler bringt das Programm zum Absturz.",
 "ziel": {
  "e": "Am Ende der Stunde stürzt Ihr Programm bei „drei“ statt 3 nicht mehr ab. Es fragt einfach noch einmal.",
  "s": "Am Ende der Stunde können Sie Ausnahmen mit try und catch abfangen und eine Eingabe so lange wiederholen, bis sie gültig ist.",
  "f": "Am Ende der Stunde können Sie Laufzeitfehler als Ausnahmen behandeln, gezielt abfangen und mit einer Wiederholungsschleife robuste Eingaben implementieren."
 },
 "ichkann": [
  "Ich kann erklären, was eine [[Ausnahme]] (Exception) ist.",
  "Ich kann eine Ausnahme mit try und catch abfangen.",
  "Ich kann eine Eingabe wiederholen, bis sie gültig ist."
 ],
 "begriffe": [
  "Ausnahme",
  "do-while",
  "Variable"
 ],
 "einstieg": [
  {
   "id": "a",
   "type": "mc",
   "lbl": "a",
   "q": "Was passiert in Reihe 1, wenn man bei `sc.nextDouble()` das Wort „zwölf“ eintippt?",
   "opts": [
    "Das Programm stürzt mit einer InputMismatchException ab.",
    "Das Programm rechnet mit 12.",
    "Das Programm fragt noch einmal."
   ],
   "a": [
    0
   ]
  },
  {
   "id": "b",
   "type": "open",
   "lbl": "b",
   "q": "Frau Demir sagt: „Unsere Kunden tippen bei der Anmeldung oft „drei“ statt 3.“ Was soll das Programm dann tun?"
  }
 ],
 "einstiegLsg": [
  {
   "t": "ul",
   "items": [
    "a) Absturz mit InputMismatchException.",
    "b) Einen freundlichen Hinweis geben und noch einmal fragen – nicht abstürzen."
   ]
  }
 ],
 "info": [
  {
   "title": "Was ist eine Ausnahme?",
   "blocks": [
    {
     "t": "p",
     "x": {
      "e": "Manche Fehler passieren erst, wenn das Programm läuft. Zum Beispiel: Jemand tippt Text statt einer Zahl. Java meldet dann eine **Ausnahme** (Exception). Ohne Schutz stürzt das Programm ab.",
      "s": "Manche Fehler entstehen erst während das Programm läuft – etwa wenn jemand Text statt einer Zahl eingibt. Java löst dann eine **Ausnahme** (Exception) aus. Wird sie nicht abgefangen, bricht das Programm ab.",
      "f": "Laufzeitfehler werden in Java als Ausnahmen (Exceptions) signalisiert; unbehandelte Ausnahmen beenden das Programm."
     }
    },
    {
     "t": "table",
     "head": [
      "**Ausnahme**",
      "**entsteht zum Beispiel bei**"
     ],
     "rows": [
      [
       "`NumberFormatException`",
       "`Integer.parseInt(\"drei\")`"
      ],
      [
       "`InputMismatchException`",
       "`sc.nextInt()` und Eingabe „drei“"
      ],
      [
       "`ArithmeticException`",
       "`10 / 0` mit ganzen Zahlen"
      ],
      [
       "`ArrayIndexOutOfBoundsException`",
       "`zahlen[5]` bei einem Array der Länge 5"
      ],
      [
       "`NullPointerException`",
       "Methode an `null` aufgerufen"
      ]
     ]
    },
    {
     "t": "anim",
     "kind": "mal",
     "title": "Das Netz fängt den Fehler auf",
     "szene": "<svg viewBox=\"0 0 1920 1080\" role=\"img\" aria-label=\"Ein Sicherheitsnetz fängt eine Karte mit Fragezeichen auf. Daneben steht ein Roboter, der Eingaben in Zahlen umwandelt.\"><g class=\"ma-bild\"><image href=\"img/IMG-12.1-E19-01.webp\" width=\"1920\" height=\"1080\"/><image href=\"img/mal/12.1-E19-flicken0.webp\" x=\"562\" y=\"492\" width=\"229\" height=\"292\"/></g><g class=\"ma-s\" data-k=\"pi\"><rect x=\"871\" y=\"168.5\" width=\"578\" height=\"63\" rx=\"12\"/><text x=\"1160\" y=\"202\" font-size=\"36\">Integer.parseInt(eingabe)</text></g><g class=\"ma-s\" data-k=\"netz\"><rect x=\"308\" y=\"913.5\" width=\"664\" height=\"63\" rx=\"12\"/><text x=\"640\" y=\"947\" font-size=\"36\">catch: fängt die Ausnahme auf</text></g><g class=\"ma-s\" data-k=\"e1\" data-h><rect x=\"658.5\" y=\"253.5\" width=\"383\" height=\"63\" rx=\"12\"/><text x=\"850\" y=\"287\" font-size=\"36\">eingabe = \"drei\"</text></g><g class=\"ma-s\" data-k=\"e2\" data-h><rect x=\"691\" y=\"253.5\" width=\"318\" height=\"63\" rx=\"12\"/><text x=\"850\" y=\"287\" font-size=\"36\">eingabe = \"3\"</text></g><g class=\"ma-s\" data-k=\"hin\" data-h><rect x=\"322\" y=\"438.5\" width=\"708\" height=\"63\" rx=\"12\"/><text x=\"676\" y=\"472\" font-size=\"36\">Bitte eine ganze Zahl eingeben.</text></g><g data-s=\"karte\" data-c=\"676.5 666.5\"><image href=\"img/mal/12.1-E19-karte.webp\" x=\"569\" y=\"557\" width=\"215\" height=\"219\"/></g><g data-k=\"drei\" data-h><text x=\"1437\" y=\"510\" font-size=\"92\" transform=\"rotate(-10 1437 510)\">3</text></g></svg>",
     "steps": [
      {
       "x": "Der Roboter steht für `Integer.parseInt`: Er macht aus einem Text eine Zahl. Darunter hängt ein Netz für den Fall, dass etwas schiefgeht."
      },
      {
       "x": "Jemand tippt „drei“ ein. Das ist für uns eine Zahl, für Java nur ein Text aus Buchstaben.",
       "an": [
        "e1"
       ],
       "f": {
        "e1": "w"
       },
       "ort": {
        "karte": [
         850,
         400,
         0.62,
         0,
         1
        ]
       }
      },
      {
       "x": "`parseInt` kann daraus keine Zahl machen. Es entsteht eine **Ausnahme**. Ohne Netz würde das Programm hier abbrechen, `catch` fängt sie auf.",
       "an": [
        "e1"
       ],
       "f": {
        "e1": "r",
        "netz": "w"
       },
       "ort": {
        "karte": [
         676.5,
         666.5
        ]
       },
       "flug": [
        {
         "w": "karte",
         "ueber": [
          [
           760,
           440
          ],
          [
           690,
           690
          ],
          [
           676,
           640
          ]
         ],
         "dreh": -14,
         "dauer": 2200
        }
       ]
      },
      {
       "x": "Im `catch`-Teil steht, was dann passieren soll, zum Beispiel ein Hinweis. Danach läuft das Programm weiter.",
       "an": [
        "hin"
       ],
       "f": {
        "netz": "w",
        "hin": "g"
       },
       "ort": {
        "karte": [
         676.5,
         666.5
        ]
       }
      },
      {
       "x": "Bei der Eingabe „3“ klappt die Umwandlung. Der `catch`-Teil wird übersprungen, das Netz bleibt leer.",
       "an": [
        "e2",
        "drei"
       ],
       "f": {
        "e2": "g",
        "pi": "g"
       },
       "ort": {
        "karte": [
         676,
         666,
         1,
         0,
         0
        ]
       }
      }
     ],
     "start": {
      "karte": [
       850,
       330,
       0.5,
       0,
       0
      ]
     },
     "quiz": {
      "2": {
       "q": "Was würde ohne das Netz passieren?",
       "opts": [
        "Das Programm bricht mit einer Fehlermeldung ab",
        "Java setzt automatisch 3 ein",
        "Java setzt automatisch 0 ein"
       ],
       "ok": 0,
       "why": "Eine Ausnahme, die niemand auffängt, beendet das Programm."
      }
     }
    }
   ]
  },
  {
   "title": "Abfangen mit try und catch",
   "blocks": [
    {
     "t": "fig",
     "key": "trycatch",
     "cap": "Tritt im try-Block eine Ausnahme auf, springt das Programm in den catch-Block und läuft danach weiter."
    },
    {
     "t": "code",
     "code": "try\n{\n    teilnehmer = Integer.parseInt(eingabe);\n}\ncatch (NumberFormatException e)\n{\n    System.out.println(\"Bitte eine ganze Zahl eingeben.\");\n}"
    },
    {
     "t": "ul",
     "items": [
      {
       "e": "Im **try**-Block steht, was schiefgehen kann.",
       "s": "Im **try**-Block steht der Code, der eine Ausnahme auslösen kann.",
       "f": "Der try-Block umschließt die kritischen Anweisungen."
      },
      {
       "e": "Geht es schief, springt Java in den **catch**-Block. Dort steht, was dann passieren soll.",
       "s": "Tritt die Ausnahme auf, springt das Programm sofort in den passenden **catch**-Block – statt abzustürzen.",
       "f": "Bei Auftreten der Ausnahme wird der passende catch-Block ausgeführt."
      },
      {
       "e": "`Integer.parseInt(text)` macht aus Text eine Zahl.",
       "s": "`Integer.parseInt(text)` wandelt einen Text in eine ganze Zahl um; bei „drei“ gibt es eine NumberFormatException.",
       "f": "`Integer.parseInt` konvertiert einen String in int und wirft bei ungültigem Format eine NumberFormatException."
      }
     ]
    },
    {
     "t": "anim",
     "kind": "java",
     "auto": true,
     "title": "Was passiert bei einer falschen Eingabe?",
     "files": [
      {
       "name": "Buchung.java",
       "code": "import java.util.Scanner;\n\npublic class Buchung\n{\n    public static void main(String[] args)\n    {\n        Scanner sc = new Scanner(System.in);\n        int teilnehmer = 0;\n        boolean ok = false;\n        do\n        {\n            System.out.println(\"Wie viele Teilnehmende?\");\n            String eingabe = sc.nextLine();\n            try\n            {\n                teilnehmer = Integer.parseInt(eingabe);\n                ok = true;\n            }\n            catch (NumberFormatException e)\n            {\n                System.out.println(\"Bitte eine ganze Zahl eingeben.\");\n            }\n        }\n        while (!ok);\n        System.out.println(\"Gebucht: \" + teilnehmer);\n    }\n}"
      }
     ],
     "main": "Buchung",
     "input": [
      "drei",
      "3"
     ],
     "max": 40,
     "intro": "Im Beispiel tippt jemand zuerst **drei** und dann **3**."
    }
   ]
  },
  {
   "title": "So lange fragen, bis es passt",
   "blocks": [
    {
     "t": "code",
     "code": "import java.util.Scanner;\n\npublic class Buchung\n{\n    public static void main(String[] args)\n    {\n        Scanner sc = new Scanner(System.in);\n        int teilnehmer = 0;\n        boolean ok = false;\n        do\n        {\n            System.out.println(\"Wie viele Teilnehmende?\");\n            String eingabe = sc.nextLine();\n            try\n            {\n                teilnehmer = Integer.parseInt(eingabe);\n                ok = true;\n            }\n            catch (NumberFormatException e)\n            {\n                System.out.println(\"Bitte eine ganze Zahl eingeben, zum Beispiel 3.\");\n            }\n        }\n        while (!ok);\n        double preis = 340.0;\n        System.out.println(\"Gesamtpreis: \" + teilnehmer * preis + \" Euro\");\n    }\n}",
     "title": "Buchung.java",
     "out": "Wie viele Teilnehmende?\n> drei\nBitte eine ganze Zahl eingeben, zum Beispiel 3.\nWie viele Teilnehmende?\n> 3\nGesamtpreis: 1020.0 Euro"
    },
    {
     "t": "nsd",
     "title": "Teilnehmerzahl sicher einlesen",
     "body": [
      "ok = false",
      {
       "do": [
        "Frage ausgeben, Text einlesen",
        "versuche: teilnehmer = Zahl aus Text; ok = true",
        "bei NumberFormatException: Hinweis ausgeben"
       ],
       "until": "nicht ok"
      },
      "Gesamtpreis ausgeben"
     ]
    },
    {
     "t": "box",
     "kind": "merke",
     "x": {
      "e": "try/catch fängt den Fehler. Die do-while-Schleife fragt so lange, bis die Eingabe stimmt.",
      "s": "try/catch verhindert den Absturz; die do-while-Schleife mit `ok` wiederholt die Frage, bis die Eingabe gültig ist.",
      "f": "Robuste Eingabe = Ausnahmebehandlung + Wiederholungsschleife mit Statusvariable."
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
   "title": "Welche Ausnahme?",
   "min": 4,
   "afb": "I",
   "vh": [
    1
   ],
   "x": {
    "e": "Welche Ausnahme gibt es?",
    "s": "Ordnen Sie die passende Ausnahme zu.",
    "f": "Ordnen Sie zu."
   },
   "items": [
    {
     "id": "a",
     "type": "mc",
     "lbl": "a",
     "q": "`Integer.parseInt(\"zwölf\")`",
     "opts": [
      "NumberFormatException",
      "ArithmeticException",
      "NullPointerException"
     ],
     "a": [
      0
     ]
    },
    {
     "id": "b",
     "type": "mc",
     "lbl": "b",
     "q": "`int x = 7 / 0;`",
     "opts": [
      "NumberFormatException",
      "ArithmeticException",
      "NullPointerException"
     ],
     "a": [
      1
     ]
    },
    {
     "id": "c",
     "type": "mc",
     "lbl": "c",
     "q": "`Artikel a = null; a.anzeigen();`",
     "opts": [
      "NumberFormatException",
      "ArithmeticException",
      "NullPointerException"
     ],
     "a": [
      2
     ]
    }
   ],
   "solution": [
    {
     "t": "p",
     "x": "a) NumberFormatException b) ArithmeticException c) NullPointerException"
    }
   ],
   "tips": [
    "Fragen Sie bei jeder Zeile: Was geht schief – ein Text, der keine Zahl ist, eine Division durch 0 oder ein Objekt, das es nicht gibt?",
    "NumberFormatException: Ein Text lässt sich nicht in eine Zahl umwandeln. ArithmeticException: ein Rechenfehler. NullPointerException: Die Variable zeigt auf kein Objekt.",
    "a) „zwölf“ besteht nicht aus Ziffern: NumberFormatException. b) Division durch 0: ArithmeticException. Und c)? Worauf zeigt `a`?"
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
    "e": "Die Eingabe ist „drei“. Was steht im Terminal?",
    "s": "Die Eingabe lautet „drei“. Bestimmen Sie die Ausgabe.",
    "f": "Bestimmen Sie die Ausgabe für die Eingabe „drei“."
   },
   "blocks": [
    {
     "t": "code",
     "code": "int teilnehmer = 0;\ntry\n{\n    teilnehmer = Integer.parseInt(\"drei\");\n    System.out.println(\"Eingabe ok\");\n}\ncatch (NumberFormatException e)\n{\n    System.out.println(\"Bitte eine Zahl\");\n}\nSystem.out.println(\"Teilnehmende: \" + teilnehmer);"
    }
   ],
   "items": [
    {
     "id": "a",
     "type": "predict",
     "q": "Ausgabe:",
     "lines": [
      "Bitte eine Zahl",
      "Teilnehmende: 0"
     ]
    }
   ],
   "solution": [
    {
     "t": "out",
     "x": "Bitte eine Zahl\nTeilnehmende: 0"
    }
   ],
   "tips": [
    "Gehen Sie Zeile für Zeile vor. Wo tritt die Ausnahme auf, und welche Zeilen laufen danach noch?",
    "`parseInt(\"drei\")` wirft eine Ausnahme. Der Rest des try-Blocks wird übersprungen, der catch-Block läuft, danach geht es normal weiter.",
    [
     {
      "t": "p",
      "x": "Die erste Zeile steht schon da. Welchen Wert hat teilnehmer noch?"
     },
     {
      "t": "out",
      "x": "Bitte eine Zahl\nTeilnehmende: ___"
     }
    ]
   ]
  },
  {
   "id": "A3",
   "nr": "3",
   "tier": "basis",
   "title": "Die Buchung programmieren",
   "min": 10,
   "afb": "I",
   "vh": [
    3
   ],
   "pc": true,
   "produkt": true,
   "x": {
    "e": "Schreiben Sie im Code-Fenster das Programm Buchung aus der Information. Starten Sie es mit **▶ Ausführen**. Geben Sie erst „drei“ und dann 3 ein.",
    "s": "Schreiben Sie im Code-Fenster das Programm `Buchung` aus der Information. Starten Sie es mit **▶ Ausführen** und testen Sie erst mit „drei“, dann mit 3.",
    "f": "Implementieren Sie die robuste Eingabe im Code-Fenster und testen Sie mit ungültiger und gültiger Eingabe."
   },
   "items": [
    {
     "id": "c",
     "type": "code",
     "q": "Ihr Programm:",
     "starter": "",
     "checks": [
      {
       "re": "try\\s*\\{",
       "ok": "try-Block",
       "bad": "try { … }",
       "tip": {
        "e": "Der try-Block fehlt. Die Umwandlung der Eingabe gehört hinein.",
        "s": "Der try-Block fehlt. Die Umwandlung der Eingabe gehört in einen try-Block."
       }
      },
      {
       "re": "catch\\s*\\(\\s*NumberFormatException\\s+\\w+\\s*\\)",
       "ok": "catch für NumberFormatException",
       "bad": "catch (NumberFormatException e)",
       "tip": {
        "e": "Der catch-Block fehlt oder fängt den falschen Fehler. Den Namen des Fehlers finden Sie in der Information.",
        "s": "Der catch-Block für den Umwandlungsfehler fehlt oder fängt die falsche Ausnahme ab. Die Information nennt den Namen der Ausnahme."
       }
      },
      {
       "re": "Integer\\.parseInt\\s*\\(",
       "ok": "Integer.parseInt",
       "bad": "teilnehmer = Integer.parseInt(eingabe);",
       "tip": {
        "e": "Die Eingabe wird noch nicht in eine ganze Zahl umgewandelt.",
        "s": "Die Eingabe wird noch nicht in eine ganze Zahl umgewandelt. Die Information zeigt, mit welcher Methode das geht."
       }
      },
      {
       "re": "while\\s*\\(\\s*!\\s*ok\\s*\\)",
       "ok": "Wiederholung bis ok",
       "bad": "while (!ok);",
       "tip": {
        "e": "Die Wiederholung fehlt. Das Programm fragt so lange, bis eine gültige Zahl kommt.",
        "s": "Die Wiederholung fehlt. Die Abfrage läuft so lange, bis eine gültige Zahl eingegeben wurde."
       }
      }
     ],
     "out": "Wie viele Teilnehmende?\n> drei\nBitte eine ganze Zahl eingeben, zum Beispiel 3.\nWie viele Teilnehmende?\n> 3\nGesamtpreis: 1020.0 Euro"
    }
   ],
   "solution": [
    {
     "t": "code",
     "code": "import java.util.Scanner;\n\npublic class Buchung\n{\n    public static void main(String[] args)\n    {\n        Scanner sc = new Scanner(System.in);\n        int teilnehmer = 0;\n        boolean ok = false;\n        do\n        {\n            System.out.println(\"Wie viele Teilnehmende?\");\n            String eingabe = sc.nextLine();\n            try\n            {\n                teilnehmer = Integer.parseInt(eingabe);\n                ok = true;\n            }\n            catch (NumberFormatException e)\n            {\n                System.out.println(\"Bitte eine ganze Zahl eingeben, zum Beispiel 3.\");\n            }\n        }\n        while (!ok);\n        double preis = 340.0;\n        System.out.println(\"Gesamtpreis: \" + teilnehmer * preis + \" Euro\");\n    }\n}",
     "title": "Buchung.java"
    }
   ],
   "tips": [
    "Übernehmen Sie das Programm aus der Information. Testen Sie danach zweimal: einmal mit Text, einmal mit einer Zahl.",
    [
     {
      "t": "p",
      "x": "Der Kern des Programms:"
     },
     {
      "t": "code",
      "code": "do\n{\n    System.out.println(\"Wie viele Teilnehmende?\");\n    String eingabe = sc.nextLine();\n    ___\n    {\n        teilnehmer = Integer.parseInt(eingabe);\n        ok = true;\n    }\n    ___ (___ e)\n    {\n        System.out.println(\"Bitte eine ganze Zahl eingeben, zum Beispiel 3.\");\n    }\n}\nwhile (___);"
     }
    ],
    [
     {
      "t": "p",
      "x": "Fast fertig. Es fehlt nur der Kopf des catch-Blocks:"
     },
     {
      "t": "code",
      "code": "do\n{\n    System.out.println(\"Wie viele Teilnehmende?\");\n    String eingabe = sc.nextLine();\n    try\n    {\n        teilnehmer = Integer.parseInt(eingabe);\n        ok = true;\n    }\n    ___\n    {\n        System.out.println(\"Bitte eine ganze Zahl eingeben, zum Beispiel 3.\");\n    }\n}\nwhile (!ok);"
     }
    ]
   ]
  },
  {
   "id": "A4",
   "nr": "4",
   "tier": "standard",
   "title": "Den Ablauf verfolgen",
   "min": 6,
   "afb": "II",
   "vh": [
    1
   ],
   "x": {
    "e": "Die Eingaben sind: „zwei“, „2,5“, „2“. Wie oft kommt der Hinweis? Was kostet es?",
    "s": "Die Eingaben lauten nacheinander „zwei“, „2,5“ und „2“. Verfolgen Sie das Programm Buchung.",
    "f": "Verfolgen Sie das Programm für die Eingabefolge „zwei“, „2,5“, „2“."
   },
   "items": [
    {
     "id": "a",
     "type": "field",
     "lbl": "a",
     "q": "Wie oft erscheint der Hinweis?",
     "num": 2
    },
    {
     "id": "b",
     "type": "field",
     "lbl": "b",
     "q": "Welcher Gesamtpreis wird ausgegeben?",
     "num": 680
    }
   ],
   "solution": [
    {
     "t": "p",
     "x": "a) zweimal b) 680.0 Euro"
    }
   ],
   "tips": [
    "Gehen Sie die drei Eingaben nacheinander durch. Welche lösen eine Ausnahme aus?",
    "„zwei“ ist Text. „2,5“ ist keine ganze Zahl. Nur „2“ kann parseInt umwandeln. Danach endet die Schleife.",
    "Der Hinweis erscheint bei „zwei“ und bei „2,5“. Der Gesamtpreis ist teilnehmer · 340.0. Wie viel ist das bei 2 Personen?"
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
      "try",
      "    teilnehmer = Integer.parseInt(eingabe);",
      "catch (NumberFormatException)",
      "{",
      "    System.out.println(\"Bitte eine Zahl\");",
      "}",
      "catch (ArithmeticException e) { … }   // für Texteingaben"
     ],
     "errors": {
      "1": "geschweifte Klammern um den try-Block fehlen",
      "3": "Variablenname fehlt: catch (NumberFormatException e)",
      "7": "falsche Ausnahme – Text löst NumberFormatException aus"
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
      "Zeile 1/2: `try { … }`",
      "Zeile 3: `catch (NumberFormatException e)`",
      "Zeile 7: unnötig – parseInt wirft NumberFormatException"
     ]
    }
   ],
   "tips": [
    "Prüfen Sie die Form von try und catch und die Art der Ausnahme.",
    "try braucht geschweifte Klammern. catch braucht einen Typ und einen Variablennamen. parseInt wirft bei Text eine ganz bestimmte Ausnahme.",
    "Zeile 1: Nach try fehlt `{ … }`. Zeile 3: Der Name fehlt: `catch (NumberFormatException e)`. Prüfen Sie Zeile 7 selbst: Welche Ausnahme löst ein Text aus?"
   ]
  },
  {
   "id": "A6",
   "nr": "6",
   "tier": "standard",
   "title": "Auch der Preis muss stimmen",
   "min": 10,
   "afb": "II",
   "vh": [
    3
   ],
   "pc": true,
   "produkt": true,
   "x": {
    "e": "Frau Demir will auch den Preis pro Person eintippen. Lesen Sie ihn mit `Double.parseDouble` ein. Fangen Sie Fehler ab.",
    "s": "Frau Demir möchte auch den Preis pro Person eingeben. Lesen Sie ihn mit `Double.parseDouble(eingabe)` ein und sichern Sie die Eingabe genauso mit try/catch und Wiederholung ab.",
    "f": "Erweitern Sie das Programm um eine robuste Preiseingabe mit `Double.parseDouble`."
   },
   "items": [
    {
     "id": "c",
     "type": "code",
     "q": "Ihre Erweiterung:",
     "starter": "import java.util.Scanner;\n\npublic class Buchung\n{\n    public static void main(String[] args)\n    {\n        Scanner sc = new Scanner(System.in);\n        int teilnehmer = 0;\n        boolean ok = false;\n        do\n        {\n            System.out.println(\"Wie viele Teilnehmende?\");\n            String eingabe = sc.nextLine();\n            try\n            {\n                teilnehmer = Integer.parseInt(eingabe);\n                ok = true;\n            }\n            catch (NumberFormatException e)\n            {\n                System.out.println(\"Bitte eine ganze Zahl eingeben, zum Beispiel 3.\");\n            }\n        }\n        while (!ok);\n        double preis = 340.0;\n        System.out.println(\"Gesamtpreis: \" + teilnehmer * preis + \" Euro\");\n    }\n}",
     "checks": [
      {
       "re": "Double\\.parseDouble\\s*\\(",
       "ok": "Double.parseDouble",
       "bad": "preis = Double.parseDouble(eingabe);",
       "tip": {
        "e": "Der Preis wird noch nicht in eine Kommazahl umgewandelt. Die Methode dafür steht in der Aufgabe.",
        "s": "Der Preis wird noch nicht in eine Kommazahl umgewandelt. Die passende Methode steht in der Aufgabe."
       }
      },
      {
       "re": "(catch\\s*\\(\\s*NumberFormatException[\\s\\S]*){2}",
       "ok": "zwei catch-Blöcke",
       "bad": "auch die Preiseingabe absichern"
      }
     ],
     "out": "Wie viele Teilnehmende?\n> 3\nPreis pro Person?\n> 340.0\nGesamtpreis: 1020.0 Euro"
    }
   ],
   "solution": [
    {
     "t": "p",
     "x": "Der neue Teil ersetzt die feste Zeile `double preis = 340.0;`:"
    },
    {
     "t": "code",
     "code": "double preis = 0;\nok = false;\ndo\n{\n    System.out.println(\"Preis pro Person?\");\n    String eingabe = sc.nextLine();\n    try\n    {\n        preis = Double.parseDouble(eingabe);\n        ok = true;\n    }\n    catch (NumberFormatException e)\n    {\n        System.out.println(\"Bitte eine Zahl mit Punkt eingeben, zum Beispiel 340.0\");\n    }\n}\nwhile (!ok);"
    },
    {
     "t": "code",
     "code": "import java.util.Scanner;\n\npublic class Buchung\n{\n    public static void main(String[] args)\n    {\n        Scanner sc = new Scanner(System.in);\n        int teilnehmer = 0;\n        boolean ok = false;\n        do\n        {\n            System.out.println(\"Wie viele Teilnehmende?\");\n            String eingabe = sc.nextLine();\n            try\n            {\n                teilnehmer = Integer.parseInt(eingabe);\n                ok = true;\n            }\n            catch (NumberFormatException e)\n            {\n                System.out.println(\"Bitte eine ganze Zahl eingeben, zum Beispiel 3.\");\n            }\n        }\n        while (!ok);\n        double preis = 0;\n        ok = false;\n        do\n        {\n            System.out.println(\"Preis pro Person?\");\n            String eingabe = sc.nextLine();\n            try\n            {\n                preis = Double.parseDouble(eingabe);\n                ok = true;\n            }\n            catch (NumberFormatException e)\n            {\n                System.out.println(\"Bitte eine Zahl mit Punkt eingeben, zum Beispiel 340.0\");\n            }\n        }\n        while (!ok);\n        System.out.println(\"Gesamtpreis: \" + teilnehmer * preis + \" Euro\");\n    }\n}",
     "title": "Buchung.java (vollständig)"
    }
   ],
   "tips": [
    "Sie bauen dieselbe Absicherung ein zweites Mal ein – diesmal für den Preis.",
    [
     {
      "t": "p",
      "x": "Das Gerüst:"
     },
     {
      "t": "code",
      "code": "double preis = 0;\nok = false;\ndo\n{\n    System.out.println(\"Preis pro Person?\");\n    String eingabe = sc.nextLine();\n    try\n    {\n        preis = ___;\n        ok = true;\n    }\n    catch (___)\n    {\n        System.out.println(___);\n    }\n}\nwhile (___);"
     }
    ],
    [
     {
      "t": "p",
      "x": "Fast fertig. Es fehlt nur die Umwandlung des Textes:"
     },
     {
      "t": "code",
      "code": "double preis = 0;\nok = false;\ndo\n{\n    System.out.println(\"Preis pro Person?\");\n    String eingabe = sc.nextLine();\n    try\n    {\n        preis = ___;\n        ok = true;\n    }\n    catch (NumberFormatException e)\n    {\n        System.out.println(\"Bitte eine Zahl mit Punkt eingeben, zum Beispiel 340.0\");\n    }\n}\nwhile (!ok);"
     }
    ]
   ]
  },
  {
   "id": "A7",
   "nr": "7",
   "tier": "experte",
   "title": "Gültige Zahl, aber unsinnig",
   "min": 7,
   "afb": "III",
   "vh": [
    3,
    5
   ],
   "x": {
    "e": "−3 ist eine Zahl. Trotzdem ist es falsch. Ändern Sie das Programm, damit es auch 0 und negative Zahlen ablehnt.",
    "s": "„−3“ löst keine Ausnahme aus, ist aber als Teilnehmerzahl unsinnig. Erweitern Sie die Prüfung, sodass nur 1 bis 20 Teilnehmende angenommen werden.",
    "f": "Ergänzen Sie eine Plausibilitätsprüfung (1 ≤ teilnehmer ≤ 20) zusätzlich zur Formatprüfung."
   },
   "items": [
    {
     "id": "a",
     "type": "open",
     "lbl": null,
     "q": "Ihre Lösung:"
    }
   ],
   "solution": [
    {
     "t": "code",
     "code": "try\n{\n    teilnehmer = Integer.parseInt(eingabe);\n    if (teilnehmer >= 1 && teilnehmer <= 20)\n    {\n        ok = true;\n    }\n    else\n    {\n        System.out.println(\"Bitte 1 bis 20 Teilnehmende.\");\n    }\n}\ncatch (NumberFormatException e)\n{\n    System.out.println(\"Bitte eine ganze Zahl eingeben.\");\n}"
    }
   ],
   "tips": [
    "parseInt gelingt auch bei −3. Sie brauchen also eine zusätzliche Prüfung nach der Umwandlung.",
    [
     {
      "t": "p",
      "x": "Das Gerüst im try-Block:"
     },
     {
      "t": "code",
      "code": "teilnehmer = Integer.parseInt(eingabe);\nif (___)\n{\n    ok = true;\n}\nelse\n{\n    System.out.println(___);\n}"
     }
    ],
    [
     {
      "t": "p",
      "x": "Fast fertig. Es fehlt nur die Bedingung:"
     },
     {
      "t": "code",
      "code": "teilnehmer = Integer.parseInt(eingabe);\nif (___)   // 1 bis 20\n{\n    ok = true;\n}\nelse\n{\n    System.out.println(\"Bitte 1 bis 20 Teilnehmende.\");\n}"
     }
    ]
   ]
  },
  {
   "id": "A8",
   "nr": "8",
   "tier": "experte",
   "title": "Abfangen oder vermeiden?",
   "min": 5,
   "afb": "III",
   "vh": [
    5
   ],
   "x": {
    "e": "Muss man jede Ausnahme abfangen? Begründen Sie.",
    "s": "Sollte man auch eine NullPointerException mit try/catch abfangen? Beurteilen Sie.",
    "f": "Beurteilen Sie, welche Ausnahmen abgefangen und welche durch Prüfungen vermieden werden sollten."
   },
   "items": [
    {
     "id": "a",
     "type": "open",
     "lbl": null,
     "q": "Ihre Beurteilung:"
    }
   ],
   "solution": [
    {
     "t": "p",
     "x": "Fehleingaben von außen (Text statt Zahl) fängt man ab. Programmierfehler wie eine NullPointerException vermeidet man besser durch Prüfungen (if (r != null)) – sie mit catch zu verstecken, würde den eigentlichen Fehler verschleiern."
    }
   ],
   "tips": [
    "Woher kommt eine NumberFormatException, woher eine NullPointerException? Von außen oder aus dem eigenen Code?",
    "Eine falsche Eingabe kann jeder Nutzer machen. Eine NullPointerException entsteht meist, weil im Programm ein Objekt fehlt – also durch einen Programmierfehler.",
    "Fehleingaben von außen fängt man ab. Eine NullPointerException vermeidet man besser vorher mit `if (a != null)`. Begründen Sie: Was würde ein catch hier verstecken?"
   ]
  }
 ],
 "quiz": [
  {
   "type": "mc",
   "q": "Was passiert, wenn im try-Block eine Ausnahme auftritt?",
   "opts": [
    "Das Programm springt in den passenden catch-Block.",
    "Das Programm stürzt immer ab.",
    "Der try-Block wird wiederholt.",
    "Nichts."
   ],
   "a": [
    0
   ],
   "expl": "catch fängt sie."
  },
  {
   "type": "mc",
   "q": "Welche Ausnahme wirft `Integer.parseInt(\"drei\")`?",
   "opts": [
    "NumberFormatException",
    "ArithmeticException",
    "InputMismatchException",
    "NullPointerException"
   ],
   "a": [
    0
   ],
   "expl": "Ungültiges Zahlenformat."
  },
  {
   "type": "mc",
   "q": "Wozu dient `ok` in der do-while-Schleife?",
   "opts": [
    "Sie merkt sich, ob die Eingabe gültig war.",
    "Sie zählt die Versuche.",
    "Sie speichert die Zahl.",
    "Sie beendet Java."
   ],
   "a": [
    0
   ],
   "expl": "Statusvariable."
  },
  {
   "type": "mc",
   "q": "Läuft das Programm nach dem catch-Block weiter?",
   "opts": [
    "ja",
    "nein"
   ],
   "a": [
    0
   ],
   "expl": "Kein Absturz."
  }
 ],
 "reflexion": {
  "q": "Erklären Sie Frau Demir in einem Satz, was sich für ihre Kunden ändert.",
  "a": "Wer sich vertippt, bekommt einen freundlichen Hinweis und kann es noch einmal versuchen – das Programm stürzt nicht mehr ab."
 },
 "eigen": true,
 "bild": {
  "id": "IMG-12.1-E19-01",
  "alt": "Ein Sicherheitsnetz fängt eine herunterfallende Eingabekarte mit Fragezeichen auf.",
  "prompt": "Flache Vektor-Illustration im freundlichen Lehrbuchstil, Pastellfarben (Gelb #FFF1A8, Hellblau #CFE3FF, Mintgrün #D3F2D9, Rosa #FFD6E2) mit Akzenten in Dunkelblau #2B3A8F, klare dunkle Konturen, leicht verspielt, heller Hintergrund (#FBFAF6). Ort: das helle Büro der wheresoft GmbH, eines kleinen Softwarehauses. Personen jugendlich bis jung erwachsen, divers, freundlich. Motiv: Ein Sicherheitsnetz fängt eine herunterfallende Eingabekarte mit Fragezeichen auf. Ein freundlicher Roboter (das Programm) arbeitet unbeschadet weiter und hält eine neue, leere Karte hin. Kein Text, keine Buchstaben, keine Ziffern, keine Logos im Bild.",
  "format": "16:9, mindestens 1600 × 900 Pixel"
 }
};
