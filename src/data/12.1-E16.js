/* 12.1-E16 (erzeugt mit tools/reihen/r4.js) */
window.CONTENT = window.CONTENT || {};
window.CONTENT["12.1-E16"] = {
 "situation": "Eine Zahlung geht ein – welche Rechnung war das?",
 "ziel": {
  "e": "Am Ende der Stunde findet Ihr Rechnungsbuch eine Rechnung über ihre Nummer und markiert sie als bezahlt.",
  "s": "Am Ende der Stunde können Sie in einer Liste nach einer Rechnung suchen, sie aktualisieren und mit null umgehen, wenn nichts gefunden wird.",
  "f": "Am Ende der Stunde können Sie lineare Suche implementieren, gefundene Objekte verändern, den Fall „nicht gefunden“ (null) behandeln und gefiltert ausgeben."
 },
 "ichkann": [
  "Ich kann eine Rechnung in einer Liste über ihre Nummer suchen.",
  "Ich kann mit `null` prüfen, ob etwas gefunden wurde.",
  "Ich kann alle offenen Rechnungen eines Kunden ausgeben."
 ],
 "begriffe": [
  "ArrayList",
  "for-each",
  "Assoziation"
 ],
 "einstieg": [
  {
   "id": "a",
   "type": "field",
   "lbl": "a",
   "q": "Wie viele offene Rechnungen hat Frau Krügers Liste (1033 und 1035 bezahlt)?",
   "num": 3
  },
  {
   "id": "b",
   "type": "open",
   "lbl": "b",
   "q": "Auf dem Kontoauszug steht „RE 1032 Zweirad Kettenblatt“. Wie gehen Sie in einer Papierliste vor, um die Rechnung zu finden?"
  }
 ],
 "einstiegLsg": [
  {
   "t": "ul",
   "items": [
    "a) 3",
    "b) Von oben nach unten jede Zeile ansehen, bis die Nummer passt – dann abhaken."
   ]
  }
 ],
 "info": [
  {
   "title": "Suchen: Schritt für Schritt durch die Liste",
   "blocks": [
    {
     "t": "code",
     "code": "\n    public Rechnung suche(int nummer)\n    {\n        for (Rechnung r : rechnungen)\n        {\n            if (r.getNummer() == nummer)\n            {\n                return r;\n            }\n        }\n        return null;\n    }\n",
     "title": "neue Methode in Rechnungsbuch"
    },
    {
     "t": "ul",
     "items": [
      {
       "e": "Die Schleife schaut jede Rechnung an. Passt die Nummer, gibt `return r;` sie sofort zurück.",
       "s": "Die Schleife prüft jede Rechnung. Passt die Nummer, gibt `return r;` die Rechnung sofort zurück – die Suche ist beendet.",
       "f": "Lineare Suche: sequenzieller Vergleich, vorzeitiger Abbruch mit return beim Treffer."
      },
      {
       "e": "Kommt keine passende Rechnung, gibt die Methode `null` zurück. `null` heißt: kein Objekt.",
       "s": "Wird keine passende Rechnung gefunden, liefert die Methode `null` – das bedeutet „kein Objekt“.",
       "f": "Bei erfolgloser Suche wird `null` zurückgegeben."
      }
     ]
    },
    {
     "t": "box",
     "kind": "merke",
     "x": {
      "e": "Erst prüfen, dann benutzen: `if (r != null)`.",
      "s": "Ein Ergebnis, das `null` sein kann, prüft man vor der Benutzung: `if (r != null)`. Sonst bricht das Programm mit einer **NullPointerException** ab.",
      "f": "Rückgabewerte, die null sein können, sind vor der Dereferenzierung zu prüfen (NullPointerException)."
     }
    }
   ]
  },
  {
   "title": "Aktualisieren: als bezahlt markieren",
   "blocks": [
    {
     "t": "code",
     "code": "    public void bezahlen(int nummer)\n    {\n        Rechnung r = suche(nummer);\n        if (r != null)\n        {\n            r.bezahlen();\n        }\n        else\n        {\n            System.out.println(\"Rechnung \" + nummer + \" nicht gefunden.\");\n        }\n    }\n",
     "title": "neue Methode in Rechnungsbuch"
    },
    {
     "t": "p",
     "x": {
      "e": "`bezahlen(nummer)` benutzt `suche`. Die gefundene Rechnung wird direkt geändert. Sie steht ja in der Liste.",
      "s": "`bezahlen(int nummer)` nutzt `suche`. Die gefundene Rechnung wird **direkt in der Liste** geändert, denn `r` verweist auf dasselbe Objekt.",
      "f": "Die gefundene Referenz zeigt auf das Listenobjekt; die Zustandsänderung wirkt unmittelbar."
     }
    },
    {
     "t": "seq",
     "objs": [
      "main",
      "rb : Rechnungsbuch",
      "r : Rechnung"
     ],
     "msgs": [
      {
       "a": 0,
       "b": 1,
       "m": "bezahlen(1032)"
      },
      {
       "a": 1,
       "b": 1,
       "m": "suche(1032)"
      },
      {
       "a": 1,
       "b": 2,
       "m": "getNummer()"
      },
      {
       "a": 2,
       "b": 1,
       "m": "1032",
       "ret": true
      },
      {
       "a": 1,
       "b": 2,
       "m": "bezahlen()"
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
     "cap": "Ablauf von rb.bezahlen(1032) als Sequenzdiagramm (vereinfacht)"
    }
   ]
  },
  {
   "title": "Filtern: offene Rechnungen eines Kunden",
   "blocks": [
    {
     "t": "code",
     "code": "    public void offeneFuerKunde(String firma)\n    {\n        for (Rechnung r : rechnungen)\n        {\n            if (!r.isBezahlt() && r.getKunde().getFirma().equals(firma))\n            {\n                r.anzeigen();\n            }\n        }\n    }",
     "title": "neue Methode in Rechnungsbuch"
    },
    {
     "t": "p",
     "x": {
      "e": "`&&` heißt: beides muss stimmen. Texte vergleicht man mit `equals`.",
      "s": "`&&` verbindet zwei Bedingungen: nicht bezahlt **und** passender Kunde. Den Namen vergleicht man mit `equals`.",
      "f": "Konjunktion zweier Bedingungen; inhaltlicher String-Vergleich mit equals."
     }
    },
    {
     "t": "uml",
     "classes": [
      {
       "name": "Rechnungsbuch",
       "attrs": [
        "- rechnungen : ArrayList<Rechnung>"
       ],
       "meths": [
        "+ hinzufuegen(r : Rechnung) : void",
        "+ getAnzahl() : int",
        "+ alleAnzeigen() : void",
        "+ summeOffen() : double",
        "+ suche(nummer : int) : Rechnung",
        "+ bezahlen(nummer : int) : void",
        "+ offeneFuerKunde(firma : String) : void"
       ]
      },
      {
       "name": "Rechnung",
       "attrs": [
        "- nummer : int",
        "- betrag : double",
        "- bezahlt : boolean",
        "- kunde : Kunde"
       ],
       "meths": [
        "+ Rechnung(nummer : int, betrag : double, kunde : Kunde)",
        "+ getBetrag() : double",
        "+ isBezahlt() : boolean",
        "+ getKunde() : Kunde",
        "+ bezahlen() : void",
        "+ anzeigen() : void"
       ]
      },
      {
       "name": "Kunde",
       "attrs": [
        "- kundennr : int",
        "- firma : String",
        "- ort : String"
       ],
       "meths": [
        "+ Kunde(kundennr : int, firma : String, ort : String)",
        "+ getFirma() : String"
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
       "label": "gehört zu"
      }
     ],
     "cap": "Das fertige Rechnungsbuch"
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
    "e": "In der Liste stehen 1031, 1032, 1034. Gesucht wird 1034.",
    "s": "Das Rechnungsbuch enthält 1031, 1032 und 1034. Gesucht wird `suche(1034)`.",
    "f": "Analysieren Sie `suche(1034)` bei den Einträgen 1031, 1032, 1034."
   },
   "items": [
    {
     "id": "a",
     "type": "field",
     "lbl": "a",
     "q": "Wie viele Rechnungen werden angeschaut?",
     "num": 3
    },
    {
     "id": "b",
     "type": "mc",
     "lbl": "b",
     "q": "Was liefert `suche(1099)`?",
     "opts": [
      "null",
      "die letzte Rechnung",
      "0"
     ],
     "a": [
      0
     ]
    }
   ],
   "hints": [
    "Die Suche hört beim Treffer auf."
   ],
   "solution": [
    {
     "t": "p",
     "x": "a) drei – der Treffer ist die letzte. b) null"
    }
   ]
  },
  {
   "id": "A2",
   "nr": "2",
   "tier": "basis",
   "title": "Lückencode: suche",
   "min": 5,
   "afb": "I",
   "vh": [
    3
   ],
   "produkt": true,
   "x": {
    "e": "Füllen Sie die Lücken.",
    "s": "Ergänzen Sie die Lücken.",
    "f": "Vervollständigen Sie die Suche."
   },
   "items": [
    {
     "id": "a",
     "type": "gaps",
     "code": "public Rechnung suche(int nummer)\n{\n    for (Rechnung r ⟦⟧ rechnungen)\n    {\n        if (r.getNummer() ⟦⟧ nummer)\n        {\n            return ⟦⟧;\n        }\n    }\n    return ⟦⟧;\n}",
     "gaps": [
      [
       ":"
      ],
      [
       "=="
      ],
      [
       "r"
      ],
      [
       "null"
      ]
     ]
    }
   ],
   "hints": [
    "Zahlen vergleicht man mit ==."
   ],
   "solution": [
    {
     "t": "code",
     "code": "public Rechnung suche(int nummer)\n    {\n        for (Rechnung r : rechnungen)\n        {\n            if (r.getNummer() == nummer)\n            {\n                return r;\n            }\n        }\n        return null;\n    }"
    }
   ]
  },
  {
   "id": "A3",
   "nr": "3",
   "tier": "basis",
   "title": "Suchen und bezahlen in BlueJ",
   "min": 10,
   "afb": "I",
   "vh": [
    3
   ],
   "pc": true,
   "produkt": true,
   "x": {
    "e": "Schreiben Sie `suche` und `bezahlen` in Ihr Rechnungsbuch. Testen Sie: bezahlen(1032), dann summeOffen().",
    "s": "Ergänzen Sie `suche(int nummer)` und `bezahlen(int nummer)`. Testen Sie in `BuchTest`: offene Summe, dann `bezahlen(1032)`, `bezahlen(1099)` und wieder die offene Summe.",
    "f": "Implementieren Sie `suche` und `bezahlen` und testen Sie mit vorhandener und nicht vorhandener Nummer."
   },
   "items": [
    {
     "id": "c",
     "type": "code",
     "q": "Ihre Methoden:",
     "starter": "",
     "checks": [
      {
       "re": "public\\s+Rechnung\\s+suche\\s*\\(\\s*int\\s+\\w+\\s*\\)",
       "ok": "suche liefert eine Rechnung",
       "bad": "public Rechnung suche(int nummer)"
      },
      {
       "re": "return\\s+null\\s*;",
       "ok": "return null bei keinem Treffer",
       "bad": "return null; nach der Schleife"
      },
      {
       "re": "!=\\s*null",
       "ok": "Prüfung auf null",
       "bad": "if (r != null)"
      }
     ],
     "out": "Offen: 1008.53 Euro\nRechnung 1099 nicht gefunden.\nOffen: 546.21 Euro"
    }
   ],
   "hints": [
    "Übernehmen Sie die Methoden aus der Information."
   ],
   "solution": [
    {
     "t": "code",
     "code": "public Rechnung suche(int nummer)\n    {\n        for (Rechnung r : rechnungen)\n        {\n            if (r.getNummer() == nummer)\n            {\n                return r;\n            }\n        }\n        return null;\n    }\n\n    public void bezahlen(int nummer)\n    {\n        Rechnung r = suche(nummer);\n        if (r != null)\n        {\n            r.bezahlen();\n        }\n        else\n        {\n            System.out.println(\"Rechnung \" + nummer + \" nicht gefunden.\");\n        }\n    }"
    }
   ]
  },
  {
   "id": "A4",
   "nr": "4",
   "tier": "standard",
   "title": "Den Ablauf im Sequenzdiagramm lesen",
   "min": 6,
   "afb": "II",
   "vh": [
    1
   ],
   "x": {
    "e": "Schauen Sie auf das Sequenzdiagramm. Beantworten Sie die Fragen.",
    "s": "Lesen Sie das Sequenzdiagramm zu `rb.bezahlen(1032)`.",
    "f": "Analysieren Sie das Sequenzdiagramm."
   },
   "blocks": [
    {
     "t": "seq",
     "objs": [
      "main",
      "rb : Rechnungsbuch",
      "r : Rechnung"
     ],
     "msgs": [
      {
       "a": 0,
       "b": 1,
       "m": "bezahlen(1032)"
      },
      {
       "a": 1,
       "b": 1,
       "m": "suche(1032)"
      },
      {
       "a": 1,
       "b": 2,
       "m": "getNummer()"
      },
      {
       "a": 2,
       "b": 1,
       "m": "1032",
       "ret": true
      },
      {
       "a": 1,
       "b": 2,
       "m": "bezahlen()"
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
     "cap": "Was passiert bei rb.bezahlen(1032)? (vereinfacht: nur die gefundene Rechnung)"
    }
   ],
   "items": [
    {
     "id": "a",
     "type": "mc",
     "lbl": "a",
     "q": "Welche Methode ruft das Rechnungsbuch bei sich selbst auf?",
     "opts": [
      "suche(1032)",
      "getNummer()",
      "bezahlen()"
     ],
     "a": [
      0
     ]
    },
    {
     "id": "b",
     "type": "mc",
     "lbl": "b",
     "q": "Was bedeutet der gestrichelte Pfeil?",
     "opts": [
      "eine Rückgabe",
      "ein neuer Aufruf",
      "ein Fehler"
     ],
     "a": [
      0
     ]
    },
    {
     "id": "c",
     "type": "mc",
     "lbl": "c",
     "q": "Wer ändert am Ende das Attribut bezahlt?",
     "opts": [
      "die Rechnung selbst",
      "main",
      "das Rechnungsbuch direkt"
     ],
     "a": [
      0
     ]
    }
   ],
   "hints": [
    "Durchgezogene Pfeile sind Aufrufe, gestrichelte Rückgaben."
   ],
   "solution": [
    {
     "t": "p",
     "x": "a) suche(1032) b) Rückgabe c) die Rechnung in ihrer Methode bezahlen() – Datenkapselung"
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
    "f": "Identifizieren Sie die drei Fehler."
   },
   "items": [
    {
     "id": "a",
     "type": "bugs",
     "lines": [
      "public Rechnung suche(int nummer)",
      "{",
      "    for (Rechnung r : rechnungen)",
      "    {",
      "        if (r.getNummer() = nummer)",
      "        {",
      "            return r;",
      "        }",
      "        return null;",
      "    }",
      "}",
      "// in bezahlen:",
      "suche(nummer).bezahlen();"
     ],
     "errors": {
      "5": "== statt =",
      "9": "return null gehört hinter die Schleife – sonst wird nur die erste Rechnung geprüft",
      "13": "Ergebnis kann null sein – erst prüfen"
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
    "Wie viele Rechnungen prüft die Schleife, wenn return null in der Schleife steht?"
   ],
   "solution": [
    {
     "t": "ul",
     "items": [
      "Zeile 5: `==`",
      "Zeile 9: nach der Schleife",
      "Zeile 13: `Rechnung r = suche(nummer); if (r != null) { r.bezahlen(); }`"
     ]
    }
   ]
  },
  {
   "id": "A6",
   "nr": "6",
   "tier": "standard",
   "title": "Mahnliste für einen Kunden",
   "min": 10,
   "afb": "II",
   "vh": [
    3
   ],
   "pc": true,
   "produkt": true,
   "x": {
    "e": "Schreiben Sie `offeneFuerKunde(String firma)`. Testen Sie mit „Zweirad Kettenblatt“ nach bezahlen(1032).",
    "s": "Ergänzen Sie `offeneFuerKunde(String firma)`. Sie gibt alle offenen Rechnungen eines Kunden aus – das ist Frau Krügers Mahnliste. Testen Sie mit „Zweirad Kettenblatt“ nach `bezahlen(1032)`.",
    "f": "Implementieren Sie die gefilterte Ausgabe `offeneFuerKunde(String)` und testen Sie."
   },
   "items": [
    {
     "id": "c",
     "type": "code",
     "q": "Ihre Methode:",
     "starter": "",
     "checks": [
      {
       "re": "public\\s+void\\s+offeneFuerKunde\\s*\\(\\s*String\\s+\\w+\\s*\\)",
       "ok": "Methodenkopf",
       "bad": "public void offeneFuerKunde(String firma)"
      },
      {
       "re": "&&",
       "ok": "zwei Bedingungen verbunden",
       "bad": "!r.isBezahlt() && …"
      },
      {
       "re": "getKunde\\s*\\(\\s*\\)\\.getFirma\\s*\\(\\s*\\)\\.equals\\s*\\(",
       "ok": "Firma mit equals verglichen",
       "bad": "r.getKunde().getFirma().equals(firma)"
      }
     ],
     "out": "1034 | Zweirad Kettenblatt | 308.21 Euro | offen"
    }
   ],
   "hints": [
    "Über die Assoziation zur Firma: r.getKunde().getFirma()"
   ],
   "solution": [
    {
     "t": "code",
     "code": "public void offeneFuerKunde(String firma)\n{\n    for (Rechnung r : rechnungen)\n    {\n        if (!r.isBezahlt() && r.getKunde().getFirma().equals(firma))\n        {\n            r.anzeigen();\n        }\n    }\n}"
    }
   ]
  },
  {
   "id": "A7",
   "nr": "7",
   "tier": "experte",
   "title": "Stornieren",
   "min": 8,
   "afb": "III",
   "vh": [
    3
   ],
   "pc": true,
   "x": {
    "e": "Eine Rechnung wird storniert. Schreiben Sie `stornieren(int nummer)`. Sie entfernt die Rechnung aus der Liste.",
    "s": "Schreiben Sie `stornieren(int nummer)`: Die Rechnung wird aus der Liste entfernt. Nutzen Sie `suche` und `rechnungen.remove(r)`.",
    "f": "Implementieren Sie `stornieren(int)` unter Wiederverwendung von `suche` und `remove(Object)`."
   },
   "items": [
    {
     "id": "a",
     "type": "open",
     "lbl": null,
     "q": "Ihre Methode:"
    }
   ],
   "hints": [
    "remove gibt es auch mit Objekt als Argument: rechnungen.remove(r);"
   ],
   "solution": [
    {
     "t": "code",
     "code": "public void stornieren(int nummer)\n{\n    Rechnung r = suche(nummer);\n    if (r != null)\n    {\n        rechnungen.remove(r);\n    }\n    else\n    {\n        System.out.println(\"Rechnung \" + nummer + \" nicht gefunden.\");\n    }\n}"
    }
   ]
  },
  {
   "id": "A8",
   "nr": "8",
   "tier": "experte",
   "title": "Doppelte Nummern verhindern",
   "min": 6,
   "afb": "III",
   "vh": [
    5
   ],
   "x": {
    "e": "Eine Nummer darf es nur einmal geben. Wie kann `hinzufuegen` das prüfen?",
    "s": "Rechnungsnummern müssen einmalig sein (§ 14 UStG). Wie kann `hinzufuegen` verhindern, dass eine Nummer doppelt vorkommt? Beschreiben oder programmieren Sie.",
    "f": "Entwerfen Sie eine Prüfung auf Eindeutigkeit der Rechnungsnummer in `hinzufuegen`."
   },
   "items": [
    {
     "id": "a",
     "type": "open",
     "lbl": null,
     "q": "Ihre Lösung:"
    }
   ],
   "hints": [
    "Nutzen Sie suche mit der Nummer der neuen Rechnung."
   ],
   "solution": [
    {
     "t": "code",
     "code": "public void hinzufuegen(Rechnung r)\n{\n    if (suche(r.getNummer()) == null)\n    {\n        rechnungen.add(r);\n    }\n    else\n    {\n        System.out.println(\"Nummer \" + r.getNummer() + \" gibt es schon.\");\n    }\n}"
    }
   ]
  }
 ],
 "quiz": [
  {
   "type": "mc",
   "q": "Was liefert `suche`, wenn die Nummer nicht vorkommt?",
   "opts": [
    "null",
    "0",
    "die erste Rechnung",
    "einen Fehler"
   ],
   "a": [
    0
   ],
   "expl": "null = kein Objekt."
  },
  {
   "type": "mc",
   "q": "Warum prüft man `if (r != null)`?",
   "opts": [
    "Sonst gibt es eine NullPointerException.",
    "Damit die Schleife schneller ist.",
    "Weil Java es immer verlangt.",
    "Damit r bezahlt wird."
   ],
   "a": [
    0
   ],
   "expl": "Erst prüfen, dann benutzen."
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
   "q": "Was bedeutet `!r.isBezahlt() && …`?",
   "opts": [
    "nicht bezahlt und …",
    "bezahlt oder …",
    "nicht bezahlt oder …",
    "bezahlt und …"
   ],
   "a": [
    0
   ],
   "expl": "! = nicht, && = und."
  }
 ],
 "reflexion": {
  "q": "Wie hätte das Rechnungsbuch die Mahnung an einen Kunden verhindert, der schon bezahlt hatte?",
  "a": "Die Zahlung wird mit bezahlen(nummer) sofort eingetragen. Die Mahnliste zeigt nur Rechnungen, die noch nicht bezahlt sind."
 },
 "eigen": true,
 "bild": {
  "id": "IMG-12.1-E16-01",
  "alt": "Eine Person geht mit einer Lupe an einer langen Regalreihe mit gleichen Kartons entlang und findet einen leuchtenden Karton.",
  "prompt": "Flache Vektor-Illustration im freundlichen Lehrbuchstil, Pastellfarben (Gelb #FFF1A8, Hellblau #CFE3FF, Mintgrün #D3F2D9, Rosa #FFD6E2) mit Akzenten in Dunkelblau #2B3A8F, klare dunkle Konturen, leicht verspielt, heller Hintergrund (#FBFAF6). Ort: das helle Büro der wheresoft GmbH, eines kleinen Softwarehauses. Personen jugendlich bis jung erwachsen, divers, freundlich. Motiv: Eine Person geht mit einer Lupe an einer langen Regalreihe mit gleichen Kartons entlang und findet einen leuchtenden Karton. Daneben hebt ein Etikettiergerät die Preisschilder aller Kartons mit einem Pfeil nach oben an. Kein Text, keine Buchstaben, keine Ziffern, keine Logos im Bild.",
  "format": "16:9, mindestens 1600 × 900 Pixel"
 }
};
