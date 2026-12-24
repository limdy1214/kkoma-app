import json,sys,os,time
import numpy as np,onnxruntime as ort
from PIL import Image,ImageOps
from scipy import ndimage as nd
M=json.load(open('cand.json'));T=json.load(open('cand2.json'));mdl=sys.argv[1];sh,n=int(sys.argv[2]),int(sys.argv[3]);only=sys.argv[4].split(',') if len(sys.argv)>4 else None
so=ort.SessionOptions();so.intra_op_num_threads=1 if n>1 else 3;S=ort.InferenceSession(mdl+'.onnx',so);out='cut_'+mdl;os.makedirs(out,exist_ok=True)
def matte(im):
    x=np.asarray(im.resize((1024,1024),Image.BILINEAR),np.float32)/255
    x=(x-[.485,.456,.406])/[.229,.224,.225] if mdl=='birefnet' else (x-.5)
    y=S.run(None,{S.get_inputs()[0].name:x.transpose(2,0,1)[None].astype(np.float32)})[0].squeeze()
    if mdl=='birefnet':y=1/(1+np.exp(-y))
    else:y=(y-y.min())/(y.max()-y.min()+1e-6)
    return np.asarray(Image.fromarray((y*255).astype(np.uint8)).resize(im.size,Image.BILINEAR))
L=[l.split() for l in open('pick.txt') if l.strip()]
for i,p in enumerate(L):
    k=p[0].replace('_',' ').replace('우리집','우리 집')
    if i%n!=sh or only and k not in only:continue
    ref=' '.join(p[1:]);src=ref.split(':')[0];idx=int(src[1:].split()[0]);opt=p[2:] if ':' not in ref else ref.split(':',1)[1].split()
    key=k
    if ':' in p[1]:
        r=ref.split(':',1)[1];key='우리 집' if r.startswith('우리 집') else r.split()[0]
        opt=r[len(key):].split()
    D=M if src[0]=='M' else T
    e=D[key][idx];im=ImageOps.exif_transpose(Image.open(f'raw/{e[0]}.jpg')).convert('RGB');w,h=im.size;b=None
    fn=f"{out}/{i:03d}"
    box=[o for o in opt if o.startswith('box=')]
    if box:x0,y0,x1,y1=map(float,box[0][4:].split(','));im=im.crop((int(x0*w),int(y0*h),int(x1*w),int(y1*h)))
    elif e[7] and 'tile' not in opt and 'circle' not in opt:
        x0,y0,x1,y1=e[7] if False else e[7];m=.07
        # bbox 순서: M=[x0,y0,x1,y1] / T=[x0,y0,x1,y1]
        im=im.crop((max(0,int((x0-m)*w)),max(0,int((y0-m)*h)),min(w,int((x1+m)*w)),min(h,int((y1+m)*h))))
    if 'tile' in opt:
        s=min(im.size);im=ImageOps.fit(im,(s,s));a=np.zeros((s,s),np.uint8);from PIL import ImageDraw
        q=Image.new('L',(s,s),0);ImageDraw.Draw(q).rounded_rectangle((0,0,s-1,s-1),s//7,fill=255);im.putalpha(q)
    else:
        if 'circle' in opt:
            g=np.asarray(im.convert('L')).astype(float);t=g>max(40,g.max()*.3);lb,c=nd.label(t);sz=nd.sum(t,lb,range(1,c+1));j=int(np.argmax(sz))+1;ys,xs=np.where(lb==j);cx,cy=(xs.min()+xs.max())/2,(ys.min()+ys.max())/2;r=max(xs.max()-xs.min(),ys.max()-ys.min())/2*(.97 if '해님' in k else .94)
            Y,X=np.mgrid[:g.shape[0],:g.shape[1]];a=np.clip(r-np.hypot(X-cx,Y-cy)+.5,0,1)*255
        else:
            t0=time.time();a=matte(im).astype(float);lb,c=nd.label(a>90)
            if c>1:
                sz=nd.sum(a>90,lb,range(1,c+1));bad=[j+1 for j,z in enumerate(sz) if z<sz.max()*(.999 if 'one' in opt else .05)]
                big=~np.isin(lb,bad)|(lb==0);keep=nd.binary_dilation(np.isin(lb,[j+1 for j in range(c) if j+1 not in bad]),iterations=6);a=a*keep
            print(k,round(time.time()-t0,1),flush=True)
        a=a.astype(np.uint8);im.putalpha(Image.fromarray(a));ys,xs=np.where(a>40);
        if len(xs)==0:print('빈 그림',k);continue
        im=im.crop((xs.min(),ys.min(),xs.max()+1,ys.max()+1))
    im=ImageOps.contain(im,(400,400),Image.LANCZOS);c=Image.new('RGBA',(400,400));c.paste(im,((400-im.width)//2,(400-im.height)//2));er=[o for o in opt if o.startswith('erase=')]
    if er:
        x0,y0,x1,y1=[int(float(v)*400) for v in er[0][6:].split(',')];c.paste((0,0,0,0),(x0,y0,x1,y1))
    c.save(fn+'.png')
    json.dump({'k':k,'id':e[0],'a':e[3],'u':e[4],'t':e[5]},open(fn+'.json','w'),ensure_ascii=False)
