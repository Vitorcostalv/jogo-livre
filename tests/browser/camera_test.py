"""Câmera em retrato, toque no inimigo, rotação de tela e memória do modo."""
from pathlib import Path
import os,tempfile
from playwright.sync_api import sync_playwright
with sync_playwright() as w:
    browser=w.chromium.launch(executable_path=os.getenv('CHROMIUM'),args=['--no-sandbox'])
    for width,height in [(390,844),(320,667),(412,915),(540,720),(360,800)]:
        page=browser.new_page(viewport=dict(width=width,height=height),has_touch=True,is_mobile=True)
        errors=[]
        page.on('pageerror',lambda e:errors.append(str(e)))
        page.set_default_timeout(12000)
        page.goto(Path(os.getenv("GAME","index.html")).resolve().as_uri())
        page.get_by_text('Nova jornada',exact=True).click()
        page.evaluate("""()=>{
          s=migrateWorld(start(4,'Ana'));s.n=2;s.tracks[0]=12
          s.met=s.team=[0,1,2]
          play(0)
        }""")
        page.wait_for_function('b.wave===1')
        page.evaluate("""()=>{
          b.enemies[0].x=b.p.x+60;b.enemies[0].y=b.p.y
          b.enemies[0].root=20
        }""")
        pos=page.evaluate("""()=>{
          const rect=$('world').getBoundingClientRect(),e=b.enemies[0]
          const hit=stage3D.project(e.x,e.y,30)
          return [rect.left+hit.x*rect.width/1080,rect.top+hit.y*rect.height/760]
        }""")
        page.touchscreen.tap(*pos)
        assert page.evaluate('b.lock===b.enemies[0]'),errors
        assert page.locator('#radar').is_visible()
        assert page.locator('.unit').count()==3
        assert page.evaluate("document.querySelector('.actions').getBoundingClientRect().bottom<=innerHeight+1 && $('zoom').getBoundingClientRect().top>0")
        page.screenshot(path=str(Path(tempfile.gettempdir())/f'{width}close.jpg'))
        page.locator('#zoom').tap()
        assert not page.locator('#radar').is_visible()
        assert page.evaluate("localStorage.getItem('mares-camera')==='wide'")
        page.locator('#zoom').tap()
        page.set_viewport_size(dict(width=height,height=width))
        page.wait_for_function("!$('world').style.transform")
        assert not page.locator('#squad').is_visible()
        page.set_viewport_size(dict(width=width,height=height))
        page.wait_for_function("!!$('world').style.transform")
        assert not errors,errors
        print('OK',width,flush=True)
        page.close()
    browser.close()
