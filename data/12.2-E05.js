/* 12.2-E05 (erzeugt mit tools/reihen/r5.js) */
window.CONTENT = window.CONTENT || {};
window.CONTENT["12.2-E05"] = {
 "situation": "Die Werkstatt schickt alle Aufträge in einer einzigen Liste.",
 "ziel": {
  "e": "Am Ende der Lerneinheit können Sie eine Liste Schritt für Schritt in die 3. Normalform bringen.",
  "s": "Am Ende der Lerneinheit können Sie eine Tabelle auf die 1., 2. und 3. Normalform prüfen und sie schrittweise in redundanzfreie Tabellen zerlegen.",
  "f": "Am Ende der Lerneinheit können Sie eine Tabelle auf die 1., 2. und 3. Normalform prüfen und sie schrittweise in redundanzfreie Tabellen zerlegen."
 },
 "ichkann": [
  "Ich kann prüfen, ob jedes Feld nur einen Wert hat (1. [[Normalform]]).",
  "Ich kann erkennen, ob ein Attribut nur von einem Teil des Schlüssels abhängt (2. Normalform).",
  "Ich kann Abhängigkeiten zwischen Nicht-Schlüssel-Attributen auflösen (3. Normalform)."
 ],
 "begriffe": [
  "Normalform",
  "Redundanz",
  "Primärschlüssel",
  "Fremdschlüssel",
  "Anomalie"
 ],
 "einstieg": [
  {
   "id": "a",
   "type": "mc",
   "lbl": "a",
   "q": "Die Werkstatt erhöht den Preis für den Ölwechsel. Wie viele Stellen müssen in der Werkstattliste geändert werden?",
   "opts": [
    "zwei",
    "eine",
    "keine"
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
    "e": "Was könnte passieren, wenn jemand nur eine der beiden Stellen ändert?",
    "s": "Beschreiben Sie, was passiert, wenn bei der Preisänderung nur eine Stelle geändert wird.",
    "f": "Beschreiben Sie, was passiert, wenn bei der Preisänderung nur eine Stelle geändert wird."
   }
  }
 ],
 "einstiegLsg": [
  {
   "t": "ul",
   "items": [
    "a) zwei – der Ölwechsel kommt in Auftrag 7001 und 7003 vor.",
    "b) Dann hat der Ölwechsel zwei verschiedene Preise. Die Daten sind inkonsistent – wie beim Transporter im Fahrtenbuch."
   ]
  }
 ],
 "info": [
  {
   "title": "Die Werkstattliste",
   "blocks": [
    {
     "t": "p",
     "x": {
      "e": "Die Kfz-Service Brandt GmbH wartet die Fahrzeuge. Sie schickt Herrn Schröder diese Liste:",
      "s": "Die Fahrzeuge werden von der Kfz-Service Brandt GmbH gewartet. Herr Schröder erhält von dort diese Auftragsliste:",
      "f": "Die Fahrzeuge werden von der Kfz-Service Brandt GmbH gewartet. Herr Schröder erhält von dort diese Auftragsliste:"
     }
    },
    {
     "t": "table",
     "head": [
      "**auftragsnr**",
      "**datum**",
      "**fahrzeugnr**",
      "**kennzeichen**",
      "**modell**",
      "**leistungen**"
     ],
     "rows": [
      [
       "7001",
       "12.11.2026",
       "3",
       "K-WS 12",
       "Ford Transit",
       "L1 Ölwechsel 89.00 (1×), L5 Wischerblatt tauschen 12.50 (2×)"
      ],
      [
       "7002",
       "20.11.2026",
       "1",
       "K-WS 101",
       "VW ID.3",
       "L2 Inspektion 240.00 (1×)"
      ],
      [
       "7003",
       "02.12.2026",
       "3",
       "K-WS 12",
       "Ford Transit",
       "L4 Reifenwechsel 60.00 (1×), L1 Ölwechsel 89.00 (1×)"
      ]
     ]
    },
    {
     "t": "p",
     "x": {
      "e": "In der Spalte leistungen stehen mehrere Angaben in einem Feld. Damit kann eine Datenbank nicht rechnen.",
      "s": "In der Spalte leistungen stehen mehrere Leistungen mit Nummer, Bezeichnung, Preis und Menge in einem Feld. Eine Datenbank kann damit weder suchen noch rechnen.",
      "f": "In der Spalte leistungen stehen mehrere Leistungen mit Nummer, Bezeichnung, Preis und Menge in einem Feld. Eine Datenbank kann damit weder suchen noch rechnen."
     }
    },
    {
     "t": "box",
     "kind": "merke",
     "x": {
      "e": "**Normalisieren** heißt: eine Tabelle in mehreren Schritten so zerlegen, dass jede Angabe nur einmal gespeichert ist.",
      "s": "**Normalisierung** zerlegt Tabellen schrittweise nach festen Regeln (Normalformen), bis keine vermeidbare Redundanz mehr übrig ist.",
      "f": "**Normalisierung** zerlegt Tabellen schrittweise nach festen Regeln (Normalformen), bis keine vermeidbare Redundanz mehr übrig ist."
     }
    }
   ]
  },
  {
   "title": "1. Normalform: ein Wert pro Feld",
   "blocks": [
    {
     "t": "p",
     "x": {
      "e": "Jedes Feld enthält genau einen Wert. Für jede Leistung gibt es eine eigene Zeile.",
      "s": "Eine Tabelle ist in der **1. Normalform**, wenn jedes Feld genau einen (atomaren) Wert enthält. Mehrere Leistungen werden auf eigene Zeilen verteilt.",
      "f": "Eine Tabelle ist in der **1. Normalform**, wenn jedes Feld genau einen (atomaren) Wert enthält. Mehrere Leistungen werden auf eigene Zeilen verteilt."
     }
    },
    {
     "t": "table",
     "head": [
      "**auftragsnr**",
      "**datum**",
      "**fahrzeugnr**",
      "**kennzeichen**",
      "**modell**",
      "**leistungsnr**",
      "**bezeichnung**",
      "**preis**",
      "**menge**"
     ],
     "rows": [
      [
       "7001",
       "12.11.2026",
       "3",
       "K-WS 12",
       "Ford Transit",
       "L1",
       "Ölwechsel",
       "89.00",
       "1"
      ],
      [
       "7001",
       "12.11.2026",
       "3",
       "K-WS 12",
       "Ford Transit",
       "L5",
       "Wischerblatt tauschen",
       "12.50",
       "2"
      ],
      [
       "7002",
       "20.11.2026",
       "1",
       "K-WS 101",
       "VW ID.3",
       "L2",
       "Inspektion",
       "240.00",
       "1"
      ],
      [
       "7003",
       "02.12.2026",
       "3",
       "K-WS 12",
       "Ford Transit",
       "L4",
       "Reifenwechsel",
       "60.00",
       "1"
      ],
      [
       "7003",
       "02.12.2026",
       "3",
       "K-WS 12",
       "Ford Transit",
       "L1",
       "Ölwechsel",
       "89.00",
       "1"
      ]
     ]
    },
    {
     "t": "p",
     "x": {
      "e": "Jetzt ist **auftragsnr + leistungsnr** der Primärschlüssel: Nur beide zusammen machen eine Zeile eindeutig.",
      "s": "Primärschlüssel ist nun die Kombination **(auftragsnr, leistungsnr)** – erst beide Werte zusammen bestimmen eine Zeile eindeutig.",
      "f": "Primärschlüssel ist nun die Kombination **(auftragsnr, leistungsnr)** – erst beide Werte zusammen bestimmen eine Zeile eindeutig."
     }
    },
    {
     "t": "box",
     "kind": "achtung",
     "x": {
      "e": "Die 1. NF hat die Redundanz noch größer gemacht: Datum, Kennzeichen und Modell stehen jetzt mehrfach da.",
      "s": "Die 1. NF beseitigt Mehrfachwerte, erhöht aber die Redundanz: Datum, Kennzeichen und Modell wiederholen sich.",
      "f": "Die 1. NF beseitigt Mehrfachwerte, erhöht aber die Redundanz: Datum, Kennzeichen und Modell wiederholen sich."
     }
    }
   ]
  },
  {
   "title": "2. Normalform: alles hängt vom ganzen Schlüssel ab",
   "blocks": [
    {
     "t": "p",
     "x": {
      "e": "Jedes andere Attribut muss vom **ganzen** Schlüssel abhängen. Prüfen Sie:",
      "s": "Eine Tabelle ist in der **2. Normalform**, wenn sie in der 1. NF ist und jedes Nicht-Schlüssel-Attribut vom **gesamten** Primärschlüssel abhängt. Prüfung:",
      "f": "Eine Tabelle ist in der **2. Normalform**, wenn sie in der 1. NF ist und jedes Nicht-Schlüssel-Attribut vom **gesamten** Primärschlüssel abhängt. Prüfung:"
     }
    },
    {
     "t": "table",
     "head": [
      "**Attribut**",
      "**hängt ab von**",
      "**neue Tabelle**"
     ],
     "rows": [
      [
       "datum, fahrzeugnr, kennzeichen, modell",
       "nur auftragsnr",
       "auftrag"
      ],
      [
       "bezeichnung, preis",
       "nur leistungsnr",
       "leistung"
      ],
      [
       "menge",
       "auftragsnr **und** leistungsnr",
       "auftragsposition"
      ]
     ]
    },
    {
     "t": "rel",
     "title": "Ergebnis in der 2. Normalform",
     "tabs": [
      {
       "n": "auftrag",
       "a": [
        "auftragsnr",
        "datum",
        "fahrzeugnr",
        "kennzeichen",
        "modell"
       ],
       "pk": [
        "auftragsnr"
       ]
      },
      {
       "n": "leistung",
       "a": [
        "leistungsnr",
        "bezeichnung",
        "preis"
       ],
       "pk": [
        "leistungsnr"
       ]
      },
      {
       "n": "auftragsposition",
       "a": [
        "auftragsnr",
        "leistungsnr",
        "menge"
       ],
       "pk": [
        "auftragsnr",
        "leistungsnr"
       ],
       "fk": [
        "auftragsnr",
        "leistungsnr"
       ]
      }
     ]
    }
   ]
  },
  {
   "title": "3. Normalform: keine Abhängigkeit über Umwege",
   "blocks": [
    {
     "t": "p",
     "x": {
      "e": "Kein Attribut darf von einem anderen Nicht-Schlüssel-Attribut abhängen. In auftrag hängen kennzeichen und modell an der fahrzeugnr – nicht am Auftrag.",
      "s": "Eine Tabelle ist in der **3. Normalform**, wenn sie in der 2. NF ist und kein Nicht-Schlüssel-Attribut von einem anderen Nicht-Schlüssel-Attribut abhängt (keine transitive Abhängigkeit). In auftrag bestimmt fahrzeugnr das Kennzeichen und das Modell.",
      "f": "Eine Tabelle ist in der **3. Normalform**, wenn sie in der 2. NF ist und kein Nicht-Schlüssel-Attribut von einem anderen Nicht-Schlüssel-Attribut abhängt (keine transitive Abhängigkeit). In auftrag bestimmt fahrzeugnr das Kennzeichen und das Modell."
     }
    },
    {
     "t": "p",
     "x": {
      "e": "Lösung: kennzeichen und modell kommen in eine eigene Tabelle fahrzeug. In auftrag bleibt fahrzeugnr als Fremdschlüssel.",
      "s": "Lösung: kennzeichen und modell wandern in die Tabelle fahrzeug; auftrag verweist mit dem Fremdschlüssel fahrzeugnr darauf.",
      "f": "Lösung: kennzeichen und modell wandern in die Tabelle fahrzeug; auftrag verweist mit dem Fremdschlüssel fahrzeugnr darauf."
     }
    },
    {
     "t": "rel",
     "title": "Ergebnis in der 3. Normalform",
     "tabs": [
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
       "n": "auftrag",
       "a": [
        "auftragsnr",
        "datum",
        "fahrzeugnr"
       ],
       "pk": [
        "auftragsnr"
       ],
       "fk": [
        "fahrzeugnr"
       ]
      },
      {
       "n": "leistung",
       "a": [
        "leistungsnr",
        "bezeichnung",
        "preis"
       ],
       "pk": [
        "leistungsnr"
       ]
      },
      {
       "n": "auftragsposition",
       "a": [
        "auftragsnr",
        "leistungsnr",
        "menge"
       ],
       "pk": [
        "auftragsnr",
        "leistungsnr"
       ],
       "fk": [
        "auftragsnr",
        "leistungsnr"
       ]
      }
     ]
    },
    {
     "t": "anim",
     "kind": "sql",
     "title": "Wie wird aus der Werkstattliste ein sauberes Tabellenmodell?",
     "sql": "",
     "noRes": true,
     "tables": [
      {
       "name": "werkstattliste",
       "cols": [
        "auftragsnr",
        "datum",
        "fahrzeugnr",
        "kennzeichen",
        "modell",
        "leistungen"
       ],
       "rows": [
        [
         "7001",
         "12.11.2026",
         "3",
         "K-WS 12",
         "Ford Transit",
         "L1 Ölwechsel 89.00 (1×), L5 Wischerblatt 12.50 (2×)"
        ],
        [
         "7002",
         "20.11.2026",
         "1",
         "K-WS 101",
         "VW ID.3",
         "L2 Inspektion 240.00 (1×)"
        ],
        [
         "7003",
         "02.12.2026",
         "3",
         "K-WS 12",
         "Ford Transit",
         "L4 Reifenwechsel 60.00 (1×), L1 Ölwechsel 89.00 (1×)"
        ]
       ]
      }
     ],
     "quiz": {
      "3": {
       "q": "Gleich wird aufgeteilt. Wie oft steht der Ölwechsel L1 danach in der Tabelle leistung?",
       "opts": [
        "einmal",
        "zweimal",
        "dreimal"
       ],
       "ok": 0,
       "why": "L1 steht nur noch einmal da. Welche Aufträge ihn brauchen, steht in auftragsposition."
      }
     },
     "steps": [
      {
       "tables": [
        {
         "name": "werkstattliste",
         "cols": [
          "auftragsnr",
          "datum",
          "fahrzeugnr",
          "kennzeichen",
          "modell",
          "leistungen"
         ],
         "rows": [
          [
           "7001",
           "12.11.2026",
           "3",
           "K-WS 12",
           "Ford Transit",
           "L1 Ölwechsel 89.00 (1×), L5 Wischerblatt 12.50 (2×)"
          ],
          [
           "7002",
           "20.11.2026",
           "1",
           "K-WS 101",
           "VW ID.3",
           "L2 Inspektion 240.00 (1×)"
          ],
          [
           "7003",
           "02.12.2026",
           "3",
           "K-WS 12",
           "Ford Transit",
           "L4 Reifenwechsel 60.00 (1×), L1 Ölwechsel 89.00 (1×)"
          ]
         ]
        }
       ],
       "hl": {
        "werkstattliste": [
         0,
         2
        ]
       },
       "x": "Die Werkstattliste von Herrn Keller. In der Spalte leistungen stehen bei 7001 und 7003 mehrere Werte in einem Feld."
      },
      {
       "tables": [
        {
         "name": "werkstattliste (1. NF)",
         "cols": [
          "auftragsnr",
          "datum",
          "fahrzeugnr",
          "kennzeichen",
          "modell",
          "leistungsnr",
          "bezeichnung",
          "preis",
          "menge"
         ],
         "rows": [
          [
           "7001",
           "12.11.2026",
           "3",
           "K-WS 12",
           "Ford Transit",
           "L1",
           "Ölwechsel",
           "89.00",
           "1"
          ],
          [
           "7001",
           "12.11.2026",
           "3",
           "K-WS 12",
           "Ford Transit",
           "L5",
           "Wischerblatt",
           "12.50",
           "2"
          ],
          [
           "7002",
           "20.11.2026",
           "1",
           "K-WS 101",
           "VW ID.3",
           "L2",
           "Inspektion",
           "240.00",
           "1"
          ],
          [
           "7003",
           "02.12.2026",
           "3",
           "K-WS 12",
           "Ford Transit",
           "L4",
           "Reifenwechsel",
           "60.00",
           "1"
          ],
          [
           "7003",
           "02.12.2026",
           "3",
           "K-WS 12",
           "Ford Transit",
           "L1",
           "Ölwechsel",
           "89.00",
           "1"
          ]
         ]
        }
       ],
       "hl": {
        "werkstattliste (1. NF)": [
         0,
         1,
         3,
         4
        ]
       },
       "x": "1. Normalform: Jede Leistung bekommt ihre eigene Zeile. Jetzt steht in jedem Feld genau ein Wert. Dafür wiederholen sich Datum, Kennzeichen und Modell."
      },
      {
       "tables": [
        {
         "name": "werkstattliste (1. NF)",
         "cols": [
          "auftragsnr",
          "datum",
          "fahrzeugnr",
          "kennzeichen",
          "modell",
          "leistungsnr",
          "bezeichnung",
          "preis",
          "menge"
         ],
         "rows": [
          [
           "7001",
           "12.11.2026",
           "3",
           "K-WS 12",
           "Ford Transit",
           "L1",
           "Ölwechsel",
           "89.00",
           "1"
          ],
          [
           "7001",
           "12.11.2026",
           "3",
           "K-WS 12",
           "Ford Transit",
           "L5",
           "Wischerblatt",
           "12.50",
           "2"
          ],
          [
           "7002",
           "20.11.2026",
           "1",
           "K-WS 101",
           "VW ID.3",
           "L2",
           "Inspektion",
           "240.00",
           "1"
          ],
          [
           "7003",
           "02.12.2026",
           "3",
           "K-WS 12",
           "Ford Transit",
           "L4",
           "Reifenwechsel",
           "60.00",
           "1"
          ],
          [
           "7003",
           "02.12.2026",
           "3",
           "K-WS 12",
           "Ford Transit",
           "L1",
           "Ölwechsel",
           "89.00",
           "1"
          ]
         ]
        }
       ],
       "k": {
        "werkstattliste (1. NF)": "leistungsnr"
       },
       "hl": {
        "werkstattliste (1. NF)": [
         0,
         4
        ]
       },
       "x": "Der Ölwechsel L1 steht zweimal da, beide Male mit 89.00. Bezeichnung und Preis hängen nur an der leistungsnr, nicht am Auftrag."
      },
      {
       "tables": [
        {
         "name": "auftrag",
         "cols": [
          "auftragsnr",
          "datum",
          "fahrzeugnr",
          "kennzeichen",
          "modell"
         ],
         "rows": [
          [
           "7001",
           "12.11.2026",
           "3",
           "K-WS 12",
           "Ford Transit"
          ],
          [
           "7002",
           "20.11.2026",
           "1",
           "K-WS 101",
           "VW ID.3"
          ],
          [
           "7003",
           "02.12.2026",
           "3",
           "K-WS 12",
           "Ford Transit"
          ]
         ]
        },
        {
         "name": "leistung",
         "cols": [
          "leistungsnr",
          "bezeichnung",
          "preis"
         ],
         "rows": [
          [
           "L1",
           "Ölwechsel",
           "89.00"
          ],
          [
           "L2",
           "Inspektion",
           "240.00"
          ],
          [
           "L4",
           "Reifenwechsel",
           "60.00"
          ],
          [
           "L5",
           "Wischerblatt",
           "12.50"
          ]
         ]
        },
        {
         "name": "auftragsposition",
         "cols": [
          "auftragsnr",
          "leistungsnr",
          "menge"
         ],
         "rows": [
          [
           "7001",
           "L1",
           "1"
          ],
          [
           "7001",
           "L5",
           "2"
          ],
          [
           "7002",
           "L2",
           "1"
          ],
          [
           "7003",
           "L4",
           "1"
          ],
          [
           "7003",
           "L1",
           "1"
          ]
         ]
        }
       ],
       "k": {
        "auftrag": "auftragsnr",
        "leistung": "leistungsnr"
       },
       "hl": {
        "leistung": [
         0
        ]
       },
       "x": "2. Normalform: Was nur am Auftrag hängt, kommt nach auftrag. Was nur an der Leistung hängt, kommt nach leistung. Die menge hängt an beidem und kommt nach auftragsposition. L1 steht jetzt nur noch einmal da."
      },
      {
       "tables": [
        {
         "name": "auftrag",
         "cols": [
          "auftragsnr",
          "datum",
          "fahrzeugnr",
          "kennzeichen",
          "modell"
         ],
         "rows": [
          [
           "7001",
           "12.11.2026",
           "3",
           "K-WS 12",
           "Ford Transit"
          ],
          [
           "7002",
           "20.11.2026",
           "1",
           "K-WS 101",
           "VW ID.3"
          ],
          [
           "7003",
           "02.12.2026",
           "3",
           "K-WS 12",
           "Ford Transit"
          ]
         ]
        },
        {
         "name": "leistung",
         "cols": [
          "leistungsnr",
          "bezeichnung",
          "preis"
         ],
         "rows": [
          [
           "L1",
           "Ölwechsel",
           "89.00"
          ],
          [
           "L2",
           "Inspektion",
           "240.00"
          ],
          [
           "L4",
           "Reifenwechsel",
           "60.00"
          ],
          [
           "L5",
           "Wischerblatt",
           "12.50"
          ]
         ]
        },
        {
         "name": "auftragsposition",
         "cols": [
          "auftragsnr",
          "leistungsnr",
          "menge"
         ],
         "rows": [
          [
           "7001",
           "L1",
           "1"
          ],
          [
           "7001",
           "L5",
           "2"
          ],
          [
           "7002",
           "L2",
           "1"
          ],
          [
           "7003",
           "L4",
           "1"
          ],
          [
           "7003",
           "L1",
           "1"
          ]
         ]
        }
       ],
       "k": {
        "auftrag": "fahrzeugnr"
       },
       "hl": {
        "auftrag": [
         0,
         2
        ]
       },
       "x": "Noch ein Umweg: In auftrag hängen kennzeichen und modell an der fahrzeugnr, nicht an der Auftragsnummer. Deshalb steht „K-WS 12, Ford Transit“ zweimal da."
      },
      {
       "tables": [
        {
         "name": "auftrag",
         "cols": [
          "auftragsnr",
          "datum",
          "fahrzeugnr"
         ],
         "rows": [
          [
           "7001",
           "12.11.2026",
           "3"
          ],
          [
           "7002",
           "20.11.2026",
           "1"
          ],
          [
           "7003",
           "02.12.2026",
           "3"
          ]
         ]
        },
        {
         "name": "fahrzeug",
         "cols": [
          "fahrzeugnr",
          "kennzeichen",
          "modell"
         ],
         "rows": [
          [
           "1",
           "K-WS 101",
           "VW ID.3"
          ],
          [
           "3",
           "K-WS 12",
           "Ford Transit"
          ]
         ]
        },
        {
         "name": "leistung",
         "cols": [
          "leistungsnr",
          "bezeichnung",
          "preis"
         ],
         "rows": [
          [
           "L1",
           "Ölwechsel",
           "89.00"
          ],
          [
           "L2",
           "Inspektion",
           "240.00"
          ],
          [
           "L4",
           "Reifenwechsel",
           "60.00"
          ],
          [
           "L5",
           "Wischerblatt",
           "12.50"
          ]
         ]
        },
        {
         "name": "auftragsposition",
         "cols": [
          "auftragsnr",
          "leistungsnr",
          "menge"
         ],
         "rows": [
          [
           "7001",
           "L1",
           "1"
          ],
          [
           "7001",
           "L5",
           "2"
          ],
          [
           "7002",
           "L2",
           "1"
          ],
          [
           "7003",
           "L4",
           "1"
          ],
          [
           "7003",
           "L1",
           "1"
          ]
         ]
        }
       ],
       "k": {
        "fahrzeug": "fahrzeugnr",
        "auftrag": "fahrzeugnr"
       },
       "hl": {
        "fahrzeug": [
         1
        ]
       },
       "x": "3. Normalform: Kennzeichen und Modell ziehen in die Tabelle fahrzeug. In auftrag bleibt nur fahrzeugnr als Fremdschlüssel. Jede Angabe steht jetzt genau einmal in der Datenbank."
      }
     ]
    }
   ]
  },
  {
   "title": "Drei Prüffragen",
   "blocks": [
    {
     "t": "table",
     "head": [
      "**Normalform**",
      "**Prüffrage**",
      "**Wenn nein …**"
     ],
     "rows": [
      [
       "1. NF",
       "Steht in jedem Feld genau ein Wert?",
       "Mehrfachwerte auf eigene Zeilen verteilen"
      ],
      [
       "2. NF",
       "Hängt jedes Attribut vom ganzen Schlüssel ab?",
       "Teile, die nur von einem Schlüsselteil abhängen, auslagern"
      ],
      [
       "3. NF",
       "Hängt ein Attribut von einem anderen Nicht-Schlüssel-Attribut ab?",
       "dieses Attribut mit seinem „Bestimmer“ auslagern"
      ]
     ]
    },
    {
     "t": "box",
     "kind": "tipp",
     "x": {
      "e": "Die 2. NF kann nur verletzt sein, wenn der Primärschlüssel aus mehreren Spalten besteht.",
      "s": "Ist der Primärschlüssel einspaltig, ist eine Tabelle in 1. NF automatisch auch in 2. NF.",
      "f": "Ist der Primärschlüssel einspaltig, ist eine Tabelle in 1. NF automatisch auch in 2. NF."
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
   "title": "Ein Wert pro Feld?",
   "min": 4,
   "afb": "I",
   "vh": [
    1
   ],
   "x": {
    "e": "Steht in dem Feld genau ein Wert? Sortieren Sie.",
    "s": "Prüfen Sie für jeden Feldinhalt, ob er atomar ist (1. NF).",
    "f": "Prüfen Sie für jeden Feldinhalt, ob er atomar ist (1. NF)."
   },
   "items": [
    {
     "id": "a",
     "type": "dd",
     "lbl": "a",
     "q": "Ziehen Sie jeden Feldinhalt in die passende Gruppe.",
     "lay": "groups",
     "zones": [
      {
       "id": "g0",
       "label": "genau ein Wert",
       "want": [
        "K-WS 12",
        "12.11.2026",
        "Ölwechsel",
        "89.00"
       ]
      },
      {
       "id": "g1",
       "label": "mehrere Werte",
       "want": [
        "L1 Ölwechsel 89.00 (1×), L5 Wischerblatt tauschen 12.50 (2×)",
        "Vertrieb, Support",
        "K-WS 101 und K-WS 102"
       ]
      }
     ],
     "cards": [
      {
       "id": "c0_0",
       "x": "K-WS 12",
       "why": "Ein Kennzeichen ist ein Wert."
      },
      {
       "id": "c0_1",
       "x": "12.11.2026",
       "why": "Ein Datum ist ein Wert."
      },
      {
       "id": "c0_2",
       "x": "Ölwechsel",
       "why": "Eine Bezeichnung ist ein Wert."
      },
      {
       "id": "c0_3",
       "x": "89.00",
       "why": "Ein Preis ist ein Wert."
      },
      {
       "id": "c1_0",
       "x": "L1 Ölwechsel 89.00 (1×), L5 Wischerblatt tauschen 12.50 (2×)",
       "why": "Hier stecken zwei Leistungen mit je vier Angaben in einem Feld."
      },
      {
       "id": "c1_1",
       "x": "Vertrieb, Support",
       "why": "Zwei Abteilungen in einem Feld."
      },
      {
       "id": "c1_2",
       "x": "K-WS 101 und K-WS 102",
       "why": "Zwei Kennzeichen in einem Feld."
      }
     ],
     "code": false
    }
   ],
   "tips": [
    "Achten Sie auf Kommas, „und“ oder Klammern im Feld.",
    "Drei Feldinhalte enthalten mehrere Werte – erkennbar an Komma oder „___“.",
    "Kennzeichen, Datum, Bezeichnung und Preis allein sind je ein Wert."
   ],
   "solution": [
    {
     "t": "ul",
     "items": [
      "genau ein Wert: K-WS 12, 12.11.2026, Ölwechsel, 89.00",
      "mehrere Werte: die Leistungsliste, „Vertrieb, Support“, „K-WS 101 und K-WS 102“"
     ]
    }
   ]
  },
  {
   "id": "A2",
   "nr": "2",
   "tier": "basis",
   "title": "Prüffrage und Normalform",
   "min": 4,
   "afb": "I",
   "vh": [
    2
   ],
   "x": {
    "e": "Welche Prüffrage gehört zu welcher Normalform?",
    "s": "Ordnen Sie jeder Normalform ihre Prüffrage zu.",
    "f": "Ordnen Sie jeder Normalform ihre Prüffrage zu."
   },
   "items": [
    {
     "id": "a",
     "type": "dd",
     "lbl": "a",
     "q": "Ziehen Sie die Prüffrage zur Normalform.",
     "lay": "pairs",
     "zones": [
      {
       "id": "z0",
       "label": "1. Normalform",
       "want": [
        "Steht in jedem Feld genau ein Wert?"
       ],
       "one": true
      },
      {
       "id": "z1",
       "label": "2. Normalform",
       "want": [
        "Hängt jedes Attribut vom ganzen Schlüssel ab?"
       ],
       "one": true
      },
      {
       "id": "z2",
       "label": "3. Normalform",
       "want": [
        "Hängt ein Attribut von einem anderen Nicht-Schlüssel-Attribut ab?"
       ],
       "one": true
      }
     ],
     "cards": [
      {
       "id": "c0",
       "x": "Steht in jedem Feld genau ein Wert?",
       "code": false,
       "why": "Die 1. NF verbietet Mehrfachwerte."
      },
      {
       "id": "c1",
       "x": "Hängt jedes Attribut vom ganzen Schlüssel ab?",
       "code": false,
       "why": "Die 2. NF prüft Abhängigkeiten von einem Teil des Schlüssels."
      },
      {
       "id": "c2",
       "x": "Hängt ein Attribut von einem anderen Nicht-Schlüssel-Attribut ab?",
       "code": false,
       "why": "Die 3. NF verbietet Abhängigkeiten über Umwege."
      },
      {
       "id": "d0",
       "x": "Ist die Tabelle alphabetisch sortiert?",
       "code": false,
       "why": "Die Reihenfolge der Zeilen spielt für die Normalformen keine Rolle."
      }
     ]
    }
   ],
   "tips": [
    "Die Normalformen bauen aufeinander auf: Werte – Schlüssel – andere Attribute.",
    "Die 1. NF fragt nach den Werten, die 2. NF nach dem ___ Schlüssel.",
    "Eine Karte passt zu keiner Normalform. Die 3. NF fragt nach Abhängigkeiten zwischen Nicht-Schlüssel-Attributen."
   ],
   "solution": [
    {
     "t": "ul",
     "items": [
      "1. NF: Steht in jedem Feld genau ein Wert?",
      "2. NF: Hängt jedes Attribut vom ganzen Schlüssel ab?",
      "3. NF: Hängt ein Attribut von einem anderen Nicht-Schlüssel-Attribut ab?",
      "Übrig: Sortierung spielt keine Rolle."
     ]
    }
   ]
  },
  {
   "id": "A3",
   "nr": "3",
   "tier": "standard",
   "title": "Welche Normalform?",
   "min": 5,
   "afb": "II",
   "vh": [
    2,
    4
   ],
   "x": {
    "e": "Beantworten Sie die Fragen zu den Tabellen.",
    "s": "Bestimmen Sie, welche Normalform die Tabellen erfüllen, und begründen Sie mit den Prüffragen.",
    "f": "Bestimmen Sie, welche Normalform die Tabellen erfüllen, und begründen Sie mit den Prüffragen."
   },
   "items": [
    {
     "id": "a",
     "type": "mc",
     "lbl": "a",
     "q": "Die Liste nach der 1. NF (auftragsnr, leistungsnr, …): Warum ist sie **nicht** in der 2. NF?",
     "opts": [
      "bezeichnung und preis hängen nur von der leistungsnr ab",
      "in einem Feld stehen mehrere Werte",
      "es gibt keinen Primärschlüssel"
     ],
     "a": [
      0
     ],
     "why": {
      "1": "Mehrfachwerte gibt es nach der 1. NF nicht mehr.",
      "2": "Der Primärschlüssel ist (auftragsnr, leistungsnr)."
     }
    },
    {
     "id": "b",
     "type": "mc",
     "lbl": "b",
     "q": "auftrag (auftragsnr, datum, fahrzeugnr, kennzeichen, modell): In welcher Normalform ist diese Tabelle höchstens?",
     "opts": [
      "2. NF",
      "3. NF",
      "1. NF"
     ],
     "a": [
      0
     ],
     "why": {
      "1": "kennzeichen und modell hängen von fahrzeugnr ab – einem Nicht-Schlüssel-Attribut. Das verletzt die 3. NF.",
      "2": "Der Schlüssel ist einspaltig. Dann ist eine Tabelle in 1. NF auch in 2. NF."
     }
    },
    {
     "id": "c",
     "type": "mc",
     "lbl": "c",
     "q": "leistung (leistungsnr, bezeichnung, preis): In welcher Normalform ist diese Tabelle?",
     "opts": [
      "3. NF",
      "2. NF",
      "1. NF"
     ],
     "a": [
      0
     ],
     "why": {
      "1": "Prüfen Sie weiter: Hängt preis von bezeichnung ab? Nein – beide hängen nur von leistungsnr ab. Also 3. NF.",
      "2": "Jedes Feld hat einen Wert, der Schlüssel ist einspaltig – sie ist mindestens in 2. NF."
     }
    }
   ],
   "tips": [
    "Gehen Sie die drei Prüffragen der Reihe nach durch.",
    "b) Der Schlüssel ist einspaltig, also ist 2. NF erfüllt. Aber: Was bestimmt kennzeichen und modell – der Auftrag oder die ___?",
    "c) Bezeichnung und Preis hängen beide direkt von der leistungsnr ab – kein Umweg."
   ],
   "solution": [
    {
     "t": "ul",
     "items": [
      "a) bezeichnung und preis hängen nur von leistungsnr ab – also nur von einem Teil des Schlüssels.",
      "b) 2. NF – kennzeichen und modell hängen von fahrzeugnr ab (transitive Abhängigkeit).",
      "c) 3. NF"
     ]
    }
   ]
  },
  {
   "id": "A4",
   "nr": "4",
   "tier": "standard",
   "title": "In die 2. Normalform zerlegen",
   "min": 8,
   "afb": "II",
   "vh": [
    3
   ],
   "x": {
    "e": "Verteilen Sie die Spalten der Liste auf drei Tabellen. Markieren Sie die Schlüssel.",
    "s": "Zerlegen Sie die Liste in der 1. NF in drei Tabellen in der 2. NF. Legen Sie Primär- und Fremdschlüssel fest.",
    "f": "Zerlegen Sie die Liste in der 1. NF in drei Tabellen in der 2. NF. Legen Sie Primär- und Fremdschlüssel fest."
   },
   "blocks": [
    {
     "t": "table",
     "head": [
      "**auftragsnr**",
      "**datum**",
      "**fahrzeugnr**",
      "**kennzeichen**",
      "**modell**",
      "**leistungsnr**",
      "**bezeichnung**",
      "**preis**",
      "**menge**"
     ],
     "rows": [
      [
       "7001",
       "12.11.2026",
       "3",
       "K-WS 12",
       "Ford Transit",
       "L1",
       "Ölwechsel",
       "89.00",
       "1"
      ],
      [
       "7001",
       "12.11.2026",
       "3",
       "K-WS 12",
       "Ford Transit",
       "L5",
       "Wischerblatt tauschen",
       "12.50",
       "2"
      ],
      [
       "7002",
       "20.11.2026",
       "1",
       "K-WS 101",
       "VW ID.3",
       "L2",
       "Inspektion",
       "240.00",
       "1"
      ],
      [
       "7003",
       "02.12.2026",
       "3",
       "K-WS 12",
       "Ford Transit",
       "L4",
       "Reifenwechsel",
       "60.00",
       "1"
      ],
      [
       "7003",
       "02.12.2026",
       "3",
       "K-WS 12",
       "Ford Transit",
       "L1",
       "Ölwechsel",
       "89.00",
       "1"
      ]
     ]
    }
   ],
   "items": [
    {
     "id": "a",
     "type": "nf",
     "attrs": [
      "auftragsnr",
      "datum",
      "fahrzeugnr",
      "kennzeichen",
      "modell",
      "leistungsnr",
      "bezeichnung",
      "preis",
      "menge"
     ],
     "names": [
      "auftrag",
      "leistung",
      "auftragsposition"
     ],
     "want": [
      {
       "name": "auftrag",
       "attrs": [
        "auftragsnr",
        "datum",
        "fahrzeugnr",
        "kennzeichen",
        "modell"
       ],
       "pk": [
        "auftragsnr"
       ],
       "fk": []
      },
      {
       "name": "leistung",
       "attrs": [
        "leistungsnr",
        "bezeichnung",
        "preis"
       ],
       "pk": [
        "leistungsnr"
       ],
       "fk": []
      },
      {
       "name": "auftragsposition",
       "attrs": [
        "auftragsnr",
        "leistungsnr",
        "menge"
       ],
       "pk": [
        "auftragsnr",
        "leistungsnr"
       ],
       "fk": [
        "auftragsnr",
        "leistungsnr"
       ]
      }
     ],
     "why": {
      "menge": "Die Menge hängt vom ganzen Schlüssel ab: Wie oft wurde **diese** Leistung in **diesem** Auftrag erbracht? Sie gehört in auftragsposition.",
      "bezeichnung": "Die Bezeichnung hängt nur von der leistungsnr ab, nicht vom Auftrag. Sie gehört in leistung.",
      "preis": "Der Preis hängt nur von der leistungsnr ab. Er gehört in leistung.",
      "datum": "Das Datum hängt nur von der auftragsnr ab. Es gehört in auftrag.",
      "kennzeichen": "Das Kennzeichen hängt in diesem Schritt am Auftrag. (Im nächsten Schritt, der 3. NF, wandert es weiter.)",
      "modell": "Das Modell hängt in diesem Schritt am Auftrag. (Im nächsten Schritt wandert es weiter.)",
      "fahrzeugnr": "Jeder Auftrag gilt für genau ein Fahrzeug: fahrzeugnr gehört in auftrag.",
      "auftragsnr@auftragsposition": "auftragsposition braucht beide Nummern: auftragsnr und leistungsnr sind zusammen der Primärschlüssel.",
      "leistungsnr@auftragsposition": "auftragsposition braucht beide Nummern: auftragsnr und leistungsnr sind zusammen der Primärschlüssel."
     }
    }
   ],
   "tips": [
    "Fragen Sie bei jeder Spalte: Hängt sie von der auftragsnr ab, von der leistungsnr oder von beiden?",
    "auftrag bekommt alles, was nur vom Auftrag abhängt. leistung bekommt bezeichnung und preis. auftragsposition bekommt ___ und beide Nummern.",
    "auftragsposition (auftragsnr, leistungsnr, menge): beide Nummern sind zusammen der Primärschlüssel und jeweils Fremdschlüssel."
   ],
   "solution": [
    {
     "t": "rel",
     "title": "Lösung (2. NF)",
     "tabs": [
      {
       "n": "auftrag",
       "a": [
        "auftragsnr",
        "datum",
        "fahrzeugnr",
        "kennzeichen",
        "modell"
       ],
       "pk": [
        "auftragsnr"
       ]
      },
      {
       "n": "leistung",
       "a": [
        "leistungsnr",
        "bezeichnung",
        "preis"
       ],
       "pk": [
        "leistungsnr"
       ]
      },
      {
       "n": "auftragsposition",
       "a": [
        "auftragsnr",
        "leistungsnr",
        "menge"
       ],
       "pk": [
        "auftragsnr",
        "leistungsnr"
       ],
       "fk": [
        "auftragsnr",
        "leistungsnr"
       ]
      }
     ]
    }
   ]
  },
  {
   "id": "A5",
   "nr": "5",
   "tier": "standard",
   "title": "In die 3. Normalform bringen",
   "min": 6,
   "afb": "II",
   "vh": [
    3
   ],
   "x": {
    "e": "Die Tabelle auftrag ist noch nicht in der 3. NF. Teilen Sie sie in zwei Tabellen.",
    "s": "Bringen Sie die Tabelle auftrag in die 3. NF: Lösen Sie die transitive Abhängigkeit auf.",
    "f": "Bringen Sie die Tabelle auftrag in die 3. NF: Lösen Sie die transitive Abhängigkeit auf."
   },
   "blocks": [
    {
     "t": "rel",
     "tabs": [
      {
       "n": "auftrag",
       "a": [
        "auftragsnr",
        "datum",
        "fahrzeugnr",
        "kennzeichen",
        "modell"
       ],
       "pk": [
        "auftragsnr"
       ]
      }
     ]
    }
   ],
   "items": [
    {
     "id": "a",
     "type": "nf",
     "attrs": [
      "auftragsnr",
      "datum",
      "fahrzeugnr",
      "kennzeichen",
      "modell"
     ],
     "names": [
      "auftrag",
      "fahrzeug"
     ],
     "want": [
      {
       "name": "auftrag",
       "attrs": [
        "auftragsnr",
        "datum",
        "fahrzeugnr"
       ],
       "pk": [
        "auftragsnr"
       ],
       "fk": [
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
      }
     ],
     "why": {
      "kennzeichen": "Das Kennzeichen hängt von der fahrzeugnr ab, nicht vom Auftrag. Es gehört in fahrzeug.",
      "modell": "Das Modell hängt von der fahrzeugnr ab. Es gehört in fahrzeug.",
      "fahrzeugnr@auftrag": "auftrag braucht fahrzeugnr als Fremdschlüssel, sonst weiß man nicht mehr, welches Fahrzeug gewartet wurde."
     }
    }
   ],
   "tips": [
    "Welches Attribut bestimmt kennzeichen und modell?",
    "fahrzeugnr bestimmt kennzeichen und modell. Diese drei kommen in die Tabelle ___.",
    "In auftrag bleibt fahrzeugnr stehen – als Fremdschlüssel."
   ],
   "solution": [
    {
     "t": "rel",
     "title": "Lösung (3. NF)",
     "tabs": [
      {
       "n": "auftrag",
       "a": [
        "auftragsnr",
        "datum",
        "fahrzeugnr"
       ],
       "pk": [
        "auftragsnr"
       ],
       "fk": [
        "fahrzeugnr"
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
      }
     ]
    }
   ]
  },
  {
   "id": "A6",
   "nr": "6",
   "tier": "standard",
   "title": "Der Ölwechsel wird teurer",
   "min": 4,
   "afb": "II",
   "vh": [
    4
   ],
   "x": {
    "e": "Der Ölwechsel kostet jetzt 95.00 Euro. Wie viele Zeilen müssen geändert werden?",
    "s": "Der Preis für den Ölwechsel steigt auf 95.00 Euro. Vergleichen Sie den Änderungsaufwand vor und nach der Normalisierung.",
    "f": "Der Preis für den Ölwechsel steigt auf 95.00 Euro. Vergleichen Sie den Änderungsaufwand vor und nach der Normalisierung."
   },
   "items": [
    {
     "id": "a",
     "type": "field",
     "lbl": "a",
     "q": "Zeilen, die in der Liste nach der 1. NF geändert werden müssen",
     "num": 2,
     "ph": "Anzahl",
     "fb": [
      [
       "^1$",
       "Schauen Sie in die Liste: Der Ölwechsel kommt in zwei Aufträgen vor."
      ]
     ]
    },
    {
     "id": "b",
     "type": "field",
     "lbl": "b",
     "q": "Zeilen, die in den Tabellen in der 3. NF geändert werden müssen",
     "num": 1,
     "ph": "Anzahl",
     "fb": [
      [
       "^2$",
       "Der Preis steht jetzt nur noch in der Tabelle leistung – in einer Zeile."
      ]
     ]
    },
    {
     "id": "c",
     "type": "open",
     "lbl": "c",
     "q": "Wie heißt die Anomalie, die durch die Normalisierung verhindert wird? Erklären Sie sie in einem Satz."
    }
   ],
   "tips": [
    "Zählen Sie, wie oft der Ölwechsel (L1) in den Tabellen vorkommt.",
    "In der Liste steht L1 in ___ Zeilen, in der Tabelle leistung in ___ Zeile.",
    "Wenn man nur eine von zwei Stellen ändert, widersprechen sich die Daten. Das ist eine Änderungs-…"
   ],
   "solution": [
    {
     "t": "ul",
     "items": [
      "a) 2 (Auftrag 7001 und 7003)",
      "b) 1 (Tabelle leistung, Zeile L1)",
      "c) Änderungsanomalie: Wird nur eine von mehreren Stellen geändert, widersprechen sich die Daten."
     ]
    }
   ]
  },
  {
   "id": "A7",
   "nr": "7",
   "tier": "experte",
   "title": "Die ganze Liste in einem Zug",
   "min": 8,
   "afb": "III",
   "vh": [
    3,
    4
   ],
   "x": {
    "e": "Zerlegen Sie die Liste direkt in Tabellen in der 3. NF. Geben Sie den Tabellen selbst Namen.",
    "s": "Überführen Sie die Werkstattliste direkt in die 3. NF. Benennen Sie die Tabellen selbst und begründen Sie eine Entscheidung.",
    "f": "Überführen Sie die Werkstattliste direkt in die 3. NF. Benennen Sie die Tabellen selbst und begründen Sie eine Entscheidung."
   },
   "blocks": [
    {
     "t": "table",
     "head": [
      "**auftragsnr**",
      "**datum**",
      "**fahrzeugnr**",
      "**kennzeichen**",
      "**modell**",
      "**leistungsnr**",
      "**bezeichnung**",
      "**preis**",
      "**menge**"
     ],
     "rows": [
      [
       "7001",
       "12.11.2026",
       "3",
       "K-WS 12",
       "Ford Transit",
       "L1",
       "Ölwechsel",
       "89.00",
       "1"
      ],
      [
       "7001",
       "12.11.2026",
       "3",
       "K-WS 12",
       "Ford Transit",
       "L5",
       "Wischerblatt tauschen",
       "12.50",
       "2"
      ],
      [
       "7002",
       "20.11.2026",
       "1",
       "K-WS 101",
       "VW ID.3",
       "L2",
       "Inspektion",
       "240.00",
       "1"
      ],
      [
       "7003",
       "02.12.2026",
       "3",
       "K-WS 12",
       "Ford Transit",
       "L4",
       "Reifenwechsel",
       "60.00",
       "1"
      ],
      [
       "7003",
       "02.12.2026",
       "3",
       "K-WS 12",
       "Ford Transit",
       "L1",
       "Ölwechsel",
       "89.00",
       "1"
      ]
     ]
    }
   ],
   "items": [
    {
     "id": "a",
     "type": "nf",
     "attrs": [
      "auftragsnr",
      "datum",
      "fahrzeugnr",
      "kennzeichen",
      "modell",
      "leistungsnr",
      "bezeichnung",
      "preis",
      "menge"
     ],
     "tabs": 2,
     "max": 5,
     "want": [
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
       "name": "auftrag",
       "attrs": [
        "auftragsnr",
        "datum",
        "fahrzeugnr"
       ],
       "pk": [
        "auftragsnr"
       ],
       "fk": [
        "fahrzeugnr"
       ]
      },
      {
       "name": "leistung",
       "attrs": [
        "leistungsnr",
        "bezeichnung",
        "preis"
       ],
       "pk": [
        "leistungsnr"
       ],
       "fk": []
      },
      {
       "name": "auftragsposition",
       "attrs": [
        "auftragsnr",
        "leistungsnr",
        "menge"
       ],
       "pk": [
        "auftragsnr",
        "leistungsnr"
       ],
       "fk": [
        "auftragsnr",
        "leistungsnr"
       ]
      }
     ],
     "why": {
      "menge": "Die Menge hängt vom ganzen Schlüssel ab: Wie oft wurde **diese** Leistung in **diesem** Auftrag erbracht? Sie gehört in auftragsposition.",
      "bezeichnung": "Die Bezeichnung hängt nur von der leistungsnr ab, nicht vom Auftrag. Sie gehört in leistung.",
      "preis": "Der Preis hängt nur von der leistungsnr ab. Er gehört in leistung.",
      "datum": "Das Datum hängt nur von der auftragsnr ab. Es gehört in auftrag.",
      "kennzeichen": "Das Kennzeichen hängt von der fahrzeugnr ab. In der 3. NF steht es in einer eigenen Tabelle fahrzeug.",
      "modell": "Das Modell hängt von der fahrzeugnr ab. In der 3. NF steht es in einer eigenen Tabelle fahrzeug.",
      "fahrzeugnr": "Jeder Auftrag gilt für genau ein Fahrzeug: fahrzeugnr gehört in auftrag.",
      "auftragsnr@auftragsposition": "auftragsposition braucht beide Nummern: auftragsnr und leistungsnr sind zusammen der Primärschlüssel.",
      "leistungsnr@auftragsposition": "auftragsposition braucht beide Nummern: auftragsnr und leistungsnr sind zusammen der Primärschlüssel."
     }
    },
    {
     "id": "b",
     "type": "open",
     "lbl": "b",
     "q": "Herr Schröder fragt: „Die Tabelle fahrzeug gibt es doch schon in der Fuhrpark-Datenbank. Was machen wir damit?“ Antworten Sie ihm."
    }
   ],
   "tips": [
    "Sie brauchen vier Tabellen: zwei für Dinge, eine für den Auftrag, eine für die Positionen.",
    "fahrzeug, leistung, auftrag (mit ↑fahrzeugnr) und auftragsposition mit ___ und ___.",
    "auftragsposition (↑auftragsnr, ↑leistungsnr, menge) – Rest wie in Aufgabe 4 und 5."
   ],
   "solution": [
    {
     "t": "rel",
     "title": "Lösung (3. NF)",
     "tabs": [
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
       "n": "auftrag",
       "a": [
        "auftragsnr",
        "datum",
        "fahrzeugnr"
       ],
       "pk": [
        "auftragsnr"
       ],
       "fk": [
        "fahrzeugnr"
       ]
      },
      {
       "n": "leistung",
       "a": [
        "leistungsnr",
        "bezeichnung",
        "preis"
       ],
       "pk": [
        "leistungsnr"
       ]
      },
      {
       "n": "auftragsposition",
       "a": [
        "auftragsnr",
        "leistungsnr",
        "menge"
       ],
       "pk": [
        "auftragsnr",
        "leistungsnr"
       ],
       "fk": [
        "auftragsnr",
        "leistungsnr"
       ]
      }
     ]
    },
    {
     "t": "p",
     "x": "b) Die Tabelle fahrzeug wird nicht doppelt angelegt. Die Werkstatt-Tabellen verweisen mit dem Fremdschlüssel fahrzeugnr auf die vorhandene Tabelle – so bleibt jedes Fahrzeug nur einmal gespeichert."
    }
   ]
  }
 ],
 "quiz": [
  {
   "type": "mc",
   "q": "Was verlangt die 1. Normalform?",
   "opts": [
    "genau einen Wert pro Feld",
    "einen einspaltigen Schlüssel",
    "keine Fremdschlüssel",
    "sortierte Zeilen"
   ],
   "a": [
    0
   ],
   "expl": "Atomare Werte."
  },
  {
   "type": "mc",
   "q": "Wann kann die 2. NF verletzt sein?",
   "opts": [
    "wenn der Schlüssel aus mehreren Spalten besteht",
    "immer",
    "nur bei Texten",
    "wenn es Fremdschlüssel gibt"
   ],
   "a": [
    0
   ],
   "expl": "Nur dann gibt es Schlüsselteile."
  },
  {
   "type": "mc",
   "q": "auftrag (auftragsnr, datum, fahrzeugnr, kennzeichen) verletzt …",
   "opts": [
    "die 3. NF",
    "die 1. NF",
    "die 2. NF",
    "keine Normalform"
   ],
   "a": [
    0
   ],
   "expl": "kennzeichen hängt von fahrzeugnr ab."
  },
  {
   "type": "mc",
   "q": "Was verhindert die Normalisierung?",
   "opts": [
    "Anomalien beim Ändern, Einfügen und Löschen",
    "schnelle Abfragen",
    "Fremdschlüssel",
    "Primärschlüssel"
   ],
   "a": [
    0
   ],
   "expl": "Redundanz führt zu Anomalien."
  },
  {
   "type": "mc",
   "q": "Wo steht nach der 3. NF der Preis einer Leistung?",
   "opts": [
    "nur in leistung",
    "in auftragsposition",
    "in auftrag",
    "überall"
   ],
   "a": [
    0
   ],
   "expl": "Einmal."
  }
 ],
 "reflexion": {
  "q": "Vergleichen Sie: Fahrtenbuch zerlegen (E01) und Werkstattliste normalisieren (heute). Was ist gleich, was kommt neu hinzu?",
  "a": "Gleich: Redundanz erkennen und Angaben auf Tabellen verteilen. Neu: feste Prüffragen (1. bis 3. NF) und zusammengesetzte Schlüssel, mit denen man den Entwurf Schritt für Schritt prüfen kann."
 },
 "eigen": true,
 "bild": {
  "id": "IMG-12.2-E05-01",
  "alt": "Eine große, unordentliche Tabelle läuft über ein Förderband durch drei Prüfstationen mit Sieben.",
  "prompt": "Flache Vektor-Illustration im freundlichen Lehrbuchstil, Pastellfarben (Gelb #FFF1A8, Hellblau #CFE3FF, Mintgrün #D3F2D9, Rosa #FFD6E2) mit Akzenten in Dunkelblau #2B3A8F, klare dunkle Konturen, leicht verspielt, heller Hintergrund (#FBFAF6). Ort: das helle Büro der wheresoft GmbH, eines kleinen Softwarehauses. Personen jugendlich bis jung erwachsen, divers, freundlich. Motiv: Eine große, unordentliche Tabelle läuft über ein Förderband durch drei Prüfstationen mit Sieben. Am Ende liegen drei kleine, saubere Tabellen auf dem Tisch. Kein Text, keine Buchstaben, keine Ziffern, keine Logos im Bild.",
  "format": "16:9, mindestens 1600 × 900 Pixel"
 }
};
