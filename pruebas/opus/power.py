from playwright.sync_api import sync_playwright
from pathlib import Path
import os
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH'))
 for fallback in [False,True]:
  context=b.new_context(viewport={'width':1440,'height':900},offline=True)
  pg=context.new_page()
  if fallback:pg.add_init_script("Object.defineProperty(AudioContext.prototype,'audioWorklet',{get(){return undefined}})")
  pg.goto(Path(os.environ.get('OPUS','../../opus/LAB-PS6.html')).resolve().as_uri())
  pg.locator('#slots .p').nth(2).click()
  pg.wait_for_function("node && ctx.state==='running'")
  pg.evaluate('''()=>{window.tr=[];const obj=node.keep||node.port,key=node.keep?'onaudioprocess':'onmessage',old=obj[key];obj[key]=function(event){old.call(obj,event);window.tr.push({...stat})}}''')
  pg.wait_for_timeout(500)
  for tap in [False,True,True,True,False]:
   pg.click('#power');pg.wait_for_function("ctx.state==='suspended'");pg.wait_for_timeout(120)
   if tap:pg.keyboard.press('d',delay=120)
   pg.wait_for_timeout(100)
   print('fallback',fallback,'tap',tap,pg.evaluate('tr=[]; [powered,ctx.state,src.size]'))
   pg.click('#power');pg.wait_for_timeout(450)
   print(pg.evaluate('[Math.max(...tr.map(x=>x.pk)),Math.max(...tr.flatMap(x=>x.lv)),tr.length]'))
  context.close()
 b.close()
