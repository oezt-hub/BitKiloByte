/* 12.1-E03 (erzeugt mit tools/make_r1.js) */
window.CONTENT = window.CONTENT || {};
window.CONTENT["12.1-E03"] = {
 "situation": "Herr Brandt will seine Rechnung sehen.",
 "ziel": {
  "e": "Am Ende der Stunde können Sie ein Programm starten, das eine Rechnung anzeigt und das Brutto selbst ausrechnet.",
  "s": "Am Ende der Stunde können Sie ein Java-Programm mit der main-Methode starten, eine Rechnung im Terminal ausgeben und den Bruttobetrag berechnen und auf Cent runden lassen.",
  "f": "Am Ende der Stunde können Sie die main-Methode als Einstiegspunkt implementieren, Konsolenausgaben erzeugen, Berechnungen mit lokalen Variablen durchführen und von Attributen abgrenzen."
 },
 "ichkann": [
  "Ich kann die [[main-Methode]] als Startpunkt schreiben und mit ▶ Ausführen starten.",
  "Ich kann Texte und Werte mit `System.out.println` ausgeben.",
  "Ich kann mit Variablen rechnen und den Ablauf in einer [[Wertetabelle]] verfolgen."
 ],
 "begriffe": [
  "main-Methode",
  "Variable",
  "Wertetabelle",
  "Attribut"
 ],
 "einstieg": [
  {
   "id": "a",
   "type": "mc",
   "lbl": "a",
   "q": "Welcher Datentyp passt zum Nettobetrag 200.0?",
   "opts": [
    "int",
    "double",
    "String",
    "boolean"
   ],
   "a": [
    1
   ]
  },
  {
   "id": "b",
   "type": "field",
   "lbl": "b",
   "q": "Wie viel Euro brutto sind 200 Euro netto bei 19 % Umsatzsteuer?",
   "num": 238
  }
 ],
 "einstiegLsg": [
  {
   "t": "ul",
   "items": [
    "a) double",
    "b) 200 · 1,19 = 238 Euro"
   ]
  }
 ],
 "info": [
  {
   "title": "Die main-Methode ist der Startpunkt",
   "blocks": [
    {
     "t": "code",
     "code": "public static void main(String[] args)\n{\n    // hier startet das Programm\n}"
    },
    {
     "t": "p",
     "x": {
      "e": "Diese Zeile schreiben Sie immer genau so. Sie steht in der Klasse Rechnung unter den Attributen. Java führt alles in den Klammern von oben nach unten aus.",
      "s": "Diese Zeile schreiben Sie immer genau so. Sie steht in der Klasse Rechnung unter den Attributen. Alles zwischen ihren Klammern wird von oben nach unten ausgeführt.",
      "f": "Die main-Methode ist der Einstiegspunkt jedes Java-Programms. Ihre Anweisungen werden sequenziell ausgeführt."
     }
    },
    {
     "t": "box",
     "kind": "merke",
     "x": {
      "e": "Ohne `main` startet kein Java-Programm. Sie müssen die Zeile nicht ganz verstehen. Sie müssen sie nur genau abschreiben.",
      "s": "Ohne `main` startet kein Java-Programm. Die Zeile muss man nicht verstehen, um sie zu benutzen – nur genau abschreiben.",
      "f": "Ohne `main` ist ein Java-Programm nicht startbar. `static` bedeutet: Die Methode gehört zur Klasse und läuft, ohne dass schon ein Objekt existiert."
     }
    }
   ]
  },
  {
   "title": "Texte und Werte ausgeben",
   "blocks": [
    {
     "t": "code",
     "code": "System.out.println(\"Rechnung an Bäckerei Schmitz\");\nSystem.out.println(\"Netto: \" + 200.0 + \" Euro\");",
     "out": "Rechnung an Bäckerei Schmitz\nNetto: 200.0 Euro"
    },
    {
     "t": "ul",
     "items": [
      {
       "e": "`System.out.println(…)` zeigt etwas an. Danach geht es in einer neuen Zeile weiter.",
       "s": "`System.out.println(…)` gibt aus und springt danach in die nächste Zeile.",
       "f": "`System.out.println(…)` gibt aus und beendet die Zeile."
      },
      {
       "e": "Text steht in Anführungszeichen. Mit `+` hängt man Text und Werte zusammen.",
       "s": "Text steht in Anführungszeichen. Mit `+` hängt man Text und Werte aneinander.",
       "f": "Stringliterale stehen in Anführungszeichen; `+` verkettet Strings mit Werten."
      },
      {
       "e": "Java zeigt Kommazahlen mit Punkt: `200.0`.",
       "s": "Java zeigt Kommazahlen immer mit Punkt und mindestens einer Nachkommastelle: `200.0`.",
       "f": "Gleitkommazahlen werden mit Punkt und mindestens einer Nachkommastelle ausgegeben."
      }
     ]
    }
   ]
  },
  {
   "title": "Variablen: sich Werte merken und rechnen",
   "blocks": [
    {
     "t": "code",
     "code": "int nummer = 1001;\nString kunde = \"Bäckerei Schmitz\";\ndouble netto = 200.0;\ndouble brutto = netto * 1.19;"
    },
    {
     "t": "ul",
     "items": [
      {
       "e": "Eine **Variable** ist ein Speicherplatz mit Datentyp und Namen.",
       "s": "Eine **Variable** ist ein Speicherplatz mit Datentyp und Namen, zum Beispiel `double netto`.",
       "f": "Eine **lokale Variable** wird in einer Methode deklariert und ist nur dort gültig."
      },
      {
       "e": "`=` heißt: Der Wert rechts wird links gespeichert.",
       "s": "`=` bedeutet: Der Wert rechts wird in der Variablen links gespeichert.",
       "f": "`=` ist der Zuweisungsoperator, kein Vergleich."
      },
      {
       "e": "`netto * 1.19` rechnet das Brutto aus: Netto plus 19 % Steuer.",
       "s": "`netto * 1.19` rechnet den Bruttobetrag aus: Netto plus 19 % Umsatzsteuer.",
       "f": "`netto * 1.19` berechnet den Bruttobetrag (Netto zuzüglich 19 % USt)."
      }
     ]
    },
    {
     "t": "table",
     "head": [
      "",
      "**Attribut** (Lerneinheit E02)",
      "**lokale Variable** (heute in main)"
     ],
     "rows": [
      [
       "steht …",
       "in der Klasse, außerhalb von Methoden",
       "in einer Methode, zum Beispiel in main"
      ],
      [
       "gehört …",
       "zu jedem Objekt",
       "nur zu dieser Methode"
      ],
      [
       "Startwert",
       "Standardwert 0, 0.0, false oder null",
       "keiner – muss vor der Benutzung einen Wert bekommen"
      ],
      [
       "mit private?",
       "ja",
       "nein"
      ]
     ],
     "more": true,
     "moreLabel": "Attribut oder lokale Variable?"
    },
    {
     "t": "box",
     "kind": "achtung",
     "x": {
      "e": "In `main` können Sie die Attribute noch nicht benutzen. Dafür braucht man ein Objekt. Das kommt in Lerneinheit E05. Darum gibt es heute in `main` eigene Variablen mit denselben Namen.",
      "s": "In `main` können Sie die Attribute noch nicht benutzen, denn dafür braucht man ein Objekt (Lerneinheit E05). Deshalb arbeitet `main` heute mit eigenen lokalen Variablen, die zufällig genauso heißen. Schreiben Sie in main nur `System.out.println(netto);` ohne eigene Variable, meldet Java: „non-static variable netto cannot be referenced from a static context“.",
      "f": "Die statische Methode `main` kann ohne Objekt nicht auf Attribute zugreifen („non-static variable … cannot be referenced from a static context“). Die gleichnamigen lokalen Variablen in main sind eigenständige Speicherplätze."
     }
    }
   ]
  },
  {
   "title": "Herrn Brandts Anzeige als Programm",
   "blocks": [
    {
     "t": "code",
     "code": "public class Rechnung\n{\n    private int nummer;\n    private String kunde;\n    private double netto;\n    private boolean bezahlt;\n\n    public static void main(String[] args)\n    {\n        int nummer = 1001;\n        String kunde = \"Bäckerei Schmitz\";\n        double netto = 200.0;\n        double brutto = netto * 1.19;\n        System.out.println(\"Rechnung \" + nummer + \" an \" + kunde);\n        System.out.println(\"Netto: \" + netto + \" Euro\");\n        System.out.println(\"Brutto: \" + brutto + \" Euro\");\n    }\n}",
     "title": "Rechnung.java",
     "out": "Rechnung 1001 an Bäckerei Schmitz\nNetto: 200.0 Euro\nBrutto: 238.0 Euro"
    },
    {
     "t": "box",
     "kind": "tipp",
     "x": "In ByteBach starten: Klicken Sie auf **▶ Ausführen**. ByteBach startet immer die Methode main. Die Ausgabe erscheint im Terminal unter dem Code."
    },
    {
     "t": "anim",
     "kind": "java",
     "auto": true,
     "title": "Was passiert in main()?",
     "files": [
      {
       "name": "Anzeige.java",
       "code": "public class Anzeige\n{\n    public static void main(String[] args)\n    {\n        String kunde = \"Bäckerei Schmitz\";\n        double netto = 200.0;\n        double brutto = netto * 1.19;\n        System.out.println(\"Rechnung an \" + kunde);\n        System.out.println(\"Brutto: \" + brutto + \" Euro\");\n    }\n}"
      }
     ],
     "main": "Anzeige"
    }
   ]
  },
  {
   "title": "Auf Cent runden",
   "blocks": [
    {
     "t": "p",
     "x": {
      "e": "Bei 637,50 € netto rechnet Java 758.625. Eine Rechnung braucht aber Cent. So rundet man auf zwei Stellen:",
      "s": "Bei 637,50 € netto rechnet Java 758.625 aus. Auf einer Rechnung braucht man aber ganze Cent. So rundet das Programm kaufmännisch auf zwei Nachkommastellen:",
      "f": "Kaufmännisches Runden auf zwei Nachkommastellen:"
     }
    },
    {
     "t": "code",
     "code": "double brutto = Math.round(netto * 1.19 * 100) / 100.0;"
    },
    {
     "t": "ul",
     "items": [
      {
       "e": "Mal 100 macht aus Euro Cent: 75862.5.",
       "s": "`* 100` rechnet in Cent um: 75862.5",
       "f": "Multiplikation mit 100 verschiebt die Kommastelle."
      },
      {
       "e": "`Math.round` rundet auf eine ganze Zahl: 75863.",
       "s": "`Math.round` rundet auf eine ganze Zahl: 75863",
       "f": "`Math.round` rundet kaufmännisch auf eine Ganzzahl."
      },
      {
       "e": "Geteilt durch 100.0 gibt wieder Euro: 758.63.",
       "s": "`/ 100.0` macht daraus wieder Euro: 758.63",
       "f": "Die Division durch `100.0` (double!) stellt die Größenordnung wieder her."
      }
     ]
    },
    {
     "t": "box",
     "kind": "profi",
     "x": {
      "e": "Kommazahlen sind im Computer nicht ganz genau. Banken rechnen deshalb in Cent oder mit einer besonderen Klasse.",
      "s": "`double` ist nicht ganz genau: 120,50 € netto ergeben intern 143.39499999…, gerundet also 143.39 statt 143.40. Echte Buchhaltungsprogramme rechnen deshalb in Cent (ganze Zahlen) oder mit der Klasse `BigDecimal`.",
      "f": "Gleitkommazahlen bilden viele Dezimalbrüche nur näherungsweise ab (120,50 · 1,19 = 143,39499…). Finanzsoftware verwendet daher Ganzzahlen in Cent oder `BigDecimal`."
     },
     "title": "Warum Banken nicht mit double rechnen"
    }
   ]
  },
  {
   "title": "Die Wertetabelle",
   "blocks": [
    {
     "t": "p",
     "x": {
      "e": "In einer Wertetabelle schreiben Sie nach jeder Zeile auf, welchen Wert jede Variable hat. So finden Sie Fehler.",
      "s": "In einer Wertetabelle notieren Sie nach jeder Zeile, welchen Wert jede Variable hat. So finden Sie Rechenfehler.",
      "f": "Eine Wertetabelle (Trace-Tabelle) dokumentiert die Variablenbelegung nach jeder Anweisung."
     }
    },
    {
     "t": "table",
     "head": [
      "**nach Zeile**",
      "**netto**",
      "**brutto**"
     ],
     "rows": [
      [
       "`double netto = 200.0;`",
       "200.0",
       "–"
      ],
      [
       "`double brutto = netto * 1.19;`",
       "200.0",
       "238.0"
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
   "title": "Ausgabe vorhersagen",
   "min": 4,
   "afb": "I",
   "vh": [
    1
   ],
   "x": {
    "e": "Was steht danach im Terminal? Schreiben Sie jede Zeile genau so, wie Java sie zeigt.",
    "s": "Was erscheint im Terminal? Schreiben Sie jede Zeile genau so, wie Java sie ausgibt.",
    "f": "Bestimmen Sie die Konsolenausgabe zeichengenau."
   },
   "blocks": [
    {
     "t": "code",
     "code": "double netto = 300.0;\ndouble brutto = netto * 1.19;\nSystem.out.println(\"Netto: \" + netto + \" Euro\");\nSystem.out.println(\"Brutto: \" + brutto + \" Euro\");"
    }
   ],
   "items": [
    {
     "id": "a",
     "type": "predict",
     "q": "Ausgabe:",
     "lines": [
      "Netto: 300.0 Euro",
      "Brutto: 357.0 Euro"
     ]
    }
   ],
   "hints": [
    "300 · 1,19 = 357.",
    "Java schreibt 357.0, also mit Punkt und einer Nachkommastelle."
   ],
   "solution": [
    {
     "t": "out",
     "x": "Netto: 300.0 Euro\nBrutto: 357.0 Euro"
    }
   ]
  },
  {
   "id": "A2",
   "nr": "2",
   "tier": "basis",
   "title": "Zeilen sortieren",
   "min": 5,
   "afb": "I",
   "vh": [
    2
   ],
   "items": [
    {
     "id": "p",
     "type": "parsons",
     "q": {
      "e": "Bringen Sie die Zeilen in die richtige Reihenfolge.",
      "s": "Bringen Sie die Zeilen der main-Methode in die richtige Reihenfolge.",
      "f": "Ordnen Sie die Anweisungen der main-Methode korrekt an."
     },
     "lines": [
      "public static void main(String[] args)",
      "{",
      "    double netto = 200.0;",
      "    double brutto = netto * 1.19;",
      "    System.out.println(\"Brutto: \" + brutto + \" Euro\");",
      "}"
     ]
    }
   ],
   "hints": [
    "Erst den Wert festlegen, dann rechnen, dann ausgeben."
   ],
   "solution": [
    {
     "t": "code",
     "code": "public static void main(String[] args)\n{\n    double netto = 200.0;\n    double brutto = netto * 1.19;\n    System.out.println(\"Brutto: \" + brutto + \" Euro\");\n}"
    }
   ]
  },
  {
   "id": "A3",
   "nr": "3",
   "tier": "basis",
   "title": "Herrn Brandts Anzeige programmieren",
   "min": 10,
   "afb": "I",
   "vh": [
    3
   ],
   "pc": true,
   "produkt": true,
   "x": {
    "e": "Schreiben Sie die main-Methode aus der Information in Ihre Klasse `Rechnung`. Starten Sie das Programm. Ist die Anzeige wie in Herrn Brandts Skizze?",
    "s": "Ergänzen Sie Ihre Klasse `Rechnung` um die main-Methode aus der Information. Starten Sie das Programm und vergleichen Sie die Ausgabe mit Herrn Brandts Skizze.",
    "f": "Implementieren Sie die main-Methode gemäß Herrn Brandts Skizze und verifizieren Sie die Ausgabe."
   },
   "items": [
    {
     "id": "c",
     "type": "code",
     "q": "Ihre Klasse:",
     "starter": "public class Rechnung\n{\n    private int nummer;\n    private String kunde;\n    private double netto;\n    private boolean bezahlt;\n}",
     "checks": [
      {
       "re": "public\\s+static\\s+void\\s+main\\s*\\(\\s*String\\s*\\[\\s*\\]\\s*\\w+\\s*\\)",
       "ok": "main-Methode richtig",
       "bad": "Kopf: public static void main(String[] args)",
       "tip": {
        "e": "Der Kopf der main-Methode stimmt noch nicht. Schreiben Sie ihn genau so wie in der Information.",
        "s": "Der Kopf der main-Methode fehlt oder passt nicht. Übernehmen Sie ihn Zeichen für Zeichen aus der Information."
       }
      },
      {
       "re": "netto\\s*\\*\\s*1\\.19",
       "ok": "Brutto wird berechnet",
       "bad": "Berechnen Sie: double brutto = netto * 1.19;",
       "tip": {
        "e": "Rechnen Sie das Brutto aus: Netto mal 1,19. In Java steht statt Komma ein Punkt.",
        "s": "Das Brutto wird noch nicht berechnet. Brutto ist der Nettobetrag mal 1,19. In Java schreiben Sie Kommazahlen mit Punkt."
       }
      },
      {
       "re": "println\\s*\\(\\s*\"Brutto",
       "ok": "Brutto wird ausgegeben",
       "bad": "Geben Sie das Brutto aus."
      }
     ],
     "out": "Rechnung 1001 an Bäckerei Schmitz\nNetto: 200.0 Euro\nBrutto: 238.0 Euro"
    }
   ],
   "hints": [
    "Die main-Methode steht unter den Attributen, aber noch vor der letzten Klammer der Klasse.",
    "Drei Ausgabezeilen: Rechnung … an …, Netto, Brutto."
   ],
   "solution": [
    {
     "t": "code",
     "code": "public class Rechnung\n{\n    private int nummer;\n    private String kunde;\n    private double netto;\n    private boolean bezahlt;\n\n    public static void main(String[] args)\n    {\n        int nummer = 1001;\n        String kunde = \"Bäckerei Schmitz\";\n        double netto = 200.0;\n        double brutto = netto * 1.19;\n        System.out.println(\"Rechnung \" + nummer + \" an \" + kunde);\n        System.out.println(\"Netto: \" + netto + \" Euro\");\n        System.out.println(\"Brutto: \" + brutto + \" Euro\");\n    }\n}"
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
    "e": "Gehen Sie Zeile für Zeile durch. Füllen Sie die Tabelle aus. Ein Strich heißt: Die Variable gibt es noch nicht.",
    "s": "Verfolgen Sie die Zeilen und füllen Sie die Tabelle aus. Ein Strich heißt: Die Variable gibt es noch nicht.",
    "f": "Erstellen Sie die Wertetabelle („–“: noch nicht deklariert)."
   },
   "blocks": [
    {
     "t": "code",
     "code": "double netto = 500.0;\ndouble ust = netto * 0.19;\ndouble brutto = netto + ust;\nnetto = 600.0;"
    }
   ],
   "items": [
    {
     "id": "a",
     "type": "trace",
     "head": [
      "nach Zeile",
      "netto",
      "ust",
      "brutto"
     ],
     "rows": [
      [
       "1",
       "500.0",
       "–",
       "–"
      ],
      [
       "2",
       "500.0",
       "95.0",
       "–"
      ],
      [
       "3",
       "500.0",
       "95.0",
       "595.0"
      ],
      [
       "4",
       "600.0",
       "95.0",
       "595.0"
      ]
     ]
    },
    {
     "id": "b",
     "type": "open",
     "lbl": null,
     "q": "Warum ändert sich brutto in Zeile 4 nicht?",
     "core": false
    }
   ],
   "hints": [
    "500 · 0,19 = 95.",
    "Eine Variable ändert sich nur, wenn ihr links vom = ein neuer Wert zugewiesen wird."
   ],
   "solution": [
    {
     "t": "p",
     "x": "Zeile 4 ändert nur `netto`. `brutto` wurde in Zeile 3 einmal ausgerechnet und bleibt 595.0, bis man es neu berechnet."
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
    "f": "Identifizieren Sie die fünf Fehler."
   },
   "items": [
    {
     "id": "a",
     "type": "bugs",
     "lines": [
      "public static void main(string[] args)",
      "{",
      "    double netto = 200.0",
      "    double brutto = netto * 1,19;",
      "    System.out.println(\"Brutto: \" + Brutto + \" Euro\");",
      "    system.out.println(\"Danke!\");",
      "}"
     ],
     "errors": {
      "1": "String groß",
      "3": "Semikolon fehlt",
      "4": "Punkt statt Komma",
      "5": "brutto klein",
      "6": "System groß"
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
    "Fünf Fehler: Achten Sie auf Groß- und Kleinschreibung, Semikolon und Komma."
   ],
   "solution": [
    {
     "t": "ul",
     "items": [
      "Zeile 1: `String`",
      "Zeile 3: `;` am Ende",
      "Zeile 4: `1.19`",
      "Zeile 5: `brutto`",
      "Zeile 6: `System`"
     ]
    }
   ]
  },
  {
   "id": "A6",
   "nr": "6",
   "tier": "standard",
   "title": "Die Anzeige für Rechnung 1002 mit Cent",
   "min": 9,
   "afb": "II",
   "vh": [
    3
   ],
   "pc": true,
   "produkt": true,
   "x": {
    "e": "Herr Brandt testet die Rechnung 1002 an Zweirad Brenner. Sie hat 637,50 Euro netto. Ändern Sie Ihr Programm. Zeigen Sie auch die Umsatzsteuer. Runden Sie das Brutto auf Cent.",
    "s": "Herr Brandt testet mit Rechnung 1002 an Zweirad Brenner über 637,50 Euro netto. Ändern Sie Ihr Programm, ergänzen Sie eine Zeile mit der Umsatzsteuer und runden Sie den Bruttobetrag auf Cent.",
    "f": "Passen Sie das Programm an Rechnung 1002 (Zweirad Brenner, 637,50 € netto) an, geben Sie die Umsatzsteuer aus und runden Sie den Bruttobetrag kaufmännisch auf Cent."
   },
   "items": [
    {
     "id": "c",
     "type": "code",
     "q": "Ihre main-Methode:",
     "starter": "",
     "checks": [
      {
       "re": "1002",
       "ok": "Nummer 1002",
       "bad": "Setzen Sie nummer auf 1002."
      },
      {
       "re": "637\\.5",
       "ok": "Nettobetrag 637.5",
       "bad": "Im Code mit Punkt: 637.5"
      },
      {
       "re": "\\*\\s*0\\.19",
       "ok": "Umsatzsteuer berechnet",
       "bad": "Umsatzsteuer: netto * 0.19",
       "tip": {
        "e": "Rechnen Sie die Umsatzsteuer aus. Sie ist 19 % vom Netto.",
        "s": "Die Umsatzsteuer wird noch nicht berechnet. Sie beträgt 19 % vom Nettobetrag."
       }
      },
      {
       "re": "Math\\.round\\s*\\(",
       "ok": "auf Cent gerundet",
       "bad": "Runden Sie: Math.round(… * 100) / 100.0",
       "tip": {
        "e": "Das Brutto ist noch nicht auf Cent gerundet. Wie das geht, steht in der Information bei Math.round.",
        "s": "Der Bruttobetrag ist noch nicht auf Cent gerundet. Die Information zeigt, wie Sie mit Math.round auf zwei Nachkommastellen runden."
       }
      },
      {
       "re": "print(ln)?\\s*\\([^;]*([Uu]msatzsteuer|[Uu][Ss][Tt]|[Mm][Ww][Ss][Tt])",
       "ok": "Umsatzsteuer wird ausgegeben",
       "bad": "Die Umsatzsteuer wird noch nicht ausgegeben."
      },
      {
       "re": "print(ln)?\\s*\\([^;]*[Bb]rutto",
       "ok": "Bruttobetrag wird ausgegeben",
       "bad": "Der Bruttobetrag wird noch nicht ausgegeben."
      }
     ],
     "out": "Rechnung 1002 an Zweirad Brenner\nNetto: 637.5 Euro\nUmsatzsteuer: 121.125 Euro\nBrutto: 758.63 Euro"
    },
    {
     "id": "b",
     "type": "open",
     "lbl": null,
     "q": "Herr Brandt fragt: „Warum steht bei der Umsatzsteuer 121.125?“ Was antworten Sie?",
     "core": false
    }
   ],
   "hints": [
    "Neue Variable: double ust = netto * 0.19;",
    "Runden: double brutto = Math.round(netto * 1.19 * 100) / 100.0;"
   ],
   "solution": [
    {
     "t": "code",
     "code": "int nummer = 1002;\nString kunde = \"Zweirad Brenner\";\ndouble netto = 637.5;\ndouble ust = netto * 0.19;\ndouble brutto = Math.round(netto * 1.19 * 100) / 100.0;\nSystem.out.println(\"Rechnung \" + nummer + \" an \" + kunde);\nSystem.out.println(\"Netto: \" + netto + \" Euro\");\nSystem.out.println(\"Umsatzsteuer: \" + ust + \" Euro\");\nSystem.out.println(\"Brutto: \" + brutto + \" Euro\");"
    },
    {
     "t": "p",
     "x": "b) Java rechnet genau und rundet nicht von selbst. Die Umsatzsteuer müsste man genauso mit Math.round auf Cent runden (121.13)."
    }
   ]
  },
  {
   "id": "A7",
   "nr": "7",
   "tier": "experte",
   "title": "Genau hinsehen",
   "min": 5,
   "afb": "III",
   "vh": [
    1
   ],
   "x": {
    "e": "Was steht im Terminal?",
    "s": "Bestimmen Sie die Ausgabe.",
    "f": "Bestimmen Sie die Ausgabe und erklären Sie die Auswertungsreihenfolge."
   },
   "blocks": [
    {
     "t": "code",
     "code": "System.out.println(\"Summe: \" + 2 + 3);\nSystem.out.println(\"Summe: \" + (2 + 3));\nSystem.out.println(2 + 3 + \" Euro\");"
    }
   ],
   "items": [
    {
     "id": "a",
     "type": "predict",
     "q": "Ausgabe:",
     "lines": [
      "Summe: 23",
      "Summe: 5",
      "5 Euro"
     ]
    },
    {
     "id": "b",
     "type": "open",
     "lbl": null,
     "q": "Erklären Sie den Unterschied zwischen Zeile 1 und 2.",
     "core": false
    }
   ],
   "hints": [
    "Java arbeitet von links nach rechts. Steht links schon Text, wird angehängt."
   ],
   "solution": [
    {
     "t": "p",
     "x": "Zeile 1: Erst entsteht \"Summe: 2\", dann wird 3 angehängt. Zeile 2: Die Klammer wird zuerst gerechnet. Zeile 3: Links stehen zwei Zahlen, also wird zuerst gerechnet."
    }
   ]
  },
  {
   "id": "A8",
   "nr": "8",
   "tier": "experte",
   "title": "Skonto berechnen",
   "min": 8,
   "afb": "III",
   "vh": [
    3
   ],
   "pc": true,
   "x": {
    "e": "Zahlt ein Kunde in 10 Tagen, darf er 2 % Skonto vom Brutto abziehen. Zeigen Sie Skonto und Zahlbetrag an. Testen Sie mit 1000 Euro netto.",
    "s": "Zahlt ein Kunde innerhalb von 10 Tagen, darf er 2 % Skonto vom Bruttobetrag abziehen. Ergänzen Sie die Anzeige um Skonto und Zahlbetrag. Testen Sie mit 1000 Euro netto.",
    "f": "Erweitern Sie die Ausgabe um 2 % Skonto (vom Bruttobetrag, Zahlung binnen 10 Tagen) und den Zahlbetrag. Testfall: 1000 € netto."
   },
   "items": [
    {
     "id": "c",
     "type": "code",
     "q": "Ihre Ergänzung:",
     "starter": "",
     "checks": [
      {
       "re": "\\*\\s*0\\.02",
       "ok": "2 % Skonto",
       "bad": "Skonto: brutto * 0.02",
       "tip": {
        "e": "Rechnen Sie das Skonto aus. Es ist 2 % vom Brutto.",
        "s": "Das Skonto wird noch nicht berechnet. Es beträgt 2 % vom Bruttobetrag."
       }
      },
      {
       "re": "print(ln)?\\s*\\([^;]*[Ss]konto",
       "ok": "Skonto wird ausgegeben",
       "bad": "Das Skonto wird noch nicht ausgegeben."
      },
      {
       "re": "print(ln)?\\s*\\([^;]*([Zz]ahlbetrag|[Zz]u zahlen)",
       "ok": "Zahlbetrag wird ausgegeben",
       "bad": "Der Zahlbetrag wird noch nicht ausgegeben."
      }
     ],
     "out": "Brutto: 1190.0 Euro\nSkonto: 23.8 Euro\nZahlbetrag: 1166.2 Euro"
    }
   ],
   "hints": [
    "double skonto = brutto * 0.02; double zahlbetrag = brutto - skonto;"
   ],
   "solution": [
    {
     "t": "code",
     "code": "double skonto = brutto * 0.02;\ndouble zahlbetrag = brutto - skonto;\nSystem.out.println(\"Skonto: \" + skonto + \" Euro\");\nSystem.out.println(\"Zahlbetrag: \" + zahlbetrag + \" Euro\");"
    }
   ]
  }
 ],
 "quiz": [
  {
   "type": "mc",
   "q": "Wo startet ein Java-Programm?",
   "opts": [
    "in der main-Methode",
    "in der ersten Zeile der Datei",
    "beim ersten Attribut",
    "im Terminal"
   ],
   "a": [
    0
   ],
   "expl": "Startpunkt ist main."
  },
  {
   "type": "mc",
   "q": "Was gibt `System.out.println(\"Netto: \" + 200.0);` aus?",
   "opts": [
    "Netto: 200.0",
    "Netto: 200",
    "\"Netto: \" + 200.0",
    "200.0"
   ],
   "a": [
    0
   ],
   "expl": "Text und Wert werden aneinandergehängt."
  },
  {
   "type": "mc",
   "q": "Welchen Startwert hat eine lokale Variable in main, der man nichts zuweist?",
   "opts": [
    "keinen – Java meldet einen Fehler, wenn man sie benutzt",
    "0",
    "null",
    "false"
   ],
   "a": [
    0
   ],
   "expl": "Standardwerte gibt es nur bei Attributen."
  },
  {
   "type": "mc",
   "q": "Was bedeutet `=` in `double brutto = netto * 1.19;`?",
   "opts": [
    "Der Wert rechts wird links gespeichert.",
    "Beide Seiten sind gleich.",
    "Java prüft, ob es stimmt.",
    "Es ist ein Vergleich."
   ],
   "a": [
    0
   ],
   "expl": "= ist eine Zuweisung."
  }
 ],
 "reflexion": {
  "q": "Welcher Fehler aus der Fehlersuche passiert Ihnen am ehesten, und woran erkennen Sie ihn an der Fehlermeldung?",
  "a": "Individuell. Zum Beispiel: fehlendes Semikolon – Java meldet „';' expected“ in dieser oder der Zeile davor."
 },
 "fehlerAnim": {
  "t": "anim",
  "kind": "vgl",
  "lang": "java",
  "title": "Falsch und richtig im Ablauf",
  "wrong": {
   "files": [
    [
     "Anzeige.java",
     "public class Anzeige\n{\n    public static void main(String[] args)\n    {\n        double netto = 200.0;\n        double steuer = netto * 0.19;\n        System.out.println(\"Brutto: \" + netto + steuer);\n    }\n}"
    ]
   ],
   "main": "Anzeige"
  },
  "right": {
   "files": [
    [
     "Anzeige.java",
     "public class Anzeige\n{\n    public static void main(String[] args)\n    {\n        double netto = 200.0;\n        double steuer = netto * 0.19;\n        System.out.println(\"Brutto: \" + (netto + steuer));\n    }\n}"
    ]
   ],
   "main": "Anzeige"
  }
 },
 "eigen": true,
 "bild": {
  "id": "IMG-12.1-E03-01",
  "alt": "Ein Laptop mit dunklem Terminalfenster.",
  "prompt": "Flache Vektor-Illustration im freundlichen Lehrbuchstil, Pastellfarben (Gelb #FFF1A8, Hellblau #CFE3FF, Mintgrün #D3F2D9, Rosa #FFD6E2) mit Akzenten in Dunkelblau #2B3A8F, klare dunkle Konturen, leicht verspielt, heller Hintergrund (#FBFAF6). Ort: das helle Büro der wheresoft GmbH, eines kleinen Softwarehauses. Personen jugendlich bis jung erwachsen, divers, freundlich. Motiv: Ein Laptop mit dunklem Terminalfenster. Aus dem Bildschirm kommt wie aus einem Drucker ein Rechnungskopf heraus. Eine Buchhalterin daneben freut sich. Kein Text, keine Buchstaben, keine Ziffern, keine Logos im Bild.",
  "format": "16:9, mindestens 1600 × 900 Pixel"
 }
};
