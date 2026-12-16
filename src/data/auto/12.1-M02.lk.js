window.LEHRKRAFT = window.LEHRKRAFT || {};
window.LEHRKRAFT["12.1-M02"] = {
"auto": true,
"ablauf": [
{
"l": "Wiederholungseinstieg",
"m": 10,
"so": "Einzelarbeit / Partnerarbeit",
"x": "Drei Fragen zu M01, Grundgerüst an die Tafel."
},
{
"l": "Information",
"m": 20,
"so": "Plenum",
"x": "Aufbau einer Deklaration Wort für Wort, Tabelle der Datentypen, Namensregeln."
},
{
"l": "Arbeitsphase",
"m": 45,
"so": "Einzelarbeit / Partnerarbeit",
"x": "Basis allein, ab Aufgabe 3 am Rechner. Standard zu zweit."
},
{
"l": "Sicherung und Reflexion",
"m": 15,
"so": "Plenum",
"x": "Aufgabe 1 f) und h) diskutieren (Ziffern sind nicht immer Zahlen), Aufgabe 5 auflösen."
}
],
"qa": [],
"pool": [
{
"id": "12.1-M02-A1",
"afb": "I",
"p": 8,
"type": "open",
"q": "**Den passenden Datentyp wählen**. Schreiben Sie hinter jeden Wert den Datentyp: int, double, String oder boolean.\na) Rechnungsnummer 1001:\nb) Rechnungsbetrag 150,50 Euro:\nc) Firmenname „Zweirad Kettenblatt“:\nd) Rechnung bezahlt (ja oder nein):\ne) Anzahl der Beschäftigten:\nf) Postleitzahl 01067:\ng) Rabatt 2,5 Prozent:\nh) Telefonnummer 0221 5550100:",
"loesung": "a) int, b) double, c) String, d) boolean, e) int, f) String, g) double, h) String. Erklärung zu f) und h): Mit Postleitzahl und Telefonnummer wird nicht gerechnet. Die führende Null ginge bei einer Zahl verloren. Leerzeichen sind in einer Zahl nicht erlaubt.",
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
},
{
"p": 1,
"x": "e) vollständig und fachlich richtig (siehe Lösung)"
},
{
"p": 1,
"x": "f) vollständig und fachlich richtig (siehe Lösung)"
},
{
"p": 1,
"x": "g) vollständig und fachlich richtig (siehe Lösung)"
},
{
"p": 1,
"x": "h) vollständig und fachlich richtig (siehe Lösung)"
}
],
"space": 280,
"auto": true
},
{
"id": "12.1-M02-A2",
"afb": "I",
"p": 4,
"type": "open",
"q": "**Lückencode**. Ergänzen Sie die fünf Lücken in der Klasse Kunde.\nIhr Code (testen Sie ihn danach in BlueJ):",
"loesung": "Erklärung: Die Kundennummer ist eine ganze Zahl (int). Als Name für den Firmennamen passt firma (auch firmenname ist richtig). Vor jedem Attribut steht private. Ein Rabatt wie 2.5 braucht double. Am Ende der letzten Zeile fehlte das Semikolon.",
"eh": [
{
"p": 4,
"x": "vollständig und fachlich richtig (siehe Lösung)"
}
],
"space": 70,
"auto": true,
"code": "public class Kunde {\n    private ________ kundennummer;\n    private String ________;          // Firmenname\n    ________ String ort;\n    private ________ rabattProzent;   // zum Beispiel 2.5\n    private boolean stammkunde____\n}",
"lines": false,
"lcode": "public class Kunde {\n    private int kundennummer;\n    private String firma;             // Firmenname\n    private String ort;\n    private double rabattProzent;     // zum Beispiel 2.5\n    private boolean stammkunde;\n}"
},
{
"id": "12.1-M02-A3",
"afb": "I",
"p": 4,
"type": "open",
"q": "**Attribute in BlueJ**. Ergänzen Sie in Ihrer Klasse Rechnung die vier Attribute aus dem Informationsteil (ohne Startwerte). Übersetzen Sie. Erzeugen Sie ein Objekt und inspizieren Sie es. Notieren Sie die angezeigten Werte.\na) rechnungsnummer =\nb) empfaenger =\nc) rechnungsbetrag =\nd) bezahlt =",
"loesung": "a) 0, b) null, c) 0.0, d) false. Erklärung: Ohne Startwert vergibt Java Standardwerte. null bedeutet, dass noch kein Text vorhanden ist.",
"eh": [
{
"p": 1,
"x": "a) 0"
},
{
"p": 1,
"x": "b) null"
},
{
"p": 1,
"x": "c) 0.0"
},
{
"p": 1,
"x": "d) false. Erklärung: Ohne Startwert vergibt Java Standardwerte. null bedeutet, dass noch kein Text vorhanden ist."
}
],
"space": 160,
"auto": true
},
{
"id": "12.1-M02-A4",
"afb": "II",
"p": 6,
"type": "open",
"q": "**Namen prüfen**. Beurteilen Sie jeden Namen für ein Attribut: „in Ordnung“, „Fehler“ oder „erlaubt, aber unschön“. Begründen Sie kurz.\na) `rechnungsBetrag`\nb) `2teRechnung`\nc) `kunden nummer`\nd) `class`\ne) `Ort`\nf) `x`",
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
},
{
"p": 1,
"x": "e) vollständig und fachlich richtig (siehe Lösung)"
},
{
"p": 1,
"x": "f) vollständig und fachlich richtig (siehe Lösung)"
}
],
"space": 220,
"auto": true
},
{
"id": "12.1-M02-A5",
"afb": "II",
"p": 11,
"type": "open",
"q": "**Fehlersuche**. Die Klasse Artikel enthält fünf Fehler. Notieren Sie die Zeilennummer, den Fehler und die richtige Schreibweise.",
"loesung": "Siehe Lösung im Blatt.",
"eh": [
{
"p": 10,
"x": "vollständig und fachlich richtig (siehe Lösung)"
},
{
"p": 1,
"x": "vollständig und fachlich richtig (siehe Lösung)"
}
],
"space": 100,
"auto": true,
"code": "public class Artikel {\n    private int artikelnummer\n    private string bezeichnung;\n    private double preis = 19,99;\n    private boolean lieferbar = \"true\";\n    private int 2teNummer;\n}",
"lines": false,
"lcode": "public class Artikel {\n    private int artikelnummer;\n    private String bezeichnung;\n    private double preis = 19.99;\n    private boolean lieferbar = true;\n    private int zweiteNummer;\n}"
},
{
"id": "12.1-M02-A6",
"afb": "II",
"p": 4,
"type": "open",
"q": "**Die Klasse Kunde fertigstellen**. Ergänzen Sie in BlueJ die Klasse Kunde um die Attribute kundennummer, firma, ort und rabattProzent. Geben Sie dem Attribut ort den Startwert \"unbekannt\" und dem Attribut rabattProzent den Startwert 0.0. Erzeugen Sie ein Objekt und kontrollieren Sie die Werte mit Inspizieren.\nIhr Code (testen Sie ihn danach in BlueJ):",
"loesung": "Beim Inspizieren zeigt BlueJ: kundennummer = 0, firma = null, ort = \"unbekannt\", rabattProzent = 0.0.",
"eh": [
{
"p": 4,
"x": "vollständig und fachlich richtig (siehe Lösung)"
}
],
"space": 70,
"auto": true,
"lcode": "public class Kunde {\n    private int kundennummer;\n    private String firma;\n    private String ort = \"unbekannt\";\n    private double rabattProzent = 0.0;\n}"
},
{
"id": "12.1-M02-A7",
"afb": "III",
"p": 4,
"type": "open",
"q": "**Java rechnet anders als gedacht**. Öffnen Sie in BlueJ im Menü **Ansicht** die **Direkteingabe**. Tippen Sie die Ausdrücke einzeln ein und drücken Sie die Eingabetaste. Notieren Sie das Ergebnis und versuchen Sie eine Erklärung.\na) `2147483647 + 1`\nb) `7 / 2`\nc) `7.0 / 2`\nd) `0.1 + 0.2`",
"loesung": "**Ergebnisse (Reihenfolge a bis d):**\n`-2147483648\n3\n3.5\n0.30000000000000004`",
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
"auto": true,
"lcode": "System.out.println(2147483647 + 1);\nSystem.out.println(7 / 2);\nSystem.out.println(7.0 / 2);\nSystem.out.println(0.1 + 0.2);"
},
{
"id": "12.1-M02-A8",
"afb": "III",
"p": 3,
"type": "open",
"q": "**Entscheiden und begründen**. Wählen Sie einen Datentyp und begründen Sie Ihre Wahl.\na) die Menge eines Artikels auf einer Rechnung (ganze Stück)\nb) die Artikelnummer „A-1007“\nc) die IBAN eines Kunden",
"loesung": "a) int: Es gibt nur ganze Stück. b) String: Die Nummer enthält einen Buchstaben und einen Bindestrich. c) String: Die IBAN enthält Buchstaben (DE), ist zu lang für int und es wird nicht mit ihr gerechnet.",
"eh": [
{
"p": 1,
"x": "a) int: Es gibt nur ganze Stück."
},
{
"p": 1,
"x": "b) String: Die Nummer enthält einen Buchstaben und einen Bindestrich."
},
{
"p": 1,
"x": "c) String: Die IBAN enthält Buchstaben (DE), ist zu lang für int und es wird nicht mit ihr gerechnet."
}
],
"space": 130,
"auto": true
}
],
"ziel": "Die Lernenden deklarieren Attribute mit den Datentypen int, double, String und boolean, wählen den passenden Datentyp begründet aus und initialisieren Attribute.",
"kopien": "Blatt M02 für alle.",
"vorbereitung": "Projekt wheresoft aus der Vorstunde muss vorhanden sein. Ersatzprojekt in Moodle bereitstellen."
};
