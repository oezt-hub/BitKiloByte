/* 12.2-E09 (erzeugt mit tools/reihen/r6.js) */
window.CONTENT = window.CONTENT || {};
window.CONTENT["12.2-E09"] = {
 "situation": "Frau Demir hat Fragen an ihre Daten.",
 "ziel": {
  "e": "Am Ende der Lerneinheit können Sie mit SELECT Fragen an die Datenbank stellen. Sie wählen Spalten und Zeilen aus.",
  "s": "Am Ende der Lerneinheit können Sie Fragen der Fachabteilung mit SELECT beantworten: Spalten auswählen (Projektion), Zeilen mit WHERE filtern (Selektion) und Bedingungen mit AND und OR verknüpfen.",
  "f": "Am Ende der Lerneinheit können Sie Fragen der Fachabteilung mit SELECT beantworten: Spalten auswählen (Projektion), Zeilen mit WHERE filtern (Selektion) und Bedingungen mit AND und OR verknüpfen."
 },
 "ichkann": [
  "Ich kann mit SELECT … FROM bestimmte Spalten anzeigen ([[Projektion]]).",
  "Ich kann mit WHERE bestimmte Zeilen auswählen ([[Selektion]]).",
  "Ich kann Bedingungen mit AND und OR verknüpfen."
 ],
 "begriffe": [
  "SQL",
  "Projektion",
  "Selektion",
  "Datensatz"
 ],
 "einstieg": [
  {
   "id": "a",
   "type": "mc",
   "lbl": "a",
   "q": "Frau Demir fragt: „Wer aus dem Vertrieb macht eine Schulung?“ Welche Tabelle brauchen Sie zuerst?",
   "opts": [
    "teilnehmer",
    "raum",
    "kurs"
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
    "e": "Wie würden Sie die Frage ohne Datenbank beantworten? Beschreiben Sie Ihr Vorgehen.",
    "s": "Beschreiben Sie, wie Sie die Frage mit der ausgedruckten Tabelle beantworten würden. Welche Spalten und welche Zeilen brauchen Sie?",
    "f": "Beschreiben Sie, wie Sie die Frage mit der ausgedruckten Tabelle beantworten würden. Welche Spalten und welche Zeilen brauchen Sie?"
   }
  }
 ],
 "einstiegLsg": [
  {
   "t": "ul",
   "items": [
    "a) teilnehmer – dort steht die Abteilung.",
    "b) In der Liste nur die Zeilen mit Abteilung „Vertrieb“ markieren und davon nur Vor- und Nachname abschreiben. Genau das macht SELECT: Zeilen filtern und Spalten auswählen."
   ]
  }
 ],
 "info": [
  {
   "title": "Die Grundform: SELECT … FROM",
   "blocks": [
    {
     "t": "code",
     "code": "SELECT titel, beginn\nFROM kurs;",
     "title": "Titel und Beginn aller Kurse"
    },
    {
     "t": "ul",
     "items": [
      {
       "e": "Nach SELECT stehen die Spalten, die Sie sehen wollen.",
       "s": "Nach SELECT folgen die gewünschten Spalten, durch Kommas getrennt.",
       "f": "Nach SELECT folgen die gewünschten Spalten, durch Kommas getrennt."
      },
      {
       "e": "Nach FROM steht die Tabelle.",
       "s": "Nach FROM folgt die Tabelle.",
       "f": "Nach FROM folgt die Tabelle."
      },
      {
       "e": "SELECT * zeigt alle Spalten.",
       "s": "Mit * werden alle Spalten angezeigt.",
       "f": "Mit * werden alle Spalten angezeigt."
      }
     ]
    },
    {
     "t": "box",
     "kind": "merke",
     "x": {
      "e": "Spalten auswählen heißt **Projektion**.",
      "s": "Die Auswahl von Spalten heißt **Projektion**.",
      "f": "Die Auswahl von Spalten heißt **Projektion**."
     }
    }
   ]
  },
  {
   "title": "Zeilen auswählen: WHERE",
   "blocks": [
    {
     "t": "code",
     "code": "SELECT vorname, nachname\nFROM teilnehmer\nWHERE abteilung = 'Vertrieb';",
     "title": "Teilnehmer aus dem Vertrieb"
    },
    {
     "t": "table",
     "head": [
      "**Vergleich**",
      "**Bedeutung**",
      "**Beispiel**"
     ],
     "rows": [
      [
       "=",
       "gleich",
       "kategorie = 'Software'"
      ],
      [
       "<>",
       "ungleich",
       "abteilung <> 'Support'"
      ],
      [
       "< , >",
       "kleiner, größer",
       "kosten < 100"
      ],
      [
       "<= , >=",
       "kleiner gleich, größer gleich",
       "tage >= 2"
      ]
     ]
    },
    {
     "t": "box",
     "kind": "merke",
     "x": {
      "e": "Zeilen auswählen heißt **Selektion**.",
      "s": "Die Auswahl von Zeilen mit einer Bedingung heißt **Selektion**.",
      "f": "Die Auswahl von Zeilen mit einer Bedingung heißt **Selektion**."
     }
    },
    {
     "t": "box",
     "kind": "achtung",
     "x": {
      "e": "Text und Datum in einfache Anführungszeichen: 'Vertrieb', '2027-01-12'. Zahlen ohne.",
      "s": "Texte und Datumswerte stehen in einfachen Anführungszeichen, Zahlen nicht.",
      "f": "Texte und Datumswerte stehen in einfachen Anführungszeichen, Zahlen nicht."
     }
    },
    {
     "t": "anim",
     "kind": "sql",
     "auto": true,
     "title": "Was macht WHERE?",
     "sql": "SELECT titel, kosten\nFROM kurs\nWHERE kosten > 150",
     "vary": {
      "label": "Grenze",
      "find": "kosten > 150",
      "tpl": "kosten > {v}",
      "values": [
       "150",
       "100",
       "300"
      ]
     }
    }
   ]
  },
  {
   "title": "Bedingungen verknüpfen: AND und OR",
   "blocks": [
    {
     "t": "code",
     "code": "SELECT titel, kosten\nFROM kurs\nWHERE kategorie = 'Software' AND kosten < 200;",
     "title": "AND: beide Bedingungen gelten"
    },
    {
     "t": "code",
     "code": "SELECT titel\nFROM kurs\nWHERE kategorie = 'Recht' OR kategorie = 'Sicherheit';",
     "title": "OR: mindestens eine Bedingung gilt"
    },
    {
     "t": "box",
     "kind": "tipp",
     "x": {
      "e": "AND macht das Ergebnis kleiner, OR macht es größer.",
      "s": "AND schränkt das Ergebnis ein, OR erweitert es.",
      "f": "AND schränkt das Ergebnis ein, OR erweitert es."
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
   "title": "Projektion oder Selektion?",
   "min": 4,
   "afb": "I",
   "vh": [
    1
   ],
   "x": {
    "e": "Wählt die Frage Spalten oder Zeilen aus? Sortieren Sie.",
    "s": "Ordnen Sie zu: Geht es um eine Auswahl von Spalten (Projektion) oder von Zeilen (Selektion)?",
    "f": "Ordnen Sie zu: Geht es um eine Auswahl von Spalten (Projektion) oder von Zeilen (Selektion)?"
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
       "label": "Projektion (Spalten)",
       "want": [
        "nur Titel und Beginn der Kurse zeigen",
        "von allen Teilnehmern nur Vor- und Nachname",
        "nur die Kosten der Kurse"
       ]
      },
      {
       "id": "g1",
       "label": "Selektion (Zeilen)",
       "want": [
        "nur Kurse der Kategorie Software",
        "nur Teilnehmer aus dem Vertrieb",
        "nur Kurse, die mehr als 100 Euro kosten"
       ]
      }
     ],
     "cards": [
      {
       "id": "c0_0",
       "x": "nur Titel und Beginn der Kurse zeigen",
       "why": "Hier werden Spalten ausgewählt."
      },
      {
       "id": "c0_1",
       "x": "von allen Teilnehmern nur Vor- und Nachname",
       "why": "Alle Zeilen, aber nur zwei Spalten."
      },
      {
       "id": "c0_2",
       "x": "nur die Kosten der Kurse",
       "why": "Eine Spalte – alle Zeilen."
      },
      {
       "id": "c1_0",
       "x": "nur Kurse der Kategorie Software",
       "why": "Hier werden Zeilen ausgewählt."
      },
      {
       "id": "c1_1",
       "x": "nur Teilnehmer aus dem Vertrieb",
       "why": "Nur bestimmte Zeilen."
      },
      {
       "id": "c1_2",
       "x": "nur Kurse, die mehr als 100 Euro kosten",
       "why": "Eine Bedingung filtert Zeilen."
      }
     ],
     "code": false
    }
   ],
   "tips": [
    "Spalten = welche Angaben? Zeilen = welche Datensätze?",
    "Steht eine Bedingung wie „nur …, die …“ oder „aus …“ drin, ist es eine ___.",
    "Drei Karten nennen nur Spalten, drei Karten eine Bedingung."
   ],
   "solution": [
    {
     "t": "ul",
     "items": [
      "Projektion: Titel und Beginn; Vor- und Nachname; Kosten",
      "Selektion: Kategorie Software; aus dem Vertrieb; mehr als 100 Euro"
     ]
    }
   ]
  },
  {
   "id": "A2",
   "nr": "2",
   "tier": "basis",
   "title": "Die Software-Kurse",
   "min": 5,
   "afb": "I",
   "vh": [
    3
   ],
   "x": {
    "e": "Setzen Sie die Abfrage zusammen: Titel und Beginn aller Software-Kurse.",
    "s": "Setzen Sie die Abfrage für Titel und Beginn aller Kurse der Kategorie Software zusammen. Ein Baustein ist falsch.",
    "f": "Setzen Sie die Abfrage für Titel und Beginn aller Kurse der Kategorie Software zusammen. Ein Baustein ist falsch."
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
        "SELECT titel, beginn",
        "FROM kurs",
        "WHERE kategorie = 'Software';"
       ],
       "ord": true,
       "ph": "Bausteine hierher ziehen"
      }
     ],
     "cards": [
      {
       "id": "p0",
       "x": "SELECT titel, beginn"
      },
      {
       "id": "p1",
       "x": "FROM kurs"
      },
      {
       "id": "p2",
       "x": "WHERE kategorie = 'Software';"
      },
      {
       "id": "d0",
       "x": "WHERE kategorie = Software;",
       "why": "Software ist Text und braucht einfache Anführungszeichen."
      }
     ],
     "sql": true
    }
   ],
   "tips": [
    "Die Reihenfolge ist immer SELECT – FROM – WHERE.",
    "Nach WHERE steht die Bedingung. Text steht in ___ Anführungszeichen.",
    "Der falsche Baustein hat kein Anführungszeichen um Software."
   ],
   "solution": [
    {
     "t": "code",
     "code": "SELECT titel, beginn\nFROM kurs\nWHERE kategorie = 'Software';"
    }
   ]
  },
  {
   "id": "A3",
   "nr": "3",
   "tier": "standard",
   "title": "Wer kommt aus dem Vertrieb?",
   "min": 5,
   "afb": "II",
   "vh": [
    3
   ],
   "x": {
    "e": "Zeigen Sie Vor- und Nachname aller Teilnehmer aus dem Vertrieb.",
    "s": "Frau Demir fragt: „Wer aus dem Vertrieb ist als Teilnehmer erfasst?“ Zeigen Sie Vor- und Nachnamen.",
    "f": "Frau Demir fragt: „Wer aus dem Vertrieb ist als Teilnehmer erfasst?“ Zeigen Sie Vor- und Nachnamen."
   },
   "items": [
    {
     "id": "a",
     "type": "sql",
     "lbl": null,
     "q": "Ihre Abfrage:",
     "solution": "SELECT vorname, nachname\nFROM teilnehmer\nWHERE abteilung = 'Vertrieb';"
    }
   ],
   "tips": [
    "Welche Spalten (SELECT), welche Tabelle (FROM), welche Bedingung (WHERE)?",
    [
     {
      "t": "p",
      "x": "Das Gerüst:"
     },
     {
      "t": "code",
      "code": "SELECT ___, ___\nFROM ___\nWHERE abteilung = '___';"
     }
    ],
    "Fast fertig: SELECT vorname, nachname FROM teilnehmer WHERE abteilung = …"
   ],
   "solution": [
    {
     "t": "code",
     "code": "SELECT vorname, nachname\nFROM teilnehmer\nWHERE abteilung = 'Vertrieb';"
    },
    {
     "t": "p",
     "x": "Ergebnis: Sabine Krüger und Lena Vogt."
    }
   ]
  },
  {
   "id": "A4",
   "nr": "4",
   "tier": "standard",
   "title": "Lange Kurse",
   "min": 5,
   "afb": "II",
   "vh": [
    3
   ],
   "x": {
    "e": "Zeigen Sie Titel und Dauer aller Kurse, die mindestens zwei Tage dauern.",
    "s": "Zeigen Sie Titel und Anzahl der Tage aller Kurse, die mindestens zwei Tage dauern.",
    "f": "Zeigen Sie Titel und Anzahl der Tage aller Kurse, die mindestens zwei Tage dauern."
   },
   "items": [
    {
     "id": "a",
     "type": "sql",
     "lbl": null,
     "q": "Ihre Abfrage:",
     "solution": "SELECT titel, tage\nFROM kurs\nWHERE tage >= 2;"
    }
   ],
   "tips": [
    "„Mindestens zwei“ heißt: zwei oder mehr.",
    "Der Vergleich „größer oder gleich“ heißt ___.",
    "WHERE tage >= 2 – davor SELECT titel, tage FROM kurs."
   ],
   "solution": [
    {
     "t": "code",
     "code": "SELECT titel, tage\nFROM kurs\nWHERE tage >= 2;"
    },
    {
     "t": "p",
     "x": "Ergebnis: 4 Kurse (301, 304, 305, 307)."
    }
   ]
  },
  {
   "id": "A5",
   "nr": "5",
   "tier": "standard",
   "title": "Bedingungen verknüpfen",
   "min": 7,
   "afb": "II",
   "vh": [
    3
   ],
   "x": {
    "e": "Zwei Fragen von Frau Demir. Verknüpfen Sie die Bedingungen mit AND oder OR.",
    "s": "Beantworten Sie Frau Demirs Fragen. Verknüpfen Sie die Bedingungen passend mit AND oder OR.",
    "f": "Beantworten Sie Frau Demirs Fragen. Verknüpfen Sie die Bedingungen passend mit AND oder OR."
   },
   "items": [
    {
     "id": "a",
     "type": "sql",
     "lbl": "a",
     "q": "Titel und Kosten der Kommunikationskurse, die weniger als 140 Euro kosten:",
     "solution": "SELECT titel, kosten\nFROM kurs\nWHERE kategorie = 'Kommunikation' AND kosten < 140;"
    },
    {
     "id": "b",
     "type": "sql",
     "lbl": "b",
     "q": "Titel aller Kurse der Kategorien Recht oder Sicherheit:",
     "solution": "SELECT titel\nFROM kurs\nWHERE kategorie = 'Recht' OR kategorie = 'Sicherheit';"
    }
   ],
   "tips": [
    "a) Beide Bedingungen müssen gelten. b) Eine von beiden reicht.",
    "a) … WHERE kategorie = 'Kommunikation' ___ kosten < 140; b) … WHERE kategorie = 'Recht' ___ kategorie = 'Sicherheit';",
    "a) mit AND, b) mit OR. Bei b) muss „kategorie =“ zweimal dastehen."
   ],
   "solution": [
    {
     "t": "code",
     "code": "SELECT titel, kosten\nFROM kurs\nWHERE kategorie = 'Kommunikation' AND kosten < 140;\n\nSELECT titel\nFROM kurs\nWHERE kategorie = 'Recht' OR kategorie = 'Sicherheit';"
    },
    {
     "t": "p",
     "x": "a) 1 Zeile (Kundengespräche führen). b) 3 Zeilen (302, 304, 308)."
    }
   ]
  },
  {
   "id": "A6",
   "nr": "6",
   "tier": "standard",
   "title": "Ergebnis vorhersagen",
   "min": 4,
   "afb": "II",
   "vh": [
    4
   ],
   "x": {
    "e": "Wie viele Zeilen liefert jede Abfrage? Schauen Sie ins Datenblatt.",
    "s": "Sagen Sie mithilfe des Datenblatts voraus, wie viele Zeilen jede Abfrage liefert.",
    "f": "Sagen Sie mithilfe des Datenblatts voraus, wie viele Zeilen jede Abfrage liefert."
   },
   "items": [
    {
     "id": "a",
     "type": "field",
     "lbl": "a",
     "q": "SELECT * FROM buchung WHERE kursnr = 302;",
     "num": 4,
     "ph": "Anzahl"
    },
    {
     "id": "b",
     "type": "field",
     "lbl": "b",
     "q": "SELECT titel FROM kurs WHERE kosten > 150;",
     "num": 3,
     "ph": "Anzahl",
     "fb": [
      [
       "^4$",
       "Größer als 150 – der Kurs mit genau 150 Euro gehört nicht dazu."
      ]
     ]
    },
    {
     "id": "c",
     "type": "mc",
     "lbl": "c",
     "q": "Welche Abfrage zeigt nur die Nachnamen aller Teilnehmer?",
     "opts": [
      "SELECT nachname FROM teilnehmer;",
      "SELECT * FROM teilnehmer WHERE nachname;",
      "SELECT teilnehmer FROM nachname;"
     ],
     "a": [
      0
     ],
     "why": {
      "1": "* zeigt alle Spalten, und WHERE braucht eine Bedingung.",
      "2": "Spalte und Tabelle sind vertauscht."
     }
    }
   ],
   "tips": [
    "Zählen Sie im Datenblatt die passenden Zeilen.",
    "b) Kosten über 150: 180, 240 und ___. Genau 150 zählt nicht.",
    "a) Kurs 302 hat vier Buchungen. c) Erst die Spalte, dann die Tabelle."
   ],
   "solution": [
    {
     "t": "ul",
     "items": [
      "a) 4",
      "b) 3 (180, 240, 200)",
      "c) SELECT nachname FROM teilnehmer;"
     ]
    }
   ]
  },
  {
   "id": "A7",
   "nr": "7",
   "tier": "experte",
   "title": "Die frühen Buchungen",
   "min": 6,
   "afb": "III",
   "vh": [
    3,
    4
   ],
   "x": {
    "e": "Frau Demir will wissen, welche Buchungen vor dem 1. Dezember 2026 eingegangen sind.",
    "s": "Frau Demir möchte die Frühbucher belohnen. Zeigen Sie Kurs- und Teilnehmernummer aller Buchungen vor dem 1. Dezember 2026.",
    "f": "Frau Demir möchte die Frühbucher belohnen. Zeigen Sie Kurs- und Teilnehmernummer aller Buchungen vor dem 1. Dezember 2026."
   },
   "items": [
    {
     "id": "a",
     "type": "sql",
     "lbl": "a",
     "q": "Ihre Abfrage:",
     "solution": "SELECT kursnr, teilnehmernr\nFROM buchung\nWHERE gebucht_am < '2026-12-01';"
    },
    {
     "id": "b",
     "type": "open",
     "lbl": "b",
     "q": "Warum funktioniert der Vergleich mit < bei Datumswerten im Format 'JJJJ-MM-TT'?"
    }
   ],
   "tips": [
    "„Vor dem 1. Dezember“ heißt: kleiner als '2026-12-01'.",
    "WHERE gebucht_am < '___'; – das Datum im Format Jahr-Monat-Tag.",
    "SELECT kursnr, teilnehmernr FROM buchung WHERE gebucht_am < '2026-12-01';"
   ],
   "solution": [
    {
     "t": "code",
     "code": "SELECT kursnr, teilnehmernr\nFROM buchung\nWHERE gebucht_am < '2026-12-01';"
    },
    {
     "t": "p",
     "x": "Ergebnis: 4 Buchungen. b) Weil Jahr, Monat und Tag von groß nach klein geordnet sind, entspricht die Reihenfolge der Zeichen genau der zeitlichen Reihenfolge."
    }
   ]
  }
 ],
 "quiz": [
  {
   "type": "mc",
   "q": "Was macht SELECT titel FROM kurs;?",
   "opts": [
    "zeigt die Titel aller Kurse",
    "löscht die Titel",
    "zeigt alle Spalten",
    "zeigt einen Kurs"
   ],
   "a": [
    0
   ],
   "expl": "Projektion."
  },
  {
   "type": "mc",
   "q": "Wie heißt die Auswahl von Zeilen?",
   "opts": [
    "Selektion",
    "Projektion",
    "Sortierung",
    "Normalisierung"
   ],
   "a": [
    0
   ],
   "expl": "WHERE."
  },
  {
   "type": "mc",
   "q": "Welche Bedingung findet Kurse mit mindestens 2 Tagen?",
   "opts": [
    "tage >= 2",
    "tage > 2",
    "tage = 2",
    "tage <= 2"
   ],
   "a": [
    0
   ],
   "expl": "größer oder gleich."
  },
  {
   "type": "mc",
   "q": "AND oder OR: Kurse aus Recht oder Sicherheit?",
   "opts": [
    "OR",
    "AND",
    "NOT",
    "BETWEEN"
   ],
   "a": [
    0
   ],
   "expl": "Eine Bedingung reicht."
  },
  {
   "type": "mc",
   "q": "Was ist falsch an WHERE abteilung = Vertrieb?",
   "opts": [
    "Die Anführungszeichen fehlen.",
    "Es muss == heißen.",
    "WHERE steht am Anfang.",
    "Nichts."
   ],
   "a": [
    0
   ],
   "expl": "'Vertrieb'."
  }
 ],
 "reflexion": {
  "q": "Erklären Sie mit eigenen Worten den Unterschied zwischen Projektion und Selektion.",
  "a": "Projektion wählt Spalten aus (SELECT …), Selektion wählt Zeilen aus (WHERE …). Meist braucht man beides."
 },
 "fehlerAnim": {
  "t": "anim",
  "kind": "vgl",
  "lang": "sql",
  "title": "Falsch und richtig im Ergebnis",
  "wrong": "SELECT titel\nFROM kurs\nWHERE kategorie = 'Recht' OR 'Sicherheit'",
  "right": "SELECT titel\nFROM kurs\nWHERE kategorie = 'Recht' OR kategorie = 'Sicherheit'"
 },
 "eigen": true,
 "bild": {
  "id": "IMG-12.2-E09-01",
  "alt": "Über einer großen Tabelle arbeiten eine Schere und ein Sieb: Die Schere schneidet einzelne Spalten heraus (Projektion), das Sieb lässt nur bestimmte Zeilen durch (Selektion).",
  "prompt": "Flache Vektor-Illustration im freundlichen Lehrbuchstil, Pastellfarben (Gelb #FFF1A8, Hellblau #CFE3FF, Mintgrün #D3F2D9, Rosa #FFD6E2) mit Akzenten in Dunkelblau #2B3A8F, klare dunkle Konturen, leicht verspielt, heller Hintergrund (#FBFAF6). Ort: das helle Büro der wheresoft GmbH, eines kleinen Softwarehauses. Personen jugendlich bis jung erwachsen, divers, freundlich. Motiv: Über einer großen Tabelle arbeiten eine Schere und ein Sieb: Die Schere schneidet einzelne Spalten heraus (Projektion), das Sieb lässt nur bestimmte Zeilen durch (Selektion). Kein Text, keine Buchstaben, keine Ziffern, keine Logos im Bild.",
  "format": "16:9, mindestens 1600 × 900 Pixel"
 }
};
