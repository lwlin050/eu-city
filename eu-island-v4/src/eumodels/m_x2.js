// 放大過的 14 座景點（照實景照片與實際比例重畫，正面朝 +z；只畫實際看得到的外觀）
(function(){const E=EU,M=E.M,PI=Math.PI,sin=Math.sin,cos=Math.cos,bal=E.bal,urn=E.urn;
// 弧形牆：沿圓弧貼立面，rep=整段貼圖重複數，inn=true 朝圓心
const cw=(G,hi,cx,cz,r,a0,a1,y,h,mat,rep,inn,n)=>{n=n||(hi?18:9);const P=[],U=[],N=[];for(let i=0;i<n;i++){const A=a0+(a1-a0)*i/n,B=a0+(a1-a0)*(i+1)/n,p=(a,yy)=>[cx+sin(a)*r,yy,cz-cos(a)*r],s=inn?-1:1,nn=a=>[sin(a)*s,0,-cos(a)*s];const q=inn?[[A,0],[B,0],[B,1],[A,0],[B,1],[A,1]]:[[A,0],[B,1],[B,0],[A,0],[A,1],[B,1]];for(const [a,v] of q){P.push(...p(a,y+v*h));N.push(...nn(a));U.push((a-a0)/(a1-a0)*rep,v)}}return E.put(G,E.geo(P,U,N),mat,0,0,0)};
// 弧形水平帶（簷口、屋面、地坪）：內外半徑與高度各自給
const cr=(G,hi,cx,cz,r0,y0,r1,y1,a0,a1,mat,n,s)=>{n=n||(hi?18:9);s=s||4;const P=[],U=[],L=Math.hypot(r1-r0,y1-y0)/s;for(let i=0;i<n;i++){const A=a0+(a1-a0)*i/n,B=a0+(a1-a0)*(i+1)/n,p=(a,k)=>[cx+sin(a)*(k?r1:r0),k?y1:y0,cz-cos(a)*(k?r1:r0)];for(const [a,k] of [[A,0],[B,0],[B,1],[A,0],[B,1],[A,1]]){P.push(...p(a,k));U.push((a-a0)*r0/s,k*L)}}return E.put(G,E.geo(P,U),mat,0,0,0)};
// 尖拱連拱
const parc=(W,H,n,ow,oh,base)=>{const hs=[],st=W/n;for(let i=0;i<n;i++){const c=-W/2+st*(i+.5),w=ow/2,s=oh-ow*.85,b=base||0;hs.push([[c-w,b],[c-w,b+s],[c-w*.8,b+s+ow*.42],[c-w*.42,b+s+ow*.7],[c,b+oh],[c+w*.42,b+s+ow*.7],[c+w*.8,b+s+ow*.42],[c+w,b+s],[c+w,b]])}return{pts:[[-W/2,0],[W/2,0],[W/2,H],[-W/2,H]],holes:hs}};
const ppl=(G,hi,L)=>{if(hi)for(const [x,z,c]of L)E.statue(G,x,.35,z,1.75,M(c),x)};

E._cw=cw;E._cr=cr;E._parc=parc;E._ppl=ppl;
// ---------- 上美景宮 ----------
E.add({id:'v_belvedere',key:'美景宮 Belvedere',city:'v',cat:'bldg',name:'上美景宮',nameEn:'Upper Belvedere',
 real:'照片重點：奶白色巴洛克宮殿很寬；中間主體三層、兩翼兩層、兩端各一座八角亭頂著銅綠圓頂；正中是三扇大圓拱玻璃門的門廳，上面波浪形山牆和金色徽章，再上去是深灰的高屋頂；主體左右各一座銅綠色四坡屋頂，簷口整排石像與欄杆；前面是大水池。',
 views:[[.25,.16],[-.7,.35],{az:0,el:.07,d:62,t:[0,10,0]}],
 build(G,hi){const w='#efe6d3',fr='#fbf6ea',tr=M('#f6f0e1',{r:.9}),cp=E.rf('copper','#8fc0ab'),cpd=M('#7dae9a',{r:.65,m:.1}),dk=E.rf('slate','#4c5453'),wd='#5a4a3c',gl=['#3a444c','#6f808b'],gd=E.gold(),pp=hi?22:11,Z=1;
  E.pave(G,118,35,.3,E.cobble('#cfc4ad'),0,0);
  const mk=(k,W,H,up)=>E.fac('be_'+k,W,H,pp,(f,W,H)=>{f.wall(w,.7);f.R(0,0,W,1.1,E.shade(w,-.16));f.win(W/2,.5,1.3,1.2,{fr,fw:.12,m:wd,gl,g:[2,1],sill:0});f.band(2.2,.4,fr);f.win(W/2,3.5,1.75,3.9,{fr,fw:.26,m:'#8a7560',gl,g:[2,3],ped:'seg',ph:.5});f.R(W/2-1,2.7,2,.6,E.shade(w,.4));f.pil(.12,.75,2.8,H-1.2,fr);f.pil(W-.12,.75,2.8,H-1.2,fr);if(up){f.band(10.3,.7,fr);f.win(W/2,12.2,1.6,2.9,{fr,fw:.24,m:'#8a7560',gl,g:[2,2],ped:'flat'});f.R(W/2-1,16,2,.7,E.shade(w,.3))}f.band(H-1,.9,fr);f.fade(H-2,1,0,.12)});
  const f2=mk('m',3.9,18.6,1),f1=mk('w',3.9,11.4,0);
  // 兩翼、中間主體
  for(const s of[-1,1]){E.bx(G,18,11.4,15,f1,s*41,.3,Z-8,0,3.9);E.cor(G,18,15,11.5,.55,.8,tr,s*41,Z-8);E.roofH(G,17.4,14,3.2,cp,s*41,12.3,Z-8,0,[10,4],4);bal(G,hi,s*32.4,Z-.4,s*49.6,Z-.4,12.3,tr,1);
   E.bx(G,20,18.6,18,f2,s*22,.3,Z-8,0,3.9);E.cor(G,20,18,18.7,.7,1,tr,s*22,Z-8);E.roofH(G,18.6,16.4,5.2,cp,s*22,19.6,Z-8,0,[11.5,7.6],4);E.box(G,11.9,.5,8,cpd,s*22,24.7,Z-8);bal(G,hi,s*12.2,Z+1.1,s*31.9,Z+1.1,19.7,tr,1.2);bal(G,hi,s*31.9,Z+1.1,s*31.9,Z-17,19.7,tr,1.2);
   if(hi){for(let i=0;i<6;i++)E.statue(G,s*(12.6+i*3.85),20.9,Z+1.1,2.2,tr,0,{s:i%2?1:-1});for(let i=0;i<4;i++)E.statue(G,s*(34+i*4.8),13.3,Z-.4,1.7,tr,0,{s:i%2?1:-1});for(let i=0;i<4;i++){const x=s*(16+i*4);E.box(G,1.4,1.7,1.2,tr,x,20,Z-.7);E.box(G,.8,1,.1,M('#434c50'),x,20.3,Z-.06);E.cyl(G,.7,.7,1.2,8,cpd,x,21.6,Z-.7).rotation.x=PI/2}for(const x of[17,27])E.box(G,3,1.3,1.2,tr,s*x,24.9,Z-8)}
   // 兩端八角亭
   const x=s*53,z=Z-7.5,r=6;E.surf(G,8,1,(u,v)=>{const a=-u*PI*2+PI/8;return[x+sin(a)*r,.3+v*12.6,z+cos(a)*r]},E.fac('be_o',4.6,12.6,pp,(f,W,H)=>{f.wall(w,.7);f.R(0,0,W,1.1,E.shade(w,-.16));f.band(2.2,.4,fr);f.win(W/2,3.4,1.9,5.2,{a:1,fr,fw:.28,m:'#8a7560',gl,g:[2,3],key:1});f.pil(.1,.8,2.8,H-1.2,fr);f.pil(W-.1,.8,2.8,H-1.2,fr);f.band(H-1,.9,fr)}),8,1);
   E.mould(G,E.ngon(r,8,x,z,PI/8),[[0,0],[.7,.5],[.7,.9],[0,.95]],tr,12.6);E.turn(G,[[6.1,0],[6.1,.7],[5.9,2],[5,4],[3.4,5.5],[1.3,6.3],[1.1,6.5],[1.1,7.5],[1.4,7.7],[.7,8.4],[.1,9.6]],hi?16:8,cp,x,13.4,z,8,2);if(hi){E.sphere(G,.4,gd,x,23.1,z,7);E.ribs(G,[[6.15,.7],[5.95,2],[5.05,4],[3.45,5.5],[1.3,6.35]],8,.14,cpd,x,13.4,z,PI/8,4)}}
  // 中央門廳：三扇大圓拱、三扇橢圓窗、波浪山牆與金徽章、深灰高屋頂
  E.bx(G,24.4,19.4,17,E.fac('be_cs',4,19.4,hi?14:7,(f,W,H)=>{f.wall(w,.7);f.band(10.3,.7,fr);f.band(H-1,.9,fr);f.pil(W/2,.9,2,H-1.2,fr)}),0,.3,Z-7.5,0,4);E.cor(G,24.4,17,19.5,.7,1,tr,0,Z-7.5);
  E.roofH(G,20,15,3,cp,0,20.4,Z-8,0,[15.4,10.6],4);E.box(G,15.6,1.1,10.8,tr,0,23.3,Z-8);E.roofH(G,16.8,11.8,4.8,dk,0,24.4,Z-8,0,[7,2.4],3.6);if(!hi)for(const s of[-1,1])E.cone(G,.5,2.6,4,cpd,s*3.4,29.1,Z-8);if(hi)for(const s of[-1,1]){E.lathe(G,[[.5,0],[.2,.4],[.45,1],[.1,1.9],[0,2.6]],7,cpd,s*3.4,29.1,Z-8);for(let i=0;i<3;i++)E.statue(G,s*(8.6-i*.1),20.6,Z-1-i*4,2.3,tr,0,{s})}
  const top=[];for(let i=0;i<=24;i++){const x=-11+22*i/24,t=Math.abs(x)/11;top.push([x,t>.62?12.4+1.2*(1-(t-.62)/.38):13.6+4.6*Math.pow(cos(t/.62*PI/2),.75)])}
  const sh=[[-11,0],...[],[11,0],...top.slice().reverse()];const X=[-5.6,0,5.6];
  E.ext(G,sh,2.2,E.st(w),0,.3,Z+2.6,0,hi?X.map(x=>E.arch(x-2.05,4.1,5.9,10)).map(a=>a.slice()):[]);E.facS(G,sh,-11,22,18.6,E.fac('be_f',22,18.6,hi?20:10,(f,W,H)=>{f.wall(w,.6);const c=W/2;for(const x of X){f.win(c+x,.05,4.1,7.95,{a:1,fr,fw:.4,m:'#4b5257',mw:.14,g:[4,5],gl:['#33424e','#7e97a6'],sill:0,key:1});f.c.save();f.c.translate(c+x,H-10.1);f.c.scale(1.55,1);f.circ(0,H,1.02,fr);f.circ(0,H,.72,'#47525a');f.c.restore()}for(const x of[-9.2,-2.8,2.8,9.2])f.pil(c+x,.95,.6,11,fr);f.band(11.4,.8,fr);f.circ(c,14.2,1.5,'#caa24a');f.circ(c,14.2,1.1,'#e6cd84');f.circ(c,14.2,.6,'#a4322c');f.poly([[c-1.2,15.6],[c+1.2,15.6],[c+.8,16.8],[c-.8,16.8]],'#caa24a');for(const s of[-1,1])f.line([[c+s*1.8,14],[c+s*3.6,13.2],[c+s*5,13]],E.shade(w,-.2),.5)}),0,.3,Z+3.74);
  E.tube(G,top.map(p=>[p[0],p[1]+.35,Z+3.5]),.42,tr,hi?5:3);if(hi)for(const x of[-10.6,-5,5,10.6])E.statue(G,x,Math.abs(x)>9?12.9:14.9,Z+3,2.1,tr,0,{s:x<0?1:-1});for(let i=0;i<3;i++)E.box(G,24-i,.14*(3-i),1.2,tr,0,.3,Z+5.4-i*.7);
  // 前庭水池、修剪的錐形樹與石護欄
  E.box(G,92,.5,8.6,M('#e3dac6',{r:.9}),0,.2,12);E.box(G,90.6,.08,7.4,M('#6f95a3',{r:.18,m:.1}),0,.8,12);
  const yw=M('#3f5a3c',{r:1});for(const s of[-1,1])for(const x of hi?[17,29,41]:[23,41])E.cone(G,1.1,3,hi?8:5,yw,s*x,.3,6.3);if(hi)for(const s of[-1,1]){bal(G,1,s*49,16,s*58,16,.3,tr,1.1);E.statue(G,s*50,.3,13,3,tr,0,{s,up:1})}
  ppl(G,hi,[[-8,6.8,'#5b6472'],[-6.6,7,'#7a4f45'],[12,6.6,'#5d6b52']]);
 }});

// ---------- 霍夫堡皇宮（英雄廣場上的新王宮） ----------
E.add({id:'v_hofburg',key:'霍夫堡皇宮',city:'v',cat:'bldg',name:'霍夫堡皇宮',nameEn:'Hofburg, Neue Burg',
 real:'照片重點：米灰色石材的新王宮往內彎成大弧形；下層粗石砌、一整排圓拱大窗，上層是一對一對高高的石柱撐起長長的簷口和石欄杆；正中往前凸、比兩邊高一截，下面大拱門、中間拱形陽台，屋頂是金色雙頭鷹和青銅武士；兩端方樓頂著銅綠屋頂；前面英雄廣場草地上有青銅騎馬像。',
 views:[[.25,.3],[-.75,.35],{az:0,el:.1,d:95,t:[0,14,0]}],
 build(G,hi){const w='#d2cab9',fr='#e4ddcd',tr=M('#ddd5c4',{r:.9}),st=E.st(w,{b:.9}),cp=E.rf('copper','#8dbba8'),bz=M('#4f7568',{r:.6,m:.25}),wd='#4a423a',gl=['#2e353b','#5d6a72'],gd=E.gold(),cz=28,R=56,A=1.06,A0=.165;
  E.pave(G,125,86,.3,E.cobble('#b9afa0'),0,0);
  const gr=E.grass('#6f9450');for(const s of[-1,1])E.pave(G,44,22,.5,gr,s*28,17);
  const lowT=E.fac('hb_l',6.4,13,hi?22:11,(f,W,H)=>{f.wall(w,1);f.rust(0,H-1,.85,.42);f.win(W/2,2.6,2.9,6.6,{a:1,fr,fw:.42,m:wd,g:[2,3],gl,key:1});f.R(0,0,W,1,E.shade(w,-.2));f.band(H-1.1,1,fr)});
  const upT=E.fac('hb_u',6.4,15,hi?20:10,(f,W,H)=>{f.wall(E.shade(w,-.1),1);f.win(W/2,1.5,2.4,5.6,{fr,fw:.32,m:wd,g:[2,3],gl,ped:'tri',ph:.6});f.win(W/2,9.6,1.8,2.4,{fr,fw:.22,m:wd,gl});f.fade(H-4,4,0,.34)});
  const blk=E.fac('hb_b',6.4,28,hi?14:7,(f,W,H)=>{f.wall(w,1);f.rust(0,12,.85,.4);f.win(W/2,2.6,2.6,6,{a:1,fr,fw:.4,m:wd,g:[2,3],gl,key:1});f.band(12,1,fr);f.win(W/2,14.6,2,4.8,{fr,fw:.3,m:wd,g:[2,3],gl,ped:'tri',ph:.6});f.win(W/2,22.6,1.7,2.2,{fr,fw:.22,m:wd,gl});f.pil(.2,1,13.2,26,fr);f.pil(W-.2,1,13.2,26,fr);f.band(H-1.1,1,fr)});
  // 弧形兩翼
  for(const s of[-1,1]){const a0=s>0?A0:-A,a1=s>0?A:-A0,n=8;cw(G,hi,0,cz,R,a0,a1,.3,13,lowT,n,1);cw(G,hi,0,cz,R+2.6,a0,a1,13.3,15,upT,n,1);cr(G,hi,0,cz,R-.5,13.3,R+2.8,13.4,a0,a1,tr);cr(G,hi,0,cz,R,12.6,R-.6,13.3,a0,a1,tr);
   cw(G,hi,0,cz,R+13,a0,a1,.3,29,blk,n,0);
   // 簷口
   cr(G,hi,0,cz,R+2.7,28,R-.2,28,a0,a1,tr);cw(G,hi,0,cz,R-.2,a0,a1,28,1.8,E.st(fr),n,1);cr(G,hi,0,cz,R-.2,29.6,R-1.3,30.5,a0,a1,tr);cr(G,hi,0,cz,R-1.3,30.6,R+13.2,30.6,a0,a1,E.rf('lead','#9aa09a'));cw(G,hi,0,cz,R-1.3,a0,a1,30.5,.3,tr,1,1);
   // 成對石柱
   for(let i=0;i<=n;i++)for(const q of hi?[-.021,.021]:[0]){const a=a0+(a1-a0)*i/n+q;if(a<a0-.001||a>a1+.001)continue;E.colm(G,sin(a)*(R+.55),13.4,cz-cos(a)*(R+.55),hi?.62:.9,14.6,tr,9,1)}
   // 欄杆與屋頂小石像
   const m=hi?10:5;for(let i=0;i<m;i++){const p=k=>{const a=a0+(a1-a0)*k/m;return[sin(a)*(R-.6),cz-cos(a)*(R-.6)]},P=p(i),Q=p(i+1);bal(G,hi,P[0],P[1],Q[0],Q[1],30.6,tr,1.5)}
   // 端樓
   const x=s*53.5,z=1.5;E.bx(G,17.6,30,25,E.fac('hb_e',5.9,30,hi?16:8,(f,W,H)=>{f.wall(w,1);f.rust(0,12.4,.85,.42);f.win(W/2,2.6,2.6,6,{a:1,fr,fw:.4,m:wd,g:[2,3],gl,key:1});f.band(12.6,1,fr);f.win(W/2,15,2.1,5.4,{fr,fw:.34,m:wd,g:[2,3],gl,ped:'tri',ph:.7});f.win(W/2,23.6,1.8,2.6,{fr,fw:.24,m:wd,gl});f.pil(.2,1.1,13.8,28,fr);f.pil(W-.2,1.1,13.8,28,fr);f.band(H-1.2,1.1,fr)}),x,.3,z,0,5.9);E.cor(G,17.6,25,30.3,1.2,1.5,tr,x,z);bal(G,hi,x-8.8,z+12.5,x+8.8,z+12.5,31.8,tr,1.5);bal(G,hi,x-s*8.8,z+12.5,x-s*8.8,z-12.5,31.8,tr,1.5);bal(G,hi,x+s*8.8,z+12.5,x+s*8.8,z-12.5,31.8,tr,1.5);E.roofH(G,15,22,5.4,cp,x,31.8,z,0,[6,13],4);if(hi){E.box(G,6.4,.4,13.4,bz,x,37.1,z);E.statue(G,x,37.3,z+5.6,4,bz,0,{s,up:1});for(const q of[-1,1])E.statue(G,x+q*7.8,33.3,z+12,2.8,tr,0,{s:q})}}
  // 正中凸出的大門樓
  const z0=cz-R-2,zf=z0+8.6;E.bx(G,21,41,20,E.fac('hb_cs',6.6,41,hi?10:5,(f,W,H)=>{f.wall(w,1);f.rust(0,12.6,.85,.42);f.band(12.8,1,fr);f.win(W/2,16,2.4,7,{a:1,fr,fw:.4,m:wd,gl});f.band(29,.9,fr);f.band(H-1.2,1.1,fr)}),0,.3,z0-1.4,0,6.6);
  E.face(G,21,41,E.fac('hb_c',21,41,hi?13:6.5,(f,W,H)=>{f.wall(w,1);f.rust(0,12.6,.85,.42);const c=W/2;f.win(c,.1,5,9.6,{a:1,fr,fw:.6,m:'#3b2e25',g:[2,3],gl:['#241d18','#4a3a2e'],sill:0,key:1});for(const s of[-1,1])f.win(c+s*7.2,2.4,2.5,6.4,{a:1,fr,fw:.4,m:wd,gl,g:[2,3]});f.band(12.8,1,fr);f.win(c,14.6,7,12,{a:1,fr,fw:.6,m:wd,mw:.24,g:[3,4],gl,key:1});f.band(29,1,fr);f.R(c-7.4,32,14.8,5.4,E.shade(w,.22));for(let i=0;i<4;i++)f.R(c-6.4,36-i*1.05,12.8,.34,'rgba(80,66,46,.55)');f.band(H-1.3,1.2,fr)}),0,.3,z0+8.64);
  E.cor(G,21,20,41.3,1.3,1.6,tr,0,z0-1.4);for(const s of[-1,1]){for(const x of hi?[5.6,8.6]:[7]){E.colm(G,s*x,13.6,zf+1.2,.85,14.4,tr,12,1);E.bk(G,2.2,13,2.6,st,s*x,.3,zf+1)}E.box(G,6,1.6,3,tr,s*7.1,28,zf+1.1);E.box(G,6.4,.8,3.6,tr,s*7.1,29.6,zf+1.1);E.bk(G,5.4,3,2,st,s*7.1,30.4,zf+.8);if(hi){for(const x of[5.4,8.8])E.statue(G,s*x,33.4,zf+1,4.2,bz,0,{s,up:x>6});for(const q of[-1,1])E.statue(G,s*8.8,42.9,zf-8-q*8,3.4,bz,0,{s})}}
  E.box(G,21.4,1.2,3.4,tr,0,12.8,zf+1.2);bal(G,hi,-4.6,zf+2.6,4.6,zf+2.6,14,tr,1.3);for(let i=0;i<4;i++)E.box(G,20-i,.3*(4-i),1.4,tr,0,.3,zf+6-i*1.1);
  E.box(G,17,2.4,16,tr,0,42.9,z0-1.4);// 屋頂正中的金色雙頭鷹
  const ez=zf-1.6;E.box(G,4,1.4,2.4,tr,0,45.3,ez);for(const s of[-1,1])E.ext(G,[[0,0],[1.3,.5],[4.6,3.4],[4.2,1.9],[3.2,.6],[1.2,-.6]].map(p=>[s*p[0],p[1]]),.4,gd,0,47.6,ez);if(hi){E.lathe(G,[[.3,0],[.9,.8],[1,1.8],[.6,2.8],[.3,3.2]],8,gd,0,46.6,ez);for(const s of[-1,1])E.seg(G,[0,49.2,ez],[s*.8,50.6,ez],.24,gd,5);E.cyl(G,.6,.45,.7,7,gd,0,51.2,ez);for(const s of[-1,1])E.statue(G,s*6.6,45.3,ez,3.6,bz,0,{s:-s,up:1})}else E.cone(G,1,4.4,5,gd,0,46.6,ez);
  // 英雄廣場兩座騎馬像
  const mon=(x,z,k,ry)=>{E.cyl(G,5*k,5.4*k,.7,hi?16:8,tr,x,.3,z);E.bk(G,4.2*k,4.2*k,7*k,E.st('#e6ddca'),x,1,z,ry);E.box(G,4.8*k,.7*k,7.6*k,bz,x,1+4.2*k,z,ry);if(hi)E.horse(G,x,1+4.9*k,z,3.7*k,bz,ry,1);else E._silH?E._silH(G,x,1+4.9*k,z,3.6*k,bz):E.cone(G,1.4*k,6*k,5,bz,x,1+4.9*k,z)};mon(-19,14,1,.5);mon(21,24,1.25,-.5);
  if(hi)for(const [x,z] of[[-44,10],[-34,26],[40,12],[34,8],[-8,25],[46,26]])E.bu(G,1.3,x,1.4,z);for(const s of[-1,1])if(hi)E.lampp(G,s*4,.3,18,4.6);
  ppl(G,hi,[[0,8,'#5b6472'],[2,9,'#7a4f45'],[-3,22,'#5d6b52'],[4,30,'#3f5377'],[-2,-6,'#8a5a4a']]);
 }});

// ---------- 卡爾教堂 ----------
E.add({id:'v_karl',key:'卡爾教堂',city:'v',cat:'bldg',name:'卡爾教堂',nameEn:'Karlskirche',
 real:'照片重點：白色巴洛克教堂；正中希臘神殿門廊六根柱、三角山牆，後面高高的鼓座撐起銅綠橢圓大圓頂，圓頂下緣一圈橢圓天窗；門廊左右各一根刻滿螺旋浮雕的灰白巨柱，頂上金色老鷹和小鐘亭；最外側兩座低矮的鐘樓亭，下面開大拱門、頂著銅綠小屋頂；前面是圓形大水池。',
 views:[[.3,.14],[-.7,.3],{az:0,el:.06,d:120,t:[0,34,0]}],
 build(G,hi){const w='#ece8dc',fr='#faf7ee',tr=M('#f4f0e5',{r:.9}),st=E.st(w),cp=E.rf('copper','#7fb8a2'),cpd=M('#6fa893',{r:.65,m:.1}),gd=E.gold(),wd='#4c4a45',gl=['#2c333a','#5c6972'],pp=hi?18:9;
  E.pave(G,94,46.6,.3,E.cobble('#bdb3a2'),0,0);
  // 主體：門廊後的寬牆
  E.bx(G,40,24,20,E.fac('kk_b',6.6,24,pp,(f,W,H)=>{f.wall(w,.8);f.win(W/2,3.4,1.8,5,{fr,fw:.28,m:wd,gl,g:[2,3],ped:'seg'});f.win(W/2,13,1.8,3.2,{fr,fw:.24,m:wd,gl});f.pil(.2,1,1.6,20,fr);f.pil(W-.2,1,1.6,20,fr);f.band(20.4,.9,fr);f.band(H-1,.9,fr)}),0,.3,-10,0,6.6);E.cor(G,40,20,24.3,.9,1.2,tr,0,-10);bal(G,hi,-19.6,-.2,-10.5,-.2,25.5,tr,1.3);bal(G,hi,10.5,-.2,19.6,-.2,25.5,tr,1.3);
  E.box(G,33,2.6,15,tr,0,25.4,-10);
  // 鼓座與橢圓圓頂
  const cz=-9,ex=13,ez=11.2,el=(r,a)=>[sin(a)*ex*r,cz+cos(a)*ez*r],D=E.fac('kk_d',10,20,pp,(f,W,H)=>{f.wall(w,.7);f.R(0,0,W,1.4,E.shade(w,-.12));f.win(W/2,3,3,9.6,{a:1,fr,fw:.4,m:wd,mw:.2,g:[2,4],gl,key:1});for(const x of[.6,2.4,W-2.4,W-.6])f.pil(x,1,1.6,15.6,fr);f.band(15.8,1.1,fr);f.band(H-1.1,1,fr)});
  const nu=hi?32:12;E.surf(G,nu,1,(u,v)=>{const[a,b]=el(1,-u*PI*2+PI/8);return[a,27+v*20,b]},D,8,1);for(const [y,p,h]of[[42.6,1.05,1.2],[46.4,1.08,1.3]])E.surf(G,nu,3,(u,v)=>{const q=[[1,0],[p,h*.6],[p,h],[.97,h]][Math.round(v*3)],[a,b]=el(q[0],-u*PI*2);return[a,y+q[1],b]},tr,1,1);
  if(hi)for(let k=0;k<8;k++){const a=k/8*PI*2,[x,z]=el(1.02,a),ry=Math.atan2(x/ex,(z-cz)/ez);for(const q of[-1.6,1.6])E.colm(G,x+cos(ry)*q,28.4,z-sin(ry)*q,.55,14.2,tr,8,1);urn(G,hi,x,47.7,z,1.1,tr)}
  const dp=[[1,0],[.99,3],[.93,7.5],[.8,12],[.6,16],[.36,18.8],[.2,19.8]];E.surf(G,nu,6,(u,v)=>{const q=dp[Math.round(v*6)],[a,b]=el(q[0]*.99,-u*PI*2);return[a,47.6+q[1],b]},cp,14,4);
  for(let k=0;k<8;k++){const a=k/8*PI*2+PI/8;if(hi)for(const d of[-.07,.07])E.tube(G,dp.map(q=>{const[x,z]=el(q[0]*1.0,a+d);return[x,47.7+q[1],z]}),.28,cpd,4);const b=k/8*PI*2,[x,z]=el(.985,b),ry=Math.atan2(x/ex,(z-cz)/ez);if(hi||k<3||k>6){const g=new THREE.Group();const fm=E.lathe(g,[[1.3,0],[1.3,.4],[1,.5]],hi?12:7,cpd,0,0,0);fm.rotation.x=PI/2;E.disc(g,1.02,M('#5b6b66',{r:.5}),0,0,.42,0,hi?12:7);g.scale.y=1.45;g.position.set(x,51.4,z);g.rotation.y=ry;G.add(g)}}
  // 頂上小燈塔
  E.lathe(G,[[3.4,0],[3.4,.8],[2.7,1.2]],hi?14:8,tr,0,67.2,cz);E.surf(G,8,1,(u,v)=>{const a=-u*PI*2+PI/8;return[sin(a)*2.5,68.2+v*6.6,cz+cos(a)*2.5]},E.fac('kk_l',2,6.6,hi?24:12,(f,W,H)=>{f.wall(w,.5);f.win(W/2,.6,1,4.6,{a:1,fr,fw:.12,m:wd,gl,sill:0});f.band(H-.7,.6,fr)}),8,1);E.turn(G,[[3,0],[3,.5],[2.5,2],[1.4,3.4],[.5,4],[.45,5],[.1,6]],hi?14:6,cp,0,74.6,cz,5,1);E.sphere(G,.6,gd,0,81,cz,7);if(hi){E.box(G,.24,2.6,.24,gd,0,81.4,cz);E.box(G,1.4,.24,.24,gd,0,82.8,cz)}
  // 門廊
  const zp=7;E.box(G,31,1.8,12,st,0,.3,4.4);for(let i=0;i<5;i++)E.box(G,27-i*.8,.36*(5-i),1.2,tr,0,.3,zp+7.6-i*.9);
  E.face(G,27,16,E.fac('kk_p',27,16,hi?14:7,(f,W,H)=>{f.wall(E.shade(w,-.06),.7);f.win(W/2,.1,3.6,8.6,{fr,fw:.5,m:'#54402f',g:[2,3],gl:['#33271e','#5c4634'],sill:0,ped:'tri'});for(const x of[-9,9]){f.win(W/2+x,2,2,5,{fr,fw:.3,m:wd,gl,g:[2,3]});}f.R(W/2-3,11,6,2,'#c9b8a0');f.fade(8,8,0,.25)}),0,2.1,.12);
  for(let i=0;i<6;i++)E.colm(G,-11.2+i*4.48,2.1,zp+1,1,15.4,tr,hi?14:6,1);for(const s of[-1,1])E.box(G,2.4,15.4,7,st,s*13.6,2.1,3.2);if(hi)for(const s of[-1,1])E.colm(G,s*11.2,2.1,3,1,15.4,tr,10,1);
  E.box(G,29.6,2.4,9.6,E.st(fr),0,17.5,zp-2.4);E.cor(G,29.6,9.6,19.9,.7,.8,tr,0,zp-2.4);E.pedi(G,30,5.4,9.6,tr,0,20.6,zp-2.4,0,st);if(hi){for(const [x,h]of[[-5.4,1.4],[-3.2,2.1],[-1.2,3],[1,2.7],[3.1,2],[5.2,1.3]])E.statue(G,x,21,zp+2.1,h,tr,x*.1);E.statue(G,0,26.4,zp-1,4,tr,0,{up:1});for(const s of[-1,1])E.statue(G,s*14,21.4,zp+.5,3.2,tr,0,{s})}
  // 兩根螺旋浮雕巨柱
  const rel=E.M('#ffffff',{r:.9,map:E.tex('kk_c',256,512,(x,W,H)=>{const r=E.rng('kkc');x.fillStyle='#d8d2c4';x.fillRect(0,0,W,H);const n=13;for(let i=-1;i<=n;i++){const y0=i*H/n;const yy=t=>y0+H/n*(1-t);x.strokeStyle='#efeade';x.lineWidth=5;x.beginPath();x.moveTo(0,yy(0));x.lineTo(W,yy(1));x.stroke();x.strokeStyle='rgba(70,62,52,.6)';x.lineWidth=2.5;x.beginPath();x.moveTo(0,yy(0)+4);x.lineTo(W,yy(1)+4);x.stroke();for(let k=0;k<17;k++){const t=(k+.5)/17,X=t*W+(r()-.5)*6,Y=yy(t)-4,h=17+r()*8,l=(r()-.5)*7;x.strokeStyle='rgba(70,62,52,.5)';x.lineWidth=6;x.beginPath();x.moveTo(X+2,Y);x.lineTo(X+l+2,Y-h);x.stroke();x.strokeStyle=E.shade('#efeadd',-r()*.12);x.lineWidth=4.5;x.beginPath();x.moveTo(X,Y);x.lineTo(X+l,Y-h);x.stroke();x.beginPath();x.moveTo(X+l,Y-h*.7);x.lineTo(X+l+(r()-.5)*18,Y-h*(.3+r()*.6));x.lineWidth=2;x.stroke();x.fillStyle='#f4f0e6';x.beginPath();x.arc(X+l,Y-h-2,3,0,7);x.fill()}}})});
  for(const s of[-1,1]){const x=s*23.2,z=5.6;E.bk(G,8.4,8,8.4,st,x,.3,z);E.cor(G,8.4,8.4,8.3,.5,.8,tr,x,z);E.lathe(G,[[3.9,0],[3.9,.6],[3.2,1.2]],hi?18:8,tr,x,9,z);E.turn(G,[[3.05,0],[3,16],[2.7,34]],hi?20:8,rel,x,10,z,1,1);E.lathe(G,[[2.7,0],[3.1,.7],[3,1.4],[4.1,2.4]],hi?18:8,tr,x,44,z);E.box(G,7.6,1,7.6,tr,x,46.4,z);
   if(hi){for(const [a,b]of[[-1,-1],[1,-1],[1,1],[-1,1]]){const X=x+a*3.4,Z=z+b*3.4;E.lathe(G,[[.2,0],[.55,.7],[.5,1.4],[.2,1.9],[.3,2.2],[.05,2.5]],6,gd,X,47.4,Z);for(const q of[-1,1])E.ext(G,[[0,0],[1.7,1],[1.5,.1],[.4,-.4]].map(p=>[q*p[0],p[1]]),.2,gd,X,48.7,Z,Math.atan2(a,b))}}else for(const [a,b]of[[-1,1],[1,1],[1,-1]])E.cone(G,1.1,3,4,gd,x+a*3,47.2,z+b*3);
   E.surf(G,8,1,(u,v)=>{const a=-u*PI*2+PI/8;return[x+sin(a)*2.1,47.4+v*6,z+cos(a)*2.1]},E.fac('kk_l',2,6.6,hi?24:12,()=>{}),8,1);E.turn(G,[[2.6,0],[2.6,.4],[2.1,1.8],[1,2.8],[.35,3.3],[.1,4.6]],hi?12:6,cp,x,53.4,z,5,1);E.sphere(G,.4,gd,x,58.3,z,6)}
  // 兩側鐘樓亭
  const tw=E.fac('kk_t',16,24,pp,(f,W,H)=>{f.wall(w,.8);f.R(0,0,W,1.4,E.shade(w,-.14));const c=W/2;f.win(c,.1,5.6,11.6,{a:1,fr,fw:.6,m:'#5a5650',mw:.2,g:[2,2],gl:['#20252a','#4a545b'],sill:0,key:1});for(const x of[1.2,3.4,W-3.4,W-1.2])f.pil(x,1.4,1.8,17.4,fr);f.band(17.6,1.2,fr);f.win(c,19.4,3,2.6,{fr,fw:.26,m:wd,gl,g:[3,2]});f.band(H-1.2,1.1,fr)}),t2=E.fac('kk_u',14,11,pp,(f,W,H)=>{f.wall(w,.7);const c=W/2;f.win(c,1.4,3.4,3.6,{fr,fw:.3,m:wd,gl,g:[2,2]});for(const x of[.9,3,W-3,W-.9])f.pil(x,1.2,.4,7,fr);f.band(7.2,.9,fr);f.P(c,8.2,8,2.4,3);f.c.fillStyle=E.shade(w,-.08);f.c.fill()}),t3=E.fac('kk_v',9,7.6,pp,(f,W,H)=>{f.wall(w,.7);f.win(W/2,1.2,2.4,4.2,{a:1,fr,fw:.36,m:wd,gl,g:[2,2],key:1});f.pil(1,1,.2,6.6,fr);f.pil(W-1,1,.2,6.6,fr);f.band(H-.9,.8,fr)});
  for(const s of[-1,1]){const x=s*36.4,z=-2;E.bx(G,16,24,15,tw,x,.3,z,0,16);E.cor(G,16,15,24.3,.9,1.2,tr,x,z);E.bx(G,14,11,13,t2,x,25.5,z,0,14);E.cor(G,14,13,36.5,.7,.9,tr,x,z);E.bx(G,9,7.6,8.4,t3,x,37.4,z,0,9);E.cor(G,9,8.4,45,.7,.9,tr,x,z);E.roofH(G,9.8,9.2,3.4,cp,x,45.9,z,0,[3.4,3],3.4);E.box(G,3.6,1,3.2,cpd,x,49.2,z);E.cone(G,.6,3.4,5,cpd,x,50.2,z);if(hi){for(const q of[-1,1]){E.ext(G,[[0,0],[2.6,0],[2.2,1],[1,2.4],[.5,4.8],[0,5.2]].map(p=>[q*p[0],p[1]]),1.4,tr,x+q*4.4,37.4,z+3);E.statue(G,x+q*6.4,37.4,z+5.6,3,tr,0,{s:q})}}
   E.bx(G,10,17,12,E.fac('kk_n',5,17,hi?12:6,(f,W,H)=>{f.wall(w,.8);f.win(W/2,4,1.6,5,{fr,m:wd,gl});f.band(H-1,.9,fr)}),s*24.6,.3,-9,0,5);E.cor(G,10,12,17.3,.5,.8,tr,s*24.6,-9)}
  // 水池
  const wt=M('#6f9fae',{r:.18,m:.1});E.surf(G,hi?40:16,3,(u,v)=>{const q=[[1,0],[1,.7],[.95,.7],[.95,.4]][Math.round(v*3)],a=u*PI*2;return[cos(a)*26*q[0],.3+q[1],19.3+sin(a)*3.7*q[0]]},tr,1,1);const pd=E.put(G,new THREE.CircleGeometry(1,hi?40:16),wt,0,.85,19.3,0,-PI/2);pd.scale.set(24.8,3.5,1);
  for(const s of[-1,1])for(const [x,z,h]of hi?[[42,17,8],[35,20.5,6.5]]:[[41,18,8]])E.tr(G,s*x,.3,z,h);if(hi)for(const s of[-1,1]){E.box(G,2.6,2.6,2.6,tr,s*16.4,.3,13);E.statue(G,s*16.4,2.9,13,4.2,tr,0,{s,up:1})}
  ppl(G,hi,[[-5,14.6,'#5b6472'],[-3.4,14.8,'#7a4f45'],[8,14.4,'#5d6b52'],[30,14,'#3f5377']]);
 }});

// ---------- 維也納市政廳 ----------
E.add({id:'v_rathaus',key:'市政廳廣場',city:'v',cat:'bldg',name:'維也納市政廳',nameEn:'Vienna City Hall',
 real:'照片重點：米灰色石材的新哥德大樓；一樓一整排尖拱廊，二樓是又高又大的花格尖拱窗，再上去一排小窗、欄杆與小尖飾，陡陡的灰藍石板屋頂；正中 98 m 高塔分好幾段往上收、滿是小尖塔，鏤空塔身有鐘，塔尖站著銅製旗手「市政廳人」；左右各兩支較矮的尖塔；前面是有樹的廣場。',
 views:[[.28,.12],[-.7,.3],{az:0,el:.05,d:150,t:[0,46,0]}],
 build(G,hi){const w='#cdc4b0',fr='#e0d8c5',st=E.st(w,{b:.8}),tr=M('#d8cdb5',{r:.9}),sp=M('#c4b89e',{r:.92}),rf=E.rf('slate','#6d7982'),dk=M('#5a5a54',{r:.9}),wd='#a5977c',gl=['#2b3138','#56636c'],bz=M('#4c6a5e',{r:.6,m:.25}),pp=hi?18:9,Z=5;
  E.pave(G,120,42.5,.3,E.cobble('#c3b9a8'),0,0);
  const F=(k,W,H,mid)=>E.fac('rh_'+k,W,H,pp,(f,W,H)=>{f.wall(w,1);f.ashlar(0,H,.8,1.6,.07,.12);if(!mid)f.win(W/2,.4,W*.6,7.2,{a:2,fr,fw:.3,m:wd,g:[2,2],gl,sill:0});f.band(9.2,.8,fr);f.win(W/2-W*.2,10.6,1,2.4,{a:2,fr,fw:.12,m:wd,gl});f.win(W/2+W*.2,10.6,1,2.4,{a:2,fr,fw:.12,m:wd,gl});f.band(14,.6,fr);if(mid){f.win(W/2,15.4,W*.68,12.4,{a:2,fr,fw:.36,m:'#cfc2a6',mw:.26,g:[4,3],gl});f.circ(W/2,24.6,1.05,'#cfc2a6');f.circ(W/2,24.6,.7,'#39424a')}else{for(const s of[-1,1])f.win(W/2+s*W*.21,15.4,1.5,5.4,{a:2,fr,fw:.2,m:wd,gl,g:[2,3]});f.band(22.4,.5,fr);for(const s of[-1,1])f.win(W/2+s*W*.21,23.8,1.4,3.6,{a:2,fr,fw:.18,m:wd,gl,g:[2,2]})}f.band(29.4,.7,fr);for(const s of[-1,0,1])f.win(W/2+s*W*.27,31,1.05,3.4,{a:2,fr,fw:.12,m:wd,gl,g:[1,2]});f.band(H-1.8,.5,fr);f.band(H-.9,.8,fr);f.pil(0,1,9.6,H-2,fr);f.pil(W,1,9.6,H-2,fr)});
  // 兩側較低的翼與角樓
  const fw=F('w',5.6,31,0),fm=F('m',6,38,1),fs=F('s',5.6,38,0);
  for(const s of[-1,1]){E.bx(G,12.6,31,24,fw,s*52,.3,Z-14,0,5.6);E.cor(G,12.6,24,31.3,.5,.8,tr,s*52,Z-14);E.roofH(G,12.6,23.6,8,rf,s*52,32.1,Z-14,0,[2.4,14],3.4);if(hi){bal(G,1,s*46,Z-2,s*58.3,Z-2,32.1,tr,1.2);for(let i=0;i<4;i++)E.pinn(G,s*(46.4+i*3.95),32.1,Z-1.9,.4,3.4,sp,null,4)}}
  // 主體
  E.bx(G,92,38,22,fs,0,.3,Z-13.4,0,5.6);
  for(const s of[-1,1]){E.face(G,36,38,fm,s*25.4,.3,Z-2.2,0,6,1);}
  E.cor(G,92,22.2,38.3,.7,1,tr,0,Z-13.4);E.roofH(G,91,22,13,rf,0,39.3,Z-13.4,0,[82,1.4],3.4);bal(G,hi,-45.6,Z-2,45.6,Z-2,39.3,tr,1.4);
  if(hi){for(let i=0;i<=14;i++){const x=-42+i*6;if(Math.abs(x)<8)continue;E.pinn(G,x,40.6,Z-2,.5,4.6,sp,null,4)}for(let i=0;i<13;i++){const x=-39+i*6.5;if(Math.abs(x)<8)continue;for(const [y,q]of[[41.6,.18],[45.2,.46]]){const z=Z-2.4-11*q;E.box(G,1.5,1.9,2.2,tr,x,y,z-.6);E.box(G,.8,1.2,.1,M('#39424a'),x,y+.3,z+.56);E.cone(G,1.2,2.2,4,rf,x,y+1.9,z-.3,PI/4)}}for(let i=0;i<30;i++)E.cone(G,.16,1.1,4,dk,-40.6+i*2.8,52.2,Z-13.4)}
  // 一樓尖拱廊（有真的深度）與二樓露台
  for(const s of[-1,1]){const a=parc(36,9.6,6,4,7.4,0);E.ext(G,a.pts,1.6,st,s*25.4,.3,Z+1.6,0,a.holes);cr;E.box(G,36.6,.9,5.6,tr,s*25.4,9.7,Z+.2);bal(G,hi,s*7.4,Z+2.4,s*43.4,Z+2.4,10.6,tr,1.2);E.box(G,1.4,9.6,4,st,s*43.4,.3,Z);
   if(hi)for(let i=0;i<=6;i++){const x=s*25.4-18+i*6;E.pinn(G,x,10.6,Z+2.5,.42,3,sp,null,4);E.box(G,.9,9.4,.9,tr,x,.3,Z+2.5);if(i<6)E.statue(G,x,29.8,Z-1.6,2.3,tr,0,{s:i%2?1:-1})}}
  // 塔的一段：四面貼立面、四角小尖塔
  const seg=(x,z,W,y,h,m,pn,ph)=>{E.bx(G,W,h,W,m,x,y,z,0,W);if(pn)for(const [a,b]of[[-1,-1],[1,-1],[1,1],[-1,1]]){const X=x+a*W*.47,Q=z+b*W*.47;if(!hi){if(b>0)E.cone(G,pn,ph,3,sp,X,y+h,Q);continue}E.box(G,pn*1.5,h,pn*1.5,sp,X,y,Q);E.pinn(G,X,y+h,Q,pn,ph,sp,null,6);for(const q of[[-1,0],[1,0],[0,-1],[0,1]])E.pinn(G,X+q[0]*pn*.8,y+h-.6,Q+q[1]*pn*.8,pn*.42,ph*.5,sp,null,4)}};
  const sT=(k,W,H,o)=>E.fac('rh_t'+k,W,H,pp,(f,W,H)=>{f.wall(w,1.1);f.ashlar(0,H,.7,1.4,.09,.14);o(f,W,H);f.band(H-.9,.8,fr)});
  // 左右四支較矮的塔
  const s1=sT('a',7,16,(f,W,H)=>{for(const s of[-1,1])f.win(W/2+s*1.5,1.6,1.9,9.6,{a:2,fr,fw:.24,m:wd,gl,g:[1,4]});f.band(12.4,.5,fr)}),s2=sT('b',5,9,(f,W,H)=>{f.win(W/2,.9,2.4,6.4,{a:2,fr,fw:.24,m:wd,gl:['#1f252b','#39444d'],g:[2,3]})});
  for(const s of[-1,1])for(const x of[25.4,44]){const X=s*x,z=Z-3.4;if(x>30){E.bx(G,7.6,38,7.6,E.fac('rh_c',7.6,38,pp,(f,W,H)=>{f.wall(w,1);f.ashlar(0,H,.8,1.6,.07,.12);f.band(9.2,.8,fr);f.win(W/2,15.4,3.2,10,{a:2,fr,fw:.34,m:'#cfc2a6',g:[2,3],gl});f.band(29.4,.7,fr);f.win(W/2,31,2.2,4,{a:2,fr,fw:.2,m:wd,gl});f.band(H-1,.9,fr)}),X,.3,z+.6,0,7.6)}seg(X,z,7,38.3,10,s1,.8,5);seg(X,z,5,48.3,8,s2,.62,5);E.cone(G,2.7,13,hi?8:5,dk,X,56.3,z,PI/8);if(hi){E.ribs(G,[[2.75,0],[.1,13]],8,.14,sp,X,56.3,z,PI/8);for(let k=0;k<4;k++){const a=k*PI/2;E.ext(G,[[-1.4,0],[1.4,0],[0,3.6]],.3,sp,X+sin(a)*2.5,56.1,z+cos(a)*2.5,a)}E.sphere(G,.36,E.gold(),X,69.6,z,6)}}
  // 中央高塔
  const z=Z-1,T1=E.fac('rh_g',14,46,pp,(f,W,H)=>{f.wall(w,1);f.ashlar(0,H,.8,1.6,.08,.14);const c=W/2;f.win(c,.1,5.4,9.4,{a:2,fr,fw:.6,m:'#5b4a38',g:[2,2],gl:['#241d18','#4a3a2e'],sill:0});f.band(10.6,.9,fr);f.win(c,13,5.6,13.4,{a:2,fr,fw:.5,m:'#cfc2a6',mw:.3,g:[4,4],gl});f.band(28,.8,fr);for(const s of[-1,0,1])f.win(c+s*2.9,29.8,1.6,5.4,{a:2,fr,fw:.2,m:wd,gl,g:[1,3]});f.band(37,.8,fr);f.R(c-5,38.4,10,6,E.shade(w,-.08));for(const s of[-1.5,-.5,.5,1.5])f.win(c+s*2.3,39,1.3,4.6,{a:2,fr,fw:.16,m:wd,gl:['#8f8268','#a89a7e'],g:[1,1],sill:0});f.pil(.6,1.2,11,45,fr);f.pil(W-.6,1.2,11,45,fr);f.band(H-1,.9,fr)});
  E.bx(G,14,46,14,T1,0,.3,z,0,14);if(hi)for(const [a,b]of[[-1,-1],[1,-1],[1,1],[-1,1]]){E.box(G,2.4,46,2.4,st,a*6.6,.3,z+b*6.6);E.pinn(G,a*6.6,46.3,z+b*6.6,1.4,10,sp,null,6)}E.cor(G,14,14,46.3,.7,1,tr,0,z);bal(G,hi,-6.6,z+7,6.6,z+7,47.3,tr,1.3);
  seg(0,z,11,47.3,18,sT('2',11,18,(f,W,H)=>{for(const s of[-1,1])f.win(W/2+s*2.1,1.4,2.8,13.4,{a:2,fr,fw:.34,m:'#cfc2a6',mw:.2,g:[2,5],gl:['#1c2126','#2f3940']});f.band(15.6,.5,fr)}),1.15,8);
  E.cor(G,11,11,65.3,.6,.9,tr,0,z);bal(G,hi,-5.4,z+5.6,5.4,z+5.6,66.2,tr,1.2);
  seg(0,z,8.8,66.2,8.6,sT('3',8.8,8.6,(f,W,H)=>{f.circ(W/2,4.2,2.7,fr);f.circ(W/2,4.2,2.3,'#e9e5d8');for(let i=0;i<12;i++){const a=i*PI/6;f.circ(W/2+sin(a)*1.9,4.2+cos(a)*1.9,.17,'#3a342c')}f.line([[W/2,4.2],[W/2+.2,5.8]],'#2f2a26',.24);f.line([[W/2,4.2],[W/2+1.1,3.8]],'#2f2a26',.24)}),.95,7);
  for(let k=0;k<4;k++){const a=k*PI/2;if(hi)E.ext(G,[[-3.4,0],[3.4,0],[0,6.4]],.5,sp,sin(a)*4.4,74.6,z+cos(a)*4.4,a)}
  E.surf(G,8,1,(u,v)=>{const a=-u*PI*2+PI/8;return[sin(a)*(3.5-v*.3),74.8+v*9,z+cos(a)*(3.5-v*.3)]},E.fac('rh_o',2.7,9,hi?22:11,(f,W,H)=>{f.wall(w,1);f.win(W/2,.8,1.5,7,{a:2,fr,fw:.2,m:wd,gl:['#1c2126','#2f3940'],g:[1,4]});f.band(H-.6,.5,fr)}),8,1);if(hi)for(let k=0;k<8;k++){const a=k/8*PI*2+PI/8;E.pinn(G,sin(a)*3.6,81,z+cos(a)*3.6,.42,6.4,sp,null,5)}
  E.cone(G,3,17,hi?8:5,dk,0,83.8,z,PI/8);if(hi){E.ribs(G,[[3.05,0],[.14,17]],8,.17,sp,0,83.8,z,PI/8);for(let j=1;j<6;j++)for(let k=0;k<8;k++){const a=k/8*PI*2+PI/8,r=3.1*(1-j/6.6);E.cone(G,.24,.9,4,sp,sin(a)*r,83.8+j*2.6,z+cos(a)*r)}}
  E.lathe(G,[[.7,0],[.5,.6],[.6,1]],7,bz,0,100.2,z);if(hi){E.statue(G,0,101,z,3.6,bz,0,{up:1});E.seg(G,[.9,102,z],[1.5,107,z],.12,bz,4);E.ext(G,[[0,0],[1.5,.3],[1.4,1.2],[0,1.1]],.1,bz,1.4,105.4,z)}else E.cone(G,.7,5,4,bz,0,101,z);
  // 廣場：樹、花壇、水池
  const gr=E.grass('#6f9450');for(const s of[-1,1]){E.pave(G,40,9.6,.5,gr,s*32,15.6);for(const [x,q,h]of hi?[[48,12.8,11],[41,17,9.5],[33.6,13.4,10.4],[26,17.6,9]]:[[46,14,12],[30,15,11]])E.tr(G,s*x,.4,q,h);if(hi){E.cyl(G,3,3.2,.8,14,tr,s*17.4,.6,15.6);E.cyl(G,2.6,2.6,.1,14,M('#7aa9b6',{r:.2}),s*17.4,1.35,15.6);E.lampp(G,s*10,.3,12,4.4)}}
  if(hi)for(const s of[-1,1])for(const x of[14,30,38]){E.seg(G,[s*x,10.6,Z+3.2],[s*x,23,Z+4.6],.12,M('#8d867a'),4);E.ext(G,[[-.7,0],[.7,0],[.7,9],[-.7,9]],.06,M('#c23a32',{r:.9}),s*x+.8,13,Z+4.1);E.box(G,1.42,3,.08,M('#f2efe8',{r:.9}),s*x+.8,16,Z+4.1)}
  ppl(G,hi,[[-4,14,'#5b6472'],[-2.4,14.4,'#7a4f45'],[6,17,'#5d6b52'],[2,11,'#3f5377'],[-8,18,'#8a5a4a']]);
 }});
})();
