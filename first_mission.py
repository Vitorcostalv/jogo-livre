"""Percorre a primeira missão usando só os controles visíveis, sem alterar o save."""
from pathlib import Path
import os,time,json,sys
from playwright.sync_api import sync_playwright
with sync_playwright() as w:
    browser=w.chromium.launch(executable_path=os.getenv('CHROMIUM'),args=['--no-sandbox'])
    for trial,hero in enumerate(['Arcanista','Sentinela','Patrulheira','Duelista','Oráculo','Druida','Bárbaro','Bruxa','Lanceiro'][:int(sys.argv[1]) if len(sys.argv)>1 else 1]):
        if trial<int(os.getenv('FROM_CLASS','0')):continue
        p=browser.new_page(viewport=dict(width=390,height=844),has_touch=True,is_mobile=True)
        p.set_default_timeout(12000)
        errors=[]
        p.on('pageerror',lambda e:errors.append(str(e)))
        p.goto(Path(os.getenv("GAME","index.html")).resolve().as_uri())
        start=time.monotonic()
        def tap(t):
            p.get_by_text(t,exact=True).first.tap()
        tap('Nova jornada')
        p.locator('button.pick',has_text=hero).tap()
        p.locator('#name').fill('Viajante')
        tap('Iniciar aventura')
        if trial:tap('Pular abertura')
        p.get_by_text('Encontrar Lia e Bento',exact=True).wait_for(timeout=45000)
        tap('Encontrar Lia e Bento')
        tap('Recrutar')
        tap('Recrutar')
        tap('Roleta')
        for roll in range(4):
            tap('Girar • 5 fichas')
            p.locator('#reward .primary').tap()
        tap('Ordens')
        tap('Marchar com até 3 ervas')
        tap('Lutar')
        p.wait_for_function('!!b.end',timeout=400000,polling=500)
        state=p.evaluate("""()=>({status:b.end,posts:s.tracks[0],tokens:s.fortune.tokens,rolls:s.fortune.rolls,team:s.team,used:b.march.used})""")
        print(json.dumps(dict(hero=hero,seconds=round(time.monotonic()-start),errors=errors,**state),ensure_ascii=False),flush=True)
        assert not errors and state['rolls']==4 and state['team']==[0,1]
        assert state['status']=='won' and state['posts']==6 and state['tokens']==10
        p.reload()
        p.get_by_text('Continuar • Nv.',exact=False).tap()
        assert p.evaluate("s.n===1&&s.post===0&&s.fortune.tokens===10")
        p.close()
    browser.close()
