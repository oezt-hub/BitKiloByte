/* Sprachfassungen: [einfach, fachlich]. Die Standardfassung ist der Originaltext des Blatts. */
window.SPRACHE = window.SPRACHE || {};
Object.assign(window.SPRACHE, {
  "12.1-E13": {
    S: ["Bis jetzt kennt eine Rechnung ihren Empfänger nur als Text. Die Buchhaltung braucht aber mehr: den Ort für den Versand und den Rabatt des Kunden. Diese Daten gehören zum Kunden, nicht zur Rechnung. Deshalb soll die Rechnung ihren Kunden „kennen“. Sie fragt ihn nach seinen Daten.",
        "Bisher speichert die Klasse Rechnung den Empfänger als String. Versandort und vereinbarter Rabatt sind jedoch Eigenschaften des Kunden. Sie gehören daher in eine eigene Klasse Kunde, zu der die Rechnung eine Assoziation erhält und deren Daten sie per Botschaft abfragt."],
    Z: ["Am Ende der Stunde können Sie zwei Klassen über ein Attribut verbinden, die Verbindung im Klassendiagramm zeichnen und ein Objekt ein anderes Objekt etwas fragen lassen.",
        "Am Ende der Stunde können Sie eine gerichtete Assoziation über ein Referenzattribut implementieren, sie im UML-Klassendiagramm modellieren und Botschaften zwischen Objekten programmieren."],
    "M2.3": ["Bei einer Assoziation hat eine Klasse ein Attribut. Der Datentyp dieses Attributs ist eine andere Klasse. Die Objekte arbeiten zusammen: Sie schicken sich Botschaften. Das heißt: Sie rufen gegenseitig Methoden auf.",
             "Eine Assoziation wird durch ein Referenzattribut implementiert, dessen Datentyp eine andere Klasse ist. Die Objekte kooperieren über Botschaften, also über Methodenaufrufe am referenzierten Objekt."],
    A1: ["Schauen Sie sich das Diagramm im Informationsteil an.",
         "Analysieren Sie das Klassendiagramm im Informationsteil."],
    A2: ["Im Programm gibt es zwei Objekte: k1 ist ein Kunde, r1 ist eine Rechnung. Schreiben Sie hinter jeden Aufruf: Welches Objekt bekommt die Botschaft? Was antwortet es?",
         "Gegeben sind die Objekte k1 (Klasse Kunde) und r1 (Klasse Rechnung). Geben Sie zu jedem Aufruf den Empfänger der Botschaft und den Rückgabewert an."],
    A3: ["Legen Sie ein neues Projekt wheresoft2 an. Tippen Sie die Klassen Kunde und Rechnung ab. Übersetzen Sie beide. Erzeugen Sie mit Rechtsklick den Kunden 102 „Zweirad Brenner“ aus Dortmund mit 0.0 Prozent Rabatt. Erzeugen Sie dann die Rechnung 1002 für diesen Kunden über 89.5 Euro. Rufen Sie anzeigen() auf. Schreiben Sie die Ausgabe auf.",
         "Legen Sie das Projekt wheresoft2 an, implementieren und kompilieren Sie die Klassen Kunde und Rechnung. Instanziieren Sie interaktiv den Kunden 102 „Zweirad Brenner“ (Dortmund, 0.0 Prozent Rabatt) und anschließend die Rechnung 1002 über 89.5 Euro mit diesem Kunden als Argument. Rufen Sie anzeigen() auf und dokumentieren Sie die Ausgabe."],
    A5: ["Die Klasse Rechnung bekommt die Methode berechneRabattbetrag(). Die Methode fragt den Kunden: Wie viel Prozent Rabatt hast du? Daraus rechnet sie den Rabatt in Euro aus.",
         "Ergänzen Sie in der Klasse Rechnung die Methode berechneRabattbetrag(), die den Rabattsatz per Botschaft beim assoziierten Kunden abfragt und daraus den Rabattbetrag in Euro berechnet und zurückgibt."],
    A6: ["Erweitern Sie die Methode anzeigen() der Klasse Rechnung. Sie bekommt zwei Zeilen mehr. Für die Rechnung 1001 sieht die Ausgabe dann so aus:",
         "Erweitern Sie anzeigen() in der Klasse Rechnung um zwei Ausgabezeilen. Erwartete Ausgabe für Rechnung 1001:"],
    A7: ["Die Bäckerei Schmitz zieht nach Bonn.",
         "Die Bäckerei Schmitz verlegt ihren Sitz nach Bonn."],
    A8: ["Jede Rechnung bearbeitet eine Person aus der Buchhaltung. Schreiben Sie die Klasse Mitarbeiter. Sie hat die Attribute personalnummer (ganze Zahl) und name (Text). Sie hat einen Konstruktor und den Getter getName(). Die Klasse Rechnung bekommt das Attribut bearbeiter vom Typ Mitarbeiter. Ihr Konstruktor bekommt einen vierten Parameter. Die Methode anzeigen() gibt zusätzlich „Bearbeitet von: …“ aus. Zeichnen Sie die neue Verbindung auch ins Klassendiagramm.",
         "Jede Rechnung wird einem Sachbearbeiter zugeordnet. Implementieren Sie die Klasse Mitarbeiter (personalnummer: int, name: String, Konstruktor, Getter getName()). Erweitern Sie Rechnung um das Referenzattribut bearbeiter vom Typ Mitarbeiter und den Konstruktor um einen vierten Parameter; anzeigen() gibt zusätzlich „Bearbeitet von: …“ aus. Ergänzen Sie die Assoziation im UML-Klassendiagramm."]
  }
});
