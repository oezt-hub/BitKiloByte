import asyncio, sys, subprocess, json
from playwright.async_api import async_playwright
BASE = "http://localhost:8045"; TOURINFO = []; CMID = sys.argv[1] if len(sys.argv) > 1 else "5"; USER = sys.argv[2] if len(sys.argv) > 2 else "schueler1"
def db(sql):
    return subprocess.run(["psql", "-h", "localhost", "-U", "moodle", "-d", "moodle45", "-At", "-c", sql], capture_output=True, text=True, env={"PGPASSWORD": "moodle", "PATH": "/usr/bin:/bin"}).stdout.strip()
def track(el):
    return db(f"select v.value from mdl_scorm_scoes_value v join mdl_scorm_element e on e.id=v.elementid join mdl_scorm_attempt a on a.id=v.attemptid join mdl_user u on u.id=a.userid where e.element='{el}' and u.username='{USER}' and a.scormid=(select instance from mdl_course_modules where id={CMID}) order by v.id desc limit 1")
async def session(p, fn):
    b = await p.chromium.launch(executable_path="/usr/bin/google-chrome")
    ctx = await b.new_context(viewport={"width": 1536, "height": 864}, locale="de-DE")
    pg = await ctx.new_page(); errs = []
    for _ in range(4):
        await pg.goto(BASE + "/login/index.php"); await pg.fill("#username", USER); await pg.fill("#password", "Test123!"); await pg.click("#loginbtn"); await pg.wait_for_load_state("networkidle")
        if "login" not in pg.url: break
        await pg.wait_for_timeout(1500)
    for _ in range(3):
        await pg.goto(BASE + "/mod/scorm/view.php?id=" + CMID); await pg.wait_for_load_state("networkidle")
        if await pg.query_selector("form#scormviewform"): break
        print("   (Ansicht ohne Knopf:", pg.url, ")"); await pg.wait_for_timeout(2000)
    async with ctx.expect_page() as pi:
        await pg.click("form#scormviewform input[type=submit], form#scormviewform button[type=submit]")
    pop = await pi.value
    pop.on("pageerror", lambda e: errs.append(str(e)))
    f = None
    for _ in range(80):
        for fr in pop.frames:
            if "index.html" in fr.url:
                try:
                    if await fr.evaluate("!!document.querySelector('main')"): f = fr
                except Exception: pass
        if f: break
        await pop.wait_for_timeout(250)
    await pop.wait_for_timeout(1200)
    try:
        TOURINFO.append(await f.evaluate("!!document.querySelector('.tour-box')"))
        await f.evaluate("document.querySelector('[data-act=tourzu]') && document.querySelector('[data-act=tourzu]').click()")
    except Exception: pass
    r = await fn(pop, f)
    await pop.close(run_before_unload=True); await pg.wait_for_timeout(1500)
    await b.close()
    return r, errs
