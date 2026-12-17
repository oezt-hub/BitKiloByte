/* 12.2-A6 (erzeugt mit tools/reihen/r6.js) */
window.CONTENT = window.CONTENT || {};
window.CONTENT["12.2-A6"] = {
 "situation": "Abnahme: Herr Okafor will Testfälle sehen.",
 "ziel": {
  "e": "Sie zeigen mit Testfällen, dass die Schulungsdatenbank funktioniert. Sie erklären Ihre Anweisungen.",
  "s": "Sie weisen mit SQL-Testfällen nach, dass die Schulungsdatenbank alle Anforderungen erfüllt, und erklären Ihre Anweisungen gegenüber Herrn Okafor und Frau Demir.",
  "f": "Sie weisen mit SQL-Testfällen nach, dass die Schulungsdatenbank alle Anforderungen erfüllt, und erklären Ihre Anweisungen gegenüber Herrn Okafor und Frau Demir."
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
  "Ich kann eine Tabelle mit Primärschlüssel und Pflichtfeld anlegen.",
  "Ich kann Datensätze einfügen, ändern und löschen.",
  "Ich kann Abfragen mit WHERE, ORDER BY und LIKE formulieren."
 ],
 "begriffe": [
  "SQL",
  "Primärschlüssel",
  "Fremdschlüssel",
  "Datensatz"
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
   "title": "Testfälle",
   "blocks": [
    {
     "t": "p",
     "x": {
      "e": "Ein **Testfall** ist eine Anforderung und eine SQL-Anweisung, die zeigt, dass die Anforderung erfüllt ist. Jede Aufgabe startet mit dem ursprünglichen Datenbestand.",
      "s": "Ein **Testfall** verbindet eine Anforderung mit einer SQL-Anweisung und dem erwarteten Ergebnis. Jede Aufgabe startet mit dem ursprünglichen Datenbestand aus dem Datenblatt.",
      "f": "Ein **Testfall** verbindet eine Anforderung mit einer SQL-Anweisung und dem erwarteten Ergebnis. Jede Aufgabe startet mit dem ursprünglichen Datenbestand aus dem Datenblatt."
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
       "Die Kurse lassen sich nach Kosten sortieren.",
       "SELECT titel, kosten FROM kurs ORDER BY kosten;",
       "8 Zeilen, günstigster Kurs zuerst"
      ]
     ]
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
      "Eine neue Tabelle lässt sich mit Primärschlüssel und Pflichtfeld anlegen.",
      "Neue Datensätze lassen sich einfügen.",
      "Datensätze lassen sich gezielt ändern und löschen, ohne andere zu treffen.",
      "Abfragen zeigen genau die gewünschten Spalten und Zeilen – gefiltert, sortiert und nach Mustern gesucht.",
      "Rückfragen zu Schlüsseln und WHERE sind beantwortet."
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
    "Ein Testfall ist erfüllt, wenn ▶ Prüfen „Ergebnis stimmt“ oder „Die Datenbank sieht jetzt genau so aus wie erwartet“ meldet.",
    "Was nicht klappt, kommt in die Mängelliste – mit dem Befehl, der es beheben soll."
   ]
  },
  {
   "id": "A2",
   "nr": "2",
   "tier": "basis",
   "title": "Testfall: Tabelle anlegen",
   "min": 8,
   "afb": "I",
   "vh": [
    3
   ],
   "x": {
    "e": "Frau Demir will die Trainerinnen und Trainer speichern: Nummer (Primärschlüssel), Name (Pflicht, bis 40 Zeichen), Firma (bis 60 Zeichen).",
    "s": "Künftig werden die Trainerinnen und Trainer gespeichert: trainernr (ganze Zahl, Primärschlüssel), name (Text bis 40 Zeichen, Pflicht), firma (Text bis 60 Zeichen).",
    "f": "Künftig werden die Trainerinnen und Trainer gespeichert: trainernr (ganze Zahl, Primärschlüssel), name (Text bis 40 Zeichen, Pflicht), firma (Text bis 60 Zeichen)."
   },
   "items": [
    {
     "id": "a",
     "type": "sql",
     "lbl": null,
     "q": "Legen Sie die Tabelle trainer an.",
     "solution": "CREATE TABLE trainer (\n  trainernr INTEGER PRIMARY KEY,\n  name VARCHAR(40) NOT NULL,\n  firma VARCHAR(60)\n);"
    }
   ],
   "tips": [
    "CREATE TABLE name ( spalte DATENTYP …, … );",
    [
     {
      "t": "p",
      "x": "Das Gerüst:"
     },
     {
      "t": "code",
      "code": "CREATE TABLE trainer (\n  trainernr INTEGER ___,\n  name VARCHAR(40) ___,\n  firma VARCHAR(60)\n);"
     }
    ],
    "Fast fertig: PRIMARY KEY bei trainernr, NOT NULL bei name."
   ],
   "solution": [
    {
     "t": "code",
     "code": "CREATE TABLE trainer (\n  trainernr INTEGER PRIMARY KEY,\n  name VARCHAR(40) NOT NULL,\n  firma VARCHAR(60)\n);"
    }
   ]
  },
  {
   "id": "A3",
   "nr": "3",
   "tier": "basis",
   "title": "Testfälle: einfügen, ändern, löschen",
   "min": 12,
   "afb": "I",
   "vh": [
    3
   ],
   "x": {
    "e": "Drei Testfälle für die Datenpflege.",
    "s": "Weisen Sie mit drei Testfällen nach, dass sich die Daten pflegen lassen.",
    "f": "Weisen Sie mit drei Testfällen nach, dass sich die Daten pflegen lassen."
   },
   "items": [
    {
     "id": "a",
     "type": "sql",
     "lbl": "a",
     "q": "Neuer Teilnehmer: 212, Ali Şahin, Abteilung Personal.",
     "solution": "INSERT INTO teilnehmer (teilnehmernr, vorname, nachname, abteilung)\nVALUES (212, 'Ali', 'Şahin', 'Personal');"
    },
    {
     "id": "b",
     "type": "sql",
     "lbl": "b",
     "q": "Der Kurs 304 zieht in den Besprechungsraum 1.05.",
     "solution": "UPDATE kurs\nSET raumnr = '1.05'\nWHERE kursnr = 304;"
    },
    {
     "id": "c",
     "type": "sql",
     "lbl": "c",
     "q": "Tobias Wagner (207) storniert seine Buchung für Kurs 301.",
     "solution": "DELETE FROM buchung\nWHERE kursnr = 301 AND teilnehmernr = 207;"
    }
   ],
   "tips": [
    "INSERT INTO … VALUES – UPDATE … SET … WHERE – DELETE FROM … WHERE.",
    "b) braucht WHERE kursnr = 304. c) braucht beide Nummern: kursnr = ___ AND teilnehmernr = ___.",
    "Texte in einfachen Anführungszeichen, auch die Raumnummer '1.05'."
   ],
   "solution": [
    {
     "t": "code",
     "code": "INSERT INTO teilnehmer (teilnehmernr, vorname, nachname, abteilung)\nVALUES (212, 'Ali', 'Şahin', 'Personal');\n\nUPDATE kurs\nSET raumnr = '1.05'\nWHERE kursnr = 304;\n\nDELETE FROM buchung\nWHERE kursnr = 301 AND teilnehmernr = 207;"
    }
   ]
  },
  {
   "id": "A4",
   "nr": "4",
   "tier": "standard",
   "title": "Testfälle: Abfragen",
   "min": 12,
   "afb": "II",
   "vh": [
    3
   ],
   "x": {
    "e": "Drei Fragen von Frau Demir als Testfälle.",
    "s": "Beantworten Sie Frau Demirs Fragen als Testfälle.",
    "f": "Beantworten Sie Frau Demirs Fragen als Testfälle."
   },
   "items": [
    {
     "id": "a",
     "type": "sql",
     "lbl": "a",
     "q": "Titel und Kosten aller Kurse unter 100 Euro, der günstigste zuerst:",
     "solution": "SELECT titel, kosten\nFROM kurs\nWHERE kosten < 100\nORDER BY kosten;"
    },
    {
     "id": "b",
     "type": "sql",
     "lbl": "b",
     "q": "Nachnamen aller Teilnehmer aus Support oder Entwicklung, alphabetisch:",
     "solution": "SELECT nachname\nFROM teilnehmer\nWHERE abteilung = 'Support' OR abteilung = 'Entwicklung'\nORDER BY nachname;"
    },
    {
     "id": "c",
     "type": "sql",
     "lbl": "c",
     "q": "Titel aller Kurse, in deren Titel „Kasse“ vorkommt:",
     "solution": "SELECT titel\nFROM kurs\nWHERE titel LIKE '%Kasse%';"
    }
   ],
   "tips": [
    "Reihenfolge der Teile: SELECT – FROM – WHERE – ORDER BY.",
    "a) WHERE kosten < 100 ORDER BY kosten. b) zwei Bedingungen mit ___. c) LIKE mit % vorn und hinten.",
    "b) WHERE abteilung = 'Support' OR abteilung = 'Entwicklung' ORDER BY nachname."
   ],
   "solution": [
    {
     "t": "code",
     "code": "SELECT titel, kosten\nFROM kurs\nWHERE kosten < 100\nORDER BY kosten;\n\nSELECT nachname\nFROM teilnehmer\nWHERE abteilung = 'Support' OR abteilung = 'Entwicklung'\nORDER BY nachname;\n\nSELECT titel\nFROM kurs\nWHERE titel LIKE '%Kasse%';"
    },
    {
     "t": "p",
     "x": "a) 3 Zeilen. b) Aydın, Neumann, Richter, Yıldız. c) Kassensysteme installieren."
    }
   ]
  },
  {
   "id": "A5",
   "nr": "5",
   "tier": "standard",
   "title": "Rückfragen von Herrn Okafor",
   "min": 8,
   "afb": "III",
   "vh": [
    5
   ],
   "x": {
    "e": "Herr Okafor fragt nach. Antworten Sie mit Fachbegriffen.",
    "s": "Beantworten Sie Herrn Okafors Rückfragen mit Fachbegriffen.",
    "f": "Beantworten Sie Herrn Okafors Rückfragen mit Fachbegriffen."
   },
   "items": [
    {
     "id": "a",
     "type": "open",
     "lbl": "a",
     "q": "„Warum kann dieselbe Person denselben Kurs nicht zweimal buchen?“"
    },
    {
     "id": "b",
     "type": "open",
     "lbl": "b",
     "q": "„Was passiert, wenn jemand UPDATE kurs SET kosten = 0; ausführt – und wie verhindern Sie das?“"
    },
    {
     "id": "c",
     "type": "mc",
     "lbl": "c",
     "q": "„Darf ich den Raum 2.14 löschen, solange noch Kurse dort stattfinden?“ – bei eingeschalteter Fremdschlüsselprüfung:",
     "opts": [
      "Nein, die Datenbank meldet einen Fehler.",
      "Ja, die Kurse bekommen automatisch einen anderen Raum.",
      "Ja, die Kurse werden mitgelöscht."
     ],
     "a": [
      0
     ]
    }
   ],
   "tips": [
    "Fachbegriffe: Primärschlüssel, Fremdschlüssel, WHERE, Bedingung.",
    "a) Der Primärschlüssel von buchung besteht aus ___ und ___. b) Ohne WHERE trifft es …",
    "c) kurs verweist mit raumnr auf raum – der Fremdschlüssel schützt."
   ],
   "solution": [
    {
     "t": "ul",
     "items": [
      "a) Der Primärschlüssel von buchung ist (kursnr, teilnehmernr). Eine zweite gleiche Kombination verletzt die Eindeutigkeit – die Datenbank lehnt sie ab.",
      "b) Ohne WHERE werden alle Kurse auf 0 Euro gesetzt. Vorher mit SELECT und derselben Bedingung prüfen, welche Zeilen betroffen sind, und nie ohne WHERE ändern.",
      "c) Nein – der Fremdschlüssel raumnr in kurs verhindert das Löschen."
     ]
    }
   ]
  },
  {
   "id": "A6",
   "nr": "6",
   "tier": "experte",
   "title": "Änderungswunsch: Trainer zuordnen",
   "min": 10,
   "afb": "III",
   "vh": [
    3
   ],
   "x": {
    "e": "Jeder Kurs soll eine Trainer-Nummer bekommen. Ergänzen Sie die Spalte und tragen Sie einen Trainer ein.",
    "s": "Jeder Kurs soll künftig auf seine Trainerin oder seinen Trainer verweisen. Ergänzen Sie die Tabelle kurs und ordnen Sie dem Kurs 305 den Trainer 1 zu.",
    "f": "Jeder Kurs soll künftig auf seine Trainerin oder seinen Trainer verweisen. Ergänzen Sie die Tabelle kurs und ordnen Sie dem Kurs 305 den Trainer 1 zu."
   },
   "items": [
    {
     "id": "a",
     "type": "sql",
     "lbl": "a",
     "q": "Spalte trainernr (ganze Zahl) in kurs ergänzen:",
     "solution": "ALTER TABLE kurs ADD COLUMN trainernr INTEGER;"
    },
    {
     "id": "b",
     "type": "sql",
     "lbl": "b",
     "q": "Kurs 305 bekommt den Trainer 1:",
     "solution": "UPDATE kurs\nSET trainernr = 1\nWHERE kursnr = 305;"
    },
    {
     "id": "c",
     "type": "open",
     "lbl": "c",
     "q": "Warum ist trainernr in kurs ein Fremdschlüssel – und auf welcher Seite der Beziehung steht er?"
    }
   ],
   "tips": [
    "Eine Spalte nachträglich ergänzen: ALTER TABLE … ADD COLUMN …",
    "a) ALTER TABLE kurs ADD COLUMN ___ INTEGER; b) UPDATE kurs SET trainernr = ___ WHERE kursnr = ___;",
    "c) Ein Trainer leitet viele Kurse, ein Kurs hat einen Trainer: 1:n. Der Fremdschlüssel geht zu den Vielen."
   ],
   "solution": [
    {
     "t": "code",
     "code": "ALTER TABLE kurs ADD COLUMN trainernr INTEGER;\n\nUPDATE kurs\nSET trainernr = 1\nWHERE kursnr = 305;"
    },
    {
     "t": "p",
     "x": "c) trainernr verweist auf den Primärschlüssel der Tabelle trainer. Trainer – Kurs ist 1:n; der Fremdschlüssel steht auf der n-Seite, also in kurs."
    }
   ]
  }
 ],
 "quiz": [
  {
   "type": "mc",
   "q": "Was ist ein Testfall?",
   "opts": [
    "eine Anforderung mit einer Anweisung und dem erwarteten Ergebnis",
    "ein Fehler in der Datenbank",
    "eine Tabelle",
    "ein Primärschlüssel"
   ],
   "a": [
    0
   ],
   "expl": "Anforderung – Anweisung – Ergebnis."
  },
  {
   "type": "mc",
   "q": "Welcher Befehl ergänzt eine Spalte?",
   "opts": [
    "ALTER TABLE … ADD COLUMN",
    "INSERT COLUMN",
    "UPDATE TABLE",
    "CREATE COLUMN"
   ],
   "a": [
    0
   ],
   "expl": "ALTER TABLE."
  },
  {
   "type": "mc",
   "q": "Wann ändert UPDATE alle Zeilen?",
   "opts": [
    "wenn WHERE fehlt",
    "immer",
    "nie",
    "nur bei Zahlen"
   ],
   "a": [
    0
   ],
   "expl": "Ohne WHERE."
  }
 ],
 "reflexion": {
  "q": "Welche Rückfrage des Auftraggebers konnten Sie sicher beantworten, bei welcher haben Sie gezögert? Was arbeiten Sie bis zur nächsten Stunde nach?",
  "a": "Individuell. Erwartet wird eine konkrete Rückfrage oder ein Fachbegriff und ein konkreter Schritt zum Nacharbeiten."
 },
 "eigen": true,
 "bild": {
  "id": "IMG-12.2-A6-01",
  "alt": "Ein Datenbankentwickler und ein Auszubildender prüfen eine Datenbank mit einer Checkliste.",
  "cap": "Abnahme: Jeder Testfall wird an der Datenbank geprüft.",
  "prompt": "Flache Vektor-Illustration im freundlichen Lehrbuchstil, Pastellfarben (Gelb #FFF1A8, Hellblau #CFE3FF, Mintgrün #D3F2D9, Rosa #FFD9E1), klare dunkle Konturen, leicht verspielt, heller Hintergrund (#FBFAF6). Motiv: In einem Büro mit Serverschrank im Hintergrund stehen ein Datenbankentwickler und ein Auszubildender vor einem großen Bildschirm. Darauf ist ein stilisierter Datenbank-Zylinder zu sehen, aus dem drei kleine Tabellen-Raster herausragen. Daneben schwebt eine Checkliste mit mehreren grünen Häkchen und einem roten Kreuz. Der Auszubildende tippt auf einer Tastatur, der Entwickler zeigt auf das rote Kreuz (ein Testfall muss noch nachgebessert werden). Alle Personen sind divers dargestellt (Alter, Geschlecht, Herkunft). WICHTIG: keinerlei Text, Buchstaben, Ziffern, Zahlen oder Logos im Bild, auch nicht auf Bildschirmen, Papieren oder Schildern. Querformat 16:9."
 }
};
