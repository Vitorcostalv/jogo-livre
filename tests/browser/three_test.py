"""Retoma uma partida no quinto posto, com WebGL e com o modo de compatibilidade."""
import os
from pathlib import Path
from playwright.sync_api import sync_playwright

with sync_playwright() as w:
    for three in (True, False):
        flag = '--enable-unsafe-swiftshader' if three else '--disable-webgl'
        browser = w.chromium.launch(executable_path=os.getenv('CHROMIUM'), args=['--no-sandbox', flag])
        p = browser.new_page(viewport=dict(width=390, height=844), has_touch=True, is_mobile=True)
        errors = []
        p.on('pageerror', lambda e: errors.append(str(e)))
        p.goto(Path(os.getenv('GAME', 'index.html')).resolve().as_uri())
        p.get_by_text('Nova jornada', exact=True).tap()
        p.evaluate("s=migrateWorld(start(2,'Ana'));camp(1)")
        p.get_by_text('Recrutar os dois e partir', exact=True).tap()
        assert p.evaluate('s.team.join() === "0,1" && b.type === 0')
        p.get_by_text('Voltar ao acampamento', exact=True).tap()
        p.evaluate("s.post=4;s.tracks[0]=4;save();camp()")
        assert 'faltam 2' in p.locator('.compass').inner_text().lower()
        p.get_by_text('Partir para o posto 5', exact=True).tap()
        assert p.evaluate("($('world').dataset.renderer==='three')") == three
        if three:
            assert p.evaluate("""() => {
              const v=stage3D.project(440,270), u=stage3D.pick(v.x,v.y)
              return Math.hypot(u.x-440,u.y-270)<0.01
            }""")
        for task, button in [(4,'Ir ao posto 6 de 6'), (5,'Iniciar missão 2')]:
            assert p.evaluate('b.type') == task
            # Avança a simulação em passos fixos. O último quadro real cria a tela de resultado.
            assert p.evaluate("""() => {
                b.pilot=true
                for(let i=0;i<18000 && !b.end;i++){
                   const input={x:0,y:0}
                   assist(s,b,input)
                   step(s,b,input,1/60)
                }
                return b.end
            }""") == 'won'
            link=p.get_by_text(button,exact=True)
            link.wait_for()
            if task==4:
                link.tap()
        assert p.evaluate("s.n===1 && s.post===0 && s.tracks[0]===6")
        p.get_by_text('Acampamento',exact=True).tap()
        p.evaluate('explore(0)')
        p.wait_for_selector('#field')
        p.wait_for_timeout(450)
        assert p.evaluate("$('field').dataset.renderer==='three'")==three
        p.evaluate('field=null;s.house=true;inside()')
        p.wait_for_timeout(450)
        assert p.evaluate("$('field').dataset.renderer==='three'")==three
        assert not errors, errors
        print('OK', flag, flush=True)
        browser.close()
