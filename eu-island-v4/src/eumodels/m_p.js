// 布拉格：照實景尺寸（公尺）建模
(function(){const E=EU,M=E.M,PI=Math.PI;
const C={stone:'#cbbfa6',stoneD:'#a99c84',slate:'#4d545c',gold:'#d8b04a',cob:'#a8a091',bronze:'#5b6b5e',tile:'#b5583a',cream:'#efe3c6',plaster:'#e9dcc0'};
const gold=()=>M(C.gold,{r:.35,m:.6});
// ---------- 舊城廣場與天文鐘 ----------
function dialTex(){return E.tex('orloj',256,128,(x,w,h)=>{
 // 左：天文鐘面
 const cx=64,cy=64,R=62;x.fillStyle='#6a5a3a';x.fillRect(0,0,w,h);
 x.fillStyle='#d9b45a';x.beginPath();x.arc(cx,cy,R,0,7);x.fill();
 x.fillStyle='#2f3f6e';x.beginPath();x.arc(cx,cy,R*.78,0,7);x.fill();               // 夜（深藍，不用黑）
 x.fillStyle='#d77a3a';x.beginPath();x.arc(cx,cy+6,R*.78,PI*1.08,PI*1.92);x.lineTo(cx,cy);x.fill();// 晨昏
 x.fillStyle='#4f8fc9';x.beginPath();x.arc(cx,cy+14,R*.74,PI*1.14,PI*1.86);x.lineTo(cx,cy+8);x.fill();// 白天天藍
 x.strokeStyle='#e8c766';x.lineWidth=3;x.beginPath();x.arc(cx,cy-12,R*.5,0,7);x.stroke();           // 黃道環
 x.fillStyle='#f0d98a';for(let i=0;i<24;i++){const a=i/24*PI*2;x.fillRect(cx+Math.cos(a)*R*.88-2,cy+Math.sin(a)*R*.88-2,4,4)}
 x.strokeStyle='#f3e2a0';x.lineWidth=2.5;x.beginPath();x.moveTo(cx,cy);x.lineTo(cx+R*.7,cy-R*.3);x.stroke();
 x.fillStyle='#f4d35e';x.beginPath();x.arc(cx+R*.45,cy-R*.19,5,0,7);x.fill();
 // 右：日曆盤
 const dx=192;x.fillStyle='#c9a24e';x.beginPath();x.arc(dx,cy,R,0,7);x.fill();x.fillStyle='#e7d7a6';x.beginPath();x.arc(dx,cy,R*.82,0,7);x.fill();
 for(let i=0;i<12;i++){const a=i/12*PI*2;x.fillStyle=['#7aa0c8','#c98a5a','#8bb27a'][i%3];x.beginPath();x.arc(dx+Math.cos(a)*R*.62,cy+Math.sin(a)*R*.62,9,0,7);x.fill()}
 x.fillStyle='#b7473a';x.beginPath();x.arc(dx,cy,R*.24,0,7);x.fill();x.fillStyle='#e9c75c';x.beginPath();x.arc(dx,cy,R*.12,0,7);x.fill()})}
function towerTop(G,hi,x,z,w,y0,rh,roof,g){ // 方塔頂：四角小塔＋中央尖頂
 E.hip(G,w,w,rh,roof,x,y0,z,0,[0,0]);
 if(hi){E.box(G,w*.3,rh*.12,w*.3,roof,x,y0+rh,z);E.spire(G,w*.16,rh*.35,8,roof,x,y0+rh*1.1,z);E.sphere(G,w*.05,g,x,y0+rh*1.47,z,6)}else E.spire(G,w*.14,rh*.3,4,roof,x,y0+rh,z,PI/4);
 for(const [a,b] of [[-1,-1],[1,-1],[1,1],[-1,1]]){const px=x+a*w*.5,pz=z+b*w*.5;if(hi){E.cyl(G,w*.11,w*.09,rh*.3,8,M(C.stone),px,y0-rh*.15,pz);E.cone(G,w*.13,rh*.55,8,roof,px,y0+rh*.15,pz);E.sphere(G,w*.03,g,px,y0+rh*.72,pz,6)}else E.cone(G,w*.12,rh*.6,4,roof,px,y0-rh*.1,pz,PI/4)}}
E.add({id:'p_orloj',key:'舊城廣場與天文鐘',city:'p',cat:'spot',name:'舊城廣場與天文鐘',nameEn:'Old Town Square · Astronomical Clock',
 real:'舊市政廳塔高 69.5 m，四角小塔包著陡峭石板尖頂；天文鐘 1410 年裝在塔的南面，上為天文盤、下為日曆盤，頂上兩扇使徒窗；背後是提恩教堂 80 m 雙塔（黑灰尖頂＋金球）與胡斯紀念碑。',
 views:[{az:.12,el:.05,d:34,t:[0,9,5]},[.75,.3],[-2.6,.35]],
 build(G,hi){const st=M(C.stone,{map:E.stone('pst','#cbbfa6','#b9ad94')}),stP=M(C.stone),roof=M(C.slate,{r:.6}),g=gold();
  E.box(G,70,.3,62,M(C.cob,{map:E.stone('cob','#aea594','#9c9383')}),0,0,-10);
  // 市政廳塔 10×10，牆身到 50 m，迴廊、四角小塔與尖頂
  const tw=M(C.stone,{map:E.facade('ptow',{wall:'#c9bda3',win:'#4b5a72',fr:'#b4a78c',arch:1,ww:.22,wh:.6})});
  E.box(G,10,50,10,hi?tw:stP,0,0,0,0,[10,14]);
  if(hi){E.box(G,11.2,1,11.2,stP,0,49.5,0);E.box(G,11.6,2.6,11.6,M('#d8cdb4',{map:E.facade('pgal',{wall:'#d6cbb2',win:'#5a6a82',arch:1,ww:.5,wh:.62,wy:.2})}),0,50.5,0,0,[2.9,2.6])}
  towerTop(G,hi,0,0,11.6,53,14,roof,g);E.spire(G,.25,3,6,g,0,67,0);
  // 天文鐘（南面 +z）
  const z0=5.02,dial=M('#ffffff',{map:dialTex(),r:.5});
  E.box(G,5,11.5,.7,stP,0,2.5,z0+.35);
  E.disc(G,1.55,dial,0,9.6,z0+.72,0,28,[0,0,.5,1]);E.disc(G,1.25,dial,0,5.2,z0+.72,0,28,[.5,0,.5,1]);
  if(hi){E.box(G,3.2,1.6,.3,M('#3b4a68'),0,12.4,z0+.72);E.box(G,.2,1.6,.32,stP,0,12.4,z0+.73);
   E.gable(G,1.4,5.6,2.6,stP,0,14,z0+.4,PI/2);E.pinn(G,0,16.4,z0+.6,.35,2.2,stP,g);
   for(const s of[-1,1]){E.figure(G,s*2.05,7.9,z0+.9,1.3,M('#8d8a80'));E.figure(G,s*2.05,10.2,z0+.9,1.3,M('#8d8a80'));E.pinn(G,s*2.3,14,z0+.5,.25,2.4,stP,g)}}
  // 舊市政廳（西側）與分米之家（灰白刮畫）
  E.box(G,14,16,12,M(C.plaster,{map:E.facade('poth',{wall:'#ead9b8',win:'#55657e',fr:'#cdb58e',ww:.4,wh:.5,sill:'#cdb58e'})}),-12,0,-1,0,[3.5,4]);E.gable(G,14,12,7,M(C.tile,{map:E.tiles('pt','#b5583a','#9d4a30')}),-12,16,-1);
  if(hi){E.box(G,11,15,11,M('#ddd8cc',{map:E.facade('pmin',{wall:'#dedad0',win:'#4f5d73',fr:'#9a968c',ww:.36,wh:.48,band:'#a9a59a'})}),-24.5,0,0,0,[2.75,3.75]);E.gable(G,11,11,5,M(C.tile,{map:E.tiles('pt','#b5583a','#9d4a30')}),-24.5,15,0);
   // 東側小禮拜堂凸窗
   E.cyl(G,1.5,1.2,4,6,stP,6,13,1.5);E.cone(G,1.6,3.6,6,roof,6,17,1.5)}
  // 提恩教堂（東北，正面朝廣場 +z），雙塔 80 m
  const tz=-38,tx=24,tyn=M('#c3b79c',{map:E.facade('ptyn',{wall:'#c5b99e',win:'#56647a',arch:1,ww:.26,wh:.62})});
  for(const s of[-1,1]){E.box(G,9,56,9,hi?tyn:M('#c3b79c'),tx+s*8.5,0,tz,0,[9,12]);towerTop(G,hi,tx+s*8.5,tz,9.6,56,22,roof,g);
   if(hi)for(const [a,b] of[[0,-1],[1,0],[0,1],[-1,0]])E.cone(G,.7,8,6,roof,tx+s*8.5+a*4.8,56,tz+b*4.8)}
  E.box(G,8,44,4,M('#c3b79c'),tx,0,tz);E.ext(G,[[-4,0],[4,0],[0,12]],3.6,stP,tx,44,tz);
  if(hi){E.box(G,1.6,3,.4,g,tx,46,tz+2.1)}
  E.box(G,22,30,46,M('#c3b79c'),tx,0,tz-26);E.gable(G,46,22,18,roof,tx,30,tz-26,PI/2);
  // 提恩學校前的拱廊房子（遮住教堂下半部，照片上就是這樣）
  const hs=[['#e8d2a8',-7],['#dfe0d0',0],['#e9c9a0',7]];hs.forEach(([c,o])=>{E.box(G,7,17,10,M(c,{map:E.facade('ptynh'+c,{wall:c,win:'#56657c',fr:'#c8b48f',ww:.42,wh:.48,sill:'#c8b48f'})}),tx+o,0,tz+12,0,[2.3,3.4]);E.gable(G,7,10,6,M(C.tile,{map:E.tiles('pt','#b5583a','#9d4a30')}),tx+o,17,tz+12,PI/2)});
  if(hi){const a=E.arcade(21,4.2,6,2.6,3.6);E.ext(G,a.pts,.6,M('#e3d2b0'),tx,0,tz+17.3,0,a.holes)}
  // 胡斯紀念碑
  const hz=-8,hx=14;E.box(G,12,1.2,7,M('#9a9a92'),hx,.3,hz);
  if(hi){E.box(G,3,2.6,2.6,M('#7f8079'),hx,1.5,hz);E.figure(G,hx,4.1,hz,4.2,M(C.bronze,{r:.6,m:.3}));for(let i=0;i<9;i++){const a=i/8*PI*1.2-PI*.1;E.figure(G,hx+Math.cos(a)*4.5*(i%2?1:.8),1.5,hz+Math.sin(a)*1.6+.6,2.4+(i%3)*.3,M(C.bronze,{r:.6,m:.3}),a)}}
  else E.box(G,9,3.2,4,M(C.bronze),hx,1.5,hz);
 }});
// ---------- 跳舞的房子 ----------
E.add({id:'p_dancing',key:'跳舞的房子',city:'p',cat:'spot',name:'跳舞的房子',nameEn:'Dancing House',
 real:'1996 年 Gehry 與 Milunić 設計。轉角是「琴吉」玻璃塔，中段收腰、下段向外撐在彎柱上；旁邊是「佛雷」圓塔，窗戶錯落凸出，頂上一團扭曲的金屬網「美杜莎」；主樓米白色、橫向波浪飾線。',
 views:[[-.25,.12],[.6,.25],[-2.6,.3]],
 build(G,hi){const cream=M('#e6dcc5'),glass=M('#9fb4c2',{r:.15,m:.5,op:.82}),frame=M('#b7b4ad',{r:.5,m:.4});
  E.box(G,40,.3,26,M('#a9a59c'),4,0,0);
  // 主樓（沿河岸，向 -x 延伸），7 層＋屋頂層
  const mf=M('#e3d8bf',{map:E.facade('pdh',{wall:'#e4d9c0',win:'#5b6c80',fr:'#cbbf9f',ww:.46,wh:.42,wy:.3,sill:'#d2c6a8'})});
  E.box(G,18,24,13,mf,15,0,-1,0,[2.25,3.1]);
  if(hi)for(let f=1;f<8;f++){const y=f*3.1;for(let i=0;i<8;i++){const xx=7.1+i*2.25;E.box(G,2.3,.22,.5,cream,xx,y+Math.sin(i*.9+f*.7)*.45,5.7)}}
  // 佛雷：圓塔 r 4.6，窗戶錯落
  const fx=3.6,fz=1;const ff=M('#e5dbc3',{map:E.facade('pfred',{wall:'#e5dbc3',win:'#5d6e82',fr:'#bdb293',ww:.5,wh:.42})});
  E.cylT(G,4.6,25,hi?28:12,ff,fx,0,fz,[2.6,3.1]);
  if(hi){for(let f=0;f<8;f++)E.put(G,new THREE.TorusGeometry(4.75,.14,4,28),cream,fx,f*3.1+1.6+Math.sin(f)*.3,fz,0,PI/2);
   for(let f=1;f<8;f++)for(let i=0;i<6;i++){const a=PI*.05+i*.32+(f%2)*.14;E.box(G,1.3,1.1,.45,frame,fx+Math.sin(a)*4.8,f*3.1+.8+(i%2)*.4,fz+Math.cos(a)*4.8,a)}
   // 美杜莎：扭曲金屬網半球
   const med=M('#9aa0a2',{r:.45,m:.7,ds:1});for(let i=0;i<14;i++){const a=i/14*PI*2;const pts=[];for(let k=0;k<=8;k++){const t=k/8,ang=a+t*1.2,r=3.4*(1-t*.7)+Math.sin(t*6+i)*.35;pts.push([fx+Math.cos(ang)*r,25.3+t*4.4,fz+Math.sin(ang)*r])}for(let k=0;k<8;k++)E.seg(G,pts[k],pts[k+1],.09,med,4)}
   E.put(G,new THREE.TorusGeometry(3.4,.12,4,24),med,fx,25.4,fz,0,PI/2)}
  else E.dome(G,3.4,M('#a2a7a9',{r:.5,m:.6}),fx,25,fz,1.2,8);
  // 琴吉：收腰玻璃塔＋彎柱
  const gx=-4.6,gz=4,prof=[[5.6,0],[5.4,4],[4.6,8],[3.4,12],[3.7,15],[4.6,19],[5,23],[5,25]];
  const gl=E.lathe(G,prof,hi?28:12,glass,gx,0,gz);gl.scale.z=.78;
  E.lathe(G,[[3.2,10],[3.1,14],[3.5,18],[3.8,24.6],[0,24.7]],hi?20:8,cream,gx,0,gz-.3).scale.z=.75;
  if(hi){for(let f=1;f<8;f++)E.put(G,new THREE.TorusGeometry(1,.05,3,28),frame,gx,f*3.1,gz,0,PI/2).scale.set(prof[Math.min(7,Math.round(f*3.1/3.2))][0],1,.78*prof[Math.min(7,Math.round(f*3.1/3.2))][0]);
   for(let i=0;i<10;i++){const a=i/10*PI*2;E.seg(G,[gx+Math.cos(a)*5.6,0,gz+Math.sin(a)*5.6*.78],[gx+Math.cos(a)*4.6,8,gz+Math.sin(a)*4.6*.78],.09,frame,4)}
   for(const [a,b] of[[-3,4.6],[0,5],[3,4.4]])E.lathe(G,[[.45,0],[.4,3],[.35,6.5],[.5,8]],8,cream,gx+a,0,gz+b-.6)}
 }});
// ---------- 佩特任瞭望塔 ----------
E.add({id:'p_petrin',key:'佩特任瞭望塔',city:'p',cat:'spot',name:'佩特任瞭望塔',nameEn:'Petřín Lookout Tower',
 real:'1891 年，高 63.5 m，八角形鋼構，仿艾菲爾鐵塔；中央是 299 級螺旋梯和電梯井，兩層觀景台（約 20 m 與 55 m），塔身漆成紅褐色，底部有入口小屋。',
 views:[[.5,.12,.7],[.5,.25],[-2.2,.5]],
 build(G,hi){const st=M('#8a4a33',{r:.6,m:.35}),light=M('#a9644a',{r:.6,m:.3}),lawn=M('#86a868'),path=M('#c8b89a');
  E.cyl(G,22,23,.4,24,lawn,0,0,0);E.box(G,4,.42,22,path,0,0,10);
  const r=y=>5.4-y*.062,N=8,lv=[0,8,16,20,28,36,44,52,55,60.5];
  const P=(i,y)=>{const a=i/N*PI*2+PI/8;return [Math.cos(a)*r(y),y,Math.sin(a)*r(y)]};
  for(let i=0;i<N;i++){if(!hi){E.seg(G,P(i,0),P(i,60.5),.24,st,4);continue}for(let k=0;k<lv.length-1;k++){E.seg(G,P(i,lv[k]),P(i,lv[k+1]),hi?.16:.22,st,hi?6:4);
    if(hi){E.seg(G,P(i,lv[k]),P(i+1,lv[k+1]),.06,light,3);E.seg(G,P(i+1,lv[k]),P(i,lv[k+1]),.06,light,3);E.seg(G,P(i,lv[k+1]),P(i+1,lv[k+1]),.07,st,3)}}}
  // 中央梯井
  E.cylT(G,1.5,58,hi?12:6,M('#9a5a40',{map:E.facade('ppet',{wall:'#9b5b41',win:'#c8b9a0',ww:.18,wh:.6})}),0,0,0,[2,4]);
  // 兩層觀景台（外伸、欄杆）
  for(const [y,R] of[[20,r(20)+1.6],[55,r(55)+1.2]]){E.cyl(G,R,R,.35,hi?16:8,st,0,y,0);if(hi){E.cyl(G,R,R,1.1,16,M('#a86a52',{op:.55,ds:1}),0,y+.35,0,1)}}
  E.cyl(G,r(60)+.8,r(60)+.8,2.6,8,M('#9a5a40'),0,57.6,0);E.cone(G,r(60)+1.1,2.4,8,M('#7a4130'),0,60.2,0);E.seg(G,[0,62.6,0],[0,66,0],.08,st,4);
  // 入口小屋＋樹
  E.box(G,7,3.4,5,M('#e4d7b8'),0,0,7.5);E.gable(G,7,5.4,2,M('#8f4b36'),0,3.4,7.5);
  const tr=M('#6e5a44'),lf=M('#5f8a4c');for(let i=0;i<7;i++){const a=i/7*PI*2+.4,d=14+(i%3)*2.5;(hi?E.tree:E.treeLo)(G,Math.cos(a)*d,0,Math.sin(a)*d,9+(i%2)*3,tr,lf)}
 }});
// ---------- 布拉格城堡（含聖維特主教座堂） ----------
E.add({id:'p_castle',key:'布拉格城堡',city:'p',cat:'bldg',name:'布拉格城堡與聖維特主教座堂',nameEn:'Prague Castle · St. Vitus Cathedral',
 real:'城堡是世界最大的古堡建築群：南翼長條米白色宮殿、紅陶瓦屋頂，立在山坡擋土牆上；後方聖維特主教座堂長 124 m，西面雙尖塔 82 m、南側大塔 96.5 m 頂著綠色銅製洋蔥頂，東端有飛扶壁；右側是紅色立面的聖喬治教堂與兩座白塔。',
 views:[[.25,.12],[.9,.3],[-2.4,.35]],
 build(G,hi){const roofG=M('#b4563a',{r:.7,map:E.tiles('pt','#b5583a','#9d4a30')}),pal=M('#ece3cf',{map:E.facade('pcs',{wall:'#ebe2cd',win:'#617086',fr:'#d4c7a8',ww:.34,wh:.44,sill:'#d0c3a3'})}),pW=M('#ebe2cd'),
  cat=M('#8b8a80',{map:E.facade('pvit',{wall:'#8e8c82',win:'#3f5470',arch:1,ww:.3,wh:.7,wy:.15})}),catP=M('#8e8c82'),dark=M('#59606a',{r:.6}),cop=M('#6fa088',{r:.55,m:.25}),g=gold();
  // 山坡與擋土牆
  E.box(G,170,8,30,M('#a7a18f',{map:E.stone('pcw','#aaa491','#999380')}),0,-8,14);E.box(G,170,.3,26,M('#87a06c'),0,-8,40);
  E.box(G,170,8.3,80,M('#a49d8a'),0,-8,-40);
  // 南翼宮殿：長 150 m、4 層
  E.box(G,150,18,16,hi?pal:pW,0,0,8,0,[4,4.2]);E.hip(G,150,16,6,roofG,0,18,8);
  E.box(G,16,18,56,hi?pal:pW,-67,0,-28,0,[4,4.2]);E.hip(G,56,16,6,roofG,-67,18,-28,PI/2);
  E.box(G,40,16,14,hi?pal:pW,40,0,-48,0,[4,4.2]);E.hip(G,40,14,5,roofG,40,16,-48);
  if(hi){for(let i=-7;i<=7;i++)E.box(G,.6,.6,.6,M('#d9ceb3'),i*10,18,16.2);E.box(G,12,22,2,pW,-10,0,16.4);E.ext(G,[[-6,0],[6,0],[0,3]],1.6,M('#e3d9c2'),-10,22,16.5)}
  // 聖維特主教座堂：軸線 東西（x），西立面在 -x
  const cz=-24,x0=-48,x1=56;
  E.box(G,x1-x0,34,16,hi?cat:catP,(x0+x1)/2,0,cz,0,[6,14]);E.box(G,x1-x0-14,22,34,hi?cat:catP,(x0+x1)/2-7,0,cz,0,[6,11]);
  E.gable(G,x1-x0,17,16,dark,(x0+x1)/2,34,cz);
  E.box(G,14,30,50,hi?cat:catP,12,0,cz,0,[6,14]);E.gable(G,50,15,14,dark,12,30,cz,PI/2);
  // 東端半圓後殿＋飛扶壁
  E.cyl(G,17,17,30,hi?12:6,catP,x1,0,cz);E.cone(G,17.5,14,hi?12:6,dark,x1,30,cz);
  if(hi)for(let i=0;i<9;i++){const a=-PI/2+i/8*PI;const bx=x1+Math.cos(a)*25,bz=cz+Math.sin(a)*25;E.box(G,1.6,22,1.6,catP,bx,0,bz);E.pinn(G,bx,22,bz,.9,5,catP);E.seg(G,[bx,20,bz],[x1+Math.cos(a)*16.5,29,cz+Math.sin(a)*16.5],.45,catP,4)}
  if(hi)for(let i=0;i<8;i++){for(const s of[-1,1]){const bx=x0+12+i*9,bz=cz+s*17;E.box(G,1.6,20,1.6,catP,bx,0,bz);E.pinn(G,bx,20,bz,.8,4.5,catP);E.seg(G,[bx,18,bz],[bx,30,cz+s*8.2],.4,catP,4)}}
  // 西面雙尖塔 82 m＋玫瑰窗
  for(const s of[-1,1]){E.box(G,10,58,10,hi?cat:catP,x0-1,0,cz+s*9,0,[5,12]);E.spire(G,6.6,24,8,catP,x0-1,58,cz+s*9);if(hi){for(const [a,b] of[[-1,-1],[1,-1],[1,1],[-1,1]])E.pinn(G,x0-1+a*4.6,58,cz+s*9+b*4.6,.6,6,catP);E.sphere(G,.5,g,x0-1,82.2,cz+s*9,6)}}
  E.ext(G,[[-8,0],[8,0],[0,10]],2,catP,x0-1,44,cz,PI/2);if(hi)E.disc(G,3.6,M('#4a6a92',{r:.3}),x0-6.05,36,cz,-PI/2,20);
  // 南側大塔 96.5 m：哥德塔身、文藝復興迴廊、銅綠洋蔥頂
  const tx=6,tz=cz+14;E.box(G,14,56,14,hi?cat:catP,tx,0,tz,0,[7,14]);E.box(G,15,3,15,catP,tx,56,tz);E.box(G,12.5,9,12.5,M('#a7a395'),tx,59,tz);
  if(hi)for(const [a,b] of[[-1,-1],[1,-1],[1,1],[-1,1]])E.lathe(G,[[1.5,0],[1.5,4],[0,9]],8,cop,tx+a*7,59,tz+b*7);
  E.lathe(G,[[7,0],[6.6,3],[5,6.5],[3.4,9],[3.8,11],[2.6,13],[1.6,15.5],[2.2,17.5],[.9,20],[.3,23],[0,25]],hi?16:8,cop,tx,68,tz);E.sphere(G,.5,g,tx,93.5,tz,6);
  // 聖喬治教堂：紅立面＋兩座白塔
  if(hi){E.box(G,20,16,12,M('#b9463a',{map:E.facade('pgeo',{wall:'#b9473b',win:'#e7dcc5',fr:'#e7dcc5',arch:1,ww:.3,wh:.5})}),70,0,-22,PI/2,[5,8]);E.gable(G,20,12,6,M('#a14c3c'),70,16,-22,PI/2);
   for(const s of[-1,1]){E.box(G,6,34,6,M('#efe8da'),82,0,-22+s*7);E.spire(G,4.2,9,4,M('#8a8e8e'),82,34,-22+s*7)}}
 }});
// ---------- 火藥塔（含市民會館） ----------
E.add({id:'p_powder',key:'火藥塔',city:'p',cat:'bldg',name:'火藥塔',nameEn:'Powder Tower',
 real:'1475 年的哥德式城門塔，高 65 m，石材被歲月燻成深灰黑色，下有城門拱道，立面布滿雕像與石雕窗花；頂層四角小尖塔圍著陡峭石板尖頂。右側緊鄰新藝術風格的市民會館（黃色立面、綠色圓頂）。',
 views:[[.35,.15],[-.6,.3],[2.6,.3]],
 build(G,hi){const dk=M('#5f5d58',{map:E.facade('ppow',{wall:'#625f59',win:'#3d4556',fr:'#77736b',arch:1,ww:.36,wh:.66,wy:.16,ped:'#77736b'})}),dkP=M('#625f59'),roof=M('#454a50',{r:.6}),g=gold();
  if(hi)E.box(G,60,.3,40,M('#a39b8d'),12,0,0);
  const w=12.5,d=11;
  const a=E.arch(-3.2,6.4,5);E.ext(G,[[-w/2,0],[w/2,0],[w/2,30],[-w/2,30]],d,hi?dk:dkP,0,0,0,0,[a]);
  if(hi){const fr=M('#6e6b64');for(const s of[-1,1])E.box(G,w,30,.01,fr,0,0,s*d/2)}
  E.box(G,w,14,d,hi?dk:dkP,0,30,0,0,[w/3,7]);E.box(G,w+1.4,1.2,d+1.4,dkP,0,44,0);
  E.hip(G,w,d,16,roof,0,45.2,0,0,[1.6,1.2]);E.spire(G,1,4.4,hi?8:4,roof,0,61,0);if(hi)E.sphere(G,.4,g,0,65.4,0,6);
  for(const [x,z] of[[-1,-1],[1,-1],[1,1],[-1,1]]){E.box(G,1.6,8,1.6,dkP,x*w/2,44,z*d/2);E.spire(G,1.1,hi?9:6,4,roof,x*w/2,52,z*d/2)}
  if(hi){for(const s of[-1,1])for(let i=0;i<4;i++)E.pinn(G,-4.5+i*3,44.6,s*(d/2+.4),.4,3.2,dkP);
   for(const s of[-1,1])for(let i=0;i<3;i++)E.figure(G,-3.6+i*3.6,16+(i%2)*6,s*(d/2+.35),2,M('#6f6c65'));
   for(let k=0;k<5;k++)E.box(G,w+.3,.5,d+.3,M('#6c6962'),0,8+k*7.5,0)}
  // 市民會館（右側）
  const mh=M('#e3c58c',{map:E.facade('pobd',{wall:'#e4c88f',win:'#5f6d80',fr:'#c9a96a',arch:1,ww:.4,wh:.5,sill:'#c9a96a'})});
  E.box(G,30,22,26,hi?mh:M('#e3c58c'),24,0,-4,0,[3.8,4.4]);E.hip(G,30,26,5,M('#7b8f86'),24,22,-4);
  E.cyl(G,6,6,5,hi?16:6,M('#e3c58c'),24,25,-2);E.dome(G,6,M('#6d9d86',{r:.55,m:.25}),24,30,-2,1.15,hi?18:6);
  if(hi){E.disc(G,5,M('#d9a85c',{r:.4,m:.3}),24,15,9.05,0,20);E.box(G,12,13,1,M('#e9cf98'),24,0,9.4);E.sphere(G,.6,g,24,37,-2,6)}
 }});
// ---------- 國家博物館 ----------
E.add({id:'p_natmus',key:'國家博物館',city:'p',cat:'bldg',name:'國家博物館',nameEn:'National Museum',
 real:'1891 年新文藝復興式，正面寬約 100 m，坐鎮瓦茨拉夫廣場頂端；中央門廊有科林斯柱、雕像女兒牆，上方高鼓座撐起綠色大圓頂（約 70 m），兩端角樓各有小圓頂；前方坡道、噴泉與聖瓦茨拉夫騎馬像。',
 views:[[.15,.15],[.8,.3],[-2.6,.35]],
 build(G,hi){const f=M('#d8c9a7',{map:E.facade('pnm',{wall:'#d9caa8',win:'#5c6b7e',fr:'#c5b38e',arch:1,ww:.38,wh:.5,sill:'#c5b38e'})}),fP=M('#d9caa8'),cop=M('#6f9884',{r:.55,m:.25}),roof=M('#8a8f8a'),g=gold();
  E.box(G,120,.3,110,M('#a6a093'),0,0,20);
  E.box(G,104,24,40,hi?f:fP,0,1.5,-6,0,[4.4,7.5]);E.box(G,106,1.6,42,fP,0,0,-6);E.hip(G,104,40,4,roof,0,25.5,-6);
  // 中央凸出門廊、柱子、女兒牆雕像
  E.box(G,30,26,8,fP,0,1.5,17);E.box(G,31,2.4,9,M('#e2d4b4'),0,27.5,17);
  if(hi){for(let i=0;i<8;i++)E.cyl(G,.7,.8,16,10,M('#e7dbbf'),-12.25+i*3.5,7,21.5);for(let i=0;i<6;i++)E.figure(G,-10+i*4,29.9,19.5,2.4,M('#cfc3a7'))}
  else E.box(G,28,16,1,M('#e7dbbf'),0,7,21.5);
  // 角樓與小圓頂
  for(const s of[-1,1]){E.box(G,16,28,42,fP,s*46,1.5,-6);E.box(G,8,6,8,fP,s*46,29.5,8);E.dome(G,4.6,cop,s*46,35.5,8,1.3,hi?14:6)}
  // 中央鼓座＋大圓頂
  E.cyl(G,12,12,14,hi?24:10,hi?M('#d9caa8',{map:E.facade('pnmd',{wall:'#d6c7a4',win:'#4f6178',arch:1,ww:.36,wh:.6})}):fP,0,25.5,-6);
  E.lathe(G,[[12.5,0],[12,4],[10.6,8],[8.2,12],[5,15],[2.6,16.5],[2.6,19],[1.4,21],[0,22.5]],hi?24:10,cop,0,39.5,-6);E.sphere(G,.8,g,0,62.4,-6,6);
  // 坡道、噴泉、騎馬像
  E.box(G,60,1.5,24,M('#bdb5a3'),0,0,34);if(hi){E.cyl(G,6,6,1.2,20,M('#c8c0ae'),0,1.5,34);E.cyl(G,5.4,5.4,.1,20,M('#7fb3c8',{r:.2}),0,2.6,34)}
  E.box(G,6,4,10,M('#8b8a84'),0,0,62);if(hi){E.rider(G,0,4,62,4.6,M('#56675b',{r:.6,m:.3}),PI);for(const [a,b] of[[-2.6,-4],[2.6,-4],[-2.6,4],[2.6,4]])E.figure(G,a,1,62+b,2.6,M('#56675b'))}else E.box(G,1.6,4,4,M('#56675b'),0,4,62);
 }});
// ---------- 查理大橋 ----------
E.add({id:'p_charles',key:'查理大橋',city:'p',cat:'bridge',name:'查理大橋',nameEn:'Charles Bridge',
 real:'1357 年動工的石橋，長 516 m、寬約 10 m，16 個拱、橋墩上游有尖形破冰墩；深灰褐色砂岩。兩側欄杆上共 30 尊巴洛克雕像；東端是哥德式舊城橋塔，西端是小城橋塔（高塔＋矮的猶滴塔）。',
 views:[[.3,.18],{az:.55,el:.12,d:110,t:[220,14,0]},[-2.8,.25]],
 build(G,hi){const sd=M('#7e776d',{map:E.stone('pcb','#827a6f','#71695f')}),sdP=M('#7e776d'),dk=M('#5d5a54',{map:E.facade('pbt',{wall:'#625f58',win:'#40495a',arch:1,ww:.3,wh:.6,ped:'#77736b'})}),roof=M('#454a50',{r:.6}),stat=M('#4f4d48',{r:.7}),g=gold();
  const L=516,H=13,W=10,n=16,sp=L/n;
  // 水面
  E.box(G,L+80,.1,90,M('#7fa8b2',{r:.25,map:E.waterTex('vlt','#6f9aa6','#a9cbd2')}),0,-1.5,0);
  // 橋身＋拱洞（節段拱）
  const holes=[];for(let i=0;i<n;i++){const cx=-L/2+sp*(i+.5),w=sp*.74,rise=7.5,y0=-1.5,hp=[];const R=(w*w/4+rise*rise)/(2*rise);const a0=Math.asin(w/2/R);for(let k=0;k<=12;k++){const a=-a0+2*a0*k/12;hp.push([cx+R*Math.sin(a),y0+2+rise-R+R*Math.cos(a)])}hp.push([cx+w/2,y0]);hp.push([cx-w/2,y0]);holes.push(hp.reverse())}
  E.ext(G,[[-L/2,-1.5],[L/2,-1.5],[L/2,H],[-L/2,H]],W,hi?sd:sdP,0,0,0,0,hi?holes:holes.map(h=>h.filter((p,k)=>k%3==0)));
  // 破冰墩（上游 -z）與下游扶壁
  for(let i=1;i<n;i++){const x=-L/2+sp*i;E.ext(G,[[-3.2,0],[3.2,0],[0,-6]],H-5,sdP,x,-1.5,-W/2,0).rotation.x=-PI/2;E.box(G,5.4,H-5,3,sdP,x,-1.5,W/2+1.4);if(hi)E.hip(G,6.6,6,2.6,sdP,x,H-6.5,-W/2-2,0,[0,0])}
  // 欄杆、路面
  E.box(G,L,.2,W-1.4,M('#9a9285'),0,H,0);for(const s of[-1,1])E.box(G,L,1.2,.7,sdP,0,H,s*(W/2-.35));
  // 30 尊雕像（深色）
  if(hi){for(let i=0;i<15;i++)for(const s of[-1,1]){const x=-L/2+40+i*(L-80)/14+(s>0?6:0);E.box(G,2.2,2.6,1.6,sdP,x,H,s*(W/2-.4));E.figure(G,x,H+2.6,s*(W/2-.4),3.4,stat,s>0?PI:0);if(i%4==1){E.figure(G,x-.7,H+2.6,s*(W/2-.4),2.6,stat);E.figure(G,x+.7,H+2.6,s*(W/2-.4),2.2,stat)}}
   for(let i=0;i<14;i++)for(const s of[-1,1]){const x=-L/2+30+i*(L-60)/13;E.cyl(G,.12,.12,4.2,5,M('#55595c'),x,H+1.2,s*(W/2-.4));E.sphere(G,.3,M('#f4e7c4',{em:'#3a3020'}),x,H+5.5,s*(W/2-.4),6)}}
  else for(const s of[-1,1])E.box(G,L-80,3,.5,stat,0,H+1.2,s*(W/2-.4));
  // 舊城橋塔（東端 +x）
  const ex=L/2+7,a=E.arch(-3,6,5);E.ext(G,[[-7,0],[7,0],[7,34],[-7,34]],13,hi?dk:M('#625f58'),ex,H-14,0,PI/2,[a.map(p=>[p[0],p[1]+14])]);
  E.hip(G,13,14,14,roof,ex,H+20,0,0,[1,1]);E.spire(G,.7,4,8,roof,ex,H+34,0);E.sphere(G,.35,g,ex,H+38.2,0,6);
  for(const [x,z] of[[-1,-1],[1,-1],[1,1],[-1,1]]){E.box(G,1.5,6,1.5,M('#625f58'),ex+x*6.5,H+20,z*7);E.spire(G,1,hi?8:5,4,roof,ex+x*6.5,H+26,z*7)}
  // 小城橋塔（西端 -x）：高塔＋猶滴塔＋門
  const wx=-L/2-8;E.box(G,12,40,12,hi?dk:M('#625f58'),wx-2,H-14,-6,0,[6,10]);E.hip(G,12,12,13,roof,wx-2,H+26,-6,0,[1,1]);E.spire(G,.6,3,8,roof,wx-2,H+39,-6);
  for(const [x,z] of[[-1,-1],[1,-1],[1,1],[-1,1]])E.spire(G,.9,hi?7:5,4,roof,wx-2+x*6,H+24,-6+z*6);
  E.box(G,9,26,9,M('#8a8478'),wx-2,H-14,7);E.hip(G,9,9,6,roof,wx-2,H+12,7,0,[0,0]);E.box(G,8,9,6,M('#6a665e'),wx-2,H+3,.5);
  E.lift(G,1.6);
 }});
// ---------- Lokál Dlouhááá ----------
E.add({id:'p_lokal',key:'Lokál Dlouhááá',city:'p',cat:'rest',name:'Lokál Dlouhááá',nameEn:'Lokál Dlouhááá (Dlouhá 33)',
 real:'Dlouhá 33 的老房子，灰米色灰泥立面、白框雙扇窗，一樓上方有簷線，門楣上方是白色手寫體「Lokál」字樣，旁有鑄鐵路燈；裡面是一條很長的白色拱頂大廳、深色木牆板（照片：布拉格觀光局官網）。',
 views:[[.2,.08],[.75,.22],{az:.15,el:.06,d:22,t:[0,4,4]}],
 build(G,hi){const wall=M('#cfc6b4',{map:E.facade('plok',{wall:'#d0c7b5',win:'#506173',fr:'#f2efe6',ww:.38,wh:.52,sill:'#e6e0d2',mull:'rgba(242,239,230,.9)'})}),wP=M('#d0c7b5');
  if(hi)E.box(G,30,.3,22,M('#9c968b',{map:E.stone('cob2','#a29c91','#8f897e')}),0,0,2);
  E.box(G,20,15,12,wall,0,0,-2,0,[2.5,3.6]);if(hi){E.box(G,20,.6,12.6,M('#e2dccd'),0,4.2,-2);E.box(G,20.4,.8,12.4,M('#e2dccd'),0,15,-2)}
  E.gable(G,20,12.4,5,M('#8f8a86',{map:E.tiles('pg','#8a8682','#7a7672')}),0,15.8,-2);
  E.box(G,2.4,3.6,.3,M('#4d5966'),0,.2,4.05);E.box(G,2.8,.5,.4,M('#f2efe6'),0,3.8,4.1);
  E.plane(G,7,1.75,M('#ffffff',{map:E.signTex('lokal','Lokál','#d0c7b5','#ffffff',256,64,'italic bold 50px serif')}),0,5.1,4.12);
  // 鑄鐵路燈
  E.cyl(G,.1,.14,5.6,6,M('#3f4a44'),7.5,0,6);E.box(G,.5,.7,.5,M('#f2ead0',{em:'#2a2418'}),7.5,5.6,6);
  if(hi){for(let i=0;i<4;i++)E.box(G,.15,2.9,.06,M('#f2efe6'),-6.25+i*(i<2?2.5:2.5)+(i>1?7.5:0),.4,4.03);E.box(G,1.6,1,.2,M('#33404a'),3.5,1.3,4.05);E.figure(G,-3,0,6,1.75,M('#55606e'))}
 }});
// ---------- Café Savoy ----------
E.add({id:'p_savoy',key:'Café Savoy',city:'p',cat:'rest',name:'Café Savoy',nameEn:'Café Savoy (Vítězná 5)',
 real:'1893 年開業，在小城區 Vítězná 街轉角一棟新藝術風格公寓的一樓；三面大拱窗，裡面是 7 m 高、彩繪格子的新文藝復興天花板和水晶吊燈，木與大理石裝潢（照片：Kudy z nudy）。',
 views:[[.6,.12],[-.4,.25],{az:.6,el:.05,d:26,t:[0,3,4]}],
 build(G,hi){const f=M('#eadfc4',{map:E.facade('psav',{wall:'#ebdfc4',win:'#55667a',fr:'#d7c59c',ww:.4,wh:.5,sill:'#d7c59c',ped:'#d7c59c'})}),fP=M('#ebdfc4');
  if(hi)E.box(G,34,.3,30,M('#a29c91'),0,0,0);
  // 轉角公寓：一樓 7 m 挑高，上面 4 層
  E.box(G,22,7.5,18,M('#e3d6b8'),0,0,0);E.box(G,22,14,18,f,0,7.5,0,0,[3.1,3.5]);E.box(G,22.6,1,18.6,M('#d9c9a2'),0,21.5,0);E.hip(G,22,18,4,M('#a3523b',{map:E.tiles('pt','#b5583a','#9d4a30')}),0,22.5,0);
  if(hi)for(let f=0;f<4;f++)E.box(G,4,.3,1,M('#d7c59c'),-6+f%2*12,10.7+f*3.5,9.4);
  // 一樓大拱窗（兩面）
  const gl=M('#6f8597',{r:.2,m:.3,op:.75}),wood=M('#6b4630');
  if(!hi){E.plane(G,20,4.6,gl,0,2.9,9.05);E.plane(G,16,4.6,gl,11.05,2.9,0,PI/2)}else for(let i=0;i<5;i++){const x=-8+i*4;E.ext(G,E.arch(-1.5,3,4.2,8),.2,gl,x,.6,9.05);if(hi)E.ext(G,E.arch(-1.7,3.4,4.2,8),.15,M('#d7c59c'),x,.4,9.0)}
  if(hi)for(let i=0;i<4;i++){const z=-6+i*4;E.ext(G,E.arch(-1.5,3,4.2,8),.2,gl,11.05,.6,z,PI/2)}
  E.plane(G,9,2.25,M('#ffffff',{map:E.signTex('savoy','CAFÉ SAVOY','#3d5248','#f0d58a',256,64,'bold 30px serif')}),0,5.9,9.1);
  if(hi){// 透過窗看到的彩繪格子天花板與吊燈
   E.box(G,20,.3,16,M('#c99a5a',{map:E.tex('savc',64,64,(x,w,h)=>{x.fillStyle='#b98a4e';x.fillRect(0,0,w,h);x.fillStyle='#d8b878';for(let i=0;i<4;i++)for(let j=0;j<4;j++)x.fillRect(i*16+2,j*16+2,12,12);x.fillStyle='#8a5c8a';for(let i=0;i<4;i++)for(let j=0;j<4;j++)x.fillRect(i*16+6,j*16+6,4,4)})}),0,7,0);
   for(const [x,z] of[[-5,0],[3,2]]){E.seg(G,[x,7,z],[x,6,z],.03,M('#d6c48e'),3);E.sphere(G,.6,M('#fff6dc',{em:'#5a4a2a'}),x,5.6,z,8)}
   for(let i=0;i<4;i++)E.box(G,1,.8,1,wood,-6+i*4,.3,5);E.box(G,6,1.2,.8,wood,-4,.3,-6)}
 }});
// ---------- 伏爾塔瓦河（布拉格市中心段） ----------
E.add({id:'p_vltava',key:'伏爾塔瓦河',city:'p',cat:'river',name:'伏爾塔瓦河（市中心段）',nameEn:'Vltava River (central Prague)',
 real:'由南往北流過布拉格，市中心河寬約 250–300 m；西岸有坎帕島，靠一條窄窄的魔鬼運河（Čertovka）和小城區分開；南邊有射手島、斯拉夫島；查理大橋上游有一道斜跨河面的舊城攔河堰，白浪一條線。北段向東彎。',
 views:[[.0,.9,.75],[.5,.45],[-2.5,.4]],
 build(G,hi){const wat=M('#6e98a3',{r:.22,map:E.waterTex('vlt','#6f9aa6','#a9cbd2')}),emb=M('#a39d90'),grass=M('#86a868'),tr=M('#6e5a44'),lf=M('#5f8a4c'),city=M('#d8cdb6'),roofR=M('#b5583a');
  // 河道中心線（北 -z），寬度
  const C=[[0,700,280],[-10,500,280],[-20,300,300],[-15,100,270],[0,-100,250],[20,-300,240],[60,-480,250],[150,-620,260]];
  const Lb=[],Rb=[];C.forEach(([x,z,w],i)=>{const n=C[Math.min(i+1,C.length-1)],p=C[Math.max(i-1,0)];const dx=n[0]-p[0],dz=n[1]-p[1],l=Math.hypot(dx,dz);const nx=-dz/l,nz=dx/l;Lb.push([x-nx*w/2,z-nz*w/2]);Rb.push([x+nx*w/2,z+nz*w/2])});
  // 地面（兩岸）、河面
  // 兩岸地面挖出河道、河面比岸低（避免和地面同一平面而閃爍）
  const riv=[...Lb,...Rb.slice().reverse()];E.box(G,900,.5,1500,M('#a9a291'),0,-3,40);E.flat(G,[[-450,-710],[450,-710],[450,790],[-450,790]],M('#b7b09f'),0,.02,[riv]);
  E.flat(G,riv,wat,-.9,.03);
  E.wall(G,Lb,2.4,4,emb,-1.2);E.wall(G,Rb,2.4,4,emb,-1.2);
  // 坎帕島（西岸，右手 = Lb 為西?）：Lb 在 -x 側＝西岸
  const kampa=[[-160,180],[-122,170],[-112,40],[-120,-60],[-128,-120],[-150,-115],[-158,0]];E.flat(G,kampa,grass,.3,.03);E.wall(G,[...kampa,kampa[0]],.8,1.5,emb,0);
  // 射手島（河中）、斯拉夫島（東岸旁）
  const st=[[-40,420],[-10,330],[0,250],[-25,240],[-55,330]];E.flat(G,st,grass,.3,.03);E.wall(G,[...st,st[0]],.8,1.5,emb,0);
  const sl=[[110,470],[128,380],[135,300],[118,300],[100,380]];E.flat(G,sl,grass,.3,.03);
  // 舊城攔河堰（斜線白浪）
  E.seg(G,[110,.25,-20],[-60,.25,-150],1.6,M('#e9f2f2',{r:.4}),4);if(hi)E.seg(G,[110,.3,-26],[-60,.3,-156],.8,M('#ffffff',{op:.7}),4);
  // 兩岸樹列與房子（示意街區，淺色、不搶主角）
  for(let i=0;i<C.length-1;i++){const a=C[i],b=C[i+1];for(let t=0;t<1;t+=hi?.25:.5){const x=a[0]+(b[0]-a[0])*t,z=a[1]+(b[1]-a[1])*t,w=a[2]/2+14;for(const s of[-1,1]){(hi?E.tree:E.treeLo)(G,x+s*w,0,z,10,tr,lf);if(hi){E.box(G,26,16,20,city,x+s*(w+30),0,z);E.gable(G,26,20,6,roofR,x+s*(w+30),16,z)}}}}
  // 坎帕島樹
  for(let i=0;i<(hi?10:4);i++)(hi?E.tree:E.treeLo)(G,-140+(i%2)*14,0,150-i*28,12,tr,lf);
 }});
})();
