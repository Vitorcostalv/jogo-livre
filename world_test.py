from pathlib import Path
from playwright.sync_api import sync_playwright
import os, tempfile

with sync_playwright() as w:
    browser=w.chromium.launch(executable_path=os.getenv('CHROMIUM'),args=['--no-sandbox'])
    for width,height in [(1300,760),(390,844),(844,390)]:
        page=browser.new_page(viewport={'width':width,'height':height},has_touch=width<1000,is_mobile=width<1000)
        page.set_default_timeout(8000)
        errors=[]
        page.on('pageerror',lambda ex:errors.append(str(ex)))
        page.goto(Path(os.getenv("GAME","index.html")).resolve().as_uri())
        def shot(tag):
            page.wait_for_timeout(160)
            page.screenshot(path=str(Path(tempfile.gettempdir())/f'{width}{tag}.jpg'))
            assert page.evaluate('document.documentElement.scrollWidth<=innerWidth+1'),tag
        try:
            page.get_by_text('Ver abertura',exact=True).click()
            page.wait_for_function("tracks.surf?.currentTime>.1")
            shot('intro')
            page.get_by_text('Pular abertura',exact=True).click()
            page.wait_for_function("tracks.tide?.currentTime>.1")
            page.evaluate("""()=>{
               let old=start(0,'Legado')
               for(let k of ['bond','stories','dates','memories'])old[k]=old[k].slice(0,9)
               old.team=[0,1,2];old.met=[0,1,2];old.n=44;old.choices=[1];old.post=4
               s=parse(JSON.stringify(old));camp(7)
            }""")
            assert page.evaluate("s.where===1&&s.tracks.join(',')==='216,52,0,0,0,0'&&s.bond.length===24")
            shot('map')
            page.locator('.port').nth(3).click()
            page.get_by_text('Continuar campanha aqui',exact=True).click()
            assert page.evaluate("s.where===3&&s.post===0&&missionId(s)===108")
            page.get_by_text('Explorar',exact=True).click()
            page.wait_for_function('field?.left!==undefined')
            shot('field')
            box=page.locator('#field').bounding_box()
            page.mouse.click(box['x']+(803+645*.077)*box['width']/960,box['y']+(17+1015*.076)*box['height']/560)
            page.wait_for_function("field.focus?.type==='ruin'")
            page.get_by_text('Interagir',exact=True).click()
            shot('puzzle')
            for i in range(14):
                if page.evaluate('puzzle.done'):break
                page.get_by_text('Pedir pista',exact=True).click()
                page.locator('.lens.advice').click()
            assert page.evaluate('puzzle.done&&s.charm===3')
            page.get_by_text('Sair das ruínas',exact=True).click()
            page.evaluate("field.target={x:735,y:435}")
            page.wait_for_function("field.focus?.type==='npc'")
            page.get_by_text('Interagir',exact=True).click()
            assert page.evaluate('s.met.includes(10)&&s.team.length===3&&s.stories[10]===1')
            shot('juno')
            page.get_by_text('Voltar',exact=True).click()
            page.evaluate('dispatch(s,10,0);camp(8)')
            shot('orders')
            page.evaluate('for(let i=0;i<3;i++)finish(s);camp(7)')
            assert page.evaluate("s.orders.length===0&&s.alerts[0][0]===10&&s.herb===9")
            page.evaluate('explore(3);field.target={x:1470,y:980}')
            page.wait_for_function("field.focus?.id===10&&field.focus?.type==='chest'",timeout=14000)
            page.evaluate("interact();leaveField();travel(s,1);camp()")
            page.reload()
            page.wait_for_function('!!s')
            assert page.evaluate('s.post===4&&s.where===1&&s.relics[0]===10')
            page.get_by_text('Continuar • Nv.',exact=False).click()
            page.get_by_text('Casa',exact=True).click()
            page.wait_for_function('tracks.hearth?.currentTime>.1')
            page.evaluate('camp(2)')
            shot('art')
            page.evaluate('play()')
            page.wait_for_function('b.enemies.length>0')
            page.evaluate('b.lock=b.enemies[0];keys.r=true;keys.g=true')
            page.wait_for_function('b.artCd>0&&b.guardCd>0')
            shot('arena')
            assert not errors,errors
            print('ok',width,flush=True)
        finally:
            print(errors,flush=True)
            page.close()
    browser.close()
