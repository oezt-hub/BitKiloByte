/* 12.1-E22 (erzeugt mit tools/reihen/z2.js) */
window.CONTENT = window.CONTENT || {};
window.CONTENT["12.1-E22"] = {
 "situation": "Frau Demir möchte ein Fenster, das offen bleibt und auf Klicks reagiert.",
 "bild": {
  "id": "IMG-12.1-E22-01",
  "alt": "Ein großer Bildschirm mit einem Programmfenster, das offen bleibt: eine Auswahlliste, ein Eingabefeld und zwei Schaltflächen (alles ohne Schrift).",
  "prompt": "Flache Vektor-Illustration im freundlichen Lehrbuchstil, Pastellfarben (Gelb #FFF1A8, Hellblau #CFE3FF, Mintgrün #D3F2D9, Rosa #FFD6E2) mit Akzenten in Dunkelblau #2B3A8F, klare dunkle Konturen, leicht verspielt, heller Hintergrund (#FBFAF6). Ort: das helle Büro der wheresoft GmbH, eines kleinen Softwarehauses. Personen jugendlich bis jung erwachsen, divers, freundlich. Motiv: Ein großer Bildschirm mit einem Programmfenster, das offen bleibt: eine Auswahlliste, ein Eingabefeld und zwei Schaltflächen (alles ohne Schrift). Ein Mauszeiger klickt auf eine Schaltfläche; von dort läuft ein kleiner Funke (das Ereignis) zu einem freundlichen Ohr-Symbol mit Glocke (der Zuhörer), das aufleuchtet. Eine Kollegin mit Telefon-Headset nickt zufrieden. Kein Text, keine Buchstaben, keine Ziffern, keine Logos im Bild.",
  "format": "16:9, mindestens 1600 × 900 Pixel"
 },
 "ziel": {
  "e": "Am Ende der Stunde reagiert Ihr Buchungsfenster auf Klicks: „Buchen“ zeigt den Preis, „Leeren“ macht das Fenster wieder leer.",
  "s": "Am Ende der Stunde können Sie erklären, wie ein Klick eine Methode auslöst, und die Reaktionen eines Buchungsfensters mit ActionListener programmieren.",
  "f": "Am Ende der Stunde können Sie das Prinzip der Ereignissteuerung erläutern und die Ereignisbehandlung einer grafischen Oberfläche mit ActionListener, actionPerformed und getSource implementieren."
 },
 "ichkann": [
  "Ich kann erklären, was nach einem Klick auf eine Schaltfläche passiert.",
  "Ich kann mit `e.getSource()` herausfinden, welche Schaltfläche geklickt wurde.",
  "Ich kann mit `getText()` Eingaben aus dem Fenster lesen und mit `setText()` Ergebnisse anzeigen."
 ],
 "begriffe": [
  "Ereignis",
  "Ereignissteuerung",
  "ActionListener",
  "GUI"
 ],
 "einstieg": [
  {
   "id": "a",
   "type": "mc",
   "lbl": "a",
   "q": "Eine Kollegin hat mit dem Programm aus E20 gebucht. Was passiert nach der letzten Meldung?",
   "opts": [
    "Das Programm ist zu Ende. Für die nächste Buchung muss sie es neu starten.",
    "Das Programm fragt automatisch nach der nächsten Buchung.",
    "Das Fenster bleibt offen und wartet."
   ],
   "a": [
    0
   ]
  },
  {
   "id": "b",
   "type": "open",
   "lbl": "b",
   "q": "In E20 bestimmt das Programm, welches Fenster als Nächstes kommt. Wer bestimmt die Reihenfolge in einer App auf Ihrem Handy?"
  }
 ],
 "einstiegLsg": [
  {
   "t": "ul",
   "items": [
    "a) Das Programm ist zu Ende. Für jede Buchung startet man es neu, und die Fenster kommen immer in derselben Reihenfolge.",
    "b) Die Person, die die App bedient: Sie tippt, wann und worauf sie will. Die App reagiert darauf."
   ]
  }
 ],
 "info": [
  {
   "title": "Ein Fenster mit allen Teilen",
   "blocks": [
    {
     "t": "p",
     "x": {
      "e": "Ein Fenster besteht aus Teilen. Jeder Teil ist ein Objekt. Java hat dafür fertige Klassen.",
      "s": "Ein Fenster setzt sich aus Bausteinen zusammen. Jeder Baustein ist ein **Objekt** einer fertigen Java-Klasse aus dem Paket `javax.swing`.",
      "f": "Grafische Oberflächen werden in Swing aus Komponentenobjekten zusammengesetzt."
     }
    },
    {
     "t": "table",
     "head": [
      "**Teil im Fenster**",
      "**Klasse**",
      "**erzeugen**",
      "**wichtige Methoden**"
     ],
     "rows": [
      [
       "das Fenster selbst",
       "`JFrame`",
       "`new JFrame(\"Titel\")`",
       "`setSize`, `setLayout`, `add`, `setVisible(true)`"
      ],
      [
       "eine Beschriftung",
       "`JLabel`",
       "`new JLabel(\"Text\")`",
       "`setText(text)`"
      ],
      [
       "ein Eingabefeld",
       "`JTextField`",
       "`new JTextField()`",
       "`getText()`, `setText(text)`"
      ],
      [
       "eine Auswahlliste",
       "`JComboBox<String>`",
       "`new JComboBox<String>(kurse)`",
       "`getSelectedIndex()`, `setSelectedIndex(0)`"
      ],
      [
       "eine Schaltfläche",
       "`JButton`",
       "`new JButton(\"Buchen\")`",
       "`addActionListener(this)`"
      ]
     ]
    },
    {
     "t": "code",
     "code": "public Schulungsbuchung()\n{\n    fenster = new JFrame(\"Schulungsbuchung\");\n    fenster.setSize(460, 220);\n    fenster.setLayout(new GridLayout(4, 2, 8, 8));\n    fenster.setDefaultCloseOperation(JFrame.EXIT_ON_CLOSE);\n\n    kursAuswahl = new JComboBox<String>(kurse);\n    anzahlFeld = new JTextField();\n    buchenKnopf = new JButton(\"Buchen\");\n    leerenKnopf = new JButton(\"Leeren\");\n    meldung = new JLabel(\"\");\n\n    fenster.add(new JLabel(\"Schulung:\"));\n    fenster.add(kursAuswahl);\n    fenster.add(new JLabel(\"Teilnehmende:\"));\n    fenster.add(anzahlFeld);\n    fenster.add(buchenKnopf);\n    fenster.add(leerenKnopf);\n    fenster.add(new JLabel(\"Meldung:\"));\n    fenster.add(meldung);\n\n    buchenKnopf.addActionListener(this);\n    leerenKnopf.addActionListener(this);\n    fenster.setVisible(true);\n}",
     "title": "Der Fensteraufbau im Konstruktor"
    },
    {
     "t": "ul",
     "items": [
      {
       "e": "`new GridLayout(4, 2, 8, 8)` teilt das Fenster in 4 Zeilen und 2 Spalten. Abstand: 8 Pixel.",
       "s": "`new GridLayout(4, 2, 8, 8)` teilt das Fenster in ein Raster aus 4 Zeilen und 2 Spalten mit 8 Pixeln Abstand. `add` füllt es Zeile für Zeile von links nach rechts.",
       "f": "Der Layout-Manager GridLayout ordnet die Komponenten zeilenweise in einem Raster an."
      },
      {
       "e": "`setVisible(true)` zeigt das Fenster. Ohne diese Zeile sieht man nichts.",
       "s": "Erst `setVisible(true)` zeigt das Fenster an. Danach ist `main` fertig – das Fenster bleibt aber offen.",
       "f": "setVisible(true) macht das Fenster sichtbar; das Programm endet danach nicht, sondern wartet auf Ereignisse."
      }
     ],
     "more": true,
     "moreLabel": "Was die Zeilen im Einzelnen tun"
    },
    {
     "t": "box",
     "kind": "achtung",
     "x": {
      "e": "Ohne `setLayout` liegen alle Teile übereinander. Man sieht nur den letzten.",
      "s": "Ohne `setLayout(…)` legt ein JFrame jeden Teil in die Mitte – sichtbar ist dann nur der zuletzt hinzugefügte.",
      "f": "Ohne expliziten Layout-Manager verwendet JFrame BorderLayout; add ohne Position belegt jeweils CENTER."
     }
    }
   ]
  },
  {
   "title": "Was passiert bei einem Klick?",
   "blocks": [
    {
     "t": "p",
     "x": {
      "e": "Ein Klick ist ein **Ereignis**. Das Programm wartet darauf. Dann ruft Java eine Methode auf.",
      "s": "Ein Klick ist ein **Ereignis**. Das Programm läuft nicht mehr von oben nach unten durch, sondern **wartet** – und Java ruft bei jedem Klick eine Methode auf. Das heißt **Ereignissteuerung**.",
      "f": "In ereignisgesteuerten Programmen ruft die Laufzeitumgebung registrierte Behandlungsmethoden auf, sobald ein Ereignis eintritt."
     }
    },
    {
     "t": "ol",
     "items": [
      "Eine Kollegin klickt auf „Buchen“.",
      "Java erzeugt ein Ereignis (ActionEvent) für diese Schaltfläche.",
      "Java ruft beim angemeldeten Zuhörer `actionPerformed(e)` auf.",
      "`e.getSource() == buchenKnopf` ist wahr, also läuft `buchenGeklickt()`.",
      "`buchenGeklickt()` liest mit `getText()` die Eingabe und rechnet.",
      "`meldung.setText(…)` zeigt den Preis im Fenster an."
     ]
    },
    {
     "t": "code",
     "code": "public class Schulungsbuchung implements ActionListener\n{\n    …\n    buchenKnopf.addActionListener(this);   // im Konstruktor: Zuhörer anmelden\n    …\n}"
    },
    {
     "t": "ul",
     "items": [
      {
       "e": "`implements ActionListener` heißt: Diese Klasse kann auf Klicks hören.",
       "s": "`implements ActionListener` verspricht: Diese Klasse kann auf Klicks hören. Dafür braucht sie die Methode `public void actionPerformed(ActionEvent e)`.",
       "f": "Die Klasse implementiert das Interface ActionListener und damit die Methode actionPerformed."
      },
      {
       "e": "`addActionListener(this)` meldet das Fenster beim Knopf als Zuhörer an.",
       "s": "`buchenKnopf.addActionListener(this)` meldet das eigene Objekt (`this`) beim Knopf als Zuhörer an. Fehlt die Zeile, bewirkt ein Klick nichts.",
       "f": "addActionListener registriert den Listener bei der Komponente."
      },
      {
       "e": "`e.getSource()` sagt, welcher Knopf geklickt wurde.",
       "s": "`e.getSource()` liefert die Schaltfläche, die geklickt wurde. So unterscheidet `actionPerformed` zwischen „Buchen“ und „Leeren“.",
       "f": "getSource liefert die Ereignisquelle."
      }
     ]
    },
    {
     "t": "box",
     "kind": "merke",
     "x": {
      "e": "Nicht das Programm bestimmt die Reihenfolge. Die Person am Bildschirm klickt, und das Programm reagiert.",
      "s": "Bei der **Ereignissteuerung** bestimmt nicht das Programm die Reihenfolge, sondern die Person am Bildschirm: Das Programm wartet auf Ereignisse und reagiert darauf.",
      "f": "Ereignissteuerung: Der Kontrollfluss wird durch Benutzeraktionen bestimmt."
     }
    },
    {
     "t": "anim",
     "kind": "bild",
     "title": "Das Programm wartet auf den Klick",
     "szene": "<div class=\"ba-2\" style=\"align-items:center\"><div class=\"ba-sp2\"><div class=\"ba-fen\"><b>Schulungsbuchung</b><div><span>Schulung:</span><span class=\"fe\">Kassensystem Start</span><span>Teilnehmende:</span><span class=\"fe\" data-p=\"mf\"><span class=\"k\" data-k=\"tf\">&nbsp;</span></span><span class=\"kn k\" data-k=\"bu\" data-p=\"mb\">Buchen</span><span class=\"kn\">Leeren</span><span>Meldung:</span><span><span class=\"k\" data-k=\"me\">&nbsp;</span></span></div><span class=\"ba-maus\" data-w=\"maus\"><svg viewBox=\"0 0 20 26\" width=\"22\" height=\"28\"><path d=\"M2 1v19l5-4 3.500 8 3.500-1.500-3.500-8H17z\" fill=\"#1f2a37\" stroke=\"#fff\" stroke-width=\"1.500\"/></svg></span></div>\n<div class=\"ba-o\"><p><small>Das Programm:&nbsp;</small><span class=\"k\" data-k=\"st\">wartet</span></p></div></div>\n<div class=\"ba-sp2\"><div><p class=\"ba-t w\">Java ruft diese Methode auf</p><div class=\"ba-b\" data-m=\"ap\"><div class=\"ba-z\" data-z=\"a1\">actionPerformed(<span class=\"k\" data-k=\"ev\">ActionEvent e</span>)</div><div class=\"ba-z i1\" data-z=\"a2\">if (e.getSource() == buchenKnopf)</div><div class=\"ba-z i2\" data-z=\"a3\">buchenGeklickt();</div></div></div>\n<div><p class=\"ba-t p\">In derselben Klasse</p><div class=\"ba-b\" data-m=\"bg\"><div class=\"ba-z\" data-z=\"b1\">private void buchenGeklickt()</div><div class=\"ba-z i1\" data-z=\"b2\">teilnehmer = <span class=\"k\" data-k=\"te\">anzahlFeld.getText()</span>;</div><div class=\"ba-z i1\" data-z=\"b3\">gesamt = <span class=\"k\" data-k=\"ge\">teilnehmer * 680.0</span>;</div><div class=\"ba-z i1\" data-z=\"b4\">meldung.setText(<span class=\"k\" data-k=\"ms\">\"Gebucht: …\"</span>);</div></div><p style=\"margin:6px 0 0\"><small>Der Code ist verkürzt.</small></p></div></div></div>",
     "steps": [
      {
       "x": "Das Fenster ist offen. Jetzt läuft **keine** Zeile unseres Codes. Das Programm wartet auf ein Ereignis.",
       "f": {
        "st": "p"
       }
      },
      {
       "x": "Eine Kollegin tippt 3 in das Feld. Unser Code läuft immer noch nicht.",
       "f": {
        "st": "p",
        "tf": "w"
       },
       "t": {
        "tf": "3"
       },
       "ort": {
        "maus": "mf"
       }
      },
      {
       "x": "Sie klickt auf „Buchen“. Der Klick ist ein **Ereignis**.",
       "f": {
        "bu": "w",
        "st": "w"
       },
       "t": {
        "tf": "3",
        "st": "ein Klick kommt an"
       },
       "ort": {
        "maus": "mb"
       }
      },
      {
       "x": "Java erzeugt ein ActionEvent und ruft damit `actionPerformed` auf. Das steht nirgends als Aufruf in unserem Code.",
       "z": [
        "a1"
       ],
       "m": [
        "ap"
       ],
       "f": {
        "bu": "w",
        "ev": "w",
        "st": "g"
       },
       "t": {
        "tf": "3",
        "st": "läuft"
       },
       "ort": {
        "maus": "mb"
       },
       "flug": [
        [
         "ActionEvent",
         "bu",
         "ev",
         "w"
        ]
       ]
      },
      {
       "x": "Die Methode fragt: Welcher Knopf war es? Es war `buchenKnopf`, also läuft `buchenGeklickt()`.",
       "z": [
        "a3",
        "b1"
       ],
       "m": [
        "ap",
        "bg"
       ],
       "f": {
        "bu": "w",
        "st": "g"
       },
       "t": {
        "tf": "3",
        "st": "läuft"
       },
       "ort": {
        "maus": "mb"
       }
      },
      {
       "x": "`getText()` holt die 3 aus dem Eingabefeld.",
       "z": [
        "a3",
        "b2"
       ],
       "m": [
        "bg"
       ],
       "f": {
        "tf": "w",
        "te": "g",
        "st": "g"
       },
       "t": {
        "tf": "3",
        "te": "3",
        "st": "läuft"
       },
       "ort": {
        "maus": "mb"
       },
       "flug": [
        [
         "3",
         "tf",
         "te",
         "w"
        ]
       ]
      },
      {
       "x": "Das Programm rechnet: 3 mal 680 Euro sind 2040 Euro.",
       "z": [
        "a3",
        "b3"
       ],
       "m": [
        "bg"
       ],
       "f": {
        "ge": "g",
        "st": "g"
       },
       "t": {
        "tf": "3",
        "te": "3",
        "ge": "2040.0",
        "st": "läuft"
       },
       "ort": {
        "maus": "mb"
       }
      },
      {
       "x": "`setText` schreibt das Ergebnis zurück ins Fenster.",
       "z": [
        "a3",
        "b4"
       ],
       "m": [
        "bg"
       ],
       "f": {
        "ms": "g",
        "me": "g",
        "st": "g"
       },
       "t": {
        "tf": "3",
        "te": "3",
        "ge": "2040.0",
        "me": "Gebucht: 2040.0 Euro",
        "st": "läuft"
       },
       "ort": {
        "maus": "mb"
       },
       "flug": [
        [
         "Gebucht: 2040.0 Euro",
         "ms",
         "me",
         "g"
        ]
       ]
      },
      {
       "x": "Alle Methoden sind fertig. Das Programm ist aber nicht zu Ende, es **wartet** auf das nächste Ereignis.",
       "f": {
        "st": "p"
       },
       "t": {
        "tf": "3",
        "me": "Gebucht: 2040.0 Euro"
       }
      }
     ],
     "quiz": {
      "8": {
       "q": "<code>buchenGeklickt()</code> ist fertig. Was macht das Programm jetzt?",
       "opts": [
        "Es beendet sich",
        "Es wartet auf den nächsten Klick",
        "Es beginnt wieder von vorn"
       ],
       "ok": 1,
       "why": "Das Fenster bleibt offen. Erst das nächste Ereignis startet wieder eine Methode."
      }
     }
    }
   ]
  },
  {
   "title": "Lesen und Schreiben im Fenster",
   "blocks": [
    {
     "t": "code",
     "code": "public void actionPerformed(ActionEvent e)\n{\n    if (e.getSource() == buchenKnopf)\n    {\n        buchenGeklickt();\n    }\n    if (e.getSource() == leerenKnopf)\n    {\n        leerenGeklickt();\n    }\n}\n\nprivate void buchenGeklickt()\n{\n    int nr = kursAuswahl.getSelectedIndex();\n    try\n    {\n        int teilnehmer = Integer.parseInt(anzahlFeld.getText());\n        double gesamt = teilnehmer * preise[nr];\n        meldung.setText(\"Gebucht: \" + gesamt + \" Euro\");\n    }\n    catch (NumberFormatException ex)\n    {\n        meldung.setText(\"Bitte eine ganze Zahl eingeben.\");\n    }\n}",
     "title": "Was bei einem Klick passiert"
    },
    {
     "t": "ul",
     "items": [
      {
       "e": "`getText()` holt den Text aus dem Feld. Es ist immer Text. Für Zahlen brauchen Sie `Integer.parseInt` und try/catch.",
       "s": "`anzahlFeld.getText()` liefert immer einen **Text** (String). Für die Rechnung braucht man `Integer.parseInt` – und damit wie in E19 try und catch.",
       "f": "getText liefert einen String; Konvertierung und Ausnahmebehandlung bleiben erforderlich."
      },
      {
       "e": "`setText(…)` schreibt Text ins Fenster.",
       "s": "`meldung.setText(…)` schreibt das Ergebnis in die Beschriftung. Das Fenster zeigt es sofort an.",
       "f": "setText aktualisiert die Anzeige."
      },
      {
       "e": "`getSelectedIndex()` gibt die Nummer des gewählten Kurses. Unter derselben Nummer steht der Preis.",
       "s": "`kursAuswahl.getSelectedIndex()` liefert die Nummer des gewählten Eintrags (0, 1 oder 2). Unter derselben Nummer steht in `preise` der Preis.",
       "f": "Der Index der Auswahl verknüpft die parallelen Arrays kurse und preise."
      }
     ]
    },
    {
     "t": "p",
     "x": {
      "e": "Im Code-Fenster erscheint das Fenster unter dem Terminal. Sie können darin klicken und tippen.",
      "s": "Im Code-Fenster von ByteBach erscheint das Fenster nach **▶ Ausführen** unter dem Terminal. Sie können darin auswählen, tippen und klicken – wie in einem echten Programm.",
      "f": "Das Fenster wird im Code-Fenster unter dem Terminal dargestellt und ist bedienbar."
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
   "title": "Welcher Teil ist das?",
   "min": 4,
   "afb": "I",
   "vh": [
    1
   ],
   "x": {
    "e": "Welche Klasse gehört zu welchem Teil des Fensters?",
    "s": "Ordnen Sie jedem Teil des Buchungsfensters die passende Java-Klasse zu.",
    "f": "Ordnen Sie die Komponentenklassen zu."
   },
   "items": [
    {
     "id": "a",
     "type": "dd",
     "lbl": null,
     "q": "Ziehen Sie die Klasse zum passenden Teil.",
     "lay": "pairs",
     "zones": [
      {
       "id": "z0",
       "label": "das Fenster mit dem Titel „Schulungsbuchung“",
       "want": [
        "JFrame"
       ],
       "one": true
      },
      {
       "id": "z1",
       "label": "die Beschriftung „Teilnehmende:“",
       "want": [
        "JLabel"
       ],
       "one": true
      },
      {
       "id": "z2",
       "label": "das Feld, in das man die Zahl tippt",
       "want": [
        "JTextField"
       ],
       "one": true
      },
      {
       "id": "z3",
       "label": "die Liste mit den drei Schulungen",
       "want": [
        "JComboBox"
       ],
       "one": true
      },
      {
       "id": "z4",
       "label": "„Buchen“ und „Leeren“",
       "want": [
        "JButton"
       ],
       "one": true
      }
     ],
     "cards": [
      {
       "id": "c0",
       "x": "JFrame",
       "code": false,
       "why": "JFrame ist das Fenster selbst – mit Titelleiste."
      },
      {
       "id": "c1",
       "x": "JLabel",
       "code": false,
       "why": "Eine Beschriftung zeigt nur Text: JLabel."
      },
      {
       "id": "c2",
       "x": "JTextField",
       "code": false,
       "why": "Eintippen kann man in ein JTextField."
      },
      {
       "id": "c3",
       "x": "JComboBox",
       "code": false,
       "why": "Aus einer Liste wählt man mit JComboBox."
      },
      {
       "id": "c4",
       "x": "JButton",
       "code": false,
       "why": "Schaltflächen zum Anklicken sind JButtons."
      },
      {
       "id": "d0",
       "x": "JOptionPane",
       "code": false,
       "why": "JOptionPane zeigt einzelne Dialogfenster nacheinander (E20). Hier ist alles in einem Fenster."
      }
     ]
    }
   ],
   "solution": [
    {
     "t": "ul",
     "items": [
      "Fenster: JFrame",
      "Beschriftung: JLabel",
      "Eingabefeld: JTextField",
      "Auswahlliste: JComboBox",
      "Schaltflächen: JButton"
     ]
    }
   ],
   "tips": [
    "Fragen Sie bei jedem Teil: Ist es das Fenster selbst, eine Beschriftung, ein Feld zum Tippen, eine Liste oder eine Schaltfläche?",
    "JFrame ist das Fenster, JLabel zeigt Text, JTextField nimmt Eingaben auf, JComboBox ist eine Liste, JButton kann man anklicken.",
    "„Buchen“ und „Leeren“ klickt man an: JButton. Das Feld für die Zahl: JTextField. Und die Liste mit den Schulungen?"
   ]
  },
  {
   "id": "A2",
   "nr": "2",
   "tier": "basis",
   "title": "Was passiert nach dem Klick?",
   "min": 5,
   "afb": "I",
   "vh": [
    1
   ],
   "x": {
    "e": "Bringen Sie die Schritte in die richtige Reihenfolge.",
    "s": "Bringen Sie die Schritte nach einem Klick auf „Buchen“ in die richtige Reihenfolge. Ein Schritt gehört nicht dazu.",
    "f": "Ordnen Sie die Ereigniskette."
   },
   "items": [
    {
     "id": "a",
     "type": "dd",
     "lbl": null,
     "q": "Die Ereigniskette:",
     "lay": "order",
     "zones": [
      {
       "id": "z",
       "label": "Nach dem Klick",
       "want": [
        "Eine Kollegin klickt auf „Buchen“.",
        "Java erzeugt ein Ereignis (ActionEvent) für diese Schaltfläche.",
        "Java ruft beim angemeldeten Zuhörer actionPerformed(e) auf.",
        "e.getSource() == buchenKnopf ist wahr, also läuft buchenGeklickt().",
        "buchenGeklickt() liest mit getText() die Eingabe und rechnet.",
        "meldung.setText(…) zeigt den Preis im Fenster an."
       ],
       "ord": true,
       "ph": "Schritte hierher ziehen"
      }
     ],
     "cards": [
      {
       "id": "p0",
       "x": "Eine Kollegin klickt auf „Buchen“.",
       "code": false
      },
      {
       "id": "p1",
       "x": "Java erzeugt ein Ereignis (ActionEvent) für diese Schaltfläche.",
       "code": false
      },
      {
       "id": "p2",
       "x": "Java ruft beim angemeldeten Zuhörer actionPerformed(e) auf.",
       "code": false
      },
      {
       "id": "p3",
       "x": "e.getSource() == buchenKnopf ist wahr, also läuft buchenGeklickt().",
       "code": false
      },
      {
       "id": "p4",
       "x": "buchenGeklickt() liest mit getText() die Eingabe und rechnet.",
       "code": false
      },
      {
       "id": "p5",
       "x": "meldung.setText(…) zeigt den Preis im Fenster an.",
       "code": false
      },
      {
       "id": "d0",
       "x": "main startet noch einmal von vorn.",
       "code": false,
       "why": "main läuft nur einmal beim Start. Danach reagiert das Programm nur noch auf Ereignisse."
      }
     ]
    }
   ],
   "solution": [
    {
     "t": "ol",
     "items": [
      "Eine Kollegin klickt auf „Buchen“.",
      "Java erzeugt ein Ereignis (ActionEvent) für diese Schaltfläche.",
      "Java ruft beim angemeldeten Zuhörer actionPerformed(e) auf.",
      "e.getSource() == buchenKnopf ist wahr, also läuft buchenGeklickt().",
      "buchenGeklickt() liest mit getText() die Eingabe und rechnet.",
      "meldung.setText(…) zeigt den Preis im Fenster an."
     ]
    }
   ],
   "tips": [
    "Was passiert zuerst, was ganz am Ende? Ein Schritt gehört gar nicht in die Kette.",
    "Am Anfang steht der Klick, am Ende sieht man den Preis im Fenster. Dazwischen: Ereignis, actionPerformed, getSource, buchenGeklickt.",
    "Die Reihenfolge beginnt so: Klick → Ereignis (ActionEvent) → actionPerformed(e) → … Läuft main dabei noch einmal?"
   ]
  },
  {
   "id": "A3",
   "nr": "3",
   "tier": "basis",
   "title": "Der Leeren-Knopf",
   "min": 10,
   "afb": "I",
   "vh": [
    3
   ],
   "pc": true,
   "produkt": true,
   "x": {
    "e": "„Leeren“ macht noch nichts. Schreiben Sie die Methode `leerenGeklickt()`: Feld leer, Meldung leer, erster Kurs gewählt. Probieren Sie es mit **▶ Ausführen** aus.",
    "s": "Im Code-Fenster steht das Buchungsfenster. „Buchen“ funktioniert schon, „Leeren“ noch nicht. Schreiben Sie die Methode `leerenGeklickt()`: Sie leert das Eingabefeld und die Meldung und wählt wieder den ersten Kurs. Probieren Sie das Fenster mit **▶ Ausführen** aus.",
    "f": "Implementieren Sie die Methode leerenGeklickt() und testen Sie das Fenster."
   },
   "items": [
    {
     "id": "c",
     "type": "code",
     "q": "Ihr Fenster:",
     "starter": "import javax.swing.*;\nimport java.awt.GridLayout;\nimport java.awt.event.ActionEvent;\nimport java.awt.event.ActionListener;\n\npublic class Schulungsbuchung implements ActionListener\n{\n    private JFrame fenster;\n    private JComboBox<String> kursAuswahl;\n    private JTextField anzahlFeld;\n    private JButton buchenKnopf;\n    private JButton leerenKnopf;\n    private JLabel meldung;\n\n    private String[] kurse = {\"Excel Grundlagen\", \"Kassensystem Start\", \"Datenschutz kompakt\"};\n    private double[] preise = {340.0, 680.0, 190.0};\n\n    public Schulungsbuchung()\n    {\n        fenster = new JFrame(\"Schulungsbuchung\");\n        fenster.setSize(460, 220);\n        fenster.setLayout(new GridLayout(4, 2, 8, 8));\n        fenster.setDefaultCloseOperation(JFrame.EXIT_ON_CLOSE);\n\n        kursAuswahl = new JComboBox<String>(kurse);\n        anzahlFeld = new JTextField();\n        buchenKnopf = new JButton(\"Buchen\");\n        leerenKnopf = new JButton(\"Leeren\");\n        meldung = new JLabel(\"\");\n\n        fenster.add(new JLabel(\"Schulung:\"));\n        fenster.add(kursAuswahl);\n        fenster.add(new JLabel(\"Teilnehmende:\"));\n        fenster.add(anzahlFeld);\n        fenster.add(buchenKnopf);\n        fenster.add(leerenKnopf);\n        fenster.add(new JLabel(\"Meldung:\"));\n        fenster.add(meldung);\n\n        buchenKnopf.addActionListener(this);\n        leerenKnopf.addActionListener(this);\n        fenster.setVisible(true);\n    }\n\n    public void actionPerformed(ActionEvent e)\n    {\n        if (e.getSource() == buchenKnopf)\n        {\n            buchenGeklickt();\n        }\n        if (e.getSource() == leerenKnopf)\n        {\n            leerenGeklickt();\n        }\n    }\n\n    private void buchenGeklickt()\n    {\n        int nr = kursAuswahl.getSelectedIndex();\n        try\n        {\n            int teilnehmer = Integer.parseInt(anzahlFeld.getText());\n            double gesamt = teilnehmer * preise[nr];\n            meldung.setText(\"Gebucht: \" + gesamt + \" Euro\");\n        }\n        catch (NumberFormatException ex)\n        {\n            meldung.setText(\"Bitte eine ganze Zahl eingeben.\");\n        }\n    }\n\n    private void leerenGeklickt()\n    {\n        // ▼ Ihr Code: Eingabefeld und Meldung leeren, den ersten Kurs auswählen\n    }\n\n    public static void main(String[] args)\n    {\n        new Schulungsbuchung();\n    }\n}",
     "checks": [
      {
       "re": "anzahlFeld\\.setText\\s*\\(\\s*\"\"\\s*\\)",
       "ok": "Eingabefeld geleert",
       "bad": "anzahlFeld.setText(\"\");",
       "tip": {
        "e": "Das Feld für die Anzahl wird noch nicht leer. Setzen Sie seinen Text auf einen leeren Text.",
        "s": "Das Eingabefeld für die Anzahl wird noch nicht geleert. Setzen Sie seinen Text auf einen leeren Text."
       }
      },
      {
       "re": "meldung\\.setText\\s*\\(\\s*\"\"\\s*\\)",
       "ok": "Meldung geleert",
       "bad": "meldung.setText(\"\");",
       "tip": {
        "e": "Die Meldung wird noch nicht leer. Machen Sie es wie beim Eingabefeld.",
        "s": "Die Meldung wird noch nicht geleert. Gehen Sie vor wie beim Eingabefeld."
       }
      },
      {
       "re": "setSelectedIndex\\s*\\(\\s*0\\s*\\)",
       "ok": "erster Kurs gewählt",
       "bad": "kursAuswahl.setSelectedIndex(0);",
       "tip": {
        "e": "Die Liste springt noch nicht auf den ersten Kurs zurück. Der erste Eintrag hat die Nummer 0.",
        "s": "Die Auswahlliste springt noch nicht auf den ersten Kurs zurück. Der erste Eintrag hat die Nummer 0."
       }
      }
     ]
    },
    {
     "id": "d",
     "type": "probe",
     "q": "ByteBach testet Ihr Fenster:",
     "tests": [
      {
       "t": "Nach „Leeren“ ist das Eingabefeld leer.",
       "fenster": [
        {
         "feld": "anzahlFeld",
         "text": "5"
        },
        {
         "klick": "Buchen"
        },
        {
         "klick": "Leeren"
        }
       ],
       "zeigt": {
        "anzahlFeld": "^$"
       }
      },
      {
       "t": "Nach „Leeren“ ist auch die Meldung leer.",
       "fenster": [
        {
         "feld": "anzahlFeld",
         "text": "5"
        },
        {
         "klick": "Buchen"
        },
        {
         "klick": "Leeren"
        }
       ],
       "zeigt": {
        "meldung": "^$"
       }
      },
      {
       "t": "Nach „Leeren“ ist wieder „Excel Grundlagen“ gewählt.",
       "fenster": [
        {
         "wahl": "kursAuswahl",
         "index": 2
        },
        {
         "klick": "Leeren"
        }
       ],
       "zeigt": {
        "kursAuswahl": "^Excel Grundlagen$"
       }
      }
     ]
    }
   ],
   "solution": [
    {
     "t": "code",
     "code": "private void leerenGeklickt()\n{\n    anzahlFeld.setText(\"\");\n    meldung.setText(\"\");\n    kursAuswahl.setSelectedIndex(0);\n}"
    }
   ],
   "tips": [
    "Leeren heißt: Im Feld und in der Meldung steht danach nichts mehr, und die Liste zeigt wieder den ersten Kurs.",
    [
     {
      "t": "p",
      "x": "Das Gerüst:"
     },
     {
      "t": "code",
      "code": "private void leerenGeklickt()\n{\n    anzahlFeld.___(\"\");\n    meldung.___(\"\");\n    kursAuswahl.___(0);\n}"
     }
    ],
    [
     {
      "t": "p",
      "x": "Fast fertig. Es fehlt nur die Auswahl des ersten Kurses:"
     },
     {
      "t": "code",
      "code": "private void leerenGeklickt()\n{\n    anzahlFeld.setText(\"\");\n    meldung.setText(\"\");\n    ___   // erster Kurs: Nummer 0\n}"
     }
    ]
   ]
  },
  {
   "id": "A4",
   "nr": "4",
   "tier": "standard",
   "title": "Wer hört zu?",
   "min": 6,
   "afb": "II",
   "vh": [
    1,
    4
   ],
   "x": {
    "e": "Beantworten Sie die Fragen zum Buchungsfenster.",
    "s": "Untersuchen Sie, wie das Buchungsfenster auf Klicks reagiert.",
    "f": "Analysieren Sie die Ereignisbehandlung."
   },
   "items": [
    {
     "id": "a",
     "type": "mc",
     "lbl": "a",
     "q": "Im Konstruktor fehlt `leerenKnopf.addActionListener(this);`. Was passiert beim Klick auf „Leeren“?",
     "opts": [
      "Nichts. Niemand hört auf diese Schaltfläche.",
      "Java meldet beim Übersetzen einen Fehler.",
      "Das Programm stürzt ab.",
      "Es wird gebucht."
     ],
     "a": [
      0
     ]
    },
    {
     "id": "b",
     "type": "mc",
     "lbl": "b",
     "q": "Was liefert `e.getSource()`?",
     "opts": [
      "die Schaltfläche, die geklickt wurde",
      "die Aufschrift „Buchen“",
      "den Text im Eingabefeld",
      "die Anzahl der Klicks"
     ],
     "a": [
      0
     ]
    },
    {
     "id": "c",
     "type": "mc",
     "lbl": "c",
     "q": "Eine Kollegin bucht Kassensystem Start mit 2 Teilnehmenden. Dann klickt sie „Leeren“ und gleich danach noch einmal „Buchen“. Was steht jetzt in der Meldung?",
     "opts": [
      "Bitte eine ganze Zahl eingeben.",
      "Gebucht: 1360.0 Euro",
      "Gebucht: 0.0 Euro",
      "Nichts, die Meldung bleibt leer."
     ],
     "a": [
      0
     ]
    }
   ],
   "solution": [
    {
     "t": "ul",
     "items": [
      "a) Nichts – der Knopf hat keinen Zuhörer. Java meldet keinen Fehler.",
      "b) die Schaltfläche selbst (ein JButton-Objekt)",
      "c) „Bitte eine ganze Zahl eingeben.“ – das Feld ist leer, `Integer.parseInt(\"\")` wirft eine NumberFormatException, und der catch-Block zeigt den Hinweis."
     ]
    }
   ],
   "tips": [
    "a) Wer ruft actionPerformed auf – und für welche Schaltflächen? b) Denken Sie an die Ereignisquelle. c) Was steht nach „Leeren“ im Eingabefeld?",
    "a) Nur angemeldete Zuhörer bekommen Klicks gemeldet. b) getSource() liefert das Objekt, an dem das Ereignis passiert ist. c) Integer.parseInt(\"\") kann keinen leeren Text umwandeln.",
    "a) Nichts passiert – und Java meldet auch keinen Fehler. b) die Schaltfläche selbst. c) Der catch-Block läuft. Was steht darin?"
   ]
  },
  {
   "id": "A5",
   "nr": "5",
   "tier": "standard",
   "title": "Der Buchen-Knopf",
   "min": 12,
   "afb": "II",
   "vh": [
    3
   ],
   "pc": true,
   "produkt": true,
   "x": {
    "e": "Schreiben Sie `buchenGeklickt()`: Kurs holen, Zahl umwandeln, Preis anzeigen. Fangen Sie Tippfehler ab. Testen Sie mit Kassensystem Start und 2 – und mit „zwei“.",
    "s": "Schreiben Sie die Methode `buchenGeklickt()`: Sie holt die Nummer des gewählten Kurses, wandelt die Teilnehmerzahl in eine Zahl um, berechnet den Gesamtpreis und zeigt ihn in `meldung` an. Bei einem Tippfehler erscheint ein verständlicher Hinweis. Testen Sie mit Kassensystem Start und 2 Teilnehmenden – und einmal mit „zwei“.",
    "f": "Implementieren Sie die Ereignisbehandlung für „Buchen“ mit Konvertierung, Ausnahmebehandlung und Ausgabe."
   },
   "items": [
    {
     "id": "c",
     "type": "code",
     "q": "Ihr Fenster:",
     "starter": "import javax.swing.*;\nimport java.awt.GridLayout;\nimport java.awt.event.ActionEvent;\nimport java.awt.event.ActionListener;\n\npublic class Schulungsbuchung implements ActionListener\n{\n    private JFrame fenster;\n    private JComboBox<String> kursAuswahl;\n    private JTextField anzahlFeld;\n    private JButton buchenKnopf;\n    private JButton leerenKnopf;\n    private JLabel meldung;\n\n    private String[] kurse = {\"Excel Grundlagen\", \"Kassensystem Start\", \"Datenschutz kompakt\"};\n    private double[] preise = {340.0, 680.0, 190.0};\n\n    public Schulungsbuchung()\n    {\n        fenster = new JFrame(\"Schulungsbuchung\");\n        fenster.setSize(460, 220);\n        fenster.setLayout(new GridLayout(4, 2, 8, 8));\n        fenster.setDefaultCloseOperation(JFrame.EXIT_ON_CLOSE);\n\n        kursAuswahl = new JComboBox<String>(kurse);\n        anzahlFeld = new JTextField();\n        buchenKnopf = new JButton(\"Buchen\");\n        leerenKnopf = new JButton(\"Leeren\");\n        meldung = new JLabel(\"\");\n\n        fenster.add(new JLabel(\"Schulung:\"));\n        fenster.add(kursAuswahl);\n        fenster.add(new JLabel(\"Teilnehmende:\"));\n        fenster.add(anzahlFeld);\n        fenster.add(buchenKnopf);\n        fenster.add(leerenKnopf);\n        fenster.add(new JLabel(\"Meldung:\"));\n        fenster.add(meldung);\n\n        buchenKnopf.addActionListener(this);\n        leerenKnopf.addActionListener(this);\n        fenster.setVisible(true);\n    }\n\n    public void actionPerformed(ActionEvent e)\n    {\n        if (e.getSource() == buchenKnopf)\n        {\n            buchenGeklickt();\n        }\n        if (e.getSource() == leerenKnopf)\n        {\n            leerenGeklickt();\n        }\n    }\n\n    private void buchenGeklickt()\n    {\n        // ▼ Ihr Code:\n        // 1. Nummer des gewählten Kurses holen: kursAuswahl.getSelectedIndex()\n        // 2. Den Text aus anzahlFeld in eine ganze Zahl umwandeln (try und catch!)\n        // 3. Den Gesamtpreis berechnen und mit meldung.setText anzeigen\n    }\n\n    private void leerenGeklickt()\n    {\n        anzahlFeld.setText(\"\");\n        meldung.setText(\"\");\n        kursAuswahl.setSelectedIndex(0);\n    }\n\n    public static void main(String[] args)\n    {\n        new Schulungsbuchung();\n    }\n}",
     "checks": [
      {
       "re": "getSelectedIndex\\s*\\(",
       "ok": "gewählten Kurs geholt",
       "bad": "int nr = kursAuswahl.getSelectedIndex();",
       "tip": {
        "e": "Die Nummer des gewählten Kurses wird noch nicht aus der Liste geholt.",
        "s": "Die Nummer des gewählten Kurses wird noch nicht aus der Auswahlliste geholt."
       }
      },
      {
       "re": "Integer\\.parseInt\\s*\\(",
       "ok": "Text in eine Zahl umgewandelt",
       "bad": "Integer.parseInt(anzahlFeld.getText())",
       "tip": {
        "e": "Der Text aus dem Feld wird noch nicht in eine ganze Zahl umgewandelt.",
        "s": "Der Text aus dem Eingabefeld wird noch nicht in eine ganze Zahl umgewandelt."
       }
      },
      {
       "re": "catch\\s*\\(\\s*NumberFormatException",
       "ok": "Tippfehler abgefangen",
       "bad": "catch (NumberFormatException ex)",
       "tip": {
        "e": "Ein Tippfehler bei der Anzahl wird noch nicht abgefangen. Machen Sie es wie in E19 mit try und catch.",
        "s": "Ein Tippfehler bei der Anzahl wird noch nicht abgefangen. Gehen Sie vor wie in E19 mit try und catch."
       }
      },
      {
       "re": "meldung\\.setText\\s*\\(",
       "ok": "Ergebnis angezeigt",
       "bad": "meldung.setText(\"Gebucht: \" + gesamt + \" Euro\");",
       "tip": {
        "e": "Das Ergebnis steht noch nicht in der Meldung.",
        "s": "Das Ergebnis wird noch nicht in der Meldung angezeigt."
       }
      }
     ]
    },
    {
     "id": "d",
     "type": "probe",
     "q": "ByteBach testet Ihr Fenster:",
     "tests": [
      {
       "t": "Kassensystem Start, 2 Teilnehmende: Die Meldung zeigt 1360.0 Euro.",
       "fenster": [
        {
         "wahl": "kursAuswahl",
         "index": 1
        },
        {
         "feld": "anzahlFeld",
         "text": "2"
        },
        {
         "klick": "Buchen"
        }
       ],
       "zeigt": {
        "meldung": "1360\\.0"
       }
      },
      {
       "t": "Excel Grundlagen, 3 Teilnehmende: Die Meldung zeigt 1020.0 Euro.",
       "fenster": [
        {
         "wahl": "kursAuswahl",
         "index": 0
        },
        {
         "feld": "anzahlFeld",
         "text": "3"
        },
        {
         "klick": "Buchen"
        }
       ],
       "zeigt": {
        "meldung": "1020\\.0"
       }
      },
      {
       "t": "Bei „zwei“ stürzt nichts ab, und die Meldung bittet um eine Zahl.",
       "fenster": [
        {
         "feld": "anzahlFeld",
         "text": "zwei"
        },
        {
         "klick": "Buchen"
        }
       ],
       "zeigt": {
        "meldung": "[Zz]ahl"
       }
      }
     ]
    },
    {
     "id": "b",
     "type": "field",
     "lbl": "b",
     "q": "Welcher Betrag erscheint bei Datenschutz kompakt und 4 Teilnehmenden?",
     "num": 760
    }
   ],
   "solution": [
    {
     "t": "code",
     "code": "private void buchenGeklickt()\n{\n    int nr = kursAuswahl.getSelectedIndex();\n    try\n    {\n        int teilnehmer = Integer.parseInt(anzahlFeld.getText());\n        double gesamt = teilnehmer * preise[nr];\n        meldung.setText(\"Gebucht: \" + gesamt + \" Euro\");\n    }\n    catch (NumberFormatException ex)\n    {\n        meldung.setText(\"Bitte eine ganze Zahl eingeben.\");\n    }\n}",
     "title": "buchenGeklickt()"
    },
    {
     "t": "p",
     "x": "b) 4 · 190.0 = 760.0 Euro"
    }
   ],
   "tips": [
    "Drei Schritte: die Nummer des Kurses holen, den Text in eine Zahl umwandeln, den Preis berechnen und anzeigen. Der Tippfehler wird wie in E19 mit try und catch abgefangen.",
    [
     {
      "t": "p",
      "x": "Das Gerüst:"
     },
     {
      "t": "code",
      "code": "int nr = kursAuswahl.___();\ntry\n{\n    int teilnehmer = Integer.parseInt(___);\n    double gesamt = teilnehmer * preise[nr];\n    meldung.setText(___);\n}\ncatch (___ ex)\n{\n    meldung.setText(\"Bitte eine ganze Zahl eingeben.\");\n}"
     }
    ],
    [
     {
      "t": "p",
      "x": "Fast fertig. Es fehlt nur die Anzeige des Ergebnisses:"
     },
     {
      "t": "code",
      "code": "int nr = kursAuswahl.getSelectedIndex();\ntry\n{\n    int teilnehmer = Integer.parseInt(anzahlFeld.getText());\n    double gesamt = teilnehmer * preise[nr];\n    ___   // Gebucht: … Euro\n}\ncatch (NumberFormatException ex)\n{\n    meldung.setText(\"Bitte eine ganze Zahl eingeben.\");\n}"
     }
    ]
   ]
  },
  {
   "id": "A6",
   "nr": "6",
   "tier": "standard",
   "title": "Fehlersuche",
   "min": 6,
   "afb": "II",
   "vh": [
    4
   ],
   "x": {
    "e": "Klicken Sie die falschen Zeilen an.",
    "s": "Ein Kollege hat sein Buchungsfenster selbst geschrieben. Ein Klick auf „Buchen“ funktioniert nicht. Klicken Sie die Zeilen mit Fehlern an.",
    "f": "Identifizieren Sie die vier Fehler."
   },
   "items": [
    {
     "id": "a",
     "type": "bugs",
     "lines": [
      "public class Schulungsbuchung",
      "{",
      "    // … im Konstruktor:",
      "    buchenKnopf.addActionListener();",
      "",
      "    public void actionPerformed(ActionEvent e)",
      "    {",
      "        if (e.getSource() == \"Buchen\")",
      "        {",
      "            int teilnehmer = anzahlFeld.getText();",
      "            meldung.setText(\"Gebucht: \" + teilnehmer * 340.0 + \" Euro\");",
      "        }",
      "    }"
     ],
     "errors": {
      "1": "implements ActionListener fehlt: public class Schulungsbuchung implements ActionListener",
      "4": "Der Zuhörer fehlt: addActionListener(this)",
      "8": "mit der Schaltfläche vergleichen, nicht mit ihrer Aufschrift: e.getSource() == buchenKnopf",
      "10": "getText() liefert Text: Integer.parseInt(anzahlFeld.getText()) – mit try/catch"
     }
    },
    {
     "id": "b",
     "type": "open",
     "lbl": null,
     "q": "Notieren Sie die Korrekturen.",
     "core": false
    }
   ],
   "solution": [
    {
     "t": "ul",
     "items": [
      "Zeile 1: `public class Schulungsbuchung implements ActionListener`",
      "Zeile 4: `buchenKnopf.addActionListener(this);`",
      "Zeile 8: `if (e.getSource() == buchenKnopf)`",
      "Zeile 10: `int teilnehmer = Integer.parseInt(anzahlFeld.getText());` – in try/catch"
     ]
    }
   ],
   "tips": [
    "Prüfen Sie: Kann die Klasse zuhören? Ist der Zuhörer angemeldet? Womit wird verglichen? Welcher Datentyp kommt aus dem Feld?",
    "Es fehlen implements ActionListener und this. getSource() liefert die Schaltfläche, getText() einen Text.",
    "Zeile 1: implements ActionListener. Zeile 4: addActionListener(this). Prüfen Sie Zeile 8 und Zeile 10 selbst."
   ]
  },
  {
   "id": "A7",
   "nr": "7",
   "tier": "experte",
   "title": "Die Tagessumme",
   "min": 10,
   "afb": "III",
   "vh": [
    3,
    5
   ],
   "pc": true,
   "x": {
    "e": "Frau Demir will sehen, wie viel heute gebucht wurde. Ergänzen Sie eine Zeile „Heute gebucht:“ mit einem JLabel `summeAnzeige`. Nach jeder Buchung wird die Summe größer.",
    "s": "Frau Demir möchte sehen, wie viel heute schon gebucht wurde. Ergänzen Sie im Fenster eine fünfte Zeile „Heute gebucht:“ mit einem JLabel `summeAnzeige` und ein Attribut `tagessumme`. Jede gültige Buchung erhöht die Summe. Begründen Sie: Warum muss `tagessumme` ein Attribut sein und keine lokale Variable?",
    "f": "Erweitern Sie die Oberfläche um eine kumulierte Tagessumme und begründen Sie die Wahl eines Attributs."
   },
   "items": [
    {
     "id": "c",
     "type": "code",
     "q": "Ihr Fenster:",
     "starter": "import javax.swing.*;\nimport java.awt.GridLayout;\nimport java.awt.event.ActionEvent;\nimport java.awt.event.ActionListener;\n\npublic class Schulungsbuchung implements ActionListener\n{\n    private JFrame fenster;\n    private JComboBox<String> kursAuswahl;\n    private JTextField anzahlFeld;\n    private JButton buchenKnopf;\n    private JButton leerenKnopf;\n    private JLabel meldung;\n\n    private String[] kurse = {\"Excel Grundlagen\", \"Kassensystem Start\", \"Datenschutz kompakt\"};\n    private double[] preise = {340.0, 680.0, 190.0};\n\n    public Schulungsbuchung()\n    {\n        fenster = new JFrame(\"Schulungsbuchung\");\n        fenster.setSize(460, 220);\n        fenster.setLayout(new GridLayout(4, 2, 8, 8));\n        fenster.setDefaultCloseOperation(JFrame.EXIT_ON_CLOSE);\n\n        kursAuswahl = new JComboBox<String>(kurse);\n        anzahlFeld = new JTextField();\n        buchenKnopf = new JButton(\"Buchen\");\n        leerenKnopf = new JButton(\"Leeren\");\n        meldung = new JLabel(\"\");\n\n        fenster.add(new JLabel(\"Schulung:\"));\n        fenster.add(kursAuswahl);\n        fenster.add(new JLabel(\"Teilnehmende:\"));\n        fenster.add(anzahlFeld);\n        fenster.add(buchenKnopf);\n        fenster.add(leerenKnopf);\n        fenster.add(new JLabel(\"Meldung:\"));\n        fenster.add(meldung);\n\n        buchenKnopf.addActionListener(this);\n        leerenKnopf.addActionListener(this);\n        fenster.setVisible(true);\n    }\n\n    public void actionPerformed(ActionEvent e)\n    {\n        if (e.getSource() == buchenKnopf)\n        {\n            buchenGeklickt();\n        }\n        if (e.getSource() == leerenKnopf)\n        {\n            leerenGeklickt();\n        }\n    }\n\n    private void buchenGeklickt()\n    {\n        int nr = kursAuswahl.getSelectedIndex();\n        try\n        {\n            int teilnehmer = Integer.parseInt(anzahlFeld.getText());\n            double gesamt = teilnehmer * preise[nr];\n            meldung.setText(\"Gebucht: \" + gesamt + \" Euro\");\n        }\n        catch (NumberFormatException ex)\n        {\n            meldung.setText(\"Bitte eine ganze Zahl eingeben.\");\n        }\n    }\n\n    private void leerenGeklickt()\n    {\n        anzahlFeld.setText(\"\");\n        meldung.setText(\"\");\n        kursAuswahl.setSelectedIndex(0);\n    }\n\n    public static void main(String[] args)\n    {\n        new Schulungsbuchung();\n    }\n}",
     "checks": [
      {
       "re": "private\\s+double\\s+tagessumme",
       "ok": "Attribut tagessumme",
       "bad": "private double tagessumme = 0;",
       "tip": {
        "e": "Das Attribut tagessumme fehlt. Es ist privat. Es speichert eine Kommazahl und beginnt bei 0.",
        "s": "Das Attribut tagessumme fehlt. Es ist privat, speichert eine Kommazahl und beginnt bei 0."
       }
      },
      {
       "re": "summeAnzeige\\s*=\\s*new\\s+JLabel",
       "ok": "JLabel summeAnzeige",
       "bad": "summeAnzeige = new JLabel(\"0.0 Euro\");",
       "tip": {
        "e": "Das JLabel summeAnzeige wird noch nicht erzeugt.",
        "s": "Das JLabel summeAnzeige wird noch nicht erzeugt. Am Anfang zeigt es 0.0 Euro."
       }
      },
      {
       "re": "GridLayout\\s*\\(\\s*5",
       "ok": "fünf Zeilen im Raster",
       "bad": "new GridLayout(5, 2, 8, 8)",
       "tip": {
        "e": "Das Raster hat noch keine fünf Zeilen. Für die neue Zeile braucht es eine Zeile mehr.",
        "s": "Das Raster hat noch keine fünf Zeilen. Für die neue Zeile braucht das GridLayout eine Zeile mehr."
       }
      }
     ]
    },
    {
     "id": "d",
     "type": "probe",
     "q": "ByteBach testet Ihr Fenster:",
     "tests": [
      {
       "t": "2 × Kassensystem Start, dann 1 × Datenschutz kompakt: „Heute gebucht“ zeigt 1550.0 Euro.",
       "fenster": [
        {
         "wahl": "kursAuswahl",
         "index": 1
        },
        {
         "feld": "anzahlFeld",
         "text": "2"
        },
        {
         "klick": "Buchen"
        },
        {
         "wahl": "kursAuswahl",
         "index": 2
        },
        {
         "feld": "anzahlFeld",
         "text": "1"
        },
        {
         "klick": "Buchen"
        }
       ],
       "zeigt": {
        "summeAnzeige": "1550\\.0"
       }
      },
      {
       "t": "Eine falsche Eingabe ändert die Tagessumme nicht.",
       "fenster": [
        {
         "wahl": "kursAuswahl",
         "index": 1
        },
        {
         "feld": "anzahlFeld",
         "text": "2"
        },
        {
         "klick": "Buchen"
        },
        {
         "feld": "anzahlFeld",
         "text": "zwei"
        },
        {
         "klick": "Buchen"
        }
       ],
       "zeigt": {
        "summeAnzeige": "^1360\\.0"
       }
      }
     ]
    },
    {
     "id": "b",
     "type": "open",
     "lbl": "b",
     "q": "Warum muss `tagessumme` ein Attribut sein?"
    }
   ],
   "solution": [
    {
     "t": "code",
     "code": "import javax.swing.*;\nimport java.awt.GridLayout;\nimport java.awt.event.ActionEvent;\nimport java.awt.event.ActionListener;\n\npublic class Schulungsbuchung implements ActionListener\n{\n    private JFrame fenster;\n    private JComboBox<String> kursAuswahl;\n    private JTextField anzahlFeld;\n    private JButton buchenKnopf;\n    private JButton leerenKnopf;\n    private JLabel meldung;\n    private JLabel summeAnzeige;\n    private double tagessumme = 0;\n\n    private String[] kurse = {\"Excel Grundlagen\", \"Kassensystem Start\", \"Datenschutz kompakt\"};\n    private double[] preise = {340.0, 680.0, 190.0};\n\n    public Schulungsbuchung()\n    {\n        fenster = new JFrame(\"Schulungsbuchung\");\n        fenster.setSize(460, 220);\n        fenster.setLayout(new GridLayout(5, 2, 8, 8));\n        fenster.setDefaultCloseOperation(JFrame.EXIT_ON_CLOSE);\n\n        kursAuswahl = new JComboBox<String>(kurse);\n        anzahlFeld = new JTextField();\n        buchenKnopf = new JButton(\"Buchen\");\n        leerenKnopf = new JButton(\"Leeren\");\n        meldung = new JLabel(\"\");\n        summeAnzeige = new JLabel(\"0.0 Euro\");\n\n        fenster.add(new JLabel(\"Schulung:\"));\n        fenster.add(kursAuswahl);\n        fenster.add(new JLabel(\"Teilnehmende:\"));\n        fenster.add(anzahlFeld);\n        fenster.add(buchenKnopf);\n        fenster.add(leerenKnopf);\n        fenster.add(new JLabel(\"Meldung:\"));\n        fenster.add(meldung);\n        fenster.add(new JLabel(\"Heute gebucht:\"));\n        fenster.add(summeAnzeige);\n\n        buchenKnopf.addActionListener(this);\n        leerenKnopf.addActionListener(this);\n        fenster.setVisible(true);\n    }\n\n    public void actionPerformed(ActionEvent e)\n    {\n        if (e.getSource() == buchenKnopf)\n        {\n            buchenGeklickt();\n        }\n        if (e.getSource() == leerenKnopf)\n        {\n            leerenGeklickt();\n        }\n    }\n\n    private void buchenGeklickt()\n    {\n        int nr = kursAuswahl.getSelectedIndex();\n        try\n        {\n            int teilnehmer = Integer.parseInt(anzahlFeld.getText());\n            double gesamt = teilnehmer * preise[nr];\n            meldung.setText(\"Gebucht: \" + gesamt + \" Euro\");\n            tagessumme = tagessumme + gesamt;\n            summeAnzeige.setText(tagessumme + \" Euro\");\n        }\n        catch (NumberFormatException ex)\n        {\n            meldung.setText(\"Bitte eine ganze Zahl eingeben.\");\n        }\n    }\n\n    private void leerenGeklickt()\n    {\n        anzahlFeld.setText(\"\");\n        meldung.setText(\"\");\n        kursAuswahl.setSelectedIndex(0);\n    }\n\n    public static void main(String[] args)\n    {\n        new Schulungsbuchung();\n    }\n}",
     "title": "Schulungsbuchung.java mit Tagessumme"
    },
    {
     "t": "p",
     "x": "b) Eine lokale Variable entsteht bei jedem Aufruf von `buchenGeklickt()` neu und ist danach weg. Das Attribut gehört zum Fenster-Objekt und behält seinen Wert zwischen den Klicks."
    }
   ],
   "tips": [
    "Sie brauchen drei Dinge: ein Attribut für die Summe, eine neue Zeile im Fenster und eine Zeile in buchenGeklickt(), die die Summe erhöht und anzeigt.",
    [
     {
      "t": "p",
      "x": "Das Gerüst:"
     },
     {
      "t": "code",
      "code": "private double tagessumme = 0;\nprivate JLabel summeAnzeige;\n// im Konstruktor: GridLayout(5, 2, 8, 8), summeAnzeige erzeugen, zwei Teile hinzufügen\n// in buchenGeklickt() nach der Meldung:\ntagessumme = ___;\nsummeAnzeige.setText(___);"
     }
    ],
    [
     {
      "t": "p",
      "x": "Fast fertig. Es fehlt nur die neue Zeile im Fenster:"
     },
     {
      "t": "code",
      "code": "summeAnzeige = new JLabel(\"0.0 Euro\");\n// …\nfenster.add(meldung);\n___   // Beschriftung „Heute gebucht:“\n___   // summeAnzeige"
     }
    ]
   ]
  },
  {
   "id": "A8",
   "nr": "8",
   "tier": "experte",
   "title": "Dialoge oder Fenster?",
   "min": 5,
   "afb": "III",
   "vh": [
    5
   ],
   "x": {
    "e": "Was ist besser für Frau Demirs Team: die Dialoge aus E20 oder das Fenster von heute? Begründen Sie. Wann passen Dialoge besser?",
    "s": "Bewerten Sie die Dialogfolge aus E20 und das Fenster mit Schaltflächen für Frau Demirs Team. Nennen Sie auch eine Situation, in der eine Dialogfolge besser passt.",
    "f": "Bewerten Sie Dialogfolge und ereignisgesteuerte Oberfläche und grenzen Sie Einsatzbereiche ab."
   },
   "items": [
    {
     "id": "a",
     "type": "open",
     "lbl": null,
     "q": "Ihre Bewertung:"
    }
   ],
   "solution": [
    {
     "t": "p",
     "x": "Fenster mit Schaltflächen: bleibt offen, viele Buchungen hintereinander, Eingaben lassen sich vor dem Klick korrigieren, die Kollegin bestimmt die Reihenfolge. Dialogfolge: einfacher zu programmieren und passend, wenn ein fester Ablauf nötig ist, zum Beispiel ein Assistent, der Schritt für Schritt durch eine Einrichtung führt. Für das Team ist das Fenster besser."
    }
   ],
   "tips": [
    "Vergleichen Sie: Wer bestimmt die Reihenfolge? Was passiert nach einer Buchung? Wie leicht ist es, sich zu korrigieren?",
    "Fenster: bleibt offen, Eingaben lassen sich vor dem Klick ändern. Dialogfolge: fester Ablauf, einfacher zu programmieren.",
    "Für das Team spricht viel für das Fenster. Überlegen Sie: Wo ist ein fester Ablauf Schritt für Schritt sinnvoll – zum Beispiel beim Einrichten eines Programms?"
   ]
  }
 ],
 "quiz": [
  {
   "type": "mc",
   "q": "Was löst ein Klick auf eine Schaltfläche aus?",
   "opts": [
    "Java ruft beim angemeldeten ActionListener actionPerformed(e) auf.",
    "Das Programm startet neu.",
    "main wird noch einmal ausgeführt.",
    "Nichts, man muss Enter drücken."
   ],
   "a": [
    0
   ],
   "expl": "Ereignis → actionPerformed."
  },
  {
   "type": "mc",
   "q": "Wozu dient `e.getSource()`?",
   "opts": [
    "Es liefert die Schaltfläche, die geklickt wurde.",
    "Es liefert den Text im Eingabefeld.",
    "Es schließt das Fenster.",
    "Es zählt die Klicks."
   ],
   "a": [
    0
   ],
   "expl": "Ereignisquelle."
  },
  {
   "type": "mc",
   "q": "Was liefert `anzahlFeld.getText()`?",
   "opts": [
    "immer einen Text (String)",
    "eine ganze Zahl",
    "true oder false",
    "die Schaltfläche"
   ],
   "a": [
    0
   ],
   "expl": "Für Zahlen: Integer.parseInt."
  },
  {
   "type": "mc",
   "q": "Ein Klick auf „Leeren“ bewirkt nichts, Java meldet keinen Fehler. Was fehlt wahrscheinlich?",
   "opts": [
    "leerenKnopf.addActionListener(this);",
    "fenster.setVisible(true);",
    "import java.util.Scanner;",
    "ein return"
   ],
   "a": [
    0
   ],
   "expl": "Ohne Zuhörer keine Reaktion."
  }
 ],
 "reflexion": {
  "q": "Erklären Sie Frau Demir in zwei Sätzen, was sich gegenüber den Dialogfenstern aus E20 ändert.",
  "a": "Vorher hat das Programm die Reihenfolge bestimmt und war nach jeder Buchung zu Ende. Jetzt bleibt das Fenster offen: Ihr Team klickt, wann es will, und das Programm reagiert auf jeden Klick."
 },
 "eigen": true
};
