/* BlueJ-Ecke (Version 12, 19.12.2026)
   ByteBach übersetzt, prüft und führt alle Code-Aufgaben aus 12.1 selbst aus; BlueJ wird im Unterricht nicht mehr gebraucht.
   Die BlueJ-Anleitungen aus den Lerneinheiten sind hier gesammelt, dazu für jede Lerneinheit die Code-Aufgaben
   mit den Testfällen (aus den Testläufen von ByteBach) sowie Ausgangsstand und Musterlösung zum Nachbauen in BlueJ.
   Aufruf: node tools/make_bluej.js   → schreibt src/data/bluej.js
   Teil der Generator-Kette (nach make_jlbasis.js). */
const fs = require("fs"), path = require("path");
const ROOT = path.join(__dirname, "..");
const { computeStates } = require("./make_jlbasis.js");
const { OUT: START, ENDE } = computeStates();

const VON_BYTEBACH = [
  "Schalten Sie im Code-Fenster von ByteBach auf **⌨️ Code** und kopieren Sie Ihren Code (Strg + A, dann Strg + C).",
  "Öffnen Sie in BlueJ das Projekt der Reihe oder legen Sie es an (**Projekt → Neues Projekt**).",
  "Legen Sie für **jede Klasse** eine eigene BlueJ-Klasse mit genau diesem Namen an (**Neue Klasse**). Auch die Reiter mit dem Zusatz „vorgegeben“ sind Klassen, die BlueJ braucht.",
  "Doppelklick auf die Klasse öffnet den Editor. Löschen Sie die Vorlage von BlueJ **vollständig**, fügen Sie Ihren Code ein (Strg + V) und klicken Sie auf **Übersetzen**.",
  "Testen Sie wie unten beschrieben: per Rechtsklick auf die Klasse, im Objektinspektor oder in der Direkteingabe."
];
const VERGLEICH = [
  ["Code-Fenster unter der Aufgabe", "Editor: Doppelklick auf die Klasse"],
  ["🔍 Code prüfen", "Übersetzen (BlueJ prüft nur die Schreibweise, Testfälle gibt es nicht)"],
  ["▶ Ausführen", "Rechtsklick auf die Klasse → `void main(String[] args)`"],
  ["Objektansicht unter dem Code", "Objektinspektor: Doppelklick auf das rote Objekt"],
  ["Terminal unter dem Code", "eigenes Terminal-Fenster"],
  ["🧩 Blöcke", "gibt es in BlueJ nicht"],
  ["Fehlermeldung mit deutscher Erklärung und Zeilennummer", "englische Meldung unten im Editor (Übersetzer am Ende dieser Seite)"],
  ["Dialogfenster (JOptionPane) erscheinen im Browser", "eigenes Fenster, manchmal hinter BlueJ: dann in der Taskleiste suchen"],
  ["Java-Fenster (JFrame) erscheint unter dem Terminal", "eigenes Fenster neben BlueJ; vor dem nächsten Start mit ✕ schließen"]
];
const GRUNDLAGEN = [
  { titel: "Ein Projekt anlegen", schritte: [
    "Menü **Projekt → Neues Projekt**. Geben Sie den Projektnamen ein, zum Beispiel `wheresoft-rechnung`. In diesem Projekt bauen Sie die ganze Reihe weiter.",
    "Speichern Sie das Projekt dort, wo Sie es nächste Stunde wiederfinden: im persönlichen Ordner, auf dem Netzlaufwerk oder auf einem USB-Stick. Auf dem Desktop des Schulrechners ist es in der nächsten Woche oft nicht mehr da.",
    "Ein Projekt ist ein Ordner. Darin liegt für jede Klasse eine Datei, die genauso heißt wie die Klasse: `Rechnung.java`."] },
  { titel: "Eine Klasse anlegen und übersetzen", schritte: [
    "**Neue Klasse**: Name genau wie im Klassendiagramm, zum Beispiel `Rechnung`, Art „Klasse“.",
    "Doppelklick auf die Klasse öffnet den Editor. Löschen Sie die Vorlage bis auf das Grundgerüst oder ganz, wenn Sie fertigen Code einfügen.",
    "**Übersetzen**: Unten steht „Klasse übersetzt – keine Syntaxfehler“. Bei einem Fehler markiert BlueJ die Zeile und zeigt die Meldung unten im Editor.",
    "Schraffierte Klassen im Klassenfenster sind noch nicht übersetzt."] },
  { titel: "Objekte per Rechtsklick erzeugen", schritte: [
    "Rechtsklick auf die Klasse → `new Rechnung(…)` wählen.",
    "Werte eintragen: Text in Anführungszeichen (\"Bäckerei Schmitz\"), Kommazahlen mit Punkt (1030.0). Dann OK.",
    "Das Objekt erscheint unten als rotes Kästchen in der Objektleiste.",
    "Braucht der Konstruktor ein anderes Objekt (zum Beispiel einen Lieferanten), tragen Sie den Namen dieses Objekts ein (`lieferant1`) oder klicken das rote Objekt an.",
    "Sobald die Klasse einen eigenen Konstruktor hat, gibt es `new Rechnung()` ohne Werte nicht mehr."] },
  { titel: "Der Objektinspektor", schritte: [
    "Doppelklick auf das rote Objekt öffnet den **Objektinspektor**.",
    "Dort steht jedes Attribut mit seinem Wert, auch die Startwerte: `int` 0, `double` 0.0, `boolean` false, `String` null.",
    "Zeigt ein Attribut auf ein anderes Objekt, öffnet ein Doppelklick auf den Pfeil dieses Objekt."] },
  { titel: "Methoden an einem Objekt aufrufen", schritte: [
    "Rechtsklick auf das rote Objekt → Methode wählen, zum Beispiel `void anzeigen()`.",
    "Braucht die Methode Werte, fragt BlueJ danach.",
    "Gibt die Methode etwas zurück, zeigt BlueJ das Ergebnis in einem kleinen Fenster. Ausgaben mit `System.out.println` erscheinen im Terminal."] },
  { titel: "Ein Programm mit main starten", schritte: [
    "Rechtsklick auf die Klasse mit main → `void main(String[] args)` → OK.",
    "Das Terminal öffnet sich. Eingaben tippen Sie dort ein und bestätigen mit Enter.",
    "Kommazahlen tippen Sie im Terminal auf deutschen Rechnern mit Komma ein (2,5). Ganze Zahlen wie 3 funktionieren immer."] },
  { titel: "Die Direkteingabe", schritte: [
    "Menü **Ansicht → Direkteingabe** öffnet ein Eingabefeld unten rechts.",
    "Dort probieren Sie Ausdrücke wie `7 / 2` oder einzelne Anweisungen aus, ohne eine Klasse zu schreiben.",
    "Die Testfälle unten können Sie Zeile für Zeile in die Direkteingabe tippen. Alternativ schreiben Sie eine kleine Testklasse mit main."] }
];
const REIHE = {
  "12.1-R1": { projekt: "wheresoft-rechnung", tipps: [
    "E01: Projekt `wheresoft-rechnung` anlegen, Klasse `Rechnung` anlegen, Vorlage bis auf das Grundgerüst löschen, übersetzen.",
    "E02: Rechtsklick auf die Klasse → `new Rechnung()` → OK. Doppelklick auf das rote Objekt zeigt im Objektinspektor die Startwerte.",
    "E02, Aufgabe 7: Die Ausdrücke `7 / 2`, `7.0 / 2` und `\"Netto: \" + 100 + 19` in der Direkteingabe ausprobieren.",
    "E03 und E04: main starten mit Rechtsklick auf die Klasse → `void main(String[] args)`. Eingaben im Terminal.",
    "E05: Rechtsklick auf die Klasse → `new Rechnung(int nummer, String kunde, double netto)` → Werte eintragen (Text in Anführungszeichen) → OK. Die Rechnungen 1001 und 1002 im Objektinspektor vergleichen."] },
  "12.1-R2": { projekt: "wheresoft-bonus", tipps: [
    "Objekt per Rechtsklick auf `Bonuskonto` erzeugen, dann Rechtsklick auf das rote Objekt → `void anzeigen()`. Die Ausgabe erscheint im Terminal.",
    "E08: Rechtsklick auf das Konto → `gutschreiben(200)`, danach `berechneWert()`. Das Ergebnis zeigt BlueJ in einem Fenster.",
    "E09: Blumenhaus Thelen mit 120 Punkten erzeugen und `einloesen(300)` aufrufen. Der Objektinspektor zeigt danach weiter 120 Punkte."] },
  "12.1-R3": { projekt: "wheresoft-versand", tipps: [
    "E10: `berechneKosten()` per Rechtsklick am Objekt mit 1.5, 2.0 und 2.1 kg testen.",
    "Kommazahlen tippen Sie im BlueJ-Terminal auf deutschen Rechnern mit Komma ein (2,5).",
    "E12: main von `VersandMenue` starten und den Testlauf 1, Thelen, 0, 3, dann 0 durchspielen.",
    "E12b: `druckeEtiketten(4)` per Rechtsklick aufrufen. Im Terminal stehen vier Zeilen."] },
  "12.1-R4": { projekt: "wheresoft-lager", tipps: [
    "E13: Erst einen Lieferanten erzeugen. Beim Erzeugen des Artikels tragen Sie als vierten Wert den Namen des Lieferant-Objekts ein (zum Beispiel `lieferant1`) oder klicken das rote Lieferant-Objekt an.",
    "E15 und E16: Die Klasse `LagerTest` mit main gehört ins Projekt. Starten Sie sie mit Rechtsklick → `void main(String[] args)`.",
    "E16: Am Lager-Objekt `auslagern(2001, 5)` aufrufen, danach `gesamtBestand()`, dann eine unbekannte Nummer wie 2099."] },
  "12.1-Z1": { projekt: "wheresoft-kunden", tipps: [
    "BlueJ zeigt den Vererbungspfeil von `Firmenkunde` und `Privatkunde` zu `Kunde` im Klassenfenster an.",
    "`@Override`: BlueJ meldet einen Fehler, wenn es in der Oberklasse gar keine passende Methode gibt.",
    "Eine abstrakte Klasse bietet beim Rechtsklick kein `new` an."] },
  "12.1-Z2": { projekt: "wheresoft-buchung", tipps: [
    "E19: main von `Buchung` starten und erst „drei“, dann 3 eingeben.",
    "E20: Das Dialogfenster von JOptionPane erscheint manchmal hinter BlueJ. Suchen Sie es dann in der Taskleiste.",
    "E22: Rechtsklick auf `Schulungsbuchung` → `void main(String[] args)`. Das Buchungsfenster öffnet sich als eigenes Fenster neben BlueJ. Schließen Sie es mit ✕, bevor Sie neu übersetzen und starten. Ausgaben mit `System.out.println` erscheinen im BlueJ-Terminal."] }
};

