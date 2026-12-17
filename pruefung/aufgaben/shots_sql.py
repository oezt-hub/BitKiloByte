# Aufruf: shots_sql.py OUT 'sid|taskid|sql|name;...'  – tippt eine (falsche) SQL-Anweisung in die erste SQL-Box der Aufgabe, prüft und fotografiert.
import asyncio, sys
exec(open(__import__("os").path.join(__import__("os").path.dirname(__import__("os").path.abspath(__file__)), "shots_r4.py")).read().split("async def main")[0])
OUT = sys.argv[1]; JOBS = sys.argv[2].split("§§")
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path="/usr/bin/google-chrome", args=["--allow-file-access-from-files"])
        allerr = []
        for job in JOBS:
            sid, tid, q, name = job.split("|")
            ctx, pg, errs = await page(b, sid)
            await pg.evaluate("""async ([sid, tid, q]) => { const sleep = ms => new Promise(r => setTimeout(r, ms)); let el = document.getElementById(sid + '-' + tid);
              const d = el.closest('details'); if (d) d.open = true;
              const ta = el.querySelector('textarea'); ta.value = q.replace(/\\\\n/g, '\\n'); ta.dispatchEvent(new Event('input', {bubbles: true})); await sleep(50);
              el = document.getElementById(sid + '-' + tid); el.querySelector('[data-act=check]').click(); await sleep(200); }""", [sid, tid, q])
            await pg.wait_for_timeout(300)
            await to(pg, '[id="' + sid + '-' + tid + '"] .console', 640)
            await pg.screenshot(path=OUT + name + ".png")
            allerr += errs; await ctx.close()
        await b.close(); print("ERRS", allerr)
asyncio.run(main())
