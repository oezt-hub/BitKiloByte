/* Projektstand für das Java-Labor (Stufe 2, 16.12.2026)
   Für jede Lerneinheit aus 12.1: die Klassen, die zu Beginn der Lerneinheit schon fertig sind.
   Quelle sind die vorherigen Lerneinheiten derselben Reihe (Material und Musterlösungen, in Kursreihenfolge).
   Einzelne Methoden aus Musterlösungen werden in ihre Klasse eingesetzt – so wie die Lernenden es in BlueJ tun.
   Jeder Schritt wird mit dem Java-Übersetzer geprüft; was nicht übersetzt, bleibt draußen.
   Aufruf: node tools/make_jlbasis.js   → schreibt src/data/jlbasis.js
   Teil der Generator-Kette (nach make_vx.js). */
const fs = require("fs"), path = require("path");
const ROOT = path.join(__dirname, "..");
global.window = global;
require(path.join(ROOT, "src/js/java.js"));
require(path.join(ROOT, "src/js/javalab.js"));
require(path.join(ROOT, "src/data/course.js"));
const J = window.JAVA, L = window.JLAB;

// Lückenzeichen zählen nur im Code selbst, nicht in Kommentaren oder Texten (wie jlHasGap in app.js)
const hasGap = (c) => /⟦|___|…/.test(String(c).replace(/"(?:\\.|[^"\\\n])*"|'(?:\\.|[^'\\\n])*'|\/\/[^\n]*|\/\*[\s\S]*?\*\//g, ""));
const isFull = (c) => /^\s*(?:(?:\/\/[^\n]*|\/\*[\s\S]*?\*\/|import\s+[\w.*]+\s*;)\s*)*(?:public\s+)?(?:abstract\s+|final\s+)?(?:class|interface)\s+[A-Z]\w*/.test(c) && !hasGap(c);
const isMethods = (c) => /^\s*(?:(?:\/\/[^\n]*|\/\*[\s\S]*?\*\/|@\w+)\s*)*(?:(?:public|private|protected|static|final|abstract)\s+)*[\w<>\[\],]+\s+\w+\s*\([^)]*\)\s*(?:throws\s+[\w,\s]+)?\{/.test(c) && !/^\s*(?:if|for|while|switch|return|new)\b/.test(c) && !hasGap(c);
const blank = (c) => !c.replace(/\/\/[^\n]*|\/\*[\s\S]*?\*\//g, "").trim();

function pieces(sheet) {
  // Code-Stücke in Unterrichtsreihenfolge; Tipps (oft mit Lücken) bleiben außen vor
  const out = [];
  function walk(o, src) {
    if (!o || typeof o !== "object") return;
    if (Array.isArray(o)) { o.forEach((x) => walk(x, src)); return; }
    if (o.t === "code" && typeof o.code === "string") out.push({ code: o.code, src });
    Object.keys(o).forEach((k) => { if (k !== "code" && !/^(tips|tip3s|hints)$/.test(k)) walk(o[k], /^(solution|lsg|loesung|einstiegLsg)$/.test(k) ? "loesung" : src); });
  }
  walk(sheet.info, "material"); walk(sheet.material, "material"); walk(sheet.einstieg, "material");
  (sheet.aufgaben || []).forEach((t) => {
    walk(t.blocks, "material"); walk(t.material, "material");
    (t.items || []).forEach((it) => { if (it.type === "code" && typeof it.solution === "string") out.push({ code: it.solution, src: "loesung" }); });
    walk(t.solution, "loesung");
  });
  return out;
}
function compiles(state, changed) {
  const files = Object.keys(state).map((n) => ({ name: n + ".java", code: state[n] }));
  let r; try { r = J.compile(files); } catch (e) { return false; }
  if (r.ok) return true;
  const bad = r.errors.filter((e) => changed.indexOf(e.file.replace(/\.java$/, "")) >= 0);
  if (bad.length && process.env.JLV) console.log("   ✗ " + bad[0].file + ":" + bad[0].line + " " + bad[0].msg.split("\n")[0] + " – " + bad[0].de);
  return !bad.length;
}
function apply(state, code) {
  // liefert den neuen Stand oder null
  const sp = L.splitClasses(code), next = Object.assign({}, state), changed = [];
  const imp = sp.imports.length ? sp.imports.join("\n") + "\n" : "";
  if (sp.classes.length && (blank(sp.rest) || isMethods(sp.rest.trim()))) {
    // Version 12: Attribute und Methoden der bisherigen Fassung behalten, die in der neuen fehlen (Lernende erweitern ihre Klasse)
    sp.classes.forEach((c) => { const nc = imp + c.code.trim() + "\n"; next[c.name] = state[c.name] ? L.mergeClass(state[c.name], nc) : nc; changed.push(c.name); });
    if (!compiles(next, changed)) sp.classes.forEach((c) => { next[c.name] = imp + c.code.trim() + "\n"; });
  }
  const rest = sp.classes.length ? sp.rest.trim() : code.trim();
  if (rest && isMethods(rest) && L.methodNames(rest).length) {
    const host = L.hostFor(rest, next);
    if (host) { next[host] = L.mergeInto(next[host], rest); changed.push(host); }
  }
  if (!changed.length) return null;
  return compiles(next, changed) ? next : null;
}

// Klassen, die nur zum Ausprobieren dienen (gehören nicht zum Projekt)
const NUR_AUSPROBIEREN = /\bclass\s+(Rechentest|Probelauf)\b/;

function computeStates() {
const OUT = {}, ENDE = {}, log = [];
window.COURSE.halbjahre.forEach((h) => h.reihen.forEach((r) => {
  if (!/^12\.1/.test(r.id)) return;
  let state = {};
  r.blaetter.forEach((sid) => {
    if (Object.keys(state).length) OUT[sid] = Object.keys(state).sort().map((n) => ({ name: n, code: state[n] }));
    const f = path.join(ROOT, "src/data", sid + ".js");
    if (!fs.existsSync(f)) return;
    window.CONTENT = {}; delete require.cache[require.resolve(f)]; require(f);
    const sheet = window.CONTENT[sid]; if (!sheet) return;
    let ok = 0, no = 0;
    pieces(sheet).forEach((p) => {
      if (!isFull(p.code) && !isMethods(p.code)) return;
      if (NUR_AUSPROBIEREN.test(p.code)) return;
      const n = apply(state, p.code);
      if (n) { state = n; ok++; } else { no++; if (process.env.JLV) console.log("   verworfen (" + sid + "): " + JSON.stringify(p.code.slice(0, 90))); }
    });
    ENDE[sid] = Object.keys(state).sort().map((n) => ({ name: n, code: state[n] }));
    log.push(sid + ": Stand vorher " + (OUT[sid] || []).map((x) => x.name).join(", ") + " | übernommen " + ok + ", verworfen " + no);
  });
}));
return { OUT, ENDE, log };
}
module.exports = { computeStates };
if (require.main === module) {
const { OUT, log } = computeStates();
const txt = "/* Projektstand für das Java-Labor: Klassen, die zu Beginn der Lerneinheit fertig sind.\n   Erzeugt mit tools/make_jlbasis.js – nicht von Hand ändern. */\nwindow.JLBASIS = " + JSON.stringify(OUT, null, 1) + ";\n";
fs.writeFileSync(path.join(ROOT, "src/data/jlbasis.js"), txt);
console.log(log.join("\n"));
console.log("src/data/jlbasis.js:", Math.round(txt.length / 1024), "KB");
}
