// 布拉格（照實景重畫）：照實景照片與實際尺寸（公尺）
(function(){const E=EU,M=E.M,PI=Math.PI,sin=Math.sin,cos=Math.cos;
// ---------- 跳舞的房子 ----------
E.add({id:'p_dancing',key:'跳舞的房子',city:'p',cat:'spot',name:'跳舞的房子',nameEn:'Dancing House',
 real:'1996 年 Gehry 與 Milunić 設計。照片重點：左邊「琴吉」是收腰、往左傾的玻璃塔，玻璃裙襬往下大幅外撐，整圈直向鋼肋，底下是一排往外斜的扁混凝土柱；右邊「佛雷」是上寬下窄的灰白圓塔，凸出的灰框窗錯落排列，牆面有流動的波浪刻線，頂上是一團金屬網「美杜莎」；兩塔之間有白色小陽台。沿河主立面的窗戶一高一低、波浪線連過去。',
 views:[{az:-.3,el:.1,d:74,t:[-1,13,0]},[.7,.22],{az:-.45,el:.04,d:50,t:[-2,14,2]},[-2.5,.3]],
 build(G,hi){const wallC='#c4bfb4',conc=M('#bdb8ad',{r:.9}),fr=M('#929b9d',{r:.6,m:.1}),gd=M('#33404a',{r:.18,m:.3}),steel=M('#8b9695',{r:.45,m:.35});
  E.pave(G,40,26,.3,E.cobble('#a39d94'),4,0);
  const H=25.4;
  // 波浪刻線＋窗的立面貼圖（一張 = 2 個開間 × 7 層，窗戶高低錯開）
  const wv=(f,W)=>{for(let k=0;k<13;k++){const p=[];for(let i=0;i<=16;i++)p.push([W*i/16,2.6+k*1.85+sin(i/16*PI*2+k*1.15)*.42+sin(i/16*PI*4+k)*.12]);f.line(p.map(q=>[q[0]+.02,q[1]-.05]),'rgba(255,252,244,.45)',.05);f.line(p,'rgba(70,62,54,.42)',.055)}};
  const gf=(f,W)=>{f.R(0,0,W,3.2,'#39434a');for(let i=0;i<4;i++){f.R(W*i/4+.1,.3,W/4-.2,2.5,i%2?'#5d707b':'#4d5f6a');f.R(W*i/4+.1,2.9,W/4-.2,.12,'#aab0b0')}f.fade(2.4,.8,0,.5);f.band(3.2,.35,'#c9c4b9')};
  const main=E.fac('dh_main',4.6,H,18,(f,W)=>{f.wall(wallC);wv(f,W);gf(f,W);for(let k=0;k<7;k++)for(let i=0;i<2;i++){const y=4.25+k*3.02+(i?.5:-.1)+(k%2?.12:0);f.R(W*(.25+i*.5)-.85+.1,y-.32,1.75,2.2,'rgba(40,34,30,.32)');f.win(W*(.25+i*.5),y,1.35,1.85,{fw:.2,fr:'#8b9497',m:'#aeb5b6',g:[2,2],sill:0})}});
  // 主樓：沿河 18 m，正面略呈波浪
  E.bx(G,20,H,12.4,main,15.2,.3,-1.2,0,4.6);E.cor(G,20,12.4,H+.3,.35,.5,conc,15.2,-1.2);E.bx(G,18,2.2,10,M('#8f979a',{r:.6}),15.2,H+.8,-1.6);
  if(hi)for(let k=0;k<7;k++)for(let i=0;i<8;i++){const x=5.2+1.25+i*2.5,xx=15.2-10+(i+.5)*2.5,y=4.55+k*3.02+(i%2?.5:-.1)+(k%2?.12:0);// 凸出的窗框盒，上緣微微外傾
   for(const [zz,ry,px] of [[5.0,0,xx]]){const g=new THREE.Group();E.box(g,1.72,.16,.3,fr,0,1.92,0);E.box(g,1.72,.16,.3,fr,0,-.16,0);E.box(g,.16,2.1,.3,fr,-.78,-.05,0);E.box(g,.16,2.1,.3,fr,.78,-.05,0);g.position.set(px,y,zz+.2);g.rotation.x=(k+i)%3===0?.05:-.03;G.add(g)}}
  // 佛雷：圓塔，上寬下窄，頂部圓肩
  const fx=2.7,fz=2.5,rF=v=>v<.12?4.2:4.2+1.35*Math.pow((v-.12)/.88,.8)-(v>.96?(v-.96)*16:0);
  const fred=E.fac('dh_fred',5.2,H,20,(f,W)=>{f.wall(wallC);wv(f,W);if(!hi)for(let k=0;k<7;k++)for(let i=0;i<2;i++)f.win(W*(.25+i*.5),4.3+k*3.02+(i?.45:0),1.4,1.8,{fw:.2,fr:'#8b9497',sill:0});gf(f,W)});
  E.surf(G,hi?40:14,hi?20:4,(u,v)=>{const a=u*PI*2,r=rF(v);return [fx+cos(a)*r,.3+v*H,fz+sin(a)*r]},fred,hi?6:6,1);
  E.cyl(G,rF(1),rF(1),.05,hi?40:14,conc,fx,H+.27,fz);
  if(hi){for(let k=0;k<7;k++)for(let i=0;i<6;i++){const a=-1.25+i*.44+(k%2?.2:0),v=(4.2+k*3.02+(i%2?.45:0))/H,r=rF(v+.04),y=.3+v*H,g=new THREE.Group();// 方盒窗：灰框、深色玻璃，略帶歪斜
    E.box(g,1.5,1.95,.42,fr,0,0,0);E.box(g,1.14,1.6,.06,gd,0,.18,.22);E.box(g,.07,1.6,.08,fr,0,.18,.24);E.box(g,1.14,.07,.08,fr,0,1.12,.24);g.position.set(fx+sin(a)*(r+.02),y,fz+cos(a)*(r+.02));g.rotation.order='YXZ';g.rotation.set(-.04,a,((k*3+i*5)%5-2)*.03);G.add(g)}
   for(const a of [-.75,-.2,.4])E.lathe(G,[[.55,0],[.42,1.2],[.42,3.6]],10,conc,fx+sin(a)*4.6,.3,fz+cos(a)*4.6)}
  // 美杜莎：金屬網球（扁帶扭成一團，帶頭翹出）
  const med=M('#9aa3a5',{r:.45,m:.3});
  if(hi){const Rm=3.5,cy=H+.7;for(let i=0;i<22;i++){const a0=i/22*PI*2,tw=(i%2?1:-1)*(1.1+(i%5)*.22),p=[];for(let k=0;k<=9;k++){const t=k/9,el=-.12+t*1.75,a=a0+tw*t,r=Rm*(1+.05*sin(i*2.1+k));p.push([fx+cos(a)*cos(el)*r,cy+sin(el)*r*1.12,fz+sin(a)*cos(el)*r])}E.tube(G,p,.075,med,4)}
   for(let i=0;i<13;i++){const a=i*2.4,el=.35+(i%4)*.26,p=[];for(let k=0;k<=4;k++){const t=k/4,r=Rm*(1+t*.36);p.push([fx+cos(a+t*.35)*cos(el)*r,cy+sin(el+t*.16)*r*1.1,fz+sin(a+t*.35)*cos(el)*r])}E.tube(G,p,.085,med,4)}
   E.sphere(G,2.7,M('#838e92',{r:.55,m:.2}),fx,cy-.2,fz,16)}
  else E.sphere(G,3.1,med,fx,H+.9,fz,8);
  // 琴吉：收腰、傾斜的玻璃塔；裙襬往前外撐
  const cx=y=>-5.2-1.5*Math.pow(y/H,1.6)+(y<12?-.6*(1-y/12):0),cz=y=>2.4+(y<13?1.5*Math.pow(1-y/13,1.5):0);
  const rG=y=>y<15?2.6+3.9*Math.pow(1-(y-4)/11,1.6):2.6+1.05*Math.pow((y-15)/11.6,1.2),y0=4.3,y1=26.6;
  const glT=E.fac('dh_glass',2.4,y1-y0,16,(f,W,Hh)=>{const c=f.c,g=c.createLinearGradient(0,0,0,Hh);g.addColorStop(0,'#b9cccb');g.addColorStop(.45,'#93aaab');g.addColorStop(1,'#a9bcb9');c.fillStyle=g;c.fillRect(0,0,W,Hh);for(let k=0;k<7;k++)f.R(0,k*3.1+.6,W,.55,'rgba(44,58,64,.42)');for(let i=0;i<2;i++)for(let k=0;k<15;k++){const v=f.r();f.R(i*W/2,k*Hh/15,W/2,Hh/15,v>.6?`rgba(232,244,244,${(v-.6)*.7})`:`rgba(38,56,62,${(.6-v)*.38})`)}for(let k=0;k<=15;k++)f.R(0,k*Hh/15-.035,W,.075,'#c4cfcd');f.R(W/2-.03,0,.06,Hh,'#b9c5c3');f.R(0,0,.05,Hh,'#c9d3d1')},{r:.2,m:.18});
  const gp=(u,v)=>{const y=y0+v*(y1-y0),a=u*PI*2,r=rG(y),dip=v<.02?-.5*cos(a+2.4):0;return [cx(y)+cos(a)*r,.3+y+dip,cz(y)+sin(a)*r*.92]};
  E.surf(G,hi?36:12,hi?22:7,gp,glT,9,1);
  E.surf(G,hi?24:8,hi?12:3,(u,v)=>{const y=y0+v*(y1-y0-1),a=u*PI*2,r=rG(y)*.55;return [cx(y)+cos(a)*r+.8,.3+y,cz(y)+sin(a)*r]},conc,1,1);
  E.cyl(G,rG(y1)*.98,rG(y1)*.98,.2,hi?28:10,M('#a9b5b4'),cx(y1),y1+.05,cz(y1)).scale.z=.92;
  if(hi){for(let i=0;i<30;i++){const p=[];for(let k=0;k<=12;k++){const v=k/12,q=gp(i/30,v),y=y0+v*(y1-y0),n=[q[0]-cx(y),q[2]-cz(y)],l=Math.hypot(...n);p.push([q[0]+n[0]/l*.16,q[1]+(k===12?.55:0),q[2]+n[1]/l*.16])}E.tube(G,p,.055,steel,3)}
   for(const y of [7,10.2,13.4,16.4,19.5,22.6,25.6]){const p=[];for(let i=0;i<=30;i++){const q=gp(i/30,(y-y0)/(y1-y0)),n=[q[0]-cx(y),q[2]-cz(y)],l=Math.hypot(...n);p.push([q[0]+n[0]/l*.1,q[1],q[2]+n[1]/l*.1])}E.tube(G,p,.05,steel,3)}}
  // 斜混凝土柱（扁柱，由地面往內收到玻璃裙）
  const nl=hi?11:6;for(let i=0;i<nl;i++){const a=PI*.02+i/(nl-1)*PI*1.06,y=hi?8.4:4.6,r1=rG(4.3)+1.15,r2=rG(y)*.8;const A=[cx(0)+cos(a)*r1*1.05,.3,cz(0)+sin(a)*r1],B=[cx(y)+cos(a)*r2,y,cz(y)+sin(a)*r2*.92];const d=[B[0]-A[0],B[1]-A[1],B[2]-A[2]],L=Math.hypot(...d),m=E.put(G,new THREE.BoxGeometry(.34,L,.72),conc,(A[0]+B[0])/2,(A[1]+B[1])/2,(A[2]+B[2])/2);m.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),new THREE.Vector3(...d).normalize());m.rotateY(-a)}
  // 底層玻璃門廳、兩塔之間的白色陽台與斜撐
  E.cyl(G,3.6,3.6,4.2,hi?20:8,M('#50626c',{r:.25,m:.2}),-4.8,.3,1.2);
  if(hi){E.box(G,3.6,.55,2.6,M('#dcd8ce'),-.9,17.1,4.7);E.box(G,3.6,.9,.12,M('#e3dfd6'),-.9,17.65,5.95);E.tube(G,[[-.6,17.1,5],[-1.6,14.4,4.6],[-3.2,11.4,4.4]],.22,conc,6);E.box(G,2.2,.7,.1,M('#eceae2'),fx-.4,3.2,fz+4.35)}
  else E.box(G,3.4,1.2,2.2,M('#dcd8ce'),-.9,17.1,4.4);
 }});
