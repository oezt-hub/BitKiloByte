/* 12.1-E22 – Hinweise für die Lehrkraft */
window.LEHRKRAFT = window.LEHRKRAFT || {};
window.LEHRKRAFT["12.1-E22"] = {
 "ziel": "Die Lernenden erklären das Prinzip der Ereignissteuerung und programmieren die Reaktionen eines Fensters mit ActionListener, actionPerformed und getSource.",
 "ablauf": [
  {
   "l": "Einstieg",
   "m": 8,
   "so": "Partnerarbeit",
   "x": "Frau Demirs Wunsch: alles in einem Fenster, das offen bleibt."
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
   "x": "Fensterteile (JFrame, JLabel, JTextField, JComboBox, JButton), GridLayout, Ereigniskette Klick → actionPerformed → getSource → Methode."
  },
  {
   "l": "Erarbeitung",
   "m": 35,
   "so": "Partnerarbeit mit Rollen",
   "x": "Aufgaben 1–6; 3 und 5 am Rechner im Code-Fenster (das Fenster erscheint unter dem Terminal)."
  },
  {
   "l": "Auswertung, Sicherung, Reflexion",
   "m": 20,
   "so": "Plenum",
   "x": "Präsentation (Basis: Aufgabe 3, sonst Aufgabe 5), Fehler der Stunde (Vergleich mit der Aufschrift statt mit der Schaltfläche), Kernsatz, Blitzcheck, Exit-Ticket."
  }
 ],
 "kopien": "Keine; bei Bedarf Druckfassung über „Drucken“.",
 "vorbereitung": "Beamer. Das Fenster läuft im Code-Fenster von ByteBach unter dem Terminal (BlueJ-Anleitungen: BlueJ-Ecke).",
 "stolpersteine": "addActionListener vergessen: Der Klick bewirkt nichts, Java meldet keinen Fehler. actionPerformed nicht public oder falsch geschrieben. getText() direkt als int. e.getSource() == \"Buchen\" statt == buchenKnopf. Ohne setLayout zeigt das Fenster nur den zuletzt hinzugefügten Teil. Nach einer Codeänderung das alte Fenster nicht geschlossen (in BlueJ).",
 "qa": []
};
