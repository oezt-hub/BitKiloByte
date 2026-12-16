/* Sprachfassungen: [einfach, fachlich]. Die Standardfassung ist der Originaltext des Blatts. */
window.SPRACHE = window.SPRACHE || {};
Object.assign(window.SPRACHE, {
  "12.1-E14": {
    S: ["Ein neuer Kollege versteht nicht, was beim Aufruf r1.anzeigen() alles passiert. Das Klassendiagramm zeigt ihm nur, welche Klassen es gibt. Es zeigt nicht, in welcher Reihenfolge die Objekte miteinander sprechen. Dafür gibt es ein zweites Diagramm.",
        "Ein neuer Kollege kann den Ablauf des Aufrufs r1.anzeigen() nicht nachvollziehen. Das Klassendiagramm beschreibt nur die statische Struktur. Die zeitliche Abfolge der Botschaften zwischen Objekten stellt das Sequenzdiagramm dar."],
    Z: ["Am Ende der Stunde können Sie ein Sequenzdiagramm lesen, es zu einem Programmstück ergänzen und daraus Java-Code schreiben.",
        "Am Ende der Stunde können Sie UML-Sequenzdiagramme interpretieren, zu einem Programmstück vervollständigen und in Java-Code überführen."],
    "M1.3": ["Ein Sequenzdiagramm lesen Sie von oben nach unten. Jeder durchgezogene Pfeil ist ein Methodenaufruf im Code: Empfänger, Punkt, Methodenname.",
             "Ein Sequenzdiagramm wird von oben nach unten gelesen. Jeder durchgezogene Pfeil (synchrone Nachricht) entspricht einem Methodenaufruf der Form Empfänger.methodenname()."],
    A1: ["Schauen Sie sich das Sequenzdiagramm im Informationsteil an.",
         "Analysieren Sie das Sequenzdiagramm im Informationsteil."],
    A2: ["Welche Aussagen stimmen? Kreuzen Sie sie an.",
         "Kennzeichnen Sie die zutreffenden Aussagen."],
    A3: ["Im Programm steht die Zeile `double rabatt = r1.berechneRabattbetrag();`. Die Methode kennen Sie von Blatt M13, Aufgabe 5. Die Rechnung 1001 kostet 150.0 Euro. Der Kunde hat 3.0 Prozent Rabatt. Dazu gehört das Diagramm unten. Drei Beschriftungen fehlen. Ergänzen Sie sie.",
         "Gegeben ist die Anweisung `double rabatt = r1.berechneRabattbetrag();` (Methode aus M13, Aufgabe 5). Für Rechnung 1001 über 150.0 Euro und einen Kunden mit 3.0 Prozent Rabatt ergibt sich das folgende Sequenzdiagramm. Ergänzen Sie die drei fehlenden Beschriftungen."],
    A4: ["Schreiben Sie die drei Zeilen der main-Methode auf, die zu diesem Diagramm passen. Die Objekte k1 und r1 gibt es schon.",
         "Überführen Sie das Diagramm in die drei zugehörigen Anweisungen der main-Methode; die Objekte k1 und r1 existieren bereits."],
    A5: ["Die Methode anzeigen() der Klasse Rechnung ist jetzt größer (Blatt M13, Aufgabe 6). Sie ruft nacheinander auf: getFirma() und getOrt() am Kunden. Danach ruft sie ihre eigene Methode berechneRabattbetrag() auf. Diese ruft getRabattProzent() am Kunden auf. Zeichnen Sie das Sequenzdiagramm für den Aufruf `r1.anzeigen();` aus der main-Methode. Ruft ein Objekt eine eigene Methode auf, zeichnen Sie einen Pfeil zurück zur selben Lebenslinie.",
         "Die Methode anzeigen() (M13, Aufgabe 6) ruft nacheinander getFirma() und getOrt() am Kunden sowie die eigene Methode berechneRabattbetrag() auf, die wiederum getRabattProzent() am Kunden aufruft. Modellieren Sie das Sequenzdiagramm für `r1.anzeigen();` aus der main-Methode. Selbstaufrufe werden als Nachricht dargestellt, die zur eigenen Lebenslinie zurückführt."]
  },
  "12.1-E16": {
    S: ["Die wheresoft GmbH hat ihre Artikel in einer Liste. Im Alltag kommen immer dieselben Fragen: „Was kostet der Artikel mit der Nummer 4?“, „Welche Artikel bekommen wir vom Lieferanten Technikgroßhandel Nord?“ und „Zum Jahreswechsel steigen alle Preise um 10 Prozent.“ Das Programm muss also in der Liste suchen und die Liste ändern können.",
        "Die Artikel werden in einer ArrayList verwaltet. Wiederkehrende Anforderungen sind die Suche nach einem Artikel („Was kostet der Artikel mit der Nummer 4?“), die Filterung nach Lieferant („Welche Artikel bekommen wir vom Lieferanten Technikgroßhandel Nord?“) und die Aktualisierung aller Elemente („Zum Jahreswechsel steigen alle Preise um 10 Prozent.“)."],
    Z: ["Am Ende der Stunde können Sie in einer ArrayList ein Objekt suchen, Objekte nach einem Merkmal auswählen und alle Objekte einer Liste ändern.",
        "Am Ende der Stunde können Sie in einer ArrayList lineare Suchen implementieren, Elemente nach einem Kriterium filtern und alle Elemente einer Liste aktualisieren."],
    "M1.2": ["Bevor Sie das Ergebnis einer Suche benutzen, prüfen Sie: Wurde etwas gefunden? `if (gefunden != null) { … }`. Rufen Sie eine Methode an null auf, bricht das Programm ab: NullPointerException.",
             "Vor der Verwendung eines Suchergebnisses ist zu prüfen, ob ein Objekt gefunden wurde: `if (gefunden != null) { … }`. Ein Methodenaufruf auf einer null-Referenz löst eine NullPointerException aus."],
    "M4.1": ["Suchen heißt: Schleife über die Liste und darin eine Auswahl mit if. Ändern heißt: Schleife über die Liste und darin ein Setter-Aufruf.",
             "Suchen und Filtern: Traversierung der Liste mit einer Auswahlstruktur im Schleifenrumpf. Aktualisieren: Traversierung der Liste mit einem Setter-Aufruf im Schleifenrumpf."],
    A1: ["Die Liste hat die vier Artikel aus dem Informationsteil in dieser Reihenfolge: Nummer 1, Nummer 3, Nummer 4, Nummer 6. Gehen Sie den Aufruf `sucheIndex(4)` Schritt für Schritt durch.",
         "Die Liste enthält die vier Artikel aus dem Informationsteil in der Reihenfolge Nummer 1, Nummer 3, Nummer 4, Nummer 6. Führen Sie einen Schreibtischtest für den Aufruf `sucheIndex(4)` durch."],
    A2: ["Die Liste hat dieselben vier Artikel.",
         "Die Liste enthält dieselben vier Artikel."],
    A3: ["Die Methode zeigt nur Artikel, die höchstens einen bestimmten Betrag kosten. Ergänzen Sie die vier Lücken.",
         "Die Methode filtert die Artikel, deren Preis einen Höchstbetrag nicht überschreitet. Vervollständigen Sie die vier Lücken."],
    A4: ["Legen Sie das Projekt artikelverwaltung an. Tippen Sie die Klassen Artikel, Artikelverwaltung und Artikelprogramm ab. Sie können auch das Projekt aus Moodle öffnen. Starten Sie das Programm Artikelprogramm.",
         "Legen Sie das Projekt artikelverwaltung an und implementieren Sie die Klassen Artikel, Artikelverwaltung und Artikelprogramm (alternativ: Projekt aus Moodle öffnen). Führen Sie Artikelprogramm aus."],
    A5: ["Ergänzen Sie in der Klasse Artikelverwaltung die Methode zeigeArtikelVonLieferant. Sie bekommt den Namen eines Lieferanten. Sie gibt die Bezeichnungen aller Artikel dieses Lieferanten aus. Denken Sie daran: Wie vergleicht man Texte? Testen Sie mit „Eigenentwicklung“ und mit „Technikgroßhandel Nord“.",
         "Implementieren Sie in der Klasse Artikelverwaltung die Methode zeigeArtikelVonLieferant, die zu einem übergebenen Lieferantennamen die Bezeichnungen aller zugehörigen Artikel ausgibt. Beachten Sie den inhaltlichen Vergleich von Strings. Testfälle: „Eigenentwicklung“ und „Technikgroßhandel Nord“."],
    A6: ["Alle drei Programmstücke lassen sich übersetzen. Trotzdem hat jedes einen Fehler. Beschreiben Sie den Fehler. Was passiert durch den Fehler?",
         "Die drei Programmstücke sind syntaktisch korrekt, enthalten aber je einen Logik- oder Laufzeitfehler. Beschreiben Sie Fehler und Auswirkung."],
    A7: ["Ergänzen Sie die Methode loescheArtikel. Sie bekommt eine Artikelnummer. Mit sucheIndex sucht sie die Stelle des Artikels. Findet sie den Artikel, löscht sie ihn mit remove. Dann gibt sie true zurück. Sonst gibt sie false zurück.",
         "Implementieren Sie die Methode loescheArtikel: Sie ermittelt zur übergebenen Artikelnummer per sucheIndex die Position, entfernt den Artikel bei Erfolg mit remove und gibt true zurück, andernfalls false."],
    A8: ["Ergänzen Sie die Methode berechneDurchschnittspreis(). Sie zählt alle Preise zusammen. Dann teilt sie die Summe durch die Zahl der Artikel. Was muss die Methode beachten, wenn die Liste leer ist?",
         "Implementieren Sie die Methode berechneDurchschnittspreis(), die die Preissumme durch die Anzahl der Artikel dividiert. Welcher Sonderfall ist bei einer leeren Liste zu behandeln?"]
  }
});
