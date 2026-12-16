/* 12.1-M12 (erzeugt mit tools/reihen/r3.js) */
window.CONTENT = window.CONTENT || {};
window.CONTENT["12.1-M12"] = {
 "situation": "Das Menü soll immer wiederkommen.",
 "ziel": {
  "e": "Am Ende der Stunde hat Ihr Angebotsrechner ein Menü. Es kommt immer wieder, bis man 0 tippt.",
  "s": "Am Ende der Stunde können Sie mit do-while ein Menü wiederholen und mit while falsche Eingaben abfangen.",
  "f": "Am Ende der Stunde können Sie fuß- und kopfgesteuerte Schleifen implementieren, unterscheiden und gegen Endlosschleifen absichern."
 },
 "ichkann": [
  "Ich kann ein Menü mit [[do-while]] wiederholen.",
  "Ich kann mit einer while-Schleife eine Eingabe so lange abfragen, bis sie stimmt.",
  "Ich kann kopf- und fußgesteuerte Schleifen unterscheiden."
 ],
 "begriffe": [
  "do-while",
  "Verzweigung",
  "Struktogramm",
  "Variable"
 ],
 "einstieg": [
  {
   "id": "a",
   "type": "field",
   "lbl": "a",
   "q": "Welchen Endbetrag liefert ein Angebot über 1200 € für Stammkunden (S)?",
   "num": 1152
  },
  {
   "id": "b",
   "type": "open",
   "lbl": "b",
   "q": "Frau Seidel aus dem Vertrieb startet den Angebotsrechner für jedes Angebot neu. Was stört daran?"
  }
 ],
 "einstiegLsg": [
  {
   "t": "ul",
   "items": [
    "a) 1152.0",
    "b) Bei 20 Angeboten am Tag muss sie das Programm 20-mal starten. Besser wäre ein Menü, das immer wiederkommt."
   ]
  }
 ],
 "info": [
  {
   "title": "Das Menü mit do-while",
   "blocks": [
    {
     "t": "code",
     "code": "int wahl;\ndo\n{\n    System.out.println(\"1 = Angebot berechnen, 0 = Ende\");\n    wahl = sc.nextInt();\n    // … bei 1 ein Angebot berechnen …\n}\nwhile (wahl != 0);"
    },
    {
     "t": "ul",
     "items": [
      {
       "e": "Der Block nach `do` läuft **mindestens einmal**.",
       "s": "Der Block nach `do` wird **mindestens einmal** ausgeführt.",
       "f": "Die do-while-Schleife ist **fußgesteuert**: Der Rumpf wird mindestens einmal ausgeführt."
      },
      {
       "e": "Am Ende prüft Java: Ist `wahl != 0`? Dann geht es wieder nach oben.",
       "s": "Am Ende prüft `while (wahl != 0)`: Solange die Bedingung wahr ist, beginnt der Block von vorn.",
       "f": "Die Bedingung wird nach jedem Durchlauf geprüft."
      },
      {
       "e": "Hinter `while (…)` steht hier ein **Semikolon**.",
       "s": "Hinter `while (wahl != 0)` steht bei do-while ein **Semikolon**.",
       "f": "Bei do-while endet die Anweisung mit `;`."
      },
      {
       "e": "`wahl` steht **vor** dem do. Sonst kennt die Bedingung sie nicht.",
       "s": "`int wahl;` steht **vor** `do` – sonst ist die Variable in der Bedingung unbekannt.",
       "f": "Die Schleifenvariable muss außerhalb des Rumpfs deklariert sein (Gültigkeitsbereich)."
      }
     ]
    },
    {
     "t": "nsd",
     "body": [
      "Scanner anlegen",
      {
       "do": [
        "Menü anzeigen",
        "wahl einlesen",
        {
         "if": "wahl == 1",
         "then": [
          "Angebot berechnen und anzeigen"
         ],
         "else": []
        }
       ],
       "until": "wahl != 0"
      },
      "Auf Wiedersehen ausgeben"
     ],
     "title": "Menü mit do-while"
    }
   ]
  },
  {
   "title": "Eingaben prüfen mit while",
   "blocks": [
    {
     "t": "code",
     "code": "double netto = sc.nextDouble();\nwhile (netto <= 0)\n{\n    System.out.println(\"Bitte einen Betrag über 0 eingeben:\");\n    netto = sc.nextDouble();\n}"
    },
    {
     "t": "p",
     "x": {
      "e": "`while` prüft **zuerst**. Stimmt der Betrag schon, läuft die Schleife gar nicht.",
      "s": "`while` prüft die Bedingung **vorher**. Ist der Betrag schon gültig, wird der Rumpf kein einziges Mal ausgeführt.",
      "f": "Die while-Schleife ist **kopfgesteuert**; ihr Rumpf kann null-mal ausgeführt werden."
     }
    },
    {
     "t": "nsd",
     "body": [
      "netto einlesen",
      {
       "while": "netto <= 0",
       "body": [
        "Hinweis ausgeben",
        "netto erneut einlesen"
       ]
      }
     ],
     "title": "Eingabe prüfen mit while"
    },
    {
     "t": "table",
     "head": [
      "",
      "**while**",
      "**do-while**"
     ],
     "rows": [
      [
       "prüft …",
       "vor dem Durchlauf (kopfgesteuert)",
       "nach dem Durchlauf (fußgesteuert)"
      ],
      [
       "läuft mindestens …",
       "0-mal",
       "1-mal"
      ],
      [
       "typisch für …",
       "Eingabe prüfen",
       "Menü"
      ]
     ]
    },
    {
     "t": "box",
     "kind": "achtung",
     "x": {
      "e": "In der Schleife muss sich etwas ändern. Sonst läuft sie endlos.",
      "s": "Im Schleifenrumpf muss sich die Bedingung irgendwann ändern – sonst entsteht eine **Endlosschleife**. In BlueJ stoppen Sie sie mit Rechtsklick auf den Balken unten rechts → „Zurücksetzen“.",
      "f": "Fehlt im Rumpf eine Änderung der Bedingungsvariablen, terminiert die Schleife nicht (Endlosschleife)."
     }
    }
   ]
  },
  {
   "title": "Das Menüprogramm",
   "blocks": [
    {
     "t": "code",
     "code": "import java.util.Scanner;\n\npublic class AngebotsMenue\n{\n    public static void main(String[] args)\n    {\n        Scanner sc = new Scanner(System.in);\n        int wahl;\n        do\n        {\n            System.out.println(\"1 = Angebot berechnen, 0 = Ende\");\n            wahl = sc.nextInt();\n            if (wahl == 1)\n            {\n                System.out.println(\"Kunde:\");\n                String kunde = sc.next();\n                System.out.println(\"Nettobetrag:\");\n                double netto = sc.nextDouble();\n                while (netto <= 0)\n                {\n                    System.out.println(\"Bitte einen Betrag über 0 eingeben:\");\n                    netto = sc.nextDouble();\n                }\n                System.out.println(\"Gruppe (N, S oder G):\");\n                String gruppe = sc.next();\n                Angebot a = new Angebot(kunde, netto, gruppe);\n                System.out.println(\"Rabatt: \" + a.berechneRabattProzent() + \" % = \" + a.berechneRabatt() + \" Euro\");\n                System.out.println(\"Endbetrag: \" + a.berechneEndbetrag() + \" Euro\");\n            }\n        }\n        while (wahl != 0);\n        System.out.println(\"Auf Wiedersehen!\");\n    }\n}",
     "title": "AngebotsMenue.java",
     "out": "1 = Angebot berechnen, 0 = Ende\n> 1\nKunde:\n> Morgenrot\nNettobetrag:\n> -50\nBitte einen Betrag über 0 eingeben:\n> 1200\nGruppe (N, S oder G):\n> S\nRabatt: 4.0 % = 48.0 Euro\nEndbetrag: 1152.0 Euro\n1 = Angebot berechnen, 0 = Ende\n> 0\nAuf Wiedersehen!"
    },
    {
     "t": "box",
     "kind": "tipp",
     "x": {
      "e": "`sc.next()` liest ein Wort. Das reicht für den Kundennamen ohne Leerzeichen und für die Gruppe.",
      "s": "`sc.next()` liest ein einzelnes Wort ein – für die Gruppe und einen Kurznamen des Kunden reicht das, und die nextLine-Falle tritt nicht auf.",
      "f": "`next()` liest das nächste Token; damit entfällt die nextLine-Problematik."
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
   "title": "Kopf oder Fuß?",
   "min": 4,
   "afb": "I",
   "vh": [
    1
   ],
   "x": {
    "e": "Welche Schleife passt?",
    "s": "Ordnen Sie zu.",
    "f": "Ordnen Sie die Eigenschaften zu."
   },
   "items": [
    {
     "id": "a",
     "type": "mc",
     "lbl": "a",
     "q": "prüft die Bedingung, bevor der Block läuft",
     "opts": [
      "while",
      "do-while"
     ],
     "a": [
      0
     ]
    },
    {
     "id": "b",
     "type": "mc",
     "lbl": "b",
     "q": "läuft mindestens einmal",
     "opts": [
      "while",
      "do-while"
     ],
     "a": [
      1
     ]
    },
    {
     "id": "c",
     "type": "mc",
     "lbl": "c",
     "q": "passt gut für ein Menü",
     "opts": [
      "while",
      "do-while"
     ],
     "a": [
      1
     ]
    },
    {
     "id": "d",
     "type": "mc",
     "lbl": "d",
     "q": "kann 0-mal laufen",
     "opts": [
      "while",
      "do-while"
     ],
     "a": [
      0
     ]
    }
   ],
   "hints": [
    "do-while: erst tun, dann prüfen."
   ],
   "solution": [
    {
     "t": "p",
     "x": "a) while b) do-while c) do-while d) while"
    }
   ]
  },
  {
   "id": "A2",
   "nr": "2",
   "tier": "basis",
   "title": "Die Eingabeprüfung verfolgen",
   "min": 5,
   "afb": "I",
   "vh": [
    1
   ],
   "x": {
    "e": "Frau Seidel tippt nacheinander -50, 0 und 1200. Wie oft erscheint der Hinweis?",
    "s": "Frau Seidel tippt nacheinander −50, 0 und 1200 ein. Verfolgen Sie die while-Schleife.",
    "f": "Verfolgen Sie die Schleife für die Eingabefolge −50, 0, 1200."
   },
   "blocks": [
    {
     "t": "code",
     "code": "double netto = sc.nextDouble();\nwhile (netto <= 0)\n{\n    System.out.println(\"Bitte einen Betrag über 0 eingeben:\");\n    netto = sc.nextDouble();\n}"
    }
   ],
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
     "q": "Welchen Wert hat netto danach?",
     "num": 1200
    }
   ],
   "hints": [
    "−50 ≤ 0: Hinweis. 0 ≤ 0: noch ein Hinweis. 1200: Schleife endet."
   ],
   "solution": [
    {
     "t": "p",
     "x": "a) zweimal b) 1200.0"
    }
   ]
  },
  {
   "id": "A3",
   "nr": "3",
   "tier": "basis",
   "title": "Das Menü in BlueJ",
   "min": 10,
   "afb": "I",
   "vh": [
    3
   ],
   "pc": true,
   "produkt": true,
   "x": {
    "e": "Schreiben Sie die Klasse `AngebotsMenue` aus der Information. Testen Sie: erst 1 mit einem Angebot, dann 0.",
    "s": "Legen Sie die Klasse `AngebotsMenue` aus der Information an. Testen Sie: erst Auswahl 1 mit einem Angebot, dann 0.",
    "f": "Implementieren Sie `AngebotsMenue` und testen Sie den Ablauf 1 → Angebot → 0."
   },
   "items": [
    {
     "id": "c",
     "type": "code",
     "q": "Ihre Klasse AngebotsMenue:",
     "starter": "",
     "checks": [
      {
       "re": "do\\s*\\{",
       "ok": "do-Block",
       "bad": "do { … }"
      },
      {
       "re": "while\\s*\\(\\s*wahl\\s*!=\\s*0\\s*\\)\\s*;",
       "ok": "Bedingung am Ende mit Semikolon",
       "bad": "while (wahl != 0);"
      },
      {
       "re": "int\\s+wahl\\s*;[\\s\\S]*do",
       "ok": "wahl vor do deklariert",
       "bad": "int wahl; vor do"
      }
     ]
    },
    {
     "id": "d",
     "type": "check",
     "q": "Getestet:",
     "list": [
      "Menü erscheint nach jedem Angebot wieder",
      "Eingabe 0 beendet das Programm mit „Auf Wiedersehen!“"
     ]
    }
   ],
   "hints": [
    "Übernehmen Sie das Programm aus der Information.",
    "Starten: Rechtsklick auf AngebotsMenue → void main."
   ],
   "solution": [
    {
     "t": "code",
     "code": "import java.util.Scanner;\n\npublic class AngebotsMenue\n{\n    public static void main(String[] args)\n    {\n        Scanner sc = new Scanner(System.in);\n        int wahl;\n        do\n        {\n            System.out.println(\"1 = Angebot berechnen, 0 = Ende\");\n            wahl = sc.nextInt();\n            if (wahl == 1)\n            {\n                System.out.println(\"Kunde:\");\n                String kunde = sc.next();\n                System.out.println(\"Nettobetrag:\");\n                double netto = sc.nextDouble();\n                while (netto <= 0)\n                {\n                    System.out.println(\"Bitte einen Betrag über 0 eingeben:\");\n                    netto = sc.nextDouble();\n                }\n                System.out.println(\"Gruppe (N, S oder G):\");\n                String gruppe = sc.next();\n                Angebot a = new Angebot(kunde, netto, gruppe);\n                System.out.println(\"Rabatt: \" + a.berechneRabattProzent() + \" % = \" + a.berechneRabatt() + \" Euro\");\n                System.out.println(\"Endbetrag: \" + a.berechneEndbetrag() + \" Euro\");\n            }\n        }\n        while (wahl != 0);\n        System.out.println(\"Auf Wiedersehen!\");\n    }\n}",
     "title": "AngebotsMenue.java"
    }
   ]
  },
  {
   "id": "A4",
   "nr": "4",
   "tier": "standard",
   "title": "Schleifen verfolgen",
   "min": 6,
   "afb": "II",
   "vh": [
    1
   ],
   "x": {
    "e": "Wie oft läuft jede Schleife? Was wird ausgegeben?",
    "s": "Bestimmen Sie für jede Schleife die Anzahl der Durchläufe und die Ausgabe.",
    "f": "Bestimmen Sie Iterationsanzahl und Ausgabe."
   },
   "blocks": [
    {
     "t": "code",
     "code": "int z = 3;\nwhile (z > 3)\n{\n    System.out.println(\"while: \" + z);\n    z = z - 1;\n}\ndo\n{\n    System.out.println(\"do: \" + z);\n    z = z - 1;\n}\nwhile (z > 3);"
    }
   ],
   "items": [
    {
     "id": "a",
     "type": "predict",
     "q": "Ausgabe:",
     "lines": [
      "do: 3"
     ]
    },
    {
     "id": "b",
     "type": "field",
     "lbl": "b",
     "q": "Wie oft läuft die while-Schleife?",
     "num": 0
    }
   ],
   "hints": [
    "3 > 3 ist falsch.",
    "do-while läuft trotzdem einmal."
   ],
   "solution": [
    {
     "t": "out",
     "x": "do: 3"
    },
    {
     "t": "p",
     "x": "while läuft 0-mal, do-while 1-mal – genau der Unterschied zwischen kopf- und fußgesteuert."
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
      "do",
      "{",
      "    int wahl = sc.nextInt();",
      "    System.out.println(\"Gewählt: \" + wahl);",
      "}",
      "while (wahl != 0)",
      "double netto = sc.nextDouble();",
      "while (netto <= 0);",
      "{",
      "    System.out.println(\"Bitte über 0:\");",
      "}"
     ],
     "errors": {
      "3": "wahl vor do deklarieren, sonst unbekannt in der Bedingung",
      "6": "Semikolon fehlt nach while (…)",
      "8": "kein Semikolon nach while (…) bei while-Schleife",
      "10": "netto wird nicht neu eingelesen – Endlosschleife"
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
    "Wo muss wahl deklariert sein?",
    "Ändert sich netto in der Schleife?"
   ],
   "solution": [
    {
     "t": "ul",
     "items": [
      "Zeile 3: `int wahl;` vor `do`, hier nur `wahl = sc.nextInt();`",
      "Zeile 6: `while (wahl != 0);`",
      "Zeile 8: ohne Semikolon",
      "Zeile 10: danach `netto = sc.nextDouble();`"
     ]
    }
   ]
  },
  {
   "id": "A6",
   "nr": "6",
   "tier": "standard",
   "title": "Tagesbilanz für den Vertrieb",
   "min": 12,
   "afb": "II",
   "vh": [
    3
   ],
   "pc": true,
   "produkt": true,
   "x": {
    "e": "Frau Seidel will am Ende wissen: Wie viele Angebote? Welche Summe? Zählen und addieren Sie im Menü mit. Zeigen Sie beides vor „Auf Wiedersehen!“.",
    "s": "Frau Seidel möchte am Ende des Tages wissen, wie viele Angebote sie berechnet hat und wie hoch die Summe der Endbeträge ist. Erweitern Sie das Menü um einen Zähler und eine Summe und geben Sie beides vor „Auf Wiedersehen!“ aus.",
    "f": "Erweitern Sie das Menü um Zähler und Summe der Endbeträge (Akkumulator) und eine Abschlussausgabe."
   },
   "items": [
    {
     "id": "c",
     "type": "code",
     "q": "Ihr erweitertes Menü:",
     "starter": "import java.util.Scanner;\n\npublic class AngebotsMenue\n{\n    public static void main(String[] args)\n    {\n        Scanner sc = new Scanner(System.in);\n        int wahl;\n        do\n        {\n            System.out.println(\"1 = Angebot berechnen, 0 = Ende\");\n            wahl = sc.nextInt();\n            if (wahl == 1)\n            {\n                System.out.println(\"Kunde:\");\n                String kunde = sc.next();\n                System.out.println(\"Nettobetrag:\");\n                double netto = sc.nextDouble();\n                while (netto <= 0)\n                {\n                    System.out.println(\"Bitte einen Betrag über 0 eingeben:\");\n                    netto = sc.nextDouble();\n                }\n                System.out.println(\"Gruppe (N, S oder G):\");\n                String gruppe = sc.next();\n                Angebot a = new Angebot(kunde, netto, gruppe);\n                System.out.println(\"Rabatt: \" + a.berechneRabattProzent() + \" % = \" + a.berechneRabatt() + \" Euro\");\n                System.out.println(\"Endbetrag: \" + a.berechneEndbetrag() + \" Euro\");\n            }\n        }\n        while (wahl != 0);\n        System.out.println(\"Auf Wiedersehen!\");\n    }\n}",
     "checks": [
      {
       "re": "int\\s+anzahl\\s*=\\s*0",
       "ok": "Zähler mit 0 begonnen",
       "bad": "int anzahl = 0; vor do"
      },
      {
       "re": "double\\s+summe\\s*=\\s*0",
       "ok": "Summe mit 0 begonnen",
       "bad": "double summe = 0; vor do"
      },
      {
       "re": "anzahl\\s*(=\\s*anzahl\\s*\\+\\s*1|\\+\\+|\\+=\\s*1)",
       "ok": "Zähler erhöht",
       "bad": "anzahl = anzahl + 1;"
      },
      {
       "re": "summe\\s*(=\\s*summe\\s*\\+|\\+=)",
       "ok": "Summe erhöht",
       "bad": "summe = summe + a.berechneEndbetrag();"
      }
     ],
     "out": "…\n> 0\nAngebote heute: 2, Summe: 1887.0 Euro\nAuf Wiedersehen!"
    }
   ],
   "hints": [
    "Zähler und Summe beginnen vor der Schleife bei 0.",
    "Im Fall 1: anzahl = anzahl + 1; summe = summe + a.berechneEndbetrag();"
   ],
   "solution": [
    {
     "t": "code",
     "code": "int anzahl = 0;\ndouble summe = 0;\n// … in der Schleife, nach dem Berechnen:\nanzahl = anzahl + 1;\nsumme = summe + a.berechneEndbetrag();\n// … nach der Schleife:\nSystem.out.println(\"Angebote heute: \" + anzahl + \", Summe: \" + summe + \" Euro\");"
    },
    {
     "t": "p",
     "x": "Beispiel: 1200 € S (1152.0) und 750 € N (735.0) ergeben 2 Angebote mit 1887.0 Euro."
    }
   ]
  },
  {
   "id": "A7",
   "nr": "7",
   "tier": "experte",
   "title": "Höchstens drei Versuche",
   "min": 7,
   "afb": "III",
   "vh": [
    3,
    5
   ],
   "x": {
    "e": "Nach drei falschen Beträgen soll das Programm aufhören zu fragen. Ändern Sie die while-Schleife.",
    "s": "Nach drei ungültigen Beträgen soll das Programm aufgeben und das Angebot abbrechen. Ändern Sie die Eingabeprüfung.",
    "f": "Begrenzen Sie die Eingabeprüfung auf drei Versuche (zusammengesetzte Bedingung)."
   },
   "items": [
    {
     "id": "a",
     "type": "open",
     "lbl": null,
     "q": "Ihre Lösung:"
    }
   ],
   "hints": [
    "Zählen Sie die Versuche mit. Bedingung: netto <= 0 && versuche < 3"
   ],
   "solution": [
    {
     "t": "code",
     "code": "int versuche = 1;\ndouble netto = sc.nextDouble();\nwhile (netto <= 0 && versuche < 3)\n{\n    System.out.println(\"Bitte einen Betrag über 0 eingeben:\");\n    netto = sc.nextDouble();\n    versuche = versuche + 1;\n}\nif (netto <= 0)\n{\n    System.out.println(\"Abbruch nach drei ungültigen Eingaben.\");\n}"
    }
   ]
  },
  {
   "id": "A8",
   "nr": "8",
   "tier": "experte",
   "title": "Endlosschleife oder nicht?",
   "min": 5,
   "afb": "III",
   "vh": [
    5
   ],
   "x": {
    "e": "Läuft die Schleife endlos? Begründen Sie.",
    "s": "Entscheiden und begründen Sie, ob eine Endlosschleife entsteht.",
    "f": "Beurteilen Sie das Terminierungsverhalten."
   },
   "blocks": [
    {
     "t": "code",
     "code": "int i = 10;\nwhile (i != 0)\n{\n    i = i - 3;\n}"
    }
   ],
   "items": [
    {
     "id": "a",
     "type": "open",
     "lbl": null,
     "q": "Ihre Begründung:"
    }
   ],
   "hints": [
    "Schreiben Sie die Werte von i auf: 10, 7, 4, …"
   ],
   "solution": [
    {
     "t": "p",
     "x": "Ja: i nimmt die Werte 10, 7, 4, 1, −2, … an und wird nie genau 0. Sicherer wäre `while (i > 0)`."
    }
   ]
  }
 ],
 "quiz": [
  {
   "type": "mc",
   "q": "Welche Schleife läuft mindestens einmal?",
   "opts": [
    "do-while",
    "while",
    "beide",
    "keine"
   ],
   "a": [
    0
   ],
   "expl": "Fußgesteuert."
  },
  {
   "type": "mc",
   "q": "Was fehlt bei `do { … } while (wahl != 0)`?",
   "opts": [
    "das Semikolon am Ende",
    "eine Klammer vor do",
    "break",
    "nichts"
   ],
   "a": [
    0
   ],
   "expl": "do-while endet mit ;"
  },
  {
   "type": "mc",
   "q": "Wozu dient `while (netto <= 0)` nach der Eingabe?",
   "opts": [
    "Es fragt so lange erneut, bis der Betrag gültig ist.",
    "Es berechnet den Rabatt.",
    "Es beendet das Programm.",
    "Es zählt die Angebote."
   ],
   "a": [
    0
   ],
   "expl": "Eingabeprüfung."
  },
  {
   "type": "mc",
   "q": "Wann entsteht eine Endlosschleife?",
   "opts": [
    "wenn sich die Bedingung im Rumpf nie ändert",
    "wenn die Schleife do-while ist",
    "wenn break fehlt",
    "wenn die Variable int ist"
   ],
   "a": [
    0
   ],
   "expl": "Die Bedingung muss irgendwann falsch werden."
  }
 ],
 "reflexion": {
  "q": "Warum ist für das Menü do-while besser geeignet als while?",
  "a": "Das Menü soll mindestens einmal erscheinen. Erst danach weiß man, ob die Nutzerin aufhören will."
 },
 "eigen": true,
 "bild": {
  "id": "IMG-12.1-M12-01",
  "alt": "Ein Karussell, auf dem Rechnungsblätter nacheinander an einem Stempel vorbeifahren.",
  "prompt": "Flache Vektor-Illustration im freundlichen Lehrbuchstil, Pastellfarben (Gelb #FFF1A8, Hellblau #CFE3FF, Mintgrün #D3F2D9, Rosa #FFD6E2) mit Akzenten in Dunkelblau #2B3A8F, klare dunkle Konturen, leicht verspielt, heller Hintergrund (#FBFAF6). Ort: das helle Büro der wheresoft GmbH, eines kleinen Softwarehauses. Personen jugendlich bis jung erwachsen, divers, freundlich. Motiv: Ein Karussell, auf dem Rechnungsblätter nacheinander an einem Stempel vorbeifahren. Neben dem Karussell ein Zählwerk mit Punkten statt Ziffern (Wiederholung). Kein Text, keine Buchstaben, keine Ziffern, keine Logos im Bild.",
  "format": "16:9, mindestens 1600 × 900 Pixel"
 }
};
