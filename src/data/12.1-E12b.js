/* 12.1-E12b (erzeugt mit tools/reihen/r3.js) */
window.CONTENT = window.CONTENT || {};
window.CONTENT["12.1-E12b"] = {
 "situation": "Die Bäckerei möchte in Monatsraten zahlen.",
 "ziel": {
  "e": "Am Ende der Stunde zeigt Ihr Angebot einen Ratenplan für mehrere Monate an.",
  "s": "Am Ende der Stunde können Sie mit der Zählschleife for einen Ratenplan ausgeben und das Menü mit switch um diese Funktion erweitern.",
  "f": "Am Ende der Stunde können Sie Zählschleifen implementieren, Schleifenköpfe analysieren und die passende Schleifenart begründet auswählen."
 },
 "ichkann": [
  "Ich kann den Kopf einer [[for-Schleife]] lesen: Start, Bedingung, Schritt.",
  "Ich kann mit for einen Ratenplan ausgeben.",
  "Ich kann begründen, wann for und wann while passt."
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
   "q": "Welche Schleife läuft mindestens einmal?",
   "opts": [
    "do-while",
    "while"
   ],
   "a": [
    0
   ]
  },
  {
   "id": "b",
   "type": "field",
   "lbl": "b",
   "q": "Ein Angebot über 1152 € soll in 6 gleichen Monatsraten bezahlt werden. Wie hoch ist eine Rate?",
   "num": 192
  }
 ],
 "einstiegLsg": [
  {
   "t": "ul",
   "items": [
    "a) do-while",
    "b) 1152 : 6 = 192 Euro"
   ]
  }
 ],
 "info": [
  {
   "title": "Die Zählschleife for",
   "blocks": [
    {
     "t": "code",
     "code": "for (int monat = 1; monat <= 6; monat++)\n{\n    System.out.println(\"Monat \" + monat);\n}",
     "out": "Monat 1\nMonat 2\nMonat 3\nMonat 4\nMonat 5\nMonat 6"
    },
    {
     "t": "table",
     "head": [
      "**Teil**",
      "**Beispiel**",
      "**Bedeutung**"
     ],
     "rows": [
      [
       "Start",
       "`int monat = 1`",
       "einmal zu Beginn"
      ],
      [
       "Bedingung",
       "`monat <= 6`",
       "vor jedem Durchlauf geprüft"
      ],
      [
       "Schritt",
       "`monat++`",
       "nach jedem Durchlauf: monat um 1 erhöhen"
      ]
     ]
    },
    {
     "t": "p",
     "x": {
      "e": "`for` nimmt man, wenn man **vorher weiß, wie oft** etwas passieren soll.",
      "s": "`for` ist die richtige Schleife, wenn die **Anzahl der Durchläufe vorher feststeht** – hier die Zahl der Monate.",
      "f": "Die Zählschleife eignet sich bei vorab bekannter Iterationsanzahl."
     }
    },
    {
     "t": "nsd",
     "body": [
      "rate = Endbetrag / monate (gerundet)",
      {
       "for": "für monat von 1 bis monate",
       "body": [
        "Ausgabe: Monat monat: rate Euro"
       ]
      }
     ],
     "title": "zeigeRatenplan(monate)"
    }
   ]
  },
  {
   "title": "Der Ratenplan in der Klasse Angebot",
   "blocks": [
    {
     "t": "code",
     "code": "\n    public void zeigeRatenplan(int monate)\n    {\n        double rate = Math.round(berechneEndbetrag() / monate * 100) / 100.0;\n        for (int monat = 1; monat <= monate; monat++)\n        {\n            System.out.println(\"Monat \" + monat + \": \" + rate + \" Euro\");\n        }\n    }\n",
     "title": "neue Methode in Angebot"
    },
    {
     "t": "ul",
     "items": [
      {
       "e": "`monate` ist ein Parameter. Er sagt, wie oft die Schleife läuft.",
       "s": "Der Parameter `monate` legt fest, wie oft die Schleife läuft.",
       "f": "Die Iterationsanzahl wird über den Parameter gesteuert."
      },
      {
       "e": "Die Rate wird **vor** der Schleife ausgerechnet. Sie ist jeden Monat gleich.",
       "s": "Die Rate wird einmal **vor** der Schleife berechnet und auf Cent gerundet.",
       "f": "Schleifeninvariante Berechnungen gehören vor die Schleife."
      }
     ]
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
      "+ berechneEndbetrag() : double",
      "+ zeigeRatenplan(monate : int) : void"
     ],
     "cap": "Die fertige Klasse Angebot"
    }
   ]
  },
  {
   "title": "Das Menü mit switch",
   "blocks": [
    {
     "t": "code",
     "code": "import java.util.Scanner;\n\npublic class AngebotsMenue\n{\n    public static void main(String[] args)\n    {\n        Scanner sc = new Scanner(System.in);\n        Angebot a = null;\n        int wahl;\n        do\n        {\n            System.out.println(\"1 = Angebot berechnen, 2 = Ratenplan, 0 = Ende\");\n            wahl = sc.nextInt();\n            switch (wahl)\n            {\n                case 1:\n                    System.out.println(\"Kunde:\");\n                    String kunde = sc.next();\n                    System.out.println(\"Nettobetrag:\");\n                    double netto = sc.nextDouble();\n                    while (netto <= 0)\n                    {\n                        System.out.println(\"Bitte einen Betrag über 0 eingeben:\");\n                        netto = sc.nextDouble();\n                    }\n                    System.out.println(\"Gruppe (N, S oder G):\");\n                    String gruppe = sc.next();\n                    a = new Angebot(kunde, netto, gruppe);\n                    System.out.println(\"Rabatt: \" + a.berechneRabattProzent() + \" % = \" + a.berechneRabatt() + \" Euro\");\n                    System.out.println(\"Endbetrag: \" + a.berechneEndbetrag() + \" Euro\");\n                    break;\n                case 2:\n                    System.out.println(\"Wie viele Monate?\");\n                    int monate = sc.nextInt();\n                    a.zeigeRatenplan(monate);\n                    break;\n                case 0:\n                    System.out.println(\"Auf Wiedersehen!\");\n                    break;\n                default:\n                    System.out.println(\"Ungültige Auswahl.\");\n            }\n        }\n        while (wahl != 0);\n    }\n}",
     "title": "AngebotsMenue.java"
    },
    {
     "t": "p",
     "x": {
      "e": "Jetzt gibt es drei Möglichkeiten: 1, 2 und 0. Dafür passt **switch**.",
      "s": "Mit drei Menüpunkten wird `switch (wahl)` übersichtlicher als if. `default` fängt ungültige Eingaben ab.",
      "f": "Die Menüauswahl wird mit `switch` umgesetzt; `default` behandelt ungültige Werte."
     }
    },
    {
     "t": "box",
     "kind": "achtung",
     "x": {
      "e": "Erst 1 wählen, dann 2. Sonst gibt es noch kein Angebot.",
      "s": "Wer zuerst 2 wählt, hat noch kein Angebot: `a` ist dann `null`, und das Programm stürzt ab. Wählen Sie im Test zuerst 1.",
      "f": "Ohne vorheriges Angebot ist `a == null` (NullPointerException); eine Prüfung `if (a != null)` würde das verhindern."
     }
    }
   ]
  },
  {
   "title": "for oder while?",
   "blocks": [
    {
     "t": "table",
     "head": [
      "",
      "**for**",
      "**while / do-while**"
     ],
     "rows": [
      [
       "Anzahl vorher bekannt?",
       "ja (6 Monate)",
       "nein (bis 0 getippt wird)"
      ],
      [
       "Beispiel",
       "Ratenplan",
       "Menü, Eingabeprüfung"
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
   "title": "Den Schleifenkopf lesen",
   "min": 4,
   "afb": "I",
   "vh": [
    1
   ],
   "x": {
    "e": "Schauen Sie auf `for (int monat = 1; monat <= 4; monat++)`.",
    "s": "Gegeben ist der Kopf `for (int monat = 1; monat <= 4; monat++)`.",
    "f": "Analysieren Sie `for (int monat = 1; monat <= 4; monat++)`."
   },
   "items": [
    {
     "id": "a",
     "type": "field",
     "lbl": "a",
     "q": "Mit welchem Wert beginnt monat?",
     "num": 1
    },
    {
     "id": "b",
     "type": "field",
     "lbl": "b",
     "q": "Wie oft läuft die Schleife?",
     "num": 4
    },
    {
     "id": "c",
     "type": "field",
     "lbl": "c",
     "q": "Welchen Wert hat monat, wenn die Schleife endet?",
     "num": 5
    }
   ],
   "hints": [
    "Die Schleife endet, wenn monat <= 4 falsch ist."
   ],
   "solution": [
    {
     "t": "p",
     "x": "a) 1 b) 4-mal c) 5"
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
    "s": "Bestimmen Sie die Ausgabe.",
    "f": "Bestimmen Sie die Ausgabe."
   },
   "blocks": [
    {
     "t": "code",
     "code": "Angebot a = new Angebot(\"Bäckerei Sonnenschein\", 750.0, \"N\");\na.zeigeRatenplan(3);"
    }
   ],
   "items": [
    {
     "id": "a",
     "type": "predict",
     "q": "Ausgabe:",
     "lines": [
      "Monat 1: 245.0 Euro",
      "Monat 2: 245.0 Euro",
      "Monat 3: 245.0 Euro"
     ]
    }
   ],
   "hints": [
    "750 € bei N: 2 % Rabatt, Endbetrag 735 €.",
    "735 : 3 = 245."
   ],
   "solution": [
    {
     "t": "out",
     "x": "Monat 1: 245.0 Euro\nMonat 2: 245.0 Euro\nMonat 3: 245.0 Euro"
    }
   ]
  },
  {
   "id": "A3",
   "nr": "3",
   "tier": "basis",
   "title": "Der Ratenplan in BlueJ",
   "min": 9,
   "afb": "I",
   "vh": [
    3
   ],
   "pc": true,
   "produkt": true,
   "x": {
    "e": "Schreiben Sie `zeigeRatenplan(int monate)` in Ihre Klasse Angebot. Testen Sie per Rechtsklick: 1200 Euro, Gruppe S, 6 Monate.",
    "s": "Ergänzen Sie in `Angebot` die Methode `zeigeRatenplan(int monate)`. Testen Sie per Rechtsklick mit 1200 €, Gruppe S und 6 Monaten.",
    "f": "Implementieren Sie `zeigeRatenplan(int)` und testen Sie interaktiv."
   },
   "items": [
    {
     "id": "c",
     "type": "code",
     "q": "Ihre Methode:",
     "starter": "",
     "checks": [
      {
       "re": "public\\s+void\\s+zeigeRatenplan\\s*\\(\\s*int\\s+\\w+\\s*\\)",
       "ok": "Methodenkopf",
       "bad": "public void zeigeRatenplan(int monate)"
      },
      {
       "re": "for\\s*\\(\\s*int\\s+\\w+\\s*=\\s*1\\s*;\\s*\\w+\\s*<=\\s*monate\\s*;\\s*\\w+\\+\\+\\s*\\)",
       "ok": "Schleifenkopf von 1 bis monate",
       "bad": "for (int monat = 1; monat <= monate; monat++)"
      }
     ],
     "out": "Monat 1: 192.0 Euro\n…\nMonat 6: 192.0 Euro"
    }
   ],
   "hints": [
    "Rate vor der Schleife ausrechnen.",
    "Endbetrag 1152 € : 6 = 192 €."
   ],
   "solution": [
    {
     "t": "code",
     "code": "public void zeigeRatenplan(int monate)\n    {\n        double rate = Math.round(berechneEndbetrag() / monate * 100) / 100.0;\n        for (int monat = 1; monat <= monate; monat++)\n        {\n            System.out.println(\"Monat \" + monat + \": \" + rate + \" Euro\");\n        }\n    }"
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
    "e": "Füllen Sie die Tabelle aus.",
    "s": "Verfolgen Sie die Schleife in der Tabelle.",
    "f": "Erstellen Sie die Wertetabelle."
   },
   "blocks": [
    {
     "t": "code",
     "code": "double summe = 0;\nfor (int monat = 1; monat <= 3; monat++)\n{\n    summe = summe + 245.0;\n}"
    }
   ],
   "items": [
    {
     "id": "a",
     "type": "trace",
     "head": [
      "Durchlauf",
      "monat",
      "summe danach"
     ],
     "rows": [
      [
       "1",
       "1",
       "245.0"
      ],
      [
       "2",
       "2",
       "490.0"
      ],
      [
       "3",
       "3",
       "735.0"
      ]
     ]
    }
   ],
   "hints": [
    "Jeder Durchlauf addiert eine Rate."
   ],
   "solution": [
    {
     "t": "p",
     "x": "Nach drei Raten ist der Endbetrag 735.0 Euro erreicht."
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
    "f": "Identifizieren Sie die drei Fehler."
   },
   "items": [
    {
     "id": "a",
     "type": "bugs",
     "lines": [
      "public void zeigeRatenplan(int monate)",
      "{",
      "    for (int monat = 1; monat < monate; monat++);",
      "    {",
      "        double rate = berechneEndbetrag() / monate;",
      "        System.out.println(\"Monat \" + monat + \": \" + rate);",
      "    }",
      "}"
     ],
     "errors": {
      "3": "< statt <= (ein Monat fehlt) und kein Semikolon nach dem Kopf",
      "5": "Rate vor die Schleife und auf Cent runden"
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
    "Wie oft läuft die Schleife bei monate = 6?",
    "Muss die Rate jedes Mal neu berechnet werden?"
   ],
   "solution": [
    {
     "t": "ul",
     "items": [
      "Zeile 3: `monat <= monate`, ohne Semikolon",
      "Zeile 5: vor die Schleife, `Math.round(… * 100) / 100.0`"
     ]
    }
   ]
  },
  {
   "id": "A6",
   "nr": "6",
   "tier": "standard",
   "title": "Das Menü mit switch und Ratenplan",
   "min": 12,
   "afb": "II",
   "vh": [
    3
   ],
   "pc": true,
   "produkt": true,
   "x": {
    "e": "Bauen Sie Ihr Menü auf switch um: 1 Angebot, 2 Ratenplan, 0 Ende. Bei anderen Zahlen kommt „Ungültige Auswahl.“",
    "s": "Bauen Sie das Menü auf `switch (wahl)` um: 1 = Angebot berechnen, 2 = Ratenplan, 0 = Ende, sonst „Ungültige Auswahl.“ Testen Sie den Ablauf aus der Information.",
    "f": "Strukturieren Sie das Menü mit switch (Fälle 1, 2, 0, default) und testen Sie."
   },
   "items": [
    {
     "id": "c",
     "type": "code",
     "q": "Ihr Menü:",
     "starter": "",
     "checks": [
      {
       "re": "switch\\s*\\(\\s*wahl\\s*\\)",
       "ok": "switch (wahl)",
       "bad": "switch (wahl)"
      },
      {
       "re": "case\\s+2\\s*:[\\s\\S]*zeigeRatenplan",
       "ok": "Fall 2 zeigt den Ratenplan",
       "bad": "case 2: … a.zeigeRatenplan(monate);"
      },
      {
       "re": "default\\s*:",
       "ok": "default für ungültige Eingaben",
       "bad": "default: System.out.println(\"Ungültige Auswahl.\");"
      },
      {
       "re": "Angebot\\s+a\\s*=\\s*null",
       "ok": "a vor der Schleife deklariert",
       "bad": "Angebot a = null; vor do"
      }
     ],
     "out": "1 = Angebot berechnen, 2 = Ratenplan, 0 = Ende\n> 1\nKunde:\n> Morgenrot\nNettobetrag:\n> -50\nBitte einen Betrag über 0 eingeben:\n> 1200\nGruppe (N, S oder G):\n> S\nRabatt: 4.0 % = 48.0 Euro\nEndbetrag: 1152.0 Euro\n1 = Angebot berechnen, 2 = Ratenplan, 0 = Ende\n> 2\nWie viele Monate?\n> 6\nMonat 1: 192.0 Euro\nMonat 2: 192.0 Euro\nMonat 3: 192.0 Euro\nMonat 4: 192.0 Euro\nMonat 5: 192.0 Euro\nMonat 6: 192.0 Euro\n1 = Angebot berechnen, 2 = Ratenplan, 0 = Ende\n> 0\nAuf Wiedersehen!"
    }
   ],
   "hints": [
    "Angebot a = null; steht vor do, damit Fall 2 das Angebot aus Fall 1 kennt.",
    "Jeder Fall endet mit break;"
   ],
   "solution": [
    {
     "t": "code",
     "code": "import java.util.Scanner;\n\npublic class AngebotsMenue\n{\n    public static void main(String[] args)\n    {\n        Scanner sc = new Scanner(System.in);\n        Angebot a = null;\n        int wahl;\n        do\n        {\n            System.out.println(\"1 = Angebot berechnen, 2 = Ratenplan, 0 = Ende\");\n            wahl = sc.nextInt();\n            switch (wahl)\n            {\n                case 1:\n                    System.out.println(\"Kunde:\");\n                    String kunde = sc.next();\n                    System.out.println(\"Nettobetrag:\");\n                    double netto = sc.nextDouble();\n                    while (netto <= 0)\n                    {\n                        System.out.println(\"Bitte einen Betrag über 0 eingeben:\");\n                        netto = sc.nextDouble();\n                    }\n                    System.out.println(\"Gruppe (N, S oder G):\");\n                    String gruppe = sc.next();\n                    a = new Angebot(kunde, netto, gruppe);\n                    System.out.println(\"Rabatt: \" + a.berechneRabattProzent() + \" % = \" + a.berechneRabatt() + \" Euro\");\n                    System.out.println(\"Endbetrag: \" + a.berechneEndbetrag() + \" Euro\");\n                    break;\n                case 2:\n                    System.out.println(\"Wie viele Monate?\");\n                    int monate = sc.nextInt();\n                    a.zeigeRatenplan(monate);\n                    break;\n                case 0:\n                    System.out.println(\"Auf Wiedersehen!\");\n                    break;\n                default:\n                    System.out.println(\"Ungültige Auswahl.\");\n            }\n        }\n        while (wahl != 0);\n    }\n}",
     "title": "AngebotsMenue.java"
    }
   ]
  },
  {
   "id": "A7",
   "nr": "7",
   "tier": "experte",
   "title": "Die letzte Rate korrigieren",
   "min": 8,
   "afb": "III",
   "vh": [
    3,
    5
   ],
   "x": {
    "e": "970 Euro in 12 Raten: 12 × 80,83 = 969,96. Es fehlen 4 Cent. Die letzte Rate soll den Rest ausgleichen.",
    "s": "Bei 970 € in 12 Raten ergibt 12 · 80,83 nur 969,96 € – 4 Cent fehlen. Ändern Sie den Ratenplan so, dass die letzte Rate den Rest ausgleicht.",
    "f": "Korrigieren Sie den Rundungsrest: Die letzte Rate ergibt sich aus Endbetrag minus Summe der vorherigen Raten."
   },
   "items": [
    {
     "id": "a",
     "type": "open",
     "lbl": "a",
     "q": "Ihre geänderte Methode:"
    },
    {
     "id": "b",
     "type": "field",
     "lbl": "b",
     "q": "Wie hoch ist die letzte Rate bei 970 € und 12 Monaten?",
     "num": 80.87
    }
   ],
   "hints": [
    "letzte Rate = Endbetrag − (monate − 1) · rate, auf Cent gerundet.",
    "In der Schleife: if (monat == monate) …"
   ],
   "solution": [
    {
     "t": "code",
     "code": "double rate = Math.round(berechneEndbetrag() / monate * 100) / 100.0;\ndouble letzte = Math.round((berechneEndbetrag() - (monate - 1) * rate) * 100) / 100.0;\nfor (int monat = 1; monat <= monate; monat++)\n{\n    if (monat == monate)\n    {\n        System.out.println(\"Monat \" + monat + \": \" + letzte + \" Euro\");\n    }\n    else\n    {\n        System.out.println(\"Monat \" + monat + \": \" + rate + \" Euro\");\n    }\n}"
    },
    {
     "t": "p",
     "x": "b) 970 − 11 · 80,83 = 80,87 Euro"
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
    "e": "Welche Schleife passt? Begründen Sie kurz.",
    "s": "Welche Schleife passt jeweils? Begründen Sie.",
    "f": "Wählen Sie jeweils die geeignete Schleifenart und begründen Sie."
   },
   "items": [
    {
     "id": "a",
     "type": "open",
     "lbl": "a",
     "q": "Alle Rechnungen eines Jahres nummerieren: 1 bis 12"
    },
    {
     "id": "b",
     "type": "open",
     "lbl": "b",
     "q": "So lange Angebote eingeben, bis die Nutzerin 0 tippt"
    },
    {
     "id": "c",
     "type": "open",
     "lbl": "c",
     "q": "Ein Passwort so lange abfragen, bis es stimmt"
    }
   ],
   "hints": [
    "Steht die Anzahl vorher fest?"
   ],
   "solution": [
    {
     "t": "p",
     "x": "a) for – Anzahl bekannt. b) do-while – mindestens eine Eingabe, Ende offen. c) do-while (mindestens einmal fragen) oder while nach erster Eingabe – Ende offen."
    }
   ]
  }
 ],
 "quiz": [
  {
   "type": "mc",
   "q": "Wann passt for besonders gut?",
   "opts": [
    "wenn die Anzahl der Durchläufe vorher feststeht",
    "bei einem Menü",
    "wenn man nicht weiß, wie oft",
    "nie"
   ],
   "a": [
    0
   ],
   "expl": "Zählschleife."
  },
  {
   "type": "mc",
   "q": "Wie oft läuft `for (int i = 0; i < 5; i++)`?",
   "opts": [
    "5-mal",
    "4-mal",
    "6-mal",
    "endlos"
   ],
   "a": [
    0
   ],
   "expl": "i = 0, 1, 2, 3, 4."
  },
  {
   "type": "mc",
   "q": "Was bewirkt `monat++`?",
   "opts": [
    "monat wird um 1 erhöht",
    "monat wird verdoppelt",
    "monat wird 0",
    "die Schleife endet"
   ],
   "a": [
    0
   ],
   "expl": "Inkrement."
  },
  {
   "type": "mc",
   "q": "Warum steht die Berechnung der Rate vor der Schleife?",
   "opts": [
    "Sie ist jeden Monat gleich und muss nur einmal berechnet werden.",
    "Java verlangt das.",
    "Sonst läuft die Schleife nicht.",
    "Damit monat bekannt ist."
   ],
   "a": [
    0
   ],
   "expl": "Nicht unnötig wiederholen."
  }
 ],
 "reflexion": {
  "q": "Erklären Sie Herrn Wolff in zwei Sätzen, wie Ihr Programm einen Ratenplan erstellt.",
  "a": "Das Programm teilt den Endbetrag durch die Zahl der Monate und rundet auf Cent. Dann zählt es die Monate von 1 bis zur gewünschten Zahl hoch und gibt für jeden Monat die Rate aus."
 },
 "eigen": true,
 "bild": {
  "id": "IMG-12.1-E12b-01",
  "alt": "Ein Wandkalender mit sechs Feldern.",
  "prompt": "Flache Vektor-Illustration im freundlichen Lehrbuchstil, Pastellfarben (Gelb #FFF1A8, Hellblau #CFE3FF, Mintgrün #D3F2D9, Rosa #FFD6E2) mit Akzenten in Dunkelblau #2B3A8F, klare dunkle Konturen, leicht verspielt, heller Hintergrund (#FBFAF6). Ort: das helle Büro der wheresoft GmbH, eines kleinen Softwarehauses. Personen jugendlich bis jung erwachsen, divers, freundlich. Motiv: Ein Wandkalender mit sechs Feldern. Eine Hand legt sechs gleich hohe Münzstapel (Raten) nacheinander in die Felder. Kein Text, keine Buchstaben, keine Ziffern, keine Logos im Bild.",
  "format": "16:9, mindestens 1600 × 900 Pixel"
 }
};
