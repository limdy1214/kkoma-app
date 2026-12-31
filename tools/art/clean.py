# 배경을 지운 사진 둘레에 남은 뿌연 자국 지우기: python3 clean.py <미리보기.png> [쓰기]
import json,base64,io,sys
from PIL import Image
import numpy as np
from scipy import ndimage as nd
P='/home/user/kkoma-app/src/photos.js';s=open(P,encoding='utf8').read();i=s.index('const PHO={')+10;j,e=json.JSONDecoder().raw_decode(s[i:])
# 이름: (진하다고 볼 투명도, 남길 덩어리의 최소 크기 비율, 둘레 여유 칸)
K={'포도':(200,.2,1),'고양이':(215,.2,1),'🌶️':(215,.2,1),'로켓':(200,.2,1),'달걀프라이':(225,.2,1),'🌍':(225,.2,1),'곰돌이':(200,.1,1),'우리 집':(200,.1,1),'부엉이':(200,.2,1),'병아리':(200,.2,2),'펭귄':(200,.2,1)}
W=[]
for k,(t,m,g) in K.items():
    a=Image.open(io.BytesIO(base64.b64decode(j[k]))).convert('RGBA');x=np.array(a);al=x[...,3]
    S=al>t
    if k=='포도':
        c=x[...,:3].astype(int);S&=~((c.min(2)>105)&(c.max(2)-c.min(2)<60))   # 밝은 회색은 배경 자국
        S=nd.binary_opening(S,iterations=2)
    if k=='🌶️':
        c=x[...,:3].astype(int);S=(al>70)&((c[...,0]>c[...,1]+45)|(np.indices(al.shape)[0]<28))   # 빨간 고추와 꼭지만
    L,n=nd.label(S);z=nd.sum(S,L,range(1,n+1));keep=np.isin(L,[q+1 for q in range(n) if z[q]>=m*z.max()])
    M=nd.binary_dilation(nd.binary_fill_holes(keep) if k=='포도' else keep,iterations=g+1);soft=nd.gaussian_filter(M.astype(float),.8)
    y=x.copy();y[...,3]=np.minimum(al,(soft*255)).astype('uint8');y[y[...,3]<8]=0
    b=Image.fromarray(y);W.append((k,a,b));f=io.BytesIO();b.save(f,'WEBP',quality=86,method=6);j[k]=base64.b64encode(f.getvalue()).decode()
N=(len(W)+1)//2;im=Image.new('RGB',(224*N,224*4),'white')
for n,(k,a,b) in enumerate(W):
    X=n%N*224;Y=n//N*448
    im.paste((190,225,255),(X,Y,X+224,Y+448));im.paste(a,(X,Y),a);im.paste(b,(X,Y+224),b)
im.save(sys.argv[1])
if len(sys.argv)>2:open(P,'w',encoding='utf8').write(s[:i]+json.dumps(j,ensure_ascii=False,separators=(',',':'))+s[i+e:])
