/* Problem-Werkstatt, Reihe 5 (Die Fuhrpark-Datenbank, Herr Schröder). Texte als [vereinfacht, standard].
   Neues Szenario seit 17.12.2026 – tls und frage kommen aus tools/reihen/r5/didaktik.js, hier nur die Werkstatt (pw). */
module.exports = {
  "12.2-E01": {
    pw: {
      stolper: { q: ["Herr Schröder hat drei Fahrzeuge. Seine Auswertung zeigt aber vier. Woran liegt das?", "Die wheresoft GmbH hat drei Fahrzeuge, Herrn Schröders Auswertung zählt aber vier. Woran liegt das?"],
        opts: ["Die Tabellenkalkulation rechnet falsch.", ["Der Transporter steht in verschiedenen Schreibweisen in der Liste. Jede Schreibweise zählt als eigenes Fahrzeug.", "Der Transporter ist in verschiedenen Schreibweisen eingetragen – jede Schreibweise zählt als eigenes Fahrzeug."], "Es wurde heimlich ein Fahrzeug gekauft.", "Ein Fahrzeug fährt doppelt so viel."], ok: 1,
        fb: ["Die Fahrzeugdaten werden bei jeder Fahrt neu abgetippt. Dabei entstehen verschiedene Schreibweisen. Für die Auswertung sind das verschiedene Fahrzeuge.",
          "Die Fahrzeugdaten werden bei jeder Fahrt neu eingetragen. Dabei entstehen abweichende Schreibweisen – und für die Auswertung sind das verschiedene Fahrzeuge."] },
      start: ["Ich würde …, damit …", "Jedes Fahrzeug …, und jede Fahrt …"],
      anstoss: [["In Ihrem Handy steht jeder Kontakt einmal. Im Chat steht nur, von wem eine Nachricht kommt.", "In Ihrem Handy ist jeder Kontakt genau einmal gespeichert. Ein Chat speichert nur, von wem eine Nachricht kommt – nicht jedes Mal die ganze Adresse."],
        ["Was muss eine Fahrt über das Fahrzeug wissen: alle Daten oder nur, welches es war?", "Was muss eine Fahrt über das Fahrzeug speichern – alle Daten oder nur, welches Fahrzeug gemeint ist?"]],
      ideen: [
        { x: "Bei jeder Fahrt besser aufpassen und die Fahrzeugdaten richtig abtippen.", k: ["Das Problem bleibt: Bei jeder Fahrt kann man sich wieder vertippen.", "Das Problem bleibt: Bei jeder neuen Fahrt kann wieder eine abweichende Schreibweise entstehen."] },
        { x: ["Jedes Fahrzeug nur einmal in einer eigenen Liste mit Nummer speichern. Bei der Fahrt steht nur noch die Nummer.", "Jedes Fahrzeug nur einmal mit einer Nummer in einer eigenen Liste speichern; bei der Fahrt steht nur noch diese Nummer."], k: ["Das ist die Idee der Lerneinheit: Die Liste wird in **Tabellen** zerlegt. Die Fahrt merkt sich nur die **fahrzeugnr**. Kennzeichen und Modell stehen nur einmal in der Tabelle fahrzeug.", "Das ist die Idee der Lerneinheit: Die Liste wird in **Tabellen** zerlegt. Die Fahrt speichert nur die **fahrzeugnr**; Kennzeichen und Modell stehen genau einmal in der Tabelle fahrzeug."] },
        { x: "Das Kennzeichen ganz weglassen.", k: ["Dann weiß niemand mehr, welches Fahrzeug gefahren ist.", "Dann ist nicht mehr nachvollziehbar, welches Fahrzeug gefahren ist."] },
        { x: "Für jedes Fahrzeug eine eigene Datei mit allen Fahrten.", k: ["Dann stehen die Personen wieder in jeder Datei. Und eine Auswertung über alle Fahrzeuge wird schwer.", "Dann stehen die Personendaten wieder mehrfach, und eine Auswertung über alle Fahrzeuge wird aufwendig."] }],
      passt: 1,
      bruecke: ["„Jedes Fahrzeug einmal, die Fahrt merkt sich nur die Nummer“ ist der Kern einer **Datenbank**. Die Angaben stehen in **Tabellen**. Jede Zeile hat einen **Primärschlüssel**, zum Beispiel die fahrzeugnr. Doppelt gespeicherte Angaben heißen **Redundanz**. Sie führen zu Widersprüchen.",
        "Ihre Idee „jedes Fahrzeug einmal, die Fahrt merkt sich nur die Nummer“ ist der Kern einer **relationalen Datenbank**: Die Angaben stehen in **Tabellen**, jede Zeile wird durch einen **Primärschlüssel** (z. B. fahrzeugnr) eindeutig. Mehrfach gespeicherte Angaben heißen **Redundanz** – sie führen zu Anomalien und Widersprüchen (Inkonsistenz)."]
    }
  },
  "12.2-E02": {
    pw: {
      stolper: { q: ["Herr Okafor will erst einen Plan zeichnen. Ein Kollege sagt: „Wir legen einfach los.“ Was ist das Risiko?", "Herr Okafor möchte die Datenbank zuerst als Plan zeichnen. Ein Kollege will sofort Tabellen anlegen. Was ist das Risiko?"],
        opts: ["Es gibt keins. Tabellen kann man jederzeit ändern.", ["Man merkt erst spät, dass etwas fehlt oder falsch zusammenhängt. Dann sind schon Daten drin.", "Fehler im Aufbau fallen erst auf, wenn schon Daten gespeichert sind – dann wird das Ändern aufwendig."], "Ohne Plan ist die Datenbank langsamer.", "Ohne Plan darf man keine Datenbank anlegen."], ok: 1,
        fb: ["Wie beim Hausbau: Ein Fehler im Plan kostet einen Radiergummi. Ein Fehler im fertigen Haus kostet viel mehr.",
          "Wie beim Hausbau: Ein Fehler im Plan kostet einen Radiergummi, ein Fehler im fertigen Haus eine Baustelle."] },
      start: ["Ich würde zuerst …, dann …", "Auf dem Plan steht …"],
      anstoss: [["In 12.1 haben Sie vor dem Programmieren ein Klassendiagramm gezeichnet. Was stand darauf?", "In 12.1 stand vor dem Programmieren das Klassendiagramm. Welche Bausteine hatte es?"],
        ["Welche Nomen und welche Verben kommen in Herrn Okafors Notiz vor?", "Achten Sie in Herrn Okafors Notiz auf Nomen und Verben."]],
      ideen: [
        { x: "Eine Liste aller Spalten untereinander schreiben.", k: ["Dann sieht man nicht, was zusammengehört und wie die Dinge verbunden sind.", "Eine Spaltenliste zeigt weder, was zusammengehört, noch wie die Dinge verbunden sind."] },
        { x: ["Die Dinge als Kästen zeichnen, ihre Eigenschaften daran schreiben und die Kästen mit Linien verbinden.", "Die Dinge als Kästen zeichnen, ihre Eigenschaften anhängen und die Kästen mit beschrifteten Linien verbinden."], k: ["Das ist die Idee der Lerneinheit: ein **ER-Diagramm**. Rechtecke für Entitätstypen, Ellipsen für Attribute, Rauten für Beziehungen.", "Das ist die Idee der Lerneinheit: ein **ER-Diagramm** mit Rechtecken (Entitätstypen), Ellipsen (Attribute) und Rauten (Beziehungen) samt Kardinalitäten."] },
        { x: "Gleich ein paar Beispieldaten eintippen.", k: ["Beispieldaten helfen beim Prüfen. Einen Plan ersetzen sie nicht.", "Beispieldaten helfen beim Prüfen, ersetzen aber keinen Plan."] },
        { x: "Den Plan als Fließtext schreiben.", k: ["Ein Text ist schwer zu überblicken. Ein Bild zeigt die Zusammenhänge schneller.", "Ein Fließtext ist schwer zu überblicken; eine Grafik zeigt Zusammenhänge auf einen Blick."] }],
      passt: 1,
      bruecke: ["„Kästen für Dinge, Linien für Beziehungen“ heißt **ER-Diagramm**. Ein **Entitätstyp** ist ein Rechteck, ein **Attribut** eine Ellipse, eine **Beziehung** eine Raute. An die Linien schreibt man, wie viele: die **Kardinalität**, zum Beispiel 1 und n.",
        "Ihre Idee „Kästen für die Dinge, Linien für die Beziehungen“ heißt **ER-Diagramm** (Entity-Relationship). **Entitätstypen** sind Rechtecke, **Attribute** Ellipsen, **Beziehungen** Rauten. An den Linienenden steht die **Kardinalität**, etwa 1 und n."]
    }
  },
  "12.2-E03": {
    pw: {
      stolper: { q: ["Sabine Krüger darf zwei Fahrzeuge fahren. Den Transporter dürfen zwei Personen fahren. Passt das in 1:n?", "Sabine Krüger darf zwei Fahrzeuge fahren, und den Transporter dürfen zwei Personen fahren. Lässt sich das als 1:n darstellen?"],
        opts: ["Ja, mit dem n beim Fahrzeug.", "Ja, mit dem n beim Mitarbeiter.", ["Nein. In beide Richtungen gibt es „viele“.", "Nein – in beide Richtungen gilt „viele“."], "Nein, das lässt sich gar nicht speichern."], ok: 2,
        fb: ["Bei 1:n ist eine Seite immer „genau eins“. Hier ist es in beide Richtungen „viele“.",
          "Bei 1:n ist eine Seite immer „genau eins“. Hier gilt in beide Richtungen „viele“ – das ist eine neue Art von Beziehung."] },
      start: ["Ich würde …, weil …", "In beide Richtungen …"],
      anstoss: [["Denken Sie an Schüler und Kurse in der Schule. Wie viele in jede Richtung?", "Denken Sie an Lernende und Kurse: Wie viele Kurse hat eine Person, wie viele Personen ein Kurs?"],
        ["Das Datum „seit“: Gehört es zur Person, zum Fahrzeug – oder zu beiden zusammen?", "Wovon hängt das Datum „seit“ ab – von der Person, vom Fahrzeug oder von beiden zusammen?"]],
      ideen: [
        { x: "Zwei 1:n-Beziehungen zeichnen, eine in jede Richtung.", k: ["Dann steht dieselbe Information zweimal da. Das ist schon wieder Redundanz.", "Dann wäre dieselbe Information doppelt modelliert – wieder Redundanz."] },
        { x: ["Eine Beziehung mit „viele“ auf beiden Seiten. Das Datum hängt an der Beziehung.", "Eine Beziehung mit „viele“ auf beiden Seiten zeichnen und das Datum an die Beziehung hängen."], k: ["Das ist die Idee der Lerneinheit: eine **n:m-Beziehung** mit dem **Beziehungsattribut** „seit“.", "Das ist die Idee der Lerneinheit: eine **n:m-Beziehung** mit dem **Beziehungsattribut** „seit“."] },
        { x: "Beim Mitarbeiter eine Spalte „darf fahren“ mit allen Fahrzeugen.", k: ["Dann stehen mehrere Werte in einem Feld. Damit kann eine Datenbank nicht arbeiten.", "Dann stünden mehrere Werte in einem Feld – damit kann eine Datenbank weder suchen noch zählen."] },
        { x: "„seit“ beim Fahrzeug speichern.", k: ["Murat Aydın und Paul Richter dürfen den Transporter seit verschiedenen Tagen fahren. Beim Fahrzeug passt nur ein Datum.", "Für den Transporter gelten bei Murat Aydın und Paul Richter verschiedene Daten – beim Fahrzeug ist aber nur eines möglich."] }],
      passt: 1,
      bruecke: ["„Viele auf beiden Seiten“ heißt **n:m**. Es gibt drei Arten: **1:1**, **1:n** und **n:m**. Eine Angabe, die zu beiden Seiten zusammen gehört, ist ein **Beziehungsattribut**. Man zeichnet es an die Raute.",
        "Ihre Idee „viele auf beiden Seiten“ heißt **n:m-Beziehung**. Zusammen mit **1:1** und **1:n** gibt es drei Grundformen der Kardinalität. Eine Angabe, die von beiden Seiten gemeinsam abhängt, ist ein **Beziehungsattribut** und wird an die Raute gezeichnet."]
    }
  },
  "12.2-E04": {
    pw: {
      stolper: { q: ["Die Datenbank kennt nur Tabellen. Wohin kommt das Datum „seit“ aus der Raute „darf fahren“?", "Eine Datenbank speichert nur Tabellen. Wohin kommt das Beziehungsattribut „seit“ aus der Raute „darf fahren“?"],
        opts: ["In die Tabelle mitarbeiter.", "In die Tabelle fahrzeug.", ["In eine eigene Tabelle für die Beziehung.", "In eine eigene Tabelle für die Beziehung."], "Es fällt weg."], ok: 2,
        fb: ["„seit“ hängt von Mitarbeiter und Fahrzeug zusammen ab. Es braucht eine eigene Tabelle mit beiden Nummern.",
          "„seit“ hängt von Mitarbeiter und Fahrzeug gemeinsam ab. Dafür braucht es eine eigene Tabelle, in der beide Nummern stehen."] },
      start: ["Aus jedem … wird …", "Die Fahrt merkt sich …"],
      anstoss: [["In E01 hat die Fahrt die fahrzeugnr bekommen. Warum gerade die Fahrt und nicht das Fahrzeug?", "In E01 hat die Tabelle fahrt die fahrzeugnr erhalten. Warum die Fahrt – und nicht umgekehrt?"],
        ["Wie viele Fahrzeugnummern passen in eine Spalte einer Zeile?", "Wie viele Werte passen in ein Feld einer Zeile?"]],
      ideen: [
        { x: "Alles in eine große Tabelle.", k: ["Das ist wieder das Fahrtenbuch – mit allen Problemen.", "Das wäre wieder das Fahrtenbuch – mit Redundanz und Anomalien."] },
        { x: ["Jedes Rechteck wird eine Tabelle. Die Nummer der anderen Seite kommt dorthin, wo es viele gibt. Für n:m gibt es eine eigene Tabelle.", "Jedes Rechteck wird eine Tabelle; die Nummer der anderen Seite kommt auf die Seite mit „viele“; für n:m entsteht eine eigene Tabelle."], k: ["Das ist die Idee der Lerneinheit: die **drei Regeln** vom ER-Modell zum **Relationenmodell**.", "Das ist die Idee der Lerneinheit: die **drei Regeln** vom ER-Modell zum **Relationenmodell**."] },
        { x: "Beim Fahrzeug eine Spalte mit allen Fahrtnummern.", k: ["Dann stehen viele Werte in einem Feld. Das klappt nicht.", "Dann stünden viele Werte in einem Feld – das widerspricht dem Tabellenprinzip."] },
        { x: "Die Rauten als eigene Spalten speichern.", k: ["Eine Raute ist keine Angabe, sondern eine Verbindung. Verbunden wird über Nummern.", "Eine Raute ist keine Angabe, sondern eine Verbindung – umgesetzt wird sie über Schlüssel."] }],
      passt: 1,
      bruecke: ["Die Tabellenschreibweise heißt **Relationenmodell**. Drei Regeln: Jeder Entitätstyp wird eine Tabelle. Bei 1:n kommt der **Fremdschlüssel** auf die n-Seite. Bei n:m gibt es eine eigene Tabelle mit beiden Schlüsseln.",
        "Ihre Regeln heißen in der Fachsprache: Überführung in das **Relationenmodell**. (1) Entitätstyp → Tabelle mit Primärschlüssel. (2) 1:n → **Fremdschlüssel** auf der n-Seite. (3) n:m → eigene Tabelle mit beiden Schlüsseln als zusammengesetztem Primärschlüssel und den Beziehungsattributen."]
    }
  },
  "12.2-E05": {
    pw: {
      stolper: { q: ["Der Ölwechsel wird teurer. In der Werkstattliste steht er zweimal mit Preis. Was kann passieren?", "Der Ölwechsel wird teurer und steht in der Werkstattliste zweimal mit Preis. Was kann passieren?"],
        opts: ["Nichts, man ändert einfach beide.", ["Ändert man nur eine Stelle, hat der Ölwechsel zwei Preise.", "Wird nur eine Stelle geändert, hat der Ölwechsel zwei verschiedene Preise."], "Die Liste rechnet den Preis selbst um.", "Der alte Preis gilt weiter."], ok: 1,
        fb: ["Das ist eine Änderungsanomalie. Die Daten widersprechen sich, wie beim Transporter im Fahrtenbuch.",
          "Das ist eine Änderungsanomalie – die Daten widersprechen sich, genau wie beim Transporter im Fahrtenbuch."] },
      start: ["Zuerst würde ich …, dann …", "Jede Leistung …"],
      anstoss: [["Was ist an dem Feld „leistungen“ anders als an den anderen Feldern?", "Wodurch unterscheidet sich das Feld „leistungen“ von den übrigen Feldern?"],
        ["Hängt der Preis vom Auftrag ab oder von der Leistung?", "Wovon hängt der Preis ab – vom Auftrag oder von der Leistung?"]],
      ideen: [
        { x: "Den Preis immer mit dem Taschenrechner nachprüfen.", k: ["Das verhindert keinen Widerspruch. Die Angabe steht weiter doppelt da.", "Das beseitigt die Redundanz nicht – die Angabe steht weiter doppelt da."] },
        { x: ["Erst jede Leistung in eine eigene Zeile. Dann alles, was nur zur Leistung gehört, in eine eigene Tabelle. Dann das Gleiche für Auftrag und Fahrzeug.", "Erst jede Leistung auf eine eigene Zeile; dann alles, was nur von der Leistung abhängt, auslagern; danach dasselbe für Auftrag und Fahrzeug."], k: ["Das ist die Idee der Lerneinheit: **Normalisieren** in drei Schritten – 1., 2. und 3. **Normalform**.", "Das ist die Idee der Lerneinheit: **Normalisierung** in drei Schritten – 1., 2. und 3. **Normalform**."] },
        { x: "Die Liste nach Leistungen sortieren.", k: ["Sortieren ändert nichts an doppelten Angaben.", "Die Reihenfolge ändert nichts an der Redundanz."] },
        { x: "Die Leistungen weglassen.", k: ["Dann weiß niemand, was die Werkstatt gemacht hat und was es kostet.", "Dann sind Leistungen und Kosten nicht mehr nachvollziehbar."] }],
      passt: 1,
      bruecke: ["Schritt für Schritt aufräumen heißt **Normalisieren**. **1. NF:** ein Wert pro Feld. **2. NF:** alles hängt vom ganzen Schlüssel ab. **3. NF:** nichts hängt von einem anderen Nicht-Schlüssel ab.",
        "Ihr schrittweises Vorgehen heißt **Normalisierung**: **1. NF** – atomare Werte; **2. NF** – jedes Attribut hängt vom ganzen Primärschlüssel ab; **3. NF** – kein Attribut hängt von einem anderen Nicht-Schlüssel-Attribut ab."]
    }
  }
};
