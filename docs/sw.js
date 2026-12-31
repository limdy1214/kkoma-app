/* 인터넷이 되면 항상 새 버전, 안 되면 저장해 둔 버전. ?가 붙은 파일은 바뀌지 않으니 저장해 둔 것을 바로 써요 */
/* 버전 636ed9ff8145: 첫 화면만 바뀌어도 이 파일이 달라져야 저장해 둔 화면이 새것으로 바뀌어요 */
const C='kkoma-app',F=['manifest.webmanifest','icon-192.png','icon-512.png','firebase-config.js?e1f824438a97','account.js?26e4c8e416ab','voice.js?e9c335d591ce','pics.js?6a192aa4edbf','art.js?65fa2dc100d3','photo.js?f03cc0268946','./']; /* './'는 맨 끝: 받다가 끊겨도 예전 화면이 온전해요 */
/* skipWaiting은 쓰지 않아요: 예전 일꾼이 바쁠 때 새로고침하면 화면이 안 열려요. 앱을 닫으면 저절로 바뀌어요 */
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(async c=>{for(const u of F)if(!(u.includes('?')&&await c.match(u)))await c.add(new Request(u,{cache:'no-cache'}))}))});
/* 예전 버전 파일은 지워서 자리를 비워요 */
self.addEventListener('activate',e=>e.waitUntil((async()=>{const c=await caches.open(C),K=new Set(F.map(u=>new URL(u,location.href).href));for(const r of await c.keys())if(new URL(r.url).origin===location.origin&&!K.has(r.url))await c.delete(r);await clients.claim()})()));
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!=='GET'||u.pathname.endsWith('/version.txt'))return;
 const first=async(put)=>{const c=await caches.open(C),m=await c.match(r);if(m)return m;const n=await fetch(r);if(put&&(n.ok||n.type==='opaque'))c.put(r,n.clone());return n};
 if(/fonts\.(googleapis|gstatic)\.com$/.test(u.hostname))return e.respondWith(first(1));
 if(u.origin!==location.origin)return;
 if(u.pathname.includes('/voice/'))return; /* 목소리는 voice.js가 따로 저장해요 */
 if(u.search&&r.mode!=='navigate')return e.respondWith(first(0));
 e.respondWith(caches.open(C).then(async c=>{const old=await c.match(r.mode==='navigate'?'./':r),net=fetch(r,{cache:'no-cache'});
  if(!old)return net;net.catch(()=>{});
  return Promise.race([net.then(n=>n.ok?n:old).catch(()=>old),new Promise(s=>setTimeout(()=>s(old),2000))])}))});
