// ux.js — 介面體驗調整（在 app.js 之後載入）。移除這個檔案與 style.css 末段「UX 3.0」即可還原。
// 1. 地圖去雜訊：3D 名稱看板只顯示離鏡頭最近的幾個，已選取的地點一定顯示，全景時全部隱藏
// 2. 桌機頂部搜尋框（與清單抽屜的搜尋同步）
// 3. 設定分組標題、一次性操作提示
(()=>{
 const $=s=>document.querySelector(s),mob=()=>matchMedia('(max-width:819px)').matches;

 // ---------- 1. 名稱看板依距離顯示 ----------
 const V=new THREE.Vector3(),C=new THREE.Vector3();
 function boards(){if(typeof signs==='undefined'||typeof cam==='undefined')return;cam.getWorldPosition(C);const K=mob()?6:10,MAXD=15,list=[];
  let keep=null;if(typeof sel!=='undefined'&&sel!=null&&typeof pins!=='undefined'){const po=pins.find(o=>o.i===sel);if(po)keep=po.g}
  for(const m of signs){if(!m.material||m.material.depthTest!==false)continue;let vis=true;for(let p=m.parent;p;p=p.parent){if(p.visible===false&&p!==m){vis=false;break}}
   if(!vis){if(m.userData.bdShow!==false){m.userData.bdShow=false;if(typeof DC!=='undefined')DC.t=0}continue}m.getWorldPosition(V);const d=V.distanceTo(C);let pinned=false;if(keep){for(let p=m.parent;p;p=p.parent)if(p===keep){pinned=true;break}}
   /* 只算畫面裡的：原本連畫面外的也佔名額，手機上會一塊都不剩 */V.project(cam);const h=m.userData.bdShow===true,on=V.z<1&&Math.abs(V.x)<(h?1.06:.96)&&Math.abs(V.y)<(h?1.06:.96);list.push({m,d:h?d-1.5:d,pinned,on,h,p:m.userData.pri||0})}
  list.sort((a,b)=>b.p-a.p||a.d-b.d);/* 大地標先，再看遠近 */let n=0;const now=performance.now();for(const o of list){const show=o.pinned||(o.on&&o.d<(o.p?30:MAXD)&&n<K)||(o.h&&o.on&&now-(o.m.userData.bdAt||0)<1200)||false;if(show&&!o.h&&!o.pinned&&now-(o.m.userData.bdAt||0)<1200)continue;/* 剛換過的 1.2 秒內不再換，慢慢轉動時不會一明一滅 */if(show&&!o.pinned)n++;if(o.m.userData.bdShow!==show){o.m.userData.bdShow=show;o.m.userData.bdAt=now;if(typeof DC!=='undefined')DC.t=0}/* 只記下要不要顯示；實際開關交給每一幀的避讓（EUdeclutter）一起算，看板和標題不會有一瞬間重疊 */}}
 setInterval(boards,180);

 // ---------- 2. 頂部搜尋 ----------
 const tq=$('#tq'),q=$('#q');
 if(tq&&q){tq.addEventListener('input',()=>{q.value=tq.value;if(!$('#index').classList.contains('open'))toggleIndex(true);renderIndex();tq.focus()});
  tq.addEventListener('keydown',e=>{if(e.key==='Escape'){tq.value='';q.value='';toggleIndex(false);tq.blur()}});
  q.addEventListener('input',()=>{tq.value=q.value})}
 // 手機版：點「搜尋」分頁時直接把游標放進搜尋框
 const ml=$('#m-list');if(ml)ml.addEventListener('click',()=>{if($('#index').classList.contains('open')&&mob())setTimeout(()=>q&&q.focus(),320)});

 // ---------- 3. 左側選單：常駐、不再需要 ✕ 收合 ----------
 const d=$('.dock');if(d)d.classList.remove('hide');

 // ---------- 4. 設定分組標題（語言選擇器由 i18n.js 插入，等它出現後補標題） ----------
 function langHead(){const s=$('#sub-set'),l=s&&s.querySelector('.langsel');if(!l)return false;if(!s.querySelector('.sh-lang')){const h=document.createElement('div');h.className='sh sh-lang';h.textContent=(window.T?T('語言'):'語言');s.insertBefore(h,l)}return true}
 if(!langHead()){let n=0;const iv=setInterval(()=>{if(langHead()||++n>40)clearInterval(iv)},150)}

 // ---------- 5. 一次性操作提示 ----------
 const hint=$('.hint');let seen=false;try{seen=localStorage.getItem('eu_hint')==='1'}catch(e){}
 if(hint){if(seen)hint.classList.add('gone');else{hint.classList.add('toast');const done=()=>{hint.classList.add('gone');try{localStorage.setItem('eu_hint','1')}catch(e){}};setTimeout(done,7000);const cv=$('#c');if(cv)cv.addEventListener('pointerdown',()=>setTimeout(done,1200),{once:true})}}
})();

