"""Percurso contínuo no Chromium. O bot envia comandos na cadência real da tela."""
import os, time, json, sys
from pathlib import Path
from playwright.sync_api import sync_playwright

controller = """() => {
  const stats=window.stats={frames:0,won:0,lost:0,errors:0,cast:0,slow:0,saves:0,stalls:0}
  let next=0,lastFrame=performance.now(),arena=null
  function run(now) {
    if(active && b && !b.end){
      if(arena!==b){arena=b;lastFrame=now}
      stats.frames++
      if(now-lastFrame>150)stats.slow++
      lastFrame=now
      const p=b.p,t=near(p,b.enemies),node=b.nodes.find(n=>!n.open)
      const reach=Math.min(205,classes[s.c][3]*.78)
      const v=t&&dist(p,t)>reach+55?t:node&&![3,5].includes(b.type)?node:t
      let x=0,y=0
      if(v&&dist(p,v)>(v===node?36:reach)){x=v.x-p.x;y=v.y-p.y}
      const z=b.zones.find(a=>dist(p,a)<a.r+6)
      if(z){x=p.x-z.x||50;y=p.y-z.y||50}
      if(x||y){
        const a=Math.atan2(y,x)+Math.sin(b.elapsed*2)*.78
        x=Math.cos(a);y=Math.sin(a)
      }
      stick=[x,y]
      keys={' ':true,q:!!t,e:!!t,h:p.hp<p.max*.5,shift:!!z,r:!!t,g:!!z&&z.t<.35}
      if(t&&b.artCd<=0)stats.cast++
      if(!Number.isFinite(p.hp)||b.elapsed>360){stats.stalls++;camp();play()}
    }else if(now>next){
      next=now+350
      if(b?.end){
        if(b.end==='won'){
          stats.won++
          const check=parse(localStorage.getItem(slot))
          if(check.n!==s.n||check.post!==s.post)stats.errors++
          stats.saves++
        }else stats.lost++
        b=null;camp()
      }else if($('pause'))resume()
      else if(pendingCrown(s)){decree(stats.won%2)}
      else{
        if(s.n>=1&&s.team.length===2)recruit(s,2)
        for(let i of s.team)story(s,i)
        for(let k of [0,3,1,2,4,5])if(s.skills[k]<5){spend(s,k);break}
        for(let key of ['gear','armor'])buy(s,key)
        if(s.herb<8)buy(s,'herb')
        s.style=stats.won%2;s.stance=Math.floor(stats.won/3)%3
        if(stats.won&&stats.won%7===0)travel(s,(s.where+1)%5)
        save();play()
      }
    }
    requestAnimationFrame(run)
  }
  requestAnimationFrame(run)
}"""
with sync_playwright() as w:
    browser=w.chromium.launch(executable_path=os.getenv('CHROMIUM'),args=['--no-sandbox'])
    page=browser.new_page(viewport={'width':1160,'height':720})
    errors=[]
    page.on('pageerror',lambda e: errors.append(str(e)))
    page.goto(Path(os.getenv('GAME','index.html')).resolve().as_uri())
    page.get_by_text('Nova jornada',exact=True).click()
    page.evaluate("s=migrateWorld(start(2,'Navegante'));recruit(s,0);recruit(s,1);camp()")
    page.evaluate(controller)
    start=time.monotonic()
    duration=float(sys.argv[1]) if len(sys.argv)>1 else 120
    frames=0
    while time.monotonic()-start<duration:
        page.wait_for_timeout(15000)
        data=page.evaluate("()=>({...stats,world:s.time,realm:s.where,n:s.n,post:s.post,heap:performance.memory?.usedJSHeapSize,active})")
        data.update(wall=round(time.monotonic()-start),errorsJS=errors)
        print(json.dumps(data),flush=True)
        assert not errors and not data['errors'] and data['frames']>frames,data
        frames=data['frames']
    browser.close()
