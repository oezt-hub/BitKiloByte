/* 12.1-E02 (erzeugt mit tools/make_r1.js) */
window.CONTENT = window.CONTENT || {};
window.CONTENT["12.1-E02"] = {
 "situation": "Herr Brandt schickt eine Notiz.",
 "ziel": {
  "e": "Am Ende der Stunde können Sie für jede Angabe der Rechnung den passenden Datentyp wählen und die Attribute anlegen.",
  "s": "Am Ende der Stunde können Sie die vier Attribute der Klasse Rechnung mit dem passenden Datentyp deklarieren, im Klassendiagramm ergänzen und ihre Startwerte in der Objektansicht prüfen.",
  "f": "Am Ende der Stunde können Sie Attribute mit Sichtbarkeit, Datentyp und Bezeichner deklarieren, im Klassendiagramm notieren und ihre Standardwerte erläutern."
 },
 "ichkann": [
  "Ich kann für eine Angabe den passenden [[Datentyp]] wählen: int, double, String oder boolean.",
  "Ich kann ein [[Attribut]] mit private, Datentyp und Namen deklarieren und im Klassendiagramm notieren.",
  "Ich kann nach dem Ausführen die Attributwerte eines Objekts in der Objektansicht ablesen."
 ],
 "begriffe": [
  "Datentyp",
  "Attribut",
  "Klasse",
  "Objekt"
 ],
 "einstieg": [
  {
   "id": "a",
   "type": "field",
   "lbl": "a",
   "q": "Wie heißen die drei Teile eines UML-Klassendiagramms?",
   "kw": [
    [
     "name"
    ],
    [
     "attribut"
    ],
    [
     "methode"
    ]
   ],
   "ph": "Klassenname, …"
  },
  {
   "id": "b",
   "type": "mc",
   "lbl": "b",
   "q": "Was bedeutet das Minuszeichen vor einem Attribut?",
   "opts": [
    "privat: nur die Klasse selbst darf es direkt lesen und ändern",
    "das Attribut ist negativ",
    "das Attribut ist gelöscht"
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
    "a) Klassenname, Attribute, Methoden.",
    "b) privat (private)."
   ]
  }
 ],
 "info": [
  {
   "title": "Die vier wichtigsten Datentypen",
   "blocks": [
    {
     "t": "table",
     "head": [
      "**Datentyp**",
      "**speichert**",
      "**Beispiel aus der Rechnung**"
     ],
     "rows": [
      [
       "`int`",
       "ganze Zahlen",
       "nummer: `1001`"
      ],
      [
       "`double`",
       "Kommazahlen (im Code mit Punkt)",
       "netto: `238.5`"
      ],
      [
       "`String`",
       "Text (in Anführungszeichen)",
       "kunde: `\"Bäckerei Schmitz\"`"
      ],
      [
       "`boolean`",
       "wahr oder falsch",
       "bezahlt: `false`"
      ]
     ]
    },
    {
     "t": "box",
     "kind": "merke",
     "x": {
      "e": "Mit `int` und `double` kann Java **rechnen**, mit `String` nicht. Kommazahlen schreibt man im Code mit **Punkt**: `238.5`. `String` beginnt mit großem S.",
      "s": "Mit `int` und `double` kann Java **rechnen**, mit `String` nicht. Kommazahlen schreibt man im Code mit **Punkt**: `238.5`. `String` beginnt mit großem S.",
      "f": "`int`, `double` und `boolean` sind **primitive Datentypen**; mit `int` und `double` sind Rechenoperationen möglich. Gleitkommaliterale stehen mit Dezimalpunkt (`238.5`)."
     }
    },
    {
     "t": "box",
     "kind": "profi",
     "x": {
      "e": "`String` ist selbst eine Klasse. Darum schreibt man es groß.",
      "s": "`String` ist kein einfacher Datentyp, sondern selbst eine **Klasse** – deshalb das große S. Ein Text ist also ein Objekt.",
      "f": "`String` ist ein **Referenzdatentyp** (eine Klasse der Java-Bibliothek). Eine String-Variable verweist auf ein Objekt; ohne Objekt hat sie den Wert `null`."
     },
     "title": "Warum String groß?"
    }
   ]
  },
  {
   "title": "Ein Attribut deklarieren",
   "blocks": [
    {
     "t": "code",
     "code": "public class Rechnung\n{\n    private int nummer;\n    private String kunde;\n    private double netto;\n    private boolean bezahlt;\n}",
     "title": "Rechnung.java"
    },
    {
     "t": "ul",
     "items": [
      {
       "e": "`private`: Nur die Klasse selbst darf den Wert direkt lesen und ändern. Im Diagramm steht dafür „-“.",
       "s": "`private`: Nur die Klasse selbst darf das Attribut direkt lesen und ändern (im Diagramm „-“).",
       "f": "`private` beschränkt den Zugriff auf die eigene Klasse (UML: „-“)."
      },
      {
       "e": "Dann kommt der **Datentyp**, dann der **Name**.",
       "s": "Danach folgt der **Datentyp**, dann der **Name**.",
       "f": "Es folgen **Datentyp** und **Bezeichner**."
      },
      {
       "e": "Am Ende jeder Zeile steht ein **Semikolon** `;`.",
       "s": "Jede Zeile endet mit einem **Semikolon** `;`.",
       "f": "Jede Deklaration endet mit `;`."
      }
     ]
    },
    {
     "t": "p",
     "x": {
      "e": "Im Klassendiagramm schreibt man den Datentyp hinter den Namen, mit Doppelpunkt:",
      "s": "Im Klassendiagramm steht der Datentyp hinter dem Namen, getrennt durch einen Doppelpunkt:",
      "f": "In der UML wird der Datentyp nach dem Bezeichner notiert (`name : Typ`):"
     }
    },
    {
     "t": "uml",
     "name": "Rechnung",
     "attrs": [
      "- nummer : int",
      "- kunde : String",
      "- netto : double",
      "- bezahlt : boolean"
     ],
     "meths": [],
     "cap": "Klassendiagramm mit Datentypen"
    }
   ]
  },
  {
   "title": "Gute Namen für Attribute",
   "blocks": [
    {
     "t": "ul",
     "items": [
      "klein beginnen: `netto`, nicht `Netto`",
      "zusammengesetzte Namen mit großem Buchstaben in der Mitte: `rabattProzent`",
      "keine Leerzeichen, Umlaute oder Sonderzeichen",
      "sprechend: `netto` statt `x`"
     ]
    }
   ]
  },
  {
   "title": "Startwerte",
   "blocks": [
    {
     "t": "p",
     "x": {
      "e": "Bekommt ein Attribut keinen Wert, hat es einen **Standardwert**: `int` 0, `double` 0.0, `boolean` false, `String` null. `null` heißt: noch kein Text.",
      "s": "Ein Attribut ohne Zuweisung hat einen **Standardwert**: `int` 0, `double` 0.0, `boolean` false, `String` null (noch kein Text).",
      "f": "Attribute ohne explizite Initialisierung erhalten **Standardwerte**: `0`, `0.0`, `false` bzw. `null` bei Referenztypen."
     }
    },
    {
     "t": "box",
     "kind": "tipp",
     "x": "In ByteBach: Nach **▶ Ausführen** erscheint unter dem Code jedes Objekt als Karte, die **Objektansicht**. Dort sehen Sie jedes Attribut mit seinem Wert, auch die Startwerte."
    },
    {
     "t": "anim",
     "kind": "java",
     "auto": true,
     "title": "Was steht in einem neuen Objekt?",
     "files": [
      {
       "name": "RechnungTest.java",
       "code": "public class RechnungTest\n{\n    public static void main(String[] args)\n    {\n        Rechnung r = new Rechnung();\n        System.out.println(\"Objekt erzeugt\");\n    }\n}"
      },
      {
       "name": "Rechnung.java",
       "code": "public class Rechnung\n{\n    private int nummer;\n    private String kunde;\n    private double netto;\n    private boolean bezahlt;\n}"
      }
     ],
     "main": "RechnungTest",
     "intro": "Die Klasse hat noch keinen Konstruktor. Trotzdem lässt sich ein Objekt erzeugen. Achten Sie auf die **Startwerte** der Attribute."
    }
   ]
  }
 ],
 "aufgaben": [
  {
   "id": "A1",
   "nr": "1",
   "tier": "basis",
   "title": "Den passenden Datentyp wählen",
   "min": 5,
   "afb": "I",
   "vh": [
    2
   ],
   "x": {
    "e": "Welcher Datentyp passt zu den Angaben aus der Notiz von Herrn Brandt?",
    "s": "Welcher Datentyp passt zu den Angaben aus Herrn Brandts Notiz?",
    "f": "Ordnen Sie jeder Angabe aus Herrn Brandts Notiz den geeigneten Datentyp zu."
   },
   "items": [
    {
     "id": "a",
     "type": "mc",
     "lbl": "a",
     "q": "Rechnungsnummer 1001",
     "opts": [
      "int",
      "double",
      "String",
      "boolean"
     ],
     "a": [
      0
     ]
    },
    {
     "id": "b",
     "type": "mc",
     "lbl": "b",
     "q": "Kunde „Bäckerei Schmitz“",
     "opts": [
      "int",
      "double",
      "String",
      "boolean"
     ],
     "a": [
      2
     ]
    },
    {
     "id": "c",
     "type": "mc",
     "lbl": "c",
     "q": "Nettobetrag 238,50 €",
     "opts": [
      "int",
      "double",
      "String",
      "boolean"
     ],
     "a": [
      1
     ]
    },
    {
     "id": "d",
     "type": "mc",
     "lbl": "d",
     "q": "bezahlt: nein",
     "opts": [
      "int",
      "double",
      "String",
      "boolean"
     ],
     "a": [
      3
     ]
    }
   ],
   "hints": [
    "Fragen Sie: ganze Zahl? Kommazahl? Text? Nur ja oder nein?"
   ],
   "solution": [
    {
     "t": "p",
     "x": "a) int b) String c) double d) boolean"
    }
   ]
  },
  {
   "id": "A2",
   "nr": "2",
   "tier": "basis",
   "title": "Lückencode: die Attribute der Rechnung",
   "min": 5,
   "afb": "I",
   "vh": [
    3
   ],
   "produkt": true,
   "x": {
    "e": "Füllen Sie die Lücken.",
    "s": "Ergänzen Sie die Lücken.",
    "f": "Vervollständigen Sie die Deklarationen."
   },
   "items": [
    {
     "id": "a",
     "type": "gaps",
     "code": "public class Rechnung\n{\n    private ⟦⟧ nummer;\n    private ⟦⟧ kunde;\n    private double ⟦⟧;\n    ⟦⟧ boolean bezahlt;\n}",
     "gaps": [
      [
       "int"
      ],
      [
       "String"
      ],
      [
       "netto"
      ],
      [
       "private"
      ]
     ]
    }
   ],
   "hints": [
    "Nehmen Sie die Datentypen aus Aufgabe 1.",
    "Jede Zeile beginnt mit private."
   ],
   "solution": [
    {
     "t": "code",
     "code": "public class Rechnung\n{\n    private int nummer;\n    private String kunde;\n    private double netto;\n    private boolean bezahlt;\n}"
    }
   ]
  },
  {
   "id": "A3",
   "nr": "3",
   "tier": "basis",
   "title": "Die Attribute programmieren",
   "min": 8,
   "afb": "I",
   "vh": [
    3,
    4
   ],
   "pc": true,
   "produkt": true,
   "x": {
    "e": "Schreiben Sie im Code-Fenster die vier Attribute in die Klasse `Rechnung`. Klicken Sie dann auf **▶ Ausführen**. Das vorgegebene Programm `Probelauf` erzeugt ein Objekt. Unter dem Code sehen Sie seine Werte.",
    "s": "Ergänzen Sie im Code-Fenster die vier Attribute der Klasse `Rechnung`. Klicken Sie dann auf **▶ Ausführen**: Das vorgegebene Programm `Probelauf` erzeugt ein Objekt, und unter dem Code sehen Sie seine Attributwerte.",
    "f": "Deklarieren Sie die vier Attribute in der Klasse `Rechnung` und prüfen Sie mit **▶ Ausführen** die Standardwerte eines Objekts in der Objektansicht."
   },
   "items": [
    {
     "id": "c",
     "type": "code",
     "q": "Ihre Klasse:",
     "starter": "public class Rechnung\n{\n\n}",
     "checks": [
      {
       "re": "private\\s+int\\s+nummer\\s*;",
       "ok": "nummer: int",
       "bad": "Es fehlt: private int nummer;",
       "tip": {
        "e": "Es fehlt das Attribut nummer. Es ist privat. Es speichert eine ganze Zahl.",
        "s": "Das Attribut nummer fehlt oder stimmt nicht. Es ist privat und speichert eine ganze Zahl."
       }
      },
      {
       "re": "private\\s+String\\s+kunde\\s*;",
       "ok": "kunde: String",
       "bad": "Es fehlt: private String kunde;",
       "tip": {
        "e": "Es fehlt das Attribut kunde. Es ist privat. Es speichert einen Text.",
        "s": "Das Attribut kunde fehlt oder stimmt nicht. Es ist privat und speichert einen Text."
       }
      },
      {
       "re": "private\\s+double\\s+netto\\s*;",
       "ok": "netto: double",
       "bad": "Es fehlt: private double netto;",
       "tip": {
        "e": "Es fehlt das Attribut netto. Es ist privat. Es speichert eine Kommazahl.",
        "s": "Das Attribut netto fehlt oder stimmt nicht. Es ist privat und speichert eine Kommazahl."
       }
      },
      {
       "re": "private\\s+boolean\\s+bezahlt\\s*;",
       "ok": "bezahlt: boolean",
       "bad": "Es fehlt: private boolean bezahlt;",
       "tip": {
        "e": "Es fehlt das Attribut bezahlt. Es ist privat. Es speichert nur ja oder nein.",
        "s": "Das Attribut bezahlt fehlt oder stimmt nicht. Es ist privat und speichert nur ja oder nein."
       }
      }
     ],
     "run": {
      "test": "public class Probelauf\n{\n    public static void main(String[] args)\n    {\n        Rechnung r1 = new Rechnung();\n    }\n}"
     }
    },
    {
     "id": "b",
     "type": "field",
     "lbl": "b",
     "q": "Welchen Wert zeigt die Objektansicht bei bezahlt, ohne dass Sie etwas eingetragen haben?",
     "accept": [
      "false"
     ]
    }
   ],
   "hints": [
    "Die vier Zeilen stehen zwischen { und }.",
    "Ein boolean ohne Zuweisung ist false."
   ],
   "solution": [
    {
     "t": "code",
     "code": "public class Rechnung\n{\n    private int nummer;\n    private String kunde;\n    private double netto;\n    private boolean bezahlt;\n}"
    },
    {
     "t": "p",
     "x": "b) false"
    }
   ]
  },
  {
   "id": "A4",
   "nr": "4",
   "tier": "standard",
   "title": "Das Klassendiagramm ergänzen",
   "min": 5,
   "afb": "II",
   "vh": [
    3
   ],
   "produkt": true,
   "x": {
    "e": "Schreiben Sie in Ihr Klassendiagramm aus Lerneinheit E01 die Datentypen dazu.",
    "s": "Ergänzen Sie Ihr Klassendiagramm aus Lerneinheit E01 um die Datentypen.",
    "f": "Vervollständigen Sie Ihr Klassendiagramm um die Datentypen in UML-Notation."
   },
   "items": [
    {
     "id": "a",
     "type": "field",
     "lbl": "a",
     "q": "Wie lautet die Zeile für den Nettobetrag im Klassendiagramm?",
     "accept": [
      "- netto : double",
      "-netto:double",
      "- netto: double",
      "-netto : double"
     ],
     "ph": "- …"
    },
    {
     "id": "b",
     "type": "check",
     "q": "Mein Diagramm hat …",
     "list": [
      "vor jedem Attribut ein Minus",
      "hinter jedem Namen einen Doppelpunkt und den Datentyp"
     ]
    }
   ],
   "hints": [
    "Form: Minus, Name, Doppelpunkt, Datentyp."
   ],
   "solution": [
    {
     "t": "uml",
     "name": "Rechnung",
     "attrs": [
      "- nummer : int",
      "- kunde : String",
      "- netto : double",
      "- bezahlt : boolean"
     ],
     "meths": [],
     "cap": "Klassendiagramm mit Datentypen"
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
    "e": "Ein Praktikant hat die Klasse Rechnung geschrieben. Java meldet Fehler. Klicken Sie die falschen Zeilen an.",
    "s": "Ein Praktikant hat die Klasse Rechnung geschrieben. Java meldet Fehler. Klicken Sie die Zeilen mit Fehlern an.",
    "f": "Identifizieren und korrigieren Sie die Fehler in der Klasse des Praktikanten."
   },
   "items": [
    {
     "id": "a",
     "type": "bugs",
     "lines": [
      "public class Rechnung",
      "{",
      "    private int nummer",
      "    private string kunde;",
      "    private double netto = 238,50;",
      "    private boolean bezahlt = \"nein\";",
      "}"
     ],
     "errors": {
      "3": "Semikolon fehlt",
      "4": "String großschreiben",
      "5": "Punkt statt Komma: 238.50",
      "6": "boolean ist true oder false, kein Text"
     }
    },
    {
     "id": "b",
     "type": "open",
     "lbl": null,
     "q": "Notieren Sie für jeden Fehler die Korrektur.",
     "core": false
    }
   ],
   "hints": [
    "Prüfen Sie jede Zeile: Semikolon? Großschreibung? Punkt oder Komma?",
    "Ein boolean kennt nur true und false."
   ],
   "solution": [
    {
     "t": "ul",
     "items": [
      "Zeile 3: `private int nummer;`",
      "Zeile 4: `String`",
      "Zeile 5: `238.50`",
      "Zeile 6: `false`"
     ]
    }
   ]
  },
  {
   "id": "A6",
   "nr": "6",
   "tier": "standard",
   "title": "Eine neue Rechnung ist nicht bezahlt",
   "min": 5,
   "afb": "II",
   "vh": [
    2
   ],
   "produkt": true,
   "x": {
    "e": "Herr Brandt sagt: „Eine neue Rechnung ist erst einmal nicht bezahlt.“",
    "s": "Herr Brandt verlangt: „Eine neue Rechnung ist zunächst noch nicht bezahlt.“",
    "f": "Anforderung 2: Eine neu angelegte Rechnung gilt als nicht bezahlt."
   },
   "items": [
    {
     "id": "a",
     "type": "mc",
     "lbl": "a",
     "q": "Welche Zeile erfüllt diese Anforderung?",
     "opts": [
      "`private boolean bezahlt = false;`",
      "`private boolean bezahlt = true;`",
      "`private String bezahlt = \"nein\";`"
     ],
     "a": [
      0
     ]
    },
    {
     "id": "b",
     "type": "field",
     "lbl": "b",
     "q": "Welchen Wert hätte bezahlt ganz ohne Zuweisung?",
     "accept": [
      "false"
     ]
    }
   ],
   "hints": [
    "false heißt „nicht bezahlt“."
   ],
   "solution": [
    {
     "t": "p",
     "x": "a) `private boolean bezahlt = false;` b) Auch false – trotzdem macht die Zuweisung die Absicht für alle sichtbar."
    }
   ]
  },
  {
   "id": "A7",
   "nr": "7",
   "tier": "experte",
   "title": "Java rechnet anders als gedacht",
   "min": 8,
   "afb": "III",
   "vh": [
    1
   ],
   "pc": true,
   "x": {
    "e": "Überlegen Sie erst, was herauskommt. Starten Sie dann das Programm unten mit **▶ Ausprobieren** und **▶ Ausführen**. Tragen Sie die Ergebnisse ein.",
    "s": "Überlegen Sie zuerst, was Java ausgibt. Starten Sie dann das Programm unten mit **▶ Ausprobieren** und **▶ Ausführen** und notieren Sie die Ergebnisse.",
    "f": "Sagen Sie die Ergebnisse vorher, prüfen Sie sie mit **▶ Ausprobieren** und erklären Sie sie."
   },
   "blocks": [
    {
     "t": "code",
     "code": "public class Rechentest\n{\n    public static void main(String[] args)\n    {\n        System.out.println(7 / 2);\n        System.out.println(7.0 / 2);\n        System.out.println(\"Netto: \" + 100 + 19);\n    }\n}",
     "title": "Rechentest.java"
    }
   ],
   "items": [
    {
     "id": "a",
     "type": "field",
     "lbl": "a",
     "q": "`7 / 2`",
     "accept": [
      "3"
     ]
    },
    {
     "id": "b",
     "type": "field",
     "lbl": "b",
     "q": "`7.0 / 2`",
     "accept": [
      "3.5"
     ]
    },
    {
     "id": "c",
     "type": "field",
     "lbl": "c",
     "q": "`\"Netto: \" + 100 + 19`",
     "accept": [
      "Netto: 10019",
      "\"Netto: 10019\""
     ]
    },
    {
     "id": "d",
     "type": "open",
     "lbl": "d",
     "q": "Erklären Sie die Ergebnisse a und c."
    }
   ],
   "hints": [
    "Teilt man zwei ganze Zahlen, bleibt eine ganze Zahl übrig.",
    "Steht links ein Text, hängt + die Zahlen als Text an."
   ],
   "solution": [
    {
     "t": "p",
     "x": "a) 3: int geteilt durch int ergibt int, der Rest fällt weg (Ganzzahldivision). b) 3.5 c) Netto: 10019 – nach dem Text werden 100 und 19 als Text angehängt."
    }
   ]
  },
  {
   "id": "A8",
   "nr": "8",
   "tier": "experte",
   "title": "Entscheiden und begründen",
   "min": 6,
   "afb": "III",
   "vh": [
    5
   ],
   "x": {
    "e": "Welcher Datentyp passt? Begründen Sie.",
    "s": "Welcher Datentyp passt? Begründen Sie.",
    "f": "Wählen Sie jeweils einen Datentyp und begründen Sie fachlich."
   },
   "items": [
    {
     "id": "a",
     "type": "open",
     "lbl": "a",
     "q": "Postleitzahl 04109"
    },
    {
     "id": "b",
     "type": "open",
     "lbl": "b",
     "q": "Telefonnummer 0221 123456"
    },
    {
     "id": "c",
     "type": "open",
     "lbl": "c",
     "q": "Menge Kaffee: 2,5 kg"
    }
   ],
   "hints": [
    "Rechnet man mit einer Postleitzahl? Was passiert mit der führenden Null bei int?"
   ],
   "solution": [
    {
     "t": "p",
     "x": "a) String: Mit Postleitzahlen rechnet man nicht, und die führende 0 ginge bei int verloren. b) String: Leerzeichen und führende 0. c) double: Kommazahl, mit der gerechnet wird."
    }
   ]
  }
 ],
 "quiz": [
  {
   "type": "mc",
   "q": "Welcher Datentyp passt zum Nettobetrag 238,50 €?",
   "opts": [
    "int",
    "double",
    "String",
    "boolean"
   ],
   "a": [
    1
   ],
   "expl": "Kommazahl: double."
  },
  {
   "type": "mc",
   "q": "Welche Zeile ist richtig?",
   "opts": [
    "`private double netto;`",
    "`private Double netto`",
    "`double private netto;`",
    "`private netto double;`"
   ],
   "a": [
    0
   ],
   "expl": "Sichtbarkeit, Datentyp, Name, Semikolon."
  },
  {
   "type": "mc",
   "q": "Wie steht der Nettobetrag im Klassendiagramm?",
   "opts": [
    "- netto : double",
    "double netto",
    "+ netto = 0.0",
    "netto (double)"
   ],
   "a": [
    0
   ],
   "expl": "UML: Sichtbarkeit, Name, Doppelpunkt, Datentyp."
  },
  {
   "type": "mc",
   "q": "Wie schreibt man 238,50 im Code?",
   "opts": [
    "238,50",
    "238.50",
    "\"238,50\"",
    "238_50"
   ],
   "a": [
    1
   ],
   "expl": "Im Code mit Punkt."
  }
 ],
 "reflexion": {
  "q": "Warum ist es wichtig, für den Nettobetrag double und nicht String zu wählen?",
  "a": "Mit double kann das Programm rechnen, zum Beispiel den Bruttobetrag. Mit Text ginge das nicht."
 },
 "eigen": true,
 "bild": {
  "id": "IMG-12.1-E02-01",
  "alt": "Ein Karteikasten mit vier unterschiedlich geformten Fächern (rund für ganze Zahlen, oval für Kommazahlen, lang für Texte, ein Kippschalter für ja/nein).",
  "prompt": "Flache Vektor-Illustration im freundlichen Lehrbuchstil, Pastellfarben (Gelb #FFF1A8, Hellblau #CFE3FF, Mintgrün #D3F2D9, Rosa #FFD6E2) mit Akzenten in Dunkelblau #2B3A8F, klare dunkle Konturen, leicht verspielt, heller Hintergrund (#FBFAF6). Ort: das helle Büro der wheresoft GmbH, eines kleinen Softwarehauses. Personen jugendlich bis jung erwachsen, divers, freundlich. Motiv: Ein Karteikasten mit vier unterschiedlich geformten Fächern (rund für ganze Zahlen, oval für Kommazahlen, lang für Texte, ein Kippschalter für ja/nein). Eine Buchhalterin legt passende Karten in die richtigen Fächer. Kein Text, keine Buchstaben, keine Ziffern, keine Logos im Bild.",
  "format": "16:9, mindestens 1600 × 900 Pixel"
 }
};
