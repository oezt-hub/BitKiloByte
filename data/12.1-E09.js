/* 12.1-E09 (erzeugt mit tools/reihen/r2.js) */
window.CONTENT = window.CONTENT || {};
window.CONTENT["12.1-E09"] = {
 "situation": "Bei Blumenhaus Thelen steht das Konto im Minus.",
 "ziel": {
  "e": "Am Ende der Lerneinheit können Sie Attribute mit private schützen. Sie können Getter schreiben. Und Sie können eine Methode schreiben, die falsche Werte ablehnt.",
  "s": "Am Ende der Lerneinheit können Sie Attribute kapseln, Getter und Setter schreiben und Methoden so bauen, dass sie unzulässige Werte ablehnen."
 },
 "ichkann": [
  "Ich kann erklären, warum Attribute `private` sind.",
  "Ich kann einen Getter schreiben: `getPunkte()`.",
  "Ich kann eine Methode schreiben, die zu hohe Werte ablehnt."
 ],
 "begriffe": [
  "Datenkapselung",
  "Getter",
  "Setter",
  "private"
 ],
 "bild": {
  "id": "IMG-12.1-E09-01",
  "alt": "Eine Rechnung liegt in einem gläsernen Tresor. Der direkte Griff durch das Glas ist gesperrt, am Schalter daneben wird der Betrag ordnungsgemäß geändert.",
  "cap": "Die Punkte sollen sicher sein, auch vor einer schnellen „Reparatur“.",
  "prompt": "Flache Vektor-Illustration im freundlichen Lehrbuchstil, Pastellfarben (Gelb #FFF1A8, Hellblau #CFE3FF, Mintgrün #D3F2D9, Rosa #FFD6E2), klare dunkle Konturen, leicht verspielt, heller Hintergrund (#FBFAF6). Motiv: In der Mitte steht ein gläserner Tresor, in dem ein Blatt Papier mit angedeuteten Zeilen liegt (eine Rechnung, ohne lesbaren Text). Links versucht eine Person, mit einem langen Greifarm direkt durch das Glas an das Papier zu kommen; ein rundes rotes Verbotssymbol ohne Schrift zeigt, dass das nicht geht. Rechts am Tresor ist ein kleiner Bankschalter mit Fenster. Dort reicht eine freundliche Mitarbeiterin einer Bäckerin mit Schürze und Brötchenkorb ein Formular. Personen divers dargestellt. WICHTIG: keinerlei Text, Buchstaben, Zahlen oder Logos im Bild. Querformat 16:9."
 },
 "einstieg": [
  {
   "id": "a",
   "type": "mc",
   "lbl": "a",
   "q": {
    "e": "Was liefert `k1.berechneWert()` bei 340 Punkten?",
    "s": "Welchen Wert liefert `k1.berechneWert()` bei einem Konto mit 340 Punkten?",
    "f": "Welchen Wert liefert `k1.berechneWert()` bei einem Konto mit 340 Punkten?"
   },
   "opts": [
    "34.0",
    "340",
    "3.4",
    "nichts"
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
    "e": "Blumenhaus Thelen hatte 120 Punkte und hat 300 eingelöst. Was steht jetzt im Konto? Was hätte passieren sollen?",
    "s": "Blumenhaus Thelen hatte 120 Punkte und hat 300 Punkte eingelöst. Welcher Kontostand entsteht, und was hätte das Programm tun sollen?",
    "f": "Blumenhaus Thelen hatte 120 Punkte und hat 300 Punkte eingelöst. Welcher Kontostand entsteht, und was hätte das Programm tun sollen?"
   }
  }
 ],
 "einstiegLsg": [
  {
   "t": "ul",
   "items": [
    "a) 34.0",
    "b) −180 Punkte. Das Programm hätte das Einlösen ablehnen sollen."
   ]
  }
 ],
 "info": [
  {
   "title": "Datenkapselung: private schützt die Attribute",
   "blocks": [
    {
     "t": "p",
     "x": {
      "e": "Bis jetzt kann man einfach `k3.punkte = -180;` schreiben – wenn das Attribut nicht geschützt ist. Mit **private** darf nur die eigene Klasse das Attribut ändern.",
      "s": "Ist ein Attribut nicht geschützt, kann jedes Programm `k3.punkte = -180;` schreiben – und niemand prüft den Wert. Mit **private** darf nur die eigene Klasse auf das Attribut zugreifen. Andere Klassen müssen Methoden benutzen.",
      "f": "Ist ein Attribut nicht geschützt, kann jedes Programm `k3.punkte = -180;` schreiben – und niemand prüft den Wert. Mit **private** darf nur die eigene Klasse auf das Attribut zugreifen. Andere Klassen müssen Methoden benutzen."
     }
    },
    {
     "t": "code",
     "code": "Bonuskonto k3 = new Bonuskonto(\"Blumenhaus Thelen\", 120);\nk3.punkte = -180;",
     "title": "in BonusTest – geht nicht mehr"
    },
    {
     "t": "out",
     "x": "error: punkte has private access in Bonuskonto"
    },
    {
     "t": "box",
     "kind": "merke",
     "x": {
      "e": "**Datenkapselung**: Attribute sind private. Von außen geht es nur über Methoden. Die Methoden prüfen die Werte.",
      "s": "**Datenkapselung** heißt: Attribute sind `private`, der Zugriff von außen läuft nur über Methoden. So kann die Klasse selbst entscheiden, welche Werte sie annimmt.",
      "f": "**Datenkapselung** heißt: Attribute sind `private`, der Zugriff von außen läuft nur über Methoden. So kann die Klasse selbst entscheiden, welche Werte sie annimmt."
     }
    },
    {
     "t": "anim",
     "kind": "mal",
     "title": "Der direkte Griff und der Weg über den Schalter",
     "szene": "<svg viewBox=\"0 0 1920 1080\" role=\"img\" aria-label=\"Ein Glaskasten mit einem Beleg darin. Links greift jemand mit einer Zange danach, rechts bedient eine Person am Schalter.\"><g class=\"ma-bild\"><image href=\"img/IMG-12.1-E09-01.webp\" width=\"1920\" height=\"1080\"/></g><circle class=\"ma-glut\" data-k=\"stopp\" data-h cx=\"729\" cy=\"487\" r=\"108\" style=\"stroke:#a83232\"/><g class=\"ma-s\" data-k=\"p120\" data-h><rect x=\"807\" y=\"488.5\" width=\"296\" height=\"63\" rx=\"12\"/><text x=\"955\" y=\"522\" font-size=\"36\">punkte = 120</text></g><g class=\"ma-s\" data-k=\"p170\" data-h><rect x=\"807\" y=\"488.5\" width=\"296\" height=\"63\" rx=\"12\"/><text x=\"955\" y=\"522\" font-size=\"36\">punkte = 170</text></g><g class=\"ma-s\" data-k=\"priv\" data-h><rect x=\"606\" y=\"818.5\" width=\"448\" height=\"63\" rx=\"12\"/><text x=\"830\" y=\"852\" font-size=\"36\">private int punkte;</text></g><g data-s=\"griff\" data-c=\"400 250\"><g class=\"ma-s r\"><g><rect x=\"209\" y=\"220\" width=\"382\" height=\"60\" rx=\"12\"/><text x=\"400\" y=\"252\" font-size=\"34\">k3.punkte = -180;</text></g></g></g><g data-s=\"ruf\" data-c=\"1640 265\"><g class=\"ma-s g\"><g><rect x=\"1418.5\" y=\"235\" width=\"443\" height=\"60\" rx=\"12\"/><text x=\"1640\" y=\"267\" font-size=\"34\">k3.gutschreiben(50);</text></g></g></g></svg>",
     "steps": [
      {
       "x": "Im Glaskasten liegt das Objekt `k3` mit 120 Punkten. Das Glas steht für **private**: Man kommt von außen nicht direkt an die Punkte heran.",
       "an": [
        "p120",
        "priv"
       ]
      },
      {
       "x": "Links versucht jemand den direkten Griff: `k3.punkte = -180;`. Der Compiler lehnt das ab: „punkte has private access in Bonuskonto“.",
       "an": [
        "p120",
        "priv",
        "stopp"
       ],
       "f": {
        "priv": "r"
       },
       "ort": {
        "griff": [
         640,
         335,
         1,
         -8
        ]
       },
       "flug": [
        {
         "w": "griff",
         "ueber": [
          [
           480,
           250
          ],
          [
           690,
           360
          ]
         ],
         "dauer": 1700
        }
       ]
      },
      {
       "x": "Rechts geht es richtig. Der Schalter steht für die öffentlichen **Methoden**. Dort kommt der Aufruf `k3.gutschreiben(50);` an.",
       "an": [
        "p120",
        "priv"
       ],
       "ort": {
        "griff": [
         640,
         335,
         1,
         -8,
         0.35
        ],
        "ruf": [
         1330,
         330,
         1,
         0
        ]
       },
       "f": {},
       "flug": [
        {
         "w": "ruf",
         "ueber": [
          [
           1560,
           230
          ]
         ],
         "dauer": 1700
        }
       ]
      },
      {
       "x": "Die Methode gehört zur Klasse. Sie darf an die Punkte und ändert sie: 120 + 50 = 170.",
       "an": [
        "p170",
        "priv"
       ],
       "f": {
        "p170": "g"
       },
       "ort": {
        "griff": [
         640,
         335,
         1,
         -8,
         0.35
        ],
        "ruf": [
         1330,
         330,
         1,
         0
        ]
       }
      },
      {
       "x": "Das ist **Datenkapselung**: Die Attribute sind `private`, geändert wird nur über Methoden. So entscheidet die Klasse selbst, welche Werte sie annimmt.",
       "an": [
        "p170",
        "priv"
       ],
       "ort": {
        "griff": [
         640,
         335,
         1,
         -8,
         0.35
        ],
        "ruf": [
         1330,
         330,
         1,
         0
        ]
       }
      }
     ],
     "start": {
      "griff": [
       400,
       200,
       1,
       0,
       0
      ],
      "ruf": [
       1640,
       200,
       1,
       0,
       0
      ]
     },
     "quiz": {
      "1": {
       "q": "Ein anderes Programm schreibt <code>k3.punkte = -180;</code>. Was passiert?",
       "opts": [
        "Das Konto hat danach -180 Punkte",
        "Der Code lässt sich nicht übersetzen"
       ],
       "ok": 1,
       "why": "punkte ist private. Der Compiler meldet deshalb einen Fehler, bevor das Programm startet."
      }
     }
    }
   ]
  },
  {
   "title": "Getter: Werte lesen",
   "blocks": [
    {
     "t": "p",
     "x": {
      "e": "Frau Roth will den Kontostand als Zahl haben, zum Beispiel zum Vergleichen. Ein **Getter** gibt den Wert eines Attributs zurück.",
      "s": "Frau Roth braucht den Punktestand als Zahl, etwa für eine Liste. Ein **Getter** liefert den Wert eines privaten Attributs zurück. Er heißt `get` plus Attributname.",
      "f": "Frau Roth braucht den Punktestand als Zahl, etwa für eine Liste. Ein **Getter** liefert den Wert eines privaten Attributs zurück. Er heißt `get` plus Attributname."
     }
    },
    {
     "t": "code",
     "code": "public int getPunkte()\n    {\n        return punkte;\n    }\n\n    public String getKunde()\n    {\n        return kunde;\n    }",
     "title": "in Bonuskonto"
    },
    {
     "t": "code",
     "code": "int stand = k1.getPunkte();\nSystem.out.println(k1.getKunde() + \" hat \" + stand + \" Punkte.\");",
     "title": "in main",
     "out": "Zweirad Brenner hat 340 Punkte."
    },
    {
     "t": "table",
     "head": [
      "",
      "**Getter**",
      "**Setter**"
     ],
     "rows": [
      [
       "Name",
       "`getPunkte()`",
       "`setKunde(String kunde)`"
      ],
      [
       "Rückgabetyp",
       "Typ des Attributs (`int`)",
       "`void`"
      ],
      [
       "Parameter",
       "keiner",
       "der neue Wert"
      ],
      [
       "Aufgabe",
       "Wert lesen",
       "Wert ändern – nur wenn er gültig ist"
      ]
     ]
    }
   ]
  },
  {
   "title": "Falsche Werte ablehnen",
   "blocks": [
    {
     "t": "p",
     "x": {
      "e": "Einlösen darf man nur, wenn genug Punkte da sind. Die Methode prüft das mit **if**. Sonst kommt eine Meldung.",
      "s": "Einlösen ist nur erlaubt, wenn genug Punkte da sind. Die Methode `einloesen` prüft das mit einer Auswahl (**if / else**). Ist die Anzahl zu hoch, bleibt der Kontostand unverändert und es erscheint eine Meldung.",
      "f": "Einlösen ist nur erlaubt, wenn genug Punkte da sind. Die Methode `einloesen` prüft das mit einer Auswahl (**if / else**). Ist die Anzahl zu hoch, bleibt der Kontostand unverändert und es erscheint eine Meldung."
     }
    },
    {
     "t": "code",
     "code": "public void einloesen(int anzahl)\n    {\n        if (anzahl <= punkte)\n        {\n            punkte = punkte - anzahl;\n        }\n        else\n        {\n            System.out.println(\"Abgelehnt: Nicht genug Punkte.\");\n        }\n    }",
     "title": "in Bonuskonto"
    },
    {
     "t": "code",
     "code": "Bonuskonto k3 = new Bonuskonto(\"Blumenhaus Thelen\", 120);\nk3.einloesen(300);\nk3.anzeigen();",
     "title": "in main",
     "out": "Abgelehnt: Nicht genug Punkte.\nBlumenhaus Thelen: 120 Punkte"
    },
    {
     "t": "p",
     "x": {
      "e": "Ein **Setter** ändert ein Attribut. Er prüft vorher den neuen Wert. Beispiel: Der Kundenname darf nicht leer sein.",
      "s": "Ein **Setter** ändert ein Attribut – aber nur, wenn der neue Wert gültig ist. Beispiel: Ein Kunde benennt sich um, der Name darf aber nicht leer sein.",
      "f": "Ein **Setter** ändert ein Attribut – aber nur, wenn der neue Wert gültig ist. Beispiel: Ein Kunde benennt sich um, der Name darf aber nicht leer sein."
     }
    },
    {
     "t": "code",
     "code": "public void setKunde(String kunde)\n    {\n        if (kunde.length() > 0)\n        {\n            this.kunde = kunde;\n        }\n        else\n        {\n            System.out.println(\"Fehler: Der Kundenname darf nicht leer sein.\");\n        }\n    }",
     "title": "in Bonuskonto"
    },
    {
     "t": "box",
     "kind": "tipp",
     "x": {
      "e": "Es gibt keinen `setPunkte`. Punkte ändern sich nur über gutschreiben und einloesen. So kann niemand einfach eine Zahl hineinschreiben.",
      "s": "Bewusst gibt es keinen Setter `setPunkte`: Punkte ändern sich nur über `gutschreiben` und `einloesen`. Das passt zu den Regeln des Bonusprogramms.",
      "f": "Bewusst gibt es keinen Setter `setPunkte`: Punkte ändern sich nur über `gutschreiben` und `einloesen`. Das passt zu den Regeln des Bonusprogramms."
     }
    },
    {
     "t": "uml",
     "name": "Bonuskonto",
     "attrs": [
      "- kunde : String",
      "- punkte : int"
     ],
     "meths": [
      "+ Bonuskonto(kunde : String, punkte : int)",
      "+ anzeigen() : void",
      "+ gutschreiben(anzahl : int) : void",
      "+ berechneWert() : double",
      "+ getPunkte() : int",
      "+ getKunde() : String",
      "+ setKunde(kunde : String) : void",
      "+ einloesen(anzahl : int) : void"
     ],
     "cap": "Die fertige Klasse Bonuskonto"
    },
    {
     "t": "anim",
     "kind": "java",
     "auto": true,
     "title": "Was passiert, wenn zu viele Punkte eingelöst werden?",
     "files": [
      {
       "name": "BonusTest.java",
       "code": "public class BonusTest\n{\n    public static void main(String[] args)\n    {\n        Bonuskonto k3 = new Bonuskonto(\"Blumenhaus Thelen\", 120);\n        k3.einloesen(300);\n        k3.einloesen(100);\n    }\n}"
      },
      {
       "name": "Bonuskonto.java",
       "code": "public class Bonuskonto\n{\n    private String kunde;\n    private int punkte;\n\n    public Bonuskonto(String kunde, int punkte)\n    {\n        this.kunde = kunde;\n        this.punkte = punkte;\n    }\n\n    public void einloesen(int anzahl)\n    {\n        if (anzahl <= punkte)\n        {\n            punkte = punkte - anzahl;\n        }\n        else\n        {\n            System.out.println(\"Nicht genug Punkte.\");\n        }\n    }\n}"
      }
     ],
     "main": "BonusTest",
     "vary": {
      "label": "Einlösen",
      "find": "einloesen(300)",
      "tpl": "einloesen({v})",
      "values": [
       "300",
       "120",
       "50"
      ]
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
   "title": "Was ist von außen erlaubt?",
   "min": 3,
   "afb": "I",
   "vh": [
    1
   ],
   "x": {
    "e": "Die Attribute sind private. Sortieren Sie die Zeilen aus BonusTest: Was geht, was meldet Java als Fehler?",
    "s": "Die Attribute von Bonuskonto sind `private`. Sortieren Sie die Anweisungen aus BonusTest: Welche sind erlaubt, welche meldet Java als Fehler?",
    "f": "Die Attribute von Bonuskonto sind `private`. Sortieren Sie die Anweisungen aus BonusTest: Welche sind erlaubt, welche meldet Java als Fehler?"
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
       "label": "✓ erlaubt",
       "want": [
        "k1.getPunkte()",
        "k1.einloesen(50);",
        "k1.anzeigen();"
       ]
      },
      {
       "id": "g1",
       "label": "✗ Fehler: private",
       "want": [
        "k1.punkte = -180;",
        "k1.punkte = k1.punkte + 50;",
        "System.out.println(k1.kunde);"
       ]
      }
     ],
     "cards": [
      {
       "id": "c0_0",
       "x": "k1.getPunkte()",
       "why": "Ein Getter ist public. So darf man den Wert lesen."
      },
      {
       "id": "c0_1",
       "x": "k1.einloesen(50);",
       "why": "einloesen ist eine public-Methode und prüft den Wert selbst."
      },
      {
       "id": "c0_2",
       "x": "k1.anzeigen();",
       "why": "anzeigen ist public. Die Methode darf auf die eigenen Attribute zugreifen."
      },
      {
       "id": "c1_0",
       "x": "k1.punkte = -180;",
       "why": "punkte ist private. Von außen darf man es nicht ändern."
      },
      {
       "id": "c1_1",
       "x": "k1.punkte = k1.punkte + 50;",
       "why": "Auch Lesen und Ändern von k1.punkte ist von außen verboten. Richtig: k1.gutschreiben(50);"
      },
      {
       "id": "c1_2",
       "x": "System.out.println(k1.kunde);",
       "why": "Auch Lesen ist bei private verboten. Richtig: k1.getKunde()"
      }
     ]
    }
   ],
   "tips": [
    "Von außen ist nur erlaubt, was über eine public-Methode läuft. Direkter Zugriff auf ein Attribut ist verboten.",
    "`k1.getPunkte()` ist erlaubt, `k1.punkte = -180;` nicht. Wie ist es mit den anderen?",
    "Fünf Zeilen sind einsortiert. Bei `System.out.println(k1.kunde);` fragen Sie sich: Greift die Zeile direkt auf ein Attribut zu?"
   ],
   "solution": [
    {
     "t": "ul",
     "items": [
      "Erlaubt: `k1.getPunkte()`, `k1.einloesen(50);`, `k1.anzeigen();`",
      "Fehler: `k1.punkte = -180;`, `k1.punkte = k1.punkte + 50;`, `System.out.println(k1.kunde);`"
     ]
    }
   ]
  },
  {
   "id": "A2",
   "nr": "2",
   "tier": "basis",
   "title": "Getter und Prüfung ergänzen",
   "min": 5,
   "afb": "I",
   "vh": [
    3
   ],
   "x": {
    "e": "Ziehen Sie die Bausteine in die Lücken. Nicht alle passen.",
    "s": "Vervollständigen Sie den Getter und die Prüfung in einloesen. Einige Bausteine sind Ablenker.",
    "f": "Vervollständigen Sie den Getter und die Prüfung in einloesen. Einige Bausteine sind Ablenker."
   },
   "items": [
    {
     "id": "a",
     "type": "dd",
     "lbl": null,
     "q": null,
     "lay": "gaps",
     "zones": [
      {
       "id": "g0",
       "want": [
        "int"
       ],
       "one": true
      },
      {
       "id": "g1",
       "want": [
        "punkte"
       ],
       "one": true
      },
      {
       "id": "g2",
       "want": [
        "<="
       ],
       "one": true
      },
      {
       "id": "g3",
       "want": [
        "-"
       ],
       "one": true
      }
     ],
     "cards": [
      {
       "id": "c0",
       "x": "int"
      },
      {
       "id": "c1",
       "x": "punkte"
      },
      {
       "id": "c2",
       "x": "<="
      },
      {
       "id": "c3",
       "x": "-"
      },
      {
       "id": "d0",
       "x": "void",
       "why": "Ein Getter liefert einen Wert zurück. Der Rückgabetyp ist der Typ des Attributs: int."
      },
      {
       "id": "d1",
       "x": ">",
       "why": "Mit > würde nur eingelöst, wenn mehr verlangt wird, als da ist – genau falsch herum."
      },
      {
       "id": "d2",
       "x": "+",
       "why": "Beim Einlösen werden Punkte abgezogen, nicht addiert."
      },
      {
       "id": "d3",
       "x": "anzahl",
       "why": "Der Getter gibt das Attribut zurück, nicht den Parameter einer anderen Methode."
      }
     ],
     "code": "public ⟦g0⟧ getPunkte()\n{\n    return ⟦g1⟧;\n}\n\npublic void einloesen(int anzahl)\n{\n    if (anzahl ⟦g2⟧ punkte)\n    {\n        punkte = punkte ⟦g3⟧ anzahl;\n    }\n    else\n    {\n        System.out.println(\"Abgelehnt: Nicht genug Punkte.\");\n    }\n}"
    }
   ],
   "tips": [
    "Der Getter gibt das Attribut zurück. einloesen darf nur abziehen, wenn die Anzahl nicht größer als der Kontostand ist.",
    [
     {
      "t": "p",
      "x": "Der Getter ist fertig:"
     },
     {
      "t": "code",
      "code": "public int getPunkte()\n{\n    return punkte;\n}\n…\nif (anzahl ___ punkte)\n{\n    punkte = punkte ___ anzahl;\n}"
     }
    ],
    [
     {
      "t": "p",
      "x": "Nur noch der Vergleich fehlt. Einlösen ist erlaubt, wenn anzahl höchstens so groß ist wie punkte:"
     },
     {
      "t": "code",
      "code": "if (anzahl ___ punkte)\n{\n    punkte = punkte - anzahl;\n}"
     }
    ]
   ],
   "solution": [
    {
     "t": "code",
     "code": "public int getPunkte()\n{\n    return punkte;\n}\n\npublic void einloesen(int anzahl)\n{\n    if (anzahl <= punkte)\n    {\n        punkte = punkte - anzahl;\n    }\n    else\n    {\n        System.out.println(\"Abgelehnt: Nicht genug Punkte.\");\n    }\n}"
    }
   ]
  },
  {
   "id": "A3",
   "nr": "3",
   "tier": "basis",
   "title": "Was passiert wann?",
   "min": 5,
   "afb": "I",
   "vh": [
    3
   ],
   "x": {
    "e": "Ziehen Sie die Anweisungen in den richtigen Zweig: Was passiert, wenn genug Punkte da sind? Was sonst?",
    "s": "Ordnen Sie die Anweisungen dem richtigen Zweig von `einloesen` zu. Zwei Bausteine gehören nirgends hin.",
    "f": "Ordnen Sie die Anweisungen dem richtigen Zweig von `einloesen` zu. Zwei Bausteine gehören nirgends hin."
   },
   "items": [
    {
     "id": "a",
     "type": "dd",
     "lbl": null,
     "q": null,
     "lay": "nest",
     "zones": [
      {
       "id": "dann",
       "label": "wenn genug Punkte da sind",
       "want": [
        "punkte = punkte - anzahl;"
       ],
       "ph": "hierher ziehen"
      },
      {
       "id": "sonst",
       "label": "sonst",
       "want": [
        "System.out.println(\"Abgelehnt: Nicht genug Punkte.\");"
       ],
       "ph": "hierher ziehen"
      }
     ],
     "cards": [
      {
       "id": "c1",
       "x": "punkte = punkte - anzahl;",
       "fb": {
        "sonst": "Im else-Zweig sind nicht genug Punkte da. Dann darf nichts abgezogen werden."
       }
      },
      {
       "id": "c2",
       "x": "System.out.println(\"Abgelehnt: Nicht genug Punkte.\");",
       "fb": {
        "dann": "Wenn genug Punkte da sind, wird eingelöst, nicht abgelehnt."
       }
      },
      {
       "id": "d1",
       "x": "punkte = 0;",
       "why": "Dann wären alle Punkte weg. Abziehen heißt: `punkte = punkte - anzahl;`"
      },
      {
       "id": "d2",
       "x": "return punkte;",
       "why": "einloesen ist void und gibt nichts zurück."
      }
     ],
     "frame": {
      "cls": "methode",
      "head": "public void einloesen(int anzahl)\n{",
      "foot": "}",
      "kids": [
       {
        "cls": "wenn",
        "head": "if (anzahl <= punkte)\n{",
        "foot": "}",
        "kids": [
         {
          "zone": "dann"
         }
        ]
       },
       {
        "cls": "wenn sonst",
        "head": "else\n{",
        "foot": "}",
        "kids": [
         {
          "zone": "sonst"
         }
        ]
       }
      ]
     }
    }
   ],
   "tips": [
    "Der if-Zweig läuft, wenn die Bedingung stimmt. Der else-Zweig läuft, wenn sie nicht stimmt.",
    "Wenn genug Punkte da sind, werden sie abgezogen. Was passiert im anderen Fall?",
    "In den if-Zweig gehört `punkte = punkte - anzahl;`. Was bekommt Blumenhaus Thelen bei 300 von 120 Punkten zu sehen?"
   ],
   "solution": [
    {
     "t": "code",
     "code": "public void einloesen(int anzahl)\n    {\n        if (anzahl <= punkte)\n        {\n            punkte = punkte - anzahl;\n        }\n        else\n        {\n            System.out.println(\"Abgelehnt: Nicht genug Punkte.\");\n        }\n    }"
    }
   ]
  },
  {
   "id": "A4",
   "nr": "4",
   "tier": "basis",
   "title": "Das Konto schützen",
   "min": 10,
   "afb": "I",
   "vh": [
    3
   ],
   "pc": true,
   "produkt": true,
   "x": {
    "e": "Machen Sie in Bonuskonto beide Attribute private. Ergänzen Sie `getPunkte()`, `getKunde()` und die Prüfung in `einloesen`. Klicken Sie auf **🔍 Code prüfen**. ByteBach testet: Blumenhaus Thelen (120) will 300 einlösen.",
    "s": "Kapseln Sie die Klasse Bonuskonto: beide Attribute `private`, Getter `getPunkte()` und `getKunde()`, und `einloesen` mit Prüfung. **🔍 Code prüfen** testet den Fall Blumenhaus Thelen: 120 Punkte, 300 sollen eingelöst werden.",
    "f": "Kapseln Sie die Klasse Bonuskonto: beide Attribute `private`, Getter `getPunkte()` und `getKunde()`, und `einloesen` mit Prüfung. **🔍 Code prüfen** testet den Fall Blumenhaus Thelen: 120 Punkte, 300 sollen eingelöst werden."
   },
   "items": [
    {
     "id": "c",
     "type": "code",
     "q": "Ihre Klasse Bonuskonto:",
     "starter": "",
     "checks": [
      {
       "re": "private\\s+String\\s+kunde\\s*;",
       "ok": "kunde ist private",
       "bad": "private String kunde;",
       "tip": {
        "e": "Das Attribut kunde ist noch nicht geschützt. Machen Sie es privat.",
        "s": "Das Attribut kunde ist noch nicht geschützt. Machen Sie es privat, damit nur die Klasse selbst es ändern kann."
       }
      },
      {
       "re": "private\\s+int\\s+punkte\\s*;",
       "ok": "punkte ist private",
       "bad": "private int punkte;",
       "tip": {
        "e": "Das Attribut punkte ist noch nicht geschützt. Machen Sie es privat.",
        "s": "Das Attribut punkte ist noch nicht geschützt. Machen Sie es privat, damit nur die Klasse selbst es ändern kann."
       }
      },
      {
       "re": "public\\s+int\\s+getPunkte\\s*\\(\\s*\\)",
       "ok": "Getter getPunkte()",
       "bad": "public int getPunkte()",
       "tip": {
        "e": "Der Getter für die Punkte fehlt oder sein Kopf stimmt nicht. Er heißt getPunkte. Er gibt eine ganze Zahl zurück.",
        "s": "Der Getter für die Punkte fehlt oder sein Kopf passt nicht. Er heißt getPunkte, ist öffentlich und gibt eine ganze Zahl zurück."
       }
      },
      {
       "re": "public\\s+String\\s+getKunde\\s*\\(\\s*\\)",
       "ok": "Getter getKunde()",
       "bad": "public String getKunde()",
       "tip": {
        "e": "Der Getter für den Kunden fehlt oder sein Kopf stimmt nicht. Er heißt getKunde. Er gibt einen Text zurück.",
        "s": "Der Getter für den Kunden fehlt oder sein Kopf passt nicht. Er heißt getKunde, ist öffentlich und gibt einen Text zurück."
       }
      },
      {
       "re": "if\\s*\\(\\s*anzahl\\s*<=\\s*punkte\\s*\\)|if\\s*\\(\\s*punkte\\s*>=\\s*anzahl\\s*\\)",
       "ok": "Prüfung in einloesen",
       "bad": "if (anzahl <= punkte)",
       "tip": {
        "e": "einloesen prüft noch nicht, ob genug Punkte da sind. Ziehen Sie nur ab, wenn das Konto genug Punkte hat.",
        "s": "einloesen prüft noch nicht, ob genug Punkte da sind. Ziehen Sie nur ab, wenn die Anzahl höchstens so groß ist wie der Punktestand."
       }
      }
     ],
     "fb": [
      [
       "public\\s+void\\s+getPunkte",
       "Ein Getter liefert einen Wert. Der Rückgabetyp ist int, nicht void."
      ],
      [
       "if\\s*\\(\\s*anzahl\\s*>\\s*punkte\\s*\\)\\s*\\{?\\s*punkte\\s*=\\s*punkte\\s*-",
       "Die Bedingung ist verdreht: Abziehen nur, wenn anzahl <= punkte."
      ],
      [
       "public\\s+int\\s+punkte",
       "Attribute sind private, nicht public."
      ]
     ]
    },
    {
     "id": "d",
     "type": "probe",
     "q": "ByteBach testet Ihren Code:",
     "tests": [
      {
       "t": "Blumenhaus Thelen (120 Punkte): `einloesen(300)` meldet „Abgelehnt“, die Punkte bleiben 120.",
       "code": "Bonuskonto k = new Bonuskonto(\"Blumenhaus Thelen\", 120);\nk.einloesen(300);\nSystem.out.println(k.getPunkte());",
       "re": "Abgelehnt[\\s\\S]*^120$"
      },
      {
       "t": "`einloesen(100)` klappt, danach hat das Konto 20 Punkte.",
       "code": "Bonuskonto k = new Bonuskonto(\"Blumenhaus Thelen\", 120);\nk.einloesen(100);\nSystem.out.println(k.getPunkte());",
       "expect": "20"
      }
     ]
    }
   ],
   "tips": [
    "Drei Änderungen: private vor die Attribute, zwei Getter ergänzen, in einloesen mit if prüfen.",
    [
     {
      "t": "p",
      "x": "Das Gerüst für einloesen:"
     },
     {
      "t": "code",
      "code": "public void einloesen(int anzahl)\n{\n    if (___)\n    {\n        punkte = punkte - anzahl;\n    }\n    else\n    {\n        System.out.println(\"Abgelehnt: Nicht genug Punkte.\");\n    }\n}"
     }
    ],
    [
     {
      "t": "p",
      "x": "Getter und Aufbau stehen. Es fehlt nur die Bedingung: Wann darf eingelöst werden?"
     },
     {
      "t": "code",
      "code": "if (anzahl ___ punkte)"
     }
    ]
   ],
   "tip3s": [
    {
     "t": "p",
     "x": "Getter und if/else stehen wie in der Information. Überlegen Sie für die Bedingung: Wann ist Einlösen erlaubt – im Vergleich von anzahl und punkte?"
    }
   ],
   "solution": [
    {
     "t": "code",
     "code": "public class Bonuskonto\n{\n    private String kunde;\n    private int punkte;\n\n    public Bonuskonto(String kunde, int punkte)\n    {\n        this.kunde = kunde;\n        this.punkte = punkte;\n    }\n\n    public void anzeigen()\n    {\n        System.out.println(kunde + \": \" + punkte + \" Punkte\");\n    }\n\n    public void gutschreiben(int anzahl)\n    {\n        punkte = punkte + anzahl;\n    }\n\n    public double berechneWert()\n    {\n        return punkte / 10.0;\n    }\n\n    public int getPunkte()\n    {\n        return punkte;\n    }\n\n    public String getKunde()\n    {\n        return kunde;\n    }\n\n    public void einloesen(int anzahl)\n    {\n        if (anzahl <= punkte)\n        {\n            punkte = punkte - anzahl;\n        }\n        else\n        {\n            System.out.println(\"Abgelehnt: Nicht genug Punkte.\");\n        }\n    }\n}"
    }
   ]
  },
  {
   "id": "A5",
   "nr": "5",
   "tier": "standard",
   "title": "Fehlersuche im Getter und Setter",
   "min": 6,
   "afb": "II",
   "vh": [
    4
   ],
   "x": {
    "e": "Klicken Sie die falschen Zeilen an.",
    "s": "Klicken Sie die Zeilen mit Fehlern an.",
    "f": "Klicken Sie die Zeilen mit Fehlern an."
   },
   "items": [
    {
     "id": "a",
     "type": "bugs",
     "lines": [
      "public void getPunkte()",
      "{",
      "    return punkte;",
      "}",
      "public int setKunde(String kunde)",
      "{",
      "    if (kunde.length() > 0) { kunde = kunde; }",
      "}",
      "// in BonusTest:",
      "k1.punkte = 50;"
     ],
     "errors": {
      "1": "Ein Getter braucht den Rückgabetyp int, nicht void.",
      "5": "Ein Setter gibt nichts zurück: void.",
      "7": "this fehlt: `this.kunde = kunde;` – sonst wird der Parameter sich selbst zugewiesen.",
      "10": "punkte ist private. Richtig: `k1.gutschreiben(50);`"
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
    "Prüfen Sie bei jeder Methode den Rückgabetyp: Liefert sie etwas, oder ändert sie nur?",
    "Zeile 1 und Zeile 5 haben beide einen falschen Rückgabetyp. Suchen Sie noch zwei Fehler.",
    "Drei Fehler haben Sie mit dem Tipp. Schauen Sie sich Zeile 7 genau an: Welches kunde ist das Attribut?"
   ],
   "solution": [
    {
     "t": "ul",
     "items": [
      "Zeile 1: `public int getPunkte()`",
      "Zeile 5: `public void setKunde(String kunde)`",
      "Zeile 7: `this.kunde = kunde;`",
      "Zeile 10: `k1.gutschreiben(50);` statt direktem Zugriff"
     ]
    }
   ]
  },
  {
   "id": "A6",
   "nr": "6",
   "tier": "standard",
   "title": "Nie wieder ein Minus-Konto",
   "min": 12,
   "afb": "II",
   "vh": [
    3
   ],
   "pc": true,
   "produkt": true,
   "x": {
    "e": "Ergänzen Sie `setKunde(String kunde)` mit Prüfung. Schreiben Sie dann ein Testprogramm: Blumenhaus Thelen (120) will 300 einlösen, bekommt 200 dazu, löst dann 300 ein. Am Ende: Konto und Wert anzeigen.",
    "s": "Ergänzen Sie den Setter `setKunde(String kunde)` mit Prüfung. Schreiben Sie dann `BonusTest`, der den Fall Blumenhaus Thelen durchspielt: 120 Punkte, Versuch 300 einzulösen, 200 Punkte gutschreiben, 300 einlösen, Konto und Wert anzeigen.",
    "f": "Ergänzen Sie den Setter `setKunde(String kunde)` mit Prüfung. Schreiben Sie dann `BonusTest`, der den Fall Blumenhaus Thelen durchspielt: 120 Punkte, Versuch 300 einzulösen, 200 Punkte gutschreiben, 300 einlösen, Konto und Wert anzeigen."
   },
   "items": [
    {
     "id": "c",
     "type": "code",
     "q": "Ihre Klasse BonusTest (und der Setter):",
     "starter": "",
     "checks": [
      {
       "re": "public\\s+void\\s+setKunde\\s*\\(\\s*String\\s+\\w+\\s*\\)",
       "ok": "Setter setKunde",
       "bad": "public void setKunde(String kunde)",
       "tip": {
        "e": "Der Setter fehlt oder sein Kopf stimmt nicht. Er heißt setKunde. Er gibt nichts zurück. Er bekommt den neuen Namen als Text.",
        "s": "Der Setter fehlt oder sein Kopf passt nicht. Er heißt setKunde, gibt nichts zurück und bekommt den neuen Namen als Text."
       }
      },
      {
       "re": "this\\.kunde\\s*=\\s*kunde\\s*;",
       "ok": "this.kunde = kunde;",
       "bad": "Im Setter: this.kunde = kunde;",
       "tip": {
        "e": "Der Setter speichert den neuen Namen noch nicht. Das Attribut erkennen Sie an this.",
        "s": "Der Setter speichert den neuen Namen noch nicht im Attribut. Mit this unterscheiden Sie Attribut und Parameter."
       }
      },
      {
       "re": "\\.einloesen\\s*\\(\\s*300\\s*\\)[\\s\\S]*\\.gutschreiben\\s*\\(\\s*200\\s*\\)[\\s\\S]*\\.einloesen\\s*\\(\\s*300\\s*\\)",
       "ok": "Buchungen in der richtigen Reihenfolge",
       "bad": "einloesen(300), gutschreiben(200), einloesen(300)",
       "tip": {
        "e": "Die Buchungen fehlen oder die Reihenfolge stimmt nicht. Erst einlösen, dann gutschreiben, dann wieder einlösen. Die Zahlen stehen in der Aufgabe.",
        "s": "Die Buchungen fehlen oder stehen in der falschen Reihenfolge. Spielen Sie den Fall genau wie in der Aufgabe durch: erst einlösen, dann gutschreiben, dann wieder einlösen."
       }
      }
     ],
     "fb": [
      [
       "\\b(?!this\\b)[a-z]\\w*\\.punkte\\s*=",
       "Direkt auf punkte zugreifen geht nicht mehr. Nutzen Sie gutschreiben und einloesen."
      ],
      [
       "[^.]\\bkunde\\s*=\\s*kunde\\s*;",
       "Ohne this wird der Parameter sich selbst zugewiesen. Schreiben Sie `this.kunde = kunde;`"
      ]
     ],
     "out": "Blumenhaus Thelen: 120 Punkte\nAbgelehnt: Nicht genug Punkte.\nBlumenhaus Thelen: 20 Punkte\nWert: 2.0 Euro"
    }
   ],
   "tips": [
    "Der Setter steht in der Information. Im Testprogramm spielen Sie die Buchungen in genau dieser Reihenfolge durch.",
    [
     {
      "t": "p",
      "x": "Das Gerüst für main:"
     },
     {
      "t": "code",
      "code": "Bonuskonto k1 = new Bonuskonto(\"Blumenhaus Thelen\", 120);\nk1.anzeigen();\nk1.einloesen(___);\nk1.___(200);\nk1.einloesen(300);\nk1.anzeigen();\nSystem.out.println(\"Wert: \" + ___ + \" Euro\");"
     }
    ],
    [
     {
      "t": "p",
      "x": "Fast fertig. Welche Methode liefert den Wert in Euro?"
     },
     {
      "t": "code",
      "code": "Bonuskonto k1 = new Bonuskonto(\"Blumenhaus Thelen\", 120);\nk1.anzeigen();\nk1.einloesen(300);\nk1.gutschreiben(200);\nk1.einloesen(300);\nk1.anzeigen();\nSystem.out.println(\"Wert: \" + ___ + \" Euro\");"
     }
    ]
   ],
   "tip3s": [
    {
     "t": "p",
     "x": "Die Buchungen sind klar. Es fehlt die letzte Ausgabe: Rufen Sie dort die Methode auf, die den Wert in Euro zurückgibt."
    }
   ],
   "solution": [
    {
     "t": "code",
     "code": "public void setKunde(String kunde)\n    {\n        if (kunde.length() > 0)\n        {\n            this.kunde = kunde;\n        }\n        else\n        {\n            System.out.println(\"Fehler: Der Kundenname darf nicht leer sein.\");\n        }\n    }"
    },
    {
     "t": "code",
     "code": "public class BonusTest\n{\n    public static void main(String[] args)\n    {\n        Bonuskonto k1 = new Bonuskonto(\"Blumenhaus Thelen\", 120);\n        k1.anzeigen();\n        k1.einloesen(300);\n        k1.gutschreiben(200);\n        k1.einloesen(300);\n        k1.anzeigen();\n        System.out.println(\"Wert: \" + k1.berechneWert() + \" Euro\");\n    }\n}",
     "title": "BonusTest.java",
     "out": "Blumenhaus Thelen: 120 Punkte\nAbgelehnt: Nicht genug Punkte.\nBlumenhaus Thelen: 20 Punkte\nWert: 2.0 Euro"
    }
   ]
  },
  {
   "id": "A7",
   "nr": "7",
   "tier": "experte",
   "title": "Auch negative Anzahlen abwehren",
   "min": 6,
   "afb": "III",
   "vh": [
    2,
    3
   ],
   "pc": true,
   "x": {
    "e": "Was passiert bei `k1.einloesen(-50);`? Verbessern Sie die Prüfung.",
    "s": "Testen Sie `k1.einloesen(-50);`. Erklären Sie das Ergebnis und verbessern Sie die Bedingung in `einloesen`.",
    "f": "Testen Sie `k1.einloesen(-50);`. Erklären Sie das Ergebnis und verbessern Sie die Bedingung in `einloesen`."
   },
   "items": [
    {
     "id": "a",
     "type": "open",
     "lbl": "a",
     "q": "Was passiert bei `einloesen(-50)` mit der bisherigen Prüfung?"
    },
    {
     "id": "c",
     "type": "code",
     "q": "Ihre verbesserte Bedingung:",
     "starter": "",
     "checks": [
      {
       "re": "anzahl\\s*>\\s*0\\s*&&\\s*anzahl\\s*<=\\s*punkte|anzahl\\s*<=\\s*punkte\\s*&&\\s*anzahl\\s*>\\s*0",
       "ok": "beide Bedingungen mit &&",
       "bad": "if (anzahl > 0 && anzahl <= punkte)",
       "tip": {
        "e": "Die Bedingung lässt noch negative Zahlen durch. Zwei Dinge müssen gelten: Die Anzahl ist größer als 0. Und das Konto hat genug Punkte.",
        "s": "Die Bedingung wehrt negative Anzahlen noch nicht ab. Verbinden Sie zwei Bedingungen mit „und“: Die Anzahl ist größer als 0 und höchstens so groß wie der Punktestand."
       }
      }
     ],
     "fb": [
      [
       "\\|\\|",
       "Mit || reicht eine der beiden Bedingungen. Es müssen aber beide gelten: &&."
      ]
     ]
    }
   ],
   "tips": [
    "Rechnen Sie nach: punkte - (-50) ist dasselbe wie punkte + 50.",
    [
     {
      "t": "p",
      "x": "Zwei Bedingungen verbindet man mit && (und):"
     },
     {
      "t": "code",
      "code": "if (anzahl ___ 0 && anzahl <= punkte)"
     }
    ],
    [
     {
      "t": "p",
      "x": "Fertig ist der zweite Teil. Wann ist eine Anzahl gültig?"
     },
     {
      "t": "code",
      "code": "if (anzahl ___ && anzahl <= punkte)"
     }
    ]
   ],
   "solution": [
    {
     "t": "p",
     "x": "a) −50 ≤ punkte stimmt immer, also wird gerechnet: punkte − (−50) = punkte + 50. Das Konto bekommt Punkte geschenkt."
    },
    {
     "t": "code",
     "code": "if (anzahl > 0 && anzahl <= punkte)"
    }
   ]
  },
  {
   "id": "A8",
   "nr": "8",
   "tier": "experte",
   "title": "Warum kein setPunkte?",
   "min": 6,
   "afb": "III",
   "vh": [
    5
   ],
   "x": {
    "e": "Ein Kollege will `setPunkte(int punkte)` ergänzen. Was sagen Sie ihm?",
    "s": "Ein Kollege schlägt vor, `setPunkte(int punkte)` zu ergänzen. Begründen Sie, warum das dem Bonusprogramm schadet, und nennen Sie eine bessere Lösung.",
    "f": "Ein Kollege schlägt vor, `setPunkte(int punkte)` zu ergänzen. Begründen Sie, warum das dem Bonusprogramm schadet, und nennen Sie eine bessere Lösung."
   },
   "items": [
    {
     "id": "a",
     "type": "open",
     "lbl": null,
     "q": "Ihre Begründung:"
    }
   ],
   "tips": [
    "Denken Sie an die Regeln des Bonusprogramms: Wodurch dürfen sich Punkte ändern?",
    "Mit setPunkte könnte man jede Zahl setzen, auch 99999. Was müsste die Methode alles prüfen?",
    "Punkte entstehen durch Gutschreiben und verschwinden durch Einlösen. Welche zwei Methoden reichen also?"
   ],
   "solution": [
    {
     "t": "p",
     "x": "Mit setPunkte könnte man jeden Stand setzen, ohne dass eine Buchung dahintersteht – auch 99999 oder −180. Nach den Regeln ändern sich Punkte nur durch Gutschreiben und Einlösen. Deshalb gibt es nur gutschreiben und einloesen, die beide prüfen können."
    }
   ]
  }
 ],
 "quiz": [
  {
   "type": "mc",
   "q": "Warum ist `punkte` private?",
   "opts": [
    "Damit nur die Klasse selbst den Wert ändern und prüfen kann.",
    "Damit das Programm schneller läuft.",
    "Damit man den Wert nie lesen kann.",
    "Weil Java das immer verlangt."
   ],
   "a": [
    0
   ],
   "expl": "Datenkapselung schützt vor unzulässigen Werten."
  },
  {
   "type": "mc",
   "q": "Welcher Kopf passt zu einem Getter für `kunde`?",
   "opts": [
    "public String getKunde()",
    "public void getKunde()",
    "public String getKunde(String kunde)",
    "private String getKunde()"
   ],
   "a": [
    0
   ],
   "expl": "Rückgabetyp des Attributs, keine Parameter, public."
  },
  {
   "type": "mc",
   "q": "Ein Konto hat 120 Punkte. Was passiert bei `k.einloesen(300);`?",
   "opts": [
    "Eine Meldung erscheint, die Punkte bleiben 120.",
    "Das Konto hat −180 Punkte.",
    "Das Konto hat 0 Punkte.",
    "Das Programm stürzt ab."
   ],
   "a": [
    0
   ],
   "expl": "einloesen prüft und lehnt ab."
  },
  {
   "type": "mc",
   "q": "Was fehlt in `kunde = kunde;` im Setter?",
   "opts": [
    "this. vor dem Attribut",
    "ein return",
    "ein Semikolon",
    "der Datentyp"
   ],
   "a": [
    0
   ],
   "expl": "this.kunde ist das Attribut, kunde der Parameter."
  }
 ],
 "reflexion": {
  "q": "Wie verhindert die Klasse Bonuskonto jetzt, dass ein Konto wie bei Blumenhaus Thelen ins Minus rutscht?",
  "a": "punkte ist private, also kann niemand den Wert direkt ändern. Punkte ändern sich nur über einloesen, und einloesen lehnt zu hohe Anzahlen ab."
 },
 "eigen": true
};
