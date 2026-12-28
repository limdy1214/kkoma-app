const {chromium}=require('playwright');const fs=require('fs');const D=__dirname+'/';
let h=fs.readFileSync('/home/user/kids-draw/index.html','utf8');const e0=h.lastIndexOf('\n}\n</script>');
const lits=[...h.matchAll(/(?:speak|toast)\(((?:[^()`]|\([^()]*\))*)\)/g)].flatMap(m=>[...m[1].matchAll(/'([^'\n]*[가-힣][^'\n]*)'/g)].map(x=>x[1]));
h=h.slice(0,e0)+`
window.H=async lits=>{const G={};let g='core';const add=t=>{if(t)(G[g]=G[g]||new Set).add(String(t))};
speak=t=>add(t);sfx=()=>{};party=()=>{};
for(let i=1;i<=100;i++){add(sino(i));add(nat(i))}['영','뭘까','까지'].forEach(add);
['안녕! 나는 꼬미야. 오늘은 무엇을 하고 놀까요?','딩동댕!','맞았어요!','잘했어요!','최고야!','신난다!','다시 세어 볼까요?'].forEach(add);
lits.forEach(add);PRAISE.forEach(add);MODES.forEach(m=>add(m[1]));
g='num';for(const k in NMM){for(const L of [0,1,2]){NM.lv[k]=L;for(let i=0;i<3000;i++){const q=nmMake(k);add(q.say);if(k==='add')add(sino(q.x)+' 더하기 '+jo(sino(q.y),'은','는')+' '+sino(q.a)+'!');else if(k==='sub')add(sino(q.x)+' 빼기 '+jo(sino(q.y),'은','는')+' '+sino(q.a)+'!')}}}
for(let i=1;i<=20;i++){add('모두 '+nmK(i)+'!');add(nmK(i)+' 담았어요!');add(nmK(i)+' 더 담아요');add(nmK(i)+' 빼 볼까요?');add('냠! '+nat(i));add(sino(i)+'! '+sino(i)+' 풍선을 찾아요')}
['5','10','15','20'].forEach(n=>add(sino(+n)+'까지'));['조금 모자라요','너무 많아요','차례대로 다 터뜨렸어요!','더 작은 수가 있어요','냠냠! 이제 몇 개 남았을까요?','슝! 별나라에 도착했어요!','다음 단계가 열렸어요!','참 잘했어요!','같이 세어 봐요. 반짝이는 게 정답이에요'].forEach(add);
const run=(set,n)=>{Object.assign(S,set);const o={};for(let i=0;i<n;i++){S.gq=null;newGQ();const q=S.gq;if(!q)continue;add(q.say);add(q.ok)}};
for(const nr of [0,1,2,3])for(const ns of ['clock','next','cmp','listen'])run({mode:'number',nsub:ns,nr},2500);
S.mode='number';S.nsub='calc';for(const clv of ['pic','num'])for(const cop of ['add','sub']){S.clv=clv;S.cop=cop;for(let i=0;i<4000;i++){newAQ();const q=S.aq;add(calcSay(q));add('딩동댕! '+q.a+' '+(q.op==='+'?'더하기':'빼기')+' '+q.b+jo(sino(q.b),'은','는').slice(-1)+' '+q.ans)}}
S.clv='learn';for(const cop of ['add','sub']){S.cop=cop;for(let i=0;i<4000;i++){newAQ();add(calcSay(S.aq))}}
for(let i=1;i<=100;i++)add('딩동댕! '+i+' · '+nat(i));add('일부터 차례로 점을 이어 보세요. 무엇이 나올까요?');add('모두 몇 개일까요?');
g='hangul';for(const hs of ['con','vow','syl','word','name'])try{run({mode:'hangul',hsub:'listen',hset:hs},2000)}catch(e){}
for(const hset of ['con','vow','syl','word'])try{S.mode='hangul';S.hsub='trace';S.hset=hset;const L=hList().length;for(let i=0;i<L;i++){S.hi=i;for(const hv of [0,1,2,3,4,5,6,7,8,9]){S.hv=hv;S.step=0;const it=item();add(it.sp)}}}catch(e){console.log('hangul '+hset+' '+e)}
[...CON,...VOW].forEach(c=>add(c[1]));
g='abc';for(const s of ['listen','word','match'])for(const a of ['up','low'])run({mode:'abc',asub:s,aset:a},1200);
S.mode='abc';S.asub='trace';for(let i=0;i<26;i++){S.ai=i;add(item().sp)}
g='think';for(const t of TSUB)if(t[0]!=='shape')for(const m of [6,12])try{run({mode:'think',tsub:t[0],mlv:m},t[0]==='memory'||t[0]==='puzzle'?40:900)}catch(e){console.log('think '+t[0]+e)}
S.mode='think';S.tsub='shape';for(let i=0;i<SHAPES.length;i++){S.si=i;add(item().sp)}
STK.forEach(s=>add(s[0]+'! 찾았다'));for(let i=3;i<=40;i++)add('다 찾았어요! '+i+'번 만에');
g='draw';for(let i=0;i<TPL.length;i++){const n=TPL[i].n;S.mode='draw';S.ti=i;S.step=0;const it=item();(it.labels||[]).forEach(add);[n+', 예쁘게 색칠해요','짜잔! '+jo(n,'이에요','예요'),'퍼즐 완성! '+jo(n,'이에요','예요'),'와! '+n+' 완성! 이제 색칠해요','짜잔! '+jo(n,'이','가')+' 나왔어요','이건 '+jo(n,'이에요','예요')+'. 빈 칸에 들어갈 글자를 찾아 보세요','딩동댕! '+n,'딩동댕! '+n+'의 그림자예요'].forEach(add)}
COLORS.forEach(c=>add(c[1]));
g='story';STORIES.forEach((st,si)=>{add(st.t);st.p.forEach((p,pi)=>{add(p[2]);S.mode='story';S.sto=si;S.spg=pi;S.gq=null;try{newGQ();add(S.gq.say);add(S.gq.ok)}catch(e){console.log('story'+e)}})});
g='music';try{for(const m of MSUB)for(const plv of [4,6,8])for(let so=-1;so<SONGS.length;so++){run({mode:'music',msub:m[0],plv,song:so},8);if(so>=0)add((SONGS[so].t||SONGS[so].n||SONGS[so][0])+' 완성! 꼬미가 다시 들려줄게요')}}catch(e){console.log('music '+e)}
for(let i=1;i<=12;i++){add('북을 '+nat(i)+' 번 쳐야 해요. 다시 들어 봐요');add(i+'개를 기억했어요! 대단해요')}for(let i=3;i<=60;i++)add(i+'번 연속! 보너스 별');
g='wd';WD_ALL.forEach(w=>{add('이건 '+jo(w,'이에요','예요')+'.');add(w+'!')});[...new Set(WD_ALL.join(''))].forEach(add);WD_EASY.forEach(w=>[...w].forEach(c=>{const [l,v]=wdSplit(c);add(c+'! 어떤 자음일까요?');add(wdName(l)+'에 어떤 모음을 더하면 '+c+'가 될까요?');add(wdName(l));add(wdName(v));add(c)}));
['자음과 모음을 모아서 글자를 만들어요!','글자 블록을 차례로 눌러서 낱말을 만들어요!','첫 글자는 무엇일까요?','잘 만들었어요!','다 했어요!','어떤 자음일까요?'].forEach(add);for(let i=0;i<=5;i++)add('다섯 개 중 '+i+'개를 한 번에 만들었어요');
g='ws';for(const w of WSWK){for(let d=0;d<5;d++){add(w+'주차 '+(d+1)+'일 차례예요');for(let s=0;s<3;s++){const p=wsPage(w,d,s);add(p.title);add(p.ins.replace(/○표/g,'동그라미'))}}add(w+'주차를 다 했어요! 다른 주차를 골라요')}
for(let i=1;i<=12;i++){add(i+'개는 잘했어요!');add(i+'개 맞았어요!')}
['학습지를 해 볼까요?','선 밖으로 많이 나갔어요. 지우개로 지우고 점선 위로 다시 그려 봐요','노란 곳의 점선을 끝까지 따라 그려 봐요','노란 그림을 다시 이어 볼까요?','노란 곳을 다시 볼까요? 틀린 표시는 지우개로 지워요','고쳐서 다 맞았어요!','다시 해서 해냈어요!','다 맞았어요!','참 잘했어요!','최고예요!','멋지게 해냈어요!','별 스티커를 받았어요','오늘의 코스를 다 했어요! 도장 꾹! 별 세 개를 더 받았어요','오늘 코스는 다 했어요. 내일 또 만나요!'].forEach(add);
Object.values(CRD).forEach(c=>['다음은 ','오늘은 '].forEach(p=>add(p+c[0]+'! 초록 단추를 눌러요')));['어려웠던 문제를 모두 해냈어요!','다시 만난 문제를 다 풀었어요!'].forEach(add);
g='jong';add('자음과 모음에 받침까지 넣어서 글자를 만들어요!');WD_JONG.forEach(w=>[...w].forEach(c=>{const [l,v,t]=wdSplit(c),b=wdJoin(l,v),n=wdName(l);add(c+'! 어떤 자음일까요?');add(c);add(n);add(wdName(v));if(t){add(n+'에 어떤 모음을 더하면 '+jo(b,'이','가')+' 될까요?');add(b);add(b+'에 어떤 받침을 넣으면 '+jo(c,'이','가')+' 될까요?');add(wdName(WD_T[t])+' 받침')}else add(n+'에 어떤 모음을 더하면 '+c+'가 될까요?')}));
g='sh';SHK.forEach(([k])=>{for(let n=1;n<=5;n++){add(k+' '+nmK(n)+'를 담아요!');add(k+' '+nmK(n))}});for(let n=1;n<=5;n++)add('동전 '+nmK(n)+'를 내요!');['가게에 왔어요!','담아요','한 개에 동전 하나!','모두 몇 개인지 세어서 동전을 내요!','값을 더하면 모두 얼마일까요? 동전을 내요!','잘 담았어요!','다른 게 들어 있어요. 바구니에서 누르면 빠져요','조금 모자라요','너무 많아요','다시 세어 볼까요?','딱 맞아요! 고맙습니다! 또 오세요!','장보기를 다 했어요!','다음 단계가 열렸어요!','참 잘했어요!'].forEach(add);
g='sy';for(const k in SYW)SYW[k].forEach(w=>add(w[0]));['꼬미를 따라 말해 봐요!','마이크를 쓸 수 없어요. 그래도 큰 소리로 따라 말해 봐요!','잘 안 들렸어요. 조금 더 크게 말해 볼까요?','다시 한 번 말해 볼까요?','다섯 개를 모두 말했어요! 또박또박 잘했어요!'].forEach(add);PRAISE.forEach(add);
g='room';RMI.forEach(x=>{add(x[2]);add(x[2]+'!')});['꼬미 방이에요!','선물을 고를 수 있어요!','예쁘게 꾸며 봐요!','별을 더 모으면 받을 수 있어요!','우와, 새 선물!','안녕! 내 방에 놀러 왔구나!','방이 정말 예뻐요!','고마워요!'].forEach(add);
g='live';TPL.forEach(t=>{add('우와! '+jo(t.n,'이','가')+' 움직여요!');add(t.n+'!')});LVP.forEach(p=>add(p[1]));['내가 색칠한 그림이 움직여요! 그림을 톡 눌러 봐요','그림을 색칠하면 여기서 움직여요! 무엇을 색칠할까요?','안녕! 나는 꼬미야!'].forEach(add);
g='num';[5,10,20].forEach(m=>{for(let x=1;x<m;x++)if(m<20||x>10)add(sino(x)+' 더하기 '+jo(sino(m-x),'은','는')+' '+sino(m)+'!')});
g='play';['꼬미 놀이터! 무엇을 하고 놀까요?','손가락으로 길을 따라가요!','발자국을 따라가 볼까요?','벽이에요. 다른 길로 가요!','도착! 꼬미가 신났어요!','다 했어요! 다음 단계가 열렸어요! 참 잘했어요!','어디에 담을까요?','어디에서 만날 수 있을까요?','같은 것끼리 모아요!','다시 생각해 볼까요?','모두 알맞게 담았어요!','그림을 차례대로 눌러요!','제일 먼저 일어난 일은 무엇일까요?','그다음은 무엇일까요?','음, 그 전에 무슨 일이 있었을까요?','이야기를 완성했어요!','이럴 땐 어떻게 할까요?','다른 방법을 골라 봐요.','오늘은 무슨 요일일까요?','그건 어제예요.','어제 바로 다음 날은 무슨 요일일까요?','맞아요!','창밖을 봐요. 오늘 날씨는 어때요?','밖에 나가면 추울까요, 더울까요?','꼬미가 밖에 나가요.','오늘은 안 어울려요. 다시 골라 봐요.','좋아요!','꼬미도 나갈 준비 끝! 오늘도 신나게 놀아요!','이야기를 만들어요!','새 이야기를 만들까요? 내가 만든 이야기를 다시 들을까요?','이야기가 완성됐어요!'].forEach(add);
MZG.forEach(x=>add('꼬미를 '+x[1]));for(const k in SOK)SOK[k].forEach(n=>{add(n+'!');add(jo(n,'은','는')+' '+k+(SOP.includes(k)?'에서 만날 수 있어요!':'에 담아요!'))});
ODS.forEach(s=>s.slice(2).forEach(x=>add(x[1])));SFQ.forEach(x=>{add(x.q);add(x.y);add(x.n);add(x.a[0]+'.');add(x.b[0]+'.');add('아니면, '+x.a[0]+'.');add('아니면, '+x.b[0]+'.')});
WTD.forEach(d=>{add('어제는 '+jo(d,'이었어요','였어요')+'.');add('오늘은 '+d+'이에요.')});WTW.concat(WTT).forEach(x=>add(x[1]+'!'));[1,2,3].forEach(n=>add('필요한 것을 '+nmK(n)+' 골라 주세요!'));Object.keys(WTI).forEach(x=>add(x+'!'));
MKS.forEach(x=>add(x[0]));[...MKH,...MKF,...MKT].forEach(n=>add(MKN(n)+'!'));MKP.forEach(x=>add(x[1]+'!'));MKE.forEach(x=>add(x[0]+'!'));MKH.forEach(x=>add(MKN(x)+'의 이야기!'));
for(let i=0;i<48;i++)mkPages({h:MKH[i%8],p:i%6,f:MKF[i%8],e:i%5,t:MKT[i%6]}).forEach(x=>add(x[2]));
try{S.kname='';S.fam='';nameL().forEach(add)}catch(e){}
g='du';['둘이 하기! 무엇을 할까요?','같은 그림을 먼저 찾는 사람이 이겨요!','한 번씩 번갈아 가며 짝을 찾아요!','단추를 빨리 톡톡 누르면 줄이 끌려와요!','한 번 더!','와, 똑같아요!','둘 다 정말 잘했어요. 하이파이브!'].forEach(add);DUT.forEach(t=>{add(t+' 차례!');add(t+'이 이겼어요!')});DUP.forEach(n=>{add(jo(n,'을','를')+' 찾아요!');add(jo(n,'을','를')+' 찾았어요!')});
g='bed';BDS.forEach(s=>{add(s[0]);s[2].forEach(add)});add('이제 잘 시간이에요. 조용한 이야기를 들려줄게요.');add('잘 자요.');
g='stars';for(let i=0;i<=200;i++)add('별을 '+i+'개 모았어요');
const o={};for(const k in G)o[k]=[...G[k]];return o};`+h.slice(e0);
fs.writeFileSync(D+'h2.html',h);
(async()=>{const b=await chromium.launch(),p=await b.newPage();p.on('console',m=>console.log('>',m.text()));p.on('pageerror',e=>console.log('ERR',e.message));await p.goto('file://'+D+'h2.html');await p.waitForTimeout(500);await p.addScriptTag({path:'/home/user/kkoma-app/tools/voice.js'});
const G=await p.evaluate(l=>H(l),lits);
const O=await p.evaluate(G=>{const {key,sents}=KKVOICE,base=new Set,out=[];const seen=new Set;
 // 숫자 나열은 쉼표 조각으로 이어 붙여요
 const small=new Set;for(const k of ['core','hangul','abc','wd','jong','sh'])for(const t of G[k]||[])if(!/[,.!?]/.test(t)&&t.length<=8)small.add(key(t));
 for(const g in G)for(const t of G[g])for(const s of sents(t)){const c=s.split(',').map(x=>x.trim()).filter(Boolean);let L=[s];if(c.length>1&&c.every(x=>small.has(key(x))))L=c;for(const x of L){const k=key(x);if(!seen.has(k)&&!/^[A-Za-z+.(]/.test(k)&&!/undefined|○/.test(k)){seen.add(k);out.push({g,k,t:x})}}}return out},G);
fs.writeFileSync(D+'corpus_new.json',JSON.stringify(O,null,0));const c={};O.forEach(x=>{c[x.g]=(c[x.g]||0)+1});console.log(O.length,c,'chars',O.reduce((a,x)=>a+x.k.length,0));
console.log('digits/latin',O.filter(x=>/[0-9A-Za-z]/.test(x.t)).length,O.filter(x=>/[A-Za-z○<>=+×]|undefined|null/.test(x.t)).slice(0,30).map(x=>x.t));
for(const g in c)console.log(g,O.filter(x=>x.g===g).filter((_,i,a)=>i%Math.ceil(a.length/14)===0).map(x=>x.t).join(' | ').slice(0,420));process.exit(0)})().catch(e=>{console.log(e);process.exit(1)});
