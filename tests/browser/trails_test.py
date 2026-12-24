"""Segue as duas pistas de cada companheiro pelo minimapa em Chromium."""
from pathlib import Path
import os,time,json,sys
from playwright.sync_api import sync_playwright
with sync_playwright() as w:
    browser=w.chromium.launch(executable_path=os.getenv('CHROMIUM'),args=['--no-sandbox'])
    p=browser.new_page(viewport=dict(width=390,height=844),has_touch=True,is_mobile=True)
    errors=[]
    p.on('pageerror',lambda e:errors.append(str(e)))
    p.goto(Path(os.getenv("GAME","index.html")).resolve().as_uri())
    p.get_by_text('Nova jornada',exact=True).click()
    p.set_default_timeout(22000)
    for i in range(int(sys.argv[1]) if len(sys.argv)>1 else 24):
        hero=i%24
        option=2+i//24%2
        p.evaluate("""i=>{
          s=start(1,'Ana');s.n=180;s.choices=[0,1,1,0,0];migrateWorld(s)
          s.rescued=origins.map((_,j)=>j+9)
          s.fortune.heroes=[0,1,2,3,4,5]
          s.met=cast.map((_,j)=>j);s.team=[i];camp(1)
        }""",hero)
        p.locator('.roster .card').nth(hero).get_by_text('Seguir pista',exact=False).click()
        for stage in range(2):
            p.wait_for_function("field?.places.some(v=>v.type==='trace')")
            coords=p.evaluate("""()=>{
              const box=$('field').getBoundingClientRect(),v=field.places.find(v=>v.type==='trace')
              return [box.x+(803+v.x*.077)*box.width/960,box.y+(17+v.y*.076)*box.height/560]
            }""")
            p.touchscreen.tap(*coords)
            p.wait_for_function("field.focus?.type==='trace'")
            p.get_by_text('Interagir',exact=True).click()
            if stage==0:
                assert p.evaluate("i=>parse(localStorage.getItem(slot)).trails[i]===1",hero)
                p.get_by_text('Localizar segunda pista',exact=True).click()
        p.get_by_text('Amparo •' if option==2 else 'Ímpeto •',exact=False).click()
        assert p.evaluate("""([i,k])=>{
          resolveTrail(i,k)
          s=parse(localStorage.getItem(slot))
          if(s.fortune.tokens!==25||s.bond[i]!==3||s.trails[i]!==k)return false
          const a=battle(s);spawn(s,a);a.p.hp=a.p.max*.2;a.enemies[0].boss=true
          step(s,a,{},.01)
          return !!a.party[1].pledge&&(k===2?a.p.hp>a.p.max*.37:a.fury>3)
        }""",[hero,option])
        assert not errors,errors
        print(json.dumps(dict(hero=hero,option=option,passed=True)),flush=True)
    browser.close()
