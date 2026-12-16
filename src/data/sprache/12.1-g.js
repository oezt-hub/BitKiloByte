/* Sprachfassungen für die übrigen Aufgaben von M08 und M09: [einfach, fachlich]. */
window.SPRACHE = window.SPRACHE || {};
Object.assign(window.SPRACHE, {
  "12.1-M08": {
    A1: ["Hier sehen Sie einen Methodenkopf und einen Aufruf.",
         "Gegeben sind ein Methodenkopf (Signatur) und ein Methodenaufruf."],
    A3: ["Die Methode rechnet den Nettobetrag aus Menge und Einzelpreis aus. Ergänzen Sie die fünf Lücken.",
         "Die Methode berechnet den Nettobetrag aus Menge und Einzelpreis und gibt ihn zurück. Vervollständigen Sie die fünf Lücken."],
    A4: ["Die Methode rechnet einen Rabatt in Euro aus. Füllen Sie die Tabelle für die drei Aufrufe aus.",
         "Die Methode berechnet einen Rabatt in Euro. Protokollieren Sie für die drei Aufrufe Parameterwerte und Rückgabewert in der Tabelle."],
    A5: ["Im Programm sind vier Fehler. Markieren Sie die Zeilen. Schreiben Sie zu jedem Fehler auf, wie es richtig heißt.",
         "Das Programm enthält vier Fehler. Markieren Sie die betroffenen Zeilen und geben Sie jeweils die Korrektur an."],
    A8: ["Ab 1000 Euro nennt die wheresoft GmbH eine Bestellung einen Großauftrag. Schreiben Sie die Methode `istGrossauftrag`. Sie bekommt einen Betrag. Sie gibt true oder false zurück. Testen Sie die Methode mit 1250.0 und mit 89.5.",
         "Ab 1000 Euro gilt ein Auftrag als Großauftrag. Implementieren Sie die Methode `istGrossauftrag` mit einem Parameter vom Typ double und dem Rückgabetyp boolean. Testen Sie mit den Argumenten 1250.0 und 89.5."],
    Z1: ["Zahlt ein Kunde innerhalb von 10 Tagen, darf er 2 % Skonto abziehen. Schreiben Sie die Methode `berechneSkonto(double betrag, double prozent)`. Sie gibt das Skonto in Euro zurück. Rechnen Sie damit in main aus, wie viel der Kunde bei einer Rechnung über 1190.0 Euro zahlen muss.",
         "Bei Zahlung innerhalb von 10 Tagen gewährt die wheresoft GmbH 2 % Skonto. Implementieren Sie die Methode `berechneSkonto(double betrag, double prozent)`, die den Skontobetrag in Euro zurückgibt, und ermitteln Sie damit in main den Zahlbetrag für eine Rechnung über 1190.0 Euro."],
    "M1.5": ["Die Zeile `berechneBrutto(100.0);` allein ist für Java kein Fehler. Aber das Ergebnis wird nirgends gespeichert. Es geht verloren.",
             "Die Anweisung `berechneBrutto(100.0);` ist syntaktisch zulässig; der Rückgabewert wird jedoch weder zugewiesen noch weiterverwendet und geht verloren."]
  },
  "12.1-M09": {
    A2: ["Ergänzen Sie die sieben Lücken.",
         "Vervollständigen Sie die sieben Lücken."],
    A3: ["Schreiben Sie die Methoden aus dem Informationsteil in Ihre Klasse `Rechnung`. Löschen Sie die alte main-Methode aus der Klasse `Rechnung`. Erzeugen Sie mit Rechtsklick ein Objekt mit den Werten `1001`, `\"Bäckerei Sonnenschein\"`, `150.0`.",
         "Ergänzen Sie Ihre Klasse `Rechnung` um die Methoden aus dem Informationsteil und entfernen Sie die bisherige main-Methode. Instanziieren Sie interaktiv ein Objekt mit den Argumenten `1001`, `\"Bäckerei Sonnenschein\"`, `150.0`."],
    A4: ["Welchen Rechnungsbetrag haben die beiden Objekte nach jeder Zeile? Schreiben Sie es auf.",
         "Protokollieren Sie den Wert des Attributs rechnungsbetrag beider Objekte nach jeder Anweisung."],
    A5: ["Die Klasse `Rechnung` ist so geschrieben wie im Informationsteil. Im Testprogramm sind vier Fehler.",
         "Die Klasse `Rechnung` entspricht dem Informationsteil. Das Testprogramm enthält vier Fehler, die gegen die Kapselung verstoßen oder Signaturen falsch verwenden."],
    A7: ["Ergänzen Sie in der Klasse `Rechnung` die Methode `berechneBruttobetrag()`. Sie hat keine Parameter. Sie gibt den Rechnungsbetrag plus 19 Prozent Umsatzsteuer zurück.",
         "Implementieren Sie in der Klasse `Rechnung` die parameterlose Methode `berechneBruttobetrag()`, die den Rechnungsbetrag zuzüglich 19 Prozent Umsatzsteuer zurückgibt."],
    A8: ["Ergänzen Sie in der Klasse `Rechnung` die Methode `bezahlen()`. Sie setzt das Attribut `bezahlt` auf `true`. Dann gibt sie den Satz „Rechnung 1001 wurde bezahlt.“ aus. Statt 1001 steht dort immer die Nummer der Rechnung.",
         "Implementieren Sie in der Klasse `Rechnung` die Methode `bezahlen()`, die das Attribut `bezahlt` auf `true` setzt und „Rechnung 1001 wurde bezahlt.“ mit der jeweiligen Rechnungsnummer ausgibt."]
  }
});
