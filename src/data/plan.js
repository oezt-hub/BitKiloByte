/* Reihenplan, Phasen der vollständigen Handlung und Kompetenzen.
   - folge: Reihenfolge der Doppelstunden (Vorschlag). Einträge sind Blatt-IDs oder Puffer/Wiederholungen
     { key, typ: "puffer" | "wdh", r: Reihe, t: Text, ids: wiederholte Blätter, min: 45 für Einzelstunden }.
     Ohne Datum: Jede Doppelstunde hat ein freies Textfeld, das die Lehrkraft beschreiben oder leer lassen kann.
   - klassen: je Kurs eigene Reihenfolge, Stelle „Hier sind wir“ und Texte (Änderungen der Lehrkraft bleiben auf dem Gerät)
   - schritte: je Blatt das Teilproblem (a), der Beitrag zum Handlungsprodukt (b), die Phasen der vollständigen Handlung (vh)
     und die Kompetenzen (k) laut Bildungsplan */
window.PLAN = {
  schuljahr: "2026/27",
  folge: [
    "12.1-E01", "12.1-E02", "12.1-E03", "12.1-E04", "12.1-E05", "12.1-A1",
    "12.1-E07", "12.1-E08", "12.1-E09", "12.1-A2",
    "12.1-E10", "12.1-E11", "12.1-E12", "12.1-E12b", "12.1-A3",
    "12.1-E13", "12.1-E21", "12.1-E15", "12.1-E16", "12.1-A4",
    "12.1-E17", "12.1-E18", "12.1-E19", "12.1-E20", "12.1-E22",
    "12.2-E01", "12.2-E02", "12.2-E03", "12.2-E04", "12.2-E05", "12.2-A5",
    "12.2-E07", "12.2-E08", "12.2-E09", "12.2-E10", "12.2-A6",
    "12.2-E11", "12.2-E12", "12.2-E13", "12.2-E14", "12.2-A7"
  ],
  klassen: {
    WG12a: {
      here: "12.1-E05",
      folge: [
        "12.1-E01", "12.1-E02", "12.1-E03", "12.1-E04", "12.1-E05", "12.1-A1",
        "12.1-E07", { key: "W1", typ: "wdh", r: "12.1-R2", t: "Wiederholung Methoden (Einzelstunde)", ids: ["12.1-E07"], min: 45 }, "12.1-E08", "12.1-E09", "12.1-A2",
        "12.1-E10", "12.1-E11", "12.1-E12", "12.1-E12b", "12.1-A3",
        "12.1-E13", "12.1-E21", "12.1-E15", "12.1-E16", "12.1-A4",
        "12.1-E17", "12.1-E18", "12.1-E19", "12.1-E20", "12.1-E22",
        "12.2-E01", "12.2-E02", "12.2-E03", "12.2-E04", "12.2-E05", "12.2-A5",
        "12.2-E07", "12.2-E08", "12.2-E09", "12.2-E10", "12.2-A6",
        "12.2-E11", "12.2-E12", "12.2-E13", "12.2-E14", "12.2-A7"
      ]
    },
    WG12b: { here: "12.1-E05" }
  },

  phasen: [
    { nr: 1, kurz: "Informieren", name: "Informieren / Planen" },
    { nr: 2, kurz: "Entscheiden", name: "Entscheiden" },
    { nr: 3, kurz: "Ausführen", name: "Ausführen" },
    { nr: 4, kurz: "Kontrollieren", name: "Kontrollieren" },
    { nr: 5, kurz: "Bewerten", name: "Bewerten / Reflektieren" }
  ],
  /* So verteilen sich die Phasen auch innerhalb jeder Doppelstunde */
  phasenImBlatt: { S: [1], E: [1], I: [1], A: [2, 3], V: [4], K: [4], R: [5] },

  lernsituationen: {},

  /* a = Teilproblem, b = Beitrag zum Handlungsprodukt, vh = Schwerpunkt-Phasen, k = Kompetenzen.
     Über die Reihe: erste Doppelstunde Informieren/Planen, Mitte Entscheiden/Ausführen, Abnahme Kontrollieren/Bewerten. */
  schritte: {
    "12.1-E01": { a: "Was ist eine Rechnung im Programm?", b: "Bauplan: Klassendiagramm und Klasse Rechnung", vh: [1], k: ["G1", "G2"] },
    "12.1-E02": { a: "Was muss eine Rechnung speichern?", b: "Attribute mit Datentypen", vh: [1, 2], k: ["G1", "G2"] },
    "12.1-E03": { a: "Die Buchhaltung will etwas sehen", b: "Anzeige der Rechnung mit Bruttobetrag", vh: [3], k: ["G2", "G7"] },
    "12.1-E04": { a: "Beträge selbst eintippen", b: "Eingabe über die Tastatur", vh: [3], k: ["G7"] },
    "12.1-E05": { a: "Echte Rechnungen erzeugen", b: "Konstruktor, Rechnungs-Objekte und Testprogramm", vh: [2, 3], k: ["G3"] },
    "12.1-A1": { a: "Die Buchhaltung nimmt die Klasse ab", b: "Getestete Klasse Rechnung, Code erklärt", vh: [4, 5], k: ["G1", "G2", "G3", "G7"] },
    "12.1-E07": { a: "Jedes Bonuskonto zeigt sich gleich an", b: "Methode anzeigen() ohne Parameter", vh: [1], k: ["G4"] },
    "12.1-E08": { a: "Punkte buchen, Wert in Euro", b: "Methoden mit Parameter und Rückgabewert", vh: [2, 3], k: ["G4"] },
    "12.1-E09": { a: "Nie wieder ein Minus-Konto", b: "Datenkapselung, Getter, Setter, Prüfung", vh: [3], k: ["G5", "G4"] },
    "12.1-A2": { a: "Frau Roth nimmt das Bonuskonto ab", b: "Getestete Klasse Bonuskonto, Code erklärt", vh: [4, 5], k: ["G4", "G5"] },
    "12.1-E10": { a: "Päckchen oder Paket – auch genau bei 2 kg", b: "Kostenregel mit if und else", vh: [1, 2], k: ["G6"] },
    "12.1-E11": { a: "Preisstaffel, Express und Abholung", b: "else if und switch-case", vh: [2, 3], k: ["G6"] },
    "12.1-E12": { a: "Das Menü soll wiederkommen", b: "Menü mit do-while, Eingabeprüfung mit while", vh: [3], k: ["V5", "G6"] },
    "12.1-E12b": { a: "Ein Etikett für jedes Paket", b: "Zählschleife for", vh: [3], k: ["V5", "G6"] },
    "12.1-A3": { a: "Herr Nowak nimmt den Versandkostenrechner ab", b: "Getesteter Versandkostenrechner, Code erklärt", vh: [4, 5], k: ["G6", "V5"] },
    "12.1-E13": { a: "Wer liefert diesen Artikel?", b: "Artikel kennt ein Lieferant-Objekt", vh: [1], k: ["V1"] },
    "12.1-E21": { a: "Die Warenausgänge der Woche auswerten", b: "Arrays mit for und length", vh: [2, 3], k: ["V4", "V5"] },
    "12.1-E15": { a: "Beliebig viele Artikel im Lager", b: "ArrayList und for-each", vh: [3], k: ["V3", "V4", "V5"] },
    "12.1-E16": { a: "Warenausgang buchen, Nachbestellliste erstellen", b: "Suchen, Aktualisieren und Filtern", vh: [3, 4], k: ["V5", "V4"] },
    "12.1-A4": { a: "Herr Lindner nimmt die Lagerverwaltung ab", b: "Getestete Lagerverwaltung, Code erklärt", vh: [4, 5], k: ["V4", "V5"] },
    "12.1-E14": { a: "Was passiert bei lager.auslagern(2001, 5)?", b: "Ablauf im Sequenzdiagramm (Reserve)", vh: [1, 4], k: ["V2", "V1"] },
    "12.1-E17": { a: "Doppelter Code bei zwei Kundenarten", b: "Oberklasse Kunde, extends", vh: [1, 2, 3], k: ["V6"] },
    "12.1-E18": { a: "Jede Kundenart hat ihren eigenen Rabatt", b: "Methoden überschreiben", vh: [3, 4, 5], k: ["V7", "V6"] },
    "12.1-E19": { a: "„drei“ statt 3 – Absturz", b: "Eingabefehler mit try und catch", vh: [1, 2, 3], k: ["V9"] },
    "12.1-E20": { a: "Fenster statt Terminal", b: "Dialogfenster", vh: [3, 4, 5], k: ["V8", "V9"] },
    "12.1-E22": { a: "Ein Fenster, das auf Klicks reagiert", b: "Buchungsfenster mit Ereignissteuerung", vh: [1, 3, 4, 5], k: ["V8", "V9"] },
    "12.2-E01": { a: "Vier Fahrzeuge, obwohl es drei sind", b: "Redundanz und Konsistenz, Fahrtenbuch in Tabellen zerlegt", vh: [1], k: ["D1", "D2"] },
    "12.2-E02": { a: "Erst der Plan, dann die Tabellen", b: "ER-Diagramm Mitarbeiter – Fahrt", vh: [1, 2], k: ["D3"] },
    "12.2-E03": { a: "Wer darf welches Fahrzeug fahren?", b: "ER-Modell mit 1:1, 1:n und n:m", vh: [2], k: ["D3"] },
    "12.2-E04": { a: "Die Datenbank kennt nur Tabellen", b: "Relationenmodell der Fuhrpark-Datenbank", vh: [3], k: ["D4", "D2"] },
    "12.2-E05": { a: "Die Werkstattliste", b: "Tabellen in der 3. Normalform", vh: [3, 4], k: ["D5", "D1"] },
    "12.2-A5": { a: "Frau Demir nimmt den Entwurf der Schulungsdatenbank ab", b: "ER-Modell und Relationenmodell aus einer Situation", vh: [4, 5], k: ["D3", "D4", "D5"] },
    "12.2-E07": { a: "Der Plan steht – die Datenbank ist noch leer", b: "CREATE TABLE mit Primär- und Fremdschlüsseln", vh: [1, 3], k: ["D6"] },
    "12.2-E08": { a: "Anmeldung, Raumwechsel, Absage", b: "INSERT, UPDATE, DELETE", vh: [3], k: ["D7"] },
    "12.2-E09": { a: "Wer aus dem Vertrieb macht eine Schulung?", b: "SELECT mit Projektion und Selektion", vh: [2, 3], k: ["D8"] },
    "12.2-E10": { a: "Sortiert und nach Muster", b: "ORDER BY, LIKE, BETWEEN, DISTINCT, IS NULL", vh: [3], k: ["D8"] },
    "12.2-A6": { a: "Herr Okafor nimmt die Schulungsdatenbank mit Testfällen ab", b: "Testfälle in SQL formuliert", vh: [4, 5], k: ["D6", "D7", "D8"] },
    "12.2-E11": { a: "Die Kennzahlen des Monats", b: "COUNT, SUM, AVG, MIN, MAX", vh: [1, 3], k: ["D9"] },
    "12.2-E12": { a: "Tickets je Kategorie, Kunde und Mitarbeiter", b: "GROUP BY und HAVING", vh: [3], k: ["D9"] },
    "12.2-E13": { a: "Ticketlisten mit Firmen und Bearbeitern", b: "INNER JOIN", vh: [3], k: ["D10"] },
    "12.2-E14": { a: "Kunden ohne Ticket, Tickets ohne Bearbeiter", b: "LEFT JOIN und IS NULL", vh: [3, 4], k: ["D10"] },
    "12.2-A7": { a: "Herr Kaya nimmt den Service-Monatsbericht ab", b: "Geprüfte Abfragen für den Bericht", vh: [4, 5], k: ["D8", "D9", "D10"] }
  },

  kompetenzen: {
    G1: { hj: "11.2", bereich: "Grundelemente der Objektorientierung", text: "Klasse und Objekt unterscheiden, Attribute mit passenden Datentypen festlegen (Bezug zur Betriebswirtschaft, z. B. Rechnung, Kunde)" },
    G2: { hj: "11.2", bereich: "Grundelemente der Objektorientierung", text: "Klassendiagramme mit der UML lesen und erstellen und in einer objektorientierten Programmiersprache implementieren" },
    G3: { hj: "11.2", bereich: "Grundelemente / Erweiterung der Objektorientierung", text: "Konstruktoren (auch mit Parametern) schreiben und Objekte erzeugen" },
    G4: { hj: "11.2", bereich: "Grundelemente der Objektorientierung", text: "Methoden (Operationen) mit Parametern und Rückgabewerten implementieren und aufrufen" },
    G5: { hj: "11.2", bereich: "Erweiterung der Objektorientierung", text: "Sichtbarkeit und Kapselung umsetzen (private Attribute, Getter und Setter)" },
    G6: { hj: "11.2", bereich: "Kontrollstrukturen in Methoden", text: "Sequenz und Auswahlstruktur einsetzen und Abläufe, z. B. mit Struktogrammen, modellieren" },
    G7: { hj: "11.2", bereich: "Implementierung", text: "Werte einlesen und ausgeben, notwendige Typkonvertierungen beachten, Programme testen und Fehler beheben (Debugging)" },
    V1: { hj: "12.1", bereich: "Botschaften zwischen Objekten verschiedener Klassen", text: "Interaktionen zwischen Objekten unterschiedlicher Klassen modellieren und implementieren" },
    V2: { hj: "12.1", bereich: "Botschaften zwischen Objekten verschiedener Klassen", text: "Dynamisches Verhalten mit Sequenzdiagrammen darstellen" },
    V3: { hj: "12.1", bereich: "Objektsammlungen", text: "1..*-Assoziationen im Klassendiagramm modellieren und implementieren" },
    V4: { hj: "12.1", bereich: "Objektsammlungen", text: "Die Objektsammlung ArrayList als dynamische Struktur nutzen" },
    V5: { hj: "12.1", bereich: "Objektsammlungen", text: "Kopfgesteuerte Schleifen (while, for-each) in Verbindung mit ArrayLists einsetzen, z. B. zur Suche oder Aktualisierung einer Liste" },
    V6: { hj: "12.1", bereich: "Generalisierung / Spezialisierung", text: "Vererbung in UML darstellen und Attribute und Methoden vererben, um Redundanzen zu verringern und Wiederverwendbarkeit zu gewährleisten" },
    V7: { hj: "12.1", bereich: "Generalisierung / Spezialisierung", text: "Methoden überschreiben und abstrakte Klassen einsetzen" },
    V8: { hj: "12.1", bereich: "Erweiterte grafische Benutzerschnittstellen", text: "Weitere GUI-Elemente (Dialogfenster, Combobox) nutzen und Ereignisse steuern" },
    V9: { hj: "12.1", bereich: "Erweiterte grafische Benutzerschnittstellen", text: "Eingabefehler mit Ausnahmebehandlung (try und catch) abfangen" },
    D1: { hj: "12.2", bereich: "Datenbankentwurf", text: "Redundanzen und Anomalien der konventionellen Datenspeicherung erkennen und durch redundanzfreie Speicherung vermeiden" },
    D2: { hj: "12.2", bereich: "Datenbankentwurf", text: "Grundelemente einer relationalen Datenbank benennen (Tabelle, Datensatz, Attribut, Primär- und Fremdschlüssel)" },
    D3: { hj: "12.2", bereich: "Datenbankentwurf", text: "Entity-Relationship-Modelle für betriebswirtschaftliche Aufgabenstellungen erstellen (Entitätstypen, Attribute, Beziehungen, Kardinalitäten)" },
    D4: { hj: "12.2", bereich: "Datenbankentwurf", text: "Aus ER-Modellen nach festen Regeln Relationenmodelle ableiten" },
    D5: { hj: "12.2", bereich: "Datenbankentwurf", text: "Relationenmodelle bis zur dritten Normalform normalisieren und unnötige Redundanzen ausschließen" },
    D6: { hj: "12.2", bereich: "Relationenmodell und Realisierung", text: "Relationenmodelle mit einem Datenbankmanagementsystem in physikalische Datenbanken umsetzen (CREATE TABLE)" },
    D7: { hj: "12.2", bereich: "Abfragen mit SQL", text: "Änderungsabfragen (DML) entwickeln: Einfügen (INSERT), Ändern (UPDATE), Löschen (DELETE)" },
    D8: { hj: "12.2", bereich: "Abfragen mit SQL", text: "Auswahlabfragen mit SELECT entwickeln: Projektion und Selektion" },
    D9: { hj: "12.2", bereich: "Abfragen mit SQL", text: "Kennzahlen mit Aggregatfunktionen und Gruppierung ermitteln" },
    D10: { hj: "12.2", bereich: "Abfragen mit SQL", text: "Abfragen über mehrere Tabellen mit INNER JOIN und LEFT JOIN formulieren" },
    U1: { hj: "12", bereich: "übergreifend", text: "Den Softwareentwicklungsprozess (Modellierung und Implementierung) an betriebswirtschaftlichen Aufgabenstellungen anwenden und Ergebnisse präsentieren" }
  }
};
