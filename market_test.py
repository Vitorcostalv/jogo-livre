"""Compras, giros e persistência pelo navegador, em três formatos de tela."""
from pathlib import Path
import os, tempfile
from playwright.sync_api import sync_playwright

with sync_playwright() as w:
    browser=w.chromium.launch(executable_path=os.getenv('CHROMIUM'),args=['--no-sandbox'])
    for width,height in [(1366,768),(390,844),(844,390)]:
        p=browser.new_page(viewport=dict(width=width,height=height),has_touch=width<900,is_mobile=width<900)
        p.set_default_timeout(9000)
        errors=[]
        p.on('pageerror',lambda e:errors.append(str(e)))
        p.goto(Path(os.getenv("GAME","index.html")).resolve().as_uri())
        def click(t):
            p.get_by_text(t,exact=True).first.click()
        def snap(t):
            p.screenshot(path=str(Path(tempfile.gettempdir())/f'{width}{t}.jpg'))
            assert p.evaluate('document.documentElement.scrollWidth<=innerWidth+1'),t
        try:
            click('Nova jornada')
            p.evaluate("s=migrateWorld(start(1,'Sorte'));s.gold=2000;camp()")
            click('Roleta')
            snap('wheel')
            assert p.locator('.chance b').all_inner_texts()==['15%','15%','25%','25%','20%']
            click('Girar • 5 fichas')
            p.evaluate('spin();spin()')
            p.wait_for_selector('#reward')
            snap('prize')
            assert p.evaluate("s.fortune.rolls===1&&parse(localStorage.getItem(slot)).fortune.tokens===15")
            p.locator('#reward .primary').click()
            p.emulate_media(reduced_motion='reduce')
            for i in range(3):
                click('Girar • 5 fichas')
                p.locator('#reward .primary').click()
            assert p.evaluate('s.fortune.tokens===0 && s.fortune.log.some(([k])=>k<3)')
            assert p.get_by_text('Girar • 5 fichas',exact=True).is_disabled()
            p.reload()
            p.evaluate('s=parse(localStorage.getItem(slot));explore(0)')
            for kind in [0,1]:
                p.wait_for_function('field?.left!==undefined')
                p.evaluate("kind=>field.target=field.places.find(a=>a.type==='vendor'&&a.id===kind)",kind)
                p.wait_for_function("field.focus?.type==='vendor'")
                snap('vendor'+str(kind))
                click('Interagir')
                snap('store'+str(kind))
                p.locator('.stack button').nth(2).click()
                assert p.locator('.stack button').nth(2).is_disabled()
                if kind==0:
                    p.locator('button',has_text='Vento rubro × 1').click()
                    assert p.evaluate('s.potion===1')
                click('Voltar ao campo')
            assert p.evaluate("parse(localStorage.getItem(slot)).fortune.tokens===5")
            p.evaluate("field.target=field.places.find(a=>a.type==='hunt')")
            p.wait_for_function("field.focus?.type==='hunt'")
            click('Interagir')
            snap('beast')
            click('Iniciar caçada')
            p.wait_for_function('b.wave===1')
            assert p.evaluate('b.fury>0 && s.stock[1]===0 && s.potion===-1')
            snap('monsters')
            p.evaluate("""()=>{
              active=false;s.fortune.tokens=1000
              while(drawPrize(s)){}
              camp(11)
            }""")
            snap('collection')
            click('Equipar em R')
            click('Equipar')
            click('Equipar')
            assert p.get_by_text('Equipar',exact=True).first.is_disabled()
            assert p.evaluate("parse(localStorage.getItem(slot)).fortune.equipped.length===2&&s.fortune.magic===0")
            assert p.locator('.loot').count()==18
            assert p.locator('.located').count()==1
            snap('equipped')
            click('Jornada')
            assert p.locator('.loadout').count()==3
            p.locator('.loadout').last.click()
            assert p.locator('.located .loot').get_attribute('data-treasure')=='1'
            click('Roleta das Marés')
            assert p.get_by_text('Coleção completa',exact=True).is_disabled()
            assert not errors,errors
            print(width,'OK',flush=True)
        finally:
            if errors: print(errors[:3],flush=True)
            p.close()
    browser.close()
