import asyncio
from playwright.async_api import async_playwright
BASE = "http://localhost:8045"
async def shot(pg, n): await pg.screenshot(path=f"/tmp/ui_{n}.png")
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path="/usr/bin/google-chrome")
        ctx = await b.new_context(viewport={"width": 1536, "height": 900}, locale="de-DE")
        pg = await ctx.new_page()
        for _ in range(4):
            await pg.goto(BASE + "/login/index.php"); await pg.fill("#username", "lehrer1"); await pg.fill("#password", "Test123!"); await pg.click("#loginbtn"); await pg.wait_for_load_state("networkidle")
            if "login" not in pg.url: break
            await pg.wait_for_timeout(1500)
        await pg.goto(BASE + "/backup/restorefile.php?contextid=11"); await pg.wait_for_load_state("networkidle")
        await shot(pg, 1)
        await pg.click("input[value='Choose a file...'], button:has-text('Choose a file')")
        await pg.wait_for_timeout(1200)
        await pg.click("text=Upload a file")
        await pg.wait_for_timeout(800)
        await pg.set_input_files("input[type=file][name=repo_upload_file]", "/home/claude/plattform/dist/ByteBach-Probe.mbz")
        await pg.click("button.fp-upload-btn")
        await pg.wait_for_timeout(4000)
        await shot(pg, 2)
        await pg.click("#id_submitbutton")
        await pg.wait_for_load_state("networkidle"); await shot(pg, 3)
        print("Schritt:", pg.url)
        steps = 0
        while steps < 10:
            steps += 1
            txt = await pg.evaluate("document.querySelector('[role=main]').innerText.slice(0,300).replace(/\\n/g,' | ')")
            print(steps, txt[:220])
            if await pg.query_selector("input[name=target][value='0']"):
                await pg.check("input[name=target][value='0']")  # in diesen Kurs: hinzufügen
            btn = None
            for sel in ["button:has-text('Perform restore')", "input[value='Perform restore']", "button:has-text('Next')", "input[value='Next']", "input[value='Continue']", "button:has-text('Continue')"]:
                btn = await pg.query_selector(sel)
                if btn and await btn.is_visible(): break
                btn = None
            if not btn: break
            await btn.click(); await pg.wait_for_load_state("networkidle"); await pg.wait_for_timeout(800)
            await shot(pg, 10 + steps)
            if "/course/view.php" in pg.url: print("fertig →", pg.url); break
        await b.close()
asyncio.run(main())
