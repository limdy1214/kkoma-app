/* 인터넷이 되면 항상 새 버전, 안 되면 저장해 둔 버전 */
const C='kkoma-app',F=['./','manifest.webmanifest','icon-192.png','icon-512.png','firebase-config.js?1c8f2981c2ab','account.js?1c8f2981c2ab','voice.js?1c8f2981c2ab','pics.js?47d396429b42','photos.js?47d396429b42'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(F)))});
self.addEventListener('activate',e=>e.waitUntil(clients.claim()));
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!=='GET'||u.pathname.endsWith('/version.txt'))return;
 if(/fonts\.(googleapis|gstatic)\.com$/.test(u.hostname)){e.respondWith(caches.open(C).then(async c=>{const m=await c.match(r);if(m)return m;const n=await fetch(r);if(n.ok||n.type==='opaque')c.put(r,n.clone());return n}));return}
 if(u.origin!==location.origin)return;
 if(u.pathname.includes('/voice/'))return; /* 목소리는 voice.js가 따로 저장해요 */
const k=r.mode==='navigate'?'./':r;
 e.respondWith(caches.open(C).then(async c=>{const old=await c.match(k),net=fetch(r,{cache:'no-cache'}).then(async n=>{if(n.ok)await c.put(k,n.clone());return n});
  if(!old)return net;e.waitUntil(net.catch(()=>{}));
  return Promise.race([net.then(n=>n.ok?n:old).catch(()=>old),new Promise(s=>setTimeout(()=>s(old),4000))])}))});
