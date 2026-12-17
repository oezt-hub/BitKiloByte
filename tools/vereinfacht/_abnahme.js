/* Gemeinsame vereinfachte Texte der Abnahme-Blätter („So läuft die Abnahme“).
   fuer = „für die Buchhaltung“ o. Ä. (nur Java-Abnahmen); art = undefined (Java) | "sql" | "entwurf" */
module.exports = function (fuer, art) {
  const ablauf = art === "entwurf" ? {
    "info.0.blocks.1.items.0": "**Testen:** Lesen Sie zuerst die Checkliste „Fertig ist es, wenn …“. Haken Sie am Ende ab, was Ihr Entwurf erfüllt.",
    "info.0.blocks.1.items.1": "**Entwerfen:** Machen Sie aus der Beschreibung Schritt für Schritt das ER-Modell. Dann das Relationenmodell. Genau wie in der Reihe.",
    "info.0.blocks.1.items.2": "**Prüfen:** Prüfen Sie jede Tabelle mit den drei Normalformen.",
    "info.0.blocks.1.items.3": "**Rückfragen beantworten:** Der Auftraggeber fragt: Warum steht jede Angabe nur einmal? Warum können sich die Daten nicht widersprechen?",
    "info.0.blocks.1.items.4": "**Nachbessern:** Schreiben Sie Fehler auf. Beheben Sie sie.",
    "aufgaben.0.hints.0": "Prüfen heißt: Zeigen Sie für jeden Punkt die Stelle in Ihrem Entwurf, die ihn erfüllt.",
    "aufgaben.0.hints.1": "Lesen Sie die Situation Satz für Satz. Ist jedes wichtige Nomen ein Entitätstyp oder ein Attribut geworden?"
  } : art === "sql" ? {
    "info.0.blocks.1.items.0": "**Testen:** Gehen Sie die Checkliste „Fertig ist es, wenn …“ durch.",
    "info.0.blocks.1.items.1": "**Ausführen und prüfen:** Jeder Testfall ist ein SQL-Befehl. Führen Sie ihn aus. ▶ Prüfen zeigt, ob das Ergebnis stimmt.",
    "info.0.blocks.1.items.2": "**Übergeben:** Erklären Sie dem Auftraggeber Ihre Befehle. Sprechen Sie in ganzen Sätzen.",
    "info.0.blocks.1.items.3": "**Rückfragen beantworten:** Der Auftraggeber fragt nach: Warum haben Sie das so gelöst?",
    "info.0.blocks.1.items.4": "**Nachbessern:** Schreiben Sie Fehler auf. Beheben Sie sie.",
    "aufgaben.0.hints.0": "Testen heißt: ausprobieren. Dann das Ergebnis mit dem vergleichen, was Sie erwartet haben. Nur hinschauen reicht nicht.",
    "aufgaben.0.hints.1": "Führen Sie jeden Befehl im SQL-Labor aus. Vergleichen Sie das Ergebnis mit dem Datenblatt."
  } : {
    "info.0.blocks.1.items.0": "**Testen:** Gehen Sie die Checkliste „Fertig ist es, wenn …“ durch. Schreiben Sie auf, was fehlt.",
    "info.0.blocks.1.items.1": "**Testlauf:** Sagen Sie vorher, was das Programm ausgibt. Rechnen Sie nach, ob es stimmt.",
    "info.0.blocks.1.items.2": "**Übergeben:** Erklären Sie Ihre Lösung. Eine Kollegin soll sie später verstehen. Schreiben Sie eine kurze Anleitung " + fuer + ".",
    "info.0.blocks.1.items.3": "**Rückfragen beantworten:** Der Auftraggeber fragt nach: Warum haben Sie etwas so gelöst?",
    "info.0.blocks.1.items.4": "**Nachbessern:** Schreiben Sie Fehler auf. Beheben Sie sie. Oder setzen Sie einen Änderungswunsch um.",
    "aufgaben.0.hints.0": "Testen heißt: ausprobieren. Dann das Ergebnis mit dem vergleichen, was Sie erwartet haben. Nur hinschauen reicht nicht."
  };
  return Object.assign({
    "info.0.blocks.0.x": "Die Abnahme ist der Abschluss der Reihe. Sie **prüfen** das Produkt mit der Checkliste. Sie **bewerten** Ihre Arbeit. Es gibt keine Note. Die Abnahme zeigt: Was sitzt schon? Was müssen Sie noch üben?",
    "info.0.blocks.2.x": "So läuft eine Abnahme auch im Betrieb: Der Auftraggeber prüft, ob das Produkt alles kann, was vereinbart war. Dann unterschreibt er das **Abnahmeprotokoll**. Für Fehler gibt es einen Termin zum Nachbessern.",
    "info.0.blocks.3.x": "**Rollenspiel:** Eine Person ist Entwickler/in. Sie stellt das Produkt vor. Die andere Person spielt den Auftraggeber. Sie prüft mit der Checkliste und fragt nach. Nach jedem Abschnitt tauschen Sie die Rollen.",
    "aufgaben.0.x": "Prüfen Sie das Produkt Punkt für Punkt. Haken Sie nur ab, was Sie selbst getestet haben.",
    "reflexion.q": "Welche Rückfrage des Auftraggebers konnten Sie sicher beantworten? Bei welcher haben Sie gezögert? Was üben Sie bis zur nächsten Stunde?"
  }, ablauf);
};
