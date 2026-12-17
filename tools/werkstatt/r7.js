/* Problem-Werkstatt, Reihe 7 (Der Service-Monatsbericht, Herr Kaya). Texte als [vereinfacht, standard].
   Neues Szenario seit 17.12.2026 – tls und frage kommen aus tools/reihen/r7/didaktik.js, hier nur die Werkstatt (pw). */
module.exports = {
  "12.2-E11": {
    pw: {
      stolper: { q: ["Die Geschäftsführung will wissen: „Wie viele Minuten hat der Kundenservice im November gearbeitet?“ Herr Kaya druckt alle 16 Tickets aus. Was ist das Problem?", "Die Geschäftsführung fragt: „Wie viele Minuten hat der Kundenservice im November aufgewendet?“ Herr Kaya druckt dafür alle 16 Tickets aus. Wo liegt das Problem?"],
        opts: ["Es gibt kein Problem.", ["Die Liste beantwortet die Frage nicht. Man muss noch alles von Hand addieren.", "Die Liste beantwortet die Frage nicht – die Minuten müssen noch von Hand addiert werden."], "Die Tabelle ist falsch.", "Die Geschäftsführung kann keine Listen lesen."], ok: 1,
        fb: ["Gefragt ist eine Zahl. Eine Liste muss man erst zusammenrechnen.", "Gefragt ist eine einzige Kennzahl. Die Liste muss erst verdichtet werden – von Hand ist das mühsam und fehleranfällig."] },
      start: ["Die Datenbank müsste …", "Statt einer Liste brauche ich …"],
      anstoss: [["Was machen Sie mit den Zahlen in der Spalte dauer_min, um die Gesamtzeit zu bekommen?", "Welche Rechenoperation führt von der Spalte dauer_min zur Gesamtzeit?"],
        ["Welche anderen Fragen könnte die Geschäftsführung noch stellen, die eine einzige Zahl als Antwort haben?", "Welche weiteren Kennzahlen lassen sich aus der Tabelle ticket als einzelne Zahl gewinnen?"]],
      ideen: [
        { x: "Die Tickets mit ORDER BY sortieren.", k: ["Dann ist die Liste ordentlicher, aber immer noch eine Liste.", "Sortieren ändert die Reihenfolge, verdichtet aber nichts."] },
        { x: ["Die Datenbank soll die Minuten selbst zusammenzählen.", "Die Datenbank soll die Werte der Spalte selbst zu einer Zahl zusammenfassen."], k: ["Das ist die Idee der Lerneinheit: **Aggregatfunktionen** wie **SUM** und **COUNT**.", "Das ist die Idee der Lerneinheit: **Aggregatfunktionen** wie **COUNT**, **SUM**, **AVG**, **MIN** und **MAX**."] },
        { x: "Mit WHERE nur ein Ticket auswählen.", k: ["Dann fehlen die anderen 15 Tickets.", "Dann fließt nur ein Ticket in die Antwort ein."] },
        { x: "Die Minuten in Excel abtippen.", k: ["Das geht, dauert aber und Tippfehler sind möglich.", "Das ist möglich, aber doppelte Arbeit und fehleranfällig – die Daten sind ja schon in der Datenbank."] }],
      passt: 1,
      bruecke: ["Eine **Aggregatfunktion** macht aus vielen Zeilen eine Zahl: **COUNT** zählt, **SUM** addiert, **AVG** bildet den Durchschnitt, **MIN** und **MAX** finden den kleinsten und größten Wert.",
        "**Aggregatfunktionen** verdichten viele Zeilen zu einem Wert: **COUNT** zählt Zeilen, **SUM** addiert, **AVG** bildet den Durchschnitt, **MIN** und **MAX** liefern Extremwerte. Mit **WHERE** legt man vorher fest, welche Zeilen einfließen."]
    }
  },
  "12.2-E12": {
    pw: {
      stolper: { q: ["Die Geschäftsführung fragt: „In welcher Kategorie gibt es die meisten Tickets?“ Ein Kollege schreibt SELECT COUNT(*) FROM ticket; und bekommt 16. Reicht das?", "Auf die Frage „In welcher Kategorie entstehen die meisten Tickets?“ liefert ein Kollege SELECT COUNT(*) FROM ticket; mit dem Ergebnis 16. Ist die Frage damit beantwortet?"],
        opts: ["Ja, 16 ist die Antwort.", ["Nein. Man braucht eine Zahl für jede Kategorie.", "Nein – gebraucht wird je Kategorie eine eigene Zahl."], "Nein, man muss SUM nehmen.", "Ja, wenn man WHERE ergänzt."], ok: 1,
        fb: ["16 ist die Zahl für alle zusammen. Gefragt ist ein Vergleich der Kategorien.", "16 ist die Gesamtzahl. Für einen Vergleich braucht man für jede Kategorie eine eigene Anzahl."] },
      start: ["Ich würde die Tickets erst …", "Für jede Kategorie …"],
      anstoss: [["Wie oft müssten Sie die Abfrage mit WHERE kategorie = … schreiben? Geht das kürzer?", "Wie viele Abfragen mit WHERE kategorie = … wären nötig – und was passiert, wenn eine neue Kategorie dazukommt?"],
        ["Stellen Sie sich vor, Sie sortieren ausgedruckte Tickets auf Stapel. Was machen Sie danach mit jedem Stapel?", "Wie würden Sie vorgehen, wenn Sie die ausgedruckten Tickets nach Kategorie auf Stapel legen?"]],
      ideen: [
        { x: "Für jede Kategorie eine eigene Abfrage mit WHERE.", k: ["Das geht, ist aber viel Arbeit. Bei einer neuen Kategorie fehlt sie.", "Das funktioniert, ist aber umständlich – und neue Kategorien würden übersehen."] },
        { x: ["Die Tickets nach Kategorie auf Stapel legen und jeden Stapel zählen.", "Die Tickets nach Kategorie zu Gruppen zusammenfassen und je Gruppe zählen."], k: ["Das ist die Idee der Lerneinheit: **GROUP BY** bildet die Stapel.", "Das ist die Idee der Lerneinheit: **GROUP BY** bildet die Gruppen, **HAVING** filtert sie."] },
        { x: "Nach Kategorie sortieren und dann zählen.", k: ["Sortieren hilft beim Zählen von Hand, aber die Datenbank zählt so nicht je Gruppe.", "Sortieren ordnet nur – die Anzahl je Kategorie entsteht dadurch nicht."] },
        { x: "SUM statt COUNT nehmen.", k: ["SUM addiert Minuten. Gefragt ist eine Anzahl je Kategorie.", "SUM liefert eine Summe, aber weiterhin nur eine Zahl für alle Tickets."] }],
      passt: 1,
      bruecke: ["**GROUP BY** bildet Gruppen mit gleichem Wert. Die Aggregatfunktion rechnet dann für jede Gruppe. **HAVING** wählt Gruppen aus – **WHERE** wählt Zeilen aus.",
        "**GROUP BY** fasst Zeilen mit gleichem Wert zu Gruppen zusammen; Aggregatfunktionen werden je Gruppe berechnet. **WHERE** filtert Zeilen vor dem Gruppieren, **HAVING** filtert Gruppen danach."]
    }
  },
  "12.2-E13": {
    pw: {
      stolper: { q: ["Im Bericht steht: „Ticket 1011, Kunde 503, offen“. Die Geschäftsführung fragt: „Wer ist 503?“ Was fehlt?", "Im Berichtsentwurf steht: „Ticket 1011 – Kunde 503 – offen“. Die Geschäftsführung fragt: „Wer ist Kunde 503?“ Was fehlt dem Bericht?"],
        opts: ["Nichts, die Nummer reicht.", ["Der Firmenname. Er steht in einer anderen Tabelle.", "Der Firmenname – er steht in der Tabelle kunde, nicht in ticket."], "Das Datum.", "Eine Sortierung."], ok: 1,
        fb: ["Die Nummer verweist auf die Tabelle kunde. Dort steht der Name.", "kundennr ist ein Fremdschlüssel; der Name steht im verknüpften Datensatz der Tabelle kunde."] },
      start: ["Ich würde die Nummer …", "Die zwei Tabellen …"],
      anstoss: [["Wie finden Sie von Hand den Namen zu Kunde 503?", "Welche Spalte verbindet ticket und kunde?"],
        ["Was müsste die Datenbank für jedes Ticket tun, damit der Name daneben steht?", "Wie könnte die Datenbank zu jeder Ticketzeile automatisch die passende Kundenzeile finden?"]],
      ideen: [
        { x: "Den Firmennamen zusätzlich in die Tabelle ticket schreiben.", k: ["Dann steht der Name oft doppelt – das ist Redundanz.", "Das erzeugt Redundanz: Ändert sich der Name, muss er in vielen Tickets geändert werden."] },
        { x: ["Die Datenbank soll ticket und kunde über die Kundennummer zusammensetzen.", "Die Tabellen ticket und kunde über kundennr verbinden und passende Zeilen zusammensetzen."], k: ["Das ist die Idee der Lerneinheit: **INNER JOIN … ON**.", "Das ist die Idee der Lerneinheit: **INNER JOIN … ON** über Fremd- und Primärschlüssel."] },
        { x: "Zwei Abfragen nacheinander und die Ergebnisse vergleichen.", k: ["Das geht von Hand, aber die Datenbank kann es in einer Abfrage.", "Das ist umständlich – die Verbindung lässt sich in einer einzigen Abfrage herstellen."] },
        { x: "Eine Liste aller Kunden an den Bericht heften.", k: ["Dann muss die Geschäftsführung selbst nachschlagen.", "Dann bleibt das Nachschlagen bei der Leserin – der Bericht wird unpraktisch."] }],
      passt: 1,
      bruecke: ["**INNER JOIN** verbindet zwei Tabellen. Nach **ON** steht, welche Spalten zusammenpassen: Fremdschlüssel = Primärschlüssel.",
        "**INNER JOIN … ON** verbindet Tabellen über die Gleichheit von **Fremdschlüssel** und **Primärschlüssel**. Das Ergebnis enthält nur Zeilen, die in beiden Tabellen einen Partner haben."]
    }
  },
  "12.2-E14": {
    pw: {
      stolper: { q: ["Die Liste „Tickets je Firma“ hat 6 Zeilen. Es gibt aber 7 Kunden. Herr Kaya fragt: „Wo ist Optik Brenner?“ Was ist passiert?", "Die Liste „Tickets je Firma“ hat sechs Zeilen, die Kundentabelle aber sieben Einträge. Herr Kaya fragt: „Wo ist Optik Brenner?“ Was ist passiert?"],
        opts: ["Optik Brenner wurde gelöscht.", ["Optik Brenner hat kein Ticket. Der INNER JOIN zeigt die Firma deshalb nicht.", "Optik Brenner hat kein Ticket – ohne Partner lässt der INNER JOIN die Firma weg."], "Die Abfrage hat einen Tippfehler.", "Die Firma ist zu neu."], ok: 1,
        fb: ["Die Firma ist da, aber sie hat keinen Partner in ticket.", "Die Firma existiert, findet aber keinen passenden Datensatz in ticket und fällt deshalb heraus."] },
      start: ["Der INNER JOIN …", "Damit Optik Brenner erscheint, …"],
      anstoss: [["Welche Tabelle soll vollständig im Ergebnis bleiben?", "Welche Tabelle muss vollständig im Ergebnis erhalten bleiben?"],
        ["Was könnte die Datenbank bei Optik Brenner in die Spalte ticketnr schreiben?", "Wie könnte man im Ergebnis kennzeichnen, dass zu einer Firma kein Ticket existiert?"]],
      ideen: [
        { x: "Für Optik Brenner ein Test-Ticket anlegen.", k: ["Dann stimmt der Bericht nicht mehr.", "Das verfälscht die Daten und damit den Bericht."] },
        { x: ["Alle Kunden behalten und bei fehlendem Ticket eine Lücke lassen.", "Alle Kunden behalten und fehlende Tickets mit einem leeren Wert kennzeichnen."], k: ["Das ist die Idee der Lerneinheit: **LEFT JOIN** – die Lücke heißt **NULL**.", "Das ist die Idee der Lerneinheit: **LEFT JOIN** füllt fehlende Partner mit **NULL** auf, **IS NULL** findet sie."] },
        { x: "Optik Brenner von Hand in den Bericht schreiben.", k: ["Nächsten Monat fehlt dann vielleicht eine andere Firma.", "Das muss man jeden Monat wiederholen – und übersieht leicht andere Fälle."] },
        { x: "Die Tabellen im INNER JOIN tauschen.", k: ["Beim INNER JOIN ist die Reihenfolge egal – Optik Brenner fehlt weiter.", "Beim INNER JOIN ändert das Tauschen nichts am Ergebnis."] }],
      passt: 1,
      bruecke: ["**LEFT JOIN** behält alle Zeilen der linken Tabelle. Fehlt der Partner, steht **NULL**. Mit **IS NULL** findet man genau diese Zeilen.",
        "**LEFT JOIN** liefert alle Zeilen der linken Tabelle und füllt fehlende Partner mit **NULL** auf. **IS NULL** findet Datensätze ohne Partner; **COUNT(spalte)** zählt dabei korrekt 0."]
    }
  }
};
