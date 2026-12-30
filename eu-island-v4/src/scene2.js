// scene2.js — 依四幅水彩畫（布拉格夕照、維也納春日、布達佩斯夜景、布拉提斯拉瓦秋雨）重新設計城市場景：
// 地標建築、街屋、樹木、河岸步道（煤氣燈、鐵欄杆）、遊船、新藝術綠色公廁亭、各城電車塗裝、街景小品、行人與馬車。
// 本檔須在 app.js 之前載入；所有函式都在 app.js 建場景時才被呼叫，因此可以使用 app.js 的 bx、cn、cy、DM、M、BM、win、inst 等。
const S2G={},S2A=[],S2SK=[0xf1c9a5,0xe0ac82,0xc68863,0x8d5a3c],S2SH=[0xe8574a,0x3f7fc0,0xf2b632,0x4fa36a,0x8a5fb0,0xf4f1e8,0x2f3a4f],S2PN=[0x2f3a4f,0x3b4a6a,0x6a5a4a,0x222222],S2HR=[0x2a1d14,0x5a3a22,0xc9a050,0x1a1a1a];
let S2LT=0;
function S2T(t){const dt=Math.min(.1,Math.max(0,t-S2LT));S2LT=t;for(const f of S2A)f(t,dt)}
function s2tex(key,w,h,draw){if(!S2G[key]){const c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d',{willReadFrequently:true}),w,h);const t=new THREE.CanvasTexture(c);t.anisotropy=4;t.wrapS=t.wrapT=THREE.RepeatWrapping;S2G[key]=t}return S2G[key]}
function gableGeo(){if(!S2G.gable){const s=new THREE.Shape();s.moveTo(-.5,0);s.lineTo(.5,0);s.lineTo(0,1);s.lineTo(-.5,0);const g=new THREE.ExtrudeGeometry(s,{depth:1,bevelEnabled:false});g.translate(0,0,-.5);g.computeVertexNormals();S2G.gable=g}return S2G.gable}
// 山形屋頂：橫向寬 w、高 h、屋脊方向長 d（未旋轉時屋脊沿 z）
function gab(G,w,h,d,col,x,y,z,ry,mat){const m=new THREE.Mesh(gableGeo(),mat||M(col));m.scale.set(w,h,d);m.position.set(x,y,z);m.rotation.y=ry||0;m.castShadow=m.receiveShadow=true;G.add(m);return m}
const S2UP=new THREE.Vector3(0,1,0);
function beam(G,a,b,r,col,mat){const A=new THREE.Vector3(a[0],a[1],a[2]),B=new THREE.Vector3(b[0],b[1],b[2]),d=B.clone().sub(A),L=d.length();const m=new THREE.Mesh(new THREE.CylinderGeometry(r,r,L,5),mat||M(col));m.position.copy(A).add(B).multiplyScalar(.5);m.quaternion.setFromUnitVectors(S2UP,d.normalize());m.castShadow=true;G.add(m);return m}
function sign2(G,txt,bg,fg,w,h,x,y,z,ry){const H=Math.max(32,Math.round(256*h/w)),t=s2tex('sg|'+txt+'|'+bg+'|'+fg,256,H,(c,W,H)=>{c.fillStyle=bg;c.fillRect(0,0,W,H);c.strokeStyle=fg;c.globalAlpha=.55;c.lineWidth=4;c.strokeRect(5,5,W-10,H-10);c.globalAlpha=1;c.fillStyle=fg;c.textAlign='center';c.textBaseline='middle';let fs=Math.floor(H*.6);const F=()=>c.font='bold '+fs+'px Georgia,"Times New Roman",serif';F();while(c.measureText(txt).width>W-28&&fs>8){fs--;F()}c.fillText(txt,W/2,H/2+2)});
 const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({map:t,side:THREE.DoubleSide}));m.position.set(x,y,z);m.rotation.y=ry||0;G.add(m);return m}
// 斜紋屋瓦（聖史蒂芬、馬加什教堂的彩色磁磚屋頂）
function patMat(key,cols,rx,ry){const t=s2tex('pat|'+key,64,64,(x,w,h)=>{x.fillStyle=cols[0];x.fillRect(0,0,w,h);for(let r=0;r<8;r++){x.fillStyle=cols[1+(r%(cols.length-1))];x.beginPath();for(let c=0;c<=8;c++)x[c?'lineTo':'moveTo'](c*8,r*8+(c%2?0:4));for(let c=8;c>=0;c--)x.lineTo(c*8,r*8+(c%2?0:4)+3.2);x.fill()}});t.repeat.set(rx||2,ry||2);return new THREE.MeshStandardMaterial({map:t,roughness:.6})}
function stripeMat(a,b){const t=s2tex('st|'+a+b,64,16,(x,w,h)=>{for(let i=0;i<8;i++){x.fillStyle=i%2?b:a;x.fillRect(i*8,0,8,h)}});return new THREE.MeshStandardMaterial({map:t,side:THREE.DoubleSide,roughness:.8})}
const S2LAMP=new THREE.MeshBasicMaterial({color:0xffd98a});
// ---------- 夜間照明：窗戶、店面、路燈、車燈共用材質，S2night(n) 依夜間程度 0–1 漸變 ----------
const S2N={k:-1,fac:[],vfac:[],glow:[],mats:[]};
const S2nm=(day,night,o)=>{const m=new THREE.MeshBasicMaterial(Object.assign({color:day},o||{}));S2N.mats.push({m,d:new THREE.Color(day),n:new THREE.Color(night)});return m};
const S2WINM=S2nm(0x6f8296,0xffd27a),S2SHOPM=S2nm(0xb8c8d2,0xffd890),S2HEADM=S2nm(0xd8d8d0,0xfff6d8),S2TAILM=S2nm(0x6a1a1a,0xff2a2a);
S2N.mats.push({m:S2LAMP,d:new THREE.Color(0xe8e4d8),n:new THREE.Color(0xffd98a)});
/* [Claude] 路燈地面光：徑向漸層（中心最亮、往外柔和衰減到 0），不再是均勻亮度的圓盤 */
const S2GLOWT=(()=>{const c=document.createElement('canvas');c.width=c.height=128;const x=c.getContext('2d',{willReadFrequently:true}),g=x.createRadialGradient(64,64,0,64,64,64);[[0,1],[.12,.92],[.3,.6],[.5,.32],[.72,.12],[.88,.035],[1,0]].forEach(([o,v])=>{const k=Math.round(255*v);g.addColorStop(o,'rgb('+k+','+k+','+k+')')});x.fillStyle=g;x.fillRect(0,0,128,128);return new THREE.CanvasTexture(c)})();
const S2GLOWM=new THREE.MeshBasicMaterial({map:S2GLOWT,color:0xffc870,transparent:true,opacity:0,blending:THREE.AdditiveBlending,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-10,polygonOffsetUnits:-10}),S2BEAMM=new THREE.MeshBasicMaterial({color:0xfff2c0,transparent:true,opacity:0,blending:THREE.AdditiveBlending,depthWrite:false,side:THREE.DoubleSide,polygonOffset:true,polygonOffsetFactor:-8,polygonOffsetUnits:-8});/* [Claude] 路面材質有 polygonOffset -3（斑馬線 -5），地面光圈要更前面才不會被路面蓋住 */
const S2HALOM=new THREE.MeshBasicMaterial({color:0xffd890,transparent:true,opacity:0,blending:THREE.AdditiveBlending,depthWrite:false});
const S2HHALO=new THREE.MeshBasicMaterial({color:0xfff4d8,transparent:true,opacity:0,blending:THREE.AdditiveBlending,depthWrite:false}),S2THALO=new THREE.MeshBasicMaterial({color:0xff3020,transparent:true,opacity:0,blending:THREE.AdditiveBlending,depthWrite:false});
S2N.glow.push([S2GLOWM,1],[S2BEAMM,.9],[S2HALOM,.6],[S2HHALO,.85],[S2THALO,.75]);
function S2night(n){n=Math.max(0,Math.min(1,n));if(Math.abs(n-S2N.k)<.008)return;S2N.k=n;S2N.mats.forEach(o=>o.m.color.copy(o.d).lerp(o.n,n));S2N.fac.forEach(m=>m.emissiveIntensity=n*1.15);S2N.vfac.forEach(m=>m.emissiveIntensity=n*1.7);/* 車窗比住家窗更亮 */S2N.glow.forEach(([m,a])=>{m.opacity=a*n;m.visible=n>.03})}
function gasLamp(G,x,z,h){h=h||.32;cy(G,.011,.017,h,6,0x26352e,x,h/2,z);cy(G,.025,.025,.02,6,0x26352e,x,h,z);const L=new THREE.Mesh(new THREE.BoxGeometry(.046,.06,.046),S2LAMP);L.position.set(x,h+.04,z);G.add(L);cn(G,.043,.045,4,0x26352e,x,h+.0925,z,Math.PI/4)}
function umbTable(G,x,z,col){cy(G,.012,.012,.36,5,0x6a5a4a,x,.18,z);const u=cn(G,.2,.08,10,col,x,.4,z);u.castShadow=true;cy(G,.07,.07,.02,12,0xf4efe6,x,.16,z);cy(G,.012,.012,.15,5,0x555555,x,.08,z);[0,2.1,4.2].forEach(a=>bx(G,.06,.09,.06,0x8a5a35,x+Math.cos(a)*.13,.045,z+Math.sin(a)*.13))}
function sitter(G,i,x,z,ry){const Z=mkPerson(S2SK[i%4],S2SH[(i*3+2)%7],S2PN[i%4],S2HR[(i+1)%4],i%4,0xc8553d,i%3===1?'skirt':undefined,null);Z.g.position.set(x,-.06,z);Z.g.rotation.y=ry;Z.l[0].rotation.x=Z.l[1].rotation.x=-1.45;Z.k[0].rotation.x=Z.k[1].rotation.x=1.45;Z.a[0].rotation.x=Z.a[1].rotation.x=-.7;G.add(Z.g);Z.g.userData.wx='crowd';Z.g.userData.wxZ=Z;/* 天氣行為：露天座位的客人，下雨、下雪、強風時進室內 */const o=i*1.7;S2A.push(t=>{Z.hd.rotation.y=Math.sin(t*.6+o)*.35;Z.a[0].rotation.x=-.7+Math.max(0,Math.sin(t*.9+o))*.5});return Z}

// ---------- 新藝術風格綠色公廁亭（四幅畫共同元素） ----------
function S2kiosk(G,s,x,z){const K=new THREE.Group();K.position.set(x||0,0,z||0);K.scale.setScalar((s||1)*.62);/* 比民房小很多，約旅伴一個半人高 */G.add(K);const gr=0x3e7a5c;
 cy(K,.2,.21,.06,8,0x2c5a44,0,.03,0);cy(K,.19,.19,.18,8,gr,0,.15,0);cy(K,.195,.195,.2,8,0xcfe8da,0,.34,0);
 for(let i=0;i<8;i++){const a=i*Math.PI/4+Math.PI/8;bx(K,.025,.42,.025,gr,Math.cos(a)*.19,.27,Math.sin(a)*.19).rotation.y=-a}
 cy(K,.25,.22,.05,8,gr,0,.47,0);DM(K,.2,0x4a8a68,0,.49,0).scale.y=.9;cy(K,.04,.05,.08,8,0x4a8a68,0,.7,0);cn(K,.03,.1,6,0xd9b24a,0,.78,0);
 const wc=s2tex('wcplate',64,32,(c,w,h)=>{c.fillStyle='#f6f1e4';c.fillRect(0,0,w,h);c.strokeStyle='#2c5a44';c.lineWidth=3;c.strokeRect(2,2,w-4,h-4);c.fillStyle='#22332b';c.font='bold 22px Georgia,serif';c.textAlign='center';c.textBaseline='middle';c.fillText('WC',w/2,h/2+1)});
 // 廁所標示只印在亭子牆面（四面），不另做浮在屋簷上的 WC 招牌
 // 貼在八角亭的四個牆面正中（避開正面的門），緊貼牆面
 [67.5,157.5,202.5,292.5].forEach(d=>{const a=d*Math.PI/180,p=new THREE.Mesh(new THREE.PlaneGeometry(.14,.07),new THREE.MeshStandardMaterial({map:wc,roughness:.8}));p.position.set(Math.sin(a)*.179,.16,Math.cos(a)*.179);p.rotation.y=a;K.add(p)});
 bx(K,.1,.22,.01,0x2c5a44,0,.15,.192);return K}

// ---------- 街屋：立面窗戶貼圖＋山形屋頂，配色取自畫作 ----------
const S2HP={p:{w:[0xf2e2c0,0xe9c98a,0xf0d2b8,0xf3e7c8,0xe6d6a8],r:[0xb84a32,0xc95a3a,0xa8422e,0xd06a45]},
 v:{w:[0xf1e6cc,0xeadbb8,0xf4ead8,0xe3d3b0,0xf0d9c0],r:[0x6f7f80,0x5f8a7c,0xa04a36,0x7a6f68]},
 b:{w:[0xf0e4c8,0xe8d0a8,0xead8c0,0xf2e8d0,0xd9c7a0],r:[0xa8503a,0x6a6f78,0x8a5a3a,0xb85a3a]},
 k:{w:[0xf3e3b0,0xf0d4bc,0xf4ecd8,0xe8d8a8,0xf2dccb],r:[0xc1503a,0xd0623f,0xb04a34]},
 c:{w:[0xf3e8d0,0xf0dcc0,0xe8f0e0,0xf6e6c8],r:[0xb83a3a,0xc8553d,0xa8452e]}};
function facMat(rows){const m=facMat0(rows);m.emissive=new THREE.Color(0xffd27a);m.emissiveIntensity=0;m.emissiveMap=s2tex('facN'+rows,128,128,(x,w,h)=>{x.fillStyle='#000';x.fillRect(0,0,w,h);const rh=(h-10)/rows;let k=rows*7;for(let r=0;r<rows;r++)for(let c=0;c<3;c++){k=(k*37+11)%100;if(k<72){const X=14+c*38,Y=10+r*rh+rh*.18,H=rh*.6;x.fillStyle=k<20?'#ffe8b0':'#ffc870';x.fillRect(X,Y,20,H)}}});m.needsUpdate=true;S2N.fac.push(m);return m}
function facMat0(rows){return new THREE.MeshStandardMaterial({color:0xffffff,roughness:.85,map:s2tex('fac'+rows,128,128,(x,w,h)=>{x.fillStyle='#ebe5d9';x.fillRect(0,0,w,h);const rh=(h-10)/rows;for(let r=0;r<rows;r++)for(let c=0;c<3;c++){const X=14+c*38,Y=10+r*rh+rh*.18,H=rh*.6;x.fillStyle='#ffffff';x.fillRect(X-4,Y-4,28,H+8);x.fillStyle='#34445e';x.fillRect(X,Y,20,H);x.fillStyle='#ffffff';x.fillRect(X+9,Y,2,H);x.fillRect(X,Y+H*.42,20,2)}x.fillStyle='rgba(60,40,20,.18)';x.fillRect(0,0,w,5);x.fillRect(0,h-4,w,4)})})}
// 物件地面投影（半徑 r）是否完全避開車道與河面
function S2fpOK(id,x,z,r){const L=LAY[id];if(!L)return true;const RW=(L.road?L.road.asphalt/2+(L.road.sidewalk||0):.325)+.02;if(typeof vehClear==='function'&&!vehClear(id,x,z,r+.12))return false;let m=9;L.E.forEach(e=>{const a=L.pp[e[0]],b=L.pp[e[1]],dx=b[0]-a[0],dz=b[1]-a[1],t=Math.max(0,Math.min(1,((x-a[0])*dx+(z-a[1])*dz)/(dx*dx+dz*dz||1)));m=Math.min(m,Math.hypot(x-a[0]-dx*t,z-a[1]-dz*t))});if(L.po&&L.prad)for(let j=0;j<L.po.length;j++){const q=L.po[j];if(Math.hypot(q[0]-x,q[1]-z)<(L.prad[j]||.5)+r+.05)return false}if(L.pz&&Math.hypot(L.pz.x-x,L.pz.z-z)<(L.pz.R||1.4)+r+.1)return false;return m>=RW+r+.04&&S2rvd(id,x,z)>=.3+r}
const S2HX={"p":[],"v":[],"b":[],"k":[[-4.126,1.329]],"c":[[-1.963,-4.571],[-2.017,-3.409],[-2.175,-3.695]]};/* 為了讓景點放大而拿掉的一般房子（座標） */const S2hx=(id,h)=>(S2HX[id]||[]).some(q=>Math.hypot(q[0]-h.x,q[1]-h.z)<.03);
const S2HK=.58;/* 使用者 12/22：建築物縮小一點、一般無關緊要的房子可以更小。街屋位置、朝向、排列照舊，只把每棟縮成 68%，最高的壓低到不高過附近地標 */
function S2houses(g,id,pick,rn,MW){const pal=S2HP[id]||S2HP.p,P2=[],P3=[],all=[],L=LAY[id];if(!L)return all;
 // 街屋沿街排成一列（正面貼人行道外緣，像真實舊城一樣把街區填滿），再補街區內部；每棟都以實際長方形投影檢查
 const RW=(L.road?L.road.asphalt/2+(L.road.sidewalk||0):.325)+.025;
 const VPq=id==='p'&&typeof PFon==='function'&&PFon('v'),FV=VPq?1.32:1.08;/* 屋頂出簷：維也納式四坡頂比牆身大約 3 成 */
 const rdD=(x,z)=>{let m=9;for(const e of L.E){const a=L.pp[e[0]],b=L.pp[e[1]],dx=b[0]-a[0],dz=b[1]-a[1],t=Math.max(0,Math.min(1,((x-a[0])*dx+(z-a[1])*dz)/(dx*dx+dz*dz||1)));const d=Math.hypot(x-a[0]-dx*t,z-a[1]-dz*t);if(d<m)m=d}return m};
 const rectOK=(x,z,w0,d0,ry)=>{const w=w0*FV,d=d0*FV,c=Math.cos(ry),sn=Math.sin(ry);for(const a of [-.5,0,.5])for(const b of [-.5,0,.5]){const qx=x+c*a*w+sn*b*d,qz=z-sn*a*w+c*b*d;const R2=window.S2HR||(window.S2HR={});const k=Math.hypot(qx,qz)>6.1?'rim':rdD(qx,qz)<RW?'road':S2rvd(id,qx,qz)<.33?'river':(typeof vehClear==='function'&&!window.NOVC&&!vehClear(id,qx,qz,.1))?'veh':'';if(k){R2[id+k]=(R2[id+k]||0)+1;return false}}
  const r=Math.hypot(w,d)/2;if(L.po&&L.prad)for(let j=0;j<L.po.length;j++){const q=L.po[j];if(Math.hypot(q[0]-x,q[1]-z)<(L.prad[j]||.5)+r*.85+.04){window.S2HR[id+'poi']=(window.S2HR[id+'poi']||0)+1;return false}}
  if(L.pz0&&Math.hypot(L.pz0.x-x,L.pz0.z-z)<L.pz0.R+r+.1)return false;for(const h of all)if(Math.hypot(h.x-x,h.z-z)<(h.r+r)*.78)return false;return true};
 const mk=(x,z,w,d,ht,ry)=>({x,z,w,d,h:ht,ry,r:Math.hypot(w,d)/2,wc:pal.w[Math.floor(rn()*pal.w.length)],rc:pal.r[Math.floor(rn()*pal.r.length)],ch:rn()<.55});
 L.E.forEach(e=>{const A=L.pp[e[0]],B=L.pp[e[1]],len=Math.hypot(B[0]-A[0],B[1]-A[1]);if(len<.9)return;const ux=(B[0]-A[0])/len,uz=(B[1]-A[1])/len,nx=-uz,nz=ux;
  [-1,1].forEach(sd=>{let s=.32;while(s<len-.32){const w=.48+rn()*.28,d=.42+rn()*.18,ht=.42+rn()*.6;if(s+w>len-.3)break;const off=RW+d/2+.02,cx=A[0]+ux*(s+w/2)+nx*sd*off,cz=A[1]+uz*(s+w/2)+nz*sd*off,ry=Math.atan2(-sd*nx,-sd*nz);if(rectOK(cx,cz,w,d,ry)){all.push(mk(cx,cz,w,d,ht,ry));s+=w+.05}else s+=.12}})});
 pick(70,.55,.5,false,.62,6000).forEach(p=>{let bd=9,fx=0,fz=1;L.E.forEach(e=>{const a=L.pp[e[0]],b=L.pp[e[1]],ex=b[0]-a[0],ez=b[1]-a[1],l2=ex*ex+ez*ez||1,t=Math.max(0,Math.min(1,((p.x-a[0])*ex+(p.z-a[1])*ez)/l2)),qx=a[0]+ex*t-p.x,qz=a[1]+ez*t-p.z,dd=Math.hypot(qx,qz);if(dd<bd){bd=dd;fx=qx/(dd||1);fz=qz/(dd||1)}});const w=.5+rn()*.3,d=.42+rn()*.2,ht=.42+rn()*.55,ry=Math.atan2(fx,fz);if(rectOK(p.x,p.z,w,d,ry))all.push(mk(p.x,p.z,w,d,ht,ry))});
 pick(90,.45,.45,false,.5,8000).forEach(p=>{let bd=9,fx=0,fz=1;L.E.forEach(e=>{const a=L.pp[e[0]],b=L.pp[e[1]],ex=b[0]-a[0],ez=b[1]-a[1],l2=ex*ex+ez*ez||1,t=Math.max(0,Math.min(1,((p.x-a[0])*ex+(p.z-a[1])*ez)/l2)),qx=a[0]+ex*t-p.x,qz=a[1]+ez*t-p.z,dd=Math.hypot(qx,qz);if(dd<bd){bd=dd;fx=qx/(dd||1);fz=qz/(dd||1)}});const w=.36+rn()*.16,d=.34+rn()*.12,ht=.38+rn()*.4,ry=Math.atan2(fx,fz);if(rectOK(p.x,p.z,w,d,ry))all.push(mk(p.x,p.z,w,d,ht,ry))});/* 小屋補滿剩下的空地 */
all.forEach(h=>{if(h.h>.78)h.h=.78});{const K=S2HK,F=VPq?1.12:1;L.HS=all.map(h=>{const w=(h.w+.07)*K*F/2,d=(h.d+.07)*K*F/2,c=Math.abs(Math.cos(h.ry)),s=Math.abs(Math.sin(h.ry));return{x:h.x,z:h.z,hx:w*c+d*s,hz:w*s+d*c}})}const allF=all;
const VP=id==='p'&&typeof PFon==='function'&&PFon('v')?PF('v'):null;
 if(VP&&VP.makeTownhouse){/* 布拉格：維也納平台的街屋造型 */all.forEach((h,i)=>{if(S2hx(id,h))return;const H=VP.makeTownhouse(i,h.w*S2HK,h.h*S2HK,h.d*S2HK);H.position.set(h.x,.33,h.z);H.rotation.y=h.ry;H.userData.hs=1;g.add(H)});return all}
 const all0=all.filter(h=>!S2hx(id,h)),HM=m=>{m.userData.hs=1;return m};all0.forEach(h=>{h.h>.7?P3.push(h):P2.push(h)});
 const box=new THREE.BoxGeometry(1,1,1),K=S2HK,B=h=>({x:h.x,y:.33+h.h*K/2,z:h.z,sx:h.w*K,sy:h.h*K,sz:h.d*K,ry:h.ry,col:h.wc});
 if(P2.length)HM(inst(g,box,facMat(2),P2.map(B)));if(P3.length)HM(inst(g,box,facMat(3),P3.map(B)));if(!all0.length)return all;
 HM(inst(g,gableGeo(),MW,all0.map(h=>({x:h.x,y:.33+h.h*K,z:h.z,sx:(h.w+.07)*K,sy:(.15+h.w*.28)*K,sz:(h.d+.07)*K,ry:h.ry,col:h.rc}))));
 const cs=all0.filter(h=>h.ch).map(h=>{const ox=h.w*.22*K,oz=h.d*.18*K,c=Math.cos(h.ry),s=Math.sin(h.ry);return{x:h.x+ox*c+oz*s,y:.33+(h.h+.1)*K,z:h.z-ox*s+oz*c,sx:.05,sy:.16,sz:.05,ry:h.ry,col:0x9a5a44}});if(cs.length)HM(inst(g,box,MW,cs));return all}
// ---------- 樹：布拉格綠蔭、維也納七葉樹花、布達佩斯深綠、布拉提斯拉瓦秋葉 ----------
const S2TP={p:[0x5f9a4a,0x6fae58,0x4f8a42,0x7cb862],v:[0x6aa456,0x5f9a4a,0x78b060],b:[0x3f7a3e,0x4f8a48,0x5a9a50],k:[0xe08a2a,0xd9a030,0xc8602a,0xe8b040,0x9aa840]};
function S2trees(g,id,ts,MW){if(!ts.length)return;inst(g,new THREE.CylinderGeometry(.05,.07,.4,6),MW,ts.map(t=>({x:t.x,y:.33+.2*t.s,z:t.z,sx:t.s,sy:t.s,sz:t.s,col:0x7a5638})));
 const pal=SEAS.trees;// 所有城市依季節換樹色（原本各城固定：布拉提斯拉瓦是秋葉）
 if(!pal){inst(g,new THREE.ConeGeometry(.28,.7,7),MW,ts.map(t=>({x:t.x,y:.33+.65*t.s,z:t.z,sx:t.s,sy:t.s,sz:t.s,col:t.c})));return}
 const ico=new THREE.IcosahedronGeometry(.27,1);inst(g,ico,MW,ts.map((t,i)=>({x:t.x,y:.33+.6*t.s,z:t.z,sx:t.s*1.1,sy:t.s,sz:t.s*1.1,col:pal[i%pal.length]})));
 inst(g,ico,MW,ts.map((t,i)=>({x:t.x+.1*t.s,y:.33+.82*t.s,z:t.z-.06*t.s,sx:t.s*.62,sy:t.s*.58,sz:t.s*.62,col:pal[(i+1)%pal.length]})));
 if(id==='v'){const bl=[];ts.forEach((t,i)=>{for(let j=0;j<9;j++){const a=j*.7+i,r=(.16+(j%3)*.06)*t.s;bl.push({x:t.x+Math.cos(a)*r,y:.33+(.62+(j%4)*.08)*t.s,z:t.z+Math.sin(a)*r,sx:t.s*1.4,sy:t.s*1.4,sz:t.s*1.4,col:j%2?0xfff6f8:0xf6c6d4})}});inst(g,new THREE.ConeGeometry(.035,.1,5),MW,bl)}
 if(id==='k'){const lv=[];ts.forEach((t,i)=>{for(let j=0;j<5;j++){const a=j*1.3+i*.7,r=.3+((j*37)%10)/25;lv.push({x:t.x+Math.cos(a)*r,y:.345,z:t.z+Math.sin(a)*r,sx:1,sy:.15,sz:1,col:[0xe08a2a,0xc8602a,0xe8b040][j%3]})}});inst(g,new THREE.SphereGeometry(.035,5,4),MW,lv)}}

// ---------- 河岸步道：煤氣燈、鑄鐵欄杆、遊船 ----------
function s2resample(pts,step){const o=[];let acc=0;o.push(pts[0]);for(let i=1;i<pts.length;i++){let a=pts[i-1],b=pts[i],s=Math.hypot(b[0]-a[0],b[1]-a[1]);while(acc+s>=step){const f=(step-acc)/s;a=[a[0]+(b[0]-a[0])*f,a[1]+(b[1]-a[1])*f];o.push(a);s=Math.hypot(b[0]-a[0],b[1]-a[1]);acc=0}acc+=s}return o}
function S2river(g,id,D){const rv=RVP[id];if(!rv)return;const ok=(x,z,rr,pr)=>!S2inBR(id,x,z,.05)&&D.roadD(x,z)>rr&&D.pinD(x,z)>pr&&(!D.hs||D.hs.every(h=>Math.hypot(h.x-x,h.z-z)>h.r+.04))&&(!D.vg||Math.hypot(x-D.vg.x,z-D.vg.z)>1.15)&&(!D.pz||Math.hypot(x-D.pz.x,z-D.pz.z)>(D.pz.R||1.4)+.2);
 const P=s2resample(rv.map(p=>[p.x,p.z]),.2),N=P.map((p,i)=>{const a=P[Math.max(0,i-1)],b=P[Math.min(P.length-1,i+1)],dx=b[0]-a[0],dz=b[1]-a[1],l=Math.hypot(dx,dz)||1;return[-dz/l,dx/l]});
 const MW=new THREE.MeshStandardMaterial({color:0xffffff,roughness:.7}),posts=[],rails=[],lp=[];const rvW=(x,z)=>{let m=9;for(let i=0;i<P.length-1;i++){const a=P[i],b=P[i+1],dx=b[0]-a[0],dz=b[1]-a[1],t=Math.max(0,Math.min(1,((x-a[0])*dx+(z-a[1])*dz)/(dx*dx+dz*dz||1)));m=Math.min(m,Math.hypot(x-a[0]-dx*t,z-a[1]-dz*t))}return m};/* 河彎處：欄杆與路燈要離整條河都夠遠 */
 [-1,1].forEach(sd=>{let prev=null;P.forEach((p,i)=>{const x=p[0]+N[i][0]*sd*.37,z=p[1]+N[i][1]*sd*.37;if(Math.hypot(x,z)<6.05&&ok(x,z,.37,.45)&&rvW(x,z)>.33){posts.push({x,y:.33+.05,z,sx:1,sy:1,sz:1,col:0x2c3a34});if(prev&&prev.i===i-1){const mx=(x+prev.x)/2,mz=(z+prev.z)/2,L=Math.hypot(x-prev.x,z-prev.z);[.085,.045].forEach(h=>rails.push({x:mx,y:.33+h,z:mz,sx:1,sy:1,sz:L,ry:Math.atan2(x-prev.x,z-prev.z),col:0x2c3a34}))}prev={x,z,i}}else prev=null});
  P.forEach((p,i)=>{if(i%20!==(sd>0?0:10))return;/* [Claude] 河岸燈也減半 */const x=p[0]+N[i][0]*sd*.48,z=p[1]+N[i][1]*sd*.48;if(Math.hypot(x,z)<5.95&&ok(x,z,.4,.55)&&rvW(x,z)>.42&&(typeof vehClear!=='function'||vehClear(id,x,z,.16)))lp.push({x,z})})});
 if(posts.length)inst(g,new THREE.BoxGeometry(.014,.1,.014),MW,posts);if(rails.length)inst(g,new THREE.BoxGeometry(.01,.01,1),MW,rails);MW.userData.snThin=1;/* 細桿不染雪：染白後在白地上只剩不到一格寬的淺灰線，轉鏡頭時一段段閃 */
 if(id==='p')lp.forEach(l=>{if(Math.hypot(l.x-.822,l.z+2.037)<.02){l.fx=l.x;l.fz=l.z;l.x=1.361;l.z=-2.051}});/* 猶太博物館門前的一盞，沿河岸移 .54，不和建築重疊 */
 LAY[id].rlamps=lp;if(lp.length){inst(g,new THREE.CylinderGeometry(.0105,.016,.32,6),MW,lp.map(l=>({x:l.x,y:.33+.16,z:l.z,col:0x26352e})));const lm=new THREE.InstancedMesh(new THREE.BoxGeometry(.045,.06,.045),S2LAMP,lp.length),d=new THREE.Object3D();lp.forEach((l,i)=>{d.position.set(l.x,.33+.35,l.z);d.updateMatrix();lm.setMatrixAt(i,d.matrix)});g.add(lm);inst(g,new THREE.ConeGeometry(.042,.045,4),MW,lp.map(l=>({x:l.x,y:.33+.4025,z:l.z,ry:Math.PI/4,col:0x26352e})))}
 const route=P.filter(p=>Math.hypot(p[0],p[1])<5.6);if(route.length<8)return;(id==='b'?[0,.5]:[.2]).forEach((o,j)=>S2boat(g,id,route,o,j))}
function S2boat(g,id,route,off,j){const B=new THREE.Group();g.add(B);(S2G.boats||(S2G.boats=[])).push({id,B});const hull=({p:0xf4f1e8,v:0xf4f1e8,b:0xf4f1e8,k:0xf4f1e8,c:0x8a5a35})[id];
 bx(B,.62,.07,.2,hull,0,.04,0);bx(B,.624,.025,.205,0x23405e,0,.015,0);const bw=cy(B,.115,.115,.07,3,hull,.31,.04,0);bw.rotation.y=Math.PI/2;bw.scale.set(1,1,.87);
 bx(B,.42,.045,.16,0xf7f4ec,-.04,.0975,0);const wn=new THREE.Mesh(new THREE.BoxGeometry(.4,.022,.165),id==='b'?S2LAMP:GLS);wn.position.set(-.04,.1,0);B.add(wn);bx(B,.46,.015,.18,0x9a2f2a,-.04,.1275,0);/* 橋底離水面最低 .065：船頂和旗桿都不超過 .06 */
 cy(B,.006,.006,.06,4,0x555555,-.295,.105,0);bx(B,.05,.03,.004,id==='p'||id==='c'?0xd0342c:id==='v'?0xd0242a:id==='b'?0x3f8a4a:0x2f5fa0,-.323,.12,0);
 B.traverse(o=>{o.castShadow=false});B.scale.setScalar(.5/* 渡船縮小：從橋下穿過 */*1);
 const n=route.length,L=[0];for(let i=1;i<n;i++)L.push(L[i-1]+Math.hypot(route[i][0]-route[i-1][0],route[i][1]-route[i-1][1]));const T=L[n-1],sp=.22,per=2*(T/sp+3);let hd=null,lt=0;
 const at=B.userData.at=t=>{let u=((t+off*per+j*7)%per)/per*2,dir=1;if(u>1){u=2-u;dir=-1}const tw=T/sp/(T/sp+3),f=Math.max(0,Math.min(1,(u-(1-tw)/2)/tw)),e=f*f*(3-2*f),s=e*T;let i=1;while(i<n-1&&L[i]<s)i++;const a=route[i-1],b=route[i],k=(s-L[i-1])/((L[i]-L[i-1])||1);
  return[a[0]+(b[0]-a[0])*k,.342+Math.sin(t*1.7+j)*.003,a[1]+(b[1]-a[1])*k,Math.atan2(-(b[1]-a[1])*dir,(b[0]-a[0])*dir)]};B.userData.per=per;
 S2A.push(t=>{const q=at(t),want=q[3];B.position.set(q[0],q[1],q[2]);if(hd===null)hd=want;hd=S2turn(hd,want,t-lt);lt=t;B.rotation.y=hd})}
/* 船頭慢慢轉向：照經過的時間算，畫面每秒幾張都一樣（原本每張轉 4%，畫面慢時船會斜著過橋） */function S2turn(h,w,dt){let d=w-h;while(d>Math.PI)d-=2*Math.PI;while(d<-Math.PI)d+=2*Math.PI;return h+d*(1-Math.exp(-2.4*Math.max(0,Math.min(dt,1))))}

// ---------- 各城電車塗裝 ----------
const S2TR={p:{lo:0xc8312c,band:0xf1e6c8,top:0xc8312c,roof:0xe9e0cc},v:{lo:0xd0242a,band:0xf4efe2,top:0xd0242a,roof:0xf4efe2},b:{lo:0xf2c230,band:0xf7f1dc,top:0xf2c230,roof:0x9a9a96},k:{lo:0xc8322e,band:0xf1e6c8,top:0xf1e6c8,roof:0xc8322e}};
function S2tram(id){const C=S2TR[id]||S2TR.p,mk=front=>{const G=new THREE.Group();
 bx(G,.74,.13,.22,C.lo,0,.15,0);bx(G,.74,.02,.225,C.band,0,.225,0);const w=bx(G,.74,.075,.215,0,0,.272,0);w.material=GLS;
 for(let i=-3;i<=3;i++)bx(G,.012,.075,.222,C.top,i*.105,.272,0);bx(G,.74,.03,.222,C.top,0,.325,0);bx(G,.72,.02,.2,C.roof,0,.35,0);
 [-.37,.37].forEach(x=>{const e=cy(G,.11,.11,.13,12,C.lo,x,.15,0);e.scale.x=.4;const e2=cy(G,.105,.105,.075,12,0,x,.272,0);e2.material=GLS;e2.scale.x=.4;const e3=cy(G,.11,.11,.03,12,C.top,x,.325,0);e3.scale.x=.4});
 if(id==='b')bx(G,.745,.012,.226,0xffffff,0,.21,0);
 [-.22,.22].forEach(o=>{bx(G,.2,.04,.17,0x2a2a2a,o,.06,0);[-.06,.06].forEach(d=>[-.1,.1].forEach(z=>{const k=new THREE.Mesh(new THREE.CylinderGeometry(.035,.035,.03,10),M(0x1a1a1a));k.rotation.x=Math.PI/2;k.position.set(o+d,.04,z);G.add(k)}))});
 if(front){[-.06,.06].forEach(z=>{const h=new THREE.Mesh(new THREE.SphereGeometry(.018,8,6),S2LAMP);h.position.set(.415,.17,z);G.add(h)});bx(G,.02,.035,.12,0x1d2a3a,.415,.31,0);
  beam(G,[-.05,.36,0],[.04,.44,0],.006,0x333333);beam(G,[.13,.36,0],[.04,.44,0],.006,0x333333);bx(G,.03,.008,.16,0x333333,.04,.445,0)}
 G.traverse(o=>{o.castShadow=false});return G};return[mk(1),mk(0)]}

// ---------- 地標（依畫作重新建模） ----------
const LMK2={
// 布拉格
'布拉格城堡':G=>{bx(G,1.5,.3,.3,0xf1e6cc,0,.23,.22);gab(G,.34,.14,1.54,0,0,.38,.22,Math.PI/2,M(0xb5503a));for(let i=0;i<7;i++){win(G,-.6+i*.2,.2,.375);win(G,-.6+i*.2,.31,.375)}
 bx(G,.95,.38,.26,0x8f8a80,-.05,.27,-.14);gab(G,.28,.26,.97,0,-.05,.46,-.14,Math.PI/2,M(0x44525a));
 [-.08,-.2].forEach(z=>{bx(G,.11,.62,.11,0x8a857a,-.52,.39,z);cn(G,.085,.5,4,0x3f4a48,-.52,.95,z,Math.PI/4);cn(G,.012,.06,4,0xd9b24a,-.52,1.23,z)});
 bx(G,.2,.78,.2,0x8a857a,.24,.47,-.14);cy(G,.1,.11,.12,8,0x5f8a74,.24,.92,-.14);DM(G,.1,0x5f8a74,.24,.98,-.14);cn(G,.04,.22,8,0x5f8a74,.24,1.17,-.14);
 for(let i=0;i<4;i++)beam(G,[-.35+i*.18,.46,-.02],[-.35+i*.18,.3,.05],.012,0x8a857a)},
'查理大橋':G=>{const st=0xb8a888,dk=0x3a3a38;bx(G,1.6,.06,.26,st,0,.36,0);[-.12,.12].forEach(z=>bx(G,1.6,.05,.03,0xa89878,0,.415,z));
 [-.5,-.17,.17,.5].forEach(x=>bx(G,.1,.33,.28,0xa89878,x,.17,0));[-.335,0,.335].forEach(x=>{const a=new THREE.Mesh(new THREE.TorusGeometry(.12,.03,6,12,Math.PI),M(0xa89878));a.position.set(x,.2,0);a.scale.z=4.5;G.add(a)});
 for(let i=0;i<6;i++)[-.125,.125].forEach(z=>{const x=-.55+i*.22;cy(G,.014,.018,.08,6,dk,x,.47,z);const h=new THREE.Mesh(new THREE.SphereGeometry(.018,6,5),M(dk));h.position.set(x,.52,z);G.add(h)});
 const tw=(x,h,r)=>{bx(G,.24,h,.3,0x857a68,x,h/2+.04,0);bx(G,.25,.2,.12,0x3a2f28,x,.2,0);cn(G,r,.36,4,0x343a40,x,h+.22,0,Math.PI/4);[[-1,-1],[1,-1],[-1,1],[1,1]].forEach(q=>cn(G,.025,.14,4,0x343a40,x+q[0]*.1,h+.1,q[1]*.12,Math.PI/4));cn(G,.01,.06,4,0xd9b24a,x,h+.44,0)};
 tw(-.8,.82,.22);tw(.8,.7,.2);bx(G,.14,.46,.18,0x857a68,.95,.27,-.06);cn(G,.12,.24,4,0x343a40,.95,.62,-.06,Math.PI/4)},
'舊城廣場與天文鐘':G=>{bx(G,.3,1.02,.3,0x9a9080,-.28,.59,0);cn(G,.21,.36,4,0x3a4248,-.28,1.28,0,Math.PI/4);[[-1,-1],[1,-1],[-1,1],[1,1]].forEach(q=>cn(G,.03,.18,4,0x3a4248,-.28+q[0]*.13,1.18,q[1]*.13,Math.PI/4));
 const d=cy(G,.1,.1,.02,20,0x1f3a6a,-.28,.6,.155);d.rotation.x=Math.PI/2;const r=new THREE.Mesh(new THREE.TorusGeometry(.105,.012,6,20),M(0xd9b24a));r.position.set(-.28,.6,.165);G.add(r);const d2=cy(G,.07,.07,.02,16,0xd9b24a,-.28,.4,.155);d2.rotation.x=Math.PI/2;
 bx(G,.46,.42,.3,0xe8d9b8,.12,.29,.02);gab(G,.32,.18,.48,0,.12,.5,.02,Math.PI/2,M(0xb5503a));for(let i=0;i<3;i++)win(G,-.02+i*.14,.32,.175);
 [.24,.46].forEach(x=>{bx(G,.1,.72,.1,0x6a6460,x,.44,-.28);cn(G,.085,.36,4,0x343a40,x,.98,-.28,Math.PI/4);[[-1,-1],[1,-1],[-1,1],[1,1]].forEach(q=>cn(G,.018,.1,4,0x343a40,x+q[0]*.05,.86,-.28+q[1]*.05,Math.PI/4))});bx(G,.18,.3,.12,0xd9cbb0,.35,.23,-.28)},
'佩特任瞭望塔':G=>{const c=0x8a3a2e,mt=M(c);for(let i=0;i<8;i++){const a=i*Math.PI/4;beam(G,[Math.cos(a)*.24,.08,Math.sin(a)*.24],[Math.cos(a)*.05,1.55,Math.sin(a)*.05],.012,0,mt)}
 [.3,.6,.9,1.2].forEach(y=>{const r=.24-(.19*(y-.08)/1.47);const t=new THREE.Mesh(new THREE.TorusGeometry(r,.01,4,8),mt);t.rotation.x=Math.PI/2;t.position.y=y;G.add(t);for(let i=0;i<8;i+=2){const a=i*Math.PI/4,b=a+Math.PI/2,r2=.24-(.19*(y+.3-.08)/1.47);beam(G,[Math.cos(a)*r,y,Math.sin(a)*r],[Math.cos(b)*r2,y+.3,Math.sin(b)*r2],.006,0,mt)}});
 cy(G,.13,.13,.03,8,c,0,.62,0);cy(G,.1,.1,.03,8,c,0,1.28,0);cy(G,.06,.06,.1,8,0xb8bec6,0,1.6,0);cn(G,.065,.1,8,c,0,1.7,0);cy(G,.006,.006,.12,4,0x555555,0,1.8,0);bx(G,.3,.12,.2,0xe6d2a8,0,.14,.25)},
'聖尼古拉教堂':G=>{bx(G,.6,.4,.38,0xece2cc,0,.28,0);gab(G,.6,.13,.06,0,0,.48,.19,0,M(0xece2cc));cy(G,.17,.18,.18,14,0xece2cc,0,.57,-.06);DM(G,.19,0x5f9a80,0,.66,-.06).scale.y=1.2;cy(G,.035,.04,.1,8,0xece2cc,0,.9,-.06);cn(G,.04,.12,8,0x5f9a80,0,1.01,-.06);
 bx(G,.16,.62,.16,0xece2cc,.36,.39,.12);cy(G,.07,.07,.07,8,0xece2cc,.36,.73,.12);DM(G,.09,0x5f9a80,.36,.77,.12);cn(G,.035,.16,8,0x5f9a80,.36,.93,.12)},
// 維也納
'國家歌劇院':G=>{const sd=0xe6d2a8,cu=0x5f9a86;bx(G,1.3,.32,.6,sd,0,.24,0);bx(G,.86,.27,.13,0xe9d8b0,0,.215,.36);
 for(let i=0;i<5;i++){bx(G,.11,.12,.01,0x4a3a2a,-.34+i*.17,.15,.428);bx(G,.09,.07,.01,0x5a4a3a,-.34+i*.17,.29,.428)}
 gab(G,.62,.2,1.2,0,0,.4,.02,Math.PI/2,M(cu));cn(G,.09,.1,4,cu,-.62,.45,.02,Math.PI/4);cn(G,.09,.1,4,cu,.62,.45,.02,Math.PI/4);bx(G,.6,.64,.42,sd,0,.4,-.16);gab(G,.62,.22,.44,0,0,.72,-.16,0,M(cu));
 [-.36,.36].forEach(x=>{const H=new THREE.Group();H.position.set(x,.4,.36);G.add(H);bx(H,.1,.045,.035,0x3d4a40,0,.04,0);bx(H,.03,.06,.03,0x3d4a40,.05,.08,0);[-.035,.035].forEach(a=>bx(H,.012,.05,.03,0x3d4a40,a,0,0));bx(H,.02,.05,.02,0x3d4a40,-.01,.09,0)});
 [-.58,.58].forEach(x=>{bx(G,.18,.3,.5,sd,x,.2,0);cn(G,.2,.12,4,cu,x,.41,0,Math.PI/4).scale.z=1.6})},
'聖史蒂芬大教堂':G=>{const sd=0xcfc2a6;bx(G,.9,.34,.34,sd,-.05,.25,0);gab(G,.36,.42,.92,0,-.05,.42,0,Math.PI/2,patMat('ste',['#2f5a4a','#e2b23a','#1d2a2a','#f4efe2'],3,2));
 bx(G,.2,.62,.2,0xc9bb9e,.33,.39,.2);cy(G,.1,.12,.15,8,0xc9bb9e,.33,.77,.2);cn(G,.12,1.0,8,0xc9bb9e,.33,1.34,.2);cn(G,.01,.08,4,0xd9b24a,.33,1.88,.2);for(let i=0;i<4;i++){const a=i*Math.PI/2+.78;cn(G,.018,.14,4,0xc9bb9e,.33+Math.cos(a)*.11,.92,.2+Math.sin(a)*.11)}
 bx(G,.16,.44,.16,0xc9bb9e,.33,.3,-.2);DM(G,.085,0x5f8a74,.33,.52,-.2);cn(G,.02,.08,6,0x5f8a74,.33,.64,-.2);
 [-.06,.06].forEach(z=>{bx(G,.08,.5,.08,sd,-.54,.33,z*2);cn(G,.05,.22,8,sd,-.54,.69,z*2)})},
'卡爾教堂':G=>{const w=0xece4d2,cu=0x4f9a80;bx(G,.5,.3,.32,w,0,.23,-.04);bx(G,.42,.26,.14,w,0,.21,.24);gab(G,.44,.12,.16,0,0,.34,.24,0,M(w));for(let i=0;i<6;i++)cy(G,.018,.018,.24,6,0xf4efe2,-.18+i*.072,.2,.32);
 cy(G,.2,.22,.24,16,w,0,.48,-.06);const d=DM(G,.23,cu,0,.6,-.06);d.scale.y=1.35;cy(G,.04,.05,.1,8,w,0,.94,-.06);cn(G,.045,.14,8,cu,0,1.06,-.06);
 [-.36,.36].forEach(x=>{cy(G,.05,.055,.74,10,0xe6dcc6,x,.45,.22);cy(G,.07,.07,.03,10,0xe6dcc6,x,.83,.22);cn(G,.04,.14,6,cu,x,.92,.22);for(let k=0;k<5;k++){const t=new THREE.Mesh(new THREE.TorusGeometry(.053,.007,4,10),M(0xd6ccb4));t.rotation.x=Math.PI/2;t.position.set(x,.2+k*.13,.22);G.add(t)}});
 [-.52,.52].forEach(x=>{bx(G,.14,.38,.14,w,x,.27,-.02);DM(G,.07,cu,x,.46,-.02)})},
'普拉特與大摩天輪':G=>{const rd=0xb8322a,mt=M(rd),W=new THREE.Group();W.position.y=.98;G.add(W);const R=.68;
 [-.05,.05].forEach(z=>{const t=new THREE.Mesh(new THREE.TorusGeometry(R,.016,6,40),mt);t.position.z=z;W.add(t);const t2=new THREE.Mesh(new THREE.TorusGeometry(R*.82,.008,4,32),mt);t2.position.z=z;W.add(t2)});
 for(let i=0;i<16;i++){const a=i/16*6.283;[-.05,.05].forEach(z=>beam(W,[0,0,z],[Math.cos(a)*R,Math.sin(a)*R,z],.005,0,mt))}cy(W,.05,.05,.14,10,0x5a2a22,0,0,0).rotation.x=Math.PI/2;
 [[-.42,-.18],[.42,-.18],[-.42,.18],[.42,.18]].forEach(q=>beam(G,[q[0],.08,q[1]],[0,.98,q[1]>0?.08:-.08],.016,0,M(0x6a2a24)));
 const cab=[];for(let i=0;i<15;i++){const c=new THREE.Group();bx(c,.11,.08,.09,i%3?0xc8322e:0xf4efe2,0,-.06,0);bx(c,.12,.015,.1,0x4a2a24,0,-.015,0);const g2=new THREE.Mesh(new THREE.BoxGeometry(.112,.03,.092),GLS);g2.position.y=-.055;c.add(g2);G.add(c);cab.push(c)}
 bx(G,.5,.12,.22,0xe9dfc8,0,.14,.32);gab(G,.24,.08,.52,0,0,.2,.32,Math.PI/2,M(0x6f7f80));
 S2A.push(t=>{const r=t*.09;W.rotation.z=r;cab.forEach((c,i)=>{const a=r+i/15*6.283;c.position.set(Math.cos(a)*R,.98+Math.sin(a)*R,0)})})},
// 布達佩斯
'國會大廈':G=>{const w=0xefe6d4,rd=0xb5473a;bx(G,1.6,.3,.34,w,0,.23,0);gab(G,.36,.14,1.62,0,0,.38,0,Math.PI/2,M(0x6a6f78));[-.5,-.28,.28,.5].forEach(x=>{bx(G,.14,.38,.4,w,x,.27,0);cn(G,.12,.2,4,0x6a6f78,x,.56,0,Math.PI/4).scale.z=1.4});
 for(let i=0;i<14;i++){const x=-.72+i*.111;[-.175,.175].forEach(z=>cn(G,.014,.12,4,0xf4efe2,x,.44,z))}for(let i=0;i<9;i++)win(G,-.64+i*.16,.24,.171);
 cy(G,.19,.21,.28,16,w,0,.52,0);const d=DM(G,.21,rd,0,.66,0);d.scale.y=1.5;for(let i=0;i<8;i++){const a=i*Math.PI/4;beam(G,[Math.cos(a)*.21,.66,Math.sin(a)*.21],[Math.cos(a)*.03,.97,Math.sin(a)*.03],.008,0xe6dcc4)}
 cy(G,.035,.045,.12,8,w,0,1.0,0);cn(G,.04,.36,8,rd,0,1.24,0);[-.2,.2].forEach(x=>{bx(G,.07,.56,.07,w,x,.5,0);cn(G,.055,.24,4,rd,x,.9,0,Math.PI/4)})},
'鏈橋':G=>{const st=0xd2c6a8,ch=M(0x4a4e52);bx(G,1.84,.05,.2,0xc8c0b0,0,.32,0);
 [-.42,.42].forEach(x=>{[-.1,.1].forEach(z=>bx(G,.13,.62,.07,st,x,.5,z));bx(G,.16,.15,.3,st,x,.88,0);bx(G,.18,.03,.32,0xc0b496,x,.97,0);bx(G,.17,.08,.28,st,x,.16,0)});
 [-.12,.12].forEach(z=>{const pts=[];for(let i=0;i<=24;i++){const x=-.92+i*1.84/24,ax=Math.abs(x);const y=ax<=.42?.42+.44*(x/.42)**2:.86-(.46)*((ax-.42)/.5)**.8;pts.push([x,y,z])}for(let i=1;i<pts.length;i++)beam(G,pts[i-1],pts[i],.011,0,ch);pts.forEach((p,i)=>{if(i%2===0&&p[1]>.38&&Math.abs(Math.abs(p[0])-.42)>.06)beam(G,[p[0],p[1],z],[p[0],.345,z],.003,0,ch)})});
 [-.93,.93].forEach(x=>{bx(G,.18,.3,.3,st,x,.15,0);[-.11,.11].forEach(z=>{const L=new THREE.Group();L.position.set(x,.3,z);G.add(L);bx(L,.12,.05,.05,0xc9b98c,0,.035,0);const h=new THREE.Mesh(new THREE.SphereGeometry(.03,8,6),M(0xc9b98c));h.position.set(x>0?-.06:.06,.07,0);L.add(h)})})},
'布達城堡':G=>{const w=0xe9e0c8;bx(G,1.5,.08,.5,0xc9bc9c,0,.06,.04);bx(G,1.4,.3,.34,w,0,.25,0);gab(G,.36,.12,1.42,0,0,.4,0,Math.PI/2,M(0x6a6f74));bx(G,.42,.4,.42,w,0,.3,0);for(let i=0;i<8;i++)win(G,-.62+i*.18,.28,.171);
 for(let i=0;i<12;i++){const a=i/12*6.283;cy(G,.012,.012,.16,5,0xf4efe2,Math.cos(a)*.17,.58,Math.sin(a)*.17)}cy(G,.17,.18,.18,16,w,0,.58,0);const d=DM(G,.19,0x4f9a80,0,.67,0);d.scale.y=1.3;cy(G,.035,.04,.08,8,w,0,.93,0);cn(G,.045,.14,8,0x4f9a80,0,1.03,0)},
'馬加什教堂':G=>{bx(G,.56,.3,.3,0xeee6d6,-.12,.23,0);gab(G,.32,.3,.58,0,-.12,.38,0,Math.PI/2,patMat('mat',['#c96a2a','#3f7a4a','#e3b03a','#8a3a2a'],3,2));
 bx(G,.18,.5,.18,0xf1ebdd,.26,.33,.04);bx(G,.15,.24,.15,0xf1ebdd,.26,.7,.04);cy(G,.07,.08,.14,8,0xf1ebdd,.26,.89,.04);cn(G,.08,.42,8,0xd8d2c4,.26,1.17,.04);cn(G,.008,.06,4,0xd9b24a,.26,1.41,.04);
 for(let i=0;i<4;i++){const a=i*Math.PI/2+.78;cn(G,.016,.14,4,0xf1ebdd,.26+Math.cos(a)*.09,.89,.04+Math.sin(a)*.09);cn(G,.012,.1,4,0xf1ebdd,.26+Math.cos(a)*.1,.6,.04+Math.sin(a)*.1)}},
// 布拉提斯拉瓦
'布拉提斯拉瓦城堡':G=>{const w=0xf6f3ea,rd=0xb5473a;bx(G,1.2,.1,1.0,0xc9bc9c,0,.06,0);bx(G,.8,.42,.6,w,0,.32,0);const r=cn(G,1,.24,4,rd,0,.65,0,Math.PI/4);r.scale.set(.58,1,.44);
 [[-.4,-.3],[.4,-.3],[-.4,.3],[.4,.3]].forEach(p=>{bx(G,.18,.6,.18,w,p[0],.38,p[1]);cn(G,.15,.22,4,rd,p[0],.79,p[1],Math.PI/4)});for(let i=0;i<5;i++){win(G,-.24+i*.12,.26,.302);win(G,-.24+i*.12,.42,.302)}},
'聖馬丁大教堂':G=>{const sd=0xd8c7a6;bx(G,.7,.32,.3,sd,-.1,.24,0);gab(G,.32,.28,.72,0,-.1,.4,0,Math.PI/2,M(0xb5503a));cy(G,.15,.15,.32,10,sd,-.46,.24,0);cn(G,.17,.2,10,0xb5503a,-.46,.5,0);
 bx(G,.2,.6,.2,sd,.36,.38,0);cy(G,.09,.1,.18,8,sd,.36,.77,0);cn(G,.1,.42,8,0x5f9a80,.36,1.07,0);cy(G,.04,.05,.04,8,0xe0b040,.36,1.29,0);for(let i=0;i<5;i++){const a=i/5*6.283;cn(G,.012,.035,4,0xe0b040,.36+Math.cos(a)*.04,1.325,Math.sin(a)*.04)}},
'UFO 瞭望塔':G=>{const gy=M(0x8a929a);bx(G,1.7,.04,.2,0x9aa2aa,0,.3,0);[-.13,.13].forEach(z=>beam(G,[.05,.08,z],[0,1.24,0],.03,0,gy));
 cy(G,.3,.2,.07,22,0x8a96a6,0,1.32,0);cy(G,.2,.3,.05,22,0x9aa6b6,0,1.38,0);const g2=cy(G,.29,.29,.03,22,0,0,1.33,0);g2.material=GLS;DM(G,.09,0xb8c2cc,0,1.4,0);
 const cb=M(0xdde2e6);for(let i=0;i<5;i++){const x=-.2-i*.15;[-.08,.08].forEach(z=>beam(G,[0,1.15-i*.04,0],[x,.32,z],.004,0,cb))}},
'Čumil 雕像':G=>{const br=new THREE.MeshStandardMaterial({color:0x8a6a3a,roughness:.45,metalness:.55});cy(G,.16,.16,.03,18,0x3a3a38,0,.1,0);const h=new THREE.Mesh(new THREE.SphereGeometry(.07,12,10),br);h.position.set(0,.18,0);G.add(h);
 const hm=new THREE.Mesh(new THREE.SphereGeometry(.075,12,8,0,6.283,0,1.5),br);hm.position.set(0,.2,0);G.add(hm);const b=new THREE.Mesh(new THREE.CylinderGeometry(.09,.09,.012,14),br);b.position.set(0,.2,0);G.add(b);
 [-1,1].forEach(s=>{const a=new THREE.Mesh(new THREE.BoxGeometry(.05,.035,.16),br);a.position.set(s*.06,.12,.1);a.rotation.y=-s*.4;G.add(a)});const sh=new THREE.Mesh(new THREE.SphereGeometry(.1,10,6,0,6.283,0,1.2),br);sh.position.set(0,.1,-.02);sh.scale.set(1.3,.6,.8);G.add(sh);
 sign2(G,'Man at Work','#2c3a34','#f1e6c8',.34,.08,0,.32,-.18,0)},
'米歇爾門':G=>{const w=0xece4d2,cu=0x5f9a80;bx(G,.26,.8,.26,w,0,.48,0);bx(G,.14,.22,.27,0x3a2f28,0,.19,0);cy(G,.13,.14,.2,8,w,0,.98,0);const o=new THREE.Mesh(new THREE.SphereGeometry(.12,12,10),M(cu));o.position.y=1.14;o.scale.y=.8;G.add(o);
 cy(G,.06,.07,.08,8,cu,0,1.24,0);cn(G,.05,.34,8,cu,0,1.44,0);cn(G,.015,.05,4,0xe0b040,0,1.63,0);bx(G,.5,.24,.24,0xe6d6b8,.34,.16,0);gab(G,.26,.1,.52,0,.34,.28,0,Math.PI/2,M(0xb5503a))},
'藍教堂':G=>{const bl=0x9fc3e8,dk=0x3f6fb8;bx(G,.55,.32,.3,bl,-.05,.24,0);gab(G,.32,.2,.58,0,-.05,.4,0,Math.PI/2,M(dk));cy(G,.1,.11,.6,12,bl,.3,.38,0);cn(G,.13,.3,12,dk,.3,.83,0);cn(G,.01,.06,4,0xf4efe2,.3,1.0,0);
 for(let i=0;i<4;i++)bx(G,.06,.12,.01,0x2f5f9f,-.25+i*.13,.25,.152)}};

// ---------- 街景小品：取材自四幅畫 ----------
function S2spot(id,free,inPark,rn){if(!S2HP[id]||id==='c')return null;for(const th of [[1.0,1.6],[.85,1.35],[.7,1.15]])for(let t=0;t<1500;t++){const a=rn()*6.283,r=1.4+Math.sqrt(rn())*3.4,x=Math.cos(a)*r,z=Math.sin(a)*r;if(free(x,z,th[0],th[1])&&!inPark(x,z))return{x,z,ry:Math.atan2(-x,-z)+(rn()-.5)*.6}}return null}
function S2vig(g,id,vg,rn){const V=new THREE.Group();(S2G.vgw||(S2G.vgw={}))[id]=[g.position.x+vg.x,g.position.z+vg.z];V.position.set(vg.x,.33,vg.z);V.rotation.y=vg.ry;g.add(V);
 const cob=s2tex('cobble',128,128,(x,w,h)=>{x.fillStyle='#8f8676';x.fillRect(0,0,w,h);for(let r=0;r<10;r++)for(let c=0;c<10;c++){const o=r%2?6:0,v=170+((r*7+c*13)%5)*9;x.fillStyle='rgb('+v+','+(v-8)+','+(v-22)+')';x.beginPath();x.ellipse(c*13+o+6,r*13+6,5.4,5,0,0,6.283);x.fill()}});cob.repeat.set(5,5);
 const base=new THREE.Mesh(new THREE.CylinderGeometry(.98,.98,.025,32),new THREE.MeshStandardMaterial({color:0xffffff,map:cob,roughness:.95,polygonOffset:true,polygonOffsetFactor:-4,polygonOffsetUnits:-4}));base.position.y=.012;base.receiveShadow=true;V.add(base);
 const lit=(x,y,z,w,h)=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),S2LAMP);m.position.set(x,y,z);V.add(m)};
 // 露天座（桌椅＋坐著的客人）整組縮小，與街上行人（約 0.2 高）同比例；以座位區中心為基準縮放，位置不變
 const SEAT=(cx,cz)=>{const C=new THREE.Group(),k=typeof PSC!=='undefined'?PSC:1;C.scale.setScalar(k);C.position.set(cx*(1-k),0,cz*(1-k));V.add(C);return C};
 if(id==='p'){// 布拉格：老啤酒館「金虎」＋露天座＋提燈
  bx(V,.8,.5,.36,0xe6c48a,0,.25,-.42);gab(V,.42,.24,.84,0,0,.5,-.42,Math.PI/2,M(0xb84a32));bx(V,.05,.16,.05,0x9a5a44,.25,.72,-.45);
  for(let i=0;i<3;i++){lit(-.24+i*.24,.18,-.236,.13,.17);bx(V,.15,.02,.01,0xf4efe6,-.24+i*.24,.28,-.235);lit(-.24+i*.24,.38,-.236,.1,.11)}
  sign2(V,'U Zlatého Tygra','#3a2a1e','#e8c060',.56,.07,0,.29,-.232,0);beam(V,[.38,.42,-.24],[.38,.42,-.12],.01,0x2c2c2c);const ln=new THREE.Mesh(new THREE.BoxGeometry(.06,.08,.06),S2LAMP);ln.position.set(.38,.36,-.12);V.add(ln);
  {const C=SEAT(-.1,.2);umbTable(C,-.32,.18,0xf3ead0);umbTable(C,.22,.25,0xc8553d);sitter(C,0,-.45,.24,1.2);sitter(C,1,-.2,.1,-1.6);sitter(C,2,.35,.3,-1.9)}gasLamp(V,-.7,.45);S2kiosk(V,.75,.66,.48)}
 else if(id==='v'){// 維也納：條紋遮陽篷咖啡館、廣告柱、地鐵亭、街頭小提琴手
  bx(V,.6,.52,.36,0xf1e3c6,-.25,.26,-.44);gab(V,.4,.18,.64,0,-.25,.52,-.44,Math.PI/2,M(0x6f7f80));for(let i=0;i<3;i++)lit(-.43+i*.18,.16,-.258,.12,.18);
  const aw=new THREE.Mesh(new THREE.PlaneGeometry(.62,.22),stripeMat('#c8322e','#fbf6ec'));aw.position.set(-.25,.33,-.18);aw.rotation.x=-1.05;V.add(aw);sign2(V,'CAFÉ','#f4ead8','#5a3a22',.3,.07,-.25,.45,-.257,0);
  {const C=SEAT(-.3,.06);[[-.45,.02],[-.12,.06]].forEach((p,i)=>{cy(C,.06,.06,.015,12,0xf8f4ea,p[0],.15,p[1]);cy(C,.008,.008,.15,5,0x333333,p[0],.075,p[1]);sitter(C,i+3,p[0]-.1,p[1]+.06,1.3)})}
  cy(V,.075,.075,.32,14,0,.08,.16,.38).material=new THREE.MeshStandardMaterial({map:s2tex('litfass',64,64,(x,w,h)=>{const c=['#c8553d','#f2c230','#3f6fb0','#f4efe2','#4fa36a','#8a5fb0'];for(let i=0;i<6;i++){x.fillStyle=c[i];x.fillRect((i%3)*22,Math.floor(i/3)*32,22,32)}x.fillStyle='#222';x.font='bold 9px serif';x.fillText('OPER',4,20);x.fillText('KONZERT',24,52)}),roughness:.8});
  DM(V,.085,0x3e7a5c,.08,.32,.38);cn(V,.02,.06,6,0x3e7a5c,.08,.42,.38);
  const U=new THREE.Group();U.position.set(.5,0,-.2);V.add(U);bx(U,.42,.3,.3,0x3e7a5c,0,.15,0);bx(U,.38,.24,.31,0xf4f1e8,0,.15,0);bx(U,.44,.03,.32,0x3e7a5c,0,.315,0);const dm=DM(U,.2,0x4a8a68,0,.32,0);dm.scale.set(1.1,.45,.8);
  for(let i=0;i<5;i++){const s=new THREE.Mesh(new THREE.SphereGeometry(.018,8,6),M(0xe0b040));s.position.set(-.16+i*.08,.27,.157);U.add(s)}bx(U,.1,.18,.01,0x3e7a5c,0,.09,.157);
  cy(U,.008,.008,.42,5,0x333333,.26,.21,.18);sign2(U,'U','#1f5aa8','#ffffff',.09,.09,.26,.45,.18,0);
  const B=mkBusker('violin');B.G.position.set(.05,.03,.05);B.G.rotation.y=.4;V.add(B.G);B.G.userData.wx='perf';B.G.userData.wxZ=B.Z;S2A.push(t=>B.upd(t));gasLamp(V,.74,.3);S2kiosk(V,.7,-.72,.35)}
 else if(id==='b'){// 布達佩斯：匈牙利小酒館 csárda、紅椒串、串燈
  bx(V,.7,.34,.38,0xf4ead8,0,.17,-.44);gab(V,.44,.36,.76,0,0,.34,-.44,Math.PI/2,M(0x6a4a32));[-.34,0,.34].forEach(x=>bx(V,.03,.34,.01,0x5a3a22,x,.17,-.248));bx(V,.704,.025,.01,0x5a3a22,0,.3,-.248);
  lit(-.17,.17,-.247,.12,.14);lit(.17,.17,-.247,.12,.14);bx(V,.1,.2,.01,0x4a2a1a,0,.1,-.246);sign2(V,'csárda','#5a3a22','#f4e2b0',.36,.08,0,.42,-.21,0);
  for(let s=0;s<6;s++)for(let i=0;i<5;i++){const p=new THREE.Mesh(new THREE.ConeGeometry(.014,.045,5),M(0xc0281e));p.position.set(-.3+s*.12,.31-i*.045,-.23);p.rotation.x=Math.PI;V.add(p)}
  const lp=[];for(let i=0;i<=10;i++){const f=i/10,x=-.35+f*1.0,z=-.22+f*.62,y=.42-Math.sin(f*Math.PI)*.12;lp.push([x,y,z])}lp.forEach(p=>{const b=new THREE.Mesh(new THREE.SphereGeometry(.014,6,5),S2LAMP);b.position.set(p[0],p[1],p[2]);V.add(b)});for(let i=1;i<lp.length;i++)beam(V,lp[i-1],lp[i],.002,0x333333);cy(V,.01,.01,.44,5,0x5a3a22,.65,.22,.4);
  {const C=SEAT(-.05,.11);[[-.3,.1],[.2,.12]].forEach((p,i)=>{bx(C,.3,.02,.14,0x8a5a35,p[0],.15,p[1]);[-1,1].forEach(s=>bx(C,.3,.02,.05,0x7a4a2a,p[0],.09,p[1]+s*.13));sitter(C,i*2+5,p[0]-.08,p[1]-.13,0);sitter(C,i*2+6,p[0]+.08,p[1]+.13,Math.PI)})}
  gasLamp(V,-.72,.35);S2kiosk(V,.72,.7,-.3)}
 else if(id==='k'){// 布拉提斯拉瓦：葡萄酒館 Vináreň、爬藤、酒桶桌、葡萄園
  bx(V,.74,.5,.36,0xf2e2b0,.1,.25,-.44);gab(V,.42,.22,.78,0,.1,.5,-.44,Math.PI/2,M(0xc1503a));for(let i=0;i<3;i++){lit(-.12+i*.22,.17,-.258,.12,.17);lit(-.12+i*.22,.38,-.258,.09,.1)}
  sign2(V,'VINÁREŇ','#f4ecd8','#5a3a22',.4,.08,.1,.29,-.255,0);const vn=[];for(let i=0;i<70;i++){const a=(.5+i*.7548777)%1,b=(.5+i*.5698403)%1;vn.push({x:-.26+a*.74,y:.04+b*.44,z:-.255,sx:1,sy:1,sz:.5,col:[0x6a9a3a,0x8aaa40,0xd0a030,0x5a8a34][i%4]})}inst(V,new THREE.SphereGeometry(.035,6,5),new THREE.MeshStandardMaterial({color:0xffffff,roughness:.9}),vn.filter(v=>!(v.y>.1&&v.y<.24&&Math.abs(((v.x-.1+.22)%.22+.22)%.22-.11)<.07)));
  {const C=SEAT(.07,.13);[[-.3,.12],[.1,.2],[.42,.06]].forEach((p,i)=>{cy(C,.07,.07,.17,12,0x8a5a32,p[0],.085,p[1]);[.03,.14].forEach(y=>{const r=new THREE.Mesh(new THREE.TorusGeometry(.071,.006,4,14),M(0x3a3a3a));r.rotation.x=Math.PI/2;r.position.set(p[0],y,p[1]);C.add(r)});const c=new THREE.Mesh(new THREE.BoxGeometry(.025,.035,.025),S2LAMP);c.position.set(p[0],.19,p[1]);C.add(c);if(i<2)sitter(C,i+8,p[0]+.12,p[1]+.05,-1.6)})}
  const vy=[];for(let r=0;r<4;r++)for(let i=0;i<7;i++)vy.push({x:-.85+i*.07,y:.05,z:-.55+r*.14,sx:1,sy:1,sz:1,col:r%2?0x6a8a3a:0x9a9a3a});inst(V,new THREE.SphereGeometry(.04,6,5),new THREE.MeshStandardMaterial({color:0xffffff,roughness:.9}),vy);
  gasLamp(V,.74,.3);S2kiosk(V,.7,-.64,.12)/* 第六次檢查：原本 (-.62,.5) 站在河面上，移回岸上（葡萄園與酒桶桌之間） */}
 V.traverse(o=>{if(o.isMesh)o.castShadow=true})}

