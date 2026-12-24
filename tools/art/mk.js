// 1) 그림(webp)  2) 선(가려진 선 제거, 가는 모양은 가운뎃선, 겹선 정리)  3) 바깥 실루엣
const fs=require('fs'),{chromium}=require('playwright');const paper=require('paper-jsdom');paper.setup([32,32]);
const j=require('@iconify-json/fluent-emoji-flat/icons.json'),ch=require('@iconify-json/fluent-emoji-flat/chars.json'),CU=require('./custom.js');const M=JSON.parse(fs.readFileSync('map.json'));
const cp=(e,v)=>[...e].map(c=>c.codePointAt(0).toString(16)).filter(x=>v||x!=='fe0f').join('-');const O={};
const body=n=>CU[n]?CU[n].map(([d,c])=>`<path d="${d}" fill="${c}"/>`).join(''):(k=>j.icons[k].body)(ch[cp(M[n],1)]||ch[cp(M[n],0)]||ch[cp(M[n],0)+'-fe0f']);
const only=process.argv[2]?process.argv[2].split(','):null;
const signed=(c)=>Math.abs(c.area);
function center(c){ // 가늘고 닫힌 모양 → 가운뎃선
 const L=c.length,A=Math.abs(c.area),w=2*A/L;if(w>1.05||L<2.4||L/w<5)return null;const N=80,p=[...Array(N)].map((_,i)=>c.getPointAt(L*i/N));
 let best=null;for(let i=0;i<N;i++){const a=c.getPointAt(L*i/N),b=c.getPointAt((L*i/N+L/2)%L);// 양끝: 이웃과 가장 뾰족한 곳
  let s=0;for(let k=1;k<=N/2-1;k++){const u=p[(i+k)%N],v=p[(i-k+N)%N];s+=u.getDistance(v)}if(!best||s<best.s)best={s,i}}
 const i=best.i,mid=[];for(let k=0;k<=N/2;k++){const u=p[(i+k)%N],v=p[(i-k+N)%N];mid.push(u.add(v).divide(2))}
 if(best.s/(N/2)>1.9)return null;const q=new paper.Path({segments:mid,insert:false});q.simplify(.02);return q}