const slateB=()=>E.rf('slate','#3d434d'),blk=()=>E.rf('slate','#363b43');
// ---------- 舊城廣場與天文鐘 ----------
const dial=()=>E.tex('orloj2',512,256,(x)=>{const c=x;const ring=(cx,cy,r,col)=>{c.fillStyle=col;c.beginPath();c.arc(cx,cy,r,0,7);c.fill()};
 // 天文盤：黑底金字外圈、藍天、紅橙晨昏、下方黑夜圓、偏心黃道環、日月指針
 {const X=128,Y=128,R=124;ring(X,Y,R,'#6d5a34');ring(X,Y,R*.97,'#24262c');c.fillStyle='#d9b24c';c.font='bold 17px serif';c.textAlign='center';c.textBaseline='middle';for(let i=0;i<24;i++){const a=i/24*PI*2-PI/2;c.save();c.translate(X+cos(a)*R*.885,Y+sin(a)*R*.885);c.rotate(a+PI/2);c.fillText('ⅠⅡⅢⅣⅤⅥⅦⅧⅨⅩⅪⅫ'[i%12],0,0);c.restore()}
  c.strokeStyle='#caa246';c.lineWidth=3;c.beginPath();c.arc(X,Y,R*.79,0,7);c.stroke();ring(X,Y,R*.77,'#5d8fb8');c.save();c.beginPath();c.arc(X,Y,R*.77,0,7);c.clip();ring(X,Y+R*.52,R*.66,'#b4593a');ring(X,Y+R*.62,R*.5,'#1f2126');c.restore();
  c.strokeStyle='#e2c469';c.lineWidth=1.6;for(let i=0;i<12;i++){const a=PI*.95+i/11*PI*1.1;c.beginPath();c.moveTo(X+cos(a)*R*.24,Y+sin(a)*R*.2);c.quadraticCurveTo(X+cos(a+.2)*R*.5,Y+sin(a+.2)*R*.5,X+cos(a)*R*.77,Y+sin(a)*R*.77);c.stroke()}
  ring(X,Y,R*.21,'#4a7ba6');ring(X,Y,R*.1,'#6d8a4c');c.strokeStyle='#c79b3d';c.lineWidth=12;c.beginPath();c.arc(X+14,Y-22,R*.45,0,7);c.stroke();c.strokeStyle='#3a3220';c.lineWidth=1.2;for(let i=0;i<24;i++){const a=i/24*PI*2;c.beginPath();c.moveTo(X+14+cos(a)*R*.4,Y-22+sin(a)*R*.4);c.lineTo(X+14+cos(a)*R*.5,Y-22+sin(a)*R*.5);c.stroke()}
  c.strokeStyle='#e8cb70';c.lineWidth=5;c.beginPath();c.moveTo(X-R*.3,Y+R*.18);c.lineTo(X+R*.82,Y-R*.5);c.stroke();ring(X+R*.5,Y-R*.305,10,'#f0cf62');c.lineWidth=3;c.beginPath();c.moveTo(X,Y);c.lineTo(X-R*.5,Y-R*.42);c.stroke();ring(X-R*.42,Y-R*.35,7,'#d8dade')}
 // 日曆盤：金底、12 月份大圓畫、12 星座小圓、中央城徽
 {const X=384,Y=128,R=124;ring(X,Y,R,'#6d5a34');ring(X,Y,R*.97,'#d8c491');c.strokeStyle='#5c4a2a';c.lineWidth=.8;for(let i=0;i<120;i++){const a=i/120*PI*2;c.beginPath();c.moveTo(X+cos(a)*R*.86,Y+sin(a)*R*.86);c.lineTo(X+cos(a)*R*.96,Y+sin(a)*R*.96);c.stroke()}ring(X,Y,R*.84,'#c49a3e');for(let i=0;i<12;i++){const a=i/12*PI*2;ring(X+cos(a)*R*.62,Y+sin(a)*R*.62,R*.155,'#7a5b26');ring(X+cos(a)*R*.62,Y+sin(a)*R*.62,R*.135,['#7f94a0','#a3835a','#7d8f64','#a8785a'][i%4]);c.fillStyle='rgba(60,40,24,.6)';c.fillRect(X+cos(a)*R*.62-4,Y+sin(a)*R*.62-5,5,12);c.fillStyle='rgba(240,226,190,.6)';c.fillRect(X+cos(a)*R*.62+2,Y+sin(a)*R*.62-2,5,8);ring(X+cos(a+.26)*R*.375,Y+sin(a+.26)*R*.375,R*.075,'#8c6a2c')}ring(X,Y,R*.26,'#7a5b26');ring(X,Y,R*.23,'#a4402f');c.fillStyle='#e6e0d0';c.fillRect(X-15,Y-6,30,18);c.fillRect(X-13,Y-18,7,14);c.fillRect(X+6,Y-18,7,14);c.fillRect(X-3,Y-14,6,10)}});
