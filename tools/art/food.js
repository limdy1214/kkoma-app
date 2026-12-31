// 요리 놀이 그림: node food.js <fluent-emoji-3d assets 폴더> <나올 폴더> → out.json을 pics.js의 PIMG에 더해요
const {chromium}=require('playwright'),fs=require('fs');
const A=process.argv[2],U=process.argv[3],b=f=>'data:image/webp;base64,'+fs.readFileSync(A+'/'+f).toString('base64'),im=(f,x,y,s)=>`<image href="${b(f)}" x="${x}" y="${y}" width="${s}" height="${s}"/>`;
const D='<defs><radialGradient id="pt" cx=".35" cy=".3" r=".9"><stop offset="0" stop-color="#c4564e"/><stop offset="1" stop-color="#6e1f22"/></radialGradient></defs>';
/* 팥: 동글동글한 팥알 무더기 */
const B=[[40,166],[72,172],[104,174],[136,172],[168,166],[54,140],[86,146],[120,147],[152,141],[70,114],[104,118],[137,114],[88,90],[120,90],[104,66]];
const O={팥:'<ellipse cx="104" cy="186" rx="88" ry="10" fill="#0002"/>'+B.map(([x,y],i)=>`<g transform="translate(${x} ${y}) rotate(${i*53%70-35})"><ellipse rx="22" ry="17" fill="url(#pt)" stroke="#4d1416" stroke-width="2"/><ellipse cx="-7" cy="-6" rx="6" ry="3.500" fill="#fff" opacity=".45"/><path d="M8 -4v8" stroke="#ffe3d2" stroke-width="3" stroke-linecap="round"/></g>`).join(''),
 '🥪':im('1f96a.webp',0,-4,208),'🫐':im('1fad0.webp',0,-4,208)};
(async()=>{const br=await chromium.launch(),p=await br.newPage({viewport:{width:208,height:208}}),out={};for(const n of Object.keys(O)){await p.setContent(`<body style="margin:0;background:transparent"><svg xmlns="http://www.w3.org/2000/svg" width="208" height="208" viewBox="0 -4 208 212">${D}${O[n]}</svg>`);await p.waitForTimeout(150);const png=await p.screenshot({omitBackground:true});
const w=await p.evaluate(async s=>{const i=new Image;i.src=s;await i.decode();const c=document.createElement('canvas');c.width=c.height=208;c.getContext('2d').drawImage(i,0,0);return c.toDataURL('image/webp',.9)},'data:image/png;base64,'+png.toString('base64'));out[n]=w.split(',')[1]}
fs.writeFileSync(U+'/out.json',JSON.stringify(out));await p.setViewportSize({width:1050,height:430});await p.setContent('<body style="margin:0;background:#cfe9f6">'+Object.keys(out).map(n=>`<img width=208 src="data:image/webp;base64,${out[n]}">`).join(''));await p.waitForTimeout(200);await p.screenshot({path:U+'/all.png'});await br.close()})();
