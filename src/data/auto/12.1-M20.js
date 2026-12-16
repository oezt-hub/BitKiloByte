window.CONTENT = window.CONTENT || {};
window.CONTENT["12.1-M20"] = {
"auto": true,
"situation": "Die Buchhaltung der wheresoft GmbH arbeitet nicht gern mit dem Terminalfenster. Sie wünscht sich Fenster mit Eingabefeldern, einer Auswahlliste und Schaltflächen, so wie sie es von anderen Programmen kennt. Der Rabattrechner soll als kleines Fenster entstehen.",
"ziel": "Am Ende der Stunde können Sie Dialogfenster für Eingaben und Meldungen nutzen, ein einfaches Fenster mit Auswahlliste und Schaltfläche lesen und anpassen und erklären, was Ereignissteuerung bedeutet.",
"einstieg": [
{
"id": "a",
"type": "open",
"lbl": "a",
"q": "Wozu dient der try-Block, wozu der catch-Block?"
},
{
"id": "b",
"type": "field",
"lbl": "b",
"q": "Was liefert `Double.parseDouble(\"59.5\")`? Was passiert bei `Double.parseDouble(\"abc\")`?",
"accept": [
"Die Kommazahl 59.5"
]
},
{
"id": "c",
"type": "open",
"lbl": "c",
"q": "Was bedeutet `extends` im Kopf einer Klasse?"
}
],
"info": [
{
"title": "Grafische Benutzeroberflächen",
"blocks": [
{
"t": "p",
"x": "Eine grafische Benutzeroberfläche heißt kurz GUI (Graphical User Interface). Sie besteht aus Bausteinen. Java bringt dafür fertige Klassen mit. Ihre Namen beginnen mit dem Buchstaben J."
},
{
"t": "table",
"head": [
"**Klasse**",
"**Deutscher Name**",
"**Aufgabe**"
],
"rows": [
[
"`JLabel`",
"Bezeichnungsfeld",
"zeigt einen Text an"
],
[
"`JTextField`",
"Textfeld",
"nimmt eine Eingabe als Text entgegen"
],
[
"`JButton`",
"Schaltfläche",
"löst beim Anklicken eine Aktion aus"
],
[
"`JComboBox`",
"Auswahlliste (Combobox)",
"bietet mehrere Einträge zur Auswahl an"
],
[
"`JOptionPane`",
"Dialogfenster",
"fragt eine Eingabe ab oder zeigt eine Meldung"
],
[
"`JFrame`",
"Fenster",
"der Rahmen, in dem die Bausteine liegen"
]
]
}
]
},
{
"title": "Dialogfenster: der schnellste Weg",
"blocks": [
{
"t": "code",
"code": "import javax.swing.JOptionPane;\n\npublic class Dialogrechner {\n    public static void main(String[] args) {\n        // Eingabedialog: liefert die Eingabe immer als Text\n        String eingabe = JOptionPane.showInputDialog(\"Nettobetrag in Euro (mit Punkt, zum Beispiel 200.0):\");\n        try {\n            double netto = Double.parseDouble(eingabe);       // Text in Zahl umwandeln\n            double brutto = netto * 1.19;\n            // Meldungsdialog: zeigt das Ergebnis\n            JOptionPane.showMessageDialog(null, \"Bruttobetrag: \" + brutto + \" Euro\");\n        } catch (NumberFormatException e) {\n            JOptionPane.showMessageDialog(null, \"Bitte eine Zahl mit Punkt eingeben.\");\n        }\n    }\n}"
},
{
"t": "ul",
"items": [
"`showInputDialog` öffnet ein Fenster mit einem Eingabefeld. Die Eingabe kommt immer als Text zurück.",
"Der Text muss in eine Zahl umgewandelt werden. Das Abfangen der Ausnahme kennen Sie von Blatt M19.",
"`showMessageDialog` zeigt eine Meldung. Das Wort null an erster Stelle bedeutet: Das Dialogfenster gehört zu keinem anderen Fenster."
]
}
]
},
{
"title": "Ein eigenes Fenster mit Auswahlliste und Schaltfläche",
"blocks": [
{
"t": "code",
"code": "import java.awt.GridLayout;\nimport javax.swing.JButton;\nimport javax.swing.JComboBox;\nimport javax.swing.JFrame;\nimport javax.swing.JLabel;\nimport javax.swing.JTextField;\n\npublic class Rabattfenster extends JFrame {             // unser Fenster erbt von JFrame\n    private JTextField betragFeld;\n    private JComboBox<String> kundenartAuswahl;\n    private JLabel ergebnisLabel;\n\n    public Rabattfenster() {\n        this.setTitle(\"wheresoft Rabattrechner\");\n        this.setSize(380, 180);\n        this.setLayout(new GridLayout(4, 2));           // Raster: 4 Zeilen, 2 Spalten\n        this.setDefaultCloseOperation(JFrame.DISPOSE_ON_CLOSE);\n\n        // Bausteine erzeugen\n        this.betragFeld = new JTextField();\n        this.kundenartAuswahl = new JComboBox<String>();\n        this.kundenartAuswahl.addItem(\"Firmenkunde\");\n        this.kundenartAuswahl.addItem(\"Privatkunde\");\n        this.ergebnisLabel = new JLabel(\"noch nichts berechnet\");\n        JButton berechnenButton = new JButton(\"Berechnen\");\n\n        // Bausteine in das Fenster legen (zeilenweise von links nach rechts)\n        this.add(new JLabel(\"Rechnungsbetrag:\"));\n        this.add(this.betragFeld);\n        this.add(new JLabel(\"Kundenart:\"));\n        this.add(this.kundenartAuswahl);\n        this.add(new JLabel(\"Rabatt:\"));\n        this.add(this.ergebnisLabel);\n        this.add(berechnenButton);\n\n        // Ereignissteuerung: Beim Klick auf die Schaltfläche wird berechne() ausgeführt.\n        berechnenButton.addActionListener(e -> this.berechne());\n\n        this.setVisible(true);                          // Fenster anzeigen\n    }\n\n    public void berechne() {\n        try {\n            double betrag = Double.parseDouble(this.betragFeld.getText());\n            String kundenart = (String) this.kundenartAuswahl.getSelectedItem();\n            double rabatt;\n            if (kundenart.equals(\"Firmenkunde\")) {\n                rabatt = betrag * 0.05;\n            } else {\n                rabatt = betrag * 0.02;\n            }\n            this.ergebnisLabel.setText(rabatt + \" Euro\");\n        } catch (NumberFormatException e) {\n            this.ergebnisLabel.setText(\"Bitte eine Zahl eingeben!\");\n        }\n    }\n}"
},
{
"t": "ul",
"items": [
"Das Fenster ist ein Objekt. Im Konstruktor werden alle Bausteine erzeugt und in das Fenster gelegt.",
"`getText()` liest den Text aus dem Textfeld. `setText(…)` schreibt einen Text in das Bezeichnungsfeld.",
"`getSelectedItem()` liefert den Eintrag, der in der Auswahlliste gewählt ist.",
"**Ereignissteuerung:** Ein Programm mit Fenster läuft nicht von oben nach unten ab. Es wartet auf Ereignisse, zum Beispiel einen Mausklick. Die Zeile mit `addActionListener` legt fest, welche Methode beim Klick auf die Schaltfläche ausgeführt wird."
]
},
{
"t": "box",
"kind": "merke",
"x": "Bei der Ereignissteuerung bestimmt die Benutzerin oder der Benutzer den Ablauf. Das Programm legt nur fest, was bei welchem Ereignis geschehen soll."
},
{
"t": "box",
"kind": "bluej",
"x": "Das Fenster starten Sie ohne main-Methode: Rechtsklick auf die Klasse Rabattfenster und `new Rabattfenster()` wählen. Das Fenster erscheint sofort. Es kann hinter dem BlueJ-Fenster liegen: Schauen Sie in die Taskleiste."
}
]
}
],
"aufgaben": [
{
"id": "A1",
"nr": "1",
"tier": "basis",
"title": "Bausteine zuordnen",
"x": "Welcher Baustein passt? Schreiben Sie den Klassennamen auf.",
"items": [
{
"id": "a",
"type": "field",
"lbl": "a",
"q": "Die Benutzerin tippt einen Rechnungsbetrag ein:",
"sol": "JTextField",
"accept": [
"JTextField"
]
},
{
"id": "b",
"type": "field",
"lbl": "b",
"q": "Das Programm zeigt den Text „Rabatt:“ an:",
"sol": "JLabel",
"accept": [
"JLabel"
]
},
{
"id": "c",
"type": "field",
"lbl": "c",
"q": "Die Benutzerin wählt zwischen Firmenkunde und Privatkunde:",
"sol": "JComboBox",
"accept": [
"JComboBox"
]
},
{
"id": "d",
"type": "field",
"lbl": "d",
"q": "Die Benutzerin klickt auf „Berechnen“:",
"sol": "JButton",
"accept": [
"JButton"
]
},
{
"id": "e",
"type": "field",
"lbl": "e",
"q": "Eine Meldung erscheint in einem eigenen kleinen Fenster:",
"sol": "JOptionPane",
"accept": [
"JOptionPane"
]
}
],
"solution": [
{
"t": "p",
"x": "a) JTextField b) JLabel c) JComboBox d) JButton e) JOptionPane"
}
]
},
{
"id": "A2",
"nr": "2",
"tier": "basis",
"title": "Der Dialogrechner",
"x": "Tippen Sie die Klasse Dialogrechner in BlueJ ein und starten Sie die main-Methode.",
"items": [
{
"id": "a",
"type": "field",
"lbl": "a",
"q": "Eingabe 200.0 – Meldung:",
"sol": "Bruttobetrag: 238.0 Euro",
"accept": [
"Bruttobetrag"
]
},
{
"id": "b",
"type": "code",
"lbl": "b",
"q": "Eingabe abc – Meldung:",
"sol": "Bitte eine Zahl mit Punkt eingeben. Die Rechnung zur Kontrolle:"
}
],
"solution": [
{
"t": "p",
"x": "a) Bruttobetrag: 238.0 Euro b) Bitte eine Zahl mit Punkt eingeben. Die Rechnung zur Kontrolle:"
},
{
"t": "code",
"code": "System.out.println(\"Bruttobetrag: \" + 200.0 * 1.19 + \" Euro\");",
"out": "Bruttobetrag: 238.0 Euro"
}
]
},
{
"id": "A3",
"nr": "3",
"tier": "basis",
"title": "Den Code des Fensters lesen",
"x": "Beantworten Sie die Fragen zur Klasse Rabattfenster.",
"items": [
{
"id": "a",
"type": "open",
"lbl": "a",
"q": "Welche drei Bausteine sind als Attribute gespeichert?",
"sol": "betragFeld (ein JTextField), kundenartAuswahl (eine JComboBox) und ergebnisLabel (ein JLabel)."
},
{
"id": "b",
"type": "open",
"lbl": "b",
"q": "Welche Einträge enthält die Auswahlliste?",
"sol": "Firmenkunde und Privatkunde."
},
{
"id": "c",
"type": "open",
"lbl": "c",
"q": "Welche Zeile sorgt dafür, dass beim Klick etwas passiert? Schreiben Sie sie ab.",
"sol": "berechnenButton.addActionListener(e -> this.berechne())"
}
],
"solution": [
{
"t": "p",
"x": "a) betragFeld (ein JTextField), kundenartAuswahl (eine JComboBox) und ergebnisLabel (ein JLabel). b) Firmenkunde und Privatkunde. c) `berechnenButton.addActionListener(e -> this.berechne());`"
}
]
},
{
"id": "A4",
"nr": "4",
"tier": "standard",
"title": "Das Fenster testen",
"x": "Tippen Sie die Klasse Rabattfenster ein (oder öffnen Sie das Projekt, das Ihre Lehrkraft bereitstellt) und erzeugen Sie ein Objekt. Testen Sie und notieren Sie die Anzeige im Feld Rabatt.",
"items": [
{
"id": "a",
"type": "field",
"lbl": "a",
"q": "Betrag 1000.0, Firmenkunde:",
"sol": "50.0 Euro",
"accept": [
"50.0 Euro"
]
},
{
"id": "b",
"type": "field",
"lbl": "b",
"q": "Betrag 1000.0, Privatkunde:",
"sol": "20.0 Euro",
"accept": [
"20.0 Euro"
]
},
{
"id": "c",
"type": "open",
"lbl": "c",
"q": "Betrag leer gelassen, Firmenkunde:",
"sol": ": Ein leeres Textfeld liefert den leeren Text. Er lässt sich nicht in eine Zahl umwandeln. Die NumberFormatException wird im catch-Block aufgefangen. Die Rechnungen zur Kontrolle:"
}
],
"solution": [
{
"t": "p",
"x": "a) 50.0 Euro b) 20.0 Euro c) Bitte eine Zahl eingeben! Erklärung zu c): Ein leeres Textfeld liefert den leeren Text. Er lässt sich nicht in eine Zahl umwandeln. Die NumberFormatException wird im catch-Block aufgefangen. Die Rechnungen zur Kontrolle:"
},
{
"t": "code",
"code": "System.out.println(1000.0 * 0.05 + \" Euro\");\nSystem.out.println(1000.0 * 0.02 + \" Euro\");\ntry {\n    double betrag = Double.parseDouble(\"\");\n} catch (NumberFormatException e) {\n    System.out.println(\"Bitte eine Zahl eingeben!\");\n}",
"out": "50.0 Euro\n20.0 Euro\nBitte eine Zahl eingeben!"
}
]
},
{
"id": "A5",
"nr": "5",
"tier": "standard",
"title": "Eine dritte Kundenart",
"x": "Behörden erhalten 3 Prozent Rabatt. Erweitern Sie das Fenster: Die Auswahlliste bekommt den Eintrag „Behörde“, die Methode berechne() einen dritten Weg. Welche zwei Stellen im Code müssen Sie ändern?",
"items": [
{
"id": "f1",
"type": "open",
"q": ""
}
],
"solution": [
{
"t": "p",
"x": "Zwei Stellen ändern sich. Erstens im Konstruktor: Die Auswahlliste bekommt mit `this.kundenartAuswahl.addItem(\"Behörde\");` einen dritten Eintrag. Zweitens in der Methode berechne(): Aus der Auswahl mit zwei Wegen wird eine Mehrfachauswahl mit drei Wegen. Beide Stellen sind in der Lösung zu Aufgabe 7 mit einem Kommentar markiert."
}
]
},
{
"id": "A6",
"nr": "6",
"tier": "standard",
"title": "Den Ablauf beschreiben",
"x": "Beschreiben Sie in vier bis fünf Schritten, was vom Klick auf „Berechnen“ bis zur Anzeige des Ergebnisses geschieht.",
"items": [
{
"id": "f1",
"type": "open",
"q": ""
}
],
"solution": [
{
"t": "p",
"x": "**1.** Der Klick auf die Schaltfläche ist ein Ereignis. Wegen der Zeile mit addActionListener wird die Methode berechne() aufgerufen."
},
{
"t": "p",
"x": "**2.** berechne() liest mit getText() den Text aus dem Textfeld und wandelt ihn mit Double.parseDouble in eine Zahl um."
},
{
"t": "p",
"x": "**3.** berechne() liest mit getSelectedItem() den gewählten Eintrag der Auswahlliste."
},
{
"t": "p",
"x": "**4.** Eine Auswahl berechnet je nach Kundenart den Rabatt."
},
{
"t": "p",
"x": "**5.** Mit setText(…) wird das Ergebnis in das Bezeichnungsfeld geschrieben. War die Eingabe keine Zahl, springt das Programm in den catch-Block und zeigt den Hinweis „Bitte eine Zahl eingeben!“."
}
]
},
{
"id": "A7",
"nr": "7",
"tier": "experte",
"title": "Den Zahlbetrag anzeigen",
"x": "Erweitern Sie das Fenster um eine weitere Zeile: links der Text „Zahlbetrag:“, rechts ein zweites Bezeichnungsfeld, das nach dem Klick den Betrag abzüglich Rabatt zeigt. Tipp: Das Raster braucht dann 5 Zeilen. Die Schaltfläche bleibt der letzte Baustein.",
"items": [
{
"id": "code",
"type": "code",
"q": "Ihr Code (testen Sie ihn danach in BlueJ):"
}
],
"solution": [
{
"t": "p",
"x": "Das Fenster mit dritter Kundenart (Aufgabe 5) und Zahlbetrag (Aufgabe 7)."
},
{
"t": "code",
"code": "import java.awt.GridLayout;\nimport javax.swing.JButton;\nimport javax.swing.JComboBox;\nimport javax.swing.JFrame;\nimport javax.swing.JLabel;\nimport javax.swing.JTextField;\n\npublic class Rabattfenster extends JFrame {\n    private JTextField betragFeld;\n    private JComboBox<String> kundenartAuswahl;\n    private JLabel ergebnisLabel;\n    private JLabel zahlbetragLabel;                         // Aufgabe 7\n\n    public Rabattfenster() {\n        this.setTitle(\"wheresoft Rabattrechner\");\n        this.setSize(380, 220);\n        this.setLayout(new GridLayout(5, 2));               // Aufgabe 7: 5 Zeilen\n        this.setDefaultCloseOperation(JFrame.DISPOSE_ON_CLOSE);\n\n        this.betragFeld = new JTextField();\n        this.kundenartAuswahl = new JComboBox<String>();\n        this.kundenartAuswahl.addItem(\"Firmenkunde\");\n        this.kundenartAuswahl.addItem(\"Privatkunde\");\n        this.kundenartAuswahl.addItem(\"Behörde\");           // Aufgabe 5\n        this.ergebnisLabel = new JLabel(\"noch nichts berechnet\");\n        this.zahlbetragLabel = new JLabel(\"\");              // Aufgabe 7\n        JButton berechnenButton = new JButton(\"Berechnen\");\n\n        this.add(new JLabel(\"Rechnungsbetrag:\"));\n        this.add(this.betragFeld);\n        this.add(new JLabel(\"Kundenart:\"));\n        this.add(this.kundenartAuswahl);\n        this.add(new JLabel(\"Rabatt:\"));\n        this.add(this.ergebnisLabel);\n        this.add(new JLabel(\"Zahlbetrag:\"));                // Aufgabe 7\n        this.add(this.zahlbetragLabel);                     // Aufgabe 7\n        this.add(berechnenButton);\n\n        berechnenButton.addActionListener(e -> this.berechne());\n\n        this.setVisible(true);\n    }\n\n    public void berechne() {\n        try {\n            double betrag = Double.parseDouble(this.betragFeld.getText());\n            String kundenart = (String) this.kundenartAuswahl.getSelectedItem();\n            double rabatt;\n            if (kundenart.equals(\"Firmenkunde\")) {\n                rabatt = betrag * 0.05;\n            } else if (kundenart.equals(\"Privatkunde\")) {\n                rabatt = betrag * 0.02;\n            } else {                                        // Aufgabe 5: Behörde\n                rabatt = betrag * 0.03;\n            }\n            this.ergebnisLabel.setText(rabatt + \" Euro\");\n            this.zahlbetragLabel.setText((betrag - rabatt) + \" Euro\");   // Aufgabe 7\n        } catch (NumberFormatException e) {\n            this.ergebnisLabel.setText(\"Bitte eine Zahl eingeben!\");\n            this.zahlbetragLabel.setText(\"\");               // Aufgabe 7\n        }\n    }\n}"
},
{
"t": "p",
"x": "Erklärung: Die Bausteine werden zeilenweise von links nach rechts in das Raster gelegt. Die beiden neuen Bausteine stehen deshalb vor der Schaltfläche. Test: Betrag 1000.0 und Behörde ergeben den Rabatt 30.0 Euro und den Zahlbetrag 970.0 Euro."
}
]
},
{
"id": "A8",
"nr": "8",
"tier": "experte",
"title": "Abbrechen im Dialog",
"x": "Klickt jemand im Eingabedialog des Dialogrechners auf „Abbrechen“, liefert showInputDialog den Wert null. Das Programm bricht dann mit einer NullPointerException ab. Ergänzen Sie eine Auswahl, die diesen Fall vor der Umwandlung abfängt und die Meldung „Eingabe abgebrochen.“ zeigt.",
"items": [
{
"id": "f1",
"type": "code",
"q": ""
}
],
"solution": [
{
"t": "code",
"code": "import javax.swing.JOptionPane;\n\npublic class Dialogrechner {\n    public static void main(String[] args) {\n        String eingabe = JOptionPane.showInputDialog(\n                \"Nettobetrag in Euro (mit Punkt, zum Beispiel 200.0):\");\n        if (eingabe == null) {\n            JOptionPane.showMessageDialog(null, \"Eingabe abgebrochen.\");\n        } else {\n            try {\n                double netto = Double.parseDouble(eingabe);\n                double brutto = netto * 1.19;\n                JOptionPane.showMessageDialog(null, \"Bruttobetrag: \" + brutto + \" Euro\");\n            } catch (NumberFormatException e) {\n                JOptionPane.showMessageDialog(null, \"Bitte eine Zahl mit Punkt eingeben.\");\n            }\n        }\n    }\n}"
},
{
"t": "p",
"x": "Erklärung: Der Vergleich mit null darf mit == geschrieben werden, denn null ist kein Text, sondern bedeutet „kein Objekt“. Die Prüfung muss vor der Umwandlung stehen."
}
]
}
],
"reflexion": {
"q": "Vergleichen Sie das Programm im Terminalfenster mit dem Programm im eigenen Fenster. Was ist für die Benutzerin besser? Was ist für Sie als Entwicklerin oder Entwickler aufwendiger?",
"a": "Für die Benutzerin ist das Fenster besser: Sie kennt die Bedienung von anderen Programmen, sieht alle Felder auf einen Blick, kann die Reihenfolge selbst bestimmen und kann sich bei der Auswahlliste nicht vertippen. Für die Entwicklerin oder den Entwickler ist das Fenster aufwendiger: Jeder Baustein muss erzeugt und angeordnet werden, alle Eingaben kommen als Text und müssen umgewandelt werden, und der Ablauf wird durch Ereignisse gesteuert statt von oben nach unten."
},
"bezug": "Bildungsplan 12.1 (erweiterte GUI: Dialogfenster, Combobox, Ereignissteuerung, Ausnahmebehandlung)",
"bild": {
"id": "IMG-12.1-M20-01",
"alt": "Ein großer Bildschirm mit einem schlichten Programmfenster: ein Eingabefeld, eine aufgeklappte Auswahlliste und eine Schaltfläche (alles ohne Schrift).",
"prompt": "Flache Vektor-Illustration im freundlichen Lehrbuchstil, Pastellfarben (Gelb #FFF1A8, Hellblau #CFE3FF, Mintgrün #D3F2D9, Rosa #FFD6E2) mit Akzenten in Dunkelblau #2B3A8F, klare dunkle Konturen, leicht verspielt, heller Hintergrund (#FBFAF6). Ort: das helle Büro der wheresoft GmbH, eines kleinen Softwarehauses. Personen jugendlich bis jung erwachsen, divers, freundlich. Motiv: Ein großer Bildschirm mit einem schlichten Programmfenster: ein Eingabefeld, eine aufgeklappte Auswahlliste und eine Schaltfläche (alles ohne Schrift). Eine Buchhalterin klickt zufrieden mit der Maus. Kein Text, keine Buchstaben, keine Ziffern, keine Logos im Bild.",
"format": "16:9, mindestens 1600 × 900 Pixel"
},
"einstiegLsg": [
{
"t": "p",
"x": "**a)** Im try-Block stehen die Anweisungen, bei denen eine Ausnahme auftreten kann. Im catch-Block steht, was bei einer Ausnahme geschehen soll. b) Die Kommazahl 59.5. Bei \"abc\" entsteht eine NumberFormatException. c) Die Klasse erbt von der Klasse, die hinter extends steht."
}
]
};
