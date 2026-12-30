from playwright.sync_api import sync_playwright
from pathlib import Path
import os
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH'))
 print(b.version)
 for fallback in [False,True]:
  context=b.new_context(viewport={'width':1440,'height':900},has_touch=True,offline=True)
  pg=context.new_page()
  pg.set_default_timeout(5000)
  pg.on('pageerror',lambda e: print('ERROR',e))
  if fallback:pg.add_init_script("Object.defineProperty(AudioContext.prototype,'audioWorklet',{get(){return undefined}})")
  pg.add_init_script("""window.dev=[0,1].map(n=>({name:'Port'+n,id:''+n,state:'connected'}));window.ma={inputs:new Map(dev.map(d=>[d.id,d]))};Object.defineProperty(navigator,'requestMIDIAccess',{value:async()=>ma});window.fire=(i,...data)=>dev[i].onmidimessage({data,target:dev[i],currentTarget:dev[i]})""")
  pg.goto(Path(os.environ.get('OPUS','../../opus/LAB-PS6.html')).resolve().as_uri())
  ev=pg.evaluate
  def show(s,t=220):
   pg.wait_for_timeout(t)
   print(s,ev('({src:[...src.keys()],latest:last.nt,lv:last.lv.map(x=>+x.toFixed(5)),peak:last.pk})'))
  def instrument():
   pg.wait_for_function("node && ctx.state==='running'")
   ev('''()=>{window.last={};const obj=node.keep||node.port,key=node.keep?'onaudioprocess':'onmessage',old=obj[key];obj[key]=function(event){old.call(obj,event);window.last=stat}}''')
   pg.wait_for_function('window.last.lv')
  pg.keyboard.down('a');instrument()
  print(ev('({node:node.keep?.constructor.name||node.constructor.name,sr:ctx.sampleRate,k:Object.keys(keyEl).length,d:document.querySelectorAll(".dial").length})'))
  show('key',500);pg.keyboard.up('a');pg.click('#panic');show('panic')
  if fallback:context.close();continue
  pg.locator('#slots .p').nth(2).click()
  for k in 'adg':pg.keyboard.down(k)
  pg.click('[data-t="hold"] .b')
  for k in 'adg':pg.keyboard.up(k)
  show('hold')
  pg.click('[data-t="hold"] .b');show('hold off',850)
  pg.locator('#slots .p').nth(5).click()
  pos=pg.locator('[data-k=cut] .dial').bounding_box();x,y=pos['x']+30,pos['y']+30
  for shift in [False,True]:
   if shift:pg.keyboard.down('Shift')
   old=ev('val.cut')
   pg.mouse.move(x,y);pg.mouse.down();pg.mouse.move(x,y-18,steps=6);pg.mouse.up()
   print('shift',shift,old,ev('val.cut'))
   if shift:pg.keyboard.up('Shift')
  pg.click('#write');pg.fill('#dInput','TEST VEF');pg.locator('#slots .p').nth(2).click()
  pg.reload();pg.click('#bankU');pg.locator('#slots .p').nth(2).click();instrument()
  print('stored',ev('[patchName,val.cut,val.fx]'))
  client=context.new_cdp_session(pg);pts=[]
  for i,n in enumerate([48,52,55]):
   box=pg.locator('[data-n="%s"]'%n).bounding_box()
   pts.append(dict(x=box['x']+20,y=box['y']+box['height']*.85,id=i+1))
   client.send('Input.dispatchTouchEvent',dict(type='touchStart',touchPoints=pts))
  show('touch',450)
  client.send('Input.dispatchTouchEvent',dict(type='touchEnd',touchPoints=[]))
  show('touch off');pg.click('#panic')
  pg.keyboard.down('a');ev("window.dispatchEvent(new Event('blur'))");show('blur');pg.keyboard.up('a')
  pg.click('#midiBtn');pg.select_option('#midiSel','*')
  ev('fire(0,192,2);fire(0,144,60,90);fire(0,176,1,100);fire(0,224,0,96);fire(0,176,64,127);fire(0,144,60,0)')
  show('pedal');print('midi status',ev('[patchName,mod,bend]'))
  ev('fire(0,176,64,0)');show('pedal release',800);pg.click('#panic')
  pg.keyboard.down('a');ev('fire(0,144,69,100);fire(0,145,64,127)');show('before CC')
  ev('fire(0,176,123,0)');show('CC123',880)
  pg.keyboard.up('a');pg.click('#panic')
  ev('fire(0,144,67,100);fire(1,144,67,100)');show('ports both')
  ev('fire(1,128,67,0)');show('release second',850);ev('fire(0,128,67,0)')
  ev('fire(0,176,64,127)');pg.keyboard.down('a');pg.wait_for_timeout(120);pg.keyboard.up('a');show('MIDI pedal + keyboard',900)
  ev('fire(0,176,64,0)');pg.click('#panic')
  pg.select_option('#midiSel','1');print('bind',ev('dev.map(d=>!!d.onmidimessage)'))
  ev('fire(1,144,69,90);dev[1].state="disconnected";ma.onstatechange()');show('disconnect')
  pg.click('#power');pg.wait_for_timeout(250);print('off',ev('ctx.state'));pg.keyboard.down('d');pg.wait_for_timeout(200)
  pg.keyboard.up('d');pg.click('#power');show('power-on after tap when off',55)
  context.close()
 b.close()
