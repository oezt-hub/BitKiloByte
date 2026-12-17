/* Karteikarten: sammelt die Fachbegriffe jeder Lerneinheit in Kursreihenfolge (src/data/karten.js).
   Die App bildet daraus den Stapel „alle Begriffe bis zu dieser Lerneinheit“ und wiederholt sie im Leitner-System.
   Aufruf: node tools/make_karten.js (nach make_reihen und merge_didaktik) */
const fs = require("fs"), path = require("path");
global.window = {};
const DATA = path.join(__dirname, "..", "src", "data");
require(path.join(DATA, "course.js"));
const C = window.COURSE, order = [], b = {};
C.halbjahre.forEach(h => h.reihen.forEach(r => r.blaetter.forEach(id => order.push(id))));
order.forEach(id => {
  const f = [path.join(DATA, id + ".js"), path.join(DATA, "auto", id + ".js")].find(x => fs.existsSync(x));
  if (!f) return;
  window.CONTENT = {}; require(f);
  const sh = window.CONTENT[id] || {}, terms = (sh.begriffe || []).filter(t => C.glossar[t]);
  if (terms.length) b[id] = terms;
});
fs.writeFileSync(path.join(DATA, "karten.js"), "/* Karteikarten: Fachbegriffe je Lerneinheit in Kursreihenfolge. Erzeugt mit tools/make_karten.js */\nwindow.KARTEN = " + JSON.stringify({ order: order, b: b }) + ";\n");
const n = Object.keys(b).reduce((s, k) => s + b[k].length, 0);
console.log("Karteikarten:", Object.keys(b).length, "Lerneinheiten,", n, "Begriffe (mit Dopplungen)");
