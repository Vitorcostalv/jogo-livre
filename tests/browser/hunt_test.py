"""Ensaios das caçadas em ritmo de jogo, com diferentes telas e equipes."""
from pathlib import Path
import time, os, json, sys
from playwright.sync_api import sync_playwright
duo=os.getenv("DUO")=="1"
cases = int(sys.argv[1]) if len(sys.argv)>1 else 54
with sync_playwright() as w:
    browser=w.chromium.launch(executable_path=os.getenv('CHROMIUM'),args=['--no-sandbox'])
    start=time.monotonic()
    failed=[]
    urls=Path(os.getenv("GAME","index.html")).resolve().as_uri()
    for trial in range(cases):
        hero=trial%9
        realm=(trial//9+hero)%6
        width,height=[(1366,768),(390,844),(844,390)][(trial+trial//9)%3]
        page=browser.new_page(viewport=dict(width=width,height=height),has_touch=width<900,is_mobile=width<900)
        errors=[]
        page.on('pageerror',lambda e:errors.append(str(e)))
        page.goto(urls)
        page.get_by_text('Nova jornada',exact=True).click()
        page.evaluate("""([hero,realm,index,duo])=>{
          const stage=(index%4===0)?35:12+index%21
          s=start(hero,'Piloto')
          s.n=(duo?5:realm)*36+stage
          s.choices=Array(duo?5:realm).fill(1)
          s.post=index%4===0?5:index%6
          migrateWorld(s)
          s.level=71;s.gear=16;s.armor=16;s.skills=[5,5,5,5,5,5]
          s.fortune.heroes=[0,1,2,3,4,5]
          s.fortune.items=[index%12,(index+5)%12];s.fortune.equipped=s.fortune.items.slice()
          s.fortune.powers=[index%6];s.fortune.magic=index%6
          s.team=[index%6,9+index%4,18+index%6];s.met=s.team.slice();s.stories.fill(3)
          s.stance=index%3;s.style=index%2
          s.stock=[1,1,1];s.potion=index%3
          window.before=[s.post,s.n]
          if(duo){s.hunts=[0,1,2,3,4,5];camp(12)}
          else{save();huntIntro(realm)}
        }""",[hero,realm,trial,duo])
        if duo:
            page.get_by_text('Desafiar • 25 fichas',exact=True).nth(realm).click()
        else:
            page.get_by_text('Iniciar caçada',exact=True).click()
        page.locator('#pilot').click()
        page.wait_for_function('b.pilot===true')
        try:
            page.wait_for_function("!!b.end",timeout=220000,polling=500)
            data=page.evaluate("""()=>({
                postIntact:before[0]===s.post&&before[1]===s.n,
                tokens:s.fortune.tokens,consumed:s.potion===-1&&s.stock.reduce((a,b)=>a+b)===2,
                status:b.end,seconds:b.elapsed,herbs:s.herb,
                saved:parse(localStorage.getItem(slot)).post===s.post,
                kingdom:b.m.land[0],className:classes[s.c][0],
                width:innerWidth
            })""")
            assert data['saved'] and not errors and data['consumed'] and data['postIntact'] and data['tokens']==((45 if duo else 35) if data['status']=='won' else 20)
        except Exception as error:
            failed.append(trial)
            data={'status':'erro','errors':errors,'msg':str(error)[:250]}
        print(json.dumps({'run':trial,'elapsed':round(time.monotonic()-start),**data},ensure_ascii=False),flush=True)
        page.close()
    browser.close()
    assert not failed,failed