/* ===== 合批：送出繪製前，把不會各自移動的零件合成大塊一次送 =====
   原本的物件樹完全不動（點選、自檢、天氣、換穿著照舊）；只在 S2render 畫的那一瞬間，把「子物件清單」換成精簡版：
   合進大塊的零件和整串都合完的群組先拿掉，換成合好的大塊，畫完立刻換回來。形狀、顏色、材質、影子都相同。
   會動的東西（車、人、電車）以「一起動的一組」為單位合，跟著它移動。
   零件被藏起來、換材質、換顏色、自己動了：當張就從大塊拿掉，改回單獨畫。 */
(()=>{if(typeof S2render0==='undefined'||S2Q().get('bt')==='0')return;
const T=new WeakMap();const st={mem:0,bat:0,ev:0,why:{},on:false};
const V3=THREE.Vector3;const defK='function(){}',bk=m=>{const k=m.customProgramCacheKey();return k.startsWith('SN')?k.slice(2):k};
const tx=t=>t?t.uuid:'';const VM=()=>S2mergeStatic.VM||new Set();
/* 這種材質的設定全部寫成字串；顏色相同與否另外看 */
const sig=m=>[m.type,m.side,m.shadowSide,m.flatShading,m.fog,m.wireframe,m.blending,m.depthFunc,m.depthTest,m.depthWrite,m.colorWrite,m.stencilWrite,m.alphaTest,m.opacity,m.polygonOffset&&m.polygonOffsetFactor+'_'+m.polygonOffsetUnits,m.dithering,m.premultipliedAlpha,m.toneMapped,m.precision,m.clippingPlanes?1:0,m.roughnessMap||m.metalnessMap?m.roughness+'_'+m.metalness:typeof m.roughness,tx(m.map),tx(m.emissiveMap),tx(m.normalMap),tx(m.bumpMap),tx(m.roughnessMap),tx(m.metalnessMap),tx(m.aoMap),tx(m.lightMap),tx(m.alphaMap),tx(m.envMap),tx(m.displacementMap),tx(m.gradientMap),m.emissive?m.emissive.r+','+m.emissive.g+','+m.emissive.b+'*'+m.emissiveIntensity:'',m.reflectivity,m.envMapIntensity,m.vertexColors,m.userData.snc,m.userData.sn].join();
const plain=m=>bk(m)===THREE.Material.prototype.customProgramCacheKey.call({onBeforeCompile:THREE.Material.prototype.onBeforeCompile})&&!m.userData.slab&&!m.userData.euLit&&!m.userData.euPack;
const okG=g=>{if(!g||!g.isBufferGeometry||g.isInstancedBufferGeometry||Object.keys(g.morphAttributes).length||g.drawRange.start!==0||g.drawRange.count!==Infinity||!g.attributes.position||!g.attributes.normal||g.attributes.tangent||g.attributes.position.normalized||g.attributes.normal.normalized&&!(g.attributes.normal.array instanceof Int8Array||g.attributes.normal.array instanceof Int16Array)||g.attributes.color&&g.attributes.color.itemSize!==3)return false;for(const k in g.attributes)if(g.attributes[k].isInterleavedBufferAttribute)return false;return true};
const okO=o=>{if(!o.isMesh||o.isInstancedMesh||o.isSkinnedMesh||Array.isArray(o.material)||o.customDepthMaterial||o.onBeforeRender!==THREE.Object3D.prototype.onBeforeRender)return false;const m=o.material;if(!m||m.transparent||m.visible===false||m.isShaderMaterial||m.clippingPlanes)return false;const L=o.layers.mask;return(L===1||L===8)&&okG(o.geometry)};
const loc=o=>{const p=o.position,q=o.quaternion,s=o.scale;return[p.x,p.y,p.z,q._x,q._y,q._z,q._w,s.x,s.y,s.z]},same=(o,c)=>{const p=o.position,q=o.quaternion,s=o.scale;return c[0]===p.x&&c[1]===p.y&&c[2]===p.z&&c[3]===q._x&&c[4]===q._y&&c[5]===q._z&&c[6]===q._w&&c[7]===s.x&&c[8]===s.y&&c[9]===s.z};
/* 每個節點的紀錄：{o, up(上一層紀錄), bd(屬於哪一組), m(零件), vis, n(子物件數), l(精簡清單)} */
const BD=[],LODS=[];const matC=new Map();
const isMv=new Set();/* 自己會動的節點 */
const seed=()=>{const A=o=>o&&o.isObject3D&&isMv.add(o);VEHS.forEach(v=>(v.parts||[]).forEach(A));CH.forEach(o=>A(o.Z.g));if(typeof WK!=='undefined')WK.forEach(w=>{for(const k in w)if(w[k]&&w[k].isObject3D&&w[k]!==sc&&!isl.includes(w[k]))A(w[k])});movers.forEach(m=>A(m.tr));sway.forEach(A);signs.forEach(A);pins.forEach(o=>A(o.hd));if(typeof EUCHZ!=='undefined')EUCHZ.forEach(z=>A(z.g))};
const skip=new Set();
/* 粗糙度、金屬度只有數字不同：寫進頂點，其他都一樣的就能合在一起 */const RM=s=>{s.vertexShader='attribute vec2 rm;varying vec2 vRm;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvRm=rm;');s.fragmentShader='varying vec2 vRm;\n'+s.fragmentShader.replace('#include <roughnessmap_fragment>','float roughnessFactor=vRm.x;').replace('#include <metalnessmap_fragment>','float metalnessFactor=vRm.y;')};
const mat=(m,bake)=>{/* 大塊用的材質：同一種設定全島共用一份 */if(!bake)return m;const k=sig(m);let r=matC.get(k);if(!r){const c=m.clone();c.onBeforeCompile=THREE.Material.prototype.onBeforeCompile;c.customProgramCacheKey=THREE.Material.prototype.customProgramCacheKey;const on=m.userData.snOn;c.userData={};c.vertexColors=true;c.color.set(0xffffff);if(m.isMeshStandardMaterial&&!m.roughnessMap&&!m.metalnessMap){c.onBeforeCompile=RM;c.customProgramCacheKey=()=>'RM'}if(m.userData.sn){SNmat(c,m.userData.snc);if(on)c.userData.snOn=1;const f=c.onBeforeCompile,k0=c.customProgramCacheKey;/* 雪地用「模型矩陣×法線」判斷朝上；不等比例縮放的零件先算好帶著 */c.onBeforeCompile=function(s,r){f.call(this,s,r);if(s.vertexShader.includes('vec3 sn=objectNormal;'))s.vertexShader='attribute vec3 aSn;\n'+s.vertexShader.replace('vec3 sn=objectNormal;','vec3 sn=aSn;')};c.customProgramCacheKey=()=>'BT'+k0()}r={c,rep:m,k};matC.set(k,r)}return r};
const key=(o,m)=>{const g=o.geometry,a=Object.keys(g.attributes).sort().filter(k=>k!=='color'||m.vertexColors).map(k=>k+g.attributes[k].itemSize+(g.attributes[k].normalized?'n':'')+(k==='position'||k==='normal'||k==='color'?'':g.attributes[k].array.constructor.name)).join('/'),e='|'+o.layers.mask+o.receiveShadow+o.renderOrder+'|'+a;
 if(!VM().has(m)&&plain(m)&&m.color&&(m.isMeshStandardMaterial||m.isMeshLambertMaterial||m.isMeshBasicMaterial))return['B'+sig(m)+e,true];return['I'+m.uuid+e,false]};
let S0m=null;
/* 走一遍：把每一組裡能合的零件找出來 */
const big=o=>{if(isl.includes(o))return true;let n=0;o.traverse(q=>{if(q.isMesh)n++});return n>60};
const scan=()=>{const root={o:sc,up:null,bd:null,head:1,n:sc.children.length,vis:true,c:loc(sc)};const go=(o,up,bd)=>{if(skip.has(o)||o.isLight||o.isCamera||o.userData.s2M2&&!o.visible&&!o.children.length)return;const r={o,up,bd,vis:o.visible,n:o.children.length,c:loc(o)};T.set(o,r);if(isMv.has(o)||up===root&&big(o)){r.bd=bd={r,g:new Map(),b:[]};BD.push(bd);r.head=1}if(o.isLOD)LODS.push(o);
  if(!r.head&&okO(o)&&!(o.userData.s2M2&&!o.visible)){const[k,bake]=key(o,o.material),m={r,o,g:o.geometry,m:o.material,bake,k,on:false};r.m=m;(bd.g.get(k)||bd.g.set(k,[]).get(k)).push(m)}
  for(const h of o.children)go(h,r,bd)};const W={r:root,g:new Map(),b:[]};root.bd=W;T.set(sc,root);BD.push(W);for(const h of sc.children)go(h,root,W)};
/* 把一種零件合成一塊 */
const mm=new THREE.Matrix4(),nm=new THREE.Matrix3(),v=new V3();
const bake=(bd,L)=>{const inv=new THREE.Matrix4().copy(bd.r.o.matrixWorld).invert(),bk=L[0].bake,R=mat(L[0].m,bk),M=bk?R.c:R;let nv=0,ni=0;for(const x of L){x.nv=x.g.attributes.position.count;x.ni=x.g.index?x.g.index.count:x.nv;nv+=x.nv;ni+=x.ni}
 const at={},g0=L[0].g,G=new THREE.BufferGeometry(),P=new Float32Array(nv*3),Q=new Float32Array(nv*3),C=bk||L[0].m.vertexColors?new Float32Array(nv*3):null;for(const k in g0.attributes)if(!/^(position|normal|color)$/.test(k)){const a=g0.attributes[k];at[k]=new THREE.BufferAttribute(new a.array.constructor(nv*a.itemSize),a.itemSize,a.normalized)}
 const rm=bk&&M.isMeshStandardMaterial&&!M.roughnessMap&&!M.metalnessMap?new Float32Array(nv*2):null;const sn=bk&&L[0].m.userData.sn?new Int16Array(nv*3):null,M3=new THREE.Matrix3();const F=nv>65535?Uint32Array:Uint16Array,full=new F(ni);let o=0,q=0;for(const x of L){mm.multiplyMatrices(inv,x.o.matrixWorld);nm.getNormalMatrix(mm);M3.setFromMatrix4(mm);const A=x.g.attributes,p=A.position,n=A.normal,c=x.m.color,vc=x.m.vertexColors&&A.color,cz=vc&&vc.normalized?(vc.array.BYTES_PER_ELEMENT===1?255:65535):1;
  for(let i=0;i<x.nv;i++){const j=(o+i)*3;v.fromBufferAttribute(p,i).applyMatrix4(mm);P[j]=v.x;P[j+1]=v.y;P[j+2]=v.z;v.fromBufferAttribute(n,i).applyMatrix3(nm).normalize();Q[j]=v.x;Q[j+1]=v.y;Q[j+2]=v.z;if(sn){v.fromBufferAttribute(n,i).applyMatrix3(M3).normalize();sn[j]=v.x*32767;sn[j+1]=v.y*32767;sn[j+2]=v.z*32767}if(rm){rm[(o+i)*2]=x.m.roughness;rm[(o+i)*2+1]=x.m.metalness}if(C){const a=vc?vc.getX(i)/cz:1,b=vc?vc.getY(i)/cz:1,d=vc?vc.getZ(i)/cz:1;C[j]=bk?c.r*a:a;C[j+1]=bk?c.g*b:b;C[j+2]=bk?c.b*d:d}}
  for(const k in at)at[k].array.set(A[k].array.length===x.nv*A[k].itemSize?A[k].array:A[k].array.subarray(0,x.nv*A[k].itemSize),o*A[k].itemSize);
  const fl=mm.determinant()<0,ix=x.g.index;x.i0=q;for(let i=0;i<x.ni;i+=3){const a=ix?ix.getX(i):i,b=ix?ix.getX(i+1):i+1,d=ix?ix.getX(i+2):i+2;full[q++]=o+a;full[q++]=o+(fl?d:b);full[q++]=o+(fl?b:d)}o+=x.nv}
 G.setAttribute('position',new THREE.BufferAttribute(P,3));G.setAttribute('normal',new THREE.BufferAttribute(Q,3));if(C)G.setAttribute('color',new THREE.BufferAttribute(C,3));for(const k in at)G.setAttribute(k,at[k]);if(sn)G.setAttribute('aSn',new THREE.BufferAttribute(sn,3,true));if(rm)G.setAttribute('rm',new THREE.BufferAttribute(rm,2));G.setIndex(new THREE.BufferAttribute(new F(ni),1));G.computeBoundingSphere();
 const B=new THREE.Mesh(G,M),s=L[0].o;B.name='S2batch';B.receiveShadow=s.receiveShadow;B.renderOrder=s.renderOrder;B.layers.mask=s.layers.mask;B.matrixAutoUpdate=false;B.raycast=()=>{};B.visible=false;B.parent=bd.r.o;B._ms=1;const b={B,L,full,bd,d:true,R:bk?R:null};L.forEach(x=>x.b=b);bd.b.push(b);st.bat++;st.mem+=L.length;return b};
/* 哪些零件現在要畫：整串都看得見才畫 */
const vis=m=>{if(m.dead)return false;for(let r=m.r;r&&!r.head&&r.up;r=r.up)if(!r.vis)return false;return true};
const upIx=b=>{b.d=false;const A=b.B.geometry.index.array;let q=0,ch=false;for(const x of b.L){const on=vis(x);x.on=on;if(!on)continue;if(x.i0===q)A.set(b.full.subarray(x.i0,x.i0+x.ni),q);else A.set(b.full.subarray(x.i0,x.i0+x.ni),q);q+=x.ni}const G=b.B.geometry;G.setDrawRange(0,q);G.index.needsUpdate=true;b.B.visible=q>0};
const LP=new Set();/* 有精簡清單的上層 */
/* 決定精簡清單：回傳這個節點還要不要留著 */
let far=false;const only8=o=>{let ok=true;(function w(o){if(!ok)return;if(o.isLight||(o.isMesh||o.isPoints||o.isLine||o.isSprite)&&o.layers.mask!==8&&!(o.userData.s2M2&&!o.visible))ok=false;else o.children.forEach(w)})(o);return ok};
/* 回傳：這個節點現在要不要留。has＝裡面有可以拿掉的東西（合進大塊的，或遠看不畫的） */
const slim=(o,r,top)=>{if(!r){if(o.userData.s2M2&&!o.visible&&!o.children.length)return true;return!(far&&only8(o))}const m=r.m&&!r.m.dead&&r.m.b,b8=far&&o.layers.mask===8;let self=!!(o.isLight||!m&&(o.isMesh||o.isPoints||o.isLine||o.isSprite)&&!b8);let has=m||b8&&o.isMesh?1:0;
 const C=o.children,L=[];let k=0;for(let i=0;i<C.length;i++){const h=C[i],hr=T.get(h);let q=slim(h,hr,!!(hr&&hr.head));const hh=hr?hr.has:!q;if(!q&&!hh)q=true;/* 裡面沒有可以拿掉的東西：照舊留著 */if(hh)has=1;if(q){if(h.__bt){h.__bt=0;h._ms=1}L.push(h);if(hr?hr.kp:!(h.userData.s2M2&&!h.visible))k++}else h.__bt=1}
 if(r.head){const B=r.bd.b.filter(b=>!b.none&&!(far&&b.B.layers.mask===8));B.forEach(b=>{b.B._ms=1;L.push(b.B)});/* 剛放回來的大塊，位置要跟著它那一組重算 */k+=B.length}
 r.has=has;r.n=C.length;r.kp=self||k>0;if(L.length!==C.length||r.head&&r.bd.b.length){r.l=L;r.ln=C.length;LP.add(r)}else{r.l=null;LP.delete(r)}return r.kp};
const slimTop=r=>slim(r.o,r,true);
const ev=(m,w)=>{if(m.dead)return;m.dead=1;st.ev++;st.why[w]=(st.why[w]||0)+1;if(m.b)m.b.d=true;m.r.bd.re=true};
const evAll=(r,w)=>{const go=o=>{const x=T.get(o);if(x&&x.m)ev(x.m,w);if(x&&x!==r&&x.head)return;o.children.forEach(go)};go(r.o)};
let ph=0,live=false;
const NG=[],NM=[];/* NG＝裡面有零件的群組（每張看顯示與否）；NM＝零件本身（分 4 張輪流看） */
const chk=()=>{const e0=st.ev+(st.lv||0);if(S2BTx.full){S2BTx.full=0;for(let i=0;i<8;i++)chk1()}else{chk1();/* 抽查到有東西變了（換穿著、藏起來）：同一張就全部看一遍，不會有的先變、有的慢幾張 */if(st.ev+(st.lv||0)!==e0)for(let i=0;i<7;i++)chk1()}chk2()};
const chk1=()=>{ph=(ph+1)&7;const p4=ph&3;for(let i=0;i<NG.length;i++){const r=NG[i],o=r.o;if(!r.rm&&r.up&&o.parent!==r.up.o){r.rm=1;evAll(r,'被移除')}if(o.visible!==r.vis){r.vis=o.visible;chk.v=1}if(o.children.length!==r.n){evAll(r,'子物件變了');r.n=o.children.length;r.bd.re=true}}
 for(let i=p4;i<NM.length;i+=4){const r=NM[i],v=r.o.visible;if(!r.m.dead&&r.up&&r.o.parent!==r.up.o){/* 整塊被換成新的（例如天氣改變、路人重新合併）：數量沒變也要拿掉，不然舊的會一直留在畫面上 */ev(r.m,'被移除');continue}if(v!==r.vis){r.vis=v;st.lv=(st.lv||0)+1;const b=r.m.b;if(b)b.d=true}}
 if(chk.v){chk.v=0;st.vc=(st.vc||0)+1;for(const bd of BD)for(const b of bd.b)if(!b.d)for(const x of b.L)if(vis(x)!==x.on){b.d=true;break}}
 for(let i=0;i<BD.length;i++){const r=BD[i].r,n=r.o.children.length;if(n!==r.n){r.n=n;BD[i].re=true}}
 /* 材質：顏色和合的時候不同就拿掉；一整批一起變亮（天黑開燈）就跟著變，各變各的才拿掉 */for(let i=p4;i<RS.length;i+=4){const R=RS[i];let a=null,ed=false,ok=true;for(const q of R.q){const m=q.m,c=m.color,e=m.emissive;if(q.dead)continue;if(c.r!==q.r||c.g!==q.g||c.b!==q.b||m.opacity!==q.o||m.transparent||m.visible===false||m.map!==q.map||m.roughness!==q.ro||m.metalness!==q.me||m.side!==q.s){q.dead=1;q.L.forEach(x=>ev(x,'材質變了'));continue}
   if(e){if(!a)a=m;else if(e.r!==a.emissive.r||e.g!==a.emissive.g||e.b!==a.emissive.b||m.emissiveIntensity!==a.emissiveIntensity)ok=false}}
  if(a){const c=R.c;if(ok){if(!c.emissive.equals(a.emissive)||c.emissiveIntensity!==a.emissiveIntensity){c.emissive.copy(a.emissive);c.emissiveIntensity=a.emissiveIntensity}}else for(const q of R.q){const m=q.m;if(!q.dead&&(!m.emissive.equals(c.emissive)||m.emissiveIntensity!==c.emissiveIntensity)){q.dead=1;q.L.forEach(x=>ev(x,'發光不一致'))}}}}
 /* 位置、換了形狀或材質：分 8 張輪流看一遍 */for(let i=ph;i<NG.length;i+=8){const r=NG[i];if(!r.mv&&!same(r.o,r.c)){r.c=loc(r.o);if(window.BTLOG)BTLOG.push(r.o);evAll(r,'自己動了');r.mv=1}}
 for(let i=ph;i<NM.length;i+=8){const r=NM[i],o=r.o,m=r.m;if(!same(o,r.c)){r.c=loc(o);if(window.BTLOG)BTLOG.push(o);ev(m,'自己動了')}else if(!m.dead&&(o.geometry!==m.g||o.material!==m.m||o.layers.mask!==m.b.B.layers.mask))ev(m,'換了形狀或材質')}};
const chk2=()=>{let rq=null;for(let i=0;i<BD.length;i++){const bd=BD[i];if(bd.re){bd.re=false;let r=bd.r;if(r.o!==sc&&isMv.has(r.o))/* 會動的一組：連上層一起重排 */while(r.up&&r.up.o!==sc)r=r.up;(rq||(rq=new Set())).add(r.head?r:bd.r)}for(const b of bd.b)if(b.d)upIx(b)}
 if(rq){const W=T.get(sc);if(rq.has(W)){slimTop(W);st.sl=(st.sl||0)+1}else rq.forEach(r=>{slimTop(r);st.sl=(st.sl||0)+1})}};
const RS=[];
const BIG=[];const bigs=()=>{const bx=new THREE.Box3(),b2=new THREE.Box3(),c=new V3(),z=new V3();for(const bd of BD){const o=bd.r.o;if(o===sc||isMv.has(o)||o.parent!==sc)continue;bx.makeEmpty();const L=[];o.children.forEach(h=>{let li=false;h.traverse(q=>{if(q.isLight)li=true;if(!q.isMesh||!q.geometry)return;const g=q.geometry;if(!g.boundingBox)g.computeBoundingBox();if(q.isInstancedMesh){const m=new THREE.Matrix4();for(let i=0;i<q.count;i++){q.getMatrixAt(i,m);m.premultiply(q.matrixWorld);bx.union(b2.copy(g.boundingBox).applyMatrix4(m))}}else bx.union(b2.copy(g.boundingBox).applyMatrix4(q.matrixWorld))});if(li)L.push(h)});if(bx.isEmpty())continue;bx.getCenter(c);bx.getSize(z);BIG.push({o,s:new THREE.Sphere(c.clone(),z.length()/2+1.5),L,out:false})}};
let sw=[],hd=[];const S2BTx={st,on(cam){if(!live||rd.shadowMap.needsUpdate){/* 重畫影子的那一張照原本的物件畫：合進大塊的零件平常不重算位置，先全部算一次，人車才不會閃回舊位置 */if(live)sc.updateMatrixWorld(true);sw=[];return}cam.updateMatrixWorld();const f=ds>=34;if(f!==far){far=f;for(const bd of BD)if(bd.r.o===sc||!isMv.has(bd.r.o))bd.re=true}for(const L of LODS)if(L.autoUpdate&&L.visible)L.update(cam);chk();sw=[];LP.forEach(r=>{if(r.o.children.length===r.ln){sw.push(r.o,r.o.children);r.o.children=r.l}});hd=[];for(const g of BIG){const out=!S2FCL.fr.intersectsSphere(g.s)&&g.o.visible;if(out){if(g.L.length){/* 裡面有燈：燈的數量變了著色器要重編，燈留著 */sw.push(g.o,g.o.children);g.o.children=g.L}else{g.o.visible=false;hd.push(g.o)}}else if(g.out&&g.L.length)g.o.children.forEach(h=>h._ms=1);g.out=out}},off(){for(const o of hd)o.visible=true;hd=[];for(let i=sw.length-2;i>=0;i-=2)sw[i].children=sw[i+1];sw=[]},NG,NM,BD,T,LP,BIG,matC};
S2BT=S2BTx;/* 這些動作會換穿著、顯示或材質：做完的那一張全部看一遍 */{const w=n=>{try{const f=eval(n);if(typeof f!=='function')return;const g=function(...a){const r=f.apply(this,a);S2BTx.full=1;return r};Object.assign(g,f);eval(n+'=g')}catch(e){}};['wearTick','EUcharSet','EUriderSet','wxApply','S2remerge','goCity','goEvent','chips','applyTime','S2night','NATcrowd','closeP'].forEach(w)}
/* 建立：先看 2.4 秒誰會動，再一小段一小段合，合好一次換上 */
const wait=ms=>new Promise(r=>setTimeout(r,ms));S2BTx.ready=(async()=>{while(!(loop.a>2)||typeof S0Q!=='undefined'&&(S0Q.hold||S0Q.mix))await wait(300);seed();const A=[];sc.traverse(o=>A.push([o,loc(o)]));for(let k=0;k<6;k++){await wait(400);for(let i=0;i<A.length;i++){const a=A[i];if(!isMv.has(a[0])&&!same(a[0],a[1]))isMv.add(a[0])}}
 sc.updateMatrixWorld(true);if(typeof EUCHZ!=='undefined')EUCHZ.forEach(z=>skip.add(z.g));skip.forEach(o=>isMv.delete(o));scan();let t=performance.now();const br=async()=>{if(performance.now()-t>7){await wait(4);t=performance.now()}};
 for(const bd of BD){for(const L of bd.g.values()){if(L.length<2){L.forEach(m=>m.r.m=null);continue}bd.r.o.updateWorldMatrix(true,false);for(const m of L)m.o.updateWorldMatrix(true,false);bake(bd,L);await br()}bd.g=null}
 {const by=new Map();for(const bd of BD)for(const b of bd.b){for(const x of b.L){NM.push(x.r);for(let r=x.r.up;r&&!r.head&&!r.g;r=r.up){r.g=1;NG.push(r)}
  if(b.R){const m=x.m;let q=by.get(m);if(!q){q={m,r:m.color.r,g:m.color.g,b:m.color.b,o:m.opacity,map:m.map,ro:m.roughness,me:m.metalness,s:m.side,L:[]};by.set(m,q);const R=b.R;if(!R.q){R.q=[];RS.push(R)}R.q.push(q)}q.L.push(x)}}}}
 st.nodes=[NG.length,NM.length];/* 建立期間變過的先對一次 */for(const r of NG){r.vis=r.o.visible;r.n=r.o.children.length;if(!same(r.o,r.c)){r.c=loc(r.o);evAll(r,'建立時動了')}}for(const r of NM){r.vis=r.o.visible;if(!same(r.o,r.c)){r.c=loc(r.o);ev(r.m,'建立時動了')}}for(const bd of BD)bd.re=true;/* 大塊先在小畫面送進繪圖晶片，換上時才不會停一下 */if(typeof S2warm==='function'){const A=[];for(const bd of BD)for(const b of bd.b){upIx(b);b.B.isS2b=1;A.push(b.B)}while(A.length){t=performance.now();while(A.length&&performance.now()-t<6)S2warm(A.splice(-4));await wait(8)}}bigs();live=true;st.on=true;return st})().catch(e=>{console.error('[合批]',e);live=false})})();

