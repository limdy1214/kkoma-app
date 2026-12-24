# 오려 낸 사진 → src/photos.js (224px webp) + 사진 출처
import glob,json,base64,io,colorsys
from PIL import Image
import numpy as np
TILE=['해님','구름','무지개','산','🌊','🗺️'];SKIP=[]
o={};cr=[];G=[];SY=[];n=0
for f in sorted(glob.glob('cut_isnet/*.json')):
    m=json.load(open(f));k=m['k']
    if k in SKIP:continue
    im=Image.open(f[:-4]+'png').resize((224,224),Image.LANCZOS);
    if k=='포도': # 짙은 남색 포도를 보라색 쪽으로
        A=im.getchannel('A');h,q,v=im.convert('RGB').convert('HSV').split();H=np.asarray(h).astype(int);Q=np.asarray(q).astype(int);V=np.asarray(v).astype(int)
        im=Image.merge('HSV',[Image.fromarray(np.full_like(H,198).astype(np.uint8)),Image.fromarray(np.clip(Q*1.1+70,0,255).astype(np.uint8)),Image.fromarray(np.clip(V*1.25,0,255).astype(np.uint8))]).convert('RGB');im.putalpha(A)
    b=io.BytesIO();im.save(b,'WEBP',quality=80,method=6,alpha_quality=80);n+=len(b.getvalue());o[k]=base64.b64encode(b.getvalue()).decode();cr.append([k,m['a'],m['u'],m['t']])
    a=np.asarray(im).astype(int);al=a[...,3]>128;c=a[...,:3];sat=(c.max(-1)-c.min(-1))[al].mean();r=a[:,::-1];ra=al[:,::-1];un=al|ra;df=((al!=ra)|(abs(c-r[...,:3]).sum(-1)>150))&un
    if sat<55:G.append(k)
    if df.sum()/un.sum()<.3:SY.append(k)
print(len(o),n,'회색',G,'좌우같음',SY)
open('/home/user/kkoma-app/src/photos.js','w').write('/* 실제 사진 (Open Images · CC BY 2.0, 배경을 지우고 크기를 줄임). 글쓴이는 PHOC */\nconst PHO='+json.dumps(o,ensure_ascii=False)+';\nconst PHOT='+json.dumps(TILE,ensure_ascii=False)+',PHOG='+json.dumps(G,ensure_ascii=False)+',PHOS='+json.dumps(SY,ensure_ascii=False)+';\nconst PHOC='+json.dumps(cr,ensure_ascii=False)+';\n')
