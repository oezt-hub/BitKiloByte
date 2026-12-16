import asyncio
from playwright.async_api import async_playwright
API = open(__import__("os").path.join(__import__("os").path.dirname(__import__("os").path.abspath(__file__)), "..", "stud_all.py")).read().split('API = """')[1].split('"""')[0]
BASE = __import__("sys").argv[1] if len(__import__("sys").argv) > 1 else "/tmp/pk"
PROG = r'''import java.util.Scanner;
import javax.swing.JOptionPane;
public class Kasse
{
    public static void main(String[] args)
    {
        Scanner sc = new Scanner(System.in);
        System.out.print("Betrag: ");
        double b = sc.nextDouble();
        String name = JOptionPane.showInputDialog("Ihr Name?");
        int ok = JOptionPane.showConfirmDialog(null, "Bon drucken?");
        System.out.printf("%s zahlt %.2f Euro (%d)%n", name, b * 1.19, ok);
        JOptionPane.showMessageDialog(null, "Danke, " + name);
    }
}'''
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path="/usr/bin/google-chrome", args=["--allow-file-access-from-files"])
        ctx = await b.new_context(viewport={"width": 1536, "height": 900}); await ctx.add_init_script(API)
        pg = await ctx.new_page(); errs = []
        pg.on("pageerror", lambda e: errs.append(str(e)[:300]))
        await pg.goto("file://" + BASE + "/12.1-E10/index.html"); await pg.wait_for_timeout(900)
        await pg.evaluate("document.querySelector('[data-act=tourzu]') && document.querySelector('[data-act=tourzu]').click()")
        await pg.evaluate("""(code) => { const d = document.createElement('div'); d.id='tlab'; document.querySelector('main, .sheet, body').prepend(d); window.__L = JLAB.mount(d, {files:[{name:'Kasse.java', code}]}); __L.a_run(); }""", PROG)
        await pg.wait_for_timeout(300)
        print("Status:", await pg.locator("#tlab .jl-status").inner_text())
        await pg.fill("#tlab .jl-in", "12,50"); await pg.press("#tlab .jl-in", "Enter"); await pg.wait_for_timeout(300)
        print("Dialog sichtbar:", await pg.locator("#tlab .jl-dlgw").is_visible(), (await pg.locator("#tlab .jl-dlgw").inner_text())[:120].replace("\n"," | "))
        await pg.locator("#tlab .jl-dlgw").screenshot(path="/tmp/jl-dlg.png")
        await pg.fill("#tlab .jl-dlgw input", "Frau Yilmaz"); await pg.locator('#tlab .jl-dlgw [data-v="ok"]').click(); await pg.wait_for_timeout(300)
        print("Dialog 2:", (await pg.locator("#tlab .jl-dlgw").inner_text())[:120].replace("\n"," | "))
        btns = await pg.evaluate("[...document.querySelectorAll('#tlab .jl-dlgw button')].map(b=>b.innerText+'='+b.dataset.v)"); print("Knöpfe:", btns)
        await pg.locator('#tlab .jl-dlgw button', has_text="Nein").click(); await pg.wait_for_timeout(300)
        print("Dialog 3:", (await pg.locator("#tlab .jl-dlgw").inner_text())[:120].replace("\n"," | "))
        await pg.locator('#tlab .jl-dlgw [data-v="ok"]').click(); await pg.wait_for_timeout(300)
        print("Terminal:\n" + await pg.locator("#tlab .jl-out").inner_text())
        # Eingabe mit Punkt -> Hinweis
        await pg.evaluate("__L.a_run()"); await pg.wait_for_timeout(200)
        await pg.fill("#tlab .jl-in", "12.50"); await pg.press("#tlab .jl-in", "Enter"); await pg.wait_for_timeout(300)
        print("Punkt-Eingabe:", (await pg.locator("#tlab .jl-msg").inner_text())[:300])
        # Endlosschleife
        await pg.evaluate("""() => { __L.files[0].code = 'public class Kasse\\n{\\n    public static void main(String[] args)\\n    {\\n        int i = 0;\\n        while (i < 10)\\n        {\\n            System.out.println(i);\\n        }\\n    }\\n}'; __L.cur=0; __L.render(); __L.a_run(); }""")
        await pg.wait_for_timeout(4000)
        print("Endlos:", await pg.locator("#tlab .jl-status").inner_text(), "|", (await pg.locator("#tlab .jl-msg").inner_text())[:200])
        await pg.evaluate("__L.a_stop()"); await pg.wait_for_timeout(200)
        print("nach Stopp:", await pg.locator("#tlab .jl-status").inner_text(), await pg.locator('#tlab [data-jl="stop"]').first.is_visible())
        print("JS-Fehler:", errs)
        await b.close()
asyncio.run(main())
