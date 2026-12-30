/* 12.2-E08 (erzeugt mit tools/reihen/r6.js) */
window.CONTENT = window.CONTENT || {};
window.CONTENT["12.2-E08"] = {
 "situation": "Neue Anmeldungen, ein Raumwechsel, eine Absage – die Daten ändern sich jeden Tag.",
 "ziel": {
  "e": "Am Ende der Lerneinheit können Sie Daten eintragen, ändern und löschen.",
  "s": "Am Ende der Lerneinheit können Sie Datensätze mit INSERT einfügen, mit UPDATE ändern und mit DELETE löschen – gezielt mit WHERE und unter Beachtung der Fremdschlüssel.",
  "f": "Am Ende der Lerneinheit können Sie Datensätze mit INSERT einfügen, mit UPDATE ändern und mit DELETE löschen – gezielt mit WHERE und unter Beachtung der Fremdschlüssel."
 },
 "ichkann": [
  "Ich kann einen neuen [[Datensatz]] mit INSERT INTO einfügen.",
  "Ich kann Werte mit UPDATE … SET … WHERE gezielt ändern.",
  "Ich kann Datensätze mit DELETE gezielt löschen und erkläre, warum WHERE so wichtig ist."
 ],
 "begriffe": [
  "Datensatz",
  "Primärschlüssel",
  "Fremdschlüssel",
  "SQL"
 ],
 "einstieg": [
  {
   "id": "a",
   "type": "mc",
   "lbl": "a",
   "q": "Frau Demir möchte eine neue Kollegin eintragen. Welche Tabelle ist betroffen?",
   "opts": [
    "teilnehmer",
    "kurs",
    "raum"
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
    "e": "Paul Richter sagt den Kurs 307 ab. Was soll in der Datenbank passieren – und was auf keinen Fall?",
    "s": "Paul Richter storniert seine Buchung für Kurs 307. Was muss gelöscht werden – und was darf auf keinen Fall verschwinden?",
    "f": "Paul Richter storniert seine Buchung für Kurs 307. Was muss gelöscht werden – und was darf auf keinen Fall verschwinden?"
   }
  }
 ],
 "einstiegLsg": [
  {
   "t": "ul",
   "items": [
    "a) teilnehmer",
    "b) Nur seine eine Buchung (Kurs 307, Teilnehmer 204) wird gelöscht. Paul Richter selbst, der Kurs und die anderen Buchungen bleiben."
   ]
  }
 ],
 "info": [
  {
   "title": "Neue Datensätze: INSERT",
   "blocks": [
    {
     "t": "code",
     "code": "INSERT INTO teilnehmer (teilnehmernr, vorname, nachname, abteilung)\nVALUES (211, 'Jana', 'Krause', 'Personal');",
     "title": "Neue Teilnehmerin"
    },
    {
     "t": "ul",
     "items": [
      {
       "e": "Nach dem Tabellennamen stehen die Spalten in Klammern.",
       "s": "In Klammern nach dem Tabellennamen stehen die Spalten, die gefüllt werden.",
       "f": "In Klammern nach dem Tabellennamen stehen die Spalten, die gefüllt werden."
      },
      {
       "e": "Nach VALUES kommen die Werte in derselben Reihenfolge.",
       "s": "Nach VALUES folgen die Werte in derselben Reihenfolge.",
       "f": "Nach VALUES folgen die Werte in derselben Reihenfolge."
      },
      {
       "e": "Text und Datum stehen in einfachen Anführungszeichen: 'Jana', '2027-01-12'. Zahlen nicht.",
       "s": "Texte und Datumswerte stehen in einfachen Anführungszeichen, Zahlen ohne.",
       "f": "Texte und Datumswerte stehen in einfachen Anführungszeichen, Zahlen ohne."
      }
     ]
    },
    {
     "t": "anim",
     "kind": "sql",
     "auto": true,
     "title": "Was passiert bei INSERT, UPDATE und DELETE?",
     "sql": "",
     "stmts": [
      "INSERT INTO raum (raumnr, bezeichnung, plaetze)\nVALUES ('1.10', 'Seminarraum Nord', 14)",
      "UPDATE raum\nSET plaetze = 18\nWHERE raumnr = '1.10'",
      "DELETE FROM raum\nWHERE raumnr = '1.10'"
     ]
    }
   ]
  },
  {
   "title": "Werte ändern: UPDATE",
   "blocks": [
    {
     "t": "code",
     "code": "UPDATE kurs\nSET raumnr = '3.01'\nWHERE kursnr = 303;",
     "title": "Kurs 303 zieht in den Seminarraum"
    },
    {
     "t": "p",
     "x": {
      "e": "SET sagt, was neu ist. WHERE sagt, **welche** Zeilen geändert werden.",
      "s": "SET legt die neuen Werte fest, WHERE bestimmt, **welche** Zeilen geändert werden.",
      "f": "SET legt die neuen Werte fest, WHERE bestimmt, **welche** Zeilen geändert werden."
     }
    },
    {
     "t": "code",
     "code": "UPDATE kurs\nSET kosten = kosten * 1.1\nWHERE kategorie = 'Software';",
     "title": "Alle Software-Kurse werden 10 % teurer"
    }
   ]
  },
  {
   "title": "Datensätze löschen: DELETE",
   "blocks": [
    {
     "t": "code",
     "code": "DELETE FROM buchung\nWHERE kursnr = 307 AND teilnehmernr = 204;",
     "title": "Paul Richter storniert Kurs 307"
    },
    {
     "t": "p",
     "x": {
      "e": "Bei buchung braucht man beide Nummern. Sonst trifft es mehr als eine Buchung.",
      "s": "Weil der Primärschlüssel von buchung aus zwei Spalten besteht, braucht die Bedingung beide.",
      "f": "Weil der Primärschlüssel von buchung aus zwei Spalten besteht, braucht die Bedingung beide."
     }
    },
    {
     "t": "box",
     "kind": "achtung",
     "x": {
      "e": "**Ohne WHERE** ändert UPDATE alle Zeilen und DELETE löscht alle Zeilen. Prüfen Sie WHERE immer zweimal.",
      "s": "**Ohne WHERE** wirken UPDATE und DELETE auf **alle** Zeilen der Tabelle. Prüfen Sie die Bedingung vor dem Ausführen.",
      "f": "**Ohne WHERE** wirken UPDATE und DELETE auf **alle** Zeilen der Tabelle. Prüfen Sie die Bedingung vor dem Ausführen."
     }
    },
    {
     "t": "anim",
     "kind": "mal",
     "title": "Stempel, Stift und Radiergummi",
     "szene": "<svg viewBox=\"0 0 1920 1080\" role=\"img\" aria-label=\"Ein Aktenschrank mit einer Tabelle. Auf dem Tisch davor liegen ein Stempel, ein Bleistift und ein Radiergummi.\"><g class=\"ma-bild\"><image href=\"img/IMG-12.2-E08-01.webp\" width=\"1920\" height=\"1080\"/><image href=\"img/mal/12.2-E08-flicken0.webp\" x=\"872\" y=\"636\" width=\"548\" height=\"319\"/><image href=\"img/mal/12.2-E08-flicken1.webp\" x=\"556\" y=\"657\" width=\"262\" height=\"301\"/></g><rect x=\"720\" y=\"227\" width=\"540\" height=\"340\" rx=\"10\" style=\"fill:#fff;stroke:#2b3680;stroke-width:5\"/><rect x=\"725\" y=\"232\" width=\"530\" height=\"66\" fill=\"#e9edf5\"/><text class=\"li\" x=\"745\" y=\"266\" font-size=\"30\">nr</text><text class=\"li\" x=\"835\" y=\"266\" font-size=\"30\">nachname</text><text class=\"li\" x=\"1010\" y=\"266\" font-size=\"30\">abteilung</text><g data-k=\"z1\" class=\"ma-s\"><rect x=\"725\" y=\"298\" width=\"530\" height=\"66\" style=\"stroke-width:2\"/><text class=\"li\" x=\"745\" y=\"332\" font-size=\"30\">204</text><text class=\"li\" x=\"835\" y=\"332\" font-size=\"30\">Richter</text><text class=\"li\" x=\"1010\" y=\"332\" font-size=\"30\">Support</text></g><g data-k=\"z2\" class=\"ma-s\"><rect x=\"725\" y=\"364\" width=\"530\" height=\"66\" style=\"stroke-width:2\"/><text class=\"li\" x=\"745\" y=\"398\" font-size=\"30\">205</text><text class=\"li\" x=\"835\" y=\"398\" font-size=\"30\">Becker</text></g><g data-k=\"z3\" class=\"ma-s\"><rect x=\"725\" y=\"430\" width=\"530\" height=\"66\" style=\"stroke-width:2\"/><text class=\"li\" x=\"745\" y=\"464\" font-size=\"30\">206</text><text class=\"li\" x=\"835\" y=\"464\" font-size=\"30\">Yıldız</text><text class=\"li\" x=\"1010\" y=\"464\" font-size=\"30\">Entwicklung</text></g><g data-k=\"z4\" data-h class=\"ma-s\"><rect x=\"725\" y=\"496\" width=\"530\" height=\"66\" style=\"stroke-width:2\"/><text class=\"li\" x=\"745\" y=\"530\" font-size=\"30\">211</text><text class=\"li\" x=\"835\" y=\"530\" font-size=\"30\">Krause</text><text class=\"li\" x=\"1010\" y=\"530\" font-size=\"30\">Personal</text></g><g data-k=\"alt\" data-h><text class=\"li\" x=\"1010\" y=\"398\" font-size=\"30\">Buchhaltung</text></g><g data-k=\"neu\" data-h><text class=\"li\" x=\"1010\" y=\"398\" font-size=\"30\" style=\"fill:#1a6b45\">Einkauf</text></g><g class=\"ma-s\" data-k=\"s1\" data-h><rect x=\"331\" y=\"995.5\" width=\"1258\" height=\"53\" rx=\"12\"/><text x=\"960\" y=\"1024\" font-size=\"30\">INSERT INTO teilnehmer … VALUES (211, 'Jana', 'Krause', 'Personal');</text></g><g class=\"ma-s\" data-k=\"s2\" data-h><rect x=\"322\" y=\"995.5\" width=\"1276\" height=\"53\" rx=\"12\"/><text x=\"960\" y=\"1024\" font-size=\"30\">UPDATE teilnehmer SET abteilung = 'Einkauf' WHERE teilnehmernr = 205;</text></g><g class=\"ma-s\" data-k=\"s3\" data-h><rect x=\"511.5\" y=\"995.5\" width=\"897\" height=\"53\" rx=\"12\"/><text x=\"960\" y=\"1024\" font-size=\"30\">DELETE FROM teilnehmer WHERE teilnehmernr = 211;</text></g><g class=\"ma-s\" data-k=\"s4\" data-h><rect x=\"737.5\" y=\"995.5\" width=\"445\" height=\"53\" rx=\"12\"/><text x=\"960\" y=\"1024\" font-size=\"30\">DELETE FROM teilnehmer;</text></g><g data-s=\"stempel\" data-c=\"690.5 804.5\"><image href=\"img/mal/12.2-E08-stempel.webp\" x=\"578\" y=\"665\" width=\"225\" height=\"279\"/></g><g data-s=\"stift\" data-c=\"984 792.5\"><image href=\"img/mal/12.2-E08-stift.webp\" x=\"878\" y=\"641\" width=\"212\" height=\"303\"/></g><g data-s=\"radierer\" data-c=\"1239 830\"><image href=\"img/mal/12.2-E08-radierer.webp\" x=\"1121\" y=\"714\" width=\"236\" height=\"232\"/></g></svg>",
     "steps": [
      {
       "x": "Das ist ein Ausschnitt aus der Tabelle teilnehmer. Auf dem Tisch liegen drei Werkzeuge: Der Stempel steht für `INSERT`, der Stift für `UPDATE`, der Radiergummi für `DELETE`.",
       "an": [
        "alt"
       ]
      },
      {
       "x": "`INSERT` stempelt eine **neue Zeile** in die Tabelle. Die vorhandenen Zeilen bleiben, wie sie sind.",
       "an": [
        "alt",
        "z4",
        "s1"
       ],
       "f": {
        "z4": "g"
       },
       "flug": [
        {
         "w": "stempel",
         "ueber": [
          [
           800,
           380
          ],
          [
           960,
           415
          ],
          [
           960,
           300
          ],
          [
           760,
           520
          ]
         ],
         "dauer": 2800
        }
       ],
       "treff": 0.55
      },
      {
       "x": "`UPDATE` ändert Werte in **vorhandenen** Zeilen. Der Stift schreibt nur in die Zeile, die `WHERE` nennt: Teilnehmer 205.",
       "an": [
        "neu",
        "z4",
        "s2"
       ],
       "f": {
        "z2": "w"
       },
       "flug": [
        {
         "w": "stift",
         "ueber": [
          [
           1130,
           330
          ],
          [
           1190,
           245
          ],
          [
           1290,
           250
          ],
          [
           1160,
           560
          ]
         ],
         "dauer": 2800
        }
       ],
       "treff": 0.55
      },
      {
       "x": "`DELETE` radiert die **ganze Zeile** weg. Auch hier sagt `WHERE`, welche Zeile gemeint ist: Teilnehmerin 211.",
       "an": [
        "neu",
        "s3"
       ],
       "flug": [
        {
         "w": "radierer",
         "ueber": [
          [
           1280,
           560
          ],
          [
           1240,
           445
          ],
          [
           900,
           460
          ],
          [
           1180,
           640
          ]
         ],
         "dauer": 2800
        }
       ],
       "treff": 0.55
      },
      {
       "x": "Achtung: **Ohne** `WHERE` trifft `DELETE` alle Zeilen. Die Tabelle gibt es noch, aber sie ist leer. Verhindern kann das nur ein Fremdschlüssel, den die Datenbank prüft. Kontrollieren Sie deshalb immer zuerst die Bedingung.",
       "an": [
        "s4"
       ],
       "f": {
        "z1": "weg",
        "z2": "weg",
        "z3": "weg",
        "s4": "r"
       },
       "flug": [
        {
         "w": "radierer",
         "ueber": [
          [
           1240,
           260
          ],
          [
           880,
           280
          ],
          [
           1220,
           350
          ],
          [
           880,
           400
          ],
          [
           1200,
           620
          ]
         ],
         "dauer": 3400
        }
       ],
       "treff": 0.6
      }
     ],
     "quiz": {
      "4": {
       "q": "Welche Zeilen meint <code>DELETE FROM teilnehmer;</code> ohne WHERE?",
       "opts": [
        "keine",
        "nur die erste",
        "alle"
       ],
       "ok": 2,
       "why": "Ohne Bedingung sind alle Zeilen gemeint. Eine Rückfrage gibt es nicht."
      }
     }
    }
   ]
  },
  {
   "title": "Die Schlüssel schützen die Daten",
   "blocks": [
    {
     "t": "table",
     "head": [
      "**Versuch**",
      "**Was passiert**",
      "**warum**"
     ],
     "rows": [
      [
       "INSERT INTO teilnehmer VALUES (201, …)",
       {
        "e": "Fehler",
        "s": "Fehler: UNIQUE constraint failed",
        "f": "Fehler: UNIQUE constraint failed"
       },
       {
        "e": "201 gibt es schon. Ein Primärschlüssel ist eindeutig.",
        "s": "Der Primärschlüssel 201 existiert bereits.",
        "f": "Der Primärschlüssel 201 existiert bereits."
       }
      ],
      [
       "DELETE FROM kurs WHERE kursnr = 303",
       {
        "e": "Fehler, wenn die Prüfung an ist",
        "s": "Fehler bei eingeschalteter Fremdschlüsselprüfung",
        "f": "Fehler bei eingeschalteter Fremdschlüsselprüfung"
       },
       {
        "e": "Es gibt noch Buchungen für Kurs 303.",
        "s": "buchung verweist noch auf Kurs 303.",
        "f": "buchung verweist noch auf Kurs 303."
       }
      ]
     ]
    },
    {
     "t": "box",
     "kind": "tipp",
     "x": {
      "e": "Im SQL-Labor ist die Fremdschlüssel-Prüfung erst an, wenn Sie PRAGMA foreign_keys = ON; schreiben – wie bei SQLite.",
      "s": "Wie bei SQLite ist die Fremdschlüsselprüfung im SQL-Labor zunächst aus. Mit `PRAGMA foreign_keys = ON;` schalten Sie sie ein.",
      "f": "Wie bei SQLite ist die Fremdschlüsselprüfung im SQL-Labor zunächst aus. Mit `PRAGMA foreign_keys = ON;` schalten Sie sie ein."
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
   "title": "Welcher Befehl passt?",
   "min": 4,
   "afb": "I",
   "vh": [
    1
   ],
   "x": {
    "e": "Was muss in der Datenbank passieren? Ziehen Sie den passenden Befehl dazu.",
    "s": "Ordnen Sie jedem Vorgang den passenden SQL-Befehl zu.",
    "f": "Ordnen Sie jedem Vorgang den passenden SQL-Befehl zu."
   },
   "items": [
    {
     "id": "a",
     "type": "dd",
     "lbl": "a",
     "q": "Ziehen Sie den Befehl neben den Vorgang.",
     "lay": "pairs",
     "zones": [
      {
       "id": "z0",
       "label": "Eine neue Kollegin meldet sich an.",
       "want": [
        "INSERT"
       ],
       "one": true
      },
      {
       "id": "z1",
       "label": "Der Kurs 306 kostet jetzt 160 Euro.",
       "want": [
        "UPDATE"
       ],
       "one": true
      },
      {
       "id": "z2",
       "label": "Kevin Neumann storniert seine Buchung.",
       "want": [
        "DELETE"
       ],
       "one": true
      }
     ],
     "cards": [
      {
       "id": "c0",
       "x": "INSERT",
       "code": false,
       "why": "Neu dazu → INSERT."
      },
      {
       "id": "c1",
       "x": "UPDATE",
       "code": false,
       "why": "Ein Wert ändert sich → UPDATE."
      },
      {
       "id": "c2",
       "x": "DELETE",
       "code": false,
       "why": "Ein Datensatz verschwindet → DELETE."
      },
      {
       "id": "d0",
       "x": "SELECT",
       "code": false,
       "why": "SELECT fragt Daten nur ab. Es ändert nichts."
      }
     ]
    }
   ],
   "tips": [
    "Fragen Sie: Kommt etwas dazu, ändert sich etwas oder fällt etwas weg?",
    "Dazu → INSERT, ändern → ___, weg → DELETE.",
    "Ein Befehl bleibt übrig – er ändert keine Daten."
   ],
   "solution": [
    {
     "t": "ul",
     "items": [
      "Anmeldung → INSERT",
      "neuer Preis → UPDATE",
      "Stornierung → DELETE",
      "übrig: SELECT (fragt nur ab)"
     ]
    }
   ]
  },
  {
   "id": "A2",
   "nr": "2",
   "tier": "basis",
   "title": "Eine neue Teilnehmerin eintragen",
   "min": 5,
   "afb": "I",
   "vh": [
    3
   ],
   "x": {
    "e": "Jana Krause (Personal) bekommt die Nummer 211. Setzen Sie die Anweisung zusammen.",
    "s": "Setzen Sie die INSERT-Anweisung für Jana Krause (Nummer 211, Abteilung Personal) zusammen. Ein Baustein passt nicht.",
    "f": "Setzen Sie die INSERT-Anweisung für Jana Krause (Nummer 211, Abteilung Personal) zusammen. Ein Baustein passt nicht."
   },
   "items": [
    {
     "id": "a",
     "type": "dd",
     "lbl": "a",
     "q": "Ziehen Sie die Bausteine in die Anweisung.",
     "lay": "order",
     "zones": [
      {
       "id": "z",
       "label": "Ihre Anweisung",
       "want": [
        "INSERT INTO teilnehmer",
        "  (teilnehmernr, vorname, nachname, abteilung)",
        "VALUES",
        "  (211, 'Jana', 'Krause', 'Personal');"
       ],
       "ord": true,
       "ph": "Bausteine hierher ziehen"
      }
     ],
     "cards": [
      {
       "id": "p0",
       "x": "INSERT INTO teilnehmer"
      },
      {
       "id": "p1",
       "x": "  (teilnehmernr, vorname, nachname, abteilung)"
      },
      {
       "id": "p2",
       "x": "VALUES"
      },
      {
       "id": "p3",
       "x": "  (211, 'Jana', 'Krause', 'Personal');"
      },
      {
       "id": "d0",
       "x": "  (211, Jana, Krause, Personal);",
       "why": "Texte brauchen einfache Anführungszeichen: 'Jana'."
      }
     ],
     "sql": true
    }
   ],
   "tips": [
    "Erst der Befehl mit Tabelle, dann die Spalten, dann VALUES und die Werte.",
    "Bei den Werten: Texte in einfachen Anführungszeichen, Zahlen ___.",
    "Der falsche Baustein hat Texte ohne Anführungszeichen."
   ],
   "solution": [
    {
     "t": "code",
     "code": "INSERT INTO teilnehmer (teilnehmernr, vorname, nachname, abteilung)\nVALUES (211, 'Jana', 'Krause', 'Personal');"
    }
   ]
  },
  {
   "id": "A3",
   "nr": "3",
   "tier": "standard",
   "title": "Anmeldungen eintragen",
   "min": 7,
   "afb": "II",
   "vh": [
    3
   ],
   "x": {
    "e": "Tragen Sie die neue Teilnehmerin und ihre Buchung ein.",
    "s": "Tragen Sie die neue Teilnehmerin ein und buchen Sie sie für den Kurs „Präsentieren mit Wirkung“ (306) mit dem heutigen Datum 2026-12-17.",
    "f": "Tragen Sie die neue Teilnehmerin ein und buchen Sie sie für den Kurs „Präsentieren mit Wirkung“ (306) mit dem heutigen Datum 2026-12-17."
   },
   "items": [
    {
     "id": "a",
     "type": "sql",
     "lbl": "a",
     "q": "Jana Krause, Nummer 211, Abteilung Personal:",
     "solution": "INSERT INTO teilnehmer (teilnehmernr, vorname, nachname, abteilung)\nVALUES (211, 'Jana', 'Krause', 'Personal');"
    },
    {
     "id": "b",
     "type": "sql",
     "lbl": "b",
     "q": "Ihre Buchung für Kurs 306 am 2026-12-17:",
     "solution": "INSERT INTO buchung (kursnr, teilnehmernr, gebucht_am)\nVALUES (306, 211, '2026-12-17');"
    }
   ],
   "tips": [
    "Zwei Anweisungen: zuerst die Person in teilnehmer, dann die Buchung in buchung.",
    [
     {
      "t": "p",
      "x": "Das Gerüst für b):"
     },
     {
      "t": "code",
      "code": "INSERT INTO buchung (kursnr, teilnehmernr, gebucht_am)\nVALUES (___, ___, '___');"
     }
    ],
    "Fast fertig: VALUES (306, 211, '2026-12-17') – das Datum in Anführungszeichen."
   ],
   "solution": [
    {
     "t": "code",
     "code": "INSERT INTO teilnehmer (teilnehmernr, vorname, nachname, abteilung)\nVALUES (211, 'Jana', 'Krause', 'Personal');\n\nINSERT INTO buchung (kursnr, teilnehmernr, gebucht_am)\nVALUES (306, 211, '2026-12-17');"
    }
   ]
  },
  {
   "id": "A4",
   "nr": "4",
   "tier": "standard",
   "title": "Kurse ändern",
   "min": 7,
   "afb": "II",
   "vh": [
    3
   ],
   "x": {
    "e": "Zwei Änderungen von Frau Demir. Schreiben Sie je eine UPDATE-Anweisung.",
    "s": "Setzen Sie Frau Demirs Änderungen mit UPDATE um. Achten Sie auf eine genaue Bedingung.",
    "f": "Setzen Sie Frau Demirs Änderungen mit UPDATE um. Achten Sie auf eine genaue Bedingung."
   },
   "items": [
    {
     "id": "a",
     "type": "sql",
     "lbl": "a",
     "q": "Der Kurs 306 zieht in den Schulungsraum 2.14 um.",
     "solution": "UPDATE kurs\nSET raumnr = '2.14'\nWHERE kursnr = 306;"
    },
    {
     "id": "b",
     "type": "sql",
     "lbl": "b",
     "q": "Alle Kurse der Kategorie Software werden 10 % teurer.",
     "solution": "UPDATE kurs\nSET kosten = kosten * 1.1\nWHERE kategorie = 'Software';"
    }
   ],
   "tips": [
    "Jede UPDATE-Anweisung hat drei Teile: welche Tabelle, was neu ist (SET), welche Zeilen (WHERE).",
    [
     {
      "t": "p",
      "x": "Das Gerüst:"
     },
     {
      "t": "code",
      "code": "UPDATE kurs\nSET raumnr = '___'\nWHERE kursnr = ___;\n\nUPDATE kurs\nSET kosten = ___\nWHERE kategorie = '___';"
     }
    ],
    "Für b): kosten = kosten * 1.1 rechnet 10 % dazu. Die Bedingung ist kategorie = 'Software'."
   ],
   "solution": [
    {
     "t": "code",
     "code": "UPDATE kurs\nSET raumnr = '2.14'\nWHERE kursnr = 306;\n\nUPDATE kurs\nSET kosten = kosten * 1.1\nWHERE kategorie = 'Software';"
    }
   ]
  },
  {
   "id": "A5",
   "nr": "5",
   "tier": "standard",
   "title": "Eine Buchung stornieren",
   "min": 5,
   "afb": "II",
   "vh": [
    3
   ],
   "x": {
    "e": "Kevin Neumann (209) storniert seine Buchung für Kurs 305.",
    "s": "Kevin Neumann (209) storniert seine Buchung für den Kurs 305. Löschen Sie genau diese Buchung.",
    "f": "Kevin Neumann (209) storniert seine Buchung für den Kurs 305. Löschen Sie genau diese Buchung."
   },
   "items": [
    {
     "id": "a",
     "type": "sql",
     "lbl": "a",
     "q": "Ihre Anweisung:",
     "solution": "DELETE FROM buchung\nWHERE kursnr = 305 AND teilnehmernr = 209;"
    },
    {
     "id": "b",
     "type": "mc",
     "lbl": "b",
     "q": "Was wäre passiert, wenn Sie nur WHERE kursnr = 305 geschrieben hätten?",
     "opts": [
      "Alle drei Buchungen für Kurs 305 wären gelöscht.",
      "Nur Kevin Neumanns Buchung wäre gelöscht.",
      "Der Kurs 305 wäre gelöscht."
     ],
     "a": [
      0
     ],
     "why": {
      "1": "Die Bedingung kursnr = 305 trifft auf jede Buchung dieses Kurses zu.",
      "2": "DELETE FROM buchung löscht nur in der Tabelle buchung, nicht in kurs."
     }
    }
   ],
   "tips": [
    "Welche Tabelle? Und welche zwei Angaben machen genau eine Buchung eindeutig?",
    "DELETE FROM buchung WHERE kursnr = ___ AND teilnehmernr = ___;",
    "Mit AND müssen beide Bedingungen zutreffen – so trifft es nur eine Zeile."
   ],
   "solution": [
    {
     "t": "code",
     "code": "DELETE FROM buchung\nWHERE kursnr = 305 AND teilnehmernr = 209;"
    },
    {
     "t": "p",
     "x": "b) Alle drei Buchungen für Kurs 305 (Teilnehmer 205, 206, 209) wären gelöscht."
    }
   ]
  },
  {
   "id": "A6",
   "nr": "6",
   "tier": "standard",
   "title": "Vorher überlegen: wie viele Zeilen?",
   "min": 4,
   "afb": "II",
   "vh": [
    4
   ],
   "x": {
    "e": "Wie viele Zeilen ändert jede Anweisung? Schauen Sie ins Datenblatt.",
    "s": "Bestimmen Sie mithilfe des Datenblatts, wie viele Zeilen jede Anweisung ändert oder löscht.",
    "f": "Bestimmen Sie mithilfe des Datenblatts, wie viele Zeilen jede Anweisung ändert oder löscht."
   },
   "items": [
    {
     "id": "a",
     "type": "field",
     "lbl": "a",
     "q": "UPDATE kurs SET tage = tage + 1 WHERE kategorie = 'Sicherheit';",
     "num": 2,
     "ph": "Anzahl",
     "fb": [
      [
       "^1$",
       "Zählen Sie alle Kurse mit der Kategorie Sicherheit."
      ]
     ]
    },
    {
     "id": "b",
     "type": "field",
     "lbl": "b",
     "q": "DELETE FROM buchung WHERE kursnr = 302;",
     "num": 4,
     "ph": "Anzahl",
     "fb": [
      [
       "^1$",
       "Kurs 302 hat mehrere Buchungen."
      ]
     ]
    },
    {
     "id": "c",
     "type": "field",
     "lbl": "c",
     "q": "UPDATE teilnehmer SET abteilung = 'Vertrieb';",
     "num": 10,
     "ph": "Anzahl",
     "fb": [
      [
       "^[0-3]$",
       "Ohne WHERE gilt die Änderung für jede Zeile der Tabelle."
      ]
     ]
    }
   ],
   "tips": [
    "Zählen Sie im Datenblatt die Zeilen, auf die die Bedingung zutrifft.",
    "a) Kategorie Sicherheit: Kurs 304 und ___. b) Buchungen mit kursnr 302 zählen.",
    "c) hat kein WHERE – also sind alle Teilnehmer betroffen."
   ],
   "solution": [
    {
     "t": "ul",
     "items": [
      "a) 2 (Kurse 304 und 308)",
      "b) 4 (Teilnehmer 202, 204, 201, 208)",
      "c) 10 – ohne WHERE werden alle Teilnehmer in den Vertrieb versetzt."
     ]
    }
   ]
  },
  {
   "id": "A7",
   "nr": "7",
   "tier": "experte",
   "title": "Einen Kurs streichen",
   "min": 8,
   "afb": "III",
   "vh": [
    3,
    4
   ],
   "x": {
    "e": "Der Kurs 303 fällt aus. Löschen Sie ihn. Die Fremdschlüssel-Prüfung ist an.",
    "s": "Der Kurs 303 fällt ersatzlos aus. Löschen Sie ihn so, dass auch bei eingeschalteter Fremdschlüsselprüfung kein Fehler entsteht.",
    "f": "Der Kurs 303 fällt ersatzlos aus. Löschen Sie ihn so, dass auch bei eingeschalteter Fremdschlüsselprüfung kein Fehler entsteht."
   },
   "items": [
    {
     "id": "a",
     "type": "sql",
     "lbl": "a",
     "q": "Ihre Anweisungen (beginnen Sie mit PRAGMA foreign_keys = ON;):",
     "solution": "PRAGMA foreign_keys = ON;\nDELETE FROM buchung WHERE kursnr = 303;\nDELETE FROM kurs WHERE kursnr = 303;",
     "starter": "PRAGMA foreign_keys = ON;\n"
    },
    {
     "id": "b",
     "type": "open",
     "lbl": "b",
     "q": "Erklären Sie, warum die Reihenfolge der beiden DELETE-Anweisungen wichtig ist."
    }
   ],
   "tips": [
    "Wer verweist auf den Kurs 303? Diese Datensätze müssen zuerst weg.",
    "Zuerst DELETE FROM ___ WHERE kursnr = 303; danach DELETE FROM kurs …",
    "Zwei Buchungen verweisen auf Kurs 303. Löschen Sie zuerst sie, dann den Kurs."
   ],
   "solution": [
    {
     "t": "code",
     "code": "PRAGMA foreign_keys = ON;\nDELETE FROM buchung WHERE kursnr = 303;\nDELETE FROM kurs WHERE kursnr = 303;"
    },
    {
     "t": "p",
     "x": "b) Solange Buchungen auf Kurs 303 verweisen, verhindert der Fremdschlüssel das Löschen des Kurses. Erst die abhängigen Buchungen, dann der Kurs."
    }
   ]
  }
 ],
 "quiz": [
  {
   "type": "mc",
   "q": "Welcher Befehl fügt einen neuen Datensatz ein?",
   "opts": [
    "INSERT INTO",
    "UPDATE",
    "ADD ROW",
    "SELECT"
   ],
   "a": [
    0
   ],
   "expl": "INSERT INTO … VALUES."
  },
  {
   "type": "mc",
   "q": "Was passiert bei UPDATE kurs SET kosten = 0; ohne WHERE?",
   "opts": [
    "Alle Kurse kosten 0.",
    "Nichts.",
    "Nur der erste Kurs.",
    "Es gibt einen Fehler."
   ],
   "a": [
    0
   ],
   "expl": "Ohne WHERE trifft es alle Zeilen."
  },
  {
   "type": "mc",
   "q": "Wie schreibt man Text in SQL?",
   "opts": [
    "in einfachen Anführungszeichen",
    "ohne Zeichen",
    "in eckigen Klammern",
    "kursiv"
   ],
   "a": [
    0
   ],
   "expl": "'Jana'."
  },
  {
   "type": "mc",
   "q": "Warum scheitert INSERT INTO teilnehmer VALUES (201, …)?",
   "opts": [
    "201 gibt es schon als Primärschlüssel.",
    "201 ist zu groß.",
    "Es fehlt WHERE.",
    "Teilnehmer darf man nicht ändern."
   ],
   "a": [
    0
   ],
   "expl": "Primärschlüssel sind eindeutig."
  },
  {
   "type": "mc",
   "q": "Was muss man vor dem Löschen eines Kurses löschen?",
   "opts": [
    "seine Buchungen",
    "den Raum",
    "alle Teilnehmer",
    "nichts"
   ],
   "a": [
    0
   ],
   "expl": "Fremdschlüssel."
  }
 ],
 "reflexion": {
  "q": "Welche Regel nehmen Sie aus heute mit, bevor Sie in einer echten Datenbank UPDATE oder DELETE ausführen?",
  "a": "Erst die Bedingung prüfen – am besten vorher mit SELECT und derselben WHERE-Bedingung schauen, welche Zeilen betroffen sind."
 },
 "fehlerAnim": {
  "t": "anim",
  "kind": "vgl",
  "lang": "sql",
  "title": "Falsch und richtig: Was bleibt übrig?",
  "wrong": "DELETE FROM buchung\nWHERE kursnr = 307",
  "right": "DELETE FROM buchung\nWHERE kursnr = 307 AND teilnehmernr = 204",
  "show": "SELECT * FROM buchung WHERE kursnr = 307"
 },
 "eigen": true,
 "bild": {
  "id": "IMG-12.2-E08-01",
  "alt": "Ein Aktenschrank mit Datenbank-Zylinder-Symbol und drei Werkzeugen davor: ein Plus-Stempel (einfügen), ein Stift (ändern) und ein Radiergummi (löschen).",
  "prompt": "Flache Vektor-Illustration im freundlichen Lehrbuchstil, Pastellfarben (Gelb #FFF1A8, Hellblau #CFE3FF, Mintgrün #D3F2D9, Rosa #FFD6E2) mit Akzenten in Dunkelblau #2B3A8F, klare dunkle Konturen, leicht verspielt, heller Hintergrund (#FBFAF6). Ort: das helle Büro der wheresoft GmbH, eines kleinen Softwarehauses. Personen jugendlich bis jung erwachsen, divers, freundlich. Motiv: Ein Aktenschrank mit Datenbank-Zylinder-Symbol und drei Werkzeugen davor: ein Plus-Stempel (einfügen), ein Stift (ändern) und ein Radiergummi (löschen). Kein Text, keine Buchstaben, keine Ziffern, keine Logos im Bild.",
  "format": "16:9, mindestens 1600 × 900 Pixel"
 }
};
