"""Piloto contínuo, consumo de ervas, cancelamento e parada após seis postos."""
from pathlib import Path
import os,time,json,sys
from playwright.sync_api import sync_playwright
with sync_playwright() as w:
    browser=w.chromium.launch(executable_path=os.getenv('CHROMIUM'),args=['--no-sandbox'])
    for r in range(int(sys.argv[1]) if len(sys.argv)>1 else 1):
        p=browser.new_page(viewport=dict(width=390,height=844),has_touch=True,is_mobile=True)
        errors=[]
        p.on('pageerror',lambda e:errors.append(str(e)))
        p.goto(Path(os.getenv("GAME","index.html")).resolve().as_uri())
        p.get_by_text('Nova jornada',exact=True).click()
        p.evaluate("""r=>{
           s=start([2,1,4,6,3,7][r],'Caçadora')
           s.n=r*36+9;s.choices=Array(r).fill(1)
           migrateWorld(s)
           s.team=[0,1,2];s.met=[0,1,2];s.stories.fill(3)
           s.herb=20;s.level=40;s.armor=16;s.gear=17;s.skills.fill(5)
           s.plan=r%2
           camp(8)
        }""",r)
        p.get_by_text('Marchar sem cura automática',exact=True).click()
        p.locator('#pilot').tap()
        assert p.evaluate('!b.march&&!b.pilot')
        p.get_by_text('Ⅱ Pausa',exact=True).click()
        p.get_by_text('Voltar ao acampamento',exact=True).click()
        p.get_by_text('Ordens',exact=True).click()
        p.get_by_text('Marchar sem cura automática' if r%2 else 'Marchar com até 3 ervas',exact=True).click()
        t=time.monotonic()
        for i in range(6):
            assert p.evaluate('b.pilot&&s.post==='+str(i))
            p.evaluate('b.p.hp=b.p.max*.3')
            p.wait_for_function('b.elapsed>.3')
            assert p.evaluate('b.march.used')==(0 if r%2 else min(3,i+1))
            p.wait_for_function('s.post!=='+str(i)+' || !!b.end',timeout=250000,polling=500)
            info=p.evaluate("""()=>({saved:parse(localStorage.getItem(slot)).post===s.post,n:s.n,post:s.post,used:b.march.used,done:!!b.end,status:b.end||'next'})""")
            print(json.dumps(dict(realm=r,seconds=round(time.monotonic()-t),errors=errors,**info)),flush=True)
            assert not errors and info['saved'] and info['post']==(i+1)%6
        assert info['done'] and info['n']==r*36+10
        assert p.get_by_text('Missão concluída',exact=True).is_visible()
        p.close()
    browser.close()