// ---------- 行人（布拉提斯拉瓦雨傘）、維也納馬車 ----------
function s2umb(Z,col){const U=new THREE.Group();U.position.set(.06,0,0);Z.g.add(U);cy(U,.006,.006,.42,4,0x333333,0,.42,0);const c=cn(U,.22,.08,10,col,0,.66,0);c.castShadow=false;return U}
function S2walk(g,id,k){const n=id==='k'?4:2,cols=[0x23324a,0x1d1d1d,0x8a2f2a,0x4a3a2a];
 for(let i=0;i<n;i++){const j=i+k*3+5,Z=mkPerson(S2SK[j%4],[0xc9b38a,0x3b4a6a,0x6a3a3a,0x8a7a5a,0x2f3a4f][j%5],S2PN[j%4],S2HR[(j*3)%4],j%4,0x1d1d1d,j%2?'skirt':undefined,id==='v'&&i===0?'dome':null);
  /* 雨傘改由穿著系統依當地天氣決定（原本布拉提斯拉瓦行人一律撐傘） */if(typeof WEAR!=='undefined')WEAR.push({Z,id});const w=Object.assign(mkW(id,.16+Math.random()*.08,(i%2?1:-1)*.05),{pm:18});Z.g.scale.setScalar(PSC);g.add(Z.g);live.push(t=>{const q=i%2===1&&typeof NAT!=='undefined'&&NAT.late();Z.g.visible=!q;w.hid=q?1:0;if(q)return;/* 深夜行人減半 */stepW(w,DT);const b=gait(Z,w.ph,1);Z.g.position.set(w.x,.353+b*PSC+(typeof S2lift==='function'?S2lift(id,w.x,w.z):0),w.z);Z.g.rotation.y=w.h})}
 if(id==='v'&&!(typeof V3ON!=='undefined'&&V3ON)){const H=new THREE.Group(),br=0x6a4028;const bd=new THREE.Mesh(new THREE.CylinderGeometry(.06,.065,.26,8),M(br));bd.rotation.z=Math.PI/2;bd.position.y=.24;H.add(bd);const nk=new THREE.Mesh(new THREE.CylinderGeometry(.03,.045,.16,6),M(br));nk.position.set(.14,.31,0);nk.rotation.z=-.6;H.add(nk);
  const hd=new THREE.Mesh(new THREE.BoxGeometry(.11,.05,.05),M(br));hd.position.set(.21,.37,0);hd.rotation.z=-.4;H.add(hd);const lg=[];[[.1,.04],[.1,-.04],[-.1,.04],[-.1,-.04]].forEach(p=>{const L=new THREE.Group();L.position.set(p[0],.2,p[1]);const m=new THREE.Mesh(new THREE.CylinderGeometry(.015,.012,.2,5),M(0x3a2414));m.position.y=-.1;L.add(m);H.add(L);lg.push(L)});
  const C=new THREE.Group();bx(C,.3,.12,.2,0x1d1d1d,0,.2,0);bx(C,.14,.1,.2,0x1d1d1d,-.08,.31,0).material=GLS;[[.1,.07],[-.1,.1]].forEach(q=>[-1,1].forEach(s=>{const w=new THREE.Mesh(new THREE.TorusGeometry(q[1],.008,4,12),M(0x6a1a1a));w.position.set(q[0],q[1],s*.11);C.add(w)}));beam(C,[.15,.2,.06],[.42,.22,.06],.006,0x3a2414);beam(C,[.15,.2,-.06],[.42,.22,-.06],.006,0x3a2414);
  const D=mkPerson(S2SK[0],0x1d1d1d,0x1d1d1d,S2HR[3],0,0x1d1d1d,undefined,'dome');D.g.position.set(.1,.2,0);D.g.rotation.y=Math.PI/2;D.l[0].rotation.x=D.l[1].rotation.x=-1.4;D.k[0].rotation.x=D.k[1].rotation.x=1.4;D.g.scale.setScalar(.9);C.add(D.g);
  addVeh(g,id,[H,C],.28,1.05);S2A.push(t=>{const s=Math.sin(t*7);lg[0].rotation.z=lg[3].rotation.z=s*.4;lg[1].rotation.z=lg[2].rotation.z=-s*.4})}}

