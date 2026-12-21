// 布拉提斯拉瓦：照實景尺寸（公尺）建模
(function(){const E=EU,M=E.M,PI=Math.PI,put=E.put;
const gold=()=>M('#d8b04a',{r:.35,m:.6});
// ---------- 米歇爾門 ----------
E.add({id:'k_michael',key:'米歇爾門',city:'k',cat:'spot',name:'米歇爾門',nameEn:"Michael's Gate",
 real:'中世紀城牆唯一留下的城門，塔高 51 m。下段是哥德式白灰泥方塔、底下穿著城門拱道，前面有小橋跨過舊護城河；上段 1758 年改成巴洛克式，有鐘面，頂上是分層的綠銅洋蔥頂，最上面站著屠龍的聖米迦勒像。兩側緊貼米歇爾街的彩色老房子。',
 views:[[.2,.1],[.75,.22],{az:.15,el:.15,d:40,t:[0,30,0]}],
 build(G,hi){const wh=M('#eee7d8',{map:E.facade('kmg',{wall:'#eee7d8',win:'#5a6a7a',fr:'#d6ccb6',ww:.3,wh:.42,sill:'#d6ccb6'})}),whP=M('#eee7d8'),cop=M('#6fa08a',{r:.55,m:.25}),cob=M('#a49d90',{map:E.stone('kcob','#a8a194','#958e81')});
  if(hi)E.box(G,44,.3,40,cob,0,0,0);
  // 方塔＋城門拱道
  const a=E.arch(-2.4,4.8,4.2);E.ext(G,[[-4.5,0],[4.5,0],[4.5,26],[-4.5,26]],9,hi?wh:whP,0,0,0,0,[a]);
  if(hi){E.ext(G,a,.2,M('#7d7468'),0,0,-4.4)}
  E.box(G,9.6,1,9.6,M('#d6ccb6'),0,26,0);E.box(G,8,8,8,whP,0,27,0);E.box(G,8.6,.8,8.6,M('#d6ccb6'),0,35,0);
  E.disc(G,1.6,M('#f4efe3'),0,31,4.05,0,hi?16:8);if(hi){E.disc(G,1.6,M('#f4efe3'),4.05,31,0,PI/2,16);E.box(G,.12,1.2,.05,M('#3c3c3c'),0,31,4.1);E.box(G,.9,.12,.05,M('#3c3c3c'),.4,31,4.1)}
  // 分層綠銅洋蔥頂＋聖米迦勒
  E.lathe(G,[[4.6,0],[4.9,.8],[4.3,2.2],[2.6,3.4],[2.2,4.2],[2.6,5],[3,6.2],[2.4,7.6],[1.2,8.6],[.9,9.4],[1.2,10.2],[1.3,11],[.8,12],[.3,12.8],[0,13.2]],hi?16:6,cop,0,35.8,0,PI/4);
  E.sphere(G,.5,gold(),0,49.2,0,6);E.figure(G,0,49.6,0,2,M('#4f6a5c',{r:.6,m:.3}),0,1);
  if(hi){E.box(G,.2,2.4,.2,gold(),.6,50.4,0);
   // 前方小石橋
   E.box(G,5,1.2,9,M('#bdb4a3'),0,0,9);for(const s of[-1,1])E.box(G,.4,1,9,M('#bdb4a3'),s*2.3,1.2,9);
   // 兩側彩色老房子（米歇爾街）
   [[-11,-1,'#e9c97a',13],[-11,-13,'#d6a0a0',12],[11,-1,'#a9c2d6',14],[11,-13,'#e8dcc0',12]].forEach(([x,z,c,h],i)=>{E.box(G,13,h,11,M(c,{map:E.facade('kmh'+i,{wall:c,win:'#5a6a7a',fr:'#f4efe3',ww:.36,wh:.5})}),x,0,z,0,[3.2,3.4]);E.gable(G,13,11.4,4,M('#a84f36'),x,h,z)})}
 }});
// ---------- 藍教堂 ----------
E.add({id:'k_blue',key:'藍教堂',city:'k',cat:'spot',name:'藍教堂（聖伊莉莎白教堂）',nameEn:'Blue Church (St. Elizabeth)',
 real:'1913 年匈牙利新藝術風格小教堂。外牆淡藍色、白色線腳，屋頂鋪藍色琉璃瓦；正門上方有聖伊莉莎白馬賽克、兩側一對圓柱；旁邊是 36.8 m 的圓柱形鐘樓，頂端藍色圓錐尖頂；牆上有橢圓與波浪形的藍色陶瓷裝飾。',
 views:[{az:.35,el:.1,d:75,t:[-3,15,0]},[-.5,.22],{az:.3,el:.05,d:34,t:[0,10,8]}],
 build(G,hi){const bl=M('#a9cbe6'),blT=M('#ffffff',{map:E.tex('kbw',64,64,(x,w,h)=>{x.fillStyle='#a9cbe6';x.fillRect(0,0,w,h);x.fillStyle='#5d8fc4';for(let i=0;i<4;i++){x.beginPath();x.ellipse(8+i*16,10,5,7,0,0,7);x.fill()}x.fillStyle='#eef4fa';x.fillRect(0,22,w,4);x.fillStyle='#4f7fae';x.beginPath();x.moveTo(26,60);x.lineTo(26,36);x.arc(32,36,6,PI,0);x.lineTo(38,60);x.fill()})}),roof=M('#3f78b8',{r:.35,map:E.tiles('kbr','#4079b9','#2f659f')}),wt=M('#eef4fa');
  if(hi)E.box(G,40,.3,52,M('#b3ab9c'),0,0,0);
  // 本堂＋藍瓦屋頂
  E.box(G,18,13,30,hi?blT:bl,0,0,-2,0,[4,13]);E.gable(G,30,18.4,8,roof,0,13,-2,PI/2);
  // 正立面山牆＋馬賽克＋雙柱
  E.box(G,19,18,1.6,bl,0,0,13.8);E.ext(G,[[-9.5,0],[9.5,0],[6,4],[0,7],[-6,4]],1.6,bl,0,18,13.8);
  E.plane(G,5,6,M('#ffffff',{map:E.tex('kbmos',32,48,(x,w,h)=>{x.fillStyle='#d8b452';x.fillRect(0,0,w,h);x.fillStyle='#3f6fa8';x.fillRect(10,14,12,30);x.fillStyle='#f0e2c8';x.beginPath();x.arc(16,10,5,0,7);x.fill();x.fillStyle='#c84a3a';x.fillRect(12,26,8,6)})}),0,10.5,14.65);
  for(const s of[-1,1]){E.cyl(G,.6,.6,9,hi?12:6,wt,s*4.2,0,15.2);E.sphere(G,.8,bl,s*4.2,9.4,15.2,8)}
  E.box(G,4,5.4,.4,M('#6a87a6'),0,0,14.6);
  // 圓柱鐘樓
  E.cyl(G,3,3,30,hi?16:8,hi?blT:bl,-11,0,6);E.cyl(G,3.3,3.3,.6,hi?16:8,wt,-11,22,6);E.cone(G,3.4,7,hi?16:8,roof,-11,30,6);if(hi){E.sphere(G,.3,gold(),-11,37.3,6,6);for(let k=0;k<6;k++){const a=k/6*PI*2;E.plane(G,.8,2.4,M('#4f6a86'),-11+Math.cos(a)*3.05,25,6+Math.sin(a)*3.05,PI/2-a)}}
  if(hi){for(let i=0;i<4;i++)for(const s of[-1,1])E.plane(G,1.6,4,M('#4f6a86'),s*9.05,5,-12+i*7,s*PI/2);E.box(G,18.4,.6,30.4,wt,0,12.4,-2)}
 }});
// ---------- 布拉提斯拉瓦城堡 ----------
E.add({id:'k_castle',key:'布拉提斯拉瓦城堡',city:'k',cat:'bldg',name:'布拉提斯拉瓦城堡',nameEn:'Bratislava Castle',
 real:'多瑙河北岸山丘上的方正白色城堡，四角各一座方塔（像倒過來的桌子），塔與主樓都是橘紅色瓦屋頂；西南角的王冠塔最高約 47 m。中間是內庭，四周有巴洛克花園、層層城牆與坡道，從老城和河上都看得到。',
 views:[[.3,.2],[-.6,.25],{az:.35,el:.08,d:120,t:[0,30,10]}],
 build(G,hi){const wh=M('#f1ece0',{map:E.facade('kbc',{wall:'#f1ece0',win:'#5a6a7a',fr:'#e0d8c6',ww:.34,wh:.5,sill:'#e0d8c6'})}),whP=M('#f1ece0'),rf=M('#c4643c',{map:E.tiles('kbcr','#c6663e','#ad5734')}),rfP=M('#c4643c'),hill=M('#7f9a68',{map:E.stone('kbh','#829d6b','#76905f')}),wall=M('#d8d0bf');
  if(hi)E.box(G,160,.3,140,M('#8fa874'),0,0,0);
  // 山丘＋城牆台地
  E.lathe(G,hi?[[80,0],[74,4],[64,10],[54,14.5],[50,16],[0,16]]:[[80,0],[62,11],[50,16],[0,16]],hi?20:6,hill,0,0,0);if(hi){E.box(G,84,2,72,wall,0,14,0);for(const s of[-1,1]){E.box(G,90,7,2,wall,0,9,s*40);E.box(G,2,7,80,wall,s*45,9,0)}}
  // 主樓（中空內庭）
  const W=64,D=46,H=22;for(const [w,d,x,z] of[[W,8,0,-D/2+4],[W,8,0,D/2-4],[8,D-16,-W/2+4,0],[8,D-16,W/2-4,0]])E.box(G,w,H,d,hi?wh:whP,x,16,z,0,[4,4.4]);
  if(hi){E.box(G,W-16,.3,D-16,M('#d8cfbe'),0,16,0)}
  for(const [w,d,x,z,ry] of[[W,8.6,0,-D/2+4,0],[W,8.6,0,D/2-4,0],[D-16,8.6,-W/2+4,0,PI/2],[D-16,8.6,W/2-4,0,PI/2]])E.gable(G,w,d,6,hi?rf:rfP,x,16+H,z,ry);
  // 四角方塔
  for(const [x,z,h] of[[-1,-1,30],[1,-1,26],[1,1,26],[-1,1,31]]){const tx=x*(W/2+1),tz=z*(D/2+1);E.box(G,11,h,11,hi?wh:whP,tx,16,tz,0,[4,4.4]);E.hip(G,11.6,11.6,6,hi?rf:rfP,tx,16+h,tz,0,[1.2,1.2])}
  if(hi){E.box(G,1.2,4,1.2,M('#b0a998'),-W/2-1,53,D/2+1);for(let i=0;i<8;i++)E.box(G,10,.5,4,M('#79a05e'),-36+i*10,14,40);E.box(G,70,5,3,wall,0,9,44)}
 }});
// ---------- SNP 橋（UFO 橋） ----------
E.add({id:'k_snp',key:'UFO 瞭望塔',city:'k',cat:'bridge',name:'SNP 橋（UFO 橋）',nameEn:'Most SNP (UFO Bridge)',
 real:'1972 年的單塔斜張橋，跨多瑙河 431 m。南岸 Petržalka 端只有一座向後傾斜的 A 字型鋼塔（84.6 m），塔頂是飛碟形的觀景餐廳 UFO；鋼索只從塔的一側拉向橋面，橋面上層走車、下層走行人。整座橋是灰銀色鋼構。',
 views:[{az:.45,el:.12,d:400,t:[130,40,0]},{az:.9,el:.15,d:120,t:[190,60,0]},[-2.6,.22]],
 build(G,hi){const st=M('#a9afb3',{r:.45,m:.5}),stD=M('#8d9397',{r:.45,m:.5}),wat=M('#6f97a3',{r:.25,map:E.waterTex('dnb','#6b93a0','#a7c6cf')}),gl=M('#6f8597',{r:.2,m:.4});
  const L=431,dk=12,px=L/2-20;
  E.box(G,L+80,.1,140,wat,0,-1,0);
  // 橋面（上層車道＋下層人行）
  E.box(G,L,2.4,21,stD,0,dk-2.4,0);E.box(G,L,.2,16,M('#6f7276'),0,dk,0);if(hi){E.box(G,L,.2,3,M('#9a9a96'),0,dk-3.6,9);for(const s of[-1,1])E.box(G,L,1,.15,st,0,dk,s*10.4)}
  // A 字型傾斜塔（向後傾）：兩腳在橋兩側，頂端在 x=px+12
  const tx=px+14,ty=84.6;for(const s of[-1,1])E.seg(G,[px,0,s*12],[tx,ty-6,s*1.4],hi?1.2:1.6,st,hi?8:4);E.seg(G,[px+2,dk+2,-10.6],[px+2,dk+2,10.6],1,st,4);
  // UFO 飛碟
  E.lathe(G,[[0,-2.8],[8,-2.4],[15,-.4],[15.5,0],[15,.5],[9,2.2],[4,3],[0,3.2]],hi?32:10,st,tx,ty-2,0);
  E.cyl(G,15.1,15.1,1.2,hi?32:10,gl,tx,ty-2.6,0,true);if(hi){E.cyl(G,1.5,1.5,6,8,stD,tx,ty-8,0);E.cyl(G,.12,.12,4,4,M('#d0d0d0'),tx,ty+1,0)}
  // 斜張索：只往河中一側（-x）拉
  const nC=hi?9:4;for(const s of[-1,1])for(let i=0;i<nC;i++){const t=i/(nC-1),ax=px-30-t*170,ay=ty-10-t*6;E.seg(G,[tx-1,ay,s*1.6],[ax,dk,s*10.4],hi?.25:.4,st,3)}
  // 錨墩與岸
  E.box(G,30,dk,26,M('#bfb7a6'),L/2+15,-1,0);E.box(G,20,dk,26,M('#bfb7a6'),-L/2-10,-1,0);
 }});
// ---------- Modrá Hviezda ----------
E.add({id:'k_modra',key:'Modrá Hviezda',city:'k',cat:'rest',name:'Modrá Hviezda',nameEn:'Modrá Hviezda (Beblavého 14)',
 real:'城堡下陡坡小街 Beblavého 14 的 18 世紀小洛可可市民屋，奶油白牆、小窗、灰紅瓦屋頂；門上掛著藍色星星招牌（店名就是「藍星」），裡面是石造拱頂地窖，賣斯洛伐克家常菜。',
 views:[[.35,.1],[-.5,.22],{az:.3,el:.05,d:16,t:[0,3,4]}],
 build(G,hi){const f=M('#f0e6cf',{map:E.facade('kmd',{wall:'#f0e6cf',win:'#5a6a7a',fr:'#dfd2b4',ww:.36,wh:.5,sill:'#dfd2b4',ped:'#dfd2b4'})}),cob=M('#a49d90',{map:E.stone('kcob','#a8a194','#958e81')});
  if(hi){E.box(G,22,.3,18,cob,0,0,2);E.box(G,22,1.2,6,cob,0,0,-6)}
  E.box(G,12,8,9,f,0,0,-2,0,[3,3.6]);E.gable(G,12,9.4,4,M('#a85a40',{map:E.tiles('kmdr','#ab5c42','#944e37')}),0,8,-2);
  E.box(G,1.8,2.6,.2,M('#5a4636'),0,0,2.55);
  // 藍星招牌
  const star=M('#2f5fa8',{ds:true}),s5=[];for(let i=0;i<10;i++){const a=i/10*PI*2-PI/2,r=i%2?.32:.8;s5.push([Math.cos(a)*r,-Math.sin(a)*r])}
  if(hi)E.ext(G,s5,.12,star,2.2,3.6,3.1,PI/2);else E.disc(G,.7,star,2.2,3.6,3.1,PI/2,5);E.box(G,1.2,.08,.08,M('#3a3a3a'),1.6,4.5,3.1);
  if(hi){E.plane(G,4.6,.8,M('#ffffff',{map:E.signTex('kmd','Modrá Hviezda','#f0e6cf','#2f5fa8',256,64,'italic bold 36px serif')}),0,3,2.57);E.box(G,1.6,.7,1,M('#6b4630'),-4,0,4.2);E.box(G,1.6,.7,1,M('#6b4630'),4,0,4.2)}
 }});
})();
