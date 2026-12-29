from playwright.sync_api import sync_playwright
import base64,os,sys,time
from PIL import Image
import io
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--allow-file-access-from-files']);pg=b.new_page();pg.set_default_timeout(280000);pg.on('pageerror',lambda e:print('ERR',e));pg.goto('file://'+os.path.abspath('bake.html'));pg.evaluate("async()=>{const f=new FontFace('AN','url(anton.woff2)');await f.load();document.fonts.add(f)}")
    for n in sys.argv[1].split(','):
        t=time.time();w,h=pg.evaluate('n=>assa(n)',n);N={'enc_p':7,'mata_p':6,'rocha_p':6,'neve_p':6,'cume_p':6}.get(n,4) if n[-2:] in('_p','_l') else 1;tot=0;im=Image.new('RGB',(w,h),(255,0,255))
        for i in range(N):
            d=base64.b64decode(pg.evaluate('a=>peca(...a)',[0,i*h//N,w,h//N,{'riso':.62,'xilo':.6,'bord':.72,'enc_':.72,'mata':.72,'roch':.72,'neve':.72,'cume':.72,'ini_':.7,'logo':.9}[n[:4]]]).split(',')[1]);f=f'{n}{i}.webp';open(f,'wb').write(d);tot+=len(d);a=Image.open(io.BytesIO(d)).convert('RGBA');im.paste(a,(0,i*h//N),a)
        im.thumbnail((1000,1500));im.save('p_'+n+'.png');print(n,w,h,tot//1024,'KB',round(time.time()-t))
    b.close()
