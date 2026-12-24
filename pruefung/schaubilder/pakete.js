// PK=/tmp/pk2 node pakete.js – jedes Schaubild steht in jedem Paket genau einmal an seiner Stelle (Pakete entpacken wie in ../v13/LIESMICH.md)
const { chromium } = require('playwright'); const API = require('../v13/api.js'); const fs = require('fs');
(async () => {
  const PK = process.env.PK || '/tmp/pk2', b = await chromium.launch({ args: ['--allow-file-access-from-files'] });
  const ids = fs.readdirSync(PK), jobs = []; let n = 0, bad = 0;
  for (const p of ids) for (const pref of [{}, { n: 1, s: 1 }, { n: 3, m: 45 }]) jobs.push([p, pref]);
  async function run() {
    let j; while ((j = jobs.shift())) {
      const [p, pref] = j, c = await b.newContext({ viewport: { width: 1536, height: 864 } }), er = [];
      await c.addInitScript(API); await c.addInitScript(() => { try { localStorage.setItem('bytebach-tour-gesehen', '1'); } catch (e) { } });
      const pg = await c.newPage(); pg.on('pageerror', e => er.push(e.message));
      await pg.goto('file://' + PK + '/' + p + '/index.html'); await pg.waitForTimeout(700);
      if (pref.n) { await pg.evaluate(pr => { const t = { 1: ['Basis', 'vereinfacht'], 3: ['Experte', '45 Min.'] }[pr.n]; t.forEach(x => { const q = [...document.querySelectorAll('header button, #topbar button')].find(z => z.textContent.trim() === x); if (q) q.click(); }); }, pref); await pg.waitForTimeout(400); }
      const r = await pg.evaluate(() => {
        [...document.querySelectorAll('section[id$="-I"] button')].filter(x => /alle öffnen/.test(x.textContent)).forEach(x => x.click());
        const F = window.FIGS || {}, id = Object.keys(F)[0], out = []; let k = 0;
        (F[id] || []).filter(f => f.nach).forEach(f => {
          const e = document.querySelectorAll('[id="' + id + '-F-' + f.key + '"]'); if (e.length !== 1) { out.push(f.key + ': ' + e.length + 'x'); return; }
          const sec = window.CONTENT[id].info[f.after], i = sec.blocks.findIndex(x => x.t === 'fig' && x.key === f.key), v = sec.blocks[i - 1], a = f.nach.split(':')[0];
          if (!v || (v.t === 'box' ? v.kind : v.t) !== a) out.push(f.key + ': steht hinter ' + (v && (v.kind || v.t)) + ' statt ' + a);
          k++;
        }); return { k, out };
      });
      await pg.waitForTimeout(500);
      const hid = await pg.evaluate(() => [...document.querySelectorAll('figure.fig[id*="-F-"]')].filter(f => !f.getBoundingClientRect().width).map(f => f.id));
      n += r.k; const e = [...r.out, ...er, ...hid.map(x => 'verborgen ' + x)]; if (e.length) { bad++; console.log(p, JSON.stringify(pref), e.join(' | ')); } await c.close();
    }
  }
  await Promise.all([run(), run(), run(), run()]); console.log('Bilder gesehen', n, 'Durchläufe mit Befund', bad); await b.close();
})();
