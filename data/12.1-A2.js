/* 12.1-A2 (erzeugt mit tools/reihen/r2.js) */
window.CONTENT = window.CONTENT || {};
window.CONTENT["12.1-A2"] = {
 "situation": "Abnahme: Frau Roth testet die Klasse Bonuskonto.",
 "ziel": {
  "e": "Sie zeigen Frau Roth, dass die Klasse Bonuskonto alles kann, was vereinbart war. Sie erklären den Code.",
  "s": "Sie weisen nach, dass die Klasse Bonuskonto alles kann, was vereinbart war, und übergeben sie mit Erklärungen an Frau Roth.",
  "f": "Sie weisen nach, dass die Klasse Bonuskonto alles kann, was vereinbart war, und übergeben sie mit Erklärungen an Frau Roth."
 },
 "ablauf": [
  {
   "k": "E",
   "l": "Code des Tages",
   "m": 5
  },
  {
   "k": "I",
   "l": "Ablauf der Abnahme",
   "m": 10
  },
  {
   "k": "A",
   "l": "Abnahme im Rollenspiel",
   "m": 55
  },
  {
   "k": "V",
   "l": "Übergabe im Plenum",
   "m": 12
  },
  {
   "k": "R",
   "l": "Mängelliste und Reflexion",
   "m": 8
  }
 ],
 "ichkann": [
  "Ich kann Methoden mit und ohne Rückgabewert erklären.",
  "Ich kann Parameter und Argument an einem Aufruf zeigen.",
  "Ich kann erklären, warum einloesen den Wert prüft."
 ],
 "begriffe": [
  "Methode",
  "Parameter",
  "Argument",
  "Rückgabewert",
  "Datenkapselung"
 ],
 "bild": {
  "id": "IMG-12.1-A2-01",
  "alt": "Ein Auszubildender erklärt einem Buchhalter eine Rechnungskarte mit Zahnrad und Vorhängeschloss.",
  "cap": "Abnahme: Rechnet das Konto richtig, und sind die Punkte geschützt?",
  "prompt": "Flache Vektor-Illustration im freundlichen Lehrbuchstil, Pastellfarben (Gelb #FFF1A8, Hellblau #CFE3FF, Mintgrün #D3F2D9, Rosa #FFD9E1), klare dunkle Konturen, leicht verspielt, heller Hintergrund (#FBFAF6). Motiv: Ein Auszubildender und ein Buchhalter stehen vor einem großen Bildschirm an der Wand. Darauf ist eine stilisierte Rechnungskarte zu sehen, an der ein kleines Zahnrad (sie rechnet selbst) und ein Vorhängeschloss (der Betrag ist geschützt) befestigt sind. Ein Pfeil führt in die Karte hinein und einer heraus. Der Buchhalter hält ein Klemmbrett mit Häkchen-Symbolen und hebt anerkennend den Daumen, der Auszubildende erklärt mit offener Handgeste. Alle Personen sind divers dargestellt (Alter, Geschlecht, Herkunft). WICHTIG: keinerlei Text, Buchstaben, Ziffern, Zahlen oder Logos im Bild, auch nicht auf Bildschirmen, Papieren oder Schildern. Querformat 16:9."
 },
 "info": [
  {
   "title": "So läuft die Abnahme",
   "blocks": [
    {
     "t": "p",
     "x": {
      "e": "Die Abnahme ist der Abschluss der Reihe. Sie prüfen das Produkt mit der Checkliste. Es gibt keine Note. Sie sehen, was schon klappt und was Sie noch verbessern.",
      "s": "Die Abnahme ist der Abschluss der Reihe. Sie **kontrollieren** das Produkt mit der Checkliste und **bewerten** Ihre Arbeit. Es gibt keine Note. Die Abnahme zeigt, was schon sitzt und was Sie nacharbeiten.",
      "f": "Die Abnahme schließt die Reihe ab: Sie **kontrollieren** das Handlungsprodukt anhand der vereinbarten Anforderungen und **bewerten** Ihren Arbeitsprozess. Sie ist keine Leistungsüberprüfung, sondern zeigt Stärken und Nacharbeitsbedarf."
     }
    },
    {
     "t": "ol",
     "items": [
      "**Testen:** Gehen Sie die Checkliste „Fertig ist es, wenn …“ durch. Notieren Sie, was fehlt.",
      "**Testlauf:** Sagen Sie vorher, was das Programm ausgibt, und rechnen Sie nach, ob es stimmt.",
      "**Übergeben:** Erklären Sie den Code so, dass eine Kollegin ihn später pflegen kann, und schreiben Sie eine kurze Anleitung für Frau Roth.",
      "**Rückfragen beantworten:** Der Auftraggeber fragt nach, warum Sie etwas so gelöst haben.",
      "**Nachbessern:** Notieren Sie Mängel und beheben Sie sie oder setzen Sie einen Änderungswunsch um."
     ]
    },
    {
     "t": "box",
     "kind": "tipp",
     "x": "So läuft eine Abnahme auch im Betrieb: Der Auftraggeber prüft das Produkt gegen die vereinbarten Anforderungen und bestätigt die Übergabe im **Abnahmeprotokoll**. Offene Mängel werden mit einem Termin nachgebessert."
    },
    {
     "t": "box",
     "kind": "merke",
     "x": "**Rollenspiel:** Eine Person ist Entwickler/in und stellt das Produkt vor. Die andere spielt den Auftraggeber, prüft mit der Checkliste und fragt nach. Nach jedem Abschnitt tauschen Sie die Rollen."
    }
   ]
  },
  {
   "title": "Das Produkt: Klasse Bonuskonto und Testprogramm",
   "blocks": [
    {
     "t": "code",
     "code": "public class Bonuskonto\n{\n    private String kunde;\n    private int punkte;\n\n    public Bonuskonto(String kunde, int punkte)\n    {\n        this.kunde = kunde;\n        this.punkte = punkte;\n    }\n\n    public void anzeigen()\n    {\n        System.out.println(kunde + \": \" + punkte + \" Punkte\");\n    }\n\n    public void gutschreiben(int anzahl)\n    {\n        punkte = punkte + anzahl;\n    }\n\n    public double berechneWert()\n    {\n        return punkte / 10.0;\n    }\n\n    public int getPunkte()\n    {\n        return punkte;\n    }\n\n    public String getKunde()\n    {\n        return kunde;\n    }\n\n    public void setKunde(String kunde)\n    {\n        if (kunde.length() > 0)\n        {\n            this.kunde = kunde;\n        }\n        else\n        {\n            System.out.println(\"Fehler: Der Kundenname darf nicht leer sein.\");\n        }\n    }\n\n    public void einloesen(int anzahl)\n    {\n        if (anzahl <= punkte)\n        {\n            punkte = punkte - anzahl;\n        }\n        else\n        {\n            System.out.println(\"Abgelehnt: Nicht genug Punkte.\");\n        }\n    }\n}",
     "title": "Bonuskonto.java"
    },
    {
     "t": "code",
     "code": "public class BonusTest\n{\n    public static void main(String[] args)\n    {\n        Bonuskonto k1 = new Bonuskonto(\"Blumenhaus Thelen\", 120);\n        k1.anzeigen();\n        k1.einloesen(300);\n        k1.gutschreiben(200);\n        k1.einloesen(300);\n        k1.anzeigen();\n        System.out.println(\"Wert: \" + k1.berechneWert() + \" Euro\");\n    }\n}",
     "title": "BonusTest.java",
     "out": "Blumenhaus Thelen: 120 Punkte\nAbgelehnt: Nicht genug Punkte.\nBlumenhaus Thelen: 20 Punkte\nWert: 2.0 Euro"
    },
    {
     "t": "uml",
     "name": "Bonuskonto",
     "attrs": [
      "- kunde : String",
      "- punkte : int"
     ],
     "meths": [
      "+ Bonuskonto(kunde : String, punkte : int)",
      "+ anzeigen() : void",
      "+ gutschreiben(anzahl : int) : void",
      "+ berechneWert() : double",
      "+ getPunkte() : int",
      "+ getKunde() : String",
      "+ setKunde(kunde : String) : void",
      "+ einloesen(anzahl : int) : void"
     ],
     "cap": "Die fertige Klasse Bonuskonto"
    },
    {
     "t": "p",
     "x": "Ihr eigener Code darf anders aussehen. Erklären Sie dann Ihren Code, und nutzen Sie diesen hier zum Vergleichen."
    }
   ]
  }
 ],
 "aufgaben": [
  {
   "id": "A1",
   "nr": "1",
   "tier": "basis",
   "title": "Testen mit der Checkliste",
   "min": 8,
   "afb": "I",
   "vh": [
    4
   ],
   "x": {
    "e": "Prüfen Sie das Produkt Punkt für Punkt. Haken Sie nur ab, was Sie selbst ausprobiert haben.",
    "s": "Prüfen Sie das Produkt Punkt für Punkt. Haken Sie nur ab, was Sie selbst getestet haben.",
    "f": "Prüfen Sie das Produkt systematisch gegen jede Anforderung. Haken Sie nur ab, was durch einen eigenen Test belegt ist."
   },
   "items": [
    {
     "id": "a",
     "type": "check",
     "q": "Fertig ist es, wenn …",
     "list": [
      "Ein Konto speichert Kunde und Punkte – beide Attribute sind private.",
      "anzeigen() zeigt das Konto einheitlich an.",
      "gutschreiben(anzahl) bucht Punkte, berechneWert() liefert den Wert in Euro.",
      "einloesen lehnt zu hohe Anzahlen mit Meldung ab.",
      "Das Testprogramm spielt den Fall Blumenhaus Thelen durch."
     ]
    },
    {
     "id": "b",
     "type": "open",
     "lbl": null,
     "q": "Mängelliste: Was fehlt oder funktioniert noch nicht?",
     "ph": "– …",
     "core": false
    }
   ],
   "hints": [
    "Testen heißt: ausprobieren und das Ergebnis mit der Erwartung vergleichen, nicht nur hinschauen.",
    "Führen Sie das Testprogramm mit ▶ Ausführen aus. Unter dem Code sehen Sie dann alle Objekte mit ihren Attributwerten."
   ],
   "solution": [
    {
     "t": "p",
     "x": "Individuell. Jeder Punkt der Checkliste sollte durch einen Test belegt sein."
    }
   ]
  },
  {
   "id": "A2",
   "nr": "2",
   "tier": "basis",
   "title": "Übergabe: den Code erklären",
   "min": 12,
   "afb": "I",
   "vh": [
    4
   ],
   "pa": true,
   "x": {
    "e": "Erklären Sie den Code so, dass eine Kollegin ihn später versteht. Benutzen Sie Fachwörter.",
    "s": "Frau Roth möchte, dass auch eine Kollegin das Programm später pflegen kann. Erklären Sie den Code in ganzen Sätzen mit Fachbegriffen.",
    "f": "Frau Roth möchte, dass auch eine Kollegin das Programm später pflegen kann. Erklären Sie den Code in ganzen Sätzen mit Fachbegriffen."
   },
   "items": [
    {
     "id": "z",
     "type": "dd",
     "lbl": "a",
     "q": "Ordnen Sie zu, bevor Sie erklären:",
     "lay": "pairs",
     "zones": [
      {
       "id": "z0",
       "label": "`int anzahl` in `gutschreiben(int anzahl)`",
       "want": [
        "Parameter"
       ],
       "one": true
      },
      {
       "id": "z1",
       "label": "`200` in `k1.gutschreiben(200);`",
       "want": [
        "Argument"
       ],
       "one": true
      },
      {
       "id": "z2",
       "label": "`double` in `public double berechneWert()`",
       "want": [
        "Rückgabetyp"
       ],
       "one": true
      },
      {
       "id": "z3",
       "label": "`private int punkte;`",
       "want": [
        "Datenkapselung"
       ],
       "one": true
      }
     ],
     "cards": [
      {
       "id": "c0",
       "x": "Parameter",
       "code": false
      },
      {
       "id": "c1",
       "x": "Argument",
       "code": false
      },
      {
       "id": "c2",
       "x": "Rückgabetyp",
       "code": false
      },
      {
       "id": "c3",
       "x": "Datenkapselung",
       "code": false
      },
      {
       "id": "d0",
       "x": "Konstruktor",
       "code": false,
       "why": "Der Konstruktor heißt wie die Klasse und hat keinen Rückgabetyp."
      }
     ]
    },
    {
     "id": "a",
     "type": "open",
     "lbl": "b",
     "q": "Erklären Sie `berechneWert()`: Rückgabetyp, return, Ergebnis für 340 Punkte."
    },
    {
     "id": "b",
     "type": "open",
     "lbl": "c",
     "q": "Erklären Sie `einloesen(int anzahl)`: Parameter, Prüfung, was bei 300 von 120 Punkten passiert."
    }
   ],
   "tips": [
    "Fachbegriffe: Methodenkopf, Rückgabetyp, return, Parameter, Argument, private, Datenkapselung.",
    "Satzanfänge: „Die Methode liefert …“ – „Die Methode zieht nur dann ab, wenn …“",
    "Für berechneWert(): „Die Methode liefert eine Kommazahl (double). Sie teilt die Punkte durch 10.0 und gibt das Ergebnis mit return zurück. Bei 340 Punkten …“"
   ],
   "solution": [
    {
     "t": "ul",
     "items": [
      "a) Parameter, Argument, Rückgabetyp, Datenkapselung.",
      "b) Die Methode liefert eine Kommazahl (double). Sie teilt punkte durch 10.0 und gibt das Ergebnis mit return zurück. Bei 340 Punkten: 34.0.",
      "c) Der Parameter anzahl bringt die gewünschte Anzahl. Nur wenn sie höchstens so groß ist wie punkte, wird abgezogen. Bei 300 von 120 erscheint „Abgelehnt: Nicht genug Punkte.“, der Stand bleibt 120."
     ]
    }
   ]
  },
  {
   "id": "A3",
   "nr": "3",
   "tier": "standard",
   "title": "Testlauf: Ausgabe vorhersagen",
   "min": 8,
   "afb": "II",
   "vh": [
    4
   ],
   "x": {
    "e": "Was gibt BonusTest aus? Schreiben Sie jede Zeile auf.",
    "s": "Notieren Sie die Ausgabe von BonusTest und rechnen Sie nach.",
    "f": "Notieren Sie die Ausgabe von BonusTest und rechnen Sie nach."
   },
   "items": [
    {
     "id": "a",
     "type": "predict",
     "q": "Ausgabe:",
     "lines": [
      "Blumenhaus Thelen: 120 Punkte",
      "Abgelehnt: Nicht genug Punkte.",
      "Blumenhaus Thelen: 20 Punkte",
      "Wert: 2.0 Euro"
     ],
     "fb": [
      [
       "-180",
       "einloesen(300) wird bei 120 Punkten abgelehnt. Der Stand bleibt 120."
      ],
      [
       "320 Punkte",
       "Nach gutschreiben(200) sind es 320 – aber danach werden noch 300 eingelöst."
      ]
     ]
    },
    {
     "id": "b",
     "type": "open",
     "lbl": null,
     "q": "Rechenweg:",
     "core": false
    }
   ],
   "tips": [
    "Gehen Sie BonusTest Zeile für Zeile durch und notieren Sie den Kontostand.",
    "120 → einloesen(300) wird abgelehnt → 120 → gutschreiben(200) → …",
    "Stand am Ende: 20 Punkte. Wie viel Euro sind 20 Punkte?"
   ],
   "solution": [
    {
     "t": "out",
     "x": "Blumenhaus Thelen: 120 Punkte\nAbgelehnt: Nicht genug Punkte.\nBlumenhaus Thelen: 20 Punkte\nWert: 2.0 Euro"
    },
    {
     "t": "p",
     "x": "120 → abgelehnt → 320 → 20 Punkte. Wert: 20 / 10.0 = 2.0 Euro."
    }
   ]
  },
  {
   "id": "A4",
   "nr": "4",
   "tier": "standard",
   "title": "Kurzanleitung für Frau Roth",
   "min": 5,
   "afb": "II",
   "vh": [
    5
   ],
   "x": {
    "e": "Schreiben Sie in zwei oder drei Sätzen: Wie nutzt Frau Roth die Klasse?",
    "s": "Schreiben Sie für Frau Roth in zwei bis drei Sätzen, wie sie Konten anlegt, Punkte bucht und den Wert abruft.",
    "f": "Schreiben Sie für Frau Roth in zwei bis drei Sätzen, wie sie Konten anlegt, Punkte bucht und den Wert abruft."
   },
   "items": [
    {
     "id": "a",
     "type": "open",
     "lbl": null,
     "q": "Ihre Anleitung:"
    }
   ],
   "tips": [
    "Denken Sie an: Konto anlegen, Punkte gutschreiben und einlösen, Wert abrufen.",
    "Satzanfänge: „Legen Sie jedes Konto mit … an.“ – „Punkte buchen Sie mit …“",
    "Zwei Sätze stehen schon im Tipp 2. Ergänzen Sie den Satz zum Wert in Euro."
   ],
   "solution": [
    {
     "t": "p",
     "x": "Zum Beispiel: Legen Sie jedes Konto mit Kundennamen und aktuellem Punktestand an. Punkte buchen Sie mit gutschreiben(Anzahl) und einloesen(Anzahl); zu hohe Einlösungen lehnt das Programm ab. Den Wert in Euro liefert berechneWert()."
    }
   ]
  },
  {
   "id": "A5",
   "nr": "5",
   "tier": "standard",
   "title": "Rückfragen von Frau Roth",
   "min": 8,
   "afb": "III",
   "vh": [
    5
   ],
   "x": {
    "e": "Frau Roth fragt nach. Antworten Sie.",
    "s": "Beantworten Sie die Rückfragen von Frau Roth.",
    "f": "Beantworten Sie die Rückfragen von Frau Roth."
   },
   "items": [
    {
     "id": "a",
     "type": "open",
     "lbl": "a",
     "q": "„Warum kann ich nicht einfach k1.punkte = 500 schreiben?“"
    },
    {
     "id": "b",
     "type": "open",
     "lbl": "b",
     "q": "„Warum gibt berechneWert() den Wert zurück, statt ihn gleich auszugeben?“"
    }
   ],
   "tips": [
    "Denken Sie an Datenkapselung und an das Minus-Konto.",
    "Zu b): Was kann ein Programm mit einer Zahl alles machen – außer sie anzuzeigen?",
    "a) punkte ist private … b) Mit dem Rückgabewert kann man weiterrechnen, zum Beispiel …"
   ],
   "solution": [
    {
     "t": "ul",
     "items": [
      "a) punkte ist private. Änderungen laufen nur über gutschreiben und einloesen, die die Werte prüfen (Datenkapselung). So entsteht kein Minus-Konto.",
      "b) Mit dem Rückgabewert kann man weiterarbeiten: vergleichen, addieren, in eine Liste schreiben oder ausgeben. Eine Ausgabe allein wäre nur zum Lesen."
     ]
    }
   ]
  },
  {
   "id": "A6",
   "nr": "6",
   "tier": "experte",
   "title": "Änderungswunsch: Bonusstufe",
   "min": 10,
   "afb": "III",
   "vh": [
    3
   ],
   "pc": true,
   "x": {
    "e": "Frau Roth will Stufen: ab 1000 Punkten „Gold“, sonst „Basis“. Schreiben Sie `getStufe()`.",
    "s": "Frau Roth möchte Kundenstufen: Ab 1000 Punkten ist ein Konto „Gold“, sonst „Basis“. Schreiben Sie die Methode `getStufe()`, die die Stufe als String zurückgibt.",
    "f": "Frau Roth möchte Kundenstufen: Ab 1000 Punkten ist ein Konto „Gold“, sonst „Basis“. Schreiben Sie die Methode `getStufe()`, die die Stufe als String zurückgibt."
   },
   "items": [
    {
     "id": "c",
     "type": "code",
     "q": "Ihre Methode:",
     "starter": "",
     "checks": [
      {
       "re": "public\\s+String\\s+getStufe\\s*\\(\\s*\\)",
       "ok": "Methodenkopf mit String",
       "bad": "public String getStufe()",
       "tip": {
        "e": "Der Kopf der Methode stimmt noch nicht. Die Methode heißt getStufe. Sie gibt einen Text zurück.",
        "s": "Der Methodenkopf passt noch nicht. Die Methode ist öffentlich, heißt getStufe, hat keine Parameter und gibt einen Text zurück."
       }
      },
      {
       "re": "punkte\\s*>=\\s*1000",
       "ok": "Grenze 1000 mit >=",
       "bad": "if (punkte >= 1000)",
       "tip": {
        "e": "Prüfen Sie: Hat das Konto 1000 Punkte oder mehr? Auch genau 1000 Punkte sind schon „Gold“.",
        "s": "Die Grenze fehlt oder passt nicht. Prüfen Sie, ob das Konto mindestens 1000 Punkte hat. Genau 1000 Punkte sind schon „Gold“."
       }
      },
      {
       "re": "return\\s+\"Gold\"",
       "ok": "liefert Gold",
       "bad": "return \"Gold\";",
       "tip": {
        "e": "Ab 1000 Punkten soll die Methode den Text Gold zurückgeben. Das fehlt noch.",
        "s": "Für Konten ab der Grenze gibt die Methode den Text Gold noch nicht zurück."
       }
      },
      {
       "re": "return\\s+\"Basis\"",
       "ok": "liefert Basis",
       "bad": "return \"Basis\";",
       "tip": {
        "e": "In allen anderen Fällen soll die Methode den Text Basis zurückgeben. Das fehlt noch.",
        "s": "Für alle anderen Konten gibt die Methode den Text Basis noch nicht zurück."
       }
      }
     ],
     "fb": [
      [
       "punkte\\s*>\\s*1000",
       "Ab 1000 heißt: bei genau 1000 schon Gold. Nutzen Sie >=."
      ]
     ]
    }
   ],
   "tips": [
    "Die Methode liefert einen Text zurück. Mit if/else entscheiden Sie, welchen.",
    [
     {
      "t": "code",
      "code": "public String getStufe()\n{\n    if (___)\n    {\n        return \"Gold\";\n    }\n    else\n    {\n        return ___;\n    }\n}"
     }
    ],
    [
     {
      "t": "p",
      "x": "Fast fertig. Wie lautet die Bedingung für „ab 1000 Punkten“?"
     },
     {
      "t": "code",
      "code": "if (punkte ___ 1000)"
     }
    ]
   ],
   "solution": [
    {
     "t": "code",
     "code": "public String getStufe()\n{\n    if (punkte >= 1000)\n    {\n        return \"Gold\";\n    }\n    else\n    {\n        return \"Basis\";\n    }\n}"
    }
   ]
  }
 ],
 "quiz": [
  {
   "type": "mc",
   "q": "Was liefert `k1.berechneWert()` bei 20 Punkten?",
   "opts": [
    "2.0",
    "20",
    "0.2",
    "200.0"
   ],
   "a": [
    0
   ],
   "expl": "20 / 10.0 = 2.0"
  },
  {
   "type": "mc",
   "q": "Was passiert bei `k1.einloesen(300)` mit 120 Punkten?",
   "opts": [
    "Eine Meldung erscheint, der Stand bleibt 120.",
    "Der Stand wird −180.",
    "Das Programm stürzt ab.",
    "Der Stand wird 0."
   ],
   "a": [
    0
   ],
   "expl": "einloesen prüft und lehnt ab."
  },
  {
   "type": "mc",
   "q": "Welche Methode hat einen Parameter?",
   "opts": [
    "gutschreiben(int anzahl)",
    "berechneWert()",
    "anzeigen()",
    "getPunkte()"
   ],
   "a": [
    0
   ],
   "expl": "Der Parameter steht in der Klammer des Kopfs."
  }
 ],
 "reflexion": {
  "q": "Welche Rückfrage des Auftraggebers konnten Sie sicher beantworten, bei welcher haben Sie gezögert? Was arbeiten Sie bis zur nächsten Stunde nach?",
  "a": "Individuell. Erwartet wird eine konkrete Rückfrage oder ein Fachbegriff und ein konkreter Schritt zum Nacharbeiten."
 },
 "eigen": true
};
