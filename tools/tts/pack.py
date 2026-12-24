"""녹음한 소리(clips/)를 묶어서 docs/voice/<목소리>/ 로: pack.py <작업폴더>"""
import json,sys,os,hashlib,glob
w=sys.argv[1];out=sys.argv[2] if len(sys.argv)>2 else os.path.join(os.path.dirname(os.path.abspath(__file__)),'../../docs/voice')
C=json.load(open(w+'/corpus.json'))
for v in (sys.argv[3] if len(sys.argv)>3 else 'ae'):
    o=f'{out}/{v}';os.makedirs(o,exist_ok=True);[os.remove(f) for f in glob.glob(o+'/*')]
    packs=[];clips={};buf=b'';items=[];grp=None;miss=0
    def flush():
        global buf,items
        if not items:return
        n=hashlib.sha1(buf).hexdigest()[:12]+'.bin';open(f'{o}/{n}','wb').write(buf)
        for k,a,l in items:clips[k]=[len(packs),a,l]
        packs.append(n);buf=b'';items=[]
    for x in C:
        f=f"{w}/clips/{v}/{hashlib.sha1(x['k'].encode()).hexdigest()[:16]}.ogg"
        if not os.path.exists(f):miss+=1;continue
        if x['g']!=grp or len(buf)>350_000:flush();grp=x['g']
        d=open(f,'rb').read();items.append((x['k'],len(buf),len(d)));buf+=d
    flush();json.dump({'packs':packs,'clips':clips},open(o+'/index.json','w'),ensure_ascii=False,separators=(',',':'))
    print(v,len(clips),'말','빠짐',miss,'묶음',len(packs),round(sum(os.path.getsize(f) for f in glob.glob(o+'/*'))/1e6,1),'MB')