// ---------- 水彩畫風後製（墨線＋水彩暈染＋紙紋），取代卡通式的直接繪製 ----------
let S2INK=(()=>{try{return localStorage.getItem('eu_ink')==='1'}catch(e){return false}})();function setInk(v){S2INK=!!v;try{localStorage.setItem('eu_ink',S2INK?'1':'0')}catch(e){}if(S2WC){S2WC.mat.uniforms.uInk.value=S2INK?1:0;S2WC.mat.defines=S2INK?{INK:1}:{};S2WC.mat.needsUpdate=true}}
let S2WC=null,S2WCon=(()=>{try{return localStorage.getItem('eu_wc')!=='0'}catch(e){return true}})();
document.documentElement.classList.toggle('wc',S2WCon);
const S2WCFS=`uniform sampler2D tC,tD,tN0,tN1,tN2,tG;uniform vec2 res;uniform float cn,cf,uOn,uInk,uSo;uniform mat4 uPI,uCW;uniform vec2 uC;uniform vec2 uCs[5];uniform float uRd;varying vec2 vUv;
float h21(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float nz(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}
// 清晰區（維也納平台、各城路面）不做模糊與墨線，但套用與水彩區相同的色調（去飽和、暖色、紙色、紙紋），亮度與色彩才一致
vec3 GR(vec3 col,vec2 sp){float lu=dot(col,vec3(.299,.587,.114));col=mix(vec3(lu),col,.9);col*=vec3(1.06,1.01,.9);col*=.9+.2*texture2D(tN2,sp/res).z;float gr=texture2D(tG,vUv).x;col*=.94+.1*gr-.05*(1.-lu)*gr;return mix(vec3(.975,.95,.885),col,.9);}
float LZ(vec2 u){float z=texture2D(tD,u).x*2.-1.;return 2.*cn*cf/(cf+cn-z*(cf-cn));}
/* 清晰區的邊緣柔化：只混合有明暗落差的邊緣，平面的顏色不變；轉動時邊緣不再一格一格跳 */
vec3 AT(vec2 u,vec3 m){vec4 s=texture2D(tC,u);return s.a<.5?m:s.rgb;}
vec3 AA(vec2 u,vec2 px){const vec3 Y=vec3(.299,.587,.114);vec3 m=texture2D(tC,u).rgb;float lm=dot(m,Y),a=dot(AT(u-px,m),Y),b=dot(AT(u+vec2(px.x,-px.y),m),Y),c=dot(AT(u+vec2(-px.x,px.y),m),Y),d=dot(AT(u+px,m),Y),mn=min(lm,min(min(a,b),min(c,d))),mx=max(lm,max(max(a,b),max(c,d)));if(mx-mn<max(.03,mx*.08))return m;vec2 g=vec2((c+d)-(a+b),(a+c)-(b+d));g=clamp(g/(min(abs(g.x),abs(g.y))+max((a+b+c+d)*.03125,.0078)),-8.,8.)*px;vec3 p=.5*(AT(u-g/6.,m)+AT(u+g/6.,m)),q=.5*p+.25*(AT(u-g*.5,m)+AT(u+g*.5,m));float l=dot(q,Y);return l<mn||l>mx?p:q;}
void main(){vec2 px=1./res,sp=vUv*res;float mk=texture2D(tC,(floor(vUv*res)+.5)*px).a;/* 記號取最近的一格，不內插：內插會把 253 和 255 之間誤認成 254 */
 if(abs(mk-253./255.)<.6/255.){gl_FragColor=vec4(AA(vUv,px),1.);return;}/* 照實景模型（材質不透明度 253/255 當記號；254 是路面的記號）：照原色輸出，不經水彩改色 */
 float z0=texture2D(tD,vUv).x;{if(z0<.99999&&uOn>.5){vec4 v=uPI*vec4(vUv*2.-1.,z0*2.-1.,1.);v/=v.w;vec3 w=(uCW*v).xyz;
  if(length(w.xz-uC)<6.8&&w.y>-1.2){gl_FragColor=vec4(GR(AA(vUv,px),sp),1.);return;}/* 只限平台本體（圓形，半徑 6.8）：原本 ±7.2 的方框把島外草地與經過的列車也排除在水彩之外，看起來特別亮、列車進出方框時變色 */
}}
 // 道路、人行道、路緣、斑馬線的材質把 alpha 寫成 254/255 當記號：這些像素不套水彩濾鏡，與維也納一樣清晰（建築仍保留水彩風）。
 // 用記號而不是深度推算高度：遠景時深度精度不足，高度判斷會失準，路面又被濾鏡糊掉。
 if(uRd>.5&&mk>.993&&mk<.9985){gl_FragColor=vec4(GR(AA(vUv,px),sp),1.);return;}
 vec4 n0=texture2D(tN0,vUv),n1=texture2D(tN1,vUv),n2=texture2D(tN2,vUv);vec2 wob=(n0.xy-.5)*px*5.;vec2 uv=vUv+wob;
 vec3 acc=vec3(0.);float aw=0.;float jit=n0.z;vec2 cs=vec2(cos(jit*3.),sin(jit*3.));/* 七個方向相差固定角度：用旋轉算，不用每次算三角函數 */
 for(int i=0;i<7;i++){float r=i==0?0.:1.5+2.5*(i==1?n0.w:i==2?n1.x:i==3?n1.y:i==4?n1.z:i==5?n1.w:n2.x);vec4 s=texture2D(tC,uv+cs*px*r);cs=mat2(.62349,.78183,-.78183,.62349)*cs;acc+=s.rgb*s.a;aw+=s.a;}
 vec3 col=acc/max(aw,1e-4);float al=aw/7.;
 /* 墨線關著（預設）就不用讀這 5 次深度 */
#ifdef INK
 float d=LZ(uv),dl=LZ(uv-vec2(px.x,0.)),dr=LZ(uv+vec2(px.x,0.)),du=LZ(uv+vec2(0.,px.y)),dd=LZ(uv-vec2(0.,px.y));
 float de=(abs(dl+dr-2.*d)+abs(du+dd-2.*d))/max(d,1.);float ed=smoothstep(.0035,.016,de);
#endif
 vec4 l=texture2D(tC,uv-vec2(px.x,0.)),r=texture2D(tC,uv+vec2(px.x,0.)),u=texture2D(tC,uv+vec2(0.,px.y)),b=texture2D(tC,uv-vec2(0.,px.y));
 float ce=length(r.rgb*r.a-l.rgb*l.a)+length(u.rgb*u.a-b.rgb*b.a);float ec=smoothstep(.22,.55,ce);

#ifdef INK
 float sil=abs(r.a-l.a)+abs(u.a-b.a);
 float ink=clamp(max(max(ed,ec*.75),sil*.9),0.,1.)*(uInk>0.?(.55+.45*nz(sp*.09))*(.75+.25*nz(sp*.6)):1.);
#endif
 float lu=dot(col,vec3(.299,.587,.114));col=mix(vec3(lu),col,.9);col*=vec3(1.06,1.01,.9);
 col*=.9+.2*n2.z;
 col*=1.-(.16-uSo)*smoothstep(.06,.3,ce);
 float gr=texture2D(tG,vUv).x;col*=.94+.1*gr-.05*(1.-lu)*gr;
 vec3 paper=vec3(.975,.95,.885);col=mix(paper,col,.9);

#ifdef INK
 ink*=uInk;/* 深色墨線：預設關閉（R13 不要深色外框），設定頁可打開 */col=mix(col,vec3(.24,.17,.11),ink*.82);
#endif
 // 有幾何的像素一律不透明：半透明物件（河水、玻璃等）混色後會把畫面 alpha 拉低，讓網頁背景的天空光暈與水彩雲透出來，看起來像城市上蒙了一層薄霧
 float solid=step(z0,.99999);
 
#ifdef INK
 gl_FragColor=vec4(col,max(solid,clamp(max(al,ink*step(.02,al+sil)),0.,1.)));
#else
 gl_FragColor=vec4(col,max(solid,clamp(al,0.,1.)));
#endif
}`;
/* 紙紋與暈染的亂數底圖：只在開啟和視窗大小改變時畫一次（半解析度，取用時平滑內插） */
const S2NFS=`uniform vec2 res;uniform float uK;varying vec2 vUv;
float h21(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float nz(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}
float fb(vec2 p){float v=0.,a=.5;for(int i=0;i<4;i++){v+=a*nz(p);p*=2.03;a*=.5;}return v;}
void main(){vec2 sp=vUv*res;gl_FragColor=uK<.5?vec4(fb(sp*.012),fb(sp*.012+17.3),fb(sp*.05),fb(sp*.03+3.1)):uK<1.5?vec4(fb(sp*.03+6.2),fb(sp*.03+9.3),fb(sp*.03+12.4),fb(sp*.03+15.5)):vec4(fb(sp*.03+18.6),0.,fb(sp*.004+vec2(3.,9.)),1.);}`;
function S2noise(rd){const W=S2WC,r=W.mat.uniforms.res.value,w=Math.max(1,Math.ceil(r.x/2)),h=Math.max(1,Math.ceil(r.y/2));if(!W.nt){W.nt=[0,1,2].map(()=>new THREE.WebGLRenderTarget(w,h,{minFilter:THREE.LinearFilter,magFilter:THREE.LinearFilter,format:THREE.RGBAFormat,depthBuffer:false}));W.nm=new THREE.ShaderMaterial({uniforms:{res:{value:r},uK:{value:0}},vertexShader:'varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}',fragmentShader:S2NFS,blending:THREE.NoBlending,depthTest:false,depthWrite:false});W.ns2=new THREE.Scene();const q=new THREE.Mesh(new THREE.PlaneGeometry(2,2),W.nm);q.frustumCulled=false;W.ns2.add(q);rd.domElement.addEventListener('webglcontextrestored',()=>{W.nd=1})}
 W.nt.forEach((t,i)=>{t.setSize(w,h);W.nm.uniforms.uK.value=i;rd.setRenderTarget(t);rd.render(W.ns2,W.pc);W.mat.uniforms['tN'+i].value=t.texture});/* 紙紋：只和畫面位置有關，先算成一張圖（和畫布一樣大、單色），不用每張每格重算 */{const z=rd.getDrawingBufferSize(new THREE.Vector2());if(!W.gt){W.gt=new THREE.WebGLRenderTarget(z.x,z.y,{minFilter:THREE.NearestFilter,magFilter:THREE.NearestFilter,format:rd.capabilities.isWebGL2?THREE.RedFormat:THREE.RGBAFormat,depthBuffer:false});W.gm=new THREE.ShaderMaterial({uniforms:{res:{value:r}},vertexShader:'varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}',fragmentShader:'uniform vec2 res;varying vec2 vUv;float h21(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}float nz(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}float fb(vec2 p){float v=0.,a=.5;for(int i=0;i<4;i++){v+=a*nz(p);p*=2.03;a*=.5;}return v;}void main(){gl_FragColor=vec4(fb(vUv*res*.35),0.,0.,1.);}',blending:THREE.NoBlending,depthTest:false,depthWrite:false});W.gs=new THREE.Scene();const q=new THREE.Mesh(new THREE.PlaneGeometry(2,2),W.gm);q.frustumCulled=false;W.gs.add(q)}
 W.gt.setSize(z.x,z.y);rd.setRenderTarget(W.gt);rd.render(W.gs,W.pc);W.mat.uniforms.tG.value=W.gt.texture}
 rd.setRenderTarget(null);W.nd=0}
