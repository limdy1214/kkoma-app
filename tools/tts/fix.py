"""녹음: rec.py <조각> <전체조각>  — 이미 만든 말은 건너뛰어요"""
from lib import *;import json,sys,difflib,unicodedata,re,os,hashlib,subprocess,soundfile as sf
VO={'a':(1,.97),'b':(0,1.1),'c':(9,1.02),'d':(5,1.0),'e':(5,1.17)}
C=json.load(open('corpus.json'));me,al=int(sys.argv[1]),int(sys.argv[2]);only=sys.argv[3] if len(sys.argv)>3 else 'abcd'
from ko import sino,cnt,N1,N10
nat=lambda n:N10[n//10]+N1[n%10] if 0<n<100 else sino(n)
n=lambda s:unicodedata.normalize('NFD',re.sub(r'[^가-힣]','',s))
t=tts(1);r=asr(1)
def trim(a,sr):
    w=int(sr*.01);e=np.array([np.sqrt((a[i:i+w]**2).mean()) for i in range(0,len(a)-w,w)]);on=np.where(e>max(.002,e.max()*.01))[0]
    if not len(on):return a
    return a[max(0,on[0]*w-int(sr*.05)):min(len(a),(on[-1]+1)*w+int(sr*.06))]
def fit(k,a,sr):
    h=hear(r,a,sr);s=max(difflib.SequenceMatcher(None,n(k),n(re.sub(r'\d+',lambda m:f(int(m[0][:4])) if len(m[0])<4 else '',h))).ratio() for f in (sino,cnt,nat));d=len(a)/sr;L=len(re.sub('[ ,]','',k))
    if d>1.0+L*.32 or d<.1+L*.085:s-=.3
    return s

import glob
L={}
for f in glob.glob('clips/e.*.log'):
    for l in open(f):
        z=json.loads(l);L[z[3]]=z
K={x['k']:x for x in C};Q=sorted(k for k in L if k in K and L[k][0]<.65);print(len(Q));up=0;log=open(f'clips/e.fix{me}.log','a');t0=time.time()
for i,k in enumerate(Q):
    if i%al!=me or time.time()-t0>95:continue
    x=K[k];best=(L[k][0],None)
    for tr in range(8):
        tx=x['t'] if re.search(r'[.!?~]$',x['t']) else x['t']+['.','!'][tr%2]
        a,sr=gen(t,tx,5,speed=[1.05,1.0,1.1,.95][tr//2],steps=16);a=trim(a,sr);q=fit(k,a,sr)
        if q>best[0]:best=(q,a)
        if q>=.85:break
    q,a=best
    if a is None:continue
    up+=1;a=a*min(.09/max(1e-4,float(np.sqrt((a**2).mean()))),.95/max(1e-4,float(np.abs(a).max())));f=int(sr*.006);a[:f]*=np.linspace(0,1,f);a[-f*3:]*=np.linspace(1,0,f*3)
    o=f"clips/e/{hashlib.sha1(k.encode()).hexdigest()[:16]}.ogg";tmp=o+'.tmp.ogg';subprocess.run(['ffmpeg','-y','-loglevel','error','-f','f32le','-ar',str(sr),'-ac','1','-i','-','-ar','24000','-c:a','libopus','-b:a','20k','-application','voip',tmp],input=a.astype('<f4').tobytes(),check=True);os.replace(tmp,o)
    log.write(json.dumps([round(q,2),9,round(len(a)/sr,2),k],ensure_ascii=False)+'\n');log.flush()
print('나아짐',up)
