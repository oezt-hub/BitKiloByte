/* 12.1-M07 (erzeugt mit tools/reihen/r2.js) */
window.CONTENT = window.CONTENT || {};
window.CONTENT["12.1-M07"] = {
 "situation": "Herr Brandt will jede Position gleich angezeigt sehen.",
 "ziel": {
  "e": "Am Ende der Stunde können Sie eine Methode schreiben, die eine Position anzeigt, und sie an einem Objekt aufrufen.",
  "s": "Am Ende der Stunde können Sie Methoden ohne Parameter schreiben, sie an Objekten aufrufen und den Ablauf von Methodenaufrufen verfolgen.",
  "f": "Am Ende der Stunde können Sie parameterlose Objektmethoden deklarieren, aufrufen und den Kontrollfluss bei verschachtelten Methodenaufrufen nachvollziehen."
 },
 "ichkann": [
  "Ich kann die Teile eines [[Methodenkopf|Methodenkopfs]] benennen.",
  "Ich kann eine Methode an einem Objekt aufrufen: `p1.anzeigen();`",
  "Ich kann verfolgen, in welcher Reihenfolge Methoden ausgeführt werden."
 ],
 "begriffe": [
  "Methode",
  "Methodenkopf",
  "Objekt",
  "Konstruktor"
 ],
 "einstieg": [
  {
   "id": "a",
   "type": "mc",
   "lbl": "a",
   "q": {
    "e": "Was macht ein Konstruktor?",
    "s": "Was macht ein Konstruktor?",
    "f": "Welche Aufgabe hat ein Konstruktor?"
   },
   "opts": [
    "Er setzt beim Erzeugen die Startwerte.",
    "Er zeigt das Objekt an.",
    "Er löscht das Objekt."
   ],
   "a": [
    0
   ]
  },
  {
   "id": "b",
   "type": "open",
   "lbl": "b",
   "q": "Wie oft hat Herr Brandt auf dem Beleg 1019 die Zeile „Menge x Artikel zu je … Euro“ von Hand geschrieben? Was könnte dabei schiefgehen?"
  }
 ],
 "einstiegLsg": [
  {
   "t": "ul",
   "items": [
    "a) Er setzt beim Erzeugen die Startwerte.",
    "b) Dreimal. Jede Zeile kann anders aussehen oder Tippfehler enthalten – zum Beispiel die Menge −2."
   ]
  }
 ],
 "info": [
  {
   "title": "Was ist eine Methode?",
   "blocks": [
    {
     "t": "p",
     "x": {
      "e": "Eine **Methode** ist eine Fähigkeit eines Objekts. Eine Position soll sich selbst anzeigen können. Dafür schreiben wir die Methode `anzeigen()`.",
      "s": "Eine **Methode** ist eine Fähigkeit eines Objekts. Jede Position soll sich selbst anzeigen können – immer im gleichen Format. Dafür bekommt die Klasse `Position` die Methode `anzeigen()`.",
      "f": "Methoden definieren das Verhalten der Objekte einer Klasse. Die Klasse `Position` erhält die Methode `anzeigen()`, die den Zustand einheitlich ausgibt."
     }
    },
    {
     "t": "code",
     "code": "public class Position\n{\n    private String artikel;\n    private int menge;\n    private double einzelpreis;\n\n    public Position(String artikel, int menge, double einzelpreis)\n    {\n        this.artikel = artikel;\n        this.menge = menge;\n        this.einzelpreis = einzelpreis;\n    }\n\n    public void anzeigen()\n    {\n        System.out.println(menge + \" x \" + artikel + \" zu je \" + einzelpreis + \" Euro\");\n    }\n}",
     "title": "Position.java"
    },
    {
     "t": "table",
     "head": [
      "**Teil**",
      "**Bedeutung**"
     ],
     "rows": [
      [
       "`public`",
       "Die Methode darf von anderen Klassen aufgerufen werden."
      ],
      [
       "`void`",
       "Die Methode gibt nichts zurück, sie tut nur etwas (hier: anzeigen)."
      ],
      [
       "`anzeigen`",
       "der Name: ein Verb, klein geschrieben"
      ],
      [
       "`()`",
       "leere Klammern: Die Methode braucht keine Werte von außen."
      ],
      [
       "`{ … }`",
       "der Rumpf: die Anweisungen der Methode"
      ]
     ]
    },
    {
     "t": "box",
     "kind": "merke",
     "x": {
      "e": "Eine Methode hat einen **Kopf** und einen **Rumpf**. Der Name ist ein Verb. Die Methode benutzt die Attribute ihres eigenen Objekts.",
      "s": "Eine Methode besteht aus **Methodenkopf** und **Rumpf**. Methodennamen sind Verben. In der Methode kann man die Attribute des eigenen Objekts direkt benutzen.",
      "f": "Methodenkopf (Sichtbarkeit, Rückgabetyp, Name, Parameterliste) und Methodenrumpf bilden die Methode; im Rumpf ist der Zustand des aufgerufenen Objekts direkt zugreifbar."
     }
    }
   ]
  },
  {
   "title": "Eine Methode am Objekt aufrufen",
   "blocks": [
    {
     "t": "code",
     "code": "public class PositionTest\n{\n    public static void main(String[] args)\n    {\n        Position p1 = new Position(\"Barcode-Scanner\", 3, 129.5);\n        Position p2 = new Position(\"Etikettendrucker\", 1, 249.0);\n        p1.anzeigen();\n        p2.anzeigen();\n    }\n}",
     "title": "PositionTest.java",
     "out": "3 x Barcode-Scanner zu je 129.5 Euro\n1 x Etikettendrucker zu je 249.0 Euro"
    },
    {
     "t": "ul",
     "items": [
      {
       "e": "`p1.anzeigen();` heißt: Objekt p1, zeig dich an!",
       "s": "`p1.anzeigen();` heißt: „Objekt p1, führe deine Methode anzeigen aus.“",
       "f": "Aufrufsyntax: `objekt.methode();`"
      },
      {
       "e": "Jedes Objekt zeigt seine **eigenen** Werte.",
       "s": "Jedes Objekt zeigt dabei seine **eigenen** Attributwerte.",
       "f": "Die Methode arbeitet stets mit dem Zustand des Objekts, an dem sie aufgerufen wird."
      },
      {
       "e": "Das Testprogramm steht in einer eigenen Klasse `PositionTest`.",
       "s": "Das Testprogramm steht in einer eigenen Klasse `PositionTest` mit der main-Methode. So bleibt die Klasse Position sauber.",
       "f": "Die Testklasse `PositionTest` enthält main; Fach- und Testcode sind getrennt."
      }
     ]
    },
    {
     "t": "box",
     "kind": "tipp",
     "x": "In BlueJ: Objekt per Rechtsklick auf `Position` erzeugen, dann **Rechtsklick auf das rote Objekt** → `void anzeigen()`. Die Ausgabe erscheint im Terminal."
    }
   ]
  },
  {
   "title": "Der Ablauf: Sprung und Rücksprung",
   "blocks": [
    {
     "t": "p",
     "x": {
      "e": "Ruft main eine Methode auf, springt Java in die Methode. Wenn sie fertig ist, springt Java zurück in main.",
      "s": "Ruft main eine Methode auf, springt die Ausführung in die Methode. Ist die Methode fertig, geht es in main mit der nächsten Zeile weiter.",
      "f": "Beim Aufruf wechselt der Kontrollfluss in die Methode und kehrt nach deren Ende an die Aufrufstelle zurück."
     }
    },
    {
     "t": "ol",
     "items": [
      "main: `p1.anzeigen();` → Sprung in `anzeigen()`",
      "`anzeigen()` gibt die Zeile für p1 aus → Rücksprung",
      "main: `p2.anzeigen();` → wieder Sprung, diesmal für p2",
      "Rücksprung, main ist fertig"
     ]
    }
   ]
  },
  {
   "title": "Methoden rufen Methoden auf",
   "blocks": [
    {
     "t": "code",
     "code": "\n    public void zeigeLinie()\n    {\n        System.out.println(\"------------------------------\");\n    }\n\n    public void anzeigenMitLinie()\n    {\n        zeigeLinie();\n        anzeigen();\n        zeigeLinie();\n    }\n",
     "title": "weitere Methoden in Position"
    },
    {
     "t": "p",
     "x": {
      "e": "`anzeigenMitLinie()` benutzt zwei andere Methoden. So muss man den Code nicht doppelt schreiben.",
      "s": "`anzeigenMitLinie()` ruft zwei andere Methoden derselben Klasse auf. Innerhalb der Klasse schreibt man dafür nur den Namen: `zeigeLinie();`. So wird kein Code doppelt geschrieben.",
      "f": "Methoden derselben Klasse werden ohne Objektbezug aufgerufen (implizit `this.zeigeLinie()`); das vermeidet Redundanz."
     }
    },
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
      "+ zeigeLinie() : void",
      "+ anzeigenMitLinie() : void"
     ],
     "cap": "Klasse Position nach dieser Stunde"
    }
   ]
  }
 ],
 "aufgaben": [
  {
   "id": "A1",
   "nr": "1",
   "tier": "basis",
   "title": "Den Methodenkopf lesen",
   "min": 4,
   "afb": "I",
   "vh": [
    1
   ],
   "x": {
    "e": "Schauen Sie auf `public void anzeigen()`. Was bedeutet jeder Teil?",
    "s": "Erklären Sie die Teile des Methodenkopfs `public void anzeigen()`.",
    "f": "Analysieren Sie den Methodenkopf `public void anzeigen()`."
   },
   "items": [
    {
     "id": "a",
     "type": "mc",
     "lbl": "a",
     "q": "`void` bedeutet …",
     "opts": [
      "Die Methode gibt nichts zurück.",
      "Die Methode ist leer.",
      "Die Methode ist privat."
     ],
     "a": [
      0
     ]
    },
    {
     "id": "b",
     "type": "mc",
     "lbl": "b",
     "q": "Die leeren Klammern `()` bedeuten …",
     "opts": [
      "Die Methode braucht keine Werte von außen.",
      "Die Methode tut nichts.",
      "Die Methode hat einen Fehler."
     ],
     "a": [
      0
     ]
    },
    {
     "id": "c",
     "type": "mc",
     "lbl": "c",
     "q": "`public` bedeutet …",
     "opts": [
      "Andere Klassen dürfen die Methode aufrufen.",
      "Die Methode wird sofort ausgeführt.",
      "Die Methode gibt etwas zurück."
     ],
     "a": [
      0
     ]
    }
   ],
   "hints": [
    "Schauen Sie in die Tabelle im ersten Informationsabschnitt."
   ],
   "solution": [
    {
     "t": "p",
     "x": "a) Die Methode gibt nichts zurück. b) Sie braucht keine Werte von außen. c) Andere Klassen dürfen sie aufrufen."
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
    "s": "Was gibt das Programm aus?",
    "f": "Bestimmen Sie die Ausgabe."
   },
   "blocks": [
    {
     "t": "code",
     "code": "Position p1 = new Position(\"Etikettenrolle\", 10, 4.5);\nPosition p2 = new Position(\"Kassensystem Start\", 1, 350.0);\np2.anzeigen();\np1.anzeigen();",
     "title": "in main"
    }
   ],
   "items": [
    {
     "id": "a",
     "type": "predict",
     "q": "Ausgabe:",
     "lines": [
      "1 x Kassensystem Start zu je 350.0 Euro",
      "10 x Etikettenrolle zu je 4.5 Euro"
     ]
    }
   ],
   "hints": [
    "Die Reihenfolge der Aufrufe zählt, nicht die Reihenfolge des Erzeugens.",
    "Java schreibt 350.0 mit Punkt und einer Nachkommastelle."
   ],
   "solution": [
    {
     "t": "out",
     "x": "1 x Kassensystem Start zu je 350.0 Euro\n10 x Etikettenrolle zu je 4.5 Euro"
    }
   ]
  },
  {
   "id": "A3",
   "nr": "3",
   "tier": "basis",
   "title": "Die Klasse Position in BlueJ",
   "min": 10,
   "afb": "I",
   "vh": [
    3
   ],
   "pc": true,
   "produkt": true,
   "x": {
    "e": "Legen Sie das Projekt `wheresoft-positionen` an. Schreiben Sie die Klasse `Position` mit den Attributen, dem Konstruktor und `anzeigen()`. Machen Sie eine Position per Rechtsklick und rufen Sie `anzeigen()` auf.",
    "s": "Legen Sie das Projekt `wheresoft-positionen` an. Schreiben Sie die Klasse `Position` aus der Information (Attribute, Konstruktor, `anzeigen()`). Erzeugen Sie eine Position per Rechtsklick und rufen Sie `anzeigen()` am Objekt auf.",
    "f": "Implementieren Sie die Klasse `Position` (Projekt `wheresoft-positionen`) und testen Sie `anzeigen()` interaktiv."
   },
   "items": [
    {
     "id": "c",
     "type": "code",
     "q": "Ihre Klasse Position:",
     "starter": "",
     "checks": [
      {
       "re": "public\\s+class\\s+Position\\b",
       "ok": "Klasse Position",
       "bad": "Klassenkopf: public class Position"
      },
      {
       "re": "public\\s+Position\\s*\\(\\s*String\\s+\\w+\\s*,\\s*int\\s+\\w+\\s*,\\s*double\\s+\\w+\\s*\\)",
       "ok": "Konstruktor richtig",
       "bad": "Konstruktor: public Position(String artikel, int menge, double einzelpreis)"
      },
      {
       "re": "public\\s+void\\s+anzeigen\\s*\\(\\s*\\)",
       "ok": "Methode anzeigen()",
       "bad": "Methodenkopf: public void anzeigen()"
      },
      {
       "re": "println\\s*\\(\\s*menge\\s*\\+",
       "ok": "Ausgabe beginnt mit der Menge",
       "bad": "Ausgabe: menge + \" x \" + artikel + …"
      }
     ]
    },
    {
     "id": "d",
     "type": "check",
     "q": "In BlueJ erledigt:",
     "list": [
      "Position „Barcode-Scanner“, 3, 129.5 per Rechtsklick erzeugt",
      "anzeigen() am Objekt aufgerufen, Ausgabe stimmt"
     ]
    }
   ],
   "hints": [
    "Attribute und Konstruktor kennen Sie aus Reihe 1.",
    "Die Methode steht unter dem Konstruktor, vor der letzten Klammer."
   ],
   "solution": [
    {
     "t": "code",
     "code": "public class Position\n{\n    private String artikel;\n    private int menge;\n    private double einzelpreis;\n\n    public Position(String artikel, int menge, double einzelpreis)\n    {\n        this.artikel = artikel;\n        this.menge = menge;\n        this.einzelpreis = einzelpreis;\n    }\n\n    public void anzeigen()\n    {\n        System.out.println(menge + \" x \" + artikel + \" zu je \" + einzelpreis + \" Euro\");\n    }\n}"
    }
   ]
  },
  {
   "id": "A4",
   "nr": "4",
   "tier": "standard",
   "title": "Die Reihenfolge der Ausführung",
   "min": 6,
   "afb": "II",
   "vh": [
    1
   ],
   "x": {
    "e": "In welcher Reihenfolge laufen die Zeilen? Schreiben Sie die Zeilennummern auf.",
    "s": "In welcher Reihenfolge werden die nummerierten Zeilen ausgeführt? Notieren Sie die Zeilennummern.",
    "f": "Geben Sie die Ausführungsreihenfolge der Zeilen an."
   },
   "blocks": [
    {
     "t": "code",
     "code": "1  public void zeigeLinie() {\n2      System.out.println(\"-----\");\n3  }\n4  public void anzeigenMitLinie() {\n5      zeigeLinie();\n6      anzeigen();\n7      zeigeLinie();\n8  }\n9  // in main:  p1.anzeigenMitLinie();"
    }
   ],
   "items": [
    {
     "id": "a",
     "type": "field",
     "lbl": "a",
     "q": "Reihenfolge der Zeilen 2, 5, 6, 7 (mit Wiederholungen):",
     "accept": [
      "5, 2, 6, 7, 2",
      "5 2 6 7 2",
      "5,2,6,7,2"
     ],
     "ph": "5, …"
    },
    {
     "id": "b",
     "type": "field",
     "lbl": "b",
     "q": "Wie viele Linien erscheinen im Terminal?",
     "num": 2
    }
   ],
   "hints": [
    "Zeile 5 springt in zeigeLinie() – dort läuft Zeile 2.",
    "Nach Zeile 6 (anzeigen) folgt Zeile 7, die wieder in Zeile 2 springt."
   ],
   "solution": [
    {
     "t": "p",
     "x": "a) 5, 2, 6, 7, 2 b) zwei Linien, dazwischen die Position."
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
      "public anzeigen()",
      "{",
      "    System.out.println(menge + \" x \" + Artikel);",
      "}",
      "// in main:",
      "Position p1 = new Position(\"Scanner\", 2, 129.5);",
      "anzeigen();",
      "p1.anzeigen;"
     ],
     "errors": {
      "1": "void fehlt",
      "3": "artikel klein",
      "7": "Objekt fehlt: p1.anzeigen();",
      "8": "Klammern fehlen: p1.anzeigen();"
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
    "Prüfen Sie den Methodenkopf: Fehlt ein Teil?",
    "In main braucht ein Aufruf immer ein Objekt und Klammern."
   ],
   "solution": [
    {
     "t": "ul",
     "items": [
      "Zeile 1: `public void anzeigen()`",
      "Zeile 3: `artikel`",
      "Zeile 7: `p1.anzeigen();`",
      "Zeile 8: `p1.anzeigen();`"
     ]
    }
   ]
  },
  {
   "id": "A6",
   "nr": "6",
   "tier": "standard",
   "title": "Herrn Brandts Beleg als Testprogramm",
   "min": 12,
   "afb": "II",
   "vh": [
    3
   ],
   "pc": true,
   "produkt": true,
   "x": {
    "e": "Schreiben Sie die Klasse `PositionTest`. Sie macht die drei Positionen vom Beleg 1019 (Mengen richtig, also 2 Etikettenrollen) und zeigt sie mit Linien an. Ergänzen Sie dafür in Position `zeigeLinie()` und `anzeigenMitLinie()`.",
    "s": "Ergänzen Sie in `Position` die Methoden `zeigeLinie()` und `anzeigenMitLinie()`. Schreiben Sie dann die Klasse `PositionTest`: Sie erzeugt die drei Positionen von Beleg 1019 (mit der richtigen Menge 2 bei den Etikettenrollen) und zeigt jede mit Linien an.",
    "f": "Implementieren Sie `zeigeLinie()` und `anzeigenMitLinie()` und eine Testklasse, die die drei Positionen von Beleg 1019 (korrigierte Menge) instanziiert und ausgibt."
   },
   "items": [
    {
     "id": "c",
     "type": "code",
     "q": "Ihre Klasse PositionTest:",
     "starter": "",
     "checks": [
      {
       "re": "new\\s+Position\\s*\\([^)]*\\)[\\s\\S]*new\\s+Position\\s*\\([^)]*\\)[\\s\\S]*new\\s+Position",
       "ok": "drei Positionen erzeugt",
       "bad": "Erzeugen Sie drei Positionen mit new."
      },
      {
       "re": "\\w+\\.anzeigenMitLinie\\s*\\(\\s*\\)\\s*;",
       "ok": "anzeigenMitLinie() am Objekt aufgerufen",
       "bad": "Aufruf: p1.anzeigenMitLinie();"
      },
      {
       "re": "Etikettenrolle[^)]*,\\s*2\\s*,",
       "ok": "Menge der Etikettenrollen: 2",
       "bad": "Die Menge der Etikettenrollen ist 2, nicht −2."
      }
     ],
     "out": "------------------------------\n1 x Kassensystem Start zu je 350.0 Euro\n------------------------------\n------------------------------\n2 x Etikettenrollen zu je 12.9 Euro\n------------------------------\n------------------------------\n1 x Schulung (halber Tag) zu je 340.0 Euro\n------------------------------"
    }
   ],
   "hints": [
    "Die Positionen stehen auf dem Beleg in der Haupt-Lernsituation.",
    "Jede Position einmal: p1.anzeigenMitLinie(); p2.anzeigenMitLinie(); p3.anzeigenMitLinie();"
   ],
   "solution": [
    {
     "t": "code",
     "code": "public class PositionTest\n{\n    public static void main(String[] args)\n    {\n        Position p1 = new Position(\"Kassensystem Start\", 1, 350.0);\n        Position p2 = new Position(\"Etikettenrollen\", 2, 12.9);\n        Position p3 = new Position(\"Schulung (halber Tag)\", 1, 340.0);\n        p1.anzeigenMitLinie();\n        p2.anzeigenMitLinie();\n        p3.anzeigenMitLinie();\n    }\n}"
    }
   ]
  },
  {
   "id": "A7",
   "nr": "7",
   "tier": "experte",
   "title": "Verschachtelte Aufrufe",
   "min": 6,
   "afb": "III",
   "vh": [
    1
   ],
   "x": {
    "e": "Was steht im Terminal?",
    "s": "Notieren Sie die vollständige Ausgabe.",
    "f": "Bestimmen Sie die Ausgabe und erläutern Sie den Kontrollfluss."
   },
   "blocks": [
    {
     "t": "code",
     "code": "public void a() { System.out.println(\"A\"); b(); System.out.println(\"C\"); }\npublic void b() { System.out.println(\"B\"); }\n// in main:\np1.b();\np1.a();"
    }
   ],
   "items": [
    {
     "id": "a",
     "type": "predict",
     "q": "Ausgabe:",
     "lines": [
      "B",
      "A",
      "B",
      "C"
     ]
    },
    {
     "id": "b",
     "type": "open",
     "lbl": null,
     "q": "Erklären Sie, warum B zweimal erscheint.",
     "core": false
    }
   ],
   "hints": [
    "Erst wird b() direkt aufgerufen, dann a() – und a() ruft selbst b() auf."
   ],
   "solution": [
    {
     "t": "out",
     "x": "B\nA\nB\nC"
    },
    {
     "t": "p",
     "x": "b() wird einmal direkt aus main und einmal aus a() heraus aufgerufen. Nach b() kehrt a() zurück und gibt C aus."
    }
   ]
  },
  {
   "id": "A8",
   "nr": "8",
   "tier": "experte",
   "title": "Eine Zeile für den Lieferschein",
   "min": 8,
   "afb": "III",
   "vh": [
    2,
    3
   ],
   "pc": true,
   "x": {
    "e": "Auf dem Lieferschein steht kein Preis. Schreiben Sie die Methode `anzeigenLieferschein()`. Sie zeigt nur Menge und Artikel. Ergänzen Sie auch das Klassendiagramm.",
    "s": "Auf dem Lieferschein stehen keine Preise. Schreiben Sie die Methode `anzeigenLieferschein()`, die nur Menge und Artikel ausgibt, und ergänzen Sie das Klassendiagramm.",
    "f": "Implementieren Sie `anzeigenLieferschein()` (Ausgabe ohne Preis) und notieren Sie die Methode in UML."
   },
   "items": [
    {
     "id": "c",
     "type": "code",
     "q": "Ihre Methode:",
     "starter": "",
     "checks": [
      {
       "re": "public\\s+void\\s+anzeigenLieferschein\\s*\\(\\s*\\)",
       "ok": "Methodenkopf richtig",
       "bad": "public void anzeigenLieferschein()"
      }
     ],
     "out": "3 x Barcode-Scanner"
    },
    {
     "id": "b",
     "type": "field",
     "lbl": "b",
     "q": "Wie lautet die Zeile im Klassendiagramm?",
     "accept": [
      "+ anzeigenLieferschein() : void",
      "+anzeigenLieferschein():void",
      "+ anzeigenLieferschein(): void"
     ]
    }
   ],
   "hints": [
    "Wie anzeigen(), nur ohne den Preis.",
    "UML: Plus, Name, Klammern, Doppelpunkt, Rückgabetyp."
   ],
   "solution": [
    {
     "t": "code",
     "code": "public void anzeigenLieferschein()\n{\n    System.out.println(menge + \" x \" + artikel);\n}"
    },
    {
     "t": "p",
     "x": "UML: `+ anzeigenLieferschein() : void`"
    }
   ]
  }
 ],
 "quiz": [
  {
   "type": "mc",
   "q": "Was bedeutet `void` im Methodenkopf?",
   "opts": [
    "Die Methode gibt nichts zurück.",
    "Die Methode ist privat.",
    "Die Methode hat Parameter.",
    "Die Methode ist fehlerhaft."
   ],
   "a": [
    0
   ],
   "expl": "void: kein Rückgabewert."
  },
  {
   "type": "mc",
   "q": "Wie ruft man `anzeigen()` am Objekt p2 auf?",
   "opts": [
    "p2.anzeigen();",
    "anzeigen(p2);",
    "Position.anzeigen();",
    "p2 = anzeigen();"
   ],
   "a": [
    0
   ],
   "expl": "objekt.methode();"
  },
  {
   "type": "mc",
   "q": "Was passiert nach dem Ende einer Methode?",
   "opts": [
    "Die Ausführung springt zur Aufrufstelle zurück.",
    "Das Programm endet.",
    "Die Methode startet erneut.",
    "Das Objekt wird gelöscht."
   ],
   "a": [
    0
   ],
   "expl": "Sprung und Rücksprung."
  },
  {
   "type": "mc",
   "q": "Wie steht `anzeigen()` im Klassendiagramm?",
   "opts": [
    "+ anzeigen() : void",
    "- anzeigen : void",
    "anzeigen()",
    "+ void anzeigen"
   ],
   "a": [
    0
   ],
   "expl": "Sichtbarkeit, Name, Klammern, Rückgabetyp."
  }
 ],
 "reflexion": {
  "q": "Was ist für Herrn Brandt besser, seit jede Position eine eigene Methode anzeigen() hat?",
  "a": "Alle Positionen sehen gleich aus, und niemand muss die Zeile mehr von Hand schreiben. Eine Änderung am Format macht man nur an einer Stelle."
 },
 "eigen": true,
 "bild": {
  "id": "IMG-12.1-M07-01",
  "alt": "Eine Werkbank mit gleichen Werkzeugkästen.",
  "prompt": "Flache Vektor-Illustration im freundlichen Lehrbuchstil, Pastellfarben (Gelb #FFF1A8, Hellblau #CFE3FF, Mintgrün #D3F2D9, Rosa #FFD6E2) mit Akzenten in Dunkelblau #2B3A8F, klare dunkle Konturen, leicht verspielt, heller Hintergrund (#FBFAF6). Ort: das helle Büro der wheresoft GmbH, eines kleinen Softwarehauses. Personen jugendlich bis jung erwachsen, divers, freundlich. Motiv: Eine Werkbank mit gleichen Werkzeugkästen. Ein Roboterarm holt immer wieder denselben Kasten mit einem Listen-Symbol (Menü) heraus, statt alles neu zu bauen. Kein Text, keine Buchstaben, keine Ziffern, keine Logos im Bild.",
  "format": "16:9, mindestens 1600 × 900 Pixel"
 }
};
