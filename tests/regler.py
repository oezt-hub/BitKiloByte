# Prüft für jedes Blatt, was die Regler Niveau, Sprache und Umfang bewirken (nur lesen, nichts ändern)
import asyncio, json, hashlib
from playwright.async_api import async_playwright
ROOT = "file:///home/claude/plattform/dist/github/index.html"
COMBOS = {"basis": (1, 2, 2, 90), "standard": (2, 2, 2, 90), "experte": (3, 2, 2, 90), "einfach": (2, 1, 2, 90), "fachlich": (2, 3, 2, 90), "kompakt": (2, 2, 1, 90), "ausfuehrlich": (2, 2, 3, 90), "std45": (2, 2, 2, 45), "basis45": (1, 2, 2, 45)}
JS = """(() => {
  const h = s => { let x = 0; for (const c of s) x = (x * 31 + c.charCodeAt(0)) | 0; return x; };
  const A = document.querySelector('section[id$="-A"]'), I = document.querySelector('section[id$="-I"]');
  const det = A ? [...A.querySelectorAll(':scope > details.more')] : [];
  const bonus = det.find(d => /Bonus/.test(d.querySelector('summary').textContent)), warm = det.find(d => /Aufwärmen/.test(d.querySelector('summary').textContent));
  const all = A ? [...A.querySelectorAll('.task')] : [];
  const pfl = all.filter(t => !t.closest('details'));
  return {
    pfl: pfl.map(t => t.dataset.task).join(','), bonus: bonus ? bonus.querySelectorAll('.task').length : 0, bonusOpen: bonus ? bonus.open : null,
    warm: warm ? warm.querySelectorAll('.task').length : 0, items: A ? A.querySelectorAll('.item').length : 0,
    path: A ? (A.querySelector('p') || {}).textContent : '',
    infoVisible: I ? [...I.querySelectorAll('p, .box, figure, .code, ul, ol, .tbl')].filter(e => !e.closest('details:not([open])')).length : 0,
    infoMore: I ? I.querySelectorAll('details.more').length : 0,
    wort: !!document.querySelector('.box.wort'), aids: document.querySelectorAll('.aid').length,
    sit: h((document.querySelector('.situation p') || {}).textContent || ''), ziel: h((document.querySelector('.goal') || {}).textContent || ''),
    tx: h([...document.querySelectorAll('.task > p')].map(p => p.textContent).join('|')),
    ik: h([...document.querySelectorAll('.sae')].map(e => e.textContent).join('|')),
    later: (det.find(d => /Für später/.test(d.querySelector('summary').textContent)) || {querySelectorAll:()=>[]}).querySelectorAll('.task').length,
    mehr: A ? A.querySelectorAll('.task[data-task^="U"]').length : 0, quiz: document.querySelectorAll('.qitem').length,
    ein: document.querySelectorAll('section[id$="-E"] .item').length, praes: !!document.querySelector('section[id$="-V"]:not([hidden])'), problem: !!document.querySelector('.problem'),
    hint1: document.querySelectorAll('.task .hint').length,
    merke: h([...document.querySelectorAll('section[id$="-I"] .box')].map(e => e.textContent).join('|'))
  }; })()"""
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path="/usr/bin/google-chrome", args=["--allow-file-access-from-files"])
        out = {}
        for name, (n, s, u, d) in COMBOS.items():
            ctx = await b.new_context(viewport={"width": 1280, "height": 900})
            await ctx.add_init_script(f"localStorage.setItem('wi-plattform-v1', JSON.stringify({{p:{{n:{n},s:{s},u:{u},d:{d},t:false}},b:{{}}}}));")
            pg = await ctx.new_page(); errs = []
            pg.on("pageerror", lambda e: errs.append(str(e)))
            await pg.goto(ROOT + "#karte"); await pg.wait_for_timeout(200)
            ids = await pg.evaluate("Object.keys(COURSE.blaetter)")
            for sid in ids:
                await pg.evaluate(f"location.hash='#{sid}'; 1"); await pg.wait_for_timeout(60)
                out.setdefault(sid, {})[name] = await pg.evaluate(JS)
            if errs: print(name, "FEHLER", errs[:3])
            await ctx.close()
        json.dump(out, open("/tmp/regler.json", "w"), ensure_ascii=False, indent=0)
        await b.close()
asyncio.run(main())
