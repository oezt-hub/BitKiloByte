/* Problem-Werkstatt, Reihe 5 (Von der Liste zur Datenbank). Texte als [vereinfacht, standard]. */
module.exports = {
  "12.2-E01": {
    tls: ["Herr Okafor zeigt Ihnen die Liste der Buchhaltung. „Schauen Sie mal auf die Bäckerei Sonnenschein“, sagt er. In zwei Zeilen steht Köln, in der dritten Bonn. Welche Angabe stimmt? Und wie verhindern wir, dass so etwas wieder passiert?",
      "Herr Okafor legt Ihnen einen Ausdruck der Rechnungsliste hin: „Schauen Sie sich die Bäckerei Sonnenschein an.“ In zwei Zeilen steht Köln, in der dritten Bonn. Welche Angabe stimmt? Und vor allem: Wie verhindern wir, dass so etwas noch einmal passiert?"],
    frage: ["In der Liste widersprechen sich die Daten der Bäckerei. Wie speichern wir die Daten so, dass jede Angabe nur einmal vorkommt?",
      "In der Rechnungsliste widersprechen sich die Daten der Bäckerei. Wie speichern wir die Daten so, dass jede Angabe nur einmal vorkommt und sich nichts mehr widersprechen kann?"],
    pw: {
      stolper: { q: ["Die Bäckerei Sonnenschein steht dreimal in der Liste. Sie zieht nach Bonn. An wie vielen Stellen muss man den Ort ändern?", "Die Bäckerei Sonnenschein steht dreimal in der Liste und zieht nach Bonn. An wie vielen Stellen muss der Ort geändert werden?"],
        opts: ["an einer", "an drei", "an keiner", "an zehn"], ok: 1,
        fb: ["Dreimal gespeichert heißt: dreimal ändern. Vergisst man eine Zeile, widersprechen sich die Daten. Genau das ist passiert.",
          "Dreimal gespeichert heißt: dreimal ändern. Vergisst man eine Zeile, widersprechen sich die Daten – genau das ist passiert."] },
      start: ["Ich würde …, damit …", "Man müsste … aufteilen, sodass …"],
      anstoss: [["Wie oft steht in Ihrem Handy die Nummer Ihrer besten Freundin? Einmal? Oder bei jeder Nachricht neu?", "Wie oft ist in Ihrem Handy die Nummer Ihrer besten Freundin gespeichert – einmal oder bei jeder Nachricht neu?"],
        ["Welche Angaben gehören eigentlich zum Kunden? Welche zur Rechnung? Welche zum Artikel?", "Welche Angaben in der Liste gehören eigentlich zum Kunden, welche zur Rechnung, welche zum Artikel?"]],
      ideen: [
        { x: "Die Liste behalten und bei Änderungen besser aufpassen.", k: ["Das Problem bleibt: Jede Angabe steht mehrmals da. Jede Änderung muss man mehrmals machen.", "Das Problem bleibt: Jede Angabe steht mehrfach da, jede Änderung muss mehrfach gemacht werden."] },
        { x: ["Die Liste aufteilen: Kunden, Rechnungen und Artikel bekommen je eine eigene Tabelle. Jeder Kunde steht nur einmal da. Die Rechnung merkt sich nur seine Nummer.", "Die Liste aufteilen: Kunden, Rechnungen und Artikel bekommen je eine eigene Tabelle. Jeder Kunde steht nur einmal da, die Rechnung merkt sich nur seine Nummer."], k: ["Das ist die Idee der Stunde: **Tabellen** mit **Primärschlüssel** (zum Beispiel kundennr) und **Fremdschlüssel** (kundennr in der Tabelle rechnung).", "Das ist die Idee der Stunde: **Tabellen** mit **Primärschlüssel** (zum Beispiel kundennr) und **Fremdschlüssel** (kundennr in der Tabelle rechnung). So steht jede Angabe nur einmal."] },
        { x: "Für jeden Kunden eine eigene Datei anlegen.", k: ["Dann liegen die Rechnungen in vielen Dateien. Auswertungen über alle Kunden werden schwer.", "Dann sind die Rechnungen auf viele Dateien verteilt – Auswertungen über alle Kunden werden schwierig."] },
        { x: "Die alten Zeilen löschen und nur die neueste behalten.", k: ["Dann gehen Rechnungen verloren. Die Buchhaltung braucht aber alle.", "Dann gehen Rechnungen verloren – die Buchhaltung braucht aber alle."] }],
      passt: 1,
      bruecke: ["Doppelt gespeicherte Daten heißen **Redundanz**. Sie führen zu Widersprüchen (**Inkonsistenz**). Die Lösung sind **Tabellen**: Jede Zeile hat einen **Primärschlüssel**, der sie eindeutig macht. Ein **Fremdschlüssel** zeigt auf eine Zeile in einer anderen Tabelle.",
        "Ihre Idee „aufteilen, jede Angabe nur einmal, die Rechnung merkt sich nur die Kundennummer“: Doppelt gespeicherte Daten heißen **Redundanz** und führen zu Widersprüchen (**Inkonsistenz**). Die Lösung sind **Tabellen** (Relationen): Jede Zeile wird über einen **Primärschlüssel** eindeutig erkannt, ein **Fremdschlüssel** verweist auf eine Zeile einer anderen Tabelle."]
    }
  },
  "12.2-E02": {
    tls: ["Die Liste ist zerlegt. Aber wie hängen die Teile zusammen? Herr Okafor will: Das ganze Team versteht den Aufbau, bevor jemand eine Tabelle anlegt. „Ich will auf einem Blatt sehen, welche Dinge wir speichern, welche Angaben sie haben und wie sie zusammenhängen.“",
      "Die Liste ist zerlegt – aber wie hängen die Teile zusammen? Herr Okafor möchte, dass das ganze Team den Aufbau versteht, bevor irgendjemand eine Tabelle anlegt: „Ich will auf einem einzigen Blatt sehen, welche Dinge wir speichern, welche Angaben sie haben und wie sie zusammenhängen.“"],
    frage: ["Bevor gebaut wird, soll das Team den Aufbau verstehen. Wie zeigen wir auf einen Blick: Welche Dinge speichern wir? Welche Angaben haben sie? Wie hängen sie zusammen?",
      "Bevor gebaut wird, soll das ganze Team den Aufbau der Datenbank auf einen Blick verstehen. Wie stellen wir dar, welche Dinge wir speichern, welche Angaben sie haben und wie sie zusammenhängen?"],
    pw: {
      stolper: { q: ["Lesen Sie Herrn Okafors Notiz. Wie viele Rechnungen kann ein Kunde haben? Und wie viele Kunden hat eine Rechnung?", "Lesen Sie Herrn Okafors Notiz. Wie viele Rechnungen kann ein Kunde haben – und wie viele Kunden eine Rechnung?"],
        opts: ["Ein Kunde genau eine Rechnung, eine Rechnung genau einen Kunden.", "Ein Kunde beliebig viele Rechnungen, eine Rechnung genau einen Kunden.", "Ein Kunde keine Rechnung, eine Rechnung viele Kunden.", "Beides beliebig viele."], ok: 1,
        fb: ["Ein Kunde kann viele Rechnungen bekommen. Aber jede Rechnung gehört zu genau einem Kunden. Genau das muss der Plan zeigen.",
          "Ein Kunde kann viele Rechnungen bekommen, aber jede Rechnung gehört zu genau einem Kunden. Diese „wie viele zu wie vielen“-Frage muss der Plan zeigen."] },
      start: ["Ich würde …, damit …", "Man könnte zeichnen: …"],
      anstoss: [["Wie zeichnet man einen Stammbaum oder ein Organigramm? Mit Kästen und Linien?", "Wie zeichnet man einen Stammbaum oder ein Organigramm – womit stellt man Personen dar, womit ihre Verbindungen?"],
        ["Welche Wörter in der Notiz sind „Dinge“? Welche beschreiben die Dinge? Welche verbinden sie?", "Welche Wörter in der Notiz sind „Dinge“, welche beschreiben sie, und welche verbinden sie miteinander?"]],
      ideen: [
        { x: "Alles in einem langen Text beschreiben.", k: ["Geht. Aber niemand sieht auf einen Blick, wie die Teile zusammenhängen.", "Geht, aber niemand sieht auf einen Blick, wie die Teile zusammenhängen."] },
        { x: ["Eine Zeichnung: Kästen für die Dinge, daran ihre Angaben, Linien für die Zusammenhänge. An die Linie schreibt man „1“ und „viele“.", "Eine Zeichnung: Kästen für die Dinge, daran ihre Angaben, Linien für die Zusammenhänge – mit „1“ und „viele“ an der Linie."], k: ["Das ist die Idee der Stunde: das **ER-Diagramm**. Rechtecke = **Entitätstypen**, Ovale = **Attribute**, Raute = **Beziehung**, dazu 1:n.", "Das ist die Idee der Stunde: das **ER-Diagramm**. Rechtecke = **Entitätstypen**, Ovale = **Attribute**, Raute = **Beziehung**, dazu die **Kardinalität** 1:n."] },
        { x: "Gleich die Tabellen in der Datenbank anlegen und ausprobieren.", k: ["Fehler im Aufbau merkt man dann erst spät. Dann muss man Tabellen wieder umbauen.", "Fehler im Aufbau merkt man dann erst spät – und muss Tabellen wieder umbauen."] },
        { x: "Eine einzige Tabelle mit allen Spalten aufmalen.", k: ["Das wäre wieder die alte Liste mit allen Doppelungen.", "Das wäre wieder die alte Liste mit allen Doppelungen."] }],
      passt: 1,
      bruecke: ["„Kästen, Angaben, Linien mit 1 und viele“ heißt **ER-Diagramm**. Rechteck = **Entitätstyp** (Kunde, Rechnung). Oval = **Attribut**. Raute = **Beziehung**. An der Linie steht die **Kardinalität**: 1 Kunde – n Rechnungen (1:n). Der Schlüssel wird unterstrichen.",
        "Ihre Idee „Kästen, Angaben, Linien mit 1 und viele“ heißt **ER-Diagramm** (Entity-Relationship). Rechteck = **Entitätstyp** (Kunde, Rechnung), Oval = **Attribut**, Raute = **Beziehung**, an der Linie die **Kardinalität**: 1 Kunde – n Rechnungen (1:n). Der Schlüssel wird unterstrichen."]
    }
  },
  "12.2-E03": {
    frage: ["Auf einer Rechnung stehen mehrere Artikel. Ein Artikel steht auf vielen Rechnungen. Wie zeigt das der Plan? Und wo steht, wie viele Stück verkauft wurden?",
      "Auf einer Rechnung stehen mehrere Artikel, und ein Artikel steht auf vielen Rechnungen. Wie bilden wir das im Plan ab – und wo hält der Plan fest, wie viele Stück verkauft wurden?"],
    pw: {
      stolper: { q: ["Rechnung 1002 enthält 3 Barcode-Scanner. Wozu gehört die Angabe „3 Stück“?", "Rechnung 1002 enthält 3 Barcode-Scanner. Wozu gehört die Angabe „3 Stück“?"],
        opts: ["nur zum Artikel Barcode-Scanner", "nur zur Rechnung 1002", "zur Verbindung von Rechnung 1002 und Barcode-Scanner", "zum Kunden"], ok: 2,
        fb: ["Die 3 gilt nur für den Scanner auf genau dieser Rechnung. Auf Rechnung 1004 ist es 1 Stück. Die Menge gehört also zu beiden zusammen.",
          "Die 3 gilt nur für den Scanner auf genau dieser Rechnung – auf Rechnung 1004 ist es 1 Stück. Die Menge gehört also zu beiden zusammen."] },
      start: ["Ich würde …, damit …", "Die Menge gehört …, weil …"],
      anstoss: [["Ein Stundenplan: Eine Klasse hat viele Lehrkräfte. Eine Lehrkraft hat viele Klassen. Wo steht, welches Fach?", "Denken Sie an einen Stundenplan: Eine Klasse hat viele Lehrkräfte, eine Lehrkraft viele Klassen. Wo steht dann, welches Fach unterrichtet wird?"],
        ["Wie viele Artikel kann eine Rechnung haben? Auf wie vielen Rechnungen kann ein Artikel stehen?", "Wie viele Artikel kann eine Rechnung haben – und auf wie vielen Rechnungen kann ein Artikel stehen?"]],
      ideen: [
        { x: "Die Menge als Angabe des Artikels speichern.", k: ["Dann hätte der Scanner überall dieselbe Menge. Auf 1002 sind es aber 3, auf 1004 nur 1.", "Dann hätte der Barcode-Scanner überall dieselbe Menge – auf 1002 sind es aber 3, auf 1004 nur 1."] },
        { x: ["Rechnung und Artikel als „viele zu viele“ verbinden. Die Menge kommt an diese Verbindung.", "Die Verbindung zwischen Rechnung und Artikel als „viele zu viele“ zeichnen und die Menge an diese Verbindung schreiben."], k: ["Das ist die Idee der Stunde: eine **n:m-Beziehung** mit dem **Beziehungsattribut** menge.", "Das ist die Idee der Stunde: eine **n:m-Beziehung** mit dem **Beziehungsattribut** menge."] },
        { x: "In der Rechnung Spalten artikel1, artikel2, artikel3 vorsehen.", k: ["Was ist bei vier Artikeln? Und viele Felder bleiben leer.", "Und bei vier Artikeln? Außerdem bleiben viele Felder leer."] },
        { x: "Die Menge als Angabe der Rechnung speichern.", k: ["Eine Rechnung hat mehrere Artikel mit verschiedenen Mengen. Eine Zahl reicht nicht.", "Eine Rechnung hat mehrere Artikel mit verschiedenen Mengen – eine einzige Zahl reicht nicht."] }],
      passt: 1,
      bruecke: ["„Viele zu viele, die Menge an die Verbindung“ heißt **n:m-Beziehung** mit **Beziehungsattribut**. Eine Rechnung enthält n Artikel. Ein Artikel steht auf m Rechnungen. Die Menge hängt von beiden ab. Darum steht sie an der Raute.",
        "Ihre Idee „viele zu viele, die Menge an die Verbindung“ heißt **n:m-Beziehung** mit **Beziehungsattribut**: Eine Rechnung enthält n Artikel, ein Artikel steht auf m Rechnungen. Die Menge hängt von beiden ab und steht deshalb an der Raute."]
    }
  },
  "12.2-E04": {
    tls: ["Das ER-Modell ist fertig. Aber ein Datenbanksystem kennt keine Rauten und Ovale. Es kennt nur Tabellen. „Wie wird aus unserer Zeichnung eine Datenbank?“, fragt Herr Okafor. „Jede Linie im Bild soll auch in den Tabellen erhalten bleiben.“",
      "Das ER-Modell ist fertig – doch ein Datenbanksystem kennt keine Rauten und Ovale, sondern nur **Tabellen**. „Wie wird aus unserer Zeichnung eine Datenbank?“, fragt Herr Okafor. „Und zwar so, dass jede Linie im Bild auch in den Tabellen erhalten bleibt.“"],
    frage: ["Eine Datenbank kennt nur Tabellen. Wie werden aus der Zeichnung Tabellen? Und kein Zusammenhang darf verloren gehen.",
      "Ein Datenbanksystem kennt nur Tabellen. Wie wird aus Rechtecken, Ovalen und Rauten ein Satz von Tabellen – ohne dass ein Zusammenhang verloren geht?"],
    pw: {
      stolper: { q: ["Rechnung und Artikel sind n:m verbunden. Ein Kollege schreibt die artikelnr in die Tabelle rechnung. Was passiert bei Rechnung 1001 mit drei Artikeln?", "Rechnung und Artikel stehen in einer n:m-Beziehung. Ein Kollege speichert die artikelnr in der Tabelle rechnung. Was passiert bei Rechnung 1001 mit drei Artikeln?"],
        opts: ["Alles passt in eine Zeile.", ["Es passt nur ein Artikel pro Rechnung. Oder die Rechnung steht dreimal da.", "Es passt nur ein Artikel pro Rechnung – oder die Rechnung steht dreimal da."], "Der Artikel wird gelöscht.", "Die Datenbank erweitert die Spalte selbst."], ok: 1,
        fb: ["In ein Feld passt nur ein Wert. Für drei Artikel braucht man drei Zeilen. Dann steht die Rechnung wieder mehrmals da. Für n:m reicht ein Fremdschlüssel nicht.",
          "In ein Feld passt nur ein Wert. Für drei Artikel bräuchte man drei Zeilen – dann stünde die Rechnung wieder mehrfach da. Für n:m reicht ein Fremdschlüssel nicht."] },
      start: ["Ich würde …, damit …", "Aus jedem … wird …"],
      anstoss: [["Bei 1:n: Wo merkt man sich die Verbindung besser? Beim einen Kunden oder bei jeder seiner Rechnungen?", "Bei 1:n: Wo merkt man sich die Verbindung besser – beim einen Kunden oder bei jeder seiner Rechnungen?"],
        ["Die Verbindung hat selbst eine Angabe: die Menge. Wo könnte sie wohnen?", "Wenn eine Verbindung selbst eine Angabe hat (die Menge): Wo könnte sie „wohnen“?"]],
      ideen: [
        { x: "Alles wieder in eine Tabelle schreiben.", k: ["Dann sind die Doppelungen zurück. Genau die wollten wir loswerden.", "Dann ist die Redundanz zurück – genau die wollten wir loswerden."] },
        { x: ["Aus jedem Rechteck eine Tabelle machen. Bei 1:n die Nummer der 1-Seite in die n-Seite schreiben. Für n:m eine eigene Tabelle dazwischen anlegen.", "Aus jedem Rechteck eine Tabelle machen; bei 1:n die Nummer der 1-Seite in die n-Seite schreiben; für n:m eine eigene Tabelle dazwischen anlegen."], k: ["Das ist die Idee der Stunde: die drei **Abbildungsregeln** ins **Relationenmodell**, mit **Fremdschlüsseln** und der Zwischentabelle rechnungsposition.", "Das ist die Idee der Stunde: die drei **Abbildungsregeln** ins **Relationenmodell**, mit **Fremdschlüsseln** und der Zwischentabelle rechnungsposition."] },
        { x: "Bei 1:n die Rechnungsnummern beim Kunden speichern.", k: ["Ein Kunde hat viele Rechnungen. Mehrere Nummern passen nicht in ein Feld. Der Fremdschlüssel gehört auf die n-Seite.", "Ein Kunde hat viele Rechnungen – mehrere Nummern passen nicht in ein Feld. Der Fremdschlüssel gehört auf die n-Seite."] },
        { x: "Für jede Beziehung immer eine eigene Tabelle.", k: ["Bei 1:n ist das nicht nötig. Ein Fremdschlüssel reicht. Eigene Tabellen braucht man für n:m.", "Bei 1:n ist das unnötig – ein Fremdschlüssel reicht. Eigene Tabellen braucht man für n:m."] }],
      passt: 1,
      bruecke: ["Aus Ihrer Idee werden drei Regeln: 1. Jeder **Entitätstyp** wird eine Tabelle. 2. Bei **1:n** kommt der Schlüssel der 1-Seite als **Fremdschlüssel** in die n-Seite (kundennr in rechnung). 3. Eine **n:m**-Beziehung wird eine eigene Tabelle (rechnungsposition). Ihr Schlüssel besteht aus beiden Fremdschlüsseln. Die Menge kommt mit hinein.",
        "Ihre Idee wird zu drei Regeln: 1. Jeder **Entitätstyp** wird eine Tabelle. 2. Bei **1:n** wandert der Primärschlüssel der 1-Seite als **Fremdschlüssel** in die n-Seite (kundennr in rechnung). 3. Eine **n:m**-Beziehung wird eine eigene Tabelle (rechnungsposition) mit **zusammengesetztem Primärschlüssel** aus beiden Fremdschlüsseln – das Beziehungsattribut menge kommt mit hinein."]
    }
  },
  "12.2-E05": {
    tls: ["Ein Praktikant hat alle Rechnungsdaten in eine einzige große Tabelle geschrieben. „Dann sieht man alles auf einen Blick“, sagt er. In der Spalte artikel stehen ganze Sätze. Herr Okafor schüttelt den Kopf: „So kommt mir keine Tabelle in die Datenbank. Wir prüfen sie Schritt für Schritt.“",
      "Ein Praktikant hat alle Rechnungsdaten in eine einzige große Tabelle geschrieben – „damit man alles auf einen Blick sieht“. In der Spalte artikel stehen ganze Sätze. Herr Okafor schüttelt den Kopf: „So kommt mir keine Tabelle in die Datenbank. Wir prüfen sie Schritt für Schritt.“"],
    frage: ["Die Tabelle des Praktikanten sieht übersichtlich aus. Aber taugt sie für die Datenbank? Wie prüft man eine Tabelle Schritt für Schritt? Und wie macht man sie besser?",
      "Die Tabelle des Praktikanten sieht übersichtlich aus – aber taugt sie für die Datenbank? Wie prüft man eine Tabelle Schritt für Schritt, und wie bringt man sie in Ordnung?"],
    pw: {
      stolper: { q: ["In der Spalte artikel steht: „3 Kassensystem Start 350.00 (1 Stück), 4 Schulung (1 Tag) 680.00 (2 Stück)“. Herr Okafor will wissen: Wie viele Schulungstage wurden verkauft? Was ist das Problem?", "In der Spalte artikel steht „3 Kassensystem Start 350.00 (1 Stück), 4 Schulung (1 Tag) 680.00 (2 Stück)“. Herr Okafor will wissen, wie viele Schulungstage insgesamt verkauft wurden. Was ist das Problem?"],
        opts: ["Keins. Man zählt die Zahlen in Klammern.", ["In einem Feld stecken viele Angaben. Die Datenbank kann die Menge nicht einzeln auswerten.", "In einem Feld stecken mehrere Angaben – die Datenbank kann die Menge nicht einzeln auswerten."], "Die Preise sind falsch.", "Die Tabelle hat zu wenige Zeilen."], ok: 1,
        fb: ["Ein Feld mit vielen Angaben kann man nicht sortieren, filtern oder zusammenzählen. Jede Angabe braucht ihr eigenes Feld.",
          "Ein Feld mit vielen Angaben kann man weder sortieren noch filtern noch zusammenzählen. Jede Angabe braucht ihr eigenes Feld."] },
      start: ["Ich würde zuerst prüfen, ob …", "Man müsste …, damit …"],
      anstoss: [["Welche Angaben hängen nur vom Kunden ab? Stehen sie trotzdem bei jeder Rechnung?", "Welche Angaben in der Tabelle hängen nur vom Kunden ab – und stehen trotzdem bei jeder Rechnung?"],
        ["Was müsste man ändern, wenn der Preis der Schulung sich ändert?", "Was müsste man alles ändern, wenn sich der Preis der Schulung ändert?"]],
      ideen: [
        { x: "Die Tabelle lassen und bei Auswertungen von Hand zählen.", k: ["Dann rechnet wieder ein Mensch. Und die Doppelungen bleiben.", "Dann rechnet wieder ein Mensch – und die Doppelungen bleiben."] },
        { x: ["In drei Schritten prüfen: Steht in jedem Feld nur ein Wert? Hängt jede Spalte vom ganzen Schlüssel ab? Hängt eine Spalte nur an einer anderen Spalte, die kein Schlüssel ist? Dann passend aufteilen.", "In drei Schritten prüfen: Steht in jedem Feld nur ein Wert? Hängt jede Spalte vom ganzen Schlüssel ab? Hängt eine Spalte nur von einer anderen Nicht-Schlüssel-Spalte ab? Dann passend aufteilen."], k: ["Das ist die Idee der Stunde: die **Normalformen** 1NF, 2NF und 3NF als Prüfschritte.", "Das ist die Idee der Stunde: die **Normalformen** 1NF, 2NF und 3NF als Prüfschritte."] },
        { x: "Die Spalte artikel einfach löschen.", k: ["Dann fehlen die Artikel ganz. Die Rechnung hätte keinen Inhalt mehr.", "Dann fehlen die Artikel ganz – die Rechnung hätte keinen Inhalt mehr."] },
        { x: "Für jeden Artikel eine neue Spalte anlegen: artikel1, artikel2 …", k: ["Wie viele Spalten braucht man? Viele bleiben leer. Auswertungen werden umständlich.", "Wie viele Spalten braucht man? Viele bleiben leer, und Auswertungen werden umständlich."] }],
      passt: 1,
      bruecke: ["Ihre Prüfschritte heißen **Normalformen**. **1NF**: In jedem Feld steht genau ein Wert. **2NF**: Jede Spalte hängt vom ganzen Schlüssel ab. **3NF**: Keine Spalte hängt nur an einer anderen Spalte, die kein Schlüssel ist (zum Beispiel der Ort an der PLZ). Verstößt eine Tabelle dagegen, teilt man sie auf.",
        "Ihre Prüfschritte heißen **Normalformen**: **1NF** – jedes Feld enthält genau einen Wert (atomar). **2NF** – jede Nichtschlüsselspalte hängt vom ganzen Schlüssel ab, nicht nur von einem Teil. **3NF** – keine Nichtschlüsselspalte hängt von einer anderen Nichtschlüsselspalte ab (zum Beispiel der Ort von der PLZ). Wer gegen eine Regel verstößt, teilt die Tabelle auf."]
    }
  }
};
