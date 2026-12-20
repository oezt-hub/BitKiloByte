// Spielt die Hinweise ohne Code (tools/codetipps.js) in die Code-Prüfungen der Lerneinheiten ein (Feld tip).
// Aufruf: node tools/make_codetipps.js   (nach make_r1, make_reihen und make_abnahme; ändert nur src/data/<Lerneinheit>.js)
// Seit 20.12.2026. Die App zeigt bei einer fehlenden Stelle zuerst tip; bad erst nach einer Änderung beim nächsten Prüfen.
// Prüft: jeder Eintrag passt zu genau einer Prüfung, beide Sprachfassungen vorhanden, kein Hinweis erfüllt die Prüfung selbst.
const fs = require("fs"), path = require("path");
const OUT = path.join(__dirname, "..", "src", "data");
const TIPPS = require("./codetipps.js");
let fehler = 0, gesetzt = 0, ohne = [];
const benutzt = new Set();
const dateien = fs.readdirSync(OUT).filter(f => /^1[23]\.[12]-[A-Za-z0-9]+\.js$/.test(f)).sort();
dateien.forEach(f => {
  const id = f.replace(/\.js$/, ""), datei = path.join(OUT, f), alt = fs.readFileSync(datei, "utf8");
  const mark = 'window.CONTENT["' + id + '"] = ', i = alt.indexOf(mark);
  if (i < 0) return;
  const w = {}; new Function("window", alt)(w);
  const c = w.CONTENT[id], T = TIPPS[id] || {};
  (c.aufgaben || []).forEach(t => (t.items || []).forEach(it => (it.checks || []).forEach((k, ki) => {
    const dop = it.checks.filter(x => x.ok === k.ok).length;
    if (dop > 1) { console.error("FEHLER " + id + " " + t.id + ": ok-Text doppelt: " + k.ok); fehler++; }
    const e = (T[t.id] || {})[k.ok];
    delete k.tip;
    if (!e) { ohne.push(id + " " + t.id + " – " + k.bad); return; }
    benutzt.add(id + "|" + t.id + "|" + k.ok);
    if (!Array.isArray(e) || e.length !== 2 || !e[0] || !e[1]) { console.error("FEHLER " + id + " " + t.id + " " + k.ok + ": zwei Fassungen nötig [vereinfacht, standard]"); fehler++; return; }
    const re = new RegExp(k.re, "m");
    e.forEach(x => { if (!k.not && re.test(x)) console.warn("HINWEIS " + id + " " + t.id + " " + k.ok + ": Der Text erfüllt die Prüfung selbst: " + x); });
    k.tip = { e: e[0], s: e[1] };
    gesetzt++;
  })));
  const neu = alt.slice(0, i + mark.length) + JSON.stringify(c, null, 1) + ";\n";
  if (neu !== alt) fs.writeFileSync(datei, neu);
});
Object.keys(TIPPS).forEach(id => Object.keys(TIPPS[id]).forEach(a => Object.keys(TIPPS[id][a]).forEach(ok => {
  if (!benutzt.has(id + "|" + a + "|" + ok)) { console.error("FEHLER: Eintrag ohne passende Prüfung: " + id + " " + a + " „" + ok + "“"); fehler++; }
})));
console.log("Hinweise ohne Code eingespielt:", gesetzt, "– Prüfungen ohne Hinweis (zeigen bad sofort):", ohne.length);
ohne.forEach(x => console.log("  ohne Hinweis: " + x));
if (fehler) { console.error(fehler + " Fehler"); process.exit(1); }
