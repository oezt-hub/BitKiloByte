/* 12.2-E13 (erzeugt mit tools/reihen/r7.js) */
window.CONTENT = window.CONTENT || {};
window.CONTENT["12.2-E13"] = {
 "situation": "Im Bericht sollen Firmennamen statt Nummern stehen.",
 "ziel": {
  "e": "Am Ende der Lerneinheit können Sie zwei Tabellen verbinden. So stehen im Bericht Namen statt Nummern.",
  "s": "Am Ende der Lerneinheit können Sie Tabellen mit INNER JOIN über Fremd- und Primärschlüssel verbinden, Tabellen-Kurznamen verwenden und verbundene Daten filtern und gruppieren.",
  "f": "Am Ende der Lerneinheit können Sie Tabellen mit INNER JOIN über Fremd- und Primärschlüssel verbinden, Tabellen-Kurznamen verwenden und verbundene Daten filtern und gruppieren."
 },
 "ichkann": [
  "Ich kann zwei Tabellen mit [[INNER JOIN]] … ON verbinden.",
  "Ich kann in der ON-Bedingung Fremdschlüssel und Primärschlüssel gleichsetzen.",
  "Ich kann verbundene Daten mit WHERE filtern und mit GROUP BY auswerten."
 ],
 "begriffe": [
  "INNER JOIN",
  "Fremdschlüssel",
  "Primärschlüssel"
 ],
 "einstieg": [
  {
   "id": "a",
   "type": "mc",
   "lbl": "a",
   "q": "In der Tabelle ticket steht bei Ticket 1011 die Kundennummer 503. Wo steht, welche Firma das ist?",
   "opts": [
    "in der Tabelle kunde",
    "in der Tabelle mitarbeiter",
    "nirgends"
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
    "e": "Wie finden Sie von Hand zu jedem offenen Ticket den Firmennamen?",
    "s": "Beschreiben Sie, wie Sie von Hand zu jedem offenen Ticket den Firmennamen ermitteln würden.",
    "f": "Beschreiben Sie, wie Sie von Hand zu jedem offenen Ticket den Firmennamen ermitteln würden."
   }
  }
 ],
 "einstiegLsg": [
  {
   "t": "ul",
   "items": [
    "a) In der Tabelle kunde – kundennr ist dort der Primärschlüssel.",
    "b) Bei jedem Ticket die Kundennummer ablesen und in der Kundentabelle die Zeile mit derselben Nummer suchen. Genau das macht der JOIN: Er sucht zu jeder Zeile den Partner mit derselben Nummer."
   ]
  }
 ],
 "info": [
  {
   "title": "Das Problem: Nummern statt Namen",
   "blocks": [
    {
     "t": "p",
     "x": {
      "e": "In ticket steht nur die Kundennummer. Der Name steht in kunde.",
      "s": "Die Tabelle ticket enthält nur den Fremdschlüssel kundennr, der Firmenname steht in kunde.",
      "f": "Die Tabelle ticket enthält nur den Fremdschlüssel kundennr, der Firmenname steht in kunde."
     }
    },
    {
     "t": "rel",
     "title": "ticket verweist mit kundennr auf kunde",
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
    }
   ]
  },
  {
   "title": "Tabellen verbinden: INNER JOIN … ON",
   "blocks": [
    {
     "t": "anim",
     "kind": "sql",
     "title": "Was macht INNER JOIN … ON?",
     "sql": "SELECT ticket.ticketnr, kunde.firma\nFROM ticket\nINNER JOIN kunde ON ticket.kundennr = kunde.kundennr;",
     "tables": [
      {
       "name": "ticket",
       "cols": [
        "ticketnr",
        "kategorie",
        "kundennr"
       ],
       "rows": [
        [
         1001,
         "Kasse",
         501
        ],
        [
         1002,
         "Software",
         502
        ],
        [
         1003,
         "Drucker",
         501
        ],
        [
         1004,
         "Software",
         503
        ]
       ]
      },
      {
       "name": "kunde",
       "cols": [
        "kundennr",
        "firma"
       ],
       "rows": [
        [
         501,
         "Bäckerei Hoffmann GmbH"
        ],
        [
         502,
         "Autohaus Berger KG"
        ],
        [
         503,
         "Elektro Schmitz e.K."
        ],
        [
         504,
         "Getränkehandel Brück OHG"
        ]
       ]
      }
     ],
     "result": {
      "cols": [
       "ticketnr",
       "firma"
      ],
      "rows": [
       [
        1001,
        "Bäckerei Hoffmann GmbH"
       ],
       [
        1002,
        "Autohaus Berger KG"
       ],
       [
        1003,
        "Bäckerei Hoffmann GmbH"
       ],
       [
        1004,
        "Elektro Schmitz e.K."
       ]
      ]
     },
     "steps": [
      {
       "k": {
        "ticket": "kundennr",
        "kunde": "kundennr"
       },
       "x": {
        "e": "Links die Tickets, rechts die Kunden. Im Ticket steht nur die Kundennummer.",
        "s": "Die Tabelle ticket kennt nur die Kundennummer. Den Firmennamen hat die Tabelle kunde. Beide haben die Spalte kundennr.",
        "f": "Die Tabelle ticket kennt nur die Kundennummer. Den Firmennamen hat die Tabelle kunde. Beide haben die Spalte kundennr."
       }
      },
      {
       "k": {
        "ticket": "kundennr",
        "kunde": "kundennr"
       },
       "hl": {
        "ticket": [
         0
        ],
        "kunde": [
         0
        ]
       },
       "on": true,
       "res": 1,
       "x": {
        "e": "Ticket 1001 hat Kunde 501. In kunde steht 501: Bäckerei Hoffmann. Das passt. Daraus wird eine Zeile im Ergebnis.",
        "s": "ON vergleicht `ticket.kundennr = kunde.kundennr`. Für Ticket 1001 passt Kunde 501 – beide Zeilen werden zu einer Ergebniszeile.",
        "f": "ON vergleicht `ticket.kundennr = kunde.kundennr`. Für Ticket 1001 passt Kunde 501 – beide Zeilen werden zu einer Ergebniszeile."
       }
      },
      {
       "k": {
        "ticket": "kundennr",
        "kunde": "kundennr"
       },
       "hl": {
        "ticket": [
         1
        ],
        "kunde": [
         1
        ]
       },
       "on": true,
       "res": 2,
       "x": {
        "e": "Ticket 1002 hat Kunde 502: Autohaus Berger.",
        "s": "Ticket 1002 findet seinen Partner: Kunde 502.",
        "f": "Ticket 1002 findet seinen Partner: Kunde 502."
       }
      },
      {
       "k": {
        "ticket": "kundennr",
        "kunde": "kundennr"
       },
       "hl": {
        "ticket": [
         2
        ],
        "kunde": [
         0
        ]
       },
       "on": true,
       "res": 3,
       "x": {
        "e": "Ticket 1003 hat wieder Kunde 501. Ein Kunde kann viele Tickets haben.",
        "s": "Ticket 1003 gehört wieder zu Kunde 501 – ein Kunde kann in mehreren Ergebniszeilen stehen.",
        "f": "Ticket 1003 gehört wieder zu Kunde 501 – ein Kunde kann in mehreren Ergebniszeilen stehen."
       }
      },
      {
       "k": {
        "ticket": "kundennr",
        "kunde": "kundennr"
       },
       "hl": {
        "ticket": [
         3
        ],
        "kunde": [
         2
        ]
       },
       "on": true,
       "res": 4,
       "x": {
        "e": "Ticket 1004 hat Kunde 503: Elektro Schmitz.",
        "s": "Ticket 1004 findet Kunde 503.",
        "f": "Ticket 1004 findet Kunde 503."
       }
      },
      {
       "k": {
        "ticket": "kundennr",
        "kunde": "kundennr"
       },
       "dim": {
        "kunde": [
         3
        ]
       },
       "res": 4,
       "x": {
        "e": "Kunde 504 hat hier kein Ticket. Er kommt im Ergebnis nicht vor.",
        "s": "Kunde 504 hat in diesem Auszug kein Ticket. INNER JOIN zeigt nur Zeilen mit Partner – 504 fehlt im Ergebnis.",
        "f": "Kunde 504 hat in diesem Auszug kein Ticket. INNER JOIN zeigt nur Zeilen mit Partner – 504 fehlt im Ergebnis."
       }
      }
     ]
    },
    {
     "t": "code",
     "code": "SELECT ticket.ticketnr, kunde.firma\nFROM ticket\nINNER JOIN kunde ON ticket.kundennr = kunde.kundennr;",
     "title": "Jedes Ticket mit Firmennamen"
    },
    {
     "t": "p",
     "x": {
      "e": "Nach INNER JOIN steht die zweite Tabelle. Nach ON steht, welche Spalten zusammenpassen.",
      "s": "INNER JOIN nennt die zweite Tabelle, ON die Verbindung: Fremdschlüssel = Primärschlüssel.",
      "f": "INNER JOIN nennt die zweite Tabelle, ON die Verbindung: Fremdschlüssel = Primärschlüssel."
     }
    },
    {
     "t": "box",
     "kind": "merke",
     "x": {
      "e": "INNER JOIN zeigt nur Zeilen, die einen Partner haben.",
      "s": "INNER JOIN liefert nur Zeilen, zu denen es in beiden Tabellen einen passenden Datensatz gibt.",
      "f": "INNER JOIN liefert nur Zeilen, zu denen es in beiden Tabellen einen passenden Datensatz gibt."
     }
    }
   ]
  },
  {
   "title": "Kurznamen für Tabellen",
   "blocks": [
    {
     "t": "code",
     "code": "SELECT t.ticketnr, k.firma, t.status\nFROM ticket t\nINNER JOIN kunde k ON t.kundennr = k.kundennr;",
     "title": "t steht für ticket, k für kunde"
    },
    {
     "t": "box",
     "kind": "achtung",
     "x": {
      "e": "kundennr gibt es in beiden Tabellen. Schreiben Sie t.kundennr oder k.kundennr.",
      "s": "Spalten, die es in beiden Tabellen gibt (hier kundennr), müssen mit Tabellen- oder Kurznamen angegeben werden – sonst meldet SQL „ambiguous column name“.",
      "f": "Spalten, die es in beiden Tabellen gibt (hier kundennr), müssen mit Tabellen- oder Kurznamen angegeben werden – sonst meldet SQL „ambiguous column name“."
     }
    }
   ]
  },
  {
   "title": "Verbinden, filtern, gruppieren",
   "blocks": [
    {
     "t": "code",
     "code": "SELECT k.firma, COUNT(*) AS anzahl\nFROM ticket t\nINNER JOIN kunde k ON t.kundennr = k.kundennr\nWHERE t.status = 'offen'\nGROUP BY k.firma;",
     "title": "Offene Tickets je Firma"
    },
    {
     "t": "p",
     "x": {
      "e": "Danach geht alles wie gewohnt: WHERE, GROUP BY, ORDER BY.",
      "s": "Danach geht alles wie gewohnt: WHERE, GROUP BY, HAVING, ORDER BY.",
      "f": "Danach geht alles wie gewohnt: WHERE, GROUP BY, HAVING, ORDER BY."
     }
    },
    {
     "t": "box",
     "kind": "tipp",
     "x": {
      "e": "Drei Tabellen? Einfach noch ein INNER JOIN … ON dahinter.",
      "s": "Für drei Tabellen hängt man einen zweiten INNER JOIN … ON an, z. B. INNER JOIN mitarbeiter m ON t.mitarbeiternr = m.mitarbeiternr.",
      "f": "Für drei Tabellen hängt man einen zweiten INNER JOIN … ON an, z. B. INNER JOIN mitarbeiter m ON t.mitarbeiternr = m.mitarbeiternr."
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
   "title": "Welche ON-Bedingung stimmt?",
   "min": 4,
   "afb": "I",
   "vh": [
    1
   ],
   "x": {
    "e": "Wählen Sie die richtige Verbindung.",
    "s": "Wählen Sie jeweils die ON-Bedingung, die die Tabellen richtig verbindet.",
    "f": "Wählen Sie jeweils die ON-Bedingung, die die Tabellen richtig verbindet."
   },
   "items": [
    {
     "id": "a",
     "type": "mc",
     "lbl": "a",
     "q": "ticket und kunde:",
     "opts": [
      "ticket.kundennr = kunde.kundennr",
      "ticket.ticketnr = kunde.kundennr",
      "ticket.kundennr = kunde.firma"
     ],
     "a": [
      0
     ],
     "why": {
      "1": "Die Ticketnummer verweist nicht auf einen Kunden.",
      "2": "Eine Nummer kann nicht gleich einem Firmennamen sein."
     }
    },
    {
     "id": "b",
     "type": "mc",
     "lbl": "b",
     "q": "ticket und mitarbeiter:",
     "opts": [
      "ticket.mitarbeiternr = mitarbeiter.mitarbeiternr",
      "ticket.kundennr = mitarbeiter.mitarbeiternr",
      "ticket.ticketnr = mitarbeiter.mitarbeiternr"
     ],
     "a": [
      0
     ],
     "why": {
      "1": "Kundennummer und Mitarbeiternummer haben nichts miteinander zu tun.",
      "2": "Die Ticketnummer ist der Primärschlüssel von ticket, kein Verweis."
     }
    }
   ],
   "tips": [
    "Verbunden wird immer über den Fremdschlüssel (↑ im Relationenmodell).",
    "Fremdschlüssel in ticket = ___schlüssel in der anderen Tabelle.",
    "a) über kundennr, b) über mitarbeiternr."
   ],
   "solution": [
    {
     "t": "ul",
     "items": [
      "a) ticket.kundennr = kunde.kundennr",
      "b) ticket.mitarbeiternr = mitarbeiter.mitarbeiternr"
     ]
    }
   ]
  },
  {
   "id": "A2",
   "nr": "2",
   "tier": "basis",
   "title": "Tickets mit Firmennamen",
   "min": 5,
   "afb": "I",
   "vh": [
    3
   ],
   "x": {
    "e": "Setzen Sie die Abfrage zusammen: jedes Ticket mit dem Namen der Firma.",
    "s": "Setzen Sie die Abfrage zusammen, die zu jedem Ticket die Firma anzeigt. Ein Baustein ist falsch.",
    "f": "Setzen Sie die Abfrage zusammen, die zu jedem Ticket die Firma anzeigt. Ein Baustein ist falsch."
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
        "SELECT ticket.ticketnr, kunde.firma",
        "FROM ticket",
        "INNER JOIN kunde",
        "ON ticket.kundennr = kunde.kundennr;"
       ],
       "ord": true,
       "ph": "Bausteine hierher ziehen"
      }
     ],
     "cards": [
      {
       "id": "p0",
       "x": "SELECT ticket.ticketnr, kunde.firma"
      },
      {
       "id": "p1",
       "x": "FROM ticket"
      },
      {
       "id": "p2",
       "x": "INNER JOIN kunde"
      },
      {
       "id": "p3",
       "x": "ON ticket.kundennr = kunde.kundennr;"
      },
      {
       "id": "d0",
       "x": "ON ticket.ticketnr = kunde.kundennr;",
       "why": "Die Ticketnummer verweist nicht auf den Kunden. Verbunden wird über kundennr."
      }
     ],
     "sql": true
    }
   ],
   "tips": [
    "Reihenfolge: SELECT – FROM – INNER JOIN – ON.",
    "Nach ON: Fremdschlüssel ticket.___ = Primärschlüssel kunde.___.",
    "Der falsche Baustein verbindet über ticketnr."
   ],
   "solution": [
    {
     "t": "code",
     "code": "SELECT ticket.ticketnr, kunde.firma\nFROM ticket\nINNER JOIN kunde\nON ticket.kundennr = kunde.kundennr;"
    },
    {
     "t": "p",
     "x": "Ergebnis: 16 Zeilen – jedes Ticket mit seiner Firma."
    }
   ]
  },
  {
   "id": "A3",
   "nr": "3",
   "tier": "standard",
   "title": "Offene Tickets mit Firma",
   "min": 6,
   "afb": "II",
   "vh": [
    3
   ],
   "x": {
    "e": "Zeigen Sie Ticketnummer und Firma aller offenen Tickets.",
    "s": "Herr Kaya braucht für den Bericht die offenen Tickets mit Ticketnummer und Firmennamen.",
    "f": "Herr Kaya braucht für den Bericht die offenen Tickets mit Ticketnummer und Firmennamen."
   },
   "items": [
    {
     "id": "a",
     "type": "sql",
     "lbl": null,
     "q": "Ihre Abfrage:",
     "solution": "SELECT t.ticketnr, k.firma\nFROM ticket t\nINNER JOIN kunde k ON t.kundennr = k.kundennr\nWHERE t.status = 'offen';",
     "fb": [
      [
       "ticketnr\\s*=\\s*\\w+\\.kundennr|kundennr\\s*=\\s*\\w+\\.ticketnr",
       "Verbunden wird über den Fremdschlüssel kundennr, nicht über die Ticketnummer."
      ]
     ]
    }
   ],
   "tips": [
    "Erst verbinden (INNER JOIN … ON), dann filtern (WHERE).",
    [
     {
      "t": "p",
      "x": "Das Gerüst:"
     },
     {
      "t": "code",
      "code": "SELECT t.ticketnr, k.firma\nFROM ticket t\nINNER JOIN kunde k ON t.___ = k.___\nWHERE t.status = '___';"
     }
    ],
    "… ON t.kundennr = k.kundennr WHERE t.status = 'offen';"
   ],
   "solution": [
    {
     "t": "code",
     "code": "SELECT t.ticketnr, k.firma\nFROM ticket t\nINNER JOIN kunde k ON t.kundennr = k.kundennr\nWHERE t.status = 'offen';"
    },
    {
     "t": "p",
     "x": "Ergebnis: 1011 Elektro Schmitz, 1012 Buchhandlung Weber, 1014 Modehaus Krämer, 1015 Bäckerei Hoffmann."
    }
   ]
  },
  {
   "id": "A4",
   "nr": "4",
   "tier": "standard",
   "title": "Die Tickets von Nora Wolf",
   "min": 6,
   "afb": "II",
   "vh": [
    3
   ],
   "x": {
    "e": "Zeigen Sie Nummer, Eingang und Kategorie aller Tickets von Nora Wolf.",
    "s": "Ermitteln Sie Ticketnummer, Eingangsdatum und Kategorie aller Tickets, die Nora Wolf bearbeitet. Filtern Sie über den Nachnamen.",
    "f": "Ermitteln Sie Ticketnummer, Eingangsdatum und Kategorie aller Tickets, die Nora Wolf bearbeitet. Filtern Sie über den Nachnamen."
   },
   "items": [
    {
     "id": "a",
     "type": "sql",
     "lbl": null,
     "q": "Ihre Abfrage:",
     "solution": "SELECT t.ticketnr, t.eingang, t.kategorie\nFROM ticket t\nINNER JOIN mitarbeiter m ON t.mitarbeiternr = m.mitarbeiternr\nWHERE m.nachname = 'Wolf';",
     "fb": [
      [
       "kundennr",
       "Nora Wolf ist Mitarbeiterin – verbunden wird über mitarbeiternr mit der Tabelle mitarbeiter."
      ]
     ]
    }
   ],
   "tips": [
    "Der Name steht in mitarbeiter, die Tickets in ticket. Verbinden Sie beide.",
    "INNER JOIN mitarbeiter m ON t.___ = m.___ WHERE m.nachname = 'Wolf';",
    "SELECT t.ticketnr, t.eingang, t.kategorie FROM ticket t INNER JOIN mitarbeiter m ON t.mitarbeiternr = m.mitarbeiternr WHERE …"
   ],
   "solution": [
    {
     "t": "code",
     "code": "SELECT t.ticketnr, t.eingang, t.kategorie\nFROM ticket t\nINNER JOIN mitarbeiter m ON t.mitarbeiternr = m.mitarbeiternr\nWHERE m.nachname = 'Wolf';"
    },
    {
     "t": "p",
     "x": "Ergebnis: 4 Tickets (1004, 1007, 1010, 1013)."
    }
   ]
  },
  {
   "id": "A5",
   "nr": "5",
   "tier": "standard",
   "title": "Tickets je Firma",
   "min": 7,
   "afb": "II",
   "vh": [
    3,
    4
   ],
   "x": {
    "e": "Zählen Sie die Tickets je Firma. Zeigen Sie Firma und Anzahl.",
    "s": "Ermitteln Sie für den Bericht die Anzahl der Tickets je Firma (Firmenname und Anzahl).",
    "f": "Ermitteln Sie für den Bericht die Anzahl der Tickets je Firma (Firmenname und Anzahl)."
   },
   "items": [
    {
     "id": "a",
     "type": "sql",
     "lbl": "a",
     "q": "Ihre Abfrage:",
     "solution": "SELECT k.firma, COUNT(*) AS anzahl\nFROM ticket t\nINNER JOIN kunde k ON t.kundennr = k.kundennr\nGROUP BY k.firma;"
    },
    {
     "id": "b",
     "type": "mc",
     "lbl": "b",
     "q": "Es gibt 7 Kunden, aber Ihr Ergebnis hat nur 6 Zeilen. Woran liegt das?",
     "opts": [
      "Optik Brenner e.K. hat kein Ticket – INNER JOIN zeigt nur Zeilen mit Partner.",
      "Die Abfrage ist falsch.",
      "Zwei Firmen haben denselben Namen."
     ],
     "a": [
      0
     ],
     "why": {
      "1": "Die Abfrage ist richtig. Es liegt an INNER JOIN.",
      "2": "Alle sieben Firmennamen sind verschieden."
     }
    }
   ],
   "tips": [
    "Erst verbinden, dann nach Firma gruppieren und zählen.",
    "… INNER JOIN kunde k ON t.kundennr = k.kundennr GROUP BY ___;",
    "b) Suchen Sie im Datenblatt die Kundennummer, die in ticket nie vorkommt."
   ],
   "solution": [
    {
     "t": "code",
     "code": "SELECT k.firma, COUNT(*) AS anzahl\nFROM ticket t\nINNER JOIN kunde k ON t.kundennr = k.kundennr\nGROUP BY k.firma;"
    },
    {
     "t": "p",
     "x": "Ergebnis: 6 Firmen, Bäckerei Hoffmann hat mit 4 die meisten. b) Optik Brenner (507) hat kein Ticket und fällt beim INNER JOIN heraus. Wie man sie trotzdem zeigt, lernen Sie in der nächsten Lerneinheit."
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
     "q": "Wie viele Zeilen? SELECT * FROM ticket t INNER JOIN mitarbeiter m ON t.mitarbeiternr = m.mitarbeiternr;",
     "num": 14,
     "ph": "Anzahl",
     "fb": [
      [
       "^16$",
       "Zwei Tickets haben keinen Bearbeiter (NULL). Sie finden keinen Partner und fallen heraus."
      ]
     ]
    },
    {
     "id": "b",
     "type": "field",
     "lbl": "b",
     "q": "Wie viele Zeilen? SELECT t.ticketnr FROM ticket t INNER JOIN kunde k ON t.kundennr = k.kundennr WHERE k.ort = 'Köln';",
     "num": 8,
     "ph": "Anzahl"
    },
    {
     "id": "c",
     "type": "mc",
     "lbl": "c",
     "q": "SELECT kundennr FROM ticket t INNER JOIN kunde k ON t.kundennr = k.kundennr; meldet „ambiguous column name: kundennr“. Warum?",
     "opts": [
      "kundennr gibt es in beiden Tabellen – man muss t.kundennr oder k.kundennr schreiben.",
      "Die Spalte kundennr gibt es nicht.",
      "INNER JOIN braucht ein WHERE."
     ],
     "a": [
      0
     ],
     "why": {
      "1": "kundennr gibt es sogar zweimal – das ist das Problem.",
      "2": "WHERE ist beim JOIN freiwillig."
     }
    }
   ],
   "tips": [
    "a) Welche Tickets haben bei mitarbeiternr NULL? b) Welche Kunden sitzen in Köln?",
    "b) Köln: 501, 503, 506. Zählen Sie deren Tickets: 4 + 2 + ___.",
    "c) „ambiguous“ heißt mehrdeutig."
   ],
   "solution": [
    {
     "t": "ul",
     "items": [
      "a) 14 – die Tickets 1014 und 1015 haben keinen Bearbeiter.",
      "b) 8 (501: 4, 503: 2, 506: 2)",
      "c) kundennr steht in beiden Tabellen. Mit t.kundennr ist klar, welche gemeint ist."
     ]
    }
   ]
  },
  {
   "id": "A7",
   "nr": "7",
   "tier": "experte",
   "title": "Drei Tabellen für den Bericht",
   "min": 7,
   "afb": "III",
   "vh": [
    3,
    4
   ],
   "x": {
    "e": "Zeigen Sie für die offenen Tickets: Ticketnummer, Firma und Nachname des Bearbeiters.",
    "s": "Erstellen Sie für die offenen Tickets eine Liste mit Ticketnummer, Firmenname und Nachname der Bearbeiterin bzw. des Bearbeiters.",
    "f": "Erstellen Sie für die offenen Tickets eine Liste mit Ticketnummer, Firmenname und Nachname der Bearbeiterin bzw. des Bearbeiters."
   },
   "items": [
    {
     "id": "a",
     "type": "sql",
     "lbl": "a",
     "q": "Ihre Abfrage:",
     "solution": "SELECT t.ticketnr, k.firma, m.nachname\nFROM ticket t\nINNER JOIN kunde k ON t.kundennr = k.kundennr\nINNER JOIN mitarbeiter m ON t.mitarbeiternr = m.mitarbeiternr\nWHERE t.status = 'offen';"
    },
    {
     "id": "b",
     "type": "open",
     "lbl": "b",
     "q": "Es gibt vier offene Tickets, Ihre Liste zeigt aber nur zwei. Erklären Sie, warum."
    }
   ],
   "tips": [
    "Zwei JOINs hintereinander: erst kunde, dann mitarbeiter.",
    "… INNER JOIN kunde k ON t.kundennr = k.kundennr INNER JOIN mitarbeiter m ON t.___ = m.___ WHERE …",
    "b) Schauen Sie bei den offenen Tickets in die Spalte mitarbeiternr."
   ],
   "solution": [
    {
     "t": "code",
     "code": "SELECT t.ticketnr, k.firma, m.nachname\nFROM ticket t\nINNER JOIN kunde k ON t.kundennr = k.kundennr\nINNER JOIN mitarbeiter m ON t.mitarbeiternr = m.mitarbeiternr\nWHERE t.status = 'offen';"
    },
    {
     "t": "p",
     "x": "Ergebnis: 1011 Elektro Schmitz – Arslan, 1012 Buchhandlung Weber – Richter. b) Die Tickets 1014 und 1015 haben noch keinen Bearbeiter (NULL). INNER JOIN findet keinen Partner in mitarbeiter und lässt sie weg."
    }
   ]
  }
 ],
 "quiz": [
  {
   "type": "mc",
   "q": "Wozu dient INNER JOIN?",
   "opts": [
    "Tabellen über Schlüssel verbinden",
    "Zeilen löschen",
    "Gruppen bilden",
    "sortieren"
   ],
   "a": [
    0
   ],
   "expl": "Verbinden."
  },
  {
   "type": "mc",
   "q": "Was steht nach ON?",
   "opts": [
    "die Verbindung: Fremdschlüssel = Primärschlüssel",
    "die Spalten für die Ausgabe",
    "die Sortierung",
    "der Tabellenname"
   ],
   "a": [
    0
   ],
   "expl": "ON t.kundennr = k.kundennr."
  },
  {
   "type": "mc",
   "q": "Was bedeutet FROM ticket t?",
   "opts": [
    "t ist ein Kurzname für ticket",
    "t ist eine Spalte",
    "t ist eine neue Tabelle",
    "nur Tickets mit t"
   ],
   "a": [
    0
   ],
   "expl": "Alias."
  },
  {
   "type": "mc",
   "q": "Welche Zeilen zeigt INNER JOIN?",
   "opts": [
    "nur Zeilen mit Partner in beiden Tabellen",
    "alle Zeilen beider Tabellen",
    "nur Zeilen ohne Partner",
    "nur die erste Zeile"
   ],
   "a": [
    0
   ],
   "expl": "Ohne Partner fällt die Zeile weg."
  },
  {
   "type": "mc",
   "q": "Was hilft bei „ambiguous column name“?",
   "opts": [
    "Tabellennamen vor die Spalte schreiben",
    "die Spalte löschen",
    "ORDER BY ergänzen",
    "INNER weglassen"
   ],
   "a": [
    0
   ],
   "expl": "t.kundennr."
  }
 ],
 "reflexion": {
  "q": "Erklären Sie mit eigenen Worten, wie INNER JOIN zu jedem Ticket die passende Firma findet – und warum dabei Zeilen verloren gehen können.",
  "a": "Der JOIN vergleicht den Fremdschlüssel kundennr in ticket mit dem Primärschlüssel in kunde und setzt passende Zeilen zusammen. Zeilen ohne Partner (z. B. Tickets ohne Bearbeiter) lässt INNER JOIN weg."
 },
 "fehlerAnim": {
  "t": "anim",
  "kind": "vgl",
  "lang": "sql",
  "title": "Falsch und richtig im Ergebnis",
  "wrong": "SELECT t.ticketnr, k.firma\nFROM ticket t\nINNER JOIN kunde k ON t.ticketnr = k.kundennr",
  "right": "SELECT t.ticketnr, k.firma\nFROM ticket t\nINNER JOIN kunde k ON t.kundennr = k.kundennr"
 },
 "eigen": true,
 "bild": {
  "id": "IMG-12.2-E13-01",
  "alt": "Zwei lange Tabellenstreifen werden wie die Hälften eines Reißverschlusses an passenden Stellen zusammengezogen.",
  "prompt": "Flache Vektor-Illustration im freundlichen Lehrbuchstil, Pastellfarben (Gelb #FFF1A8, Hellblau #CFE3FF, Mintgrün #D3F2D9, Rosa #FFD6E2) mit Akzenten in Dunkelblau #2B3A8F, klare dunkle Konturen, leicht verspielt, heller Hintergrund (#FBFAF6). Ort: das helle Büro der wheresoft GmbH, eines kleinen Softwarehauses. Personen jugendlich bis jung erwachsen, divers, freundlich. Motiv: Zwei lange Tabellenstreifen werden wie die Hälften eines Reißverschlusses an passenden Stellen zusammengezogen. Kein Text, keine Buchstaben, keine Ziffern, keine Logos im Bild.",
  "format": "16:9, mindestens 1600 × 900 Pixel"
 }
};