E.add({id:'p_orloj',key:'舊城廣場與天文鐘',city:'p',cat:'spot',name:'舊城廣場與天文鐘',nameEn:'Old Town Square · Astronomical Clock',
 real:'照片重點：舊市政廳塔是粗石砌方塔（高 69.5 m），接近塔頂四面各有黑底鐘面，上面是拱廊迴廊、四支細角樓，屋頂是黑色石板的陡峭「楔形」，脊上有金球。天文鐘不在塔身上，而在塔前較低的石砌樓：上面是銅綠簷，往下依序是拱形石罩、兩扇藍色使徒小窗、藍紅黑金的天文盤、金色日曆盤，兩側石雕與人像。東邊是提恩教堂的黑色雙塔（每塔八支小尖塔、金球），前面被拱廊老屋擋住下半；廣場上有青銅的胡斯紀念碑。',
 views:[{az:.12,el:.05,d:38,t:[0,10,6]},[.55,.2],{az:.3,el:.12,d:200,t:[8,34,-14]},[-2.6,.35]],
 build(G,hi){const stw=E.fac('ol_tw',10,46,hi?10:6,(f,W,H)=>{f.wall('#a8906c',1.4);f.ashlar(0,H,.55,1.1,.16,.2);for(const y of [15,31])f.band(y,.5,'#b39c78');f.win(5,20,.9,3.4,{a:2,fr:'#b9a27e',g:[2,2]});f.win(5,26,.7,2.4,{a:2,fr:'#b9a27e'});f.R(1.7,35.2,6.6,6.6,'#c9b894');f.circ(5,38.5,2.9,'#b98f3c');f.circ(5,38.5,2.7,'#23262b');for(let i=0;i<12;i++){const a=i/12*PI*2;f.circ(5+cos(a)*2.2,38.5+sin(a)*2.2,.22,'#d9b659')}f.line([[5,38.5],[6.2,39.6]],'#d9b659',.2);f.line([[5,38.5],[4.4,40.4]],'#d9b659',.16);f.fade(H-1.5,1.5,.4,0)}),st=E.st('#a8906c',{b:.6}),stL=M('#b7a27e',{r:.9}),dk=M('#6f6452',{r:.9}),g=E.gold(),rfB=blk(),cop=E.rf('copper','#6f9a88');
  E.pave(G,70,62,.3,E.cobble('#9f978a'),0,-10);
  // 塔身、簷口、拱廊迴廊、角樓、楔形屋頂
  E.bx(G,10,46,10,stw,0,0,0);E.cor(G,10,10,46,.9,1.1,stL);
  E.bx(G,10.4,3.6,10.4,E.fac('ol_gal',2.6,3.6,28,(f,W)=>{f.wall('#b09a76');f.win(W/2,.9,1.3,2.1,{a:2,fr:'#c4b08a',gl:['#2a2f35','#3d454d'],m:'#8a7b60',g:[2,1]});f.band(3.3,.3)}),0,47.1,0,0,2.6);
  if(hi)E.cren(G,10.8,10.8,50.7,.8,stL,0,0,1.7);
  E.wedge(G,hi,0,50.7,0,9.6,9.6,13.5,5.2,1.2,rfB,{dorm:[[.18,2],[.55,1]]});for(const [a,b] of [[-1,-1],[1,-1],[1,1],[-1,1]])E.turret(G,hi,a*5.2,48,b*5.2,.95,4,6.6,stL,rfB);
  // 塔前石樓（天文鐘所在）
  const z0=9.2;E.bk(G,8.6,17,4.4,st,0,0,7);E.roofH(G,9.4,5.2,2.6,cop,0,17,7,0,[5,.4],3);E.cor(G,8.6,4.4,16.4,.5,.6,cop,0,7);
  E.box(G,5.6,13.6,.5,dk,0,1.6,z0+.1);
  const dm=M('#ffffff',{map:dial(),r:.55});for(const [y,o,R] of [[9.3,0,1.95],[4.95,.5,1.7]]){if(hi)E.put(G,new THREE.TorusGeometry(R+.12,.2,8,40),M('#8d7c5e',{r:.8}),0,y,z0+.42);E.disc(G,R,dm,0,y,z0+.44,0,hi?40:14,[o,0,.5,1])}
  if(hi){// 石雕框、使徒窗、拱形石罩、金公雞、兩側人像
   const cv=M('#80735c',{r:.9});for(const y of [2.6,7.1,11.6])E.cor(G,5.8,.6,y,.22,.4,cv,0,z0+.1);for(const s of[-1,1]){E.box(G,.5,13.6,.7,cv,s*2.75,1.6,z0+.2);E.pinn(G,s*2.75,15.2,z0+.2,.42,2.6,cv,null,6);for(const y of [2.95,7.45]){E.box(G,.7,.3,.7,cv,s*2.3,y-.35,z0+.55);E.statue(G,s*2.3,y,z0+.62,1.35,M(['#8b6b46','#5d5a52','#7c4a3a','#6d7360'][(y>5?2:0)+(s>0?1:0)],{r:.85}),0,{s})}
     E.box(G,.95,1.25,.2,M('#3f6a92',{r:.5}),s*.75,12.15,z0+.35);E.box(G,1.15,1.45,.1,g,s*.75,12.05,z0+.34)}
   E.ext(G,[...Array.from({length:13},(_,i)=>{const a=PI-i/12*PI;return [cos(a)*2.9,sin(a)*2.5]}),...Array.from({length:13},(_,i)=>{const a=i/12*PI;return [cos(a)*2.45,sin(a)*2.05]})],1.1,cv,0,13.4,z0+.45);E.sphere(G,.28,g,0,14.3,z0+.6,8);for(let i=0;i<5;i++)E.pinn(G,-1.6+i*.8,15.9-Math.abs(i-2)*.35,z0+.6,.14,1.1,cv,null,4);
   E.ext(G,E.arch(-1.1,2.2,3,8),.3,M('#5a3f2c'),-6.4,.3,6.32);for(let i=0;i<7;i++)E.statue(G,-3+i*1.7+(i%3)*.4,.3,15+(i%4)*1.6,1.7,M(['#56606c','#7a4f45','#4f5f4c','#6d6456'][i%4]),i*1.3)}
  // 舊市政廳西側街屋：哥德大門樓（奶黃）、紅屋頂
  const th=[['#cdae78','#e2d2a8',12.6,17.5],['#c6927c','#e6d3b8',9.6,16],['#bdb29a','#ddd4bd',9,18]];let hx=-5;th.forEach(([w,fr,L,H],i)=>{const m=E.town('ol_h'+i,{W:3.15,H,wall:w,fr,g:4.6,gk:i==1?'arch':'rust',fl:[4.2,3.8,H-12.6-.01],w:[{ped:i?'tri':'flat',h:.6,w:.4},{h:.56,w:.38},{h:.5,w:.36}],m:'#efe9da'});hx-=L;E.bx(G,L,H,12,m,hx+L/2,0,-.6-i*.3,0,3.15);E.cor(G,L,12,H,.45,.6,M(fr),hx+L/2,-.6-i*.3);E.roofG(G,L,12.6,6.4,E.rf('clay'),hx+L/2,H+.5,-.6-i*.3,0,3.2,M(w));if(hi)for(let k=0;k<2;k++){E.box(G,1.3,1.5,2,M(w),hx+L*(.3+k*.4),H+1.9,3.6-i*.3);E.roofG(G,2.2,1.6,.9,E.rf('clay'),hx+L*(.3+k*.4),H+3.4,3.6-i*.3,PI/2,3)}});
  // 提恩教堂
  const tz=-38,tx=24,ty=E.fac('ty_t',9,50,hi?10:6,(f,W,H)=>{f.wall('#8c7d68',1.5);f.ashlar(0,H,.6,1.3,.18,.2);for(const y of [16,30,42])f.band(y,.5,'#9b8c76');for(const x of [.6,8.4])f.R(x-.6,0,1.2,H,'rgba(48,40,32,.28)');f.win(4.5,31.5,2.4,8.6,{a:2,fr:'#a4957e',g:[2,3],gl:['#23282e','#39424b']});f.win(4.5,43.2,1.5,3.4,{a:2,fr:'#a4957e',gl:['#23282e','#39424b']});f.win(4.5,18,1.5,6,{a:2,fr:'#a4957e'})}),tp=M('#8c7d68',{r:.9});
  for(const s of[-1,1]){const w=s>0?9.6:9,X=tx+s*9.4;E.bx(G,w,50,w,ty,X,0,tz);if(hi)E.cren(G,w+.4,w+.4,50,.9,tp,X,tz,1.8);E.cone(G,w*.56,30,hi?8:5,rfB,X,50,tz,PI/8);if(hi){E.sphere(G,.6,g,X,80.6,tz,8);E.cone(G,.16,2.6,4,g,X,81,tz)}
   for(const [a,b] of [[-1,-1],[1,-1],[1,1],[-1,1]]){E.turret(G,hi,X+a*w*.47,50,tz+b*w*.47,1.15,1.2,10.5,tp,rfB);if(hi){E.cyl(G,.62,.62,2.2,8,rfB,X+a*2.5,61,tz+b*2.5);E.cone(G,.74,7,8,rfB,X+a*2.5,63.2,tz+b*2.5);E.sphere(G,.2,g,X+a*2.5,70.4,tz+b*2.5,6)}}}
  // 中間階梯山牆＋金色聖母
  E.bk(G,9.8,36,5,E.st('#85765f',{b:.7}),tx,0,tz+.8);E.ext(G,[[-5,0],[5,0],[5,2.4],[3.4,4],[3.4,6],[2,8.6],[2,10.4],[0,14.4],[-2,10.4],[-2,8.6],[-3.4,6],[-3.4,4],[-5,2.4]],2.4,tp,tx,36,tz+1.6);
  if(hi){E.disc(G,1.5,M('#c89c3c',{r:.4,m:.4}),tx,43,tz+2.86,0,20);E.statue(G,tx,41.7,tz+3.1,2.5,g,0);for(const [a,h] of [[-5,38.4],[5,38.4],[-3.4,42],[3.4,42],[-2,46.4],[2,46.4],[0,50.4]])E.pinn(G,tx+a,h,tz+1.6,.4,3,tp,g,6);E.plane(G,3,9,M('#2c3239'),tx,28,tz+3.32)}
  E.bk(G,24,30,44,E.st('#85765f',{b:.7}),tx,0,tz-25);E.roofG(G,44,24.6,17,rfB,tx,30,tz-25,PI/2,4,tp);
  // 教堂前的拱廊老屋（提恩學校：兩個階梯式弧形山牆）
  [['#d8c79f',-8,0],['#cfc5ac',0,1],['#c9a88a',8,0]].forEach(([c,o,k],i)=>{const fr=E.shade(c,.3);E.bx(G,8,16.5,11,E.town('ty_h'+i,{W:2.66,H:16.5,wall:c,fr,g:4.8,gk:'arch',gw:.74,ggl:['#1f2226','#3a3a38'],gm:'#3a3a38',fl:[4.2,3.8,3.68],w:[{ped:k?'seg':'tri',w:.42,h:.58},{w:.4,h:.54}]}),tx+o,0,tz+13,0,2.66);
   E.roofG(G,11,8.4,7,E.rf('clay'),tx+o,16.5,tz+13,PI/2,3.2,M(c));if(hi)E.ext(G,[[-4,0],[4,0],[4,1.4],[2.9,1.8],[2.9,3.8],[1.7,4.4],[1.7,6],[0,7.6],[-1.7,6],[-1.7,4.4],[-2.9,3.8],[-2.9,1.8],[-4,1.4]],.5,M(fr),tx+o,16.6,tz+18.6)});
  // 胡斯紀念碑：橢圓石階、岩座、站立的胡斯與群像
  const hz=-6,hxx=15,br=M('#5a6a5c',{r:.6,m:.25});for(let i=0;i<(hi?3:1);i++){const c=E.cyl(G,6.6-i*.9,6.8-i*.9,.5,hi?28:8,M('#8f8c84',{r:.95}),hxx,.3+i*.5,hz);c.scale.z=.62}
  if(hi){const rk=E.put(G,new THREE.IcosahedronGeometry(2.6,1),br,hxx,2,hz);rk.scale.set(1.7,.62,.75);E.statue(G,hxx,3.2,hz,4.4,br,0);for(let i=0;i<11;i++){const a=i/10*PI*1.5-PI*.25,r=3.5+(i%3)*.5;E.statue(G,hxx+cos(a)*r,1.7+(i%3)*.25,hz+sin(a)*r*.5+.3,1.9+(i%3)*.35,br,PI/2-a,{up:i%4===1})}}else E.cone(G,3.4,5,5,br,hxx,.8,hz);
 }});
