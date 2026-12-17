/* 12.2-E11 – Hinweise für die Lehrkraft */
window.LEHRKRAFT = window.LEHRKRAFT || {};
window.LEHRKRAFT["12.2-E11"] = {
 "ziel": "Die Lernenden ermitteln Kennzahlen für den Service-Monatsbericht mit COUNT, SUM, AVG, MIN und MAX, benennen Ergebnisspalten mit AS und unterscheiden COUNT(*) von COUNT(spalte).",
 "ablauf": [
  {
   "l": "Einstieg",
   "m": 8,
   "so": "Partnerarbeit",
   "x": "Problem-Werkstatt: „Wie viele Tickets hatten wir?“ – Herr Kaya will Zahlen statt Listen."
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
   "x": "COUNT(*), SUM, AVG, MIN, MAX, Alias mit AS, Aggregatfunktion mit WHERE, COUNT(spalte) und NULL, COUNT(DISTINCT)."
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
   "x": "Präsentation (Aufgabe 5 am Beamer), Fehler der Stunde (SUM statt COUNT zum Zählen), Kernsatz, Blitzcheck."
  }
 ],
 "kopien": "Keine; bei Bedarf Druckfassung über „Drucken“.",
 "vorbereitung": "Beamer, Rechner mit Browser (SQL-Labor mit der Servicedatenbank). Keine Installation nötig.",
 "stolpersteine": "SUM zum Zählen. Spalte ohne Klammern (SUM dauer_min). Aggregatfunktion im WHERE. COUNT(spalte) und NULL verwechselt. Kunden mehrfach gezählt.",
 "qa": []
};
