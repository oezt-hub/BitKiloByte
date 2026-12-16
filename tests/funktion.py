# Funktionstests: SQL-Musterlösungen bestehen die eigene Prüfung, Blitzcheck, Plan, Testgenerator, Speichern
import asyncio, json
from playwright.async_api import async_playwright
ROOT = "file:///home/claude/plattform/dist/github/index.html"
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path="/usr/bin/google-chrome", args=["--allow-file-access-from-files"])
        ctx = await b.new_context(viewport={"width": 1280, "height": 900}, accept_downloads=True)
        await ctx.add_init_script("if(!localStorage.getItem('wi-plattform-v1')) localStorage.setItem('wi-plattform-v1', JSON.stringify({p:{n:2,s:2,u:3,t:true},b:{}}));")
        pg = await ctx.new_page(); errs = []
        pg.on("pageerror", lambda e: errs.append(str(e)))
        await pg.goto(ROOT + "#karte"); await pg.wait_for_timeout(300)
        ids = [i for i in await pg.evaluate("Object.keys(COURSE.blaetter)") if i.startswith("12.2")]
        bad, total = [], 0
        for sid in ids:
            await pg.evaluate(f"location.hash='#{sid}'; 1"); await pg.wait_for_timeout(80)
            # alle Niveaus sichtbar machen: Bonus aufklappen
            await pg.evaluate("document.querySelectorAll('details.more').forEach(d => d.open = true); 1")
            r = await pg.evaluate("""(() => {
              const out = [];
              document.querySelectorAll('.task').forEach(task => {
                const tid = task.dataset.task; if (!task.querySelector('.sql-in')) return;
                const sh = CONTENT[location.hash.slice(1)], t = sh.aufgaben.find(x => x.id === tid);
                task.querySelectorAll('textarea.sql-in').forEach(ta => {
                  const iid = ta.dataset.k.split('.')[1], it = t.items.find(x => x.id === iid);
                  ta.value = it.solution; ta.dispatchEvent(new Event('input', {bubbles: true}));
                });
                task.querySelector('[data-act=check]').click();
                const con = task.querySelector('.console');
                out.push([tid, con ? con.innerText : 'keine Konsole']);
              });
              return out; })()""")
            for tid, txt in r:
                lines = [l for l in txt.split("\n") if l.startswith(("✓", "✗"))]
                total += len([l for l in lines if "SQL" in l or True])
                for l in lines:
                    if l.startswith("✗") and ("SQL" in l or "Zeile" in l or "Spalte" in l or "Tabelle" in l or "Daten" in l or "Abfrage" in l or "Änderung" in l):
                        bad.append((sid, tid, l))
        print("SQL-Prüfung mit Musterlösungen:", total, "geprüfte Zeilen, Fehlschläge:", len(bad))
        for x in bad[:20]: print("  ", x)
        # Blitzcheck auswerten
        await pg.evaluate("location.hash='#12.2-M11'; 1"); await pg.wait_for_timeout(150)
        await pg.click("[data-act=quiz]"); await pg.wait_for_timeout(150)
        print("Blitzcheck:", await pg.inner_text(".score"))
        # Plan ohne Datum: verschieben, freies Feld, hier sind wir (per Klick)
        await pg.evaluate("location.hash='#12.1-M10'; 1"); await pg.wait_for_timeout(150)
        await pg.click(".chips [data-act=phere]"); await pg.wait_for_timeout(300)
        print("Hier sind wir per Chip:", await pg.evaluate("(s => s.plans[s.k].here)(JSON.parse(localStorage.getItem('wi-plattform-v1')))"))
        await pg.click(".hb-row2 .planbtn"); await pg.wait_for_timeout(200)
        await pg.click(".seq-row[data-id='12.1-M11'] .seq-lane"); await pg.wait_for_timeout(200)
        await pg.click(".seq-detail [data-act=pmove][data-d='-1']"); await pg.wait_for_timeout(300)
        st = await pg.evaluate("(s => s.plans[s.k])(JSON.parse(localStorage.getItem('wi-plattform-v1')))")
        f = [x if isinstance(x, str) else x.get('key') for x in st['folge']]
        print("Reihenfolge nach ▲ bei M11:", f[f.index('12.1-M10') - 2:f.index('12.1-M10') + 2])
        await pg.fill(".seq-detail input.ptext", "nach den Herbstferien"); await pg.press(".seq-detail input.ptext", "Tab"); await pg.wait_for_timeout(900)
        print("Freies Feld:", await pg.evaluate("(s => s.plans[s.k].txt)(JSON.parse(localStorage.getItem('wi-plattform-v1')))"))
        await pg.click(".seq-detail [data-act=phere]"); await pg.wait_for_timeout(300)
        print("Hier sind wir im Plan:", await pg.evaluate("(s => s.plans[s.k].here)(JSON.parse(localStorage.getItem('wi-plattform-v1')))"))
        await pg.click(".seq-detail [data-act=zadd]") if False else None
        async with pg.expect_download() as dl:
            await pg.click("[data-act=pexport]")
        d = await dl.value; print("Plan-Datei:", d.suggested_filename)
        pg.on("dialog", lambda dlg: asyncio.ensure_future(dlg.accept()))
        await pg.click("[data-act=preset]"); await pg.wait_for_timeout(500)
        print("Plan zurückgesetzt:", await pg.evaluate("(s => JSON.stringify(s.plans[s.k]))(JSON.parse(localStorage.getItem('wi-plattform-v1')))"))
        await pg.click(".plan-head [data-act=kurs][data-k=WG12b]"); await pg.wait_for_timeout(300)
        print("Kurswechsel im Plan:", await pg.inner_text(".plan-here"))
        await pg.keyboard.press("Escape")
        # Abbildung speichern
        await pg.evaluate("location.hash='#12.2-M13'; 1"); await pg.wait_for_timeout(200)
        await pg.evaluate("(() => { let e = document.querySelector(\"figure.fig[id$='innerjoin']\"); while (e) { if (e.tagName === 'DETAILS') e.open = true; e = e.parentElement; } })()")  # Abschnitte sind standardmäßig eingeklappt
        await pg.wait_for_timeout(150)
        await pg.click("figure.fig[id$='innerjoin'] .figbtn"); await pg.wait_for_timeout(200)
        async with pg.expect_download() as dl:
            await pg.click(".lightbox [data-save=png]")
        d = await dl.value; path = await d.path()
        from PIL import Image; im = Image.open(path); print("PNG:", d.suggested_filename, im.size, im.getpixel((5, 5)))
        async with pg.expect_download() as dl:
            await pg.click(".lightbox [data-save=svg]")
        d = await dl.value; print("SVG:", d.suggested_filename, open(await d.path()).read()[:60])
        await pg.keyboard.press("Escape")
        # Testgenerator
        await pg.goto(ROOT + "#test?b=12.2-M09,12.2-M11,12.2-M12"); await pg.wait_for_timeout(200)
        await pg.click("[data-act=gen]"); await pg.wait_for_timeout(300)
        print("Test:", await pg.inner_text(".afb-summary"))
        print("Fehler:", errs)
        await b.close()
asyncio.run(main())
