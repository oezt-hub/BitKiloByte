/* 12.2-E13 – Hinweise für die Lehrkraft */
window.LEHRKRAFT = window.LEHRKRAFT || {};
window.LEHRKRAFT["12.2-E13"] = {
 "ziel": "Die Lernenden verbinden die Tabellen der Servicedatenbank mit INNER JOIN über Fremd- und Primärschlüssel, verwenden Tabellen-Kurznamen und werten verbundene Daten mit WHERE und GROUP BY aus.",
 "ablauf": [
  {
   "l": "Einstieg",
   "m": 8,
   "so": "Partnerarbeit",
   "x": "Problem-Werkstatt: „Kundennummer 503 – wer ist das?“ – Der Bericht soll Namen statt Nummern zeigen."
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
   "x": "INNER JOIN … ON, Fremdschlüssel = Primärschlüssel, Kurznamen (Alias), mehrdeutige Spalten, JOIN mit WHERE und GROUP BY, drei Tabellen."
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
   "x": "Präsentation (Aufgabe 5 am Beamer), Fehler der Stunde (JOIN über die falsche Spalte), Kernsatz, Blitzcheck."
  }
 ],
 "kopien": "Keine; bei Bedarf Druckfassung über „Drucken“.",
 "vorbereitung": "Beamer, Rechner mit Browser (SQL-Labor mit der Servicedatenbank). Keine Installation nötig.",
 "stolpersteine": "ON über die falsche Spalte (ticketnr = kundennr). Mehrdeutige Spalte ohne Tabellennamen. WHERE vor dem JOIN. Fehlende Zeilen beim INNER JOIN für einen Fehler gehalten.",
 "qa": []
};
