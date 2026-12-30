/* 12.2-E02 (erzeugt mit tools/reihen/r5.js) */
window.CONTENT = window.CONTENT || {};
window.CONTENT["12.2-E02"] = {
 "situation": "Bevor die Datenbank gebaut wird, zeichnen wir einen Plan.",
 "ziel": {
  "e": "Am Ende der Lerneinheit können Sie ein ER-Diagramm lesen. Sie zeichnen selbst eins mit zwei Entitätstypen.",
  "s": "Am Ende der Lerneinheit können Sie ein ER-Diagramm lesen und für eine einfache Situation mit zwei Entitätstypen und einer 1:n-Beziehung selbst erstellen.",
  "f": "Am Ende der Lerneinheit können Sie ein ER-Diagramm lesen und für eine einfache Situation mit zwei Entitätstypen und einer 1:n-Beziehung selbst erstellen."
 },
 "ichkann": [
  "Ich kann [[Entitätstyp]], [[Entität]], Attribut und Beziehung im [[ER-Modell|ER-Diagramm]] unterscheiden.",
  "Ich kann die [[Kardinalität]] 1:n mit zwei Fragen bestimmen.",
  "Ich kann aus einem kurzen Text ein ER-Diagramm erstellen."
 ],
 "begriffe": [
  "ER-Modell",
  "Entitätstyp",
  "Entität",
  "Kardinalität",
  "Primärschlüssel"
 ],
 "einstieg": [
  {
   "id": "a",
   "type": "mc",
   "lbl": "a",
   "q": "Was war in 12.1 ein Klassendiagramm?",
   "opts": [
    "ein Plan der Klassen mit Attributen und Methoden",
    "ein fertiges Programm",
    "eine Tabelle mit Daten"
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
    "e": "Herr Okafor sagt: „Erst der Plan, dann die Tabellen.“ Warum ist ein Plan sinnvoll?",
    "s": "Herr Okafor besteht darauf, die Datenbank zuerst als Plan zu zeichnen. Nennen Sie einen Vorteil.",
    "f": "Herr Okafor besteht darauf, die Datenbank zuerst als Plan zu zeichnen. Nennen Sie einen Vorteil."
   }
  }
 ],
 "einstiegLsg": [
  {
   "t": "ul",
   "items": [
    "a) ein Plan der Klassen mit Attributen und Methoden",
    "b) Man sieht auf einen Blick, welche Daten es gibt und wie sie zusammenhängen. Fehler im Plan sind billiger zu beheben als in einer fertigen Datenbank."
   ]
  }
 ],
 "info": [
  {
   "title": "Die Bausteine des ER-Diagramms",
   "blocks": [
    {
     "t": "p",
     "x": {
      "e": "Ein **ER-Diagramm** ist der Plan einer Datenbank. ER heißt Entity-Relationship: Dinge und ihre Beziehungen.",
      "s": "Ein **ER-Diagramm** (Entity-Relationship-Diagramm) ist der Bauplan einer Datenbank. Es zeigt, welche Dinge gespeichert werden, welche Eigenschaften sie haben und wie sie zusammenhängen.",
      "f": "Ein **ER-Diagramm** (Entity-Relationship-Diagramm) ist der Bauplan einer Datenbank. Es zeigt, welche Dinge gespeichert werden, welche Eigenschaften sie haben und wie sie zusammenhängen."
     }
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
       "y": 50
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
       "x": 80,
       "y": 50
      }
     ],
     "rels": [
      {
       "a": "M",
       "b": "F",
       "verb": "unternimmt",
       "ca": "1",
       "cb": "n"
      }
     ],
     "cap": "ER-Diagramm: Ein Mitarbeiter unternimmt viele Fahrten. Jede Fahrt unternimmt genau ein Mitarbeiter."
    },
    {
     "t": "table",
     "head": [
      "**Zeichen**",
      "**Name**",
      "**Beispiel**"
     ],
     "rows": [
      [
       "Rechteck",
       "Entitätstyp",
       "Mitarbeiter, Fahrt"
      ],
      [
       "Ellipse",
       "Attribut",
       "name, km"
      ],
      [
       "unterstrichenes Attribut",
       {
        "e": "Schlüsselattribut (macht jede Entität eindeutig)",
        "s": "Schlüsselattribut – identifiziert jede Entität eindeutig",
        "f": "Schlüsselattribut – identifiziert jede Entität eindeutig"
       },
       "persnr, fahrtnr"
      ],
      [
       "Raute",
       "Beziehung",
       "unternimmt"
      ],
      [
       "1 und n an der Linie",
       "Kardinalität",
       "Ein Mitarbeiter – viele Fahrten"
      ]
     ]
    },
    {
     "t": "box",
     "kind": "merke",
     "x": {
      "e": "**Entitätstyp** = die Art (Mitarbeiter). **Entität** = ein einzelnes Ding (Murat Aydın). Das ist wie Klasse und Objekt in Java.",
      "s": "Ein **Entitätstyp** beschreibt eine Art von Dingen (Mitarbeiter), eine **Entität** ist ein einzelnes Ding davon (Murat Aydın). Das entspricht Klasse und Objekt in Java.",
      "f": "Ein **Entitätstyp** beschreibt eine Art von Dingen (Mitarbeiter), eine **Entität** ist ein einzelnes Ding davon (Murat Aydın). Das entspricht Klasse und Objekt in Java."
     }
    }
   ]
  },
  {
   "title": "Die Kardinalität 1:n bestimmen",
   "blocks": [
    {
     "t": "p",
     "x": {
      "e": "Stellen Sie zwei Fragen – eine in jede Richtung:",
      "s": "Die Kardinalität bestimmen Sie mit zwei Fragen, eine in jede Richtung:",
      "f": "Die Kardinalität bestimmen Sie mit zwei Fragen, eine in jede Richtung:"
     }
    },
    {
     "t": "ol",
     "items": [
      {
       "e": "Wie viele Fahrten kann **ein** Mitarbeiter unternehmen? → **viele** (n). Das n steht bei Fahrt.",
       "s": "Wie viele Fahrten kann **ein** Mitarbeiter unternehmen? → **viele**. Das **n** steht deshalb bei Fahrt.",
       "f": "Wie viele Fahrten kann **ein** Mitarbeiter unternehmen? → **viele**. Das **n** steht deshalb bei Fahrt."
      },
      {
       "e": "Wie viele Mitarbeiter unternehmen **eine** Fahrt? → **genau einer** (1). Die 1 steht bei Mitarbeiter.",
       "s": "Wie viele Mitarbeiter unternehmen **eine** Fahrt? → **genau einer**. Die **1** steht deshalb bei Mitarbeiter.",
       "f": "Wie viele Mitarbeiter unternehmen **eine** Fahrt? → **genau einer**. Die **1** steht deshalb bei Mitarbeiter."
      }
     ]
    },
    {
     "t": "box",
     "kind": "tipp",
     "x": {
      "e": "Die Antwort steht immer bei dem Ding, nach dem Sie gefragt haben: „Wie viele **Fahrten**?“ → das n steht bei Fahrt.",
      "s": "Die Antwort einer Frage steht beim Entitätstyp, nach dem gefragt wurde: „Wie viele **Fahrten** je Mitarbeiter?“ → **n** bei Fahrt.",
      "f": "Die Antwort einer Frage steht beim Entitätstyp, nach dem gefragt wurde: „Wie viele **Fahrten** je Mitarbeiter?“ → **n** bei Fahrt."
     }
    },
    {
     "t": "anim",
     "kind": "bild",
     "title": "Zwei Fragen, eine Kardinalität",
     "szene": "<div class=\"ba-2 ba-netz\"><div><p class=\"ba-t p\">Mitarbeiter</p><div class=\"ba-dinge\"><div class=\"ba-ding k\" data-k=\"m201\">Sabine Krüger<small>201</small></div><div class=\"ba-ding k\" data-k=\"m202\">Murat Aydın<small>202</small></div><div class=\"ba-ding k\" data-k=\"m203\">Lena Vogt<small>203</small></div><div class=\"ba-ding k\" data-k=\"m204\">Paul Richter<small>204</small></div></div></div>\n<div><p class=\"ba-t w\">Fahrt</p><div class=\"ba-dinge\"><div class=\"ba-ding k\" data-k=\"f501\">Fahrt 501<small>04.11., 46 km</small></div><div class=\"ba-ding k\" data-k=\"f502\">Fahrt 502<small>05.11., 112 km</small></div><div class=\"ba-ding k\" data-k=\"f503\">Fahrt 503<small>11.11., 38 km</small></div><div class=\"ba-ding k\" data-k=\"f504\">Fahrt 504<small>18.11., 95 km</small></div><div class=\"ba-ding k\" data-k=\"f505\">Fahrt 505<small>19.11., 60 km</small></div></div></div></div>\n<div class=\"ba-er\"><span class=\"k\" data-k=\"ea\">Mitarbeiter</span><i></i><span class=\"k\" data-k=\"ca\">?</span><i></i><span class=\"rt\">unternimmt</span><i></i><span class=\"k\" data-k=\"cb\">?</span><i></i><span class=\"k\" data-k=\"eb\">Fahrt</span></div>",
     "steps": [
      {
       "x": "Links stehen Mitarbeiter, rechts Fahrten. Welche Zahl gehört an welche Seite der Beziehung? Das klären zwei Fragen."
      },
      {
       "x": "**Frage 1:** Wie viele Fahrten kann **ein** Mitarbeiter unternehmen? Wir nehmen Murat Aydın.",
       "f": {
        "m202": "w"
       }
      },
      {
       "x": "Von Murat Aydın führen zwei Linien zu Fahrten. Es können auch noch mehr werden. Die Antwort heißt: **viele**.",
       "f": {
        "m202": "w",
        "f502": "w",
        "f504": "w"
       },
       "pf": [
        "a2",
        "a4"
       ]
      },
      {
       "x": "Gefragt war nach Fahrten. Deshalb steht das **n** bei Fahrt.",
       "f": {
        "cb": "w",
        "eb": "w",
        "f502": "w",
        "f504": "w",
        "m202": "w"
       },
       "pf": [
        "a2",
        "a4"
       ],
       "t": {
        "cb": "n"
       }
      },
      {
       "x": "**Frage 2:** Wie viele Mitarbeiter unternehmen **eine** Fahrt? Wir nehmen die Fahrt 504.",
       "f": {
        "cb": "w",
        "f504": "p"
       },
       "t": {
        "cb": "n"
       }
      },
      {
       "x": "Von der Fahrt 504 führt nur eine Linie zurück. Die Antwort heißt: **genau einer**.",
       "f": {
        "cb": "w",
        "f504": "p",
        "m202": "p"
       },
       "pf": [
        "b4"
       ],
       "t": {
        "cb": "n"
       }
      },
      {
       "x": "Gefragt war nach Mitarbeitern. Deshalb steht die **1** bei Mitarbeiter.",
       "f": {
        "cb": "w",
        "ca": "p",
        "f504": "p",
        "m202": "p",
        "ea": "p"
       },
       "pf": [
        "b4"
       ],
       "t": {
        "cb": "n",
        "ca": "1"
       }
      },
      {
       "x": "So sieht es bei allen aus: Jede Fahrt hat genau eine Linie, ein Mitarbeiter kann mehrere haben. Die Beziehung ist **1:n**.",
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
        "a4",
        "a5"
       ],
       "t": {
        "cb": "n",
        "ca": "1"
       }
      }
     ],
     "pfeile": {
      "a1": [
       "m201",
       "f501",
       "w"
      ],
      "a2": [
       "m202",
       "f502",
       "w"
      ],
      "a3": [
       "m203",
       "f503",
       "w"
      ],
      "a4": [
       "m202",
       "f504",
       "w"
      ],
      "a5": [
       "m204",
       "f505",
       "w"
      ],
      "b4": [
       "f504",
       "m202",
       "p"
      ]
     },
     "quiz": {
      "5": {
       "q": "Wie viele Linien führen gleich von der Fahrt 504 zu Mitarbeitern?",
       "opts": [
        "eine",
        "zwei",
        "beliebig viele"
       ],
       "ok": 0,
       "why": "Jede Fahrt wird von genau einem Mitarbeiter unternommen."
      }
     }
    }
   ]
  },
  {
   "title": "In vier Schritten zum ER-Diagramm",
   "blocks": [
    {
     "t": "ol",
     "items": [
      {
       "e": "Entitätstypen finden: Welche Dinge sollen gespeichert werden? (oft Nomen im Text)",
       "s": "Entitätstypen finden: Welche Dinge sollen gespeichert werden? Hinweise geben die Nomen im Text.",
       "f": "Entitätstypen finden: Welche Dinge sollen gespeichert werden? Hinweise geben die Nomen im Text."
      },
      {
       "e": "Attribute sammeln und das Schlüsselattribut unterstreichen.",
       "s": "Attribute sammeln und je Entitätstyp ein Schlüsselattribut festlegen (unterstrichen).",
       "f": "Attribute sammeln und je Entitätstyp ein Schlüsselattribut festlegen (unterstrichen)."
      },
      {
       "e": "Beziehungen finden (oft Verben im Text) und als Raute zeichnen.",
       "s": "Beziehungen finden – Hinweise geben die Verben – und als Raute zwischen die Entitätstypen zeichnen.",
       "f": "Beziehungen finden – Hinweise geben die Verben – und als Raute zwischen die Entitätstypen zeichnen."
      },
      {
       "e": "Kardinalitäten mit den zwei Fragen bestimmen.",
       "s": "Kardinalitäten mit den zwei Fragen bestimmen und an die Linien schreiben.",
       "f": "Kardinalitäten mit den zwei Fragen bestimmen und an die Linien schreiben."
      }
     ]
    }
   ]
  },
  {
   "title": "ER-Diagramm und Klassendiagramm im Vergleich",
   "blocks": [
    {
     "t": "table",
     "head": [
      "",
      "**Klassendiagramm (12.1)**",
      "**ER-Diagramm (12.2)**"
     ],
     "rows": [
      [
       "Wofür?",
       "Plan für Java-Klassen",
       "Plan für eine Datenbank"
      ],
      [
       "Dinge",
       "Klasse",
       "Entitätstyp"
      ],
      [
       "einzelnes Ding",
       "Objekt",
       "Entität"
      ],
      [
       "Eigenschaften",
       "Attribute",
       "Attribute (Ellipsen)"
      ],
      [
       "Methoden",
       "ja",
       "nein"
      ],
      [
       "Wie viele?",
       "Multiplizität 1, *",
       "Kardinalität 1, n"
      ]
     ]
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
   "min": 4,
   "afb": "I",
   "vh": [
    1
   ],
   "x": {
    "e": "Schauen Sie auf das ER-Diagramm. Ziehen Sie zu jedem Zeichen die Bedeutung.",
    "s": "Lesen Sie das ER-Diagramm Mitarbeiter – Fahrt. Ordnen Sie jedem Zeichen seine Bedeutung zu.",
    "f": "Lesen Sie das ER-Diagramm Mitarbeiter – Fahrt. Ordnen Sie jedem Zeichen seine Bedeutung zu."
   },
   "blocks": [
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
       "y": 50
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
       "x": 80,
       "y": 50
      }
     ],
     "rels": [
      {
       "a": "M",
       "b": "F",
       "verb": "unternimmt",
       "ca": "1",
       "cb": "n"
      }
     ],
     "cap": "ER-Diagramm: Ein Mitarbeiter unternimmt viele Fahrten. Jede Fahrt unternimmt genau ein Mitarbeiter."
    }
   ],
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
       "label": "Rechteck „Mitarbeiter“",
       "want": [
        "Entitätstyp"
       ],
       "one": true
      },
      {
       "id": "z1",
       "label": "Ellipse „km“",
       "want": [
        "Attribut"
       ],
       "one": true
      },
      {
       "id": "z2",
       "label": "unterstrichenes „persnr“",
       "want": [
        "Schlüsselattribut"
       ],
       "one": true
      },
      {
       "id": "z3",
       "label": "Raute „unternimmt“",
       "want": [
        "Beziehung"
       ],
       "one": true
      },
      {
       "id": "z4",
       "label": "die 1 und das n",
       "want": [
        "Kardinalität"
       ],
       "one": true
      }
     ],
     "cards": [
      {
       "id": "c0",
       "x": "Entitätstyp",
       "code": false,
       "why": "Ein Rechteck steht für eine Art von Dingen, die gespeichert werden."
      },
      {
       "id": "c1",
       "x": "Attribut",
       "code": false,
       "why": "Ellipsen sind Eigenschaften."
      },
      {
       "id": "c2",
       "x": "Schlüsselattribut",
       "code": false,
       "why": "Unterstrichen wird das Attribut, das jede Entität eindeutig macht."
      },
      {
       "id": "c3",
       "x": "Beziehung",
       "code": false,
       "why": "Die Raute verbindet zwei Entitätstypen."
      },
      {
       "id": "c4",
       "x": "Kardinalität",
       "code": false,
       "why": "Die Zahlen sagen, wie viele Entitäten beteiligt sind."
      },
      {
       "id": "d0",
       "x": "Methode",
       "code": false,
       "why": "Methoden gibt es nur im Klassendiagramm. Ein ER-Diagramm hat keine."
      }
     ]
    }
   ],
   "tips": [
    "Schauen Sie in die Tabelle „Die Bausteine des ER-Diagramms“.",
    "Rechteck, Ellipse und Raute sind drei verschiedene Bausteine: Ding, Eigenschaft, Beziehung.",
    "Rechteck = Entitätstyp, Ellipse = Attribut. Was ist dann die Raute – und was ist an persnr besonders?"
   ],
   "solution": [
    {
     "t": "ul",
     "items": [
      "Rechteck: Entitätstyp",
      "Ellipse: Attribut",
      "unterstrichenes persnr: Schlüsselattribut",
      "Raute: Beziehung",
      "1 und n: Kardinalität"
     ]
    }
   ]
  },
  {
   "id": "A2",
   "nr": "2",
   "tier": "basis",
   "title": "Entitätstyp oder Entität?",
   "min": 4,
   "afb": "I",
   "vh": [
    1
   ],
   "x": {
    "e": "Ist das eine Art von Dingen oder ein einzelnes Ding?",
    "s": "Sortieren Sie: Entitätstyp (Art) oder Entität (einzelnes Ding)?",
    "f": "Sortieren Sie: Entitätstyp (Art) oder Entität (einzelnes Ding)?"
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
       "label": "Entitätstyp",
       "want": [
        "Mitarbeiter",
        "Fahrzeug",
        "Fahrt"
       ]
      },
      {
       "id": "g1",
       "label": "Entität",
       "want": [
        "Murat Aydın",
        "der Transporter mit der fahrzeugnr 3",
        "die Fahrt 503 am 11.11.2026"
       ]
      }
     ],
     "cards": [
      {
       "id": "c0_0",
       "x": "Mitarbeiter",
       "why": "„Mitarbeiter“ meint alle Mitarbeiter – die Art."
      },
      {
       "id": "c0_1",
       "x": "Fahrzeug",
       "why": "„Fahrzeug“ meint alle Fahrzeuge – die Art."
      },
      {
       "id": "c0_2",
       "x": "Fahrt",
       "why": "„Fahrt“ meint alle Fahrten – die Art."
      },
      {
       "id": "c1_0",
       "x": "Murat Aydın",
       "why": "Murat Aydın ist ein einzelner Mitarbeiter – eine Entität."
      },
      {
       "id": "c1_1",
       "x": "der Transporter mit der fahrzeugnr 3",
       "why": "Das ist ein ganz bestimmtes Fahrzeug – eine Entität."
      },
      {
       "id": "c1_2",
       "x": "die Fahrt 503 am 11.11.2026",
       "why": "Das ist eine bestimmte Fahrt – eine Entität."
      }
     ],
     "code": false
    }
   ],
   "tips": [
    "Denken Sie an Klasse und Objekt aus 12.1.",
    "Ein Entitätstyp ist allgemein (wie eine Klasse). Eine Entität ist konkret – mit Namen oder Nummer (wie ein Objekt).",
    "Mitarbeiter ist der Entitätstyp, Murat Aydın eine Entität. Wie ist es bei Fahrzeug und Fahrt?"
   ],
   "solution": [
    {
     "t": "ul",
     "items": [
      "Entitätstyp: Mitarbeiter, Fahrzeug, Fahrt",
      "Entität: Murat Aydın, der Transporter mit der fahrzeugnr 3, die Fahrt 503"
     ]
    }
   ]
  },
  {
   "id": "A3",
   "nr": "3",
   "tier": "basis",
   "title": "Die zwei Fragen",
   "min": 4,
   "afb": "I",
   "vh": [
    2
   ],
   "x": {
    "e": "Beantworten Sie die zwei Fragen zu Mitarbeiter und Fahrt.",
    "s": "Bestimmen Sie die Kardinalität der Beziehung Mitarbeiter – Fahrt mit den zwei Fragen.",
    "f": "Bestimmen Sie die Kardinalität der Beziehung Mitarbeiter – Fahrt mit den zwei Fragen."
   },
   "items": [
    {
     "id": "a",
     "type": "field",
     "lbl": "a",
     "q": "Wie viele Fahrten kann ein Mitarbeiter unternehmen?",
     "accept": [
      "viele",
      "mehrere",
      "n",
      "beliebig viele"
     ],
     "ph": "einer / viele"
    },
    {
     "id": "b",
     "type": "field",
     "lbl": "b",
     "q": "Wie viele Mitarbeiter unternehmen eine Fahrt?",
     "accept": [
      "einer",
      "einen",
      "genau einer",
      "1",
      "eins",
      "ein"
     ],
     "ph": "einer / viele",
     "fb": [
      [
       "viel|mehr",
       "Schauen Sie ins Fahrtenbuch: Bei jeder Fahrt steht genau eine persnr."
      ]
     ]
    },
    {
     "id": "c",
     "type": "field",
     "lbl": "c",
     "q": "Die Kardinalität heißt also …",
     "accept": [
      "1:n",
      "1 : n",
      "1 zu n"
     ],
     "ph": "z. B. 1:1",
     "fb": [
      [
       "n\\s*:\\s*1",
       "Lesen Sie von Mitarbeiter nach Fahrt: Ein Mitarbeiter – viele Fahrten. Das schreibt man 1:n."
      ]
     ]
    }
   ],
   "tips": [
    "Denken Sie an Murat Aydın: Fährt er nur einmal?",
    "Schauen Sie in die Tabelle fahrt: Wie viele persnr stehen bei einer Fahrt?",
    "a) viele. b) genau einer. Wie schreibt man das kurz?"
   ],
   "solution": [
    {
     "t": "ul",
     "items": [
      "a) viele",
      "b) genau einer",
      "c) 1:n – die 1 steht bei Mitarbeiter, das n bei Fahrt."
     ]
    }
   ]
  },
  {
   "id": "A4",
   "nr": "4",
   "tier": "standard",
   "title": "Vom Text zum ER-Diagramm",
   "min": 7,
   "afb": "II",
   "vh": [
    3
   ],
   "x": {
    "e": "Lesen Sie, was Herr Schröder sagt. Verbinden Sie Fahrt und Fahrzeug. Wählen Sie das Verb und die Kardinalitäten.",
    "s": "Lesen Sie Herrn Schröders Beschreibung. Legen Sie die Beziehung zwischen Fahrt und Fahrzeug an und bestimmen Sie Verb und Kardinalitäten.",
    "f": "Lesen Sie Herrn Schröders Beschreibung. Legen Sie die Beziehung zwischen Fahrt und Fahrzeug an und bestimmen Sie Verb und Kardinalitäten."
   },
   "blocks": [
    {
     "t": "p",
     "x": {
      "e": "**Herr Schröder:** „Für jede Fahrt nehmen wir genau ein Fahrzeug. Mit einem Fahrzeug machen wir viele Fahrten.“",
      "s": "**Herr Schröder:** „Für jede Fahrt wird genau ein Fahrzeug genutzt. Mit einem Fahrzeug finden natürlich viele Fahrten statt.“",
      "f": "**Herr Schröder:** „Für jede Fahrt wird genau ein Fahrzeug genutzt. Mit einem Fahrzeug finden natürlich viele Fahrten statt.“"
     }
    }
   ],
   "items": [
    {
     "id": "a",
     "type": "er",
     "h": 210,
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
     "verbs": [
      "nutzt",
      "verkauft",
      "repariert"
     ],
     "want": [
      {
       "a": "F",
       "b": "Z",
       "verb": "nutzt",
       "ca": "n",
       "cb": "1",
       "why": "Fragen Sie: Wie viele Fahrzeuge nutzt eine Fahrt? Genau eins – die 1 steht beim Fahrzeug. Wie viele Fahrten gibt es mit einem Fahrzeug? Viele – das n steht bei Fahrt."
      }
     ]
    },
    {
     "id": "b",
     "type": "mc",
     "lbl": "b",
     "q": "Welches Attribut ist das Schlüsselattribut von Fahrzeug?",
     "opts": [
      "fahrzeugnr",
      "kennzeichen",
      "modell"
     ],
     "a": [
      0
     ],
     "why": {
      "1": "Das Kennzeichen kann sich ändern. Ein Schlüssel ändert sich nie.",
      "2": "Viele Fahrzeuge können dasselbe Modell haben."
     }
    }
   ],
   "tips": [
    "Erst die Beziehung anlegen: Fahrt anklicken, dann Fahrzeug. Dann zwei Fragen stellen – eine in jede Richtung.",
    "Wie viele Fahrzeuge je Fahrt? Wie viele Fahrten je Fahrzeug? Die Antwort steht bei dem Ding, nach dem Sie fragen.",
    "An Fahrzeug gehört die 1 (jede Fahrt nutzt genau ein Fahrzeug). Was gehört an Fahrt – und welches Verb passt zu „wird genutzt“?"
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
     ]
    },
    {
     "t": "p",
     "x": "b) fahrzeugnr"
    }
   ]
  },
  {
   "id": "A5",
   "nr": "5",
   "tier": "standard",
   "title": "Richtig oder falsch?",
   "min": 4,
   "afb": "II",
   "vh": [
    4
   ],
   "x": {
    "e": "Kreuzen Sie alle richtigen Sätze an.",
    "s": "Kreuzen Sie alle richtigen Aussagen an.",
    "f": "Kreuzen Sie alle richtigen Aussagen an."
   },
   "items": [
    {
     "id": "a",
     "type": "mc",
     "q": "Richtig ist:",
     "opts": [
      "Ein Entitätstyp wird als Rechteck gezeichnet.",
      "Eine Entität ist eine Spalte der Tabelle.",
      "Das Schlüsselattribut wird unterstrichen.",
      "Die Kardinalität steht in der Raute.",
      "Ein ER-Diagramm enthält keine Methoden."
     ],
     "a": [
      0,
      2,
      4
     ],
     "why": {
      "1": "Eine Entität ist ein einzelnes Ding, zum Beispiel ein Mitarbeiter – später eine Zeile, keine Spalte.",
      "3": "In der Raute steht das Verb der Beziehung. Die Kardinalitäten stehen an den Enden der Linie."
     }
    }
   ],
   "tips": [
    "Prüfen Sie jeden Satz mit der Tabelle „Die Bausteine des ER-Diagramms“.",
    "Zwei Sätze sind falsch. Achten Sie auf „Spalte“ und auf „in der Raute“.",
    "Richtig sind der erste, der dritte und …?"
   ],
   "solution": [
    {
     "t": "p",
     "x": "Richtig: Rechteck = Entitätstyp; Schlüsselattribut unterstrichen; keine Methoden. Falsch: Eine Entität ist ein einzelnes Ding (später eine Zeile). Die Kardinalität steht an den Enden der Linie, in der Raute steht das Verb."
    }
   ]
  },
  {
   "id": "A6",
   "nr": "6",
   "tier": "experte",
   "title": "Die Ladesäulen",
   "min": 8,
   "afb": "III",
   "vh": [
    3
   ],
   "x": {
    "e": "Lesen Sie den Text. Legen Sie alle Beziehungen an.",
    "s": "Modellieren Sie die Ladesäulen: Legen Sie alle Beziehungen mit Verb und Kardinalitäten an.",
    "f": "Modellieren Sie die Ladesäulen: Legen Sie alle Beziehungen mit Verb und Kardinalitäten an."
   },
   "blocks": [
    {
     "t": "p",
     "x": {
      "e": "**Herr Schröder plant:** Auf dem Hof stehen zwei Ladesäulen für die E-Autos. An jeder Säule wird oft geladen. Jeder Ladevorgang ist an genau einer Säule. Bei jedem Ladevorgang wird genau ein Fahrzeug geladen. Ein Fahrzeug wird oft geladen.",
      "s": "**Herr Schröder plant:** Auf dem Hof stehen zwei Ladesäulen für die E-Autos. An jeder Säule finden viele Ladevorgänge statt; jeder Ladevorgang findet an genau einer Säule statt. Bei jedem Ladevorgang wird genau ein Fahrzeug geladen, ein Fahrzeug wird aber oft geladen. Gespeichert werden Datum und geladene kWh.",
      "f": "**Herr Schröder plant:** Auf dem Hof stehen zwei Ladesäulen für die E-Autos. An jeder Säule finden viele Ladevorgänge statt; jeder Ladevorgang findet an genau einer Säule statt. Bei jedem Ladevorgang wird genau ein Fahrzeug geladen, ein Fahrzeug wird aber oft geladen. Gespeichert werden Datum und geladene kWh."
     }
    }
   ],
   "items": [
    {
     "id": "a",
     "type": "er",
     "h": 220,
     "ents": [
      {
       "id": "S",
       "name": "Ladesäule",
       "attrs": [
        "saeulennr*",
        "standort",
        "leistung_kw"
       ],
       "x": 15,
       "y": 50
      },
      {
       "id": "V",
       "name": "Ladevorgang",
       "attrs": [
        "vorgangsnr*",
        "datum",
        "kwh"
       ],
       "x": 50,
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
       "x": 85,
       "y": 50
      }
     ],
     "verbs": [
      "findet statt an",
      "lädt",
      "repariert",
      "verkauft"
     ],
     "want": [
      {
       "a": "V",
       "b": "S",
       "verb": "findet statt an",
       "ca": "n",
       "cb": "1",
       "why": "Ein Ladevorgang findet an genau einer Säule statt (1 bei Ladesäule). An einer Säule gibt es viele Ladevorgänge (n bei Ladevorgang)."
      },
      {
       "a": "V",
       "b": "Z",
       "verb": "lädt",
       "ca": "n",
       "cb": "1",
       "why": "Ein Ladevorgang lädt genau ein Fahrzeug (1 bei Fahrzeug). Ein Fahrzeug wird oft geladen (n bei Ladevorgang)."
      }
     ],
     "nein": {
      "S|Z": "Ladesäule und Fahrzeug hängen nur über den Ladevorgang zusammen. Eine direkte Beziehung würde dieselbe Information doppelt speichern."
     }
    },
    {
     "id": "b",
     "type": "open",
     "lbl": "b",
     "q": "Warum ist der Ladevorgang ein eigener Entitätstyp und nicht nur ein Attribut der Ladesäule?"
    }
   ],
   "tips": [
    "Suchen Sie im Text die Verben. Welche zwei Dinge verbindet jedes Verb?",
    "Es gibt zwei Beziehungen, beide gehen vom Ladevorgang aus. Ladesäule und Fahrzeug sind nicht direkt verbunden.",
    "Ladevorgang – Ladesäule: Wie viele Säulen je Ladevorgang? Ladevorgang – Fahrzeug: Wie viele Fahrzeuge je Ladevorgang?"
   ],
   "solution": [
    {
     "t": "er",
     "h": 330,
     "ents": [
      {
       "id": "S",
       "name": "Ladesäule",
       "attrs": [
        "saeulennr*",
        "standort",
        "leistung_kw"
       ],
       "x": 15,
       "y": 50
      },
      {
       "id": "V",
       "name": "Ladevorgang",
       "attrs": [
        "vorgangsnr*",
        "datum",
        "kwh"
       ],
       "x": 50,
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
       "x": 85,
       "y": 50
      }
     ],
     "rels": [
      {
       "a": "V",
       "b": "S",
       "verb": "findet statt an",
       "ca": "n",
       "cb": "1"
      },
      {
       "a": "V",
       "b": "Z",
       "verb": "lädt",
       "ca": "n",
       "cb": "1"
      }
     ]
    },
    {
     "t": "p",
     "x": "b) Ein Ladevorgang hat eigene Attribute (Datum, kWh), und es gibt viele davon je Säule. In ein Attribut der Säule passt nur ein Wert – die vielen Ladevorgänge brauchen einen eigenen Entitätstyp."
    }
   ]
  }
 ],
 "quiz": [
  {
   "type": "mc",
   "q": "Wie zeichnet man einen Entitätstyp?",
   "opts": [
    "als Rechteck",
    "als Ellipse",
    "als Raute",
    "als Pfeil"
   ],
   "a": [
    0
   ],
   "expl": "Rechteck."
  },
  {
   "type": "mc",
   "q": "Was ist „Murat Aydın“?",
   "opts": [
    "eine Entität",
    "ein Entitätstyp",
    "eine Beziehung",
    "eine Kardinalität"
   ],
   "a": [
    0
   ],
   "expl": "Ein einzelnes Ding."
  },
  {
   "type": "mc",
   "q": "Ein Mitarbeiter unternimmt viele Fahrten, jede Fahrt hat genau einen Mitarbeiter. Kardinalität?",
   "opts": [
    "1:n",
    "1:1",
    "n:m",
    "0:1"
   ],
   "a": [
    0
   ],
   "expl": "einer – viele."
  },
  {
   "type": "mc",
   "q": "Wo steht die Kardinalität?",
   "opts": [
    "an den Enden der Linie",
    "in der Raute",
    "in der Ellipse",
    "im Rechteck"
   ],
   "a": [
    0
   ],
   "expl": "An den Linienenden."
  },
  {
   "type": "mc",
   "q": "Was hat ein Klassendiagramm, ein ER-Diagramm aber nicht?",
   "opts": [
    "Methoden",
    "Attribute",
    "Beziehungen",
    "Namen"
   ],
   "a": [
    0
   ],
   "expl": "Datenbanken speichern nur Daten."
  }
 ],
 "reflexion": {
  "q": "Woran erkennen Sie in einem Text Entitätstypen und Beziehungen?",
  "a": "Entitätstypen sind oft Nomen (Fahrzeug, Fahrt), Beziehungen oft Verben (nutzt, unternimmt). Die Kardinalität bestimmt man mit zwei Fragen in beide Richtungen."
 },
 "eigen": true,
 "bild": {
  "id": "IMG-12.2-E02-01",
  "alt": "Ein Whiteboard mit Rechtecken, Ovalen und einer Raute, verbunden durch Linien (ein ER-Diagramm ohne Schrift).",
  "prompt": "Flache Vektor-Illustration im freundlichen Lehrbuchstil, Pastellfarben (Gelb #FFF1A8, Hellblau #CFE3FF, Mintgrün #D3F2D9, Rosa #FFD6E2) mit Akzenten in Dunkelblau #2B3A8F, klare dunkle Konturen, leicht verspielt, heller Hintergrund (#FBFAF6). Ort: das helle Büro der wheresoft GmbH, eines kleinen Softwarehauses. Personen jugendlich bis jung erwachsen, divers, freundlich. Motiv: Ein Whiteboard mit Rechtecken, Ovalen und einer Raute, verbunden durch Linien (ein ER-Diagramm ohne Schrift). Zwei Personen planen mit Klebezetteln. Kein Text, keine Buchstaben, keine Ziffern, keine Logos im Bild.",
  "format": "16:9, mindestens 1600 × 900 Pixel"
 }
};
