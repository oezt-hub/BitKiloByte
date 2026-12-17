/* 12.2-E07 – Hinweise für die Lehrkraft */
window.LEHRKRAFT = window.LEHRKRAFT || {};
window.LEHRKRAFT["12.2-E07"] = {
 "ziel": "Die Lernenden setzen das Relationenmodell der Schulungsdatenbank mit CREATE TABLE um, wählen Datentypen, legen Primär- und Fremdschlüssel fest und begründen die Reihenfolge.",
 "ablauf": [
  {
   "l": "Einstieg",
   "m": 8,
   "so": "Partnerarbeit",
   "x": "Problem-Werkstatt: Der Plan steht – aber die Datenbank ist leer. Womit fängt man an?"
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
   "x": "SQL-Befehlsgruppen, Datentypen, CREATE TABLE mit PRIMARY KEY und NOT NULL, FOREIGN KEY … REFERENCES, Reihenfolge, zusammengesetzter Schlüssel. Datenblatt der Schulungsdatenbank."
  },
  {
   "l": "Erarbeitung",
   "m": 35,
   "so": "Partnerarbeit mit Rollen",
   "x": "Basis: Aufgaben 1 und 2. Standard: 3 bis 6 (teilnehmer und kurs anlegen, Fehler finden, Reihenfolge). Experte: 7."
  },
  {
   "l": "Auswertung, Sicherung, Reflexion",
   "m": 20,
   "so": "Plenum",
   "x": "Präsentation (Aufgabe 4 am Beamer im SQL-Labor), Fehler der Stunde (fehlendes Komma), Kernsatz, Blitzcheck."
  }
 ],
 "kopien": "Keine; bei Bedarf Druckfassung über „Drucken“.",
 "vorbereitung": "Beamer, Rechner mit Browser (SQL-Labor). Keine Installation nötig.",
 "stolpersteine": "Fehlendes Komma vor FOREIGN KEY. raumnr als INTEGER. buchung mit Primärschlüssel nur auf kursnr. Fremdschlüssel auf eine noch nicht angelegte Tabelle.",
 "qa": []
};