// Aufgabentexte sprechen vom Code-Fenster in ByteBach: für BlueJ umformulieren, Sätze zu ByteBach-Knöpfen weglassen
function fuerBlueJ(x) {
  return x.replace(/im Code-Fenster/g, "in BlueJ")
    .replace(/ und klicken Sie (?:dann )?auf \*\*🔍 Code prüfen\*\*/g, " und übersetzen Sie")
    .replace(/Klicken Sie (?:dann )?auf \*\*🔍 Code prüfen\*\*\./g, "Übersetzen Sie.")
    .split(/(?<=[.!?])\s+/)
    .filter((z) => !/Code prüfen|Ausführen|Ausprobieren|Reiter|ByteBach|Probelauf|unter dem Code|Objektansicht|Objektkarte/i.test(z)).join(" ").trim();
}

// Version 12: Fenster-Tests (E22) als Klickanleitung für BlueJ
function fensterSchritte(ts, codeItem) {
  if (!ts.fenster) return "";
  const src = (codeItem && (codeItem.starter || "")) || "", m = /String\[\]\s+\w+\s*=\s*\{([^}]*)\}/.exec(src);
  const liste = m ? m[1].split(",").map((x) => x.trim().replace(/^"|"$/g, "")) : [];
  return ts.fenster.map((s) => s.klick ? "auf „" + s.klick + "“ klicken"
    : s.wahl ? "in der Liste „" + (liste[s.index] || "Eintrag " + (s.index + 1)) + "“ wählen"
    : "ins Eingabefeld `" + s.text + "` tippen").join(", ");
}

