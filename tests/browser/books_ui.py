"""Livros por ouro e por conquista, títulos, combate e migração."""
from pathlib import Path
import os,tempfile
from playwright.sync_api import sync_playwright
with sync_playwright() as w:
    browser=w.chromium.launch(executable_path=os.getenv("CHROMIUM"),args=["--no-sandbox"])
    for width,height in [(1366,768),(390,844),(844,390),(320,667)]:
        p=browser.new_page(viewport=dict(width=width,height=height),has_touch=width<900,is_mobile=width<900)
        errors=[]
        p.on('pageerror',lambda e:errors.append(str(e)))
        p.set_default_timeout(5000)
        p.goto(Path(os.getenv("GAME","index.html")).resolve().as_uri())
        def click(t):
            p.get_by_text(t,exact=True).first.click()
        def shot(name):
            p.screenshot(path=str(Path(tempfile.gettempdir())/f'{width}{name}.jpg'))
            assert p.evaluate('document.documentElement.scrollWidth<=innerWidth+1'),name
        click('Nova jornada')
        click('Iniciar aventura')
        click('Pular abertura')
        click('Encontrar Lia e Bento')
        click('Livros')
        shot('volumes')
        click('Ir à loja • 45 ouro')
        click('Comprar e aprender • 45 ouro')
        click('Equipar em F')
        assert p.evaluate("s.gold===15&&s.library.book===0")
        p.locator('nav button',has_text='Conquistas').click()
        p.locator('#feat7 button').click()
        assert p.evaluate('s.library.title===7')
        p.reload()
        click('Continuar • Nv. 1')
        assert p.evaluate('s.library.book===0&&s.library.title===7')
        click('Partir para o posto 1')
        click('Lutar')
        p.wait_for_function('b.wave===1')
        shot('tome')
        assert p.evaluate("""()=>Array.from(document.querySelectorAll('.actions button')).every(el=>{
            const a=el.getBoundingClientRect()
            return a.right<=innerWidth+1&&a.left>=-1&&a.bottom<=innerHeight+1&&a.top>=0
        })""")
        if width<900:p.locator('#spell').tap()
        else:p.keyboard.press('f')
        p.wait_for_function('b.bookCd>0')
        assert p.evaluate('b.bookCd<=11.91&&b.artCd<=0&&s.library.casts===1')
        p.keyboard.down('r')
        p.wait_for_function('b.artCd>0')
        p.keyboard.up('r')
        p.keyboard.press('Escape')
        click('Voltar ao acampamento')
        p.evaluate("""()=>{
         delete s.library;s.hunts=[1];s.amulets=[0,1,2]
         s=parse(JSON.stringify(s));camp(14)
        }""")
        assert p.evaluate("s.library.owned.includes(13)&&s.library.owned.includes(14)&&s.library.title===-1")
        shot('badges')
        assert not errors,errors
        print(width,'OK',flush=True)
        p.close()
    browser.close()
