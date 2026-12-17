/* 12.2-A7 (erzeugt mit tools/reihen/r7.js) */
window.CONTENT = window.CONTENT || {};
window.CONTENT["12.2-A7"] = {
 "situation": "Abnahme: Herr Kaya prüft den Service-Monatsbericht.",
 "ziel": {
  "e": "Sie zeigen mit Testfällen, dass die Abfragen für den Monatsbericht stimmen. Sie erklären Ihre Abfragen.",
  "s": "Sie weisen mit SQL-Testfällen nach, dass alle Kennzahlen und Listen des Service-Monatsberichts stimmen, und erläutern Ihre Abfragen gegenüber Herrn Kaya.",
  "f": "Sie weisen mit SQL-Testfällen nach, dass alle Kennzahlen und Listen des Service-Monatsberichts stimmen, und erläutern Ihre Abfragen gegenüber Herrn Kaya."
 },
 "ablauf": [
  {
   "k": "E",
   "l": "Code des Tages",
   "m": 5
  },
  {
   "k": "I",
   "l": "Ablauf der Abnahme",
   "m": 10
  },
  {
   "k": "A",
   "l": "Abnahme im Rollenspiel",
   "m": 55
  },
  {
   "k": "V",
   "l": "Übergabe im Plenum",
   "m": 12
  },
  {
   "k": "R",
   "l": "Mängelliste und Reflexion",
   "m": 8
  }
 ],
 "ichkann": [
  "Ich kann Kennzahlen mit Aggregatfunktionen ermitteln.",
  "Ich kann mit GROUP BY und HAVING auswerten.",
  "Ich kann Tabellen mit INNER JOIN und LEFT JOIN verbinden."
 ],
 "begriffe": [
  "Aggregatfunktion",
  "GROUP BY",
  "INNER JOIN",
  "LEFT JOIN"
 ],
 "info": [
  {
   "title": "So läuft die Abnahme",
   "blocks": [
    {
     "t": "p",
     "x": {
      "e": "Die Abnahme ist der Abschluss der Reihe. Sie prüfen das Produkt mit der Checkliste. Es gibt keine Note. Sie sehen, was schon klappt und was Sie noch verbessern.",
      "s": "Die Abnahme ist der Abschluss der Reihe. Sie **kontrollieren** das Produkt mit der Checkliste und **bewerten** Ihre Arbeit. Es gibt keine Note. Die Abnahme zeigt, was schon sitzt und was Sie nacharbeiten.",
      "f": "Die Abnahme schließt die Reihe ab: Sie **kontrollieren** das Handlungsprodukt anhand der vereinbarten Anforderungen und **bewerten** Ihren Arbeitsprozess. Sie ist keine Leistungsüberprüfung, sondern zeigt Stärken und Nacharbeitsbedarf."
     }
    },
    {
     "t": "ol",
     "items": [
      "**Testen:** Gehen Sie die Checkliste „Fertig ist es, wenn …“ durch.",
      "**Ausführen und prüfen:** Jeder Testfall ist eine SQL-Anweisung. ▶ Prüfen zeigt, ob das Ergebnis stimmt.",
      "**Übergeben:** Erklären Sie Ihre Anweisungen dem Auftraggeber in ganzen Sätzen.",
      "**Rückfragen beantworten:** Der Auftraggeber fragt nach, warum Sie etwas so gelöst haben.",
      "**Nachbessern:** Notieren Sie Mängel und beheben Sie sie."
     ]
    },
    {
     "t": "box",
     "kind": "tipp",
     "x": "So läuft eine Abnahme auch im Betrieb: Der Auftraggeber prüft das Produkt gegen die vereinbarten Anforderungen und bestätigt die Übergabe im **Abnahmeprotokoll**. Offene Mängel werden mit einem Termin nachgebessert."
    },
    {
     "t": "box",
     "kind": "merke",
     "x": "**Rollenspiel:** Eine Person ist Entwickler/in und stellt das Produkt vor. Die andere spielt den Auftraggeber, prüft mit der Checkliste und fragt nach. Nach jedem Abschnitt tauschen Sie die Rollen."
    }
   ]
  },
  {
   "title": "Testfälle für den Bericht",
   "blocks": [
    {
     "t": "p",
     "x": {
      "e": "Ein **Testfall** ist eine Frage aus dem Bericht und eine Abfrage, die sie beantwortet. Herr Kaya kennt die richtigen Zahlen und vergleicht.",
      "s": "Ein **Testfall** verbindet eine Anforderung des Berichts mit einer Abfrage und dem erwarteten Ergebnis. Herr Kaya hat die Zahlen für November von Hand nachgerechnet und vergleicht sie mit Ihren Ergebnissen.",
      "f": "Ein **Testfall** verbindet eine Anforderung des Berichts mit einer Abfrage und dem erwarteten Ergebnis. Herr Kaya hat die Zahlen für November von Hand nachgerechnet und vergleicht sie mit Ihren Ergebnissen."
     }
    },
    {
     "t": "table",
     "head": [
      "**Anforderung**",
      "**Testfall (SQL)**",
      "**erwartet**"
     ],
     "rows": [
      [
       "Die Zahl der offenen Tickets steht im Bericht.",
       "SELECT COUNT(*) FROM ticket WHERE status = 'offen';",
       "4"
      ]
     ]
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
   "title": "Testen mit der Checkliste",
   "min": 8,
   "afb": "I",
   "vh": [
    4
   ],
   "x": {
    "e": "Lesen Sie die Checkliste vorher. Haken Sie am Ende ab, was Ihre Testfälle zeigen.",
    "s": "Lesen Sie die Checkliste vorher. Haken Sie am Ende nur ab, was durch einen erfolgreichen Testfall belegt ist.",
    "f": "Lesen Sie die Checkliste vorher. Haken Sie am Ende nur ab, was durch einen erfolgreichen Testfall belegt ist."
   },
   "items": [
    {
     "id": "a",
     "type": "check",
     "q": "Fertig ist es, wenn …",
     "list": [
      "Die Kennzahlen des Monats stimmen: Anzahl, Summe, Minimum und Maximum.",
      "Die Zahlen sind nach Kategorie und Ort aufgeschlüsselt; Gruppen lassen sich filtern.",
      "Die Listen zeigen Firmennamen statt Nummern.",
      "Auch Kunden ohne Ticket sind im Bericht.",
      "Rückfragen zu WHERE, HAVING, JOIN und NULL sind beantwortet."
     ]
    },
    {
     "id": "b",
     "type": "open",
     "lbl": null,
     "q": "Mängelliste: Was fehlt oder funktioniert noch nicht?",
     "ph": "– …",
     "core": false
    }
   ],
   "solution": [
    {
     "t": "p",
     "x": "Individuell. Jeder Punkt der Checkliste sollte durch einen Test belegt sein."
    }
   ],
   "tips": [
    "Jeder Punkt der Checkliste gehört zu einer Aufgabe dieser Abnahme.",
    "Ein Testfall ist erfüllt, wenn ▶ Prüfen „Ergebnis stimmt“ meldet.",
    "Was nicht klappt, kommt in die Mängelliste – mit der Abfrage, die es beheben soll."
   ]
  },
  {
   "id": "A2",
   "nr": "2",
   "tier": "basis",
   "title": "Testfälle: Kennzahlen",
   "min": 8,
   "afb": "I",
   "vh": [
    3
   ],
   "x": {
    "e": "Zwei Kennzahlen für den Kopf des Berichts.",
    "s": "Weisen Sie die Kennzahlen im Kopf des Berichts mit zwei Testfällen nach.",
    "f": "Weisen Sie die Kennzahlen im Kopf des Berichts mit zwei Testfällen nach."
   },
   "items": [
    {
     "id": "a",
     "type": "sql",
     "lbl": "a",
     "q": "Anzahl aller Tickets und Summe aller Minuten (zwei Spalten):",
     "solution": "SELECT COUNT(*), SUM(dauer_min)\nFROM ticket;"
    },
    {
     "id": "b",
     "type": "sql",
     "lbl": "b",
     "q": "Kürzeste und längste Bearbeitungszeit der Kasse-Tickets:",
     "solution": "SELECT MIN(dauer_min), MAX(dauer_min)\nFROM ticket\nWHERE kategorie = 'Kasse';"
    }
   ],
   "tips": [
    "Aggregatfunktionen: COUNT, SUM, MIN, MAX – mehrere durch Komma getrennt.",
    "a) SELECT COUNT(*), ___(dauer_min) FROM ticket; b) … WHERE kategorie = '___';",
    "b) SELECT MIN(dauer_min), MAX(dauer_min) FROM ticket WHERE kategorie = 'Kasse';"
   ],
   "solution": [
    {
     "t": "code",
     "code": "SELECT COUNT(*), SUM(dauer_min)\nFROM ticket;\n\nSELECT MIN(dauer_min), MAX(dauer_min)\nFROM ticket\nWHERE kategorie = 'Kasse';"
    },
    {
     "t": "p",
     "x": "a) 16 Tickets, 640 Minuten. b) 10 und 60 Minuten."
    }
   ]
  },
  {
   "id": "A3",
   "nr": "3",
   "tier": "basis",
   "title": "Testfälle: aufgeschlüsselt",
   "min": 10,
   "afb": "I",
   "vh": [
    3
   ],
   "x": {
    "e": "Zwei Tabellen für den Bericht.",
    "s": "Weisen Sie die beiden Übersichtstabellen des Berichts nach.",
    "f": "Weisen Sie die beiden Übersichtstabellen des Berichts nach."
   },
   "items": [
    {
     "id": "a",
     "type": "sql",
     "lbl": "a",
     "q": "Je Kategorie: Anzahl der Tickets und Summe der Minuten, die meisten Minuten zuerst. Nennen Sie die Summe minuten.",
     "solution": "SELECT kategorie, COUNT(*), SUM(dauer_min) AS minuten\nFROM ticket\nGROUP BY kategorie\nORDER BY minuten DESC;"
    },
    {
     "id": "b",
     "type": "sql",
     "lbl": "b",
     "q": "Orte (aus kunde) mit mehr als 4 Tickets – Ort und Anzahl:",
     "solution": "SELECT k.ort, COUNT(*)\nFROM ticket t\nINNER JOIN kunde k ON t.kundennr = k.kundennr\nGROUP BY k.ort\nHAVING COUNT(*) > 4;",
     "fb": [
      [
       "WHERE\\s+COUNT",
       "Die Bedingung auf die Anzahl gehört ins HAVING."
      ]
     ]
    }
   ],
   "tips": [
    "a) GROUP BY kategorie, dann ORDER BY. b) Der Ort steht in kunde – erst verbinden, dann gruppieren, dann HAVING.",
    "a) … GROUP BY kategorie ORDER BY minuten ___; b) … GROUP BY k.ort HAVING COUNT(*) ___ 4;",
    "b) SELECT k.ort, COUNT(*) FROM ticket t INNER JOIN kunde k ON t.kundennr = k.kundennr GROUP BY k.ort HAVING COUNT(*) > 4;"
   ],
   "solution": [
    {
     "t": "code",
     "code": "SELECT kategorie, COUNT(*), SUM(dauer_min) AS minuten\nFROM ticket\nGROUP BY kategorie\nORDER BY minuten DESC;\n\nSELECT k.ort, COUNT(*)\nFROM ticket t\nINNER JOIN kunde k ON t.kundennr = k.kundennr\nGROUP BY k.ort\nHAVING COUNT(*) > 4;"
    },
    {
     "t": "p",
     "x": "a) Software 270, Kasse 200, Netzwerk 110, Drucker 60. b) Köln 8, Bonn 5."
    }
   ]
  },
  {
   "id": "A4",
   "nr": "4",
   "tier": "standard",
   "title": "Testfälle: Listen",
   "min": 10,
   "afb": "II",
   "vh": [
    3
   ],
   "x": {
    "e": "Zwei Listen mit Namen statt Nummern.",
    "s": "Weisen Sie die beiden Listen des Berichts nach.",
    "f": "Weisen Sie die beiden Listen des Berichts nach."
   },
   "items": [
    {
     "id": "a",
     "type": "sql",
     "lbl": "a",
     "q": "Offene Tickets mit Ticketnummer, Firma und Eingang – das älteste zuerst:",
     "solution": "SELECT t.ticketnr, k.firma, t.eingang\nFROM ticket t\nINNER JOIN kunde k ON t.kundennr = k.kundennr\nWHERE t.status = 'offen'\nORDER BY t.eingang;"
    },
    {
     "id": "b",
     "type": "sql",
     "lbl": "b",
     "q": "Firmen, die im November kein Ticket hatten:",
     "solution": "SELECT k.firma\nFROM kunde k\nLEFT JOIN ticket t ON k.kundennr = t.kundennr\nWHERE t.ticketnr IS NULL;",
     "fb": [
      [
       "=\\s*NULL",
       "IS NULL statt = NULL."
      ],
      [
       "INNER\\s+JOIN",
       "INNER JOIN zeigt keine Firmen ohne Ticket – nehmen Sie LEFT JOIN von kunde auf ticket."
      ]
     ]
    }
   ],
   "tips": [
    "a) INNER JOIN mit kunde, WHERE, ORDER BY. b) LEFT JOIN von kunde auf ticket und IS NULL.",
    "a) … WHERE t.status = 'offen' ORDER BY t.___; b) … WHERE t.ticketnr ___;",
    "b) SELECT k.firma FROM kunde k LEFT JOIN ticket t ON k.kundennr = t.kundennr WHERE t.ticketnr IS NULL;"
   ],
   "solution": [
    {
     "t": "code",
     "code": "SELECT t.ticketnr, k.firma, t.eingang\nFROM ticket t\nINNER JOIN kunde k ON t.kundennr = k.kundennr\nWHERE t.status = 'offen'\nORDER BY t.eingang;\n\nSELECT k.firma\nFROM kunde k\nLEFT JOIN ticket t ON k.kundennr = t.kundennr\nWHERE t.ticketnr IS NULL;"
    },
    {
     "t": "p",
     "x": "a) 1011, 1012, 1014, 1015. b) Optik Brenner e.K."
    }
   ]
  },
  {
   "id": "A5",
   "nr": "5",
   "tier": "standard",
   "title": "Rückfragen von Herrn Kaya",
   "min": 8,
   "afb": "III",
   "vh": [
    5
   ],
   "x": {
    "e": "Herr Kaya fragt nach. Antworten Sie mit Fachbegriffen.",
    "s": "Beantworten Sie Herrn Kayas Rückfragen mit Fachbegriffen.",
    "f": "Beantworten Sie Herrn Kayas Rückfragen mit Fachbegriffen."
   },
   "items": [
    {
     "id": "a",
     "type": "open",
     "lbl": "a",
     "q": "„In Ihrer Liste ‚Tickets je Firma‘ fehlt Optik Brenner. Wie kommt das – und wie beheben Sie es?“"
    },
    {
     "id": "b",
     "type": "open",
     "lbl": "b",
     "q": "„Warum steht die Bedingung ‚mehr als 4 Tickets‘ im HAVING und nicht im WHERE?“"
    },
    {
     "id": "c",
     "type": "mc",
     "lbl": "c",
     "q": "„COUNT(*) liefert 16, COUNT(mitarbeiternr) aber 14. Was stimmt?“",
     "opts": [
      "Beides stimmt: Zwei Tickets haben keinen Bearbeiter (NULL), COUNT(spalte) überspringt sie.",
      "COUNT(mitarbeiternr) ist falsch.",
      "Zwei Tickets wurden gelöscht."
     ],
     "a": [
      0
     ]
    }
   ],
   "tips": [
    "Fachbegriffe: INNER JOIN, LEFT JOIN, NULL, WHERE, HAVING, Gruppe.",
    "a) INNER JOIN zeigt nur Zeilen mit ___. b) WHERE prüft Zeilen, HAVING prüft ___.",
    "c) Schauen Sie bei mitarbeiternr ins Datenblatt."
   ],
   "solution": [
    {
     "t": "ul",
     "items": [
      "a) Mit INNER JOIN erscheinen nur Firmen, die ein Ticket haben. Optik Brenner hat keines. Mit LEFT JOIN von kunde auf ticket und COUNT(t.ticketnr) erscheint die Firma mit 0.",
      "b) Die Anzahl entsteht erst nach dem Gruppieren. WHERE filtert vorher einzelne Zeilen und kennt die Anzahl noch nicht – Bedingungen auf Gruppen stehen im HAVING.",
      "c) Beides stimmt: Die Tickets 1014 und 1015 haben bei mitarbeiternr NULL. COUNT(*) zählt alle Zeilen, COUNT(mitarbeiternr) nur die mit Wert."
     ]
    }
   ]
  },
  {
   "id": "A6",
   "nr": "6",
   "tier": "experte",
   "title": "Änderungswunsch: Auswertung je Team",
   "min": 10,
   "afb": "III",
   "vh": [
    3
   ],
   "x": {
    "e": "Die Geschäftsführung will die Zahlen je Team: Anzahl der Tickets und Summe der Minuten.",
    "s": "Die Geschäftsführung wünscht zusätzlich eine Auswertung je Team: Anzahl der Tickets und Summe der Bearbeitungszeit.",
    "f": "Die Geschäftsführung wünscht zusätzlich eine Auswertung je Team: Anzahl der Tickets und Summe der Bearbeitungszeit."
   },
   "items": [
    {
     "id": "a",
     "type": "sql",
     "lbl": "a",
     "q": "Team, Anzahl der Tickets und Summe der Minuten:",
     "solution": "SELECT m.team, COUNT(*), SUM(t.dauer_min)\nFROM ticket t\nINNER JOIN mitarbeiter m ON t.mitarbeiternr = m.mitarbeiternr\nGROUP BY m.team;"
    },
    {
     "id": "b",
     "type": "open",
     "lbl": "b",
     "q": "Zwei Tickets fehlen in dieser Auswertung. Welche – und wie würden Sie sie im Bericht trotzdem ausweisen?"
    }
   ],
   "tips": [
    "Das Team steht in mitarbeiter. Verbinden, dann nach Team gruppieren.",
    "… INNER JOIN mitarbeiter m ON t.mitarbeiternr = m.mitarbeiternr GROUP BY m.___;",
    "b) Welche Tickets haben keinen Bearbeiter? Denken Sie an IS NULL."
   ],
   "solution": [
    {
     "t": "code",
     "code": "SELECT m.team, COUNT(*), SUM(t.dauer_min)\nFROM ticket t\nINNER JOIN mitarbeiter m ON t.mitarbeiternr = m.mitarbeiternr\nGROUP BY m.team;"
    },
    {
     "t": "p",
     "x": "Ergebnis: Hardware 5 Tickets/210 Minuten, Software 9 Tickets/405 Minuten. b) Es fehlen 1014 und 1015 ohne Bearbeiter. Man weist sie als eigene Zeile „nicht zugeordnet“ aus, z. B. mit SELECT COUNT(*), SUM(dauer_min) FROM ticket WHERE mitarbeiternr IS NULL; (2 Tickets, 25 Minuten)."
    }
   ]
  }
 ],
 "quiz": [
  {
   "type": "mc",
   "q": "Was ist ein Testfall?",
   "opts": [
    "eine Anforderung mit Abfrage und erwartetem Ergebnis",
    "ein Fehler im Bericht",
    "eine Tabelle",
    "ein Schlüssel"
   ],
   "a": [
    0
   ],
   "expl": "Anforderung – Abfrage – Ergebnis."
  },
  {
   "type": "mc",
   "q": "Welche Klausel filtert Gruppen?",
   "opts": [
    "HAVING",
    "WHERE",
    "ORDER BY",
    "ON"
   ],
   "a": [
    0
   ],
   "expl": "Nach GROUP BY."
  },
  {
   "type": "mc",
   "q": "Welcher JOIN zeigt auch Kunden ohne Ticket?",
   "opts": [
    "LEFT JOIN von kunde auf ticket",
    "INNER JOIN",
    "kein JOIN",
    "LEFT JOIN von ticket auf kunde"
   ],
   "a": [
    0
   ],
   "expl": "kunde steht links."
  }
 ],
 "reflexion": {
  "q": "Welche Rückfrage des Auftraggebers konnten Sie sicher beantworten, bei welcher haben Sie gezögert? Was arbeiten Sie bis zur nächsten Stunde nach?",
  "a": "Individuell. Erwartet wird eine konkrete Rückfrage oder ein Fachbegriff und ein konkreter Schritt zum Nacharbeiten."
 },
 "eigen": true,
 "bild": {
  "id": "IMG-12.2-A7-01",
  "alt": "Eine Auszubildende stellt der Geschäftsführerin einen Bericht mit Diagrammen vor.",
  "cap": "Abnahme: Die Geschäftsführerin prüft den Monatsbericht.",
  "prompt": "Flache Vektor-Illustration im freundlichen Lehrbuchstil, Pastellfarben (Gelb #FFF1A8, Hellblau #CFE3FF, Mintgrün #D3F2D9, Rosa #FFD9E1), klare dunkle Konturen, leicht verspielt, heller Hintergrund (#FBFAF6). Motiv: Ein helles Chefbüro. Eine Geschäftsführerin sitzt am Schreibtisch und betrachtet aufmerksam einen ausgedruckten Bericht mit einem Balkendiagramm und einem Kreisdiagramm (ohne Beschriftung). Eine Auszubildende steht daneben und erklärt mit Handgeste. Hinter ihr ist auf einem Bildschirm ein Datenbank-Zylinder zu sehen, aus dem Pfeile in die Diagramme fließen. Stimmung: professionell, freundlich, ein wichtiger Termin. Alle Personen sind divers dargestellt (Alter, Geschlecht, Herkunft). WICHTIG: keinerlei Text, Buchstaben, Ziffern, Zahlen oder Logos im Bild, auch nicht auf Bildschirmen, Papieren oder Schildern. Querformat 16:9."
 }
};
