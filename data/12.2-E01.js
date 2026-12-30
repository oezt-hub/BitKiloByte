/* 12.2-E01 (erzeugt mit tools/reihen/r5.js) */
window.CONTENT = window.CONTENT || {};
window.CONTENT["12.2-E01"] = {
 "situation": "Im Fahrtenbuch steht ein Transporter dreimal anders.",
 "ziel": {
  "e": "Am Ende der Lerneinheit können Sie zeigen, warum doppelte Daten zu Fehlern führen. Sie teilen eine Liste in Tabellen mit Schlüsseln auf.",
  "s": "Am Ende der Lerneinheit können Sie erklären, was Redundanz ist und welche Fehler (Anomalien) sie verursacht. Sie zerlegen eine Liste in Tabellen und zeigen Tabelle, Datensatz, Attribut, Primärschlüssel und Fremdschlüssel am Beispiel.",
  "f": "Am Ende der Lerneinheit können Sie erklären, was Redundanz ist und welche Fehler (Anomalien) sie verursacht. Sie zerlegen eine Liste in Tabellen und zeigen Tabelle, Datensatz, Attribut, Primärschlüssel und Fremdschlüssel am Beispiel."
 },
 "ichkann": [
  "Ich kann [[Redundanz]] in einer Liste finden und erklären, wie daraus [[Inkonsistenz]] entsteht.",
  "Ich kann die drei [[Anomalie|Anomalien]] an einem Beispiel unterscheiden.",
  "Ich kann eine Liste in Tabellen mit [[Primärschlüssel]] und [[Fremdschlüssel]] zerlegen."
 ],
 "begriffe": [
  "Redundanz",
  "Inkonsistenz",
  "Anomalie",
  "Tabelle",
  "Datensatz",
  "Primärschlüssel",
  "Fremdschlüssel"
 ],
 "einstieg": [
  {
   "id": "a",
   "type": "mc",
   "lbl": "a",
   "q": "In 12.1 hatte jedes Objekt Attribute. Was ist ein Attribut?",
   "opts": [
    "eine Eigenschaft, die jedes Objekt der Klasse hat",
    "eine Methode, die etwas ausgibt",
    "eine ganze Liste von Objekten"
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
    "e": "Schauen Sie auf Herrn Schröders Auswertung. Er hat drei Fahrzeuge. Warum stehen dort vier?",
    "s": "Herr Schröder hat drei Fahrzeuge, seine Auswertung zeigt aber vier. Vermuten Sie: Woran liegt das?",
    "f": "Herr Schröder hat drei Fahrzeuge, seine Auswertung zeigt aber vier. Vermuten Sie: Woran liegt das?"
   }
  }
 ],
 "einstiegLsg": [
  {
   "t": "ul",
   "items": [
    "a) eine Eigenschaft, die jedes Objekt der Klasse hat (zum Beispiel name oder ort)",
    "b) Der Transporter (Fahrzeug 3) ist in drei verschiedenen Schreibweisen eingetragen. Die Tabellenkalkulation hält sie für verschiedene Fahrzeuge."
   ]
  }
 ],
 "info": [
  {
   "title": "Das Fahrtenbuch von Herrn Schröder",
   "blocks": [
    {
     "t": "p",
     "x": {
      "e": "Herr Schröder trägt jede Dienstfahrt in eine große Liste ein. In jeder Zeile stehen die Fahrt, das Fahrzeug und die Person.",
      "s": "Herr Schröder aus der Verwaltung führt das Fahrtenbuch der wheresoft GmbH als **eine große Liste** in der Tabellenkalkulation. Jede Zeile enthält eine Fahrt – und dazu jedes Mal wieder das Fahrzeug und die Person, die gefahren ist.",
      "f": "Herr Schröder aus der Verwaltung führt das Fahrtenbuch der wheresoft GmbH als **eine große Liste** in der Tabellenkalkulation. Jede Zeile enthält eine Fahrt – und dazu jedes Mal wieder das Fahrzeug und die Person, die gefahren ist."
     }
    },
    {
     "t": "table",
     "head": [
      "**fahrtnr**",
      "**datum**",
      "**fahrzeugnr**",
      "**kennzeichen**",
      "**modell**",
      "**persnr**",
      "**name**",
      "**abteilung**",
      "**km**",
      "**zweck**"
     ],
     "rows": [
      [
       "501",
       "04.11.2026",
       "1",
       "K-WS 101",
       "VW ID.3",
       "201",
       "Sabine Krüger",
       "Vertrieb",
       "46",
       "Kundentermin Bäckerei Hoffmann"
      ],
      [
       "502",
       "05.11.2026",
       "3",
       "K-WS 12",
       "Ford Transit",
       "202",
       "Murat Aydın",
       "Support",
       "112",
       "Kassen ausliefern"
      ],
      [
       "503",
       "11.11.2026",
       "1",
       "K-WS 101",
       "VW ID.3",
       "203",
       "Lena Vogt",
       "Vertrieb",
       "38",
       "Messe Köln"
      ],
      [
       "504",
       "18.11.2026",
       "3",
       "K-WS 12",
       "Ford Transit Custom",
       "202",
       "Murat Aydın",
       "Support",
       "95",
       "Kassen ausliefern"
      ],
      [
       "505",
       "19.11.2026",
       "3",
       "K-WS12",
       "Ford Transit",
       "204",
       "Paul Richter",
       "Support",
       "60",
       "Installation Elektro Arslan"
      ]
     ]
    },
    {
     "t": "p",
     "x": {
      "e": "Am Monatsende will er wissen: Wie viele Kilometer ist jedes Fahrzeug gefahren? Seine Auswertung zeigt vier Fahrzeuge. Er hat aber nur drei.",
      "s": "Am Monatsende wertet er aus, wie viele Kilometer jedes Fahrzeug gefahren ist. Das Ergebnis zeigt **vier** Fahrzeuge – die wheresoft GmbH hat aber nur drei:",
      "f": "Am Monatsende wertet er aus, wie viele Kilometer jedes Fahrzeug gefahren ist. Das Ergebnis zeigt **vier** Fahrzeuge – die wheresoft GmbH hat aber nur drei:"
     }
    },
    {
     "t": "table",
     "head": [
      "**Fahrzeug laut Liste**",
      "**km im November**"
     ],
     "rows": [
      [
       "K-WS 101 · VW ID.3",
       "84"
      ],
      [
       "K-WS 12 · Ford Transit",
       "112"
      ],
      [
       "K-WS 12 · Ford Transit Custom",
       "95"
      ],
      [
       "K-WS12 · Ford Transit",
       "60"
      ]
     ]
    }
   ]
  },
  {
   "title": "Redundanz und ihre Folgen",
   "blocks": [
    {
     "t": "p",
     "x": {
      "e": "Das Fahrzeug 3 steht in drei Zeilen. Jedes Mal wurden Kennzeichen und Modell neu getippt. Das nennt man **Redundanz**: Dieselbe Angabe steht mehrmals da.",
      "s": "Kennzeichen und Modell des Fahrzeugs 3 stehen in drei Zeilen – jedes Mal neu getippt. Dieselbe Angabe mehrfach zu speichern, heißt **Redundanz**.",
      "f": "Kennzeichen und Modell des Fahrzeugs 3 stehen in drei Zeilen – jedes Mal neu getippt. Dieselbe Angabe mehrfach zu speichern, heißt **Redundanz**."
     }
    },
    {
     "t": "p",
     "x": {
      "e": "Einmal wurde „Ford Transit Custom“ getippt, einmal „K-WS12“ ohne Leerzeichen. Jetzt passen die Daten nicht mehr zusammen. Das heißt **Inkonsistenz**.",
      "s": "Einmal steht „Ford Transit Custom“, einmal „K-WS12“ ohne Leerzeichen. Die Daten widersprechen sich – sie sind **inkonsistent**. Redundanz führt früher oder später zu Inkonsistenz.",
      "f": "Einmal steht „Ford Transit Custom“, einmal „K-WS12“ ohne Leerzeichen. Die Daten widersprechen sich – sie sind **inkonsistent**. Redundanz führt früher oder später zu Inkonsistenz."
     }
    },
    {
     "t": "table",
     "head": [
      "**Anomalie**",
      "**Was passiert?**",
      "**Beispiel im Fahrtenbuch**"
     ],
     "rows": [
      [
       "Änderungsanomalie",
       {
        "e": "Man muss viele Zeilen ändern. Vergisst man eine, widersprechen sich die Daten.",
        "s": "Eine Änderung muss in vielen Zeilen gemacht werden; vergisst man eine, entsteht Inkonsistenz.",
        "f": "Eine Änderung muss in vielen Zeilen gemacht werden; vergisst man eine, entsteht Inkonsistenz."
       },
       "Der Transporter bekommt ein neues Kennzeichen: alle Zeilen mit Fahrzeug 3 ändern."
      ],
      [
       "Einfügeanomalie",
       {
        "e": "Man kann etwas erst eintragen, wenn es auch etwas anderes gibt.",
        "s": "Neue Daten lassen sich nur zusammen mit anderen Daten eintragen.",
        "f": "Neue Daten lassen sich nur zusammen mit anderen Daten eintragen."
       },
       "Ein neues E-Auto ist da. Es steht erst in der Liste, wenn jemand damit gefahren ist."
      ],
      [
       "Löschanomalie",
       {
        "e": "Man löscht etwas und verliert dabei andere Daten.",
        "s": "Beim Löschen gehen Daten verloren, die man noch braucht.",
        "f": "Beim Löschen gehen Daten verloren, die man noch braucht."
       },
       "Fahrt 505 wird gelöscht. Danach weiß niemand mehr, dass Paul Richter im Support arbeitet."
      ]
     ]
    }
   ]
  },
  {
   "title": "Die Lösung: mehrere Tabellen",
   "blocks": [
    {
     "t": "p",
     "x": {
      "e": "Jedes Fahrzeug und jede Person stehen nur noch **einmal** da. Die Fahrt merkt sich nur die Nummern.",
      "s": "Die Liste wird in drei Tabellen zerlegt. Jedes Fahrzeug und jeder Mitarbeiter steht nur noch **einmal** da. Die Tabelle fahrt speichert nur noch die **Nummern** von Fahrzeug und Person.",
      "f": "Die Liste wird in drei Tabellen zerlegt. Jedes Fahrzeug und jeder Mitarbeiter steht nur noch **einmal** da. Die Tabelle fahrt speichert nur noch die **Nummern** von Fahrzeug und Person."
     }
    },
    {
     "t": "rel",
     "title": "Die drei Tabellen (Primärschlüssel unterstrichen, Fremdschlüssel mit ↑)",
     "tabs": [
      {
       "n": "mitarbeiter",
       "a": [
        "persnr",
        "name",
        "abteilung"
       ],
       "pk": [
        "persnr"
       ]
      },
      {
       "n": "fahrzeug",
       "a": [
        "fahrzeugnr",
        "kennzeichen",
        "modell"
       ],
       "pk": [
        "fahrzeugnr"
       ]
      },
      {
       "n": "fahrt",
       "a": [
        "fahrtnr",
        "datum",
        "km",
        "zweck",
        "persnr",
        "fahrzeugnr"
       ],
       "pk": [
        "fahrtnr"
       ],
       "fk": [
        "persnr",
        "fahrzeugnr"
       ]
      }
     ]
    },
    {
     "t": "p",
     "x": "**Tabelle fahrzeug**",
     "more": true
    },
    {
     "t": "table",
     "head": [
      "**fahrzeugnr**",
      "**kennzeichen**",
      "**modell**"
     ],
     "rows": [
      [
       "1",
       "K-WS 101",
       "VW ID.3"
      ],
      [
       "2",
       "K-WS 102",
       "Škoda Octavia"
      ],
      [
       "3",
       "K-WS 12",
       "Ford Transit"
      ]
     ],
     "more": true,
     "moreLabel": "Die drei Tabellen mit allen Zeilen"
    },
    {
     "t": "p",
     "x": "**Tabelle mitarbeiter**",
     "more": true
    },
    {
     "t": "table",
     "head": [
      "**persnr**",
      "**name**",
      "**abteilung**"
     ],
     "rows": [
      [
       "201",
       "Sabine Krüger",
       "Vertrieb"
      ],
      [
       "202",
       "Murat Aydın",
       "Support"
      ],
      [
       "203",
       "Lena Vogt",
       "Vertrieb"
      ],
      [
       "204",
       "Paul Richter",
       "Support"
      ]
     ],
     "more": true
    },
    {
     "t": "p",
     "x": "**Tabelle fahrt**",
     "more": true
    },
    {
     "t": "table",
     "head": [
      "**fahrtnr**",
      "**datum**",
      "**km**",
      "**zweck**",
      "**persnr**",
      "**fahrzeugnr**"
     ],
     "rows": [
      [
       "501",
       "04.11.2026",
       "46",
       "Kundentermin Bäckerei Hoffmann",
       "201",
       "1"
      ],
      [
       "502",
       "05.11.2026",
       "112",
       "Kassen ausliefern",
       "202",
       "3"
      ],
      [
       "503",
       "11.11.2026",
       "38",
       "Messe Köln",
       "203",
       "1"
      ],
      [
       "504",
       "18.11.2026",
       "95",
       "Kassen ausliefern",
       "202",
       "3"
      ],
      [
       "505",
       "19.11.2026",
       "60",
       "Installation Elektro Arslan",
       "204",
       "3"
      ]
     ],
     "more": true
    },
    {
     "t": "box",
     "kind": "merke",
     "x": {
      "e": "Ändert sich das Kennzeichen, ändert man **eine** Zeile in fahrzeug. Alle Fahrten zeigen dann das neue Kennzeichen.",
      "s": "Ändert sich das Kennzeichen, ändert man genau **eine** Zeile in der Tabelle fahrzeug. Alle Fahrten verweisen über die fahrzeugnr darauf – Widersprüche sind nicht mehr möglich.",
      "f": "Ändert sich das Kennzeichen, ändert man genau **eine** Zeile in der Tabelle fahrzeug. Alle Fahrten verweisen über die fahrzeugnr darauf – Widersprüche sind nicht mehr möglich."
     }
    },
    {
     "t": "anim",
     "kind": "bild",
     "title": "Ein neues Kennzeichen: drei Zeilen oder eine",
     "szene": "<div class=\"ba-2\" style=\"align-items:center\"><div><p class=\"ba-t p\">Die große Liste (Auszug)</p><table class=\"ba-erg\"><tr><th>fahrtnr</th><th>fahrzeugnr</th><th>kennzeichen</th><th>name</th></tr><tr><td>501</td><td>1</td><td>K-WS 101</td><td>Sabine Krüger</td></tr><tr><td>502</td><td>3</td><td><span class=\"k\" data-k=\"l2\">K-WS 12</span></td><td>Murat Aydın</td></tr><tr><td>503</td><td>1</td><td>K-WS 101</td><td>Lena Vogt</td></tr><tr><td>504</td><td>3</td><td><span class=\"k\" data-k=\"l4\">K-WS 12</span></td><td>Murat Aydın</td></tr><tr><td>505</td><td>3</td><td><span class=\"k\" data-k=\"l5\">K-WS12</span></td><td>Paul Richter</td></tr></table></div>\n<div class=\"ba-o\"><p><small>Neues Kennzeichen für den Transporter:</small></p><p><span class=\"k\" data-k=\"neu\">K-WS 40</span></p><p><small>Zeilen geändert:&nbsp;</small><span class=\"k\" data-k=\"anz\">0</span></p></div></div>\n<div class=\"ba-2\" style=\"column-gap:90px;align-items:center\"><div><p class=\"ba-t p\">Tabelle fahrt (Auszug)</p><table class=\"ba-erg\"><tr><th>fahrtnr</th><th>persnr</th><th>fahrzeugnr</th></tr><tr><td>501</td><td>201</td><td>1</td></tr><tr><td>502</td><td>202</td><td><span class=\"k\" data-k=\"r2\">3</span></td></tr><tr><td>503</td><td>203</td><td>1</td></tr><tr><td>504</td><td>202</td><td><span class=\"k\" data-k=\"r4\">3</span></td></tr><tr><td>505</td><td>204</td><td><span class=\"k\" data-k=\"r5\">3</span></td></tr></table></div>\n<div><p class=\"ba-t p\">Tabelle fahrzeug</p><table class=\"ba-erg\"><tr><th>fahrzeugnr</th><th>kennzeichen</th><th>modell</th></tr><tr><td>1</td><td>K-WS 101</td><td>VW ID.3</td></tr><tr><td>2</td><td>K-WS 102</td><td>Škoda Octavia</td></tr><tr><td><span class=\"k\" data-k=\"z3\">3</span></td><td><span class=\"k\" data-k=\"fk\">K-WS 12</span></td><td>Ford Transit</td></tr></table></div></div>",
     "steps": [
      {
       "x": "Oben steht die große Liste, unten stehen die Tabellen. Der Transporter bekommt ein neues Kennzeichen: K‑WS 40.",
       "f": {
        "neu": "w"
       }
      },
      {
       "x": "In der Liste steht das Kennzeichen in jeder Fahrt. Herr Schröder sucht nach „K-WS 12“ und ändert die erste Zeile.",
       "f": {
        "neu": "w",
        "l2": "g"
       },
       "t": {
        "l2": "K-WS 40",
        "anz": "1"
       },
       "flug": [
        [
         "K-WS 40",
         "neu",
         "l2",
         "g"
        ]
       ],
       "halt": [
        "anz"
       ]
      },
      {
       "x": "Dann ändert er die zweite Zeile.",
       "f": {
        "neu": "w",
        "l4": "g"
       },
       "t": {
        "l2": "K-WS 40",
        "l4": "K-WS 40",
        "anz": "2"
       },
       "flug": [
        [
         "K-WS 40",
         "neu",
         "l4",
         "g"
        ]
       ],
       "halt": [
        "anz"
       ]
      },
      {
       "x": "In Fahrt 505 steht das Kennzeichen ohne Leerzeichen. Die Suche findet diese Zeile nicht, sie bleibt alt.",
       "f": {
        "l5": "r"
       },
       "t": {
        "l2": "K-WS 40",
        "l4": "K-WS 40",
        "anz": "2"
       }
      },
      {
       "x": "Jetzt hat ein Fahrzeug zwei Kennzeichen. Die Daten sind **inkonsistent**. Das ist die Änderungsanomalie.",
       "f": {
        "l2": "r",
        "l4": "r",
        "l5": "r"
       },
       "t": {
        "l2": "K-WS 40",
        "l4": "K-WS 40",
        "anz": "2"
       }
      },
      {
       "x": "In den Tabellen steht das Kennzeichen nur an einer Stelle. **Eine** Änderung genügt.",
       "f": {
        "neu": "w",
        "fk": "g"
       },
       "t": {
        "l2": "K-WS 40",
        "l4": "K-WS 40",
        "fk": "K-WS 40",
        "anz": "1"
       },
       "flug": [
        [
         "K-WS 40",
         "neu",
         "fk",
         "g"
        ]
       ],
       "halt": [
        "anz"
       ]
      },
      {
       "x": "Alle drei Fahrten verweisen mit der `fahrzeugnr` 3 auf diese Zeile. Sie passen damit sofort zum neuen Kennzeichen.",
       "f": {
        "r2": "w",
        "r4": "w",
        "r5": "w",
        "z3": "w",
        "fk": "g"
       },
       "t": {
        "l2": "K-WS 40",
        "l4": "K-WS 40",
        "fk": "K-WS 40",
        "anz": "1"
       },
       "pf": [
        "p2",
        "p4",
        "p5"
       ]
      }
     ],
     "pfeile": {
      "p2": [
       "r2",
       "z3",
       "w"
      ],
      "p4": [
       "r4",
       "z3",
       "w"
      ],
      "p5": [
       "r5",
       "z3",
       "w"
      ]
     },
     "quiz": {
      "5": {
       "q": "Nun dieselbe Änderung in den Tabellen. Wie viele Zeilen muss Herr Schröder ändern?",
       "opts": [
        "eine",
        "drei",
        "fünf"
       ],
       "ok": 0,
       "why": "Das Kennzeichen steht nur in der Tabelle fahrzeug, und dort nur einmal."
      }
     }
    }
   ]
  },
  {
   "title": "Die Grundbegriffe",
   "blocks": [
    {
     "t": "table",
     "head": [
      "**Begriff**",
      "**Bedeutung**",
      "**Beispiel**"
     ],
     "rows": [
      [
       "Tabelle",
       {
        "e": "eine Sammlung gleichartiger Daten",
        "s": "speichert gleichartige Datensätze",
        "f": "speichert gleichartige Datensätze"
       },
       "fahrzeug"
      ],
      [
       "Datensatz",
       {
        "e": "eine Zeile",
        "s": "eine Zeile der Tabelle",
        "f": "eine Zeile der Tabelle"
       },
       "3 · K-WS 12 · Ford Transit"
      ],
      [
       "Attribut",
       {
        "e": "eine Spalte",
        "s": "eine Spalte der Tabelle (eine Eigenschaft)",
        "f": "eine Spalte der Tabelle (eine Eigenschaft)"
       },
       "modell"
      ],
      [
       "Primärschlüssel",
       {
        "e": "macht jede Zeile eindeutig",
        "s": "identifiziert jeden Datensatz eindeutig; ändert sich nie",
        "f": "identifiziert jeden Datensatz eindeutig; ändert sich nie"
       },
       "fahrzeugnr in fahrzeug"
      ],
      [
       "Fremdschlüssel",
       {
        "e": "zeigt auf eine Zeile in einer anderen Tabelle",
        "s": "verweist auf den Primärschlüssel einer anderen Tabelle",
        "f": "verweist auf den Primärschlüssel einer anderen Tabelle"
       },
       "fahrzeugnr in fahrt"
      ]
     ]
    },
    {
     "t": "box",
     "kind": "tipp",
     "x": {
      "e": "Das Kennzeichen ist kein guter Primärschlüssel. Es kann sich ändern, zum Beispiel nach einem Umzug.",
      "s": "Warum nicht das Kennzeichen als Primärschlüssel? Es kann sich ändern – etwa wenn der Fuhrpark umzieht. Ein Primärschlüssel muss eindeutig sein und darf sich **nie** ändern. Deshalb vergibt Herr Schröder eine fahrzeugnr.",
      "f": "Warum nicht das Kennzeichen als Primärschlüssel? Es kann sich ändern – etwa wenn der Fuhrpark umzieht. Ein Primärschlüssel muss eindeutig sein und darf sich **nie** ändern. Deshalb vergibt Herr Schröder eine fahrzeugnr."
     }
    }
   ]
  },
  {
   "title": "Das kennen Sie schon aus 12.1",
   "blocks": [
    {
     "t": "p",
     "x": {
      "e": "In Java hatte ein Artikel ein Attribut `lieferant`. Es zeigte auf ein Lieferant-Objekt. In der Datenbank macht das der **Fremdschlüssel**.",
      "s": "In der Lagerverwaltung (12.1) hatte jeder Artikel ein Attribut `lieferant`, das auf ein Lieferant-Objekt verwies – die Lieferantendaten gab es nur einmal. In der Datenbank übernimmt diese Aufgabe der **Fremdschlüssel**: Die Fahrt verweist mit der fahrzeugnr auf genau ein Fahrzeug.",
      "f": "In der Lagerverwaltung (12.1) hatte jeder Artikel ein Attribut `lieferant`, das auf ein Lieferant-Objekt verwies – die Lieferantendaten gab es nur einmal. In der Datenbank übernimmt diese Aufgabe der **Fremdschlüssel**: Die Fahrt verweist mit der fahrzeugnr auf genau ein Fahrzeug."
     },
     "more": true,
     "moreLabel": "Das kennen Sie schon aus 12.1"
    }
   ]
  }
 ],
 "aufgaben": [
  {
   "id": "A1",
   "nr": "1",
   "tier": "basis",
   "title": "Wohin gehört die Angabe?",
   "min": 4,
   "afb": "I",
   "vh": [
    1
   ],
   "x": {
    "e": "Ziehen Sie jede Spalte des Fahrtenbuchs zu dem, was sie beschreibt.",
    "s": "Ordnen Sie die Spalten des Fahrtenbuchs zu: Beschreiben sie das Fahrzeug, die Person oder die einzelne Fahrt?",
    "f": "Ordnen Sie die Spalten des Fahrtenbuchs zu: Beschreiben sie das Fahrzeug, die Person oder die einzelne Fahrt?"
   },
   "items": [
    {
     "id": "a",
     "type": "dd",
     "lbl": null,
     "q": null,
     "lay": "groups",
     "zones": [
      {
       "id": "g0",
       "label": "Fahrzeug",
       "want": [
        "kennzeichen",
        "modell"
       ]
      },
      {
       "id": "g1",
       "label": "Mitarbeiter",
       "want": [
        "name",
        "abteilung"
       ]
      },
      {
       "id": "g2",
       "label": "Fahrt",
       "want": [
        "datum",
        "km",
        "zweck"
       ]
      }
     ],
     "cards": [
      {
       "id": "c0_0",
       "x": "kennzeichen",
       "why": "Das Kennzeichen ändert sich nicht von Fahrt zu Fahrt. Es beschreibt das Fahrzeug."
      },
      {
       "id": "c0_1",
       "x": "modell",
       "why": "Das Modell beschreibt das Fahrzeug."
      },
      {
       "id": "c1_0",
       "x": "name",
       "why": "Der Name beschreibt die Person."
      },
      {
       "id": "c1_1",
       "x": "abteilung",
       "why": "Die Abteilung beschreibt die Person."
      },
      {
       "id": "c2_0",
       "x": "datum",
       "why": "Das Datum ist bei jeder Fahrt anders."
      },
      {
       "id": "c2_1",
       "x": "km",
       "why": "Die Kilometer sind bei jeder Fahrt anders."
      },
      {
       "id": "c2_2",
       "x": "zweck",
       "why": "Der Zweck ist bei jeder Fahrt anders."
      }
     ],
     "code": false
    }
   ],
   "tips": [
    "Fragen Sie bei jeder Spalte: Ist der Wert bei jeder Fahrt anders – oder bleibt er gleich, solange es um dasselbe Fahrzeug oder dieselbe Person geht?",
    "Was bei jeder Fahrt anders ist, gehört zur Fahrt. Was beim Fahrzeug 3 immer gleich sein sollte, gehört zum Fahrzeug.",
    "Zur Fahrt: datum, km, zweck. Zum Fahrzeug: kennzeichen, modell. Wohin gehören name und abteilung?"
   ],
   "solution": [
    {
     "t": "ul",
     "items": [
      "Fahrzeug: kennzeichen, modell",
      "Mitarbeiter: name, abteilung",
      "Fahrt: datum, km, zweck"
     ]
    }
   ]
  },
  {
   "id": "A2",
   "nr": "2",
   "tier": "basis",
   "title": "Redundanz finden",
   "min": 4,
   "afb": "I",
   "vh": [
    1
   ],
   "x": {
    "e": "Schauen Sie ins Fahrtenbuch in der Information.",
    "s": "Untersuchen Sie das Fahrtenbuch in der Information.",
    "f": "Untersuchen Sie das Fahrtenbuch in der Information."
   },
   "items": [
    {
     "id": "a",
     "type": "field",
     "lbl": "a",
     "q": {
      "e": "Wie oft stehen Kennzeichen und Modell des Fahrzeugs 3 im Ausschnitt?",
      "s": "Wie oft sind Kennzeichen und Modell des Fahrzeugs 3 im Ausschnitt gespeichert?",
      "f": "Wie oft sind Kennzeichen und Modell des Fahrzeugs 3 im Ausschnitt gespeichert?"
     },
     "num": 3,
     "ph": "Anzahl"
    },
    {
     "id": "b",
     "type": "field",
     "lbl": "b",
     "q": {
      "e": "Wie viele verschiedene Schreibweisen gibt es für das Fahrzeug 3?",
      "s": "Wie viele verschiedene Schreibweisen (Kennzeichen und Modell zusammen) gibt es für das Fahrzeug 3?",
      "f": "Wie viele verschiedene Schreibweisen (Kennzeichen und Modell zusammen) gibt es für das Fahrzeug 3?"
     },
     "num": 3,
     "ph": "Anzahl",
     "fb": [
      [
       "^\\s*2\\s*$",
       "Vergleichen Sie Zeile 502, 504 und 505 Zeichen für Zeichen – auch die Leerzeichen."
      ],
      [
       "^\\s*1\\s*$",
       "Schauen Sie genau hin: Modell und Kennzeichen sind nicht überall gleich geschrieben."
      ]
     ]
    },
    {
     "id": "c",
     "type": "mc",
     "lbl": "c",
     "q": "Warum zeigt die Auswertung vier Fahrzeuge?",
     "opts": [
      "Das Fahrzeug 3 ist in drei Schreibweisen eingetragen.",
      "Herr Schröder hat ein viertes Fahrzeug gekauft.",
      "Die Tabellenkalkulation rechnet falsch."
     ],
     "a": [
      0
     ],
     "why": {
      "1": "Laut Herrn Schröder gibt es nur drei Fahrzeuge. Schauen Sie auf die Schreibweisen.",
      "2": "Die Tabellenkalkulation rechnet richtig – sie hält nur verschiedene Schreibweisen für verschiedene Fahrzeuge."
     }
    }
   ],
   "tips": [
    "Suchen Sie alle Zeilen mit der fahrzeugnr 3.",
    "Es sind die Fahrten 502, 504 und 505. Vergleichen Sie dort Kennzeichen und Modell genau.",
    "502: K-WS 12 · Ford Transit. 504: K-WS 12 · Ford Transit Custom. Und 505?"
   ],
   "solution": [
    {
     "t": "ul",
     "items": [
      "a) dreimal (Fahrten 502, 504, 505)",
      "b) drei: „K-WS 12 · Ford Transit“, „K-WS 12 · Ford Transit Custom“, „K-WS12 · Ford Transit“",
      "c) Das Fahrzeug 3 ist in drei Schreibweisen eingetragen. Die Auswertung zählt jede Schreibweise als eigenes Fahrzeug."
     ]
    }
   ]
  },
  {
   "id": "A3",
   "nr": "3",
   "tier": "basis",
   "title": "Begriffe am Beispiel",
   "min": 5,
   "afb": "I",
   "vh": [
    1
   ],
   "x": {
    "e": "Ziehen Sie zu jedem Begriff das passende Beispiel aus den neuen Tabellen.",
    "s": "Ordnen Sie jedem Fachbegriff ein Beispiel aus den drei neuen Tabellen zu.",
    "f": "Ordnen Sie jedem Fachbegriff ein Beispiel aus den drei neuen Tabellen zu."
   },
   "items": [
    {
     "id": "a",
     "type": "dd",
     "lbl": null,
     "q": null,
     "lay": "pairs",
     "zones": [
      {
       "id": "z0",
       "label": "Tabelle",
       "want": [
        "fahrzeug mit allen Fahrzeugen"
       ],
       "one": true
      },
      {
       "id": "z1",
       "label": "Datensatz",
       "want": [
        "3 · K-WS 12 · Ford Transit"
       ],
       "one": true
      },
      {
       "id": "z2",
       "label": "Attribut",
       "want": [
        "die Spalte modell"
       ],
       "one": true
      },
      {
       "id": "z3",
       "label": "Primärschlüssel",
       "want": [
        "fahrzeugnr in der Tabelle fahrzeug"
       ],
       "one": true
      },
      {
       "id": "z4",
       "label": "Fremdschlüssel",
       "want": [
        "fahrzeugnr in der Tabelle fahrt"
       ],
       "one": true
      }
     ],
     "cards": [
      {
       "id": "c0",
       "x": "fahrzeug mit allen Fahrzeugen",
       "code": false,
       "why": "Eine Tabelle sammelt alle gleichartigen Datensätze – hier alle Fahrzeuge."
      },
      {
       "id": "c1",
       "x": "3 · K-WS 12 · Ford Transit",
       "code": false,
       "why": "Ein Datensatz ist eine ganze Zeile."
      },
      {
       "id": "c2",
       "x": "die Spalte modell",
       "code": false,
       "why": "Ein Attribut ist eine Spalte."
      },
      {
       "id": "c3",
       "x": "fahrzeugnr in der Tabelle fahrzeug",
       "code": false,
       "why": "Der Primärschlüssel macht jede Zeile seiner eigenen Tabelle eindeutig."
      },
      {
       "id": "c4",
       "x": "fahrzeugnr in der Tabelle fahrt",
       "code": false,
       "why": "Ein Fremdschlüssel steht in einer anderen Tabelle und verweist auf den Primärschlüssel."
      },
      {
       "id": "d0",
       "x": "Ford Transit und Ford Transit Custom",
       "code": false,
       "why": "Das ist ein Beispiel für Inkonsistenz – kein Teil einer Tabelle."
      }
     ]
    }
   ],
   "tips": [
    "Ein Datensatz ist waagerecht, ein Attribut senkrecht.",
    "Die fahrzeugnr kommt zweimal vor: in fahrzeug und in fahrt. In welcher Tabelle macht sie die Zeile eindeutig?",
    "In fahrzeug ist die fahrzeugnr der Primärschlüssel. In fahrt verweist sie nur auf ein Fahrzeug. Wie heißt das?"
   ],
   "solution": [
    {
     "t": "ul",
     "items": [
      "Tabelle: fahrzeug mit allen Fahrzeugen",
      "Datensatz: 3 · K-WS 12 · Ford Transit",
      "Attribut: die Spalte modell",
      "Primärschlüssel: fahrzeugnr in der Tabelle fahrzeug",
      "Fremdschlüssel: fahrzeugnr in der Tabelle fahrt"
     ]
    }
   ]
  },
  {
   "id": "A4",
   "nr": "4",
   "tier": "standard",
   "title": "Welche Anomalie?",
   "min": 5,
   "afb": "II",
   "vh": [
    2
   ],
   "x": {
    "e": "Welcher Fehler droht? Wählen Sie.",
    "s": "Bestimmen Sie, welche Anomalie im Fahrtenbuch jeweils droht.",
    "f": "Bestimmen Sie, welche Anomalie im Fahrtenbuch jeweils droht."
   },
   "items": [
    {
     "id": "a",
     "type": "mc",
     "lbl": "a",
     "q": "Der Transporter bekommt das Kennzeichen BN-WS 12. Herr Schröder muss 40 Zeilen ändern.",
     "opts": [
      "Änderungsanomalie",
      "Einfügeanomalie",
      "Löschanomalie"
     ],
     "a": [
      0
     ],
     "why": {
      "1": "Eingefügt wird hier nichts. Es wird etwas Vorhandenes geändert.",
      "2": "Gelöscht wird nichts."
     }
    },
    {
     "id": "b",
     "type": "mc",
     "lbl": "b",
     "q": "Ein neues E-Auto ist da. Es kann erst eingetragen werden, wenn jemand damit gefahren ist.",
     "opts": [
      "Änderungsanomalie",
      "Einfügeanomalie",
      "Löschanomalie"
     ],
     "a": [
      1
     ],
     "why": {
      "0": "Es wird nichts geändert. Es soll etwas Neues hinein.",
      "2": "Es wird nichts gelöscht. Es soll etwas Neues hinein."
     }
    },
    {
     "id": "c",
     "type": "mc",
     "lbl": "c",
     "q": "Fahrt 505 wird gelöscht. Danach weiß niemand mehr, dass Paul Richter im Support arbeitet.",
     "opts": [
      "Änderungsanomalie",
      "Einfügeanomalie",
      "Löschanomalie"
     ],
     "a": [
      2
     ],
     "why": {
      "0": "Es wird nichts geändert – es geht etwas verloren.",
      "1": "Es wird nichts eingefügt – es geht etwas verloren."
     }
    }
   ],
   "tips": [
    "Fragen Sie: Wird etwas geändert, eingefügt oder gelöscht?",
    "Der Name der Anomalie sagt, wobei der Fehler passiert: beim Ändern, beim Einfügen oder beim Löschen.",
    "a) passiert beim Ändern, c) beim Löschen. Und b)?"
   ],
   "solution": [
    {
     "t": "ul",
     "items": [
      "a) Änderungsanomalie",
      "b) Einfügeanomalie",
      "c) Löschanomalie"
     ]
    }
   ]
  },
  {
   "id": "A5",
   "nr": "5",
   "tier": "standard",
   "title": "Ein guter Primärschlüssel",
   "min": 5,
   "afb": "II",
   "vh": [
    3
   ],
   "x": {
    "e": "Welche Spalte ist der beste Primärschlüssel für die Tabelle fahrzeug?",
    "s": "Entscheiden Sie, welches Attribut sich als Primärschlüssel der Tabelle fahrzeug eignet, und begründen Sie.",
    "f": "Entscheiden Sie, welches Attribut sich als Primärschlüssel der Tabelle fahrzeug eignet, und begründen Sie."
   },
   "items": [
    {
     "id": "a",
     "type": "mc",
     "lbl": "a",
     "q": "Primärschlüssel der Tabelle fahrzeug:",
     "opts": [
      "fahrzeugnr",
      "kennzeichen",
      "modell"
     ],
     "a": [
      0
     ],
     "why": {
      "1": "Das Kennzeichen kann sich ändern – zum Beispiel, wenn der Fuhrpark nach Bonn umzieht. Ein Primärschlüssel darf sich nie ändern.",
      "2": "Mehrere Fahrzeuge können dasselbe Modell haben. Das Modell ist nicht eindeutig."
     }
    },
    {
     "id": "b",
     "type": "open",
     "lbl": "b",
     "q": "Begründen Sie Ihre Wahl mit zwei Eigenschaften eines Primärschlüssels."
    }
   ],
   "tips": [
    "Ein Primärschlüssel muss zwei Dinge erfüllen. Denken Sie an „eindeutig“ und an „ändert sich nie“.",
    "Prüfen Sie jede Spalte: Können zwei Fahrzeuge denselben Wert haben? Kann sich der Wert ändern?",
    "modell ist nicht eindeutig. kennzeichen ist eindeutig, aber …?"
   ],
   "solution": [
    {
     "t": "ul",
     "items": [
      "a) fahrzeugnr",
      "b) Sie ist eindeutig (keine zwei Fahrzeuge haben dieselbe Nummer) und ändert sich nie. Das Kennzeichen kann sich ändern, das Modell ist nicht eindeutig."
     ]
    }
   ]
  },
  {
   "id": "A6",
   "nr": "6",
   "tier": "standard",
   "title": "Die Liste zerlegen",
   "min": 10,
   "afb": "II",
   "vh": [
    3
   ],
   "produkt": true,
   "x": {
    "e": "Verteilen Sie die Spalten des Fahrtenbuchs auf drei Tabellen. Markieren Sie die Schlüssel.",
    "s": "Zerlegen Sie das Fahrtenbuch in die Tabellen fahrt, fahrzeug und mitarbeiter. Markieren Sie Primärschlüssel (🔑) und Fremdschlüssel (↑).",
    "f": "Zerlegen Sie das Fahrtenbuch in die Tabellen fahrt, fahrzeug und mitarbeiter. Markieren Sie Primärschlüssel (🔑) und Fremdschlüssel (↑)."
   },
   "items": [
    {
     "id": "a",
     "type": "nf",
     "attrs": [
      "fahrtnr",
      "datum",
      "km",
      "zweck",
      "fahrzeugnr",
      "kennzeichen",
      "modell",
      "persnr",
      "name",
      "abteilung"
     ],
     "names": [
      "fahrt",
      "fahrzeug",
      "mitarbeiter"
     ],
     "want": [
      {
       "name": "fahrt",
       "attrs": [
        "fahrtnr",
        "datum",
        "km",
        "zweck",
        "persnr",
        "fahrzeugnr"
       ],
       "pk": [
        "fahrtnr"
       ],
       "fk": [
        "persnr",
        "fahrzeugnr"
       ]
      },
      {
       "name": "fahrzeug",
       "attrs": [
        "fahrzeugnr",
        "kennzeichen",
        "modell"
       ],
       "pk": [
        "fahrzeugnr"
       ],
       "fk": []
      },
      {
       "name": "mitarbeiter",
       "attrs": [
        "persnr",
        "name",
        "abteilung"
       ],
       "pk": [
        "persnr"
       ],
       "fk": []
      }
     ],
     "why": {
      "kennzeichen": "Das Kennzeichen gehört zum Fahrzeug. In der Fahrt reicht die fahrzeugnr – das Kennzeichen steht dann nur einmal in der Tabelle fahrzeug.",
      "modell": "Das Modell gehört zum Fahrzeug, nicht zur einzelnen Fahrt. Genau hier sind die Schreibweisen auseinandergelaufen.",
      "name": "Der Name gehört zum Mitarbeiter. In der Fahrt reicht die persnr.",
      "abteilung": "Die Abteilung gehört zum Mitarbeiter, nicht zur Fahrt.",
      "datum@fahrzeug": "Das Datum ist bei jeder Fahrt anders – es gehört zur Fahrt.",
      "km@fahrzeug": "Die Kilometer gehören zu einer einzelnen Fahrt.",
      "zweck@fahrzeug": "Der Zweck gehört zu einer einzelnen Fahrt.",
      "datum@mitarbeiter": "Das Datum ist bei jeder Fahrt anders – es gehört zur Fahrt.",
      "km@mitarbeiter": "Die Kilometer gehören zu einer einzelnen Fahrt.",
      "zweck@mitarbeiter": "Der Zweck gehört zu einer einzelnen Fahrt.",
      "fahrtnr@fahrzeug": "Die fahrtnr gehört in die Tabelle fahrt. Ein Fahrzeug hat viele Fahrten – in ein Feld passt nur eine Nummer.",
      "fahrtnr@mitarbeiter": "Die fahrtnr gehört in die Tabelle fahrt. Ein Mitarbeiter hat viele Fahrten – in ein Feld passt nur eine Nummer.",
      "persnr@fahrzeug": "Ein Fahrzeug wird von verschiedenen Personen gefahren. Wer gefahren ist, steht in der Fahrt.",
      "fahrzeugnr@mitarbeiter": "Ein Mitarbeiter fährt verschiedene Fahrzeuge. Welches Fahrzeug genutzt wurde, steht in der Fahrt."
     }
    }
   ],
   "tips": [
    "Jede Angabe soll nur noch einmal gespeichert werden. Die Fahrt merkt sich nur, wer gefahren ist und mit welchem Fahrzeug – als Nummer.",
    "fahrzeug bekommt fahrzeugnr, kennzeichen, modell. mitarbeiter bekommt persnr, name, abteilung. Was bleibt für fahrt – und welche zwei Nummern braucht sie zusätzlich?",
    "fahrt: fahrtnr, datum, km, zweck, persnr, fahrzeugnr. Primärschlüssel sind fahrtnr, fahrzeugnr und persnr in ihren eigenen Tabellen. Welche zwei Spalten in fahrt sind Fremdschlüssel?"
   ],
   "solution": [
    {
     "t": "rel",
     "title": "Die drei Tabellen",
     "tabs": [
      {
       "n": "mitarbeiter",
       "a": [
        "persnr",
        "name",
        "abteilung"
       ],
       "pk": [
        "persnr"
       ]
      },
      {
       "n": "fahrzeug",
       "a": [
        "fahrzeugnr",
        "kennzeichen",
        "modell"
       ],
       "pk": [
        "fahrzeugnr"
       ]
      },
      {
       "n": "fahrt",
       "a": [
        "fahrtnr",
        "datum",
        "km",
        "zweck",
        "persnr",
        "fahrzeugnr"
       ],
       "pk": [
        "fahrtnr"
       ],
       "fk": [
        "persnr",
        "fahrzeugnr"
       ]
      }
     ]
    }
   ]
  },
  {
   "id": "A7",
   "nr": "7",
   "tier": "experte",
   "title": "Die Auswertung prüfen",
   "min": 6,
   "afb": "III",
   "vh": [
    4
   ],
   "x": {
    "e": "Rechnen Sie nach und begründen Sie.",
    "s": "Prüfen Sie, ob Herrn Schröders Auswertung nach der Zerlegung stimmt.",
    "f": "Prüfen Sie, ob Herrn Schröders Auswertung nach der Zerlegung stimmt."
   },
   "items": [
    {
     "id": "a",
     "type": "field",
     "lbl": "a",
     "q": "Wie viele Kilometer ist das Fahrzeug 3 im Ausschnitt insgesamt gefahren?",
     "num": 267,
     "ph": "km",
     "fb": [
      [
       "^\\s*(112|207|172)\\s*$",
       "Zählen Sie alle Fahrten mit der fahrzeugnr 3 – egal, wie das Modell geschrieben ist."
      ]
     ]
    },
    {
     "id": "b",
     "type": "open",
     "lbl": "b",
     "q": "Begründen Sie, warum die Auswertung nach der Zerlegung stimmt – auch wenn jemand beim Eintragen einer Fahrt einen Tippfehler macht."
    }
   ],
   "tips": [
    "Welche Fahrten gehören zum Fahrzeug 3? Schauen Sie in die Tabelle fahrt, Spalte fahrzeugnr.",
    "Es sind die Fahrten 502, 504 und 505. Addieren Sie die km.",
    "112 + 95 + 60 = ? Für b): Was tippt man bei einer neuen Fahrt noch ein – das Modell oder nur die fahrzeugnr?"
   ],
   "solution": [
    {
     "t": "ul",
     "items": [
      "a) 112 + 95 + 60 = 267 km",
      "b) Die Fahrt speichert nur noch die fahrzeugnr. Kennzeichen und Modell stehen einmal in der Tabelle fahrzeug. Die Auswertung zählt nach der fahrzeugnr – verschiedene Schreibweisen sind gar nicht mehr möglich. Ein Tippfehler bei der Nummer fällt auf, weil es die Nummer in fahrzeug nicht gibt."
     ]
    }
   ]
  }
 ],
 "quiz": [
  {
   "type": "mc",
   "q": "Was ist Redundanz?",
   "opts": [
    "Dieselbe Angabe ist mehrfach gespeichert.",
    "Eine Angabe fehlt.",
    "Eine Tabelle hat keinen Schlüssel.",
    "Die Daten sind sortiert."
   ],
   "a": [
    0
   ],
   "expl": "Mehrfach gespeichert = redundant."
  },
  {
   "type": "mc",
   "q": "Ein Fahrzeug steht mit zwei verschiedenen Modellnamen in der Liste. Wie heißt das?",
   "opts": [
    "Inkonsistenz",
    "Primärschlüssel",
    "Datensatz",
    "Projektion"
   ],
   "a": [
    0
   ],
   "expl": "Die Daten widersprechen sich."
  },
  {
   "type": "mc",
   "q": "Fahrt 505 wird gelöscht – und mit ihr die einzige Angabe zu Paul Richters Abteilung. Welche Anomalie?",
   "opts": [
    "Löschanomalie",
    "Änderungsanomalie",
    "Einfügeanomalie",
    "keine"
   ],
   "a": [
    0
   ],
   "expl": "Beim Löschen gehen andere Daten verloren."
  },
  {
   "type": "mc",
   "q": "Was ist die fahrzeugnr in der Tabelle fahrt?",
   "opts": [
    "ein Fremdschlüssel",
    "der Primärschlüssel von fahrt",
    "ein Datensatz",
    "eine Tabelle"
   ],
   "a": [
    0
   ],
   "expl": "Sie verweist auf die Tabelle fahrzeug."
  },
  {
   "type": "mc",
   "q": "Warum ist das Kennzeichen kein guter Primärschlüssel?",
   "opts": [
    "Es kann sich ändern.",
    "Es ist zu kurz.",
    "Es enthält Buchstaben.",
    "Es ist nicht eindeutig."
   ],
   "a": [
    0
   ],
   "expl": "Ein Primärschlüssel ändert sich nie."
  }
 ],
 "reflexion": {
  "q": "Warum kann die Auswertung nach der Zerlegung nicht mehr vier Fahrzeuge zeigen?",
  "a": "Kennzeichen und Modell stehen nur noch einmal in der Tabelle fahrzeug. Die Fahrten speichern nur die fahrzeugnr – verschiedene Schreibweisen desselben Fahrzeugs gibt es nicht mehr."
 },
 "eigen": true,
 "bild": {
  "id": "IMG-12.2-E01-01",
  "alt": "Eine riesige, unordentliche Liste auf einem Bildschirm, in der derselbe Eintrag mehrfach in widersprüchlichen Farben vorkommt.",
  "prompt": "Flache Vektor-Illustration im freundlichen Lehrbuchstil, Pastellfarben (Gelb #FFF1A8, Hellblau #CFE3FF, Mintgrün #D3F2D9, Rosa #FFD6E2) mit Akzenten in Dunkelblau #2B3A8F, klare dunkle Konturen, leicht verspielt, heller Hintergrund (#FBFAF6). Ort: das helle Büro der wheresoft GmbH, eines kleinen Softwarehauses. Personen jugendlich bis jung erwachsen, divers, freundlich. Motiv: Eine riesige, unordentliche Liste auf einem Bildschirm, in der derselbe Eintrag mehrfach in widersprüchlichen Farben vorkommt. Eine Person schneidet die Liste mit einer großen Schere in zwei ordentliche Tabellen. Kein Text, keine Buchstaben, keine Ziffern, keine Logos im Bild.",
  "format": "16:9, mindestens 1600 × 900 Pixel"
 }
};
