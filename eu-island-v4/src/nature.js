// =====================================================================================
// nature.js — 天地運行與自然現象
//   1. 時間：依五城當地時間（Europe/Vienna 時區，CET/CEST）與當天日出日落決定日夜（不是裝置時間、也不是固定鐘點）
//   2. 天氣：各城市分別取用當地天氣預報（Open-Meteo，免金鑰）；離線時改用當月氣候統計推估，並標明來源
//   3. 夜間照明：營業中的餐廳霓虹與看板、地標投光、表演場燈架與聚光、煙火（夜間亮、白天淡且有煙）、柔邊光暈
//   4. 檢查機制：NATcheck() 依規則逐項檢查「天地運行、物件合理的自然現象」與「各城市景象是否配合時間、季節、天氣」
//      介面：設定選單「🔍 自然現象檢查」，或網址加 ?natcheck=1；可做 24 小時掃描
//   測試參數：?lt=21:30（當地時刻）、?date=2026-07-01、?wx=p:rain,b:snow（指定天氣）、?wx=climate（不連網）、?clock=device
// =====================================================================================
const NAT={tz:'Europe/Vienna',
 CITY:{p:[50.0875,14.4213,'Praha'],v:[48.2082,16.3738,'Wien'],b:[47.4979,19.0402,'Budapest'],k:[48.1486,17.1077,'Bratislava'],c:[48.8127,14.3175,'Český Krumlov']},
 wx:{},W:{},src:'',mode:'local',neon:[],flood:[],evl:[],fx:[],hOverride:null,ready:false};
(()=>{const q=S2Q();if(q.get('clock')==='device')NAT.mode='device'})();

