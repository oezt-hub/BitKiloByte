// Führt alle Programme mit main aus den Lerneinheiten 12.1 aus und vergleicht mit der angegebenen Ausgabe
const fs = require('fs'), path = require('path');
const J = require(require('path').join(__dirname, '..', '..', 'src', 'js', 'java.js'));
global.window = global;
const D = require('path').join(__dirname, '..', '..', 'src', 'data');
fs.readdirSync(D).filter(f => /^12\.1-.*\.js$/.test(f) && !/\.lk\.js$/.test(f)).forEach(f => require(path.join(D, f)));
const blocks = [];
function walk(o, sheet) {
  if (!o || typeof o !== 'object') return;
  if (Array.isArray(o)) { o.forEach(x => walk(x, sheet)); return; }
  if (o.t === 'code' && typeof o.code === 'string') blocks.push({ sheet, code: o.code, out: o.out, title: o.title });
  for (const k of Object.keys(o)) walk(o[k], sheet);
}
for (const id of Object.keys(CONTENT)) if (/^12\.1/.test(id)) walk(CONTENT[id], id);
const classes = {};   // je Lerneinheit: Klassenname -> Code (letzte vollständige Fassung)
blocks.forEach(b => { if (/⟦|___|…/.test(b.code)) return; const m = /^\s*(?:import[^\n]*\n|\s|\/\/[^\n]*\n)*(?:public\s+)?(?:abstract\s+)?class\s+(\w+)/.exec(b.code); if (m && /\}\s*$/.test(b.code)) { (classes[b.sheet] = classes[b.sheet] || {})[m[1]] = b.code; } });
let ok = 0, bad = 0, skip = 0;
const order = Object.keys(CONTENT).filter(x => /^12\.1/.test(x));
for (const b of blocks) {
  if (!b.out || !/static\s+void\s+main/.test(b.code) || /⟦|___|…/.test(b.code)) continue;
  if (/Scanner|JOptionPane|Random|Math\.random/.test(b.code)) { skip++; continue; }
  const own = /class\s+(\w+)/.exec(b.code)[1];
  const files = [{ name: own + '.java', code: b.code }];
  let res = J.compile(files), have = new Set([own]), tries = 0;
  while (!res.ok && tries++ < 5) {
    const miss = []; res.errors.forEach(e => { const m = /symbol:\s+class (\w+)/.exec(e.msg); if (m && !have.has(m[1])) miss.push(m[1]); });
    if (!miss.length) break;
    miss.forEach(n => { have.add(n); const src = (classes[b.sheet] || {})[n] || order.map(s => (classes[s] || {})[n]).filter(Boolean).pop(); if (src) files.push({ name: n + '.java', code: src }); });
    res = J.compile(files);
  }
  if (!res.ok) { skip++; continue; }
  let out = '';
  const m = J.machine(res.prog, { out: s => out += s, headless: true });
  const th = J.runMain(m, own); th.runAll([], 1e6);
  const norm = s => s.replace(/\s+$/g, '').replace(/[ \t]+\n/g, '\n');
  if (th.state === 'error' && !/Exception/.test(b.out)) { bad++; console.log('LAUFZEITFEHLER', b.sheet, own, th.text.split('\n')[0]); continue; }
  const got = th.state === 'error' ? out + th.text : out;
  if (norm(got).indexOf(norm(b.out).split('\n')[0]) < 0 || (norm(got) !== norm(b.out) && th.state !== 'error')) { bad++; console.log('ABWEICHUNG', b.sheet, own, '\n--- erwartet:\n' + b.out + '\n--- erhalten:\n' + got); }
  else ok++;
}
console.log('gleich', ok, 'abweichend', bad, 'übersprungen', skip);