async def main():
    async with async_playwright() as p:
        START = int(sys.argv[3]) if len(sys.argv) > 3 else 1
        if START == 98:
            async def a1(pop, f):
                await f.evaluate("document.querySelectorAll('details').forEach(d=>d.open=true)")
                t = await f.query_selector('textarea.ans'); await t.fill('Antwort zur Abnahme'); await t.dispatch_event('input'); await pop.wait_for_timeout(600)
                return await f.evaluate("document.title")
            r, e = await session(p, a1); print("A) geöffnet:", r, "| suspend_data:", len(track("cmi.suspend_data")), e[:2])
            async def a2(pop, f):
                await f.evaluate("document.querySelectorAll('details').forEach(d=>d.open=true)")
                return await f.evaluate("[...document.querySelectorAll('textarea.ans')].map(t=>t.value).filter(Boolean)")
            r, e = await session(p, a2); print("B) anderer PC:", r, e[:2]); return
        if START == 99:
            async def sq(pop, f):
                await f.evaluate("document.querySelectorAll('details').forEach(d=>d.open=true)")
                await f.evaluate("(()=>{const r=document.querySelectorAll('[id$=-K] input[type=radio]'); const seen={}; r.forEach(x=>{if(!seen[x.name]){seen[x.name]=1; x.click();}});})()")
                b = await f.query_selector('[data-act=quiz]')
                if not b: return 'kein Blitzcheck-Knopf'
                await b.click(); await pop.wait_for_timeout(1500)
                return await f.evaluate("JSON.stringify((JSON.parse(localStorage.getItem(Object.keys(localStorage).find(k=>k.startsWith('bytebach-moodle:')))).b||{}))").__await__() if False else 'ok'
            r, e = await session(p, sq)
            print("Blitzcheck:", r, "| score.raw:", track("cmi.core.score.raw"), "| Note in Moodle:", db("select g.finalgrade from mdl_grade_grades g join mdl_grade_items i on i.id=g.itemid join mdl_user u on u.id=g.userid where u.username='schueler1' and i.itemmodule='scorm' and i.iteminstance=(select instance from mdl_course_modules where id="+CMID+") and g.finalgrade is not null"), e[:2])
            return
        if START > 6: return await rest7(p)
        if START > 1: return await rest(p)
        # 1) PC 1: Idee und eine Antwort
        async def s1(pop, f):
            await f.click('[data-act=pwst][data-v="1"]')
            await f.type('.pw-idee', "Ich würde jede Rechnung als eigenes Objekt anlegen, damit nichts vergessen wird.")
            ta = await f.query_selector('textarea.ans:not(.pw-idee)')
            await ta.fill("Antwort auf PC 1"); await ta.dispatch_event("input")
            await pop.wait_for_timeout(600)
            return await f.evaluate("SCORM.mode()")
        r, e = await session(p, s1)
        print("Tour beim ersten Öffnen:", TOURINFO[:1])
        print("1) Modus:", r, "| suspend_data:", len(track("cmi.suspend_data")), "Zeichen | Status:", track("cmi.core.lesson_status"), "| Fehler:", e[:2])
        # 2) PC 2 (leerer Browser): kommt der Stand aus Moodle?
        async def s2(pop, f):
            return await f.evaluate("[(document.querySelector('.pw-idee')||{}).value, [...document.querySelectorAll('textarea.ans')].map(t=>t.value).filter(Boolean).length]")
        r, e = await session(p, s2)
        print("2) anderer PC:", r, e[:2])
        # 3) Überlauf: alle Felder lang füllen
        async def s3(pop, f):
            n = await f.evaluate("""(() => { document.querySelectorAll('details').forEach(d=>d.open=true); const src=document.querySelector('main').innerText.replace(/\\s+/g,' '); let p=0, n=0;
              document.querySelectorAll('textarea.ans, input.ans').forEach(e => { if (!e.dataset.k && !e.closest('[data-task]')) return; const s=src.slice(p, p+(e.tagName==='TEXTAREA'?420:30)); p=(p+997)%(src.length-500); e.value=s; e.dispatchEvent(new Event('input',{bubbles:true})); e.dispatchEvent(new Event('change',{bubbles:true})); n++; });
              return n; })()""")
            await pop.wait_for_timeout(800)
            st = await f.evaluate("JSON.stringify(JSON.parse(localStorage.getItem(Object.keys(localStorage).find(k=>k.startsWith('bytebach-moodle:')))))")
            warn = await f.evaluate("!!document.getElementById('bb-speicher')")
            return n, len(st), warn
        r, e = await session(p, s3)
        sd = track("cmi.suspend_data"); nchunks = sd[3:sd.index("~")] if sd.startswith("Z1:") else "?"
        print("3) Felder:", r[0], "| Lernstand roh:", r[1], "| Warnung:", r[2], "| suspend_data:", len(sd), "| Zusatzstücke:", nchunks, e[:2])
        # 4) anderer PC: alles da?
        async def s4(pop, f):
            return await f.evaluate("[...document.querySelectorAll('textarea.ans, input.ans')].filter(t=>t.value).length")
        r, e = await session(p, s4)
        print("4) anderer PC nach Überlauf, gefüllte Felder:", r, e[:2])
        await rest(p)
async def rest(p):
    if True:
        # 5) Exit-Ticket in Moodle abgeben
        async def s5(pop, f):
            await f.evaluate("document.querySelectorAll('details').forEach(d=>d.open=true)")
            btn = await f.query_selector('[data-act=exit]')
            if not btn: return "kein Abgabe-Knopf"
            await btn.click(); await pop.wait_for_timeout(1500)
            return await f.evaluate("(document.querySelector('.toast')||{}).innerText||'-'")
        r, e = await session(p, s5)
        print("5) Abgabe:", r, "| Status:", track("cmi.core.lesson_status"), "| Interaktionen:", db(f"select count(*) from mdl_scorm_scoes_value v join mdl_scorm_element e on e.id=v.elementid join mdl_scorm_attempt a on a.id=v.attemptid join mdl_user u on u.id=a.userid where e.element like 'cmi.interactions%student_response' and u.username='{USER}'"), e[:2])
        # 6) nach Abschluss erneut öffnen (Moodle: Ansichtsmodus) und ändern
        async def s6(pop, f):
            m = await f.evaluate("SCORM.mode()")
            await f.evaluate("(()=>{const t=document.querySelector('.pw-idee'); t.value='Nach dem Abschluss geändert'; t.dispatchEvent(new Event('input',{bubbles:true}));})()")
            await pop.wait_for_timeout(700)
            return m
        r, e = await session(p, s6)
        print("6) Modus nach Abschluss:", r, e[:2])
        await rest7(p)
async def rest7(p):
    if True:
        async def s7(pop, f):
            return await f.evaluate("(document.querySelector('.pw-idee')||{}).value")
        r, e = await session(p, s7)
        print("7) Änderung im Ansichtsmodus gespeichert (anderer PC):", r)
asyncio.run(main())
