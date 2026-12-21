/* 12.2-E14 (erzeugt mit tools/reihen/r7.js) */
window.CONTENT = window.CONTENT || {};
window.CONTENT["12.2-E14"] = {
 "situation": "Herr Kaya will auch sehen, wer fehlt.",
 "ziel": {
  "e": "Am Ende der Lerneinheit können Sie Tabellen so verbinden, dass auch Zeilen ohne Partner erscheinen. So finden Sie zum Beispiel Kunden ohne Ticket.",
  "s": "Am Ende der Lerneinheit können Sie mit LEFT JOIN alle Zeilen einer Tabelle erhalten, Datensätze ohne Partner mit IS NULL finden und mit COUNT(spalte) auch Nullwerte korrekt zählen.",
  "f": "Am Ende der Lerneinheit können Sie mit LEFT JOIN alle Zeilen einer Tabelle erhalten, Datensätze ohne Partner mit IS NULL finden und mit COUNT(spalte) auch Nullwerte korrekt zählen."
 },
 "ichkann": [
  "Ich kann mit [[LEFT JOIN]] alle Zeilen der linken Tabelle zeigen.",
  "Ich kann Datensätze ohne Partner mit IS NULL finden.",
  "Ich kann mit LEFT JOIN und COUNT(spalte) auch Gruppen mit 0 zählen."
 ],
 "begriffe": [
  "LEFT JOIN",
  "INNER JOIN",
  "NULL"
 ],
 "einstieg": [
  {
   "id": "a",
   "type": "mc",
   "lbl": "a",
   "q": "Herr Kaya fragt: „Welche Kunden haben sich im November nie gemeldet?“ Kann ein INNER JOIN von kunde und ticket das zeigen?",
   "opts": [
    "Nein, INNER JOIN zeigt nur Kunden mit Ticket.",
    "Ja, ganz normal.",
    "Ja, mit ORDER BY."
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
    "e": "Wie würden Sie von Hand die Kunden ohne Ticket finden?",
    "s": "Beschreiben Sie, wie Sie von Hand die Kunden ohne Ticket finden würden.",
    "f": "Beschreiben Sie, wie Sie von Hand die Kunden ohne Ticket finden würden."
   }
  }
 ],
 "einstiegLsg": [
  {
   "t": "ul",
   "items": [
    "a) Nein. Ein Kunde ohne Ticket hat keinen Partner in ticket und fällt beim INNER JOIN heraus.",
    "b) Die Kundenliste durchgehen und bei jedem Kunden in den Tickets nachsehen. Wer nirgends vorkommt, hat kein Ticket. Der LEFT JOIN macht genau das: Er behält jeden Kunden und schreibt NULL, wo kein Ticket ist."
   ]
  }
 ],
 "info": [
  {
   "title": "INNER JOIN verliert Zeilen",
   "blocks": [
    {
     "t": "p",
     "x": {
      "e": "Optik Brenner hat kein Ticket. Beim INNER JOIN fehlt die Firma deshalb ganz.",
      "s": "Optik Brenner e.K. (507) hat im November kein Ticket. Ein INNER JOIN von kunde und ticket enthält diese Firma daher gar nicht – für den Bericht ist sie aber gerade interessant.",
      "f": "Optik Brenner e.K. (507) hat im November kein Ticket. Ein INNER JOIN von kunde und ticket enthält diese Firma daher gar nicht – für den Bericht ist sie aber gerade interessant."
     }
    }
   ]
  },
  {
   "title": "Alle Zeilen behalten: LEFT JOIN",
   "blocks": [
    {
     "t": "code",
     "code": "SELECT k.firma, t.ticketnr\nFROM kunde k\nLEFT JOIN ticket t ON k.kundennr = t.kundennr;",
     "title": "Alle Kunden – mit oder ohne Ticket"
    },
    {
     "t": "table",
     "head": [
      "**firma**",
      "**ticketnr**"
     ],
     "rows": [
      [
       "Bäckerei Hoffmann GmbH",
       "1001"
      ],
      [
       "…",
       "…"
      ],
      [
       "Modehaus Krämer KG",
       "1014"
      ],
      [
       "Optik Brenner e.K.",
       "NULL"
      ]
     ]
    },
    {
     "t": "box",
     "kind": "merke",
     "x": {
      "e": "LEFT JOIN behält alle Zeilen der linken Tabelle (nach FROM). Fehlt der Partner, steht NULL.",
      "s": "LEFT JOIN liefert alle Zeilen der linken Tabelle (der Tabelle nach FROM). Gibt es keinen Partner, werden die Spalten der rechten Tabelle mit NULL aufgefüllt.",
      "f": "LEFT JOIN liefert alle Zeilen der linken Tabelle (der Tabelle nach FROM). Gibt es keinen Partner, werden die Spalten der rechten Tabelle mit NULL aufgefüllt."
     }
    },
    {
     "t": "box",
     "kind": "achtung",
     "x": {
      "e": "Die Reihenfolge zählt: Die Tabelle, die vollständig bleiben soll, steht nach FROM.",
      "s": "Die Reihenfolge der Tabellen ist entscheidend: Die Tabelle, deren Zeilen vollständig erhalten bleiben sollen, steht links – also nach FROM.",
      "f": "Die Reihenfolge der Tabellen ist entscheidend: Die Tabelle, deren Zeilen vollständig erhalten bleiben sollen, steht links – also nach FROM."
     }
    },
    {
     "t": "anim",
     "kind": "sql",
     "auto": true,
     "title": "Was macht LEFT JOIN anders?",
     "sql": "SELECT kunde.firma, ticket.ticketnr\nFROM kunde\nLEFT JOIN ticket ON kunde.kundennr = ticket.kundennr"
    }
   ]
  },
  {
   "title": "Ohne Partner finden: IS NULL",
   "blocks": [
    {
     "t": "code",
     "code": "SELECT k.firma\nFROM kunde k\nLEFT JOIN ticket t ON k.kundennr = t.kundennr\nWHERE t.ticketnr IS NULL;",
     "title": "Kunden ohne Ticket",
     "out": "Optik Brenner e.K."
    },
    {
     "t": "box",
     "kind": "achtung",
     "x": {
      "e": "Schreiben Sie IS NULL, nicht = NULL. Mit = NULL findet SQL nie etwas.",
      "s": "Auf NULL prüft man mit IS NULL. Ein Vergleich mit = NULL ist nie wahr und liefert deshalb kein Ergebnis.",
      "f": "Auf NULL prüft man mit IS NULL. Ein Vergleich mit = NULL ist nie wahr und liefert deshalb kein Ergebnis."
     }
    }
   ]
  },
  {
   "title": "Zählen mit LEFT JOIN",
   "blocks": [
    {
     "t": "code",
     "code": "SELECT k.firma, COUNT(t.ticketnr) AS anzahl\nFROM kunde k\nLEFT JOIN ticket t ON k.kundennr = t.kundennr\nGROUP BY k.firma;",
     "title": "Tickets je Firma – auch mit 0"
    },
    {
     "t": "box",
     "kind": "tipp",
     "x": {
      "e": "Zählen Sie COUNT(t.ticketnr), nicht COUNT(*). Sonst steht bei Optik Brenner 1 statt 0.",
      "s": "Zählen Sie eine Spalte der rechten Tabelle: COUNT(t.ticketnr) überspringt NULL und liefert 0. COUNT(*) würde die aufgefüllte Zeile mitzählen und 1 ergeben.",
      "f": "Zählen Sie eine Spalte der rechten Tabelle: COUNT(t.ticketnr) überspringt NULL und liefert 0. COUNT(*) würde die aufgefüllte Zeile mitzählen und 1 ergeben."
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
   "title": "INNER oder LEFT JOIN?",
   "min": 4,
   "afb": "I",
   "vh": [
    1
   ],
   "x": {
    "e": "Welcher JOIN passt zur Frage? Sortieren Sie.",
    "s": "Ordnen Sie jede Frage dem passenden JOIN zu.",
    "f": "Ordnen Sie jede Frage dem passenden JOIN zu."
   },
   "items": [
    {
     "id": "a",
     "type": "dd",
     "lbl": "a",
     "q": "Ziehen Sie jede Karte in die passende Gruppe.",
     "lay": "groups",
     "zones": [
      {
       "id": "g0",
       "label": "INNER JOIN",
       "want": [
        "Tickets mit Firmennamen",
        "die Tickets von Paul Richter",
        "erledigte Tickets mit Bearbeiter"
       ]
      },
      {
       "id": "g1",
       "label": "LEFT JOIN",
       "want": [
        "alle Kunden, auch ohne Ticket",
        "alle Mitarbeiter mit Ticketzahl, auch mit 0",
        "Kunden, die sich nie gemeldet haben"
       ]
      }
     ],
     "cards": [
      {
       "id": "c0_0",
       "x": "Tickets mit Firmennamen",
       "why": "Jedes Ticket hat einen Kunden – es geht nichts verloren."
      },
      {
       "id": "c0_1",
       "x": "die Tickets von Paul Richter",
       "why": "Gesucht sind nur Tickets mit Partner."
      },
      {
       "id": "c0_2",
       "x": "erledigte Tickets mit Bearbeiter",
       "why": "Nur Tickets, die einen Bearbeiter haben."
      },
      {
       "id": "c1_0",
       "x": "alle Kunden, auch ohne Ticket",
       "why": "„auch ohne“ heißt: Zeilen ohne Partner behalten."
      },
      {
       "id": "c1_1",
       "x": "alle Mitarbeiter mit Ticketzahl, auch mit 0",
       "why": "Ben Krause hat kein Ticket und soll trotzdem erscheinen."
      },
      {
       "id": "c1_2",
       "x": "Kunden, die sich nie gemeldet haben",
       "why": "Gesucht sind gerade die Zeilen ohne Partner."
      }
     ],
     "code": false
    }
   ],
   "tips": [
    "Sollen Zeilen ohne Partner im Ergebnis bleiben? Dann LEFT JOIN.",
    "Signalwörter für LEFT JOIN: „auch ohne“, „auch mit 0“, „___“.",
    "Drei Fragen brauchen nur Zeilen mit Partner, drei auch die ohne."
   ],
   "solution": [
    {
     "t": "ul",
     "items": [
      "INNER JOIN: Tickets mit Firmennamen; Tickets von Paul Richter; erledigte Tickets mit Bearbeiter",
      "LEFT JOIN: alle Kunden auch ohne Ticket; alle Mitarbeiter auch mit 0; Kunden, die sich nie gemeldet haben"
     ]
    }
   ]
  },
  {
   "id": "A2",
   "nr": "2",
   "tier": "basis",
   "title": "Kunden ohne Ticket",
   "min": 5,
   "afb": "I",
   "vh": [
    3
   ],
   "x": {
    "e": "Setzen Sie die Abfrage zusammen: Firmen ohne Ticket.",
    "s": "Setzen Sie die Abfrage für alle Firmen ohne Ticket zusammen. Ein Baustein ist falsch.",
    "f": "Setzen Sie die Abfrage für alle Firmen ohne Ticket zusammen. Ein Baustein ist falsch."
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
        "SELECT k.firma",
        "FROM kunde k",
        "LEFT JOIN ticket t ON k.kundennr = t.kundennr",
        "WHERE t.ticketnr IS NULL;"
       ],
       "ord": true,
       "ph": "Bausteine hierher ziehen"
      }
     ],
     "cards": [
      {
       "id": "p0",
       "x": "SELECT k.firma"
      },
      {
       "id": "p1",
       "x": "FROM kunde k"
      },
      {
       "id": "p2",
       "x": "LEFT JOIN ticket t ON k.kundennr = t.kundennr"
      },
      {
       "id": "p3",
       "x": "WHERE t.ticketnr IS NULL;"
      },
      {
       "id": "d0",
       "x": "WHERE t.ticketnr = NULL;",
       "why": "Mit = NULL findet SQL nie etwas. Richtig ist IS NULL."
      }
     ],
     "sql": true
    }
   ],
   "tips": [
    "kunde soll vollständig bleiben – also steht kunde nach FROM.",
    "Kein Ticket heißt: t.ticketnr ist leer. Das prüft man mit ___.",
    "Der falsche Baustein vergleicht mit = NULL."
   ],
   "solution": [
    {
     "t": "code",
     "code": "SELECT k.firma\nFROM kunde k\nLEFT JOIN ticket t ON k.kundennr = t.kundennr\nWHERE t.ticketnr IS NULL;"
    },
    {
     "t": "p",
     "x": "Ergebnis: Optik Brenner e.K."
    }
   ]
  },
  {
   "id": "A3",
   "nr": "3",
   "tier": "standard",
   "title": "Alle Mitarbeiter mit ihren Tickets",
   "min": 6,
   "afb": "II",
   "vh": [
    3
   ],
   "x": {
    "e": "Zeigen Sie jeden Nachnamen mit seinen Ticketnummern – auch wer noch kein Ticket hat.",
    "s": "Erstellen Sie eine Liste aller Mitarbeiter (Nachname) mit ihren Ticketnummern. Auch Mitarbeiter ohne Ticket sollen erscheinen.",
    "f": "Erstellen Sie eine Liste aller Mitarbeiter (Nachname) mit ihren Ticketnummern. Auch Mitarbeiter ohne Ticket sollen erscheinen."
   },
   "items": [
    {
     "id": "a",
     "type": "sql",
     "lbl": null,
     "q": "Ihre Abfrage:",
     "solution": "SELECT m.nachname, t.ticketnr\nFROM mitarbeiter m\nLEFT JOIN ticket t ON m.mitarbeiternr = t.mitarbeiternr;",
     "fb": [
      [
       "INNER\\s+JOIN",
       "INNER JOIN lässt Ben Krause weg. Für „auch ohne Ticket“ braucht es LEFT JOIN."
      ],
      [
       "FROM\\s+ticket",
       "Die Tabelle, die vollständig bleiben soll (mitarbeiter), gehört nach FROM."
      ]
     ]
    }
   ],
   "tips": [
    "Welche Tabelle soll vollständig bleiben? Die steht nach FROM.",
    [
     {
      "t": "p",
      "x": "Das Gerüst:"
     },
     {
      "t": "code",
      "code": "SELECT m.nachname, t.ticketnr\nFROM ___ m\nLEFT JOIN ___ t ON m.mitarbeiternr = t.___;"
     }
    ],
    "FROM mitarbeiter m LEFT JOIN ticket t ON m.mitarbeiternr = t.mitarbeiternr"
   ],
   "solution": [
    {
     "t": "code",
     "code": "SELECT m.nachname, t.ticketnr\nFROM mitarbeiter m\nLEFT JOIN ticket t ON m.mitarbeiternr = t.mitarbeiternr;"
    },
    {
     "t": "p",
     "x": "Ergebnis: 15 Zeilen – 14 Tickets mit Bearbeiter und Krause mit NULL."
    }
   ]
  },
  {
   "id": "A4",
   "nr": "4",
   "tier": "standard",
   "title": "Wer hat noch nichts zu tun?",
   "min": 5,
   "afb": "II",
   "vh": [
    3
   ],
   "x": {
    "e": "Zeigen Sie Vor- und Nachname aller Mitarbeiter ohne Ticket.",
    "s": "Ermitteln Sie Vor- und Nachnamen der Mitarbeiter, denen noch kein Ticket zugeordnet ist.",
    "f": "Ermitteln Sie Vor- und Nachnamen der Mitarbeiter, denen noch kein Ticket zugeordnet ist."
   },
   "items": [
    {
     "id": "a",
     "type": "sql",
     "lbl": null,
     "q": "Ihre Abfrage:",
     "solution": "SELECT m.vorname, m.nachname\nFROM mitarbeiter m\nLEFT JOIN ticket t ON m.mitarbeiternr = t.mitarbeiternr\nWHERE t.ticketnr IS NULL;",
     "fb": [
      [
       "=\\s*NULL",
       "Auf NULL prüft man mit IS NULL, nicht mit = NULL."
      ],
      [
       "INNER\\s+JOIN",
       "Mit INNER JOIN fällt der Mitarbeiter ohne Ticket weg – nehmen Sie LEFT JOIN."
      ]
     ]
    }
   ],
   "tips": [
    "Wie Aufgabe 3 – dann nur die Zeilen ohne Ticket behalten.",
    "… LEFT JOIN ticket t ON m.mitarbeiternr = t.mitarbeiternr WHERE t.ticketnr ___;",
    "WHERE t.ticketnr IS NULL"
   ],
   "solution": [
    {
     "t": "code",
     "code": "SELECT m.vorname, m.nachname\nFROM mitarbeiter m\nLEFT JOIN ticket t ON m.mitarbeiternr = t.mitarbeiternr\nWHERE t.ticketnr IS NULL;"
    },
    {
     "t": "p",
     "x": "Ergebnis: Ben Krause."
    }
   ]
  },
  {
   "id": "A5",
   "nr": "5",
   "tier": "standard",
   "title": "Tickets ohne Bearbeiter",
   "min": 6,
   "afb": "II",
   "vh": [
    3,
    4
   ],
   "x": {
    "e": "Herr Kaya will die Tickets ohne Bearbeiter verteilen. Zeigen Sie Ticketnummer und Firma.",
    "s": "Herr Kaya möchte die noch nicht zugeordneten Tickets verteilen. Zeigen Sie Ticketnummer und Firmennamen aller Tickets ohne Bearbeiter.",
    "f": "Herr Kaya möchte die noch nicht zugeordneten Tickets verteilen. Zeigen Sie Ticketnummer und Firmennamen aller Tickets ohne Bearbeiter."
   },
   "items": [
    {
     "id": "a",
     "type": "sql",
     "lbl": "a",
     "q": "Ihre Abfrage:",
     "solution": "SELECT t.ticketnr, k.firma\nFROM ticket t\nINNER JOIN kunde k ON t.kundennr = k.kundennr\nWHERE t.mitarbeiternr IS NULL;"
    },
    {
     "id": "b",
     "type": "mc",
     "lbl": "b",
     "q": "Warum reicht hier ein INNER JOIN mit kunde?",
     "opts": [
      "Jedes Ticket hat einen Kunden. Fehlen darf nur der Bearbeiter – und der steht schon in ticket.",
      "INNER JOIN und LEFT JOIN sind gleich.",
      "Weil IS NULL nur mit INNER JOIN geht."
     ],
     "a": [
      0
     ],
     "why": {
      "1": "Sie sind nicht gleich: LEFT JOIN behält Zeilen ohne Partner.",
      "2": "IS NULL funktioniert mit jedem JOIN und auch ganz ohne."
     }
    }
   ],
   "tips": [
    "Ob ein Bearbeiter fehlt, sieht man schon in ticket.mitarbeiternr.",
    "… INNER JOIN kunde k ON t.kundennr = k.kundennr WHERE t.mitarbeiternr ___;",
    "WHERE t.mitarbeiternr IS NULL"
   ],
   "solution": [
    {
     "t": "code",
     "code": "SELECT t.ticketnr, k.firma\nFROM ticket t\nINNER JOIN kunde k ON t.kundennr = k.kundennr\nWHERE t.mitarbeiternr IS NULL;"
    },
    {
     "t": "p",
     "x": "Ergebnis: 1014 Modehaus Krämer KG, 1015 Bäckerei Hoffmann GmbH. b) Der Kunde ist bei jedem Ticket vorhanden. Der LEFT JOIN wird nur gebraucht, wenn Zeilen ohne Partner erhalten bleiben sollen."
    }
   ]
  },
  {
   "id": "A6",
   "nr": "6",
   "tier": "standard",
   "title": "Tickets je Firma – auch mit 0",
   "min": 7,
   "afb": "II",
   "vh": [
    3
   ],
   "x": {
    "e": "Zählen Sie die Tickets jeder Firma, auch wenn es 0 sind. Die meisten zuerst, bei Gleichstand alphabetisch.",
    "s": "Ermitteln Sie die Anzahl der Tickets aller Firmen – auch derer ohne Ticket. Sortieren Sie absteigend nach Anzahl, bei Gleichstand alphabetisch nach Firma. Nennen Sie die Spalte anzahl.",
    "f": "Ermitteln Sie die Anzahl der Tickets aller Firmen – auch derer ohne Ticket. Sortieren Sie absteigend nach Anzahl, bei Gleichstand alphabetisch nach Firma. Nennen Sie die Spalte anzahl."
   },
   "items": [
    {
     "id": "a",
     "type": "sql",
     "lbl": "a",
     "q": "Ihre Abfrage:",
     "solution": "SELECT k.firma, COUNT(t.ticketnr) AS anzahl\nFROM kunde k\nLEFT JOIN ticket t ON k.kundennr = t.kundennr\nGROUP BY k.firma\nORDER BY anzahl DESC, k.firma;",
     "fb": [
      [
       "COUNT\\s*\\(\\s*\\*\\s*\\)",
       "COUNT(*) zählt die aufgefüllte Zeile mit – bei Optik Brenner stünde 1. Zählen Sie COUNT(t.ticketnr)."
      ],
      [
       "INNER\\s+JOIN",
       "Mit INNER JOIN fehlt Optik Brenner. Nehmen Sie LEFT JOIN von kunde auf ticket."
      ]
     ]
    },
    {
     "id": "b",
     "type": "field",
     "lbl": "b",
     "q": "Welche Zahl stünde bei Optik Brenner, wenn Sie COUNT(*) statt COUNT(t.ticketnr) schreiben?",
     "num": 1,
     "ph": "Zahl",
     "fb": [
      [
       "^0$",
       "COUNT(*) zählt die Zeile mit – auch wenn ticketnr NULL ist."
      ]
     ]
    }
   ],
   "tips": [
    "LEFT JOIN, GROUP BY k.firma, dann sortieren.",
    "COUNT(t.___) zählt nur echte Tickets. ORDER BY anzahl DESC, ___;",
    "b) Optik Brenner hat eine Zeile – nur mit NULL bei ticketnr."
   ],
   "solution": [
    {
     "t": "code",
     "code": "SELECT k.firma, COUNT(t.ticketnr) AS anzahl\nFROM kunde k\nLEFT JOIN ticket t ON k.kundennr = t.kundennr\nGROUP BY k.firma\nORDER BY anzahl DESC, k.firma;"
    },
    {
     "t": "p",
     "x": "Ergebnis: 7 Firmen, von Bäckerei Hoffmann (4) bis Optik Brenner (0). b) 1 – COUNT(*) zählt die aufgefüllte Zeile mit."
    }
   ]
  },
  {
   "id": "A7",
   "nr": "7",
   "tier": "experte",
   "title": "Die Auslastung des Teams",
   "min": 7,
   "afb": "III",
   "vh": [
    3,
    4
   ],
   "x": {
    "e": "Zeigen Sie für jeden Mitarbeiter: Nachname, Zahl der Tickets und Summe der Minuten. Auch Ben Krause soll erscheinen.",
    "s": "Erstellen Sie die Auslastungsübersicht: Nachname, Anzahl der Tickets und Summe der Bearbeitungszeit je Mitarbeiter – einschließlich der Mitarbeiter ohne Ticket.",
    "f": "Erstellen Sie die Auslastungsübersicht: Nachname, Anzahl der Tickets und Summe der Bearbeitungszeit je Mitarbeiter – einschließlich der Mitarbeiter ohne Ticket."
   },
   "items": [
    {
     "id": "a",
     "type": "sql",
     "lbl": "a",
     "q": "Ihre Abfrage:",
     "solution": "SELECT m.nachname, COUNT(t.ticketnr) AS tickets, SUM(t.dauer_min) AS minuten\nFROM mitarbeiter m\nLEFT JOIN ticket t ON m.mitarbeiternr = t.mitarbeiternr\nGROUP BY m.nachname;",
     "fb": [
      [
       "COUNT\\s*\\(\\s*\\*\\s*\\)",
       "COUNT(*) liefert bei Ben Krause 1 statt 0. Zählen Sie COUNT(t.ticketnr)."
      ],
      [
       "INNER\\s+JOIN",
       "Mit INNER JOIN fehlt Ben Krause. Nehmen Sie LEFT JOIN."
      ]
     ]
    },
    {
     "id": "b",
     "type": "open",
     "lbl": "b",
     "q": "Bei Ben Krause steht bei tickets 0, bei minuten aber NULL. Erklären Sie den Unterschied."
    }
   ],
   "tips": [
    "LEFT JOIN von mitarbeiter auf ticket, dann gruppieren.",
    "SELECT m.nachname, COUNT(t.___) AS tickets, SUM(t.___) AS minuten … GROUP BY m.nachname;",
    "b) Was zählt COUNT, wenn nichts da ist – und was addiert SUM?"
   ],
   "solution": [
    {
     "t": "code",
     "code": "SELECT m.nachname, COUNT(t.ticketnr) AS tickets, SUM(t.dauer_min) AS minuten\nFROM mitarbeiter m\nLEFT JOIN ticket t ON m.mitarbeiternr = t.mitarbeiternr\nGROUP BY m.nachname;"
    },
    {
     "t": "p",
     "x": "Ergebnis: Arslan 5/210, Richter 5/165, Wolf 4/240, Krause 0/NULL. b) COUNT zählt, wie viele Werte da sind – keiner, also 0. SUM addiert vorhandene Werte – gibt es keinen, ist das Ergebnis „kein Wert“, also NULL."
    }
   ]
  }
 ],
 "quiz": [
  {
   "type": "mc",
   "q": "Welche Zeilen behält LEFT JOIN auf jeden Fall?",
   "opts": [
    "alle Zeilen der Tabelle nach FROM",
    "alle Zeilen der Tabelle nach JOIN",
    "nur Zeilen mit Partner",
    "nur Zeilen ohne Partner"
   ],
   "a": [
    0
   ],
   "expl": "Die linke Tabelle."
  },
  {
   "type": "mc",
   "q": "Was steht, wenn kein Partner gefunden wird?",
   "opts": [
    "NULL",
    "0",
    "ein Leerzeichen",
    "die Zeile fehlt"
   ],
   "a": [
    0
   ],
   "expl": "NULL."
  },
  {
   "type": "mc",
   "q": "Wie findet man Zeilen ohne Partner?",
   "opts": [
    "WHERE t.ticketnr IS NULL",
    "WHERE t.ticketnr = NULL",
    "WHERE t.ticketnr = 0",
    "HAVING NULL"
   ],
   "a": [
    0
   ],
   "expl": "IS NULL."
  },
  {
   "type": "mc",
   "q": "Was liefert COUNT(t.ticketnr) für einen Kunden ohne Ticket?",
   "opts": [
    "0",
    "1",
    "NULL",
    "einen Fehler"
   ],
   "a": [
    0
   ],
   "expl": "NULL wird nicht gezählt."
  },
  {
   "type": "mc",
   "q": "Wann reicht INNER JOIN?",
   "opts": [
    "wenn nur Zeilen mit Partner gebraucht werden",
    "nie",
    "immer",
    "nur mit GROUP BY"
   ],
   "a": [
    0
   ],
   "expl": "Sonst LEFT JOIN."
  }
 ],
 "reflexion": {
  "q": "Erklären Sie den Unterschied zwischen INNER JOIN und LEFT JOIN an einem Beispiel aus dem Monatsbericht.",
  "a": "INNER JOIN zeigt nur Zeilen mit Partner, z. B. Tickets mit Firma. LEFT JOIN behält alle Zeilen der linken Tabelle, z. B. alle Kunden – auch Optik Brenner ohne Ticket, dort steht NULL."
 },
 "fehlerAnim": {
  "t": "anim",
  "kind": "vgl",
  "lang": "sql",
  "title": "Falsch und richtig im Ergebnis",
  "wrong": "SELECT k.firma\nFROM kunde k\nLEFT JOIN ticket t ON k.kundennr = t.kundennr\nWHERE t.ticketnr = NULL",
  "right": "SELECT k.firma\nFROM kunde k\nLEFT JOIN ticket t ON k.kundennr = t.kundennr\nWHERE t.ticketnr IS NULL"
 },
 "eigen": true,
 "bild": {
  "id": "IMG-12.2-E14-01",
  "alt": "Eine Reihe von Kunden-Kärtchen: Die meisten sind mit Rechnungs-Kärtchen verbunden, einige stehen allein und werden von einem Scheinwerfer angestrahlt (Werbeaktion).",
  "prompt": "Flache Vektor-Illustration im freundlichen Lehrbuchstil, Pastellfarben (Gelb #FFF1A8, Hellblau #CFE3FF, Mintgrün #D3F2D9, Rosa #FFD6E2) mit Akzenten in Dunkelblau #2B3A8F, klare dunkle Konturen, leicht verspielt, heller Hintergrund (#FBFAF6). Ort: das helle Büro der wheresoft GmbH, eines kleinen Softwarehauses. Personen jugendlich bis jung erwachsen, divers, freundlich. Motiv: Eine Reihe von Kunden-Kärtchen: Die meisten sind mit Rechnungs-Kärtchen verbunden, einige stehen allein und werden von einem Scheinwerfer angestrahlt (Werbeaktion). Kein Text, keine Buchstaben, keine Ziffern, keine Logos im Bild.",
  "format": "16:9, mindestens 1600 × 900 Pixel"
 }
};
