import json,numpy as np,os
from PIL import Image
R='/tmp/claude-0/assets/fairy/_PNG/3/';O='/home/claude/dt/a/';K=0.75
def tone(im):
    a=np.asarray(im).astype(float);rgb=a[...,:3]/255
    rgb=rgb**0.78;rgb=rgb*0.9+np.array([0.86,0.80,1.0])*0.1;rgb=np.clip(rgb*1.04,0,1)
    a[...,:3]=rgb*255;return Image.fromarray(a.astype('uint8'),im.mode)
def seam(im):
    a=np.asarray(im).astype(int);return float(np.abs(a[:,0,:]-a[:,-1,:])[:,:3].mean())
m={'layers':[]};tot=0
def save(im,n,q=82):
    global tot;im.save(O+n,'WEBP',quality=q,method=6);tot+=os.path.getsize(O+n)
s=tone(Image.open(R+'7.png').convert('RGB')).resize((1440,810),Image.LANCZOS);save(s,'w8_sky.webp',80);m['sky']='w8_sky.webp'
for i,(f,par) in enumerate([('6.png',.04),('5.png',.1),('4.png',.18),('3.png',.32),('2.png',.52)]):
    im=Image.open(R+f).convert('RGBA');x0,y0,x1,y1=im.getbbox();c=tone(im.crop((0,y0,1920,y1)));sm=seam(c)>5
    c=c.resize((1440,max(1,round((y1-y0)*K))),Image.LANCZOS);n=f'w8_l{i}.webp';save(c,n)
    m['layers'].append({'src':n,'y':y0/1080,'h':(y1-y0)/1080,'par':par,'mir':sm,'top0':y0<5})
im=Image.open(R+'1.png').convert('RGBA');x0,y0,x1,y1=im.getbbox();c=im.crop((0,y0,1920,y1));a=np.asarray(c)
cov=(a[:,:,3]>128).mean(axis=1);surf=int(np.argmax(cov>.6))
bot=a[-12:];op=bot[:,:,3]>200;col=bot[:,:,:3][op].mean(axis=0);mid=a[int(a.shape[0]*.6):];op2=mid[:,:,3]>200;col2=mid[:,:,:3][op2].mean(axis=0)
sm=seam(c)>5;c=c.resize((1440,round((y1-y0)*K)),Image.LANCZOS);save(c,'w8_g.webp',85)
m['ground']={'src':'w8_g.webp','h':(y1-y0)/1080,'surf':surf/1080,'fill':'#%02x%02x%02x'%tuple(int(v) for v in col),'dark':'#%02x%02x%02x'%tuple(int(v*.75) for v in col2),'mir':sm}
ci=tone(Image.open(R+'background.png').convert('RGB')).resize((960,540),Image.LANCZOS);save(ci,'w8_map.webp',78)
a=np.asarray(ci).astype(float);l=(a*[.3,.59,.11]).sum(axis=2,keepdims=True);gry=l*.72+np.array([62,64,74]);save(Image.fromarray(gry.clip(0,255).astype('uint8')),'w8_mapg.webp',78)
m['map']='w8_map.webp';m['mapg']='w8_mapg.webp'
meta=json.load(open(O+'meta.json'));meta['w8']=m;json.dump(meta,open(O+'meta.json','w'),indent=0)
print(tot//1024,'KB',m['ground'],[ (l['src'],l['mir']) for l in m['layers']])
ci.save('/tmp/claude-0/dts/w8prev.png')