function S2wcInit(rd){try{return S2wcInit0(rd)}catch(e){S2WCon=false;document.documentElement.classList.remove('wc');return false}}
/* 濾鏡的中間圖：ms＝加上邊緣平滑（比一格細的東西轉動時才不會一下有一下沒有）。先用小圖實際試畫一次，不支援、出錯都用原本的 */
function S2mkRT(w,h,ms){const rt=new THREE[ms?'WebGLMultisampleRenderTarget':'WebGLRenderTarget'](w,h,{minFilter:THREE.LinearFilter,magFilter:THREE.LinearFilter,format:THREE.RGBAFormat});rt.depthTexture=new THREE.DepthTexture(w,h);rt.depthTexture.type=THREE.UnsignedIntType;return rt}
function S2msOK(rd){let t=null,ok=false;try{if(!rd.capabilities.isWebGL2||!THREE.WebGLMultisampleRenderTarget)return false;const gl=rd.getContext();if(gl.getParameter(gl.MAX_SAMPLES)<4)return false;for(let i=0;i<8&&gl.getError();i++);const c=rd.getClearColor(new THREE.Color()).clone(),a=rd.getClearAlpha(),px=new Uint8Array(4);t=S2mkRT(8,8,true);rd.setRenderTarget(t);rd.setClearColor(0xff0000,1);rd.clear();rd.render(new THREE.Scene(),new THREE.PerspectiveCamera());ok=gl.checkFramebufferStatus(gl.FRAMEBUFFER)===gl.FRAMEBUFFER_COMPLETE;rd.readRenderTargetPixels(t,4,4,1,1,px);ok=ok&&px[0]>250&&px[1]<5&&!gl.getError();rd.setClearColor(c,a)}catch(e){ok=false}rd.setRenderTarget(null);if(t)t.dispose();return ok}
function S2wcInit0(rd){if(!rd.capabilities.isWebGL2&&!rd.extensions.get('WEBGL_depth_texture'))return false;
 const pr=Math.min(1.5,devicePixelRatio||1),w=Math.max(1,Math.floor(innerWidth*pr)),h=Math.max(1,Math.floor(innerHeight*pr));
 const ms=S2msOK(rd),rt=S2mkRT(w,h,ms);
 const mat=new THREE.ShaderMaterial({uniforms:{tC:{value:rt.texture},tD:{value:rt.depthTexture},res:{value:new THREE.Vector2(w,h)},cn:{value:1.5},cf:{value:500},uOn:{value:0},uInk:{value:S2INK?1:0},uSo:{value:0},tN0:{value:null},tN1:{value:null},tN2:{value:null},tG:{value:null},uPI:{value:new THREE.Matrix4()},uCW:{value:new THREE.Matrix4()},uC:{value:new THREE.Vector2()},uCs:{value:[0,1,2,3,4].map(()=>new THREE.Vector2(1e4,1e4))},uRd:{value:0}},defines:S2INK?{INK:1}:{},vertexShader:'varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}',fragmentShader:S2WCFS,transparent:true,depthTest:false,depthWrite:false});
 if(rd.capabilities.isWebGL2){/* 雨、雪、燈暈、煙等半透明東西畫在實景模型、道路前面時，不改掉底下的透明度記號；否則那幾格會忽然改走水彩濾鏡，看起來一閃一閃 */const gl=rd.getContext(),be=gl.blendEquation.bind(gl);gl.blendEquation=m=>m===gl.FUNC_ADD?gl.blendEquationSeparate(m,gl.MAX):be(m);gl.blendEquation(gl.FUNC_ADD)}
 const ps=new THREE.Scene(),q=new THREE.Mesh(new THREE.PlaneGeometry(2,2),mat);q.frustumCulled=false;ps.add(q);SLres.value=mat.uniforms.res.value;S2WC={nd:1,rt,ms,mat,ps,pc:new THREE.OrthographicCamera(-1,1,1,-1,0,1),pr};return true}
function S2resize(){if(!S2WC)return;const w=Math.max(1,Math.floor(innerWidth*S2WC.pr)),h=Math.max(1,Math.floor(innerHeight*S2WC.pr));S2WC.rt.setSize(w,h);S2WC.mat.uniforms.res.value.set(w,h);S2WC.nd=1}
// 圖層 3＝會動的小物件（行人、車輛）：城市內（鏡頭距離 < 34）才畫。每次切換主圖層後都要補回，否則行人會消失
function S2L3(cam){if(typeof ds==='undefined'||ds<34)cam.layers.enable(3)}
/* [Claude] 河畔建築夜間窗光：距河 1.0 以內、本身沒有點燈窗戶的建築，自動在牆面（方塊、圓塔）排一格格窗戶；
   窗戶材質只在夜間出現（白天外觀不變），約 3 成窗戶不亮，比較自然 */
const S2NWM=new THREE.MeshBasicMaterial({color:0xffd27a,transparent:true,opacity:0,depthWrite:true,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-1});S2N.glow.push([S2NWM,.95]);S2NWM.visible=false;
const S2RW={done:false,n:0,list:[]},S2RWX=/列儂牆|公園|卡倫山|蓋勒特山|多瑙河畔的鞋|瑪格麗特島|Slavín|Čumil|城堡花園|披風橋|維謝赫拉德/;
function S2litWinBoxes(G){/* 模型裡現成的小窗格（薄而小的深色方塊）直接改成夜間發光 */let n=0;const MC={};G.traverse(o=>{if(!o.isMesh||o.geometry.type!=='BoxGeometry'||Array.isArray(o.material)||!o.material.color)return;const pa=o.geometry.parameters,d=[pa.width,pa.height,pa.depth].sort((a,b)=>a-b);if(d[0]>.016||d[1]<.018||d[2]>.12)return;const c=o.material.color,lum=c.r*.3+c.g*.59+c.b*.11;if(lum>.42)return;const k=c.getHex();if(!MC[k]){MC[k]=o.material.clone();MC[k].emissive=new THREE.Color(0xffd27a);MC[k].emissiveIntensity=0;S2N.fac.push(MC[k])}o.material=MC[k];n++});return n}
function S2autoWin(G){const wg=new THREE.PlaneGeometry(1,1),hs=(x,z,k)=>Math.abs(Math.sin(x*91.7+z*47.3+k*13.1)*43758.5)%1;let n=0;G.updateMatrixWorld(true);const gs=new THREE.Vector3();G.getWorldScale(gs);
 const meshes=[];G.traverse(o=>{if(!o.isMesh||!o.geometry||!o.material)return;if(Array.isArray(o.material)){if(o.material.some(m=>m.map))meshes.push(o);return}if(!o.material.transparent&&o.material.visible!==false&&o.material!==S2WINM&&o.material.color)meshes.push(o)});
 const GI=new THREE.Matrix4().copy(G.matrixWorld).invert();meshes.forEach(o=>{const TM=new THREE.Matrix4().multiplyMatrices(GI,o.matrixWorld),t=o.geometry.type,pa=o.geometry.parameters||{},sc=new THREE.Vector3();o.getWorldScale(sc);if(!Array.isArray(o.material)){const c=o.material.color,lum=c.r*.3+c.g*.59+c.b*.11;if(lum<.28||(c.g>c.r*1.15&&c.g>c.b))return}/* 貼圖立面（多材質方塊）照樣開窗 *//* 太暗（屋頂、石座）或綠色（草地、圓頂銅綠）不開窗 */
  const k=1/gs.x,ww=.042*k,wh=.06*k,add=(x,y,z,ry)=>{if(hs(x,z+y,n)<.3){n++;return}const m=new THREE.Mesh(wg,S2NWM);m.position.set(x,y,z);m.rotation.y=ry;m.scale.set(ww/sc.x*gs.x,wh/sc.y*gs.y,1);m.updateMatrix();m.matrix.premultiply(TM);m.matrix.decompose(m.position,m.quaternion,m.scale);m.userData.skipAudit=1;m.raycast=()=>{};G.add(m);n++};/* 掛在模型根節點（原零件可能被合併、隱藏） */
  if(t==='BoxGeometry'){const W=pa.width,H=pa.height,D=pa.depth,Wr=W*sc.x/gs.x,Hr=H*sc.y/gs.y,Dr=D*sc.z/gs.z;if(Hr<.15||Wr<.1&&Dr<.1||Wr>1.6||Dr>1.6||Hr>1.3)return;
   const rows=Math.max(1,Math.floor((Hr-.08)/.1)),ys=[];for(let r=0;r<rows;r++)ys.push((-.5+(r+.5)/rows)*H*.82);
   [[W,D/2+.013/sc.z*gs.z,0,0],[W,-D/2-.013/sc.z*gs.z,Math.PI,0],[D,W/2+.013/sc.x*gs.x,Math.PI/2,1],[D,-W/2-.013/sc.x*gs.x,-Math.PI/2,1]].forEach(([len,off,ry,ax])=>{const lr=len*(ax?sc.z:sc.x)/gs.x;if(lr<.1)return;const cols=Math.max(1,Math.floor((lr-.05)/.085));for(let q=0;q<cols;q++){const u=(-.5+(q+.5)/cols)*len*.86;ys.forEach(y=>ax?add(off,y,u,ry):add(u,y,off,ry))}})}
  else if(t==='CylinderGeometry'){const R=Math.min(pa.radiusTop,pa.radiusBottom),H=pa.height,Rr=R*sc.x/gs.x,Hr=H*sc.y/gs.y;if(Rr<.05||Hr<.15||Rr>.6)return;const rows=Math.max(1,Math.floor((Hr-.08)/.11)),cols=Math.max(3,Math.floor(Rr*6.283/.1));for(let r=0;r<rows;r++){const y=(-.5+(r+.5)/rows)*H*.8;for(let q=0;q<cols;q++){const a=q/cols*6.283;add(Math.sin(a)*(R+.006/sc.x*gs.x),y,Math.cos(a)*(R+.006/sc.x*gs.x),a)}}}});return n}
function S2riverWins(){S2RW.done=true;if(typeof P==='undefined'||typeof MODC==='undefined'||typeof isl==='undefined')return;P.forEach((p,i)=>{const G=MODC[i];if(!G||!'smr'.includes(p[1])||S2RWX.test(p[2]))return;if(G.children.some(c=>c.userData&&c.userData.euModel))return;/* 照實景模型不補窗 */const ci=CT.findIndex(c=>c.id===p[0]),g=isl[ci];if(!g)return;let w=0;G.traverse(o=>{if(o.isMesh&&o.material===S2WINM)w++});if(w>=3)return;
 g.updateMatrixWorld(true);const inv=new THREE.Matrix4().copy(g.matrixWorld).invert(),bb=new THREE.Box3().setFromObject(G);if(bb.isEmpty())return;let d=9;for(const fx of [0,.5,1])for(const fz of [0,.5,1]){const v=new THREE.Vector3(bb.min.x+(bb.max.x-bb.min.x)*fx,0,bb.min.z+(bb.max.z-bb.min.z)*fz).applyMatrix4(inv);d=Math.min(d,S2rvd(p[0],v.x,v.z))}if(d>=1)return;
 const lb=S2litWinBoxes(G),n=lb>=6?0:S2autoWin(G);S2RW.n+=n+lb;S2RW.list.push([p[0],p[2],n,lb])})}
/* 效能：島上約 1.9 萬個物件，原本每格把每個物件的位置矩陣重算兩遍（畫島一次、畫看板一次）。改成位置、角度、大小有變才重算；看不見的整組先跳過，再出現時補算。結果和原本逐一重算完全相同 */
function S2umw(o,f){if(o.matrixAutoUpdate){const p=o.position,q=o.quaternion,s=o.scale,c=o._mc;if(!c){o._mc=[p.x,p.y,p.z,q._x,q._y,q._z,q._w,s.x,s.y,s.z];o.updateMatrix()}else if(c[0]!==p.x||c[2]!==p.z||c[1]!==p.y||c[4]!==q._y||c[3]!==q._x||c[5]!==q._z||c[6]!==q._w||c[7]!==s.x||c[8]!==s.y||c[9]!==s.z){c[0]=p.x;c[1]=p.y;c[2]=p.z;c[3]=q._x;c[4]=q._y;c[5]=q._z;c[6]=q._w;c[7]=s.x;c[8]=s.y;c[9]=s.z;o.updateMatrix()}}
 if(o.matrixWorldNeedsUpdate||f){if(o.parent===null)o.matrixWorld.copy(o.matrix);else o.matrixWorld.multiplyMatrices(o.parent.matrixWorld,o.matrix);o.matrixWorldNeedsUpdate=false;f=true}
 const C=o.children,L=o.isLOD;for(let i=0,n=C.length;i<n;i++){const h=C[i];if(h.visible||L){if(h._ms){h._ms=0;S2umw(h,true)}else S2umw(h,f)}else h._ms=1}}
