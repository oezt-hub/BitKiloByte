/* 12.1-E18 (erzeugt mit tools/reihen/z1.js) */
window.CONTENT = window.CONTENT || {};
window.CONTENT["12.1-E18"] = {
 "situation": "Jede Kundenart bekommt einen anderen Rabatt.",
 "ziel": {
  "e": "Am Ende der Stunde berechnet jede Kundenart ihren eigenen Rabatt – mit derselben Methode.",
  "s": "Am Ende der Stunde können Sie Methoden in Unterklassen überschreiben, eine abstrakte Oberklasse verwenden und Objekte verschiedener Unterklassen gemeinsam in einer Liste verarbeiten.",
  "f": "Am Ende der Stunde können Sie Methoden überschreiben, abstrakte Klassen und Methoden einsetzen und Polymorphie bei der Verarbeitung heterogener Objektsammlungen erläutern."
 },
 "ichkann": [
  "Ich kann eine geerbte Methode [[Überschreiben|überschreiben]] (@Override).",
  "Ich kann erklären, was eine [[abstrakte Klasse]] ist.",
  "Ich kann erklären, warum `k.berechnePreis(680)` je nach Objekt etwas anderes liefert."
 ],
 "begriffe": [
  "Überschreiben",
  "abstrakte Klasse",
  "Vererbung",
  "Oberklasse"
 ],
 "einstieg": [
  {
   "id": "a",
   "type": "mc",
   "lbl": "a",
   "q": "Was steht in der Klasse Firmenkunde hinter `extends`?",
   "opts": [
    "Kunde",
    "Privatkunde",
    "super"
   ],
   "a": [
    0
   ]
  },
  {
   "id": "b",
   "type": "open",
   "lbl": "b",
   "q": "Firmenkunden bekommen 3 % Rabatt, Privatkunden bei der ersten Bestellung 5 %. Wo würden Sie die Regel programmieren?"
  }
 ],
 "einstiegLsg": [
  {
   "t": "ul",
   "items": [
    "a) Kunde",
    "b) In jeder Unterklasse eine eigene Regel – aber mit demselben Methodennamen, damit man alle Kunden gleich behandeln kann."
   ]
  }
 ],
 "info": [
  {
   "title": "Methoden überschreiben",
   "blocks": [
    {
     "t": "code",
     "code": "@Override\npublic double berechneRabattProzent()\n{\n    return 3;\n}",
     "title": "in Firmenkunde"
    },
    {
     "t": "ul",
     "items": [
      {
       "e": "Die Unterklasse schreibt eine Methode mit **genau demselben Kopf** wie die Oberklasse. Dann gilt ihre eigene Version.",
       "s": "Eine Unterklasse kann eine geerbte Methode **überschreiben**: gleicher Name, gleiche Parameter, gleicher Rückgabetyp – aber eigener Rumpf.",
       "f": "Überschreiben: Neuimplementierung einer geerbten Methode mit identischer Signatur."
      },
      {
       "e": "`@Override` zeigt: Hier wird überschrieben. Java prüft dann, ob der Kopf stimmt.",
       "s": "`@Override` macht das sichtbar; Java meldet einen Fehler, wenn es gar keine passende Methode in der Oberklasse gibt.",
       "f": "`@Override` lässt den Compiler die Signatur prüfen."
      },
      {
       "e": "Mit `super.anzeigen()` kann man die alte Version mitbenutzen.",
       "s": "Mit `super.anzeigen();` ruft man die Version der Oberklasse auf und ergänzt sie.",
       "f": "`super.methode()` delegiert an die Oberklassenimplementierung."
      }
     ]
    },
    {
     "t": "code",
     "code": "@Override\npublic void anzeigen()\n{\n    super.anzeigen();\n    System.out.println(\"   USt-IdNr.: \" + ustId);\n}",
     "title": "anzeigen() in Firmenkunde"
    }
   ]
  },
  {
   "title": "Die abstrakte Oberklasse",
   "blocks": [
    {
     "t": "code",
     "code": "public abstract class Kunde\n{\n    protected int kundennr;\n    protected String name;\n    protected String ort;\n\n    public Kunde(int kundennr, String name, String ort)\n    {\n        this.kundennr = kundennr;\n        this.name = name;\n        this.ort = ort;\n    }\n\n    public void anzeigen()\n    {\n        System.out.println(kundennr + \" \" + name + \", \" + ort);\n    }\n\n    public abstract double berechneRabattProzent();\n\n    public double berechnePreis(double listenpreis)\n    {\n        return Math.round(listenpreis * (100 - berechneRabattProzent())) / 100.0;\n    }\n}",
     "title": "Kunde.java"
    },
    {
     "t": "ul",
     "items": [
      {
       "e": "`abstract` heißt: Von Kunde selbst macht man keine Objekte. Es gibt nur Firmen- und Privatkunden.",
       "s": "`public abstract class Kunde`: Von Kunde selbst kann man **keine Objekte** erzeugen – jeder Kunde ist entweder Firmen- oder Privatkunde.",
       "f": "Abstrakte Klassen sind nicht instanziierbar."
      },
      {
       "e": "Die abstrakte Methode hat keinen Rumpf. Jede Unterklasse **muss** sie schreiben.",
       "s": "`public abstract double berechneRabattProzent();` hat **keinen Rumpf**. Jede Unterklasse **muss** sie überschreiben.",
       "f": "Abstrakte Methoden erzwingen eine Implementierung in jeder konkreten Unterklasse."
      },
      {
       "e": "`berechnePreis` benutzt die Methode trotzdem. Welche Version läuft, hängt vom Objekt ab.",
       "s": "`berechnePreis` nutzt `berechneRabattProzent()` – welche Version läuft, entscheidet das Objekt zur Laufzeit.",
       "f": "`berechnePreis` ruft die abstrakte Methode auf; die Bindung erfolgt dynamisch."
      }
     ]
    },
    {
     "t": "uml",
     "classes": [
      {
       "name": "Kunde",
       "abstract": true,
       "attrs": [
        "# kundennr : int",
        "# name : String",
        "# ort : String"
       ],
       "meths": [
        "+ anzeigen() : void",
        "+ berechneRabattProzent() : double {abstract}",
        "+ berechnePreis(listenpreis : double) : double"
       ]
      },
      {
       "name": "Firmenkunde",
       "attrs": [
        "- ustId : String"
       ],
       "meths": [
        "+ berechneRabattProzent() : double",
        "+ anzeigen() : void"
       ]
      },
      {
       "name": "Privatkunde",
       "attrs": [
        "- ersteBestellung : boolean"
       ],
       "meths": [
        "+ berechneRabattProzent() : double"
       ]
      }
     ],
     "rel": [
      {
       "a": 1,
       "b": 0,
       "type": "inherit"
      },
      {
       "a": 2,
       "b": 0,
       "type": "inherit"
      }
     ],
     "cap": "Abstrakte Oberklasse (Name kursiv): Jede Unterklasse muss berechneRabattProzent() selbst festlegen."
    }
   ]
  },
  {
   "title": "Eine Liste, verschiedene Kunden: Polymorphie",
   "blocks": [
    {
     "t": "code",
     "code": "import java.util.ArrayList;\n\npublic class KundenTest\n{\n    public static void main(String[] args)\n    {\n        ArrayList<Kunde> kunden = new ArrayList<Kunde>();\n        kunden.add(new Firmenkunde(601, \"Café Morgenrot\", \"Bonn\", \"DE123456789\"));\n        kunden.add(new Privatkunde(602, \"Lena Hoffmann\", \"Köln\", true));\n        kunden.add(new Privatkunde(603, \"Tim Weber\", \"Bonn\", false));\n        for (Kunde k : kunden)\n        {\n            k.anzeigen();\n            System.out.println(\"   Schulung Kassensystem: \" + k.berechnePreis(680.0) + \" Euro\");\n        }\n    }\n}",
     "title": "KundenTest.java",
     "out": "601 Café Morgenrot, Bonn\n   USt-IdNr.: DE123456789\n   Schulung Kassensystem: 659.6 Euro\n602 Lena Hoffmann, Köln\n   Schulung Kassensystem: 646.0 Euro\n603 Tim Weber, Bonn\n   Schulung Kassensystem: 680.0 Euro"
    },
    {
     "t": "box",
     "kind": "merke",
     "x": {
      "e": "Derselbe Aufruf `k.berechnePreis(680.0)` gibt verschiedene Preise. Das Objekt entscheidet. Das heißt **Polymorphie**.",
      "s": "Derselbe Aufruf `k.berechnePreis(680.0)` liefert je nach Objekt einen anderen Preis – das Objekt entscheidet, welche Version von `berechneRabattProzent()` läuft. Das nennt man **Polymorphie** (Vielgestaltigkeit).",
      "f": "Polymorphie: Ein Aufruf über eine Oberklassenreferenz führt die Implementierung der tatsächlichen Klasse des Objekts aus (dynamische Bindung)."
     }
    },
    {
     "t": "anim",
     "kind": "bild",
     "title": "Derselbe Aufruf, verschiedene Methoden",
     "szene": "<div><p class=\"ba-t\">Liste kunden</p><div class=\"ba-heim\"><span class=\"ba-zg\" data-w=\"k\" data-k=\"zg\" data-h>k</span></div><div class=\"ba-3 ba-idx\"><div><div class=\"ba-platz\" data-p=\"p0\"></div><div class=\"ba-o k\" data-k=\"k0\"><p><b>Firmenkunde</b></p><p>name = \"Café Morgenrot\"</p><p><small>Preis:&nbsp;</small><span class=\"k g\" data-k=\"pr0\" data-h>659.6 Euro</span></p></div></div><div><div class=\"ba-platz\" data-p=\"p1\"></div><div class=\"ba-o k\" data-k=\"k1\"><p><b>Privatkunde</b></p><p>name = \"Lena Hoffmann\"</p><p><small>Preis:&nbsp;</small><span class=\"k g\" data-k=\"pr1\" data-h>646.0 Euro</span></p></div></div><div><div class=\"ba-platz\" data-p=\"p2\"></div><div class=\"ba-o k\" data-k=\"k2\"><p><b>Privatkunde</b></p><p>name = \"Tim Weber\"</p><p><small>Preis:&nbsp;</small><span class=\"k g\" data-k=\"pr2\" data-h>680.0 Euro</span></p></div></div></div></div>\n<div class=\"ba-2 ba-br\" style=\"column-gap:60px\"><div class=\"ba-sp2\"><div><p class=\"ba-t w\">In main</p><div class=\"ba-b\"><div class=\"ba-z\" data-z=\"m1\">for (Kunde k : kunden)</div><div class=\"ba-z i1\" data-z=\"m2\">k.berechnePreis(680.0)</div></div></div><div><p class=\"ba-t p\">In der Klasse Kunde</p><div class=\"ba-b\" data-m=\"ku\"><div class=\"ba-z\" data-z=\"b1\">public double berechnePreis(double listenpreis)</div><div class=\"ba-z i1\" data-z=\"b2\">listenpreis minus <span class=\"k\" data-k=\"ruf\">berechneRabattProzent()</span></div></div></div></div>\n<div class=\"ba-sp2\"><div><p class=\"ba-t p\">In der Klasse Firmenkunde</p><div data-k=\"kf\"><div class=\"ba-b\" data-m=\"kf\"><div class=\"ba-z\" data-z=\"f1\">public double berechneRabattProzent()</div><div class=\"ba-z i1\" data-z=\"f2\">return <span class=\"k\" data-k=\"rf\">3</span>;</div></div></div></div><div><p class=\"ba-t p\">In der Klasse Privatkunde</p><div data-k=\"kp\"><div class=\"ba-b\" data-m=\"kp\"><div class=\"ba-z\" data-z=\"p1\">public double berechneRabattProzent()</div><div class=\"ba-z i1\" data-z=\"p2\">if (ersteBestellung) return <span class=\"k\" data-k=\"r5\">5</span>;</div><div class=\"ba-z i1\" data-z=\"p3\">return <span class=\"k\" data-k=\"r0\">0</span>;</div></div></div></div></div></div>",
     "steps": [
      {
       "x": "In der Liste stehen ein Firmenkunde und zwei Privatkunden. Für alle drei ruft main dieselbe Zeile auf: `k.berechnePreis(680.0)`."
      },
      {
       "x": "`k` steht für den ersten Kunden. `berechnePreis` steht nur einmal da, in der Klasse Kunde. Sie braucht den Rabatt.",
       "z": [
        "m2",
        "b2"
       ],
       "m": [
        "ku"
       ],
       "f": {
        "k0": "w",
        "ruf": "w"
       },
       "an": [
        "zg"
       ],
       "ort": {
        "k": "p0"
       }
      },
      {
       "x": "Das Objekt ist ein **Firmenkunde**. Deshalb läuft die Methode aus der Klasse Firmenkunde. Sie liefert 3 Prozent.",
       "z": [
        "m2",
        "b2",
        "f2"
       ],
       "m": [
        "ku",
        "kf"
       ],
       "f": {
        "k0": "w",
        "ruf": "w",
        "rf": "g"
       },
       "an": [
        "zg"
       ],
       "ort": {
        "k": "p0"
       },
       "pf": [
        "f"
       ]
      },
      {
       "x": "680 Euro minus 3 Prozent sind 659.6 Euro.",
       "z": [
        "m2",
        "b2"
       ],
       "m": [
        "ku"
       ],
       "f": {
        "k0": "g"
       },
       "an": [
        "zg",
        "pr0"
       ],
       "ort": {
        "k": "p0"
       },
       "flug": [
        [
         "659.6 Euro",
         "ruf",
         "pr0",
         "g"
        ]
       ]
      },
      {
       "x": "Nun steht `k` für Lena Hoffmann, ein **Privatkunde**. Derselbe Aufruf landet jetzt in der anderen Klasse. Es ist die erste Bestellung, also 5 Prozent.",
       "z": [
        "m2",
        "b2",
        "p2"
       ],
       "m": [
        "ku",
        "kp"
       ],
       "f": {
        "k1": "w",
        "ruf": "w",
        "r5": "g"
       },
       "an": [
        "zg",
        "pr0"
       ],
       "ort": {
        "k": "p1"
       },
       "pf": [
        "p"
       ]
      },
      {
       "x": "680 Euro minus 5 Prozent sind 646 Euro.",
       "z": [
        "m2",
        "b2"
       ],
       "m": [
        "ku"
       ],
       "f": {
        "k1": "g"
       },
       "an": [
        "zg",
        "pr0",
        "pr1"
       ],
       "ort": {
        "k": "p1"
       },
       "flug": [
        [
         "646.0 Euro",
         "ruf",
         "pr1",
         "g"
        ]
       ]
      },
      {
       "x": "Auch Tim Weber ist ein Privatkunde, aber es ist nicht die erste Bestellung. Er bekommt 0 Prozent Rabatt und zahlt 680 Euro.",
       "z": [
        "m2",
        "b2",
        "p3"
       ],
       "m": [
        "ku",
        "kp"
       ],
       "f": {
        "k2": "g",
        "ruf": "w",
        "r0": "g"
       },
       "an": [
        "zg",
        "pr0",
        "pr1",
        "pr2"
       ],
       "ort": {
        "k": "p2"
       },
       "pf": [
        "p"
       ],
       "flug": [
        [
         "680.0 Euro",
         "ruf",
         "pr2",
         "g"
        ]
       ]
      },
      {
       "x": "**Polymorphie**: Der Aufruf ist immer gleich. Das Objekt entscheidet, welche Methode läuft.",
       "an": [
        "pr0",
        "pr1",
        "pr2"
       ],
       "f": {
        "k0": "g",
        "k1": "g",
        "k2": "g"
       }
      }
     ],
     "pfeile": {
      "f": [
       "ruf",
       "kf",
       "w"
      ],
      "p": [
       "ruf",
       "kp",
       "w"
      ]
     },
     "quiz": {
      "4": {
       "q": "Der nächste Kunde ist Lena Hoffmann, ein Privatkunde. In welcher Klasse läuft <code>berechneRabattProzent()</code>?",
       "opts": [
        "Kunde",
        "Firmenkunde",
        "Privatkunde"
       ],
       "ok": 2,
       "why": "Es läuft immer die Version der Klasse, zu der das Objekt gehört."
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
   "title": "Welche Version läuft?",
   "min": 4,
   "afb": "I",
   "vh": [
    1
   ],
   "x": {
    "e": "Was liefert `berechneRabattProzent()`?",
    "s": "Bestimmen Sie den Rückgabewert von `berechneRabattProzent()`.",
    "f": "Bestimmen Sie den Rückgabewert."
   },
   "items": [
    {
     "id": "a",
     "type": "field",
     "lbl": "a",
     "q": "Firmenkunde",
     "num": 3
    },
    {
     "id": "b",
     "type": "field",
     "lbl": "b",
     "q": "Privatkunde mit ersteBestellung = true",
     "num": 5
    },
    {
     "id": "c",
     "type": "field",
     "lbl": "c",
     "q": "Privatkunde mit ersteBestellung = false",
     "num": 0
    }
   ],
   "solution": [
    {
     "t": "p",
     "x": "a) 3 b) 5 c) 0"
    }
   ],
   "tips": [
    "Suchen Sie in jeder Unterklasse die Methode `berechneRabattProzent()`. Welche Zahl gibt sie zurück?",
    "Firmenkunde gibt immer dieselbe Zahl zurück. Privatkunde entscheidet mit if nach `ersteBestellung`.",
    "a) 3. b) ersteBestellung ist true, also gilt der if-Zweig: 5. Und c)? Dann wird der if-Zweig übersprungen."
   ]
  },
  {
   "id": "A2",
   "nr": "2",
   "tier": "basis",
   "title": "Ausgabe vorhersagen",
   "min": 6,
   "afb": "I",
   "vh": [
    1
   ],
   "x": {
    "e": "Was gibt KundenTest aus?",
    "s": "Bestimmen Sie die Ausgabe von KundenTest.",
    "f": "Bestimmen Sie die Ausgabe."
   },
   "items": [
    {
     "id": "a",
     "type": "predict",
     "q": "Ausgabe:",
     "lines": [
      "601 Café Morgenrot, Bonn",
      "   USt-IdNr.: DE123456789",
      "   Schulung Kassensystem: 659.6 Euro",
      "602 Lena Hoffmann, Köln",
      "   Schulung Kassensystem: 646.0 Euro",
      "603 Tim Weber, Bonn",
      "   Schulung Kassensystem: 680.0 Euro"
     ]
    }
   ],
   "solution": [
    {
     "t": "out",
     "x": "601 Café Morgenrot, Bonn\n   USt-IdNr.: DE123456789\n   Schulung Kassensystem: 659.6 Euro\n602 Lena Hoffmann, Köln\n   Schulung Kassensystem: 646.0 Euro\n603 Tim Weber, Bonn\n   Schulung Kassensystem: 680.0 Euro"
    }
   ],
   "tips": [
    "Die Schleife läuft dreimal. Jeder Kunde zeigt erst seine Daten, dann den Preis. Fragen Sie bei jedem: Welche Version von `anzeigen()` läuft, welcher Rabatt gilt?",
    "Nur Firmenkunde hat ein eigenes `anzeigen()` mit USt-IdNr. Die Rabatte sind 3 %, 5 % und 0 % auf 680 €.",
    [
     {
      "t": "p",
      "x": "So beginnt die Ausgabe. Ergänzen Sie die Preise der Privatkunden:"
     },
     {
      "t": "out",
      "x": "601 Café Morgenrot, Bonn\n   USt-IdNr.: DE123456789\n   Schulung Kassensystem: 659.6 Euro\n602 Lena Hoffmann, Köln\n   Schulung Kassensystem: ___ Euro\n603 Tim Weber, Bonn\n   Schulung Kassensystem: ___ Euro"
     }
    ]
   ]
  },
  {
   "id": "A3",
   "nr": "3",
   "tier": "basis",
   "title": "Überschreiben programmieren",
   "min": 12,
   "afb": "I",
   "vh": [
    3
   ],
   "pc": true,
   "produkt": true,
   "kurz45": {
    "min": 7,
    "starter": "public class Privatkunde extends Kunde\n{\n    private boolean ersteBestellung;\n\n    public Privatkunde(int kundennr, String name, String ort, boolean ersteBestellung)\n    {\n        super(kundennr, name, ort);\n        this.ersteBestellung = ersteBestellung;\n    }\n\n    // Ergänzen: berechneRabattProzent() überschreiben\n    // Erste Bestellung: 5 Prozent, sonst 0 Prozent\n}"
   },
   "x": {
    "e": "Machen Sie Kunde abstrakt. Schreiben Sie `berechneRabattProzent()` in beide Unterklassen und `berechnePreis` in Kunde.",
    "s": "Machen Sie Kunde abstrakt, ergänzen Sie `berechnePreis` und die abstrakte Methode und überschreiben Sie `berechneRabattProzent()` in beiden Unterklassen.",
    "f": "Implementieren Sie die abstrakte Oberklasse und die Überschreibungen."
   },
   "items": [
    {
     "id": "c",
     "type": "code",
     "q": "Ihre Klasse Privatkunde:",
     "starter": "",
     "checks": [
      {
       "re": "@Override",
       "ok": "@Override verwendet",
       "bad": "@Override vor der Methode"
      },
      {
       "re": "public\\s+double\\s+berechneRabattProzent\\s*\\(\\s*\\)",
       "ok": "gleicher Methodenkopf",
       "bad": "public double berechneRabattProzent()",
       "tip": {
        "e": "Der Kopf muss genau so sein wie in Kunde. Die Methode ist öffentlich. Sie gibt eine Kommazahl zurück und bekommt nichts.",
        "s": "Der Methodenkopf muss genau so lauten wie in der Oberklasse Kunde: öffentlich, Rückgabe als Kommazahl, keine Parameter."
       }
      },
      {
       "re": "if\\s*\\(\\s*ersteBestellung\\s*\\)",
       "ok": "Regel für die erste Bestellung",
       "bad": "if (ersteBestellung)",
       "tip": {
        "e": "Die Regel für die erste Bestellung fehlt. Fragen Sie das Attribut ersteBestellung mit if ab.",
        "s": "Die Regel für die erste Bestellung fehlt. Fragen Sie das Attribut ersteBestellung in einer Bedingung ab."
       }
      }
     ]
    },
    {
     "id": "d",
     "type": "probe",
     "q": "ByteBach testet Ihren Code:",
     "tests": [
      {
       "t": "`new Kunde(…)` geht nicht mehr – Kunde ist abstrakt.",
       "code": "Kunde k = new Kunde(601, \"Test\", \"Essen\");",
       "compileFail": true
      },
      {
       "t": "Privatkunde mit erster Bestellung: `berechnePreis(680)` liefert 646.0",
       "code": "System.out.println(new Privatkunde(602, \"Lea Muster\", \"Essen\", true).berechnePreis(680));",
       "expect": "646.0"
      }
     ]
    }
   ],
   "solution": [
    {
     "t": "code",
     "code": "public class Privatkunde extends Kunde\n{\n    private boolean ersteBestellung;\n\n    public Privatkunde(int kundennr, String name, String ort, boolean ersteBestellung)\n    {\n        super(kundennr, name, ort);\n        this.ersteBestellung = ersteBestellung;\n    }\n\n    @Override\n    public double berechneRabattProzent()\n    {\n        if (ersteBestellung)\n        {\n            return 5;\n        }\n        return 0;\n    }\n}",
     "title": "Privatkunde.java"
    }
   ],
   "tips": [
    "Drei Stellen: Kunde wird abstrakt, Kunde bekommt die abstrakte Methode und `berechnePreis`, jede Unterklasse überschreibt die Methode.",
    [
     {
      "t": "p",
      "x": "Das Gerüst für Privatkunde:"
     },
     {
      "t": "code",
      "code": "@Override\npublic ___ berechneRabattProzent()\n{\n    if (___)\n    {\n        return ___;\n    }\n    return ___;\n}"
     }
    ],
    [
     {
      "t": "p",
      "x": "Fast fertig. Es fehlt nur der Methodenkopf:"
     },
     {
      "t": "code",
      "code": "@Override\n___   // genau derselbe Kopf wie in Kunde, aber ohne abstract\n{\n    if (ersteBestellung)\n    {\n        return 5;\n    }\n    return 0;\n}"
     }
    ]
   ]
  },
  {
   "id": "A4",
   "nr": "4",
   "tier": "standard",
   "title": "Preise berechnen",
   "min": 6,
   "afb": "II",
   "vh": [
    1
   ],
   "x": {
    "e": "Listenpreis 340 Euro. Was zahlt jeder?",
    "s": "Die Schulung „Excel Grundlagen“ kostet 340 €. Berechnen Sie `berechnePreis(340.0)`.",
    "f": "Bestimmen Sie die Rückgabewerte für den Listenpreis 340 €."
   },
   "items": [
    {
     "id": "a",
     "type": "trace",
     "head": [
      "Kunde",
      "Rabatt %",
      "berechnePreis(340.0)"
     ],
     "rows": [
      [
       "Firmenkunde 601",
       "3.0",
       "329.8"
      ],
      [
       "Privatkunde 602 (erste Bestellung)",
       "5.0",
       "323.0"
      ],
      [
       "Privatkunde 603",
       "0.0",
       "340.0"
      ]
     ]
    }
   ],
   "solution": [
    {
     "t": "p",
     "x": "329.8 · 323.0 · 340.0"
    }
   ],
   "tips": [
    "Bestimmen Sie erst den Rabatt der Kundenart, dann den Preis: Listenpreis · (100 − Rabatt) / 100.",
    "Rabatte: Firmenkunde 3, Privatkunde mit erster Bestellung 5, sonst 0. Beispiel: 340 · 97 / 100 = 329,8.",
    "Firmenkunde: 3.0 und 329.8. Privatkunde 603: 0.0 und 340.0. Rechnen Sie den Privatkunden 602 selbst: 340 · 95 / 100."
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
    "f": "Identifizieren Sie die drei Fehler."
   },
   "items": [
    {
     "id": "a",
     "type": "bugs",
     "lines": [
      "public abstract class Kunde",
      "{",
      "    public abstract double berechneRabattProzent() { return 0; }",
      "}",
      "public class Firmenkunde extends Kunde",
      "{",
      "    @Override",
      "    public int berechneRabattProzent() { return 3; }",
      "}",
      "Kunde k = new Kunde(600, \"Kiosk\", \"Köln\");"
     ],
     "errors": {
      "3": "abstrakte Methode hat keinen Rumpf: …();",
      "8": "Rückgabetyp muss gleich sein: double",
      "10": "von einer abstrakten Klasse gibt es keine Objekte"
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
      "Zeile 3: `public abstract double berechneRabattProzent();`",
      "Zeile 8: `public double …`",
      "Zeile 10: `new Firmenkunde(…)` oder `new Privatkunde(…)`"
     ]
    }
   ],
   "tips": [
    "Prüfen Sie die abstrakte Methode, den Kopf der überschreibenden Methode und die letzte Zeile.",
    "Abstrakte Methoden haben keinen Rumpf. Überschreiben heißt: genau gleicher Kopf. Von abstrakten Klassen gibt es keine Objekte.",
    "Zeile 3: Die abstrakte Methode endet mit `;` statt mit einem Rumpf. Zeile 10: `new Kunde(…)` geht nicht. Vergleichen Sie für den dritten Fehler den Rückgabetyp in Zeile 3 und Zeile 8."
   ]
  },
  {
   "id": "A6",
   "nr": "6",
   "tier": "standard",
   "title": "Die gemischte Kundenliste",
   "min": 10,
   "afb": "II",
   "vh": [
    3
   ],
   "pc": true,
   "produkt": true,
   "x": {
    "e": "Schreiben Sie KundenTest mit einer ArrayList<Kunde>. Zeigen Sie für jeden Kunden den Preis der Schulung (680 Euro).",
    "s": "Schreiben Sie `KundenTest` mit einer `ArrayList<Kunde>`, die Firmen- und Privatkunden enthält. Geben Sie für jeden Kunden die Daten und den Preis der Schulung Kassensystem (680 €) aus.",
    "f": "Verarbeiten Sie eine heterogene Kundenliste polymorph."
   },
   "items": [
    {
     "id": "c",
     "type": "code",
     "q": "Ihre Klasse KundenTest:",
     "starter": "",
     "checks": [
      {
       "re": "ArrayList\\s*<\\s*Kunde\\s*>",
       "ok": "Liste vom Typ Kunde",
       "bad": "ArrayList<Kunde> kunden",
       "tip": {
        "e": "Die Liste fehlt oder hat den falschen Typ. Sie muss Kunden aufnehmen. Dann passen Firmen- und Privatkunden hinein.",
        "s": "Die Liste fehlt oder hat den falschen Typ. Sie muss Kunden aufnehmen, damit Firmen- und Privatkunden hineinpassen."
       }
      },
      {
       "re": "for\\s*\\(\\s*Kunde\\s+\\w+\\s*:",
       "ok": "for-each über Kunde",
       "bad": "for (Kunde k : kunden)",
       "tip": {
        "e": "Die for-each-Schleife über alle Kunden fehlt. Der Typ in der Schleife ist Kunde.",
        "s": "Die for-each-Schleife über alle Kunden fehlt. Die Schleifenvariable hat den Typ der Oberklasse."
       }
      },
      {
       "re": "berechnePreis\\s*\\(\\s*680",
       "ok": "Preis für 680",
       "bad": "k.berechnePreis(680.0)",
       "tip": {
        "e": "Der Preis der Schulung wird noch nicht berechnet. Fragen Sie jeden Kunden nach seinem Preis für 680 Euro.",
        "s": "Der Preis der Schulung wird noch nicht berechnet. Fragen Sie jeden Kunden nach seinem Preis für 680 Euro."
       }
      }
     ],
     "out": "601 Café Morgenrot, Bonn\n   USt-IdNr.: DE123456789\n   Schulung Kassensystem: 659.6 Euro\n602 Lena Hoffmann, Köln\n   Schulung Kassensystem: 646.0 Euro\n603 Tim Weber, Bonn\n   Schulung Kassensystem: 680.0 Euro"
    }
   ],
   "solution": [
    {
     "t": "code",
     "code": "import java.util.ArrayList;\n\npublic class KundenTest\n{\n    public static void main(String[] args)\n    {\n        ArrayList<Kunde> kunden = new ArrayList<Kunde>();\n        kunden.add(new Firmenkunde(601, \"Café Morgenrot\", \"Bonn\", \"DE123456789\"));\n        kunden.add(new Privatkunde(602, \"Lena Hoffmann\", \"Köln\", true));\n        kunden.add(new Privatkunde(603, \"Tim Weber\", \"Bonn\", false));\n        for (Kunde k : kunden)\n        {\n            k.anzeigen();\n            System.out.println(\"   Schulung Kassensystem: \" + k.berechnePreis(680.0) + \" Euro\");\n        }\n    }\n}",
     "title": "KundenTest.java"
    }
   ],
   "tips": [
    "Eine Liste vom Typ Kunde nimmt Firmen- und Privatkunden auf. Eine for-each-Schleife fragt jeden Kunden nach Daten und Preis.",
    [
     {
      "t": "p",
      "x": "Das Gerüst:"
     },
     {
      "t": "code",
      "code": "ArrayList<___> kunden = new ArrayList<___>();\nkunden.add(new Firmenkunde(601, \"Café Morgenrot\", \"Bonn\", \"DE123456789\"));\nkunden.add(___);\nkunden.add(___);\nfor (___ k : kunden)\n{\n    k.anzeigen();\n    System.out.println(\"   Schulung Kassensystem: \" + ___ + \" Euro\");\n}"
     }
    ],
    [
     {
      "t": "p",
      "x": "Fast fertig. Es fehlt nur der Preis in der Schleife:"
     },
     {
      "t": "code",
      "code": "ArrayList<Kunde> kunden = new ArrayList<Kunde>();\nkunden.add(new Firmenkunde(601, \"Café Morgenrot\", \"Bonn\", \"DE123456789\"));\nkunden.add(new Privatkunde(602, \"Lena Hoffmann\", \"Köln\", true));\nkunden.add(new Privatkunde(603, \"Tim Weber\", \"Bonn\", false));\nfor (Kunde k : kunden)\n{\n    k.anzeigen();\n    System.out.println(\"   Schulung Kassensystem: \" + ___ + \" Euro\");\n}"
     }
    ]
   ]
  },
  {
   "id": "A7",
   "nr": "7",
   "tier": "experte",
   "title": "Warum abstrakt?",
   "min": 6,
   "afb": "III",
   "vh": [
    5
   ],
   "x": {
    "e": "Was wäre, wenn Kunde nicht abstrakt wäre?",
    "s": "Beurteilen Sie: Was wäre anders, wenn Kunde nicht abstrakt wäre und berechneRabattProzent() 0 zurückgäbe?",
    "f": "Bewerten Sie den Einsatz der abstrakten Methode."
   },
   "items": [
    {
     "id": "a",
     "type": "open",
     "lbl": null,
     "q": "Ihre Beurteilung:"
    }
   ],
   "solution": [
    {
     "t": "p",
     "x": "Dann könnte man „allgemeine“ Kunden ohne Kundenart anlegen, und eine neue Unterklasse, die das Überschreiben vergisst, bekäme stillschweigend 0 % Rabatt. Die abstrakte Methode zwingt jede Unterklasse, eine Regel festzulegen."
    }
   ],
   "tips": [
    "Stellen Sie sich vor, Kunde ist nicht abstrakt und gibt 0 zurück. Was könnte man dann erzeugen? Und was passiert bei einer neuen Kundenart?",
    "Zwei Gedanken: Man könnte Objekte von Kunde erzeugen – ohne Kundenart. Und eine neue Unterklasse könnte das Überschreiben vergessen.",
    "Erstens wären „allgemeine“ Kunden ohne Kundenart möglich. Zweitens bekäme eine Unterklasse ohne eigene Methode stillschweigend 0 % Rabatt. Beurteilen Sie jetzt: Was leistet abstract dagegen?"
   ]
  },
  {
   "id": "A8",
   "nr": "8",
   "tier": "experte",
   "title": "Schulkunden mit eigenem Rabatt",
   "min": 8,
   "afb": "III",
   "vh": [
    3
   ],
   "pc": true,
   "x": {
    "e": "Schulen bekommen 10 %. Schreiben Sie die Klasse Schulkunde. Fügen Sie eine Schule in die Liste ein.",
    "s": "Schulen bekommen 10 % Bildungsrabatt. Schreiben Sie die Unterklasse `Schulkunde` mit überschriebener Methode und nehmen Sie eine Schule in die Kundenliste auf.",
    "f": "Erweitern Sie die Hierarchie um Schulkunde (10 %) – ohne andere Klassen zu ändern."
   },
   "items": [
    {
     "id": "a",
     "type": "open",
     "lbl": null,
     "q": "Ihr Code und Ihre Beobachtung (welche Klassen mussten Sie ändern?):"
    }
   ],
   "solution": [
    {
     "t": "code",
     "code": "public class Schulkunde extends Kunde\n{\n    public Schulkunde(int kundennr, String name, String ort)\n    {\n        super(kundennr, name, ort);\n    }\n\n    @Override\n    public double berechneRabattProzent()\n    {\n        return 10;\n    }\n}"
    },
    {
     "t": "p",
     "x": "Kunde und KundenTest-Schleife bleiben unverändert – die Schleife kann die neue Kundenart sofort verarbeiten (680 € → 612.0 €)."
    }
   ],
   "tips": [
    "Sie brauchen eine neue Unterklasse und eine Zeile im Test. Kunde und die Schleife bleiben gleich.",
    [
     {
      "t": "p",
      "x": "Das Gerüst:"
     },
     {
      "t": "code",
      "code": "public class Schulkunde extends Kunde\n{\n    public Schulkunde(int kundennr, String name, String ort)\n    {\n        ___\n    }\n\n    @Override\n    public double berechneRabattProzent()\n    {\n        ___\n    }\n}\n\n// im Test:\nkunden.add(new Schulkunde(___));"
     }
    ],
    [
     {
      "t": "p",
      "x": "Fast fertig. Es fehlt nur die Rabattregel. Notieren Sie danach, welche Klassen Sie ändern mussten."
     },
     {
      "t": "code",
      "code": "public class Schulkunde extends Kunde\n{\n    public Schulkunde(int kundennr, String name, String ort)\n    {\n        super(kundennr, name, ort);\n    }\n\n    @Override\n    public double berechneRabattProzent()\n    {\n        ___\n    }\n}\n\n// im Test:\nkunden.add(new Schulkunde(604, \"Gesamtschule Rheinblick\", \"Köln\"));"
     }
    ]
   ]
  }
 ],
 "quiz": [
  {
   "type": "mc",
   "q": "Was bedeutet Überschreiben?",
   "opts": [
    "Eine Unterklasse schreibt eine geerbte Methode mit gleichem Kopf neu.",
    "Eine Methode wird gelöscht.",
    "Ein Attribut wird geändert.",
    "Eine Klasse wird umbenannt."
   ],
   "a": [
    0
   ],
   "expl": "Gleicher Kopf, eigener Rumpf."
  },
  {
   "type": "mc",
   "q": "Was gilt für eine abstrakte Klasse?",
   "opts": [
    "Man kann keine Objekte von ihr erzeugen.",
    "Sie hat keine Attribute.",
    "Sie hat keine Methoden.",
    "Sie kann nicht vererbt werden."
   ],
   "a": [
    0
   ],
   "expl": "Nicht instanziierbar."
  },
  {
   "type": "mc",
   "q": "`k.berechnePreis(680.0)` liefert für Firmenkunden 659.6 und für Privatkunden 646.0. Wie heißt das?",
   "opts": [
    "Polymorphie",
    "Kapselung",
    "Assoziation",
    "Überladen"
   ],
   "a": [
    0
   ],
   "expl": "Das Objekt entscheidet."
  },
  {
   "type": "mc",
   "q": "Wie ruft man in anzeigen() die Version der Oberklasse auf?",
   "opts": [
    "super.anzeigen();",
    "this.anzeigen();",
    "Kunde.anzeigen();",
    "anzeigen(super);"
   ],
   "a": [
    0
   ],
   "expl": "super."
  }
 ],
 "reflexion": {
  "q": "Was müssen Sie ändern, wenn wheresoft eine neue Kundenart bekommt?",
  "a": "Nur eine neue Unterklasse mit eigener Rabattregel schreiben. Die Oberklasse und die Liste funktionieren unverändert weiter."
 },
 "eigen": true,
 "bild": {
  "id": "IMG-12.1-E18-01",
  "alt": "Zwei unterschiedliche Rechenmaschinen (eine mit Firmengebäude-, eine mit Wohnhaus-Symbol) haben denselben großen Knopf, zeigen aber unterschiedlich große Prozent-Geschenke.",
  "prompt": "Flache Vektor-Illustration im freundlichen Lehrbuchstil, Pastellfarben (Gelb #FFF1A8, Hellblau #CFE3FF, Mintgrün #D3F2D9, Rosa #FFD6E2) mit Akzenten in Dunkelblau #2B3A8F, klare dunkle Konturen, leicht verspielt, heller Hintergrund (#FBFAF6). Ort: das helle Büro der wheresoft GmbH, eines kleinen Softwarehauses. Personen jugendlich bis jung erwachsen, divers, freundlich. Motiv: Zwei unterschiedliche Rechenmaschinen (eine mit Firmengebäude-, eine mit Wohnhaus-Symbol) haben denselben großen Knopf, zeigen aber unterschiedlich große Prozent-Geschenke. Über ihnen schwebt eine nur gestrichelt gezeichnete, durchsichtige Vorlage-Maschine (abstrakte Klasse). Kein Text, keine Buchstaben, keine Ziffern, keine Logos im Bild.",
  "format": "16:9, mindestens 1600 × 900 Pixel"
 }
};
