/* 12.2-E11 (erzeugt mit tools/reihen/r7.js) */
window.CONTENT = window.CONTENT || {};
window.CONTENT["12.2-E11"] = {
 "situation": "Herr Kaya braucht Zahlen für den Monatsbericht.",
 "ziel": {
  "e": "Am Ende der Lerneinheit können Sie aus vielen Zeilen eine Zahl machen: zählen, addieren, den Durchschnitt, das Minimum und das Maximum bilden.",
  "s": "Am Ende der Lerneinheit können Sie Kennzahlen mit den Aggregatfunktionen COUNT, SUM, AVG, MIN und MAX ermitteln, Ergebnisspalten mit AS benennen und Aggregatfunktionen mit WHERE kombinieren.",
  "f": "Am Ende der Lerneinheit können Sie Kennzahlen mit den Aggregatfunktionen COUNT, SUM, AVG, MIN und MAX ermitteln, Ergebnisspalten mit AS benennen und Aggregatfunktionen mit WHERE kombinieren."
 },
 "ichkann": [
  "Ich kann mit COUNT Zeilen zählen.",
  "Ich kann mit SUM, AVG, MIN und MAX Werte zusammenfassen ([[Aggregatfunktion]]).",
  "Ich kann Ergebnisspalten mit AS benennen und nur bestimmte Zeilen auswerten (WHERE)."
 ],
 "begriffe": [
  "Aggregatfunktion",
  "SQL",
  "NULL"
 ],
 "einstieg": [
  {
   "id": "a",
   "type": "mc",
   "lbl": "a",
   "q": "Herr Kaya fragt: „Wie viele Tickets hatten wir im November?“ Was erwartet er als Antwort?",
   "opts": [
    "eine einzige Zahl",
    "eine Liste aller Tickets",
    "die ganze Tabelle ticket"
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
    "e": "Wie würden Sie die Gesamtzeit aller Tickets ohne Datenbank ausrechnen? Beschreiben Sie Ihr Vorgehen.",
    "s": "Beschreiben Sie, wie Sie die gesamte Bearbeitungszeit aller Tickets mit der ausgedruckten Tabelle ermitteln würden. Was ist daran mühsam?",
    "f": "Beschreiben Sie, wie Sie die gesamte Bearbeitungszeit aller Tickets mit der ausgedruckten Tabelle ermitteln würden. Was ist daran mühsam?"
   }
  }
 ],
 "einstiegLsg": [
  {
   "t": "ul",
   "items": [
    "a) Eine Zahl: 16. Die Geschäftsführung will Kennzahlen, keine langen Listen.",
    "b) Alle Werte der Spalte dauer_min abschreiben und addieren. Das dauert und man verrechnet sich leicht. Eine Datenbank macht das mit einer Zeile: SUM(dauer_min)."
   ]
  }
 ],
 "info": [
  {
   "title": "Zählen mit COUNT",
   "blocks": [
    {
     "t": "code",
     "code": "SELECT COUNT(*)\nFROM ticket;",
     "title": "Wie viele Tickets gibt es?",
     "out": "16"
    },
    {
     "t": "code",
     "code": "SELECT COUNT(*)\nFROM ticket\nWHERE status = 'offen';",
     "title": "Wie viele Tickets sind noch offen?",
     "out": "4"
    },
    {
     "t": "box",
     "kind": "merke",
     "x": {
      "e": "Eine **Aggregatfunktion** macht aus vielen Zeilen einen einzigen Wert.",
      "s": "Eine **Aggregatfunktion** fasst die Werte vieler Zeilen zu einem einzigen Wert zusammen. WHERE legt vorher fest, welche Zeilen mitzählen.",
      "f": "Eine **Aggregatfunktion** fasst die Werte vieler Zeilen zu einem einzigen Wert zusammen. WHERE legt vorher fest, welche Zeilen mitzählen."
     }
    },
    {
     "t": "anim",
     "kind": "mal",
     "title": "Viele Tickets hinein, eine Zahl heraus",
     "szene": "<svg viewBox=\"0 0 1672 941\" role=\"img\" aria-label=\"Zettel fallen in einen großen Trichter. Unten zeigt ein Bildschirm eine einzige Zahl.\"><g class=\"ma-bild\"><image href=\"img/IMG-12.2-E11-01.webp\" width=\"1672\" height=\"941\"/><image href=\"img/mal/12.2-E11-flicken0.webp\" x=\"657\" y=\"0\" width=\"501\" height=\"301\"/></g><g data-k=\"leer\" data-h><rect x=\"722\" y=\"708\" width=\"276\" height=\"154\" rx=\"14\" fill=\"#e3f1fd\"/><text x=\"860\" y=\"790\" font-size=\"130\">?</text></g><g data-k=\"n6\" data-h><rect x=\"722\" y=\"708\" width=\"276\" height=\"154\" rx=\"14\" fill=\"#e3f1fd\"/><text x=\"860\" y=\"790\" font-size=\"130\">6</text></g><g data-k=\"n2\" data-h><rect x=\"722\" y=\"708\" width=\"276\" height=\"154\" rx=\"14\" fill=\"#e3f1fd\"/><text x=\"860\" y=\"790\" font-size=\"130\">2</text></g><g class=\"ma-s\" data-k=\"q1\" data-h><rect x=\"619\" y=\"888.5\" width=\"482\" height=\"47\" rx=\"12\"/><text x=\"860\" y=\"914\" font-size=\"27\">SELECT COUNT(*) FROM ticket;</text></g><g class=\"ma-s\" data-k=\"q2\" data-h><rect x=\"432\" y=\"888.5\" width=\"856\" height=\"47\" rx=\"12\"/><text x=\"860\" y=\"914\" font-size=\"27\">SELECT COUNT(*) FROM ticket WHERE status = 'offen';</text></g><clipPath id=\"ma-e11-tr\"><path d=\"M0 0H1672V340H1086Q1040 362 862 364Q690 362 646 340H0Z\"/></clipPath><g clip-path=\"url(#ma-e11-tr)\"><g data-s=\"k1\" data-c=\"727 66.5\"><image href=\"img/mal/12.2-E11-k1.webp\" x=\"665\" y=\"0\" width=\"124\" height=\"133\"/><g class=\"ma-s \"><g><rect x=\"666\" y=\"70\" width=\"122\" height=\"37\" rx=\"12\"/><text x=\"727\" y=\"90.5\" font-size=\"21\">erledigt</text></g></g></g><g data-s=\"k2\" data-c=\"974 86.5\"><image href=\"img/mal/12.2-E11-k2.webp\" x=\"931\" y=\"44\" width=\"86\" height=\"85\"/><g class=\"ma-s \"><g><rect x=\"913\" y=\"90\" width=\"122\" height=\"37\" rx=\"12\"/><text x=\"974\" y=\"110.5\" font-size=\"21\">erledigt</text></g></g></g><g data-s=\"k3\" data-c=\"1086 101\"><image href=\"img/mal/12.2-E11-k3.webp\" x=\"1023\" y=\"33\" width=\"126\" height=\"136\"/><g class=\"ma-s w\"><g><rect x=\"1044\" y=\"104.5\" width=\"84\" height=\"37\" rx=\"12\"/><text x=\"1086\" y=\"125\" font-size=\"21\">offen</text></g></g></g><g data-s=\"k4\" data-c=\"817.5 176.5\"><image href=\"img/mal/12.2-E11-k4.webp\" x=\"756\" y=\"112\" width=\"123\" height=\"129\"/><g class=\"ma-s \"><g><rect x=\"756.5\" y=\"180\" width=\"122\" height=\"37\" rx=\"12\"/><text x=\"817.5\" y=\"200.5\" font-size=\"21\">erledigt</text></g></g></g><g data-s=\"k5\" data-c=\"943 190\"><image href=\"img/mal/12.2-E11-k5.webp\" x=\"882\" y=\"124\" width=\"122\" height=\"132\"/><g class=\"ma-s w\"><g><rect x=\"901\" y=\"193.5\" width=\"84\" height=\"37\" rx=\"12\"/><text x=\"943\" y=\"214\" font-size=\"21\">offen</text></g></g></g><g data-s=\"k6\" data-c=\"1044 232.5\"><image href=\"img/mal/12.2-E11-k6.webp\" x=\"986\" y=\"169\" width=\"116\" height=\"127\"/><g class=\"ma-s \"><g><rect x=\"983\" y=\"236\" width=\"122\" height=\"37\" rx=\"12\"/><text x=\"1044\" y=\"256.5\" font-size=\"21\">erledigt</text></g></g></g></g></svg>",
     "steps": [
      {
       "x": "Jeder Zettel ist ein Ticket, also eine Zeile der Tabelle. Wir betrachten nur die sechs Zettel mit Schild: vier sind erledigt, zwei sind offen.",
       "an": [
        "leer"
       ]
      },
      {
       "x": "`COUNT(*)` wirft alle Zeilen in den Trichter. Unten kommt nur **ein** Wert heraus: 6. Die einzelnen Tickets sieht man im Ergebnis nicht mehr.",
       "an": [
        "n6",
        "q1"
       ],
       "f": {
        "q1": "w"
       },
       "ort": {
        "k1": [
         858,
         440,
         0.5,
         0,
         0
        ],
        "k2": [
         858,
         440,
         0.5,
         0,
         0
        ],
        "k3": [
         858,
         440,
         0.5,
         0,
         0
        ],
        "k4": [
         858,
         440,
         0.5,
         0,
         0
        ],
        "k5": [
         858,
         440,
         0.5,
         0,
         0
        ],
        "k6": [
         858,
         440,
         0.5,
         0,
         0
        ]
       },
       "flug": [
        {
         "w": "k1",
         "ueber": [
          [
           792.5,
           190
          ],
          [
           858,
           300
          ]
         ],
         "dauer": 1500
        },
        {
         "w": "k2",
         "ueber": [
          [
           916,
           190
          ],
          [
           858,
           300
          ]
         ],
         "dauer": 1500
        },
        {
         "w": "k3",
         "ueber": [
          [
           972,
           190
          ],
          [
           858,
           300
          ]
         ],
         "dauer": 1500
        },
        {
         "w": "k4",
         "ueber": [
          [
           837.75,
           190
          ],
          [
           858,
           300
          ]
         ],
         "dauer": 1500
        },
        {
         "w": "k5",
         "ueber": [
          [
           900.5,
           190
          ],
          [
           858,
           300
          ]
         ],
         "dauer": 1500
        },
        {
         "w": "k6",
         "ueber": [
          [
           951,
           232.5
          ],
          [
           858,
           300
          ]
         ],
         "dauer": 1500
        }
       ],
       "takt": 260
      },
      {
       "x": "Jetzt kommt eine Bedingung dazu. `WHERE status = 'offen'` sortiert **vor** dem Trichter aus: Die erledigten Tickets zählen nicht mit.",
       "an": [
        "leer",
        "q2"
       ],
       "f": {
        "q2": "w"
       },
       "ort": {
        "k1": [
         727,
         66.5,
         1,
         0,
         0.28
        ],
        "k2": [
         974,
         86.5,
         1,
         0,
         0.28
        ],
        "k4": [
         817.5,
         176.5,
         1,
         0,
         0.28
        ],
        "k6": [
         1044,
         232.5,
         1,
         0,
         0.28
        ]
       }
      },
      {
       "x": "Nur die zwei offenen Tickets fallen in den Trichter. `COUNT(*)` liefert 2.",
       "an": [
        "n2",
        "q2"
       ],
       "f": {
        "q2": "g"
       },
       "ort": {
        "k1": [
         727,
         66.5,
         1,
         0,
         0.28
        ],
        "k2": [
         974,
         86.5,
         1,
         0,
         0.28
        ],
        "k4": [
         817.5,
         176.5,
         1,
         0,
         0.28
        ],
        "k6": [
         1044,
         232.5,
         1,
         0,
         0.28
        ],
        "k3": [
         858,
         440,
         0.5,
         0,
         0
        ],
        "k5": [
         858,
         440,
         0.5,
         0,
         0
        ]
       },
       "flug": [
        {
         "w": "k3",
         "ueber": [
          [
           972,
           190
          ],
          [
           858,
           300
          ]
         ],
         "dauer": 1500
        },
        {
         "w": "k5",
         "ueber": [
          [
           900.5,
           190
          ],
          [
           858,
           300
          ]
         ],
         "dauer": 1500
        }
       ],
       "takt": 450
      },
      {
       "x": "Eine **Aggregatfunktion** macht aus vielen Zeilen einen Wert. In der ganzen Servicedatenbank sind es 16 Tickets, davon 4 offen.",
       "an": [
        "n2",
        "q2"
       ],
       "ort": {
        "k1": [
         727,
         66.5,
         1,
         0,
         0.28
        ],
        "k2": [
         974,
         86.5,
         1,
         0,
         0.28
        ],
        "k4": [
         817.5,
         176.5,
         1,
         0,
         0.28
        ],
        "k6": [
         1044,
         232.5,
         1,
         0,
         0.28
        ],
        "k3": [
         858,
         440,
         0.5,
         0,
         0
        ],
        "k5": [
         858,
         440,
         0.5,
         0,
         0
        ]
       }
      }
     ],
     "quiz": {
      "3": {
       "q": "Welche Zahl zeigt der Bildschirm gleich?",
       "opts": [
        "6",
        "4",
        "2"
       ],
       "ok": 2,
       "why": "WHERE lässt nur die offenen Tickets durch, und davon gibt es zwei."
      }
     }
    }
   ]
  },
  {
   "title": "SUM, AVG, MIN und MAX",
   "blocks": [
    {
     "t": "table",
     "head": [
      "**Funktion**",
      "**berechnet**",
      "**Beispiel**",
      "**Ergebnis**"
     ],
     "rows": [
      [
       "COUNT(*)",
       "Anzahl der Zeilen",
       "COUNT(*)",
       "16"
      ],
      [
       "SUM(spalte)",
       "Summe",
       "SUM(dauer_min)",
       "640"
      ],
      [
       "AVG(spalte)",
       "Durchschnitt",
       "AVG(dauer_min)",
       "40"
      ],
      [
       "MIN(spalte)",
       "kleinster Wert",
       "MIN(dauer_min)",
       "10"
      ],
      [
       "MAX(spalte)",
       "größter Wert",
       "MAX(dauer_min)",
       "95"
      ]
     ]
    },
    {
     "t": "code",
     "code": "SELECT SUM(dauer_min), AVG(dauer_min), MIN(dauer_min), MAX(dauer_min)\nFROM ticket;",
     "title": "Vier Kennzahlen in einer Abfrage"
    },
    {
     "t": "box",
     "kind": "achtung",
     "x": {
      "e": "Nach der Funktion steht die Spalte in Klammern: SUM(dauer_min).",
      "s": "Die Spalte steht in Klammern direkt hinter dem Funktionsnamen: SUM(dauer_min). SUM und AVG rechnen nur mit Zahlen.",
      "f": "Die Spalte steht in Klammern direkt hinter dem Funktionsnamen: SUM(dauer_min). SUM und AVG rechnen nur mit Zahlen."
     }
    },
    {
     "t": "anim",
     "kind": "sql",
     "auto": true,
     "title": "Wie rechnen COUNT und SUM?",
     "sql": "SELECT COUNT(*) AS anzahl, SUM(dauer_min) AS minuten\nFROM ticket\nWHERE status = 'erledigt'"
    }
   ]
  },
  {
   "title": "Ergebnisspalten benennen: AS",
   "blocks": [
    {
     "t": "code",
     "code": "SELECT COUNT(*) AS offene_tickets\nFROM ticket\nWHERE status = 'offen';",
     "title": "Die Spalte heißt jetzt offene_tickets"
    },
    {
     "t": "box",
     "kind": "tipp",
     "x": {
      "e": "Mit AS bekommt die Spalte einen Namen. Das liest sich im Bericht besser.",
      "s": "AS vergibt einen Namen (Alias) für die Ergebnisspalte. Der Bericht wird dadurch lesbarer.",
      "f": "AS vergibt einen Namen (Alias) für die Ergebnisspalte. Der Bericht wird dadurch lesbarer."
     }
    }
   ]
  },
  {
   "title": "COUNT und NULL",
   "blocks": [
    {
     "t": "p",
     "x": {
      "e": "COUNT(*) zählt alle Zeilen. COUNT(spalte) zählt nur Zeilen, in denen ein Wert steht.",
      "s": "COUNT(*) zählt alle Zeilen. COUNT(spalte) zählt nur die Zeilen, in denen die Spalte einen Wert hat – NULL wird übersprungen.",
      "f": "COUNT(*) zählt alle Zeilen. COUNT(spalte) zählt nur die Zeilen, in denen die Spalte einen Wert hat – NULL wird übersprungen."
     }
    },
    {
     "t": "code",
     "code": "SELECT COUNT(*), COUNT(mitarbeiternr)\nFROM ticket;",
     "title": "16 Tickets, aber nur 14 mit Bearbeiter",
     "out": "16 | 14"
    },
    {
     "t": "box",
     "kind": "tipp",
     "x": {
      "e": "COUNT(DISTINCT kundennr) zählt jede Kundennummer nur einmal.",
      "s": "COUNT(DISTINCT spalte) zählt jeden verschiedenen Wert nur einmal – etwa, wie viele verschiedene Kunden sich gemeldet haben.",
      "f": "COUNT(DISTINCT spalte) zählt jeden verschiedenen Wert nur einmal – etwa, wie viele verschiedene Kunden sich gemeldet haben."
     }
    }
   ]
  },
  {
   "title": "Das Datenblatt: die Servicedatenbank",
   "blocks": [
    {
     "t": "p",
     "x": {
      "e": "Herr Kaya leitet den Kundenservice. Jede Anfrage eines Kunden wird ein **Ticket**. So sieht die Servicedatenbank aus:",
      "s": "Herr Kaya leitet den Kundenservice der wheresoft GmbH. Jede Kundenanfrage wird als **Ticket** erfasst. Herr Okafor hat dafür die folgende Datenbank angelegt:",
      "f": "Herr Kaya leitet den Kundenservice der wheresoft GmbH. Jede Kundenanfrage wird als **Ticket** erfasst. Herr Okafor hat dafür die folgende Datenbank angelegt:"
     }
    },
    {
     "t": "rel",
     "title": "Relationenmodell der Servicedatenbank",
     "tabs": [
      {
       "n": "kunde",
       "a": [
        "kundennr",
        "firma",
        "ort"
       ],
       "pk": [
        "kundennr"
       ]
      },
      {
       "n": "mitarbeiter",
       "a": [
        "mitarbeiternr",
        "vorname",
        "nachname",
        "team"
       ],
       "pk": [
        "mitarbeiternr"
       ]
      },
      {
       "n": "ticket",
       "a": [
        "ticketnr",
        "eingang",
        "kategorie",
        "status",
        "dauer_min",
        "kundennr",
        "mitarbeiternr"
       ],
       "pk": [
        "ticketnr"
       ],
       "fk": [
        "kundennr",
        "mitarbeiternr"
       ]
      }
     ]
    },
    {
     "t": "p",
     "x": {
      "e": "Jedes Ticket gehört zu einem Kunden. Meist bearbeitet es ein Mitarbeiter. dauer_min ist die Bearbeitungszeit in Minuten. Zwei neue Tickets haben noch keinen Bearbeiter (NULL).",
      "s": "Jedes Ticket gehört zu genau einem Kunden (Fremdschlüssel kundennr) und wird von höchstens einem Mitarbeiter bearbeitet (Fremdschlüssel mitarbeiternr). dauer_min enthält die bisherige Bearbeitungszeit in Minuten. Zwei neue Tickets sind noch niemandem zugeordnet – dort steht NULL.",
      "f": "Jedes Ticket gehört zu genau einem Kunden (Fremdschlüssel kundennr) und wird von höchstens einem Mitarbeiter bearbeitet (Fremdschlüssel mitarbeiternr). dauer_min enthält die bisherige Bearbeitungszeit in Minuten. Zwei neue Tickets sind noch niemandem zugeordnet – dort steht NULL."
     }
    },
    {
     "t": "table",
     "head": [
      "**ticketnr**",
      "**eingang**",
      "**kategorie**",
      "**status**",
      "**dauer_min**",
      "**kundennr**",
      "**mitarbeiternr**"
     ],
     "rows": [
      [
       "1001",
       "2026-11-02",
       "Kasse",
       "erledigt",
       "45",
       "501",
       "11"
      ],
      [
       "1002",
       "2026-11-03",
       "Software",
       "erledigt",
       "30",
       "502",
       "12"
      ],
      [
       "1003",
       "2026-11-05",
       "Drucker",
       "erledigt",
       "20",
       "501",
       "11"
      ],
      [
       "1004",
       "2026-11-06",
       "Software",
       "erledigt",
       "90",
       "503",
       "13"
      ],
      [
       "1005",
       "2026-11-10",
       "Kasse",
       "erledigt",
       "60",
       "504",
       "11"
      ],
      [
       "1006",
       "2026-11-11",
       "Software",
       "erledigt",
       "15",
       "502",
       "12"
      ],
      [
       "1007",
       "2026-11-13",
       "Netzwerk",
       "erledigt",
       "95",
       "505",
       "13"
      ],
      [
       "1008",
       "2026-11-17",
       "Kasse",
       "erledigt",
       "35",
       "501",
       "11"
      ],
      [
       "1009",
       "2026-11-18",
       "Software",
       "erledigt",
       "40",
       "506",
       "12"
      ],
      [
       "1010",
       "2026-11-20",
       "Drucker",
       "erledigt",
       "25",
       "504",
       "13"
      ],
      [
       "1011",
       "2026-11-24",
       "Kasse",
       "offen",
       "50",
       "503",
       "11"
      ],
      [
       "1012",
       "2026-11-25",
       "Software",
       "offen",
       "65",
       "505",
       "12"
      ],
      [
       "1013",
       "2026-11-26",
       "Software",
       "erledigt",
       "30",
       "502",
       "13"
      ],
      [
       "1014",
       "2026-11-27",
       "Netzwerk",
       "offen",
       "15",
       "506",
       "NULL"
      ],
      [
       "1015",
       "2026-11-30",
       "Kasse",
       "offen",
       "10",
       "501",
       "NULL"
      ],
      [
       "1016",
       "2026-11-30",
       "Drucker",
       "erledigt",
       "15",
       "504",
       "12"
      ]
     ]
    },
    {
     "t": "table",
     "head": [
      "**kundennr**",
      "**firma**",
      "**ort**"
     ],
     "rows": [
      [
       "501",
       "Bäckerei Hoffmann GmbH",
       "Köln"
      ],
      [
       "502",
       "Autohaus Berger KG",
       "Bonn"
      ],
      [
       "503",
       "Elektro Schmitz e.K.",
       "Köln"
      ],
      [
       "504",
       "Getränkehandel Brück OHG",
       "Düsseldorf"
      ],
      [
       "505",
       "Buchhandlung Weber GmbH",
       "Bonn"
      ],
      [
       "506",
       "Modehaus Krämer KG",
       "Köln"
      ],
      [
       "507",
       "Optik Brenner e.K.",
       "Düsseldorf"
      ]
     ]
    },
    {
     "t": "table",
     "head": [
      "**mitarbeiternr**",
      "**vorname**",
      "**nachname**",
      "**team**"
     ],
     "rows": [
      [
       "11",
       "Selin",
       "Arslan",
       "Hardware"
      ],
      [
       "12",
       "Paul",
       "Richter",
       "Software"
      ],
      [
       "13",
       "Nora",
       "Wolf",
       "Software"
      ],
      [
       "14",
       "Ben",
       "Krause",
       "Hardware"
      ]
     ]
    },
    {
     "t": "p",
     "x": {
      "e": "Probieren Sie alles im **SQL-Labor** aus (🗄️ oben). Dort ist genau diese Datenbank geladen.",
      "s": "Alle Abfragen können Sie im **SQL-Labor** (🗄️ oben) an genau dieser Datenbank ausprobieren. „Zurücksetzen“ stellt den Startzustand wieder her.",
      "f": "Alle Abfragen können Sie im **SQL-Labor** (🗄️ oben) an genau dieser Datenbank ausprobieren. „Zurücksetzen“ stellt den Startzustand wieder her."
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
   "title": "Welche Funktion passt?",
   "min": 4,
   "afb": "I",
   "vh": [
    1
   ],
   "x": {
    "e": "Herr Kaya hat fünf Fragen. Welche Funktion beantwortet welche Frage?",
    "s": "Ordnen Sie jeder Frage von Herrn Kaya die passende Aggregatfunktion zu.",
    "f": "Ordnen Sie jeder Frage von Herrn Kaya die passende Aggregatfunktion zu."
   },
   "items": [
    {
     "id": "a",
     "type": "dd",
     "lbl": "a",
     "q": "Ziehen Sie die Funktion zur Frage.",
     "lay": "pairs",
     "zones": [
      {
       "id": "z0",
       "label": "Wie viele Tickets gab es?",
       "want": [
        "COUNT"
       ],
       "one": true
      },
      {
       "id": "z1",
       "label": "Wie viele Minuten waren es zusammen?",
       "want": [
        "SUM"
       ],
       "one": true
      },
      {
       "id": "z2",
       "label": "Wie lange dauert ein Ticket im Schnitt?",
       "want": [
        "AVG"
       ],
       "one": true
      },
      {
       "id": "z3",
       "label": "Wie lange dauerte das kürzeste Ticket?",
       "want": [
        "MIN"
       ],
       "one": true
      },
      {
       "id": "z4",
       "label": "Wie lange dauerte das längste Ticket?",
       "want": [
        "MAX"
       ],
       "one": true
      }
     ],
     "cards": [
      {
       "id": "c0",
       "x": "COUNT",
       "code": false,
       "why": "Zählen heißt COUNT."
      },
      {
       "id": "c1",
       "x": "SUM",
       "code": false,
       "why": "„Zusammen“ heißt addieren: SUM."
      },
      {
       "id": "c2",
       "x": "AVG",
       "code": false,
       "why": "Durchschnitt (average): AVG."
      },
      {
       "id": "c3",
       "x": "MIN",
       "code": false,
       "why": "Der kleinste Wert: MIN."
      },
      {
       "id": "c4",
       "x": "MAX",
       "code": false,
       "why": "Der größte Wert: MAX."
      },
      {
       "id": "d0",
       "x": "ORDER BY",
       "code": false,
       "why": "ORDER BY sortiert nur. Es fasst nichts zu einer Zahl zusammen."
      }
     ]
    }
   ],
   "tips": [
    "Die Namen kommen aus dem Englischen: count = zählen, sum = Summe, average = Durchschnitt.",
    "„Wie viele …?“ ist ___, „zusammen“ ist ___.",
    "Kürzestes = kleinster Wert (MIN), längstes = größter Wert (MAX). ORDER BY bleibt übrig."
   ],
   "solution": [
    {
     "t": "ul",
     "items": [
      "Wie viele Tickets? → COUNT",
      "Minuten zusammen? → SUM",
      "im Schnitt? → AVG",
      "kürzestes? → MIN",
      "längstes? → MAX",
      "ORDER BY passt zu keiner Frage."
     ]
    }
   ]
  },
  {
   "id": "A2",
   "nr": "2",
   "tier": "basis",
   "title": "Wie viele Tickets sind offen?",
   "min": 5,
   "afb": "I",
   "vh": [
    3
   ],
   "x": {
    "e": "Setzen Sie die Abfrage zusammen: Anzahl der offenen Tickets.",
    "s": "Setzen Sie die Abfrage für die Anzahl der offenen Tickets zusammen. Ein Baustein ist falsch.",
    "f": "Setzen Sie die Abfrage für die Anzahl der offenen Tickets zusammen. Ein Baustein ist falsch."
   },
   "items": [
    {
     "id": "a",
     "type": "dd",
     "lbl": "a",
     "q": "Ziehen Sie die Bausteine in die Abfrage.",
     "lay": "order",
     "zones": [
      {
       "id": "z",
       "label": "Ihre Abfrage",
       "want": [
        "SELECT COUNT(*)",
        "FROM ticket",
        "WHERE status = 'offen';"
       ],
       "ord": true,
       "ph": "Bausteine hierher ziehen"
      }
     ],
     "cards": [
      {
       "id": "p0",
       "x": "SELECT COUNT(*)"
      },
      {
       "id": "p1",
       "x": "FROM ticket"
      },
      {
       "id": "p2",
       "x": "WHERE status = 'offen';"
      },
      {
       "id": "d0",
       "x": "SELECT SUM(*)",
       "why": "SUM addiert die Werte einer Spalte. Zählen geht mit COUNT."
      }
     ],
     "sql": true
    }
   ],
   "tips": [
    "Die Reihenfolge ist SELECT – FROM – WHERE.",
    "Zählen heißt ___(*).",
    "SELECT COUNT(*) FROM ticket WHERE status = 'offen'; – SUM(*) bleibt übrig."
   ],
   "solution": [
    {
     "t": "code",
     "code": "SELECT COUNT(*)\nFROM ticket\nWHERE status = 'offen';"
    },
    {
     "t": "p",
     "x": "Ergebnis: 4"
    }
   ]
  },
  {
   "id": "A3",
   "nr": "3",
   "tier": "standard",
   "title": "Die Gesamtzeit",
   "min": 5,
   "afb": "II",
   "vh": [
    3
   ],
   "x": {
    "e": "Wie viele Minuten hat das Team im November für alle Tickets gebraucht? Nennen Sie die Spalte minuten_gesamt.",
    "s": "Ermitteln Sie die gesamte Bearbeitungszeit aller Tickets im November. Die Ergebnisspalte soll minuten_gesamt heißen.",
    "f": "Ermitteln Sie die gesamte Bearbeitungszeit aller Tickets im November. Die Ergebnisspalte soll minuten_gesamt heißen."
   },
   "items": [
    {
     "id": "a",
     "type": "sql",
     "lbl": null,
     "q": "Ihre Abfrage:",
     "solution": "SELECT SUM(dauer_min) AS minuten_gesamt\nFROM ticket;",
     "fb": [
      [
       "COUNT",
       "Gefragt ist die Summe der Minuten, nicht die Anzahl: SUM(dauer_min)."
      ]
     ]
    }
   ],
   "tips": [
    "Gesamtzeit heißt: alle Werte der Spalte dauer_min addieren.",
    [
     {
      "t": "p",
      "x": "Das Gerüst:"
     },
     {
      "t": "code",
      "code": "SELECT ___(dauer_min) AS ___\nFROM ticket;"
     }
    ],
    "SELECT SUM(dauer_min) AS minuten_gesamt FROM …"
   ],
   "solution": [
    {
     "t": "code",
     "code": "SELECT SUM(dauer_min) AS minuten_gesamt\nFROM ticket;"
    },
    {
     "t": "p",
     "x": "Ergebnis: 640 Minuten."
    }
   ]
  },
  {
   "id": "A4",
   "nr": "4",
   "tier": "standard",
   "title": "Kürzestes, längstes, Durchschnitt",
   "min": 7,
   "afb": "II",
   "vh": [
    3
   ],
   "x": {
    "e": "Zwei Kennzahlen für den Bericht.",
    "s": "Ermitteln Sie zwei weitere Kennzahlen für den Monatsbericht.",
    "f": "Ermitteln Sie zwei weitere Kennzahlen für den Monatsbericht."
   },
   "items": [
    {
     "id": "a",
     "type": "sql",
     "lbl": "a",
     "q": "Die kürzeste und die längste Bearbeitungszeit aller Tickets (zwei Spalten):",
     "solution": "SELECT MIN(dauer_min), MAX(dauer_min)\nFROM ticket;"
    },
    {
     "id": "b",
     "type": "sql",
     "lbl": "b",
     "q": "Die durchschnittliche Bearbeitungszeit der Software-Tickets:",
     "solution": "SELECT AVG(dauer_min)\nFROM ticket\nWHERE kategorie = 'Software';"
    }
   ],
   "tips": [
    "a) Zwei Funktionen in einer Abfrage, durch Komma getrennt. b) Erst mit WHERE die Software-Tickets auswählen.",
    "a) SELECT ___(dauer_min), ___(dauer_min) FROM ticket; b) SELECT AVG(dauer_min) FROM ticket WHERE ___;",
    "b) WHERE kategorie = 'Software' – Text in einfachen Anführungszeichen."
   ],
   "solution": [
    {
     "t": "code",
     "code": "SELECT MIN(dauer_min), MAX(dauer_min)\nFROM ticket;\n\nSELECT AVG(dauer_min)\nFROM ticket\nWHERE kategorie = 'Software';"
    },
    {
     "t": "p",
     "x": "a) 10 und 95 Minuten. b) 45 Minuten."
    }
   ]
  },
  {
   "id": "A5",
   "nr": "5",
   "tier": "standard",
   "title": "Die erledigten Tickets",
   "min": 6,
   "afb": "II",
   "vh": [
    3
   ],
   "x": {
    "e": "Wie viele Tickets sind erledigt, und wie viele Minuten haben sie gedauert? Nennen Sie die Spalten anzahl und minuten.",
    "s": "Ermitteln Sie für die erledigten Tickets die Anzahl und die Summe der Bearbeitungszeit. Benennen Sie die Spalten anzahl und minuten.",
    "f": "Ermitteln Sie für die erledigten Tickets die Anzahl und die Summe der Bearbeitungszeit. Benennen Sie die Spalten anzahl und minuten."
   },
   "items": [
    {
     "id": "a",
     "type": "sql",
     "lbl": null,
     "q": "Ihre Abfrage:",
     "solution": "SELECT COUNT(*) AS anzahl, SUM(dauer_min) AS minuten\nFROM ticket\nWHERE status = 'erledigt';",
     "fb": [
      [
       "^(?![\\s\\S]*WHERE)",
       "Es fehlt die Bedingung für die erledigten Tickets: WHERE status = 'erledigt'."
      ]
     ]
    }
   ],
   "tips": [
    "Zwei Funktionen nach SELECT, dann WHERE für die erledigten Tickets.",
    [
     {
      "t": "p",
      "x": "Das Gerüst:"
     },
     {
      "t": "code",
      "code": "SELECT COUNT(*) AS ___, SUM(___) AS ___\nFROM ticket\nWHERE status = '___';"
     }
    ],
    "SELECT COUNT(*) AS anzahl, SUM(dauer_min) AS minuten FROM ticket WHERE status = 'erledigt';"
   ],
   "solution": [
    {
     "t": "code",
     "code": "SELECT COUNT(*) AS anzahl, SUM(dauer_min) AS minuten\nFROM ticket\nWHERE status = 'erledigt';"
    },
    {
     "t": "p",
     "x": "Ergebnis: 12 Tickets mit 500 Minuten."
    }
   ]
  },
  {
   "id": "A6",
   "nr": "6",
   "tier": "standard",
   "title": "Ergebnis vorhersagen",
   "min": 5,
   "afb": "II",
   "vh": [
    4
   ],
   "x": {
    "e": "Was liefert jede Abfrage? Schauen Sie ins Datenblatt.",
    "s": "Sagen Sie mithilfe des Datenblatts voraus, was jede Abfrage liefert.",
    "f": "Sagen Sie mithilfe des Datenblatts voraus, was jede Abfrage liefert."
   },
   "items": [
    {
     "id": "a",
     "type": "field",
     "lbl": "a",
     "q": "SELECT COUNT(*) FROM ticket WHERE kundennr = 501;",
     "num": 4,
     "ph": "Zahl"
    },
    {
     "id": "b",
     "type": "field",
     "lbl": "b",
     "q": "SELECT MAX(dauer_min) FROM ticket WHERE kategorie = 'Kasse';",
     "num": 60,
     "ph": "Zahl",
     "fb": [
      [
       "^95$",
       "95 ist das Maximum aller Tickets. Gefragt sind nur die Kasse-Tickets."
      ]
     ]
    },
    {
     "id": "c",
     "type": "mc",
     "lbl": "c",
     "q": "SELECT COUNT(mitarbeiternr) FROM ticket; liefert …",
     "opts": [
      "14 – Tickets ohne Bearbeiter (NULL) zählen nicht mit.",
      "16 – alle Tickets.",
      "4 – die Zahl der Mitarbeiter."
     ],
     "a": [
      0
     ],
     "why": {
      "1": "COUNT(*) würde 16 liefern. COUNT(spalte) überspringt NULL.",
      "2": "Gezählt werden Zeilen der Tabelle ticket, nicht Mitarbeiter."
     }
    }
   ],
   "tips": [
    "Zählen bzw. suchen Sie im Datenblatt nur die passenden Zeilen.",
    "b) Kasse-Tickets: 45, 60, 35, 50, 10. Der größte Wert ist ___.",
    "c) Zwei Tickets haben bei mitarbeiternr NULL. COUNT(spalte) zählt sie nicht."
   ],
   "solution": [
    {
     "t": "ul",
     "items": [
      "a) 4 (Tickets 1001, 1003, 1008, 1015)",
      "b) 60",
      "c) 14 – COUNT(mitarbeiternr) überspringt die beiden Tickets ohne Bearbeiter."
     ]
    }
   ]
  },
  {
   "id": "A7",
   "nr": "7",
   "tier": "experte",
   "title": "Wie viele Kunden haben sich gemeldet?",
   "min": 6,
   "afb": "III",
   "vh": [
    3,
    4
   ],
   "x": {
    "e": "Herr Kaya will wissen, wie viele verschiedene Kunden im November ein Ticket hatten.",
    "s": "Herr Kaya möchte wissen, wie viele verschiedene Kunden sich im November gemeldet haben.",
    "f": "Herr Kaya möchte wissen, wie viele verschiedene Kunden sich im November gemeldet haben."
   },
   "items": [
    {
     "id": "a",
     "type": "sql",
     "lbl": "a",
     "q": "Ihre Abfrage:",
     "solution": "SELECT COUNT(DISTINCT kundennr)\nFROM ticket;",
     "fb": [
      [
       "^(?![\\s\\S]*DISTINCT)",
       "Ohne DISTINCT zählen Kunden mit mehreren Tickets mehrfach."
      ]
     ]
    },
    {
     "id": "b",
     "type": "open",
     "lbl": "b",
     "q": "Warum beantwortet SELECT COUNT(kundennr) FROM ticket; die Frage nicht?"
    }
   ],
   "tips": [
    "Manche Kunden haben mehrere Tickets. Jeder Kunde soll nur einmal zählen.",
    "COUNT(___ kundennr) – das Wort zählt jeden Wert nur einmal.",
    "SELECT COUNT(DISTINCT kundennr) FROM ticket;"
   ],
   "solution": [
    {
     "t": "code",
     "code": "SELECT COUNT(DISTINCT kundennr)\nFROM ticket;"
    },
    {
     "t": "p",
     "x": "Ergebnis: 6. b) COUNT(kundennr) zählt alle 16 Tickets – Kunden mit mehreren Tickets würden mehrfach gezählt. DISTINCT zählt jede Kundennummer nur einmal."
    }
   ]
  }
 ],
 "quiz": [
  {
   "type": "mc",
   "q": "Was liefert SELECT COUNT(*) FROM ticket;?",
   "opts": [
    "die Anzahl der Tickets",
    "alle Tickets",
    "die Summe der Minuten",
    "das erste Ticket"
   ],
   "a": [
    0
   ],
   "expl": "Eine Zahl."
  },
  {
   "type": "mc",
   "q": "Welche Funktion berechnet den Durchschnitt?",
   "opts": [
    "AVG",
    "SUM",
    "MAX",
    "COUNT"
   ],
   "a": [
    0
   ],
   "expl": "average."
  },
  {
   "type": "mc",
   "q": "Was macht AS in SELECT SUM(dauer_min) AS minuten?",
   "opts": [
    "benennt die Ergebnisspalte",
    "sortiert",
    "filtert",
    "löscht"
   ],
   "a": [
    0
   ],
   "expl": "Alias."
  },
  {
   "type": "mc",
   "q": "Was zählt COUNT(mitarbeiternr)?",
   "opts": [
    "nur Zeilen mit einem Wert in mitarbeiternr",
    "alle Zeilen",
    "die Mitarbeiter",
    "nur NULL-Werte"
   ],
   "a": [
    0
   ],
   "expl": "NULL wird übersprungen."
  },
  {
   "type": "mc",
   "q": "Wo steht die Bedingung „nur offene Tickets“?",
   "opts": [
    "im WHERE",
    "im SELECT",
    "im FROM",
    "in der Klammer von COUNT"
   ],
   "a": [
    0
   ],
   "expl": "WHERE status = 'offen'."
  }
 ],
 "reflexion": {
  "q": "Erklären Sie mit eigenen Worten, was eine Aggregatfunktion macht, und nennen Sie ein Beispiel aus dem Monatsbericht.",
  "a": "Eine Aggregatfunktion fasst viele Zeilen zu einem Wert zusammen, z. B. COUNT(*) für die Zahl der Tickets oder SUM(dauer_min) für die Gesamtzeit."
 },
 "eigen": true,
 "bild": {
  "id": "IMG-12.2-E11-01",
  "alt": "Viele kleine Belege fließen in einen Trichter.",
  "prompt": "Flache Vektor-Illustration im freundlichen Lehrbuchstil, Pastellfarben (Gelb #FFF1A8, Hellblau #CFE3FF, Mintgrün #D3F2D9, Rosa #FFD6E2) mit Akzenten in Dunkelblau #2B3A8F, klare dunkle Konturen, leicht verspielt, heller Hintergrund (#FBFAF6). Ort: das helle Büro der wheresoft GmbH, eines kleinen Softwarehauses. Personen jugendlich bis jung erwachsen, divers, freundlich. Motiv: Viele kleine Belege fließen in einen Trichter. Unten kommt eine einzige große Kachel mit einem Diagramm-Symbol heraus (Kennzahl). Kein Text, keine Buchstaben, keine Ziffern, keine Logos im Bild.",
  "format": "16:9, mindestens 1600 × 900 Pixel"
 }
};
