// 五座劇院（照實景照片與實際尺寸重畫，單位公尺，正面朝 +z）
(function(){const E=EU,M=E.M,PI=Math.PI,sin=Math.sin,cos=Math.cos;
// 欄杆：一段段瓶柱（近看版才立體，遠看用一條牆）
const bal=E.bal=(G,hi,x0,z0,x1,z1,y,mat,h)=>{h=h||1.1;const dx=x1-x0,dz=z1-z0,L=Math.hypot(dx,dz),ry=-Math.atan2(dz,dx),cx=(x0+x1)/2,cz=(z0+z1)/2;if(!hi){E.box(G,L,h,.4,mat,cx,y,cz,ry);return}E.box(G,L,.18,.5,mat,cx,y,cz,ry);E.box(G,L,.2,.55,mat,cx,y+h-.2,cz,ry);const n=Math.max(2,Math.round(L/.75));for(let i=0;i<n;i++){const t=(i+.5)/n;E.cyl(G,.11,.15,h-.36,5,mat,x0+dx*t,y+.17,z0+dz*t)}const m=Math.max(1,Math.round(L/6));if(L>2.6)for(let i=0;i<=m;i++){const t=i/m;E.box(G,.62,h+.12,.62,mat,x0+dx*t,y,z0+dz*t,ry)}};
const urn=E.urn=(G,hi,x,y,z,s,mat)=>{if(!hi){E.cone(G,s*.35,s*1.6,4,mat,x,y,z);return}E.lathe(G,[[.32,0],[.32,.16],[.12,.3],[.36,.62],[.4,.95],[.2,1.12],[.26,1.2],[.08,1.5],[.02,1.75]].map(p=>[p[0]*s,p[1]*s]),8,mat,x,y,z)};
// 遠看版的騎馬像、立像剪影（少量三角形，看得出是馬和人）
const silH=(G,x,y,z,s,mat,wing)=>{const h=[[-.45,0],[-.36,0],[-.3,.45],[.18,.45],[.26,0],[.35,0],[.34,.5],[.62,.62],[.72,.95],[.86,1.02],[.84,1.14],[.62,1.24],[.42,.98],[.1,.86],[.08,1.12],[.1,1.42],[-.02,1.5],[-.12,1.4],[-.14,.9],[-.42,.8],[-.6,.5],[-.5,.42]].map(p=>[p[0]*s,p[1]*s]);E.ext(G,h,s*.24,mat,x,y,z,-PI/2);if(wing)for(const q of[-1,1])E.ext(G,[[0,0],[.62,.55],[.7,.24],[.36,-.04]].map(p=>[q*p[0]*s,p[1]*s]),s*.08,mat,x,y+s*.8,z-s*.1)};
const silM=(G,x,y,z,h,mat,wing)=>{E.cone(G,h*.16,h*.84,5,mat,x,y,z);E.sphere(G,h*.085,mat,x,y+h*.9,z,5);if(wing)for(const q of[-1,1])E.ext(G,[[0,0],[.5,.36],[.44,.06],[.16,-.16]].map(p=>[q*p[0]*h,p[1]*h]),h*.05,mat,x,y+h*.66,z-h*.08)};
E._silH=silH;E._silM=silM;
const brz=()=>M('#4a5148',{r:.55,m:.3});
// 有真深度的拱廊：前牆挖拱、後面一片窗牆
const arc=(G,hi,W,H,n,ow,oh,base,d,mat,x,y,z)=>{const a=E.arcade(W,H,n,ow,oh,base);return E.ext(G,a.pts,d,mat,x,y,z-d/2,0,a.holes)};
// 拱圈線腳
const archi=(G,hi,x,y,z,w,oh,mat,r)=>{if(!hi)return;const R=w/2+r*.4;E.tube(G,Array.from({length:11},(_,i)=>{const a=i/10*PI;return[x+cos(a)*R,y+oh-w/2+sin(a)*R,z]}),r,mat,5)};

// ---------- 布拉格國立歌劇院 ----------
E.add({id:'p_opera',key:'布拉格國立歌劇院',city:'p',cat:'bldg',name:'布拉格國立歌劇院',nameEn:'State Opera, Prague',
 real:'照片重點：暖米色石材的新文藝復興門面；中央往前凸，二樓六根科林斯巨柱夾三扇深色圓拱大窗，窗上三扇橢圓窗；上面三角山牆滿是白色人物浮雕，正中屋頂站一尊帶翅膀的青銅像，兩角各一組青銅馬車群像；一樓門前有柱子撐著的門廊平台；左右是低一層的側翼，屋頂一排欄杆與小尖飾，深灰屋頂。',
 views:[[.3,.18],[-.7,.3],{az:0,el:.08,d:70,t:[0,14,20]}],
 build(G,hi){const w='#bfae8a',fr='#d9ccad',tr=M('#d3c6a6',{r:.9}),st=E.st('#b2a27e',{b:.8}),rf=E.rf('slate','#474c52'),bz=brz(),wd='#4b3428',gl=['#2c343c','#5a6a74'];
  E.box(G,60,.4,44.4,st,0,0,1.2);
  // 側翼
  const wing=E.fac('po_w',4.7,12.4,hi?20:10,(f,W,H)=>{f.wall(w,1);f.rust(.3,5.6,.7,.34);f.win(W/2,1.2,1.5,2.7,{a:1,fr,fw:.2,m:wd,gl});f.band(5.5,.5,fr);f.win(W/2,6.9,1.7,3.2,{a:1,fr,fw:.26,m:wd,gl,ped:'tri',ph:.5});f.pil(0,.7,6,11,fr);f.pil(W,.7,6,11,fr);f.band(H-1.1,1,fr);f.streak(4,.12)});
  for(const s of[-1,1]){E.bx(G,14.2,12.4,30,wing,s*21.6,.4,-3,0,4.7);E.cor(G,14.2,30,12.4,.7,.9,tr,s*21.6,-3);E.roofH(G,13,28,2.6,rf,s*21.6,13.3,-3,0,[6,21],4);bal(G,hi,s*15,12,s*28.7,12,13.3,tr,1.1);bal(G,hi,s*28.7,12,s*28.7,-18,13.3,tr,1.1);if(hi)for(let i=0;i<5;i++)urn(G,hi,s*(15.6+i*3.2),14.4,12,.8,tr)}
  // 中央主體與後方舞台塔
  const side=E.fac('po_s',5,20,hi?18:9,(f,W,H)=>{f.wall(w,1);f.rust(.3,6.2,.8,.34);f.win(W/2,1.4,1.6,3,{fr,fw:.2,m:wd,gl});f.band(6.2,.6,fr);f.win(W/2,8,1.9,5,{a:1,fr,fw:.3,m:wd,gl});f.pil(0,.9,7,17,fr);f.pil(W,.9,7,17,fr);f.band(H-2.8,.6,fr);f.band(H-1.1,1,fr)});
  E.bx(G,29.4,20,34,side,0,.4,1,0,5);E.cor(G,29.4,34,20,1,1.3,tr,0,1);
  E.bx(G,30,24,12,E.fac('po_b',5,24,hi?10:6,(f,W,H)=>{f.wall('#bfae88',1);f.rust(.3,6.2,.8,.3);f.win(W/2,8,1.6,3,{fr,m:wd,gl});f.win(W/2,14,1.6,3,{fr,m:wd,gl});f.band(H-1.2,1,fr)}),0,.4,-14.6,0,5);E.cor(G,30,12,24.2,.7,1,tr,0,-14.6);E.roofH(G,30,12,3.6,rf,0,25.2,-14.6,0,[21,3],4);
  E.roofG(G,28,28,6.6,rf,0,21.3,3.6,PI/2,4,tr);
  // 正面：粗石底層＋三扇拱窗＋橢圓窗
  const zf=18.1;E.face(G,29.4,20,E.fac('po_f',29.4,20,hi?17.4:8.7,(f,W,H)=>{f.wall(w,.8);f.rust(0,6.4,.72,.4);f.ashlar(6.8,17,.62,1.5,.05,.16);const c=W/2;for(const x of[-10.4,-5.2,0,5.2,10.4])f.win(c+x,.1,2.5,5,{a:1,fr,fw:.26,m:wd,g:[2,2],gl:['#2a211c','#54443a'],sill:0,key:1});f.band(6.2,.7,fr);
   for(const x of[-5.2,0,5.2]){f.win(c+x,7.5,2.9,5.5,{a:1,fr,fw:.42,m:wd,mw:.2,g:[2,3],gl,key:1});const y=14.9;f.circ(c+x,y,1.5,E.shade(fr,.05));f.R(c+x-1.9,y-1.3,3.8,.3,fr);f.circ(c+x-1.5,y+.2,.4,fr);f.circ(c+x+1.5,y+.2,.4,fr);f.c.save();f.c.translate(c+x,H-y);f.c.scale(.62,1);f.circ(0,H,1.12,'#8d7f60');f.circ(0,H,.92,'#39444c');f.c.restore();f.R(c+x-.05,y-.9,.1,1.8,'#d9d2bd')}
   for(const x of[-13.1,13.1]){f.win(c+x,8.2,1.3,3,{fr,m:wd,gl,ped:'tri'});f.R(c+x-.8,13.2,1.6,2.4,E.shade(w,-.1))}f.band(16.6,.5,fr);f.fade(17,3,0,.2)}),0,.4,zf+.02);
  for(const s of[-1,1]){E.bk(G,3.4,13.2,.9,E.st(w,{b:.7}),s*13,7,zf+.4);}
  E.box(G,1.25,8.4,.1,M('#b0583f',{r:.9}),-13,8.6,zf+.92);E.box(G,1.25,8.4,.1,M('#4d7f9a',{r:.9}),13,8.6,zf+.92);
  // 六根巨柱
  for(const x of[-10.6,-7.8,-2.6,2.6,7.8,10.6]){E.bk(G,1.9,1.5,1.9,st,x,6.7,zf+1.1);E.colm(G,x,8.2,zf+1.1,.72,9.4,M('#d2c29a',{r:.9}),14,1)}
  E.box(G,25.6,1,2.6,tr,0,17.6,zf+1);E.box(G,25.2,1.1,2.4,E.st(w),0,18.6,zf+1);E.cor(G,25.6,2.8,19.7,.8,.9,tr,0,zf+1);if(hi)for(let i=0;i<32;i++)E.box(G,.36,.36,.5,tr,-12.4+i*.8,19.5,zf+2.6);
  // 三角山牆與浮雕
  E.pedi(G,27,6.4,2.8,tr,0,20.6,zf+1,0,E.st('#a99a78'));// 浮雕：整片照片裡擠滿人物的群像，用明暗畫在三角面上，再加幾尊真的凸出來的
  E.facS(G,[[-11.6,0],[11.6,0],[0,5.2]],-11.6,23.2,5.2,E.fac('po_r',23.2,5.2,hi?22:11,(f,W,H)=>{f.R(0,0,W,H,'#8f8162');const r=E.rng('por'),c=f.c;for(let k=0;k<3;k++)for(let i=0;i<30;i++){const x=1.2+i*.72+r()*.4,m=(H-.4)*(1-Math.abs(x-W/2)/(W/2));if(m<.7)continue;const h=Math.min(m,(k===0?m*.95:k===1?m*.66:Math.min(m,1.5))*(.85+r()*.2)),b=r()*.15,t=(r()-.5)*.5,u=E.shade('#e4dcc8',-b);f.line([[x+.1,b],[x+t+.1,h*.72]],'rgba(50,40,28,.55)',.62);f.line([[x,b],[x+t,h*.72]],u,.5);f.line([[x+t,h*.62],[x+t+(r()<.5?-.6:.6),h*(.4+r()*.5)]],u,.17);f.circ(x+t+.06,h*.86-.04,.24,'rgba(50,40,28,.5)');f.circ(x+t,h*.86,.21,'#efe8d6')}}),0,21.3,zf+2.42);
  const rl=M('#e4dcc8',{r:.9});if(hi){for(const [x,h]of[[-7.6,1.7],[-5.2,2.5],[-2.6,3.4],[0,4.4],[2.6,3.4],[5.2,2.5],[7.6,1.7]])E.statue(G,x,21.3,zf+2.45,h,rl,x*.05,{s:x<0?1:-1,up:x===0});for(let i=0;i<=22;i++){const x=(i-11)*1.22;E.cone(G,.16,.7,4,bz,x,21.4+6.4*(1-Math.abs(x)/13.5),zf+1.6)}}
  // 屋頂青銅像：中央帶翅膀、兩角馬車群像
  E.box(G,1.8,1.3,1.8,tr,0,26.8,zf+1);if(hi)E.statue(G,0,28,zf+1,3.6,bz,0,{up:1});else silM(G,0,28,zf+1,3.8,bz);for(const s of[-1,1])E.ext(G,[[0,0],[1.9,1.3],[1.6,.2],[.6,-.6]].map(p=>[s*p[0],p[1]]),.16,bz,0,30.4,zf+.7);
  for(const s of[-1,1]){E.box(G,3.6,2.4,3.2,tr,s*13.2,20.9,zf+.6);E.box(G,4,.4,3.6,tr,s*13.2,23.3,zf+.6);if(hi){E.horse(G,s*14.1,23.7,zf+1.2,3.1,bz,s*.5,0);E.horse(G,s*12.5,23.7,zf+1.2,3.1,bz,s*.2,1);E.statue(G,s*13.3,23.7,zf-.4,4.3,bz,0,{s,up:1});E.tube(G,Array.from({length:13},(_,i)=>{const a=i/12*PI*2;return[s*13.3+cos(a)*1.3,25.4+sin(a)*1.3,zf-.9]}),.2,bz,5)}else{silH(G,s*14,23.7,zf+1,2.9,bz);silM(G,s*12.7,23.7,zf+.2,4.2,bz)}}
  // 門廊平台
  E.box(G,25,1,4.8,tr,0,5.7,zf+3);for(let i=0;i<6;i++){const x=-11.6+i*4.64;for(const q of hi?[-.55,.55]:[0])E.colm(G,x+q,.4,zf+4.8,.38,5.3,M('#cbbb95',{r:.9}),10)}bal(G,hi,-12.3,zf+5.2,12.3,zf+5.2,6.7,tr,1);if(hi)for(const s of[-1,1])E.lampp(G,s*10.6,6.7,zf+4.4,3);for(let i=0;i<3;i++)E.box(G,26-i,.16*(3-i),1.2,st,0,.4,zf+4.7-i*.5);
  if(hi)for(const [x,c]of[[-6,'#5b6472'],[4,'#7a4f45'],[7.5,'#5d6b52']])E.statue(G,x,.4,zf+5,1.72,M(c),x);
 }});

// ---------- 維也納國家歌劇院 ----------
E.add({id:'v_opera',key:'國家歌劇院',city:'v',cat:'bldg',name:'維也納國家歌劇院',nameEn:'Vienna State Opera',
 real:'照片重點：黃褐色石材的新文藝復興大樓；正面中央凸出，上下兩層各五個大圓拱的敞廊，二樓拱裡是深色玻璃和銅像；頂上深深的簷口、石欄杆，兩角高台上各一座青銅飛馬騎士；後面是銅綠色的大弧形屋頂；左右低一點的側翼有成對窗、欄杆，整棟長長往後延伸，側面也是一整排拱廊，屋頂全是銅綠。',
 views:[[.35,.2],[-.8,.3],{az:0,el:.08,d:80,t:[0,14,30]}],
 build(G,hi){const w='#c3ae84',fr='#d9c9a4',tr=M('#d2c19b',{r:.9}),st=E.st(w,{b:.8}),cp=E.rf('copper','#7fae9c'),cpd=M('#66958a',{r:.65,m:.1}),bz=M('#3f5148',{r:.55,m:.3}),wd='#3f3a34',gl=['#262d33','#54636c'],Z=31;
  E.box(G,70,.4,66,E.st('#b7a786',{b:.9}),0,0,0);
  // 長長的主體：下層拱、上層成對圓拱窗
  const f=(k,H,W0)=>E.fac('vo_'+k,W0,H,hi?16:8,(f,W,H)=>{f.wall(w,1);f.ashlar(0,7.4,.8,1.7,.1,.28);f.win(W/2,.5,W*.56,5.6,{a:1,fr,fw:.4,m:wd,g:[2,2],gl,key:1,sill:0});f.band(7.2,.8,fr);f.win(W/2-1,9,1.4,4.8,{a:1,fr,fw:.22,m:wd,g:[2,3],gl});f.win(W/2+1,9,1.4,4.8,{a:1,fr,fw:.22,m:wd,g:[2,3],gl});f.circ(W/2,14.6,.5,fr);f.pil(0,.9,8,H-2.2,fr);f.pil(W,.9,8,H-2.2,fr);f.band(H-2.2,.5,fr);f.band(H-1.1,1,fr);f.streak(4,.12)});
  const f1=f('a',17.6,5.6);E.bx(G,60,17.6,54,f1,0,.4,-4,0,5.6);E.cor(G,60,54,17.8,1,1.2,tr,0,-4);
  for(const s of[-1,1]){// 四角樓與兩側橫翼
   E.bx(G,14,17.6,14,f1,s*27.6,.4,17,0,5.6);E.cor(G,14,14,17.8,1,1.2,tr,s*27.6,17);E.bx(G,12,17.6,28,f1,s*28.8,.4,-13,0,5.6);E.cor(G,12,28,17.8,1,1.2,tr,s*28.8,-13);
   E.roofH(G,12.6,12.6,3,cp,s*27.6,19,17,0,[7,7],4);E.roofH(G,11,27,5.6,cp,s*28.6,19,-13,0,[2,17],4);bal(G,hi,s*20.8,24,s*34.6,24,19,tr,1.2);bal(G,hi,s*34.6,24,s*34.6,10,19,tr,1.2);if(hi)for(let i=0;i<3;i++)urn(G,hi,s*(21.2+i*6.6),20.2,24,1,tr)}
  // 舞台與觀眾廳：高起的方體、弧形銅綠大屋頂
  E.bx(G,42,24,48,E.fac('vo_h',6,24,hi?9:5,(f,W,H)=>{f.wall(w,1);f.win(W/2,19.2,2.4,2.6,{a:1,fr,m:wd,gl});f.band(H-1.2,1.1,fr)}),0,.4,-2,0,6);E.cor(G,42,48,24.2,.9,1.1,tr,0,-2);
  const hump=(L,W,H,x,y,z)=>{const n=hi?10:5,P=[],U=[];const q=(a,b,c,d,u)=>{[a,b,c,a,c,d].forEach((v,i)=>{P.push(...v);U.push([0,1,1,0,1,0][i]*u,[0,0,1,0,1,1][i])})};const p=i=>{const t=i/n,a=t*PI/2;return[1-sin(a)*0-(1-cos(a))*.62,sin(a)*H]};for(let i=0;i<n;i++){const[k0,y0]=p(i),[k1,y1]=p(i+1),X0=W/2*k0,X1=W/2*k1,Z0=L/2-(W/2-X0)*.8,Z1=L/2-(W/2-X1)*.8;q([-X0,y0,Z0],[X0,y0,Z0],[X1,y1,Z1],[-X1,y1,Z1],W/4);q([X0,y0,Z0],[X0,y0,-Z0],[X1,y1,-Z1],[X1,y1,Z1],L/4);q([X0,y0,-Z0],[-X0,y0,-Z0],[-X1,y1,-Z1],[X1,y1,-Z1],W/4);q([-X0,y0,-Z0],[-X0,y0,Z0],[-X1,y1,Z1],[-X1,y1,-Z1],L/4)}const[k,yy]=p(n),X=W/2*k,ZZ=L/2-(W/2-X)*.8;q([-X,yy,ZZ],[X,yy,ZZ],[X,yy,-ZZ],[-X,yy,-ZZ],6);E.put(G,E.geo(P,U),cp,x,y,z);return[X,ZZ,yy]};
  const[X,ZZ,yy]=hump(47,41,8.4,0,25.3,-2);if(hi){for(const s of[-1,1]){E.box(G,.4,.9,ZZ*2,cpd,s*X,25.3+yy-.1,-2);E.box(G,X*2,.9,.4,cpd,0,25.3+yy-.1,-2+s*ZZ)}for(let i=0;i<9;i++)for(const s of[-1,1])E.cone(G,.22,1.3,4,cpd,s*X,25.3+yy+.7,-2-ZZ+i*ZZ/4);
   for(const s of[-1,1])for(let i=0;i<4;i++){const g=new THREE.Group();E.ext(g,E.arch(-1,2,1.4,8),1.6,cpd,0,0,0);E.disc(g,.65,M('#30383a'),0,1.3,.84,0,10);g.position.set(s*18.2,29.2,-18+i*10.6);g.rotation.y=s*PI/2;G.add(g)}}
  // 正面凸出體：兩層各五拱的敞廊
  const W0=40;E.bx(G,W0,23.6,8,f1.map?st:st,0,.4,Z-9.6);E.bx(G,W0,23.6,4,E.fac('vo_side',4,23.6,hi?10:6,(f,W,H)=>{f.wall(w,1);f.ashlar(0,8,.8,1.7,.1,.28);f.band(8,.8,fr);f.band(H-2.4,.6,fr)}),0,.4,Z-6,0,4);
  E.face(G,30,22,E.fac('vo_in',30,22,hi?17:8.5,(f,W,H)=>{f.wall('#8d7b5b',1);for(let i=0;i<5;i++){const x=3+i*6;f.win(x,.1,3.4,5.6,{a:1,fr:'#a8956e',fw:.3,m:'#3a2c22',g:[2,2],gl:['#241c17','#5a4633'],sill:0});f.win(x,9.4,3.9,8.9,{a:1,fr:'#a8956e',fw:.2,m:'#4a463e',mw:.16,g:[3,4],gl:['#1f262c','#48565f'],sill:0})}f.fade(4,5,0,.35);f.fade(14,8,0,.35)}),0,.4,Z-3.96);
  const gn=E.arcade(30,8.2,5,4,6.6,0);E.ext(G,gn.pts,2.2,st,0,.4,Z-1.1,0,gn.holes);const g2=E.arcade(30,12.2,5,4.4,10,.9);E.ext(G,g2.pts,2.2,st,0,9.4,Z-1.1,0,g2.holes);E.box(G,31,.9,4.4,tr,0,8.55,Z-1.8);
  for(const s of[-1,1]){E.bx(G,5,23.6,2.6,E.fac('vo_p',5,23.6,hi?24:12,(f,W,H)=>{f.wall(w,.9);f.ashlar(0,8,.7,1.4,.1,.3);f.band(8,.9,fr);f.win(W/2,10.4,1.8,4.4,{fr,fw:.3,m:'#a8956e',gl:['#a8956e','#b9a77f'],g:[1,1],ped:'tri'});f.circ(W/2,18.2,1.25,fr);f.circ(W/2,18.2,.95,'#9a875f');f.circ(W/2,18.2,.6,fr);f.pil(.5,.8,9.4,H-2.6,fr);f.pil(W-.5,.8,9.4,H-2.6,fr);f.band(H-2.5,.6,fr)}),s*17.5,.4,Z-1.3,0,5)}
  for(let i=0;i<5;i++){const x=-12+i*6;archi(G,hi,x,.4,Z+.05,4,6.6,tr,.28);archi(G,hi,x,9.4+.9,Z+.05,4.4,9.1,tr,.32);if(hi){E.box(G,.9,1.3,.5,tr,x,6.7,Z+.1);E.box(G,.9,1.4,.5,tr,x,19.2,Z+.1);E.bk(G,1.2,1.4,1.2,tr,x,9.4,Z-1.4);E.statue(G,x,10.8,Z-1.4,3.1,bz,0,{s:i%2?1:-1,up:i%2})}bal(G,hi,x-2.2,Z-.3,x+2.2,Z-.3,9.4,tr,1)}
  for(let i=0;i<=5;i++){const x=-15+i*6;E.colm(G,x,9.4,Z+.3,.46,9.2,tr,10,1);if(hi)E.box(G,1,7.8,.5,tr,x,.4,Z+.15)}
  E.box(G,W0+.4,1.7,3.6,E.st(fr),0,21.4,Z-1.6);if(hi)for(let i=0;i<38;i++)E.box(G,.5,.8,.9,tr,-19.4+i*1.05,23.1,Z+.5);E.cor(G,W0,10,23.6,1.5,1.4,tr,0,Z-5);bal(G,hi,-17,Z+.2,17,Z+.2,25,tr,1.3);
  // 中央山牆飾與兩座飛馬騎士
  E.ext(G,[[-9,0],[9,0],[8,2.4],[3,3.6],[2.4,5],[0,6],[-2.4,5],[-3,3.6],[-8,2.4]],1.2,tr,0,25,Z-4.6);if(hi){for(const s of[-1,1])E.statue(G,s*6,27.4,Z-4.4,2.8,tr,0,{s});E.disc(G,1.2,M('#b9a67c'),0,27.8,Z-3.96,0,16);E.statue(G,0,31,Z-4.6,2.4,tr,0,{up:1})}
  for(const s of[-1,1]){E.box(G,5,2.4,6,tr,s*17.4,25,Z-2.6);E.box(G,5.5,.5,6.5,tr,s*17.4,27.4,Z-2.6);if(hi){E.horse(G,s*17.4,27.9,Z-2.4,4.2,bz,s*.12,1);for(const q of[-1,1])E.ext(G,[[0,0],[2.6,2.4],[2.9,1],[1.6,-.1]].map(p=>[q*p[0],p[1]]),.22,bz,s*17.4,31.2,Z-3.2)}else silH(G,s*17.4,27.9,Z-2.4,4.2,bz,1)}
  if(hi){for(const s of[-1,1])E.lampp(G,s*21,.4,Z,5);for(const [x,c]of[[-8,'#5b6472'],[2,'#7a4f45'],[13,'#5d6b52']])E.statue(G,x,.4,Z+1.2,1.75,M(c),x)}
 }});

// ---------- 匈牙利國家歌劇院 ----------
E.add({id:'b_opera',key:'匈牙利國家歌劇院',city:'b',cat:'bldg',name:'匈牙利國家歌劇院',nameEn:'Hungarian State Opera House',
 real:'照片重點：灰米色石材的新文藝復興宮殿；一樓粗石、前面凸出三個圓拱的馬車門廊，頂上是花台欄杆；二樓七間（中央五間）敞廊，圓拱深深凹進去、前面細長列柱、每間一座小陽台，兩端壁龕有立像；三層簷口、石欄杆上一整排作曲家白石像；上面退縮一層，再上去是灰藍色的陡屋頂，屋脊有鐵花欄杆和尖飾。',
 views:[[.4,.2],[-.7,.3],{az:0,el:.08,d:60,t:[0,12,10]}],
 build(G,hi){const w='#aa9f89',fr='#c8bda6',tr=M('#c4b9a2',{r:.9}),wh=M('#ddd6c6',{r:.9}),st=E.st(w,{b:.7}),rf=E.rf('lead','#6a7c84'),ir=M('#4b5d62',{r:.6,m:.2}),wd='#43362c',gl=['#262b30','#525f66'],Z=8.6;
  E.box(G,46,.4,26.6,E.st('#a59b88',{b:.8}),0,0,0);
  const f=(k,H,W0)=>E.fac('bo_'+k,W0,H,hi?20:10,(f,W,H)=>{f.wall(w,1.1);f.ashlar(.4,8,.7,1.5,.12,.36);f.win(W/2,1.3,1.7,3.4,{fr,fw:.24,m:wd,gl,ped:'flat'});f.band(8,.8,fr);f.win(W/2,9.8,2.1,6,{a:1,fr,fw:.34,m:wd,g:[2,3],gl,key:1,bal:1});f.pil(.1,.8,9,17,fr);f.pil(W-.1,.8,9,17,fr);f.band(H-2.8,.6,fr);f.band(H-1.2,1,fr);f.streak(5,.14)});
  const fs=f('s',20,5.2);E.bx(G,31,20,21,fs,0,.4,Z-10.5,0,5.2);E.cor(G,31,21,20.2,1.2,1.4,tr,0,Z-10.5);
  for(const s of[-1,1]){E.bx(G,8.4,17.4,16.6,f('w',17.4,5.4),s*18.6,.4,-3.6,0,5.4);E.cor(G,8.4,16.6,17.6,.9,1.1,tr,s*18.6,-3.6);bal(G,hi,s*15.6,4.7,s*22.8,4.7,18.7,tr,1.1);bal(G,hi,s*22.8,4.7,s*22.8,-11.6,18.7,tr,1.1);E.roofH(G,7,15,3,rf,s*18.4,18.7,-3.6,0,[2.4,9],4);if(hi)for(const x of[16.4,22.4])E.pinn(G,s*x,19.8,4.7,.42,2.3,tr,null,6);E.box(G,2.6,5.2,.3,tr,s*18.6,.4,4.9);E.box(G,1.9,4.2,.2,M('#5a4030'),s*18.6,.4,5.05)}
  // 正面：粗石一樓、二樓真凹廊
  E.face(G,31,20,E.fac('bo_f',31,20,hi?16.5:8.2,(f,W,H)=>{f.wall(w,1);f.rust(.2,7.8,.74,.42);f.ashlar(.2,7.8,.74,1.6,.1,.1);const c=W/2;for(const x of[-12.6,12.6]){f.win(c+x,1.6,1.5,2.4,{fr,m:wd,gl});f.win(c+x,5,1.3,1.6,{fr,m:wd,gl});f.win(c+x,10.4,2.1,5,{a:1,fr,fw:.34,m:'#8f8570',gl:['#7d735f','#978b75'],g:[1,1],key:1})}for(let i=0;i<5;i++)f.win(c-8+i*4,.2,2.4,5.6,{a:1,fr,fw:.3,m:wd,gl:['#241d19','#4d3f34'],sill:0});f.band(7.9,.8,fr);f.band(17.2,.5,fr)}),0,.4,Z+.03);
  E.box(G,21,9.2,.3,M('#6d6351'),0,8.9,Z+.1);const a=E.arcade(20.6,8.8,5,2.9,7.6,.4);for(let i=0;i<5;i++){const x=-8.24+i*4.12;E.face(G,2.7,7.2,E.fac('bo_l',2.7,7.2,hi?22:11,(f,W,H)=>{f.wall('#8a7f69',1);f.win(W/2,.4,1.7,5.4,{a:1,fr:'#a69a80',fw:.24,m:wd,g:[2,3],gl})}),x,9.2,Z+.28)}E.ext(G,a.pts,1.5,st,0,9.1,Z+1.05,0,a.holes);
  for(let i=0;i<5;i++){const x=-8.24+i*4.12;archi(G,hi,x,9.5,Z+1.84,2.9,7.6,tr,.2);if(hi)E.box(G,.6,.9,.4,tr,x,16.7,Z+1.9);E.box(G,3,.3,1.6,tr,x,9,Z+2.5);bal(G,hi,x-1.4,Z+3.2,x+1.4,Z+3.2,9.3,tr,1);if(hi)for(const q of[-1,1])E.box(G,.3,.9,.8,tr,x+q*1.1,8.2,Z+2.2)}
  for(let i=0;i<=5;i++){const x=-10.3+i*4.12;E.bk(G,1.1,1.3,1.1,tr,x,8.8,Z+2.3);E.colm(G,x,10.1,Z+2.3,.42,7.6,tr,12,1)}for(const s of[-1,1])for(const x of[11,14.6]){E.bk(G,1.1,1.3,.9,tr,s*x,8.8,Z+.5);E.colm(G,s*x,10.1,Z+.55,.42,7.6,tr,10,1)}
  if(hi)for(const s of[-1,1])E.statue(G,s*12.8,10.8,Z+.6,3.6,wh,0,{s});
  E.box(G,31.6,1.6,4,E.st(fr),0,17.8,Z+.8);if(hi)for(let i=0;i<40;i++)E.box(G,.42,.5,.7,tr,-15.4+i*.79,19.2,Z+3);E.cor(G,31.4,5.6,19.4,.9,1.4,tr,0,Z+.2);
  // 欄杆與作曲家像、退縮的上層、灰藍陡屋頂
  bal(G,hi,-15.4,Z+2.8,15.4,Z+2.8,20.8,tr,1.3);for(const s of[-1,1])bal(G,hi,s*15.4,Z+2.8,s*15.4,Z-20,20.8,tr,1.3);for(let i=0;i<8;i++){const x=-14.4+i*4.11;E.box(G,1,.4,1,tr,x,22,Z+2.8);E.statue(G,x,22.4,Z+2.8,2.7,wh,(i-3.5)*-.06,{s:i%2?1:-1})}for(const s of[-1,1])for(let i=0;i<4;i++)E.statue(G,s*15.4,22.2,Z-2-i*4.6,2.6,wh,s*PI/2);if(hi)for(const s of[-1,1])E.pinn(G,s*16,20.8,Z+2.9,.5,4.2,tr,null,4);
  E.bx(G,25,4.6,16,E.fac('bo_t',3.6,4.6,hi?18:9,(f,W,H)=>{f.wall(w,1);f.win(W/2,1,1.6,2.4,{fr,m:wd,gl});f.pil(0,.5,.3,H-.8,fr);f.pil(W,.5,.3,H-.8,fr);f.band(H-.7,.6,fr)}),0,20.8,Z-9.4,0,3.6);E.cor(G,25,16,25.4,.7,.8,tr,0,Z-9.4);bal(G,hi,-12.4,Z-1.5,12.4,Z-1.5,26.2,tr,1);
  E.roofH(G,23.4,14.4,5.2,rf,0,26.2,Z-9.4,0,[14.4,5.4],4);E.box(G,14.8,.4,5.8,ir,0,31.3,Z-9.4);if(hi){for(const s of[-1,1]){for(let i=0;i<=16;i++)E.box(G,.1,1.1,.1,ir,-7.2+i*.9,31.6,Z-9.4+s*2.7);E.box(G,14.6,.14,.14,ir,0,32.6,Z-9.4+s*2.7);for(const q of[-1,1]){E.seg(G,[s*7.2,31.6,Z-9.4+q*2.7],[s*7.2,35,Z-9.4+q*2.7],.12,ir,4);E.sphere(G,.3,ir,s*7.2,33.4,Z-9.4+q*2.7,6)}}for(let i=0;i<5;i++){const g=new THREE.Group();E.ext(g,E.arch(-.7,1.4,.9,6),1.2,tr,0,0,0);E.disc(g,.42,M('#33393c'),0,.9,.62,0,10);g.position.set(-8+i*4,26.9,Z-3.2);G.add(g)}}else for(const s of[-1,1])E.cone(G,.3,3,4,ir,s*7.2,31.4,Z-9.4);
  // 馬車門廊：三拱、花台欄杆
  const pz=13;E.box(G,17,.9,4.6,tr,0,7.7,pz-2.3);const p=E.arcade(16.4,7.3,3,3.7,6.4,0);E.ext(G,p.pts,1.2,st,0,.4,pz-.8,0,p.holes);for(const s of[-1,1]){E.box(G,1.2,7.3,3.4,st,s*7.6,.4,pz-2.4);if(hi)E.statue(G,s*13.4,1.6,Z+1,2.8,wh,0,{s})}for(let i=0;i<4;i++){const x=-7.6+i*5.07;E.colm(G,x,.4,pz-.1,.36,7.2,tr,10)}for(let i=0;i<3;i++)archi(G,hi,-5.47+i*5.47,.4,pz-.18,3.7,6.4,tr,.2);bal(G,hi,-8.3,pz-.1,8.3,pz-.1,8.6,tr,1);
  if(hi){for(const s of[-1,1])for(const x of[4,8])E.urn(G,hi,s*x,9.7,pz-.1,.7,tr);for(const s of[-1,1]){E.lampp(G,s*10.6,.4,pz-1.4,4.4)}for(const [x,c]of[[-3,'#5b6472'],[2.4,'#7a4f45'],[14,'#5d6b52']])E.statue(G,x,.4,pz-.3,1.72,M(c),x);const fl=M('#a8443f',{r:1}),lf=M('#5a7a48',{r:1});for(let i=0;i<9;i++)E.sphere(G,.34,i%2?fl:lf,-6.4+i*1.6,9.75,pz-.2,5)}
 }});

// ---------- 斯洛伐克國家劇院（舊館） ----------
E.add({id:'k_snd',key:'斯洛伐克國家劇院',city:'k',cat:'bldg',name:'斯洛伐克國家劇院（舊館）',nameEn:'Slovak National Theatre',
 real:'照片重點：奶油黃的新文藝復興劇院；一、二樓是紅褐與米白相間的橫紋石；中央一段圓弧往前凸，柱廊門口、二樓敞廊、上面小圓窗半身像與金色館名；頂上一座銀灰色方圓頂，前緣一組青銅群像；兩側各三排窗，屋頂欄杆上放石瓶；門前有甘尼米德噴泉（大鷹馱著少年）和草地、花圃、路燈。',
 views:[[.3,.18],[-.7,.3],{az:0,el:.1,d:64,t:[0,12,8]}],
 build(G,hi){const w='#e6d69c',fr='#f3ead0',tr=M('#efe6cb',{r:.9}),zn=E.rf('lead','#a3abb0'),bz=brz(),wd='#5a4c3c',gl=['#333b43','#6d7d88'],Z=8;
  E.box(G,54,.3,46,E.cobble('#a69e90'),0,0,0);
  const rs=(f,W,h)=>{f.R(0,0,W,h,'#efe5cc');for(let y=.9;y<h-.2;y+=.9){f.R(0,y,W,.52,'#c0906a');f.R(0,y+.52,W,.05,'rgba(90,60,40,.4)')}};
  const fc=E.fac('ks_a',5,20,hi?20:10,(f,W,H)=>{f.wall(w,.9);rs(f,W,8.2);f.R(0,0,W,.9,'#cdbfa2');f.win(W/2,1.5,1.6,2.4,{fr,fw:.2,m:wd,gl});f.win(W/2,5.4,1.6,1.7,{fr,fw:.2,m:wd,gl});f.band(8,.6,fr);f.win(W/2,9.5,1.8,3.6,{fr,fw:.28,m:wd,g:[2,2],gl,ped:'seg',ph:.5});f.band(14.7,.3,fr);f.win(W/2,15.6,1.6,2.2,{fr,fw:.22,m:wd,gl});f.pil(0,.7,8.7,H-1.3,fr);f.pil(W,.7,8.7,H-1.3,fr);f.band(H-1.2,1,fr)});
  E.bx(G,50,20,28,fc,0,.3,Z-15,0,5);E.cor(G,50,28,20.2,1,1.2,tr,0,Z-15);E.roofH(G,46,24,3,E.rf('lead','#8d979c'),0,21.4,Z-15,0,[34,10],4);for(const s of[-1,1]){bal(G,hi,s*10,Z-1.2,s*24.6,Z-1.2,21.4,tr,1.2);bal(G,hi,s*24.6,Z-1.2,s*24.6,Z-28.6,21.4,tr,1.2);for(const x of hi?[13,17,21,24.4]:[13,24.4])urn(G,hi,s*x,22.6,Z-1.2,1.1,tr)}
  // 中央圓弧凸出體：弧面立面、柱廊
  const R=13,cz=Z-6.4,A=.86,arcP=(r,n)=>Array.from({length:n+1},(_,i)=>{const a=-A+i/n*A*2;return[sin(a)*r,cz+cos(a)*r]}),n=hi?20:8;
  const sw=(r,y,h,mat,u)=>E.surf(G,n,1,(a,v)=>{const q=A-a*A*2;return[sin(q)*r,y+v*h,cz+cos(q)*r]},mat,-u,1);
  sw(R-3,.3,8.4,E.fac('ks_d',5,8.4,hi?20:10,(f,W,H)=>{f.wall('#d9c99a',.8);f.win(W/2,.1,2.6,5.8,{a:1,fr,m:'#4e3a2b',gl:['#33271f','#6a5442'],sill:0});f.band(7.2,.8,fr)}),3);
  sw(R-2.4,9.4,8,E.fac('ks_l',5,8,hi?20:10,(f,W,H)=>{f.wall('#d6c48c',.9);f.win(W/2,.3,2.4,6.4,{a:1,fr,fw:.3,m:wd,g:[2,3],gl})}),3);
  E.mould(G,arcP(R,n),[[-3,0],[.3,0],[.5,.5],[.5,1],[-3,1]],tr,8.6,true);E.mould(G,arcP(R,n),[[-3,0],[.2,0],[.6,.6],[1,1.2],[1,1.7],[-3,1.7]],tr,17.2,true);
  for(let i=0;i<4;i++){const a=(-.72+i*.48);for(const q of hi?[-.045,.045]:[0]){E.colm(G,sin(a+q)*(R-.4),.3,cz+cos(a+q)*(R-.4),.46,8.3,tr,12);E.colm(G,sin(a+q)*(R-.4),9.6,cz+cos(a+q)*(R-.4),.42,7.6,tr,12,1)}}
  for(let i=0;i<3;i++){const a0=-.62+i*.48,a1=a0+.28;const r=R-.1;for(let k=0;k<(hi?3:1);k++){const N=hi?3:1,b0=a0+(a1-a0)*k/N,b1=a0+(a1-a0)*(k+1)/N;bal(G,hi,sin(b0)*r,cz+cos(b0)*r,sin(b1)*r,cz+cos(b1)*r,9.6,tr,1)}}
  // 弧形上層：圓窗半身像、館名、銀灰方圓頂
  sw(R-.6,18.9,5.4,E.fac('ks_u',22,5.4,hi?22:11,(f,W,H)=>{f.wall(w,.8);f.band(0,.3,fr);for(let i=0;i<3;i++){const x=W/2+(i-1)*6.1;f.circ(x,2.3,1.35,fr);f.circ(x,2.3,1.02,'#4e463a');f.circ(x,2.35,.5,'#cdbf9e');f.R(x-.45,1.35,.9,.6,'#cdbf9e')}for(const x of[1.6,8,14,20.4])f.pil(x,.9,.3,4.2,fr);f.band(H-1.1,1,fr)}),1);
  E.mould(G,arcP(R-.6,n),[[-2,0],[.3,0],[.9,.6],[.9,1.1],[-6,1.1]],tr,24.2,true);sw(R-.9,25.2,1.9,E.fac('ks_n',22,1.9,hi?22:11,(f,W,H)=>{f.wall(fr,.6);f.text('SLOVENSKÉ NÁRODNÉ DIVADLO',W/2,H/2,.95,'#a5792c');f.band(H-.3,.25,fr)}),1);E.mould(G,arcP(R-.9,n),[[0,0],[.5,.3],[.5,.6],[-6,.6]],tr,27.1,true);
  E.bk(G,21,7.4,14,E.st(w),0,20.4,Z-9);E.cor(G,21,14,27.2,.5,.6,tr,0,Z-9);
  {const L=20.4,D=13.6,H=6.4,m=hi?9:5,P=[],U=[];const q=(a,b,c,d,u)=>[a,b,c,a,c,d].forEach((v,i)=>{P.push(...v);U.push([0,1,1,0,1,0][i]*u,[0,0,1,0,1,1][i])});const p=i=>{const a=i/m*PI/2;return[(1-cos(a))*4.6,sin(a)*H]};for(let i=0;i<m;i++){const[k0,y0]=p(i),[k1,y1]=p(i+1),X0=L/2-k0,X1=L/2-k1,Z0=D/2-k0,Z1=D/2-k1;q([-X0,y0,Z0],[X0,y0,Z0],[X1,y1,Z1],[-X1,y1,Z1],5);q([X0,y0,Z0],[X0,y0,-Z0],[X1,y1,-Z1],[X1,y1,Z1],3);q([X0,y0,-Z0],[-X0,y0,-Z0],[-X1,y1,-Z1],[X1,y1,-Z1],5);q([-X0,y0,-Z0],[-X0,y0,Z0],[-X1,y1,Z1],[-X1,y1,-Z1],3)}const X=L/2-4.6,z=D/2-4.6;q([-X,H,z],[X,H,z],[X,H,-z],[-X,H,-z],3);E.put(G,E.geo(P,U),zn,0,27.8,Z-9);
   if(!hi)for(const s of[-1,1])E.box(G,.3,3.8,.3,zn,s*X,34.2,Z-9);
   if(hi){for(const s of[-1,1]){E.box(G,.25,.8,z*2,zn,s*X,34.2,Z-9);E.box(G,X*2,.8,.25,zn,0,34.2,Z-9+s*z);E.seg(G,[s*X,34.2,Z-9],[s*X,38,Z-9],.1,zn,4);E.disc(G,.8,tr,s*6.2,30.4,Z-2.7,0,14).rotation.x=-.4}}}
  // 頂上青銅群像
  E.box(G,5.4,1,2,tr,0,27.7,cz+R-2.4);if(hi){E.statue(G,0,28.7,cz+R-2.4,4.2,bz,0,{up:1});for(const s of[-1,1]){E.statue(G,s*1.7,28.7,cz+R-2.2,3,bz,s*.5,{s});E.sphere(G,.7,bz,s*2.6,29.1,cz+R-2.2,6);E.statue(G,s*8.6,27.7,cz+R-4.6,3,bz,s*.3,{s})}}else{for(const [x,h]of[[-1.8,3],[0,4.2],[1.8,3]])silM(G,x,28.7,cz+R-2.4,h,bz)}
  // 甘尼米德噴泉
  const gz=18.4,wt=M('#6f9aa6',{r:.25}),sn=E.st('#c9c1ae');E.lathe(G,[[5,0],[5.2,.5],[4.9,1],[4.5,1],[4.5,.5],[0,.5]],hi?28:10,sn,0,.3,gz);E.disc(G,4.5,wt,0,1.12,gz,0,hi?28:10).rotation.x=-PI/2;E.lathe(G,[[1.1,0],[.7,1],[.55,2.4],[.8,2.8],[2.3,3.2],[2.4,3.4],[.5,3.3],[.45,4.2],[.7,4.4],[0,4.5]],hi?16:6,sn,0,.8,gz);
  if(hi){E.sphere(G,.55,bz,0,5.7,gz,8).scale.z=1.5;for(const s of[-1,1]){E.ext(G,[[0,0],[2.4,1.2],[3,.5],[2.2,-.1],[1,-.4]].map(p=>[s*p[0],p[1]]),.18,bz,0,5.8,gz);for(let i=0;i<2;i++)E.statue(G,s*2.2,1.2,gz+(i?1.7:-1.7),1.3,bz,s)}E.statue(G,.1,6,gz-.1,1.8,bz,0,{up:1});for(let i=0;i<8;i++){const a=i/8*PI*2;E.seg(G,[sin(a)*2.3,4.1,gz+cos(a)*2.3],[sin(a)*3.4,1.2,gz+cos(a)*3.4],.05,M('#cfe3ea',{r:.3}),3)}}else silM(G,0,5,gz,3,bz,1);
  // 草地花圃、路燈
  const gs=E.grass('#6f8f4c');for(const s of[-1,1]){E.box(G,13,.25,8.6,gs,s*15,.3,16);if(hi){for(let i=0;i<9;i++)E.sphere(G,.42,M(i%2?'#b8433c':'#d8784c',{r:1}),s*(9.4+i*1.4),.7,12.4,5);E.lampp(G,s*10.4,.5,12.6,5);E.lampp(G,s*20.6,.5,12.6,5);E.box(G,.1,7,.1,M('#8a8f92'),s*8.4,.3,11.6)}E.tr(G,s*19.6,.4,17.6,6,0,s+3)}
  if(hi)for(const [x,c]of[[-5.5,'#5b6472'],[5,'#7a4f45'],[7.6,'#5d6b52']])E.statue(G,x,.3,14.4,1.72,M(c),x);
 }});

// ---------- 巴洛克城堡劇院（克魯姆洛夫） ----------
E.add({id:'c_theatre',key:'巴洛克城堡劇院',city:'c',cat:'bldg',name:'巴洛克城堡劇院',nameEn:'Baroque Castle Theatre',
 real:'照片重點：城堡第五庭院裡一長條樸素的白灰泥建築，牆角畫灰色假石塊，小方窗稀疏排列，陡屋頂鋪灰褐色木瓦、兩排小老虎窗；一端接著三層樓的連接廊：白底灰框的假木架與方格畫，底下三個圓拱通道；門前是碎石庭院、雲杉與開拱窗的矮石牆。只畫實際外觀：白牆上刻淺淺的石塊線、灰色牆腳、樸素石框木門。',
 views:[[.3,.2],[-.6,.3],{az:0,el:.08,d:52,t:[4,9,8]}],
 build(G,hi){const w='#ece6d8',gq='#9a978f',tr=M('#e4ddcd',{r:.9}),wh=E.st(w),rf=E.rf('slate','#6a5f55'),wd='#2f2a26',gl=['#2b2f33','#50585e'],Z=1;
  E.box(G,50,.3,27.6,E.st('#c0b49a'),0,0,0);
  const LX=6,LW=36.8,D=14,H=12.8;// 主屋
  const f=E.fac('ct_a',4.6,H,hi?22:11,(f,W,H)=>{f.wall(w,1.1);f.ashlar(1.5,H-.6,.85,1.7,.03,.12);f.R(0,0,W,1.5,'#aaa79e');f.R(0,1.46,W,.08,'#8f8c84');f.win(W/2,2.4,1.05,1.05,{fr:'#d6d0c2',fw:.12,m:wd,g:[2,2],gl});f.win(W/2,6.9,1.25,1.7,{fr:'#d6d0c2',fw:.14,m:wd,g:[2,2],gl});f.band(H-.5,.4,'#ddd6c6');f.streak(5,.12)});
  E.bx(G,LW,H,D,f,LX,.3,Z-D/2,0,4.6);E.cor(G,LW,D,H+.3,.5,.5,tr,LX,Z-D/2);
  // 牆角灰色假石塊
  const qn=E.fac('ct_q',1.6,H,hi?24:12,(f,W,H)=>{f.wall(w,1);for(let i=0;i<H/.8;i++){f.R(0,i*.8+.05,i%2?1.5:1,.7,gq);f.R(.1,i*.8+.13,i%2?1.3:.8,.54,'#d2cdc0')}});for(const s of[-1,1])E.face(G,1.6,H,qn,LX+s*(LW/2-.8),.3,Z+.03,0,s>0?-1:1);
  E.roofH(G,LW+1.2,D+1.2,11,rf,LX,H+.8,Z-D/2,0,[LW-9,.6],3.4);E.box(G,LW-8.6,.35,.8,M('#8a5a48'),LX,H+11.6,Z-D/2);
  const dm=(x,y,z)=>{const g=new THREE.Group();E.box(g,1.5,1.2,2,wh,0,0,-.6);E.box(g,.9,.75,.08,M(wd),0,.24,.44);E.roofG(g,2.4,1.9,1,rf,0,1.2,-.5,PI/2,3,wh);g.position.set(x,y,z);G.add(g)};if(hi)for(let i=0;i<7;i++){dm(LX-15+i*5,H+2.1,Z-1.1);if(i<6)dm(LX-12.5+i*5,H+5.8,Z-3.4)}else for(let i=0;i<7;i++){E.box(G,1.5,1.2,2,wh,LX-15+i*5,H+2.1,Z-1.7);E.box(G,.9,.75,.1,M(wd),LX-15+i*5,H+2.35,Z-.68);E.roofG(G,2.4,1.9,1,rf,LX-15+i*5,H+3.3,Z-1.6,PI/2,3,wh)}
  for(const x of[-5,17]){E.box(G,1.5,4,1.5,tr,x,H+8.6,Z-D/2-1.4);E.box(G,1.9,.4,1.9,M('#8a5a48'),x,H+12.5,Z-D/2-1.4)}
  // 樸素的石框木門與小側門、門前一階石板
  const door=(x,w,h,ar)=>{const o=ar?E.arch(-w/2-.35,w+.7,h-w/2+.2,8):[[-w/2-.35,0],[-w/2-.35,h+.35],[w/2+.35,h+.35],[w/2+.35,0]];E.ext(G,ar?o:o.slice().reverse(),.34,M('#b9b4a6',{r:.9}),x,.3,Z+.1);E.facS(G,ar?E.arch(-w/2,w,h-w/2,hi?8:5).slice().reverse():[[-w/2,0],[w/2,0],[w/2,h],[-w/2,h]],-w/2,w,h,E.fac('ct_d'+w,w,h,hi?40:20,(f,W,H)=>{f.R(0,0,W,H,'#6b4e36');for(let i=0;i<8;i++)f.R(i*W/8,0,.05,H,'rgba(30,20,12,.45)');f.R(W/2-.04,0,.08,H,'#33241a');for(const y of[.5,H*.45,H*.74])f.R(0,y,W,.1,'rgba(40,28,18,.55)');f.circ(W/2+.22,H*.38,.08,'#c9a86a')}),x,.32,Z+.29);E.box(G,w+1.4,.18,1.2,M('#aaa496',{r:.9}),x,.3,Z+.6)};
  door(LX-2,2.6,4.2,1);door(LX+12,1.3,2.5,0);if(hi)for(const s of[-1,1])E.cyl(G,.16,.2,.5,6,M('#3d4742',{r:.6}),LX-2+s*2.3,3.6,Z+.3);
  // 連接廊：白底灰框、方格畫、底下圓拱
  const cx=-18.6,cw=12.4,cf=E.fac('ct_c',cw,8.6,hi?26:13,(f,W,H)=>{f.wall('#efeadd',1);for(let r=0;r<2;r++){const y=.3+r*4.2;for(let i=0;i<6;i++){const x=.4+i*2.08;if(i%2===0){f.R(x,y+.2,1.7,3.4,'#8f908c');f.R(x+.18,y+.38,1.34,3.04,'#efeadd');f.R(x+.4,y+.9,.9,.9,'#8f908c');f.R(x+.56,y+1.06,.58,.58,'#efeadd')}else for(let k=0;k<4;k++)f.R(x+.1+k*.45,y+.2,.2,3.4,'#9b9c98')}for(const x of[3.2,9.6])f.win(x,y+1.2,.85,1.2,{fr:'#8f908c',fw:.12,m:wd,gl});f.R(0,y+3.8,W,.3,'#8f908c')}});
  const ca=E.arcade(cw,5.6,3,3.1,4.8,0);E.ext(G,ca.pts,7,E.st('#ece6d8'),cx,.3,Z-5.5,0,ca.holes);if(hi)for(let i=0;i<3;i++)E.tube(G,Array.from({length:11},(_,k)=>{const a=k/10*PI;return[cx+(i-1)*cw/3+cos(a)*1.7,3.5+sin(a)*1.7,Z-1.96]}),.14,M(gq),4);E.bx(G,cw,8.6,7,cf,cx,5.9,Z-5.5,0,cw);E.cor(G,cw,7,14.5,.4,.4,tr,cx,Z-5.5);E.roofG(G,cw+.4,8.4,3.6,rf,cx,14.9,Z-5.5,0,3.4,wh);
  // 庭院：雲杉、矮石牆（開拱窗）、長椅
  E.tr(G,20.6,.3,Z+6.6,12.5,'con',5);const wl=E.arcade(15,2.6,5,1.5,1.9,.5);E.ext(G,wl.pts,.9,E.st('#b7ae99',{b:.6}),-17,.3,12.9,0,wl.holes);E.box(G,15.6,.3,1.3,E.st('#a59c88'),-17,2.9,12.9);E.box(G,8.6,.14,8,E.grass('#6f8c4c'),20.4,.28,Z+7);
  if(hi){for(const x of[-6,14]){E.box(G,2.2,.12,.6,M('#7a5a3c'),x,.8,11);for(const q of[-.8,.8])E.box(G,.12,.5,.5,M('#4b4f50'),x+q,.3,11)}for(const [x,z,c]of[[-1,8,'#5b6472'],[8,10,'#7a4f45'],[10,8,'#5d6b52'],[-14,7,'#6d5d74']])E.statue(G,x,.3,z,1.7,M(c),x)}
 }});
})();
