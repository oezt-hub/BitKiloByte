/* 12.2-A5 – Abnahme (erzeugt mit tools/make_abnahme.js) */
window.CONTENT = window.CONTENT || {};
window.CONTENT["12.2-A5"] = {
 "situation": "Abnahme: Sie entwerfen die Datenbank der Schulungsabteilung allein.",
 "ziel": "Sie entwerfen eine Datenbank allein aus einer Situationsbeschreibung, vom ER-Modell bis zu den Tabellen, und prüfen den Entwurf auf Redundanzfreiheit und Konsistenz.",
 "einstieg": [
  {
   "id": "a",
   "type": "field",
   "lbl": "a",
   "q": "Wie lauten die drei Normalformen in Stichworten?",
   "accept": [
    "1NF"
   ]
  },
  {
   "id": "b",
   "type": "open",
   "lbl": "b",
   "q": "Wie wird eine 1:n-Beziehung in Tabellen umgesetzt?"
  },
  {
   "id": "c",
   "type": "open",
   "lbl": "c",
   "q": "Wie wird eine n:m-Beziehung in Tabellen umgesetzt?"
  }
 ],
 "info": [
  {
   "title": "So läuft die Abnahme",
   "blocks": [
    {
     "t": "p",
     "x": "Die Abnahme ist der Abschluss der Reihe. Sie **kontrollieren** das Produkt mit der Checkliste und **bewerten** Ihre Arbeit. Es gibt keine Note. Die Abnahme zeigt, was schon sitzt und was Sie nacharbeiten."
    },
    {
     "t": "ol",
     "items": [
      "**Testen:** Lesen Sie die Checkliste „Fertig ist es, wenn …“ vorher und haken Sie am Ende ab.",
      "**Entwerfen:** Erstellen Sie aus der Beschreibung Schritt für Schritt das ER-Modell und das Relationenmodell – genau wie in der Reihe.",
      "**Prüfen:** Kontrollieren Sie jede Tabelle mit den drei Normalformen.",
      "**Rückfragen beantworten:** Der Auftraggeber fragt nach, warum Ihr Entwurf redundanzfrei und konsistent ist.",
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
   "title": "Die Liste der Schulungsabteilung",
   "blocks": [
    {
     "t": "table",
     "head": [
      "**terminnr**",
      "**datum**",
      "**kursnr**",
      "**titel**",
      "**tagespreis**",
      "**raum**",
      "**buchungen**"
     ],
     "rows": [
      [
       "1",
       "12.04.2027",
       "10",
       "Kassensystem für Einsteiger",
       "680.00",
       "Rhein",
       "101 Bäckerei Sonnenschein (2 Personen), 103 Blumenhaus Tulpe (1 Person)"
      ],
      [
       "2",
       "19.04.2027",
       "20",
       "Lagerverwaltung Grundlagen",
       "720.00",
       "Ruhr",
       "102 Zweirad Kettenblatt (3 Personen)"
      ],
      [
       "3",
       "26.04.2027",
       "10",
       "Kassensystem für Einsteiger",
       "680.00",
       "Rhein",
       "104 Getränke Quelle (2 Personen), 101 Bäckerei Sonnenschein (1 Person)"
      ]
     ]
    }
   ]
  },
  {
   "title": "Der Weg in fünf Schritten",
   "blocks": [
    {
     "t": "p",
     "x": "**1.** **Informieren:** Welche Probleme hat die Liste? (Aufgabe 1)"
    },
    {
     "t": "p",
     "x": "**2.** **Planen:** Welche Entitätstypen und Beziehungen gibt es? ER-Diagramm zeichnen. (Aufgaben 2 und 3)"
    },
    {
     "t": "p",
     "x": "**3.** **Durchführen:** Das ER-Modell mit den drei Regeln in ein Relationenmodell überführen. (Aufgabe 4)"
    },
    {
     "t": "p",
     "x": "**4.** **Kontrollieren:** Die Daten eintragen und die Tabellen mit den Normalformen prüfen. (Aufgaben 5 und 6)"
    },
    {
     "t": "p",
     "x": "**5.** **Bewerten:** Was ist jetzt besser als in der Liste? (Reflexion)"
    },
    {
     "t": "box",
     "kind": "tipp",
     "x": "Schlagen Sie nach: Symbole des ER-Diagramms auf Blatt M02, Kardinalitäten auf Blatt M03, die drei Regeln auf Blatt M04, die Normalformen auf Blatt M05."
    }
   ]
  }
 ],
 "aufgaben": [
  {
   "id": "A0",
   "nr": "0",
   "tier": "basis",
   "title": "Checkliste für die Abnahme",
   "min": 8,
   "vh": [
    4
   ],
   "afb": "I",
   "x": "Lesen Sie die Checkliste vorher. Haken Sie am Ende ab, was Ihr Entwurf erfüllt.",
   "items": [
    {
     "id": "a",
     "type": "check",
     "q": "Fertig ist es, wenn …",
     "list": [
      "Alle Probleme der Liste sind benannt (Redundanz, mehrere Angaben in einem Feld).",
      "Das ER-Diagramm enthält alle Entitätstypen, Attribute, Schlüsselattribute und Kardinalitäten.",
      "Das Relationenmodell nennt alle Tabellen; Primärschlüssel unterstrichen, Fremdschlüssel mit Pfeil.",
      "Für jede Tabelle ist die Regel genannt, nach der sie entstanden ist.",
      "Alle Tabellen sind in der 3. Normalform."
     ]
    },
    {
     "id": "b",
     "type": "open",
     "q": "Mängelliste: Was fehlt oder funktioniert noch nicht?",
     "ph": "– …",
     "core": false
    }
   ],
   "hints": [
    "Prüfen heißt: Jeden Punkt an Ihrem Entwurf nachweisen – zeigen Sie auf die Stelle, die ihn erfüllt.",
    "Gehen Sie die Situation Satz für Satz durch: Ist jedes wichtige Nomen ein Entitätstyp oder ein Attribut geworden?"
   ],
   "solution": [
    {
     "t": "p",
     "x": "Individuell. Jeder Punkt der Checkliste sollte durch einen Test belegt sein."
    }
   ]
  },
  {
   "id": "A1",
   "nr": "1",
   "tier": "basis",
   "title": "Die Probleme der Liste",
   "x": "",
   "items": [
    {
     "id": "a",
     "type": "open",
     "lbl": "a",
     "q": "In welcher Spalte stehen mehrere Angaben in einem Feld?",
     "sol": "In der Spalte buchungen."
    },
    {
     "id": "b",
     "type": "field",
     "lbl": "b",
     "q": "Welche Angaben stehen in der Liste mehrfach? Nennen Sie zwei Beispiele.",
     "sol": "Zum Beispiel: Kurs 10 mit Titel, Tagespreis und Raum (bei den Terminen 1 und 3) und der Kunde 101 Bäckerei Sonnenschein (bei den Terminen 1 und 3).",
     "accept": [
      "Zum Beispiel"
     ]
    },
    {
     "id": "c",
     "type": "field",
     "lbl": "c",
     "q": "Der Kurs „Kassensystem für Einsteiger“ kostet künftig 700.00 Euro pro Tag. In wie vielen Zeilen muss der Preis geändert werden?",
     "sol": "In 2 Zeilen.",
     "accept": [
      "In 2 Zeilen"
     ]
    }
   ],
   "solution": [
    {
     "t": "p",
     "x": "a) In der Spalte buchungen. b) Zum Beispiel: Kurs 10 mit Titel, Tagespreis und Raum (bei den Terminen 1 und 3) und der Kunde 101 Bäckerei Sonnenschein (bei den Terminen 1 und 3). c) In 2 Zeilen."
    }
   ],
   "vh": [
    1
   ],
   "min": 6,
   "afb": "I"
  },
  {
   "id": "A2",
   "nr": "2",
   "tier": "basis",
   "title": "Entitätstypen und Beziehungen finden",
   "x": "Lesen Sie die Beschreibung.",
   "items": [
    {
     "id": "s1",
     "type": "show",
     "blocks": [
      {
       "t": "p",
       "x": "„Ein Kurs hat eine Kursnummer, einen Titel und einen Tagespreis. Ein Kurs wird an mehreren Terminen angeboten. Ein Termin hat eine Terminnummer, ein Datum und einen Raum. Jeder Termin gehört zu genau einem Kurs. Ein Termin wird von mehreren Kunden gebucht. Ein Kunde hat eine Kundennummer und eine Firma. Ein Kunde bucht mehrere Termine. Bei jeder Buchung wird die Teilnehmerzahl gespeichert.“"
      }
     ]
    },
    {
     "id": "a",
     "type": "field",
     "lbl": "a",
     "q": "Nennen Sie die drei Entitätstypen.",
     "sol": "Kurs, Termin, Kunde",
     "accept": [
      "Kurs, Termin, Kunde"
     ]
    },
    {
     "id": "b",
     "type": "field",
     "lbl": "b",
     "q": "Kardinalität zwischen Kurs und Termin:",
     "sol": "1:n (ein Kurs hat mehrere Termine, ein Termin gehört zu einem Kurs)",
     "accept": [
      "1:n"
     ]
    },
    {
     "id": "c",
     "type": "field",
     "lbl": "c",
     "q": "Kardinalität zwischen Termin und Kunde:",
     "sol": "n:m",
     "accept": [
      "n:m"
     ]
    },
    {
     "id": "d",
     "type": "field",
     "lbl": "d",
     "q": "Welches Attribut ist ein Beziehungsattribut?",
     "sol": "teilnehmerzahl",
     "accept": [
      "teilnehmerzahl"
     ]
    }
   ],
   "solution": [
    {
     "t": "p",
     "x": "a) Kurs, Termin, Kunde b) 1:n (ein Kurs hat mehrere Termine, ein Termin gehört zu einem Kurs) c) n:m d) teilnehmerzahl"
    }
   ],
   "vh": [
    2
   ],
   "min": 8,
   "afb": "I"
  },
  {
   "id": "A3",
   "nr": "3",
   "tier": "standard",
   "title": "Das ER-Diagramm",
   "x": "Zeichnen Sie das ER-Diagramm der Schulungsverwaltung mit allen Attributen, Schlüsselattributen und Kardinalitäten.",
   "items": [
    {
     "id": "f1",
     "type": "open",
     "q": ""
    }
   ],
   "solution": [
    {
     "t": "pic",
     "src": "img/doc/12.2-M06-L-1.png",
     "alt": "Abbildung 1 zu 12.2-M06-L",
     "key": "P1"
    }
   ],
   "vh": [
    3
   ],
   "min": 12,
   "afb": "II"
  },
  {
   "id": "A4",
   "nr": "4",
   "tier": "standard",
   "title": "Das Relationenmodell",
   "x": "Überführen Sie Ihr ER-Modell in ein Relationenmodell. Notieren Sie alle Tabellen in Kurzschreibweise. Schreiben Sie hinter jede Tabelle die Regel, nach der sie entstanden ist.",
   "items": [
    {
     "id": "f1",
     "type": "open",
     "q": ""
    }
   ],
   "solution": [
    {
     "t": "ul",
     "items": [
      "kurs(kursnr, titel, tagespreis) – Regel 1",
      "termin(terminnr, datum, raum, ↑kursnr) – Regel 1 und Regel 2 (Kurs ist die 1-Seite)",
      "kunde(kundennr, firma) – Regel 1",
      "buchung(↑terminnr, ↑kundennr, teilnehmerzahl) – Regel 3"
     ]
    }
   ],
   "vh": [
    3
   ],
   "min": 10,
   "afb": "II"
  },
  {
   "id": "A5",
   "nr": "5",
   "tier": "standard",
   "title": "Die Daten eintragen",
   "x": "Übertragen Sie die Daten der Liste in Ihre Tabellen termin und buchung.",
   "items": [
    {
     "id": "s1",
     "type": "show",
     "blocks": [
      {
       "t": "p",
       "x": "**termin**"
      }
     ]
    },
    {
     "id": "s2",
     "type": "trace",
     "head": [
      "**terminnr**",
      "**datum**",
      "**raum**",
      "**kursnr**"
     ],
     "rows": [
      [
       "=",
       "12.04.2027",
       "Rhein",
       "10"
      ],
      [
       "=",
       "19.04.2027",
       "Ruhr",
       "20"
      ],
      [
       "=",
       "26.04.2027",
       "Rhein",
       "10"
      ]
     ]
    },
    {
     "id": "s3",
     "type": "show",
     "blocks": [
      {
       "t": "p",
       "x": "**buchung**"
      }
     ]
    },
    {
     "id": "s4",
     "type": "trace",
     "head": [
      "**terminnr**",
      "**kundennr**",
      "**teilnehmerzahl**"
     ],
     "rows": [
      [
       "=",
       "101",
       "2"
      ],
      [
       "=",
       "103",
       "1"
      ],
      [
       "=",
       "102",
       "3"
      ],
      [
       "=",
       "104",
       "2"
      ],
      [
       "=",
       "101",
       "1"
      ]
     ]
    }
   ],
   "solution": [
    {
     "t": "p",
     "x": "**termin**"
    },
    {
     "t": "table",
     "head": [
      "**terminnr**",
      "**datum**",
      "**raum**",
      "**kursnr**"
     ],
     "rows": [
      [
       "1",
       "12.04.2027",
       "Rhein",
       "10"
      ],
      [
       "2",
       "19.04.2027",
       "Ruhr",
       "20"
      ],
      [
       "3",
       "26.04.2027",
       "Rhein",
       "10"
      ]
     ]
    },
    {
     "t": "p",
     "x": "**buchung**"
    },
    {
     "t": "table",
     "head": [
      "**terminnr**",
      "**kundennr**",
      "**teilnehmerzahl**"
     ],
     "rows": [
      [
       "1",
       "101",
       "2"
      ],
      [
       "1",
       "103",
       "1"
      ],
      [
       "2",
       "102",
       "3"
      ],
      [
       "3",
       "104",
       "2"
      ],
      [
       "3",
       "101",
       "1"
      ]
     ]
    },
    {
     "t": "p",
     "x": "Erklärung: Titel und Tagespreis stehen nur noch in der Tabelle kurs, die Firmen nur noch in der Tabelle kunde."
    }
   ],
   "vh": [
    3
   ],
   "min": 8,
   "afb": "II"
  },
  {
   "id": "A6",
   "nr": "6",
   "tier": "experte",
   "title": "Kontrolle mit den Normalformen",
   "x": "Ein Kollege schlägt vor, den Titel des Kurses zusätzlich in die Tabelle termin zu schreiben: termin(terminnr, datum, raum, ↑kursnr, titel).",
   "items": [
    {
     "id": "a",
     "type": "field",
     "lbl": "a",
     "q": "Von welchem Attribut hängt der Titel ab?",
     "sol": "Von der kursnr.",
     "accept": [
      "Von der kursnr"
     ]
    },
    {
     "id": "b",
     "type": "field",
     "lbl": "b",
     "q": "Welche Normalform wäre verletzt?",
     "sol": "Die dritte Normalform: Der Titel hängt von der kursnr ab, und die kursnr ist in der Tabelle termin kein Schlüssel.",
     "accept": [
      "Die dritte Normalform"
     ]
    },
    {
     "id": "c",
     "type": "field",
     "lbl": "c",
     "q": "Welche Anomalie droht?",
     "sol": "Die Änderungsanomalie: Bekommt der Kurs einen neuen Titel, muss er bei jedem Termin dieses Kurses geändert werden. Wird ein Termin vergessen, hat derselbe Kurs zwei Titel.",
     "accept": [
      "Die Änderungsanomalie"
     ]
    }
   ],
   "solution": [
    {
     "t": "p",
     "x": "a) Von der kursnr. b) Die dritte Normalform: Der Titel hängt von der kursnr ab, und die kursnr ist in der Tabelle termin kein Schlüssel. c) Die Änderungsanomalie: Bekommt der Kurs einen neuen Titel, muss er bei jedem Termin dieses Kurses geändert werden. Wird ein Termin vergessen, hat derselbe Kurs zwei Titel."
    }
   ],
   "vh": [
    4
   ],
   "min": 8,
   "afb": "III"
  },
  {
   "id": "A7",
   "nr": "7",
   "tier": "experte",
   "title": "Die Räume genauer verwalten",
   "x": "Zu jedem Raum sollen jetzt die Raumnummer, der Name und die Anzahl der Plätze gespeichert werden. In einem Raum finden viele Termine statt, ein Termin findet in genau einem Raum statt. Wie ändert sich das Relationenmodell? Notieren Sie die neue und die geänderte Tabelle.",
   "items": [
    {
     "id": "f1",
     "type": "open",
     "q": ""
    }
   ],
   "solution": [
    {
     "t": "ul",
     "items": [
      "neu: raum(raumnr, name, plaetze)",
      "geändert: termin(terminnr, datum, ↑kursnr, ↑raumnr)"
     ]
    },
    {
     "t": "p",
     "x": "Erklärung: Raum und Termin stehen in einer 1:n-Beziehung. Nach Regel 2 kommt die raumnr als Fremdschlüssel in die Tabelle termin und ersetzt dort das Attribut raum."
    }
   ],
   "vh": [
    5
   ],
   "min": 10,
   "afb": "III"
  },
  {
   "id": "A8",
   "nr": "8",
   "tier": "standard",
   "title": "Rückfrage von Herrn Okafor: Ist der Entwurf redundanzfrei?",
   "min": 8,
   "vh": [
    5
   ],
   "afb": "III",
   "items": [
    {
     "id": "a",
     "type": "open",
     "lbl": "a",
     "q": "Zeigen Sie an Ihrem Entwurf: Warum steht jede Angabe nur einmal (Redundanzfreiheit)?"
    },
    {
     "id": "b",
     "type": "open",
     "lbl": "b",
     "q": "Ein Kurs bekommt einen neuen Tagespreis. Warum können sich die Daten jetzt nicht mehr widersprechen (Konsistenz)?"
    }
   ],
   "hints": [
    "Wo steht der Tagespreis in der Liste, wo in Ihren Tabellen?",
    "Wie viele Zeilen müssen Sie bei einer Preisänderung jetzt ändern?"
   ],
   "solution": [
    {
     "t": "ul",
     "items": [
      "a) Kursdaten stehen nur in kurs, Kundendaten nur in kunde. Termin und Buchung verweisen über Fremdschlüssel darauf, statt die Angaben zu wiederholen.",
      "b) Der Tagespreis steht nur in einer Zeile der Tabelle kurs. Eine Änderung an dieser Stelle gilt für alle Termine. Es gibt keine zweite Stelle, die man vergessen könnte."
     ]
    }
   ]
  }
 ],
 "reflexion": {
  "q": "Welche Rückfrage des Auftraggebers konnten Sie sicher beantworten, bei welcher haben Sie gezögert? Was arbeiten Sie bis zur nächsten Stunde nach?",
  "a": "Individuell. Erwartet wird eine konkrete Rückfrage oder ein Fachbegriff und ein konkreter Schritt zum Nacharbeiten."
 },
 "bild": {
  "id": "IMG-12.2-M06-01",
  "alt": "Ein Schulungsraum mit einer Pinnwand voller Terminzettel.",
  "prompt": "Flache Vektor-Illustration im freundlichen Lehrbuchstil, Pastellfarben (Gelb #FFF1A8, Hellblau #CFE3FF, Mintgrün #D3F2D9, Rosa #FFD6E2) mit Akzenten in Dunkelblau #2B3A8F, klare dunkle Konturen, leicht verspielt, heller Hintergrund (#FBFAF6). Ort: das helle Büro der wheresoft GmbH, eines kleinen Softwarehauses. Personen jugendlich bis jung erwachsen, divers, freundlich. Motiv: Ein Schulungsraum mit einer Pinnwand voller Terminzettel. Eine Person ordnet die Zettel zu einem Plan aus Formen und Tabellen. Kein Text, keine Buchstaben, keine Ziffern, keine Logos im Bild.",
  "format": "16:9, mindestens 1600 × 900 Pixel"
 },
 "einstiegLsg": [
  {
   "t": "p",
   "x": "**a)** 1NF: In jedem Feld steht nur ein Wert. 2NF: Jedes Attribut hängt vom ganzen Primärschlüssel ab. 3NF: Kein Attribut hängt von einem Attribut ab, das nicht der Schlüssel ist. b) Der Primärschlüssel der 1-Seite kommt als Fremdschlüssel in die Tabelle der n-Seite. c) Sie wird eine eigene Tabelle mit den Schlüsseln beider Seiten."
  }
 ],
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
  "Ich kann aus einer Situation Entitätstypen, Attribute und Beziehungen finden.",
  "Ich kann ein ER-Modell mit den drei Regeln in Tabellen überführen.",
  "Ich kann begründen, warum ein Entwurf redundanzfrei und konsistent ist."
 ],
 "begriffe": [
  "Redundanz",
  "Primärschlüssel",
  "Fremdschlüssel",
  "Kardinalität",
  "Normalform"
 ],
 "quiz": [
  {
   "type": "mc",
   "q": "Wie wird eine n:m-Beziehung umgesetzt?",
   "opts": [
    "Mit einer eigenen Tabelle mit beiden Schlüsseln.",
    "Mit einem Fremdschlüssel auf der n-Seite.",
    "Gar nicht.",
    "Mit zwei Primärschlüsseln in einer der Tabellen."
   ],
   "a": [
    0
   ],
   "expl": "Regel 3: eigene Tabelle, zusammengesetzter Primärschlüssel aus beiden Fremdschlüsseln."
  },
  {
   "type": "mc",
   "q": "Wohin kommt bei 1:n der Fremdschlüssel?",
   "opts": [
    "auf die 1-Seite",
    "auf die n-Seite",
    "in beide Tabellen",
    "in eine neue Tabelle"
   ],
   "a": [
    1
   ],
   "expl": "Regel 2: zur n-Seite."
  },
  {
   "type": "mc",
   "q": "Was bedeutet Konsistenz?",
   "opts": [
    "Die Daten widersprechen sich nicht.",
    "Jede Angabe steht mehrfach da.",
    "Die Tabelle ist sortiert.",
    "Es gibt keinen Primärschlüssel."
   ],
   "a": [
    0
   ],
   "expl": "Konsistent heißt widerspruchsfrei."
  }
 ]
};
