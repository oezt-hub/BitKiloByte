import asyncio, json, os, sys, zipfile, glob, shutil
from playwright.async_api import async_playwright
SRC = "/home/claude/plattform/dist/moodle"; BASE = "/tmp/pk"
API = """(()=>{ const st={}; window.__set=[]; window.__commits=0;
 window.API={ LMSInitialize:()=> 'true', LMSFinish:()=> 'true', LMSCommit:()=>{window.__commits++; return 'true'},
  LMSGetValue:k=> (k in st ? st[k] : (k==='cmi.core.student_name' ? 'Muster, Lea' : k==='cmi.core.student_id' ? '3' : k==='cmi.core.lesson_status' ? 'not attempted' : '')),
  LMSSetValue:(k,v)=>{ st[k]=String(v); window.__set.push([k,String(v).slice(0,60)]); return 'true'},
  LMSGetLastError:()=> '0', LMSGetErrorString:()=> '', LMSGetDiagnostic:()=> '' };
 window.__st=st;
 const saved=sessionStorage.getItem('__scorm'); if(saved){ Object.assign(st, JSON.parse(saved)); }
 window.addEventListener('pagehide',()=>sessionStorage.setItem('__scorm', JSON.stringify(st)));
 window.print=function(){window.__printed=1}; window.confirm=()=>true; window.prompt=(q,d)=>d||'Test'; window.alert=()=>{};
 Object.defineProperty(navigator,'clipboard',{value:{writeText:t=>Promise.resolve()}});
})();"""
SIG = """(()=>{const t=document.querySelector('.toast'); return [location.hash, document.body.innerHTML.length, document.querySelectorAll('.modal,.overlay,[role=dialog]').length, t?t.innerText:'', document.querySelectorAll('details[open]').length, [...document.querySelectorAll('[aria-pressed=true],[aria-expanded=true]')].length].join('|')})()"""


