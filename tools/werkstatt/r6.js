/* Problem-Werkstatt, Reihe 6 (Datenbank bauen und pflegen). Texte als [vereinfacht, standard]. */
module.exports = {
  "12.2-M07": {
    tls: ["Jetzt wird gebaut. Sie öffnen das SQL-Labor. Das Relationenmodell liegt neben Ihnen. Herr Okafor sagt: „Die Datenbank muss falsche Daten selbst abweisen. Eine Rechnung für einen Kunden, den es nicht gibt, darf gar nicht erst hinein.“", "Jetzt wird gebaut: Sie öffnen das SQL-Labor im Browser, das Relationenmodell liegt neben Ihnen. Herr Okafor stellt eine Bedingung: „Die Datenbank muss falsche Daten selbst abweisen. Eine Rechnung für einen Kunden, den es gar nicht gibt, darf nicht hineinkommen – egal, wer gerade tippt.“"],
    frage: ["Das Relationenmodell steht auf Papier. Wie wird daraus eine echte Datenbank? Sie soll falsche Einträge gar nicht erst annehmen.",
      "Das Relationenmodell steht auf Papier. Wie entsteht daraus eine echte Datenbank, die falsche Einträge – etwa eine Rechnung für einen Kunden, den es nicht gibt – gar nicht erst annimmt?"],
    pw: {
      stolper: { q: ["In welcher Reihenfolge legt man die Tabellen an? Jeder Fremdschlüssel soll auf eine Tabelle zeigen, die es schon gibt.", "In welcher Reihenfolge müssen die Tabellen angelegt werden, damit jeder Fremdschlüssel auf eine Tabelle zeigt, die es schon gibt?"],
        opts: ["rechnungsposition, rechnung, kunde, artikel", "zuerst kunde und artikel, dann rechnung, dann rechnungsposition", "egal, die Datenbank sortiert selbst", "rechnung zuerst"], ok: 1,
        fb: ["Ein Fremdschlüssel zeigt auf eine andere Tabelle. Die muss es schon geben. Also: zuerst kunde und artikel. Dann rechnung (zeigt auf kunde). Zuletzt rechnungsposition (zeigt auf rechnung und artikel).",
          "Ein Fremdschlüssel verweist auf eine andere Tabelle – die muss es schon geben. Also zuerst kunde und artikel, dann rechnung (verweist auf kunde), zuletzt rechnungsposition (verweist auf rechnung und artikel)."] },
      start: ["Ich würde …, damit …", "Für jede Tabelle …"],
      anstoss: [["Was muss die Datenbank über jede Spalte wissen? Den Namen? Die Art der Werte?", "Was muss die Datenbank über jede Spalte wissen – nur den Namen oder auch die Art der Werte?"],
        ["Wie erfährt die Datenbank: kundennr in rechnung muss auf einen echten Kunden zeigen?", "Wie erfährt die Datenbank, dass kundennr in rechnung auf einen echten Kunden zeigen muss?"]],
      ideen: [
        { x: "Die Tabellen in der Tabellenkalkulation anlegen.", k: ["Dort prüft niemand die Schlüssel. Eine Rechnung für Kunde 999 wäre möglich.", "Dort prüft niemand die Schlüssel – eine Rechnung für Kunde 999 wäre möglich."] },
        { x: ["Jede Tabelle mit einem Befehl anlegen: Spalten mit Datentyp, dazu Primär- und Fremdschlüssel. In der richtigen Reihenfolge.", "Jede Tabelle mit einem Befehl anlegen: Spalten mit Datentyp, dazu Primär- und Fremdschlüssel – in der richtigen Reihenfolge."], k: ["Das ist die Idee der Stunde: SQL mit `CREATE DATABASE` und `CREATE TABLE … PRIMARY KEY … FOREIGN KEY … REFERENCES …`.", "Das ist die Idee der Stunde: **SQL-DDL** mit `CREATE DATABASE` und `CREATE TABLE … PRIMARY KEY … FOREIGN KEY … REFERENCES …`."] },
        { x: "Erst Daten eintragen, die Schlüssel später ergänzen.", k: ["Dann können vorher schon falsche Daten hineinkommen.", "Dann können vorher schon falsche Daten hineinrutschen."] },
        { x: "Alle Spalten als Text anlegen. Das passt immer.", k: ["Dann kann die Datenbank nicht rechnen. Und sie prüft nicht, ob ein Preis eine Zahl ist.", "Dann kann die Datenbank weder rechnen noch prüfen, ob ein Preis eine Zahl ist."] }],
      passt: 1,
      bruecke: ["Ihre Idee heißt **CREATE TABLE**: `CREATE TABLE kunde (kundennr INT PRIMARY KEY, firma VARCHAR(50), …);`. Jede Spalte bekommt einen **Datentyp**. Der **PRIMARY KEY** macht jede Zeile eindeutig. `FOREIGN KEY (kundennr) REFERENCES kunde(kundennr)` sorgt dafür: Es gibt nur Verweise auf echte Kunden.",
        "Ihre Idee heißt **CREATE TABLE**: `CREATE TABLE kunde (kundennr INT PRIMARY KEY, firma VARCHAR(50), …);`. Jede Spalte bekommt einen **Datentyp**, der **PRIMARY KEY** macht jede Zeile eindeutig, und `FOREIGN KEY (kundennr) REFERENCES kunde(kundennr)` sorgt dafür, dass nur Verweise auf echte Kunden möglich sind."]
    }
  },
  "12.2-M08": {
    tls: ["Die Tabellen sind leer. Heute füllen Sie sie. Ein neuer Kunde kommt dazu. Ein Kunde zieht um. Eine Rechnung wird storniert. Herr Okafor sagt: „Vorsicht! In der Datenbank gibt es keine Rückgängig-Taste.“", "Die Tabellen stehen, sind aber noch leer. Heute kommt Leben hinein: Ein neuer Kunde wird erfasst, ein anderer zieht um, eine Rechnung wird storniert. Herr Okafor mahnt zur Vorsicht: „In der Datenbank gibt es keine Rückgängig-Taste.“"],
    frage: ["Ein neuer Kunde, ein Umzug, ein Storno: Wie tragen wir Daten ein? Wie ändern und löschen wir sie – ohne aus Versehen zu viel zu treffen?",
      "Ein neuer Kunde, ein Umzug, ein Storno: Wie tragen wir Daten ein, ändern und löschen sie – ohne aus Versehen zu viel zu treffen?"],
    pw: {
      stolper: { q: ["Ein Kollege will den Umzug der Bäckerei eintragen. Er sagt der Datenbank nur: „Setze den Ort auf Bonn.“ Was passiert?", "Ein Kollege will den Umzug der Bäckerei eintragen und sagt der Datenbank nur: „Setze den Ort auf Bonn.“ Was passiert?"],
        opts: ["Nur die Bäckerei wohnt jetzt in Bonn.", ["Alle Kunden wohnen jetzt in Bonn. Es fehlte, welcher Kunde gemeint ist.", "Alle Kunden wohnen jetzt in Bonn – es fehlte, welcher Kunde gemeint ist."], "Nichts.", "Die Datenbank fragt nach."], ok: 1,
        fb: ["Sagt man nicht, welche Zeile gemeint ist, ändert die Datenbank alle Zeilen. Beim Ändern und Löschen muss man immer genau sagen, welche Zeilen betroffen sind.",
          "Ohne Angabe, welche Zeile gemeint ist, ändert die Datenbank alle Zeilen. Bei jedem Ändern und Löschen muss man genau sagen, welche Zeilen betroffen sind."] },
      start: ["Ich würde …, damit …", "Beim Ändern muss man …"],
      anstoss: [["Wie schreibt man einen Brief, damit er genau bei einer Person ankommt?", "Wie adressiert man einen Brief, damit er genau bei einer einzigen Person ankommt?"],
        ["Woran erkennt die Datenbank eindeutig die Bäckerei Sonnenschein?", "Woran erkennt die Datenbank eindeutig die Bäckerei Sonnenschein?"]],
      ideen: [
        { x: "Die Daten direkt in der Tabellenansicht überschreiben.", k: ["Geht bei einer Zeile. Bei vielen Änderungen ist es langsam, und man kann sich verklicken.", "Geht bei einer Zeile – bei vielen Änderungen ist es langsam, und man kann sich verklicken."] },
        { x: ["Drei Befehle: neue Zeilen einfügen, bestimmte Zeilen ändern, bestimmte Zeilen löschen. Beim Ändern und Löschen immer genau sagen, welche – zum Beispiel über die Kundennummer.", "Drei verschiedene Befehle: neue Zeilen einfügen, bestimmte Zeilen ändern, bestimmte Zeilen löschen – beim Ändern und Löschen immer genau angeben, welche (zum Beispiel über die Kundennummer)."], k: ["Das ist die Idee der Stunde: **INSERT INTO**, **UPDATE … SET … WHERE** und **DELETE FROM … WHERE**. Das `WHERE` begrenzt die Zeilen.", "Das ist die Idee der Stunde: **INSERT INTO**, **UPDATE … SET … WHERE** und **DELETE FROM … WHERE**. Das `WHERE` begrenzt die betroffenen Zeilen."] },
        { x: "Bei einer Änderung die ganze Tabelle löschen und neu anlegen.", k: ["Viel zu riskant. Dabei gehen leicht Daten verloren.", "Viel zu riskant – dabei gehen leicht Daten verloren."] },
        { x: "Beim Storno nur die Rechnung löschen. Ihre Positionen bleiben stehen.", k: ["Dann zeigen Positionen auf eine Rechnung, die es nicht mehr gibt. Ist die Prüfung der Fremdschlüssel an, lehnt die Datenbank das ab. Darum: erst die Positionen, dann die Rechnung.", "Dann zeigen Positionen auf eine Rechnung, die es nicht mehr gibt. Ist die Fremdschlüsselprüfung eingeschaltet, lehnt die Datenbank das sogar ab. Darum: erst die Positionen, dann die Rechnung löschen."] }],
      passt: 1,
      bruecke: ["`INSERT INTO kunde VALUES (…)` fügt ein. `UPDATE kunde SET ort = 'Bonn' WHERE kundennr = 101` ändert. `DELETE FROM rechnung WHERE rechnungsnr = 1009` löscht. Ohne `WHERE` trifft UPDATE oder DELETE **alle** Zeilen.",
        "Ihre Idee heißt **Datenmanipulation** (DML): `INSERT INTO kunde VALUES (…)` fügt ein, `UPDATE kunde SET ort = 'Bonn' WHERE kundennr = 101` ändert, `DELETE FROM rechnung WHERE rechnungsnr = 1009` löscht. Ohne `WHERE` trifft UPDATE oder DELETE **alle** Zeilen."]
    }
  },
  "12.2-M09": {
    tls: ["Die Datenbank ist gefüllt. Jetzt kommen Fragen. Der Vertrieb fragt: „Welche Kunden sitzen in Köln?“ Die Buchhaltung fragt: „Welche Rechnungen sind offen?“ Der Einkauf sucht Artikel unter 200 Euro. Jede Abteilung will nur sehen, was sie braucht.", "Die Datenbank ist gefüllt – und die Abteilungen haben Fragen: Der Vertrieb möchte wissen, welche Kunden in Köln sitzen. Die Buchhaltung braucht alle offenen Rechnungen. Der Einkauf sucht Artikel unter 200 Euro. Jede Abteilung will genau das sehen, was sie braucht – nicht mehr."],
    frage: ["Der Vertrieb braucht die Kunden in Köln. Die Buchhaltung braucht die offenen Rechnungen. Wie holen wir genau die Spalten und Zeilen, die jemand braucht?",
      "Der Vertrieb braucht die Kölner Kunden, die Buchhaltung die offenen Rechnungen, der Einkauf die günstigen Artikel. Wie holen wir aus der Datenbank genau die Spalten und Zeilen, die jemand braucht?"],
    pw: {
      stolper: { q: ["Der Vertrieb bekommt die ganze Kundentabelle: alle Spalten, alle Orte. Was ist das Problem?", "Der Vertrieb bekommt die komplette Kundentabelle mit allen Spalten und allen Orten. Was ist das Problem?"],
        opts: ["Keins.", ["Er muss sich die Kunden in Köln und die nötigen Spalten selbst heraussuchen.", "Er muss sich die Kölner Kunden und die nötigen Spalten selbst heraussuchen."], "Die Tabelle ist falsch.", "Der Vertrieb darf keine Kunden sehen."], ok: 1,
        fb: ["Wer alles bekommt, muss selbst suchen. Besser: Die Datenbank gibt nur die gewünschten Spalten (Firma, PLZ). Und nur die passenden Zeilen (Ort = Köln).",
          "Wer alles bekommt, muss selbst suchen. Besser: Die Datenbank liefert nur die gewünschten Spalten (Firma, PLZ) und nur die passenden Zeilen (Ort = Köln)."] },
      start: ["Ich würde der Datenbank sagen: …", "Man müsste festlegen, welche … und welche …"],
      anstoss: [["Im Online-Shop filtern Sie. Was wählen Sie aus: welche Angaben man sieht? Oder welche Produkte?", "Wenn Sie im Online-Shop filtern: Wählen Sie aus, welche Angaben angezeigt werden, oder welche Produkte?"],
        ["Welche Spalten braucht der Vertrieb? Und welche Zeilen?", "Welche Spalten braucht der Vertrieb – und welche Zeilen?"]],
      ideen: [
        { x: "Die ganze Tabelle exportieren und in der Tabellenkalkulation filtern.", k: ["Geht, ist aber umständlich. Und die Daten sind sofort alt, wenn sich etwas ändert.", "Geht, aber umständlich – und die Daten sind sofort veraltet, wenn sich in der Datenbank etwas ändert."] },
        { x: ["Der Datenbank sagen: diese Spalten will ich. Und diese Bedingung müssen die Zeilen erfüllen.", "Der Datenbank sagen, welche Spalten man will und welche Bedingung die Zeilen erfüllen müssen."], k: ["Das ist die Idee der Stunde: `SELECT firma, plz FROM kunde WHERE ort = 'Köln';` – Spalten auswählen (**Projektion**) und Zeilen auswählen (**Selektion**).", "Das ist die Idee der Stunde: `SELECT firma, plz FROM kunde WHERE ort = 'Köln';` – **Projektion** (Spalten) und **Selektion** (Zeilen)."] },
        { x: "Für jede Abteilung eine eigene Kopie der Tabelle anlegen.", k: ["Dann gibt es wieder Doppelungen. Und Widersprüche, sobald sich etwas ändert.", "Dann gibt es wieder Doppelungen – und Widersprüche, sobald sich etwas ändert."] },
        { x: "Die Zeilen von Hand abschreiben.", k: ["Langsam und fehleranfällig. Genau das soll die Datenbank übernehmen.", "Langsam und fehleranfällig – genau das soll die Datenbank übernehmen."] }],
      passt: 1,
      bruecke: ["Ihre Idee heißt **Abfrage**. `SELECT` wählt die Spalten (**Projektion**). `FROM` nennt die Tabelle. `WHERE` wählt die Zeilen (**Selektion**). Mehrere Bedingungen verbindet man mit `AND` und `OR`: `WHERE ort = 'Köln' OR ort = 'Bonn'`.",
        "Ihre Idee heißt **Abfrage**: `SELECT` wählt die Spalten (**Projektion**), `FROM` die Tabelle, `WHERE` die Zeilen (**Selektion**). Mehrere Bedingungen verbindet man mit `AND` und `OR`, zum Beispiel `WHERE ort = 'Köln' OR ort = 'Bonn'`."]
    }
  },
  "12.2-M10": {
    frage: ["Der Vertrieb will die Artikel nach Preis sortiert. Er sucht alle Kunden mit „B“ am Anfang. Und jeden Ort nur einmal. Wie sagen wir das der Datenbank?",
      "Der Vertrieb will die Artikel nach Preis sortiert, alle Kunden mit „B“ am Anfang und jeden Ort nur einmal. Wie sagen wir der Datenbank, in welcher Reihenfolge und nach welchem Muster sie suchen soll?"],
    pw: {
      stolper: { q: ["`SELECT ort FROM kunde;` gibt eine Liste zurück. Köln kommt darin mehrmals vor. Die Orte stehen durcheinander. Was stört den Vertrieb?", "Die Abfrage `SELECT ort FROM kunde;` liefert eine Liste, in der Köln mehrmals vorkommt und die Orte durcheinanderstehen. Was stört den Vertrieb daran?"],
        opts: ["Nichts.", ["Orte stehen mehrmals da. Und sie sind nicht geordnet.", "Orte stehen mehrfach da und ungeordnet."], "Es fehlen Spalten.", "Die Orte sind falsch geschrieben."], ok: 1,
        fb: ["Jeder Kunde liefert seinen Ort. Darum kommt Köln mehrmals vor. Die Reihenfolge ist zufällig. Der Vertrieb will jeden Ort einmal, nach dem Alphabet.",
          "Jeder Kunde liefert seinen Ort – Köln kommt also mehrfach vor, und die Reihenfolge ist zufällig. Der Vertrieb will jeden Ort einmal, alphabetisch."] },
      start: ["Ich würde der Datenbank sagen: …", "Man müsste …, sodass …"],
      anstoss: [["Wie finden Sie im Telefonbuch alle Namen, die mit „B“ anfangen?", "Wie suchen Sie im Telefonbuch alle Namen, die mit „B“ anfangen?"],
        ["Was ist der Unterschied: „Preis zwischen 100 und 200“ und „Preis genau 100 oder genau 200“?", "Was ist der Unterschied zwischen „Preis zwischen 100 und 200“ und „Preis genau 100 oder genau 200“?"]],
      ideen: [
        { x: "Das Ergebnis in die Tabellenkalkulation kopieren und dort sortieren.", k: ["Geht. Aber bei jeder neuen Abfrage wieder. Die Datenbank kann das selbst.", "Geht, aber bei jeder neuen Abfrage wieder – die Datenbank kann das selbst."] },
        { x: ["Der Datenbank sagen: Sortiere nach Preis. Zeige jeden Ort nur einmal. Suche nach einem Muster wie „fängt mit B an“.", "Der Datenbank sagen: sortiere nach Preis, zeige jeden Ort nur einmal, suche nach einem Muster wie „fängt mit B an“."], k: ["Das ist die Idee der Stunde: `ORDER BY preis`, `SELECT DISTINCT ort`, `WHERE firma LIKE 'B%'`. Dazu kommen `BETWEEN` und `IN`.", "Das ist die Idee der Stunde: `ORDER BY preis`, `SELECT DISTINCT ort`, `WHERE firma LIKE 'B%'` – dazu `BETWEEN` und `IN`."] },
        { x: "Für die Suche alle Firmennamen einzeln mit = vergleichen.", k: ["Man müsste alle Namen kennen. Bei neuen Kunden ändert man die Abfrage.", "Man müsste alle Namen kennen – und bei neuen Kunden die Abfrage ändern."] },
        { x: "Die Tabelle dauerhaft nach Preis sortiert speichern.", k: ["Eine Tabelle hat keine feste Reihenfolge. Sortiert wird bei der Abfrage.", "Eine Tabelle hat keine feste Reihenfolge – sortiert wird bei der Abfrage."] }],
      passt: 1,
      bruecke: ["Ihre Wünsche heißen in SQL: `ORDER BY preis ASC` oder `DESC` sortiert. `SELECT DISTINCT ort` zeigt Doppelte nur einmal. `LIKE 'B%'` sucht nach einem Muster (% = beliebig viele Zeichen, _ = genau eins). `BETWEEN 100 AND 200` wählt einen Bereich. `IN ('Köln', 'Bonn')` wählt aus einer Liste.",
        "Ihre Wünsche heißen in SQL: `ORDER BY preis ASC/DESC` sortiert, `SELECT DISTINCT ort` blendet Doppelte aus, `LIKE 'B%'` sucht nach einem Muster (% = beliebig viele Zeichen, _ = genau eins), `BETWEEN 100 AND 200` wählt einen Bereich, `IN ('Köln', 'Bonn')` eine Liste."]
    }
  }
};
