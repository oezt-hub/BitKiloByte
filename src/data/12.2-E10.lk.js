/* 12.2-E10 – Hinweise für die Lehrkraft */
window.LEHRKRAFT = window.LEHRKRAFT || {};
window.LEHRKRAFT["12.2-E10"] = {
 "ziel": "Die Lernenden sortieren Abfrageergebnisse, suchen mit LIKE nach Mustern, mit BETWEEN in Bereichen, blenden Doppelte aus und finden leere Felder mit IS NULL.",
 "ablauf": [
  {
   "l": "Einstieg",
   "m": 8,
   "so": "Partnerarbeit",
   "x": "Problem-Werkstatt: Frau Demir sucht einen Kurs, dessen Titel sie nicht mehr genau weiß."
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
   "x": "ORDER BY (ASC/DESC, mehrere Spalten), LIKE mit % und _, BETWEEN, DISTINCT, NULL und IS NULL."
  },
  {
   "l": "Erarbeitung",
   "m": 35,
   "so": "Partnerarbeit mit Rollen",
   "x": "Basis: Aufgaben 1 und 2. Standard: 3 bis 6. Experte: 7 (Klammern bei AND/OR)."
  },
  {
   "l": "Auswertung, Sicherung, Reflexion",
   "m": 20,
   "so": "Plenum",
   "x": "Präsentation (Aufgabe 4 am Beamer), Fehler der Stunde (= NULL statt IS NULL), Kernsatz, Blitzcheck."
  }
 ],
 "kopien": "Keine; bei Bedarf Druckfassung über „Drucken“.",
 "vorbereitung": "Beamer, Rechner mit Browser (SQL-Labor). Keine Installation nötig.",
 "stolpersteine": "LIKE ohne Platzhalter oder = statt LIKE. ORDER BY vor WHERE. = NULL statt IS NULL. AND/OR ohne Klammern.",
 "qa": []
};
