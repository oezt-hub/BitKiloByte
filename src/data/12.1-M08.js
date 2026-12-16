/* 12.1-M08 (erzeugt mit tools/reihen/r2.js) */
window.CONTENT = window.CONTENT || {};
window.CONTENT["12.1-M08"] = {
 "situation": "Die Position soll selbst rechnen.",
 "ziel": {
  "e": "Am Ende der Stunde rechnet Ihre Position Netto, Brutto und Rabatt selbst aus.",
  "s": "Am Ende der Stunde können Sie Methoden mit Rückgabewert und mit Parametern schreiben, aufrufen und ihr Ergebnis weiterverwenden.",
  "f": "Am Ende der Stunde können Sie Methoden mit Parametern und Rückgabewerten implementieren und den Datenfluss zwischen Aufruf und Methode analysieren."
 },
 "ichkann": [
  "Ich kann eine Methode mit [[Rückgabewert]] schreiben (`return`).",
  "Ich kann [[Parameter]] und [[Argument]] unterscheiden.",
  "Ich kann das Ergebnis einer Methode in einer Variablen speichern oder ausgeben."
 ],
 "begriffe": [
  "Rückgabewert",
  "Parameter",
  "Argument",
  "Methode"
 ],
 "einstieg": [
  {
   "id": "a",
   "type": "predict",
   "lbl": "a",
   "q": "Position p = new Position(\"Etikettenrolle\", 10, 4.5); p.anzeigen(); – Was erscheint?",
   "lines": [
    "10 x Etikettenrolle zu je 4.5 Euro"
   ]
  },
  {
   "id": "b",
   "type": "field",
   "lbl": "b",
   "q": "Wie viel Euro netto kosten 10 Etikettenrollen zu je 4,50 €?",
   "num": 45
  }
 ],
 "einstiegLsg": [
  {
   "t": "ul",
   "items": [
    "a) 10 x Etikettenrolle zu je 4.5 Euro",
    "b) 45 Euro"
   ]
  }
 ],
 "info": [
  {
   "title": "Methoden mit Rückgabewert",
   "blocks": [
    {
     "t": "code",
     "code": "public double berechneNetto()\n{\n    return menge * einzelpreis;\n}"
    },
    {
     "t": "ul",
     "items": [
      {
       "e": "Statt `void` steht der **Datentyp des Ergebnisses**: `double`.",
       "s": "Statt `void` steht der **Rückgabetyp**: Die Methode liefert ein Ergebnis vom Typ `double`.",
       "f": "Der Rückgabetyp `double` ersetzt `void`."
      },
      {
       "e": "`return` gibt das Ergebnis zurück. Danach ist die Methode fertig.",
       "s": "`return` liefert das Ergebnis an die Aufrufstelle und beendet die Methode.",
       "f": "`return` übergibt den Wert an den Aufrufer und beendet die Methode."
      }
     ]
    },
    {
     "t": "code",
     "code": "double n = p1.berechneNetto();\nSystem.out.println(\"Netto: \" + n + \" Euro\");\nSystem.out.println(\"Netto: \" + p1.berechneNetto() + \" Euro\");",
     "title": "Aufruf in main",
     "out": "Netto: 388.5 Euro\nNetto: 388.5 Euro"
    },
    {
     "t": "box",
     "kind": "merke",
     "x": {
      "e": "Eine Methode mit Rückgabewert liefert ein Ergebnis. Man speichert es in einer Variablen oder gibt es direkt aus.",
      "s": "Eine Methode mit Rückgabewert **liefert ein Ergebnis**. Der Aufruf steht dort, wo man den Wert braucht: in einer Zuweisung, einer Rechnung oder einer Ausgabe.",
      "f": "Der Aufruf einer Methode mit Rückgabewert ist ein Ausdruck und kann überall stehen, wo ein Wert dieses Typs erwartet wird."
     }
    }
   ]
  },
  {
   "title": "Eine Methode nutzt eine andere",
   "blocks": [
    {
     "t": "code",
     "code": "public double berechneBrutto()\n{\n    return Math.round(berechneNetto() * 1.19 * 100) / 100.0;\n}"
    },
    {
     "t": "p",
     "x": {
      "e": "`berechneBrutto()` benutzt `berechneNetto()`. So steht die Netto-Rechnung nur an einer Stelle.",
      "s": "`berechneBrutto()` ruft `berechneNetto()` auf und rundet auf Cent (wie in Reihe 1). Die Netto-Rechnung steht nur an einer Stelle – ändert sie sich, stimmt auch das Brutto.",
      "f": "Die Wiederverwendung von `berechneNetto()` vermeidet Redundanz; das Ergebnis wird kaufmännisch auf Cent gerundet."
     }
    }
   ]
  },
  {
   "title": "Parameter: Werte an eine Methode übergeben",
   "blocks": [
    {
     "t": "code",
     "code": "public double berechneRabatt(double prozent)\n{\n    double rabatt = berechneNetto() * prozent / 100;\n    return Math.round(rabatt * 100) / 100.0;\n}"
    },
    {
     "t": "ul",
     "items": [
      {
       "e": "`prozent` ist ein **Parameter**: ein Platzhalter für einen Wert von außen.",
       "s": "`double prozent` ist ein **Parameter**: eine Variable, die beim Aufruf einen Wert bekommt.",
       "f": "Der **formale Parameter** `prozent` ist eine lokale Variable der Methode."
      },
      {
       "e": "Beim Aufruf schreibt man den Wert in die Klammer: `p1.berechneRabatt(3)`. Die 3 ist das **Argument**.",
       "s": "Beim Aufruf steht der Wert in der Klammer: `p1.berechneRabatt(3)`. Die 3 ist das **Argument**.",
       "f": "Beim Aufruf wird das **Argument** (aktueller Parameter) an den Parameter übergeben."
      }
     ]
    },
    {
     "t": "table",
     "head": [
      "**Aufruf**",
      "**prozent**",
      "**Ergebnis** (Netto 388,50 €)"
     ],
     "rows": [
      [
       "`p1.berechneRabatt(2)`",
       "2.0",
       "7.77"
      ],
      [
       "`p1.berechneRabatt(3)`",
       "3.0",
       "11.66"
      ]
     ]
    },
    {
     "t": "box",
     "kind": "achtung",
     "x": {
      "e": "Anzahl, Reihenfolge und Datentyp der Argumente müssen zu den Parametern passen.",
      "s": "Anzahl, Reihenfolge und Datentypen der Argumente müssen zu den Parametern passen. `p1.berechneRabatt()` ohne Argument ist ein Fehler.",
      "f": "Argumentliste und Parameterliste müssen in Anzahl, Reihenfolge und Typ kompatibel sein."
     }
    }
   ]
  },
  {
   "title": "Zwei Arten von Methoden und das Klassendiagramm",
   "blocks": [
    {
     "t": "table",
     "head": [
      "",
      "**void-Methode**",
      "**Methode mit Rückgabewert**"
     ],
     "rows": [
      [
       "Beispiel",
       "`anzeigen()`",
       "`berechneNetto()`"
      ],
      [
       "tut …",
       "etwas (zum Beispiel ausgeben)",
       "rechnet und liefert ein Ergebnis"
      ],
      [
       "return",
       "kein return nötig",
       "`return wert;` ist Pflicht"
      ],
      [
       "Aufruf",
       "`p1.anzeigen();`",
       "`double n = p1.berechneNetto();`"
      ]
     ]
    },
    {
     "t": "uml",
     "name": "Position",
     "attrs": [
      "- artikel : String",
      "- menge : int",
      "- einzelpreis : double"
     ],
     "meths": [
      "+ Position(artikel : String, menge : int, einzelpreis : double)",
      "+ anzeigen() : void",
      "+ berechneNetto() : double",
      "+ berechneBrutto() : double",
      "+ berechneRabatt(prozent : double) : double"
     ],
     "cap": "Klasse Position mit rechnenden Methoden"
    }
   ]
  }
 ],
 "aufgaben": [
  {
   "id": "A1",
   "nr": "1",
   "tier": "basis",
   "title": "Parameter oder Argument?",
   "min": 4,
   "afb": "I",
   "vh": [
    1
   ],
   "x": {
    "e": "Kopf: `public double berechneRabatt(double prozent)`. Aufruf: `p1.berechneRabatt(5)`.",
    "s": "Methodenkopf: `public double berechneRabatt(double prozent)`, Aufruf: `p1.berechneRabatt(5)`.",
    "f": "Gegeben sind Methodenkopf `public double berechneRabatt(double prozent)` und Aufruf `p1.berechneRabatt(5)`."
   },
   "items": [
    {
     "id": "a",
     "type": "mc",
     "lbl": "a",
     "q": "`prozent` ist …",
     "opts": [
      "der Parameter",
      "das Argument",
      "der Rückgabewert"
     ],
     "a": [
      0
     ]
    },
    {
     "id": "b",
     "type": "mc",
     "lbl": "b",
     "q": "`5` ist …",
     "opts": [
      "der Parameter",
      "das Argument",
      "der Rückgabewert"
     ],
     "a": [
      1
     ]
    },
    {
     "id": "c",
     "type": "mc",
     "lbl": "c",
     "q": "Der Rückgabetyp ist …",
     "opts": [
      "double",
      "void",
      "prozent"
     ],
     "a": [
      0
     ]
    }
   ],
   "hints": [
    "Parameter stehen im Methodenkopf, Argumente im Aufruf."
   ],
   "solution": [
    {
     "t": "p",
     "x": "a) Parameter b) Argument c) double"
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
    "s": "Was gibt das Programm aus?",
    "f": "Bestimmen Sie die Ausgabe."
   },
   "blocks": [
    {
     "t": "code",
     "code": "Position p = new Position(\"Etikettenrolle\", 10, 4.5);\nSystem.out.println(p.berechneNetto());\nSystem.out.println(p.berechneBrutto());\nSystem.out.println(p.berechneRabatt(2));",
     "title": "in main"
    }
   ],
   "items": [
    {
     "id": "a",
     "type": "predict",
     "q": "Ausgabe:",
     "lines": [
      "45.0",
      "53.55",
      "0.9"
     ]
    }
   ],
   "hints": [
    "10 · 4,5 = 45. Brutto: 45 · 1,19 = 53,55.",
    "2 % von 45 sind 0,90 – Java schreibt 0.9."
   ],
   "solution": [
    {
     "t": "out",
     "x": "45.0\n53.55\n0.9"
    }
   ]
  },
  {
   "id": "A3",
   "nr": "3",
   "tier": "basis",
   "title": "Lückencode: die Position rechnet",
   "min": 5,
   "afb": "I",
   "vh": [
    3
   ],
   "produkt": true,
   "x": {
    "e": "Füllen Sie die Lücken.",
    "s": "Ergänzen Sie die Lücken.",
    "f": "Vervollständigen Sie die Methoden."
   },
   "items": [
    {
     "id": "a",
     "type": "gaps",
     "code": "public ⟦⟧ berechneNetto()\n{\n    ⟦⟧ menge * einzelpreis;\n}\n\npublic double berechneBrutto()\n{\n    return Math.round(⟦⟧ * 1.19 * 100) / 100.0;\n}",
     "gaps": [
      [
       "double"
      ],
      [
       "return"
      ],
      [
       "berechneNetto()"
      ]
     ]
    }
   ],
   "hints": [
    "Das Ergebnis ist eine Kommazahl.",
    "Brutto nutzt die Netto-Methode."
   ],
   "solution": [
    {
     "t": "code",
     "code": "public double berechneNetto()\n{\n    return menge * einzelpreis;\n}\n\npublic double berechneBrutto()\n{\n    return Math.round(berechneNetto() * 1.19 * 100) / 100.0;\n}"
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
    "e": "Eine Position hat 400 Euro netto. Füllen Sie die Tabelle für die drei Aufrufe aus.",
    "s": "Eine Position hat 400 Euro netto (4 · 100 €). Füllen Sie die Tabelle für die drei Aufrufe von `berechneRabatt` aus.",
    "f": "Ermitteln Sie für die drei Aufrufe Parameterwert, Zwischenergebnis und Rückgabewert (Netto: 400 €)."
   },
   "items": [
    {
     "id": "a",
     "type": "trace",
     "head": [
      "Aufruf",
      "prozent",
      "rabatt",
      "Rückgabewert"
     ],
     "rows": [
      [
       "berechneRabatt(2)",
       "2.0",
       "8.0",
       "8.0"
      ],
      [
       "berechneRabatt(3)",
       "3.0",
       "12.0",
       "12.0"
      ],
      [
       "berechneRabatt(5)",
       "5.0",
       "20.0",
       "20.0"
      ]
     ]
    }
   ],
   "hints": [
    "rabatt = 400 · prozent / 100.",
    "Aus der ganzen Zahl 2 wird im Parameter die Kommazahl 2.0."
   ],
   "solution": [
    {
     "t": "p",
     "x": "8.0 · 12.0 · 20.0 – das Argument wird in den Parameter prozent kopiert."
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
    "e": "Klicken Sie die falschen Zeilen an.",
    "s": "Klicken Sie die Zeilen mit Fehlern an.",
    "f": "Identifizieren Sie die vier Fehler."
   },
   "items": [
    {
     "id": "a",
     "type": "bugs",
     "lines": [
      "public void berechneNetto()",
      "{",
      "    return menge * einzelpreis;",
      "}",
      "public double berechneRabatt(prozent)",
      "{",
      "    double rabatt = berechneNetto() * prozent / 100;",
      "}",
      "// in main:",
      "double r = p1.berechneRabatt();"
     ],
     "errors": {
      "1": "void, obwohl ein Wert zurückgegeben wird: double",
      "5": "Datentyp des Parameters fehlt: double prozent",
      "8": "return fehlt vor der schließenden Klammer",
      "10": "Argument fehlt: p1.berechneRabatt(3)"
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
    "Passt der Rückgabetyp zum return?",
    "Jeder Parameter braucht einen Datentyp. Jede Methode mit Rückgabetyp braucht ein return."
   ],
   "solution": [
    {
     "t": "ul",
     "items": [
      "Zeile 1: `public double berechneNetto()`",
      "Zeile 5: `double prozent`",
      "Zeile 8: davor `return Math.round(rabatt * 100) / 100.0;`",
      "Zeile 10: `p1.berechneRabatt(3)`"
     ]
    }
   ]
  },
  {
   "id": "A6",
   "nr": "6",
   "tier": "standard",
   "title": "Die Position rechnet selbst",
   "min": 12,
   "afb": "II",
   "vh": [
    3
   ],
   "pc": true,
   "produkt": true,
   "x": {
    "e": "Schreiben Sie `berechneNetto()`, `berechneBrutto()` und `berechneRabatt(double prozent)` in Ihre Klasse Position. Erweitern Sie PositionTest: Für die Barcode-Scanner (3 zu je 129,50 €) zeigt es Netto, Brutto und 3 % Rabatt.",
    "s": "Ergänzen Sie in `Position` die Methoden `berechneNetto()`, `berechneBrutto()` und `berechneRabatt(double prozent)`. Erweitern Sie `PositionTest`: Für die Barcode-Scanner (3 zu je 129,50 €) gibt es Netto, Brutto und 3 % Rabatt aus.",
    "f": "Implementieren Sie die drei Berechnungsmethoden und erweitern Sie die Testklasse um die Ausgabe für den Testfall 3 × 129,50 € mit 3 % Rabatt."
   },
   "items": [
    {
     "id": "c",
     "type": "code",
     "q": "Ihre Methoden und Ihr Testprogramm:",
     "starter": "",
     "checks": [
      {
       "re": "public\\s+double\\s+berechneNetto\\s*\\(\\s*\\)",
       "ok": "berechneNetto()",
       "bad": "public double berechneNetto()"
      },
      {
       "re": "public\\s+double\\s+berechneBrutto\\s*\\(\\s*\\)",
       "ok": "berechneBrutto()",
       "bad": "public double berechneBrutto()"
      },
      {
       "re": "public\\s+double\\s+berechneRabatt\\s*\\(\\s*double\\s+\\w+\\s*\\)",
       "ok": "berechneRabatt(double …)",
       "bad": "public double berechneRabatt(double prozent)"
      },
      {
       "re": "return",
       "ok": "return vorhanden",
       "bad": "Methoden mit Rückgabetyp brauchen return."
      },
      {
       "re": "berechneRabatt\\s*\\(\\s*3",
       "ok": "Aufruf mit Argument 3",
       "bad": "Aufruf: p1.berechneRabatt(3)"
      }
     ],
     "out": "3 x Barcode-Scanner zu je 129.5 Euro\nNetto: 388.5 Euro\nBrutto: 462.32 Euro\nRabatt 3 %: 11.66 Euro"
    }
   ],
   "hints": [
    "Übernehmen Sie die Methoden aus der Information.",
    "Ausgabe: System.out.println(\"Netto: \" + p1.berechneNetto() + \" Euro\");"
   ],
   "solution": [
    {
     "t": "code",
     "code": "public class Position\n{\n    private String artikel;\n    private int menge;\n    private double einzelpreis;\n\n    public Position(String artikel, int menge, double einzelpreis)\n    {\n        this.artikel = artikel;\n        this.menge = menge;\n        this.einzelpreis = einzelpreis;\n    }\n\n    public void anzeigen()\n    {\n        System.out.println(menge + \" x \" + artikel + \" zu je \" + einzelpreis + \" Euro\");\n    }\n\n    public double berechneNetto()\n    {\n        return menge * einzelpreis;\n    }\n\n    public double berechneBrutto()\n    {\n        return Math.round(berechneNetto() * 1.19 * 100) / 100.0;\n    }\n\n    public double berechneRabatt(double prozent)\n    {\n        double rabatt = berechneNetto() * prozent / 100;\n        return Math.round(rabatt * 100) / 100.0;\n    }\n}",
     "title": "Position.java"
    },
    {
     "t": "code",
     "code": "Position p1 = new Position(\"Barcode-Scanner\", 3, 129.5);\np1.anzeigen();\nSystem.out.println(\"Netto: \" + p1.berechneNetto() + \" Euro\");\nSystem.out.println(\"Brutto: \" + p1.berechneBrutto() + \" Euro\");\nSystem.out.println(\"Rabatt 3 %: \" + p1.berechneRabatt(3) + \" Euro\");",
     "title": "in main von PositionTest"
    }
   ]
  },
  {
   "id": "A7",
   "nr": "7",
   "tier": "experte",
   "title": "Ist das eine Großposition?",
   "min": 6,
   "afb": "III",
   "vh": [
    3
   ],
   "pc": true,
   "x": {
    "e": "Ab 1000 Euro netto ist eine Position groß. Schreiben Sie `istGrossposition()`. Sie gibt true oder false zurück.",
    "s": "Ab 1000 Euro netto spricht Herr Brandt von einer Großposition. Schreiben Sie die Methode `istGrossposition()`, die true oder false zurückgibt.",
    "f": "Implementieren Sie `istGrossposition()` mit Rückgabetyp boolean (Schwelle: 1000 € netto)."
   },
   "items": [
    {
     "id": "c",
     "type": "code",
     "q": "Ihre Methode:",
     "starter": "",
     "checks": [
      {
       "re": "public\\s+boolean\\s+istGrossposition\\s*\\(\\s*\\)",
       "ok": "Methodenkopf mit boolean",
       "bad": "public boolean istGrossposition()"
      },
      {
       "re": "return\\s+[^;]*>=\\s*1000",
       "ok": "Vergleich mit 1000",
       "bad": "return berechneNetto() >= 1000;"
      }
     ]
    },
    {
     "id": "b",
     "type": "field",
     "lbl": "b",
     "q": "Was liefert sie für 8 Barcode-Scanner zu je 129,50 €?",
     "accept": [
      "true"
     ]
    }
   ],
   "hints": [
    "Ein Vergleich wie `a >= b` ist selbst schon true oder false.",
    "8 · 129,50 = 1036 Euro."
   ],
   "solution": [
    {
     "t": "code",
     "code": "public boolean istGrossposition()\n{\n    return berechneNetto() >= 1000;\n}"
    },
    {
     "t": "p",
     "x": "b) true (1036.0 ≥ 1000)"
    }
   ]
  },
  {
   "id": "A8",
   "nr": "8",
   "tier": "experte",
   "title": "Zahlbetrag mit Skonto",
   "min": 8,
   "afb": "III",
   "vh": [
    3
   ],
   "pc": true,
   "x": {
    "e": "Schreiben Sie `berechneZahlbetrag(double skontoProzent)`. Sie zieht den Skonto vom Brutto ab und rundet auf Cent.",
    "s": "Schreiben Sie die Methode `berechneZahlbetrag(double skontoProzent)`: Sie zieht den Skonto vom Bruttobetrag ab und rundet auf Cent. Testen Sie mit den Barcode-Scannern und 2 % Skonto.",
    "f": "Implementieren Sie `berechneZahlbetrag(double skontoProzent)` unter Wiederverwendung von `berechneBrutto()`; Testfall 3 × 129,50 €, 2 % Skonto."
   },
   "items": [
    {
     "id": "c",
     "type": "code",
     "q": "Ihre Methode:",
     "starter": "",
     "checks": [
      {
       "re": "public\\s+double\\s+berechneZahlbetrag\\s*\\(\\s*double\\s+\\w+\\s*\\)",
       "ok": "Methodenkopf richtig",
       "bad": "public double berechneZahlbetrag(double skontoProzent)"
      },
      {
       "re": "berechneBrutto\\s*\\(\\s*\\)",
       "ok": "nutzt berechneBrutto()",
       "bad": "Nutzen Sie berechneBrutto()."
      }
     ],
     "out": "453.07"
    }
   ],
   "hints": [
    "zahlbetrag = brutto · (100 − skontoProzent) / 100, dann runden."
   ],
   "solution": [
    {
     "t": "code",
     "code": "public double berechneZahlbetrag(double skontoProzent)\n{\n    double zahlbetrag = berechneBrutto() * (100 - skontoProzent) / 100;\n    return Math.round(zahlbetrag * 100) / 100.0;\n}"
    },
    {
     "t": "p",
     "x": "462.32 · 0,98 = 453,07"
    }
   ]
  }
 ],
 "quiz": [
  {
   "type": "mc",
   "q": "Was macht `return` in einer Methode?",
   "opts": [
    "Es liefert das Ergebnis zurück und beendet die Methode.",
    "Es startet die Methode neu.",
    "Es gibt etwas im Terminal aus.",
    "Es löscht das Objekt."
   ],
   "a": [
    0
   ],
   "expl": "return liefert den Wert an die Aufrufstelle."
  },
  {
   "type": "mc",
   "q": "`p1.berechneRabatt(3)` – was ist die 3?",
   "opts": [
    "das Argument",
    "der Parameter",
    "der Rückgabetyp",
    "der Methodenname"
   ],
   "a": [
    0
   ],
   "expl": "Im Aufruf steht das Argument."
  },
  {
   "type": "mc",
   "q": "Welcher Kopf passt zu einer Methode, die einen Prozentsatz bekommt und einen Betrag liefert?",
   "opts": [
    "public double berechneRabatt(double prozent)",
    "public void berechneRabatt()",
    "public double berechneRabatt()",
    "public void berechneRabatt(double prozent)"
   ],
   "a": [
    0
   ],
   "expl": "Parameter in der Klammer, Rückgabetyp vor dem Namen."
  },
  {
   "type": "mc",
   "q": "Warum ruft berechneBrutto() die Methode berechneNetto() auf?",
   "opts": [
    "Damit die Netto-Rechnung nur an einer Stelle steht.",
    "Weil Java es verlangt.",
    "Damit das Programm schneller ist.",
    "Weil Brutto kein double ist."
   ],
   "a": [
    0
   ],
   "expl": "Wiederverwendung statt doppeltem Code."
  }
 ],
 "reflexion": {
  "q": "Erklären Sie Herrn Brandt ohne Fachwörter, was der Unterschied zwischen anzeigen() und berechneNetto() ist.",
  "a": "`anzeigen()` schreibt etwas auf den Bildschirm. `berechneNetto()` rechnet etwas aus und gibt die Zahl zurück, damit das Programm damit weiterarbeiten kann."
 },
 "eigen": true,
 "bild": {
  "id": "IMG-12.1-M08-01",
  "alt": "Ein freundlicher Rechen-Automat: Oben werden ein Preisschild und ein Artikel eingeworfen, unten kommt ein fertiger Beleg heraus.",
  "cap": "Eine Methode als Automat: Werte hinein, Ergebnis heraus.",
  "prompt": "Flache Vektor-Illustration im freundlichen Lehrbuchstil, Pastellfarben (Gelb #FFF1A8, Hellblau #CFE3FF, Mintgrün #D3F2D9), klare dunkle Konturen, leicht verspielt, heller Hintergrund (#FBFAF6). Motiv: In einem kleinen, hellen Büro eines Softwarehauses steht ein freundlicher, kastenförmiger Rechen-Automat mit zwei Einwurfschlitzen oben. Eine junge Buchhalterin wirft in den linken Schlitz eine Karte mit einem Paket-Symbol und in den rechten Schlitz eine Karte mit einem Preisschild-Symbol. Aus der Ausgabeschale unten kommt ein Kassenbon heraus. Pfeile deuten an: hinein und heraus. Die Person ist divers dargestellt. WICHTIG: keinerlei Text, Buchstaben, Zahlen oder Logos im Bild. Querformat 16:9."
 }
};
