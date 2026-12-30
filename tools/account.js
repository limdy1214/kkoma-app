/* 구글 로그인 + 기록 저장(Firestore). 앱 본문은 claude.ai와 같은 모양(window.claude.use)으로 이걸 써요 */
import {initializeApp} from 'firebase/app';
import {initializeAuth,indexedDBLocalPersistence,browserLocalPersistence,browserPopupRedirectResolver,onAuthStateChanged,signInWithPopup,signOut,GoogleAuthProvider,connectAuthEmulator,signInWithCredential} from 'firebase/auth';
import {initializeFirestore,doc,setDoc,onSnapshot,connectFirestoreEmulator,collection,query,where,serverTimestamp,Timestamp} from 'firebase/firestore';
const cfg=window.KK_FIREBASE;
if(cfg&&cfg.apiKey){
 const app=initializeApp(cfg),auth=initializeAuth(app,{persistence:[indexedDBLocalPersistence,browserLocalPersistence],popupRedirectResolver:browserPopupRedirectResolver}),fs=initializeFirestore(app,{});
 if(EMU){connectAuthEmulator(auth,'http://127.0.0.1:9099',{disableWarnings:true});connectFirestoreEmulator(fs,'127.0.0.1',8085)}
 const old=window.KKACCT,IN='kkoma-in';let wait=false;try{wait=localStorage.getItem(IN)==='1'}catch(e){}
 const A=window.KKACCT={email:'',busy:false,msg:'',redraw:old?old.redraw:()=>{}};let first;const ready=new Promise(r=>first=r);
 onAuthStateChanged(auth,u=>{A.email=u?u.email||'구글 계정':'';A.uid=u&&u.uid;wait=false;try{u?localStorage.setItem(IN,'1'):localStorage.removeItem(IN)}catch(e){}if(u)first(u.uid);A.redraw()});
 A.html=small=>wait?'':A.email?(small?'':`<p class="muted">☁️ <b>${A.email.replace(/[<>&"]/g,'')}</b> 구글 계정에 저장 중이에요. 다른 기기에서도 같은 계정으로 로그인하면 이어져요.</p><button class="wide" data-goout>로그아웃</button>`)
  :`<p class="muted">${A.msg||(small?'부모님: 로그인하면 폰을 바꿔도 기록이 남아요':'지금은 이 기기에만 저장돼요. 구글로 로그인하면 폰을 바꿔도 기록이 남아요.')}</p><button class="wide" data-goin>${A.busy?'로그인하는 중…':'구글로 로그인'}</button>`;
 const say=m=>{A.msg=m;A.busy=false;A.redraw()};
 document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-goin],[data-goout]');if(!b)return;e.stopPropagation();e.preventDefault();
  if(b.dataset.goout!=null){signOut(auth).then(()=>location.reload());return}if(A.busy)return;
  A.msg='';const p=new GoogleAuthProvider();p.setCustomParameters({prompt:'select_account'});
  signInWithPopup(auth,p).then(()=>say('')).catch(x=>say({'auth/popup-closed-by-user':'로그인 창이 닫혔어요. 다시 눌러 주세요.','auth/cancelled-popup-request':'','auth/popup-blocked':'로그인 창이 막혔어요. 크롬에서 팝업을 허용해 주세요.','auth/network-request-failed':'인터넷 연결을 확인해 주세요.','auth/unauthorized-domain':'이 주소가 Firebase의 승인된 도메인에 아직 없어요.'}[x.code]??'로그인하지 못했어요 ('+x.code+')'));A.busy=true;A.redraw()},true);
 const D=p=>{const r=doc(fs,p);return{set:v=>setDoc(r,v),onSnapshot:(ok,no)=>onSnapshot(r,{includeMetadataChanges:true},s=>ok({exists:s.exists(),data:()=>s.data(),metadata:s.metadata}),no)}};
 /* 그림첩: users/아이디/pics 에 한 장씩. 지난번 뒤로 바뀐 것만 받아요 */
 A.pics=async()=>{const uid=await ready,C=collection(fs,'users',uid,'pics');return{uid,put:(id,v)=>setDoc(doc(C,id),{...v,s:serverTimestamp()}),
  watch:(since,ok,no)=>onSnapshot(query(C,where('s','>',Timestamp.fromMillis(since))),{includeMetadataChanges:true},q=>{const L=[];let last=0;q.docChanges().forEach(c=>{if(c.type==='removed'||c.doc.metadata.hasPendingWrites)return;const d=c.doc.data();if(!d.s)return;last=Math.max(last,d.s.toMillis());L.push({id:c.doc.id,u:d.u,t:d.t,x:d.x})});ok(L,last,!q.metadata.fromCache)},no)}};
 window.claude={use:async n=>{if(n==='user')return{id:()=>ready};if(n==='db')return{doc:p=>D('users/'+p.split('/')[2])};throw Error('없음')}};
 if(window.KKAR)window.KKAR({pics:A.pics,use:window.claude.use});if(!wait)A.redraw();
 if(EMU)window.KKTEST=s=>signInWithCredential(auth,GoogleAuthProvider.credential(JSON.stringify({sub:s,email:s+'@example.com',email_verified:true})));
}
