/* 12.2-E12 – Hinweise für die Lehrkraft */
window.LEHRKRAFT = window.LEHRKRAFT || {};
window.LEHRKRAFT["12.2-E12"] = {
 "ziel": "Die Lernenden schlüsseln Kennzahlen des Service-Monatsberichts mit GROUP BY nach Kategorie, Kunde und Mitarbeiter auf, filtern Gruppen mit HAVING und grenzen WHERE von HAVING ab.",
 "ablauf": [
  {
   "l": "Einstieg",
   "m": 8,
   "so": "Partnerarbeit",
   "x": "Problem-Werkstatt: „In welcher Kategorie gibt es die meisten Tickets?“ – eine Zahl reicht nicht mehr."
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
   "x": "GROUP BY, Spalten im SELECT und im GROUP BY, Sortieren von Gruppen, HAVING, WHERE vs. HAVING, Reihenfolge der Klauseln."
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
   "x": "Präsentation (Aufgabe 6 am Beamer), Fehler der Stunde (COUNT im WHERE), Kernsatz, Blitzcheck."
  }
 ],
 "kopien": "Keine; bei Bedarf Druckfassung über „Drucken“.",
 "vorbereitung": "Beamer, Rechner mit Browser (SQL-Labor mit der Servicedatenbank). Keine Installation nötig.",
 "stolpersteine": "Spalte im SELECT fehlt im GROUP BY. Aggregatfunktion im WHERE. HAVING vor GROUP BY. Gruppieren nach dem Primärschlüssel (jede Gruppe = 1 Zeile). NULL-Gruppe für einen Fehler gehalten.",
 "qa": []
};