/* 名稱看板那一遍只畫看板：原本整座島再走一次，而且那一遍沒有燈光，害每格所有材質都被當成「燈光變了」重新核對一次 */
/* 看板直接畫在畫布上：四邊用離邊緣幾格算透明度，沒有畫布平滑也不會一階一階 */
function S2edge(o){if(typeof S2AA0==='undefined'||S2AA0||o.userData.eg)return;o.userData.eg=1;const g=o.geometry,P=g&&g.attributes.position,m=o.material;if(!P||Array.isArray(m))return;if(!g.attributes.eu){g.computeBoundingBox();const b=g.boundingBox,E=new Float32Array(P.count*3);for(let i=0;i<P.count;i++){E[i*3]=(P.getX(i)-b.min.x)/Math.max(1e-9,b.max.x-b.min.x);E[i*3+1]=(P.getY(i)-b.min.y)/Math.max(1e-9,b.max.y-b.min.y);E[i*3+2]=1}g.setAttribute('eu',new THREE.BufferAttribute(E,3))}
 if(m.userData.eg)return;m.userData.eg=1;const f=m.onBeforeCompile,k=m.customProgramCacheKey();m.onBeforeCompile=function(s,r){f.call(this,s,r);s.vertexShader='attribute vec3 eu;varying vec3 vEu;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvEu=eu;');s.fragmentShader='varying vec3 vEu;\n'+s.fragmentShader.replace('#include <map_fragment>','#include <map_fragment>\nif(vEu.z>.5){vec2 eD=min(vEu.xy,1.-vEu.xy)/max(fwidth(vEu.xy),vec2(1e-6));diffuseColor.a*=clamp(min(eD.x,eD.y),0.,1.);}')};m.customProgramCacheKey=()=>'EG'+k;m.needsUpdate=true}
const S2SGS=new THREE.Scene();S2SGS.autoUpdate=false;
function S2signs(rd,sc,cam){const A=S2SGS.children;A.length=0;for(const m of signs){if(!m.layers.test(cam.layers))continue;let r=m,v=true;for(;;){if(!r.visible){v=false;break}if(!r.parent)break;r=r.parent}if(v&&r===sc)A.push(m)}S2SGS.fog=sc.fog;if(A.length)rd.render(S2SGS,cam);A.length=0}
function S2render(rd,sc,cam){{/* 鏡頭拉高時把近裁切面往前推（離最高的東西還有一半距離），遠看的深度精度好 5 到 15 倍，貼近的路面、積雪、草地不會互搶；近看維持 1.5 */const H=S2render.hi||(S2render.hi=sc.children.filter(o=>o.isGroup&&o.position.y>4&&o.position.y<60));let m=(cam.position.y-6)*.5;if(m>1.5)H.forEach(o=>{m=Math.min(m,(o.position.distanceTo(cam.position)-3)*.85)});/* 外圍熱氣球飛得高，鏡頭靠近時不能切到 */const n=Math.max(1.5,m);if(Math.abs(cam.near/n-1)>.03||n===1.5&&cam.near!==1.5){cam.near=n;cam.updateProjectionMatrix()}}if(!S2RW.done)S2riverWins();cam.layers.disable(3);S2L3(cam);if(S2N.k>0||S2SKY.g)S2skyUpdate(cam,Math.max(0,S2N.k));
sc.autoUpdate=false;S2umw(sc,false);
if(S2mapOn!==S2WCon)try{S2maps()}catch(e){S2mapOn=S2WCon}if(S2WCon&&(S2WC||S2wcInit(rd))){if(S2WC.ns!==signs.length){S2WC.ns=signs.length;signs.forEach(m=>{if(m.material&&m.material.depthTest===false){m.layers.set(1);S2edge(m)}})}
 {const U=S2WC.mat.uniforms,vc=((typeof V3ON!=='undefined'&&V3ON)||(typeof PFon==='function'&&PFon('v')))&&CT.find(c=>c.id==='v');U.uOn.value=vc?1:0;U.uRd.value=typeof S2RD3!=='undefined'&&S2RD3?1:0;CT.forEach((c,i)=>{if(i<5)U.uCs.value[i].set(PFon&&PFon(c.id)?1e4:c.x,PFon&&PFon(c.id)?1e4:c.z)});U.uPI.value.copy(cam.projectionMatrixInverse);U.uCW.value.copy(cam.matrixWorld);if(vc)U.uC.value.set(vc.x,vc.z)}if(S2WC.nd)S2noise(rd);/* 下雪又拉到五城以外的高處：邊緣加深少一點，白地上的細線才不會一張有一張沒有；其他時候照舊 */{const q=Math.max(0,Math.min(1,(ds-24)/9));S2WC.mat.uniforms.uSo.value=.04*(typeof SNX!=='undefined'?Math.min(1,SNX.value):0)*q*q*(3-2*q)}S2WC.mat.uniforms.cn.value=cam.near;S2WC.mat.uniforms.cf.value=cam.far;(cam.layers.set(0),S2L3(cam));rd.setRenderTarget(S2WC.rt);rd.clear();rd.render(sc,cam);rd.setRenderTarget(null);rd.clear();rd.render(S2WC.ps,S2WC.pc);
 cam.layers.set(1);const ac=rd.autoClear,bg=sc.background;rd.autoClear=false;rd.clearDepth();S2signs(rd,sc,cam);rd.autoClear=ac;(cam.layers.set(0),S2L3(cam))}else{(cam.layers.enable(0),S2L3(cam));cam.layers.enable(1);if(typeof S2AA0!=='undefined'&&!S2AA0&&S2WC&&S2WC.ms){/* 用到一半才關掉濾鏡：畫布沒有平滑，改用中間圖的 */if(!S2WC.cp){S2WC.cp=new THREE.ShaderMaterial({uniforms:{t:{value:null}},vertexShader:'varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}',fragmentShader:'uniform sampler2D t;varying vec2 vUv;void main(){gl_FragColor=texture2D(t,vUv);}',blending:THREE.NoBlending,depthTest:false,depthWrite:false});S2WC.cs=new THREE.Scene();const q=new THREE.Mesh(new THREE.PlaneGeometry(2,2),S2WC.cp);q.frustumCulled=false;S2WC.cs.add(q)}S2WC.cp.uniforms.t.value=S2WC.rt.texture;rd.setRenderTarget(S2WC.rt);rd.clear();rd.render(sc,cam);rd.setRenderTarget(null);rd.render(S2WC.cs,S2WC.pc)}else rd.render(sc,cam)}}
function toggleWC(v){S2WCon=v===undefined?!S2WCon:!!v;try{localStorage.setItem('eu_wc',S2WCon?'1':'0')}catch(e){}document.documentElement.classList.toggle('wc',S2WCon);const b=document.getElementById('wcb');if(b)b.classList.toggle('on',S2WCon)}
(()=>{const b=document.getElementById('wcb');if(b)b.classList.toggle('on',S2WCon)})();
// 水彩模式的城市底圖配色：石灰、沙土、鵝卵石步道（原本的紫／藍綠底色太卡通）
const S2PCW={p:{bg:'#878368',rd:'#d8cbac',re:'#5e5040'},v:{bg:'#968866',rd:'#dccfb0',re:'#5e4c3a'},b:{bg:'#7a7468',rd:'#d2c6ae',re:'#4a4038'},k:{bg:'#80856a',rd:'#d6ccae',re:'#525038'},c:{bg:'#8c8270',rd:'#d8caac',re:'#5e4638'}};
let S2PCO=null,S2mapOn=null;
function S2maps(){if(typeof mapMats==='undefined'||mapMats.length<CT.length)return;if(!S2PCO){S2PCO={};CT.forEach(c=>S2PCO[c.id]=PC[c.id])}
 CT.forEach((c,k)=>{if((typeof V3ON!=='undefined'&&V3ON&&c.id==='v')||(typeof PFon==='function'&&PFon(c.id)))return;PC[c.id]=S2WCon?Object.assign({},S2PCO[c.id],S2PCW[c.id]||{}):S2PCO[c.id];const m=mapMats[k],old=m.map,tx=cityMap(c.id);m.map=tx;m.emissiveMap=tx;m.needsUpdate=true;if(old)old.dispose()});S2mapOn=S2WCon}

// ---------- 交通：斑馬線、紅綠燈、車輛禮讓行人（所有城市） ----------
const S2TLM={r:[new THREE.MeshBasicMaterial({color:0x3a1512}),new THREE.MeshBasicMaterial({color:0xff3b30})],y:[new THREE.MeshBasicMaterial({color:0x3a3012}),new THREE.MeshBasicMaterial({color:0xffc400})],g:[new THREE.MeshBasicMaterial({color:0x10301c}),new THREE.MeshBasicMaterial({color:0x2ee06a})]};
/* 感應式號誌：綠燈方向沒有車、另一方向有車在等，就提早換燈；只有綠燈方向有車（例如前方路口還沒空出來）就延長綠燈。黃燈一定亮滿 1 秒 */
function S2act(L,TT,t){if(typeof VEHS==='undefined'||!TT.length)return;TT.forEach(T=>{T.d0=T.d1=0});for(const v of VEHS){const w=v.w;if(w.L!==L)continue;const T=L.tl[w.b];if(!T||T.grp[w.a]===undefined)continue;const A=L.pp[w.a],B=L.pp[w.b],r=(1-w.t)*Math.hypot(B[0]-A[0],B[1]-A[1]);if(r>(w.hl||.24)+.3&&r<(w.hl||.24)+.9){if(T.grp[w.a]===0)T.d0++;else T.d1++}}
 TT.forEach(T=>{let c=(t+T.off)%10;if(c<0)c+=10;if(c<4){if(!T.d0&&T.d1&&c>1)T.off+=4-c;else if(T.d0&&!T.d1&&c>3.2)T.off-=DT}else if(c>=5&&c<9){if(!T.d1&&T.d0&&c>6)T.off+=9-c;else if(T.d1&&!T.d0&&c>8.2)T.off-=DT}})}
function S2tl(T,t,grp){const c=(t+T.off)%10;if(grp===0)return c<4?'g':c<5?'y':'r';return c<5?'r':c<9?'g':'y'}
function S2rvd(id,x,z){const rv=typeof RVP!=='undefined'&&RVP[id];if(!rv)return 9;let m=9;for(let i=0;i<rv.length-1;i++){const a=rv[i],b=rv[i+1],dx=b.x-a.x,dz=b.z-a.z,t=Math.max(0,Math.min(1,((x-a.x)*dx+(z-a.z)*dz)/(dx*dx+dz*dz||1)));m=Math.min(m,Math.hypot(x-a.x-dx*t,z-a.z-dz*t))}return m}
function S2traffic(g,id){const L=LAY[id];if(!L||!L.adj)return;const PFf=typeof PF==='function'?PF(id):null,VPt=typeof PFon==='function'&&PFon('v')?PF('v'):null,TLf=PFf||VPt,po=L.road&&L.road.sidewalk?L.road.asphalt/2+L.road.sidewalk+.03/* 紅綠燈立在人行道外側：不擋行人也不擋車 */:.36;L.tl={};const zb=[],zp=[],D=new THREE.Object3D(),poles=[];
 L.adj.forEach((nb,n)=>{if(nb.length<3)return;const P=L.pp[n],T={off:Math.random()*10,grp:{},poles:[]};L.tl[n]=T;
  nb.forEach((a,i)=>{T.grp[a]=i%2;const Q=L.pp[a],len=Math.hypot(Q[0]-P[0],Q[1]-P[1]);if(len<1.1)return;const ux=(Q[0]-P[0])/len,uz=(Q[1]-P[1])/len,px=-uz,pz=ux,ry=Math.atan2(ux,uz);
   // 斑馬線條紋數依路寬決定，條紋寬＝間距的一半（路變窄後原本固定 5 條、寬 .055 會互相重疊成一整塊白色長方形）
   const zy=PFf?.349:(typeof S2RD3!=='undefined'&&S2RD3?.3445:.335),RS=L.road,aw=RS?RS.asphalt:.56,nz=Math.max(5,Math.round(aw/.112)),sp=aw/nz,sw=sp*.5;D.position.set(P[0]+ux*.46,zy,P[1]+uz*.46);D.rotation.set(0,ry,0);D.scale.set(aw/.56,1,1);D.updateMatrix();zp.push(D.matrix.clone());D.scale.set(sw/.055,1,1);for(let k=0;k<nz;k++){const o=(k-(nz-1)/2)*sp;D.position.set(P[0]+ux*.46+px*o,zy+.003,P[1]+uz*.46+pz*o);D.rotation.set(0,ry,0);D.updateMatrix();zb.push(D.matrix.clone())}D.scale.set(1,1,1);
   let tla=-1;if(i<2)for(const al of [.62,.8,1.0])if(al<len-.4){const tx=P[0]+ux*al+px*po,tz=P[1]+uz*al+pz*po;let ed=9;L.E.forEach(e=>{const A=L.pp[e[0]],Bq=L.pp[e[1]],dx=Bq[0]-A[0],dz=Bq[1]-A[1],t=Math.max(0,Math.min(1,((tx-A[0])*dx+(tz-A[1])*dz)/(dx*dx+dz*dz||1)));ed=Math.min(ed,Math.hypot(tx-A[0]-dx*t,tz-A[1]-dz*t))});if(ed>=po+.01&&S2rvd(id,tx,tz)>=.42&&(typeof vehClear!=='function'||vehClear(id,tx,tz,.13))){tla=al;break}}/* 燈桿不能落在另一條路、河面或車輛轉彎的軌跡上；找不到位置就不放 */
   if(i<2&&tla>=0)(L.tlp||(L.tlp=[])).push([P[0]+ux*tla+px*po,P[1]+uz*tla+pz*po]);if(i<2&&tla<0){}else if(i<2&&TLf&&TLf.makeTrafficLight){const tl=TLf.makeTrafficLight();tl.group.scale.setScalar(1.45);// 約 0.5 高，高於行人（0.3）
   tl.group.position.set(P[0]+ux*tla+px*po,.33,P[1]+uz*tla+pz*po);tl.group.rotation.y=ry;g.add(tl.group);T.poles.push({grp:i%2,tl})}
   else if(i<2){const G=new THREE.Group();G.position.set(P[0]+ux*tla+px*po,.33,P[1]+uz*tla+pz*po);G.rotation.y=ry;g.add(G);
    const pm=M(0x2b2b30),pole=new THREE.Mesh(new THREE.CylinderGeometry(.011,.014,.44,6),pm);pole.position.y=.22;G.add(pole);
    const hs=new THREE.Mesh(new THREE.BoxGeometry(.06,.17,.045),pm);hs.position.y=.5;G.add(hs);const lamps={};
    [['r',.555],['y',.5],['g',.445]].forEach(([c,y])=>{const m=new THREE.Mesh(new THREE.SphereGeometry(.018,8,6),S2TLM[c][0]);m.position.set(0,y,.024);m.userData.v3skip=1;G.add(m);lamps[c]=m});
    T.poles.push({grp:i%2,lamps})}})});
 if(zb.length){const pd=new THREE.InstancedMesh(S2topOnly(new THREE.BoxGeometry(.56,.004,.22)),(typeof S2mark==='function'?S2mark:x=>x)(new THREE.MeshLambertMaterial({color:0x5c5f66,polygonOffset:true,polygonOffsetFactor:0,polygonOffsetUnits:-8})),zp.length);zp.forEach((mx,i)=>pd.setMatrixAt(i,mx));pd.receiveShadow=true;pd.frustumCulled=false;g.add(pd);
  const m=new THREE.InstancedMesh(S2topOnly(new THREE.BoxGeometry(.055,.006,.18)),(typeof S2mark==='function'?S2mark:x=>x)(new THREE.MeshBasicMaterial({color:0xfbfaf5,polygonOffset:true,polygonOffsetFactor:-5,polygonOffsetUnits:-5})),zb.length);zb.forEach((mx,i)=>m.setMatrixAt(i,mx));m.frustumCulled=false;g.add(m)}
 const TT=Object.values(L.tl);S2A.push(t=>{S2act(L,TT,t);TT.forEach(T=>T.poles.forEach(p=>{const st=S2tl(T,t,p.grp);if(p.tl){if(p.st!==st){p.st=st;p.tl.setState(st)}return}for(const c in p.lamps){const mm=S2TLM[c][st===c?1:0];if(p.lamps[c].material!==mm)p.lamps[c].material=mm}}))})}
// 車輛：前方有行人就停、紅燈停在停止線前（等太久會慢慢通過，避免卡死）
function S2block(w,t,s){const pp=w.L.pp,A=pp[w.a],B=pp[w.b],len=Math.hypot(B[0]-A[0],B[1]-A[1])||1,rem=(1-w.t)*len;let blk=false;w.pbk=0;
 const T=w.L.tl&&w.L.tl[w.b];const fr=rem-(w.hl||.24);/* 停車位置以車頭計算：長電車不會停到路口中央 */if(T&&fr>.36&&fr<.62&&T.grp[w.a]!==undefined&&S2tl(T,t,T.grp[w.a])!=='g'&&!((w.st||0)>13&&!VEHS.some(o=>o.w.L===w.L&&o.w!==w&&o.nd&&o.nd.includes(w.b)))/* 綠燈時被車擋住、輪了一輪還沒走成的，路口淨空就先走 */)blk=true;
 if(!blk&&typeof WK!=='undefined'){const fx=Math.sin(w.h),fz=Math.cos(w.h),reach=.3+.22*(s||1);for(const o of WK){if(o.L!==w.L||o.hid)continue;const lo=w.L.road?w.L.road.asphalt*.277:0,dx=o.x-w.x+fz*lo,dz=o.z-w.z-fx*lo,ah=dx*fx+dz*fz;/* 以車子實際走的車道為準，前方有人才停；人在人行道上或已經讓到旁邊就不用停 */if(ah>0&&ah<reach&&Math.abs(dx*fz-dz*fx)<(o.wt&&!w.give?.1:.13)){blk=true;w.pbk=1;break}}}
 if(blk){w.blk=(w.blk||0)+DT;if(w.blk>(w.pbk?24:9)){if(w.give){w.blk=23;return true}w.blk=-1.5;return false}/* 人還在車前就不起步；等超過 24 秒才慢慢動（保險，不讓它永遠卡住） */return w.blk>0}w.blk=0;return false}

// ---------- 各城市代表性大橋（查理大橋、塞切尼鏈橋、新橋 UFO 橋、理髮師橋、帝國大橋）----------
// 模型本地 x 軸＝橋的跨距方向，底部 y=0 對齊城市地面；由 S2bridgeFind 在河道上找一處不壓道路／景點標記的位置。
const S2BR={},S2BRN={p:'查理大橋 Karlův most',b:'塞切尼鏈橋 Széchenyi lánchíd',k:'新橋（UFO 橋）Most SNP',c:'理髮師橋 Lazebnický most',v:'帝國大橋 Reichsbrücke'};
const S2BMC={};function S2BM(c){return S2BMC[c]||(S2BMC[c]=new THREE.MeshStandardMaterial({color:c,roughness:.82,metalness:.05}))}
function S2Bbox(G,w,h,d,c,x,y,z){const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),S2BM(c));m.position.set(x,y,z);m.castShadow=m.receiveShadow=true;G.add(m);return m}
function S2Bcyl(G,r1,r2,h,n,c,x,y,z){const m=new THREE.Mesh(new THREE.CylinderGeometry(r1,r2,h,n),S2BM(c));m.position.set(x,y,z);m.castShadow=true;G.add(m);return m}
function S2Brod(G,a,b,r,c){const d=new THREE.Vector3().subVectors(b,a),L=d.length(),m=new THREE.Mesh(new THREE.CylinderGeometry(r,r,L,5),S2BM(c));m.position.copy(a).addScaledVector(d,.5);m.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),d.normalize());m.castShadow=true;G.add(m);return m}
function S2Btube(G,pts,r,c){const m=new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts),48,r,6),S2BM(c));m.castShadow=true;G.add(m);return m}
// 帶拱洞的立面（在 XY 平面畫，沿 Z 擠出 depth，置中）
function S2Barches(G,L,H,n,r,spring,depth,c){const s=new THREE.Shape();s.moveTo(-L/2,0);s.lineTo(L/2,0);s.lineTo(L/2,H);s.lineTo(-L/2,H);s.lineTo(-L/2,0);
 const sp=L/n;for(let i=0;i<n;i++){const cx=-L/2+sp*(i+.5),h=new THREE.Path();h.moveTo(cx-r,0);h.lineTo(cx-r,spring);h.absarc(cx,spring,r,Math.PI,0,true);h.lineTo(cx+r,0);h.lineTo(cx-r,0);s.holes.push(h)}
 const g=new THREE.ExtrudeGeometry(s,{depth,bevelEnabled:false,curveSegments:10});g.translate(0,0,-depth/2);const m=new THREE.Mesh(g,S2BM(c));m.castShadow=m.receiveShadow=true;G.add(m);return m}
function S2Bperson(G,x,y,z,c){S2Bcyl(G,.011,.018,.085,6,c,x,y+.0425,z);const h=new THREE.Mesh(new THREE.SphereGeometry(.014,6,5),S2BM(c));h.position.set(x,y+.1,z);G.add(h)}
// 巴洛克雕像（深色砂岩）；kind：saint 一般聖人、nepomuk 內波穆克（持十字架＋金色五星光環）、calvary 各各他金色十字架、crucifix 十字架受難像、knight 金色騎士
function S2Bsaint(G,x,y,z,ry,kind,k){const S=new THREE.Group();S.position.set(x,y,z);S.rotation.y=ry;G.add(S);S.scale.setScalar(1.3);const dk=0x3d3830,gold=0xd9ae3a;
 if(kind==='calvary'||kind==='crucifix'){const gc=kind==='calvary'?gold:dk;S2Bbox(S,.012,.2,.012,dk,0,.1,0);S2Bbox(S,.09,.012,.012,dk,0,.15,0);S2Bbox(S,.012,.07,.01,gc,0,.12,.01);S2Bbox(S,.07,.008,.008,gc,0,.15,.012);
  if(kind==='calvary'){const ar=new THREE.Mesh(new THREE.TorusGeometry(.065,.006,5,16,Math.PI),S2BM(gold));ar.position.set(0,.13,.004);S.add(ar);[-1,1].forEach(a=>S2Bcyl(S,.012,.016,.07,6,dk,a*.05,.035,.01))}return S}
 const gc=kind==='knight'?gold:dk;S2Bcyl(S,.014,.026,.08,7,gc,0,.04,0);S2Bcyl(S,.012,.014,.04,7,gc,0,.1,0);const hd=new THREE.Mesh(new THREE.SphereGeometry(.014,8,6),S2BM(gc));hd.position.set(0,.133,0);S.add(hd);
 const arm=S2Bbox(S,.008,.05,.008,gc,.016,.1,.012);arm.rotation.z=-.6-(k%3)*.3;
 if(kind==='nepomuk'){S2Bbox(S,.005,.05,.005,gold,-.006,.1,.02);S2Bbox(S,.025,.005,.005,gold,-.006,.115,.02);for(let i=0;i<5;i++){const a=i/5*Math.PI*2,st=new THREE.Mesh(new THREE.OctahedronGeometry(.008),S2BM(gold));st.position.set(Math.cos(a)*.026,.158+Math.sin(a)*.026*.25,Math.sin(a)*.026);S.add(st)}}
 else if(kind==='knight'){const sw=S2Bbox(S,.005,.08,.005,0xf2d070,.024,.13,.01);sw.rotation.z=-.35;const sh=S2Bbox(S,.004,.035,.03,gold,-.02,.09,0)}
 else{const bk=S2Bbox(S,.018,.012,.014,dk,-.012,.11,.014);bk.rotation.z=.4}
 return S}
// 鏈橋石獅：臥姿，前爪伸出、鬃毛、尾巴
function S2Blion(G,x,y,z,ry){const S=new THREE.Group();S.position.set(x,y,z);S.rotation.y=ry;G.add(S);S.scale.setScalar(1.3);const c=0xcdbb8c,c2=0xb9a675;
 S2Bbox(S,.11,.045,.05,c,0,.0225,0);const mane=new THREE.Mesh(new THREE.SphereGeometry(.032,10,8),S2BM(c2));mane.scale.set(.8,1,1.1);mane.position.set(.05,.055,0);S.add(mane);
 const hd=new THREE.Mesh(new THREE.SphereGeometry(.02,8,6),S2BM(c));hd.position.set(.072,.058,0);S.add(hd);S2Bbox(S,.016,.012,.016,c,.088,.05,0);
 [-1,1].forEach(s=>S2Bbox(S,.05,.014,.014,c,.07,.007,s*.016));const tl=S2Bbox(S,.05,.008,.008,c,-.07,.012,.022);tl.rotation.y=.5;return S}