async def main():
    shutil.rmtree(BASE, ignore_errors=True); os.makedirs(BASE)
    pk = sorted(glob.glob(SRC + "/WI-*.zip"))
    for z in pk:
        sid = os.path.basename(z)[3:-4]
        zipfile.ZipFile(z).extractall(f"{BASE}/{sid}")
    jobs = [os.path.basename(z)[3:-4] for z in pk]
    out = {}
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path="/usr/bin/google-chrome", args=["--allow-file-access-from-files"])

        async def worker(wi):
            while jobs:
                sid = jobs.pop(0)
                ctx = await b.new_context(viewport={"width": 1536, "height": 864}, accept_downloads=True)
                await ctx.add_init_script(API)
                pg = await ctx.new_page(); errs = []; R = {"errs": errs}
                pg.on("pageerror", lambda e: errs.append(str(e)[:200]))
                url = f"file://{BASE}/{sid}/index.html"
                await pg.goto(url); await pg.wait_for_timeout(1200)
                R["tour"] = await pg.evaluate("!!document.querySelector('.tour-box')")
                await pg.evaluate("document.querySelector('[data-act=tourzu]') && document.querySelector('[data-act=tourzu]').click()")
                R["static"] = await pg.evaluate("""(()=>{ document.querySelectorAll('details').forEach(d=>d.open=true); const t=document.body.innerText;
                  const dl=[...document.querySelectorAll('a[download], a[href$=".docx"]')].map(a=>a.getAttribute('href'));
                  return { title: document.title, qr: document.querySelectorAll('[data-act=qr]').length, print: document.querySelectorAll('[data-act=print]').length,
                    wg: /WG12[ab]/.test(t), undef: /\\bundefined\\b|\\bNaN\\b|\\[object /.test(t), wdh: /Später wiederholen/.test(t), dl,
                    sprache: [...document.querySelectorAll('[data-act=pref][data-k=s]')].map(b=>b.innerText), dauer: [...document.querySelectorAll('[data-act=pref][data-k=d]')].map(b=>b.innerText),
                    links: [...new Set([...document.querySelectorAll('a[href^="#"]:not([data-act])')].map(a=>a.getAttribute('href')))] }; })()""")
                R["dlok"] = [os.path.exists(f"{BASE}/{sid}/{h}") for h in R["static"]["dl"]]
                # Links auf andere Blätter: Hinweis statt Sprung nach oben
                lk = []
                for h in R["static"]["links"]:
                    if h[1:].startswith(sid):
                        continue
                    loc = pg.locator(f'a[href="{h}"]:not([data-act])').first
                    try:
                        await loc.scroll_into_view_if_needed(timeout=1500); y0 = await pg.evaluate("scrollY")
                        await pg.evaluate("document.querySelectorAll('.toast').forEach(t=>t.remove())")
                        await loc.click(timeout=2000, force=True); await pg.wait_for_timeout(250)
                        lk.append((h, await pg.evaluate("location.hash"), y0, await pg.evaluate("scrollY"), await pg.evaluate("(document.querySelector('.toast')||{}).innerText||''")))
                    except Exception as ex:
                        lk.append((h, "Fehler", str(ex)[:80]))
                R["links"] = lk
                # Speichern: Antwort eintragen, Exit-Ticket abgeben, neu laden
                ta = pg.locator("textarea.ans").first
                await ta.scroll_into_view_if_needed(); await ta.fill("Testantwort " + sid); await ta.dispatch_event("input"); await pg.wait_for_timeout(700)
                ex = pg.locator("[data-act=exit]").first
                if await ex.count():
                    await ex.scroll_into_view_if_needed(); await ex.click(force=True); await pg.wait_for_timeout(500)
                R["status"] = await pg.evaluate("window.__st['cmi.core.lesson_status']")
                R["suspend"] = len(await pg.evaluate("window.__st['cmi.suspend_data']||''"))
                R["exittext"] = await pg.evaluate("(()=>{const e=[...document.querySelectorAll('[data-act=exittext]')]; return e.length})()")
                # Neu öffnen ohne lokale Kopie (anderer PC): kommt die Antwort aus der Lernplattform?
                await pg.evaluate("Object.keys(localStorage).forEach(k=>localStorage.removeItem(k)); sessionStorage.setItem('__scorm', JSON.stringify(window.__st))")
                await pg.goto(url); await pg.reload(); await pg.wait_for_timeout(900)
                await pg.evaluate("document.querySelector('[data-act=tourzu]') && document.querySelector('[data-act=tourzu]').click()")
                R["restored"] = await pg.evaluate(f"[...document.querySelectorAll('textarea.ans')].some(t=>t.value==='Testantwort {sid}')")
                R["tour2"] = await pg.evaluate("!!document.querySelector('.tour-box')")
                # Alle Knöpfe einmal klicken
                await pg.evaluate("document.querySelectorAll('details').forEach(d=>d.open=true)")
                acts = await pg.evaluate("[...new Set([...document.querySelectorAll('[data-act]')].filter(e=>e.offsetParent||e.tagName==='DETAILS').map(e=>e.dataset.act))]")
                kl = []
                for a in acts:
                    if a in ("closemodal", "ueberzu", "tourzu"):
                        continue
                    el = pg.locator(f"[data-act='{a}']").first
                    try:
                        await pg.evaluate("document.querySelectorAll('details').forEach(d=>d.open=true)")
                        await el.scroll_into_view_if_needed(timeout=1500); s0 = await pg.evaluate(SIG); ne = len(errs)
                        await el.click(timeout=2500, force=True); await pg.wait_for_timeout(220)
                        kl.append((a, s0 != await pg.evaluate(SIG), len(errs) > ne))
                    except Exception as e2:
                        kl.append((a, None, str(e2)[:80]))
                    await pg.keyboard.press("Escape"); await pg.wait_for_timeout(60)
                    if await pg.evaluate("!!document.querySelector('.modal,.overlay,.tour-box')"):
                        await pg.evaluate("document.querySelectorAll('[data-act=closemodal],[data-act=ueberzu],[data-act=tourzu]').forEach(x=>x.click())")
                R["klicks"] = kl
                out[sid] = R
                json.dump(out, open("/tmp/stud_all.json", "w"), ensure_ascii=False)
                await ctx.close()
        await asyncio.gather(*[worker(i) for i in range(6)])
        await b.close()

asyncio.run(main())