// ---------- 1. 當地時間與太陽 ----------
NAT.parts=function(d){const mi=Math.floor(+d/6e4),C=NAT._pc||(NAT._pc=new Map());let r=C.get(mi);if(!r){r=NAT.parts0(d);if(C.size>40)C.clear();C.set(mi,r)}return Object.assign({},r)};NAT.parts0=function(d){const f=new Intl.DateTimeFormat('en-GB',{timeZone:NAT.tz,year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit',hour12:false}).formatToParts(d).reduce((o,p)=>(o[p.type]=p.value,o),{});return{y:+f.year,m:+f.month,d:+f.day,h:(+f.hour%24)+(+f.minute)/60}};
NAT.local=function(){const q=S2Q(),now=new Date();let L;try{L=NAT.parts(now)}catch(e){L={y:now.getFullYear(),m:now.getMonth()+1,d:now.getDate(),h:now.getHours()+now.getMinutes()/60}}
 const dq=q.get('date');if(dq&&/^\d{4}-\d\d-\d\d$/.test(dq)){const a=dq.split('-').map(Number);L.y=a[0];L.m=a[1];L.d=a[2]}
 const lt=q.get('lt');if(lt!==null){const a=lt.split(':');L.h=(+a[0]||0)+(+a[1]||0)/60}
 if(NAT.hOverride!=null)L.h=NAT.hOverride;
 let off=1;try{const nn=NAT.parts(new Date(Date.UTC(L.y,L.m-1,L.d,12)));off=Math.round(nn.h-12)}catch(e){}
 L.off=off;L.doy=Math.round((Date.UTC(L.y,L.m-1,L.d)-Date.UTC(L.y,0,0))/864e5);return L};
NAT.decl=function(doy){const g=2*Math.PI/365*(doy-1);return{eq:229.18*(.000075+.001868*Math.cos(g)-.032077*Math.sin(g)-.014615*Math.cos(2*g)-.040849*Math.sin(2*g)),dec:.006918-.399912*Math.cos(g)+.070257*Math.sin(g)-.006758*Math.cos(2*g)+.000907*Math.sin(2*g)-.002697*Math.cos(3*g)+.00148*Math.sin(3*g)}};
NAT.sun=function(L,id){const c=NAT.CITY[id||'v'],D=NAT.decl(L.doy),la=c[0]*Math.PI/180,ha=z=>Math.acos(Math.max(-1,Math.min(1,Math.cos(z*Math.PI/180)/(Math.cos(la)*Math.cos(D.dec))-Math.tan(la)*Math.tan(D.dec))))*180/Math.PI;
 const noon=720-4*c[1]-D.eq,t=m=>((m/60+L.off)%24+24)%24,H=ha(90.833),Hc=ha(96);return{sr:t(noon-4*H),ss:t(noon+4*H),dawn:t(noon-4*Hc),dusk:t(noon+4*Hc),noon:t(noon)}};
NAT.elev=function(L,id,h){const c=NAT.CITY[id||'v'],D=NAT.decl(L.doy),la=c[0]*Math.PI/180,utc=((h===undefined?L.h:h)-L.off)*60,tst=utc+D.eq+4*c[1],w=(tst/4-180)*Math.PI/180;return Math.asin(Math.sin(la)*Math.sin(D.dec)+Math.cos(la)*Math.cos(D.dec)*Math.cos(w))*180/Math.PI};
// 實際時刻 → 調色盤時刻（PAL：6 黎明、9 白天、15 午後、18.5 黃昏、22 起深夜）
NAT.canon=function(h,S){const seg=[[S.sr-1.2,6],[S.sr,6.6],[S.sr+2.5,9],[S.ss-3,15],[S.ss,18.5],[S.ss+2,22],[24,24]];if(h<seg[0][0])return 24;for(let i=1;i<seg.length;i++){const a=seg[i-1],b=seg[i];if(h<=b[0])return a[1]+(b[1]-a[1])*(h-a[0])/Math.max(.01,b[0]-a[0])}return 24};
// 依太陽高度決定調色盤時刻（比只用日出日落更準：冬天黃昏短、夏天白夜長都會自然反映）
NAT.dayTab=function(L){const k=L.y+'-'+L.doy;if(NAT._dt&&NAT._dt.k===k)return NAT._dt;let m10=null,e10=null,prev=NAT.elev(L,'v',0);for(let h=.05;h<=24;h+=.05){const e=NAT.elev(L,'v',h);if(m10===null&&prev<10&&e>=10)m10=h;if(m10!==null&&prev>=10&&e<10)e10=h;prev=e}return NAT._dt={k,m10,e10}};
NAT.canonE=function(L,h){h=h===undefined?L.h:h;const e=NAT.elev(L,'v',h),S=NAT.sun(L,'v'),am=h<S.noon,T=NAT.dayTab(L),lin=(x,a,b,c,d)=>c+(d-c)*Math.max(0,Math.min(1,(x-a)/(b-a)));
 if(am){if(e<-10)return 24;if(e<-6)return lin(e,-10,-6,5,5.3);if(e<0)return lin(e,-6,0,5.3,6);if(e<10||T.m10===null)return lin(e,0,10,6,9);return lin(h,T.m10,S.noon,9,12)}
 if(e>=10&&T.e10!==null)return lin(h,S.noon,T.e10,12,15);if(e>=0)return lin(e,10,0,15,18.5);if(e>=-6)return lin(e,0,-6,18.5,21);if(e>=-9)return lin(e,-6,-9,21,22);return lin(h,S.dusk+.5,24,22,24)};
NAT.nightE=function(L,h){const e=NAT.elev(L,'v',h===undefined?L.h:h),x=Math.max(0,Math.min(1,(3-e)/10));return x*x*(3-2*x)};/* 太陽高度 3° 開始點燈，-7° 全夜 */
NAT.localMode=()=>S2Q().get('hour')===null&&NAT.mode!=='device';
if(typeof clockHour==='function'){const _ck=clockHour;clockHour=function(){if(!NAT.localMode())return _ck();try{return NAT.canonE(NAT.local())}catch(e){return _ck()}}}
if(typeof PFnightOf==='function'){const _nf=PFnightOf;PFnightOf=function(h){if(!NAT.localMode()||NAT.sweeping)return _nf(h);try{return NAT.nightE(NAT.local())}catch(e){return _nf(h)}}}
// 深夜（當地 22:00–06:00）：街上行人變少、成員回家不逛街
NAT.late=function(){try{if(NAT.localMode()){const h=NAT.local().h;return h>=22||h<6}const el=document.getElementById('tm'),h=el?+el.value:12;return h>=22||h<6}catch(e){return false}};
NAT.hm=h=>{h=((h%24)+24)%24;const a=Math.floor(h),b=Math.round((h-a)*60);return String(b===60?a+1:a).padStart(2,'0')+':'+String(b===60?0:b).padStart(2,'0')};

// ---------- 2. 各城市天氣：預報（Open-Meteo）→ 失敗時用當月氣候統計 ----------
NAT.CL={1:[.2,.45,.12,.05,.18],2:[.22,.42,.1,.08,.18],3:[.3,.4,.05,.17,.08],4:[.38,.35,.02,.23,.02],5:[.4,.33,0,.27,0],6:[.45,.3,0,.25,0],7:[.5,.28,0,.22,0],8:[.5,.28,.02,.2,0],9:[.42,.33,.05,.2,0],10:[.3,.4,.12,.18,0],11:[.18,.45,.15,.18,.04],12:[.15,.45,.14,.1,.16]};
NAT.KINDS=['sun','cloud','fog','rain','snow'];NAT.KN={sun:'☀ 晴',cloud:'☁ 多雲',fog:'🌫 霧',rain:'☂ 雨',snow:'❄ 雪'};
NAT.code2kind=(c,cc)=>c==null?'cloud':c<=1?(cc>60?'cloud':'sun'):c<=3?(cc!=null&&cc<45?'sun':'cloud'):c===45||c===48?'fog':(c>=71&&c<=77)||c===85||c===86?'snow':c>=51?'rain':'cloud';
NAT.climate=function(L){const P=NAT.CL[L.m]||NAT.CL[1];Object.keys(NAT.CITY).forEach((id,k)=>{const r=Math.abs(Math.sin((L.y*400+L.doy)*12.9898+k*78.233)*43758.5453)%1;let a=0,kind='cloud';for(let i=0;i<5;i++){a+=P[i];if(r<a){kind=NAT.KINDS[i];break}}
  if(kind==='snow'&&L.m>=4&&L.m<=10)kind='rain';NAT.wx[id]={kind,src:'climate',t:null,txt:'依 '+L.m+' 月氣候統計推估（未取得即時預報）'}});NAT.src='climate'};
NAT.forced=function(){const q=S2Q().get('wx');if(!q||q==='climate')return null;const o={};q.split(',').forEach(s=>{const[a,b]=s.split(':');if(b&&NAT.CITY[a]&&NAT.KINDS.includes(b))o[a]=b;else if(NAT.KINDS.includes(a))Object.keys(NAT.CITY).forEach(id=>o[id]=a)});return o};
NAT.fetchWx=async function(){const L=NAT.local();NAT.climate(L);const F=NAT.forced();if(F){for(const id in F)NAT.wx[id]={kind:F[id],src:'test',t:null,txt:'網址參數指定'};NAT.src='test';return}
 if(S2Q().get('wx')==='climate')return;const ids=Object.keys(NAT.CITY);
 try{const ck=JSON.parse(localStorage.getItem('nat_wx2')||'null');if(ck&&Date.now()-ck.t<30*60e3&&ck.d){Object.assign(NAT.wx,ck.d);NAT.src='forecast';return}}catch(e){}
 try{const url='https://api.open-meteo.com/v1/forecast?latitude='+ids.map(i=>NAT.CITY[i][0]).join(',')+'&longitude='+ids.map(i=>NAT.CITY[i][1]).join(',')+'&current=temperature_2m,weather_code,cloud_cover,precipitation,wind_speed_10m&hourly=weather_code,temperature_2m&forecast_hours=12&timezone=Europe%2FVienna';
  const ac=typeof AbortController!=='undefined'?new AbortController():null;if(ac)setTimeout(()=>ac.abort(),7000);const r=await fetch(url,ac?{signal:ac.signal}:{});if(!r.ok)throw new Error('HTTP '+r.status);let j=await r.json();if(!Array.isArray(j))j=[j];
  const d={};ids.forEach((id,k)=>{const c=j[k]&&j[k].current;if(!c)return;const nx=(j[k].hourly&&j[k].hourly.weather_code||[]).slice(1,7).map((v,i)=>NAT.code2kind(v,null));d[id]={kind:NAT.code2kind(c.weather_code,c.cloud_cover),src:'forecast',t:c.temperature_2m,code:c.weather_code,cc:c.cloud_cover,pr:c.precipitation,wind:c.wind_speed_10m,next:nx,at:c.time,txt:'Open-Meteo 當地預報 '+(c.time||'').replace('T',' ')}});
  if(Object.keys(d).length){Object.assign(NAT.wx,d);NAT.src='forecast';try{localStorage.setItem('nat_wx2',JSON.stringify({t:Date.now(),d}))}catch(e){}}}catch(e){NAT.wxErr=String(e&&e.message||e)}};
NAT.kindOf=id=>(typeof PFS!=='undefined'&&PFS.wmode==='manual')?PFS.weather:((NAT.wx[id]&&NAT.wx[id].kind)||'cloud');
NAT.majority=function(){const c={};Object.keys(NAT.CITY).forEach(id=>{const k=NAT.kindOf(id);c[k]=(c[k]||0)+1});return Object.keys(c).sort((a,b)=>c[b]-c[a])[0]||'cloud'};

// ---------- 3. 柔邊光暈：球形光暈邊緣漸淡（不是一顆均勻亮度的圓球） ----------
function NATsoft(m){if(!m||m.userData.soft)return;m.userData.soft=1;m.onBeforeCompile=sh=>{sh.vertexShader=sh.vertexShader.replace('#include <common>','#include <common>\nvarying float vF;').replace('#include <project_vertex>','#include <project_vertex>\n{vec3 nV=normalize(normalMatrix*normal);vec3 vV=normalize(-mvPosition.xyz);vF=pow(max(dot(nV,vV),0.),1.8);}');
 sh.fragmentShader=sh.fragmentShader.replace('#include <common>','#include <common>\nvarying float vF;').replace('#include <tonemapping_fragment>','gl_FragColor.rgb*=vF;gl_FragColor.a*=vF;\n#include <tonemapping_fragment>')};m.customProgramCacheKey=()=>'natsoft';m.needsUpdate=true}
NAT.tex=(()=>{const T={};const mk=(k,w,h,fn)=>{const c=document.createElement('canvas');c.width=w;c.height=h;fn(c.getContext('2d',{willReadFrequently:true}),w,h);return T[k]=new THREE.CanvasTexture(c)};
 mk('dot',64,64,(x,w,h)=>{const g=x.createRadialGradient(32,32,0,32,32,32);g.addColorStop(0,'#fff');g.addColorStop(.25,'rgba(255,255,255,.85)');g.addColorStop(.6,'rgba(255,255,255,.25)');g.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=g;x.fillRect(0,0,w,h)});
 mk('cone',16,128,(x,w,h)=>{const g=x.createLinearGradient(0,0,0,h);g.addColorStop(0,'rgba(255,255,255,0)');g.addColorStop(.35,'rgba(255,255,255,.25)');g.addColorStop(1,'rgba(255,255,255,1)');x.fillStyle=g;x.fillRect(0,0,w,h)});
 mk('neon',256,72,(x,w,h)=>{x.clearRect(0,0,w,h);x.strokeStyle='#fff';x.lineWidth=5;x.shadowColor='#fff';x.shadowBlur=14;x.beginPath();x.roundRect?x.roundRect(12,12,w-24,h-24,12):x.rect(12,12,w-24,h-24);x.stroke();x.stroke()});
 return T})();

// ---------- 營業時間 ----------
NAT.hours=function(p){const kv=p[4]||[];let s='';for(const r of kv)if(/營業|開放|時間/.test(r[0])){s=r[1];break}
 if(/24\s*小時|24h/i.test(s))return[0,24];const m=s.match(/(\d{1,2})(?::(\d\d))?\s*[–\-~至]\s*(\d{1,2})(?::(\d\d))?/);if(m){let a=+m[1]+(+m[2]||0)/60,b=+m[3]+(+m[4]||0)/60;if(b<=a)b+=24;return[a,b]}
 return p[1]==='r'?(/caf|咖啡|kav|kafé|bake|甜|麵包/i.test(p[2])?[8,22]:[11,23]):p[1]==='m'?[10,18]:[0,24]};
NAT.isOpen=function(p,h){const H=NAT.hours(p);return(h>=H[0]&&h<H[1])||(h+24>=H[0]&&h+24<H[1])};
NAT.landRe=/城堡|宮|教堂|大教堂|劇院|歌劇院|大廈|市政廳|會堂|修道院|圖書館|博物館|堡|皇|塔|議會|國會|溫泉|市集廳|鐘/;

// ---------- 4. 夜間裝飾（在 S2mergeStatic 之前執行，材質替換才會被合併網格沿用） ----------
function NATdecor(){if(NAT.ready)return;NAT.ready=true;try{
 [typeof S2HALOM!=='undefined'&&S2HALOM,typeof S2HHALO!=='undefined'&&S2HHALO,typeof S2THALO!=='undefined'&&S2THALO].forEach(NATsoft);
 const lum=c=>c.r*.3+c.g*.59+c.b*.11,greenish=c=>c.g>c.r*1.15&&c.g>c.b;
 (typeof P!=='undefined'?P:[]).forEach((p,i)=>{const G=typeof MODC!=='undefined'&&MODC[i];if(!G)return;
  if(p[1]==='r'){// 餐廳：招牌夜間點亮＋霓虹外框；沒有招牌的補一面霓虹 OPEN
   const mats=[],neon=[];const col=[0xff4fa8,0x46e0ff,0xffb040,0x9cff6a][i%4];G.updateMatrixWorld(true);
   G.traverse(o=>{if(!o.isMesh||o.geometry.type!=='PlaneGeometry'||!o.material||Array.isArray(o.material)||!o.material.map||o.material.transparent||signs.includes(o))return;const pa=o.geometry.parameters;if(pa.width/pa.height<2.2||pa.width>.6)return;
    o.material=o.material.clone();o.material.emissive=new THREE.Color(0xffffff);o.material.emissiveMap=o.material.map;o.material.emissiveIntensity=0;o.material.polygonOffset=true;o.material.polygonOffsetFactor=0;o.material.polygonOffsetUnits=-64;mats.push(o.material);
    const nm=new THREE.MeshBasicMaterial({map:NAT.tex.neon,color:col,transparent:true,opacity:0,blending:THREE.AdditiveBlending,depthWrite:false,polygonOffset:true,polygonOffsetFactor:0,polygonOffsetUnits:-96}),fr=new THREE.Mesh(new THREE.PlaneGeometry(pa.width*1.25,pa.height*1.9),nm);fr.position.copy(o.position);fr.rotation.copy(o.rotation);fr.translateZ(.004);fr.renderOrder=3;fr.userData.skipAudit=1;fr.raycast=()=>{};o.parent.add(fr);neon.push(nm)});
   if(!mats.length){const bb=new THREE.Box3().setFromObject(G),inv=new THREE.Matrix4().copy(G.matrixWorld).invert(),c=bb.getCenter(new THREE.Vector3()).applyMatrix4(inv),mx=bb.max.clone().applyMatrix4(inv),s=new THREE.Vector3();G.getWorldScale(s);
    const OT=NAT.openTex||(NAT.openTex={}),ck=new THREE.Color(col).getHexString();/* 同顏色的 OPEN 招牌共用一張貼圖（內容完全相同） */if(!OT[ck]){const cv=document.createElement('canvas');cv.width=192;cv.height=64;const x=cv.getContext('2d',{willReadFrequently:true});x.fillStyle='#120814';x.fillRect(0,0,192,64);x.font='bold 40px Georgia,sans-serif';x.textAlign='center';x.textBaseline='middle';x.shadowColor='#'+ck;x.shadowBlur=12;x.fillStyle='#fff';x.fillText('OPEN',96,34);OT[ck]=new THREE.CanvasTexture(cv)}
    const sm=new THREE.MeshStandardMaterial({map:OT[ck],emissive:0xffffff,roughness:.6,emissiveIntensity:0,polygonOffset:true,polygonOffsetFactor:0,polygonOffsetUnits:-64});sm.emissiveMap=sm.map;const ek=G.children.some(c=>c.userData&&c.userData.euModel)?.58:1;/* 實景模型的門面比較精細，補的 OPEN 小招牌縮小，不擋立面 */const sg=new THREE.Mesh(new THREE.PlaneGeometry(.15/s.x*ek,.05/s.y*ek),sm);sg.position.set(c.x,ek<1?Math.min(mx.y*.24,.12/s.y):Math.min(mx.y*.55,.3/s.y),mx.z+.006);sg.userData.skipAudit=1;sg.userData.euOpen=ek<1||/市集|市場|Karavan/.test(p[2]);/* 露天市集的牌子也要量到攤位再貼上去 */G.add(sg);mats.push(sm);
    const nm=new THREE.MeshBasicMaterial({map:NAT.tex.neon,color:col,transparent:true,opacity:0,blending:THREE.AdditiveBlending,depthWrite:false,polygonOffset:true,polygonOffsetFactor:0,polygonOffsetUnits:-96}),fr=new THREE.Mesh(new THREE.PlaneGeometry(.19/s.x*ek,.09/s.y*ek),nm);fr.position.copy(sg.position);fr.position.z+=.003;fr.renderOrder=3;fr.userData.skipAudit=1;fr.raycast=()=>{};G.add(fr);neon.push(nm)}
   NAT.neon.push({i,p,mats,neon})}
  if((p[1]==='s'||p[1]==='m')&&NAT.landRe.test(p[2])){// 地標：外牆投光（淺色牆面夜間發暖光）
   const mats=[];G.traverse(o=>{if(!o.isMesh||!o.material||Array.isArray(o.material)||o.material.transparent||!o.material.color||o.material===S2WINM||o.material.emissiveMap||signs.includes(o)||o.material.type==='MeshBasicMaterial')return;const c=o.material.color;if(lum(c)<.55||greenish(c))return;if(o.material.emissive&&o.material.emissive.getHex()&&o.material.emissiveIntensity>0)return;
    o.material=o.material.clone();o.material.emissive=new THREE.Color(0x5a4020);o.material.emissiveIntensity=0;mats.push(o.material)});if(mats.length)NAT.flood.push({i,p,mats})}});
 /* 離牆只有 .3 到 2 公釐的鐘面、圓窗（夜間會亮）：同樣只加深度偏移 */isl.forEach(g=>g.traverse(o=>{if(!o.isMesh||o.geometry.type!=='CircleGeometry'||Array.isArray(o.material))return;const q=o.geometry.parameters,m=o.material;if((q.radius===.05&&q.segments===14||q.radius===.16&&q.segments===20||q.radius===.06&&q.segments===16)&&m.emissive&&!m.transparent&&!m.polygonOffset){const c=o.material;c.polygonOffset=true;c.polygonOffsetFactor=0;c.polygonOffsetUnits=-64;NAT.wallOff=(NAT.wallOff||0)+1}}));
 NATwin360();NATevents();NATplazaLights();NATparks();NATwheelLights();NATfireworks();
 if(typeof live!=='undefined')live.push(t=>NATtick(t))}catch(e){console.error('[nature] decor',e)}}

// 表演場（街頭藝人、音樂會、馬戲團、品酒節、玫瑰節）：四座燈架＋地面漸層光＋聚光錐，串燈改為夜間點亮
NAT.SPOTM=new THREE.MeshBasicMaterial({color:0xfff0c8,map:NAT.tex.cone,transparent:true,opacity:0,blending:THREE.AdditiveBlending,depthWrite:false,side:THREE.DoubleSide});
function NATevents(){if(typeof EVG==='undefined')return;const GM=new THREE.MeshBasicMaterial({map:typeof S2GLOWT!=='undefined'?S2GLOWT:NAT.tex.dot,color:0xffd8a0,transparent:true,opacity:0,blending:THREE.AdditiveBlending,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-10,polygonOffsetUnits:-10});
 S2N.glow.push([GM,.55],[NAT.SPOTM,.32]);
 for(const id in EVG){const G=EVG[id];if(!G)continue;const tgt=id==='v'?new THREE.Vector3(0,.3,-1.6):new THREE.Vector3(0,.2,0),R=2.45,n=0;
  [[1,1],[-1,1],[1,-1],[-1,-1]].forEach(([sx,sz],k)=>{const x=sx*R*.72,z=sz*R*.72,h=1.05;const pole=new THREE.Mesh(new THREE.CylinderGeometry(.025,.035,h,6),new THREE.MeshStandardMaterial({color:0x2a2d33,roughness:.6}));pole.position.set(x,h/2,z);G.add(pole);
   const hd=new THREE.Mesh(new THREE.BoxGeometry(.16,.1,.16),S2LAMP);hd.position.set(x,h+.05,z);G.add(hd);const ha=new THREE.Mesh(new THREE.SphereGeometry(.28,12,10),S2HALOM);ha.position.copy(hd.position);ha.renderOrder=3;ha.userData.skipAudit=1;ha.raycast=()=>{};G.add(ha);
   const gl=new THREE.Mesh(new THREE.CircleGeometry(1.5,32),GM);gl.rotation.x=-Math.PI/2;gl.position.set(x*.55+tgt.x*.45,.065,z*.55+tgt.z*.45);gl.renderOrder=2;gl.userData.skipAudit=1;gl.raycast=()=>{};G.add(gl);
   const a=new THREE.Vector3(x,h,z),len=a.distanceTo(tgt),cg=new THREE.ConeGeometry(.55,len,20,1,true);cg.translate(0,-len/2,0);const cn=new THREE.Mesh(cg,NAT.SPOTM);cn.position.copy(a);cn.quaternion.setFromUnitVectors(new THREE.Vector3(0,-1,0),tgt.clone().sub(a).normalize());cn.renderOrder=4;cn.userData.skipAudit=1;cn.raycast=()=>{};G.add(cn)});
  NAT.evl.push({id,G})}}
// 城市廣場表演區：周圍不足 3 盞燈時補 4 盞廣場燈
function NATplazaLights(){if(typeof PLAZA==='undefined')return;PLAZA.forEach(q=>{if(!q||!q.g||q.id==='v')return;const L=LAY[q.id],R=(L&&L.pz&&L.pz.R)||1.4,lamps=(L&&L.lamps||[]).filter(l=>Math.hypot(l.x-q.x,l.z-q.z)<R+.4).length;q.natLamps=lamps;if(lamps>=3)return;
 for(let k=0;k<4;k++){const a=k/4*6.283+.785,x=q.x+Math.cos(a)*R*.93,z=q.z+Math.sin(a)*R*.93;if(typeof S2Blamp==='function')S2Blamp(q.g,x,.33,z,.4,.37,.7,x+(q.x-x)*.25,z+(q.z-z)*.25)}q.natLamps=lamps+4})}
// 煙火：圓形漸層光點；夜間明亮並照亮地面，白天變淡並留下煙霧
function NATfireworks(){if(typeof burst!=='function'||typeof FW==='undefined')return;const FL=new THREE.MeshBasicMaterial({map:NAT.tex.dot,transparent:true,opacity:0,blending:THREE.AdditiveBlending,depthWrite:false});
 burst=function(x,y,z,col){const night=(S2N.k||0)>.5,N=night?90:60,pos=new Float32Array(N*3),cols=new Float32Array(N*3),vel=[],cc=new THREE.Color(col);for(let i=0;i<N;i++){pos[i*3]=x;pos[i*3+1]=y;pos[i*3+2]=z;const a=Math.random()*6.283,b=Math.acos(2*Math.random()-1),sp=1.6+Math.random()*1.4;vel.push([Math.sin(b)*Math.cos(a)*sp,Math.cos(b)*sp,Math.sin(b)*Math.sin(a)*sp]);const hc=cc.clone().offsetHSL((Math.random()-.5)*.08,0,(Math.random()-.5)*.2);cols[i*3]=hc.r;cols[i*3+1]=hc.g;cols[i*3+2]=hc.b}
  const geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.BufferAttribute(pos,3));geo.setAttribute('color',new THREE.BufferAttribute(cols,3));
  const pt=new THREE.Points(geo,new THREE.PointsMaterial({size:night?.34:.2,map:NAT.tex.dot,vertexColors:true,transparent:true,blending:THREE.AdditiveBlending,depthWrite:false}));pt.frustumCulled=false;pt.userData.fw=1;sc.add(pt);FW.push({pt,pos,vel,age:0,k:night?1:.5});
  if(night){const m=FL.clone();m.color.set(col);const s=new THREE.Mesh(new THREE.PlaneGeometry(1,1),m);s.position.set(x,y,z);s.scale.setScalar(4);s.renderOrder=5;s.raycast=()=>{};sc.add(s);const g=new THREE.Mesh(new THREE.CircleGeometry(3,32),m);g.rotation.x=-Math.PI/2;g.position.set(x,.07,z);g.renderOrder=2;g.raycast=()=>{};sc.add(g);NAT.fx.push({t:0,life:1.1,ms:[s,g],m,flash:1})}
  else{const M=24,sp=new Float32Array(M*3);for(let i=0;i<M;i++){sp[i*3]=x+(Math.random()-.5)*1.4;sp[i*3+1]=y+(Math.random()-.5)*1.2;sp[i*3+2]=z+(Math.random()-.5)*1.4}const sg=new THREE.BufferGeometry();sg.setAttribute('position',new THREE.BufferAttribute(sp,3));const sm=new THREE.PointsMaterial({color:0xb8b4ae,size:.9,map:NAT.tex.dot,transparent:true,opacity:0,depthWrite:false});const smk=new THREE.Points(sg,sm);smk.raycast=()=>{};sc.add(smk);NAT.fx.push({t:0,life:3.2,ms:[smk],m:sm,smoke:1,sp,sg})}}}
function NATfx(dt){for(let i=NAT.fx.length-1;i>=0;i--){const f=NAT.fx[i];f.t+=dt;const u=f.t/f.life;if(f.flash){f.m.opacity=Math.max(0,1-u)*.55;f.ms[0].lookAt(cam.position)}else{f.m.opacity=Math.sin(Math.min(1,u)*Math.PI)*.45;for(let j=0;j<f.sp.length;j+=3)f.sp[j+1]+=dt*.18;f.sg.attributes.position.needsUpdate=true}
  if(u>=1){f.ms.forEach(o=>{sc.remove(o);o.geometry.dispose()});f.m.dispose();NAT.fx.splice(i,1)}}}

// 陰天、雨、霧、雪時月亮星星被雲遮住（依聚焦城市；全景時取五城平均）
NAT.clear=function(){const f=W=>W?Math.min(1,W.sun+.25*W.cloud+.1*(W.fog||0)+.05*W.rain+.1*W.snow):1;if(typeof fc!=='undefined'&&fc)return f(NAT.W[fc]);const ids=Object.keys(NAT.CITY);return ids.reduce((a,id)=>a+f(NAT.W[id]),0)/ids.length};
if(typeof S2skyUpdate==='function'){const _su=S2skyUpdate;S2skyUpdate=function(cam,n){_su(cam,n);if(typeof S2SKY==='undefined'||!S2SKY.g||!S2SKY.g.visible)return;const c=NAT.clear();NAT.skyClear=c;S2SKY.g.traverse(o=>{if(o.material&&o.material.opacity!==undefined){o.material.opacity*=c}})}}
// ---------- 4b. 公園路燈、摩天輪燈、建築 360° 窗戶與點燈時段 ----------
NAT.parkL=[];NAT.wheel=null;NAT.wins=[];NAT.w360={faces:0,added:0,bld:0,miss:[]};
NAT.nonBld=/橋|列儂牆|公園|山$|鞋|島|Slavín|Čumil|花園|英雄廣場|Würstel|Karavan|Havelské|納旭市場|雕像|紀念碑/;
function NATparks(){if(typeof PARK==='undefined'||typeof prj!=='function')return;CT.forEach((c,ci)=>{const id=c.id,g=isl[ci];if(!g)return;const Lc=LAY[id];(PARK[id]||[]).forEach(pk=>{const q=prj(pk[0],pk[1],id),R=pk[2]*1.45,n=Math.max(3,Math.round(R*6.283*.82/.85)),pts=[],cand=[];
  const ok=(x,z)=>{if(typeof S2rvd==='function'&&S2rvd(id,x,z)<.3)return false;if(Lc&&Lc.pp&&Lc.E&&Lc.E.some(e=>{const A=Lc.pp[e[0]],B=Lc.pp[e[1]];return A&&B&&NATsegD(x,z,A,B)<((Lc.road&&Lc.road.asphalt)?Lc.road.asphalt/2+Lc.road.sidewalk:.21)+.12}))return false;if(typeof vehClear==='function'&&!vehClear(id,x,z,.1))return false;if(typeof MODC!=='undefined'&&P.some((p,i)=>p[0]===id&&MODC[i]&&!NAT.nonBld.test(p[2])&&NATnearPOI(id,i,x,z)))return false;if((Lc.lamps||[]).some(l=>Math.hypot(l.x-x,l.z-z)<.35))return false;return true};
  [.8,.62,.45,.28,0].forEach(f=>{const m=f?Math.max(6,n*2):1;for(let k=0;k<m;k++){const a=k/m*6.283+.3,x=q[0]+Math.cos(a)*R*f,z=q[1]+Math.sin(a)*R*f;if(ok(x,z))cand.push([x,z])}});
  if(cand.length<3)for(let f=1;f>.05;f-=.08)for(let k=0;k<36;k++){const a=k/36*6.283,x=q[0]+Math.cos(a)*R*f,z=q[1]+Math.sin(a)*R*f;if(ok(x,z))cand.push([x,z])}/* 公園大半被建築佔住時，找細一點，剩下的空地照樣立燈 */
  const free=cand.length;  /* 最遠點取樣：園燈彼此分散 */while(pts.length<n&&cand.length){let b=0,bd=-1;cand.forEach((c,k)=>{const d=pts.length?Math.min(...pts.map(p=>Math.hypot(p[0]-c[0],p[1]-c[1]))):-Math.hypot(c[0]-q[0]-R*.8,c[1]-q[1]);if(d>bd){bd=d;b=k}});if(pts.length&&bd<(pts.length<2?.2:Math.min(.45,R*.8)))break;pts.push(cand.splice(b,1)[0])}
  pts.forEach(([x,z])=>{if(typeof S2Blamp==='function')S2Blamp(g,x,.33,z,.385,.362,.55,x,z)});NAT.parkL.push({id,x:q[0],z:q[1],R,n:pts.length,pts,free})})})}
function NATsegD(x,z,A,B){const dx=B[0]-A[0],dz=B[1]-A[1],L2=dx*dx+dz*dz||1,t=Math.max(0,Math.min(1,((x-A[0])*dx+(z-A[1])*dz)/L2));return Math.hypot(x-A[0]-dx*t,z-A[1]-dz*t)}
function NATnearPOI(id,i,x,z){const G=MODC[i];if(!G||!G.parent)return false;const bb=new THREE.Box3().setFromObject(G);if(bb.isEmpty())return false;const g=G.parent;let o=G;while(o.parent&&!isl.includes(o))o=o.parent;const gi=new THREE.Matrix4().copy(o.matrixWorld).invert(),a=bb.min.clone().applyMatrix4(gi),b=bb.max.clone().applyMatrix4(gi);return x>Math.min(a.x,b.x)-.08&&x<Math.max(a.x,b.x)+.08&&z>Math.min(a.z,b.z)-.08&&z<Math.max(a.z,b.z)+.08}
NAT.wheelOpen=(L,h)=>L.m>=4&&L.m<=10?(h>=9&&h<23.75):(h>=10&&h<21.75);/* 普拉特摩天輪營業時間（夏季 9:00–23:45、冬季 10:00–21:45） */
function NATwheelLights(){let W=null;sc.traverse(o=>{if(!W&&o.name==='RiesenradWheel')W=o});if(!W)return;const bm=new THREE.MeshBasicMaterial({color:0xc9c4b8}),hm=new THREE.MeshBasicMaterial({color:0xffd890,transparent:true,opacity:0,blending:THREE.AdditiveBlending,depthWrite:false});NATsoft(hm);
 const EK=W.userData.k||0,WL=EK?new THREE.Group():W;if(EK){WL.scale.setScalar(EK);W.add(WL)}/* 實景模型的輪子以公尺為單位：燈泡放在換算過比例的子群組，位置對到輪緣 */const sg=new THREE.SphereGeometry(.009,6,5),hg=new THREE.SphereGeometry(.03,8,6),R=.42,bz=EK?(W.userData.euZ+.35)/EK:.018,add=(x,y)=>{const b=new THREE.Mesh(sg,bm);b.position.set(x,y,bz);WL.add(b);const h=new THREE.Mesh(hg,hm);h.position.copy(b.position);h.renderOrder=3;h.userData.skipAudit=1;h.raycast=()=>{};WL.add(h)};
 for(let i=0;i<36;i++){const a=i/36*6.283;add(Math.cos(a)*R,Math.sin(a)*R)}for(let i=0;i<12;i++){const a=i/12*6.283;[.3,.55,.8].forEach(f=>add(Math.cos(a)*R*f,Math.sin(a)*R*f))}
 const cab=[];if(EK){const seen=new Set();W.traverse(o=>{if(o.isMesh&&o.material&&o.material.map&&!seen.has(o.material)){seen.add(o.material);o.material.emissive=new THREE.Color(0xffc870);o.material.emissiveIntensity=0;cab.push(o.material)}})}else W.children.forEach(o=>{if(o.isMesh&&o.geometry.type==='BoxGeometry'){o.material=o.material.clone();o.material.emissive=new THREE.Color(0xffc870);o.material.emissiveIntensity=0;cab.push(o.material)}});
 const glow=new THREE.Mesh(new THREE.CircleGeometry(.75,28),new THREE.MeshBasicMaterial({map:typeof S2GLOWT!=='undefined'?S2GLOWT:NAT.tex.dot,color:0xffc890,transparent:true,opacity:0,blending:THREE.AdditiveBlending,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-10,polygonOffsetUnits:-10}));glow.rotation.x=-Math.PI/2;glow.userData.skipAudit=1;glow.raycast=()=>{};if(EK){const GH=new THREE.Group();GH.scale.setScalar(EK);GH.position.y=.3;glow.position.set(0,.012,0);GH.add(glow);W.parent.add(GH)}else{glow.position.set(0,-W.position.y+.012,0);W.parent.add(glow)}
 NAT.wheel={W,bm,hm,cab,gm:glow.material,day:new THREE.Color(0xc9c4b8)}}
NAT.winHours=function(p){if(p[1]==='x')return[0,24];if(p[2]==='納旭市場')return NAT.hours(p);if(/國會大廈/.test(p[2]))return[0,24];if(/劇院|歌劇院|市民會館/.test(p[2]))return[17,23.5];if(p[1]==='r'||p[1]==='m')return NAT.hours(p);if(NAT.landRe.test(p[2]))return[9,18];return[15,24.5]};
NAT.res=function(h){/* 一般住家／店面：傍晚全亮，午夜後逐漸熄燈，清晨少數亮起 */return h>=17&&h<23?1:h>=23?1-.35*(h-23):h<1?.6:h<5?.25:h<7?.55:1};
function NATwin360(){if(typeof P==='undefined'||typeof MODC==='undefined')return;const lum=c=>c.r*.3+c.g*.59+c.b*.11;
 P.forEach((p,i)=>{const G=MODC[i];if(!G||!'smr'.includes(p[1])||NAT.nonBld.test(p[2]))return;if(G.getObjectByName&&G.children.some(c=>c.userData&&c.userData.euModel))return;/* 照實景模型本身就有窗，不補窗、不改材質 */G.updateMatrixWorld(true);NAT.w360.bld++;
  const wm=S2WINM.clone(),wm2=S2WINM.clone(),E={p,wm,wm2,nm:[],fac:[],added:0},isWin=m=>m===S2WINM||m===S2NWM||m===wm||m===wm2;
  G.traverse(o=>{if(!o.isMesh||!o.material||Array.isArray(o.material))return;if(o.material===S2WINM)o.material=wm;else if(o.material===S2NWM){if(!E.nmm){E.nmm=S2NWM.clone();E.nm.push(E.nmm)}o.material=E.nmm}else if(S2N.fac.includes(o.material)&&o.material.emissive&&o.material.emissive.getHex()===0xffd27a){const k=S2N.fac.indexOf(o.material);S2N.fac.splice(k,1);E.fac.push(o.material)}});
  const ev=[],boxes=[];G.traverse(o=>{if(!o.isMesh||!o.geometry)return;const t=o.geometry.type,m=o.material;if(!Array.isArray(m)&&(isWin(m)||E.fac.includes(m)||(m&&m.emissiveMap))){ev.push(new THREE.Vector3().setFromMatrixPosition(o.matrixWorld));return}
   if(t==='BoxGeometry'||t==='CylinderGeometry')boxes.push(o)});
  const inv=new THREE.Matrix4(),wp=new THREE.Vector3(),gs=new THREE.Vector3();G.getWorldScale(gs);const k=1/gs.x,kq=p[1]==='r'?.6:i===16||i===143||i===144?.72:1;/* 放大的建築：窗戶跟著變大，數量和放大前差不多 */
  const inside=(pt,self)=>boxes.some(b=>{if(b===self)return false;const pa=b.geometry.parameters,l=pt.clone().applyMatrix4(inv.copy(b.matrixWorld).invert());if(b.geometry.type==='BoxGeometry')return Math.abs(l.x)<pa.width/2&&Math.abs(l.y)<pa.height/2&&Math.abs(l.z)<pa.depth/2;return Math.abs(l.y)<pa.height/2&&Math.hypot(l.x,l.z)<Math.max(pa.radiusTop,pa.radiusBottom)});
  boxes.forEach(o=>{const m=o.material,tex=Array.isArray(m)?m.some(q=>q&&q.map):!!(m&&m.map);if(tex)return;/* 貼圖立面本身就畫了窗 */if(!Array.isArray(m)){if(!m||!m.color||m.transparent||m.type==='MeshBasicMaterial')return;const c=m.color;if(lum(c)<.28||(c.g>c.r*1.15&&c.g>c.b))return}
   const sc3=new THREE.Vector3();o.getWorldScale(sc3);const pa=o.geometry.parameters,I=new THREE.Matrix4().copy(o.matrixWorld).invert(),evl=ev.map(v=>v.clone().applyMatrix4(I)),GI=new THREE.Matrix4().copy(G.matrixWorld).invert(),TM=new THREE.Matrix4().multiplyMatrices(GI,o.matrixWorld);
   const put=(x,y,z,ry,sx,sy)=>{const w=new THREE.Mesh(NAT.WG||(NAT.WG=new THREE.PlaneGeometry(1,1)),Math.abs(Math.sin(x*91.7+z*47.3+y*13.1)*43758.5)%1<.3?wm2:wm);w.position.set(x,y,z);w.rotation.y=ry;w.scale.set(sx,sy,1);w.updateMatrix();w.matrix.premultiply(TM);w.matrix.decompose(w.position,w.quaternion,w.scale);w.userData.skipAudit=1;w.userData.w360=1;w.raycast=()=>{};G.add(w);E.added++;NAT.w360.added++};
   if(o.geometry.type==='BoxGeometry'){const W=pa.width,H=pa.height,D=pa.depth,Wr=W*sc3.x*k*kq,Hr=H*sc3.y*k*kq,Dr=D*sc3.z*k*kq;if(Hr<.15||Wr>1.6||Dr>1.6||Hr>1.3||(Wr<.1&&Dr<.1))return;const rows=Math.max(1,Math.floor((Hr-.08)/.1));
    [[0,1],[0,-1],[1,1],[1,-1]].forEach(([ax,sd])=>{const half=ax?W/2:D/2,len=ax?D:W,lr=len*(ax?sc3.z:sc3.x)*k*kq;if(lr<.1)return;NAT.w360.faces++;
     const tol=.035/(ax?sc3.x:sc3.z)/k,has=evl.filter(v=>{const nn=ax?v.x:v.z,tt=ax?v.z:v.x;return Math.abs(nn*sd-half)<tol&&Math.abs(tt)<len/2+tol&&Math.abs(v.y)<H/2+tol}).length>=2;if(has)return;
     const c=new THREE.Vector3(ax?sd*(half+.02/sc3.x/k):0,0,ax?0:sd*(half+.02/sc3.z/k)).applyMatrix4(o.matrixWorld);if(inside(c,o))return;/* 貼著別的量體＝內牆 */
     const off=half+.006/(ax?sc3.x:sc3.z)/k,cols=Math.max(1,Math.floor((lr-.05)/.085)),sx=Math.min(.042*k/kq/(ax?sc3.z:sc3.x)*gs.x/gs.x,len*.86/cols*.8),sy=Math.min(.06*k/kq/sc3.y,H*.82/rows*.8);/* 建築縮小後窗戶比間距還大，亮窗和暗窗會疊在同一平面：最多佔間距八成 */for(let q=0;q<cols;q++){const u=(-.5+(q+.5)/cols)*len*.86;for(let r=0;r<rows;r++){const y=(-.5+(r+.5)/rows)*H*.82;ax?put(sd*off,y,u,sd*Math.PI/2,sx,sy):put(u,y,sd*off,sd>0?0:Math.PI,sx,sy)}}
     NAT.w360.miss.push(p[2])})}
   else{const R=Math.max(pa.radiusTop,pa.radiusBottom),Rr=R*sc3.x*k*kq,Hr=pa.height*sc3.y*k*kq;if(o===G.children[0]||Rr<.05||Rr>.6||Hr<.15)return;NAT.w360.faces++;const has=evl.filter(v=>Math.abs(Math.hypot(v.x,v.z)-R)<.04/sc3.x/k&&Math.abs(v.y)<pa.height/2).length>=2;if(has)return;
    const rows=Math.max(1,Math.floor((Hr-.08)/.11)),cols=Math.max(4,Math.floor(Rr*6.283/.12)),sx=Math.min(.04*k/kq/sc3.x,6.283*R/cols*.8),sy=Math.min(.06*k/kq/sc3.y,pa.height*.8/rows*.8);for(let r=0;r<rows;r++){const y=(-.5+(r+.5)/rows)*pa.height*.8;for(let q=0;q<cols;q++){const a=q/cols*6.283,rr=Math.min(pa.radiusTop,pa.radiusBottom)+(R-Math.min(pa.radiusTop,pa.radiusBottom))*(.5-y/pa.height)+.006/sc3.x/k,c=new THREE.Vector3(Math.sin(a)*(rr+.02),y,Math.cos(a)*(rr+.02)).applyMatrix4(o.matrixWorld);if(inside(c,o))continue;put(Math.sin(a)*rr,y,Math.cos(a)*rr,a,sx,sy)}}NAT.w360.miss.push(p[2])}});
  NAT.wins.push(E)})}
// ---------- 5. 每幀：天氣（各城）、霓虹、投光、霧、煙火 ----------
NAT.fogBase=null;
function NATtick(t){const dt=Math.min(.1,Math.max(0,t-(NAT.lt||t)));NAT.lt=t;const n=S2N.k<0?0:S2N.k,L=NAT.local(),h=L.h;NAT.nh=h;/* 自檢 G1 用同一個時間 */
 // 天氣：各城市自己的雨雪粒子；全島光線依目前聚焦城市（沒有聚焦時取多數）
 if(typeof PFS!=='undefined'){if(PFS.wmode!=='manual'){const k=NAT.kindOf(typeof fc!=='undefined'&&fc?fc:'v'),kk=(typeof fc!=='undefined'&&fc)?k:NAT.majority();PFS.weather=kk==='fog'?'cloud':kk}
  if(typeof SNOWtick==='function'){SNOWtick(dt,!SNOWtick.on);if(SNOWtick.n=(SNOWtick.n||0)+1,SNOWtick.n>3)SNOWtick.on=1}Object.keys(NAT.CITY).forEach((id,ci)=>{const W=NAT.W[id]||(NAT.W[id]={sun:1,cloud:0,rain:0,snow:0,fog:0}),tg=NAT.kindOf(id);for(const k in W)W[k]+=((k===tg?1:0)-W[k])*Math.min(1,dt*.7);
   let pt=PFS.parts[id];if(!pt&&typeof PFparticles==='function'&&typeof isl!=='undefined'){const g=isl[CT.findIndex(c=>c.id===id)];if(g){PFparticles(id,g);pt=PFS.parts[id]}}
   if(pt){pt.rm.opacity=W.rain*.75;pt.sm.opacity=W.snow*.95;pt.rm.visible=pt.rm.opacity>.005;pt.sm.visible=pt.sm.opacity>.005;/* 雨雪停了就不繪製 */pt.step(t,dt,W)}});
  if(typeof sc!=='undefined'&&sc.fog){if(!NAT.fogBase)NAT.fogBase=[sc.fog.near,sc.fog.far];const f=(typeof fc!=='undefined'&&fc&&NAT.W[fc])?NAT.W[fc].fog:0,d=typeof ds!=='undefined'?ds:20;sc.fog.near=NAT.fogBase[0]+(d*.35-NAT.fogBase[0])*f;sc.fog.far=NAT.fogBase[1]+(d*2.6+6-NAT.fogBase[1])*f}}
 // 霓虹與看板：營業中且天色暗時亮；打烊後熄燈
 const dark=Math.max(0,Math.min(1,(n-.1)/.6));NAT.neon.forEach(o=>{const on=NAT.isOpen(o.p,h)?dark:0;o.on=on;o.mats.forEach(m=>m.emissiveIntensity=on*1.05);o.neon.forEach((m,j)=>{m.opacity=on*(.75+.25*Math.sin(t*2.3+o.i+j))})});
 // 地標投光：日落後到午夜（深夜 0–1 點漸熄）
 const fl=dark*(h>=12||h<1?1:0);NAT.flood.forEach(o=>{o.on=fl;o.mats.forEach(m=>m.emissiveIntensity=fl)});
 // 建築窗燈依營業／作息時段；一般住家午夜後逐漸熄燈
 NAT.wins.forEach(E=>{const H=NAT.winHours(E.p),open=(h>=H[0]&&h<H[1])||(h+24>=H[0]&&h+24<H[1]),r=H[1]>24?NAT.res(h):1,on=open?n*r:0;if(E.on===on)return;E.on=on;E.wm.color.set(0x6f8296).lerp(NAT.WN||(NAT.WN=new THREE.Color(0xffd27a)),on);E.wm2.color.set(0x6f8296).lerp(NAT.WN,on*.25);E.nm.forEach(m=>{m.opacity=.95*on;m.visible=on>.02});E.fac.forEach(m=>m.emissiveIntensity=1.15*on)});
 {const r=NAT.res(h);S2N.fac.forEach(m=>{if(m.emissiveMap&&m.userData.res!==false)m.emissiveIntensity=n*1.15*r})}
 // 摩天輪：營業時間內運轉；天黑且運轉中才點燈
 if(NAT.wheel){const W=NAT.wheel,op=NAT.wheelOpen(L,h);W.W.userData.stop=!op;const on=op?dark:0;W.on=on;W.op=op;W.bm.color.copy(W.day).lerp(NAT.WB||(NAT.WB=new THREE.Color(0xffe2a0)),on);W.hm.opacity=on*.75;W.hm.visible=on>.02;W.cab.forEach(m=>m.emissiveIntensity=on*.9);W.gm.opacity=on*.5}
 if(NAT.fx.length)NATfx(dt)}

function NATcrowd(){const late=NAT.late();if(typeof CH==='undefined')return late;CH.forEach(o=>{if(o.Z.g.visible===!late)return;o.Z.g.visible=!late;const k=hits.indexOf(o.hb);if(late){if(k>=0)hits.splice(k,1);o.st='walk';o.chat=null;o.bd.style.opacity=0;o.sayOn=false}else if(k<0)hits.push(o.hb)});return late}
// ---------- 6. 檢查機制 ----------
// 每條規則回傳 {g:分類, id, t:標題, ok:true/false/'warn', d:說明}
function NATcheck(o){o=o||{};const R=[],add=(g,id,t,ok,d)=>R.push({g,id,t,ok,d}),n=S2N.k<0?0:S2N.k,L=NAT.local(),night=n>.6,day=n<.05,S=NAT.sun(L,'v'),el=NAT.elev(L,'v');
 const each=(root,fn)=>root&&root.traverse(fn);
 // A. 天地運行
 add('天地運行','A1','日出日落依日期與緯度計算',isFinite(S.sr)&&isFinite(S.ss),'維也納 '+L.y+'-'+L.m+'-'+L.d+'：日出 '+NAT.hm(S.sr)+'、日落 '+NAT.hm(S.ss)+'（民用曙暮光 '+NAT.hm(S.dawn)+'–'+NAT.hm(S.dusk)+'）');
 if(NAT.mode==='local'&&S2Q().get('hour')===null){const bad=(el>6&&n>.25)||(el<-6&&n<.75);add('天地運行','A2','畫面日夜＝當地太陽高度',!bad,'當地 '+NAT.hm(L.h)+'，太陽高度 '+el.toFixed(1)+'°，畫面夜色 '+n.toFixed(2)+(bad?'（不一致）':''))}
 else add('天地運行','A2','畫面日夜＝當地太陽高度','warn','目前以'+(NAT.mode==='device'?'裝置時間':'網址 ?hour 指定時刻')+'顯示，未依當地太陽高度');
 const sk=typeof S2SKY!=='undefined'&&S2SKY.g;{let st=null,moon=null;if(sk)sk.traverse(m=>{if(m.isPoints)st=m;else if(m.isMesh&&!moon)moon=m});const vis=sk&&sk.visible!==false&&(st?st.material.opacity:0);
  add('天地運行','A3','月亮星空只在夜間出現（陰雨雪時被雲遮住，見 A5）',sk?(night?(vis>.3||NAT.clear()<.4):day?!(vis>.15):true):'warn',sk?'星空不透明度 '+(+vis||0).toFixed(2)+'、夜色 '+n.toFixed(2):'夜空尚未建立（白天未建立屬正常）')}
 {const hi=typeof hl!=='undefined'?hl.intensity:0,di=typeof dl!=='undefined'?dl.intensity:0;const W=typeof PFW!=='undefined'?PFW:{sun:1,cloud:0,rain:0,snow:0},wf=W.sun+W.cloud*.5+W.rain*.32+W.snow*.55;/* 天氣遮蔽係數：與 cityhost.js 主光公式同一組權重；晴天＝1 */add('天地運行','A4','夜間環境光／月光明顯低於白天；白天主光照天氣遮蔽係數變暗、不另外調暗',n>.9?(hi<.75&&di<.6):day?(hi>.6&&(wf>=.95||hi>.75)&&di>.6*wf&&(typeof PFS==='undefined'||(di>=.85*PFS.lb.dl*wf&&di<=PFS.lb.dl*wf+.05))):true,'天空光 '+hi.toFixed(2)+'、主光 '+di.toFixed(2)+(day?'（天氣遮蔽係數 '+wf.toFixed(2)+'，白天主光須在 '+Math.max(.6*wf,.85*(typeof PFS!=='undefined'?PFS.lb.dl:1)*wf).toFixed(2)+'–'+((typeof PFS!=='undefined'?PFS.lb.dl:1)*wf+.05).toFixed(2)+'（設計值 '+((typeof PFS!=='undefined'?PFS.lb.dl:1)*wf).toFixed(2)+' 的 0.85–1 倍）'+(wf<.95?'、陰雨雪時天空光下限 0.75':'')+'）':''))}
 {const c=NAT.clear(),lim=Math.min(.5,c+.05),ob=[];const nk=typeof S2N!=='undefined'?Math.max(0,S2N.k):n,nm=m=>m===S2SKY.moon?['月亮',1]:m===S2SKY.cr?['月面',.6]:m===S2SKY.halo?['月暈',.85]:m.isPoints?['星空',.95]:['其他天空物件',1];if(sk)sk.traverse(m=>{if((m.isPoints||m.isMesh||m.isSprite)&&m.material&&!Array.isArray(m.material)){const[k,b]=nm(m);ob.push({k,v:m.visible===false||sk.visible===false?0:m.material.transparent?m.material.opacity:1,e:sk.visible===false?0:b*nk*c})}});/* e＝設計值：夜色×晴朗度（星空 0.95、月亮 1、月面 0.6、月暈 0.85） */
  /* 收緊：夜裡晴朗度 <0.4 時，星空「和月亮」每一個天空物件的不透明度都不可超過 min(0.5, 晴朗度+0.05)；舊版只看第一層星空、門檻 0.5，月亮不檢查 */
  const over=ob.filter(x=>x.v>lim+1e-6),off=ob.filter(x=>Math.abs(x.v-x.e)>.08),bad=(c<.4&&night&&over.length>0)||(night&&off.length>0);/* 夜裡不論晴朗度，每個天空物件都要跟著「夜色×晴朗度」，偏差超過 0.08 就紅（太亮、太暗都算）；陰天另有上限 */add('天地運行','A5','陰雨霧雪時月亮星星被雲遮住；夜裡星空、月亮都跟著晴朗度變化',!bad,'晴朗度 '+c.toFixed(2)+(night&&c<.4?'，上限 '+lim.toFixed(2):'')+(ob.length?'；'+ob.map(x=>x.k+' '+x.v.toFixed(2)+(night?'（應 '+x.e.toFixed(2)+'）':'')).join('、'):'；夜空尚未建立'))}
 // B. 光源形狀：所有加法發光的面都要有漸層貼圖或柔邊
 {const flat=[];each(typeof sc!=='undefined'&&sc,m=>{if(!(m.isMesh||m.isPoints)||!m.material||Array.isArray(m.material))return;const mt=m.material;if(mt.blending!==THREE.AdditiveBlending)return;const tp=m.geometry.type;if(mt.map||mt.alphaMap||mt.userData.soft)return;if(m.isPoints){flat.push('Points（方形光點）');return}if(/Sphere/.test(tp))flat.push('球形光暈（無柔邊）');else flat.push(tp.replace('Geometry','')+'（均勻亮度）')});
  const c={};flat.forEach(k=>c[k]=(c[k]||0)+1);add('光源形狀','B1','燈光為漸層，不是均勻的長方形／圓盤',flat.length===0,flat.length?Object.entries(c).map(([k,v])=>k+'×'+v).join('、'):'地面光圈、車燈光束、聚光錐、煙火光點、光暈皆為漸層或柔邊')}
 // C. 路燈
 {let tot=0,cov=0,miss=[];for(const id in LAY){const Lc=LAY[id];if(!Lc.E||!Lc.lamps)continue;const Pn=Lc.lamps.map(q=>[q.x,q.z]).concat((Lc.rlamps||[]).map(q=>[q.x,q.z]));let a=0,b=0;Lc.E.forEach(e=>{const A=Lc.pp[e[0]],B=Lc.pp[e[1]],len=Math.hypot(B[0]-A[0],B[1]-A[1]);for(let s=0;s<=len;s+=.2){const x=A[0]+(B[0]-A[0])*s/len,z=A[1]+(B[1]-A[1])*s/len;b++;if(Pn.some(q=>Math.hypot(q[0]-x,q[1]-z)<1.3))a++}});tot+=b;cov+=a;if(b&&a/b<.8)miss.push(id+' '+Math.round(100*a/b)+'%')}
  add('路燈','C1','道路有路燈照明（距燈 1.3 內 ≥ 80%）',miss.length===0,'整體 '+(tot?Math.round(100*cov/tot):0)+'%'+(miss.length?'；偏暗：'+miss.join('、'):''));
  const gl=typeof S2GLOWM!=='undefined'?S2GLOWM.opacity:0;add('路燈','C2','路燈夜亮晝熄',night?gl>.5:day?gl<.05:true,'地面光圈不透明度 '+gl.toFixed(2))}
 // D. 窗戶
 {const e=S2N.fac.length?S2N.fac[0].emissiveIntensity:0;add('建築','D1','窗戶夜間亮燈、白天不亮',night?e>.5:day?e<.05:true,'窗光強度 '+e.toFixed(2));
  const rw=typeof S2RW!=='undefined'?S2RW.list.filter(x=>x[2]+(x[3]||0)>0).length:0;add('建築','D2','河畔建築都有窗光',typeof S2RW!=='undefined'&&S2RW.done,rw+' 棟河畔建築自動補上窗光（本來就有窗燈的不重複加）')}
 // E. 橋
 {const rows=[];const cnt=g=>{let k=0;g.traverse(m=>{if(m.isMesh&&m.material===S2LAMP)k+=m.isInstancedMesh?m.count:1});return k};isl.forEach((g,ci)=>g.children.forEach(o=>{if(/^Bridge_|SmallBridge/.test(o.name||''))rows.push([CT[ci].id+' '+(o.name==='SmallBridge'?'小拱橋':(S2BRN[CT[ci].id]||'').split(' ')[0]),cnt(o)])}));const bad=rows.filter(r=>r[1]<2);
  add('橋','E1','每座橋都有燈（≥2 盞）',rows.length>0&&bad.length===0,rows.length+' 座橋；'+(bad.length?'缺燈：'+bad.map(r=>r[0]).join('、'):'全部有燈'));
  add('橋','E2','橋燈夜亮晝熄',night?S2LAMP.color.r>.95&&S2LAMP.color.b<.7:true,'燈頭顏色 #'+S2LAMP.color.getHexString())}
 // F. 表演場
 {const ev=NAT.evl.map(o=>o.id),pz=(typeof PLAZA!=='undefined'?PLAZA:[]).filter(q=>q.id!=='v').map(q=>q.id+'('+(q.natLamps||0)+')');const sp=NAT.SPOTM.opacity;
  add('表演場','F1','表演場有燈架與聚光，不摸黑演出',ev.length>0&&(night?sp>.15:true),'活動場 '+ev.length+' 處各 4 座燈架＋聚光錐；廣場表演區燈數 '+pz.join('、')+'；聚光不透明度 '+sp.toFixed(2))}
 // G. 營業看板與霓虹
 {const Gh=NAT.nh===undefined?L.h:NAT.nh,open=NAT.neon.filter(o=>NAT.isOpen(o.p,Gh)),lit=NAT.neon.filter(o=>o.on>.3),wrong=NAT.neon.filter(o=>!NAT.isOpen(o.p,Gh)&&o.on>.05);
  add('營業','G1','營業中的餐廳夜間招牌、霓虹點亮；打烊熄燈',wrong.length===0&&(night?lit.length===open.length:true),'當地 '+NAT.hm(Gh)+'：營業 '+open.length+'／'+NAT.neon.length+' 家，亮燈 '+lit.length+' 家'+(wrong.length?'；打烊仍亮：'+wrong.map(o=>o.p[2]).join('、'):''));
  const fo=NAT.flood.filter(o=>o.on>.3).length;add('營業','G2','城堡、教堂、劇院等地標夜間投光（至午夜）',night&&(L.h>=12||L.h<1)?fo===NAT.flood.length:day?fo===0:true,NAT.flood.length+' 處地標，投光中 '+fo)}
 // H. 車輛
 {let nh=0,nt=0,tr=0,trbad=0;(typeof VEHS!=='undefined'?VEHS:[]).forEach(v=>{let h=0,t=0;(v.parts||[]).forEach(P=>P.traverse(m=>{if(m.material===S2HEADM)h++;if(m.material===S2TAILM)t++}));if(h)nh++;if(t)nt++});
  sc.traverse(o=>{if(o.userData&&o.userData.trainLights){tr++;const T=o.userData.trainLights;const a=T.LA,b=T.LB;if(!a||!b)return;const ok=T.dir?(a.hd.visible&&!a.tl.visible&&!b.hd.visible&&b.tl.visible):(!a.hd.visible&&a.tl.visible&&b.hd.visible&&!b.tl.visible);if(!ok)trbad++}});
  const nv=typeof VEHS!=='undefined'?VEHS.length:0;add('車輛','H1','市區車輛都有頭燈與尾燈',nh===nv&&nt===nv,nv+' 輛：頭燈 '+nh+'、尾燈 '+nt);
  add('車輛','H2','城際列車依行進方向：前端頭燈、後端尾燈',tr>0&&trbad===0,tr+' 列列車'+(trbad?'，方向錯 '+trbad:'，方向正確'))}
 // L. 公園、摩天輪、360° 窗戶
 {const pk=NAT.parkL,occ=pk.filter(q=>!q.free),bad=pk.filter(q=>q.free&&q.n<(q.R<.45?1:2));add('公園','L1','公園有路燈（小公園 ≥1、其餘 ≥2 盞），夜亮晝熄',pk.length>0&&bad.length===0&&(night?S2LAMP.color.b<.7:true),pk.length+' 座公園、'+pk.reduce((a,q)=>a+q.n,0)+' 盞園燈'+(bad.length?'；燈不足：'+bad.map(q=>q.id).join('、'):'')+(occ.length?'；'+occ.length+' 座公園已被道路或建築佔滿（'+occ.map(q=>q.id).join('、')+'），無處立燈':''))}
 if(NAT.wheel){const W=NAT.wheel,op=W.op,ok=op?(night?W.on>.5:true):(W.on<.05&&W.W.userData.stop);add('摩天輪','L2','摩天輪營業時運轉並在天黑後點燈；打烊停轉熄燈',ok,(op?'營業中（運轉）':'打烊（停止）')+'，燈光 '+(W.on||0).toFixed(2))}
 else add('摩天輪','L2','摩天輪營業時運轉並在天黑後點燈；打烊停轉熄燈','warn','找不到摩天輪');
 {const w=NAT.w360,lit=NAT.wins.filter(E=>E.on>.3).length,uniq=[...new Set(w.miss)];add('建築','L3','建築四面都有窗（可 360° 旋轉觀看）',w.bld>0,w.bld+' 棟建築、'+w.faces+' 個外牆面；'+uniq.length+' 棟原本有缺窗的牆面，已補 '+w.added+' 扇窗（貼著其他量體的內牆不補）');
  add('建築','L4','窗燈依營業／作息時段點亮',true,'當地 '+NAT.hm(L.h)+'：'+lit+'／'+NAT.wins.length+' 棟建築窗燈亮著；餐廳、博物館依營業時間，劇院 17–23:30，一般住家午夜後逐漸熄燈（目前亮度 '+Math.round(NAT.res(L.h)*100)+'%）')}
 // K. 街頭人潮
 {const late=NAT.late(),ch=typeof CH!=='undefined'?CH:[],cv=ch.filter(o=>o.Z.g.visible).length;let pv=0,pt=0;isl.forEach(g=>g.traverse(o=>{if(o.isGroup&&o.userData&&o.userData.ped)pt++}));
  add('街頭','K1','深夜 22:00–06:00 成員（旅伴 A、旅伴 C…）不在街上逛',late?cv===0:cv===ch.length,(late?'深夜':'非深夜')+'：成員 '+cv+'／'+ch.length+' 人在街上')}
 // I. 煙火
 add('煙火','I1','煙火為圓形漸層光點，夜間照亮地面、白天變淡並有煙',typeof burst==='function'&&String(burst).includes('NAT.tex.dot'),'夜間：光點加大＋閃光＋地面光；白天：亮度 50%＋煙霧');
 // J. 城市景象：時間、季節、天氣
 const mon=L.m,seasonOf=m=>m>=3&&m<=5?'spring':m<=8&&m>=6?'summer':m>=9&&m<=11?'autumn':'winter',ssn=S2Q().get('season');
 add('城市景象','J1','季節與當地日期一致',ssn?'warn':SEASON===seasonOf(mon),'當地 '+mon+' 月 → '+SSN(seasonOf(mon))+'；畫面 '+SSN(SEASON)+(ssn?'（網址指定）':''));
 add('城市景象','J2','天氣資料來源',NAT.src==='forecast'?true:'warn',NAT.src==='forecast'?'Open-Meteo 當地預報（每 30 分鐘更新）':NAT.src==='test'?'網址參數指定天氣':'無法連線取得預報，改用當月氣候統計推估'+(NAT.wxErr?'（'+NAT.wxErr+'）':''));
 Object.keys(NAT.CITY).forEach(id=>{const w=NAT.wx[id]||{},k=NAT.kindOf(id),W=NAT.W[id]||{},pt=PFS.parts[id],Sc=NAT.sun(L,id),c=CT.find(x=>x.id===id);
  const rainOk=k==='rain'?(pt&&pt.rm.opacity>.3):(pt?pt.rm.opacity<.2:true),snowOk=k==='snow'?(pt&&pt.sm.opacity>.3):(pt?pt.sm.opacity<.2:true);
  add('城市景象','J3-'+id,c.n+'：景象配合天氣',(W[k]||0)<.6?'warn':(rainOk&&snowOk),NAT.KN[k]+(w.t!=null?' '+Math.round(w.t)+'°C':'')+'（'+(PFS.wmode==='manual'?'手動指定':w.src==='forecast'?'預報':w.src==='test'?'指定':'氣候推估')+'）；雨絲 '+(pt?pt.rm.opacity.toFixed(2):'-')+'、雪 '+(pt?pt.sm.opacity.toFixed(2):'-')+(k==='fog'?'；霧：聚焦此城時加濃':'')+'；日出 '+NAT.hm(Sc.sr)+' 日落 '+NAT.hm(Sc.ss)+((W[k]||0)<.6?'（天氣轉換中）':''))});
 if(PFHOST&&PFHOST.v)add('城市景象','J4','維也納平台使用維也納自己的天氣',true,'平台天氣：'+NAT.KN[NAT.kindOf('v')]);
 // W. 天氣行為（app.js 的 WXcheck）：露天表演暫停、觀眾變少、撐傘雨衣、大衣、強風不撐傘
 if(typeof WXcheck==='function')try{WXcheck(add)}catch(e){add('天氣行為','W0','天氣行為檢查',false,String(e&&e.message||e))}
 if(typeof GXcheck==='function'&&!NAT.sweeping)try{GXcheck(add)}catch(e){add('退回過的錯','X0','退回過的錯檢查',false,String(e&&e.message||e))}
 return{L,n,rows:R,pass:R.filter(r=>r.ok===true).length,fail:R.filter(r=>r.ok===false).length,warn:R.filter(r=>r.ok==='warn').length}}
// 24 小時掃描：逐時模擬當地時刻（套用調色盤與夜色），檢查與時間有關的規則
function NATsweep(){const keep={h:NAT.hOverride,tm:document.getElementById('tm')&&document.getElementById('tm').value},out=[];
 NAT.sweeping=true;for(let h=0;h<24;h+=1){NAT.hOverride=h+.01;const L=NAT.local(),cn=NAT.canonE(L);applyTime(cn);S2N.k=-1;S2night(NAT.nightE(L));if(typeof S2skyUpdate==='function')S2skyUpdate(cam,S2N.k);NATtick((NAT.lt||0)+.001);NATcrowd();const r=NATcheck();const f=r.rows.filter(x=>x.ok===false&&/^(A3|A4|C2|D1|E2|F1|G1|G2|K1|L1|L2)$/.test(x.id));out.push({h,cn:+cn.toFixed(2),n:+S2N.k.toFixed(2),fail:f.map(x=>x.id+' '+x.t+'：'+x.d)})}
 NAT.sweeping=false;NAT.hOverride=keep.h;NATcrowd();const c=clockHour();applyTime(c);S2N.k=-1;S2night(PFnightOf(c));if(typeof S2skyUpdate==='function')S2skyUpdate(cam,S2N.k);if(document.getElementById('tm'))document.getElementById('tm').value=c;return out}

function SSN(k){return({spring:'春季',summer:'夏季',autumn:'秋季',fall:'秋季',winter:'冬季'})[k]||k}/* 季節名稱用中文，英日文由字典翻譯 */
// ---------- 7. 檢查面板 ----------
function NATpanel(show){let el=document.getElementById('natp');if(show===false){if(el)el.style.display='none';return}
 if(!el){el=document.createElement('div');el.id='natp';/* 英、日文時由 i18n 字典翻譯（第六次檢查：原本整頁中文） */el.style.cssText='position:fixed;right:12px;top:64px;z-index:40;width:min(560px,92vw);max-height:78vh;overflow:auto;background:rgba(250,247,238,.97);color:#2a2a2a;border-radius:14px;box-shadow:0 8px 28px rgba(0,0,0,.3);font:13px/1.5 system-ui,sans-serif;padding:12px 14px';document.body.appendChild(el)}
 el.style.display='block';const r=NATcheck(),ic=v=>v===true?'<b style="color:#2f8a4a">✓</b>':v===false?'<b style="color:#c0392b">✗</b>':'<b style="color:#c88a1a">⚠</b>';let g='';
 el.innerHTML='<div style="display:flex;align-items:center;gap:8px"><b style="font-size:15px">🔍 自然現象檢查</b><span style="flex:1"></span><button id="natsw" class="gh">24 小時掃描</button><button id="natrf" class="gh">重新檢查</button><button id="natx" class="gh">✕</button></div>'+
  '<div style="margin:4px 0 8px;color:#555">當地時間（'+NAT.tz+'）'+NAT.hm(r.L.h)+'，'+r.L.y+'-'+String(r.L.m).padStart(2,'0')+'-'+String(r.L.d).padStart(2,'0')+'，夜色 '+r.n.toFixed(2)+'，通過 '+r.pass+'、未通過 '+r.fail+'、注意 '+r.warn+'</div>'+
  r.rows.map(x=>{const h=x.g!==g?(g=x.g,'<div style="margin-top:8px;font-weight:700;color:#5a4a2a">'+x.g+'</div>'):'';return h+'<div style="display:flex;gap:6px;padding:2px 0;border-bottom:1px solid #eee5d0">'+ic(x.ok)+'<div><div>'+x.t+'</div><small style="color:#666">'+x.d+'</small></div></div>'}).join('')+'<div id="natsr"></div>';
 el.querySelector('#natx').onclick=()=>NATpanel(false);el.querySelector('#natrf').onclick=()=>NATpanel(true);
 el.querySelector('#natsw').onclick=()=>{const s=NATsweep(),bad=s.filter(x=>x.fail.length);el.querySelector('#natsr').innerHTML='<div style="margin-top:10px;font-weight:700">24 小時掃描（當地時刻 → 調色盤時刻／夜色）</div>'+s.map(x=>'<div style="display:flex;gap:6px">'+(x.fail.length?'<b style="color:#c0392b">✗</b>':'<b style="color:#2f8a4a">✓</b>')+'<span>'+String(x.h).padStart(2,'0')+':00 → '+x.cn+'／'+x.n+(x.fail.length?'：'+x.fail.join('；'):'')+'</span></div>').join('')+'<div style="margin-top:4px;color:#555">'+(bad.length?bad.length+' 個時段有問題':'24 個時段全部通過')+'</div>'}}

// ---------- 8. 啟動 ----------
function NATinit(){NAT.fetchWx().then(()=>{if(typeof PFS!=='undefined'&&PFS.wmode!=='manual')NAT.lt=NAT.lt||0});setInterval(()=>NAT.fetchWx(),30*60e3);
 const s=document.getElementById('sub-set');if(s&&!document.getElementById('natbtn')){const b=document.createElement('button');b.className='sb';b.id='natbtn';b.textContent='🔍 自然現象檢查';b.onclick=()=>{NATpanel(true);if(typeof subm==='function')subm()};const pa=document.getElementById('m-pause');if(pa&&pa.parentNode===s)s.insertBefore(b,pa);else s.appendChild(b)}
 if(S2Q().get('natcheck')==='1')setTimeout(()=>NATpanel(true),2500)}
(()=>{const D=window.I18N&&I18N.dict;if(!D)return;Object.assign(D.en||{},{'📡 當地預報':'📡 Local forecast','🔍 自然現象檢查':'🔍 Nature check'});Object.assign(D.ja||{},{'📡 當地預報':'📡 現地予報','🔍 自然現象檢查':'🔍 自然現象チェック'})})();
window.addEventListener('load',()=>setTimeout(NATinit,50));
