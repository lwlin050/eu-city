// 中歐旅遊島：照實景建模用的共用工具（three r128 相容，和島上同一版）
// 單位公尺；每個模型原點在底部中央、正面朝 +z。build(G,hi)：hi=true 近看細節版，hi=false 遠景簡化版（三角形不超過島上原模型）。
// 建完呼叫 EU.bake(G) 把同材質的網格合併成一個（繪製次數 = 材質數）。
(function(root){
const EU=root.EU={list:[],_m:{},_t:{}};let T;EU.init=t=>{T=t};
/* 零件記號：零件數＋照順序的頂點數；模型的零件增減或換順序就會變 */
EU.NUDGC={};EU.sig=G=>{let s=7;G.children.forEach(c=>{let v=0;c.traverse(o=>{if(o.isMesh)v+=o.geometry.attributes.position.count});s=(s*31+v+1)%1000003});return G.children.length+'.'+s};
EU.add=o=>{const b=o.build;o._b=b;o.build=(G,hi)=>{EU._lo=!hi;try{b(G,hi);const q=!EU.part&&EU.NUDGS&&EU.NUDGS[o.id],ok=!q||(EU.NUDGC[o.id+(hi?' 近看':' 遠看')]=EU.sig(G)===q[hi?0:1]),n=ok&&EU.NUDGE&&EU.NUDGE[o.id]&&EU.NUDGE[o.id][hi?'h':'l'];if(n)for(const j in n){const c=G.children[j];if(c){c.position.x+=n[j][0];c.position.y+=n[j][1];c.position.z+=n[j][2]}}}finally{EU._lo=false}};EU.list.push(o)};
// 材質（快取）。r: 粗糙度；不使用黑色或深色外框（R13）
EU.M=(col,o={})=>{const k=col+'|'+JSON.stringify(o,(kk,v)=>v&&v.uuid?v.uuid:v);if(EU._m[k])return EU._m[k];const m=new T.MeshStandardMaterial({color:o.map?(o.tint||'#ffffff'):col,roughness:o.r!=null?o.r:.85,metalness:o.m||0,map:o.map||null,side:o.ds?T.DoubleSide:T.FrontSide,transparent:!!o.op,opacity:o.op||1,emissive:o.em||0});m.userData.night=o.night||null;return EU._m[k]=m};
// 畫布貼圖（快取、可重複鋪）
// 遠景版貼圖用 1/4 面積（長寬各半），讓遠景貼圖總量不超過島上舊模型（R15）
EU.tex=(key,w,h,fn)=>{const lo=EU._lo&&w>=32&&h>=32;if(lo)key+='@lo';if(EU._t[key])return EU._t[key];const c=document.createElement('canvas');c.width=lo?w/2:w;c.height=lo?h/2:h;const x=c.getContext('2d',{willReadFrequently:true})/* 小貼圖直接用處理器畫，不佔繪圖晶片，第一張畫面較快 */;if(lo)x.scale(.5,.5);fn(x,w,h);const t=new T.CanvasTexture(c);t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=4;return EU._t[key]=t};
const put=(G,g,mat,x,y,z,ry,rx,rz)=>{const m=new T.Mesh(g,mat);m.position.set(x||0,y||0,z||0);if(ry)m.rotation.y=ry;if(rx)m.rotation.x=rx;if(rz)m.rotation.z=rz;m.castShadow=m.receiveShadow=true;G.add(m);return m};EU.put=put;
// 方塊：y 為底部。tile=[每格寬,每格高] 時，側面 UV 依實際尺寸鋪貼圖（窗戶一格一格），頂底面取貼圖角落的素牆色
EU.box=(G,w,h,d,mat,x,y,z,ry,tile)=>{const g=new T.BoxGeometry(w,h,d);if(tile){const uv=g.attributes.uv,[tw,th]=tile,dims=[[d,h],[d,h],[0,0],[0,0],[w,h],[w,h]];for(let f=0;f<6;f++)for(let i=0;i<4;i++){const j=f*4+i,[fw,fh]=dims[f];if(!fw){uv.setXY(j,.02,.02);continue}uv.setXY(j,uv.getX(j)*fw/tw,uv.getY(j)*fh/th)}}return put(G,g,mat,x,(y||0)+h/2,z,ry)};
EU.cyl=(G,rt,rb,h,n,mat,x,y,z,open)=>put(G,new T.CylinderGeometry(rt,rb,h,n,1,!!open),mat,x,(y||0)+h/2,z);
// 圓柱貼窗：tile 依周長和高度鋪貼圖
EU.cylT=(G,r,h,n,mat,x,y,z,tile)=>{const g=new T.CylinderGeometry(r,r,h,n,1,true),uv=g.attributes.uv;for(let i=0;i<uv.count;i++)uv.setXY(i,uv.getX(i)*2*Math.PI*r/tile[0],uv.getY(i)*h/tile[1]);return put(G,g,mat,x,(y||0)+h/2,z)};
EU.cone=(G,r,h,n,mat,x,y,z,ry)=>put(G,new T.ConeGeometry(r,h,n),mat,x,(y||0)+h/2,z,ry);
// 旋轉體：prof=[[半徑,高],...]（由下往上），y 為底
EU.lathe=(G,prof,n,mat,x,y,z,ry)=>put(G,new T.LatheGeometry(prof.map(p=>new T.Vector2(Math.max(1e-4,p[0]),p[1])),n),mat,x,y||0,z,ry);
// 半球圓頂（可壓扁）
EU.dome=(G,r,mat,x,y,z,sy,n)=>{const m=put(G,new T.SphereGeometry(r,n||20,Math.max(6,(n||20)>>1),0,Math.PI*2,0,Math.PI/2),mat,x,y||0,z);if(sy)m.scale.y=sy;return m};
EU.sphere=(G,r,mat,x,y,z,n)=>put(G,new T.SphereGeometry(r,n||14,Math.max(6,(n||14)>>1)),mat,x,y,z);
// 雙坡屋頂：寬 w（屋脊方向 x）、深 d、高 h；y 為簷口高度
EU.gable=(G,w,d,h,mat,x,y,z,ry)=>{const s=new T.Shape();s.moveTo(-d/2,0);s.lineTo(d/2,0);s.lineTo(0,h);s.closePath();const g=new T.ExtrudeGeometry(s,{depth:w,bevelEnabled:false});g.translate(0,0,-w/2);g.rotateY(Math.PI/2);return put(G,g,mat,x,y,z,ry)};
// 四坡屋頂（hip）：底 w×d、高 h、屋脊長 w-d（w>=d）；mansard 用 top=[頂面寬,頂面深]
EU.hip=(G,w,d,h,mat,x,y,z,ry,top)=>{const tw=top?top[0]:Math.max(0,w-d),td=top?top[1]:0;const p=[[-w/2,0,-d/2],[w/2,0,-d/2],[w/2,0,d/2],[-w/2,0,d/2],[-tw/2,h,-td/2],[tw/2,h,-td/2],[tw/2,h,td/2],[-tw/2,h,td/2]];
 const q=[[0,1,5,4],[1,2,6,5],[2,3,7,6],[3,0,4,7],[4,5,6,7]],pos=[],uv=[];for(const f of q){const [a,b,c,e]=f.map(i=>p[i]);for(const t of [[a,c,b],[a,e,c]])for(const v of t){pos.push(...v);uv.push((v[0]+v[2])*.1,v[1]*.2)}}
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.computeVertexNormals();return put(G,g,mat,x,y,z,ry)};
// 尖塔（多邊形金字塔）
EU.spire=(G,r,h,n,mat,x,y,z,ry)=>EU.cone(G,r,h,n,mat,x,y,z,ry==null?Math.PI/n:ry);
// a→b 的圓柱（桿、索、拉桿）
EU.seg=(G,a,b,r,mat,n)=>{const A=new T.Vector3(...a),B=new T.Vector3(...b),d=B.clone().sub(A),m=put(G,new T.CylinderGeometry(r,r,d.length(),n||6,1,true),mat);m.position.copy(A).add(B).multiplyScalar(.5);m.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),d.normalize());return m};
// 擠出的平面形狀（拱門牆、山牆、輪廓）：pts=[[x,y],...]，holes=[[[x,y],...],...]，深 d，置中於 z
EU.ext=(G,pts,d,mat,x,y,z,ry,holes)=>{const s=new T.Shape(pts.map(p=>new T.Vector2(p[0],p[1])));(holes||[]).forEach(h=>s.holes.push(new T.Path(h.map(p=>new T.Vector2(p[0],p[1])))));const g=new T.ExtrudeGeometry(s,{depth:d,bevelEnabled:false,curveSegments:8});g.translate(0,0,-d/2);if(holes&&holes.length&&!g.index){/* 拱門開到地面時，洞底那一面和台座頂面同高會互相閃：往下藏 5 公分 */const p=g.attributes.position,n=g.attributes.normal;let m=1e9;for(const q of pts)m=Math.min(m,q[1]);for(let i=0;i<p.count;i++)if(n.getY(i)>.99&&Math.abs(p.getY(i)-m)<1e-4)p.setY(i,m-.05)}const uv=g.attributes.uv;for(let i=0;i<uv.count;i++)uv.setXY(i,uv.getX(i)*.1,uv.getY(i)*.1);return put(G,g,mat,x,y,z,ry)};
// 拱的點列（半圓拱開口）：左下 x0、寬 w、柱高 h
EU.arch=(x0,w,h,n=8)=>{const r=w/2,a=[[x0,0],[x0+w,0],[x0+w,h]];for(let i=1;i<n;i++){const t=i/n*Math.PI;a.push([x0+r+r*Math.cos(t),h+r*Math.sin(t)])}a.push([x0,h]);return a.reverse()};
EU.arcade=(W,H,n,ow,oh,base)=>{const hs=[],st=W/n;for(let i=0;i<n;i++)hs.push(EU.arch(-W/2+st*i+(st-ow)/2,ow,oh-ow/2).map(p=>[p[0],p[1]+(base||0)]));return {pts:[[-W/2,0],[W/2,0],[W/2,H],[-W/2,H]],holes:hs}};
// 合併：同材質的網格合成一個（保留陰影設定）
EU.bake=G=>{G.updateMatrixWorld(true);const inv=new T.Matrix4().copy(G.matrixWorld).invert(),by=new Map(),keep=[];
 G.traverse(o=>{if(!o.isMesh||o.userData.keep||o.isInstancedMesh)return;let g=o.geometry.clone();g.applyMatrix4(new T.Matrix4().multiplyMatrices(inv,o.matrixWorld));if(g.index)g=g.toNonIndexed();if(!g.attributes.uv)g.setAttribute('uv',new T.Float32BufferAttribute(new Float32Array(g.attributes.position.count*2),2));if(o.matrixWorld.determinant()<0){const p=g.attributes.position.array;for(let i=0;i<p.length;i+=9)for(let k=0;k<3;k++){const t=p[i+3+k];p[i+3+k]=p[i+6+k];p[i+6+k]=t}g.computeVertexNormals()}
  if(!by.has(o.material))by.set(o.material,[]);by.get(o.material).push(g)});
 const rm=[];G.traverse(o=>{if(o.isMesh&&!o.userData.keep&&!o.isInstancedMesh)rm.push(o)});rm.forEach(o=>o.parent.remove(o));
 by.forEach((gs,mat)=>{let n=0;gs.forEach(g=>n+=g.attributes.position.count);const P=new Float32Array(n*3),N=new Float32Array(n*3),U=new Float32Array(n*2);let o=0;gs.forEach(g=>{P.set(g.attributes.position.array,o*3);N.set(g.attributes.normal.array,o*3);U.set(g.attributes.uv.array,o*2);o+=g.attributes.position.count;g.dispose()});
  const bg=new T.BufferGeometry();bg.setAttribute('position',new T.BufferAttribute(P,3));bg.setAttribute('normal',new T.BufferAttribute(N,3));bg.setAttribute('uv',new T.BufferAttribute(U,2));bg.computeBoundingSphere();const m=new T.Mesh(bg,mat);m.castShadow=m.receiveShadow=true;G.add(m)});return G};