// ---------- 佩特任瞭望塔 ----------
E.add({id:'p_petrin',key:'佩特任瞭望塔',city:'p',cat:'spot',name:'佩特任瞭望塔',nameEn:'Petřín Lookout Tower',
 real:'1891 年，高 63.5 m。照片重點：八角形鋼構，漆成藍灰色；底部像艾菲爾鐵塔一樣往外大幅展開，八面之間是帶圓環花飾的鋼拱，中間罩著一棟米白色八角小樓（高窗、直條窗格）；約 20 m 處是外伸的八角觀景台，往上收成細長塔身，近頂端是有窗的小瞭望室、圓弧屋頂和桿子。',
 views:[[.45,.08,.72],{az:.4,el:.02,d:40,t:[0,12,0]},[-2.2,.5]],
 build(G,hi){const st=M('#667787',{r:.55,m:.25}),lt=M('#8795a1',{r:.55,m:.2}),cr=E.fac('pt_b',5.6,9,24,(f,W)=>{f.wall('#d9d3c4');f.win(1.75,2,1.15,5,{fr:'#e9e4d8',g:[2,5],m:'#f1eee6'});f.win(3.85,2,1.15,5,{fr:'#e9e4d8',g:[2,5],m:'#f1eee6'});f.band(8.3,.5,'#e6e0d2');f.band(1,.3,'#cfc8b8')});
  E.cyl(G,22,23,.4,hi?40:10,E.grass('#7c9a5c'),0,0,0);E.cyl(G,12.5,12.8,.5,hi?32:8,E.cobble('#a59c8c'),0,.1,0);
  const r=y=>y<20?4.1+6.6*Math.pow(1-y/20,1.9):4.1-(y-20)*.043,P=(i,y,o)=>{const a=(i/8)*PI*2+PI/8,R=r(y)+(o||0);return [cos(a)*R,y+.4,sin(a)*R]};
  // 底部八角小樓與屋頂
  E.surf(G,8,1,(u,v)=>{const a=u*PI*2+PI/8;return [cos(a)*7.1,.4+v*9,sin(a)*7.1]},cr,8,1);E.cone(G,7.7,2.4,8,E.rf('lead'),0,9.4,0,PI/8);
  const lv=[0,4,7.5,11,15,20,25,30,35,40,45,50,54];
  for(let i=0;i<8;i++){if(!hi){E.seg(G,P(i,0),P(i,9),.32,st,3);E.seg(G,P(i,9),P(i,20),.3,st,3);E.seg(G,P(i,20),P(i,55),.24,st,3);if(i%2)E.seg(G,P(i,21),P((i+1)%8,54),.12,st,3);continue}
   for(let k=0;k<lv.length-1;k++){const a=lv[k],b=lv[k+1];E.seg(G,P(i,a),P(i,b),a<20?.23:.15,st,5);if(a>=11){E.seg(G,P(i,a),P(i+1,b),.06,lt,3);E.seg(G,P(i+1,a),P(i,b),.06,lt,3)}if(b>=11)E.seg(G,P(i,b),P(i+1,b),.08,lt,3)}
   // 底部鋼拱與圓環花飾
   const A=P(i,0,.05),B=P(i+1,0,.05),arc=[];for(let k=0;k<=10;k++){const t=k/10,y=.6+9.2*sin(t*PI),p=P(i,Math.min(y,10),.05),q=P(i+1,Math.min(y,10),.05);arc.push([p[0]+(q[0]-p[0])*t,y+.4,p[2]+(q[2]-p[2])*t])}E.tube(G,arc,.11,st,4);
   for(const t of [.16,.84]){const p=P(i,8.4,.05),q=P(i+1,8.4,.05),m=E.put(G,new THREE.TorusGeometry(.62,.07,4,14),lt,p[0]+(q[0]-p[0])*t,8.8,p[2]+(q[2]-p[2])*t,-((i+.5)/8*PI*2+PI/8)+PI/2)}}
  // 中央電梯井與螺旋梯
  E.cylT(G,1.25,53,hi?10:4,E.fac('pt_c',2,6,16,(f,W)=>{f.wall('#7c8b98');for(let i=0;i<6;i++)f.R(0,i,W,.12,'rgba(30,40,50,.45)');f.R(.8,0,.4,6,'rgba(210,222,230,.35)')}),0,.4,0,[2,6]);
  if(hi)for(let i=0;i<110;i++){const a=i*.42,y=9.5+i*.4;E.box(G,1.15,.07,.32,lt,cos(a)*1.85,y,sin(a)*1.85,-a)}
  // 觀景台（八角、外伸、欄杆、下方斜撐）
  for(const [y,R,h] of [[20.2,6.1,1.25],[53.6,3.7,1.1]]){E.cyl(G,R,R*.96,.4,8,st,0,y,0).rotation.y=PI/8;const rl=E.surf(G,8,1,(u,v)=>{const a=u*PI*2;return [cos(a)*R,y+.4+v*h,sin(a)*R]},M('#7e8d9a',{r:.6,ds:1}),1,1);if(hi)for(let i=0;i<8;i++){const a=i/8*PI*2;E.seg(G,[cos(a+PI/8)*r(y-3),y-3+.4,sin(a+PI/8)*r(y-3)],[cos(a+PI/8)*R*.95,y,sin(a+PI/8)*R*.95],.09,st,4);for(let k=0;k<5;k++){const t=k/5,b=(i+1)/8*PI*2,X=cos(a)*(1-t)+cos(b)*t,Z=sin(a)*(1-t)+sin(b)*t;E.seg(G,[X*R,y+.4+h,Z*R],[X*R,y+.4+h+(y<30?0:0)+.9,Z*R],.035,lt,3)}}}
  // 頂端瞭望室、弧形屋頂、桿
  E.surf(G,8,1,(u,v)=>{const a=u*PI*2+PI/8;return [cos(a)*2.7,54+v*3.1,sin(a)*2.7]},E.fac('pt_t',2.1,3.1,24,(f,W)=>{f.wall('#74848f');f.win(W/2,1,1.5,1.5,{fw:0,m:'#dfe5e8',sill:0,g:[3,1]})}),8,1);
  E.turn(G,[[3.3,0],[3.1,.5],[2.2,1.7],[1.1,2.6],[.9,3.6],[.5,4.2],[0,4.6]],hi?16:6,M('#5d6c79',{r:.5,m:.25}),0,57.1,0);E.seg(G,[0,61.4,0],[0,66,0],.09,st,4);
  for(let i=0;i<(hi?9:4);i++){const a=i*.698+.35,d=16.4+(i%3)*1.8;if(Math.abs(a-1.6)<.3)continue;E.tr(G,cos(a)*d,.4,sin(a)*d,9+(i%3)*2,i%4==3?'con':0,i)}
  if(hi){E.box(G,4,.9,3,M('#b9b2a4'),0,.4,9.2);E.box(G,5,.45,4,M('#b9b2a4'),0,.4,9.8);for(let i=0;i<4;i++)E.lampp(G,(i%2?1:-1)*4,.4,i<2?11.6:-11.4,3.4)}
 }});