for(const n of only||[...Object.keys(M),...Object.keys(CU)]){
 const g=paper.project.importSVG(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32">${body(n)}</svg>`,{insert:false,expandShapes:true}),L=[];
 g.getItems({match:x=>(x instanceof paper.Path&&!(x.parent instanceof paper.CompoundPath))||x instanceof paper.CompoundPath}).forEach(x=>{if(x.clipMask)return;if(!x.fillColor&&!x.strokeColor)return;const m=x.clone({insert:false});L.push({p:m,f:!!x.fillColor,op:x.opacity})});
 let sil=null;L.forEach(s=>{if(s.f)try{let q=s.p.clone({insert:false});q.closed=true;sil=sil?sil.unite(q,{insert:false}):q}catch(e){}});
 let lines=[];L.forEach((s,i)=>{if(s.op<.35)return;const kids=s.p.children?[...s.p.children]:[s.p];
  kids.forEach((k,ki)=>{let c=k.clone({insert:false});if(s.f)c.closed=true;const A=Math.abs(c.area);if(s.f&&A<.1)return;const inside=kids.some((o,oi)=>oi!==ki&&Math.abs(o.area)>A&&o.contains(c.getPointAt(0))&&o.contains(c.getPointAt(c.length/2))),hasHole=kids.some((o,oi)=>oi!==ki&&Math.abs(o.area)<A&&c.contains(o.getPointAt(0))&&c.contains(o.getPointAt(o.length/2)));
   const ce=s.f&&!inside&&!hasHole?center(c):null;let ls=[ce||c];
   for(const u of L.slice(i+1)){if(!u.f||u.op<.6)continue;const nx=[];for(const l of ls){try{const r=l.subtract(u.p,{trace:false,insert:false});(r.children?[...r.children]:[r]).forEach(z=>{if(z.length>.3)nx.push(z)})}catch(e){nx.push(l)}}ls=nx}
   ls.forEach(l=>lines.push({l,A,ce:!!ce}))})});
 // 큰 것부터 두고, 바로 옆을 나란히 지나는 겹선은 지움
 lines.sort((a,b)=>b.l.length-a.l.length);const kept=[],pts=[];
 for(const o of lines){const c=o.l,Ln=c.length;if(Ln<1.6)continue;const st=.25,K=Math.max(4,Math.round(Ln/st)),P=[];for(let i=0;i<=K;i++){const t=Math.min(Ln,Ln*i/K),q=c.getPointAt(t),tg=c.getTangentAt(t);if(!q||!tg)continue;P.push({q,tg,bad:pts.some(z=>Math.abs(z.x-q.x)<.95&&Math.abs(z.y-q.y)<.95&&z.d.getDistance(q)<.95&&Math.abs(z.t.dot(tg))>.8)})}
  const bad=P.filter(x=>x.bad).length;let out=[];
  if(!bad)out=[c];else if(bad<P.length){let run=[];const runs=[];P.forEach(x=>{if(x.bad){if(run.length)runs.push(run);run=[]}else run.push(x.q)});if(run.length)runs.push(run);if(c.closed&&runs.length>1&&!P[0].bad&&!P[P.length-1].bad){const z=runs.pop();runs[0]=z.concat(runs[0])}
   runs.filter(r=>r.length*st>1.5).forEach(r=>{const q=new paper.Path({segments:r,insert:false});q.simplify(.004);out.push(q)})}
  out.forEach(z=>{kept.push({z,A:o.A,ce:o.ce})});P.filter(x=>!x.bad).forEach(x=>pts.push({x:x.q.x,y:x.q.y,d:x.q,t:x.tg}))}
 // 살짝 떨어진 끝은 옆 선에 붙여요 (색칠할 때 새지 않게)
 kept.forEach((k,i)=>{if(k.ce||k.z.closed)return;for(const end of [0,1]){const e=end?k.z.lastSegment.point:k.z.firstSegment.point;let b=null;kept.forEach((o,j)=>{if(j===i||o.ce)return;const q=o.z.getNearestPoint(e),d=q.getDistance(e);if(!b||d<b.d)b={d,q}});const own=k.z.length>4?(end?k.z.firstSegment.point:k.z.lastSegment.point):null;if(own&&own.getDistance(e)<Math.min(1.7,b?b.d:9))b={d:own.getDistance(e),q:own};if(b&&b.d>.06&&b.d<1.7){end?k.z.add(b.q):k.z.insert(0,b.q)}}});
 const r1=s=>s.replace(/-?\d*\.?\d+(e-?\d+)?/g,m=>+(+m).toFixed(1));
 const tr=z=>{const q=z.clone({insert:false});q.scale(16.5,[0,0]);q.translate([36,36]);return r1(q.pathData)};
 // 실루엣: 구멍 없이 큰 덩어리만
 const big=(sil.children?[...sil.children]:[sil]).filter(c=>Math.abs(c.area)>.5&&c.clockwise===(sil.children?[...sil.children].sort((a,b)=>Math.abs(b.area)-Math.abs(a.area))[0].clockwise:c.clockwise));
 O[n]={sil:big.map(tr).join(''),l:kept.map(k=>{const b=k.z.bounds;return{d:tr(k.z),w:+Math.max(b.width,b.height).toFixed(1),x:+(b.center.x).toFixed(1),y:+(b.center.y).toFixed(1),ce:k.ce}})}}
if(!only)fs.writeFileSync('lines.json',JSON.stringify(O));
console.log('n',Object.keys(O).length,Object.entries(O).map(([n,o])=>n+o.l.length).join(' '));
(async()=>{const b=await chromium.launch();const names=Object.keys(O),PER=20,HUE=i=>`hsl(${i*137.5%360} 85% 40%)`;
 await Promise.all([...Array(Math.ceil(names.length/PER))].map(async(_,pg)=>{const p=await b.newPage({viewport:{width:1500,height:1230}});await p.setContent('<body style="margin:0;background:#fff"><div style="display:grid;grid-template-columns:repeat(5,1fr)">'+names.slice(pg*PER,pg*PER+PER).map(n=>`<div style="text-align:center;font-size:15px"><svg viewBox="0 0 600 600" width=290>${O[n].l.map((x,i)=>`<path d="${x.d}" fill="none" stroke="${HUE(i)}" stroke-width="7" stroke-linecap="round"/>`).join('')}${O[n].l.map((x,i)=>`<text x="${x.x*16.5+36+(x.w>15?-40+i*12:0)}" y="${x.w>15?(x.y*16.5+36+x.w*8.2-6+i*3):x.y*16.5+36+8}" font-size="26" font-weight="900" text-anchor="middle" fill="${HUE(i)}" stroke="#fff" stroke-width="6" paint-order="stroke">${i}</text>`).join('')}</svg><br>${n}</div>`).join('')+'</div>');await p.screenshot({path:`num${only?'x':pg}.png`})}));
 // 직접 그린 7가지를 입체로
 const F3=`<filter id="p" x="-10%" y="-10%" width="120%" height="120%" color-interpolation-filters="sRGB"><feGaussianBlur in="SourceAlpha" stdDeviation="7" result="b"/><feDiffuseLighting in="b" surfaceScale="9" diffuseConstant="1.02" lighting-color="#ffffff" result="l"><feDistantLight azimuth="235" elevation="62"/></feDiffuseLighting><feComposite in="SourceGraphic" in2="l" operator="arithmetic" k1="1.02" k2=".12" k3="0" k4="0" result="m"/><feSpecularLighting in="b" surfaceScale="6" specularConstant=".32" specularExponent="16" lighting-color="#fff" result="s"><feDistantLight azimuth="235" elevation="55"/></feSpecularLighting><feComposite in="m" in2="s" operator="arithmetic" k1="0" k2="1" k3=".55" k4="0"/><feComposite in2="SourceAlpha" operator="in"/></filter>`;
 fs.mkdirSync('img',{recursive:true});const p=await b.newPage({viewport:{width:512,height:512}});for(const n in CU){await p.setContent(`<body style="margin:0;background:transparent"><svg viewBox="0 0 32 32" width="512" height="512" style="display:block"><defs><filter id="p" x="-10%" y="-10%" width="120%" height="120%" color-interpolation-filters="sRGB"><feGaussianBlur in="SourceAlpha" stdDeviation=".95" result="b"/><feDiffuseLighting in="b" surfaceScale="2.1" diffuseConstant="1.12" lighting-color="#fffaf6" result="l"><feDistantLight azimuth="250" elevation="64"/></feDiffuseLighting><feComposite in="SourceGraphic" in2="l" operator="arithmetic" k1=".62" k2=".4" k3="0" k4="0" result="m"/><feGaussianBlur in="SourceAlpha" stdDeviation=".7" result="b2"/><feSpecularLighting in="b2" surfaceScale="1.6" specularConstant=".28" specularExponent="9" lighting-color="#fff" result="s"><feDistantLight azimuth="250" elevation="52"/></feSpecularLighting><feComposite in="m" in2="s" operator="arithmetic" k1="0" k2="1" k3=".42" k4="0"/><feComposite in2="SourceAlpha" operator="in"/></filter></defs>${CU[n].map(([d,c])=>`<path d="${d}" fill="${c==='#ffffff'?'#f1f6ff':c}" filter="url(#p)"/>`).join('')}</svg>`);await p.screenshot({path:`img/${n}.png`,omitBackground:true})}
 await b.close()})();
