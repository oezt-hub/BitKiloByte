/* 12.1-E16 (erzeugt mit tools/reihen/r4.js) */
window.CONTENT = window.CONTENT || {};
window.CONTENT["12.1-E16"] = {
 "situation": "Ein Lieferschein kommt: 5 Barcode-Scanner gehen raus.",
 "ziel": {
  "e": "Am Ende der Lerneinheit findet Ihr Lager einen Artikel über seine Nummer und bucht den Warenausgang.",
  "s": "Am Ende der Lerneinheit können Sie in einer Liste nach einem Artikel suchen, ihn aktualisieren, mit null umgehen und eine gefilterte Nachbestellliste ausgeben."
 },
 "ichkann": [
  "Ich kann einen Artikel in einer Liste über seine Nummer suchen.",
  "Ich kann mit `null` prüfen, ob etwas gefunden wurde.",
  "Ich kann alle knappen Artikel eines Lieferanten ausgeben."
 ],
 "begriffe": [
  "ArrayList",
  "for-each",
  "Assoziation"
 ],
 "einstieg": [
  {
   "id": "a",
   "type": "mc",
   "lbl": "a",
   "q": "Was liefert `a.getLieferant().getFirma()`?",
   "opts": [
    "den Firmennamen des Lieferanten von Artikel a",
    "die Artikelnummer",
    "das Lieferant-Objekt",
    "nichts, weil getFirma() void ist"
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
    "e": "Herr Lindner sucht im Regal den Karton mit der Nummer 2002. Wie geht er vor? Was macht er, wenn es die Nummer gar nicht gibt?",
    "s": "Herr Lindner sucht im Regal den Karton mit der Artikelnummer 2002. Beschreiben Sie sein Vorgehen – auch für den Fall, dass es die Nummer gar nicht gibt.",
    "f": "Herr Lindner sucht im Regal den Karton mit der Artikelnummer 2002. Beschreiben Sie sein Vorgehen – auch für den Fall, dass es die Nummer gar nicht gibt."
   }
  }
 ],
 "einstiegLsg": [
  {
   "t": "ul",
   "items": [
    "a) den Firmennamen des Lieferanten von Artikel a",
    "b) Er schaut einen Karton nach dem anderen an, bis die Nummer passt. Ist er am Ende angekommen, ohne sie zu finden, gibt es den Artikel nicht."
   ]
  }
 ],
 "info": [
  {
   "title": "Einen Artikel über seine Nummer finden",
   "blocks": [
    {
     "t": "code",
     "code": "public Artikel suche(int artikelnr)\n{\n    for (Artikel a : artikelListe)\n    {\n        if (a.getArtikelnr() == artikelnr)\n        {\n            return a;\n        }\n    }\n    return null;\n}",
     "title": "in Lager"
    },
    {
     "t": "ul",
     "items": [
      {
       "e": "Die Schleife schaut jeden Artikel an. Passt die Nummer, gibt `return a;` ihn sofort zurück. Die Methode ist dann fertig.",
       "s": "Die Schleife prüft jeden Artikel. Passt die Nummer, gibt `return a;` den Artikel sofort zurück – die Methode endet damit.",
       "f": "Die Schleife prüft jeden Artikel. Passt die Nummer, gibt `return a;` den Artikel sofort zurück – die Methode endet damit."
      },
      {
       "e": "Hat kein Artikel gepasst, kommt `return null;` nach der Schleife. `null` heißt: **kein Objekt**.",
       "s": "Erst wenn **alle** Artikel geprüft sind und keiner passt, folgt nach der Schleife `return null;`. `null` bedeutet: Hier ist **kein Objekt**.",
       "f": "Erst wenn **alle** Artikel geprüft sind und keiner passt, folgt nach der Schleife `return null;`. `null` bedeutet: Hier ist **kein Objekt**."
      }
     ]
    },
    {
     "t": "box",
     "kind": "merke",
     "x": {
      "e": "Suchen: jeden Artikel prüfen. Nichts gefunden: null.",
      "s": "**Lineare Suche:** jedes Element der Reihe nach prüfen. Bei einem Treffer wird es zurückgegeben, sonst nach der Schleife `null`.",
      "f": "**Lineare Suche:** jedes Element der Reihe nach prüfen. Bei einem Treffer wird es zurückgegeben, sonst nach der Schleife `null`."
     }
    },
    {
     "t": "anim",
     "kind": "bild",
     "title": "Wie suche() durch die Liste geht",
     "szene": "<div><p class=\"ba-t\">artikelListe</p><div class=\"ba-liste\"><div class=\"ba-heim\"><span class=\"ba-zg\" data-w=\"a\" data-k=\"zg\" data-h>a</span></div><div class=\"ba-platz\" data-p=\"p0\" style=\"grid-column:1\"></div><div class=\"ba-platz\" data-p=\"p1\"></div><div class=\"ba-platz\" data-p=\"p2\"></div><div class=\"ba-o k\" data-k=\"k0\"><p>artikelnr = 2001</p><p>\"Barcode-Scanner\"</p></div><div class=\"ba-o k\" data-k=\"k1\"><p>artikelnr = 2002</p><p>\"Etikettendrucker\"</p></div><div class=\"ba-o k\" data-k=\"k2\"><p>artikelnr = 2003</p><p>\"Thermorollen\"</p></div></div></div>\n<div class=\"ba-2\"><div><p class=\"ba-t p\">In der Klasse Lager</p><div class=\"ba-b\" data-m=\"su\"><div class=\"ba-z\" data-z=\"s1\">public Artikel suche(int artikelnr)</div><div class=\"ba-z i1\" data-z=\"s2\">for (Artikel a : artikelListe)</div><div class=\"ba-z i2\" data-z=\"s3\">if (a.getArtikelnr() == artikelnr)</div><div class=\"ba-z i3\" data-z=\"s4\">return a;</div><div class=\"ba-z i1\" data-z=\"s5\">return <span class=\"k\" data-k=\"rn\">null</span>;</div></div></div>\n<div><p class=\"ba-t w\">In main</p><div class=\"ba-b\"><div class=\"ba-z\" data-z=\"m1\">Artikel x = lager.suche(<span class=\"k\" data-k=\"g1\">2002</span>);  <span class=\"k g\" data-k=\"e1\" data-h>Artikel 2002</span></div><div class=\"ba-z\" data-z=\"m2\">Artikel y = lager.suche(<span class=\"k\" data-k=\"g2\">2099</span>);  <span class=\"k r\" data-k=\"e2\" data-h>null</span></div></div><div class=\"ba-o\" style=\"margin-top:10px\"><p>artikelnr = <span class=\"k\" data-k=\"nr\">–</span></p><p><small>Vergleich:&nbsp;</small><span class=\"k\" data-k=\"vg\">–</span></p></div></div></div>",
     "steps": [
      {
       "x": "Im Lager liegen drei Artikel. main sucht zuerst die Nummer 2002 und danach die Nummer 2099."
      },
      {
       "x": "main ruft `suche(2002)` auf. Die gesuchte Nummer steht jetzt im Parameter `artikelnr`.",
       "z": [
        "m1",
        "s1"
       ],
       "m": [
        "su"
       ],
       "f": {
        "g1": "w",
        "nr": "w"
       },
       "t": {
        "nr": "2002"
       },
       "flug": [
        [
         "2002",
         "g1",
         "nr",
         "w"
        ]
       ]
      },
      {
       "x": "Die Schleife beginnt. `a` steht für den ersten Artikel. Seine Nummer passt nicht.",
       "z": [
        "m1",
        "s3"
       ],
       "m": [
        "su"
       ],
       "f": {
        "k0": "w",
        "vg": "r"
       },
       "t": {
        "nr": "2002",
        "vg": "2001 == 2002 → falsch"
       },
       "an": [
        "zg"
       ],
       "ort": {
        "a": "p0"
       }
      },
      {
       "x": "`a` rückt zum nächsten Artikel. Jetzt stimmen die Nummern überein.",
       "z": [
        "m1",
        "s3"
       ],
       "m": [
        "su"
       ],
       "f": {
        "k1": "g",
        "vg": "g"
       },
       "t": {
        "nr": "2002",
        "vg": "2002 == 2002 → wahr"
       },
       "an": [
        "zg"
       ],
       "ort": {
        "a": "p1"
       }
      },
      {
       "x": "`return a;` gibt den gefundenen Artikel zurück. Die Methode ist damit **sofort** fertig, 2003 wird nicht mehr geprüft.",
       "z": [
        "m1",
        "s4"
       ],
       "m": [
        "su"
       ],
       "f": {
        "k1": "g",
        "k2": "aus"
       },
       "t": {
        "nr": "2002",
        "vg": "2002 == 2002 → wahr"
       },
       "an": [
        "zg",
        "e1"
       ],
       "ort": {
        "a": "p1"
       },
       "flug": [
        [
         "Artikel 2002",
         "k1",
         "e1",
         "g"
        ]
       ]
      },
      {
       "x": "Zweite Suche: main ruft `suche(2099)` auf. Diese Nummer gibt es im Lager nicht.",
       "z": [
        "m2",
        "s1"
       ],
       "m": [
        "su"
       ],
       "f": {
        "g2": "w",
        "nr": "w"
       },
       "t": {
        "nr": "2099"
       },
       "an": [
        "e1"
       ],
       "flug": [
        [
         "2099",
         "g2",
         "nr",
         "w"
        ]
       ]
      },
      {
       "x": "Die Schleife beginnt wieder vorn. Der erste Artikel passt nicht.",
       "z": [
        "m2",
        "s3"
       ],
       "m": [
        "su"
       ],
       "f": {
        "k0": "w",
        "vg": "r"
       },
       "t": {
        "nr": "2099",
        "vg": "2001 == 2099 → falsch"
       },
       "an": [
        "zg",
        "e1"
       ],
       "ort": {
        "a": "p0"
       }
      },
      {
       "x": "Auch der zweite Artikel passt nicht.",
       "z": [
        "m2",
        "s3"
       ],
       "m": [
        "su"
       ],
       "f": {
        "k1": "w",
        "vg": "r"
       },
       "t": {
        "nr": "2099",
        "vg": "2002 == 2099 → falsch"
       },
       "an": [
        "zg",
        "e1"
       ],
       "ort": {
        "a": "p1"
       }
      },
      {
       "x": "Und der dritte passt ebenfalls nicht. Danach gibt es keinen weiteren Artikel.",
       "z": [
        "m2",
        "s3"
       ],
       "m": [
        "su"
       ],
       "f": {
        "k2": "w",
        "vg": "r"
       },
       "t": {
        "nr": "2099",
        "vg": "2003 == 2099 → falsch"
       },
       "an": [
        "zg",
        "e1"
       ],
       "ort": {
        "a": "p2"
       }
      },
      {
       "x": "Erst **nach** der Schleife kommt `return null;`. Das heißt: Es wurde kein Artikel gefunden.",
       "z": [
        "m2",
        "s5"
       ],
       "m": [
        "su"
       ],
       "t": {
        "nr": "2099"
       },
       "an": [
        "e1",
        "e2"
       ],
       "flug": [
        [
         "null",
         "rn",
         "e2",
         "r"
        ]
       ]
      }
     ],
     "quiz": {
      "4": {
       "q": "Der Artikel 2002 ist gefunden. Prüft die Schleife danach noch den Artikel 2003?",
       "opts": [
        "Ja, die Schleife läuft immer bis zum Ende",
        "Nein, return beendet die Methode"
       ],
       "ok": 1,
       "why": "return beendet die ganze Methode, also auch die Schleife."
      }
     }
    }
   ]
  },
  {
   "title": "Finden und ändern: den Warenausgang buchen",
   "blocks": [
    {
     "t": "code",
     "code": "public void auslagern(int artikelnr, int menge)\n{\n    Artikel a = suche(artikelnr);\n    if (a != null)\n    {\n        a.auslagern(menge);\n    }\n    else\n    {\n        System.out.println(\"Artikel \" + artikelnr + \" nicht gefunden.\");\n    }\n}",
     "title": "in Lager"
    },
    {
     "t": "p",
     "x": {
      "e": "Erst wird gesucht. Nur wenn etwas gefunden wurde (`a != null`), wird ausgelagert. Sonst kommt eine Meldung.",
      "s": "Erst wird der Artikel gesucht. Nur wenn die Suche etwas gefunden hat (`a != null`), wird der Bestand verringert – sonst meldet das Lager die unbekannte Nummer.",
      "f": "Erst wird der Artikel gesucht. Nur wenn die Suche etwas gefunden hat (`a != null`), wird der Bestand verringert – sonst meldet das Lager die unbekannte Nummer."
     }
    },
    {
     "t": "box",
     "kind": "achtung",
     "x": {
      "e": "Ohne die Prüfung stürzt das Programm bei einer falschen Nummer ab (**NullPointerException**).",
      "s": "Ohne die Prüfung auf null würde bei einer unbekannten Nummer `null.auslagern(menge)` aufgerufen – das Programm bricht mit einer **NullPointerException** ab.",
      "f": "Ohne die Prüfung auf null würde bei einer unbekannten Nummer `null.auslagern(menge)` aufgerufen – das Programm bricht mit einer **NullPointerException** ab."
     }
    }
   ]
  },
  {
   "title": "Filtern: die Nachbestellliste",
   "blocks": [
    {
     "t": "code",
     "code": "public void knappeVonLieferant(String firma)\n{\n    for (Artikel a : artikelListe)\n    {\n        if (a.istKnapp() && a.getLieferant().getFirma().equals(firma))\n        {\n            a.anzeigen();\n        }\n    }\n}",
     "title": "in Lager"
    },
    {
     "t": "ul",
     "items": [
      {
       "e": "`&&` heißt „und“: Der Artikel muss knapp sein **und** vom richtigen Lieferanten kommen.",
       "s": "`&&` verknüpft zwei Bedingungen: Der Artikel muss knapp sein **und** vom gesuchten Lieferanten kommen.",
       "f": "`&&` verknüpft zwei Bedingungen: Der Artikel muss knapp sein **und** vom gesuchten Lieferanten kommen."
      },
      {
       "e": "Texte vergleicht man mit `equals`, nicht mit `==`.",
       "s": "Texte (Strings) vergleicht man mit `equals`, nicht mit `==`. `==` prüft nur, ob es dasselbe Objekt ist.",
       "f": "Texte (Strings) vergleicht man mit `equals`, nicht mit `==`. `==` prüft nur, ob es dasselbe Objekt ist."
      }
     ]
    }
   ]
  },
  {
   "title": "Testen",
   "blocks": [
    {
     "t": "code",
     "code": "public class LagerTest\n{\n    public static void main(String[] args)\n    {\n        Lieferant l1 = new Lieferant(71, \"Scantec GmbH\", \"Bielefeld\");\n        Lieferant l2 = new Lieferant(72, \"Printwerk AG\", \"Essen\");\n        Lager lager = new Lager();\n        lager.hinzufuegen(new Artikel(2001, \"Barcode-Scanner\", 8, l1));\n        lager.hinzufuegen(new Artikel(2002, \"Etikettendrucker\", 3, l2));\n        lager.hinzufuegen(new Artikel(2003, \"Thermorollen\", 40, l2));\n        System.out.println(\"Bestand: \" + lager.gesamtBestand() + \" Stück\");\n        lager.auslagern(2001, 5);\n        lager.auslagern(2099, 1);\n        System.out.println(\"Bestand: \" + lager.gesamtBestand() + \" Stück\");\n        lager.knappeVonLieferant(\"Printwerk AG\");\n    }\n}",
     "title": "LagerTest.java",
     "out": "Bestand: 51 Stück\nArtikel 2099 nicht gefunden.\nBestand: 46 Stück\n2002 | Etikettendrucker | 3 Stück | Printwerk AG"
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
        "+ gesamtBestand() : int",
        "+ suche(artikelnr : int) : Artikel",
        "+ auslagern(artikelnr : int, menge : int) : void",
        "+ knappeVonLieferant(firma : String) : void"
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
      },
      {
       "name": "Lieferant",
       "attrs": [
        "- nummer : int",
        "- firma : String",
        "- ort : String"
       ],
       "meths": [
        "+ Lieferant(nummer : int, firma : String, ort : String)",
        "+ getFirma() : String",
        "+ getOrt() : String",
        "+ setOrt(ort : String) : void"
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
      },
      {
       "a": 1,
       "b": 2,
       "type": "assoc",
       "dir": true,
       "la": "*",
       "lb": "1",
       "label": "kommt von"
      }
     ],
     "cap": "Die fertige Lagerverwaltung"
    }
   ]
  }
 ],
 "aufgaben": [
  {
   "id": "A1",
   "nr": "1",
   "tier": "basis",
   "title": "Wie läuft die Suche?",
   "min": 4,
   "afb": "I",
   "vh": [
    1
   ],
   "x": {
    "e": "Im Lager stehen die Artikel 2001, 2002 und 2003 – in dieser Reihenfolge.",
    "s": "Das Lager enthält die Artikel 2001, 2002 und 2003 in dieser Reihenfolge. Verfolgen Sie die Suche.",
    "f": "Das Lager enthält die Artikel 2001, 2002 und 2003 in dieser Reihenfolge. Verfolgen Sie die Suche."
   },
   "items": [
    {
     "id": "a",
     "type": "field",
     "lbl": "a",
     "q": "Wie viele Artikel prüft `suche(2002)`?",
     "num": 2
    },
    {
     "id": "b",
     "type": "field",
     "lbl": "b",
     "q": "Wie viele Artikel prüft `suche(2099)`?",
     "num": 3
    },
    {
     "id": "c",
     "type": "mc",
     "lbl": "c",
     "q": "Was liefert `suche(2099)`?",
     "opts": [
      "null",
      "0",
      "den letzten Artikel, 2003",
      "eine Fehlermeldung"
     ],
     "a": [
      0
     ],
     "why": [
      null,
      "Die Methode liefert einen Artikel oder null – keine Zahl.",
      "Der letzte Artikel hat nicht die Nummer 2099. Wird nichts gefunden, kommt null.",
      "suche gibt selbst nichts aus. Sie liefert null zurück."
     ]
    }
   ],
   "tips": [
    "Die Schleife beginnt beim ersten Artikel. Bei einem Treffer endet die Methode sofort.",
    "suche(2002): 2001 passt nicht, 2002 passt – Schluss. suche(2099): Passt einer der drei?",
    "Bei 2099 werden alle drei Artikel geprüft. Danach steht `return null;`."
   ],
   "solution": [
    {
     "t": "p",
     "x": "a) 2 (2001, dann 2002 – Treffer) b) 3 (alle) c) null"
    }
   ]
  },
  {
   "id": "A2",
   "nr": "2",
   "tier": "basis",
   "title": "Die Suche zusammensetzen",
   "min": 5,
   "afb": "I",
   "vh": [
    3
   ],
   "x": {
    "e": "Bauen Sie die Methode `suche`. Drei Bausteine passen nicht.",
    "s": "Setzen Sie die Methode `suche` aus den Bausteinen zusammen. Drei Bausteine sind Ablenker.",
    "f": "Setzen Sie die Methode `suche` aus den Bausteinen zusammen. Drei Bausteine sind Ablenker."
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
       "head": "public Artikel suche(int artikelnr)\n{",
       "foot": "}",
       "want": [
        "    for (Artikel a : artikelListe)",
        "    {",
        "        if (a.getArtikelnr() == artikelnr)",
        "        {",
        "            return a;",
        "        }",
        "    }",
        "    return null;"
       ],
       "ord": true,
       "ordWhy": "`return null;` steht nach der Schleife – erst wenn alle Artikel geprüft sind.",
       "ph": "Bausteine hierher ziehen"
      }
     ],
     "cards": [
      {
       "id": "p0",
       "x": "    for (Artikel a : artikelListe)"
      },
      {
       "id": "p1",
       "x": "    {"
      },
      {
       "id": "p2",
       "x": "        if (a.getArtikelnr() == artikelnr)"
      },
      {
       "id": "p3",
       "x": "        {"
      },
      {
       "id": "p4",
       "x": "            return a;"
      },
      {
       "id": "p5",
       "x": "        }"
      },
      {
       "id": "p6",
       "x": "    }"
      },
      {
       "id": "p7",
       "x": "    return null;"
      },
      {
       "id": "d0",
       "x": "        if (a.getArtikelnr() = artikelnr)",
       "why": "`=` speichert einen Wert. Zum Vergleichen braucht man `==`."
      },
      {
       "id": "d1",
       "x": "    for (Artikel a ; artikelListe)",
       "why": "In der for-each-Schleife steht ein Doppelpunkt: `for (Artikel a : artikelListe)`."
      },
      {
       "id": "d2",
       "x": "            return artikelnr;",
       "why": "Die Methode liefert den Artikel, nicht seine Nummer. Der Rückgabetyp ist `Artikel`."
      }
     ]
    }
   ],
   "tips": [
    "Außen die for-each-Schleife, darin die Prüfung. `return null;` kommt ganz am Ende.",
    [
     {
      "t": "p",
      "x": "Das Gerüst:"
     },
     {
      "t": "code",
      "code": "for (Artikel a : artikelListe)\n{\n    if (___)\n    {\n        return ___;\n    }\n}\nreturn ___;"
     }
    ],
    [
     {
      "t": "p",
      "x": "Fast fertig. Welche Bedingung prüft die Nummer?"
     },
     {
      "t": "code",
      "code": "if (a.getArtikelnr() ___ artikelnr)"
     }
    ]
   ],
   "solution": [
    {
     "t": "code",
     "code": "public Artikel suche(int artikelnr)\n{\n    for (Artikel a : artikelListe)\n    {\n        if (a.getArtikelnr() == artikelnr)\n        {\n            return a;\n        }\n    }\n    return null;\n}"
    }
   ]
  },
  {
   "id": "A3",
   "nr": "3",
   "tier": "basis",
   "title": "Suchen und auslagern",
   "min": 10,
   "afb": "I",
   "vh": [
    3
   ],
   "pc": true,
   "produkt": true,
   "x": {
    "e": "Schreiben Sie `suche` und `auslagern` in Ihr Lager. **🔍 Code prüfen** testet: auslagern(2001, 5), dann gesamtBestand() und die unbekannte Nummer 2099.",
    "s": "Ergänzen Sie in der Klasse Lager die Methoden `suche` und `auslagern` aus der Information. **🔍 Code prüfen** testet `auslagern(2001, 5)`, danach `gesamtBestand()` – und eine unbekannte Nummer wie 2099.",
    "f": "Ergänzen Sie in der Klasse Lager die Methoden `suche` und `auslagern` aus der Information. **🔍 Code prüfen** testet `auslagern(2001, 5)`, danach `gesamtBestand()` – und eine unbekannte Nummer wie 2099."
   },
   "items": [
    {
     "id": "c",
     "type": "code",
     "q": "Ihre Methoden:",
     "starter": "",
     "checks": [
      {
       "re": "public\\s+Artikel\\s+suche\\s*\\(\\s*int\\s+\\w+\\s*\\)",
       "ok": "suche liefert einen Artikel",
       "bad": "public Artikel suche(int artikelnr)",
       "tip": {
        "e": "Der Kopf von suche stimmt noch nicht. Die Methode gibt einen Artikel zurück. Sie bekommt die Artikelnummer als ganze Zahl.",
        "s": "Der Kopf von suche passt noch nicht. Die Methode liefert einen Artikel und bekommt die Artikelnummer als ganze Zahl."
       }
      },
      {
       "re": "return\\s+null\\s*;",
       "ok": "return null, wenn nichts gefunden",
       "bad": "return null; nach der Schleife",
       "tip": {
        "e": "Es fehlt der Fall „nichts gefunden“. Passt nach der Schleife kein Artikel, gibt suche null zurück.",
        "s": "Es fehlt der Fall „nichts gefunden“. Steht nach der Schleife fest, dass kein Artikel passt, liefert suche null."
       }
      },
      {
       "re": "public\\s+void\\s+auslagern\\s*\\(\\s*int\\s+\\w+\\s*,\\s*int\\s+\\w+\\s*\\)",
       "ok": "auslagern mit Nummer und Menge",
       "bad": "public void auslagern(int artikelnr, int menge)",
       "tip": {
        "e": "Der Kopf von auslagern stimmt noch nicht. Die Methode gibt nichts zurück. Sie bekommt Nummer und Menge als ganze Zahlen.",
        "s": "Der Kopf von auslagern passt noch nicht. Die Methode gibt nichts zurück und bekommt Artikelnummer und Menge als ganze Zahlen."
       }
      },
      {
       "re": "!=\\s*null",
       "ok": "Prüfung auf null",
       "bad": "if (a != null)",
       "tip": {
        "e": "auslagern prüft noch nicht, ob suche einen Artikel gefunden hat.",
        "s": "auslagern prüft noch nicht, ob suche überhaupt einen Artikel gefunden hat."
       }
      }
     ],
     "fb": [
      [
       "getArtikelnr\\s*\\(\\s*\\)\\s*=\\s*[^=]",
       "Zum Vergleichen braucht man `==`."
      ],
      [
       "suche\\s*\\([^)]*\\)\\s*\\.\\s*auslagern",
       "Prüfen Sie erst, ob suche etwas gefunden hat. Sonst stürzt das Programm bei einer falschen Nummer ab."
      ]
     ]
    },
    {
     "id": "d",
     "type": "probe",
     "q": "ByteBach testet Ihren Code:",
     "tests": [
      {
       "t": "`auslagern(2001, 5)`: Der Bestand von 2001 ist danach 3.",
       "code": "Lieferant l1 = new Lieferant(71, \"Scantec GmbH\", \"Bielefeld\");\nLieferant l2 = new Lieferant(72, \"Printwerk AG\", \"Essen\");\nLager lager = new Lager();\nlager.hinzufuegen(new Artikel(2001, \"Barcode-Scanner\", 8, l1));\nlager.hinzufuegen(new Artikel(2002, \"Etikettendrucker\", 3, l2));\nlager.hinzufuegen(new Artikel(2003, \"Thermorollen\", 40, l2));\nlager.auslagern(2001, 5);\nSystem.out.println(lager.suche(2001).getBestand());",
       "expect": "3"
      },
      {
       "t": "`gesamtBestand()` liefert danach 46.",
       "code": "Lieferant l1 = new Lieferant(71, \"Scantec GmbH\", \"Bielefeld\");\nLieferant l2 = new Lieferant(72, \"Printwerk AG\", \"Essen\");\nLager lager = new Lager();\nlager.hinzufuegen(new Artikel(2001, \"Barcode-Scanner\", 8, l1));\nlager.hinzufuegen(new Artikel(2002, \"Etikettendrucker\", 3, l2));\nlager.hinzufuegen(new Artikel(2003, \"Thermorollen\", 40, l2));\nlager.auslagern(2001, 5);\nSystem.out.println(lager.gesamtBestand());",
       "expect": "46"
      },
      {
       "t": "`auslagern(2099, 1)` meldet: Artikel 2099 nicht gefunden.",
       "code": "Lieferant l1 = new Lieferant(71, \"Scantec GmbH\", \"Bielefeld\");\nLieferant l2 = new Lieferant(72, \"Printwerk AG\", \"Essen\");\nLager lager = new Lager();\nlager.hinzufuegen(new Artikel(2001, \"Barcode-Scanner\", 8, l1));\nlager.hinzufuegen(new Artikel(2002, \"Etikettendrucker\", 3, l2));\nlager.hinzufuegen(new Artikel(2003, \"Thermorollen\", 40, l2));\nlager.auslagern(2099, 1);",
       "expect": "Artikel 2099 nicht gefunden."
      }
     ]
    }
   ],
   "tips": [
    "Beide Methoden stehen in der Information. suche kommt vor auslagern, weil auslagern suche benutzt.",
    [
     {
      "t": "p",
      "x": "Das Gerüst von auslagern:"
     },
     {
      "t": "code",
      "code": "public void auslagern(int artikelnr, int menge)\n{\n    Artikel a = ___;\n    if (___)\n    {\n        a.auslagern(menge);\n    }\n    else\n    {\n        System.out.println(\"Artikel \" + artikelnr + \" nicht gefunden.\");\n    }\n}"
     }
    ],
    [
     {
      "t": "p",
      "x": "Fast fertig. Erst suchen, dann prüfen:"
     },
     {
      "t": "code",
      "code": "Artikel a = suche(artikelnr);\nif (a ___ null)"
     }
    ]
   ],
   "tip3s": [
    {
     "t": "p",
     "x": "suche durchläuft die Liste und liefert den Artikel oder null. auslagern sucht zuerst und lagert nur aus, wenn etwas gefunden wurde."
    }
   ],
   "solution": [
    {
     "t": "code",
     "code": "public Artikel suche(int artikelnr)\n{\n    for (Artikel a : artikelListe)\n    {\n        if (a.getArtikelnr() == artikelnr)\n        {\n            return a;\n        }\n    }\n    return null;\n}\n\npublic void auslagern(int artikelnr, int menge)\n{\n    Artikel a = suche(artikelnr);\n    if (a != null)\n    {\n        a.auslagern(menge);\n    }\n    else\n    {\n        System.out.println(\"Artikel \" + artikelnr + \" nicht gefunden.\");\n    }\n}",
     "title": "in Lager"
    }
   ]
  },
  {
   "id": "A4",
   "nr": "4",
   "tier": "standard",
   "title": "Was passiert wann?",
   "min": 5,
   "afb": "II",
   "vh": [
    3
   ],
   "x": {
    "e": "Ziehen Sie die Anweisungen an die richtige Stelle in `auslagern`. Zwei Bausteine passen nicht.",
    "s": "Ordnen Sie die Anweisungen der richtigen Stelle in `auslagern` zu. Zwei Bausteine gehören nirgends hin.",
    "f": "Ordnen Sie die Anweisungen der richtigen Stelle in `auslagern` zu. Zwei Bausteine gehören nirgends hin."
   },
   "items": [
    {
     "id": "a",
     "type": "dd",
     "lbl": null,
     "q": null,
     "lay": "nest",
     "zones": [
      {
       "id": "vor",
       "label": "zuerst",
       "want": [
        "Artikel a = suche(artikelnr);"
       ],
       "ph": "hierher ziehen"
      },
      {
       "id": "dann",
       "label": "wenn der Artikel gefunden wurde",
       "want": [
        "a.auslagern(menge);"
       ],
       "ph": "hierher ziehen"
      },
      {
       "id": "sonst",
       "label": "sonst",
       "want": [
        "System.out.println(\"Artikel \" + artikelnr + \" nicht gefunden.\");"
       ],
       "ph": "hierher ziehen"
      }
     ],
     "cards": [
      {
       "id": "c1",
       "x": "Artikel a = suche(artikelnr);",
       "fb": {
        "dann": "Erst muss gesucht werden. Sonst gibt es a im if noch gar nicht.",
        "sonst": "Erst muss gesucht werden, bevor man prüfen kann."
       }
      },
      {
       "id": "c2",
       "x": "a.auslagern(menge);",
       "fb": {
        "sonst": "Im else-Zweig ist a null. Dann kann man nicht auslagern.",
        "vor": "Vorher muss geprüft werden, ob a gefunden wurde."
       }
      },
      {
       "id": "c3",
       "x": "System.out.println(\"Artikel \" + artikelnr + \" nicht gefunden.\");",
       "fb": {
        "dann": "Wenn der Artikel gefunden wurde, ist die Meldung falsch."
       }
      },
      {
       "id": "d1",
       "x": "a.auslagern(artikelnr);",
       "why": "Ausgelagert wird die Menge, nicht die Artikelnummer."
      },
      {
       "id": "d2",
       "x": "suche(artikelnr).auslagern(menge);",
       "why": "Gibt es den Artikel nicht, liefert suche null – dann bricht das Programm mit einer NullPointerException ab."
      }
     ],
     "frame": {
      "cls": "methode",
      "head": "public void auslagern(int artikelnr, int menge)\n{",
      "foot": "}",
      "kids": [
       {
        "zone": "vor"
       },
       {
        "cls": "wenn",
        "head": "if (a != null)\n{",
        "foot": "}",
        "kids": [
         {
          "zone": "dann"
         }
        ]
       },
       {
        "cls": "wenn sonst",
        "head": "else\n{",
        "foot": "}",
        "kids": [
         {
          "zone": "sonst"
         }
        ]
       }
      ]
     }
    }
   ],
   "tips": [
    "Zuerst muss das Lager den Artikel finden. Dann entscheidet das if, ob ausgelagert werden kann.",
    "Die erste Anweisung speichert das Ergebnis der Suche in a. Was passiert, wenn a nicht null ist?",
    "Oben: `Artikel a = suche(artikelnr);` Im if-Zweig: `a.auslagern(menge);` Was bleibt für den else-Zweig?"
   ],
   "solution": [
    {
     "t": "code",
     "code": "public void auslagern(int artikelnr, int menge)\n{\n    Artikel a = suche(artikelnr);\n    if (a != null)\n    {\n        a.auslagern(menge);\n    }\n    else\n    {\n        System.out.println(\"Artikel \" + artikelnr + \" nicht gefunden.\");\n    }\n}"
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
    "s": "Finden Sie die vier Fehler.",
    "f": "Finden Sie die vier Fehler."
   },
   "items": [
    {
     "id": "a",
     "type": "bugs",
     "lines": [
      "public Artikel suche(int artikelnr)",
      "{",
      "    for (Artikel a : artikelListe)",
      "    {",
      "        if (a.getArtikelnr() = artikelnr)",
      "        {",
      "            return a;",
      "        }",
      "        return null;",
      "    }",
      "}",
      "// in auslagern:",
      "suche(artikelnr).auslagern(menge);",
      "// in knappeVonLieferant:",
      "if (a.istKnapp() && a.getLieferant().getFirma() == firma)"
     ],
     "errors": {
      "5": "Zum Vergleichen braucht man ==.",
      "9": "return null; steht in der Schleife. Dann wird nur der erste Artikel geprüft. Es gehört nach die Schleife.",
      "13": "Ohne Prüfung auf null stürzt das Programm bei einer unbekannten Nummer ab. Erst suchen, dann if (a != null).",
      "15": "Texte vergleicht man mit equals: a.getLieferant().getFirma().equals(firma)"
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
    "Prüfen Sie: Vergleich, Stelle von `return null;`, Umgang mit null und den Vergleich von Texten.",
    "Ein Fehler steckt in der if-Bedingung der Suche. Wie viele Artikel prüft die Schleife, wenn `return null;` in der Schleife steht?",
    "Fehler in den Zeilen 5 und 9. In Zeile 13 fehlt die Prüfung auf null, in Zeile 15 werden Texte mit == verglichen."
   ],
   "solution": [
    {
     "t": "ul",
     "items": [
      "Zeile 5: `==`",
      "Zeile 9: `return null;` nach die Schleife",
      "Zeile 13: `Artikel a = suche(artikelnr); if (a != null) { a.auslagern(menge); }`",
      "Zeile 15: `a.getLieferant().getFirma().equals(firma)`"
     ]
    }
   ]
  },
  {
   "id": "A6",
   "nr": "6",
   "tier": "standard",
   "title": "Die Nachbestellliste",
   "min": 10,
   "afb": "II",
   "vh": [
    3
   ],
   "pc": true,
   "produkt": true,
   "x": {
    "e": "Schreiben Sie `knappeVonLieferant(String firma)`. Sie zeigt alle knappen Artikel eines Lieferanten. Testen Sie mit „Printwerk AG“.",
    "s": "Herr Lindner bestellt bei jedem Lieferanten einmal pro Woche nach. Schreiben Sie die Methode `knappeVonLieferant(String firma)`, die alle knappen Artikel dieses Lieferanten anzeigt. Testen Sie mit „Printwerk AG“ und „Scantec GmbH“.",
    "f": "Herr Lindner bestellt bei jedem Lieferanten einmal pro Woche nach. Schreiben Sie die Methode `knappeVonLieferant(String firma)`, die alle knappen Artikel dieses Lieferanten anzeigt. Testen Sie mit „Printwerk AG“ und „Scantec GmbH“."
   },
   "items": [
    {
     "id": "c",
     "type": "code",
     "q": "Ihre Methode:",
     "starter": "",
     "checks": [
      {
       "re": "public\\s+void\\s+knappeVonLieferant\\s*\\(\\s*String\\s+\\w+\\s*\\)",
       "ok": "Methodenkopf richtig",
       "bad": "public void knappeVonLieferant(String firma)",
       "tip": {
        "e": "Der Kopf von knappeVonLieferant stimmt noch nicht. Die Methode gibt nichts zurück. Sie bekommt den Namen der Firma als Text.",
        "s": "Der Kopf von knappeVonLieferant passt noch nicht. Die Methode gibt nichts zurück und bekommt den Namen der Firma als Text."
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
       "ok": "nur knappe Artikel",
       "bad": "a.istKnapp()",
       "tip": {
        "e": "Es werden noch nicht nur die knappen Artikel ausgewählt. Fragen Sie jeden Artikel, ob er knapp ist.",
        "s": "Es werden noch nicht nur die knappen Artikel ausgewählt. Fragen Sie jeden Artikel, ob er knapp ist."
       }
      },
      {
       "re": "getLieferant\\s*\\(\\s*\\)\\s*\\.\\s*getFirma\\s*\\(\\s*\\)\\s*\\.\\s*equals\\s*\\(",
       "ok": "Firma mit equals verglichen",
       "bad": "a.getLieferant().getFirma().equals(firma)",
       "tip": {
        "e": "Die Firma wird noch nicht richtig verglichen. Fragen Sie den Artikel nach dem Lieferanten und den Lieferanten nach der Firma. Vergleichen Sie mit equals.",
        "s": "Die Firma wird noch nicht richtig verglichen. Fragen Sie den Artikel nach seinem Lieferanten, den Lieferanten nach der Firma, und vergleichen Sie mit equals."
       }
      }
     ],
     "fb": [
      [
       "getFirma\\s*\\(\\s*\\)\\s*==",
       "Texte vergleicht man mit equals: a.getLieferant().getFirma().equals(firma)"
      ],
      [
       "a\\.getFirma\\s*\\(",
       "Der Artikel kennt die Firma nicht selbst. Fragen Sie seinen Lieferanten: a.getLieferant().getFirma()"
      ],
      [
       "\\|\\|",
       "Mit || reicht eine Bedingung. Der Artikel muss aber knapp sein und vom Lieferanten kommen: &&."
      ]
     ]
    }
   ],
   "tips": [
    "Das ist ein Filter: jeden Artikel prüfen und nur die passenden anzeigen. Zwei Bedingungen müssen gleichzeitig stimmen.",
    [
     {
      "t": "p",
      "x": "Das Gerüst:"
     },
     {
      "t": "code",
      "code": "public void knappeVonLieferant(String firma)\n{\n    for (Artikel a : artikelListe)\n    {\n        if (___ && ___)\n        {\n            a.anzeigen();\n        }\n    }\n}"
     }
    ],
    [
     {
      "t": "p",
      "x": "Fast fertig. Die zweite Bedingung fragt den Lieferanten:"
     },
     {
      "t": "code",
      "code": "if (a.istKnapp() && a.getLieferant().getFirma().___(firma))"
     }
    ]
   ],
   "tip3s": [
    {
     "t": "p",
     "x": "Prüfen Sie in der for-each-Schleife, ob der Artikel knapp ist und ob die Firma seines Lieferanten zum Parameter passt. Nur dann anzeigen."
    }
   ],
   "solution": [
    {
     "t": "code",
     "code": "public void knappeVonLieferant(String firma)\n{\n    for (Artikel a : artikelListe)\n    {\n        if (a.istKnapp() && a.getLieferant().getFirma().equals(firma))\n        {\n            a.anzeigen();\n        }\n    }\n}"
    },
    {
     "t": "p",
     "x": "Test mit LagerTest (nach auslagern(2001, 5)): „Printwerk AG“ zeigt 2002 Etikettendrucker, „Scantec GmbH“ zeigt 2001 Barcode-Scanner mit 3 Stück."
    }
   ]
  },
  {
   "id": "A7",
   "nr": "7",
   "tier": "experte",
   "title": "Einen Artikel auslisten",
   "min": 8,
   "afb": "III",
   "vh": [
    3
   ],
   "pc": true,
   "x": {
    "e": "Ein Artikel wird nicht mehr verkauft. Schreiben Sie `entfernen(int artikelnr)`. Sie nimmt den Artikel aus der Liste.",
    "s": "Ein Artikel wird aus dem Sortiment genommen. Schreiben Sie die Methode `entfernen(int artikelnr)`, die den Artikel aus der Liste entfernt und eine unbekannte Nummer meldet.",
    "f": "Ein Artikel wird aus dem Sortiment genommen. Schreiben Sie die Methode `entfernen(int artikelnr)`, die den Artikel aus der Liste entfernt und eine unbekannte Nummer meldet."
   },
   "items": [
    {
     "id": "c",
     "type": "code",
     "q": "Ihre Methode:",
     "starter": "",
     "checks": [
      {
       "re": "public\\s+void\\s+entfernen\\s*\\(\\s*int\\s+\\w+\\s*\\)",
       "ok": "Methodenkopf richtig",
       "bad": "public void entfernen(int artikelnr)",
       "tip": {
        "e": "Der Kopf von entfernen stimmt noch nicht. Die Methode gibt nichts zurück. Sie bekommt die Artikelnummer als ganze Zahl.",
        "s": "Der Kopf von entfernen passt noch nicht. Die Methode gibt nichts zurück und bekommt die Artikelnummer als ganze Zahl."
       }
      },
      {
       "re": "suche\\s*\\(\\s*\\w+\\s*\\)",
       "ok": "nutzt suche",
       "bad": "Artikel a = suche(artikelnr);",
       "tip": {
        "e": "entfernen nutzt suche noch nicht. Lassen Sie suche den Artikel zur Nummer finden.",
        "s": "entfernen nutzt suche noch nicht. Lassen Sie suche den Artikel zur Nummer finden, wie bei auslagern."
       }
      },
      {
       "re": "\\w+\\.remove\\s*\\(\\s*\\w+\\s*\\)",
       "ok": "aus der Liste entfernt",
       "bad": "artikelListe.remove(a);",
       "tip": {
        "e": "Der Artikel wird noch nicht aus der Liste entfernt. Die ArrayList hat dafür eine eigene Methode.",
        "s": "Der gefundene Artikel wird noch nicht aus der Liste entfernt. Die ArrayList hat dafür eine eigene Methode."
       }
      },
      {
       "re": "!=\\s*null|==\\s*null",
       "ok": "Prüfung auf null",
       "bad": "if (a != null)",
       "tip": {
        "e": "entfernen prüft noch nicht, ob suche einen Artikel gefunden hat. Bei einer unbekannten Nummer kommt eine Meldung.",
        "s": "entfernen prüft noch nicht, ob suche einen Artikel gefunden hat. Für eine unbekannte Nummer soll eine Meldung erscheinen."
       }
      }
     ],
     "fb": [
      [
       "remove\\s*\\(\\s*artikelnr\\s*\\)",
       "remove(artikelnr) würde die Position 2001 entfernen wollen, nicht den Artikel. Übergeben Sie das gefundene Objekt: artikelListe.remove(a)."
      ]
     ]
    }
   ],
   "tips": [
    "Nutzen Sie suche – wie bei auslagern. Statt auszulagern, entfernen Sie den Artikel aus der Liste.",
    [
     {
      "t": "p",
      "x": "Das Gerüst:"
     },
     {
      "t": "code",
      "code": "public void entfernen(int artikelnr)\n{\n    Artikel a = suche(artikelnr);\n    if (a != null)\n    {\n        ___;\n    }\n    else\n    {\n        ___;\n    }\n}"
     }
    ],
    [
     {
      "t": "p",
      "x": "Fast fertig. Welche Methode der ArrayList entfernt das Objekt a?"
     },
     {
      "t": "code",
      "code": "artikelListe.___(a);"
     }
    ]
   ],
   "solution": [
    {
     "t": "code",
     "code": "public void entfernen(int artikelnr)\n{\n    Artikel a = suche(artikelnr);\n    if (a != null)\n    {\n        artikelListe.remove(a);\n    }\n    else\n    {\n        System.out.println(\"Artikel \" + artikelnr + \" nicht gefunden.\");\n    }\n}"
    }
   ]
  },
  {
   "id": "A8",
   "nr": "8",
   "tier": "experte",
   "title": "Doppelte Artikelnummern verhindern",
   "min": 8,
   "afb": "III",
   "vh": [
    3,
    5
   ],
   "pc": true,
   "x": {
    "e": "Jede Artikelnummer darf es nur einmal geben. Ändern Sie `hinzufuegen`: Gibt es die Nummer schon, kommt eine Meldung.",
    "s": "Jede Artikelnummer darf im Lager nur einmal vorkommen. Ändern Sie `hinzufuegen` so, dass ein Artikel mit einer vorhandenen Nummer nicht aufgenommen wird, und geben Sie eine Meldung aus.",
    "f": "Jede Artikelnummer darf im Lager nur einmal vorkommen. Ändern Sie `hinzufuegen` so, dass ein Artikel mit einer vorhandenen Nummer nicht aufgenommen wird, und geben Sie eine Meldung aus."
   },
   "items": [
    {
     "id": "c",
     "type": "code",
     "q": "Ihre Methode hinzufuegen:",
     "starter": "",
     "checks": [
      {
       "re": "public\\s+void\\s+hinzufuegen\\s*\\(\\s*Artikel\\s+\\w+\\s*\\)",
       "ok": "Methodenkopf unverändert",
       "bad": "public void hinzufuegen(Artikel a)",
       "tip": {
        "e": "Der Kopf von hinzufuegen soll so bleiben, wie er war. Die Methode gibt nichts zurück. Sie bekommt einen Artikel.",
        "s": "Der Kopf von hinzufuegen soll unverändert bleiben: Die Methode gibt nichts zurück und bekommt einen Artikel."
       }
      },
      {
       "re": "suche\\s*\\(\\s*\\w+\\.getArtikelnr\\s*\\(\\s*\\)\\s*\\)",
       "ok": "sucht die Nummer des neuen Artikels",
       "bad": "suche(a.getArtikelnr())",
       "tip": {
        "e": "hinzufuegen sucht die Nummer des neuen Artikels noch nicht. Geben Sie suche die Nummer des neuen Artikels.",
        "s": "hinzufuegen sucht die Nummer des neuen Artikels noch nicht. Geben Sie suche die Artikelnummer des neuen Artikels mit."
       }
      },
      {
       "re": "==\\s*null|!=\\s*null",
       "ok": "Prüfung auf null",
       "bad": "if (suche(a.getArtikelnr()) == null)",
       "tip": {
        "e": "Es fehlt die Prüfung, ob suche nichts gefunden hat. Nur dann ist die Nummer noch frei.",
        "s": "Es fehlt die Prüfung, ob suche nichts gefunden hat. Nur dann ist die Nummer noch frei."
       }
      },
      {
       "re": "\\.add\\s*\\(\\s*\\w+\\s*\\)",
       "ok": "nur dann hinzufügen",
       "bad": "artikelListe.add(a);",
       "tip": {
        "e": "Der Artikel kommt noch nicht in die Liste, wenn die Nummer frei ist.",
        "s": "Der Artikel wird noch nicht in die Liste aufgenommen, wenn die Nummer frei ist."
       }
      }
     ],
     "fb": [
      [
       "suche\\s*\\(\\s*a\\s*\\)",
       "suche erwartet eine Nummer, keinen Artikel: suche(a.getArtikelnr())."
      ]
     ]
    },
    {
     "id": "b",
     "type": "open",
     "lbl": "b",
     "q": "Warum ist es wichtig, dass eine Artikelnummer nur einmal vorkommt?",
     "core": false
    }
   ],
   "tips": [
    "Vor dem Hinzufügen fragen Sie: Findet suche schon einen Artikel mit dieser Nummer?",
    [
     {
      "t": "p",
      "x": "Das Gerüst:"
     },
     {
      "t": "code",
      "code": "public void hinzufuegen(Artikel a)\n{\n    if (suche(___) == null)\n    {\n        artikelListe.add(a);\n    }\n    else\n    {\n        System.out.println(___);\n    }\n}"
     }
    ],
    [
     {
      "t": "p",
      "x": "Fast fertig. Die Nummer des neuen Artikels:"
     },
     {
      "t": "code",
      "code": "if (suche(a.___()) == null)"
     }
    ]
   ],
   "solution": [
    {
     "t": "code",
     "code": "public void hinzufuegen(Artikel a)\n{\n    if (suche(a.getArtikelnr()) == null)\n    {\n        artikelListe.add(a);\n    }\n    else\n    {\n        System.out.println(\"Artikelnummer \" + a.getArtikelnr() + \" gibt es schon.\");\n    }\n}"
    },
    {
     "t": "p",
     "x": "b) suche liefert immer nur den ersten Treffer. Gäbe es eine Nummer zweimal, würde ein Warenausgang beim falschen Artikel gebucht – der Bestand des anderen stimmt dann nicht mehr."
    }
   ]
  }
 ],
 "quiz": [
  {
   "type": "mc",
   "q": "Was liefert `suche`, wenn es die Nummer nicht gibt?",
   "opts": [
    "null",
    "0",
    "den ersten Artikel",
    "eine leere Liste"
   ],
   "a": [
    0
   ],
   "expl": "null = kein Objekt."
  },
  {
   "type": "mc",
   "q": "Wo steht `return null;` in der Suche?",
   "opts": [
    "nach der Schleife",
    "in der Schleife",
    "vor der Schleife",
    "gar nicht"
   ],
   "a": [
    0
   ],
   "expl": "Erst alles prüfen."
  },
  {
   "type": "mc",
   "q": "Wie vergleicht man zwei Texte?",
   "opts": [
    "firma.equals(\"Printwerk AG\")",
    "firma == \"Printwerk AG\"",
    "firma = \"Printwerk AG\"",
    "equals(firma, \"Printwerk AG\")"
   ],
   "a": [
    0
   ],
   "expl": "Strings mit equals."
  },
  {
   "type": "mc",
   "q": "Was passiert bei `suche(2099).auslagern(1)`, wenn es 2099 nicht gibt?",
   "opts": [
    "NullPointerException",
    "Es passiert nichts.",
    "Der Bestand wird 0.",
    "Java legt 2099 an."
   ],
   "a": [
    0
   ],
   "expl": "Man ruft eine Methode an null auf."
  }
 ],
 "reflexion": {
  "q": "Warum muss man nach einer Suche immer an den Fall „nicht gefunden“ denken?",
  "a": "Weil suche dann null liefert. Ruft man an null eine Methode auf, stürzt das Programm ab. Außerdem soll der Benutzer erfahren, dass er sich vertippt hat."
 },
 "fehlerAnim": {
  "t": "anim",
  "kind": "vgl",
  "lang": "java",
  "title": "Falsch und richtig im Ablauf",
  "wrong": {
   "files": [
    [
     "LagerTest.java",
     "public class LagerTest\n{\n    public static void main(String[] args)\n    {\n        Lager lager = new Lager();\n        lager.hinzufuegen(new Artikel(2001));\n        lager.hinzufuegen(new Artikel(2002));\n        Artikel a = lager.suche(2002);\n        System.out.println(a == null ? \"nicht gefunden\" : \"gefunden: \" + a.getArtikelnr());\n    }\n}"
    ],
    [
     "Lager.java",
     "import java.util.ArrayList;\n\npublic class Lager\n{\n    private ArrayList<Artikel> artikelListe = new ArrayList<Artikel>();\n\n    public void hinzufuegen(Artikel a)\n    {\n        artikelListe.add(a);\n    }\n\n    public Artikel suche(int artikelnr)\n    {\n        for (Artikel a : artikelListe)\n        {\n            if (a.getArtikelnr() == artikelnr)\n            {\n                return a;\n            }\n            return null;\n        }\n        return null;\n    }\n}"
    ],
    [
     "Artikel.java",
     "public class Artikel\n{\n    private int artikelnr;\n\n    public Artikel(int artikelnr)\n    {\n        this.artikelnr = artikelnr;\n    }\n\n    public int getArtikelnr()\n    {\n        return artikelnr;\n    }\n}"
    ]
   ],
   "main": "LagerTest"
  },
  "right": {
   "files": [
    [
     "LagerTest.java",
     "public class LagerTest\n{\n    public static void main(String[] args)\n    {\n        Lager lager = new Lager();\n        lager.hinzufuegen(new Artikel(2001));\n        lager.hinzufuegen(new Artikel(2002));\n        Artikel a = lager.suche(2002);\n        System.out.println(a == null ? \"nicht gefunden\" : \"gefunden: \" + a.getArtikelnr());\n    }\n}"
    ],
    [
     "Lager.java",
     "import java.util.ArrayList;\n\npublic class Lager\n{\n    private ArrayList<Artikel> artikelListe = new ArrayList<Artikel>();\n\n    public void hinzufuegen(Artikel a)\n    {\n        artikelListe.add(a);\n    }\n\n    public Artikel suche(int artikelnr)\n    {\n        for (Artikel a : artikelListe)\n        {\n            if (a.getArtikelnr() == artikelnr)\n            {\n                return a;\n            }\n        }\n        return null;\n    }\n}"
    ],
    [
     "Artikel.java",
     "public class Artikel\n{\n    private int artikelnr;\n\n    public Artikel(int artikelnr)\n    {\n        this.artikelnr = artikelnr;\n    }\n\n    public int getArtikelnr()\n    {\n        return artikelnr;\n    }\n}"
    ]
   ],
   "main": "LagerTest"
  },
  "max": 60
 },
 "eigen": true,
 "bild": {
  "id": "IMG-12.1-E16-01",
  "alt": "Eine Person geht mit einer Lupe an einer langen Regalreihe mit gleichen Kartons entlang und findet einen leuchtenden Karton.",
  "prompt": "Flache Vektor-Illustration im freundlichen Lehrbuchstil, Pastellfarben (Gelb #FFF1A8, Hellblau #CFE3FF, Mintgrün #D3F2D9, Rosa #FFD6E2) mit Akzenten in Dunkelblau #2B3A8F, klare dunkle Konturen, leicht verspielt, heller Hintergrund (#FBFAF6). Ort: das helle Büro der wheresoft GmbH, eines kleinen Softwarehauses. Personen jugendlich bis jung erwachsen, divers, freundlich. Motiv: Eine Person geht mit einer Lupe an einer langen Regalreihe mit gleichen Kartons entlang und findet einen leuchtenden Karton. Daneben hebt ein Etikettiergerät die Preisschilder aller Kartons mit einem Pfeil nach oben an. Kein Text, keine Buchstaben, keine Ziffern, keine Logos im Bild.",
  "format": "16:9, mindestens 1600 × 900 Pixel"
 }
};
