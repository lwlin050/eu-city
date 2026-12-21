// 維也納：照實景尺寸（公尺）建模
(function(){const E=EU,M=E.M,PI=Math.PI;
const gold=()=>M('#d8b04a',{r:.35,m:.6});
const put=E.put;
// ---------- 普拉特大摩天輪 ----------
// 照片（Wikipedia 首圖）：淡灰白鋼構，輪緣是一圈桁架，輻條是細鋼索，15 節紅色車廂掛在輪緣外，中心由兩組 A 字型桁架塔撐起。
E.add({id:'v_riesenrad',key:'普拉特與大摩天輪',city:'v',cat:'spot',name:'普拉特大摩天輪',nameEn:'Wiener Riesenrad',
 real:'1897 年建，高 64.75 m，輪徑約 61 m。淡灰白鋼構，輪緣是內外兩圈相連的桁架，輻條是細鋼索；15 節紅色木造車廂（像小火車廂，白窗框）掛在輪緣外側；輪軸由前後兩組 A 字型桁架塔撐起，底下是上車月台。四周是普拉特公園的大樹。',
 views:[[.05,.1],[.7,.22],{az:-.5,el:.08,d:40,t:[0,8,6]}],
 build(G,hi){const st=M('#d2d4d0',{r:.55,m:.35}),stD=M('#b9bcb8',{r:.55,m:.35}),cab=M('#ffffff',{map:E.tex('rrcab',64,64,(x,w,h)=>{x.fillStyle='#b8352a';x.fillRect(0,0,w,h);x.fillStyle='#f3efe6';x.fillRect(6,14,52,24);x.fillStyle='#4e5f70';for(let i=0;i<3;i++)x.fillRect(9+i*17,17,14,18);x.fillStyle='#8e2a21';x.fillRect(0,50,w,14)})}),cabR=M('#9b2c22'),cable=M('#c3c6c2',{r:.5,m:.4});
  const H=34.5,R=30.25,Ri=27.4,Z=1.6;
  if(hi){E.box(G,90,.3,70,M('#9aa48a'),0,0,0);E.box(G,40,.32,10,M('#b9b1a1'),0,0,10)}
  const hub=put(G,new THREE.CylinderGeometry(1.4,1.4,6,hi?16:8),stD,0,H,0);hub.rotation.x=PI/2;
  // 輪緣：前後兩面，每面內外兩圈
  for(const z of[-Z,Z])for(const r of hi?[R,Ri]:[R]){const t=put(G,new THREE.TorusGeometry(r,hi?.28:.55,hi?5:3,hi?96:30),st,0,H,z)}
  if(hi){// 輪緣桁架：內外圈之間的直桿與斜桿，前後兩面之間的橫桿
   const n=60;for(let i=0;i<n;i++){const a=i/n*PI*2,b=(i+.5)/n*PI*2,c=Math.cos(a),s=Math.sin(a);
    for(const z of[-Z,Z]){E.seg(G,[c*Ri,H+s*Ri,z],[c*R,H+s*R,z],.12,st,3);E.seg(G,[c*Ri,H+s*Ri,z],[Math.cos(b)*R,H+Math.sin(b)*R,z],.09,st,3)}
    if(i%2==0)E.seg(G,[c*R,H+s*R,-Z],[c*R,H+s*R,Z],.1,st,3)}
   // 鋼索輻條（每面 60 根，從輪轂兩端拉到內圈）
   for(let i=0;i<n;i++){const a=i/n*PI*2;for(const z of[-Z,Z])E.seg(G,[Math.cos(a)*1.2,H+Math.sin(a)*1.2,z*1.8],[Math.cos(a)*Ri,H+Math.sin(a)*Ri,z],.04,cable,3)}}
  else for(let i=0;i<12;i++){const a=i/12*PI*2;E.seg(G,[0,H,0],[Math.cos(a)*R,H+Math.sin(a)*R,0],.12,cable,3)}
  // 15 節車廂：掛在輪緣外側，車頂紅色、側面白窗
  for(let i=0;i<15;i++){const a=i/15*PI*2+.11,ax=Math.cos(a)*(R+.6),ay=H+Math.sin(a)*(R+.6);
   E.box(G,2.6,2.5,5.2,cab,ax,ay-3.4,0);E.hip(G,2.9,5.5,.7,cabR,ax,ay-.9,0,PI/2,[0,4.6]);
   if(hi){E.seg(G,[ax,ay+.4,-2],[ax,ay-.9,-2],.07,stD,3);E.seg(G,[ax,ay+.4,2],[ax,ay-.9,2],.07,stD,3);E.box(G,2.62,.2,5.22,M('#e9e4d8'),ax,ay-2.2,0)}}
  // 兩組 A 字型桁架塔（前、後）＋斜撐
  for(const z of[-4.6,4.6]){for(const s of[-1,1]){E.seg(G,[s*13,0,z],[s*.8,H,z*.55],hi?.5:.6,stD,4);
    if(hi)for(let k=1;k<8;k++){const t=k/8,t2=(k+.5)/8;E.seg(G,[s*(13-12.2*t),H*t,z*(1-.45*t)],[s*(13-12.2*t2)+(-s)*1.6,H*t2,z*(1-.45*t2)],.14,stD,3)}}
   E.seg(G,[-10,H*.22,z*.9],[10,H*.22,z*.9],hi?.3:.35,stD,4);if(hi)E.seg(G,[-6.2,H*.52,z*.77],[6.2,H*.52,z*.77],.25,stD,4)}
  // 月台與入口小屋
  E.box(G,16,3.2,9,M('#e7dfcd'),0,0,0);E.box(G,16.6,.5,9.6,M('#7c5040'),0,3.2,0);
  if(hi){E.box(G,10,5.5,7,M('#efe6d2',{map:E.facade('rrst',{wall:'#efe6d2',win:'#5a6b7c',fr:'#7c5040',arch:1,ww:.4,wh:.5})}),0,0,13,0,[3,5.5]);E.hip(G,10.6,7.6,2.6,M('#9b4a35'),0,5.5,13);
   for(const [x,z,h] of[[-30,-18,16],[-36,8,18],[30,-20,17],[34,10,15],[-24,26,14],[26,24,16]])E.tree(G,x,0,z,h,M('#6b5a45'),M('#5e8a4e'))}
 }});
// ---------- 百水公寓 ----------
// 參考照片：Löwengasse／Kegelgasse 轉角；立面分成白、黃、赭紅、藍、粉紅等色塊，窗戶大小不一、窗框各色；屋頂與陽台長出大樹；轉角塔頂有金色洋蔥頂；一樓有彩色陶瓷圓柱。
function hwTex(key,wall,seed){return E.tex('hw|'+key,128,128,(x,w,h)=>{let s=seed;const r=()=>{s=Math.sin(s*91.7+3.1)*4375.5;return s-Math.floor(s)};x.fillStyle=wall;x.fillRect(0,0,w,h);
 const frs=['#2f63a8','#d8442f','#f0c23a','#3f9b5a','#ffffff','#7a4fa0'];for(let row=0;row<3;row++)for(let c=0;c<3;c++){if(r()<.22)continue;const cw=42.6,ww=9+r()*11,wh=12+r()*14,x0=c*cw+5+r()*(cw-10-ww),y0=row*cw+6+r()*(cw-12-wh);x.fillStyle=frs[Math.floor(r()*frs.length)];x.fillRect(x0-4,y0-4,ww+8,wh+8);x.fillStyle='#5b6c7d';x.fillRect(x0,y0,ww,wh);x.fillStyle='rgba(255,255,255,.6)';x.fillRect(x0+ww/2-1,y0,2,wh)}
 x.fillStyle='rgba(255,255,255,.25)';x.beginPath();x.moveTo(0,90+r()*20);for(let i=1;i<=8;i++)x.lineTo(i*16,88+r()*24);x.lineTo(w,h);x.lineTo(0,h);x.closePath();x.fill()})}
E.add({id:'v_hundertwasser',key:'百水公寓',city:'v',cat:'spot',name:'百水公寓',nameEn:'Hundertwasserhaus',
 real:'1985 年完成的市營住宅，Löwengasse 與 Kegelgasse 轉角。高低錯落 5–9 層；立面劃成白、黃、赭紅、藍、粉紅等色塊，窗戶大小不一、窗框各色；露台和屋頂種滿大樹與草；轉角塔頂有金色洋蔥頂；一樓有彩色陶瓷圓柱，地面高低起伏。',
 views:[[.45,.12],[-.35,.25],{az:.3,el:.05,d:30,t:[4,6,8]}],
 build(G,hi){const grass=M('#7da45e'),leaf=M('#5c8f4a'),tr=M('#6b5a45');
  if(hi)E.box(G,70,.3,50,M('#b7ada0'),4,0,0);
  // 沿 Löwengasse（前面 +z）的色塊段：寬、樓層數、顏色
  const seg=[[7,6,'#f2efe6'],[6,8,'#ecc85d'],[7,9,'#c46a4a'],[6,7,'#f2efe6'],[7,6,'#6f8fc2'],[6,5,'#e5a3b3']];let x0=-20;
  seg.forEach(([w,f,c],i)=>{const h=f*3,cx=x0+w/2;E.box(G,w,h,20,hi?M(c,{map:hwTex('s'+i,c,i+1)}):M(c,{map:hwTex('lo',c,7)}),cx,0,0,0,[9,9]);
   E.box(G,w,.5,20,grass,cx,h,0);if(hi){E.tree(G,cx-1,h,3,5+i%3,tr,leaf);if(i%2)E.tree(G,cx+1.5,h,-5,4,tr,leaf);E.box(G,w-.6,.4,1.6,M('#e3d9c4'),cx,h-3,10.6);E.box(G,w*.5,1,1.4,grass,cx,h-2.6,10.6)}x0+=w});
  // 轉角圓塔＋金色洋蔥頂
  const cx=x0+3;E.cyl(G,3.4,3.4,28,hi?16:8,M('#f2efe6',{map:hwTex('tw','#f2efe6',9)}),cx,0,8);E.cyl(G,3.6,3.6,.6,hi?16:8,M('#3f73b8'),cx,20,8);
  E.lathe(G,[[3.4,0],[3.9,1.4],[3.6,3],[2.2,4.6],[.9,5.8],[.4,6.6],[0,7.6]],hi?16:8,gold(),cx,28,8);
  if(hi){E.cyl(G,1.6,1.6,4,10,M('#e8c45a'),cx-10,24,-4);E.lathe(G,[[1.6,0],[1.9,.8],[1.2,2.1],[.4,3],[0,3.6]],12,gold(),cx-10,28,-4)}
  // 一樓：彩色陶瓷柱、深藍邊條、起伏地面
  if(hi){const cols=['#2f63a8','#f0c23a','#d8442f','#ffffff','#3f9b5a'];for(let i=0;i<8;i++){const x=-18+i*5;for(let k=0;k<4;k++)E.cyl(G,.45,.45,.8,10,M(cols[(i+k)%5]),x,k*.8,10.8);E.sphere(G,.6,M(cols[(i+2)%5]),x,3.4,10.8,8)}
   E.box(G,40,.5,.3,M('#2f63a8'),0,3.6,10.2);for(let i=0;i<5;i++)E.sphere(G,2.2,M('#a69a88'),-15+i*8,-1.6,16,8)}
 }});
// ---------- 聖史蒂芬大教堂 ----------
function chevronTex(k){const t=E.tex(k||'stephroof',128,128,(x,w,h)=>{x.fillStyle='#ead6a1';x.fillRect(0,0,w,h);const cs=['#2f6b4f','#ead6a1','#d2a23a','#5a4636','#ead6a1','#2f6b4f'];for(let r=0;r<6;r++){x.fillStyle=cs[r];x.beginPath();for(let k=0;k<=4;k++){const xx=k*32,yy=r*22+(k%2?16:0);k?x.lineTo(xx,yy):x.moveTo(xx,yy)}for(let k=4;k>=0;k--){const xx=k*32,yy=r*22+(k%2?16:0)+12;x.lineTo(xx,yy)}x.closePath();x.fill()}});if(!k)t.repeat.set(1/7,1/7);return t}
E.add({id:'v_stephan',key:'聖史蒂芬大教堂',city:'v',cat:'bldg',name:'聖史蒂芬大教堂',nameEn:"St. Stephen's Cathedral",
 real:'哥德式主教座堂，灰米色石材被燻黑。南塔高 136 m，鏤空尖頂；北塔只蓋到 68 m，上面是文藝復興式綠銅小圓頂。超陡的屋頂約 38 m 高，鋪著 23 萬片彩色琉璃瓦，排成黃、綠、白、褐色的鋸齒紋，南面有雙頭鷹圖案。西立面是羅馬式巨人門與兩座八角異教徒塔。',
 views:[[.55,.12],[-.7,.2],{az:.9,el:.05,d:120,t:[10,40,10]}],
 build(G,hi){const st=M('#a69d8e',{map:E.stone('sst','#a8a090','#968e7f')}),stP=M('#a69d8e'),stD=M('#8c8577'),cop=M('#6d9884',{r:.55,m:.25}),roof=M('#ffffff',{map:chevronTex()}),roof2=M('#ffffff',{map:chevronTex('stephroof2')});
  if(hi)E.box(G,170,.3,90,M('#b8b1a3'),0,0,0);
  const L=96,W=34,Hw=27;
  // 中殿（沿 x）＋陡屋頂
  E.box(G,L,Hw,W,hi?st:stP,0,0,0,0,[6,2]);const rf=E.gable(G,L,W+1,34,roof,0,Hw,0);
  // 東端多邊形詩班席
  E.cyl(G,W/2,W/2,Hw,hi?10:6,stP,L/2,0,0);E.cone(G,W/2+.5,22,hi?10:6,roof2,L/2,Hw,0);
  // 西立面：巨人門與兩座八角異教徒塔
  E.box(G,8,34,W+2,stD,-L/2-4,0,0);E.gable(G,8,W*.55,9,stD,-L/2-4,34,0,PI/2);
  for(const z of[-11,11]){E.cyl(G,3.4,3.6,52,8,stD,-L/2-6,0,z);E.cone(G,3.8,13,8,M('#5b6d66',{r:.6}),-L/2-6,52,z,PI/8);if(hi)E.sphere(G,.4,gold(),-L/2-6,65.4,z,6)}
  if(hi){const a=E.arch(-5,10,6);E.ext(G,[[-7,0],[7,0],[7,14],[-7,14]],3,stP,-L/2-9.5,0,0,PI/2,[a]);E.ext(G,a,.3,M('#5b5148'),-L/2-8.2,0,0,PI/2)}
  // 南塔（+z 側）136 m：方塔逐段縮小＋八角尖塔
  const sx=6,sz=W/2+8;E.box(G,16,32,16,hi?st:stP,sx,0,sz);E.box(G,13,26,13,stP,sx,32,sz);E.box(G,10,16,10,stP,sx,58,sz);
  E.cyl(G,3.8,5.6,10,8,stP,sx,74,sz);E.cone(G,3.8,52,8,stD,sx,84,sz,PI/8);if(hi)E.sphere(G,.6,gold(),sx,136.4,sz,6);
  for(const [x,z] of[[-1,-1],[1,-1],[1,1],[-1,1]]){E.spire(G,1,hi?12:8,4,stD,sx+x*6.5,32,sz+z*6.5);E.spire(G,.8,hi?11:7,4,stD,sx+x*5,58,sz+z*5)}
  if(hi){for(const s of[-1,1]){E.ext(G,[[-3,0],[3,0],[0,12]],.6,stP,sx,32+26,sz+s*5.2);E.ext(G,[[-3,0],[3,0],[0,12]],.6,stP,sx+s*5.2,58,sz,PI/2)}
   for(let k=0;k<8;k++)E.spire(G,.35,4,4,stD,sx+Math.cos(k/8*PI*2)*4.6,84+k%2*10,sz+Math.sin(k/8*PI*2)*4.6);
   const lw=M('#3e4a5a');E.plane(G,3,22,lw,sx,8,sz+8.05);E.plane(G,2.4,16,lw,sx,40,sz+6.55);E.plane(G,2,10,lw,sx,63,sz+5.05)}
  // 北塔（-z 側）68 m＋綠銅文藝復興圓頂
  const nz=-W/2-7;E.box(G,14,61,14,hi?st:stP,sx,0,nz);E.cyl(G,4.4,4.4,3,8,stP,sx,61,nz);E.dome(G,4.6,cop,sx,64,nz,1.4,hi?12:6);E.cyl(G,.8,.8,3,6,cop,sx,70,nz);
  // 側牆扶壁與山牆裝飾（南面）
  if(hi){for(let i=0;i<7;i++){const x=-L/2+8+i*13.5;if(Math.abs(x-sx)<9)continue;for(const s of[-1,1]){E.box(G,2,Hw+1,3,stP,x,0,s*(W/2+1.2));E.spire(G,.9,6,4,stD,x,Hw+1,s*(W/2+1.2))}
    E.ext(G,[[-5,0],[5,0],[0,9]],.8,stP,x+6.5,Hw-1,W/2+.4);E.plane(G,3,12,M('#3e4a5a'),x+6.5,8,W/2+.05)}
   // 南坡雙頭鷹圖案
   E.plane(G,14,10,M('#ffffff',{map:E.tex('steagle',64,64,(x,w,h)=>{x.fillStyle='#ead6a1';x.fillRect(0,0,w,h);x.fillStyle='#4a3a2e';x.beginPath();x.ellipse(32,36,9,14,0,0,7);x.fill();for(const s of[-1,1]){x.beginPath();x.moveTo(32,30);x.lineTo(32+s*30,18);x.lineTo(32+s*26,40);x.closePath();x.fill();x.beginPath();x.arc(32+s*7,14,5,0,7);x.fill()}x.fillStyle='#d2a23a';x.fillRect(26,4,12,6)})}),-22,Hw+16,9.4,0).rotation.x=-.475}
 }});
// ---------- 美泉宮 ----------
E.add({id:'v_schonbrunn',key:'美泉宮',city:'v',cat:'bldg',name:'美泉宮',nameEn:'Schönbrunn Palace',
 real:'哈布斯堡夏宮，巴洛克式，正面寬約 175 m，牆面是招牌的「美泉宮黃」，白色窗框，灰色屋頂上有雕像女兒牆。前方是大庭院（榮譽庭院），入口兩根方尖柱上站著金色老鷹；中央凸出部有雙向彎曲大階梯。後方是幾何花壇、海神噴泉，山丘頂上是白色凱旋廊柱 Gloriette。',
 views:[{az:.25,el:.22,d:260,t:[0,10,0]},[-2.7,.32],{az:.45,el:.06,d:90,t:[0,12,30]}],
 build(G,hi){const yel=M('#f2c35a',{map:E.facade('schb',{wall:'#f1c25a',win:'#5d6e7e',fr:'#f7f1e1',ww:.4,wh:.58,wy:.22,sill:'#f7f1e1',ped:'#f7f1e1'})}),yP=M('#f2c35a'),roof=M('#8b9393',{map:E.tiles('schr','#8d9595','#7d8585')}),wh=M('#f4eee0');
  if(hi){E.box(G,240,.3,330,M('#c8bfae'),0,0,-40);E.flat(G,[[-70,-26],[70,-26],[70,-150],[-70,-150]],M('#7fa462'),.32,.05)}
  // 主樓（沿 x）
  E.box(G,176,22,28,hi?yel:yP,0,0,-6,0,[5.6,5.5]);E.box(G,177,1.2,29,wh,0,22,-6);E.hip(G,176,28,6,roof,0,23.2,-6,0,[164,16]);
  // 中央凸出部：屋頂女兒牆、雙向大階梯
  E.box(G,40,24,8,hi?yel:yP,0,0,12,0,[5,6]);E.box(G,41,1.4,9,wh,0,24,12);
  if(hi){for(const s of[-1,1]){E.ext(G,[[0,0],[16,0],[16,1],[4,7],[0,7]],5,M('#ece4d1'),s*2,0,19,s>0?0:PI);E.box(G,16,.8,5.4,wh,s*12,6.6,19)}
   E.box(G,10,.6,6,wh,0,6.6,18.6);for(let i=0;i<10;i++)E.figure(G,-18+i*4,25.4,15.6,2,M('#f0ead8'))}
  // 兩側側翼（往前包出榮譽庭院）
  for(const s of[-1,1]){E.box(G,24,18,80,hi?yel:yP,s*76,0,46,0,[5.6,6]);E.box(G,24.6,1,80.6,wh,s*76,18,46);E.hip(G,24,80,5,roof,s*76,19,46,0,[10,68])}
  // 入口方尖柱＋金鷹、庭院地面
  for(const s of[-1,1]){E.box(G,2.8,2,2.8,wh,s*20,0,140);E.cone(G,1.4,14,4,M('#e7dccb'),s*20,2,140,PI/4);if(hi){const e=gold();E.box(G,.8,1.2,.6,e,s*20,16,140);for(const k of[-1,1])E.box(G,1.6,.6,.3,e,s*20+k*.9,16.8,140,k*.5)}}
  if(hi){E.box(G,130,.32,120,M('#ddd2bf'),0,0,80);E.cyl(G,6,6,1.6,20,M('#e4dccb'),-30,0,80);E.cyl(G,6,6,1.6,20,M('#e4dccb'),30,0,80);
   // 後方花壇、海神噴泉、Gloriette 小丘（縮近擺放）
   for(let i=0;i<6;i++){const z=-40-i*18;for(const s of[-1,1])E.box(G,40,.5,10,M('#6e955a'),s*28,.3,z)}
   E.cyl(G,14,14,1.4,24,M('#e4dccb'),0,0,-150);E.cyl(G,12.6,12.6,.2,24,M('#7fb3c8',{r:.2}),0,1.2,-150);E.box(G,16,8,4,M('#e9e2d1'),0,1,-160);for(let i=0;i<5;i++)E.figure(G,-6+i*3,9,-160,3,M('#e9e2d1'))}
  E.lathe(G,[[130,0],[112,4],[80,11],[46,16],[0,18]],hi?24:8,M('#6f9455'),0,0,-236);
  if(hi){const tr=M('#6b5a45'),lf=M('#4f7d43');for(let i=0;i<34;i++){const a=PI*.15+i/34*PI*1.7,r=56+(i*37%5)*12;const x=Math.cos(a)*r,z=-236+Math.sin(a)*r;if(z>-200&&Math.abs(x)<18)continue;E.tree(G,x,18*(1-r/130)*1.1,z,9+i%3*3,tr,lf,i)}}
  const gl=M('#f2eee4');E.ext(G,[[-30,0],[30,0],[30,10],[-30,10]],4,gl,0,18,-230,0,hi?E.arcade(60,10,11,4,8).holes:[]);E.box(G,62,1.6,5,gl,0,28,-230);E.box(G,14,4,5,gl,0,29.6,-230);if(hi)E.box(G,4,2,2,gold(),0,33.6,-230);
 }});
// ---------- 藝術史博物館 ----------
E.add({id:'v_khm',key:'藝術史博物館 KHM',city:'v',cat:'bldg',name:'藝術史博物館',nameEn:'Kunsthistorisches Museum',
 real:'1891 年開館的新文藝復興宮殿，砂岩米黃色，底層粗石砌、上層有雙柱與拱窗，屋頂女兒牆排滿雕像。中央是八角形鼓座撐起的綠銅大圓頂（約 60 m），頂端是雅典娜像，四周四座小圓頂；面對瑪麗亞‧特蕾莎廣場（女皇銅像與花園）。',
 views:[[.25,.15],[-.6,.25],{az:.2,el:.06,d:90,t:[0,22,20]}],
 build(G,hi){const f=M('#d8c7a2',{map:E.facade('khm',{wall:'#d9c8a3',win:'#55677a',fr:'#c6b28a',arch:1,ww:.36,wh:.55,sill:'#c6b28a',ped:'#c6b28a'})}),fP=M('#d9c8a3'),rus=M('#c9b893',{map:E.stone('khmr','#cbba95','#b7a681')}),cop=M('#6f9a85',{r:.55,m:.25}),roof=M('#868b86');
  if(hi)E.box(G,150,.3,130,M('#b9b2a3'),0,0,20);
  E.box(G,130,7,68,hi?rus:fP,0,0,-8,0,[4,1.4]);E.box(G,130,17,68,hi?f:fP,0,7,-8,0,[4.6,5.6]);E.box(G,131,1.6,69,M('#e2d4b4'),0,24,-8);E.hip(G,130,68,4,roof,0,25.6,-8,0,[118,56]);
  // 中央與兩端凸出部
  E.box(G,36,27,6,fP,0,0,28);E.box(G,37,1.8,7,M('#e2d4b4'),0,27,28);for(const s of[-1,1]){E.box(G,18,26,4,fP,s*56,0,27.5);E.box(G,18.6,1.6,4.6,M('#e2d4b4'),s*56,26,27.5)}
  if(hi){for(let i=0;i<8;i++)E.cyl(G,.6,.7,15,10,M('#e7dbbf'),-14+i*4,7.5,31.3);for(let i=0;i<24;i++)E.figure(G,-62+i*5.4,25.6,26.6,2.2,M('#cfc3a7'))}
  // 八角鼓座＋綠銅大圓頂＋雅典娜
  E.cyl(G,12,12,12,8,hi?M('#d9c8a3',{map:E.facade('khmd',{wall:'#d6c5a0',win:'#4f6178',arch:1,ww:.4,wh:.6})}):fP,0,25.6,-8);E.cyl(G,12.6,12.6,1.2,8,M('#e2d4b4'),0,37.6,-8);
  E.lathe(G,[[12.4,0],[11.6,5],[9.8,10],[7,14],[3.8,17],[2.2,18],[2.2,21],[1.2,22.6],[0,23]],8,cop,0,38.8,-8,PI/8);
  E.figure(G,0,61.6,-8,3.6,M('#5b6b5e',{r:.6,m:.3}));
  for(const [x,z] of[[-1,-1],[1,-1],[1,1],[-1,1]]){const px=x*14,pz=-8+z*14;E.cyl(G,2.2,2.2,6,8,fP,px,25.6,pz);E.dome(G,2.4,cop,px,31.6,pz,1.4,hi?10:6)}
  // 瑪麗亞‧特蕾莎廣場：女皇像與花園
  if(hi){E.box(G,90,.35,40,M('#7fa462'),0,0,56);E.box(G,10,6,10,M('#c9c1b0'),0,0,58);E.box(G,6,4,6,M('#c9c1b0'),0,6,58);E.figure(G,0,10,58,6,M('#5b6b5e',{r:.6,m:.3}),PI);for(const [x,z] of[[-30,48],[30,48],[-30,66],[30,66]])E.cone(G,2,6,8,M('#4f7a44'),x,0,z)}
 }});
// ---------- Café Central ----------
E.add({id:'v_central',key:'Café Central',city:'v',cat:'rest',name:'Café Central',nameEn:'Café Central (Palais Ferstel)',
 real:'Herrengasse／Strauchgasse 轉角的費斯特宮一樓，1876 年開業。灰米色砂岩、仿威尼斯與佛羅倫斯的歷史主義立面：一樓大拱窗、上層雙拱窗與石柱、深出挑的簷口。門上深綠底金字招牌；裡面是挑高拱頂、大理石柱與吊燈。',
 views:[[.55,.1],[-.35,.22],{az:.5,el:.04,d:24,t:[0,4,6]}],
 build(G,hi){const f=M('#d3c9b4',{map:E.facade('vcen',{wall:'#d2c8b3',win:'#556576',fr:'#bfb39a',arch:1,ww:.44,wh:.55,sill:'#bfb39a',mull:'rgba(210,200,180,.95)'})}),fP=M('#d3c9b4'),rus=M('#c3b9a4',{map:E.stone('vcr','#c5bba6','#b2a892')});
  if(hi)E.box(G,40,.3,34,M('#aaa396'),0,0,0);
  E.box(G,26,7,22,hi?rus:fP,0,0,0);E.box(G,26,15,22,f,0,7,0,0,[4.2,3.8]);E.box(G,27.4,1.4,23.4,M('#c7bca4'),0,22,0);E.hip(G,26,22,4,M('#7c8288'),0,23.4,0);
  const gl=M('#6f8597',{r:.2,m:.3,op:.75});
  if(hi){for(let i=0;i<5;i++){E.ext(G,E.arch(-1.6,3.2,3.6,8),.2,gl,-9.6+i*4.8,.6,11.05);E.ext(G,E.arch(-1.9,3.8,3.6,8),.15,M('#b9ae96'),-9.6+i*4.8,.4,11)}for(let i=0;i<4;i++)E.ext(G,E.arch(-1.6,3.2,3.6,8),.2,gl,13.05,.6,-7.2+i*4.8,PI/2)
   // 透過窗看到的拱頂、石柱、吊燈
   E.box(G,24,.3,20,M('#e6d9bd'),0,6.6,0);for(const x of[-6,0,6]){E.cyl(G,.4,.4,6.6,10,M('#c9b594'),x,0,2);E.sphere(G,.5,M('#fff2d6',{em:'#5a4a2a'}),x,5.6,6,8)}}
  else{E.plane(G,24,4.2,gl,0,2.7,11.02);E.plane(G,20,4.2,gl,13.02,2.7,0,PI/2)}
  E.plane(G,8,2,M('#ffffff',{map:E.signTex('vcen','CAFÉ CENTRAL','#2f4a3c','#e5c770',256,64,'bold 30px serif')}),0,5.6,11.1);
 }});
// ---------- Figlmüller ----------
E.add({id:'v_figl',key:'Figlmüller Wollzeile',city:'v',cat:'rest',name:'Figlmüller',nameEn:'Figlmüller (Wollzeile 5)',
 real:'1905 年創立的炸豬排老店，本店在 Wollzeile 5 的老房子裡，入口在通往 Bäckerstraße 的拱形穿堂內。米白灰泥立面、一樓深綠色木造店面，掛著鐵架吊牌「Figlmüller」；店裡是木牆板的小廳。',
 views:[[.25,.1],[-.5,.22],{az:.2,el:.04,d:20,t:[0,4,5]}],
 build(G,hi){const f=M('#e8e0cd',{map:E.facade('vfig',{wall:'#e8dfcc',win:'#55667a',fr:'#f6f1e6',ww:.4,wh:.55,sill:'#d6ccb6'})}),fP=M('#e8e0cd'),grn=M('#2f5a46'),wood=M('#6b4630');
  if(hi)E.box(G,30,.3,22,M('#a69f92'),0,0,2);
  E.box(G,16,5,12,M('#e0d6c1'),0,0,-2);E.box(G,16,15,12,f,0,5,-2,0,[4,3.8]);E.box(G,16.6,.8,12.6,M('#d6ccb6'),0,20,-2);E.gable(G,16,12.4,4.6,M('#8b5a46',{map:E.tiles('vfr','#9a5c44','#87503b')}),0,20.8,-2);
  // 一樓：拱形穿堂＋深綠木店面
  if(hi){E.ext(G,E.arch(-2,4,3.2,8),.4,M('#4b4038'),-3.5,0,4.05);E.box(G,7,4.4,.4,grn,3.6,0,4.1);E.plane(G,5.6,2.6,M('#6f8597',{r:.2,m:.3,op:.8}),3.6,1.3,4.32);E.box(G,7.2,.6,.6,grn,3.6,4.2,4.2)}
  else E.plane(G,12,4.4,grn,0,2.2,4.02);
  // 鐵架吊牌
  E.box(G,1.8,.08,.08,M('#2f2f2f'),-6.6,4.8,4.9);E.plane(G,1.6,1.6,M('#ffffff',{map:E.signTex('vfig','Figlmüller','#2f5a46','#f1e3b5',256,64,'italic bold 40px serif'),ds:true}),-6.6,3.9,4.9,PI/2);
  E.plane(G,6,1.1,M('#ffffff',{map:E.signTex('vfig2','FIGLMÜLLER','#e8e0cd','#2f5a46',256,64,'bold 34px serif')}),3.6,5.6,4.08);
  if(hi){for(let i=0;i<2;i++){E.box(G,1.2,.75,1.2,wood,1+i*3,0,6.6);for(const s of[-1,1])E.box(G,.5,.45,.5,wood,1+i*3+s*1,0,6.6)}E.figure(G,-1,0,7,1.75,M('#5a6575'))}
 }});
// ---------- Café Sacher ----------
E.add({id:'v_sacher',key:'Café Sacher',city:'v',cat:'rest',name:'Café Sacher',nameEn:'Café Sacher (Hotel Sacher)',
 real:'國家歌劇院後方的薩赫飯店一樓，Philharmonikerstraße 轉角。米白色歷史主義立面、小鐵陽台，屋頂插著奧地利紅白紅國旗；一樓是酒紅色遮陽篷，篷上金色手寫體「Café Sacher」；裡面紅絲絨牆面與水晶吊燈，招牌是薩赫蛋糕。',
 views:[[.45,.1],[-.4,.22],{az:.45,el:.04,d:26,t:[0,4,6]}],
 build(G,hi){const f=M('#eee4cf',{map:E.facade('vsac',{wall:'#eee4cf',win:'#5a6a7c',fr:'#d9ccaf',ww:.4,wh:.56,sill:'#d9ccaf',ped:'#d9ccaf'})}),fP=M('#eee4cf'),red=M('#8e2230',{ds:true});
  if(hi)E.box(G,40,.3,34,M('#aaa396'),0,0,0);
  E.box(G,28,6,22,M('#e6dbc3'),0,0,0);E.box(G,28,17,22,f,0,6,0,0,[3.8,4.2]);E.box(G,28.6,1,22.6,M('#d9ccaf'),0,23,0);E.hip(G,28,22,4,M('#6f7780'),0,24,0);
  // 酒紅遮陽篷（兩面）＋金字
  const aw=put(G,new THREE.PlaneGeometry(26,2.4),red,0,4.7,12.1);aw.rotation.x=-.55;const aw2=put(G,new THREE.PlaneGeometry(20,2.4),red,15.1,4.7,0,PI/2);aw2.rotation.x=-.55;
  E.plane(G,9,1.6,M('#ffffff',{map:E.signTex('vsac','Café Sacher','#8e2230','#e7c46a',256,64,'italic bold 42px serif')}),0,4.2,13.15);
  E.plane(G,12,1.4,M('#ffffff',{map:E.signTex('vsach','HOTEL SACHER','#eee4cf','#b48a3a',256,64,'bold 34px serif')}),0,21,11.05);
  if(hi){E.plane(G,24,3.2,M('#7a2a2f',{map:E.tex('vsacin',64,32,(x,w,h)=>{x.fillStyle='#7a2a2f';x.fillRect(0,0,w,h);x.fillStyle='#e9d9a8';for(let i=0;i<4;i++)x.fillRect(6+i*16,4,8,6);x.fillStyle='#b5784e';x.fillRect(0,24,w,8)})}),0,1.9,11.04);
   for(let i=0;i<6;i++)E.box(G,2.2,.25,.8,M('#3a3a3a'),-11+i*4.4,9.5+(i%2)*6,11.4);
   for(const x of[-8,0,8]){E.cyl(G,.06,.06,4,4,M('#cfcfcf'),x,24,4);E.plane(G,2.4,1.6,M('#ffffff',{map:E.tex('atflag',32,16,(c,w,h)=>{c.fillStyle='#c8202f';c.fillRect(0,0,w,h);c.fillStyle='#ffffff';c.fillRect(0,5,w,6)}),ds:true}),x+1.2,27,4)}}
  else E.plane(G,24,3.2,M('#7a2a2f'),0,1.9,11.04);
 }});
})();
