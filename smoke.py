from pathlib import Path
import os, tempfile
screens=Path(os.getenv("SCREENS",tempfile.gettempdir()))
from playwright.sync_api import sync_playwright
with sync_playwright() as w:
 browser=w.chromium.launch(executable_path=os.getenv("CHROMIUM"),args=["--no-sandbox"])
 for mobile in [False,True]:
  page=browser.new_page(viewport={"width":390 if mobile else 1366,"height":844 if mobile else 768},has_touch=mobile,is_mobile=mobile)
  errors=[]
  page.on("pageerror",lambda e: errors.append(str(e)))
  page.on("console",lambda m: print(m.text) if m.type=="error" else None)
  page.set_default_timeout(2500)
  page.goto(Path(os.getenv("GAME","index.html")).resolve().as_uri())
  def shot(n):
   page.wait_for_timeout(150)
   page.screenshot(path=str(screens/(str(mobile)+n+".jpg")))
   assert page.evaluate("document.documentElement.scrollWidth<=innerWidth"),n
  def click(t):
   if mobile:page.get_by_text(t,exact=True).tap()
   else:page.get_by_text(t,exact=True).click()
  try:
   shot('title');click('Nova jornada');shot('class');click('Arcanista');click('Iniciar aventura');click('Pular abertura');click('Encontrar Lia e Bento')
   for i in range(2):page.get_by_text('Recrutar',exact=True).first.click()
   click('Jornada');shot('camp');click('Partir para o posto 1');click('Lutar')
   if mobile:
    pad=page.locator('#stick').bounding_box()
    page.mouse.move(pad['x']+52,pad['y']+52);page.mouse.down();page.mouse.move(pad['x']+94,pad['y']+52)
    page.wait_for_function('b.p.x>560');page.mouse.up()
    page.locator('#q').tap()
    page.wait_for_function('b.p.q>0')
   page.keyboard.down(' ');page.wait_for_timeout(1800);shot('fight')
   page.keyboard.up(' ');page.keyboard.press('Escape');click('Voltar ao acampamento')
   for tab in ['Talentos','Mercado','Casa','Crônicas','Opções','Grupo']:click(tab)
   page.get_by_text('Conversar',exact=True).first.click();click('Ouvir a história');click('Voltar')
   page.reload();click('Continuar • Nv. 1');assert page.evaluate('s.team.length===2 && s.stories[0]===1')
   click('Opções')
   with page.expect_download() as download:
    click('Exportar partida')
   page.on('dialog',lambda dialog:dialog.accept())
   page.locator('#file').set_input_files(download.value.path())
   page.wait_for_selector('.scene')
   assert page.evaluate('s.team.length===2')
   page.evaluate('s.gold=1000;s.bond[0]=20;s.herb=20;camp(4)')
   page.get_by_text('Comprar mobiliada',exact=False).click();click('Grupo');page.get_by_text('Conversar',exact=True).first.click()
   for i in range(2):click('Ouvir a história')
   for i in range(3):page.get_by_text('Encontro •',exact=False).click()
   click('Pedir em casamento');click('Entrar');click('Descansar');shot('house')
   assert page.evaluate('s.spouse===0&&s.feast===6')
   click('Ler na varanda');click('Voltar para casa')
   page.evaluate('s.n=215;s.lastPage=214;s.post=5;s.choices=[0,1,0,1,0];s.tracks=[216,216,216,216,216,215];s.where=5;s.reigns=[0,1,2,3,4];camp();play()')
   shot('royal');click('Enfrentar');page.wait_for_timeout(250);shot('final')
   page.evaluate("b.wave=b.maxWaves;b.enemies=[]")
   page.get_by_text('Apagar o farol',exact=False).click();click('Continuar');click('Voltar ao acampamento');click('Ver final')
   assert not errors
   print('OK',mobile)
  finally:
   print(errors)
   page.close()
