"""앱 만들기: src/index.html -> docs/ (GitHub Pages가 docs를 보여 줘요). 사용: (cd tools && npm ci) 한 번, 그다음 python3 build.py"""
import hashlib,json,os,re,subprocess,sys
VS='ae' # 올려 둔 목소리 (docs/voice에 녹음이 있는 것만 써요)
here=os.path.dirname(os.path.abspath(__file__));src=sys.argv[1] if len(sys.argv)>1 else os.path.join(here,'src/index.html');out=os.environ.get('OUT') or os.path.join(here,'docs');emu='true' if os.environ.get('EMU') else 'false'
h=open(src,encoding='utf-8').read()
os.makedirs(out,exist_ok=True)
subprocess.run([os.path.join(here,'tools/node_modules/.bin/esbuild'),os.path.join(here,'tools/account.js'),'--bundle','--minify','--define:EMU='+emu,'--outfile='+os.path.join(out,'account.js'),'--log-level=warning'],check=True)
VS=[v for v in VS if os.path.exists(os.path.join(here,'docs/voice',v,'index.json'))]
voice=open(os.path.join(here,'tools/voice.js'),encoding='utf-8').read();vix=''.join(open(os.path.join(here,'docs/voice',v,'index.json'),encoding='utf-8').read() for v in VS)
pics=open(os.path.join(here,'src/pics.js'),encoding='utf-8').read();pho=open(os.path.join(here,'src/photos.js'),encoding='utf-8').read();pv=hashlib.sha256((pics+pho).encode()).hexdigest()[:12]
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
for x in ('pics','photos'):R(f'src="{x}.js"',f'src="{x}.js?{pv}"')
cfg=open(os.path.join(here,'firebase-config.js'),encoding='utf-8').read();acc=open(os.path.join(out,'account.js'),'rb').read()
ver=hashlib.sha256(h.encode()+cfg.encode()+acc+voice.encode()+vix.encode()+pv.encode()).hexdigest()[:12]
# 녹음이 다 된 목소리만 고를 수 있게
n={v:len(json.load(open(os.path.join(here,'docs/voice',v,'index.json')))['clips']) for v in VS};vos=''.join(v for v in VS if n[v]>.98*n['a'])
head='''<script src="firebase-config.js?VER"></script><script src="account.js?VER"></script><script>window.KKVIX="VER";window.KKVO="VOS"</script><script src="voice.js?VER"></script>
<link rel="manifest" href="manifest.webmanifest"><meta name="theme-color" content="#ffd34d"><link rel="icon" href="icon-192.png"><link rel="apple-touch-icon" href="icon-192.png">
<script>if('serviceWorker' in navigator){addEventListener('load',()=>navigator.serviceWorker.register('sw.js'));
/* 앱을 켜 둔 채 10분 넘게 쉬었다 돌아오면 새 버전인지 보고 바꿔요 */
let hid=0;document.addEventListener('visibilitychange',async()=>{if(document.hidden){hid=Date.now();return}if(!hid||Date.now()-hid<6e5)return;try{const v=(await(await fetch('version.txt',{cache:'no-store'})).text()).trim();if(/^[0-9a-f]{12}$/.test(v)&&v!=='VER')location.reload()}catch(e){}})}</script>
'''.replace('VER',ver).replace('VOS',vos)
assert h.count('</head>')==1
W=lambda n,t:open(os.path.join(out,n),'w',encoding='utf-8').write(t)
W('index.html',h.replace('</head>',head+'</head>'));W('version.txt',ver);W('firebase-config.js',cfg);W('voice.js',voice);W('pics.js',pics);W('photos.js',pho);W('.nojekyll','')
W('manifest.webmanifest',json.dumps({"id":"./","name":"꼬마 화가 그림방","short_name":"그림방","lang":"ko","start_url":"./","scope":"./","display":"fullscreen","display_override":["fullscreen","standalone"],"background_color":"#ffd34d","theme_color":"#ffd34d","icons":[{"src":"icon-192.png","sizes":"192x192","type":"image/png"},{"src":"icon-512.png","sizes":"512x512","type":"image/png"},{"src":"icon-512.png","sizes":"512x512","type":"image/png","purpose":"maskable"}]},ensure_ascii=False,indent=1))
W('sw.js','''/* 인터넷이 되면 항상 새 버전, 안 되면 저장해 둔 버전 */
const C='kkoma-app',F=['./','manifest.webmanifest','icon-192.png','icon-512.png','firebase-config.js?VER','account.js?VER','voice.js?VER','pics.js?PVER','photos.js?PVER'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(F)))});
self.addEventListener('activate',e=>e.waitUntil(clients.claim()));
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!=='GET'||u.pathname.endsWith('/version.txt'))return;
 if(/fonts\\.(googleapis|gstatic)\\.com$/.test(u.hostname)){e.respondWith(caches.open(C).then(async c=>{const m=await c.match(r);if(m)return m;const n=await fetch(r);if(n.ok||n.type==='opaque')c.put(r,n.clone());return n}));return}
 if(u.origin!==location.origin)return;
 if(u.pathname.includes('/voice/'))return; /* 목소리는 voice.js가 따로 저장해요 */
const k=r.mode==='navigate'?'./':r;
 e.respondWith(caches.open(C).then(async c=>{const old=await c.match(k),net=fetch(r,{cache:'no-cache'}).then(async n=>{if(n.ok)await c.put(k,n.clone());return n});
  if(!old)return net;e.waitUntil(net.catch(()=>{}));
  return Promise.race([net.then(n=>n.ok?n:old).catch(()=>old),new Promise(s=>setTimeout(()=>s(old),4000))])}))});
'''.replace('PVER',pv).replace('VER',ver))
if os.environ.get('SINGLE'): # claude.ai에 올리는 한 파일짜리
    s1=open(src,encoding='utf-8').read();t='<script src="pics.js"></script><script src="photos.js"></script>';assert s1.count(t)==1
    open(os.environ['SINGLE'],'w',encoding='utf-8').write(s1.replace(t,'<script>'+pics+pho+'</script>'))
print('version',ver)
