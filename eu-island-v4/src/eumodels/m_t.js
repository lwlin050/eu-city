// 交通工具：照實車比例建模（公尺）。四城電車各一款、四城巴士各一款、三款歐洲車（只照外形比例，不放品牌標誌）
(function(){const E=EU,M=E.M,PI=Math.PI;const T=()=>E._T;
// ===== 放樣（loft）：沿 z 由後往前的斷面，右半邊 x≥0，由底部中心到頂部中心，左右對稱 =====
// st=[{z,p:[[x,y,dz?],...],g:這站到下一站的種類,c:折線站}]；segT=每段種類；mat(段,種類)→材質；capB/capF(段)→前後端面材質
function loft(G,st,segT,mat,capB,capF){const n=st[0].p.length,by=new Map();
 const bin=m=>{if(!by.has(m))by.set(m,{P:[],I:[],K:new Map()});return by.get(m)};
 const V=(b,k,v)=>{if(k!=null&&b.K.has(k))return b.K.get(k);const i=b.P.length/3;b.P.push(v[0],v[1],v[2]);if(k!=null)b.K.set(k,i);return i};
 const pt=(s,i,sd)=>{const q=st[s].p[i];return [sd*q[0],q[1],st[s].z+(q[2]||0)]};
 for(let g=0;g<st.length-1;g++)for(let i=0;i<n-1;i++){const m=mat(segT[i],st[g].g);if(!m)continue;const b=bin(m);
  for(const sd of [1,-1]){const cr=st[g].cs?st[g].cs(segT[i]):true;const ks=(s,j)=>s+'|'+j+'|'+(st[s].p[j][0]===0?0:sd)+(st[s].c&&cr?(s===g?'a':'b'):'');
   const a=V(b,ks(g,i),pt(g,i,sd)),bb=V(b,ks(g,i+1),pt(g,i+1,sd)),c=V(b,ks(g+1,i+1),pt(g+1,i+1,sd)),d=V(b,ks(g+1,i),pt(g+1,i,sd));
   if(sd>0)b.I.push(a,bb,c,a,c,d);else b.I.push(a,c,bb,a,d,c)}}
 const cap=(s,fn,front)=>{if(!fn)return;for(let i=0;i<n-1;i++){const m=fn(segT[i]);if(!m)continue;const b=bin(m);
  const R0=pt(s,i,1),R1=pt(s,i+1,1),L0=pt(s,i,-1),L1=pt(s,i+1,-1);const a=V(b,null,R0),bb=V(b,null,R1),c=V(b,null,L1),d=V(b,null,L0);
  const t1=front?[a,bb,c]:[a,c,bb],t2=front?[a,c,d]:[a,d,c];if(st[s].p[i+1][0]>0)b.I.push(...t1);if(st[s].p[i][0]>0)b.I.push(...t2)}};
 cap(0,capB,false);cap(st.length-1,capF,true);
 by.forEach((b,m)=>{const t=T(),g=new t.BufferGeometry();g.setAttribute('position',new t.Float32BufferAttribute(b.P,3));g.setAttribute('uv',new t.Float32BufferAttribute(new Float32Array(b.P.length/3*2),2));g.setIndex(b.I);g.computeVertexNormals();E.put(G,g,m,0,0,0)})}
// 車輪：輪胎（軸向 x）＋鋁圈（外側圓片＋5 個凹孔＝五輻輪圈）
function wheel(G,x,y,z,r,w,sd,hi,mt){const t=T();E.put(G,new t.CylinderGeometry(r,r,w,hi?20:6,1,!hi),mt.tire,x,y,z,0,0,PI/2);
 const fx=x+sd*(w/2+.03);E.disc(G,r*.68,mt.rim,fx,y,z,sd*PI/2,hi?20:6);
 if(hi){for(let k=0;k<5;k++){const a=k*2*PI/5+.3;E.disc(G,r*.15,mt.hub,fx+sd*.03,y+Math.cos(a)*r*.4,z+Math.sin(a)*r*.4,sd*PI/2,7)}E.disc(G,r*.13,mt.rim,fx+sd*.06,y,z,sd*PI/2,10)}}
// 立起來的薄板（車燈、格柵、門窗）：xyz 是中心；rx 讓板子跟著斜面傾
const slab=(G,w,h,d,mat,x,y,z,rx)=>E.put(G,new (T().BoxGeometry)(w,h,d),mat,x,y,z,0,rx||0);
// 圓角矩形點列（格柵）
const rrect=(w,h,r,n=3)=>{const a=[];const c=[[w/2-r,h/2-r,0],[-w/2+r,h/2-r,PI/2],[-w/2+r,-h/2+r,PI],[w/2-r,-h/2+r,1.5*PI]];for(const [cx,cy,a0] of c)for(let i=0;i<=n;i++){const t=a0+i/n*PI/2;a.push([cx+r*Math.cos(t),cy+r*Math.sin(t)])}return a};
const Mt=()=>({tire:M('#3c3e42',{r:.92}),rim:M('#cfd3d8',{r:.35,m:.15}),hub:M('#5b5f65',{r:.6,m:.3})});
const und=()=>M('#45484d',{r:.95});

// ===== 汽車 =====
// o: L 全長 W 全寬 H 全高 wb 軸距 fo 前懸；zWs 前擋風玻璃下緣、zRf 車頂前緣、zRr 車頂後緣、zRw 後窗下緣（z 由車中心量，車頭 +z）
// belt 腰線高、yHf 引擎蓋前緣高、deck 行李廂蓋高、lift 掀背（後窗旁有三角窗）
function car(G,hi,o){const {L,W,H,wb,fo}=o,hw=W/2,zF=L/2-fo,zR=zF-wb,ra=.41,yc=.33;
 const body=M(o.col,{r:.35,m:.12}),gl=M('#3a4653',{r:.12,m:.35}),ws=M('#4e5c6a',{r:.1,m:.35}),un=und(),mt=Mt();
 const belt=z=>o.belt+.035*(zF-z)/L;
 const width=z=>{const e=Math.max(0,(Math.abs(z)-(L/2-.7))/.7);return hw*(1-(z>0?.17:.12)*Math.pow(e,2.2))};
 const ybot=z=>{for(const za of [zF,zR]){const d=z-za;if(Math.abs(d)<=ra+1e-3)return yc+Math.sqrt(Math.max(0,ra*ra-d*d))}return z>L/2-.05?.3:z<-L/2+.05?.33:.24};
 // 上半部關鍵斷面：收合（引擎蓋/行李廂，高度 yB）或車頂（車頂高 Hr）；回傳 p3..p7 的 [內縮量, 高]，p7 在中線
 const col=yB=>[[0,yB-.09],[.05,yB],[.09,yB+.012],[.24,yB+.03],[null,yB+.045]];
 const roof=(yB,Hr)=>[[0,yB-.09],[.05,yB],[.19,Hr-.075],[.33,Hr-.012],[null,Hr]];
 const hoodY=t=>o.yHf+(belt(o.zWs)-o.yHf)*Math.pow(1-t,1.25);
 const K=[{z:-L/2,u:col(o.tail-.05),g:'deck'},{z:-L/2+.12,u:col(o.tail),g:'deck',soft:1},{z:o.zRw,u:col(o.deck),g:'rw'},{z:o.zRr,u:roof(belt(o.zRr),H-.025),g:'cab'},{z:(o.zRr+o.zRf)/2,u:roof(belt((o.zRr+o.zRf)/2),H),g:'cab',soft:1},{z:o.zRf,u:roof(belt(o.zRf),H-.03),g:'ws'},{z:o.zWs,u:col(belt(o.zWs)),g:'hood'}];
 for(const t of [.35,.7])K.push({z:o.zWs+(L/2-o.zWs)*t,u:col(hoodY(t)),g:'hood',soft:1});K.push({z:L/2-.16,u:col(o.yHf),g:'hood'});K.push({z:L/2,u:col(o.yHf-.05),g:null});
 const topAt=z=>{let k=0;while(k<K.length-2&&z>K[k+1].z)k++;const A=K[k],B=K[k+1],t=Math.min(1,Math.max(0,(z-A.z)/(B.z-A.z)));return {u:A.u.map((p,i)=>[p[0]==null?null:p[0]+(B.u[i][0]-p[0])*t,p[1]+(B.u[i][1]-p[1])*t]),g:A.g}};
 const prof=z=>{const w=width(z),yb=ybot(z),{u}=topAt(z),yl=Math.max(.47,yb+.07);const pts=[[0,yb+.02],[w-.1,yb],[w-.02,Math.min(yl,u[0][1]-.03)]];for(const [ins,y] of u)pts.push([ins==null?0:w-ins,y]);return hi?pts:[0,1,4,5,7].map(i=>pts[i])};
 // 站位
 const Z=new Set([-L/2,L/2]);K.forEach(k=>{if(hi||!k.soft)Z.add(k.z)});
 const zB=o.zRf+(o.zRr-o.zRf)*.47;if(hi){Z.add(zB-.06);Z.add(zB+.06)}
 for(const za of [zF,zR]){if(hi){for(const d of [-ra-.012,ra+.012])Z.add(za+d);for(let i=0;i<=6;i++)Z.add(za+ra*Math.cos(PI-i*PI/6))}else Z.add(za)}
  const zs=[...Z].sort((a,b)=>a-b);const crease=new Set([o.zRw,o.zRr,o.zRf,o.zWs,zB-.06,zB+.06,L/2-.16]);
 const st=zs.map((z,i)=>{const nz=zs[i+1];let g=nz==null?null:topAt((z+nz)/2).g;if(hi&&z===zB-.06)g='bp';return {z,p:prof(z),g,c:crease.has(z),cs:t=>t=='glass'||t=='pillar'||t=='roof'}});
 const segT=hi?['under','sill','door','belt','glass','pillar','roof']:['under','door','glass','roof'];
 const trim=o.trim?M(o.trim,{r:.3,m:.15}):body;const mat=(s,g)=>s=='under'?un:(s=='belt'&&(g=='cab'||g=='bp'||g=='ws'))?trim:s=='glass'?((g=='cab'||g=='ws'||(g=='rw'&&o.lift))?gl:body):s=='roof'?((g=='ws'||g=='rw')?ws:body):body;
 const capM=s=>s=='under'?un:body;loft(G,st,segT,mat,capM,capM);
 // 車輪
 for(const za of [zF,zR])for(const sd of [1,-1])wheel(G,sd*(hw-.135),yc,za,.33,.225,sd,hi,mt);
 if(!hi)return;
 // ---- 細節（近看版）----
 const zf=L/2,wf=width(zf),zr=-L/2,wr=width(zr),dk=M('#34373c',{r:.55}),chr=M('#dfe3e8',{r:.3,m:.15}),lamp=M('#8a96a2',{r:.15,m:.2}),led=M('#f4f7f8',{r:.2,em:'#8c8c86'}),tl=M('#b3252e',{r:.3,m:.2}),pl=M('#f3f3ef',{r:.6}),eu=M('#2a4a9c',{r:.6});
 // 前保險桿下進氣口、車牌
 const yP=o.grille=='merc'?.35:.37;E.ext(G,rrect(wf*1.2,.11,.05),.05,dk,0,.305,zf+.005);E.box(G,.46,.11,.04,pl,.03,yP,zf+.01);E.box(G,.06,.11,.04,eu,-.23,yP,zf+.01);
 if(o.grille=='skoda'){E.ext(G,[[-.38,-.1],[.38,-.1],[.42,.1],[-.42,.1]],.05,dk,0,.6,zf+.005);for(let i=-5;i<=5;i++)E.box(G,.022,.18,.12,chr,i*.071,.51,zf+.01);
  for(const s of [1,-1])E.ext(G,[[0,0],[wf-.48,.02],[wf-.45,.09],[.02,.095]].map(p=>[s*(.44+p[0]),p[1]]),.05,lamp,0,.58,zf+.005)}
 if(o.grille=='bmw'){for(const s of [1,-1]){E.ext(G,rrect(.29,.22,.06),.05,chr,s*.17,.6,zf+.005);E.ext(G,rrect(.24,.17,.045),.05,dk,s*.17,.6,zf+.035);for(let i=-2;i<=2;i++)E.box(G,.018,.15,.04,chr,s*.17+i*.045,.525,zf+.07);
  E.ext(G,[[0,.03],[wf-.38,-.01],[wf-.35,.08],[.05,.1]].map(p=>[s*(.33+p[0]),p[1]]),.05,lamp,0,.57,zf+.005)}}
 if(o.grille=='merc'){E.ext(G,[[-.45,-.12],[.45,-.12],[.4,.12],[-.4,.12]],.05,chr,0,.6,zf+.005);E.ext(G,[[-.41,-.095],[.41,-.095],[.37,.1],[-.37,.1]],.05,dk,0,.6,zf+.035);for(const y of [.57,.63])E.box(G,.76,.035,.05,chr,0,y,zf+.07);
  for(const s of [1,-1])E.ext(G,[[0,-.02],[wf-.51,.02],[wf-.48,.11],[.02,.09]].map(p=>[s*(.48+p[0]),p[1]]),.05,lamp,0,.58,zf+.005)}
 for(const s of [1,-1]){const x0=o.grille=='bmw'?.36:o.grille=='merc'?.5:.46;E.box(G,wf-x0-.08,.022,.05,led,s*((x0+wf-.06)/2),o.grille=='bmw'?.635:.645,zf+.03)}
 // 後：尾燈（包到側面）、車牌
 const yT=o.tail-.12;for(const s of [1,-1]){E.box(G,Math.min(.42,wr-.3),.1,.05,tl,s*(wr-.04-Math.min(.42,wr-.3)/2),yT,zr-.005);E.box(G,.05,.1,.3,tl,s*(width(zr+.2)+.005),yT,zr+.2)}
 E.box(G,.46,.11,.04,pl,-.03,.58,zr-.01);E.box(G,.06,.11,.04,eu,.23,.58,zr-.01);E.ext(G,rrect(wr*1.6,.09,.03),.05,dk,0,.34,zr-.005);
 // 後照鏡、門把
 for(const s of [1,-1]){const yb=belt(o.zWs-.12);E.box(G,.06,.06,.1,body,s*(hw-.02),yb,o.zWs-.12);E.ext(G,rrect(.2,.12,.03),.11,body,s*(hw+.1),yb+.07,o.zWs-.14,PI/2);
  for(const zz of [zB+.35,zB-.6])E.box(G,.04,.035,.16,chr,s*(width(zz)+.015),belt(zz)-.14,zz)}}

const CARS={
 skoda:{L:4.689,W:1.829,H:1.47,wb:2.686,fo:.88,zWs:1.0,zRf:.14,zRr:-1.12,zRw:-2.08,belt:.97,yHf:.8,deck:1.06,tail:1.0,lift:1,col:'#2c5591',grille:'skoda'},
 bmw:{L:4.709,W:1.827,H:1.442,wb:2.851,fo:.79,zWs:.86,zRf:.02,zRr:-1.0,zRw:-1.58,belt:.96,yHf:.78,deck:1.04,tail:1.0,col:'#eef0f0',grille:'bmw'},
 merc:{L:4.949,W:1.88,H:1.468,wb:2.961,fo:.84,zWs:.93,zRf:.06,zRr:-1.05,zRw:-1.62,belt:.98,yHf:.79,deck:1.06,tail:1.02,col:'#b9bdc2',grille:'merc',trim:'#e3e6ea'}};
const carV=[[.9,.1],[-2.3,.16],{az:.55,el:.1,d:6.5,t:[0,.75,1.2]}];
E.add({id:'t_car_skoda',key:'Skoda 掀背車',city:'t',cat:'car',name:'Škoda Octavia 款掀背車',nameEn:'Škoda Octavia-style liftback',
 real:'捷克街上最常見的車。照第四代 Octavia 的實車比例：全長 4.69 m、寬 1.83 m、高 1.47 m、軸距 2.69 m。掀背式長車尾（後窗一路斜到車尾、旁邊有三角窗），直立的直條格柵，兩側細長頭燈。顏色用常見的藍色金屬漆；不放品牌標誌。',
 views:carV,build(G,hi){car(G,hi,CARS.skoda)}});
E.add({id:'t_car_bmw',key:'BMW 轎車',city:'t',cat:'car',name:'BMW 3 系列款轎車',nameEn:'BMW 3 Series-style sedan',
 real:'照 G20 型 3 系列的比例：全長 4.71 m、寬 1.83 m、高 1.44 m、軸距 2.85 m。長引擎蓋、座艙偏後，三廂式短行李廂；車頭是一對雙腎形格柵，兩側細長頭燈往格柵靠攏。白色車身；不放品牌標誌。',
 views:carV,build(G,hi){car(G,hi,CARS.bmw)}});
E.add({id:'t_car_merc',key:'賓士轎車',city:'t',cat:'car',name:'賓士 E-Class 款轎車',nameEn:'Mercedes E-Class-style sedan',
 real:'照 W213 型 E-Class 的比例：全長 4.95 m、寬 1.88 m、高 1.47 m、軸距 2.94 m。車身最長，車頭是寬的梯形格柵、兩條橫向鍍鉻飾條，頭燈大而往後掠；銀色金屬漆。格柵中間不放星形標誌。',
 views:carV,build(G,hi){car(G,hi,CARS.merc)}});

// ===== 電車與巴士：橫斷面放樣 =====
// lv：側面由下往上的分色高度 [[y, 這高度以上那段的種類]...]，最後一項是車窗上緣；side/front：種類→材質
function prof2(hw,lv,top,hi,yb){const ti=y=>y<1?0:(y-1)*.028;const p=[[0,yb+.02]];if(hi)p.push([hw-.06,yb]);p.push([hw,yb+.12]);const T2=['under'];if(hi)T2.push('edge');
 lv.forEach(([y,t],i)=>{if(i===0&&Math.abs(y-(yb+.12))<.005)return;p.push([hw-ti(y),y]);T2.push(i?lv[i-1][1]:lv[0][1])});
 // 頂部：上緣、車頂邊、車頂
 const last=lv[lv.length-1][1];top.forEach(([ins,y,t])=>{p.push([ins==null?0:hw-ins,y]);T2.push(t||last)});
 return {p,T:T2}}
// 鼻端：t 0→1，x 收窄 taper·t²，越高越往後（擋風玻璃傾斜）
const noseSt=(base,z0,dir,Ln,taper,rk,t,g,y0,sp)=>({z:z0,g,p:base.map(([x,y])=>{y0=y0||1;sp=sp||1.9;const r=y<y0?1-.08*Math.min(1,(y0-y)):Math.max(rk-.06,1-(1-rk)*(y-y0)/sp);return [x*(1-taper*(1-Math.sqrt(Math.max(0,1-t*t)))),y,dir*Ln*t*r]})});
// 一節車廂（或一輛巴士車身）：z0..z1，noseF/noseB 有沒有鼻端；arches：輪拱 [za,...]（巴士用）
function body(G,hi,o,z0,z1,noseB,noseF){const {p,T:segT}=prof2(o.hw,o.lv,o.top,hi,o.yb);const st=[];const nt=hi?[1,.95,.85,.65,.35]:(o.loNose===1?[1]:[1,.75]);
 const mk=(z,g,c)=>({z,g,c,p:archP(p,z,o)});
 if(noseB){const zb=z0+o.LnB;nt.forEach(t=>st.push(noseSt(p,zb,-1,o.LnB,o.taperB||o.taper,o.rakeB||o.rake,t,'nose',o.ry0,o.rsp)));st.push(mk(zb,'body',1))}else st.push(mk(z0,'body',1));
 const zA=noseB?z0+o.LnB:z0,zE=noseF?z1-o.Ln:z1,mid=[];(o.arches||[]).forEach(za=>{if(za<=zA+.05||za>=zE-.05)return;const r=o.ra;const zz=hi?[-r-.012,...[0,1,2,3,4,5,6].map(i=>r*Math.cos(PI-i*PI/6)),r+.012]:[0];zz.forEach(d=>mid.push(mk(za+d,'body')))});
 mid.sort((a,b)=>a.z-b.z);st.push(...mid);
 if(noseF){st.push(mk(zE,'nose',1));nt.slice().reverse().forEach(t=>st.push(noseSt(p,zE,1,o.Ln,o.taper,o.rake,t,'nose',o.ry0,o.rsp)))}else st.push(mk(z1,null,1));
 for(let i=0;i<st.length-1;i++)if(st[i].g==null)st[i].g='body';
 const LM=!hi&&o.loMerge,lm=(m,s)=>(LM&&(s=='R'||s=='RE'))?o.side.R:m;if(LM)o=Object.assign({},o,{front:Object.assign({},o.front,{U:o.front.W})});const bk=o.back||o.front;
 const mat=(s,g)=>s=='under'?und():lm((g=='nose'&&o.noseFront&&o.front[s])?o.front[s]:o.side[s],s);
 const cB=!hi&&o.loNoCap&&!noseB,cF=!hi&&o.loNoCap&&!noseF;
 loft(G,st,segT,mat,cB?null:s=>noseB?(s=='under'?und():lm(bk[s],s)):(s=='under'?und():lm(o.side[s],s)),cF?null:s=>noseF?(s=='under'?und():lm(o.front[s],s)):(s=='under'?und():lm(o.side[s],s)))}
// 輪拱：在輪子那段把車身下緣抬高成圓弧
function archP(p,z,o){if(!o.arches)return p;let yb=null;for(const za of o.arches){const d=z-za;if(Math.abs(d)<=o.ra+1e-3)yb=o.wy+Math.sqrt(Math.max(0,o.ra*o.ra-d*d))}if(yb==null)return p;
 let prev=-1;return p.map(([x,y],i)=>{let ny=i==0?yb+.02:Math.max(y,yb+.04*i);if(ny<=prev)ny=prev+.01;prev=ny;return [x,ny]})}

// 電車：secs=[長度...]（由車尾到車頭），gap 連接處折棚長
function tram(G,hi,o){const tot=o.secs.reduce((a,b)=>a+b,0)+o.gap*(o.secs.length-1);let z=-tot/2;const bel=M(o.bellow||'#7d8186',{r:.9}),eq=M('#a9adb2',{r:.7,m:.2}),rod=M('#80848a',{r:.5,m:.5});
 const lamp=M('#eef2f2',{r:.15,em:'#9a9a90'}),red=M('#b3252e',{r:.3}),dest=M('#f0a13a',{r:.5,em:'#9a5a10'});
 const ywt=o.lv[o.lv.length-1][0],yw=o.lv[o.lv.length-2][0],dg=M('#3f4a55',{r:.12,m:.3});
 o.secs.forEach((Ls,i)=>{const z0=z,z1=z+Ls,nb=i===0&&o.bi!==false,nf=i===o.secs.length-1;
  body(G,hi,o,z0,z1,i===0,nf);
  if(i<o.secs.length-1)E.box(G,o.hw*2-.2,3.0,o.gap+.12,bel,0,.22,z1+o.gap/2);
  if(hi){// 車窗之間的窗柱、車門、車頂設備
   const zA=z0+(i===0?o.LnB+.4:.4),zB=z1-(nf?o.Ln+.4:.4);const doors=(o.doors[i]||[]);for(let zz=zA;zz<=zB;zz+=o.pitch)for(const sd of [1,-1])if((sd>0&&!o.bi)||!doors.some(d=>Math.abs(z0+d-zz)<.75))E.box(G,.07,ywt-yw-.02,.1,o.side.U,sd*(o.hw-.01),yw+.01,zz);
   for(const dz of doors)for(const sd of (o.bi?[1,-1]:[-1])){E.box(G,.06,ywt-.36,1.3,o.doorM||dg,sd*(o.hw+.005),.32,z0+dz);E.box(G,.12,ywt-.45,.05,o.side.U,sd*(o.hw+.01),.34,z0+dz)}
   if(Ls>4)E.box(G,1.5,.3,Math.min(2.6,Ls*.35),eq,0,3.16,(z0+z1)/2+(i===o.panto?-1.6:0));
   if(i===o.panto){const zc=(z0+z1)/2+.8;E.box(G,1.1,.18,1.0,eq,0,3.2,zc);E.seg(G,[0,3.38,zc+.45],[0,4.1,zc-.55],.045,rod);E.seg(G,[0,4.1,zc-.55],[0,4.9,zc+.35],.035,rod);E.seg(G,[-.8,4.92,zc+.35],[.8,4.92,zc+.35],.04,rod)}
   // 車頭燈、尾燈、路線牌（車頭鼻端最前面）
   const ends=[];if(nf)ends.push([1,z1,o.Ln,o.taper]);if(i===0)ends.push([-1,z0,o.LnB,o.taperB||o.taper]);
   for(const [dir,ze,Ln,tp] of ends){const zfr=ze+dir*(-.08*(1-.7)*Ln)*0,wF=o.hw*(1-tp);const front=dir>0||o.bi;
    for(const s of [1,-1])slab(G,.28,.1,.06,front?lamp:red,s*(wF-.32),.72,ze-dir*(.08*.28*Ln));
    if(front){const yd=(ywt+o.top[0][1])/2,r=Math.max(o.rake-.06,1-(1-o.rake)*(yd-1)/1.9),k=Ln*(1-o.rake)/1.9;slab(G,1.1,.2,.06,dest,0,yd,ze-dir*Ln+dir*Ln*r,-dir*Math.atan(k))}}}
  else if(i===o.panto)E.box(G,1.1,.5,1.0,eq,0,3.2,(z0+z1)/2+.8);
  z=z1+o.gap})}

const TOP=[[.1,2.95,'U'],[.33,3.2,'RE'],[.72,3.3,'R'],[null,3.32,'R']];
const gl=()=>M('#2f3943',{r:.12,m:.35}),wsc=()=>M('#4f5d6b',{r:.1,m:.35}),mask=()=>M('#34383d',{r:.4}),dsp=()=>M('#2c3035',{r:.4});
const TR={
 p:()=>{const red=M('#c8102e',{r:.4,m:.15}),sil=M('#c3c7cc',{r:.35,m:.45}),roof=M('#d5d8db',{r:.6});
  return {hw:1.23,yb:.14,lv:[[.26,'A'],[.55,'A2'],[.95,'B'],[1.05,'W'],[2.48,'U']],top:TOP,side:{edge:red,A:red,A2:red,B:sil,W:gl(),U:sil,RE:sil,R:roof},front:{edge:red,A:red,A2:mask(),B:sil,W:wsc(),U:dsp(),RE:red,R:roof},noseFront:1,
   secs:[10.2,10.0,10.2],gap:.5,Ln:1.5,LnB:1.5,taper:.3,rake:.55,pitch:1.55,doors:[[3.2,7.2],[2.5,7.5],[3.0,7.0]],panto:1,bellow:'#8a8e93'}},
 v:()=>{const lg=M('#cfd1d3',{r:.45,m:.2}),dg=M('#4c5055',{r:.6}),red=M('#e2001a',{r:.4,m:.1}),roof=M('#bcbfc2',{r:.6});
  return {hw:1.2,yb:.12,lv:[[.24,'A'],[.6,'B'],[.7,'C'],[1.02,'W'],[2.4,'U']],top:[[.08,2.95,'U'],[.28,3.18,'RE'],[.7,3.28,'R'],[null,3.3,'R']],side:{edge:dg,A:dg,B:lg,C:red,W:gl(),U:lg,RE:dg,R:roof},front:{edge:dg,A:dg,B:lg,C:red,W:wsc(),U:dsp(),RE:lg,R:roof},noseFront:1,
   secs:[7.0,2.0,6.9,2.0,6.9,2.0,7.0],gap:.12,loNoCap:1,Ln:.6,LnB:.6,taper:.14,rake:.86,loNose:1,pitch:1.5,doors:[[3.0,6.0],[],[2.0,5.4],[],[2.0,5.4],[],[1.6,4.6]],panto:2,bellow:'#9a9da1'}},
 k:()=>{const red=M('#e3462b',{r:.4,m:.1}),roof=M('#c9ccd0',{r:.6});
  return {hw:1.23,yb:.14,lv:[[.26,'A'],[1.0,'W'],[2.5,'U']],top:TOP,side:{edge:red,A:red,W:gl(),U:red,RE:red,R:roof},front:{edge:red,A:red,W:wsc(),U:dsp(),RE:red,R:roof},noseFront:1,bi:1,
   secs:[8.6,2.4,7.2,2.4,8.6],gap:.45,Ln:1.3,LnB:1.3,taper:.27,rake:.6,pitch:1.5,doors:[[3.4,6.8],[],[3.6],[],[1.8,5.2]],panto:2,bellow:'#9da0a4',doorM:gl()}},
 b:()=>{const yel=M('#f2bf00',{r:.38,m:.1}),roof=M('#cfd2d5',{r:.6});
  return {hw:1.2,yb:.14,lv:[[.26,'A'],[.52,'A2'],[1.0,'W'],[2.5,'U']],top:[[.1,2.95,'U'],[.33,3.2,'RE'],[.72,3.3,'R'],[null,3.32,'R']],side:{edge:yel,A:yel,A2:yel,W:gl(),U:yel,RE:yel,R:roof},front:{edge:yel,A:yel,A2:mask(),W:wsc(),U:dsp(),RE:yel,R:roof},noseFront:1,bi:1,
   secs:[8.9,6.0,3.0,6.0,8.9],gap:.3,Ln:1.6,LnB:1.6,taper:.32,rake:.48,pitch:1.35,doors:[[3.4,6.9],[3.0],[],[3.0],[2.0,5.5]],panto:2,bellow:'#8c9095'}}};
const tramV=[{az:.6,el:.12,d:26,t:[0,1.7,6]},{az:1.57,el:.03,d:13,t:[0,1.8,12]},{az:.35,el:.07,d:15,t:[0,1.8,13]}];
E.add({id:'t_tram_p',key:'布拉格電車',city:'t',cat:'tram',name:'布拉格 Škoda 15T 電車',nameEn:'Prague Škoda 15T tram',
 real:'布拉格現在的主力低底盤電車：全長 31.4 m、寬 2.46 m、高 3.6 m，三節車身中間是折棚。車身是銀灰色、下緣一圈紅色裙板，車窗整排深色；車頭往前收尖，大片擋風玻璃，下方黑色面罩、車頂邊一道紅色。車頂上有集電弓與空調設備。',
 views:tramV,build(G,hi){tram(G,hi,TR.p())}});
E.add({id:'t_tram_v',key:'維也納電車',city:'t',cat:'tram',name:'維也納 ULF 低底盤電車',nameEn:'Vienna ULF low-floor tram',
 real:'維也納滿街跑的超低底盤電車（ULF，35 m 版）：長車身與短的輪組模組交錯連接，地板離地只有約 20 cm。塗裝是淺灰車身、深灰下緣、車窗下方一道紅帶、整排黑色車窗；車頭平直，擋風玻璃很大、略往後斜。',
 views:tramV,build(G,hi){tram(G,hi,TR.v())}});
E.add({id:'t_tram_k',key:'布拉提斯拉瓦電車',city:'t',cat:'tram',name:'布拉提斯拉瓦 Škoda 30T 電車',nameEn:'Bratislava Škoda 30T tram',
 real:'布拉提斯拉瓦的雙向低底盤電車：全長約 32 m、五節（兩端長車頭、中間長短節交錯）。全車亮紅橘色，整排連續的黑色車窗一直延伸到車門；兩端都是車頭，大片黑框擋風玻璃、車燈在車鼻下方，車頂有集電弓。',
 views:tramV,build(G,hi){tram(G,hi,TR.k())}});
E.add({id:'t_tram_b',key:'布達佩斯電車',city:'t',cat:'tram',name:'布達佩斯 CAF Urbos 電車',nameEn:'Budapest CAF Urbos tram',
 real:'布達佩斯 19 號線等路線的 CAF 五節低底盤電車，全長約 34 m、雙向。黃色車身、大片深色車窗；車頭斜收成尖弧形，大擋風玻璃，下方黑色面板嵌著車燈、上方黑色路線顯示帶，黃色車頂罩包到前面。',
 views:tramV,build(G,hi){tram(G,hi,TR.b())}});

// ===== 巴士 =====
// o.secs：車身段（雙節巴士兩段），每段輪軸 axles（距該段前端）
function bus(G,hi,o){const mt=Mt(),tot=o.secs.reduce((a,s)=>a+s.L,0)+o.gap*(o.secs.length-1);let z=tot/2;const lamp=M('#eef2f2',{r:.15,em:'#9a9a90'}),red=M('#b3252e',{r:.3}),dest=M('#f0a13a',{r:.5,em:'#9a5a10'}),bel=M('#3f4347',{r:.9}),eq=M(o.roofEq||'#d9dbdd',{r:.6});
 o.secs.forEach((s,i)=>{const z1=z,z0=z-s.L,nf=i===0,nb=i===o.secs.length-1;const ax=s.axles.map(a=>z1-a);
  const ob=Object.assign({},o,{arches:hi?ax:null,ra:.6,wy:.48});body(G,hi,ob,z0,z1,nb,nf);
  for(const za of ax)for(const sd of [1,-1]){if(hi)wheel(G,sd*(o.hw-.17),.48,za,.48,.3,sd,hi,mt);else E.disc(G,.48,mt.tire,sd*(o.hw+.04),.48,za,sd*PI/2,8)}
  if(i<o.secs.length-1)E.box(G,o.hw*2-.3,2.7,o.gap+.12,bel,0,.35,z0-o.gap/2);
  if(hi){const yw=o.lv[o.lv.length-2][0],ywt=o.lv[o.lv.length-1][0];
   for(const dz of s.doors){E.box(G,.06,ywt-.38,1.25,o.side.W,-(o.hw+.005),.36,z1-dz);E.box(G,.12,ywt-.36,.05,o.side.L,-(o.hw+.01),.36,z1-dz)}
   for(let zz=z0+.6;zz<z1-.8;zz+=1.45)for(const sd of [1,-1])if(sd>0||!s.doors.some(d=>Math.abs(z1-d-zz)<.75))E.box(G,.07,ywt-yw-.02,.08,o.side.P||o.side.U,sd*(o.hw-.01),yw+.01,zz);
   if(nf){E.box(G,2.0,.32,2.8,eq,0,2.95,z1-3.2);const zf=z1;for(const sd of [1,-1])slab(G,.34,.12,.06,lamp,sd*(o.hw-.36),.72,zf);
    const yd=(ywt+o.top[0][1])/2,k=o.Ln*(1-o.rake)/1.9,r=Math.max(o.rake-.06,1-(1-o.rake)*(yd-1)/1.9);slab(G,1.5,.22,.06,dest,0,yd,z1-o.Ln+o.Ln*r,-Math.atan(k));
    E.box(G,o.hw*1.8,.16,.06,M('#5a5e63',{r:.7}),0,.34,zf)}
   if(nb){for(const sd of [1,-1])slab(G,.14,.4,.06,red,sd*(o.hw-.2),1.0,z0);E.box(G,1.1,.5,1.2,eq,.55,2.95,z0+1.0)}}
  z=z0-o.gap})}
const BTOP=[[.12,2.85,'U'],[.3,3.02,'RE'],[.75,3.08,'R'],[null,3.1,'R']];
const BU=(lower,upper,roof,o2)=>{const o=Object.assign({hw:1.275,yb:.3,lv:[[.42,'L'],[1.12,'W'],[2.45,'U']],top:BTOP,side:{edge:lower,L:lower,W:gl(),U:upper,RE:upper,R:roof,P:upper},front:{edge:lower,L:lower,W:wsc(),U:dsp(),RE:upper,R:roof},noseFront:1,loMerge:1,back:{edge:lower,L:lower,W:gl(),U:upper,RE:upper,R:roof},
 Ln:.55,LnB:.3,taper:.07,taperB:.06,rake:.72,rakeB:.95,loNose:1,gap:.8,secs:[{L:12.1,axles:[2.75,8.65],doors:[1.35,5.6,10.2]}]},o2||{});if(o.extra)for(const k of ['side','front','back'])Object.assign(o[k],o.extra);return o};
const BS={p:()=>{const cr=M('#f1efe8',{r:.45});return BU(M('#c8102e',{r:.4,m:.1}),cr,cr,{lv:[[.42,'L'],[.74,'L2'],[1.12,'W'],[2.45,'U']],extra:{L2:cr}})},
 v:()=>{const wh=M('#f0f0ee',{r:.5});return BU(M('#e2001a',{r:.4,m:.1}),M('#2e3238',{r:.35,m:.2}),wh,{extra:{RE:wh}})},
 k:()=>{const r=M('#dc2a2e',{r:.4,m:.1});return BU(r,r,M('#dcdee1',{r:.6}))},
 b:()=>{const bl=M('#2b8fd9',{r:.4,m:.1});return BU(bl,bl,M('#eef0f1',{r:.6}),{secs:[{L:10.7,axles:[2.75,8.6],doors:[1.35,5.6,9.9]},{L:6.6,axles:[4.4],doors:[2.0]}]})}};
const busV=[[.6,.15],[-2.5,.18],{az:.4,el:.08,d:12,t:[0,1.6,4]}];
E.add({id:'t_bus_p',key:'布拉格巴士',city:'t',cat:'bus',name:'布拉格 12 m 市區巴士',nameEn:'Prague 12 m city bus',
 real:'布拉格市區常見的 12 m 低底盤巴士（Citaro 類車型比例）：全長 12.1 m、寬 2.55 m、高 3.1 m，右側三組雙扇門，圓弧車頭配大擋風玻璃與上方路線顯示。塗裝照布拉格市公車：車身下緣一圈紅色、其餘米白色，整排深色車窗。',
 views:busV,build(G,hi){bus(G,hi,BS.p())}});
E.add({id:'t_bus_v',key:'維也納巴士',city:'t',cat:'bus',name:'維也納 12 m 市區巴士',nameEn:'Vienna 12 m city bus',
 real:'維也納的 12 m 低底盤巴士：比例同歐洲主流市區巴士（長 12.1 m、寬 2.55 m）。塗裝照維也納現行新車：下半紅色、車窗以上整片黑色、白色車頂，右側三組門，大片擋風玻璃。',
 views:busV,build(G,hi){bus(G,hi,BS.v())}});
E.add({id:'t_bus_k',key:'布拉提斯拉瓦巴士',city:'t',cat:'bus',name:'布拉提斯拉瓦 12 m 市區巴士',nameEn:'Bratislava 12 m city bus',
 real:'布拉提斯拉瓦的 12 m 低底盤巴士：全車紅色、深色車窗、淺灰車頂，右側三組門，比例同歐洲主流市區巴士。',
 views:busV,build(G,hi){bus(G,hi,BS.k())}});
E.add({id:'t_bus_b',key:'布達佩斯巴士',city:'t',cat:'bus',name:'布達佩斯 18 m 雙節巴士',nameEn:'Budapest 18 m articulated bus',
 real:'布達佩斯 BKV 的藍色雙節巴士：全長約 18 m，前車身兩軸、後車身一軸，中間是黑色轉盤折棚，右側四組門；全車天藍色、白色車頂。',
 views:busV,build(G,hi){bus(G,hi,BS.b())}});

// ===== RegioJet 城際列車：黃色 Traxx MS3 機車＋3 節黃色 UIC-Z 客車 =====
function rjTrain(G,hi){const Y=M('#f2c200',{r:.38,m:.1}),K=M('#3c3f44',{r:.7}),S=M('#b9bec4',{r:.35,m:.35}),R=M('#c9cdd2',{r:.5,m:.2}),gl=M('#2f3943',{r:.12,m:.35}),ws=M('#4f5d6b',{r:.1,m:.35}),bog=M('#3a3d41',{r:.8}),wh=M('#5b5f65',{r:.5,m:.4}),grl=M('#4a4e53',{r:.6}),lamp=M('#eef2f2',{r:.15,em:'#9a9a90'}),bel=M('#45484c',{r:.9}),rod=M('#80848a',{r:.5,m:.5}),eq=M('#a9adb2',{r:.7,m:.2});
 const loco={hw:1.49,yb:1.0,lv:[[1.12,'K'],[1.36,'Y'],[2.4,'Y2'],[3.3,'S']],top:[[.48,3.88,'S'],[.8,3.98,'R'],[null,4.0,'R']],side:{edge:K,K,Y,Y2:Y,S,R},front:{edge:K,K,Y,Y2:ws,S,R},noseFront:0,
  Ln:1.0,LnB:1.0,taper:.14,rake:.42,ry0:2.3,rsp:1.6,loNose:1};
 const coach={hw:1.41,yb:.95,lv:[[1.07,'K'],[1.28,'Y'],[1.88,'W'],[2.62,'Y2'],[3.5,'S']],top:[[.3,3.82,'R'],[.75,3.98,'R'],[null,4.03,'R']],side:{edge:K,K,Y,W:gl,Y2:Y,S:R,R},front:{edge:K,K,Y,W:Y,Y2:Y,S:R,R},noseFront:0,loNoCap:0};
 const LL=18.9,LC=26.4,gap=.8,tot=LL+3*LC+3*gap;let z=tot/2;
 // 機車（雙司機室）
 const z1=z,z0=z-LL;body(G,hi,loco,z0,z1,true,true);
 const bogie=(zc,hw,wb,r)=>{E.box(G,hw*2-.5,.55,wb+1.6,bog,0,r*.55,zc);if(hi)for(const a of [-wb/2,wb/2])for(const sd of [1,-1])E.put(G,new (T().CylinderGeometry)(r,r,.14,16),wh,sd*(hw-.62),r,zc+a,0,0,PI/2)};
 for(const zc of [z0+5.0,z1-5.0])bogie(zc,1.49,2.6,.62);
 if(hi){// 機車細節：司機室側窗、散熱格柵、緩衝器、頭燈、集電弓、車頂設備
  for(const [ze,dir] of [[z1,1],[z0,-1]]){for(const sd of [1,-1])E.box(G,.06,.75,.9,gl,sd*(1.49-.02),2.45,ze-dir*(1.0+.7));
   for(const sd of [1,-1]){E.put(G,new (T().CylinderGeometry)(.22,.22,.62,12),K,sd*.9,1.05,ze+dir*.12,0,PI/2);slab(G,.3,.12,.08,lamp,sd*.75,1.75,ze-dir*.0)}
   slab(G,.5,.12,.06,lamp,0,3.15,ze-dir*.42,-dir*.9)}
  for(const sd of [1,-1])for(let i=0;i<4;i++)E.box(G,.06,.9,1.1,grl,sd*(1.49-.01),1.9,z0+5.0+i*2.4);
  E.box(G,1.6,.35,6.5,eq,0,3.85,(z0+z1)/2);
  for(const zc of [z0+4.2,z1-4.2]){const d=zc>(z0+z1)/2?1:-1;E.box(G,.9,.18,.8,eq,0,3.95,zc);E.seg(G,[0,4.12,zc],[0,4.7,zc-d*1.1],.045,rod);E.seg(G,[0,4.7,zc-d*1.1],[0,5.25,zc-d*.1],.035,rod);E.seg(G,[-.85,5.27,zc-d*.1],[.85,5.27,zc-d*.1],.04,rod)}}
 else E.box(G,1.4,.4,2,eq,0,3.85,z0+4.2);
 // 3 節客車
 z=z0-gap;for(let c=0;c<3;c++){const c1=z,c0=z-LC;body(G,hi,coach,c0,c1,false,false);for(const zc of [c0+3.7,c1-3.7])bogie(zc,1.41,2.5,.46);
  E.box(G,2.2,2.6,gap+.2,bel,0,1.15,c1+gap/2);
  if(hi){const yw=1.88,ywt=2.62;// 窗間黃色窗柱、兩端車門（門上小窗）
   for(const sd of [1,-1]){for(let zz=c0+3.2;zz<=c1-3.1;zz+=2.05)E.box(G,.08,ywt-yw-.02,.5,Y,sd*(1.41-.005),yw+.01,zz);
    for(const zz of [c0+1.35,c1-1.35]){E.box(G,.08,ywt-yw-.02,1.1,Y,sd*(1.41-.005),yw+.01,zz);E.box(G,.08,.55,.45,gl,sd*1.44,1.98,zz)}}}
  z=c0-gap}}
E.add({id:'t_train_rj',key:'RegioJet 火車',city:'t',cat:'train',name:'RegioJet 城際列車',nameEn:'RegioJet intercity train',
 real:'你們搭的布拉格—維也納—布達佩斯 RegioJet：全車亮黃色。車頭是黃色 Traxx 電力機車（長 18.9 m、寬 3 m），兩端都是司機室，車頂邊是銀灰色斜角、黑色車架與轉向架，車頂有兩組集電弓；後面掛 26.4 m 的黃色客車，一扇一扇深色車窗、銀灰色車頂，車門在兩端。這裡畫機車加 3 節客車；車身不放公司標誌。',
 views:[{az:.55,el:.12,d:40,t:[0,2.2,36]},{az:1.57,el:.03,d:30,t:[0,2.2,10]},{az:.35,el:.06,d:16,t:[0,2.4,48]}],build(G,hi){rjTrain(G,hi)}});

// ===== 四位旅伴：寫實比例的人物（照 Pro 島上的角色設定：髮色、膚色、衣著顏色、帽子），不用卡通角色外形 =====
// ---------- 人物：依天氣換穿著（warm 短袖 ≥18°C、mild 長袖 9–18°C、cold 大衣圍巾 <9°C、snow 下雪或 ≤0°C 加毛帽手套雪靴、rain 雨衣或雨傘） ----------
EU.wearKey=s=>(s.snow||(s.t!=null&&s.t<=0))?'snow':s.rain?'rain':s.t==null?'cold':s.t<9?'cold':s.t<18?'mild':'warm';
EU.WX=['snow','cold','rain','mild','warm'];EU.WXN={snow:'下雪・零下',cold:'冷・晴或陰',rain:'下雨',mild:'涼',warm:'暖'};
const V3=(...a)=>new (T().Vector3)(...a);
const ik=(a,b,l1,l2,pole)=>{const A=V3(...a),B=V3(...b),d=B.clone().sub(A),L=Math.min(d.length(),l1+l2-1e-3),u=d.clone().normalize();const x=(l1*l1-l2*l2+L*L)/(2*L),h=Math.sqrt(Math.max(0,l1*l1-x*x));const p=V3(...pole);p.sub(u.clone().multiplyScalar(p.dot(u))).normalize();const e=A.clone().add(u.multiplyScalar(x)).add(p.multiplyScalar(h));return [e.x,e.y,e.z]};
function person(G,hi,o,wx){const W=Object.assign({},o.base,(o.wear||{})[wx]||{}),H=o.H,R=o.ride;if(R&&!R.legs)riderLegs();
 const sk=M(o.sk,{r:.75}),hr=M(o.hair,{r:.7}),pn=M(W.pants||o.pants,{r:.85}),dark=M('#2a211c',{r:.4}),lip=M('#b9786d',{r:.6});
 const top=W.top||'shirt',heavy=top==='coat'||top==='puff'||top==='rain',co=M(W.topc,{r:top==='puff'?.55:top==='rain'?.32:.9});
 const f=o.g==='f',n=hi?14:6,hipR=f?.165:.16,shR=(f?.17:.19)+(heavy?.02:0),chR=(f?.165:.175)+(heavy?.03:0);
 const yH=.52*H,yK=.285*H,yA=.055*H,yS=.815*H,yN=.84*H,yB=.15*H;
 // 上半身群組：站立時不動；騎車時以臀部為軸往前傾
 const lean=R?R.lean:0,piv=R?R.hip:[0,yH,0],Up=new (T().Group)();Up.position.set(...piv);Up.rotation.x=lean;G.add(Up);const In=new (T().Group)();In.position.y=-yH;Up.add(In);
 const toW=p=>{const y=p[1]-yH,z=p[2],c=Math.cos(lean),s=Math.sin(lean);return [p[0]+piv[0],piv[1]+y*c-z*s,piv[2]+y*s+z*c]};
 const toL=p=>{const y=p[1]-piv[1],z=p[2]-piv[2],c=Math.cos(lean),s=Math.sin(lean);return [p[0]-piv[0],y*c+z*s+yH,-y*s+z*c]};
 // 腿與鞋
 const foot=W.foot||'shoe',ft=M(W.footc||'#4a3a2e',{r:foot==='sneaker'?.7:.55});
 const legs=R?R.legs.map(l=>l):[[1,.04],[-1,-.03]].map(([sd,dz])=>{const x=sd*.085;return [[x,yH,0],[x*.95,yK,dz*.6],[x*.92,yA,dz]]});
 for(const [hp,kn,an] of legs){const isB=foot==='boot',fr=(yB-yA)/(yK-yA),bt=[an[0]+(kn[0]-an[0])*fr,an[1]+(kn[1]-an[1])*fr,an[2]+(kn[2]-an[2])*fr];
  E.seg(G,hp,kn,.072,pn,n);E.seg(G,kn,isB?bt:an,.058,pn,n);if(hi)E.sphere(G,.06,pn,...kn,8);const y0=an[1]-yA,fx=an[0],fz=an[2];
  if(isB){E.seg(G,[bt[0],bt[1]+.02,bt[2]],[fx,y0+.04,fz],.062,ft,n);E.box(G,.11,.07,.27,ft,fx,y0+.012,fz+.045);if(hi){E.sphere(G,.055,ft,fx,y0+.045,fz+.155,8).scale.set(1,.85,1);E.box(G,.12,.025,.28,dark,fx,y0,fz+.045)}
   if(hi&&W.fur)E.put(G,new (T().TorusGeometry)(.064,.018,6,12),M(W.fur,{r:1}),bt[0],bt[1]+.02,bt[2],0,PI/2)}
  else{E.box(G,.1,.065,.25,ft,fx,y0+(foot==='sneaker'?.022:.01),fz+.04);if(hi)E.sphere(G,.05,ft,fx,y0+.04,fz+.15,8);E.box(G,.106,foot==='sneaker'?.024:.012,.26,foot==='sneaker'?M('#f3f1ec',{r:.7}):dark,fx,y0,fz+.04)}}
 // 臀部（褲）
 {const L1=E.lathe(In,[[.001,yH-.04],[hipR*.9,yH-.04],[hipR,yH+.02],[(f?.13:.145)+.01,.6*H]],n,pn,0,0,0);L1.scale.z=.68}
 // 上衣／外套
 const yHem=heavy?(W.len||.36)*H:.575*H,prof=[];
 if(top==='puff'){prof.push([.001,yHem],[.2,yHem]);const st=.058;for(let y=yHem+.025;y<.76*H;y+=st){const t=(y-yHem)/(.76*H-yHem),r=(t<.45?.2-.04*t/.45:.16+(chR+.015-.16)*(t-.45)/.55)+.012;prof.push([r,y],[r-.014,y+st*.5])}}
 else if(heavy)prof.push([.001,yHem],[top==='rain'?.19:.205,yHem],[top==='rain'?.185:.2,yHem+.04],[hipR+.03,yH],[f?.155:.165,.6*H],[chR,.71*H]);
 else prof.push([(f?.13:.145)+.025,yHem],[(f?.13:.145)+.02,.62*H],[chR,.71*H]);
 prof.push([shR+.005,.78*H],[shR*.82,yS],[heavy?.085:.06,yN-.03],[.055,yN-.015],[.001,yN-.01]);
 {const C=E.lathe(In,prof,n,co,0,0,0);C.scale.z=heavy?.68:.62}
 const zs=heavy?.68:.62,rAt=y=>{for(let i=1;i<prof.length;i++){const a=prof[i-1],b=prof[i];if(y>=a[1]&&y<=b[1])return a[0]+(b[0]-a[0])*(y-a[1])/(b[1]-a[1])}return .15};
 const zF=(y,d,x)=>{const r=rAt(y);return zs*Math.sqrt(Math.max(1e-4,r*r-(x||0)*(x||0)))+(d===undefined?.006:d)};
 const strip=(P,a,b,w,t,mat)=>{const A=V3(...a),B=V3(...b),d=B.clone().sub(A),m=E.put(P,new (T().BoxGeometry)(w,d.length(),t),mat);m.position.copy(A).add(B).multiplyScalar(.5);m.quaternion.setFromUnitVectors(V3(0,1,0),d.normalize());return m};
 if(hi&&heavy){const zp=prof.filter(p=>p[1]>yHem+.01&&p[1]<.77*H);for(let i=1;i<zp.length;i++)E.seg(In,[0,zp[i-1][1],zp[i-1][0]*zs+.002],[0,zp[i][1],zp[i][0]*zs+.002],.006,dark,4);
  if(top==='coat')for(const y of [.47,.55,.63,.71])E.sphere(In,.011,dark,.035,y*H,zF(y*H,.004,.035),6);
  if(!R)for(const sd of [1,-1])E.box(In,.1,.02,.014,co,sd*.1,(top==='puff'?yHem+.04:.46*H),zF(top==='puff'?yHem+.05:.46*H,.004,.1))}
 // 手臂：長袖／短袖／外套袖，手套或手
 const gl=W.glove?M(W.glove,{r:.8}):sk,ua=.17*H,fa=.155*H;
 const arm=(sd,el,wr)=>{const s0=[sd*(shR-.025),yS-.03,0],rU=heavy?.056:.047,rL=heavy?.05:.04;
  if(top==='tee'){const m=[s0[0]+(el[0]-s0[0])*.45,s0[1]+(el[1]-s0[1])*.45,s0[2]+(el[2]-s0[2])*.45];E.seg(In,s0,m,.052,co,n);E.seg(In,m,el,.04,sk,n);E.seg(In,el,wr,.035,sk,n);if(hi)E.sphere(In,.04,sk,...el,8)}
  else{E.seg(In,s0,el,rU,co,n);E.seg(In,el,wr,rL,co,n);if(hi)E.sphere(In,rU-.001,co,...el,8)}
  if(hi)E.sphere(In,rU+.002,co,...s0,8);const d=V3(...wr).sub(V3(...el)).normalize(),hd=E.sphere(In,W.glove?.046:.042,gl,wr[0]+d.x*.05,wr[1]+d.y*.05,wr[2]+d.z*.05,hi?10:5);hd.scale.set(.75,1.2,.95);hd.quaternion.setFromUnitVectors(V3(0,1,0),d.negate())};
 const pose=Object.assign({},o.pose,W.pose);
 if(R){for(const sd of [1,-1]){const s0=[sd*(shR-.025),yS-.03,0],g=toL(R.grips[sd>0?0:1]);const w=[g[0],g[1],g[2]];const d=V3(...w).sub(V3(...s0)),dl=d.length(),wr=dl>ua+fa?[s0[0]+d.x*(ua+fa)/dl,s0[1]+d.y*(ua+fa)/dl,s0[2]+d.z*(ua+fa)/dl]:w;arm(sd,ik(s0,wr,ua,fa,[sd*.6,-1,-.4]),wr)}}
 else{arm(1,pose.r1||[shR+.04,.62*H,.02],pose.r2||[shR+.045,.475*H,.06]);arm(-1,pose.l1||[-(shR+.04),.62*H,.02],pose.l2||[-(shR+.045),.475*H,.06])}
 // 圍巾：繞頸一圈＋前面垂下兩條
 if(W.scarf){const sc=M(W.scarf,{r:.95}),ring=E.put(In,new (T().TorusGeometry)(.072,.036,hi?8:4,hi?16:8),sc,0,yN-.008,0,0,PI/2);ring.scale.set(1,.85,1.25);
  if(W.scarfEnds!==0)for(const [sd,y1] of [[1,.66],[-1,.69]])strip(In,[sd*.035,yN-.04,zF(yN-.04,.01,sd*.035)],[sd*.05,y1*H,zF(y1*H,.014,sd*.05)],.07,.016,sc)}
 // 脖子、頭、五官
 E.cyl(In,.046,.05,.05,n,sk,0,yN-.01,0);const hy=H-.118,hdm=E.sphere(In,.1,sk,0,hy,.005,hi?18:8);hdm.scale.set(.79,1.1,.96);
 if(hi){for(const sd of [1,-1]){const e=E.sphere(In,.018,sk,sd*.08,hy-.008,.0,8);e.scale.set(.45,1,.75);
   const ey=E.sphere(In,.009,dark,sd*.03,hy+.006,.088,8);ey.scale.set(1.2,.85,.6);E.box(In,.03,.006,.01,hr,sd*.031,hy+.024,.086).rotation.z=-sd*.12}
  const ns=E.sphere(In,.011,sk,0,hy-.02,.095,8);ns.scale.set(.85,1.5,1);E.box(In,.026,.006,.01,lip,0,hy-.052,.084)}
 // 頭髮
 const T3=T(),HR=.112,hat=W.hat,hc=W.hatc?M(W.hatc,{r:hat==='hood'?.32:hat==='cap'?.6:1}):null;
 if(!hat||hat==='muff'||hat==='cap'){const fc=o.hairFront||.3,m=E.put(In,new T3.SphereGeometry(HR,hi?18:8,hi?7:3,0,PI*2,0,PI*fc),hr,0,hy+.004,-.006);m.scale.set(.84,1.1,1.0);
  const m2=E.put(In,new T3.SphereGeometry(HR,hi?18:8,hi?4:2,PI*.68,PI*1.64,PI*fc,PI*((o.hairCap||.42)-fc)),hr,0,hy+.004,-.006);m2.scale.set(.84,1.1,1.0)}
 if(hat!=='hood'){const back=E.put(In,new T3.SphereGeometry(HR*.99,hi?14:6,hi?8:3,PI,PI,PI*.3,PI*.42),hr,0,hy,-.01);back.scale.set(.84,1.1,1.0);
  if(o.hs==='long'){const lng=(y0,y1,r0,r1,mat)=>{const m=E.put(In,new T3.CylinderGeometry(r0,r1,y0-y1,hi?14:6,1,true,PI*.62,PI*1.76),mat,0,(y0+y1)/2,heavy?-.05:-.025);m.scale.z=heavy?.78:.75};
   lng(hy-.01,hy-.17,.098,heavy?.13:.12,hr);lng(hy-.17,hy-.28,heavy?.13:.12,heavy?.15:.13,M(o.hair2||o.hair,{r:.7}));
   for(const sd of [1,-1]){const a=[sd*.077,hy+.03,.035],b=[sd*.088,hy-.1,.035],c=heavy?[sd*.115,hy-.24,zF(hy-.24,.02,sd*.115)]:[sd*.1,hy-.22,.07];for(const dx of [0,.018]){const a2=[a[0]+sd*dx,a[1]-dx,a[2]-dx],b2=[b[0]+sd*dx,b[1],b[2]-dx*.5],c2=[c[0]+sd*dx,c[1]+dx*2,c[2]-dx*.6];E.seg(In,a2,b2,.022,hr,hi?7:4);E.seg(In,b2,c2,.022,hr,hi?7:4);if(hi)E.sphere(In,.022,hr,...b2,7)}}}
  if(o.hs==='pony'){E.seg(In,[0,hy-.02,-.115],[0,hy-.2,-.13],.032,hr,hi?8:4);E.sphere(In,.03,hr,0,hy-.205,-.13,6)}}
 if(hat==='beanie'){const cap=E.put(In,new T3.SphereGeometry(HR*1.06,hi?18:8,hi?9:4,0,PI*2,0,PI*.5),hc,0,hy+.045,-.006);cap.scale.set(.88,.92,1.0);
  const cf=E.cyl(In,HR*1.08,HR*1.1,.045,hi?18:8,hc,0,hy+.028,-.006,true);cf.scale.set(.89,1,1.03);
  const sh2=E.put(In,new T3.SphereGeometry(HR*.995,hi?14:6,hi?4:2,PI*.82,PI*1.36,PI*.3,PI*.22),hr,0,hy+.004,-.006);sh2.scale.set(.84,1.1,1.0);
  if(hi&&W.pom)E.sphere(In,.035,hc,0,hy+.045+HR*1.06*.92+.02,-.006,8)}
 if(hat==='cap'){const c2=E.put(In,new T3.SphereGeometry(HR*1.08,hi?18:8,hi?8:3,0,PI*2,0,PI*.45),hc,0,hy+.012,-.004);c2.scale.set(.88,1.05,1.0);
  const br=E.put(In,new T3.CylinderGeometry(.09,.09,.012,hi?16:6,1,false,-PI/2,PI),hc,0,hy+.035,.07);br.scale.set(1,1,.9);br.rotation.x=.12}
 if(hat==='muff'){const mm=M(W.hatc,{r:1});for(const sd of [1,-1])E.sphere(In,.038,mm,sd*.088,hy-.008,0,hi?10:5).scale.set(.6,1,1);
  E.put(In,new T3.TorusGeometry(.098,.008,4,hi?14:6,PI),M('#e8e4dc',{r:.5}),0,hy-.008,0).scale.set(1,1.25,1)}
 if(hat==='hood'){const h1=E.put(In,new T3.SphereGeometry(HR*1.2,hi?18:8,hi?5:2,0,PI*2,0,PI*.36),hc,0,hy+.0,-.012);h1.scale.set(.92,1.04,1.0);
  const h2=E.put(In,new T3.SphereGeometry(HR*1.2,hi?16:6,hi?6:3,PI*.78,PI*1.44,PI*.36,PI*.34),hc,0,hy+.0,-.012);h2.scale.set(.92,1.04,1.0)}
 // 雨傘
 if(W.umb){const um=M(W.umb,{r:.6,ds:1}),hx=pose.r2?pose.r2[0]:.13,hz=pose.r2?pose.r2[2]:.2,hy2=pose.r2?pose.r2[1]:.78*H;E.seg(In,[hx,hy2-.12,hz],[hx,H+.32,hz],.008,M('#3a3a3c',{r:.4}),4);
  E.lathe(In,[[.52,H+.2],[.42,H+.28],[.24,H+.34],[.001,H+.37]],8,um,hx,0,hz)}
 // 隨身物品（照 Pro 島上的角色介紹）
 if(o.acc==='map'){E.box(In,.32,.22,.008,M('#efe6cc',{r:.8}),0,.6*H,heavy?.23:.2).rotation.x=-.6;if(hi)E.box(In,.1,.06,.01,M('#8fb98a',{r:.8}),.06,.6*H+.03,heavy?.228:.198).rotation.x=-.6}
 if(o.acc==='bag'){const bx=-(hipR+(heavy?.06:.04)),by=.5*H,bz=heavy?.07:.05,st=M('#6f4c2e',{r:.7});E.box(In,.2,.17,.07,M('#9a6a42',{r:.7}),bx,by,bz);
  E.seg(In,[shR*.6,yS-.005,zF(yS-.005,.008)],[0,.66*H,zF(.66*H,.01)],.008,st,4);E.seg(In,[0,.66*H,zF(.66*H,.01)],[bx,by+.17,bz],.008,st,4)}
 if(o.acc==='pack'){const pk=M('#2f5f8f',{r:.7}),bz=-(zF(.6*H,0)+.075);E.box(In,.28,.38,.15,pk,0,.58*H,bz);if(hi){E.box(In,.2,.14,.04,pk,0,.6*H,bz-.09);for(const sd of [1,-1])E.seg(In,[sd*.09,yS-.01,-.02],[sd*.1,.58*H+.03,zF(.6*H,.008,.1)],.012,M('#23486c',{r:.7}),4)}}
 if(o.acc==='camera'){const cz=zF(.64*H,.035);E.box(In,.12,.08,.06,M('#4a4d52',{r:.4,m:.3}),0,.64*H,cz);if(hi){E.put(In,new T3.CylinderGeometry(.028,.028,.05,12),M('#2f3237',{r:.3}),0,.64*H+.04,cz+.045,0,PI/2);E.seg(In,[-.08,yN-.06,.06],[-.05,.64*H+.08,cz-.01],.006,dark,4);E.seg(In,[.08,yN-.06,.06],[.05,.64*H+.08,cz-.01],.006,dark,4)}}}
// 城市單車（布拉格、維也納常見的直把城市車：擋泥板、後貨架、鏈條護蓋、前燈）
function bike(G,hi,col){const fr=M(col,{r:.4,m:.2}),tire=M('#1f1f21',{r:.9}),rim=M('#b9bdc2',{r:.35,m:.4}),blk=M('#2a2a2c',{r:.6}),T3=T(),n=hi?16:6;
 const BB=[0,.29,0],RA=[0,.34,-.52],FA=[0,.34,.6],ST=[0,.86,-.17],HT=[0,.88,.48],HB=[0,.66,.54];
 for(const A of [RA,FA]){E.put(G,new T3.TorusGeometry(.33,.022,hi?6:3,hi?28:10),tire,A[0],A[1],A[2],PI/2);E.put(G,new T3.TorusGeometry(.305,.008,4,hi?24:8),rim,A[0],A[1],A[2],PI/2);
  E.put(G,new T3.CylinderGeometry(.025,.025,.1,8),rim,A[0],A[1],A[2],0,0,PI/2);
  if(hi)for(let k=0;k<16;k++){const a=k/16*PI*2,sd=k%2?1:-1;E.seg(G,[sd*.04,A[1],A[2]],[0,A[1]+Math.sin(a)*.3,A[2]+Math.cos(a)*.3],.0018,rim,3)}
  {const front=A===FA,g=new T3.TorusGeometry(.36,.02,3,hi?14:5,front?PI*.72:PI*.66);g.rotateZ(front?PI*.39:-PI*.11);g.rotateY(PI/2);const fd=E.put(G,g,fr,0,A[1],A[2]);fd.scale.x=1.9}}
 E.seg(G,BB,ST,.018,fr,n);E.seg(G,ST,HT,.016,fr,n);E.seg(G,BB,HB,.022,fr,n);E.seg(G,HB,HT,.024,fr,n);
 for(const sd of [1,-1]){E.seg(G,BB,[sd*.06,RA[1],RA[2]],.011,fr,n);E.seg(G,[0,ST[1]-.03,ST[2]],[sd*.06,RA[1],RA[2]],.01,fr,n);E.seg(G,HB,[sd*.05,FA[1],FA[2]+.04],.012,fr,n)}
 E.seg(G,ST,[0,.94,-.21],.013,rim,n);const sd=E.sphere(G,.08,blk,0,.965,-.2,hi?12:6);sd.scale.set(.9,.35,1.5);
 E.seg(G,HT,[0,1.0,.46],.014,rim,n);for(const s of [1,-1]){E.seg(G,[0,1.0,.46],[s*.2,1.01,.42],.011,rim,n);E.seg(G,[s*.2,1.01,.42],[s*.29,1.01,.36],.014,blk,n)}
 // 曲柄、踏板、鏈條護蓋
 E.put(G,new T3.CylinderGeometry(.1,.1,.012,hi?18:8),blk,.055,BB[1],BB[2],0,0,PI/2);E.box(G,.012,.08,.58,blk,.06,BB[1]-.04,-.26);
 const CR=R_.cr;for(const s of [1,-1]){const p=s>0?CR[0]:CR[1];E.seg(G,[s*.07,BB[1],BB[2]],[s*.1,p[1],p[2]],.012,rim,4);E.box(G,.09,.02,.07,blk,s*.13,p[1]-.01,p[2])}
 // 後貨架、前燈
 E.box(G,.14,.012,.3,rim,0,.66,-.45);for(const s of [1,-1])E.seg(G,[s*.07,.66,-.36],[s*.06,RA[1]+.02,RA[2]],.006,rim,3);
 E.box(G,.06,.05,.05,M('#e9e6dc',{r:.3,em:'#fff6d0'}),0,.6,.69)}
const R_={cr:[[.1,.29-.06,.16],[-.1,.29+.06,-.16]]};
const RIDER={id:'rider',n:'騎車的人',H:1.75,g:'m',sk:'#e0ac82',hair:'#4a3626',pants:'#3a3f4a',acc:null,
 ride:{lean:.5,hip:[0,.99,-.2],grips:[[.29,1.035,.36],[-.29,1.035,.36]],legs:null},
 base:{top:'shirt',topc:'#5a7fa6',foot:'sneaker',footc:'#3a3f4a'},
 wear:{warm:{top:'tee',topc:'#e8574a',hat:'cap',hatc:'#2f3a4f'},mild:{top:'shirt',topc:'#5a7fa6'},
  cold:{top:'puff',topc:'#2f3a4f',len:.48,scarf:'#c8553d',scarfEnds:0,glove:'#2a2a2c',hat:'beanie',hatc:'#c8553d',foot:'boot',footc:'#3a2c22'},
  snow:{top:'puff',topc:'#2f3a4f',len:.48,scarf:'#c8553d',scarfEnds:0,glove:'#2a2a2c',hat:'beanie',hatc:'#c8553d',pom:1,foot:'boot',footc:'#3a2c22'},
  rain:{top:'rain',topc:'#f2c200',len:.46,hat:'hood',hatc:'#f2c200',foot:'boot',footc:'#2f3a2f',glove:'#2a2a2c'}}};
const riderLegs=()=>{const H=RIDER.H,yH=.52*H,yK=.285*H,yA=.055*H,l1=yH-yK,l2=yK-yA,hip=RIDER.ride.hip;
 RIDER.ride.legs=R_.cr.map(p=>{const sd=p[0]>0?1:-1,h=[sd*.085,hip[1],hip[2]],a=[sd*.1,p[1]+.01+yA,p[2]-.02];return [h,ik(h,a,l1,l2,[0,.3,1]),a]})};
const PPL=[
 {id:'mk',n:'MK',H:1.75,g:'m',sk:'#e0ac82',hair:'#1f1c1a',pants:'#2e2e30',hairCap:.44,acc:'map',pose:{r1:[.2,1.03,.12],r2:[.13,1.07,.27],l1:[-.2,1.03,.12],l2:[-.13,1.07,.27]},
  base:{top:'shirt',topc:'#f1ede2',foot:'shoe',footc:'#4a3a2e'},
  wear:{warm:{top:'tee'},cold:{top:'coat',topc:'#3b4356',len:.36,scarf:'#ece6da',glove:'#3a2a22',foot:'boot',footc:'#5a3e2b'},
   snow:{top:'coat',topc:'#3b4356',len:.36,scarf:'#ece6da',glove:'#3a2a22',foot:'boot',footc:'#5a3e2b',hat:'beanie',hatc:'#3d3d40'},
   rain:{top:'rain',topc:'#2f4a6a',len:.42,hat:'hood',hatc:'#2f4a6a',foot:'boot',footc:'#5a3e2b'}},
  real:'MK：Pro 島上設定是黑髮、米白上衣、深灰長褲，喜歡看地圖和建築的探險隊長，所以手上拿一張展開的地圖。一月冷天穿深藍毛呢長大衣、米白圍巾、皮手套和短靴；下雪加深灰毛帽；下雨換連帽防水外套。身高約 175 cm。'},
 {id:'olivia',n:'Olivia',H:1.62,g:'f',sk:'#f1c9a5',hair:'#7a5638',hair2:'#8c84c2',pants:'#3b4a6a',hs:'long',acc:'bag',
  base:{top:'shirt',topc:'#f1ede2',foot:'sneaker',footc:'#d8d2c6'},
  wear:{warm:{top:'tee'},cold:{top:'coat',topc:'#e6ddcb',len:.34,scarf:'#8c84c2',glove:'#7a5638',foot:'boot',footc:'#9a6a46'},
   snow:{top:'coat',topc:'#e6ddcb',len:.34,scarf:'#8c84c2',glove:'#7a5638',foot:'boot',footc:'#9a6a46',hat:'muff',hatc:'#b9b1de'},
   rain:{top:'coat',topc:'#c2a77c',len:.34,scarf:'#8c84c2',foot:'boot',footc:'#9a6a46',umb:'#8c84c2',pose:{r1:[.22,.63*1.62,.12],r2:[.15,.8*1.62,.2]}}},
  real:'Olivia：照她頭像的棕色長捲髮、髮尾帶紫藍色，深藍長褲，斜背皮革小包。冷天穿米白毛呢長大衣、紫藍圍巾和咖啡色短靴，頭髮披在大衣外；下雪加耳罩；下雨換卡其風衣、撐紫藍色雨傘。身高約 162 cm。'},
 {id:'jason',n:'Jason',H:1.72,g:'m',sk:'#f1c9a5',hair:'#3a2a20',pants:'#6a5a4a',acc:'pack',
  base:{top:'shirt',topc:'#4fa36a',foot:'sneaker',footc:'#3a3a3c',hat:'cap',hatc:'#e8574a'},
  wear:{warm:{top:'tee'},cold:{top:'puff',topc:'#3f8f5a',len:.5,scarf:'#55585c',scarfEnds:0,glove:'#2a2a2c',foot:'boot',footc:'#3a3a3c'},
   snow:{top:'puff',topc:'#3f8f5a',len:.5,scarf:'#55585c',scarfEnds:0,glove:'#2a2a2c',foot:'boot',footc:'#3a3a3c',hat:'beanie',hatc:'#e8574a',pom:1},
   rain:{top:'rain',topc:'#3f8f5a',len:.48,hat:'hood',hatc:'#3f8f5a',foot:'boot',footc:'#3a3a3c'}},
  real:'Jason：照 Pro 島上的設定，紅色棒球帽、綠色上衣、棕色長褲，背著後背包。冷天穿綠色羽絨外套（仍戴紅帽）；下雪換紅色毛帽；下雨換綠色連帽雨衣。只用他的顏色設定，不照頭像的卡通角色外形畫。身高約 172 cm。'},
 {id:'joanne',n:'Joanne',H:1.6,g:'f',sk:'#e0ac82',hair:'#3a2a20',pants:'#4a4a6a',hs:'pony',acc:'camera',
  base:{top:'shirt',topc:'#b07ad0',foot:'sneaker',footc:'#e9e4da'},
  wear:{warm:{top:'tee'},cold:{top:'puff',topc:'#8e5fb3',len:.3,scarf:'#e4ddd0',glove:'#5a5a66',foot:'boot',footc:'#d9d0bf'},
   snow:{top:'puff',topc:'#8e5fb3',len:.3,scarf:'#e4ddd0',glove:'#5a5a66',foot:'boot',footc:'#d9d0bf',fur:'#f1ebe0',hat:'beanie',hatc:'#efe9df',pom:1},
   rain:{top:'puff',topc:'#8e5fb3',len:.3,foot:'boot',footc:'#d9d0bf',umb:'#3f6fb0',pose:{r1:[.21,.63*1.6,.12],r2:[.15,.8*1.6,.2]}}},
  real:'Joanne：照 Pro 島上的設定，深棕馬尾、紫色上衣、灰藍長褲，胸前掛相機。冷天穿紫色及膝長版羽絨外套、米白圍巾和手套；下雪加米白毛球帽、毛邊雪靴；下雨撐藍色雨傘。只用她的顏色設定，不照頭像的卡通角色外形畫。身高約 160 cm。'}];
EU.PPL=PPL;EU.RIDER=RIDER;
EU.buildPerson=(G,hi,id,wx)=>{const P=id==='rider'?RIDER:PPL.find(p=>p.id===id);if(id==='rider')bike(G,hi,'#2f5d7c');person(G,hi,P,wx||'cold');return G};
for(const P of PPL)E.add({id:'t_ppl_'+P.id,key:P.n,city:'t',cat:'ppl',name:'旅伴 '+P.n+'（冷天）',nameEn:P.n,real:P.real,
 views:[{az:.35,el:.12,d:3.2,t:[0,P.H*.55,0]},{az:-2.6,el:.15,d:3.2,t:[0,P.H*.55,0]},{az:.15,el:.05,d:1.1,t:[0,P.H-.13,0]}],build(G,hi){person(G,hi,P,'cold')}});
E.add({id:'t_rider',key:'rider',city:'t',cat:'ppl',name:'騎單車的人（冷天）',nameEn:'Cyclist',real:'布拉格、維也納常見的直把城市單車（擋泥板、後貨架、鏈條護蓋、前燈），車上的人照天氣換穿著，這裡是冷天：深藍羽絨外套、紅毛帽和圍巾、手套、靴子。',
 views:[{az:1.2,el:.12,d:3.6,t:[0,.85,0]},{az:-2.3,el:.2,d:3.6,t:[0,.85,0]},{az:.5,el:.1,d:1.6,t:[0,1.25,.1]}],build(G,hi){bike(G,hi,'#2f5d7c');person(G,hi,RIDER,'cold')}});
for(const wx of EU.WX)E.add({id:'t_wear_'+wx,key:'wear_'+wx,city:'t',cat:'wear',name:'天氣穿著：'+EU.WXN[wx],nameEn:'Outfits: '+wx,
 real:'同一組人依當天天氣換裝：'+EU.WXN[wx]+'。由左到右 MK、Olivia、Jason、Joanne、騎單車的人。頁面依各城市的天氣預報選用這一套。',
 views:[{az:.2,el:.12,d:8.4,t:[0,.9,0]},{az:-2.9,el:.15,d:8.4,t:[0,.9,0]},{az:.1,el:.05,d:2.8,t:[-1.4,1.2,0]}],
 build(G,hi){PPL.forEach((P,i)=>{const g=new (T().Group)();g.position.x=-2.4+i*1.05;G.add(g);person(g,hi,P,wx)});const g=new (T().Group)();g.position.x=2.3;g.rotation.y=-.5;G.add(g);bike(g,hi,'#2f5d7c');person(g,hi,RIDER,wx)}});

})();
