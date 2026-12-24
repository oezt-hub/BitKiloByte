// node bilder.js ../../src/data/figs.js /tmp/bilder [Filter] – zeichnet alle Schaubilder als PNG und meldet Überlappungen und Texte am Rand.
// „KASTENRAND 1/2/3“ in 12.2-E07-reihenfolge ist gewollt (Nummern auf der Kartenecke).
const { chromium } = require('playwright'); const fs = require('fs');
(async () => {
  const [F, O, re] = process.argv.slice(2); fs.mkdirSync(O, { recursive: true });
  global.window = {}; (0, eval)(fs.readFileSync(F, 'utf8'));
  const list = []; for (const k in window.FIGS) for (const f of window.FIGS[k]) if (f.nach) list.push([k + '-' + f.key, f.svg, f.cap]);
  const b = await chromium.launch(); const pg = await b.newPage({ viewport: { width: 820, height: 900 }, deviceScaleFactor: 1 });
  for (const font of ['Inter', 'DejaVu Sans']) for (const [n, s] of list) {
    if (re && !new RegExp(re).test(n)) continue;
    await pg.setContent('<div id=a style="width:780px;background:#fff">' + s.replace(/system-ui, -apple-system, Segoe UI, Roboto/g, font) + '</div>');
    const bad = await pg.evaluate(() => {
      const sv = document.querySelector('svg'), W = sv.viewBox.baseVal.width, H = sv.viewBox.baseVal.height, out = [];
      const T = [...sv.querySelectorAll('text')].map(t => ({ s: t.textContent, b: t.getBBox() }));
      const R = [...sv.querySelectorAll('rect')].map(r => r.getBBox()).filter(r => r.width < W);
      T.forEach((t, i) => {
        if (t.b.x < 6 || t.b.x + t.b.width > W - 6 || t.b.y < 0 || t.b.y + t.b.height > H - 2) out.push('RAND ' + t.s);
        T.slice(i + 1).forEach(u => { const w = Math.min(t.b.x + t.b.width, u.b.x + u.b.width) - Math.max(t.b.x, u.b.x), h = Math.min(t.b.y + t.b.height, u.b.y + u.b.height) - Math.max(t.b.y, u.b.y); if (w > 1 && h > 5) out.push('TEXT ' + t.s + ' × ' + u.s); });
        R.forEach(r => { const y = t.b.y + t.b.height / 2; if (y > r.y && y < r.y + r.height) for (const e of [r.x, r.x + r.width]) if (e > t.b.x + 1 && e < t.b.x + t.b.width - 1) out.push('KASTENRAND ' + t.s); });
        const lines = [...sv.querySelectorAll('path[fill=none]')]; lines.forEach(p => { const L = p.getTotalLength(); for (let q = 0; q <= L; q += 4) { const a = p.getPointAtLength(q); if (a.x > t.b.x && a.x < t.b.x + t.b.width && a.y > t.b.y + 3 && a.y < t.b.y + t.b.height - 4) { out.push('PFEIL durch ' + t.s); break; } } });
      }); return [...new Set(out)];
    });
    if (bad.length) console.log(font, n, bad.join(' ; '));
    if (font === 'Inter') await (await pg.$('#a')).screenshot({ path: O + '/' + n + '.png' });
  }
  console.log(list.length, 'Bilder'); await b.close();
})();
