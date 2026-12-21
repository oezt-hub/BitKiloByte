/* 12.2-E04 (erzeugt mit tools/reihen/r5.js) */
window.CONTENT = window.CONTENT || {};
window.CONTENT["12.2-E04"] = {
 "situation": "Die Datenbank kennt keine Rauten – nur Tabellen.",
 "ziel": {
  "e": "Am Ende der Lerneinheit können Sie ein ER-Modell mit drei Regeln in Tabellen umwandeln.",
  "s": "Am Ende der Lerneinheit können Sie ein ER-Modell mit drei Regeln in ein Relationenmodell überführen und Primär- und Fremdschlüssel begründet festlegen.",
  "f": "Am Ende der Lerneinheit können Sie ein ER-Modell mit drei Regeln in ein Relationenmodell überführen und Primär- und Fremdschlüssel begründet festlegen."
 },
 "ichkann": [
  "Ich kann aus jedem [[Entitätstyp]] eine Tabelle mit [[Primärschlüssel]] machen.",
  "Ich kann bei 1:n den [[Fremdschlüssel]] auf die richtige Seite setzen.",
  "Ich kann eine n:m-Beziehung mit einer eigenen Tabelle auflösen."
 ],
 "begriffe": [
  "Relationenmodell",
  "Primärschlüssel",
  "Fremdschlüssel",
  "Kardinalität"
 ],
 "einstieg": [
  {
   "id": "a",
   "type": "mc",
   "lbl": "a",
   "q": "Was speichert eine Datenbank am Ende wirklich?",
   "opts": [
    "Tabellen mit Zeilen und Spalten",
    "Rechtecke und Rauten",
    "Java-Objekte"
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
    "e": "In der Raute „darf fahren“ steht „seit“. Wo soll dieses Datum in einer Tabelle stehen?",
    "s": "Das Beziehungsattribut „seit“ hängt an der Raute „darf fahren“. In welcher Tabelle könnte es gespeichert werden?",
    "f": "Das Beziehungsattribut „seit“ hängt an der Raute „darf fahren“. In welcher Tabelle könnte es gespeichert werden?"
   }
  }
 ],
 "einstiegLsg": [
  {
   "t": "ul",
   "items": [
    "a) Tabellen mit Zeilen und Spalten. Das ER-Modell ist nur der Plan.",
    "b) Weder in mitarbeiter noch in fahrzeug passt es. Es braucht eine eigene Tabelle für die Beziehung – genau darum geht es heute."
   ]
  }
 ],
 "info": [
  {
   "title": "Das Relationenmodell",
   "blocks": [
    {
     "t": "p",
     "x": {
      "e": "Im **Relationenmodell** schreibt man jede Tabelle in einer Zeile: Name und Spalten. Der Primärschlüssel ist unterstrichen, ein Fremdschlüssel hat einen Pfeil ↑.",
      "s": "Das **Relationenmodell** beschreibt jede Tabelle (Relation) in einer Zeile: Tabellenname und Attribute. Der **Primärschlüssel** wird unterstrichen, ein **Fremdschlüssel** mit ↑ markiert.",
      "f": "Das **Relationenmodell** beschreibt jede Tabelle (Relation) in einer Zeile: Tabellenname und Attribute. Der **Primärschlüssel** wird unterstrichen, ein **Fremdschlüssel** mit ↑ markiert."
     }
    },
    {
     "t": "rel",
     "title": "Zwei Tabellen der Fuhrpark-Datenbank",
     "tabs": [
      {
       "n": "mitarbeiter",
       "a": [
        "persnr",
        "name",
        "abteilung"
       ],
       "pk": [
        "persnr"
       ]
      },
      {
       "n": "fahrzeug",
       "a": [
        "fahrzeugnr",
        "kennzeichen",
        "modell"
       ],
       "pk": [
        "fahrzeugnr"
       ]
      }
     ]
    },
    {
     "t": "box",
     "kind": "merke",
     "x": {
      "e": "Ein **Fremdschlüssel** ist der Primärschlüssel einer anderen Tabelle. Er verbindet die Tabellen.",
      "s": "Ein **Fremdschlüssel** ist ein Attribut, das auf den Primärschlüssel einer anderen Tabelle verweist. So werden Tabellen verbunden, ohne Daten doppelt zu speichern.",
      "f": "Ein **Fremdschlüssel** ist ein Attribut, das auf den Primärschlüssel einer anderen Tabelle verweist. So werden Tabellen verbunden, ohne Daten doppelt zu speichern."
     }
    }
   ]
  },
  {
   "title": "Drei Regeln vom ER-Modell zu den Tabellen",
   "blocks": [
    {
     "t": "table",
     "head": [
      "**Regel**",
      "**Was im ER-Modell steht**",
      "**Was im Relationenmodell entsteht**"
     ],
     "rows": [
      [
       "1",
       "ein Entitätstyp",
       {
        "e": "eine eigene Tabelle. Das Schlüsselattribut wird Primärschlüssel.",
        "s": "eine eigene Tabelle; das Schlüsselattribut wird Primärschlüssel",
        "f": "eine eigene Tabelle; das Schlüsselattribut wird Primärschlüssel"
       }
      ],
      [
       "2",
       "eine 1:n-Beziehung",
       {
        "e": "Der Primärschlüssel der 1-Seite kommt als Fremdschlüssel in die Tabelle der n-Seite.",
        "s": "Der Primärschlüssel der 1-Seite wird Fremdschlüssel in der Tabelle der n-Seite.",
        "f": "Der Primärschlüssel der 1-Seite wird Fremdschlüssel in der Tabelle der n-Seite."
       }
      ],
      [
       "3",
       "eine n:m-Beziehung",
       {
        "e": "eine neue Tabelle mit beiden Primärschlüsseln. Zusammen sind sie der Primärschlüssel. Beziehungsattribute kommen dazu.",
        "s": "eine eigene Tabelle mit den Primärschlüsseln beider Seiten als Fremdschlüssel; zusammen bilden sie den Primärschlüssel. Beziehungsattribute kommen in diese Tabelle.",
        "f": "eine eigene Tabelle mit den Primärschlüsseln beider Seiten als Fremdschlüssel; zusammen bilden sie den Primärschlüssel. Beziehungsattribute kommen in diese Tabelle."
       }
      ]
     ]
    },
    {
     "t": "box",
     "kind": "tipp",
     "x": {
      "e": "Bei 1:n wandert der Schlüssel immer zum n. Merksatz: „Der Fremdschlüssel geht zu den Vielen.“",
      "s": "Merksatz für Regel 2: „Der Fremdschlüssel geht zu den Vielen.“ Eine Fahrt kennt ihr Fahrzeug – ein Fahrzeug müsste sonst eine Liste aller Fahrten speichern.",
      "f": "Merksatz für Regel 2: „Der Fremdschlüssel geht zu den Vielen.“ Eine Fahrt kennt ihr Fahrzeug – ein Fahrzeug müsste sonst eine Liste aller Fahrten speichern."
     }
    },
    {
     "t": "box",
     "kind": "profi",
     "x": {
      "e": "Bei 1:1 (Fahrzeug – Tankkarte) kommt der Fremdschlüssel in eine der beiden Tabellen, meist in die, die später dazukommt: tankkarte (kartennr, anbieter, ↑fahrzeugnr).",
      "s": "Bei 1:1 wird der Fremdschlüssel in eine der beiden Tabellen aufgenommen, üblicherweise in die abhängige: tankkarte (kartennr, anbieter, ↑fahrzeugnr).",
      "f": "Bei 1:1 wird der Fremdschlüssel in eine der beiden Tabellen aufgenommen, üblicherweise in die abhängige: tankkarte (kartennr, anbieter, ↑fahrzeugnr)."
     },
     "title": "Und bei 1:1?"
    },
    {
     "t": "anim",
     "kind": "sql",
     "title": "Wie wird aus dem ER-Modell eine Tabelle nach der anderen?",
     "sql": "",
     "noRes": true,
     "tables": [
      {
       "name": "mitarbeiter",
       "cols": [
        "persnr",
        "name"
       ],
       "rows": [
        [
         "201",
         "Lena Krüger"
        ],
        [
         "202",
         "Murat Yilmaz"
        ],
        [
         "203",
         "Sofia Wagner"
        ]
       ]
      }
     ],
     "quiz": {
      "2": {
       "q": "Ein Mitarbeiter fährt viele Fahrten. In welche Tabelle kommt persnr als Fremdschlüssel?",
       "opts": [
        "in fahrt",
        "in mitarbeiter",
        "in fahrzeug"
       ],
       "ok": 0,
       "why": "Der Fremdschlüssel geht zu den Vielen, also in fahrt."
      }
     },
     "steps": [
      {
       "tables": [
        {
         "name": "mitarbeiter",
         "cols": [
          "persnr",
          "name"
         ],
         "rows": [
          [
           "201",
           "Lena Krüger"
          ],
          [
           "202",
           "Murat Yilmaz"
          ],
          [
           "203",
           "Sofia Wagner"
          ]
         ]
        },
        {
         "name": "fahrzeug",
         "cols": [
          "fahrzeugnr",
          "kennzeichen"
         ],
         "rows": [
          [
           "1",
           "K-WS 101"
          ],
          [
           "3",
           "K-WS 12"
          ]
         ]
        }
       ],
       "k": {
        "mitarbeiter": "persnr",
        "fahrzeug": "fahrzeugnr"
       },
       "x": "Regel 1: Jeder Entitätstyp wird eine Tabelle. Aus Mitarbeiter und Fahrzeug entstehen zwei Tabellen. Das Schlüsselattribut wird Primärschlüssel."
      },
      {
       "tables": [
        {
         "name": "mitarbeiter",
         "cols": [
          "persnr",
          "name"
         ],
         "rows": [
          [
           "201",
           "Lena Krüger"
          ],
          [
           "202",
           "Murat Yilmaz"
          ],
          [
           "203",
           "Sofia Wagner"
          ]
         ]
        },
        {
         "name": "fahrzeug",
         "cols": [
          "fahrzeugnr",
          "kennzeichen"
         ],
         "rows": [
          [
           "1",
           "K-WS 101"
          ],
          [
           "3",
           "K-WS 12"
          ]
         ]
        },
        {
         "name": "fahrt",
         "cols": [
          "fahrtnr",
          "datum",
          "km"
         ],
         "rows": [
          [
           "501",
           "04.11.2026",
           "46"
          ],
          [
           "502",
           "05.11.2026",
           "112"
          ],
          [
           "503",
           "11.11.2026",
           "38"
          ]
         ]
        }
       ],
       "k": {
        "fahrt": "fahrtnr"
       },
       "x": "Auch Fahrt ist ein Entitätstyp und wird eine Tabelle. Noch weiß eine Fahrt aber nicht, wer gefahren ist und mit welchem Fahrzeug."
      },
      {
       "tables": [
        {
         "name": "mitarbeiter",
         "cols": [
          "persnr",
          "name"
         ],
         "rows": [
          [
           "201",
           "Lena Krüger"
          ],
          [
           "202",
           "Murat Yilmaz"
          ],
          [
           "203",
           "Sofia Wagner"
          ]
         ]
        },
        {
         "name": "fahrzeug",
         "cols": [
          "fahrzeugnr",
          "kennzeichen"
         ],
         "rows": [
          [
           "1",
           "K-WS 101"
          ],
          [
           "3",
           "K-WS 12"
          ]
         ]
        },
        {
         "name": "fahrt",
         "cols": [
          "fahrtnr",
          "datum",
          "km",
          "persnr",
          "fahrzeugnr"
         ],
         "rows": [
          [
           "501",
           "04.11.2026",
           "46",
           "201",
           "1"
          ],
          [
           "502",
           "05.11.2026",
           "112",
           "202",
           "3"
          ],
          [
           "503",
           "11.11.2026",
           "38",
           "203",
           "1"
          ]
         ]
        }
       ],
       "k": {
        "fahrt": "persnr",
        "mitarbeiter": "persnr"
       },
       "hl": {
        "fahrt": [
         0,
         1,
         2
        ]
       },
       "x": "Regel 2 (1:n): Ein Mitarbeiter fährt viele Fahrten. Deshalb wandert persnr als Fremdschlüssel in fahrt, also zu den Vielen. Genauso kommt fahrzeugnr in fahrt."
      },
      {
       "tables": [
        {
         "name": "mitarbeiter",
         "cols": [
          "persnr",
          "name"
         ],
         "rows": [
          [
           "201",
           "Lena Krüger"
          ],
          [
           "202",
           "Murat Yilmaz"
          ],
          [
           "203",
           "Sofia Wagner"
          ]
         ]
        },
        {
         "name": "fahrzeug",
         "cols": [
          "fahrzeugnr",
          "kennzeichen"
         ],
         "rows": [
          [
           "1",
           "K-WS 101"
          ],
          [
           "3",
           "K-WS 12"
          ]
         ]
        },
        {
         "name": "fahrt",
         "cols": [
          "fahrtnr",
          "datum",
          "km",
          "persnr",
          "fahrzeugnr"
         ],
         "rows": [
          [
           "501",
           "04.11.2026",
           "46",
           "201",
           "1"
          ],
          [
           "502",
           "05.11.2026",
           "112",
           "202",
           "3"
          ],
          [
           "503",
           "11.11.2026",
           "38",
           "203",
           "1"
          ]
         ]
        },
        {
         "name": "berechtigung",
         "cols": [
          "persnr",
          "fahrzeugnr",
          "seit"
         ],
         "rows": [
          [
           "201",
           "1",
           "01.03.2025"
          ],
          [
           "202",
           "3",
           "15.06.2024"
          ],
          [
           "203",
           "1",
           "01.09.2026"
          ]
         ]
        }
       ],
       "k": {
        "berechtigung": "persnr"
       },
       "hl": {
        "berechtigung": [
         0,
         1,
         2
        ]
       },
       "x": "Regel 3 (n:m): Ein Mitarbeiter darf mehrere Fahrzeuge fahren, ein Fahrzeug haben mehrere Fahrer. Dafür entsteht die neue Tabelle berechtigung mit beiden Schlüsseln. Das Beziehungsattribut seit kommt dazu."
      }
     ]
    }
   ]
  },
  {
   "title": "Die Fuhrpark-Datenbank als Tabellen",
   "blocks": [
    {
     "t": "er",
     "h": 430,
     "ents": [
      {
       "id": "M",
       "name": "Mitarbeiter",
       "attrs": [
        "persnr*",
        "name",
        "abteilung"
       ],
       "x": 17,
       "y": 66,
       "unten": true
      },
      {
       "id": "F",
       "name": "Fahrt",
       "attrs": [
        "fahrtnr*",
        "datum",
        "km",
        "zweck"
       ],
       "x": 50,
       "y": 66
      },
      {
       "id": "Z",
       "name": "Fahrzeug",
       "attrs": [
        "fahrzeugnr*",
        "kennzeichen",
        "modell"
       ],
       "x": 83,
       "y": 66,
       "unten": true
      }
     ],
     "rels": [
      {
       "a": "M",
       "b": "F",
       "verb": "unternimmt",
       "ca": "1",
       "cb": "n"
      },
      {
       "a": "F",
       "b": "Z",
       "verb": "nutzt",
       "ca": "n",
       "cb": "1"
      },
      {
       "a": "M",
       "b": "Z",
       "verb": "darf fahren",
       "ca": "n",
       "cb": "m",
       "mx": 50,
       "my": 16,
       "attrs": [
        "seit"
       ]
      }
     ],
     "cap": "Das ER-Modell der Fuhrpark-Datenbank"
    },
    {
     "t": "rel",
     "title": "Relationenmodell der Fuhrpark-Datenbank",
     "tabs": [
      {
       "n": "mitarbeiter",
       "a": [
        "persnr",
        "name",
        "abteilung"
       ],
       "pk": [
        "persnr"
       ]
      },
      {
       "n": "fahrzeug",
       "a": [
        "fahrzeugnr",
        "kennzeichen",
        "modell"
       ],
       "pk": [
        "fahrzeugnr"
       ]
      },
      {
       "n": "fahrt",
       "a": [
        "fahrtnr",
        "datum",
        "km",
        "zweck",
        "persnr",
        "fahrzeugnr"
       ],
       "pk": [
        "fahrtnr"
       ],
       "fk": [
        "persnr",
        "fahrzeugnr"
       ]
      },
      {
       "n": "berechtigung",
       "a": [
        "persnr",
        "fahrzeugnr",
        "seit"
       ],
       "pk": [
        "persnr",
        "fahrzeugnr"
       ],
       "fk": [
        "persnr",
        "fahrzeugnr"
       ]
      }
     ]
    },
    {
     "t": "p",
     "x": {
      "e": "Die Tabellen fahrt und berechtigung mit Daten:",
      "s": "Ausschnitt aus den Tabellen fahrt und berechtigung:",
      "f": "Ausschnitt aus den Tabellen fahrt und berechtigung:"
     },
     "more": true,
     "moreLabel": "Ausschnitt aus den Tabellen fahrt und berechtigung"
    },
    {
     "t": "table",
     "head": [
      "**fahrtnr**",
      "**datum**",
      "**km**",
      "**zweck**",
      "**persnr**",
      "**fahrzeugnr**"
     ],
     "rows": [
      [
       "501",
       "04.11.2026",
       "46",
       "Kundentermin Bäckerei Hoffmann",
       "201",
       "1"
      ],
      [
       "502",
       "05.11.2026",
       "112",
       "Kassen ausliefern",
       "202",
       "3"
      ],
      [
       "503",
       "11.11.2026",
       "38",
       "Messe Köln",
       "203",
       "1"
      ],
      [
       "504",
       "18.11.2026",
       "95",
       "Kassen ausliefern",
       "202",
       "3"
      ],
      [
       "505",
       "19.11.2026",
       "60",
       "Installation Elektro Arslan",
       "204",
       "3"
      ]
     ],
     "more": true
    },
    {
     "t": "table",
     "head": [
      "**persnr**",
      "**fahrzeugnr**",
      "**seit**"
     ],
     "rows": [
      [
       "201",
       "1",
       "01.03.2025"
      ],
      [
       "201",
       "2",
       "01.03.2025"
      ],
      [
       "202",
       "3",
       "15.06.2024"
      ],
      [
       "203",
       "1",
       "01.09.2026"
      ],
      [
       "204",
       "3",
       "10.10.2026"
      ]
     ],
     "more": true
    }
   ]
  },
  {
   "title": "Mit Fremdschlüsseln nachschlagen",
   "blocks": [
    {
     "t": "ol",
     "items": [
      {
       "e": "In fahrt steht bei Fahrt 502: fahrzeugnr 3.",
       "s": "Fahrt 502 hat den Fremdschlüssel fahrzeugnr = 3.",
       "f": "Fahrt 502 hat den Fremdschlüssel fahrzeugnr = 3."
      },
      {
       "e": "In fahrzeug sucht man die Zeile mit fahrzeugnr 3: K-WS 12, Ford Transit.",
       "s": "In der Tabelle fahrzeug liefert der Primärschlüssel 3 das Fahrzeug K-WS 12, Ford Transit.",
       "f": "In der Tabelle fahrzeug liefert der Primärschlüssel 3 das Fahrzeug K-WS 12, Ford Transit."
      },
      {
       "e": "Das Kennzeichen steht nur einmal in der Datenbank. Es kann sich nicht mehr widersprechen.",
       "s": "Das Kennzeichen ist nur einmal gespeichert – Widersprüche wie im Fahrtenbuch sind ausgeschlossen.",
       "f": "Das Kennzeichen ist nur einmal gespeichert – Widersprüche wie im Fahrtenbuch sind ausgeschlossen."
      }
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
   "title": "Welche Regel passt?",
   "min": 4,
   "afb": "I",
   "vh": [
    1
   ],
   "x": {
    "e": "Was passiert mit jedem Teil des ER-Modells? Ziehen Sie die passende Folge daneben.",
    "s": "Ordnen Sie jedem Teil des ER-Modells zu, was daraus im Relationenmodell wird.",
    "f": "Ordnen Sie jedem Teil des ER-Modells zu, was daraus im Relationenmodell wird."
   },
   "items": [
    {
     "id": "a",
     "type": "dd",
     "lbl": "a",
     "q": "Ziehen Sie die passende Karte neben jeden Teil.",
     "lay": "pairs",
     "zones": [
      {
       "id": "z0",
       "label": "Entitätstyp Fahrzeug",
       "want": [
        "eigene Tabelle fahrzeug mit Primärschlüssel fahrzeugnr"
       ],
       "one": true
      },
      {
       "id": "z1",
       "label": "1:n-Beziehung Fahrt – Fahrzeug",
       "want": [
        "fahrzeugnr kommt als Fremdschlüssel in die Tabelle fahrt"
       ],
       "one": true
      },
      {
       "id": "z2",
       "label": "n:m-Beziehung Mitarbeiter – Fahrzeug",
       "want": [
        "neue Tabelle berechtigung mit persnr und fahrzeugnr"
       ],
       "one": true
      },
      {
       "id": "z3",
       "label": "Beziehungsattribut seit",
       "want": [
        "kommt in die Tabelle berechtigung"
       ],
       "one": true
      }
     ],
     "cards": [
      {
       "id": "c0",
       "x": "eigene Tabelle fahrzeug mit Primärschlüssel fahrzeugnr",
       "code": false,
       "why": "Regel 1: Jeder Entitätstyp wird eine Tabelle."
      },
      {
       "id": "c1",
       "x": "fahrzeugnr kommt als Fremdschlüssel in die Tabelle fahrt",
       "code": false,
       "why": "Regel 2: Der Fremdschlüssel geht zu den Vielen – zur Fahrt."
      },
      {
       "id": "c2",
       "x": "neue Tabelle berechtigung mit persnr und fahrzeugnr",
       "code": false,
       "why": "Regel 3: n:m braucht eine eigene Tabelle."
      },
      {
       "id": "c3",
       "x": "kommt in die Tabelle berechtigung",
       "code": false,
       "why": "Das Beziehungsattribut gehört in die Tabelle der Beziehung."
      },
      {
       "id": "d0",
       "x": "fahrtnr kommt als Fremdschlüssel in die Tabelle fahrzeug",
       "code": false,
       "why": "Falsche Richtung: Ein Fahrzeug hat viele Fahrten. Der Fremdschlüssel geht zu den Vielen, also in fahrt."
      }
     ]
    }
   ],
   "tips": [
    "Schauen Sie in der Tabelle mit den drei Regeln nach.",
    "Regel 1 = Entitätstyp, Regel 2 = 1:n, Regel 3 = ___. Eine Karte ist falsch und bleibt übrig.",
    "Die übrige Karte setzt den Fremdschlüssel auf die 1-Seite – das ist falsch herum."
   ],
   "solution": [
    {
     "t": "ul",
     "items": [
      "Entitätstyp → eigene Tabelle",
      "1:n → fahrzeugnr als Fremdschlüssel in fahrt",
      "n:m → Tabelle berechtigung",
      "seit → in berechtigung",
      "Übrig: „fahrtnr in fahrzeug“ – falsche Richtung"
     ]
    }
   ]
  },
  {
   "id": "A2",
   "nr": "2",
   "tier": "basis",
   "title": "Mit Fremdschlüsseln nachschlagen",
   "min": 5,
   "afb": "I",
   "vh": [
    2
   ],
   "x": {
    "e": "Schlagen Sie in den Tabellen nach.",
    "s": "Beantworten Sie die Fragen, indem Sie über die Fremdschlüssel in den Tabellen nachschlagen.",
    "f": "Beantworten Sie die Fragen, indem Sie über die Fremdschlüssel in den Tabellen nachschlagen."
   },
   "blocks": [
    {
     "t": "table",
     "head": [
      "**fahrtnr**",
      "**datum**",
      "**km**",
      "**zweck**",
      "**persnr**",
      "**fahrzeugnr**"
     ],
     "rows": [
      [
       "501",
       "04.11.2026",
       "46",
       "Kundentermin Bäckerei Hoffmann",
       "201",
       "1"
      ],
      [
       "502",
       "05.11.2026",
       "112",
       "Kassen ausliefern",
       "202",
       "3"
      ],
      [
       "503",
       "11.11.2026",
       "38",
       "Messe Köln",
       "203",
       "1"
      ],
      [
       "504",
       "18.11.2026",
       "95",
       "Kassen ausliefern",
       "202",
       "3"
      ],
      [
       "505",
       "19.11.2026",
       "60",
       "Installation Elektro Arslan",
       "204",
       "3"
      ]
     ],
     "more": true
    },
    {
     "t": "table",
     "head": [
      "**fahrzeugnr**",
      "**kennzeichen**",
      "**modell**"
     ],
     "rows": [
      [
       "1",
       "K-WS 101",
       "VW ID.3"
      ],
      [
       "2",
       "K-WS 102",
       "Škoda Octavia"
      ],
      [
       "3",
       "K-WS 12",
       "Ford Transit"
      ]
     ],
     "more": true,
     "moreLabel": "Die drei Tabellen mit allen Zeilen"
    },
    {
     "t": "table",
     "head": [
      "**persnr**",
      "**name**",
      "**abteilung**"
     ],
     "rows": [
      [
       "201",
       "Sabine Krüger",
       "Vertrieb"
      ],
      [
       "202",
       "Murat Aydın",
       "Support"
      ],
      [
       "203",
       "Lena Vogt",
       "Vertrieb"
      ],
      [
       "204",
       "Paul Richter",
       "Support"
      ]
     ],
     "more": true
    }
   ],
   "items": [
    {
     "id": "a",
     "type": "field",
     "lbl": "a",
     "q": "Wer ist Fahrt 503 gefahren?",
     "accept": [
      "Lena Vogt",
      "Vogt",
      "Frau Vogt"
     ],
     "ph": "Name",
     "fb": [
      [
       "203",
       "Das ist die persnr. Schauen Sie damit in der Tabelle mitarbeiter nach."
      ]
     ]
    },
    {
     "id": "b",
     "type": "field",
     "lbl": "b",
     "q": "Welches Kennzeichen hatte das Fahrzeug bei Fahrt 503?",
     "accept": [
      "K-WS 101",
      "KWS 101",
      "K-WS101",
      "K WS 101"
     ],
     "ph": "Kennzeichen",
     "fb": [
      [
       "^1$",
       "1 ist die fahrzeugnr. Schauen Sie damit in der Tabelle fahrzeug nach."
      ]
     ]
    },
    {
     "id": "c",
     "type": "field",
     "lbl": "c",
     "q": "Wie viele Kilometer ist Murat Aydın im Ausschnitt insgesamt gefahren?",
     "num": 207,
     "ph": "km",
     "fb": [
      [
       "^112$|^95$",
       "Murat Aydın (202) hat zwei Fahrten. Addieren Sie beide."
      ]
     ]
    }
   ],
   "tips": [
    "Suchen Sie zuerst die Fahrt in der Tabelle fahrt. Die Fremdschlüssel führen Sie weiter.",
    "Fahrt 503: persnr ___ und fahrzeugnr ___. Mit diesen Nummern suchen Sie in mitarbeiter und fahrzeug.",
    "Fahrt 503 hat persnr 203 und fahrzeugnr 1. Murat Aydın hat die persnr 202 – suchen Sie alle Fahrten mit 202."
   ],
   "solution": [
    {
     "t": "ul",
     "items": [
      "a) Lena Vogt (persnr 203)",
      "b) K-WS 101 (fahrzeugnr 1)",
      "c) 207 km (Fahrten 502 und 504: 112 + 95)"
     ]
    }
   ]
  },
  {
   "id": "A3",
   "nr": "3",
   "tier": "standard",
   "title": "Das ER-Modell in Tabellen überführen",
   "min": 9,
   "afb": "II",
   "vh": [
    3
   ],
   "x": {
    "e": "Machen Sie aus dem ER-Modell vier Tabellen. Markieren Sie Primär- und Fremdschlüssel.",
    "s": "Überführen Sie das ER-Modell in das Relationenmodell: Verteilen Sie die Attribute auf die vier Tabellen und legen Sie Primär- und Fremdschlüssel fest.",
    "f": "Überführen Sie das ER-Modell in das Relationenmodell: Verteilen Sie die Attribute auf die vier Tabellen und legen Sie Primär- und Fremdschlüssel fest."
   },
   "blocks": [
    {
     "t": "er",
     "h": 430,
     "ents": [
      {
       "id": "M",
       "name": "Mitarbeiter",
       "attrs": [
        "persnr*",
        "name",
        "abteilung"
       ],
       "x": 17,
       "y": 66,
       "unten": true
      },
      {
       "id": "F",
       "name": "Fahrt",
       "attrs": [
        "fahrtnr*",
        "datum",
        "km",
        "zweck"
       ],
       "x": 50,
       "y": 66
      },
      {
       "id": "Z",
       "name": "Fahrzeug",
       "attrs": [
        "fahrzeugnr*",
        "kennzeichen",
        "modell"
       ],
       "x": 83,
       "y": 66,
       "unten": true
      }
     ],
     "rels": [
      {
       "a": "M",
       "b": "F",
       "verb": "unternimmt",
       "ca": "1",
       "cb": "n"
      },
      {
       "a": "F",
       "b": "Z",
       "verb": "nutzt",
       "ca": "n",
       "cb": "1"
      },
      {
       "a": "M",
       "b": "Z",
       "verb": "darf fahren",
       "ca": "n",
       "cb": "m",
       "mx": 50,
       "my": 16,
       "attrs": [
        "seit"
       ]
      }
     ],
     "cap": "Das ER-Modell der Fuhrpark-Datenbank"
    }
   ],
   "items": [
    {
     "id": "a",
     "type": "nf",
     "attrs": [
      "persnr",
      "name",
      "abteilung",
      "fahrzeugnr",
      "kennzeichen",
      "modell",
      "fahrtnr",
      "datum",
      "km",
      "zweck",
      "seit"
     ],
     "names": [
      "mitarbeiter",
      "fahrzeug",
      "fahrt",
      "berechtigung"
     ],
     "want": [
      {
       "name": "mitarbeiter",
       "attrs": [
        "persnr",
        "name",
        "abteilung"
       ],
       "pk": [
        "persnr"
       ],
       "fk": []
      },
      {
       "name": "fahrzeug",
       "attrs": [
        "fahrzeugnr",
        "kennzeichen",
        "modell"
       ],
       "pk": [
        "fahrzeugnr"
       ],
       "fk": []
      },
      {
       "name": "fahrt",
       "attrs": [
        "fahrtnr",
        "datum",
        "km",
        "zweck",
        "persnr",
        "fahrzeugnr"
       ],
       "pk": [
        "fahrtnr"
       ],
       "fk": [
        "persnr",
        "fahrzeugnr"
       ]
      },
      {
       "name": "berechtigung",
       "attrs": [
        "persnr",
        "fahrzeugnr",
        "seit"
       ],
       "pk": [
        "persnr",
        "fahrzeugnr"
       ],
       "fk": [
        "persnr",
        "fahrzeugnr"
       ]
      }
     ],
     "why": {
      "seit": "„seit“ ist das Beziehungsattribut von „darf fahren“. Es gehört in die Tabelle der n:m-Beziehung, also in berechtigung.",
      "persnr@fahrt": "Regel 2: Eine Fahrt hat genau einen Mitarbeiter. Die persnr kommt als Fremdschlüssel in die Tabelle fahrt (die n-Seite).",
      "fahrzeugnr@fahrt": "Regel 2: Eine Fahrt nutzt genau ein Fahrzeug. Die fahrzeugnr kommt als Fremdschlüssel in die Tabelle fahrt.",
      "persnr@berechtigung": "Regel 3: Die Tabelle berechtigung braucht die Schlüssel beider Seiten – auch persnr.",
      "fahrzeugnr@berechtigung": "Regel 3: Die Tabelle berechtigung braucht die Schlüssel beider Seiten – auch fahrzeugnr.",
      "name": "Der Name gehört nur zum Mitarbeiter. In anderen Tabellen reicht die persnr.",
      "kennzeichen": "Das Kennzeichen gehört nur zum Fahrzeug. In anderen Tabellen reicht die fahrzeugnr.",
      "modell": "Das Modell gehört nur zum Fahrzeug.",
      "abteilung": "Die Abteilung gehört nur zum Mitarbeiter.",
      "km": "Die Kilometer gehören zur einzelnen Fahrt.",
      "zweck": "Der Zweck gehört zur einzelnen Fahrt.",
      "datum": "Das Datum gehört zur einzelnen Fahrt."
     }
    }
   ],
   "tips": [
    "Regel 1 zuerst: Jeder Entitätstyp bekommt seine Attribute und seinen Primärschlüssel. Danach die Beziehungen.",
    "fahrt bekommt zwei Fremdschlüssel (Regel 2). berechtigung bekommt ___ und ___ und das Attribut seit (Regel 3).",
    "berechtigung (persnr, fahrzeugnr, seit): Beide Nummern sind zusammen der Primärschlüssel und jeweils Fremdschlüssel. Was fehlt noch in fahrt?"
   ],
   "solution": [
    {
     "t": "rel",
     "title": "Lösung",
     "tabs": [
      {
       "n": "mitarbeiter",
       "a": [
        "persnr",
        "name",
        "abteilung"
       ],
       "pk": [
        "persnr"
       ]
      },
      {
       "n": "fahrzeug",
       "a": [
        "fahrzeugnr",
        "kennzeichen",
        "modell"
       ],
       "pk": [
        "fahrzeugnr"
       ]
      },
      {
       "n": "fahrt",
       "a": [
        "fahrtnr",
        "datum",
        "km",
        "zweck",
        "persnr",
        "fahrzeugnr"
       ],
       "pk": [
        "fahrtnr"
       ],
       "fk": [
        "persnr",
        "fahrzeugnr"
       ]
      },
      {
       "n": "berechtigung",
       "a": [
        "persnr",
        "fahrzeugnr",
        "seit"
       ],
       "pk": [
        "persnr",
        "fahrzeugnr"
       ],
       "fk": [
        "persnr",
        "fahrzeugnr"
       ]
      }
     ]
    }
   ]
  },
  {
   "id": "A4",
   "nr": "4",
   "tier": "standard",
   "title": "Fehler im Relationenmodell finden",
   "min": 6,
   "afb": "II",
   "vh": [
    4
   ],
   "x": {
    "e": "Ein Praktikant hat das Relationenmodell aufgeschrieben. Klicken Sie die falschen Zeilen an.",
    "s": "Prüfen Sie das Relationenmodell des Praktikanten. Markieren Sie die fehlerhaften Zeilen.",
    "f": "Prüfen Sie das Relationenmodell des Praktikanten. Markieren Sie die fehlerhaften Zeilen."
   },
   "items": [
    {
     "id": "a",
     "type": "bugs",
     "lines": [
      "mitarbeiter (persnr, name, abteilung)",
      "fahrzeug (fahrzeugnr, kennzeichen, modell, ↑fahrtnr)",
      "fahrt (fahrtnr, datum, km, zweck, ↑persnr)",
      "berechtigung (↑persnr, seit)",
      "tankkarte (kartennr, anbieter, ↑fahrzeugnr)"
     ],
     "errors": {
      "2": "fahrtnr gehört nicht in fahrzeug. Ein Fahrzeug hat viele Fahrten – der Fremdschlüssel geht zu den Vielen, also fahrzeugnr in fahrt.",
      "3": "In fahrt fehlt ↑fahrzeugnr. Jede Fahrt nutzt genau ein Fahrzeug.",
      "4": "In berechtigung fehlt ↑fahrzeugnr. Die Tabelle einer n:m-Beziehung braucht die Schlüssel beider Seiten."
     }
    }
   ],
   "tips": [
    "Prüfen Sie jede Zeile mit den drei Regeln. Eine Zeile mit einer 1:1-Beziehung ist richtig.",
    "Drei Zeilen sind falsch. Achten Sie besonders auf die Fremdschlüssel in fahrzeug, fahrt und ___.",
    "Zeile 1 und 5 sind richtig. Bei 2, 3 und 4 sitzt je ein Fremdschlüssel falsch oder fehlt."
   ],
   "solution": [
    {
     "t": "ul",
     "items": [
      "Zeile 2: ↑fahrtnr gehört nicht in fahrzeug.",
      "Zeile 3: ↑fahrzeugnr fehlt in fahrt.",
      "Zeile 4: ↑fahrzeugnr fehlt in berechtigung.",
      "Zeile 1 und 5 sind richtig (tankkarte: 1:1, Fremdschlüssel in einer der beiden Tabellen)."
     ]
    }
   ]
  },
  {
   "id": "A5",
   "nr": "5",
   "tier": "standard",
   "title": "Eine neue Fahrt eintragen",
   "min": 5,
   "afb": "II",
   "vh": [
    3
   ],
   "x": {
    "e": "Lena Vogt (persnr 203) fährt am 25.11.2026 mit dem VW ID.3 (fahrzeugnr 1) 52 km zum Kunden Elektro Arslan. Was steht in der neuen Zeile?",
    "s": "Lena Vogt (persnr 203) fährt am 25.11.2026 mit dem VW ID.3 (fahrzeugnr 1) 52 km zur Elektro Arslan KG. Füllen Sie die neue Zeile der Tabelle fahrt aus (fahrtnr 506).",
    "f": "Lena Vogt (persnr 203) fährt am 25.11.2026 mit dem VW ID.3 (fahrzeugnr 1) 52 km zur Elektro Arslan KG. Füllen Sie die neue Zeile der Tabelle fahrt aus (fahrtnr 506)."
   },
   "items": [
    {
     "id": "a",
     "type": "field",
     "lbl": "a",
     "q": "persnr in der neuen Zeile",
     "num": 203,
     "ph": "Zahl",
     "fb": [
      [
       "Vogt|Lena",
       "In der Tabelle fahrt steht nur der Fremdschlüssel, nicht der Name."
      ]
     ]
    },
    {
     "id": "b",
     "type": "field",
     "lbl": "b",
     "q": "fahrzeugnr in der neuen Zeile",
     "num": 1,
     "ph": "Zahl",
     "fb": [
      [
       "K-?WS|ID",
       "In der Tabelle fahrt steht nur der Fremdschlüssel fahrzeugnr, nicht Kennzeichen oder Modell."
      ]
     ]
    },
    {
     "id": "c",
     "type": "mc",
     "lbl": "c",
     "q": "In wie vielen Tabellen muss für diese Fahrt etwas eingetragen werden?",
     "opts": [
      "nur in fahrt",
      "in fahrt und fahrzeug",
      "in fahrt, fahrzeug und mitarbeiter"
     ],
     "a": [
      0
     ]
    },
    {
     "id": "d",
     "type": "open",
     "lbl": "d",
     "q": "Warum ist das besser als im alten Fahrtenbuch?"
    }
   ],
   "tips": [
    "In die Tabelle fahrt kommen nur die Daten der Fahrt und zwei Nummern.",
    "Die neue Zeile: 506, 25.11.2026, 52, Kunde Elektro Arslan, ___, ___.",
    "Fremdschlüssel sind Nummern: persnr von Lena Vogt und fahrzeugnr des ID.3 – beides steht in der Aufgabe."
   ],
   "solution": [
    {
     "t": "ul",
     "items": [
      "a) 203",
      "b) 1",
      "c) nur in fahrt – Fahrzeug und Mitarbeiter gibt es schon.",
      "d) Name, Kennzeichen und Modell werden nicht noch einmal geschrieben. Es kann keine neue Schreibweise entstehen."
     ]
    }
   ]
  },
  {
   "id": "A6",
   "nr": "6",
   "tier": "experte",
   "title": "Die Ladesäulen als Tabellen",
   "min": 8,
   "afb": "III",
   "vh": [
    3,
    4
   ],
   "x": {
    "e": "Machen Sie aus dem Ladesäulen-Modell Tabellen. Geben Sie den Tabellen selbst Namen.",
    "s": "Überführen Sie das Ladesäulen-Modell aus E02 in ein Relationenmodell. Benennen Sie die Tabellen selbst.",
    "f": "Überführen Sie das Ladesäulen-Modell aus E02 in ein Relationenmodell. Benennen Sie die Tabellen selbst."
   },
   "blocks": [
    {
     "t": "er",
     "h": 300,
     "ents": [
      {
       "id": "S",
       "name": "Ladesäule",
       "attrs": [
        "saeulennr*",
        "standort",
        "leistung_kw"
       ],
       "x": 15,
       "y": 50
      },
      {
       "id": "V",
       "name": "Ladevorgang",
       "attrs": [
        "vorgangsnr*",
        "datum",
        "kwh"
       ],
       "x": 50,
       "y": 50
      },
      {
       "id": "Z",
       "name": "Fahrzeug",
       "attrs": [
        "fahrzeugnr*",
        "kennzeichen",
        "modell"
       ],
       "x": 85,
       "y": 50
      }
     ],
     "rels": [
      {
       "a": "V",
       "b": "S",
       "verb": "findet statt an",
       "ca": "n",
       "cb": "1"
      },
      {
       "a": "V",
       "b": "Z",
       "verb": "lädt",
       "ca": "n",
       "cb": "1"
      }
     ],
     "cap": "Das Ladesäulen-Modell aus E02"
    }
   ],
   "items": [
    {
     "id": "a",
     "type": "nf",
     "attrs": [
      "saeulennr",
      "standort",
      "leistung_kw",
      "vorgangsnr",
      "datum",
      "kwh",
      "fahrzeugnr",
      "kennzeichen",
      "modell"
     ],
     "tabs": 2,
     "want": [
      {
       "name": "ladesaeule",
       "attrs": [
        "saeulennr",
        "standort",
        "leistung_kw"
       ],
       "pk": [
        "saeulennr"
       ],
       "fk": []
      },
      {
       "name": "ladevorgang",
       "attrs": [
        "vorgangsnr",
        "datum",
        "kwh",
        "saeulennr",
        "fahrzeugnr"
       ],
       "pk": [
        "vorgangsnr"
       ],
       "fk": [
        "saeulennr",
        "fahrzeugnr"
       ]
      },
      {
       "name": "fahrzeug",
       "attrs": [
        "fahrzeugnr",
        "kennzeichen",
        "modell"
       ],
       "pk": [
        "fahrzeugnr"
       ],
       "fk": []
      }
     ],
     "why": {
      "saeulennr@ladevorgang": "Ein Ladevorgang findet an genau einer Säule statt: saeulennr kommt als Fremdschlüssel in ladevorgang.",
      "fahrzeugnr@ladevorgang": "Ein Ladevorgang lädt genau ein Fahrzeug: fahrzeugnr kommt als Fremdschlüssel in ladevorgang."
     }
    },
    {
     "id": "b",
     "type": "open",
     "lbl": "b",
     "q": "Warum braucht dieses Modell keine vierte Tabelle?"
    }
   ],
   "tips": [
    "Regel 1: drei Entitätstypen, drei Tabellen. Dann die zwei 1:n-Beziehungen.",
    "Beide Beziehungen haben das n beim Ladevorgang. Also bekommt ladevorgang ___ Fremdschlüssel.",
    "ladevorgang (vorgangsnr, datum, kwh, ↑saeulennr, ↑fahrzeugnr) – die anderen zwei Tabellen haben keinen Fremdschlüssel."
   ],
   "solution": [
    {
     "t": "rel",
     "title": "Lösung",
     "tabs": [
      {
       "n": "ladesaeule",
       "a": [
        "saeulennr",
        "standort",
        "leistung_kw"
       ],
       "pk": [
        "saeulennr"
       ]
      },
      {
       "n": "ladevorgang",
       "a": [
        "vorgangsnr",
        "datum",
        "kwh",
        "saeulennr",
        "fahrzeugnr"
       ],
       "pk": [
        "vorgangsnr"
       ],
       "fk": [
        "saeulennr",
        "fahrzeugnr"
       ]
      },
      {
       "n": "fahrzeug",
       "a": [
        "fahrzeugnr",
        "kennzeichen",
        "modell"
       ],
       "pk": [
        "fahrzeugnr"
       ]
      }
     ]
    },
    {
     "t": "p",
     "x": "b) Es gibt nur 1:n-Beziehungen. Sie werden mit Fremdschlüsseln umgesetzt (Regel 2). Eine eigene Tabelle braucht nur eine n:m-Beziehung."
    }
   ]
  }
 ],
 "quiz": [
  {
   "type": "mc",
   "q": "Was wird aus jedem Entitätstyp?",
   "opts": [
    "eine Tabelle",
    "ein Fremdschlüssel",
    "eine Zeile",
    "eine Raute"
   ],
   "a": [
    0
   ],
   "expl": "Regel 1."
  },
  {
   "type": "mc",
   "q": "Wohin kommt bei 1:n der Fremdschlüssel?",
   "opts": [
    "in die Tabelle der n-Seite",
    "in die Tabelle der 1-Seite",
    "in beide Tabellen",
    "in eine neue Tabelle"
   ],
   "a": [
    0
   ],
   "expl": "Zu den Vielen."
  },
  {
   "type": "mc",
   "q": "Wie wird n:m umgesetzt?",
   "opts": [
    "mit einer eigenen Tabelle mit beiden Schlüsseln",
    "mit einem Fremdschlüssel auf einer Seite",
    "gar nicht",
    "mit zwei Primärschlüsseln in einer Tabelle"
   ],
   "a": [
    0
   ],
   "expl": "Regel 3."
  },
  {
   "type": "mc",
   "q": "Wie markiert man einen Fremdschlüssel im Relationenmodell?",
   "opts": [
    "mit ↑",
    "unterstrichen",
    "fett",
    "kursiv"
   ],
   "a": [
    0
   ],
   "expl": "Pfeil nach oben."
  },
  {
   "type": "mc",
   "q": "Wo steht „seit“ im Relationenmodell?",
   "opts": [
    "in berechtigung",
    "in mitarbeiter",
    "in fahrzeug",
    "in fahrt"
   ],
   "a": [
    0
   ],
   "expl": "Beziehungsattribut → Tabelle der Beziehung."
  }
 ],
 "reflexion": {
  "q": "Erklären Sie einer Mitschülerin, warum der Fremdschlüssel bei 1:n auf die n-Seite kommt.",
  "a": "Jede Fahrt hat genau ein Fahrzeug – das passt in eine Spalte. Ein Fahrzeug hat viele Fahrten – die passen nicht in eine Spalte. Deshalb merkt sich die Fahrt ihr Fahrzeug."
 },
 "eigen": true,
 "bild": {
  "id": "IMG-12.2-E04-01",
  "alt": "Eine Übersetzungsmaschine: Oben werden Formen eines ER-Diagramms (Rechteck, Oval, Raute) eingeworfen, unten kommen ordentliche Tabellen mit Zeilen und Spalten heraus.",
  "prompt": "Flache Vektor-Illustration im freundlichen Lehrbuchstil, Pastellfarben (Gelb #FFF1A8, Hellblau #CFE3FF, Mintgrün #D3F2D9, Rosa #FFD6E2) mit Akzenten in Dunkelblau #2B3A8F, klare dunkle Konturen, leicht verspielt, heller Hintergrund (#FBFAF6). Ort: das helle Büro der wheresoft GmbH, eines kleinen Softwarehauses. Personen jugendlich bis jung erwachsen, divers, freundlich. Motiv: Eine Übersetzungsmaschine: Oben werden Formen eines ER-Diagramms (Rechteck, Oval, Raute) eingeworfen, unten kommen ordentliche Tabellen mit Zeilen und Spalten heraus. Kein Text, keine Buchstaben, keine Ziffern, keine Logos im Bild.",
  "format": "16:9, mindestens 1600 × 900 Pixel"
 }
};