global.window = global;
require(path.join(ROOT, "src/data/course.js"));
const C = window.COURSE;
const reihen = [];
C.halbjahre.forEach((h) => h.reihen.forEach((r) => {
  if (!/^12\.1/.test(r.id)) return;
  const R = REIHE[r.id] || { projekt: "", tipps: [] };
  const einheiten = [];
  r.blaetter.forEach((sid) => {
    const f = path.join(ROOT, "src/data", sid + ".js");
    if (!fs.existsSync(f)) return;
    window.CONTENT = {}; delete require.cache[require.resolve(f)]; require(f);
    const sheet = window.CONTENT[sid]; if (!sheet) return;
    const aufgaben = [];
    (sheet.aufgaben || []).forEach((t) => {
      const code = (t.items || []).filter((it) => it.type === "code" && !it.sql);
      if (!code.length) return;
      const tests = [];
      (t.items || []).filter((it) => it.type === "probe").forEach((p) => p.tests.forEach((ts) => {
        tests.push({ t: ts.t, code: ts.code || "", main: ts.main || "", input: ts.input || [], klick: fensterSchritte(ts, code[0]) });
      }));
      code.forEach((c) => {
        if (!c.run || !c.run.test) return;
        const m = /main\s*\([^)]*\)\s*\{([\s\S]*)\}\s*\}\s*$/.exec(c.run.test);
        if (m) tests.unshift({ t: "Erzeugen Sie die Objekte und vergleichen Sie sie im Objektinspektor.", code: m[1].split("\n").map((z) => z.trim()).filter(Boolean).join("\n"), main: "", input: [] });
      });
      const x = fuerBlueJ(t.x && typeof t.x === "object" ? (t.x.s || t.x.e || "") : (t.x || ""));
      aufgaben.push({ nr: t.nr, titel: t.title, tier: t.tier, x: x, tests: tests, out: code.map((c) => c.out || "").filter(Boolean)[0] || "" });
    });
    if (!aufgaben.length) return;
    einheiten.push({ id: sid, titel: (C.blaetter[sid] || {}).titel || sid, start: START[sid] || [], aufgaben: aufgaben, ende: ENDE[sid] || [] });
  });
  reihen.push({ id: r.id, kurz: r.kurz, titel: (r.optional ? "" : "Reihe " + r.nr + ": ") + r.titel, projekt: R.projekt, tipps: R.tipps, einheiten: einheiten });
}));
const OUTD = { vonByteBach: VON_BYTEBACH, vergleich: VERGLEICH, grundlagen: GRUNDLAGEN, reihen: reihen };
const txt = "/* BlueJ-Ecke: Anleitungen, Testfälle und Musterlösungen zum Nachbauen in BlueJ.\n   Erzeugt mit tools/make_bluej.js – nicht von Hand ändern. */\nwindow.BLUEJ = " + JSON.stringify(OUTD, null, 1) + ";\n";
fs.writeFileSync(path.join(ROOT, "src/data/bluej.js"), txt);
console.log("src/data/bluej.js:", Math.round(txt.length / 1024), "KB,", reihen.length, "Reihen,", reihen.reduce((a, r) => a + r.einheiten.reduce((b, e) => b + e.aufgaben.length, 0), 0), "Code-Aufgaben");
