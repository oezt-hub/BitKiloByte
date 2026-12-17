# Bildschirmfotos aus entpackten Paketen in /tmp/pk/<Lerneinheit>/ – Aufruf: shots_r5.py <Ausgabeordner/> "sid|CSS-Selektor|Abstand|0/1/2|name;…" (1 = richtig lösen, 2 = falsch)
import asyncio, sys
exec(open(__import__("os").path.join(__import__("os").path.dirname(__import__("os").path.abspath(__file__)), "shots_r4.py")).read().split("async def main")[0])
OUT = sys.argv[1]
JOBS = sys.argv[2].split(";")  # sid|selector|offset|solve(0/1)|name
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path="/usr/bin/google-chrome", args=["--allow-file-access-from-files"])
        allerr = []
        for job in JOBS:
            sid, sel, off, solve, name = job.split("|")
            ctx, pg, errs = await page(b, sid)
            if solve == "1":
                await pg.evaluate(SOLVE, {"sid": sid, "mode": "right"})
                await pg.wait_for_timeout(300)
            if solve == "2":
                await pg.evaluate(SOLVE, {"sid": sid, "mode": "wrong"})
                await pg.wait_for_timeout(300)
            await to(pg, sel, int(off))
            await pg.screenshot(path=OUT + name + ".png")
            allerr += errs; await ctx.close()
        await b.close()
        print("ERRS", allerr)
asyncio.run(main())
