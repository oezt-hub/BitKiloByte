import asyncio, sys, json
from playwright.async_api import async_playwright
API = open(__import__("os").path.join(__import__("os").path.dirname(__import__("os").path.abspath(__file__)), "..", "stud_all.py")).read().split('API = """')[1].split('"""')[0]
BASE = sys.argv[1] if len(sys.argv) > 1 else "/tmp/pk3"
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path="/usr/bin/google-chrome", args=["--allow-file-access-from-files"])
        ctx = await b.new_context(viewport={"width": 1536, "height": 900}); await ctx.add_init_script(API)
        pg = await ctx.new_page(); errs = []
        pg.on("pageerror", lambda e: errs.append(str(e)[:300]))
        pg.on("console", lambda m: errs.append("console:" + m.text[:300]) if m.type == "error" else None)
        await pg.goto(f"file://{BASE}/12.1-E10/index.html"); await pg.wait_for_timeout(900)
        await pg.evaluate("document.querySelector('[data-act=tourzu]') && document.querySelector('[data-act=tourzu]').click()")
        await pg.wait_for_timeout(300)
        n_tools = await pg.locator(".jl-tools").count()
        n_try = await pg.locator(".copy.jrun").count()
        print("Werkzeugleisten:", n_tools, "Ausprobieren-Knöpfe:", n_try)
        # alle Aufgaben aufklappen? Code-Aufgabe A6 suchen
        tas = await pg.evaluate("Array.from(document.querySelectorAll('textarea.code-in[data-k]')).map(t => t.dataset.k)")
        print("Code-Aufgaben:", tas)
        k = [x for x in tas if x.startswith("A6")][0] if any(x.startswith("A6") for x in tas) else tas[0]
        code = """public class VersandTest
{
    public static void main(String[] args)
    {
        Sendung s1 = new Sendung("Zweirad Brenner", 1.5);
        Sendung s2 = new Sendung("Café Morgenrot", 2.0);
        Sendung s3 = new Sendung("Autohaus Ruhrblick GmbH", 6.0);
        s1.anzeigen();
        s2.anzeigen();
        s3.anzeigen();
    }
}"""
        await pg.evaluate("([k, c]) => { const t = document.querySelector('textarea.code-in[data-k=\"' + k + '\"]'); t.value = c; t.dispatchEvent(new Event('input', {bubbles:true})); }", [k, code])
        await pg.locator(f'[data-act="jlopen"][data-k="{k}"][data-m="run"]').click()
        await pg.wait_for_timeout(800)
        out = await pg.locator(".jl-out").first.inner_text()
        msg = await pg.evaluate("(document.querySelector('.jl-msg:not([hidden])')||{}).innerText || ''")
        tabs = await pg.evaluate("Array.from(document.querySelectorAll('.jl-tab')).map(t=>t.innerText)")
        print("Tabs:", tabs, "| Meldung:", msg[:200]); print("Terminal:\n" + out)
        await pg.locator(".jl").first.screenshot(path="/tmp/jl-run.png")
        # Schritt für Schritt
        await pg.locator('.jl [data-jl="debug"]').first.click(); await pg.wait_for_timeout(300)
        for i in range(4):
            await pg.locator('.jl [data-jl="over"]').first.click(); await pg.wait_for_timeout(150)
        side = await pg.locator(".jl-side").first.inner_text()
        print("Debugger:\n" + side[:500])
        await pg.locator(".jl").first.screenshot(path="/tmp/jl-debug.png")
        await pg.locator('.jl [data-jl="into"]').first.click(); await pg.wait_for_timeout(150)
        await pg.locator('.jl [data-jl="into"]').first.click(); await pg.wait_for_timeout(150)
        side = await pg.locator(".jl-side").first.inner_text(); print("Hinein:\n" + side[:300])
        await pg.locator('.jl [data-jl="cont"]').first.click(); await pg.wait_for_timeout(300)
        out = await pg.locator(".jl-out").first.inner_text(); print("nach Weiter:", out.strip().split("\n")[-1])
        # Werkbank
        print("bench vor Klick:", await pg.evaluate("document.querySelector('.jl-host').__jlab.benchOpen"), await pg.evaluate("[...document.querySelectorAll('.jl-benchw')].map(w=>[w.hidden, getComputedStyle(w).display, w.getBoundingClientRect().height])"))
        await pg.locator('.jl [data-jl="bench"]').first.click(); await pg.wait_for_timeout(200)
        print("bench nach Klick:", await pg.evaluate("[document.querySelector('.jl-host').__jlab.benchOpen, document.querySelectorAll('.jl').length, document.querySelectorAll('[data-jl=bench]').length]"), await pg.evaluate("[...document.querySelectorAll('.jl-benchw')].map(w=>[w.hidden, getComputedStyle(w).display, w.getBoundingClientRect().height, w.closest('details') && w.closest('details').open])"))
        print("cbox:", await pg.evaluate("[...document.querySelectorAll('.jl-cbox')].map(c=>[c.innerText, c.getBoundingClientRect().width, c.getBoundingClientRect().height, getComputedStyle(c).visibility])"))
        await pg.locator('.jl-cbox', has_text="Sendung").first.click(); await pg.wait_for_timeout(150)
        await pg.locator('.jl-menu button').first.click(); await pg.wait_for_timeout(150)
        ins = pg.locator('.jl-dlgw input')
        print("Formularfelder:", await ins.count())
        await ins.nth(1).fill("Café Morgenrot"); await ins.nth(2).fill("2,5")
        await pg.locator('.jl-dlgw [data-v="ok"]').click(); await pg.wait_for_timeout(300)
        objs = await pg.evaluate("Array.from(document.querySelectorAll('.jl-obox')).map(o=>o.innerText)"); print("Objekte:", objs)
        await pg.locator('.jl-obox').first.click(); await pg.wait_for_timeout(150)
        items = await pg.evaluate("Array.from(document.querySelectorAll('.jl-menu button')).map(o=>o.innerText)"); print("Menü:", items)
        await pg.locator('.jl-menu button', has_text="berechneKosten").first.click(); await pg.wait_for_timeout(300)
        print("Direkteingabe:", await pg.locator(".jl-padout").first.inner_text())
        await pg.fill(".jl-padin", "sendung1.getEmpfaenger().length()"); await pg.press(".jl-padin", "Enter"); await pg.wait_for_timeout(300)
        await pg.fill(".jl-padin", "sendung1.gewicht"); await pg.press(".jl-padin", "Enter"); await pg.wait_for_timeout(300)
        print("Direkteingabe 2:", (await pg.locator(".jl-padout").first.inner_text())[-300:])
        await pg.locator(".jl").first.screenshot(path="/tmp/jl-bench.png")
        # Code prüfen
        sd = pg.locator(f'[id$="-{k.split(".")[0]}"] [data-act="selfdone"], [id$="-{k.split(".")[0]}-auf"] [data-act="selfdone"]')
        chk = pg.locator(f'[data-act="selfdone"][data-t="{k.split(".")[0]}"]')
        if await chk.count(): await chk.first.click()
        await pg.wait_for_timeout(500)
        con = await pg.evaluate("Array.from(document.querySelectorAll('.console')).map(c=>c.innerText).join('\\n---\\n')")
        print("Konsole:\n" + con[-700:])
        # Fehler im Code
        await pg.locator(f'[data-act="jlclose"]').first.click(); await pg.wait_for_timeout(200)
        await pg.evaluate("([k]) => { const t = document.querySelector('textarea.code-in[data-k=\"' + k + '\"]'); t.value = t.value.replace('s1.anzeigen();', 's1.anzeigen()'); t.dispatchEvent(new Event('input', {bubbles:true})); }", [k])
        await pg.locator(f'[data-act="jlopen"][data-k="{k}"][data-m="run"]').click(); await pg.wait_for_timeout(400)
        print("Fehlermeldung:", (await pg.locator(".jl-msg").first.inner_text())[:300])
        await pg.locator(".jl").first.screenshot(path="/tmp/jl-err.png")
        # Ausprobieren an einem Beispiel
        if n_try:
            await pg.evaluate("document.querySelector('.copy.jrun').click()"); await pg.wait_for_timeout(300)
            await pg.locator('.jl-back [data-jl="run"]').click(); await pg.wait_for_timeout(500)
            print("Ausprobieren-Terminal:", (await pg.locator(".jl-back .jl-out").inner_text())[:300], "| Meldung:", (await pg.evaluate("(document.querySelector('.jl-back .jl-msg:not([hidden])')||{}).innerText||''"))[:200])
            await pg.locator(".jl-back .modal").screenshot(path="/tmp/jl-modal.png")
        print("JS-Fehler:", errs)
        await b.close()
asyncio.run(main())
