"""Missões urbanas, recompensa única, viagem e retomada no celular."""
from pathlib import Path
import os
from playwright.sync_api import sync_playwright

with sync_playwright() as w:
    browser=w.chromium.launch(executable_path=os.getenv("CHROMIUM"),args=['--no-sandbox','--enable-unsafe-swiftshader'])
    p=browser.new_page(viewport=dict(width=390,height=844),is_mobile=True,has_touch=True)
    errors=[]
    p.on("pageerror",lambda e:errors.append(str(e)))
    p.set_default_timeout(30000)
    p.goto(Path(os.getenv("GAME","index.html")).resolve().as_uri())
    def tap(label):
        p.get_by_text(label, exact=True).tap()
    def guide():
        p.locator('#route button').first.tap()
    tap("Nova jornada")
    p.evaluate("s=migrateWorld(start(0,'Sol'));camp()")
    tap("Entrar na cidade")
    assert p.evaluate("$('square').dataset.renderer==='three'")
    guide()
    tap('Aceitar missão')
    p.reload()
    tap('Ir à cidade')
    assert p.evaluate("city.q[0]===1")
    guide()
    tap('Voltar a Dora')
    p.wait_for_function("city.q[0]===9")
    assert p.evaluate("s.gold===105 && s.fortune.tokens===22")
    tap('Fechar')
    tap('Doca')
    tap('Salmar')
    assert p.evaluate("city.r===1")
    print("Entrega, save e barco OK",flush=True)
    # Exercita os outros pedidos em todos os reinos sem esperar a caminhada.
    p.evaluate("""()=>{
      s.reigns=[0,1,2,3,4]
      for(let r=0;r<6;r++){
        streets(r)
        const use=i=>{city.focus=city.places[i];cityUse()}
        for(let j=0;j<3;j++){
          if(city.q[j]===9)continue
          use(j);cityAccept(j)
          if(j===0)use(1)
          else for(let k=0;k<3;k++)use((j===1?7:10)+k)
          if(city.q[j]!==8)throw Error('objetivo '+j)
          use(j);use(j)
        }
      }
      if(!s.streets.flat().every(n=>n===9)||s.gold!==60+18*45||s.fortune.tokens!==56)throw Error('recompensa')
    }""")
    assert not errors,errors
    print('18 pedidos concluídos sem duplicação')
    browser.close()
