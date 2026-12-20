/* Kürzung B (16.12.2026): Ein Lernpaket bekommt nur die Daten seiner eigenen Lerneinheit.
   Aufruf: node tools/paketdaten.js <Lerneinheit> <src/data> <Zielordner data/>
   Schreibt didaktik.js (Rolle, Lernsituation der eigenen Reihe, Kurzangaben der anderen Reihen, eigene Teilhandlung der Stunde),
   sprache/vx.js und sprache/sprache.js (nur eigene Lerneinheit), figs.js und jlbasis.js (nur eigene Lerneinheit). */
const fs = require("fs"), path = require("path");
const [sid, src, dst] = process.argv.slice(2);
const w = {};
function load(f) { if (fs.existsSync(f)) new Function("window", fs.readFileSync(f, "utf8"))(w); }
load(path.join(src, "course.js"));
load(path.join(src, "didaktik.js"));
load(path.join(src, "figs.js"));
load(path.join(src, "sprache", "vx.js"));
w.SPRACHE = {};
fs.readdirSync(path.join(src, "sprache")).filter(f => f !== "vx.js" && /\.js$/.test(f)).sort().forEach(f => load(path.join(src, "sprache", f)));
let rid = null;
w.COURSE.halbjahre.forEach(h => h.reihen.forEach(r => { if (r.blaetter.indexOf(sid) >= 0) rid = r.id; }));
const D = w.DIDAKTIK, haupt = {};
Object.keys(D.haupt).forEach(k => { haupt[k] = k === rid ? D.haupt[k] : { titel: D.haupt[k].titel, produkt: D.haupt[k].produkt }; });
const out = { rolle: D.rolle, haupt: haupt, blatt: {} };
if (D.blatt[sid]) out.blatt[sid] = D.blatt[sid];
Object.keys(D).forEach(k => { if (!(k in out)) out[k] = D[k]; });
fs.mkdirSync(path.join(dst, "sprache"), { recursive: true });
fs.writeFileSync(path.join(dst, "didaktik.js"), "window.DIDAKTIK = " + JSON.stringify(out) + ";\n");
const vx = {}; if (w.VX && w.VX[sid]) vx[sid] = w.VX[sid];
fs.writeFileSync(path.join(dst, "sprache", "vx.js"), "window.VX = " + JSON.stringify(vx) + ";\n");
const sp = {}; if (w.SPRACHE[sid]) sp[sid] = w.SPRACHE[sid];
fs.writeFileSync(path.join(dst, "sprache", "sprache.js"), "window.SPRACHE = " + JSON.stringify(sp) + ";\n");
// Projektstand für das Java-Labor: nur die eigene Lerneinheit
load(path.join(src, "jlbasis.js"));
const jb = {}; if (w.JLBASIS && w.JLBASIS[sid]) jb[sid] = w.JLBASIS[sid];
fs.writeFileSync(path.join(dst, "jlbasis.js"), "window.JLBASIS = " + JSON.stringify(jb) + ";\n");
const figs = {}; if (w.FIGS && w.FIGS[sid]) figs[sid] = w.FIGS[sid];
fs.writeFileSync(path.join(dst, "figs.js"), "window.FIGS = " + JSON.stringify(figs) + ";\n" + (w.FIGS_COMMON ? "window.FIGS_COMMON = " + JSON.stringify(w.FIGS_COMMON) + ";\n" : ""));
