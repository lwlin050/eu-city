// 布達佩斯 之二（照實景重畫）：照實景照片與實際尺寸（公尺）
(function(){const E=EU,M=E.M,PI=Math.PI,sin=Math.sin,cos=Math.cos;
// ---------- 布達城堡 ----------
E.add({id:'b_budacastle',key:'布達城堡',city:'b',cat:'bldg',name:'布達城堡（皇宮）',nameEn:'Buda Castle (Royal Palace)',
 real:'照片重點：城堡山上長長一排米灰色新巴洛克宮殿，三、四層窗，中央段往前凸、有巨柱門廊；正中是淺銅綠色圓頂，坐在一個開大窗、有柱子的白色高鼓座上；屋頂低矮灰色、屋脊與簷口有銅綠滾邊；河側是一層層石砌擋土牆、砲塔與花園階梯，山坡有樹。',
 views:[[.15,.18],[-.6,.25],{az:.15,el:.06,d:140,t:[0,40,30]}],
 build(G,hi){const w='#cfc7b5',fr='#e3dccb',tr=M('#ddd5c4',{r:.9}),ws=E.st('#a99e8a',{b:1}),cp=E.rf('copper','#86a89b'),rf=E.rf('lead','#858a8b'),gs=E.grass('#67854b'),Y=24;
  const f=(k,H,g)=>E.fac('bc_'+k,5,H,hi?15:8,(f,W,h)=>{f.wall(w,1);f.rust(.6,g-.5,.7,.3);f.win(W/2,1.2,1.7,g*.52,{a:3,fr,fw:.2,m:'#dcd6c8'});f.band(g-.4,.5,fr);const n=Math.round((h-g-1)/5.2),fh=(h-g-1.2)/n;for(let i=0;i<n;i++)f.win(W/2,g+.9+i*fh,1.7,fh*.58,{fr,fw:.24,m:'#e2dccf',ped:i===0?'tri':i===1?'seg':null,ph:i===0?.55:.36});f.pil(0,.8,g+.1,h-1.1,fr);f.band(h-1,.9,fr)});
  // 台地：三層擋土牆與草坡
  const wl=E.fac('bc_w',8,12,hi?12:7,(f,W,H)=>{f.wall('#a99e8a',1.3);f.ashlar(0,H,.75,1.6,.16,.24);f.win(W/2,1,3.4,7,{a:1,fr:'#b9ae99',fw:.4,m:'#6d6556',g:[1,1],gl:['#5d5649','#776f60'],sill:0});f.band(H-.7,.5,'#bcb19c')});
  E.bx(G,236,8,130,wl,0,0,0,0,8,12);E.box(G,236,.1,130,gs,0,8,0);E.bx(G,222,8,106,wl,0,8,-6,0,8,12);E.box(G,222,.1,106,gs,0,16,-6);E.bx(G,208,8,78,wl,0,16,-14,0,8,12);E.box(G,208,.1,78,E.cobble('#b0a897'),0,Y,-14);
  for(const s of[-1,1]){E.cylT(G,7,14,hi?18:7,ws,s*112,4,58,[8,8]);if(hi)E.cren(G,1,1,18,1,ws,s*112,58,1);E.cone(G,7.6,5,hi?18:7,E.rf('clay'),s*112,18,58)}
  // 河側中央階梯與噴泉平台
  if(hi)for(const s of[-1,1])for(let i=0;i<16;i++)E.bk(G,1.52,16-i*.98,5,ws,s*(12.7+i*1.5),8,49.6);E.bx(G,24,16,10,wl,0,8,50,0,8,12);E.box(G,24,.2,10,tr,0,24,50);
  // 宮殿：中央段＋兩翼＋端樓
  const bl=(x,z,L,D,H,m,rh,rt)=>{E.bx(G,L,H,D,m,x,Y,z,0,5);E.cor(G,L,D,Y+H,.6,.9,tr,x,z);E.roofH(G,L-1,D-1,rh,rf,x,Y+H+.9,z,0,rt,5);if(hi){E.box(G,rt[0]+.6,.4,rt[1]+.6,cp,x,Y+H+.9+rh-.1,z);const n=Math.floor(L/2.2);for(const s of[-1,1]){E.box(G,L,.9,.3,tr,x,Y+H+.9,z+s*(D/2+.2));for(let i=0;i<=n/4;i++)E.pinn(G,x-L/2+i*8.8,Y+H+1.8,z+s*(D/2+.2),.42,1.7,tr,null,6)}}};
  const f1=f('a',21,6),f2=f('b',25,6);for(const s of[-1,1]){bl(s*54,-16,46,22,21,f1,6,[36,9]);bl(s*88,-16,24,38,25,f2,8,[10,20])}
  bl(0,-16,62,30,25,f2,6,[50,12]);
  // 中央門廊：六根巨柱、山牆
  E.bk(G,28,6.6,8,E.st(w,{b:.8}),0,Y,2);for(let i=0;i<8;i++)E.colm(G,-12.6+i*3.6,Y+6.6,4.8,.8,14.6,tr,12,1);E.box(G,28.6,2.6,7,tr,0,Y+21.2,2.6);if(hi){E.pedi(G,29,5,7,tr,0,Y+23.8,2.6);for(let i=0;i<8;i++)E.box(G,1.5,8,.2,M('#4c5660'),-10.8+i*3.1,Y+8,-.9)}else E.pedi(G,29,5,7,tr,0,Y+23.8,2.6);
  // 圓頂
  const n=hi?28:8,dz=-16,y0=Y+25.5;E.bk(G,25,6,25,E.st(w),0,y0,dz);E.cor(G,25,25,y0+6,.5,.8,tr,0,dz);const R=9.6;E.cylT(G,R,13,n,E.fac('bc_d',6.03,13,hi?18:10,(f,W,H)=>{f.wall('#d6cfbf',.8);f.win(W/2,1.4,2.7,8.6,{a:1,fr,fw:.35,m:'#e2dccf',g:[3,4]});for(const x of[0,W])f.pil(x,1.2,.4,H-1,fr);f.band(H-1.1,1,fr)}),0,y0+6.8,dz,[2*PI*R/10,13]);
  if(hi){for(let i=0;i<20;i++){const a=(i+.5)/10*PI+(i%2?.07:-.07)*0;if(i%2)continue;E.colm(G,sin(a+PI/10)*(R+1),y0+6.8,dz+cos(a+PI/10)*(R+1),.55,11.6,tr,10,1)}E.mould(G,E.ngon(R+1.4,n,0,dz),[[-1.6,0],[.2,0],[.6,.6],[.6,1.2],[-2,1.2]],tr,y0+18.6)}else E.cyl(G,R+1.4,R+.6,1.2,n,tr,0,y0+18.6,dz);
  const P=[[10.6,0],[10.7,2.4],[10,6],[8.2,9.6],[5.6,12.2],[3.1,13.6]];E.turn(G,P,n,cp,0,y0+19.8,dz,10,3);if(hi){E.ribs(G,P.map(p=>[p[0]+.1,p[1]]),10,.3,M('#6f9b89',{r:.6}),0,y0+19.8,dz,PI/10,4);for(let i=0;i<5;i++){const a=i/5*PI*2;const g=new THREE.Group();E.ext(g,E.arch(-1,2,1.6,8),1.6,tr,0,0,0);E.box(g,1.2,1.9,.1,M('#4c5660'),0,.3,.84);g.position.set(sin(a)*9.6,y0+23.4,dz+cos(a)*9.6);g.rotation.y=a;G.add(g)}}
  E.cyl(G,2.2,2.6,3.6,hi?12:5,tr,0,y0+33.2,dz);E.turn(G,[[2.8,0],[2.3,1.4],[1,2.4],[.3,3.2],[.15,6],[0,6.1]],hi?12:5,cp,0,y0+36.8,dz,4,1);if(hi)E.sphere(G,.5,E.gold(),0,y0+42.6,dz,8);
  // 歐根親王騎馬像、圖魯爾神鳥
  E.bk(G,4.4,5.6,8,E.st('#bfb6a4',{b:.8}),0,Y,17);if(hi){const br=M('#5f7f72',{r:.6,m:.2});E.horse(G,0,Y+5.6,17,5.4,br,0,1);E.bk(G,2,7,2,tr,-74,Y,16);E.box(G,1.4,2.4,2,br,-74,Y+7,16);for(const s of[-1,1])E.ext(G,[[0,0],[4.4,2.4],[4,.4],[1,-.8]].map(p=>[s*p[0],p[1]]),.3,br,-74,Y+8.4,16);
   const r=E.rng('bct');for(let i=0;i<46;i++){const s=i%2?1:-1,x=s*(16+r()*96),l=i%3;E.tr(G,x,l===0?.0:l===1?8:16,l===0?66.5-1.5+r()*0-6+0:l===1?52+r()*8:36+r()*8,6+r()*4,i%5===0?'con':0,i)}for(let i=0;i<8;i++)E.lampp(G,-84+i*24,Y,21,4.4);for(const s of[-1,1])E.box(G,104,1,.4,tr,s*52,Y,24.6)}
  else for(let i=0;i<6;i++)E.tr(G,-85+i*34,i%2?8:16,i%2?56:41,9,0,i);
 }});
// ---------- 聖伊什特萬大教堂 ----------
E.add({id:'b_basilica',key:'聖伊什特萬大教堂',city:'b',cat:'bldg',name:'聖伊什特萬大教堂',nameEn:"St. Stephen's Basilica",
 real:'照片重點：米灰色石材新古典大教堂；正面中央是巨大圓拱凹門，上面三角山牆、兩側成對大柱；兩座鐘樓比圓頂低，頂上是小銅綠圓頂；中央 96 m 高的深灰綠色肋條圓頂，坐在一圈成對柱子與圓拱窗的鼓座上，頂上燈籠亭與十字；前面是拼花石板廣場。',
 views:[[.1,.15],[.7,.25],{az:.05,el:.05,d:110,t:[0,30,40]}],
 build(G,hi){const w='#c3b69c',fr='#d8ccb4',tr=M('#d2c6ae',{r:.9}),st=E.st(w,{b:.9}),dm=E.rf('copper','#566a62'),rf=E.rf('lead','#767c7a'),gd=E.gold(),
   f=(k,H)=>E.fac('bs_'+k,5.6,H,hi?16:8,(f,W,h)=>{f.wall(w,1);f.ashlar(0,7,.9,1.8,.1,.24);f.win(W/2,1.4,1.7,3.6,{fr,fw:.24,m:'#8f8676'});f.band(7,.7,fr);f.win(W/2,9.6,2.4,Math.min(8.6,h-13),{a:1,fr,fw:.34,m:'#cfc6b2',g:[2,4],ped:h>20?'flat':null});f.pil(0,1.1,7.6,h-2.4,fr);f.pil(W,1.1,7.6,h-2.4,fr);f.band(h-2.2,.5,fr);f.band(h-1,.9,fr)}),f1=f('a',23);
  E.bk(G,96,.3,130,M('#ffffff',{r:.95,map:E.tex('bs_p',256,256,(x,W,H)=>{const r=E.rng('bsp');x.fillStyle='#b3a994';x.fillRect(0,0,W,H);for(let j=0;j<16;j++)for(let i=0;i<16;i++){const k=(i%8===0||j%8===0)?'#8f8574':((i+j)%2?'#b8ae99':'#aaa08c');x.fillStyle=E.shade(k,(r()-.5)*.14);x.fillRect(i*16,j*16,15.3,15.3)}})}),0,0,0,0,18);
  const cz=-20;// 希臘十字主體
  E.bx(G,34,23,82,f1,0,.3,cz,0,5.6);E.cor(G,34,82,23.3,.8,1.1,tr,0,cz);E.bx(G,56,23,30,f1,0,.3,cz-4,0,5.6);E.cor(G,56,30,23.3,.8,1.1,tr,0,cz-4);E.bx(G,46,14,60,f('b',14.6),0,.3,cz-4,0,5.6);E.cor(G,46,60,14.3,.6,.8,tr,0,cz-4);
  E.roofG(G,82,34,8,rf,0,24.4,cz,PI/2,6,tr);E.roofG(G,56,30,7,rf,0,24.4,cz-4,0,6,tr);if(hi)for(const s of[-1,1])E.pedi(G,31,7.4,2,tr,s*27.6,24.2,cz-4,s*PI/2);
  E.cylT(G,13,17,hi?20:8,st,0,.3,cz-41,[8,8]);E.turn(G,[[13.8,0],[12,4],[7,7.4],[0,8.6]],hi?20:8,dm,0,17.3,cz-41,8,2);
  // 正面：大圓拱凹門、成對大柱、山牆
  const fz=22;E.bx(G,34,23,3,E.st(w,{b:.9}),0,.3,fz-1.5,0,8,8);
  E.ext(G,[[-12.5,0],[12.5,0],[12.5,24],[-12.5,24]],4,st,0,.3,fz+2,0,[E.arch(-5.6,11.2,10.4,hi?18:7)]);E.facS(G,E.arch(-5.6,11.2,10.4,hi?18:7).slice().reverse(),-5.6,11.2,16,E.fac('bs_g',11.2,16,hi?22:10,(f,W,H)=>{f.wall('#a99c84',1);f.win(W/2,.2,4.2,7.6,{fr:'#cabda3',fw:.5,m:'#4f3a2b',g:[2,4],gl:['#58402f','#6d513b'],ped:'tri',sill:0});f.poly([[1.4,10],[W-1.4,10],[W-2.6,13.4],[W/2,15.2],[2.6,13.4]],'#b9973f');for(let i=0;i<5;i++){f.R(3+i*1.1,10.3,.7,2.2+(i===2?1:0),['#7d3f38','#3f5a78','#d8ccb4','#4f6d52','#7d3f38'][i]);f.circ(3.35+i*1.1,12.8+(i===2?1:0),.32,'#d9b48e')}f.fade(H-6,6,0,.4)}),0,.32,fz+.12);
  if(hi)E.tube(G,Array.from({length:19},(_,i)=>{const a=i/18*PI;return [cos(a)*5.9,10.7+sin(a)*5.9,fz+4.05]}),.32,tr,5);
  for(const s of[-1,1])for(const k of[7.6,10.9])E.colm(G,s*k,2.3,fz+5.2,1,18.4,tr,14,1);for(const s of[-1,1])E.bk(G,7.4,2,3.4,tr,s*9.25,.3,fz+5.2);E.box(G,26.4,3.2,6,tr,0,20.7,fz+3.6);E.pedi(G,28,6.6,6,tr,0,23.9,fz+3.6,0,E.st(w));if(hi){for(let i=0;i<9;i++)E.statue(G,-7+i*1.75,24.5,fz+6.4,1.2+3.2*(1-Math.abs(i-4)/4.7),M('#cbbfa6'),0,{s:i%2?1:-1});for(let i=0;i<5;i++)E.bk(G,30-i*.8,.4,1.2,tr,0,.3+i*.36-.0,fz+12-i*1.1)}
  // 兩座鐘樓
  for(const s of[-1,1]){const x=s*19.4,z=fz-3;E.bx(G,13.4,34,13.4,E.fac('bs_t',13.4,34,hi?12:7,(f,W,H)=>{f.wall(w,1);f.ashlar(0,7,.9,1.8,.1,.24);f.win(W/2,1,2.6,4.6,{a:1,fr,m:'#6a5442',sill:0});f.band(7,.7,fr);f.win(W/2,10,3,8.6,{a:1,fr,fw:.4,m:'#cfc6b2',g:[2,4],ped:'tri'});f.band(22.6,1.2,fr);f.circ(W/2,28.4,2.3,fr);f.circ(W/2,28.4,2,'#e6e0d0');for(let i=0;i<12;i++){const a=i/12*PI*2;f.circ(W/2+cos(a)*1.6,28.4+sin(a)*1.6,.14,'#3a3d40')}f.line([[W/2,28.4],[W/2+.8,29]],'#3a3d40',.16);f.line([[W/2,28.4],[W/2,29.8]],'#3a3d40',.12);for(const q of[1.2,W-1.2])f.pil(q,1.5,7.7,22.4,fr);for(const q of[1.2,W-1.2])f.pil(q,1.3,24,H-1.4,fr);f.band(H-1.3,1.2,fr)}),x,.3,z);E.cor(G,13.4,13.4,34.3,.8,1.2,tr,x,z);
   E.bx(G,10.6,13,10.6,E.fac('bs_u',10.6,13,hi?14:8,(f,W,H)=>{f.wall(w,.9);f.win(W/2,1.2,3.6,8.8,{a:1,fr,fw:.45,m:'#5f574a',g:[1,6],gl:['#3a3832','#5c574c']});for(const q of[1.6,W-1.6])f.pil(q,1.2,.4,H-1.2,fr);f.band(H-1.2,1.1,fr)}),x,35.5,z);E.cor(G,10.6,10.6,48.5,.7,1,tr,x,z);const P=[[5.8,0],[5.7,1.8],[4.7,4.2],[2.9,6],[1.5,6.7]];E.turn(G,P,hi?20:7,dm,x,49.5,z,6,2);E.cyl(G,1.2,1.4,2.6,hi?8:4,tr,x,56.1,z);E.turn(G,[[1.6,0],[1.1,1],[.2,1.8],[.1,4],[0,4.1]],hi?8:4,dm,x,58.7,z);if(hi){E.ribs(G,P,8,.16,M('#4b5d55'),x,49.5,z);for(const a of[-1,1])for(const b of[-1,1])E.statue(G,x+a*5.9,35.5,z+b*5.9,3.6,tr,a)}}
  // 中央圓頂
  const n=hi?32:10,dz=cz-4;E.bk(G,31,8,31,st,0,24,dz);E.cor(G,31,31,32,.7,1,tr,0,dz);const R=12;E.cylT(G,R,19,n,E.fac('bs_d',6.28,19,hi?16:9,(f,W,H)=>{f.wall(w,.9);f.R(0,0,W,3,'#b5a88e');f.win(W/2,4,2.8,9.6,{a:1,fr,fw:.4,m:'#cfc6b2',g:[2,4]});for(const q of[0,W])f.pil(q,1.3,3,H-2,fr);f.band(H-2,.6,fr);f.band(H-1,1,fr)}),0,33,dz,[2*PI*R/12,19]);
  if(hi){for(let i=0;i<12;i++)for(const k of[-.075,.075]){const a=(i+.0)/12*PI*2+PI/12*0+k;E.colm(G,sin(a)*(R+1.5),36,dz+cos(a)*(R+1.5),.6,12.6,tr,10,1)}E.mould(G,E.ngon(R+1,n,0,dz),[[-1,0],[1.3,0],[1.3,1.4],[-1,1.4]],tr,34.6);E.mould(G,E.ngon(R+1,n,0,dz),[[-1,0],[1.2,0],[1.8,1],[1.8,1.8],[-1,1.8]],tr,48.8);for(let i=0;i<12;i++){const a=(i+0)/12*PI*2;E.pinn(G,sin(a)*(R+1.6),50.6,dz+cos(a)*(R+1.6),.6,2.2,tr,null,6)}}else E.cyl(G,R+2.4,R+1.4,1.8,n,tr,0,50.2,dz);
  E.cyl(G,R-.2,R-.2,3.4,n,st,0,51.4,dz);const P=[[12.6,0],[12.6,2.6],[11.9,7],[10,11.6],[7.2,15],[4.2,17],[3.2,17.4]];E.turn(G,P,n,dm,0,54.4,dz,12,3);if(hi){E.ribs(G,P.map(p=>[p[0]+.1,p[1]]),12,.38,M('#6b8076',{r:.6}),0,54.4,dz,PI/12,4);for(let i=0;i<12;i++){const a=i/12*PI*2,g=new THREE.Group();E.ext(g,E.arch(-.8,1.6,1.1,7),1.2,M('#6b8076',{r:.6}),0,0,0);E.box(g,.9,1.3,.1,M('#33393a'),0,.2,.62);g.position.set(sin(a)*11.6,60.6,dz+cos(a)*11.6);g.rotation.y=a;G.add(g)}}
  E.cyl(G,2.5,3,7,hi?12:5,tr,0,71.6,dz);if(hi)for(let i=0;i<8;i++){const a=i/8*PI*2;E.cyl(G,.3,.3,6,6,tr,sin(a)*3.1,72,dz+cos(a)*3.1)}E.turn(G,[[3.7,0],[3.4,1.2],[2.1,3],[.7,4.4],[.5,7],[0,7.2]],hi?14:5,dm,0,78.6,dz,5,1);E.sphere(G,.8,gd,0,86.6,dz,hi?10:5);E.box(G,.4,6,.4,gd,0,87.2,dz);E.box(G,2.8,.4,.4,gd,0,91,dz);
  if(hi){for(const s of[-1,1]){for(let i=0;i<4;i++)E.lampp(G,s*22,.3,62-i*9,4.6);for(let i=0;i<4;i++)E.tr(G,s*41,.3,58-i*13,8)}for(const [x,z,c] of[[3,46,'#5b6b7d'],[-8,52,'#8a5a4b'],[10,58,'#59664d'],[-2,40,'#6d5d74']])E.statue(G,x,.3,z,1.75,M(c),x)}
 }});
// ---------- 鏈橋 ----------
E.add({id:'b_chain',key:'鏈橋',city:'b',cat:'bridge',name:'塞切尼鏈橋',nameEn:'Széchenyi Chain Bridge',
 real:'1849 年啟用的吊橋，全長 375 m、主跨 202 m。照片重點：兩座米灰石材的凱旋門式橋塔，單一圓拱開口、又厚又平的大簷口、側面橫條石紋；每側上下兩條藍灰色眼桿鐵鏈垂成弧線、密密吊桿拉住橋面；側面是藍灰鐵格欄杆；兩端橋頭石座上各趴一對石獅；橋上有路燈。',
 views:[[.25,.15],{az:.6,el:.1,d:90,t:[100,20,0]},[-2.7,.25]],
 build(G,hi){const L=E.fitL||375,S=L*.54,w='#c0b69f',st=E.st(w,{b:1.1}),tr=M('#cfc5ae',{r:.9}),ir=M('#77858a',{r:.65,m:.12}),irD=M('#66757a',{r:.65,m:.12}),as=M('#5d6063',{r:.95}),pv=E.cobble('#a8a090'),Ht=46,dk=12;
  if(!E.fitL)E.box(G,L+60,.1,120,M('#ffffff',{r:.28,map:E.river('dnb')}),0,0,0);
  // 橋面：鐵樑、車道、兩側人行道（鐵鏈外側）、格欄
  E.box(G,L,2.2,11.6,irD,0,dk-2.2,0);E.box(G,L,.16,7,as,0,dk,0);for(const s of[-1,1]){E.box(G,L,.5,2.6,pv,0,dk-.4,s*7);E.box(G,L,1.3,.16,E.fac('ch_r',2.6,1.3,hi?40:12,(f,W,H)=>{f.R(0,0,W,H,'#59676c');f.R(0,1.12,W,.18,'#8c9a9e');f.R(0,0,W,.14,'#8c9a9e');for(let i=0;i<2;i++){f.line([[i*1.3,.14],[i*1.3+1.3,1.12]],'#8c9a9e',.09);f.line([[i*1.3+1.3,.14],[i*1.3,1.12]],'#8c9a9e',.09);f.R(i*1.3,0,.1,H,'#8c9a9e')}}),0,dk+.1,s*8.4)}
  if(hi)for(let i=0;i<L/4.2;i++)E.box(G,1.8,.03,.14,M('#d9d6cc'),-L/2+2+i*4.2,dk+.165,0);
  // 石塔
  const tw=s=>{const x=s*S/2,g=new THREE.Group(),bw=19,bd=8.6;E.ext(g,[[-bw/2,0],[bw/2,0],[bw/2,Ht],[-bw/2,Ht]],bd,st,0,0,0,PI/2,[E.arch(-3.9,7.8,dk+9,hi?16:6).map(p=>[p[0],Math.max(dk-2.1,p[1])])]);
   for(const q of[-1,1]){E.bk(g,bd+2,dk+2,6.4,st,0,-.3,q*8.4);if(hi){E.surf(g,8,1,(u,v)=>{const a=PI*u-PI/2;return [cos(a+PI/2)*-(bd/2+1),v*(dk-1),q*(11.6+cos(a)*3)]},st,2,1)}}
   for(const f of[-1,1]){if(hi){for(let i=0;i<14;i++)for(const q of[-1,1])E.box(g,.25,1.5,4.2,tr,f*(bd/2+.1),dk+2+i*1.9,q*6.9);const a=Array.from({length:17},(_,i)=>{const t=i/16*PI;return [f*(bd/2+.1),dk+9+sin(t)*4.4,cos(t)*4.4]});E.tube(g,a,.5,tr,5);E.box(g,.5,2.4,1.4,tr,f*(bd/2+.15),dk+13,0);E.box(g,.4,.7,bw,tr,f*(bd/2+.1),dk+16.2,0)}}
   // 兩側深色水平石紋與厚重平簷
   E.cor(g,bd,bw,Ht-7,.5,.9,tr,0,0,0);if(hi)for(let i=0;i<14;i++)for(const f of[-1,1])E.box(g,.7,1.3,.8,tr,f*(bd/2+.7),Ht-3.4,-bw/2+.8+i*1.34);E.cor(g,bd+.6,bw+.6,Ht-2.4,1.7,2.4,tr,0,0);E.box(g,bd-.6,1.5,bw-1,st,0,Ht,0);
   g.position.x=x;G.add(g)};tw(-1);tw(1);
  // 鐵鏈：上下兩條，主跨拋物線、邊跨到橋頭
  const ch=(x,o)=>{const ax=Math.abs(x);if(ax<=S/2){const t=x/(S/2);return dk+2.2+o+(Ht-9-dk-2.2-o*0)*t*t}const t=(ax-S/2)/(L/2-S/2);return (Ht-9+o)*(1-t)+(dk+.6)*t-Math.sin(t*PI)*2.6},N=hi?Math.round(L/6):Math.max(12,Math.round(L/22));
  for(const s of[-1,1]){for(const o of hi?[0,1.9]:[.8])for(let i=0;i<N;i++){const a=-L/2+L*i/N,b=-L/2+L*(i+1)/N;if(hi){for(const q of[-.16,.16])E.seg(G,[a,ch(a,o),s*5.5+q],[b,ch(b,o),s*5.5+q],.2,ir,4);E.sphere(G,.36,irD,a,ch(a,o),s*5.5,5)}else E.seg(G,[a,ch(a,o),s*5.5],[b,ch(b,o),s*5.5],.62,ir,3)}
   const m=hi?Math.round(L/3.6):Math.round(L/24);for(let i=1;i<m;i++){const x=-L/2+L*i/m;if(Math.abs(Math.abs(x)-S/2)<5)continue;E.seg(G,[x,dk,s*5.5],[x,ch(x,hi&&i%2?1.9:0),s*5.5],hi?.08:.16,ir,3)}
   if(hi)for(let i=0;i<L/22;i++){const x=-L/2+11+i*22;if(Math.abs(Math.abs(x)-S/2)<8)continue;E.lampp(G,x,dk+.1,s*7.9,4.4)}}
  // 橋頭石座與石獅
  for(const s of[-1,1]){const x=s*(L/2+5);E.bk(G,10,dk+.05,22,st,x,-.3,0);for(const q of[-1,1]){const z=q*9;E.bk(G,9,4.6,3.6,st,x,dk,z);E.cor(G,9,3.6,dk+4.6,.3,.5,tr,x,z);const lm=M('#b5aa92',{r:.92}),y=dk+5.1,g=new THREE.Group();if(hi){const b=E.sphere(g,1.25,lm,0,1.15,-.6,10);b.scale.set(.85,.85,2.1);E.sphere(g,1.25,lm,0,2,1.6,10);const hd=E.sphere(g,.85,lm,0,2.5,2.4,9);hd.scale.z=1.1;E.box(g,.7,.6,.6,lm,0,2,2.9);for(const k of[-.75,.75]){E.box(g,.55,.5,2.2,lm,k,0,2.5);E.box(g,.6,1.1,1.5,lm,k*1.2,0,-1.9)}E.tube(g,[[.4,.7,-3],[1.3,.4,-3],[1.4,.3,-1.8]],.17,lm,5)}else E.box(g,2,2.4,5.4,lm,0,0,0);g.position.set(x,y,z);g.rotation.y=s*PI/2;G.add(g)}}
 }});
// ---------- 自由橋 ----------
E.add({id:'b_liberty',key:'自由橋',city:'b',cat:'bridge',name:'自由橋',nameEn:'Liberty Bridge (Szabadság híd)',
 real:'1896 年的懸臂桁架橋，長 333 m、主跨 175 m。照片重點：深綠色鐵桁架，橋塔處最高、往中央與兩端弧線下降，密密的斜桿；每座橋塔是一對格狀鐵柱，柱頂八角鐵亭、細尖頂，最上面金球站著展翅的圖魯爾鳥；兩柱之間有拱形鐵橫樑與匈牙利國徽；石砌橋墩；中央兩條電車軌道，走黃色電車。',
 views:[[.25,.15],{az:.55,el:.1,d:80,t:[40,16,0]},[-2.7,.25]],
 build(G,hi){const L=E.fitL||333,S=L*.526,gr=M('#4f7a62',{r:.65,m:.12}),gD=M('#3f6852',{r:.65,m:.12}),gL=M('#5f8a71',{r:.65,m:.1}),gd=E.gold(),st=E.st('#b3a88f',{b:1.1}),tr=M('#c6bba3',{r:.9}),as=M('#63635f',{r:.95}),dk=11,Hm=30,B=6.6;
  if(!E.fitL)E.box(G,L+60,.1,110,M('#ffffff',{r:.28,map:E.river('dnb')}),0,0,0);
  E.box(G,L,1.4,B*2,gD,0,dk-1.4,0);E.box(G,L,.14,B*2-1,as,0,dk,0);for(const s of[-1,1]){E.box(G,L,.4,3,E.cobble('#a39b8b'),0,dk-.3,s*(B+1.9));E.box(G,L,1.15,.14,E.fac('lb_r',2.4,1.15,hi?40:12,(f,W,H)=>{f.R(0,0,W,H,'#33564a');f.R(0,1,W,.15,'#5f8a71');f.R(0,0,W,.12,'#5f8a71');for(let i=0;i<8;i++)f.R(i*.3,0,.07,H,'#5f8a71')}),0,dk+.1,s*(B+3.3))}
  if(hi){for(const z of[-3.1,-1.6,1.6,3.1])E.box(G,L,.06,.12,M('#b9bcbc',{r:.4,m:.4}),0,dk+.14,z);for(const z of[-2.35,2.35])E.seg(G,[-L/2,dk+6.6,z],[L/2,dk+6.6,z],.04,gD,3)}
  // 上弦：塔處最高，往中央與兩端弧線下降；下弦在墩上往下
  const top=x=>{const ax=Math.abs(x);if(ax<=S/2){const t=1-ax/(S/2);return dk+4.4+(Hm-6-dk-4.4)*Math.pow(1-t,1.75)}const t=(ax-S/2)/(L/2-S/2);return dk+3+(Hm-6-dk-3)*Math.pow(1-t,1.35)},N=2*Math.round((hi?L/7:L/21)/2);
  for(const z of[-B,B]){for(let i=0;i<N;i++){const a=-L/2+L*i/N,b=-L/2+L*(i+1)/N,m=(a+b)/2;if(hi){for(const q of[-.22,.22])E.seg(G,[a,top(a),z+q],[b,top(b),z+q],.26,gr,4);E.seg(G,[a,dk,z],[a,top(a),z],.2,gr,4);const lt=a<0?(Math.abs(m)<S/2):(Math.abs(m)>S/2);const P=lt?[a,dk,b,top(b)]:[a,top(a),b,dk];E.seg(G,[P[0],lt?top(a):P[1],z],[P[2],lt?dk:P[3],z],.16,gL,3);E.seg(G,[P[0],P[1],z],[P[2],P[3],z],.16,gL,3);if(i%1===0&&top(a)>dk+7)E.seg(G,[a,top(a),-B],[a,top(a),B],.13,gr,3)}else{E.seg(G,[a,top(a),z],[b,top(b),z],.55,gr,3);E.seg(G,i%2?[a,dk,z]:[a,top(a),z],i%2?[b,top(b),z]:[b,dk,z],.26,gL,3)}}E.box(G,L,.9,.7,gr,0,dk-.3,z)}
  // 橋墩、橋塔
  for(const s of[-1,1]){const x=s*S/2;E.bk(G,9,dk-1.6,26,st,x,-.3,0);if(hi)for(const q of[-1,1])E.cylT(G,4.5,dk-1.8,14,st,x,-.3,q*13,[8,8]);E.box(G,10,1,28,tr,x,dk-2.3,0);
   for(const q of[-1,1]){const z=q*B;if(hi){for(const a of[-1,1])for(const b of[-1,1])E.seg(G,[x+a*1.5,dk-1,z+b*1],[x+a*.95,Hm,z+b*.75],.24,gr,4);for(let i=0;i<9;i++){const y=dk+i*2.1,k=1.5-.55*i/9;for(const b of[-1,1]){E.seg(G,[x-k,y,z+b*.9],[x+k,y+2.1,z+b*.88],.1,gL,3);E.seg(G,[x+k,y,z+b*.9],[x-k,y+2.1,z+b*.88],.1,gL,3)}for(const b of[-1,1]){E.seg(G,[x+b*k,y,z-.9],[x+b*k,y+2.1,z+.88],.1,gL,3)}}
      E.mould(G,E.rc(2.4,2,x,z),[[0,0],[.5,.4],[.5,.8],[-1,.8]],gr,Hm);E.lathe(G,[[1,0],[.85,.3],[.8,2.6],[1.25,2.9],[1.25,3.3],[.8,3.5]],8,gL,x,Hm+.8,z);for(let k=0;k<4;k++)E.pinn(G,x+cos(k*PI/2+PI/4)*1.4,Hm+.8,z+sin(k*PI/2+PI/4)*1.4,.2,2.4,gr,null,4);E.lathe(G,[[1.1,0],[.7,1.2],[.36,3],[.28,5],[.5,5.3],[.5,5.6],[.2,5.8]],8,gr,x,Hm+4.2,z);E.sphere(G,.62,gd,x,Hm+10.5,z,12);
      const bm=M('#4b4a3a',{r:.55,m:.25});const bd=E.sphere(G,.45,bm,x,Hm+11.7,z,8);bd.scale.set(1.5,.95,.8);bd.rotation.z=.5;E.sphere(G,.24,bm,x+.75,Hm+12.4,z,6);for(const b of[-1,1])E.ext(G,[[0,0],[b*1.1,1.1],[b*2.3,1.3],[b*2,.4],[b*1.1,-.2]],.12,bm,x,Hm+11.8,z,PI/2)}
     else{E.box(G,2.6,Hm-dk+1.4,2,gr,x,dk-.6,z);E.cone(G,1.5,9.6,4,gr,x,Hm+.8,z);E.sphere(G,.6,gd,x,Hm+10.4,z,4)}}
   // 門形拱橫樑與國徽
   if(hi){const p=[],q=[];for(let i=0;i<=14;i++){const t=i/14*2-1;p.push([x,Hm-7+3.6*Math.sqrt(Math.max(0,1-t*t*.96)),t*(B-1)]);q.push([x,Hm-1.6+1.3*(1-t*t),t*(B-1)])}E.tube(G,p,.24,gr,4);E.tube(G,q,.24,gr,4);for(let i=0;i<14;i++){E.seg(G,p[i],q[i+1],.09,gL,3);E.seg(G,q[i],p[i+1],.09,gL,3)}for(let i=0;i<=14;i+=1)E.pinn(G,x,q[i][1],q[i][2],.12,.9,gr,null,4);E.ext(G,[[-.9,0],[0,-.7],[.9,0],[.9,1.6],[-.9,1.6]],.4,M('#8a4038'),x+s*.4,Hm-.8,0,PI/2);E.box(G,.5,.6,1.2,gd,x+s*.4,Hm+.9,0)}else E.box(G,1,3.6,B*2,gr,x,Hm-4,0)}
  for(const s of[-1,1])E.bk(G,10,dk+.05,22,st,s*(L/2+5),-.3,0);
  if(hi&&!E.fitL){for(let i=0;i<L/24;i++)for(const s of[-1,1])E.lampp(G,-L/2+12+i*24,dk+.1,s*(B+3),4.2);const yl=E.fac('lb_t',2.3,3.1,30,(f,W,H)=>{f.R(0,0,W,H,'#d49a2c');f.R(0,1.25,W,1.2,'#e6e0d0');f.win(W/2,1.32,1.8,1.05,{fw:0,m:'#e6e0d0',g:[2,1],sill:0});f.R(0,0,W,.35,'#3a3a3a')});for(const [x,z] of[[-34,2.35],[44,-2.35]]){E.bx(G,18,3.1,2.4,yl,x,dk+.3,z,0,2.3);E.box(G,17,.3,2,M('#8d9290'),x,dk+3.4,z)}}
 }});
// ---------- New York Café ----------
E.add({id:'b_newyork',key:'New York Café',city:'b',cat:'rest',name:'New York Café',nameEn:'New York Café (New York Palace)',
 real:'1894 年的紐約宮，Erzsébet 大道轉角。照片重點：米褐色石材、雕飾繁複的折衷主義立面，約五層，窗戶有石框與陽台；中央塔樓一層層往上收、有時鐘，頂端是鏤空小亭與尖頂；兩側還有較小的尖塔；屋頂線是石欄杆與雕飾；一樓是大圓拱窗的咖啡館與燈具。',
 views:[[.55,.12],[-.3,.22],{az:.5,el:.05,d:30,t:[0,6,8]}],
 build(G,hi){const w='#b0a084',fr='#cabc9f',tr=M('#b8ab92',{r:.92}),st=E.st(w,{b:.7}),gd=E.gold(),
   f=E.fac('ny_f',4.2,27,hi?22:11,(f,W,H)=>{f.wall(w,1.3);f.rust(.6,6.4,.62,.36);f.win(W/2,.5,2.9,5.6,{a:1,fr,fw:.32,m:'#4f4133',g:[2,3],gl:['#5a4630','#a08054'],sill:0,key:1});f.band(6.8,.6,fr);f.win(W/2,8.2,1.7,3.3,{a:1,fr,fw:.28,m:'#cfc5b0',bal:1,g:[2,3]});f.band(12.4,.35,fr);f.win(W/2,13.4,1.6,3,{fr,fw:.28,m:'#cfc5b0',ped:'tri',ph:.6});f.win(W/2,18,1.5,2.7,{fr,fw:.24,m:'#cfc5b0',ped:'seg',ph:.42});f.band(21.8,.45,fr);for(const s of[-1,1])f.win(W/2+s*.75,22.8,.95,2.2,{a:1,fr,fw:.16,m:'#cfc5b0'});f.pil(0,.8,7.4,21.6,fr);f.pil(W,.8,7.4,21.6,fr);f.R(W/2-.9,17.1,1.8,.3,'rgba(60,48,34,.25)');f.band(H-1.2,1.1,fr);f.streak(12,.16)});
  E.pave(G,48,40,.25,E.cobble('#a39a8a'),0,0);
  E.bx(G,42,27,26,f,0,.25,-4,0,4.2);E.cor(G,42,26,27.25,.9,1.2,tr,0,-4);E.roofH(G,40,24,3.4,E.rf('lead','#74797a'),0,28.5,-4,0,[34,18],5);
  if(hi){for(const [x,z,L,r] of[[0,9.3,42,0],[21.3,-4,26,1],[-21.3,-4,26,1]]){E.box(G,r?.4:L,.22,r?L:.4,tr,x,29.6,z);for(let i=0;i<L/.7;i++){const t=-L/2+.35+i*.7;E.box(G,.22,1.1,.22,tr,r?x:x+t,28.5,r?z+t:z)}for(let i=0;i<=L/4.2;i++){const t=-L/2+i*4.2;E.box(G,.7,1.5,.7,tr,r?x:x+t,28.4,r?z+t:z);if(i%2)E.lathe(G,[[.1,0],[.4,.4],[.45,.8],[.15,1.2],[.3,1.5],[0,1.9]],7,tr,r?x:x+t,29.9,r?z+t:z)}}}
  // 中央塔樓：凸出、時鐘、層層收分
  const z0=8.2;E.bx(G,12,33,6,E.fac('ny_t',12,33,hi?20:9,(f,W,H)=>{f.wall(w,1.2);f.rust(.6,6.4,.62,.36);f.win(W/2,.4,4.8,6.4,{a:1,fr,fw:.5,m:'#4f4133',g:[4,3],gl:['#4b3a2a','#9a7a50'],sill:0,key:1});f.band(7.2,.7,fr);for(const s of[-1,0,1]){f.win(W/2+s*3,8.6,1.7,3.4,{a:1,fr,fw:.26,m:'#cfc5b0',bal:1});f.win(W/2+s*3,14,1.6,3,{fr,fw:.26,m:'#cfc5b0',ped:'tri',ph:.55});f.win(W/2+s*3,19,1.5,2.6,{fr,fw:.22,m:'#cfc5b0',ped:'seg',ph:.4})}for(const x of[.7,W/2-1.5,W/2+1.5,W-.7])f.pil(x,.75,7.9,22.4,fr);f.band(22.6,.8,fr);f.circ(W/2,28,2.5,fr);f.circ(W/2,28,2.05,'#e4ddcb');for(let i=0;i<12;i++){const a=i/12*PI*2;f.circ(W/2+cos(a)*1.65,28+sin(a)*1.65,.13,'#3a3632')}f.line([[W/2,28],[W/2+.8,28.6]],'#3a3632',.16);f.line([[W/2,28],[W/2-.3,29.4]],'#3a3632',.12);for(const s of[-1,1])f.win(W/2+s*4.2,25.6,1.4,4,{a:1,fr,m:'#cfc5b0'});f.band(H-1.2,1.1,fr)}),0,.25,z0);
  E.cor(G,12,6,33.25,.7,1,tr,0,z0);const tz=5.8,lv=[[9.6,34,8],[7.4,42.6,7],[5.2,50.2,6.4]];lv.forEach(([s,y,h],i)=>{E.bx(G,s,h,s,E.fac('ny_l'+i,s,h,hi?20:9,(f,W,H)=>{f.wall(w,1.1);f.win(W/2,.8,W*.34,H*.66,{a:1,fr,fw:.3,m:i?'#5a5042':'#cfc5b0',g:[2,3],gl:i?['#3f3a32','#6b6252']:null});for(const x of[.55,W-.55])f.pil(x,.7,.2,H-.8,fr);if(W>7)for(const q of[-1,1])f.win(W/2+q*W*.3,1.2,W*.11,H*.45,{a:1,fr,fw:.16,m:'#cfc5b0'});f.band(H-.8,.7,fr)}),0,y,tz);E.cor(G,s,s,y+h,.55,.7,tr,0,tz);
   if(hi)for(const a of[-1,1])for(const b of[-1,1])E.pinn(G,a*s*.52,y+h+.4,tz+b*s*.52,.42,3.4-i*.5,tr,null,6)});
  E.turn(G,[[2.7,0],[2.2,1.4],[1.2,2.8],[1.5,3.6],[1.2,4.6],[.5,6],[.2,8.6],[0,8.8]],hi?14:5,tr,0,57.3,tz,2,2);if(hi){E.sphere(G,.36,gd,0,66.2,tz,8);for(let i=0;i<8;i++){const a=i/8*PI*2;E.pinn(G,cos(a)*2,58,tz+sin(a)*2,.2,2.4,tr,null,4)}}
  // 兩側小尖塔
  for(const s of[-1,1]){const x=s*17.6;E.bx(G,5.2,6.4,4,E.fac('ny_s',5.2,6.4,hi?22:10,(f,W,H)=>{f.wall(w,1.1);f.win(W/2,.6,1.8,4.4,{a:1,fr,fw:.28,m:'#cfc5b0',g:[2,3]});for(const q of[.5,W-.5])f.pil(q,.6,.2,H-.7,fr);f.band(H-.7,.6,fr)}),x,28.4,7.4);E.cor(G,5.2,4,34.8,.4,.6,tr,x,7.4);if(hi){E.pedi(G,5.6,2.2,3.4,tr,x,35.4,7.4);E.bx(G,2.8,4,2.6,st,x,35.4,7.2,0,8,8);E.turn(G,[[1.7,0],[1.4,1],[.6,2.6],[.5,3.4],[.15,6],[0,6.1]],8,tr,x,39.4,7.2);for(const a of[-1,1])E.pinn(G,x+a*2.5,35.2,8.6,.36,2.8,tr,null,6)}else E.cone(G,2.2,10,4,tr,x,35.4,7.3,PI/4)}
  if(hi){// 咖啡館遮陽、燈具、招牌、旗幟
   E.box(G,10,.9,.3,M('#3b332b'),0,7.1,11.5);E.plane(G,9.6,.8,M('#ffffff',{map:E.tex('ny_g',512,48,(x,w,h)=>{x.fillStyle='#3b332b';x.fillRect(0,0,w,h);x.fillStyle='#d9b865';x.textAlign='center';x.textBaseline='middle';x.font='bold 32px Georgia,serif';x.fillText('NEW YORK CAFÉ',w/2,h/2+2)})}),0,7.55,11.67);
   for(let i=0;i<8;i++){const x=(i<4?-19.2:8.2)+(i%4)*3.7;E.tube(G,[[x,5.2,9.2],[x,5.6,10],[x,5.1,10.3]],.07,M('#3a3632'),4);E.sphere(G,.28,M('#eadfbe',{em:'#3a3018'}),x,4.85,10.3,8)}for(const [x,c] of[[-3.6,['#a8423a','#e6e0d0','#4f7a52']],[3.6,['#a8423a','#e6e0d0','#4f7a52']]]){E.seg(G,[x,11,11.2],[x,13,13.4],.05,tr,4);c.forEach((k,i)=>E.box(G,.06,.55,1.7,M(k),x,11.9-i*.55+.2,12.7))}
   for(const x of[-21,-10,10,21])E.lampp(G,x,.25,16.4,4.6);for(let i=0;i<4;i++){const x=-15+i*3.6;E.cyl(G,.45,.45,.06,12,M('#ded7c6'),x,1,13.6);E.cyl(G,.05,.05,.8,5,M('#3a3632'),x,.25,13.6);for(const a of[-1,1])E.box(G,.42,.9,.42,M('#5a3f2c'),x+a*.85,.25,13.6)}for(const s of[-1,1])E.tr(G,s*22,.25,17,7)}
 }});
// ---------- 中央市場 ----------
E.add({id:'b_market',key:'大市集廳',city:'b',cat:'rest',name:'中央市場',nameEn:'Great Market Hall',
 real:'1897 年的新哥德式市場。照片重點：黃褐磚牆配米白石框與磚紋；正面中央高大山牆、裡面是大圓拱玻璃窗，下面三個拱門；兩側各一座方塔，陡尖屋頂鋪黃、綠、紅褐菱格 Zsolnay 彩瓦、頂上小鐵飾；長長的主屋頂同樣是彩瓦，兩側有較低的側廊與一排拱窗。',
 views:[[.25,.15],[-.55,.25],{az:.2,el:.06,d:62,t:[0,17,56]}],
 build(G,hi){const w='#a98d6a',fr='#d6cab2',tr=M('#d2c5a8',{r:.9}),zs=E.zs('mk',['#978153','#56694f','#83503e','#b39d62']),bs=(f,y0,y1)=>{for(let y=y0;y<y1;y+=.9)f.R(0,y,f.W,.28,'rgba(130,66,44,.5)')},
   sd=E.fac('mk_s',6,14,hi?18:9,(f,W,H)=>{f.wall(w,1.1);bs(f,1.4,H-1);f.R(0,0,W,1.4,'#a99c84');f.win(W/2,2.2,3.4,4,{a:3,fr,fw:.35,m:'#5f6a5c',g:[3,2]});f.win(W/2,7.6,3.4,4.6,{a:1,fr,fw:.4,m:'#5f6a5c',g:[3,3]});f.pil(0,1,0,H-1,fr);f.pil(W,1,0,H-1,fr);f.band(H-.9,.8,fr)});
  E.pave(G,78,166,.3,E.cobble('#a59b8a'),0,0);
  E.bx(G,58,14,130,sd,0,.3,-8,0,6);E.cor(G,58,130,14.3,.6,.9,tr,0,-8);// 側廊單斜彩瓦＋高中殿
  E.roofH(G,58,130,5,zs,0,15.2,-8,0,[26,128],9);E.bx(G,24,5,126,E.fac('mk_c',4,5,hi?16:8,(f,W,H)=>{f.wall('#8f9184',.6);f.win(W/2,.6,3.2,3.6,{fw:.1,fr:'#c9c2ae',m:'#5f6a5c',g:[4,2],sill:0});f.band(H-.5,.5,fr)}),0,19.4,-8,0,4);E.roofG(G,128,26,10,zs,0,24.4,-8,PI/2,9,M(w));
  // 正面中段：大山牆與圓拱玻璃窗、三拱門
  const fz=58,gb=[[-13,0],[13,0],[13,22],[9,26],[9,28],[4.4,33],[4.4,34.6],[0,38],[-4.4,34.6],[-4.4,33],[-9,28],[-9,26],[-13,22]];E.ext(G,gb,6,M(w,{r:.92}),0,.3,fz-3);
  E.facS(G,gb.map(p=>[p[0]*.995,p[1]]),-13,26,38,E.fac('mk_g',26,38,hi?15:7,(f,W,H)=>{f.wall(w,1);bs(f,1.4,H);f.R(0,0,W,1.4,'#a99c84');for(const s of[-1,0,1])f.win(W/2+s*7,.2,4.6,7,{a:1,fr,fw:.6,m:'#4f5a4e',g:[3,3],gl:['#3a3f3c','#6b6f62'],sill:0,key:1});f.band(9,.9,fr);f.win(W/2,11,14,13.6,{a:1,fr,fw:1,m:'#5f6a5c',g:[7,4],mw:.24,gl:['#46525a','#8697a0']});for(const s of[-1,0,1])f.win(W/2+s*2.6,27.6+(s?0:.8),1.3,3.4,{a:1,fr,fw:.24,m:'#5f6a5c'});for(const x of[.8,W-.8])f.pil(x,1.4,1.4,21,fr)}),0,.32,fz+.05);
  if(hi){const e=gb.slice(2).map(p=>[p[0],p[1]+.45,fz-3]);for(let i=0;i<e.length-1;i++){const a=e[i],b=e[i+1],L=Math.hypot(b[0]-a[0],b[1]-a[1]),m=E.put(G,new THREE.BoxGeometry(L+.5,.8,7),tr,(a[0]+b[0])/2,(a[1]+b[1])/2,fz-3);m.rotation.z=Math.atan2(b[1]-a[1],b[0]-a[0])}E.pinn(G,0,39,fz-3,.9,4.4,tr,E.gold(),6);for(const s of[-1,1])for(const [x,y] of[[13,22.6],[9,28.4],[4.4,35]])E.pinn(G,s*x,y,fz-3,.7,3.6,tr,null,6)}
  // 兩側方塔：彩瓦陡尖頂
  for(const s of[-1,1]){const x=s*17.6,z=fz-3.4;E.bx(G,9,27,9,E.fac('mk_t',9,27,hi?17:9,(f,W,H)=>{f.wall(w,1);bs(f,1.4,H);f.R(0,0,W,1.4,'#a99c84');f.win(W/2,.3,3,5.6,{a:1,fr,fw:.4,m:'#4f5a4e',sill:0});f.band(9,.8,fr);f.win(W/2,10.6,2.6,5.4,{a:1,fr,fw:.35,m:'#5f6a5c',g:[2,3]});f.band(18,.7,fr);for(const q of[-1,1])f.win(W/2+q*1.7,19.6,1.7,4.6,{a:1,fr,fw:.28,m:'#5f6a5c',g:[2,3]});for(const q of[.6,W-.6])f.pil(q,1.1,1.4,H-1.2,fr);f.band(H-1.1,1,fr)}),x,.3,z);E.cor(G,9,9,27.3,.7,1,tr,x,z);E.roofH(G,9.8,9.8,17,zs,x,28.3,z,0,[1.6,.5],7);
   if(hi){for(const a of[-1,1])for(const b of[-1,1]){E.cyl(G,.7,.7,3,8,tr,x+a*4.5,27,z+b*4.5);E.cone(G,.95,4.2,8,zs,x+a*4.5,30,z+b*4.5)}for(const k of[-.8,.8]){E.sphere(G,.24,E.gold(),x+k,46.2,z,6);E.cone(G,.12,2,4,M('#4f5a4e'),x+k,46.2,z)}E.box(G,2.2,.4,1,tr,x,45,z)}
   E.bx(G,9.6,14,9,sd,s*26,.3,fz-4.5,0,6);E.cor(G,9.6,9,14.3,.5,.8,tr,s*26,fz-4.5);E.roofH(G,9.6,9,7,zs,s*26,15.1,fz-4.5,0,[2,2],8)}
  if(hi){for(const s of[-1,1])for(let i=0;i<9;i++){const g=new THREE.Group();E.roofG(g,7,7,4.6,zs,0,14.6,0,PI/2,8,M(w));g.position.set(s*27,0,-64+i*14);g.rotation.y=PI/2;G.add(g)}for(const s of[-1,1]){for(let i=0;i<4;i++)E.lampp(G,s*(10+i*7.6),.3,70,4.8);for(let i=0;i<3;i++)E.tr(G,s*35,.3,64-i*40,8)}for(let i=0;i<4;i++){const x=-24+i*16;E.box(G,3.4,.9,1.6,M('#7a5a3e'),x,.3,67);E.box(G,4,.12,2.4,M(i%2?'#a8423a':'#4f7a52'),x,2.9,67);for(const a of[-1,1])E.cyl(G,.05,.05,2.6,5,M('#5f574a'),x+a*1.8,.3,67.9);for(let k=0;k<8;k++)E.sphere(G,.22,M(['#a8362c','#c08a3a','#5f7d3e'][k%3]),x-1.4+k*.4,1.35,67+(k%2)*.4,6)}}
 }});
// ---------- Szimpla Kert ----------
E.add({id:'b_szimpla',key:'Szimpla Kert',city:'b',cat:'rest',name:'Szimpla Kert',nameEn:'Szimpla Kert (Kazinczy utca 14)',
 real:'Kazinczy 街上由廢棄老公寓改成的「廢墟酒吧」。照片重點：兩層老屋、灰褐灰泥大片剝落露出紅磚，牆上爬滿常春藤與塗鴉；門口掛黃白色木招牌「Szimpla Kertmozi」；中庭露天，掛彩色燈泡、舊桌椅、植物，還有拆開當座位的東德小車。',
 views:[[.3,.35],[-.5,.3],{az:.3,el:.5,d:40,t:[0,2,-4]}],
 build(G,hi){const w='#a3957c',ruin=(f,W,H,n)=>{for(let i=0;i<n;i++){const x=f.r()*W,y=f.r()*H*.8,R=.4+f.r()*1.1,p=[];for(let k=0;k<9;k++){const a=k/9*PI*2,q=R*(.6+f.r()*.6);p.push([x+cos(a)*q,y+sin(a)*q*.8])}f.poly(p.map(a=>[a[0]+.05,a[1]-.05]),'rgba(40,30,24,.4)');f.poly(p,'#8a5644');const c=f.c;c.save();c.beginPath();p.forEach((a,k)=>k?c.lineTo(a[0],H-a[1]):c.moveTo(a[0],H-a[1]));c.clip();for(let b=0;b<14;b++){const yy=y-R*1.2+b*.2;f.R(x-R*1.3,yy,R*2.6,.035,'#b8a68c');for(let k=0;k<12;k++)f.R(x-R*1.3+k*.4+(b%2)*.2,yy,.035,.2,'#b8a68c')}c.restore()}},
   f1=E.fac('sk_f',9.6,8.6,hi?36:13,(f,W,H)=>{f.wall(w,1.8);ruin(f,W,H,8);f.streak(24,.24);f.R(0,0,W,.7,'#7d7260');for(const x of[1.6,4.8,8])f.win(x,5.2,1.15,2.1,{fr:'#b9ad95',fw:.18,m:'#7b6a55',ped:'flat',gl:['#2f3436','#59605f']});for(const x of[1.6,8])f.win(x,1.2,1.25,2.3,{fr:'#b9ad95',fw:.16,m:'#5c6a58',gl:['#2f3436','#59605f']});f.R(3.9,1.1,1.8,2.4,'#4f6470');f.text('ART',4.8,2.5,.9,'#d8a23a','italic bold');f.line([[4,1.4],[4.5,2],[5,1.5],[5.6,2.1]],'#b8473a',.12);f.band(4.4,.2,'#b3a78f');f.band(H-.6,.5,'#b3a78f')}),
   f2=E.fac('sk_i',4.4,7.8,hi?30:12,(f,W,H)=>{f.wall('#9b8a70',1.7);ruin(f,W,H,3);f.streak(14,.22);f.win(W/2,.3,1.5,2.7,{fr:'#ae9f86',m:'#4f6a63',gl:['#4a3a28','#94703f'],sill:0});f.win(W/2,4.5,1.2,2,{fr:'#ae9f86',m:'#6b5844'});f.R(0,3.7,W,.2,'#6d6250')}),rf=E.rf('clay','#7d4a3a'),iv=[M('#3f5c33',{r:1}),M('#537341',{r:1})],wd=M('#6f4f36');
  E.pave(G,34,40,.25,E.cobble('#8d857a'),0,0);
  // 臨街樓（中間通道口）、兩側翼與後棟圍出中庭
  E.bx(G,12.4,8.6,7,f1,-9.3,.25,11.5,0,9.6);E.bx(G,12.4,8.6,7,f1,9.3,.25,11.5,0,9.6);E.bx(G,6.4,4.6,7,E.fac('sk_u',6.4,4.6,hi?30:12,(f,W,H)=>{f.wall(w,1.6);ruin(f,W,H,3);f.win(W/2,1,1.3,2.1,{fr:'#b9ad95',m:'#7b6a55',ped:'flat',gl:['#2f3436','#59605f']});f.band(H-.6,.5,'#b3a78f')}),0,4.25,11.5);E.cor(G,31,7,8.85,.35,.5,M('#a99d86'),0,11.5);E.roofG(G,31,8,3.2,rf,0,9.35,11.5,0,3,M(w));
  for(const s of[-1,1]){E.bx(G,5.6,7.8,24,f2,s*12.7,.25,-4,0,4.4);E.roofG(G,24,6.2,2.2,rf,s*12.7,8.05,-4,PI/2,3,M(w))}E.bx(G,31,7.8,4,f2,0,.25,-17,0,4.4);E.roofG(G,31,4.8,2,rf,0,8.05,-17,0,3,M(w));
  // 招牌
  E.box(G,3.8,1.1,.16,M('#d8c48e'),0,4.7,15.6);E.plane(G,3.7,1,M('#ffffff',{map:E.tex('sk_s',256,72,(x,w,h)=>{x.fillStyle='#dcca94';x.fillRect(0,0,w,h);x.strokeStyle='#8a5a34';x.lineWidth=5;x.strokeRect(4,4,w-8,h-8);x.fillStyle='#5a3322';x.textAlign='center';x.textBaseline='middle';x.font='italic bold 32px Georgia,serif';x.fillText('Szimpla',w/2,24);x.font='bold 22px Georgia,serif';x.fillText('KERTMOZI',w/2,52)})}),0,5.25,15.7);
  if(hi){for(const s of[-1.5,1.5])E.seg(G,[s,5.7,15.6],[s,6.6,15],.03,M('#3a3632'),4);
   // 常春藤：牆面密生葉叢
   const r=E.rng('ivy');const lf=(x,y,z,s,k)=>{const g=new THREE.IcosahedronGeometry(s,0);const m=E.put(G,g,iv[k%2],x,y,z,r()*3,r()*3);m.scale.z=.55};for(let i=0;i<150;i++){const t=r();lf(-15.4+t*5.5+r()*1.2,.6+Math.pow(r(),.8)*(8.6-t*2.4),15.1,.22+r()*.22,i)}for(let i=0;i<110;i++){const t=r();lf(11+t*4.6,3+r()*6*(.5+t*.5),15.1,.2+r()*.2,i)}for(let i=0;i<120;i++){const s=i%2?1:-1;lf(s*9.8,.6+r()*6.8,-14+r()*20,.2+r()*.24,i)}
   // 中庭：二樓木廊、燈串、桌椅、大樹、拆開的小車
   for(const s of[-1,1]){E.box(G,1.5,.14,22,wd,s*9.1,3.9,-4);for(let i=0;i<7;i++){E.cyl(G,.07,.07,3.7,5,wd,s*8.4,.25,-14+i*3.4)}E.box(G,.07,.08,22,wd,s*8.4,4.95,-4);for(let i=0;i<44;i++)E.box(G,.05,1,.05,wd,s*8.4,4,-14.8+i*.5)}
   const bc=['#c9584a','#d8a23a','#5f8fb0','#6f9a58','#d9cfae'];for(let k=0;k<6;k++){const z=-13+k*3.6;let p=null;for(let i=0;i<=16;i++){const t=i/16*2-1,q=[t*8.4,5.6-1.1*(1-t*t),z+sin(k+t*2)*.5];if(p)E.seg(G,p,q,.02,M('#3a3632'),3);if(i%2)E.sphere(G,.13,M(bc[(i+k)%5],{em:E.shade(bc[(i+k)%5],-.72)}),q[0],q[1]-.14,q[2],6);p=q}}
   for(let i=0;i<9;i++){const x=-5.6+(i%3)*5.4,z=-12+Math.floor(i/3)*6.4;if(i===4)continue;E.box(G,1.5,.08,.9,M(['#7b5a3c','#5c7466','#8a4a3c'][i%3]),x,1,z,i*.3);E.cyl(G,.06,.06,.78,5,M('#3a3632'),x,.25,z);for(const a of[-1,1]){E.box(G,.45,.45,.45,M(['#a8703c','#4f6a80','#8a8a5a'][(i+(a>0?1:0))%3]),x+a*1.15,.25,z,i);E.box(G,.45,.55,.07,M(['#a8703c','#4f6a80','#8a8a5a'][(i+(a>0?1:0))%3]),x+a*1.35,.7,z,PI/2)}}
   const tb=M('#8fa3a6',{r:.5}),g=new THREE.Group();E.ext(g,[[-1.75,.35],[1.75,.35],[1.75,.85],[1.05,.95],[.95,.98],[-1,.98],[-1.7,.92]],1.45,tb,0,0,0);E.box(g,.7,.35,1.2,M('#8a4a3c'),.1,.6,0);E.box(g,.12,.7,1.2,M('#8a4a3c'),-.35,.7,0);E.box(g,.05,.55,1.35,M('#5d7078'),.95,.95,0);for(const x of[-1.1,1.15])for(const z of[-.72,.72]){const m=E.put(g,new THREE.CylinderGeometry(.3,.3,.18,14),M('#2f2e2d',{r:.95}),x,.3,z);m.rotation.x=PI/2;const h=E.put(g,new THREE.CylinderGeometry(.16,.16,.2,10),M('#b9bcbc'),x,.3,z);h.rotation.x=PI/2}for(const z of[-.5,.5]){const l=E.sphere(g,.14,M('#efe8cf'),1.76,.68,z,8);l.scale.x=.4}g.position.set(.2,.25,-6);g.rotation.y=.5;G.add(g);
   E.tr(G,-3,.25,-1.5,8.6,0,3);for(let i=0;i<10;i++){const s=i%2?1:-1;E.cyl(G,.26,.2,.45,8,M('#a05f42'),s*7.4,.25,-14+i*1.9);E.sphere(G,.42,iv[i%2],s*7.4,1,-14+i*1.9,7)}for(const [x,z,c] of[[1.4,17.6,'#5b6b7d'],[-1.8,18.2,'#8a5a4b'],[3,0,'#6d5d74'],[-5,3,'#59664d']])E.statue(G,x,.25,z,1.74,M(c),x);E.lampp(G,-6,.25,17.6,4.4)}
  else{E.tr(G,-2,.25,-3,8.6,0,3);E.box(G,5,6,.5,iv[0],-13,1,15);E.box(G,12,.9,16,wd,0,.25,-5)}
 }});
// ---------- 多瑙河 ----------
E.add({id:'b_danube',key:'多瑙河',city:'b',cat:'river',name:'多瑙河（布達佩斯段）',nameEn:'Danube (Budapest)',
 real:'由北往南穿過布達佩斯，寬約 300–600 m；照片重點：灰綠帶藍的河水、細碎波光，西岸是起伏綠樹的布達山丘（城堡山、蓋勒特山），東岸是平坦的佩斯街區，紅瓦屋頂的四、五層樓；北段河中是綠樹成林的瑪格麗特島；兩岸石砌堤岸、河上有遊船。',
 views:[[.0,.9,.75],[.5,.45],[-2.5,.4]],
 build(G,hi){const rt=E.river('dnb'),wa=M('#ffffff',{r:.3,map:rt}),emb=E.st('#a89d89',{b:1.2}),gs=E.grass('#728f55'),gH=E.grass('#64834a'),cx=z=>70*sin(z/620)+30*sin(z/260+1),hw=z=>170+(z<-450?70*Math.min(1,(-450-z)/300):0);
  E.box(G,1600,3,2500,E.grass('#8e9a72'),0,0,0);
  const nz=hi?60:22,P=[],U=[];for(let i=0;i<nz;i++){const a=-1250+2500*i/nz,b=-1250+2500*(i+1)/nz,q=[[cx(a)-hw(a),a],[cx(a)+hw(a),a],[cx(b)+hw(b),b],[cx(b)-hw(b),b]];for(const k of[0,2,1,0,3,2]){P.push(q[k][0],4.2,q[k][1]);U.push(q[k][1]/220,(q[k][0]-cx(q[k][1]))/200)}}E.put(G,E.geo(P,U),wa,0,0,0);
  for(const s of[-1,1])for(let i=0;i<nz;i++){const a=-1250+2500*i/nz,b=-1250+2500*(i+1)/nz,A=[cx(a)+s*(hw(a)+7),a],B=[cx(b)+s*(hw(b)+7),b],L=Math.hypot(B[0]-A[0],B[1]-A[1]);E.bk(G,L+3,9,14,emb,(A[0]+B[0])/2,0,(A[1]+B[1])/2,-Math.atan2(B[1]-A[1],B[0]-A[0]),30)}
  // 瑪格麗特島
  {const p=[];const n=hi?28:12;for(let i=0;i<n;i++){const a=i/n*PI*2;p.push([cx(-820+sin(a)*330)+cos(a)*62,-820+sin(a)*330])}E.mould(G,p,[[0,4],[-3,8.5]],emb,0);E.flat(G,p.map(q=>q).reverse(),gs,8.5,.02)}
  const r=E.rng('dan'),bl=[M('#4c6b3a',{r:1}),M('#5d7f48',{r:1}),M('#45633a',{r:1})],tree=(x,y,z,s)=>{const m=E.put(G,new THREE.IcosahedronGeometry(s,hi?1:0),bl[Math.floor(r()*3)],x,y+s*.75,z,r()*6);m.scale.y=.85};for(let i=0;i<(hi?90:12);i++){const a=r()*6.28,q=Math.sqrt(r()),z=-820+sin(a)*300*q;tree(cx(z)+cos(a)*48*q,8,z,hi?10+r()*7:26)}
  // 布達山丘
  const hill=(x,z,R,H,k)=>{const n=hi?26:9;E.surf(G,n,hi?6:2,(u,v)=>{const a=u*PI*2,q=1+.12*sin(a*3+k)+.07*sin(a*5+k*2),rr=R*(1-v)*q;return [x+cos(a)*rr,3+H*(1-Math.pow(1-v,1.7))*(1),z+sin(a)*rr*1.25]},gH,R/14,R/24);for(let i=0;i<(hi?46:5);i++){const a=r()*6.28,t=.25+r()*.65,rr=R*t;tree(x+cos(a)*rr,H*(1-Math.pow(t,1.7)),z+sin(a)*rr*1.25,hi?9+r()*8:24)}};
  hill(-520,150,190,74,1);hill(-470,820,215,130,2);hill(-640,-560,170,86,3);
  // 城堡山上的宮殿、蓋勒特山紀念碑
  E.box(G,46,24,190,M('#cfc7b5'),-500,68,150);E.roofG(G,190,50,10,E.rf('lead'),-500,92,150,PI/2,20,null);E.dome(G,17,M('#7fae9b'),-500,100,150,1.2,hi?18:7);E.cyl(G,17,17,14,hi?18:7,M('#ddd5c4'),-500,90,150);E.cyl(G,3,5,34,6,M('#d6cfbf'),-440,126,820);
  // 兩岸街區：紅瓦四、五層樓（圍合街廓）
  const wl=['#cdbf9f','#c9b28c','#d6cdb8','#bfa98a','#c7b8a4'],rf=E.rf('clay'),fc=wl.map((c,i)=>E.town('dn_h'+i,{W:8,H:22,wall:c,fr:'#e2d8c2',g:5,gk:'shop',fl:[4.4,4.3,4.2,4.09],w:[{n:2,w:.5}],ppm:hi?12:6}));let k=0;
  const nx=hi?4:2,mz=hi?20:8;for(let j=0;j<mz;j++)for(let i=0;i<nx;i++){const z=-1180+2360*(j+.5)/mz,x=cx(z)+hw(z)+90+i*(hi?120:230),D=hi?92:230,W=hi?88:170,H=20+(k*7%5)*1.4;if(x+W/2>795){k++;continue}E.bx(G,W,H,D,fc[k%5],x,3,z,0,8,22);if(hi){E.roofH(G,W+2,D+2,9,rf,x,H+3,z,0,[W-26,D-26],26);E.box(G,W-32,9.4,D-32,M('#a59b86'),x,H+3-.2,z)}else E.roofH(G,W,D,9,rf,x,H+3,z,0,[W-40,D-50],26);k++}
  for(let j=0;j<(hi?22:6);j++){const z=-1150+2300*(j+.5)/(hi?22:6);if(!hi&&z>500&&z<1000)continue;const x=cx(z)-hw(z)-62;const near=(a,b,R)=>Math.hypot(x-a,(z-b)/1.25)<R*.9;if(near(-520,150,190)||near(-470,820,215)||near(-640,-560,170))continue;E.bx(G,60,19,80,fc[j%5],x,3,z,0,8,22);E.roofH(G,62,82,8,rf,x,22,z,0,[34,56],26)}
  // 兩座橋的示意、遊船
  for(const [z,c] of[[60,'#8d9698'],[640,'#4f7a62'],[-420,'#b9a24a']]){const w=hw(z);E.box(G,2*w+30,4,16,M(c),cx(z),13,z);for(const s of[-1,1])E.box(G,12,z===-420?12:34,22,M(z===640?'#4f7a62':'#c0b69f'),cx(z)+s*w*.45,4,z)}
  if(hi)for(let i=0;i<7;i++){const z=-1000+i*310,x=cx(z)+(i%2?60:-55),g=new THREE.Group();E.ext(g,[[-22,0],[20,0],[27,5],[-22,4]],10,M('#e2ddd0'),0,0,0);E.box(g,32,4,8,M('#7d8f99'),-3,4,0);E.box(g,30,1,9,M('#e2ddd0'),-3,8,0);g.position.set(x,4.2,z);g.rotation.y=PI/2+.1*(i%3-1);G.add(g)}
 }});
})();
