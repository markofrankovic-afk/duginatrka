from playwright.sync_api import sync_playwright
import json,sys,time
lv=[(w,l) for w in range(8) for l in range(4)] if len(sys.argv)<2 else [tuple(map(int,a.split('-'))) for a in sys.argv[1:]]
out={}
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=swiftshader']);pg=b.new_page(viewport={'width':1180,'height':760})
    pg.route('**/fonts.g*/**',lambda r:r.abort());pg.goto('http://localhost:8771/index.html');pg.wait_for_timeout(1200)
    pg.add_script_tag(path='/home/claude/dt/test/planner.js')
    for w,l in lv:
        t0=time.time();r=pg.evaluate(f"__plan({w},{l})");rp=pg.evaluate(f"(t)=>__replay({w},{l},t)",r['tape'])
        out[f'{w}-{l}']=r['tape'];print(rp.get("div"));print(w,l,r["mode"],r['frames'],'hearts',r['hearts'],'| replay',rp['mode'],rp['frames'],rp['hearts'],'| %.0fs'%(time.time()-t0),flush=True)
    b.close()
json.dump(out,open('/home/claude/dt/test/recordings.json','w'))