function S2bridgeModel(id,L){const G=new THREE.Group();G.name='Bridge_'+id;
 if(id==='p'){// 查理大橋：8 孔砂岩半圓拱、整體微拱起的橋面、尖形破水墩、兩端哥德式橋塔；欄杆上巴洛克雕像（含聖約翰・內波穆克、各各他十字架），橋墩旁布倫茨維克騎士柱
  const st=0xb6a584,dk=0x8e7e60,n=9/* 奇數孔：河道中央是拱洞，不是橋墩 */,sp=L/n,H0=.24,rise=.06,Y=x=>H0+rise*(1-Math.pow(2*x/L,2));
  // 拱洞直接畫進外輪廓（底邊逐孔凹進去），不用 holes，避免拱洞貼底邊時三角化失敗
  const sh=new THREE.Shape();sh.moveTo(-L/2,0);for(let i=0;i<n;i++){const cx=-L/2+sp*(i+.5),r=sp*.39,spr=.07;sh.lineTo(cx-r,0);sh.lineTo(cx-r,spr);sh.absarc(cx,spr,r,Math.PI,0,true);sh.lineTo(cx+r,0)}
  sh.lineTo(L/2,0);for(let i=0;i<=24;i++){const x=L/2-L*i/24;sh.lineTo(x,Y(x))}sh.lineTo(-L/2,0);
  const ag=new THREE.ExtrudeGeometry(sh,{depth:.28,bevelEnabled:false,curveSegments:12});ag.translate(0,0,-.14);const am=new THREE.Mesh(ag,S2BM(st));am.castShadow=am.receiveShadow=true;G.add(am);
  /* [Claude] 兩端引道：橋面由橋頭平順降回路面（餘弦坡），車輛沿實際坡面上下橋，不再在橋頭懸空或陡升 */
  [-1,1].forEach(sd=>{const RL=S2CBRL,rs=new THREE.Shape(),h0=Y(L/2);rs.moveTo(L/2,0);for(let i=0;i<=16;i++){const u=i/16;rs.lineTo(L/2+RL*u,h0*(.5+.5*Math.cos(Math.PI*u)))}rs.lineTo(L/2+RL,0);rs.lineTo(L/2,0);const rg=new THREE.ExtrudeGeometry(rs,{depth:.28,bevelEnabled:false});rg.translate(0,0,-.14);if(sd<0)rg.scale(-1,1,1);const rm=new THREE.Mesh(rg,S2BM(st));rm.castShadow=rm.receiveShadow=true;rm.userData.ramp=1;G.add(rm)});
  for(let i=1;i<n;i++){const x=-L/2+sp*i;S2Bbox(G,.06,.09,.3,dk,x,.045,0);[-1,1].forEach(sd=>{const c=new THREE.Mesh(new THREE.ConeGeometry(.045,.07,4),S2BM(dk));c.rotation.x=sd*Math.PI/2;c.rotation.y=Math.PI/4;c.scale.set(.75,1,.75);c.position.set(x,.045,sd*.185);c.castShadow=true;G.add(c)})}
  const seg=12;for(let i=0;i<seg;i++){const x0=-L/2+L*i/seg,x1=x0+L/seg,y0=Y(x0),y1=Y(x1),mx=(x0+x1)/2,my=(y0+y1)/2,ln=Math.hypot(x1-x0,y1-y0),rz=Math.atan2(y1-y0,x1-x0);
   const pv=S2Bbox(G,ln+.004,.012,.24,0x9d8f76,mx,my+.006,0);pv.rotation.z=rz;[-1,1].forEach(sd=>{const pa=S2Bbox(G,ln+.004,.05,.024,st,mx,my+.025,sd*.128);pa.rotation.z=rz})}
  const slots=[];for(let k=0;k<6;k++)slots.push(-L/2+L*(k+.75)/6.5);
  slots.forEach((x,k)=>[-1,1].forEach(sd=>{const y=Y(x)+.05,kind=(k===3&&sd===1)?'nepomuk':(k===1&&sd===-1)?'calvary':'saint';S2Bbox(G,.045,.04,.045,dk,x,y+.02,sd*.128);S2Bsaint(G,x,y+.04,sd*.128,sd>0?Math.PI:0,kind,k)}));
  /* [Claude] 欄杆上的煤氣燈（實景：雕像之間一列燈柱），夜間亮起 */
  {const lx=[];for(let k=0;k<slots.length-1;k++)lx.push((slots[k]+slots[k+1])/2);lx.push(-L/2+L*.3/6.5,L/2-L*.25/6.5);lx.forEach((x,k)=>[k%2?1:-1].forEach(sd=>{const y=Y(x)+.05;S2Bcyl(G,.007,.009,.13,6,0x26352e,x,y+.065,sd*.128);const hd=new THREE.Mesh(new THREE.BoxGeometry(.03,.04,.03),S2LAMP);hd.position.set(x,y+.15,sd*.128);G.add(hd);const ha=new THREE.Mesh(new THREE.SphereGeometry(.048,10,8),S2HALOM);ha.position.copy(hd.position);ha.renderOrder=3;ha.userData.skipAudit=1;ha.raycast=()=>{};G.add(ha);const gl=new THREE.Mesh(new THREE.CircleGeometry(.13,18),S2GLOWM);gl.rotation.x=-Math.PI/2;gl.scale.set(1,.75,1);gl.position.set(x,Y(x)+.014,sd*.03);gl.renderOrder=2;gl.userData.skipAudit=1;gl.raycast=()=>{};G.add(gl)}))}
  // 布倫茨維克騎士柱：立在小城端第二座橋墩外側，柱頂金色騎士持劍
  {const x=-L/2+sp*2,z=-.2;S2Bcyl(G,.018,.022,Y(x)+.12,8,0xa8977a,x,(Y(x)+.12)/2,z);S2Bsaint(G,x,Y(x)+.12,z,0,'knight',0)}
  const T=(x,w,h,d)=>{S2Bbox(G,w,h,d,0xa8977a,x,h/2,0);S2Bbox(G,w+.002,.15,.14,0x3a3129,x,.075+H0,0);const r=new THREE.Mesh(new THREE.ConeGeometry(Math.max(w,d)*.72,.3,4),S2BM(0x3b3e47));r.rotation.y=Math.PI/4;r.position.set(x,h+.15,0);r.castShadow=true;G.add(r);[-1,1].forEach(a=>[-1,1].forEach(b=>{const c=new THREE.Mesh(new THREE.ConeGeometry(.025,.12,4),S2BM(0x3b3e47));c.position.set(x+a*w*.45,h+.06,b*d*.45);G.add(c)}))};
  T(L/2+.1,.22,.62,.3);T(-L/2-.09,.18,.54,.26);S2Bbox(G,.14,.36,.18,0xa8977a,-L/2-.1,.18,.22);
 }else if(id==='b'){// 塞切尼鏈橋：兩座凱旋門式石塔＋鐵鏈懸索＋橋頭石獅
  const stn=0xd9cdb0,stl=0x6d7c72,a=L*.27,top=.62,dy=.22;
  S2Bbox(G,L,.04,.27,stl,0,dy,0);S2Bbox(G,L,.006,.2,0x5b5b5b,0,dy+.023,0);[-1,1].forEach(s=>S2Bbox(G,L,.035,.012,stl,0,dy+.04,s*.13));
  [-a,a].forEach(x=>{const P=new THREE.Group();P.position.x=x;G.add(P);const sh=new THREE.Shape();sh.moveTo(-.22,0);sh.lineTo(-.12,0);sh.lineTo(-.12,.33);sh.absarc(0,.33,.12,Math.PI,0,true);sh.lineTo(.12,0);sh.lineTo(.22,0);sh.lineTo(.22,top);sh.lineTo(-.22,top);sh.lineTo(-.22,0);
   const g=new THREE.ExtrudeGeometry(sh,{depth:.15,bevelEnabled:false,curveSegments:10});g.translate(0,0,-.075);g.rotateY(Math.PI/2);const m=new THREE.Mesh(g,S2BM(stn));m.castShadow=m.receiveShadow=true;P.add(m);S2Bbox(P,.19,.04,.48,0xcabd9e,0,top+.02,0);S2Bbox(P,.2,.1,.5,0xb9ad8e,0,.05,0)});
  [-1,1].forEach(s=>{const z=s*.17,pts=[new THREE.Vector3(-L/2,dy+.03,z),new THREE.Vector3(-a,top,z)];for(let i=1;i<10;i++){const f=i/10,x=-a+2*a*f;pts.push(new THREE.Vector3(x,dy+.07+(top-dy-.07)*Math.pow(2*f-1,2),z))}pts.push(new THREE.Vector3(a,top,z),new THREE.Vector3(L/2,dy+.03,z));
   [[0,2],[1,pts.length-1],[pts.length-2,pts.length]].forEach((r,j)=>S2Btube(G,pts.slice(r[0],r[1]),.012,stl));
   for(let x=-a+.08;x<a-.04;x+=.08){const f=(x+a)/(2*a);S2Brod(G,new THREE.Vector3(x,dy+.02,z),new THREE.Vector3(x,dy+.07+(top-dy-.07)*Math.pow(2*f-1,2),z),.003,stl)}});
  // 鏈橋石獅：橋頭兩端各一對，臥姿、鬃毛、面朝橋外
  [-1,1].forEach(e=>[-1,1].forEach(s=>{const x=e*(L/2+.07),z=s*.21;S2Bbox(G,.16,.1,.1,0xb9ad8e,x,.05,z);S2Blion(G,x,.1,z,e>0?0:Math.PI)}));
  [-1,1].forEach(e=>S2Bbox(G,.12,dy,.34,stn,e*L/2,dy/2,0));
 S2Blamps(G,L*.86,.24,.135,Math.max(4,Math.round(L/.45)));/* 鏈橋 */}else if(id==='k'){// 新橋（Most SNP）：單一傾斜 A 型塔＋塔頂 UFO 飛碟餐廳＋斜張鋼索
  const stl=0x8b9198,dk=0x41474e,dy=.22,x0=-L/2+.06,tp=new THREE.Vector3(x0-.16,1.05,0);
  S2Bbox(G,L,.04,.3,stl,0,dy,0);S2Bbox(G,L,.006,.22,0x575757,0,dy+.023,0);[-1,1].forEach(s=>S2Bbox(G,L,.03,.01,stl,0,dy+.04,s*.145));
  [-1,1].forEach(s=>S2Brod(G,new THREE.Vector3(x0,0,s*.17),tp,.028,dk));
  S2Bcyl(G,.2,.14,.06,24,0x9ea6ad,tp.x,tp.y+.05,0);{const u=S2Bcyl(G,.21,.21,.02,24,0x6ab0d8,tp.x,tp.y+.09,0);u.material=u.material.clone();u.material.emissive=new THREE.Color(0x6ad0ff);u.material.emissiveIntensity=0;S2N.fac.push(u.material)}/* UFO 餐廳夜間藍光環 */const dm=new THREE.Mesh(new THREE.SphereGeometry(.15,20,8,0,Math.PI*2,0,Math.PI/2),S2BM(0xb8bfc6));dm.scale.y=.35;dm.position.set(tp.x,tp.y+.1,0);G.add(dm);
  [-1,1].forEach(s=>{for(let i=1;i<=6;i++){const x=x0+(L-.12)*i/6.3;S2Brod(G,new THREE.Vector3(tp.x,tp.y-.05,s*.02),new THREE.Vector3(x,dy+.02,s*.14),.004,0xd8dde2)}
   for(let i=1;i<=3;i++)S2Brod(G,new THREE.Vector3(tp.x,tp.y-.05,s*.02),new THREE.Vector3(x0-.25-i*.07,.02,s*.12),.004,0xd8dde2)});
  S2Bbox(G,.12,dy,.34,0xa9a49a,L/2,dy/2,0);
 S2Blamps(G,L*.86,.24,.14,Math.max(4,Math.round(L/.45)));/* UFO 橋 */}else if(id==='c'){// 理髮師橋：石墩＋木造橋面與欄杆，橋上立聖約翰・內波穆克像與十字架
  const wd=0x8a6442,wd2=0x6e4c30,sto=0xb8ad94,dy=.2;
  [-1,1].forEach(e=>S2Bbox(G,.14,dy,.3,sto,e*L/2,dy/2,0));[-1,1].forEach(e=>S2Bbox(G,.08,dy,.26,sto,e*L/4,dy/2,0));/* 河道中央留給渡船 */
  S2Bbox(G,L,.03,.24,wd,0,dy+.015,0);[-1,1].forEach(s=>{S2Bbox(G,L,.04,.03,wd2,0,dy-.0215,s*.09);S2Bbox(G,L,.012,.012,wd2,0,dy+.1,s*.115);S2Bbox(G,L,.01,.01,wd2,0,dy+.06,s*.115);for(let x=-L/2;x<=L/2+.001;x+=L/12)S2Bbox(G,.014,.09,.014,wd2,x,dy+.06,s*.115)});
  // 橋中央兩側：聖約翰・內波穆克像（金色五星光環）與耶穌受難十字架
  S2Bbox(G,.06,.09,.06,sto,0,dy+.075,.16);S2Bsaint(G,0,dy+.12,.16,Math.PI,'nepomuk',0);
  S2Bbox(G,.06,.05,.06,sto,0,dy+.055,-.16);S2Bsaint(G,0,dy+.08,-.16,0,'crucifix',0);
 S2Blamps(G,L*.9,.23,.115,Math.max(4,Math.round(L/.4)));/* 理髮師橋 */}else if(id==='v'){// 帝國大橋：混凝土箱梁＋兩座圓墩＋細長燈柱＋紅白紅國旗
  const cc=0xcac5bb,dy=.2;S2Bbox(G,L,.07,.3,cc,0,dy,0);S2Bbox(G,L,.006,.22,0x575757,0,dy+.038,0);[-1,1].forEach(s=>S2Bbox(G,L,.035,.012,0x7c8288,0,dy+.055,s*.145));
  [-1,1].forEach(e=>{S2Bcyl(G,.06,.07,dy,12,cc,e*L*.2,dy/2-.03,0);S2Bbox(G,.12,dy,.34,cc,e*L/2,dy/2,0)});
  for(let i=0;i<5;i++){const x=-L/2+.1+(L-.2)*i/4;[-1,1].forEach(s=>{S2Bcyl(G,.006,.008,.26,5,0x3d4248,x,dy+.16,s*.15);{const hd=new THREE.Mesh(new THREE.BoxGeometry(.05,.012,.02),S2LAMP);hd.position.set(x,dy+.29,s*.135);G.add(hd);const ha=new THREE.Mesh(new THREE.SphereGeometry(.05,10,8),S2HALOM);ha.position.copy(hd.position);ha.renderOrder=3;ha.userData.skipAudit=1;ha.raycast=()=>{};G.add(ha);const gl=new THREE.Mesh(new THREE.CircleGeometry(.2,20),S2GLOWM);gl.rotation.x=-Math.PI/2;gl.position.set(x,dy+.045,s*.06);gl.renderOrder=2;gl.userData.skipAudit=1;gl.raycast=()=>{};G.add(gl)}/* 燈柱夜間點亮 */})}
  [-1,1].forEach(e=>{const x=e*(L/2+.02);S2Bcyl(G,.006,.006,.42,5,0xdddddd,x,.21+dy*.0,.19);[0xc8102e,0xffffff,0xc8102e].forEach((c,j)=>S2Bbox(G,.12,.025,.004,c,x+e*.065,.4-j*.025,.19))});
 }
 return G}
// 在河道上找橋位：靠近市中心、橋身與兩端不壓道路與景點標記
function S2bridgeFind(id,pts,L,roadD,pinD,tgt){/* tgt：有真實位置時，選最接近該位置的河段 */const P=s2resample(pts,.1);let best=null;
 for(const th of [[.95,.62,.5,.42],[.8,.5,.42,.36],[.6,.38,.36,.3],[.42,.22,.36,.3]]){/* 大橋與道路上的小拱橋保持距離，不互相穿插 */for(let i=2;i<P.length-2;i++){const a=P[i-2],b=P[i+2],dx=b[0]-a[0],dz=b[1]-a[1],l=Math.hypot(dx,dz)||1,nx=-dz/l,nz=dx/l,c=P[i];
  if(Math.hypot(c[0],c[1])>5)continue;const ex=L/2+.25,E=[[c[0]+nx*ex,c[1]+nz*ex],[c[0]-nx*ex,c[1]-nz*ex]],Q=[[c[0]+nx*L/4,c[1]+nz*L/4],[c[0]-nx*L/4,c[1]-nz*L/4]];
  if(E.some(e=>Math.hypot(e[0],e[1])>6))continue;if(roadD(c[0],c[1])<th[0]||pinD(c[0],c[1])<th[2])continue;if(E.concat(Q).some(e=>roadD(e[0],e[1])<th[1]||pinD(e[0],e[1])<th[3]))continue;
  const sc=tgt?Math.hypot(c[0]-tgt[0],c[1]-tgt[1]):Math.hypot(c[0],c[1]);if(!best||sc<best.sc)best={x:c[0],z:c[1],ry:Math.atan2(-nz,nx),L,sc,ax:E[0][0],az:E[0][1],bx:E[1][0],bz:E[1][1]}}if(best)break}
 if(best){best.n=S2BRN[id];S2BR[id]=best}return best}
const S2BR2={};/* 第二座地標橋（布達佩斯自由橋） */function S2inBR(id,x,z,pad){if(S2BR2[id]){const B=S2BR2[id],dx=B.bx-B.ax,dz=B.bz-B.az,t=Math.max(0,Math.min(1,((x-B.ax)*dx+(z-B.az)*dz)/(dx*dx+dz*dz||1)));if(Math.hypot(x-B.ax-dx*t,z-B.az-dz*t)<.32+(pad||0))return true}const B=S2BR[id];if(!B)return false;const dx=B.bx-B.ax,dz=B.bz-B.az,t=Math.max(0,Math.min(1,((x-B.ax)*dx+(z-B.az)*dz)/(dx*dx+dz*dz||1)));return Math.hypot(x-B.ax-dx*t,z-B.az-dz*t)<.32+(pad||0)}
/* [Claude] 橋上路燈：沿兩側欄杆交錯立燈柱，燈頭夜間亮起並有光暈、橋面漸層光（各橋共用） */
function S2Blamp(G,x,y,z,h,gy,gr,gx,gz){const bg=h>.3;/* 公園的高燈桿原本不到一個像素寬，鏡頭轉一點就整根忽有忽無；改成和路燈一樣粗 */const p=new THREE.Mesh(new THREE.CylinderGeometry(bg?.0125:.006,bg?.017:.008,h,6),S2BM(0x26352e));p.position.set(x,y+h/2,z);G.add(p);const hd=new THREE.Mesh(new THREE.SphereGeometry(bg?.028:.018,8,6),S2LAMP);hd.position.set(x,y+h+.01,z);G.add(hd);
 const ha=new THREE.Mesh(new THREE.SphereGeometry(.05,10,8),S2HALOM);ha.position.copy(hd.position);ha.renderOrder=3;ha.userData.skipAudit=1;ha.raycast=()=>{};G.add(ha);
 const gl=new THREE.Mesh(new THREE.CircleGeometry(gr||.2,20),S2GLOWM);gl.rotation.x=-Math.PI/2;gl.position.set(gx,gy,gz);gl.renderOrder=2;gl.userData.skipAudit=1;gl.raycast=()=>{};G.add(gl);return hd}
function S2Blamps(G,L,top,hw,n){for(let i=0;i<n;i++){const x=-L/2+L*(i+.5)/n,sd=i%2?1:-1;S2Blamp(G,x,top,sd*hw,.14,top+.006,.2,x,sd*hw*.35)}}
const S2CBRL=.7;/* 查理大橋引道長度 */
function S2bridgePlace(g,id,B){if(!B)return;let G=S2bridgeModel(id,B.L);if(typeof EUbridge==='function'){try{const r=EUbridge(id,G,B.L);if(r)G=r}catch(e){console.warn('[實景模型]',id,e)}}/* 有照實景的橋模型時換上（app.js EUbridge） */G.position.set(B.x,.33,B.z);G.rotation.y=B.ry;g.add(G);return G}
(()=>{const D=window.I18N&&I18N.dict;if(!D)return;Object.assign(D.en||{},{'查理大橋 Karlův most':'Charles Bridge (Karlův most)','塞切尼鏈橋 Széchenyi lánchíd':'Széchenyi Chain Bridge (Széchenyi lánchíd)','新橋（UFO 橋）Most SNP':'UFO Bridge (Most SNP)','理髮師橋 Lazebnický most':"Barber's Bridge (Lazebnický most)",'帝國大橋 Reichsbrücke':'Reichsbrücke (Imperial Bridge)'});
 Object.assign(D.ja||{},{'查理大橋 Karlův most':'カレル橋（Karlův most）','塞切尼鏈橋 Széchenyi lánchíd':'セーチェーニ鎖橋（Széchenyi lánchíd）','新橋（UFO 橋）Most SNP':'UFO橋（Most SNP）','理髮師橋 Lazebnický most':'理髪師の橋（Lazebnický most）','帝國大橋 Reichsbrücke':'ライヒス橋（Reichsbrücke）'})})();

// ---------- 立體道路（比照維也納平台）：柏油 0.26、路緣 0.012、人行道 0.07；路口為柏油圓，人行道在路口前截斷 ----------
// 地圖貼圖不再畫道路（見 data.js 的 cityMap），改由這裡的 InstancedMesh 產生（4 個 draw call／城市）。
// 車輛放大 2 倍後加寬：柏油 0.45（雙向各一線）、人行道 0.10
const S2RD3=true,S2RDS={asphalt:.3,sidewalk:.06,curb:.01};/* 道路收窄：建築才是主角 */
function S2mark(m){m.onBeforeCompile=sh=>{sh.fragmentShader=sh.fragmentShader.replace(/}\s*$/,'gl_FragColor.a=254./255.;\n}')};m.customProgramCacheKey=()=>'s2road';return m}
/* 只留朝上的面：路面、路口、斑馬線很薄，側面平常看不到；側面套用 polygonOffset 後會被拉到最前面，在路口變成跟著鏡頭跳動的黑色細線 */
function S2topOnly(g){const n=g.index?g.toNonIndexed():g,P=n.attributes.position,N=n.attributes.normal,U=n.attributes.uv,a=[],b=[],c=[];for(let i=0;i<P.count;i+=3)if(N.getY(i)>.5)for(let k=i;k<i+3;k++){a.push(P.getX(k),P.getY(k),P.getZ(k));b.push(0,1,0);c.push(U.getX(k),U.getY(k))}const o=new THREE.BufferGeometry();o.setAttribute('position',new THREE.Float32BufferAttribute(a,3));o.setAttribute('normal',new THREE.Float32BufferAttribute(b,3));o.setAttribute('uv',new THREE.Float32BufferAttribute(c,2));return o}
function S2roads3d(g,id){const L=LAY[id];if(!L||!L.E)return;const A=S2RDS.asphalt,SW=S2RDS.sidewalk,CW=S2RDS.curb,JR=A/2+CW+SW,Y=.33;
 L.road={asphalt:A,sidewalk:SW};L.swo=A/2+SW*.55;
 // 路面和斑馬線底板的深度偏移用固定值 -8，不隨斜度放大：原本的 -3 在鏡頭壓低時會蓋過路緣，馬路邊的深色線會忽有忽無。斑馬線條紋維持 -5
 const k=.84,mat=h=>S2mark(new THREE.MeshStandardMaterial({color:new THREE.Color(h).multiplyScalar(k),roughness:.95,polygonOffset:true,polygonOffsetFactor:0,polygonOffsetUnits:-8}));
 const box=new THREE.BoxGeometry(1,1,1),cyl=new THREE.CylinderGeometry(1,1,1,20),n=L.E.length,deg=L.pp.map(()=>0);L.E.forEach(e=>{deg[e[0]]++;deg[e[1]]++});
 const IA=new THREE.InstancedMesh(S2topOnly(box),mat(0x4a4744),n),IS=new THREE.InstancedMesh(box,mat(0xa89f93),4*n),IC=new THREE.InstancedMesh(box,mat(0xd9d4cc),4*n),IJ=new THREE.InstancedMesh(S2topOnly(cyl),IA.material,L.pp.length);
 const D=new THREE.Object3D();let ns=0,nj=0;
 L.E.forEach((e,i)=>{const a=L.pp[e[0]],b=L.pp[e[1]],dx=b[0]-a[0],dz=b[1]-a[1],len=Math.hypot(dx,dz)||1,nx=-dz/len,nz=dx/len,mx=(a[0]+b[0])/2,mz=(a[1]+b[1])/2,ry=-Math.atan2(dz,dx);
  D.rotation.set(0,ry,0);D.position.set(mx,Y+.0055,mz);D.scale.set(len,.011,A);D.updateMatrix();IA.setMatrixAt(i,D.matrix);
  const sl=len-2*JR;if(sl>.02)[-1,1].forEach(s=>{const os=s*(A/2+CW+SW/2),oc=s*(A/2+CW/2);
   /* 過河的路：人行道和路緣停在河岸，不伸進河面和水面互閃 */const K=Math.ceil(sl/.02),R=[];let st=null;for(let k=0;k<=K;k++){const u=-sl/2+sl*k/K,w=k<K&&(S2rvd(id,mx+nx*os+dx/len*u,mz+nz*os+dz/len*u)<.3||/* 兩條路夾角小：尖端伸進另一條路的部分不鋪 */sl/2-Math.abs(u)<.6&&L.E.some((f,j)=>j!==i&&[A/2+.004,A/2+CW+SW].some(o=>segD(mx+nx*s*o+dx/len*u,mz+nz*s*o+dz/len*u,L.pp[f[0]],L.pp[f[1]])<A/2)));if(!w&&st===null)st=u;if((w||k===K)&&st!==null){if(u-st>.03&&R.length<2)R.push([st,u]);st=null}}
   R.forEach(q=>{const c=(q[0]+q[1])/2,l=q[1]-q[0],X=mx+dx/len*c,Z=mz+dz/len*c;D.position.set(X+nx*os,Y+.01,Z+nz*os);D.scale.set(l,.02,SW);D.updateMatrix();IS.setMatrixAt(ns,D.matrix);
   D.position.set(X+nx*oc,Y+.011,Z+nz*oc);D.scale.set(l,.022,CW);D.updateMatrix();IC.setMatrixAt(ns,D.matrix);ns++})})});
 L.pp.forEach((p,i)=>{if(!deg[i])return;D.rotation.set(0,0,0);D.position.set(p[0],Y+.0055,p[1]);D.scale.set(JR,.011,JR);D.updateMatrix();IJ.setMatrixAt(nj++,D.matrix)});
 IS.count=IC.count=ns;IJ.count=nj;[IA,IS,IC,IJ].forEach(m=>{m.receiveShadow=true;m.frustumCulled=false;m.instanceMatrix.needsUpdate=true;g.add(m)})}

