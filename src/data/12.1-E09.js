/* 12.1-E09 (erzeugt mit tools/reihen/r2.js) */
window.CONTENT = window.CONTENT || {};
window.CONTENT["12.1-E09"] = {
 "situation": "Eine negative Menge darf es nie mehr geben.",
 "ziel": {
  "e": "Am Ende der Stunde kann niemand mehr eine falsche Menge in eine Position schreiben.",
  "s": "Am Ende der Stunde können Sie Getter und Setter mit Prüfung schreiben, sie an Objekten aufrufen und erklären, was Datenkapselung bedeutet.",
  "f": "Am Ende der Stunde können Sie Attribute kapseln, sondierende und verändernde Methoden mit Plausibilitätsprüfung implementieren und das Geheimnisprinzip begründen."
 },
 "ichkann": [
  "Ich kann einen [[Getter]] und einen [[Setter]] schreiben.",
  "Ich kann im Setter einen falschen Wert ablehnen.",
  "Ich kann erklären, was [[Datenkapselung]] bedeutet."
 ],
 "begriffe": [
  "Getter",
  "Setter",
  "Datenkapselung",
  "Rückgabewert",
  "Parameter"
 ],
 "einstieg": [
  {
   "id": "a",
   "type": "field",
   "lbl": "a",
   "q": "Was liefert `p.berechneNetto()` für 2 Etikettenrollen zu je 12,90 €?",
   "num": 25.8
  },
  {
   "id": "b",
   "type": "mc",
   "lbl": "b",
   "q": "Herr Brandt schreibt in PositionTest `p1.menge = 2;`. Was passiert?",
   "opts": [
    "BlueJ meldet einen Fehler: menge ist private.",
    "Die Menge wird 2.",
    "Die Menge wird 0."
   ],
   "a": [
    0
   ]
  }
 ],
 "einstiegLsg": [
  {
   "t": "ul",
   "items": [
    "a) 25.8",
    "b) Fehler: „menge has private access in Position“ – andere Klassen dürfen private Attribute nicht direkt ändern."
   ]
  }
 ],
 "info": [
  {
   "title": "Das Problem",
   "blocks": [
    {
     "t": "p",
     "x": {
      "e": "Herr Brandt will die Menge später ändern. Aber `p1.menge = 2;` geht nicht, weil `menge` private ist. Das ist gut so: Sonst könnte jeder `p1.menge = -2;` schreiben.",
      "s": "Herr Brandt will die Menge einer Position nachträglich ändern. `p1.menge = 2;` in `PositionTest` geht nicht, denn `menge` ist `private`. Das ist Absicht: Sonst könnte jeder auch `p1.menge = -2;` schreiben – genau der Fehler von Beleg 1019.",
      "f": "Der direkte Schreibzugriff `p1.menge = 2;` aus einer anderen Klasse scheitert an der Sichtbarkeit `private`. Ohne diesen Schutz wären auch unplausible Werte wie −2 möglich."
     }
    },
    {
     "t": "box",
     "kind": "merke",
     "x": {
      "e": "**Datenkapselung:** Die Attribute sind private. Von außen kommt man nur über Methoden an sie heran. Die Methoden passen auf, dass die Werte stimmen.",
      "s": "**Datenkapselung:** Attribute sind `private`. Andere Klassen lesen und ändern sie nur über öffentliche Methoden – und diese Methoden können prüfen, ob ein Wert sinnvoll ist.",
      "f": "**Datenkapselung (Geheimnisprinzip):** Der Zustand eines Objekts ist verborgen; Zugriff erfolgt ausschließlich über eine öffentliche Schnittstelle, die die Konsistenz sicherstellt."
     }
    }
   ]
  },
  {
   "title": "Getter: Werte lesen",
   "blocks": [
    {
     "t": "code",
     "code": "public int getMenge()\n{\n    return menge;\n}"
    },
    {
     "t": "ul",
     "items": [
      {
       "e": "Ein **Getter** gibt den Wert eines Attributs zurück.",
       "s": "Ein **Getter** liefert den Wert eines Attributs zurück.",
       "f": "Ein **Getter** (sondierende Methode) gibt den Attributwert zurück."
      },
      "Name: `get` + Attributname mit großem Anfangsbuchstaben",
      "Rückgabetyp = Datentyp des Attributs, keine Parameter"
     ]
    }
   ]
  },
  {
   "title": "Setter: Werte ändern – mit Prüfung",
   "blocks": [
    {
     "t": "code",
     "code": "public void setMenge(int menge)\n{\n    if (menge > 0)\n    {\n        this.menge = menge;\n    }\n    else\n    {\n        System.out.println(\"Fehler: Die Menge muss größer als 0 sein.\");\n    }\n}"
    },
    {
     "t": "ul",
     "items": [
      {
       "e": "Ein **Setter** bekommt den neuen Wert als Parameter.",
       "s": "Ein **Setter** bekommt den neuen Wert als Parameter und speichert ihn – aber nur, wenn er sinnvoll ist.",
       "f": "Ein **Setter** (verändernde Methode) übernimmt einen Wert nur nach erfolgreicher Plausibilitätsprüfung."
      },
      {
       "e": "`if (menge > 0)` prüft: Ist die Menge größer als 0? Nur dann wird sie gespeichert. Sonst kommt eine Meldung.",
       "s": "`if (menge > 0)` prüft eine Bedingung: Nur wenn sie stimmt, wird gespeichert, sonst (`else`) erscheint eine Fehlermeldung. Mehr zu if und else lernen Sie in Reihe 3.",
       "f": "Die Verzweigung `if … else` (Reihe 3) trennt gültige von ungültigen Werten."
      },
      "Name: `set` + Attributname, Rückgabetyp `void`"
     ]
    }
   ]
  },
  {
   "title": "Die fertige Klasse im Klassendiagramm",
   "blocks": [
    {
     "t": "uml",
     "name": "Position",
     "attrs": [
      "- artikel : String",
      "- menge : int",
      "- einzelpreis : double"
     ],
     "meths": [
      "+ Position(artikel : String, menge : int, einzelpreis : double)",
      "+ anzeigen() : void",
      "+ berechneNetto() : double",
      "+ berechneBrutto() : double",
      "+ berechneRabatt(prozent : double) : double",
      "+ getMenge() : int",
      "+ setMenge(menge : int) : void",
      "+ getEinzelpreis() : double",
      "+ setEinzelpreis(einzelpreis : double) : void",
      "+ getArtikel() : String"
     ],
     "cap": "Die fertige Klasse Position"
    },
    {
     "t": "box",
     "kind": "tipp",
     "x": "In BlueJ: Rechtsklick auf das Objekt → `void setMenge(int menge)` → zum Beispiel −2 eingeben → Meldung im Terminal. Dann `int getMenge()`: Der alte Wert ist noch da."
    }
   ]
  }
 ],
 "aufgaben": [
  {
   "id": "A1",
   "nr": "1",
   "tier": "basis",
   "title": "Getter oder Setter?",
   "min": 4,
   "afb": "I",
   "vh": [
    1
   ],
   "x": {
    "e": "Was ist was?",
    "s": "Ordnen Sie zu.",
    "f": "Klassifizieren Sie die Methodenköpfe."
   },
   "items": [
    {
     "id": "a",
     "type": "mc",
     "lbl": "a",
     "q": "`public int getMenge()`",
     "opts": [
      "Getter",
      "Setter",
      "Konstruktor"
     ],
     "a": [
      0
     ]
    },
    {
     "id": "b",
     "type": "mc",
     "lbl": "b",
     "q": "`public void setEinzelpreis(double einzelpreis)`",
     "opts": [
      "Getter",
      "Setter",
      "Konstruktor"
     ],
     "a": [
      1
     ]
    },
    {
     "id": "c",
     "type": "mc",
     "lbl": "c",
     "q": "`public Position(String artikel, int menge, double einzelpreis)`",
     "opts": [
      "Getter",
      "Setter",
      "Konstruktor"
     ],
     "a": [
      2
     ]
    },
    {
     "id": "d",
     "type": "mc",
     "lbl": "d",
     "q": "`public String getArtikel()`",
     "opts": [
      "Getter",
      "Setter",
      "Konstruktor"
     ],
     "a": [
      0
     ]
    }
   ],
   "hints": [
    "Getter liefern etwas zurück und haben keine Parameter. Setter haben einen Parameter und void."
   ],
   "solution": [
    {
     "t": "p",
     "x": "a) Getter b) Setter c) Konstruktor d) Getter"
    }
   ]
  },
  {
   "id": "A2",
   "nr": "2",
   "tier": "basis",
   "title": "Lückencode",
   "min": 5,
   "afb": "I",
   "vh": [
    3
   ],
   "produkt": true,
   "x": {
    "e": "Füllen Sie die Lücken.",
    "s": "Ergänzen Sie die Lücken.",
    "f": "Vervollständigen Sie Getter und Setter."
   },
   "items": [
    {
     "id": "a",
     "type": "gaps",
     "code": "public ⟦⟧ getEinzelpreis()\n{\n    return ⟦⟧;\n}\n\npublic ⟦⟧ setEinzelpreis(double einzelpreis)\n{\n    if (einzelpreis ⟦⟧ 0)\n    {\n        ⟦⟧.einzelpreis = einzelpreis;\n    }\n}",
     "gaps": [
      [
       "double"
      ],
      [
       "einzelpreis"
      ],
      [
       "void"
      ],
      [
       ">"
      ],
      [
       "this"
      ]
     ]
    }
   ],
   "hints": [
    "Der Getter liefert den Datentyp des Attributs. Der Setter gibt nichts zurück."
   ],
   "solution": [
    {
     "t": "code",
     "code": "public double getEinzelpreis()\n{\n    return einzelpreis;\n}\n\npublic void setEinzelpreis(double einzelpreis)\n{\n    if (einzelpreis > 0)\n    {\n        this.einzelpreis = einzelpreis;\n    }\n}"
    }
   ]
  },
  {
   "id": "A3",
   "nr": "3",
   "tier": "basis",
   "title": "Getter und Setter in BlueJ",
   "min": 10,
   "afb": "I",
   "vh": [
    3,
    4
   ],
   "pc": true,
   "produkt": true,
   "x": {
    "e": "Schreiben Sie `getMenge()`, `setMenge(int menge)` und `getArtikel()` in Ihre Klasse Position. Testen Sie am Objekt: Setzen Sie die Menge auf −2 und dann auf 2.",
    "s": "Ergänzen Sie in `Position` die Methoden `getMenge()`, `setMenge(int menge)` mit Prüfung und `getArtikel()`. Testen Sie am Objekt in BlueJ: erst Menge −2, dann Menge 2.",
    "f": "Implementieren Sie `getMenge()`, `setMenge(int)` mit Plausibilitätsprüfung und `getArtikel()` und testen Sie interaktiv mit −2 und 2."
   },
   "items": [
    {
     "id": "c",
     "type": "code",
     "q": "Ihre Methoden:",
     "starter": "",
     "checks": [
      {
       "re": "public\\s+int\\s+getMenge\\s*\\(\\s*\\)",
       "ok": "getMenge()",
       "bad": "public int getMenge()"
      },
      {
       "re": "public\\s+void\\s+setMenge\\s*\\(\\s*int\\s+\\w+\\s*\\)",
       "ok": "setMenge(int …)",
       "bad": "public void setMenge(int menge)"
      },
      {
       "re": "if\\s*\\(\\s*menge\\s*>\\s*0\\s*\\)",
       "ok": "Prüfung menge > 0",
       "bad": "if (menge > 0)"
      },
      {
       "re": "this\\.menge\\s*=\\s*menge",
       "ok": "Wert wird gespeichert",
       "bad": "this.menge = menge;"
      },
      {
       "re": "public\\s+String\\s+getArtikel\\s*\\(\\s*\\)",
       "ok": "getArtikel()",
       "bad": "public String getArtikel()"
      }
     ]
    },
    {
     "id": "d",
     "type": "check",
     "q": "In BlueJ getestet:",
     "list": [
      "setMenge(-2): Fehlermeldung erscheint, getMenge() zeigt den alten Wert",
      "setMenge(2): getMenge() liefert 2"
     ]
    }
   ],
   "hints": [
    "Übernehmen Sie den Setter aus der Information.",
    "Rechtsklick auf das Objekt zeigt alle Methoden."
   ],
   "solution": [
    {
     "t": "code",
     "code": "public int getMenge()\n{\n    return menge;\n}\n\npublic void setMenge(int menge)\n{\n    if (menge > 0)\n    {\n        this.menge = menge;\n    }\n    else\n    {\n        System.out.println(\"Fehler: Die Menge muss größer als 0 sein.\");\n    }\n}\n\npublic String getArtikel()\n{\n    return artikel;\n}"
    }
   ]
  },
  {
   "id": "A4",
   "nr": "4",
   "tier": "standard",
   "title": "Wertetabelle mit zwei Objekten",
   "min": 6,
   "afb": "II",
   "vh": [
    1
   ],
   "x": {
    "e": "Welche Menge haben p1 und p2 nach jeder Zeile?",
    "s": "Verfolgen Sie die Menge beider Objekte nach jeder Zeile.",
    "f": "Erstellen Sie die Wertetabelle für beide Objekte."
   },
   "blocks": [
    {
     "t": "code",
     "code": "1  Position p1 = new Position(\"Scanner\", 3, 129.5);\n2  Position p2 = new Position(\"Drucker\", 1, 249.0);\n3  p1.setMenge(5);\n4  p2.setMenge(0);\n5  p2.setMenge(p1.getMenge() - 1);"
    }
   ],
   "items": [
    {
     "id": "a",
     "type": "trace",
     "head": [
      "nach Zeile",
      "p1: menge",
      "p2: menge"
     ],
     "rows": [
      [
       "1",
       "3",
       "–"
      ],
      [
       "2",
       "3",
       "1"
      ],
      [
       "3",
       "5",
       "1"
      ],
      [
       "4",
       "5",
       "1"
      ],
      [
       "5",
       "5",
       "4"
      ]
     ]
    }
   ],
   "hints": [
    "Zeile 4: 0 ist nicht größer als 0 – der Setter lehnt ab.",
    "Zeile 5: p1.getMenge() liefert 5, minus 1 ergibt 4."
   ],
   "solution": [
    {
     "t": "p",
     "x": "Zeile 4 ändert nichts (Fehlermeldung), Zeile 5 setzt p2 auf 4."
    }
   ]
  },
  {
   "id": "A5",
   "nr": "5",
   "tier": "standard",
   "title": "Fehlersuche",
   "min": 6,
   "afb": "II",
   "vh": [
    4
   ],
   "x": {
    "e": "Klicken Sie die falschen Zeilen an.",
    "s": "Klicken Sie die Zeilen mit Fehlern an.",
    "f": "Identifizieren Sie die vier Fehler."
   },
   "items": [
    {
     "id": "a",
     "type": "bugs",
     "lines": [
      "public void getMenge()",
      "{",
      "    return menge;",
      "}",
      "public int setMenge(int menge)",
      "{",
      "    if (menge > 0) { menge = menge; }",
      "}",
      "// in PositionTest:",
      "p1.menge = 4;"
     ],
     "errors": {
      "1": "Getter braucht Rückgabetyp int",
      "5": "Setter gibt nichts zurück: void",
      "7": "this fehlt: this.menge = menge;",
      "10": "menge ist private: p1.setMenge(4);"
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
   "hints": [
    "Getter: Rückgabetyp des Attributs. Setter: void.",
    "Von außen nur über Methoden."
   ],
   "solution": [
    {
     "t": "ul",
     "items": [
      "Zeile 1: `public int getMenge()`",
      "Zeile 5: `public void setMenge(int menge)`",
      "Zeile 7: `this.menge = menge;`",
      "Zeile 10: `p1.setMenge(4);`"
     ]
    }
   ]
  },
  {
   "id": "A6",
   "nr": "6",
   "tier": "standard",
   "title": "Das Testprogramm mit Änderungen",
   "min": 12,
   "afb": "II",
   "vh": [
    3,
    4
   ],
   "pc": true,
   "produkt": true,
   "x": {
    "e": "Schreiben Sie auch `getEinzelpreis()` und `setEinzelpreis(…)`. Erweitern Sie PositionTest: Die Menge wird erst auf −2 und dann auf 2 gesetzt. Danach zeigt es Menge und Netto.",
    "s": "Ergänzen Sie `getEinzelpreis()` und `setEinzelpreis(double einzelpreis)`. Erweitern Sie `PositionTest`: Nach der Ausgabe von Netto, Brutto und Rabatt setzt es die Menge erst auf −2, dann auf 2 und gibt die neue Menge und das neue Netto aus.",
    "f": "Vervollständigen Sie die Schnittstelle und erweitern Sie die Testklasse um die Testfälle setMenge(−2) und setMenge(2)."
   },
   "items": [
    {
     "id": "c",
     "type": "code",
     "q": "Ihr Testprogramm:",
     "starter": "",
     "checks": [
      {
       "re": "setMenge\\s*\\(\\s*-\\s*2\\s*\\)",
       "ok": "Testfall −2",
       "bad": "p1.setMenge(-2);"
      },
      {
       "re": "setMenge\\s*\\(\\s*2\\s*\\)",
       "ok": "Testfall 2",
       "bad": "p1.setMenge(2);"
      },
      {
       "re": "getMenge\\s*\\(\\s*\\)",
       "ok": "Menge über den Getter gelesen",
       "bad": "p1.getMenge()"
      }
     ],
     "out": "3 x Barcode-Scanner zu je 129.5 Euro\nNetto: 388.5 Euro\nBrutto: 462.32 Euro\nRabatt 3 %: 11.66 Euro\nFehler: Die Menge muss größer als 0 sein.\nNeue Menge: 2\nNetto: 259.0 Euro"
    }
   ],
   "hints": [
    "Die Meldung erscheint, weil −2 abgelehnt wird.",
    "2 · 129,50 = 259,00."
   ],
   "solution": [
    {
     "t": "code",
     "code": "public class PositionTest\n{\n    public static void main(String[] args)\n    {\n        Position p1 = new Position(\"Barcode-Scanner\", 3, 129.5);\n        p1.anzeigen();\n        System.out.println(\"Netto: \" + p1.berechneNetto() + \" Euro\");\n        System.out.println(\"Brutto: \" + p1.berechneBrutto() + \" Euro\");\n        System.out.println(\"Rabatt 3 %: \" + p1.berechneRabatt(3) + \" Euro\");\n        p1.setMenge(-2);\n        p1.setMenge(2);\n        System.out.println(\"Neue Menge: \" + p1.getMenge());\n        System.out.println(\"Netto: \" + p1.berechneNetto() + \" Euro\");\n    }\n}",
     "title": "PositionTest.java",
     "out": "3 x Barcode-Scanner zu je 129.5 Euro\nNetto: 388.5 Euro\nBrutto: 462.32 Euro\nRabatt 3 %: 11.66 Euro\nFehler: Die Menge muss größer als 0 sein.\nNeue Menge: 2\nNetto: 259.0 Euro"
    }
   ]
  },
  {
   "id": "A7",
   "nr": "7",
   "tier": "experte",
   "title": "Auch der Konstruktor prüft",
   "min": 7,
   "afb": "III",
   "vh": [
    3,
    5
   ],
   "x": {
    "e": "Mit `new Position(\"Scanner\", -2, 129.5)` geht es noch. Ändern Sie den Konstruktor so, dass er die Setter benutzt.",
    "s": "Noch kann man mit `new Position(\"Scanner\", -2, 129.5)` eine negative Menge erzeugen. Ändern Sie den Konstruktor so, dass er die Setter benutzt. Was passiert jetzt bei −2?",
    "f": "Lassen Sie den Konstruktor die Setter verwenden, sodass bereits bei der Instanziierung geprüft wird, und bewerten Sie das Ergebnis bei −2."
   },
   "items": [
    {
     "id": "a",
     "type": "open",
     "lbl": "a",
     "q": "Ihr Konstruktor:"
    },
    {
     "id": "b",
     "type": "open",
     "lbl": "b",
     "q": "Welche Menge hat die Position nach `new Position(\"Scanner\", -2, 129.5)`? Ist das gut?"
    }
   ],
   "hints": [
    "setMenge(menge); statt this.menge = menge;"
   ],
   "solution": [
    {
     "t": "code",
     "code": "public Position(String artikel, int menge, double einzelpreis)\n{\n    this.artikel = artikel;\n    setMenge(menge);\n    setEinzelpreis(einzelpreis);\n}"
    },
    {
     "t": "p",
     "x": "b) Die Meldung erscheint, und menge bleibt 0 (Standardwert). Die falsche Menge kommt nicht hinein – aber eine Position mit Menge 0 ist auch nicht sinnvoll. Besser wäre, das Erzeugen ganz abzulehnen (dafür gibt es Ausnahmen, Reihe Z2)."
    }
   ]
  },
  {
   "id": "A8",
   "nr": "8",
   "tier": "experte",
   "title": "Braucht jedes Attribut einen Setter?",
   "min": 6,
   "afb": "III",
   "vh": [
    5
   ],
   "x": {
    "e": "Herr Brandt fragt: „Soll man auch den Artikel ändern können?“ Was meinen Sie?",
    "s": "Herr Brandt fragt: „Brauchen wir auch `setArtikel`?“ Beurteilen Sie.",
    "f": "Beurteilen Sie, ob ein Setter für `artikel` sinnvoll ist."
   },
   "items": [
    {
     "id": "a",
     "type": "open",
     "lbl": null,
     "q": "Ihre Begründung:"
    }
   ],
   "hints": [
    "Wäre es noch dieselbe Position, wenn sich der Artikel ändert?"
   ],
   "solution": [
    {
     "t": "p",
     "x": "Eher nicht: Ändert sich der Artikel, ist es fachlich eine andere Position – dann legt man eine neue an. Nur Werte, die sich wirklich ändern dürfen (Menge, Preis), bekommen einen Setter. So bleibt die Schnittstelle klein und sicher."
    }
   ]
  }
 ],
 "quiz": [
  {
   "type": "mc",
   "q": "Was macht ein Getter?",
   "opts": [
    "Er liefert den Wert eines Attributs.",
    "Er ändert ein Attribut.",
    "Er erzeugt ein Objekt.",
    "Er löscht ein Attribut."
   ],
   "a": [
    0
   ],
   "expl": "get = lesen."
  },
  {
   "type": "mc",
   "q": "Welcher Kopf ist ein richtiger Setter?",
   "opts": [
    "public void setMenge(int menge)",
    "public int setMenge()",
    "public void setMenge()",
    "private int setMenge(int menge)"
   ],
   "a": [
    0
   ],
   "expl": "Setter: void, ein Parameter."
  },
  {
   "type": "mc",
   "q": "Warum hat setMenge eine if-Prüfung?",
   "opts": [
    "Damit keine Menge ≤ 0 gespeichert wird.",
    "Damit die Methode schneller ist.",
    "Weil Java es verlangt.",
    "Damit die Menge immer 0 ist."
   ],
   "a": [
    0
   ],
   "expl": "Der Setter schützt vor unsinnigen Werten."
  },
  {
   "type": "mc",
   "q": "Was bedeutet Datenkapselung?",
   "opts": [
    "Attribute sind private, Zugriff nur über Methoden.",
    "Alle Attribute sind public.",
    "Daten werden verschlüsselt.",
    "Objekte werden in Kapseln gespeichert."
   ],
   "a": [
    0
   ],
   "expl": "Geheimnisprinzip."
  }
 ],
 "reflexion": {
  "q": "Wie hätte die Klasse Position den Fehler auf Beleg 1019 verhindert?",
  "a": "Die Menge −2 wäre vom Setter abgelehnt worden; direkt ins Attribut schreiben geht wegen private nicht."
 },
 "eigen": true,
 "bild": {
  "id": "IMG-12.1-E09-01",
  "alt": "Eine Rechnung liegt in einem gläsernen Tresor. Der direkte Griff durch das Glas ist gesperrt, am Schalter daneben wird der Betrag ordnungsgemäß geändert.",
  "cap": "Datenkapselung: kein Griff durchs Glas, sondern über den Schalter.",
  "prompt": "Flache Vektor-Illustration im freundlichen Lehrbuchstil, Pastellfarben (Gelb #FFF1A8, Hellblau #CFE3FF, Mintgrün #D3F2D9, Rosa #FFD6E2), klare dunkle Konturen, leicht verspielt, heller Hintergrund (#FBFAF6). Motiv: In der Mitte steht ein gläserner Tresor, in dem ein Blatt Papier mit angedeuteten Zeilen liegt (eine Rechnung, ohne lesbaren Text). Links versucht eine Person, mit einem langen Greifarm direkt durch das Glas an das Papier zu kommen; ein rundes rotes Verbotssymbol ohne Schrift zeigt, dass das nicht geht. Rechts am Tresor ist ein kleiner Bankschalter mit Fenster. Dort reicht eine freundliche Mitarbeiterin einer Bäckerin mit Schürze und Brötchenkorb ein Formular. Personen divers dargestellt. WICHTIG: keinerlei Text, Buchstaben, Zahlen oder Logos im Bild. Querformat 16:9."
 }
};
