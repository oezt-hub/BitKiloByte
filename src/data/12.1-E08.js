/* 12.1-E08 (erzeugt mit tools/reihen/r2.js) */
window.CONTENT = window.CONTENT || {};
window.CONTENT["12.1-E08"] = {
 "situation": "Frau Roth will Punkte buchen und den Wert in Euro sehen.",
 "ziel": {
  "e": "Am Ende der Lerneinheit können Sie einer Methode einen Wert mitgeben (Parameter). Sie können eine Methode schreiben, die ein Ergebnis zurückgibt.",
  "s": "Am Ende der Lerneinheit können Sie Methoden mit Parametern und mit Rückgabewert schreiben und beim Aufruf Argument, Parameter und Rückgabewert unterscheiden."
 },
 "ichkann": [
  "Ich kann einer Methode beim Aufruf einen Wert mitgeben: `k1.gutschreiben(200);`",
  "Ich kann eine Methode mit `return` schreiben.",
  "Ich kann Parameter und Argument unterscheiden."
 ],
 "begriffe": [
  "Parameter",
  "Argument",
  "Rückgabewert",
  "Methode"
 ],
 "bild": {
  "id": "IMG-12.1-E08-01",
  "alt": "Ein freundlicher Rechen-Automat: Oben werden ein Preisschild und ein Artikel eingeworfen, unten kommt ein fertiger Beleg heraus.",
  "cap": "Mal 200 Punkte, mal 25: Das Konto soll mit jeder Zahl zurechtkommen.",
  "prompt": "Flache Vektor-Illustration im freundlichen Lehrbuchstil, Pastellfarben (Gelb #FFF1A8, Hellblau #CFE3FF, Mintgrün #D3F2D9), klare dunkle Konturen, leicht verspielt, heller Hintergrund (#FBFAF6). Motiv: In einem kleinen, hellen Büro eines Softwarehauses steht ein freundlicher, kastenförmiger Rechen-Automat mit zwei Einwurfschlitzen oben. Eine junge Buchhalterin wirft in den linken Schlitz eine Karte mit einem Paket-Symbol und in den rechten Schlitz eine Karte mit einem Preisschild-Symbol. Aus der Ausgabeschale unten kommt ein Kassenbon heraus. Pfeile deuten an: hinein und heraus. Die Person ist divers dargestellt. WICHTIG: keinerlei Text, Buchstaben, Zahlen oder Logos im Bild. Querformat 16:9."
 },
 "einstieg": [
  {
   "id": "a",
   "type": "mc",
   "lbl": "a",
   "q": {
    "e": "Was macht `k1.anzeigen();`?",
    "s": "Was bewirkt der Aufruf `k1.anzeigen();`?",
    "f": "Was bewirkt der Aufruf `k1.anzeigen();`?"
   },
   "opts": [
    "Das Objekt k1 führt seine Methode anzeigen aus.",
    "Es erzeugt ein neues Konto.",
    "Es löscht das Konto k1."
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
    "e": "Zweirad Brenner bekommt 200 Punkte für eine Schulung. Café Morgenrot bekommt 25 Punkte. Warum reicht dafür eine Methode wie willkommensbonusGeben() nicht?",
    "s": "Zweirad Brenner soll 200 Punkte für eine Schulung bekommen, Café Morgenrot 25 Punkte für eine Bestellung. Warum reicht dafür eine Methode wie willkommensbonusGeben() nicht aus?",
    "f": "Zweirad Brenner soll 200 Punkte für eine Schulung bekommen, Café Morgenrot 25 Punkte für eine Bestellung. Warum reicht dafür eine Methode wie willkommensbonusGeben() nicht aus?"
   }
  }
 ],
 "einstiegLsg": [
  {
   "t": "ul",
   "items": [
    "a) Das Objekt k1 führt seine Methode anzeigen aus.",
    "b) willkommensbonusGeben() bucht immer genau 50 Punkte. Die Anzahl muss sich aber jedes Mal ändern lassen."
   ]
  }
 ],
 "info": [
  {
   "title": "Parameter: einer Methode einen Wert mitgeben",
   "blocks": [
    {
     "t": "p",
     "x": {
      "e": "Die Methode `gutschreiben` soll verschieden viele Punkte buchen. Die Anzahl gibt man beim Aufruf mit. In der Methode heißt dieser Wert **Parameter**.",
      "s": "Die Methode `gutschreiben` soll beliebig viele Punkte buchen. Die Anzahl gibt man beim Aufruf mit. Im Methodenkopf steht dafür ein **Parameter**: eine Variable mit Datentyp und Name.",
      "f": "Die Methode `gutschreiben` soll beliebig viele Punkte buchen. Die Anzahl gibt man beim Aufruf mit. Im Methodenkopf steht dafür ein **Parameter**: eine Variable mit Datentyp und Name."
     }
    },
    {
     "t": "code",
     "code": "public void gutschreiben(int anzahl)\n    {\n        punkte = punkte + anzahl;\n    }",
     "title": "in Bonuskonto"
    },
    {
     "t": "code",
     "code": "Bonuskonto k1 = new Bonuskonto(\"Zweirad Brenner\", 340);\nk1.gutschreiben(200);\nk1.anzeigen();",
     "title": "in main",
     "out": "Zweirad Brenner: 540 Punkte"
    },
    {
     "t": "table",
     "head": [
      "**Begriff**",
      "**Wo?**",
      "**Beispiel**"
     ],
     "rows": [
      [
       "Parameter",
       "im Methodenkopf",
       "`int anzahl`"
      ],
      [
       "Argument",
       "beim Aufruf",
       "`200` in `k1.gutschreiben(200);`"
      ]
     ]
    },
    {
     "t": "box",
     "kind": "merke",
     "x": {
      "e": "Beim Aufruf wird das **Argument** in den **Parameter** kopiert. Aus `k1.gutschreiben(200);` wird in der Methode `anzahl = 200`.",
      "s": "Beim Aufruf wird das **Argument** (200) in den **Parameter** (`anzahl`) kopiert. Datentyp und Anzahl müssen passen: `gutschreiben(int anzahl)` braucht genau eine ganze Zahl.",
      "f": "Beim Aufruf wird das **Argument** (200) in den **Parameter** (`anzahl`) kopiert. Datentyp und Anzahl müssen passen: `gutschreiben(int anzahl)` braucht genau eine ganze Zahl."
     }
    },
    {
     "t": "anim",
     "kind": "bild",
     "title": "So wandert der Wert",
     "szene": "<div class=\"ba-21\"><div class=\"ba-sp2\"><div><p class=\"ba-t w\">Aufruf in main</p><div class=\"ba-b\"><div class=\"ba-z\" data-z=\"a1\">k1.gutschreiben(<span class=\"k\" data-k=\"arg\">200</span>);</div><div class=\"ba-z\" data-z=\"a2\"><span class=\"k\" data-k=\"var\">double wert</span> = <span class=\"k\" data-k=\"ruf\">k1.berechneWert()</span>;</div><div class=\"ba-z\"><small data-k=\"erg\" data-h>In wert steht jetzt: </small><span class=\"k g\" data-k=\"wert\" data-h>54.0</span></div></div></div>\n<div><p class=\"ba-t p\">Methoden in der Klasse Bonuskonto</p><div class=\"ba-sp2\"><div class=\"ba-b\" data-m=\"m1\"><div class=\"ba-z\" data-z=\"g1\">public void gutschreiben(<span class=\"k\" data-k=\"par\">int anzahl</span>)</div><div class=\"ba-z i1\" data-z=\"g2\">punkte = punkte + <span class=\"k\" data-k=\"anz\">anzahl</span>;</div><div class=\"ba-z i1\"><small data-k=\"r1\"></small></div></div><div class=\"ba-b\" data-m=\"m2\"><div class=\"ba-z\" data-z=\"b1\">public <span class=\"k\" data-k=\"typ\">double</span> berechneWert()</div><div class=\"ba-z i1\" data-z=\"b2\">return <span class=\"k\" data-k=\"ret\">punkte / 10.0</span>;</div><div class=\"ba-z i1\"><small data-k=\"r2\" data-h>540 / 10.0 = </small><span class=\"k g\" data-k=\"r2w\" data-h>54.0</span></div></div></div></div></div>\n<div class=\"ba-o\" data-m=\"k1\"><p class=\"ba-t\">Objekt k1 (Bonuskonto)</p><p>kunde = \"Zweirad Brenner\"</p><p>punkte = <span class=\"k\" data-k=\"pkt\">340</span></p></div></div>",
     "steps": [
      {
       "x": "Das Objekt `k1` hat 340 Punkte. In main stehen zwei Aufrufe. Sie laufen nacheinander ab."
      },
      {
       "x": "main ruft `gutschreiben` auf. In der Klammer steht der Wert 200. Das ist das **Argument**.",
       "z": [
        "a1"
       ],
       "f": {
        "arg": "w"
       }
      },
      {
       "x": "Der Wert 200 wird in den **Parameter** `anzahl` kopiert. In der Methode gilt jetzt: anzahl = 200.",
       "z": [
        "a1",
        "g1"
       ],
       "m": [
        "m1"
       ],
       "f": {
        "arg": "w",
        "par": "p"
       },
       "t": {
        "r1": "anzahl = 200"
       },
       "flug": [
        [
         "200",
         "arg",
         "par",
         "w"
        ]
       ],
       "halt": [
        "r1"
       ]
      },
      {
       "x": "Die Methode rechnet mit dem Parameter: 340 + 200 = 540. Das Objekt hat jetzt 540 Punkte.",
       "z": [
        "a1",
        "g2"
       ],
       "m": [
        "m1",
        "k1"
       ],
       "f": {
        "anz": "w",
        "pkt": "g"
       },
       "t": {
        "r1": "340 + 200 = 540",
        "pkt": "540"
       },
       "flug": [
        [
         "540",
         "r1",
         "pkt",
         "g"
        ]
       ]
      },
      {
       "x": "Die Methode ist fertig. `void` bedeutet: Es kommt kein Wert zurück. Weiter geht es in main.",
       "z": [
        "a2"
       ],
       "t": {
        "pkt": "540"
       }
      },
      {
       "x": "main ruft `berechneWert` auf. Die Klammer ist leer: Diese Methode braucht kein Argument.",
       "z": [
        "a2",
        "b1"
       ],
       "m": [
        "m2"
       ],
       "f": {
        "ruf": "w"
       },
       "t": {
        "pkt": "540"
       }
      },
      {
       "x": "Die Methode rechnet 540 / 10.0 = 54.0. Mit `return` gibt sie dieses Ergebnis zurück.",
       "z": [
        "a2",
        "b2"
       ],
       "m": [
        "m2"
       ],
       "f": {
        "ruf": "w",
        "ret": "g"
       },
       "t": {
        "pkt": "540"
       },
       "an": [
        "r2",
        "r2w"
       ]
      },
      {
       "x": "Der **Rückgabewert** 54.0 kommt genau dort an, wo der Aufruf steht. `double` im Methodenkopf nennt seinen Datentyp.",
       "z": [
        "a2",
        "b1"
       ],
       "m": [
        "m2"
       ],
       "f": {
        "ruf": "g",
        "typ": "p"
       },
       "t": {
        "pkt": "540",
        "ruf": "54.0"
       },
       "an": [
        "r2",
        "r2w"
       ],
       "flug": [
        [
         "54.0",
         "r2w",
         "ruf",
         "g"
        ]
       ]
      },
      {
       "x": "main speichert 54.0 in der Variablen `wert`. Die 540 Punkte sind also 54 Euro wert.",
       "z": [
        "a2"
       ],
       "f": {
        "var": "p"
       },
       "t": {
        "pkt": "540"
       },
       "an": [
        "erg",
        "wert"
       ],
       "flug": [
        [
         "54.0",
         "ruf",
         "wert",
         "g"
        ]
       ]
      }
     ],
     "quiz": {
      "6": {
       "q": "Gleich rechnet die Methode <code>540 / 10.0</code>. Welchen Wert gibt sie zurück?",
       "opts": [
        "54",
        "54.0",
        "540"
       ],
       "ok": 1,
       "why": "10.0 ist eine Kommazahl, deshalb ist auch das Ergebnis eine: 54.0."
      }
     }
    }
   ]
  },
  {
   "title": "Rückgabewert: eine Methode liefert ein Ergebnis",
   "blocks": [
    {
     "t": "p",
     "x": {
      "e": "10 Punkte sind 1 Euro wert. Die Methode `berechneWert()` rechnet den Wert aus und gibt ihn mit `return` zurück.",
      "s": "10 Punkte sind 1 Euro wert. Die Methode `berechneWert()` berechnet den Wert in Euro und liefert ihn mit `return` an die Aufrufstelle zurück. Statt `void` steht im Kopf der **Rückgabetyp** `double`.",
      "f": "10 Punkte sind 1 Euro wert. Die Methode `berechneWert()` berechnet den Wert in Euro und liefert ihn mit `return` an die Aufrufstelle zurück. Statt `void` steht im Kopf der **Rückgabetyp** `double`."
     }
    },
    {
     "t": "code",
     "code": "public double berechneWert()\n    {\n        return punkte / 10.0;\n    }",
     "title": "in Bonuskonto"
    },
    {
     "t": "code",
     "code": "double wert = k1.berechneWert();\nSystem.out.println(\"Wert: \" + wert + \" Euro\");",
     "title": "in main",
     "out": "Wert: 54.0 Euro"
    },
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
       "`gutschreiben(int anzahl)`",
       "`berechneWert()`"
      ],
      [
       "tut …",
       "etwas (Punkte buchen)",
       "rechnet und liefert ein Ergebnis"
      ],
      [
       "return",
       "kein return nötig",
       "`return wert;` ist Pflicht"
      ],
      [
       "Aufruf",
       "`k1.gutschreiben(200);`",
       "`double wert = k1.berechneWert();`"
      ]
     ]
    },
    {
     "t": "box",
     "kind": "achtung",
     "x": {
      "e": "`punkte / 10` rechnet mit ganzen Zahlen: 345 / 10 ergibt 34. Schreiben Sie `10.0`, dann ergibt es 34.5.",
      "s": "Zwei ganze Zahlen teilt Java ganzzahlig: `345 / 10` ergibt 34. Mit `punkte / 10.0` entsteht die Kommazahl 34.5.",
      "f": "Zwei ganze Zahlen teilt Java ganzzahlig: `345 / 10` ergibt 34. Mit `punkte / 10.0` entsteht die Kommazahl 34.5."
     }
    }
   ]
  },
  {
   "title": "Punkte einlösen",
   "blocks": [
    {
     "t": "p",
     "x": {
      "e": "Kunden können Punkte einlösen. Dann werden Punkte abgezogen. Auch hier gibt man die Anzahl mit.",
      "s": "Kunden lösen Punkte gegen Schulungsstunden oder Gutscheine ein. Die Methode `einloesen(int anzahl)` zieht die Punkte ab – wieder mit einem Parameter.",
      "f": "Kunden lösen Punkte gegen Schulungsstunden oder Gutscheine ein. Die Methode `einloesen(int anzahl)` zieht die Punkte ab – wieder mit einem Parameter."
     }
    },
    {
     "t": "code",
     "code": "public void einloesen(int anzahl)\n    {\n        punkte = punkte - anzahl;\n    }",
     "title": "in Bonuskonto"
    },
    {
     "t": "box",
     "kind": "achtung",
     "x": "Diese Methode prüft noch nichts. Wer mehr einlöst, als da ist, landet im Minus – genau wie bei Blumenhaus Thelen. Das lösen wir in der nächsten Lerneinheit."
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
      "+ einloesen(anzahl : int) : void"
     ],
     "cap": "Klasse Bonuskonto mit Parametern und Rückgabewert"
    }
   ]
  }
 ],
 "aufgaben": [
  {
   "id": "A1",
   "nr": "1",
   "tier": "basis",
   "title": "Parameter und Argument finden",
   "min": 3,
   "afb": "I",
   "vh": [
    1
   ],
   "x": {
    "e": "Markieren Sie den Parameter im Methodenkopf und das Argument im Aufruf.",
    "s": "Markieren Sie im Methodenkopf den Parameter und im Aufruf das Argument.",
    "f": "Markieren Sie im Methodenkopf den Parameter und im Aufruf das Argument."
   },
   "items": [
    {
     "id": "a",
     "type": "mark",
     "lbl": null,
     "q": null,
     "code": "public void gutschreiben(int ⟪anzahl⟫)\n{\n    punkte = punkte + anzahl;\n}\n\n// in main:\nk1.gutschreiben(⟪200⟫);",
     "fb": {
      "anzahl": "Hier wird der Parameter nur benutzt. Gesucht ist die Stelle, wo er festgelegt wird: im Methodenkopf.",
      "punkte": "punkte ist ein Attribut, kein Parameter.",
      "int": "int ist der Datentyp. Markieren Sie den Namen des Parameters.",
      "gutschreiben": "Das ist der Name der Methode.",
      "k1": "k1 ist das Objekt, an dem die Methode aufgerufen wird."
     },
     "hilfe": "Klicken Sie zwei Stellen an: den Parameter und das Argument."
    }
   ],
   "tips": [
    "Der Parameter steht im Methodenkopf in den Klammern. Das Argument steht beim Aufruf in den Klammern.",
    "Im Kopf `gutschreiben(int anzahl)`: Datentyp `int`, Name `anzahl`. Markiert wird der Name.",
    "Den Parameter haben Sie. Welcher Wert steht beim Aufruf `k1.gutschreiben(…)` in den Klammern?"
   ],
   "solution": [
    {
     "t": "p",
     "x": "Parameter: `anzahl` im Methodenkopf. Argument: `200` beim Aufruf."
    }
   ]
  },
  {
   "id": "A2",
   "nr": "2",
   "tier": "basis",
   "title": "Lücken füllen: gutschreiben und berechneWert",
   "min": 5,
   "afb": "I",
   "vh": [
    3
   ],
   "x": {
    "e": "Ziehen Sie die passenden Bausteine in die Lücken. Nicht alle passen.",
    "s": "Füllen Sie die Lücken mit den passenden Bausteinen. Einige Bausteine sind Ablenker.",
    "f": "Füllen Sie die Lücken mit den passenden Bausteinen. Einige Bausteine sind Ablenker."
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
        "anzahl"
       ],
       "one": true
      },
      {
       "id": "g2",
       "want": [
        "double"
       ],
       "one": true
      },
      {
       "id": "g3",
       "want": [
        "return"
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
       "x": "anzahl"
      },
      {
       "id": "c2",
       "x": "double"
      },
      {
       "id": "c3",
       "x": "return"
      },
      {
       "id": "d0",
       "x": "void",
       "why": "void heißt: nichts zurück. berechneWert() liefert aber einen Wert."
      },
      {
       "id": "d1",
       "x": "200",
       "why": "200 ist ein Argument beim Aufruf. Im Methodenrumpf steht der Name des Parameters."
      },
      {
       "id": "d2",
       "x": "String",
       "why": "Punkte sind ganze Zahlen: int."
      },
      {
       "id": "d3",
       "x": "println",
       "why": "println gibt nur etwas aus. Zurückgeben heißt return."
      }
     ],
     "code": "public void gutschreiben(⟦g0⟧ anzahl)\n{\n    punkte = punkte + ⟦g1⟧;\n}\n\npublic ⟦g2⟧ berechneWert()\n{\n    ⟦g3⟧ punkte / 10.0;\n}"
    }
   ],
   "tips": [
    "Ein Parameter braucht einen Datentyp. Eine Methode mit Ergebnis braucht einen Rückgabetyp und return.",
    [
     {
      "t": "p",
      "x": "Zwei Lücken sind schon gefüllt:"
     },
     {
      "t": "code",
      "code": "public void gutschreiben(int anzahl)\n{\n    punkte = punkte + ___;\n}\n\npublic ___ berechneWert()\n{\n    return punkte / 10.0;\n}"
     }
    ],
    [
     {
      "t": "p",
      "x": "Nur noch eine Lücke ist offen. Welcher Typ hat das Ergebnis 54.0?"
     },
     {
      "t": "code",
      "code": "public ___ berechneWert()"
     }
    ]
   ],
   "solution": [
    {
     "t": "code",
     "code": "public void gutschreiben(int anzahl)\n{\n    punkte = punkte + anzahl;\n}\n\npublic double berechneWert()\n{\n    return punkte / 10.0;\n}"
    }
   ]
  },
  {
   "id": "A3",
   "nr": "3",
   "tier": "basis",
   "title": "Buchen und Wert ausgeben",
   "min": 5,
   "afb": "I",
   "vh": [
    3
   ],
   "x": {
    "e": "Zweirad Brenner hat 340 Punkte und bekommt 200 dazu. Danach soll der Wert erscheinen. Bauen Sie main aus den Bausteinen.",
    "s": "Zweirad Brenner hat 340 Punkte und bekommt 200 Punkte für eine Schulung. Danach soll der Wert in Euro erscheinen. Setzen Sie main aus den Bausteinen zusammen.",
    "f": "Zweirad Brenner hat 340 Punkte und bekommt 200 Punkte für eine Schulung. Danach soll der Wert in Euro erscheinen. Setzen Sie main aus den Bausteinen zusammen."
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
       "label": "main-Methode",
       "head": "public static void main(String[] args)\n{",
       "foot": "}",
       "want": [
        "Bonuskonto k1 = new Bonuskonto(\"Zweirad Brenner\", 340);",
        "k1.gutschreiben(200);",
        "double wert = k1.berechneWert();",
        "System.out.println(\"Wert: \" + wert + \" Euro\");"
       ],
       "ord": true,
       "ordWhy": "Erst buchen, dann den Wert berechnen und ausgeben.",
       "ph": "Bausteine hierher ziehen"
      }
     ],
     "cards": [
      {
       "id": "p0",
       "x": "Bonuskonto k1 = new Bonuskonto(\"Zweirad Brenner\", 340);"
      },
      {
       "id": "p1",
       "x": "k1.gutschreiben(200);"
      },
      {
       "id": "p2",
       "x": "double wert = k1.berechneWert();"
      },
      {
       "id": "p3",
       "x": "System.out.println(\"Wert: \" + wert + \" Euro\");"
      },
      {
       "id": "d0",
       "x": "k1.gutschreiben();",
       "why": "gutschreiben braucht ein Argument: Wie viele Punkte? `k1.gutschreiben(200);`"
      },
      {
       "id": "d1",
       "x": "int wert = k1.berechneWert();",
       "why": "berechneWert() liefert eine Kommazahl. Die Variable braucht den Typ double."
      },
      {
       "id": "d2",
       "x": "k1.berechneWert(200);",
       "why": "berechneWert() hat keinen Parameter. Die Klammern bleiben leer."
      }
     ]
    }
   ],
   "tips": [
    "Ablauf: Konto erzeugen → Punkte buchen → Wert berechnen und speichern → ausgeben.",
    [
     {
      "t": "p",
      "x": "Das Gerüst:"
     },
     {
      "t": "code",
      "code": "Bonuskonto k1 = new Bonuskonto(\"Zweirad Brenner\", 340);\nk1.gutschreiben(___);\n___ wert = k1.berechneWert();\nSystem.out.println(\"Wert: \" + wert + \" Euro\");"
     }
    ],
    [
     {
      "t": "p",
      "x": "Fast fertig. Welcher Datentyp passt zum Ergebnis von berechneWert()?"
     },
     {
      "t": "code",
      "code": "Bonuskonto k1 = new Bonuskonto(\"Zweirad Brenner\", 340);\nk1.gutschreiben(200);\n___ wert = k1.berechneWert();\nSystem.out.println(\"Wert: \" + wert + \" Euro\");"
     }
    ]
   ],
   "solution": [
    {
     "t": "code",
     "code": "Bonuskonto k1 = new Bonuskonto(\"Zweirad Brenner\", 340);\nk1.gutschreiben(200);\ndouble wert = k1.berechneWert();\nSystem.out.println(\"Wert: \" + wert + \" Euro\");",
     "title": "in main",
     "out": "Wert: 54.0 Euro"
    }
   ]
  },
  {
   "id": "A4",
   "nr": "4",
   "tier": "basis",
   "title": "Bonuskonto erweitern",
   "min": 10,
   "afb": "I",
   "vh": [
    3
   ],
   "pc": true,
   "produkt": true,
   "x": {
    "e": "Ergänzen Sie in Bonuskonto `gutschreiben(int anzahl)` und `berechneWert()`. Klicken Sie dann auf **🔍 Code prüfen**: ByteBach schreibt 200 Punkte gut und berechnet den Wert.",
    "s": "Ergänzen Sie die Klasse Bonuskonto um `gutschreiben(int anzahl)` und `berechneWert()`. Mit **🔍 Code prüfen** testet ByteBach: erst 200 Punkte gutschreiben, dann den Wert berechnen.",
    "f": "Ergänzen Sie die Klasse Bonuskonto um `gutschreiben(int anzahl)` und `berechneWert()`. Mit **🔍 Code prüfen** testet ByteBach: erst 200 Punkte gutschreiben, dann den Wert berechnen."
   },
   "items": [
    {
     "id": "c",
     "type": "code",
     "q": "Ihre neuen Methoden:",
     "starter": "",
     "checks": [
      {
       "re": "public\\s+void\\s+gutschreiben\\s*\\(\\s*int\\s+\\w+\\s*\\)",
       "ok": "gutschreiben(int …)",
       "bad": "public void gutschreiben(int anzahl)",
       "tip": {
        "e": "Der Kopf von gutschreiben stimmt noch nicht. Die Methode gibt nichts zurück. Sie bekommt die Anzahl der Punkte als ganze Zahl.",
        "s": "Der Kopf von gutschreiben passt noch nicht. Die Methode gibt nichts zurück und bekommt die Anzahl der Punkte als ganze Zahl."
       }
      },
      {
       "re": "punkte\\s*=\\s*punkte\\s*\\+\\s*\\w+\\s*;|punkte\\s*\\+=\\s*\\w+\\s*;",
       "ok": "Punkte werden addiert",
       "bad": "punkte = punkte + anzahl;",
       "tip": {
        "e": "Die Punkte werden noch nicht mehr. Der neue Stand ist der alte Stand plus die Anzahl.",
        "s": "In gutschreiben werden die Punkte noch nicht erhöht. Der neue Punktestand ist der alte plus die Anzahl."
       }
      },
      {
       "re": "public\\s+double\\s+berechneWert\\s*\\(\\s*\\)",
       "ok": "berechneWert() mit Rückgabetyp double",
       "bad": "public double berechneWert()",
       "tip": {
        "e": "Der Kopf von berechneWert stimmt noch nicht. Die Methode gibt eine Kommazahl zurück. Sie bekommt nichts.",
        "s": "Der Kopf von berechneWert passt noch nicht. Die Methode gibt eine Kommazahl zurück und hat keine Parameter."
       }
      },
      {
       "re": "return\\s+punkte\\s*/\\s*10\\.0\\s*;",
       "ok": "return mit 10.0",
       "bad": "return punkte / 10.0;",
       "tip": {
        "e": "Der Wert stimmt noch nicht. 10 Punkte sind 1 Euro. Teilen Sie durch eine Kommazahl, sonst fallen die Cent weg.",
        "s": "berechneWert liefert noch nicht den richtigen Wert. 10 Punkte sind 1 Euro wert. Teilen Sie durch eine Kommazahl, sonst schneidet Java die Nachkommastellen ab."
       }
      }
     ],
     "fb": [
      [
       "public\\s+void\\s+berechneWert",
       "berechneWert() liefert einen Wert. Statt `void` steht dort `double`."
      ],
      [
       "return\\s+punkte\\s*/\\s*10\\s*;",
       "`punkte / 10` rechnet mit ganzen Zahlen: 345 / 10 ergibt 34. Schreiben Sie `10.0`."
      ],
      [
       "gutschreiben\\s*\\(\\s*\\)",
       "Der Methodenkopf braucht einen Parameter: `gutschreiben(int anzahl)`."
      ],
      [
       "println\\s*\\(\\s*punkte\\s*/",
       "berechneWert() soll den Wert zurückgeben, nicht ausgeben: `return punkte / 10.0;`"
      ]
     ]
    },
    {
     "id": "d",
     "type": "probe",
     "q": "ByteBach testet Ihren Code:",
     "tests": [
      {
       "t": "`gutschreiben(200)` erhöht 340 auf 540 Punkte.",
       "code": "Bonuskonto k = new Bonuskonto(\"Zweirad Brenner\", 340);\nk.gutschreiben(200);",
       "objs": {
        "k": {
         "punkte": 540
        }
       }
      },
      {
       "t": "`berechneWert()` liefert danach 54.0",
       "code": "Bonuskonto k = new Bonuskonto(\"Zweirad Brenner\", 340);\nk.gutschreiben(200);\nSystem.out.println(k.berechneWert());",
       "expect": "54.0"
      }
     ]
    }
   ],
   "tips": [
    "Die beiden Methoden stehen in der Information. Sie kommen unter anzeigen(), vor die letzte Klammer.",
    [
     {
      "t": "p",
      "x": "Das Gerüst:"
     },
     {
      "t": "code",
      "code": "public void gutschreiben(int anzahl)\n{\n    punkte = ___;\n}\n\npublic ___ berechneWert()\n{\n    ___ punkte / 10.0;\n}"
     }
    ],
    [
     {
      "t": "p",
      "x": "Fast fertig:"
     },
     {
      "t": "code",
      "code": "public void gutschreiben(int anzahl)\n{\n    punkte = punkte + anzahl;\n}\n\npublic double berechneWert()\n{\n    ___\n}"
     }
    ]
   ],
   "tip3s": [
    {
     "t": "p",
     "x": "gutschreiben ist fertig wie in der Information. In berechneWert() fehlt noch die Zeile, die das Ergebnis zurückgibt."
    }
   ],
   "solution": [
    {
     "t": "code",
     "code": "public void gutschreiben(int anzahl)\n    {\n        punkte = punkte + anzahl;\n    }\n\npublic double berechneWert()\n    {\n        return punkte / 10.0;\n    }"
    }
   ]
  },
  {
   "id": "A5",
   "nr": "5",
   "tier": "standard",
   "title": "Kontostand verfolgen",
   "min": 6,
   "afb": "II",
   "vh": [
    1
   ],
   "x": {
    "e": "Was steht nach jeder Zeile in `punkte`? Was gibt die letzte Methode zurück?",
    "s": "Verfolgen Sie den Wert von `punkte` nach jeder Anweisung und notieren Sie den Rückgabewert.",
    "f": "Verfolgen Sie den Wert von `punkte` nach jeder Anweisung und notieren Sie den Rückgabewert."
   },
   "items": [
    {
     "id": "a",
     "type": "trace",
     "head": [
      "Anweisung in main",
      "punkte danach",
      "Rückgabewert"
     ],
     "rows": [
      [
       "Bonuskonto k = new Bonuskonto(\"Café Morgenrot\", 120);",
       "120",
       "=–"
      ],
      [
       "k.gutschreiben(30);",
       "150",
       "=–"
      ],
      [
       "k.einloesen(45);",
       "105",
       "=–"
      ],
      [
       "double w = k.berechneWert();",
       "105",
       "10.5"
      ]
     ]
    }
   ],
   "tips": [
    "gutschreiben addiert, einloesen zieht ab, berechneWert ändert nichts und rechnet nur.",
    "Nach dem Konstruktor: 120. Nach gutschreiben(30): 150. Weiter geht es mit einloesen(45).",
    "punkte: 120, 150, 105, 105. Wie viel Euro sind 105 Punkte (punkte / 10.0)?"
   ],
   "solution": [
    {
     "t": "table",
     "head": [
      "Anweisung",
      "punkte",
      "Rückgabe"
     ],
     "rows": [
      [
       "new … 120",
       "120",
       "–"
      ],
      [
       "gutschreiben(30)",
       "150",
       "–"
      ],
      [
       "einloesen(45)",
       "105",
       "–"
      ],
      [
       "berechneWert()",
       "105",
       "10.5"
      ]
     ]
    }
   ]
  },
  {
   "id": "A6",
   "nr": "6",
   "tier": "standard",
   "title": "Frau Roths Buchungen der Woche",
   "min": 12,
   "afb": "II",
   "vh": [
    3
   ],
   "pc": true,
   "produkt": true,
   "x": {
    "e": "Schreiben Sie `BonusTest` für diese Buchungen: Zweirad Brenner hat 340 Punkte. Er bekommt 200 für eine Schulung und löst 100 ein. Zeigen Sie das Konto und den Wert an.",
    "s": "Die Methode `einloesen(int anzahl)` (aus der Information) steht schon in `Bonuskonto`. Schreiben Sie `BonusTest` für die Buchungen der Woche: Zweirad Brenner startet mit 340 Punkten, bekommt 200 Punkte für eine Schulung und löst 100 Punkte ein. Danach zeigen Sie Konto und Wert in Euro an.",
    "f": "Die Methode `einloesen(int anzahl)` (aus der Information) steht schon in `Bonuskonto`. Schreiben Sie `BonusTest` für die Buchungen der Woche: Zweirad Brenner startet mit 340 Punkten, bekommt 200 Punkte für eine Schulung und löst 100 Punkte ein. Danach zeigen Sie Konto und Wert in Euro an."
   },
   "items": [
    {
     "id": "c",
     "type": "code",
     "q": "Ihre Klasse BonusTest:",
     "starter": "",
     "checks": [
      {
       "re": "new\\s+Bonuskonto\\s*\\(\\s*\"Zweirad Brenner\"\\s*,\\s*340\\s*\\)",
       "ok": "Konto mit 340 Punkten",
       "bad": "new Bonuskonto(\"Zweirad Brenner\", 340)",
       "tip": {
        "e": "Das Konto von Zweirad Brenner mit 340 Punkten fehlt noch. Schreiben Sie den Namen genau so.",
        "s": "Das Konto für Zweirad Brenner mit 340 Punkten wird noch nicht erzeugt. Achten Sie auf die genaue Schreibweise des Namens."
       }
      },
      {
       "re": "\\.gutschreiben\\s*\\(\\s*200\\s*\\)",
       "ok": "200 Punkte gutgeschrieben",
       "bad": "k1.gutschreiben(200);",
       "tip": {
        "e": "Die 200 Punkte für die Schulung fehlen noch. Rufen Sie die passende Methode am Konto auf.",
        "s": "Die 200 Punkte für die Schulung werden noch nicht gutgeschrieben. Rufen Sie dafür die passende Methode am Konto auf."
       }
      },
      {
       "re": "\\.einloesen\\s*\\(\\s*100\\s*\\)",
       "ok": "100 Punkte eingelöst",
       "bad": "k1.einloesen(100);",
       "tip": {
        "e": "Die 100 Punkte werden noch nicht eingelöst. Rufen Sie die passende Methode am Konto auf.",
        "s": "Die 100 Punkte werden noch nicht eingelöst. Rufen Sie dafür die passende Methode am Konto auf."
       }
      },
      {
       "re": "\\.berechneWert\\s*\\(\\s*\\)",
       "ok": "Wert berechnet",
       "bad": "double wert = k1.berechneWert();",
       "tip": {
        "e": "Der Wert wird noch nicht berechnet. Rufen Sie berechneWert am Konto auf.",
        "s": "Der Wert des Kontos wird noch nicht berechnet. Speichern Sie das Ergebnis von berechneWert in einer Variablen und geben Sie es aus."
       }
      }
     ],
     "fb": [
      [
       "\\.gutschreiben\\s*\\(\\s*\\)",
       "gutschreiben braucht ein Argument: `k1.gutschreiben(200);`"
      ],
      [
       "int\\s+\\w+\\s*=\\s*\\w+\\.berechneWert",
       "berechneWert() liefert double, nicht int."
      ],
      [
       "^\\s*\\w+\\.berechneWert\\s*\\(\\s*\\)\\s*;",
       "Das Ergebnis von berechneWert() geht so verloren. Speichern oder ausgeben Sie es."
      ]
     ],
     "out": "Zweirad Brenner: 440 Punkte\nWert: 44.0 Euro"
    }
   ],
   "tips": [
    "Vier Schritte: Konto erzeugen, gutschreiben, einloesen, dann anzeigen und den Wert ausgeben.",
    [
     {
      "t": "p",
      "x": "Das Gerüst:"
     },
     {
      "t": "code",
      "code": "Bonuskonto k1 = new Bonuskonto(\"Zweirad Brenner\", 340);\nk1.gutschreiben(___);\nk1.___(100);\nk1.anzeigen();\ndouble wert = ___;\nSystem.out.println(\"Wert: \" + wert + \" Euro\");"
     }
    ],
    [
     {
      "t": "p",
      "x": "Fast fertig. Wie kommt der Wert in die Variable?"
     },
     {
      "t": "code",
      "code": "Bonuskonto k1 = new Bonuskonto(\"Zweirad Brenner\", 340);\nk1.gutschreiben(200);\nk1.einloesen(100);\nk1.anzeigen();\ndouble wert = ___;\nSystem.out.println(\"Wert: \" + wert + \" Euro\");"
     }
    ]
   ],
   "tip3s": [
    {
     "t": "p",
     "x": "Die Buchungen stehen schon. Rufen Sie noch berechneWert() am Konto auf und speichern Sie das Ergebnis in einer double-Variablen."
    }
   ],
   "solution": [
    {
     "t": "code",
     "code": "public class BonusTest\n{\n    public static void main(String[] args)\n    {\n        Bonuskonto k1 = new Bonuskonto(\"Zweirad Brenner\", 340);\n        k1.gutschreiben(200);\n        k1.einloesen(100);\n        k1.anzeigen();\n        double wert = k1.berechneWert();\n        System.out.println(\"Wert: \" + wert + \" Euro\");\n    }\n}",
     "out": "Zweirad Brenner: 440 Punkte\nWert: 44.0 Euro"
    }
   ]
  },
  {
   "id": "A7",
   "nr": "7",
   "tier": "experte",
   "title": "Reicht es für eine Schulung?",
   "min": 6,
   "afb": "III",
   "vh": [
    2,
    3
   ],
   "pc": true,
   "x": {
    "e": "Eine Schulungsstunde kostet 250 Punkte. Schreiben Sie `reichtFuer(int anzahl)`. Sie gibt `true` zurück, wenn genug Punkte da sind.",
    "s": "Eine Schulungsstunde kostet 250 Punkte. Schreiben Sie die Methode `reichtFuer(int anzahl)`, die `true` liefert, wenn das Konto mindestens so viele Punkte hat, sonst `false`.",
    "f": "Eine Schulungsstunde kostet 250 Punkte. Schreiben Sie die Methode `reichtFuer(int anzahl)`, die `true` liefert, wenn das Konto mindestens so viele Punkte hat, sonst `false`."
   },
   "items": [
    {
     "id": "c",
     "type": "code",
     "q": "Ihre Methode:",
     "starter": "",
     "checks": [
      {
       "re": "public\\s+boolean\\s+reichtFuer\\s*\\(\\s*int\\s+\\w+\\s*\\)",
       "ok": "Methodenkopf mit boolean und Parameter",
       "bad": "public boolean reichtFuer(int anzahl)",
       "tip": {
        "e": "Der Kopf von reichtFuer stimmt noch nicht. Die Methode gibt true oder false zurück. Sie bekommt die Anzahl als ganze Zahl.",
        "s": "Der Kopf von reichtFuer passt noch nicht. Die Methode liefert true oder false und bekommt die benötigte Anzahl Punkte als ganze Zahl."
       }
      },
      {
       "re": "return\\s+punkte\\s*>=\\s*\\w+\\s*;",
       "ok": "Vergleich mit >=",
       "bad": "return punkte >= anzahl;",
       "tip": {
        "e": "Geben Sie direkt den Vergleich zurück: Hat das Konto genug Punkte? Genau gleich viele Punkte reichen auch.",
        "s": "Das Ergebnis passt noch nicht. Geben Sie direkt das Ergebnis des Vergleichs zurück: Hat das Konto mindestens so viele Punkte wie verlangt?"
       }
      }
     ],
     "fb": [
      [
       "return\\s+punkte\\s*>\\s*\\w+",
       "Mit > reicht es bei genau 250 Punkten nicht. „Mindestens“ heißt >=."
      ]
     ]
    },
    {
     "id": "b",
     "type": "field",
     "lbl": "b",
     "q": "Was liefert `k.reichtFuer(250)` bei einem Konto mit 250 Punkten?",
     "accept": [
      "true"
     ],
     "fb": [
      [
       "false",
       "Bei genau 250 Punkten reicht es: 250 >= 250 ist true."
      ]
     ]
    }
   ],
   "tips": [
    "Ein Vergleich wie `a >= b` ist selbst schon true oder false. Den kann man direkt zurückgeben.",
    [
     {
      "t": "code",
      "code": "public boolean reichtFuer(int anzahl)\n{\n    return ___;\n}"
     }
    ],
    [
     {
      "t": "p",
      "x": "Vergleichen Sie punkte mit anzahl. Welcher Vergleichsoperator bedeutet „mindestens“?"
     },
     {
      "t": "code",
      "code": "return punkte ___ anzahl;"
     }
    ]
   ],
   "solution": [
    {
     "t": "code",
     "code": "public boolean reichtFuer(int anzahl)\n{\n    return punkte >= anzahl;\n}"
    },
    {
     "t": "p",
     "x": "b) true"
    }
   ]
  },
  {
   "id": "A8",
   "nr": "8",
   "tier": "experte",
   "title": "Punkte übertragen",
   "min": 8,
   "afb": "III",
   "vh": [
    2,
    3
   ],
   "pc": true,
   "x": {
    "e": "Ein Kunde verschenkt Punkte an einen anderen Kunden. Schreiben Sie `uebertragen(Bonuskonto ziel, int anzahl)`.",
    "s": "Kunden dürfen Punkte an andere Kunden verschenken. Schreiben Sie `uebertragen(Bonuskonto ziel, int anzahl)`: Die Punkte werden hier abgezogen und dem Zielkonto gutgeschrieben.",
    "f": "Kunden dürfen Punkte an andere Kunden verschenken. Schreiben Sie `uebertragen(Bonuskonto ziel, int anzahl)`: Die Punkte werden hier abgezogen und dem Zielkonto gutgeschrieben."
   },
   "items": [
    {
     "id": "c",
     "type": "code",
     "q": "Ihre Methode:",
     "starter": "",
     "checks": [
      {
       "re": "public\\s+void\\s+uebertragen\\s*\\(\\s*Bonuskonto\\s+\\w+\\s*,\\s*int\\s+\\w+\\s*\\)",
       "ok": "zwei Parameter",
       "bad": "public void uebertragen(Bonuskonto ziel, int anzahl)",
       "tip": {
        "e": "Der Kopf von uebertragen stimmt noch nicht. Die Methode bekommt erst das Zielkonto, dann die Anzahl.",
        "s": "Der Kopf von uebertragen passt noch nicht. Die Methode bekommt zuerst das Zielkonto, ein Objekt der Klasse Bonuskonto, und dann die Anzahl."
       }
      },
      {
       "re": "\\w+\\.gutschreiben\\s*\\(\\s*\\w+\\s*\\)",
       "ok": "Zielkonto bekommt die Punkte",
       "bad": "ziel.gutschreiben(anzahl);",
       "tip": {
        "e": "Das Zielkonto bekommt die Punkte noch nicht. Rufen Sie am Zielkonto die Methode zum Gutschreiben auf.",
        "s": "Das Zielkonto bekommt die Punkte noch nicht. Rufen Sie am Zielkonto die Methode auf, die Punkte gutschreibt."
       }
      },
      {
       "re": "einloesen\\s*\\(\\s*\\w+\\s*\\)|punkte\\s*=\\s*punkte\\s*-",
       "ok": "Punkte werden hier abgezogen",
       "bad": "einloesen(anzahl);",
       "tip": {
        "e": "Die Punkte werden auf diesem Konto noch nicht abgezogen. Nutzen Sie die Methode zum Einlösen.",
        "s": "Die Punkte werden auf diesem Konto noch nicht abgezogen. Nutzen Sie die vorhandene Methode zum Einlösen."
       }
      }
     ],
     "fb": [
      [
       "ziel\\.punkte",
       "Auf `ziel.punkte` darf man von außen nicht zugreifen. Nutzen Sie `ziel.gutschreiben(anzahl);`"
      ]
     ]
    }
   ],
   "tips": [
    "Die Methode bekommt zwei Werte mit: das Zielkonto und die Anzahl. Nutzen Sie vorhandene Methoden.",
    [
     {
      "t": "code",
      "code": "public void uebertragen(Bonuskonto ziel, int anzahl)\n{\n    ___(anzahl);\n    ziel.___(anzahl);\n}"
     }
    ],
    [
     {
      "t": "p",
      "x": "Abziehen ist fertig. Wer bekommt die Punkte?"
     },
     {
      "t": "code",
      "code": "public void uebertragen(Bonuskonto ziel, int anzahl)\n{\n    einloesen(anzahl);\n    ___\n}"
     }
    ]
   ],
   "solution": [
    {
     "t": "code",
     "code": "public void uebertragen(Bonuskonto ziel, int anzahl)\n{\n    einloesen(anzahl);\n    ziel.gutschreiben(anzahl);\n}"
    }
   ]
  }
 ],
 "quiz": [
  {
   "type": "mc",
   "q": "Was ist in `k1.gutschreiben(200);` das Argument?",
   "opts": [
    "200",
    "gutschreiben",
    "k1",
    "anzahl"
   ],
   "a": [
    0
   ],
   "expl": "Das Argument steht beim Aufruf in den Klammern."
  },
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
   "q": "Welcher Methodenkopf passt zu `double w = k1.berechneWert();`?",
   "opts": [
    "public double berechneWert()",
    "public void berechneWert()",
    "public double berechneWert(double w)",
    "public int berechneWert()"
   ],
   "a": [
    0
   ],
   "expl": "Rückgabetyp double, keine Parameter."
  },
  {
   "type": "mc",
   "q": "Was ergibt `345 / 10` in Java?",
   "opts": [
    "34",
    "34.5",
    "35",
    "3.45"
   ],
   "a": [
    0
   ],
   "expl": "Ganze Zahlen werden ganzzahlig geteilt."
  }
 ],
 "reflexion": {
  "q": "Erklären Sie an `k1.gutschreiben(200)` und `k1.berechneWert()` den Unterschied zwischen Parameter und Rückgabewert.",
  "a": "Bei gutschreiben geht ein Wert in die Methode hinein (Argument 200 → Parameter anzahl). Bei berechneWert kommt ein Ergebnis aus der Methode heraus (return)."
 },
 "eigen": true
};
