"""Travessias, reforços e registro das escolhas da campanha."""
from pathlib import Path
import time, os, json, sys
from playwright.sync_api import sync_playwright
cases = int(sys.argv[1]) if len(sys.argv)>1 else 18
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
        page.evaluate("""([hero,realm,index])=>{
          const stage=(index%4===0)?35:12+index%21
          s=start(hero,'Piloto')
          s.n=realm*36+stage
          s.choices=Array(realm).fill(1)
          s.post=5
          migrateWorld(s)
          s.level=71;s.gear=16;s.armor=16;s.skills=[5,5,5,5,5,5]
          s.team=[index%6,9+index%4,14+index%4];s.met=s.team.slice();s.stories.fill(3)
          s.stance=index%3;s.style=index%2
          save();camp()
        }""",[hero,realm,trial])
        page.get_by_text('Sabotar os faróis' if trial%2 else 'Conduzir a caravana',exact=True).click()
        page.get_by_text('Partir para o posto 6',exact=True).click()
        if page.locator('#pause').count():page.locator('#pause .primary').click()
        page.locator('#pilot').click()
        page.wait_for_function('b.pilot===true')
        try:
            page.wait_for_function('!!b.crossing && b.wave>3',timeout=140000)
            if trial<3:
                import tempfile
                page.screenshot(path=str(Path(tempfile.gettempdir())/f'{width}cross.jpg'))
            page.wait_for_function("!!b.end",timeout=220000,polling=500)
            data=page.evaluate("""()=>({
                plan:b.plan,completed:s.paths[b.m.r][b.plan],status:b.end,seconds:b.elapsed,herbs:s.herb,
                saved:parse(localStorage.getItem(slot)).post===s.post,
                kingdom:b.m.land[0],className:classes[s.c][0],
                width:innerWidth
            })""")
            assert data['saved'] and not errors and data['plan']==trial%2 and data['completed']==int(data['status']=='won')
        except Exception as error:
            failed.append(trial)
            data={'status':'erro','errors':errors,'msg':str(error)[:250]}
        print(json.dumps({'run':trial,'elapsed':round(time.monotonic()-start),**data},ensure_ascii=False),flush=True)
        page.close()
    browser.close()
    assert not failed,failed
