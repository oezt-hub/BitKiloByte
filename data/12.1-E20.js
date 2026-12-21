/* 12.1-E20 (erzeugt mit tools/reihen/z2.js) */
window.CONTENT = window.CONTENT || {};
window.CONTENT["12.1-E20"] = {
 "situation": "Frau Demir möchte Fenster statt Terminal.",
 "ziel": {
  "e": "Am Ende der Stunde fragt Ihr Programm in kleinen Fenstern nach Schulung und Teilnehmerzahl.",
  "s": "Am Ende der Stunde können Sie mit JOptionPane Eingabe-, Auswahl- und Meldungsfenster einsetzen und Eingaben aus Fenstern sicher verarbeiten.",
  "f": "Am Ende der Stunde können Sie einfache grafische Dialoge mit JOptionPane implementieren, Rückgabewerte (auch null) behandeln und Terminal- und Dialogbedienung bewerten."
 },
 "ichkann": [
  "Ich kann mit `JOptionPane.showInputDialog` eine Eingabe im Fenster abfragen.",
  "Ich kann eine Auswahlliste anzeigen und das Ergebnis auswerten.",
  "Ich kann mit `showMessageDialog` ein Ergebnis anzeigen."
 ],
 "begriffe": [
  "Ausnahme",
  "Array",
  "Variable"
 ],
 "einstieg": [
  {
   "id": "a",
   "type": "mc",
   "lbl": "a",
   "q": "Was macht `Integer.parseInt(\"3\")`?",
   "opts": [
    "Es macht aus dem Text \"3\" die Zahl 3.",
    "Es gibt 3 aus.",
    "Es wirft immer eine Ausnahme."
   ],
   "a": [
    0
   ]
  },
  {
   "id": "b",
   "type": "open",
   "lbl": "b",
   "q": "Warum ist ein Terminal für Frau Demirs Kundenbetreuerinnen unpraktisch?"
  }
 ],
 "einstiegLsg": [
  {
   "t": "ul",
   "items": [
    "a) Es macht aus dem Text die Zahl 3.",
    "b) Das Terminal wirkt technisch, man sieht nicht, was erwartet wird, und Tippfehler bei Kursnamen sind leicht."
   ]
  }
 ],
 "info": [
  {
   "title": "Fenster mit JOptionPane",
   "blocks": [
    {
     "t": "code",
     "code": "import javax.swing.JOptionPane;\n…\nString eingabe = JOptionPane.showInputDialog(\"Wie viele Teilnehmende?\");\nJOptionPane.showMessageDialog(null, \"Danke für Ihre Buchung!\");"
    },
    {
     "t": "table",
     "head": [
      "**Methode**",
      "**zeigt**",
      "**liefert**"
     ],
     "rows": [
      [
       "`showInputDialog(text)`",
       "Fenster mit Eingabefeld",
       "den eingegebenen Text (oder null bei Abbrechen)"
      ],
      [
       "`showMessageDialog(null, text)`",
       "Fenster mit Meldung und OK",
       "nichts"
      ],
      [
       "`showInputDialog(…, liste, start)`",
       "Fenster mit Auswahlliste",
       "den gewählten Eintrag (oder null)"
      ]
     ]
    },
    {
     "t": "box",
     "kind": "achtung",
     "x": {
      "e": "Ein Fenster gibt immer **Text** zurück. Für Zahlen braucht man `Integer.parseInt` – und try/catch.",
      "s": "`showInputDialog` liefert immer einen **Text**. Für Zahlen braucht man `Integer.parseInt` – und damit wieder try/catch. Drückt jemand „Abbrechen“, kommt `null` zurück.",
      "f": "Rückgabewerte sind Strings (oder null bei Abbruch); numerische Eingaben erfordern Konvertierung und Ausnahmebehandlung."
     }
    }
   ]
  },
  {
   "title": "Eine Auswahlliste statt Tippen",
   "blocks": [
    {
     "t": "code",
     "code": "String[] kurse = {\"Excel Grundlagen\", \"Kassensystem Start\", \"Datenschutz kompakt\"};\nString kurs = (String) JOptionPane.showInputDialog(null, \"Welche Schulung?\", \"Schulungsbuchung\",\n        JOptionPane.QUESTION_MESSAGE, null, kurse, kurse[0]);"
    },
    {
     "t": "ul",
     "items": [
      {
       "e": "Die Einträge stehen in einem Array. Das Fenster zeigt sie als Liste.",
       "s": "Die Einträge kommen aus einem String-Array; das Fenster zeigt sie als aufklappbare Liste. So kann sich niemand beim Kursnamen vertippen.",
       "f": "Die Auswahlwerte werden als Array übergeben; Tippfehler sind ausgeschlossen."
      },
      {
       "e": "`(String)` vorne heißt: Das Ergebnis ist ein Text.",
       "s": "`(String)` vor dem Aufruf wandelt das Ergebnis in einen Text um (Typumwandlung).",
       "f": "Der Cast `(String)` ist nötig, da die Methode Object liefert."
      }
     ]
    }
   ]
  },
  {
   "title": "Das Buchungsfenster",
   "blocks": [
    {
     "t": "code",
     "code": "import javax.swing.JOptionPane;\n\npublic class BuchungsFenster\n{\n    public static void main(String[] args)\n    {\n        String[] kurse = {\"Excel Grundlagen\", \"Kassensystem Start\", \"Datenschutz kompakt\"};\n        double[] preise = {340.0, 680.0, 190.0};\n        String kurs = (String) JOptionPane.showInputDialog(null, \"Welche Schulung?\", \"Schulungsbuchung\",\n                JOptionPane.QUESTION_MESSAGE, null, kurse, kurse[0]);\n        if (kurs == null)\n        {\n            return;   // Abbrechen gedrückt\n        }\n        int nr = 0;\n        for (int i = 0; i < kurse.length; i++)\n        {\n            if (kurse[i].equals(kurs))\n            {\n                nr = i;\n            }\n        }\n        String eingabe = JOptionPane.showInputDialog(\"Wie viele Teilnehmende?\");\n        try\n        {\n            int teilnehmer = Integer.parseInt(eingabe);\n            JOptionPane.showMessageDialog(null, kurs + \": \" + teilnehmer + \" Personen, \" + teilnehmer * preise[nr] + \" Euro\");\n        }\n        catch (NumberFormatException e)\n        {\n            JOptionPane.showMessageDialog(null, \"Bitte eine ganze Zahl eingeben.\");\n        }\n    }\n}",
     "title": "BuchungsFenster.java"
    },
    {
     "t": "p",
     "x": {
      "e": "Das Programm sucht im Array, welcher Kurs gewählt wurde. Mit derselben Nummer findet es den Preis.",
      "s": "Das Programm sucht die Position des gewählten Kurses im Array `kurse`; unter derselben Position steht in `preise` der Preis.",
      "f": "Zwei parallele Arrays verknüpfen Kurs und Preis über den Index."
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
   "title": "Welches Fenster?",
   "min": 4,
   "afb": "I",
   "vh": [
    1
   ],
   "x": {
    "e": "Welche Methode passt?",
    "s": "Welche Methode passt jeweils?",
    "f": "Ordnen Sie die Methode zu."
   },
   "items": [
    {
     "id": "a",
     "type": "mc",
     "lbl": "a",
     "q": "Die Kundin soll eine Zahl eintippen.",
     "opts": [
      "showInputDialog(text)",
      "showMessageDialog(null, text)"
     ],
     "a": [
      0
     ]
    },
    {
     "id": "b",
     "type": "mc",
     "lbl": "b",
     "q": "Der Gesamtpreis soll angezeigt werden.",
     "opts": [
      "showInputDialog(text)",
      "showMessageDialog(null, text)"
     ],
     "a": [
      1
     ]
    },
    {
     "id": "c",
     "type": "mc",
     "lbl": "c",
     "q": "Was kommt bei „Abbrechen“ zurück?",
     "opts": [
      "null",
      "0",
      "\"\""
     ],
     "a": [
      0
     ]
    }
   ],
   "solution": [
    {
     "t": "p",
     "x": "a) showInputDialog b) showMessageDialog c) null"
    }
   ],
   "tips": [
    "Soll jemand etwas eintippen oder nur etwas lesen?",
    "showInputDialog: Fenster mit Eingabefeld, liefert Text. showMessageDialog: Fenster mit Meldung und OK-Knopf.",
    "a) Eintippen: showInputDialog. b) Anzeigen: showMessageDialog. Und c)? Bei „Abbrechen“ gibt es keinen Text."
   ]
  },
  {
   "id": "A2",
   "nr": "2",
   "tier": "basis",
   "title": "Das erste Fenster",
   "min": 8,
   "afb": "I",
   "vh": [
    3
   ],
   "pc": true,
   "produkt": true,
   "x": {
    "e": "Schreiben Sie ein Programm `Begruessung`. Es fragt im Fenster nach dem Namen und zeigt „Willkommen, …!“.",
    "s": "Schreiben Sie das Programm `Begruessung`: Ein Eingabefenster fragt nach dem Namen, ein Meldungsfenster zeigt „Willkommen bei wheresoft, …!“.",
    "f": "Implementieren Sie Ein- und Ausgabe über Dialogfenster."
   },
   "items": [
    {
     "id": "c",
     "type": "code",
     "q": "Ihr Programm:",
     "starter": "",
     "checks": [
      {
       "re": "import\\s+javax\\.swing\\.JOptionPane\\s*;",
       "ok": "import",
       "bad": "import javax.swing.JOptionPane;",
       "tip": {
        "e": "Der import für die Fenster fehlt. Er steht ganz oben, vor der Klasse.",
        "s": "Der import für die Fenster fehlt. Die import-Zeile steht ganz oben, vor der Klasse."
       }
      },
      {
       "re": "showInputDialog\\s*\\(",
       "ok": "Eingabefenster",
       "bad": "JOptionPane.showInputDialog(\"Ihr Name?\")",
       "tip": {
        "e": "Das Fenster, das nach dem Namen fragt, fehlt noch.",
        "s": "Das Eingabefenster, das nach dem Namen fragt, fehlt noch."
       }
      },
      {
       "re": "showMessageDialog\\s*\\(\\s*null",
       "ok": "Meldungsfenster",
       "bad": "JOptionPane.showMessageDialog(null, …)",
       "tip": {
        "e": "Das Fenster mit der Begrüßung fehlt oder stimmt nicht. Der erste Wert in der Klammer ist null.",
        "s": "Das Meldungsfenster mit der Begrüßung fehlt oder passt nicht. Der erste Wert in der Klammer ist null."
       }
      }
     ]
    }
   ],
   "solution": [
    {
     "t": "code",
     "code": "import javax.swing.JOptionPane;\n\npublic class Begruessung\n{\n    public static void main(String[] args)\n    {\n        String name = JOptionPane.showInputDialog(\"Ihr Name?\");\n        JOptionPane.showMessageDialog(null, \"Willkommen bei wheresoft, \" + name + \"!\");\n    }\n}"
    }
   ],
   "tips": [
    "Zwei Fenster: erst eins mit Eingabefeld, dann eins mit Meldung. Denken Sie an den Import.",
    [
     {
      "t": "p",
      "x": "Das Gerüst:"
     },
     {
      "t": "code",
      "code": "import ___;\n\npublic class Begruessung\n{\n    public static void main(String[] args)\n    {\n        String name = JOptionPane.___(\"Ihr Name?\");\n        JOptionPane.___(null, \"Willkommen bei wheresoft, \" + name + \"!\");\n    }\n}"
     }
    ],
    [
     {
      "t": "p",
      "x": "Fast fertig. Es fehlt nur das Meldungsfenster:"
     },
     {
      "t": "code",
      "code": "import javax.swing.JOptionPane;\n\npublic class Begruessung\n{\n    public static void main(String[] args)\n    {\n        String name = JOptionPane.showInputDialog(\"Ihr Name?\");\n        ___   // Meldung: Willkommen bei wheresoft, …!\n    }\n}"
     }
    ]
   ]
  },
  {
   "id": "A3",
   "nr": "3",
   "tier": "basis",
   "title": "Das Buchungsfenster",
   "min": 12,
   "afb": "I",
   "vh": [
    3
   ],
   "pc": true,
   "produkt": true,
   "kurz45": {
    "min": 8,
    "starter": "import javax.swing.JOptionPane;\n\npublic class BuchungsFenster\n{\n    public static void main(String[] args)\n    {\n        String[] kurse = {\"Excel Grundlagen\", \"Kassensystem Start\", \"Datenschutz kompakt\"};\n        double[] preise = {340.0, 680.0, 190.0};\n        String kurs = (String) JOptionPane.showInputDialog(null, \"Welche Schulung?\", \"Schulungsbuchung\",\n                JOptionPane.QUESTION_MESSAGE, null, kurse, kurse[0]);\n        if (kurs == null)\n        {\n            return;   // Abbrechen gedrückt\n        }\n        int nr = 0;\n        // Ergänzen: Schleife, die die Nummer nr des gewählten Kurses sucht\n\n        String eingabe = JOptionPane.showInputDialog(\"Wie viele Teilnehmende?\");\n        // Ergänzen: Zahl umwandeln und Preis anzeigen,\n        // bei falscher Eingabe „Bitte eine ganze Zahl eingeben.“ zeigen\n    }\n}"
   },
   "x": {
    "e": "Schreiben Sie BuchungsFenster aus der Information. Testen Sie: Kassensystem Start, 2 Personen.",
    "s": "Schreiben Sie `BuchungsFenster` aus der Information und testen Sie: Kassensystem Start, 2 Teilnehmende – und einmal mit „zwei“.",
    "f": "Implementieren Sie das Buchungsfenster und testen Sie gültige und ungültige Eingaben."
   },
   "items": [
    {
     "id": "c",
     "type": "code",
     "q": "Ihr Programm:",
     "starter": "",
     "checks": [
      {
       "re": "showInputDialog\\s*\\([^;]*kurse",
       "ok": "Auswahlliste mit kurse",
       "bad": "showInputDialog(…, kurse, kurse[0])",
       "tip": {
        "e": "Das Fenster zeigt die Kurse noch nicht als Liste zum Auswählen. Geben Sie dem Fenster das Array kurse mit.",
        "s": "Das Eingabefenster zeigt die Kurse noch nicht als Auswahlliste. Geben Sie ihm das Array kurse mit."
       }
      },
      {
       "re": "equals\\s*\\(\\s*kurs\\s*\\)",
       "ok": "gewählten Kurs gesucht",
       "bad": "kurse[i].equals(kurs)",
       "tip": {
        "e": "Der gewählte Kurs wird noch nicht im Array gesucht. Vergleichen Sie jeden Eintrag mit der Auswahl. Bei Texten nehmen Sie equals.",
        "s": "Der gewählte Kurs wird noch nicht im Array gesucht. Vergleichen Sie jeden Eintrag mit der Auswahl, bei Texten mit equals."
       }
      },
      {
       "re": "catch\\s*\\(\\s*NumberFormatException",
       "ok": "Eingabefehler abgefangen",
       "bad": "catch (NumberFormatException e)",
       "tip": {
        "e": "Ein Tippfehler bei der Teilnehmerzahl wird noch nicht abgefangen.",
        "s": "Ein Eingabefehler bei der Teilnehmerzahl wird noch nicht abgefangen. Gehen Sie vor wie in E19."
       }
      }
     ]
    },
    {
     "id": "b",
     "type": "field",
     "lbl": "b",
     "q": "Welcher Betrag erscheint bei Kassensystem Start und 2 Personen?",
     "num": 1360
    }
   ],
   "solution": [
    {
     "t": "code",
     "code": "import javax.swing.JOptionPane;\n\npublic class BuchungsFenster\n{\n    public static void main(String[] args)\n    {\n        String[] kurse = {\"Excel Grundlagen\", \"Kassensystem Start\", \"Datenschutz kompakt\"};\n        double[] preise = {340.0, 680.0, 190.0};\n        String kurs = (String) JOptionPane.showInputDialog(null, \"Welche Schulung?\", \"Schulungsbuchung\",\n                JOptionPane.QUESTION_MESSAGE, null, kurse, kurse[0]);\n        if (kurs == null)\n        {\n            return;   // Abbrechen gedrückt\n        }\n        int nr = 0;\n        for (int i = 0; i < kurse.length; i++)\n        {\n            if (kurse[i].equals(kurs))\n            {\n                nr = i;\n            }\n        }\n        String eingabe = JOptionPane.showInputDialog(\"Wie viele Teilnehmende?\");\n        try\n        {\n            int teilnehmer = Integer.parseInt(eingabe);\n            JOptionPane.showMessageDialog(null, kurs + \": \" + teilnehmer + \" Personen, \" + teilnehmer * preise[nr] + \" Euro\");\n        }\n        catch (NumberFormatException e)\n        {\n            JOptionPane.showMessageDialog(null, \"Bitte eine ganze Zahl eingeben.\");\n        }\n    }\n}",
     "title": "BuchungsFenster.java"
    }
   ],
   "tips": [
    "Übernehmen Sie das Programm aus der Information. Testen Sie erst mit einer Zahl, dann mit „zwei“.",
    "Das Programm sucht die Stelle des gewählten Kurses in `kurse` und nimmt den Preis an derselben Stelle aus `preise`. Kassensystem Start steht an Stelle 1.",
    "Der Preis für Kassensystem Start ist 680.0. Rechnen Sie teilnehmer · preise[nr] für 2 Teilnehmende."
   ]
  },
  {
   "id": "A4",
   "nr": "4",
   "tier": "standard",
   "title": "Abbrechen gedrückt",
   "min": 6,
   "afb": "II",
   "vh": [
    1,
    4
   ],
   "x": {
    "e": "Was passiert, wenn man im zweiten Fenster „Abbrechen“ drückt?",
    "s": "Untersuchen Sie: Was passiert, wenn im Fenster „Wie viele Teilnehmende?“ jemand „Abbrechen“ drückt?",
    "f": "Analysieren Sie das Verhalten bei Abbruch des zweiten Dialogs."
   },
   "items": [
    {
     "id": "a",
     "type": "mc",
     "lbl": "a",
     "q": "`Integer.parseInt(null)` …",
     "opts": [
      "wirft eine NumberFormatException",
      "liefert 0",
      "liefert null"
     ],
     "a": [
      0
     ]
    },
    {
     "id": "b",
     "type": "open",
     "lbl": "b",
     "q": "Wie sollte das Programm reagieren? Schreiben Sie die Ergänzung."
    }
   ],
   "solution": [
    {
     "t": "p",
     "x": "a) NumberFormatException – die Meldung „Bitte eine ganze Zahl eingeben“ passt aber nicht. b) Vorher prüfen:"
    },
    {
     "t": "code",
     "code": "if (eingabe == null)\n{\n    JOptionPane.showMessageDialog(null, \"Buchung abgebrochen.\");\n    return;\n}"
    }
   ],
   "tips": [
    "Was liefert showInputDialog bei „Abbrechen“? Und was macht parseInt damit?",
    "Bei „Abbrechen“ kommt null zurück. `parseInt(null)` wirft eine NumberFormatException – die Meldung „Bitte eine ganze Zahl“ passt dann aber nicht. Prüfen Sie deshalb vorher.",
    [
     {
      "t": "p",
      "x": "Fast fertig. Es fehlt nur die Bedingung:"
     },
     {
      "t": "code",
      "code": "if (___)\n{\n    JOptionPane.showMessageDialog(null, \"Buchung abgebrochen.\");\n    return;\n}\nint teilnehmer = Integer.parseInt(eingabe);"
     }
    ]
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
      "import java.swing.JOptionPane;",
      "int teilnehmer = JOptionPane.showInputDialog(\"Wie viele?\");",
      "JOptionPane.showMessageDialog(\"Danke!\");",
      "if (kurs == \"Excel Grundlagen\") { … }"
     ],
     "errors": {
      "1": "javax.swing",
      "2": "liefert Text: String eingabe = …; dann Integer.parseInt",
      "3": "erstes Argument null: showMessageDialog(null, \"Danke!\")",
      "4": "Texte mit equals vergleichen"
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
      "Zeile 1: `import javax.swing.JOptionPane;`",
      "Zeile 2: `String eingabe = …; int teilnehmer = Integer.parseInt(eingabe);`",
      "Zeile 3: `showMessageDialog(null, \"Danke!\")`",
      "Zeile 4: `kurs.equals(\"Excel Grundlagen\")`"
     ]
    }
   ],
   "tips": [
    "Prüfen Sie den Import, den Rückgabetyp von showInputDialog, die Werte in den Klammern von showMessageDialog und den Textvergleich.",
    "Achten Sie auf den Paketnamen, auf den Datentyp der Eingabe, auf das erste Argument und auf das ==.",
    "Zeile 1: `javax.swing`. Zeile 2: showInputDialog liefert einen String – erst speichern, dann parseInt. Zeile 3: Das erste Argument ist null. Und Zeile 4: Wie vergleicht man Texte?"
   ]
  },
  {
   "id": "A6",
   "nr": "6",
   "tier": "standard",
   "title": "Bestätigen vor dem Buchen",
   "min": 10,
   "afb": "II",
   "vh": [
    3
   ],
   "pc": true,
   "produkt": true,
   "x": {
    "e": "Vor der Buchung soll ein Fenster fragen: „Jetzt verbindlich buchen?“ mit Ja und Nein.",
    "s": "Ergänzen Sie vor der Erfolgsmeldung ein Bestätigungsfenster mit `JOptionPane.showConfirmDialog`. Nur bei „Ja“ erscheint die Buchungsbestätigung.",
    "f": "Ergänzen Sie einen Bestätigungsdialog (showConfirmDialog) und werten Sie das Ergebnis aus."
   },
   "items": [
    {
     "id": "c",
     "type": "code",
     "q": "Ihre Ergänzung:",
     "starter": "",
     "checks": [
      {
       "re": "showConfirmDialog\\s*\\(",
       "ok": "Bestätigungsfenster",
       "bad": "int antwort = JOptionPane.showConfirmDialog(null, \"Jetzt verbindlich buchen?\");",
       "tip": {
        "e": "Das Fenster zum Bestätigen fehlt. Es fragt vor der Erfolgsmeldung: Jetzt verbindlich buchen?",
        "s": "Das Bestätigungsfenster fehlt. Es fragt vor der Erfolgsmeldung, ob verbindlich gebucht werden soll, und liefert die Antwort als Zahl."
       }
      },
      {
       "re": "YES_OPTION",
       "ok": "Ja-Antwort geprüft",
       "bad": "if (antwort == JOptionPane.YES_OPTION)",
       "tip": {
        "e": "Die Antwort wird noch nicht geprüft. Vergleichen Sie sie mit dem Wert für „Ja“ aus JOptionPane.",
        "s": "Die Antwort wird noch nicht geprüft. Vergleichen Sie sie mit der Konstanten für „Ja“ aus JOptionPane."
       }
      }
     ]
    }
   ],
   "solution": [
    {
     "t": "code",
     "code": "int antwort = JOptionPane.showConfirmDialog(null, \"Jetzt verbindlich buchen?\");\nif (antwort == JOptionPane.YES_OPTION)\n{\n    JOptionPane.showMessageDialog(null, \"Gebucht: \" + kurs + \", \" + teilnehmer + \" Personen.\");\n}\nelse\n{\n    JOptionPane.showMessageDialog(null, \"Nicht gebucht.\");\n}"
    }
   ],
   "tips": [
    "Vor der Erfolgsmeldung fragt ein Fenster „Ja oder Nein?“. Nur bei „Ja“ folgt die Bestätigung.",
    [
     {
      "t": "p",
      "x": "Das Gerüst:"
     },
     {
      "t": "code",
      "code": "int antwort = JOptionPane.showConfirmDialog(null, ___);\nif (___)\n{\n    JOptionPane.showMessageDialog(null, \"Gebucht: \" + kurs + \", \" + teilnehmer + \" Personen.\");\n}\nelse\n{\n    ___\n}"
     }
    ],
    [
     {
      "t": "p",
      "x": "Fast fertig. Es fehlt nur die Bedingung:"
     },
     {
      "t": "code",
      "code": "int antwort = JOptionPane.showConfirmDialog(null, \"Jetzt verbindlich buchen?\");\nif (___)   // „Ja“ gedrückt\n{\n    JOptionPane.showMessageDialog(null, \"Gebucht: \" + kurs + \", \" + teilnehmer + \" Personen.\");\n}\nelse\n{\n    JOptionPane.showMessageDialog(null, \"Nicht gebucht.\");\n}"
     }
    ]
   ]
  },
  {
   "id": "A7",
   "nr": "7",
   "tier": "experte",
   "title": "Terminal oder Fenster?",
   "min": 6,
   "afb": "III",
   "vh": [
    5
   ],
   "x": {
    "e": "Was ist besser für Frau Demirs Team? Nennen Sie Vor- und Nachteile.",
    "s": "Bewerten Sie Terminal- und Fensterbedienung für Frau Demirs Team (je zwei Argumente).",
    "f": "Bewerten Sie beide Bedienkonzepte nach Benutzerfreundlichkeit und Fehlerrobustheit."
   },
   "items": [
    {
     "id": "a",
     "type": "open",
     "lbl": null,
     "q": "Ihre Bewertung:"
    }
   ],
   "solution": [
    {
     "t": "p",
     "x": "Fenster: vertraut, Auswahlliste verhindert Tippfehler, Abbrechen möglich. Terminal: schneller für Geübte, einfacher zu programmieren und zu testen. Für das Team ist das Fenster besser."
    }
   ],
   "tips": [
    "Denken Sie an Tippfehler, Übersicht und Geschwindigkeit – für Frau Demirs Team und für die Entwicklung.",
    "Fenster: vertraut, Auswahllisten verhindern Tippfehler. Terminal: schnell für Geübte, leicht zu testen. Finden Sie für jede Seite ein weiteres Argument.",
    "Fenster: vertraut, Auswahlliste gegen Tippfehler, Abbrechen möglich. Terminal: schneller für Geübte, einfacher zu programmieren. Bewerten Sie jetzt: Was passt besser zu Frau Demirs Team?"
   ]
  }
 ],
 "quiz": [
  {
   "type": "mc",
   "q": "Was liefert `showInputDialog`?",
   "opts": [
    "einen Text (oder null)",
    "eine Zahl",
    "true oder false",
    "nichts"
   ],
   "a": [
    0
   ],
   "expl": "Immer String."
  },
  {
   "type": "mc",
   "q": "Wie zeigt man eine Meldung?",
   "opts": [
    "JOptionPane.showMessageDialog(null, text)",
    "System.out.println(text)",
    "JOptionPane.showInputDialog(text)",
    "JOptionPane.print(text)"
   ],
   "a": [
    0
   ],
   "expl": "Meldungsfenster."
  },
  {
   "type": "mc",
   "q": "Warum eine Auswahlliste für den Kurs?",
   "opts": [
    "Niemand kann sich beim Kursnamen vertippen.",
    "Sie ist schneller programmiert.",
    "Weil Texte verboten sind.",
    "Damit null nie vorkommt."
   ],
   "a": [
    0
   ],
   "expl": "Fehler vermeiden."
  }
 ],
 "reflexion": {
  "q": "Welche Fehlerquelle beseitigt die Auswahlliste, welche bleibt?",
  "a": "Tippfehler beim Kursnamen sind weg. Bei der Teilnehmerzahl kann man sich weiterhin vertippen – dort braucht man try/catch."
 },
 "eigen": true,
 "bild": {
  "id": "IMG-12.1-E20-01",
  "alt": "Ein großer Bildschirm mit einem schlichten Programmfenster: ein Eingabefeld, eine aufgeklappte Auswahlliste und eine Schaltfläche (alles ohne Schrift).",
  "prompt": "Flache Vektor-Illustration im freundlichen Lehrbuchstil, Pastellfarben (Gelb #FFF1A8, Hellblau #CFE3FF, Mintgrün #D3F2D9, Rosa #FFD6E2) mit Akzenten in Dunkelblau #2B3A8F, klare dunkle Konturen, leicht verspielt, heller Hintergrund (#FBFAF6). Ort: das helle Büro der wheresoft GmbH, eines kleinen Softwarehauses. Personen jugendlich bis jung erwachsen, divers, freundlich. Motiv: Ein großer Bildschirm mit einem schlichten Programmfenster: ein Eingabefeld, eine aufgeklappte Auswahlliste und eine Schaltfläche (alles ohne Schrift). Eine Buchhalterin klickt zufrieden mit der Maus. Kein Text, keine Buchstaben, keine Ziffern, keine Logos im Bild.",
  "format": "16:9, mindestens 1600 × 900 Pixel"
 }
};
