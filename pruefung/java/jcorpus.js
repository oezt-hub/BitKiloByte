// Kompiliert alle vollständigen Java-Klassen aus den Lerneinheiten 12.1 (Material und Lösungen)
const fs = require('fs'), path = require('path');
const J = require(require('path').join(__dirname, '..', '..', 'src', 'js', 'java.js'));
global.window = global;
const D = require('path').join(__dirname, '..', '..', 'src', 'data');
const files = fs.readdirSync(D).filter(f => /^12\.1-.*\.js$/.test(f) && !/\.lk\.js$/.test(f));
files.forEach(f => require(path.join(D, f)));
const blocks = [];
function walk(o, sheet, where) {
  if (!o) return;
  if (typeof o === 'string') return;
  if (Array.isArray(o)) { o.forEach((x, i) => walk(x, sheet, where)); return; }
  if (typeof o === 'object') {
    for (const k of Object.keys(o)) {
      const v = o[k];
      if (typeof v === 'string' && /^(code|lcode|starter|solution|x)$/.test(k) && /\bclass\s+\w+/.test(v) && /[{;]/.test(v)) blocks.push({ sheet, code: v, key: k, where });
      else walk(v, sheet, where + '.' + k);
    }
  }
}
for (const id of Object.keys(CONTENT)) if (/^12\.1/.test(id)) walk(CONTENT[id], id, id);
// nur Blöcke, die mit Klassenkopf beginnen (ggf. nach imports/Kommentaren)
const full = blocks.filter(b => /^\s*(\/\/[^\n]*\n|\/\*[\s\S]*?\*\/\s*|import [^\n]*\n|\s)*(public\s+)?(abstract\s+)?class\s+\w+/.test(b.code) && /\}\s*$/.test(b.code.trim()));
console.log('Blöcke mit Klasse:', blocks.length, 'vollständige:', full.length);
// Klassen je Reihe sammeln
const reihe = id => ({ E01: 1, E02: 1, E03: 1, E04: 1, E05: 1, A1: 1, E07: 2, E08: 2, E09: 2, A2: 2, E10: 3, E11: 3, E12: 3, E12b: 3, A3: 3, E13: 4, E21: 4, E15: 4, E16: 4, A4: 4, E14: 4, E17: 5, E18: 5, E19: 6, E20: 6 })[id.split('-')[1]] || 0;
const byR = {};
full.forEach(b => { const r = reihe(b.sheet); (byR[r] = byR[r] || []).push(b); });
let bad = 0, ok = 0, out = [];
for (const r of Object.keys(byR)) {
  const libR = {}, libS = {};
  byR[r].forEach(b => { (b.code.match(/class\s+(\w+)/g) || []).forEach(m => { const n = m.split(/\s+/)[1]; libR[n] = libR[n] || []; libR[n].push(b); libS[b.sheet + n] = libS[b.sheet + n] || []; libS[b.sheet + n].push(b); }); });
  for (const b of byR[r]) {
    if (/⟦|___|…/.test(b.code)) continue;
    const own = (b.code.match(/class\s+(\w+)/g) || []).map(m => m.split(/\s+/)[1]);
    // alle Kombinationen der Versionen fehlender Klassen probieren (aus derselben Lerneinheit zuerst)
    let fs2 = [{ name: own[0] + '.java', code: b.code }], res = J.compile(fs2), have = new Set(own), tries = 0;
    while (!res.ok && tries++ < 6) {
      const missing = [];
      res.errors.forEach(e => { const m = /symbol:\s+class (\w+)/.exec(e.msg); if (m && !have.has(m[1]) && (libS[b.sheet + m[1]] || libR[m[1]])) missing.push(m[1]); });
      if (!missing.length) break;
      missing.forEach(n => { if (have.has(n)) return; have.add(n); const cand = (libS[b.sheet + n] || []).concat(libR[n]).filter(x => !/⟦|___|…/.test(x.code)); fs2.push({ name: n + '.java', code: cand[cand.length - 1] ? (cand.find(x => x.key === 'solution' && x.sheet === b.sheet) || cand[0]).code : '' }); });
      res = J.compile(fs2);
    }
    if (!res.ok) {
      // andere Versionen der benutzten Klassen probieren
      for (const f of fs2.slice(1)) { const n = f.name.replace('.java', ''); for (const alt of (libR[n] || [])) { if (/⟦|___|…/.test(alt.code)) continue; f.code = alt.code; res = J.compile(fs2); if (res.ok) break; } if (res.ok) break; }
    }
    if (res.ok) ok++; else { bad++; out.push(b.sheet + ' ' + b.where.slice(0, 60) + ' [' + b.key + ']\n   ' + res.errors.slice(0, 2).map(e => e.file + ':' + e.line + ' ' + e.msg.split('\n')[0] + ' | ' + e.de).join('\n   ')); }
  }
}
console.log('ok', ok, 'fehlerhaft', bad);
console.log(out.join('\n'));
