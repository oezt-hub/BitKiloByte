/* Problem-Werkstatt, Reihe 7 (Kennzahlen für die Geschäftsführung). Texte als [vereinfacht, standard]. */
module.exports = {
  "12.2-E11": {
    tls: ["Frau Lindner will keine langen Listen. Sie will Zahlen: „Wie viele Kunden haben wir? Was kostet unser teuerster Artikel? Wie viele Rechnungen sind offen?“", "Frau Lindner legt ihre Notiz auf den Tisch: „Ich brauche keine Listen, ich brauche Zahlen.“ Wie viele Kunden hat wheresoft? Was kostet der teuerste Artikel, was der günstigste? Wie viele Rechnungen sind offen? Bisher liefert jede Abfrage nur lange Listen."],
    frage: ["Frau Lindner will Zahlen statt Listen: Wie viele Kunden? Wie viele offene Rechnungen? Welcher Artikel ist am teuersten? Wie wird aus vielen Zeilen eine einzige Zahl?",
      "Frau Lindner will keine langen Listen, sondern Zahlen: wie viele Kunden, wie viele offene Rechnungen, welcher Artikel ist am teuersten. Wie bekommen wir aus vielen Zeilen eine einzige Kennzahl?"],
    pw: {
      stolper: { q: ["`SELECT * FROM kunde;` zeigt Frau Lindner eine lange Liste. Sie wollte aber nur wissen: Wie viele Kunden gibt es? Was ist das Problem?", "Die Abfrage `SELECT * FROM kunde;` zeigt Frau Lindner eine lange Liste. Sie wollte aber nur wissen, wie viele Kunden es gibt. Was ist das Problem?"],
        opts: ["Keins. Sie kann ja zählen.", ["Sie muss selbst zählen. Bei 7 geht das. Bei 7000 nicht.", "Sie muss selbst zählen – bei 7 geht das, bei 7000 nicht."], "Die Kunden sind falsch.", "SELECT kann nicht zählen."], ok: 1,
        fb: ["Eine Liste beantwortet die Frage nicht. Sie schiebt die Arbeit zum Menschen. Die Datenbank soll die Zahl selbst liefern.",
          "Eine Liste beantwortet die Frage nicht – sie verlagert die Arbeit auf den Menschen. Die Datenbank soll die Zahl selbst liefern."] },
      start: ["Ich würde der Datenbank sagen: …", "Die Datenbank müsste …"],
      anstoss: [["Auf dem Kassenbon steht unten eine Summe. Wie wird aus vielen Preisen eine Zahl?", "Wie fasst die Summe auf einem Kassenbon viele Einzelpreise zu einer Zahl zusammen?"],
        ["Welche Fragen beantwortet man durch Zählen? Welche durch Addieren? Welche durch Vergleichen?", "Welche Fragen lassen sich durch Zählen, welche durch Addieren, welche durch Vergleichen beantworten?"]],
      ideen: [
        { x: "Die Liste ausdrucken und Frau Lindner zählen lassen.", k: ["Genau das will sie nicht. Und bei vielen Daten passieren Fehler.", "Genau das will sie nicht – und bei vielen Daten ist es fehleranfällig."] },
        { x: ["Der Datenbank sagen: Zähle, addiere, bilde den Durchschnitt, finde den größten oder kleinsten Wert. Nur über die Zeilen, die passen.", "Der Datenbank sagen: zähle, addiere, bilde den Durchschnitt, finde den größten oder kleinsten Wert – nur über die Zeilen, die passen."], k: ["Das ist die Idee der Stunde: **Aggregatfunktionen** `COUNT`, `SUM`, `AVG`, `MAX`, `MIN`. Mit `WHERE` schränkt man vorher ein.", "Das ist die Idee der Stunde: **Aggregatfunktionen** `COUNT`, `SUM`, `AVG`, `MAX`, `MIN`, mit `WHERE` vorher eingeschränkt."] },
        { x: "Die Kennzahlen jeden Monat in eine eigene Tabelle eintragen.", k: ["Sobald sich Daten ändern, stimmen sie nicht mehr. Man muss sie immer neu ausrechnen.", "Dann stimmen sie nicht mehr, sobald sich Daten ändern – sie müssen immer neu berechnet werden."] },
        { x: "Nach Preis sortieren und den obersten Artikel ablesen.", k: ["Für den teuersten Artikel klappt das. Für „wie viele“ oder den Durchschnitt nicht.", "Für den teuersten Artikel klappt das – für „wie viele“ oder den Durchschnitt nicht."] }],
      passt: 1,
      bruecke: ["Ihre Idee heißt **Aggregatfunktion**. `SELECT COUNT(*) FROM kunde;` zählt. `SUM`, `AVG`, `MAX` und `MIN` rechnen über eine Spalte. Mit `WHERE` wählt man vorher, welche Zeilen mitzählen: `SELECT COUNT(*) FROM rechnung WHERE status = 'offen';`",
        "Ihre Idee heißt **Aggregatfunktion**: `SELECT COUNT(*) FROM kunde;` zählt, `SUM`, `AVG`, `MAX` und `MIN` rechnen über eine Spalte. Mit `WHERE` wählt man vorher aus, welche Zeilen mitzählen: `SELECT COUNT(*) FROM rechnung WHERE status = 'offen';`"]
    }
  },
  "12.2-E12": {
    tls: ["Die Kennzahlen gefallen Frau Lindner. Aber eine Zahl für alle reicht ihr nicht: „Wie viele Rechnungen hat **jeder** Kunde? Wie viele Artikel haben wir je Kategorie?“ Und: „Ich will nur die Kunden sehen, die mehr als zwei Rechnungen haben.“",
      "Die Kennzahlen gefallen Frau Lindner – aber eine Zahl für alle reicht ihr nicht: „Wie viele Rechnungen hat **jeder** Kunde? Wie viele Artikel haben wir je Kategorie?“ Und dann noch: „Zeigen Sie mir nur die Kunden, die mehr als zwei Rechnungen haben.“"],
    frage: ["Frau Lindner will eine Zahl je Kunde: Wie viele Rechnungen hat jeder? Wie rechnen wir für jeden Kunden getrennt – in einer Abfrage?",
      "Frau Lindner will nicht eine Zahl für alle, sondern eine Zahl je Kunde. Wie berechnen wir Kennzahlen getrennt für jeden Kunden – in einer einzigen Abfrage?"],
    pw: {
      stolper: { q: ["`SELECT COUNT(*) FROM rechnung WHERE kundennr = 101;` zählt die Rechnungen eines Kunden. Was müsste man für alle Kunden tun?", "Mit `SELECT COUNT(*) FROM rechnung WHERE kundennr = 101;` zählt man die Rechnungen eines Kunden. Was müsste man für alle Kunden tun?"],
        opts: ["Eine Abfrage reicht schon.", ["Für jeden Kunden eine eigene Abfrage schreiben. Bei vielen Kunden geht das nicht.", "Für jeden Kunden eine eigene Abfrage schreiben – bei vielen Kunden unmöglich."], "Die Rechnungen von Hand zählen.", "COUNT(*) zählt automatisch je Kunde."], ok: 1,
        fb: ["Eine Abfrage pro Kunde: Bei 100 Kunden sind das 100 Abfragen. Die Datenbank müsste die Rechnungen selbst nach Kunden aufteilen. Dann zählt sie jeden Stapel.",
          "Eine Abfrage pro Kunde – bei 100 Kunden 100 Abfragen. Die Datenbank müsste die Rechnungen selbst nach Kunden aufteilen und dann je Stapel zählen."] },
      start: ["Ich würde …, damit …", "Die Datenbank müsste zuerst …, dann …"],
      anstoss: [["Wie sortieren Sie Wäsche? Erst Stapel nach Farbe. Dann zählen Sie jeden Stapel?", "Wie sortieren Sie Wäsche: erst Stapel nach Farbe bilden, dann jeden Stapel zählen?"],
        ["Was ist der Unterschied: „nur Rechnungen ab 2027“ (vorher filtern) und „nur Kunden mit mehr als 2 Rechnungen“ (nachher filtern)?", "Was ist der Unterschied zwischen „nur Rechnungen ab 2027“ (vorher filtern) und „nur Kunden mit mehr als 2 Rechnungen“ (nachher filtern)?"]],
      ideen: [
        { x: "Für jeden Kunden eine eigene Abfrage.", k: ["Klappt bei wenigen Kunden. Aber jeder neue Kunde braucht eine neue Abfrage.", "Klappt bei wenigen Kunden – aber jeder neue Kunde braucht eine neue Abfrage."] },
        { x: ["Die Rechnungen nach Kunde in Stapel aufteilen lassen. Für jeden Stapel zählen. Auf Wunsch nur Stapel mit mehr als zwei Rechnungen zeigen.", "Die Rechnungen nach Kunde in Stapel aufteilen lassen und für jeden Stapel zählen – auf Wunsch nur Stapel mit mehr als zwei Rechnungen zeigen."], k: ["Das ist die Idee der Stunde: `GROUP BY kundennr` bildet Gruppen. `COUNT(*)` rechnet je Gruppe. `HAVING COUNT(*) > 2` filtert Gruppen.", "Das ist die Idee der Stunde: `GROUP BY kundennr` bildet Gruppen, `COUNT(*)` rechnet je Gruppe, `HAVING COUNT(*) > 2` filtert Gruppen."] },
        { x: "Nach kundennr sortieren und von Hand zählen.", k: ["Sortieren hilft beim Zählen. Aber zählen muss wieder ein Mensch.", "Sortieren hilft beim Zählen – aber zählen muss wieder ein Mensch."] },
        { x: "Mit `WHERE COUNT(*) > 2` filtern.", k: ["`WHERE` filtert einzelne Zeilen, bevor gezählt wird. Es kennt die Anzahl noch nicht. Gruppen filtert man danach.", "`WHERE` filtert einzelne Zeilen, bevor gezählt wird – es kennt die Anzahl noch nicht. Gruppen filtert man danach."] }],
      passt: 1,
      bruecke: ["Ihre Idee heißt **Gruppierung**: `SELECT kundennr, COUNT(*) FROM rechnung GROUP BY kundennr;` macht einen Stapel je Kunde und zählt jeden Stapel. `WHERE` filtert vorher einzelne Zeilen. `HAVING` filtert danach ganze Gruppen: `HAVING COUNT(*) > 2`.",
        "Ihre Idee heißt **Gruppierung**: `SELECT kundennr, COUNT(*) FROM rechnung GROUP BY kundennr;` bildet einen Stapel je Kunde und zählt je Stapel. `WHERE` filtert vorher einzelne Zeilen, `HAVING` filtert danach ganze Gruppen: `HAVING COUNT(*) > 2`."]
    }
  },
  "12.2-E13": {
    tls: ["Frau Lindner schaut auf die offenen Rechnungen. Da steht nur „Kunde 104“. „Wer ist das?“, fragt sie. „Ich will den Firmennamen sehen!“ Der Name steht aber in der Tabelle kunde. Die Rechnung steht in der Tabelle rechnung.",
      "Frau Lindner schaut auf die Liste der offenen Rechnungen und stutzt: Dort steht nur „Kunde 104“. „Wer ist das? Ich will den Firmennamen sehen!“ Der Name steht aber in der Tabelle kunde, die Rechnung in der Tabelle rechnung."],
    frage: ["Rechnungsnummer und Firmenname stehen in zwei Tabellen. Wie kommt beides in ein Ergebnis? Und zu jeder Rechnung genau der richtige Kunde?",
      "Rechnungsnummer und Firmenname stehen in zwei verschiedenen Tabellen. Wie bekommen wir beides in ein Ergebnis – und zwar zu jeder Rechnung genau den richtigen Kunden?"],
    pw: {
      stolper: { q: ["In der Tabelle rechnung steht bei 1005 nur `kundennr = 104`. Wo steht der Firmenname? Woran erkennt man, welcher Kunde gemeint ist?", "In der Tabelle rechnung steht bei 1005 nur `kundennr = 104`. Wo steht der Firmenname – und woran erkennt man, welcher Kunde gemeint ist?"],
        opts: ["In der Tabelle rechnung, Spalte firma.", ["In der Tabelle kunde. In der Zeile mit kundennr 104.", "In der Tabelle kunde – in der Zeile mit kundennr 104."], "In der Tabelle artikel.", "Nirgends."], ok: 1,
        fb: ["Die Rechnung kennt nur die Kundennummer (Fremdschlüssel). Den Namen findet man in der Tabelle kunde. In der Zeile mit derselben Nummer (Primärschlüssel).",
          "Die Rechnung kennt nur die Kundennummer (Fremdschlüssel). Den Namen findet man in der Tabelle kunde, in der Zeile mit derselben Nummer (Primärschlüssel)."] },
      start: ["Ich würde …, damit …", "Die Datenbank müsste jede Rechnung mit …"],
      anstoss: [["Wie finden Sie zu einer Bestellnummer auf dem Paket den Absender? Über welche Angabe?", "Wie finden Sie zu einer Bestellnummer auf einem Paket den Absender – über welche Angabe?"],
        ["Welche Spalte steht in beiden Tabellen?", "Welche Spalte steht in beiden Tabellen?"]],
      ideen: [
        { x: "Den Firmennamen zusätzlich in die Tabelle rechnung schreiben.", k: ["Dann sind die Doppelungen zurück. Beim nächsten Umzug widersprechen sich die Daten.", "Dann ist die Redundanz zurück – beim nächsten Umzug widersprechen sich die Daten."] },
        { x: ["Beide Tabellen verbinden lassen: Jede Rechnung kommt mit der Kundenzeile zusammen, deren Nummer passt.", "Beide Tabellen zusammenführen lassen: Jede Rechnung wird mit der Kundenzeile verbunden, deren Nummer passt."], k: ["Das ist die Idee der Stunde: `INNER JOIN kunde ON rechnung.kundennr = kunde.kundennr`.", "Das ist die Idee der Stunde: `INNER JOIN kunde ON rechnung.kundennr = kunde.kundennr`."] },
        { x: "Zwei Abfragen machen und die Ergebnisse nebeneinanderlegen.", k: ["Dann muss ein Mensch die Zeilen zuordnen. Genau dabei passieren Fehler.", "Dann muss ein Mensch die Zeilen zuordnen – genau dabei passieren Fehler."] },
        { x: "Beide Tabellen einfach in FROM nennen: `FROM rechnung, kunde`.", k: ["Ohne Bedingung verbindet die Datenbank jede Rechnung mit jedem Kunden. Lauter falsche Paare.", "Ohne Bedingung verbindet die Datenbank jede Rechnung mit jedem Kunden – lauter falsche Paare."] }],
      passt: 1,
      bruecke: ["Ihre Idee heißt **INNER JOIN**: `SELECT rechnung.rechnungsnr, kunde.firma FROM rechnung INNER JOIN kunde ON rechnung.kundennr = kunde.kundennr;`. Nach `ON` steht, welche Spalten zusammenpassen müssen: **Fremdschlüssel** und **Primärschlüssel**. Zeilen ohne Partner fallen weg.",
        "Ihre Idee heißt **INNER JOIN**: `SELECT rechnung.rechnungsnr, kunde.firma FROM rechnung INNER JOIN kunde ON rechnung.kundennr = kunde.kundennr;`. Die Bedingung nach `ON` verbindet **Fremdschlüssel** und **Primärschlüssel**; Zeilen ohne passenden Partner fallen heraus. Mit einem zweiten JOIN kommen auch Positionen und Artikel dazu."]
    }
  },
  "12.2-E14": {
    tls: ["Der Vertrieb plant eine Werbeaktion für Kunden, die noch nie etwas gekauft haben. Und Frau Lindner will wissen: Welche Artikel verkauft niemand? Aber der INNER JOIN zeigt nur Kunden mit Rechnung. Genau die Gesuchten fehlen.",
      "Der Vertrieb plant eine Werbeaktion für Kunden, die noch nie etwas gekauft haben – und Frau Lindner will wissen, welche Artikel Ladenhüter sind. Doch der INNER JOIN zeigt nur Kunden mit Rechnung; genau die Gesuchten fehlen."],
    frage: ["Gesucht sind Kunden ohne Rechnung. Aber der INNER JOIN zeigt nur Kunden mit Rechnung. Wie finden wir die Kunden ohne Partner in der anderen Tabelle?",
      "Gesucht sind Kunden, die noch nie gekauft haben – doch der INNER JOIN zeigt nur Kunden mit Rechnung. Wie finden wir genau die, die keinen Partner in der anderen Tabelle haben?"],
    pw: {
      stolper: { q: ["Der INNER JOIN von kunde und rechnung zeigt keinen Kunden ohne Rechnung. Warum?", "Der INNER JOIN von kunde und rechnung zeigt keinen einzigen Kunden ohne Rechnung. Warum?"],
        opts: ["Es gibt keine Kunden ohne Rechnung.", ["Der INNER JOIN zeigt nur Paare. Ein Kunde ohne Rechnung hat keinen Partner. Er fällt weg.", "Der INNER JOIN zeigt nur Paare – ein Kunde ohne Rechnung hat keinen Partner und fällt heraus."], "Die Abfrage ist kaputt.", "Kunden ohne Rechnung werden gelöscht."], ok: 1,
        fb: ["Beim INNER JOIN bleiben nur Zeilen, die einen Partner finden. Kunde 107 hat keine Rechnung. Also fällt er weg – obwohl genau er gesucht ist.",
          "Beim INNER JOIN bleiben nur Zeilen, die einen Partner finden. Kunde 107 hat keine Rechnung – also fällt er weg, obwohl genau er gesucht ist."] },
      start: ["Ich würde …, damit …", "Alle Kunden müssten …, und dann …"],
      anstoss: [["Sie vergleichen die Klassenliste mit den abgegebenen Hausaufgaben. Wie fallen auch die auf, die nichts abgegeben haben?", "Wie vergleichen Sie eine Klassenliste mit den abgegebenen Hausaufgaben so, dass auch die auffallen, die nichts abgegeben haben?"],
        ["Was müsste neben einem Kunden ohne Rechnung stehen, damit man ihn erkennt?", "Was müsste neben einem Kunden ohne Rechnung stehen, damit man ihn erkennt?"]],
      ideen: [
        { x: "Alle Kunden auflisten und die mit Rechnung von Hand durchstreichen.", k: ["Geht bei sieben Kunden. Bei hunderten nicht.", "Geht bei sieben Kunden – bei Hunderten nicht."] },
        { x: ["Alle Kunden behalten, auch ohne passende Rechnung. Dann nur die nehmen, bei denen der Rechnungsteil leer ist.", "Alle Kunden behalten, auch ohne passende Rechnung, und dann nur die herausfiltern, bei denen der Rechnungsteil leer ist."], k: ["Das ist die Idee der Stunde: `LEFT JOIN` behält alle Zeilen der linken Tabelle. Fehlt ein Partner, steht `NULL`. Mit `WHERE rechnung.rechnungsnr IS NULL` bleiben die Kunden ohne Rechnung.", "Das ist die Idee der Stunde: `LEFT JOIN` behält alle Zeilen der linken Tabelle; fehlt ein Partner, steht `NULL`. Mit `WHERE rechnung.rechnungsnr IS NULL` bleiben genau die Kunden ohne Rechnung."] },
        { x: "Mit `WHERE rechnung.kundennr = NULL` filtern.", k: ["Mit `=` kann man NULL nicht vergleichen. Dafür gibt es `IS NULL`. Und beim INNER JOIN sind die Zeilen sowieso schon weg.", "Mit `=` kann man NULL nicht vergleichen – dafür gibt es `IS NULL`. Und beim INNER JOIN sind die Zeilen ohnehin schon weg."] },
        { x: "Kunden ohne Rechnung in eine eigene Tabelle eintragen.", k: ["Dann muss jemand die Tabelle pflegen. Sie ist sofort veraltet.", "Dann muss jemand die Tabelle pflegen – und sie ist sofort veraltet."] }],
      passt: 1,
      bruecke: ["Ihre Idee heißt **LEFT JOIN**: `SELECT kunde.firma FROM kunde LEFT JOIN rechnung ON kunde.kundennr = rechnung.kundennr WHERE rechnung.rechnungsnr IS NULL;`. Der LEFT JOIN behält alle Zeilen der linken Tabelle. Fehlt der Partner, stehen **NULL**-Werte da. Mit `IS NULL` findet man sie.",
        "Ihre Idee heißt **LEFT JOIN**: `SELECT kunde.firma FROM kunde LEFT JOIN rechnung ON kunde.kundennr = rechnung.kundennr WHERE rechnung.rechnungsnr IS NULL;`. Der LEFT JOIN behält alle Zeilen der linken Tabelle; wo der Partner fehlt, stehen **NULL**-Werte. Mit `IS NULL` findet man sie."]
    }
  }
};
