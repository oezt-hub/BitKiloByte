/* 12.1-E14 (erzeugt mit tools/reihen/r4.js) */
window.CONTENT = window.CONTENT || {};
window.CONTENT["12.1-E14"] = {
 "situation": "Eine neue Kollegin will verstehen, was bei bezahlen(1032) passiert.",
 "ziel": {
  "e": "Am Ende der Stunde können Sie ein Sequenzdiagramm lesen und einen einfachen Ablauf selbst aufzeichnen.",
  "s": "Am Ende der Stunde können Sie Abläufe zwischen Objekten als UML-Sequenzdiagramm lesen, zeichnen und mit dem Code vergleichen.",
  "f": "Am Ende der Stunde können Sie Interaktionen zwischen Objekten als Sequenzdiagramm modellieren und Code und Diagramm wechselseitig überführen."
 },
 "ichkann": [
  "Ich kann Lebenslinie, Aufruf und Rückgabe in einem [[Sequenzdiagramm]] erkennen.",
  "Ich kann zu einem Methodenaufruf das Sequenzdiagramm zeichnen.",
  "Ich kann aus einem Sequenzdiagramm den Ablauf im Code finden."
 ],
 "begriffe": [
  "Sequenzdiagramm",
  "Objekt",
  "Methode",
  "Assoziation"
 ],
 "einstieg": [
  {
   "id": "a",
   "type": "mc",
   "lbl": "a",
   "q": "Welche Methode ruft `bezahlen(int nummer)` im Rechnungsbuch zuerst auf?",
   "opts": [
    "suche(nummer)",
    "summeOffen()",
    "anzeigen()"
   ],
   "a": [
    0
   ]
  },
  {
   "id": "b",
   "type": "open",
   "lbl": "b",
   "q": "Frau Neumann ist neu im Team. Sie fragt: „Wer redet hier eigentlich mit wem?“ Wie könnte man ihr das ohne Code zeigen?"
  }
 ],
 "einstiegLsg": [
  {
   "t": "ul",
   "items": [
    "a) suche(nummer)",
    "b) Mit einer Zeichnung: Objekte nebeneinander, Pfeile für die Aufrufe in der zeitlichen Reihenfolge – ein Sequenzdiagramm."
   ]
  }
 ],
 "info": [
  {
   "title": "Das Klassendiagramm zeigt den Bauplan, das Sequenzdiagramm den Ablauf",
   "blocks": [
    {
     "t": "p",
     "x": {
      "e": "Das **Klassendiagramm** zeigt, welche Klassen es gibt. Das **Sequenzdiagramm** zeigt, wer wann wen aufruft.",
      "s": "Das **Klassendiagramm** zeigt den statischen Bauplan. Das **Sequenzdiagramm** zeigt den Ablauf: Welches Objekt ruft wann welche Methode bei welchem anderen Objekt auf?",
      "f": "Klassendiagramme modellieren die Struktur, Sequenzdiagramme die zeitliche Interaktion zwischen Objekten."
     }
    },
    {
     "t": "seq",
     "objs": [
      "main",
      "rb : Rechnungsbuch",
      "r : Rechnung"
     ],
     "msgs": [
      {
       "a": 0,
       "b": 1,
       "m": "bezahlen(1032)"
      },
      {
       "a": 1,
       "b": 1,
       "m": "suche(1032)"
      },
      {
       "a": 1,
       "b": 2,
       "m": "getNummer()"
      },
      {
       "a": 2,
       "b": 1,
       "m": "1032",
       "ret": true
      },
      {
       "a": 1,
       "b": 2,
       "m": "bezahlen()"
      },
      {
       "a": 2,
       "b": 1,
       "m": "",
       "ret": true
      },
      {
       "a": 1,
       "b": 0,
       "m": "",
       "ret": true
      }
     ],
     "cap": "Was passiert bei rb.bezahlen(1032)? (vereinfacht: nur die gefundene Rechnung)"
    },
    {
     "t": "table",
     "head": [
      "**Element**",
      "**Bedeutung**"
     ],
     "rows": [
      [
       "Kasten oben, unterstrichen",
       "ein Objekt (Name : Klasse)"
      ],
      [
       "gestrichelte senkrechte Linie",
       "Lebenslinie: die Zeit läuft nach unten"
      ],
      [
       "Pfeil mit gefüllter Spitze",
       "Methodenaufruf (mit Argumenten)"
      ],
      [
       "gestrichelter Pfeil",
       "Rückgabe (mit Rückgabewert, falls vorhanden)"
      ],
      [
       "Pfeil zurück auf dasselbe Objekt",
       "Das Objekt ruft eine eigene Methode auf."
      ]
     ]
    }
   ]
  },
  {
   "title": "Vom Code zum Diagramm",
   "blocks": [
    {
     "t": "ol",
     "items": [
      {
       "e": "Objekte oben nebeneinander aufschreiben.",
       "s": "Beteiligte Objekte oben nebeneinander notieren (zuerst der Aufrufer).",
       "f": "Beteiligte Objekte in Aufrufreihenfolge anordnen."
      },
      {
       "e": "Jeden Aufruf als Pfeil eintragen, von oben nach unten.",
       "s": "Jeden Methodenaufruf als Pfeil vom Aufrufer zum Empfänger eintragen – in der Reihenfolge der Ausführung.",
       "f": "Aufrufe chronologisch als synchrone Nachrichten eintragen."
      },
      {
       "e": "Rückgaben gestrichelt zurück.",
       "s": "Rückgaben als gestrichelte Pfeile zurück, mit dem Wert.",
       "f": "Rückgaben als gestrichelte Antwortnachrichten."
      }
     ]
    },
    {
     "t": "box",
     "kind": "merke",
     "x": {
      "e": "Klassendiagramm = Bauplan. Sequenzdiagramm = Ablauf.",
      "s": "Klassendiagramm = **wer** es gibt (Struktur). Sequenzdiagramm = **wer wann mit wem** redet (Ablauf).",
      "f": "Struktur- und Verhaltenssicht ergänzen sich."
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
   "title": "Das Diagramm lesen",
   "min": 5,
   "afb": "I",
   "vh": [
    1
   ],
   "x": {
    "e": "Schauen Sie auf das Sequenzdiagramm zu bezahlen(1032).",
    "s": "Lesen Sie das Sequenzdiagramm zu `rb.bezahlen(1032)`.",
    "f": "Analysieren Sie das Sequenzdiagramm."
   },
   "blocks": [
    {
     "t": "seq",
     "objs": [
      "main",
      "rb : Rechnungsbuch",
      "r : Rechnung"
     ],
     "msgs": [
      {
       "a": 0,
       "b": 1,
       "m": "bezahlen(1032)"
      },
      {
       "a": 1,
       "b": 1,
       "m": "suche(1032)"
      },
      {
       "a": 1,
       "b": 2,
       "m": "getNummer()"
      },
      {
       "a": 2,
       "b": 1,
       "m": "1032",
       "ret": true
      },
      {
       "a": 1,
       "b": 2,
       "m": "bezahlen()"
      },
      {
       "a": 2,
       "b": 1,
       "m": "",
       "ret": true
      },
      {
       "a": 1,
       "b": 0,
       "m": "",
       "ret": true
      }
     ],
     "cap": "Was passiert bei rb.bezahlen(1032)? (vereinfacht: nur die gefundene Rechnung)"
    }
   ],
   "items": [
    {
     "id": "a",
     "type": "field",
     "lbl": "a",
     "q": "Wie viele Objekte sind beteiligt?",
     "num": 3
    },
    {
     "id": "b",
     "type": "mc",
     "lbl": "b",
     "q": "Welcher Pfeil kommt zuerst?",
     "opts": [
      "bezahlen(1032) von main an rb",
      "getNummer() von rb an r",
      "bezahlen() von rb an r"
     ],
     "a": [
      0
     ]
    },
    {
     "id": "c",
     "type": "mc",
     "lbl": "c",
     "q": "Was gibt getNummer() zurück?",
     "opts": [
      "1032",
      "true",
      "nichts"
     ],
     "a": [
      0
     ]
    }
   ],
   "hints": [
    "Die Zeit läuft von oben nach unten."
   ],
   "solution": [
    {
     "t": "p",
     "x": "a) drei (main, rb, r) b) bezahlen(1032) c) 1032"
    }
   ]
  },
  {
   "id": "A2",
   "nr": "2",
   "tier": "standard",
   "title": "Ein Diagramm zu summeOffen() zeichnen",
   "min": 10,
   "afb": "II",
   "vh": [
    3
   ],
   "x": {
    "e": "Zeichnen Sie das Sequenzdiagramm zu `rb.summeOffen()` mit zwei Rechnungen r1 und r2 (beide offen).",
    "s": "Zeichnen Sie das Sequenzdiagramm für `rb.summeOffen()` bei zwei offenen Rechnungen r1 und r2.",
    "f": "Modellieren Sie `rb.summeOffen()` (zwei offene Rechnungen) als Sequenzdiagramm."
   },
   "items": [
    {
     "id": "a",
     "type": "open",
     "lbl": null,
     "q": "Ihre Zeichnung (auf Papier) – beschreiben Sie die Pfeile in der Reihenfolge:"
    }
   ],
   "hints": [
    "Für jede Rechnung zuerst isBezahlt(), dann getBetrag()."
   ],
   "solution": [
    {
     "t": "seq",
     "objs": [
      "main",
      "rb : Rechnungsbuch",
      "r1 : Rechnung",
      "r2 : Rechnung"
     ],
     "msgs": [
      {
       "a": 0,
       "b": 1,
       "m": "summeOffen()"
      },
      {
       "a": 1,
       "b": 2,
       "m": "isBezahlt()"
      },
      {
       "a": 2,
       "b": 1,
       "m": "false",
       "ret": true
      },
      {
       "a": 1,
       "b": 2,
       "m": "getBetrag()"
      },
      {
       "a": 2,
       "b": 1,
       "m": "238.0",
       "ret": true
      },
      {
       "a": 1,
       "b": 3,
       "m": "isBezahlt()"
      },
      {
       "a": 3,
       "b": 1,
       "m": "false",
       "ret": true
      },
      {
       "a": 1,
       "b": 3,
       "m": "getBetrag()"
      },
      {
       "a": 3,
       "b": 1,
       "m": "308.21",
       "ret": true
      },
      {
       "a": 1,
       "b": 0,
       "m": "546.21",
       "ret": true
      }
     ]
    }
   ]
  },
  {
   "id": "A3",
   "nr": "3",
   "tier": "standard",
   "title": "Vom Diagramm zum Code",
   "min": 8,
   "afb": "II",
   "vh": [
    3
   ],
   "x": {
    "e": "Welcher Code passt zum Diagramm?",
    "s": "Schreiben Sie den Code der Methode, die zum Diagramm passt.",
    "f": "Überführen Sie das Diagramm in Code."
   },
   "blocks": [
    {
     "t": "seq",
     "objs": [
      "main",
      "rb : Rechnungsbuch",
      "r : Rechnung"
     ],
     "msgs": [
      {
       "a": 0,
       "b": 1,
       "m": "stornieren(1034)"
      },
      {
       "a": 1,
       "b": 1,
       "m": "suche(1034)"
      },
      {
       "a": 1,
       "b": 2,
       "m": "getNummer()"
      },
      {
       "a": 2,
       "b": 1,
       "m": "1034",
       "ret": true
      },
      {
       "a": 1,
       "b": 1,
       "m": "remove(r)"
      },
      {
       "a": 1,
       "b": 0,
       "m": "",
       "ret": true
      }
     ]
    }
   ],
   "items": [
    {
     "id": "a",
     "type": "open",
     "lbl": null,
     "q": "Ihre Methode stornieren:"
    }
   ],
   "hints": [
    "Erst suchen, dann aus der Liste entfernen."
   ],
   "solution": [
    {
     "t": "code",
     "code": "public void stornieren(int nummer)\n{\n    Rechnung r = suche(nummer);\n    if (r != null)\n    {\n        rechnungen.remove(r);\n    }\n}"
    }
   ]
  },
  {
   "id": "A4",
   "nr": "4",
   "tier": "experte",
   "title": "Klassendiagramm oder Sequenzdiagramm?",
   "min": 5,
   "afb": "III",
   "vh": [
    5
   ],
   "x": {
    "e": "Welches Diagramm hilft? Begründen Sie.",
    "s": "Welches Diagramm beantwortet die Frage besser? Begründen Sie.",
    "f": "Wählen Sie die geeignete Diagrammart und begründen Sie."
   },
   "items": [
    {
     "id": "a",
     "type": "open",
     "lbl": "a",
     "q": "„Welche Attribute hat eine Rechnung?“"
    },
    {
     "id": "b",
     "type": "open",
     "lbl": "b",
     "q": "„In welcher Reihenfolge werden Methoden bei bezahlen aufgerufen?“"
    }
   ],
   "hints": [
    "Struktur oder Ablauf?"
   ],
   "solution": [
    {
     "t": "p",
     "x": "a) Klassendiagramm (Struktur). b) Sequenzdiagramm (zeitlicher Ablauf)."
    }
   ]
  }
 ],
 "quiz": [
  {
   "type": "mc",
   "q": "Was zeigt ein Sequenzdiagramm?",
   "opts": [
    "den zeitlichen Ablauf von Methodenaufrufen",
    "die Attribute einer Klasse",
    "die Datenbanktabellen",
    "das Struktogramm einer Methode"
   ],
   "a": [
    0
   ],
   "expl": "Ablauf zwischen Objekten."
  },
  {
   "type": "mc",
   "q": "Was bedeutet ein gestrichelter Pfeil?",
   "opts": [
    "Rückgabe",
    "Aufruf",
    "Vererbung",
    "Fehler"
   ],
   "a": [
    0
   ],
   "expl": "Antwortnachricht."
  },
  {
   "type": "mc",
   "q": "In welche Richtung läuft die Zeit?",
   "opts": [
    "von oben nach unten",
    "von links nach rechts",
    "von unten nach oben",
    "gar nicht"
   ],
   "a": [
    0
   ],
   "expl": "Lebenslinie."
  }
 ],
 "reflexion": {
  "q": "Für wen ist ein Sequenzdiagramm im Betrieb besonders nützlich?",
  "a": "Für neue Teammitglieder und für die Fehlersuche: Man sieht, welches Objekt was tut, ohne den ganzen Code zu lesen."
 },
 "eigen": true,
 "bild": {
  "id": "IMG-12.1-E14-01",
  "alt": "Drei Figuren stehen nebeneinander, von jeder führt eine gestrichelte Linie nach unten.",
  "prompt": "Flache Vektor-Illustration im freundlichen Lehrbuchstil, Pastellfarben (Gelb #FFF1A8, Hellblau #CFE3FF, Mintgrün #D3F2D9, Rosa #FFD6E2) mit Akzenten in Dunkelblau #2B3A8F, klare dunkle Konturen, leicht verspielt, heller Hintergrund (#FBFAF6). Ort: das helle Büro der wheresoft GmbH, eines kleinen Softwarehauses. Personen jugendlich bis jung erwachsen, divers, freundlich. Motiv: Drei Figuren stehen nebeneinander, von jeder führt eine gestrichelte Linie nach unten. Zwischen ihnen fliegen nacheinander Briefumschläge mit Pfeilen hin und her – ein Sequenzdiagramm als Szene. Kein Text, keine Buchstaben, keine Ziffern, keine Logos im Bild.",
  "format": "16:9, mindestens 1600 × 900 Pixel"
 }
};
