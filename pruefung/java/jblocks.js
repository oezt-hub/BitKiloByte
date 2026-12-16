/* Java-Blöcke ohne Browser prüfen: Für jede Code-Aufgabe aus 12.1 mit Musterlösung
   Bausteine ableiten, Lösung zurücklesen, Code neu erzeugen und mit dem Übersetzer vergleichen.
   Aufruf: node pruefung/java/jblocks.js [Lerneinheit] */
const path = require("path"), fs = require("fs"), ROOT = path.join(__dirname, "..", "..");
global.window = global;
require(path.join(ROOT, "src/js/java.js")); require(path.join(ROOT, "src/js/javalab.js")); require(path.join(ROOT, "src/js/javablocks.js"));
const B = window.JBLK, only = process.argv[2];
let n = 0, ok = 0, none = 0, fails = [];
const ids = fs.readdirSync(path.join(ROOT, "src/data")).filter(f => /^12\.1-.*\.js$/.test(f) && !/\.lk\.js$/.test(f)).map(f => f.replace(/\.js$/, ""));
for (const sid of ids) {
  if (only && sid !== only) continue;
  window.CONTENT = {}; require(path.join(ROOT, "src/data", sid + ".js"));
  const sh = window.CONTENT[sid];
  (sh.aufgaben || []).forEach(t => {
    const codeItems = (t.items || []).filter(i => i.type === "code");
    codeItems.forEach(it => {
      let sol = typeof it.solution === "string" ? it.solution : null;
      if (!sol && codeItems.length === 1) sol = (t.solution || []).filter(b => b.t === "code").map(b => b.code).join("\n\n");
      if (!sol) return;
      n++;
      const m = B.derive(sol, { seed: sid + t.id });
      if (!m) { none++; if (process.env.V) console.log("– keine Blöcke:", sid, t.id, JSON.stringify(sol.slice(0, 70))); return; }
      // Lösung mit gefüllten Lücken zurücklesen
      const nodes = B.fromCode(m, sol);
      if (!nodes) { fails.push(sid + " " + t.id + ": Lösung passt nicht zu den Blöcken"); return; }
      const code = B.gen(m, nodes);
      const again = B.fromCode(m, code);
      if (!again || B.gen(m, again) !== code) { fails.push(sid + " " + t.id + ": erzeugter Code nicht stabil"); return; }
      const norm = s => B.parseTree(s);
      if (JSON.stringify(norm(code)) !== JSON.stringify(norm(sol))) { fails.push(sid + " " + t.id + ": Struktur weicht ab\n" + code); return; }
      // vollständige Programme müssen übersetzen
      if (m.rootCtx === "file") {
        const r = window.JAVA.compile(window.JLAB.splitClasses(code).classes.map(c => ({ name: c.name + ".java", code: c.code })));
        if (!r.ok && !r.errors.some(e => /symbol:\s+class|cannot find symbol/.test(e.msg))) { fails.push(sid + " " + t.id + ": übersetzt nicht: " + r.errors[0].msg); return; }
      }
      const gaps = m.blocks.filter(b => b.t.includes("\u27e6")).length, dis = m.blocks.filter(b => b.dis).length;
      if (process.env.V) console.log("✓", sid, t.id, m.rootCtx, m.blocks.filter(b => b.k !== "val").length + " Blöcke,", gaps + " mit Lücke,", dis + " Ablenker");
      ok++;
    });
  });
}
console.log(`Code-Aufgaben mit Lösung: ${n}, Blöcke möglich: ${ok}, ohne Blöcke: ${none}, Fehler: ${fails.length}`);
fails.forEach(f => console.log("✗ " + f));
process.exit(fails.length ? 1 : 0);
