async (arg) => {
  const sid = arg.sid, mode = arg.mode; // mode: "right" | "wrong" | "solution"
  const sleep = ms => new Promise(r => setTimeout(r, ms));
  const C = window.CONTENT[sid], out = [];
  document.querySelectorAll('details').forEach(d => d.open = true);
  const fire = (el) => { el.dispatchEvent(new Event('input', { bubbles: true })); el.dispatchEvent(new Event('change', { bubbles: true })); };
  const codeOf = (blocks) => (blocks || []).filter(b => b.t === 'code').map(b => b.code).join('\n\n');
  for (const t of C.aufgaben) {
    let el = document.getElementById(sid + '-' + t.id);
    if (!el) { out.push(t.id + ': –'); continue; }
    const ptsBefore = (el.querySelector('.pts') || {}).innerText || '';
    if (mode === 'solution') {
      for (let i = 0; i < 6; i++) { const b = el.querySelector('[data-act=hint]'); if (!b) break; b.click(); await sleep(30); el = document.getElementById(sid + '-' + t.id); }
      out.push(t.id + ': tips/solution shown: ' + el.querySelectorAll('.hint').length + ' ' + ((el.querySelector('.pts') || {}).innerText || ''));
      continue;
    }
    for (const it of (t.items || [])) {
      el = document.getElementById(sid + '-' + t.id);
      const itEl = el.querySelector('.item[data-item="' + it.id + '"]') || el;
      if (it.type === 'dd') {
        const root = itEl.querySelector('.dd'); if (!root) { out.push(t.id + ' dd fehlt'); continue; }
        const k = root.dataset.dd;
        const plan = [];
        if (mode === 'wrong') {
          // Ablenker oder vertauschte Karte in die erste Zone
          const d = it.cards.find(c => !it.zones.some(z => (z.want || []).includes(c.x)));
          if (d) plan.push([d, it.zones[0].id]);
          else if (it.zones.length > 1) plan.push([it.cards.find(c => c.x === it.zones[1].want[0]), it.zones[0].id]);
        } else {
          const usedIds = new Set();
          for (const z of it.zones) for (const w of (z.want || [])) { const c = it.cards.find(c => c.x === w && !usedIds.has(c.id)); usedIds.add(c.id); plan.push([c, z.id]); }
        }
        for (const [c, zid] of plan) {
          const ce = document.querySelector('.dd[data-dd="' + k + '"] .dd-pool [data-c="' + c.id + '"]');
          if (!ce) { out.push(t.id + ' Karte nicht im Pool: ' + c.x); continue; }
          ce.click(); await sleep(15);
          document.querySelector('.dd[data-dd="' + k + '"] .dd-zone[data-z="' + zid + '"]').click(); await sleep(15);
        }
      } else if (it.type === 'mark') {
        const toks = [...itEl.querySelectorAll('.mk')];
        const src = it.code; const want = [...src.matchAll(/⟪([^⟫]*)⟫/g)].map(m => m[1]);
        // richtige Stellen: Token-Index über data-i, wir nutzen die interne Markierung
        if (mode === 'wrong') { const w = toks.find(s => s.innerText === 'punkte'); w && w.click(); }
        else { const seen = {}; for (const w of want) { const cand = toks.filter(s => s.innerText === w); const idx = (seen[w] || 0); 
          // nimm die erste noch nicht gewählte Stelle in Markierungsreihenfolge: Positionen der ⟪⟫ zählen
          seen[w] = idx + 1; }
          // genauer: Positionen über Klartext bestimmen
          let clean = '', ranges = [], inM = false, st = 0; for (const ch of src) { if (ch === '⟪') { inM = true; st = clean.length; continue; } if (ch === '⟫') { inM = false; ranges.push([st, clean.length]); continue; } clean += ch; }
          let pos = 0; const all = [...itEl.querySelectorAll('code')[0].childNodes];
          for (const n of all) { const len = n.textContent.length; if (n.classList && n.classList.contains('mk') && ranges.some(r => pos >= r[0] && pos + len <= r[1])) n.click(); pos += len; }
        }
      } else if (it.type === 'predict') {
        const ta = itEl.querySelector('textarea'); ta.value = mode === 'wrong' ? it.lines.slice(0, 1).join('\n') + '\n' + it.lines[0] : it.lines.join('\n'); fire(ta);
      } else if (it.type === 'field') {
        const inp = itEl.querySelector('input,textarea'); inp.value = mode === 'wrong' ? 'falsch' : (it.accept || [''])[0]; fire(inp);
      } else if (it.type === 'trace') {
        itEl.querySelectorAll('input').forEach(x => { x.value = mode === 'wrong' ? '0' : it.rows[+x.dataset.r][+x.dataset.c]; fire(x); });
      } else if (it.type === 'bugs') {
        const keys = Object.keys(it.errors).map(g => +g.split('|')[0]);
        for (const n of (mode === 'wrong' ? [2] : keys)) { const ln = itEl.querySelector('.bugline[data-l="' + n + '"]'); ln && ln.click(); await sleep(10); }
      } else if (it.type === 'mc') {
        const lab = itEl.querySelectorAll('input')[mode === 'wrong' ? (it.a[0] === 0 ? 1 : 0) : it.a[0]]; lab && lab.click();
      } else if (it.type === 'code') {
        const ta = itEl.querySelector('textarea'); ta.value = mode === 'wrong' ? 'public anzeigen()\n{\n}' : codeOf(t.solution); fire(ta);
      } else if (it.type === 'open') {
        const ta = itEl.querySelector('textarea'); if (ta) { ta.value = 'Meine Antwort mit genug Text dafür.'; fire(ta); }
      } else if (it.type === 'check') {
        itEl.querySelectorAll('input[type=checkbox]').forEach(x => { if (!x.checked) x.click(); });
      }
    }
    await sleep(30);
    el = document.getElementById(sid + '-' + t.id);
    const chkB = el.querySelector('[data-act=check]'); if (chkB) { chkB.click(); await sleep(60); }
    el = document.getElementById(sid + '-' + t.id);
    const sd = el.querySelector('[data-act=selfdone]'); if (sd) { sd.click(); await sleep(60); }
    el = document.getElementById(sid + '-' + t.id);
    const cons = el.querySelector('.console'); 
    out.push(t.id + ' [' + t.tier + '] ' + ptsBefore + ' -> ' + ((el.querySelector('.pts') || {}).innerText || '') + ' | ' + (cons ? cons.innerText.replace(/\n/g, ' ⏎ ').slice(0, 400) : 'keine Konsole'));
  }
  // Quiz
  const qz = document.querySelector('[data-act=quiz]');
  if (qz && mode === 'right') {
    (C.quiz || []).forEach((q, i) => { const inp = document.querySelector('#' + CSS.escape(sid + '-K') + ' input[name$="' + i + '"][data-i="' + q.a[0] + '"]') ; });
  }
  out.push('PANEL ' + ((document.querySelector('.pt-panel') || {}).innerText || '').replace(/\n/g, ' | '));
  return out.join('\n');
}