/* ===== 先備好，不在操作時才做 =====
   S2warm：把還沒畫過的零件在 1×1 的小畫面先畫一遍（著色器、模型、貼圖都送進繪圖晶片），之後真的出現時才不會停一下。
   EUhq：靠近景點時的細節版排隊做，一張畫面最多做一個步驟，不再一次把附近幾棟全部做完。 */
const S2W={rt:null,px:new THREE.Object3D(),oc:new THREE.OrthographicCamera(-400,400,400,-400,-400,400),lm:null,tu:0,q:[],done:new WeakSet(),n:0};S2W.px.matrixAutoUpdate=false;S2W.oc.position.set(0,0,0);S2W.oc.lookAt(0,-1,0);S2W.oc.layers.enableAll();S2W.oc.updateMatrixWorld();
function S2warm(L){if(!L.length)return;if(!S2W.rt||!S2W.rt._w&&typeof S2WC!=='undefined'&&S2WC){if(S2W.rt)S2W.rt.dispose();const w=typeof S2WC!=='undefined'&&S2WC;S2W.rt=w?S2mkRT(1,1,S2WC.ms):new THREE.WebGLRenderTarget(1,1);S2W.rt._w=w?1:0}/* 小畫面的格式要和真正畫島的那張一樣（顏色、深度、平滑）：蘋果的晶片會照格式另外準備一次，格式不同等於沒先備好 */const c0=sc.children,au=sc.autoUpdate,sh=rd.shadowMap.needsUpdate,li=[];for(const o of c0)if(o.isLight||o===dl.target)li.push(o);
 /* 燈的數量變了著色器會重編：城市裡的燈一起帶上 */(function w(o){if(o.isLight&&o.parent!==sc)li.push(o);for(const h of o.children)if(h.visible)w(h)})({children:S2W.lg||(S2W.lg=c0.filter(o=>{let f=false;if(!o.isLight)o.traverse(q=>{if(q.isLight)f=true});return f}))});
 const V=L.map(o=>o.visible);L.forEach(o=>o.visible=true);S2W.px.children=L;sc.children=[...li,S2W.px];sc.autoUpdate=false;rd.shadowMap.needsUpdate=false;try{rd.setRenderTarget(S2W.rt);rd.render(sc,S2W.oc)}finally{rd.setRenderTarget(null);rd.shadowMap.needsUpdate=sh;sc.children=c0;sc.autoUpdate=au;S2W.px.children=[];L.forEach((o,i)=>o.visible=V[i]);S2W.n+=L.length}}