// 統計：三角形、繪製次數、貼圖像素
EU.stats=G=>{let tris=0,calls=0;const tx=new Set();G.traverse(o=>{if(!o.isMesh)return;calls++;const g=o.geometry;tris+=(g.index?g.index.count:g.attributes.position.count)/3*(o.isInstancedMesh?o.count:1);const ms=Array.isArray(o.material)?o.material:[o.material];ms.forEach(m=>{if(m.map&&m.map.image)tx.add(m.map)})});let px=0;tx.forEach(t=>px+=t.image.width*t.image.height);return {tris:Math.round(tris),calls,texPx:px}};
// ===== 共用貼圖 =====
// 立面窗格：wall 牆色、win 玻璃色、fr 窗框/線腳色；arch=半圓拱窗；sill=窗台；一格 = 一個開間一層樓
EU.facade=(key,o)=>EU.tex('fac|'+key,128,128,(x,w,h)=>{x.fillStyle=o.wall;x.fillRect(0,0,w,h);if(o.band){x.fillStyle=o.band;x.fillRect(0,h-10,w,10)}
 const ww=w*(o.ww||.42),wh=h*(o.wh||.52),x0=(w-ww)/2,y0=h*(o.wy||.26);if(o.fr){x.fillStyle=o.fr;x.fillRect(x0-5,y0-6,ww+10,wh+12)}
 x.fillStyle=o.win;if(o.arch){x.beginPath();x.moveTo(x0,y0+wh);x.lineTo(x0,y0+ww/2);x.arc(w/2,y0+ww/2,ww/2,Math.PI,0);x.lineTo(x0+ww,y0+wh);x.closePath();x.fill()}else x.fillRect(x0,y0,ww,wh);
 x.fillStyle=o.mull||'rgba(255,255,255,.55)';x.fillRect(w/2-1.5,y0+(o.arch?ww/2:0),3,wh-(o.arch?ww/2:0));x.fillRect(x0,y0+wh*.42,ww,3);
 if(o.sill){x.fillStyle=o.sill;x.fillRect(x0-6,y0+wh,ww+12,6)}if(o.ped){x.fillStyle=o.ped;x.beginPath();x.moveTo(x0-8,y0-6);x.lineTo(w/2,y0-22);x.lineTo(x0+ww+8,y0-6);x.closePath();x.fill()}});
