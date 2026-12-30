"""앱 만들기: src/index.html -> docs/ (GitHub Pages가 docs를 보여 줘요). 사용: (cd tools && npm ci) 한 번, 그다음 python3 build.py"""
import hashlib,json,os,re,subprocess,sys
VS='ae' # 올려 둔 목소리 (docs/voice에 녹음이 있는 것만 써요)
here=os.path.dirname(os.path.abspath(__file__));src=sys.argv[1] if len(sys.argv)>1 else os.path.join(here,'src/index.html');out=os.environ.get('OUT') or os.path.join(here,'docs');emu='true' if os.environ.get('EMU') else 'false'
h=open(src,encoding='utf-8').read()
os.makedirs(out,exist_ok=True)
subprocess.run([os.path.join(here,'tools/node_modules/.bin/esbuild'),os.path.join(here,'tools/account.js'),'--bundle','--minify','--define:EMU='+emu,'--outfile='+os.path.join(out,'account.js'),'--log-level=warning'],check=True)
VS=[v for v in VS if os.path.exists(os.path.join(here,'docs/voice',v,'index.json'))]
voice=open(os.path.join(here,'tools/voice.js'),encoding='utf-8').read();vix=''.join(open(os.path.join(here,'docs/voice',v,'index.json'),encoding='utf-8').read() for v in VS)
pics=open(os.path.join(here,'src/pics.js'),encoding='utf-8').read();pho=open(os.path.join(here,'src/photos.js'),encoding='utf-8').read()
def R(a,b):
    global h
    assert h.count(a)==1,(h.count(a),a);h=h.replace(a,b)
# 로그인 단추 자리
m=re.search(r"<p class=\"muted\">\$\{SYON\?'☁️ claude\.ai.*?\}</p>",h);assert m;R(m.group(0),"${window.KKACCT?KKACCT.html():'<p class=\"muted\">이 기기에만 저장돼요.</p>'}")
R("모은 별 ★ ${STARS}</p>","모은 별 ★ ${STARS}</p>${window.KKACCT?KKACCT.html(1):''}")
# 예전 기록 가져오기(#kk=...)와 로그인 상태 다시 그리기
R("(async()=>{try{if(!window.claude||","""try{const m=/^#kk=([\\w-]+)$/.exec(location.hash);if(m){const V=JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(m[1].replace(/-/g,'+').replace(/_/g,'/')),c=>c.charCodeAt(0))));SYFRESH=true;syMerge(V,1);history.replaceState(null,'',location.pathname);toast('예전 기록을 가져왔어요! ★ '+STARS)}}catch(e){toast('기록 주소가 잘못됐어요')}
if(window.KKACCT)KKACCT.redraw=()=>{if(S.open&&!document.activeElement?.matches('#sheet input'))sheet()};
(async()=>{try{if(!window.claude||""")
# 그림 자료는 첫 화면 뒤에 받아요: pics.js에는 선과 이름만, 큰 자료는 art.js·photo.js로
def split(js,name,w):
    i=js.index('const '+name+'=')+len('const '+name+'=');o,e=json.JSONDecoder().raw_decode(js[i:]);return js[:i]+json.dumps({k:1 for k in o},ensure_ascii=False,separators=(',',':'))+js[i+e:],'KKIM(%d,%s)'%(w,json.dumps(o,ensure_ascii=False,separators=(',',':')))
p1,art=split(pics,'PIMG',0);p2,photo=split(pho,'PHO',1)
# 이름표는 나눈 뒤의 내용으로 만들어요. 나누는 법만 바뀌어도 폰이 예전 파일을 쓰지 않게
pv=hashlib.sha256('\0'.join((p1,p2,art,photo)).encode()).hexdigest()[:12]
cfg=open(os.path.join(here,'firebase-config.js'),encoding='utf-8').read();acc=open(os.path.join(out,'account.js'),'rb').read()
ver=hashlib.sha256(h.encode()+cfg.encode()+acc+voice.encode()+vix.encode()+pv.encode()).hexdigest()[:12]
# 파일마다 제 내용으로 이름표를 달아요: 안 바뀐 큰 파일은 새 버전이 나와도 다시 받지 않게
FH={n:hashlib.sha256(b if isinstance(b,bytes) else b.encode()).hexdigest()[:12] for n,b in {'firebase-config.js':cfg,'account.js':acc,'voice.js':voice,'pics.js':p1+'\n'+p2,'art.js':art,'photo.js':photo}.items()}
def tagf(t):
    for n,x in FH.items():t=t.replace(n+'?PVER',n+'?'+x).replace(n+'?VER',n+'?'+x)
    assert '?PVER' not in t and '?VER' not in t;return t
