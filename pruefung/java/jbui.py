import asyncio, sys
from playwright.async_api import async_playwright
API = open(__import__("os").path.join(__import__("os").path.dirname(__import__("os").path.abspath(__file__)), "..", "stud_all.py")).read().split('API = """')[1].split('"""')[0]
SID = sys.argv[1] if len(sys.argv) > 1 else "12.1-E05"
K = sys.argv[2] if len(sys.argv) > 2 else "A6.c"
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path="/usr/bin/google-chrome", args=["--allow-file-access-from-files"])
        ctx = await b.new_context(viewport={"width": 1536, "height": 864}); await ctx.add_init_script(API)
        pg = await ctx.new_page(); errs = []
        pg.on("pageerror", lambda e: errs.append(str(e)[:300]))
        pg.on("console", lambda m: errs.append("console:" + m.text[:200]) if m.type == "error" else None)
        await pg.goto(f"file:///tmp/pk/{SID}/index.html"); await pg.wait_for_timeout(900)
        await pg.evaluate("document.querySelector('[data-act=tourzu]') && document.querySelector('[data-act=tourzu]').click()")
        await pg.wait_for_timeout(300)
        print("Umschalter:", await pg.locator(".jb-toggle").count(), "Blockansichten:", await pg.evaluate("[...document.querySelectorAll('.jb-host')].filter(h=>!h.hidden).length"))
        sel = f'textarea.code-in[data-k="{K}"]'
        item = pg.locator(sel).locator("xpath=ancestor::div[contains(@class,'item')][1]")
        await pg.evaluate("([s]) => { const t = document.querySelector(s); const sec = t.closest('details'); if (sec) sec.open = true; const it = t.closest('.item'); window.scrollTo(0, it.getBoundingClientRect().top + scrollY - 180); }", [sel])
        await item.locator('[data-act="jbview"][data-v="b"]').click(); await pg.wait_for_timeout(200)
        pal = await item.locator(".jb-pals .jb-blk").count(); print("Bausteine:", pal, "Werte:", await item.locator(".jb-pals .jb-val").count())
        await pg.screenshot(path=f"/tmp/jb-{SID}-0.png")
        # Lösung per Klick zusammensetzen: Code der Lösung setzen und prüfen, dass alles zurückgelesen wird
        sol = await pg.evaluate("([sid, k]) => { const t = window.CONTENT[sid].aufgaben.find(x => x.id === k.split('.')[0]); const it = t.items.find(i => i.id === k.split('.')[1]); return typeof it.solution === 'string' ? it.solution : (t.solution||[]).filter(b=>b.t==='code').map(b=>b.code).join('\\n\\n'); }", [SID, K])
        # 1) Ziehen mit der Maus: ersten Gerüst-Block in den leeren Arbeitsbereich ziehen
        src = item.locator(".jb-pals .jb-blk").first
        dst = item.locator(".jb-root > .jb-slot").first
        sb = await src.bounding_box(); db = await dst.bounding_box()
        await pg.mouse.move(sb["x"] + 20, sb["y"] + 10); await pg.mouse.down()
        await pg.mouse.move(sb["x"] + 60, sb["y"] + 40, steps=5)
        await pg.mouse.move(db["x"] + 40, db["y"] + 20, steps=10)
        await pg.screenshot(path=f"/tmp/jb-{SID}-drag.png")
        await pg.mouse.up(); await pg.wait_for_timeout(200)
        print("nach Ziehen:", await item.locator(".jb-count").inner_text(), "| Code:", repr((await pg.locator(sel).input_value())[:80]))
        # 2) Klicken: Block anklicken, dann Stelle
        n0 = await item.locator(".jb-pals .jb-blk").count()
        await item.locator(".jb-pals .jb-blk").first.click(); await pg.wait_for_timeout(100)
        oks = await item.locator(".jb-slot.jb-ok").count(); print("erlaubte Stellen:", oks)
        if oks: await item.locator(".jb-slot.jb-ok").first.click(); await pg.wait_for_timeout(200)
        print("nach Klick:", await item.locator(".jb-count").inner_text())
        # 3) Lösung als Code einsetzen → Blöcke folgen
        await item.locator('[data-act="jbview"][data-v="c"]').click()
        await pg.evaluate("([s, c]) => { const t = document.querySelector(s); t.value = c; t.dispatchEvent(new Event('input', {bubbles:true})); }", [sel, sol])
        await item.locator('[data-act="jbview"][data-v="b"]').click(); await pg.wait_for_timeout(200)
        print("Lösung als Code:", await item.locator(".jb-count").inner_text(), "| Handnotiz:", await item.locator(".jb-mannote").count())
        await pg.screenshot(path=f"/tmp/jb-{SID}-full.png", full_page=False)
        # Ablenker einsetzen, falls vorhanden
        dis = await pg.evaluate("[...document.querySelectorAll('.jb-pals .jb-val')].map(v=>v.dataset.v)")
        print("Werte:", dis)
        d = [x for x in dis if x.startswith("d-")]
        if d:
            await item.locator(f'.jb-pals .jb-val[data-v="{d[0]}"]').click(); await pg.wait_for_timeout(100)
            print("Lücken frei:", await item.locator(".jb-gap.jb-ok").count())
            await item.locator(".jb-gap.jb-ok").first.click(); await pg.wait_for_timeout(200)
            print("Code jetzt:", [l for l in (await pg.locator(sel).input_value()).split("\n") if "\"" in l or "new" in l][:4])
        # Prüfen
        tid = K.split(".")[0]
        await pg.evaluate(f"document.getElementById('{SID}-{tid}').querySelector('[data-act=selfdone]') && document.getElementById('{SID}-{tid}').querySelector('[data-act=selfdone]').click()"); await pg.wait_for_timeout(500)
        print("Punkte:", await pg.evaluate("(document.querySelector('.pt-panel, .ptbox')||{}).innerText||''"))
        print("Konsole:", (await pg.evaluate(f"(document.getElementById('{SID}-{tid}').querySelector('.console')||{{}}).innerText || ''"))[-600:])
        await pg.screenshot(path=f"/tmp/jb-{SID}-check.png")
        # Regel: import in die Klasse ziehen → Hinweis
        print("JS-Fehler:", errs)
        await b.close()
asyncio.run(main())
