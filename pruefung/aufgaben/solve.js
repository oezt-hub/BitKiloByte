async (arg) => {
  const sid = arg.sid, mode = arg.mode; // mode: "right" | "wrong" | "solution"
  const sleep = ms => new Promise(r => setTimeout(r, ms));
  const C = window.CONTENT[sid], out = [];
  document.querySelectorAll('details').forEach(d => d.open = true);
  const fire = (el) => { el.dispatchEvent(new Event('input', { bubbles: true })); el.dispatchEvent(new Event('change', { bubbles: true })); };
  const codeOf = (blocks) => { const c = (blocks || []).filter(b => b.t === 'code'); const v = c.filter(b => /vollständig/.test(b.title || '')); return (v.length ? v : c).map(b => b.code).join('\n\n'); };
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
        const inp = itEl.querySelector('input,textarea'); inp.value = mode === 'wrong' ? 'falsch' : (it.num != null ? String(it.num) : (it.accept || [''])[0]); fire(inp);
      } else if (it.type === 'trace') {
        itEl.querySelectorAll('input').forEach(x => { x.value = mode === 'wrong' ? '0' : it.rows[+x.dataset.r][+x.dataset.c]; fire(x); });
      } else if (it.type === 'bugs') {
        const keys = Object.keys(it.errors).map(g => +g.split('|')[0]);
        for (const n of (mode === 'wrong' ? [2] : keys)) { const ln = itEl.querySelector('.bugline[data-l="' + n + '"]'); ln && ln.click(); await sleep(10); }
      } else if (it.type === 'mc') {
        const ins = itEl.querySelectorAll('input');
        if (mode === 'wrong') { const lab = ins[it.a[0] === 0 ? 1 : 0]; lab && lab.click(); }
        else for (const i of it.a) { ins[i] && ins[i].click(); }
      } else if (it.type === 'er') {
        const k = t.id + '.' + it.id, q = s => document.querySelector('.er-task[data-erk="' + k + '"] ' + s);
        const wants = mode === 'wrong' ? [Object.assign({}, it.want[0], { ca: it.want[0].cb === '1' ? 'n' : '1', cb: it.want[0].ca })] : it.want;
        for (const w of wants) {
          if (!it.fest) { q('.er-ent[data-e="' + w.a + '"]').click(); await sleep(15); q('.er-ent[data-e="' + w.b + '"]').click(); await sleep(25); }
          const rels = [...document.querySelectorAll('.er-task[data-erk="' + k + '"] .er-rel')];
          // Index der Beziehung: Reihenfolge im Zustand = Reihenfolge der Rauten
          const st = (window.__bbState ? null : null);
          let idx = -1; rels.forEach((r, i) => { const sels = document.querySelectorAll('.er-task[data-erk="' + k + '"] select.er-card[data-i="' + i + '"]'); if (idx < 0 && sels.length) {} });
          // Wir finden die Beziehung über die Kartenwahl-Selects: alle Rauten nacheinander prüfen, die noch leer sind
          for (let i = 0; i < rels.length; i++) { const sa = q('select.er-card[data-i="' + i + '"][data-f="ca"]'); if (sa && !sa.value) { idx = i; break; } }
          if (idx < 0) { out.push(t.id + ' er: keine freie Beziehung'); continue; }
          const set = (f, v) => { const se = q('select[data-i="' + idx + '"][data-f="' + f + '"]'); if (se) { se.value = v; se.dispatchEvent(new Event('change', { bubbles: true })); } };
          // Richtung: Die erste angeklickte Entität ist a
          set('ca', w.ca); set('cb', w.cb); if (w.verb) set('v', w.verb);
          await sleep(10);
        }
      } else if (it.type === 'nf') {
        const k = t.id + '.' + it.id, q = s => document.querySelector('.nf[data-nfk="' + k + '"] ' + s), qa = s => [...document.querySelectorAll('.nf[data-nfk="' + k + '"] ' + s)];
        const wants = mode === 'wrong' ? [{ name: it.want[0].name, attrs: it.attrs, pk: [], fk: [] }] : it.want;
        for (let j = 0; j < wants.length; j++) {
          const w = wants[j];
          let ti = it.names ? it.names.indexOf(w.name) : j;
          while (qa('.nf-tab').length <= ti) { const pl = q('[data-act=nftab]'); if (!pl) break; pl.click(); await sleep(15); }
          const tab = qa('.nf-tab')[ti]; tab.click(); await sleep(15);
          if (!it.names) { const inp = qa('.nf-tab')[ti].querySelector('.nf-name'); if (inp) { inp.value = w.name; inp.dispatchEvent(new Event('input', { bubbles: true })); } }
          for (const a of w.attrs) { const b = q('.nf-attr[data-a="' + a + '"]'); b.click(); await sleep(10); }
          for (const a of (w.pk || [])) { const b = q('.nf-tab[data-ti="' + ti + '"] [data-act=nfpk][data-a="' + a + '"]'); b && b.click(); await sleep(10); }
          for (const a of (w.fk || [])) { const b = q('.nf-tab[data-ti="' + ti + '"] [data-act=nffk][data-a="' + a + '"]'); b && b.click(); await sleep(10); }
        }
      } else if (it.type === 'code') {
        const ta = itEl.querySelector('textarea'); ta.value = mode === 'wrong' ? 'public anzeigen()\n{\n}' : codeOf(t.solution); fire(ta);
      } else if (it.type === 'sql') {
        const ta = itEl.querySelector('textarea'); ta.value = mode === 'wrong' ? 'SELECT * FROM raum;' : it.solution; fire(ta);
      } else if (it.type === 'open') {
        const ta = itEl.querySelector('textarea'); if (ta) { ta.value = 'Meine Antwort mit genug Text dafür.'; fire(ta); }
      } else if (it.type === 'check') {
        itEl.querySelectorAll('input[type=checkbox]').forEach(x => { if (!x.checked) x.click(); });
      }
    }
    await sleep(30);
    el = document.getElementById(sid + '-' + t.id);
    // Version 14: ein Knopf „▶ Ausführen und prüfen“ (Java: .cw13-check, SQL: .sql14-btn) – so wie die Lernenden ihn sehen
    const one = el.querySelector('.cw13-check, .sql14-btn');
    if (one) { one.click(); for (let i = 0; i < 40 && (one.disabled || !el.querySelector('.cr14, .sqlres, .fb')); i++) await sleep(100); await sleep(150); }
    else {
      const chkB = el.querySelector('[data-act=check]'); if (chkB) { chkB.click(); await sleep(60); }
      el = document.getElementById(sid + '-' + t.id);
      const sd = el.querySelector('[data-act=selfdone]'); if (sd) { sd.click(); await sleep(60); }
    }
    el = document.getElementById(sid + '-' + t.id);
    const cons = el.querySelector('.cr14') || el.querySelector('.console'); 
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
