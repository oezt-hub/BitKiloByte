window.LEHRKRAFT = window.LEHRKRAFT || {};
window.LEHRKRAFT["12.1-M13"] = {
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
"x": "Klassendiagramm in beide Richtungen vorlesen lassen. Dann in BlueJ vorführen: zuerst das Kunden-Objekt erzeugen, dann die Rechnung, im Dialog das Kunden-Objekt auf der Objektleiste anklicken. Die Rechnung inspizieren und dem Pfeil zum Kunden folgen."
},
{
"l": "Arbeitsphase",
"m": 35,
"so": "Einzelarbeit / Partnerarbeit",
"x": "Aufgaben 1 und 2 auf Papier, Aufgabe 3 und Aufgabe 5 am Rechner."
},
{
"l": "Sicherung und Reflexion",
"m": 15,
"so": "Plenum",
"x": "Aufgabe 7 vorführen (ein Kunde, zwei Rechnungen). Reflexionsfrage im Plenum."
}
],
"qa": [],
"pool": [
{
"id": "12.1-M13-A1",
"afb": "I",
"p": 4,
"type": "open",
"q": "**Das Klassendiagramm lesen**. Betrachten Sie das Diagramm im Informationsteil.\na) Welche Klasse hat ein Attribut vom Typ der anderen Klasse?\nb) Zu wie vielen Kunden gehört eine Rechnung?\nc) Wie viele Rechnungen kann ein Kunde haben?\nd) Welchen Datentyp hat das Attribut kunde?",
"loesung": "a) Die Klasse Rechnung. Sie hat das Attribut kunde vom Typ Kunde. b) Zu genau 1 Kunden. c) Beliebig viele (keine, eine oder mehrere). Dafür steht der Stern. d) Kunde.",
"eh": [
{
"p": 1,
"x": "a) Die Klasse Rechnung. Sie hat das Attribut kunde vom Typ Kunde."
},
{
"p": 1,
"x": "b) Zu genau 1 Kunden."
},
{
"p": 1,
"x": "c) Beliebig viele (keine, eine oder mehrere). Dafür steht der Stern."
},
{
"p": 1,
"x": "d) Kunde."
}
],
"space": 160,
"auto": true
},
{
"id": "12.1-M13-A2",
"afb": "I",
"p": 4,
"type": "open",
"q": "**Wer bekommt die Botschaft?**. Im Programm gibt es die Objekte k1 (Klasse Kunde) und r1 (Klasse Rechnung). Schreiben Sie hinter jeden Aufruf, welches Objekt die Botschaft bekommt und was es antwortet.\na) `r1.anzeigen()`\nb) `k1.getOrt()`\nc) `r1.getKunde()`\nd) `r1.getKunde().getFirma()` (hier sind es zwei Botschaften nacheinander)",
"loesung": "Siehe Lösung im Blatt.",
"eh": [
{
"p": 1,
"x": "a) vollständig und fachlich richtig (siehe Lösung)"
},
{
"p": 1,
"x": "b) vollständig und fachlich richtig (siehe Lösung)"
},
{
"p": 1,
"x": "c) vollständig und fachlich richtig (siehe Lösung)"
},
{
"p": 1,
"x": "d) vollständig und fachlich richtig (siehe Lösung)"
}
],
"space": 160,
"auto": true
},
{
"id": "12.1-M13-A3",
"afb": "I",
"p": 1,
"type": "open",
"q": "**Die Klassen in BlueJ**. Legen Sie ein neues Projekt wheresoft2 an. Tippen Sie die Klassen Kunde und Rechnung ein und übersetzen Sie beide. Erzeugen Sie per Rechtsklick den Kunden 102 „Zweirad Kettenblatt“ aus Dortmund mit 0.0 Prozent Rabatt und danach die Rechnung 1002 für diesen Kunden über 89.5 Euro. Rufen Sie anzeigen() auf und notieren Sie die Ausgabe.",
"loesung": "In BlueJ entstehen die beiden Objekte per Rechtsklick. Die Programmzeilen oben zeigen, was BlueJ dabei im Hintergrund ausführt.",
"eh": [
{
"p": 1,
"x": "vollständig und fachlich richtig (siehe Lösung)"
}
],
"space": 70,
"auto": true,
"lcode": "Kunde kunde1 = new Kunde(102, \"Zweirad Kettenblatt\", \"Dortmund\", 0.0);\nRechnung rechnung1 = new Rechnung(1002, kunde1, 89.5);\nrechnung1.anzeigen();"
},
{
"id": "12.1-M13-A4",
"afb": "II",
"p": 1,
"type": "open",
"q": "**Ausgabe vorhersagen**. ",
"loesung": "Erklärung: r2 kennt den Kunden k2 (Dortmund). r3 und r1 kennen beide den Kunden k1.",
"eh": [
{
"p": 1,
"x": "vollständig und fachlich richtig (siehe Lösung)"
}
],
"space": 70,
"auto": true,
"code": "Kunde k1 = new Kunde(101, \"Bäckerei Sonnenschein\", \"Köln\", 3.0);\nKunde k2 = new Kunde(102, \"Zweirad Kettenblatt\", \"Dortmund\", 0.0);\nRechnung r1 = new Rechnung(1001, k1, 150.0);\nRechnung r2 = new Rechnung(1002, k2, 89.5);\nRechnung r3 = new Rechnung(1003, k1, 420.0);\nSystem.out.println(r2.getKunde().getOrt());\nSystem.out.println(r3.getKunde().getFirma());\nSystem.out.println(r1.getKunde().getRabattProzent());",
"lines": false,
"lcode": "Kunde k1 = new Kunde(101, \"Bäckerei Sonnenschein\", \"Köln\", 3.0);\nKunde k2 = new Kunde(102, \"Zweirad Kettenblatt\", \"Dortmund\", 0.0);\nRechnung r1 = new Rechnung(1001, k1, 150.0);\nRechnung r2 = new Rechnung(1002, k2, 89.5);\nRechnung r3 = new Rechnung(1003, k1, 420.0);\nSystem.out.println(r2.getKunde().getOrt());\nSystem.out.println(r3.getKunde().getFirma());\nSystem.out.println(r1.getKunde().getRabattProzent());"
},
{
"id": "12.1-M13-A5",
"afb": "II",
"p": 2,
"type": "open",
"q": "**Die Rechnung fragt nach dem Rabatt**. Die Klasse Rechnung bekommt die Methode berechneRabattbetrag(). Sie fragt den Kunden nach seinem Rabatt in Prozent und berechnet daraus den Rabatt in Euro.\na) Ergänzen Sie die zwei Lücken.\nb) Tippen Sie die Methode in BlueJ ein und testen Sie sie. Rabattbetrag der Rechnung 1001 (150.0 Euro, Bäckerei Sonnenschein mit 3.0 Prozent):",
"loesung": "a) Die Lücken: kunde und prozent. b) 4.5 Euro (150.0 mal 3.0 geteilt durch 100).",
"eh": [
{
"p": 1,
"x": "a) Die Lücken: kunde und prozent."
},
{
"p": 1,
"x": "b) 4.5 Euro (150.0 mal 3.0 geteilt durch 100)."
}
],
"space": 100,
"auto": true,
"code": "public double berechneRabattbetrag() {\n    double prozent = this.________.getRabattProzent();\n    return this.rechnungsbetrag * ________ / 100;\n}",
"lines": false,
"lcode": "public double berechneRabattbetrag() {\n    double prozent = this.kunde.getRabattProzent();\n    return this.rechnungsbetrag * prozent / 100;\n}\nKunde k1 = new Kunde(101, \"Bäckerei Sonnenschein\", \"Köln\", 3.0);\nRechnung r1 = new Rechnung(1001, k1, 150.0);\nSystem.out.println(r1.berechneRabattbetrag());"
},
{
"id": "12.1-M13-A6",
"afb": "II",
"p": 4,
"type": "open",
"q": "**Die Anzeige erweitern**. Erweitern Sie die Methode anzeigen() der Klasse Rechnung um zwei Zeilen. Für die Rechnung 1001 soll die Ausgabe so aussehen:\nIhr Code (testen Sie ihn danach in BlueJ):",
"loesung": "Die Klasse Rechnung mit der Methode aus Aufgabe 5 und der erweiterten Anzeige: Erklärung: Die Rechnung ruft ihre eigene Methode mit `this.berechneRabattbetrag()` auf. Das Ergebnis wird in der Variablen rabatt gemerkt, weil es zweimal gebraucht wird.",
"eh": [
{
"p": 4,
"x": "vollständig und fachlich richtig (siehe Lösung)"
}
],
"space": 70,
"auto": true,
"lcode": "public class Rechnung {\n    private int rechnungsnummer;\n    private Kunde kunde;\n    private double rechnungsbetrag;\n\n    public Rechnung(int nummer, Kunde empfaenger, double betrag) {\n        this.rechnungsnummer = nummer;\n        this.kunde = empfaenger;\n        this.rechnungsbetrag = betrag;\n    }\n\n    public Kunde getKunde() {\n        return this.kunde;\n    }\n\n    public double berechneRabattbetrag() {\n        double prozent = this.kunde.getRabattProzent();\n        return this.rechnungsbetrag * prozent / 100;\n    }\n\n    public void anzeigen() {\n        System.out.println(\"Rechnung \" + this.rechnungsnummer);\n        System.out.println(\"an \" + this.kunde.getFirma() + \" in \" + this.kunde.getOrt());\n        System.out.println(\"Betrag: \" + this.rechnungsbetrag + \" Euro\");\n        double rabatt = this.berechneRabattbetrag();\n        System.out.println(\"Rabatt: \" + rabatt + \" Euro\");\n        System.out.println(\"Zahlbetrag: \" + (this.rechnungsbetrag - rabatt) + \" Euro\");\n    }\n}"
},
{
"id": "12.1-M13-A7",
"afb": "III",
"p": 3,
"type": "open",
"q": "**Zwei Rechnungen, ein Kunde**. Die Bäckerei Sonnenschein zieht nach Bonn um.\na) Welcher Ort steht in der Ausgabe von r1 und welcher in der Ausgabe von r3?\nb) Erklären Sie das Ergebnis. Wie viele Kunden-Objekte gibt es in diesem Programm?\nc) Welchen Vorteil hat das gegenüber der alten Lösung, bei der jede Rechnung den Empfänger als Text gespeichert hat?",
"loesung": "a) In beiden Ausgaben steht Bonn. **b)** Es gibt nur ein einziges Kunden-Objekt. Beide Rechnungen haben sich dasselbe Objekt gemerkt, keine Kopie. Wird der Ort an diesem Objekt geändert, sehen beide Rechnungen beim nächsten Nachfragen den neuen Ort. c) Die Adresse wird nur an einer Stelle gespeichert und nur an einer Stelle geändert. Es kann nicht passieren, dass eine Rechnung noch den alten Ort zeigt und eine andere schon den neuen.",
"eh": [
{
"p": 1,
"x": "a) vollständig und fachlich richtig (siehe Lösung)"
},
{
"p": 1,
"x": "b) vollständig und fachlich richtig (siehe Lösung)"
},
{
"p": 1,
"x": "c) vollständig und fachlich richtig (siehe Lösung)"
}
],
"space": 130,
"auto": true,
"code": "Kunde k1 = new Kunde(101, \"Bäckerei Sonnenschein\", \"Köln\", 3.0);\nRechnung r1 = new Rechnung(1001, k1, 150.0);\nRechnung r3 = new Rechnung(1003, k1, 420.0);\nk1.setOrt(\"Bonn\");\nr1.anzeigen();\nr3.anzeigen();",
"lines": false,
"lcode": "Kunde k1 = new Kunde(101, \"Bäckerei Sonnenschein\", \"Köln\", 3.0);\nRechnung r1 = new Rechnung(1001, k1, 150.0);\nRechnung r3 = new Rechnung(1003, k1, 420.0);\nk1.setOrt(\"Bonn\");\nr1.anzeigen();\nr3.anzeigen();"
},
{
"id": "12.1-M13-A8",
"afb": "III",
"p": 4,
"type": "open",
"q": "**Eine dritte Klasse**. Jede Rechnung wird von einer Mitarbeiterin oder einem Mitarbeiter der Buchhaltung bearbeitet. Schreiben Sie die Klasse Mitarbeiter mit den Attributen personalnummer (ganze Zahl) und name (Text), einem Konstruktor und dem Getter getName(). Erweitern Sie die Klasse Rechnung um das Attribut bearbeiter vom Typ Mitarbeiter und den Konstruktor um einen vierten Parameter. Die Methode anzeigen() gibt zusätzlich die Zeile „Bearbeitet von: …“ aus. Zeichnen Sie auch die neue Assoziation in das Klassendiagramm ein.",
"loesung": "Erklärung: Die zweite Assoziation funktioniert genau wie die erste. Eine Rechnung wird von genau einer Person bearbeitet, eine Person bearbeitet beliebig viele Rechnungen.",
"eh": [
{
"p": 4,
"x": "vollständig und fachlich richtig (siehe Lösung)"
}
],
"space": 70,
"auto": true,
"lcode": "public class Mitarbeiter {\n    private int personalnummer;\n    private String name;\n\n    public Mitarbeiter(int nummer, String mitarbeitername) {\n        this.personalnummer = nummer;\n        this.name = mitarbeitername;\n    }\n\n    public String getName() {\n        return this.name;\n    }\n}\npublic class Rechnung {\n    private int rechnungsnummer;\n    private Kunde kunde;\n    private double rechnungsbetrag;\n    private Mitarbeiter bearbeiter;\n\n    public Rechnung(int nummer, Kunde empfaenger, double betrag,\n                    Mitarbeiter sachbearbeiter) {\n        this.rechnungsnummer = nummer;\n        this.kunde = empfaenger;\n        this.rechnungsbetrag = betrag;\n        this.bearbeiter = sachbearbeiter;\n    }\n\n    public void anzeigen() {\n        System.out.println(\"Rechnung \" + this.rechnungsnummer);\n        System.out.println(\"an \" + this.kunde.getFirma() + \" in \" + this.kunde.getOrt());\n        System.out.println(\"Betrag: \" + this.rechnungsbetrag + \" Euro\");\n        System.out.println(\"Bearbeitet von: \" + this.bearbeiter.getName());\n    }\n}\npublic class Rechnungsprogramm {\n    public static void main(String[] args) {\n        Kunde k1 = new Kunde(101, \"Bäckerei Sonnenschein\", \"Köln\", 3.0);\n        Mitarbeiter m1 = new Mitarbeiter(7, \"Kim Schneider\");\n        Rechnung r1 = new Rechnung(1001, k1, 150.0, m1);\n        r1.anzeigen();\n    }\n}"
}
],
"ziel": "Die Lernenden verbinden zwei Klassen über ein Attribut vom Objekttyp, lesen die Assoziation mit Multiplizitäten im Klassendiagramm und programmieren Botschaften zwischen Objekten.",
"kopien": "Blatt M13 für alle.",
"vorbereitung": "Projekt wheresoft2 mit den Klassen Kunde und Rechnung als Sicherung in Moodle ablegen (für Lernende, die beim Tippen hängen bleiben).",
"stolpersteine": "Statt des Objekts wird ein Text übergeben (`new Rechnung(1001, \"Bäckerei Sonnenschein\", 150.0)`). Die Rechnung wird vor dem Kunden erzeugt. Direkter Zugriff `this.kunde.firma` statt `this.kunde.getFirma()`. Der Begriff Botschaft ist neu: immer wieder als „Methodenaufruf an einem anderen Objekt“ übersetzen."
};