// ---------- 布拉格城堡（含聖維特主教座堂） ----------
E.add({id:'p_castle',key:'布拉格城堡',city:'p',cat:'bldg',name:'布拉格城堡與聖維特主教座堂',nameEn:'Prague Castle · St. Vitus Cathedral',
 real:'照片重點（從河對岸看）：下面是一長列米白色、窗戶整齊的宮殿，紅陶瓦屋頂，立在斜坡擋土牆上，沒有碉堡塔樓；上面是燻黑的聖維特主教座堂：左邊西立面雙尖塔（82 m、鏤空石雕），中間較粗較高的南塔（96.5 m）頂著銅綠色分層巴洛克盔頂，十字交會處有一支細綠尖塔，中殿屋頂是灰色菱格紋；東端半圓後殿有飛扶壁。右側是聖喬治教堂的兩座白塔。',
 views:[[.2,.12],[.9,.3],{az:-1.1,el:.12,d:190,t:[-40,34,-20]},[-2.4,.35]],
 build(G,hi){const cl=E.rf('clay','#8f4a34'),p1=E.town('ca_p',{W:4.2,H:18,wall:'#d3c8b0',fr:'#e6ddc8',g:4.6,gk:'rust',ra:.22,fl:[4.8,4.6,3.99],w:[{ped:'tri',w:.34,h:.54},{ped:'flat',w:.34,h:.5},{w:.32,h:.42}],m:'#eee8da'}),p2=E.town('ca_q',{W:4.2,H:16,wall:'#c9b48c',fr:'#e0d3b4',g:4.4,gk:'plain',fl:[4.2,3.9,3.49],w:[{w:.32,h:.5}]}),trim=M('#ddd4bf');
  const got=E.fac('ca_g',7,34,hi?12:7,(f,W,H)=>{f.wall('#6d675b',1.6);f.ashlar(0,H,.8,1.6,.18,.16);f.R(0,0,W,13,'rgba(190,160,110,.2)');f.win(3.5,15,3.6,16.5,{a:2,fr:'#8b8372',fw:.4,m:'#7d7565',g:[4,3],gl:['#1f252d','#33404c']});f.win(3.5,3,3,8,{a:2,fr:'#8b8372',g:[3,2],m:'#7d7565',gl:['#1f252d','#33404c']});f.pil(0,1.2,0,H,'#7d7565');f.pil(W,1.2,0,H,'#7d7565');f.band(13.2,.6,'#857d6c')}),gp=M('#6d675b',{r:.92}),gl=M('#857d6c',{r:.92}),dk=E.fac('ca_r',6,6,20,(f)=>{f.wall('#50545a');for(let i=-6;i<12;i++){f.line([[i*1,0],[i+6,6]],'rgba(150,156,150,.42)',.26);f.line([[i*1,6],[i+6,0]],'rgba(38,42,48,.42)',.2)}}),cop=E.rf('copper','#557f70'),g=E.gold();
  // 山坡、擋土牆、草坡
  E.bk(G,170,8.4,96,E.st('#9b917d',{b:.9}),0,-8,-32,0,10);E.box(G,170,.3,26,E.grass('#6f8c55'),0,-8,40);if(hi)for(let i=0;i<15;i++)E.tr(G,-80+i*11.4,-7.7,24+(i*7%19),6+(i%4)*1.6,0,i);
  // 南翼長宮殿（四段，屋頂高低略有不同），窗列整齊
  const seg=[[-52,46,18,p1],[-9,40,18,p1],[32,42,16,p2],[66,26,18,p1]];seg.forEach(([x,L,H,m],i)=>{E.bx(G,L,H,15,m,x,.4,8,0,4.2);E.cor(G,L,15,H+.2,.5,.7,trim,x,8);E.roofH(G,L+1,16,6.4,cl,x,H+.9,8,0,[L-12,.4],4);if(hi)for(let k=0;k<Math.floor(L/8);k++){E.box(G,1.2,1.4,1.8,trim,x-L/2+6+k*8,H+2.2,13.2);E.roofG(G,2.2,1.6,.8,cl,x-L/2+6+k*8,H+3.6,13.2,PI/2)}if(hi)E.box(G,1.4,3,1.4,M('#a9917a'),x+L*.3,H+6,7)});
  if(hi){E.pedi(G,13,3.2,1.6,trim,-9,18.9,16,0);E.box(G,12,1.2,1,trim,-9,10,16)}
  E.bx(G,15,17,56,p2,-68,.4,-28,0,4.2);E.roofH(G,16,57,6,cl,-68,17.4,-28,0,[.4,42],4);E.bx(G,40,15,13,p2,34,.4,-52,0,4.2);E.roofH(G,41,14,5.4,cl,34,15.4,-52,0,[28,.4],4);
  // 聖維特：中殿、側廊、橫臂、屋頂菱格
  const cz=-24,x0=-46,x1=56,Ln=x1-x0;E.bx(G,Ln,34,16,got,(x0+x1)/2,.4,cz,0,7);E.bk(G,Ln-12,15,32,E.st('#767061',{b:.8}),(x0+x1)/2-6,.4,cz);E.roofG(G,Ln,17.2,15,dk,(x0+x1)/2,34.4,cz,0,6,gp);E.bx(G,14,34,46,got,14,.4,cz,0,7);E.roofG(G,46,15,14,dk,14,34.4,cz,PI/2,6,gp);
  E.cyl(G,8,8,34,hi?10:5,gp,x1,.4,cz);E.cone(G,8.6,15,hi?10:5,dk,x1,34.4,cz);E.cyl(G,16,16,15,hi?14:6,E.st('#767061',{b:.8}),x1,.4,cz);
  if(hi){for(let i=0;i<9;i++){const a=-PI/2+i/8*PI,bx=x1+cos(a)*17,bz=cz+sin(a)*17;E.box(G,1.5,23,1.9,gl,bx,.4,bz,-a);E.pinn(G,bx,23.4,bz,.85,6,gl);E.tube(G,[[bx,21,bz],[x1+cos(a)*12,26,cz+sin(a)*12],[x1+cos(a)*8,29,cz+sin(a)*8]],.4,gl,4);E.plane(G,2.3,13,M('#262d36'),x1+cos(a+.19)*8.08,17,cz+sin(a+.19)*8.08,PI/2-a-.19)}
   for(let i=0;i<11;i++)for(const s of[-1,1]){const bx=x0+10+i*8.2;if(Math.abs(bx-14)<9||(s>0&&bx<18&&bx>0))continue;E.box(G,1.5,23,1.8,gl,bx,.4,cz+s*16.6);E.pinn(G,bx,23.4,cz+s*16.6,.85,6,gl);E.tube(G,[[bx,21,cz+s*16],[bx,26,cz+s*12],[bx,30,cz+s*8]],.38,gl,4)}
   for(let i=0;i<24;i++)E.pinn(G,x0+4+i*4.2,34.4,cz+(i%2?1:-1)*8.3,.35,2.6,gl)}
  // 十字交會細尖塔
  E.cyl(G,1.1,1.6,5,6,cop,14,48,cz);E.cone(G,1.3,hi?17:15,6,cop,14,53,cz);
  // 西立面雙塔：逐層內收、四角小尖塔、鏤空尖頂
  const wt=E.fac('ca_w',10,56,hi?9:6,(f,W,H)=>{f.wall('#625c51',1.5);f.ashlar(0,H,.8,1.6,.16,.14);f.R(0,0,W,16,'rgba(200,168,112,.3)');for(const [y,h] of [[19,14],[36,16]]){f.win(3.1,y,2.4,h,{a:2,fr:'#857d6c',m:'#6d675b',g:[2,3],gl:['#1c2128','#2c353f']});f.win(6.9,y,2.4,h,{a:2,fr:'#857d6c',m:'#6d675b',g:[2,3],gl:['#1c2128','#2c353f']})}f.win(5,.5,4.6,12,{a:2,fr:'#a39472',fw:.7,m:'#3c3022',g:[2,2],gl:['#241d18','#3a2e24'],sill:0});for(const y of [16.4,34.2,53])f.band(y,.7,'#8a816f')});
  for(const s of[-1,1]){const zz=cz+s*9.6,X=x0-1;E.bx(G,10,56,10,wt,X,.4,zz);E.cone(G,4.6,25,8,gl,X,56.4,zz,PI/8);if(hi){for(const [a,b] of[[-1,-1],[1,-1],[1,1],[-1,1]]){E.box(G,1.5,44,1.5,gl,X+a*5.2,.4,zz+b*5.2);E.pinn(G,X+a*5,44.4,zz+b*5,1.1,18,gl,null,6);E.pinn(G,X+a*2.9,57,zz+b*2.9,.55,10,gl,null,6)}for(let k=0;k<4;k++)E.pinn(G,X+[-5.3,5.3,0,0][k],56.4,zz+[0,0,-5.3,5.3][k],.6,5,gl);E.ribs(G,[[4.7,0],[.2,25]],8,.16,gp,X,56.4,zz,PI/8);E.sphere(G,.4,g,X,81.8,zz,6)}}
  // 玫瑰窗、中央山牆、三門
  E.bk(G,9,46,8,E.st('#6d675b',{b:.8}),x0-1,.4,cz);E.ext(G,[[-5.4,0],[5.4,0],[0,11]],2,gl,x0-4,46.4,cz,PI/2);
  if(hi){E.disc(G,4.1,M('#ffffff',{map:E.tex('ca_rose',128,128,x=>{x.fillStyle='#7d7565';x.fillRect(0,0,128,128);for(let r=0;r<3;r++)for(let i=0;i<12*(r+1);i++){const a=i/(12*(r+1))*PI*2,R=14+r*19;x.fillStyle=['#3a4f78','#7a3a3c','#8a7a3a','#3c5f55'][(i+r)%4];x.beginPath();x.arc(64+cos(a)*R,64+sin(a)*R,[4,5,5.4][r],0,7);x.fill()}x.fillStyle='#8a7a3a';x.beginPath();x.arc(64,64,8,0,7);x.fill()}),r:.6}),x0-5.6,31,cz,-PI/2,32);E.put(G,new THREE.TorusGeometry(4.4,.4,6,32),gl,x0-5.5,31,cz,PI/2);E.ext(G,E.arch(-2.4,4.8,7,10),.5,M('#3a2e24'),x0-5.3,.4,cz,PI/2);E.pedi(G,8,7,1.6,M('#a39472',{r:.9}),x0-5.6,11,cz,-PI/2)}
  // 南塔 96.5 m：哥德塔身、文藝復興迴廊、銅綠分層盔頂
  const tx=5,tz=cz+15;E.bx(G,14,54,14,wt,tx,.4,tz);E.cor(G,14,14,54.4,.9,1.2,gl,tx,tz);E.bx(G,12.4,10,12.4,E.fac('ca_s',6.2,10,16,(f,W)=>{f.wall('#8d8370');f.win(W/2,2,2.4,5.6,{a:1,fr:'#a59a82',g:[2,2],gl:['#23282e','#3b444d']});f.band(9.2,.8,'#a59a82')}),tx,55.6,tz,0,6.2);
  if(hi){for(const [a,b] of[[-1,-1],[1,-1],[1,1],[-1,1]]){E.box(G,2,46,2,gl,tx+a*7,.4,tz+b*7);E.turn(G,[[1.6,0],[1.6,3.4],[1.9,3.6],[1.3,5.6],[.5,6.8],[.6,7.6],[0,10]],10,cop,tx+a*6.6,55.6,tz+b*6.6);E.sphere(G,.25,g,tx+a*6.6,65.8,tz+b*6.6,6)}E.disc(G,2.1,M('#2c3038'),tx,50,tz+7.06,0,24);E.put(G,new THREE.TorusGeometry(2.1,.16,5,28),g,tx,50,tz+7.1);E.plane(G,4.4,15,M('#c79a3c',{map:E.fac('ca_goldw',4.4,15,16,(f,W,H)=>{f.R(0,0,W,H,'#33291f');f.win(W/2,.6,3.8,13.8,{a:2,fr:'#c79a3c',m:'#c79a3c',g:[6,14],gl:['#2a2f38','#46525e'],sill:0})}).map}),tx,26,tz+7.1)}
  E.turn(G,[[7.2,0],[7.1,1],[6.4,3.4],[4.6,6],[3.7,7.2],[3.7,9],[4.1,9.4],[3.4,11.6],[1.8,13.6],[1.5,16],[2,16.8],[1.2,19],[.5,21],[.35,24],[0,28]],hi?20:7,cop,tx,65.6,tz,4,2);E.sphere(G,.55,g,tx,93,tz,7);
  // 聖喬治教堂：紅色巴洛克立面、兩座白石塔
  const rd=E.town('ca_gg',{W:4,H:15,wall:'#a04a3a',fr:'#dcc9a8',g:5,gk:'plain',fl:[6,3.99],w:[{a:1,w:.36,h:.6},{w:.3,h:.5}]});E.bx(G,14,15,20,rd,72,.4,-28,0,4);E.roofG(G,20,14.4,7,cl,72,15.4,-28,PI/2,4,M('#a04a3a'));for(const s of[-1,1]){const w=E.fac('ca_gt',5.4,30,10,(f,W,H)=>{f.wall('#cfc7b4');f.ashlar(0,H,.6,1.2,.1,.14);for(const y of [14,20,25])for(const x of [1.8,3.6])f.win(x,y,.9,2.6,{a:1,fw:.1,sill:0})});E.bx(G,5.4,30,5.4,w,80,.4,-28+s*6);E.cone(G,4,9,4,M('#7f8688'),80,30.4,-28+s*6,PI/4)}
 }});
