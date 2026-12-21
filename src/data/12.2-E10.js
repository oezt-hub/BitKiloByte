/* 12.2-E10 (erzeugt mit tools/reihen/r6.js) */
window.CONTENT = window.CONTENT || {};
window.CONTENT["12.2-E10"] = {
 "situation": "Frau Demir will den Schulungsplan sortiert – und sie sucht einen Kurs, dessen Namen sie nicht mehr genau weiß.",
 "ziel": {
  "e": "Am Ende der Lerneinheit können Sie Ergebnisse sortieren und nach Mustern und Bereichen suchen.",
  "s": "Am Ende der Lerneinheit können Sie Abfrageergebnisse mit ORDER BY sortieren, mit LIKE nach Mustern und mit BETWEEN in Bereichen suchen, Doppelte mit DISTINCT ausblenden und leere Felder mit IS NULL finden.",
  "f": "Am Ende der Lerneinheit können Sie Abfrageergebnisse mit ORDER BY sortieren, mit LIKE nach Mustern und mit BETWEEN in Bereichen suchen, Doppelte mit DISTINCT ausblenden und leere Felder mit IS NULL finden."
 },
 "ichkann": [
  "Ich kann Ergebnisse mit ORDER BY auf- und absteigend sortieren.",
  "Ich kann mit LIKE und den Platzhaltern % und _ nach Mustern suchen.",
  "Ich kann mit BETWEEN, DISTINCT und IS NULL gezielt auswählen."
 ],
 "begriffe": [
  "SQL",
  "Selektion",
  "Projektion"
 ],
 "einstieg": [
  {
   "id": "a",
   "type": "mc",
   "lbl": "a",
   "q": "Frau Demir weiß nur noch: Im Kurstitel kommt „für“ vor. Was hilft?",
   "opts": [
    "eine Suche nach einem Muster",
    "eine Sortierung",
    "ein neuer Kurs"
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
    "e": "Der Schulungsplan soll nach dem Datum sortiert sein. Warum ist das für die Mitarbeitenden praktisch?",
    "s": "Begründen Sie, warum ein nach Beginn sortierter Schulungsplan für die Mitarbeitenden hilfreicher ist als die Reihenfolge in der Tabelle.",
    "f": "Begründen Sie, warum ein nach Beginn sortierter Schulungsplan für die Mitarbeitenden hilfreicher ist als die Reihenfolge in der Tabelle."
   }
  }
 ],
 "einstiegLsg": [
  {
   "t": "ul",
   "items": [
    "a) eine Suche nach einem Muster (LIKE)",
    "b) Man sieht sofort, was als Nächstes kommt. Die Reihenfolge in der Tabelle ist zufällig – eine Datenbank garantiert ohne ORDER BY keine Reihenfolge."
   ]
  }
 ],
 "info": [
  {
   "title": "Sortieren: ORDER BY",
   "blocks": [
    {
     "t": "code",
     "code": "SELECT titel, kosten\nFROM kurs\nORDER BY kosten DESC;",
     "title": "Die teuersten Kurse zuerst"
    },
    {
     "t": "ul",
     "items": [
      {
       "e": "ASC = aufsteigend (Standard), DESC = absteigend.",
       "s": "ASC sortiert aufsteigend (Standard), DESC absteigend.",
       "f": "ASC sortiert aufsteigend (Standard), DESC absteigend."
      },
      {
       "e": "ORDER BY steht immer am Ende.",
       "s": "ORDER BY steht immer am Ende der Abfrage, nach WHERE.",
       "f": "ORDER BY steht immer am Ende der Abfrage, nach WHERE."
      },
      {
       "e": "Mehrere Spalten: ORDER BY kategorie, kosten – erst nach Kategorie, dann nach Kosten.",
       "s": "Mit mehreren Spalten (ORDER BY kategorie, kosten) wird zuerst nach der ersten, bei Gleichstand nach der zweiten sortiert.",
       "f": "Mit mehreren Spalten (ORDER BY kategorie, kosten) wird zuerst nach der ersten, bei Gleichstand nach der zweiten sortiert."
      }
     ]
    },
    {
     "t": "anim",
     "kind": "sql",
     "auto": true,
     "title": "Was macht ORDER BY?",
     "sql": "SELECT titel, kosten\nFROM kurs\nORDER BY kosten DESC",
     "vary": {
      "label": "Richtung",
      "find": "kosten DESC",
      "tpl": "kosten {v}",
      "values": [
       "DESC",
       "ASC"
      ]
     }
    }
   ]
  },
  {
   "title": "Nach Mustern suchen: LIKE",
   "blocks": [
    {
     "t": "table",
     "head": [
      "**Platzhalter**",
      "**steht für**",
      "**Beispiel**",
      "**findet**"
     ],
     "rows": [
      [
       "%",
       {
        "e": "beliebig viele Zeichen (auch keins)",
        "s": "beliebig viele Zeichen, auch keines",
        "f": "beliebig viele Zeichen, auch keines"
       },
       "titel LIKE '%für%'",
       "„Tabellenkalkulation für …“, „SQL für Einsteiger“"
      ],
      [
       "_",
       {
        "e": "genau ein Zeichen",
        "s": "genau ein Zeichen",
        "f": "genau ein Zeichen"
       },
       "vorname LIKE '_e%'",
       "Lena, Kevin"
      ]
     ]
    },
    {
     "t": "box",
     "kind": "achtung",
     "x": {
      "e": "Mit = sucht man genau. Für Muster braucht man LIKE.",
      "s": "Mit = wird exakt verglichen – die Platzhalter wirken nur mit LIKE.",
      "f": "Mit = wird exakt verglichen – die Platzhalter wirken nur mit LIKE."
     }
    }
   ]
  },
  {
   "title": "Bereiche: BETWEEN",
   "blocks": [
    {
     "t": "code",
     "code": "SELECT titel, beginn\nFROM kurs\nWHERE beginn BETWEEN '2027-02-01' AND '2027-02-28';",
     "title": "Alle Kurse im Februar"
    },
    {
     "t": "p",
     "x": {
      "e": "BETWEEN a AND b schließt a und b mit ein.",
      "s": "BETWEEN a AND b schließt beide Grenzen ein – es entspricht >= a AND <= b.",
      "f": "BETWEEN a AND b schließt beide Grenzen ein – es entspricht >= a AND <= b."
     }
    }
   ]
  },
  {
   "title": "Doppelte ausblenden und leere Felder finden",
   "blocks": [
    {
     "t": "code",
     "code": "SELECT DISTINCT kategorie\nFROM kurs;",
     "title": "Jede Kategorie nur einmal"
    },
    {
     "t": "code",
     "code": "SELECT titel\nFROM kurs\nWHERE raumnr IS NULL;",
     "title": "Kurse, für die noch kein Raum feststeht"
    },
    {
     "t": "box",
     "kind": "merke",
     "x": {
      "e": "Ein leeres Feld heißt NULL. Man fragt es mit IS NULL ab, nicht mit = NULL.",
      "s": "Ein fehlender Wert heißt **NULL**. Er wird mit IS NULL bzw. IS NOT NULL geprüft – ein Vergleich mit = NULL liefert nie ein Ergebnis.",
      "f": "Ein fehlender Wert heißt **NULL**. Er wird mit IS NULL bzw. IS NOT NULL geprüft – ein Vergleich mit = NULL liefert nie ein Ergebnis."
     }
    }
   ]
  },
  {
   "title": "Das Datenblatt: die Schulungsdatenbank",
   "blocks": [
    {
     "t": "p",
     "x": {
      "e": "Frau Demir aus der Personalentwicklung plant die Schulungen. Herr Okafor hat ihre Datenbank entworfen. So sieht sie aus:",
      "s": "Frau Demir aus der Personalentwicklung organisiert die Schulungen der wheresoft GmbH. Herr Okafor hat dafür die folgende Datenbank entworfen und abgenommen:",
      "f": "Frau Demir aus der Personalentwicklung organisiert die Schulungen der wheresoft GmbH. Herr Okafor hat dafür die folgende Datenbank entworfen und abgenommen:"
     }
    },
    {
     "t": "rel",
     "title": "Relationenmodell der Schulungsdatenbank",
     "tabs": [
      {
       "n": "raum",
       "a": [
        "raumnr",
        "bezeichnung",
        "plaetze"
       ],
       "pk": [
        "raumnr"
       ]
      },
      {
       "n": "teilnehmer",
       "a": [
        "teilnehmernr",
        "vorname",
        "nachname",
        "abteilung"
       ],
       "pk": [
        "teilnehmernr"
       ]
      },
      {
       "n": "kurs",
       "a": [
        "kursnr",
        "titel",
        "kategorie",
        "beginn",
        "tage",
        "kosten",
        "raumnr"
       ],
       "pk": [
        "kursnr"
       ],
       "fk": [
        "raumnr"
       ]
      },
      {
       "n": "buchung",
       "a": [
        "kursnr",
        "teilnehmernr",
        "gebucht_am"
       ],
       "pk": [
        "kursnr",
        "teilnehmernr"
       ],
       "fk": [
        "kursnr",
        "teilnehmernr"
       ]
      }
     ]
    },
    {
     "t": "p",
     "x": {
      "e": "Ein Kurs findet in einem Raum statt. In buchung steht, wer welchen Kurs gebucht hat. Datumsangaben schreibt SQL als Jahr-Monat-Tag: '2027-01-12'.",
      "s": "Ein Kurs findet in genau einem Raum statt (Fremdschlüssel raumnr). Die n:m-Beziehung zwischen Teilnehmer und Kurs ist in der Tabelle buchung aufgelöst. Datumswerte stehen in SQL im Format 'JJJJ-MM-TT', z. B. '2027-01-12'.",
      "f": "Ein Kurs findet in genau einem Raum statt (Fremdschlüssel raumnr). Die n:m-Beziehung zwischen Teilnehmer und Kurs ist in der Tabelle buchung aufgelöst. Datumswerte stehen in SQL im Format 'JJJJ-MM-TT', z. B. '2027-01-12'."
     }
    },
    {
     "t": "table",
     "head": [
      "**kursnr**",
      "**titel**",
      "**kategorie**",
      "**beginn**",
      "**tage**",
      "**kosten**",
      "**raumnr**"
     ],
     "rows": [
      [
       "301",
       "Tabellenkalkulation für Fortgeschrittene",
       "Software",
       "2027-01-12",
       "2",
       "180.00",
       "2.14"
      ],
      [
       "302",
       "Datenschutz im Büro",
       "Recht",
       "2027-01-19",
       "1",
       "90.00",
       "1.05"
      ],
      [
       "303",
       "Kundengespräche führen",
       "Kommunikation",
       "2027-01-26",
       "1",
       "120.00",
       "2.14"
      ],
      [
       "304",
       "Erste Hilfe am Arbeitsplatz",
       "Sicherheit",
       "2027-02-02",
       "2",
       "60.00",
       "3.01"
      ],
      [
       "305",
       "SQL für Einsteiger",
       "Software",
       "2027-02-09",
       "3",
       "240.00",
       "2.14"
      ],
      [
       "306",
       "Präsentieren mit Wirkung",
       "Kommunikation",
       "2027-02-16",
       "1",
       "150.00",
       "3.01"
      ],
      [
       "307",
       "Kassensysteme installieren",
       "Technik",
       "2027-03-02",
       "2",
       "200.00",
       "1.05"
      ],
      [
       "308",
       "Brandschutzhelfer",
       "Sicherheit",
       "2027-03-09",
       "1",
       "75.00",
       "NULL"
      ]
     ]
    },
    {
     "t": "table",
     "head": [
      "**teilnehmernr**",
      "**vorname**",
      "**nachname**",
      "**abteilung**"
     ],
     "rows": [
      [
       "201",
       "Sabine",
       "Krüger",
       "Vertrieb"
      ],
      [
       "202",
       "Murat",
       "Aydın",
       "Support"
      ],
      [
       "203",
       "Lena",
       "Vogt",
       "Vertrieb"
      ],
      [
       "204",
       "Paul",
       "Richter",
       "Support"
      ],
      [
       "205",
       "Jonas",
       "Becker",
       "Buchhaltung"
      ],
      [
       "206",
       "Elif",
       "Yıldız",
       "Entwicklung"
      ],
      [
       "207",
       "Tobias",
       "Wagner",
       "Buchhaltung"
      ],
      [
       "208",
       "Nina",
       "Schulz",
       "Marketing"
      ],
      [
       "209",
       "Kevin",
       "Neumann",
       "Entwicklung"
      ],
      [
       "210",
       "Laura",
       "Fischer",
       "Marketing"
      ]
     ]
    },
    {
     "t": "table",
     "head": [
      "**raumnr**",
      "**bezeichnung**",
      "**plaetze**"
     ],
     "rows": [
      [
       "1.05",
       "Besprechungsraum",
       "8"
      ],
      [
       "2.14",
       "Schulungsraum",
       "12"
      ],
      [
       "3.01",
       "Seminarraum",
       "20"
      ]
     ]
    },
    {
     "t": "table",
     "head": [
      "**kursnr**",
      "**teilnehmernr**",
      "**gebucht_am**"
     ],
     "rows": [
      [
       "301",
       "201",
       "2026-11-20"
      ],
      [
       "301",
       "203",
       "2026-11-22"
      ],
      [
       "301",
       "207",
       "2026-12-01"
      ],
      [
       "302",
       "202",
       "2026-11-25"
      ],
      [
       "302",
       "204",
       "2026-11-25"
      ],
      [
       "302",
       "201",
       "2026-12-02"
      ],
      [
       "302",
       "208",
       "2026-12-03"
      ],
      [
       "303",
       "203",
       "2026-12-01"
      ],
      [
       "303",
       "210",
       "2026-12-04"
      ],
      [
       "305",
       "206",
       "2026-12-05"
      ],
      [
       "305",
       "209",
       "2026-12-05"
      ],
      [
       "305",
       "205",
       "2026-12-08"
      ],
      [
       "306",
       "208",
       "2026-12-09"
      ],
      [
       "306",
       "210",
       "2026-12-09"
      ],
      [
       "307",
       "202",
       "2026-12-10"
      ],
      [
       "307",
       "204",
       "2026-12-10"
      ]
     ]
    },
    {
     "t": "p",
     "x": {
      "e": "Probieren Sie alles im **SQL-Labor** aus (🗄️ oben). Dort ist genau diese Datenbank geladen.",
      "s": "Alle Anweisungen können Sie im **SQL-Labor** (🗄️ oben) an genau dieser Datenbank ausprobieren. „Zurücksetzen“ stellt den Startzustand wieder her.",
      "f": "Alle Anweisungen können Sie im **SQL-Labor** (🗄️ oben) an genau dieser Datenbank ausprobieren. „Zurücksetzen“ stellt den Startzustand wieder her."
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
   "title": "Was bedeutet das?",
   "min": 4,
   "afb": "I",
   "vh": [
    1
   ],
   "x": {
    "e": "Ziehen Sie zu jedem Zeichen die Bedeutung.",
    "s": "Ordnen Sie jedem Ausdruck seine Bedeutung zu.",
    "f": "Ordnen Sie jedem Ausdruck seine Bedeutung zu."
   },
   "items": [
    {
     "id": "a",
     "type": "dd",
     "lbl": "a",
     "q": "Ziehen Sie die Bedeutung neben den Ausdruck.",
     "lay": "pairs",
     "zones": [
      {
       "id": "z0",
       "label": "%",
       "want": [
        "beliebig viele Zeichen"
       ],
       "one": true
      },
      {
       "id": "z1",
       "label": "_",
       "want": [
        "genau ein Zeichen"
       ],
       "one": true
      },
      {
       "id": "z2",
       "label": "DESC",
       "want": [
        "absteigend sortieren"
       ],
       "one": true
      },
      {
       "id": "z3",
       "label": "BETWEEN 1 AND 3",
       "want": [
        "1, 2 oder 3 – beide Grenzen gehören dazu"
       ],
       "one": true
      }
     ],
     "cards": [
      {
       "id": "c0",
       "x": "beliebig viele Zeichen",
       "code": false,
       "why": "% steht für beliebig viele Zeichen, auch für keins."
      },
      {
       "id": "c1",
       "x": "genau ein Zeichen",
       "code": false,
       "why": "_ steht für genau ein Zeichen."
      },
      {
       "id": "c2",
       "x": "absteigend sortieren",
       "code": false,
       "why": "DESC sortiert vom größten zum kleinsten Wert."
      },
      {
       "id": "c3",
       "x": "1, 2 oder 3 – beide Grenzen gehören dazu",
       "code": false,
       "why": "BETWEEN schließt beide Grenzen ein."
      },
      {
       "id": "d0",
       "x": "genau zwei Zeichen",
       "code": false,
       "why": "Für genau zwei Zeichen bräuchte man zwei Unterstriche: __."
      }
     ]
    }
   ],
   "tips": [
    "Zwei Ausdrücke sind Platzhalter für LIKE, einer sortiert, einer gibt einen Bereich an.",
    "% ist großzügig (beliebig viele), _ ist streng (genau ___).",
    "DESC = absteigend. Eine Karte bleibt übrig."
   ],
   "solution": [
    {
     "t": "ul",
     "items": [
      "% → beliebig viele Zeichen",
      "_ → genau ein Zeichen",
      "DESC → absteigend",
      "BETWEEN 1 AND 3 → 1, 2, 3",
      "übrig: genau zwei Zeichen"
     ]
    }
   ]
  },
  {
   "id": "A2",
   "nr": "2",
   "tier": "basis",
   "title": "Die teuersten Kurse zuerst",
   "min": 5,
   "afb": "I",
   "vh": [
    3
   ],
   "x": {
    "e": "Setzen Sie die Abfrage zusammen: Titel und Kosten, die teuersten zuerst.",
    "s": "Setzen Sie die Abfrage zusammen, die Titel und Kosten aller Kurse absteigend nach Kosten zeigt. Ein Baustein ist falsch.",
    "f": "Setzen Sie die Abfrage zusammen, die Titel und Kosten aller Kurse absteigend nach Kosten zeigt. Ein Baustein ist falsch."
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
        "SELECT titel, kosten",
        "FROM kurs",
        "ORDER BY kosten DESC;"
       ],
       "ord": true,
       "ph": "Bausteine hierher ziehen"
      }
     ],
     "cards": [
      {
       "id": "p0",
       "x": "SELECT titel, kosten"
      },
      {
       "id": "p1",
       "x": "FROM kurs"
      },
      {
       "id": "p2",
       "x": "ORDER BY kosten DESC;"
      },
      {
       "id": "d0",
       "x": "ORDER kosten DESC;",
       "why": "Es heißt immer ORDER BY."
      }
     ],
     "sql": true
    }
   ],
   "tips": [
    "ORDER BY steht immer am Ende.",
    "Absteigend heißt ___.",
    "Der falsche Baustein: Nach ORDER fehlt das Wort BY."
   ],
   "solution": [
    {
     "t": "code",
     "code": "SELECT titel, kosten\nFROM kurs\nORDER BY kosten DESC;"
    }
   ]
  },
  {
   "id": "A3",
   "nr": "3",
   "tier": "standard",
   "title": "Der Schulungsplan",
   "min": 5,
   "afb": "II",
   "vh": [
    3
   ],
   "x": {
    "e": "Zeigen Sie Titel und Beginn aller Kurse, sortiert nach dem Beginn.",
    "s": "Erstellen Sie den Schulungsplan: Titel und Beginn aller Kurse, der früheste Kurs zuerst.",
    "f": "Erstellen Sie den Schulungsplan: Titel und Beginn aller Kurse, der früheste Kurs zuerst."
   },
   "items": [
    {
     "id": "a",
     "type": "sql",
     "lbl": null,
     "q": "Ihre Abfrage:",
     "solution": "SELECT titel, beginn\nFROM kurs\nORDER BY beginn;"
    }
   ],
   "tips": [
    "Kein WHERE nötig – alle Kurse. Nur sortieren.",
    "SELECT titel, beginn FROM kurs ORDER BY ___;",
    "Aufsteigend ist Standard – ASC dürfen Sie schreiben, müssen aber nicht."
   ],
   "solution": [
    {
     "t": "code",
     "code": "SELECT titel, beginn\nFROM kurs\nORDER BY beginn;"
    }
   ]
  },
  {
   "id": "A4",
   "nr": "4",
   "tier": "standard",
   "title": "Mit Mustern suchen",
   "min": 7,
   "afb": "II",
   "vh": [
    3
   ],
   "x": {
    "e": "Suchen Sie mit LIKE.",
    "s": "Formulieren Sie die Suchen mit LIKE und passenden Platzhaltern.",
    "f": "Formulieren Sie die Suchen mit LIKE und passenden Platzhaltern."
   },
   "items": [
    {
     "id": "a",
     "type": "sql",
     "lbl": "a",
     "q": "Titel aller Kurse, in deren Titel „für“ vorkommt:",
     "solution": "SELECT titel\nFROM kurs\nWHERE titel LIKE '%für%';"
    },
    {
     "id": "b",
     "type": "sql",
     "lbl": "b",
     "q": "Vor- und Nachname aller Teilnehmer, deren Vorname als zweiten Buchstaben ein e hat:",
     "solution": "SELECT vorname, nachname\nFROM teilnehmer\nWHERE vorname LIKE '_e%';"
    }
   ],
   "tips": [
    "„kommt vor“ heißt: davor und danach dürfen beliebig viele Zeichen stehen.",
    "a) LIKE '%___%' b) LIKE '___e%' – für den ersten Buchstaben genau ein Platzhalter.",
    "a) LIKE '%für%'. b) Der erste Buchstabe ist beliebig: _ ; dann e; danach beliebig viele: %."
   ],
   "solution": [
    {
     "t": "code",
     "code": "SELECT titel\nFROM kurs\nWHERE titel LIKE '%für%';\n\nSELECT vorname, nachname\nFROM teilnehmer\nWHERE vorname LIKE '_e%';"
    },
    {
     "t": "p",
     "x": "a) 2 Kurse. b) Lena Vogt und Kevin Neumann."
    }
   ]
  },
  {
   "id": "A5",
   "nr": "5",
   "tier": "standard",
   "title": "Die Kurse im Februar",
   "min": 5,
   "afb": "II",
   "vh": [
    3
   ],
   "x": {
    "e": "Zeigen Sie Titel und Beginn aller Kurse im Februar 2027, sortiert nach Beginn.",
    "s": "Zeigen Sie Titel und Beginn aller Kurse, die im Februar 2027 beginnen – sortiert nach Beginn.",
    "f": "Zeigen Sie Titel und Beginn aller Kurse, die im Februar 2027 beginnen – sortiert nach Beginn."
   },
   "items": [
    {
     "id": "a",
     "type": "sql",
     "lbl": null,
     "q": "Ihre Abfrage:",
     "solution": "SELECT titel, beginn\nFROM kurs\nWHERE beginn BETWEEN '2027-02-01' AND '2027-02-28'\nORDER BY beginn;"
    }
   ],
   "tips": [
    "Ein Zeitraum mit Anfang und Ende – dafür gibt es BETWEEN.",
    "WHERE beginn BETWEEN '2027-02-01' AND '___' – und am Ende ORDER BY.",
    "Februar 2027 hat 28 Tage. ORDER BY beginn kommt nach dem WHERE."
   ],
   "solution": [
    {
     "t": "code",
     "code": "SELECT titel, beginn\nFROM kurs\nWHERE beginn BETWEEN '2027-02-01' AND '2027-02-28'\nORDER BY beginn;"
    },
    {
     "t": "p",
     "x": "Ergebnis: 3 Kurse (304, 305, 306)."
    }
   ]
  },
  {
   "id": "A6",
   "nr": "6",
   "tier": "standard",
   "title": "Kategorien und fehlende Räume",
   "min": 6,
   "afb": "II",
   "vh": [
    3,
    4
   ],
   "x": {
    "e": "Zwei kurze Abfragen und eine Frage.",
    "s": "Beantworten Sie Frau Demirs Fragen mit DISTINCT und IS NULL.",
    "f": "Beantworten Sie Frau Demirs Fragen mit DISTINCT und IS NULL."
   },
   "items": [
    {
     "id": "a",
     "type": "sql",
     "lbl": "a",
     "q": "Welche Kategorien gibt es? Jede nur einmal, alphabetisch sortiert:",
     "solution": "SELECT DISTINCT kategorie\nFROM kurs\nORDER BY kategorie;"
    },
    {
     "id": "b",
     "type": "sql",
     "lbl": "b",
     "q": "Für welche Kurse steht noch kein Raum fest? Zeigen Sie den Titel:",
     "solution": "SELECT titel\nFROM kurs\nWHERE raumnr IS NULL;"
    },
    {
     "id": "c",
     "type": "mc",
     "lbl": "c",
     "q": "Ein Kollege schreibt WHERE raumnr = NULL. Was passiert?",
     "opts": [
      "Die Abfrage liefert keine Zeile.",
      "Sie liefert den Brandschutzhelfer.",
      "Sie liefert alle Kurse."
     ],
     "a": [
      0
     ],
     "why": {
      "1": "Mit = NULL wird nie etwas gefunden. Leere Felder fragt man mit IS NULL ab.",
      "2": "Ein Vergleich mit NULL ist nie wahr – auch nicht für alle Zeilen."
     }
    }
   ],
   "tips": [
    "a) Doppelte ausblenden mit DISTINCT. b) Leere Felder mit IS NULL.",
    "a) SELECT DISTINCT ___ FROM kurs ORDER BY ___; b) WHERE raumnr ___;",
    "b) WHERE raumnr IS NULL – nicht = NULL."
   ],
   "solution": [
    {
     "t": "code",
     "code": "SELECT DISTINCT kategorie\nFROM kurs\nORDER BY kategorie;\n\nSELECT titel\nFROM kurs\nWHERE raumnr IS NULL;"
    },
    {
     "t": "p",
     "x": "a) 5 Kategorien. b) Brandschutzhelfer. c) keine Zeile – ein Vergleich mit = NULL ist nie wahr."
    }
   ]
  },
  {
   "id": "A7",
   "nr": "7",
   "tier": "experte",
   "title": "Klammern bei AND und OR",
   "min": 8,
   "afb": "III",
   "vh": [
    3,
    4
   ],
   "x": {
    "e": "Zeigen Sie Titel, Kategorie und Kosten aller Software- und Kommunikationskurse über 100 Euro, die teuersten zuerst.",
    "s": "Zeigen Sie Titel, Kategorie und Kosten aller Kurse der Kategorien Software oder Kommunikation, die mehr als 100 Euro kosten – absteigend nach Kosten.",
    "f": "Zeigen Sie Titel, Kategorie und Kosten aller Kurse der Kategorien Software oder Kommunikation, die mehr als 100 Euro kosten – absteigend nach Kosten."
   },
   "items": [
    {
     "id": "a",
     "type": "sql",
     "lbl": "a",
     "q": "Ihre Abfrage:",
     "solution": "SELECT titel, kategorie, kosten\nFROM kurs\nWHERE (kategorie = 'Software' OR kategorie = 'Kommunikation') AND kosten > 100\nORDER BY kosten DESC;"
    },
    {
     "id": "b",
     "type": "open",
     "lbl": "b",
     "q": "Warum braucht diese Abfrage Klammern? Was würde ohne Klammern passieren?"
    }
   ],
   "tips": [
    "Die Bedingung hat zwei Teile: die Kategorie (eine von zwei) und die Kosten.",
    [
     {
      "t": "p",
      "x": "Das Gerüst:"
     },
     {
      "t": "code",
      "code": "SELECT titel, kategorie, kosten\nFROM kurs\nWHERE (___ OR ___) AND kosten > 100\nORDER BY ___;"
     }
    ],
    "Fast fertig: WHERE (kategorie = 'Software' OR kategorie = 'Kommunikation') AND kosten > 100 – und absteigend sortieren."
   ],
   "solution": [
    {
     "t": "code",
     "code": "SELECT titel, kategorie, kosten\nFROM kurs\nWHERE (kategorie = 'Software' OR kategorie = 'Kommunikation') AND kosten > 100\nORDER BY kosten DESC;"
    },
    {
     "t": "p",
     "x": "Ergebnis: 4 Kurse (305, 301, 306, 303). b) AND bindet stärker als OR. Ohne Klammern hieße die Bedingung: Software ODER (Kommunikation UND über 100 Euro) – dann käme jeder Software-Kurs ins Ergebnis, egal wie teuer."
    }
   ]
  }
 ],
 "quiz": [
  {
   "type": "mc",
   "q": "Wie sortiert man absteigend?",
   "opts": [
    "ORDER BY … DESC",
    "ORDER BY … ASC",
    "SORT DOWN",
    "ORDER … BACK"
   ],
   "a": [
    0
   ],
   "expl": "DESC."
  },
  {
   "type": "mc",
   "q": "Was findet titel LIKE 'S%'?",
   "opts": [
    "Titel, die mit S beginnen",
    "Titel, die mit S enden",
    "Titel mit genau einem S",
    "nur den Titel S"
   ],
   "a": [
    0
   ],
   "expl": "% = beliebig viele Zeichen."
  },
  {
   "type": "mc",
   "q": "Gehören bei BETWEEN 1 AND 3 die Grenzen dazu?",
   "opts": [
    "ja, beide",
    "nein",
    "nur 1",
    "nur 3"
   ],
   "a": [
    0
   ],
   "expl": "Beide eingeschlossen."
  },
  {
   "type": "mc",
   "q": "Wie findet man leere Felder?",
   "opts": [
    "IS NULL",
    "= NULL",
    "= ''",
    "EMPTY"
   ],
   "a": [
    0
   ],
   "expl": "IS NULL."
  },
  {
   "type": "mc",
   "q": "Was macht DISTINCT?",
   "opts": [
    "blendet doppelte Zeilen aus",
    "sortiert",
    "löscht Zeilen",
    "zählt Zeilen"
   ],
   "a": [
    0
   ],
   "expl": "Jede Zeile nur einmal."
  }
 ],
 "reflexion": {
  "q": "Welcher der neuen Befehle wird Frau Demir im Alltag am meisten helfen? Begründen Sie.",
  "a": "Individuell, z. B. ORDER BY für den Schulungsplan oder LIKE, wenn sie einen Kurstitel nicht genau kennt."
 },
 "fehlerAnim": {
  "t": "anim",
  "kind": "vgl",
  "lang": "sql",
  "title": "Falsch und richtig im Ergebnis",
  "wrong": "SELECT titel\nFROM kurs\nWHERE raumnr = NULL",
  "right": "SELECT titel\nFROM kurs\nWHERE raumnr IS NULL"
 },
 "eigen": true,
 "bild": {
  "id": "IMG-12.2-E10-01",
  "alt": "Eine Sortiermaschine ordnet Kärtchen der Größe nach.",
  "prompt": "Flache Vektor-Illustration im freundlichen Lehrbuchstil, Pastellfarben (Gelb #FFF1A8, Hellblau #CFE3FF, Mintgrün #D3F2D9, Rosa #FFD6E2) mit Akzenten in Dunkelblau #2B3A8F, klare dunkle Konturen, leicht verspielt, heller Hintergrund (#FBFAF6). Ort: das helle Büro der wheresoft GmbH, eines kleinen Softwarehauses. Personen jugendlich bis jung erwachsen, divers, freundlich. Motiv: Eine Sortiermaschine ordnet Kärtchen der Größe nach. Daneben sucht eine Lupe Kärtchen mit einer bestimmten Form heraus. Kein Text, keine Buchstaben, keine Ziffern, keine Logos im Bild.",
  "format": "16:9, mindestens 1600 × 900 Pixel"
 }
};
