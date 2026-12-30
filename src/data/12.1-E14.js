/* 12.1-E14 (erzeugt mit tools/reihen/r4.js) */
window.CONTENT = window.CONTENT || {};
window.CONTENT["12.1-E14"] = {
 "situation": "Eine neue Kollegin will verstehen, was bei auslagern(2001, 5) passiert.",
 "ziel": {
  "e": "Am Ende der Lerneinheit können Sie ein Sequenzdiagramm lesen und einen einfachen Ablauf selbst aufzeichnen.",
  "s": "Am Ende der Lerneinheit können Sie Abläufe zwischen Objekten als UML-Sequenzdiagramm lesen, zeichnen und mit dem Code vergleichen."
 },
 "ichkann": [
  "Ich kann Lebenslinie, Aufruf und Rückgabe in einem [[Sequenzdiagramm]] erkennen.",
  "Ich kann zu einem Methodenaufruf die Pfeile in der richtigen Reihenfolge angeben.",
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
   "q": "Welche Methode ruft `auslagern(int artikelnr, int menge)` im Lager zuerst auf?",
   "opts": [
    "suche(artikelnr)",
    "gesamtBestand()",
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
   "q": "Frau Yıldız ist neu im Team. Sie fragt: „Wer redet hier eigentlich mit wem?“ Wie könnte man ihr das ohne Code zeigen?"
  }
 ],
 "einstiegLsg": [
  {
   "t": "ul",
   "items": [
    "a) suche(artikelnr)",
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
      "s": "Das **Klassendiagramm** zeigt den Bauplan: Welche Klassen gibt es, und wie hängen sie zusammen? Das **Sequenzdiagramm** zeigt den Ablauf: Welches Objekt ruft wann welche Methode bei welchem anderen Objekt auf?",
      "f": "Das **Klassendiagramm** zeigt den Bauplan: Welche Klassen gibt es, und wie hängen sie zusammen? Das **Sequenzdiagramm** zeigt den Ablauf: Welches Objekt ruft wann welche Methode bei welchem anderen Objekt auf?"
     }
    },
    {
     "t": "seq",
     "objs": [
      "main",
      "lager : Lager",
      "a : Artikel"
     ],
     "msgs": [
      {
       "a": 0,
       "b": 1,
       "m": "auslagern(2001, 5)"
      },
      {
       "a": 1,
       "b": 1,
       "m": "suche(2001)"
      },
      {
       "a": 1,
       "b": 2,
       "m": "getArtikelnr()"
      },
      {
       "a": 2,
       "b": 1,
       "m": "2001",
       "ret": true
      },
      {
       "a": 1,
       "b": 2,
       "m": "auslagern(5)"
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
     "cap": "Was passiert bei lager.auslagern(2001, 5)? (vereinfacht: nur der gefundene Artikel)"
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
       "Lebenslinie: Die Zeit läuft nach unten."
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
    },
    {
     "t": "anim",
     "kind": "mal",
     "title": "Wer schickt wem eine Nachricht?",
     "szene": "<svg viewBox=\"0 0 1920 1080\" role=\"img\" aria-label=\"Drei Personen stehen im Büro nebeneinander und schicken sich nacheinander Briefe. Am Ende bleibt das Sequenzdiagramm übrig.\"><g class=\"ma-bild\"><image href=\"img/IMG-12.1-E14-01.webp\" width=\"1920\" height=\"1080\"/><image href=\"img/mal/12.1-E14-flicken0.webp\" x=\"472\" y=\"307\" width=\"397\" height=\"173\"/><image href=\"img/mal/12.1-E14-flicken1.webp\" x=\"1036\" y=\"330\" width=\"420\" height=\"164\"/><image href=\"img/mal/12.1-E14-flicken2.webp\" x=\"819\" y=\"416\" width=\"49\" height=\"35\"/><image href=\"img/mal/12.1-E14-flicken3.webp\" x=\"604\" y=\"473\" width=\"25\" height=\"16\"/><image href=\"img/mal/12.1-E14-flicken4.webp\" x=\"992\" y=\"630\" width=\"527\" height=\"176\"/><image href=\"img/mal/12.1-E14-flicken5.webp\" x=\"1095\" y=\"642\" width=\"41\" height=\"34\"/><image href=\"img/mal/12.1-E14-flicken6.webp\" x=\"1048\" y=\"651\" width=\"21\" height=\"23\"/><image href=\"img/mal/12.1-E14-flicken7.webp\" x=\"1474\" y=\"722\" width=\"22\" height=\"24\"/><image href=\"img/mal/12.1-E14-flicken8.webp\" x=\"451\" y=\"746\" width=\"481\" height=\"148\"/></g><rect class=\"ma-glut\" data-k=\"gm1\" data-h x=\"361\" y=\"554\" width=\"46\" height=\"207\" rx=\"9\"/><rect class=\"ma-glut\" data-k=\"gl1\" data-h x=\"937\" y=\"486\" width=\"46\" height=\"175\" rx=\"9\"/><rect class=\"ma-glut\" data-k=\"ga1\" data-h x=\"1517\" y=\"554\" width=\"46\" height=\"233\" rx=\"9\"/><rect class=\"ma-glut\" data-k=\"gl2\" data-h x=\"937\" y=\"703\" width=\"46\" height=\"173\" rx=\"9\"/><rect class=\"ma-glut\" data-k=\"gm2\" data-h x=\"361\" y=\"767\" width=\"46\" height=\"175\" rx=\"9\"/><g data-k=\"pf0\" data-h><mask id=\"ma-e14-0\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"1920\" height=\"1080\"><path class=\"ma-zug\" pathLength=\"1\" d=\"M480 470Q622 384 858 370\"/></mask><g mask=\"url(#ma-e14-0)\"><path class=\"ma-pf\" d=\"M480 470Q622 384 858 370\"/></g><path class=\"ma-pf ma-sp\" d=\"M836 354L860 370L838 387\"/></g><g class=\"ma-s\" data-k=\"t0\" data-h><rect x=\"481.5\" y=\"264.5\" width=\"361\" height=\"63\" rx=\"12\"/><text x=\"662\" y=\"298\" font-size=\"36\">gesamtBestand()</text></g><g data-k=\"pf1\" data-h><mask id=\"ma-e14-1\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"1920\" height=\"1080\"><path class=\"ma-zug\" pathLength=\"1\" d=\"M1046 385Q1280 376 1446 465\"/></mask><g mask=\"url(#ma-e14-1)\"><path class=\"ma-pf\" d=\"M1046 385Q1280 376 1446 465\"/></g><path class=\"ma-pf ma-sp\" d=\"M1433 440L1447 466L1417 467\"/></g><g class=\"ma-s\" data-k=\"t1\" data-h><rect x=\"1114\" y=\"286.5\" width=\"296\" height=\"63\" rx=\"12\"/><text x=\"1262\" y=\"320\" font-size=\"36\">getBestand()</text></g><g data-k=\"pf2\" data-h><mask id=\"ma-e14-2\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"1920\" height=\"1080\"><path class=\"ma-zug\" pathLength=\"1\" d=\"M1506 645Q1300 744 1004 750\"/></mask><g mask=\"url(#ma-e14-2)\"><path class=\"ma-pf\" d=\"M1506 645Q1300 744 1004 750\" stroke-dasharray=\"19 15\"/></g><path class=\"ma-pf ma-sp\" d=\"M1026 733L1002 750L1027 765\"/></g><g class=\"ma-s\" data-k=\"t2\" data-h><rect x=\"1233\" y=\"632.5\" width=\"58\" height=\"63\" rx=\"12\"/><text x=\"1262\" y=\"666\" font-size=\"36\">8</text></g><g data-k=\"pf3\" data-h><mask id=\"ma-e14-3\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"1920\" height=\"1080\"><path class=\"ma-zug\" pathLength=\"1\" d=\"M922 780Q730 850 472 844\"/></mask><g mask=\"url(#ma-e14-3)\"><path class=\"ma-pf\" d=\"M922 780Q730 850 472 844\" stroke-dasharray=\"19 15\"/></g><path class=\"ma-pf ma-sp\" d=\"M494 828L470 843L495 859\"/></g><g class=\"ma-s\" data-k=\"t3\" data-h><rect x=\"661\" y=\"732.5\" width=\"58\" height=\"63\" rx=\"12\"/><text x=\"690\" y=\"766\" font-size=\"36\">8</text></g><g data-k=\"plan\" data-h><path class=\"ma-pf\" style=\"stroke-width:5\" stroke-dasharray=\"18 14\" d=\"M384 201V1060\"/><path class=\"ma-pf\" style=\"stroke-width:5\" stroke-dasharray=\"18 14\" d=\"M960 166V1060\"/><path class=\"ma-pf\" style=\"stroke-width:5\" stroke-dasharray=\"18 14\" d=\"M1540 226V1060\"/><rect x=\"367\" y=\"380\" width=\"34\" height=\"560\" rx=\"4\" style=\"fill:#fff1a8;stroke:#2b3680;stroke-width:5\"/><rect x=\"943\" y=\"430\" width=\"34\" height=\"460\" rx=\"4\" style=\"fill:#fff1a8;stroke:#2b3680;stroke-width:5\"/><rect x=\"1523\" y=\"550\" width=\"34\" height=\"180\" rx=\"4\" style=\"fill:#fff1a8;stroke:#2b3680;stroke-width:5\"/><path class=\"ma-pf\" d=\"M406 430H936\"/><path class=\"ma-pf\" d=\"M912 413L936 430L912 447\"/><g class=\"ma-s\"><rect x=\"490.5\" y=\"346.5\" width=\"361\" height=\"63\" rx=\"12\"/><text x=\"671\" y=\"380\" font-size=\"36\">gesamtBestand()</text></g><path class=\"ma-pf\" d=\"M982 550H1516\"/><path class=\"ma-pf\" d=\"M1492 533L1516 550L1492 567\"/><g class=\"ma-s\"><rect x=\"1101\" y=\"466.5\" width=\"296\" height=\"63\" rx=\"12\"/><text x=\"1249\" y=\"500\" font-size=\"36\">getBestand()</text></g><path class=\"ma-pf\" d=\"M1518 730H984\" stroke-dasharray=\"19 15\"/><path class=\"ma-pf\" d=\"M1008 713L984 730L1008 747\"/><g class=\"ma-s\"><rect x=\"1222\" y=\"646.5\" width=\"58\" height=\"63\" rx=\"12\"/><text x=\"1251\" y=\"680\" font-size=\"36\">8</text></g><path class=\"ma-pf\" d=\"M938 890H408\" stroke-dasharray=\"19 15\"/><path class=\"ma-pf\" d=\"M432 873L408 890L432 907\"/><g class=\"ma-s\"><rect x=\"644\" y=\"806.5\" width=\"58\" height=\"63\" rx=\"12\"/><text x=\"673\" y=\"840\" font-size=\"36\">8</text></g></g><g class=\"ma-s\" data-k=\"n0\"><rect x=\"316\" y=\"130\" width=\"136\" height=\"70\" rx=\"12\"/><text x=\"384\" y=\"167\" font-size=\"40\">main</text></g><g class=\"ma-s\" data-k=\"n1\"><rect x=\"783.5\" y=\"95\" width=\"353\" height=\"70\" rx=\"12\"/><text x=\"960\" y=\"132\" font-size=\"40\">lager : Lager</text></g><g class=\"ma-s\" data-k=\"n2\"><rect x=\"1387.5\" y=\"155\" width=\"305\" height=\"70\" rx=\"12\"/><text x=\"1540\" y=\"192\" font-size=\"40\">a : Artikel</text></g><g data-s=\"b1\" data-c=\"676 391.5\"><g class=\"ma-fl\" style=\"transform-origin:609px 400px\"><image href=\"img/mal/12.1-E14-f1.webp\" x=\"560\" y=\"361\" width=\"57\" height=\"46\"/></g><image href=\"img/mal/12.1-E14-b1.webp\" x=\"607\" y=\"337\" width=\"138\" height=\"109\"/></g><g data-s=\"b2\" data-c=\"1267.5 412.5\"><g class=\"ma-fl\" style=\"transform-origin:1212px 385px\"><image href=\"img/mal/12.1-E14-f2.webp\" x=\"1172\" y=\"337\" width=\"45\" height=\"62\"/></g><image href=\"img/mal/12.1-E14-b2.webp\" x=\"1196\" y=\"355\" width=\"143\" height=\"115\"/></g><g data-s=\"b3\" data-c=\"1249.5 720\"><g class=\"ma-fl\" style=\"transform-origin:1309px 695px\"><image href=\"img/mal/12.1-E14-f3.webp\" x=\"1305\" y=\"649\" width=\"42\" height=\"60\"/></g><image href=\"img/mal/12.1-E14-b3.webp\" x=\"1180\" y=\"665\" width=\"139\" height=\"110\"/></g><g data-s=\"b4\" data-c=\"661.5 832.5\"><g class=\"ma-fl\" style=\"transform-origin:722px 810px\"><image href=\"img/mal/12.1-E14-f4.webp\" x=\"716\" y=\"762\" width=\"45\" height=\"60\"/></g><image href=\"img/mal/12.1-E14-b4.webp\" x=\"592\" y=\"779\" width=\"139\" height=\"107\"/></g></svg>",
     "steps": [
      {
       "x": "Drei Beteiligte arbeiten zusammen: `main`, das Objekt `lager` und der Artikel `a`. Zur Vereinfachung liegt nur ein Artikel im Lager."
      },
      {
       "x": "`main` möchte den gesamten Bestand wissen und ruft bei `lager` die Methode `gesamtBestand()` auf.",
       "an": [
        "pf0",
        "t0",
        "gm1",
        "gl1"
       ],
       "f": {
        "n1": "w"
       },
       "ort": {
        "b1": [
         960,
         570,
         0.4,
         0,
         0
        ]
       },
       "flug": [
        {
         "w": "b1",
         "ueber": [
          [
           600,
           400
          ],
          [
           760,
           335
          ],
          [
           880,
           400
          ]
         ],
         "blitz": 1,
         "bogen": 1.15,
         "dreh": 6,
         "dauer": 2300
        }
       ],
       "treff": 0.75
      },
      {
       "x": "`lager` kennt die Zahl nicht selbst. Es fragt beim Artikel nach: `getBestand()`.",
       "an": [
        "pf0",
        "t0",
        "pf1",
        "t1",
        "gl1",
        "ga1"
       ],
       "f": {
        "n2": "w"
       },
       "ort": {
        "b2": [
         1540,
         650,
         0.4,
         0,
         0
        ]
       },
       "flug": [
        {
         "w": "b2",
         "ueber": [
          [
           1230,
           375
          ],
          [
           1420,
           420
          ],
          [
           1510,
           540
          ]
         ],
         "blitz": 1,
         "bogen": 1.15,
         "dreh": 6,
         "dauer": 2300
        }
       ],
       "treff": 0.75
      },
      {
       "x": "Der Artikel kennt seinen Bestand. Die 8 geht als **Rückgabe** an `lager`. Der Pfeil ist gestrichelt.",
       "an": [
        "pf0",
        "t0",
        "pf1",
        "t1",
        "pf2",
        "t2",
        "gl2"
       ],
       "f": {
        "n1": "w"
       },
       "ort": {
        "b3": [
         960,
         785,
         0.4,
         0,
         0
        ]
       },
       "flug": [
        {
         "w": "b3",
         "ueber": [
          [
           1330,
           735
          ],
          [
           1120,
           765
          ]
         ],
         "blitz": 1,
         "bogen": 1.15,
         "dreh": 6,
         "dauer": 2300
        }
       ],
       "treff": 0.75
      },
      {
       "x": "`lager` gibt die 8 an `main` zurück. Jetzt hat `main` die Antwort.",
       "an": [
        "pf0",
        "t0",
        "pf1",
        "t1",
        "pf2",
        "t2",
        "pf3",
        "t3",
        "gm2"
       ],
       "f": {
        "n0": "w"
       },
       "ort": {
        "b4": [
         384,
         850,
         0.4,
         0,
         0
        ]
       },
       "flug": [
        {
         "w": "b4",
         "ueber": [
          [
           780,
           850
          ],
          [
           560,
           855
          ]
         ],
         "blitz": 1,
         "bogen": 1.15,
         "dreh": 6,
         "dauer": 2300
        }
       ],
       "treff": 0.75
      },
      {
       "x": "Ohne die Personen bleibt das **Sequenzdiagramm** übrig: Die Zeit läuft nach unten, Aufrufe sind durchgezogen, Rückgaben gestrichelt.",
       "an": [
        "plan"
       ],
       "blass": 1
      }
     ],
     "start": {
      "b1": [
       622,
       500,
       0.5,
       0,
       0
      ],
      "b2": [
       1200,
       480,
       0.5,
       0,
       0
      ],
      "b3": [
       1540,
       660,
       0.5,
       0,
       0
      ],
      "b4": [
       960,
       790,
       0.5,
       0,
       0
      ]
     },
     "quiz": {
      "3": {
       "q": "An wen geht die Antwort des Artikels?",
       "opts": [
        "direkt an main",
        "an lager"
       ],
       "ok": 1,
       "why": "Eine Rückgabe geht immer an den, der die Methode aufgerufen hat. Das war lager."
      }
     }
    }
   ]
  },
  {
   "title": "Vom Code zum Diagramm",
   "blocks": [
    {
     "t": "code",
     "code": "public void auslagern(int artikelnr, int menge)\n{\n    Artikel a = suche(artikelnr);\n    if (a != null)\n    {\n        a.auslagern(menge);\n    }\n    …\n}",
     "title": "in Lager"
    },
    {
     "t": "ol",
     "items": [
      {
       "e": "Objekte oben nebeneinander aufschreiben.",
       "s": "Beteiligte Objekte oben nebeneinander notieren – zuerst der Aufrufer.",
       "f": "Beteiligte Objekte oben nebeneinander notieren – zuerst der Aufrufer."
      },
      {
       "e": "Jeden Aufruf als Pfeil eintragen, von oben nach unten.",
       "s": "Jeden Methodenaufruf als Pfeil vom Aufrufer zum Empfänger eintragen – in der Reihenfolge der Ausführung.",
       "f": "Jeden Methodenaufruf als Pfeil vom Aufrufer zum Empfänger eintragen – in der Reihenfolge der Ausführung."
      },
      {
       "e": "Rückgaben gestrichelt zurück.",
       "s": "Rückgaben als gestrichelte Pfeile zurück, mit dem Wert.",
       "f": "Rückgaben als gestrichelte Pfeile zurück, mit dem Wert."
      }
     ]
    },
    {
     "t": "box",
     "kind": "merke",
     "x": {
      "e": "Klassendiagramm = Bauplan. Sequenzdiagramm = Ablauf.",
      "s": "Klassendiagramm = **wer** es gibt (Struktur). Sequenzdiagramm = **wer wann mit wem** redet (Ablauf).",
      "f": "Klassendiagramm = **wer** es gibt (Struktur). Sequenzdiagramm = **wer wann mit wem** redet (Ablauf)."
     }
    },
    {
     "t": "anim",
     "kind": "bild",
     "title": "Aus Aufrufen werden Pfeile",
     "szene": "<div class=\"ba-2 ba-sq\"><div class=\"ba-sp2\"><div><p class=\"ba-t w\">In main</p><div class=\"ba-b\"><div class=\"ba-z\" data-z=\"c1\">lager.auslagern(2001, 5);</div></div></div>\n<div><p class=\"ba-t p\">In der Klasse Lager</p><div class=\"ba-sp2\"><div class=\"ba-b\" data-m=\"la\"><div class=\"ba-z\" data-z=\"c2\">public void auslagern(int artikelnr, int menge)</div><div class=\"ba-z i1\" data-z=\"c3\">Artikel a = suche(artikelnr);</div><div class=\"ba-z i1\" data-z=\"c4\">if (a != null)</div><div class=\"ba-z i2\" data-z=\"c5\">a.auslagern(menge);</div></div><div class=\"ba-b\" data-m=\"su\"><div class=\"ba-z\" data-z=\"c6\">public Artikel suche(int artikelnr)</div><div class=\"ba-z i1\" data-z=\"c7\">if (a.getArtikelnr() == artikelnr)</div><div class=\"ba-z i2\" data-z=\"c8\">return a;</div></div></div></div>\n<div><p class=\"ba-t p\">In der Klasse Artikel</p><div class=\"ba-b\" data-m=\"ar\"><div class=\"ba-z\" data-z=\"c9\">public void auslagern(int menge)</div><div class=\"ba-z i1\" data-z=\"c10\">bestand = bestand - menge;</div></div></div></div>\n<div><p class=\"ba-t\">Sequenzdiagramm (nur der gefundene Artikel)</p><div class=\"ba-kopf\"><span class=\"k\" data-k=\"h0\">main</span><span class=\"k\" data-k=\"h1\">lager : Lager</span><span class=\"k\" data-k=\"h2\">a : Artikel</span></div><div class=\"ba-seq\"><div class=\"ba-mz\"><div class=\"ba-ms\" data-k=\"s1\" data-h=\"r\" style=\"left:16.67%;width:33.33%\"><b>auslagern(2001, 5)</b></div></div><div class=\"ba-mz\"><div class=\"ba-ms se\" data-k=\"s2\" data-h=\"r\" style=\"left:50.00%;width:50%\"><b>suche(2001)</b></div></div><div class=\"ba-mz\"><div class=\"ba-ms\" data-k=\"s3\" data-h=\"r\" style=\"left:50.00%;width:33.33%\"><b>getArtikelnr()</b></div></div><div class=\"ba-mz\"><div class=\"ba-ms rk li\" data-k=\"s4\" data-h=\"l\" style=\"left:50.00%;width:33.33%\"><b>2001</b></div></div><div class=\"ba-mz\"><div class=\"ba-ms\" data-k=\"s5\" data-h=\"r\" style=\"left:50.00%;width:33.33%\"><b>auslagern(5)</b></div></div><div class=\"ba-mz\"><div class=\"ba-ms rk li\" data-k=\"s6\" data-h=\"l\" style=\"left:50.00%;width:33.33%\"></div></div><div class=\"ba-mz\"><div class=\"ba-ms rk li\" data-k=\"s7\" data-h=\"l\" style=\"left:16.67%;width:33.33%\"></div></div></div>\n<div class=\"ba-o\"><p>bestand von a = <span class=\"k\" data-k=\"be\">8</span></p></div></div></div>",
     "steps": [
      {
       "x": "Links steht der Code, rechts entsteht das Sequenzdiagramm. Jeder Aufruf wird ein Pfeil. Die Zeit läuft von oben nach unten."
      },
      {
       "x": "main ruft beim Objekt lager die Methode `auslagern` auf. Der erste Pfeil geht von main zu lager.",
       "z": [
        "c1",
        "c2"
       ],
       "m": [
        "la"
       ],
       "f": {
        "h0": "w",
        "h1": "w",
        "s1": "w"
       },
       "an": [
        "s1"
       ]
      },
      {
       "x": "lager ruft seine **eigene** Methode `suche` auf. Der Pfeil geht von lager zu lager zurück.",
       "z": [
        "c1",
        "c3",
        "c6"
       ],
       "m": [
        "la",
        "su"
       ],
       "f": {
        "h1": "w",
        "s2": "w"
       },
       "an": [
        "s1",
        "s2"
       ]
      },
      {
       "x": "`suche` fragt den Artikel nach seiner Nummer. Der Pfeil geht von lager zum Artikel.",
       "z": [
        "c1",
        "c3",
        "c7"
       ],
       "m": [
        "su"
       ],
       "f": {
        "h1": "w",
        "h2": "w",
        "s3": "w"
       },
       "an": [
        "s1",
        "s2",
        "s3"
       ]
      },
      {
       "x": "Der Artikel antwortet mit 2001. Eine Rückgabe ist ein **gestrichelter** Pfeil. Die Nummer passt, `suche` liefert den Artikel.",
       "z": [
        "c1",
        "c3",
        "c8"
       ],
       "m": [
        "su"
       ],
       "f": {
        "h1": "w",
        "h2": "w",
        "s4": "w"
       },
       "an": [
        "s1",
        "s2",
        "s3",
        "s4"
       ]
      },
      {
       "x": "Der Artikel ist gefunden. lager ruft nun beim Artikel dessen Methode `auslagern` auf.",
       "z": [
        "c1",
        "c5",
        "c9"
       ],
       "m": [
        "la",
        "ar"
       ],
       "f": {
        "h1": "w",
        "h2": "w",
        "s5": "w"
       },
       "an": [
        "s1",
        "s2",
        "s3",
        "s4",
        "s5"
       ]
      },
      {
       "x": "Der Artikel ändert seinen Bestand selbst: 8 - 5 = 3. Danach geht es zurück zu lager.",
       "z": [
        "c1",
        "c5",
        "c10"
       ],
       "m": [
        "ar"
       ],
       "f": {
        "h1": "w",
        "h2": "g",
        "s6": "w",
        "be": "g"
       },
       "t": {
        "be": "3"
       },
       "an": [
        "s1",
        "s2",
        "s3",
        "s4",
        "s5",
        "s6"
       ]
      },
      {
       "x": "Auch `auslagern` in lager ist fertig. Der letzte gestrichelte Pfeil führt zurück zu main.",
       "z": [
        "c1"
       ],
       "f": {
        "h0": "w",
        "h1": "w",
        "s7": "w"
       },
       "t": {
        "be": "3"
       },
       "an": [
        "s1",
        "s2",
        "s3",
        "s4",
        "s5",
        "s6",
        "s7"
       ]
      }
     ],
     "quiz": {
      "6": {
       "q": "Wer ändert gleich den Bestand?",
       "opts": [
        "main",
        "das Objekt lager",
        "das Objekt a"
       ],
       "ok": 2,
       "why": "bestand ist ein Attribut des Artikels. Deshalb ändert ihn der Artikel in seiner eigenen Methode."
      }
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
    "e": "Schauen Sie auf das Sequenzdiagramm zu auslagern(2001, 5).",
    "s": "Lesen Sie das Sequenzdiagramm zu `lager.auslagern(2001, 5)`.",
    "f": "Lesen Sie das Sequenzdiagramm zu `lager.auslagern(2001, 5)`."
   },
   "blocks": [
    {
     "t": "seq",
     "objs": [
      "main",
      "lager : Lager",
      "a : Artikel"
     ],
     "msgs": [
      {
       "a": 0,
       "b": 1,
       "m": "auslagern(2001, 5)"
      },
      {
       "a": 1,
       "b": 1,
       "m": "suche(2001)"
      },
      {
       "a": 1,
       "b": 2,
       "m": "getArtikelnr()"
      },
      {
       "a": 2,
       "b": 1,
       "m": "2001",
       "ret": true
      },
      {
       "a": 1,
       "b": 2,
       "m": "auslagern(5)"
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
     "cap": "Was passiert bei lager.auslagern(2001, 5)? (vereinfacht: nur der gefundene Artikel)"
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
      "auslagern(2001, 5) von main an lager",
      "getArtikelnr() von lager an a",
      "auslagern(5) von lager an a"
     ],
     "a": [
      0
     ]
    },
    {
     "id": "c",
     "type": "mc",
     "lbl": "c",
     "q": "Was gibt getArtikelnr() zurück?",
     "opts": [
      "2001",
      "5",
      "nichts"
     ],
     "a": [
      0
     ]
    }
   ],
   "tips": [
    "Die Zeit läuft von oben nach unten. Die Objekte stehen oben in den Kästen.",
    "Oben stehen main, lager und a. Der oberste Pfeil kommt von main.",
    "getArtikelnr() liefert die Nummer des Artikels. Sie steht am gestrichelten Pfeil zurück."
   ],
   "solution": [
    {
     "t": "p",
     "x": "a) drei (main, lager, a) b) auslagern(2001, 5) von main an lager c) 2001"
    }
   ]
  },
  {
   "id": "A2",
   "nr": "2",
   "tier": "basis",
   "title": "Die Zeichen im Diagramm",
   "min": 4,
   "afb": "I",
   "vh": [
    1
   ],
   "x": {
    "e": "Ziehen Sie jede Bedeutung zum passenden Zeichen.",
    "s": "Ordnen Sie jedem Element des Sequenzdiagramms seine Bedeutung zu.",
    "f": "Ordnen Sie jedem Element des Sequenzdiagramms seine Bedeutung zu."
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
       "label": "Kasten oben, unterstrichen",
       "want": [
        "ein Objekt (Name : Klasse)"
       ],
       "one": true
      },
      {
       "id": "z1",
       "label": "gestrichelte senkrechte Linie",
       "want": [
        "Lebenslinie: Die Zeit läuft nach unten."
       ],
       "one": true
      },
      {
       "id": "z2",
       "label": "Pfeil mit gefüllter Spitze",
       "want": [
        "ein Methodenaufruf"
       ],
       "one": true
      },
      {
       "id": "z3",
       "label": "gestrichelter Pfeil zurück",
       "want": [
        "eine Rückgabe"
       ],
       "one": true
      }
     ],
     "cards": [
      {
       "id": "c0",
       "x": "ein Objekt (Name : Klasse)",
       "code": false
      },
      {
       "id": "c1",
       "x": "Lebenslinie: Die Zeit läuft nach unten.",
       "code": false
      },
      {
       "id": "c2",
       "x": "ein Methodenaufruf",
       "code": false
      },
      {
       "id": "c3",
       "x": "eine Rückgabe",
       "code": false
      },
      {
       "id": "d0",
       "x": "eine Vererbung",
       "code": false,
       "why": "Vererbung zeigt das Klassendiagramm. Das Sequenzdiagramm zeigt Aufrufe und Rückgaben."
      }
     ]
    }
   ],
   "tips": [
    "Schauen Sie in die Tabelle in der Information.",
    "Oben stehen die Objekte. Nach unten laufen die Lebenslinien. Welche Pfeile gibt es?",
    "Durchgezogener Pfeil = Aufruf. Gestrichelter Pfeil zurück = Rückgabe."
   ],
   "solution": [
    {
     "t": "ul",
     "items": [
      "Kasten oben: ein Objekt",
      "gestrichelte senkrechte Linie: Lebenslinie",
      "Pfeil mit gefüllter Spitze: Methodenaufruf",
      "gestrichelter Pfeil zurück: Rückgabe"
     ]
    }
   ]
  },
  {
   "id": "A3",
   "nr": "3",
   "tier": "standard",
   "title": "Die Pfeile zu gesamtBestand() ordnen",
   "min": 8,
   "afb": "II",
   "vh": [
    3
   ],
   "x": {
    "e": "Im Lager sind zwei Artikel: a1 (8 Stück) und a2 (3 Stück). Bringen Sie die Pfeile in die richtige Reihenfolge. Zwei Pfeile passen nicht.",
    "s": "Das Lager enthält zwei Artikel, a1 (8 Stück) und a2 (3 Stück). Ordnen Sie die Pfeile zu `lager.gesamtBestand()` von oben nach unten. Zwei Pfeile sind Ablenker.",
    "f": "Das Lager enthält zwei Artikel, a1 (8 Stück) und a2 (3 Stück). Ordnen Sie die Pfeile zu `lager.gesamtBestand()` von oben nach unten. Zwei Pfeile sind Ablenker."
   },
   "items": [
    {
     "id": "a",
     "type": "dd",
     "lbl": null,
     "q": null,
     "lay": "order",
     "zones": [
      {
       "id": "z",
       "label": "Pfeile von oben nach unten",
       "want": [
        "main → lager: gesamtBestand()",
        "lager → a1: getBestand()",
        "a1 → lager: Rückgabe 8",
        "lager → a2: getBestand()",
        "a2 → lager: Rückgabe 3",
        "lager → main: Rückgabe 11"
       ],
       "ord": true,
       "ordWhy": "Die Zeit läuft nach unten: erst der Aufruf, dann die Antwort, dann der nächste Artikel, zum Schluss die Summe an main.",
       "ph": "Bausteine hierher ziehen"
      }
     ],
     "cards": [
      {
       "id": "p0",
       "x": "main → lager: gesamtBestand()"
      },
      {
       "id": "p1",
       "x": "lager → a1: getBestand()"
      },
      {
       "id": "p2",
       "x": "a1 → lager: Rückgabe 8"
      },
      {
       "id": "p3",
       "x": "lager → a2: getBestand()"
      },
      {
       "id": "p4",
       "x": "a2 → lager: Rückgabe 3"
      },
      {
       "id": "p5",
       "x": "lager → main: Rückgabe 11"
      },
      {
       "id": "d0",
       "x": "main → a1: getBestand()",
       "why": "main fragt nur das Lager. Die Artikel fragt das Lager selbst."
      },
      {
       "id": "d1",
       "x": "a1 → a2: getBestand()",
       "why": "Die Artikel reden nicht miteinander. Das Lager fragt jeden Artikel einzeln."
      }
     ]
    }
   ],
   "tips": [
    "Zuerst ruft main das Lager auf. Ganz am Ende gibt das Lager die Summe an main zurück.",
    "Dazwischen fragt das Lager nacheinander jeden Artikel nach seinem Bestand. Auf jeden Aufruf folgt die Antwort.",
    "Reihenfolge: main → lager: gesamtBestand(), lager → a1: getBestand(), a1 → lager: Rückgabe 8, … Wie geht es mit a2 weiter?"
   ],
   "solution": [
    {
     "t": "seq",
     "objs": [
      "main",
      "lager : Lager",
      "a1 : Artikel",
      "a2 : Artikel"
     ],
     "msgs": [
      {
       "a": 0,
       "b": 1,
       "m": "gesamtBestand()"
      },
      {
       "a": 1,
       "b": 2,
       "m": "getBestand()"
      },
      {
       "a": 2,
       "b": 1,
       "m": "8",
       "ret": true
      },
      {
       "a": 1,
       "b": 3,
       "m": "getBestand()"
      },
      {
       "a": 3,
       "b": 1,
       "m": "3",
       "ret": true
      },
      {
       "a": 1,
       "b": 0,
       "m": "11",
       "ret": true
      }
     ],
     "cap": "lager.gesamtBestand() mit zwei Artikeln"
    }
   ]
  },
  {
   "id": "A4",
   "nr": "4",
   "tier": "standard",
   "title": "Vom Diagramm zum Code",
   "min": 6,
   "afb": "II",
   "vh": [
    3
   ],
   "x": {
    "e": "Ergänzen Sie den Code, der zum Diagramm passt. Zwei Bausteine passen nicht.",
    "s": "Ergänzen Sie den Code der Methode `entfernen`, sodass er zum Diagramm passt. Zwei Bausteine sind Ablenker.",
    "f": "Ergänzen Sie den Code der Methode `entfernen`, sodass er zum Diagramm passt. Zwei Bausteine sind Ablenker."
   },
   "blocks": [
    {
     "t": "seq",
     "objs": [
      "main",
      "lager : Lager",
      "a : Artikel"
     ],
     "msgs": [
      {
       "a": 0,
       "b": 1,
       "m": "entfernen(2003)"
      },
      {
       "a": 1,
       "b": 1,
       "m": "suche(2003)"
      },
      {
       "a": 1,
       "b": 2,
       "m": "getArtikelnr()"
      },
      {
       "a": 2,
       "b": 1,
       "m": "2003",
       "ret": true
      },
      {
       "a": 1,
       "b": 1,
       "m": "remove(a)"
      },
      {
       "a": 1,
       "b": 0,
       "m": "",
       "ret": true
      }
     ],
     "cap": "lager.entfernen(2003) (vereinfacht: nur der gefundene Artikel)"
    }
   ],
   "items": [
    {
     "id": "a",
     "type": "dd",
     "lbl": null,
     "q": null,
     "lay": "gaps",
     "zones": [
      {
       "id": "g0",
       "want": [
        "suche"
       ],
       "one": true
      },
      {
       "id": "g1",
       "want": [
        "remove"
       ],
       "one": true
      }
     ],
     "cards": [
      {
       "id": "c0",
       "x": "suche"
      },
      {
       "id": "c1",
       "x": "remove"
      },
      {
       "id": "d0",
       "x": "add",
       "why": "add hängt einen Artikel an. Im Diagramm wird er entfernt: remove(a)."
      },
      {
       "id": "d1",
       "x": "getArtikelnr",
       "why": "getArtikelnr() ruft das Lager in der Suche am Artikel auf. Hier steht der Aufruf, den das Lager an sich selbst schickt."
      }
     ],
     "code": "public void entfernen(int artikelnr)\n{\n    Artikel a = ⟦g0⟧(artikelnr);\n    if (a != null)\n    {\n        artikelListe.⟦g1⟧(a);\n    }\n}"
    }
   ],
   "tips": [
    "Lesen Sie die Pfeile, die vom Lager zu sich selbst zurückführen.",
    "Der erste Pfeil zurück auf das Lager heißt suche(2003). Wie heißt der zweite?",
    "Erste Lücke: suche. Zweite Lücke: Die Methode der Liste, die einen Eintrag entfernt."
   ],
   "solution": [
    {
     "t": "code",
     "code": "public void entfernen(int artikelnr)\n{\n    Artikel a = suche(artikelnr);\n    if (a != null)\n    {\n        artikelListe.remove(a);\n    }\n}"
    }
   ]
  },
  {
   "id": "A5",
   "nr": "5",
   "tier": "experte",
   "title": "Klassendiagramm oder Sequenzdiagramm?",
   "min": 5,
   "afb": "III",
   "vh": [
    5
   ],
   "x": {
    "e": "Welches Diagramm beantwortet die Frage? Ziehen Sie jede Frage in die richtige Gruppe.",
    "s": "Welches Diagramm beantwortet die Frage besser? Sortieren Sie die Fragen.",
    "f": "Welches Diagramm beantwortet die Frage besser? Sortieren Sie die Fragen."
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
       "label": "Klassendiagramm",
       "want": [
        "Welche Attribute hat ein Artikel?",
        "Wie viele Lieferanten hat ein Artikel?",
        "Welche Methoden hat das Lager?"
       ]
      },
      {
       "id": "g1",
       "label": "Sequenzdiagramm",
       "want": [
        "In welcher Reihenfolge laufen die Aufrufe bei auslagern?",
        "Wen fragt das Lager bei gesamtBestand()?",
        "Was gibt suche an auslagern zurück?"
       ]
      }
     ],
     "cards": [
      {
       "id": "c0_0",
       "x": "Welche Attribute hat ein Artikel?",
       "why": "Attribute stehen im Klassendiagramm (Bauplan)."
      },
      {
       "id": "c0_1",
       "x": "Wie viele Lieferanten hat ein Artikel?",
       "why": "Multiplizitäten stehen am Klassendiagramm."
      },
      {
       "id": "c0_2",
       "x": "Welche Methoden hat das Lager?",
       "why": "Methoden stehen im unteren Teil der Klasse im Klassendiagramm."
      },
      {
       "id": "c1_0",
       "x": "In welcher Reihenfolge laufen die Aufrufe bei auslagern?",
       "why": "Reihenfolge = Ablauf = Sequenzdiagramm."
      },
      {
       "id": "c1_1",
       "x": "Wen fragt das Lager bei gesamtBestand()?",
       "why": "Wer wen aufruft, zeigen die Pfeile im Sequenzdiagramm."
      },
      {
       "id": "c1_2",
       "x": "Was gibt suche an auslagern zurück?",
       "why": "Rückgaben sind gestrichelte Pfeile im Sequenzdiagramm."
      }
     ]
    },
    {
     "id": "b",
     "type": "open",
     "lbl": "b",
     "q": "Formulieren Sie eine Regel: Wann nehmen Sie welches Diagramm?",
     "core": false
    }
   ],
   "tips": [
    "Fragen Sie: Geht es um den Bauplan (was gibt es?) oder um den Ablauf (wer ruft wann wen auf?)",
    "Attribute, Methoden und Multiplizitäten gehören zum Bauplan. Reihenfolge und Rückgaben gehören zum Ablauf.",
    "Klassendiagramm: Attribute, Anzahl der Lieferanten, Methoden. Der Rest gehört zum Sequenzdiagramm."
   ],
   "solution": [
    {
     "t": "p",
     "x": "Klassendiagramm: Attribute, Multiplizität, Methoden. Sequenzdiagramm: Reihenfolge der Aufrufe, wer wen fragt, Rückgaben."
    },
    {
     "t": "p",
     "x": "b) Klassendiagramm für die Struktur („Was gibt es?“), Sequenzdiagramm für den zeitlichen Ablauf („Wer ruft wann wen auf?“)."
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
