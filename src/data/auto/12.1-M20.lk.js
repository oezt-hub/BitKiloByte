window.LEHRKRAFT = window.LEHRKRAFT || {};
window.LEHRKRAFT["12.1-M20"] = {
"auto": true,
"ablauf": [
{
"l": "Wiederholungseinstieg",
"m": 10,
"so": "Einzelarbeit / Partnerarbeit",
"x": ""
},
{
"l": "Information",
"m": 30,
"so": "Plenum",
"x": "Den Dialogrechner starten, auch mit einer falschen Eingabe. Dann das Rabattfenster per Rechtsklick erzeugen. Gemeinsam am Code die Bausteine suchen: Wo wird das Textfeld erzeugt? Wo kommt es ins Fenster? Was passiert beim Klick?"
},
{
"l": "Arbeitsphase",
"m": 35,
"so": "Einzelarbeit / Partnerarbeit",
"x": "Aufgabe 1 und Aufgabe 3 auf Papier, Aufgaben 2, 4 und 5 am Rechner, Aufgabe 6 auf Papier."
},
{
"l": "Sicherung und Reflexion",
"m": 15,
"so": "Plenum",
"x": "Aufgabe 6 vorlesen lassen. Vergleich Terminalfenster und Fenster."
}
],
"qa": [],
"pool": [
{
"id": "12.1-M20-A1",
"afb": "I",
"p": 5,
"type": "open",
"q": "**Bausteine zuordnen**. Welcher Baustein passt? Schreiben Sie den Klassennamen auf.\na) Die Benutzerin tippt einen Rechnungsbetrag ein:\nb) Das Programm zeigt den Text „Rabatt:“ an:\nc) Die Benutzerin wählt zwischen Firmenkunde und Privatkunde:\nd) Die Benutzerin klickt auf „Berechnen“:\ne) Eine Meldung erscheint in einem eigenen kleinen Fenster:",
"loesung": "a) JTextField b) JLabel c) JComboBox d) JButton e) JOptionPane",
"eh": [
{
"p": 1,
"x": "a) JTextField"
},
{
"p": 1,
"x": "b) JLabel"
},
{
"p": 1,
"x": "c) JComboBox"
},
{
"p": 1,
"x": "d) JButton"
},
{
"p": 1,
"x": "e) JOptionPane"
}
],
"space": 190,
"auto": true
},
{
"id": "12.1-M20-A2",
"afb": "I",
"p": 5,
"type": "open",
"q": "**Der Dialogrechner**. Tippen Sie die Klasse Dialogrechner in BlueJ ein und starten Sie die main-Methode.\na) Eingabe 200.0 – Meldung:\nb) Eingabe abc – Meldung:",
"loesung": "a) Bruttobetrag: 238.0 Euro b) Bitte eine Zahl mit Punkt eingeben. Die Rechnung zur Kontrolle:",
"eh": [
{
"p": 1,
"x": "a) Bruttobetrag: 238.0 Euro"
},
{
"p": 4,
"x": "b) Bitte eine Zahl mit Punkt eingeben. Die Rechnung zur Kontrolle:"
}
],
"space": 100,
"auto": true,
"lcode": "System.out.println(\"Bruttobetrag: \" + 200.0 * 1.19 + \" Euro\");"
},
{
"id": "12.1-M20-A3",
"afb": "I",
"p": 3,
"type": "open",
"q": "**Den Code des Fensters lesen**. Beantworten Sie die Fragen zur Klasse Rabattfenster.\na) Welche drei Bausteine sind als Attribute gespeichert?\nb) Welche Einträge enthält die Auswahlliste?\nc) Welche Zeile sorgt dafür, dass beim Klick etwas passiert? Schreiben Sie sie ab.",
"loesung": "a) betragFeld (ein JTextField), kundenartAuswahl (eine JComboBox) und ergebnisLabel (ein JLabel). b) Firmenkunde und Privatkunde. c) `berechnenButton.addActionListener(e -> this.berechne());`",
"eh": [
{
"p": 1,
"x": "a) betragFeld (ein JTextField), kundenartAuswahl (eine JComboBox) und ergebnisLabel (ein JLabel)."
},
{
"p": 1,
"x": "b) Firmenkunde und Privatkunde."
},
{
"p": 1,
"x": "c) berechnenButton.addActionListener(e -> this.berechne())"
}
],
"space": 130,
"auto": true
},
{
"id": "12.1-M20-A4",
"afb": "II",
"p": 3,
"type": "open",
"q": "**Das Fenster testen**. Tippen Sie die Klasse Rabattfenster ein (oder öffnen Sie das Projekt, das Ihre Lehrkraft bereitstellt) und erzeugen Sie ein Objekt. Testen Sie und notieren Sie die Anzeige im Feld Rabatt.\na) Betrag 1000.0, Firmenkunde:\nb) Betrag 1000.0, Privatkunde:\nc) Betrag leer gelassen, Firmenkunde:",
"loesung": "a) 50.0 Euro b) 20.0 Euro c) Bitte eine Zahl eingeben! Erklärung zu c): Ein leeres Textfeld liefert den leeren Text. Er lässt sich nicht in eine Zahl umwandeln. Die NumberFormatException wird im catch-Block aufgefangen. Die Rechnungen zur Kontrolle:",
"eh": [
{
"p": 1,
"x": "a) 50.0 Euro"
},
{
"p": 1,
"x": "b) 20.0 Euro"
},
{
"p": 1,
"x": "c) : Ein leeres Textfeld liefert den leeren Text. Er lässt sich nicht in eine Zahl umwandeln. Die NumberFormatException wird im catch-Block aufgefangen. Die Rechnungen zur Kontrolle:"
}
],
"space": 130,
"auto": true,
"lcode": "System.out.println(1000.0 * 0.05 + \" Euro\");\nSystem.out.println(1000.0 * 0.02 + \" Euro\");\ntry {\n    double betrag = Double.parseDouble(\"\");\n} catch (NumberFormatException e) {\n    System.out.println(\"Bitte eine Zahl eingeben!\");\n}"
},
{
"id": "12.1-M20-A5",
"afb": "II",
"p": 1,
"type": "open",
"q": "**Eine dritte Kundenart**. Behörden erhalten 3 Prozent Rabatt. Erweitern Sie das Fenster: Die Auswahlliste bekommt den Eintrag „Behörde“, die Methode berechne() einen dritten Weg. Welche zwei Stellen im Code müssen Sie ändern?",
"loesung": "Zwei Stellen ändern sich. Erstens im Konstruktor: Die Auswahlliste bekommt mit `this.kundenartAuswahl.addItem(\"Behörde\");` einen dritten Eintrag. Zweitens in der Methode berechne(): Aus der Auswahl mit zwei Wegen wird eine Mehrfachauswahl mit drei Wegen. Beide Stellen sind in der Lösung zu Aufgabe 7 mit einem Kommentar markiert.",
"eh": [
{
"p": 1,
"x": "vollständig und fachlich richtig (siehe Lösung)"
}
],
"space": 70,
"auto": true
},
{
"id": "12.1-M20-A6",
"afb": "II",
"p": 1,
"type": "open",
"q": "**Den Ablauf beschreiben**. Beschreiben Sie in vier bis fünf Schritten, was vom Klick auf „Berechnen“ bis zur Anzeige des Ergebnisses geschieht.",
"loesung": "**1.** Der Klick auf die Schaltfläche ist ein Ereignis. Wegen der Zeile mit addActionListener wird die Methode berechne() aufgerufen. **2.** berechne() liest mit getText() den Text aus dem Textfeld und wandelt ihn mit Double.parseDouble in eine Zahl um. **3.** berechne() liest mit getSelectedItem() den gewählten Eintrag der Auswahlliste. **4.** Eine Auswahl berechnet je nach Kundenart den Rabatt. **5.** Mit setText(…) wird das Ergebnis in das Bezeichnungsfeld geschrieben. War die Eingabe keine Zahl, springt das Programm in den catch-Block und zeigt den Hinweis „Bitte eine Zahl eingeben!“.",
"eh": [
{
"p": 1,
"x": "vollständig und fachlich richtig (siehe Lösung)"
}
],
"space": 70,
"auto": true
},
{
"id": "12.1-M20-A7",
"afb": "III",
"p": 4,
"type": "open",
"q": "**Den Zahlbetrag anzeigen**. Erweitern Sie das Fenster um eine weitere Zeile: links der Text „Zahlbetrag:“, rechts ein zweites Bezeichnungsfeld, das nach dem Klick den Betrag abzüglich Rabatt zeigt. Tipp: Das Raster braucht dann 5 Zeilen. Die Schaltfläche bleibt der letzte Baustein.\nIhr Code (testen Sie ihn danach in BlueJ):",
"loesung": "Das Fenster mit dritter Kundenart (Aufgabe 5) und Zahlbetrag (Aufgabe 7). Erklärung: Die Bausteine werden zeilenweise von links nach rechts in das Raster gelegt. Die beiden neuen Bausteine stehen deshalb vor der Schaltfläche. Test: Betrag 1000.0 und Behörde ergeben den Rabatt 30.0 Euro und den Zahlbetrag 970.0 Euro.",
"eh": [
{
"p": 4,
"x": "vollständig und fachlich richtig (siehe Lösung)"
}
],
"space": 70,
"auto": true,
"lcode": "import java.awt.GridLayout;\nimport javax.swing.JButton;\nimport javax.swing.JComboBox;\nimport javax.swing.JFrame;\nimport javax.swing.JLabel;\nimport javax.swing.JTextField;\n\npublic class Rabattfenster extends JFrame {\n    private JTextField betragFeld;\n    private JComboBox<String> kundenartAuswahl;\n    private JLabel ergebnisLabel;\n    private JLabel zahlbetragLabel;                         // Aufgabe 7\n\n    public Rabattfenster() {\n        this.setTitle(\"wheresoft Rabattrechner\");\n        this.setSize(380, 220);\n        this.setLayout(new GridLayout(5, 2));               // Aufgabe 7: 5 Zeilen\n        this.setDefaultCloseOperation(JFrame.DISPOSE_ON_CLOSE);\n\n        this.betragFeld = new JTextField();\n        this.kundenartAuswahl = new JComboBox<String>();\n        this.kundenartAuswahl.addItem(\"Firmenkunde\");\n        this.kundenartAuswahl.addItem(\"Privatkunde\");\n        this.kundenartAuswahl.addItem(\"Behörde\");           // Aufgabe 5\n        this.ergebnisLabel = new JLabel(\"noch nichts berechnet\");\n        this.zahlbetragLabel = new JLabel(\"\");              // Aufgabe 7\n        JButton berechnenButton = new JButton(\"Berechnen\");\n\n        this.add(new JLabel(\"Rechnungsbetrag:\"));\n        this.add(this.betragFeld);\n        this.add(new JLabel(\"Kundenart:\"));\n        this.add(this.kundenartAuswahl);\n        this.add(new JLabel(\"Rabatt:\"));\n        this.add(this.ergebnisLabel);\n        this.add(new JLabel(\"Zahlbetrag:\"));                // Aufgabe 7\n        this.add(this.zahlbetragLabel);                     // Aufgabe 7\n        this.add(berechnenButton);\n\n        berechnenButton.addActionListener(e -> this.berechne());\n\n        this.setVisible(true);\n    }\n\n    public void berechne() {\n        try {\n            double betrag = Double.parseDouble(this.betragFeld.getText());\n            String kundenart = (String) this.kundenartAuswahl.getSelectedItem();\n            double rabatt;\n            if (kundenart.equals(\"Firmenkunde\")) {\n                rabatt = betrag * 0.05;\n            } else if (kundenart.equals(\"Privatkunde\")) {\n                rabatt = betrag * 0.02;\n            } else {                                        // Aufgabe 5: Behörde\n                rabatt = betrag * 0.03;\n            }\n            this.ergebnisLabel.setText(rabatt + \" Euro\");\n            this.zahlbetragLabel.setText((betrag - rabatt) + \" Euro\");   // Aufgabe 7\n        } catch (NumberFormatException e) {\n            this.ergebnisLabel.setText(\"Bitte eine Zahl eingeben!\");\n            this.zahlbetragLabel.setText(\"\");               // Aufgabe 7\n        }\n    }\n}"
},
{
"id": "12.1-M20-A8",
"afb": "III",
"p": 4,
"type": "open",
"q": "**Abbrechen im Dialog**. Klickt jemand im Eingabedialog des Dialogrechners auf „Abbrechen“, liefert showInputDialog den Wert null. Das Programm bricht dann mit einer NullPointerException ab. Ergänzen Sie eine Auswahl, die diesen Fall vor der Umwandlung abfängt und die Meldung „Eingabe abgebrochen.“ zeigt.",
"loesung": "Erklärung: Der Vergleich mit null darf mit == geschrieben werden, denn null ist kein Text, sondern bedeutet „kein Objekt“. Die Prüfung muss vor der Umwandlung stehen.",
"eh": [
{
"p": 4,
"x": "vollständig und fachlich richtig (siehe Lösung)"
}
],
"space": 70,
"auto": true,
"lcode": "import javax.swing.JOptionPane;\n\npublic class Dialogrechner {\n    public static void main(String[] args) {\n        String eingabe = JOptionPane.showInputDialog(\n                \"Nettobetrag in Euro (mit Punkt, zum Beispiel 200.0):\");\n        if (eingabe == null) {\n            JOptionPane.showMessageDialog(null, \"Eingabe abgebrochen.\");\n        } else {\n            try {\n                double netto = Double.parseDouble(eingabe);\n                double brutto = netto * 1.19;\n                JOptionPane.showMessageDialog(null, \"Bruttobetrag: \" + brutto + \" Euro\");\n            } catch (NumberFormatException e) {\n                JOptionPane.showMessageDialog(null, \"Bitte eine Zahl mit Punkt eingeben.\");\n            }\n        }\n    }\n}"
}
],
"ziel": "Die Lernenden nutzen Dialogfenster für Eingabe und Meldung, lesen ein Fenster mit Textfeld, Auswahlliste und Schaltfläche, passen es an und erklären die Ereignissteuerung.",
"kopien": "Blatt M20 für alle.",
"vorbereitung": "Das Projekt mit den Klassen Dialogrechner und Rabattfenster in Moodle bereitstellen. Die Klasse Rabattfenster wird gelesen und angepasst, nicht abgetippt. Vorher auf einem Schulrechner testen, ob die Fenster in den Vordergrund kommen.",
"stolpersteine": "Das Fenster liegt hinter dem BlueJ-Fenster. Double.parseDouble verlangt den Punkt, nicht das Komma. Ein leeres Textfeld führt zu einer NumberFormatException (Aufgabe 4 c).",
"hinweise": [
"**Hinweis zum Bildungsplan:** Der Plan nennt Dialogfenster, Listbox oder Combobox, Ereignissteuerung und Ausnahmebehandlung. Das Blatt deckt diese Inhalte lesend und anpassend ab. Eigene Fenster von Grund auf zu entwerfen ist in einer Doppelstunde nicht erreichbar. Die grafische Oberfläche kommt in 13.1 (Datenbankanwendung) wieder vor und kann dort vertieft werden. Die Schreibweise `e -> this.berechne()` wird nur als festes Muster benutzt und nicht erklärt."
]
};
