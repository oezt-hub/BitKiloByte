/* 12.1-E15 (erzeugt mit tools/reihen/r4.js) */
window.CONTENT = window.CONTENT || {};
window.CONTENT["12.1-E15"] = {
 "situation": "Jede Woche kommen neue Artikel dazu – die Liste muss mitwachsen.",
 "ziel": {
  "e": "Am Ende der Lerneinheit sammelt Ihr Lager beliebig viele Artikel und rechnet den Gesamtbestand aus.",
  "s": "Am Ende der Lerneinheit können Sie Artikel in einer ArrayList sammeln, sie mit for-each durchlaufen und den Gesamtbestand berechnen."
 },
 "ichkann": [
  "Ich kann eine [[ArrayList]] anlegen und mit `add` füllen.",
  "Ich kann alle Objekte einer Liste mit [[for-each]] durchlaufen.",
  "Ich kann mit einer Liste rechnen und zählen, zum Beispiel den Gesamtbestand."
 ],
 "begriffe": [
  "ArrayList",
  "for-each",
  "Array",
  "Assoziation"
 ],
 "einstieg": [
  {
   "id": "a",
   "type": "mc",
   "lbl": "a",
   "q": "Ein Array `new Artikel[3]` ist voll. Ein vierter Artikel kommt ins Sortiment. Was nun?",
   "opts": [
    "Es ist kein Platz mehr – man bräuchte ein neues, größeres Array.",
    "Das Array wächst automatisch.",
    "Der erste Artikel wird überschrieben."
   ],
   "a": [
    0
   ]
  },
  {
   "id": "b",
   "type": "predict",
   "lbl": "b",
   "q": "`Artikel a = new Artikel(2002, \"Etikettendrucker\", 3, l2); a.auslagern(1); System.out.println(a.istKnapp());` – Ausgabe?",
   "lines": [
    "true"
   ]
  }
 ],
 "einstiegLsg": [
  {
   "t": "ul",
   "items": [
    "a) Kein Platz – ein Array hat eine feste Länge.",
    "b) true (2 Stück sind weniger als 5)"
   ]
  }
 ],
 "info": [
  {
   "title": "Die ArrayList: eine Liste, die mitwächst",
   "blocks": [
    {
     "t": "code",
     "code": "import java.util.ArrayList;\n…\nArrayList<Artikel> liste = new ArrayList<Artikel>();\nliste.add(a1);\nliste.add(a2);\nSystem.out.println(liste.size());\nliste.get(0).anzeigen();",
     "out": "2\n2001 | Barcode-Scanner | 8 Stück | Scantec GmbH"
    },
    {
     "t": "table",
     "head": [
      "**Methode**",
      "**macht**"
     ],
     "rows": [
      [
       "`add(a)`",
       "hängt a hinten an"
      ],
      [
       "`size()`",
       "liefert die Anzahl der Einträge"
      ],
      [
       "`get(i)`",
       "liefert den Eintrag mit Index i (ab 0)"
      ],
      [
       "`remove(a)`",
       "entfernt den Eintrag a"
      ]
     ]
    },
    {
     "t": "ul",
     "items": [
      {
       "e": "In spitzen Klammern steht, was in die Liste kommt: `<Artikel>`.",
       "s": "In den spitzen Klammern steht der Typ der Einträge: `ArrayList<Artikel>`.",
       "f": "In den spitzen Klammern steht der Typ der Einträge: `ArrayList<Artikel>`."
      },
      {
       "e": "Ganz oben braucht man `import java.util.ArrayList;`.",
       "s": "Wie beim Scanner braucht man ganz oben `import java.util.ArrayList;`.",
       "f": "Wie beim Scanner braucht man ganz oben `import java.util.ArrayList;`."
      }
     ]
    },
    {
     "t": "box",
     "kind": "merke",
     "x": {
      "e": "Ein Array hat eine feste Länge. Eine ArrayList wächst mit jedem `add`.",
      "s": "Array: feste Länge, `length`, `[i]`. ArrayList: wächst mit `add`, `size()`, `get(i)`.",
      "f": "Array: feste Länge, `length`, `[i]`. ArrayList: wächst mit `add`, `size()`, `get(i)`."
     }
    }
   ]
  },
  {
   "title": "Alle Artikel durchlaufen: for-each",
   "blocks": [
    {
     "t": "code",
     "code": "for (Artikel a : liste)\n{\n    a.anzeigen();\n}"
    },
    {
     "t": "p",
     "x": {
      "e": "Lesen Sie: „Für jeden Artikel a in der Liste: zeig ihn an.“ Einen Index braucht man nicht.",
      "s": "Lesen Sie: „Für jeden Artikel a in der Liste …“. Die Schleife nimmt nacheinander jedes Objekt – ohne Index.",
      "f": "Lesen Sie: „Für jeden Artikel a in der Liste …“. Die Schleife nimmt nacheinander jedes Objekt – ohne Index."
     }
    },
    {
     "t": "anim",
     "kind": "bild",
     "title": "Eine Liste wächst und wird durchlaufen",
     "szene": "<div class=\"ba-2 ba-br\"><div><p class=\"ba-t w\">In main</p><div class=\"ba-b\"><div class=\"ba-z\" data-z=\"c0\">ArrayList&lt;Artikel> liste = new ArrayList&lt;Artikel>();</div><div class=\"ba-z\" data-z=\"c1\">liste.add(a1);</div><div class=\"ba-z\" data-z=\"c2\">liste.add(a2);</div><div class=\"ba-z\" data-z=\"c3\">liste.add(a3);</div><div class=\"ba-z\" data-z=\"c4\">int summe = 0;</div><div class=\"ba-z\" data-z=\"c5\">for (Artikel a : liste)</div><div class=\"ba-z i1\" data-z=\"c6\">summe = summe + a.getBestand();</div></div></div>\n<div class=\"ba-o\"><p>liste.size() = <span class=\"k\" data-k=\"sz\">–</span></p><p>summe = <span class=\"k\" data-k=\"su\">–</span></p><p><small>Rechnung:&nbsp;</small><span class=\"k\" data-k=\"re\">–</span></p></div></div>\n<div><p class=\"ba-t\">Artikel-Objekte</p><div class=\"ba-3\"><div class=\"ba-fach\"><div class=\"ba-o k\" data-w=\"a1\" data-k=\"a1\"><p>artikelnr = 2001</p><p>bestand = <span class=\"k\" data-k=\"a1b\">8</span></p></div></div><div class=\"ba-fach\"><div class=\"ba-o k\" data-w=\"a2\" data-k=\"a2\"><p>artikelnr = 2002</p><p>bestand = <span class=\"k\" data-k=\"a2b\">3</span></p></div></div><div class=\"ba-fach\"><div class=\"ba-o k\" data-w=\"a3\" data-k=\"a3\"><p>artikelnr = 2003</p><p>bestand = <span class=\"k\" data-k=\"a3b\">40</span></p></div></div></div></div>\n<div><div data-k=\"li\" data-h><p class=\"ba-t p\">liste</p><div class=\"ba-3 ba-idx\"><div data-k=\"s0\" data-h><div class=\"ba-platz\" data-p=\"z0\"></div><div class=\"ba-fach\" data-p=\"l0\"></div><small>Index 0</small></div><div data-k=\"s1\" data-h><div class=\"ba-platz\" data-p=\"z1\"></div><div class=\"ba-fach\" data-p=\"l1\"></div><small>Index 1</small></div><div data-k=\"s2\" data-h><div class=\"ba-platz\" data-p=\"z2\"></div><div class=\"ba-fach\" data-p=\"l2\"></div><small>Index 2</small></div></div></div><div class=\"ba-heim\"><span class=\"ba-zg\" data-w=\"zg\" data-k=\"zg\" data-h>a</span></div></div>",
     "steps": [
      {
       "x": "In main gibt es drei Artikel-Objekte. Sie sollen in eine Liste."
      },
      {
       "x": "Die neue Liste ist noch leer. Anders als beim Array legt man keine Länge fest.",
       "z": [
        "c0"
       ],
       "f": {
        "sz": "p"
       },
       "t": {
        "sz": "0"
       },
       "an": [
        "li"
       ]
      },
      {
       "x": "`add(a1)` hängt den ersten Artikel an. Er bekommt den Index 0.",
       "z": [
        "c1"
       ],
       "f": {
        "a1": "g",
        "sz": "p"
       },
       "t": {
        "sz": "1"
       },
       "an": [
        "li",
        "s0"
       ],
       "ort": {
        "a1": "l0"
       }
      },
      {
       "x": "`add(a2)` hängt den nächsten hinten an. Die Liste wächst von selbst mit.",
       "z": [
        "c2"
       ],
       "f": {
        "a2": "g",
        "sz": "p"
       },
       "t": {
        "sz": "2"
       },
       "an": [
        "li",
        "s0",
        "s1"
       ],
       "ort": {
        "a1": "l0",
        "a2": "l1"
       }
      },
      {
       "x": "Nach dem dritten `add` liefert `size()` den Wert 3. Der letzte Index ist 2, denn gezählt wird ab 0.",
       "z": [
        "c3"
       ],
       "f": {
        "a3": "g",
        "sz": "p"
       },
       "t": {
        "sz": "3"
       },
       "an": [
        "li",
        "s0",
        "s1",
        "s2"
       ],
       "ort": {
        "a1": "l0",
        "a2": "l1",
        "a3": "l2"
       }
      },
      {
       "x": "Jetzt sollen alle Bestände addiert werden. Die Summe beginnt bei 0.",
       "z": [
        "c4"
       ],
       "f": {
        "su": "p"
       },
       "t": {
        "sz": "3",
        "su": "0"
       },
       "an": [
        "li",
        "s0",
        "s1",
        "s2"
       ],
       "ort": {
        "a1": "l0",
        "a2": "l1",
        "a3": "l2"
       }
      },
      {
       "x": "for-each: `a` steht zuerst für den Artikel mit dem Index 0. Sein Bestand kommt zur Summe.",
       "z": [
        "c6"
       ],
       "f": {
        "a1": "w",
        "su": "g"
       },
       "t": {
        "sz": "3",
        "su": "8",
        "re": "0 + 8 = 8"
       },
       "an": [
        "li",
        "s0",
        "s1",
        "s2",
        "zg"
       ],
       "ort": {
        "zg": "z0",
        "a1": "l0",
        "a2": "l1",
        "a3": "l2"
       },
       "flug": [
        [
         "8",
         "a1b",
         "su",
         "g"
        ]
       ],
       "halt": [
        "re"
       ]
      },
      {
       "x": "`a` rückt von selbst weiter. Um einen Index müssen Sie sich nicht kümmern.",
       "z": [
        "c6"
       ],
       "f": {
        "a2": "w",
        "su": "g"
       },
       "t": {
        "sz": "3",
        "su": "11",
        "re": "8 + 3 = 11"
       },
       "an": [
        "li",
        "s0",
        "s1",
        "s2",
        "zg"
       ],
       "ort": {
        "zg": "z1",
        "a1": "l0",
        "a2": "l1",
        "a3": "l2"
       },
       "flug": [
        [
         "3",
         "a2b",
         "su",
         "g"
        ]
       ],
       "halt": [
        "re"
       ]
      },
      {
       "x": "Der letzte Artikel. Danach gibt es keinen weiteren, und die Schleife ist zu Ende. Der Gesamtbestand ist 51.",
       "z": [
        "c6"
       ],
       "f": {
        "a3": "w",
        "su": "g"
       },
       "t": {
        "sz": "3",
        "su": "51",
        "re": "11 + 40 = 51"
       },
       "an": [
        "li",
        "s0",
        "s1",
        "s2",
        "zg"
       ],
       "ort": {
        "zg": "z2",
        "a1": "l0",
        "a2": "l1",
        "a3": "l2"
       },
       "flug": [
        [
         "40",
         "a3b",
         "su",
         "g"
        ]
       ],
       "halt": [
        "re"
       ]
      }
     ],
     "quiz": {
      "4": {
       "q": "Gleich kommt der dritte Artikel in die Liste. Welchen Index bekommt er?",
       "opts": [
        "1",
        "2",
        "3"
       ],
       "ok": 1,
       "why": "Der erste Eintrag hat den Index 0, der dritte also den Index 2."
      }
     }
    }
   ]
  },
  {
   "title": "Die Klasse Lager",
   "blocks": [
    {
     "t": "code",
     "code": "import java.util.ArrayList;\n\npublic class Lager\n{\n    private ArrayList<Artikel> artikelListe;\n\n    public Lager()\n    {\n        artikelListe = new ArrayList<Artikel>();\n    }\n\n    public void hinzufuegen(Artikel a)\n    {\n        artikelListe.add(a);\n    }\n\n    public int getAnzahl()\n    {\n        return artikelListe.size();\n    }\n\n    public void alleAnzeigen()\n    {\n        for (Artikel a : artikelListe)\n        {\n            a.anzeigen();\n        }\n    }\n\n    public int gesamtBestand()\n    {\n        int summe = 0;\n        for (Artikel a : artikelListe)\n        {\n            summe = summe + a.getBestand();\n        }\n        return summe;\n    }\n}",
     "title": "Lager.java"
    },
    {
     "t": "ul",
     "items": [
      {
       "e": "Das Lager hat die Liste als Attribut. Der Konstruktor legt sie leer an.",
       "s": "Das Lager hat die Liste als **Attribut**; der Konstruktor legt sie leer an.",
       "f": "Das Lager hat die Liste als **Attribut**; der Konstruktor legt sie leer an."
      },
      {
       "e": "`gesamtBestand()` geht alle Artikel durch und addiert ihre Bestände.",
       "s": "`gesamtBestand()` durchläuft alle Artikel und addiert ihre Bestände – das Summenmuster aus der letzten Lerneinheit, jetzt mit for-each.",
       "f": "`gesamtBestand()` durchläuft alle Artikel und addiert ihre Bestände – das Summenmuster aus der letzten Lerneinheit, jetzt mit for-each."
      }
     ]
    },
    {
     "t": "uml",
     "classes": [
      {
       "name": "Lager",
       "attrs": [
        "- artikelListe : ArrayList<Artikel>"
       ],
       "meths": [
        "+ Lager()",
        "+ hinzufuegen(a : Artikel) : void",
        "+ getAnzahl() : int",
        "+ alleAnzeigen() : void",
        "+ gesamtBestand() : int"
       ]
      },
      {
       "name": "Artikel",
       "attrs": [
        "- artikelnr : int",
        "- bezeichnung : String",
        "- bestand : int",
        "- lieferant : Lieferant"
       ],
       "meths": [
        "+ Artikel(artikelnr : int, bezeichnung : String, bestand : int, lieferant : Lieferant)",
        "+ getArtikelnr() : int",
        "+ getBestand() : int",
        "+ getLieferant() : Lieferant",
        "+ istKnapp() : boolean",
        "+ auslagern(menge : int) : void",
        "+ anzeigen() : void"
       ]
      }
     ],
     "rel": [
      {
       "a": 0,
       "b": 1,
       "type": "assoc",
       "dir": true,
       "la": "1",
       "lb": "*",
       "label": "verwaltet"
      }
     ],
     "cap": "Ein Lager verwaltet viele Artikel."
    },
    {
     "t": "code",
     "code": "public class LagerTest\n{\n    public static void main(String[] args)\n    {\n        Lieferant l1 = new Lieferant(71, \"Scantec GmbH\", \"Bielefeld\");\n        Lieferant l2 = new Lieferant(72, \"Printwerk AG\", \"Essen\");\n        Lager lager = new Lager();\n        lager.hinzufuegen(new Artikel(2001, \"Barcode-Scanner\", 8, l1));\n        lager.hinzufuegen(new Artikel(2002, \"Etikettendrucker\", 3, l2));\n        lager.hinzufuegen(new Artikel(2003, \"Thermorollen\", 40, l2));\n        lager.alleAnzeigen();\n        System.out.println(\"Artikel: \" + lager.getAnzahl());\n        System.out.println(\"Bestand: \" + lager.gesamtBestand() + \" Stück\");\n    }\n}",
     "title": "LagerTest.java",
     "out": "2001 | Barcode-Scanner | 8 Stück | Scantec GmbH\n2002 | Etikettendrucker | 3 Stück | Printwerk AG\n2003 | Thermorollen | 40 Stück | Printwerk AG\nArtikel: 3\nBestand: 51 Stück"
    }
   ]
  }
 ],
 "aufgaben": [
  {
   "id": "A1",
   "nr": "1",
   "tier": "basis",
   "title": "Array oder ArrayList?",
   "min": 4,
   "afb": "I",
   "vh": [
    1
   ],
   "x": {
    "e": "Was gehört zum Array, was zur ArrayList? Ziehen Sie jede Karte in die richtige Gruppe.",
    "s": "Ordnen Sie jede Eigenschaft dem Array oder der ArrayList zu.",
    "f": "Ordnen Sie jede Eigenschaft dem Array oder der ArrayList zu."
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
       "label": "Array",
       "want": [
        "feste Länge",
        "`ausgaenge.length`",
        "`ausgaenge[2]`"
       ]
      },
      {
       "id": "g1",
       "label": "ArrayList",
       "want": [
        "wächst mit jedem `add`",
        "`liste.size()`",
        "`liste.get(2)`"
       ]
      }
     ],
     "cards": [
      {
       "id": "c0_0",
       "x": "feste Länge",
       "why": "Die Länge eines Arrays steht beim Anlegen fest."
      },
      {
       "id": "c0_1",
       "x": "`ausgaenge.length`",
       "why": "length ohne Klammern gibt es beim Array."
      },
      {
       "id": "c0_2",
       "x": "`ausgaenge[2]`",
       "why": "Eckige Klammern für den Index gibt es beim Array."
      },
      {
       "id": "c1_0",
       "x": "wächst mit jedem `add`",
       "why": "Nur die ArrayList kann wachsen."
      },
      {
       "id": "c1_1",
       "x": "`liste.size()`",
       "why": "size() ist eine Methode der ArrayList."
      },
      {
       "id": "c1_2",
       "x": "`liste.get(2)`",
       "why": "Die ArrayList liest Einträge mit der Methode get."
      }
     ]
    }
   ],
   "tips": [
    "Ein Array benutzt eckige Klammern und `length`. Eine ArrayList benutzt Methoden mit runden Klammern.",
    "„feste Länge“ und `ausgaenge[2]` gehören zum Array. Wohin gehören `size()` und `get(2)`?",
    "Zum Array gehören noch `ausgaenge.length`, zur ArrayList noch „wächst mit jedem add“."
   ],
   "solution": [
    {
     "t": "ul",
     "items": [
      "Array: feste Länge, `ausgaenge.length`, `ausgaenge[2]`",
      "ArrayList: wächst mit jedem `add`, `liste.size()`, `liste.get(2)`"
     ]
    }
   ]
  },
  {
   "id": "A2",
   "nr": "2",
   "tier": "basis",
   "title": "Ausgabe vorhersagen",
   "min": 5,
   "afb": "I",
   "vh": [
    1
   ],
   "x": {
    "e": "Was steht im Terminal?",
    "s": "Bestimmen Sie die Ausgabe Zeile für Zeile.",
    "f": "Bestimmen Sie die Ausgabe Zeile für Zeile."
   },
   "blocks": [
    {
     "t": "code",
     "code": "ArrayList<Artikel> liste = new ArrayList<Artikel>();\nliste.add(new Artikel(2001, \"Barcode-Scanner\", 8, l1));\nliste.add(new Artikel(2002, \"Etikettendrucker\", 3, l2));\nSystem.out.println(liste.size());\nliste.add(new Artikel(2003, \"Thermorollen\", 40, l2));\nSystem.out.println(liste.size());\nSystem.out.println(liste.get(1).getBezeichnung());",
     "title": "in main"
    }
   ],
   "items": [
    {
     "id": "a",
     "type": "predict",
     "q": "Ausgabe:",
     "lines": [
      "2",
      "3",
      "Etikettendrucker"
     ],
     "fb": [
      [
       "\\n\\s*Barcode-Scanner\\s*$",
       "get(1) liefert den zweiten Eintrag. Der Index beginnt auch bei der ArrayList bei 0."
      ],
      [
       "^\\s*3\\s*\\n",
       "Beim ersten size() sind erst zwei Artikel in der Liste."
      ]
     ]
    }
   ],
   "tips": [
    "size() zählt die Einträge, die gerade in der Liste sind. get(i) zählt wie beim Array ab 0.",
    "Beim ersten size() sind zwei Artikel drin, beim zweiten drei. Welcher Artikel hat den Index 1?",
    "Ausgabe bis hier: 2 und 3. Index 0 ist der Barcode-Scanner – und Index 1?"
   ],
   "solution": [
    {
     "t": "out",
     "x": "2\n3\nEtikettendrucker"
    }
   ]
  },
  {
   "id": "A3",
   "nr": "3",
   "tier": "basis",
   "title": "Das Lager programmieren",
   "min": 12,
   "afb": "I",
   "vh": [
    3
   ],
   "pc": true,
   "produkt": true,
   "kurz45": {
    "min": 7,
    "starter": "import java.util.ArrayList;\n\npublic class Lager\n{\n    private ArrayList<Artikel> artikelListe;\n\n    public Lager()\n    {\n        artikelListe = new ArrayList<Artikel>();\n    }\n\n    public void hinzufuegen(Artikel a)\n    {\n        artikelListe.add(a);\n    }\n\n    public int getAnzahl()\n    {\n        return artikelListe.size();\n    }\n\n    // Ergänzen: alleAnzeigen() – jeder Artikel zeigt sich an\n\n    // Ergänzen: gesamtBestand() – zählt den Bestand aller Artikel zusammen\n}"
   },
   "x": {
    "e": "Schreiben Sie die Klasse `Lager` aus der Information. Zum Testen ist `LagerTest` fertig und steht als Reiter im Code-Fenster. Starten Sie es mit **▶ Ausführen**.",
    "s": "Schreiben Sie die Klasse `Lager` aus der Information im Code-Fenster. Zum Testen steht die fertige Klasse `LagerTest` als Reiter bereit. Starten Sie main mit **▶ Ausführen**: Sie legt ein Lager an, fügt die drei Artikel hinzu, zeigt alle an und gibt Anzahl und Gesamtbestand aus.",
    "f": "Schreiben Sie die Klasse `Lager` aus der Information im Code-Fenster. Zum Testen steht die fertige Klasse `LagerTest` als Reiter bereit. Starten Sie main mit **▶ Ausführen**: Sie legt ein Lager an, fügt die drei Artikel hinzu, zeigt alle an und gibt Anzahl und Gesamtbestand aus."
   },
   "items": [
    {
     "id": "c",
     "type": "code",
     "q": "Ihre Klasse Lager:",
     "starter": "",
     "checks": [
      {
       "re": "import\\s+java\\.util\\.ArrayList\\s*;",
       "ok": "ArrayList importiert",
       "bad": "import java.util.ArrayList;",
       "tip": {
        "e": "Der import für die ArrayList fehlt. Er steht ganz oben, vor der Klasse.",
        "s": "Die ArrayList ist noch nicht importiert. Die import-Zeile steht ganz oben, vor der Klasse."
       }
      },
      {
       "re": "private\\s+ArrayList\\s*<\\s*Artikel\\s*>\\s+\\w+\\s*;",
       "ok": "Liste als Attribut",
       "bad": "private ArrayList<Artikel> artikelListe;",
       "tip": {
        "e": "Das Attribut für die Liste fehlt. Es ist privat. Es ist eine ArrayList für Artikel.",
        "s": "Das Attribut für die Liste fehlt. Es ist privat und eine ArrayList, die Artikel aufnimmt."
       }
      },
      {
       "re": "\\w+\\s*=\\s*new\\s+ArrayList\\s*<\\s*(Artikel)?\\s*>\\s*\\(\\s*\\)",
       "ok": "Liste im Konstruktor angelegt",
       "bad": "artikelListe = new ArrayList<Artikel>();",
       "tip": {
        "e": "Der Konstruktor legt die Liste noch nicht an. Ohne neue Liste kann das Lager nichts speichern.",
        "s": "Der Konstruktor legt die Liste noch nicht an. Ohne eine neue, leere Liste kann das Lager nichts speichern."
       }
      },
      {
       "re": "for\\s*\\(\\s*Artikel\\s+\\w+\\s*:\\s*\\w+\\s*\\)",
       "ok": "for-each über die Artikel",
       "bad": "for (Artikel a : artikelListe)",
       "tip": {
        "e": "Die for-each-Schleife über alle Artikel fehlt oder stimmt nicht.",
        "s": "Die for-each-Schleife über alle Artikel der Liste fehlt oder passt nicht."
       }
      },
      {
       "re": "public\\s+int\\s+gesamtBestand\\s*\\(\\s*\\)",
       "ok": "gesamtBestand()",
       "bad": "public int gesamtBestand()",
       "tip": {
        "e": "Die Methode gesamtBestand fehlt oder ihr Kopf stimmt nicht. Sie gibt eine ganze Zahl zurück. Sie bekommt nichts.",
        "s": "Die Methode gesamtBestand fehlt oder ihr Kopf passt nicht. Sie gibt eine ganze Zahl zurück und hat keine Parameter."
       }
      }
     ],
     "fb": [
      [
       "new\\s+ArrayList\\s*<\\s*Artikel\\s*>\\s*;",
       "Hinter `new ArrayList<Artikel>` fehlen die runden Klammern: `new ArrayList<Artikel>()`."
      ],
      [
       "for\\s*\\(\\s*Artikel\\s+\\w+\\s*;",
       "In der for-each-Schleife steht ein Doppelpunkt: for (Artikel a : artikelListe)."
      ],
      [
       "\\.bestand\\b",
       "bestand ist im Artikel privat. Fragen Sie mit dem Getter: a.getBestand()."
      ]
     ],
     "solution": "import java.util.ArrayList;\n\npublic class Lager\n{\n    private ArrayList<Artikel> artikelListe;\n\n    public Lager()\n    {\n        artikelListe = new ArrayList<Artikel>();\n    }\n\n    public void hinzufuegen(Artikel a)\n    {\n        artikelListe.add(a);\n    }\n\n    public int getAnzahl()\n    {\n        return artikelListe.size();\n    }\n\n    public void alleAnzeigen()\n    {\n        for (Artikel a : artikelListe)\n        {\n            a.anzeigen();\n        }\n    }\n\n    public int gesamtBestand()\n    {\n        int summe = 0;\n        for (Artikel a : artikelListe)\n        {\n            summe = summe + a.getBestand();\n        }\n        return summe;\n    }\n}"
    },
    {
     "id": "d",
     "type": "probe",
     "q": "ByteBach testet Ihren Code:",
     "tests": [
      {
       "t": "`LagerTest` zeigt alle drei Artikel an.",
       "main": "LagerTest",
       "re": "2001[^\\n]*\\n[^\\n]*2002[^\\n]*\\n[^\\n]*2003"
      },
      {
       "t": "Artikel: 3",
       "main": "LagerTest",
       "re": "Artikel: 3$"
      },
      {
       "t": "Bestand: 51 Stück",
       "main": "LagerTest",
       "re": "Bestand: 51 Stück$"
      }
     ]
    }
   ],
   "tips": [
    "Die Klasse Lager steht in der Information. Achten Sie auf den import und darauf, dass der Konstruktor die Liste anlegt.",
    [
     {
      "t": "p",
      "x": "Das Gerüst:"
     },
     {
      "t": "code",
      "code": "import java.util.ArrayList;\n\npublic class Lager\n{\n    private ArrayList<Artikel> artikelListe;\n\n    public Lager()\n    {\n        artikelListe = ___;\n    }\n\n    public void hinzufuegen(Artikel a)\n    {\n        artikelListe.___(a);\n    }\n    // getAnzahl(), alleAnzeigen(), gesamtBestand()\n}"
     }
    ],
    [
     {
      "t": "p",
      "x": "Fast fertig. So addiert gesamtBestand() die Bestände:"
     },
     {
      "t": "code",
      "code": "int summe = 0;\nfor (Artikel a : artikelListe)\n{\n    summe = summe + ___;\n}\nreturn summe;"
     }
    ]
   ],
   "tip3s": [
    {
     "t": "p",
     "x": "Liste anlegen, add, size und die for-each-Schleifen stehen in der Information. In gesamtBestand() fragen Sie jeden Artikel nach seinem Bestand."
    }
   ],
   "solution": [
    {
     "t": "code",
     "code": "import java.util.ArrayList;\n\npublic class Lager\n{\n    private ArrayList<Artikel> artikelListe;\n\n    public Lager()\n    {\n        artikelListe = new ArrayList<Artikel>();\n    }\n\n    public void hinzufuegen(Artikel a)\n    {\n        artikelListe.add(a);\n    }\n\n    public int getAnzahl()\n    {\n        return artikelListe.size();\n    }\n\n    public void alleAnzeigen()\n    {\n        for (Artikel a : artikelListe)\n        {\n            a.anzeigen();\n        }\n    }\n\n    public int gesamtBestand()\n    {\n        int summe = 0;\n        for (Artikel a : artikelListe)\n        {\n            summe = summe + a.getBestand();\n        }\n        return summe;\n    }\n}",
     "title": "Lager.java"
    },
    {
     "t": "code",
     "code": "public class LagerTest\n{\n    public static void main(String[] args)\n    {\n        Lieferant l1 = new Lieferant(71, \"Scantec GmbH\", \"Bielefeld\");\n        Lieferant l2 = new Lieferant(72, \"Printwerk AG\", \"Essen\");\n        Lager lager = new Lager();\n        lager.hinzufuegen(new Artikel(2001, \"Barcode-Scanner\", 8, l1));\n        lager.hinzufuegen(new Artikel(2002, \"Etikettendrucker\", 3, l2));\n        lager.hinzufuegen(new Artikel(2003, \"Thermorollen\", 40, l2));\n        lager.alleAnzeigen();\n        System.out.println(\"Artikel: \" + lager.getAnzahl());\n        System.out.println(\"Bestand: \" + lager.gesamtBestand() + \" Stück\");\n    }\n}",
     "title": "LagerTest.java",
     "out": "2001 | Barcode-Scanner | 8 Stück | Scantec GmbH\n2002 | Etikettendrucker | 3 Stück | Printwerk AG\n2003 | Thermorollen | 40 Stück | Printwerk AG\nArtikel: 3\nBestand: 51 Stück"
    }
   ]
  },
  {
   "id": "A4",
   "nr": "4",
   "tier": "standard",
   "title": "Wertetabelle für gesamtBestand()",
   "min": 6,
   "afb": "II",
   "vh": [
    1
   ],
   "x": {
    "e": "Im Lager sind die Artikel 2001 (8 Stück), 2002 (3 Stück) und 2003 (40 Stück). Füllen Sie die Tabelle aus.",
    "s": "Im Lager stehen die Artikel 2001 (8 Stück), 2002 (3 Stück) und 2003 (40 Stück). Verfolgen Sie `gesamtBestand()` in einer Wertetabelle.",
    "f": "Im Lager stehen die Artikel 2001 (8 Stück), 2002 (3 Stück) und 2003 (40 Stück). Verfolgen Sie `gesamtBestand()` in einer Wertetabelle."
   },
   "items": [
    {
     "id": "a",
     "type": "trace",
     "head": [
      "Durchlauf",
      "a ist Artikel …",
      "a.getBestand()",
      "summe danach"
     ],
     "rows": [
      [
       "1",
       "2001",
       "8",
       "8"
      ],
      [
       "2",
       "2002",
       "3",
       "11"
      ],
      [
       "3",
       "2003",
       "40",
       "51"
      ]
     ]
    }
   ],
   "tips": [
    "for-each nimmt die Artikel in der Reihenfolge, in der sie hinzugefügt wurden. summe beginnt bei 0.",
    "Durchlauf 1: a ist 2001, Bestand 8, summe 8. Wie geht es im zweiten Durchlauf weiter?",
    "Durchlauf 2: 2002 mit 3 Stück, summe 11. Im dritten kommen 40 dazu."
   ],
   "solution": [
    {
     "t": "p",
     "x": "8 → 11 → 51. gesamtBestand() liefert 51."
    }
   ]
  },
  {
   "id": "A5",
   "nr": "5",
   "tier": "standard",
   "title": "Fehlersuche",
   "min": 7,
   "afb": "II",
   "vh": [
    4
   ],
   "x": {
    "e": "Klicken Sie die Zeilen mit Fehlern an.",
    "s": "Finden Sie die vier Fehler in der Klasse Lager.",
    "f": "Finden Sie die vier Fehler in der Klasse Lager."
   },
   "items": [
    {
     "id": "a",
     "type": "bugs",
     "lines": [
      "import java.util.ArrayList;",
      "public Lager()",
      "{",
      "    artikelListe = new ArrayList<Artikel>;",
      "}",
      "public int gesamtBestand()",
      "{",
      "    int summe;",
      "    for (Artikel a ; artikelListe)",
      "    {",
      "        summe = summe + a.bestand;",
      "    }",
      "    return summe;",
      "}"
     ],
     "errors": {
      "4": "Hinter new ArrayList<Artikel> fehlen die runden Klammern: new ArrayList<Artikel>()",
      "8": "Die Summe muss einen Startwert haben: int summe = 0;",
      "9": "In der for-each-Schleife steht ein Doppelpunkt: for (Artikel a : artikelListe)",
      "11": "bestand ist im Artikel privat. Richtig: a.getBestand()"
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
   "tips": [
    "Prüfen Sie: Wird die Liste richtig angelegt? Hat die Summe einen Startwert? Stimmt der Schleifenkopf? Darf das Lager auf `bestand` zugreifen?",
    "Zwei Fehler stecken im Konstruktor und in der Zeile `int summe;`. Suchen Sie in der Schleife weiter.",
    "Fehler in den Zeilen 4 und 8. Im Schleifenkopf fehlt der Doppelpunkt, und `a.bestand` ist privat."
   ],
   "solution": [
    {
     "t": "ul",
     "items": [
      "Zeile 4: `new ArrayList<Artikel>()`",
      "Zeile 8: `int summe = 0;`",
      "Zeile 9: `for (Artikel a : artikelListe)`",
      "Zeile 11: `summe = summe + a.getBestand();`"
     ]
    }
   ]
  },
  {
   "id": "A6",
   "nr": "6",
   "tier": "standard",
   "title": "Wie viele Artikel sind knapp?",
   "min": 10,
   "afb": "II",
   "vh": [
    3
   ],
   "pc": true,
   "produkt": true,
   "x": {
    "e": "Schreiben Sie in Lager die Methode `zaehleKnappe()`. Sie zählt die Artikel, die knapp sind. Testen Sie: Es muss 1 herauskommen.",
    "s": "Herr Lindner möchte wissen, wie viele Artikel nachbestellt werden müssen. Schreiben Sie in der Klasse Lager die Methode `zaehleKnappe()`, die die knappen Artikel zählt (`istKnapp()`). Mit den drei Artikeln aus LagerTest muss 1 herauskommen.",
    "f": "Herr Lindner möchte wissen, wie viele Artikel nachbestellt werden müssen. Schreiben Sie in der Klasse Lager die Methode `zaehleKnappe()`, die die knappen Artikel zählt (`istKnapp()`). Mit den drei Artikeln aus LagerTest muss 1 herauskommen."
   },
   "items": [
    {
     "id": "c",
     "type": "code",
     "q": "Ihre Methode:",
     "starter": "",
     "checks": [
      {
       "re": "public\\s+int\\s+zaehleKnappe\\s*\\(\\s*\\)",
       "ok": "Methodenkopf richtig",
       "bad": "public int zaehleKnappe()",
       "tip": {
        "e": "Der Kopf von zaehleKnappe stimmt noch nicht. Die Methode gibt eine ganze Zahl zurück. Sie bekommt nichts.",
        "s": "Der Kopf von zaehleKnappe passt noch nicht. Die Methode gibt eine ganze Zahl zurück und hat keine Parameter."
       }
      },
      {
       "re": "int\\s+\\w+\\s*=\\s*0\\s*;",
       "ok": "Zähler beginnt bei 0",
       "bad": "int anzahl = 0;",
       "tip": {
        "e": "Der Zähler fehlt. Legen Sie ihn vor der Schleife an. Er beginnt bei 0.",
        "s": "Der Zähler fehlt. Legen Sie ihn vor der Schleife als ganze Zahl mit dem Startwert 0 an."
       }
      },
      {
       "re": "for\\s*\\(\\s*Artikel\\s+\\w+\\s*:\\s*\\w+\\s*\\)",
       "ok": "for-each über die Artikel",
       "bad": "for (Artikel a : artikelListe)",
       "tip": {
        "e": "Die for-each-Schleife über alle Artikel fehlt oder stimmt nicht.",
        "s": "Die for-each-Schleife über alle Artikel der Liste fehlt oder passt nicht."
       }
      },
      {
       "re": "\\.istKnapp\\s*\\(\\s*\\)",
       "ok": "istKnapp() gefragt",
       "bad": "if (a.istKnapp())",
       "tip": {
        "e": "Die Schleife fragt noch nicht, ob der Artikel knapp ist. Dafür hat der Artikel die Methode istKnapp.",
        "s": "Die Schleife fragt den Artikel noch nicht, ob er knapp ist. Nutzen Sie dafür seine Methode istKnapp."
       }
      },
      {
       "re": "return\\s+\\w+\\s*;",
       "ok": "Anzahl zurückgegeben",
       "bad": "return anzahl;",
       "tip": {
        "e": "Die Methode gibt den Zähler am Ende noch nicht zurück.",
        "s": "Am Ende gibt die Methode den Zähler noch nicht zurück."
       }
      }
     ],
     "fb": [
      [
       "getBestand\\s*\\(\\s*\\)\\s*<\\s*5",
       "Das geht, aber der Artikel weiß selbst, ob er knapp ist: a.istKnapp()."
      ]
     ]
    }
   ],
   "tips": [
    "Das ist das Zählmuster: Zähler bei 0 beginnen, jeden Artikel prüfen, bei Treffer um 1 erhöhen, am Ende zurückgeben.",
    [
     {
      "t": "p",
      "x": "Das Gerüst:"
     },
     {
      "t": "code",
      "code": "public int zaehleKnappe()\n{\n    int anzahl = 0;\n    for (Artikel a : artikelListe)\n    {\n        if (___)\n        {\n            ___;\n        }\n    }\n    return anzahl;\n}"
     }
    ],
    [
     {
      "t": "p",
      "x": "Fast fertig. Welche Bedingung prüft den Artikel?"
     },
     {
      "t": "code",
      "code": "if (a.___())\n{\n    anzahl = anzahl + 1;\n}"
     }
    ]
   ],
   "tip3s": [
    {
     "t": "p",
     "x": "Zähler anlegen, mit for-each jeden Artikel prüfen, bei einem knappen Artikel den Zähler erhöhen und ihn nach der Schleife zurückgeben."
    }
   ],
   "solution": [
    {
     "t": "code",
     "code": "public int zaehleKnappe()\n{\n    int anzahl = 0;\n    for (Artikel a : artikelListe)\n    {\n        if (a.istKnapp())\n        {\n            anzahl = anzahl + 1;\n        }\n    }\n    return anzahl;\n}"
    }
   ]
  },
  {
   "id": "A7",
   "nr": "7",
   "tier": "experte",
   "title": "Der Artikel mit dem größten Bestand",
   "min": 8,
   "afb": "III",
   "vh": [
    3
   ],
   "x": {
    "e": "Bauen Sie die Methode `groessterBestand()`. Sie gibt den Artikel mit dem größten Bestand zurück. Zwei Bausteine passen nicht.",
    "s": "Setzen Sie die Methode `groessterBestand()` zusammen. Sie liefert den Artikel mit dem größten Bestand. Zwei Bausteine sind Ablenker.",
    "f": "Setzen Sie die Methode `groessterBestand()` zusammen. Sie liefert den Artikel mit dem größten Bestand. Zwei Bausteine sind Ablenker."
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
       "label": "Methode in der Klasse Lager",
       "head": "public Artikel groessterBestand()\n{",
       "foot": "}",
       "want": [
        "    Artikel bester = artikelListe.get(0);",
        "    for (Artikel a : artikelListe)",
        "    {",
        "        if (a.getBestand() > bester.getBestand())",
        "        {",
        "            bester = a;",
        "        }",
        "    }",
        "    return bester;"
       ],
       "ord": true,
       "ph": "Bausteine hierher ziehen"
      }
     ],
     "cards": [
      {
       "id": "p0",
       "x": "    Artikel bester = artikelListe.get(0);"
      },
      {
       "id": "p1",
       "x": "    for (Artikel a : artikelListe)"
      },
      {
       "id": "p2",
       "x": "    {"
      },
      {
       "id": "p3",
       "x": "        if (a.getBestand() > bester.getBestand())"
      },
      {
       "id": "p4",
       "x": "        {"
      },
      {
       "id": "p5",
       "x": "            bester = a;"
      },
      {
       "id": "p6",
       "x": "        }"
      },
      {
       "id": "p7",
       "x": "    }"
      },
      {
       "id": "p8",
       "x": "    return bester;"
      },
      {
       "id": "d0",
       "x": "    Artikel bester = 0;",
       "why": "bester ist ein Artikel, keine Zahl. Beginnen Sie mit dem ersten Artikel der Liste."
      },
      {
       "id": "d1",
       "x": "            return a;",
       "why": "Dann endet die Methode beim ersten Artikel, der größer ist als der erste – nicht beim größten."
      }
     ]
    },
    {
     "id": "b",
     "type": "open",
     "lbl": "b",
     "q": "Was passiert, wenn das Lager leer ist? Wie könnte man das abfangen?",
     "core": false
    }
   ],
   "tips": [
    "Das ist das Maximum-Muster aus der letzten Lerneinheit – nur merkt man sich den ganzen Artikel statt einer Zahl.",
    [
     {
      "t": "p",
      "x": "Das Gerüst:"
     },
     {
      "t": "code",
      "code": "Artikel bester = ___;\nfor (Artikel a : artikelListe)\n{\n    if (___)\n    {\n        bester = a;\n    }\n}\nreturn ___;"
     }
    ],
    [
     {
      "t": "p",
      "x": "Fast fertig. Womit vergleicht man?"
     },
     {
      "t": "code",
      "code": "if (a.getBestand() > ___)"
     }
    ]
   ],
   "solution": [
    {
     "t": "code",
     "code": "public Artikel groessterBestand()\n{\n    Artikel bester = artikelListe.get(0);\n    for (Artikel a : artikelListe)\n    {\n        if (a.getBestand() > bester.getBestand())\n        {\n            bester = a;\n        }\n    }\n    return bester;\n}"
    },
    {
     "t": "p",
     "x": "b) Bei einer leeren Liste gibt es `get(0)` nicht – das Programm bricht ab. Abhilfe: vorher prüfen, zum Beispiel `if (artikelListe.size() == 0) { return null; }`."
    }
   ]
  },
  {
   "id": "A8",
   "nr": "8",
   "tier": "experte",
   "title": "for-each oder Zählschleife?",
   "min": 5,
   "afb": "III",
   "vh": [
    5
   ],
   "x": {
    "e": "Wann reicht for-each nicht? Wählen Sie aus und begründen Sie.",
    "s": "Entscheiden Sie, bei welcher Aufgabe for-each nicht ausreicht, und begründen Sie.",
    "f": "Entscheiden Sie, bei welcher Aufgabe for-each nicht ausreicht, und begründen Sie."
   },
   "items": [
    {
     "id": "a",
     "type": "mc",
     "lbl": "a",
     "q": "Bei welcher Aufgabe braucht man den Index?",
     "opts": [
      "Nur jeden zweiten Artikel anzeigen.",
      "Alle Artikel anzeigen.",
      "Den Gesamtbestand berechnen.",
      "Die knappen Artikel zählen."
     ],
     "a": [
      0
     ],
     "why": [
      null,
      "Dafür reicht for-each: Jeder Artikel wird einmal angezeigt.",
      "Dafür reicht for-each: Jeder Bestand wird einmal addiert.",
      "Dafür reicht for-each: Jeder Artikel wird einmal geprüft."
     ]
    },
    {
     "id": "b",
     "type": "open",
     "lbl": "b",
     "q": "Begründen Sie Ihre Wahl.",
     "core": false
    }
   ],
   "tips": [
    "for-each gibt Ihnen jeden Artikel, aber nicht seine Position in der Liste.",
    "Bei drei Aufgaben wird jeder Artikel genau einmal gebraucht. Bei welcher kommt es auf die Position an?",
    "„Jeder zweite“ heißt: Index 0, 2, 4 … – dafür braucht man eine Zählschleife mit get(i)."
   ],
   "solution": [
    {
     "t": "p",
     "x": "a) Nur jeden zweiten Artikel anzeigen. b) Dafür braucht man die Position (den Index): `for (int i = 0; i < artikelListe.size(); i = i + 2)` mit `artikelListe.get(i)`. for-each liefert nur die Artikel, nicht ihre Position."
    }
   ]
  }
 ],
 "quiz": [
  {
   "type": "mc",
   "q": "Wie fügt man einen Artikel a zur Liste hinzu?",
   "opts": [
    "liste.add(a);",
    "liste[0] = a;",
    "liste.length = a;",
    "add(liste, a);"
   ],
   "a": [
    0
   ],
   "expl": "add hängt hinten an."
  },
  {
   "type": "mc",
   "q": "Wie viele Einträge hat die Liste?",
   "opts": [
    "liste.size()",
    "liste.length",
    "liste.count",
    "size(liste)"
   ],
   "a": [
    0
   ],
   "expl": "size() bei der ArrayList."
  },
  {
   "type": "mc",
   "q": "Was fehlt, wenn `artikelListe.add(a)` mit einer NullPointerException abbricht?",
   "opts": [
    "Der Konstruktor legt die Liste nicht mit new an.",
    "Der import fehlt.",
    "Der Artikel hat keinen Lieferanten.",
    "for-each fehlt."
   ],
   "a": [
    0
   ],
   "expl": "Ohne new ist die Liste null."
  },
  {
   "type": "mc",
   "q": "Was macht `for (Artikel a : artikelListe)`?",
   "opts": [
    "Sie nimmt nacheinander jeden Artikel der Liste.",
    "Sie zählt von 0 bis 10.",
    "Sie legt eine neue Liste an.",
    "Sie löscht alle Artikel."
   ],
   "a": [
    0
   ],
   "expl": "for-each."
  }
 ],
 "reflexion": {
  "q": "Warum passt eine ArrayList besser zum Lager als ein Array?",
  "a": "Das Sortiment ändert sich: Neue Artikel kommen dazu, andere fallen weg. Eine ArrayList wächst mit, ein Array hat eine feste Länge."
 },
 "eigen": true,
 "bild": {
  "id": "IMG-12.1-E15-01",
  "alt": "Ein Ordner, aus dem eine wachsende Kette von Kärtchen (Rechnungspositionen) hängt.",
  "prompt": "Flache Vektor-Illustration im freundlichen Lehrbuchstil, Pastellfarben (Gelb #FFF1A8, Hellblau #CFE3FF, Mintgrün #D3F2D9, Rosa #FFD6E2) mit Akzenten in Dunkelblau #2B3A8F, klare dunkle Konturen, leicht verspielt, heller Hintergrund (#FBFAF6). Ort: das helle Büro der wheresoft GmbH, eines kleinen Softwarehauses. Personen jugendlich bis jung erwachsen, divers, freundlich. Motiv: Ein Ordner, aus dem eine wachsende Kette von Kärtchen (Rechnungspositionen) hängt. Eine Hand hängt gerade ein weiteres Kärtchen an (dynamische Liste). Kein Text, keine Buchstaben, keine Ziffern, keine Logos im Bild.",
  "format": "16:9, mindestens 1600 × 900 Pixel"
 }
};
