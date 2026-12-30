/* 12.1-E21 (erzeugt mit tools/reihen/r4.js) */
window.CONTENT = window.CONTENT || {};
window.CONTENT["12.1-E21"] = {
 "situation": "Herr Lindner will wissen: Wie viele Thermorollen gehen pro Tag raus?",
 "ziel": {
  "e": "Am Ende der Lerneinheit speichern Sie viele Werte in einem Array und rechnen ihre Summe aus.",
  "s": "Am Ende der Lerneinheit können Sie viele Werte in einem Array speichern, über den Index darauf zugreifen und mit einer for-Schleife Summe, Durchschnitt, Höchstwert und Anzahl berechnen."
 },
 "ichkann": [
  "Ich kann ein [[Array]] mit Startwerten anlegen.",
  "Ich kann über den [[Index]] einen Wert lesen und ändern.",
  "Ich kann mit for und length alle Werte durchlaufen und auswerten."
 ],
 "begriffe": [
  "Array",
  "Index",
  "for-Schleife",
  "Variable"
 ],
 "bild": {
  "id": "IMG-12.1-E21-01",
  "alt": "Ein Auszubildender ordnet vier Belege in ein Regal mit vier nebeneinanderliegenden Fächern.",
  "cap": "Fünf Tage, fünf Zahlen – und bald ein ganzes Jahr.",
  "prompt": "Flache Vektor-Illustration im freundlichen Lehrbuchstil, Pastellfarben (Gelb #FFF1A8, Hellblau #CFE3FF, Mintgrün #D3F2D9, Rosa #FFD9E1), klare dunkle Konturen, leicht verspielt, heller Hintergrund (#FBFAF6). Motiv: In der hellen Buchhaltung eines kleinen Softwarehauses sitzt ein junger Auszubildender am Schreibtisch. Links von ihm liegen vier Belege durcheinander auf dem Tisch. Rechts steht ein langes, schmales Sortierregal mit genau vier gleich großen Fächern nebeneinander; in drei Fächern steckt schon je ein Beleg, den vierten Beleg schiebt er gerade hinein. Ein freundlicher älterer Buchhalter mit Brille beugt sich über die Schulter und nickt. Ein dezenter Bogenpfeil führt von den losen Belegen zum Regal (von Unordnung zu Ordnung). Alle Personen sind divers dargestellt (Alter, Geschlecht, Herkunft). WICHTIG: keinerlei Text, Buchstaben, Ziffern, Zahlen oder Logos im Bild, auch nicht auf Bildschirmen, Papieren oder Schildern. Querformat 16:9."
 },
 "einstieg": [
  {
   "id": "a",
   "type": "field",
   "lbl": "a",
   "q": {
    "e": "Von Montag bis Freitag hat Herr Lindner die Warenausgänge notiert. Wie viele Variablen bräuchten Sie dafür mit Ihrem bisherigen Wissen?",
    "s": "Herr Lindner hat die Warenausgänge von Montag bis Freitag notiert. Wie viele Variablen bräuchten Sie mit Ihrem bisherigen Wissen, um sie zu speichern?",
    "f": "Herr Lindner hat die Warenausgänge von Montag bis Freitag notiert. Wie viele Variablen bräuchten Sie mit Ihrem bisherigen Wissen, um sie zu speichern?"
   },
   "num": 5
  },
  {
   "id": "a2",
   "type": "predict",
   "lbl": "b",
   "q": "Was gibt `for (int i = 0; i < 3; i++) { System.out.println(i); }` aus?",
   "lines": [
    "0",
    "1",
    "2"
   ]
  }
 ],
 "einstiegLsg": [
  {
   "t": "ul",
   "items": [
    "a) fünf – für ein ganzes Jahr wären es über 250 Variablen.",
    "b) 0, 1, 2"
   ]
  }
 ],
 "info": [
  {
   "title": "Viele Werte in einer Variablen",
   "blocks": [
    {
     "t": "code",
     "code": "int[] ausgaenge = {12, 7, 15, 4, 9};   // Montag bis Freitag"
    },
    {
     "t": "table",
     "head": [
      "**Index**",
      "0",
      "1",
      "2",
      "3",
      "4"
     ],
     "rows": [
      [
       "**Wert**",
       "12",
       "7",
       "15",
       "4",
       "9"
      ],
      [
       "**Tag**",
       "Mo",
       "Di",
       "Mi",
       "Do",
       "Fr"
      ]
     ]
    },
    {
     "t": "ul",
     "items": [
      {
       "e": "Ein **Array** speichert viele Werte vom **gleichen Datentyp**.",
       "s": "Ein **Array** speichert mehrere Werte **desselben Datentyps** unter einem Namen.",
       "f": "Ein **Array** speichert mehrere Werte **desselben Datentyps** unter einem Namen."
      },
      {
       "e": "Jeder Platz hat eine Nummer, den **Index**. Er beginnt bei **0**.",
       "s": "Jeder Platz hat eine Nummer, den **Index**. Gezählt wird ab **0**: Der erste Wert steht in `ausgaenge[0]`, der letzte in `ausgaenge[4]`.",
       "f": "Jeder Platz hat eine Nummer, den **Index**. Gezählt wird ab **0**: Der erste Wert steht in `ausgaenge[0]`, der letzte in `ausgaenge[4]`."
      },
      {
       "e": "`ausgaenge.length` sagt, wie viele Plätze es gibt: 5.",
       "s": "`ausgaenge.length` liefert die Anzahl der Plätze, hier 5. Der letzte Index ist immer `length − 1`.",
       "f": "`ausgaenge.length` liefert die Anzahl der Plätze, hier 5. Der letzte Index ist immer `length − 1`."
      }
     ]
    },
    {
     "t": "code",
     "code": "System.out.println(ausgaenge[0]);\nausgaenge[3] = 6;   // Korrektur: Am Donnerstag waren es 6",
     "out": "12"
    },
    {
     "t": "box",
     "kind": "achtung",
     "x": {
      "e": "`ausgaenge[5]` gibt es nicht. Das Programm bricht ab.",
      "s": "Einen Index außerhalb von 0 bis length − 1 gibt es nicht: `ausgaenge[5]` bricht mit einer **ArrayIndexOutOfBoundsException** ab.",
      "f": "Einen Index außerhalb von 0 bis length − 1 gibt es nicht: `ausgaenge[5]` bricht mit einer **ArrayIndexOutOfBoundsException** ab."
     }
    }
   ]
  },
  {
   "title": "Alle Werte durchlaufen",
   "blocks": [
    {
     "t": "code",
     "code": "int summe = 0;\nfor (int i = 0; i < ausgaenge.length; i++)\n{\n    summe = summe + ausgaenge[i];\n}\nSystem.out.println(\"Summe: \" + summe + \" Stück\");",
     "out": "Summe: 47 Stück"
    },
    {
     "t": "p",
     "x": {
      "e": "Die Schleife zählt den Index von 0 bis 4 hoch. In jedem Durchlauf kommt ein Wert dazu.",
      "s": "Die Zählschleife läuft mit `i` von 0 bis `length − 1`. In jedem Durchlauf wird ein Tageswert zur Summe addiert.",
      "f": "Die Zählschleife läuft mit `i` von 0 bis `length − 1`. In jedem Durchlauf wird ein Tageswert zur Summe addiert."
     }
    },
    {
     "t": "anim",
     "kind": "java",
     "auto": true,
     "title": "Wie wird das Array durchlaufen?",
     "files": [
      {
       "name": "Auswertung.java",
       "code": "public class Auswertung\n{\n    public static void main(String[] args)\n    {\n        int[] ausgaenge = {12, 7, 15, 4, 9};\n        int summe = 0;\n        for (int i = 0; i < ausgaenge.length; i++)\n        {\n            summe = summe + ausgaenge[i];\n        }\n        System.out.println(\"Summe: \" + summe + \" Stück\");\n    }\n}"
      }
     ],
     "main": "Auswertung",
     "max": 40
    }
   ]
  },
  {
   "title": "Durchschnitt, höchster Wert und zählen",
   "blocks": [
    {
     "t": "code",
     "code": "int max = ausgaenge[0];\nint tageUeber10 = 0;\nfor (int i = 0; i < ausgaenge.length; i++)\n{\n    if (ausgaenge[i] > max)\n    {\n        max = ausgaenge[i];\n    }\n    if (ausgaenge[i] > 10)\n    {\n        tageUeber10 = tageUeber10 + 1;\n    }\n}\ndouble schnitt = (double) summe / ausgaenge.length;"
    },
    {
     "t": "box",
     "kind": "achtung",
     "x": {
      "e": "Teilt Java zwei ganze Zahlen, fallen die Nachkommastellen weg: 47 / 5 ergibt 9. Mit `(double)` davor rechnet Java mit Komma: 9.4.",
      "s": "Teilt Java zwei ganze Zahlen (int), schneidet es die Nachkommastellen ab: `47 / 5` ergibt 9. Schreibt man `(double)` vor die Summe, rechnet Java mit Kommazahlen und liefert 9.4.",
      "f": "Teilt Java zwei ganze Zahlen (int), schneidet es die Nachkommastellen ab: `47 / 5` ergibt 9. Schreibt man `(double)` vor die Summe, rechnet Java mit Kommazahlen und liefert 9.4."
     }
    },
    {
     "t": "box",
     "kind": "merke",
     "x": {
      "e": "Muster: Summe mit 0 beginnen und addieren. Höchstwert mit dem ersten Wert beginnen und vergleichen. Zähler mit 0 beginnen und erhöhen.",
      "s": "Drei Grundmuster: **Summe** (bei 0 beginnen, addieren), **Maximum** (beim ersten Wert beginnen, vergleichen und ersetzen), **Zählen** (bei 0 beginnen, bei Treffer um 1 erhöhen).",
      "f": "Drei Grundmuster: **Summe** (bei 0 beginnen, addieren), **Maximum** (beim ersten Wert beginnen, vergleichen und ersetzen), **Zählen** (bei 0 beginnen, bei Treffer um 1 erhöhen)."
     }
    },
    {
     "t": "anim",
     "kind": "bild",
     "title": "Den höchsten Wert finden",
     "szene": "<div><p class=\"ba-t\">ausgaenge</p><div class=\"ba-heim\"><span class=\"ba-zg\" data-w=\"i\" data-k=\"zg\" data-h>i</span></div><div class=\"ba-arr\"><div><div class=\"ba-platz\" data-p=\"p0\"></div><span class=\"k\" data-k=\"w0\">12</span><small>Index 0</small></div><div><div class=\"ba-platz\" data-p=\"p1\"></div><span class=\"k\" data-k=\"w1\">7</span><small>Index 1</small></div><div><div class=\"ba-platz\" data-p=\"p2\"></div><span class=\"k\" data-k=\"w2\">15</span><small>Index 2</small></div><div><div class=\"ba-platz\" data-p=\"p3\"></div><span class=\"k\" data-k=\"w3\">4</span><small>Index 3</small></div><div><div class=\"ba-platz\" data-p=\"p4\"></div><span class=\"k\" data-k=\"w4\">9</span><small>Index 4</small></div></div></div>\n<div class=\"ba-2\" style=\"align-items:center\"><div><p class=\"ba-t p\">Der Teil für das Maximum</p><div class=\"ba-b\"><div class=\"ba-z\" data-z=\"c1\">int max = ausgaenge[0];</div><div class=\"ba-z\" data-z=\"c2\">for (int i = 0; i &lt; ausgaenge.length; i++)</div><div class=\"ba-z i1\" data-z=\"c3\">if (ausgaenge[i] &gt; max)</div><div class=\"ba-z i2\" data-z=\"c4\">max = ausgaenge[i];</div></div></div>\n<div class=\"ba-o gr\"><p>max = <span class=\"k\" data-k=\"mx\">–</span></p><p><small>Vergleich:&nbsp;</small><span class=\"k\" data-k=\"vg\">–</span></p></div></div>",
     "steps": [
      {
       "x": "Gesucht ist der Tag mit den meisten Warenausgängen. Java sieht immer nur **einen** Wert, nie alle auf einmal."
      },
      {
       "x": "`max` bekommt zuerst den ersten Wert. Bis jetzt ist 12 der höchste Wert.",
       "z": [
        "c1"
       ],
       "f": {
        "w0": "w",
        "mx": "g"
       },
       "t": {
        "mx": "12"
       },
       "flug": [
        [
         "12",
         "w0",
         "mx",
         "g"
        ]
       ]
      },
      {
       "x": "Die Schleife beginnt beim Index 0. 12 ist nicht größer als 12, `max` bleibt.",
       "z": [
        "c3"
       ],
       "f": {
        "w0": "w",
        "vg": "r"
       },
       "t": {
        "mx": "12",
        "vg": "12 > 12 → falsch"
       },
       "an": [
        "zg"
       ],
       "ort": {
        "i": "p0"
       }
      },
      {
       "x": "7 ist nicht größer als 12, `max` bleibt.",
       "z": [
        "c3"
       ],
       "f": {
        "w1": "w",
        "vg": "r"
       },
       "t": {
        "mx": "12",
        "vg": "7 > 12 → falsch"
       },
       "an": [
        "zg"
       ],
       "ort": {
        "i": "p1"
       }
      },
      {
       "x": "15 ist größer als 12. Der neue Wert **ersetzt** den alten in `max`.",
       "z": [
        "c4"
       ],
       "f": {
        "w2": "g",
        "vg": "g",
        "mx": "g"
       },
       "t": {
        "mx": "15",
        "vg": "15 > 12 → wahr"
       },
       "an": [
        "zg"
       ],
       "ort": {
        "i": "p2"
       },
       "flug": [
        [
         "15",
         "w2",
         "mx",
         "g"
        ]
       ]
      },
      {
       "x": "Ab jetzt wird mit 15 verglichen. 4 ist nicht größer.",
       "z": [
        "c3"
       ],
       "f": {
        "w3": "w",
        "vg": "r"
       },
       "t": {
        "mx": "15",
        "vg": "4 > 15 → falsch"
       },
       "an": [
        "zg"
       ],
       "ort": {
        "i": "p3"
       }
      },
      {
       "x": "Auch 9 ist nicht größer. Danach ist das Array zu Ende.",
       "z": [
        "c3"
       ],
       "f": {
        "w4": "w",
        "vg": "r"
       },
       "t": {
        "mx": "15",
        "vg": "9 > 15 → falsch"
       },
       "an": [
        "zg"
       ],
       "ort": {
        "i": "p4"
       }
      },
      {
       "x": "In `max` steht 15. Das Muster: mit dem ersten Wert beginnen, vergleichen, bei einem größeren Wert ersetzen.",
       "f": {
        "mx": "g",
        "w2": "g"
       },
       "t": {
        "mx": "15"
       }
      }
     ],
     "quiz": {
      "4": {
       "q": "Gleich ist der Wert 15 an der Reihe. Was steht danach in <code>max</code>?",
       "opts": [
        "12",
        "15",
        "27"
       ],
       "ok": 1,
       "why": "15 ist größer als 12 und ersetzt den alten Wert. Addiert wird hier nicht."
      }
     }
    }
   ]
  },
  {
   "title": "Grenzen von Arrays",
   "blocks": [
    {
     "t": "p",
     "x": {
      "e": "Ein Array hat eine **feste Länge**. Für die fünf Werktage passt das. Für alle Artikel im Lager passt es nicht: Es kommen immer neue dazu. Dafür gibt es in der nächsten Lerneinheit die ArrayList.",
      "s": "Ein Array hat eine **feste Länge**, die beim Anlegen feststeht. Für die fünf Werktage einer Woche passt das. Für alle Artikel im Lager passt es nicht, denn das Sortiment wächst. Dafür lernen Sie in der nächsten Lerneinheit die **ArrayList** kennen.",
      "f": "Ein Array hat eine **feste Länge**, die beim Anlegen feststeht. Für die fünf Werktage einer Woche passt das. Für alle Artikel im Lager passt es nicht, denn das Sortiment wächst. Dafür lernen Sie in der nächsten Lerneinheit die **ArrayList** kennen."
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
   "title": "Index und Länge",
   "min": 4,
   "afb": "I",
   "vh": [
    1
   ],
   "x": {
    "e": "`String[] tage = {\"Mo\", \"Di\", \"Mi\", \"Do\", \"Fr\"};` Ziehen Sie jeden Wert zum passenden Ausdruck.",
    "s": "Gegeben ist `String[] tage = {\"Mo\", \"Di\", \"Mi\", \"Do\", \"Fr\"};`. Ordnen Sie jedem Ausdruck seinen Wert zu.",
    "f": "Gegeben ist `String[] tage = {\"Mo\", \"Di\", \"Mi\", \"Do\", \"Fr\"};`. Ordnen Sie jedem Ausdruck seinen Wert zu."
   },
   "items": [
    {
     "id": "a",
     "type": "dd",
     "lbl": null,
     "q": null,
     "lay": "pairs",
     "zones": [
      {
       "id": "z0",
       "label": "`tage[0]`",
       "want": [
        "\"Mo\""
       ],
       "one": true
      },
      {
       "id": "z1",
       "label": "`tage[1]`",
       "want": [
        "\"Di\""
       ],
       "one": true
      },
      {
       "id": "z2",
       "label": "`tage[4]`",
       "want": [
        "\"Fr\""
       ],
       "one": true
      },
      {
       "id": "z3",
       "label": "`tage.length`",
       "want": [
        "5"
       ],
       "one": true
      }
     ],
     "cards": [
      {
       "id": "c0",
       "x": "\"Mo\"",
       "code": false,
       "why": "Der Index beginnt bei 0: tage[0] ist der erste Wert."
      },
      {
       "id": "c1",
       "x": "\"Di\"",
       "code": false,
       "why": "tage[1] ist der zweite Wert."
      },
      {
       "id": "c2",
       "x": "\"Fr\"",
       "code": false,
       "why": "Der letzte Index ist length − 1, also 4."
      },
      {
       "id": "c3",
       "x": "5",
       "code": false,
       "why": "length zählt die Plätze: fünf Tage."
      },
      {
       "id": "d0",
       "x": "\"Sa\"",
       "code": false,
       "why": "Das Array hat nur fünf Einträge, Montag bis Freitag."
      },
      {
       "id": "d1",
       "x": "4",
       "code": false,
       "why": "4 ist der letzte Index. length zählt aber die Plätze – das sind 5."
      }
     ]
    },
    {
     "id": "b",
     "type": "mc",
     "lbl": "b",
     "q": "Was passiert bei `tage[5]`?",
     "opts": [
      "Das Programm bricht ab: Den Index 5 gibt es nicht.",
      "Es wird \"Fr\" ausgegeben.",
      "Java legt einen sechsten Platz an."
     ],
     "a": [
      0
     ]
    }
   ],
   "tips": [
    "Der Index beginnt bei 0. Zählen Sie: Mo hat den Index 0.",
    "tage[0] ist \"Mo\", tage[1] ist \"Di\". Wo steht \"Fr\"? Und wie viele Plätze gibt es?",
    "\"Fr\" steht bei Index 4, length ist 5. Einen Platz mit Index 5 gibt es nicht."
   ],
   "solution": [
    {
     "t": "ul",
     "items": [
      "`tage[0]` → \"Mo\", `tage[1]` → \"Di\", `tage[4]` → \"Fr\", `tage.length` → 5",
      "b) Abbruch mit ArrayIndexOutOfBoundsException"
     ]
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
    "s": "Bestimmen Sie die Ausgabe Zeile für Zeile.",
    "f": "Bestimmen Sie die Ausgabe Zeile für Zeile."
   },
   "blocks": [
    {
     "t": "code",
     "code": "int[] ausgaenge = {12, 7, 15, 4, 9};\nSystem.out.println(ausgaenge.length);\nSystem.out.println(ausgaenge[2]);\nausgaenge[4] = 0;\nSystem.out.println(ausgaenge[4]);"
    }
   ],
   "items": [
    {
     "id": "a",
     "type": "predict",
     "q": "Ausgabe:",
     "lines": [
      "5",
      "15",
      "0"
     ],
     "fb": [
      [
       "^\\s*4\\s*\\n",
       "length zählt die Plätze: Es sind 5."
      ],
      [
       "^\\s*5\\s*\\n\\s*7",
       "Der Index beginnt bei 0: ausgaenge[2] ist der dritte Wert."
      ],
      [
       "\\n\\s*9\\s*$",
       "ausgaenge[4] wurde vorher auf 0 gesetzt."
      ]
     ]
    }
   ],
   "tips": [
    "Gehen Sie Zeile für Zeile vor. Der Index beginnt bei 0.",
    "Die erste Ausgabe ist die Anzahl der Plätze. Welcher Wert steht bei Index 2 – der zweite oder der dritte?",
    "Erste Zeile 5, zweite Zeile 15. Was steht in ausgaenge[4], nachdem die vierte Zeile gelaufen ist?"
   ],
   "solution": [
    {
     "t": "out",
     "x": "5\n15\n0"
    }
   ]
  },
  {
   "id": "A3",
   "nr": "3",
   "tier": "basis",
   "title": "Lückencode: die Summe",
   "min": 5,
   "afb": "I",
   "vh": [
    3
   ],
   "produkt": true,
   "x": {
    "e": "Ziehen Sie die passenden Bausteine in die Lücken. Drei Bausteine passen nicht.",
    "s": "Ergänzen Sie die Summenschleife. Drei Bausteine sind Ablenker.",
    "f": "Ergänzen Sie die Summenschleife. Drei Bausteine sind Ablenker."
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
        "0"
       ],
       "one": true
      },
      {
       "id": "g1",
       "want": [
        "length"
       ],
       "one": true
      },
      {
       "id": "g2",
       "want": [
        "i"
       ],
       "one": true
      }
     ],
     "cards": [
      {
       "id": "c0",
       "x": "0"
      },
      {
       "id": "c1",
       "x": "length"
      },
      {
       "id": "c2",
       "x": "i"
      },
      {
       "id": "d0",
       "x": "1",
       "why": "Die Summe beginnt bei 0. Mit 1 wäre sie am Ende um 1 zu groß."
      },
      {
       "id": "d1",
       "x": "size()",
       "why": "size() gibt es bei der ArrayList. Ein Array hat length – ohne Klammern."
      },
      {
       "id": "d2",
       "x": "summe",
       "why": "In den eckigen Klammern steht der Index, also die Zählvariable."
      }
     ],
     "code": "int[] ausgaenge = {12, 7, 15, 4, 9};\nint summe = ⟦g0⟧;\nfor (int i = 0; i < ausgaenge.⟦g1⟧; i++)\n{\n    summe = summe + ausgaenge[⟦g2⟧];\n}"
    }
   ],
   "tips": [
    "Eine Summe beginnt mit einem neutralen Startwert. Die Schleife läuft bis zur Anzahl der Plätze.",
    [
     {
      "t": "p",
      "x": "Das Gerüst:"
     },
     {
      "t": "code",
      "code": "int summe = ___;\nfor (int i = 0; i < ausgaenge.___; i++)\n{\n    summe = summe + ausgaenge[___];\n}"
     }
    ],
    [
     {
      "t": "p",
      "x": "Die ersten beiden Lücken: 0 und length. Welcher Index wird in jedem Durchlauf gelesen?"
     },
     {
      "t": "code",
      "code": "summe = summe + ausgaenge[___];"
     }
    ]
   ],
   "solution": [
    {
     "t": "code",
     "code": "int summe = 0;\nfor (int i = 0; i < ausgaenge.length; i++)\n{\n    summe = summe + ausgaenge[i];\n}"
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
    "e": "Verfolgen Sie die Summenschleife. Füllen Sie die Tabelle aus.",
    "s": "Verfolgen Sie die Summenschleife für das Array `ausgaenge` und füllen Sie die Wertetabelle aus.",
    "f": "Verfolgen Sie die Summenschleife für das Array `ausgaenge` und füllen Sie die Wertetabelle aus."
   },
   "items": [
    {
     "id": "a",
     "type": "trace",
     "head": [
      "Durchlauf",
      "i",
      "ausgaenge[i]",
      "summe danach"
     ],
     "rows": [
      [
       "1",
       "0",
       "12",
       "12"
      ],
      [
       "2",
       "1",
       "7",
       "19"
      ],
      [
       "3",
       "2",
       "15",
       "34"
      ],
      [
       "4",
       "3",
       "4",
       "38"
      ],
      [
       "5",
       "4",
       "9",
       "47"
      ]
     ]
    }
   ],
   "tips": [
    "Im ersten Durchlauf ist i = 0. summe beginnt bei 0.",
    "Durchlauf 1: i = 0, ausgaenge[0] = 12, summe danach 12. Durchlauf 2: i = 1, Wert 7, summe 19.",
    "Es geht weiter mit 15, 4 und 9. Addieren Sie jeweils zur letzten Summe."
   ],
   "solution": [
    {
     "t": "p",
     "x": "12 → 19 → 34 → 38 → 47"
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
    "e": "Klicken Sie die Zeilen mit Fehlern an.",
    "s": "Finden Sie die drei Fehler.",
    "f": "Finden Sie die drei Fehler."
   },
   "items": [
    {
     "id": "a",
     "type": "bugs",
     "lines": [
      "int[] ausgaenge = {12, 7, 15, 4, 9};",
      "int summe = 0;",
      "for (int i = 1; i <= ausgaenge.length; i++)",
      "{",
      "    summe = summe + ausgaenge[i];",
      "}",
      "int[] neu = new int(5);",
      "String erster = ausgaenge[0];"
     ],
     "errors": {
      "3": "Der Index beginnt bei 0 und endet bei length − 1: for (int i = 0; i < ausgaenge.length; i++)",
      "7": "Ein neues Array legt man mit eckigen Klammern an: new int[5]",
      "8": "Im Array stehen ganze Zahlen: int erster = ausgaenge[0];"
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
    "Prüfen Sie: Wo beginnt und endet der Index? Passen die Klammern? Passt der Datentyp links zum Wert rechts?",
    "Ein Fehler steckt im Schleifenkopf – sogar zweimal. Suchen Sie in den letzten beiden Zeilen weiter.",
    "Zeile 3 ist falsch. In Zeile 7 stimmen die Klammern nicht, in Zeile 8 der Datentyp."
   ],
   "solution": [
    {
     "t": "ul",
     "items": [
      "Zeile 3: `for (int i = 0; i < ausgaenge.length; i++)`",
      "Zeile 7: `new int[5]`",
      "Zeile 8: `int erster = ausgaenge[0];`"
     ]
    }
   ]
  },
  {
   "id": "A6",
   "nr": "6",
   "tier": "standard",
   "title": "Die Wochenauswertung für Herrn Lindner",
   "min": 12,
   "afb": "II",
   "vh": [
    3
   ],
   "pc": true,
   "produkt": true,
   "x": {
    "e": "Schreiben Sie das Programm `WochenAuswertung`. Es gibt für die fünf Tage aus: Summe, Durchschnitt, höchsten Wert und wie viele Tage über 10 Stück lagen.",
    "s": "Schreiben Sie das Programm `WochenAuswertung`. Es gibt für die Warenausgänge der Woche die Summe, den Durchschnitt pro Tag, den höchsten Tageswert und die Anzahl der Tage mit mehr als 10 Stück aus.",
    "f": "Schreiben Sie das Programm `WochenAuswertung`. Es gibt für die Warenausgänge der Woche die Summe, den Durchschnitt pro Tag, den höchsten Tageswert und die Anzahl der Tage mit mehr als 10 Stück aus."
   },
   "items": [
    {
     "id": "c",
     "type": "code",
     "q": "Ihr Programm:",
     "starter": "public class WochenAuswertung\n{\n    public static void main(String[] args)\n    {\n        int[] ausgaenge = {12, 7, 15, 4, 9};\n\n    }\n}",
     "checks": [
      {
       "re": "for\\s*\\(\\s*int\\s+\\w+\\s*=\\s*0\\s*;\\s*\\w+\\s*<\\s*ausgaenge\\.length",
       "ok": "Schleife über alle Tage",
       "bad": "for (int i = 0; i < ausgaenge.length; i++)",
       "tip": {
        "e": "Die Schleife über alle Tage fehlt oder stimmt nicht. Sie beginnt bei 0. Sie läuft, solange der Zähler kleiner als die Länge des Arrays ist.",
        "s": "Die Schleife über alle Tage fehlt oder passt nicht. Sie beginnt beim Index 0 und läuft, solange der Index kleiner als die Länge des Arrays ist."
       }
      },
      {
       "re": "\\w+\\s*=\\s*\\w+\\s*\\+\\s*ausgaenge\\s*\\[|\\+=\\s*ausgaenge\\s*\\[",
       "ok": "Summe gebildet",
       "bad": "summe = summe + ausgaenge[i];",
       "tip": {
        "e": "Die Werte werden noch nicht addiert. In jeder Runde kommt der Wert des Tages zur Summe dazu.",
        "s": "Die Werte werden noch nicht addiert. In jedem Durchlauf kommt der Wert des Tages zur Summe dazu."
       }
      },
      {
       "re": "max\\s*=\\s*ausgaenge\\s*\\[\\s*0\\s*\\]",
       "ok": "Maximum beginnt beim ersten Wert",
       "bad": "int max = ausgaenge[0];",
       "tip": {
        "e": "Das Maximum beginnt noch nicht beim ersten Wert im Array.",
        "s": "Das Maximum beginnt noch nicht beim ersten Wert des Arrays. So stimmt es auch, wenn alle Werte klein sind."
       }
      },
      {
       "re": ">\\s*10\\b",
       "ok": "Tage über 10 gezählt",
       "bad": "if (ausgaenge[i] > 10)",
       "tip": {
        "e": "Die Tage mit mehr als 10 Stück werden noch nicht gezählt. Prüfen Sie in der Schleife jeden Tag.",
        "s": "Die Tage mit mehr als 10 Stück werden noch nicht gezählt. Prüfen Sie in der Schleife jeden Tageswert."
       }
      }
     ],
     "fb": [
      [
       "<=\\s*ausgaenge\\.length",
       "Mit <= greift die Schleife zuletzt auf ausgaenge[5] zu. Richtig: i < ausgaenge.length"
      ],
      [
       "ausgaenge\\.length\\s*\\(\\s*\\)",
       "length ist bei Arrays keine Methode: ausgaenge.length ohne Klammern."
      ],
      [
       "int\\s+max\\s*=\\s*0",
       "Beginnen Sie das Maximum mit dem ersten Wert: int max = ausgaenge[0];"
      ]
     ],
     "out": "Summe: 47 Stück\nDurchschnitt: 9.4 Stück pro Tag\nHöchster Wert: 15 Stück\nTage über 10 Stück: 2"
    }
   ],
   "tips": [
    "Sie brauchen eine Schleife und darin drei Dinge: addieren, mit dem Maximum vergleichen, zählen. Den Durchschnitt rechnen Sie nach der Schleife.",
    [
     {
      "t": "p",
      "x": "Das Gerüst:"
     },
     {
      "t": "code",
      "code": "int summe = 0;\nint max = ausgaenge[0];\nint tageUeber10 = 0;\nfor (int i = 0; i < ausgaenge.length; i++)\n{\n    summe = ___;\n    if (___)\n    {\n        max = ausgaenge[i];\n    }\n    if (___)\n    {\n        tageUeber10 = tageUeber10 + 1;\n    }\n}\ndouble schnitt = (double) summe / ___;"
     }
    ],
    [
     {
      "t": "p",
      "x": "Fast fertig. Es fehlen nur die Ausgaben:"
     },
     {
      "t": "code",
      "code": "System.out.println(\"Summe: \" + summe + \" Stück\");\nSystem.out.println(\"Durchschnitt: \" + ___ + \" Stück pro Tag\");\nSystem.out.println(\"Höchster Wert: \" + ___ + \" Stück\");\nSystem.out.println(\"Tage über 10 Stück: \" + ___);"
     }
    ]
   ],
   "tip3s": [
    {
     "t": "p",
     "x": "Die Schleife addiert, vergleicht und zählt. Danach rechnen Sie den Durchschnitt mit (double) und geben die vier Werte aus."
    }
   ],
   "solution": [
    {
     "t": "code",
     "code": "public class WochenAuswertung\n{\n    public static void main(String[] args)\n    {\n        int[] ausgaenge = {12, 7, 15, 4, 9};\n        int summe = 0;\n        int max = ausgaenge[0];\n        int tageUeber10 = 0;\n        for (int i = 0; i < ausgaenge.length; i++)\n        {\n            summe = summe + ausgaenge[i];\n            if (ausgaenge[i] > max)\n            {\n                max = ausgaenge[i];\n            }\n            if (ausgaenge[i] > 10)\n            {\n                tageUeber10 = tageUeber10 + 1;\n            }\n        }\n        double schnitt = (double) summe / ausgaenge.length;\n        System.out.println(\"Summe: \" + summe + \" Stück\");\n        System.out.println(\"Durchschnitt: \" + schnitt + \" Stück pro Tag\");\n        System.out.println(\"Höchster Wert: \" + max + \" Stück\");\n        System.out.println(\"Tage über 10 Stück: \" + tageUeber10);\n    }\n}",
     "title": "WochenAuswertung.java",
     "out": "Summe: 47 Stück\nDurchschnitt: 9.4 Stück pro Tag\nHöchster Wert: 15 Stück\nTage über 10 Stück: 2"
    }
   ]
  },
  {
   "id": "A7",
   "nr": "7",
   "tier": "experte",
   "title": "Ein Array aus Artikeln",
   "min": 10,
   "afb": "III",
   "vh": [
    3
   ],
   "pc": true,
   "x": {
    "e": "Speichern Sie drei Artikel in einem Array `Artikel[]`. Zeigen Sie nur die knappen Artikel an.",
    "s": "Ein Array kann auch Objekte speichern. Legen Sie `Artikel[] liste = new Artikel[3];` an, speichern Sie die Artikel 2001, 2002 und 2003 aus der Bestandsliste darin und zeigen Sie mit einer for-Schleife nur die knappen Artikel an (`istKnapp()`).",
    "f": "Ein Array kann auch Objekte speichern. Legen Sie `Artikel[] liste = new Artikel[3];` an, speichern Sie die Artikel 2001, 2002 und 2003 aus der Bestandsliste darin und zeigen Sie mit einer for-Schleife nur die knappen Artikel an (`istKnapp()`)."
   },
   "items": [
    {
     "id": "c",
     "type": "code",
     "q": "Ihr Code:",
     "starter": "",
     "checks": [
      {
       "re": "Artikel\\s*\\[\\s*\\]\\s*\\w+\\s*=\\s*new\\s+Artikel\\s*\\[\\s*3\\s*\\]",
       "ok": "Array für drei Artikel",
       "bad": "Artikel[] liste = new Artikel[3];"
      },
      {
       "re": "\\w+\\s*\\[\\s*[0-2]\\s*\\]\\s*=\\s*new\\s+Artikel",
       "ok": "Artikel eingetragen",
       "bad": "liste[0] = new Artikel(…);",
       "tip": {
        "e": "Die Artikel stehen noch nicht im Array. Jeder Platz bekommt mit new einen eigenen Artikel.",
        "s": "Die Artikel werden noch nicht in das Array eingetragen. Jeder Platz bekommt mit new einen eigenen Artikel."
       }
      },
      {
       "re": "\\w+\\s*\\[\\s*\\w+\\s*\\]\\.istKnapp\\s*\\(\\s*\\)",
       "ok": "nur knappe Artikel",
       "bad": "if (liste[i].istKnapp())",
       "tip": {
        "e": "Die Schleife fragt die Artikel im Array noch nicht, ob sie knapp sind.",
        "s": "Die Schleife fragt die Artikel im Array noch nicht, ob sie knapp sind. Nutzen Sie dafür istKnapp."
       }
      }
     ],
     "fb": [
      [
       "new\\s+Artikel\\s*\\(\\s*3\\s*\\)",
       "Ein Array legt man mit eckigen Klammern an: new Artikel[3]."
      ],
      [
       "istKnapp\\s*\\(\\s*\\)\\s*==\\s*true",
       "istKnapp() liefert schon true oder false. `== true` ist nicht nötig."
      ]
     ],
     "out": "2002 | Etikettendrucker | 3 Stück | Printwerk AG"
    }
   ],
   "tips": [
    "Ein Array aus Objekten legt man wie ein Zahlen-Array an. Jeder Platz bekommt mit `new` einen Artikel.",
    [
     {
      "t": "p",
      "x": "Das Gerüst:"
     },
     {
      "t": "code",
      "code": "Artikel[] liste = new Artikel[3];\nliste[0] = new Artikel(2001, \"Barcode-Scanner\", 8, l1);\nliste[1] = ___;\nliste[2] = ___;\nfor (int i = 0; i < liste.length; i++)\n{\n    if (___)\n    {\n        liste[i].anzeigen();\n    }\n}"
     }
    ],
    [
     {
      "t": "p",
      "x": "Fast fertig. Welche Bedingung zeigt nur knappe Artikel?"
     },
     {
      "t": "code",
      "code": "if (liste[i].___())"
     }
    ]
   ],
   "tip3s": [
    {
     "t": "p",
     "x": "Legen Sie die Lieferanten an, füllen Sie die drei Plätze und prüfen Sie in der Schleife jeden Artikel mit istKnapp()."
    }
   ],
   "solution": [
    {
     "t": "code",
     "code": "Lieferant l1 = new Lieferant(71, \"Scantec GmbH\", \"Bielefeld\");\nLieferant l2 = new Lieferant(72, \"Printwerk AG\", \"Essen\");\nArtikel[] liste = new Artikel[3];\nliste[0] = new Artikel(2001, \"Barcode-Scanner\", 8, l1);\nliste[1] = new Artikel(2002, \"Etikettendrucker\", 3, l2);\nliste[2] = new Artikel(2003, \"Thermorollen\", 40, l2);\nfor (int i = 0; i < liste.length; i++)\n{\n    if (liste[i].istKnapp())\n    {\n        liste[i].anzeigen();\n    }\n}",
     "title": "in main",
     "out": "2002 | Etikettendrucker | 3 Stück | Printwerk AG"
    }
   ]
  },
  {
   "id": "A8",
   "nr": "8",
   "tier": "experte",
   "title": "Wann passt ein Array?",
   "min": 5,
   "afb": "III",
   "vh": [
    5
   ],
   "x": {
    "e": "Passt ein Array oder eine Liste, die mitwächst? Ziehen Sie jede Karte in die richtige Gruppe.",
    "s": "Entscheiden Sie: Passt ein Array mit fester Länge, oder braucht man eine Liste, die mitwächst? Sortieren Sie die Karten.",
    "f": "Entscheiden Sie: Passt ein Array mit fester Länge, oder braucht man eine Liste, die mitwächst? Sortieren Sie die Karten."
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
       "label": "Array (feste Länge)",
       "want": [
        "die Warenausgänge der fünf Werktage",
        "die zwölf Monatsumsätze eines Jahres",
        "die 24 Fächer eines Regals"
       ]
      },
      {
       "id": "g1",
       "label": "Liste, die mitwächst",
       "want": [
        "alle Artikel im Lager – neue kommen dazu",
        "alle Bestellungen eines Jahres",
        "die Lieferanten, mit denen wheresoft arbeitet"
       ]
      }
     ],
     "cards": [
      {
       "id": "c0_0",
       "x": "die Warenausgänge der fünf Werktage",
       "why": "Eine Woche hat immer fünf Werktage – die Anzahl steht fest."
      },
      {
       "id": "c0_1",
       "x": "die zwölf Monatsumsätze eines Jahres",
       "why": "Ein Jahr hat immer zwölf Monate."
      },
      {
       "id": "c0_2",
       "x": "die 24 Fächer eines Regals",
       "why": "Das Regal hat genau 24 Fächer – nicht mehr und nicht weniger."
      },
      {
       "id": "c1_0",
       "x": "alle Artikel im Lager – neue kommen dazu",
       "why": "Das Sortiment wächst. Beim Anlegen weiß man nicht, wie viele Artikel es werden."
      },
      {
       "id": "c1_1",
       "x": "alle Bestellungen eines Jahres",
       "why": "Wie viele Bestellungen kommen, weiß vorher niemand."
      },
      {
       "id": "c1_2",
       "x": "die Lieferanten, mit denen wheresoft arbeitet",
       "why": "Es kommen neue Lieferanten dazu, andere fallen weg."
      }
     ]
    },
    {
     "id": "b",
     "type": "open",
     "lbl": "b",
     "q": "Nach welcher Regel haben Sie entschieden?",
     "core": false
    }
   ],
   "tips": [
    "Fragen Sie bei jeder Karte: Steht die Anzahl beim Anlegen schon fest?",
    "Wochentage, Monate und Regalfächer haben eine feste Anzahl. Wie ist es bei Artikeln und Bestellungen?",
    "Array: Wochentage, Monate, Regalfächer. Für alles, was wachsen kann, braucht man eine Liste."
   ],
   "solution": [
    {
     "t": "p",
     "x": "Array: Warenausgänge der fünf Werktage, zwölf Monatsumsätze, 24 Regalfächer. Liste, die mitwächst: Artikel im Lager, Bestellungen, Lieferanten."
    },
    {
     "t": "p",
     "x": "b) Ein Array passt, wenn die Anzahl beim Anlegen feststeht. Kann sie wachsen, braucht man eine ArrayList."
    }
   ]
  }
 ],
 "quiz": [
  {
   "type": "mc",
   "q": "`int[] b = {4, 7, 2};` – welchen Wert hat `b[1]`?",
   "opts": [
    "7",
    "4",
    "2",
    "Fehler"
   ],
   "a": [
    0
   ],
   "expl": "Der Index beginnt bei 0."
  },
  {
   "type": "mc",
   "q": "Was liefert `b.length`?",
   "opts": [
    "3",
    "2",
    "4",
    "7"
   ],
   "a": [
    0
   ],
   "expl": "Anzahl der Plätze."
  },
  {
   "type": "mc",
   "q": "Welcher Schleifenkopf durchläuft alle Werte?",
   "opts": [
    "for (int i = 0; i < b.length; i++)",
    "for (int i = 1; i <= b.length; i++)",
    "for (int i = 0; i <= b.length; i++)",
    "for (int i = 1; i < b.length; i++)"
   ],
   "a": [
    0
   ],
   "expl": "Von 0 bis length − 1."
  },
  {
   "type": "mc",
   "q": "Was ist der Nachteil eines Arrays?",
   "opts": [
    "Die Länge ist fest.",
    "Es kann nur Text speichern.",
    "Man kann nicht addieren.",
    "Der Index beginnt bei 1."
   ],
   "a": [
    0
   ],
   "expl": "Feste Länge."
  }
 ],
 "reflexion": {
  "q": "Woran erkennen Sie, dass ein Array die richtige Wahl ist?",
  "a": "Wenn viele Werte desselben Datentyps zusammengehören und ihre Anzahl beim Anlegen feststeht."
 },
 "fehlerAnim": {
  "t": "anim",
  "kind": "vgl",
  "lang": "java",
  "title": "Falsch und richtig im Ablauf",
  "wrong": {
   "files": [
    [
     "Auswertung.java",
     "public class Auswertung\n{\n    public static void main(String[] args)\n    {\n        int[] ausgaenge = {12, 7, 15};\n        for (int i = 0; i <= ausgaenge.length; i++)\n        {\n            System.out.println(ausgaenge[i]);\n        }\n    }\n}"
    ]
   ],
   "main": "Auswertung"
  },
  "right": {
   "files": [
    [
     "Auswertung.java",
     "public class Auswertung\n{\n    public static void main(String[] args)\n    {\n        int[] ausgaenge = {12, 7, 15};\n        for (int i = 0; i < ausgaenge.length; i++)\n        {\n            System.out.println(ausgaenge[i]);\n        }\n    }\n}"
    ]
   ],
   "main": "Auswertung"
  },
  "max": 60
 },
 "eigen": true
};
