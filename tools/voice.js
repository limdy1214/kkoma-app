/* 꼬미 목소리: 미리 만들어 둔 AI 음성(voice/<이름>/)을 이어서 들려줘요. 없는 말(아이 이름 등)만 폰 음성으로 읽어요 */
(()=>{
const V=[['a','밝은 목소리'],['e','남자 목소리'],['phone','폰 기본 음성']].filter(x=>x[0]==='phone'||(window.KKVO||'ae').includes(x[0])),KEY='kkoma-voice-v1';
let cur='a';try{const v=localStorage.getItem(KEY);if(V.some(x=>x[0]===v))cur=v}catch(e){}
const U=['','일','이','삼','사','오','육','칠','팔','구'],N1=['','하나','둘','셋','넷','다섯','여섯','일곱','여덟','아홉'],N10=['','열','스물','서른','마흔','쉰','예순','일흔','여든','아흔'];
const sino=n=>n===0?'영':n>999?String(n):(n>=100?(n>=200?U[n/100|0]:'')+'백':'')+(n%100>=10?(n%100>=20?U[(n%100)/10|0]:'')+'십':'')+U[n%10];
const cnt=n=>n===0?'영':(n>=100?sino(n-n%100):'')+(N10[(n%100)/10|0]+N1[n%10]).replace(/하나$/,'한').replace(/둘$/,'두').replace(/셋$/,'세').replace(/넷$/,'네').replace(/스물$/,'스무');
/* 숫자와 기호를 읽는 말로: 5개→다섯 개, 3주차→삼주차, ㄱ(기역)→기역 */
const norm=t=>String(t).replace(/[ㄱ-ㅎㅏ-ㅣ]\(([가-힣]+)\)/g,'$1').replace(/(\d+) ?(개|번|장|마리|시)/g,(_,n,u)=>cnt(+n)+' '+u).replace(/\d+/g,n=>sino(+n)).replace(/ *· */g,', ').replace(/ *\(([^)]*)\)/g,', $1').replace(/\b[A-Z] [a-z], /g,'').replace(/[“”"]/g,'').replace(/\s+/g,' ');
const key=s=>s.replace(/·/g,',').replace(/[.!?,~“”"…\s]+$/,'').replace(/^[\s“”"]+/,'').replace(/\s+/g,' ');
const sents=t=>(norm(t).match(/[^.!?]+[.!?]*/g)||[]).map(s=>s.trim()).filter(s=>key(s));
/* 문장이 있으면 문장째, 없으면 쉼표로 나눠서, 그래도 없으면 폰 음성 */
function plan(t,has){const o=[];for(const s of sents(t)){if(has(key(s))){o.push({k:key(s),gap:.22});continue}
  const c=s.split(',').map(x=>x.trim()).filter(x=>key(x));if(c.length>1)c.forEach((x,i)=>o.push(has(key(x))?{k:key(x),gap:i<c.length-1?.1:.22}:{t:x,gap:.05}));else o.push({t:s,gap:.1})}
 const m=[];for(const x of o){const l=m[m.length-1];if(x.t&&l&&l.t)l.t+=' '+x.t;else m.push(x)}return m}
const IX={},PK={};let AC=null,gn=null,lv=1,run=0,on=null,src=null,tail=Promise.resolve(),stopNow=()=>{};
const url=(v,f)=>'voice/'+v+'/'+f;
/* 받은 소리는 폰에 저장해 두고 다음엔 거기서 꺼내요 */
async function get(u){let c=null;try{c=await caches.open('kkoma-voice');const m=await c.match(u);if(m)return m}catch(e){}const r=await fetch(u);if(!r.ok)throw 0;if(c)try{await c.put(u,r.clone())}catch(e){}return r}
/* 새 목록을 못 받으면(새 버전이 깔린 뒤 인터넷 없이 처음 열 때) 저장해 둔 예전 목록이라도 써요. 폰 기계음으로 바뀌지 않게 */
const VX='?'+(window.KKVX||''),oldIx=async v=>{const c=await caches.open('kkoma-voice'),r=(await c.keys()).filter(r=>r.url.includes('/voice/'+v+'/index.json')).pop(),m=r&&await c.match(r);if(!m)throw 0;return m};
const idx=v=>IX[v]||(IX[v]={p:get(url(v,'index.json'+VX)).catch(()=>oldIx(v)).then(r=>r.json()).then(j=>IX[v].j=j).catch(()=>{setTimeout(()=>{delete IX[v]},15000);return null})});
/* 요즘 쓴 묶음 열두 개만 메모리에 두고, 나머지는 폰 저장 공간에서 꺼내요 */
const pack=(v,f)=>{const u=url(v,f),p=PK[u]||get(u).then(r=>r.arrayBuffer()).catch(()=>{delete PK[u];return null});delete PK[u];PK[u]=p;const K=Object.keys(PK);if(K.length>12)delete PK[K[0]];return p};
const wait=(p,ms)=>Promise.race([p,new Promise(r=>setTimeout(()=>r(null),ms))]);
const bufs=new Map();
/* 아직 안 받은 묶음이면 그 말 한 조각(4KB쯤)만 먼저 받아서 바로 들려주고, 묶음은 뒤에서 천천히 받아요 */
async function bit(v,f,c){const u=url(v,f);let in_=!!PK[u];if(!in_)try{in_=!!await(await caches.open('kkoma-voice')).match(u)}catch(e){}
 const whole=async()=>{const d=await pack(v,f);return d&&d.slice(c[1],c[1]+c[2])};if(in_)return whole();
 try{const r=await fetch(u,{headers:{Range:`bytes=${c[1]}-${c[1]+c[2]-1}`}});if(r.status===206){const d=await r.arrayBuffer();if(d.byteLength===c[2]){if(!wCell())setTimeout(()=>{if(!PK[u])pack(v,f)},1500);return d}}else if(r.body)r.body.cancel().catch(()=>{})}catch(e){}return whole()}
const ING=new Map();
function clip(v,k){const id=v+k;if(bufs.has(id))return Promise.resolve(bufs.get(id));if(!ING.has(id)){const p=clip0(v,k,id);ING.set(id,p);p.finally(()=>ING.delete(id))}return ING.get(id)}
async function clip0(v,k,id){const j=IX[v]&&IX[v].j,c=j&&j.clips[k];if(!c)return null;const d=await wait(bit(v,j.packs[c[0]],c),3000);if(!d)return null;
 try{const b=await AC.decodeAudioData(d);bufs.set(id,b);if(bufs.size>120)bufs.delete(bufs.keys().next().value);return b}catch(e){return null}}
/* 영어 문장은 영어 목소리로 나눠 읽어요 */
const phone=async t=>{const me=run;for(const x of String(t).split(/([A-Za-z][A-Za-z' ,-]*[.!?]+)/)){if(me!==run)return;if(x&&/[가-힣A-Za-z0-9ㄱ-ㅣ]/.test(x))await phone1(x)}},phone1=t=>new Promise(r=>{const ss=window.speechSynthesis;if(!ss)return r();const u=new SpeechSynthesisUtterance(t);const en=!/[가-힣ㄱ-ㅣ]/.test(t)&&/[a-z]{2}/.test(t);u.lang=en?'en-US':'ko-KR';u.rate=.95;const v=ss.getVoices().find(v=>(en?/^en/i:/^ko/i).test(v.lang));if(v)u.voice=v;const T=setTimeout(r,1500+t.length*350);stopNow=()=>{clearTimeout(T);r()};u.onend=u.onerror=()=>{clearTimeout(T);r()};ss.speak(u)});
const play=(b,gap)=>new Promise(r=>{const s=AC.createBufferSource();s.buffer=b;if(!gn){gn=AC.createGain();gn.connect(AC.destination)}gn.gain.value=lv;s.connect(gn);src=s;const T=setTimeout(r,(b.duration+gap)*1000+400);stopNow=()=>{clearTimeout(T);r()};s.onended=()=>{clearTimeout(T);setTimeout(r,gap*1000)};s.start()});
/* 지금 읽는 문장을 화면에 알려요 */
const say1=k=>{try{window.kkOn&&window.kkOn(k)}catch(e){}};
function stop(){run++;say1('');try{src&&src.stop()}catch(e){}src=null;try{speechSynthesis.cancel()}catch(e){}stopNow()}
async function go(t,me){const v=cur;try{AC=AC||new(window.AudioContext||window.webkitAudioContext)();if(AC.state!=='running')await wait(AC.resume(),300)}catch(e){}
 if(me!==run)return;if(!AC||AC.state!=='running')return;const j=v==='phone'?null:await wait(idx(v).p,2500);if(me!==run)return;
 const has=k=>!!(j&&Object.prototype.hasOwnProperty.call(j.clips,k)),P=j?plan(t,has):[{t:norm(t),gap:.1}];
 P.forEach(x=>x.b=x.k?clip(v,x.k):null);
 for(const x of P){const b=x.b?await x.b:null;if(me!==run)return;say1(x.k||key(x.t));if(b)await play(b,x.gap);else{A.miss&&A.miss(x.t||x.k);await phone(x.t||x.k)}if(me!==run)return}say1('')}
/* 와이파이 등에서는 나머지 소리 묶음도 미리 받아 둬서 인터넷 없이도 나와요. 데이터를 쓰는 중이면 어른이 단추를 눌렀을 때만 받아요 */
let WN=[0,0],WB={},wOn=false,wMe=0;const wCell=()=>{const n=navigator.connection;return !!(n&&(n.saveData||n.type==='cellular'))};
const wTxt=()=>cur==='phone'||!WN[1]?'':WN[0]>=WN[1]?'✅ 목소리를 모두 받아 둬서 인터넷이 없어도 나와요.':wOn?`목소리를 받는 중이에요 · ${Math.floor(WN[0]/WN[1]*100)}%`:`목소리 ${Math.floor(WN[0]/WN[1]*100)}%를 받아 뒀어요. 다 받으면 인터넷이 없어도 나와요.`;
/* 아직 안 받은 목소리의 실제 크기 */
const wMB=()=>{const n=Object.values(WB).reduce((a,b)=>a+b,0)/1e6;return n>=1?` (약 ${Math.round(n)}MB)`:''},wLb=()=>'목소리 모두 받아 두기'+wMB();
const wShow=()=>{const e=document.getElementById('kkvw');if(e){e.querySelector('p').textContent=wTxt();const b=e.querySelector('button');b.textContent=wLb();b.hidden=wOn||!WN[1]||WN[0]>=WN[1]||cur==='phone'}};
async function warm(all){const v=cur,me=++wMe;wOn=false;WN=[0,0];if(v==='phone')return wShow();const j=await idx(v).p;if(!j||me!==wMe)return;await pack(v,j.packs[0]);let c;try{c=await caches.open('kkoma-voice');const K=await c.keys(),nw=K.some(r=>r.url.endsWith('/voice/'+v+'/index.json'+VX));for(const r of K){const x=new URL(r.url),m=/voice\/(\w)\/([^/]+)$/.exec(x.pathname);if(m&&m[1]===v&&nw&&(m[2].endsWith('.bin')?!j.packs.includes(m[2]):x.search!==VX))c.delete(r)}}catch(e){return}
 const have=new Set((await c.keys()).map(r=>r.url.split('/').pop())),L=j.packs.filter(f=>!have.has(f));if(me!==wMe)return;WN=[j.packs.length-L.length,j.packs.length];WB={};for(const k in j.clips){const c=j.clips[k],f=j.packs[c[0]];WB[f]=(WB[f]||0)+c[2]}have.forEach(f=>{delete WB[f]});if(!L.length||!all&&wCell())return wShow();wOn=true;wShow();
 for(const f of L){if(me!==wMe)return;try{await get(url(v,f));if(me===wMe){WN[0]++;delete WB[f]}}catch(e){if(!navigator.onLine)break}if(me===wMe)wShow()}if(me===wMe){wOn=false;wShow()}}
const A=window.KKVOICE={plan,key,sents,stop,cur:()=>cur,list:V,
 say(t,q){if(!t)return;if(!q){stop();const me=run;tail=go(t,me)}else{const me=run;tail=tail.then(()=>me===run?go(t,me):0)}const w=tail;on=w;w.catch(()=>{}).finally(()=>{if(on===w)on=null})},
 /* 곧 쓸 말을 미리 풀어 둬요 */
 pre(L){if(cur==='phone'||!AC)return;const v=cur,j=IX[v]&&IX[v].j;if(!j)return;const has=k=>Object.prototype.hasOwnProperty.call(j.clips,k);for(const t of new Set(L))if(t)for(const x of plan(t,has))if(x.k)clip(v,x.k)},
 busy:()=>!!on,vol:v=>{lv=v;if(gn)gn.gain.value=v},
 set(v){if(!V.some(x=>x[0]===v))return;cur=v;try{localStorage.setItem(KEY,v)}catch(e){}warm()},
 html:()=>`<h3>꼬미 목소리 <small>(AI로 만든 목소리예요)</small></h3><div class="seg vsel">${V.map(x=>`<button data-vo="${x[0]}" aria-pressed="${x[0]===cur}">${x[1]}</button>`).join('')}</div><div id="kkvw"><p class="muted">${wTxt()}</p><button class="wide" data-vall${wOn||!WN[1]||WN[0]>=WN[1]||cur==='phone'?' hidden':''}>${wLb()}</button></div>`};
document.addEventListener('click',e=>{if(e.target.closest&&e.target.closest('[data-vall]')){e.stopPropagation();warm(1);return}const b=e.target.closest&&e.target.closest('[data-vo]');if(!b)return;e.stopPropagation();A.set(b.dataset.vo);b.parentNode.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',x===b));A.say('안녕! 나는 꼬미야. 오늘은 무엇을 하고 놀까요?')},true);
addEventListener('load',()=>setTimeout(()=>{warm();try{navigator.storage&&navigator.storage.persist&&navigator.storage.persist()}catch(e){}},2500));
})();
