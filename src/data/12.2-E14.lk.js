/* 12.2-E14 – Hinweise für die Lehrkraft */
window.LEHRKRAFT = window.LEHRKRAFT || {};
window.LEHRKRAFT["12.2-E14"] = {
 "ziel": "Die Lernenden ergänzen den Service-Monatsbericht um Datensätze ohne Partner: Sie verwenden LEFT JOIN, finden fehlende Partner mit IS NULL und zählen mit COUNT(spalte) auch Gruppen mit 0.",
 "ablauf": [
  {
   "l": "Einstieg",
   "m": 8,
   "so": "Partnerarbeit",
   "x": "Problem-Werkstatt: „Welche Kunden haben sich nie gemeldet?“ – der INNER JOIN zeigt sie nicht."
  },
  {
   "l": "Code des Tages, Anknüpfen",
   "m": 10,
   "so": "Partnerarbeit",
   "x": "Code des Tages erklären, Vorwissen aktivieren, Selbsteinschätzung."
  },
  {
   "l": "Information",
   "m": 17,
   "so": "Plenum",
   "x": "INNER JOIN verliert Zeilen, LEFT JOIN, NULL bei fehlendem Partner, Reihenfolge der Tabellen, IS NULL statt = NULL, COUNT(spalte) vs. COUNT(*), SUM ohne Werte."
  },
  {
   "l": "Erarbeitung",
   "m": 35,
   "so": "Partnerarbeit mit Rollen",
   "x": "Basis: Aufgaben 1 und 2. Standard: 3 bis 6. Experte: 7."
  },
  {
   "l": "Auswertung, Sicherung, Reflexion",
   "m": 20,
   "so": "Plenum",
   "x": "Präsentation (Aufgabe 6 am Beamer), Fehler der Stunde (= NULL statt IS NULL), Kernsatz, Blitzcheck."
  }
 ],
 "kopien": "Keine; bei Bedarf Druckfassung über „Drucken“.",
 "vorbereitung": "Beamer, Rechner mit Browser (SQL-Labor mit der Servicedatenbank). Keine Installation nötig.",
 "stolpersteine": "= NULL statt IS NULL. Tabellen im LEFT JOIN vertauscht. COUNT(*) statt COUNT(t.ticketnr) beim Zählen mit 0. LEFT JOIN, wo INNER JOIN reicht.",
 "qa": []
};
