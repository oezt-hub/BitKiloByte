/* 12.2-E07 (erzeugt mit tools/reihen/r6.js) */
window.CONTENT = window.CONTENT || {};
window.CONTENT["12.2-E07"] = {
 "situation": "Der Plan steht. Jetzt wird die Schulungsdatenbank gebaut.",
 "ziel": {
  "e": "Am Ende der Lerneinheit können Sie Tabellen mit SQL anlegen. Sie setzen Primär- und Fremdschlüssel.",
  "s": "Am Ende der Lerneinheit können Sie ein Relationenmodell mit CREATE TABLE in SQL umsetzen – mit passenden Datentypen, Primär- und Fremdschlüsseln in der richtigen Reihenfolge.",
  "f": "Am Ende der Lerneinheit können Sie ein Relationenmodell mit CREATE TABLE in SQL umsetzen – mit passenden Datentypen, Primär- und Fremdschlüsseln in der richtigen Reihenfolge."
 },
 "ichkann": [
  "Ich kann zu jeder Spalte einen passenden [[Datentyp]] wählen.",
  "Ich kann eine Tabelle mit CREATE TABLE und [[Primärschlüssel]] anlegen.",
  "Ich kann [[Fremdschlüssel]] mit FOREIGN KEY … REFERENCES festlegen."
 ],
 "begriffe": [
  "SQL",
  "Datentyp",
  "Primärschlüssel",
  "Fremdschlüssel"
 ],
 "einstieg": [
  {
   "id": "a",
   "type": "mc",
   "lbl": "a",
   "q": "Was ist ein Relationenmodell?",
   "opts": [
    "ein Plan der Tabellen mit Schlüsseln",
    "eine fertige Datenbank mit Daten",
    "ein Java-Programm"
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
    "e": "Die Tabelle kurs verweist auf raum. Welche der beiden Tabellen sollte man zuerst anlegen? Warum?",
    "s": "kurs verweist mit einem Fremdschlüssel auf raum. Welche Tabelle muss zuerst existieren? Begründen Sie.",
    "f": "kurs verweist mit einem Fremdschlüssel auf raum. Welche Tabelle muss zuerst existieren? Begründen Sie."
   }
  }
 ],
 "einstiegLsg": [
  {
   "t": "ul",
   "items": [
    "a) ein Plan der Tabellen mit ihren Spalten, Primär- und Fremdschlüsseln",
    "b) raum zuerst – ein Fremdschlüssel kann nur auf eine Tabelle zeigen, die es schon gibt."
   ]
  }
 ],
 "info": [
  {
   "title": "SQL – die Sprache der Datenbanken",
   "blocks": [
    {
     "t": "p",
     "x": {
      "e": "Mit **SQL** spricht man mit einer Datenbank. Es gibt drei Arten von Befehlen:",
      "s": "**SQL** (Structured Query Language) ist die Standardsprache relationaler Datenbanken. Ihre Befehle gehören zu drei Gruppen:",
      "f": "**SQL** (Structured Query Language) ist die Standardsprache relationaler Datenbanken. Ihre Befehle gehören zu drei Gruppen:"
     }
    },
    {
     "t": "table",
     "head": [
      "**Gruppe**",
      "**Befehle**",
      "**wofür**",
      "**Lerneinheit**"
     ],
     "rows": [
      [
       "Tabellen anlegen (DDL)",
       "CREATE",
       {
        "e": "Tabellen bauen",
        "s": "Struktur festlegen",
        "f": "Struktur festlegen"
       },
       "heute"
      ],
      [
       "Daten pflegen (DML)",
       "INSERT, UPDATE, DELETE",
       {
        "e": "Daten eintragen, ändern, löschen",
        "s": "Datensätze einfügen, ändern, löschen",
        "f": "Datensätze einfügen, ändern, löschen"
       },
       "E08"
      ],
      [
       "Daten abfragen (DQL)",
       "SELECT",
       {
        "e": "Fragen stellen",
        "s": "Daten auswählen und auswerten",
        "f": "Daten auswählen und auswerten"
       },
       "E09, E10"
      ]
     ]
    },
    {
     "t": "box",
     "kind": "tipp",
     "x": {
      "e": "SQL-Befehle enden mit einem Semikolon ;. Groß- oder Kleinschreibung ist bei Befehlen egal. Wir schreiben Befehle groß, damit man sie gut sieht.",
      "s": "Jede Anweisung endet mit einem Semikolon. Schlüsselwörter sind nicht case-sensitiv; wir schreiben sie zur besseren Lesbarkeit groß.",
      "f": "Jede Anweisung endet mit einem Semikolon. Schlüsselwörter sind nicht case-sensitiv; wir schreiben sie zur besseren Lesbarkeit groß."
     }
    }
   ]
  },
  {
   "title": "Datentypen",
   "blocks": [
    {
     "t": "table",
     "head": [
      "**Datentyp**",
      "**für**",
      "**Beispiel**"
     ],
     "rows": [
      [
       "INTEGER",
       {
        "e": "ganze Zahlen",
        "s": "ganze Zahlen",
        "f": "ganze Zahlen"
       },
       "kursnr, plaetze, tage"
      ],
      [
       "VARCHAR(n)",
       {
        "e": "Text mit höchstens n Zeichen",
        "s": "Zeichenkette mit höchstens n Zeichen",
        "f": "Zeichenkette mit höchstens n Zeichen"
       },
       "titel VARCHAR(60)"
      ],
      [
       "DATE",
       {
        "e": "Datum als 'JJJJ-MM-TT'",
        "s": "Datum im Format 'JJJJ-MM-TT'",
        "f": "Datum im Format 'JJJJ-MM-TT'"
       },
       "beginn, gebucht_am"
      ],
      [
       "DECIMAL(p,s)",
       {
        "e": "Kommazahl: p Stellen, davon s nach dem Komma",
        "s": "Festkommazahl mit p Stellen, davon s Nachkommastellen",
        "f": "Festkommazahl mit p Stellen, davon s Nachkommastellen"
       },
       "kosten DECIMAL(8,2)"
      ]
     ]
    },
    {
     "t": "box",
     "kind": "achtung",
     "x": {
      "e": "raumnr ist '2.14' – das ist Text, keine Zahl. Darum VARCHAR(5).",
      "s": "Die Raumnummer '2.14' ist eine Bezeichnung, mit der nicht gerechnet wird – daher VARCHAR(5) statt einer Zahl.",
      "f": "Die Raumnummer '2.14' ist eine Bezeichnung, mit der nicht gerechnet wird – daher VARCHAR(5) statt einer Zahl."
     }
    }
   ]
  },
  {
   "title": "Eine Tabelle anlegen",
   "blocks": [
    {
     "t": "p",
     "x": {
      "e": "So legen Sie die Tabelle raum an:",
      "s": "Die Tabelle raum wird so angelegt:",
      "f": "Die Tabelle raum wird so angelegt:"
     }
    },
    {
     "t": "code",
     "code": "CREATE TABLE raum (\n  raumnr VARCHAR(5) PRIMARY KEY,\n  bezeichnung VARCHAR(40) NOT NULL,\n  plaetze INTEGER\n);",
     "title": "Tabelle raum"
    },
    {
     "t": "ul",
     "items": [
      {
       "e": "Nach dem Namen der Spalte steht der Datentyp.",
       "s": "Jede Spalte: Name, Datentyp, eventuell Zusätze.",
       "f": "Jede Spalte: Name, Datentyp, eventuell Zusätze."
      },
      {
       "e": "**PRIMARY KEY** macht die Spalte zum Primärschlüssel.",
       "s": "**PRIMARY KEY** legt den Primärschlüssel fest.",
       "f": "**PRIMARY KEY** legt den Primärschlüssel fest."
      },
      {
       "e": "**NOT NULL** heißt: Das Feld darf nicht leer sein.",
       "s": "**NOT NULL** verlangt einen Wert – das Feld darf nicht leer bleiben.",
       "f": "**NOT NULL** verlangt einen Wert – das Feld darf nicht leer bleiben."
      },
      {
       "e": "Zwischen den Spalten steht ein Komma, nach der letzten nicht.",
       "s": "Spalten werden durch Kommas getrennt, nach der letzten Angabe steht keines.",
       "f": "Spalten werden durch Kommas getrennt, nach der letzten Angabe steht keines."
      }
     ]
    },
    {
     "t": "anim",
     "kind": "sql",
     "auto": true,
     "title": "Was passiert beim Anlegen?",
     "sql": "",
     "base": "",
     "stmts": [
      "CREATE TABLE raum (\n  raumnr VARCHAR(5) PRIMARY KEY,\n  bezeichnung VARCHAR(40) NOT NULL,\n  plaetze INTEGER\n)",
      "INSERT INTO raum (raumnr, bezeichnung, plaetze)\nVALUES ('1.05', 'Seminarraum Ost', 12)",
      "INSERT INTO raum (raumnr, bezeichnung, plaetze)\nVALUES ('2.14', 'EDV-Schulungsraum', 16)"
     ]
    }
   ]
  },
  {
   "title": "Fremdschlüssel und Reihenfolge",
   "blocks": [
    {
     "t": "p",
     "x": {
      "e": "Ein Kurs findet in einem Raum statt. Das sagt der Fremdschlüssel:",
      "s": "Der Fremdschlüssel raumnr verbindet kurs mit raum:",
      "f": "Der Fremdschlüssel raumnr verbindet kurs mit raum:"
     }
    },
    {
     "t": "code",
     "code": "CREATE TABLE kurs (\n  kursnr INTEGER PRIMARY KEY,\n  titel VARCHAR(60) NOT NULL,\n  kategorie VARCHAR(20),\n  beginn DATE,\n  tage INTEGER,\n  kosten DECIMAL(8,2),\n  raumnr VARCHAR(5),\n  FOREIGN KEY (raumnr) REFERENCES raum(raumnr)\n);",
     "title": "Tabelle kurs"
    },
    {
     "t": "box",
     "kind": "merke",
     "x": {
      "e": "Zuerst die Tabellen **ohne** Fremdschlüssel anlegen (raum, teilnehmer), dann kurs, zuletzt buchung.",
      "s": "Tabellen ohne Fremdschlüssel zuerst anlegen (raum, teilnehmer), danach die abhängigen (kurs, dann buchung). Ein Fremdschlüssel kann nur auf eine vorhandene Tabelle verweisen.",
      "f": "Tabellen ohne Fremdschlüssel zuerst anlegen (raum, teilnehmer), danach die abhängigen (kurs, dann buchung). Ein Fremdschlüssel kann nur auf eine vorhandene Tabelle verweisen."
     }
    },
    {
     "t": "p",
     "x": {
      "e": "Bei buchung besteht der Primärschlüssel aus zwei Spalten. Dann schreibt man ihn extra:",
      "s": "Besteht der Primärschlüssel aus mehreren Spalten, steht er als eigene Zeile: `PRIMARY KEY (kursnr, teilnehmernr)`.",
      "f": "Besteht der Primärschlüssel aus mehreren Spalten, steht er als eigene Zeile: `PRIMARY KEY (kursnr, teilnehmernr)`."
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
   "title": "Welcher Datentyp passt?",
   "min": 4,
   "afb": "I",
   "vh": [
    2
   ],
   "x": {
    "e": "Ziehen Sie zu jeder Spalte den passenden Datentyp.",
    "s": "Ordnen Sie jeder Spalte den passenden Datentyp zu.",
    "f": "Ordnen Sie jeder Spalte den passenden Datentyp zu."
   },
   "items": [
    {
     "id": "a",
     "type": "dd",
     "lbl": "a",
     "q": "Ziehen Sie den Datentyp neben die Spalte.",
     "lay": "pairs",
     "zones": [
      {
       "id": "z0",
       "label": "plaetze (Anzahl Plätze)",
       "want": [
        "INTEGER"
       ],
       "one": true
      },
      {
       "id": "z1",
       "label": "titel (Kurstitel)",
       "want": [
        "VARCHAR(60)"
       ],
       "one": true
      },
      {
       "id": "z2",
       "label": "beginn (erster Kurstag)",
       "want": [
        "DATE"
       ],
       "one": true
      },
      {
       "id": "z3",
       "label": "kosten (Euro je Person)",
       "want": [
        "DECIMAL(8,2)"
       ],
       "one": true
      }
     ],
     "cards": [
      {
       "id": "c0",
       "x": "INTEGER",
       "code": false,
       "why": "Plätze sind ganze Zahlen."
      },
      {
       "id": "c1",
       "x": "VARCHAR(60)",
       "code": false,
       "why": "Ein Titel ist Text mit begrenzter Länge."
      },
      {
       "id": "c2",
       "x": "DATE",
       "code": false,
       "why": "Ein Datum speichert man als DATE."
      },
      {
       "id": "c3",
       "x": "DECIMAL(8,2)",
       "code": false,
       "why": "Geldbeträge haben zwei Nachkommastellen."
      },
      {
       "id": "d0",
       "x": "CHAR(1)",
       "code": false,
       "why": "CHAR(1) speichert genau ein Zeichen – das passt zu keiner dieser Spalten."
      }
     ]
    }
   ],
   "tips": [
    "Fragen Sie: Ist es eine ganze Zahl, ein Text, ein Datum oder ein Geldbetrag?",
    "Geldbeträge brauchen Nachkommastellen: DECIMAL(___,2).",
    "plaetze → INTEGER, beginn → DATE. Bleiben titel und kosten."
   ],
   "solution": [
    {
     "t": "ul",
     "items": [
      "plaetze → INTEGER",
      "titel → VARCHAR(60)",
      "beginn → DATE",
      "kosten → DECIMAL(8,2)",
      "übrig: CHAR(1)"
     ]
    }
   ]
  },
  {
   "id": "A2",
   "nr": "2",
   "tier": "basis",
   "title": "Die Tabelle raum zusammensetzen",
   "min": 5,
   "afb": "I",
   "vh": [
    3
   ],
   "x": {
    "e": "Bringen Sie die Zeilen in die richtige Reihenfolge. Eine Zeile passt nicht.",
    "s": "Setzen Sie die Anweisung für die Tabelle raum zusammen. Ein Baustein ist falsch.",
    "f": "Setzen Sie die Anweisung für die Tabelle raum zusammen. Ein Baustein ist falsch."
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
        "CREATE TABLE raum (",
        "  raumnr VARCHAR(5) PRIMARY KEY,",
        "  bezeichnung VARCHAR(40) NOT NULL,",
        "  plaetze INTEGER",
        ");"
       ],
       "ord": true,
       "ph": "Bausteine hierher ziehen"
      }
     ],
     "cards": [
      {
       "id": "p0",
       "x": "CREATE TABLE raum ("
      },
      {
       "id": "p1",
       "x": "  raumnr VARCHAR(5) PRIMARY KEY,"
      },
      {
       "id": "p2",
       "x": "  bezeichnung VARCHAR(40) NOT NULL,"
      },
      {
       "id": "p3",
       "x": "  plaetze INTEGER"
      },
      {
       "id": "p4",
       "x": ");"
      },
      {
       "id": "d0",
       "x": "  raumnr INTEGER PRIMARY KEY,",
       "why": "Raumnummern wie '2.14' enthalten einen Punkt. Das ist Text, keine ganze Zahl."
      }
     ],
     "sql": true,
     "base": ""
    }
   ],
   "tips": [
    "Zuerst kommt der Befehl mit dem Tabellennamen, zuletzt die schließende Klammer.",
    "Danach die Spalten: zuerst der Primärschlüssel, dann ___ und plaetze.",
    "Die Zeile mit INTEGER bei raumnr ist falsch – eine Raumnummer wie '2.14' ist Text."
   ],
   "solution": [
    {
     "t": "code",
     "code": "CREATE TABLE raum (\n  raumnr VARCHAR(5) PRIMARY KEY,\n  bezeichnung VARCHAR(40) NOT NULL,\n  plaetze INTEGER\n);"
    }
   ]
  },
  {
   "id": "A3",
   "nr": "3",
   "tier": "standard",
   "title": "Die Tabelle teilnehmer anlegen",
   "min": 7,
   "afb": "II",
   "vh": [
    3
   ],
   "x": {
    "e": "Legen Sie die Tabelle teilnehmer an. Schauen Sie ins Relationenmodell.",
    "s": "Legen Sie die Tabelle teilnehmer nach dem Relationenmodell an. Vor- und Nachname sind Pflichtfelder.",
    "f": "Legen Sie die Tabelle teilnehmer nach dem Relationenmodell an. Vor- und Nachname sind Pflichtfelder."
   },
   "items": [
    {
     "id": "a",
     "type": "sql",
     "lbl": null,
     "q": "Ihre Anweisung:",
     "solution": "CREATE TABLE teilnehmer (\n  teilnehmernr INTEGER PRIMARY KEY,\n  vorname VARCHAR(30) NOT NULL,\n  nachname VARCHAR(30) NOT NULL,\n  abteilung VARCHAR(30)\n);",
     "starter": "CREATE TABLE teilnehmer (\n  \n);"
    }
   ],
   "tips": [
    "Vier Spalten: teilnehmernr, vorname, nachname, abteilung. Welche ist der Primärschlüssel?",
    [
     {
      "t": "p",
      "x": "Das Gerüst:"
     },
     {
      "t": "code",
      "code": "CREATE TABLE teilnehmer (\n  teilnehmernr INTEGER ___,\n  vorname VARCHAR(30) ___,\n  nachname VARCHAR(30) ___,\n  abteilung VARCHAR(30)\n);"
     }
    ],
    [
     {
      "t": "p",
      "x": "Fast fertig – es fehlt nur noch der Zusatz für die Pflichtfelder:"
     },
     {
      "t": "code",
      "code": "CREATE TABLE teilnehmer (\n  teilnehmernr INTEGER PRIMARY KEY,\n  vorname VARCHAR(30) ___,\n  nachname VARCHAR(30) ___,\n  abteilung VARCHAR(30)\n);"
     }
    ]
   ],
   "solution": [
    {
     "t": "code",
     "code": "CREATE TABLE teilnehmer (\n  teilnehmernr INTEGER PRIMARY KEY,\n  vorname VARCHAR(30) NOT NULL,\n  nachname VARCHAR(30) NOT NULL,\n  abteilung VARCHAR(30)\n);"
    }
   ]
  },
  {
   "id": "A4",
   "nr": "4",
   "tier": "standard",
   "title": "Die Tabelle kurs mit Fremdschlüssel",
   "min": 9,
   "afb": "II",
   "vh": [
    3
   ],
   "x": {
    "e": "Legen Sie die Tabelle kurs an. Vergessen Sie den Fremdschlüssel nicht.",
    "s": "Legen Sie die Tabelle kurs mit allen Spalten aus dem Relationenmodell an. Der Titel ist Pflicht, raumnr verweist auf raum.",
    "f": "Legen Sie die Tabelle kurs mit allen Spalten aus dem Relationenmodell an. Der Titel ist Pflicht, raumnr verweist auf raum."
   },
   "items": [
    {
     "id": "a",
     "type": "sql",
     "lbl": null,
     "q": "Ihre Anweisung:",
     "solution": "CREATE TABLE kurs (\n  kursnr INTEGER PRIMARY KEY,\n  titel VARCHAR(60) NOT NULL,\n  kategorie VARCHAR(20),\n  beginn DATE,\n  tage INTEGER,\n  kosten DECIMAL(8,2),\n  raumnr VARCHAR(5),\n  FOREIGN KEY (raumnr) REFERENCES raum(raumnr)\n);",
     "starter": "CREATE TABLE kurs (\n  \n);"
    }
   ],
   "tips": [
    "Sieben Spalten wie im Relationenmodell. Am Ende kommt eine Zeile für den Fremdschlüssel.",
    [
     {
      "t": "p",
      "x": "Das Gerüst:"
     },
     {
      "t": "code",
      "code": "CREATE TABLE kurs (\n  kursnr INTEGER PRIMARY KEY,\n  titel VARCHAR(60) NOT NULL,\n  kategorie VARCHAR(20),\n  beginn ___,\n  tage INTEGER,\n  kosten ___,\n  raumnr VARCHAR(5),\n  FOREIGN KEY (___) REFERENCES ___(___)\n);"
     }
    ],
    [
     {
      "t": "p",
      "x": "Fast fertig – nur die Fremdschlüsselzeile fehlt:"
     },
     {
      "t": "code",
      "code": "CREATE TABLE kurs (\n  kursnr INTEGER PRIMARY KEY,\n  titel VARCHAR(60) NOT NULL,\n  kategorie VARCHAR(20),\n  beginn DATE,\n  tage INTEGER,\n  kosten DECIMAL(8,2),\n  raumnr VARCHAR(5),\n  ___\n);"
     }
    ]
   ],
   "solution": [
    {
     "t": "code",
     "code": "CREATE TABLE kurs (\n  kursnr INTEGER PRIMARY KEY,\n  titel VARCHAR(60) NOT NULL,\n  kategorie VARCHAR(20),\n  beginn DATE,\n  tage INTEGER,\n  kosten DECIMAL(8,2),\n  raumnr VARCHAR(5),\n  FOREIGN KEY (raumnr) REFERENCES raum(raumnr)\n);"
    }
   ]
  },
  {
   "id": "A5",
   "nr": "5",
   "tier": "standard",
   "title": "Fehler in der Tabelle buchung",
   "min": 6,
   "afb": "II",
   "vh": [
    4
   ],
   "x": {
    "e": "Ein Kollege hat die Tabelle buchung angelegt. Klicken Sie die falschen Zeilen an.",
    "s": "Prüfen Sie die Anweisung eines Kollegen für die Tabelle buchung. Markieren Sie die fehlerhaften Zeilen.",
    "f": "Prüfen Sie die Anweisung eines Kollegen für die Tabelle buchung. Markieren Sie die fehlerhaften Zeilen."
   },
   "items": [
    {
     "id": "a",
     "type": "bugs",
     "lines": [
      "CREATE TABLE buchung (",
      "  kursnr INTEGER PRIMARY KEY,",
      "  teilnehmernr INTEGER,",
      "  gebucht_am DATE",
      "  FOREIGN KEY (kursnr) REFERENCES kurs(kursnr),",
      "  FOREIGN KEY (teilnehmernr) REFERENCES raum(raumnr)",
      ");"
     ],
     "errors": {
      "2": "Nur kursnr als Primärschlüssel heißt: Jeder Kurs dürfte nur einmal gebucht werden. Der Primärschlüssel besteht aus kursnr und teilnehmernr: PRIMARY KEY (kursnr, teilnehmernr).",
      "6": "teilnehmernr verweist auf die Tabelle teilnehmer, nicht auf raum: REFERENCES teilnehmer(teilnehmernr).",
      "4|5": "Nach gebucht_am DATE fehlt ein Komma."
     }
    }
   ],
   "tips": [
    "Prüfen Sie Primärschlüssel, Kommas und das Ziel jedes Fremdschlüssels.",
    "Es sind drei Fehler. Einer betrifft ein fehlendes Satzzeichen, einer den Primärschlüssel, einer ein falsches ___.",
    "Zeile 2: Kann jeder Kurs nur einmal gebucht werden? Zeile 4: Was fehlt am Ende? Zeile 6: Worauf verweist teilnehmernr?"
   ],
   "solution": [
    {
     "t": "ul",
     "items": [
      "Zeile 2: PRIMARY KEY gehört zu beiden Spalten – eigene Zeile PRIMARY KEY (kursnr, teilnehmernr).",
      "Zeile 4: Komma fehlt.",
      "Zeile 6: REFERENCES teilnehmer(teilnehmernr)."
     ]
    }
   ]
  },
  {
   "id": "A6",
   "nr": "6",
   "tier": "standard",
   "title": "In welcher Reihenfolge anlegen?",
   "min": 4,
   "afb": "II",
   "vh": [
    2,
    4
   ],
   "x": {
    "e": "Die vier Tabellen müssen nacheinander angelegt werden. Welche Reihenfolge klappt?",
    "s": "Bestimmen Sie eine Reihenfolge, in der die vier Tabellen angelegt werden können, und begründen Sie.",
    "f": "Bestimmen Sie eine Reihenfolge, in der die vier Tabellen angelegt werden können, und begründen Sie."
   },
   "items": [
    {
     "id": "a",
     "type": "mc",
     "lbl": "a",
     "q": "Welche Reihenfolge funktioniert?",
     "opts": [
      "raum, teilnehmer, kurs, buchung",
      "buchung, kurs, teilnehmer, raum",
      "kurs, raum, buchung, teilnehmer"
     ],
     "a": [
      0
     ],
     "why": {
      "1": "buchung verweist auf kurs und teilnehmer – die gibt es zu Beginn noch nicht.",
      "2": "kurs verweist auf raum – raum muss vorher da sein."
     }
    },
    {
     "id": "b",
     "type": "open",
     "lbl": "b",
     "q": "Warum muss buchung als letzte Tabelle angelegt werden?"
    }
   ],
   "tips": [
    "Welche Tabellen haben keinen Fremdschlüssel? Die können sofort angelegt werden.",
    "raum und teilnehmer haben keine Fremdschlüssel. kurs braucht ___, buchung braucht kurs und teilnehmer.",
    "Zuerst raum und teilnehmer, dann kurs, dann …"
   ],
   "solution": [
    {
     "t": "ul",
     "items": [
      "a) raum, teilnehmer, kurs, buchung (teilnehmer und raum dürfen auch getauscht sein)",
      "b) buchung hat zwei Fremdschlüssel – auf kurs und auf teilnehmer. Beide Tabellen müssen schon existieren."
     ]
    }
   ]
  },
  {
   "id": "A7",
   "nr": "7",
   "tier": "experte",
   "title": "Die Tabelle buchung richtig anlegen",
   "min": 8,
   "afb": "III",
   "vh": [
    3
   ],
   "x": {
    "e": "Legen Sie die Tabelle buchung richtig an: zwei Spalten als Primärschlüssel, zwei Fremdschlüssel.",
    "s": "Legen Sie die Tabelle buchung korrekt an – mit zusammengesetztem Primärschlüssel und zwei Fremdschlüsseln.",
    "f": "Legen Sie die Tabelle buchung korrekt an – mit zusammengesetztem Primärschlüssel und zwei Fremdschlüsseln."
   },
   "items": [
    {
     "id": "a",
     "type": "sql",
     "lbl": null,
     "q": "Ihre Anweisung:",
     "solution": "CREATE TABLE buchung (\n  kursnr INTEGER,\n  teilnehmernr INTEGER,\n  gebucht_am DATE,\n  PRIMARY KEY (kursnr, teilnehmernr),\n  FOREIGN KEY (kursnr) REFERENCES kurs(kursnr),\n  FOREIGN KEY (teilnehmernr) REFERENCES teilnehmer(teilnehmernr)\n);",
     "starter": "CREATE TABLE buchung (\n  \n);"
    },
    {
     "id": "b",
     "type": "open",
     "lbl": "b",
     "q": "Warum reicht kursnr allein nicht als Primärschlüssel?"
    }
   ],
   "tips": [
    "Drei Spalten, danach eine Zeile für den Primärschlüssel und zwei Zeilen für die Fremdschlüssel.",
    [
     {
      "t": "p",
      "x": "Das Gerüst:"
     },
     {
      "t": "code",
      "code": "CREATE TABLE buchung (\n  kursnr INTEGER,\n  teilnehmernr INTEGER,\n  gebucht_am DATE,\n  PRIMARY KEY (___, ___),\n  FOREIGN KEY (kursnr) REFERENCES ___(___),\n  FOREIGN KEY (teilnehmernr) REFERENCES ___(___)\n);"
     }
    ],
    "Fast fertig: PRIMARY KEY (kursnr, teilnehmernr) – und die Fremdschlüssel zeigen auf kurs(kursnr) und teilnehmer(teilnehmernr)."
   ],
   "solution": [
    {
     "t": "code",
     "code": "CREATE TABLE buchung (\n  kursnr INTEGER,\n  teilnehmernr INTEGER,\n  gebucht_am DATE,\n  PRIMARY KEY (kursnr, teilnehmernr),\n  FOREIGN KEY (kursnr) REFERENCES kurs(kursnr),\n  FOREIGN KEY (teilnehmernr) REFERENCES teilnehmer(teilnehmernr)\n);"
    },
    {
     "t": "p",
     "x": "b) Ein Kurs hat viele Teilnehmer. Mit kursnr allein könnte jeder Kurs nur eine einzige Buchung haben."
    }
   ]
  }
 ],
 "quiz": [
  {
   "type": "mc",
   "q": "Welcher Datentyp passt zu einem Geldbetrag?",
   "opts": [
    "DECIMAL(8,2)",
    "INTEGER",
    "DATE",
    "VARCHAR(8)"
   ],
   "a": [
    0
   ],
   "expl": "Zwei Nachkommastellen."
  },
  {
   "type": "mc",
   "q": "Was bedeutet NOT NULL?",
   "opts": [
    "Das Feld darf nicht leer sein.",
    "Der Wert darf nicht 0 sein.",
    "Die Spalte ist der Primärschlüssel.",
    "Die Tabelle ist leer."
   ],
   "a": [
    0
   ],
   "expl": "Pflichtfeld."
  },
  {
   "type": "mc",
   "q": "Welche Tabelle legt man zuerst an?",
   "opts": [
    "eine ohne Fremdschlüssel",
    "die mit den meisten Spalten",
    "buchung",
    "egal"
   ],
   "a": [
    0
   ],
   "expl": "Fremdschlüssel brauchen ihr Ziel."
  },
  {
   "type": "mc",
   "q": "Wie schreibt man einen Primärschlüssel aus zwei Spalten?",
   "opts": [
    "PRIMARY KEY (kursnr, teilnehmernr)",
    "kursnr PRIMARY KEY, teilnehmernr PRIMARY KEY",
    "KEY kursnr + teilnehmernr",
    "DOUBLE KEY"
   ],
   "a": [
    0
   ],
   "expl": "Eigene Zeile."
  },
  {
   "type": "mc",
   "q": "Womit endet eine SQL-Anweisung?",
   "opts": [
    "mit ;",
    "mit .",
    "mit }",
    "mit nichts"
   ],
   "a": [
    0
   ],
   "expl": "Semikolon."
  }
 ],
 "reflexion": {
  "q": "Was hat Ihnen das Relationenmodell beim Anlegen der Tabellen geholfen?",
  "a": "Es nennt alle Tabellen, Spalten und Schlüssel. Man muss es nur noch in SQL übersetzen – und an den Fremdschlüsseln sieht man die Reihenfolge."
 },
 "eigen": true,
 "bild": {
  "id": "IMG-12.2-E07-01",
  "alt": "Freundliche Bauarbeiter setzen aus Bauteilen vier leere, beschriftungslose Regale (Tabellen) zusammen.",
  "prompt": "Flache Vektor-Illustration im freundlichen Lehrbuchstil, Pastellfarben (Gelb #FFF1A8, Hellblau #CFE3FF, Mintgrün #D3F2D9, Rosa #FFD6E2) mit Akzenten in Dunkelblau #2B3A8F, klare dunkle Konturen, leicht verspielt, heller Hintergrund (#FBFAF6). Ort: das helle Büro der wheresoft GmbH, eines kleinen Softwarehauses. Personen jugendlich bis jung erwachsen, divers, freundlich. Motiv: Freundliche Bauarbeiter setzen aus Bauteilen vier leere, beschriftungslose Regale (Tabellen) zusammen. Auf einem ausgerollten Bauplan sind Formen und Verbindungslinien zu sehen. Kein Text, keine Buchstaben, keine Ziffern, keine Logos im Bild.",
  "format": "16:9, mindestens 1600 × 900 Pixel"
 }
};
