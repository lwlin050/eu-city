// ---- UI ----
const TT=s=>window.T?window.T(s):s;
const CEN=c=>window.I18N&&I18N.lang!=='ja'?'':c.en;
const TTR=s=>window.I18N&&I18N.lang!=='zh'?s:s.replace(/ [A-Za-z]+$/,'');
const $=s=>document.querySelector(s), cm=Object.fromEntries(CT.map(c=>[c.id,c]));
let flt='all',fc=null,pins=[];
const mapUrl=p=>'https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(p[2]+' '+cm[p[0]].en);
const kv=rows=>'<div class="kv">'+rows.map(r=>'<b>'+r[0]+'</b><div>'+r[1]+'</div>').join('')+'</div>';
function panel(h){listMode=false;const p=$('#panel');p.innerHTML='<button class="x" aria-label="關閉" onclick="closeP()">✕</button>'+h+'<p class="ft">資料依公開資訊整理；票價、營業時間與 Google 評分（約略值）會變動，出發前請以官方網站與 Google 地圖為準。</p>';p.classList.add('open');p.scrollTop=0}
function closeP(){$('#panel').classList.remove('open');sel=-1}
function chips(){if(document.getElementById('legacy')&&document.getElementById('legacy').hidden)return;/* 舊介面城市／類型按鈕列已隱藏，不再產生（減少 DOM） */
 $('#cr').innerHTML='<button class="chip'+(fc?'':' on')+'" onclick="goCity(null)">全部城市</button>'+CT.map(c=>'<button class="chip'+(fc===c.id?' on':'')+'" onclick="goCity(\''+c.id+'\')">'+c.cc.split(' ')[0]+' '+c.n+'</button>').join('');
 $('#tr').innerHTML=[['all','全部類型'],['s','景點'],['r','餐廳'],['m','博物館'],['x','交通'],['w','廁所']].map(t=>'<button class="chip'+(flt===t[0]?' on':'')+'" data-t="'+t[0]+'" onclick="setF(\''+t[0]+'\')">'+t[1]+'</button>').join('')+'<span class="lgd" aria-hidden="true"><i></i>RegioJet 路線</span>'}
function setF(t){flt=t;chips();pins.forEach(o=>o.g.visible=(t==='all'||o.p[1]===t));routes.forEach(r=>r.mesh.material.opacity=t==='x'?.95:.45);if(fc)listCity(fc);else if(t==='x')listRoutes();else if(t==='w')panel('<h2>🚻 廁所指南</h2>'+CT.map(c=>'<div class="gc"><b>'+c.cc+' '+c.n+'</b><br>'+WCG[c.id]+'</div>').join('')+'<small>資料整理自各城市官方與媒體報導，開放時間與費用會變動；地圖上的標記只有查得到的地點，請以 Google 地圖與現場告示為準。</small>')}
let sortM='desc',listMode=false;const VIS=new Set(),vk=i=>P[i][0]+':'+P[i][2];
const rt=i=>{const p=P[i],m=/(\d\.\d)/.exec(p[6]||'');return RTO[p[2]]||RT[p[2]]||(m?+m[1]:null)};
const itm=a=>{const p=a[0],i=a[1],r=rt(i);return '<button class="it" onclick="showPoi('+i+')"><i>'+p[3]+'</i><span>'+p[2]+(VIS.has(vk(i))?' <b class="ok">✓</b>':'')+'</span>'+(r?'<em class="rt">★ '+r.toFixed(1)+'</em>':'')+'<em>'+TY[p[1]][0]+'</em></button>'};
const srt=l=>sortM==='def'?l:l.slice().sort((a,b)=>{const x=rt(a[1]),y=rt(b[1]);if(x==null&&y==null)return 0;if(x==null)return 1;if(y==null)return -1;return sortM==='desc'?y-x:x-y});
const sortBar=()=>'<div class="sortb"><b>★ 評分排序</b><label class="swl" aria-label="評分排序切換"><input type="checkbox" '+(sortM==='asc'?'checked':'')+' onchange="setSort(this.checked)"><i class="trk"></i></label></div>';
function setSort(a){sortM=a?'asc':'desc';if($('#index').classList.contains('open'))renderIndex();if(listMode&&fc)listCity(fc)}
const OPS=[['RegioJet','https://www.regiojet.com'],['ÖBB','https://www.oebb.at'],['ČD','https://www.cd.cz'],['MÁV','https://www.mavcsoport.hu'],['ZSSK','https://www.zssk.sk']];
const opsH=()=>'<div class="ops">'+OPS.map(o=>'<a target="_blank" rel="noopener" href="'+o[1]+'">'+o[0]+'</a>').join('')+'</div>';
function rcard(r){return '<div class="gc"><div class="gh2"><b>🚆 '+r.n+'</b><button class="gh" style="flex:none;padding:4px 10px;height:auto" onclick="showRoute(R['+R.indexOf(r)+'])">詳情</button></div>'+kv(r.rows)+(r.rj?'<div class="d" style="margin:6px 0 0"><b>'+r.rjt+'</b></div>'+kv(r.rj.map(x=>[x[0],x[1].replace(/；/g,'<br>')])):'')+'</div>'}
const cityRoutes=id=>opsH()+R.filter(r=>r.a===id||r.b===id).map(rcard).join('')+'<small>時刻與價格請以各營運商官方網站為準。</small>';
function listRoutes(){panel('<h2>🚆 城際火車</h2><div class="sub">RegioJet、ÖBB、ČD、MÁV、ZSSK</div>'+opsH()+R.map(rcard).join('')+'<small>時刻與價格請以各營運商官方網站為準。</small>')}
function listCity(id){const c=cm[id],l=srt(P.map((p,i)=>[p,i]).filter(a=>a[0][0]===id&&(flt==='all'||a[0][1]===flt)));
 panel('<h2>'+c.n+' <small style="font-weight:400;font-size:14px;color:var(--mut)">'+CEN(c)+'</small></h2><div class="sub">'+c.cc+'</div><div class="d">'+c.d+'</div>'+sortBar()+(l.length?l.map(itm).join(''):'<p class="d">這個分類目前沒有項目。</p>')+(flt==='w'?'<div class="gc">'+WCG[id]+'</div>':'')+(flt==='x'?'<div class="ih" style="margin-top:14px">🚆 城際火車（RegioJet、ÖBB 等）</div>'+cityRoutes(id):''));listMode=true}
function goCity(id){fc=id;chips();ambFor(id);if(id){const c=cm[id];ttg.set(c.x,0,c.z);tds=10.5;tph=.8;listCity(id)}else{ttg.set(4,0,-12);tds=92;tph=.95;closeP()}}
let sel=-1;
function goEvent(id){const E=EVT[id];fc=id;chips();ttg.set(E.x,0,E.z);tds=12;tph=.85;ambFor(id+':ev');panel('<h2>'+E.ico+' '+E.n+'</h2><div class="sub">'+cm[id].cc+' '+cm[id].n+' 近郊</div><div class="d">'+E.d+'</div>'+wxNote(id)+kv([['背景音樂',E.m],['說明','示意的活動場景，不是真實的節目時間表']])+'<button class="ckb" onclick="goCity(\''+id+'\')">回到'+cm[id].n+'</button>')}
function ratingLine(i){if(P[i][1]==='w'||P[i][1]==='x')return'';const r=rt(i),n=P[i][2];return '<div class="d"><span class="star">'+(r?'★ '+r.toFixed(1):'尚無評分')+'</span> Google 評分（'+(RTO[n]?'你校正的':RTV[n]?'已核對 '+RTV[n]:'約略估計，未核對')+'）<br><input id="rtin" type="number" step="0.1" min="1" max="5" placeholder="校正" style="width:70px"> <button class="gh tpb" onclick="rtSet('+i+')">儲存</button></div>'}
function rtSet(i){const v=parseFloat($('#rtin').value),n=P[i][2];if(v>=1&&v<=5)RTO[n]=Math.round(v*10)/10;else delete RTO[n];dbPut('rto',RTO);showPoi(i)}
function showPoi(i){if($('#index').classList.contains('open'))toggleIndex(false);const p=P[i],t=TY[p[1]];sel=i;if(fc!==p[0]){fc=p[0];chips();ambFor(p[0])}const c=cm[p[0]],po=pins.find(o=>o.i===i);if(po){const w=new THREE.Vector3();po.hd.getWorldPosition(w);ttg.set(w.x,0,w.z);tds=6;tph=.75}
 panel('<span class="tag" style="background:'+t[2]+'">'+t[0]+'</span><h2>'+p[3]+' '+p[2]+'</h2>'+(icoOf(p)?'<img class="ico" src="'+IMG[icoOf(p)].u+'" alt="">':'')+'<div class="sub">'+c.n+'・'+c.cc+'</div><div class="d">'+p[5]+'</div>'+ratingLine(i)+'<button class="ckb" onclick="openCk('+i+')">📍 打卡：寫評論、上傳照片</button><button class="ckb alt" onclick="tpToggle('+i+',this)">'+(TRIP.sel[vk(i)]?'✓ 已加入行程（再點一下移除）':'＋ 加入行程')+'</button>'+kv(p[4])+(p[1]==='x'&&/火車/.test(p[2])?'<div class="d"><b>🚆 從這座城市出發的城際火車</b></div>'+cityRoutes(p[0]):'')+'<a class="map" target="_blank" rel="noopener" href="'+mapUrl(p)+'">在 Google 地圖開啟</a><div id="ck"></div><button class="it" style="margin-top:8px" onclick="listCity(\''+p[0]+'\')"><span>← 回到'+c.n+'清單</span></button>');renderCk(i);speakPoi(i)}
function showRoute(r){panel('<span class="tag" style="background:'+TY.x[2]+'">城際交通</span><h2>🚆 '+r.n+'</h2><div class="sub">城際路線</div>'+kv(r.rows)+(r.rj?'<div class="d" style="margin-top:12px"><b>🚆 '+r.rjt+'</b>（出發→抵達）</div>'+kv(r.rj.map(x=>[x[0],x[1].replace(/；/g,'<br>')]))+'<div class="sub">2026 年 10 月 24 日查詢，整理自 seat61、Omio、ČD、ÖBB；12/13 起新時刻表可能調整，請以 cd.cz、oebb.at、mavcsoport.hu、regiojet.com 為準。</div>':''))}
// ---- 3D ----
const cv=$('#c'),rd=new THREE.WebGLRenderer({canvas:cv,antialias:true,alpha:true});rd.setPixelRatio(Math.min(2,devicePixelRatio));rd.shadowMap.enabled=true;rd.shadowMap.type=THREE.PCFSoftShadowMap;
const sc=new THREE.Scene();sc.fog=new THREE.Fog(0xc9a0a8,120,300);
const cam=new THREE.PerspectiveCamera(48,1,1.5,500);
const hl=new THREE.HemisphereLight(0xffd6b0,0x4a5a8a,.9);sc.add(hl);const dl=new THREE.DirectionalLight(0xffc890,1.25);dl.position.set(40,50,20);dl.target.position.set(9,0,-12);dl.castShadow=true;dl.shadow.mapSize.set(4096,4096);const shc=dl.shadow.camera;shc.left=-55;shc.right=55;shc.top=55;shc.bottom=-55;shc.near=10;shc.far=140;dl.shadow.bias=-.001;dl.shadow.normalBias=.06;rd.shadowMap.autoUpdate=false;sc.add(dl,dl.target);
const gm=(()=>{const t=new THREE.DataTexture(new Uint8Array([120,190,255]),3,1,THREE.LuminanceFormat);t.minFilter=t.magFilter=THREE.NearestFilter;t.needsUpdate=true;return t})();
const M=(c,e)=>new THREE.MeshStandardMaterial({color:c,roughness:.8,metalness:.04,emissive:e?new THREE.Color(e).multiplyScalar(.45):0});
const isl=[],hits=[],routes=[],movers=[],clouds=[],sway=[];
const TEX={};Object.keys(IMG).forEach(k=>{TEX[k]=new THREE.TextureLoader().load(IMG[k].u)});const ICN={'聖尼古拉教堂':'church','聖伊什特萬大教堂':'church','馬加什教堂':'church','聖史蒂芬大教堂':'church','卡爾教堂':'church','聖馬丁大教堂':'church','藍教堂':'church','布拉格城堡':'castle','布拉提斯拉瓦城堡':'castle','布達城堡':'castle','維達杭亞迪城堡':'castle','舊城廣場與天文鐘':'clock','國會大廈':'parl','克魯姆洛夫城堡':'castle','聖維特教堂':'church'},icoOf=p=>p[1]==='r'?null:ICN[p[2]];
const EMC={};
function emojiMat(e){if(!EMC[e]){const c=document.createElement('canvas');c.width=c.height=128;const x=c.getContext('2d');x.fillStyle='#fff6e0';x.strokeStyle='#c9a56a';x.lineWidth=6;x.beginPath();x.arc(64,64,58,0,6.283);x.fill();x.stroke();x.font='68px "Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji",sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillText(e,64,70);EMC[e]=new THREE.MeshBasicMaterial({map:new THREE.CanvasTexture(c),transparent:true,alphaTest:.05,side:THREE.DoubleSide})}return EMC[e]}
const BUSK=[],PLAZA=[],mapMats=[],nmL=[],CH=[],signs=[],BM=c=>new THREE.MeshBasicMaterial({color:c});
/* 名稱看板改用共用圖集：每 50 塊看板共用一張貼圖（原本一塊一張），換成實景模型新增的貼圖由此抵銷 */
const SGA=[];function signSlot(){let A=SGA[SGA.length-1];if(!A||A.n>=50){const c=document.createElement('canvas');c.width=1920;c.height=1080;A={c,x:c.getContext('2d'),n:0,t:null};A.t=new THREE.CanvasTexture(c);A.t.anisotropy=4;SGA.push(A)}const i=A.n++;return{A,ox:(i%5)*384,oy:Math.floor(i/5)*108}}
function signTex(txt,bg){const W=384,H=108,S=signSlot(),x=S.A.x;x.save();x.translate(S.ox,S.oy);x.beginPath();x.rect(0,0,W,H);x.clip();x.fillStyle=bg;x.fillRect(0,0,W,H);x.strokeStyle='#ffd36b';x.lineWidth=8;x.strokeRect(4,4,W-8,H-8);txt=String(txt);if(txt.length>24)txt=txt.slice(0,23)+'…';x.font='bold 100px sans-serif';const w=x.measureText(txt).width||100,fs=Math.max(30,Math.min(48,Math.floor(350*100/w)));x.fillStyle='#fff3c8';x.font='bold '+fs+'px sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillText(txt,W/2,H/2+2,360);x.restore();S.A.t.needsUpdate=true;return{t:S.A.t,u0:S.ox/1920,u1:(S.ox+W)/1920,v0:1-(S.oy+H)/1080,v1:1-S.oy/1080}}
const bx=(G,w,h,d,col,x,y,z)=>{const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),M(col));m.position.set(x,y,z);m.castShadow=m.receiveShadow=true;G.add(m);return m};
const cn=(G,r,h,n,col,x,y,z,ry)=>{const m=new THREE.Mesh(new THREE.ConeGeometry(r,h,n),M(col));m.position.set(x,y,z);m.rotation.y=ry||0;m.castShadow=m.receiveShadow=true;G.add(m);return m};
const cy=(G,r1,r2,h,n,col,x,y,z)=>{const m=new THREE.Mesh(new THREE.CylinderGeometry(r1,r2,h,n),M(col));m.position.set(x,y,z);m.castShadow=m.receiveShadow=true;G.add(m);return m};
const win=(G,x,y,z)=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(.09,.14),S2WINM);/* 窗戶：白天玻璃色，夜間點燈 */m.position.set(x,y,z);G.add(m)};
// 名稱看板：景點、博物館（建築、城堡）在建築頂端上方標名；餐廳不標
const LABC={s:'#2f5d3a',m:'#5b3f86'};
// 與河上代表大橋同名的景點（查理大橋、鏈橋、理髮師橋）：不另做模型、不另標名，大橋本身就是它
const brDup=p=>{const B=typeof S2BR!=='undefined'&&S2BR[p[0]],bn=(B&&B.n)||(typeof S2BRN!=='undefined'&&S2BRN[p[0]]);if(!bn)return false;const core=bn.split(/[ （(]/)[0],nm=p[2].split(' ')[0];return core.includes(nm)||nm.includes(core)};
const lab=(G,p)=>{const bg=LABC[p[1]];if(!bg||brDup(p))return;
G.updateMatrixWorld(true);const bb=new THREE.Box3().setFromObject(G);sgn(G,p[2],bg,(isFinite(bb.max.y)?bb.max.y:1)+.28)};
const SGM=new Map();const sgn=(G,txt,bg,y)=>{const T=signTex(txt,bg),gm=new THREE.PlaneGeometry(1.4,.39),uv=gm.attributes.uv;for(let i=0;i<uv.count;i++)uv.setXY(i,uv.getX(i)?T.u1:T.u0,uv.getY(i)?T.v1:T.v0);const mk=T.t.uuid;if(!SGM.has(mk))SGM.set(mk,new THREE.MeshBasicMaterial({map:T.t,side:THREE.DoubleSide,transparent:true,depthTest:false}));const m=new THREE.Mesh(gm,SGM.get(mk));m.position.y=y;m.renderOrder=20;G.add(m);signs.push(m)};
// ==================== 布拉格：依實景重新設計的景點、博物館、餐廳、交通 ====================
// 每個模型面朝 +z，底座圓盤頂面在 y=.08；餐廳另加一面縮小的食物圖示看板（見 model()）
const PX={};
const ptx=(k,w,h,fn)=>{if(PX[k])return PX[k];const c=document.createElement('canvas');c.width=w;c.height=h;fn(c.getContext('2d'),w,h);const t=new THREE.CanvasTexture(c);t.anisotropy=4;return PX[k]=t};
const ppl=(G,w,h,t,x,y,z,ry)=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshStandardMaterial({map:t,roughness:.7}));m.position.set(x,y,z);m.rotation.y=ry||0;G.add(m);return m};
// 雙坡屋頂（屋脊沿 x），w 寬、d 深、h 高
const pgb=(G,w,d,h,col,x,y,z,ry)=>{const s=new THREE.Shape();s.moveTo(-d/2,0);s.lineTo(d/2,0);s.lineTo(0,h);s.lineTo(-d/2,0);const g=new THREE.ExtrudeGeometry(s,{depth:w,bevelEnabled:false});g.translate(0,0,-w/2);g.rotateY(Math.PI/2);const m=new THREE.Mesh(g,M(col));m.position.set(x,y,z);m.rotation.y=ry||0;m.castShadow=true;G.add(m);return m};
const psign=(txt,bg,fg)=>ptx('sg'+txt+bg,256,48,(x,w,h)=>{x.fillStyle=bg;x.fillRect(0,0,w,h);x.fillStyle=fg||'#fff';x.font='bold 30px Georgia,serif';x.textAlign='center';x.textBaseline='middle';x.fillText(txt,w/2,h/2+2)});
const pwin=(G,x0,x1,n,y,z,col)=>{for(let i=0;i<n;i++){const x=n>1?x0+(x1-x0)*i/(n-1):x0;win(G,x,y,z)}};
// 窄長的舊城街屋（三角山牆朝街），供多個模型共用
const phouse=(G,w,h,d,wc,rc,x,z,ry)=>{const H=new THREE.Group();H.position.set(x,0,z);H.rotation.y=ry||0;G.add(H);bx(H,w,h,d,wc,0,.08+h/2,0);pgb(H,d+.02,w+.02,.16,rc,0,.08+h,0,Math.PI/2);const f=new THREE.Shape();f.moveTo(-w/2,0);f.lineTo(w/2,0);f.lineTo(0,.16);f.lineTo(-w/2,0);const gm=new THREE.Mesh(new THREE.ShapeGeometry(f),M(wc));gm.position.set(0,.08+h,d/2+.001);H.add(gm);for(let k=0;k<Math.floor(h/.13);k++)win(H,0,.17+k*.13,d/2+.005);return H};
const PRG3D={
'布拉格城堡':G=>{// 城堡宮殿長翼（奶白牆、灰綠屋頂）＋聖維特大教堂（哥德式、雙西塔、高聳南塔綠色銅頂、飛扶壁）
 const CR=0xece3cc,GR=0x6f8f7e,ST=0x8c8576,DK=0x4d4a44;
 bx(G,1.4,.24,.34,CR,0,.2,.28);pgb(G,1.42,.36,.1,GR,0,.32,.28);pwin(G,-.6,.6,9,.2,.452,0);
 [-.58,.58].forEach(x=>{bx(G,.22,.3,.6,CR,x,.23,-.05);pgb(G,.62,.24,.1,GR,x,.38,-.05,Math.PI/2)});
 bx(G,.9,.34,.32,ST,0,.25,-.18);pgb(G,.92,.34,.22,DK,0,.42,-.18);
 for(let i=0;i<6;i++){const x=-.36+i*.144;[-1,1].forEach(s=>{const b=bx(G,.03,.22,.08,ST,x,.25,-.18+s*.2);cn(G,.025,.1,4,ST,x,.41,-.18+s*.2)})}
 // 西立面雙塔
 [-.08,.08].forEach(z=>{bx(G,.1,.55,.1,ST,-.5,.36,-.18+z);cn(G,.08,.3,8,DK,-.5,.78,-.18+z)});
 const rose=new THREE.Mesh(new THREE.CircleGeometry(.05,16),M(0x3a5a8a,0x3a5a8a));rose.rotation.y=-Math.PI/2;rose.position.set(-.556,.42,-.18);G.add(rose);
 // 南塔：方塔＋文藝復興綠色銅頂
 bx(G,.16,.72,.16,ST,.12,.44,.02);cy(G,.09,.11,.12,8,GR,.12,.86,.02);DM(G,.1,GR,.12,.92,.02);cn(G,.03,.16,6,0xd9b24a,.12,1.06,.02);
 const ck=new THREE.Mesh(new THREE.CircleGeometry(.035,16),M(0xd9b24a));ck.position.set(.12,.66,.101);G.add(ck);
 cn(G,.04,.25,6,0x3a4a44,.3,.55,-.18)},
'舊城廣場與天文鐘':G=>{// 舊城市政廳鐘樓（天文鐘）＋泰恩教堂雙黑尖塔＋揚・胡斯紀念碑
 const ST=0xb5a88f,DK=0x2f2f33;
 bx(G,.2,.8,.2,ST,-.35,.48,.15);cn(G,.17,.22,4,DK,-.35,.99,.15,Math.PI/4);[-1,1].forEach(a=>[-1,1].forEach(b=>cn(G,.025,.1,4,DK,-.35+a*.09,.93,.15+b*.09)));
 bx(G,.24,.035,.24,ST,-.35,.86,.15);
 const clk=ptx('astro',128,128,(x,w)=>{const c=w/2;x.fillStyle='#2a4a8a';x.beginPath();x.arc(c,c,60,0,7);x.fill();x.fillStyle='#d9b24a';x.beginPath();x.arc(c,c,60,Math.PI*.15,Math.PI*.85);x.fill();x.fillStyle='#7a4a2a';x.beginPath();x.arc(c,c,60,Math.PI*1.1,Math.PI*1.9);x.fill();x.strokeStyle='#f2d070';x.lineWidth=4;x.beginPath();x.arc(c,c,58,0,7);x.stroke();x.beginPath();x.arc(c+10,c-6,34,0,7);x.stroke();for(let i=0;i<24;i++){const a=i/24*6.283;x.beginPath();x.moveTo(c+Math.cos(a)*50,c+Math.sin(a)*50);x.lineTo(c+Math.cos(a)*58,c+Math.sin(a)*58);x.stroke()}x.fillStyle='#f2d070';x.beginPath();x.arc(c,c,6,0,7);x.fill()});
 ppl(G,.15,.15,clk,-.35,.4,.252);ppl(G,.13,.13,ptx('cal',64,64,(x,w)=>{x.fillStyle='#e8dcc0';x.beginPath();x.arc(32,32,30,0,7);x.fill();x.strokeStyle='#8a5a2a';x.lineWidth=2;for(let i=0;i<12;i++){const a=i/12*6.283;x.beginPath();x.moveTo(32,32);x.lineTo(32+Math.cos(a)*30,32+Math.sin(a)*30);x.stroke()}x.fillStyle='#d9b24a';x.beginPath();x.arc(32,32,9,0,7);x.fill()}),-.35,.22,.252);
 bx(G,.36,.36,.28,0xe9dcc0,-.12,.26,.1);pgb(G,.3,.38,.14,0xb5473a,-.12,.44,.1);
 // 泰恩教堂：教堂主體＋兩座尖塔（主塔四角小尖塔）
 bx(G,.36,.4,.4,0xd8cdb4,.32,.28,-.22);pgb(G,.42,.38,.22,0x5a4a44,.32,.48,-.22,Math.PI/2);
 [.2,.44].forEach(x=>{bx(G,.11,.62,.11,0xd8cdb4,x,.39,-.02);cn(G,.09,.42,4,DK,x,.91,-.02,Math.PI/4);[-1,1].forEach(a=>[-1,1].forEach(b=>cn(G,.022,.13,4,DK,x+a*.06,.79,-.02+b*.06)));cn(G,.015,.06,4,0xd9b24a,x,1.15,-.02)});
 // 揚・胡斯紀念碑（深綠青銅群像）
 bx(G,.22,.05,.1,0x6a6a62,.25,.105,.32);[-.07,0,.07].forEach((x,i)=>{cy(G,.018,.026,.08+i%2*.02,7,0x3f5a4a,.25+x,.17,.32);const h=new THREE.Mesh(new THREE.SphereGeometry(.018,8,6),M(0x3f5a4a));h.position.set(.25+x,.23+i%2*.02,.32);G.add(h)})},
'布拉格猶太博物館':G=>{// 舊新猶太會堂（哥德式磚造、鋸齒山牆）＋西班牙會堂（摩爾式）＋舊猶太墓園墓碑群
 const BR=0x9a8670;bx(G,.38,.3,.26,BR,-.25,.23,.05);pgb(G,.4,.28,.22,0x6a5a4c,-.25,.38,.05,Math.PI/2);
 const gab=new THREE.Shape();gab.moveTo(-.14,0);for(let i=0;i<7;i++){const x=-.14+i*.04;gab.lineTo(x,(i<4?i:6-i)*.06);gab.lineTo(x+.04,(i<4?i:6-i)*.06)}gab.lineTo(.14,0);gab.lineTo(-.14,0);const gm=new THREE.Mesh(new THREE.ExtrudeGeometry(gab,{depth:.03,bevelEnabled:false}),M(0x8a6a50));gm.position.set(-.25,.38,.17);G.add(gm);
 [-.33,-.17].forEach(x=>{bx(G,.04,.12,.01,0x2a2a2a,x,.24,.181)});
 bx(G,.34,.32,.3,0xe2cfa6,.25,.24,-.15);DM(G,.12,0x7a8a6a,.25,.4,-.15);[-1,1].forEach(s=>{bx(G,.05,.38,.05,0xc8a066,.25+s*.15,.27,0);cn(G,.035,.08,8,0x7a8a6a,.25+s*.15,.5,0)});
 for(let i=0;i<3;i++){const x=.16+i*.09;bx(G,.05,.1,.01,0x5a3a2a,x,.2,.0);const a=new THREE.Mesh(new THREE.CircleGeometry(.025,10,0,Math.PI),M(0x5a3a2a));a.position.set(x,.25,.001);G.add(a)}
 for(let i=0;i<22;i++){const x=-.4+(i%11)*.06+((i*7)%5)*.004,z=.28+Math.floor(i/11)*.08;const t=bx(G,.035,.06+(i%3)*.015,.01,[0x8a8a82,0x7a7468,0x9a958a][i%3],x,.12,z);t.rotation.z=((i*13)%7-3)*.05;t.rotation.y=((i*5)%5-2)*.1}},
'國家博物館':G=>{// 新文藝復興長立面、中央大圓頂、四角塔頂、前方坡道與聖瓦茨拉夫雕像在前
 const CR=0xe2d6b8,RF=0x5f7a72,WH=0xf3ecdc;bx(G,1.3,.38,.42,CR,0,.27,0);bx(G,1.32,.04,.44,WH,0,.47,0);pwin(G,-.55,.55,10,.32,.212,0);pwin(G,-.55,.55,10,.17,.212,0);
 bx(G,.36,.46,.46,CR,0,.31,.02);for(let i=0;i<4;i++)cy(G,.018,.02,.26,8,WH,-.12+i*.08,.3,.26);const s=new THREE.Shape();s.moveTo(-.2,0);s.lineTo(.2,0);s.lineTo(0,.1);s.lineTo(-.2,0);const pd=new THREE.Mesh(new THREE.ExtrudeGeometry(s,{depth:.06,bevelEnabled:false}),M(WH));pd.position.set(0,.54,.22);G.add(pd);
 cy(G,.18,.2,.16,16,CR,0,.62,-.05);DM(G,.18,RF,0,.7,-.05);cy(G,.035,.04,.08,8,WH,0,.9,-.05);cn(G,.04,.08,8,RF,0,.97,-.05);
 [-.56,.56].forEach(x=>{bx(G,.2,.44,.44,CR,x,.3,0);DM(G,.08,RF,x,.52,0)});
 for(let i=0;i<5;i++)bx(G,.5-i*.04,.016,.06,0xd8ceb8,0,.088+i*.016,.32+i*.03-.0)},
'維謝赫拉德':G=>{// 聖彼得聖保羅聖殿：雙新哥德式鏤空尖塔（深灰綠），坐落在磚造堡壘城牆上
 const BR=0x9a6a4a,ST=0xd8cbb0,DK=0x3f4a44;
 const w=new THREE.Shape();w.moveTo(-.55,-.3);w.lineTo(.55,-.3);w.lineTo(.62,.05);w.lineTo(.4,.32);w.lineTo(-.4,.32);w.lineTo(-.62,.05);w.lineTo(-.55,-.3);const wm=new THREE.Mesh(new THREE.ExtrudeGeometry(w,{depth:.18,bevelEnabled:false}),M(BR));wm.rotation.x=-Math.PI/2;wm.position.y=.08;G.add(wm);
 for(let i=0;i<10;i++)bx(G,.06,.04,.06,BR,-.5+i*.11,.28,.3);
 bx(G,.5,.3,.26,ST,0,.41,-.05);pgb(G,.52,.28,.16,0x4a5a54,0,.56,-.05);
 [-.13,.13].forEach(x=>{bx(G,.11,.5,.11,ST,x,.51,.1);cn(G,.075,.42,8,DK,x,.97,.1);for(let k=0;k<4;k++){const r=new THREE.Mesh(new THREE.TorusGeometry(.06-k*.012,.006,4,8),M(DK));r.rotation.x=Math.PI/2;r.position.set(x,.82+k*.08,.1);G.add(r)}});
 const rw=new THREE.Mesh(new THREE.CircleGeometry(.05,14),M(0x3a5a8a,0x3a5a8a));rw.position.set(0,.45,.083);G.add(rw);
 [-.3,.3].forEach(x=>cn(G,.12,.3,7,0x3f8a4a,x,.38,.18))},
'瓦茨拉夫廣場':G=>{// 長條林蔭大道：中央綠帶與街燈，盡頭是聖瓦茨拉夫騎馬像（深色青銅）
 bx(G,.42,.012,1.25,0x9a948a,0,.086,0);bx(G,.14,.02,1.1,0x6aa456,0,.094,0);for(let i=0;i<5;i++){cy(G,.008,.01,.22,5,0x2f2f33,-.17,.19,-.48+i*.24);bx(G,.03,.03,.03,0xffe6a0,-.17,.3,-.48+i*.24);cy(G,.008,.01,.22,5,0x2f2f33,.17,.19,-.36+i*.24);bx(G,.03,.03,.03,0xffe6a0,.17,.3,-.36+i*.24)}
 bx(G,.24,.16,.16,0x9a9282,0,.16,-.48);const H=new THREE.Group();H.position.set(0,.24,-.48);G.add(H);const D=0x3a4a40;bx(H,.06,.06,.18,D,0,.07,0);[-1,1].forEach(a=>[-1,1].forEach(b=>bx(H,.018,.07,.018,D,a*.02,.01,b*.06)));const nk=bx(H,.04,.08,.04,D,0,.12,.08);nk.rotation.x=.5;bx(H,.035,.035,.06,D,0,.16,.11);cy(H,.018,.024,.08,6,D,0,.14,-.01);const hd=new THREE.Mesh(new THREE.SphereGeometry(.018,8,6),M(D));hd.position.set(0,.2,-.01);H.add(hd);cy(H,.004,.004,.18,4,D,.03,.2,0);bx(H,.004,.04,.025,0xd9b24a,.03,.27,.01);
 [[-.33,0xe6c88a],[.33,0xd9b3a0]].forEach(([x,c])=>{for(let i=0;i<4;i++)phouse(G,.18,.38+(i%2)*.08,.24,[c,0xf0e2c0,0xc8d6c8,0xe8cfa0][i],[0xb5473a,0x6a7f9a][i%2],x,-.42+i*.3,x<0?Math.PI/2:-Math.PI/2)})},
'黃金巷':G=>{// 城堡北牆下的彩色小屋（22 號藍屋是卡夫卡曾住處），後方城牆與達利波爾卡圓塔
 bx(G,1.2,.42,.14,0xbdb39c,0,.29,-.22);for(let i=0;i<12;i++)bx(G,.05,.05,.14,0xbdb39c,-.55+i*.1,.52,-.22);
 cy(G,.17,.19,.6,12,0xbdb39c,.55,.38,-.15);cn(G,.21,.24,12,0x5a4a40,.55,.8,-.15);
 const cols=[0xf2c14e,0x5b8fd9,0xe8574a,0x7ab87a,0xf4a6c0,0x5bc0c0,0xf2e2b0];for(let i=0;i<7;i++){const x=-.52+i*.15,h=.16+(i%3)*.03;bx(G,.14,h,.16,cols[i],x,.08+h/2,-.06);pgb(G,.16,.18,.08,i%2?0xb5473a:0x8a4a32,x,.08+h,-.06);bx(G,.04,.08,.01,0x5a3a2a,x,.12,.021);win(G,x+.03,.08+h*.65,.021);bx(G,.02,.05,.02,0x8a4a32,x+.04,.14+h,-.08)}},
'聖尼古拉教堂':G=>{// 小城聖尼古拉教堂：巴洛克粉白立面、巨大綠色銅圓頂與高聳鐘樓
 const CR=0xf1e3d4,PK=0xe8c8c0,GR=0x5f9a7a;bx(G,.5,.34,.6,CR,-.1,.25,0);const fr=new THREE.Shape();fr.moveTo(-.25,0);fr.lineTo(.25,0);fr.lineTo(.25,.22);fr.quadraticCurveTo(.12,.24,0,.34);fr.quadraticCurveTo(-.12,.24,-.25,.22);fr.lineTo(-.25,0);const fm=new THREE.Mesh(new THREE.ExtrudeGeometry(fr,{depth:.06,bevelEnabled:false}),M(PK));fm.position.set(-.1,.42,.25);G.add(fm);
 [-.2,-.1,0].forEach(x=>cy(G,.016,.018,.3,8,0xfff8ea,x,.26,.31));win(G,-.1,.52,.312);
 cy(G,.2,.22,.18,16,CR,-.1,.51,-.12);const dm=new THREE.Mesh(new THREE.SphereGeometry(.22,16,10,0,6.283,0,1.5708),M(GR));dm.scale.y=1.25;dm.position.set(-.1,.6,-.12);G.add(dm);cy(G,.05,.06,.1,8,CR,-.1,.92,-.12);DM(G,.06,GR,-.1,.97,-.12);cn(G,.015,.08,6,0xd9b24a,-.1,1.06,-.12);
 bx(G,.18,.78,.18,CR,.3,.47,-.12);cy(G,.1,.12,.12,8,GR,.3,.92,-.12);DM(G,.11,GR,.3,.98,-.12);cy(G,.04,.05,.08,8,GR,.3,1.12,-.12);cn(G,.035,.14,8,GR,.3,1.22,-.12);win(G,.3,.7,-.029)},
'列儂牆':G=>{// 塗滿和平塗鴉的長牆，中央約翰・藍儂畫像
 const T=ptx('lennon',512,128,(x,w,h)=>{const cs=['#e83a5a','#2f8fe0','#f2c230','#3fb06a','#a05ad8','#ff7a2a','#1ac0c0','#ffffff'];x.fillStyle='#f4efe6';x.fillRect(0,0,w,h);for(let i=0;i<180;i++){x.fillStyle=cs[i%8];x.globalAlpha=.85;x.beginPath();x.ellipse((i*61)%w,(i*37)%h,6+(i%5)*5,4+(i%4)*4,i,0,7);x.fill()}x.globalAlpha=1;x.font='bold 22px sans-serif';['PEACE','LOVE','IMAGINE','☮','♥','ALL YOU NEED IS LOVE'].forEach((t,i)=>{x.fillStyle=cs[(i*3)%8];x.fillText(t,10+i*84,24+(i%3)*40)});
  x.fillStyle='#f6e6c8';x.beginPath();x.ellipse(256,70,34,44,0,0,7);x.fill();x.fillStyle='#3a2a1a';x.beginPath();x.ellipse(256,40,40,26,0,Math.PI,0);x.fill();x.fillRect(216,40,14,50);x.fillRect(282,40,14,50);x.strokeStyle='#222';x.lineWidth=4;[240,272].forEach(cx=>{x.beginPath();x.arc(cx,68,12,0,7);x.stroke()});x.beginPath();x.moveTo(252,68);x.lineTo(260,68);x.stroke()});
 bx(G,1.2,.36,.08,0xd8cfc0,0,.26,0);ppl(G,1.18,.34,T,0,.26,.042);ppl(G,1.18,.34,T,0,.26,-.042,Math.PI);bx(G,1.22,.03,.1,0xb5a88f,0,.455,0);
 [-.45,.45].forEach(x=>cn(G,.12,.34,7,0x4f9a58,x,.4,-.2))},
'跳舞的房子':G=>{// 跳舞的房子：玻璃「金姐」（腰身內縮）挽著混凝土「佛雷」（波浪窗列），頂上金屬網狀「梅杜莎」
 const ft=new THREE.CylinderGeometry(.17,.13,.12,16);const g1=new THREE.Group();g1.position.set(-.2,0,.05);G.add(g1);
 const glass=new THREE.MeshStandardMaterial({color:0x9ac8e0,roughness:.15,metalness:.4,transparent:true,opacity:.85});
 [[.16,.1,.18],[.11,.18,.28],[.13,.27,.18],[.17,.36,.14]].forEach(([r,y,h])=>{const m=new THREE.Mesh(new THREE.CylinderGeometry(r,r*.9,h,16),glass);m.position.y=.08+y;g1.add(m)});
 for(let i=0;i<5;i++){cy(g1,.008,.008,.14,4,0x6a6a6a,Math.cos(i*1.3)*.1,.13,Math.sin(i*1.3)*.1)}
 const F=new THREE.Group();F.position.set(.14,0,0);G.add(F);bx(F,.36,.58,.32,0xe8e0d2,0,.37,0);
 for(let r=0;r<6;r++)for(let c=0;c<4;c++){const y=.15+r*.09,x=-.12+c*.08+Math.sin(r*1.3+c)*.015;bx(F,.05,.04,.01,0x3a4a5a,x,y,.161)}
 for(let r=0;r<5;r++){const b=bx(F,.37,.006,.33,0xc8c0b0,0,.19+r*.09+Math.sin(r)*.01,0);b.rotation.z=Math.sin(r*1.7)*.05}
 const md=new THREE.Mesh(new THREE.SphereGeometry(.12,10,6,0,6.283,0,1.6),new THREE.MeshStandardMaterial({color:0x8a8e92,metalness:.7,roughness:.4,wireframe:true}));md.scale.y=.7;md.position.set(.14,.7,0);G.add(md);cy(G,.1,.1,.03,12,0x8a8e92,.14,.68,0)},
'佩特任瞭望塔':G=>{// 佩特任瞭望塔：八角形鋼架塔（仿艾菲爾鐵塔），位於佩特任山林間
 const S=0x7a5a42;cy(G,.4,.46,.08,16,0x6aa456,0,.12,0);
 const leg=(a)=>{const x0=Math.cos(a)*.2,z0=Math.sin(a)*.2,x1=Math.cos(a)*.04,z1=Math.sin(a)*.04;const v0=new THREE.Vector3(x0,.16,z0),v1=new THREE.Vector3(x1,1.18,z1),d=v1.clone().sub(v0),m=new THREE.Mesh(new THREE.CylinderGeometry(.012,.016,d.length(),5),M(S));m.position.copy(v0).addScaledVector(d,.5);m.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),d.normalize());G.add(m)};
 for(let i=0;i<8;i++)leg(i/8*6.283);[.35,.6,.85,1.05].forEach((y,i)=>{const r=.2-(y-.16)/1.02*.16;const t=new THREE.Mesh(new THREE.TorusGeometry(r,.008,4,8),M(S));t.rotation.x=Math.PI/2;t.position.y=y;G.add(t);if(i===1){cy(G,r+.03,r+.03,.02,8,S,0,y,0)}});
 cy(G,.05,.05,.06,8,S,0,1.2,0);cn(G,.02,.12,6,S,0,1.29,0);cy(G,.003,.003,.1,4,0xc8102e,0,1.37,0);
 [[-.3,.2],[.32,.18],[-.25,-.3],[.28,-.26]].forEach(([x,z])=>{cy(G,.02,.025,.12,5,0x7a5638,x,.2,z);const c=new THREE.Mesh(new THREE.SphereGeometry(.1,8,6),M(0x4f9a58));c.position.set(x,.32,z);G.add(c)})},
'斯特拉霍夫圖書館':G=>{// 斯特拉霍夫修道院：聖母升天教堂雙塔（白牆、綠色洋蔥形頂）＋巴洛克圖書館長廳
 const CR=0xf3ead6,GR=0x5f9a7a;bx(G,.4,.36,.5,CR,-.25,.26,0);pgb(G,.52,.4,.16,0xb5473a,-.25,.44,0,Math.PI/2);
 [-.38,-.12].forEach(x=>{bx(G,.11,.6,.11,CR,x,.38,.22);const o=new THREE.Mesh(new THREE.SphereGeometry(.07,12,8),M(GR));o.scale.y=1.2;o.position.set(x,.74,.22);G.add(o);cy(G,.035,.045,.06,8,GR,x,.83,.22);cn(G,.025,.1,8,GR,x,.9,.22);win(G,x,.52,.276)});
 bx(G,.52,.3,.32,0xe8d8b0,.25,.23,-.05);pgb(G,.54,.34,.14,0x6a7f9a,.25,.38,-.05);pwin(G,.05,.45,5,.24,.111,0);
 const lib=ptx('lib',128,64,(x,w,h)=>{x.fillStyle='#5a3a22';x.fillRect(0,0,w,h);for(let i=0;i<16;i++){x.fillStyle=['#8a4a2a','#c89a4a','#4a5a2a','#7a2a2a'][i%4];x.fillRect(i*8+1,6,6,24);x.fillRect(i*8+1,36,6,24)}x.fillStyle='#d9b24a';x.fillRect(0,31,w,3)});ppl(G,.14,.07,lib,.25,.38,.111)},
'火藥塔':G=>{// 火藥塔：晚期哥德式黑灰色城門塔，陡峭尖頂與四角小尖塔，下方拱門通道
 const DK=0x5a5650,RF=0x2f2f33;bx(G,.34,.82,.34,DK,0,.49,0);const a=new THREE.Mesh(new THREE.CircleGeometry(.09,12,0,Math.PI),M(0x1a1a1a));a.position.set(0,.24,.171);G.add(a);bx(G,.18,.16,.01,0x1a1a1a,0,.16,.171);
 [.42,.62].forEach(y=>[-.08,.08].forEach(x=>{bx(G,.05,.1,.01,0x2a2a2a,x,y,.171);const t=new THREE.Mesh(new THREE.CircleGeometry(.025,8,0,Math.PI),M(0x2a2a2a));t.position.set(x,y+.05,.171);G.add(t)}));
 for(let i=0;i<4;i++)bx(G,.36,.012,.36,0x7a766e,0,.32+i*.17,0);bx(G,.38,.04,.38,0x7a766e,0,.92,0);
 cn(G,.26,.5,4,RF,0,1.19,0,Math.PI/4);[-1,1].forEach(x=>[-1,1].forEach(z=>{cy(G,.03,.03,.1,6,DK,x*.16,.97,z*.16);cn(G,.04,.18,6,RF,x*.16,1.11,z*.16)}));cn(G,.015,.08,4,0xd9b24a,0,1.47,0)},
'市民會館':G=>{// 市民會館：新藝術風格，奶黃立面、正門上方半圓形彩色馬賽克〈向布拉格致敬〉、後方綠色圓頂
 const CR=0xf0dca0,WH=0xf8f0dc,GR=0x5f9a7a;bx(G,1.0,.46,.46,CR,0,.31,0);bx(G,1.02,.03,.48,WH,0,.55,0);pwin(G,-.42,.42,8,.42,.231,0);pwin(G,-.42,.42,8,.22,.231,0);
 bx(G,.36,.6,.2,CR,0,.38,.2);const mos=ptx('mosaic',128,64,(x,w,h)=>{const g=x.createRadialGradient(64,64,4,64,64,64);g.addColorStop(0,'#f2d070');g.addColorStop(.5,'#e88a3a');g.addColorStop(1,'#3a6aa0');x.fillStyle=g;x.beginPath();x.arc(64,64,62,Math.PI,0);x.fill();for(let i=0;i<9;i++){x.fillStyle=['#fff','#c8102e','#2f8a4a'][i%3];x.beginPath();x.arc(20+i*11,52-Math.sin(i/8*3.14)*18,4,0,7);x.fill()}x.strokeStyle='#d9b24a';x.lineWidth=4;x.beginPath();x.arc(64,64,62,Math.PI,0);x.stroke()});
 const sm=new THREE.Mesh(new THREE.CircleGeometry(.15,20,0,Math.PI),new THREE.MeshStandardMaterial({map:mos,roughness:.4}));sm.position.set(0,.5,.302);G.add(sm);
 bx(G,.2,.22,.01,0x3a2a1a,0,.19,.301);bx(G,.42,.02,.12,0x6a5a3a,0,.31,.34);[-.16,.16].forEach(x=>{cy(G,.012,.012,.12,6,0x6a5a3a,x,.25,.38)});
 [-.14,.14].forEach(x=>{const f=new THREE.Group();f.position.set(x,.68,.25);G.add(f);cy(f,.015,.025,.08,6,0xd9c890,0,.04,0);const h=new THREE.Mesh(new THREE.SphereGeometry(.016,8,6),M(0xd9c890));h.position.y=.095;f.add(h)});
 cy(G,.17,.19,.12,16,CR,0,.62,-.08);const dm=new THREE.Mesh(new THREE.SphereGeometry(.18,16,10,0,6.283,0,1.5708),M(GR));dm.scale.y=.9;dm.position.set(0,.68,-.08);G.add(dm);cy(G,.03,.04,.08,8,0xd9b24a,0,.86,-.08)},
'布拉格地鐵':G=>{// 布拉格地鐵入口：往下的樓梯、玻璃雨棚、立柱上的地鐵標誌（三角箭頭 M）
 const lg=ptx('metro',64,64,(x,w)=>{x.fillStyle='#fff';x.fillRect(0,0,w,w);x.fillStyle='#e2001a';x.beginPath();x.moveTo(8,56);x.lineTo(32,8);x.lineTo(56,56);x.closePath();x.fill();x.fillStyle='#fff';x.font='bold 26px sans-serif';x.textAlign='center';x.fillText('M',32,50)});
 bx(G,.5,.02,.7,0x7a7670,0,.09,0);for(let i=0;i<6;i++)bx(G,.34,.03,.08,0x9a958a,0,.085-i*.005,-.25+i*.09);[-1,1].forEach(s=>bx(G,.04,.14,.7,0xb8b2a6,s*.21,.15,0));
 const gl=new THREE.MeshStandardMaterial({color:0xbfe0f0,transparent:true,opacity:.55,roughness:.1});const c=new THREE.Mesh(new THREE.BoxGeometry(.5,.015,.56),gl);c.position.set(0,.4,0);c.rotation.x=.12;G.add(c);[-1,1].forEach(a=>[-1,1].forEach(b=>cy(G,.01,.01,.3,6,0x5a5a5a,a*.23,.25,b*.25)));
 cy(G,.015,.015,.5,6,0x5a5a5a,.32,.33,.3);ppl(G,.14,.14,lg,.32,.62,.31);ppl(G,.14,.14,lg,.32,.62,.29,Math.PI)},
'布拉格電車與公車':G=>{// 電車站：候車亭＋紅白配色的 Tatra 電車
 bx(G,.44,.02,.14,0x9a958a,0,.1,.18);const gl=new THREE.MeshStandardMaterial({color:0xbfe0f0,transparent:true,opacity:.5});const s=new THREE.Mesh(new THREE.BoxGeometry(.4,.24,.01),gl);s.position.set(0,.23,.12);G.add(s);bx(G,.44,.02,.16,0x3a4a5a,0,.36,.18);bx(G,.12,.1,.01,0xe2001a,.14,.3,.25);
 const T=new THREE.Group();T.position.set(0,.08,-.12);G.add(T);bx(T,.9,.16,.18,0xe8e0c8,0,.12,0);bx(T,.9,.08,.18,0xc8102e,0,.04+.02,0);bx(T,.8,.06,.185,0x2a3a4a,0,.15,0);bx(T,.92,.03,.16,0xc8102e,0,.215,0);cy(T,.005,.005,.1,4,0x333,0,.28,0);bx(T,.12,.01,.01,0x333,0,.33,0);
 [-.3,.3].forEach(x=>[-.07,.07].forEach(z=>cy(T,.035,.035,.02,10,0x2a2a2a,x,.0,z)))},
'布拉格火車與機場':G=>{// 布拉格中央車站（Fanta 大樓）：新藝術風格，中央大拱窗＋兩座塔樓、圓頂
 const CR=0xf0e0b8,GR=0x5f8a7a;bx(G,1.0,.38,.38,CR,0,.27,0);pwin(G,-.42,.42,8,.3,.191,0);
 const ar=new THREE.Shape();ar.moveTo(-.2,0);ar.lineTo(.2,0);ar.lineTo(.2,.2);ar.absarc(0,.2,.2,0,Math.PI,false);ar.lineTo(-.2,0);const am=new THREE.Mesh(new THREE.ExtrudeGeometry(ar,{depth:.06,bevelEnabled:false}),M(CR));am.position.set(0,.08,.17);G.add(am);
 const gw=new THREE.Mesh(new THREE.CircleGeometry(.16,20,0,Math.PI),new THREE.MeshStandardMaterial({color:0x6a9ac0,roughness:.2,metalness:.3,emissive:0x203040}));gw.position.set(0,.36,.231);G.add(gw);bx(G,.32,.2,.01,0x5a7a9a,0,.26,.231);
 [-.4,.4].forEach(x=>{bx(G,.12,.66,.12,CR,x,.41,.12);cy(G,.07,.07,.08,8,GR,x,.78,.12);DM(G,.07,GR,x,.82,.12);cn(G,.012,.08,6,0xd9b24a,x,.93,.12)});
 DM(G,.2,GR,0,.46,-.05);bx(G,.6,.02,.06,0xd9b24a,0,.52,.2)}
};
// 布拉格餐廳：依實際店面設計；model() 另加縮小的食物圖示看板
const PRGR={
'Lokál Dlouhááá':G=>{const H=phouse(G,.5,.42,.4,0xe8dcc0,0xb5473a,0,0);ppl(G,.36,.07,psign('LOKÁL','#1f3a2a','#f2e2b0'),0,.2,.205);[-.15,.15].forEach(x=>{const a=new THREE.Mesh(new THREE.CircleGeometry(.06,10,0,Math.PI),M(0xffe6a0));a.position.set(x,.14,.205);G.add(a)});cy(G,.07,.07,.05,12,0xb8b2a6,.3,.3,.12)},
'Café Savoy':G=>{bx(G,.62,.46,.44,0xe9d8b8,0,.31,0);bx(G,.64,.03,.46,0xf6eedc,0,.55,0);pwin(G,-.22,.22,4,.42,.221,0);bx(G,.56,.14,.01,0x3a4a3a,0,.16,.221);pwin(G,-.2,.2,3,.17,.225,0);ppl(G,.3,.06,psign('CAFÉ SAVOY','#2a3a2a','#e8c868'),0,.26,.226);pgb(G,.64,.46,.12,0x6a7f9a,0,.555,0)},
'Café Louvre':G=>{bx(G,.6,.5,.42,0xece0c8,0,.33,0);pwin(G,-.2,.2,4,.24,.211,0);pwin(G,-.2,.2,4,.42,.211,0);ppl(G,.36,.06,psign('CAFÉ LOUVRE','#f6eedc','#8a2a2a'),0,.32,.212);bx(G,.62,.03,.44,0xf6eedc,0,.59,0);pgb(G,.62,.44,.12,0x5f7a72,0,.6,0)},
'Café Imperial':G=>{bx(G,.62,.48,.42,0xd8c8a0,0,.32,0);const tl=ptx('imptile',64,64,(x,w)=>{x.fillStyle='#c8b080';x.fillRect(0,0,w,w);x.strokeStyle='#8a6a3a';x.lineWidth=2;for(let i=0;i<4;i++){x.strokeRect(i*16+2,2,12,60)}});ppl(G,.6,.2,tl,0,.45,.211);bx(G,.56,.14,.01,0x2a2a2a,0,.16,.211);pwin(G,-.2,.2,3,.17,.215,0);ppl(G,.3,.06,psign('IMPERIAL','#8a1a1a','#f2d070'),0,.29,.214)},
'Pivovarský dům':G=>{bx(G,.6,.42,.44,0xe2c89a,0,.29,0);pgb(G,.62,.46,.14,0xb5473a,0,.5,0);pwin(G,-.2,.2,3,.38,.221,0);[-.14,.06].forEach(x=>{cy(G,.07,.08,.12,14,0xc8803a,x,.16,.18);DM(G,.07,0xb87030,x,.22,.18)});ppl(G,.36,.06,psign('PIVOVARSKÝ DŮM','#3a2a1a','#f2c060'),0,.3,.222)},
'U Fleků':G=>{bx(G,.6,.4,.36,0xd8cbb0,0,.28,-.06);pgb(G,.62,.4,.2,0x6a4a3a,0,.48,-.06);const ck=ptx('flek',64,64,(x,w)=>{x.fillStyle='#f4ead0';x.beginPath();x.arc(32,32,30,0,7);x.fill();x.strokeStyle='#2a2a2a';x.lineWidth=3;x.beginPath();x.arc(32,32,28,0,7);x.stroke();x.beginPath();x.moveTo(32,32);x.lineTo(32,12);x.moveTo(32,32);x.lineTo(46,36);x.stroke()});const cm=new THREE.Mesh(new THREE.CircleGeometry(.06,16),new THREE.MeshStandardMaterial({map:ck}));cm.position.set(.2,.3,.125);G.add(cm);bx(G,.02,.02,.06,0x2a2a2a,.2,.38,.1);
 for(let i=0;i<3;i++){bx(G,.26,.02,.07,0x7a4a2a,-.08,.15,.2+i*.0);}[-.2,0].forEach(x=>{bx(G,.18,.02,.08,0x7a4a2a,x,.15,.24);bx(G,.18,.02,.03,0x5a3a20,x,.1,.3);bx(G,.18,.02,.03,0x5a3a20,x,.1,.18)});ppl(G,.26,.05,psign('U FLEKŮ','#2a1a12','#f2d070'),-.05,.4,.141)},
'Kolkovna Olympia':G=>{bx(G,.6,.44,.42,0xece4d0,0,.3,0);pwin(G,-.2,.2,4,.42,.211,0);bx(G,.62,.04,.12,0x2f6a3a,0,.22,.26);bx(G,.62,.01,.14,0xf2c230,0,.2,.27);bx(G,.5,.12,.01,0x2a2a2a,0,.14,.211);ppl(G,.36,.06,psign('KOLKOVNA','#2f6a3a','#f2e2b0'),0,.32,.212)},
'Čestr':G=>{const gl=new THREE.MeshStandardMaterial({color:0x7aa0b8,roughness:.15,metalness:.4});const m=new THREE.Mesh(new THREE.BoxGeometry(.6,.36,.4),gl);m.position.y=.26;G.add(m);bx(G,.62,.03,.42,0x2a2a2a,0,.455,0);for(let i=0;i<5;i++)bx(G,.012,.36,.01,0x2a2a2a,-.24+i*.12,.26,.201);ppl(G,.22,.05,psign('ČESTR','#1a1a1a','#e8574a'),0,.42,.212);pwin(G,-.18,.18,3,.18,.206,0)},
'Eska':G=>{bx(G,.66,.38,.42,0xa8604a,0,.27,0);for(let i=0;i<4;i++){bx(G,.11,.22,.01,0x2a3a44,-.24+i*.16,.28,.211);bx(G,.12,.012,.012,0x5a3a2a,-.24+i*.16,.28,.215)}[-.2,0,.2].forEach(x=>pgb(G,.22,.42,.12,0x5a5a5a,x,.46,0,Math.PI/2));cy(G,.03,.035,.35,8,0xa8604a,.28,.6,-.12);ppl(G,.2,.05,psign('ESKA','#f6eedc','#2a2a2a'),0,.12,.212)},
'Hergetova Cihelna':G=>{bx(G,.62,.32,.34,0xb87a5a,0,.24,-.08);pgb(G,.64,.38,.14,0x8a4a32,0,.4,-.08);pwin(G,-.2,.2,4,.26,.091,0);bx(G,.66,.02,.24,0x8a6a4a,0,.1,.2);[-.18,.12].forEach(x=>{cy(G,.006,.006,.2,4,0x5a5a5a,x,.2,.22);cn(G,.12,.06,8,0xf6eedc,x,.31,.22);cy(G,.04,.04,.01,8,0xffffff,x,.15,.22)});ppl(G,.3,.05,psign('CIHELNA','#f6eedc','#6a2a1a'),0,.36,.091)},
'U Medvídků':G=>{phouse(G,.52,.4,.4,0xc84a3a,0x8a3a2a,0,0);ppl(G,.36,.06,psign('U MEDVÍDKŮ','#2a1a12','#f2d070'),0,.18,.205);const b=ptx('bear',64,64,(x)=>{x.fillStyle='#f2d070';x.beginPath();x.arc(32,32,30,0,7);x.fill();x.fillStyle='#5a3a1a';x.beginPath();x.arc(32,36,16,0,7);x.fill();x.beginPath();x.arc(20,22,7,0,7);x.fill();x.beginPath();x.arc(44,22,7,0,7);x.fill()});const bm=new THREE.Mesh(new THREE.CircleGeometry(.05,14),new THREE.MeshStandardMaterial({map:b}));bm.position.set(.2,.36,.23);G.add(bm);bx(G,.06,.01,.01,0x2a2a2a,.2,.42,.22)},
'Bake Shop Praha':G=>{bx(G,.5,.36,.36,0xf4ead6,0,.26,0);pgb(G,.52,.38,.12,0xb5473a,0,.44,0);const aw=ptx('awn',64,32,(x,w,h)=>{for(let i=0;i<8;i++){x.fillStyle=i%2?'#ffffff':'#e8574a';x.fillRect(i*8,0,8,h)}});const a=ppl(G,.48,.1,aw,0,.24,.22);a.rotation.x=-.6;bx(G,.4,.12,.01,0x3a2a1a,0,.15,.181);ppl(G,.3,.05,psign('BAKE SHOP','#f4ead6','#c8553d'),0,.34,.182)},
"Pork's Mostecká":G=>{phouse(G,.4,.38,.36,0xe8d6b0,0xb5473a,0,0);bx(G,.3,.1,.01,0x2a2a2a,0,.14,.185);ppl(G,.3,.05,psign("PORK'S",'#5a1a1a','#f2d070'),0,.27,.186);const k=new THREE.Mesh(new THREE.SphereGeometry(.05,10,8),M(0xb8703a));k.scale.set(1,.8,.8);k.position.set(.22,.3,.24);G.add(k);bx(G,.01,.08,.01,0xf4ead6,.22,.38,.24)},
'Havelské tržiště（哈維爾市場）':G=>{// 哈維爾市場：紅白條紋遮棚的攤位排成一列
 const aw=ptx('hav',64,32,(x,w,h)=>{for(let i=0;i<8;i++){x.fillStyle=i%2?'#ffffff':'#c8102e';x.fillRect(i*8,0,8,h)}});
 for(let r=0;r<2;r++)for(let i=0;i<3;i++){const x=-.33+i*.33,z=-.15+r*.3;bx(G,.28,.08,.18,0x8a6a4a,x,.12,z);[-1,1].forEach(a=>[-1,1].forEach(b=>cy(G,.006,.006,.22,4,0x5a5a5a,x+a*.13,.19,z+b*.08)));const t=ppl(G,.3,.2,aw,x,.3,z);t.rotation.x=-Math.PI/2+.25;for(let k=0;k<4;k++)bx(G,.05,.03,.05,[0xe8574a,0xf2c230,0x6bab5c,0xb07ad0][(k+i)%4],x-.09+k*.06,.18,z)}},
'Pražská tržnice（Holešovice 市場）':G=>{// 霍萊肖維采市場：舊屠宰場紅磚展館（山牆朝前），前方攤位
 [-.3,.3].forEach(x=>{bx(G,.42,.3,.5,0xb8704a,x,.23,-.05);pgb(G,.52,.44,.16,0x6a4a3a,x,.38,-.05,Math.PI/2);const f=new THREE.Shape();f.moveTo(-.21,0);f.lineTo(.21,0);f.lineTo(0,.16);f.lineTo(-.21,0);const m=new THREE.Mesh(new THREE.ShapeGeometry(f),M(0xb8704a));m.position.set(x,.38,.201);G.add(m);const c=new THREE.Mesh(new THREE.CircleGeometry(.04,12),M(0xf4ead6));c.position.set(x,.44,.203);G.add(c);bx(G,.14,.16,.01,0x3a2a1a,x,.16,.202);pwin(G,x-.14,x+.14,2,.28,.202,0)});
 for(let i=0;i<3;i++){bx(G,.16,.06,.1,0x8a6a4a,-.28+i*.28,.11,.33);bx(G,.18,.01,.12,[0x2f8a4a,0xe8574a,0x3f7fc0][i],-.28+i*.28,.24,.33);[-.07,.07].forEach(a=>cy(G,.005,.005,.12,4,0x5a5a5a,-.28+i*.28+a,.18,.33))}}
};
Object.assign(PRG3D,PRGR);
// ==================== 維也納、布達佩斯、布拉提斯拉瓦、CK 小鎮：依實景設計的景點、博物館、餐廳、交通 ====================
// 共用小工具（面朝 +z、地面 y=.08）
const Qhip=(G,w,d,h,col,x,y,z)=>{const m=cn(G,.5,h,4,col,x,y+h/2,z,Math.PI/4);m.scale.set(w/.7071,1,d/.7071);return m};
const Qtree=(G,x,z,s,col)=>{s=s||1;cy(G,.015*s,.02*s,.12*s,5,0x6a4a30,x,.14*s,z);const c=new THREE.Mesh(new THREE.SphereGeometry(.09*s,8,6),M(col||0x5f9a58));c.position.set(x,.08+.2*s,z);G.add(c)};
const Qfig=(G,x,y,z,col,s)=>{s=s||1;cy(G,.014*s,.022*s,.08*s,6,col,x,y+.04*s,z);const h=new THREE.Mesh(new THREE.SphereGeometry(.016*s,8,6),M(col));h.position.set(x,y+.1*s,z);G.add(h)};
const Qpal=(G,w,h,d,wall,roof,x,z,o)=>{o=o||{};bx(G,w,h,d,wall,x,.08+h/2,z);bx(G,w+.02,.025,d+.02,o.trim||0xf6f0e2,x,.08+h,z);if(o.roof!=='flat')Qhip(G,w,d,o.rh||.12,roof,x,.08+h+.012,z);const n=o.n||Math.max(2,Math.round(w/.11)),rows=o.rows||Math.max(1,Math.floor(h/.14));for(let r=0;r<rows;r++)pwin(G,x-w/2+w/(n*2),x+w/2-w/(n*2),n,.08+h*(r+.55)/rows,z+d/2+.003,0)};
const Qawn=(G,w,x,y,z,c1,c2)=>{const t=ptx('awn'+c1+c2,64,32,(c,W,H)=>{for(let i=0;i<8;i++){c.fillStyle=i%2?c2:c1;c.fillRect(i*8,0,8,H)}c.fillStyle=c1;for(let i=0;i<8;i++){c.beginPath();c.arc(i*8+4,H,4,Math.PI,0);c.fill()}});const a=ppl(G,w,.1,t,x,y,z);a.rotation.x=-.75;return a};
// 店面：一樓玻璃櫥窗＋招牌＋（遮陽篷）＋樓上窗戶
const Qshop=(G,o)=>{const w=o.w||.6,h=o.h||.46,d=o.d||.42,x=o.x||0,z=o.z||0,f=z+d/2;bx(G,w,h,d,o.wall,x,.08+h/2,z);
 if(o.roof==='gable')pgb(G,w+.02,d+.04,o.rh||.16,o.rc,x,.08+h,z);else if(o.roof==='mansard'){bx(G,w-.04,.1,d-.04,o.rc,x,.08+h+.05,z);bx(G,w+.02,.02,d+.02,0xf6f0e2,x,.08+h,z)}else if(o.roof==='hip')Qhip(G,w,d,o.rh||.12,o.rc,x,.08+h,z);else bx(G,w+.02,.025,d+.02,o.rc||0xf6f0e2,x,.08+h+.012,z);
 bx(G,w-.04,.15,.012,o.gw||0x2a3038,x,.165,f+.003);const nw=o.nw||3;for(let i=0;i<nw;i++){const wx=x-w/2+.06+(w-.12)*(i+.5)/nw;const g=new THREE.Mesh(new THREE.PlaneGeometry((w-.16)/nw*.8,.11),S2SHOPM);g.position.set(wx,.165,f+.011);G.add(g)}
 bx(G,.08,.13,.014,o.door||0x4a3020,x+(o.dx||0),.145,f+.006);
 if(o.sign)ppl(G,Math.min(w-.06,.5),.055,psign(o.sign[0],o.sign[1],o.sign[2]),x,.27,f+.012);
 if(o.awn)Qawn(G,w-.04,x,.3,f+.05,o.awn[0],o.awn[1]);
 const rows=Math.max(0,Math.floor((h-.26)/.12));for(let r=0;r<rows;r++)pwin(G,x-w/2+.08,x+w/2-.08,o.uw||Math.max(2,Math.round(w/.13)),.38+r*.12,f+.004,0)};
const Qsq=(G,s,h,col,x,z)=>bx(G,s,h,s,col,x,.08+h/2,z);
const Qtram=(G,id,x,z,ry,s)=>{if(typeof S2vehTram!=='function')return;const t=S2vehTram(id,0)||S2vehBus(id);t.scale.setScalar(s||1.4);t.position.set(x,.08,z);t.rotation.y=ry||0;G.add(t)};
const Qbus=(G,id,x,z,ry,s)=>{if(typeof S2vehBus!=='function')return;const t=S2vehBus(id);t.scale.setScalar(s||1.4);t.position.set(x,.08,z);t.rotation.y=ry||0;G.add(t)};
const Qstop=(G,col,x,z)=>{bx(G,.42,.02,.14,0x9a958a,x,.09,z);const gl=new THREE.MeshStandardMaterial({color:0xbfe0f0,transparent:true,opacity:.5});const s=new THREE.Mesh(new THREE.BoxGeometry(.38,.22,.01),gl);s.position.set(x,.21,z-.05);G.add(s);bx(G,.42,.02,.16,0x3a4a5a,x,.33,z);bx(G,.1,.09,.01,col,x+.14,.27,z+.03);cy(G,.008,.008,.32,5,0x5a5a5a,x-.24,.24,z+.05);bx(G,.07,.07,.01,col,x-.24,.42,z+.05)};
const Qcanv=(k,w,h,fn)=>ptx(k,w,h,fn);
const Qtile=(k,cs)=>ptx(k,64,64,(x,W)=>{for(let r=0;r<8;r++)for(let c=0;c<8;c++){x.fillStyle=cs[(r+c*2)%cs.length];x.beginPath();x.moveTo(c*8+4,r*8);x.lineTo(c*8+8,r*8+4);x.lineTo(c*8+4,r*8+8);x.lineTo(c*8,r*8+4);x.fill()}});
// 雙坡屋頂貼上彩色磚紋（聖史蒂芬、馬加什教堂、大市集廳的 Zsolnay 磚）
const Qtroof=(G,w,d,h,tex,x,y,z,ry)=>{const m=pgb(G,w,d,h,0xffffff,x,y,z,ry);m.material=new THREE.MeshStandardMaterial({map:tex,roughness:.6});return m};
const Qspire=(G,r,h,col,x,y,z,n)=>cn(G,r,h,n||8,col,x,y+h/2,z);
const Qonion=(G,r,col,x,y,z)=>{const o=new THREE.Mesh(new THREE.SphereGeometry(r,12,10),M(col));o.scale.y=1.25;o.position.set(x,y+r,z);G.add(o);cn(G,r*.35,r*1.6,8,col,x,y+r*2.3,z);return o};
const C4={v:{},b:{},k:{},c:{}};
const Qbkvm=()=>ptx('bkvm',64,64,(x,w)=>{x.fillStyle='#fff';x.fillRect(0,0,w,w);x.fillStyle='#0a4aa8';x.beginPath();x.arc(32,32,28,0,7);x.fill();x.fillStyle='#fff';x.font='bold 36px sans-serif';x.textAlign='center';x.fillText('M',32,45)});

// ---------------- 維也納 ----------------
Object.assign(C4.v,{
'市立公園':G=>{cy(G,.46,.48,.02,20,0x6aa456,0,.09,0);const p=new THREE.Mesh(new THREE.CircleGeometry(.16,18),new THREE.MeshStandardMaterial({color:0x6cb0d8,roughness:.2}));p.rotation.x=-Math.PI/2;p.position.set(.18,.105,.12);G.add(p);
 // 小約翰・史特勞斯金色雕像，背後是白色大理石拱門
 const W=0xf4f0e8;bx(G,.36,.05,.08,W,-.12,.12,-.12);[-.26,.02].forEach(x=>bx(G,.05,.3,.07,W,x,.27,-.14));const ar=new THREE.Mesh(new THREE.TorusGeometry(.14,.025,6,16,Math.PI),M(W));ar.position.set(-.12,.42,-.14);G.add(ar);
 const S=new THREE.Group();S.position.set(-.12,.145,-.1);G.add(S);const gold=M(0xe8b830,0xe8b830);const b=new THREE.Mesh(new THREE.CylinderGeometry(.02,.03,.13,8),gold);b.position.y=.065;S.add(b);const h=new THREE.Mesh(new THREE.SphereGeometry(.022,8,6),gold);h.position.y=.15;S.add(h);const vl=new THREE.Mesh(new THREE.BoxGeometry(.06,.016,.02),gold);vl.position.set(.03,.12,.02);vl.rotation.z=.4;S.add(vl);
 [[-.35,.25],[.35,-.25],[.32,.3],[-.35,-.3],[0,.32]].forEach(([x,z],i)=>Qtree(G,x,z,1.1,[0x5f9a58,0x6fae5a,0x4f8a4a][i%3]))},
'卡倫山':G=>{// 卡倫山：綠色山丘、葡萄園、聖約瑟夫教堂與 ORF 紅白發射塔
 const hill=new THREE.Mesh(new THREE.SphereGeometry(.46,18,8,0,6.283,0,1.2),M(0x6aa456));hill.scale.y=.45;hill.position.y=.06;G.add(hill);
 const vy=ptx('vine',64,64,(x,W)=>{x.fillStyle='#8aa856';x.fillRect(0,0,W,W);x.strokeStyle='#4f7a30';x.lineWidth=3;for(let i=0;i<8;i++){x.beginPath();x.moveTo(0,i*8+4);x.lineTo(W,i*8+4);x.stroke()}});const vm=new THREE.Mesh(new THREE.PlaneGeometry(.5,.24),new THREE.MeshStandardMaterial({map:vy}));vm.rotation.x=-1.05;vm.position.set(0,.16,.3);G.add(vm);
 bx(G,.22,.14,.16,0xf2e2b0,-.08,.31,-.02);pgb(G,.18,.24,.08,0xb5473a,-.08,.38,-.02,Math.PI/2);Qsq(G,.07,.36,0xf2e2b0,-.08,.06).position.y=.38;cn(G,.06,.08,8,0x5f8a7a,-.08,.6,.06);
 const T=new THREE.Group();T.position.set(.2,.24,-.12);G.add(T);for(let i=0;i<6;i++){const c=new THREE.Mesh(new THREE.CylinderGeometry(.018-i*.002,.02-i*.002,.12,6),M(i%2?0xffffff:0xd32a2a));c.position.y=.06+i*.12;T.add(c)}},
'嘉布遣會地下墓室':G=>{// 嘉布遣會教堂：樸素的赭黃立面、三角山牆、入口上方的壁畫，旁邊是通往皇室墓室的入口
 const W=0xe8c88a;bx(G,.52,.4,.36,W,0,.28,0);const f=new THREE.Shape();f.moveTo(-.26,0);f.lineTo(.26,0);f.lineTo(0,.18);f.lineTo(-.26,0);const gm=new THREE.Mesh(new THREE.ShapeGeometry(f),M(W));gm.position.set(0,.48,.181);G.add(gm);pgb(G,.38,.54,.18,0x8a6a4a,0,.48,0,Math.PI/2);
 const fr=ptx('kapfr',64,48,(x,w,h)=>{x.fillStyle='#d8c090';x.fillRect(0,0,w,h);x.fillStyle='#6a8ab8';x.fillRect(6,6,w-12,h-12);x.fillStyle='#f2e2b0';x.beginPath();x.arc(w/2,h/2,9,0,7);x.fill();x.fillStyle='#a04a3a';x.fillRect(w/2-10,h/2+6,20,10)});ppl(G,.2,.15,fr,0,.38,.182);
 const a=new THREE.Mesh(new THREE.CircleGeometry(.06,12,0,Math.PI),M(0x3a2a1a));a.position.set(0,.22,.182);G.add(a);bx(G,.12,.14,.01,0x3a2a1a,0,.15,.182);
 bx(G,.2,.02,.12,0x7a7670,.3,.09,.18);bx(G,.12,.1,.01,0x1a1a1a,.3,.14,.13);ppl(G,.18,.04,psign('KAISERGRUFT','#2a2a2a','#e8c060'),.3,.23,.135)},
'納旭市場':G=>{// 納旭市場：兩排綠色金屬屋頂攤位，後方是華格納設計的馬約利卡大樓（玫瑰花磁磚立面）
 const mj=ptx('majolika',128,96,(x,w,h)=>{x.fillStyle='#f4ecd8';x.fillRect(0,0,w,h);for(let i=0;i<40;i++){const cx=(i*29)%w,cy=20+(i*17)%(h-20);x.fillStyle=['#d8506a','#e88a9a','#3f8a4a','#c8304a'][i%4];x.beginPath();x.arc(cx,cy,5+(i%3)*2,0,7);x.fill()}x.fillStyle='#2a3a44';for(let r=0;r<4;r++)for(let c=0;c<6;c++)x.fillRect(8+c*20,10+r*22,8,12)});
 bx(G,.9,.44,.14,0xf4ecd8,0,.3,-.3);ppl(G,.88,.42,mj,0,.3,-.229);bx(G,.92,.03,.16,0x5a8a6a,0,.53,-.3);
 for(let r=0;r<2;r++)for(let i=0;i<4;i++){const x=-.36+i*.24,z=-.04+r*.26;bx(G,.2,.14,.16,0xd8d0bc,x,.15,z);const rf=bx(G,.23,.02,.2,0x4f8a6a,x,.24,z);rf.rotation.z=(i%2?.08:-.08);for(let k=0;k<3;k++)bx(G,.05,.035,.05,[0xe8574a,0xf2c230,0x6bab5c,0xff8a3a][(k+i+r)%4],x-.06+k*.06,.1,z+.1)}},
'Figlmüller Wollzeile':G=>{Qshop(G,{w:.56,h:.5,d:.42,wall:0xece0c4,roof:'hip',rc:0x8a5a3a,sign:['FIGLMÜLLER','#8a1a1a','#f6e6c0'],door:0x3a2a1a,nw:2});[-.22,.22].forEach(x=>{bx(G,.03,.05,.03,0x2a2a2a,x,.3,.23);bx(G,.022,.035,.022,0xffd070,x,.27,.23)})},
'Café Central':G=>{// Ferstel 宮：新文藝復興，一樓高大圓拱窗
 const W=0xe0d0b0;bx(G,.66,.56,.46,W,0,.36,0);bx(G,.68,.03,.48,0xf2e8d0,0,.64,0);Qhip(G,.66,.46,.1,0x6a7a80,0,.655,0);
 for(let i=0;i<4;i++){const x=-.24+i*.16;bx(G,.1,.13,.01,0x2a2a2a,x,.15,.231);const a=new THREE.Mesh(new THREE.CircleGeometry(.05,12,0,Math.PI),S2SHOPM);a.position.set(x,.215,.232);G.add(a);const g=new THREE.Mesh(new THREE.PlaneGeometry(.08,.11),S2SHOPM);g.position.set(x,.155,.233);G.add(g)}
 pwin(G,-.24,.24,4,.38,.232,0);pwin(G,-.24,.24,4,.52,.232,0);ppl(G,.4,.05,psign('CAFÉ CENTRAL','#1f3a2a','#e8c060'),0,.285,.234)},
'Plachutta Wollzeile':G=>Qshop(G,{w:.6,h:.48,d:.42,wall:0xf2e6c8,roof:'hip',rc:0x6a7a80,sign:['PLACHUTTA','#f6f0e0','#2f5a3a'],awn:['#2f6a3a','#2f6a3a'],door:0x2f3a2a}),
'Zum Schwarzen Kameel':G=>{Qshop(G,{w:.54,h:.48,d:.4,wall:0xe8dcc0,roof:'hip',rc:0x6a6a70,sign:['ZUM SCHWARZEN KAMEEL','#1a2a22','#d9b24a'],gw:0x1a2a22,door:0x1a2a22,nw:2});
 const c=ptx('camel',64,64,(x)=>{x.fillStyle='#d9b24a';x.beginPath();x.arc(32,32,30,0,7);x.fill();x.fillStyle='#1a1a1a';x.beginPath();x.ellipse(32,36,16,9,0,0,7);x.fill();x.beginPath();x.arc(26,26,6,0,7);x.fill();x.beginPath();x.arc(38,26,6,0,7);x.fill();x.fillRect(44,20,4,14);x.beginPath();x.arc(48,18,4,0,7);x.fill();[22,28,36,42].forEach(a=>x.fillRect(a,40,3,12))});const m=new THREE.Mesh(new THREE.CircleGeometry(.05,14),new THREE.MeshStandardMaterial({map:c}));m.position.set(.2,.36,.212);G.add(m)},
'Café Sacher':G=>{// 薩赫飯店：奶油色立面、紅色遮陽篷與金字招牌
 Qpal(G,.68,.5,.42,0xf0e2c0,0x5a6a70,0,-.02,{n:5,rows:3});bx(G,.6,.12,.012,0x3a1a1a,0,.15,.193);Qawn(G,.62,0,.25,.24,'#b0182a','#b0182a');ppl(G,.36,.05,psign('HOTEL SACHER','#b0182a','#f2d070'),0,.32,.195);[-.3,.3].forEach(x=>{cy(G,.004,.004,.14,4,0x8a8a8a,x,.48,.22);bx(G,.003,.05,.07,0xb0182a,x,.52,.25)})},
'Café Demel':G=>{Qshop(G,{w:.54,h:.5,d:.42,wall:0xe6d8b8,roof:'hip',rc:0x6a6a70,sign:['DEMEL','#3a2214','#e8c060'],gw:0x3a2214,door:0x3a2214,nw:2});for(let i=0;i<3;i++){const c=new THREE.Mesh(new THREE.CylinderGeometry(.025,.025,.03,10),M([0x6a3a1a,0xf4e0c0,0xe8a0b0][i]));c.position.set(-.16+i*.04,.12,.2);G.add(c)}},
'Café Landtmann':G=>{// 環城大道旁的老咖啡館：前方玻璃冬季花園與紅色遮陽篷
 Qpal(G,.66,.48,.3,0xe8dcc0,0x5a6a70,0,-.08,{n:5,rows:3});const gl=new THREE.MeshStandardMaterial({color:0xbfe0f0,transparent:true,opacity:.45,roughness:.1});const pv=new THREE.Mesh(new THREE.BoxGeometry(.6,.16,.16),gl);pv.position.set(0,.16,.16);G.add(pv);bx(G,.62,.02,.18,0x8a1a1a,0,.25,.16);for(let i=0;i<6;i++)cy(G,.006,.006,.16,4,0x5a5a5a,-.28+i*.112,.16,.24);ppl(G,.36,.05,psign('LANDTMANN','#8a1a1a','#f6e6c0'),0,.3,.072);for(let i=0;i<3;i++){cy(G,.03,.03,.005,8,0xffffff,-.18+i*.18,.14,.16)}},
'Café Sperl':G=>{Qshop(G,{w:.6,h:.46,d:.44,wall:0xe8e0c8,roof:'hip',rc:0x6a6a70,sign:['CAFÉ SPERL','#2f5a3a','#f2e2b0'],gw:0x2f4a3a,door:0x2f4a3a,nw:4})},
'Neni am Naschmarkt':G=>{// 市場攤位改建的餐廳：木頭與玻璃小屋＋綠色市場屋頂
 bx(G,.56,.24,.36,0xb8885a,0,.2,0);const gl=new THREE.MeshStandardMaterial({color:0xbfe0f0,transparent:true,opacity:.5});const g=new THREE.Mesh(new THREE.BoxGeometry(.5,.16,.01),gl);g.position.set(0,.2,.185);G.add(g);const rf=bx(G,.62,.03,.42,0x4f8a6a,0,.34,0);rf.rotation.x=.08;ppl(G,.2,.05,psign('NENI','#1a1a1a','#f2c230'),0,.3,.19);for(let i=0;i<3;i++){bx(G,.08,.02,.08,0xd8c8a0,-.18+i*.18,.14,.3);cy(G,.004,.004,.06,4,0x5a5a5a,-.18+i*.18,.11,.3)}},
'Meinl am Graben':G=>{// 格拉本大街轉角的美食百貨：大面玻璃與紅字招牌
 bx(G,.62,.5,.44,0xf0ece2,0,.33,0);const gl=new THREE.MeshStandardMaterial({color:0x8ab0c8,roughness:.15,metalness:.3});[.16,.33,.48].forEach(y=>{const g=new THREE.Mesh(new THREE.BoxGeometry(.58,.1,.01),gl);g.position.set(0,y,.222);G.add(g)});ppl(G,.4,.05,psign('JULIUS MEINL','#ffffff','#c8102e'),0,.245,.229);bx(G,.64,.02,.46,0xc8c4b8,0,.585,0)},
'Trzesniewski':G=>{Qshop(G,{w:.42,h:.44,d:.36,wall:0xe8dcc0,roof:'hip',rc:0x6a6a70,sign:['TRZESNIEWSKI','#f2c230','#2a2a2a'],door:0x5a3a22,nw:2});for(let i=0;i<4;i++)bx(G,.05,.012,.03,[0xf2c230,0xe8574a,0x6bab5c,0xf4e0c0][i],-.12+i*.06,.14,.2)},
'Würstelstand Bitzinger':G=>{// 阿爾貝蒂娜廣場的香腸攤：方形小亭、深色招牌、吧台與高腳桌
 bx(G,.36,.2,.26,0x2f3a44,0,.18,0);bx(G,.44,.03,.34,0x1a1a1a,0,.3,0);bx(G,.36,.02,.06,0x8a6a4a,0,.17,.16);ppl(G,.32,.05,psign('BITZINGER','#1a1a1a','#f2c230'),0,.25,.132);const gl=new THREE.Mesh(new THREE.PlaneGeometry(.3,.06),S2SHOPM);gl.position.set(0,.22,.131);G.add(gl);[-.3,.3].forEach(x=>{cy(G,.008,.008,.12,5,0x5a5a5a,x,.14,.22);cy(G,.05,.05,.01,10,0xd8d0c0,x,.2,.22)});bx(G,.9,.22,.08,0xd8d0c0,0,.19,-.36)},
'維也納地鐵':G=>{// U-Bahn 入口：往下的樓梯、藍底白字 U 立方標誌
 bx(G,.5,.02,.7,0x7a7670,0,.09,0);for(let i=0;i<6;i++)bx(G,.34,.03,.08,0x9a958a,0,.085-i*.005,-.25+i*.09);[-1,1].forEach(s=>bx(G,.04,.12,.7,0xb8b2a6,s*.21,.14,0));const u=ptx('ubahn',64,64,(x,w)=>{x.fillStyle='#1a5aa8';x.fillRect(0,0,w,w);x.fillStyle='#fff';x.font='bold 48px sans-serif';x.textAlign='center';x.fillText('U',32,50)});cy(G,.012,.012,.5,6,0x5a5a5a,.3,.33,.3);const c=new THREE.Mesh(new THREE.BoxGeometry(.12,.12,.12),new THREE.MeshStandardMaterial({map:u}));c.position.set(.3,.64,.3);G.add(c)},
'維也納電車與公車':G=>{Qstop(G,0xe2001a,0,.22);Qtram(G,'v',0,-.12,0,1.3)},
'維也納火車與機場':G=>{// 維也納中央車站：菱形摺板屋頂（鑽石屋頂）、玻璃入口與 ÖBB 紅色標誌
 bx(G,1.0,.26,.46,0xdcdcd8,0,.21,0);const gl=new THREE.MeshStandardMaterial({color:0x8ab8d8,roughness:.1,metalness:.3});const g=new THREE.Mesh(new THREE.BoxGeometry(.7,.18,.01),gl);g.position.set(0,.19,.232);G.add(g);
 for(let i=0;i<5;i++){const r=new THREE.Mesh(new THREE.OctahedronGeometry(.13,0),M(0xe8e8e4));r.scale.set(1.3,.35,1.3);r.position.set(-.4+i*.2,.38,0);G.add(r)}
 const ob=ptx('obb',64,32,(x,w,h)=>{x.fillStyle='#e2001a';x.fillRect(0,0,w,h);x.fillStyle='#fff';x.font='bold 22px sans-serif';x.textAlign='center';x.fillText('ÖBB',w/2,h-8)});ppl(G,.16,.08,ob,.36,.3,.233);Qsq(G,.1,.62,0xb8b8b4,-.42,.16).position.y=.39;const ck=new THREE.Mesh(new THREE.CircleGeometry(.035,14),M(0xffffff));ck.position.set(-.42,.6,.211);G.add(ck)}
});

// ---------------- 布達佩斯 ----------------
/* [Claude] 夜間投光：把指定牆色的零件換成會在夜間發出暖光的材質（隨 S2night 漸亮） */
const NFL=(G,cols,em)=>{G.traverse(o=>{if(!o.isMesh||!o.material||!o.material.color||o.material===S2WINM)return;if(cols.includes(o.material.color.getHex())){o.material=o.material.clone();o.material.emissive=new THREE.Color(em);o.material.emissiveIntensity=0;if(typeof S2N!=='undefined')S2N.fac.push(o.material)}})};
const NWIN=(G,x,y,z,ry,w,h)=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(w||.05,h||.075),S2WINM);m.position.set(x,y,z);m.rotation.y=ry||0;G.add(m);return m};
Object.assign(C4.b,{
'國會大廈':G0=>{// 國會大廈：沿河的白色新哥德式長立面、紅色屋頂、中央大圓頂與尖頂、成排小尖塔
 /* [Claude] 整棟轉 180°：主立面（含河岸堤道）朝多瑙河；兩面立面都有兩排窗、夜間點燈並有金色投光（實景夜景） */
 const G=new THREE.Group();G.rotation.y=Math.PI;G0.add(G);
 const W=0xf2ecdc,R=0xb5473a;bx(G,1.3,.26,.36,W,0,.21,0);Qtroof(G,1.32,.38,.12,Qtile('hupar',['#b5473a','#a03a30','#c85a48']),0,.34,0);
 for(let i=0;i<17;i++){const x=-.6+i*.075;if(Math.abs(x)<.13)continue;[.15,.26].forEach(y=>{NWIN(G,x,y,.181,0);NWIN(G,x,y,-.181,Math.PI)})}
 [-1,1].forEach(sx=>[.15,.26].forEach(y=>[-.09,0,.09].forEach(z=>NWIN(G,sx*.651,y,z,sx*Math.PI/2))));
 for(let i=0;i<14;i++){const x=-.62+i*.095;cn(G,.018,.1,6,W,x,.39,.17);cn(G,.018,.1,6,W,x,.39,-.17)}
 [-.42,.42].forEach(x=>{bx(G,.16,.36,.3,W,x,.26,0);[-.06,.06].forEach(dx=>{cy(G,.02,.02,.22,6,W,x+dx,.55,.12);cn(G,.025,.12,6,R,x+dx,.72,.12)})});
 {const pt=bx(G,.24,.3,.06,W,0,.23,.2);NWIN(G,0,.17,.231,0,.1,.12);[-.07,.07].forEach(x=>NWIN(G,x,.3,.231,0,.04,.07))}/* 中央入口門廊（河側） */
 cy(G,.15,.17,.18,16,W,0,.44,0);for(let i=0;i<10;i++){const a=i/10*6.283;NWIN(G,Math.sin(a)*.171,.44,Math.cos(a)*.171,a,.04,.08)}const dm=new THREE.Mesh(new THREE.SphereGeometry(.16,16,10,0,6.283,0,1.5708),M(R));dm.scale.y=1.4;dm.position.set(0,.53,0);G.add(dm);for(let i=0;i<12;i++){const a=i/12*6.283;cy(G,.008,.008,.18,4,W,Math.cos(a)*.155,.44,Math.sin(a)*.155)}cn(G,.03,.3,8,W,0,.89,0);
 bx(G,1.4,.03,.08,0x9a948a,0,.095,.28);NFL(G,[W],0x7a5622)},
'漁夫堡':G=>{// 漁夫堡：白色新羅馬式拱廊平台與七座錐頂小塔
 const W=0xf4f0e6;bx(G,1.1,.12,.18,W,0,.14,.12);for(let i=0;i<10;i++){const a=new THREE.Mesh(new THREE.CircleGeometry(.035,10,0,Math.PI),M(0x5a5248));a.position.set(-.47+i*.105,.14,.211);G.add(a);bx(G,.05,.05,.01,0x5a5248,-.47+i*.105,.115,.211)}
 bx(G,1.1,.02,.2,W,0,.21,.12);for(let i=0;i<22;i++)bx(G,.025,.03,.02,W,-.53+i*.05,.235,.21);
 [[-.5,.12,.4],[-.32,0,.5],[-.16,.12,.45],[0,0,.62],[.16,.12,.45],[.32,0,.5],[.5,.12,.4]].forEach(([x,z,h])=>{cy(G,.06,.065,h,10,W,x,.08+h/2,z);cn(G,.085,.18,10,0x9a8f80,x,.08+h+.09,z);for(let k=0;k<4;k++){const a=new THREE.Mesh(new THREE.PlaneGeometry(.03,.06),M(0x3a3430));const an=k/4*6.283;a.position.set(x+Math.sin(an)*.062,.08+h-.08,z+Math.cos(an)*.062);a.rotation.y=an;G.add(a)}});NFL(G,[W],0x6a5224);NFL(G,[0x5a5248],0x9a7030)},
'塞切尼溫泉':G=>{// 塞切尼溫泉：黃色新巴洛克建築、綠色圓頂，中庭藍色露天池冒著熱氣
 const Y=0xf2cc6a;bx(G,1.0,.26,.16,Y,0,.21,-.32);bx(G,.16,.26,.6,Y,-.42,.21,0);bx(G,.16,.26,.6,Y,.42,.21,0);pwin(G,-.4,.4,8,.24,-.239,0);
 cy(G,.11,.12,.14,14,Y,0,.41,-.32);DM(G,.12,0x5f9a7a,0,.48,-.32);cn(G,.02,.08,6,0xd9b24a,0,.64,-.32);
 const pool=new THREE.Mesh(new THREE.BoxGeometry(.6,.03,.4),new THREE.MeshStandardMaterial({color:0x3fb0d8,roughness:.15,emissive:0x0a3040}));pool.position.set(0,.1,.06);G.add(pool);bx(G,.66,.02,.46,0xe8e0d0,0,.085,.06);
 for(let i=0;i<5;i++){const s=new THREE.Mesh(new THREE.SphereGeometry(.05,8,6),new THREE.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:.35}));s.position.set(-.2+i*.1,.17+(i%2)*.04,.06);G.add(s)}for(let i=0;i<4;i++)Qfig(G,-.15+i*.1,.09,.0+(i%2)*.12,0xe8a080,.8)},
'恐怖之屋':G=>{// 恐怖之屋：安德拉什大街的灰色建築，屋頂黑色外框懸挑，鏤空「TERROR」字樣
 bx(G,.6,.52,.42,0x9a9a98,0,.34,0);pwin(G,-.22,.22,5,.22,.211,0);pwin(G,-.22,.22,5,.36,.211,0);pwin(G,-.22,.22,5,.5,.211,0);
 const K=0x1a1a1a;bx(G,.72,.05,.54,K,0,.64,0);[-1,1].forEach(s=>bx(G,.05,.2,.54,K,s*.34,.53,0));const t=ptx('terror',128,32,(x,w,h)=>{x.clearRect(0,0,w,h);x.fillStyle='#1a1a1a';x.fillRect(0,0,w,h);x.fillStyle='#cfd2d6';x.font='bold 24px sans-serif';x.textAlign='center';x.fillText('TERROR',w/2,h-6)});const tp=ppl(G,.66,.1,t,0,.6,.272);tp.rotation.x=-.2},
'匈牙利國家博物館':G=>{// 國家博物館：新古典主義，八根科林斯柱門廊、三角楣、寬階梯
 const W=0xe8dcc0,WH=0xf6f0e2;bx(G,1.1,.36,.4,W,0,.26,-.04);Qhip(G,1.1,.4,.1,0x7a8a80,0,.44,-.04);pwin(G,-.5,-.25,3,.28,.161,0);pwin(G,.25,.5,3,.28,.161,0);
 for(let i=0;i<8;i++)cy(G,.02,.022,.3,10,WH,-.21+i*.06,.25,.22);bx(G,.5,.04,.12,WH,0,.42,.2);const s=new THREE.Shape();s.moveTo(-.25,0);s.lineTo(.25,0);s.lineTo(0,.1);s.lineTo(-.25,0);const pm=new THREE.Mesh(new THREE.ExtrudeGeometry(s,{depth:.08,bevelEnabled:false}),M(WH));pm.position.set(0,.44,.17);G.add(pm);for(let i=0;i<4;i++)bx(G,.6-i*.04,.02,.05,0xd8ceb8,0,.09+i*.02,.4-i*.04)},
'大市集廳':G=>{// 中央市場：紅磚大廳、Zsolnay 彩色磁磚屋頂、中央大拱門與兩側小塔
 const BR=0xb8604a;bx(G,1.0,.36,.5,BR,0,.26,0);Qtroof(G,1.02,.52,.24,Qtile('zsol',['#2f7a5a','#e8c040','#b5473a','#f2e2b0']),0,.44,0);
 const ar=new THREE.Shape();ar.moveTo(-.16,0);ar.lineTo(.16,0);ar.lineTo(.16,.18);ar.absarc(0,.18,.16,0,Math.PI,false);ar.lineTo(-.16,0);const am=new THREE.Mesh(new THREE.ShapeGeometry(ar),M(0x3a2a20));am.position.set(0,.08,.252);G.add(am);const gw=new THREE.Mesh(new THREE.CircleGeometry(.12,16,0,Math.PI),S2SHOPM);gw.position.set(0,.27,.253);G.add(gw);
 [-.42,.42].forEach(x=>{Qsq(G,.12,.5,BR,x,.2);Qtroof(G,.14,.14,.14,Qtile('zsol',['#2f7a5a','#e8c040','#b5473a','#f2e2b0']),x,.58,.2)});pwin(G,-.34,-.2,2,.3,.251,0);pwin(G,.2,.34,2,.3,.251,0)},
'Menza':G=>{Qshop(G,{w:.62,h:.46,d:.4,wall:0xe0d4bc,roof:'flat',sign:['MENZA','#e8701a','#ffffff'],gw:0x3a2a1a,nw:4});for(let i=0;i<3;i++){bx(G,.1,.01,.08,0xd8c8a0,-.2+i*.2,.14,.32);cy(G,.004,.004,.06,4,0x5a5a5a,-.2+i*.2,.11,.32);cy(G,.004,.004,.16,4,0x5a5a5a,-.2+i*.2,.17,.36);cn(G,.08,.04,8,0xe8701a,-.2+i*.2,.26,.36)}},
'英雄廣場':G=>{// 英雄廣場：千年紀念柱頂端是天使加百列，背後兩道半圓柱廊與雕像
 bx(G,1.1,.012,.9,0xd8d0c0,0,.086,0);bx(G,.12,.12,.12,0xd8d0c0,0,.15,0);cy(G,.035,.04,.86,12,0xe8e2d4,0,.64,0);const gold=M(0x3f6a5a);const ang=new THREE.Group();ang.position.set(0,1.07,0);G.add(ang);Qfig(ang,0,0,0,0x3f6a5a,1.2);[-1,1].forEach(s=>{const w=new THREE.Mesh(new THREE.BoxGeometry(.07,.005,.03),gold);w.position.set(s*.04,.1,0);w.rotation.z=s*.5;ang.add(w)});
 [-1,1].forEach(s=>{for(let i=0;i<7;i++){const a=s*(.3+i*.17),x=Math.sin(a)*.42,z=-Math.cos(a)*.32-.05;cy(G,.016,.016,.26,8,0xe8e2d4,x,.21,z);Qfig(G,x,.08,z+.03,0x4a6a5a,.9)}bx(G,.26,.04,.06,0xe8e2d4,s*.36,.36,-.36);const ch=new THREE.Group();ch.position.set(s*.47,.38,-.18);G.add(ch);bx(ch,.08,.04,.04,0x3f6a5a,0,.02,0);Qfig(ch,0,.03,0,0x3f6a5a,.9)})},
'聖伊什特萬大教堂':G=>{// 聖伊什特萬聖殿：新古典主義大圓頂、正面雙鐘樓與柱廊
 const W=0xece2cc,GR=0x5a6a64;bx(G,.66,.36,.52,W,0,.26,-.04);Qhip(G,.66,.52,.1,GR,0,.44,-.04);for(let i=0;i<6;i++)cy(G,.018,.02,.26,8,0xf6f0e2,-.15+i*.06,.21,.24);const s=new THREE.Shape();s.moveTo(-.2,0);s.lineTo(.2,0);s.lineTo(0,.09);s.lineTo(-.2,0);const pm=new THREE.Mesh(new THREE.ExtrudeGeometry(s,{depth:.06,bevelEnabled:false}),M(0xf6f0e2));pm.position.set(0,.34,.2);G.add(pm);
 [-.26,.26].forEach(x=>{Qsq(G,.13,.56,W,x,.16);cy(G,.06,.065,.1,8,W,x,.69,.16);DM(G,.065,GR,x,.74,.16);cn(G,.015,.08,6,0xd9b24a,x,.84,.16)});
 cy(G,.18,.2,.2,16,W,0,.56,-.1);for(let i=0;i<12;i++){const a=i/12*6.283;cy(G,.01,.01,.18,4,0xf6f0e2,Math.cos(a)*.19,.56,-.1+Math.sin(a)*.19)}const dm=new THREE.Mesh(new THREE.SphereGeometry(.19,16,10,0,6.283,0,1.5708),M(GR));dm.scale.y=1.15;dm.position.set(0,.66,-.1);G.add(dm);cy(G,.04,.045,.08,8,W,0,.9,-.1);cn(G,.04,.1,8,GR,0,.99,-.1);bx(G,.008,.06,.008,0xd9b24a,0,1.07,-.1)},
'布達城堡':G=>{// 布達皇宮：山丘上的巴洛克長宮殿、中央綠色圓頂、前方城牆平台
 const W=0xd8cdb4,GR=0x5f8a7a;const hill=new THREE.Mesh(new THREE.BoxGeometry(1.2,.12,.6),M(0x8a7a60));hill.position.set(0,.14,0);G.add(hill);bx(G,1.2,.04,.06,0xb8ac94,0,.22,.3);
 bx(G,1.1,.3,.34,W,0,.35,-.05);Qhip(G,1.1,.34,.1,0x6a7a74,0,.5,-.05);pwin(G,-.5,.5,11,.3,.121,0);pwin(G,-.5,.5,11,.42,.121,0);
 bx(G,.26,.36,.38,W,0,.38,-.03);for(let i=0;i<6;i++)cy(G,.015,.015,.22,6,0xf2ecdc,-.1+i*.04,.37,.17);cy(G,.13,.14,.14,16,W,0,.63,-.05);const dm=new THREE.Mesh(new THREE.SphereGeometry(.14,16,10,0,6.283,0,1.5708),M(GR));dm.scale.y=1.3;dm.position.set(0,.7,-.05);G.add(dm);cy(G,.025,.03,.06,8,GR,0,.9,-.05);cn(G,.02,.08,6,0xd9b24a,0,.97,-.05);NFL(G,[W],0x6a5224)},
'馬加什教堂':G=>{// 馬加什教堂：哥德式白色尖塔、Zsolnay 菱形彩磚屋頂
 const W=0xf0eadc;bx(G,.36,.34,.62,W,0,.25,-.04);Qtroof(G,.66,.38,.24,Qtile('matyas',['#e8c040','#3f8a5a','#b5473a','#2a5a8a','#f2e2b0']),0,.42,-.04,Math.PI/2);
 Qsq(G,.15,.62,W,.22,.2);for(let k=0;k<3;k++)bx(G,.16,.015,.16,0xd8d0c0,.22,.25+k*.2,.2);const sp=Qspire(G,.11,.42,W,.22,.7,.2,8);[-1,1].forEach(a=>[-1,1].forEach(b=>Qspire(G,.02,.12,W,.22+a*.065,.7,.2+b*.065,6)));cn(G,.012,.06,6,0xd9b24a,.22,1.15,.2);
 const rw=new THREE.Mesh(new THREE.CircleGeometry(.06,16),M(0x3a5a8a,0x3a5a8a));rw.position.set(-.06,.32,.271);G.add(rw);const a=new THREE.Mesh(new THREE.CircleGeometry(.05,12,0,Math.PI),M(0x3a2a1a));a.position.set(-.06,.18,.271);G.add(a);bx(G,.1,.1,.01,0x3a2a1a,-.06,.13,.271);Qsq(G,.09,.36,W,-.2,.22)},
'蓋勒特山':G=>{// 蓋勒特山：岩石山丘、城塞城牆，頂端是手捧棕櫚葉的自由女神像
 const hill=new THREE.Mesh(new THREE.ConeGeometry(.48,.36,14),M(0x6a8a50));hill.position.y=.26;hill.scale.y=1;G.add(hill);const ct=new THREE.Mesh(new THREE.BoxGeometry(.5,.08,.22),M(0x9a8e7a));ct.position.set(0,.4,-.06);G.add(ct);
 bx(G,.08,.24,.06,0xd8d0c0,0,.5,.06);const L=new THREE.Group();L.position.set(0,.62,.06);G.add(L);const bz=M(0x4a6a5a);const b=new THREE.Mesh(new THREE.CylinderGeometry(.018,.03,.16,8),bz);b.position.y=.08;L.add(b);const h=new THREE.Mesh(new THREE.SphereGeometry(.018,8,6),bz);h.position.y=.18;L.add(h);const pl=new THREE.Mesh(new THREE.BoxGeometry(.14,.008,.03),bz);pl.position.y=.25;L.add(pl);[-1,1].forEach(s=>{const ar=new THREE.Mesh(new THREE.BoxGeometry(.01,.08,.01),bz);ar.position.set(s*.04,.21,0);ar.rotation.z=-s*.4;L.add(ar)});
 [[-.3,.2],[.3,.22],[-.2,-.3],[.25,-.28]].forEach(([x,z])=>Qtree(G,x,z,.9))},
'多瑙河畔的鞋':G=>{// 多瑙河畔的鞋：河岸石堤邊緣排成一列的六十雙鐵鞋
 bx(G,1.1,.04,.4,0x9a948a,0,.1,0);bx(G,1.1,.06,.08,0x7a746a,0,.13,.2);for(let i=0;i<24;i++){const x=-.5+i*.044,s=new THREE.Mesh(new THREE.BoxGeometry(.025,.015,.045),M(0x5a4a3a));s.position.set(x,.168,.19+((i*7)%3-1)*.01);s.rotation.y=((i*11)%5-2)*.2;G.add(s)}
 const p=new THREE.Mesh(new THREE.PlaneGeometry(1.1,.2),new THREE.MeshStandardMaterial({color:0x5a9ac8,roughness:.2}));p.rotation.x=-Math.PI/2;p.position.set(0,.09,.32);G.add(p);bx(G,.2,.06,.02,0x6a6a62,-.35,.15,-.12)},
'多哈尼街猶太會堂':G=>{// 多哈尼街會堂：摩爾復興式，紅黃磚條紋立面、兩座洋蔥頂塔樓、玫瑰窗
 const t=ptx('dohany',64,64,(x,w,h)=>{for(let i=0;i<16;i++){x.fillStyle=i%2?'#f0d8a0':'#c8503a';x.fillRect(0,i*4,w,4)}});const body=new THREE.Mesh(new THREE.BoxGeometry(.5,.42,.5),[M(0xc8503a),M(0xc8503a),M(0x8a5a40),M(0xc8503a),new THREE.MeshStandardMaterial({map:t}),M(0xc8503a)]);body.position.y=.29;G.add(body);pgb(G,.52,.52,.14,0x8a5a40,0,.5,0,Math.PI/2);
 const rw=new THREE.Mesh(new THREE.CircleGeometry(.08,18),M(0x3a6aa8,0x3a6aa8));rw.position.set(0,.36,.252);G.add(rw);const a=new THREE.Mesh(new THREE.CircleGeometry(.06,12,0,Math.PI),M(0x3a2a1a));a.position.set(0,.18,.252);G.add(a);bx(G,.12,.1,.01,0x3a2a1a,0,.13,.252);
 [-.22,.22].forEach(x=>{const tw=new THREE.Mesh(new THREE.CylinderGeometry(.06,.065,.56,8),[new THREE.MeshStandardMaterial({map:t}),M(0x8a5a40),M(0x8a5a40)]);tw.position.set(x,.36,.24);G.add(tw);Qonion(G,.06,0x3f8a6a,x,.64,.24);bx(G,.006,.04,.006,0xd9b24a,x,.86,.24)})},
'瑪格麗特島':G=>{// 瑪格麗特島：綠島、八角形水塔、音樂噴泉
 cy(G,.46,.48,.02,20,0x6aa456,0,.09,0);const wt=new THREE.Mesh(new THREE.CylinderGeometry(.08,.09,.6,8),M(0xd8cbb0));wt.position.set(-.2,.38,-.12);G.add(wt);cy(G,.1,.09,.08,8,0xd8cbb0,-.2,.72,-.12);cn(G,.11,.1,8,0x6a4a3a,-.2,.81,-.12);for(let k=0;k<4;k++)win(G,-.2,.25+k*.12,-.035);
 const f=new THREE.Mesh(new THREE.CylinderGeometry(.18,.18,.03,20),new THREE.MeshStandardMaterial({color:0x5ab0e0,roughness:.1}));f.position.set(.18,.11,.15);G.add(f);for(let i=0;i<7;i++){const j=new THREE.Mesh(new THREE.CylinderGeometry(.006,.012,.12+(i%3)*.06,5),new THREE.MeshBasicMaterial({color:0xdff4ff,transparent:true,opacity:.7}));const a=i/7*6.283;j.position.set(.18+Math.cos(a)*.1,.18+(i%3)*.03,.15+Math.sin(a)*.1);G.add(j)}
 [[.3,-.25],[-.35,.22],[0,.35],[.35,.3],[-.38,-.3]].forEach(([x,z])=>Qtree(G,x,z,1))},
'維達杭亞迪城堡':G=>{// 維達杭亞迪城堡：仿外西凡尼亞城堡的浪漫主義建築群，城門塔、尖頂與護城河
 const S=0xa89a80,R=0x6a4a3a;const moat=new THREE.Mesh(new THREE.BoxGeometry(1.0,.02,.12),new THREE.MeshStandardMaterial({color:0x5a9ac8,roughness:.2}));moat.position.set(0,.09,.34);G.add(moat);
 bx(G,.8,.26,.34,S,0,.21,-.04);pgb(G,.82,.36,.16,R,0,.34,-.04);for(let i=0;i<12;i++)bx(G,.035,.04,.04,S,-.38+i*.07,.36,.14);
 Qsq(G,.16,.56,S,-.12,.12);cn(G,.13,.26,4,R,-.12,.77,.12,Math.PI/4);const a=new THREE.Mesh(new THREE.CircleGeometry(.05,10,0,Math.PI),M(0x2a2a2a));a.position.set(-.12,.16,.201);G.add(a);bx(G,.1,.08,.01,0x2a2a2a,-.12,.12,.201);
 cy(G,.08,.09,.46,10,0xe8d8b8,.3,.31,.06);cn(G,.11,.24,10,R,.3,.66,.06);bx(G,.24,.3,.2,0xd8c8a0,-.38,.23,.06);pgb(G,.26,.22,.12,R,-.38,.38,.06)},
'Gundel':G=>{// 甘德爾餐廳：市民公園旁的白色別墅、綠色遮陽篷與花園露台
 Qpal(G,.66,.38,.36,0xf4f0e6,0x7a8a80,0,-.06,{n:5,rows:2});Qawn(G,.6,0,.25,.16,'#2f6a3a','#ffffff');ppl(G,.3,.05,psign('GUNDEL','#2f4a3a','#e8c060'),0,.33,.123);bx(G,.66,.02,.2,0xd8cdb4,0,.09,.24);for(let i=0;i<3;i++){cy(G,.004,.004,.14,4,0x6a6a6a,-.22+i*.22,.16,.26);cn(G,.07,.04,8,0xffffff,-.22+i*.22,.25,.26)}Qtree(G,-.42,.3,.9);Qtree(G,.42,.3,.9)},
'Café Gerbeaud':G=>{// 格爾博咖啡館：弗洛修馬提廣場上的老咖啡館，深綠招牌與露天座
 Qshop(G,{w:.66,h:.5,d:.42,wall:0xf0e4c8,roof:'hip',rc:0x6a7a74,sign:['GERBEAUD','#1f3a2a','#e8c060'],gw:0x1f3a2a,door:0x1f3a2a,nw:4});for(let i=0;i<3;i++){cy(G,.004,.004,.16,4,0x6a6a6a,-.22+i*.22,.17,.33);cn(G,.08,.04,8,0xf4ecd8,-.22+i*.22,.26,.33);cy(G,.035,.035,.01,8,0xffffff,-.22+i*.22,.13,.33)}},
'New York Café':G=>{// 紐約咖啡館：折衷主義宮殿式建築、轉角塔與金色燈光的高拱窗
 const W=0xd8c8a8;bx(G,.66,.6,.44,W,0,.38,0);bx(G,.68,.03,.46,0xf2e8d0,0,.69,0);for(let i=0;i<4;i++){const x=-.24+i*.16;const g=new THREE.Mesh(new THREE.PlaneGeometry(.1,.17),S2SHOPM);g.position.set(x,.19,.221);G.add(g);const a=new THREE.Mesh(new THREE.CircleGeometry(.05,12,0,Math.PI),S2SHOPM);a.position.set(x,.275,.222);G.add(a)}pwin(G,-.24,.24,4,.42,.222,0);pwin(G,-.24,.24,4,.56,.222,0);
 cy(G,.08,.08,.24,10,W,.3,.8,.18);DM(G,.085,0x5a6a64,.3,.92,.18);cn(G,.012,.08,6,0xd9b24a,.3,1.04,.18);ppl(G,.36,.05,psign('NEW YORK','#1a1a1a','#e8c060'),-.06,.34,.224)},
'Mazel Tov':G=>{// Mazel Tov：猶太區的白磚中庭餐廳，玻璃屋頂、植栽與串燈
 bx(G,.66,.34,.44,0xf0ece4,0,.25,0);const gl=new THREE.MeshStandardMaterial({color:0xbfe0f0,transparent:true,opacity:.45});const r=new THREE.Mesh(new THREE.BoxGeometry(.6,.02,.4),gl);r.position.set(0,.43,0);G.add(r);for(let i=0;i<5;i++){const p=new THREE.Mesh(new THREE.SphereGeometry(.05,8,6),M(0x4f9a58));p.position.set(-.26+i*.13,.16,.2);G.add(p)}for(let i=0;i<8;i++){const b=new THREE.Mesh(new THREE.SphereGeometry(.008,6,4),BM(0xfff0a0));b.position.set(-.3+i*.085,.38-Math.sin(i/7*3.14)*.03,.23);G.add(b)}ppl(G,.3,.05,psign('MAZEL TOV','#2a2a2a','#ffffff'),0,.3,.222)},
'Szimpla Kert':G=>{// 辛普拉廢墟酒吧：斑駁老公寓、塗鴉、植物與一台 Trabant 老車
 const t=ptx('szimpla',128,96,(x,w,h)=>{x.fillStyle='#b8a88a';x.fillRect(0,0,w,h);for(let i=0;i<30;i++){x.fillStyle=['#8a7a62','#a08a6a','#c8b89a'][i%3];x.fillRect((i*37)%w,(i*23)%h,14,10)}x.fillStyle='#2a2a2a';for(let r=0;r<3;r++)for(let c=0;c<5;c++)x.fillRect(6+c*24,8+r*28,12,16);['#e8574a','#3f7fc0','#f2c230','#6bab5c'].forEach((c,i)=>{x.fillStyle=c;x.font='bold 16px sans-serif';x.fillText(['SZIMPLA','ruin','♥','bar'][i],6+i*30,90-i*6)})});
 bx(G,.66,.52,.4,0xb8a88a,0,.34,-.02);ppl(G,.64,.5,t,0,.34,.182);const tr=new THREE.Group();tr.position.set(.18,.08,.3);G.add(tr);bx(tr,.24,.06,.12,0x7ab8c8,0,.05,0);bx(tr,.14,.05,.11,0x6aa8b8,-.02,.1,0);[-.08,.08].forEach(x=>[-.06,.06].forEach(z=>cy(tr,.025,.025,.02,8,0x1a1a1a,x,.02,z)));for(let i=0;i<3;i++){const p=new THREE.Mesh(new THREE.SphereGeometry(.05,8,6),M(0x4f9a58));p.position.set(-.26+i*.08,.13+i*.12,.2);G.add(p)}},
'Karavan Street Food':G=>{// Karavan：空地上的彩色餐車群與串燈
 bx(G,1.0,.01,.7,0x8a8478,0,.085,0);[[-.32,.1,0xe8574a],[0,-.15,0x3f7fc0],[.32,.1,0xf2c230]].forEach(([x,z,c],i)=>{const T=new THREE.Group();T.position.set(x,.08,z);T.rotation.y=i===1?0:(i?-.3:.3);G.add(T);bx(T,.26,.16,.14,c,0,.12,0);bx(T,.2,.06,.01,0x2a2a2a,0,.14,.072);bx(T,.28,.02,.1,0xffffff,0,.2,.08);[-.08,.08].forEach(dx=>cy(T,.022,.022,.02,8,0x1a1a1a,dx,.022,-.072).rotation.x=Math.PI/2)});for(let i=0;i<10;i++){const b=new THREE.Mesh(new THREE.SphereGeometry(.008,6,4),BM(0xfff0a0));b.position.set(-.45+i*.1,.36-Math.sin(i/9*3.14)*.05,.28);G.add(b)}[-.5,.5].forEach(x=>cy(G,.006,.006,.3,4,0x5a5a5a,x,.23,.28))},
'Bock Bisztró':G=>Qshop(G,{w:.56,h:.46,d:.42,wall:0xe8dcc0,roof:'hip',rc:0x6a6a70,sign:['BOCK BISZTRÓ','#3a1a1a','#e8c060'],gw:0x3a1a1a,door:0x3a1a1a,nw:3}),
'Hungarikum Bistro':G=>{Qshop(G,{w:.5,h:.44,d:.4,wall:0xf0e8d4,roof:'hip',rc:0x6a6a70,sign:['HUNGARIKUM','#f6f0e0','#3a2a1a'],nw:2});[0xce2939,0xffffff,0x477050].forEach((c,i)=>bx(G,.5,.012,.012,c,0,.33-i*.012,.212))},
'Café Kör':G=>Qshop(G,{w:.5,h:.44,d:.4,wall:0xe8e0cc,roof:'hip',rc:0x6a6a70,sign:['CAFÉ KÖR','#ffffff','#2a2a2a'],gw:0x2a3038,nw:3}),
'Nagyi Palacsintázója':G=>{Qshop(G,{w:.52,h:.42,d:.4,wall:0xf2e6cc,roof:'hip',rc:0x6a6a70,sign:['NAGYI PALACSINTÁZÓJA','#c8102e','#ffffff'],nw:2});const pc=new THREE.Mesh(new THREE.CylinderGeometry(.05,.05,.012,14),M(0xe8b860));pc.position.set(.2,.32,.24);pc.rotation.x=Math.PI/2;G.add(pc)},
'布達佩斯地鐵':G=>{// 布達佩斯地鐵入口：往下的樓梯、藍色圓形 M 標誌
 bx(G,.5,.02,.7,0x7a7670,0,.09,0);for(let i=0;i<6;i++)bx(G,.34,.03,.08,0x9a958a,0,.085-i*.005,-.25+i*.09);[-1,1].forEach(s=>bx(G,.04,.12,.7,0xb8b2a6,s*.21,.14,0));const m=Qbkvm();cy(G,.012,.012,.5,6,0x5a5a5a,.3,.33,.3);ppl(G,.14,.14,m,.3,.62,.31);ppl(G,.14,.14,m,.3,.62,.29,Math.PI)},
'布達佩斯電車與公車':G=>{Qstop(G,0x0a4aa8,0,.22);Qtram(G,'b',0,-.12,0,1.15)},
'布達佩斯市區交通':G=>{// 戴阿克廣場交通樞紐：三線地鐵交會的地下入口與黃色電車站
 bx(G,.7,.02,.5,0xb8b2a6,0,.09,0);const gl=new THREE.MeshStandardMaterial({color:0xbfe0f0,transparent:true,opacity:.5});const c=new THREE.Mesh(new THREE.BoxGeometry(.3,.02,.24),gl);c.position.set(-.15,.32,0);G.add(c);[-1,1].forEach(a=>[-1,1].forEach(b=>cy(G,.008,.008,.22,5,0x5a5a5a,-.15+a*.13,.21,b*.1)));for(let i=0;i<5;i++)bx(G,.22,.02,.05,0x8a857a,-.15,.09,-.08+i*.04);
 const m=Qbkvm();cy(G,.01,.01,.36,5,0x5a5a5a,.25,.26,.15);ppl(G,.12,.12,m,.25,.48,.16);Qbus(G,'b',.15,-.16,0,1.0)},
'布達佩斯火車與機場':G=>{// 東站 Keleti：鑄鐵玻璃大拱立面、兩側塔樓
 const W=0xd8cbb0;bx(G,1.0,.3,.4,W,0,.23,-.05);const ar=new THREE.Shape();ar.moveTo(-.28,0);ar.lineTo(.28,0);ar.lineTo(.28,.22);ar.absarc(0,.22,.28,0,Math.PI,false);ar.lineTo(-.28,0);const am=new THREE.Mesh(new THREE.ExtrudeGeometry(ar,{depth:.06,bevelEnabled:false}),M(W));am.position.set(0,.08,.12);G.add(am);
 const gw=new THREE.Mesh(new THREE.CircleGeometry(.24,24,0,Math.PI),new THREE.MeshStandardMaterial({color:0x6a9ac0,roughness:.2,metalness:.3,emissive:0x203040}));gw.position.set(0,.3,.181);G.add(gw);bx(G,.48,.22,.01,0x5a7a9a,0,.19,.181);for(let i=0;i<7;i++)bx(G,.006,.44,.004,0x3a3a3a,-.21+i*.07,.3,.184);
 [-.42,.42].forEach(x=>{Qsq(G,.14,.56,W,x,.1);cy(G,.06,.06,.06,8,W,x,.67,.1);Qfig(G,x,.7,.1,0xd8cbb0,1)});const ck=new THREE.Mesh(new THREE.CircleGeometry(.04,14),M(0xffffff));ck.position.set(0,.6,.182);G.add(ck)},
'Rákóczi 市場（Rákóczi tér 市集）':G=>{// Rákóczi 廣場市場：紅磚市場廳、玻璃天窗
 bx(G,.8,.3,.46,0xb8704a,0,.23,0);pgb(G,.82,.5,.16,0x6a4a3a,0,.38,0);const gl=new THREE.MeshStandardMaterial({color:0xbfe0f0,transparent:true,opacity:.6});const sk=new THREE.Mesh(new THREE.BoxGeometry(.6,.02,.08),gl);sk.position.set(0,.47,0);G.add(sk);const a=new THREE.Mesh(new THREE.CircleGeometry(.08,12,0,Math.PI),M(0x3a2a20));a.position.set(0,.22,.232);G.add(a);bx(G,.16,.14,.01,0x3a2a20,0,.15,.232);pwin(G,-.3,-.15,2,.25,.232,0);pwin(G,.15,.3,2,.25,.232,0);for(let k=0;k<3;k++)cy(G,.04,.04,.08,10,0x8a5a32,-.3+k*.08,.12,.3)},
'Instant-Fogas 綜合體':G=>{// Instant-Fogas：大型派對酒吧綜合體，深色外牆與紫粉霓虹
 bx(G,.66,.46,.42,0x3a3444,0,.31,0);for(let i=0;i<4;i++){const n=new THREE.Mesh(new THREE.PlaneGeometry(.5,.012),BM([0xff4fa8,0x8a5aff,0x4fd8ff,0xff4fa8][i]));n.position.set(0,.2+i*.08,.212);G.add(n)}ppl(G,.36,.06,psign('INSTANT·FOGAS','#1a1424','#ff6fc8'),0,.46,.213)},
'Kőleves Kert':G=>{// Kőleves 花園：空地上的彩色躺椅、吊床與樹蔭
 bx(G,.9,.01,.7,0xa89a7a,0,.085,0);for(let i=0;i<6;i++){const c=bx(G,.08,.02,.14,[0xe8574a,0x3f7fc0,0xf2c230,0x6bab5c,0xb07ad0,0xff8a3a][i],-.35+(i%3)*.35,.11,-.15+Math.floor(i/3)*.3);c.rotation.x=-.3}Qtree(G,-.38,.3,1.2);Qtree(G,.38,-.3,1.2);bx(G,.3,.22,.2,0xe8d8b0,.25,.19,.2);ppl(G,.24,.05,psign('KŐLEVES','#2a2a2a','#f2c230'),.25,.27,.301)},
'Élesztőház':G=>{// 酵母屋：精釀啤酒聚落，紅磚工業建築與釀造槽
 bx(G,.66,.32,.36,0xa8604a,0,.24,-.06);pgb(G,.68,.4,.14,0x5a5a5a,0,.4,-.06);for(let i=0;i<3;i++){cy(G,.07,.07,.28,12,0xc8c8c8,-.22+i*.22,.22,.22);DM(G,.07,0xc8c8c8,-.22+i*.22,.36,.22)}ppl(G,.36,.05,psign('ÉLESZTŐHÁZ','#2a1a12','#f2c060'),0,.33,.122)},
'Csendes Vintage Bar & Café（廢墟咖啡）':G=>{Qshop(G,{w:.52,h:.44,d:.4,wall:0xd8c8a8,roof:'hip',rc:0x6a6a70,sign:['CSENDES','#5a3a5a','#f2e2b0'],gw:0x4a3a4a,nw:2});for(let i=0;i<4;i++){const b=new THREE.Mesh(new THREE.SphereGeometry(.012,6,4),BM(0xfff0a0));b.position.set(-.15+i*.1,.36,.21);G.add(b)}},
'匈牙利國家歌劇院':G=>{// 國家歌劇院：新文藝復興宮殿，正面拱廊陽台、屋頂兩座小亭與雕像
 const W=0xe2cfa0;bx(G,.8,.42,.46,W,0,.29,0);Qhip(G,.8,.46,.1,0x6a7a74,0,.5,0);for(let i=0;i<5;i++){const x=-.24+i*.12;const a=new THREE.Mesh(new THREE.CircleGeometry(.04,10,0,Math.PI),M(0x3a2a1a));a.position.set(x,.34,.232);G.add(a);bx(G,.08,.06,.01,0x3a2a1a,x,.31,.232);bx(G,.08,.1,.01,0x2a2a2a,x,.15,.232)}bx(G,.66,.02,.06,W,0,.24,.26);
 [-.32,.32].forEach(x=>{bx(G,.14,.1,.14,W,x,.6,0);cn(G,.1,.1,4,0x6a7a74,x,.7,0,Math.PI/4);Qfig(G,x,.09,.32,0x9a8a70,1.2)});pwin(G,-.34,.34,7,.44,.232,0)}
});

// ---------------- 布拉提斯拉瓦 ----------------
Object.assign(C4.k,{
'布拉提斯拉瓦城堡':G=>{// 布拉提斯拉瓦城堡：白色方形宮殿、四角各一座紅頂塔樓（俗稱「倒過來的桌子」）
 const W=0xf4f0e6,R=0xb5473a;const hill=new THREE.Mesh(new THREE.CylinderGeometry(.5,.55,.12,16),M(0x7a9a5a));hill.position.y=.14;G.add(hill);bx(G,.62,.36,.62,W,0,.38,0);Qhip(G,.64,.64,.16,R,0,.56,0);pwin(G,-.24,.24,5,.34,.312,0);pwin(G,-.24,.24,5,.48,.312,0);
 [[-1,-1],[1,-1],[-1,1],[1,1]].forEach(([a,b])=>{Qsq(G,.14,.56,W,a*.29,b*.29).position.y=.48;Qhip(G,.15,.15,.12,R,a*.29,.76,b*.29)});const a=new THREE.Mesh(new THREE.CircleGeometry(.05,12,0,Math.PI),M(0x3a2a1a));a.position.set(0,.24,.312);G.add(a)},
'聖馬丁大教堂':G=>{// 聖馬丁大教堂：哥德式教堂，高塔尖頂上有鍍金的匈牙利王冠
 const S=0xc8bca0;bx(G,.34,.34,.66,S,-.08,.25,-.06);pgb(G,.68,.36,.24,0x5a5a58,-.08,.42,-.06,Math.PI/2);for(let i=0;i<4;i++){bx(G,.04,.2,.06,S,-.27,.22,-.3+i*.18);bx(G,.04,.2,.06,S,.11,.22,-.3+i*.18)}
 Qsq(G,.18,.7,S,.2,.18);bx(G,.2,.03,.2,0xd8d0b8,.2,.78,.18);cn(G,.1,.34,8,0x6a6a68,.2,.96,.18);const cr=new THREE.Group();cr.position.set(.2,1.14,.18);G.add(cr);const gm=M(0xe8b830,0xe8b830);const c1=new THREE.Mesh(new THREE.CylinderGeometry(.045,.04,.04,10),gm);cr.add(c1);const c2=new THREE.Mesh(new THREE.SphereGeometry(.035,10,6,0,6.283,0,1.5),gm);c2.position.y=.02;cr.add(c2);const cs=new THREE.Mesh(new THREE.BoxGeometry(.008,.04,.008),gm);cs.position.y=.07;cr.add(cs);[.32,.48].forEach(y=>win(G,.2,y,.272))},
'米歇爾門':G=>{// 米歇爾門：舊城唯一保存的城門，方塔、綠色巴洛克洋蔥頂與頂端聖米迦勒像
 const S=0xf0e6cc;bx(G,.5,.24,.22,0xd8c8a8,0,.2,-.1);const a=new THREE.Mesh(new THREE.CircleGeometry(.07,12,0,Math.PI),M(0x2a2a2a));a.position.set(0,.2,.112);G.add(a);bx(G,.14,.12,.01,0x2a2a2a,0,.14,.112);
 Qsq(G,.2,.62,S,0,.0);bx(G,.22,.03,.22,0xd8d0b8,0,.71,0);pwin(G,0,0,1,.45,.102,0);const ck=new THREE.Mesh(new THREE.CircleGeometry(.04,14),M(0xffffff));ck.position.set(0,.6,.102);G.add(ck);
 cy(G,.08,.1,.08,8,0x4f8a6a,0,.77,0);Qonion(G,.07,0x4f8a6a,0,.8,0);cy(G,.03,.04,.06,8,0x4f8a6a,0,1.0,0);cn(G,.025,.12,8,0x4f8a6a,0,1.1,0);Qfig(G,0,1.16,0,0xd9b24a,.8)},
'主廣場與舊市政廳':G=>{// 主廣場：舊市政廳鐘樓（彩色琉璃瓦屋頂）、羅蘭噴泉
 const S=0xe8dcc0;bx(G,.5,.34,.3,S,-.12,.25,-.12);Qtroof(G,.52,.32,.16,Qtile('bratrh',['#3f8a5a','#e8c040','#b5473a']),-.12,.42,-.12);Qsq(G,.16,.66,S,.2,-.12);cn(G,.12,.2,4,0x6a4a3a,.2,.84,-.12,Math.PI/4);cn(G,.05,.12,8,0x4f8a6a,.2,1.0,-.12);const ck=new THREE.Mesh(new THREE.CircleGeometry(.035,14),M(0xffffff));ck.position.set(.2,.6,-.039);G.add(ck);
 const f=new THREE.Mesh(new THREE.CylinderGeometry(.16,.17,.05,16),M(0xb8b0a0));f.position.set(-.05,.1,.25);G.add(f);const wt=new THREE.Mesh(new THREE.CylinderGeometry(.14,.14,.01,16),new THREE.MeshStandardMaterial({color:0x6cc0ee,roughness:.2}));wt.position.set(-.05,.13,.25);G.add(wt);cy(G,.025,.03,.24,8,0xd8d0c0,-.05,.24,.25);Qfig(G,-.05,.36,.25,0xc8c0b0,1.1);bx(G,1.0,.01,.8,0xd8d0c0,0,.085,0)},
'藍教堂':G=>{// 藍色教堂（聖伊莉莎白教堂）：新藝術風格，粉藍牆面、深藍琉璃瓦屋頂、圓柱形鐘樓
 const B=0x8ec8e8,DB=0x2a6aa8,WH=0xf4f8fc;bx(G,.36,.32,.48,B,-.06,.24,-.04);pgb(G,.5,.38,.18,DB,-.06,.4,-.04,Math.PI/2);for(let i=0;i<3;i++)cy(G,.018,.02,.22,8,WH,-.16+i*.1,.19,.21);const a=new THREE.Mesh(new THREE.CircleGeometry(.1,16,0,Math.PI),M(WH));a.position.set(-.06,.33,.201);G.add(a);const rw=new THREE.Mesh(new THREE.CircleGeometry(.05,14),M(DB));rw.position.set(-.06,.36,.202);G.add(rw);
 cy(G,.08,.085,.64,14,B,.22,.4,.06);for(let k=0;k<3;k++){const r=new THREE.Mesh(new THREE.TorusGeometry(.085,.008,4,14),M(WH));r.rotation.x=Math.PI/2;r.position.set(.22,.2+k*.2,.06);G.add(r)}const dm=new THREE.Mesh(new THREE.SphereGeometry(.09,14,8,0,6.283,0,1.5708),M(DB));dm.scale.y=1.6;dm.position.set(.22,.72,.06);G.add(dm);cn(G,.012,.08,6,0xd9b24a,.22,.9,.06)},
'UFO 瞭望塔':G=>{// UFO：新橋南端的斜塔，頂端飛碟形餐廳與觀景台
 const S=0x9aa0a6;[-1,1].forEach(s=>{const l=new THREE.Mesh(new THREE.BoxGeometry(.05,.84,.06),M(S));l.position.set(s*.06,.5,0);l.rotation.z=-s*.08;G.add(l)});const d=new THREE.Mesh(new THREE.CylinderGeometry(.2,.12,.07,24),M(0xc8ccd0));d.position.y=.96;G.add(d);const t=new THREE.Mesh(new THREE.SphereGeometry(.14,20,8,0,6.283,0,1.2),M(0xa8b0b8));t.scale.y=.35;t.position.y=.99;G.add(t);const ring=new THREE.Mesh(new THREE.TorusGeometry(.17,.006,4,24),BM(0x8ad8ff));ring.rotation.x=Math.PI/2;ring.position.y=.95;G.add(ring);bx(G,.6,.04,.1,0x7a7e84,0,.1,.18)},
'總統府':G=>{// 總統府（格拉薩爾科維奇宮）：洛可可白色宮殿、中央凸出亭與法式花園
 const W=0xf8f4ea;bx(G,.86,.3,.3,W,0,.23,-.12);Qhip(G,.86,.3,.1,0x6a7a80,0,.38,-.12);bx(G,.26,.36,.34,W,0,.26,-.1);const s=new THREE.Shape();s.moveTo(-.13,0);s.lineTo(.13,0);s.quadraticCurveTo(0,.12,-.13,0);const pm=new THREE.Mesh(new THREE.ShapeGeometry(s),M(W));pm.position.set(0,.44,.071);G.add(pm);pwin(G,-.36,-.16,3,.25,.031,0);pwin(G,.16,.36,3,.25,.031,0);pwin(G,-.08,.08,2,.3,.071,0);
 for(let i=0;i<2;i++)for(let j=0;j<2;j++)bx(G,.24,.03,.12,0x5f9a58,-.15+i*.3,.095,.15+j*.16);const f=new THREE.Mesh(new THREE.CylinderGeometry(.05,.05,.04,10),M(0xd8d0c0));f.position.set(0,.1,.23);G.add(f);[-.4,.4].forEach(x=>Qfig(G,x,.08,.3,0x2a3a5a,.9))},
'Slavín 紀念碑':G=>{// Slavín：山丘上的二戰紀念碑，高聳方柱頂端站著舉旗士兵像
 bx(G,.7,.06,.7,0xb8b0a0,0,.11,0);bx(G,.4,.1,.4,0xc8c0b0,0,.19,0);const ob=new THREE.Mesh(new THREE.CylinderGeometry(.04,.07,.66,4),M(0xd8d0c0));ob.rotation.y=Math.PI/4;ob.position.y=.57;G.add(ob);const S=new THREE.Group();S.position.y=.9;G.add(S);Qfig(S,0,0,0,0x4a5a4a,1.3);cy(S,.004,.004,.16,4,0x4a5a4a,.03,.12,0);bx(S,.05,.03,.004,0x4a5a4a,.055,.18,0);[[-.3,.3],[.3,.3],[-.3,-.3],[.3,-.3]].forEach(([x,z])=>Qtree(G,x,z,.9,0x3f7a48))},
'斯洛伐克國家劇院':G=>{// 斯洛伐克國家劇院（舊館）：新文藝復興奶黃立面、拱廊陽台、前方甘尼米德噴泉
 const W=0xf0dca8;bx(G,.72,.42,.42,W,0,.29,-.08);Qhip(G,.72,.42,.12,0x6a7a74,0,.5,-.08);for(let i=0;i<5;i++){const x=-.24+i*.12;const a=new THREE.Mesh(new THREE.CircleGeometry(.04,10,0,Math.PI),M(0x3a2a1a));a.position.set(x,.36,.132);G.add(a);bx(G,.08,.06,.01,0x3a2a1a,x,.33,.132);bx(G,.08,.1,.01,0x2a2a2a,x,.15,.132)}[-.36,.36].forEach(x=>{bx(G,.12,.1,.12,W,x,.6,-.08);DM(G,.06,0x6a7a74,x,.65,-.08)});
 const f=new THREE.Mesh(new THREE.CylinderGeometry(.12,.13,.04,14),M(0xb8b0a0));f.position.set(0,.1,.3);G.add(f);cy(G,.03,.04,.14,8,0x6a6a62,0,.18,.3);Qfig(G,0,.25,.3,0x5a6a5a,.8)},
'Čumil 雕像':G=>{// Čumil：從人孔蓋探出頭的工人銅像，旁邊有「工作中」標誌
 bx(G,.7,.01,.6,0xa89e8e,0,.085,0);const mh=new THREE.Mesh(new THREE.CylinderGeometry(.1,.1,.012,16),M(0x3a3a3a));mh.position.set(0,.095,0);G.add(mh);const bz=M(0x6a4a2a);const t=new THREE.Mesh(new THREE.SphereGeometry(.06,10,8,0,6.283,0,1.6),bz);t.position.set(0,.1,0);G.add(t);const h=new THREE.Mesh(new THREE.SphereGeometry(.035,10,8),bz);h.position.set(0,.17,.02);G.add(h);const hat=new THREE.Mesh(new THREE.CylinderGeometry(.036,.04,.02,10),bz);hat.position.set(0,.2,.02);G.add(hat);[-1,1].forEach(s=>{const a=new THREE.Mesh(new THREE.BoxGeometry(.06,.015,.02),bz);a.position.set(s*.06,.115,.05);a.rotation.y=s*.4;G.add(a)});
 cy(G,.006,.006,.22,4,0x5a5a5a,.24,.19,-.1);const sg=ptx('manatwork',64,64,(x,w)=>{x.fillStyle='#fff';x.beginPath();x.moveTo(32,4);x.lineTo(60,56);x.lineTo(4,56);x.closePath();x.fill();x.strokeStyle='#d71920';x.lineWidth=6;x.stroke();x.fillStyle='#1a1a1a';x.beginPath();x.arc(32,30,5,0,7);x.fill();x.fillRect(30,34,4,14)});ppl(G,.12,.12,sg,.24,.32,-.095)},
'Slovak Pub':G=>{Qshop(G,{w:.6,h:.46,d:.42,wall:0xe8d8b8,roof:'gable',rc:0xb5473a,sign:['SLOVAK PUB','#2a1a12','#f2c060'],gw:0x3a2a1a,nw:3});[-.2,.2].forEach(x=>{bx(G,.04,.06,.01,0xffffff,x,.38,.213);bx(G,.04,.02,.011,0x0b4ea2,x,.37,.213);bx(G,.04,.02,.012,0xee1c25,x,.35,.213)})},
'Modrá Hviezda':G=>{Qshop(G,{w:.52,h:.42,d:.4,wall:0xf0e8d4,roof:'gable',rc:0x8a4a32,sign:['MODRÁ HVIEZDA','#1a3a7a','#ffffff'],nw:2});const st=new THREE.Shape();for(let i=0;i<10;i++){const r=i%2?.025:.06,a=i/10*6.283-Math.PI/2;i?st.lineTo(Math.cos(a)*r,Math.sin(a)*r):st.moveTo(Math.cos(a)*r,Math.sin(a)*r)}const sm=new THREE.Mesh(new THREE.ShapeGeometry(st),M(0x2a5ac8,0x2a5ac8));sm.position.set(.18,.38,.212);G.add(sm)},
'Prašná Bašta':G=>{// 火藥稜堡：舊城牆邊的圓形稜堡與中庭餐廳
 cy(G,.22,.24,.4,14,0xc8b898,-.12,.28,-.05);cn(G,.26,.2,14,0x8a4a32,-.12,.58,-.05);for(let i=0;i<4;i++){const a=i/4*3.14+.5;win(G,-.12+Math.cos(a)*.23,.32,-.05+Math.sin(a)*.23)}Qshop(G,{w:.34,h:.32,d:.3,x:.24,z:.08,wall:0xe8dcc0,roof:'flat',sign:['PRAŠNÁ BAŠTA','#3a2a1a','#f2c060'],nw:2})},
'Café Mayer':G=>{// 梅爾咖啡館：主廣場上 1873 年的老咖啡館，奶油色立面、櫥窗裡的蛋糕
 Qshop(G,{w:.58,h:.48,d:.42,wall:0xf4e8cc,roof:'hip',rc:0x6a6a70,sign:['CAFÉ MAYER','#6a1a2a','#f2d070'],gw:0x3a2a1a,nw:3});for(let i=0;i<3;i++){cy(G,.004,.004,.14,4,0x6a6a6a,-.2+i*.2,.16,.32);cn(G,.07,.04,8,0xf4ecd8,-.2+i*.2,.25,.32)}},
'Koliba Kamzík':G=>{// Kamzík 山上的木屋餐廳，背後是 Kamzík 電視塔
 const hill=new THREE.Mesh(new THREE.SphereGeometry(.46,16,8,0,6.283,0,1.2),M(0x4f8a4a));hill.scale.y=.3;hill.position.y=.06;G.add(hill);bx(G,.4,.18,.3,0x8a5a32,-.1,.26,.12);pgb(G,.44,.36,.18,0x5a3a22,-.1,.35,.12);for(let i=0;i<4;i++)bx(G,.4,.006,.006,0x6a4a2a,-.1,.2+i*.04,.272);ppl(G,.26,.05,psign('KOLIBA','#3a2a12','#f2c060'),-.1,.3,.274);
 cy(G,.035,.05,.9,10,0xd8d8d4,.25,.6,-.2);const pod=new THREE.Mesh(new THREE.CylinderGeometry(.09,.06,.08,12),M(0xb8b8b4));pod.position.set(.25,.9,-.2);G.add(pod);cy(G,.008,.008,.24,4,0xd32a2a,.25,1.15,-.2)},
'Bistro St. Germain':G=>{Qshop(G,{w:.52,h:.44,d:.4,wall:0xe8e2d4,roof:'hip',rc:0x6a6a70,sign:['ST. GERMAIN','#2f4a3a','#f2e2b0'],gw:0x2f4a3a,nw:2});for(let i=0;i<4;i++){const p=new THREE.Mesh(new THREE.SphereGeometry(.035,8,6),M(0x4f9a58));p.position.set(-.18+i*.12,.32,.22);G.add(p)}},
'Zylinder':G=>{Qshop(G,{w:.52,h:.44,d:.4,wall:0xf0e6d0,roof:'hip',rc:0x6a6a70,sign:['ZYLINDER','#1a1a1a','#e8c060'],nw:2});const h=new THREE.Group();h.position.set(.2,.4,.23);G.add(h);cy(h,.03,.03,.05,12,0x1a1a1a,0,.025,0);cy(h,.05,.05,.006,12,0x1a1a1a,0,0,0)},
'Meštiansky Pivovar':G=>{// 市民釀酒屋：舊城邊的啤酒廠餐廳，銅色釀酒鍋與酒桶
 Qshop(G,{w:.6,h:.44,d:.4,wall:0xe8d0a8,roof:'gable',rc:0x8a4a32,sign:['MEŠTIANSKY PIVOVAR','#3a2a12','#f2c060'],gw:0x3a2a1a,nw:2});[-.12,.08].forEach(x=>{cy(G,.06,.07,.1,14,0xc8803a,x,.13,.3);DM(G,.06,0xb87030,x,.18,.3)})},
'Stará tržnica（舊市場廳）':G=>{// 舊市場廳：1910 年的市場建築，大拱窗、紅色屋頂
 const W=0xf0e2c0;bx(G,.86,.34,.5,W,0,.25,0);pgb(G,.88,.54,.18,0xb5473a,0,.42,0);const ar=new THREE.Shape();ar.moveTo(-.14,0);ar.lineTo(.14,0);ar.lineTo(.14,.12);ar.absarc(0,.12,.14,0,Math.PI,false);ar.lineTo(-.14,0);const am=new THREE.Mesh(new THREE.ShapeGeometry(ar),S2SHOPM);am.position.set(0,.09,.252);G.add(am);[-.32,-.18,.18,.32].forEach(x=>{const w=new THREE.Mesh(new THREE.CircleGeometry(.05,10,0,Math.PI),S2SHOPM);w.position.set(x,.28,.252);G.add(w);const r=new THREE.Mesh(new THREE.PlaneGeometry(.1,.12),S2SHOPM);r.position.set(x,.22,.252);G.add(r)});ppl(G,.3,.05,psign('STARÁ TRŽNICA','#3a2a1a','#f2c060'),0,.38,.253)},
'布市電車':G=>{Qstop(G,0xd71920,0,.22);Qtram(G,'k',0,-.12,0,1.3)},
'布市公車與機場':G=>{// 公車總站（Mlynské nivy）：長條雨棚與紅白公車
 bx(G,1.0,.02,.6,0x9a958a,0,.09,0);bx(G,.9,.02,.24,0xe8e8e4,0,.34,.1);for(let i=0;i<5;i++)cy(G,.01,.01,.24,6,0x5a5a5a,-.4+i*.2,.22,.2);bx(G,.12,.08,.01,0xd71920,.36,.3,.221);Qbus(G,'k',0,-.16,0,1.3)},
'布市火車':G=>{// 布拉提斯拉瓦中央車站：低矮的現代站房、大片玻璃與月台雨棚
 bx(G,.9,.26,.36,0xd8d4c8,0,.21,-.05);const gl=new THREE.MeshStandardMaterial({color:0x8ab8d8,roughness:.1,metalness:.3});const g=new THREE.Mesh(new THREE.BoxGeometry(.8,.14,.01),gl);g.position.set(0,.2,.132);G.add(g);bx(G,.96,.03,.46,0x8a8a88,0,.355,-.05);ppl(G,.5,.05,psign('BRATISLAVA hl. st.','#0a3a8a','#ffffff'),0,.31,.134);const ck=new THREE.Mesh(new THREE.CircleGeometry(.035,14),M(0xffffff));ck.position.set(.38,.3,.134);G.add(ck)}
});

// ---------------- CK 小鎮 ----------------
Object.assign(C4.c,{
'克魯姆洛夫城堡':G=>{// 克魯姆洛夫城堡：岩壁上的文藝復興宮殿群，粉色與奶白牆面、溼壁畫外牆
 const rock=new THREE.Mesh(new THREE.BoxGeometry(1.1,.18,.5),M(0x8a8070));rock.position.y=.17;G.add(rock);const fr=ptx('ckfresco',128,64,(x,w,h)=>{x.fillStyle='#f0e0c8';x.fillRect(0,0,w,h);x.strokeStyle='#c8a880';x.lineWidth=2;for(let i=0;i<10;i++)for(let j=0;j<4;j++)x.strokeRect(i*13+1,j*16+1,11,14);x.fillStyle='#2a3a44';for(let i=0;i<6;i++)x.fillRect(8+i*20,10,8,12),x.fillRect(8+i*20,38,8,12)});
 [[-.32,0xf0d0c8,.34],[.05,0xf0e0c8,.4],[.38,0xe8d8b8,.3]].forEach(([x,c,h],i)=>{const b=new THREE.Mesh(new THREE.BoxGeometry(.36,h,.36),[M(c),M(c),M(c),M(c),new THREE.MeshStandardMaterial({map:fr}),M(c)]);b.position.set(x,.26+h/2,-.02);G.add(b);pgb(G,.38,.4,.14,0xb5473a,x,.26+h,-.02,i%2?0:Math.PI/2)})},
'城堡博物館與城堡塔樓':G=>{// 城堡塔樓：粉彩溼壁畫圓塔、拱廊觀景層與文藝復興尖頂
 const fr=ptx('cktower',128,128,(x,w,h)=>{x.fillStyle='#f4d8c0';x.fillRect(0,0,w,h);x.fillStyle='#e8b098';for(let i=0;i<8;i++)x.fillRect(i*16,0,8,h);x.fillStyle='#d8c090';x.fillRect(0,40,w,10);x.fillRect(0,90,w,10);x.fillStyle='#6a8ab8';for(let i=0;i<6;i++){x.beginPath();x.arc(10+i*22,70,6,0,7);x.fill()}});
 bx(G,.46,.22,.4,0xf0e0c8,0,.19,-.06);pgb(G,.48,.42,.12,0xb5473a,0,.3,-.06);const t=new THREE.Mesh(new THREE.CylinderGeometry(.11,.12,.72,14),[new THREE.MeshStandardMaterial({map:fr}),M(0xf4d8c0),M(0xf4d8c0)]);t.position.set(0,.44,.12);G.add(t);
 cy(G,.13,.13,.04,14,0xd8c090,0,.82,.12);for(let i=0;i<10;i++){const a=i/10*6.283;cy(G,.008,.008,.1,4,0xf4f0e6,Math.cos(a)*.12,.89,.12+Math.sin(a)*.12)}cy(G,.13,.13,.02,14,0xd8c090,0,.95,.12);cn(G,.1,.12,10,0x8a6a4a,0,1.02,.12);cy(G,.04,.05,.06,8,0xf0e0c8,0,1.1,.12);cn(G,.05,.14,8,0x8a6a4a,0,1.2,.12);bx(G,.008,.06,.008,0xd9b24a,0,1.3,.12)},
'巴洛克城堡劇院':G=>{// 巴洛克城堡劇院：外觀樸素的長型建築；正面開一扇「窗」看見舞台布景
 bx(G,.7,.34,.36,0xf0e6d0,0,.25,0);pgb(G,.72,.4,.16,0xb5473a,0,.42,0);pwin(G,-.3,.3,6,.3,.181,0);const st=ptx('ckstage',96,64,(x,w,h)=>{x.fillStyle='#3a1a1a';x.fillRect(0,0,w,h);x.fillStyle='#c8202a';x.fillRect(0,0,14,h);x.fillRect(w-14,0,14,h);x.fillRect(0,0,w,10);x.fillStyle='#6a8a5a';x.fillRect(20,20,56,34);x.fillStyle='#d9b24a';x.fillRect(14,54,w-28,4)});ppl(G,.24,.16,st,0,.18,.182)},
'城堡花園':G=>{// 城堡花園：巴洛克幾何花圃、噴泉與 Bellarie 涼亭
 cy(G,.46,.48,.02,20,0x6aa456,0,.09,0);for(let i=0;i<4;i++){const a=i/4*6.283+.78;bx(G,.2,.025,.12,0x3f7a48,Math.cos(a)*.22,.11,Math.sin(a)*.22).rotation.y=-a}const f=new THREE.Mesh(new THREE.CylinderGeometry(.09,.1,.04,14),M(0xd8d0c0));f.position.y=.12;G.add(f);cy(G,.015,.02,.14,6,0xd8d0c0,0,.18,0);
 bx(G,.24,.14,.14,0xf4ecd8,0,.17,-.32);pgb(G,.26,.18,.08,0xb5473a,0,.24,-.32);for(let i=0;i<4;i++)Qtree(G,-.36+i*.24,.38,.8,0x3f7a48)},
'披風橋 Plášťový most':G=>{// 披風橋：橫跨深谷的三層拱廊石橋，最上層是有屋頂的廊道
 const S=0xe8dcc0;[-.35,.35].forEach(x=>bx(G,.2,.6,.36,0x8a8070,x,.38,0));for(let l=0;l<3;l++){const y=.16+l*.18;bx(G,.5,.04,.2,S,0,y+.12,0);for(let i=0;i<3;i++){const a=new THREE.Mesh(new THREE.CircleGeometry(.06,10,0,Math.PI),M(0x3a3430));a.position.set(-.16+i*.16,y+.04,.101);G.add(a)}}bx(G,.5,.14,.2,0xf0e6d0,0,.76,0);pwin(G,-.18,.18,4,.76,.101,0);pgb(G,.52,.24,.1,0xb5473a,0,.83,0)},
'斯沃諾斯蒂廣場':G=>{// 斯沃諾斯蒂廣場：黑死病紀念柱（聖母柱）與噴泉，周圍是拱廊的市政廳
 bx(G,1.0,.01,.8,0xc8bca8,0,.085,0);bx(G,.16,.1,.16,0xd8d0c0,0,.14,0);cy(G,.03,.035,.6,10,0xd8d0c0,0,.49,0);Qfig(G,0,.79,0,0xd9b24a,1);for(let i=0;i<4;i++){const a=i/4*6.283+.78;Qfig(G,Math.cos(a)*.1,.19,Math.sin(a)*.1,0xd8d0c0,.8)}
 const f=new THREE.Mesh(new THREE.CylinderGeometry(.1,.11,.05,12),M(0xb8b0a0));f.position.set(.28,.11,.2);G.add(f);bx(G,.8,.3,.2,0xf0e6d0,0,.23,-.32);pgb(G,.82,.24,.12,0xb5473a,0,.38,-.32);for(let i=0;i<5;i++){const a=new THREE.Mesh(new THREE.CircleGeometry(.05,10,0,Math.PI),M(0x5a4a3a));a.position.set(-.32+i*.16,.15,-.219);G.add(a)}pwin(G,-.3,.3,5,.3,-.219,0)},
'聖維特教堂':G=>{// 聖維特教堂：哥德式教堂、八角形尖塔，俯瞰小鎮
 const S=0xf0e6d0;bx(G,.32,.32,.6,S,0,.24,-.06);pgb(G,.62,.34,.26,0x8a4a32,0,.4,-.06,Math.PI/2);for(let i=0;i<4;i++){win(G,.161,.25,-.28+i*.15)}
 Qsq(G,.16,.56,S,0,.28);const oc=new THREE.Mesh(new THREE.CylinderGeometry(.075,.08,.18,8),M(S));oc.position.set(0,.73,.28);G.add(oc);cn(G,.085,.32,8,0x4a4a48,0,.98,.28);bx(G,.006,.06,.006,0xd9b24a,0,1.17,.28);const ck=new THREE.Mesh(new THREE.CircleGeometry(.03,12),M(0xffffff));ck.position.set(0,.55,.361);G.add(ck)},
'Krčma v Šatlavské':G=>{// 舊監獄改建的中世紀酒館：石牆、木門、燭火與烤架
 bx(G,.56,.34,.4,0xb8ac94,0,.25,0);pgb(G,.58,.44,.16,0x8a4a32,0,.42,0);const a=new THREE.Mesh(new THREE.CircleGeometry(.08,12,0,Math.PI),M(0x4a2e1a));a.position.set(0,.2,.201);G.add(a);bx(G,.16,.12,.01,0x4a2e1a,0,.14,.201);[-.18,.18].forEach(x=>{bx(G,.06,.06,.01,0x2a2a2a,x,.26,.201);const f=new THREE.Mesh(new THREE.SphereGeometry(.012,6,4),BM(0xffa040));f.position.set(x,.26,.205);G.add(f)});ppl(G,.36,.05,psign('KRČMA','#2a1a10','#f2c060'),0,.36,.203)},
'Hospoda Na Louži':G=>{// Na Louži：粉紅色木窗老屋、懸掛鍛鐵招牌
 phouse(G,.5,.42,.4,0xe8b8b0,0xb5473a,0,0);bx(G,.36,.12,.01,0x5a3a22,0,.15,.205);cy(G,.004,.004,.12,4,0x2a2a2a,.22,.34,.24).rotation.z=Math.PI/2;bx(G,.08,.06,.006,0x2a2a2a,.26,.3,.24);ppl(G,.32,.05,psign('NA LOUŽI','#5a3a22','#f2e2b0'),0,.27,.206)},
'Hospoda 99':G=>Qshop(G,{w:.5,h:.42,d:.4,wall:0xf0e2c0,roof:'gable',rc:0xb5473a,sign:['HOSPODA 99','#3a2a12','#f2c060'],gw:0x3a2a1a,nw:2}),
'Kafé Forbína':G=>{// 河畔咖啡館：木平台伸到伏爾塔瓦河上方，遮陽傘
 phouse(G,.44,.38,.34,0xf0e6d0,0xb5473a,0,-.1);bx(G,.6,.02,.24,0x8a6a4a,0,.12,.2);for(let i=0;i<5;i++)cy(G,.008,.008,.06,4,0x6a4a2a,-.28+i*.14,.09,.32);[-.15,.15].forEach(x=>{cy(G,.004,.004,.14,4,0x6a6a6a,x,.2,.2);cn(G,.08,.04,8,0xf4ecd8,x,.28,.2)});ppl(G,.28,.05,psign('FORBÍNA','#2a3a4a','#f2e2b0'),0,.24,.072)},
'Egon Schiele Art Centrum':G=>{// 席勒藝術中心：舊釀酒廠的文藝復興建築，階梯狀山牆
 bx(G,.62,.36,.38,0xf0e6d0,0,.26,0);pgb(G,.64,.42,.16,0xb5473a,0,.44,0);[-.31,.31].forEach(x=>{const s=new THREE.Shape();s.moveTo(-.2,0);[[-.2,.06],[-.13,.06],[-.13,.12],[-.06,.12],[-.06,.18],[.06,.18],[.06,.12],[.13,.12],[.13,.06],[.2,.06],[.2,0]].forEach(p=>s.lineTo(p[0],p[1]));const m=new THREE.Mesh(new THREE.ExtrudeGeometry(s,{depth:.03,bevelEnabled:false}),M(0xf0e6d0));m.rotation.y=Math.PI/2;m.position.set(x-.015,.44,0);G.add(m)});pwin(G,-.24,.24,4,.3,.191,0);ppl(G,.36,.05,psign('EGON SCHIELE','#1a1a1a','#e8574a'),0,.16,.192)},
'克魯姆洛夫區域博物館':G=>{Qpal(G,.62,.38,.38,0xf2d890,0x8a4a32,0,0,{n:5,rows:2});const a=new THREE.Mesh(new THREE.CircleGeometry(.05,10,0,Math.PI),M(0x4a2e1a));a.position.set(0,.18,.191);G.add(a);bx(G,.1,.1,.01,0x4a2e1a,0,.13,.191)},
'Museum Fotoateliér Seidel':G=>{// 塞德爾攝影工作室博物館：新藝術風格住宅，屋頂有玻璃攝影棚
 phouse(G,.46,.4,.4,0xe8dcc0,0xb5473a,0,0);const gl=new THREE.MeshStandardMaterial({color:0xbfe0f0,transparent:true,opacity:.6});const s=new THREE.Mesh(new THREE.BoxGeometry(.2,.1,.22),gl);s.position.set(.1,.55,0);G.add(s);ppl(G,.3,.05,psign('SEIDEL','#2a2a2a','#f2e2b0'),0,.16,.205)},
'木筏博物館與聖約斯特教堂':G=>{// 聖約斯特小教堂（尖塔）與河邊的木筏
 bx(G,.3,.28,.36,0xf0e6d0,-.12,.22,-.06);pgb(G,.38,.32,.16,0x8a4a32,-.12,.36,-.06,Math.PI/2);Qsq(G,.1,.42,0xf0e6d0,-.12,.16);cn(G,.07,.22,8,0x4a4a48,-.12,.61,.16);const raft=new THREE.Group();raft.position.set(.24,.09,.2);G.add(raft);for(let i=0;i<5;i++){const l=new THREE.Mesh(new THREE.CylinderGeometry(.02,.02,.36,6),M(0x9a6a3a));l.rotation.x=Math.PI/2;l.position.x=-.08+i*.04;raft.add(l)}Qfig(raft,0,.02,0,0x3a5a8a,.9)},
'克魯姆洛夫巴士與火車站':G=>{// 巴士總站：雨棚、站牌與藍白區域巴士
 bx(G,1.0,.02,.6,0x9a958a,0,.09,0);bx(G,.8,.02,.22,0xe8e8e4,0,.32,.12);for(let i=0;i<4;i++)cy(G,.01,.01,.22,6,0x5a5a5a,-.36+i*.24,.21,.21);ppl(G,.3,.05,psign('AUTOBUSOVÉ NÁDRAŽÍ','#1f5fa8','#ffffff'),0,.29,.232);Qbus(G,'c',0,-.16,0,1.4)},
'CK 小鎮市區交通與停車':G=>{// P1 停車場：舊城外的大型停車場、P 標誌與停放的車
 bx(G,1.0,.01,.7,0x7a7670,0,.085,0);for(let i=0;i<6;i++)bx(G,.005,.002,.16,0xffffff,-.4+i*.16,.091,-.15);const cs=[0xe8574a,0x3f7fc0,0xf4f4f4,0x2a2a2a,0x6bab5c];for(let i=0;i<5;i++){const c=new THREE.Group();c.position.set(-.32+i*.16,.09,-.15);G.add(c);bx(c,.1,.05,.18,cs[i],0,.03,0);bx(c,.08,.04,.09,0x2a3a4a,0,.07,-.01)}cy(G,.01,.01,.36,6,0x5a5a5a,.38,.26,.25);const p=ptx('ckP',64,64,(x,w)=>{x.fillStyle='#1f5fa8';x.fillRect(0,0,w,w);x.fillStyle='#fff';x.font='bold 46px sans-serif';x.textAlign='center';x.fillText('P',32,50)});ppl(G,.14,.14,p,.38,.48,.26)}
});
// 維也納主要地標：依實景重做（取代 Gemini 平台的簡化版；大摩天輪保留平台版，含轉動動畫與彩蛋）
Object.assign(C4.v,{
'美泉宮':G=>{// 美泉宮：「美泉宮黃」巴洛克宮殿，中央主樓＋兩翼前伸的榮譽庭院，灰綠屋頂、白色飾線、雙側弧形階梯
 const Y=0xf2c14e,R=0x6f8a80,WH=0xfff6e2;bx(G,1.1,.3,.24,Y,0,.23,-.18);bx(G,1.12,.025,.26,WH,0,.39,-.18);Qhip(G,1.1,.24,.1,R,0,.4,-.18);pwin(G,-.5,.5,12,.21,-.059,0);pwin(G,-.5,.5,12,.33,-.059,0);
 bx(G,.3,.34,.28,Y,0,.25,-.12);const s=new THREE.Shape();s.moveTo(-.15,0);s.lineTo(.15,0);s.lineTo(0,.08);s.lineTo(-.15,0);const pm=new THREE.Mesh(new THREE.ShapeGeometry(s),M(WH));pm.position.set(0,.42,.021);G.add(pm);for(let i=0;i<4;i++)cy(G,.012,.012,.22,6,WH,-.09+i*.06,.23,.03);
 [-.48,.48].forEach(x=>{bx(G,.16,.26,.44,Y,x,.21,.06);Qhip(G,.16,.44,.08,R,x,.34,.06);for(let k=0;k<3;k++)win(G,x+(x<0?.081:-.081),.21,-.08+k*.14)});
 [-1,1].forEach(s2=>{const st=new THREE.Mesh(new THREE.TorusGeometry(.1,.015,4,10,Math.PI),M(WH));st.rotation.x=-Math.PI/2;st.position.set(s2*.12,.1,.06);G.add(st)});bx(G,.7,.006,.3,0xd8ceb8,0,.087,.2)},
'聖史蒂芬大教堂':G=>{// 聖史蒂芬大教堂：陡峭的人字紋彩磚屋頂、136 公尺高的哥德式南塔、北塔文藝復興圓頂、西面雙異教徒塔
 const S=0xc8bca0,DK=0x6a6458;bx(G,.34,.28,.84,S,0,.22,-.02);const t=ptx('stephan',64,128,(x,w,h)=>{x.fillStyle='#e8c040';x.fillRect(0,0,w,h);for(let r=0;r<16;r++){x.fillStyle=r%3===0?'#1a1a1a':r%3===1?'#2f7a5a':'#f2e2b0';x.beginPath();for(let c=0;c<=4;c++){x.lineTo(c*16,r*8+(c%2?0:6))}for(let c=4;c>=0;c--)x.lineTo(c*16,r*8+4+(c%2?0:6));x.fill()}});Qtroof(G,.86,.36,.34,t,0,.36,-.02,Math.PI/2);
 for(let i=0;i<5;i++){[-1,1].forEach(s=>{bx(G,.035,.24,.05,S,s*.18,.2,-.35+i*.16);cn(G,.025,.08,4,S,s*.18,.36,-.35+i*.16)})}
 // 南塔
 const T=new THREE.Group();T.position.set(.25,0,.05);G.add(T);Qsq(T,.17,.46,S,0,0);Qsq(T,.13,.24,S,0,0).position.y=.66;cy(T,.065,.075,.18,8,S,0,.87,0);cn(T,.07,.48,8,S,0,1.2,0);for(let k=0;k<4;k++){const a=k/4*6.283+.78;cn(T,.018,.12,4,S,Math.cos(a)*.08,.82,Math.sin(a)*.08)}bx(T,.006,.05,.006,0xd9b24a,0,1.46,0);
 // 北塔（未完成，文藝復興圓頂）
 Qsq(G,.15,.36,S,-.25,.0);cy(G,.06,.07,.06,8,S,-.25,.47,0);DM(G,.07,0x4f7a6a,-.25,.5,0);cn(G,.012,.06,6,0xd9b24a,-.25,.6,0);
 [-.08,.08].forEach(x=>{cy(G,.035,.04,.34,8,S,x,.25,.43);cn(G,.042,.14,8,DK,x,.49,.43)});const rw=new THREE.Mesh(new THREE.CircleGeometry(.04,14),M(0x3a5a8a,0x3a5a8a));rw.position.set(0,.3,.402);G.add(rw);const a=new THREE.Mesh(new THREE.CircleGeometry(.05,12,0,Math.PI),M(0x2a2420));a.position.set(0,.15,.402);G.add(a);bx(G,.1,.07,.01,0x2a2420,0,.115,.402)},
'藝術史博物館 KHM':G=>{// 藝術史博物館：新文藝復興長方形宮殿、中央八角形高鼓座綠色大圓頂、四角小圓頂
 const W=0xe6d6b4,R=0x5f8a7a;bx(G,1.0,.36,.56,W,0,.26,-.02);bx(G,1.02,.04,.58,0xf4ead6,0,.46,-.02);bx(G,1.0,.08,.56,0xd8c8a4,0,.12,-.02);pwin(G,-.44,.44,9,.24,.262,0);pwin(G,-.44,.44,9,.36,.262,0);
 bx(G,.3,.42,.6,W,0,.29,-.02);for(let i=0;i<4;i++)cy(G,.016,.016,.22,8,0xf6f0e2,-.09+i*.06,.31,.29);
 cy(G,.15,.16,.24,8,W,0,.6,-.02);for(let k=0;k<8;k++){const a=k/8*6.283;win(G,Math.sin(a)*.152,.6,-.02+Math.cos(a)*.152)}const dm=new THREE.Mesh(new THREE.SphereGeometry(.16,8,10,0,6.283,0,1.5708),M(R));dm.scale.y=1.35;dm.position.set(0,.72,-.02);G.add(dm);cy(G,.035,.04,.08,8,W,0,.96,-.02);DM(G,.04,R,0,1.0,-.02);Qfig(G,0,1.03,-.02,0xd9b24a,.6);
 [[-1,-1],[1,-1],[-1,1],[1,1]].forEach(([a,b])=>{cy(G,.06,.06,.06,8,W,a*.42,.51,b*.2-.02);DM(G,.06,R,a*.42,.54,b*.2-.02)})},
'美景宮 Belvedere':G=>{// 上美景宮：白色巴洛克宮殿，中央凸出大廳與多層階梯狀綠色銅屋頂、四角八角亭，前方倒影池
 const W=0xf6f0e2,R=0x5f9a7a;bx(G,1.08,.3,.3,W,0,.23,-.14);pwin(G,-.48,.48,12,.2,.011,0);pwin(G,-.48,.48,12,.31,.011,0);
 [[-.36,.22,.14],[.36,.22,.14],[-.16,.26,.18],[.16,.26,.18]].forEach(([x,w,h])=>{const m=Qhip(G,w,.3,h,R,x,.38,-.14);m.scale.z*=1});
 bx(G,.28,.38,.36,W,0,.27,-.1);const c=new THREE.Shape();c.moveTo(-.14,0);c.lineTo(.14,0);c.quadraticCurveTo(.1,.14,0,.16);c.quadraticCurveTo(-.1,.14,-.14,0);const cm=new THREE.Mesh(new THREE.ShapeGeometry(c),M(W));cm.position.set(0,.46,.081);G.add(cm);Qhip(G,.28,.36,.2,R,0,.46,-.1);for(let i=0;i<3;i++){const a=new THREE.Mesh(new THREE.CircleGeometry(.035,10,0,Math.PI),M(0x3a3a3a));a.position.set(-.08+i*.08,.17,.082);G.add(a);bx(G,.07,.06,.01,0x3a3a3a,-.08+i*.08,.14,.082)}
 [-.54,.54].forEach(x=>{cy(G,.09,.09,.36,8,W,x,.26,-.14);const d=new THREE.Mesh(new THREE.SphereGeometry(.1,8,8,0,6.283,0,1.5708),M(R));d.scale.y=1.4;d.position.set(x,.44,-.14);G.add(d);cn(G,.01,.06,6,0xd9b24a,x,.6,-.14)});
 const pool=new THREE.Mesh(new THREE.BoxGeometry(.6,.012,.22),new THREE.MeshStandardMaterial({color:0x7ab8d8,roughness:.1,metalness:.2}));pool.position.set(0,.092,.24);G.add(pool);bx(G,.66,.01,.28,0xd8d0c0,0,.086,.24)},
'霍夫堡皇宮':G=>{// 霍夫堡：新王宮（Neue Burg）弧形柱廊立面、聖米歇爾翼綠色圓頂，英雄廣場上的騎馬像
 const W=0xece2cc,R=0x5f8a7a;const arc=new THREE.Mesh(new THREE.CylinderGeometry(.62,.62,.34,24,1,true,Math.PI*.72,Math.PI*.56),new THREE.MeshStandardMaterial({color:W,side:THREE.DoubleSide}));arc.position.set(0,.25,.32);G.add(arc);const top=new THREE.Mesh(new THREE.CylinderGeometry(.64,.64,.03,24,1,true,Math.PI*.72,Math.PI*.56),new THREE.MeshStandardMaterial({color:0xf6f0e2,side:THREE.DoubleSide}));top.position.set(0,.43,.32);G.add(top);
 for(let i=0;i<13;i++){const a=Math.PI*.72+Math.PI*.56*i/12;cy(G,.014,.014,.2,6,0xf6f0e2,Math.sin(a)*.6,.29,.32+Math.cos(a)*.6);win(G,Math.sin(a)*.625,.18,.32+Math.cos(a)*.625)}
 bx(G,.36,.36,.24,W,-.1,.26,-.38);cy(G,.11,.12,.1,12,W,-.1,.49,-.38);const dm=new THREE.Mesh(new THREE.SphereGeometry(.12,14,8,0,6.283,0,1.5708),M(R));dm.scale.y=1.3;dm.position.set(-.1,.54,-.38);G.add(dm);cn(G,.015,.1,6,0xd9b24a,-.1,.75,-.38);
 const H=new THREE.Group();H.position.set(.05,.08,.12);G.add(H);bx(H,.14,.08,.08,0xb8b0a0,0,.04,0);const D=0x3a4a40;bx(H,.04,.04,.1,D,0,.12,0);const nk=bx(H,.025,.06,.025,D,0,.17,.05);nk.rotation.x=-.9;Qfig(H,0,.13,-.01,D,.6)},
'國家歌劇院':G=>{// 國家歌劇院：新文藝復興，正面兩層拱廊（五拱敞廊）、陡峭綠色銅屋頂、屋頂兩側青銅騎馬像、後方舞台塔
 const W=0xe6d8b8,R=0x5f8a7a;bx(G,.8,.4,.62,W,0,.28,-.04);bx(G,.82,.03,.64,0xf4ead6,0,.49,-.04);const rf=Qhip(G,.8,.62,.18,R,0,.5,-.04);
 bx(G,.5,.42,.16,W,0,.29,.32);for(let i=0;i<5;i++){const x=-.2+i*.1;[.15,.33].forEach((y,j)=>{const a=new THREE.Mesh(new THREE.CircleGeometry(.035,10,0,Math.PI),M(j?0x5a4a3a:0x2a2420));a.position.set(x,y+.04,.401);G.add(a);bx(G,.07,.08,.01,j?0x5a4a3a:0x2a2420,x,y,.401)})}bx(G,.52,.03,.18,0xf4ead6,0,.515,.32);
 [-.22,.22].forEach(x=>{const H=new THREE.Group();H.position.set(x,.53,.32);G.add(H);const D=0x3a5a4a;bx(H,.025,.025,.08,D,0,.03,0);Qfig(H,0,.03,0,D,.5);[-1,1].forEach(s=>{const w=bx(H,.04,.004,.02,D,s*.025,.06,-.02);w.rotation.z=s*.6})});
 bx(G,.5,.24,.3,W,0,.62,-.2);pgb(G,.52,.32,.14,R,0,.74,-.2);pwin(G,-.34,-.34,1,.28,.27,0);pwin(G,.34,.34,1,.28,.27,0)},
'卡爾教堂':G=>{// 卡爾教堂：巨大橢圓綠色圓頂、希臘神殿式門廊、兩側刻有浮雕的凱旋柱、左右鐘樓亭，前方水池
 const W=0xf2ead6,R=0x5f9a7a;bx(G,.7,.28,.32,W,0,.22,-.12);cy(G,.2,.21,.22,16,W,0,.47,-.14);for(let k=0;k<8;k++){const a=k/8*6.283;win(G,Math.sin(a)*.205,.47,-.14+Math.cos(a)*.205)}const dm=new THREE.Mesh(new THREE.SphereGeometry(.21,16,10,0,6.283,0,1.5708),M(R));dm.scale.y=1.5;dm.position.set(0,.58,-.14);G.add(dm);cy(G,.04,.045,.1,8,W,0,.92,-.14);DM(G,.045,R,0,.97,-.14);bx(G,.006,.05,.006,0xd9b24a,0,1.04,-.14);
 for(let i=0;i<6;i++)cy(G,.016,.018,.22,8,0xfff8ea,-.12+i*.048,.19,.08);const s=new THREE.Shape();s.moveTo(-.15,0);s.lineTo(.15,0);s.lineTo(0,.08);s.lineTo(-.15,0);const pm=new THREE.Mesh(new THREE.ExtrudeGeometry(s,{depth:.06,bevelEnabled:false}),M(W));pm.position.set(0,.3,.04);G.add(pm);bx(G,.32,.03,.08,W,0,.31,.07);
 const sp=ptx('karlcol',32,128,(x,w,h)=>{x.fillStyle='#f2ead6';x.fillRect(0,0,w,h);x.strokeStyle='#b8a888';x.lineWidth=3;for(let i=-4;i<16;i++){x.beginPath();x.moveTo(0,i*10);x.lineTo(w,i*10+10);x.stroke()}});[-.27,.27].forEach(x=>{const c=new THREE.Mesh(new THREE.CylinderGeometry(.04,.045,.6,12),new THREE.MeshStandardMaterial({map:sp}));c.position.set(x,.38,.08);G.add(c);cy(G,.05,.05,.03,10,W,x,.69,.08);cn(G,.025,.06,8,0xd9b24a,x,.74,.08)});
 [-.42,.42].forEach(x=>{Qsq(G,.12,.36,W,x,-.12);const r=new THREE.Mesh(new THREE.SphereGeometry(.07,10,6,0,6.283,0,1.5708),M(R));r.scale.y=.8;r.position.set(x,.44,-.12);G.add(r)});
 const pool=new THREE.Mesh(new THREE.BoxGeometry(.7,.012,.18),new THREE.MeshStandardMaterial({color:0x7ab8d8,roughness:.1,metalness:.2}));pool.position.set(0,.092,.34);G.add(pool);bx(G,.76,.01,.24,0xd8d0c0,0,.086,.34)},
'百水公寓':G=>{// 百水公寓：彩色拼貼立面、不規則窗戶、金色洋蔥頂與屋頂上的樹
 const t=ptx('hundert',128,128,(x,w,h)=>{const cs=['#e8574a','#f2c230','#3f7fc0','#f4f0e6','#6bab5c','#e88aa0','#c8a080'];for(let r=0;r<6;r++)for(let c=0;c<4;c++){x.fillStyle=cs[(r*3+c*5)%cs.length];x.fillRect(c*32+((r%2)*6-3),r*22,34,22)}x.strokeStyle='#2a2a2a';x.lineWidth=2;for(let i=0;i<5;i++){x.beginPath();x.moveTo(0,i*26+10);x.bezierCurveTo(40,i*26,80,i*26+20,w,i*26+8);x.stroke()}for(let i=0;i<20;i++){x.fillStyle=['#2a3a4a','#ffe6a0'][i%2];x.fillRect(6+(i*29)%110,6+(i*41)%110,10,12)}});
 const tm=new THREE.MeshStandardMaterial({map:t,roughness:.7});[[-.2,.44,.34],[.14,.56,.32],[.36,.38,.28]].forEach(([x,h,d],i)=>{const b=new THREE.Mesh(new THREE.BoxGeometry(.3,h,d),[tm,tm,M(0x6aa456),M(0x6aa456),tm,tm]);b.position.set(x,.08+h/2,-.02+i*.02);G.add(b);Qtree(G,x+.05,-.02,.7);if(i===1)Qtree(G,x-.08,.05,.6)});
 [[.14,.64],[-.2,.52]].forEach(([x,y])=>{cy(G,.03,.035,.05,8,0xf4f0e6,x,y+.025,.1);Qonion(G,.045,0xe8b830,x,y+.05,.1)})},
'市政廳廣場':G=>{// 維也納市政廳：新哥德式立面、98 公尺中央塔（頂端「市政廳人」騎士像）、兩側四座小塔、前方公園
 const W=0xe0d6c0,DK=0x5a5a58;bx(G,1.0,.32,.34,W,0,.24,-.12);pgb(G,1.02,.36,.14,DK,0,.4,-.12);for(let i=0;i<9;i++){const x=-.44+i*.11;win(G,x,.22,.051);win(G,x,.34,.051);cn(G,.015,.06,4,W,x,.43,.05)}
 for(let i=0;i<7;i++){const a=new THREE.Mesh(new THREE.CircleGeometry(.035,8,0,Math.PI),M(0x3a3430));a.position.set(-.3+i*.1,.12,.052);G.add(a)}
 Qsq(G,.16,.76,W,0,-.04);for(let k=0;k<3;k++)bx(G,.17,.015,.17,0xc8bca0,0,.32+k*.18,-.04);cy(G,.06,.07,.14,8,W,0,.91,-.04);cn(G,.07,.26,8,DK,0,1.11,-.04);Qfig(G,0,1.24,-.04,0x3a4a40,.9);const ck=new THREE.Mesh(new THREE.CircleGeometry(.04,14),M(0xffffff));ck.position.set(0,.7,.041);G.add(ck);
 [[-.3,.5],[-.44,.42],[.3,.5],[.44,.42]].forEach(([x,h])=>{Qsq(G,.08,h,W,x,-.04);cn(G,.05,.16,4,DK,x,.08+h+.08,-.04,Math.PI/4)});
 cy(G,.46,.48,.015,20,0x6aa456,0,.086,.34).scale.z=.4;[-.36,-.12,.12,.36].forEach(x=>Qtree(G,x,.36,.9))}
});
const CITY3D={p:PRG3D,v:C4.v,b:C4.b,k:C4.k,c:C4.c};
// 車輛實際行駛軌跡（含轉彎曲線與靠右車道）取樣成點雲，供建築物擺放時避讓
const VCL={};
function vehCloud(id){if(VCL[id])return VCL[id];const L=LAY[id];if(!L)return null;const pp=L.pp,LO=L.road?L.road.asphalt/4:(id==='v'&&typeof PF==='function'&&PF('v')&&PF('v').roadSpec?PF('v').roadSpec.asphalt/4:(typeof S2RDS!=='undefined'?S2RDS.asphalt/4:.11)),G=new Map(),C=.3,key=(x,z)=>Math.floor(x/C)+','+Math.floor(z/C);
 const tn=(u,v)=>{const d=Math.hypot(v[0]-u[0],v[1]-u[1])||1;return[(v[0]-u[0])/d,(v[1]-u[1])/d]};
 const add=(x,z)=>{const k=key(x,z);let a=G.get(k);if(!a)G.set(k,a=[]);a.push(x,z)};
 L.adj.forEach((nb,a)=>nb.forEach(b=>{const prevs=L.adj[a].length?L.adj[a]:[-1],nexts=L.adj[b].length?L.adj[b]:[a];prevs.forEach(pv=>nexts.forEach(nx=>{const A=pp[a],B=pp[b],Cn=pp[nx],P0=pv>=0?pp[pv]:null,l=Math.hypot(B[0]-A[0],B[1]-A[1])||1,t0=P0&&pv!==b?tn(P0,B):tn(A,B),t1=tn(A,Cn),k=Math.min(l*.55,.32);
  const n=Math.max(4,Math.ceil(l/.08));for(let i=0;i<=n;i++){const t=i/n,t2=t*t,t3=t2*t,x=(2*t3-3*t2+1)*A[0]+(t3-2*t2+t)*k*t0[0]+(-2*t3+3*t2)*B[0]+(t3-t2)*k*t1[0],z=(2*t3-3*t2+1)*A[1]+(t3-2*t2+t)*k*t0[1]+(-2*t3+3*t2)*B[1]+(t3-t2)*k*t1[1],dx=(6*t2-6*t)*A[0]+(3*t2-4*t+1)*k*t0[0]+(-6*t2+6*t)*B[0]+(3*t2-2*t)*k*t1[0],dz=(6*t2-6*t)*A[1]+(3*t2-4*t+1)*k*t0[1]+(-6*t2+6*t)*B[1]+(3*t2-2*t)*k*t1[1],h=Math.atan2(dx,dz),cx=x-Math.cos(h)*LO,cz=z+Math.sin(h)*LO,sh=Math.sin(h),ch=Math.cos(h);for(let b=-.31*VSC;b<=.31*VSC+.001;b+=.12)add(cx+sh*b,cz+ch*b)/* 連長電車的剛體車身一起取樣：轉彎時車頭車尾會甩出曲線外 */}}))}));
 return VCL[id]={G,C,key}}
function vehClear(id,x,z,r){const V=vehCloud(id);if(!V)return true;const c0=Math.floor((x-r)/V.C),c1=Math.floor((x+r)/V.C),d0=Math.floor((z-r)/V.C),d1=Math.floor((z+r)/V.C),r2=r*r;for(let i=c0;i<=c1;i++)for(let j=d0;j<=d1;j++){const a=V.G.get(i+','+j);if(!a)continue;for(let q=0;q<a.length;q+=2){const dx=a[q]-x,dz=a[q+1]-z;if(dx*dx+dz*dz<r2)return false}}return true}
// 景點模型依周圍淨空自動縮小：整個模型的地面投影都不能壓到車道或河面
function fitFoot(o,id,cx,cz){const L=LAY[id],rv=RVP[id];if(!L||!rv)return 1;const RW=(L.road?L.road.asphalt/2+(L.road.sidewalk||0):.325)+.055;/* 連人行道與外側的紅綠燈一起避開 */
 const sd=(x,z,a,b)=>{const dx=b[0]-a[0],dz=b[1]-a[1],t=Math.max(0,Math.min(1,((x-a[0])*dx+(z-a[1])*dz)/(dx*dx+dz*dz||1)));return Math.hypot(x-a[0]-dx*t,z-a[1]-dz*t)};
 const ok=(x,z)=>{if(!window.NOVC&&!vehClear(id,x,z,.125))return false;for(const e of L.E)if(sd(x,z,L.pp[e[0]],L.pp[e[1]])<RW)return false;for(let i=0;i<rv.length-1;i++)if(sd(x,z,[rv[i].x,rv[i].z],[rv[i+1].x,rv[i+1].z])<.3)return false;return true};
 const p0=o.parent;if(p0)p0.remove(o);const px=o.position.x,pz=o.position.z;o.updateMatrixWorld(true);const bb=new THREE.Box3().setFromObject(o);if(p0)p0.add(o);if(bb.isEmpty())return 1;
 const pts=[];for(const fx of [0,.25,.5,.75,1])for(const fz of [0,.25,.5,.75,1])pts.push([bb.min.x+(bb.max.x-bb.min.x)*fx-px,bb.min.z+(bb.max.z-bb.min.z)*fz-pz]);
 for(let s=1;s>=.42;s-=.04){if(pts.every(q=>ok(cx+q[0]*s,cz+q[1]*s))){if(s<1)o.scale.multiplyScalar(s);return s}}o.scale.multiplyScalar(.42);return .42}
function model(p,i,c){const G=new THREE.Group(),t=p[1],v=i%4;if(brDup(p))return G;cy(G,.44,.48,.08,12,0xe8d3a0,0,.04,0);const C3=typeof CITY3D!=='undefined'&&CITY3D[c.id];if(C3&&C3[p[2]]){C3[p[2]](G,c);if(t==='r'){cy(G,.016,.016,.62,5,0x5a3a22,.44,.39,-.2);const m=new THREE.Mesh(new THREE.PlaneGeometry(.3,.3),emojiMat(p[3]));m.position.set(.44,.82,-.2);G.add(m);signs.push(m)}else lab(G,p);G.position.y=-.9;G.scale.setScalar(MSC);return G}if(t==='w'){S2kiosk(G,1,0,0).position.y=.08;G.position.y=-.9;G.scale.setScalar(.9);return G}
 if(t==='r'){cy(G,.03,.03,.5,5,0x8a5a35,0,.3,0);const m=new THREE.Mesh(new THREE.PlaneGeometry(1,1),emojiMat(p[3]));m.position.y=.85;G.add(m);signs.push(m);G.position.y=-.9;G.scale.setScalar(.9);return G}
 {const pfG=typeof PFlandmark==='function'?PFlandmark(c,p,i):null;if(pfG)return pfG}const ik=!LMK[p[2]]&&icoOf(p);if(ik){const im=IMG[ik],w=ik==='rest'?1.05:ik==='church'?.95:1.5,h=w*im.h/im.w,m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({map:TEX[ik],transparent:true,alphaTest:.06,side:THREE.DoubleSide}));m.position.y=.1+h/2;G.add(m);signs.push(m);lab(G,p);G.position.y=-.9;G.scale.setScalar(.9);return G}
 if(t==='s'&&LMK[p[2]]){LMK[p[2]](G,c);lab(G,p);G.position.y=-.9;G.scale.setScalar(MSC);return G}
 if(t==='r'){bx(G,.7,.4,.5,0xf3e3bd,0,.28,0);bx(G,.82,.06,.62,[0xe8574a,0x3fb5a8,0x2f6f9f,0xc8553d][v],0,.52,0);win(G,-.2,.28,.26);win(G,.2,.28,.26);
  const dm=M(0xfff8ea);dm.side=THREE.DoubleSide;const bw=new THREE.Mesh(new THREE.SphereGeometry(.27,16,8,0,6.283,1.5708,1.5708),dm);bw.position.y=.88;G.add(bw);
  cy(G,.25,.25,.03,16,[0xc8803a,0xe9c26a,0xd9704a,0xf0e0b0][v],0,.84,0);for(let k=0;k<4;k++)bx(G,.05,.03,.05,[0x6bab5c,0xf8f0d8,0xe8574a,0x6bab5c][k],Math.cos(k*1.6)*.12,.87,Math.sin(k*1.6)*.12);
  }
 else if(t==='m'){bx(G,.78,.38,.46,0xf4ead2,0,.27,0);cn(G,.6,.3,4,[c.col,0x4f8fb5,0x6a7f9a,0xc8553d][v],0,.62,0,Math.PI/4).scale.z=.65;for(let k=0;k<4;k++)cy(G,.035,.035,.38,6,0xfff8ea,-.27+k*.18,.27,.27);bx(G,.8,.05,.2,0xd9c7a0,0,.1,.3)}
 else if(t==='x'){bx(G,.7,.3,.42,0xf3e3bd,0,.23,0);bx(G,.82,.05,.54,0x3fb5a8,0,.43,0);const tc=/地鐵/.test(p[2])?0x2f7fd0:/電車/.test(p[2])?0xe8574a:0x3fa56a;bx(G,.62,.2,.17,tc,0,.2,.34);bx(G,.5,.06,.18,0xfff0b8,0,.24,.34);bx(G,.1,.2,.17,tc,.33,.2,.34);sgn(G,p[2],'#1f6f8a',.9)}
 else{const wc=[0xf0e0c0,0xe8d6b0,0xd9c7a0,0xf4e8d0][v],rc=[c.col,0x4f8fb5,0x6a7f9a,0xc8553d][v];
  if(v===0){bx(G,.5,.5,.4,wc,-.08,.33,0);cn(G,.4,.28,4,rc,-.08,.72,0,Math.PI/4);bx(G,.2,.9,.2,wc,.2,.53,0);cn(G,.17,.45,4,rc,.2,1.2,0,Math.PI/4);win(G,-.08,.4,.21);win(G,.2,.7,.11)}
  else if(v===1){cy(G,.2,.24,1,10,wc,0,.55,0);cy(G,.26,.26,.07,10,rc,0,1.05,0);cn(G,.3,.5,10,rc,0,1.33,0);win(G,0,.5,.24);win(G,0,.8,.2)}
  else if(v===2){bx(G,.5,.5,.22,wc,0,.33,0);[-.28,.28].forEach(x=>{cy(G,.15,.17,.8,8,wc,x,.48,0);cn(G,.2,.32,8,rc,x,1.04,0)});bx(G,.18,.26,.23,0x6a4a32,0,.21,0);win(G,-.28,.6,.17);win(G,.28,.6,.17)}
  else{bx(G,.72,.4,.5,wc,0,.28,0);cy(G,.26,.26,.2,12,wc,0,.58,0);const dm=new THREE.Mesh(new THREE.SphereGeometry(.28,14,8,0,6.283,0,1.5708),M(rc));dm.position.y=.68;G.add(dm);cn(G,.04,.2,6,0xf2b632,0,1.05,0);win(G,-.2,.3,.26);win(G,.2,.3,.26)}}
lab(G,p);
 G.position.y=-.9;G.scale.setScalar(.82);return G}

// ==================== 照實景模型（中歐旅遊島/models，57 件之中的地標、建築、餐廳）：取代島上的舊模型 ====================
// 位置、佔地和舊模型相同（道路、河岸、碰撞不變）；高度照實景比例；顏色、貼圖照模型檔原樣，不經島上改色；近看用細節版、遠看用簡化版
const EUREAL=(()=>{try{if(window.EU&&EU.init){EU.init(THREE);return true}}catch(e){}return false})();
function EUmatch(p,c){if(!EUREAL)return null;return EU.list.find(m=>m.key===p[2]&&m.city===c.id&&/^(spot|bldg|rest)$/.test(m.cat))||null}
/* 減少繪製次數：同一件模型裡，沒有貼圖、其他參數都相同、只差顏色的零件，合成一個網格，顏色改存在每個頂點（數值照原材質顏色，畫出來的顏色不變） */
function EUmerge(g){const grp=new Map();g.children.slice().forEach(o=>{if(!o.isMesh||o.isInstancedMesh||o.userData.keep)return;const t=o.material;if(Array.isArray(t)||!t||t.map||t.transparent||t.vertexColors||!t.isMeshStandardMaterial)return;
  const k=[t.roughness,t.metalness,t.side,t.emissive.getHex(),t.emissiveIntensity,t.flatShading?1:0,t.opacity,t.alphaTest,t.depthWrite?1:0,t.polygonOffset?1:0,o.castShadow?1:0,o.receiveShadow?1:0,o.renderOrder].join('|');if(!grp.has(k))grp.set(k,[]);grp.get(k).push(o)});
 grp.forEach(L=>{if(L.length<2)return;let n=0;L.forEach(o=>n+=o.geometry.attributes.position.count);const P=new Float32Array(n*3),N=new Float32Array(n*3),U=new Float32Array(n*2),C=new Float32Array(n*3),src=[];let q=0;
  L.forEach(o=>{const ge=o.geometry.index?o.geometry.toNonIndexed():o.geometry,c=ge.attributes.position.count,cl=o.material.color;P.set(ge.attributes.position.array,q*3);N.set(ge.attributes.normal.array,q*3);if(ge.attributes.uv)U.set(ge.attributes.uv.array,q*2);for(let i=0;i<c;i++){C[(q+i)*3]=cl.r;C[(q+i)*3+1]=cl.g;C[(q+i)*3+2]=cl.b}src.push({start:q/3,count:c/3,hex:cl.getHexString()});q+=c;o.parent.remove(o);if(ge!==o.geometry)ge.dispose();o.geometry.dispose()});
  const bg=new THREE.BufferGeometry();bg.setAttribute('position',new THREE.BufferAttribute(P,3));bg.setAttribute('normal',new THREE.BufferAttribute(N,3));bg.setAttribute('uv',new THREE.BufferAttribute(U,2));bg.setAttribute('color',new THREE.BufferAttribute(C,3));bg.computeBoundingSphere();
  const mt=L[0].material.clone();mt.color.setRGB(1,1,1);mt.vertexColors=true;const me=new THREE.Mesh(bg,mt);me.castShadow=L[0].castShadow;me.receiveShadow=L[0].receiveShadow;me.renderOrder=L[0].renderOrder;me.userData.euSrc=src;/* 每段三角形原本的材質顏色（給檢查用） */g.add(me)})}
function EUbuild(m,hi){const g=new THREE.Group();m.build(g,hi);EU.bake(g);g.traverse(o=>{if(o.isMesh)(Array.isArray(o.material)?o.material:[o.material]).forEach(t=>{if(t&&t.transparent&&!t.map){t.transparent=false;t.depthWrite=true;t.opacity=1}})});EUmerge(g);g.traverse(o=>{if(o.isMesh){o.castShadow=o.receiveShadow=true;o.userData.euReal=1;(Array.isArray(o.material)?o.material:[o.material]).forEach(t=>{if(!t)return;if(t.transparent&&!t.map){t.transparent=false;t.depthWrite=true}if(!t.transparent){t.opacity=253/255;EUlit(t)}})}});return g}/* 不透明度 254/255：只當水彩後製的記號（照原色輸出），畫面上仍是不透明 */
const EUSTAT={hit:[],miss:[]};const EUK={value:1};/* 島上光比展示頁強時，模型的受光照比例調回展示頁（只調暗、不調亮），材質顏色不動 */
function EUlit(t){if(t.userData.euLit)return;t.userData.euLit=1;t.onBeforeCompile=s=>{s.uniforms.uEUk=EUK;s.fragmentShader='uniform float uEUk;\n'+s.fragmentShader.replace('gl_FragColor = vec4( outgoingLight, diffuseColor.a );','{vec3 eY=vec3(.299,.587,.114);float eL=dot(outgoingLight,eY),eA=max(dot(diffuseColor.rgb,eY),.004);/* 保留模型本身色相：亮度取光照，顏色取模型原色 */vec3 eO=mix(outgoingLight,diffuseColor.rgb*(eL/eA),.85);gl_FragColor = vec4( eO*uEUk, diffuseColor.a );}')}}
function EUkUpd(){const a=typeof hl!=='undefined'?hl.intensity:1,b=typeof dl!=='undefined'?dl.intensity:1;EUK.value=Math.min(1,(.72+.85)/Math.max(.01,a+b))}const EULOD=[];const EUV=new THREE.Vector3();let EUt=0;
function EUnear(){const n=performance.now();if(n-EUt<500)return;EUt=n;EULOD.forEach(L=>{if(L.userData.hi)return;L.getWorldPosition(EUV);if(EUV.distanceTo(cam.position)>5.5)return;const hi=EUbuild(L.userData.eu,true);L.levels.length=0;const lo=L.children[0];L.remove(lo);L.addLevel(hi,0);L.addLevel(lo,4.5);L.userData.hi=1})}/* 鏡頭 9 以內第一次靠近時建立細節版（鏡頭 7 以內顯示） */
function EUswap(G,p,c){const m=EUmatch(p,c);if(!m)return G;const sg=new Set(signs),keep=[],old=[];G.children.forEach((ch,j)=>{if(sg.has(ch)||j===0&&ch.isMesh&&ch.geometry.type==='CylinderGeometry')keep.push(ch);else old.push(ch)});/* 保留：底座圓盤、名稱看板 */
 const bb=new THREE.Box3(),tmp=new THREE.Group();old.forEach(o=>{G.remove(o);tmp.add(o)});tmp.updateMatrixWorld(true);old.forEach(o=>bb.expandByObject(o));if(bb.isEmpty()){old.forEach(o=>G.add(o));return G}
 const lo=EUbuild(m,false);lo.updateMatrixWorld(true);const eb=new THREE.Box3().setFromObject(lo),es=eb.getSize(new THREE.Vector3()),os=bb.getSize(new THREE.Vector3());
 let s=Math.min(os.x/Math.max(es.x,1e-3),os.z/Math.max(es.z,1e-3))*.92;/* 兩個方向都不超出舊模型的外框（再內縮 8%），不壓路、不碰旁邊的東西 */if(es.y*s>os.y*1.6)s=os.y*1.6/es.y;/* 佔地和舊模型一樣大；太高的（例如教堂尖塔）以舊模型高度 1.6 倍為上限 */
 const L=new THREE.LOD();L.addLevel(lo,0);L.userData.eu=m;EULOD.push(L);/* 細節版等鏡頭靠近才建立（見 EUnear），全景時只用簡化版 */const W=new THREE.Group();W.add(L);W.scale.setScalar(s);const cx=(bb.min.x+bb.max.x)/2,cz=(bb.min.z+bb.max.z)/2;W.position.set(cx-(eb.min.x+eb.max.x)/2*s,.08-eb.min.y*s,cz-(eb.min.z+eb.max.z)/2*s);W.userData.euModel=m.id;W.name='EU_'+m.id;G.add(W);
 keep.forEach(k=>{if(sg.has(k))k.position.y=.08+es.y*s+.28});old.forEach(o=>o.traverse(q=>{if(q.geometry&&q.geometry.dispose)q.geometry.dispose()}));EUSTAT.hit.push(m.id);return G}
const EUQ=[];const EUmodel0=model;model=function(p,i,c){const G=EUmodel0(p,i,c);if(EUmatch(p,c))EUQ.push({G,p,c});return G};/* 先用舊模型完成擺放（位置、範圍和修改前完全相同），整座島擺好後才換成實景模型（見 EUswapAll） */
function EUswapAll(){EUQ.forEach(q=>{try{EUswap(q.G,q.p,q.c)}catch(e){console.warn('[實景模型]',q.p[2],e)}});EUQ.length=0}
const DM=(G,r,col,x,y,z)=>{const d=new THREE.Mesh(new THREE.SphereGeometry(r,14,8,0,6.283,0,1.5708),M(col));d.position.set(x,y,z);d.castShadow=true;G.add(d);return d};
const LMK={
// 布拉格國立歌劇院（Státní opera，1888，Fellner & Helmer）：新文藝復興立面——粗石底層三拱入口、二樓六柱敞廊、三角山牆浮雕、
// 山牆頂上酒神與塔利亞雕像群、兩側飛馬雕像、四坡石板屋頂與後方舞台塔；面朝 +z
'布拉格國立歌劇院':G=>{const CR=0xeadfc6,RU=0xd2c19c,WH=0xf8f3e6,RF=0x56656a,ST=0xb8ab8c,DK=0x3a2f28,GD=0xc9a44a;
 bx(G,1.2,.16,.72,RU,0,.16,0);for(let i=0;i<5;i++)bx(G,1.205,.006,.725,0xc0ae86,0,.1+i*.03,0);
 bx(G,1.16,.2,.68,CR,0,.34,0);bx(G,1.22,.03,.74,WH,0,.455,0);bx(G,1.2,.012,.72,WH,0,.245,0);
 [-1,1].forEach(s=>{bx(G,.22,.38,.07,CR,s*.49,.27,.36);bx(G,.24,.03,.09,WH,s*.49,.455,.36);[-.08,.08].forEach(o=>bx(G,.018,.2,.012,WH,s*.49+o,.345,.4));win(G,s*.49,.34,.401);bx(G,.08,.09,.01,DK,s*.49,.16,.401);
  [.31,.21].forEach(x=>{win(G,s*x,.34,.345);bx(G,.06,.08,.01,DK,s*x,.16,.361)});bx(G,.2,.035,.02,WH,s*.49,.495,.37);for(let k=-2;k<=2;k++)bx(G,.012,.03,.012,WH,s*.49+k*.04,.49,.375)});
 bx(G,.6,.16,.18,RU,0,.16,.43);[-.17,0,.17].forEach(x=>{bx(G,.1,.09,.012,DK,x,.13,.525);const a=new THREE.Mesh(new THREE.CircleGeometry(.05,12,0,Math.PI),M(DK));a.position.set(x,.175,.532);G.add(a)});
 bx(G,.64,.025,.2,WH,0,.252,.43);for(let k=-6;k<=6;k++)bx(G,.012,.035,.012,WH,k*.048,.282,.525);bx(G,.62,.01,.014,WH,0,.3,.525);
 bx(G,.52,.18,.02,CR,0,.345,.36);[-.12,0,.12].forEach(x=>win(G,x,.34,.372));
 [-.25,-.15,-.05,.05,.15,.25].forEach(x=>{cy(G,.017,.02,.18,10,WH,x,.355,.5);bx(G,.045,.015,.045,WH,x,.44,.5);bx(G,.045,.012,.045,WH,x,.27,.5)});
 bx(G,.64,.045,.2,WH,0,.468,.43);bx(G,.6,.012,.004,GD,0,.468,.531);
 const sh=new THREE.Shape();sh.moveTo(-.33,0);sh.lineTo(.33,0);sh.lineTo(0,.15);sh.lineTo(-.33,0);const pg=new THREE.ExtrudeGeometry(sh,{depth:.19,bevelEnabled:false});pg.translate(0,0,-.095);const pd=new THREE.Mesh(pg,M(WH));pd.position.set(0,.49,.43);pd.castShadow=true;G.add(pd);
 const ty=new THREE.Shape();ty.moveTo(-.26,0);ty.lineTo(.26,0);ty.lineTo(0,.11);ty.lineTo(-.26,0);const tm=new THREE.Mesh(new THREE.ShapeGeometry(ty),M(GD));tm.position.set(0,.505,.527);G.add(tm);
 // 山牆浮雕（奧菲斯與里拉琴，金色）
 const ly=new THREE.Mesh(new THREE.TorusGeometry(.022,.005,5,12,Math.PI),M(0xe8c868));ly.position.set(0,.53,.53);G.add(ly);[-.1,.1].forEach(x=>{cy(G,.008,.01,.045,6,0xe8c868,x,.53,.53)});
 // 屋頂：四坡石板屋頂＋後方舞台塔
 const rf=cn(G,.62,.24,4,RF,0,.59,-.02,Math.PI/4);rf.scale.set(1.32,1,.8);bx(G,.62,.24,.3,CR,0,.58,-.2);bx(G,.66,.025,.34,WH,0,.705,-.2);const r2=cn(G,.3,.12,4,RF,0,.775,-.2,Math.PI/4);r2.scale.set(1.45,1,.75);
 // 雕像：山牆頂酒神與塔利亞、山牆兩端飛馬
 const fig=(x,y,z,ry,c)=>{const S=new THREE.Group();S.position.set(x,y,z);S.rotation.y=ry;G.add(S);cy(S,.012,.022,.07,7,c,0,.035,0);const hh=new THREE.Mesh(new THREE.SphereGeometry(.014,8,6),M(c));hh.position.y=.083;S.add(hh);const ar=bx(S,.006,.045,.006,c,.016,.075,.008);ar.rotation.z=-.7;return S};
 bx(G,.14,.02,.06,ST,0,.645,.43);fig(-.03,.655,.43,0,ST);const th=fig(.03,.655,.43,0,ST);bx(th,.004,.004,.03,GD,.026,.1,.02);
 const peg=(x,s)=>{const P=new THREE.Group();P.position.set(x,.515,.43);P.rotation.y=s>0?-Math.PI/2:Math.PI/2;G.add(P);bx(P,.03,.02,.06,ST,0,.01,0);bx(P,.026,.03,.06,ST,0,.035,0);const nk=bx(P,.016,.04,.016,ST,0,.065,.025);nk.rotation.x=.5;bx(P,.016,.016,.03,ST,0,.087,.04);
  [-1,1].forEach(w=>{const wg=bx(P,.05,.004,.04,ST,w*.028,.06,-.005);wg.rotation.z=w*.7});[-1,1].forEach(w=>[-1,1].forEach(f=>bx(P,.006,.03,.006,ST,w*.009,.035,f*.022)))};
 peg(-.31,-1);peg(.31,1);
 [-.56,.56].forEach(x=>[-.3,.3].forEach(z=>{bx(G,.03,.04,.03,WH,x,.49,z);fig(x,.51,z,0,ST).scale.setScalar(.7)}))},
'國會大廈':G=>{bx(G,1.3,.3,.4,0xe9e1cf,0,.25,0);bx(G,.5,.34,.5,0xe9e1cf,0,.28,0);cy(G,.22,.26,.35,12,0xf0e8d6,0,.62,0);DM(G,.24,0xb5473a,0,.8,0);cn(G,.05,.3,6,0xd9c7a0,0,1.15,0);[-.6,-.4,.4,.6].forEach(x=>{cy(G,.04,.05,.34,6,0xe9e1cf,x,.55,.12);cn(G,.05,.18,6,0xb5473a,x,.8,.12)});[-.3,.3].forEach(x=>cn(G,.08,.3,6,0x6a7f9a,x,.62,0))},
'布拉格城堡':G=>{bx(G,1.2,.3,.35,0xf0e0b0,0,.25,-.12);bx(G,.45,.5,.4,0xe6dcc4,.1,.4,.12);[-.1,.1].forEach(x=>{bx(G,.13,.9,.13,0xdcd2bb,x+.1,.65,.35);cn(G,.12,.45,4,0x5f7a6a,x+.1,1.35,.35,Math.PI/4)});cn(G,.3,.25,4,0x6a7f9a,.1,.78,.12,Math.PI/4)},
'舊城廣場與天文鐘':G=>{bx(G,.4,1.1,.4,0xe6dcc4,0,.6,0);cn(G,.3,.5,4,0x5f7a6a,0,1.4,0,Math.PI/4);cy(G,.14,.14,.04,20,0x1f3a6a,0,.95,.21).rotation.x=Math.PI/2;cy(G,.17,.17,.03,20,0xd9b24a,0,.95,.2).rotation.x=Math.PI/2;bx(G,.25,.5,.25,0xd9c7a0,-.35,.35,0);cn(G,.2,.4,4,0x6a3a3a,-.35,.8,0,Math.PI/4)},
'漁夫堡':G=>{bx(G,1.1,.12,.35,0xf4efe3,0,.14,0);[-.42,-.14,.14,.42].forEach((x,i)=>{cy(G,.11,.12,.5,8,0xf4efe3,x,.4+(i%3?0:.12),0);cn(G,.14,.25,8,0x7aa090,x,.78+(i%3?0:.12),0)});cy(G,.2,.2,.7,10,0xf4efe3,0,.5,-.2);cn(G,.25,.3,10,0x7aa090,0,1,-.2)},
'查理大橋':G=>{bx(G,1.4,.1,.3,0xc9b999,0,.35,0);[-.5,-.17,.17,.5].forEach(x=>bx(G,.1,.3,.3,0xbfae8a,x,.17,0));[-.65,.65].forEach(x=>{bx(G,.2,.7,.3,0xbfae8a,x,.5,0);cn(G,.2,.3,4,0x5a5a5a,x,1,0,Math.PI/4)});for(let i=0;i<5;i++)bx(G,.04,.12,.04,0x333333,-.5+i*.25,.46,.14)},
'鏈橋':G=>{bx(G,1.4,.06,.22,0xcfd6dd,0,.3,0);[-.45,.45].forEach(x=>{bx(G,.14,.8,.2,0xd9d2c0,x,.5,0);cn(G,.1,.15,4,0xb5473a,x,1,0,Math.PI/4)});for(let i=0;i<9;i++){const h=.35+Math.sin(i/8*Math.PI)*.35;bx(G,.015,h,.015,0x888888,-.45+i*.1,.3+h/2,.1)}},
'聖伊什特萬大教堂':G=>{bx(G,.7,.4,.6,0xe6dcc4,0,.28,0);cy(G,.26,.28,.3,14,0xe6dcc4,0,.65,0);DM(G,.28,0x5f8a7a,0,.8,0);cn(G,.04,.2,6,0xd9b24a,0,1.15,0);[-.28,.28].forEach(x=>{bx(G,.14,.65,.14,0xe6dcc4,x,.5,.3);cn(G,.12,.2,6,0x5f8a7a,x,.95,.3)})},
'馬加什教堂':G=>{bx(G,.6,.4,.4,0xe9dfc8,0,.28,0);cn(G,.5,.3,4,0xc8553d,0,.6,0,Math.PI/4).scale.set(1.1,1,.7);bx(G,.2,.9,.2,0xe9dfc8,.3,.55,.1);cn(G,.17,.4,4,0xc8553d,.3,1.2,.1,Math.PI/4)},
'美泉宮':G=>{bx(G,1.4,.35,.35,0xf3d36b,0,.27,0);bx(G,.5,.45,.4,0xf3d36b,0,.33,.05);cn(G,.5,.2,4,0x6a5a4a,0,.7,.05,Math.PI/4).scale.z=.7;for(let i=0;i<8;i++)win(G,-.6+i*.17,.3,.18)},
'聖史蒂芬大教堂':G=>{bx(G,.7,.35,.35,0xcfc7b4,0,.25,0);cn(G,.45,.3,4,0x4a7a8a,0,.55,0,Math.PI/4).scale.set(1.2,1,.7);bx(G,.2,.8,.2,0xcfc7b4,.3,.55,.1);cn(G,.16,.7,4,0xcfc7b4,.3,1.25,.1,Math.PI/4);bx(G,.14,.5,.14,0xcfc7b4,-.3,.4,.1);cn(G,.11,.2,4,0xcfc7b4,-.3,.75,.1)},
'霍夫堡皇宮':G=>{bx(G,1.3,.3,.35,0xf0e6cf,0,.25,0);bx(G,.5,.55,.4,0xf0e6cf,0,.4,.05);DM(G,.26,0x4a8a6a,0,.68,0);[-.5,.5].forEach(x=>cn(G,.15,.2,4,0x4a8a6a,x,.5,0,Math.PI/4))},
'卡爾教堂':G=>{bx(G,.7,.3,.4,0xe6dcc4,0,.23,0);cy(G,.22,.24,.3,14,0xe6dcc4,0,.55,-.05);DM(G,.26,0x4a8a6a,0,.7,-.05);[-.4,.4].forEach(x=>{cy(G,.05,.05,.8,8,0xe6dcc4,x,.5,.25);cn(G,.06,.1,6,0x4a8a6a,x,.95,.25)})},
'布拉提斯拉瓦城堡':G=>{bx(G,.8,.4,.8,0xf4f1e8,0,.28,0);[[-.4,-.4],[.4,-.4],[-.4,.4],[.4,.4]].forEach(p=>{bx(G,.18,.7,.18,0xf4f1e8,p[0],.45,p[1]);cn(G,.14,.2,4,0xb5473a,p[0],.9,p[1],Math.PI/4)});bx(G,.7,.04,.7,0xb5473a,0,.5,0)},
'藍教堂':G=>{bx(G,.55,.4,.4,0x9db8e8,0,.28,0);cy(G,.13,.14,.6,10,0x9db8e8,0,.6,.1);DM(G,.15,0x3f6fb0,0,.9,.1);cn(G,.3,.25,4,0x3f6fb0,0,.62,-.05,Math.PI/4)},
'UFO 瞭望塔':G=>{cy(G,.04,.06,1.2,8,0x9aa4b0,0,.7,0);cy(G,.3,.3,.07,18,0x6a7a90,0,1.35,0);cy(G,.12,.2,.1,14,0x8aa0c0,0,1.43,0);bx(G,.6,.06,.2,0x6a7a90,0,.3,0)},
'佩特任瞭望塔':G=>{cn(G,.25,1.4,4,0xc0392b,0,.8,0,Math.PI/4).material.wireframe=true;cy(G,.08,.08,.08,8,0xb8bec6,0,1.5,0)},
'火藥塔':G=>{bx(G,.4,.9,.4,0x4a4a48,0,.5,0);cn(G,.28,.5,4,0x3a5a4a,0,1.2,0,Math.PI/4);[[-.17,-.17],[.17,-.17],[-.17,.17],[.17,.17]].forEach(p=>cn(G,.05,.2,4,0x3a5a4a,p[0],1,p[1],Math.PI/4))},
'市民會館':G=>{bx(G,.9,.4,.5,0xefe3c8,0,.28,0);DM(G,.28,0x4aa090,0,.48,0);bx(G,.3,.16,.1,0xd9b24a,0,.42,.27)}};Object.assign(LMK,LMK2);if(typeof V3ON!=='undefined'&&V3ON)Object.assign(LMK,V3LMK);
function addHat(hd,t,col,m){const add=(geo,y,z,rx)=>{const o=new THREE.Mesh(geo,m(col));o.position.set(0,y,z||0);if(rx)o.rotation.x=rx;hd.add(o);return o};
 if(t==='cap'){const d=new THREE.Mesh(new THREE.SphereGeometry(.078,14,8,0,6.283,0,1.5),m(col));d.position.y=.012;hd.add(d);add(new THREE.BoxGeometry(.1,.008,.07),.03,.085,-.12)}
 else if(t==='dome'){const d=new THREE.Mesh(new THREE.SphereGeometry(.085,14,8,0,6.283,0,1.57),m(col));d.position.y=.035;hd.add(d);add(new THREE.CylinderGeometry(.105,.105,.008,16),.035)}
 else if(t==='straw'){add(new THREE.CylinderGeometry(.16,.16,.008,20),.05);const c=new THREE.Mesh(new THREE.CylinderGeometry(.07,.08,.06,14),m(col));c.position.y=.08;hd.add(c);const b=new THREE.Mesh(new THREE.CylinderGeometry(.081,.081,.015,14),m(0x8a3a2a));b.position.y=.062;hd.add(b)}
 else if(t==='beanie'){const d=new THREE.Mesh(new THREE.SphereGeometry(.082,14,8,0,6.283,0,1.7),m(col));d.position.y=.01;hd.add(d);add(new THREE.SphereGeometry(.025,8,6),.09)}
 else if(t==='bucket'){add(new THREE.CylinderGeometry(.065,.08,.06,14),.07);add(new THREE.CylinderGeometry(.12,.12,.008,18),.042)}}
const MSC=1.25;/* 景點、博物館、餐廳模型的縮放：建築要明顯大於街道 */
// 城市裡的人縮放比例：mkPerson 原高約 0.60；街上行人約 0.3 高
const PSC=.38;
// 城內車輛放大倍率（汽車、公車、電車、馬車；維也納平台造型原尺寸的 2 倍）
const VSC=1.4;
/* 拿掉永遠被別的部位包住、從任何角度都看不到的圓柱端面（top＝上端、bottom＝下端）：
   脖子兩端（上端在頭裡、下端在肩膀裡）、大腿上端（在身體裡）、小腿下端（在鞋子裡）、身體朝下的底面（坐在大腿上方，鏡頭永遠在人的上方看不到）。畫面不變，每人少 58 個三角形。 */
function capCut(g,top,bot){const ix=g.index.array,keep=[];g.groups.forEach((gr,i)=>{if((i===1&&top)||(i===2&&bot))return;for(let k=gr.start;k<gr.start+gr.count;k++)keep.push(ix[k])});g.setIndex(keep);g.clearGroups();return g}
function mkPerson(sk,sh,pn,hr,st,hat,out,hatType){const g=new THREE.Group(),tor=new THREE.Group();tor.position.y=.2;g.add(tor);const m=c=>M(c);
 const body=new THREE.Mesh(wgeo('P|capCut(new THREE.CylinderGeometry(.062,.07,.2,10),0,1)',()=>capCut(new THREE.CylinderGeometry(.062,.07,.2,10),0,1)),m(sh));body.position.y=.1;tor.add(body);
 const sho=new THREE.Mesh(wgeo('P|new THREE.SphereGeometry(.07,10,8)',()=>new THREE.SphereGeometry(.07,10,8)),m(sh));sho.scale.set(1.15,.45,.7);sho.position.y=.19;tor.add(sho);
 const nk=new THREE.Mesh(wgeo('P|capCut(new THREE.CylinderGeometry(.02,.024,.04,8),1,1)',()=>capCut(new THREE.CylinderGeometry(.02,.024,.04,8),1,1)),m(sk));nk.position.y=.215;tor.add(nk);
 const hd=new THREE.Group();hd.position.y=.3;tor.add(hd);
 const hm=new THREE.Mesh(wgeo('P|new THREE.SphereGeometry(.07,14,12)',()=>new THREE.SphereGeometry(.07,14,12)),m(sk));hm.scale.set(1,1.05,.96);hd.add(hm);
 [-1,1].forEach(s=>{const e=new THREE.Mesh(wgeo('P|new THREE.SphereGeometry(.008,6,5)',()=>new THREE.SphereGeometry(.008,6,5)),m(0x1a1a1a));e.position.set(s*.026,.005,.064);e.scale.set(1,1.5,.6);hd.add(e);const ear=new THREE.Mesh(wgeo('P|new THREE.SphereGeometry(.014,6,5)',()=>new THREE.SphereGeometry(.014,6,5)),m(sk));ear.position.set(s*.068,0,0);hd.add(ear);const ck=new THREE.Mesh(wgeo('P|new THREE.SphereGeometry(.012,6,5)',()=>new THREE.SphereGeometry(.012,6,5)),m(0xf0a090));ck.position.set(s*.04,-.02,.058);ck.scale.set(1,.6,.4);hd.add(ck)});
 const hair=new THREE.Mesh(new THREE.SphereGeometry(.076,14,10,0,6.283,0,st===1?1.9:1.5),m(hr));hair.position.y=.012;hair.scale.set(1.02,1,1.02);hd.add(hair);
 if(st===1){const lh=new THREE.Mesh(wgeo('P|new THREE.CylinderGeometry(.07,.05,.16,10)',()=>new THREE.CylinderGeometry(.07,.05,.16,10)),m(hr));lh.position.set(0,-.05,-.03);hd.add(lh)}
 if(st===2){const bn=new THREE.Mesh(wgeo('P|new THREE.SphereGeometry(.03,8,6)',()=>new THREE.SphereGeometry(.03,8,6)),m(hr));bn.position.set(0,.085,-.03);hd.add(bn)}
 if(st===3){const pt=new THREE.Mesh(wgeo('P|new THREE.CylinderGeometry(.02,.035,.12,8)',()=>new THREE.CylinderGeometry(.02,.035,.12,8)),m(hr));pt.position.set(0,-.04,-.085);pt.rotation.x=.4;hd.add(pt)}
 let hatG=null;if(hatType){hatG=new THREE.Group();hatG.userData.hat=hatType;hd.add(hatG);addHat(hatG,hatType,hat,m)}/* 帽子放在自己的群組：天氣不對時（例如下雪戴草帽）可以整頂收起來 */
 const L=[],K=[],A=[],E=[],UP=[],LO=[];
 [-1,1].forEach(s=>{const lg=new THREE.Group();lg.position.set(s*.035,.2,0);const th=new THREE.Mesh(wgeo('P|capCut(new THREE.CylinderGeometry(.03,.026,.1,8),1,0)',()=>capCut(new THREE.CylinderGeometry(.03,.026,.1,8),1,0)),m(pn));th.position.y=-.05;lg.add(th);const kn=new THREE.Group();kn.position.y=-.1;const sh2=new THREE.Mesh(wgeo('P|capCut(new THREE.CylinderGeometry(.026,.02,.095,8),0,1)',()=>capCut(new THREE.CylinderGeometry(.026,.02,.095,8),0,1)),m(pn));sh2.position.y=-.048;kn.add(sh2);const sh3=new THREE.Mesh(wgeo('P|new THREE.BoxGeometry(.04,.025,.07)',()=>new THREE.BoxGeometry(.04,.025,.07)),m(0x222222));sh3.position.set(0,-.1,.012);kn.add(sh3);lg.add(kn);g.add(lg);L.push(lg);K.push(kn);
  const ar=new THREE.Group();ar.position.set(s*.088,.175,0);const up=new THREE.Mesh(wgeo('P|new THREE.CylinderGeometry(.022,.019,.08,8)',()=>new THREE.CylinderGeometry(.022,.019,.08,8)),m(sh));up.position.y=-.04;ar.add(up);UP.push(up);const el=new THREE.Group();el.position.y=-.08;const lo=new THREE.Mesh(wgeo('P|new THREE.CylinderGeometry(.018,.015,.07,8)',()=>new THREE.CylinderGeometry(.018,.015,.07,8)),m(sk));lo.position.y=-.035;el.add(lo);LO.push(lo);const hn=new THREE.Mesh(wgeo('P|new THREE.SphereGeometry(.018,6,5)',()=>new THREE.SphereGeometry(.018,6,5)),m(sk));hn.position.y=-.075;el.add(hn);ar.add(el);tor.add(ar);A.push(ar);E.push(el)});
 if(out==='skirt'||out==='dress'){const dr=out==='dress',sk2=new THREE.Mesh(new THREE.CylinderGeometry(dr?.075:.072,dr?.12:.11,dr?.2:.12,14,1,true),new THREE.MeshStandardMaterial({color:dr?sh:pn,roughness:.8,side:THREE.DoubleSide}));sk2.position.y=dr?.17:.15;g.add(sk2)}
 const Z={g,tor,hd,l:L,k:K,a:A,e:E};Z.wear=personWear(Z,{sk,sh,pn,hr,UP,LO,hasHat:!!hatType,hatType,hatG});PEOPLE.push(Z);return Z}
// ---------- 依季節／天氣換穿著：短袖／長袖、冬季大衣＋圍巾、雨天撐傘或穿雨衣 ----------
const WMC={},WM=c=>WMC[c]||(WMC[c]=new THREE.MeshStandardMaterial({color:c,roughness:.8,metalness:.04}));
const COATC=[0x3a3f4a,0x7a5a3c,0x2f3f5f,0x6a2f34,0x5a5f52,0x8a7a62],RAINC=[0xf2c230,0xe8574a,0x3f8fd0,0x4fa36a],UMBC=[0x23324a,0x1d1d1d,0x8a2f2a,0x2f6fb0,0x6a3a8a,0xc8553d];
const KNITC=[0x8a2f2a,0x2f4f6f,0xd8cfc0,0x3f6f4a,0x6a4a7a,0xc9a227];
const PEOPLE=[];/* 島上每一個人（不論有沒有接穿著系統），給天氣自我檢查 W8 掃描用 */
/* 衣物幾何：所有人共用同一份（只建一次），減少幾何數量與記憶體 */
function wgeo(k,f){const W=wgeo.c||(wgeo.c={});return W[k]||(W[k]=f())}/* 函式宣告：mkPerson 在任何地方呼叫都能用 */
function personWear(Z,P){let key='',coat=null,hood=null,scarf=null,umb=null,knit=null;const seed=((P.sh*7)^(P.pn*3)^P.hr^(P.sk*5))>>>0;
 return st=>{const k=[st.sl,st.coat,st.scarf,st.rain,st.ride,st.beanie,st.windy].join();if(k===key&&!st.force)return;const chg=k!==key;key=k;Z.wk=k;
  const rc=st.rain&&(st.ride||st.windy||seed%3===0)/* 騎車、溜滑板、約三分之一行人穿雨衣，其餘撐傘；強風時傘撐不住，全部改穿雨衣 */,uo=st.rain&&!rc,cc=rc?RAINC[seed%RAINC.length]:st.coat?COATC[seed%COATC.length]:null;

  P.UP.forEach(m=>m.material=WM(cc||P.sh));P.LO.forEach(m=>m.material=WM(cc||(st.sl==='long'?P.sh:P.sk)));
  if(rc&&!hood){hood=new THREE.Mesh(wgeo('hood',()=>new THREE.SphereGeometry(.084,12,8,0,6.283,0,1.75)),WM(cc));hood.position.y=.012;Z.hd.add(hood)}
  if(hood){hood.visible=rc;if(rc)hood.material=WM(cc)}
  if(cc&&!coat){coat=new THREE.Mesh(wgeo('coat',()=>capCut(new THREE.CylinderGeometry(.075,.098,.27,12),0,1)),WM(cc));/* 大衣下擺本來就是開口的：拿掉朝下的底面（從上往下看不到，從下面看就是真的大衣下擺） */coat.position.y=.045;Z.tor.add(coat)}
  if(coat){coat.visible=!!cc;if(cc)coat.material=WM(cc)}
  const sf=st.scarf&&!rc&&seed%2===0;if(sf&&!scarf){scarf=new THREE.Mesh(wgeo('scarf',()=>new THREE.TorusGeometry(.04,.016,6,14)),WM([0xc8553d,0xe8c060,0x8a2f2a,0x3f7f6a][seed%4]));scarf.rotation.x=Math.PI/2;scarf.position.y=.205;Z.tor.add(scarf)}
  if(scarf)scarf.visible=sf;
  if(uo&&!umb){umb=new THREE.Group();umb.position.set(.06,0,0);const c=UMBC[seed%UMBC.length],p=new THREE.Mesh(wgeo('upole',()=>new THREE.CylinderGeometry(.006,.006,.42,4)),WM(0x333333));p.position.y=.42;umb.add(p);const cn=new THREE.Mesh(wgeo('ucone',()=>new THREE.ConeGeometry(.22,.08,10)),WM(c));cn.position.y=.66;cn.castShadow=false;umb.add(cn);Z.g.add(umb)}
  if(umb)umb.visible=uo;
  /* 帽子跟著天氣：寬邊草帽只在不冷、無雨雪、風不大時戴；穿雨衣的人拉起兜帽，原本的帽子收起來 */const hatOn=!!P.hatG&&!rc&&!(P.hatType==='straw'&&(st.coat||st.rain||st.beanie||st.windy));if(P.hatG)P.hatG.visible=hatOn;
  /* 0°C 以下或下雪：毛線帽（頭上已經有帽子的人、穿雨衣戴兜帽的人不加） */const kn=!!st.beanie&&!hatOn&&!rc;if(kn&&!knit){const c=KNITC[seed%KNITC.length];knit=new THREE.Group();const cap=new THREE.Mesh(wgeo('kcap',()=>new THREE.SphereGeometry(.081,12,8,0,6.283,0,1.25)),WM(c));cap.position.y=.014;knit.add(cap);const rib=new THREE.Mesh(wgeo('krib',()=>new THREE.CylinderGeometry(.08,.08,.026,14,1,true)),WM(c));rib.position.y=.03;knit.add(rib);if(seed%2){const pom=new THREE.Mesh(wgeo('kpom',()=>new THREE.SphereGeometry(.022,8,6)),WM(0xf2ede2));pom.position.y=.098;knit.add(pom)}Z.hd.add(knit)}
  if(knit)knit.visible=kn;Z.wx={umb:!!uo,rc:!!rc,coat:!!cc,knit:kn,rain:!!st.rain,straw:hatOn&&P.hatType==='straw',hatHood:!!(rc&&P.hatG&&P.hatG.visible)};Z.wo={umb,hood,coat,knit,hat:P.hatG,hatType:P.hatType};/* 衣物物件本身：自我檢查看它們在畫面上有沒有畫出來，不只信 Z.wx 旗標 */if(chg&&!st.force&&typeof S2unitOf==='function'){const U=S2unitOf(Z.g);if(U)S2DIRTY.add(U)}/* 這個人已經和同組的人合併成一個網格：換了穿著要整組重新合併，畫面才會跟著換 */}}/* Z.wx：目前穿著，給自我檢查用 */
const WEAR=[];/* {Z, id:城市 id 或函式, ride} */
function wearState(id){const N=typeof NAT!=='undefined'?NAT:null,W=N&&N.W[id]||(typeof PFW!=='undefined'?PFW:null),x=N&&N.wx[id],t=x&&x.src==='forecast'&&x.t!=null?x.t:null;
 const rain=!!W&&W.rain>.5,snow=!!W&&W.snow>.5,cold=snow||(t!=null?t<9:SEASON==='winter'),cool=cold||(t!=null?t<18:SEASON!=='summer');
 const key=(snow||(t!=null&&t<=0))?'snow':rain?'rain':cold?'cold':cool?'mild':'warm';/* 五套穿著，與「照實景」模型的 EU.wearKey 同一套分級 */
 return{key,t,sl:cool?'long':'short',coat:cold,scarf:cold,rain,beanie:key==='snow',windy:windOf(id)>=40}}/* 有當地預報氣溫時依氣溫（≤0°C 或下雪加毛線帽、<9°C 大衣圍巾、<18°C 長袖、≥18°C 短袖），否則依季節；下雨撐傘或穿雨衣 */
const GLS=new THREE.MeshStandardMaterial({color:0x1d2a3a,roughness:.2,metalness:.6});
function mkCar(col){const g=new THREE.Group();bx(g,.4,.1,.19,col,0,.1,0);bx(g,.22,.09,.17,col,-.02,.19,0);const gl=new THREE.Mesh(new THREE.BoxGeometry(.2,.06,.175),GLS);gl.position.set(-.02,.19,0);g.add(gl);
 [[-.13,-.1],[.13,-.1],[-.13,.1],[.13,.1]].forEach(p=>{const w=new THREE.Mesh(new THREE.CylinderGeometry(.045,.045,.04,10),M(0x1a1a1a));w.rotation.x=Math.PI/2;w.position.set(p[0],.045,p[1]);g.add(w)});
 [-.08,.08].forEach(z=>{const l=new THREE.Mesh(new THREE.BoxGeometry(.015,.03,.04),BM(0xfff2b0));l.position.set(.205,.1,z);g.add(l)});g.traverse(o=>{o.castShadow=false});return g}
// ---------- 城際彩繪列車：每列車一個主題，車身側面貼彩繪（窗帶下方），車身底色跟著主題 ----------
const TRTH=[
 {k:'mozart',n:'莫札特音樂列車',base:0xe0102e,stripe:0xffd23a},
 {k:'prague',n:'布拉格城堡夜景列車',base:0x2a4ad0,stripe:0xffd23a},
 {k:'paprika',n:'匈牙利紅椒刺繡列車',base:0xff4a2a,stripe:0x1fa03a},
 {k:'danube',n:'藍色多瑙河列車',base:0x1a8ae0,stripe:0xffe14a},
 {k:'klimt',n:'金色馬賽克列車',base:0xffc400,stripe:0xd02a8a},
 {k:'rose',n:'五瓣玫瑰列車',base:0xffb8c8,stripe:0xe0103a},
 {k:'wine',n:'葡萄酒莊列車',base:0xa0208a,stripe:0xffd23a},
 {k:'regio',n:'RegioJet 黃色列車',base:0xffe000,stripe:0x2a2a8a},
 {k:'xmas',n:'聖誕市集列車',base:0x10a050,stripe:0xff2a3a},
 {k:'hundert',n:'百水彩色列車',base:0xff5aa0,stripe:0x1f6fd0},
 {k:'sacher',n:'薩赫蛋糕列車',base:0xff5ab0,stripe:0x7a20d0},
 {k:'spa',n:'溫泉浴場列車',base:0x10d0d0,stripe:0xff3a8a},
 {k:'puppet',n:'布拉格木偶劇列車',base:0x8a3ac8,stripe:0xf2c230},
 {k:'beer',n:'捷克啤酒列車',base:0xff9a00,stripe:0x1f50d0}];
const TRTX={};
function trTex(k){if(TRTX[k])return TRTX[k];const c=document.createElement('canvas');c.width=448;c.height=96;const x=c.getContext('2d'),W=448,H=96,T=TRTH.find(t=>t.k===k);
 const hex=v=>'#'+v.toString(16).padStart(6,'0');x.fillStyle=hex(T.base);x.fillRect(0,0,W,H);
 const star=(cx,cy,r,col,n)=>{x.fillStyle=col;x.beginPath();for(let i=0;i<n*2;i++){const a=i*Math.PI/n-Math.PI/2,rr=i%2?r*.45:r;x.lineTo(cx+Math.cos(a)*rr,cy+Math.sin(a)*rr)}x.fill()};
 if(k==='mozart'){x.fillStyle='#fff';x.fillRect(0,26,W,44);x.strokeStyle='#1a1a1a';x.lineWidth=1.5;for(let i=0;i<5;i++){x.beginPath();x.moveTo(0,32+i*8);x.lineTo(W,32+i*8);x.stroke()}
  x.fillStyle='#1a1a1a';for(let i=0;i<12;i++){const nx=40+i*34,ny=36+((i*5)%5)*6;x.beginPath();x.ellipse(nx,ny,5,4,-.4,0,7);x.fill();x.fillRect(nx+4,ny-22,2,22);if(i%3===0)x.fillRect(nx+4,ny-22,10,3)}
  x.fillStyle='#d9ae3a';x.font='bold 40px serif';x.fillText('𝄞',6,68);}
 else if(k==='prague'){x.fillStyle='#0f1f40';x.fillRect(0,0,W,H);for(let i=0;i<30;i++)star((i*61)%W,6+(i*17)%24,2.2,'#fff3c4',4);
  x.fillStyle='#e8c060';x.beginPath();x.moveTo(0,H);const sky=[[0,70],[40,62],[60,50],[70,30],[80,50],[110,56],[130,40],[138,14],[146,40],[170,52],[210,48],[230,36],[238,22],[246,36],[280,54],[320,46],[340,58],[380,50],[400,60],[448,64]];sky.forEach(p=>x.lineTo(p[0],p[1]));x.lineTo(W,H);x.fill();
  x.fillStyle='#ffe9a8';for(let i=0;i<20;i++)x.fillRect(20+i*21,72+(i%3)*5,4,6);}
 else if(k==='paprika'){x.fillStyle='#c0281e';x.fillRect(0,0,W,10);x.fillRect(0,H-10,W,10);x.fillStyle='#2f7a3a';x.fillRect(0,10,W,5);x.fillRect(0,H-15,W,5);
  for(let i=0;i<9;i++){const cx=26+i*50,cy=48,cols=['#c0281e','#2f6fb0','#e8a020','#c0281e'];for(let p=0;p<6;p++){const a=p/6*6.283;x.fillStyle=cols[(i+p)%4];x.beginPath();x.ellipse(cx+Math.cos(a)*11,cy+Math.sin(a)*11,8,5,a,0,7);x.fill()}x.fillStyle='#f2c230';x.beginPath();x.arc(cx,cy,5,0,7);x.fill();
   x.fillStyle='#c0281e';x.beginPath();x.moveTo(cx+22,cy-14);x.quadraticCurveTo(cx+32,cy,cx+24,cy+18);x.quadraticCurveTo(cx+20,cy,cx+22,cy-14);x.fill();x.fillStyle='#2f7a3a';x.fillRect(cx+20,cy-19,4,6)}}
 else if(k==='danube'){x.strokeStyle='rgba(255,255,255,.85)';x.lineWidth=4;for(let r=0;r<4;r++){x.beginPath();for(let u=0;u<=W;u+=6){const y=20+r*20+Math.sin(u/40+r)*6;u?x.lineTo(u,y):x.moveTo(u,y)}x.stroke()}
  x.fillStyle='#fff';x.beginPath();x.moveTo(300,58);x.lineTo(380,58);x.lineTo(368,72);x.lineTo(312,72);x.fill();x.fillRect(325,44,36,14);x.fillStyle='#c8102e';x.fillRect(338,30,4,14);}
 else if(k==='klimt'){for(let i=0;i<220;i++){const sx=(i*37)%W,sy=(i*53)%H,s=6+(i%4)*3;x.fillStyle=['#e8c060','#b88a20','#f4e2a0','#3a2a14','#c84a2a','#2f6fb0'][i%6];if(i%3){x.fillRect(sx,sy,s,s)}else{x.beginPath();x.arc(sx,sy,s*.6,0,7);x.fill()}}
  x.strokeStyle='#3a2a14';x.lineWidth=2;for(let i=0;i<8;i++){const cx=30+i*56,cy=48;x.beginPath();for(let a=0;a<12;a+=.2){const r=a*1.6;x.lineTo(cx+Math.cos(a)*r,cy+Math.sin(a)*r)}x.stroke()}}
 else if(k==='rose'){x.fillStyle='#c8102e';x.fillRect(0,0,W,12);x.fillRect(0,H-12,W,12);for(let i=0;i<7;i++){const cx=32+i*64,cy=48;x.fillStyle='#c8102e';for(let p=0;p<5;p++){const a=p/5*6.283-1.57;x.beginPath();x.arc(cx+Math.cos(a)*14,cy+Math.sin(a)*14,11,0,7);x.fill()}x.fillStyle='#f2c230';x.beginPath();x.arc(cx,cy,8,0,7);x.fill();x.fillStyle='#2f7a3a';for(let p=0;p<5;p++){const a=p/5*6.283-1.57+.63;x.beginPath();x.ellipse(cx+Math.cos(a)*19,cy+Math.sin(a)*19,5,2.5,a,0,7);x.fill()}}}
 else if(k==='wine'){x.fillStyle='#9ac050';x.fillRect(0,H-14,W,14);for(let i=0;i<10;i++){const cx=22+i*44,cy=40;for(let r=0;r<4;r++)for(let q=0;q<=3-r;q++){x.fillStyle=(r+q)%2?'#8a3a8a':'#b05ab0';x.beginPath();x.arc(cx+(q-(3-r)/2)*9,cy+r*8,5,0,7);x.fill()}x.fillStyle='#6a9a3a';x.beginPath();x.ellipse(cx+8,cy-8,9,5,-.5,0,7);x.fill()}}
 else if(k==='regio'){x.fillStyle='#1d2a3a';x.fillRect(0,64,W,8);x.font='bold 30px sans-serif';x.fillText('RegioJet',150,52)}
 else if(k==='xmas'){x.fillStyle='#c8102e';x.fillRect(0,0,W,10);x.fillRect(0,H-10,W,10);for(let i=0;i<9;i++){const cx=26+i*50;x.fillStyle='#1f5a3a';x.beginPath();x.moveTo(cx,22);x.lineTo(cx+16,70);x.lineTo(cx-16,70);x.fill();star(cx,22,6,'#f2c230',5);x.fillStyle='#e8c060';[[cx-5,44],[cx+6,56],[cx-8,62]].forEach(p=>{x.beginPath();x.arc(p[0],p[1],2.5,0,7);x.fill()})}for(let i=0;i<40;i++){x.fillStyle='#fff';x.beginPath();x.arc((i*47)%W,(i*29)%H,1.6,0,7);x.fill()}}
 else if(k==='hundert'){const cs=['#e2504a','#2f6fb0','#f2c230','#3f9a5a','#b38ad8','#f28a3c'];for(let i=0;i<10;i++){x.fillStyle=cs[i%6];x.beginPath();x.moveTo(i*46,0);x.lineTo(i*46+52+Math.sin(i)*10,0);x.lineTo(i*46+44,H);x.lineTo(i*46-6,H);x.fill()}
  for(let i=0;i<16;i++){x.fillStyle='#fff';const wx=10+i*28,wy=20+(i%3)*18;x.fillRect(wx,wy,14,16);x.fillStyle=cs[(i+2)%6];x.fillRect(wx+3,wy+3,8,10)}
  x.strokeStyle='#1d2a3a';x.lineWidth=3;x.beginPath();for(let a=0;a<14;a+=.2){const r=a*2;x.lineTo(400+Math.cos(a)*r,48+Math.sin(a)*r)}x.stroke()}
 else if(k==='sacher'){for(let i=0;i<9;i++){const cx=26+i*50,cy=56;x.fillStyle='#3a1a0c';x.beginPath();x.moveTo(cx-18,cy+14);x.lineTo(cx+18,cy+14);x.lineTo(cx+18,cy-6);x.lineTo(cx-18,cy-14);x.fill();x.fillStyle='#e8a050';x.fillRect(cx-18,cy+1,36,3);x.fillStyle='#fff';x.beginPath();x.arc(cx+6,cy-18,7,0,7);x.fill();x.fillStyle='#d01a3a';x.beginPath();x.arc(cx+8,cy-26,4,0,7);x.fill()}x.fillStyle='#f07ab0';for(let i=0;i<30;i++){x.beginPath();x.arc((i*31)%W,8+(i*13)%14,2.4,0,7);x.fill()}}
 else if(k==='spa'){x.fillStyle='#fff';for(let i=0;i<14;i++)for(let j=0;j<4;j++)if((i+j)%2){x.globalAlpha=.25;x.fillRect(i*32,j*24,32,24)}x.globalAlpha=1;for(let i=0;i<60;i++){x.strokeStyle='rgba(255,255,255,.9)';x.lineWidth=2;x.beginPath();x.arc((i*53)%W,(i*37)%H,3+(i%4)*2,0,7);x.stroke()}x.strokeStyle='#fff';x.lineWidth=3;for(let i=0;i<8;i++){const cx=30+i*56;x.beginPath();for(let a=0;a<22;a++){x.lineTo(cx+Math.sin(a*.6)*6,80-a*3)}x.stroke()}}
 else if(k==='puppet'){x.fillStyle='#c8102e';x.beginPath();x.moveTo(0,0);for(let i=0;i<=8;i++)x.quadraticCurveTo(i*56-28,36,i*56,0);x.fill();for(let i=0;i<7;i++){const cx=32+i*64,cy=60;x.strokeStyle='#f2c230';x.lineWidth=1.5;[-10,0,10].forEach(o=>{x.beginPath();x.moveTo(cx+o,0);x.lineTo(cx+o*.6,cy-12);x.stroke()});x.fillStyle=['#f2c230','#2f9a5a','#2f6fd0','#ff7a3a'][i%4];x.fillRect(cx-7,cy-4,14,20);x.fillStyle='#ffd8b0';x.beginPath();x.arc(cx,cy-10,7,0,7);x.fill();x.fillStyle='#c8102e';x.beginPath();x.moveTo(cx-7,cy-14);x.lineTo(cx,cy-28);x.lineTo(cx+7,cy-14);x.fill()}for(let i=0;i<20;i++)star((i*71)%W,40+(i*19)%50,3,'#f2c230',5)}
 else if(k==='beer'){x.fillStyle='#fff';x.beginPath();x.moveTo(0,0);for(let u=0;u<=W;u+=16)x.arc(u,14,10,Math.PI,0);x.lineTo(W,0);x.fill();x.fillRect(0,0,W,12);for(let i=0;i<40;i++){x.fillStyle='rgba(255,255,255,.7)';x.beginPath();x.arc((i*43)%W,30+(i*23)%60,2+(i%3),0,7);x.fill()}for(let i=0;i<8;i++){const cx=30+i*56,cy=58;x.fillStyle='#ffd040';x.fillRect(cx-10,cy-16,20,30);x.fillStyle='#fff';x.fillRect(cx-11,cy-22,22,8);x.strokeStyle='#fff';x.lineWidth=3;x.beginPath();x.arc(cx+12,cy-1,7,-1.4,1.4);x.stroke();x.fillStyle='#4a8a2a';x.beginPath();x.ellipse(cx+26,cy+12,5,8,.4,0,7);x.fill()}}
 const t=new THREE.CanvasTexture(c);t.anisotropy=4;return TRTX[k]=t}
// 全車身彩繪：側面整面（車窗畫在彩繪上）＋車頂整面，顏色鮮豔、不受夜間壓暗太多
const TRFX={};
function trFull(k){if(TRFX[k])return TRFX[k];const art=trTex(k).image,T=TRTH.find(t=>t.k===k),hex=v=>'#'+v.toString(16).padStart(6,'0');
 const c=document.createElement('canvas');c.width=448;c.height=184;const x=c.getContext('2d');x.drawImage(art,0,0,448,184);
 // 上緣腰線＋車窗帶（對應原本玻璃帶的位置：由上往下 16%–41%）
 x.fillStyle=hex(T.stripe);x.fillRect(0,0,448,10);x.fillRect(0,166,448,18);
 for(let i=0;i<7;i++){const wx=14+i*62,wy=30,ww=46,wh=44;x.fillStyle='#ffffff';x.beginPath();x.roundRect?x.roundRect(wx-3,wy-3,ww+6,wh+6,9):x.rect(wx-3,wy-3,ww+6,wh+6);x.fill();
  const g=x.createLinearGradient(wx,wy,wx+ww,wy+wh);g.addColorStop(0,'#2a4a6a');g.addColorStop(.55,'#162636');g.addColorStop(1,'#3a6a8a');x.fillStyle=g;x.beginPath();x.roundRect?x.roundRect(wx,wy,ww,wh,7):x.rect(wx,wy,ww,wh);x.fill();
  x.fillStyle='rgba(255,255,255,.35)';x.beginPath();x.moveTo(wx+6,wy+wh-6);x.lineTo(wx+18,wy+6);x.lineTo(wx+26,wy+6);x.lineTo(wx+14,wy+wh-6);x.fill()}
 const side=new THREE.CanvasTexture(c);side.anisotropy=4;
 const r=document.createElement('canvas');r.width=448;r.height=128;const y=r.getContext('2d');y.fillStyle=hex(T.base);y.fillRect(0,0,448,128);y.globalAlpha=.9;y.drawImage(art,0,16,224,96);y.drawImage(art,224,16,224,96);y.globalAlpha=1;
 y.fillStyle=hex(T.stripe);y.fillRect(0,0,448,12);y.fillRect(0,116,448,12);const roof=new THREE.CanvasTexture(r);roof.anisotropy=4;
 return TRFX[k]={side,roof}}
/* [Claude] 城際列車夜間車窗：與塗裝車窗同位置的暖光層（加法混合，隨 S2night 淡入） */
const TRWIN=(()=>{const c=document.createElement('canvas');c.width=448;c.height=184;const x=c.getContext('2d');x.fillStyle='#000';x.fillRect(0,0,448,184);x.fillStyle='#fff';for(let i=0;i<7;i++)x.fillRect(14+i*62+2,32,42,40);const t=new THREE.CanvasTexture(c);const m=new THREE.MeshBasicMaterial({color:0xffd890,alphaMap:t,transparent:true,opacity:0,blending:THREE.AdditiveBlending,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2});if(typeof S2N!=='undefined')S2N.glow.push([m,1]);m.visible=false;return m})();
function trLivery(G,len,th){const F=trFull(th.k),ms=new THREE.MeshStandardMaterial({map:F.side,roughness:.45,emissive:0xffffff,emissiveMap:F.side,emissiveIntensity:.18}),mr=new THREE.MeshStandardMaterial({map:F.roof,roughness:.5,emissive:0xffffff,emissiveMap:F.roof,emissiveIntensity:.15});
 [-1,1].forEach(s=>{const p=new THREE.Mesh(new THREE.PlaneGeometry(len,.28),ms);p.position.set(0,.26,s*.158);if(s<0)p.rotation.y=Math.PI;G.add(p);const w=new THREE.Mesh(p.geometry,TRWIN);w.position.copy(p.position);w.position.z+=s*.002;w.rotation.copy(p.rotation);w.renderOrder=2;w.userData.skipAudit=1;w.raycast=()=>{};G.add(w)});
 const rf=new THREE.Mesh(new THREE.PlaneGeometry(len,.3),mr);rf.rotation.x=-Math.PI/2;rf.position.set(0,.446,0);G.add(rf)}
/* [Claude] 列車兩端各一組燈：頭燈（白＋光暈＋兩道光束）與尾燈（紅）；依行進方向切換：前端亮頭燈、後端亮尾燈 */
function trLights(G,sd){const X=sd*.355,hd=new THREE.Group(),tl=new THREE.Group();[-.09,.09].forEach(z=>{const h=new THREE.Mesh(new THREE.BoxGeometry(.02,.03,.04),S2HEADM);h.position.set(X,.2,z);hd.add(h);const hh=new THREE.Mesh(new THREE.SphereGeometry(.04,8,6),S2HHALO);hh.position.set(X+sd*.015,.2,z);hh.userData.skipAudit=1;hh.raycast=()=>{};hd.add(hh);
  const t=new THREE.Mesh(new THREE.BoxGeometry(.02,.025,.035),S2TAILM);t.position.set(X,.2,z);tl.add(t);const th=new THREE.Mesh(new THREE.SphereGeometry(.03,8,6),S2THALO);th.position.set(X+sd*.012,.2,z);th.userData.skipAudit=1;th.raycast=()=>{};tl.add(th)});
 const bg=new THREE.Group();if(typeof S2beams==='function')S2beams(bg,0,.025,[-.09,.09],2.25,.15,.51)/* 城際列車光束：原先 3 倍 */;bg.position.x=X;if(sd<0)bg.rotation.y=Math.PI;hd.add(bg);G.add(hd);G.add(tl);tl.visible=false;return{hd,tl}}
function trDir(T,fwd){if(T.dir===fwd)return;T.dir=fwd;const A=T.LA,B=T.LB;if(A){A.hd.visible=fwd;A.tl.visible=!fwd}if(B){B.hd.visible=!fwd;B.tl.visible=fwd}}
function mkTrain(col,nc,th){const cars=[];for(let j=0;j<(nc||4);j++){const G=new THREE.Group(),cab=j===0||j===(nc||4)-1,len=cab?.7:.68;bx(G,len,.28,.3,th?th.base:(cab?col:0xf4f1e8),0,.26,0);bx(G,len-.06,.07,.31,0x1d2a3a,0,.32,0).material=GLS;bx(G,len,.05,.3,th?th.stripe:col,0,.18,0);if(th)trLivery(G,len,th);bx(G,len-.1,.04,.28,th?th.stripe:0x8a929c,0,.42,0);
 [-.22,.22].forEach(o=>[-.15,.15].forEach(z=>{const w=new THREE.Mesh(new THREE.CylinderGeometry(.05,.05,.03,10),M(0x2a2a2a));w.rotation.x=Math.PI/2;w.position.set(o,.07,z);G.add(w)}));
 if(j===(nc||4)-1&&j>0||nc===1&&j===0){bx(G,.03,.12,.26,0x1d2a3a,-.355,.33,0).material=GLS;cars.LB=trLights(G,-1)}
 if(j===0){bx(G,.03,.12,.26,0x1d2a3a,.355,.33,0).material=GLS;cars.LA=trLights(G,1);const pg=new THREE.Mesh(new THREE.BoxGeometry(.1,.01,.1),M(0x333333));pg.position.set(-.05,.47,0);G.add(pg)}
 G.traverse(o=>{o.castShadow=false});cars.push(G)}cars[0].userData.trainLights=cars;trDir(cars,true);return cars}
const WT=(()=>{const c=document.createElement('canvas');c.width=128;c.height=32;const x=c.getContext('2d');x.fillStyle='#3a86bd';x.fillRect(0,0,128,32);x.strokeStyle='rgba(200,235,255,.65)';x.lineWidth=2;for(let i=0;i<4;i++){x.beginPath();for(let u=0;u<=128;u+=4){const y=4+i*8+Math.sin(u/128*6.283*2+i)*2;u?x.lineTo(u,y):x.moveTo(u,y)}x.stroke()}const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(18,1);return t})();
function river(g,id){const m=new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(RVP[id].map(p=>p.clone())),90,0.27,6),new THREE.MeshBasicMaterial({map:WT,transparent:true,opacity:.92,polygonOffset:true,polygonOffsetFactor:-3,polygonOffsetUnits:-3}));m.scale.y=.03;m.position.y=.345;g.add(m)}
function inst(g,geo,mat,items){const m=new THREE.InstancedMesh(geo,mat,items.length),d=new THREE.Object3D(),c=new THREE.Color();items.forEach((it,i)=>{d.position.set(it.x,it.y,it.z);d.rotation.set(0,it.ry||0,0);d.scale.set(it.sx||1,it.sy||1,it.sz||1);d.updateMatrix();m.setMatrixAt(i,d.matrix);if(it.col!==undefined){c.set(it.col);m.setColorAt(i,c)}});m.castShadow=m.receiveShadow=true;if(m.instanceColor)m.instanceColor.needsUpdate=true;g.add(m);return m}
function segInt(a,b,c,d){const r=[b[0]-a[0],b[1]-a[1]],q=[d[0]-c[0],d[1]-c[1]],den=r[0]*q[1]-r[1]*q[0];if(Math.abs(den)<1e-9)return null;const t=((c[0]-a[0])*q[1]-(c[1]-a[1])*q[0])/den,u=((c[0]-a[0])*r[1]-(c[1]-a[1])*r[0])/den;return t>0&&t<1&&u>0&&u<1?[a[0]+r[0]*t,a[1]+r[1]*t]:null}
function decorate(g,id,k){const L=LAY[id],rv=RVP[id];if(typeof S2roads3d==='function')S2roads3d(g,id);let sq=k*131+17;const rn=()=>(sq=(sq*9301+49297)%233280)/233280;
 const PP=L.po;
 const sd=(x,z,a,b)=>{const dx=b[0]-a[0],dz=b[1]-a[1],t=Math.max(0,Math.min(1,((x-a[0])*dx+(z-a[1])*dz)/(dx*dx+dz*dz||1)));return Math.hypot(x-a[0]-dx*t,z-a[1]-dz*t)};
 const roadD=(x,z)=>L.E.reduce((m,e)=>Math.min(m,sd(x,z,L.pp[e[0]],L.pp[e[1]])),9),pinD=(x,z)=>PP.reduce((m,p)=>Math.min(m,Math.hypot(x-p[0],z-p[1])),9),rvD=(x,z)=>rv.reduce((m,p)=>Math.min(m,Math.hypot(x-p.x,z-p.z)),9);
 const parks=(PARK[id]||[]).map(p=>{const q=prj(p[0],p[1],id);return{x:q[0],z:q[1],r:p[2]*1.45}}),inPark=(x,z)=>parks.some(p=>Math.hypot(x-p.x,z-p.z)<p.r);
 const BRG=typeof S2bridgeFind==='function'&&rv?S2bridgeFind(id,rv.map(p=>[p.x,p.z]),{p:1.7,b:1.75,k:1.6,c:1.4}[id]||1.6,roadD,pinD,id==='p'?prj(-.71,-.11,'p'):null):null;
 let pz=null,vg=null;const free0=(x,z,rr,pr)=>Math.hypot(x,z)<6.3&&roadD(x,z)>rr&&pinD(x,z)>pr&&rvD(x,z)>rr&&!(BRG&&S2inBR(id,x,z,rr*.5)),free=(x,z,rr,pr)=>free0(x,z,rr,pr)&&(!pz||Math.hypot(x-pz.x,z-pz.z)>(pz.R||1.4)+.35)&&(!vg||Math.hypot(x-vg.x,z-vg.z)>1.25);
 if(typeof V3ON!=='undefined'&&V3ON&&id==='v'){for(const th of (typeof V3ON!=='undefined'&&V3ON&&id==='v'?[[1.7,2],[1.5,1.8],[1.3,1.6]]:[]).concat([[1,1.9],[.8,1.6],[.6,1.3]])){for(let t=0;t<1200&&!pz&&id!=='p';t++){const a=rn()*6.283,r=Math.sqrt(rn())*3.4,x=Math.cos(a)*r,z=Math.sin(a)*r;if(free0(x,z,th[0],th[1])&&!inPark(x,z))pz={x,z}}if(pz)break}}else if(id!=='p'&&L.pz0){pz={x:L.pz0.x,z:L.pz0.z,R:L.pz0.R}/* 廣場位置在 data.js 依道路、河流、景點淨空預先決定 */}
 vg=S2spot(id,free,inPark,rn);
 const pick=(n,rr,pr,pk,sp,tries)=>{const o=[];for(let t=0;t<tries&&o.length<n;t++){const a=rn()*6.283,r=Math.sqrt(rn())*6.2,x=Math.cos(a)*r,z=Math.sin(a)*r;if(free(x,z,rr,pr)&&inPark(x,z)===pk&&o.every(q=>Math.hypot(q.x-x,q.z-z)>sp))o.push({x,z})}return o};
 const MW=new THREE.MeshStandardMaterial({color:0xffffff,roughness:.85});
 const HS=S2houses(g,id,pick,rn,MW)||[];
 const big=parks.slice().sort((a,b)=>b.r-a.r)[0];let pond=null;if(big&&free(big.x,big.z,.5,.9)){pond=big;cy(g,.5,.5,.05,18,0x4a9fd0,big.x,.36,big.z)}
 const ts=[];parks.forEach(p=>{for(let t=0,n=0;t<90&&n<4;t++){const a=rn()*6.283,r=Math.sqrt(rn())*p.r*.95,x=p.x+Math.cos(a)*r,z=p.z+Math.sin(a)*r;if(free(x,z,.56,.8)&&vehClear(id,x,z,.36)&&HS.every(h=>Math.hypot(h.x-x,h.z-z)>h.r+.3)&&(!pond||Math.hypot(x-pond.x,z-pond.z)>.8)&&ts.every(q=>Math.hypot(q.x-x,q.z-z)>.55)){n++;ts.push({x,z,s:.55+rn()*.3,c:SEAS.trees[Math.floor(rn()*4)%SEAS.trees.length]})}}});
 if(typeof V3ON!=='undefined'&&V3ON&&id==='v')V3trees(g,ts);else S2trees(g,id,ts,MW);
 const fs=[];for(let t=0;t<600&&fs.length<45;t++){const a=rn()*6.283,r=Math.sqrt(rn())*6.2,x=Math.cos(a)*r,z=Math.sin(a)*r;if(free(x,z,.42,.55)&&HS.every(h=>Math.hypot(h.x-x,h.z-z)>h.r))fs.push({x,z,c:[0xff9ab0,0xfff0a0,0xffffff,0xc79bff,0xff7a5a][Math.floor(rn()*5)],s:.7+rn()*.6})}
 inst(g,new THREE.SphereGeometry(.055,6,5),MW,fs.map(f=>({x:f.x,y:.4,z:f.z,sx:f.s,sy:f.s,sz:f.s,col:f.c})));inst(g,new THREE.ConeGeometry(.06,.14,4),MW,fs.map(f=>({x:f.x+.04,y:.4,z:f.z-.03,col:0x4f9a58})));
 (typeof V3ON!=='undefined'&&V3ON&&id==='v'?[]:pick(2,.9,1.5,false,2,700)).filter(p=>HS.every(h=>Math.hypot(h.x-p.x,h.z-p.z)>.62+Math.hypot(h.w,h.d)*.6)&&ts.every(t=>Math.hypot(t.x-p.x,t.z-p.z)>.62+.3*t.s)&&S2fpOK(id,p.x,p.z,.58)).forEach(p=>{const S=new THREE.Group();S.name='School';S.position.set(p.x,.33,p.z);S.rotation.y=rn()*6.28;g.add(S);bx(S,1,.34,.42,0xf6e3a8,0,.17,0);bx(S,1.06,.05,.48,0xc8553d,0,.37,0);bx(S,.2,.5,.2,0xf6e3a8,0,.4,0);cn(S,.16,.2,4,0xc8553d,0,.75,0,Math.PI/4);cy(S,.02,.02,.7,5,0xffffff,.55,.35,.15);for(let w=-2;w<=2;w++)win(S,w*.18,.2,.22);bx(S,.7,.02,.45,0xd9a45a,.95,.01,.1);
  const T=new THREE.Group();T.position.set(p.x,.33,p.z);g.add(T);sgn(T,'學校','#2f6f9f',1.05)});
 const bgs=[];L.E.forEach(e=>{const a=L.pp[e[0]],b=L.pp[e[1]];for(let i=0;i<rv.length-1;i++){const r=segInt(a,b,[rv[i].x,rv[i].z],[rv[i+1].x,rv[i+1].z]);if(r&&bgs.every(q=>Math.hypot(q[0]-r[0],q[1]-r[1])>.8)){bgs.push([r[0],r[1],b[0]-a[0],b[1]-a[1]])}}});
 // 布拉格：最接近查理大橋真實位置的道路過河點，直接由查理大橋承載（不另蓋小橋）
 /* 查理大橋是行人橋：不再承載道路（原本把道路過河點改由查理大橋承載，車會開上去、橋頭壓在路上）；查理大橋照一般大橋選不碰道路的河段，道路過河點維持小拱橋 */
 bgs.forEach(q=>{const B=new THREE.Group();B.name='SmallBridge';B.position.set(q[0],.33,q[1]);B.rotation.y=Math.atan2(q[2],q[3]);g.add(B);
  // 小拱橋：橋面中央拱高 0.22、長 1.7（最陡約 22°，原 0.3／1.6 約 30°），渡船（最高 0.146）仍可從橋下穿過；車輛與行人沿橋面爬升（S2lift）
  const HB=.22,LB=1.7,hf=t=>Math.abs(t)>=LB/2?0:HB*Math.pow(Math.cos(Math.PI*t/LB),2),NS=12;for(let i=0;i<NS;i++){const z0=-LB/2+LB*i/NS,z1=z0+LB/NS,y0=hf(z0),y1=hf(z1),ln=Math.hypot(z1-z0,y1-y0),m=bx(B,.36,.05,ln+.01,0xb9a98a,0,(y0+y1)/2+.005,(z0+z1)/2);m.rotation.x=-Math.atan2(y1-y0,z1-z0);[-.18,.18].forEach(x=>{const r=bx(B,.025,.08,ln+.01,0x8a6a4a,x,(y0+y1)/2+.06,(z0+z1)/2);r.rotation.x=m.rotation.x})}
  [-.25,.25].forEach(z=>bx(B,.3,hf(z)-.02,.06,0x9a8a6a,0,(hf(z)-.02)/2,z));
  if(typeof S2Blamp==='function')[[-.18,-LB*.24],[.18,LB*.24]].forEach(([x,z])=>S2Blamp(B,x,hf(z)+.1,z,.14,hf(z)+.04,.2,x*.3,z));/* [Claude] 小拱橋夜間路燈 */
  const l=Math.hypot(q[2],q[3])||1;if(typeof S2liftAdd==='function')S2liftAdd(id,{x:q[0],z:q[1],ux:q[2]/l,uz:q[3]/l,half:LB/2+.15,w:.24,wk:.12,br:1,f:t=>Math.abs(t)<=LB/2?hf(t)+.03:.03*(1-(Math.abs(t)-LB/2)/.15)})/* 橋頭外加 0.15 的引道斜坡：原本一上橋就跳高 0.03（像走台階） *//* wk：行人上橋時收進橋面（欄杆在 ±0.18） */});S2river(g,id,{roadD,pinD,vg,pz,hs:HS});if(BRG)S2bridgePlace(g,id,BRG);const V3d=typeof V3ON!=='undefined'&&V3ON&&id==='v';if(vg&&!V3d)S2vig(g,id,vg,rn);if(pz){if(V3d){V3plaza(g,pz,rn);PLAZA.push({id,g,x:pz.x,z:pz.z});LAY[id].pz=pz;V3route();V3tram(g)}else{const S=new THREE.Group(),s=(pz.R||1.4)/1.4;S.position.set(pz.x,0,pz.z);S.scale.set(s,1,s);g.add(S);plaza(S,id,k,{x:0,z:0},rn);const q=PLAZA[PLAZA.length-1];q.g=g;q.x=pz.x;q.z=pz.z;LAY[id].pz=pz}}if(typeof S2traffic==='function')S2traffic(g,id);if(typeof S2streetLamps==='function')S2streetLamps(g,id,HS)}
const NT=(()=>{const c=document.createElement('canvas');c.width=c.height=64;const x=c.getContext('2d');x.font='48px sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillStyle='#fff';x.fillText('♪',32,34);return new THREE.CanvasTexture(c)})();
function mkBusker(type){const G=new THREE.Group(),P=(sk,sh,pn,hr,st,hat,out,ht)=>mkPerson(sk,sh,pn,hr,st,hat,out,ht);let Z,upd;const notes=[];
 const addNotes=()=>{for(let i=0;i<3;i++){const sp=new THREE.Sprite(new THREE.SpriteMaterial({map:NT,color:[0xffd54a,0xff7a9a,0x7ad0ff][i],transparent:true,depthWrite:false}));sp.scale.setScalar(.16);G.add(sp);notes.push(sp)}};
 const nup=t=>notes.forEach((sp,i)=>{const f=(t*.45+i/3)%1;sp.position.set(Math.sin(f*6+i)*.14,.75+f*.8,.12);sp.material.opacity=1-f});
 if(type==='violin'){Z=P(0xf1c9a5,0x2a2a3a,0x1a1a1a,0x3a2a20,0,0x1a1a1a,undefined,'dome');const V=new THREE.Group();V.position.set(-.06,.2,.1);V.rotation.set(.2,0,.6);const vb=new THREE.Mesh(new THREE.BoxGeometry(.05,.1,.012),M(0x8a4a22));V.add(vb);const vn=new THREE.Mesh(new THREE.BoxGeometry(.012,.07,.01),M(0x3a2a1a));vn.position.y=.08;V.add(vn);Z.tor.add(V);
  const bow=new THREE.Mesh(new THREE.CylinderGeometry(.004,.004,.24,5),M(0xe6dcc4));bow.position.y=-.1;bow.rotation.z=1.2;Z.e[1].add(bow);addNotes();
  upd=t=>{Z.a[0].rotation.x=-1.7;Z.a[0].rotation.z=.15;Z.e[0].rotation.x=-1.1;Z.a[1].rotation.x=-1+Math.sin(t*5)*.25;Z.e[1].rotation.x=-.7+Math.sin(t*5+1)*.3;Z.tor.rotation.y=Math.sin(t*1.2)*.1;nup(t)}}
 else if(type==='accordion'){Z=P(0xe0ac82,0x8a3a2a,0x3b4a6a,0x2a1d14,0,0xc8553d,undefined,'bucket');const A=new THREE.Group();A.position.set(0,.1,.11);A.add(new THREE.Mesh(new THREE.BoxGeometry(.1,.08,.07),M(0xc0392b)));const k=new THREE.Mesh(new THREE.BoxGeometry(.11,.03,.075),M(0xf4f1e8));k.position.y=.045;A.add(k);Z.tor.add(A);addNotes();
  upd=t=>{const s=Math.sin(t*3.5);A.scale.x=1+.5*s;Z.a[0].rotation.x=Z.a[1].rotation.x=-1.1;Z.a[0].rotation.z=.35-.2*s;Z.a[1].rotation.z=-.35+.2*s;Z.e[0].rotation.x=Z.e[1].rotation.x=-.9;Z.tor.rotation.y=Math.sin(t*1.5)*.08;nup(t)}}
 else if(type==='juggler'){Z=P(0xf1c9a5,0xe8574a,0x3b4a6a,0xc9a050,0,0xf2b632,undefined,'cap');const balls=[0xff5577,0xffd54a,0x5ad7ff].map(c=>{const b=new THREE.Mesh(new THREE.SphereGeometry(.035,8,6),M(c,c));G.add(b);return b});
  upd=t=>{const s=Math.sin(t*6);Z.a[0].rotation.x=-1.5+s*.3;Z.a[1].rotation.x=-1.5-s*.3;Z.e[0].rotation.x=Z.e[1].rotation.x=-.5;balls.forEach((b,i)=>{const ph=t*3.2+i*2.094;b.position.set(Math.sin(ph)*.15,.58+Math.abs(Math.cos(ph))*.3,.14)})}}
 else if(type==='puppet'){Z=P(0xe0ac82,0x6a3a8a,0x2a2a3a,0x3a2a20,0,0x6a3a8a,undefined,'beanie');const bar=new THREE.Mesh(new THREE.BoxGeometry(.2,.01,.03),M(0x8a5a35));bar.position.set(0,.74,.16);G.add(bar);const pp=mkPerson(0xf1c9a5,0xe8574a,0x2a4a7a,0x1a1a1a,0,0xf2b632,undefined,'cap');pp.g.scale.setScalar(.4);PEOPLE.splice(PEOPLE.indexOf(pp),1);pp.doll=1;/* 提線木偶是玩偶不是人：不列入「每一個人」的天氣穿著檢查 W8 */pp.g.position.set(0,.2,.16);G.add(pp.g);
  [-.07,0,.07].forEach(x=>{const st=new THREE.Mesh(new THREE.CylinderGeometry(.002,.002,.5,3),M(0xdddddd));st.position.set(x,.5,.16);G.add(st)});
  upd=t=>{Z.a[1].rotation.x=-1.6;Z.e[1].rotation.x=-.4;Z.a[0].rotation.x=-1.3+Math.sin(t*2)*.1;bar.rotation.z=Math.sin(t*3)*.15;bar.rotation.y=Math.sin(t*2)*.2;const s=Math.sin(t*5);pp.l[0].rotation.x=s*.8;pp.l[1].rotation.x=-s*.8;pp.a[0].rotation.z=-1.2+s*.3;pp.a[1].rotation.z=1.2-s*.3;pp.g.position.y=.2+Math.abs(s)*.04;pp.g.rotation.y=Math.sin(t*1.5)*.5}}
 else if(type==='singer'){Z=P(0xf1c9a5,0xb03a5a,0xb03a5a,0x5a3a22,1,0xb03a5a,'dress');addNotes();upd=t=>{Z.a[0].rotation.z=-1.1+Math.sin(t*2)*.15;Z.a[1].rotation.z=1.1-Math.sin(t*2)*.15;Z.hd.rotation.x=-.15+Math.sin(t*3)*.05;Z.tor.rotation.y=Math.sin(t*1.1)*.12;nup(t)}}
 else if(type==='statue'){const gd=0xd9b24a;Z=P(gd,gd,gd,0xb8902f,0,gd,undefined,'dome');const pd=new THREE.Mesh(new THREE.BoxGeometry(.26,.1,.26),M(0xb9b3a6));pd.position.y=.05;G.add(pd);Z.g.position.y=.1;
  upd=t=>{Z.a[1].rotation.z=2;Z.e[1].rotation.x=-.3;Z.a[0].rotation.z=.2;Z.tor.rotation.z=Math.sin(t*.8)*.02;Z.hd.rotation.y=Math.sin(t*.4)*.3}}
 else if(type==='dancer'){Z=P(0xf1c9a5,0xe8574a,0xe8574a,0x2a1d14,3,0xe8574a,'dress');upd=t=>{Z.g.rotation.y=t*2.2;Z.a[0].rotation.z=-1.4;Z.a[1].rotation.z=1.4;const s=Math.sin(t*6);Z.l[0].rotation.x=s*.4;Z.l[1].rotation.x=-s*.4;Z.k[0].rotation.x=Math.max(0,-s)*.6;Z.k[1].rotation.x=Math.max(0,s)*.6}}
 else if(type==='magician'){Z=P(0xf1c9a5,0x1a1a1a,0x1a1a1a,0x2a1d14,0,0x1a1a1a,undefined,'dome');const wd=new THREE.Mesh(new THREE.CylinderGeometry(.006,.006,.2,5),M(0x111111));wd.position.y=-.14;Z.e[1].add(wd);const sp=[0,1,2].map(()=>{const m=new THREE.Mesh(new THREE.SphereGeometry(.02,6,5),new THREE.MeshBasicMaterial({color:0xfff2a0}));G.add(m);return m});
  upd=t=>{Z.a[1].rotation.x=-1.2+Math.sin(t*4)*.3;Z.a[1].rotation.z=-.5;Z.e[1].rotation.x=-.5;Z.a[0].rotation.z=.3;sp.forEach((m,i)=>{const ph=t*4+i*2.09;m.position.set(.1+Math.cos(ph)*.08,.62+Math.sin(ph*1.3)*.08,.2+Math.sin(ph)*.05)})}}
 else if(type==='conductor'){Z=P(0xf1c9a5,0x1a1a1a,0x1a1a1a,0x2a1d14,0,0x1a1a1a,undefined,null);const bt=new THREE.Mesh(new THREE.CylinderGeometry(.004,.004,.2,4),M(0xf4f1e8));bt.position.y=-.14;Z.e[1].add(bt);upd=t=>{Z.a[1].rotation.x=-1.3+Math.sin(t*3.3)*.45;Z.e[1].rotation.x=-.5;Z.a[0].rotation.x=-.5+Math.sin(t*3.3+1)*.2;Z.tor.rotation.y=Math.sin(t*1.6)*.15}}
 else if(type==='clown'){Z=P(0xf1c9a5,0xe8574a,0x3f7fc0,0xf2b632,0,0x6a3a8a,undefined,'cap');const nz=new THREE.Mesh(new THREE.SphereGeometry(.02,6,5),M(0xe8202a));nz.position.set(0,-.005,.075);Z.hd.add(nz);upd=t=>{const s=Math.sin(t*5);Z.g.position.y=Math.abs(s)*.06;Z.a[0].rotation.z=-1.2+s*.3;Z.a[1].rotation.z=1.2-s*.3;Z.l[0].rotation.x=s*.5;Z.l[1].rotation.x=-s*.5}}
 else if(type==='acrobat'){Z=P(0xf1c9a5,0xb07ad0,0xb07ad0,0x2a1d14,2,0xb07ad0,undefined,null);upd=t=>{const f=(t*.45)%1,j=f<.5;Z.g.position.y=j?Math.sin(f*2*Math.PI)*.4:0;Z.g.rotation.x=j?-f*4*Math.PI:0;Z.a[0].rotation.z=-2.4;Z.a[1].rotation.z=2.4}}
 else if(type==='strongman'){Z=P(0xe0ac82,0xe0ac82,0x2f3a4f,0x1a1a1a,0,0xc0392b,undefined,null);const B=new THREE.Group(),br=new THREE.Mesh(new THREE.CylinderGeometry(.01,.01,.3,6),M(0x888888));br.rotation.z=Math.PI/2;B.add(br);[-.15,.15].forEach(x=>{const d=new THREE.Mesh(new THREE.CylinderGeometry(.05,.05,.02,10),M(0x222222));d.rotation.z=Math.PI/2;d.position.x=x;B.add(d)});G.add(B);upd=t=>{const s=(Math.sin(t*1.5)+1)/2;B.position.set(0,.3+s*.35,.02);Z.a[0].rotation.x=Z.a[1].rotation.x=-.3-s*2.6;Z.a[0].rotation.z=.2;Z.a[1].rotation.z=-.2}}
 else if(type==='vendor'){Z=P(0xf1c9a5,0xf4f1e8,0x2f3a4f,0x5a3a22,0,0x8a1f2a,undefined,'beanie');const bt=new THREE.Mesh(new THREE.CylinderGeometry(.015,.018,.1,6),M(0x2f5f2f));bt.position.y=-.12;Z.e[1].add(bt);upd=t=>{const s=Math.sin(t*1.2);Z.a[1].rotation.x=-1.2;Z.e[1].rotation.x=-.6;Z.e[1].rotation.z=Math.max(0,s)*.8;Z.a[0].rotation.x=-.8}}
 else if(type==='toaster'){const k=Math.floor(Math.random()*6);Z=P([0xf1c9a5,0xe0ac82,0xc68863][k%3],[0xe8574a,0x3f7fc0,0xf2b632,0x4fa36a,0x8a5fb0,0xf4f1e8][k],0x2f3a4f,0x2a1d14,k%4,0xc8553d,k%2?'skirt':undefined,k%3===0?'straw':null);const gl=new THREE.Mesh(new THREE.CylinderGeometry(.015,.012,.05,8),new THREE.MeshStandardMaterial({color:0xf4e6a0,roughness:.2,transparent:true,opacity:.8}));gl.name='飲料玻璃杯';/* 半透明是玻璃杯本來的樣子，不是離場中的人 */gl.position.y=-.12;Z.e[1].add(gl);const off=Math.random();upd=t=>{const c=((t*.17+off)%1)<.3,s=Math.sin(t*8);Z.a[1].rotation.x=c?-1.9+s*.1:-.5;Z.e[1].rotation.x=c?-.9:-.6;Z.a[0].rotation.x=0;Z.tor.rotation.y=Math.sin(t*.6+off*6)*.1}}
 else if(type==='talker'){const k=Math.floor(Math.random()*6);Z=P([0xf1c9a5,0xe0ac82,0xc68863][k%3],[0xe8574a,0x3f7fc0,0xf2b632,0x4fa36a,0x8a5fb0,0xf4f1e8][k],0x2f3a4f,[0x2a1d14,0x5a3a22,0xc9a050][k%3],k%4,0xc8553d,k%2?'skirt':undefined,k%3===0?'straw':null);const gl=new THREE.Mesh(new THREE.CylinderGeometry(.015,.012,.05,8),new THREE.MeshStandardMaterial({color:0xf4e6a0,roughness:.2,transparent:true,opacity:.8}));gl.name='飲料玻璃杯';/* 半透明是玻璃杯本來的樣子，不是離場中的人 */gl.position.y=-.12;Z.e[1].add(gl);const off=Math.random()*6;upd=t=>{const g=Math.sin(t*2.3+off),h=((t*.2+off)%1)<.25;Z.a[1].rotation.x=h?-1.9:-.7+g*.5;Z.e[1].rotation.x=h?-.9:-.8+g*.3;Z.a[0].rotation.x=-.3+Math.sin(t*1.7+off)*.35;Z.hd.rotation.y=Math.sin(t*.9+off)*.5;Z.g.position.y=Math.max(0,Math.sin(t*3+off*3))*.015}}
 else if(type==='bbq'){Z=P(0xe0ac82,0xf4f1e8,0x2f3a4f,0x2a1d14,0,0xf4f1e8,undefined,'beanie');const sk=new THREE.Mesh(new THREE.CylinderGeometry(.006,.006,.25,4),M(0x8a5a35));sk.position.y=-.12;Z.e[1].add(sk);upd=t=>{Z.a[1].rotation.x=-1+Math.sin(t*2)*.3;Z.e[1].rotation.x=-.6;Z.a[0].rotation.x=-.8;Z.tor.rotation.x=.15}}
 else{Z=P(0xe0ac82,0x3f7fc0,0x6a5a4a,0x2a1d14,0,0xc0392b,undefined,'beanie');const E=new THREE.Group();E.position.set(0,0,.3);[-.07,.07].forEach(x=>{const lg=new THREE.Mesh(new THREE.CylinderGeometry(.007,.007,.5,4),M(0x8a5a35));lg.position.set(x,.25,0);lg.rotation.x=-.15;E.add(lg)});const cv=new THREE.Mesh(new THREE.BoxGeometry(.2,.26,.01),M(0xfff6e0));cv.position.set(0,.34,.02);E.add(cv);[0xe8574a,0x3f7fc0,0xf2b632,0x4fa36a,0xb07ad0].forEach((c,i)=>{const d=new THREE.Mesh(new THREE.SphereGeometry(.018,6,5),M(c));d.position.set(-.07+i*.035,.3+((i*7)%3)*.04,.03);E.add(d)});G.add(E);
  upd=t=>{Z.a[1].rotation.x=-1.4+Math.sin(t*3)*.25;Z.a[1].rotation.z=-.2;Z.e[1].rotation.x=-.4;Z.a[0].rotation.x=-.6;Z.hd.rotation.y=Math.sin(t*.9)*.3}}
 G.add(Z.g);return{G,Z,upd}}
function mkBus(col){const G=new THREE.Group();bx(G,.95,.2,.22,col,0,.17,0);bx(G,.95,.03,.225,0xf4f1e8,0,.29,0);bx(G,.9,.07,.225,0x1d2a3a,0,.22,0).material=GLS;bx(G,.02,.12,.2,0x1d2a3a,.47,.2,0).material=GLS;
 [[-.3,-.11],[-.3,.11],[.3,-.11],[.3,.11]].forEach(p=>{const w=new THREE.Mesh(new THREE.CylinderGeometry(.045,.045,.04,10),M(0x1a1a1a));w.rotation.x=Math.PI/2;w.position.set(p[0],.045,p[1]);G.add(w)});G.traverse(o=>{o.castShadow=false});return G}
function mkTram(col){const mk=()=>{const G=new THREE.Group();bx(G,.8,.22,.22,col,0,.18,0);bx(G,.8,.03,.225,0xf4f1e8,0,.31,0);bx(G,.76,.07,.225,0x1d2a3a,0,.23,0).material=GLS;[-.2,.2].forEach(o=>[-.1,.1].forEach(z=>{const w=new THREE.Mesh(new THREE.CylinderGeometry(.04,.04,.03,10),M(0x1a1a1a));w.rotation.x=Math.PI/2;w.position.set(o,.04,z);G.add(w)}));bx(G,.12,.015,.1,0x555555,0,.37,0);G.traverse(o=>{o.castShadow=false});return G};return[mk(),mk()]}
const segD=(x,z,a,b)=>{const dx=b[0]-a[0],dz=b[1]-a[1],t=Math.max(0,Math.min(1,((x-a[0])*dx+(z-a[1])*dz)/(dx*dx+dz*dz||1)));return Math.hypot(x-a[0]-dx*t,z-a[1]-dz*t)};
function mkWV(L,vadj,sp){const ok=vadj.map((n,i)=>n.length?i:-1).filter(i=>i>=0);if(!ok.length)return null;const pick=(f,p)=>{const c=vadj[f].filter(n=>n!==p),cc=c.length?c:vadj[f];return cc[Math.floor(Math.random()*cc.length)]},a=ok[Math.floor(Math.random()*ok.length)],b=pick(a,-1);return{L,a,b,n2:pick(b,a),prev:-1,t:Math.random()*.5,sp,x:0,z:0,h:0,pick,trail:[]}}
function stepV(w,dt){const pp=w.L.pp,A=pp[w.a],B=pp[w.b],len=Math.hypot(B[0]-A[0],B[1]-A[1])||1;w.t+=w.sp*dt/len;if(w.t>=1){w.t-=1;w.prev=w.a;w.a=w.b;w.b=w.n2;w.n2=w.pick(w.b,w.a)}
 const A2=pp[w.a],B2=pp[w.b],C=pp[w.n2],P0=w.prev>=0?pp[w.prev]:null,l2=Math.hypot(B2[0]-A2[0],B2[1]-A2[1])||1,tn=(u,v)=>{const d=Math.hypot(v[0]-u[0],v[1]-u[1])||1;return[(v[0]-u[0])/d,(v[1]-u[1])/d]},t0=P0?tn(P0,B2):tn(A2,B2),t1=tn(A2,C),k=Math.min(l2*.55,.32)/* 轉彎曲率限制在路口附近：對向兩車道的軌跡不會在路段中間交疊 */,t=w.t,t2=t*t,t3=t2*t;
 w.x=(2*t3-3*t2+1)*A2[0]+(t3-2*t2+t)*k*t0[0]+(-2*t3+3*t2)*B2[0]+(t3-t2)*k*t1[0];w.z=(2*t3-3*t2+1)*A2[1]+(t3-2*t2+t)*k*t0[1]+(-2*t3+3*t2)*B2[1]+(t3-t2)*k*t1[1];
 const dx=(6*t2-6*t)*A2[0]+(3*t2-4*t+1)*k*t0[0]+(-6*t2+6*t)*B2[0]+(3*t2-2*t)*k*t1[0],dz=(6*t2-6*t)*A2[1]+(3*t2-4*t+1)*k*t0[1]+(-6*t2+6*t)*B2[1]+(3*t2-2*t)*k*t1[1];w.h=Math.atan2(dx,dz);
 const T=w.trail,l=T[T.length-1];if(!l||Math.hypot(w.x-l[0],w.z-l[1])>.04){T.push([w.x,w.z]);if(T.length>260)T.shift()}}
function trailPt(w,d){/* 沿行駛軌跡往回 d 的位置；軌跡還不夠長時沿車頭反方向直線外推 */const T=w.trail;let acc=0;const n=T.length;if(n){const a=T[n-1],dd=Math.hypot(w.x-a[0],w.z-a[1]);if(dd>=d){const f=d/(dd||1);return[w.x+(a[0]-w.x)*f,w.z+(a[1]-w.z)*f]}acc=dd;for(let i=n-1;i>0;i--){const p=T[i],q=T[i-1],s=Math.hypot(p[0]-q[0],p[1]-q[1]);if(acc+s>=d){const f=(d-acc)/(s||1);return[p[0]+(q[0]-p[0])*f,p[1]+(q[1]-p[1])*f]}acc+=s}}const e=n?T[0]:[w.x,w.z],r=d-acc,hx=n>1?T[1][0]-T[0][0]:Math.sin(w.h),hz=n>1?T[1][1]-T[0][1]:Math.cos(w.h),hl=Math.hypot(hx,hz)||1;return[e[0]-hx/hl*r,e[1]-hz/hl*r]}
function trailAt(w,d){const T=w.trail;let acc=0;for(let i=T.length-1;i>0;i--){const a=T[i],b=T[i-1],s=Math.hypot(a[0]-b[0],a[1]-b[1]);if(acc+s>=d){const f=(d-acc)/(s||1);return[a[0]+(b[0]-a[0])*f,a[1]+(b[1]-a[1])*f,Math.atan2(a[0]-b[0],a[1]-b[1])]}acc+=s}return[w.x,w.z,w.h]}
// 車輛互讓：同車道跟車保持距離＋路口一次只讓一輛車通過（避免公車、電車相撞後互相穿越）
const VEHS=[];let VEHN=0;
function vehPos(v){const w=v.w;if(v.mid){const f=trailPt(w,Math.max(0,v.mid-.04)),b=trailPt(w,v.mid+.04),h=Math.atan2(f[0]-b[0],f[1]-b[1]),m=[(f[0]+b[0])/2,(f[1]+b[1])/2];return[m[0]-Math.cos(h)*v.LO,m[1]+Math.sin(h)*v.LO]}return[w.x-Math.cos(w.h)*v.LO,w.z+Math.sin(w.h)*v.LO]}
function vehBlock(v){const w=v.w,L=w.L,pp=L.pp,R=L.res||(L.res={}),p=vehPos(v),fx=Math.sin(w.h),fz=Math.cos(w.h),clr=v.hl+.5;
 // 放掉已經遠離的路口
 for(const n in R)if(R[n]===v&&+n!==w.b){const q=pp[n];if(Math.hypot(p[0]-q[0],p[1]-q[1])>clr)delete R[n]}
 let blk=false;
 // 1) 前方有車（同車道或橫在前面）就停
 v.by=null;for(const o of VEHS){if(o===v||o.w.L!==L||(o.w.a===w.b&&o.w.b===w.a))continue;/* 同一段路對向車道不互擋 */const q=vehPos(o),dx=q[0]-p[0],dz=q[1]-p[1],ah=dx*fx+dz*fz;if(ah<=0)continue;const c=Math.abs(Math.cos(o.w.h-w.h)),sn=Math.sqrt(Math.max(0,1-c*c)),ea=o.hl*c+.09*sn,el=o.hl*sn+.09*c;if(ah>v.hl+ea+.12)continue;const lat=Math.abs(dx*fz-dz*fx);if(Math.cos(o.w.h-w.h)<-.7&&lat>.13)continue;/* 對向車道會車 */if(lat<.09+el){if(o.by===v&&v.id<o.id)continue;/* 互相擋住時編號小的先走 */blk=true;v.by=o;v.why='car';break}}
 // 2) 路口預約：接近下一個路口時先取得通行權
 if(!blk){const B=pp[w.b],rem=Math.hypot(B[0]-p[0],B[1]-p[1]);if(rem<clr+.15){const h=R[w.b];if(h&&h!==v){const q=vehPos(h),Bq=pp[w.b];if(Math.hypot(q[0]-Bq[0],q[1]-Bq[1])>h.hl+.38&&h.w.b!==w.b)delete R[w.b];else{blk=true;v.why='node'}}if(!blk)R[w.b]=v}}
 // 等待時讓出身後的路口；被前車擋住且尚未進入路口時，也讓出前方路口（避免互相卡死）
 if(blk){for(const n in R)if(R[n]===v&&+n!==w.b)delete R[n];if(v.why==='car'&&R[w.b]===v){const B=pp[w.b];if(Math.hypot(B[0]-p[0],B[1]-p[1])>v.hl+.3||(v.by&&v.by.w.b===w.b))delete R[w.b]/* 擋路的車也要進同一路口：把通行權讓給它 */}}
 return blk}
function addVeh(g,id,V,sp,sc){const L=LAY[id],pl=L.pz,vadj=L.adj.map((nb,a)=>nb.filter(b=>!pl||segD(pl.x,pl.z,L.pp[a],L.pp[b])>1.65)),w0=mkWV(L,vadj,sp);let w=w0;if(!w)return;for(let tr=0;tr<12;tr++){stepV(w,0);if(!VEHS.some(o=>o.w.L===L&&Math.hypot(o.w.x-w.x,o.w.z-w.z)<1.4))break;w=mkWV(L,vadj,sp)}/* 生成時避開其他車 */const parts=Array.isArray(V)?V:[V];parts.forEach(p=>{p.scale.setScalar(sc);g.add(p)});
 const vr={w,id:VEHN++,LO:L.road?L.road.asphalt/4:0,hl:.12*sc};{const bb=new THREE.Box3();parts.forEach(p=>bb.expandByObject(p));if(!bb.isEmpty()){const z=new THREE.Vector3();bb.getSize(z);vr.hl=Math.max(z.x,z.z)/2}}
 // 分節車輛（電車、雙節公車）：除最前一節外，其餘車廂拆成獨立零件，沿著行駛軌跡各自定位與轉向
 const JS=[];{let VB=null;parts[0].traverse(o=>{if(!VB&&o.userData&&o.userData.secs&&o.userData.secs.length>1)VB=o});
  if(VB){const S=VB.userData.secs,n=S.length,sl=VB.userData.sl,gp=VB.userData.gap;let yo=0;for(let o=VB;o&&o!==parts[0];o=o.parent)yo+=o.position.y;
   const lead=S[n-1];lead.position.x=0;for(let k=1;k<n;k++){const sec=S[n-1-k],P2=new THREE.Group();VB.remove(sec);sec.position.set(0,yo,0);P2.add(sec);P2.scale.setScalar(sc);g.add(P2);parts.push(P2);const jf=(sl/2+gp+(k-1)*(sl+gp))*sc;JS.push([jf,jf+sl*sc])}
   vr.mid=(n-1)*(sl+gp)/2*sc;/* 車身中點（供跟車判斷） */}}
 if(typeof S2vehLights==='function'){/* 車燈：最前一節車頭、最後一節車尾 */let VB=null;parts[0].traverse(o=>{if(!VB&&o.userData&&o.userData.secs)VB=o});const bb=new THREE.Box3();
  if(VB){const S=VB.userData.secs,lead=S[S.length-1],last=S.length>1?S[0]:lead;const m0=lead.children[0];if(m0&&m0.geometry&&m0.geometry.parameters){const gp=m0.geometry.parameters,yo=m0.position.y-gp.height/2;const fr=new THREE.Group();fr.position.y=yo;lead.add(fr);const rr=new THREE.Group();rr.position.y=yo;last.add(rr);S2vehLights(fr,rr,gp.width,gp.depth,gp.height,gp.width,/bus|tram/.test(VB.userData.kind||'')?2:1)}}
  else{const P0=parts[0];P0.updateMatrixWorld(true);const sv=P0.scale.x;P0.scale.setScalar(1);P0.rotation.set(0,0,0);P0.position.set(0,0,0);P0.updateMatrixWorld(true);bb.setFromObject(P0);const wp=new THREE.Vector3().setFromMatrixPosition(P0.matrixWorld);P0.scale.setScalar(sv);if(!bb.isEmpty()){const z=new THREE.Vector3(),c=new THREE.Vector3();bb.getSize(z);bb.getCenter(c);const G2=new THREE.Group();G2.position.set(c.x-wp.x,bb.min.y-wp.y,c.z-wp.z);P0.add(G2);S2vehLights(G2,null,z.x,z.z,z.y)}}}VEHS.push(vr);vr.parts=parts;vr.sl=(JS.length?(JS[0][1]-JS[0][0]):vr.hl*2);parts.forEach(p=>p.userData.skipAudit=1);w.hl=vr.hl;
 live.push(t=>{vr.why='';if(S2block(w,t,sc))vr.why='light/ped';else if(!vehBlock(vr))stepV(w,DT);/* 解卡：被其他車或路口擋住超過 20 秒，就把這輛車移到附近沒有車的路段重新出發（避免互相卡死） */if(vr.why==='car'||vr.why==='node'){vr.bt=(vr.bt||0)+DT;if(vr.bt>20){vr.bt=0;let nw=null;for(let tr=0;tr<30&&!nw;tr++){const c=mkWV(L,vadj,sp);if(!c)break;stepV(c,0);if(!VEHS.some(o=>o!==vr&&o.w.L===L&&Math.hypot(o.w.x-c.x,o.w.z-c.z)<1.4))nw=c}if(nw){const R=L.res||{};for(const n in R)if(R[n]===vr)delete R[n];VEHS.forEach(o=>{if(o.by===vr)o.by=null});const hl=w.hl;Object.assign(w,nw);w.hl=hl;w.trail=[];vr.by=null;vr.respawn=(vr.respawn||0)+1}}}else vr.bt=0;const LO=L.road?L.road.asphalt/4:0;// 靠右行駛：偏離道路中線 1/4 路寬
 parts.forEach((p,j)=>{let q;if(!j)q=[w.x,w.z,w.h];else if(JS[j-1]){const f=trailPt(w,JS[j-1][0]),b=trailPt(w,JS[j-1][1]);q=[(f[0]+b[0])/2,(f[1]+b[1])/2,Math.atan2(f[0]-b[0],f[1]-b[1])]}else q=trailAt(w,.95*sc);const fx=Math.sin(q[2]),fz=Math.cos(q[2]);{const px=q[0]-fz*LO,pz=q[1]+fx*LO;if(typeof S2lift==='function'){const hl=vehHL(p),hF=S2lift(id,px+fx*hl,pz+fz*hl),hB=S2lift(id,px-fx*hl,pz-fz*hl),hC=S2lift(id,px,pz);/* [Claude] 上拱橋：前後輪各貼橋面，車身依坡度俯仰 */p.position.set(px,.34+Math.max((hF+hB)/2,hC-.03),pz);p.rotation.z=Math.atan2(hF-hB,2*hl)}else p.position.set(px,.34,pz)}p.rotation.y=q[2]-Math.PI/2})})}
function vehHL(p){if(p.userData.hl!==undefined)return p.userData.hl;const r=p.rotation.clone();p.rotation.set(0,0,0);p.updateMatrixWorld(true);const bb=new THREE.Box3(),tb=new THREE.Box3();p.traverse(o=>{if(!o.isMesh||o.userData.skipAudit||!o.geometry||(o.material&&o.material.blending===THREE.AdditiveBlending))return;o.geometry.computeBoundingBox();tb.copy(o.geometry.boundingBox).applyMatrix4(o.matrixWorld);bb.union(tb)});p.rotation.copy(r);p.updateMatrixWorld(true);return p.userData.hl=bb.isEmpty()?.15:(bb.max.x-bb.min.x+(bb.max.z-bb.min.z)>0?Math.max(bb.max.x-bb.min.x,bb.max.z-bb.min.z):.3)/2*.8}
function mkSpec(i,off){const Z=mkPerson([0xf1c9a5,0xe0ac82,0xc68863,0x8d5a3c][i%4],[0xe8574a,0x3f7fc0,0xf2b632,0x4fa36a,0x8a5fb0,0xf4f1e8][i%6],[0x2f3a4f,0x3b4a6a,0x6a5a4a][i%3],[0x2a1d14,0x5a3a22,0xc9a050,0x1a1a1a][i%4],i%4,0xc8553d,i%3===1?'skirt':undefined,i%5===0?'straw':null);
 return{Z,upd:t=>{const c=((t*.11+off)%1)<.22,s=Math.sin(t*14+off*9);Z.a[0].rotation.x=c?-1.2+s*.12:0;Z.a[1].rotation.x=c?-1.2-s*.12:0;Z.a[0].rotation.z=c?.5:0;Z.a[1].rotation.z=c?-.5:0;Z.e[0].rotation.x=Z.e[1].rotation.x=c?-.9:0;Z.tor.rotation.y=Math.sin(t*.7+off*5)*.05}}}
function plaza(g,id,k,pz,rn){const pd=new THREE.Mesh(new THREE.CylinderGeometry(1.4,1.4,.03,36),new THREE.MeshStandardMaterial({color:0xd8cdb4,roughness:.9,polygonOffset:true,polygonOffsetFactor:-4,polygonOffsetUnits:-4}));pd.position.set(pz.x,.345,pz.z);pd.receiveShadow=true;g.add(pd);
 const rim=new THREE.Mesh(new THREE.TorusGeometry(1.4,.03,6,40),M(0xa89a7a));rim.rotation.x=Math.PI/2;rim.position.set(pz.x,.36,pz.z);g.add(rim);
 const types=({p:['puppet','violin','juggler'],v:['violin','singer','statue'],b:['violin','dancer','magician'],k:['accordion','painter','juggler'],c:['puppet','accordion','painter']})[id],a0=rn()*6.283;
 types.forEach((ty,i)=>{const a=a0+i*2.094,dx=Math.cos(a),dz=Math.sin(a),B=mkBusker(ty);B.G.scale.setScalar(PSC);B.G.position.set(pz.x+dx*.5,.345,pz.z+dz*.5);B.G.rotation.y=Math.atan2(dx,dz);g.add(B.G);BUSK.push(B);(EVP['pz_'+id]||(EVP['pz_'+id]=[])).push({o:B.G,Z:B.Z,c:'perf'});/* 市區廣場表演區：露天街頭藝人與圍觀的人 */
  [-1,1].forEach((sd,j)=>{const S=mkSpec(i*2+j+k,rn());(EVP['pz_'+id]||(EVP['pz_'+id]=[])).push({o:S.Z.g,Z:S.Z,c:'crowd'});S.Z.g.scale.setScalar(PSC);S.Z.g.position.set(pz.x+dx*1.05-dz*sd*.3,.345,pz.z+dz*1.05+dx*sd*.3);S.Z.g.rotation.y=Math.atan2(-dx,-dz);g.add(S.Z.g);BUSK.push(S)})});
 PLAZA.push({id,g,x:pz.x,z:pz.z});LAY[id].pz=pz}
const sea=new THREE.Mesh(new THREE.CircleGeometry(300,48),new THREE.MeshBasicMaterial({color:0x4a6a9a,transparent:true,opacity:.85}));sea.rotation.x=-Math.PI/2;sea.position.y=-3.2;sc.add(sea);
const CTX=(()=>{const c=document.createElement('canvas');c.width=c.height=128;const x=c.getContext('2d'),g=x.createRadialGradient(64,64,4,64,64,62);g.addColorStop(0,'rgba(255,255,255,.95)');g.addColorStop(.55,'rgba(255,255,255,.5)');g.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=g;x.fillRect(0,0,128,128);return new THREE.CanvasTexture(c)})();
function cloud(x,y,z,k){if(y>-1&&inP(x,z))return;const g=new THREE.Group();for(let i=0;i<10;i++){const a=i/10*6.283,r=(i%3)*k*.9,sp=new THREE.Sprite(new THREE.SpriteMaterial({map:CTX,transparent:true,opacity:.5,depthWrite:false,color:i%3===0?0xdbe6f4:0xffffff}));sp.position.set(Math.cos(a)*r,(i%2)*.3*k-(i%3===0?.5*k:0),Math.sin(a)*r*.6);sp.scale.setScalar(k*(3+i%4));g.add(sp)}g.position.set(x,y,z);sc.add(g);clouds.push(g)}
let q=11;const rr=()=>(q=(q*9301+49297)%233280)/233280;
/* 白雲已移除（會遮蔽景物） */for(let i=0;i<10;i++){rr();rr();rr();rr()}
/* 島下方的低空雲霧也移除（城市邊緣會蒙上一層霧） */for(let i=0;i<10;i++){rr();rr();rr();rr()}
const lg=new THREE.ExtrudeGeometry(new THREE.Shape(poly.map(p=>new THREE.Vector2(p[0],p[1]))),{depth:8,bevelEnabled:false});lg.rotateX(Math.PI/2);const lm=new THREE.Mesh(lg,[M(0x3f8c47),M(0x7a5a3c)]);lm.receiveShadow=true;sc.add(lm);
const wpt=(id,end)=>{const c=CT.find(q=>q.id===id),a=RVP[id],p=a[end?a.length-1:0];return[p.x+c.x,p.z+c.z]};
const DANC=[[[-40.5,3.4],[-33,4.2],[-24,.5],[-16,-2.5],[-10,-3.8],wpt('v',0)],[wpt('v',1),[8,-1.1],wpt('k',0)],[wpt('k',1),[27,1.7],wpt('b',0)],[wpt('b',1),[30,20.5],[28.6,25]]],DANP=[];
DANC.forEach(pts=>{const cu=new THREE.CatmullRomCurve3(pts.map(p=>new THREE.Vector3(p[0],0,p[1])));cu.getPoints(60).forEach(p=>DANP.push(p));
 const bank=new THREE.Mesh(new THREE.TubeGeometry(cu,60,.45,6),M(0xcdbf8a));bank.scale.y=.03;bank.position.y=.035;sc.add(bank);
 const wm=new THREE.Mesh(new THREE.TubeGeometry(cu,60,.3,6),new THREE.MeshBasicMaterial({map:WT,transparent:true,opacity:.92,polygonOffset:true,polygonOffsetFactor:-3,polygonOffsetUnits:-3}));wm.scale.y=.03;wm.position.y=.06;sc.add(wm)});
function mkAnimal(kind){const G=new THREE.Group();let upd=()=>{};
 if(kind==='elephant'){const gr=0x8f9aa6,B=new THREE.Mesh(new THREE.SphereGeometry(.32,12,10),M(gr));B.scale.set(1.3,1,1);B.position.y=.42;G.add(B);const H=new THREE.Mesh(new THREE.SphereGeometry(.18,10,8),M(gr));H.position.set(.42,.55,0);G.add(H);
  const tr=new THREE.Group();tr.position.set(.58,.5,0);const tk=new THREE.Mesh(new THREE.CylinderGeometry(.05,.03,.4,8),M(gr));tk.position.y=-.2;tr.add(tk);G.add(tr);
  [-1,1].forEach(s=>{const ear=new THREE.Mesh(new THREE.CircleGeometry(.14,10),new THREE.MeshStandardMaterial({color:0x9aa5b1,side:THREE.DoubleSide}));ear.position.set(.38,.6,s*.17);ear.rotation.y=Math.PI/2;G.add(ear);const tu=new THREE.Mesh(new THREE.ConeGeometry(.02,.14,5),M(0xf4f1e8));tu.position.set(.55,.42,s*.07);tu.rotation.z=-1.2;G.add(tu)});
  [[.25,.12],[.25,-.12],[-.25,.12],[-.25,-.12]].forEach(p=>{const l=new THREE.Mesh(new THREE.CylinderGeometry(.07,.07,.3,8),M(gr));l.position.set(p[0],.15,p[1]);G.add(l)});
  upd=t=>{tr.rotation.z=Math.sin(t*2)*.5+.3;B.position.y=.42+Math.abs(Math.sin(t*1.2))*.03}}
 else{const tn=0xd9a85a,B=new THREE.Mesh(new THREE.CylinderGeometry(.09,.1,.38,8),M(tn));B.rotation.z=Math.PI/2;B.position.y=.2;G.add(B);const mane=new THREE.Mesh(new THREE.SphereGeometry(.13,10,8),M(0x8a5a22));mane.position.set(.22,.26,0);G.add(mane);const hd=new THREE.Mesh(new THREE.SphereGeometry(.09,8,6),M(tn));hd.position.set(.3,.25,0);G.add(hd);
  const tail=new THREE.Mesh(new THREE.CylinderGeometry(.012,.012,.25,5),M(tn));tail.position.set(-.3,.28,0);tail.rotation.z=1;G.add(tail);[[.14,.06],[.14,-.06],[-.14,.06],[-.14,-.06]].forEach(p=>{const l=new THREE.Mesh(new THREE.CylinderGeometry(.03,.025,.16,6),M(tn));l.position.set(p[0],.08,p[1]);G.add(l)})}
 G.traverse(o=>{o.castShadow=false});return{G,upd}}
function smokeUp(G,x,y,z){const sp=[0,1,2].map(i=>{const m=new THREE.Sprite(new THREE.SpriteMaterial({map:CTX,color:0xbbbbbb,transparent:true,opacity:.4,depthWrite:false}));m.scale.setScalar(.35);G.add(m);return m});return{upd:t=>sp.forEach((m,i)=>{const f=(t*.3+i/3)%1;m.position.set(x+Math.sin(f*5+i)*.08,y+f*.9,z);m.material.opacity=.4*(1-f);m.scale.setScalar(.25+f*.35)})}}
function mkSeat(i,off){const S=mkSpec(i,off),Z=S.Z;Z.l[0].rotation.x=Z.l[1].rotation.x=-1.45;Z.k[0].rotation.x=Z.k[1].rotation.x=1.5;const u=S.upd;S.upd=t=>{u(t);Z.l[0].rotation.x=Z.l[1].rotation.x=-1.45;Z.k[0].rotation.x=Z.k[1].rotation.x=1.5};return S}
function stripeTex(c1,c2,n){const c=document.createElement('canvas');c.width=256;c.height=16;const x=c.getContext('2d');for(let i=0;i<n;i++){x.fillStyle=i%2?c2:c1;x.fillRect(i*256/n,0,256/n+1,16)}return new THREE.CanvasTexture(c)}
/* 用自己的隨機數產生天氣才出現的排隊客人，不動到全島共用的 Math.random 序列：後面生成的人、車位置和修改前完全一樣 */
function ownRng(seed,f){const R0=Math.random;let s=seed;Math.random=()=>(s=(s*9301+49297)%233280)/233280;try{f()}finally{Math.random=R0}}
const EVG={},EVP={};function mkEvent(id){const E=EVT[id],G=new THREE.Group();EVG[id]=G;G.position.set(E.x,0,E.z);sc.add(G);const disc=new THREE.Mesh(new THREE.CylinderGeometry(2.6,2.6,.05,40),M({p:0xd8d0bc,v:0xb8d49a,k:0xe3cf9a,b:0xd9c6a0,c:0xe0cfae}[id]));disc.position.y=.025;disc.receiveShadow=true;G.add(disc);
 /* 天氣行為分類（EVP）：perf＝露天表演者、crowd＝露天觀眾與客人、covered＝在舞台頂棚或攤位頂下、indoor＝帳篷內不受天氣影響、queue＝只在雨、雪、強風時出現：在有頂攤位前排隊的客人 */let pc='perf',scl='crowd';const EV=EVP[id]=[];
 const put=(B,x,y,z,ry)=>{B.G.position.set(x,y,z);B.G.rotation.y=ry||0;G.add(B.G);BUSK.push(B);EV.push({o:B.G,Z:B.Z,c:pc})},spec=(S,x,y,z,ry)=>{S.Z.g.position.set(x,y,z);S.Z.g.rotation.y=ry||0;G.add(S.Z.g);BUSK.push(S);EV.push({o:S.Z.g,Z:S.Z,c:scl})},fac=(x,z,tx,tz)=>Math.atan2(tx-x,tz-z);let n=0;
 const bulbs=(y0,w,k,z,dip)=>{for(let i=0;i<k;i++){const m=new THREE.Mesh(new THREE.SphereGeometry(.04,6,5),S2LAMP);m.userData.bulb=1;m.position.set(-w/2+i*w/(k-1),y0-Math.sin(i/(k-1)*Math.PI)*dip,z);G.add(m)}};
 if(id==='p'){const f=new THREE.Mesh(new THREE.CylinderGeometry(.35,.4,.12,16),M(0xb9b3a6));f.position.y=.1;G.add(f);const wt=new THREE.Mesh(new THREE.CylinderGeometry(.3,.3,.02,16),new THREE.MeshStandardMaterial({color:0x6cc0ee,roughness:.2}));wt.position.y=.17;G.add(wt);cy(G,.04,.06,.4,8,0xb9b3a6,0,.35,0);
  const jets=[0,1,2,3].map(i=>{const m=new THREE.Mesh(new THREE.SphereGeometry(.03,6,5),new THREE.MeshBasicMaterial({color:0xbfe6ff}));G.add(m);return m});BUSK.push({upd:t=>jets.forEach((m,i)=>{const f=(t*.8+i/4)%1,a=i*1.57;m.position.set(Math.cos(a)*f*.3,.5+Math.sin(f*Math.PI)*.35,Math.sin(a)*f*.3)})});
  ['puppet','violin','juggler','magician','accordion'].forEach((ty,i)=>{const a=i*1.2566+.3,dx=Math.sin(a),dz=Math.cos(a);put(mkBusker(ty),dx*1.15,.05,dz*1.15,a);[-1,1].forEach((sd,j)=>spec(mkSpec(n++,Math.random()),dx*1.95-dz*sd*.35,.05,dz*1.95+dx*sd*.35,a+Math.PI))});
  for(let i=0;i<5;i++){const m=new THREE.Mesh(new THREE.SphereGeometry(.12,8,6),M([0xe8574a,0xf2b632,0x4fa36a,0x5b8fd9,0xb07ad0][i],[0xe8574a,0xf2b632,0x4fa36a,0x5b8fd9,0xb07ad0][i]));m.position.set(-2+i*.12,1.1+(i%2)*.15,-2.1);G.add(m);cy(G,.004,.004,1.05,3,0xdddddd,-2+i*.12,.55+(i%2)*.07,-2.1)}}
 else if(id==='v'){bx(G,2.6,.16,1.1,0x8a6a4a,0,.13,-1.6);bx(G,2.7,1.2,.08,0x2a3a6a,0,.77,-2.15);bx(G,2.7,.08,1.3,0xd9b24a,0,1.38,-1.6);[-1.3,1.3].forEach(x=>bx(G,.06,1.2,.06,0xf4f1e8,x,.77,-1.05));
  pc='covered';/* 舞台有頂棚：樂團在雨中照常演出 */['violin','violin','violin','violin'].forEach((ty,i)=>put(mkBusker(ty),-1+i*.67,.21,-1.2,0));put(mkBusker('conductor'),0,.21,-.98,0);['violin','violin','singer','violin','violin'].forEach((ty,i)=>put(mkBusker(ty),-1.2+i*.6,.21,-1.7,0));
  const fl=new THREE.Mesh(new THREE.CylinderGeometry(.85,.85,.03,28),M(0xc9a26a));fl.position.set(0,.06,.45);G.add(fl);
  for(let i=0;i<3;i++){const C=new THREE.Group(),A=mkPerson(0xf1c9a5,0x2a2a3a,0x1a1a1a,0x3a2a20,0,0x1a1a1a,undefined,'dome'),Bq=mkPerson(0xe0ac82,[0xe8574a,0x4fa36a,0x8a5fb0][i],[0xe8574a,0x4fa36a,0x8a5fb0][i],0x5a3a22,2,0xe8574a,'dress',null);A.g.position.set(-.1,0,0);A.g.rotation.y=Math.PI/2;Bq.g.position.set(.1,0,0);Bq.g.rotation.y=-Math.PI/2;C.add(A.g,Bq.g);G.add(C);EV.push({o:C,Zs:[A,Bq],c:'perf'});/* 露天舞池的華爾滋舞者 */
   BUSK.push({upd:t=>{const a=t*.6+i*2.1,s=Math.sin(t*5+i);C.position.set(Math.cos(a)*.4,.08+Math.abs(s)*.02,.45+Math.sin(a)*.3);C.rotation.y=t*1.8+i;A.a[1].rotation.x=-1.3;A.a[0].rotation.z=.9;Bq.a[0].rotation.x=-1.3;Bq.a[1].rotation.z=-.9;A.l[0].rotation.x=s*.4;A.l[1].rotation.x=-s*.4;Bq.l[0].rotation.x=-s*.4;Bq.l[1].rotation.x=s*.4}})}
  [-1,1].forEach(sd=>{for(let r=0;r<3;r++)for(let c=0;c<2;c++){const x=sd*(1.75+c*.42),z=-.3+r*.65;bx(G,.3,.18,.3,0x8a6a4a,x,.14,z);bx(G,.3,.2,.04,0x8a6a4a,x,.3,z+(sd>0?-.14:-.14));spec(mkSeat(n++,Math.random()),x,.18,z,fac(x,z,0,-1.6))}});
  for(let i=0;i<10;i++){const x=-1.8+i*.4,z=1.55+(i%2)*.4;spec(mkSpec(n++,Math.random()),x,.05,z,Math.PI+(i-4.5)*.05)}
  bulbs(1.65,4.4,16,-.4,.25);bulbs(1.45,4.4,16,.9,.2)}
 else if(id==='k'){pc=scl='indoor';/* 馬戲大帳篷：室內 */const tx=stripeTex('#e8574a','#fff3d6',16),tm=new THREE.MeshStandardMaterial({map:tx,roughness:.9,side:THREE.DoubleSide});const rf=new THREE.Mesh(new THREE.ConeGeometry(2.5,1,32,1,true),tm);rf.position.set(0,2.55,0);G.add(rf);const sk=new THREE.Mesh(new THREE.CylinderGeometry(2.4,2.4,.28,32,1,true),tm);sk.position.set(0,2,0);G.add(sk);
  for(let i=0;i<7;i++){const a=i/7*6.283;cy(G,.04,.04,2,6,0xf4f1e8,Math.sin(a)*2.4,1,Math.cos(a)*2.4)}cy(G,.02,.02,.6,5,0xf4f1e8,0,3.3,0);const fg=new THREE.Mesh(new THREE.PlaneGeometry(.3,.18),new THREE.MeshBasicMaterial({color:0xf2c230,side:THREE.DoubleSide}));fg.position.set(.16,3.5,0);G.add(fg);
  const ring=new THREE.Mesh(new THREE.CylinderGeometry(1.05,1.05,.03,32),M(0xe8d39a));ring.position.set(0,.06,0);G.add(ring);const rb=new THREE.Mesh(new THREE.TorusGeometry(1.05,.04,6,36),M(0xe8574a));rb.rotation.x=Math.PI/2;rb.position.set(0,.08,0);G.add(rb);
  const net=new THREE.Mesh(new THREE.CylinderGeometry(.95,.95,.01,24),new THREE.MeshBasicMaterial({color:0x9ad3f0,transparent:true,opacity:.25}));net.position.set(0,.55,0);G.add(net);
  const L=.75,px=[-.7,.7],pv=px.map(x=>{const g=new THREE.Group();g.position.set(x,2.05,0);G.add(g);[-.12,.12].forEach(o=>{const r=new THREE.Mesh(new THREE.CylinderGeometry(.008,.008,L,4),M(0xdddddd));r.position.set(0,-L/2,o);g.add(r)});const b=new THREE.Mesh(new THREE.CylinderGeometry(.015,.015,.3,6),M(0xb8902f));b.rotation.x=Math.PI/2;b.position.y=-L;g.add(b);return g});
  const fl=mkPerson(0xf1c9a5,0xb07ad0,0xb07ad0,0x2a1d14,2,0xb07ad0,undefined,null),ct=mkPerson(0xe0ac82,0xe8574a,0xe8574a,0x1a1a1a,0,0xe8574a,undefined,null);G.add(fl.g);G.add(ct.g);
  BUSK.push({upd:t=>{const th=[Math.sin(t*1.5)*.5,Math.sin(t*1.5+3.14)*.5];pv.forEach((g,i)=>g.rotation.z=th[i]);const bp=i=>[px[i]+Math.sin(th[i])*L,2.05-Math.cos(th[i])*L],A=bp(0),B=bp(1),ph=(t%8)/8,hang=(Z,p,sg)=>{Z.g.position.set(p[0],p[1]-.7,0);Z.g.rotation.set(0,0,Math.sin(th[sg])*.3);Z.a[0].rotation.x=Z.a[1].rotation.x=-3;Z.l[0].rotation.x=Z.l[1].rotation.x=Math.sin(t*3)*.15};
   hang(ct,B,1);if(ph<.375)hang(fl,A,0);else if(ph<.5){const f=(ph-.375)/.125;fl.g.position.set(A[0]+(B[0]-A[0])*f,A[1]-.7+(B[1]-A[1])*f+Math.sin(f*Math.PI)*.4,0);fl.g.rotation.set(-f*6.283,0,0);fl.a[0].rotation.x=fl.a[1].rotation.x=-.5}else hang(fl,B,1)}});
  const hp=new THREE.Mesh(new THREE.TorusGeometry(.3,.025,6,20),new THREE.MeshStandardMaterial({color:0xff7a1a,emissive:0xff5a00,emissiveIntensity:1.2}));hp.rotation.y=Math.PI/2;hp.position.set(.7,.62,.45);G.add(hp);cy(G,.01,.01,.35,4,0x888888,.7,.2,.45);
  const el=mkAnimal('elephant');el.G.position.set(-1.35,.06,.2);el.G.rotation.y=fac(-1.35,.2,0,0);G.add(el.G);cy(G,.22,.25,.14,12,0xe8574a,-1.1,.13,.2);BUSK.push(el);
  const li=mkAnimal('lion');G.add(li.G);BUSK.push({upd:t=>{const v=(t%10)/10,d=v<.5?1:-1,f=d>0?v*2:(1-v)*2;li.G.position.set(1.4-1.25*f,.06+Math.sin(f*Math.PI)*.45,.45);li.G.rotation.y=d>0?Math.PI:0}});
  put(mkBusker('clown'),-.4,.06,.55,Math.PI);put(mkBusker('strongman'),-.45,.06,-.55,0);put(mkBusker('juggler'),.1,.06,-.75,0);
  for(let i=0;i<16;i++){const a=.45+i*.37;if(a>5.9)break;spec(mkSpec(n++,Math.random()),Math.sin(a)*1.75,.05,Math.cos(a)*1.75,a+Math.PI)}}
 else if(id==='b'){pc='crowd';/* 露天長桌、酒桶旁的客人 */[[-.95,.1],[.95,.1]].forEach(([x,z])=>{bx(G,1.5,.06,.5,0x8a5a35,x,.38,z);[-.65,.65].forEach(o=>bx(G,.05,.36,.4,0x6a4a32,x+o,.19,z));bx(G,1.5,.04,.2,0x6a4a32,x,.22,z+.42);bx(G,1.5,.04,.2,0x6a4a32,x,.22,z-.42);for(let i=0;i<5;i++){cy(G,.018,.014,.06,8,0xf4e6a0,x-.6+i*.3,.44,z+(i%2?.1:-.1));cy(G,.05,.05,.01,10,0xf4f1e8,x-.55+i*.28,.42,z)}cy(G,.02,.02,.14,6,0x2f5f2f,x,.47,z);
   [[-.5,.55],[0,.55],[.5,.55],[-.5,-.35],[0,-.35],[.5,-.35]].forEach(([ox,oz])=>put(mkBusker('talker'),x+ox*1.2,.06,z+oz,fac(x+ox*1.2,z+oz,x,z)))});
  [[-.1,1.5],[-1.9,1.2],[1.9,1.2],[0,-1.2]].forEach(([x,z])=>{cy(G,.24,.24,.5,12,0x6a4a2a,x,.3,z);cy(G,.27,.27,.03,12,0x8a5a35,x,.56,z);cy(G,.02,.02,.1,6,0xf4e6a0,x,.63,z);for(let k=0;k<3;k++){const a=k*2.1+.5;put(mkBusker('talker'),x+Math.sin(a)*.6,.06,z+Math.cos(a)*.6,fac(x+Math.sin(a)*.6,z+Math.cos(a)*.6,x,z))}});
  pc='perf';/* 露天烤肉架 */[[1.7,-1.5],[2.1,-.7]].forEach(([x,z])=>{bx(G,.7,.22,.3,0x2a2a2a,x,.25,z);const co=new THREE.Mesh(new THREE.PlaneGeometry(.62,.24),new THREE.MeshBasicMaterial({color:0xff6a1a}));co.rotation.x=-Math.PI/2;co.position.set(x,.37,z);G.add(co);for(let i=0;i<4;i++){cy(G,.006,.006,.3,4,0x8a5a35,x-.22+i*.15,.4,z).rotation.z=Math.PI/2;bx(G,.06,.04,.04,0x6a2a1a,x-.22+i*.15,.43,z)}put(mkBusker('bbq'),x,.06,z-.35,0);BUSK.push(smokeUp(G,x,.5,z))});
  pc='covered';/* 有頂的酒攤 */[-1.5,-.4,.7].forEach((x,i)=>{bx(G,1,.35,.4,0x8a5a35,x,.22,-1.95);const c=[0xe8574a,0x4fa36a,0xf2b632][i],cp=new THREE.Mesh(new THREE.ConeGeometry(.78,.45,4),M(c));cp.rotation.y=Math.PI/4;cp.position.set(x,1.1,-1.95);G.add(cp);[-.45,.45].forEach(o=>bx(G,.04,.9,.04,0xf4f1e8,x+o,.5,-1.75));cy(G,.17,.17,.3,10,0x6a4a2a,x+.65,.2,-1.95);put(mkBusker('vendor'),x,.06,-2.3,0)});
  pc='queue';/* 下雨、下雪、強風時才出來：在酒攤前排隊的客人（攤位照常營業；他們站在頂棚外，下雨要撐傘或穿雨衣） */ownRng(11,()=>[-1.5,-.4,.7].forEach((x,i)=>{put(mkBusker('talker'),x-.12,.06,-1.12,Math.PI);if(i!==1)put(mkBusker('talker'),x+.22,.06,-.82,fac(x+.22,-.82,x,-1.95))}));
  pc='perf';put(mkBusker('violin'),-2.15,.06,.9,Math.PI/3);put(mkBusker('accordion'),-1.85,.06,1.45,Math.PI/3);
  for(let i=0;i<12;i++){const m=new THREE.Mesh(new THREE.ConeGeometry(.07,.16,3),M([0xe8574a,0xf4f1e8,0x4fa36a][i%3]));m.position.set(-2.2+i*.4,1.5-Math.sin(i/11*Math.PI)*.15,-1.4);m.rotation.x=Math.PI;G.add(m)}bulbs(1.7,4.4,16,.4,.25);sgn(G,'品酒嘉年華','#8a1f2a',1.9)}
  else if(id==='c'){for(let i=0;i<6;i++)for(let j=0;j<6;j++)bx(G,.34,.04,.34,(i+j)%2?0x3a2a2a:0xf0e4c8,-.85+i*.34,.07,-.85+j*.34);
   scl='perf';/* 真人棋子 */[[0,0],[1,0],[2,1],[4,0],[5,1],[0,5],[2,4],[3,5],[5,5]].forEach(([i,j],k)=>spec(mkSpec(n++,Math.random()),-.85+i*.34,.09,-.85+j*.34,k%2?0:Math.PI));
   const st=stripeTex('#b83a4b','#fff3d6',8),sm=new THREE.MeshStandardMaterial({map:st,roughness:.9,side:THREE.DoubleSide});
   pc='covered';/* 有頂的市集攤位 */[-1.5,-.5,.5,1.5].forEach((x,i)=>{bx(G,.8,.3,.4,0x8a5a35,x,.2,-1.95);const rf=new THREE.Mesh(new THREE.ConeGeometry(.62,.4,4),sm);rf.rotation.y=Math.PI/4;rf.position.set(x,1.05,-1.95);G.add(rf);[-.36,.36].forEach(o=>bx(G,.04,.85,.04,0xf4f1e8,x+o,.5,-1.78));put(mkBusker(i%2?'vendor':'talker'),x,.06,-2.3,0)});
   pc='queue';/* 天氣不好時在市集攤位前買東西的客人 */ownRng(23,()=>[-1.5,-.5,.5,1.5].forEach((x,i)=>put(mkBusker('talker'),x+(i%2?.14:-.14),.06,-1.2,Math.PI)));
   [-2.1,2.1].forEach(px=>{cy(G,.025,.025,2.2,6,0xf4f1e8,px,1.1,-.2);const fl=new THREE.Mesh(new THREE.PlaneGeometry(.55,.55),new THREE.MeshBasicMaterial({color:0xb83a4b,side:THREE.DoubleSide}));fl.position.set(px,1.85,-.2);G.add(fl);for(let k=0;k<5;k++){const a=k/5*6.283,pm=new THREE.Mesh(new THREE.SphereGeometry(.06,8,6),new THREE.MeshBasicMaterial({color:0xfff3d6}));pm.position.set(px+Math.sin(a)*.14,1.85+Math.cos(a)*.14,-.17);G.add(pm)}});
   pc='perf';scl='crowd';put(mkBusker('violin'),-1.5,.06,.9,Math.PI/3);put(mkBusker('accordion'),1.5,.06,.9,-Math.PI/3);put(mkBusker('juggler'),0,.06,1.45,Math.PI);put(mkBusker('magician'),-.95,.06,1.3,fac(-.95,1.3,0,0));
   for(let i=0;i<16;i++){const a=.7+i*.34,x=Math.sin(a)*1.85,z=Math.cos(a)*1.85;if(a>5.6||z<-1.1)continue;spec(mkSpec(n++,Math.random()),x,.05,z,a+Math.PI)}
   bulbs(1.7,4.4,16,.4,.25);sgn(G,'五瓣玫瑰節','#a8323e',1.9)}
 const hb=new THREE.Mesh(new THREE.SphereGeometry(2.6,8,6),new THREE.MeshBasicMaterial({visible:false}));hb.position.y=1;hb.userData.ev=id;G.add(hb);hits.push(hb)}
const rn2=i=>(Math.sin(i*12.9898)*43758.5453)%1*.5+.5;
Object.keys(EVT).forEach(mkEvent);
// ---------- 天氣行為：下雨、下雪或強風（≥40 km/h）時，露天的表演暫停、觀眾與露天座位的客人離開；
// 有頂棚的舞台（維也納戶外音樂會）照常演出，約三分之一的觀眾撐傘留下；攤位頂下的攤商照常；帳篷內（馬戲團）不受影響。
// 留下來的人都加進穿著系統：雨天撐傘或穿雨衣、冷天大衣圍巾、下雪戴毛線帽；強風時一律穿雨衣不撐傘。
const EVWX={},EVKEEP={v:3};
function wxNote(id){const w=EVWX[id];if(!w||!w.wet||id==='k')return'';const why=w.windy?'強風':w.snow?'下雪':'下雨';return '<div class="d wxn"><span aria-hidden="true">'+{強風:'💨',下雪:'❄',下雨:'☂'}[why]+'</span> <span>'+(w.paused?'目前'+why+(WXRN[id]?'：露天表演暫停，露天座位的客人先離開了；有頂棚的攤位照常營業，攤位前還有客人'+(why==='下雨'?'撐傘或穿雨衣':why==='強風'&&w.rain?'穿雨衣':'')+'在買。'/* 強風時傘撐不住，全部穿雨衣 */:'：露天表演暫停，觀眾和客人先離開了，有頂棚的攤位照常營業。'):(w.rain?'目前下雨：舞台有頂棚，音樂會照常演出；舞池暫停，部分觀眾撐傘留下。':'目前下雪：舞台有頂棚，音樂會照常演出；舞池暫停，部分觀眾穿著大衣留下。'))+'</span></div>'}/* 圖示依天氣：雨 ☂、雪 ❄、強風 💨 */
function windOf(id){try{const q=typeof S2Q==='function'?S2Q().get('wind'):null;if(q!=null&&q!=='')return +q}catch(e){}const x=typeof NAT!=='undefined'&&NAT.wx&&NAT.wx[id];return x&&x.wind!=null?+x.wind:0}
function wxNow(id){const W=(typeof NAT!=='undefined'&&NAT.W&&NAT.W[id])||(typeof PFW!=='undefined'?PFW:{rain:0,snow:0}),wind=windOf(id),rain=W.rain>.5,snow=W.snow>.5,windy=wind>=40;return{rain,snow,windy,wind,wet:rain||snow||windy}}
function wxCity(o){const v=new THREE.Vector3();o.getWorldPosition(v);let b=null,d=1e9;CT.forEach(c=>{const k=Math.hypot(c.x-v.x,c.z-v.z);if(k<d){d=k;b=c.id}});return b}
/* 分組：會因天氣離開的人，搬進各城一個群組 WXGO（維也納音樂會舞台與留下的觀眾另成 WXST，只有強風才收）。
   搬法：在原本的父物件裡建一個同座標的子群組收進來，再整組 attach 到 WXGO，人物的區域座標與動畫完全不變。
   在合併靜態網格（S2mergeStatic）之前分好組，合併會以這些群組為單位，整組顯示／隱藏時合併後的網格也一起隱藏。 */
const WXGO={},WXRN={};let WXST=null;
/* 收納群組：活動的人收在該活動群組裡一個子群組，市區（廣場表演區、露天咖啡座、維也納廣場）的人收在該城市島群組裡一個子群組；
   每個收納群組自成一個合併單位（userData.mergeUnit），合併後的網格範圍與原本相同，不會因跨區而少了視野外剔除。 */
function wxHolder(parent,name,id,list){const h=new THREE.Group();h.name=name;h.userData.mergeUnit=1;parent.add(h);(list||(WXGO[id]||(WXGO[id]=[]))).push(h);return h}
function wxGroup(){if(wxGroup.t)return;const HOLD={};WXST=null;
 const hold=(key,id)=>{const ev=EVG[id]&&!/^(pz|tag)_/.test(key);if(ev)return HOLD['e'+id]||(HOLD['e'+id]=wxHolder(EVG[id],'WXGO_ev_'+id,id));const g=isl[CT.findIndex(c=>c.id===id)]||sc;return HOLD['c'+id]||(HOLD['c'+id]=wxHolder(g,'WXGO_city_'+id,id))};
 sc.traverse(o=>{const c=o.userData&&o.userData.wx;if(!c||o.userData.wxReg)return;o.userData.wxReg=1;const id=wxCity(o);(EVP['tag_'+id]||(EVP['tag_'+id]=[])).push({o,c,Z:o.userData.wxZ})});
 const bins=new Map(),bin=(o,dst)=>{const k=o.parent.uuid+'>'+dst.uuid;(bins.get(k)||bins.set(k,{par:o.parent,dst,list:[]}).get(k)).list.push(o)};
 for(const key in EVP){const id=key.replace(/^(pz|tag)_/,''),stage=key==='v';let ci=0;EVP[key].forEach(e=>{if(e.c==='indoor')return;
   (e.Zs||[e.Z]).forEach(Z=>{if(Z&&Z.wear)WEAR.push({Z,id,dry:e.c==='covered',ev:1})});
   if(!e.o.parent)return;const st=()=>WXST||(WXST=wxHolder(EVG.v,'WXST_v','v',[]));if(e.c==='perf')bin(e.o,hold(key,id));else if(e.c==='crowd'){if(stage&&ci++%EVKEEP.v===0)bin(e.o,st());else bin(e.o,hold(key,id))}else if(e.c==='covered'&&stage)bin(e.o,st());else if(e.c==='queue')bin(e.o,HOLD['q'+id]||(HOLD['q'+id]=wxHolder(EVG[id],'WXRN_ev_'+id,id,WXRN[id]||(WXRN[id]=[]))))})}
 sc.updateMatrixWorld(true);bins.forEach(B=>{const sub=new THREE.Group();B.par.add(sub);B.list.forEach(o=>sub.add(o));sub.updateMatrixWorld(true);B.dst.attach(sub)});
 wearTick();/* 合併靜態網格前先替新加入穿著系統的人穿好衣服，大衣圍巾才會跟身體一起合併，不會每件各畫一次 */
 wxGroup.t=performance.now()}
/* 離場／回來：天氣一變，露天的人在約 1.8 秒內一個一個陸續離開（天氣轉好時一個一個回來），不會整群一瞬間消失。
   做法：轉換期間暫時拆開合併網格、改畫每個人自己的網格，依序把人藏起來（或顯示出來），結束後再換回合併網格。不用半透明，畫面不會出現鬼影。 */
const WXF=new Map(),WXFD=9000;/* 離場／回來分散在約 8 秒內，一個一個走（第六次檢查：1.8 秒在低幀率下看起來像整群消失） */
function wxPeople(g){const a=[];g.children.forEach(sub=>{if(sub.isGroup&&sub.name!=='S2merged')sub.children.forEach(o=>a.push(o))});let s=a.length*7+3;const r=()=>(s=(s*9301+49297)%233280)/233280;const n=a.length||1;return a.map((o,i)=>({o,k:r()})).sort((x,y)=>x.k-y.k).map((x,i)=>({o:x.o,t:(i+.5)/n*WXFD*.9}))}/* 順序隨機、時間平均分散：每人間隔相同，不會好幾個人同一刻消失 */
function wxSplit(g,on){(g.userData.s2m||[]).forEach(R=>{R.M2.visible=!on;R.list.forEach(o=>{o.visible=on})})}
function wxFade(g,show,inst){const want=show?1:0,f=WXF.get(g);if(f){if(f.to===want)return;wxFadeEnd(g,f)}if(inst){g.visible=show;return}if(g.visible===show)return;
 wxSplit(g,true);const P=wxPeople(g);P.forEach(x=>{x.o.visible=!show});g.visible=true;WXF.set(g,{to:want,t0:performance.now(),P})}
function wxFadeEnd(g,f){f.P.forEach(x=>{x.o.visible=true});wxSplit(g,false);g.visible=f.to===1;WXF.delete(g)}
function wxApply(){if(!wxGroup.t||performance.now()-wxGroup.t<2500)return;/* 等靜態網格合併完成再開始切換顯示 */
 CT.forEach(c=>{const id=c.id,w=wxNow(id);const I=!wxApply.on;(WXGO[id]||[]).forEach(g=>wxFade(g,!w.wet,I));(WXRN[id]||[]).forEach(g=>wxFade(g,w.wet,I));if(id==='v'&&WXST)wxFade(WXST,!w.windy,I);
  let shown=0,tot=0;Object.keys(EVP).forEach(k=>{if(k.replace(/^(pz|tag)_/,'')!==id)return;EVP[k].forEach(e=>{if(e.c!=='crowd')return;tot++;let v=true;for(let o=e.o;o;o=o.parent)if(o.visible===false){v=false;break}if(v)shown++})});
  const r={...w,paused:w.wet&&!(id==='v'&&!w.windy),shown,tot};EVWX[id]=r;EVWX['pz_'+id]=r});wxApply.on=1}/* 第一次套用（剛開好島）直接到位，不做淡出 */
let tq=5;const tq_=()=>(tq=(tq*9301+49297)%233280)/233280;
const ISTR=[];// 島上散布的樹：鐵道鋪好後，壓在鐵軌上的會移除
for(let i=0,n=0;n<54&&i<1500;i++){const x=-46+tq_()*92,z=-38+tq_()*64;if(!inP(x,z)||CT.some(c=>Math.hypot(x-c.x,z-c.z)<8.2)||DANP.some(p=>Math.hypot(x-p.x,z-p.z)<.9)||Object.values(EVT).some(e=>Math.hypot(x-e.x,z-e.z)<3.6))continue;n++;const t=new THREE.Group();t.position.set(x,0,z);t.scale.setScalar(.4+tq_()*.2);cy(t,.08,.12,.6,6,0x7a5638,0,.3,0);if(n%2)cn(t,.5,1.1,8,SEAS.trees[n%SEAS.trees.length],0,1.1,0);else{const l=new THREE.Mesh(new THREE.SphereGeometry(.55,10,8),M(SEAS.trees[(n+1)%SEAS.trees.length]));l.position.y=1;t.add(l)}sc.add(t);ISTR.push(t)}
// ===== 景點擺放預先計算：每個景點模型先建好，量出地面投影，再在原位附近找「整個模型都不壓到車道、人行道、河面、車輛轉彎軌跡、廣場與其他景點」且縮放最小的位置 =====
const MODC={},FITS2={};
(()=>{const T0=performance.now();CT.forEach(c=>{const id=c.id,L=LAY[id],rv=RVP[id];if(!L||!rv)return;const RW=(L.road?L.road.asphalt/2+(L.road.sidewalk||0):.325)+.085,CS=.075,N=Math.ceil(12.4/CS),O=-6.2,RVS=rv.map(v=>[v.x,v.z]);
 const sd=(x,z,a,b)=>{const dx=b[0]-a[0],dz=b[1]-a[1],t=Math.max(0,Math.min(1,((x-a[0])*dx+(z-a[1])*dz)/(dx*dx+dz*dz||1)));return Math.hypot(x-a[0]-dx*t,z-a[1]-dz*t)};
 const free=new Uint8Array(N*N);for(let i=0;i<N;i++)for(let j=0;j<N;j++){const x=O+(i+.5)*CS,z=O+(j+.5)*CS;if(Math.hypot(x,z)>6.0)continue;let ok=true;for(const e of L.E)if(sd(x,z,L.pp[e[0]],L.pp[e[1]])<RW){ok=false;break}if(ok)for(let q=0;q<RVS.length-1;q++){const A=RVS[q];if(Math.abs(A[0]-x)>.6&&Math.abs(A[1]-z)>.6)continue;if(sd(x,z,A,RVS[q+1])<.34){ok=false;break}}if(ok&&!vehClear(id,x,z,.125))ok=false;free[i*N+j]=ok?1:0}
 const isFree=(x,z)=>{const i=Math.floor((x-O)/CS),j=Math.floor((z-O)/CS);return i>=0&&j>=0&&i<N&&j<N&&free[i*N+j]===1};
 const occ=[];if(L.pz0)occ.push({x:L.pz0.x,z:L.pz0.z,r:L.pz0.R+.15});
 const items=[];let j=0;P.forEach((p,i)=>{if(p[0]!==id)return;const jj=j++;if(id==='v'&&(p[1]==='s'||p[1]==='m')&&!(CITY3D.v&&CITY3D.v[p[2]])){/* 平台地標（大摩天輪）：之後由平台建立，這裡用固定圓形投影 */const pts=[];for(let k=0;k<12;k++)pts.push([Math.cos(k/12*6.283)*.5,Math.sin(k/12*6.283)*.5]);items.push({p,i,j:jj,pts,r:.5,pri:0});return}const G=model(p,i,c);G.updateMatrixWorld(true);const pts=[],mb=new THREE.Box3();/* 以每個零件自己的地面框取樣（比整體外框準確：圓塔、L 形建築不會被當成大方塊） */const SGS=new Set(signs);G.traverse(o=>{if(!o.isMesh||(o.material&&o.material.visible===false)||SGS.has(o))return;/* 名稱看板、圖示看板浮在空中，不算地面投影 */mb.setFromObject(o);if(mb.isEmpty()||mb.max.y-G.position.y<.12*G.scale.y)return;const x0=mb.min.x-G.position.x,x1=mb.max.x-G.position.x,z0=mb.min.z-G.position.z,z1=mb.max.z-G.position.z;pts.push([x0,z0],[x1,z0],[x0,z1],[x1,z1],[(x0+x1)/2,(z0+z1)/2],[(x0+x1)/2,z0],[(x0+x1)/2,z1],[x0,(z0+z1)/2],[x1,(z0+z1)/2])});{const seen=new Set(),U=[];pts.forEach(q=>{const k=Math.round(q[0]/.05)+','+Math.round(q[1]/.05);if(!seen.has(k)){seen.add(k);U.push(q)}});pts.length=0;U.forEach(q=>pts.push(q))}const r=pts.reduce((m,q)=>Math.max(m,Math.hypot(q[0],q[1])),.1);MODC[i]=G;items.push({p,i,j:jj,pts,r,pri:{s:0,m:1,x:2,r:3,w:4}[p[1]]??5})});
 items.sort((a,b)=>a.pri-b.pri||b.r-a.r);
 const fits=(x,z,it,s)=>{if(Math.hypot(x,z)+it.r*s>5.95)return false;for(const o of occ)if(Math.hypot(o.x-x,o.z-z)<o.r+it.r*s*.85+.04)return false;for(const q of it.pts)if(!isFree(x+q[0]*s,z+q[1]*s))return false;return true};
 items.forEach(it=>{const q0=L.po[it.j];let best=null;const SS=[1,.92,.84,.76,.68,.6,.52,.44,.36,.3];
  for(const s of SS){if(best&&best.s>=s)break;for(let rr=0;rr<=(s<.4?3.2:2.4);rr+=.12){const n=rr?Math.ceil(rr*6.283/.12):1;let got=null;for(let k=0;k<n;k++){const a=k/n*6.283,x=q0[0]+Math.cos(a)*rr,z=q0[1]+Math.sin(a)*rr;if(fits(x,z,it,s)){got={x,z,s,d:rr};break}}if(got){/* 越近越好；同樣大小時取最近 */if(!best||got.s>best.s||(got.s===best.s&&got.d<best.d))best=got;break}}if(best&&best.s===s)break}
  if(!best)best={x:q0[0],z:q0[1],s:.44,d:0};L.po[it.j]=[best.x,best.z];FITS2[it.i]=best.s;(L.prad||(L.prad=[]))[it.j]=it.r*best.s;occ.push({x:best.x,z:best.z,r:it.r*best.s});
  // 底座圓盤：縮到不壓到車道／人行道／河面為止，放不下就拿掉
  const G=MODC[it.i];if(G&&G.children[0]&&G.children[0].geometry&&G.children[0].geometry.type==='CylinderGeometry'){const D=G.children[0],k=G.scale.x*best.s;let rr=null;for(let r=.48;r>=.2;r-=.04){let ok=true;for(let a=0;a<16&&ok;a++)if(!isFree(best.x+Math.cos(a/16*6.283)*r*k,best.z+Math.sin(a/16*6.283)*r*k))ok=false;if(ok){rr=r;break}}if(rr===null)D.visible=false;else if(rr<.48)D.scale.set(rr/.48,1,rr/.48)}})});
 window.S2PRE_MS=performance.now()-T0;if(typeof window!=='undefined'&&window.S2VSYNC)window.S2VSYNC()})();
CT.forEach((c,k)=>{const g=new THREE.Group();g.position.set(c.x,0,c.z);g.userData.k=k;
 const PFc=typeof PF==='function'?PF(c.id):null,V3c=!PFc&&typeof V3ON!=='undefined'&&V3ON&&c.id==='v';if(PFc)g.add(PFc.group);else if(V3c)V3base(g);else{const pl=new THREE.Mesh(new THREE.CylinderGeometry(6.85,6.85,.28,64),M(PC[c.id].rim));pl.position.y=.13;g.add(pl)}
 const mpl=new THREE.Mesh(new THREE.PlaneGeometry(13.4,13.4),(()=>{const tx=cityMap(c.id),mm=new THREE.MeshStandardMaterial({map:tx,emissiveMap:tx,emissive:0xffffff,emissiveIntensity:.3,roughness:.95,transparent:true,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2});mapMats.push(mm);if(V3c)V3.mapMat=mm;return mm})());mpl.rotation.x=-Math.PI/2;mpl.position.y=.33;mpl.receiveShadow=true;g.add(mpl);if(PFc)mpl.visible=false;
 let s=k*7+3;const rn=()=>(s=(s*9301+49297)%233280)/233280;
 const roofs=[c.col,0xd9674a,0x4f8fb5,0xe3a64a];
 for(let i=0;i<0;i++){const a=rn()*6.28,r=rn()*2.1,w=.5+rn()*.3,h=.5+rn()*.5,x=Math.cos(a)*r,z=Math.sin(a)*r;
  const b=new THREE.Mesh(new THREE.BoxGeometry(w,h,w),M(0xf7ecd2));b.position.set(x,.45+h/2,z);g.add(b);
  const rf=new THREE.Mesh(new THREE.ConeGeometry(w*.85,.55,4),M(roofs[i%4]));rf.rotation.y=Math.PI/4;rf.position.set(x,.45+h+.27,z);g.add(rf);const wn=new THREE.Mesh(new THREE.PlaneGeometry(.12,.16),BM(0xffe6a0));wn.position.set(x,.45+h*.55,z+w/2+.01);g.add(wn)}
 for(let i=0;i<0;i++){const a=rn()*6.28,r=5.62+rn()*.15,tr=new THREE.Group();tr.position.set(Math.cos(a)*r,.45,Math.sin(a)*r);
  const tk=new THREE.Mesh(new THREE.CylinderGeometry(.08,.12,.6,6),M(0x7a5638));tk.position.y=.3;tr.add(tk);
  const l1=i%2?new THREE.Mesh(new THREE.ConeGeometry(.5,1.1,8),M(0x4f9a58)):new THREE.Mesh(new THREE.SphereGeometry(.55,12,9),M(0x7cc26a));l1.position.y=.95;tr.add(l1);
  const l2=new THREE.Mesh(new THREE.SphereGeometry(.38,10,8),M(0x8fd47a));l2.position.set(.2,1.35,.1);if(!(i%2))tr.add(l2);g.add(tr);sway.push(tr)}
 for(let i=0;i<0;i++){const a=rn()*6.28,r=1.5+rn()*3.8,f=new THREE.Mesh(new THREE.SphereGeometry(.09,6,5),M([0xff9ab0,0xfff0a0,0xffffff][i%3]));f.position.set(Math.cos(a)*r,.5,Math.sin(a)*r);g.add(f)}
 if(0){const dm=new THREE.Mesh(new THREE.SphereGeometry(.7,16,10,0,6.28,0,1.6),M(0x4fa08a));dm.position.y=2.2;g.add(dm);const tw=new THREE.Mesh(new THREE.CylinderGeometry(.55,.6,.7,12),M(0xf7ecd2));tw.position.y=1.8;g.add(tw)}
 if(0)[[-.7,0,2],[.6,.3,2.4],[0,-.7,1.8]].forEach(p=>{const sp=new THREE.Mesh(new THREE.ConeGeometry(.24,1.6,8),M(0x6a7f9a));sp.position.set(p[0],p[2]+.4,p[1]);g.add(sp);const w=new THREE.Mesh(new THREE.CylinderGeometry(.17,.19,1,8),M(0xf0e4c8));w.position.set(p[0],p[2]-.4,p[1]);g.add(w)});
 if(0){const pr=new THREE.Mesh(new THREE.BoxGeometry(2.8,.8,.8),M(0xf0e4c8));pr.position.y=1.3;g.add(pr);const tw=new THREE.Mesh(new THREE.SphereGeometry(.5,14,10,0,6.28,0,1.6),M(0xc8553d));tw.position.y=1.7;g.add(tw)}
 sc.add(g);isl.push(g);
 if(PFc)PFdecor(g,c.id);else{river(g,c.id);decorate(g,c.id,k)}if(V3c){const mm=V3.mapMat,tx=V3map();mm.map=tx;mm.emissiveMap=tx;mm.needsUpdate=true}const pp=LAY[c.id].pp;let j=0;
 P.forEach((p,i)=>{if(p[0]!==c.id)return;const q=LAY[c.id].po[j++],pg=new THREE.Group();pg.position.set(q[0],.27,q[1]);
  const hd=new THREE.Mesh(new THREE.SphereGeometry(.6,8,6),new THREE.MeshBasicMaterial({visible:false}));hd.position.y=.9;hd.userData.i=i;{const Gm=MODC[i]||model(p,i,c),fs=FITS2[i]||1;if(fs<1)Gm.scale.multiplyScalar(fs);(window.FITS=window.FITS||[]).push([c.id,p[2],fs]);hd.add(Gm)}pg.add(hd);g.add(pg);hits.push(hd);
  const l=document.createElement('div');l.className='lb pl';l.textContent=p[3]+' '+p[2];$('#labels').appendChild(l);
  pins.push({p,g:pg,hd,l,i})});
 const l=document.createElement('div');l.className='lb cl';l.innerHTML=c.n+'<small>'+CEN(c)+'</small>';$('#labels').appendChild(l);c.l=l});
const live=[];live.push(t=>S2T(t));
isl.forEach((g,k)=>{let s=k*13+5;const rn=()=>(s=(s*9301+49297)%233280)/233280;
 const rg=new THREE.Mesh(new THREE.RingGeometry(.001,.002,3),new THREE.MeshToonMaterial({color:0xe8d3a0,gradientMap:gm}));rg.rotation.x=-Math.PI/2;rg.position.y=.47;g.add(rg);
 for(let i=0;i<0;i++){const a=i*.9+k,st=new THREE.Group();st.position.set(Math.cos(a)*5.65,.47,Math.sin(a)*5.65);st.rotation.y=-a;
  const b=new THREE.Mesh(new THREE.BoxGeometry(.4,.28,.3),M(0xf3e3bd));b.position.y=.14;st.add(b);
  const aw=new THREE.Mesh(new THREE.ConeGeometry(.34,.22,4),M([0xe8574a,0x3fb5a8,0xf2b632,0x5b8fd9][i%4]));aw.rotation.y=Math.PI/4;aw.position.y=.4;st.add(aw);
  const lt=new THREE.Mesh(new THREE.SphereGeometry(.06,8,6),new THREE.MeshBasicMaterial({color:0xffd36b}));lt.position.set(0,.2,.2);st.add(lt);g.add(st)}
for(let i=0;i<0;i++){const a=i*.449,lp=new THREE.Group();lp.position.set(Math.cos(a)*4.8,.47,Math.sin(a)*4.8);const pl=new THREE.Mesh(new THREE.CylinderGeometry(.02,.025,.5,5),M(0x4a3626));pl.position.y=.25;const lt=new THREE.Mesh(new THREE.BoxGeometry(.1,.13,.1),BM(0xffd36b));lt.position.y=.55;lp.add(pl,lt);g.add(lp)}
 

 });
live.push(t=>{WT.offset.x=-t*.12;BUSK.forEach(b=>b.upd(t))});
const MAPL=[];[[8,-1.1],[27,1.7],[-18,-3]].forEach(q=>{const o=new THREE.Object3D();o.position.set(q[0],.5,q[1]);o.userData.off=.01;sc.add(o);const l=document.createElement('div');l.className='lb mapl rv';l.textContent='多瑙河 Danube';$('#labels').appendChild(l);MAPL.push({l,o,ov:1})});PLAZA.forEach(q=>{const o=new THREE.Object3D();o.position.set(q.x,1.1,q.z);o.userData.off=.01;q.g.add(o);const l=document.createElement('div');l.className='lb mapl';l.textContent='🎭 街頭表演';$('#labels').appendChild(l);MAPL.push({l,o,city:q.id})});Object.keys(EVT).forEach(id=>{const E=EVT[id],o=new THREE.Object3D();o.position.set(E.x,2.4,E.z);o.userData.off=.01;sc.add(o);const l=document.createElement('div');l.className='lb mapl';l.textContent=E.ico+' '+E.n;$('#labels').appendChild(l);MAPL.push({l,o,city:id,ev:1})});
isl.forEach((g,k)=>{const id=CT[k].id,ad=(x,z,txt,cls)=>{const o=new THREE.Object3D();o.position.set(x,.5,z);o.userData.off=.01;g.add(o);const l=document.createElement('div');l.className='lb mapl '+cls;l.textContent=txt;$('#labels').appendChild(l);MAPL.push({l,o,city:id})};
 LBL[id].filter(l=>!/河/.test(l[2])).forEach(l=>{const q=prj(l[0],l[1],id);ad(q[0],q[1],l[2],'')});
 if(typeof S2BR!=='undefined'&&S2BR[id])ad(S2BR[id].x,S2BR[id].z,S2BR[id].n,'rv');
 const nm=TTR({p:'伏爾塔瓦河 Vltava',v:'多瑙河 Donau',b:'多瑙河 Duna',k:'多瑙河 Dunaj',c:'伏爾塔瓦河 Vltava'}[id]),pts=RVP[id];[.28,.72].forEach(f=>{const p=pts[Math.floor(f*(pts.length-1))];ad(p.x,p.z,nm,'rv')})});
let DT=0,LT=0;live.push(t=>{DT=Math.min(.1,Math.max(0,t-LT));LT=t});
const wrapA=a=>{while(a>Math.PI)a-=6.283;while(a<-Math.PI)a+=6.283;return a};
const WK=[],SWO=.21;function mkW(id,sp,off){const L=LAY[id],a=(L.cn&&L.cn.length?L.cn[Math.floor(Math.random()*L.cn.length)]:Math.floor(Math.random()*L.pp.length)),w={id,L,a,b:L.adj[a][0],t:Math.random(),prev:-1,sp,off,x:0,z:0,h:0,ph:Math.random()*6,path:[],mv:1};WK.push(w);return w}
function wearOf(r,S){const id=typeof r.id==='function'?r.id():r.id;if(!id)return null;const s=S[id]||(S[id]=wearState(id));return r.ride?Object.assign({ride:1},s):r.dry?Object.assign({},s,{rain:false}):s}
function wearTick(){const S={};WEAR.forEach(r=>{const s=wearOf(r,S);if(s)r.Z.wear(s)});
 if(typeof S2DIRTY!=='undefined'&&S2DIRTY.size)S2DIRTY.forEach(U=>{if(WXF.has(U))return;/* 正在離場／回來時先不動，結束後再合併 */S2DIRTY.delete(U);S2remerge(U,U=>{const S2={};WEAR.forEach(r=>{let i=false;for(let q=r.Z.g;q;q=q.parent)if(q===U){i=true;break}if(!i)return;const s=wearOf(r,S2);if(s)r.Z.wear(Object.assign({force:1},s))})})})}
live.push(()=>{const t=performance.now()/1000;if(t-(WEAR.t??-9)<1)return;WEAR.t=t;wearTick()});live.push(()=>{if(!WXF.size)return;const now=performance.now();WXF.forEach((f,g)=>{const k=now-f.t0,sh=f.to===1;f.P.forEach(x=>{const v=sh?k>=x.t:k<x.t;if(x.o.visible!==v)x.o.visible=v});if(k>=WXFD)wxFadeEnd(g,f)})});/* 用真實時間計時：島上動態暫停時，換天氣仍會換穿著 *//* dry：在舞台頂棚、攤位頂下，不撐傘也不穿雨衣 */
live.push(()=>{const t=performance.now()/1000;if(t-(EVWX.t??-9)<1)return;EVWX.t=t;wxApply()});
/* 效能：完全透明（不透明度 < 0.004）的發光片、光暈、燈泡光（白天的路燈光圈、夜燈光暈等）每幀仍會送進繪圖；
   看不見的時候暫時設成不顯示，不透明度回升時再顯示。只處理自己藏起來的物件，別的程式設成不顯示的不碰。畫面不變。 */
let ZOP=null;live.push(()=>{if(!wxGroup.t||performance.now()-wxGroup.t<2500)return;if(!ZOP){ZOP=[];sc.traverse(m=>{if((m.isMesh||m.isSprite)&&m.material&&!Array.isArray(m.material)&&m.material.transparent&&!m.material.isShaderMaterial)ZOP.push(m)})}
 for(let i=0;i<ZOP.length;i++){const m=ZOP[i],o=m.material.opacity;if(m.visible){if(o<.004){m.visible=false;m.userData.zop=1}}else if(m.userData.zop&&o>=.004){m.visible=true;m.userData.zop=0}}});
/* 自我檢查（天氣行為）：nature.js 的 NATcheck 會呼叫，每座城市依目前天氣逐條檢查 */
/* 橋的自我檢查（12/21 使用者回報查理大橋壓路、車上下橋像走台階後新增） */
function BRcheck(add){CT.forEach(c=>{const id=c.id,L=LAY[id],nm=(cm[id]||{}).n||id;if(!L||!L.E)return;
  const RW=(L.road?L.road.asphalt/2+(L.road.sidewalk||0):.2),sd=(x,z,a,b)=>{const dx=b[0]-a[0],dz=b[1]-a[1],t=Math.max(0,Math.min(1,((x-a[0])*dx+(z-a[1])*dz)/(dx*dx+dz*dz||1)));return Math.hypot(x-a[0]-dx*t,z-a[1]-dz*t)},rd=(x,z)=>{let m=9;for(const e of L.E)m=Math.min(m,sd(x,z,L.pp[e[0]],L.pp[e[1]]));return m};
  const B=typeof S2BR!=='undefined'&&S2BR[id];
  if(B&&B.ax!=null){let mn=9;for(let i=0;i<=20;i++){const f=i/20,x=B.ax+(B.bx-B.ax)*f,z=B.az+(B.bz-B.az)*f;mn=Math.min(mn,rd(x,z))}
   add('橋','BR1-'+id,nm+'：地標大橋（行人橋）不壓到路面',mn>RW+.05,(B.n||'大橋')+'：橋身離最近的路中線 '+mn.toFixed(2)+'（路面加人行道半寬 '+RW.toFixed(2)+'，需大於 '+(RW+.05).toFixed(2)+'）');
   let on=0;if(typeof VEHS!=='undefined')VEHS.forEach(v=>{if(v.w&&v.w.L===L&&typeof S2inBR==='function'&&S2inBR(id,v.w.x,v.w.z,0))on++});add('橋','BR3-'+id,nm+'：行人橋上沒有車',on===0,(B.n||'大橋')+'上的車 '+on+' 輛（應為 0）')}
  const A=(typeof S2LIFT!=='undefined'&&S2LIFT[id])||[];let worst=0,edge=0,n=0;A.forEach(b=>{n++;const st=.01;let p=b.f(-b.half);edge=Math.max(edge,Math.abs(p),Math.abs(b.f(b.half)));for(let t=-b.half+st;t<=b.half+1e-9;t+=st){const h=b.f(t);worst=Math.max(worst,Math.abs(h-p)/st);p=h}});
  if(n)add('橋','BR2-'+id,nm+'：上下橋坡度平順，橋頭沒有台階',worst<=1.2&&edge<=.005,n+' 座橋：最陡坡度 '+worst.toFixed(2)+'（上限 1.2）、橋頭高度落差 '+edge.toFixed(3)+'（上限 0.005）')})}
function WXcheck(add){BRcheck(add);/* 不先強制走完天氣轉換、不先強制更新穿著：檢查的就是此刻畫面上畫出來的東西 */
 const vc=o=>{for(;o;o=o.parent)if(o.visible===false)return false;return true},
  ev=o=>!!o&&(vc(o)||!!(o.userData.s2M2&&o.userData.s2M2.parent&&vc(o.userData.s2M2))),/* 物件本身顯示，或已併進一個顯示中的合併網格（合併後原物件設為隱藏，但畫面上照樣畫出來） */
  evAny=g=>{let r=false;g&&g.traverse(m=>{if(!r&&m.isMesh&&ev(m))r=true});return r},vis=evAny,N=id=>(cm[id]||{}).n||id;
 const S0={};let wp0=0;WEAR.forEach(r=>{const s=wearOf(r,S0);if(s&&r.Z&&r.Z.wk!==undefined&&[s.sl,s.coat,s.scarf,s.rain,s.ride,s.beanie,s.windy].join()!==r.Z.wk)wp0++});/* 穿著還沒跟上目前天氣的人（每秒更新一次） */
 const pend=WXF.size+S2DIRTY.size;add('天氣行為','W0','天氣行為檢查時，畫面沒有正在轉換',pend+wp0===0?true:'warn',pend+wp0?(pend?'有 '+pend+' 組人正在離場／回來或等待重新合併':'')+(pend&&wp0?'；':'')+(wp0?wp0+' 人的穿著還沒換成目前天氣（每秒更新）':'')+'，這一刻的結果以畫面為準，約 9 秒內結束':'沒有轉換中的人群，穿著都已跟上天氣');
 const inW=new Map();WEAR.forEach(r=>inW.set(r.Z,r));const wp=new THREE.Vector3();
 const cityOf=Z=>{const r=inW.get(Z);if(r)return typeof r.id==='function'?r.id():r.id;for(let o=Z.g;o;o=o.parent){const k=isl.indexOf(o);if(k>=0)return CT[k].id}Z.g.getWorldPosition(wp);let best=null,bd=1e9;CT.forEach(c=>{const d=Math.hypot(wp.x-cm[c.id].x,wp.z-cm[c.id].z);if(d<bd){bd=d;best=c.id}});return best};/* 穿著系統登記的城市；沒登記的看掛在哪個城市島、或離哪個城市最近 */
 /* W8 用：從頭頂往上打一條線，碰到畫面上實際畫出來的屋頂、頂棚、帳篷才算有遮蔽（不看程式自己標的「頂棚下」旗標） */
 const rc=new THREE.Raycaster(),up=new THREE.Vector3(0,1,0),hp=new THREE.Vector3(),ws=new THREE.Vector3();let RO=null;
 const roofOf=(Z,id)=>{if(!RO){RO=[];sc.traverse(m=>{if(!m.isMesh||!m.material||Array.isArray(m.material)||m.userData.skipAudit)return;if(m.material.blending===THREE.AdditiveBlending||m.material.transparent&&m.material.opacity<.5)return;if(!ev(m))return;RO.push(m)})}/* 整個場景裡畫面上實際畫出來、不透明的網格 */
  Z.hd.getWorldPosition(hp);Z.g.getWorldScale(ws);rc.set(hp,up);rc.far=8*ws.y;const own=new Set();Z.g.traverse(m=>own.add(m));
  const hs=rc.intersectObjects(RO,false);const green=h=>{const o=h.object;if(o.isInstancedMesh)return true;const t=o.geometry.type;if(!/Sphere|Icosahedron|Dodecahedron|Octahedron|Cone/.test(t))return false;const c=o.material.color;return !!c&&c.g>c.r*1.12&&c.g>c.b*1.05};/* 樹冠、草叢（成批的樹、綠色球形或錐形樹冠）不算屋頂；攤位的綠色頂棚照樣算 */
  for(const h of hs){if(own.has(h.object))continue;if(green(h))continue;if(h.distance<.15*ws.y)continue;/* 頭頂上方 0.15 內是自己的帽子、兜帽（合併後認不出是誰的），不算屋頂；自己的傘不論合併與否都另外排除或本來就算遮蔽 */if(!ev(h.object))continue;return h.object}return null};
 CT.forEach(c=>{const id=c.id,w=wxNow(id),s=wearState(id),keys=Object.keys(EVP).filter(k=>k.replace(/^(pz|tag)_/,'')===id),why=w.windy?'強風 '+Math.round(w.wind)+' km/h':w.snow?'下雪':w.rain?'下雨':'無雨雪、風不大';
  let perf=0,crowd=0,tot=0,keep=0;keys.forEach(k=>EVP[k].forEach(e=>{if(e.c==='indoor')return;const v=vis(e.o);if(e.c==='perf'&&v)perf++;if(e.c==='crowd'){tot++;if(v)crowd++}}));keep=w.wet?(keys.includes('v')&&!w.windy?Math.ceil(EVP.v.filter(e=>e.c==='crowd').length/EVKEEP.v):0):tot;
  add('天氣行為','W1-'+id,N(id)+'：雨、雪、強風時露天表演暫停',w.wet?perf===0:true,why+'：露天表演者 '+perf+' 人在場'+(w.wet?'（應為 0；有頂棚的舞台、攤位、帳篷內除外）':''));
  add('天氣行為','W2-'+id,N(id)+'：雨、雪、強風時露天觀眾與露天座位的客人變少',w.wet?crowd<=keep:true,why+'：露天觀眾與客人 '+crowd+'／'+tot+' 人'+(w.wet?'（上限 '+keep+'）':''));
  /* W3–W7：穿著系統裡的人，看衣物在畫面上實際有沒有畫出來 */
  let out=0,noRain=0,umbWind=0,noCoat=0,dryUmb=0,straw=0,strawDry=0,hh=0;WEAR.forEach(r=>{const rid=typeof r.id==='function'?r.id():r.id;if(rid!==id||!r.Z||!r.Z.wo||!vis(r.Z.g))return;const o=r.Z.wo,U=evAny(o.umb),H=evAny(o.hood),C=evAny(o.coat),hat=o.hat&&evAny(o.hat),stw=hat&&o.hatType==='straw';
   if(r.dry){if(U)dryUmb++;if(stw&&(s.coat||w.wet))strawDry++;return}out++;if(w.rain&&!U&&!H)noRain++;if(w.windy&&U)umbWind++;if(s.coat&&!C)noCoat++;if((s.coat||w.wet)&&stw)straw++;if(H&&hat)hh++});
  add('天氣行為','W3-'+id,N(id)+'：下雨時戶外的人都撐傘或穿雨衣；強風時不撐傘',noRain===0&&umbWind===0,why+'：戶外 '+out+' 人'+(w.rain?'，畫面上沒撐傘也沒穿雨衣 '+noRain:'')+(w.windy?'，強風中撐傘 '+umbWind:''));
  add('天氣行為','W4-'+id,N(id)+'：冷天、下雪時戶外的人穿大衣',noCoat===0,(s.t!=null?Math.round(s.t)+'°C ':'')+(s.coat?'需要大衣：':'不需大衣：')+'畫面上沒穿大衣 '+noCoat+'／'+out+' 人');
  add('天氣行為','W5-'+id,N(id)+'：頂棚下、攤位下的人不撐傘',dryUmb===0,'頂棚下撐傘 '+dryUmb+' 人');
  add('天氣行為','W7-'+id,N(id)+'：冷天、雨、雪、強風時戶外沒人戴寬邊草帽；穿雨衣的人戴兜帽、不疊帽子',straw===0&&hh===0,(s.coat?'冷天，':'')+why+'：戶外戴草帽 '+straw+' 人、雨衣兜帽上又戴帽子 '+hh+' 人（都應為 0）'+(strawDry?'；豁免：馬戲帳篷等室內戴草帽 '+strawDry+' 人':''));
  let q=0,qt=0;keys.forEach(k=>EVP[k].forEach(e=>{if(e.c!=='queue')return;qt++;if(vis(e.o))q++}));if(qt)add('天氣行為','W6-'+id,N(id)+'：雨、雪、強風時有頂攤位照常營業，攤位前有客人',w.wet?q>0:true,why+'：攤位前排隊的客人 '+q+'／'+qt+' 人'+(w.wet?'（應大於 0）':'（天氣好時客人坐在露天座位）'));
  /* W8：島上每一個畫出來的人（包括沒有接穿著系統的），下雨時頭上沒有屋頂就要有傘或雨衣 */
  if(w.rain||s.coat){let all=0,shel=0,bad=0,nw=0,nwOut=0;const eg=[];PEOPLE.forEach(Z=>{if(!vis(Z.g)||cityOf(Z)!==id)return;all++;const wr=inW.has(Z);if(!wr)nw++;if(roofOf(Z,id)){shel++;return}if(!wr)nwOut++;const o=Z.wo||{},okR=!w.rain||evAny(o.umb)||evAny(o.hood),okC=!s.coat||evAny(o.coat);if(okR&&okC)return;bad++;if(eg.length<3){Z.g.getWorldPosition(hp);eg.push('('+hp.x.toFixed(1)+','+hp.z.toFixed(1)+')'+(wr?'':'未接穿著'))}});
   add('天氣行為','W8-'+id,N(id)+'：下雨、冷天時，所有畫出來的人（含未接穿著系統的）頭上沒屋頂就要有傘或雨衣、冷天要穿大衣',bad===0,(w.rain?'下雨':'')+(w.rain&&s.coat?'、':'')+(s.coat?'冷天':'')+'：畫面上 '+all+' 人：頭上有屋頂 '+shel+'、其餘'+(w.rain?'沒撐傘也沒穿雨衣':'')+(w.rain&&s.coat?'或':'')+(s.coat?'沒穿大衣':'')+' '+bad+(eg.length?'（'+eg.join('、')+'）':'')+'；未接穿著系統 '+nw+' 人，其中露天 '+nwOut)}})}/* 每秒依各城天氣決定露天活動與人群（見 mkEvent 後的天氣行為） *//* 每秒依各城天氣／氣溫更新穿著 */
function stepW(w,dt){if(w.mv){const A=w.L.pp[w.a],B=w.L.pp[w.b];w.t+=w.sp*dt/(Math.hypot(B[0]-A[0],B[1]-A[1])||1);
 if(w.t>=1){w.t=0;w.prev=w.a;w.a=w.b;let nb=w.path.length?w.path.shift():null;if(nb==null){const ns=w.L.adj[w.a].filter(n=>n!==w.prev),c=ns.length?ns:w.L.adj[w.a];nb=c[Math.floor(Math.random()*c.length)]}w.b=nb}w.ph+=w.sp*dt*(w.pm||7)}
 const A=w.L.pp[w.a],B=w.L.pp[w.b],dx=B[0]-A[0],dz=B[1]-A[1],l=Math.hypot(dx,dz)||1;const sw=w.L.swo||SWO,so=w.off<0?-sw:sw;w.x=A[0]+dx*w.t-dz/l*so;w.z=A[1]+dz*w.t+dx/l*so;if(typeof S2walkClamp==='function'){const q=S2walkClamp(w.id,w.x,w.z);w.x=q[0];w.z=q[1]}/* 過橋：人行道偏移收進橋面，不從橋旁或橋下走過河面 */w.h+=wrapA(Math.atan2(dx,dz)-w.h)*Math.min(1,dt*7)}
function bfs(L,from,to){const q=[from],pr={};pr[from]=-1;while(q.length){const u=q.shift();if(u===to)break;L.adj[u].forEach(v=>{if(pr[v]===undefined){pr[v]=u;q.push(v)}})}const p=[];let u=to;while(u!==from&&u!==undefined&&u!==-1){p.unshift(u);u=pr[u]}return p}
function gait(Z,ph,mv){const s=Math.sin(ph)*mv,c=Math.cos(ph)*mv;Z.l[0].rotation.x=s*.65;Z.l[1].rotation.x=-s*.65;Z.k[0].rotation.x=Math.max(0,-c)*.9;Z.k[1].rotation.x=Math.max(0,c)*.9;Z.a[0].rotation.x=-s*.5;Z.a[1].rotation.x=s*.5;Z.a[0].rotation.z=Z.a[1].rotation.z=0;Z.e[0].rotation.x=Z.e[1].rotation.x=-.3;Z.tor.rotation.y=s*.12;Z.tor.rotation.x=.06*mv;Z.hd.rotation.y=-s*.06;return Math.abs(c)*.018}
const SK=[0xf1c9a5,0xe0ac82,0xc68863,0x8d5a3c],SH=[0xe8574a,0x3f7fc0,0xf2b632,0x4fa36a,0x8a5fb0,0xf4f1e8,0x2f3a4f],PN=[0x2f3a4f,0x3b4a6a,0x6a5a4a,0x222222],HR=[0x2a1d14,0x5a3a22,0xc9a050,0x1a1a1a];
isl.forEach((g,k)=>{const id=CT[k].id;const PFc=typeof PFon==='function'&&PFon(id);// 維也納行人改用與布拉格相同的行人造型（有腳、會走路擺動）
 for(let i=0;i<(PFc?5:3);i++){const Z=mkPerson(SK[i%4],SH[i%7],PN[i%4],HR[(i*3)%4],i%4,0xc8553d,undefined,i%6===0?['cap','dome','straw','beanie','bucket'][i%5]:null),w=Object.assign(mkW(id,.22+Math.random()*.12,(i%2?1:-1)*.04),{pm:18});Z.g.scale.setScalar(PSC);g.add(Z.g);WEAR.push({Z,id});live.push(t=>{stepW(w,DT);const b=gait(Z,w.ph,1);Z.g.position.set(w.x,.353+b*PSC+(typeof S2lift==='function'?S2lift(id,w.x,w.z):0),w.z);Z.g.rotation.y=w.h})}
 if(PFc){PFtraffic(g,id);return}
 S2walk(g,id,k);
 // 車輛比照維也納：使用維也納平台的汽車、公車、電車造型（實際尺寸，縮放 1）；維也納平台不存在時退回舊造型
 const VP=typeof PFon==='function'&&PFon('v')?PF('v'):null;
 if(VP){[0xe8574a].forEach(c=>addVeh(g,id,PFwrap(VP.makeCar(c)),.5+Math.random()*.2,VSC));/* 自用車每城 2→1 輛：使用者同意減少車流以避免事故與死結 */if(typeof S2vehBus==='function'){/* 依各城市實際車輛：電車、公車、計程車 */addVeh(g,id,PFwrap(S2vehBus(id)),.45+Math.random()*.1,VSC);(S2LIV[id].tram||[]).forEach((_,j)=>addVeh(g,id,PFwrap(S2vehTram(id,j)),.38+Math.random()*.1,VSC));addVeh(g,id,PFwrap(S2vehTaxi(id)),.55+Math.random()*.15,VSC);return}addVeh(g,id,PFwrap(VP.makeBus()),.45+Math.random()*.1,VSC);if(id!=='c')addVeh(g,id,PFwrap(VP.makeTram()),.4+Math.random()*.1,VSC);return}
 for(let i=0;i<2;i++)addVeh(g,id,mkCar([0xe8574a,0x5b8fd9][i]),.5+Math.random()*.2,1.2);
 addVeh(g,id,mkBus(({p:0x2f6fb0,v:0xd0242a,b:0x3f7fc0,k:0x2f9a5a,c:0xd9892b})[id]),.45+Math.random()*.1,1.1);
 if(id!=='c')addVeh(g,id,S2tram(id),.4+Math.random()*.1,1.1)});
function mkBike(i){const G=new THREE.Group(),Z=mkPerson(SK[i%4],SH[(i*2+1)%7],PN[i%4],HR[(i*3)%4],i%4,0xe8574a,undefined,i%2?'cap':null),wh=[];
 [-1,1].forEach(s=>{const w=new THREE.Group();w.position.set(0,.09,s*.17);const t=new THREE.Mesh(new THREE.TorusGeometry(.085,.012,6,16),M(0x222222));t.rotation.y=Math.PI/2;w.add(t);const sp=new THREE.Mesh(new THREE.BoxGeometry(.01,.17,.008),M(0x888888));w.add(sp);G.add(w);wh.push(w)});
 const bar=new THREE.Mesh(new THREE.CylinderGeometry(.01,.01,.36,5),M(0x3a4a6a));bar.rotation.x=Math.PI/2;bar.position.set(0,.17,0);G.add(bar);const hb=new THREE.Mesh(new THREE.CylinderGeometry(.01,.01,.14,5),M(0x3a4a6a));hb.rotation.z=Math.PI/2;hb.position.set(0,.22,.17);G.add(hb);
 Z.g.position.set(0,.02,-.03);G.add(Z.g);return{G,Z,wh}}
function mkSkate(i){const G=new THREE.Group(),Z=mkPerson(SK[i%4],SH[(i*3+2)%7],PN[(i+1)%4],HR[(i*2)%4],i%4,0x3f7fc0,undefined,'beanie');
 const bd=new THREE.Mesh(new THREE.BoxGeometry(.09,.012,.3),M(0xe8574a));bd.position.y=.045;G.add(bd);[-1,1].forEach(a=>[-1,1].forEach(b=>{const w=new THREE.Mesh(new THREE.CylinderGeometry(.02,.02,.015,8),M(0x222222));w.rotation.z=Math.PI/2;w.position.set(a*.05,.02,b*.09);G.add(w)}));
 Z.g.position.set(0,.05,0);Z.g.rotation.y=Math.PI/2;G.add(Z.g);return{G,Z}}
isl.forEach((g,k)=>{const id=CT[k].id;if(typeof PFon==='function'&&PFon(id))return;
 for(let i=0;i<1;i++){/* 單車每城 2→1：使用者同意減少以避免單車撞人 */const B=mkBike(i+k),w=mkW(id,.34+Math.random()*.1,0);WEAR.push({Z:B.Z,id,ride:1});B.G.scale.setScalar(PSC);g.add(B.G);live.push(t=>{stepW(w,DT);const s=Math.sin(w.ph*1.2),Z=B.Z;B.G.position.set(w.x,.34+(typeof S2lift==='function'?S2lift(id,w.x,w.z):0),w.z);B.G.rotation.y=w.h;Z.l[0].rotation.x=-.9+s*.6;Z.l[1].rotation.x=-.9-s*.6;Z.k[0].rotation.x=1+Math.max(0,s)*.4;Z.k[1].rotation.x=1+Math.max(0,-s)*.4;Z.a[0].rotation.x=Z.a[1].rotation.x=-1;Z.e[0].rotation.x=Z.e[1].rotation.x=-.2;Z.tor.rotation.x=.3;B.wh.forEach(q=>q.rotation.x=-w.ph*1.5)})}
 for(let i=0;i<2;i++){const B=mkSkate(i+k),w=mkW(id,.27+Math.random()*.08,0);WEAR.push({Z:B.Z,id,ride:1});B.G.scale.setScalar(PSC);g.add(B.G);live.push(t=>{stepW(w,DT);const Z=B.Z,s=Math.sin(t*3+i);B.G.position.set(w.x,.34+(typeof S2lift==='function'?S2lift(id,w.x,w.z):0),w.z);B.G.rotation.y=w.h;Z.l[0].rotation.x=.3;Z.l[1].rotation.x=-.3;Z.k[0].rotation.x=.5;Z.k[1].rotation.x=.5;Z.a[0].rotation.z=-.7+s*.15;Z.a[1].rotation.z=.7-s*.15;Z.tor.rotation.z=s*.06})}});
// fireworks
const FW=[],FQ=[];
function burst(x,y,z,col){const N=70,pos=new Float32Array(N*3),cols=new Float32Array(N*3),vel=[],cc=new THREE.Color(col);for(let i=0;i<N;i++){pos[i*3]=x;pos[i*3+1]=y;pos[i*3+2]=z;const a=Math.random()*6.283,b=Math.acos(2*Math.random()-1),sp=1.6+Math.random()*1.4;vel.push([Math.sin(b)*Math.cos(a)*sp,Math.cos(b)*sp,Math.sin(b)*Math.sin(a)*sp]);const hc=cc.clone().offsetHSL((Math.random()-.5)*.08,0,(Math.random()-.5)*.2);cols[i*3]=hc.r;cols[i*3+1]=hc.g;cols[i*3+2]=hc.b}
 const geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.BufferAttribute(pos,3));geo.setAttribute('color',new THREE.BufferAttribute(cols,3));
 const pt=new THREE.Points(geo,new THREE.PointsMaterial({size:.22,vertexColors:true,transparent:true,blending:THREE.AdditiveBlending,depthWrite:false}));pt.frustumCulled=false;sc.add(pt);FW.push({pt,pos,vel,age:0})}
function fireAt(Z,delay){const v=new THREE.Vector3();Z.g.getWorldPosition(v);FQ.push({at:delay,x:v.x+(Math.random()-.5)*2,y:v.y+2.4+Math.random()*1.5,z:v.z+(Math.random()-.5)*2,col:[0xff5577,0xffd54a,0x5ad7ff,0x7dff8a,0xc08cff][Math.floor(Math.random()*5)]})}
live.push(t=>{FQ.forEach(q=>q.at-=DT);for(let i=FQ.length-1;i>=0;i--)if(FQ[i].at<=0){burst(FQ[i].x,FQ[i].y,FQ[i].z,FQ[i].col);FQ.splice(i,1)}
 for(let i=FW.length-1;i>=0;i--){const f=FW[i];f.age+=DT;f.vel.forEach((v,j)=>{v[1]-=2.2*DT;f.pos[j*3]+=v[0]*DT;f.pos[j*3+1]+=v[1]*DT;f.pos[j*3+2]+=v[2]*DT});f.pt.geometry.attributes.position.needsUpdate=true;f.pt.material.opacity=Math.max(0,1-f.age/1.8)*(f.k||1);if(f.age>1.8){sc.remove(f.pt);f.pt.geometry.dispose();f.pt.material.dispose();FW.splice(i,1)}}});
// four friends
let ROLES=[{n:'MK',g:'m',st:0,hc:'#1a1a1a',sk:'#e0ac82',sh:'#f4f1e8',pn:'#2a2a2a',hat:'none',hatc:'#c8553d',out:'pants',av:'MK',bio:'喜歡看地圖和建築的探險隊長',bioEn:'I love maps and architecture, and I lead our exploring team.'},{n:'Olivia',g:'f',st:1,hc:'#8a6a4a',sk:'#f1c9a5',sh:'#f4f1e8',pn:'#3b4a6a',hat:'none',hatc:'#c8553d',out:'pants',av:'Olivia',bio:'愛逛咖啡館與市集的美食雷達',bioEn:'I am the food radar who loves cafes and markets.'},{n:'Jason',g:'m',st:0,hc:'#3a2a20',sk:'#f1c9a5',sh:'#4fa36a',pn:'#6a5a4a',hat:'cap',hatc:'#e8574a',out:'pants',av:'Jason',bio:'行程達人，最愛排路線',bioEn:'I plan our routes, and I love a good itinerary.'},{n:'Joanne',g:'f',st:2,hc:'#3a2a20',sk:'#e0ac82',sh:'#b07ad0',pn:'#4a4a6a',hat:'none',hatc:'#c8553d',out:'pants',av:'Joanne',bio:'喜歡拍照與收集明信片',bioEn:'I love taking photos and collecting postcards.'}];
function spawnChars(){for(let i=WEAR.length-1;i>=0;i--)if(WEAR[i].ch)WEAR.splice(i,1);CH.forEach(o=>{if(o.Z.g.parent)o.Z.g.parent.remove(o.Z.g);o.lb.remove();o.bd.remove();const i=hits.indexOf(o.hb);if(i>=0)hits.splice(i,1)});CH.length=0;
 ROLES.forEach((r,n)=>{const h=c=>parseInt(String(c).slice(1),16),Z=mkPerson(h(r.sk),h(r.sh),h(r.pn),h(r.hc),r.st,h(r.hatc||'#c8553d'),r.out,r.hat&&r.hat!=='none'?r.hat:null);Z.g.scale.setScalar(1);Z.g.userData.off=.75;isl[hostK].add(Z.g);
  const lb=document.createElement('div');lb.className='lb nm';const im=document.createElement('img');im.alt='';im.src=r.av&&r.av.startsWith('data:')?r.av:(AV[r.av]||AV.MK);const sp=document.createElement('span');sp.textContent=r.n;lb.appendChild(im);lb.appendChild(sp);$('#labels').appendChild(lb);
  const bb=new THREE.Object3D();bb.userData.off=1.2;Z.g.add(bb);const hb=new THREE.Mesh(new THREE.SphereGeometry(.5,8,6),new THREE.MeshBasicMaterial({visible:false}));hb.position.y=.3;hb.userData.ch=n;Z.g.add(hb);hits.push(hb);
  const bd=document.createElement('div');bd.className='lb say';bd.style.opacity=0;$('#labels').appendChild(bd);
  CH.push({Z,nm:r.n,lb,bd,bb,hb,w:Object.assign(mkW(CT[hostK].id,.35,0),{pm:16}),st:'walk',cd:2+n*1.5,sk:n,chat:null});const o=CH[CH.length-1];WEAR.push({Z,id:()=>o.w.id,ch:1})})}
const DLG=[['嗨～！','嗨嗨～好久不見！','最近好嗎？','超好的！剛吃了好吃的','哪一家？帶我去！','走～一起去！'],['哇～好巧！','你也在這裡逛啊','這裡景點好多','我超愛這座城市','等等一起拍照吧','好啊！我請客～'],['你吃飽了嗎？','還沒～正餓著','那邊有人氣餐廳','真的？走吧！','順便去逛市場','好耶～衝啊！']],GL=['大家好～！！','終於碰面啦！','乾杯～🍻','來張合照吧！','一、二、三～','耶～！'];
let hostK=0;spawnChars();
function startChat(ms,lines,dur){const ch={ms,lines,T:dur,tm:dur,nf:0};ms.forEach(o=>{o.st='chat';o.chat=ch;o.w.mv=0});for(let i=0;i<3;i++)fireAt(ms[0].Z,i*.2)}
live.push(t=>{const dt=DT;
 const hk=fc?Math.max(0,CT.findIndex(c=>c.id===fc)):hostK;if(hk!==hostK){hostK=hk;CH.forEach(o=>{isl[hk].add(o.Z.g);o.w=Object.assign(mkW(CT[hk].id,.35,0),{pm:16});o.st='walk';o.chat=null;o.cd=3;o.bd.style.opacity=0})}
 const late=typeof NATcrowd==='function'?NATcrowd():false;/* [Claude] 深夜 22:00–06:00：成員回家，不在街上逛（nature.js） */
 const done=new Set();
 if(!late)CH.forEach((o,i)=>{o.cd-=dt;const Z=o.Z,w=o.w;
  if(o.st==='chat'){const ch=o.chat;if(!done.has(ch)){done.add(ch);ch.tm-=dt}
   const el=ch.T-ch.tm,idx=Math.floor(el/1.7),sp=ch.ms[idx%ch.ms.length];o.sayOn=sp===o;if(sp===o)o.bd.textContent=ch.lines[idx%ch.lines.length];
   const q=ch.ms[(ch.ms.indexOf(o)+1)%ch.ms.length];w.h+=wrapA(Math.atan2(q.w.x-w.x,q.w.z-w.z)-w.h)*Math.min(1,dt*8);
   const b=gait(Z,0,0);Z.a[1].rotation.z=2.3+Math.sin(t*10+i)*.4;Z.e[1].rotation.x=-.2;Z.a[0].rotation.z=-.25;Z.g.position.set(w.x,.37+Math.abs(Math.sin(t*6+i))*.03+(typeof S2lift==='function'?S2lift(w.id,w.x,w.z):0),w.z);Z.g.rotation.y=w.h;
   if(ch.tm<=0)ch.ms.forEach(m=>{m.st='walk';m.cd=22;m.chat=null;m.w.mv=1;m.w.path=[];m.bd.style.opacity=0;m.Z.a[1].rotation.z=0})}
  else{o.sk-=dt;if(o.sk<=0){o.sk=3+Math.random()*2;const L=w.L;let tg;if(Math.random()<.65){const f=CH[(i+1+Math.floor(Math.random()*Math.max(1,CH.length-1)))%CH.length].w;tg=f.t<.5?f.a:f.b}else tg=L.cn&&L.cn.length?L.cn[Math.floor(Math.random()*L.cn.length)]:Math.floor(Math.random()*L.pp.length);w.path=tg===w.b?[]:bfs(L,w.b,tg)}
   stepW(w,dt);const b=gait(Z,w.ph,1);Z.g.position.set(w.x,.37+b+(typeof S2lift==='function'?S2lift(w.id,w.x,w.z):0),w.z);Z.g.rotation.y=w.h;o.sayOn=false;o.tip=(o.tip||0)-dt;if(o.tip<=0)o.bd.style.pointerEvents='none'}});
 const wk=CH.filter(o=>o.st==='walk'&&o.cd<=0);
 if(CH.length>2&&wk.length===CH.length&&CH.every(a=>CH.every(b=>Math.hypot(a.w.x-b.w.x,a.w.z-b.w.z)<3.6)))startChat(CH.slice(),GL,13);
 else for(let a=0;a<wk.length;a++)for(let b=a+1;b<wk.length;b++){const A=wk[a],B=wk[b];if(A.st==='walk'&&B.st==='walk'&&Math.hypot(A.w.x-B.w.x,A.w.z-B.w.z)<1.2)startChat([A,B],DLG[Math.floor(Math.random()*3)],10.2)}});
function mkBalloon(c1,c2){const G=new THREE.Group(),cv2=document.createElement('canvas');cv2.width=256;cv2.height=16;const x=cv2.getContext('2d');for(let i=0;i<8;i++){x.fillStyle=i%2?c1:c2;x.fillRect(i*32,0,32,16)}
 const g=new THREE.SphereGeometry(.9,24,18),p=g.attributes.position;for(let i=0;i<p.count;i++){const y=p.getY(i);if(y<0){const f=1+y/.9*.55;p.setX(i,p.getX(i)*f);p.setZ(i,p.getZ(i)*f)}}g.computeVertexNormals();
 const env=new THREE.Mesh(g,new THREE.MeshStandardMaterial({map:new THREE.CanvasTexture(cv2),roughness:.7}));env.scale.y=1.15;env.position.y=1.2;G.add(env);
 const bk=new THREE.Mesh(new THREE.BoxGeometry(.28,.2,.28),M(0x8a5a35));bk.position.y=-.35;G.add(bk);
 [[-1,-1],[1,-1],[-1,1],[1,1]].forEach(q=>{const r=new THREE.Mesh(new THREE.CylinderGeometry(.008,.008,.62,4),M(0x6a4a32));r.position.set(q[0]*.14,.02,q[1]*.14);r.rotation.z=-q[0]*.3;r.rotation.x=q[1]*.3;G.add(r)});
 const fl=new THREE.Mesh(new THREE.ConeGeometry(.06,.18,8),new THREE.MeshBasicMaterial({color:0xffb347}));fl.position.y=.12;G.add(fl);G.traverse(o=>{if(o.isMesh)o.castShadow=false});return G}
[['#e8574a','#fff3d6'],['#f2b632','#2f6fb0'],['#4fa36a','#fff3d6'],['#b07ad0','#f4f1e8'],['#3fb5a8','#fff3d6']].forEach((c,i)=>{const b=mkBalloon(c[0],c[1]);b.scale.setScalar(1.7);sc.add(b);live.push(t=>{const a=t*.02*(i%2?-1:1)+i*1.26;b.position.set(9+Math.cos(a)*62,7+i*1.2+Math.sin(t*.8+i)*.3,-10+Math.sin(a)*44);b.rotation.z=Math.sin(t*.6+i)*.05;b.rotation.y=t*.1})});
for(let i=0;i<3;i++){const b=new THREE.Group(),h=new THREE.Mesh(new THREE.BoxGeometry(1.4,.3,.5),M(0x8a5a35)),sl=new THREE.Mesh(new THREE.ConeGeometry(.45,1.6,3),new THREE.MeshToonMaterial({color:0xfff3d6,gradientMap:gm}));sl.scale.z=.1;sl.position.y=1;b.add(h,sl);sc.add(b);live.push(t=>{const a=t*.04*(i%2?-1:1)+i*2.1;b.position.set(9+Math.cos(a)*62,-3,-10+Math.sin(a)*44);b.rotation.y=-a+(i%2?-1:1)*Math.PI/2})}
function islEdge(id,d){const P=typeof PFHOST!=='undefined'&&PFHOST[id];if(P){const c=cm[id],k=CT.indexOf(c),g=isl[k];g.updateMatrixWorld(true);const ray=new THREE.Raycaster(new THREE.Vector3(c.x+d.x*10,.3,c.z+d.z*10),new THREE.Vector3(-d.x,0,-d.z));ray.params.Line.threshold=.001;ray.params.Points.threshold=.001;const h=ray.intersectObject(P.group,true).find(q=>q.object.isMesh);return h?10-h.distance:6.85}
 if(!(typeof V3ON!=='undefined'&&V3ON&&id==='v'))return 6.85;const h=6.79,rc=4.07;for(let r=5;r<11;r+=.02){const qx=Math.abs(d.x*r)-(h-rc),qz=Math.abs(d.z*r)-(h-rc);if(Math.hypot(Math.max(qx,0),Math.max(qz,0))+Math.min(Math.max(qx,qz),0)-rc>0)return r}return 6.85}
// 車站月台：把城市邊緣接到火車停靠的車頭位置，旅客不必跨越空隙
const DECKS=[];function stationDeck(C,d,edge){const r0=edge-.3,r1=edge+.42,L=r1-r0,G=new THREE.Group();G.position.set(C.x+d.x*(r0+L/2),0,C.z+d.z*(r0+L/2));G.rotation.y=Math.atan2(-d.z,d.x);sc.add(G);
 const deck=new THREE.Mesh(new THREE.BoxGeometry(L,.08,1.8),M(0xcfc4ad));deck.position.y=.27;deck.receiveShadow=true;G.add(deck);
 const lip=new THREE.Mesh(new THREE.BoxGeometry(.05,.01,1.8),M(0xf2c230));lip.position.set(L/2-.05,.315,0);G.add(lip);
 DECKS.push(G)}
const GWG=(()=>{/* 折棚：寬 0.3、高 0.32 的深色通道，表面有橫向褶紋（用頂點色做明暗條紋） */const g=new THREE.BoxGeometry(1,.32,.3,8,1,1),p=g.attributes.position,c=[];for(let i=0;i<p.count;i++){const k=Math.round((p.getX(i)+.5)*8)%2?.62:1;c.push(k,k,k)}g.setAttribute('color',new THREE.Float32BufferAttribute(c,3));return g})(),GWM=new THREE.MeshStandardMaterial({color:0x34363a,roughness:.9,vertexColors:true});
const SLPG=new THREE.BoxGeometry(.075,.03,.64),SLPM=new THREE.MeshStandardMaterial({color:0x6a4a32,roughness:.9});
R.forEach((r,ri)=>{const A=cm[r.a],B=cm[r.b],bow=r.a==='p'&&r.b==='b'?-24:4,dx=B.x-A.x,dz=B.z-A.z,dl=Math.hypot(dx,dz),px=-dz/dl,pz=dx/dl;
 const mid=new THREE.Vector3((A.x+B.x)/2+px*bow,0,(A.z+B.z)/2+pz*bow),d1=new THREE.Vector3(mid.x-A.x,0,mid.z-A.z).normalize(),d2=new THREE.Vector3(mid.x-B.x,0,mid.z-B.z).normalize();
 const iA=islEdge(r.a,d1),iB=islEdge(r.b,d2),eA=iA+.12,eB=iB+.12;stationDeck(A,d1,iA);stationDeck(B,d2,iB);const cu=new THREE.QuadraticBezierCurve3(new THREE.Vector3(A.x+d1.x*eA,0,A.z+d1.z*eA),mid,new THREE.Vector3(B.x+d2.x*eB,0,B.z+d2.z*eB)),pts=cu.getPoints(80),len=cu.getLength();
 const off=o=>new THREE.CatmullRomCurve3(pts.map((p,i)=>{const n=pts[Math.min(i+1,80)].clone().sub(pts[Math.max(i-1,0)]),l=Math.hypot(n.x,n.z)||1;return new THREE.Vector3(p.x-n.z/l*o,0,p.z+n.x/l*o)}));
 const bl=new THREE.Mesh(new THREE.TubeGeometry(cu,80,1.0,5),M(0x9a8a78));bl.scale.y=.1;bl.position.y=.12;sc.add(bl);
 const tracks=[-.38,.38].map(t=>{[-.22,.22].forEach(o=>{const m=new THREE.Mesh(new THREE.TubeGeometry(off(t+o),80,.05,4),M(0xcfd6dd));m.position.y=.25;sc.add(m)});return off(t)});
 // 枕木：兩條軌道各一組 InstancedMesh，每 0.17 一根，橫跨兩條鋼軌（軌距 0.44）
 tracks.forEach(cT=>{const Lt=cT.getLength(),n=Math.floor(Lt/.17),im=new THREE.InstancedMesh(SLPG,SLPM,n),d=new THREE.Object3D();for(let k=0;k<n;k++){const u=(k+.5)/n,q=cT.getPointAt(u),tq=cT.getTangentAt(u);d.position.set(q.x,.225,q.z);d.rotation.set(0,Math.atan2(-tq.z,tq.x),0);d.updateMatrix();im.setMatrixAt(k,d.matrix);for(let j=ISTR.length-1;j>=0;j--){const T=ISTR[j];if(Math.hypot(T.position.x-q.x,T.position.z-q.z)<1.1){sc.remove(T);ISTR.splice(j,1)}}}im.receiveShadow=true;sc.add(im)});
 const hit=new THREE.Mesh(new THREE.TubeGeometry(cu,30,1.4,5),new THREE.MeshBasicMaterial({visible:false}));hit.position.y=.2;hit.userData.r=r;sc.add(hit);hits.push(hit);routes.push({mesh:hit});
 const nc=Math.max(2,Math.min(4,Math.floor((len*.35/1.4-1.1)/.74)+1)),pit=.74*1.4/len,span=(nc-1)*pit,mg=.56*1.4/len,c0=span/2+mg,c1=Math.max(c0,1-span/2-mg),Tm=Math.max(2,(c1-c0)*len/1.1),Dw=2.5,Pd=2*(Tm+Dw),ez=x=>x*x*(3-2*x);
 for(let i=0;i<2;i++){const T=mkTrain(i===1&&'pv|vb|pb'.includes(r.a+r.b)?0xf2c230:(i?0x2f6fb0:0xc23a32),nc,TRTH[(ri*2+i)%TRTH.length]);/* 每列車一個彩繪主題 */T.forEach(c=>{c.scale.setScalar(1.4);sc.add(c)});const cT=tracks[i],o=(i*.5+Math.random()*.2)*Pd,Lt=cT.getLength(),HL=T.map((c,j)=>(j===0||j===nc-1?.7:.68)*1.4/2),GW=T.slice(1).map(()=>{/* 車廂間的連接通道（風琴折棚），每格隨兩節車廂端點更新 */const m=new THREE.Mesh(GWG,GWM);m.castShadow=false;sc.add(m);return m}),PA=new THREE.Vector3(),PB=new THREE.Vector3(),EF=[],EB=[];live.push(t=>{const tau=(t+o)%Pd,h=Tm+Dw,f=tau<Dw?0:tau<h?ez((tau-Dw)/Tm):tau<h+Dw?1:1-ez((tau-h-Dw)/Tm),uh=c0+(c1-c0)*f+span/2;{/* 去程（f 由 0→1）車頭在 0 號車；回程反過來；停站時維持上一次方向 */trDir(T,tau<Dw?(T.dir===undefined?true:T.dir):tau<h?true:tau<h+Dw?T.dir:false)}T.forEach((c,j)=>{/* 依弧長（getPointAt）等距排列：每節車廂取前後兩端在軌道上的點，車身沿兩點連線擺放，彎道上車端仍貼著軌道，間距固定 */const sj=(uh-j*pit)*len/* 車廂中心到起點的弧長 */,uF=Math.max(0,Math.min(1,(sj+HL[j])/Lt)),uB=Math.max(0,Math.min(1,(sj-HL[j])/Lt));cT.getPointAt(uF,PA);cT.getPointAt(uB,PB);c.position.set((PA.x+PB.x)/2,.27,(PA.z+PB.z)/2);c.rotation.y=Math.atan2(-(PA.z-PB.z),PA.x-PB.x);(EF[j]||(EF[j]=new THREE.Vector3())).copy(PA);(EB[j]||(EB[j]=new THREE.Vector3())).copy(PB)});
  GW.forEach((m,j)=>{const a=EB[j],b=EF[j+1],dx=a.x-b.x,dz=a.z-b.z,d=Math.hypot(dx,dz);m.position.set((a.x+b.x)/2,.27+.27*1.4,(a.z+b.z)/2);m.rotation.y=Math.atan2(-dz,dx);m.scale.x=d+.08})})}});

// camera control
let th=.35,ph=.95,ds=92,tg=new THREE.Vector3(4,0,-12),tth=th,tph=ph,tds=ds,ttg=tg.clone();
// 手勢（比照東京島）：單指（滑鼠左鍵）拖曳＝移動地圖，地面跟著手指走；雙指＝捏合縮放＋轉動旋轉，並跟著兩指平移；
// 兩指一起上下滑＝調整俯角；滾輪以游標所在處為中心縮放；右鍵或 Ctrl／Alt＋拖曳＝旋轉、俯角。放手後有短暫慣性滑行。
// 手勢期間鏡頭直接跟手（目前值與目標值一起改），不經過平滑追趕；點城市、點景點的飛行仍用原本的平滑。
const pt=new Map();let pd=0,mv=0,sx=0,sy=0,two=null,lastT=0,onLbl=false,fromLbl=false;const VEL={x:0,z:0};
let panMode=false;
const pxK=()=>2*ds*Math.tan(cam.fov*Math.PI/360)/Math.max(1,innerHeight);// 目標點附近，螢幕 1 像素等於地面多少單位
const clampT=v=>{v.x=Math.max(-48,Math.min(55,v.x));v.z=Math.max(-45,Math.min(35,v.z))};
function scrOff(dx,dy){const k=pxK(),fx=-Math.sin(th),fz=-Math.cos(th),rx=Math.cos(th),rz=-Math.sin(th),kv=k/Math.max(.25,Math.cos(ph));return{x:rx*dx*k-fx*dy*kv,z:rz*dx*k-fz*dy*kv}}// 螢幕上相對畫面中心 (dx,dy) 的點，在地面上離目標點多遠
function moveT(x,z){tg.x+=x;tg.z+=z;ttg.x+=x;ttg.z+=z;clampT(ttg);clampT(tg)}
function panBy(dx,dy){const o=scrOff(dx,dy);moveT(-o.x,-o.z);return o}
function zoomAt(x,y,f){const d0=ds,d1=Math.max(4,Math.min(100,ds*f));if(d1===d0)return;const o=scrOff(x-innerWidth/2,y-innerHeight/2),k=1-d1/d0;ds=tds=d1;moveT(o.x*k,o.z*k)}
function holdCam(){if(Math.hypot(ttg.x-tg.x,ttg.z-tg.z)>.6||Math.abs(tds-ds)>2){tg.copy(ttg);th=tth;ph=tph;ds=tds}/* 鏡頭還在飛往某城或景點時一碰手指：直接到目的地再開始手勢，不會停在兩城之間的半路上 */ttg.copy(tg);tth=th;tph=ph;tds=ds;VEL.x=VEL.z=0}
const mid=()=>{const a=[...pt.values()];return[(a[0][0]+a[1][0])/2,(a[0][1]+a[1][1])/2]};
const dist=()=>{const a=[...pt.values()];return Math.hypot(a[0][0]-a[1][0],a[0][1]-a[1][1])||1};
const angP=()=>{const a=[...pt.values()];return Math.atan2(a[1][1]-a[0][1],a[1][0]-a[0][0])};
cv.style.touchAction='none';
cv.addEventListener('pointerdown',e=>{subm();try{cv.setPointerCapture(e.pointerId)}catch(_){}pt.set(e.pointerId,[e.clientX,e.clientY]);mv=0;sx=e.clientX;sy=e.clientY;onLbl=fromLbl;holdCam();lastT=e.timeStamp;two=null;if(pt.size===2){pd=dist();two={d:dist(),a:angP(),m:mid()}}});
cv.addEventListener('pointermove',e=>{if(!pt.has(e.pointerId))return;const o=pt.get(e.pointerId),dx=e.clientX-o[0],dy=e.clientY-o[1];
 if(pt.size===1){mv+=Math.abs(dx)+Math.abs(dy);
  if(e.buttons===2||e.ctrlKey||e.altKey){th-=dx*.006;tth=th;ph=tph=Math.max(.35,Math.min(1.4,ph-dy*.005))}
  else{const q=panBy(dx,dy),dt=Math.max(8,e.timeStamp-lastT)/1000;VEL.x=VEL.x*.4-q.x/dt*.6;VEL.z=VEL.z*.4-q.z/dt*.6;lastT=e.timeStamp}}
 pt.set(e.pointerId,[e.clientX,e.clientY]);
 if(pt.size===2&&!two2){two2=1;requestAnimationFrame(twoStep)}mv+=pt.size===2?10:0});
// 雙指：同一幀內兩隻手指的移動合併後再算一次，避免一指先動、一指後動被誤判成旋轉或縮放
let two2=0;function twoStep(){two2=0;if(pt.size!==2){two=null;return}const d=dist(),a=angP(),m=mid();
 if(two){const dA=Math.atan2(Math.sin(a-two.a),Math.cos(a-two.a)),my=m[1]-two.m[1],dd=d-two.d;
  if(Math.abs(my)>2&&Math.abs(dd)<Math.max(3,Math.abs(my)*.3)&&Math.abs(dA)<.03){ph=tph=Math.max(.35,Math.min(1.4,ph-my*.004))}// 兩指一起上下滑：俯角
  else{panBy(m[0]-two.m[0],m[1]-two.m[1]);zoomAt(m[0],m[1],two.d/d);th+=dA;tth=th}}// 跟著兩指平移、以兩指中點縮放、轉動旋轉（手指順時針轉，畫面也順時針轉）
 two={d,a,m};VEL.x=VEL.z=0}
const up=e=>{if(!pt.has(e.pointerId))return;pt.delete(e.pointerId);if(pt.size<2)two=null;
 if(pt.size===0){if(e.timeStamp-lastT>180||mv<6)VEL.x=VEL.z=0;if(Math.abs(VEL.x)+Math.abs(VEL.z)>.5){ttg.x+=VEL.x*.2;ttg.z+=VEL.z*.2;clampT(ttg)}// 放手時還在滑：順勢再滑一小段（由原本的平滑追趕減速停下）
  if(e.type==='pointerup'&&mv<8&&!onLbl){if($('#index').classList.contains('open')){toggleIndex(false);return}pick(e.clientX,e.clientY)}}};
cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',up);
cv.addEventListener('contextmenu',e=>e.preventDefault());
cv.addEventListener('wheel',e=>{e.preventDefault();holdCam();zoomAt(e.clientX,e.clientY,Math.exp(e.deltaY*.0012))},{passive:false});
// 在標籤上開始的手勢也交給地圖：按住標籤拖曳＝移動、雙指＝縮放旋轉；只有「點一下」才算點標籤
{const L=document.getElementById('labels');if(L){['pointerdown','pointermove','pointerup','pointercancel'].forEach(t=>L.addEventListener(t,e=>{if(e.target!==L&&!e.target.closest('input,textarea,select')){fromLbl=true;cv.dispatchEvent(new PointerEvent(t,e));fromLbl=false}}));
 L.addEventListener('click',e=>{if(mv>=8){e.stopPropagation();e.preventDefault()}},true);L.addEventListener('wheel',e=>{e.preventDefault();cv.dispatchEvent(new WheelEvent('wheel',e))},{passive:false})}
 const onMap=e=>e.target===cv||(e.target.closest&&e.target.closest('#labels'));document.addEventListener('gesturestart',e=>{if(onMap(e))e.preventDefault()});document.addEventListener('gesturechange',e=>{if(onMap(e))e.preventDefault()})}// 只在地圖上攔 iOS 整頁縮放
const rc=new THREE.Raycaster(),v2=new THREE.Vector2();
function pick(x,y){v2.set(x/innerWidth*2-1,-(y/innerHeight)*2+1);rc.setFromCamera(v2,cam);
 const gp=new THREE.Vector3();let cid=null;if(rc.ray.intersectPlane(new THREE.Plane(new THREE.Vector3(0,1,0),-.3),gp))for(const c of CT)if(Math.hypot(gp.x-c.x,gp.z-c.z)<7.3){cid=c.id;break}
 if(!fc&&cid){goCity(cid);return}
 if(typeof V3pick==='function'&&V3pick(x,y))return;
 if(typeof PFpick==='function'&&PFpick(x,y))return;
 const h=rc.intersectObjects(hits.filter(o=>o.parent&&o.visible!==false&&(!o.userData.i&&o.userData.i!==0||o.parent.visible)))[0];
 if(h){const u=h.object.userData;if(u.ev)goEvent(u.ev);else if(u.ch!==undefined)charInfo(u.ch);else if(u.r)showRoute(u.r);else showPoi(u.i)}else if(cid&&cid!==fc)goCity(cid)}
function size(){rd.setSize(innerWidth,innerHeight,false);S2resize();cam.aspect=innerWidth/innerHeight;cam.updateProjectionMatrix()}
addEventListener('resize',size);size();
const V=new THREE.Vector3();
function label(l,obj,show){obj.getWorldPosition(V);V.y+=obj.userData.off||(obj.userData.i!==undefined?.7:3.2);V.project(cam);
 l.style.opacity=show&&V.z<1?1:0;l.style.left=(V.x*.5+.5)*innerWidth+'px';l.style.top=(-V.y*.5+.5)*innerHeight+'px'}
function loop(t){requestAnimationFrame(loop);const rt=t*.001,dtt=paused?0:rt-(loop.l===undefined?rt:loop.l);loop.l=rt;loop.a=(loop.a||0)+dtt;t=loop.a;
 tg.lerp(ttg,.07);th+=(tth-th)*.12;ph+=(tph-ph)*.12;ds+=(tds-ds)*.07;
 cam.position.set(tg.x+ds*Math.sin(ph)*Math.sin(th),ds*Math.cos(ph),tg.z+ds*Math.sin(ph)*Math.cos(th));cam.lookAt(tg.x,1,tg.z);
 
 pins.forEach(o=>{o.hd.position.y=.9+(o.i===sel?Math.abs(Math.sin(t*4))*.25:0);o.hd.scale.setScalar(o.i===sel?1.5:1)});
 clouds.forEach(c=>{if(c.position.y>-1)return;c.position.x+=.012;if(c.position.x>140)c.position.x=-120});sway.forEach((o,i)=>o.rotation.z=Math.sin(t*1.3+i)*.05);signs.forEach(s=>{s.rotation.y=th;if(s.parent){s.getWorldPosition(SGV);const f=Math.max(.32,Math.min(1,SGV.distanceTo(cam.position)/13));s.scale.setScalar(f)}});/* 近看時看板縮小（最小 0.32 倍），不蓋住建築 */live.forEach(f=>f(t));movers.forEach(m=>m.tr.position.copy(m.cu.getPoint((t*.07+m.o)%1)));
 CT.forEach((c,k)=>label(c.l,isl[k],!fc||fc===c.id));
 CH.forEach(o=>{label(o.lb,o.Z.g,o.Z.g.visible);label(o.bd,o.bb,o.Z.g.visible&&(o.sayOn||o.tip>0))});MAPL.forEach(o=>label(o.l,o.o,o.ov?(!fc&&ds>30):(o.ev?(!fc||fc===o.city):(fc===o.city&&ds<30))));const nv=pins.filter(o=>o.g.visible&&fc===o.p[0]).length;pins.forEach(o=>label(o.l,o.hd,o.g.visible&&fc===o.p[0]&&ds<26&&(o.i===sel||nv<=12)));EUdeclutter();EUnear();EUkUpd();
 S2render(rd,sc,cam)}
/* 標題不互相覆蓋：每 0.2 秒依畫面位置排一次，近的景點看板優先，其次城市名、地名、人物名、圖釘；和已排好的重疊就先不顯示 */
const SGV=new THREE.Vector3();const DC={t:0,hide:new Set(),sh:new Set()};
function EUdeclutter(){const now=performance.now();if(now-DC.t>200){DC.t=now;DC.hide=new Set();DC.sh=new Set();const R=[],W=innerWidth,H=innerHeight,cr=new THREE.Vector3(),cu=new THREE.Vector3(),wp=new THREE.Vector3(),ws=new THREE.Vector3(),q=new THREE.Vector3();cr.setFromMatrixColumn(cam.matrixWorld,0);cu.setFromMatrixColumn(cam.matrixWorld,1);
  const vis=o=>{for(;o;o=o.parent)if(o.visible===false)return false;return true},ov=(a,b)=>a.x0<b.x1&&b.x0<a.x1&&a.y0<b.y1&&b.y0<a.y1,pr=(v)=>{q.copy(v).project(cam);return[(q.x*.5+.5)*W,(-q.y*.5+.5)*H,q.z]};
  const S=[];signs.forEach(m=>{if(!m.parent||m.userData.bdShow===false||!vis(m.parent)||!(m.layers.test(cam.layers)||m.layers.mask===2))return;m.getWorldPosition(wp);m.getWorldScale(ws);const g=m.geometry.parameters||{width:1,height:1},hw=g.width*ws.x/2,hh=g.height*ws.y/2;const c=pr(wp);if(c[2]>1||c[2]<-1)return;
   const xs=[],ys=[],gw=g.width/2,gh=g.height/2;[[1,1],[1,-1],[-1,1],[-1,-1]].forEach(([a,b])=>{const v=new THREE.Vector3(a*gw,b*gh,0).applyMatrix4(m.matrixWorld),r=pr(v);xs.push(r[0]);ys.push(r[1])});[[1,1],[1,-1],[-1,1],[-1,-1]].forEach(([a,b])=>{const v=wp.clone().addScaledVector(cr,a*hw).addScaledVector(cu,b*hh),r=pr(v);xs.push(r[0]);ys.push(r[1])});/* 用看板四角的實際位置投影（看板跟著所在群組旋轉，不一定正對鏡頭） */const r={x0:Math.min(...xs),x1:Math.max(...xs),y0:Math.min(...ys),y1:Math.max(...ys)};if(r.x1<0||r.x0>W||r.y1<0||r.y0>H)return;S.push({m,r,d:wp.distanceTo(cam.position)})});
  S.sort((a,b)=>a.d-b.d).forEach(o=>{if(R.some(r=>ov(r,o.r)))DC.sh.add(o.m);else R.push(o.r)});
  const L=[];CT.forEach(c=>L.push(c.l));MAPL.forEach(o=>L.push(o.l));CH.forEach(o=>{L.push(o.bd);L.push(o.lb)});pins.forEach(o=>L.push(o.l));
  L.forEach(l=>{if(!l||l.style.opacity!=='1')return;const b=l.getBoundingClientRect();if(!b.width)return;const r={x0:b.left-4,x1:b.right+4,y0:b.top-3,y1:b.bottom+3};if(R.some(x=>ov(x,r)))DC.hide.add(l);else R.push(r)})}
 DC.hide.forEach(l=>{l.style.opacity=0});signs.forEach(m=>{m.visible=m.userData.bdShow!==false&&!DC.sh.has(m)})}
let paused=false,bird=false;
/* 夜間：月光（藍白平行光）＋偏暗環境光，靠路燈與窗光照亮街道 */const PAL=[[0,[0x070c20,0x1a2850,0x343a66],0x5a6aa8,0x161c38,.58,0x8ea2dc,.46,0x161c38,.03],[5,[0x070c20,0x1a2850,0x343a66],0x5a6aa8,0x161c38,.58,0x8ea2dc,.46,0x161c38,.03],[6,[0x3a4f86,0xe8a27a,0xffd9a8],0xffc9a0,0x6a7aa8,.7,0xffb98a,.8,0xd7b0a8,.25],[9,[0x6fb7e9,0xbfe3ee,0xfff3d6],0xffffff,0x9bb7c9,.85,0xfff4dc,1.1,0xcfe6ee,.1],[15,[0x6fb7e9,0xbfe3ee,0xfff3d6],0xffffff,0x9bb7c9,.85,0xfff4dc,1.1,0xcfe6ee,.1],[18.5,[0x27406e,0xf0a77a,0xffd9a0],0xffd6b0,0x4a5a8a,.75,0xffc890,.95,0xc9a0a8,.3],[22,[0x070c20,0x1a2850,0x343a66],0x5a6aa8,0x161c38,.58,0x8ea2dc,.46,0x161c38,.03],[24,[0x070c20,0x1a2850,0x343a66],0x5a6aa8,0x161c38,.58,0x8ea2dc,.46,0x161c38,.03]];
function applyTime(h){let i=0;while(i<PAL.length-2&&h>=PAL[i+1][0])i++;const A=PAL[i],B=PAL[i+1],k=Math.max(0,Math.min(1,(h-A[0])/(B[0]-A[0]))),C=(a,b)=>new THREE.Color(a).lerp(new THREE.Color(b),k),N=(a,b)=>a+(b-a)*k;
 const sk=[0,1,2].map(j=>'#'+C(A[1][j],B[1][j]).getHexString());const gl=C(A[1][2],B[1][2]).getHexString();
 const bg='radial-gradient(circle at 82% 10%,rgba(255,244,205,'+(h>6&&h<19?.7:.35)+') 0,rgba(255,244,205,0) 26%),linear-gradient('+sk[0]+' 0%,'+sk[1]+' 55%,'+sk[2]+' 100%)';
 document.documentElement.style.background=bg;document.body.style.background=bg;
 hl.color.copy(C(A[2],B[2]));hl.groundColor.copy(C(A[3],B[3]));hl.intensity=N(A[4],B[4]);dl.color.copy(C(A[5],B[5]));dl.intensity=N(A[6],B[6]);sc.fog.color.copy(C(A[7],B[7]));mapMats.forEach(m=>m.emissiveIntensity=N(A[8],B[8]));
 const hh=Math.floor(h),mm=Math.round((h-hh)*60);($('#tl')||{}).textContent=String(hh%24).padStart(2,'0')+':'+String(mm).padStart(2,'0')}
function toggleTime(v){const e=$('#timebox'),on=v===undefined?!e.classList.contains('open'):v;e.classList.toggle('open',on);$('#m-time').classList.toggle('on',on)}
function togglePause(){paused=!paused;$('#m-pause').classList.toggle('on',paused);$('#m-pause').textContent=paused?'▶ 播放':'⏸ 暫停'}
function toggleBird(){bird=!bird;$('#m-bird').classList.toggle('on',bird);tph=bird?.12:(fc?.8:.95)}
function renderIndex(){const q=($('#q').value||'').trim().toLowerCase();let h=sortBar();CT.forEach(c=>{const l=srt(P.map((p,i)=>[p,i]).filter(a=>a[0][0]===c.id&&(!q||(a[0][2]+TY[a[0][1]][0]+TT(a[0][2])+TT(TY[a[0][1]][0])).toLowerCase().includes(q))));if(l.length)h+='<div class="ih">'+c.cc+' '+c.n+'<small>'+l.length+'</small></div>'+l.map(itm).join('')});$('#ilist').innerHTML=h}
function toggleIndex(v){const e=$('#index'),on=v===undefined?!e.classList.contains('open'):v;e.classList.toggle('open',on);$('#m-list').classList.toggle('on',on);if(on){renderIndex();toggleTime(false)}}
addEventListener('keydown',e=>{if(e.key!=='Escape')return;if($('#index').classList.contains('open'))toggleIndex(false);else if($('#subm').classList.contains('open'))subm();else if($('#panel').classList.contains('open'))closeP()});
function setTheme(t,init){t=t==='pro'?'pro':'ghibli';document.documentElement.dataset.theme=t;if(!init)try{localStorage.setItem('eu_theme',t)}catch(e){}document.querySelectorAll('#thsel button').forEach(b=>b.classList.toggle('on',b.dataset.th===t))}
setTheme(document.documentElement.dataset.theme,1);
function togglePan(){panMode=!panMode;$('#m-pan').classList.toggle('on',panMode)}
function centerView(){let w=null;if(sel>=0){const po=pins.find(o=>o.i===sel);if(po){w=new THREE.Vector3();po.hd.getWorldPosition(w)}}if(w)ttg.set(w.x,0,w.z);else if(fc){const c=cm[fc];ttg.set(c.x,0,c.z)}else ttg.set(9,0,-12)}
function homeView(){toggleIndex(false);toggleTime(false);if(bird)toggleBird();goCity(null)}
let DB=null,canStore=false;const MEM={};
const KP=()=>'ck'+(window.AUTH?AUTH.ns:'')+':';
const LS={g:k=>{try{return JSON.parse(localStorage.getItem(KP()+k)||'null')}catch(e){return null}},s:(k,v)=>{try{localStorage.setItem(KP()+k,JSON.stringify(v));return true}catch(e){return false}}};
const dbOpen=()=>new Promise(r=>{let d=false;const f=()=>{if(!d){d=true;r()}};try{const q=indexedDB.open('euisland'+(window.AUTH?AUTH.ns:''),1);q.onupgradeneeded=()=>q.result.createObjectStore('ck');q.onsuccess=()=>{DB=q.result;f()};q.onerror=f;q.onblocked=f;setTimeout(f,1500)}catch(e){f()}});
const dbGet=k=>new Promise(r=>{const fb=()=>r(MEM[k]||LS.g(k)||[]);if(!DB)return fb();try{const q=DB.transaction('ck').objectStore('ck').get(k);q.onsuccess=()=>r(q.result||MEM[k]||[]);q.onerror=fb}catch(e){fb()}});
const dbPut=(k,v)=>{MEM[k]=v;if(window.AUTH)AUTH.onPut(k,v);return new Promise(r=>{if(!DB){LS.s(k,v);return r()}try{const q=DB.transaction('ck','readwrite').objectStore('ck').put(v,k);q.onsuccess=q.onerror=()=>r()}catch(e){LS.s(k,v);r()}})};
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
async function renderCk(i){const el=$('#ck');if(!el)return;const l=await dbGet(vk(i));
 el.innerHTML='<div class="ckh"><b>📍 打卡紀錄</b><small>'+(l.length?'已打卡 '+l.length+' 次':'尚未打卡')+'</small></div>'+l.map(r=>'<div class="ckc"><div class="ckm2"><span class="star">'+'★'.repeat(r.s||0)+'</span> <span translate="no">'+r.d+(r.who?' · '+esc(r.who):'')+'</span></div>'+gpsH(r)+(r.t?'<p translate="no">'+esc(r.t)+'</p>':'')+(r.ph&&r.ph.length?'<div class="ckp">'+r.ph.filter(Boolean).map(u=>'<img src="'+u+'" alt="">').join('')+'</div>':'')+'</div>').join('')}
let ckI=-1,ckS=5,ckPh=[];
function drawStars(){$('#stars').innerHTML=[1,2,3,4,5].map(n=>'<span class="'+(n<=ckS?'on':'')+'" onclick="ckS='+n+';drawStars()">★</span>').join('')}
let ckGps=null,ckGerr='';
function getGps(){ckGps=null;ckGerr='';const st=$('#ckgs');if(!$('#ckg').checked){st.textContent='這次不會記錄位置';return}st.textContent='定位中…';if(!navigator.geolocation){ckGerr='此環境不支援定位';st.textContent=ckGerr+'，可在下方手動輸入座標';return}navigator.geolocation.getCurrentPosition(p=>{ckGps={lat:+p.coords.latitude.toFixed(5),lng:+p.coords.longitude.toFixed(5),acc:Math.round(p.coords.accuracy)};st.textContent='已取得位置，誤差約 '+ckGps.acc+' 公尺'},e=>{ckGerr=e.code===1?'定位未授權，或被此預覽環境擋住':e.code===2?'目前無法取得位置':'定位逾時';st.textContent='無法取得定位：'+ckGerr+'。可按「重新定位」，或在下方手動輸入座標。'},{enableHighAccuracy:true,timeout:12000,maximumAge:30000})}
function ckG(){let g=$('#ckg').checked?ckGps:null;const m=($('#ckgm').value||'').match(/(-?\d{1,3}\.\d+)[,\s]+(-?\d{1,3}\.\d+)/);if(m)g={lat:+(+m[1]).toFixed(5),lng:+(+m[2]).toFixed(5),acc:0,manual:1};return g}
const gpsH=e=>e.gps?'<div class="ckm2">📌 <a target="_blank" rel="noopener" href="https://www.google.com/maps?q='+e.gps.lat+','+e.gps.lng+'">'+e.gps.lat+', '+e.gps.lng+'</a>'+(e.gps.manual?'（手動輸入）':'（±'+e.gps.acc+' 公尺）')+'</div>':'<div class="ckm2">📌 未記錄位置'+(e.gpsErr?'（'+esc(e.gpsErr)+'）':'')+'</div>';
const storeState=()=>DB?'永久（IndexedDB）':canStore?'暫時（localStorage，清除瀏覽資料會消失）':'無法儲存，關閉後資料會消失';
function openB(){$('#bk').classList.add('open');subm();$('#bk-st').textContent='儲存狀態：'+storeState();$('#bk-m').textContent=''}
function closeB(){$('#bk').classList.remove('open')}
async function bkExport(){const ph=$('#bk-ph').checked,ck={};for(const k of [...VIS]){const l=await dbGet(k);if(l.length)ck[k]=l.map(e=>ph?e:Object.assign({},e,{ph:[]}))}$('#bk-t').value=JSON.stringify({v:1,roles:ROLES,trip:TRIP,rto:RTO,ck});$('#bk-m').textContent='已產生。按「複製」，或長按文字全選後複製，貼到備忘錄、LINE 或 NAS 保存。'}
function bkCopy(){const t=$('#bk-t');t.select();try{navigator.clipboard.writeText(t.value).then(()=>{$('#bk-m').textContent='已複製'},()=>{document.execCommand('copy');$('#bk-m').textContent='已嘗試複製'})}catch(e){try{document.execCommand('copy')}catch(x){}}}
async function bkImport(){try{const d=JSON.parse($('#bk-t').value);if(d.roles&&d.roles.length&&!window.AUTH){ROLES=d.roles;await dbPut('roles',ROLES);spawnChars()}if(d.trip){TRIP=Object.assign(TRIP,d.trip);tpFix();tpSave()}if(d.rto){Object.assign(RTO,d.rto);dbPut('rto',RTO)}
 for(const k in (d.ck||{})){const cur=await dbGet(k),seen=new Set(cur.map(e=>e.d+'|'+e.t+'|'+e.who));d.ck[k].forEach(e=>{if(!seen.has(e.d+'|'+e.t+'|'+e.who))cur.push(e)});await dbPut(k,cur);VIS.add(k)}markPins();$('#bk-m').textContent='還原完成'}catch(e){$('#bk-m').textContent='格式不正確，無法還原'}}
function openCk(i){ckI=i;ckS=5;ckPh=[];$('#ckt0').textContent='📍 打卡：'+P[i][2];$('#ckw').innerHTML=(window.AUTH?AUTH.roles(ROLES):ROLES).map(r=>'<option>'+esc(r.n)+'</option>').join('');$('#ckgm').value='';getGps();$('#ckt').value='';$('#ckp').value='';$('#ckprev').innerHTML='';drawStars();$('#cknote').textContent='儲存狀態：'+storeState()+(DB||canStore?(window.AUTH?(AUTH.guest?'。訪客模式，內容只存在這台裝置的瀏覽器中。':'。已登入，內容會自動同步到你的 Google 雲端。'):'。照片與評論只存在這台裝置的瀏覽器中。'):'。請先到「設定 → 備份／還原」備份。');$('#ckm').classList.add('open')}
function closeCk(){$('#ckm').classList.remove('open')}
const shrink=f=>new Promise(r=>{const im=new Image(),u=URL.createObjectURL(f);im.onload=()=>{const s=Math.min(1,720/Math.max(im.width,im.height)),c=document.createElement('canvas');c.width=im.width*s;c.height=im.height*s;c.getContext('2d').drawImage(im,0,0,c.width,c.height);URL.revokeObjectURL(u);r(c.toDataURL('image/jpeg',.8))};im.onerror=()=>r('');im.src=u});
$('#ckp').addEventListener('change',async e=>{ckPh=[];for(const f of [...e.target.files].slice(0,4))ckPh.push(await shrink(f));$('#ckprev').innerHTML=ckPh.filter(Boolean).map(u=>'<img src="'+u+'" alt="">').join('')});
async function saveCk(){const i=ckI,k=vk(i),l=await dbGet(k);l.push({who:$('#ckw').value,gps:ckG(),gpsErr:ckGerr,s:ckS,t:$('#ckt').value.trim(),d:new Date().toLocaleDateString('zh-TW'),ph:ckPh.filter(Boolean)});await dbPut(k,l);VIS.add(k);markPins();closeCk();renderCk(i)}
function markPins(){pins.forEach(o=>{if(VIS.has(vk(o.i))&&!o.fl){const f=new THREE.Group();cy(f,.02,.02,.6,5,0xffffff,0,.3,0);const cl=new THREE.Mesh(new THREE.PlaneGeometry(.38,.24),new THREE.MeshBasicMaterial({color:0x4fcf6a,side:THREE.DoubleSide}));cl.position.set(.2,.5,0);f.add(cl);f.position.set(.4,.2,0);o.hd.add(f);o.fl=f}})}
(window.AUTH?AUTH.ready:Promise.resolve()).then(dbOpen).then(()=>window.AUTH?AUTH.pull():0).then(()=>{try{navigator.storage&&navigator.storage.persist&&navigator.storage.persist()}catch(e){}canStore=!!DB;if(!DB){try{localStorage.setItem('_t','1');localStorage.removeItem('_t');canStore=true}catch(e){}}
 try{if(DB){const q=DB.transaction('ck').objectStore('ck').getAllKeys();q.onsuccess=()=>{q.result.forEach(k=>VIS.add(k));markPins()}}}catch(e){}
 try{for(let n=0;n<localStorage.length;n++){const k=localStorage.key(n);if(k.startsWith(KP()))VIS.add(k.slice(KP().length))}markPins()}catch(e){}});
async function charInfo(n){const o=CH[n],r=ROLES[n];if(!o||!r)return;speakChar(n);const c=CT[hostK],av=r.av&&r.av.startsWith('data:')?r.av:(AV[r.av]||AV.MK),G={m:'男',f:'女',o:'其他'}[r.g]||'',OUT={pants:'褲子',skirt:'短裙',dress:'洋裝'}[r.out]||'',HT={none:'無',cap:'鴨舌帽',dome:'圓頂帽',straw:'草帽',beanie:'毛帽',bucket:'漁夫帽'}[r.hat||'none'];
 panel('<img class="rav" style="width:64px;height:64px" src="'+av+'" alt=""><h2>'+esc(r.n)+'</h2><div class="sub">'+c.cc+' '+c.n+' · 正在這裡逛街</div>'+(r.bio?'<div class="d">'+esc(r.bio)+'</div>':'')+kv([['性別',G],['服裝',OUT],['帽子',HT]])+'<button class="ckb" onclick="charTalk('+n+')">請 '+esc(r.n)+' 推薦一個景點</button><div id="cki"></div>');
 let h='';for(const i of P.map((p,j)=>j).filter(j=>P[j][0]===c.id)){(await dbGet(vk(i))).filter(e=>e.who===r.n).forEach(e=>{h+='<div class="ckc"><div class="ckm2"><b>'+P[i][3]+' '+esc(P[i][2])+'</b> <span class="star">'+'★'.repeat(e.s||0)+'</span> '+e.d+'</div>'+gpsH(e)+(e.t?'<p>'+esc(e.t)+'</p>':'')+(e.ph&&e.ph.length?'<div class="ckp">'+e.ph.filter(Boolean).map(u=>'<img src="'+u+'" alt="">').join('')+'</div>':'')+'</div>'})}
 const el=$('#cki');if(el)el.innerHTML='<div class="ckh"><b>📍 '+c.n+'的打卡紀錄</b></div>'+(h||'<small>'+esc(r.n)+'還沒在'+c.n+'打過卡。打卡時可以選擇是哪位角色。</small>')}
function charTalk(n){const o=CH[n],c=P.map((p,i)=>[p,i]).filter(a=>a[0][0]===CT[hostK].id&&a[0][1]!=='x'&&(rt(a[1])||0)>=4.4);if(!c.length)return;const a=c[Math.floor(Math.random()*c.length)];o.tip=7;sayEn(o.nm.replace(/[\u4e00-\u9fff]+/g,'')+' recommends '+enName(a[0])+'.',n);o.bd.textContent=o.nm+'：推薦「'+a[0][2]+'」★'+rt(a[1]).toFixed(1)+'（點我看詳情）';o.bd.style.pointerEvents='auto';o.bd.style.cursor='pointer';o.bd.onclick=()=>showPoi(a[1])}
// ===== trip planner =====
let TRIP={order:['p','c','v','k','b'],days:{p:2,c:1,v:2,k:1,b:2},sel:{},gift:{},mine:{p:[],c:[],v:[],k:[],b:[]}},tpCity=null;
function tpFix(){TRIP.order=TRIP.order||[];TRIP.days=TRIP.days||{};TRIP.mine=TRIP.mine||{};CT.forEach(c=>{if(!TRIP.order.includes(c.id))TRIP.order.splice(c.id==='c'?TRIP.order.indexOf('p')+1:TRIP.order.length,0,c.id);if(TRIP.days[c.id]==null)TRIP.days[c.id]=1;if(!TRIP.mine[c.id])TRIP.mine[c.id]=[]})}
const tpSave=()=>dbPut('trip',TRIP);
function openT(c){tpCity=c||null;$('#tp').classList.add('open');subm();toggleIndex(false);tRender()}
function closeT(){$('#tp').classList.remove('open')}
const tpIdx=(id,t)=>P.map((p,i)=>i).filter(i=>P[i][0]===id&&t.includes(P[i][1]));
function tRender(){const b=$('#tpb');
 if(!tpCity){const tot=TRIP.order.reduce((s,id)=>s+TRIP.days[id],0);
  b.innerHTML='<div class="gc"><b>總共 '+tot+' 天</b><br><small>設定每座城市待幾天，再點「編輯」選景點、餐廳與伴手禮。</small></div>'+TRIP.order.map((id,j)=>{const c=cm[id],n=P.map((p,i)=>i).filter(i=>P[i][0]===id&&TRIP.sel[vk(i)]),sm=n.filter(i=>'sm'.includes(P[i][1])).length,r=n.filter(i=>P[i][1]==='r').length,g=Object.keys(TRIP.gift).filter(k=>k.startsWith(id+':')).length;
   return '<div class="gc"><div class="gh2"><b>'+(j+1)+'. '+c.cc+' '+c.n+'</b><span><button class="gh tpb" onclick="tpMove('+j+',-1)">▲</button> <button class="gh tpb" onclick="tpMove('+j+',1)">▼</button></span></div><div class="gh2"><span>待 <button class="gh tpb" onclick="tpDay(\''+id+'\',-1)">−</button> <b>'+TRIP.days[id]+'</b> 天 <button class="gh tpb" onclick="tpDay(\''+id+'\',1)">＋</button></span><button class="gh tpb" onclick="tpCity=\''+id+'\';tRender()">編輯 ›</button></div><small>景點 '+sm+' · 餐廳 '+r+' · 伴手禮 '+g+'</small></div>'}).join('')+'<button class="ckb" onclick="tpCopy()">產生行程文字</button><textarea id="tpt" rows="7" style="width:100%;box-sizing:border-box;margin-top:8px" placeholder="按上面的按鈕會產生可複製的行程文字"></textarea>';return}
 const id=tpCity,c=cm[id],row=i=>'<label class="tpr"><input type="checkbox" '+(TRIP.sel[vk(i)]?'checked':'')+' onchange="tpSel('+i+',this.checked)"> '+P[i][3]+' '+esc(P[i][2])+(rt(i)?' <em>★'+rt(i).toFixed(1)+'</em>':'')+'</label>',gr=n=>'<label class="tpr"><input type="checkbox" '+(TRIP.gift[id+':'+n]?'checked':'')+' data-n="'+esc(n)+'" onchange="tpGift(\''+id+'\',this.dataset.n,this.checked)"> '+esc(n)+'</label>';
 b.innerHTML='<button class="gh" style="height:auto;padding:6px 12px" onclick="tpCity=null;tRender()">‹ 返回</button><h3 style="margin:8px 0">'+c.cc+' '+c.n+'（'+TRIP.days[id]+' 天）</h3><div class="ih">🏛 景點與博物館</div>'+tpIdx(id,'sm').map(row).join('')+'<div class="ih">🍽 餐廳與市場</div>'+tpIdx(id,'r').map(row).join('')+'<div class="ih">🎁 伴手禮</div>'+SV[id].concat(TRIP.mine[id]||[]).map(gr).join('')+'<div class="rrow" style="margin-top:8px"><input id="tpg" type="text" maxlength="30" placeholder="自訂伴手禮…" style="flex:1;padding:8px;border:1px solid var(--bd);border-radius:10px"><button class="gh tpb" onclick="tpAddG(\''+id+'\')">新增</button></div>'}
function tpSel(i,on){if(on)TRIP.sel[vk(i)]=1;else delete TRIP.sel[vk(i)];tpSave()}
function tpGift(id,n,on){const k=id+':'+n;if(on)TRIP.gift[k]=1;else delete TRIP.gift[k];tpSave()}
function tpAddG(id){const v=($('#tpg').value||'').trim().slice(0,30);if(!v)return;TRIP.mine[id]=(TRIP.mine[id]||[]).concat(v);TRIP.gift[id+':'+v]=1;tpSave();tRender()}
function tpDay(id,d){TRIP.days[id]=Math.max(1,Math.min(14,TRIP.days[id]+d));tpSave();tRender()}
function tpMove(j,d){const o=TRIP.order,k=j+d;if(k<0||k>=o.length)return;[o[j],o[k]]=[o[k],o[j]];tpSave();tRender()}
function tpToggle(i,btn){const k=vk(i);if(TRIP.sel[k])delete TRIP.sel[k];else TRIP.sel[k]=1;tpSave();btn.textContent=TRIP.sel[k]?'✓ 已加入行程（再點一下移除）':'＋ 加入行程'}
function tpCopy(){let t='';TRIP.order.forEach(id=>{const c=cm[id],n=P.map((p,i)=>i).filter(i=>P[i][0]===id&&TRIP.sel[vk(i)]),f=a=>a.map(i=>P[i][2]).join('、')||'（未選）',g=Object.keys(TRIP.gift).filter(k=>k.startsWith(id+':')).map(k=>k.slice(id.length+1)).join('、')||'（未選）';t+='【'+c.n+'】'+TRIP.days[id]+' 天\n景點：'+f(n.filter(i=>'sm'.includes(P[i][1])))+'\n餐廳：'+f(n.filter(i=>P[i][1]==='r'))+'\n伴手禮：'+g+'\n\n'});const e=$('#tpt');e.value=TT(t.trim());e.select();try{navigator.clipboard.writeText(e.value)}catch(x){}}
const tpD0=()=>TRIP.start?new Date(TRIP.start+'T00:00:00'):null,dAdd=(d,n)=>{const x=new Date(d);x.setDate(x.getDate()+n);return x},fD=d=>(d.getMonth()+1)+'/'+d.getDate()+'（'+(window.I18N?I18N.wd:'日一二三四五六'.split(''))[d.getDay()]+'）',tpOff=id=>{let o=0;for(const k of TRIP.order){if(k===id)break;o+=TRIP.days[k]}return o},tpRange=id=>{const d=tpD0();if(!d)return'';const a=dAdd(d,tpOff(id)),b=dAdd(a,TRIP.days[id]-1);return fD(a)+(TRIP.days[id]>1?' – '+fD(b):'')};
function tpStart(v){TRIP.start=v;tpSave();tRender()}
function tpDayOf(i,v){TRIP.dayOf=TRIP.dayOf||{};if(+v)TRIP.dayOf[vk(i)]=+v;else delete TRIP.dayOf[vk(i)];tpSave()}
function tRender(){const b=$('#tpb');TRIP.dayOf=TRIP.dayOf||{};
 if(!tpCity){const tot=TRIP.order.reduce((s,id)=>s+TRIP.days[id],0);
  b.innerHTML='<div class="gc"><b>總共 '+tot+' 天</b><label class="tpr">出發日期 <input type="date" value="'+(TRIP.start||'')+'" onchange="tpStart(this.value)" style="margin-left:auto"></label><small>設定出發日期後，各城市會自動算出日期；可以把每個景點、餐廳排到指定的哪一天。</small></div>'+TRIP.order.map((id,j)=>{const c=cm[id],n=P.map((p,i)=>i).filter(i=>P[i][0]===id&&TRIP.sel[vk(i)]),sm=n.filter(i=>'sm'.includes(P[i][1])).length,r=n.filter(i=>P[i][1]==='r').length,g=Object.keys(TRIP.gift).filter(k=>k.startsWith(id+':')).length;
   return '<div class="gc"><div class="gh2"><b>'+(j+1)+'. '+c.cc+' '+c.n+'</b><span><button class="gh tpb" onclick="tpMove('+j+',-1)">▲</button> <button class="gh tpb" onclick="tpMove('+j+',1)">▼</button></span></div>'+(tpRange(id)?'<small>'+tpRange(id)+'</small>':'')+'<div class="gh2"><span>待 <button class="gh tpb" onclick="tpDay(\''+id+'\',-1)">−</button> <b>'+TRIP.days[id]+'</b> 天 <button class="gh tpb" onclick="tpDay(\''+id+'\',1)">＋</button></span><button class="gh tpb" onclick="tpCity=\''+id+'\';tRender()">編輯 ›</button></div><small>景點 '+sm+' · 餐廳 '+r+' · 伴手禮 '+g+'</small></div>'}).join('')+'<button class="ckb" onclick="tpCopy()">產生行程文字</button><textarea id="tpt" rows="8" style="width:100%;box-sizing:border-box;margin-top:8px" placeholder="按上面的按鈕會產生可複製的行程文字"></textarea>';return}
 const id=tpCity,c=cm[id],d0=tpD0(),off=tpOff(id),dsel=i=>{const cur=TRIP.dayOf[vk(i)]||0;let o='<option value="0">未排日期</option>';for(let n=1;n<=TRIP.days[id];n++)o+='<option value="'+n+'"'+(cur===n?' selected':'')+'>第'+n+'天'+(d0?' '+fD(dAdd(d0,off+n-1)):'')+'</option>';return '<select onchange="tpDayOf('+i+',this.value)" style="margin-left:auto;max-width:140px">'+o+'</select>'},
 row=i=>'<label class="tpr"><input type="checkbox" '+(TRIP.sel[vk(i)]?'checked':'')+' onchange="tpSel('+i+',this.checked)"> '+P[i][3]+' '+esc(P[i][2])+(rt(i)?' <em>★'+rt(i).toFixed(1)+'</em>':'')+dsel(i)+'</label>',gr=n=>'<label class="tpr"><input type="checkbox" '+(TRIP.gift[id+':'+n]?'checked':'')+' data-n="'+esc(n)+'" onchange="tpGift(\''+id+'\',this.dataset.n,this.checked)"> '+esc(n)+'</label>';
 b.innerHTML='<button class="gh" style="height:auto;padding:6px 12px" onclick="tpCity=null;tRender()">‹ 返回</button><h3 style="margin:8px 0">'+c.cc+' '+c.n+'（'+TRIP.days[id]+' 天'+(tpRange(id)?'，'+tpRange(id):'')+'）</h3><div class="ih">🏛 景點與博物館</div>'+tpIdx(id,'sm').map(row).join('')+'<div class="ih">🍽 餐廳與市場</div>'+tpIdx(id,'r').map(row).join('')+'<div class="ih">🎁 伴手禮</div>'+SV[id].concat(TRIP.mine[id]||[]).map(gr).join('')+'<div class="rrow" style="margin-top:8px"><input id="tpg" type="text" maxlength="30" placeholder="自訂伴手禮…" style="flex:1;padding:8px;border:1px solid var(--bd);border-radius:10px"><button class="gh tpb" onclick="tpAddG(\''+id+'\')">新增</button></div>'}
function tpCopy(){TRIP.dayOf=TRIP.dayOf||{};const d0=tpD0();let t='';TRIP.order.forEach(id=>{const c=cm[id],n=P.map((p,i)=>i).filter(i=>P[i][0]===id&&TRIP.sel[vk(i)]&&'smr'.includes(P[i][1])),g=Object.keys(TRIP.gift).filter(k=>k.startsWith(id+':')).map(k=>k.slice(id.length+1)).join('、')||'（未選）';t+='【'+c.n+'】'+TRIP.days[id]+' 天'+(tpRange(id)?'　'+tpRange(id):'')+'\n';
 for(let k=1;k<=TRIP.days[id];k++){const it=n.filter(i=>TRIP.dayOf[vk(i)]===k);t+='第'+k+'天'+(d0?' '+fD(dAdd(d0,tpOff(id)+k-1)):'')+'：'+(it.map(i=>P[i][2]).join('、')||'（未排）')+'\n'}
 const un=n.filter(i=>!TRIP.dayOf[vk(i)]);if(un.length)t+='未排日期：'+un.map(i=>P[i][2]).join('、')+'\n';t+='伴手禮：'+g+'\n\n'});const e=$('#tpt');e.value=TT(t.trim());e.select();try{navigator.clipboard.writeText(e.value)}catch(x){}}
const poiText=i=>{const p=P[i],r=rt(i),rows=p[4].map(x=>x[0]+'：'+x[1]).join('；');return '• '+p[3]+' '+p[2]+(r?'（Google 評分 ★'+r.toFixed(1)+(RTV[p[2]]||RTO[p[2]]?'':' 約略')+'）':'')+'\n  '+rows+(p[5]?'\n  簡介：'+p[5]:'')+'\n  地圖：'+mapUrl(p)};
function tpCopy(){TRIP.dayOf=TRIP.dayOf||{};const d0=tpD0();let t='';TRIP.order.forEach(id=>{const c=cm[id],n=P.map((p,i)=>i).filter(i=>P[i][0]===id&&TRIP.sel[vk(i)]&&'smr'.includes(P[i][1])),g=Object.keys(TRIP.gift).filter(k=>k.startsWith(id+':')).map(k=>k.slice(id.length+1)).join('、')||'（未選）';t+='【'+c.n+'】'+TRIP.days[id]+' 天'+(tpRange(id)?'　'+tpRange(id):'')+'\n\n';
 for(let k=1;k<=TRIP.days[id];k++){const it=n.filter(i=>TRIP.dayOf[vk(i)]===k);t+='▶ 第'+k+'天'+(d0?' '+fD(dAdd(d0,tpOff(id)+k-1)):'')+'\n'+(it.map(poiText).join('\n')||'  （尚未排入景點或餐廳）')+'\n\n'}
 const un=n.filter(i=>!TRIP.dayOf[vk(i)]);if(un.length)t+='▶ 未排日期\n'+un.map(poiText).join('\n')+'\n\n';t+='🎁 伴手禮：'+g+'\n\n--------\n\n'});const e=$('#tpt');e.value=TT(t.trim());e.select();try{navigator.clipboard.writeText(e.value)}catch(x){}}
// ===== role manager =====
const rdef=i=>({n:'角色'+(i+1),g:'o',st:0,hc:'#2a1d14',sk:'#f1c9a5',sh:'#4f9ad0',pn:'#2f3a4f',hat:'none',hatc:'#c8553d',out:'pants',av:'',bio:'',bioEn:''});
const RS=[['#f1c9a5','膚色 1'],['#e0ac82','膚色 2'],['#c68863','膚色 3'],['#8d5a3c','膚色 4']];
const opt=(l,v)=>l.map(a=>'<option value="'+a[0]+'"'+(a[0]==v?' selected':'')+'>'+a[1]+'</option>').join('');
function openR(){if(window.AUTH){if(AUTH.guest||!AUTH.admin)return;return mOpen()}$('#rm').classList.add('open');toggleIndex(false);toggleTime(false);rRender()}
function closeR(){$('#rm').classList.remove('open')}
function rRender(){$('#rbody').innerHTML=ROLES.map((r,i)=>{const av=r.av&&r.av.startsWith('data:')?r.av:(AV[r.av]||'');return '<div class="gc rcard" data-i="'+i+'"><div class="rrow">'+(av?'<img class="rav" src="'+av+'" alt="">':'<span class="rav"></span>')+'<label class="up2">頭像<input type="file" accept="image/*" hidden onchange="rAv(this,'+i+')"></label><button class="gh" onclick="rNoAv('+i+')">移除頭像</button><button class="gh" onclick="rDel('+i+')">刪除</button></div>'+
 '<div class="rrow"><label>名字 <input type="text" class="r-n" maxlength="8" value="'+r.n.replace(/"/g,'&quot;')+'"></label><label>性別 <select class="r-g">'+opt([['m','男'],['f','女'],['o','其他']],r.g)+'</select></label></div>'+
 '<div class="rrow"><label>髮型 <select class="r-st">'+opt([[0,'短髮'],[1,'長髮'],[2,'包包頭'],[3,'馬尾']],r.st)+'</select></label><label>髮色 <input type="color" class="r-hc" value="'+r.hc+'"></label><label>膚色 <select class="r-sk">'+opt(RS,r.sk)+'</select></label></div>'+
 '<div class="rrow"><label>服裝 <select class="r-out">'+opt([['pants','褲子'],['skirt','短裙'],['dress','洋裝']],r.out)+'</select></label><label>上衣 <input type="color" class="r-sh" value="'+r.sh+'"></label><label>下身 <input type="color" class="r-pn" value="'+r.pn+'"></label></div>'+
 '<div class="rrow"><label>帽子 <select class="r-hat">'+opt([['none','無'],['cap','鴨舌帽'],['dome','圓頂帽'],['straw','草帽'],['beanie','毛帽'],['bucket','漁夫帽']],r.hat)+'</select></label><label>帽色 <input type="color" class="r-hatc" value="'+r.hatc+'"></label></div><div class="rrow"><label>介紹 <input type="text" class="r-bio" maxlength="40" style="max-width:220px" value="'+(r.bio||'').replace(/"/g,'&quot;')+'"></label></div><div class="rrow"><label>English intro（語音用） <input type="text" class="r-bioen" maxlength="90" style="max-width:240px" value="'+(r.bioEn||'').replace(/"/g,'&quot;')+'"></label></div></div>'}).join('')+
 '<div class="row2"><button class="gh" style="flex:1" onclick="rAdd()">＋ 新增角色</button><button class="ckb" onclick="rSave()">儲存並套用</button></div><small>最多 8 位角色，名字最多 8 個字。儲存狀態：'+storeState()+'。</small>'}
function rRead(){document.querySelectorAll('#rbody .rcard').forEach(c=>{const r=ROLES[+c.dataset.i],q=k=>c.querySelector('.r-'+k);r.n=(q('n').value||'角色').slice(0,8);r.g=q('g').value;r.st=+q('st').value;r.hc=q('hc').value;r.sk=q('sk').value;r.out=q('out').value;r.sh=q('sh').value;r.pn=q('pn').value;r.hat=q('hat').value;r.bio=q('bio').value;r.bioEn=q('bioen').value;r.hatc=q('hatc').value})}
function circ(f){return new Promise(r=>{const im=new Image(),u=URL.createObjectURL(f);im.onload=()=>{const c=document.createElement('canvas');c.width=c.height=112;const x=c.getContext('2d'),s=Math.min(im.width,im.height);x.save();x.beginPath();x.arc(56,56,54,0,6.283);x.clip();x.drawImage(im,(im.width-s)/2,(im.height-s)/2,s,s,0,0,112,112);x.restore();x.strokeStyle='#fff';x.lineWidth=4;x.beginPath();x.arc(56,56,54,0,6.283);x.stroke();URL.revokeObjectURL(u);r(c.toDataURL('image/png'))};im.onerror=()=>r('');im.src=u})}
function rAv(el,i){rRead();if(el.files[0])circ(el.files[0]).then(u=>{if(u)ROLES[i].av=u;rRender()})}
function rNoAv(i){rRead();ROLES[i].av='';rRender()}
function rAdd(){rRead();if(ROLES.length<8)ROLES.push(rdef(ROLES.length));rRender()}
function rDel(i){rRead();ROLES.splice(i,1);rRender()}
function rSave(){rRead();if(!ROLES.length)ROLES.push(rdef(0));dbPut('roles',ROLES);spawnChars();closeR()}

/* ===== 多人版：成員管理（帳號＋角色合併，只有管理員） ===== */
let RM=[],RMS=null;
const MERR={name_taken:'這個名字已被使用（每個名字只能有一位成員）',bad_email:'Email 格式不正確',bad_role:'名字不可空白，也不能含 < > " & \' 等符號',name_locked:'已有帳號的成員，名字不能修改（要換名字請刪除後重建）',last_admin:'至少要保留一位啟用中的管理員',self:'不能刪除自己',bound:'這個角色已綁定帳號，請用「刪除」連帳號一起刪',too_many:'最多 16 位成員',need_role:'至少要保留一個角色',not_found:'找不到這位成員',forbidden:'沒有權限',net:'連線失敗，請稍後再試',auth:'登入已失效，請重新登入'};
async function mOpen(){
 $('#rm').classList.add('open');toggleIndex(false);toggleTime(false);
 const b=document.querySelector('#rm .ghd b');if(b)b.textContent='👥 成員管理';
 $('#rbody').innerHTML='<p>讀取中…</p>';
 const x=await AUTH.api('mList');
 if(!x.ok){$('#rbody').innerHTML='<p>讀取失敗：'+esc(MERR[x.err]||x.err||'')+'</p>';return}
 mBuild(x.roles,x.members);mRender()
}
function mBuild(roles,mem){
 RMS={roles:roles,members:mem};
 const base=Array.isArray(roles)?roles:ROLES;
 RM=base.map(r=>({r:JSON.parse(JSON.stringify(r)),m:mem.find(u=>u.identity===r.n)||null,key:r.n,isNew:false}));
 mem.forEach(u=>{if(!RM.some(c=>c.m&&c.m.email===u.email)){const d=rdef(RM.length);d.n=String(u.identity).slice(0,8);RM.push({r:d,m:u,key:u.identity,isNew:false})}})
}
function mApp(r,i,lock){
 const av=r.av&&r.av.startsWith('data:')?r.av:(AV[r.av]||''),q=s=>String(s||'').replace(/"/g,'&quot;');
 return '<div class="rrow">'+(av?'<img class="rav" src="'+av+'" alt="">':'<span class="rav"></span>')+'<label class="up2">頭像<input type="file" accept="image/*" hidden onchange="mAv(this,'+i+')"></label><button class="gh" onclick="mNoAv('+i+')">移除頭像</button></div>'+
 '<div class="rrow"><label>名字 <input type="text" class="r-n" maxlength="8" value="'+q(r.n)+'"'+(lock?' readonly':'')+'></label><label>性別 <select class="r-g">'+opt([['m','男'],['f','女'],['o','其他']],r.g)+'</select></label></div>'+
 '<div class="rrow"><label>髮型 <select class="r-st">'+opt([[0,'短髮'],[1,'長髮'],[2,'包包頭'],[3,'馬尾']],r.st)+'</select></label><label>髮色 <input type="color" class="r-hc" value="'+r.hc+'"></label><label>膚色 <select class="r-sk">'+opt(RS,r.sk)+'</select></label></div>'+
 '<div class="rrow"><label>服裝 <select class="r-out">'+opt([['pants','褲子'],['skirt','短裙'],['dress','洋裝']],r.out)+'</select></label><label>上衣 <input type="color" class="r-sh" value="'+r.sh+'"></label><label>下身 <input type="color" class="r-pn" value="'+r.pn+'"></label></div>'+
 '<div class="rrow"><label>帽子 <select class="r-hat">'+opt([['none','無'],['cap','鴨舌帽'],['dome','圓頂帽'],['straw','草帽'],['beanie','毛帽'],['bucket','漁夫帽']],r.hat)+'</select></label><label>帽色 <input type="color" class="r-hatc" value="'+r.hatc+'"></label></div>'+
 '<div class="rrow"><label>介紹 <input type="text" class="r-bio" maxlength="40" style="max-width:220px" value="'+q(r.bio)+'"></label></div><div class="rrow"><label>English intro（語音用） <input type="text" class="r-bioen" maxlength="90" style="max-width:240px" value="'+q(r.bioEn)+'"></label></div>'
}
function mCard(c,i,me){
 const m=c.m,self=m&&m.email===me,dis=self?' disabled':'';
 const head=m?'<div class="rrow"><b>'+(m.role==='admin'?'👑 ':'')+esc(m.email)+'</b></div><div class="rrow"><small>'+(m.status==='disabled'?'已停用　':'')+(m.loggedIn?'最近登入 '+esc(m.lastLogin||'—'):'尚未登入')+'</small></div>':
  '<div class="rrow"><small>'+(c.isNew?'新成員':'待綁定：目前只有角色，沒有帳號')+'</small></div><div class="rrow"><label>Google Email <input type="email" class="r-em" style="max-width:230px" placeholder="留空＝只有角色，沒有帳號"></label></div>';
 const acct='<div class="rrow"><label>權限 <select class="r-perm"'+dis+'>'+opt([['user','一般使用者'],['admin','管理員']],m?m.role:'user')+'</select></label><label>狀態 <select class="r-status"'+dis+'>'+opt([['active','啟用'],['disabled','停用']],m?m.status:'active')+'</select></label></div>';
 return '<div class="gc rcard" data-i="'+i+'">'+head+acct+mApp(c.r,i,!!m)+'<div class="rrow"><button class="ckb" onclick="mSaveCard('+i+')">儲存這位成員</button>'+(self?'':'<button class="gh" onclick="mDelCard('+i+')">刪除</button>')+'<small class="rmsg"></small></div></div>'
}
function mRender(){
 const me=AUTH.me.email;
 $('#rbody').innerHTML='<small>一位成員＝一個 Google 帳號＋一個角色（名字、外觀、頭像）。Email 留空代表「只有角色、沒有帳號」，之後填上 Email 就會綁定。已有帳號的成員，名字不能修改。</small>'+RM.map((c,i)=>mCard(c,i,me)).join('')+'<div class="row2"><button class="gh" style="flex:1" onclick="mAdd()">＋ 新增成員</button></div><small>最多 16 位成員，名字最多 8 個字。每位成員各按自己的「儲存」；其他人重新整理頁面後才會看到變更。</small>'
}
function mRead(i){
 const c=RM[i],card=document.querySelector('#rbody .rcard[data-i="'+i+'"]');if(!c||!card)return;
 const r=c.r,q=k=>card.querySelector('.r-'+k);
 r.n=(q('n').value||'角色').trim().slice(0,8);r.g=q('g').value;r.st=+q('st').value;r.hc=q('hc').value;r.sk=q('sk').value;r.out=q('out').value;r.sh=q('sh').value;r.pn=q('pn').value;r.hat=q('hat').value;r.bio=q('bio').value;r.bioEn=q('bioen').value;r.hatc=q('hatc').value;
 const em=q('em');if(em)c.em=em.value.trim();
 const pm=q('perm'),st=q('status');if(pm)c.perm=pm.value;if(st)c.status=st.value
}
function mReadAll(){RM.forEach((c,i)=>mRead(i))}
function mAv(el,i){mReadAll();if(el.files[0])circ(el.files[0]).then(u=>{if(u)RM[i].r.av=u;mRender()})}
function mNoAv(i){mReadAll();RM[i].r.av='';mRender()}
function mAdd(){mReadAll();if(RM.length>=16){alert('最多 16 位成員');return}RM.push({r:rdef(RM.length),m:null,key:'',isNew:true});mRender()}
function mMsg(i,t){const e=document.querySelector('#rbody .rcard[data-i="'+i+'"] .rmsg');if(e)e.textContent=t}
async function mSaveCard(i){
 mReadAll();const c=RM[i];mMsg(i,'儲存中…');
 const body={email:c.m?c.m.email:(c.em||''),key:c.m?c.m.email:c.key,perm:c.perm||(c.m?c.m.role:'user'),status:c.status||(c.m?c.m.status:'active'),role:c.r};
 if(!Array.isArray(RMS.roles))body.seed=ROLES;
 const x=await AUTH.api('mSave',body);
 if(!x.ok){mMsg(i,'失敗：'+(MERR[x.err]||x.err));return}
 ROLES=x.roles;dbPut('roles',ROLES);spawnChars();
 RMS={roles:x.roles,members:x.members};
 c.m=x.members.find(u=>u.identity===c.r.n)||null;c.key=c.r.n;c.isNew=false;c.em='';
 RM.forEach(o=>{if(o!==c&&o.m){const f=x.members.find(u=>u.email===o.m.email);if(f)o.m=f}});
 mRender();mMsg(i,'已儲存')
}
async function mDelCard(i){
 mReadAll();const c=RM[i];
 if(c.isNew){RM.splice(i,1);mRender();return}
 if(!c.m&&!Array.isArray(RMS.roles)){
  if(RM.length<=1)return;if(!confirm('刪除角色「'+c.r.n+'」？'))return;
  RM.splice(i,1);ROLES=ROLES.filter(r=>r.n!==c.r.n);dbPut('roles',ROLES);spawnChars();mRender();return}
 if(!confirm(c.m?'刪除成員「'+c.r.n+'」（'+c.m.email+'）？\n帳號會一併刪除，他的雲端資料夾會丟進 Google 雲端硬碟垃圾桶。':'刪除角色「'+c.r.n+'」？'))return;
 mMsg(i,'刪除中…');
 const x=await AUTH.api('mDel',{email:c.m?c.m.email:'',name:c.key,purge:!!c.m});
 if(!x.ok){mMsg(i,'失敗：'+(MERR[x.err]||x.err));return}
 if(Array.isArray(x.roles))ROLES=x.roles;else ROLES=ROLES.filter(r=>r.n!==c.r.n);
 dbPut('roles',ROLES);spawnChars();RMS={roles:x.roles,members:x.members};
 RM.splice(i,1);RM.forEach(o=>{if(o.m){const f=x.members.find(u=>u.email===o.m.email);if(f)o.m=f}});mRender()
}
// ===== sound =====
const SND={on:false,amb:true,voc:true,vol:.6,ctx:null,m:null,mus:null,eb:null,lay:{},nb:null,city:'_',duck:0,sg:null,gv:''};
const AMB={p:{crowd:.04,water:.03,wind:.01,bell:330,tram:1,hoof:0,bird:1,cow:0},v:{crowd:.035,water:0,wind:.02,bell:262,tram:1,hoof:1,bird:1.2,cow:0},b:{crowd:.04,water:.05,wind:.015,bell:392,tram:1,hoof:0,bird:.8,cow:0},k:{crowd:.025,water:.05,wind:.04,bell:294,tram:0,hoof:0,bird:1.2,cow:1},c:{crowd:.03,water:.05,wind:.02,bell:349,tram:0,hoof:0,bird:1.1,cow:0},_:{crowd:.015,water:.01,wind:.07,bell:330,tram:0,hoof:0,bird:1,cow:1}};
const SG={
v:{bpm:132,type:'triangle',vol:.085,vib:1,mel:[[67,1],[62,.5],[67,.5],[62,.5],[67,.5],[62,.5],[67,.5],[71,1],[74,2],[0,1],[72,1],[69,.5],[72,.5],[69,.5],[72,.5],[69,.5],[72,.5],[66,1],[69,1],[62,2],[67,1],[62,.5],[67,.5],[62,.5],[67,.5],[62,.5],[67,.5],[71,1],[74,2],[0,1],[72,1],[69,.5],[72,.5],[69,.5],[72,.5],[69,.5],[72,.5],[67,2],[62,1],[67,1]],acc:(t,b)=>{const p=b%4;note(mf(p%2?50:43),t,.35,'triangle',.05);if(p===1||p===3)[55,59,62].forEach(x=>note(mf(x),t,.3,'triangle',.02))}},
b:{bpm:130,type:'sawtooth',vol:.03,vib:1,mel:[[74,.5],[77,.5],[81,1],[79,.5],[77,.5],[76,1],[74,.5],[77,.5],[81,.5],[85,.5],[86,2],[85,.5],[82,.5],[81,1],[79,.5],[77,.5],[76,.5],[73,.5],[74,2]],acc:(t,b)=>note(mf(b%2?45:50),t,.3,'triangle',.05)},
p:{bpm:130,type:'triangle',vol:.075,vib:1,mel:[[64,.5],[66,.5],[67,.5],[69,.5],[71,.5],[71,.5],[72,.5],[71,.5],[69,.5],[67,.5],[66,.5],[67,.5],[64,1.5],[0,1.5],[71,.5],[72,.5],[74,.5],[76,.5],[79,.5],[79,.5],[78,.5],[76,.5],[74,.5],[72,.5],[71,.5],[72,.5],[71,1.5],[0,1.5]],acc:(t,b)=>note(mf([52,59,55,59][b%4]),t,.6,'sine',.04)},
k:{bpm:100,type:'triangle',vol:.06,mel:[[69,1],[72,1],[76,2],[74,1],[72,1],[69,2],[67,1],[69,1],[72,2],[69,3],[0,1]],acc:(t,b)=>{if(b%4===0)note(mf(45),t,2,'sine',.04)}}};
const mf=m=>440*Math.pow(2,(m-69)/12);
SG['p:ev']=SG.p;SG.c={bpm:120,type:'triangle',vol:.07,vib:1,mel:[[62,1],[66,1],[69,1],[67,1],[64,1],[62,1],[66,1],[69,1],[74,2],[0,1],[73,1],[71,1],[69,1],[67,1],[66,1],[64,1],[62,3]],acc:(t,b)=>note(mf([50,57,54,57][b%4]),t,.6,'sine',.04)};SG['c:ev']={bpm:110,type:'square',vol:.035,mel:[[62,.5],[66,.5],[69,1],[66,.5],[69,.5],[74,1],[73,.5],[71,.5],[69,1],[66,.5],[62,.5],[64,1],[62,2],[0,1]],acc:(t,b)=>{if(b%2===0)note(mf(b%4?43:50),t,.25,'triangle',.07);else[62,66,69].forEach(x=>note(mf(x),t,.15,'triangle',.025))}};
SG['v:ev']={bpm:100,type:'triangle',vol:.09,vib:1,mel:[[64,1],[64,1],[65,1],[67,1],[67,1],[65,1],[64,1],[62,1],[60,1],[60,1],[62,1],[64,1],[64,1.5],[62,.5],[62,2],[64,1],[64,1],[65,1],[67,1],[67,1],[65,1],[64,1],[62,1],[60,1],[60,1],[62,1],[64,1],[62,1.5],[60,.5],[60,2]],acc:(t,b)=>{const p=b%4,r=[48,43,48,43,48,43,50,43][Math.floor(b/4)%8];if(p===0)note(mf(r),t,.7,'sine',.06);if(p===2)[55,59,62].forEach(x=>note(mf(x),t,.5,'triangle',.02))}};
SG['k:ev']={bpm:150,type:'square',vol:.035,mel:[[72,.5],[76,.5],[79,.5],[76,.5],[72,.5],[76,.5],[79,1],[77,.5],[81,.5],[84,.5],[81,.5],[77,.5],[81,.5],[84,1],[83,.5],[79,.5],[74,.5],[79,.5],[83,.5],[79,.5],[74,1],[72,1],[0,1]],acc:(t,b)=>{if(b%2===0)note(mf([48,43][Math.floor(b/2)%2]),t,.25,'triangle',.07);else[60,64,67].forEach(x=>note(mf(x),t,.15,'triangle',.025))}};
SG['b:ev']={bpm:140,type:'sawtooth',vol:.03,vib:1,mel:[[81,1],[80,.5],[81,.5],[77,1],[76,1],[74,.5],[76,.5],[77,.5],[76,.5],[74,1],[72,1],[71,.5],[72,.5],[74,.5],[72,.5],[71,.5],[69,.5],[68,1],[69,2]],acc:(t,b)=>{if(b%2===0)note(mf(b%4?52:45),t,.3,'triangle',.06);else[57,60,64].forEach(x=>note(mf(x),t,.2,'triangle',.02))}};
function note(f,t,d,type,v,vib){const c=SND.ctx,o=c.createOscillator(),g=c.createGain();o.type=type;o.frequency.value=f;if(vib){const l=c.createOscillator(),lg=c.createGain();l.frequency.value=5.5;lg.gain.value=f*.012;l.connect(lg);lg.connect(o.frequency);l.start(t);l.stop(t+d+.1)}
 g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.02);g.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(g);g.connect(SND.mus);o.start(t);o.stop(t+d+.05)}
function tone(f,t,d,v,dest){const c=SND.ctx,o=c.createOscillator(),g=c.createGain();o.frequency.value=f;g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(v,t+.01);g.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(g);g.connect(dest||SND.m);o.start(t);o.stop(t+d+.05)}
function bell(f){const t=SND.ctx.currentTime;[1,2.4,3,4.2].forEach((r,i)=>tone(f*r,t,4,.05/(i+1)))}
function ding(){const t=SND.ctx.currentTime;tone(1800,t,.25,.03);tone(1800,t+.22,.25,.03)}
function bd(f0,f1,t,d,v,type){const c=SND.ctx,o=c.createOscillator(),g=c.createGain();o.type=type||'sine';o.frequency.setValueAtTime(f0,t);o.frequency.exponentialRampToValueAtTime(f1,t+d);g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(v,t+Math.min(.02,d/3));g.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(g);g.connect(SND.eb);o.start(t);o.stop(t+d+.02)}
function chirp(){bd(2400+Math.random()*800,3600,SND.ctx.currentTime,.1,.03)}
function trill(){const t=SND.ctx.currentTime,f=2800+Math.random()*600;for(let i=0;i<7;i++)bd(f,f+500,t+i*.07,.06,.025)}
function cuckoo(){const t=SND.ctx.currentTime;bd(780,760,t,.28,.07);bd(640,620,t+.34,.4,.07)}
function blackbird(){const t=SND.ctx.currentTime;[1400,1750,1250,1900,1600].forEach((f,i)=>bd(f,f*1.05,t+i*.22,.18,.04))}
function gull(){const t=SND.ctx.currentTime;bd(1300,2000,t,.3,.035,'sawtooth');bd(1900,1200,t+.32,.35,.03,'sawtooth')}
function hawk(){const t=SND.ctx.currentTime;bd(2500,3600,t,.5,.04);bd(3600,2200,t+.5,.9,.04)}
function cowbell(){const t=SND.ctx.currentTime;[0,.28,.6,.95].forEach((d,i)=>tone(i%2?820:1120,t+d,.5,.03,SND.eb))}
const BD={p:[blackbird,chirp,trill],v:[cuckoo,chirp,trill,blackbird],b:[gull,chirp,trill],k:[cuckoo,hawk,chirp,trill],c:[cuckoo,blackbird,chirp,trill],_:[hawk,cuckoo,chirp,trill]};
function hoofs(){const c=SND.ctx,t0=c.currentTime+.1;for(let k=0;k<8;k++)[0,.18].forEach(d=>{const s=c.createBufferSource(),f=c.createBiquadFilter(),g=c.createGain(),t=t0+k*.5+d;s.buffer=SND.nb;f.type='lowpass';f.frequency.value=700;g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(.09,t+.01);g.gain.exponentialRampToValueAtTime(.0001,t+.07);s.connect(f);f.connect(g);g.connect(SND.m);s.start(t,Math.random(),.09)})}
function sInit(){if(SND.ctx)return;const C=window.AudioContext||window.webkitAudioContext;if(!C)return;const c=SND.ctx=new C();SND.m=c.createGain();SND.m.gain.value=0;SND.m.connect(c.destination);
 const nb=c.createBuffer(1,c.sampleRate*2,c.sampleRate),d=nb.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;SND.nb=nb;
 const mk=(type,f,q)=>{const s=c.createBufferSource();s.buffer=nb;s.loop=true;const fl=c.createBiquadFilter();fl.type=type;fl.frequency.value=f;fl.Q.value=q;const g=c.createGain();g.gain.value=0;s.connect(fl);fl.connect(g);g.connect(SND.m);s.start();return g};
 SND.lay={crowd:mk('bandpass',600,.5),water:mk('lowpass',900,.3),wind:mk('lowpass',300,.2)};SND.mus=c.createGain();SND.mus.gain.value=0;SND.mus.connect(SND.m);
 SND.eb=c.createGain();SND.eb.connect(SND.m);const dl=c.createDelay(2),fb=c.createGain(),lp=c.createBiquadFilter(),wet=c.createGain();dl.delayTime.value=.42;fb.gain.value=.42;lp.type='lowpass';lp.frequency.value=2200;wet.gain.value=.55;SND.eb.connect(dl);dl.connect(lp);lp.connect(fb);fb.connect(dl);lp.connect(wet);wet.connect(SND.m)}
function ambApply(){if(!SND.ctx)return;const A=AMB[SND.city.split(':')[0]]||AMB._,t=SND.ctx.currentTime,on=SND.on&&SND.amb?1:0,k=SND.duck?.4:1;['crowd','water','wind'].forEach(n=>SND.lay[n].gain.setTargetAtTime(A[n]*on*k,t,.5));SND.mus.gain.setTargetAtTime(on*k,t,.3);SND.eb.gain.setTargetAtTime(on*k,t,.3)}
function ambFor(id){if(id&&/:ev$/.test(id)&&typeof EVWX!=='undefined'&&EVWX[id.slice(0,-3)]&&EVWX[id.slice(0,-3)].paused)id=id.slice(0,-3);/* 雨雪強風、露天表演暫停時不放表演音樂，只放城市環境音 */SND.city=id||'_';ambApply()}
function sTick(){if(!SND.on||!SND.ctx||!SND.amb)return;const c=SND.ctx,A=AMB[SND.city.split(':')[0]]||AMB._;
 if(Math.random()<.04*A.bird){const f=BD[SND.city.split(':')[0]]||BD._;f[Math.floor(Math.random()*f.length)]()}
 if(A.tram&&Math.random()<.008)ding();if(Math.random()<.004)bell(A.bell);if(A.hoof&&Math.random()<.01)hoofs();if(A.cow&&Math.random()<.006)cowbell();
 const S=SG[SND.city];if(!S)return;const spb=60/S.bpm;if(SND.sg!==SND.city){SND.sg=SND.city;SND.nt=SND.at=c.currentTime+.2;SND.mi=0;SND.ab=0}
 while(SND.nt<c.currentTime+.5){const m=S.mel[SND.mi%S.mel.length];if(m[0])note(mf(m[0]),SND.nt,m[1]*spb*.95,S.type,S.vol,S.vib);SND.nt+=m[1]*spb;SND.mi++}
 while(SND.at<c.currentTime+.5){S.acc(SND.at,SND.ab);SND.at+=spb;SND.ab++}}
setInterval(sTick,120);
function toggleSound(){SND.on=!SND.on;if(SND.on){sInit();if(!SND.ctx){SND.on=false;$('#snd-st').textContent='此環境不支援聲音';return}SND.ctx.resume();SND.sg=null;SND.m.gain.setTargetAtTime(SND.vol,SND.ctx.currentTime,.1);ambApply();loadVoices()}else{if(SND.ctx)SND.m.gain.setTargetAtTime(0,SND.ctx.currentTime,.1);try{speechSynthesis.cancel()}catch(e){}}
 $('#m-snd').innerHTML=SND.on?'🔊<small>聲音</small>':'🔇<small>靜音</small>';$('#m-snd').classList.toggle('on',SND.on);$('#snd-st').textContent=SND.on?'聲音：開啟':'聲音：靜音'}
$('#snd-amb').addEventListener('change',e=>{SND.amb=e.target.checked;ambApply()});$('#snd-voc').addEventListener('change',e=>{SND.voc=e.target.checked;if(!SND.voc)try{speechSynthesis.cancel()}catch(x){}});
$('#snd-vol').addEventListener('input',e=>{SND.vol=e.target.value/100;if(SND.ctx&&SND.on)SND.m.gain.setTargetAtTime(SND.vol,SND.ctx.currentTime,.05)});
$('#snd-voice').addEventListener('change',e=>{SND.gv=e.target.value});
// ---- English narration
const VO={all:[],f:[],m:[]};
function loadVoices(){try{const q=x=>/premium|enhanced|natural|neural|siri/i.test(x.name)?0:1,FN=/samantha|karen|moira|tessa|victoria|allison|ava|susan|zira|jenny|aria|catherine|fiona|kate|serena|female|google us english/i,MN=/daniel|alex|fred|oliver|tom|david|mark|guy|aaron|arthur|george|rishi|male/i,v=speechSynthesis.getVoices().filter(x=>/^en/i.test(x.lang)).sort((a,b)=>q(a)-q(b));VO.all=v;VO.f=v.filter(x=>FN.test(x.name)&&!/(^|\W)male/i.test(x.name));VO.m=v.filter(x=>MN.test(x.name)&&!/female/i.test(x.name));$('#snd-voice').innerHTML='<option value="">自動</option>'+v.map(x=>'<option>'+esc(x.name)+'</option>').join('')}catch(e){}}
try{speechSynthesis.onvoiceschanged=loadVoices}catch(e){}
function voiceFor(n){const g=(ROLES[n]||{}).g,pool=g==='f'?VO.f:g==='m'?VO.m:(n%2?VO.f:VO.m),p=pool.length?pool:VO.all;return p.length?p[n%p.length]:null}
function enName(p){const e=EN[p[2]];if(e)return e[0];return p[2].replace(/[（(].*?[）)]/g,'').replace(/[\u4e00-\u9fff\u3000-\u303f]+/g,' ').replace(/\s+/g,' ').trim()||'this place'}
function enPrice(t){if(!t)return'';if(/免費/.test(t))return'It is free.';const m=/(€|HUF|CZK)\s?([\d,]+)(?:\s?[–-]\s?([\d,]+))?/.exec(t);if(!m)return'';const u={'€':'euros','HUF':'forints','CZK':'Czech korunas'}[m[1]],a=m[2].replace(/,/g,''),b=m[3]?m[3].replace(/,/g,''):'';return b?'It costs about '+a+' to '+b+' '+u+'.':'It costs about '+a+' '+u+'.'}
function enText(i){const p=P[i],c=cm[p[0]].en,e=EN[p[2]],r=rt(i),kind={s:'sight',m:'museum',r:'place to eat',x:'transport hub',w:'public toilet'}[p[1]];
 let t=enName(p).replace(/^./,x=>x.toUpperCase())+(p[1]==='x'?'. Public transport in '+c+'. See the panel for tickets and routes.':'. '+(e?e[1].replace(/^./,x=>x.toUpperCase())+'. It is in '+c+'.':'A '+kind+' in '+c+'.'));
 const row=p[4].find(x=>/票價|價位/.test(x[0]));if(p[1]!=='x'&&row)t+=' '+enPrice(row[1]);if(r)t+=' Its Google rating is about '+r.toFixed(1)+' stars.';return t}
function sayEn(txt,n){if(!SND.on||!SND.voc||!window.speechSynthesis)return;try{if(!VO.all.length)loadVoices();speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(txt),g=n>=0?(ROLES[n]||{}).g:'f';let v=n>=0?voiceFor(n):(VO.all.find(x=>x.name===SND.gv)||VO.f[0]||VO.all[0]);u.lang='en-US';if(v){u.voice=v;u.lang=v.lang}u.pitch=n>=0?(g==='f'?1.08:g==='m'?.94:1)+((n%3)-1)*.04:1;u.rate=.95;u.volume=Math.min(1,SND.vol*1.4+.2);u.onstart=()=>{SND.duck=1;ambApply()};u.onend=u.onerror=()=>{SND.duck=0;ambApply()};speechSynthesis.speak(u)}catch(e){}}
function speakPoi(i){if(SND.on&&SND.voc)sayEn(enText(i),-1)}
function speakChar(n){const r=ROLES[n];if(!r)return;const nm=r.n.replace(/[\u4e00-\u9fff]+/g,'')||'a friend';sayEn("Hi, I'm "+nm+'. '+(r.bioEn||'')+" I'm walking around "+CT[hostK].en+' right now. Come along!',n)}
$('#tm').addEventListener('input',e=>applyTime(+e.target.value));$('#tm').value=clockHour();applyTime(clockHour());chips();function layoutDock(){const b=$('.top').getBoundingClientRect().bottom+8,d=$('.dock');document.documentElement.style.setProperty('--ptop',b+'px');$('#tg-dock').style.top=b+'px';d.style.top=(b+40)+'px';d.style.maxHeight=Math.max(120,innerHeight-b-60)+'px';$('#subm').style.top=(b+40)+'px';document.documentElement.style.setProperty('--subh',Math.max(160,innerHeight-(b+40)-32)+'px')}/* 減掉上下內距與邊框約 20px，再留 12px */
function toggleTop(){const t=$('.top');t.classList.toggle('min');$('#tg-top').textContent=t.classList.contains('min')?'▾':'☰';layoutDock()}
function subm(k){const e=$('#subm');if(!k){e.classList.remove('open');$('#m-view').classList.remove('on');$('#m-set').classList.remove('on');return}const same=e.classList.contains('open')&&e.dataset.k===k;e.dataset.k=k;e.classList.toggle('open',!same);$('#sub-view').style.display=k==='view'?'block':'none';$('#sub-set').style.display=k==='set'?'block':'none';$('#m-view').classList.toggle('on',!same&&k==='view');$('#m-set').classList.toggle('on',!same&&k==='set')}
function toggleDock(){subm();const d=$('.dock');d.classList.toggle('hide');$('#tg-dock').textContent=d.classList.contains('hide')?'☰':'✕'}
layoutDock();addEventListener('resize',layoutDock);try{new ResizeObserver(layoutDock).observe($('.top'))}catch(e){}rd.shadowMap.needsUpdate=true;loop(0);
EUswapAll();if(typeof V3finish==='function')V3finish();
if(typeof PFfinish==='function')PFfinish();if(typeof S2riverWins==='function'&&!S2RW.done)S2riverWins();if(typeof NATdecor==='function')NATdecor();if(typeof wxGroup==='function')wxGroup();if(typeof S2mergeStatic==='function')S2mergeStatic();
