/* 12.1-E21 (erzeugt mit tools/reihen/r4.js) */
window.CONTENT = window.CONTENT || {};
window.CONTENT["12.1-E21"] = {
 "situation": "Frau Krüger will die offenen Beträge eines Kunden auf einen Blick.",
 "ziel": {
  "e": "Am Ende der Stunde speichern Sie viele Beträge in einem Array und rechnen ihre Summe aus.",
  "s": "Am Ende der Stunde können Sie viele Beträge in einem Array speichern, über den Index darauf zugreifen und mit einer for-Schleife Summe, Höchstwert und Anzahl berechnen.",
  "f": "Am Ende der Stunde können Sie eindimensionale Arrays deklarieren, initialisieren und mit Zählschleifen traversieren, um Aggregate zu berechnen."
 },
 "ichkann": [
  "Ich kann ein [[Array]] mit Startwerten anlegen.",
  "Ich kann über den [[Index]] einen Wert lesen und ändern.",
  "Ich kann mit for und length alle Werte durchlaufen und addieren."
 ],
 "begriffe": [
  "Array",
  "Index",
  "for-Schleife",
  "Variable"
 ],
 "einstieg": [
  {
   "id": "a",
   "type": "field",
   "lbl": "a",
   "q": "Zweirad Kettenblatt hat vier offene Rechnungen. Wie viele Variablen bräuchten Sie für die Beträge mit Ihrem bisherigen Wissen?",
   "num": 4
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
    "a) vier – bei 100 Rechnungen wären es 100 Variablen.",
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
     "code": "double[] offen = {462.32, 308.21, 129.5, 899.0};"
    },
    {
     "t": "table",
     "head": [
      "**Index**",
      "0",
      "1",
      "2",
      "3"
     ],
     "rows": [
      [
       "**Wert**",
       "462.32",
       "308.21",
       "129.5",
       "899.0"
      ]
     ]
    },
    {
     "t": "ul",
     "items": [
      {
       "e": "Ein **Array** speichert viele Werte vom **gleichen Datentyp**.",
       "s": "Ein **Array** speichert mehrere Werte **desselben Datentyps** unter einem Namen.",
       "f": "Ein Array ist eine Datenstruktur fester Länge für Elemente desselben Typs."
      },
      {
       "e": "Jeder Platz hat eine Nummer, den **Index**. Er beginnt bei **0**.",
       "s": "Jeder Platz hat eine Nummer, den **Index**. Die Zählung beginnt bei **0**.",
       "f": "Die Indizierung beginnt bei 0 und endet bei length − 1."
      },
      {
       "e": "`offen.length` sagt, wie viele Plätze es gibt: 4.",
       "s": "`offen.length` liefert die Anzahl der Plätze: 4. Der letzte Index ist also 3.",
       "f": "`length` liefert die (feste) Länge."
      }
     ]
    },
    {
     "t": "code",
     "code": "System.out.println(offen[0]);\noffen[2] = 0.0;   // Rechnung bezahlt",
     "out": "462.32"
    },
    {
     "t": "box",
     "kind": "achtung",
     "x": {
      "e": "`offen[4]` gibt es nicht. Das Programm bricht ab.",
      "s": "Einen Index außerhalb von 0 bis length − 1 gibt es nicht: `offen[4]` bricht mit einer **ArrayIndexOutOfBoundsException** ab.",
      "f": "Zugriffe außerhalb von [0, length−1] lösen eine ArrayIndexOutOfBoundsException aus."
     }
    }
   ]
  },
  {
   "title": "Alle Werte durchlaufen",
   "blocks": [
    {
     "t": "code",
     "code": "double summe = 0;\nfor (int i = 0; i < offen.length; i++)\n{\n    summe = summe + offen[i];\n}\nSystem.out.println(\"Summe: \" + summe + \" Euro\");",
     "out": "Summe: 1799.03 Euro"
    },
    {
     "t": "p",
     "x": {
      "e": "Die Schleife zählt den Index von 0 bis 3 hoch. In jedem Durchlauf kommt ein Betrag dazu.",
      "s": "Die Zählschleife läuft mit `i` von 0 bis `length − 1`. In jedem Durchlauf wird ein Betrag zur Summe addiert.",
      "f": "Traversierung mit Laufindex 0 … length−1 und Akkumulation in `summe`."
     }
    }
   ]
  },
  {
   "title": "Höchsten Wert finden und zählen",
   "blocks": [
    {
     "t": "code",
     "code": "double max = offen[0];\nint anzahlHoch = 0;\nfor (int i = 0; i < offen.length; i++)\n{\n    if (offen[i] > max)\n    {\n        max = offen[i];\n    }\n    if (offen[i] > 500)\n    {\n        anzahlHoch = anzahlHoch + 1;\n    }\n}"
    },
    {
     "t": "box",
     "kind": "merke",
     "x": {
      "e": "Muster: Summe mit 0 beginnen und addieren. Höchstwert mit dem ersten Wert beginnen und vergleichen. Zähler mit 0 beginnen und erhöhen.",
      "s": "Drei Grundmuster: **Summe** (bei 0 beginnen, addieren), **Maximum** (beim ersten Wert beginnen, vergleichen), **Zähler** (bei 0 beginnen, bei Treffer erhöhen).",
      "f": "Standardalgorithmen auf Arrays: Akkumulation, Maximumsuche, bedingtes Zählen."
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
      "e": "Ein Array hat eine **feste Länge**. Kommt eine fünfte Rechnung dazu, ist kein Platz mehr. Dafür gibt es in der nächsten Stunde die ArrayList.",
      "s": "Ein Array hat eine **feste Länge**, die beim Anlegen feststeht. Kommt eine fünfte offene Rechnung hinzu, ist kein Platz mehr. Für wachsende Listen lernen Sie in der nächsten Stunde die **ArrayList** kennen.",
      "f": "Arrays sind in der Länge statisch; dynamisch wachsende Sammlungen erfordern Klassen wie ArrayList."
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
   "min": 5,
   "afb": "I",
   "vh": [
    1
   ],
   "x": {
    "e": "`String[] kunden = {\"Bäckerei Sonnenschein\", \"Zweirad Kettenblatt\", \"Café Morgenrot\"};`",
    "s": "Gegeben ist `String[] kunden = {\"Bäckerei Sonnenschein\", \"Zweirad Kettenblatt\", \"Café Morgenrot\"};`",
    "f": "Gegeben: `String[] kunden = {\"Bäckerei Sonnenschein\", \"Zweirad Kettenblatt\", \"Café Morgenrot\"};`"
   },
   "items": [
    {
     "id": "a",
     "type": "field",
     "lbl": "a",
     "q": "Welchen Wert hat `kunden.length`?",
     "num": 3
    },
    {
     "id": "b",
     "type": "field",
     "lbl": "b",
     "q": "Welcher Kunde steht in `kunden[1]`?",
     "accept": [
      "Zweirad Kettenblatt"
     ]
    },
    {
     "id": "c",
     "type": "field",
     "lbl": "c",
     "q": "Welchen Index hat „Café Morgenrot“?",
     "num": 2
    },
    {
     "id": "d",
     "type": "mc",
     "lbl": "d",
     "q": "Was passiert bei `kunden[3]`?",
     "opts": [
      "Das Programm bricht ab: Index 3 gibt es nicht.",
      "Es wird „Café Morgenrot“ ausgegeben.",
      "Java legt einen vierten Platz an."
     ],
     "a": [
      0
     ]
    }
   ],
   "hints": [
    "Der Index beginnt bei 0."
   ],
   "solution": [
    {
     "t": "p",
     "x": "a) 3 b) Zweirad Kettenblatt c) 2 d) Abbruch (ArrayIndexOutOfBoundsException)"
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
     "code": "double[] offen = {462.32, 308.21, 129.5, 899.0};\nSystem.out.println(offen.length);\nSystem.out.println(offen[3]);\noffen[2] = 0.0;\nSystem.out.println(offen[2]);"
    }
   ],
   "items": [
    {
     "id": "a",
     "type": "predict",
     "q": "Ausgabe:",
     "lines": [
      "4",
      "899.0",
      "0.0"
     ]
    }
   ],
   "hints": [
    "offen[3] ist der vierte Wert."
   ],
   "solution": [
    {
     "t": "out",
     "x": "4\n899.0\n0.0"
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
    "e": "Füllen Sie die Lücken.",
    "s": "Ergänzen Sie die Lücken.",
    "f": "Vervollständigen Sie die Summenbildung."
   },
   "items": [
    {
     "id": "a",
     "type": "gaps",
     "code": "double[] offen = {462.32, 308.21, 129.5, 899.0};\ndouble summe = ⟦⟧;\nfor (int i = 0; i < offen.⟦⟧; i++)\n{\n    summe = summe + offen[⟦⟧];\n}",
     "gaps": [
      [
       "0",
       "0.0"
      ],
      [
       "length"
      ],
      [
       "i"
      ]
     ]
    }
   ],
   "hints": [
    "Die Summe beginnt bei 0. Die Schleife läuft bis zur Länge."
   ],
   "solution": [
    {
     "t": "code",
     "code": "double summe = 0;\nfor (int i = 0; i < offen.length; i++)\n{\n    summe = summe + offen[i];\n}"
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
    "e": "Verfolgen Sie die Schleife.",
    "s": "Verfolgen Sie die Summenschleife für das Array `offen`.",
    "f": "Erstellen Sie die Wertetabelle."
   },
   "items": [
    {
     "id": "a",
     "type": "trace",
     "head": [
      "Durchlauf",
      "i",
      "offen[i]",
      "summe danach"
     ],
     "rows": [
      [
       "1",
       "0",
       "462.32",
       "462.32"
      ],
      [
       "2",
       "1",
       "308.21",
       "770.53"
      ],
      [
       "3",
       "2",
       "129.5",
       "900.03"
      ],
      [
       "4",
       "3",
       "899.0",
       "1799.03"
      ]
     ]
    }
   ],
   "hints": [
    "Im ersten Durchlauf ist i = 0."
   ],
   "solution": [
    {
     "t": "p",
     "x": "462.32 → 770.53 → 900.03 → 1799.03"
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
    "f": "Identifizieren Sie die drei Fehler."
   },
   "items": [
    {
     "id": "a",
     "type": "bugs",
     "lines": [
      "double[] offen = {462.32, 308.21, 129.5};",
      "double summe = 0;",
      "for (int i = 1; i <= offen.length; i++)",
      "{",
      "    summe = summe + offen[i];",
      "}",
      "double[] neu = new double(5);",
      "String erster = offen[0];"
     ],
     "errors": {
      "3": "Start bei 0 und < statt <=",
      "7": "eckige Klammern: new double[5]",
      "8": "offen[0] ist double, kein String"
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
    "Wo beginnt und endet der Index?",
    "Passt der Datentyp links zum Wert rechts?"
   ],
   "solution": [
    {
     "t": "ul",
     "items": [
      "Zeile 3: `for (int i = 0; i < offen.length; i++)`",
      "Zeile 7: `new double[5]`",
      "Zeile 8: `double erster = offen[0];`"
     ]
    }
   ]
  },
  {
   "id": "A6",
   "nr": "6",
   "tier": "standard",
   "title": "Auswertung für Frau Krüger",
   "min": 12,
   "afb": "II",
   "vh": [
    3
   ],
   "pc": true,
   "produkt": true,
   "x": {
    "e": "Schreiben Sie ein Programm `OffenAuswertung`. Es gibt für die vier Beträge aus: Summe, Durchschnitt, höchster Betrag und wie viele über 500 Euro sind.",
    "s": "Schreiben Sie die Klasse `OffenAuswertung`: Für die vier offenen Beträge von Zweirad Kettenblatt gibt sie Summe, Durchschnitt (auf Cent), höchsten Betrag und die Anzahl der Beträge über 500 Euro aus.",
    "f": "Implementieren Sie die Auswertung (Summe, gerundeter Durchschnitt, Maximum, Anzahl > 500 €)."
   },
   "items": [
    {
     "id": "c",
     "type": "code",
     "q": "Ihr Programm:",
     "starter": "public class OffenAuswertung\n{\n    public static void main(String[] args)\n    {\n        double[] offen = {462.32, 308.21, 129.5, 899.0};\n\n    }\n}",
     "checks": [
      {
       "re": "for\\s*\\(\\s*int\\s+\\w+\\s*=\\s*0\\s*;\\s*\\w+\\s*<\\s*\\w+\\.length",
       "ok": "Schleife von 0 bis length",
       "bad": "for (int i = 0; i < offen.length; i++)"
      },
      {
       "re": "summe\\s*=\\s*summe\\s*\\+|summe\\s*\\+=",
       "ok": "Summe wird aufaddiert",
       "bad": "summe = summe + offen[i];"
      },
      {
       "re": "/\\s*offen\\.length",
       "ok": "Durchschnitt mit length",
       "bad": "summe / offen.length"
      },
      {
       "re": "if\\s*\\(\\s*offen\\s*\\[\\s*\\w+\\s*\\]\\s*>\\s*max",
       "ok": "Vergleich für den Höchstwert",
       "bad": "if (offen[i] > max)"
      }
     ],
     "out": "Summe: 1799.03 Euro\nDurchschnitt: 449.76 Euro\nHöchster Betrag: 899.0 Euro\nÜber 500 Euro: 1"
    }
   ],
   "hints": [
    "Durchschnitt: Math.round(summe / offen.length * 100) / 100.0",
    "max beginnt mit offen[0]."
   ],
   "solution": [
    {
     "t": "code",
     "code": "double summe = 0;\ndouble max = offen[0];\nint anzahlHoch = 0;\nfor (int i = 0; i < offen.length; i++)\n{\n    summe = summe + offen[i];\n    if (offen[i] > max)\n    {\n        max = offen[i];\n    }\n    if (offen[i] > 500)\n    {\n        anzahlHoch = anzahlHoch + 1;\n    }\n}\nSystem.out.println(\"Summe: \" + summe + \" Euro\");\nSystem.out.println(\"Durchschnitt: \" + Math.round(summe / offen.length * 100) / 100.0 + \" Euro\");\nSystem.out.println(\"Höchster Betrag: \" + max + \" Euro\");\nSystem.out.println(\"Über 500 Euro: \" + anzahlHoch);"
    }
   ]
  },
  {
   "id": "A7",
   "nr": "7",
   "tier": "experte",
   "title": "Ein Array aus Rechnungen",
   "min": 10,
   "afb": "III",
   "vh": [
    3
   ],
   "pc": true,
   "x": {
    "e": "Speichern Sie drei Rechnung-Objekte in einem Array `Rechnung[]`. Zeigen Sie nur die offenen an.",
    "s": "Ein Array kann auch Objekte speichern. Legen Sie `Rechnung[] liste = new Rechnung[3];` an, füllen Sie es mit den Rechnungen 1031, 1032 und 1034 und zeigen Sie in einer Schleife nur die offenen an.",
    "f": "Speichern Sie Rechnung-Objekte in einem Array und filtern Sie in einer Schleife die offenen."
   },
   "items": [
    {
     "id": "c",
     "type": "code",
     "q": "Ihr Code:",
     "starter": "",
     "checks": [
      {
       "re": "Rechnung\\s*\\[\\s*\\]\\s*\\w+\\s*=\\s*new\\s+Rechnung\\s*\\[\\s*3\\s*\\]",
       "ok": "Array für drei Rechnungen",
       "bad": "Rechnung[] liste = new Rechnung[3];"
      },
      {
       "re": "!\\s*\\w+\\s*\\[\\s*\\w+\\s*\\]\\.isBezahlt\\s*\\(\\s*\\)",
       "ok": "nur offene",
       "bad": "if (!liste[i].isBezahlt())"
      }
     ]
    }
   ],
   "hints": [
    "liste[0] = new Rechnung(1031, 238.0, k1);",
    "Das Ausrufezeichen ! verneint: „nicht bezahlt“."
   ],
   "solution": [
    {
     "t": "code",
     "code": "Rechnung[] liste = new Rechnung[3];\nliste[0] = new Rechnung(1031, 238.0, k1);\nliste[1] = new Rechnung(1032, 462.32, k2);\nliste[2] = new Rechnung(1034, 308.21, k2);\nliste[1].bezahlen();\nfor (int i = 0; i < liste.length; i++)\n{\n    if (!liste[i].isBezahlt())\n    {\n        liste[i].anzeigen();\n    }\n}"
    }
   ]
  },
  {
   "id": "A8",
   "nr": "8",
   "tier": "experte",
   "title": "Wann reicht ein Array?",
   "min": 5,
   "afb": "III",
   "vh": [
    5
   ],
   "x": {
    "e": "Passt ein Array? Begründen Sie.",
    "s": "Entscheiden Sie jeweils, ob ein Array passt, und begründen Sie.",
    "f": "Beurteilen Sie die Eignung eines Arrays."
   },
   "items": [
    {
     "id": "a",
     "type": "open",
     "lbl": "a",
     "q": "die Umsätze der zwölf Monate eines Jahres"
    },
    {
     "id": "b",
     "type": "open",
     "lbl": "b",
     "q": "alle Rechnungen, die im Lauf des Jahres geschrieben werden"
    }
   ],
   "hints": [
    "Steht die Anzahl beim Anlegen fest?"
   ],
   "solution": [
    {
     "t": "p",
     "x": "a) Ja – genau zwölf Werte, feste Länge. b) Nein – die Anzahl wächst im Lauf des Jahres; besser eine ArrayList."
    }
   ]
  }
 ],
 "quiz": [
  {
   "type": "mc",
   "q": "`double[] b = {4.0, 7.5, 2.0};` – welchen Wert hat `b[1]`?",
   "opts": [
    "7.5",
    "4.0",
    "2.0",
    "Fehler"
   ],
   "a": [
    0
   ],
   "expl": "Index beginnt bei 0."
  },
  {
   "type": "mc",
   "q": "Was liefert `b.length`?",
   "opts": [
    "3",
    "2",
    "4",
    "7.5"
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
 "eigen": true,
 "bild": {
  "id": "IMG-12.1-E21-01",
  "alt": "Ein Auszubildender ordnet vier Belege in ein Regal mit vier nebeneinanderliegenden Fächern.",
  "cap": "Viele Werte, ein Regal: So ordnet ein Array Beträge.",
  "prompt": "Flache Vektor-Illustration im freundlichen Lehrbuchstil, Pastellfarben (Gelb #FFF1A8, Hellblau #CFE3FF, Mintgrün #D3F2D9, Rosa #FFD9E1), klare dunkle Konturen, leicht verspielt, heller Hintergrund (#FBFAF6). Motiv: In der hellen Buchhaltung eines kleinen Softwarehauses sitzt ein junger Auszubildender am Schreibtisch. Links von ihm liegen vier Belege durcheinander auf dem Tisch. Rechts steht ein langes, schmales Sortierregal mit genau vier gleich großen Fächern nebeneinander; in drei Fächern steckt schon je ein Beleg, den vierten Beleg schiebt er gerade hinein. Ein freundlicher älterer Buchhalter mit Brille beugt sich über die Schulter und nickt. Ein dezenter Bogenpfeil führt von den losen Belegen zum Regal (von Unordnung zu Ordnung). Alle Personen sind divers dargestellt (Alter, Geschlecht, Herkunft). WICHTIG: keinerlei Text, Buchstaben, Ziffern, Zahlen oder Logos im Bild, auch nicht auf Bildschirmen, Papieren oder Schildern. Querformat 16:9."
 }
};
