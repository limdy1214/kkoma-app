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
for v in only:
    os.makedirs(f'clips/{v}',exist_ok=True);log=open(f'clips/{v}.{me}.log','a')
    for i,x in enumerate(C):
        if i%al!=me:continue
        k=x['k'];o=f"clips/{v}/{hashlib.sha1(k.encode()).hexdigest()[:16]}.ogg"
        if os.path.exists(o):continue
        best=None
        for tr in range(4):
            a,sr=gen(t,x['t'] if re.search(r'[.!?~]$',x['t']) else x['t']+'.',VO[v][0],speed=VO[v][1],steps=16 if v=='e' else 10);a=trim(a,sr);s=fit(k,a,sr)
            if best is None or s>best[0]:best=(s,a)
            if s>=(.72 if len(k)>4 else .85):break
        s,a=best;a=a*min(.09/max(1e-4,float(np.sqrt((a**2).mean()))),.95/max(1e-4,float(np.abs(a).max())))
        f=int(sr*.006);a[:f]*=np.linspace(0,1,f);a[-f*3:]*=np.linspace(1,0,f*3)
        tmp=o+'.tmp.ogg';p=subprocess.run(['ffmpeg','-y','-loglevel','error','-f','f32le','-ar',str(sr),'-ac','1','-i','-','-ar','24000','-c:a','libopus','-b:a','20k','-application','voip',tmp],input=a.astype('<f4').tobytes(),check=True);os.replace(tmp,o)
        log.write(json.dumps([round(s,2),tr,round(len(a)/sr,2),k],ensure_ascii=False)+'\n');log.flush()