// 屋瓦紋（陶瓦、石板、銅綠）
EU.tiles=(key,base,line)=>EU.tex('til|'+key,64,64,(x,w,h)=>{x.fillStyle=base;x.fillRect(0,0,w,h);x.strokeStyle=line;x.lineWidth=2;for(let r=0;r<8;r++){x.beginPath();x.moveTo(0,r*8);x.lineTo(w,r*8);x.stroke();for(let c=0;c<4;c++){x.beginPath();x.moveTo(c*16+(r%2)*8,r*8);x.lineTo(c*16+(r%2)*8,r*8+8);x.stroke()}}});
// 石塊紋（砂岩、花崗岩）
EU.stone=(key,base,line)=>EU.tex('stn|'+key,64,64,(x,w,h)=>{x.fillStyle=base;x.fillRect(0,0,w,h);x.strokeStyle=line;x.lineWidth=1.5;for(let r=0;r<4;r++){x.beginPath();x.moveTo(0,r*16);x.lineTo(w,r*16);x.stroke();for(let c=0;c<2;c++){const xx=c*32+(r%2)*16;x.beginPath();x.moveTo(xx,r*16);x.lineTo(xx,r*16+16);x.stroke()}}});
})(typeof window!=='undefined'?window:globalThis);
// ===== 補充小工具 =====
(function(root){const EU=root.EU;const T=()=>root.THREE||EU._T;const _init=EU.init;EU.init=t=>{EU._T=t;_init(t)};
// 圓片（鐘面、窗花）：朝向 +z；rx/ry 旋轉
EU.disc=(G,r,mat,x,y,z,ry,n,uvr)=>{const t=T(),g=new t.CircleGeometry(r,n||24);if(uvr){const uv=g.attributes.uv;for(let i=0;i<uv.count;i++)uv.setXY(i,uvr[0]+uv.getX(i)*uvr[2],uvr[1]+uv.getY(i)*uvr[3])}return EU.put(G,g,mat,x,y,z,ry)};
// 平面（看板、水面）：w×h，朝 +z；flat=true 時平躺
EU.plane=(G,w,h,mat,x,y,z,ry,flat)=>{const t=T(),g=new t.PlaneGeometry(w,h);if(flat)g.rotateX(-Math.PI/2);return EU.put(G,g,mat,x,y,z,ry)};
// 小尖頂（含金球）
EU.pinn=(G,x,y,z,r,h,mat,gold,n)=>{EU.cone(G,r,h,n||4,mat,x,y,z,Math.PI/(n||4));if(gold)EU.sphere(G,r*.28,gold,x,y+h+r*.2,z,6)};
// 人像雕塑（袍身＋頭），h 為總高
EU.figure=(G,x,y,z,h,mat,ry,arm)=>{EU.lathe(G,[[0,0],[h*.13,0],[h*.12,h*.3],[h*.09,h*.62],[h*.11,h*.72],[h*.05,h*.8],[0,h*.82]],6,mat,x,y,z,ry);EU.sphere(G,h*.075,mat,x,y+h*.88,z,6);if(arm){const A=Array.isArray(arm)?arm:[.22,.3,0];EU.seg(G,[x,y+h*.72,z],[x+A[0]*h,y+h*(.72+A[1]),z+(A[2]||0)*h],h*.03,mat,4)}};
// 騎馬像
EU.rider=(G,x,y,z,s,mat,ry)=>{const g=new (T().Group)();EU.box(g,s*.28,s*.32,s*.9,mat,0,s*.55,0);EU.seg(g,[0,s*.8,s*.38],[0,s*1.1,s*.58],s*.1,mat,5);EU.box(g,s*.12,s*.16,s*.26,mat,0,s*1.02,s*.62);for(const [a,b] of [[-.09,-.33],[.09,-.33],[-.09,.33],[.09,.33]])EU.seg(g,[a*s,s*.6,b*s],[a*s,0,b*s+(b>0?.06*s:0)],s*.035,mat,4);EU.figure(g,0,s*.8,0,s*.62,mat);g.position.set(x,y,z);g.rotation.y=ry||0;G.add(g);return g};
// 樹（不規則的幾團樹冠，不是方塊）
EU.tree=(G,x,y,z,h,trunk,leaf,seed)=>{let s=seed||(x*13.1+z*7.7);const rnd=()=>{s=Math.sin(s*12.9898+78.233)*43758.5453;return s-Math.floor(s)};EU.cyl(G,h*.035,h*.05,h*.45,5,trunk,x,y,z);const r=h*.28;for(let i=0;i<4;i++){const a=rnd()*6.28,d=i?r*.55:0;const m=EU.put(G,new (T().IcosahedronGeometry)(r*(i?.72:1),1),leaf,x+Math.cos(a)*d,y+h*.62+(i?rnd()*r*.6:0),z+Math.sin(a)*d);m.scale.y=.85}};
// 簡單樹（遠景版，低面數）
EU.treeLo=(G,x,y,z,h,trunk,leaf)=>{EU.cyl(G,h*.04,h*.05,h*.4,4,trunk,x,y,z);EU.put(G,new (T().IcosahedronGeometry)(h*.3,0),leaf,x,y+h*.62,z)};
// 水面貼圖（柔和波紋，不用黑線）
EU.waterTex=(key,base,hi)=>EU.tex('wat|'+key,128,128,(x,w,h)=>{x.fillStyle=base;x.fillRect(0,0,w,h);x.strokeStyle=hi;x.lineWidth=1.4;x.globalAlpha=.55;for(let i=0;i<26;i++){const yy=(i*37)%h,xx=(i*61)%w;x.beginPath();x.moveTo(xx,yy);x.quadraticCurveTo(xx+8,yy-3,xx+16,yy);x.stroke()}});
// 招牌文字貼圖
EU.signTex=(key,txt,bg,fg,w,h,font)=>EU.tex('sgn|'+key,256,64,(x,W,H)=>{x.fillStyle=bg;x.fillRect(0,0,W,H);x.fillStyle=fg;x.font=(font||'bold '+Math.round(H*.6)+'px sans-serif');x.textAlign='center';x.textBaseline='middle';x.fillText(txt,W/2,H/2+1)});
// 整體抬高（讓水面在 y=0，地面以下的部分露出來）
EU.lift=(G,dy)=>{G.children.forEach(c=>c.position.y+=dy)};
// 平面多邊形（廣場、島、河面）：pts=[[x,z],...]，平躺於 y
EU.flat=(G,pts,mat,y,uvs,holes)=>{const t=T(),s=new t.Shape(pts.map(p=>new t.Vector2(p[0],-p[1])));(holes||[]).forEach(h=>s.holes.push(new t.Path(h.map(p=>new t.Vector2(p[0],-p[1])))));const g=new t.ShapeGeometry(s,6);g.rotateX(-Math.PI/2);const uv=g.attributes.uv;for(let i=0;i<uv.count;i++)uv.setXY(i,uv.getX(i)*(uvs||.02),uv.getY(i)*(uvs||.02));return EU.put(G,g,mat,0,y||0,0)};
// 沿折線的牆（堤岸、橋欄）：pts=[[x,z],...]
EU.wall=(G,pts,h,th,mat,y)=>{for(let i=0;i<pts.length-1;i++){const [a,b]=[pts[i],pts[i+1]],dx=b[0]-a[0],dz=b[1]-a[1],L=Math.hypot(dx,dz);EU.box(G,L+th,h,th,mat,(a[0]+b[0])/2,y||0,(a[1]+b[1])/2,-Math.atan2(dz,dx))}};
})(typeof window!=='undefined'?window:globalThis);
