// 布達佩斯：照實景尺寸（公尺）建模
(function(){const E=EU,M=E.M,PI=Math.PI,put=E.put;
const gold=()=>M('#d8b04a',{r:.35,m:.6});
function zsolnay(key,cs){return E.tex('zs|'+key,64,64,(x,w,h)=>{x.fillStyle=cs[0];x.fillRect(0,0,w,h);for(let r=0;r<4;r++)for(let c=0;c<4;c++){x.fillStyle=cs[1+((r+c)%(cs.length-1))];x.beginPath();const cx=c*16+(r%2)*8,cy=r*16+8;x.moveTo(cx,cy-8);x.lineTo(cx+8,cy);x.lineTo(cx,cy+8);x.lineTo(cx-8,cy);x.closePath();x.fill()}})}
// ---------- 漁夫堡＋馬加什教堂 ----------
E.add({id:'b_bastion',key:'漁夫堡',city:'b',cat:'spot',name:'漁夫堡與馬加什教堂',nameEn:"Fisherman's Bastion & Matthias Church",
 real:'1902 年完成的新羅馬式觀景台，白色石灰岩；沿城牆有七座錐頂小塔（代表七個馬扎爾部落），塔間以拱廊和階梯相連，面向多瑙河與國會。後方的馬加什教堂是哥德式，80 m 高的貝拉塔布滿石雕，屋頂鋪著橘黃綠褐的 Zsolnay 菱形彩瓷磚；兩者之間有聖伊什特萬騎馬像。',
 views:[[.15,.18],[.8,.25],{az:.1,el:.06,d:80,t:[0,14,10]}],
 build(G,hi){const wh=M('#ebe5d6',{map:E.stone('fbs','#ece6d7','#d9d2c1')}),whP=M('#ebe5d6'),cone=M('#d9d1c0',{map:E.tiles('fbr','#dbd3c2','#c9c1ae')}),zs=M('#ffffff',{map:zsolnay('mat',['#c8a04a','#a5502e','#2f6b4f','#e2c25a','#6b4a2e'])}),st=M('#d8cfbd');
  if(hi)E.box(G,150,.3,100,M('#bfb7a7'),0,0,-10);
  // 城牆平台（面向 +z 多瑙河）
  E.box(G,120,8,14,hi?wh:whP,0,0,18,0,[3,2]);E.box(G,120,1,14.6,whP,0,8,18);
  if(hi){const ar=E.arcade(120,6,20,3.4,5);E.ext(G,ar.pts,1.2,wh,0,8.8,24.4,0,ar.holes);E.box(G,120,.8,1.6,whP,0,14.8,24.4)}
  // 七座錐頂塔
  const tw=[[-52,6,16],[-36,5,14],[-18,6,17],[0,9,26],[18,6,17],[36,5,14],[52,6,16]];
  tw.forEach(([x,r,h],i)=>{const n=hi?(i==3?12:8):6;E.cyl(G,r,r,h,n,whP,x,0,22);E.cone(G,r+.8,r*1.9,n,cone,x,h,22);if(hi){E.sphere(G,.35,gold(),x,h+r*1.9+.3,22,6);
    for(let k=0;k<n;k++){const a=k/n*PI*2;E.box(G,.5,3,.5,M('#f4efe3'),x+Math.cos(a)*(r+.1),h-4,22+Math.sin(a)*(r+.1))}E.cyl(G,r+.15,r+.15,.6,n,whP,x,h-4.6,22)}});
  if(hi){for(const s of[-1,1])E.ext(G,[[0,0],[10,0],[10,1],[0,8]],5,whP,s*10,0,27,s>0?PI:0)}
  // 騎馬像
  E.box(G,5,4,8,st,-20,0,-4);if(hi)E.rider(G,-20,4,-4,4.4,M('#56675b',{r:.6,m:.3}),0);
  // 馬加什教堂（後方 -z）
  const cx=8,cz=-28;E.box(G,60,20,26,hi?wh:whP,cx,0,cz,0,[4,4]);E.gable(G,60,26.4,16,zs,cx,20,cz);if(hi)zs.map.repeat.set(1/4,1/4);
  E.cyl(G,13,13,20,hi?8:5,whP,cx+30,0,cz);E.cone(G,13.4,12,hi?8:5,zs,cx+30,20,cz);
  // 貝拉塔：方塔→八角→鏤空尖頂（西南角）
  const bx=cx-26,bz=cz+12;E.box(G,10,40,10,whP,bx,0,bz);E.cyl(G,4.6,5.2,18,8,whP,bx,40,bz);E.cone(G,4.6,22,8,M('#d4ccba'),bx,58,bz,PI/8);if(hi){E.sphere(G,.45,gold(),bx,80.5,bz,6);for(let k=0;k<8;k++)E.spire(G,.4,5,4,whP,bx+Math.cos(k/8*PI*2)*4.8,58,bz+Math.sin(k/8*PI*2)*4.8);for(const [x,z] of[[-1,-1],[1,-1],[1,1],[-1,1]])E.spire(G,.8,8,4,whP,bx+x*4.8,40,bz+z*4.8);E.plane(G,2.4,10,M('#4b5a6b'),bx,20,bz+5.05)}
  E.box(G,8,30,8,whP,bx,0,cz-12);E.cone(G,5.2,8,8,zs,bx,30,cz-12,PI/8);
  if(hi){E.disc(G,3.6,M('#4b5a6b'),bx+5.05,14,cz,PI/2,16);for(let i=0;i<5;i++)E.plane(G,2.4,9,M('#4b5a6b'),cx-16+i*10,6,cz+13.05)}
 }});
// ---------- 英雄廣場 ----------
E.add({id:'b_heroes',key:'英雄廣場',city:'b',cat:'spot',name:'英雄廣場',nameEn:"Heroes' Square",
 real:'千年紀念碑：36 m 高的科林斯柱頂上是金色大天使加百列，柱腳是阿爾帕德與七部落首領騎馬像。後方兩道四分之一圓弧柱廊，柱間立著匈牙利歷代君王像，兩端柱廊頂有青銅馬車雕像。左邊是希臘神殿式的美術館，右邊是彩繪山牆的藝術宮；廣場是大片石板地。',
 views:[{az:0,el:.2,d:150,t:[0,12,0]},[.6,.22],{az:-.15,el:.05,d:70,t:[0,14,-10]}],
 build(G,hi){const st=M('#ddd5c4',{map:E.stone('hrs','#ded6c5','#ccc4b2')}),stP=M('#ddd5c4'),br=M('#4f6a5c',{r:.55,m:.35}),g=gold();
  if(hi)E.box(G,180,.3,130,M('#cfc8b9',{map:E.stone('hrp','#d3ccbd','#bfb8a8')}),0,0,0);
  // 紀念柱
  E.box(G,16,2,16,stP,0,0,10);E.box(G,8,4,8,stP,0,2,10);E.cyl(G,1.3,1.6,30,hi?16:8,stP,0,6,10);E.box(G,3.6,1.6,3.6,stP,0,36,10);E.sphere(G,.9,g,0,38.4,10,hi?10:5);E.figure(G,0,39,10,4.2,g,0,1);
  if(hi){for(const [a,r] of[[0,0],[.9,1],[-.9,1],[1.8,1],[-1.8,1],[2.6,1],[-2.6,1]]){const x=Math.sin(a)*(r?7:0),z=10+Math.cos(a)*(r?7:0)+(r?0:5);E.rider(G,x,2,z+ (r?0:0),r?3.2:4,br,0)}}
  // 兩道四分之一圓弧柱廊（中心在紀念柱後方）
  const R=42,cz=-6;for(const s of[-1,1]){const n=hi?8:4;for(let i=0;i<=n;i++){const a=s*(.25+i/n*1.1),x=Math.sin(a)*R,z=cz-Math.cos(a)*R*.55;E.cyl(G,.8,.9,14,hi?10:5,stP,x,1.5,z)}
   const pts=[];for(let i=0;i<=16;i++){const a=s*(.25+i/16*1.1);pts.push([Math.sin(a)*R,cz-Math.cos(a)*R*.55])}E.wall(G,pts,3,3,stP,15.5);E.wall(G,pts,1.5,4,stP,0);
   if(hi)for(let i=0;i<7;i++){const a=s*(.32+i/7*1.1)+s*.08,x=Math.sin(a)*R,z=cz-Math.cos(a)*R*.55;E.box(G,1.2,1.2,1.2,stP,x,1.5,z);E.figure(G,x,2.7,z,3.2,br,Math.PI-a)}
   const ea=s*1.35,ex=Math.sin(ea)*R,ez=cz-Math.cos(ea)*R*.55;E.box(G,6,4,5,stP,ex,18.5,ez);if(hi){E.box(G,3.6,1.6,1.8,br,ex,22.5,ez);for(let k=0;k<3;k++)E.box(G,.8,2.4,2.8,br,ex-2.4-k*.9,22.5,ez+(k-1)*.9);E.figure(G,ex,24,ez,3.2,br)}else E.box(G,4,3,2,br,ex,22.5,ez)}
  // 兩側：美術館（左）、藝術宮（右）
  E.box(G,34,18,40,stP,-74,0,-6);E.box(G,20,2,6,stP,-74,18,15);if(hi)for(let i=0;i<8;i++)E.cyl(G,.8,.9,16,10,M('#e7e0d0'),-82.4+i*2.4,0,15);
  E.ext(G,[[-11,0],[11,0],[0,5]],6,stP,-74,20,15);
  E.box(G,34,16,40,M('#e2c8a4'),74,0,-6);E.ext(G,[[-11,0],[11,0],[0,6]],2,M('#c8804a',{map:E.tex('mucs',64,32,(x,w,h)=>{x.fillStyle='#c4733e';x.fillRect(0,0,w,h);x.fillStyle='#e8c35a';x.fillRect(8,10,48,4);x.fillStyle='#2f5f8a';x.fillRect(14,16,36,10)})}),74,16,15);
 }});
// ---------- 塞切尼溫泉 ----------
E.add({id:'b_szechenyi',key:'塞切尼溫泉',city:'b',cat:'spot',name:'塞切尼溫泉浴場',nameEn:'Széchenyi Thermal Bath',
 real:'1913 年的新巴洛克溫泉宮，鮮黃色牆、白色線腳，屋頂有綠銅圓頂（中央大、兩角小）。建築圍出戶外大池：中間是長方形游泳池，兩側是半圓形溫水池，藍綠池水冬天冒著白霧；池邊有白色石雕與噴泉、躺椅。',
 views:[[.25,.35],[-.5,.25],{az:.1,el:.12,d:90,t:[0,6,0]}],
 build(G,hi){const yel=M('#efc45c',{map:E.facade('szy',{wall:'#eec35b',win:'#5f7080',fr:'#f6eedb',arch:1,ww:.4,wh:.55,sill:'#f6eedb'})}),yP=M('#efc45c'),cop=M('#6fa08a',{r:.55,m:.25}),wht=M('#f4eee0'),pool=M('#6fc2c8',{r:.15,m:.1}),roof=M('#8d7b6a');
  if(hi)E.box(G,130,.3,120,M('#d9d2c2'),0,0,0);
  // U 形建築（開口朝 +z）
  E.box(G,110,16,20,hi?yel:yP,0,0,-40,0,[5,5.5]);E.hip(G,110,20,4,roof,0,16,-40);
  for(const s of[-1,1]){E.box(G,20,14,80,hi?yel:yP,s*45,0,10,0,[5,5]);E.hip(G,20,80,3.6,roof,s*45,14,10)}
  // 圓頂：中央大、四角小
  E.cyl(G,9,9,6,hi?16:8,yP,0,16,-40);E.dome(G,9,cop,0,22,-40,1.25,hi?18:8);if(hi){E.cyl(G,1.2,1.2,3,8,cop,0,33,-40);E.sphere(G,.6,gold(),0,36.4,-40,6)}
  for(const [x,z] of[[-45,-40],[45,-40],[-45,48],[45,48]]){E.cyl(G,4.6,4.6,4,hi?12:6,yP,x,14,z);E.dome(G,4.8,cop,x,18,z,1.3,hi?12:6)}
  // 戶外池
  E.box(G,64,1,30,wht,0,0,4);E.box(G,62,.1,28,pool,0,1,4);
  for(const s of[-1,1]){E.cyl(G,14,14,1,hi?20:8,wht,s*26,0,32);E.cyl(G,13,13,.1,hi?20:8,pool,s*26,1,32)}
  if(hi){for(let i=0;i<6;i++){E.sphere(G,4+i%3,M('#ffffff',{op:.16}),-25+i*10,2+i%2*2,6+(i%3)*4,8).scale.y=.45}
   E.cyl(G,2.4,2.4,1,16,wht,0,1,4);E.figure(G,0,2,4,2.4,wht);for(let i=0;i<10;i++)E.box(G,.8,.4,2,M('#e8e1d2'),-30+i*6.6,0,-24);
   for(let i=0;i<10;i++)E.figure(G,-24+i*5.3,.6,(i%2?0:8),1.2,M('#d9a88a'))}
 }});
// ---------- 國會大廈 ----------
// 參考照片（Wikipedia 首圖，從多瑙河對岸）：白色哥德復興立面、一樓拱廊；中央暗紅色肋紋大圓頂兩側各一支高尖塔；左右兩座主樓閣是暗紅陡屋頂＋四角尖塔；兩端較矮的樓閣也是暗紅屋頂。
E.add({id:'b_parliament',key:'國會大廈',city:'b',cat:'bldg',name:'國會大廈',nameEn:'Hungarian Parliament Building',
 real:'1904 年完成的新哥德式建築，長 268 m、寬 123 m，面向多瑙河。白色石灰岩立面、一樓連續拱廊、密密的尖塔與小尖頂；中央是 96 m 高的暗紅色肋紋大圓頂（文藝復興式），兩側各一支高尖塔；左右兩座議會廳樓閣是暗紅陡屋頂＋四角尖塔，兩端樓閣也是暗紅屋頂（照片：Wikipedia）。',
 views:[{az:0,el:.1,d:230,t:[0,30,0]},[.55,.22],{az:.05,el:.04,d:140,t:[0,30,40]}],
 build(G,hi){const wh=M('#ece6da',{map:E.facade('hup',{wall:'#ece6d9',win:'#56687b',fr:'#dcd3c1',arch:1,ww:.34,wh:.62,ped:'#dcd3c1'})}),whP=M('#ece6da'),rr=M('#463432',{map:E.tiles('hur2','#473533','#3b2c2a')}),rrP=M('#463432'),wt=M('#f4f0e6');
  if(hi)E.box(G,290,.3,150,M('#bdb6a7'),0,0,0);
  const L=268,D=60;
  // 主體長樓＋拱廊一樓
  E.box(G,L,22,D,hi?wh:whP,0,0,-8,0,[4,5.5]);E.hip(G,L,D,8,rrP,0,22,-8,0,[L-16,D-16]);
  if(hi){const ar=E.arcade(L,8,60,3,6.6);E.ext(G,ar.pts,1,M('#efe9dd'),0,0,22.6,0,ar.holes);for(let i=0;i<44;i++)E.spire(G,.5,5,4,wt,-L/2+3+i*6.1,22,22)}
  // 中央圓頂（16 邊鼓座＋肋紋圓頂＋尖頂）
  E.cyl(G,18,18,18,16,hi?wh:whP,0,22,-8);E.cyl(G,18.6,18.6,1.6,16,wt,0,40,-8);
  E.lathe(G,[[18,0],[17.6,6],[15.8,12],[12.6,18],[8,23],[4,26],[2.4,27]],16,M('#7a4b47',{map:E.tex('hudome3',64,64,(x,w,h)=>{x.fillStyle='#7a4b47';x.fillRect(0,0,w,h);x.fillStyle='#6c403c';for(let r=0;r<8;r++)x.fillRect(0,r*8+5,w,1.5);x.fillStyle='#8f625b';for(let i=0;i<16;i++)x.fillRect(i*4,0,1.2,h)})}),0,41.6,-8);
  E.cyl(G,2.4,2.6,6,8,wt,0,68.6,-8);E.cone(G,2.4,20,8,wt,0,74.6,-8,PI/8);if(hi)for(let k=0;k<16;k++){const a=k/16*PI*2;E.spire(G,.6,8,4,wt,Math.cos(a)*18.6,40,-8+Math.sin(a)*18.6)}
  for(const s of[-1,1]){E.box(G,8,44,8,whP,s*24,0,18);E.cone(G,4.6,30,8,wt,s*24,44,18,PI/8);if(hi)for(const [x,z] of[[-1,-1],[1,-1],[1,1],[-1,1]])E.spire(G,.7,9,4,wt,s*24+x*4,44,18+z*4)}
  // 中央凸出門面
  E.box(G,40,30,10,hi?wh:whP,0,0,20,0,[4,5.5]);E.gable(G,40,10.6,8,rrP,0,30,20,PI/2);
  // 左右議會廳樓閣（暗紅陡屋頂＋四角尖塔）
  for(const s of[-1,1]){const x=s*74;E.box(G,40,32,40,hi?wh:whP,x,0,0,0,[4,5.5]);E.hip(G,40,40,18,hi?rr:rrP,x,32,0,0,[16,16]);
   for(const [a,b] of[[-1,-1],[1,-1],[1,1],[-1,1]]){E.box(G,4,36,4,whP,x+a*19,0,b*19);E.cone(G,2.6,18,8,wt,x+a*19,36,b*19,PI/8)}
   // 兩端樓閣
   const xe=s*126;E.box(G,18,26,46,hi?wh:whP,xe,0,-4,0,[4,5.5]);E.hip(G,18,46,9,hi?rr:rrP,xe,26,-4,0,[4,30]);for(const b of[-1,1]){E.box(G,3,30,3,whP,xe+s*8,0,-4+b*22);E.cone(G,2,10,8,wt,xe+s*8,30,-4+b*22,PI/8)}}
  if(hi){E.box(G,290,2,14,M('#b9b2a2'),0,0,32);E.box(G,290,.2,40,M('#6f97a3',{r:.25,map:E.waterTex('dnb','#6b93a0','#a7c6cf')}),0,-1,58)}
 }});
// ---------- 布達城堡（皇宮） ----------
E.add({id:'b_budacastle',key:'布達城堡',city:'b',cat:'bldg',name:'布達城堡（皇宮）',nameEn:'Buda Castle (Royal Palace)',
 real:'城堡山南端的巴洛克／新巴洛克皇宮，長約 300 m，立面灰白偏米色，屋頂灰色；中央是綠銅大圓頂（頂上有王冠），面多瑙河一側有柱廊與層層擋土牆、臺階花園；前方有歐根親王騎馬像與鳥神 Turul 雕像。',
 views:[[.15,.18],[-.6,.25],{az:.15,el:.06,d:140,t:[0,40,30]}],
 build(G,hi){const f=M('#e2dccd',{map:E.facade('bcs',{wall:'#e2dccd',win:'#59697a',fr:'#cfc7b5',ww:.38,wh:.55,sill:'#cfc7b5',ped:'#cfc7b5'})}),fP=M('#e2dccd'),hill=M('#9e9887',{map:E.stone('bch','#a29b8a','#8f8878')}),hillP=M('#9e9887'),cop=M('#6f9c88',{r:.55,m:.25}),roof=M('#7f868a');
  if(hi)E.box(G,240,.3,140,M('#8ca86e'),0,0,0);
  // 城堡山擋土牆（多層）
  E.box(G,220,14,90,hi?hill:hillP,0,0,-10,0,[6,3]);E.box(G,200,6,10,hillP,0,0,40);if(hi){E.box(G,200,.4,10,M('#8ca86e'),0,6,40);E.box(G,220,1.2,2,M('#cfc7b5'),0,14,35.4)}
  // 宮殿主體
  E.box(G,190,22,40,hi?f:fP,0,14,-10,0,[4.6,5.5]);E.box(G,191,1.2,41,M('#ece6d8'),0,36,-10);E.hip(G,190,40,5,roof,0,37.2,-10,0,[180,30]);
  E.box(G,40,26,10,hi?f:fP,0,14,14,0,[4.6,5.5]);if(hi)for(let i=0;i<8;i++)E.cyl(G,.8,.9,16,10,M('#efe9dc'),-14+i*4,20,19.5);
  for(const s of[-1,1]){E.box(G,30,24,48,hi?f:fP,s*80,14,-10,0,[4.6,5.5]);E.hip(G,30,48,5,roof,s*80,38,-10)}
  // 中央鼓座＋綠銅圓頂＋王冠
  E.cyl(G,12,12,12,16,fP,0,40,-10);E.lathe(G,[[12.4,0],[12,5],[10.4,10],[7.6,14],[4,17],[1.6,18.4],[1.6,21],[0,22]],hi?16:8,cop,0,52,-10);E.sphere(G,1.2,gold(),0,74.8,-10,8);
  if(hi){E.box(G,4,4,6,M('#c9c1ae'),-50,20,40);E.rider(G,-50,24,40,4,M('#56675b',{r:.6,m:.3}),0);E.box(G,1.4,4,1.4,M('#c9c1ae'),60,20,38);E.box(G,3,1,1,M('#56675b'),60,24.4,38);for(const k of[-1,1])E.box(G,2.4,.3,1.2,M('#56675b'),60+k*1.6,25.2,38,k*.4)}
 }});
// ---------- 聖伊什特萬大教堂 ----------
E.add({id:'b_basilica',key:'聖伊什特萬大教堂',city:'b',cat:'bldg',name:'聖伊什特萬大教堂',nameEn:"St. Stephen's Basilica",
 real:'1905 年完成的新古典主義大教堂，米黃色石材，希臘十字平面；中央圓頂高 96 m，鼓座一圈柱子，圓頂深灰綠色、頂上燈籠亭與十字。正面兩座鐘樓夾著有柱子的門廊和三角山牆，前面是大廣場。',
 views:[[.1,.15],[.7,.25],{az:.05,el:.05,d:110,t:[0,30,40]}],
 build(G,hi){const f=M('#dfd0ae',{map:E.facade('bsb',{wall:'#e0d1af',win:'#58697b',fr:'#cdbb94',arch:1,ww:.36,wh:.55,sill:'#cdbb94'})}),fP=M('#dfd0ae'),dome=M('#5f7a6e',{r:.6,m:.2}),roof=M('#7c827f');
  if(hi)E.box(G,120,.3,140,M('#cec6b5',{map:E.stone('bsq','#d1c9b8','#bfb7a6')}),0,0,10);
  // 希臘十字
  E.box(G,86,28,30,hi?f:fP,0,0,0,0,[5,7]);E.box(G,30,28,86,hi?f:fP,0,0,0,0,[5,7]);E.gable(G,86,30,8,roof,0,28,0);E.gable(G,86,30,8,roof,0,28,0,PI/2);
  // 鼓座（一圈柱）＋圓頂＋燈籠亭
  E.cyl(G,17,17,20,hi?24:10,fP,0,28,0);if(hi)for(let k=0;k<24;k++){const a=k/24*PI*2;E.cyl(G,.7,.7,16,8,M('#ebdfc4'),Math.cos(a)*17.6,30,Math.sin(a)*17.6)}
  E.cyl(G,18,18,2,hi?24:10,M('#e8dcbf'),0,48,0);E.lathe(G,[[17,0],[16.4,6],[14.6,12],[11.4,17],[7.2,21],[3.4,23]],hi?24:10,dome,0,50,0);
  E.cyl(G,3.4,3.4,8,hi?12:6,fP,0,73,0);E.dome(G,3.6,dome,0,81,0,1.4,hi?12:6);E.cyl(G,.3,.3,5,4,gold(),0,86,0);
  // 正面雙鐘樓＋門廊
  for(const s of[-1,1]){E.box(G,14,52,14,hi?f:fP,s*22,0,38,0,[5,7]);E.cyl(G,5,5,10,8,fP,s*22,52,38);E.dome(G,5.2,dome,s*22,62,38,1.6,hi?10:6);if(hi){E.disc(G,2.4,M('#f1ead6'),s*22,44,45.05,0,16);E.cyl(G,.25,.25,4,4,gold(),s*22,70,38)}}
  E.box(G,30,26,16,fP,0,0,38);E.ext(G,[[-16,0],[16,0],[0,9]],4,fP,0,26,44);
  if(hi){for(let i=0;i<6;i++)E.cyl(G,1,1.1,18,12,M('#ebdfc4'),-10+i*4,4,46.5);E.box(G,30,4,8,M('#d6c9a8'),0,0,48);for(let i=0;i<5;i++)E.box(G,26-i*2,.5,1,M('#d6c9a8'),0,4+i*.5,51+i)}
 }});
// ---------- 鏈橋 ----------
E.add({id:'b_chain',key:'鏈橋',city:'b',cat:'bridge',name:'塞切尼鏈橋',nameEn:'Széchenyi Chain Bridge',
 real:'1849 年啟用的吊橋，全長 375 m、主跨 202 m。兩座古典凱旋門式石塔（米灰色砂岩，拱門下通車），上下兩條鐵鏈垂成弧線、吊桿拉著橋面；鐵件漆成灰綠色。兩端橋頭各有一對石獅，布達端連著隧道口。',
 views:[[.25,.15],{az:.6,el:.1,d:90,t:[100,20,0]},[-2.7,.25]],
 build(G,hi){const st=M('#cfc4ad',{map:E.stone('chs','#d1c6b0','#bfb49e')}),stP=M('#cfc4ad'),iron=M('#7c8a84',{r:.5,m:.4}),wat=M('#6f97a3',{r:.25,map:E.waterTex('dnb','#6b93a0','#a7c6cf')});
  const L=375,S=202,Ht=48,dk=11;
  E.box(G,L+60,.1,120,wat,0,-1,0);
  // 橋面
  E.box(G,L,1.6,15,M('#8d8f8a'),0,dk-1.6,0);E.box(G,L,.2,12,M('#6f7276'),0,dk,0);for(const s of[-1,1])E.box(G,L,1.1,.3,iron,0,dk,s*7.4);
  // 兩座凱旋門石塔
  for(const s of[-1,1]){const x=s*S/2,a=E.arch(-7.5,15,13);E.ext(G,[[-14.5,0],[14.5,0],[14.5,Ht],[-14.5,Ht]],10,hi?st:stP,x,-1,0,PI/2,[a.map(p=>[p[0],p[1]+dk])]);E.box(G,11,2,30,M('#ddd3be'),x,Ht-1,0);
   if(hi){for(const z of[-12.6,-9.4,9.4,12.6])E.box(G,1.2,Ht-14,1,M("#ddd3be"),x,12,z).position.x=x+5.55;E.box(G,10.7,4,30,M('#ddd3be'),x,Ht-6,0);E.box(G,6,4,1,M('#b48a3a'),x+5.3,Ht-12,0,PI/2)}}
  // 鐵鏈（每側上下兩條）＋吊桿
  const ch=(x)=>{const ax=Math.abs(x);if(ax<=S/2){const t=x/(S/2);return Ht-3-(Ht-3-dk-1.2)*(1-t*t)}const t=(ax-S/2)/(L/2-S/2);return Ht-3-(Ht-3-dk+4)*t};
  const N=hi?60:20;for(const s of[-1,1])for(const dy of hi?[0,1.6]:[0]){for(let i=0;i<N;i++){const x0=-L/2+L*i/N,x1=-L/2+L*(i+1)/N;E.seg(G,[x0,ch(x0)+dy,s*7.4],[x1,ch(x1)+dy,s*7.4],hi?.35:.6,iron,4)}}
  if(hi)for(const s of[-1,1])for(let i=1;i<40;i++){const x=-S/2+S*i/40;E.seg(G,[x,dk+1,s*7.4],[x,ch(x),s*7.4],.08,iron,3)}
  // 橋頭石獅＋錨碇
  for(const s of[-1,1]){const x=s*(L/2+6);E.box(G,12,dk,24,stP,x,-1,0);for(const z of[-9,9]){E.box(G,6,3,3,stP,x,dk-1,z);if(hi){E.box(G,4.6,1.8,1.8,M('#c9bea6'),x,dk+2,z);E.sphere(G,1.1,M('#c9bea6'),x-s*2.2,dk+3.6,z,8)}}}
 }});
// ---------- 自由橋 ----------
E.add({id:'b_liberty',key:'自由橋',city:'b',cat:'bridge',name:'自由橋',nameEn:'Liberty Bridge (Szabadság híd)',
 real:'1896 年的懸臂桁架橋，長 333 m，漆成鮮明的綠色，新藝術風格；兩座橋墩上各有兩根華麗鐵塔，塔頂站著金色的匈牙利神鳥 Turul；上弦像鏈條般從塔頂垂向橋中央，橋上有黃色電車軌道，連接佩斯的中央市場與布達的蓋勒特山溫泉。',
 views:[[.25,.15],{az:.55,el:.1,d:80,t:[40,16,0]},[-2.7,.25]],
 build(G,hi){const gr=M('#3f8a5f',{r:.5,m:.3}),grD=M('#2f6f4b',{r:.5,m:.3}),wat=M('#6f97a3',{r:.25,map:E.waterTex('dnb','#6b93a0','#a7c6cf')}),stP=M('#c9bfa9');
  const L=333,S=175,Hm=26,dk=10;
  E.box(G,L+60,.1,110,wat,0,-1,0);
  E.box(G,L,1.2,20,M('#8d8f8a'),0,dk-1.2,0);E.box(G,L,.15,6,M('#7b6f5f'),0,dk,0);if(hi)for(const z of[-1.3,1.3])E.box(G,L,.15,.2,M('#c7c9cc',{m:.6,r:.3}),0,dk+.15,z);
  // 橋墩＋四根塔＋Turul
  for(const s of[-1,1]){const x=s*S/2;E.box(G,10,dk,24,stP,x,-1,0);for(const z of[-9,9]){E.box(G,2.4,Hm-dk,2.4,gr,x,dk,z);E.cone(G,1.6,3,8,grD,x,Hm,z);if(hi){E.sphere(G,1.2,gold(),x,Hm+3.6,z,10);const b=gold();E.box(G,1.2,.8,2,b,x,Hm+4.8,z);for(const k of[-1,1])E.box(G,.2,.6,2.6,b,x,Hm+5.2,z+k*1.4,0).rotation.x=k*.5}}
   if(hi)E.ext(G,[[-9,0],[9,0],[9,4],[6,6],[-6,6],[-9,4]],1.2,gr,x,Hm-6,0,PI/2)}
  // 桁架：上弦從塔頂垂向中央與兩端
  const top=x=>{const ax=Math.abs(x);if(ax<=S/2){const t=1-ax/(S/2);return Hm-2-(Hm-2-dk-3)*(1-(1-t)*(1-t))*1}const t=(ax-S/2)/(L/2-S/2);return Hm-2-(Hm-2-dk-1.5)*t};
  const N=hi?48:16;for(const z of[-9,9]){for(let i=0;i<N;i++){const x0=-L/2+L*i/N,x1=-L/2+L*(i+1)/N;E.seg(G,[x0,top(x0),z],[x1,top(x1),z],hi?.45:.7,gr,4);if(hi){E.seg(G,[x0,dk,z],[x0,top(x0),z],.18,gr,3);E.seg(G,[x0,dk,z],[x1,top(x1),z],.14,gr,3)}}
   E.box(G,L,1.2,.6,gr,0,dk,z)}
  if(hi)for(let i=0;i<24;i++){const x=-L/2+L*(i+.5)/24;E.seg(G,[x,top(x),-9],[x,top(x),9],.12,gr,3)}
  for(const s of[-1,1])E.box(G,10,dk,22,stP,s*(L/2+5),-1,0);
 }});
// ---------- New York Café ----------
E.add({id:'b_newyork',key:'New York Café',city:'b',cat:'rest',name:'New York Café',nameEn:'New York Café (New York Palace)',
 real:'1894 年的紐約宮一樓，Erzsébet 大道轉角。義大利文藝復興＋巴洛克的華麗灰褐色石立面，轉角有高塔與鐘、塔頂金色尖飾，陽台與雕像很多；咖啡館內是金色扭紋柱、壁畫天花板與水晶吊燈，號稱世界最美咖啡館。',
 views:[[.55,.12],[-.3,.22],{az:.5,el:.05,d:30,t:[0,6,8]}],
 build(G,hi){const f=M('#a99c89',{map:E.facade('bny',{wall:'#ab9e8b',win:'#4f5e6d',fr:'#c9bca5',arch:1,ww:.42,wh:.55,sill:'#c9bca5',ped:'#c9bca5'})}),fP=M('#a99c89'),roof=M('#6c7378'),g=gold();
  if(hi)E.box(G,48,.3,40,M('#a39c8f'),0,0,0);
  E.box(G,32,26,26,f,0,0,0,0,[4,4.4]);E.box(G,32.8,1.2,26.8,M('#c9bca5'),0,26,0);E.hip(G,32,26,5,roof,0,27.2,0);
  // 轉角塔＋鐘＋金尖
  E.box(G,9,36,9,fP,16,0,13);E.cyl(G,4,4.6,4,8,fP,16,36,13);E.dome(G,4.2,roof,16,40,13,1.5,hi?10:6);E.spire(G,.5,5,6,g,16,46,13);
  E.disc(G,1.8,M('#f1ead6'),16,31,17.55,0,hi?16:8);if(hi)E.disc(G,1.8,M('#f1ead6'),20.55,31,13,PI/2,16);
  // 一樓：金色內裝透出
  E.plane(G,28,5.6,M('#d8b26a',{map:E.tex('nyin',64,32,(x,w,h)=>{x.fillStyle='#b98d48';x.fillRect(0,0,w,h);x.fillStyle='#f2d58a';for(let i=0;i<6;i++)x.fillRect(4+i*10,2,3,28);x.fillStyle='#fff3cf';for(let i=0;i<3;i++){x.beginPath();x.arc(12+i*20,8,3,0,7);x.fill()}})}),-1,3,13.05);
  E.plane(G,10,1.4,M('#ffffff',{map:E.signTex('bny','NEW YORK CAFÉ','#ab9e8b','#e7c46a',256,64,'bold 28px serif')}),-1,6.6,13.1);
  if(hi){for(let i=0;i<6;i++)E.box(G,2.6,.3,1,M('#8b8070'),-12+i*4.6,10+(i%2)*7,13.4);for(let i=0;i<5;i++)E.figure(G,-12+i*5.6,27.2,12.6,2.2,M('#c9bca5'))}
 }});
// ---------- 中央市場（大市集廳） ----------
E.add({id:'b_market',key:'大市集廳',city:'b',cat:'rest',name:'中央市場',nameEn:'Great Market Hall',
 real:'1897 年的新哥德式市場，自由橋佩斯端。紅磚牆配米白石框，大拱門入口上方是階梯狀山牆和兩座小尖塔；屋頂鋪著橘、黃、綠的 Zsolnay 菱形彩瓷磚。裡面是鋼鐵玻璃大廳，一樓賣紅椒粉、香腸，二樓是小吃攤。',
 views:[[.25,.15],[-.55,.25],{az:.2,el:.05,d:60,t:[0,10,30]}],
 build(G,hi){const brk=M('#b85a3e',{map:E.facade('bmk',{wall:'#b65a3e',win:'#56687a',fr:'#efe4cf',arch:1,ww:.46,wh:.6,sill:'#efe4cf'})}),bP=M('#b85a3e'),zs=M('#ffffff',{map:zsolnay('mk',['#c8a04a','#2f6b4f','#d9762e','#e2c25a'])}),wt=M('#efe4cf');
  if(hi)E.box(G,80,.3,170,M('#b5ad9e'),0,0,0);
  E.box(G,60,18,150,hi?brk:bP,0,0,-8,0,[5,9]);E.gable(G,150,60.4,16,zs,0,18,-8,PI/2);if(hi)zs.map.repeat.set(1/5,1/5);
  // 正門：大拱＋階梯山牆＋兩小塔
  E.ext(G,[[-12,0],[12,0],[12,22],[6,22],[6,26],[2,26],[2,30],[-2,30],[-2,26],[-6,26],[-6,22],[-12,22]],3,hi?bP:wt,0,0,68,0,hi?[E.arch(-6,12,12,10)]:[]);
  if(hi){E.ext(G,E.arch(-6.4,12.8,12,10),.4,wt,0,0,69.4);E.ext(G,E.arch(-5.6,11.2,11.8,10),.3,M('#4e5b66'),0,0,69.2);for(const s of[-1,1]){E.cyl(G,1.6,1.6,30,8,wt,s*13,0,68);E.cone(G,2,8,8,zs,s*13,30,68)}for(let i=0;i<4;i++)E.box(G,.8,1.6,.3,wt,-4.5+i*3,27,69.6)}
  E.plane(G,14,1.8,M('#ffffff',{map:E.signTex('bmk','VÁSÁRCSARNOK','#b65a3e','#f3ead6',256,64,'bold 30px serif')}),0,15,69.6);
 }});
// ---------- Szimpla Kert ----------
E.add({id:'b_szimpla',key:'Szimpla Kert',city:'b',cat:'rest',name:'Szimpla Kert',nameEn:'Szimpla Kert (Kazinczy utca 14)',
 real:'2004 年開在猶太區 Kazinczy 街一棟廢棄老公寓裡的「廢墟酒吧」。外牆斑駁剝落、灰赭色，門口掛著 SZIMPLA 招牌；裡面露天中庭有大樹和綠色植物、彩色燈泡串、拼湊的舊家具，還有一台被拆開當座位的東德小車 Trabant。',
 views:[[.3,.35],[-.5,.3],{az:.3,el:.5,d:40,t:[0,2,-4]}],
 build(G,hi){const f=M('#b7a68a',{map:E.tex('szf',128,128,(x,w,h)=>{x.fillStyle='#b9a88b';x.fillRect(0,0,w,h);x.fillStyle='#9d8d73';for(let i=0;i<9;i++){x.beginPath();x.ellipse((i*37)%128,(i*53)%128,10+i%4*5,6+i%3*4,0,0,7);x.fill()}x.fillStyle='#4f5d66';for(let r=0;r<2;r++)for(let c=0;c<2;c++)x.fillRect(c*64+20,r*64+14,24,34);x.fillStyle='#e8e1d3';for(let r=0;r<2;r++)for(let c=0;c<2;c++)x.fillRect(c*64+31,r*64+14,2,34)})}),fP=M('#b7a68a');
  if(hi)E.box(G,34,.3,40,M('#9e978a'),0,0,0);
  // 臨街 U 形兩層老房，中庭朝天
  E.box(G,26,9,6,f,0,0,10,0,[6,4.5]);E.gable(G,26,6.4,3,M('#8a7d6c'),0,9,10);
  for(const s of[-1,1]){E.box(G,6,9,20,f,s*10,0,-3,0,[6,4.5]);E.gable(G,20,6.4,3,M('#8a7d6c'),s*10,9,-3,PI/2)}
  E.box(G,26,9,4,fP,0,0,-15);
  E.box(G,3,3.6,.2,M('#3f6a4d'),0,0,13.05);E.plane(G,6,1.5,M('#ffffff',{map:E.signTex('bsz','SZIMPLA','#2b2b2b','#f2c94c',256,64,'bold 42px sans-serif')}),0,4.4,13.12);
  if(hi){// 中庭：大樹、燈泡串、Trabant、雜家具
   E.box(G,14,.15,20,M('#8e8578'),0,.3,-3);E.tree(G,-3,0,-6,10,M('#6b5a45'),M('#5f8f4c'));E.tree(G,3,0,2,8,M('#6b5a45'),M('#6a9a52'));
   const cols=['#f2c94c','#e8603c','#5aa0e0','#7cc36a','#e86fb0'];for(let i=0;i<4;i++)for(let k=0;k<10;k++)E.sphere(G,.18,M(cols[(i+k)%5],{em:cols[(i+k)%5]}),-6.5+k*1.45,7-Math.sin(k/9*PI)*1.2,-11+i*6,6);
   E.box(G,3.4,1.1,1.6,M('#8fb3c7'),-2,.45,6);E.box(G,2,.8,1.5,M('#dfe7ea'),-2.2,1.55,6);for(const [a,b] of[[-1.2,-.7],[-1.2,.7],[1.2,-.7],[1.2,.7]])E.cyl(G,.3,.3,.25,8,M('#3a3a3a'),-2+a,.35,6+b);
   for(let i=0;i<6;i++){E.box(G,1,.75,1,M(['#8a5a3a','#5a7a9a','#b04a3a'][i%3]),-5+i*2,.3,-1+(i%2)*3)}}
 }});
// ---------- 多瑙河（布達佩斯段） ----------
E.add({id:'b_danube',key:'多瑙河',city:'b',cat:'river',name:'多瑙河（布達佩斯段）',nameEn:'Danube (Budapest)',
 real:'由北往南穿過布達佩斯，河寬約 300–600 m，把西岸起伏的布達山丘（城堡山、蓋勒特山）和東岸平坦的佩斯分開。北段河中是 2.5 km 長、綠樹成林的瑪格麗特島；兩岸是石砌堤岸與沿河電車道。',
 views:[[.0,.9,.75],[.5,.45],[-2.5,.4]],
 build(G,hi){const wat=M('#6f97a3',{r:.22,map:E.waterTex('dnb','#6b93a0','#a7c6cf')}),emb=M('#b0a999'),grass=M('#7fa462'),lf=M('#5c8a4a'),tr=M('#6b5a45'),hill=M('#8fa874');
  const C=[[60,-1400,360],[20,-1100,520],[0,-800,560],[-10,-500,420],[0,-200,380],[10,100,330],[0,400,360],[-20,700,420],[-40,1000,520]];
  const Lb=[],Rb=[];C.forEach(([x,z,w],i)=>{const n=C[Math.min(i+1,C.length-1)],p=C[Math.max(i-1,0)];const dx=n[0]-p[0],dz=n[1]-p[1],l=Math.hypot(dx,dz);const nx=-dz/l,nz=dx/l;Lb.push([x-nx*w/2,z-nz*w/2]);Rb.push([x+nx*w/2,z+nz*w/2])});
  const bx=z=>{for(let q=0;q<Lb.length-1;q++){const[a,za]=Lb[q],[b,zb]=Lb[q+1];if(z>=za&&z<=zb)return a+(b-a)*(z-za)/(zb-za)}return Lb[z<Lb[0][1]?0:Lb.length-1][0]};
  const riv=[...Lb,...Rb.slice().reverse()];E.box(G,1600,.5,2500,M('#aea796'),0,-3.6,-200);E.flat(G,[[-800,-1450],[800,-1450],[800,1050],[-800,1050]],M('#bdb6a5'),0,.01,[riv]);
  E.flat(G,riv,wat,-1.2,.01);E.wall(G,Lb,2.8,6,emb,-1.4);E.wall(G,Rb,2.8,6,emb,-1.4);
  // 瑪格麗特島
  const mi=[[10,-1320],[70,-1180],[90,-950],[70,-780],[30,-700],[-20,-760],[-60,-950],[-50,-1170]];E.flat(G,mi,grass,.4,.01);E.wall(G,[...mi,mi[0]],1,2,emb,0);
  if(hi)for(let i=0;i<26;i++){const t=i/26,z=-1280+t*560,x=-20+Math.sin(t*9)*35;E.tree(G,x,.4,z,14+i%4*3,tr,lf)}else for(let i=0;i<6;i++)E.treeLo(G,0,.4,-1200+i*90,16,tr,lf);
  // 布達山丘（西岸 -x）：城堡山、蓋勒特山
  E.lathe(G,[[260,0],[235,10],[190,34],[130,66],[70,88],[0,96]],hi?20:8,hill,-480,0,-80);E.lathe(G,[[230,0],[205,16],[160,60],[100,125],[45,160],[0,170]],hi?20:8,hill,-420,0,420);
  if(hi){const H=(px,pz,cx,cz,pr)=>{let y=0;for(let k=0;k<pr.length-1;k++){const d=Math.hypot(px-cx,pz-cz);const[a,ya]=pr[k],[b,yb]=pr[k+1];if(d<=a&&d>=b){y=ya+(yb-ya)*(a-d)/(a-b)}}return y};
   const P1=[[260,0],[235,10],[190,34],[130,66],[70,88],[0,96]],P2=[[230,0],[205,16],[160,60],[100,125],[45,160],[0,170]];
   for(let i=0;i<40;i++){const a=i*2.39996,r=60+(i*53%170),x=-420+Math.cos(a)*r*.9,z=420+Math.sin(a)*r*.9;if(Math.hypot(x+420,z-420)>205)continue;E.treeLo(G,x,H(x,z,-420,420,P2)-1,z,26+i%4*5,tr,lf)}
   for(let i=0;i<22;i++){const a=i*2.39996,r=110+(i*41%130),x=-480+Math.cos(a)*r,z=-80+Math.sin(a)*r;if(Math.hypot(x+480,z+80)>235)continue;E.treeLo(G,x,H(x,z,-480,-80,P1)-1,z,26+i%4*5,tr,lf)}
   // 佩斯岸街廓（東岸）
   const rf=[M('#b4614b'),M('#8d8f8c'),M('#a8553f')],wl=M('#d9cfbb');for(let j=0;j<9;j++)for(let k=0;k<4;k++){const z=-1300+j*270+(k%2)*40,x=Math.max(bx(z-55),bx(z+55),bx(z))+75+k*115;if(x>760)continue;E.box(G,90,22+(j*k%3)*6,110,wl,x,0,z);E.hip(G,90,110,8,rf[(j+k)%3],x,22+(j*k%3)*6,z,0,[60,80])}}
  if(hi){E.box(G,40,22,30,M('#e2dccd'),-470,90,-130);E.box(G,8,40,8,M('#d8d1c2'),-420,166,420)}
  // 沿河電車軌（佩斯岸）
  if(hi){const tram=M('#e7c43a');for(let i=0;i<4;i++){const z=-400+i*260;E.box(G,2.6,3,12,tram,bx(z)+14,0,z)}}
 }});
})();