// ---------- 火藥塔（含市民會館） ----------
E.add({id:'p_powder',key:'火藥塔',city:'p',cat:'bldg',name:'火藥塔',nameEn:'Powder Tower',
 real:'1475 年的哥德城門塔，高 65 m。照片重點：褐色砂岩被燻得一塊一塊發黑，立面密密的尖拱窗花、雕像與橫帶；底下一座大尖拱門；上面是帶城垛的迴廊、四支八角角樓，中央是非常陡的黑色楔形石板屋頂，脊上一排金飾和兩支金球桿。右側以小拱廊連著新藝術風格的市民會館（奶油色立面、半圓馬賽克山牆、銅綠圓頂）。',
 views:[[.35,.13],{az:.1,el:.06,d:90,t:[2,34,0]},[-.7,.25],[2.6,.3]],
 build(G,hi){const w=12.4,d=11.4,tf=E.fac('pw_t',12.4,42,hi?12:6,(f,W,H)=>{f.wall('#8d7355',1.7);f.ashlar(0,H,.6,1.25,.2,.18);const r=f.r;for(let i=0;i<26;i++)f.R(r()*W-1,r()*H,1+r()*4,1+r()*5,`rgba(30,26,24,${.08+r()*.17})`);
    f.win(6.2,0,6.6,12.2,{a:2,fr:'#a48a68',fw:.7,gl:['#15161a','#2a2826'],m:'#2a2826',g:[1,1],sill:0});for(const y of [14.6,23.4,32.6,40.4])f.band(y,.7,'#9c8260');
    for(let i=0;i<4;i++)f.win(1.9+i*2.87,16.2,1.7,6,{a:2,fr:'#a48a68',fw:.22,m:'#7a6349',g:[2,2],gl:['#3a3129','#54483a']});for(const x of [3.8,8.6]){f.win(x-.75,25.2,1.25,5.8,{a:2,fr:'#a89071',m:'#d9cfba',g:[2,3]});f.win(x+.75,25.2,1.25,5.8,{a:2,fr:'#a89071',m:'#d9cfba',g:[2,3]})}
    for(let i=0;i<4;i++)f.win(1.9+i*2.87,34.4,1.9,5.2,{a:2,fr:'#a48a68',fw:.25,m:'#7a6349',g:[2,2],gl:['#2c2a2a','#3f3c38']});for(const x of [.5,W-.5])f.pil(x,1,0,H,'#84694d')}),st=M('#8a7053',{r:.92}),st2=M('#a08664',{r:.92}),rf=blk();
  E.pave(G,58,38,.3,E.cobble('#9a9286'),12,0);
  E.bx(G,w,42,d,tf,0,.3,0);E.cor(G,w,d,42.3,1,1.1,st2);
  if(hi){// 立體的石雕：壁柱、雕像龕、橫帶、門拱線腳
   for(const [a,b] of [[-1,-1],[1,-1],[1,1],[-1,1]])for(let k=0;k<4;k++)E.box(G,1.5-k*.18,9.6,1.5-k*.18,st,a*w/2,.3+k*10.5,b*d/2);for(const y of [14.6,23.4,32.6])E.cor(G,w,d,y+.3,.35,.6,st2,0,0,0);
   for(const s of [-1,1]){for(let i=0;i<4;i++){const x=(i-1.5)*3.1;E.box(G,.8,.35,.7,st2,x,24.3,s*(d/2+.3));E.statue(G,x,24.65,s*(d/2+.4),2.3,M('#6f5c47',{r:.9}),s>0?0:PI,{up:i==1});E.pinn(G,x,28,s*(d/2+.4),.42,2.2,st2,null,6)}
    for(const [r0,m] of [[3.9,st2],[3.4,st]]){const p=[];for(let k=0;k<=14;k++){const t=k/14*2-1,ww=r0;p.push([t*ww,8+Math.sqrt(Math.max(0,1-Math.pow(Math.abs(t),1.7)))*(5.2*ww/3.9),s*(d/2+.12)])}E.tube(G,[[-r0,.3,s*(d/2+.12)],...p,[r0,.3,s*(d/2+.12)]],.22,m,5)}}
   E.cren(G,w+1.6,d+1.6,43.4,1.5,st2,0,0,1.8);E.box(G,w+1.2,.9,d+1.2,st2,0,43.3,0)}
  E.wedge(G,hi,0,43.4,0,w-.6,d-.6,17.6,4.6,1.4,rf,{dorm:[[.2,2],[.5,1]]});for(const [a,b] of [[-1,-1],[1,-1],[1,1],[-1,1]])E.turret(G,hi,a*(w/2+.4),41.4,b*(d/2+.4),1.15,5.4,8,st2,rf);
  // 市民會館：奶油色、中央半圓馬賽克、銅綠圓頂
  const cr='#d9c49a',ob=E.town('ob_f',{W:4.3,H:21,wall:cr,fr:'#efe2c4',g:6.2,gk:'arch',gw:.7,gm:'#4d5a4e',fl:[7.2,4,3.59],w:[{a:1,w:.52,h:.72,y:.12,g:[3,3],bal:1,m:'#5f6d60'},{w:.42,h:.5},{w:.34,h:.45}],m:'#efe9da',pil:.5}),cm=M('#e6d6b2'),cop=E.rf('copper','#6fa08c');
  E.bx(G,30,21,25,ob,24.5,.3,-3.5,0,4.3);E.cor(G,30,25,21.3,.9,1.1,cm,24.5,-3.5);E.roofH(G,29,24,5,E.rf('slate','#6e7f78'),24.5,22.4,-3.5,0,[16,11],4);
  E.box(G,13,25,2.4,cm,24.5,.3,9);E.face(G,12.9,24.6,E.fac('ob_c',13,24.6,hi?18:10,(f,W,H)=>{f.wall('#e0cfa8');f.rust(.4,6,.8,.3);for(let i=0;i<3;i++)f.win(2.9+i*3.6,.3,2.5,5.2,{a:1,fr:'#efe2c4',m:'#4d5a4e',g:[3,3],sill:0});for(let i=0;i<3;i++)f.win(2.9+i*3.6,8.4,2.3,7.2,{a:1,fr:'#f1e6ca',m:'#5f6d60',g:[3,4],bal:1,key:1});for(let i=0;i<4;i++)f.pil(1.1+i*3.6,.7,7,17.6,'#efe2c4');f.band(6.6,.6,'#efe2c4');f.band(18,.8,'#efe2c4');for(let i=0;i<5;i++)f.win(1.9+i*2.3,20,1.2,3,{fr:'#efe2c4'})}),24.5,.4,hi?10.24:10.36);E.cor(G,13,2.4,18.6,.4,.6,cm,24.5,9,0);{const ar=n=>Array.from({length:n+1},(_,i)=>{const a=i/n*PI;return [cos(a)*6.6,sin(a)*6.2]});E.ext(G,ar(hi?20:8),2.6,cm,24.5,25,9);E.ext(G,ar(hi?20:8).map(p=>[p[0]*.82,p[1]*.82]),.3,M('#ffffff',{r:.5,map:E.tex('ob_mos',128,64,x=>{x.fillStyle='#c89a45';x.fillRect(0,0,128,64);const r=E.rng('mos');for(let i=0;i<420;i++){x.fillStyle=['#a9853f','#b8783f','#d9bc74','#9a8a55','#8a6a3c'][Math.floor(r()*5)];x.fillRect(r()*128,8+r()*56,3,3)}})}),24.5,25.2,10.35)}
  if(hi){E.ext(G,[[-5.6,0],[5.6,0],[4.4,.7],[-4.4,.7]],3.4,M('#8f9a86',{r:.5}),24.5,6.4,11.4);for(let i=0;i<4;i++)E.colm(G,19.6+i*3.26,7,10.6,.36,11,cm,10,1);for(const s of [-1,1])E.statue(G,24.5+s*6,25.6,10,3,M('#9a9a84'),0,{s,up:1})}
  E.cyl(G,6.4,6.4,4.2,hi?20:8,cm,24.5,23.6,-1.5);E.turn(G,[[6.9,0],[6.8,1.6],[6,4],[4.2,6.3],[1.8,7.5],[1.7,9],[2,9.3],[1,10.6],[0,12.4]],hi?24:8,cop,24.5,27.8,-1.5,4,2);if(hi)E.ribs(G,[[6.95,.1],[6.85,1.6],[6.05,4],[4.25,6.3],[1.8,7.55]],12,.14,E.gold(),24.5,27.8,-1.5);
  // 連接拱橋
  E.ext(G,[[-2.2,0],[2.2,0],[2.2,7],[-2.2,7]],3.6,M('#93795b',{r:.9}),7.8,10,0,0);
 }});