// ---------- 效能：合併靜態網格（降低每幀繪圖次數） ----------
// 載入 1.5 秒後比對兩次世界矩陣，沒動過、可見、無貼圖、不透明、不發光的單一材質網格，
// 依「材質種類＋粗糙度＋金屬度＋雙面＋影子設定」分組，把顏色寫進頂點色後合併成一個網格。
// 合併單位：每個景點群組各自合併（篩選類別時仍能整組隱藏），其餘物件以整座城市島為單位。
// 不合併：維也納平台（日夜會改材質顏色）、可點擊的物件與點擊判定框、看板、會動或會切換顯示的物件。
function S2mergeStatic(){if(typeof isl==='undefined'||window.S2NOMERGE)return;
 const snap=new Map(),skipRoots=new Set();
 const VM=new Set();// 維也納平台的共用材質：日夜會改顏色，只和「同一個材質」的網格合併，不轉成頂點色
 if(typeof PFHOST!=='undefined')for(const k in PFHOST){const P=PFHOST[k];if(P&&P.mats)Object.values(P.mats).forEach(m=>m&&m.isMaterial&&VM.add(m));(P&&P.interactives||[]).forEach(e=>e.object&&skipRoots.add(e.object))}
 const hitSet=new Set(typeof hits!=='undefined'?hits:[]),signSet=new Set(typeof signs!=='undefined'?signs:[]);
 const units=[];const roots=isl.slice();sc.children.forEach(c=>{if(c.isGroup&&!roots.includes(c)){let n=0;c.traverse(o=>{if(o.isMesh)n++});if(n>20)roots.push(c)}});// 城市島＋節慶廣場等大型群組
 roots.forEach(g=>{g.updateMatrixWorld(true);units.push(g)});sc.traverse(o=>{if(o.userData&&o.userData.mergeUnit&&!units.includes(o))units.push(o)});/* 天氣收納群組（app.js wxGroup）各自合併，整組隱藏時合併網格一起隱藏 */if(typeof pins!=='undefined')pins.forEach(o=>o.g&&units.push(o.g));const unitSet=new Set(units);
 const ok=o=>{if(!o.isMesh||o.isInstancedMesh||o.isSkinnedMesh||Array.isArray(o.material))return false;const m=o.material;if(!m||m.map||m.transparent||m.visible===false||m.alphaTest||m.onBeforeCompile!==THREE.Material.prototype.onBeforeCompile&&m.customProgramCacheKey!==THREE.Material.prototype.customProgramCacheKey)return false;
  if(!(m.isMeshStandardMaterial||m.isMeshLambertMaterial||m.isMeshBasicMaterial))return false;if(m.emissive&&(m.emissive.r+m.emissive.g+m.emissive.b)>0)return false;if(hitSet.has(o)||signSet.has(o))return false;
  for(let p=o;p;p=p.parent){if(skipRoots.has(p)||p.visible===false||p.userData.interactive||p.userData.euModel||p.userData.noMerge||p.isLOD)return false}/* 照實景模型（LOD）不併：近看、遠看要能切換 */return!!o.geometry&&!!o.geometry.attributes.position};
 roots.forEach(g=>g.traverse(o=>{if(ok(o))snap.set(o,o.matrixWorld.clone())}));
 /* 效能：原本先用沒合併的零件畫前幾張（每張六千八百多次繪製、陰影也多畫一次），1.5 秒後才合併。改成第一張之前先讓島上的東西試走 1.6 秒（只算位置、不畫），看出誰會動，馬上合併。試走時車和人幾乎不移動（見 app.js 的 DT）、用自己的亂數，之後的車流和人流不受影響 */
 {const R=Math.random;let q=20261222;Math.random=()=>{q=q*48271%2147483647;return(q-1)/2147483646};loop.sim=1;try{for(let i=1;i<=8;i++)loop(((loop.l||0)+.2)*1000)}finally{loop.sim=0;Math.random=R}sc.updateMatrixWorld(true)}
 /* 車、行人、單車、旅伴一定會動：正在等紅燈、剛好停著的也不能併進不動的那一塊，否則開走後會留下零件 */
 const MV=new Set();VEHS.forEach(v=>(v.parts||[]).forEach(p=>MV.add(p)));CH.forEach(o=>MV.add(o.Z.g));WK.forEach(w=>{const g=isl[CT.findIndex(c=>c.id===w.id)];if(g)g.children.forEach(c=>{if(c.isGroup&&Math.hypot(c.position.x-w.x,c.position.z-w.z)<.002)MV.add(c)})});const still=(o,m0)=>{if(!o.matrixWorld.equals(m0))return false;for(let p=o.parent;p;p=p.parent)if(MV.has(p))return false;return true};
 (()=>{let before=0,after=0;
  const unitOf=o=>{for(let p=o.parent;p;p=p.parent)if(unitSet.has(p))return p;return null};
  const buckets=new Map();
  // 會動的小物件（行人、車輛、群眾）放到圖層 3：拉遠到全島視角時不畫（見 S2render），城市內照常顯示
  const sv=new THREE.Vector3(),sq=new THREE.Quaternion(),ss=new THREE.Vector3();let far=0;
  snap.forEach((m0,o)=>{if(!o.parent)return;o.updateMatrixWorld(true);if(still(o,m0))return;const gm=o.geometry;if(!gm.boundingSphere)gm.computeBoundingSphere();o.matrixWorld.decompose(sv,sq,ss);if(gm.boundingSphere.radius*Math.max(ss.x,ss.y,ss.z)<.35&&o.layers.mask===1){/* 圖層 31（被實景模型取代、不畫的原網格）不動 */o.layers.set(3);far++}});
  const mark=(o,U,k)=>{for(let q=o.parent;q&&q!==U;q=q.parent)q.userData[k]=1};
  snap.forEach((m0,o)=>{if(!o.parent||!ok(o))return;o.updateMatrixWorld(true);const U=unitOf(o);if(!U)return;if(!still(o,m0)){if(U.userData.mergeUnit){mark(o,U,'s2mv');o.userData.s2=2}return}if(U.userData.mergeUnit){mark(o,U,'s2st');o.userData.s2=1}/* 記下每個網格第一次合併時是靜止（1）還是會動（2），重新合併時照原樣分 */const m=o.material;
   const key=VM.has(m)?U.uuid+'|VM|'+m.uuid+'|'+o.castShadow+'|'+o.receiveShadow:U.uuid+'|'+m.type+'|'+(m.roughness||0)+'|'+(m.metalness||0)+'|'+m.side+'|'+o.castShadow+'|'+o.receiveShadow+'|'+(m.flatShading?1:0)+'|'+(m.polygonOffset?m.polygonOffsetFactor:0);
   (buckets.get(key)||buckets.set(key,{U,m,vm:VM.has(m),list:[]}).get(key)).list.push(o)});
  const r=S2bucketMerge(buckets);before+=r.before;after+=r.after;S2mergeStatic.VM=VM;S2mergeStatic.ok=ok;
  if(typeof rd!=='undefined')rd.shadowMap.needsUpdate=true;S2mergeStatic.stat={before,after,far}})()}
/* 把同一組、同材質參數的網格合併成一個網格（頂點色保留各自顏色）。天氣收納群組會記下合併結果，之後換穿著時可以整組重新合併 */
function S2bucketMerge(buckets){let before=0,after=0;
  const inv=new THREE.Matrix4(),mt=new THREE.Matrix4(),nm=new THREE.Matrix3();
  buckets.forEach(B=>{if(B.list.length<2)return;let n=0;const parts=B.list.map(o=>{const gm=o.geometry.index?o.geometry.toNonIndexed():o.geometry;if(!gm.attributes.normal)gm.computeVertexNormals();n+=gm.attributes.position.count;return{o,gm}});
   const P=new Float32Array(n*3),N=new Float32Array(n*3),C=new Float32Array(n*3);let off=0;B.U.updateMatrixWorld(true);inv.copy(B.U.matrixWorld).invert();const v=new THREE.Vector3(),c=new THREE.Color();
   parts.forEach(({o,gm})=>{mt.multiplyMatrices(inv,o.matrixWorld);nm.getNormalMatrix(mt);const pa=gm.attributes.position,na=gm.attributes.normal;c.copy(o.material.color||c.set(0xffffff));
    for(let i=0;i<pa.count;i++){v.fromBufferAttribute(pa,i).applyMatrix4(mt);P.set([v.x,v.y,v.z],(off+i)*3);v.fromBufferAttribute(na,i).applyMatrix3(nm).normalize();N.set([v.x,v.y,v.z],(off+i)*3);C.set([c.r,c.g,c.b],(off+i)*3)}
    off+=pa.count;if(gm!==o.geometry)gm.dispose()});
   const G2=new THREE.BufferGeometry();G2.setAttribute('position',new THREE.BufferAttribute(P,3));G2.setAttribute('normal',new THREE.BufferAttribute(N,3));if(!B.vm)G2.setAttribute('color',new THREE.BufferAttribute(C,3));G2.computeBoundingSphere();
   let m2=B.m;if(!B.vm){m2=B.m.clone();m2.vertexColors=true;if(m2.color)m2.color.set(0xffffff)}const M2=new THREE.Mesh(G2,m2);M2.castShadow=B.list[0].castShadow;M2.receiveShadow=B.list[0].receiveShadow;M2.name='S2merged';B.U.add(M2);
   B.list.forEach(o=>{o.visible=false;o.userData.s2M2=M2});before+=B.list.length;after++;if(B.U.userData.mergeUnit)(B.U.userData.s2m||(B.U.userData.s2m=[])).push({M2,list:B.list})});
  return{before,after}}
/* 天氣收納群組重新合併：裡面靜止的人換了穿著（撐傘、雨衣、大衣顏色）時，先拆開合併網格、讓穿著重新套用，再整組合併一次。
   會動的人（舞者等）第一次合併時就沒有合併，新加的傘、兜帽跟著他們一起不合併。 */
const S2DIRTY=new Set();
function S2unitOf(o){for(let p=o;p;p=p.parent)if(p.userData&&p.userData.s2m)return p;return null}
function S2remerge(U,rewear){const R=U.userData.s2m;if(!R)return;
  R.forEach(({M2,list})=>{U.remove(M2);M2.geometry.dispose();if(M2.material!==list[0].material&&M2.material.dispose)M2.material.dispose();list.forEach(o=>{o.visible=true;delete o.userData.s2M2})});U.userData.s2m=[];
  if(rewear)rewear(U);/* 讓穿著重新決定每件衣物顯示與否、顏色 */
  const tok=U.userData.s2tok=(U.userData.s2tok||0)+1;const ok=S2mergeStatic.ok;U.updateMatrixWorld(true);const A=[],N=[];
  U.traverse(o=>{if(!o.isMesh||o.name==='S2merged'||!o.visible)return;for(let q=o.parent;q&&q!==U;q=q.parent)if(q.visible===false)return;
   const v=U.visible;U.visible=true;const good=ok(o);U.visible=v;if(!good)return;
   if(o.userData.s2===1)A.push(o);else if(o.userData.s2!==2)N.push({o,m:o.matrixWorld.clone()})});/* 第一次合併時靜止的照樣合併；會動的照樣不合併；之後新加的衣物（傘、兜帽）看 0.6 秒內有沒有動 */
  const go=extra=>{if(tok!==U.userData.s2tok)return;/* 等待期間又重新合併過一次，這次作廢 */if(typeof WXF!=='undefined'&&WXF.has(U)){S2DIRTY.add(U);return}const L=A.concat(extra).filter(o=>o.parent&&o.visible);const VM=S2mergeStatic.VM,buckets=new Map();
   L.forEach(o=>{const m=o.material;const key=VM.has(m)?'VM|'+m.uuid+'|'+o.castShadow+'|'+o.receiveShadow:m.type+'|'+(m.roughness||0)+'|'+(m.metalness||0)+'|'+m.side+'|'+o.castShadow+'|'+o.receiveShadow+'|'+(m.flatShading?1:0)+'|'+(m.polygonOffset?m.polygonOffsetFactor:0);
    (buckets.get(key)||buckets.set(key,{U,m,vm:VM.has(m),list:[]}).get(key)).list.push(o)});
   S2bucketMerge(buckets);if(typeof rd!=='undefined')rd.shadowMap.needsUpdate=true;S2remerge.n=(S2remerge.n||0)+1};
  if(!N.length||(typeof paused!=='undefined'&&paused))go([]);/* 島上動態暫停時看不出誰會動，新加的衣物先不合併 */
  else setTimeout(()=>{go(N.filter(x=>{x.o.updateMatrixWorld(true);if(x.o.matrixWorld.equals(x.m)){x.o.userData.s2=1;return true}x.o.userData.s2=2;return false}).map(x=>x.o))},600)}

// ---------- 各城市實際的大眾運輸車輛（電車、公車、計程車），車頭朝本地 +x，底部 y=0，尺寸與維也納平台車輛同一單位 ----------
const S2VT={},S2VM={};
const S2vmat=(k,o)=>S2VM[k]||(S2VM[k]=new THREE.MeshStandardMaterial(Object.assign({roughness:.55,metalness:.1},o)));
// 側面塗裝：lo 下車身色、hi 上車身色、band 窗帶、stripe 細飾條；doors 門位置（0~1）
function S2vside(k,o){if(S2VT[k])return S2VT[k];const c=document.createElement('canvas');c.width=256;c.height=64;const x=c.getContext('2d',{willReadFrequently:true}),W=256,H=64;
 x.fillStyle=o.hi;x.fillRect(0,0,W,H);x.fillStyle=o.lo;x.fillRect(0,H*o.loY,W,H);
 if(o.stripe){x.fillStyle=o.stripe;x.fillRect(0,H*(o.stY||.62),W,H*(o.stH||.06))}
 x.fillStyle=o.band||'#1c242c';x.fillRect(0,H*o.wY0,W,H*(o.wY1-o.wY0));
 x.fillStyle='rgba(150,190,215,.35)';for(let i=0;i<(o.nw||6);i++){const a=W*(i+.12)/(o.nw||6);x.fillRect(a,H*o.wY0+2,W/(o.nw||6)*.76,H*(o.wY1-o.wY0)*.42)}
 x.strokeStyle=o.frame||'rgba(0,0,0,.55)';x.lineWidth=2;for(let i=1;i<(o.nw||6);i++){const a=W*i/(o.nw||6);x.beginPath();x.moveTo(a,H*o.wY0);x.lineTo(a,H*o.wY1);x.stroke()}
 (o.doors||[]).forEach(d=>{const a=W*d;x.fillStyle=o.door||'#5a6068';x.fillRect(a-11,H*o.wY0,22,H*(1-o.wY0)-3);x.fillStyle='rgba(150,190,215,.55)';x.fillRect(a-9,H*o.wY0+2,8,H*(.9-o.wY0));x.fillRect(a+1,H*o.wY0+2,8,H*(.9-o.wY0));x.fillStyle='#111';x.fillRect(a-.5,H*o.wY0,1,H*(1-o.wY0))});
 if(o.logo){x.fillStyle=o.logoC||'#fff';x.font='bold 11px sans-serif';x.textAlign='center';x.fillText(o.logo,W*(o.logoX||.5),H*(o.logoY||.88))}
 x.fillStyle='rgba(0,0,0,.25)';x.fillRect(0,H-3,W,3);
 const t=new THREE.CanvasTexture(c);t.anisotropy=4;return S2VT[k]=t}
// 車頭：擋風玻璃＋路線／目的地 LED
function S2vfront(k,o){const kk=k+'F';if(S2VT[kk])return S2VT[kk];const c=document.createElement('canvas');c.width=64;c.height=64;const x=c.getContext('2d',{willReadFrequently:true});
 x.fillStyle=o.hi;x.fillRect(0,0,64,64);x.fillStyle=o.lo;x.fillRect(0,64*o.loY,64,64);if(o.mask){x.fillStyle=o.mask;x.fillRect(0,64*(o.wY0-.08),64,64*(o.wY1-o.wY0+.14))}
 x.fillStyle='#1a222a';x.fillRect(5,64*o.wY0,54,64*(o.wY1-o.wY0));x.fillStyle='rgba(160,200,225,.35)';x.fillRect(8,64*o.wY0+2,48,64*(o.wY1-o.wY0)*.4);
 x.fillStyle='#111';x.fillRect(8,64*o.wY0-9,48,8);x.fillStyle='#ffb000';x.font='bold 7px monospace';x.textAlign='center';x.fillText(o.line||'22',18,64*o.wY0-2.5);x.fillText(o.dest||'CENTRUM',40,64*o.wY0-2.5);
 x.fillStyle='#fff6c8';[[9,58],[55,58]].forEach(([a,b])=>{x.beginPath();x.arc(a,b-(1-o.loY)*0,3,0,7);x.fill()});
 const t=new THREE.CanvasTexture(c);return S2VT[kk]=t}
// 車窗夜間點燈：側面貼圖的窗帶另做一張發光貼圖
function S2vwinM(o){const k=o.k+'S';if(S2VM[k])return S2VM[k];const c=document.createElement('canvas');c.width=256;c.height=64;const x=c.getContext('2d',{willReadFrequently:true});x.fillStyle='#000';x.fillRect(0,0,256,64);const nw=o.nw||6;x.fillStyle='#ffe2a0';for(let i=0;i<nw;i++){const a=256*(i+.1)/nw;x.fillRect(a,64*o.wY0+2,256/nw*.8,64*(o.wY1-o.wY0)-4)}(o.doors||[]).forEach(d=>{x.fillStyle='#ffd890';x.fillRect(256*d-9,64*o.wY0+2,18,64*(.9-o.wY0))});const em=new THREE.CanvasTexture(c);
 const m=S2VM[k]=new THREE.MeshStandardMaterial({roughness:.55,metalness:.1,map:S2vside(o.k,o),emissive:new THREE.Color(0xffd890),emissiveMap:em,emissiveIntensity:0});S2N.vfac.push(m);return m}
// 依塗裝建立車體（可分節：電車、雙節公車），長 L 沿 x、寬 W、高 H
function S2vbody(o){const G=new THREE.Group(),n=o.segs||1,gap=.012,sl=(o.L-gap*(n-1))/n,side=S2vside(o.k,o),fr=S2vfront(o.k,o),roof=S2vmat(o.k+'R',{color:o.roof||0xd0d3d6}),hiM=S2vmat(o.k+'H',{color:new THREE.Color(o.hi)}),sm=S2vwinM(o),fm=S2vmat(o.k+'F',{map:fr}),bel=S2vmat('bel',{color:0x2a2a2a,roughness:.9}),wh=S2vmat('wh',{color:0x1e1e1e,roughness:.8});
 const y0=o.y0||.018,secs=[];
 // 每一節車廂是獨立的子群組（原點在該節中心）：行駛時各節沿軌跡分別轉向，轉彎時車身跟著彎
 for(let i=0;i<n;i++){const x=-o.L/2+sl/2+i*(sl+gap),f=i===n-1,b=i===0,S=new THREE.Group();S.position.set(x,0,0);G.add(S);secs.push(S);
  const m=new THREE.Mesh(new THREE.BoxGeometry(sl,o.H,o.W),[f?fm:hiM,b?fm:hiM,roof,hiM,sm,sm]);m.position.set(0,y0+o.H/2,0);m.castShadow=true;S.add(m);
  if(f&&o.nose){const nm=new THREE.Mesh(new THREE.BoxGeometry(o.nose,o.H*.78,o.W*.96),[fm,hiM,roof,hiM,sm,sm]);nm.position.set(sl/2+o.nose/2-.002,y0+o.H*.42,0);S.add(nm)}
  if(b&&o.nose&&o.bi){const nm=new THREE.Mesh(new THREE.BoxGeometry(o.nose,o.H*.78,o.W*.96),[hiM,fm,roof,hiM,sm,sm]);nm.position.set(-sl/2-o.nose/2+.002,y0+o.H*.42,0);S.add(nm)}
  // 兩節之間的黑色伸縮連接（掛在後一節的前端）
  if(i<n-1){const g=new THREE.Mesh(new THREE.BoxGeometry(gap+.01,o.H*.86,o.W*.9),bel);g.position.set(sl/2+gap/2,y0+o.H*.45,0);S.add(g)}
  const wr=o.wr||.016;[-sl*.3,sl*.3].forEach(dx=>{if(o.bus&&!f&&!b&&n>1&&dx<0)return;[-1,1].forEach(s=>{const w=new THREE.Mesh(new THREE.CylinderGeometry(wr,wr,.012,10),wh);w.rotation.x=Math.PI/2;w.position.set(dx,wr*.9,s*(o.W/2-.004));S.add(w)})});
  if(o.rail){const rb=new THREE.Mesh(new THREE.BoxGeometry(sl*.5,.014,o.W*.6),roof);rb.position.set(0,y0+o.H+.007,0);S.add(rb)}
  if(o.bus&&i===0){const ac=new THREE.Mesh(new THREE.BoxGeometry(sl*.35,.016,o.W*.7),roof);ac.position.set(sl*.1,y0+o.H+.008,0);S.add(ac)}}
 const secAt=x=>{let k=Math.floor((x+o.L/2)/(sl+gap));k=Math.max(0,Math.min(n-1,k));return secs[k]};
 if(o.rail){const pm=S2vmat('panto',{color:0x2a2a2a,metalness:.6});const P=new THREE.Group(),px=o.L*(o.pX||.05),S=secAt(px);P.position.set(px-S.position.x,y0+o.H+.016,0);[[-.035,.6],[.035,-.6]].forEach(([dx,a])=>{const r=new THREE.Mesh(new THREE.BoxGeometry(.05,.003,.003),pm);r.rotation.z=a;r.position.set(dx*.4,.014,0);P.add(r)});const sh=new THREE.Mesh(new THREE.BoxGeometry(.008,.003,o.W*.8),pm);sh.position.y=.03;P.add(sh);S.add(P)}
 if(o.trolley){const pm=S2vmat('panto',{color:0x2a2a2a,metalness:.6}),S=secs[n-1];[-.02,.02].forEach(z=>{const r=new THREE.Mesh(new THREE.BoxGeometry(sl*.8,.003,.003),pm);r.rotation.z=.22;r.position.set(-sl*.1,y0+o.H+.05,z);S.add(r)})}
 if(o.taxi){const s=new THREE.Mesh(new THREE.BoxGeometry(.025,.014,.05),S2vmat('taxiS'+o.taxi,{color:o.taxi,emissive:o.taxi,emissiveIntensity:.35}));s.position.set(-.01,y0+o.H+.007,0);secs[n-1].add(s)}
 G.userData.secs=secs;G.userData.sl=sl;G.userData.gap=gap;
 return G}
