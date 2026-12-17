/* Problem-Werkstatt, Reihe 6 (Die Schulungsdatenbank, Frau Demir). Texte als [vereinfacht, standard].
   Neues Szenario seit 17.12.2026 – tls und frage kommen aus tools/reihen/r6/didaktik.js, hier nur die Werkstatt (pw). */
module.exports = {
  "12.2-E07": {
    pw: {
      stolper: { q: ["Herr Okafor will, dass die Datenbank falsche Daten selbst abweist. Zum Beispiel eine Buchung für einen Kurs, den es nicht gibt. Wie geht das?", "Die Datenbank soll falsche Daten selbst abweisen – etwa eine Buchung für einen Kurs, den es nicht gibt. Wie kann das gelingen?"],
        opts: ["Gar nicht, man muss eben aufpassen.", ["Beim Anlegen der Tabellen sagt man der Datenbank, welche Spalte auf welche Tabelle zeigt.", "Beim Anlegen der Tabellen legt man fest, welche Spalte auf welche Tabelle verweist."], "Man schreibt eine Warnung in die Tabelle.", "Man löscht falsche Daten jeden Abend."], ok: 1,
        fb: ["Wenn die Datenbank die Verbindungen kennt, kann sie prüfen, ob es den Kurs gibt.", "Kennt die Datenbank die Verbindungen zwischen den Tabellen, kann sie bei jeder Eingabe prüfen, ob der Kurs existiert."] },
      start: ["Ich würde zuerst …, weil …", "Die Tabelle … braucht …"],
      anstoss: [["Im Relationenmodell sind manche Spalten unterstrichen, andere haben einen Pfeil. Was sagen die?", "Was bedeuten Unterstreichung und Pfeil im Relationenmodell – und wie könnte die Datenbank das erfahren?"],
        ["Kann man eine Buchung für Kurs 301 eintragen, wenn es Kurs 301 noch gar nicht gibt?", "Was müsste existieren, bevor eine Buchung für Kurs 301 sinnvoll ist?"]],
      ideen: [
        { x: "Alles in eine Tabelle schreiben.", k: ["Dann sind die Probleme aus der Liste wieder da.", "Dann kehren Redundanz und Widersprüche zurück."] },
        { x: ["Die Tabellen nach dem Plan anlegen. Dabei Schlüssel festlegen. Die Tabellen ohne Pfeil zuerst.", "Die Tabellen nach dem Relationenmodell anlegen, Schlüssel gleich mit festlegen und mit den Tabellen ohne Fremdschlüssel beginnen."], k: ["Das ist die Idee der Lerneinheit: **CREATE TABLE** mit **PRIMARY KEY** und **FOREIGN KEY**.", "Das ist die Idee der Lerneinheit: **CREATE TABLE** mit **PRIMARY KEY**, **NOT NULL** und **FOREIGN KEY … REFERENCES**."] },
        { x: "Erst Daten eintippen, Tabellen später.", k: ["Ohne Tabelle gibt es keinen Ort für die Daten.", "Ohne Tabelle hat die Datenbank keinen Ort, an dem sie Daten speichern könnte."] },
        { x: "Die Buchungen zuerst anlegen, weil sie am wichtigsten sind.", k: ["buchung zeigt auf kurs und teilnehmer. Die müssen vorher da sein.", "buchung verweist auf kurs und teilnehmer – diese Tabellen müssen vorher existieren."] }],
      passt: 1,
      bruecke: ["Tabellen legt man in **SQL** mit **CREATE TABLE** an. Jede Spalte bekommt einen **Datentyp**. **PRIMARY KEY** macht eine Spalte eindeutig, **FOREIGN KEY … REFERENCES** verbindet zwei Tabellen.",
        "In **SQL** legt man Tabellen mit **CREATE TABLE** an. Jede Spalte erhält einen **Datentyp**; **PRIMARY KEY** sichert die Eindeutigkeit, **NOT NULL** verlangt einen Wert und **FOREIGN KEY … REFERENCES** sorgt dafür, dass nur auf vorhandene Datensätze verwiesen wird."]
    }
  },
  "12.2-E08": {
    pw: {
      stolper: { q: ["Paul Richter sagt Kurs 307 ab. Ein Kollege löscht „alles mit Kurs 307“. Was passiert?", "Paul Richter storniert Kurs 307. Ein Kollege löscht „alle Buchungen mit Kurs 307“. Was passiert?"],
        opts: ["Nur Paul Richters Buchung ist weg.", ["Auch Murat Aydıns Buchung ist weg.", "Auch die Buchung von Murat Aydın verschwindet."], "Der Kurs 307 ist weg.", "Nichts, die Datenbank fragt nach."], ok: 1,
        fb: ["Für Kurs 307 gibt es zwei Buchungen. „Alles mit Kurs 307“ trifft beide.", "Für Kurs 307 gibt es zwei Buchungen – eine Bedingung nur auf kursnr trifft beide."] },
      start: ["Ich würde genau sagen, …", "Gelöscht werden darf nur …"],
      anstoss: [["Was macht eine Buchung eindeutig? Schauen Sie auf den Primärschlüssel.", "Welche Angaben machen genau eine Buchung eindeutig?"],
        ["Wie würden Sie vorher prüfen, welche Zeilen betroffen sind?", "Wie könnte man vor dem Löschen kontrollieren, welche Zeilen getroffen werden?"]],
      ideen: [
        { x: "Die Tabelle buchung neu anlegen und alles neu eintippen.", k: ["Viel Arbeit – und dabei passieren neue Fehler.", "Aufwendig und fehleranfällig."] },
        { x: ["Genau sagen, welche Zeile gemeint ist: Kurs 307 und Teilnehmer 204. Nur diese löschen.", "Mit einer genauen Bedingung festlegen, welche Zeile gemeint ist – Kurs 307 und Teilnehmer 204 – und nur diese löschen."], k: ["Das ist die Idee der Lerneinheit: **DELETE … WHERE** mit einer genauen Bedingung. Genauso gibt es **INSERT** und **UPDATE**.", "Das ist die Idee der Lerneinheit: **DELETE FROM … WHERE** mit einer eindeutigen Bedingung; dazu kommen **INSERT INTO** und **UPDATE … SET … WHERE**."] },
        { x: "Die Buchung stehen lassen und „storniert“ dazuschreiben.", k: ["Dafür bräuchte die Tabelle eine eigene Spalte. Die gibt es nicht.", "Dafür bräuchte buchung eine Statusspalte – im Modell ist sie nicht vorgesehen."] },
        { x: "Paul Richter ganz löschen.", k: ["Dann fehlen auch seine anderen Buchungen und er selbst.", "Dann verschwinden auch seine übrigen Buchungen und seine Stammdaten."] }],
      passt: 1,
      bruecke: ["Daten pflegt man mit drei Befehlen: **INSERT** fügt ein, **UPDATE** ändert, **DELETE** löscht. **WHERE** sagt genau, welche Zeilen gemeint sind.",
        "Datensätze pflegt man mit **INSERT INTO** (einfügen), **UPDATE … SET** (ändern) und **DELETE FROM** (löschen). Die **WHERE**-Bedingung legt fest, welche Zeilen betroffen sind – ohne sie trifft es alle."]
    }
  },
  "12.2-E09": {
    pw: {
      stolper: { q: ["Frau Demir fragt: „Wer aus dem Vertrieb ist dabei?“ Ein Kollege druckt die ganze Tabelle aus. Was ist das Problem?", "Auf Frau Demirs Frage „Wer aus dem Vertrieb ist dabei?“ druckt ein Kollege die komplette Tabelle teilnehmer aus. Was ist das Problem?"],
        opts: ["Keins, da steht doch alles drin.", ["Sie muss selbst suchen. Bei vielen Zeilen dauert das und man übersieht etwas.", "Sie muss selbst suchen – bei vielen Datensätzen ist das langsam und fehleranfällig."], "Die Tabelle ist geheim.", "Der Drucker ist zu langsam."], ok: 1,
        fb: ["Die Datenbank kann das Suchen übernehmen – schneller und ohne etwas zu übersehen.", "Das Suchen und Auswählen kann die Datenbank übernehmen – schneller und zuverlässiger."] },
      start: ["Die Datenbank soll mir nur … zeigen.", "Ich brauche die Spalten … und nur die Zeilen, in denen …"],
      anstoss: [["Was brauchen Sie: alle Spalten oder nur einige? Alle Zeilen oder nur einige?", "Welche Spalten und welche Zeilen braucht Frau Demir wirklich?"],
        ["Wie würden Sie es mit einem Textmarker auf dem Ausdruck machen?", "Wie würden Sie mit einem Textmarker auf dem Ausdruck vorgehen?"]],
      ideen: [
        { x: "Die ganze Tabelle zeigen und selbst suchen.", k: ["Geht bei 10 Zeilen, nicht bei 1000.", "Das funktioniert bei wenigen Zeilen, nicht bei großen Datenbeständen."] },
        { x: ["Der Datenbank sagen: nur Vor- und Nachname, nur Zeilen mit Abteilung Vertrieb.", "Der Datenbank sagen, welche Spalten (Vor- und Nachname) und welche Zeilen (Abteilung Vertrieb) gewünscht sind."], k: ["Das ist die Idee der Lerneinheit: **SELECT** wählt Spalten (**Projektion**), **WHERE** wählt Zeilen (**Selektion**).", "Das ist die Idee der Lerneinheit: **SELECT** wählt Spalten aus (**Projektion**), **WHERE** filtert Zeilen (**Selektion**)."] },
        { x: "Eine neue Tabelle nur für den Vertrieb anlegen.", k: ["Dann stehen die Daten doppelt da – Redundanz.", "Das erzeugt Redundanz – die Daten stünden doppelt."] },
        { x: "Die anderen Abteilungen löschen.", k: ["Dann sind die Daten weg.", "Dann gehen Daten verloren."] }],
      passt: 1,
      bruecke: ["Fragen an die Datenbank heißen **Abfragen**: **SELECT** sagt, welche Spalten, **FROM** welche Tabelle, **WHERE** welche Zeilen.",
        "Fragen an die Datenbank formuliert man als **Abfrage**: SELECT (Spalten, **Projektion**) – FROM (Tabelle) – WHERE (Bedingung, **Selektion**). Bedingungen lassen sich mit AND und OR verknüpfen."]
    }
  },
  "12.2-E10": {
    pw: {
      stolper: { q: ["Frau Demir weiß nur: Im Titel kommt „für“ vor. Ein Kollege schreibt WHERE titel = 'für'. Was kommt heraus?", "Frau Demir erinnert sich nur, dass „für“ im Kurstitel vorkommt. Ein Kollege schreibt WHERE titel = 'für'. Was liefert die Abfrage?"],
        opts: ["Alle Kurse mit „für“ im Titel.", ["Nichts. Kein Titel heißt genau „für“.", "Keine Zeile – kein Titel lautet exakt „für“."], "Einen Fehler.", "Alle Kurse."], ok: 1,
        fb: ["Mit = muss der Titel genau „für“ heißen. Gesucht ist aber ein Teil des Titels.", "Das Gleichheitszeichen vergleicht exakt. Gesucht ist ein Muster – ein Teil des Titels."] },
      start: ["Ich brauche eine Suche, die …", "Der Plan soll …"],
      anstoss: [["Wie suchen Sie im Handy nach einem Kontakt, wenn Sie nur einen Teil des Namens wissen?", "Wie funktioniert die Suche im Handy, wenn Sie nur einen Teil eines Namens kennen?"],
        ["In welcher Reihenfolge stehen die Kurse in der Tabelle? Ist das die Reihenfolge, die Frau Demir braucht?", "Nach welchem Merkmal sind die Kurse in der Tabelle geordnet – und wonach sollte der Plan geordnet sein?"]],
      ideen: [
        { x: "Alle Titel anzeigen und selbst lesen.", k: ["Klappt bei wenigen Kursen, nicht bei vielen.", "Bei großen Datenbeständen nicht praktikabel."] },
        { x: ["Nach einem Muster suchen: „irgendwas, dann für, dann irgendwas“. Und den Plan nach Datum ordnen.", "Nach einem Muster suchen („beliebig – für – beliebig“) und den Plan nach dem Beginn ordnen."], k: ["Das ist die Idee der Lerneinheit: **LIKE '%für%'** und **ORDER BY beginn**.", "Das ist die Idee der Lerneinheit: **LIKE** mit Platzhaltern (`'%für%'`) und **ORDER BY**."] },
        { x: "Den Kurs umbenennen, damit er genau „für“ heißt.", k: ["Dann stimmt der Titel nicht mehr.", "Damit würden die Daten verfälscht."] },
        { x: "Die Kurse von Hand nach Datum in die Tabelle eintragen.", k: ["Eine Datenbank speichert ohne feste Reihenfolge. Sortiert wird bei der Abfrage.", "Eine Datenbank garantiert keine Speicherreihenfolge – sortiert wird bei der Abfrage."] }],
      passt: 1,
      bruecke: ["**ORDER BY** sortiert das Ergebnis. **LIKE** sucht Muster: % steht für beliebig viele Zeichen, _ für genau eins. Dazu kommen **BETWEEN** für Bereiche und **IS NULL** für leere Felder.",
        "**ORDER BY** sortiert das Ergebnis auf- oder absteigend. **LIKE** sucht nach Mustern (% beliebig viele Zeichen, _ genau ein Zeichen). **BETWEEN** wählt Bereiche, **DISTINCT** blendet Doppelte aus, **IS NULL** findet fehlende Werte."]
    }
  }
};
