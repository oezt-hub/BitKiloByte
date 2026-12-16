/* 12.1-A4 (erzeugt mit tools/reihen/r4.js) */
window.CONTENT = window.CONTENT || {};
window.CONTENT["12.1-A4"] = {
 "situation": "Abnahme: Frau Krüger prüft das Rechnungsbuch.",
 "ziel": {
  "e": "Sie zeigen Frau Krüger, dass das Rechnungsbuch alles kann, was vereinbart war.",
  "s": "Sie weisen nach, dass das Rechnungsbuch alle Anforderungen erfüllt, und übergeben es mit Erklärungen an Frau Krüger.",
  "f": "Sie weisen die Erfüllung der Anforderungen nach und übergeben das Rechnungsbuch dokumentiert an die Auftraggeberin."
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
  "Ich kann die Assoziation zwischen Rechnung und Kunde erklären.",
  "Ich kann erklären, wie das Rechnungsbuch sucht, summiert und filtert.",
  "Ich kann die Ausgabe des Testprogramms vorhersagen."
 ],
 "begriffe": [
  "Assoziation",
  "ArrayList",
  "for-each",
  "Array"
 ],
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
      "**Übergeben:** Erklären Sie den Code so, dass eine Kollegin ihn später pflegen kann, und schreiben Sie eine kurze Anleitung für Frau Krüger.",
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
   "title": "Das Produkt: Kunde, Rechnung, Rechnungsbuch",
   "blocks": [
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
    },
    {
     "t": "code",
     "code": "import java.util.ArrayList;\n\npublic class Rechnungsbuch\n{\n    private ArrayList<Rechnung> rechnungen;\n\n    public Rechnungsbuch()\n    {\n        rechnungen = new ArrayList<Rechnung>();\n    }\n\n    public void hinzufuegen(Rechnung r)\n    {\n        rechnungen.add(r);\n    }\n\n    public int getAnzahl()\n    {\n        return rechnungen.size();\n    }\n\n    public void alleAnzeigen()\n    {\n        for (Rechnung r : rechnungen)\n        {\n            r.anzeigen();\n        }\n    }\n\n    public double summeOffen()\n    {\n        double summe = 0;\n        for (Rechnung r : rechnungen)\n        {\n            if (!r.isBezahlt())\n            {\n                summe = summe + r.getBetrag();\n            }\n        }\n        return Math.round(summe * 100) / 100.0;\n    }\n\n    public Rechnung suche(int nummer)\n    {\n        for (Rechnung r : rechnungen)\n        {\n            if (r.getNummer() == nummer)\n            {\n                return r;\n            }\n        }\n        return null;\n    }\n\n    public void bezahlen(int nummer)\n    {\n        Rechnung r = suche(nummer);\n        if (r != null)\n        {\n            r.bezahlen();\n        }\n        else\n        {\n            System.out.println(\"Rechnung \" + nummer + \" nicht gefunden.\");\n        }\n    }\n\n    public void offeneFuerKunde(String firma)\n    {\n        for (Rechnung r : rechnungen)\n        {\n            if (!r.isBezahlt() && r.getKunde().getFirma().equals(firma))\n            {\n                r.anzeigen();\n            }\n        }\n    }\n}",
     "title": "Rechnungsbuch.java"
    },
    {
     "t": "code",
     "code": "public class Rechnung\n{\n    private int nummer;\n    private double betrag;\n    private boolean bezahlt;\n    private Kunde kunde;\n\n    public Rechnung(int nummer, double betrag, Kunde kunde)\n    {\n        this.nummer = nummer;\n        this.betrag = betrag;\n        this.kunde = kunde;\n        this.bezahlt = false;\n    }\n\n    public int getNummer()\n    {\n        return nummer;\n    }\n\n    public double getBetrag()\n    {\n        return betrag;\n    }\n\n    public boolean isBezahlt()\n    {\n        return bezahlt;\n    }\n\n    public Kunde getKunde()\n    {\n        return kunde;\n    }\n\n    public void bezahlen()\n    {\n        bezahlt = true;\n    }\n\n    public void anzeigen()\n    {\n        String status = \"offen\";\n        if (bezahlt)\n        {\n            status = \"bezahlt\";\n        }\n        System.out.println(nummer + \" | \" + kunde.getFirma() + \" | \" + betrag + \" Euro | \" + status);\n    }\n}",
     "title": "Rechnung.java"
    },
    {
     "t": "code",
     "code": "public class BuchTest\n{\n    public static void main(String[] args)\n    {\n        Kunde k1 = new Kunde(501, \"Bäckerei Sonnenschein\", \"Köln\");\n        Kunde k2 = new Kunde(502, \"Zweirad Kettenblatt\", \"Dortmund\");\n        Rechnungsbuch rb = new Rechnungsbuch();\n        rb.hinzufuegen(new Rechnung(1031, 238.0, k1));\n        rb.hinzufuegen(new Rechnung(1032, 462.32, k2));\n        rb.hinzufuegen(new Rechnung(1034, 308.21, k2));\n        System.out.println(\"Offen: \" + rb.summeOffen() + \" Euro\");\n        rb.bezahlen(1032);\n        rb.bezahlen(1099);\n        System.out.println(\"Offen: \" + rb.summeOffen() + \" Euro\");\n        rb.offeneFuerKunde(\"Zweirad Kettenblatt\");\n    }\n}",
     "title": "BuchTest.java",
     "out": "Offen: 1008.53 Euro\nRechnung 1099 nicht gefunden.\nOffen: 546.21 Euro\n1034 | Zweirad Kettenblatt | 308.21 Euro | offen"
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
      "Jede Rechnung kennt ihren Kunden (Assoziation); Kundendaten gibt es nur einmal.",
      "Das Rechnungsbuch nimmt beliebig viele Rechnungen auf.",
      "summeOffen() summiert nur offene Rechnungen, auf Cent gerundet.",
      "bezahlen(nummer) findet die Rechnung; eine unbekannte Nummer wird gemeldet.",
      "offeneFuerKunde(firma) zeigt die Mahnliste eines Kunden."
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
    "Nutzen Sie in BlueJ den Objektinspektor (Doppelklick auf das Objekt), um Attributwerte zu prüfen."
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
   "tier": "standard",
   "title": "Testlauf: Ausgabe vorhersagen und nachrechnen",
   "min": 8,
   "afb": "II",
   "vh": [
    4
   ],
   "x": {
    "e": "Was gibt BuchTest aus? Rechnen Sie die Summen nach.",
    "s": "Notieren Sie die Ausgabe von BuchTest und rechnen Sie die Summen nach.",
    "f": "Bestimmen Sie die Ausgabe und verifizieren Sie die Summen."
   },
   "items": [
    {
     "id": "a",
     "type": "predict",
     "q": "Ausgabe:",
     "lines": [
      "Offen: 1008.53 Euro",
      "Rechnung 1099 nicht gefunden.",
      "Offen: 546.21 Euro",
      "1034 | Zweirad Kettenblatt | 308.21 Euro | offen"
     ]
    },
    {
     "id": "b",
     "type": "open",
     "lbl": null,
     "q": "Rechenweg für beide Summen:",
     "core": false
    }
   ],
   "hints": [
    "238,00 + 462,32 + 308,21",
    "Nach bezahlen(1032) fällt 462,32 weg."
   ],
   "solution": [
    {
     "t": "out",
     "x": "Offen: 1008.53 Euro\nRechnung 1099 nicht gefunden.\nOffen: 546.21 Euro\n1034 | Zweirad Kettenblatt | 308.21 Euro | offen"
    },
    {
     "t": "p",
     "x": "238,00 + 462,32 + 308,21 = 1.008,53; danach 238,00 + 308,21 = 546,21."
    }
   ]
  },
  {
   "id": "A3",
   "nr": "3",
   "tier": "basis",
   "title": "Übergabe: den Code erklären",
   "min": 12,
   "afb": "I",
   "vh": [
    4
   ],
   "pa": true,
   "x": {
    "e": "Erklären Sie den Code mit Fachwörtern.",
    "s": "Erklären Sie Frau Krüger und einer Kollegin den Code mit Fachbegriffen.",
    "f": "Erläutern Sie den Code fachsprachlich."
   },
   "items": [
    {
     "id": "a",
     "type": "open",
     "lbl": "a",
     "q": "Was bedeutet `private Kunde kunde;` in Rechnung, und was bringt es?"
    },
    {
     "id": "b",
     "type": "open",
     "lbl": "b",
     "q": "Wie arbeitet `summeOffen()`?"
    },
    {
     "id": "c",
     "type": "open",
     "lbl": "c",
     "q": "Warum prüft `bezahlen` auf `null`?"
    }
   ],
   "hints": [
    "Fachbegriffe: Assoziation, Referenz, ArrayList, for-each, null."
   ],
   "solution": [
    {
     "t": "ul",
     "items": [
      "a) Assoziation: Die Rechnung verweist auf ein Kunde-Objekt. Kundendaten stehen nur einmal im System, Änderungen gelten für alle Rechnungen.",
      "b) Sie beginnt bei 0, durchläuft alle Rechnungen mit for-each, addiert nur die nicht bezahlten und rundet auf Cent.",
      "c) suche liefert null, wenn die Nummer nicht existiert; ohne Prüfung gäbe es eine NullPointerException."
     ]
    }
   ]
  },
  {
   "id": "A4",
   "nr": "4",
   "tier": "standard",
   "title": "Kurzanleitung für Frau Krüger",
   "min": 5,
   "afb": "II",
   "vh": [
    5
   ],
   "x": {
    "e": "Schreiben Sie in zwei oder drei Sätzen, wie Frau Krüger das Rechnungsbuch benutzt.",
    "s": "Schreiben Sie für Frau Krüger eine Kurzanleitung (zwei bis drei Sätze): Rechnung erfassen, Zahlung eintragen, Mahnliste erstellen.",
    "f": "Verfassen Sie eine Kurzanleitung für die Auftraggeberin."
   },
   "items": [
    {
     "id": "a",
     "type": "open",
     "lbl": null,
     "q": "Ihre Kurzanleitung:"
    }
   ],
   "hints": [
    "Welche Methode für welchen Arbeitsschritt?"
   ],
   "solution": [
    {
     "t": "p",
     "x": "Neue Rechnungen erfassen Sie mit `hinzufuegen`. Geht eine Zahlung ein, tragen Sie sie mit `bezahlen(Rechnungsnummer)` ein. `summeOffen()` zeigt den offenen Gesamtbetrag, `offeneFuerKunde(Firma)` die Mahnliste eines Kunden."
    }
   ]
  },
  {
   "id": "A5",
   "nr": "5",
   "tier": "standard",
   "title": "Rückfragen von Frau Krüger",
   "min": 6,
   "afb": "III",
   "vh": [
    5
   ],
   "x": {
    "e": "Frau Krüger fragt nach. Antworten Sie.",
    "s": "Beantworten Sie Frau Krügers Rückfragen.",
    "f": "Beantworten Sie die Rückfragen begründet."
   },
   "items": [
    {
     "id": "a",
     "type": "open",
     "lbl": "a",
     "q": "„Was passiert, wenn ich bei bezahlen eine Nummer vertippe?“"
    },
    {
     "id": "b",
     "type": "open",
     "lbl": "b",
     "q": "„Warum nehmen Sie keine Tabelle mit fester Größe?“"
    }
   ],
   "hints": [
    "Was liefert suche bei einer unbekannten Nummer?"
   ],
   "solution": [
    {
     "t": "ul",
     "items": [
      "a) Die Suche findet nichts (null); das Programm meldet „nicht gefunden“ und ändert nichts. Keine falsche Rechnung wird als bezahlt markiert.",
      "b) Ein Array hat eine feste Länge; Rechnungen kommen laufend dazu. Die ArrayList wächst mit."
     ]
    }
   ]
  },
  {
   "id": "A6",
   "nr": "6",
   "tier": "experte",
   "title": "Änderungswunsch: offener Betrag je Kunde",
   "min": 10,
   "afb": "III",
   "vh": [
    3
   ],
   "pc": true,
   "x": {
    "e": "Schreiben Sie `summeOffenFuerKunde(String firma)`. Sie liefert den offenen Betrag eines Kunden.",
    "s": "Frau Krüger möchte den offenen Gesamtbetrag eines Kunden sehen. Schreiben Sie `summeOffenFuerKunde(String firma)`.",
    "f": "Implementieren Sie `summeOffenFuerKunde(String)` (bedingte Akkumulation über die Assoziation)."
   },
   "items": [
    {
     "id": "c",
     "type": "code",
     "q": "Ihre Methode:",
     "starter": "import java.util.ArrayList;\n\npublic class Rechnungsbuch\n{\n    private ArrayList<Rechnung> rechnungen;\n\n    public Rechnungsbuch()\n    {\n        rechnungen = new ArrayList<Rechnung>();\n    }\n\n    public void hinzufuegen(Rechnung r)\n    {\n        rechnungen.add(r);\n    }\n\n    public int getAnzahl()\n    {\n        return rechnungen.size();\n    }\n\n    public void alleAnzeigen()\n    {\n        for (Rechnung r : rechnungen)\n        {\n            r.anzeigen();\n        }\n    }\n\n    public double summeOffen()\n    {\n        double summe = 0;\n        for (Rechnung r : rechnungen)\n        {\n            if (!r.isBezahlt())\n            {\n                summe = summe + r.getBetrag();\n            }\n        }\n        return Math.round(summe * 100) / 100.0;\n    }\n\n    public Rechnung suche(int nummer)\n    {\n        for (Rechnung r : rechnungen)\n        {\n            if (r.getNummer() == nummer)\n            {\n                return r;\n            }\n        }\n        return null;\n    }\n\n    public void bezahlen(int nummer)\n    {\n        Rechnung r = suche(nummer);\n        if (r != null)\n        {\n            r.bezahlen();\n        }\n        else\n        {\n            System.out.println(\"Rechnung \" + nummer + \" nicht gefunden.\");\n        }\n    }\n\n    public void offeneFuerKunde(String firma)\n    {\n        for (Rechnung r : rechnungen)\n        {\n            if (!r.isBezahlt() && r.getKunde().getFirma().equals(firma))\n            {\n                r.anzeigen();\n            }\n        }\n    }\n}",
     "checks": [
      {
       "re": "public\\s+double\\s+summeOffenFuerKunde\\s*\\(\\s*String\\s+\\w+\\s*\\)",
       "ok": "Methodenkopf",
       "bad": "public double summeOffenFuerKunde(String firma)"
      },
      {
       "re": "equals\\s*\\(",
       "ok": "Firma mit equals verglichen",
       "bad": "r.getKunde().getFirma().equals(firma)"
      }
     ]
    },
    {
     "id": "b",
     "type": "field",
     "lbl": "b",
     "q": "Ergebnis für „Zweirad Kettenblatt“ vor bezahlen(1032)?",
     "num": 770.53
    }
   ],
   "hints": [
    "Kombinieren Sie summeOffen() und offeneFuerKunde().",
    "462,32 + 308,21"
   ],
   "solution": [
    {
     "t": "code",
     "code": "public double summeOffenFuerKunde(String firma)\n{\n    double summe = 0;\n    for (Rechnung r : rechnungen)\n    {\n        if (!r.isBezahlt() && r.getKunde().getFirma().equals(firma))\n        {\n            summe = summe + r.getBetrag();\n        }\n    }\n    return Math.round(summe * 100) / 100.0;\n}"
    },
    {
     "t": "p",
     "x": "b) 770.53"
    }
   ]
  }
 ],
 "quiz": [
  {
   "type": "mc",
   "q": "Wie kommt man von Rechnung r zur Firma?",
   "opts": [
    "r.getKunde().getFirma()",
    "r.getFirma()",
    "r.kunde",
    "Kunde.getFirma()"
   ],
   "a": [
    0
   ],
   "expl": "Navigation über die Assoziation."
  },
  {
   "type": "mc",
   "q": "Was liefert summeOffen() nach bezahlen(1032)?",
   "opts": [
    "546.21",
    "1008.53",
    "462.32",
    "0.0"
   ],
   "a": [
    0
   ],
   "expl": "238,00 + 308,21."
  },
  {
   "type": "mc",
   "q": "Warum eine ArrayList?",
   "opts": [
    "Die Anzahl der Rechnungen wächst.",
    "Arrays können keine Objekte speichern.",
    "ArrayList ist schneller.",
    "Wegen for-each."
   ],
   "a": [
    0
   ],
   "expl": "Dynamische Länge."
  }
 ],
 "reflexion": {
  "q": "Welche Rückfrage des Auftraggebers konnten Sie sicher beantworten, bei welcher haben Sie gezögert? Was arbeiten Sie bis zur nächsten Stunde nach?",
  "a": "Individuell. Erwartet wird eine konkrete Rückfrage oder ein Fachbegriff und ein konkreter Schritt zum Nacharbeiten."
 },
 "eigen": true,
 "bild": {
  "id": "IMG-12.1-A4-01",
  "alt": "Eine Auszubildende findet mit einer Lupe eine Rechnung in einer langen Reihe von Rechnungskarten.",
  "cap": "Abnahme: Die Rechnungsliste summiert und findet jede Rechnung.",
  "prompt": "Flache Vektor-Illustration im freundlichen Lehrbuchstil, Pastellfarben (Gelb #FFF1A8, Hellblau #CFE3FF, Mintgrün #D3F2D9, Rosa #FFD9E1), klare dunkle Konturen, leicht verspielt, heller Hintergrund (#FBFAF6). Motiv: Über einen langen Schreibtisch läuft eine Reihe gleich aussehender Rechnungskarten, wie auf einem Förderband. Eine Auszubildende hält eine große Lupe über eine Karte, die dadurch hervorgehoben leuchtet. Am Ende der Reihe sammelt eine Ablageschale alle Karten zu einem ordentlichen Stapel (die Summe). Ein Buchhalter mit Klemmbrett steht daneben und lächelt zufrieden. Alle Personen sind divers dargestellt (Alter, Geschlecht, Herkunft). WICHTIG: keinerlei Text, Buchstaben, Ziffern, Zahlen oder Logos im Bild, auch nicht auf Bildschirmen, Papieren oder Schildern. Querformat 16:9."
 }
};