// 塗裝表（依各城市實際車輛：布拉格 DPP/PID 紅灰、維也納 Wiener Linien 紅白、布達佩斯 BKV 黃電車藍公車、布拉提斯拉瓦 DPB 紅白、CK 區域白藍小巴）
const S2LIV={
 p:{tram:[{k:'p15T',L:.413,W:.088,H:.13,segs:2,rail:1,nose:.03,lo:'#c8102e',hi:'#c9ccd1',loY:.62,wY0:.2,wY1:.6,band:'#20262c',stripe:'#c8102e',stY:.0,stH:.12,doors:[.25,.75],nw:5,roof:0xc0c3c8,line:'22',dest:'BÍLÁ HORA'},
          {k:'pT3',L:.42,W:.088,H:.14,segs:1,rail:1,nose:.012,bi:0,lo:'#c8102e',hi:'#c8102e',loY:.62,wY0:.22,wY1:.56,band:'#262626',stripe:'#efe3c4',stY:.56,stH:.08,doors:[.18,.5,.82],nw:7,roof:0xb0b3b6,line:'23',dest:'KRÁLOVKA',mask:'#efe3c4'}],
    bus:{k:'pBus',L:.368,W:.088,H:.125,bus:1,nose:.008,lo:'#c8102e',hi:'#c9ccd1',loY:.55,wY0:.18,wY1:.55,band:'#1e252b',doors:[.12,.5,.85],nw:6,roof:0xd8dadc,line:'176',dest:'KARLOVO NÁM.'},taxi:0xf2c230},
 v:{tram:[{k:'vFlex',L:.426,W:.088,H:.13,segs:3,rail:1,nose:.03,lo:'#e2001a',hi:'#e2001a',loY:.6,wY0:.2,wY1:.58,band:'#1c2228',stripe:'#ffffff',stY:.58,stH:.05,doors:[.2,.6],nw:5,roof:0xe8e8e8,line:'D',dest:'NUSSDORF'}],
    bus:{k:'vBus',L:.368,W:.088,H:.125,bus:1,nose:.008,lo:'#e2001a',hi:'#f4f4f4',loY:.56,wY0:.2,wY1:.55,band:'#1c2228',doors:[.12,.5,.85],nw:6,roof:0xf0f0f0,line:'13A',dest:'HAUPTBAHNHOF',logo:'WIENER LINIEN',logoY:.86},taxi:0xf2c230},
 b:{tram:[{k:'bCAF',L:.47,W:.088,H:.13,segs:3,rail:1,nose:.03,bi:1,lo:'#f5c400',hi:'#f5c400',loY:.6,wY0:.2,wY1:.58,band:'#1a1f24',doors:[.5],nw:3,roof:0xd8d8d8,line:'4',dest:'SZÉLL K. TÉR',mask:'#222'}],
    bus:{k:'bBus',L:.513,W:.088,H:.125,segs:2,bus:1,nose:.008,lo:'#1f8fd6',hi:'#1f8fd6',loY:.55,wY0:.2,wY1:.56,band:'#162028',doors:[.15,.7],nw:4,roof:0xe8ecf0,line:'7',dest:'BOSNYÁK TÉR',logo:'BKV',logoY:.88},taxi:0xf5c400,taxiBody:0xf5c400},
 k:{tram:[{k:'k29T',L:.4,W:.088,H:.13,segs:3,rail:1,nose:.03,lo:'#d71920',hi:'#f2f2f2',loY:.62,wY0:.2,wY1:.58,band:'#1c2228',stripe:'#d71920',stY:.0,stH:.1,doors:[.25,.75],nw:5,roof:0xe0e0e0,line:'4',dest:'DÚBRAVKA'}],
    bus:{k:'kBus',L:.368,W:.088,H:.125,bus:1,nose:.008,lo:'#d71920',hi:'#f2f2f2',loY:.6,wY0:.2,wY1:.55,band:'#1c2228',doors:[.12,.5,.85],nw:6,roof:0xf0f0f0,line:'93',dest:'HL. STANICA',logo:'DPB',logoY:.88},taxi:0xf2c230},
 c:{tram:[],bus:{k:'cBus',L:.28,W:.085,H:.12,bus:1,nose:.008,lo:'#1f5fa8',hi:'#f4f4f4',loY:.66,wY0:.2,wY1:.55,band:'#1c2228',stripe:'#1f5fa8',stY:.6,stH:.04,doors:[.15,.55],nw:5,roof:0xf0f0f0,line:'3',dest:'NÁDRAŽÍ'},taxi:0xf2c230}
};
function S2vehTram(id,i){const L=S2LIV[id];if(!L||!L.tram.length)return null;const q=L.tram[(i||0)%L.tram.length],g=S2vbody(q);if(g){g.userData.kind='tram';g.userData.lay=q}return g}
/* 電車縮短前的車長、節數：景點排位置時照這個量，免得車一縮短，旁邊的景點和橋跟著移位 */
const S2LAYV={p15T:[.62,3],vFlex:[.6,3],bCAF:[.7,5],k29T:[.6,3]};
function S2layIn(G){const R=[];G.traverse(o=>{const q=o.userData&&o.userData.lay;if(q&&S2LAYV[q.k])R.push(o)});return R.map(o=>{const q=o.userData.lay,n=S2vbody(Object.assign({},q,{L:S2LAYV[q.k][0],segs:S2LAYV[q.k][1]})),pr=o.parent;n.position.copy(o.position);n.rotation.copy(o.rotation);n.scale.copy(o.scale);const i=pr.children.indexOf(o);pr.children[i]=n;n.parent=pr;return()=>{pr.children[i]=o;n.parent=null}})}
function S2vehBus(id){const L=S2LIV[id];const g=L?S2vbody(L.bus):null;if(g)g.userData.kind='bus';return g}
// 計程車：用做好的實車模型（維也納賓士、布達佩斯全黃 Skoda、其他城市 Skoda）＋車頂 TAXI 燈
function S2vehTaxi(id){const L=S2LIV[id]||{},G=new THREE.Group(),C=PF('v').makeCar(0x2a2d33);C.userData.euCar=id==='v'?'t_car_merc':id==='b'?'t_taxi_y':'t_car_skoda';G.add(C);
 const tx=s2tex('taxisign',64,24,(c,w,h)=>{c.fillStyle='#f7c72e';c.fillRect(0,0,w,h);c.fillStyle='#1a1a1a';c.font='bold 19px Arial,sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillText('TAXI',w/2,h/2+1)});
 const m=S2vmat('taxiSg',{color:0xffffff,map:tx,emissive:0xf2c230,emissiveIntensity:.25}),y=S2vmat('taxiSy',{color:0xf2c230,emissive:0xf2c230,emissiveIntensity:.25}),k=S2vmat('taxiSk',{color:0x22252a});
 const b=new THREE.Mesh(new THREE.BoxGeometry(.026,.003,.04),k);b.position.set(-.012,.0665,0);G.add(b);const s=new THREE.Mesh(new THREE.BoxGeometry(.018,.015,.042),[m,m,y,y,y,y]);s.position.set(-.012,.0755,0);G.add(s);return G}

// ---------- 橋面高度：車輛與行人過橋時沿橋面上下（小拱橋與承載道路的查理大橋） ----------
const S2LIFT={};
/* 小拱橋欄杆兩端：離橋頭另一條路的人行道外緣至少 .15，不擋轉彎的人車 */
function S2railTrim(L,q,LB){const l=Math.hypot(q[2],q[3])||1,ux=q[2]/l,uz=q[3]/l,on=(p,t)=>Math.abs((p[0]-q[0])*uz-(p[1]-q[1])*ux)<.02,RW=.36;return[-1,1].map(sd=>[-1,1].map(e=>{let t=LB/2;for(;t>.4;t-=.02){const x=q[0]+ux*t*e+uz*sd*.18,z=q[1]+uz*t*e-ux*sd*.18;if(L.E.every(E=>{const A=L.pp[E[0]],B=L.pp[E[1]];return on(A)&&on(B)||segD(x,z,A,B)>=RW}))break}return t*e}))}
function S2liftAdd(id,o){(S2LIFT[id]||(S2LIFT[id]=[])).push(o)}
// 行人過橋：在橋的範圍內，把人行道偏移（約 0.18）平滑收進橋面寬度 wk 以內，避免走在橋外的河面上
function S2walkClamp(id,x,z){const A=S2LIFT[id];if(!A)return[x,z];for(const b of A){if(!b.wk)continue;const dx=x-b.x,dz=z-b.z,t=dx*b.ux+dz*b.uz,l=dx*b.uz-dz*b.ux,al=Math.abs(l),E=.15;if(Math.abs(t)>b.half+E||al>b.w+E||al<=b.wk)continue;const k=Math.max(0,Math.min(1,(b.half+E-Math.abs(t))/.35)),sh=(Math.sign(l)*b.wk-l)*k;x+=b.uz*sh;z-=b.ux*sh}return[x,z]}
function S2lift(id,x,z){const A=S2LIFT[id];if(!A)return 0;let h=0;for(const b of A){const dx=x-b.x,dz=z-b.z,t=dx*b.ux+dz*b.uz,l=Math.abs(dx*b.uz-dz*b.ux);const E=.12;/* 橋面兩側往外 0.12 平順降到 0，車輪從側邊進出橋面時不會突然跳高 */if(l>b.w+E||Math.abs(t)>b.half)continue;const k=l<=b.w?1:1-(l-b.w)/E;h=Math.max(h,b.f(t)*k*k*(3-2*k))}return h}

// ---------- 路燈：沿街兩側交錯，立在人行道外側；燈頭夜間發光，地面有暖色光暈 ----------
function S2streetLamps(g,id,HS){const L=LAY[id];if(!L||!L.E)return;const po=(L.road?L.road.asphalt/2+(L.road.sidewalk||0):.33)+.065,pts=[],TL=L.tlp||[];
 const sd=(x,z,a,b)=>{const dx=b[0]-a[0],dz=b[1]-a[1],t=Math.max(0,Math.min(1,((x-a[0])*dx+(z-a[1])*dz)/(dx*dx+dz*dz||1)));return Math.hypot(x-a[0]-dx*t,z-a[1]-dz*t)};
 let PT=.85;const R=window.S2LR||(window.S2LR={}),X=k=>{R[id+k]=(R[id+k]||0)+1;return false};const ok=(x,z)=>{if(Math.hypot(x,z)>6.05)return X('rim');for(const e of L.E)if(sd(x,z,L.pp[e[0]],L.pp[e[1]])<po-.01)return X('road');if(S2rvd(id,x,z)<.34)return X('rv');if(typeof S2inBR==='function'&&S2inBR(id,x,z,.08))return X('br');if(typeof vehClear==='function'&&!vehClear(id,x,z,.11))return X('veh');
  for(const h of HS||[]){const dx=x-h.x,dz=z-h.z,c=Math.cos(h.ry),sn=Math.sin(h.ry),lx=dx*c-dz*sn,lz=dx*sn+dz*c;if(Math.abs(lx)<h.w/2+.05&&Math.abs(lz)<h.d/2+.05)return X('hs')}/* 以街屋實際長方形判斷 */if(L.po&&L.prad)for(let j=0;j<L.po.length;j++)if(Math.hypot(L.po[j][0]-x,L.po[j][1]-z)<(L.prad[j]||.5)+.05)return X('poi');
  if(L.pz&&Math.hypot(L.pz.x-x,L.pz.z-z)<(L.pz.R||1.4)+.1)return X('pz');for(const q of TL)if(Math.hypot(q[0]-x,q[1]-z)<.3)return X('tl');for(const q of pts)if(Math.hypot(q.x-x,q.z-z)<PT)return X('pts');return true};
 /* [Claude] 路燈平均分布：沿所有道路兩側細步取候選點（避開路口 .55 內），再以「最遠點取樣」挑選，
    燈與燈（含河岸燈）間距 ≥ D，光圈（半徑 .55）彼此不重疊，整個城市平台均勻分散 */
 const deg={};L.E.forEach(e=>{deg[e[0]]=(deg[e[0]]||0)+1;deg[e[1]]=(deg[e[1]]||0)+1});const NJ=Object.keys(deg).map(k=>L.pp[k]).filter(Boolean),D=window.S2LD||1.4,cand=[];
 PT=0;L.E.forEach(e=>{const A=L.pp[e[0]],B=L.pp[e[1]],len=Math.hypot(B[0]-A[0],B[1]-A[1]);if(len<.5)return;const ux=(B[0]-A[0])/len,uz=(B[1]-A[1])/len;
  for(let s=.15;s<=len-.15;s+=.1)for(const sd2 of [1,-1]){const x=A[0]+ux*s-uz*po*sd2,z=A[1]+uz*s+ux*po*sd2;if(NJ.some(n=>Math.hypot(n[0]-x,n[1]-z)<.55))continue;if(ok(x,z)){const fx=uz*sd2,fz=-ux*sd2;cand.push({x,z,fx,fz,gx:x+fx*.16,gz:z+fz*.16})}}});
 const fixed=(L.rlamps||[]).map(q=>({gx:q.fx||q.x,gz:q.fz||q.z})),md=cand.map(c=>{let m=9;for(const f of fixed)m=Math.min(m,Math.hypot(c.gx-f.gx,c.gz-f.gz));return m});
 if(cand.length){if(!fixed.length){let b=0,bd=9;cand.forEach((c,k)=>{const d=Math.hypot(c.x,c.z);if(d<bd){bd=d;b=k}});md.fill(9);md[b]=99}
  for(;;){let b=-1,bd=-1;for(let k=0;k<cand.length;k++)if(md[k]>bd){bd=md[k];b=k}if(b<0||bd<D)break;const c=cand[b];pts.push(c);for(let k=0;k<cand.length;k++)md[k]=Math.min(md[k],Math.hypot(cand[k].gx-c.gx,cand[k].gz-c.gz));md[b]=-1}}
 if(!pts.length)return;const H=.33;/* 比屋簷低、約旅伴一個半人高 */
 inst(g,new THREE.CylinderGeometry(.0095,.014,H,6),new THREE.MeshStandardMaterial({color:0x2a3530,roughness:.6}),pts.map(l=>({x:l.x,y:.33+H/2,z:l.z,col:0x2a3530})));
 const hm=new THREE.InstancedMesh(new THREE.SphereGeometry(.026,8,6),S2LAMP,pts.length),gm=new THREE.InstancedMesh(new THREE.CircleGeometry(.8,28),S2GLOWM,pts.length),d=new THREE.Object3D();
 pts.forEach((l,i)=>{d.position.set(l.x,.33+H+.01,l.z);d.rotation.set(0,0,0);d.scale.setScalar(.86);d.updateMatrix();hm.setMatrixAt(i,d.matrix);d.scale.set(1,1,1);d.position.set(l.x+l.fx*.16,.362,l.z+l.fz*.16);d.rotation.set(-Math.PI/2,0,0);d.updateMatrix();gm.setMatrixAt(i,d.matrix)});
 {/* 每盞燈亮度、色溫各不相同（.55–1.0；偏暖或偏白） */const cc=new THREE.Color();pts.forEach((l,i)=>{const r=Math.abs(Math.sin((l.x*12.9898+l.z*78.233)*43.7)),b=.55+.45*r,w=Math.abs(Math.sin(l.x*3.1+l.z*7.7));l.br=b;cc.setRGB(b,b*(.9+.1*w),b*(.78+.22*w));gm.setColorAt(i,cc)});gm.instanceColor.needsUpdate=true}
 gm.renderOrder=2;gm.userData.skipAudit=1;gm.raycast=()=>{};g.add(hm);g.add(gm);{const hl=new THREE.InstancedMesh(new THREE.SphereGeometry(.1,10,8),S2HALOM,pts.length);hl.userData.skipAudit=1;hl.raycast=()=>{};const cc2=new THREE.Color();pts.forEach((l,i)=>{d.position.set(l.x,.33+H+.01,l.z);d.rotation.set(0,0,0);const q=.75+.4*(l.br||1);d.scale.set(q,q,q);d.updateMatrix();hl.setMatrixAt(i,d.matrix);const b=l.br||1;cc2.setRGB(b,b,b);hl.setColorAt(i,cc2)});d.scale.set(1,1,1);if(hl.instanceColor)hl.instanceColor.needsUpdate=true;hl.renderOrder=3;g.add(hl)}/* 燈頭光暈 */
 inst(g,new THREE.ConeGeometry(.031,.04,6),new THREE.MeshStandardMaterial({color:0x2a3530}),pts.map(l=>({x:l.x,y:.33+H+.046,z:l.z,col:0x2a3530})));
 L.lamps=pts}
// 車燈：車頭兩盞白燈＋地面光束、車尾紅燈（材質共用，夜間自動亮起）
/* [Claude] 車燈光束：每盞頭燈各一道由窄漸寬的梯形光帶（近亮遠淡、兩側柔邊），不再是一整片長方形 */
const S2BEAMT=(()=>{const c=document.createElement('canvas');c.width=128;c.height=64;const x=c.getContext('2d',{willReadFrequently:true}),d=x.createImageData(128,64);for(let i=0;i<128;i++)for(let j=0;j<64;j++){const u=i/127,v=Math.abs(j/63-.5)*2,a=Math.pow(1-u,1.6)*Math.max(0,1-Math.pow(v,2.2)),k=Math.round(255*a),o=(j*128+i)*4;d.data[o]=d.data[o+1]=d.data[o+2]=k;d.data[o+3]=255}x.putImageData(d,0,0);return new THREE.CanvasTexture(c)})();
S2BEAMM.map=S2BEAMT;S2BEAMM.needsUpdate=true;
function S2beamGeo(L,w0,w1){const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute([0,0,-w0/2, L,0,-w1/2, L,0,w1/2, 0,0,w0/2],3));g.setAttribute('uv',new THREE.Float32BufferAttribute([0,0,1,0,1,1,0,1],2));g.setIndex([0,2,1,0,3,2]);return g}
function S2beams(G,x,y,zs,L,w0,w1){const geo=S2beamGeo(L,w0,w1);zs.forEach(z=>{const b=new THREE.Mesh(geo,S2BEAMM);b.position.set(x,y,z);b.rotation.y=-Math.sign(z)*.06;b.userData.skipAudit=1;b.raycast=()=>{};b.renderOrder=2;G.add(b)})}
function S2vehLights(front,rear,len,wid,hgt,rlen,bk,ls){bk=bk||1;ls=ls||1;/* ls：燈片大小（實景車自己有燈，燈片縮小） *//* bk：光束長寬倍率（公車、電車 ×2） */const hw=wid*.32,y=hgt*(bk>1?.07:.36);/* 公車、電車的燈在擋風玻璃下方 */[-hw,hw].forEach(z=>{const h=new THREE.Mesh(new THREE.BoxGeometry(.01,hgt*.16*ls,wid*.22*ls),S2HEADM);h.position.set(len/2+.004,y,z);front.add(h);const hh=new THREE.Mesh(new THREE.SphereGeometry(wid*.2,8,6),S2HHALO);hh.position.set(len/2+.02,y,z);hh.userData.skipAudit=1;hh.raycast=()=>{};front.add(hh)});
 S2beams(front,len/2,.004,[-hw,hw],Math.max(len*1.25,.26)*bk,wid*.2*bk,wid*.62*bk);/* 兩道車頭燈光束 */
 const r=rear||front,rl=rlen||len;[-hw,hw].forEach(z=>{const t=new THREE.Mesh(new THREE.BoxGeometry(.01,hgt*.14*ls,wid*.2*ls),S2TAILM);t.position.set(-rl/2-.004,y,z);r.add(t);const th=new THREE.Mesh(new THREE.SphereGeometry(wid*.15,8,6),S2THALO);th.position.set(-rl/2-.015,y,z);th.userData.skipAudit=1;th.raycast=()=>{};r.add(th)})}

// ---------- 夜空：月亮（含光暈）與星星，跟著鏡頭，夜間淡入 ----------
const S2SKY={};
function S2skyInit(){if(S2SKY.g||typeof sc==='undefined')return;const G=new THREE.Group();G.renderOrder=-1;S2SKY.g=G;sc.add(G);
 const N=900,pos=new Float32Array(N*3),col=new Float32Array(N*3);for(let i=0;i<N;i++){const u=Math.random(),v=Math.random()*.92+.04,th=u*6.283,ph=Math.acos(1-v),r=420;pos[i*3]=Math.sin(ph)*Math.cos(th)*r;pos[i*3+1]=Math.cos(ph)*r*.9+10;pos[i*3+2]=Math.sin(ph)*Math.sin(th)*r;const w=.75+Math.random()*.25;col[i*3]=w;col[i*3+1]=w;col[i*3+2]=Math.min(1,w+.12)}
 const sg=new THREE.BufferGeometry();sg.setAttribute('position',new THREE.BufferAttribute(pos,3));sg.setAttribute('color',new THREE.BufferAttribute(col,3));
 const sm=new THREE.PointsMaterial({size:2.2,sizeAttenuation:false,vertexColors:true,transparent:true,opacity:0,depthWrite:false,fog:false});S2SKY.sm=sm;const st=new THREE.Points(sg,sm);st.frustumCulled=false;G.add(st);
 const mc=document.createElement('canvas');mc.width=mc.height=128;const x=mc.getContext('2d',{willReadFrequently:true}),gr=x.createRadialGradient(64,64,10,64,64,64);gr.addColorStop(0,'rgba(255,250,225,1)');gr.addColorStop(.22,'rgba(255,248,220,.55)');gr.addColorStop(.5,'rgba(200,215,255,.15)');gr.addColorStop(1,'rgba(200,215,255,0)');x.fillStyle=gr;x.fillRect(0,0,128,128);
 const halo=new THREE.Sprite(new THREE.SpriteMaterial({map:new THREE.CanvasTexture(mc),transparent:true,opacity:0,depthWrite:false,fog:false,blending:THREE.AdditiveBlending}));halo.scale.set(70,70,1);S2SKY.halo=halo;G.add(halo);
 const moon=new THREE.Mesh(new THREE.SphereGeometry(7,24,16),new THREE.MeshBasicMaterial({color:0xfff6dc,transparent:true,opacity:0,fog:false,depthWrite:false}));S2SKY.moon=moon;G.add(moon);
 const cr=new THREE.Mesh(new THREE.CircleGeometry(2.2,16),new THREE.MeshBasicMaterial({color:0xe6dcc0,transparent:true,opacity:0,fog:false,depthWrite:false}));cr.position.set(-1.6,1.4,6.9);moon.add(cr);S2SKY.cr=cr;
 G.traverse(o=>{o.raycast=()=>{};o.userData.skipAudit=1})}
function S2skyUpdate(cam,n){if(!S2SKY.g)S2skyInit();if(!S2SKY.g)return;const G=S2SKY.g;G.visible=n>.02;if(!G.visible)return;G.position.copy(cam.position);
 S2SKY.sm.opacity=n*.95;S2SKY.moon.material.opacity=n;S2SKY.cr.material.opacity=n*.6;S2SKY.halo.material.opacity=n*.85;
 // 月亮固定在畫面右上方的天空（依鏡頭水平方向往右 25°、仰角比視線高 16°）
 const f=new THREE.Vector3();cam.getWorldDirection(f);const yaw=Math.atan2(f.x,f.z)-.42,pit=Math.asin(Math.max(-1,Math.min(1,f.y)))+.29,R=360,p=new THREE.Vector3(Math.sin(yaw)*Math.cos(pit),Math.sin(pit),Math.cos(yaw)*Math.cos(pit)).multiplyScalar(R);S2SKY.moon.position.copy(p);S2SKY.moon.lookAt(cam.position);S2SKY.halo.position.copy(p).multiplyScalar(1.01)}

/* 減少繪製次數：島上 122 組「同形物件一次畫」（樹、燈、窗等）原本不做畫面外剔除，
   每個城市的都會畫，連鏡頭看不到的另外四城也畫。這裡算出每組實際涵蓋範圍，畫面外（多留 2 單位邊界）的那一幀先不畫。
   陰影圖要重畫的那一幀不剔除，陰影照舊完整。 */
const S2FCL={t:0,list:[],fr:new THREE.Frustum(),pm:new THREE.Matrix4(),s:new THREE.Sphere(),m:new THREE.Matrix4(),v:new THREE.Vector3()};
function S2fclPrep(scn){const L=[];scn.traverse(o=>{if(!o.isInstancedMesh||o.frustumCulled||!o.count)return;const g=o.geometry,ck=o._fc;if(ck&&ck.g===g&&ck.n===o.count&&ck.v===o.instanceMatrix.version){if(ck.sp)L.push({o,sp:ck.sp});return}const cc=o._fc={g,n:o.count,v:o.instanceMatrix.version,sp:null};if(!g.boundingSphere)g.computeBoundingSphere();const gs=g.boundingSphere,c=new THREE.Box3();let r=0;const m=S2FCL.m,v=S2FCL.v;
  for(let i=0;i<o.count;i++){o.getMatrixAt(i,m);v.copy(gs.center).applyMatrix4(m);c.expandByPoint(v);r=Math.max(r,gs.radius*m.getMaxScaleOnAxis())}
  if(c.isEmpty())return;const sp=new THREE.Sphere();c.getBoundingSphere(sp);sp.radius+=r;cc.sp=sp;L.push({o,sp})});S2FCL.list=L}
let S2BT=null;const S2render0=S2render;S2render=function(rd,scn,cam){const now=performance.now();if(now-S2FCL.t>2000){S2FCL.t=now;S2fclPrep(scn)}
 const hid=[];if(!rd.shadowMap.needsUpdate){cam.updateMatrixWorld();S2FCL.pm.multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse);S2FCL.fr.setFromProjectionMatrix(S2FCL.pm);{const n=S2FCL.fr.planes[5];n.constant=-n.normal.dot(cam.position)-1.5}/* 近的一面固定用 1.5：這時相機的近裁切面還是上一張的，從高處跳到近處會把眼前的房子、馬路誤當成畫面外 */
  for(const e of S2FCL.list){const o=e.o;if(!o.visible)continue;o.updateMatrixWorld();S2FCL.s.copy(e.sp).applyMatrix4(o.matrixWorld);S2FCL.s.radius+=2;if(!S2FCL.fr.intersectsSphere(S2FCL.s)){o.visible=false;hid.push(o)}}}
 try{if(S2BT)S2BT.on(cam);S2render0(rd,scn,cam)}finally{if(S2BT)S2BT.off();hid.forEach(o=>{o.visible=true})}};