R('<script src="pics.js"></script><script src="photos.js"></script>','<script src="pics.js?'+FH['pics.js']+'"></script>')
# 녹음이 다 된 목소리만 고를 수 있게
n={v:len(json.load(open(os.path.join(here,'docs/voice',v,'index.json')))['clips']) for v in VS};vos=''.join(v for v in VS if n[v]>.98*n['a'])
head=tagf('''<script>/* 로그인 부분은 첫 화면 뒤에 받아요. 그때까지 자리를 지켜요 */
(()=>{let y;const L=new Promise(r=>y=r);window.KKAR=y;window.KKACCT={email:'',redraw(){},html:()=>'',pics:async()=>(await L).pics()};window.claude={use:async n=>(await L).use(n)};
const add=u=>new Promise(r=>{const s=document.createElement('script');s.src=u;s.onload=s.onerror=r;document.head.append(s)});
addEventListener('DOMContentLoaded',()=>requestAnimationFrame(()=>setTimeout(async()=>{add('firebase-config.js?VER').then(()=>add('account.js?VER'));await add('art.js?PVER');add('photo.js?PVER')},0)))})()</script><script>window.KKVIX="VER";window.KKVX="VXH";window.KKVO="VOS"</script><script src="voice.js?VER"></script>
<link rel="manifest" href="manifest.webmanifest"><meta name="theme-color" content="#ffd34d"><link rel="icon" href="icon-192.png"><link rel="apple-touch-icon" href="icon-192.png">
<script>if('serviceWorker' in navigator){addEventListener('load',()=>navigator.serviceWorker.register('sw.js'));
/* 앱을 켜 둔 채 10분 넘게 쉬었다 돌아오면 새 버전인지 보고 바꿔요 */
let hid=0;document.addEventListener('visibilitychange',async()=>{if(document.hidden){hid=Date.now();return}if(!hid||Date.now()-hid<6e5)return;try{const v=(await(await fetch('version.txt',{cache:'no-store'})).text()).trim();if(/^[0-9a-f]{12}$/.test(v)&&v!=='VER')location.reload()}catch(e){}})}</script>
''').replace('VER',ver).replace('VOS',vos).replace('VXH',hashlib.sha256(vix.encode()).hexdigest()[:12])
# 움직임 이름이 겹치면 뒤엣것이 앞엣것을 덮어써서 조용히 망가져요 → 여기서 멈춰요
import collections as _c
_d=[k for k,v in _c.Counter(re.findall(r'@keyframes ([\w-]+)',h)).items() if v>1];assert not _d,('keyframes 이름 겹침',_d)
assert h.count('</head>')==1
W=lambda n,t:open(os.path.join(out,n),'w',encoding='utf-8').write(t)
W('index.html',h.replace('</head>',head+'</head>'));W('version.txt',ver);W('firebase-config.js',cfg);W('voice.js',voice);W('pics.js',p1+'\n'+p2);W('art.js',art);W('photo.js',photo);
if os.path.exists(os.path.join(out,'photos.js')):os.remove(os.path.join(out,'photos.js'))
W('.nojekyll','')
W('manifest.webmanifest',json.dumps({"id":"./","name":"꼬마 화가 그림방","short_name":"그림방","lang":"ko","start_url":"./","scope":"./","display":"fullscreen","display_override":["fullscreen","standalone"],"background_color":"#ffd34d","theme_color":"#ffd34d","icons":[{"src":"icon-192.png","sizes":"192x192","type":"image/png"},{"src":"icon-512.png","sizes":"512x512","type":"image/png"},{"src":"icon-512.png","sizes":"512x512","type":"image/png","purpose":"maskable"}]},ensure_ascii=False,indent=1))
W('sw.js',tagf('''/* 인터넷이 되면 항상 새 버전, 안 되면 저장해 둔 버전. ?가 붙은 파일은 바뀌지 않으니 저장해 둔 것을 바로 써요 */
/* 버전 VER: 첫 화면만 바뀌어도 이 파일이 달라져야 저장해 둔 화면이 새것으로 바뀌어요 */
const C='kkoma-app',F=['manifest.webmanifest','icon-192.png','icon-512.png','firebase-config.js?VER','account.js?VER','voice.js?VER','pics.js?PVER','art.js?PVER','photo.js?PVER','./']; /* './'는 맨 끝: 받다가 끊겨도 예전 화면이 온전해요 */
/* skipWaiting은 쓰지 않아요: 예전 일꾼이 바쁠 때 새로고침하면 화면이 안 열려요. 앱을 닫으면 저절로 바뀌어요 */
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(async c=>{for(const u of F)if(!(u.includes('?')&&await c.match(u)))await c.add(new Request(u,{cache:'no-cache'}))}))});
/* 예전 버전 파일은 지워서 자리를 비워요 */
self.addEventListener('activate',e=>e.waitUntil((async()=>{const c=await caches.open(C),K=new Set(F.map(u=>new URL(u,location.href).href));for(const r of await c.keys())if(new URL(r.url).origin===location.origin&&!K.has(r.url))await c.delete(r);await clients.claim()})()));
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!=='GET'||u.pathname.endsWith('/version.txt'))return;
 const first=async(put)=>{const c=await caches.open(C),m=await c.match(r);if(m)return m;const n=await fetch(r);if(put&&(n.ok||n.type==='opaque'))c.put(r,n.clone());return n};
 if(/fonts\\.(googleapis|gstatic)\\.com$/.test(u.hostname))return e.respondWith(first(1));
 if(u.origin!==location.origin)return;
 if(u.pathname.includes('/voice/'))return; /* 목소리는 voice.js가 따로 저장해요 */
 if(u.search&&r.mode!=='navigate')return e.respondWith(first(0));
 e.respondWith(caches.open(C).then(async c=>{const old=await c.match(r.mode==='navigate'?'./':r),net=fetch(r,{cache:'no-cache'});
  if(!old)return net;net.catch(()=>{});
  return Promise.race([net.then(n=>n.ok?n:old).catch(()=>old),new Promise(s=>setTimeout(()=>s(old),2000))])}))});
''').replace('VER',ver))
if os.environ.get('SINGLE'): # claude.ai에 올리는 한 파일짜리
    s1=open(src,encoding='utf-8').read();t='<script src="pics.js"></script><script src="photos.js"></script>';assert s1.count(t)==1
    open(os.environ['SINGLE'],'w',encoding='utf-8').write(s1.replace(t,'<script>'+pics+pho+'</script>'))
print('version',ver)
