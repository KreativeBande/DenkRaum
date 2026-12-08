import asyncio, re
from playwright.async_api import async_playwright
F='file://'+__import__('os').path.abspath(__import__('sys').argv[2])+''
import sys,os
SH=sys.argv[3] if len(sys.argv)>3 else '.'
os.makedirs(SH,exist_ok=True)
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
        pg=await b.new_page(viewport={'width':1400,'height':900})
        errs=[]; pg.on('console',lambda m: errs.append(m.text) if m.type=='error' else None); pg.on('pageerror',lambda e: errs.append(str(e)))
        await pg.goto(F); await pg.wait_for_timeout(500)
        await pg.screenshot(path=SH+'/home.png')
        # alle Views durchgehen
        ids=await pg.eval_on_selector_all('.view','els=>els.map(e=>e.id.slice(2))')
        bad=[]
        for i in ids:
            await pg.evaluate(f"location.hash='{i}'"); await pg.wait_for_timeout(30)
            vis=await pg.eval_on_selector_all('.view:not([hidden])','e=>e.map(x=>x.id)')
            if vis!=['v-'+i]: bad.append((i,vis))
        print('views',len(ids),'bad',bad)
        # Sidebar links
        navs=await pg.eval_on_selector_all('#side a.nav','a=>a.map(x=>x.dataset.nav)')
        print('nav targets missing:',[n for n in navs if n not in ids])
        # Hotspot-Test
        await pg.evaluate("location.hash='img-1'"); await pg.wait_for_timeout(200)
        await pg.click('#v-img-1 .hs >> nth=0'); await pg.wait_for_timeout(100)
        print('pop name:',await pg.inner_text('#popName'),'| hidden:',await pg.eval_on_selector('#pop','e=>e.hidden'))
        await pg.screenshot(path=SH+'/s4_pop.png')
        # Popup "im Glossar nachschlagen" + Zurueck
        await pg.click('#popGo'); await pg.wait_for_timeout(100)
        print('after go:',await pg.eval_on_selector_all('.view:not([hidden])','e=>e.map(x=>x.id)'),'back:',await pg.inner_text('#backbtn'))
        await pg.click('#backbtn'); print('after back:',await pg.eval_on_selector_all('.view:not([hidden])','e=>e.map(x=>x.id)'))
        # Gruppenfrage
        await pg.click('#v-img-1 .reveal'); print('sol visible:',not await pg.eval_on_selector('#v-img-1 .sol','e=>e.hidden'))
        # Beamer 4 Stufen
        for k in range(4):
            await pg.click('#beamerBtn'); print('beamer font',await pg.evaluate("getComputedStyle(document.documentElement).fontSize"),end=' | ')
        print()
        # Quiz komplett (immer erste Option, dann Score)
        await pg.evaluate("location.hash='quiz'"); n=await pg.eval_on_selector_all('#quizbox .q','e=>e.length')
        for i in range(n):
            await pg.click(f'#quizbox .q[data-i="{i}"] .opt[data-ok="1"]'); await pg.click(f'#quizbox .q[data-i="{i}"] .qnext')
        print('score:',await pg.inner_text('#qscore'),'/',n)
        pos=await pg.eval_on_selector_all('#quizbox .q','qs=>qs.map(q=>Array.from(q.querySelectorAll(".opt")).findIndex(o=>o.dataset.ok==="1"))')
        print('richtige Positionen:',pos)
        # Screens: Skizzen mit Hotspots sichtbar
        await pg.click('#beamerBtn') if False else None
        for n in range(1,9):
            await pg.evaluate("document.documentElement.className=''"); await pg.evaluate(f"location.hash='img-{n}'"); await pg.wait_for_timeout(250)
            await pg.locator(f'#v-img-{n} .sk').scroll_into_view_if_needed()
            await pg.locator(f'#v-img-{n} .sk').screenshot(path=SH+f'/sk{n}.png')
        await pg.evaluate("location.hash='home'"); await pg.evaluate("window.scrollTo(0,document.body.scrollHeight)"); await pg.screenshot(path=SH+'/foot.png')
        print('console errors:',errs)
        await b.close()
asyncio.run(main())
