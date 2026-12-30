/* 12.1-E04 (erzeugt mit tools/make_r1.js) */
window.CONTENT = window.CONTENT || {};
window.CONTENT["12.1-E04"] = {
 "situation": "Herr Brandt will den Betrag selbst eintippen.",
 "ziel": {
  "e": "Am Ende der Stunde kann Herr Brandt den Nettobetrag selbst eintippen. Sie können erklären, wie das funktioniert.",
  "s": "Am Ende der Stunde können Sie den Nettobetrag mit dem Scanner über die Tastatur einlesen und damit weiterrechnen.",
  "f": "Am Ende der Stunde können Sie Benutzereingaben zur Laufzeit mit der Klasse Scanner einlesen und nach dem EVA-Prinzip verarbeiten."
 },
 "ichkann": [
  "Ich kann erklären, was die vier Scanner-Zeilen tun.",
  "Ich kann ganze Zahlen, Kommazahlen und Texte einlesen.",
  "Ich kann ein Programm nach dem EVA-Prinzip aufbauen."
 ],
 "begriffe": [
  "Variable",
  "Datentyp",
  "main-Methode"
 ],
 "einstieg": [
  {
   "id": "s1",
   "type": "show",
   "blocks": [
    {
     "t": "code",
     "code": "System.out.print(\"Netto: \");\nSystem.out.println(200.0);"
    }
   ]
  },
  {
   "id": "a",
   "type": "predict",
   "lbl": "a",
   "q": "Was erscheint im Terminal?",
   "lines": [
    "Netto: 200.0"
   ]
  },
  {
   "id": "b",
   "type": "mc",
   "lbl": "b",
   "q": "Wie starten Sie in ByteBach die main-Methode?",
   "opts": [
    "mit ▶ Ausführen im Code-Fenster",
    "mit einem Doppelklick auf das Wort main",
    "mit 🧩 Blöcke"
   ],
   "a": [
    0
   ]
  }
 ],
 "einstiegLsg": [
  {
   "t": "ul",
   "items": [
    "a) `Netto: 200.0` in einer Zeile – print springt nicht in die nächste Zeile.",
    "b) Mit ▶ Ausführen im Code-Fenster. ByteBach startet immer main."
   ]
  }
 ],
 "info": [
  {
   "title": "Das EVA-Prinzip",
   "blocks": [
    {
     "t": "p",
     "x": {
      "e": "Fast jedes Programm arbeitet in drei Schritten:",
      "s": "Fast jedes Programm arbeitet in drei Schritten:",
      "f": "Programme folgen dem EVA-Prinzip:"
     }
    },
    {
     "t": "table",
     "head": [
      "**Schritt**",
      "**bei Herrn Brandt**"
     ],
     "rows": [
      [
       "**E**ingabe",
       "Er tippt den Nettobetrag ein."
      ],
      [
       "**V**erarbeitung",
       "Das Programm rechnet das Brutto aus und rundet auf Cent."
      ],
      [
       "**A**usgabe",
       "Das Programm zeigt Netto und Brutto an."
      ]
     ]
    }
   ]
  },
  {
   "title": "Der Scanner in vier Schritten",
   "blocks": [
    {
     "t": "ol",
     "items": [
      {
       "e": "Ganz oben in die Datei: `import java.util.Scanner;` – so holt man das Werkzeug.",
       "s": "Ganz oben in der Datei: `import java.util.Scanner;` – das Werkzeug holen.",
       "f": "`import java.util.Scanner;` macht die Bibliotheksklasse bekannt."
      },
      {
       "e": "In main: `Scanner sc = new Scanner(System.in);` – ein Scanner für die Tastatur.",
       "s": "In main: `Scanner sc = new Scanner(System.in);` – einen Scanner für die Tastatur erzeugen.",
       "f": "`Scanner sc = new Scanner(System.in);` erzeugt ein Scanner-Objekt für die Standardeingabe."
      },
      {
       "e": "Eine Frage anzeigen: `System.out.println(\"Nettobetrag in Euro:\");`",
       "s": "Eine Aufforderung ausgeben: `System.out.println(\"Nettobetrag in Euro:\");`",
       "f": "Eingabeaufforderung ausgeben."
      },
      {
       "e": "Einlesen und speichern: `double netto = sc.nextDouble();`",
       "s": "Einlesen und speichern: `double netto = sc.nextDouble();`",
       "f": "Wert einlesen und einer Variablen passenden Typs zuweisen: `double netto = sc.nextDouble();`"
      }
     ]
    },
    {
     "t": "table",
     "head": [
      "**Methode**",
      "**liest**",
      "**Beispiel**"
     ],
     "rows": [
      [
       "`nextInt()`",
       "eine ganze Zahl",
       "Rechnungsnummer"
      ],
      [
       "`nextDouble()`",
       "eine Kommazahl",
       "Nettobetrag"
      ],
      [
       "`nextLine()`",
       "eine ganze Zeile Text",
       "Kunde"
      ]
     ]
    },
    {
     "t": "box",
     "kind": "merke",
     "x": {
      "e": "Die Scanner-Zeilen müssen Sie nicht auswendig können. Sie sollen aber sagen können, was jede Zeile macht.",
      "s": "Die Scanner-Zeilen müssen Sie nicht auswendig können. Sie sollen aber erklären können, was jede Zeile tut.",
      "f": "Die Scanner-Anweisungen müssen nicht auswendig gelernt, aber erläutert werden können."
     }
    },
    {
     "t": "anim",
     "kind": "java",
     "auto": true,
     "title": "Was passiert bei der Eingabe?",
     "files": [
      {
       "name": "Eingabe.java",
       "code": "import java.util.Scanner;\n\npublic class Eingabe\n{\n    public static void main(String[] args)\n    {\n        Scanner sc = new Scanner(System.in);\n        System.out.println(\"Nettobetrag in Euro:\");\n        double netto = sc.nextDouble();\n        double brutto = Math.round(netto * 1.19 * 100) / 100.0;\n        System.out.println(\"Brutto: \" + brutto + \" Euro\");\n    }\n}"
      }
     ],
     "main": "Eingabe",
     "input": [
      "250"
     ],
     "intro": "Im Beispiel tippt jemand **250** ein."
    }
   ]
  },
  {
   "title": "Herrn Brandts Wunsch als Programm",
   "blocks": [
    {
     "t": "code",
     "code": "import java.util.Scanner;\n\npublic class Rechnung\n{\n    private int nummer;\n    private String kunde;\n    private double netto;\n    private boolean bezahlt;\n\n    public static void main(String[] args)\n    {\n        Scanner sc = new Scanner(System.in);\n        System.out.println(\"Nettobetrag in Euro:\");\n        double netto = sc.nextDouble();\n        double brutto = Math.round(netto * 1.19 * 100) / 100.0;\n        System.out.println(\"Netto: \" + netto + \" Euro\");\n        System.out.println(\"Brutto: \" + brutto + \" Euro\");\n    }\n}",
     "title": "Rechnung.java",
     "out": "Nettobetrag in Euro:\n> 350,0\nNetto: 350.0 Euro\nBrutto: 416.5 Euro"
    }
   ]
  },
  {
   "title": "Zwei Stolperfallen",
   "blocks": [
    {
     "t": "box",
     "kind": "achtung",
     "x": {
      "e": "**Komma oder Punkt?** Ist der Rechner auf Deutsch eingestellt, tippt man beim Eingeben `350,5`. Im Code steht aber immer der Punkt: `1.19`.",
      "s": "**Komma bei der Eingabe:** Ist der Rechner auf Deutsch eingestellt (Ländereinstellung), tippt man `350,5` ein. Im Code steht dagegen immer der Punkt: `1.19`.",
      "f": "**Dezimaltrennzeichen:** `nextDouble()` richtet sich nach der Ländereinstellung des Systems (deutsch: Komma). Im Quelltext gilt immer der Punkt."
     }
    },
    {
     "t": "box",
     "kind": "achtung",
     "x": {
      "e": "**nextLine nach nextInt:** Nach `nextInt()` bleibt das Enter übrig. Dann liest `nextLine()` eine leere Zeile. Hilfe: einmal `sc.nextLine();` dazwischen schreiben.",
      "s": "**nextLine nach nextInt:** Nach `nextInt()` bleibt der Zeilenwechsel liegen. Ein folgendes `nextLine()` liest dann eine leere Zeile. Abhilfe: einmal `sc.nextLine();` dazwischen schreiben.",
      "f": "**nextLine nach nextInt:** `nextInt()` konsumiert den Zeilenumbruch nicht; ein anschließendes `nextLine()` liefert daher einen Leerstring. Ein zusätzliches `sc.nextLine();` verwirft den Rest der Zeile."
     }
    },
    {
     "t": "anim",
     "kind": "bild",
     "title": "Der liegen gebliebene Zeilenwechsel",
     "szene": "<div class=\"ba-2\"><div><p class=\"ba-t p\">Ohne Abhilfe</p><div class=\"ba-b\" data-m=\"oh\"><div class=\"ba-z\" data-z=\"a1\">int nummer = sc.nextInt();</div><div class=\"ba-z\"> </div><div class=\"ba-z\" data-z=\"a3\">String kunde = sc.nextLine();</div></div></div>\n<div><p class=\"ba-t p\">Mit Abhilfe</p><div class=\"ba-b\" data-m=\"mi\"><div class=\"ba-z\" data-z=\"b1\">int nummer = sc.nextInt();</div><div class=\"ba-z\" data-z=\"b2\">sc.nextLine();</div><div class=\"ba-z\" data-z=\"b3\">String kunde = sc.nextLine();</div></div></div></div>\n<div class=\"ba-2\"><div class=\"ba-sp2\"><div><p class=\"ba-t w\">Getippt, aber noch nicht gelesen</p><div class=\"ba-heim\"><span class=\"ba-taste\" data-w=\"z1\" data-k=\"z1\" data-h style=\"order:0\">1003</span><span class=\"ba-taste\" data-w=\"z2\" data-k=\"z2\" data-h style=\"order:1\">↵ Enter</span><span class=\"ba-taste\" data-w=\"z3\" data-k=\"z3\" data-h style=\"order:2\">Blumenhaus Thelen</span><span class=\"ba-taste\" data-w=\"z4\" data-k=\"z4\" data-h style=\"order:3\">↵ Enter</span></div><div class=\"ba-puffer\" data-p=\"puf\"></div></div><div><p class=\"ba-t\">Schon gelesen</p><div class=\"ba-puffer\" data-p=\"weg\"></div></div></div>\n<div><p class=\"ba-t\">Variablen in main</p><div class=\"ba-o\"><p>nummer = <span class=\"k\" data-k=\"nr\">?</span></p><p>kunde = <span class=\"k\" data-k=\"ku\">?</span></p></div><p class=\"ba-t\" style=\"margin:12px 0 0\"><span class=\"k\" data-k=\"st\">&nbsp;</span></p></div></div>",
     "steps": [
      {
       "x": "Links steht das Programm mit dem Fehler, rechts mit der Abhilfe. Zuerst läuft das linke Programm."
      },
      {
       "x": "Sie tippen 1003 und drücken Enter. Beides kommt beim Programm an, auch der **Zeilenwechsel** der Enter-Taste.",
       "z": [
        "a1"
       ],
       "m": [
        "oh"
       ],
       "an": [
        "z1",
        "z2"
       ],
       "ort": {
        "z1": "puf",
        "z2": "puf"
       }
      },
      {
       "x": "`nextInt()` liest nur die Zahl. Der Zeilenwechsel bleibt liegen.",
       "z": [
        "a1"
       ],
       "m": [
        "oh"
       ],
       "f": {
        "nr": "g",
        "z2": "r"
       },
       "t": {
        "nr": "1003"
       },
       "an": [
        "z1",
        "z2"
       ],
       "ort": {
        "z1": "weg",
        "z2": "puf"
       }
      },
      {
       "x": "`nextLine()` liest bis zum nächsten Zeilenwechsel. Der liegt schon da, also ist die Zeile leer. Sie können den Namen gar nicht eintippen.",
       "z": [
        "a3"
       ],
       "m": [
        "oh"
       ],
       "f": {
        "ku": "r",
        "st": "r",
        "z2": "r"
       },
       "t": {
        "nr": "1003",
        "ku": "\"\"",
        "st": "kunde bleibt leer"
       },
       "an": [
        "z1",
        "z2"
       ],
       "ort": {
        "z1": "weg",
        "z2": "weg"
       }
      },
      {
       "x": "Jetzt das rechte Programm. Wieder tippen Sie 1003 und Enter. `nextInt()` liest nur die Zahl.",
       "z": [
        "b1"
       ],
       "m": [
        "mi"
       ],
       "f": {
        "nr": "g",
        "z2": "r"
       },
       "t": {
        "nr": "1003"
       },
       "an": [
        "z1",
        "z2"
       ],
       "ort": {
        "z1": "weg",
        "z2": "puf"
       }
      },
      {
       "x": "Die zusätzliche Zeile `sc.nextLine();` liest den Zeilenwechsel und räumt ihn damit weg.",
       "z": [
        "b2"
       ],
       "m": [
        "mi"
       ],
       "f": {
        "z2": "g"
       },
       "t": {
        "nr": "1003"
       },
       "an": [
        "z1",
        "z2"
       ],
       "ort": {
        "z1": "weg",
        "z2": "weg"
       }
      },
      {
       "x": "Es liegt nichts mehr da. Deshalb **wartet** `nextLine()` nun wirklich auf Ihre Eingabe.",
       "z": [
        "b3"
       ],
       "m": [
        "mi"
       ],
       "f": {
        "st": "w"
       },
       "t": {
        "nr": "1003",
        "st": "Das Programm wartet"
       },
       "an": [
        "z1",
        "z2"
       ],
       "ort": {
        "z1": "weg",
        "z2": "weg"
       }
      },
      {
       "x": "Sie tippen den Namen und drücken Enter. `nextLine()` liest den Namen und auch den Zeilenwechsel.",
       "z": [
        "b3"
       ],
       "m": [
        "mi"
       ],
       "f": {
        "ku": "g"
       },
       "t": {
        "nr": "1003",
        "ku": "\"Blumenhaus Thelen\""
       },
       "an": [
        "z1",
        "z2",
        "z3",
        "z4"
       ],
       "ort": {
        "z1": "weg",
        "z2": "weg",
        "z3": "weg",
        "z4": "weg"
       }
      }
     ],
     "quiz": {
      "3": {
       "q": "Der Zeilenwechsel liegt noch da. Was steht gleich in <code>kunde</code>?",
       "opts": [
        "1003",
        "nichts, ein leerer Text",
        "Blumenhaus Thelen"
       ],
       "ok": 1,
       "why": "nextLine liest bis zum nächsten Zeilenwechsel. Davor steht kein Zeichen mehr."
      }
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
   "title": "Die passende Methode wählen",
   "min": 4,
   "afb": "I",
   "vh": [
    2
   ],
   "x": {
    "e": "Mit welcher Methode liest man die Eingabe richtig ein?",
    "s": "Welche Scanner-Methode liest die Eingabe richtig ein?",
    "f": "Wählen Sie die passende Scanner-Methode."
   },
   "items": [
    {
     "id": "a",
     "type": "mc",
     "lbl": "a",
     "q": "Nettobetrag 350,50",
     "opts": [
      "nextInt()",
      "nextDouble()",
      "nextLine()"
     ],
     "a": [
      1
     ]
    },
    {
     "id": "b",
     "type": "mc",
     "lbl": "b",
     "q": "Rechnungsnummer 1004",
     "opts": [
      "nextInt()",
      "nextDouble()",
      "nextLine()"
     ],
     "a": [
      0
     ]
    },
    {
     "id": "c",
     "type": "mc",
     "lbl": "c",
     "q": "Kunde „Blumenhaus Thelen“",
     "opts": [
      "nextInt()",
      "nextDouble()",
      "nextLine()"
     ],
     "a": [
      2
     ]
    },
    {
     "id": "d",
     "type": "mc",
     "lbl": "d",
     "q": "Menge 3",
     "opts": [
      "nextInt()",
      "nextDouble()",
      "nextLine()"
     ],
     "a": [
      0
     ]
    }
   ],
   "hints": [
    "Ganze Zahl: nextInt, Kommazahl: nextDouble, Text: nextLine."
   ],
   "solution": [
    {
     "t": "p",
     "x": "a) nextDouble() b) nextInt() c) nextLine() d) nextInt()"
    }
   ]
  },
  {
   "id": "A2",
   "nr": "2",
   "tier": "basis",
   "title": "Lückencode",
   "min": 5,
   "afb": "I",
   "vh": [
    3
   ],
   "produkt": true,
   "x": {
    "e": "Füllen Sie die Lücken.",
    "s": "Ergänzen Sie die Lücken.",
    "f": "Vervollständigen Sie den Code."
   },
   "items": [
    {
     "id": "a",
     "type": "gaps",
     "code": "import java.util.⟦⟧;\n…\nScanner sc = new Scanner(⟦⟧);\nSystem.out.println(\"Nettobetrag in Euro:\");\ndouble netto = sc.⟦⟧();\ndouble brutto = netto * ⟦⟧;",
     "gaps": [
      [
       "Scanner"
      ],
      [
       "System.in"
      ],
      [
       "nextDouble"
      ],
      [
       "1.19"
      ]
     ]
    }
   ],
   "hints": [
    "Schauen Sie in „Der Scanner in vier Schritten“."
   ],
   "solution": [
    {
     "t": "code",
     "code": "import java.util.Scanner;\nScanner sc = new Scanner(System.in);\ndouble netto = sc.nextDouble();\ndouble brutto = netto * 1.19;"
    }
   ]
  },
  {
   "id": "A3",
   "nr": "3",
   "tier": "basis",
   "title": "Das Programm testen",
   "min": 8,
   "afb": "I",
   "vh": [
    3,
    4
   ],
   "pc": true,
   "produkt": true,
   "x": {
    "e": "Schreiben Sie das Programm aus der Information in Ihre Klasse `Rechnung`. Testen Sie es mit den Beträgen von Herrn Brandt.",
    "s": "Übernehmen Sie das Programm aus der Information in Ihre Klasse `Rechnung`. Testen Sie es mit den Beträgen von Herrn Brandt.",
    "f": "Implementieren Sie das Programm aus der Information und testen Sie es mit den Testfällen."
   },
   "items": [
    {
     "id": "a",
     "type": "field",
     "lbl": "a",
     "q": "Eingabe 100 → Brutto?",
     "num": 119
    },
    {
     "id": "b",
     "type": "field",
     "lbl": "b",
     "q": "Eingabe 350 → Brutto?",
     "num": 416.5
    },
    {
     "id": "c",
     "type": "check",
     "q": "Erledigt:",
     "list": [
      "Programm übersetzt und gestartet",
      "bei der Eingabe das Komma benutzt (zum Beispiel 350,5)"
     ]
    }
   ],
   "hints": [
    "Starten Sie mit ▶ Ausführen.",
    "Tippen Sie die Zahl ins Terminal und drücken Sie Enter."
   ],
   "solution": [
    {
     "t": "p",
     "x": "a) 119.0 b) 416.5"
    }
   ]
  },
  {
   "id": "A4",
   "nr": "4",
   "tier": "standard",
   "title": "Zeilen sortieren",
   "min": 5,
   "afb": "II",
   "vh": [
    2
   ],
   "items": [
    {
     "id": "p",
     "type": "parsons",
     "q": {
      "e": "Bringen Sie die Zeilen in die richtige Reihenfolge.",
      "s": "Bringen Sie die Zeilen in die richtige Reihenfolge.",
      "f": "Ordnen Sie die Anweisungen korrekt an."
     },
     "lines": [
      "import java.util.Scanner;",
      "public class Rechnung",
      "{",
      "    public static void main(String[] args)",
      "    {",
      "        Scanner sc = new Scanner(System.in);",
      "        System.out.println(\"Nettobetrag in Euro:\");",
      "        double netto = sc.nextDouble();",
      "        System.out.println(\"Brutto: \" + (netto * 1.19) + \" Euro\");",
      "    }",
      "}"
     ]
    }
   ],
   "hints": [
    "import steht vor der Klasse. Erst den Scanner erzeugen, dann auffordern, dann einlesen."
   ],
   "solution": [
    {
     "t": "code",
     "code": "import java.util.Scanner;\npublic class Rechnung\n{\n    public static void main(String[] args)\n    {\n        Scanner sc = new Scanner(System.in);\n        System.out.println(\"Nettobetrag in Euro:\");\n        double netto = sc.nextDouble();\n        System.out.println(\"Brutto: \" + (netto * 1.19) + \" Euro\");\n    }\n}"
    }
   ]
  },
  {
   "id": "A5",
   "nr": "5",
   "tier": "standard",
   "title": "Die ganze Rechnung eingeben",
   "min": 12,
   "afb": "II",
   "vh": [
    3
   ],
   "pc": true,
   "produkt": true,
   "x": {
    "e": "Herr Brandt will auch die Nummer und den Kunden eintippen. Das Programm fragt nacheinander: Nummer, Kunde, Nettobetrag. Dann zeigt es die Rechnung wie in seiner Skizze.",
    "s": "Herr Brandt möchte auch Rechnungsnummer und Kunde eintippen. Erweitern Sie Ihr Programm: Es fragt nacheinander nach Nummer, Kunde und Nettobetrag und zeigt dann die Rechnung wie in seiner Skizze.",
    "f": "Erweitern Sie das Programm um die Eingabe von Rechnungsnummer und Kunde (Reihenfolge: Nummer, Kunde, Netto) und die vollständige Ausgabe."
   },
   "items": [
    {
     "id": "c",
     "type": "code",
     "q": "Ihre main-Methode:",
     "starter": "",
     "checks": [
      {
       "re": "nextInt\\s*\\(\\s*\\)",
       "ok": "Nummer mit nextInt",
       "bad": "Lesen Sie die Nummer mit nextInt() ein."
      },
      {
       "re": "nextLine\\s*\\(\\s*\\)",
       "ok": "Kunde mit nextLine",
       "bad": "Lesen Sie den Kunden mit nextLine() ein."
      },
      {
       "re": "nextDouble\\s*\\(\\s*\\)",
       "ok": "Netto mit nextDouble",
       "bad": "Lesen Sie den Nettobetrag mit nextDouble() ein."
      },
      {
       "re": "println\\s*\\(\\s*\"Rechnung \"\\s*\\+",
       "ok": "Rechnungszeile wird ausgegeben",
       "bad": "Geben Sie aus: \"Rechnung \" + nummer + \" an \" + kunde",
       "tip": {
        "e": "Die Zeile mit der Rechnung fehlt noch. Sie beginnt mit dem Wort Rechnung. Dann kommen Nummer und Kunde.",
        "s": "Die Rechnungszeile wird noch nicht ausgegeben. Sie beginnt mit dem Wort Rechnung, danach folgen Nummer und Kunde wie in der Skizze."
       }
      }
     ],
     "out": "Rechnungsnummer:\n> 1004\nKunde:\n> Getränke Quelle\nNettobetrag in Euro:\n> 300\nRechnung 1004 an Getränke Quelle\nNetto: 300.0 Euro\nBrutto: 357.0 Euro"
    }
   ],
   "hints": [
    "Lesen Sie die Stolperfalle „nextLine nach nextInt“.",
    "Nach int nummer = sc.nextInt(); einmal sc.nextLine(); schreiben, dann String kunde = sc.nextLine();"
   ],
   "solution": [
    {
     "t": "code",
     "code": "Scanner sc = new Scanner(System.in);\nSystem.out.println(\"Rechnungsnummer:\");\nint nummer = sc.nextInt();\nsc.nextLine();\nSystem.out.println(\"Kunde:\");\nString kunde = sc.nextLine();\nSystem.out.println(\"Nettobetrag in Euro:\");\ndouble netto = sc.nextDouble();\ndouble brutto = Math.round(netto * 1.19 * 100) / 100.0;\nSystem.out.println(\"Rechnung \" + nummer + \" an \" + kunde);\nSystem.out.println(\"Netto: \" + netto + \" Euro\");\nSystem.out.println(\"Brutto: \" + brutto + \" Euro\");"
    }
   ]
  },
  {
   "id": "A6",
   "nr": "6",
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
    "f": "Identifizieren Sie die Fehler."
   },
   "items": [
    {
     "id": "a",
     "type": "bugs",
     "lines": [
      "public class Rechnung",
      "{",
      "    public static void main(String[] args)",
      "    {",
      "        Scanner sc = new Scanner();",
      "        System.out.println(\"Nettobetrag:\");",
      "        int netto = sc.nextDouble();",
      "        System.out.println(\"Brutto: \" + netto * 1.19);",
      "    }",
      "}"
     ],
     "errors": {
      "1": "import java.util.Scanner; fehlt davor",
      "5": "System.in fehlt in den Klammern",
      "7": "netto muss double sein"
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
    "Was muss vor der Klasse stehen, damit Java den Scanner kennt?",
    "Welcher Datentyp passt zu nextDouble()?"
   ],
   "solution": [
    {
     "t": "ul",
     "items": [
      "vor Zeile 1: `import java.util.Scanner;`",
      "Zeile 5: `new Scanner(System.in)`",
      "Zeile 7: `double netto = sc.nextDouble();`"
     ]
    }
   ]
  },
  {
   "id": "A7",
   "nr": "7",
   "tier": "experte",
   "title": "Eine Rechnungsposition berechnen",
   "min": 10,
   "afb": "III",
   "vh": [
    3
   ],
   "pc": true,
   "x": {
    "e": "Herr Brandt will einzelne Posten prüfen. Das Programm liest Artikel (Text), Menge (ganze Zahl) und Einzelpreis (Kommazahl). Es zeigt den Betrag netto und brutto.",
    "s": "Herr Brandt will einzelne Positionen prüfen. Schreiben Sie ein Programm, das Artikel (Text), Menge (ganze Zahl) und Einzelpreis (Kommazahl) einliest und den Positionsbetrag netto und brutto ausgibt.",
    "f": "Implementieren Sie die Berechnung einer Rechnungsposition (Eingabe: Artikel, Menge, Einzelpreis; Ausgabe: Positionsbetrag netto und brutto, auf Cent gerundet)."
   },
   "items": [
    {
     "id": "c",
     "type": "code",
     "q": "Ihr Programm:",
     "starter": "",
     "checks": [
      {
       "re": "nextLine[\\s\\S]*nextInt[\\s\\S]*nextDouble",
       "ok": "drei Eingaben in der richtigen Reihenfolge",
       "bad": "Lesen Sie Artikel, Menge und Einzelpreis ein."
      },
      {
       "re": "\\*[^;]*1\\.19|1\\.19[^;]*\\*|0\\.19",
       "ok": "Bruttobetrag wird berechnet",
       "bad": "Der Bruttobetrag wird noch nicht berechnet."
      },
      {
       "re": "nextDouble[\\s\\S]*print(ln)?\\s*\\([^;]*[Bb]rutto",
       "ok": "Ergebnis wird ausgegeben",
       "bad": "Das Ergebnis mit Netto- und Bruttobetrag wird noch nicht ausgegeben."
      }
     ],
     "out": "Artikel:\n> Barcode-Scanner\nMenge:\n> 3\nEinzelpreis:\n> 129,5\nBarcode-Scanner: 388.5 Euro netto, 462.32 Euro brutto"
    }
   ],
   "hints": [
    "Hier steht nextLine zuerst – die Stolperfalle tritt nicht auf."
   ],
   "solution": [
    {
     "t": "code",
     "code": "System.out.println(\"Artikel:\");\nString artikel = sc.nextLine();\nSystem.out.println(\"Menge:\");\nint menge = sc.nextInt();\nSystem.out.println(\"Einzelpreis:\");\ndouble preis = sc.nextDouble();\ndouble positionNetto = menge * preis;\ndouble positionBrutto = Math.round(positionNetto * 1.19 * 100) / 100.0;\nSystem.out.println(artikel + \": \" + positionNetto + \" Euro netto, \" + positionBrutto + \" Euro brutto\");"
    }
   ]
  },
  {
   "id": "A8",
   "nr": "8",
   "tier": "experte",
   "title": "Das Programm absichtlich zum Absturz bringen",
   "min": 5,
   "afb": "III",
   "vh": [
    4
   ],
   "pc": true,
   "x": {
    "e": "Starten Sie Ihr Programm. Tippen Sie beim Nettobetrag das Wort `zwölf` ein.",
    "s": "Starten Sie Ihr Programm und tippen Sie beim Nettobetrag das Wort `zwölf` ein.",
    "f": "Testen Sie das Programm mit der ungültigen Eingabe `zwölf`."
   },
   "items": [
    {
     "id": "a",
     "type": "field",
     "lbl": "a",
     "q": "Wie heißt der Fehler, den Java meldet?",
     "kw": [
      [
       "inputmismatch"
      ]
     ]
    },
    {
     "id": "b",
     "type": "open",
     "lbl": "b",
     "q": "Warum stürzt das Programm ab? Was müsste es stattdessen tun?"
    }
   ],
   "hints": [
    "Nutzen Sie den Übersetzer für Fehlermeldungen unter dem Codefeld."
   ],
   "solution": [
    {
     "t": "p",
     "x": "a) InputMismatchException. b) nextDouble() erwartet eine Zahl. Das Programm sollte die falsche Eingabe abfangen und erneut fragen – das lernen Sie, wenn am Ende des Halbjahres Zeit bleibt."
    }
   ]
  }
 ],
 "quiz": [
  {
   "type": "mc",
   "q": "Was macht `import java.util.Scanner;`?",
   "opts": [
    "Es holt das Werkzeug Scanner ins Programm.",
    "Es liest eine Zahl ein.",
    "Es startet das Programm.",
    "Es gibt etwas aus."
   ],
   "a": [
    0
   ],
   "expl": "import macht den Scanner bekannt."
  },
  {
   "type": "mc",
   "q": "Welche Methode liest den Nettobetrag ein?",
   "opts": [
    "nextInt()",
    "nextDouble()",
    "nextLine()",
    "println()"
   ],
   "a": [
    1
   ],
   "expl": "Kommazahl: nextDouble()."
  },
  {
   "type": "mc",
   "q": "Wie tippt man auf einem deutsch eingestellten Rechner 350,5 ein?",
   "opts": [
    "350,5",
    "350.5",
    "\"350,5\"",
    "350_5"
   ],
   "a": [
    0
   ],
   "expl": "Bei der Eingabe mit Komma, im Code mit Punkt."
  },
  {
   "type": "mc",
   "q": "Wofür steht das V im EVA-Prinzip?",
   "opts": [
    "Verarbeitung",
    "Variable",
    "Vorlage",
    "Version"
   ],
   "a": [
    0
   ],
   "expl": "Eingabe – Verarbeitung – Ausgabe."
  }
 ],
 "reflexion": {
  "q": "Was ist für Herrn Brandt jetzt besser als vorher? Erklären Sie es ihm in einem Satz ohne Fachwörter.",
  "a": "Er kann jeden Betrag selbst eintippen und sieht sofort das richtige Brutto, ohne dass jemand das Programm ändern muss."
 },
 "eigen": true,
 "bild": {
  "id": "IMG-12.1-E04-01",
  "alt": "Eine Person tippt auf einer Tastatur.",
  "prompt": "Flache Vektor-Illustration im freundlichen Lehrbuchstil, Pastellfarben (Gelb #FFF1A8, Hellblau #CFE3FF, Mintgrün #D3F2D9, Rosa #FFD6E2) mit Akzenten in Dunkelblau #2B3A8F, klare dunkle Konturen, leicht verspielt, heller Hintergrund (#FBFAF6). Ort: das helle Büro der wheresoft GmbH, eines kleinen Softwarehauses. Personen jugendlich bis jung erwachsen, divers, freundlich. Motiv: Eine Person tippt auf einer Tastatur. Die Eingaben fliegen als kleine Kärtchen in einen Trichter, der in einen freundlichen Computer führt; rechts kommt ein fertiger Beleg heraus (Eingabe – Verarbeitung – Ausgabe). Kein Text, keine Buchstaben, keine Ziffern, keine Logos im Bild.",
  "format": "16:9, mindestens 1600 × 900 Pixel"
 }
};
