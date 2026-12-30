import os
from playwright.sync_api import sync_playwright
from pathlib import Path
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH'))
 p=b.new_page(offline=True)
 p.add_init_script('''window.ports = new Map(['A','B'].map(id=>[id,{id,name:id}]));
 Object.defineProperty(navigator,'requestMIDIAccess',{value:async()=>({inputs:ports})});
 window.midiSend=(id,s,n,v)=>ports.get(id).onmidimessage({data:new Uint8Array([s,n,v])});''')
 p.goto(Path('../../sonnet/LAB-PS6.html').resolve().as_uri())
 p.click('#power');p.wait_for_function('!!port')
 p.select_option('#midi','A')
 for code in ["midiSend('B',144,62,90);midiSend('A',144,67,100)","midiSend('A',144,67,0)","midiSend('A',144,69,127)","midiSend('A',128,69,20)","midiSend('A',144,70,100)","midiSend('A',176,123,0)"]:
  p.evaluate(code);p.wait_for_timeout(170);print(code,p.evaluate('sounding'))
 b.close()