['pointerdown','pointermove','wheel'].forEach(k=>addEventListener(k,()=>S2W.tu=performance.now(),{passive:true,capture:true}));
const S2idle=()=>performance.now()-S2W.tu>350&&Math.abs(tds-ds)<.05&&tg.distanceToSquared(ttg)<.01&&!document.hidden;
/* 編好的著色器留著不丟：最後一個用到它的東西（煙火、換裝的零件）收掉時原本會一起丟，下次再出現又要重編，會停一下 */
let S2pn=0;function S2keepP(){const P=rd.info.programs;if(P.length===S2pn)return;for(const p of P)if(!p._s2k){p._s2k=1;p.usedTimes++}S2pn=P.length}
/* 閒著時每張畫面用幾毫秒：著色器一次一支，其餘一次一小批 */
function S2wtick(){const t=performance.now();while(S2W.q.length&&performance.now()-t<5){const j=S2W.q[0];if(typeof j==='function'){S2W.q.shift();j();break}const B=[];while(j.length&&B.length<6){const o=j.pop();if(!o.parent&&!o.isS2b)continue;const m=o.material,k=rd.properties.get(m);if(k&&!k.currentProgram&&B.length){j.push(o);break}B.push(o);if(k&&!k.currentProgram)break}const n=rd.info.programs.length;S2warm(B);if(!j.length)S2W.q.shift();if(rd.info.programs.length>n)break}}
/* 細節版的排隊 */
const EUHQ=[];let EUhj=null,EUhf=0;
function EUhq(){if(!EUhj){if(!EUHQ.length)return;EUHQ.forEach(j=>{j.L.getWorldPosition(EUV);j.d=EUV.distanceTo(cam.position)});EUHQ.sort((a,b)=>a.d-b.d);while(EUHQ.length&&EUHQ[EUHQ.length-1].d>9)EUHQ.pop().L.userData.hq=0;EUhj=EUHQ.shift();if(!EUhj)return;EUhj.s=0;return}
 if(++EUhf&1)return;const j=EUhj,L=j.L,m=L.userData.eu;try{
  if(L.userData.euHi){if(j.s++===0){j.g=L.userData.euHi();return}}
  else{if(j.s===0){j.s++;j.g=new THREE.Group();m.build(j.g,true);return}if(j.s===1){j.s++;EU.bake(j.g);return}if(j.s===2){j.s++;if(EUPKS.test(m.id))EU.packK=.6;try{EUpost(j.g,m.id+'h',true)}finally{EU.packK=1}if(m.wp)EUwarp(j.g,m.wp);return}}
  if(!j.w){j.w=[];j.g.traverse(o=>{if(o.isMesh)j.w.push(o)})}if(j.w.length){S2warm(j.w.splice(0,2));return}
  L.levels.length=0;const lo=L.children[0];L.remove(lo);EUflood(lo,j.g);L.addLevel(j.g,0);L.addLevel(lo,4.5);L.userData.hi=1}catch(e){console.error('[細節版]',e);L.userData.hq=2}EUhj=null}
