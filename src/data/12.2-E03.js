/* 12.2-E03 (erzeugt mit tools/reihen/r5.js) */
window.CONTENT = window.CONTENT || {};
window.CONTENT["12.2-E03"] = {
 "situation": "Wer darf eigentlich welches Fahrzeug fahren?",
 "ziel": {
  "e": "Am Ende der Lerneinheit können Sie die drei Kardinalitäten 1:1, 1:n und n:m unterscheiden. Sie zeichnen ein ER-Diagramm mit drei Entitätstypen.",
  "s": "Am Ende der Lerneinheit können Sie die Kardinalitäten 1:1, 1:n und n:m mit zwei Fragen bestimmen und ein ER-Diagramm mit mehreren Entitätstypen, Beziehungen und einem Beziehungsattribut erstellen.",
  "f": "Am Ende der Lerneinheit können Sie die Kardinalitäten 1:1, 1:n und n:m mit zwei Fragen bestimmen und ein ER-Diagramm mit mehreren Entitätstypen, Beziehungen und einem Beziehungsattribut erstellen."
 },
 "ichkann": [
  "Ich kann die [[Kardinalität|Kardinalitäten]] 1:1, 1:n und n:m an Beispielen unterscheiden.",
  "Ich kann zu einer Beziehung mit zwei Fragen die Kardinalität bestimmen.",
  "Ich kann erkennen, wann ein Attribut zur Beziehung gehört und nicht zu einem Entitätstyp."
 ],
 "begriffe": [
  "Kardinalität",
  "ER-Modell",
  "Entitätstyp"
 ],
 "einstieg": [
  {
   "id": "a",
   "type": "mc",
   "lbl": "a",
   "q": "Murat Aydın fährt den Transporter. Darf er auch den VW ID.3 fahren?",
   "opts": [
    "Das kann man im Fahrtenbuch nicht sicher sehen.",
    "Nein, jeder darf nur ein Fahrzeug fahren.",
    "Ja, alle dürfen alles fahren."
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
    "e": "Herr Schröder will festhalten, wer welches Fahrzeug fahren darf. Wie viele Fahrzeuge darf eine Person fahren – und wie viele Personen ein Fahrzeug?",
    "s": "Herr Schröder will festhalten, wer welches Fahrzeug fahren darf. Überlegen Sie: Wie viele Fahrzeuge darf eine Person fahren, wie viele Personen dürfen ein Fahrzeug fahren?",
    "f": "Herr Schröder will festhalten, wer welches Fahrzeug fahren darf. Überlegen Sie: Wie viele Fahrzeuge darf eine Person fahren, wie viele Personen dürfen ein Fahrzeug fahren?"
   }
  }
 ],
 "einstiegLsg": [
  {
   "t": "ul",
   "items": [
    "a) Das Fahrtenbuch zeigt nur, wer schon gefahren ist – nicht, wer fahren darf.",
    "b) In beide Richtungen „viele“: Sabine Krüger darf zwei Fahrzeuge fahren, und der Transporter darf von zwei Personen gefahren werden. Das ist eine neue Art von Beziehung."
   ]
  }
 ],
 "info": [
  {
   "title": "Drei Arten von Beziehungen",
   "blocks": [
    {
     "t": "p",
     "x": {
      "e": "Beziehungen unterscheiden sich darin, **wie viele** Dinge auf jeder Seite beteiligt sind. Es gibt drei Arten:",
      "s": "Beziehungen unterscheiden sich in ihrer **Kardinalität**: Sie gibt an, mit wie vielen Entitäten der anderen Seite eine Entität verbunden sein kann. Es gibt drei Grundformen.",
      "f": "Beziehungen unterscheiden sich in ihrer **Kardinalität**: Sie gibt an, mit wie vielen Entitäten der anderen Seite eine Entität verbunden sein kann. Es gibt drei Grundformen."
     }
    },
    {
     "t": "er",
     "h": 300,
     "ents": [
      {
       "id": "Z",
       "name": "Fahrzeug",
       "attrs": [
        "fahrzeugnr*",
        "kennzeichen",
        "modell"
       ],
       "x": 22,
       "y": 50
      },
      {
       "id": "K",
       "name": "Tankkarte",
       "attrs": [
        "kartennr*",
        "anbieter"
       ],
       "x": 78,
       "y": 50
      }
     ],
     "rels": [
      {
       "a": "Z",
       "b": "K",
       "verb": "hat",
       "ca": "1",
       "cb": "1"
      }
     ],
     "cap": "1:1 – Jedes Fahrzeug hat genau eine Tankkarte. Jede Tankkarte gehört zu genau einem Fahrzeug."
    },
    {
     "t": "er",
     "h": 300,
     "ents": [
      {
       "id": "F",
       "name": "Fahrt",
       "attrs": [
        "fahrtnr*",
        "datum",
        "km",
        "zweck"
       ],
       "x": 22,
       "y": 50
      },
      {
       "id": "Z",
       "name": "Fahrzeug",
       "attrs": [
        "fahrzeugnr*",
        "kennzeichen",
        "modell"
       ],
       "x": 78,
       "y": 50
      }
     ],
     "rels": [
      {
       "a": "F",
       "b": "Z",
       "verb": "nutzt",
       "ca": "n",
       "cb": "1"
      }
     ],
     "cap": "1:n – Jede Fahrt nutzt genau ein Fahrzeug. Mit einem Fahrzeug finden viele Fahrten statt."
    },
    {
     "t": "er",
     "h": 330,
     "ents": [
      {
       "id": "M",
       "name": "Mitarbeiter",
       "attrs": [
        "persnr*",
        "name",
        "abteilung"
       ],
       "x": 20,
       "y": 42,
       "unten": true
      },
      {
       "id": "Z",
       "name": "Fahrzeug",
       "attrs": [
        "fahrzeugnr*",
        "kennzeichen",
        "modell"
       ],
       "x": 80,
       "y": 42,
       "unten": true
      }
     ],
     "rels": [
      {
       "a": "M",
       "b": "Z",
       "verb": "darf fahren",
       "ca": "n",
       "cb": "m",
       "attrs": [
        "seit"
       ]
      }
     ],
     "cap": "n:m – Ein Mitarbeiter darf mehrere Fahrzeuge fahren. Ein Fahrzeug dürfen mehrere Mitarbeiter fahren. Das Attribut seit gehört zur Beziehung."
    },
    {
     "t": "table",
     "head": [
      "**Kardinalität**",
      "**gelesen**",
      "**Beispiel im Fuhrpark**"
     ],
     "rows": [
      [
       "1:1",
       "eins zu eins",
       "Fahrzeug – Tankkarte"
      ],
      [
       "1:n",
       "eins zu viele",
       "Fahrzeug – Fahrt, Mitarbeiter – Fahrt"
      ],
      [
       "n:m",
       "viele zu viele",
       "Mitarbeiter – Fahrzeug (darf fahren)"
      ]
     ]
    },
    {
     "t": "anim",
     "kind": "bild",
     "title": "Viele zu viele",
     "szene": "<div class=\"ba-2 ba-netz\"><div><p class=\"ba-t p\">Mitarbeiter</p><div class=\"ba-dinge\"><div class=\"ba-ding k\" data-k=\"m201\">Sabine Krüger<small>201</small></div><div class=\"ba-ding k\" data-k=\"m202\">Murat Aydın<small>202</small></div><div class=\"ba-ding k\" data-k=\"m204\">Paul Richter<small>204</small></div></div></div>\n<div><p class=\"ba-t w\">Fahrzeug</p><div class=\"ba-dinge\"><div class=\"ba-ding k\" data-k=\"z1\">VW ID.3<small>Nr. 1</small></div><div class=\"ba-ding k\" data-k=\"z2\">Škoda Octavia<small>Nr. 2</small></div><div class=\"ba-ding k\" data-k=\"z3\">Ford Transit<small>Nr. 3</small></div></div></div></div>\n<div class=\"ba-er\"><span class=\"k\" data-k=\"ea\">Mitarbeiter</span><i></i><span class=\"k\" data-k=\"ca\">?</span><i></i><span class=\"rt\">darf fahren</span><i></i><span class=\"k\" data-k=\"cb\">?</span><i></i><span class=\"k\" data-k=\"eb\">Fahrzeug</span></div>",
     "steps": [
      {
       "x": "Wer darf welches Fahrzeug fahren? Auch hier helfen zwei Fragen, eine in jede Richtung."
      },
      {
       "x": "**Frage 1:** Wie viele Fahrzeuge darf **ein** Mitarbeiter fahren? Sabine Krüger darf zwei fahren, also **viele**.",
       "f": {
        "m201": "w",
        "z1": "w",
        "z2": "w"
       },
       "pf": [
        "a1",
        "a2"
       ]
      },
      {
       "x": "Gefragt war nach Fahrzeugen. Bei Fahrzeug steht deshalb ein Buchstabe für „viele“: **m**.",
       "f": {
        "cb": "w",
        "m201": "w",
        "z1": "w",
        "z2": "w",
        "eb": "w"
       },
       "pf": [
        "a1",
        "a2"
       ],
       "t": {
        "cb": "m"
       }
      },
      {
       "x": "**Frage 2:** Wie viele Mitarbeiter dürfen **ein** Fahrzeug fahren? Wir nehmen den Ford Transit.",
       "f": {
        "cb": "w",
        "z3": "p"
       },
       "t": {
        "cb": "m"
       }
      },
      {
       "x": "Auch hier sind es zwei, Murat Aydın und Paul Richter. Die Antwort heißt wieder **viele**.",
       "f": {
        "cb": "w",
        "z3": "p",
        "m202": "p",
        "m204": "p"
       },
       "pf": [
        "b2",
        "b4"
       ],
       "t": {
        "cb": "m"
       }
      },
      {
       "x": "Bei Mitarbeiter steht deshalb **n**. „Viele“ in beide Richtungen ergibt **n:m**.",
       "f": {
        "cb": "w",
        "ca": "p",
        "z3": "p",
        "m202": "p",
        "m204": "p",
        "ea": "p"
       },
       "pf": [
        "b2",
        "b4"
       ],
       "t": {
        "cb": "m",
        "ca": "n"
       }
      },
      {
       "x": "Zum Vergleich: Bei 1:n hat eine Seite immer nur eine Linie. Bei n:m können von **beiden** Seiten mehrere Linien ausgehen.",
       "f": {
        "cb": "w",
        "ca": "p",
        "ea": "p",
        "eb": "w"
       },
       "pf": [
        "a1",
        "a2",
        "a3",
        "a4"
       ],
       "t": {
        "cb": "m",
        "ca": "n"
       }
      }
     ],
     "pfeile": {
      "a1": [
       "m201",
       "z1",
       "w"
      ],
      "a2": [
       "m201",
       "z2",
       "w"
      ],
      "a3": [
       "m202",
       "z3",
       "w"
      ],
      "a4": [
       "m204",
       "z3",
       "w"
      ],
      "b2": [
       "z3",
       "m202",
       "p"
      ],
      "b4": [
       "z3",
       "m204",
       "p"
      ]
     },
     "quiz": {
      "5": {
       "q": "Beide Antworten heißen „viele“. Welche Kardinalität ist das?",
       "opts": [
        "1:1",
        "1:n",
        "n:m"
       ],
       "ok": 2,
       "why": "Bei 1:n hieße eine der beiden Antworten „genau eins“."
      }
     }
    }
   ]
  },
  {
   "title": "Zwei Fragen, drei Ergebnisse",
   "blocks": [
    {
     "t": "p",
     "x": {
      "e": "Sie stellen wie in E02 zwei Fragen. Die Antworten zeigen die Kardinalität:",
      "s": "Die Kardinalität bestimmen Sie wie in E02 mit zwei Fragen. Die Kombination der Antworten ergibt die Kardinalität:",
      "f": "Die Kardinalität bestimmen Sie wie in E02 mit zwei Fragen. Die Kombination der Antworten ergibt die Kardinalität:"
     }
    },
    {
     "t": "table",
     "head": [
      "**Frage 1 (A → B)**",
      "**Frage 2 (B → A)**",
      "**Kardinalität**"
     ],
     "rows": [
      [
       "genau eins",
       "genau eins",
       "**1:1**"
      ],
      [
       "viele",
       "genau eins",
       "**1:n** (n bei B)"
      ],
      [
       "viele",
       "viele",
       "**n:m**"
      ]
     ]
    },
    {
     "t": "box",
     "kind": "merke",
     "x": {
      "e": "Bei n:m steht auf beiden Seiten „viele“. Man schreibt n und m, weil die beiden Zahlen verschieden sein dürfen.",
      "s": "Bei **n:m** lautet die Antwort in beide Richtungen „viele“. Man schreibt n und m statt n und n, weil die beiden Anzahlen unabhängig voneinander sind.",
      "f": "Bei **n:m** lautet die Antwort in beide Richtungen „viele“. Man schreibt n und m statt n und n, weil die beiden Anzahlen unabhängig voneinander sind."
     }
    },
    {
     "t": "box",
     "kind": "tipp",
     "x": {
      "e": "Denken Sie an echte Beispiele aus den Daten: Darf Sabine Krüger zwei Fahrzeuge fahren? Darf der Transporter von zwei Personen gefahren werden? Ein einziges Gegenbeispiel reicht für „viele“.",
      "s": "Prüfen Sie mit konkreten Daten: Ein einziges Beispiel, in dem eine Entität mit zwei anderen verbunden ist, genügt für „viele“.",
      "f": "Prüfen Sie mit konkreten Daten: Ein einziges Beispiel, in dem eine Entität mit zwei anderen verbunden ist, genügt für „viele“."
     }
    }
   ]
  },
  {
   "title": "Wenn ein Attribut zur Beziehung gehört",
   "blocks": [
    {
     "t": "p",
     "x": {
      "e": "Herr Schröder will wissen, **seit wann** jemand ein Fahrzeug fahren darf. Wo gehört das Datum hin?",
      "s": "Herr Schröder möchte speichern, **seit wann** eine Person ein Fahrzeug fahren darf. Wohin gehört dieses Datum?",
      "f": "Herr Schröder möchte speichern, **seit wann** eine Person ein Fahrzeug fahren darf. Wohin gehört dieses Datum?"
     }
    },
    {
     "t": "ul",
     "items": [
      {
       "e": "Zum Mitarbeiter? Nein – Sabine Krüger darf den ID.3 und den Octavia seit verschiedenen Tagen fahren.",
       "s": "Zum Mitarbeiter? Nein – Sabine Krüger kann für zwei Fahrzeuge verschiedene Daten haben.",
       "f": "Zum Mitarbeiter? Nein – Sabine Krüger kann für zwei Fahrzeuge verschiedene Daten haben."
      },
      {
       "e": "Zum Fahrzeug? Nein – der Transporter hat für Murat Aydın und Paul Richter verschiedene Daten.",
       "s": "Zum Fahrzeug? Nein – für den Transporter gelten bei Murat Aydın und Paul Richter verschiedene Daten.",
       "f": "Zum Fahrzeug? Nein – für den Transporter gelten bei Murat Aydın und Paul Richter verschiedene Daten."
      },
      {
       "e": "Das Datum gehört zur **Kombination** aus Mitarbeiter und Fahrzeug, also zur Beziehung.",
       "s": "Das Datum beschreibt die **Kombination** aus beiden – es ist ein **Beziehungsattribut**.",
       "f": "Das Datum beschreibt die **Kombination** aus beiden – es ist ein **Beziehungsattribut**."
      }
     ]
    },
    {
     "t": "box",
     "kind": "merke",
     "x": {
      "e": "Ein Beziehungsattribut zeichnet man als Ellipse an der Raute. Es kommt fast immer bei n:m vor.",
      "s": "Ein **Beziehungsattribut** wird als Ellipse an die Raute gezeichnet. Typisch ist es bei n:m-Beziehungen.",
      "f": "Ein **Beziehungsattribut** wird als Ellipse an die Raute gezeichnet. Typisch ist es bei n:m-Beziehungen."
     }
    }
   ]
  },
  {
   "title": "Das ganze Modell der Fuhrpark-Datenbank",
   "blocks": [
    {
     "t": "er",
     "h": 430,
     "ents": [
      {
       "id": "M",
       "name": "Mitarbeiter",
       "attrs": [
        "persnr*",
        "name",
        "abteilung"
       ],
       "x": 17,
       "y": 66,
       "unten": true
      },
      {
       "id": "F",
       "name": "Fahrt",
       "attrs": [
        "fahrtnr*",
        "datum",
        "km",
        "zweck"
       ],
       "x": 50,
       "y": 66
      },
      {
       "id": "Z",
       "name": "Fahrzeug",
       "attrs": [
        "fahrzeugnr*",
        "kennzeichen",
        "modell"
       ],
       "x": 83,
       "y": 66,
       "unten": true
      }
     ],
     "rels": [
      {
       "a": "M",
       "b": "F",
       "verb": "unternimmt",
       "ca": "1",
       "cb": "n"
      },
      {
       "a": "F",
       "b": "Z",
       "verb": "nutzt",
       "ca": "n",
       "cb": "1"
      },
      {
       "a": "M",
       "b": "Z",
       "verb": "darf fahren",
       "ca": "n",
       "cb": "m",
       "mx": 50,
       "my": 16,
       "attrs": [
        "seit"
       ]
      }
     ],
     "cap": "Das ER-Modell der Fuhrpark-Datenbank"
    },
    {
     "t": "p",
     "x": {
      "e": "Das ist der Plan, aus dem in E04 die Tabellen werden.",
      "s": "Aus diesem ER-Modell entstehen in E04 die Tabellen der Datenbank.",
      "f": "Aus diesem ER-Modell entstehen in E04 die Tabellen der Datenbank."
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
   "title": "Welche Kardinalität?",
   "min": 4,
   "afb": "I",
   "vh": [
    1
   ],
   "x": {
    "e": "Lesen Sie jeden Satz. Ziehen Sie ihn zur passenden Kardinalität.",
    "s": "Ordnen Sie jede Beschreibung der passenden Kardinalität zu.",
    "f": "Ordnen Sie jede Beschreibung der passenden Kardinalität zu."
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
       "label": "1:1",
       "want": [
        "Jedes Fahrzeug hat genau eine Tankkarte. Jede Tankkarte gehört zu genau einem Fahrzeug.",
        "Jeder Mitarbeiter hat genau einen Firmenausweis. Jeder Ausweis gehört genau einem Mitarbeiter."
       ]
      },
      {
       "id": "g1",
       "label": "1:n",
       "want": [
        "Ein Mitarbeiter unternimmt viele Fahrten. Jede Fahrt unternimmt genau ein Mitarbeiter.",
        "Mit einem Fahrzeug finden viele Fahrten statt. Jede Fahrt nutzt genau ein Fahrzeug."
       ]
      },
      {
       "id": "g2",
       "label": "n:m",
       "want": [
        "Ein Mitarbeiter darf mehrere Fahrzeuge fahren. Ein Fahrzeug darf von mehreren Mitarbeitern gefahren werden.",
        "Ein Mitarbeiter besucht mehrere Schulungen. In einer Schulung sitzen mehrere Mitarbeiter."
       ]
      }
     ],
     "cards": [
      {
       "id": "c0_0",
       "x": "Jedes Fahrzeug hat genau eine Tankkarte. Jede Tankkarte gehört zu genau einem Fahrzeug.",
       "why": "In beide Richtungen „genau eins“ – das ist 1:1."
      },
      {
       "id": "c0_1",
       "x": "Jeder Mitarbeiter hat genau einen Firmenausweis. Jeder Ausweis gehört genau einem Mitarbeiter.",
       "why": "In beide Richtungen „genau eins“ – das ist 1:1."
      },
      {
       "id": "c1_0",
       "x": "Ein Mitarbeiter unternimmt viele Fahrten. Jede Fahrt unternimmt genau ein Mitarbeiter.",
       "why": "Einmal „viele“, einmal „genau eins“ – das ist 1:n."
      },
      {
       "id": "c1_1",
       "x": "Mit einem Fahrzeug finden viele Fahrten statt. Jede Fahrt nutzt genau ein Fahrzeug.",
       "why": "Einmal „viele“, einmal „genau eins“ – das ist 1:n."
      },
      {
       "id": "c2_0",
       "x": "Ein Mitarbeiter darf mehrere Fahrzeuge fahren. Ein Fahrzeug darf von mehreren Mitarbeitern gefahren werden.",
       "why": "In beide Richtungen „mehrere“ – das ist n:m."
      },
      {
       "id": "c2_1",
       "x": "Ein Mitarbeiter besucht mehrere Schulungen. In einer Schulung sitzen mehrere Mitarbeiter.",
       "why": "In beide Richtungen „mehrere“ – das ist n:m."
      }
     ],
     "code": false
    }
   ],
   "tips": [
    "Achten Sie in jedem Satz auf die Wörter „genau ein“ und „viele“ oder „mehrere“.",
    "Zweimal „genau ein“ → 1:1. Einmal „viele“, einmal „genau ein“ → 1:n. Zweimal „viele“ → ___.",
    "Zweimal „viele“ oder „mehrere“ → n:m. Es gibt je zwei Karten pro Gruppe."
   ],
   "solution": [
    {
     "t": "table",
     "head": [
      "**1:1**",
      "**1:n**",
      "**n:m**"
     ],
     "rows": [
      [
       "Fahrzeug – Tankkarte",
       "Mitarbeiter – Fahrt",
       "Mitarbeiter – Fahrzeug (darf fahren)"
      ],
      [
       "Mitarbeiter – Ausweis",
       "Fahrzeug – Fahrt",
       "Mitarbeiter – Schulung"
      ]
     ]
    }
   ]
  },
  {
   "id": "A2",
   "nr": "2",
   "tier": "basis",
   "title": "Die zwei Fragen bei „darf fahren“",
   "min": 4,
   "afb": "I",
   "vh": [
    2
   ],
   "x": {
    "e": "Schauen Sie in die Liste der Fahrberechtigungen. Beantworten Sie die zwei Fragen.",
    "s": "Bestimmen Sie mithilfe der Berechtigungsliste die Kardinalität von Mitarbeiter – darf fahren – Fahrzeug.",
    "f": "Bestimmen Sie mithilfe der Berechtigungsliste die Kardinalität von Mitarbeiter – darf fahren – Fahrzeug."
   },
   "blocks": [
    {
     "t": "p",
     "x": "**Fahrberechtigungen** (Tabelle berechtigung)"
    },
    {
     "t": "table",
     "head": [
      "**persnr**",
      "**fahrzeugnr**",
      "**seit**"
     ],
     "rows": [
      [
       "201",
       "1",
       "01.03.2025"
      ],
      [
       "201",
       "2",
       "01.03.2025"
      ],
      [
       "202",
       "3",
       "15.06.2024"
      ],
      [
       "203",
       "1",
       "01.09.2026"
      ],
      [
       "204",
       "3",
       "10.10.2026"
      ]
     ]
    }
   ],
   "items": [
    {
     "id": "a",
     "type": "field",
     "lbl": "a",
     "q": "Wie viele Fahrzeuge darf Sabine Krüger (201) fahren?",
     "num": 2,
     "ph": "Anzahl",
     "fb": [
      [
       "^1$",
       "Zählen Sie alle Zeilen mit persnr 201."
      ]
     ]
    },
    {
     "id": "b",
     "type": "field",
     "lbl": "b",
     "q": "Wie viele Mitarbeiter dürfen das Fahrzeug 3 fahren?",
     "num": 2,
     "ph": "Anzahl",
     "fb": [
      [
       "^1$",
       "Zählen Sie alle Zeilen mit fahrzeugnr 3."
      ]
     ]
    },
    {
     "id": "c",
     "type": "field",
     "lbl": "c",
     "q": "Die Kardinalität von Mitarbeiter – darf fahren – Fahrzeug ist also …",
     "accept": [
      "n:m",
      "n : m",
      "m:n",
      "m : n",
      "n zu m"
     ],
     "ph": "z. B. 1:1",
     "fb": [
      [
       "1\\s*:\\s*n|n\\s*:\\s*1",
       "In beide Richtungen gibt es mehr als eins. Das ist keine 1:n-Beziehung."
      ]
     ]
    }
   ],
   "tips": [
    "Zählen Sie in der Tabelle die Zeilen mit der gesuchten Nummer.",
    "Sabine Krüger steht in ___ Zeilen. Fahrzeug 3 steht in ___ Zeilen. Sind beide Antworten „viele“?",
    "Beide Antworten sind 2, also „viele“. In beide Richtungen „viele“ heißt …"
   ],
   "solution": [
    {
     "t": "ul",
     "items": [
      "a) 2 (Fahrzeug 1 und 2)",
      "b) 2 (Murat Aydın und Paul Richter)",
      "c) n:m – in beide Richtungen sind mehrere möglich."
     ]
    }
   ]
  },
  {
   "id": "A3",
   "nr": "3",
   "tier": "standard",
   "title": "Die Kardinalitäten eintragen",
   "min": 6,
   "afb": "II",
   "vh": [
    3
   ],
   "x": {
    "e": "Die Beziehungen sind schon gezeichnet. Wählen Sie an jedem Ende die Kardinalität.",
    "s": "Die Beziehungen der Fuhrpark-Datenbank sind vorgegeben. Ergänzen Sie an jeder Linie die Kardinalitäten.",
    "f": "Die Beziehungen der Fuhrpark-Datenbank sind vorgegeben. Ergänzen Sie an jeder Linie die Kardinalitäten."
   },
   "items": [
    {
     "id": "a",
     "type": "er",
     "h": 400,
     "fest": true,
     "ents": [
      {
       "id": "M",
       "name": "Mitarbeiter",
       "attrs": [
        "persnr*",
        "name",
        "abteilung"
       ],
       "x": 16,
       "y": 22
      },
      {
       "id": "Z",
       "name": "Fahrzeug",
       "attrs": [
        "fahrzeugnr*",
        "kennzeichen",
        "modell"
       ],
       "x": 84,
       "y": 22
      },
      {
       "id": "F",
       "name": "Fahrt",
       "attrs": [
        "fahrtnr*",
        "datum",
        "km",
        "zweck"
       ],
       "x": 50,
       "y": 80
      }
     ],
     "want": [
      {
       "a": "M",
       "b": "F",
       "verb": "unternimmt",
       "ca": "1",
       "cb": "n",
       "why": "Mitarbeiter – Fahrt: Ein Mitarbeiter unternimmt viele Fahrten (n bei Fahrt), jede Fahrt hat genau einen Mitarbeiter (1 bei Mitarbeiter)."
      },
      {
       "a": "F",
       "b": "Z",
       "verb": "nutzt",
       "ca": "n",
       "cb": "1",
       "why": "Fahrt – Fahrzeug: Jede Fahrt nutzt genau ein Fahrzeug (1 bei Fahrzeug), mit einem Fahrzeug gibt es viele Fahrten (n bei Fahrt)."
      },
      {
       "a": "M",
       "b": "Z",
       "verb": "darf fahren",
       "ca": "n",
       "cb": "m",
       "why": "Mitarbeiter – Fahrzeug: In beide Richtungen sind mehrere möglich. Das ist n:m."
      }
     ]
    }
   ],
   "tips": [
    "Stellen Sie für jede Linie die zwei Fragen: „Wie viele … hat ein …?“",
    "Zwei Beziehungen sind 1:n, eine ist ___:___. Bei 1:n steht das n bei Fahrt.",
    "Mitarbeiter–Fahrt: 1 bei Mitarbeiter, n bei Fahrt. Fahrt–Fahrzeug: n bei Fahrt, 1 bei Fahrzeug. Bleibt „darf fahren“."
   ],
   "solution": [
    {
     "t": "er",
     "h": 430,
     "ents": [
      {
       "id": "M",
       "name": "Mitarbeiter",
       "attrs": [
        "persnr*",
        "name",
        "abteilung"
       ],
       "x": 17,
       "y": 66,
       "unten": true
      },
      {
       "id": "F",
       "name": "Fahrt",
       "attrs": [
        "fahrtnr*",
        "datum",
        "km",
        "zweck"
       ],
       "x": 50,
       "y": 66
      },
      {
       "id": "Z",
       "name": "Fahrzeug",
       "attrs": [
        "fahrzeugnr*",
        "kennzeichen",
        "modell"
       ],
       "x": 83,
       "y": 66,
       "unten": true
      }
     ],
     "rels": [
      {
       "a": "M",
       "b": "F",
       "verb": "unternimmt",
       "ca": "1",
       "cb": "n"
      },
      {
       "a": "F",
       "b": "Z",
       "verb": "nutzt",
       "ca": "n",
       "cb": "1"
      },
      {
       "a": "M",
       "b": "Z",
       "verb": "darf fahren",
       "ca": "n",
       "cb": "m",
       "mx": 50,
       "my": 16,
       "attrs": [
        "seit"
       ]
      }
     ],
     "cap": "Lösung: Mitarbeiter 1:n Fahrt, Fahrt n:1 Fahrzeug, Mitarbeiter n:m Fahrzeug"
    }
   ]
  },
  {
   "id": "A4",
   "nr": "4",
   "tier": "standard",
   "title": "Wohin gehört das Attribut?",
   "min": 5,
   "afb": "II",
   "vh": [
    2,
    3
   ],
   "x": {
    "e": "Zu welchem Teil des Modells gehört jedes Attribut?",
    "s": "Ordnen Sie jedes Attribut dem Entitätstyp oder der Beziehung zu, die es beschreibt.",
    "f": "Ordnen Sie jedes Attribut dem Entitätstyp oder der Beziehung zu, die es beschreibt."
   },
   "items": [
    {
     "id": "a",
     "type": "dd",
     "lbl": "a",
     "q": "Ziehen Sie jedes Attribut in die passende Gruppe.",
     "lay": "groups",
     "zones": [
      {
       "id": "g0",
       "label": "Mitarbeiter",
       "want": [
        "abteilung",
        "telefon"
       ]
      },
      {
       "id": "g1",
       "label": "Fahrzeug",
       "want": [
        "kennzeichen",
        "erstzulassung"
       ]
      },
      {
       "id": "g2",
       "label": "Beziehung „darf fahren“",
       "want": [
        "seit",
        "eingewiesen_von"
       ]
      }
     ],
     "cards": [
      {
       "id": "c0_0",
       "x": "abteilung",
       "why": "Die Abteilung hängt nur vom Mitarbeiter ab."
      },
      {
       "id": "c0_1",
       "x": "telefon",
       "why": "Die Telefonnummer gehört zur Person."
      },
      {
       "id": "c1_0",
       "x": "kennzeichen",
       "why": "Das Kennzeichen gehört zum Fahrzeug."
      },
      {
       "id": "c1_1",
       "x": "erstzulassung",
       "why": "Die Erstzulassung gehört zum Fahrzeug."
      },
      {
       "id": "c2_0",
       "x": "seit",
       "why": "„seit“ hängt von beiden ab: Für jede Kombination aus Mitarbeiter und Fahrzeug gilt ein eigenes Datum."
      },
      {
       "id": "c2_1",
       "x": "eingewiesen_von",
       "why": "Die Einweisung gilt für eine Person an einem bestimmten Fahrzeug – also für die Kombination."
      }
     ],
     "code": false
    }
   ],
   "tips": [
    "Fragen Sie bei jedem Attribut: Hängt der Wert nur von der Person ab, nur vom Fahrzeug oder von beiden zusammen?",
    "Zwei Attribute hängen von beiden zusammen ab – zum Beispiel „seit“. Sie gehören an die ___.",
    "„seit“ und „eingewiesen_von“ gehören zur Beziehung. Die anderen verteilen Sie auf Mitarbeiter und Fahrzeug."
   ],
   "solution": [
    {
     "t": "ul",
     "items": [
      "Mitarbeiter: abteilung, telefon",
      "Fahrzeug: kennzeichen, erstzulassung",
      "Beziehung „darf fahren“: seit, eingewiesen_von – sie gelten für die Kombination aus Mitarbeiter und Fahrzeug."
     ]
    }
   ]
  },
  {
   "id": "A5",
   "nr": "5",
   "tier": "standard",
   "title": "Das Modell um die Tankkarte erweitern",
   "min": 7,
   "afb": "II",
   "vh": [
    3
   ],
   "x": {
    "e": "Lesen Sie Herrn Schröders Wunsch. Legen Sie alle Beziehungen an.",
    "s": "Erweitern Sie das Modell: Legen Sie alle Beziehungen mit Verb und Kardinalitäten an.",
    "f": "Erweitern Sie das Modell: Legen Sie alle Beziehungen mit Verb und Kardinalitäten an."
   },
   "blocks": [
    {
     "t": "p",
     "x": {
      "e": "**Herr Schröder:** Jedes Fahrzeug bekommt genau eine Tankkarte. Eine Karte gehört zu genau einem Fahrzeug. Mit einem Fahrzeug gibt es viele Fahrten. Jede Fahrt nutzt genau ein Fahrzeug.",
      "s": "**Herr Schröder:** Jedes Fahrzeug bekommt genau eine Tankkarte, und jede Karte gehört zu genau einem Fahrzeug. Wie bisher nutzt jede Fahrt genau ein Fahrzeug, mit einem Fahrzeug finden viele Fahrten statt. Die Tankkarte wird nicht einer Fahrt zugeordnet.",
      "f": "**Herr Schröder:** Jedes Fahrzeug bekommt genau eine Tankkarte, und jede Karte gehört zu genau einem Fahrzeug. Wie bisher nutzt jede Fahrt genau ein Fahrzeug, mit einem Fahrzeug finden viele Fahrten statt. Die Tankkarte wird nicht einer Fahrt zugeordnet."
     }
    }
   ],
   "items": [
    {
     "id": "a",
     "type": "er",
     "h": 230,
     "ents": [
      {
       "id": "F",
       "name": "Fahrt",
       "attrs": [
        "fahrtnr*",
        "datum",
        "km",
        "zweck"
       ],
       "x": 15,
       "y": 50
      },
      {
       "id": "Z",
       "name": "Fahrzeug",
       "attrs": [
        "fahrzeugnr*",
        "kennzeichen",
        "modell"
       ],
       "x": 50,
       "y": 50
      },
      {
       "id": "K",
       "name": "Tankkarte",
       "attrs": [
        "kartennr*",
        "anbieter"
       ],
       "x": 85,
       "y": 50
      }
     ],
     "verbs": [
      "nutzt",
      "hat",
      "darf fahren",
      "bezahlt"
     ],
     "want": [
      {
       "a": "F",
       "b": "Z",
       "verb": "nutzt",
       "ca": "n",
       "cb": "1",
       "why": "Fahrt – Fahrzeug: Jede Fahrt nutzt genau ein Fahrzeug, ein Fahrzeug hat viele Fahrten. Das n steht bei Fahrt."
      },
      {
       "a": "Z",
       "b": "K",
       "verb": "hat",
       "ca": "1",
       "cb": "1",
       "auch": [
        "bezahlt"
       ],
       "why": "Fahrzeug – Tankkarte: In beide Richtungen „genau eins“. Das ist 1:1."
      }
     ],
     "nein": {
      "F|K": "Die Tankkarte gehört zum Fahrzeug, nicht zur einzelnen Fahrt. Über das Fahrzeug weiß man trotzdem, welche Karte bei einer Fahrt dabei war."
     }
    },
    {
     "id": "b",
     "type": "mc",
     "lbl": "b",
     "q": "Welche Kardinalität hat Fahrzeug – Tankkarte?",
     "opts": [
      "1:1",
      "1:n",
      "n:m"
     ],
     "a": [
      0
     ]
    }
   ],
   "tips": [
    "Es gibt zwei Beziehungen. Beide gehen vom Fahrzeug aus.",
    "Fahrt – Fahrzeug kennen Sie schon (1:n). Fahrzeug – Tankkarte: In beide Richtungen „genau ___“.",
    "Fahrt n – nutzt – 1 Fahrzeug. Fahrzeug 1 – hat – ? Tankkarte."
   ],
   "solution": [
    {
     "t": "er",
     "h": 300,
     "ents": [
      {
       "id": "F",
       "name": "Fahrt",
       "attrs": [
        "fahrtnr*",
        "datum",
        "km",
        "zweck"
       ],
       "x": 15,
       "y": 50
      },
      {
       "id": "Z",
       "name": "Fahrzeug",
       "attrs": [
        "fahrzeugnr*",
        "kennzeichen",
        "modell"
       ],
       "x": 50,
       "y": 50
      },
      {
       "id": "K",
       "name": "Tankkarte",
       "attrs": [
        "kartennr*",
        "anbieter"
       ],
       "x": 85,
       "y": 50
      }
     ],
     "rels": [
      {
       "a": "F",
       "b": "Z",
       "verb": "nutzt",
       "ca": "n",
       "cb": "1"
      },
      {
       "a": "Z",
       "b": "K",
       "verb": "hat",
       "ca": "1",
       "cb": "1"
      }
     ]
    },
    {
     "t": "p",
     "x": "b) 1:1"
    }
   ]
  },
  {
   "id": "A6",
   "nr": "6",
   "tier": "experte",
   "title": "Eine Regel ändert alles",
   "min": 7,
   "afb": "III",
   "vh": [
    4
   ],
   "x": {
    "e": "Die Firma ändert eine Regel. Was ändert sich im Modell?",
    "s": "Untersuchen Sie, wie sich eine geänderte Geschäftsregel auf die Kardinalität auswirkt.",
    "f": "Untersuchen Sie, wie sich eine geänderte Geschäftsregel auf die Kardinalität auswirkt."
   },
   "items": [
    {
     "id": "a",
     "type": "open",
     "lbl": "a",
     "q": {
      "e": "Neue Regel: Jede Fahrt darf künftig von **zwei** Personen gemacht werden (Fahrer und Beifahrer, beide werden gespeichert). Welche Kardinalität hat Mitarbeiter – Fahrt jetzt? Begründen Sie mit den zwei Fragen.",
      "s": "Neue Regel: Bei langen Fahrten werden Fahrer **und** Beifahrer gespeichert. Bestimmen Sie die neue Kardinalität von Mitarbeiter – Fahrt und begründen Sie mit den zwei Fragen.",
      "f": "Neue Regel: Bei langen Fahrten werden Fahrer **und** Beifahrer gespeichert. Bestimmen Sie die neue Kardinalität von Mitarbeiter – Fahrt und begründen Sie mit den zwei Fragen."
     }
    },
    {
     "id": "b",
     "type": "mc",
     "lbl": "b",
     "q": "Die Firma schafft die Tankkarten pro Fahrzeug ab. Es gibt nur noch eine Karte für den ganzen Fuhrpark. Was passiert mit der Beziehung Fahrzeug – Tankkarte?",
     "opts": [
      "Sie wird zu n:1: viele Fahrzeuge, eine Karte.",
      "Sie bleibt 1:1.",
      "Sie wird zu n:m."
     ],
     "a": [
      0
     ]
    }
   ],
   "tips": [
    "Stellen Sie die zwei Fragen neu: Wie viele Mitarbeiter hat eine Fahrt jetzt?",
    "Ein Mitarbeiter: viele Fahrten. Eine Fahrt: jetzt bis zu ___ Mitarbeiter – also mehr als einer.",
    "Beide Antworten sind „mehr als einer“. Die Beziehung wird damit zu …"
   ],
   "solution": [
    {
     "t": "ul",
     "items": [
      "a) n:m. Ein Mitarbeiter unternimmt viele Fahrten, und eine Fahrt hat jetzt mehrere (bis zu zwei) Mitarbeiter. In beide Richtungen „viele“. Man könnte die Rolle (Fahrer/Beifahrer) als Beziehungsattribut speichern.",
      "b) n:1 – alle Fahrzeuge teilen sich eine Karte."
     ]
    }
   ]
  }
 ],
 "quiz": [
  {
   "type": "mc",
   "q": "Jedes Fahrzeug hat genau eine Tankkarte, jede Karte gehört zu genau einem Fahrzeug. Kardinalität?",
   "opts": [
    "1:1",
    "1:n",
    "n:m",
    "n:1"
   ],
   "a": [
    0
   ],
   "expl": "Zweimal genau eins."
  },
  {
   "type": "mc",
   "q": "Ein Mitarbeiter darf mehrere Fahrzeuge fahren, ein Fahrzeug mehrere Mitarbeiter. Kardinalität?",
   "opts": [
    "n:m",
    "1:n",
    "1:1",
    "0:1"
   ],
   "a": [
    0
   ],
   "expl": "Zweimal viele."
  },
  {
   "type": "mc",
   "q": "Wo zeichnet man ein Beziehungsattribut?",
   "opts": [
    "an der Raute",
    "am ersten Rechteck",
    "an der Linie",
    "gar nicht"
   ],
   "a": [
    0
   ],
   "expl": "Es gehört zur Beziehung."
  },
  {
   "type": "mc",
   "q": "„seit“ (Fahrberechtigung seit) gehört zu …",
   "opts": [
    "der Beziehung „darf fahren“",
    "Mitarbeiter",
    "Fahrzeug",
    "Fahrt"
   ],
   "a": [
    0
   ],
   "expl": "Es hängt von beiden ab."
  },
  {
   "type": "mc",
   "q": "Was reicht, um „viele“ zu zeigen?",
   "opts": [
    "ein Beispiel mit zwei verbundenen Entitäten",
    "dass es meistens so ist",
    "eine lange Liste",
    "ein Primärschlüssel"
   ],
   "a": [
    0
   ],
   "expl": "Ein Gegenbeispiel genügt."
  }
 ],
 "reflexion": {
  "q": "Wie erkennen Sie eine n:m-Beziehung, und warum braucht sie oft ein eigenes Attribut?",
  "a": "Bei n:m ist die Antwort in beide Richtungen „viele“. Angaben, die von beiden Seiten zusammen abhängen (z. B. „seit“), gehören zur Beziehung selbst."
 },
 "eigen": true,
 "bild": {
  "id": "IMG-12.2-E03-01",
  "alt": "Viele Rechnungsblätter und viele Artikelkartons sind mit bunten Fäden kreuz und quer verbunden.",
  "prompt": "Flache Vektor-Illustration im freundlichen Lehrbuchstil, Pastellfarben (Gelb #FFF1A8, Hellblau #CFE3FF, Mintgrün #D3F2D9, Rosa #FFD6E2) mit Akzenten in Dunkelblau #2B3A8F, klare dunkle Konturen, leicht verspielt, heller Hintergrund (#FBFAF6). Ort: das helle Büro der wheresoft GmbH, eines kleinen Softwarehauses. Personen jugendlich bis jung erwachsen, divers, freundlich. Motiv: Viele Rechnungsblätter und viele Artikelkartons sind mit bunten Fäden kreuz und quer verbunden. In der Mitte sitzt ein Knoten mit einem kleinen Stapel-Symbol (die Menge). Kein Text, keine Buchstaben, keine Ziffern, keine Logos im Bild.",
  "format": "16:9, mindestens 1600 × 900 Pixel"
 }
};