// ---------- 國家博物館 ----------
E.add({id:'p_natmus',key:'國家博物館',city:'p',cat:'bldg',name:'國家博物館',nameEn:'National Museum',
 real:'1891 年新文藝復興式，正面約 100 m。照片重點：整棟溫暖的砂岩色，底層粗石砌、往上兩排拱窗和一排方窗，壁柱整齊；中央柱廊凸出、三角山牆，上面是方形鼓座（每面三扇拱窗）、四角小塔，撐起方中帶圓的玻璃大圓頂，玻璃灰綠、鋼肋鍍金、頂上小燈亭；兩端角樓各有小方圓頂。前面是坡道、階梯噴泉與瓦茨拉夫騎馬銅像。',
 views:[[.12,.12],{az:.05,el:.08,d:120,t:[0,26,0]},[.8,.3],[-2.6,.35]],
 build(G,hi){const c='#c6ab82',fr='#dcc7a0',cm=M('#d3bd96',{r:.9}),f=E.town('nm_f',{W:4.4,H:25,wall:c,fr,g:7.2,gk:'arch',gw:.46,rh:.8,gm:'#e6dcc4',fl:[7.6,6,4.19],w:[{a:1,w:.4,h:.66,y:.16,bal:1,key:1},{w:.4,h:.6,ped:'tri',y:.2},{w:.3,h:.36,y:.3}],pil:.8,m:'#ece4d2'}),lead=E.rf('lead','#7d8a86'),g=E.gold(),gls=E.fac('nm_gl',5,9,20,(f,W,H)=>{f.wall('#8a9c97');for(let i=0;i<5;i++)for(let k=0;k<6;k++)f.R(i+.06,k*1.5+.06,.88,1.38,f.r()<.5?'rgba(220,236,232,.14)':'rgba(48,66,66,.14)');for(let i=0;i<=5;i++)f.R(i-.05,0,.1,H,'#a98d4c');for(let k=0;k<7;k++)f.R(0,k*1.5-.04,W,.08,'#a98d4c')},{r:.35,m:.2});
  E.pave(G,118,108,.3,E.cobble('#a69e90'),0,19);
  E.bx(G,104,25,38,f,0,1.4,-6,0,4.4);E.box(G,106,1.2,40,M('#a48d6b'),0,.3,-6);E.cor(G,104,38,26.4,1.1,1.4,cm,0,-6);E.roofH(G,102,36,3.6,lead,0,27.8,-6,0,[90,22],5);
  // 端部角樓與小方圓頂
  for(const s of[-1,1]){E.bx(G,17,28,42,f,s*45,1.4,-6,0,4.25);E.cor(G,17,42,29.4,1.1,1.4,cm,s*45,-6);for(const z of [8.5,-20.5]){E.bk(G,9,4.4,9,E.st('#c6ab82'),s*45,30.8,z);E.surf(G,hi?16:8,hi?6:3,(u,v)=>{const a=u*PI*2+PI/4,q=.8,k=Math.pow(Math.pow(Math.abs(cos(a)),2/q)+Math.pow(Math.abs(sin(a)),2/q),-q/2),r=5*k*Math.cos(v*1.35);return [s*45+cos(a)*r,35.2+sin(v*1.35)*5.6,z+sin(a)*r]},lead,4,1);if(hi){E.cyl(G,.8,.8,1.8,8,cm,s*45,40.6,z);E.cone(G,1,2,8,lead,s*45,42.4,z)}}}
  // 中央：粗石拱座、科林斯柱廊、山牆、雕像
  E.bx(G,30,26,7,f,0,1.4,16,0,4.3);E.box(G,31,6.8,4.4,E.st('#b89f78',{b:.8}),0,1.4,21);E.cor(G,31,4.4,7.8,.4,.7,cm,0,21);E.box(G,31,2.6,5,cm,0,24.8,20.6);
  if(hi){for(let i=0;i<8;i++)E.colm(G,-12.6+i*3.6,8.8,21.8,.72,16,cm,12,1);for(let i=0;i<5;i++)E.ext(G,E.arch(-1.4,2.8,3.4,8),.3,M('#4a4037'),-10.8+i*5.4,1.8,23.25)}else E.face(G,29,17,E.fac('nm_c',29,17,8,(f,W)=>{f.wall('#8f7a5c');for(let i=0;i<7;i++)f.win(3.7+i*3.6,1,1.9,11,{a:1});for(let i=0;i<8;i++)f.pil(1.9+i*3.6,1.5,0,17,fr)}),0,8,22.6);
  E.cor(G,31,5,27.4,.8,1,cm,0,20.6);E.pedi(G,17,4.6,3,cm,0,28.4,20.6);if(hi){for(const s of [-1,0,1])E.statue(G,s*8.2,s?28.6:33,21,3.4,cm,0,{up:!s});for(let i=0;i<14;i++)E.statue(G,-49+i*(i<7?4.6:4.6)+(i>6?38:0),27.8,12.4,2.6,cm,0)}
  // 方形鼓座＋四角小塔＋方圓玻璃頂＋燈亭
  E.bx(G,22,13,22,E.fac('nm_d',22,13,hi?14:8,(f,W,H)=>{f.wall(c);f.ashlar(0,2,.6,1.4,.08,.2);for(let i=0;i<3;i++)f.win(5.5+i*5.5,2.8,3.2,7.4,{a:1,fr,fw:.35,g:[3,3],key:1,m:'#ece4d2'});for(let i=0;i<4;i++)f.pil(2.75+i*5.5,.9,2.2,11.2,fr);f.band(11.4,.9,fr);f.fade(0,1,0,.3)}),0,27.8,-6);E.cor(G,22,22,40.8,1,1.3,cm,0,-6);
  if(hi)for(const [a,b] of [[-1,-1],[1,-1],[1,1],[-1,1]]){E.box(G,4,3.4,4,cm,a*9.6,42,-6+b*9.6);E.turn(G,[[2.1,0],[2,1.2],[1,2.6],[.5,3.2],[0,4.6]],10,lead,a*9.6,45.4,-6+b*9.6)}
  const sq=(u,v)=>{const a=u*PI*2+PI/4,q=.62,k=Math.pow(Math.pow(Math.abs(cos(a)),2/q)+Math.pow(Math.abs(sin(a)),2/q),-q/2),r=(2.4+7.6*Math.pow(Math.cos(v*PI/2),.72))*k;return [cos(a)*r,42.1+13.6*sin(v*PI/2),-6+sin(a)*r]};E.surf(G,hi?32:8,hi?10:4,sq,gls,8,1.4);
  if(hi)for(let i=0;i<16;i++){const p=[];for(let k=0;k<=10;k++){const q=sq(i/16,k/10);p.push([q[0]*1.012,q[1]+.05,-6+(q[2]+6)*1.012])}E.tube(G,p,i%4==0?.26:.13,g,4)}
  E.cyl(G,2.5,2.7,1,8,cm,0,55.6,-6);if(hi){for(let i=0;i<8;i++){const a=i/8*PI*2;E.cyl(G,.24,.24,4,6,cm,cos(a)*1.9,56.6,-6+sin(a)*1.9)}E.cyl(G,1.2,1.2,4,8,M('#5d6d70',{r:.3}),0,56.6,-6)}else E.cyl(G,1.9,1.9,4,5,cm,0,56.6,-6);E.turn(G,[[2.6,0],[2.3,1],[1.2,2.2],[.4,3],[0,5.6]],hi?14:6,lead,0,60.6,-6);if(hi)E.sphere(G,.45,g,0,66.2,-6,8);
  // 坡道、階梯噴泉、騎馬像與四聖人
  E.bk(G,64,1.6,17,E.st('#b3a084',{b:.7}),0,.3,31);if(hi){for(let i=0;i<5;i++)E.box(G,14-i*.8,.3,1.2,M('#c4b494'),0,1.9+i*.0-.0,38.6-i*.9);E.cyl(G,5.4,5.8,1.1,28,cm,0,1.9,31);E.cyl(G,4.9,4.9,.1,28,M('#6fa3b4',{r:.2}),0,2.95,31);E.cyl(G,1.8,2.2,1.4,16,cm,0,2.9,31);E.statue(G,0,4.3,31,3,cm,0);for(let i=0;i<9;i++)for(const s of[-1,1])E.box(G,3,1,.5,cm,s*(17+i*0)+s*0+(i-4)*3.4*0,1.9,38.8);for(const s of[-1,1]){E.box(G,17,.5,.6,cm,s*22,1.9,39.2);for(let i=0;i<4;i++)E.lampp(G,s*(12+i*6),1.9,39.4,4)}}
  const bz=M('#4d5e52',{r:.55,m:.3});E.bk(G,5,5,9,E.st('#85827b',{b:.9}),0,.3,60);E.horse(G,0,5.3,60,5.4,bz,0,1);if(hi)for(const [a,b] of [[-3,-3.6],[3,-3.6],[-3,3.6],[3,3.6]]){E.box(G,1.3,1.6,1.3,M('#85827b'),a,.3,60+b);E.statue(G,a,1.9,60+b,2.7,bz,a>0?PI/2:-PI/2)}
 }});
})();