/* 蓋好後閒著時：行人、車輛等「進城才出現」的先送；旅伴近看的樣子先做好 */
S2W.ready=(async()=>{while(typeof loop!=='function'||!(loop.a>2)||typeof S0Q!=='undefined'&&(S0Q.hold||S0Q.mix))await new Promise(r=>setTimeout(r,300));if(typeof S2BT!=='undefined'&&S2BT&&S2BT.ready)await S2BT.ready;
 const L=[],G=new Set();sc.traverse(o=>{if(!(o.isMesh||o.isPoints||o.isLine)||Array.isArray(o.material)||!o.material||o.material.visible===false||o.layers.mask!==8&&!o.isPoints||o.userData.s2M2)return;const r=typeof S2BT!=='undefined'&&S2BT&&S2BT.T.get(o);if(r&&r.m&&!r.m.dead)return;const k=o.geometry.uuid+o.material.uuid;if(G.has(k))return;G.add(k);L.push(o)});S2W.q.push(L);
 /* 放完就收掉的東西先編好著色器 */{const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(new Float32Array(3),3));g.setAttribute('color',new THREE.BufferAttribute(new Float32Array(3),3));const dot=typeof NAT!=='undefined'&&NAT.tex&&NAT.tex.dot,P=o=>{const k=new THREE.Points(g,new THREE.PointsMaterial(Object.assign({size:.9,transparent:true,opacity:0,depthWrite:false},o)));k.isS2b=1;return k},K=S2W.keep=[P({vertexColors:true})/* 換城市、合照時的煙火 */];if(dot)K.push(P({map:dot})/* 煙 */,P({map:dot,vertexColors:true})/* 節慶煙火 */);if(typeof EUlit==='function'){const m=new THREE.MeshStandardMaterial();EUlit(m);const o=new THREE.Mesh(new THREE.BoxGeometry(.001,.001,.001),m);o.isS2b=1;K.push(o)}/* 拉近景點時細節版用的素色牆面 */S2W.q.push(K.slice())}
 if(typeof EUCHZ!=='undefined')EUCHZ.forEach(Z=>S2W.q.push(()=>{if(!Z.g.parent||Z.euWx===undefined)return;const C=EUcharMk(Z,Z.euWx,1);S2W.q.unshift(C.L.slice())}))})().catch(e=>console.error('[先備好]',e));
