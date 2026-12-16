/* 12.1-M10 (erzeugt mit tools/reihen/r3.js) */
window.CONTENT = window.CONTENT || {};
window.CONTENT["12.1-M10"] = {
 "situation": "Ab 1000 Euro gibt es Rabatt – aber nur dann.",
 "ziel": {
  "e": "Am Ende der Stunde gibt Ihr Angebot ab 1000 Euro automatisch 3 % Rabatt.",
  "s": "Am Ende der Stunde können Sie mit if und else eine Rabattregel programmieren, als Struktogramm darstellen und mit Grenzwerten testen.",
  "f": "Am Ende der Stunde können Sie Verzweigungen mit if und else implementieren, im Struktogramm modellieren und mit Grenzwertanalyse testen."
 },
 "ichkann": [
  "Ich kann eine [[Verzweigung]] mit if und else schreiben.",
  "Ich kann Vergleichsoperatoren richtig benutzen (zum Beispiel >= und ==).",
  "Ich kann eine Verzweigung als [[Struktogramm]] darstellen und mit Grenzwerten testen."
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
    "e": "Was liefert eine Methode mit dem Kopf `public double berechneNetto()`?",
    "s": "Was liefert eine Methode mit dem Kopf `public double berechneNetto()`?",
    "f": "Welchen Rückgabetyp hat `public double berechneNetto()`?"
   },
   "opts": [
    "eine Kommazahl",
    "nichts",
    "einen Text"
   ],
   "a": [
    0
   ]
  },
  {
   "id": "b",
   "type": "open",
   "lbl": "b",
   "q": "Die Vertriebsrichtlinie sagt „ab 1000 Euro 3 % Rabatt“. Bekommt ein Angebot über genau 1000 Euro Rabatt? Begründen Sie."
  }
 ],
 "einstiegLsg": [
  {
   "t": "ul",
   "items": [
    "a) eine Kommazahl (double)",
    "b) Ja: „ab 1000“ heißt 1000 und mehr, also netto >= 1000."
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
      "e": "Ein Programm muss manchmal entscheiden. Wenn das Angebot mindestens 1000 Euro hat, gibt es 3 % Rabatt. Sonst nicht. Das schreibt man mit **if** und **else**.",
      "s": "Manchmal muss ein Programm entscheiden: **Wenn** das Angebot mindestens 1000 Euro beträgt, gibt es 3 % Rabatt, **sonst** keinen. In Java schreibt man das mit `if` und `else`.",
      "f": "Eine Verzweigung führt abhängig von einer Bedingung genau einen von zwei Anweisungsblöcken aus."
     }
    },
    {
     "t": "code",
     "code": "if (netto >= 1000)\n{\n    prozent = 3;\n}\nelse\n{\n    prozent = 0;\n}"
    },
    {
     "t": "ul",
     "items": [
      {
       "e": "In der Klammer nach `if` steht eine **Bedingung**. Sie ist wahr oder falsch.",
       "s": "In der runden Klammer steht die **Bedingung**. Sie ist entweder `true` oder `false`.",
       "f": "Die Bedingung ist ein boolescher Ausdruck."
      },
      {
       "e": "Ist sie wahr, läuft der erste Block. Sonst läuft der Block nach `else`.",
       "s": "Ist sie wahr, wird der erste Block ausgeführt, sonst der Block nach `else`.",
       "f": "Bei true wird der if-Block, sonst der else-Block ausgeführt."
      },
      {
       "e": "Nach `if (…)` steht **kein** Semikolon.",
       "s": "Nach `if (…)` steht **kein** Semikolon.",
       "f": "Nach dem Bedingungsausdruck folgt kein Semikolon."
      }
     ]
    },
    {
     "t": "nsd",
     "body": [
      {
       "if": "netto >= 1000",
       "then": [
        "prozent = 3"
       ],
       "else": [
        "prozent = 0"
       ]
      },
      "gib prozent zurück"
     ],
     "title": "berechneRabattProzent()"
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
       "`==`",
       "gleich",
       "`menge == 0`"
      ],
      [
       "`!=`",
       "ungleich",
       "`wahl != 0`"
      ],
      [
       "`<` / `<=`",
       "kleiner / kleiner gleich",
       "`netto < 500`"
      ],
      [
       "`>` / `>=`",
       "größer / größer gleich",
       "`netto >= 1000`"
      ]
     ]
    },
    {
     "t": "box",
     "kind": "achtung",
     "x": {
      "e": "`=` speichert einen Wert. `==` vergleicht. In der Bedingung steht immer `==`.",
      "s": "`=` ist eine Zuweisung, `==` ein Vergleich. In einer Bedingung brauchen Sie `==`.",
      "f": "Zuweisung (`=`) und Vergleich (`==`) nicht verwechseln."
     }
    }
   ]
  },
  {
   "title": "Die Rabattregel in der Klasse Angebot",
   "blocks": [
    {
     "t": "code",
     "code": "public class Angebot\n{\n    private String kunde;\n    private double netto;\n\n    public Angebot(String kunde, double netto)\n    {\n        this.kunde = kunde;\n        this.netto = netto;\n    }\n\n    public double berechneRabattProzent()\n    {\n        if (netto >= 1000)\n        {\n            return 3;\n        }\n        else\n        {\n            return 0;\n        }\n    }\n\n    public double berechneRabatt()\n    {\n        double rabatt = netto * berechneRabattProzent() / 100;\n        return Math.round(rabatt * 100) / 100.0;\n    }\n\n    public double berechneEndbetrag()\n    {\n        return Math.round((netto - berechneRabatt()) * 100) / 100.0;\n    }\n}",
     "title": "Angebot.java"
    },
    {
     "t": "p",
     "x": {
      "e": "Die Methode `berechneRabattProzent()` entscheidet. `berechneRabatt()` und `berechneEndbetrag()` benutzen sie.",
      "s": "`berechneRabattProzent()` trifft die Entscheidung. `berechneRabatt()` und `berechneEndbetrag()` nutzen sie – die Regel steht also nur an einer Stelle.",
      "f": "Die Entscheidungslogik ist in `berechneRabattProzent()` gekapselt und wird wiederverwendet."
     }
    },
    {
     "t": "uml",
     "name": "Angebot",
     "attrs": [
      "- kunde : String",
      "- netto : double"
     ],
     "meths": [
      "+ Angebot(kunde : String, netto : double)",
      "+ berechneRabattProzent() : double",
      "+ berechneRabatt() : double",
      "+ berechneEndbetrag() : double"
     ],
     "cap": "Klasse Angebot nach dieser Stunde"
    }
   ]
  },
  {
   "title": "Grenzwerte testen",
   "blocks": [
    {
     "t": "p",
     "x": {
      "e": "Fehler passieren oft genau an der Grenze. Testen Sie deshalb direkt an der Grenze und knapp daneben.",
      "s": "Die meisten Fehler entstehen genau an der Grenze („ab“ oder „über“?). Darum testet man **direkt an der Grenze und knapp daneben**.",
      "f": "Grenzwertanalyse: Testfälle unmittelbar an, unter und über der Grenze decken typische Fehler (`>` statt `>=`) auf."
     }
    },
    {
     "t": "table",
     "head": [
      "**Testfall**",
      "**netto**",
      "**erwartet: Rabatt**",
      "**erwartet: Endbetrag**"
     ],
     "rows": [
      [
       "knapp darunter",
       "999.99",
       "0.0",
       "999.99"
      ],
      [
       "genau an der Grenze",
       "1000.0",
       "30.0",
       "970.0"
      ],
      [
       "knapp darüber",
       "1000.01",
       "30.0",
       "970.01"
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
    "e": "Das Angebot hat netto = 1000. Ist die Bedingung wahr oder falsch?",
    "s": "Für ein Angebot gilt `netto = 1000`. Ist die Bedingung wahr (true) oder falsch (false)?",
    "f": "Werten Sie die Bedingungen für `netto = 1000` aus."
   },
   "items": [
    {
     "id": "a",
     "type": "mc",
     "lbl": "a",
     "q": "`netto >= 1000`",
     "opts": [
      "true",
      "false"
     ],
     "a": [
      0
     ]
    },
    {
     "id": "b",
     "type": "mc",
     "lbl": "b",
     "q": "`netto > 1000`",
     "opts": [
      "true",
      "false"
     ],
     "a": [
      1
     ]
    },
    {
     "id": "c",
     "type": "mc",
     "lbl": "c",
     "q": "`netto == 1000`",
     "opts": [
      "true",
      "false"
     ],
     "a": [
      0
     ]
    },
    {
     "id": "d",
     "type": "mc",
     "lbl": "d",
     "q": "`netto != 1000`",
     "opts": [
      "true",
      "false"
     ],
     "a": [
      1
     ]
    }
   ],
   "hints": [
    ">= heißt: größer oder gleich."
   ],
   "solution": [
    {
     "t": "p",
     "x": "a) true b) false c) true d) false"
    }
   ]
  },
  {
   "id": "A2",
   "nr": "2",
   "tier": "basis",
   "title": "Das Struktogramm lesen",
   "min": 5,
   "afb": "I",
   "vh": [
    1
   ],
   "x": {
    "e": "Schauen Sie auf das Struktogramm der Rabattregel. Welcher Rabatt kommt heraus?",
    "s": "Lesen Sie das Struktogramm der Rabattregel. Welcher Prozentsatz ergibt sich?",
    "f": "Bestimmen Sie mithilfe des Struktogramms den Prozentsatz."
   },
   "blocks": [
    {
     "t": "nsd",
     "body": [
      {
       "if": "netto >= 1000",
       "then": [
        "prozent = 3"
       ],
       "else": [
        "prozent = 0"
       ]
      },
      "gib prozent zurück"
     ],
     "title": "berechneRabattProzent()"
    }
   ],
   "items": [
    {
     "id": "a",
     "type": "field",
     "lbl": "a",
     "q": "netto = 2400",
     "num": 3
    },
    {
     "id": "b",
     "type": "field",
     "lbl": "b",
     "q": "netto = 850",
     "num": 0
    },
    {
     "id": "c",
     "type": "field",
     "lbl": "c",
     "q": "netto = 1000",
     "num": 3
    }
   ],
   "hints": [
    "Prüfen Sie die Bedingung oben im Dreieck: ja links, nein rechts."
   ],
   "solution": [
    {
     "t": "p",
     "x": "a) 3 b) 0 c) 3"
    }
   ]
  },
  {
   "id": "A3",
   "nr": "3",
   "tier": "basis",
   "title": "Die Klasse Angebot in BlueJ",
   "min": 10,
   "afb": "I",
   "vh": [
    3
   ],
   "pc": true,
   "produkt": true,
   "x": {
    "e": "Legen Sie das Projekt `wheresoft-angebote` an. Schreiben Sie die Klasse `Angebot` aus der Information. Testen Sie per Rechtsklick mit 2400 und 850 Euro.",
    "s": "Legen Sie das Projekt `wheresoft-angebote` an und schreiben Sie die Klasse `Angebot` aus der Information. Testen Sie per Rechtsklick mit 2400 und mit 850 Euro.",
    "f": "Implementieren Sie die Klasse `Angebot` im Projekt `wheresoft-angebote` und testen Sie interaktiv."
   },
   "items": [
    {
     "id": "c",
     "type": "code",
     "q": "Ihre Klasse Angebot:",
     "starter": "",
     "checks": [
      {
       "re": "public\\s+double\\s+berechneRabattProzent\\s*\\(\\s*\\)",
       "ok": "Methode berechneRabattProzent()",
       "bad": "public double berechneRabattProzent()"
      },
      {
       "re": "if\\s*\\(\\s*netto\\s*>=\\s*1000\\s*\\)",
       "ok": "Bedingung netto >= 1000",
       "bad": "if (netto >= 1000)"
      },
      {
       "re": "else",
       "ok": "else-Zweig",
       "bad": "Ergänzen Sie else."
      },
      {
       "re": "public\\s+double\\s+berechneEndbetrag\\s*\\(\\s*\\)",
       "ok": "berechneEndbetrag()",
       "bad": "public double berechneEndbetrag()"
      }
     ]
    },
    {
     "id": "b",
     "type": "field",
     "lbl": "b",
     "q": "Endbetrag für 2400 Euro?",
     "num": 2328
    }
   ],
   "hints": [
    "Konstruktor und Attribute kennen Sie aus Reihe 1 und 2.",
    "2400 · 3 % = 72 Euro Rabatt."
   ],
   "solution": [
    {
     "t": "code",
     "code": "public class Angebot\n{\n    private String kunde;\n    private double netto;\n\n    public Angebot(String kunde, double netto)\n    {\n        this.kunde = kunde;\n        this.netto = netto;\n    }\n\n    public double berechneRabattProzent()\n    {\n        if (netto >= 1000)\n        {\n            return 3;\n        }\n        else\n        {\n            return 0;\n        }\n    }\n\n    public double berechneRabatt()\n    {\n        double rabatt = netto * berechneRabattProzent() / 100;\n        return Math.round(rabatt * 100) / 100.0;\n    }\n\n    public double berechneEndbetrag()\n    {\n        return Math.round((netto - berechneRabatt()) * 100) / 100.0;\n    }\n}",
     "title": "Angebot.java"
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
    4
   ],
   "x": {
    "e": "Tragen Sie die erwarteten Werte ein.",
    "s": "Ergänzen Sie die erwarteten Ergebnisse der Testfälle.",
    "f": "Vervollständigen Sie die Testfalltabelle."
   },
   "items": [
    {
     "id": "a",
     "type": "trace",
     "head": [
      "netto",
      "berechneRabattProzent()",
      "berechneRabatt()",
      "berechneEndbetrag()"
     ],
     "rows": [
      [
       "999.99",
       "0.0",
       "0.0",
       "999.99"
      ],
      [
       "1000.0",
       "3.0",
       "30.0",
       "970.0"
      ],
      [
       "1200.0",
       "3.0",
       "36.0",
       "1164.0"
      ]
     ]
    }
   ],
   "hints": [
    "Rabatt = netto · Prozent / 100, auf Cent gerundet.",
    "Java schreibt 3.0 und 30.0 mit Punkt und Nachkommastelle."
   ],
   "solution": [
    {
     "t": "p",
     "x": "999.99 → 0.0 / 0.0 / 999.99 · 1000.0 → 3.0 / 30.0 / 970.0 · 1200.0 → 3.0 / 36.0 / 1164.0"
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
      "public double berechneRabattProzent()",
      "{",
      "    if (netto => 1000);",
      "    {",
      "        return 3;",
      "    }",
      "    else (netto < 1000)",
      "    {",
      "        return 0",
      "    }",
      "}"
     ],
     "errors": {
      "3": "Operator heißt >= und nach if (…) kein Semikolon",
      "7": "else hat keine Bedingung",
      "9": "Semikolon fehlt"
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
    "Achten Sie auf die Reihenfolge der Zeichen im Operator.",
    "else braucht keine Bedingung."
   ],
   "solution": [
    {
     "t": "ul",
     "items": [
      "Zeile 3: `if (netto >= 1000)` ohne Semikolon",
      "Zeile 7: nur `else`",
      "Zeile 9: `return 0;`"
     ]
    }
   ]
  },
  {
   "id": "A6",
   "nr": "6",
   "tier": "standard",
   "title": "Das Testprogramm für Herrn Wolff",
   "min": 10,
   "afb": "II",
   "vh": [
    3,
    4
   ],
   "pc": true,
   "produkt": true,
   "x": {
    "e": "Schreiben Sie die Klasse `AngebotTest`. Sie macht drei Angebote: 999,99 Euro, 1000 Euro und 1000,01 Euro. Für jedes zeigt sie Rabatt und Endbetrag.",
    "s": "Schreiben Sie die Klasse `AngebotTest` mit main: Sie erzeugt Angebote über 999,99 €, 1000 € und 1000,01 € und gibt jeweils Rabatt und Endbetrag aus. Vergleichen Sie mit der Testfalltabelle.",
    "f": "Implementieren Sie eine Testklasse für die drei Grenzwert-Testfälle und vergleichen Sie Soll und Ist."
   },
   "items": [
    {
     "id": "c",
     "type": "code",
     "q": "Ihre Klasse AngebotTest:",
     "starter": "",
     "checks": [
      {
       "re": "999\\.99",
       "ok": "Testfall 999.99",
       "bad": "Testfall 999.99 fehlt"
      },
      {
       "re": "1000\\.01",
       "ok": "Testfall 1000.01",
       "bad": "Testfall 1000.01 fehlt"
      },
      {
       "re": "berechneEndbetrag\\s*\\(\\s*\\)",
       "ok": "Endbetrag wird ausgegeben",
       "bad": "a1.berechneEndbetrag()"
      }
     ],
     "out": "Rabatt: 0.0 Euro, Endbetrag: 999.99 Euro\nRabatt: 30.0 Euro, Endbetrag: 970.0 Euro\nRabatt: 30.0 Euro, Endbetrag: 970.01 Euro"
    }
   ],
   "hints": [
    "Angebot a1 = new Angebot(\"Café Morgenrot\", 999.99);",
    "System.out.println(\"Rabatt: \" + a1.berechneRabatt() + \" Euro, Endbetrag: \" + a1.berechneEndbetrag() + \" Euro\");"
   ],
   "solution": [
    {
     "t": "code",
     "code": "public class AngebotTest\n{\n    public static void main(String[] args)\n    {\n        Angebot a1 = new Angebot(\"Café Morgenrot\", 999.99);\n        Angebot a2 = new Angebot(\"Café Morgenrot\", 1000.0);\n        Angebot a3 = new Angebot(\"Café Morgenrot\", 1000.01);\n        System.out.println(\"Rabatt: \" + a1.berechneRabatt() + \" Euro, Endbetrag: \" + a1.berechneEndbetrag() + \" Euro\");\n        System.out.println(\"Rabatt: \" + a2.berechneRabatt() + \" Euro, Endbetrag: \" + a2.berechneEndbetrag() + \" Euro\");\n        System.out.println(\"Rabatt: \" + a3.berechneRabatt() + \" Euro, Endbetrag: \" + a3.berechneEndbetrag() + \" Euro\");\n    }\n}"
    }
   ]
  },
  {
   "id": "A7",
   "nr": "7",
   "tier": "experte",
   "title": "Mindermengenzuschlag als Struktogramm",
   "min": 7,
   "afb": "III",
   "vh": [
    2,
    3
   ],
   "x": {
    "e": "Unter 100 Euro netto kommen 15 Euro Zuschlag dazu. Zeichnen Sie das Struktogramm und schreiben Sie die Methode `berechneZuschlag()`.",
    "s": "Herr Wolff ergänzt: Unter 100 Euro netto berechnen wir 15 Euro Mindermengenzuschlag, sonst nichts. Zeichnen Sie das Struktogramm und schreiben Sie die Methode `berechneZuschlag()`.",
    "f": "Modellieren Sie die Regel „unter 100 € netto: 15 € Zuschlag, sonst 0 €“ als Struktogramm und implementieren Sie `berechneZuschlag()`."
   },
   "items": [
    {
     "id": "a",
     "type": "open",
     "lbl": "a",
     "q": "Ihr Struktogramm (auf Papier) und Ihre Methode:"
    },
    {
     "id": "b",
     "type": "field",
     "lbl": "b",
     "q": "Zuschlag bei netto = 100?",
     "num": 0
    }
   ],
   "hints": [
    "„unter 100“ heißt netto < 100.",
    "Bei genau 100 gibt es keinen Zuschlag."
   ],
   "solution": [
    {
     "t": "nsd",
     "body": [
      {
       "if": "netto < 100",
       "then": [
        "zuschlag = 15"
       ],
       "else": [
        "zuschlag = 0"
       ]
      },
      "gib zuschlag zurück"
     ],
     "title": "berechneZuschlag()"
    },
    {
     "t": "code",
     "code": "public double berechneZuschlag()\n{\n    if (netto < 100)\n    {\n        return 15;\n    }\n    else\n    {\n        return 0;\n    }\n}"
    }
   ]
  },
  {
   "id": "A8",
   "nr": "8",
   "tier": "experte",
   "title": "Eine Bedingung als Rückgabewert",
   "min": 6,
   "afb": "III",
   "vh": [
    3,
    5
   ],
   "x": {
    "e": "Schreiben Sie `istRabattberechtigt()`. Sie gibt true oder false zurück. Geht das auch ohne if?",
    "s": "Schreiben Sie die Methode `istRabattberechtigt()`, die true oder false zurückgibt. Geht das auch ohne if? Vergleichen Sie beide Lösungen.",
    "f": "Implementieren Sie `istRabattberechtigt()` mit und ohne Verzweigung und bewerten Sie beide Varianten."
   },
   "items": [
    {
     "id": "a",
     "type": "open",
     "lbl": "a",
     "q": "Ihre beiden Lösungen und Ihr Urteil:"
    }
   ],
   "hints": [
    "Ein Vergleich ist selbst schon true oder false."
   ],
   "solution": [
    {
     "t": "code",
     "code": "public boolean istRabattberechtigt()\n{\n    return netto >= 1000;\n}"
    },
    {
     "t": "p",
     "x": "Die kurze Lösung gibt den Vergleich direkt zurück. Sie ist übersichtlicher und vermeidet doppelten Code."
    }
   ]
  }
 ],
 "quiz": [
  {
   "type": "mc",
   "q": "Wann wird der else-Block ausgeführt?",
   "opts": [
    "wenn die Bedingung false ist",
    "immer",
    "wenn die Bedingung true ist",
    "nie"
   ],
   "a": [
    0
   ],
   "expl": "else = sonst."
  },
  {
   "type": "mc",
   "q": "Welche Bedingung passt zu „ab 1000 Euro“?",
   "opts": [
    "netto >= 1000",
    "netto > 1000",
    "netto == 1000",
    "netto => 1000"
   ],
   "a": [
    0
   ],
   "expl": "„ab“ schließt die Grenze ein."
  },
  {
   "type": "mc",
   "q": "Welcher Testfall ist ein Grenzwert für „ab 1000“?",
   "opts": [
    "1000.0",
    "500.0",
    "5000.0",
    "0.0"
   ],
   "a": [
    0
   ],
   "expl": "Direkt an der Grenze testen."
  },
  {
   "type": "mc",
   "q": "Was ist falsch an `if (netto >= 1000);`?",
   "opts": [
    "Das Semikolon beendet das if sofort.",
    "Es fehlt ein else.",
    ">= ist kein Operator.",
    "Nichts."
   ],
   "a": [
    0
   ],
   "expl": "Kein Semikolon nach der Bedingung."
  }
 ],
 "reflexion": {
  "q": "Warum ist der Fall „genau 1000 Euro“ der wichtigste Testfall?",
  "a": "Hier entscheidet sich, ob >= oder > programmiert wurde. Genau dort lag auch der Fehler beim Angebot für das Café Morgenrot."
 },
 "eigen": true,
 "bild": {
  "id": "IMG-12.1-M10-01",
  "alt": "Eine Weggabelung mit Wegweiser ohne Schrift: Ein Weg führt zu einem Geschenk mit Prozentzeichen (Rabatt), der andere geradeaus weiter.",
  "prompt": "Flache Vektor-Illustration im freundlichen Lehrbuchstil, Pastellfarben (Gelb #FFF1A8, Hellblau #CFE3FF, Mintgrün #D3F2D9, Rosa #FFD6E2) mit Akzenten in Dunkelblau #2B3A8F, klare dunkle Konturen, leicht verspielt, heller Hintergrund (#FBFAF6). Ort: das helle Büro der wheresoft GmbH, eines kleinen Softwarehauses. Personen jugendlich bis jung erwachsen, divers, freundlich. Motiv: Eine Weggabelung mit Wegweiser ohne Schrift: Ein Weg führt zu einem Geschenk mit Prozentzeichen (Rabatt), der andere geradeaus weiter. Ein Rechnungsblatt mit Beinen steht davor und überlegt. Kein Text, keine Buchstaben, keine Ziffern, keine Logos im Bild.",
  "format": "16:9, mindestens 1600 × 900 Pixel"
 }
};
