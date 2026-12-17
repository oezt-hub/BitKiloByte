/* 12.2-A5 (erzeugt mit tools/reihen/r5.js) */
window.CONTENT = window.CONTENT || {};
window.CONTENT["12.2-A5"] = {
 "situation": "Abnahme: Frau Demir braucht eine Datenbank für die Schulungen.",
 "ziel": {
  "e": "Sie entwerfen allein eine Datenbank für die Schulungen. Sie erklären Frau Demir, warum der Entwurf gut ist.",
  "s": "Sie entwerfen eigenständig eine Datenbank aus einer Situationsbeschreibung – vom ER-Modell bis zu den Tabellen – und begründen gegenüber Frau Demir, warum der Entwurf redundanzfrei und konsistent ist.",
  "f": "Sie entwerfen eigenständig eine Datenbank aus einer Situationsbeschreibung – vom ER-Modell bis zu den Tabellen – und begründen gegenüber Frau Demir, warum der Entwurf redundanzfrei und konsistent ist."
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
  "Ich kann aus einer Situation Entitätstypen, Attribute und Beziehungen finden.",
  "Ich kann ein ER-Modell mit den drei Regeln in Tabellen überführen.",
  "Ich kann begründen, warum ein Entwurf redundanzfrei und konsistent ist."
 ],
 "begriffe": [
  "Redundanz",
  "Konsistenz",
  "Primärschlüssel",
  "Fremdschlüssel",
  "Kardinalität",
  "Normalform"
 ],
 "info": [
  {
   "title": "So läuft die Abnahme",
   "blocks": [
    {
     "t": "p",
     "x": {
      "e": "Die Abnahme ist der Abschluss der Reihe. Sie prüfen Ihren Entwurf mit der Checkliste. Es gibt keine Note.",
      "s": "Die Abnahme ist der Abschluss der Reihe. Sie **kontrollieren** Ihren Entwurf mit der Checkliste und **bewerten** Ihre Arbeit. Es gibt keine Note. Die Abnahme zeigt, was schon sitzt und was Sie nacharbeiten.",
      "f": "Die Abnahme ist der Abschluss der Reihe. Sie **kontrollieren** Ihren Entwurf mit der Checkliste und **bewerten** Ihre Arbeit. Es gibt keine Note. Die Abnahme zeigt, was schon sitzt und was Sie nacharbeiten."
     }
    },
    {
     "t": "ol",
     "items": [
      "**Analysieren:** Lesen Sie Frau Demirs Liste und ihre Wünsche. Was läuft schief?",
      "**Entwerfen:** Zeichnen Sie das ER-Modell und machen Sie daraus Tabellen – genau wie in der Reihe.",
      "**Prüfen:** Kontrollieren Sie jede Tabelle mit den drei Prüffragen der Normalformen.",
      "**Rückfragen beantworten:** Frau Demir fragt nach, warum der Entwurf besser ist als ihre Liste.",
      "**Nachbessern:** Notieren Sie Mängel und beheben Sie sie."
     ]
    },
    {
     "t": "box",
     "kind": "merke",
     "x": "**Rollenspiel:** Eine Person stellt den Entwurf vor. Die andere spielt Frau Demir, prüft mit der Checkliste und fragt nach. Nach jedem Abschnitt tauschen Sie die Rollen."
    }
   ]
  },
  {
   "title": "Der Auftrag von Frau Demir",
   "blocks": [
    {
     "t": "p",
     "x": {
      "e": "Frau Demir aus der Personalentwicklung plant die Schulungen bei wheresoft. Sie führt eine Liste:",
      "s": "Frau Demir aus der Personalentwicklung organisiert die Schulungen der wheresoft GmbH. Bisher führt sie diese Liste:",
      "f": "Frau Demir aus der Personalentwicklung organisiert die Schulungen der wheresoft GmbH. Bisher führt sie diese Liste:"
     }
    },
    {
     "t": "table",
     "head": [
      "**kursnr**",
      "**titel**",
      "**beginn**",
      "**tage**",
      "**raum**",
      "**plätze**",
      "**teilnehmer**"
     ],
     "rows": [
      [
       "301",
       "Tabellenkalkulation für Fortgeschrittene",
       "12.01.2027",
       "2",
       "2.14 Schulungsraum",
       "12",
       "201 Sabine Krüger (Vertrieb), 203 Lena Vogt (Vertrieb)"
      ],
      [
       "302",
       "Datenschutz im Büro",
       "19.01.2027",
       "1",
       "1.05 Besprechungsraum",
       "8",
       "202 Murat Aydın (Support), 204 Paul Richter (Support), 201 Sabine Krüger (Vertrieb)"
      ],
      [
       "303",
       "Kundengespräche führen",
       "26.01.2027",
       "1",
       "2.14 Schulungsraum",
       "12",
       "203 Lena Vogt (Vertrieb)"
      ]
     ]
    },
    {
     "t": "p",
     "x": {
      "e": "**Frau Demir:** „Jeder Kurs findet in genau einem Raum statt. In einem Raum finden viele Kurse statt. Jeder Teilnehmer kann viele Kurse buchen, und ein Kurs hat viele Teilnehmer. Ich will auch wissen, **wann** jemand gebucht hat.“",
      "s": "**Frau Demir:** „Jeder Kurs findet in genau einem Raum statt; in einem Raum finden natürlich viele Kurse statt. Jeder Teilnehmer kann mehrere Kurse buchen, und ein Kurs hat mehrere Teilnehmer. Außerdem möchte ich wissen, **wann** jemand gebucht hat – dann sehe ich, wer zuerst dran war, wenn ein Kurs voll ist.“",
      "f": "**Frau Demir:** „Jeder Kurs findet in genau einem Raum statt; in einem Raum finden natürlich viele Kurse statt. Jeder Teilnehmer kann mehrere Kurse buchen, und ein Kurs hat mehrere Teilnehmer. Außerdem möchte ich wissen, **wann** jemand gebucht hat – dann sehe ich, wer zuerst dran war, wenn ein Kurs voll ist.“"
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
    "e": "Lesen Sie die Checkliste vorher. Haken Sie am Ende ab, was Ihr Entwurf erfüllt.",
    "s": "Lesen Sie die Checkliste vorher. Haken Sie am Ende nur ab, was Ihr Entwurf nachweislich erfüllt.",
    "f": "Lesen Sie die Checkliste vorher. Haken Sie am Ende nur ab, was Ihr Entwurf nachweislich erfüllt."
   },
   "items": [
    {
     "id": "a",
     "type": "check",
     "q": "Fertig ist es, wenn …",
     "list": [
      "Alle Probleme der Schulungsliste sind benannt (mehrere Werte in einem Feld, Redundanz).",
      "Das ER-Modell enthält Kurs, Teilnehmer und Raum mit Schlüsselattributen und Kardinalitäten.",
      "Das Beziehungsattribut gebucht_am hängt an der richtigen Beziehung.",
      "Das Relationenmodell hat vier Tabellen; Primärschlüssel unterstrichen, Fremdschlüssel mit ↑.",
      "Jede Tabelle ist in der 3. Normalform.",
      "Rückfragen zu Redundanzfreiheit und Konsistenz sind beantwortet."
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
    "Gehen Sie die Liste von oben nach unten durch – sie folgt den Schritten der Reihe.",
    "Zu jedem Punkt gehört eine Aufgabe dieser Abnahme. Haken Sie erst ab, wenn die Aufgabe geprüft ist.",
    "Was noch fehlt, schreiben Sie in die Mängelliste – mit dem Schritt, mit dem Sie es beheben."
   ]
  },
  {
   "id": "A2",
   "nr": "2",
   "tier": "basis",
   "title": "Die Liste analysieren",
   "min": 6,
   "afb": "I",
   "vh": [
    1
   ],
   "x": {
    "e": "Was ist an Frau Demirs Liste schlecht? Kreuzen Sie alle Probleme an.",
    "s": "Analysieren Sie Frau Demirs Liste. Kreuzen Sie alle Probleme an.",
    "f": "Analysieren Sie Frau Demirs Liste. Kreuzen Sie alle Probleme an."
   },
   "items": [
    {
     "id": "a",
     "type": "mc",
     "lbl": "a",
     "q": "Richtig ist:",
     "opts": [
      "In der Spalte teilnehmer stehen mehrere Werte in einem Feld.",
      "Raum 2.14 steht mit seinen Plätzen mehrfach in der Liste.",
      "Sabine Krüger und ihre Abteilung stehen mehrfach in der Liste.",
      "Die Liste hat zu wenige Spalten.",
      "Die Kursnummer ist als Primärschlüssel ungeeignet."
     ],
     "a": [
      0,
      1,
      2
     ],
     "why": {
      "3": "Es fehlen keine Spalten – im Gegenteil, eine Spalte enthält zu viel.",
      "4": "Jeder Kurs hat eine eigene Nummer. Sie eignet sich gut als Primärschlüssel für den Kurs."
     }
    },
    {
     "id": "b",
     "type": "field",
     "lbl": "b",
     "q": "Der Schulungsraum 2.14 bekommt neue Tische: 16 statt 12 Plätze. Wie viele Stellen muss Frau Demir in der Liste ändern?",
     "num": 2,
     "ph": "Anzahl",
     "fb": [
      [
       "^1$",
       "Raum 2.14 kommt bei Kurs 301 und 303 vor."
      ]
     ]
    }
   ],
   "tips": [
    "Suchen Sie nach Feldern mit mehreren Angaben und nach Angaben, die mehrfach vorkommen.",
    "Drei Aussagen stimmen. Prüfen Sie Raum 2.14 und Sabine Krüger: Wie oft stehen sie in der Liste?",
    "Mehrere Werte in teilnehmer, Raum 2.14 doppelt, Sabine Krüger doppelt. Der Raum steht bei Kurs 301 und …"
   ],
   "solution": [
    {
     "t": "ul",
     "items": [
      "a) mehrere Werte in teilnehmer, Raum 2.14 doppelt, Sabine Krüger doppelt",
      "b) 2 Stellen (Kurs 301 und 303) – vergisst man eine, ist die Liste inkonsistent."
     ]
    }
   ]
  },
  {
   "id": "A3",
   "nr": "3",
   "tier": "standard",
   "title": "Das ER-Modell entwerfen",
   "min": 10,
   "afb": "II",
   "vh": [
    3
   ],
   "x": {
    "e": "Legen Sie alle Beziehungen mit Verb und Kardinalitäten an.",
    "s": "Entwerfen Sie das ER-Modell: Legen Sie alle Beziehungen mit Verb und Kardinalitäten an.",
    "f": "Entwerfen Sie das ER-Modell: Legen Sie alle Beziehungen mit Verb und Kardinalitäten an."
   },
   "items": [
    {
     "id": "a",
     "type": "er",
     "h": 230,
     "ents": [
      {
       "id": "R",
       "name": "Raum",
       "attrs": [
        "raumnr*",
        "bezeichnung",
        "plaetze"
       ],
       "x": 15,
       "y": 50
      },
      {
       "id": "K",
       "name": "Kurs",
       "attrs": [
        "kursnr*",
        "titel",
        "beginn",
        "tage"
       ],
       "x": 50,
       "y": 50
      },
      {
       "id": "T",
       "name": "Teilnehmer",
       "attrs": [
        "teilnehmernr*",
        "name",
        "abteilung"
       ],
       "x": 85,
       "y": 50
      }
     ],
     "verbs": [
      "findet statt in",
      "bucht",
      "leitet",
      "reinigt"
     ],
     "want": [
      {
       "a": "K",
       "b": "R",
       "verb": "findet statt in",
       "ca": "n",
       "cb": "1",
       "why": "Kurs – Raum: Jeder Kurs findet in genau einem Raum statt (1 bei Raum), in einem Raum finden viele Kurse statt (n bei Kurs)."
      },
      {
       "a": "T",
       "b": "K",
       "verb": "bucht",
       "ca": "n",
       "cb": "m",
       "why": "Teilnehmer – Kurs: In beide Richtungen „mehrere“. Das ist n:m."
      }
     ],
     "nein": {
      "R|T": "Teilnehmer und Raum hängen nur über den Kurs zusammen. Eine direkte Beziehung würde dieselbe Information doppelt speichern."
     }
    },
    {
     "id": "b",
     "type": "mc",
     "lbl": "b",
     "q": "Wo gehört das Attribut gebucht_am hin?",
     "opts": [
      "an die Beziehung „bucht“",
      "zum Teilnehmer",
      "zum Kurs"
     ],
     "a": [
      0
     ]
    }
   ],
   "tips": [
    "Suchen Sie in Frau Demirs Text die Verben. Welche zwei Dinge verbindet jedes Verb?",
    "Es gibt zwei Beziehungen. Eine ist 1:n, eine ist ___. Raum und Teilnehmer sind nicht direkt verbunden.",
    "Kurs n – findet statt in – 1 Raum. Teilnehmer – bucht – Kurs: Wie viele in jede Richtung?"
   ],
   "solution": [
    {
     "t": "er",
     "h": 330,
     "ents": [
      {
       "id": "R",
       "name": "Raum",
       "attrs": [
        "raumnr*",
        "bezeichnung",
        "plaetze"
       ],
       "x": 15,
       "y": 50
      },
      {
       "id": "K",
       "name": "Kurs",
       "attrs": [
        "kursnr*",
        "titel",
        "beginn",
        "tage"
       ],
       "x": 50,
       "y": 50
      },
      {
       "id": "T",
       "name": "Teilnehmer",
       "attrs": [
        "teilnehmernr*",
        "name",
        "abteilung"
       ],
       "x": 85,
       "y": 50
      }
     ],
     "rels": [
      {
       "a": "K",
       "b": "R",
       "verb": "findet statt in",
       "ca": "n",
       "cb": "1"
      },
      {
       "a": "T",
       "b": "K",
       "verb": "bucht",
       "ca": "n",
       "cb": "m",
       "attrs": [
        "gebucht_am"
       ]
      }
     ],
     "cap": "ER-Modell der Schulungsdatenbank"
    },
    {
     "t": "p",
     "x": "b) an die Beziehung „bucht“ – das Datum gilt für die Kombination aus Teilnehmer und Kurs."
    }
   ]
  },
  {
   "id": "A4",
   "nr": "4",
   "tier": "standard",
   "title": "Die Tabellen festlegen",
   "min": 10,
   "afb": "II",
   "vh": [
    3
   ],
   "x": {
    "e": "Machen Sie aus dem ER-Modell vier Tabellen. Markieren Sie Primär- und Fremdschlüssel.",
    "s": "Überführen Sie das ER-Modell in das Relationenmodell. Legen Sie Primär- und Fremdschlüssel fest.",
    "f": "Überführen Sie das ER-Modell in das Relationenmodell. Legen Sie Primär- und Fremdschlüssel fest."
   },
   "blocks": [
    {
     "t": "er",
     "h": 330,
     "ents": [
      {
       "id": "R",
       "name": "Raum",
       "attrs": [
        "raumnr*",
        "bezeichnung",
        "plaetze"
       ],
       "x": 15,
       "y": 50
      },
      {
       "id": "K",
       "name": "Kurs",
       "attrs": [
        "kursnr*",
        "titel",
        "beginn",
        "tage"
       ],
       "x": 50,
       "y": 50
      },
      {
       "id": "T",
       "name": "Teilnehmer",
       "attrs": [
        "teilnehmernr*",
        "name",
        "abteilung"
       ],
       "x": 85,
       "y": 50
      }
     ],
     "rels": [
      {
       "a": "K",
       "b": "R",
       "verb": "findet statt in",
       "ca": "n",
       "cb": "1"
      },
      {
       "a": "T",
       "b": "K",
       "verb": "bucht",
       "ca": "n",
       "cb": "m",
       "attrs": [
        "gebucht_am"
       ]
      }
     ],
     "cap": "ER-Modell der Schulungsdatenbank"
    }
   ],
   "items": [
    {
     "id": "a",
     "type": "nf",
     "attrs": [
      "raumnr",
      "bezeichnung",
      "plaetze",
      "kursnr",
      "titel",
      "beginn",
      "tage",
      "teilnehmernr",
      "name",
      "abteilung",
      "gebucht_am"
     ],
     "names": [
      "raum",
      "kurs",
      "teilnehmer",
      "buchung"
     ],
     "want": [
      {
       "name": "raum",
       "attrs": [
        "raumnr",
        "bezeichnung",
        "plaetze"
       ],
       "pk": [
        "raumnr"
       ],
       "fk": []
      },
      {
       "name": "kurs",
       "attrs": [
        "kursnr",
        "titel",
        "beginn",
        "tage",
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
       "name": "teilnehmer",
       "attrs": [
        "teilnehmernr",
        "name",
        "abteilung"
       ],
       "pk": [
        "teilnehmernr"
       ],
       "fk": []
      },
      {
       "name": "buchung",
       "attrs": [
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
     ],
     "why": {
      "raumnr@kurs": "Regel 2: Ein Kurs findet in genau einem Raum statt. raumnr kommt als Fremdschlüssel in kurs.",
      "gebucht_am": "gebucht_am ist das Beziehungsattribut von „bucht“. Es gehört in die Tabelle buchung.",
      "kursnr@buchung": "Regel 3: buchung braucht die Schlüssel beider Seiten.",
      "teilnehmernr@buchung": "Regel 3: buchung braucht die Schlüssel beider Seiten.",
      "plaetze": "Die Platzzahl hängt nur vom Raum ab.",
      "abteilung": "Die Abteilung gehört zum Teilnehmer."
     }
    }
   ],
   "tips": [
    "Regel 1 für jeden Entitätstyp, dann Regel 2 für 1:n und Regel 3 für n:m.",
    "kurs bekommt einen Fremdschlüssel (↑___). buchung bekommt beide Schlüssel und gebucht_am.",
    "buchung (↑kursnr, ↑teilnehmernr, gebucht_am): beide Nummern zusammen sind der Primärschlüssel."
   ],
   "solution": [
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
       "n": "kurs",
       "a": [
        "kursnr",
        "titel",
        "beginn",
        "tage",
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
       "n": "teilnehmer",
       "a": [
        "teilnehmernr",
        "name",
        "abteilung"
       ],
       "pk": [
        "teilnehmernr"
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
    }
   ]
  },
  {
   "id": "A5",
   "nr": "5",
   "tier": "standard",
   "title": "Rückfragen von Frau Demir",
   "min": 8,
   "afb": "III",
   "vh": [
    5
   ],
   "x": {
    "e": "Frau Demir fragt nach. Antworten Sie.",
    "s": "Beantworten Sie Frau Demirs Rückfragen mit Fachbegriffen.",
    "f": "Beantworten Sie Frau Demirs Rückfragen mit Fachbegriffen."
   },
   "items": [
    {
     "id": "a",
     "type": "field",
     "lbl": "a",
     "q": "„Raum 2.14 hat jetzt 16 Plätze. Wie viele Zeilen muss ich in Ihren Tabellen ändern?“",
     "num": 1,
     "ph": "Anzahl",
     "fb": [
      [
       "^2$",
       "In Ihren Tabellen stehen die Plätze nur noch in der Tabelle raum."
      ]
     ]
    },
    {
     "id": "b",
     "type": "open",
     "lbl": "b",
     "q": "„Warum steht der Name von Sabine Krüger nicht mehr bei jeder Buchung?“"
    },
    {
     "id": "c",
     "type": "open",
     "lbl": "c",
     "q": "„Ist Ihr Entwurf wirklich in der 3. Normalform? Zeigen Sie es mir an der Tabelle kurs.“"
    }
   ],
   "tips": [
    "Fachbegriffe: Redundanz, Konsistenz, Fremdschlüssel, Normalform.",
    "Zu b): In buchung steht nur die ___. Der Name steht einmal in teilnehmer.",
    "Zu c): Gehen Sie die drei Prüffragen durch. Hängt titel, beginn oder tage von raumnr ab?"
   ],
   "solution": [
    {
     "t": "ul",
     "items": [
      "a) 1 Zeile (in raum) – vorher waren es 2.",
      "b) In buchung steht nur die teilnehmernr als Fremdschlüssel. Der Name steht einmal in teilnehmer. So gibt es keine Redundanz, und der Name kann sich nicht widersprechen (Konsistenz).",
      "c) 1. NF: jedes Feld ein Wert. 2. NF: Schlüssel einspaltig. 3. NF: titel, beginn und tage hängen nur von kursnr ab; die Raumdaten stehen nicht in kurs, nur ↑raumnr."
     ]
    }
   ]
  },
  {
   "id": "A6",
   "nr": "6",
   "tier": "experte",
   "title": "Änderungswunsch: Trainerinnen und Trainer",
   "min": 8,
   "afb": "III",
   "vh": [
    3,
    5
   ],
   "x": {
    "e": "Frau Demir will auch speichern, wer einen Kurs leitet. Erweitern Sie den Entwurf.",
    "s": "Frau Demir möchte künftig auch die Trainerinnen und Trainer speichern. Erweitern Sie den Entwurf.",
    "f": "Frau Demir möchte künftig auch die Trainerinnen und Trainer speichern. Erweitern Sie den Entwurf."
   },
   "blocks": [
    {
     "t": "p",
     "x": {
      "e": "**Frau Demir:** „Jeder Kurs hat genau eine Trainerin oder einen Trainer. Eine Trainerin leitet viele Kurse. Ich brauche Name und Firma.“",
      "s": "**Frau Demir:** „Jeder Kurs wird von genau einer Trainerin oder einem Trainer geleitet; eine Person leitet aber viele Kurse. Speichern möchte ich Name und Firma, zum Beispiel ‚Schulung Weber GmbH‘.“",
      "f": "**Frau Demir:** „Jeder Kurs wird von genau einer Trainerin oder einem Trainer geleitet; eine Person leitet aber viele Kurse. Speichern möchte ich Name und Firma, zum Beispiel ‚Schulung Weber GmbH‘.“"
     }
    }
   ],
   "items": [
    {
     "id": "a",
     "type": "mc",
     "lbl": "a",
     "q": "Welche Kardinalität hat Trainer – leitet – Kurs?",
     "opts": [
      "1:n",
      "n:m",
      "1:1"
     ],
     "a": [
      0
     ]
    },
    {
     "id": "b",
     "type": "mc",
     "lbl": "b",
     "q": "Was ändert sich im Relationenmodell?",
     "opts": [
      "neue Tabelle trainer (trainernr, name, firma); kurs bekommt ↑trainernr",
      "neue Tabelle trainer mit ↑kursnr",
      "neue Tabelle leitet (↑trainernr, ↑kursnr)"
     ],
     "a": [
      0
     ]
    },
    {
     "id": "c",
     "type": "open",
     "lbl": "c",
     "q": "Begründen Sie Ihre Wahl in b) mit der passenden Regel."
    }
   ],
   "tips": [
    "Stellen Sie die zwei Fragen: Wie viele Trainer hat ein Kurs? Wie viele Kurse leitet ein Trainer?",
    "1:n mit dem n bei Kurs. Regel 2: Der Fremdschlüssel geht zu den ___.",
    "trainer bekommt eine eigene Tabelle (Regel 1). In kurs kommt ↑trainernr (Regel 2)."
   ],
   "solution": [
    {
     "t": "ul",
     "items": [
      "a) 1:n (n bei Kurs)",
      "b) trainer (trainernr, name, firma); kurs (kursnr, titel, beginn, tage, ↑raumnr, ↑trainernr)",
      "c) Regel 1: Trainer ist ein neuer Entitätstyp, also eine eigene Tabelle. Regel 2: Bei 1:n kommt der Primärschlüssel der 1-Seite als Fremdschlüssel zur n-Seite – also trainernr in kurs. Eine eigene Tabelle (leitet) wäre nur bei n:m nötig."
     ]
    }
   ]
  }
 ],
 "quiz": [
  {
   "type": "mc",
   "q": "Wie wird eine n:m-Beziehung umgesetzt?",
   "opts": [
    "mit einer eigenen Tabelle mit beiden Schlüsseln",
    "mit einem Fremdschlüssel auf der n-Seite",
    "gar nicht",
    "mit zwei Primärschlüsseln in einer der Tabellen"
   ],
   "a": [
    0
   ],
   "expl": "Regel 3."
  },
  {
   "type": "mc",
   "q": "Wohin kommt bei 1:n der Fremdschlüssel?",
   "opts": [
    "auf die n-Seite",
    "auf die 1-Seite",
    "in beide Tabellen",
    "in eine neue Tabelle"
   ],
   "a": [
    0
   ],
   "expl": "Regel 2."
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
   "expl": "Widerspruchsfrei."
  }
 ],
 "reflexion": {
  "q": "Welche Rückfrage des Auftraggebers konnten Sie sicher beantworten, bei welcher haben Sie gezögert? Was arbeiten Sie bis zur nächsten Stunde nach?",
  "a": "Individuell. Erwartet wird eine konkrete Rückfrage oder ein Fachbegriff und ein konkreter Schritt zum Nacharbeiten."
 },
 "eigen": true,
 "bild": {
  "id": "IMG-12.2-E06-01",
  "alt": "Ein Schulungsraum mit einer Pinnwand voller Terminzettel.",
  "prompt": "Flache Vektor-Illustration im freundlichen Lehrbuchstil, Pastellfarben (Gelb #FFF1A8, Hellblau #CFE3FF, Mintgrün #D3F2D9, Rosa #FFD6E2) mit Akzenten in Dunkelblau #2B3A8F, klare dunkle Konturen, leicht verspielt, heller Hintergrund (#FBFAF6). Ort: das helle Büro der wheresoft GmbH, eines kleinen Softwarehauses. Personen jugendlich bis jung erwachsen, divers, freundlich. Motiv: Ein Schulungsraum mit einer Pinnwand voller Terminzettel. Eine Person ordnet die Zettel zu einem Plan aus Formen und Tabellen. Kein Text, keine Buchstaben, keine Ziffern, keine Logos im Bild.",
  "format": "16:9, mindestens 1600 × 900 Pixel"
 }
};
