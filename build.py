"""앱 만들기: src/index.html -> docs/ (GitHub Pages가 docs를 보여 줘요). 사용: (cd tools && npm ci) 한 번, 그다음 python3 build.py"""
import hashlib,json,os,re,subprocess,sys
here=os.path.dirname(os.path.abspath(__file__));src=sys.argv[1] if len(sys.argv)>1 else os.path.join(here,'src/index.html');out=os.environ.get('OUT') or os.path.join(here,'docs');emu='true' if os.environ.get('EMU') else 'false'
h=open(src,encoding='utf-8').read()
os.makedirs(out,exist_ok=True)
subprocess.run([os.path.join(here,'tools/node_modules/.bin/esbuild'),os.path.join(here,'tools/account.js'),'--bundle','--minify','--define:EMU='+emu,'--outfile='+os.path.join(out,'account.js'),'--log-level=warning'],check=True)
def R(a,b):
    global h
    assert h.count(a)==1,(h.count(a),a);h=h.replace(a,b)
# 로그인 단추 자리
m=re.search(r"<p class=\"muted\">\$\{SYON\?'☁️ claude\.ai.*?\}</p>",h);assert m;R(m.group(0),"${window.KKACCT?KKACCT.html():'<p class=\"muted\">이 기기에만 저장돼요.</p>'}")
R("모은 별 ★ ${STARS}</p>","모은 별 ★ ${STARS}</p>${window.KKACCT?KKACCT.html(1):''}")
# 예전 기록 가져오기(#kk=...)와 로그인 상태 다시 그리기
R("(async()=>{try{if(!window.claude||","""try{const m=/^#kk=([\\w-]+)$/.exec(location.hash);if(m){const V=JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(m[1].replace(/-/g,'+').replace(/_/g,'/')),c=>c.charCodeAt(0))));SYFRESH=true;syMerge(V);history.replaceState(null,'',location.pathname);toast('예전 기록을 가져왔어요! ★ '+STARS)}}catch(e){toast('기록 주소가 잘못됐어요')}
if(window.KKACCT)KKACCT.redraw=()=>{if(S.open&&!document.activeElement?.matches('#sheet input'))sheet()};
(async()=>{try{if(!window.claude||""")
cfg=open(os.path.join(here,'firebase-config.js'),encoding='utf-8').read();acc=open(os.path.join(out,'account.js'),'rb').read()
ver=hashlib.sha256(h.encode()+cfg.encode()+acc).hexdigest()[:12]
head='''<script src="firebase-config.js?VER"></script><script src="account.js?VER"></script>
<link rel="manifest" href="manifest.webmanifest"><meta name="theme-color" content="#ffd34d"><link rel="icon" href="icon-192.png"><link rel="apple-touch-icon" href="icon-192.png">
<script>if('serviceWorker' in navigator){addEventListener('load',()=>navigator.serviceWorker.register('sw.js'));
/* 앱을 켜 둔 채 10분 넘게 쉬었다 돌아오면 새 버전인지 보고 바꿔요 */
let hid=0;document.addEventListener('visibilitychange',async()=>{if(document.hidden){hid=Date.now();return}if(!hid||Date.now()-hid<6e5)return;try{const v=(await(await fetch('version.txt',{cache:'no-store'})).text()).trim();if(/^[0-9a-f]{12}$/.test(v)&&v!=='VER')location.reload()}catch(e){}})}</script>
'''.replace('VER',ver)
assert h.count('</head>')==1
W=lambda n,t:open(os.path.join(out,n),'w',encoding='utf-8').write(t)
W('index.html',h.replace('</head>',head+'</head>'));W('version.txt',ver);W('firebase-config.js',cfg);W('.nojekyll','')
W('manifest.webmanifest',json.dumps({"id":"./","name":"꼬마 화가 그림방","short_name":"그림방","lang":"ko","start_url":"./","scope":"./","display":"standalone","background_color":"#ffd34d","theme_color":"#ffd34d","icons":[{"src":"icon-192.png","sizes":"192x192","type":"image/png"},{"src":"icon-512.png","sizes":"512x512","type":"image/png"},{"src":"icon-512.png","sizes":"512x512","type":"image/png","purpose":"maskable"}]},ensure_ascii=False,indent=1))
W('sw.js','''/* 인터넷이 되면 항상 새 버전, 안 되면 저장해 둔 버전 */
const C='kkoma-app',F=['./','manifest.webmanifest','icon-192.png','icon-512.png','firebase-config.js?VER','account.js?VER'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(F)))});
self.addEventListener('activate',e=>e.waitUntil(clients.claim()));
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!=='GET'||u.pathname.endsWith('/version.txt'))return;
 if(/fonts\\.(googleapis|gstatic)\\.com$/.test(u.hostname)){e.respondWith(caches.open(C).then(async c=>{const m=await c.match(r);if(m)return m;const n=await fetch(r);if(n.ok||n.type==='opaque')c.put(r,n.clone());return n}));return}
 if(u.origin!==location.origin)return;const k=r.mode==='navigate'?'./':r;
 e.respondWith(caches.open(C).then(async c=>{const old=await c.match(k),net=fetch(r,{cache:'no-cache'}).then(async n=>{if(n.ok)await c.put(k,n.clone());return n});
  if(!old)return net;e.waitUntil(net.catch(()=>{}));
  return Promise.race([net.then(n=>n.ok?n:old).catch(()=>old),new Promise(s=>setTimeout(()=>s(old),4000))])}))});
'''.replace('VER',ver))
print('version',ver)
