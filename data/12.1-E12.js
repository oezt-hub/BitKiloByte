/* 12.1-E12 (erzeugt mit tools/reihen/r3.js) */
window.CONTENT = window.CONTENT || {};
window.CONTENT["12.1-E12"] = {
 "situation": "Herr Nowak will viele Sendungen hintereinander berechnen.",
 "ziel": {
  "e": "Am Ende der Lerneinheit können Sie mit do-while ein Menü wiederholen. Sie können mit while eine falsche Eingabe neu abfragen.",
  "s": "Am Ende der Lerneinheit können Sie Wiederholungen mit while und do-while programmieren und begründen, welche Schleife zu welcher Aufgabe passt."
 },
 "ichkann": [
  "Ich kann ein Menü mit [[do-while]] wiederholen.",
  "Ich kann eine Eingabe mit while so lange abfragen, bis sie gültig ist.",
  "Ich kann erklären, wann eine Schleife endet."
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
   "type": "mc",
   "lbl": "a",
   "q": {
    "e": "Was kostet eine Express-Sendung mit 8 kg?",
    "s": "Welche Kosten berechnet die Klasse Sendung für 8 kg Express?",
    "f": "Welche Kosten berechnet die Klasse Sendung für 8 kg Express?"
   },
   "opts": [
    "15.0 Euro",
    "7.5 Euro",
    "12.0 Euro",
    "0 Euro"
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
    "e": "Herr Nowak muss das Programm für jede Sendung neu starten. Und bei 0 kg rechnet es trotzdem. Was soll das Programm besser machen?",
    "s": "Herr Nowak startet das Programm für jede Sendung neu, und bei einer Eingabe von 0 kg rechnet es einfach weiter. Was sollte das Programm stattdessen tun?",
    "f": "Herr Nowak startet das Programm für jede Sendung neu, und bei einer Eingabe von 0 kg rechnet es einfach weiter. Was sollte das Programm stattdessen tun?"
   }
  }
 ],
 "einstiegLsg": [
  {
   "t": "ul",
   "items": [
    "a) 15.0 Euro (7.5 + 7.5 Express)",
    "b) Das Menü sollte wiederkommen, bis er „Ende“ wählt, und bei 0 kg noch einmal fragen."
   ]
  }
 ],
 "info": [
  {
   "title": "Das Menü mit do-while",
   "blocks": [
    {
     "t": "p",
     "x": {
      "e": "Ein Menü soll **mindestens einmal** erscheinen. Dann wiederholt es sich, bis man 0 tippt. Dafür gibt es **do-while**.",
      "s": "Ein Menü soll **mindestens einmal** erscheinen und sich dann so lange wiederholen, bis Herr Nowak „0 = Ende“ wählt. Dafür gibt es die fußgesteuerte Schleife `do-while`: Die Bedingung wird erst **nach** dem Durchlauf geprüft.",
      "f": "Ein Menü soll **mindestens einmal** erscheinen und sich dann so lange wiederholen, bis Herr Nowak „0 = Ende“ wählt. Dafür gibt es die fußgesteuerte Schleife `do-while`: Die Bedingung wird erst **nach** dem Durchlauf geprüft."
     }
    },
    {
     "t": "code",
     "code": "int wahl;\ndo\n{\n    System.out.println(\"1 = Sendung berechnen, 0 = Ende\");\n    wahl = sc.nextInt();\n    // …\n}\nwhile (wahl != 0);",
     "title": "Menü"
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
          "Sendung einlesen, berechnen und anzeigen"
         ],
         "else": []
        }
       ],
       "until": "wahl != 0"
      },
      "„Auf Wiedersehen.“ ausgeben"
     ],
     "title": "Menü mit do-while"
    },
    {
     "t": "box",
     "kind": "achtung",
     "x": {
      "e": "Nach `while (wahl != 0)` steht bei do-while ein Semikolon.",
      "s": "Bei `do-while` steht nach der Bedingung ein Semikolon: `while (wahl != 0);`",
      "f": "Bei `do-while` steht nach der Bedingung ein Semikolon: `while (wahl != 0);`"
     }
    }
   ]
  },
  {
   "title": "Eingaben prüfen mit while",
   "blocks": [
    {
     "t": "p",
     "x": {
      "e": "Tippt Herr Nowak 0 oder −3 kg, soll das Programm noch einmal fragen. So lange, bis die Eingabe stimmt. Dafür gibt es **while**.",
      "s": "Tippt Herr Nowak 0 oder ein negatives Gewicht ein, soll das Programm erneut fragen – so lange, bis die Eingabe gültig ist. Dafür gibt es die kopfgesteuerte Schleife `while`: Die Bedingung wird **vor** jedem Durchlauf geprüft. Ist die erste Eingabe gleich richtig, läuft die Schleife gar nicht.",
      "f": "Tippt Herr Nowak 0 oder ein negatives Gewicht ein, soll das Programm erneut fragen – so lange, bis die Eingabe gültig ist. Dafür gibt es die kopfgesteuerte Schleife `while`: Die Bedingung wird **vor** jedem Durchlauf geprüft. Ist die erste Eingabe gleich richtig, läuft die Schleife gar nicht."
     }
    },
    {
     "t": "code",
     "code": "double gewicht = sc.nextDouble();\nwhile (gewicht <= 0)\n{\n    System.out.println(\"Bitte ein Gewicht über 0 eingeben:\");\n    gewicht = sc.nextDouble();\n}"
    },
    {
     "t": "nsd",
     "body": [
      "gewicht einlesen",
      {
       "while": "gewicht <= 0",
       "body": [
        "Hinweis ausgeben",
        "gewicht erneut einlesen"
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
       "Prüfung",
       "vor dem Durchlauf (Kopf)",
       "nach dem Durchlauf (Fuß)"
      ],
      [
       "läuft …",
       "eventuell gar nicht",
       "mindestens einmal"
      ],
      [
       "typisch für",
       "Eingabe prüfen",
       "Menü"
      ]
     ]
    },
    {
     "t": "box",
     "kind": "merke",
     "x": {
      "e": "In der Schleife muss sich etwas ändern. Sonst läuft sie endlos.",
      "s": "Im Schleifenrumpf muss sich die Bedingung ändern können (hier: neue Eingabe). Sonst entsteht eine **Endlosschleife**.",
      "f": "Im Schleifenrumpf muss sich die Bedingung ändern können (hier: neue Eingabe). Sonst entsteht eine **Endlosschleife**."
     }
    },
    {
     "t": "box",
     "kind": "tipp",
     "x": {
      "e": "Kommazahlen tippen Sie im Terminal mit Komma ein: 2,5. Ganze Zahlen gehen immer.",
      "s": "Kommazahlen tippen Sie im Terminal mit Komma ein (2,5), wie auf deutschen Rechnern üblich. Ganze Zahlen wie 3 funktionieren immer.",
      "f": "Kommazahlen tippen Sie im Terminal mit Komma ein (2,5), wie auf deutschen Rechnern üblich. Ganze Zahlen wie 3 funktionieren immer."
     }
    },
    {
     "t": "anim",
     "kind": "java",
     "auto": true,
     "title": "Wie oft läuft die Schleife?",
     "files": [
      {
       "name": "Menue.java",
       "code": "import java.util.Scanner;\n\npublic class Menue\n{\n    public static void main(String[] args)\n    {\n        Scanner sc = new Scanner(System.in);\n        int wahl;\n        do\n        {\n            System.out.println(\"1 = Sendung, 0 = Ende\");\n            wahl = sc.nextInt();\n            if (wahl == 1)\n            {\n                System.out.println(\"Gewicht in kg:\");\n                double gewicht = sc.nextDouble();\n                while (gewicht <= 0)\n                {\n                    System.out.println(\"Bitte über 0:\");\n                    gewicht = sc.nextDouble();\n                }\n                System.out.println(\"Gewicht: \" + gewicht + \" kg\");\n            }\n        }\n        while (wahl != 0);\n        System.out.println(\"Ende\");\n    }\n}"
      }
     ],
     "main": "Menue",
     "input": [
      "1",
      "0",
      "3",
      "0"
     ],
     "max": 45,
     "intro": "Im Beispiel tippt jemand nacheinander **1**, **0** (falsches Gewicht), **3** und **0** (Ende)."
    },
    {
     "t": "anim",
     "kind": "bild",
     "title": "while und do-while im Vergleich",
     "szene": "<div class=\"ba-2\"><div><div><p class=\"ba-t p\">while: erst prüfen</p><div class=\"ba-b\"><div class=\"ba-z\" data-z=\"l1\">int wahl = 0;</div><div class=\"ba-z\" data-z=\"l2\">while (<span class=\"k\" data-k=\"lc\">wahl != 0</span>)</div><div class=\"ba-z kl\">{</div><div class=\"ba-z i1\" data-z=\"l4\">// Menü anzeigen</div><div class=\"ba-z i1\" data-z=\"l5\">wahl = sc.nextInt();</div><div class=\"ba-z kl\">}</div><div class=\"ba-z\" data-z=\"l7\">// weiter im Programm</div><div class=\"ba-z\"> </div></div></div>\n<div class=\"ba-o\" style=\"margin-top:10px\"><p>wahl = <span class=\"k\" data-k=\"lw\">0</span></p><p><small>Bedingung:&nbsp;</small><span class=\"k\" data-k=\"lb\">noch nicht geprüft</span></p><p><small>Das Menü erschien:&nbsp;</small><span class=\"k\" data-k=\"ln\">0-mal</span></p></div></div><div><div><p class=\"ba-t w\">do-while: erst ausführen</p><div class=\"ba-b\"><div class=\"ba-z\" data-z=\"r1\">int wahl = 0;</div><div class=\"ba-z\" data-z=\"r2\">do</div><div class=\"ba-z kl\">{</div><div class=\"ba-z i1\" data-z=\"r4\">// Menü anzeigen</div><div class=\"ba-z i1\" data-z=\"r5\">wahl = sc.nextInt();</div><div class=\"ba-z kl\">}</div><div class=\"ba-z\" data-z=\"r6\">while (<span class=\"k\" data-k=\"rc\">wahl != 0</span>);</div><div class=\"ba-z\" data-z=\"r7\">// weiter im Programm</div></div></div>\n<div class=\"ba-o\" style=\"margin-top:10px\"><p>wahl = <span class=\"k\" data-k=\"rw\">0</span></p><p><small>Bedingung:&nbsp;</small><span class=\"k\" data-k=\"rb\">noch nicht geprüft</span></p><p><small>Das Menü erschien:&nbsp;</small><span class=\"k\" data-k=\"rn\">0-mal</span></p></div></div></div>",
     "steps": [
      {
       "x": "Beide Programme beginnen mit `wahl = 0`. Links steht die Bedingung am Anfang der Schleife, rechts am Ende.",
       "z": [
        "l1",
        "r1"
       ]
      },
      {
       "x": "Links prüft Java sofort: 0 != 0 ist falsch. Rechts gibt es noch keine Prüfung, Java geht direkt in die Schleife.",
       "z": [
        "l2",
        "r2"
       ],
       "f": {
        "lc": "r",
        "lb": "r"
       },
       "t": {
        "lb": "0 != 0 → falsch"
       }
      },
      {
       "x": "Links überspringt Java die ganze Schleife. Rechts erscheint das Menü zum ersten Mal.",
       "z": [
        "l7",
        "r4"
       ],
       "f": {
        "lb": "r",
        "ln": "r",
        "rn": "g"
       },
       "t": {
        "lb": "0 != 0 → falsch",
        "rn": "1-mal"
       }
      },
      {
       "x": "Rechts tippt Herr Nowak eine 1 ein, er will eine Sendung berechnen.",
       "z": [
        "l7",
        "r5"
       ],
       "f": {
        "ln": "r",
        "rw": "w"
       },
       "t": {
        "lb": "0 != 0 → falsch",
        "rn": "1-mal",
        "rw": "1"
       }
      },
      {
       "x": "Erst jetzt prüft Java rechts die Bedingung: 1 != 0 ist wahr. Die Schleife läuft noch einmal.",
       "z": [
        "l7",
        "r6"
       ],
       "f": {
        "ln": "r",
        "rc": "g",
        "rb": "g"
       },
       "t": {
        "lb": "0 != 0 → falsch",
        "rn": "1-mal",
        "rw": "1",
        "rb": "1 != 0 → wahr"
       }
      },
      {
       "x": "Das Menü erscheint zum zweiten Mal.",
       "z": [
        "l7",
        "r4"
       ],
       "f": {
        "ln": "r",
        "rn": "g"
       },
       "t": {
        "lb": "0 != 0 → falsch",
        "rn": "2-mal",
        "rw": "1",
        "rb": "1 != 0 → wahr"
       }
      },
      {
       "x": "Herr Nowak tippt eine 0 ein, das bedeutet Ende.",
       "z": [
        "l7",
        "r5"
       ],
       "f": {
        "ln": "r",
        "rw": "w"
       },
       "t": {
        "lb": "0 != 0 → falsch",
        "rn": "2-mal",
        "rw": "0",
        "rb": "1 != 0 → wahr"
       }
      },
      {
       "x": "Java prüft wieder: 0 != 0 ist falsch. Die Schleife ist zu Ende.",
       "z": [
        "l7",
        "r6"
       ],
       "f": {
        "ln": "r",
        "rc": "r",
        "rb": "r"
       },
       "t": {
        "lb": "0 != 0 → falsch",
        "rn": "2-mal",
        "rb": "0 != 0 → falsch"
       }
      },
      {
       "x": "**while** kann ganz ausfallen, das passt zum Prüfen von Eingaben. **do-while** läuft mindestens einmal, das passt zum Menü.",
       "z": [
        "l7",
        "r7"
       ],
       "f": {
        "ln": "r",
        "rn": "g"
       },
       "t": {
        "lb": "0 != 0 → falsch",
        "rn": "2-mal",
        "rb": "0 != 0 → falsch"
       }
      }
     ],
     "quiz": {
      "2": {
       "q": "Links ist die Bedingung falsch. Wie oft erscheint das Menü links?",
       "opts": [
        "einmal",
        "gar nicht",
        "immer wieder"
       ],
       "ok": 1,
       "why": "while prüft vor dem ersten Durchlauf. Ist die Bedingung falsch, läuft die Schleife gar nicht."
      }
     }
    }
   ]
  },
  {
   "title": "Das Menüprogramm",
   "blocks": [
    {
     "t": "p",
     "x": {
      "e": "Das ganze Programm: Es liest Empfänger und Gewicht ein und benutzt die Klasse Sendung.",
      "s": "Das vollständige Programm liest Empfänger und Gewicht ein, prüft das Gewicht und nutzt die Klasse Sendung aus den letzten Lerneinheiten.",
      "f": "Das vollständige Programm liest Empfänger und Gewicht ein, prüft das Gewicht und nutzt die Klasse Sendung aus den letzten Lerneinheiten."
     }
    },
    {
     "t": "code",
     "code": "import java.util.Scanner;\n\npublic class VersandMenue\n{\n    public static void main(String[] args)\n    {\n        Scanner sc = new Scanner(System.in);\n        int wahl;\n        do\n        {\n            System.out.println(\"1 = Sendung berechnen, 0 = Ende\");\n            wahl = sc.nextInt();\n            if (wahl == 1)\n            {\n                System.out.println(\"Empfänger:\");\n                String empfaenger = sc.next();\n                System.out.println(\"Gewicht in kg:\");\n                double gewicht = sc.nextDouble();\n                while (gewicht <= 0)\n                {\n                    System.out.println(\"Bitte ein Gewicht über 0 eingeben:\");\n                    gewicht = sc.nextDouble();\n                }\n                Sendung s = new Sendung(empfaenger, gewicht, \"S\");\n                s.anzeigen();\n            }\n        }\n        while (wahl != 0);\n        System.out.println(\"Auf Wiedersehen.\");\n    }\n}",
     "title": "VersandMenue.java"
    },
    {
     "t": "out",
     "x": "1 = Sendung berechnen, 0 = Ende\n> 1\nEmpfänger:\n> Thelen\nGewicht in kg:\n> 0\nBitte ein Gewicht über 0 eingeben:\n> 3\nThelen: 3.0 kg, 7.5 Euro\n1 = Sendung berechnen, 0 = Ende\n> 0\nAuf Wiedersehen."
    }
   ]
  }
 ],
 "aufgaben": [
  {
   "id": "A1",
   "nr": "1",
   "tier": "basis",
   "title": "while oder do-while?",
   "min": 4,
   "afb": "I",
   "vh": [
    1
   ],
   "x": {
    "e": "Ziehen Sie jede Eigenschaft zur passenden Schleife.",
    "s": "Ordnen Sie die Eigenschaften der passenden Schleife zu.",
    "f": "Ordnen Sie die Eigenschaften der passenden Schleife zu."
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
       "label": "while (prüft vorher)",
       "want": [
        "läuft eventuell gar nicht",
        "typisch: Eingabe prüfen",
        "Bedingung steht im Kopf"
       ]
      },
      {
       "id": "g1",
       "label": "do-while (prüft nachher)",
       "want": [
        "läuft mindestens einmal",
        "typisch: Menü",
        "Bedingung steht im Fuß, danach ein Semikolon"
       ]
      }
     ],
     "cards": [
      {
       "id": "c0_0",
       "x": "läuft eventuell gar nicht",
       "why": "Ist die Bedingung gleich am Anfang falsch, überspringt Java den Rumpf von while."
      },
      {
       "id": "c0_1",
       "x": "typisch: Eingabe prüfen",
       "why": "Ist die erste Eingabe richtig, muss nicht nachgefragt werden."
      },
      {
       "id": "c0_2",
       "x": "Bedingung steht im Kopf",
       "why": "Bei while steht die Bedingung oben, vor dem Rumpf."
      },
      {
       "id": "c1_0",
       "x": "läuft mindestens einmal",
       "why": "do-while prüft erst am Ende. Darum läuft der Rumpf immer mindestens einmal."
      },
      {
       "id": "c1_1",
       "x": "typisch: Menü",
       "why": "Ein Menü soll immer mindestens einmal erscheinen."
      },
      {
       "id": "c1_2",
       "x": "Bedingung steht im Fuß, danach ein Semikolon",
       "why": "Bei do-while steht while (…); unten."
      }
     ]
    }
   ],
   "tips": [
    "Stellen Sie sich vor, die Bedingung ist schon beim ersten Mal falsch. Welche Schleife läuft trotzdem einmal?",
    "do-while läuft mindestens einmal, darum passt es zum Menü. Was gilt dann für while?",
    "Vier Karten sind klar. Wo steht bei welcher Schleife die Bedingung – oben oder unten?"
   ],
   "solution": [
    {
     "t": "ul",
     "items": [
      "while: läuft eventuell gar nicht, Eingabe prüfen, Bedingung im Kopf",
      "do-while: mindestens einmal, Menü, Bedingung im Fuß mit Semikolon"
     ]
    }
   ]
  },
  {
   "id": "A2",
   "nr": "2",
   "tier": "basis",
   "title": "Die Eingabeprüfung zusammensetzen",
   "min": 5,
   "afb": "I",
   "vh": [
    3
   ],
   "x": {
    "e": "Bauen Sie die Prüfung: Das Programm fragt so lange, bis das Gewicht über 0 ist. Drei Bausteine passen nicht.",
    "s": "Setzen Sie die Eingabeprüfung zusammen: Das Programm fragt so lange nach, bis das Gewicht größer als 0 ist. Drei Bausteine sind Ablenker.",
    "f": "Setzen Sie die Eingabeprüfung zusammen: Das Programm fragt so lange nach, bis das Gewicht größer als 0 ist. Drei Bausteine sind Ablenker."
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
       "label": "Ausschnitt aus main",
       "want": [
        "double gewicht = sc.nextDouble();",
        "while (gewicht <= 0)",
        "{",
        "    System.out.println(\"Bitte ein Gewicht über 0 eingeben:\");",
        "    gewicht = sc.nextDouble();",
        "}"
       ],
       "ord": true,
       "ph": "Bausteine hierher ziehen"
      }
     ],
     "cards": [
      {
       "id": "p0",
       "x": "double gewicht = sc.nextDouble();"
      },
      {
       "id": "p1",
       "x": "while (gewicht <= 0)"
      },
      {
       "id": "p2",
       "x": "{"
      },
      {
       "id": "p3",
       "x": "    System.out.println(\"Bitte ein Gewicht über 0 eingeben:\");"
      },
      {
       "id": "p4",
       "x": "    gewicht = sc.nextDouble();"
      },
      {
       "id": "p5",
       "x": "}"
      },
      {
       "id": "d0",
       "x": "while (gewicht > 0)",
       "why": "Die Schleife soll laufen, solange die Eingabe ungültig ist – also bei gewicht <= 0."
      },
      {
       "id": "d1",
       "x": "if (gewicht <= 0)",
       "why": "if fragt nur einmal nach. Wer zweimal falsch tippt, kommt trotzdem durch."
      },
      {
       "id": "d2",
       "x": "while (gewicht <= 0);",
       "why": "Mit Semikolon nach while gehört der Rumpf nicht mehr zur Schleife: Endlosschleife."
      }
     ]
    }
   ],
   "tips": [
    "Erst einlesen, dann prüfen: Solange die Eingabe ungültig ist, Hinweis ausgeben und neu einlesen.",
    [
     {
      "t": "p",
      "x": "Das Gerüst:"
     },
     {
      "t": "code",
      "code": "double gewicht = sc.nextDouble();\nwhile (___)\n{\n    System.out.println(___);\n    ___\n}"
     }
    ],
    [
     {
      "t": "p",
      "x": "Fast fertig. Welche Bedingung beschreibt eine ungültige Eingabe?"
     },
     {
      "t": "code",
      "code": "double gewicht = sc.nextDouble();\nwhile (___)\n{\n    System.out.println(\"Bitte ein Gewicht über 0 eingeben:\");\n    gewicht = sc.nextDouble();\n}"
     }
    ]
   ],
   "solution": [
    {
     "t": "code",
     "code": "double gewicht = sc.nextDouble();\nwhile (gewicht <= 0)\n{\n    System.out.println(\"Bitte ein Gewicht über 0 eingeben:\");\n    gewicht = sc.nextDouble();\n}"
    }
   ]
  },
  {
   "id": "A3",
   "nr": "3",
   "tier": "basis",
   "title": "Das Menü programmieren",
   "min": 10,
   "afb": "I",
   "vh": [
    3
   ],
   "pc": true,
   "produkt": true,
   "x": {
    "e": "Schreiben Sie `VersandMenue` aus der Information. Starten Sie es mit **▶ Ausführen** und probieren Sie: 1, Thelen, 0, 3, dann 0.",
    "s": "Schreiben Sie die Klasse `VersandMenue` aus der Information. Starten Sie main mit **▶ Ausführen** und spielen Sie den Testlauf durch: 1, Thelen, 0 (wird abgelehnt), 3, dann 0 für Ende.",
    "f": "Schreiben Sie die Klasse `VersandMenue` aus der Information. Starten Sie main mit **▶ Ausführen** und spielen Sie den Testlauf durch: 1, Thelen, 0 (wird abgelehnt), 3, dann 0 für Ende."
   },
   "items": [
    {
     "id": "c",
     "type": "code",
     "q": "Ihre Klasse VersandMenue:",
     "starter": "",
     "checks": [
      {
       "re": "import\\s+java\\.util\\.Scanner\\s*;",
       "ok": "Scanner importiert",
       "bad": "import java.util.Scanner;",
       "tip": {
        "e": "Der import für den Scanner fehlt. Er steht ganz oben, vor der Klasse.",
        "s": "Der Scanner ist noch nicht importiert. Die import-Zeile steht ganz oben, vor der Klasse."
       }
      },
      {
       "re": "\\bdo\\s*\\{",
       "ok": "do-Schleife",
       "bad": "do { … }",
       "tip": {
        "e": "Die Schleife für das Menü fehlt. Das Menü soll mindestens einmal kommen. Dafür gibt es die do-while-Schleife.",
        "s": "Die Menüschleife fehlt. Das Menü soll mindestens einmal erscheinen. Dafür brauchen Sie eine Schleife mit der Prüfung am Ende."
       }
      },
      {
       "re": "while\\s*\\(\\s*wahl\\s*!=\\s*0\\s*\\)\\s*;",
       "ok": "Fußbedingung mit Semikolon",
       "bad": "while (wahl != 0);",
       "tip": {
        "e": "Die Bedingung am Ende der Menüschleife fehlt oder stimmt nicht. Das Menü läuft, bis jemand 0 wählt. Hinter der Bedingung steht ein Semikolon.",
        "s": "Die Bedingung am Ende der Menüschleife fehlt oder passt nicht. Das Menü läuft, solange nicht 0 gewählt wurde. Vergessen Sie das Semikolon hinter der Bedingung nicht."
       }
      },
      {
       "re": "while\\s*\\(\\s*gewicht\\s*<=\\s*0\\s*\\)\\s*\\{",
       "ok": "Eingabeprüfung mit while",
       "bad": "while (gewicht <= 0) { … }",
       "tip": {
        "e": "Die Prüfung der Eingabe fehlt. Ist das Gewicht 0 oder kleiner, fragt das Programm noch einmal.",
        "s": "Die Eingabeprüfung fehlt. Solange das Gewicht 0 oder kleiner ist, fragt das Programm erneut nach."
       }
      },
      {
       "re": "new\\s+Sendung\\s*\\(",
       "ok": "Sendung wird erzeugt",
       "bad": "Sendung s = new Sendung(empfaenger, gewicht, \"S\");",
       "tip": {
        "e": "Aus den Eingaben wird noch keine Sendung erzeugt.",
        "s": "Aus den Eingaben wird noch kein Objekt der Klasse Sendung erzeugt."
       }
      }
     ],
     "fb": [
      [
       "while\\s*\\(\\s*wahl\\s*!=\\s*0\\s*\\)\\s*\\n",
       "Nach while (wahl != 0) fehlt bei do-while das Semikolon."
      ],
      [
       "while\\s*\\(\\s*gewicht\\s*<=\\s*0\\s*\\)\\s*;",
       "Kein Semikolon nach while (gewicht <= 0) – sonst Endlosschleife."
      ],
      [
       "if\\s*\\(\\s*gewicht\\s*<=\\s*0\\s*\\)",
       "if fragt nur einmal nach. Für eine echte Prüfung brauchen Sie while."
      ]
     ]
    },
    {
     "id": "d",
     "type": "probe",
     "q": "ByteBach spielt den Testlauf mit Ihrem Programm durch:",
     "tests": [
      {
       "t": "Testlauf 1, Thelen, 0, 3, 0: 0 kg wird abgelehnt und neu abgefragt.",
       "main": "VersandMenue",
       "input": [
        "1",
        "Thelen",
        "0",
        "3",
        "0"
       ],
       "re": "[Üü]ber 0|größer|mehr als 0"
      },
      {
       "t": "3 kg ergibt 7.5 Euro.",
       "main": "VersandMenue",
       "input": [
        "1",
        "Thelen",
        "3",
        "0"
       ],
       "re": "7[.,]5"
      },
      {
       "t": "0 im Menü beendet das Programm.",
       "main": "VersandMenue",
       "input": [
        "0"
       ],
       "re": "\\S"
      }
     ]
    }
   ],
   "tips": [
    "Das Programm steht in der Information. Achten Sie auf import, die zwei Schleifen und das Semikolon nach do-while.",
    [
     {
      "t": "p",
      "x": "Das Gerüst von main:"
     },
     {
      "t": "code",
      "code": "Scanner sc = new Scanner(System.in);\nint wahl;\ndo\n{\n    System.out.println(\"1 = Sendung berechnen, 0 = Ende\");\n    wahl = sc.nextInt();\n    if (wahl == 1)\n    {\n        // Empfänger und Gewicht einlesen, Gewicht prüfen\n        // Sendung erzeugen und anzeigen\n    }\n}\nwhile (___);"
     }
    ],
    [
     {
      "t": "p",
      "x": "Menü und Einlesen stehen. Es fehlt die Eingabeprüfung:"
     },
     {
      "t": "code",
      "code": "double gewicht = sc.nextDouble();\nwhile (___)\n{\n    …\n}"
     }
    ]
   ],
   "tip3s": [
    {
     "t": "p",
     "x": "Menü, Einlesen und Ausgabe stehen. Ergänzen Sie die Bedingung der do-while-Schleife: Wann soll das Menü wiederkommen?"
    }
   ],
   "solution": [
    {
     "t": "code",
     "code": "import java.util.Scanner;\n\npublic class VersandMenue\n{\n    public static void main(String[] args)\n    {\n        Scanner sc = new Scanner(System.in);\n        int wahl;\n        do\n        {\n            System.out.println(\"1 = Sendung berechnen, 0 = Ende\");\n            wahl = sc.nextInt();\n            if (wahl == 1)\n            {\n                System.out.println(\"Empfänger:\");\n                String empfaenger = sc.next();\n                System.out.println(\"Gewicht in kg:\");\n                double gewicht = sc.nextDouble();\n                while (gewicht <= 0)\n                {\n                    System.out.println(\"Bitte ein Gewicht über 0 eingeben:\");\n                    gewicht = sc.nextDouble();\n                }\n                Sendung s = new Sendung(empfaenger, gewicht, \"S\");\n                s.anzeigen();\n            }\n        }\n        while (wahl != 0);\n        System.out.println(\"Auf Wiedersehen.\");\n    }\n}"
    }
   ]
  },
  {
   "id": "A4",
   "nr": "4",
   "tier": "standard",
   "title": "Die Eingabeprüfung verfolgen",
   "min": 6,
   "afb": "II",
   "vh": [
    1
   ],
   "x": {
    "e": "Herr Nowak tippt nacheinander −2, 0 und 3. Füllen Sie die Tabelle aus.",
    "s": "Herr Nowak gibt nacheinander −2, 0 und 3 ein. Verfolgen Sie die while-Schleife.",
    "f": "Herr Nowak gibt nacheinander −2, 0 und 3 ein. Verfolgen Sie die while-Schleife."
   },
   "items": [
    {
     "id": "a",
     "type": "trace",
     "head": [
      "Eingabe",
      "gewicht <= 0",
      "Schleife läuft weiter? (ja/nein)"
     ],
     "rows": [
      [
       "-2",
       "true",
       "ja"
      ],
      [
       "0",
       "true",
       "ja"
      ],
      [
       "3",
       "false",
       "nein"
      ]
     ]
    },
    {
     "id": "b",
     "type": "field",
     "lbl": "b",
     "q": "Wie oft erscheint „Bitte ein Gewicht über 0 eingeben:“?",
     "accept": [
      "2",
      "zwei",
      "2-mal",
      "2 mal"
     ],
     "fb": [
      [
       "^\\s*3",
       "Nach der Eingabe 3 ist die Bedingung falsch. Der Hinweis erscheint nur nach −2 und 0."
      ]
     ]
    }
   ],
   "tips": [
    "Setzen Sie jede Eingabe in `gewicht <= 0` ein. Ist sie true, läuft die Schleife noch einmal.",
    "−2 → true → ja. 0 → true → ja. Und 3?",
    "Die Tabelle ist klar. Für b): Der Hinweis erscheint bei jedem Durchlauf des Rumpfs – wie oft lief er?"
   ],
   "solution": [
    {
     "t": "table",
     "head": [
      "Eingabe",
      "gewicht <= 0",
      "weiter?"
     ],
     "rows": [
      [
       "−2",
       "true",
       "ja"
      ],
      [
       "0",
       "true",
       "ja"
      ],
      [
       "3",
       "false",
       "nein"
      ]
     ]
    },
    {
     "t": "p",
     "x": "b) zweimal"
    }
   ]
  },
  {
   "id": "A5",
   "nr": "5",
   "tier": "standard",
   "title": "Fehlersuche: das Menü hängt",
   "min": 6,
   "afb": "II",
   "vh": [
    4
   ],
   "x": {
    "e": "Das Menü hört nicht mehr auf. Klicken Sie die Zeilen mit Fehlern an.",
    "s": "Das Menü reagiert nicht richtig. Finden Sie die drei Fehler.",
    "f": "Das Menü reagiert nicht richtig. Finden Sie die drei Fehler."
   },
   "items": [
    {
     "id": "a",
     "type": "bugs",
     "lines": [
      "int wahl = sc.nextInt();",
      "do",
      "{",
      "    System.out.println(\"1 = Sendung berechnen, 0 = Ende\");",
      "    // … Sendung berechnen …",
      "}",
      "while (wahl != 0)",
      "double gewicht = sc.nextDouble();",
      "while (gewicht <= 0);",
      "{",
      "    gewicht = sc.nextDouble();",
      "}"
     ],
     "errors": {
      "7": "Nach while (wahl != 0) fehlt bei do-while das Semikolon.",
      "9": "Kein Semikolon nach while (gewicht <= 0) – sonst läuft eine leere Schleife endlos.",
      "1|5": "wahl wird nur einmal vor der Schleife eingelesen. In der Schleife fehlt wahl = sc.nextInt(); – sonst ändert sich wahl nie."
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
    "Eine Schleife endet nur, wenn sich in ihr die Bedingung ändern kann. Und achten Sie auf Semikolons.",
    "Ein Fehler steckt in Zeile 7, einer in Zeile 9. Wo wird wahl eingelesen?",
    "Zwei Fehler haben Sie mit Tipp 2. Wird wahl innerhalb der do-Schleife neu eingelesen?"
   ],
   "solution": [
    {
     "t": "ul",
     "items": [
      "Zeile 1/5: `wahl = sc.nextInt();` gehört in die Schleife",
      "Zeile 7: `while (wahl != 0);`",
      "Zeile 9: `while (gewicht <= 0)` ohne Semikolon"
     ]
    }
   ]
  },
  {
   "id": "A6",
   "nr": "6",
   "tier": "standard",
   "title": "Tagesbilanz für Herrn Nowak",
   "min": 12,
   "afb": "II",
   "vh": [
    3
   ],
   "pc": true,
   "produkt": true,
   "x": {
    "e": "Herr Nowak will am Ende sehen: Wie viele Sendungen? Wie viel Euro? Erweitern Sie das Menü. Ausgabe am Ende zum Beispiel: `Heute: 2 Sendungen, 12.0 Euro`",
    "s": "Erweitern Sie VersandMenue um eine Tagesbilanz: Zählen Sie die berechneten Sendungen und addieren Sie die Kosten. Nach „Ende“ erscheint zum Beispiel `Heute: 2 Sendungen, 12.0 Euro`.",
    "f": "Erweitern Sie VersandMenue um eine Tagesbilanz: Zählen Sie die berechneten Sendungen und addieren Sie die Kosten. Nach „Ende“ erscheint zum Beispiel `Heute: 2 Sendungen, 12.0 Euro`."
   },
   "items": [
    {
     "id": "c",
     "type": "code",
     "q": "Ihre Klasse VersandMenue:",
     "starter": "",
     "checks": [
      {
       "re": "int\\s+anzahl\\s*=\\s*0\\s*;",
       "ok": "Zähler anzahl startet bei 0",
       "bad": "int anzahl = 0; vor der Schleife",
       "tip": {
        "e": "Der Zähler anzahl fehlt. Legen Sie ihn vor der Schleife an. Er ist eine ganze Zahl und beginnt bei 0.",
        "s": "Der Zähler anzahl fehlt. Legen Sie ihn vor der Schleife als ganze Zahl mit dem Startwert 0 an."
       }
      },
      {
       "re": "double\\s+summe\\s*=\\s*0(\\.0)?\\s*;",
       "ok": "summe startet bei 0",
       "bad": "double summe = 0; vor der Schleife",
       "tip": {
        "e": "Die Summe fehlt. Legen Sie sie vor der Schleife an. Sie ist eine Kommazahl und beginnt bei 0.",
        "s": "Die Summe fehlt. Legen Sie sie vor der Schleife als Kommazahl mit dem Startwert 0 an."
       }
      },
      {
       "re": "anzahl\\s*(\\+\\+|=\\s*anzahl\\s*\\+\\s*1|\\+=\\s*1)",
       "ok": "Zähler wird erhöht",
       "bad": "anzahl++;",
       "tip": {
        "e": "Der Zähler wird noch nicht größer. Nach jeder Sendung kommt 1 dazu.",
        "s": "Der Zähler wird noch nicht erhöht. Nach jeder berechneten Sendung kommt 1 dazu."
       }
      },
      {
       "re": "summe\\s*(=\\s*summe\\s*\\+|\\+=)\\s*\\w+\\.berechneKosten\\s*\\(\\s*\\)",
       "ok": "Kosten werden addiert",
       "bad": "summe = summe + s.berechneKosten();",
       "tip": {
        "e": "Die Kosten werden noch nicht addiert. Nach jeder Sendung kommen ihre Kosten zur Summe dazu.",
        "s": "Die Kosten werden noch nicht addiert. Nach jeder Sendung kommen ihre Kosten zur Summe dazu."
       }
      },
      {
       "re": "Heute:",
       "ok": "Bilanz wird ausgegeben",
       "bad": "System.out.println(\"Heute: \" + anzahl + \" Sendungen, \" + summe + \" Euro\");",
       "tip": {
        "e": "Die Tagesbilanz fehlt noch. Nach der Schleife kommt eine Zeile wie im Beispiel der Aufgabe.",
        "s": "Die Tagesbilanz wird noch nicht ausgegeben. Nach der Schleife erscheint eine Zeile wie im Beispiel der Aufgabe."
       }
      }
     ],
     "fb": [
      [
       "do\\s*\\{\\s*\\n?\\s*int\\s+anzahl\\s*=\\s*0",
       "Steht int anzahl = 0; in der Schleife, beginnt der Zähler jedes Mal neu. Er gehört vor die Schleife."
      ]
     ],
     "out": "…\nAuf Wiedersehen.\nHeute: 2 Sendungen, 12.0 Euro"
    }
   ],
   "tips": [
    "Zwei Variablen vor der Schleife anlegen (Zähler und Summe). In der Schleife nach jeder Sendung erhöhen. Nach der Schleife ausgeben.",
    [
     {
      "t": "p",
      "x": "Das Gerüst:"
     },
     {
      "t": "code",
      "code": "int anzahl = 0;\ndouble summe = 0;\ndo\n{\n    …\n    Sendung s = new Sendung(empfaenger, gewicht, \"S\");\n    s.anzeigen();\n    anzahl = ___;\n    summe = ___;\n    …\n}\nwhile (wahl != 0);\nSystem.out.println(\"Heute: \" + ___ + \" Sendungen, \" + ___ + \" Euro\");"
     }
    ],
    [
     {
      "t": "p",
      "x": "Fast fertig. Wie kommen die Kosten der Sendung in die Summe?"
     },
     {
      "t": "code",
      "code": "anzahl = anzahl + 1;\nsumme = summe + ___;"
     }
    ]
   ],
   "tip3s": [
    {
     "t": "p",
     "x": "Zähler und Summe sind angelegt und werden ausgegeben. Erhöhen Sie in der Schleife den Zähler um 1 und addieren Sie die Kosten der aktuellen Sendung."
    }
   ],
   "solution": [
    {
     "t": "code",
     "code": "int anzahl = 0;\ndouble summe = 0;\n// … im if-Zweig nach s.anzeigen();\nanzahl = anzahl + 1;\nsumme = summe + s.berechneKosten();\n// … nach der Schleife:\nSystem.out.println(\"Heute: \" + anzahl + \" Sendungen, \" + summe + \" Euro\");"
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
    2,
    3
   ],
   "pc": true,
   "x": {
    "e": "Nach drei falschen Eingaben soll das Programm abbrechen: „Zu viele Fehlversuche.“ Erweitern Sie die Eingabeprüfung.",
    "s": "Nach drei ungültigen Eingaben soll die Prüfung abbrechen und „Zu viele Fehlversuche.“ melden. Erweitern Sie die while-Schleife um einen Zähler.",
    "f": "Nach drei ungültigen Eingaben soll die Prüfung abbrechen und „Zu viele Fehlversuche.“ melden. Erweitern Sie die while-Schleife um einen Zähler."
   },
   "items": [
    {
     "id": "c",
     "type": "code",
     "q": "Ihre Eingabeprüfung:",
     "starter": "",
     "checks": [
      {
       "re": "int\\s+versuche\\s*=\\s*[01]\\s*;",
       "ok": "Zähler versuche",
       "bad": "int versuche = 1;",
       "tip": {
        "e": "Der Zähler versuche fehlt. Legen Sie ihn vor der Schleife an.",
        "s": "Der Zähler versuche fehlt. Legen Sie ihn vor der Schleife als ganze Zahl an."
       }
      },
      {
       "re": "while\\s*\\([^)]*gewicht\\s*<=\\s*0[^)]*&&[^)]*versuche|while\\s*\\([^)]*versuche[^)]*&&[^)]*gewicht\\s*<=\\s*0",
       "ok": "zwei Bedingungen mit &&",
       "bad": "while (gewicht <= 0 && versuche < 3)",
       "tip": {
        "e": "Die Schleife prüft noch nicht beides. Sie läuft nur, solange die Eingabe falsch ist und noch Versuche übrig sind.",
        "s": "Die Schleifenbedingung prüft noch nicht beides. Wiederholen Sie nur, solange die Eingabe ungültig ist und noch Versuche übrig sind."
       }
      },
      {
       "re": "versuche\\s*(\\+\\+|=\\s*versuche\\s*\\+\\s*1|\\+=\\s*1)",
       "ok": "Zähler wird erhöht",
       "bad": "versuche++;",
       "tip": {
        "e": "Der Zähler wird in der Schleife noch nicht größer.",
        "s": "Der Zähler versuche wird in der Schleife noch nicht erhöht."
       }
      },
      {
       "re": "Zu viele Fehlversuche",
       "ok": "Meldung",
       "bad": "System.out.println(\"Zu viele Fehlversuche.\");",
       "tip": {
        "e": "Die Meldung nach drei Fehlversuchen fehlt noch. Den Text finden Sie in der Aufgabe.",
        "s": "Nach drei ungültigen Eingaben fehlt noch die Meldung aus der Aufgabe."
       }
      }
     ],
     "fb": [
      [
       "\\|\\|",
       "Mit || läuft die Schleife weiter, solange eine Bedingung stimmt – also auch nach drei Versuchen. Nutzen Sie &&."
      ]
     ]
    }
   ],
   "tips": [
    "Die Schleife soll laufen, solange die Eingabe ungültig ist UND noch Versuche übrig sind.",
    [
     {
      "t": "code",
      "code": "int versuche = 1;\ndouble gewicht = sc.nextDouble();\nwhile (gewicht <= 0 && ___)\n{\n    …\n    versuche = ___;\n}\nif (gewicht <= 0)\n{\n    System.out.println(\"Zu viele Fehlversuche.\");\n}"
     }
    ],
    [
     {
      "t": "p",
      "x": "Nur die Bedingung fehlt noch:"
     },
     {
      "t": "code",
      "code": "while (gewicht <= 0 && versuche ___ 3)"
     }
    ]
   ],
   "solution": [
    {
     "t": "code",
     "code": "int versuche = 1;\ndouble gewicht = sc.nextDouble();\nwhile (gewicht <= 0 && versuche < 3)\n{\n    System.out.println(\"Bitte ein Gewicht über 0 eingeben:\");\n    gewicht = sc.nextDouble();\n    versuche = versuche + 1;\n}\nif (gewicht <= 0)\n{\n    System.out.println(\"Zu viele Fehlversuche.\");\n}"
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
    1,
    2
   ],
   "x": {
    "e": "Welche Schleife endet? Begründen Sie.",
    "s": "Entscheiden Sie für jede Schleife, ob sie endet, und begründen Sie.",
    "f": "Entscheiden Sie für jede Schleife, ob sie endet, und begründen Sie."
   },
   "blocks": [
    {
     "t": "code",
     "code": "// (1)\nint i = 0;\nwhile (i < 3)\n{\n    System.out.println(i);\n}\n\n// (2)\nint k = 5;\ndo\n{\n    k = k - 2;\n}\nwhile (k > 0);"
    }
   ],
   "items": [
    {
     "id": "a",
     "type": "mc",
     "lbl": "a",
     "q": "Welche Aussage stimmt?",
     "opts": [
      "(1) läuft endlos, (2) endet.",
      "Beide enden.",
      "(1) endet, (2) läuft endlos.",
      "Beide laufen endlos."
     ],
     "a": [
      0
     ],
     "why": [
      null,
      "In (1) ändert sich i nie. i < 3 bleibt immer wahr.",
      "In (1) ändert sich i nie, in (2) wird k kleiner: 3, 1, −1.",
      "In (2) wird k bei jedem Durchlauf kleiner und ist irgendwann nicht mehr > 0."
     ]
    },
    {
     "id": "b",
     "type": "open",
     "lbl": "b",
     "q": "Wie reparieren Sie Schleife (1)?"
    }
   ],
   "tips": [
    "Fragen Sie bei jeder Schleife: Ändert sich im Rumpf etwas, das in der Bedingung vorkommt?",
    "In (2) wird k bei jedem Durchlauf um 2 kleiner: 5 → 3 → 1 → … Was passiert mit i in (1)?",
    "(1) läuft endlos, weil i immer 0 bleibt. Welche Anweisung fehlt im Rumpf?"
   ],
   "solution": [
    {
     "t": "p",
     "x": "a) (1) läuft endlos, (2) endet (k: 3, 1, −1)."
    },
    {
     "t": "p",
     "x": "b) Im Rumpf `i = i + 1;` ergänzen."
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
   "expl": "do-while prüft erst am Ende."
  },
  {
   "type": "mc",
   "q": "Was steht hinter der Bedingung von do-while?",
   "opts": [
    "ein Semikolon",
    "eine geschweifte Klammer",
    "nichts",
    "ein Doppelpunkt"
   ],
   "a": [
    0
   ],
   "expl": "while (wahl != 0);"
  },
  {
   "type": "mc",
   "q": "Wann endet `while (gewicht <= 0)`?",
   "opts": [
    "wenn gewicht größer als 0 ist",
    "wenn gewicht 0 ist",
    "nie",
    "nach einem Durchlauf"
   ],
   "a": [
    0
   ],
   "expl": "Die Schleife läuft, solange die Bedingung wahr ist."
  },
  {
   "type": "mc",
   "q": "Warum entsteht eine Endlosschleife?",
   "opts": [
    "Im Rumpf ändert sich nichts an der Bedingung.",
    "Die Bedingung ist falsch.",
    "Es fehlt ein import.",
    "Die Schleife hat zu wenig Zeilen."
   ],
   "a": [
    0
   ],
   "expl": "Die Bedingung bleibt immer wahr."
  }
 ],
 "reflexion": {
  "q": "Warum passt do-while zum Menü und while zur Eingabeprüfung?",
  "a": "Das Menü soll mindestens einmal erscheinen, darum prüft man am Ende. Die Eingabeprüfung soll nur nachfragen, wenn die erste Eingabe falsch war, darum prüft man vorher."
 },
 "eigen": true,
 "bild": {
  "id": "IMG-12.1-E12-01",
  "alt": "Ein Karussell, auf dem Rechnungsblätter nacheinander an einem Stempel vorbeifahren.",
  "prompt": "Flache Vektor-Illustration im freundlichen Lehrbuchstil, Pastellfarben (Gelb #FFF1A8, Hellblau #CFE3FF, Mintgrün #D3F2D9, Rosa #FFD6E2) mit Akzenten in Dunkelblau #2B3A8F, klare dunkle Konturen, leicht verspielt, heller Hintergrund (#FBFAF6). Ort: das helle Büro der wheresoft GmbH, eines kleinen Softwarehauses. Personen jugendlich bis jung erwachsen, divers, freundlich. Motiv: Ein Karussell, auf dem Rechnungsblätter nacheinander an einem Stempel vorbeifahren. Neben dem Karussell ein Zählwerk mit Punkten statt Ziffern (Wiederholung). Kein Text, keine Buchstaben, keine Ziffern, keine Logos im Bild.",
  "format": "16:9, mindestens 1600 × 900 Pixel"
 }
};
