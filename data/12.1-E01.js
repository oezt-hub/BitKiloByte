/* 12.1-E01 (erzeugt mit tools/make_r1.js) */
window.CONTENT = window.CONTENT || {};
window.CONTENT["12.1-E01"] = {
 "situation": "Frau Petersen legt Ihnen drei Rechnungen vor.",
 "ziel": {
  "e": "Am Ende der Stunde können Sie einen Bauplan für Rechnungen zeichnen und die Klasse Rechnung in ByteBach anlegen.",
  "s": "Am Ende der Stunde können Sie ein UML-Klassendiagramm lesen und zeichnen und die Klasse Rechnung als Grundgerüst in ByteBach anlegen.",
  "f": "Am Ende der Stunde können Sie eine Klasse im UML-Klassendiagramm modellieren und das Klassengerüst in Java implementieren."
 },
 "ichkann": [
  "Ich kann [[Klasse]], [[Objekt]] und [[Attribut]] an einer Rechnung erklären.",
  "Ich kann ein UML-Klassendiagramm lesen und zeichnen.",
  "Ich kann eine Klasse im Code-Fenster anlegen und übersetzen."
 ],
 "begriffe": [
  "Klasse",
  "Objekt",
  "Attribut",
  "Methode"
 ],
 "einstieg": [
  {
   "id": "a",
   "type": "mc",
   "lbl": "a",
   "q": {
    "e": "Eine Architektin zeichnet einen Bauplan. Wie viele Häuser kann man nach einem Bauplan bauen?",
    "s": "Eine Architektin zeichnet zuerst einen Bauplan. Wie viele Häuser lassen sich nach einem Bauplan bauen?",
    "f": "Wie viele Gebäude lassen sich nach einem einzigen Bauplan errichten?"
   },
   "opts": [
    "nur ein einziges",
    "beliebig viele gleich aufgebaute",
    "gar keins, ein Plan ist nur Papier"
   ],
   "a": [
    1
   ]
  },
  {
   "id": "b",
   "type": "open",
   "lbl": "b",
   "q": "Nennen Sie drei Angaben, die auf jeder der drei Rechnungen oben stehen."
  }
 ],
 "einstiegLsg": [
  {
   "t": "ul",
   "items": [
    "a) Beliebig viele gleich aufgebaute Häuser.",
    "b) Zum Beispiel: Rechnungsnummer, Datum, Kunde, Nettobetrag, Bruttobetrag, ob bezahlt ist."
   ]
  }
 ],
 "info": [
  {
   "title": "Klasse und Objekt",
   "blocks": [
    {
     "t": "p",
     "x": {
      "e": "Alle Rechnungen von wheresoft sind gleich aufgebaut. Jede hat eine Nummer, einen Kunden, einen Nettobetrag und ist bezahlt oder nicht. Nur die **Werte** sind verschieden.",
      "s": "Alle Rechnungen der wheresoft GmbH sind gleich aufgebaut: Jede hat eine Nummer, einen Kunden, einen Nettobetrag und einen Zahlungsstatus. Nur die **Werte** sind verschieden.",
      "f": "Alle Rechnungen der wheresoft GmbH weisen dieselbe Struktur auf (Nummer, Kunde, Nettobetrag, Zahlungsstatus); sie unterscheiden sich nur in ihren **Attributwerten**."
     }
    },
    {
     "t": "table",
     "head": [
      "**Begriff**",
      "**Bedeutung**",
      "**an der Rechnung 1001**"
     ],
     "rows": [
      [
       "Klasse",
       "der Bauplan",
       "Rechnung"
      ],
      [
       "Objekt",
       "ein Exemplar nach dem Bauplan",
       "die Rechnung 1001 an die Bäckerei Schmitz"
      ],
      [
       "Attribut",
       "eine Eigenschaft im Bauplan",
       "kunde"
      ],
      [
       "Attributwert",
       "der Wert bei einem Objekt",
       "\"Bäckerei Schmitz\""
      ],
      [
       "Methode",
       "eine Fähigkeit",
       "später: den Bruttobetrag berechnen"
      ]
     ]
    },
    {
     "t": "box",
     "kind": "merke",
     "x": {
      "e": "Die **Klasse** ist der Bauplan. Ein **Objekt** ist ein Exemplar nach dem Bauplan. Aus einer Klasse kann man viele Objekte machen.",
      "s": "Die **Klasse** ist der Bauplan, ein **Objekt** ist ein Exemplar nach diesem Bauplan. Aus einer Klasse lassen sich beliebig viele Objekte erzeugen.",
      "f": "Eine **Klasse** beschreibt Struktur (Attribute) und Verhalten (Methoden) gleichartiger Objekte; ein **Objekt** ist eine Instanz der Klasse mit eigenem Zustand."
     }
    },
    {
     "t": "box",
     "kind": "profi",
     "x": {
      "e": "Auf jeder echten Rechnung müssen bestimmte Angaben stehen, zum Beispiel eine Rechnungsnummer, die es nur einmal gibt, die Steuernummer und das Lieferdatum. Unsere Klasse speichert zuerst nur einen Teil davon.",
      "s": "Das Umsatzsteuergesetz (§ 14 UStG) schreibt Pflichtangaben für Rechnungen vor, unter anderem eine **einmalig vergebene Rechnungsnummer**, die Steuernummer, das Lieferdatum, Netto, Steuersatz und Steuerbetrag. Unsere Klasse bildet zunächst nur einen Teil davon ab.",
      "f": "§ 14 Abs. 4 UStG nennt die Pflichtangaben einer Rechnung, u. a. eine fortlaufende, **einmalig vergebene Rechnungsnummer**, Steuernummer oder USt-IdNr., Leistungszeitpunkt, Entgelt sowie Steuersatz und Steuerbetrag. Das Modell der Reihe beschränkt sich bewusst auf vier Attribute."
     },
     "title": "Aus der Buchhaltung"
    },
    {
     "t": "anim",
     "kind": "bild",
     "title": "Ein Bauplan, viele Objekte",
     "szene": "<div class=\"ba-plan\"><p class=\"ba-t p\">Klasse Rechnung (der Bauplan)</p><div class=\"ba-o\" data-m=\"kl\"><p>nummer</p><p>kunde</p><p>netto</p><p>bezahlt</p></div></div>\n<div><p class=\"ba-t w\">Objekte (die Exemplare)</p><div class=\"ba-3\"><div class=\"ba-o\" data-k=\"o1\" data-h><p class=\"ba-t\">1. Objekt</p><p>nummer = <span class=\"k\" data-k=\"n1\">?</span></p><p>kunde = <span class=\"k\" data-k=\"k1\">?</span></p><p>netto = <span class=\"k\" data-k=\"e1\">?</span></p><p>bezahlt = <span class=\"k\" data-k=\"b1\">?</span></p></div><div class=\"ba-o\" data-k=\"o2\" data-h><p class=\"ba-t\">2. Objekt</p><p>nummer = <span class=\"k\" data-k=\"n2\">?</span></p><p>kunde = <span class=\"k\" data-k=\"k2\">?</span></p><p>netto = <span class=\"k\" data-k=\"e2\">?</span></p><p>bezahlt = <span class=\"k\" data-k=\"b2\">?</span></p></div><div class=\"ba-o\" data-k=\"o3\" data-h><p class=\"ba-t\">3. Objekt</p><p>nummer = <span class=\"k\" data-k=\"n3\">?</span></p><p>kunde = <span class=\"k\" data-k=\"k3\">?</span></p><p>netto = <span class=\"k\" data-k=\"e3\">?</span></p><p>bezahlt = <span class=\"k\" data-k=\"b3\">?</span></p></div></div></div>",
     "steps": [
      {
       "x": "Die **Klasse** ist der Bauplan. Sie legt nur fest, welche Angaben jede Rechnung hat. Werte stehen hier noch nicht.",
       "m": [
        "kl"
       ]
      },
      {
       "x": "Nach dem Bauplan entsteht ein erstes **Objekt**. Es hat genau die vier Attribute aus dem Bauplan.",
       "m": [
        "kl"
       ],
       "f": {
        "o1": "g"
       },
       "an": [
        "o1"
       ]
      },
      {
       "x": "Jetzt bekommt das Objekt seine **Attributwerte**. Sie gelten nur für diese eine Rechnung.",
       "f": {
        "n1": "w",
        "k1": "w",
        "e1": "w",
        "b1": "w"
       },
       "t": {
        "n1": "1001",
        "k1": "\"Bäckerei Schmitz\"",
        "e1": "1030.0",
        "b1": "false"
       },
       "an": [
        "o1"
       ]
      },
      {
       "x": "Aus demselben Bauplan entsteht ein zweites Objekt. Die Attribute sind gleich, die Werte sind andere.",
       "m": [
        "kl"
       ],
       "f": {
        "o2": "g",
        "n2": "w",
        "k2": "w",
        "e2": "w",
        "b2": "w"
       },
       "t": {
        "n1": "1001",
        "k1": "\"Bäckerei Schmitz\"",
        "e1": "1030.0",
        "b1": "false",
        "n2": "1002",
        "k2": "\"Zweirad Brenner\"",
        "e2": "637.5",
        "b2": "false"
       },
       "an": [
        "o1",
        "o2"
       ]
      },
      {
       "x": "Das geht beliebig oft. Der Bauplan verbraucht sich nicht und bleibt unverändert.",
       "m": [
        "kl"
       ],
       "f": {
        "o3": "g",
        "n3": "w",
        "k3": "w",
        "e3": "w",
        "b3": "w"
       },
       "t": {
        "n1": "1001",
        "k1": "\"Bäckerei Schmitz\"",
        "e1": "1030.0",
        "b1": "false",
        "n2": "1002",
        "k2": "\"Zweirad Brenner\"",
        "e2": "637.5",
        "b2": "false",
        "n3": "1003",
        "k3": "\"Café Morgenrot\"",
        "e3": "285.0",
        "b3": "false"
       },
       "an": [
        "o1",
        "o2",
        "o3"
       ]
      },
      {
       "x": "Die Bäckerei Schmitz bezahlt. Nur beim Objekt 1001 ändert sich der Wert. Die anderen Rechnungen und der Bauplan bleiben gleich.",
       "f": {
        "o1": "g",
        "b1": "g"
       },
       "t": {
        "n1": "1001",
        "k1": "\"Bäckerei Schmitz\"",
        "e1": "1030.0",
        "b1": "true",
        "n2": "1002",
        "k2": "\"Zweirad Brenner\"",
        "e2": "637.5",
        "b2": "false",
        "n3": "1003",
        "k3": "\"Café Morgenrot\"",
        "e3": "285.0",
        "b3": "false"
       },
       "an": [
        "o1",
        "o2",
        "o3"
       ]
      }
     ],
     "quiz": {
      "5": {
       "q": "Die Bäckerei Schmitz bezahlt die Rechnung 1001. Was ändert sich?",
       "opts": [
        "der Bauplan Rechnung",
        "alle drei Objekte",
        "nur das Objekt 1001"
       ],
       "ok": 2,
       "why": "Jedes Objekt hat seine eigenen Attributwerte."
      }
     }
    }
   ]
  },
  {
   "title": "Das UML-Klassendiagramm",
   "blocks": [
    {
     "t": "p",
     "x": {
      "e": "Vor dem Programmieren zeichnet man den Bauplan. Das Bild heißt **UML-Klassendiagramm**. Alle im Team können es lesen. Es ist ein Kasten mit drei Teilen:",
      "s": "Bevor programmiert wird, zeichnet man den Bauplan als **UML-Klassendiagramm**. So kann ihn jede und jeder im Team lesen. Das Diagramm ist ein Kasten mit drei Teilen:",
      "f": "Vor der Implementierung wird die Klasse in der **UML** (Unified Modeling Language) als Klassendiagramm modelliert. Es besteht aus drei Abschnitten:"
     }
    },
    {
     "t": "uml",
     "name": "Rechnung",
     "attrs": [
      "- nummer",
      "- kunde",
      "- netto",
      "- bezahlt"
     ],
     "meths": [],
     "cap": "Klassendiagramm der Klasse Rechnung (Entwurf ohne Datentypen)"
    },
    {
     "t": "ul",
     "items": [
      {
       "e": "**Oben** steht der Klassenname. Er ist ein Nomen, steht in der Einzahl und beginnt groß.",
       "s": "**Oben** steht der Klassenname: ein Substantiv in der Einzahl, großgeschrieben.",
       "f": "**Oben:** Klassenname (Substantiv, Singular, UpperCamelCase)."
      },
      {
       "e": "**In der Mitte** stehen die Attribute. Sie beginnen klein. Sie haben keine Leerzeichen und keine Umlaute.",
       "s": "**In der Mitte** stehen die Attribute: kleingeschrieben, ohne Leerzeichen und Umlaute.",
       "f": "**Mitte:** Attribute (lowerCamelCase, ohne Leer- und Sonderzeichen)."
      },
      {
       "e": "**Unten** stehen die Methoden. Die kommen später dazu.",
       "s": "**Unten** stehen die Methoden. Die Klasse Rechnung bekommt sie später.",
       "f": "**Unten:** Methoden; sie folgen später."
      },
      {
       "e": "Das **Minus** heißt „privat“: Nur die Klasse selbst darf den Wert direkt lesen und ändern.",
       "s": "Das **Minuszeichen** bedeutet „privat“: Nur die Klasse selbst darf das Attribut direkt lesen und ändern.",
       "f": "Das **Minus** kennzeichnet die Sichtbarkeit private: Zugriff (lesend und schreibend) nur innerhalb der Klasse."
      }
     ]
    },
    {
     "t": "box",
     "kind": "tipp",
     "x": {
      "e": "So finden Sie Attribute: Suchen Sie im Auftrag nach Nomen, die **jede** Rechnung hat. Was man ausrechnen kann, zum Beispiel das Brutto, wird **kein** Attribut.",
      "s": "So finden Sie Attribute: Suchen Sie in der Beschreibung des Auftraggebers nach Substantiven, die eine Eigenschaft **jeder** Rechnung sind. Was sich aus anderen Angaben berechnen lässt (zum Beispiel der Bruttobetrag), wird **kein** Attribut.",
      "f": "Attribute ergeben sich aus Substantiven der Anforderungsbeschreibung, die eine Eigenschaft jedes Objekts darstellen. Abgeleitete Größen (z. B. der Bruttobetrag) werden nicht gespeichert, sondern berechnet – sonst drohen Widersprüche."
     }
    }
   ]
  },
  {
   "title": "Vom Diagramm zum Java-Code",
   "blocks": [
    {
     "t": "code",
     "code": "public class Rechnung\n{\n    // Die Attribute ergänzen Sie in der nächsten Stunde.\n}",
     "title": "Rechnung.java"
    },
    {
     "t": "ul",
     "items": [
      {
       "e": "`public class` und dann der Name, genau wie im Diagramm.",
       "s": "`public class` und danach der Klassenname, genau wie im Diagramm.",
       "f": "Klassenkopf: `public class Rechnung` – identisch mit dem Klassennamen im Diagramm."
      },
      {
       "e": "Alles, was zur Klasse gehört, steht zwischen `{` und `}`.",
       "s": "Alles, was zur Klasse gehört, steht zwischen den geschweiften Klammern `{` und `}`.",
       "f": "Der Klassenrumpf wird durch `{` und `}` begrenzt."
      },
      {
       "e": "Die Datei heißt wie die Klasse: `Rechnung.java`. Darum kümmert sich ByteBach selbst.",
       "s": "Die Datei heißt wie die Klasse: `Rechnung.java`. In ByteBach müssen Sie sich darum nicht kümmern.",
       "f": "Eine öffentliche Klasse steht in einer gleichnamigen Datei (`Rechnung.java`)."
      },
      {
       "e": "Text hinter `//` ist ein Kommentar. Java liest ihn nicht.",
       "s": "Text hinter `//` ist ein Kommentar. Java ignoriert ihn.",
       "f": "`//` leitet einen Zeilenkommentar ein."
      }
     ]
    },
    {
     "t": "box",
     "kind": "achtung",
     "x": {
      "e": "Java achtet auf große und kleine Buchstaben: `class` klein, `Rechnung` groß.",
      "s": "Java unterscheidet Groß- und Kleinschreibung: `class` klein, `Rechnung` groß.",
      "f": "Java ist case-sensitive: Schlüsselwörter klein (`class`), Klassennamen groß (`Rechnung`)."
     }
    }
   ]
  },
  {
   "title": "So geht es in ByteBach",
   "blocks": [
    {
     "t": "ol",
     "items": [
      "Unter jeder Programmieraufgabe steht das **Code-Fenster**. Dort schreiben Sie Ihren Code.",
      "Mit **🧩 Blöcke** und **⌨️ Code** wechseln Sie zwischen Bausteinen und Text.",
      "**🔍 Code prüfen** übersetzt Ihren Code und testet ihn. Fehler meldet ByteBach mit Zeilennummer.",
      "**▶ Ausführen** startet ein Programm mit main. Die Ausgabe erscheint im Terminal, die Objekte darunter.",
      "Ihr Code wird automatisch gespeichert. In der nächsten Lerneinheit steht die Klasse Rechnung schon bereit."
     ],
     "more": true,
     "moreLabel": "So arbeiten Sie im Code-Fenster"
    }
   ]
  }
 ],
 "aufgaben": [
  {
   "id": "A1",
   "nr": "1",
   "tier": "basis",
   "title": "Begriffe an den Rechnungen",
   "min": 5,
   "afb": "I",
   "vh": [
    1
   ],
   "x": {
    "e": "Schauen Sie auf die drei Rechnungen oben. Was ist was?",
    "s": "Schauen Sie auf die drei Rechnungen im Einstieg. Was ist was?",
    "f": "Ordnen Sie die Begriffe den Beispielen aus den drei Rechnungen zu."
   },
   "items": [
    {
     "id": "a",
     "type": "mc",
     "lbl": "a",
     "q": "Rechnung als allgemeiner Bauplan für alle Rechnungen",
     "opts": [
      "Klasse",
      "Objekt",
      "Attribut",
      "Attributwert"
     ],
     "a": [
      0
     ]
    },
    {
     "id": "b",
     "type": "mc",
     "lbl": "b",
     "q": "die Rechnung 1002 an Zweirad Brenner",
     "opts": [
      "Klasse",
      "Objekt",
      "Attribut",
      "Attributwert"
     ],
     "a": [
      1
     ]
    },
    {
     "id": "c",
     "type": "mc",
     "lbl": "c",
     "q": "kunde",
     "opts": [
      "Klasse",
      "Objekt",
      "Attribut",
      "Attributwert"
     ],
     "a": [
      2
     ]
    },
    {
     "id": "d",
     "type": "mc",
     "lbl": "d",
     "q": "„Blumenhaus Thelen“",
     "opts": [
      "Klasse",
      "Objekt",
      "Attribut",
      "Attributwert"
     ],
     "a": [
      3
     ]
    }
   ],
   "hints": [
    "Der Bauplan gilt für alle Rechnungen, ein Objekt ist genau eine Rechnung.",
    "Ein Attribut ist der Name einer Eigenschaft, ein Attributwert steht bei einer bestimmten Rechnung."
   ],
   "solution": [
    {
     "t": "p",
     "x": "a) Klasse b) Objekt c) Attribut d) Attributwert"
    }
   ]
  },
  {
   "id": "A2",
   "nr": "2",
   "tier": "basis",
   "title": "Herrn Brandts Anforderungen lesen",
   "min": 6,
   "afb": "I",
   "vh": [
    1
   ],
   "produkt": true,
   "x": {
    "e": "Lesen Sie die E-Mail von Frau Petersen. Sie steht oben in der Gesamthandlung.",
    "s": "Lesen Sie die E-Mail von Frau Petersen in der Gesamthandlung (oben aufklappen).",
    "f": "Werten Sie die E-Mail von Frau Petersen in der Gesamthandlung aus."
   },
   "items": [
    {
     "id": "a",
     "type": "field",
     "lbl": "a",
     "q": "Welche vier Angaben muss jede Rechnung speichern?",
     "kw": [
      [
       "nummer"
      ],
      [
       "kunde"
      ],
      [
       "netto",
       "betrag"
      ],
      [
       "bezahlt"
      ]
     ],
     "ph": "Nummer, …",
     "wrong": "Es fehlt noch eine Angabe. Schauen Sie in Punkt 1 der E-Mail."
    },
    {
     "id": "b",
     "type": "mc",
     "lbl": "b",
     "q": "Welche Angabe rechnet das Programm selbst aus?",
     "opts": [
      "den Bruttobetrag",
      "die Rechnungsnummer",
      "den Kunden",
      "den Nettobetrag"
     ],
     "a": [
      0
     ]
    },
    {
     "id": "c",
     "type": "mc",
     "lbl": "c",
     "q": "Warum wird der Bruttobetrag nicht als eigenes Attribut gespeichert?",
     "opts": [
      "Er lässt sich jederzeit aus dem Nettobetrag berechnen. Zwei gespeicherte Beträge könnten sich widersprechen.",
      "Weil Java keine Kommazahlen speichern kann.",
      "Weil der Kunde den Bruttobetrag nicht sehen darf."
     ],
     "a": [
      0
     ]
    }
   ],
   "hints": [
    "Punkt 1 der E-Mail zählt die Angaben auf.",
    "Denken Sie an die fehlerhafte Rechnung 1007: Dort stand ein falscher Bruttobetrag neben einem richtigen Nettobetrag."
   ],
   "solution": [
    {
     "t": "p",
     "x": "a) Rechnungsnummer, Kunde, Nettobetrag, bezahlt. b) Den Bruttobetrag. c) Er lässt sich aus dem Nettobetrag berechnen (netto · 1,19). Würde man ihn zusätzlich speichern, könnten sich beide Beträge widersprechen – genau der Fehler bei Rechnung 1007."
    }
   ]
  },
  {
   "id": "A3",
   "nr": "3",
   "tier": "basis",
   "title": "Das Klassendiagramm der Rechnung",
   "min": 6,
   "afb": "I",
   "vh": [
    3
   ],
   "produkt": true,
   "x": {
    "e": "Zeichnen Sie das Klassendiagramm der Klasse Rechnung auf Papier. Es hat vier Attribute. Haken Sie danach ab.",
    "s": "Zeichnen Sie das Klassendiagramm der Klasse Rechnung mit den vier Attributen auf Papier. Haken Sie danach ab.",
    "f": "Modellieren Sie die Klasse Rechnung mit ihren vier Attributen als UML-Klassendiagramm (auf Papier) und prüfen Sie es mit der Liste."
   },
   "items": [
    {
     "id": "a",
     "type": "check",
     "q": "Mein Diagramm hat …",
     "list": [
      "oben den Klassennamen, großgeschrieben",
      "in der Mitte vier Attribute, kleingeschrieben, ohne Leerzeichen",
      "vor jedem Attribut ein Minuszeichen",
      "unten einen (noch leeren) Teil für Methoden"
     ]
    }
   ],
   "hints": [
    "Nehmen Sie die vier Angaben aus Aufgabe 2.",
    "Namen ohne Umlaute und Leerzeichen: nummer, kunde, netto, bezahlt."
   ],
   "solution": [
    {
     "t": "uml",
     "name": "Rechnung",
     "attrs": [
      "- nummer",
      "- kunde",
      "- netto",
      "- bezahlt"
     ],
     "meths": [],
     "cap": "Klassendiagramm der Klasse Rechnung (Entwurf ohne Datentypen)"
    }
   ]
  },
  {
   "id": "A4",
   "nr": "4",
   "tier": "standard",
   "title": "Die Klasse Rechnung anlegen",
   "min": 8,
   "afb": "II",
   "vh": [
    3
   ],
   "pc": true,
   "produkt": true,
   "x": {
    "e": "Schreiben Sie im Code-Fenster das Grundgerüst der Klasse `Rechnung`. Klicken Sie dann auf **🔍 Code prüfen**. ByteBach übersetzt die Klasse.",
    "s": "Schreiben Sie im Code-Fenster das Grundgerüst der Klasse `Rechnung` und klicken Sie auf **🔍 Code prüfen**. ByteBach übersetzt die Klasse und meldet Fehler.",
    "f": "Implementieren Sie das Klassengerüst `Rechnung` im Code-Fenster und übersetzen Sie es fehlerfrei mit **🔍 Code prüfen**."
   },
   "items": [
    {
     "id": "c",
     "type": "code",
     "q": "Ihr Grundgerüst:",
     "starter": "",
     "checks": [
      {
       "re": "public\\s+class\\s+Rechnung\\b",
       "ok": "Klassenkopf richtig",
       "bad": "Klassenkopf: public class Rechnung",
       "tip": {
        "e": "Der Kopf der Klasse stimmt noch nicht. Die Klasse ist öffentlich. Sie heißt Rechnung, mit großem R.",
        "s": "Der Klassenkopf fehlt oder passt nicht. Die Klasse ist öffentlich und heißt genau Rechnung, mit großem R."
       }
      },
      {
       "re": "\\{[\\s\\S]*\\}",
       "ok": "geschweifte Klammern vorhanden",
       "bad": "Die Klasse braucht { und }"
      }
     ]
    },
    {
     "id": "d",
     "type": "probe",
     "q": "ByteBach testet Ihren Code:",
     "tests": [
      {
       "t": "Die Klasse `Rechnung` wird ohne Fehler übersetzt.",
       "compile": true
      }
     ]
    }
   ],
   "hints": [
    "Das Grundgerüst steht in der Information unter „Vom Diagramm zum Java-Code“.",
    "Es sind nur drei Zeilen: public class Rechnung, {, }."
   ],
   "solution": [
    {
     "t": "code",
     "code": "public class Rechnung\n{\n}"
    }
   ]
  },
  {
   "id": "A5",
   "nr": "5",
   "tier": "standard",
   "title": "Fehlersuche im Grundgerüst",
   "min": 6,
   "afb": "II",
   "vh": [
    4
   ],
   "x": {
    "e": "Ein Praktikant hat das Grundgerüst getippt. Klicken Sie die falschen Zeilen an.",
    "s": "Ein Praktikant hat das Grundgerüst getippt. Klicken Sie die Zeilen mit Fehlern an.",
    "f": "Identifizieren Sie die fehlerhaften Zeilen."
   },
   "items": [
    {
     "id": "a",
     "type": "bugs",
     "lines": [
      "public Class Rechnung",
      "(",
      "    // Attribute folgen",
      "}"
     ],
     "errors": {
      "1": "class wird kleingeschrieben",
      "2": "geschweifte Klammer { statt runder"
     }
    },
    {
     "id": "b",
     "type": "mc",
     "lbl": "b",
     "q": "Die Datei heißt `Rechnungen.java`, die Klasse heißt `Rechnung`. Was passiert?",
     "opts": [
      "Java meldet einen Fehler: Klassenname und Dateiname müssen gleich sein.",
      "Nichts, der Dateiname ist egal.",
      "Java benennt die Klasse automatisch um."
     ],
     "a": [
      0
     ]
    }
   ],
   "hints": [
    "Vergleichen Sie jedes Zeichen mit dem Gerüst in der Information.",
    "Achten Sie auf Groß- und Kleinschreibung und auf die Art der Klammer."
   ],
   "solution": [
    {
     "t": "p",
     "x": "Zeile 1: `class` klein. Zeile 2: `{` statt `(`. b) Klassenname und Dateiname müssen übereinstimmen."
    }
   ]
  },
  {
   "id": "A6",
   "nr": "6",
   "tier": "standard",
   "title": "Was gehört in den Bauplan?",
   "min": 6,
   "afb": "II",
   "vh": [
    2
   ],
   "x": {
    "e": "Herr Brandt schlägt mehr Angaben vor. Entscheiden Sie für jede Angabe.",
    "s": "Herr Brandt schlägt weitere Angaben vor. Entscheiden Sie für jede Angabe.",
    "f": "Entscheiden Sie für jeden Vorschlag von Herrn Brandt, ob er als Attribut modelliert wird."
   },
   "items": [
    {
     "id": "a",
     "type": "mc",
     "lbl": "a",
     "q": "das Rechnungsdatum",
     "opts": [
      "Attribut der Rechnung",
      "wird berechnet, kein Attribut",
      "gehört nicht zur Rechnung"
     ],
     "a": [
      0
     ]
    },
    {
     "id": "b",
     "type": "mc",
     "lbl": "b",
     "q": "der Bruttobetrag",
     "opts": [
      "Attribut der Rechnung",
      "wird berechnet, kein Attribut",
      "gehört nicht zur Rechnung"
     ],
     "a": [
      1
     ]
    },
    {
     "id": "c",
     "type": "mc",
     "lbl": "c",
     "q": "die Lieblingsfarbe des Kunden",
     "opts": [
      "Attribut der Rechnung",
      "wird berechnet, kein Attribut",
      "gehört nicht zur Rechnung"
     ],
     "a": [
      2
     ]
    },
    {
     "id": "d",
     "type": "mc",
     "lbl": "d",
     "q": "die Umsatzsteuer in Euro",
     "opts": [
      "Attribut der Rechnung",
      "wird berechnet, kein Attribut",
      "gehört nicht zur Rechnung"
     ],
     "a": [
      1
     ]
    }
   ],
   "hints": [
    "Fragen Sie: Steht die Angabe auf jeder Rechnung? Lässt sie sich aus anderen Angaben ausrechnen?"
   ],
   "solution": [
    {
     "t": "p",
     "x": "a) Attribut (es fehlt in unserem ersten Entwurf noch – das holen Sie bei der Abnahme als Änderungswunsch nach). b) wird berechnet (netto · 1,19). c) gehört nicht zur Rechnung. d) wird berechnet (netto · 0,19)."
    }
   ]
  },
  {
   "id": "A7",
   "nr": "7",
   "tier": "experte",
   "title": "Übertragen: die Klasse Kunde",
   "min": 8,
   "afb": "III",
   "vh": [
    3
   ],
   "pc": true,
   "x": {
    "e": "Die Buchhaltung braucht später Kundendaten: Kundennummer, Firma, Ort und ob jemand Stammkunde ist. Zeichnen Sie das Klassendiagramm `Kunde`. Legen Sie die Klasse im selben Projekt an.",
    "s": "Für den Versand braucht die Buchhaltung später Kundendaten: Kundennummer, Firma, Ort und ob jemand Stammkunde ist. Zeichnen Sie das Klassendiagramm der Klasse `Kunde` und legen Sie die Klasse im selben Projekt an.",
    "f": "Modellieren Sie aus der Anforderung (Kundennummer, Firma, Ort, Stammkunde ja/nein) die Klasse `Kunde` und implementieren Sie das Klassengerüst."
   },
   "items": [
    {
     "id": "a",
     "type": "open",
     "lbl": null,
     "q": "Ihr Klassendiagramm (Attribute):"
    },
    {
     "id": "c",
     "type": "code",
     "q": "Ihr Grundgerüst:",
     "starter": "",
     "checks": [
      {
       "re": "public\\s+class\\s+Kunde\\b",
       "ok": "Klassenkopf richtig",
       "bad": "Klassenkopf: public class Kunde",
       "tip": {
        "e": "Der Kopf der Klasse stimmt noch nicht. Die Klasse ist öffentlich. Sie heißt Kunde, mit großem K.",
        "s": "Der Klassenkopf fehlt oder passt nicht. Die Klasse ist öffentlich und heißt genau Kunde, mit großem K."
       }
      }
     ]
    }
   ],
   "hints": [
    "Attribute zum Beispiel: kundennummer, firma, ort, stammkunde."
   ],
   "solution": [
    {
     "t": "uml",
     "name": "Kunde",
     "attrs": [
      "- kundennummer",
      "- firma",
      "- ort",
      "- stammkunde"
     ],
     "meths": []
    }
   ]
  },
  {
   "id": "A8",
   "nr": "8",
   "tier": "experte",
   "title": "Selbst modellieren: das Angebot",
   "min": 8,
   "afb": "III",
   "vh": [
    2,
    3
   ],
   "x": {
    "e": "Vor einer Rechnung schreibt wheresoft ein Angebot. Darauf stehen: Angebotsnummer, Kunde, Betrag, Datum, bis wann es gilt, und ob der Kunde es angenommen hat.",
    "s": "Bevor eine Rechnung entsteht, schreibt wheresoft ein Angebot. Darauf stehen die Angebotsnummer, der Kunde, der Betrag, das Datum, bis zu dem das Angebot gilt, und ob der Kunde es angenommen hat.",
    "f": "Modellieren Sie die Klasse Angebot (Angebotsnummer, Kunde, Betrag, Gültigkeitsdatum, Annahmestatus) einschließlich sinnvoller Methoden."
   },
   "items": [
    {
     "id": "a",
     "type": "open",
     "lbl": "a",
     "q": "Zeichnen Sie das Klassendiagramm der Klasse Angebot."
    },
    {
     "id": "b",
     "type": "open",
     "lbl": "b",
     "q": "Welche zwei Fähigkeiten (Methoden) könnte ein Angebot haben?"
    }
   ],
   "hints": [
    "Verben deuten auf Methoden hin: annehmen, in eine Rechnung umwandeln …"
   ],
   "solution": [
    {
     "t": "uml",
     "name": "Angebot",
     "attrs": [
      "- angebotsnummer",
      "- kunde",
      "- betrag",
      "- gueltigBis",
      "- angenommen"
     ],
     "meths": [
      "+ annehmen()",
      "+ inRechnungUmwandeln()"
     ]
    }
   ]
  }
 ],
 "quiz": [
  {
   "type": "mc",
   "q": "Was ist ein Objekt?",
   "opts": [
    "der Bauplan",
    "ein Exemplar nach dem Bauplan",
    "eine Eigenschaft",
    "ein Kommentar"
   ],
   "a": [
    1
   ],
   "expl": "Die Klasse ist der Bauplan, das Objekt ein Exemplar."
  },
  {
   "type": "mc",
   "q": "Was bedeutet das Minuszeichen vor einem Attribut im Klassendiagramm?",
   "opts": [
    "privat: nur die Klasse selbst darf es direkt lesen und ändern",
    "das Attribut ist negativ",
    "das Attribut wird gelöscht",
    "das Attribut ist optional"
   ],
   "a": [
    0
   ],
   "expl": "Minus steht für private."
  },
  {
   "type": "mc",
   "q": "Wie muss die Datei der Klasse Rechnung heißen?",
   "opts": [
    "rechnung.java",
    "Rechnung.java",
    "Rechnung.txt",
    "Klasse.java"
   ],
   "a": [
    1
   ],
   "expl": "Dateiname = Klassenname mit .java."
  },
  {
   "type": "mc",
   "q": "Warum ist der Bruttobetrag kein Attribut?",
   "opts": [
    "Er wird aus dem Nettobetrag berechnet.",
    "Er ist zu groß.",
    "Er ist Text.",
    "Er ändert sich nie."
   ],
   "a": [
    0
   ],
   "expl": "Was sich berechnen lässt, wird nicht doppelt gespeichert."
  }
 ],
 "reflexion": {
  "q": "Woran erkennen Sie in einer Beschreibung, was ein Attribut wird und was eine Methode?",
  "a": "Substantive, die eine Eigenschaft jedes Objekts beschreiben, werden Attribute. Tätigkeiten (Verben) werden Methoden."
 },
 "eigen": true,
 "bild": {
  "id": "IMG-12.1-E01-01",
  "alt": "Eine Entwicklerin hält einen großen Bauplan mit drei Kästchen (UML-Klassendiagramm, ohne lesbare Schrift).",
  "prompt": "Flache Vektor-Illustration im freundlichen Lehrbuchstil, Pastellfarben (Gelb #FFF1A8, Hellblau #CFE3FF, Mintgrün #D3F2D9, Rosa #FFD6E2) mit Akzenten in Dunkelblau #2B3A8F, klare dunkle Konturen, leicht verspielt, heller Hintergrund (#FBFAF6). Ort: das helle Büro der wheresoft GmbH, eines kleinen Softwarehauses. Personen jugendlich bis jung erwachsen, divers, freundlich. Motiv: Eine Entwicklerin hält einen großen Bauplan mit drei Kästchen (UML-Klassendiagramm, ohne lesbare Schrift). Daneben stehen drei gleich gebaute, aber unterschiedlich bemalte kleine Häuser, die nach diesem Plan entstanden sind – Sinnbild für eine Klasse und ihre Objekte. Kein Text, keine Buchstaben, keine Ziffern, keine Logos im Bild.",
  "format": "16:9, mindestens 1600 × 900 Pixel"
 }
};
