/* 12.2-E12 (erzeugt mit tools/reihen/r7.js) */
window.CONTENT = window.CONTENT || {};
window.CONTENT["12.2-E12"] = {
 "situation": "Herr Kaya will die Zahlen aufgeschlüsselt.",
 "ziel": {
  "e": "Am Ende der Lerneinheit können Sie Zahlen für jede Gruppe ausrechnen, zum Beispiel die Tickets je Kategorie. Sie können auch Gruppen auswählen.",
  "s": "Am Ende der Lerneinheit können Sie Kennzahlen mit GROUP BY je Gruppe ermitteln, Gruppen mit HAVING filtern und WHERE von HAVING unterscheiden.",
  "f": "Am Ende der Lerneinheit können Sie Kennzahlen mit GROUP BY je Gruppe ermitteln, Gruppen mit HAVING filtern und WHERE von HAVING unterscheiden."
 },
 "ichkann": [
  "Ich kann mit [[GROUP BY]] eine Kennzahl je Gruppe berechnen.",
  "Ich kann Gruppen mit [[HAVING]] filtern.",
  "Ich kann erklären, wann WHERE und wann HAVING passt."
 ],
 "begriffe": [
  "GROUP BY",
  "HAVING",
  "Aggregatfunktion"
 ],
 "einstieg": [
  {
   "id": "a",
   "type": "mc",
   "lbl": "a",
   "q": "Die Geschäftsführung fragt: „In welcher Kategorie gibt es die meisten Tickets?“ Reicht SELECT COUNT(*) FROM ticket; als Antwort?",
   "opts": [
    "Nein, das ist nur eine Zahl für alle Tickets zusammen.",
    "Ja, das ist die Antwort.",
    "Ja, wenn man ORDER BY ergänzt."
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
    "e": "Wie würden Sie die Tickets je Kategorie mit der ausgedruckten Tabelle zählen?",
    "s": "Beschreiben Sie, wie Sie die Tickets je Kategorie von Hand auszählen würden.",
    "f": "Beschreiben Sie, wie Sie die Tickets je Kategorie von Hand auszählen würden."
   }
  }
 ],
 "einstiegLsg": [
  {
   "t": "ul",
   "items": [
    "a) Nein. COUNT(*) liefert 16 – eine Zahl für alle. Gebraucht wird eine Zahl je Kategorie.",
    "b) Die Tickets nach Kategorie auf Stapel sortieren und dann jeden Stapel zählen. Genau das macht GROUP BY: Es bildet Stapel (Gruppen) und rechnet für jeden Stapel."
   ]
  }
 ],
 "info": [
  {
   "title": "Eine Zahl je Gruppe: GROUP BY",
   "blocks": [
    {
     "t": "code",
     "code": "SELECT kategorie, COUNT(*) AS anzahl\nFROM ticket\nGROUP BY kategorie;",
     "title": "Tickets je Kategorie"
    },
    {
     "t": "table",
     "head": [
      "**kategorie**",
      "**anzahl**"
     ],
     "rows": [
      [
       "Kasse",
       "5"
      ],
      [
       "Software",
       "6"
      ],
      [
       "Drucker",
       "3"
      ],
      [
       "Netzwerk",
       "2"
      ]
     ]
    },
    {
     "t": "box",
     "kind": "merke",
     "x": {
      "e": "GROUP BY bildet Stapel mit gleichem Wert. Die Funktion rechnet für jeden Stapel.",
      "s": "GROUP BY fasst Zeilen mit gleichem Wert zu Gruppen zusammen; die Aggregatfunktion wird je Gruppe berechnet.",
      "f": "GROUP BY fasst Zeilen mit gleichem Wert zu Gruppen zusammen; die Aggregatfunktion wird je Gruppe berechnet."
     }
    },
    {
     "t": "box",
     "kind": "achtung",
     "x": {
      "e": "Was nach SELECT ohne Funktion steht, muss auch nach GROUP BY stehen.",
      "s": "Jede Spalte im SELECT, die nicht in einer Aggregatfunktion steht, gehört auch ins GROUP BY.",
      "f": "Jede Spalte im SELECT, die nicht in einer Aggregatfunktion steht, gehört auch ins GROUP BY."
     }
    },
    {
     "t": "anim",
     "kind": "sql",
     "auto": true,
     "title": "Was macht GROUP BY?",
     "sql": "SELECT kategorie, COUNT(*) AS anzahl\nFROM ticket\nGROUP BY kategorie\nORDER BY anzahl DESC"
    }
   ]
  },
  {
   "title": "Gruppen sortieren",
   "blocks": [
    {
     "t": "code",
     "code": "SELECT kategorie, COUNT(*) AS anzahl\nFROM ticket\nGROUP BY kategorie\nORDER BY anzahl DESC;",
     "title": "Die größte Gruppe zuerst"
    },
    {
     "t": "box",
     "kind": "tipp",
     "x": {
      "e": "Nach ORDER BY darf der Name aus AS stehen.",
      "s": "ORDER BY darf den Alias aus AS oder die Funktion selbst verwenden: ORDER BY COUNT(*) DESC.",
      "f": "ORDER BY darf den Alias aus AS oder die Funktion selbst verwenden: ORDER BY COUNT(*) DESC."
     }
    }
   ]
  },
  {
   "title": "Gruppen filtern: HAVING",
   "blocks": [
    {
     "t": "code",
     "code": "SELECT kundennr, COUNT(*) AS anzahl\nFROM ticket\nGROUP BY kundennr\nHAVING COUNT(*) >= 3;",
     "title": "Kunden mit mindestens drei Tickets"
    },
    {
     "t": "table",
     "head": [
      "",
      "**WHERE**",
      "**HAVING**"
     ],
     "rows": [
      [
       "filtert …",
       "einzelne Zeilen",
       "ganze Gruppen"
      ],
      [
       "wann?",
       "vor dem Gruppieren",
       "nach dem Gruppieren"
      ],
      [
       "Beispiel",
       "WHERE status = 'offen'",
       "HAVING COUNT(*) >= 3"
      ]
     ]
    },
    {
     "t": "box",
     "kind": "merke",
     "x": {
      "e": "Aggregatfunktionen gehören nie ins WHERE, sondern ins HAVING.",
      "s": "Bedingungen mit Aggregatfunktionen stehen im HAVING, nie im WHERE.",
      "f": "Bedingungen mit Aggregatfunktionen stehen im HAVING, nie im WHERE."
     }
    },
    {
     "t": "p",
     "x": {
      "e": "Die Reihenfolge ist immer: SELECT – FROM – WHERE – GROUP BY – HAVING – ORDER BY.",
      "s": "Die Klauseln stehen immer in dieser Reihenfolge: SELECT – FROM – WHERE – GROUP BY – HAVING – ORDER BY.",
      "f": "Die Klauseln stehen immer in dieser Reihenfolge: SELECT – FROM – WHERE – GROUP BY – HAVING – ORDER BY."
     }
    },
    {
     "t": "anim",
     "kind": "bild",
     "title": "WHERE filtert Zeilen, HAVING filtert Stapel",
     "szene": "<div class=\"ba-2\" style=\"align-items:start\"><div><div class=\"ba-b\"><div class=\"ba-z\" data-z=\"q1\">SELECT kundennr, COUNT(*) AS anzahl</div><div class=\"ba-z\" data-z=\"q2\">FROM ticket</div><div class=\"ba-z\" data-z=\"q3\">WHERE status = 'erledigt'</div><div class=\"ba-z\" data-z=\"q4\">GROUP BY kundennr</div><div class=\"ba-z\" data-z=\"q5\">HAVING COUNT(*) >= 3;</div></div></div>\n<div><p class=\"ba-t\">Ergebnis</p><table class=\"ba-erg\"><tr><th>kundennr</th><th>anzahl</th></tr><tr><td><span class=\"k g\" data-k=\"ek501\" data-h>501</span></td><td><span class=\"k g\" data-k=\"ea501\" data-h>3</span></td></tr><tr><td><span class=\"k g\" data-k=\"ek502\" data-h>502</span></td><td><span class=\"k g\" data-k=\"ea502\" data-h>3</span></td></tr><tr><td><span class=\"k g\" data-k=\"ek504\" data-h>504</span></td><td><span class=\"k g\" data-k=\"ea504\" data-h>3</span></td></tr></table></div></div>\n<div><p class=\"ba-t\">Tabelle ticket: 16 Zeilen</p><div class=\"ba-feld\"><div><span class=\"ba-ch\" data-w=\"w1001\" data-k=\"t1001\">Kunde 501<small>1001 erledigt</small></span></div><div><span class=\"ba-ch\" data-w=\"w1002\" data-k=\"t1002\">Kunde 502<small>1002 erledigt</small></span></div><div><span class=\"ba-ch\" data-w=\"w1003\" data-k=\"t1003\">Kunde 501<small>1003 erledigt</small></span></div><div><span class=\"ba-ch\" data-w=\"w1004\" data-k=\"t1004\">Kunde 503<small>1004 erledigt</small></span></div><div><span class=\"ba-ch\" data-w=\"w1005\" data-k=\"t1005\">Kunde 504<small>1005 erledigt</small></span></div><div><span class=\"ba-ch\" data-w=\"w1006\" data-k=\"t1006\">Kunde 502<small>1006 erledigt</small></span></div><div><span class=\"ba-ch\" data-w=\"w1007\" data-k=\"t1007\">Kunde 505<small>1007 erledigt</small></span></div><div><span class=\"ba-ch\" data-w=\"w1008\" data-k=\"t1008\">Kunde 501<small>1008 erledigt</small></span></div><div><span class=\"ba-ch\" data-w=\"w1009\" data-k=\"t1009\">Kunde 506<small>1009 erledigt</small></span></div><div><span class=\"ba-ch\" data-w=\"w1010\" data-k=\"t1010\">Kunde 504<small>1010 erledigt</small></span></div><div><span class=\"ba-ch\" data-w=\"w1011\" data-k=\"t1011\">Kunde 503<small>1011 offen</small></span></div><div><span class=\"ba-ch\" data-w=\"w1012\" data-k=\"t1012\">Kunde 505<small>1012 offen</small></span></div><div><span class=\"ba-ch\" data-w=\"w1013\" data-k=\"t1013\">Kunde 502<small>1013 erledigt</small></span></div><div><span class=\"ba-ch\" data-w=\"w1014\" data-k=\"t1014\">Kunde 506<small>1014 offen</small></span></div><div><span class=\"ba-ch\" data-w=\"w1015\" data-k=\"t1015\">Kunde 501<small>1015 offen</small></span></div><div><span class=\"ba-ch\" data-w=\"w1016\" data-k=\"t1016\">Kunde 504<small>1016 erledigt</small></span></div></div></div>\n<div><p class=\"ba-t\">Stapel je Kunde</p><div class=\"ba-stapel\"><div data-k=\"g501\"><b>501</b> <span class=\"k p\" data-k=\"c501\" data-h>Anzahl 3</span><div data-p=\"s501\"></div></div><div data-k=\"g502\"><b>502</b> <span class=\"k p\" data-k=\"c502\" data-h>Anzahl 3</span><div data-p=\"s502\"></div></div><div data-k=\"g503\"><b>503</b> <span class=\"k p\" data-k=\"c503\" data-h>Anzahl 1</span><div data-p=\"s503\"></div></div><div data-k=\"g504\"><b>504</b> <span class=\"k p\" data-k=\"c504\" data-h>Anzahl 3</span><div data-p=\"s504\"></div></div><div data-k=\"g505\"><b>505</b> <span class=\"k p\" data-k=\"c505\" data-h>Anzahl 1</span><div data-p=\"s505\"></div></div><div data-k=\"g506\"><b>506</b> <span class=\"k p\" data-k=\"c506\" data-h>Anzahl 1</span><div data-p=\"s506\"></div></div></div></div>",
     "steps": [
      {
       "x": "Herr Kaya fragt: Welche Kunden haben mindestens 3 erledigte Tickets? Die Datenbank beginnt mit allen 16 Zeilen aus ticket.",
       "z": [
        "q2"
       ]
      },
      {
       "x": "**WHERE** prüft jede Zeile einzeln. Die 4 offenen Tickets fallen weg, bevor überhaupt gezählt wird.",
       "z": [
        "q3"
       ],
       "f": {
        "t1011": "r",
        "t1012": "r",
        "t1014": "r",
        "t1015": "r"
       }
      },
      {
       "x": "**GROUP BY** legt die übrigen 12 Zeilen auf Stapel, einen für jeden Kunden.",
       "z": [
        "q4"
       ],
       "f": {
        "t1011": "aus",
        "t1012": "aus",
        "t1014": "aus",
        "t1015": "aus"
       },
       "ort": {
        "w1001": "s501",
        "w1002": "s502",
        "w1003": "s501",
        "w1004": "s503",
        "w1005": "s504",
        "w1006": "s502",
        "w1007": "s505",
        "w1008": "s501",
        "w1009": "s506",
        "w1010": "s504",
        "w1013": "s502",
        "w1016": "s504"
       }
      },
      {
       "x": "`COUNT(*)` zählt die Zeilen in jedem Stapel.",
       "z": [
        "q1"
       ],
       "f": {
        "t1011": "aus",
        "t1012": "aus",
        "t1014": "aus",
        "t1015": "aus"
       },
       "ort": {
        "w1001": "s501",
        "w1002": "s502",
        "w1003": "s501",
        "w1004": "s503",
        "w1005": "s504",
        "w1006": "s502",
        "w1007": "s505",
        "w1008": "s501",
        "w1009": "s506",
        "w1010": "s504",
        "w1013": "s502",
        "w1016": "s504"
       },
       "an": [
        "c501",
        "c502",
        "c503",
        "c504",
        "c505",
        "c506"
       ]
      },
      {
       "x": "**HAVING** prüft ganze Stapel. Stapel mit weniger als 3 Zeilen fallen komplett weg.",
       "z": [
        "q5"
       ],
       "f": {
        "t1011": "aus",
        "t1012": "aus",
        "t1014": "aus",
        "t1015": "aus",
        "g501": "g",
        "g502": "g",
        "g503": "r",
        "g504": "g",
        "g505": "r",
        "g506": "r"
       },
       "ort": {
        "w1001": "s501",
        "w1002": "s502",
        "w1003": "s501",
        "w1004": "s503",
        "w1005": "s504",
        "w1006": "s502",
        "w1007": "s505",
        "w1008": "s501",
        "w1009": "s506",
        "w1010": "s504",
        "w1013": "s502",
        "w1016": "s504"
       },
       "an": [
        "c501",
        "c502",
        "c503",
        "c504",
        "c505",
        "c506"
       ]
      },
      {
       "x": "Jeder Stapel, der übrig bleibt, wird eine Zeile im Ergebnis.",
       "z": [
        "q1"
       ],
       "f": {
        "t1011": "aus",
        "t1012": "aus",
        "t1014": "aus",
        "t1015": "aus",
        "g501": "g",
        "g502": "g",
        "g503": "r",
        "g504": "g",
        "g505": "r",
        "g506": "r"
       },
       "ort": {
        "w1001": "s501",
        "w1002": "s502",
        "w1003": "s501",
        "w1004": "s503",
        "w1005": "s504",
        "w1006": "s502",
        "w1007": "s505",
        "w1008": "s501",
        "w1009": "s506",
        "w1010": "s504",
        "w1013": "s502",
        "w1016": "s504"
       },
       "an": [
        "c501",
        "c502",
        "c503",
        "c504",
        "c505",
        "c506",
        "ek501",
        "ea501",
        "ek502",
        "ea502",
        "ek504",
        "ea504"
       ],
       "flug": [
        [
         "3",
         "c501",
         "ea501",
         "g"
        ],
        [
         "3",
         "c502",
         "ea502",
         "g"
        ],
        [
         "3",
         "c504",
         "ea504",
         "g"
        ]
       ],
       "halt": [
        "ek501",
        "ek502",
        "ek504"
       ]
      },
      {
       "x": "Merken Sie sich: WHERE filtert **vor** dem Gruppieren einzelne Zeilen, HAVING **danach** ganze Gruppen.",
       "f": {
        "t1011": "aus",
        "t1012": "aus",
        "t1014": "aus",
        "t1015": "aus",
        "g501": "g",
        "g502": "g",
        "g503": "r",
        "g504": "g",
        "g505": "r",
        "g506": "r"
       },
       "ort": {
        "w1001": "s501",
        "w1002": "s502",
        "w1003": "s501",
        "w1004": "s503",
        "w1005": "s504",
        "w1006": "s502",
        "w1007": "s505",
        "w1008": "s501",
        "w1009": "s506",
        "w1010": "s504",
        "w1013": "s502",
        "w1016": "s504"
       },
       "an": [
        "c501",
        "c502",
        "c503",
        "c504",
        "c505",
        "c506",
        "ek501",
        "ea501",
        "ek502",
        "ea502",
        "ek504",
        "ea504"
       ]
      }
     ],
     "quiz": {
      "4": {
       "q": "Gleich prüft <code>HAVING COUNT(*) >= 3</code>. Wie viele Stapel bleiben übrig?",
       "opts": [
        "6 Stapel",
        "3 Stapel",
        "1 Stapel"
       ],
       "ok": 1,
       "why": "Nur die Kunden 501, 502 und 504 haben 3 erledigte Tickets."
      }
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
   "title": "WHERE oder HAVING?",
   "min": 4,
   "afb": "I",
   "vh": [
    1
   ],
   "x": {
    "e": "Filtert die Bedingung Zeilen oder Gruppen? Sortieren Sie.",
    "s": "Ordnen Sie zu: Gehört die Bedingung ins WHERE (Zeilen) oder ins HAVING (Gruppen)?",
    "f": "Ordnen Sie zu: Gehört die Bedingung ins WHERE (Zeilen) oder ins HAVING (Gruppen)?"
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
       "label": "WHERE (einzelne Zeilen)",
       "want": [
        "nur offene Tickets",
        "nur Tickets der Kategorie Kasse",
        "nur Tickets ab dem 15. November"
       ]
      },
      {
       "id": "g1",
       "label": "HAVING (ganze Gruppen)",
       "want": [
        "nur Kunden mit mindestens 3 Tickets",
        "nur Kategorien mit mehr als 100 Minuten",
        "nur Mitarbeiter mit mehr als 4 Tickets"
       ]
      }
     ],
     "cards": [
      {
       "id": "c0_0",
       "x": "nur offene Tickets",
       "why": "Das sieht man an jeder einzelnen Zeile."
      },
      {
       "id": "c0_1",
       "x": "nur Tickets der Kategorie Kasse",
       "why": "Eine Bedingung für jede Zeile."
      },
      {
       "id": "c0_2",
       "x": "nur Tickets ab dem 15. November",
       "why": "Das Datum steht in jeder Zeile."
      },
      {
       "id": "c1_0",
       "x": "nur Kunden mit mindestens 3 Tickets",
       "why": "Die Anzahl gibt es erst nach dem Gruppieren."
      },
      {
       "id": "c1_1",
       "x": "nur Kategorien mit mehr als 100 Minuten",
       "why": "Die Summe je Kategorie entsteht erst in der Gruppe."
      },
      {
       "id": "c1_2",
       "x": "nur Mitarbeiter mit mehr als 4 Tickets",
       "why": "Gezählt wird erst in der Gruppe."
      }
     ],
     "code": false
    }
   ],
   "tips": [
    "Kann man die Bedingung an einer einzelnen Zeile prüfen? Dann WHERE.",
    "Steckt eine Anzahl, Summe oder ein Durchschnitt drin, ist es ___.",
    "Drei Karten nennen eine Spalte einer Zeile, drei Karten eine Zahl über mehrere Zeilen."
   ],
   "solution": [
    {
     "t": "ul",
     "items": [
      "WHERE: offene Tickets; Kategorie Kasse; ab dem 15. November",
      "HAVING: mindestens 3 Tickets; mehr als 100 Minuten; mehr als 4 Tickets"
     ]
    }
   ]
  },
  {
   "id": "A2",
   "nr": "2",
   "tier": "basis",
   "title": "Tickets je Kategorie",
   "min": 5,
   "afb": "I",
   "vh": [
    3
   ],
   "x": {
    "e": "Setzen Sie die Abfrage zusammen: Anzahl der Tickets je Kategorie.",
    "s": "Setzen Sie die Abfrage für die Anzahl der Tickets je Kategorie zusammen. Ein Baustein ist falsch.",
    "f": "Setzen Sie die Abfrage für die Anzahl der Tickets je Kategorie zusammen. Ein Baustein ist falsch."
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
        "SELECT kategorie, COUNT(*) AS anzahl",
        "FROM ticket",
        "GROUP BY kategorie;"
       ],
       "ord": true,
       "ph": "Bausteine hierher ziehen"
      }
     ],
     "cards": [
      {
       "id": "p0",
       "x": "SELECT kategorie, COUNT(*) AS anzahl"
      },
      {
       "id": "p1",
       "x": "FROM ticket"
      },
      {
       "id": "p2",
       "x": "GROUP BY kategorie;"
      },
      {
       "id": "d0",
       "x": "GROUP BY ticketnr;",
       "why": "Jedes Ticket wäre eine eigene Gruppe – dann stünde überall 1."
      }
     ],
     "sql": true
    }
   ],
   "tips": [
    "Die Reihenfolge ist SELECT – FROM – GROUP BY.",
    "Gruppiert wird nach der Spalte, die auch im SELECT steht: GROUP BY ___.",
    "SELECT kategorie, COUNT(*) AS anzahl FROM ticket GROUP BY kategorie;"
   ],
   "solution": [
    {
     "t": "code",
     "code": "SELECT kategorie, COUNT(*) AS anzahl\nFROM ticket\nGROUP BY kategorie;"
    },
    {
     "t": "p",
     "x": "Ergebnis: Kasse 5, Software 6, Drucker 3, Netzwerk 2."
    }
   ]
  },
  {
   "id": "A3",
   "nr": "3",
   "tier": "standard",
   "title": "Minuten je Kategorie",
   "min": 5,
   "afb": "II",
   "vh": [
    3
   ],
   "x": {
    "e": "Wie viele Minuten hat jede Kategorie gekostet? Zeigen Sie die Kategorie und die Summe.",
    "s": "Ermitteln Sie die gesamte Bearbeitungszeit je Kategorie (Kategorie und Summe der Minuten).",
    "f": "Ermitteln Sie die gesamte Bearbeitungszeit je Kategorie (Kategorie und Summe der Minuten)."
   },
   "items": [
    {
     "id": "a",
     "type": "sql",
     "lbl": null,
     "q": "Ihre Abfrage:",
     "solution": "SELECT kategorie, SUM(dauer_min)\nFROM ticket\nGROUP BY kategorie;",
     "fb": [
      [
       "COUNT",
       "Gefragt sind die Minuten: SUM(dauer_min) statt COUNT."
      ]
     ]
    }
   ],
   "tips": [
    "Wie in Aufgabe 2 – nur SUM statt COUNT.",
    [
     {
      "t": "p",
      "x": "Das Gerüst:"
     },
     {
      "t": "code",
      "code": "SELECT kategorie, ___(dauer_min)\nFROM ticket\nGROUP BY ___;"
     }
    ],
    "SELECT kategorie, SUM(dauer_min) FROM ticket GROUP BY kategorie;"
   ],
   "solution": [
    {
     "t": "code",
     "code": "SELECT kategorie, SUM(dauer_min)\nFROM ticket\nGROUP BY kategorie;"
    },
    {
     "t": "p",
     "x": "Ergebnis: Kasse 200, Software 270, Drucker 60, Netzwerk 110."
    }
   ]
  },
  {
   "id": "A4",
   "nr": "4",
   "tier": "standard",
   "title": "Wer hat wie viele Tickets?",
   "min": 6,
   "afb": "II",
   "vh": [
    3,
    4
   ],
   "x": {
    "e": "Zählen Sie die Tickets je Mitarbeiternummer. Die meisten zuerst.",
    "s": "Ermitteln Sie die Anzahl der Tickets je Mitarbeiternummer, absteigend nach Anzahl sortiert. Nennen Sie die Spalte anzahl.",
    "f": "Ermitteln Sie die Anzahl der Tickets je Mitarbeiternummer, absteigend nach Anzahl sortiert. Nennen Sie die Spalte anzahl."
   },
   "items": [
    {
     "id": "a",
     "type": "sql",
     "lbl": "a",
     "q": "Ihre Abfrage:",
     "solution": "SELECT mitarbeiternr, COUNT(*) AS anzahl\nFROM ticket\nGROUP BY mitarbeiternr\nORDER BY anzahl DESC;"
    },
    {
     "id": "b",
     "type": "mc",
     "lbl": "b",
     "q": "In Ihrem Ergebnis steht eine Zeile ohne Mitarbeiternummer. Was bedeutet sie?",
     "opts": [
      "Zwei Tickets haben noch keinen Bearbeiter (NULL) und bilden eine eigene Gruppe.",
      "Ein Fehler in der Abfrage.",
      "Ein Mitarbeiter ohne Namen."
     ],
     "a": [
      0
     ],
     "why": {
      "1": "Die Abfrage ist richtig. Auch NULL bildet beim Gruppieren eine Gruppe.",
      "2": "In der Gruppe stecken Tickets, keine Mitarbeiter."
     }
    }
   ],
   "tips": [
    "GROUP BY mitarbeiternr, dann ORDER BY für die Reihenfolge.",
    "… GROUP BY mitarbeiternr ORDER BY anzahl ___; – absteigend heißt DESC.",
    "SELECT mitarbeiternr, COUNT(*) AS anzahl FROM ticket GROUP BY mitarbeiternr ORDER BY anzahl DESC;"
   ],
   "solution": [
    {
     "t": "code",
     "code": "SELECT mitarbeiternr, COUNT(*) AS anzahl\nFROM ticket\nGROUP BY mitarbeiternr\nORDER BY anzahl DESC;"
    },
    {
     "t": "p",
     "x": "Ergebnis: 11 und 12 je 5, 13 hat 4, ohne Bearbeiter 2. b) Die Tickets 1014 und 1015 sind noch niemandem zugeordnet."
    }
   ]
  },
  {
   "id": "A5",
   "nr": "5",
   "tier": "standard",
   "title": "Nur die offenen Tickets",
   "min": 5,
   "afb": "II",
   "vh": [
    3
   ],
   "x": {
    "e": "Wie viele offene Tickets gibt es je Kategorie?",
    "s": "Ermitteln Sie die Anzahl der offenen Tickets je Kategorie.",
    "f": "Ermitteln Sie die Anzahl der offenen Tickets je Kategorie."
   },
   "items": [
    {
     "id": "a",
     "type": "sql",
     "lbl": null,
     "q": "Ihre Abfrage:",
     "solution": "SELECT kategorie, COUNT(*)\nFROM ticket\nWHERE status = 'offen'\nGROUP BY kategorie;",
     "fb": [
      [
       "HAVING",
       "„Nur offene Tickets“ betrifft einzelne Zeilen – das gehört ins WHERE, vor GROUP BY."
      ]
     ]
    }
   ],
   "tips": [
    "Erst die offenen Zeilen auswählen (WHERE), dann gruppieren.",
    "WHERE steht vor GROUP BY: … FROM ticket WHERE status = '___' GROUP BY ___;",
    "SELECT kategorie, COUNT(*) FROM ticket WHERE status = 'offen' GROUP BY kategorie;"
   ],
   "solution": [
    {
     "t": "code",
     "code": "SELECT kategorie, COUNT(*)\nFROM ticket\nWHERE status = 'offen'\nGROUP BY kategorie;"
    },
    {
     "t": "p",
     "x": "Ergebnis: Kasse 2, Software 1, Netzwerk 1."
    }
   ]
  },
  {
   "id": "A6",
   "nr": "6",
   "tier": "standard",
   "title": "Die Stammkunden",
   "min": 6,
   "afb": "II",
   "vh": [
    3
   ],
   "x": {
    "e": "Welche Kundennummern haben mindestens drei Tickets? Zeigen Sie Nummer und Anzahl.",
    "s": "Ermitteln Sie die Kunden (Kundennummer und Anzahl), die im November mindestens drei Tickets hatten.",
    "f": "Ermitteln Sie die Kunden (Kundennummer und Anzahl), die im November mindestens drei Tickets hatten."
   },
   "items": [
    {
     "id": "a",
     "type": "sql",
     "lbl": "a",
     "q": "Ihre Abfrage:",
     "solution": "SELECT kundennr, COUNT(*)\nFROM ticket\nGROUP BY kundennr\nHAVING COUNT(*) >= 3;",
     "fb": [
      [
       "WHERE\\s+COUNT",
       "Die Bedingung auf die Anzahl je Kunde gehört ins HAVING, nicht ins WHERE."
      ],
      [
       ">\\s*3",
       "„Mindestens drei“ heißt >= 3."
      ]
     ]
    },
    {
     "id": "b",
     "type": "mc",
     "lbl": "b",
     "q": "Warum funktioniert WHERE COUNT(*) >= 3 hier nicht?",
     "opts": [
      "WHERE prüft einzelne Zeilen – die Anzahl gibt es erst nach dem Gruppieren.",
      "WHERE kennt kein >=.",
      "COUNT darf nur im SELECT stehen."
     ],
     "a": [
      0
     ],
     "why": {
      "1": ">= ist im WHERE erlaubt, z. B. WHERE dauer_min >= 30.",
      "2": "COUNT darf auch im HAVING und im ORDER BY stehen."
     }
    }
   ],
   "tips": [
    "Die Bedingung betrifft die Anzahl je Kunde – also eine Gruppe.",
    "… GROUP BY kundennr ___ COUNT(*) >= 3;",
    "SELECT kundennr, COUNT(*) FROM ticket GROUP BY kundennr HAVING COUNT(*) >= 3;"
   ],
   "solution": [
    {
     "t": "code",
     "code": "SELECT kundennr, COUNT(*)\nFROM ticket\nGROUP BY kundennr\nHAVING COUNT(*) >= 3;"
    },
    {
     "t": "p",
     "x": "Ergebnis: 501 (4), 502 (3), 504 (3). b) WHERE filtert Zeilen vor dem Gruppieren; die Anzahl entsteht erst danach – darum HAVING."
    }
   ]
  },
  {
   "id": "A7",
   "nr": "7",
   "tier": "experte",
   "title": "Wo dauert es lange?",
   "min": 7,
   "afb": "III",
   "vh": [
    3,
    4
   ],
   "x": {
    "e": "Welche Kategorien haben bei den erledigten Tickets im Schnitt mehr als 40 Minuten gebraucht? Nur die Namen, alphabetisch.",
    "s": "Ermitteln Sie die Kategorien, deren erledigte Tickets im Durchschnitt länger als 40 Minuten gedauert haben. Zeigen Sie nur die Kategorie, alphabetisch sortiert.",
    "f": "Ermitteln Sie die Kategorien, deren erledigte Tickets im Durchschnitt länger als 40 Minuten gedauert haben. Zeigen Sie nur die Kategorie, alphabetisch sortiert."
   },
   "items": [
    {
     "id": "a",
     "type": "sql",
     "lbl": "a",
     "q": "Ihre Abfrage:",
     "solution": "SELECT kategorie\nFROM ticket\nWHERE status = 'erledigt'\nGROUP BY kategorie\nHAVING AVG(dauer_min) > 40\nORDER BY kategorie;",
     "fb": [
      [
       "WHERE[^;]*AVG",
       "Der Durchschnitt entsteht erst je Gruppe – AVG gehört ins HAVING."
      ]
     ]
    },
    {
     "id": "b",
     "type": "open",
     "lbl": "b",
     "q": "Erklären Sie, in welcher Reihenfolge die Datenbank WHERE, GROUP BY, HAVING und ORDER BY abarbeitet."
    }
   ],
   "tips": [
    "Sie brauchen alle vier: WHERE (erledigt), GROUP BY, HAVING (Durchschnitt), ORDER BY.",
    "… WHERE status = 'erledigt' GROUP BY kategorie HAVING ___(dauer_min) > 40 ORDER BY kategorie;",
    "Die Funktion im HAVING muss nicht im SELECT stehen."
   ],
   "solution": [
    {
     "t": "code",
     "code": "SELECT kategorie\nFROM ticket\nWHERE status = 'erledigt'\nGROUP BY kategorie\nHAVING AVG(dauer_min) > 40\nORDER BY kategorie;"
    },
    {
     "t": "p",
     "x": "Ergebnis: Kasse, Netzwerk, Software. b) Erst wählt WHERE die erledigten Zeilen aus, dann bildet GROUP BY die Gruppen, HAVING behält nur Gruppen mit Durchschnitt über 40, zuletzt sortiert ORDER BY."
    }
   ]
  }
 ],
 "quiz": [
  {
   "type": "mc",
   "q": "Was macht GROUP BY kategorie?",
   "opts": [
    "bildet je Kategorie eine Gruppe",
    "sortiert nach Kategorie",
    "löscht doppelte Kategorien",
    "zählt die Kategorien"
   ],
   "a": [
    0
   ],
   "expl": "Gruppen."
  },
  {
   "type": "mc",
   "q": "Wohin gehört COUNT(*) >= 3?",
   "opts": [
    "ins HAVING",
    "ins WHERE",
    "ins FROM",
    "ins GROUP BY"
   ],
   "a": [
    0
   ],
   "expl": "Bedingung auf Gruppen."
  },
  {
   "type": "mc",
   "q": "Welche Reihenfolge stimmt?",
   "opts": [
    "WHERE – GROUP BY – HAVING – ORDER BY",
    "GROUP BY – WHERE – HAVING",
    "HAVING – WHERE – GROUP BY",
    "ORDER BY – GROUP BY – WHERE"
   ],
   "a": [
    0
   ],
   "expl": "Erst Zeilen, dann Gruppen."
  },
  {
   "type": "mc",
   "q": "SELECT kategorie, COUNT(*) FROM ticket; – was fehlt?",
   "opts": [
    "GROUP BY kategorie",
    "HAVING",
    "ORDER BY",
    "WHERE"
   ],
   "a": [
    0
   ],
   "expl": "Ohne GROUP BY nur eine Zeile."
  },
  {
   "type": "mc",
   "q": "Was bedeutet eine Gruppe mit NULL?",
   "opts": [
    "Zeilen ohne Wert in dieser Spalte",
    "ein Fehler",
    "eine leere Tabelle",
    "die Summe 0"
   ],
   "a": [
    0
   ],
   "expl": "Auch NULL bildet eine Gruppe."
  }
 ],
 "reflexion": {
  "q": "Erklären Sie den Unterschied zwischen WHERE und HAVING an einem Beispiel aus dem Monatsbericht.",
  "a": "WHERE filtert einzelne Zeilen vor dem Gruppieren (z. B. nur offene Tickets), HAVING filtert Gruppen danach (z. B. nur Kunden mit mindestens drei Tickets)."
 },
 "eigen": true,
 "bild": {
  "id": "IMG-12.2-E12-01",
  "alt": "Spielkarten werden nach Farben auf Stapel sortiert.",
  "prompt": "Flache Vektor-Illustration im freundlichen Lehrbuchstil, Pastellfarben (Gelb #FFF1A8, Hellblau #CFE3FF, Mintgrün #D3F2D9, Rosa #FFD6E2) mit Akzenten in Dunkelblau #2B3A8F, klare dunkle Konturen, leicht verspielt, heller Hintergrund (#FBFAF6). Ort: das helle Büro der wheresoft GmbH, eines kleinen Softwarehauses. Personen jugendlich bis jung erwachsen, divers, freundlich. Motiv: Spielkarten werden nach Farben auf Stapel sortiert. Über jedem Stapel schwebt ein kleines Balkendiagramm. Kein Text, keine Buchstaben, keine Ziffern, keine Logos im Bild.",
  "format": "16:9, mindestens 1600 × 900 Pixel"
 }
};
