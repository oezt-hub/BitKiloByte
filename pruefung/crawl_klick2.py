import asyncio, json, sys
from playwright.async_api import async_playwright
# Aufruf: crawl_klick2.py <ROOT-URL> <modus: lehrer|schueler> <ausgabe.json>
ROOT = sys.argv[1]; MODE = sys.argv[2]; OUT = sys.argv[3]
INIT = """window.print=function(){window.__printed=(window.__printed||0)+1}; window.__cb=[];
Object.defineProperty(navigator,'clipboard',{value:{writeText:t=>{window.__cb.push(t);return Promise.resolve();}}});
window.confirm=()=>true; window.prompt=(q,d)=>d||'Test'; window.alert=()=>{};
HTMLInputElement.prototype._click=HTMLInputElement.prototype.click; HTMLInputElement.prototype.click=function(){ if(this.type==='file'){window.__file=1;return;} return this._click(); };"""
SIG = """(()=>{const t=document.querySelector('.toast'); return [location.hash, document.body.innerHTML.length, document.querySelectorAll('.modal,.overlay,[role=dialog]').length, t?t.innerText:'', window.__printed||0, (window.__cb||[]).length, window.__file||0, document.querySelectorAll('details[open]').length, [...document.querySelectorAll('[aria-pressed=true],[aria-expanded=true]')].length].join('|')})()"""
SKIP = {"closemodal", "ueberzu", "tourzu"}


async def main():
    res, errs, dls = [], [], []
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path="/usr/bin/google-chrome", args=["--allow-file-access-from-files"])
        c0 = await b.new_context(); p0 = await c0.new_page(); await p0.goto(ROOT + "#karte"); await p0.wait_for_timeout(600)
        C = await p0.evaluate("({ids:Object.keys(COURSE.blaetter)})"); await c0.close()
        if MODE == "lehrer":
            pages = [("karte", True), ("einstellungen", True), ("wheresoft", True), ("bilder", True), ("glossar", True), ("downloads", True),
                     ("sql", True), ("plan", True), ("test", True), ("klausur", True), ("wiederholen?r=12.1-R1", True), ("wiederholen?r=12.2-R6", True),
                     ("einstellungen", False), ("karte", False)] + [(s, True) for s in C["ids"]] + [(s, False) for s in C["ids"][:6]]
        else:
            pages = [("", False)]
        jobs = []
        for r, t in pages:
            for prof in ([(2, 2, 2, 90), (1, 1, 3, 45)] if (r in C["ids"] or MODE != "lehrer") else [(2, 2, 2, 90)]):
                jobs.append((r, t, prof))

        async def worker(wi):
            ctx = await b.new_context(viewport={"width": 1536, "height": 900}, accept_downloads=True)
            await ctx.add_init_script(INIT)
            pg = await ctx.new_page(); cur = {"r": ""}
            pg.on("pageerror", lambda e: errs.append((cur["r"], str(e)[:220])))
            pg.on("download", lambda d: dls.append((cur["r"], d.suggested_filename)))
            await pg.goto(ROOT + "#karte"); await pg.wait_for_timeout(300)
            while jobs:
                r, t, (n, s, u, d) = jobs.pop(0)
                tag = f"{'LK' if t else 'SuS'}{(n, s, u, d)}:{r}"

                async def load():
                    await pg.evaluate(f"localStorage.clear(); localStorage.setItem('wi-plattform-v1', JSON.stringify({{p:{{n:{n},s:{s},u:{u},d:{d},t:{str(t).lower()}}},b:{{}},k:'WG12a',ui:{{guide:1}}}})); localStorage.setItem('bytebach-tour-gesehen','1')")
                    await pg.goto(ROOT + ("#" + r if r else "")); await pg.reload(); await pg.wait_for_timeout(300)
                    await pg.evaluate("document.querySelectorAll('details').forEach(d=>d.open=true)")
                cur["r"] = tag
                await load()
                acts = await pg.evaluate("[...new Set([...document.querySelectorAll('[data-act]')].filter(e=>e.offsetParent||e.tagName==='DETAILS').map(e=>e.dataset.act))]")
                for a in acts:
                    if a in SKIP:
                        continue
                    cur["r"] = tag + ":" + a
                    await pg.evaluate("document.querySelectorAll('details').forEach(d=>d.open=true)")
                    el = pg.locator(f"[data-act='{a}']").first
                    try:
                        await el.scroll_into_view_if_needed(timeout=1500)
                        before = await pg.evaluate(SIG); ne = len(errs)
                        await el.click(timeout=2500, force=True); await pg.wait_for_timeout(220)
                        after = await pg.evaluate(SIG)
                        res.append((cur["r"], before != after, len(errs) > ne))
                    except Exception as ex:
                        res.append((cur["r"], None, str(ex).split("\n")[0][:120]))
                    await pg.keyboard.press("Escape"); await pg.wait_for_timeout(60)
                    h = await pg.evaluate("location.hash")
                    if (h or "#")[1:] != r or await pg.evaluate("!!document.querySelector('.modal,.overlay')"):
                        await load()
                json.dump({"res": res, "errs": errs, "dls": dls, "offen": len(jobs)}, open(OUT, "w"), ensure_ascii=False)
            await ctx.close()

        await asyncio.gather(*[worker(i) for i in range(6)])
        await b.close()
    json.dump({"res": res, "errs": errs, "dls": dls, "offen": 0}, open(OUT, "w"), ensure_ascii=False)

asyncio.run(main())
