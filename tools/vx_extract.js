/* Zieht alle Texte eines Blatts heraus, die für die vereinfachte Sprache überarbeitet werden sollen.
   Aufruf: node tools/vx_extract.js 12.1-M07 [--all]   → JSON-Liste { p: Pfad, s: Standardtext, e: bisherige einfache Fassung }
   Ohne --all: nur Texte, die Basis- und Standard-Lernende sehen (Experten-Aufgaben und Lösungen bleiben in Standardsprache).
   Pfade beziehen sich auf window.CONTENT[id] (vor dem Aufbereiten in der Plattform). */
const fs = require("fs"), path = require("path");
global.window = {};
const DATA = path.join(__dirname, "..", "src", "data");
function load(id) {
  const f = [path.join(DATA, id + ".js"), path.join(DATA, "auto", id + ".js")].find(x => fs.existsSync(x));
  require(f); return window.CONTENT[id];
}
fs.readdirSync(path.join(DATA, "sprache")).forEach(f => require(path.join(DATA, "sprache", f)));
const SP = window.SPRACHE || {};
function txt(v) { if (v == null) return null; if (typeof v === "string") return { s: v, e: null }; if (typeof v === "object" && !Array.isArray(v) && (v.s != null || v.e != null)) return { s: v.s != null ? v.s : v.e, e: v.e !== v.s ? v.e : null }; return null; }
function extract(id, all) {
  const c = load(id), out = [], sp = SP[id] || {};
  const add = (p, v, eAlt) => { const t = txt(v); if (!t || !String(t.s).trim()) return; if (/^\s*[`{(]|^[\d.,\s€%-]+$/.test(t.s) && t.s.length < 25) return; out.push({ p, s: t.s, e: t.e || eAlt || null }); };
  add("ziel", c.ziel, sp.Z && sp.Z[0]);
  (c.ichkann || []).forEach((x, i) => add("ichkann." + i, x));
  (c.info || []).forEach((sec, i) => {
    add("info." + i + ".title", sec.title);
    (sec.blocks || []).forEach((b, j) => {
      const bp = "info." + i + ".blocks." + j;
      if (b.t === "p" || b.t === "box") add(bp + ".x", b.x, b.t === "box" && sp["M" + i + "." + j] ? sp["M" + i + "." + j][0] : null);
      if (b.t === "box" && b.title) add(bp + ".title", b.title);
      if ((b.t === "ul" || b.t === "ol" || b.t === "box") && b.items) b.items.forEach((x, k) => { if (typeof x === "object" && x && x.x != null && x.s == null && x.e == null) add(bp + ".items." + k + ".x", x.x); else add(bp + ".items." + k, x); });
      if (b.cap) add(bp + ".cap", b.cap);
    });
  });
  (c.einstieg || []).forEach((it, i) => { add("einstieg." + i + ".q", it.q); (it.opts || []).forEach((o, k) => add("einstieg." + i + ".opts." + k, o)); });
  (c.aufgaben || []).forEach((t, i) => {
    if (!all && t.tier === "experte") return;
    const tp = "aufgaben." + i;
    add(tp + ".title", t.title); add(tp + ".x", t.x, sp[t.id] ? sp[t.id][0] : null);
    (t.items || []).forEach((it, k) => {
      if (it.n && it.n.indexOf(1) < 0 && it.n.indexOf(2) < 0) return;
      add(tp + ".items." + k + ".q", it.q);
      if (it.type === "mc" || it.type === "match") (it.opts || []).forEach((o, m) => add(tp + ".items." + k + ".opts." + m, o));
      if (it.type === "match") (it.rows || []).forEach((r, m) => add(tp + ".items." + k + ".rows." + m + ".x", r.x));
      if (it.type === "check") (it.list || []).forEach((o, m) => add(tp + ".items." + k + ".list." + m, o));
    });
    (t.hints || []).forEach((h, k) => add(tp + ".hints." + k, h));
  });
  (c.quiz || []).forEach((q, i) => { add("quiz." + i + ".q", q.q); (q.opts || []).forEach((o, k) => add("quiz." + i + ".opts." + k, o)); });
  if (c.reflexion) add("reflexion.q", c.reflexion.q);
  return out;
}
module.exports = extract;
if (require.main === module) {
  const id = process.argv[2], all = process.argv.indexOf("--all") > 0;
  const r = extract(id, all);
  if (process.argv.indexOf("--stats") > 0) { const w = r.reduce((a, x) => a + String(x.s).split(/\s+/).length, 0); console.log(id, r.length, "Texte,", w, "Wörter,", r.filter(x => x.e).length, "mit einfacher Fassung"); }
  else console.log(JSON.stringify(r, null, 1));
}
