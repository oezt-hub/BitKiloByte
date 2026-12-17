"""Zeichnet Grafiken für die Word-Blätter mit der Plattform selbst (gleiches Aussehen wie online).
Aufruf (durch tools/make_word.js): python3 tools/word_diagrams.py /tmp/bb-word/diag-missing.json
Eingabe: Liste von {key, kind, obj} mit kind = uml | nsd | seq | svg | beleg
Ausgabe: /tmp/bb-word/diag-<key>.png (Faktor 2, weißer Hintergrund). Braucht dist/github (python3 build.py)."""
import asyncio, json, sys
from pathlib import Path
from playwright.async_api import async_playwright

ROOT = Path(__file__).resolve().parent.parent
INDEX = "file://" + str(ROOT / "dist" / "github" / "index.html")
TMP = Path("/tmp/bb-word")

JS = r"""(it) => {
  let c = document.getElementById('wexp');
  if (!c) { c = document.createElement('div'); c.id = 'wexp';
    c.style.cssText = 'position:absolute;left:0;top:0;z-index:2147483647;background:#fff;padding:12px;width:max-content;max-width:1500px';
    document.body.appendChild(c);
    for (const ch of document.body.children) if (ch !== c) ch.style.visibility = 'hidden';
    document.body.style.background = '#fff'; c.style.display = 'flow-root'; }
  let html;
  if (it.kind === 'uml') html = BB.umlSvg(it.obj);
  else if (it.kind === 'nsd') html = BB.nsdSvg(it.obj);
  else if (it.kind === 'seq') html = BB.seqSvg(it.obj);
  else if (it.kind === 'svg') html = it.obj;
  else if (it.kind === 'beleg') html = '<div class="mats" style="width:600px">' + BB.belegHtml(it.obj) + '</div>';
  c.innerHTML = html;
  const el = c.firstElementChild;
  if (el && el.tagName.toLowerCase() === 'svg') { el.style.maxWidth = 'none'; el.style.display = 'block';
    if (!el.getAttribute('width')) { const vb = (el.getAttribute('viewBox') || '').split(/[ ,]+/).map(Number); if (vb.length === 4) { el.style.width = vb[2] + 'px'; el.style.height = vb[3] + 'px'; } } }
  return !!el;
}"""


async def main(src):
    items = json.loads(Path(src).read_text(encoding="utf-8"))
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path="/usr/bin/google-chrome", args=["--allow-file-access-from-files"])
        ctx = await b.new_context(viewport={"width": 1600, "height": 1200}, device_scale_factor=2)
        pg = await ctx.new_page()
        await pg.goto(INDEX + "#karte")
        await pg.evaluate("localStorage.setItem('wi-plattform-v1', JSON.stringify({p:{n:2,s:2,u:2,d:90,t:false},b:{},k:'WG12a'}))")
        await pg.reload(); await pg.wait_for_timeout(600)
        bad = 0
        for it in items:
            ok = await pg.evaluate(JS, it)
            out = TMP / ("diag-" + it["key"] + ".png")
            if not ok:
                bad += 1; print("leer:", it["kind"], it["key"]); continue
            await pg.wait_for_timeout(60 if it["kind"] != "beleg" else 300)
            el = await pg.query_selector("#wexp")
            await el.screenshot(path=str(out))
        await b.close()
        print("gezeichnet:", len(items) - bad, "von", len(items))


asyncio.run(main(sys.argv[1]))
