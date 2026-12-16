/* 12.1-A3 (erzeugt mit tools/reihen/r3.js) */
window.CONTENT = window.CONTENT || {};
window.CONTENT["12.1-A3"] = {
 "situation": "Abnahme: Herr Wolff testet den Angebotsrechner.",
 "bild": {
  "id": "IMG-12.1-A3-01",
  "alt": "Ein Vertriebsleiter und eine Auszubildende testen ein Menü, das sich im Kreis wiederholt.",
  "cap": "Abnahme: Rabattstaffel und Menü werden mit Grenzwerten getestet.",
  "prompt": "Flache Vektor-Illustration im freundlichen Lehrbuchstil, Pastellfarben (Gelb #FFF1A8, Hellblau #CFE3FF, Mintgrün #D3F2D9, Rosa #FFD9E1), klare dunkle Konturen, leicht verspielt, heller Hintergrund (#FBFAF6). Motiv: Eine Auszubildende und ein Buchhalter sitzen nebeneinander am Bildschirm. Auf dem Bildschirm sind drei große runde Menü-Knöpfe mit Symbolen zu sehen: ein Preisschild, ein Kalender, eine Tür. Ein kreisförmiger Pfeil um die Knöpfe zeigt, dass das Menü immer wiederkommt. Vor dem Bildschirm liegt ein langes Lineal mit zwei farbigen Markierungen (Grenzen), an die die Auszubildende eine kleine Lupe hält. Der Buchhalter hakt auf seinem Klemmbrett etwas ab. Alle Personen sind divers dargestellt (Alter, Geschlecht, Herkunft). WICHTIG: keinerlei Text, Buchstaben, Ziffern, Zahlen oder Logos im Bild, auch nicht auf Bildschirmen, Papieren oder Schildern. Querformat 16:9."
 },
 "ziel": {
  "e": "Sie zeigen Herrn Wolff, dass der Angebotsrechner alles kann, was vereinbart war.",
  "s": "Sie weisen nach, dass der Angebotsrechner alle vereinbarten Regeln erfüllt, und übergeben ihn mit Erklärungen an Herrn Wolff.",
  "f": "Sie weisen die Erfüllung der Anforderungen mit Grenzwerttests nach und übergeben das Produkt dokumentiert an den Auftraggeber."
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
  "Ich kann Verzweigungen und Schleifen im Code zeigen und erklären.",
  "Ich kann Testfälle mit Grenzwerten aufstellen.",
  "Ich kann begründen, welche Schleife oder Verzweigung passt."
 ],
 "begriffe": [
  "Verzweigung",
  "switch-case",
  "do-while",
  "for-Schleife",
  "Testfall"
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
      "**Übergeben:** Erklären Sie den Code so, dass eine Kollegin ihn später pflegen kann, und schreiben Sie eine kurze Anleitung für den Vertrieb.",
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
   "title": "Das Produkt: Angebot und AngebotsMenue",
   "blocks": [
    {
     "t": "code",
     "code": "public class Angebot\n{\n    private String kunde;\n    private double netto;\n    private String gruppe;   // \"N\" Neukunde, \"S\" Stammkunde, \"G\" Großkunde\n\n    public Angebot(String kunde, double netto, String gruppe)\n    {\n        this.kunde = kunde;\n        this.netto = netto;\n        this.gruppe = gruppe;\n    }\n\n    public double berechneRabattProzent()\n    {\n        double prozent;\n        if (netto >= 5000)\n        {\n            prozent = 5;\n        }\n        else if (netto >= 1000)\n        {\n            prozent = 3;\n        }\n        else if (netto >= 500)\n        {\n            prozent = 2;\n        }\n        else\n        {\n            prozent = 0;\n        }\n        switch (gruppe)\n        {\n            case \"S\":\n                prozent = prozent + 1;\n                break;\n            case \"G\":\n                prozent = prozent + 2;\n                break;\n            default:\n                break;\n        }\n        return prozent;\n    }\n\n    public double berechneRabatt()\n    {\n        double rabatt = netto * berechneRabattProzent() / 100;\n        return Math.round(rabatt * 100) / 100.0;\n    }\n\n    public double berechneEndbetrag()\n    {\n        return Math.round((netto - berechneRabatt()) * 100) / 100.0;\n    }\n\n    public void zeigeRatenplan(int monate)\n    {\n        double rate = Math.round(berechneEndbetrag() / monate * 100) / 100.0;\n        for (int monat = 1; monat <= monate; monat++)\n        {\n            System.out.println(\"Monat \" + monat + \": \" + rate + \" Euro\");\n        }\n    }\n}",
     "title": "Angebot.java"
    },
    {
     "t": "code",
     "code": "import java.util.Scanner;\n\npublic class AngebotsMenue\n{\n    public static void main(String[] args)\n    {\n        Scanner sc = new Scanner(System.in);\n        Angebot a = null;\n        int wahl;\n        do\n        {\n            System.out.println(\"1 = Angebot berechnen, 2 = Ratenplan, 0 = Ende\");\n            wahl = sc.nextInt();\n            switch (wahl)\n            {\n                case 1:\n                    System.out.println(\"Kunde:\");\n                    String kunde = sc.next();\n                    System.out.println(\"Nettobetrag:\");\n                    double netto = sc.nextDouble();\n                    while (netto <= 0)\n                    {\n                        System.out.println(\"Bitte einen Betrag über 0 eingeben:\");\n                        netto = sc.nextDouble();\n                    }\n                    System.out.println(\"Gruppe (N, S oder G):\");\n                    String gruppe = sc.next();\n                    a = new Angebot(kunde, netto, gruppe);\n                    System.out.println(\"Rabatt: \" + a.berechneRabattProzent() + \" % = \" + a.berechneRabatt() + \" Euro\");\n                    System.out.println(\"Endbetrag: \" + a.berechneEndbetrag() + \" Euro\");\n                    break;\n                case 2:\n                    System.out.println(\"Wie viele Monate?\");\n                    int monate = sc.nextInt();\n                    a.zeigeRatenplan(monate);\n                    break;\n                case 0:\n                    System.out.println(\"Auf Wiedersehen!\");\n                    break;\n                default:\n                    System.out.println(\"Ungültige Auswahl.\");\n            }\n        }\n        while (wahl != 0);\n    }\n}",
     "title": "AngebotsMenue.java"
    },
    {
     "t": "uml",
     "name": "Angebot",
     "attrs": [
      "- kunde : String",
      "- netto : double",
      "- gruppe : String"
     ],
     "meths": [
      "+ Angebot(kunde : String, netto : double, gruppe : String)",
      "+ berechneRabattProzent() : double",
      "+ berechneRabatt() : double",
      "+ berechneEndbetrag() : double",
      "+ zeigeRatenplan(monate : int) : void"
     ],
     "cap": "Die fertige Klasse Angebot"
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
      "Die Staffel stimmt an allen Grenzen (499.99/500, 999.99/1000, 4999.99/5000).",
      "Stammkunden bekommen +1, Großkunden +2 Prozentpunkte.",
      "Das Menü wiederholt sich, bis 0 gewählt wird; ungültige Auswahl wird gemeldet.",
      "Beträge ≤ 0 werden abgelehnt und neu abgefragt.",
      "Der Ratenplan zeigt jeden Monat die gerundete Rate."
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
   "tier": "basis",
   "title": "Testfälle mit Grenzwerten",
   "min": 10,
   "afb": "I",
   "vh": [
    4
   ],
   "x": {
    "e": "Rechnen Sie die erwarteten Werte aus. Testen Sie dann im Programm.",
    "s": "Ermitteln Sie die Sollwerte und prüfen Sie sie im Programm (Ist).",
    "f": "Ermitteln Sie Sollwerte und vergleichen Sie mit dem Ist-Ergebnis."
   },
   "items": [
    {
     "id": "a",
     "type": "trace",
     "head": [
      "netto",
      "gruppe",
      "Prozent",
      "Endbetrag"
     ],
     "rows": [
      [
       "499.99",
       "N",
       "0.0",
       "499.99"
      ],
      [
       "500.0",
       "N",
       "2.0",
       "490.0"
      ],
      [
       "4999.99",
       "N",
       "3.0",
       "4849.99"
      ],
      [
       "5000.0",
       "G",
       "7.0",
       "4650.0"
      ]
     ]
    },
    {
     "id": "b",
     "type": "open",
     "lbl": null,
     "q": "Wo weicht Ihr Programm ab?",
     "core": false
    }
   ],
   "hints": [
    "An jeder Grenze gilt „ab“, also >=."
   ],
   "solution": [
    {
     "t": "p",
     "x": "499.99/N: 0.0 · 499.99 — 500/N: 2.0 · 490.0 — 4999.99/N: 3.0 · 4849.99 — 5000/G: 7.0 · 4650.0"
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
    "e": "Frau Seidel tippt: 1, Morgenrot, -50, 1200, S, 2, 6, 0. Was zeigt das Programm?",
    "s": "Frau Seidel gibt nacheinander ein: 1, Morgenrot, −50, 1200, S, 2, 6, 0. Notieren Sie die Ausgaben des Programms.",
    "f": "Bestimmen Sie die Ausgaben für die Eingabefolge 1, Morgenrot, −50, 1200, S, 2, 6, 0."
   },
   "items": [
    {
     "id": "a",
     "type": "predict",
     "q": "Ausgaben des Programms (ohne Eingaben):",
     "lines": [
      "1 = Angebot berechnen, 2 = Ratenplan, 0 = Ende",
      "Kunde:",
      "Nettobetrag:",
      "Bitte einen Betrag über 0 eingeben:",
      "Gruppe (N, S oder G):",
      "Rabatt: 4.0 % = 48.0 Euro",
      "Endbetrag: 1152.0 Euro",
      "1 = Angebot berechnen, 2 = Ratenplan, 0 = Ende",
      "Wie viele Monate?",
      "Monat 1: 192.0 Euro",
      "Monat 2: 192.0 Euro",
      "Monat 3: 192.0 Euro",
      "Monat 4: 192.0 Euro",
      "Monat 5: 192.0 Euro",
      "Monat 6: 192.0 Euro",
      "1 = Angebot berechnen, 2 = Ratenplan, 0 = Ende",
      "Auf Wiedersehen!"
     ]
    }
   ],
   "hints": [
    "Nach −50 kommt der Hinweis.",
    "1200 € S: 4 %, Endbetrag 1152 €, Rate 192 €."
   ],
   "solution": [
    {
     "t": "out",
     "x": "1 = Angebot berechnen, 2 = Ratenplan, 0 = Ende\n> 1\nKunde:\n> Morgenrot\nNettobetrag:\n> -50\nBitte einen Betrag über 0 eingeben:\n> 1200\nGruppe (N, S oder G):\n> S\nRabatt: 4.0 % = 48.0 Euro\nEndbetrag: 1152.0 Euro\n1 = Angebot berechnen, 2 = Ratenplan, 0 = Ende\n> 2\nWie viele Monate?\n> 6\nMonat 1: 192.0 Euro\nMonat 2: 192.0 Euro\nMonat 3: 192.0 Euro\nMonat 4: 192.0 Euro\nMonat 5: 192.0 Euro\nMonat 6: 192.0 Euro\n1 = Angebot berechnen, 2 = Ratenplan, 0 = Ende\n> 0\nAuf Wiedersehen!"
    }
   ]
  },
  {
   "id": "A4",
   "nr": "4",
   "tier": "standard",
   "title": "Übergabe: den Code erklären",
   "min": 10,
   "afb": "II",
   "vh": [
    4
   ],
   "pa": true,
   "x": {
    "e": "Erklären Sie den Code mit Fachwörtern.",
    "s": "Erklären Sie Herrn Wolff und einer Kollegin die wichtigsten Stellen mit Fachbegriffen.",
    "f": "Erläutern Sie die Kontrollstrukturen fachsprachlich."
   },
   "items": [
    {
     "id": "a",
     "type": "open",
     "lbl": "a",
     "q": "Warum steht `netto >= 5000` vor `netto >= 1000`?"
    },
    {
     "id": "b",
     "type": "open",
     "lbl": "b",
     "q": "Warum ist das Menü eine do-while-Schleife und die Eingabeprüfung eine while-Schleife?"
    },
    {
     "id": "c",
     "type": "open",
     "lbl": "c",
     "q": "Wozu dient `default` im switch des Menüs?"
    }
   ],
   "hints": [
    "Erste wahre Bedingung gewinnt.",
    "Mindestens einmal oder vielleicht gar nicht?"
   ],
   "solution": [
    {
     "t": "ul",
     "items": [
      "a) Bei else if gewinnt die erste wahre Bedingung. Stünde 1000 oben, bekämen auch 6000 € nur 3 %.",
      "b) Das Menü soll mindestens einmal erscheinen (fußgesteuert). Die Prüfung soll nur laufen, wenn der Betrag ungültig ist (kopfgesteuert).",
      "c) default fängt alle Eingaben ab, die keinem Fall entsprechen, und meldet „Ungültige Auswahl.“"
     ]
    }
   ]
  },
  {
   "id": "A5",
   "nr": "5",
   "tier": "standard",
   "title": "Rückfragen von Herrn Wolff",
   "min": 6,
   "afb": "III",
   "vh": [
    5
   ],
   "x": {
    "e": "Herr Wolff fragt nach. Antworten Sie.",
    "s": "Beantworten Sie die Rückfragen von Herrn Wolff.",
    "f": "Beantworten Sie die Rückfragen begründet."
   },
   "items": [
    {
     "id": "a",
     "type": "open",
     "lbl": "a",
     "q": "„Was passiert, wenn jemand bei der Gruppe ein kleines s eintippt?“"
    },
    {
     "id": "b",
     "type": "open",
     "lbl": "b",
     "q": "„Warum stürzt das Programm ab, wenn ich gleich die 2 wähle?“"
    }
   ],
   "hints": [
    "switch vergleicht genau – auch Groß- und Kleinschreibung.",
    "Gibt es vor Fall 1 schon ein Angebot?"
   ],
   "solution": [
    {
     "t": "ul",
     "items": [
      "a) Das kleine s passt zu keinem case, es gilt default: kein Zuschlag. Abhilfe: `gruppe.toUpperCase()` oder Eingabe prüfen.",
      "b) Ohne Fall 1 ist a noch null. Abhilfe: in Fall 2 erst `if (a != null)` prüfen."
     ]
    }
   ]
  },
  {
   "id": "A6",
   "nr": "6",
   "tier": "experte",
   "title": "Änderungswunsch: Partnerkunden",
   "min": 10,
   "afb": "III",
   "vh": [
    3
   ],
   "pc": true,
   "x": {
    "e": "Neue Gruppe P (Partner): +3 Prozentpunkte. Außerdem soll Fall 2 ohne Angebot eine Meldung zeigen statt abzustürzen.",
    "s": "Herr Wolff wünscht eine neue Gruppe „P“ (Partner) mit +3 Prozentpunkten. Außerdem soll Menüpunkt 2 ohne Angebot eine Meldung zeigen, statt abzustürzen.",
    "f": "Erweitern Sie den switch um Gruppe P (+3) und sichern Sie Menüpunkt 2 gegen fehlendes Angebot ab."
   },
   "items": [
    {
     "id": "c",
     "type": "code",
     "q": "Ihre Änderungen:",
     "starter": "",
     "checks": [
      {
       "re": "case\\s+\"P\"\\s*:",
       "ok": "Fall P",
       "bad": "case \"P\":"
      },
      {
       "re": "prozent\\s*\\+\\s*3|prozent\\s*\\+=\\s*3",
       "ok": "+3 Prozentpunkte",
       "bad": "prozent = prozent + 3;"
      },
      {
       "re": "a\\s*!=\\s*null|a\\s*==\\s*null",
       "ok": "Prüfung auf null",
       "bad": "if (a != null) … else …"
      }
     ]
    }
   ],
   "hints": [
    "Neuer case vor default.",
    "if (a != null) { a.zeigeRatenplan(monate); } else { System.out.println(\"Bitte zuerst ein Angebot berechnen.\"); }"
   ],
   "solution": [
    {
     "t": "code",
     "code": "case \"P\":\n    prozent = prozent + 3;\n    break;"
    },
    {
     "t": "code",
     "code": "case 2:\n    if (a != null)\n    {\n        System.out.println(\"Wie viele Monate?\");\n        a.zeigeRatenplan(sc.nextInt());\n    }\n    else\n    {\n        System.out.println(\"Bitte zuerst ein Angebot berechnen.\");\n    }\n    break;"
    }
   ]
  }
 ],
 "quiz": [
  {
   "type": "mc",
   "q": "Welcher Testfall prüft die Grenze „ab 500“?",
   "opts": [
    "500.0 und 499.99",
    "600.0",
    "1000.0",
    "0.0"
   ],
   "a": [
    0
   ],
   "expl": "Direkt an und unter der Grenze."
  },
  {
   "type": "mc",
   "q": "Welche Schleife steuert das Menü?",
   "opts": [
    "do-while",
    "for",
    "while",
    "keine"
   ],
   "a": [
    0
   ],
   "expl": "Mindestens einmal."
  },
  {
   "type": "mc",
   "q": "Was zeigt `zeigeRatenplan(6)` bei 1152 € Endbetrag?",
   "opts": [
    "sechs Zeilen mit 192.0 Euro",
    "eine Zeile mit 1152.0",
    "sechs Zeilen mit 1152.0",
    "nichts"
   ],
   "a": [
    0
   ],
   "expl": "1152 : 6 = 192."
  }
 ],
 "reflexion": {
  "q": "Welche Rückfrage des Auftraggebers konnten Sie sicher beantworten, bei welcher haben Sie gezögert? Was arbeiten Sie bis zur nächsten Stunde nach?",
  "a": "Individuell. Erwartet wird eine konkrete Rückfrage oder ein Fachbegriff und ein konkreter Schritt zum Nacharbeiten."
 },
 "eigen": true
};
