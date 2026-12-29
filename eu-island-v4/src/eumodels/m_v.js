// 維也納（照實景重畫）：照實景照片與實際尺寸（公尺）
(function(){const E=EU,M=E.M,PI=Math.PI,sin=Math.sin,cos=Math.cos,TH=()=>THREE;
// ---------- 普拉特大摩天輪 ---------- E.part：'w' 只建輪子、's' 只建不動的部分（島上轉動用）
E.add({id:'v_riesenrad',key:'普拉特與大摩天輪',city:'v',cat:'spot',name:'普拉特大摩天輪',nameEn:'Wiener Riesenrad',
 real:'1897 年建，高 64.75 m，輪徑約 61 m。照片重點：灰褐色鋼構，輪子是前後兩圈平行的桁架輪緣，15 節車廂夾掛在兩圈輪緣之間，車廂下半紅色、上半白框窗、紅色弧頂；輻條是細鋼索；輪軸由前後兩組 A 字桁架塔撐著；底下是藍色拱形入口「Wiener Riesenrad」。',
 views:[[.12,.1],{az:.95,el:.1,d:120,t:[0,34,0]},{az:-.35,el:.05,d:36,t:[0,9,6]}],
 build(G,hi){const pw=E.part!=='s',ps=E.part!=='w',st=M('#827f7b',{r:.6,m:.2}),stD=M('#6f6c69',{r:.6,m:.2}),cable=M(hi?'#a5a29d':'#b3b0ab',{r:.7}),H=34.5,R=30.25,Ri=27.2,Z=2.3;
  const cab=E.fac('rr_c',5.4,2.9,32,(f,W,h)=>{f.wall('#9e2b22');f.R(0,1.15,W,1.3,'#ece7da');for(let i=0;i<6;i++)f.win(.5+i*.88,1.22,.66,1.1,{fw:0,m:'#ece7da',g:[1,1],sill:0});f.R(0,1.02,W,.12,'#e2c9a0');f.R(0,.1,W,.1,'#6e1c16');f.R(0,2.5,W,.4,'#8c241c')}),cr=M('#8f2a22',{r:.6});
  if(pw){for(const z of[-Z,Z])for(const r of hi?[R,Ri]:[R])E.put(G,new THREE.TorusGeometry(r,hi?.36:.42,hi?5:3,hi?90:26),st,0,H,z);
   const n=30;/* 桁架桿、鋼索都不細於畫面上約一格：太細會斷成忽隱忽現的黑點 */if(hi)for(let i=0;i<n;i++){const a=i/n*PI*2,b=(i+1)/n*PI*2,c=cos(a),s=sin(a);for(const z of[-Z,Z]){E.seg(G,[c*Ri,H+s*Ri,z],[c*R,H+s*R,z],.2,st,3);E.seg(G,i%2?[c*Ri,H+s*Ri,z]:[c*R,H+s*R,z],i%2?[cos(b)*R,H+sin(b)*R,z]:[cos(b)*Ri,H+sin(b)*Ri,z],.18,st,3);if(i%2===(z>0?1:0))E.seg(G,[cos(a+.2)*1.5,H+sin(a+.2)*1.5,z*1.25],[c*Ri,H+s*Ri,z],.2,cable,3)}if(i%2===1)E.seg(G,[c*Ri,H+s*Ri,-Z],[c*Ri,H+s*Ri,Z],.2,st,3)}
   else for(let i=0;i<14;i++){const a=i/14*PI*2;for(const z of[-Z,Z])if((i%2)===(z>0?1:0))E.seg(G,[0,H,z],[cos(a)*R,H+sin(a)*R,z],.3,cable,3)}
   for(let i=0;i<15;i++){const a=i/15*PI*2+.11,ax=cos(a)*(R-.4),ay=H+sin(a)*(R-.4);// 車廂掛在兩圈輪緣之間
    const y=ay-3.7;E.bx(G,5.4*.5,2.9,3.6,cab,ax,y,0,0,5.4);if(hi){E.surf(G,8,1,(u,v)=>{const b=PI*(1-u);return [ax+cos(b)*1.5,y+2.85+sin(b)*.55,(v-.5)*3.9]},cr,1,1);E.box(G,2.8,.14,3.8,M('#d9d2c2'),ax,y+2.8,0);for(const s of[-1,1]){E.seg(G,[ax,ay,s*Z],[ax,y+3.3,s*1.5],.16,stD,4)}E.seg(G,[ax,ay,-Z],[ax,ay,Z],.2,stD,5)}else E.roofH(G,2.8,3.8,.6,cr,ax,y+2.9,0,0,[.8,3])}
   const hb=E.put(G,new THREE.CylinderGeometry(1.5,1.5,Z*2+1.4,hi?18:6),stD,0,H,0);hb.rotation.x=PI/2}
  if(ps){// 兩組 A 字桁架塔（四腳、格狀斜撐）
   for(const z of[-1,1]){const T=t=>[13*(1-t)+.9*t,H*t,z*(8.2*(1-t)+4.1*t)];for(const s of[-1,1]){const P=(t,o)=>{const p=T(t);return [s*(p[0]+(o||0)*(1-t*.6)),p[1],p[2]]};if(!hi){E.seg(G,P(0,0),P(1,0),.75,st,3);continue}for(const o of[-.9,.9])E.seg(G,P(0,o),P(1,o*.7),.32,st,5);for(let k=0;k<12;k++){const a=k/12,b=(k+1)/12;E.seg(G,P(a,k%2?-.9:.9),P(b,k%2?.9:-.9),.2,stD,3)}}
     for(const t of hi?[.2,.42,.64,.84]:[.3]){const p=T(t);E.seg(G,[-p[0],p[1],p[2]],[p[0],p[1],p[2]],hi?.26:.3,st,4);if(hi&&t<.8){const q=T(t+.2);E.seg(G,[-p[0],p[1],p[2]],[q[0],q[1],q[2]],.18,stD,3);E.seg(G,[p[0],p[1],p[2]],[-q[0],q[1],q[2]],.18,stD,3)}}}
   E.box(G,3,2.2,10,stD,0,H-1.1,0);
   // 月台、機房、藍色拱形入口
   E.bk(G,17,1.4,10,E.st('#b8ad9a'),0,0,0);E.bx(G,13,3.2,8,E.town('rr_h',{W:2.6,H:3.2,wall:'#d8ccb2',fr:'#efe6d2',g:3.1,gk:'arch',gw:.55,fl:[]}),0,1.4,0,0,2.6);E.roofH(G,13.8,8.8,1.4,E.rf('copper'),0,4.6,0,0,[10,4],3);
   const bl=M('#2f6f9e',{r:.6}),ar=(R1,R2,n)=>{const p=[];for(let i=0;i<=n;i++){const a=i/n*PI;p.push([cos(a)*R1,sin(a)*R1*.62])}for(let i=n;i>=0;i--){const a=i/n*PI;p.push([cos(a)*R2,sin(a)*R2*.5])}return p};
   E.box(G,13,4,3.4,bl,0,0,9.4);E.ext(G,ar(6.5,.01,hi?16:7),3.4,bl,0,4,9.4);E.facS(G,[[-6.4,0],[6.4,0],[6.4,4]].concat(Array.from({length:hi?15:6},(_,i,n=hi?16:7)=>[cos((i+1)/n*PI)*6.4,4+sin((i+1)/n*PI)*3.96]),[[-6.4,4]]),-6.4,12.8,7.8,E.fac('rr_e',12.8,7.8,hi?30:12,(f,W,h)=>{f.R(0,0,W,h,'#2f6f9e');f.circ(W/2,3.2,3.1,'#b8372c');f.circ(W/2,3.2,2.7,'#f0ead8');for(let i=0;i<9;i++){const a=i/8*PI;f.line([[W/2,3.2],[W/2+cos(a)*2.7,3.2+sin(a)*2.7]],'#b8372c',.28)}f.R(W/2-3.2,0,6.4,3.2,'#2b3a44');for(const x of[-2.4,-.8,.8,2.4])f.win(W/2+x,.1,1.35,2.8,{fw:0,m:'#d9d2c2',g:[1,2],sill:0});f.text('Wiener Riesenrad',W/2,6.55,1.15,'#f4efe0','italic bold');f.line([[.2,4],[W-.2,4]],'#e3c063',.12)}),0,.02,11.14);
   if(hi&&!E.part){E.pave(G,60,36,.2,E.cobble('#a59c8d'),0,4);for(const [x,z,h] of [[-26,-9,15],[-23,10,12],[25,-10,14],[27,8,13],[-28,1,16]])E.tr(G,x,.2,z,h)}
   if(hi)for(const s of[-1,1]){E.lampp(G,s*8.4,.1,10.6,4.2);for(let i=0;i<4;i++)E.box(G,.08,1,.08,stD,s*(2+i*1.1),0,13.2);E.seg(G,[s*2,1,13.2],[s*5.4,1,13.2],.04,stD,4)}}
 }});
// ---------- 百水公寓 ----------
const HC=['#b9b4a6','#b99448','#8f4636','#5f7894','#cbc5b6','#86929b','#a9714c'];
const hw=(key,W,H,seed)=>E.fac('hw2|'+key,W,H,E._lo?14:24,(f)=>{const c=f.c,r=E.rng('hw'+seed);f.wall('#c9c4b6');const nx=Math.max(1,Math.round(W/3.4)),ny=Math.round(H/3.1),gx=[],gy=[];// 不規則色塊，波浪狀深色接縫
  const PX=(i,j)=>[i===0?0:i===nx?W:W*i/nx+sin(j*2.3+i*4.1+seed)*.55,j===0?0:j===ny?H:H*j/ny+sin(i*1.9+j*2.7+seed)*.4];
  for(let j=0;j<ny;j++)for(let i=0;i<nx;i++){const col=HC[Math.floor(r()*HC.length)],q=[PX(i,j),PX(i+1,j),PX(i+1,j+1),PX(i,j+1)];c.fillStyle=col;c.beginPath();c.moveTo(q[0][0],H-q[0][1]);c.quadraticCurveTo((q[0][0]+q[1][0])/2,H-(q[0][1]+q[1][1])/2+(r()-.5)*.5,q[1][0],H-q[1][1]);c.lineTo(q[2][0],H-q[2][1]);c.quadraticCurveTo((q[2][0]+q[3][0])/2,H-(q[2][1]+q[3][1])/2+(r()-.5)*.5,q[3][0],H-q[3][1]);c.closePath();c.fill();c.strokeStyle='rgba(44,40,40,.75)';c.lineWidth=.1;c.stroke();f.col=col;
   const cx=(q[0][0]+q[1][0]+q[2][0]+q[3][0])/4,cy=(q[0][1]+q[1][1]+q[2][1]+q[3][1])/4,ww=.9+r()*.8,wh=1.2+r()*.6,fr=['#7a3b2a','#e9e3d2','#2f5f96','#b08a34','#4f6b4a'][Math.floor(r()*5)];if(r()<.9){f.win(cx,cy-wh/2,ww,wh,{fw:.14,fr:['#e6dfcc','#c9b98a','#8fa0ae'][Math.floor(r()*3)],m:fr,g:[r()<.5?1:2,2],mw:.1});c.fillStyle=['#b8452f','#2f63a0','#caa03a'][Math.floor(r()*3)];for(let k=0;k<4;k++)c.fillRect(cx-ww/2+k*ww/3.4,H-cy-wh/2-.42,.16,.16)}}f.wallN=1;f.streak(8,.14)});
E.add({id:'v_hundertwasser',key:'百水公寓',city:'v',cat:'spot',name:'百水公寓',nameEn:'Hundertwasserhaus',
 real:'1985 年完成，Löwengasse 與 Kegelgasse 轉角。照片重點：牆面是不規則的色塊（灰白、赭黃、磚紅、灰藍），色塊之間是波浪狀的深色接縫；窗戶大小、窗框顏色都不同，窗上有一排小彩磚；屋頂女兒牆是起伏的波浪，露台和屋頂長滿大樹與垂藤；一樓有兩座大拱與彩色鼓形陶瓷柱；轉角塔頂是金色洋蔥頂。',
 views:[[.45,.12],{az:.15,el:.08,d:52,t:[0,10,8]},[-.5,.25]],
 build(G,hi){const gr=E.grass('#66824a'),brick=M('#8a4a38',{r:.9}),wv=(x,s)=>sin(x*.55+s)*.45+sin(x*1.3+s*2)*.2;
  E.pave(G,48.6,36.4,.25,E.cobble('#a19888'),.4,2);
  const seg=[[8,16,18,-1],[8.4,22,18,0],[7.6,27,17,.4],[8,21,18,-.3],[7,15.5,17,.3]];let x0=-21;seg.forEach(([w,h,d,o],i)=>{const cx=x0+w/2,m=hw('s'+i,8,h,i*3+1);E.bx(G,w,h,d,m,cx,.2,o,0,8);// 波浪女兒牆與屋頂草地
    E.box(G,w-.5,.5,d-.5,gr,cx,h+.2,o);const n=hi?14:3,P=[],B=[];for(let k=0;k<=n;k++){const t=k/n;P.push([-w/2+w*t,1.1+wv(x0+w*t,i)])}const sh=[[-w/2,0],[w/2,0],...P.reverse()];for(const s of[-1,1])E.ext(G,sh,.5,brick,cx,h+.1,o+s*(d/2-.25));
    const nt=hi?4:1;for(let k=0;k<nt;k++)E.tr(G,cx-w*.3+k*w*.22,h+.6,o+(k%2?5.4:-1)+(hi?0:4),5+((i+k)%3)*1.6,0,i*7+k);
    if(hi){// 露台、垂藤
     for(let k=1;k<4;k++){const y=k*5.2+(i%2)*1.6;if(y>h-3)break;const bx=cx+(k%2?1.2:-1.2);E.box(G,3.4,.35,1.5,M('#b8b0a0'),bx,y,o+d/2+.7);E.box(G,3.4,.9,.14,M(HC[(i+k)%7]),bx,y+.35,o+d/2+1.4);for(let q=0;q<5;q++){const b=E.put(G,new THREE.IcosahedronGeometry(.42+.12*(q%2),0),M('#4c6b3a',{r:1}),bx-1.4+q*.7,y+1.3,o+d/2+1.1);b.scale.y=.8}for(let q=0;q<3;q++)E.box(G,.35,1+q*.7,.12,M('#5d7f48',{r:1}),bx-1.2+q*1.1,y-.6-q*.7,o+d/2+1.5)}}
    x0+=w});
  // 中段兩座大拱與涼廊
  if(hi){for(const x of[-6.6,-2.4]){E.ext(G,E.arch(-1.7,3.4,2.6,12),.4,M('#3c4650',{r:.4}),x,8.4,9.2);const p=[];for(let k=0;k<=12;k++){const a=k/12*PI;p.push([x+cos(a)*1.85,11+sin(a)*1.85,9.45])}E.tube(G,p,.22,M('#d8cfb8'),5);E.box(G,3.8,.4,.8,brick,x,8,9.4)}}
  // 一樓彩色鼓形陶瓷柱、起伏鋪面
  const cc=['#2f5f96','#c29a34','#9c3f30','#dcd6c4','#3f7a55'];for(let i=0;i<(hi?9:4);i++){const x=-18+i*(hi?4.4:11);if(hi){for(let k=0;k<4;k++)E.lathe(G,[[.3,0],[.5,.2],[.5,.62],[.3,.82]],10,M(cc[(i+k)%5],{r:.35}),x,.2+k*.82,10.6);E.sphere(G,.5,M('#c99b36',{r:.35,m:.5}),x,3.85,10.6,10)}else E.cyl(G,.5,.5,3.6,4,M(cc[i%5]),x,.2,10.6)}
  // 轉角圓塔＋金色洋蔥頂；後方小塔
  const tx=20.6,tz=6.4;E.cylT(G,3.3,25,hi?22:7,hw('tw',10.4,25,31),tx,.2,tz,[10.4,25]);E.cyl(G,3.6,3.5,.6,hi?22:7,brick,tx,25.2,tz);if(hi)for(let i=0;i<8;i++){const a=i/8*PI*2;E.cyl(G,.18,.18,1.9,6,M('#dcd6c4'),tx+cos(a)*2.6,25.8,tz+sin(a)*2.6)}else E.cyl(G,2.4,2.4,1.9,5,M('#6d7680'),tx,25.8,tz);
  const on=[[2.6,0],[3.3,.9],[3.5,1.9],[3,3.1],[1.8,4.3],[.8,5.4],[.35,6.6],[0,8]],gd=E.gold();E.lathe(G,on,hi?24:7,gd,tx,27.7,tz);if(hi)E.ribs(G,on.slice(0,7),12,.07,M('#a87f28',{r:.4,m:.5}),tx,27.7,tz);
  E.cyl(G,1.7,1.7,4.4,hi?14:5,M('#cfc8b6'),-2,27.2,-4);E.lathe(G,on.map(p=>[p[0]*.6,p[1]*.6]),hi?18:6,gd,-2,31.6,-4);
  if(hi){for(let i=0;i<4;i++)E.dome(G,2.6,E.cobble('#a19888'),-14+i*9,.24,15,.22,14);for(const [x,z,h] of[[-22.6,14,9],[11,15.6,8]])E.tr(G,x,.2,z,h)}
 }});
// ---------- 聖史蒂芬大教堂 ----------
const zig=()=>E.M('#ffffff',{r:.5,map:E.tex('st_zig',256,256,(x,w,h)=>{const cs=['#cfc9b4','#4f7a72','#cfc9b4','#c2a24a','#3f4a4c','#cfc9b4','#4f7a72','#c2a24a'];const n=8,u=w/32;for(let j=0;j<32;j++)for(let i=0;i<32;i++){const z=Math.abs((i%16)-8),k=((j+z)%16)>>1;x.fillStyle=cs[k];x.fillRect(i*u,j*u,u,u);const v=E.rng(i+'_'+j)();x.fillStyle=v<.5?`rgba(20,18,16,${.2*(.5-v)*2})`:`rgba(255,255,255,${.14*(v-.5)*2})`;x.fillRect(i*u,j*u,u,u);x.fillStyle='rgba(24,20,18,.26)';x.fillRect(i*u,j*u+u-1.4,u,1.4)}})});
E.add({id:'v_stephan',key:'聖史蒂芬大教堂',city:'v',cat:'bldg',name:'聖史蒂芬大教堂',nameEn:"St. Stephen's Cathedral",
 real:'照片重點：米灰色石材、上部燻黑；南側一支 136 m 的鏤空哥德尖塔，逐層內收、滿布小尖塔；北塔只有 68 m、頂著小銅圓頂；超陡屋頂鋪著鋸齒紋彩瓦（青綠、米白、黃、黑）；側面一排有石雕花格的尖山牆；西立面是羅馬式巨人門與兩座八角異教徒塔。',
 views:[[.55,.1],{az:.75,el:.08,d:150,t:[6,40,10]},[-.8,.2]],
 build(G,hi){const sc='#a59a86',st=E.st(sc,{b:.9}),sp=M('#978c78',{r:.93}),dk=M('#6f675a',{r:.93}),rf=zig(),cop=E.rf('copper'),g=E.gold(),L=84,W=32,Hw=25;
  E.pave(G,118,82,.3,E.cobble('#a8a092'),0,0);
  const side=E.fac('ss_s',12,Hw,hi?20:9,(f,w,h)=>{f.wall(sc,1.6);f.ashlar(0,h,.7,1.4,.15,.16);f.win(w/2,5,5,17.5,{a:2,fr:'#b7ac97',fw:.6,m:'#8d836f',g:[4,3],gl:['#20262d','#39444f']});f.pil(0,1.6,0,h,'#9a8f7b');f.pil(w,1.6,0,h,'#9a8f7b');f.band(1.6,.6,'#b0a48e')});
  E.bx(G,L,Hw,W,side,0,.3,0,0,12);E.roofG(G,L,W+1.4,33,rf,0,Hw+.3,0,0,15,sp);if(hi)for(let i=0;i<21;i++)E.cone(G,.18,1.4,4,g,-L/2+2+i*4,Hw+33.2,0);
  // 東端三個多邊形後殿
  E.cyl(G,9,9,Hw,hi?10:5,st,L/2,.3,0);E.cone(G,9.6,22,hi?10:5,E.rf('slate','#66716a'),L/2,Hw+.3,0);
  // 側面尖山牆、扶壁、小尖塔
  for(let i=0;i<7;i++){const x=-L/2+6+i*12;for(const s of[-1,1]){if(s>0&&Math.abs(x-6)<8)continue;if(s<0&&Math.abs(x-6)<8)continue;if(!hi){if(s>0||i%2)E.ext(G,[[-5,0],[5,0],[0,11]],.8,sp,x,Hw,s*(W/2+.3));continue}
    E.ext(G,[[-5.4,0],[5.4,0],[0,13]],.9,sp,x,Hw-.6,s*(W/2+.5),0,[[[-1.3,2],[1.3,2],[1.3,4.6],[0,6.4],[-1.3,4.6]],[[-3.4,1],[-2.1,1],[-2.1,3.4],[-2.75,4.2]],[[3.4,1],[2.75,4.2],[2.1,3.4],[2.1,1]]]);E.box(G,8.4,9,.3,dk,x,Hw-.6,s*(W/2+.02));for(let k=1;k<7;k++)for(const d of[-1,1])E.cone(G,.24,1.1,4,sp,x+d*(5.4-k*.78),Hw-.6+k*1.86,s*(W/2+.5));E.pinn(G,x,Hw+12,s*(W/2+.5),.4,2.6,sp,null,4)}}
  if(hi)for(let i=0;i<=7;i++)for(const s of[-1,1]){const x=-L/2+i*12;if(Math.abs(x-6)<9)continue;E.box(G,1.8,Hw+2,3,st,x,.3,s*(W/2+1.3));E.box(G,1.3,4,1.3,sp,x,Hw+2,s*(W/2+1.3));E.pinn(G,x,Hw+6,s*(W/2+1.3),.95,6.5,sp,null,6)}
  // 西立面：巨人門、玫瑰窗、異教徒塔
  E.bk(G,9,32,W+2,E.st('#988d79',{b:.8}),-L/2-4,.3,0);E.ext(G,[[-9,0],[9,0],[0,9]],6,sp,-L/2-4,32.3,0,PI/2);const ht=E.fac('ss_h',4,46,hi?14:7,(f,w,h)=>{f.wall('#8f8470',1.5);f.ashlar(0,h,.6,1.2,.14,.16);for(const y of [12,24,33,40]){f.band(y,.5,'#a89c86');f.win(2,y+1.6,1.1,4,{a:1,g:[1,1],m:'#a89c86'})}});
  for(const z of[-11.5,11.5]){E.surf(G,8,1,(u,v)=>{const a=u*PI*2+PI/8;return [-L/2-6+cos(a)*(3.9-v*.5),.3+v*46,z+sin(a)*(3.9-v*.5)]},ht,8,1);E.cone(G,3.9,15,8,E.st('#a59a86',{b:.5}),-L/2-6,46.3,z,PI/8);if(hi){for(let k=0;k<8;k++){const a=k/8*PI*2;E.ext(G,[[-1.2,0],[1.2,0],[0,3]],.3,sp,-L/2-6+sin(a)*3.4,46,z+cos(a)*3.4,a)}E.sphere(G,.45,g,-L/2-6,61.7,z,8)}}
  if(hi){E.box(G,3,13,11,sp,-L/2-9,.3,0);for(let k=0;k<4;k++){const r=4.2-k*.7,p=[];for(let i=0;i<=12;i++){const a=i/12*PI;p.push([-L/2-10.55+k*.05,6.5+sin(a)*r,cos(a)*r])}E.tube(G,[[p[0][0],.3,r],...p,[p[0][0],.3,-r]],.32,k%2?dk:sp,6)}E.ext(G,E.arch(-2.1,4.2,4.4,10),.3,M('#43352a'),-L/2-10.5,.3,0,PI/2);E.ext(G,[[-3.4,0],[3.4,0],[3.4,8],[0,12],[-3.4,8]],.4,M('#2d343c'),-L/2-8.5,16,0,PI/2)}
  // 南塔 136 m：四段內收，每段尖拱大窗、三角花山牆、角上成束小尖塔，最上是鏤空尖頂
  const sx=6,sz=W/2+7.4,tf=(k,w,h)=>E.fac('ss_t'+k,w,h,hi?14:6,(f,a,b)=>{f.wall(k>1?'#8d826e':sc,1.7);f.ashlar(0,b,.7,1.4,.15,.15);f.win(a/2,b*.1,a*.42,b*.78,{a:2,fr:'#b3a791',fw:.5,m:'#857b68',g:[3,5],gl:['#1f242a','#364049']});for(const s of[.12,.88])f.win(a*s,b*.12,a*.1,b*.6,{a:2,fw:.15,g:[1,3],m:'#857b68'});f.band(b-.7,.7,'#a79b85')});
  for(const [k,w,y,h] of [[0,15,0,30],[1,12.4,30,24],[2,9.6,54,20]]){E.bx(G,w,h,w,tf(k,w,h),sx,.3+y,sz);const n=[13,11,10][k];for(const [a,b] of[[-1,-1],[1,-1],[1,1],[-1,1]]){const X=sx+a*w*.5,Z=sz+b*w*.5;if(!hi){E.cone(G,1.1,h*.5+n,3,sp,X,y+h*.6,Z);continue}E.box(G,2.4-k*.4,h+1,2.4-k*.4,sp,X,.3+y,Z,k%2?PI/4:0);E.pinn(G,X,y+h+1,Z,1.3-k*.2,n,sp,null,6);for(const [c,d] of[[-1,0],[1,0],[0,-1],[0,1]])E.pinn(G,X+c*1.2,y+h-1,Z+d*1.2,.5,n*.55,sp,null,4)}
   if(hi)for(let q=0;q<4;q++){const a=q*PI/2;E.ext(G,[[-w*.27,0],[w*.27,0],[0,w*.72]],.7,sp,sx+sin(a)*(w/2+.3),y+h-1.5,sz+cos(a)*(w/2+.3),a,[[[-w*.11,.7],[w*.11,.7],[0,w*.34]]]);E.pinn(G,sx+sin(a)*(w/2+.3),y+h-1.5+w*.7,sz+cos(a)*(w/2+.3),.32,2.4,sp,null,4)}}
  E.cyl(G,3.7,4.6,12,8,E.st('#8d826e',{b:.7}),sx,74.3,sz);if(hi)for(let k=0;k<8;k++){const a=k/8*PI*2+PI/8;E.pinn(G,sx+cos(a)*4.4,80,sz+sin(a)*4.4,.55,13,sp,null,5);E.plane(G,1.6,8,M('#2a3037'),sx+cos(a+PI/8)*4,80.6,sz+sin(a+PI/8)*4,PI/2-a-PI/8)}
  E.cone(G,3.8,47,8,dk,sx,86.3,sz,PI/8);if(hi){E.ribs(G,[[3.85,0],[.12,47]],8,.2,sp,sx,86.3,sz,PI/8);for(let j=1;j<11;j++)for(let k=0;k<8;k++){const a=k/8*PI*2+PI/8,r=3.9*(1-j/12)+.12;E.cone(G,.26,1,4,sp,sx+sin(a)*r,86.3+j*3.9,sz+cos(a)*r)}E.sphere(G,.6,g,sx,133.6,sz,8);E.box(G,.2,2.4,.2,g,sx,134,sz);E.box(G,1.4,.2,.2,g,sx,135.4,sz)}
  // 北塔 68 m
  E.bx(G,13,56,13,tf(0,13,56),sx,.3,-W/2-5.6);E.surf(G,8,1,(u,v)=>{const a=u*PI*2+PI/8;return [sx+cos(a)*4.6,56.3+v*6,-W/2-5.6+sin(a)*4.6]},ht,8,.12);E.turn(G,[[5,0],[4.9,1.4],[3.8,3.6],[1.8,5],[1.2,5.4],[1.2,7.4],[1.5,7.6],[.8,9],[0,10.6]],hi?16:6,cop,sx,62.3,-W/2-5.6,3,1);if(hi)for(const [a,b] of[[-1,-1],[1,-1],[1,1],[-1,1]])E.pinn(G,sx+a*6.2,56.3,-W/2-5.6+b*6.2,.8,6,sp,null,6);
  // 南坡雙頭鷹
  if(hi){const e=E.plane(G,11,13,E.M('#ffffff',{r:.5,map:E.tex('st_eag',128,128,(x,w,h)=>{x.fillStyle='#cfc9b4';x.fillRect(0,0,w,h);x.fillStyle='#33363a';x.beginPath();x.ellipse(64,72,15,30,0,0,7);x.fill();for(const s of[-1,1]){x.beginPath();x.moveTo(64+s*8,56);x.quadraticCurveTo(64+s*40,18,64+s*58,34);x.lineTo(64+s*50,46);x.lineTo(64+s*56,62);x.lineTo(64+s*44,66);x.lineTo(64+s*48,86);x.lineTo(64+s*30,82);x.closePath();x.fill();x.beginPath();x.ellipse(64+s*13,34,8,13,s*.4,0,7);x.fill()}x.fillStyle='#c2a24a';x.fillRect(50,8,28,12);x.fillRect(54,60,20,24)})}),-26,38.6,9.35);e.rotation.x=-.465}
 }});
// ---------- 美泉宮 ----------
E.add({id:'v_schonbrunn',key:'美泉宮',city:'v',cat:'bldg',name:'美泉宮',nameEn:'Schönbrunn Palace',
 real:'照片重點：很長很低的淡黃色宮殿、米白窗框與壁柱，深灰低屋頂，女兒牆上一排雕像；中央段高起來、平頂欄杆、沒有圓頂；正面中央是雙向彎曲大階梯；兩側翼往前包住碎石大庭院與兩座噴泉；門口兩根方尖柱頂上是金鷹。後面花園盡頭的山丘上是白色的凱旋廊柱 Gloriette（中間凱旋門、兩側拱廊、水池倒影）。',
 views:[{az:.2,el:.2,d:230,t:[0,8,20]},[-2.7,.32],{az:.4,el:.06,d:84,t:[0,12,20]}],
 build(G,hi){const y='#d0b578',cr='#e9e1cc',tr=M('#ddd2b6',{r:.9}),wd={m:'#f3eede',fr:cr},f=(k,H,o)=>E.town('sb_'+k,Object.assign({W:5,H,wall:y,fr:cr,g:5.6,gk:'plain',pil:.6,m:'#f3eede'},o)),A=f('a',21,{fl:[7.6,4.2,3.59],w:[{w:.36,h:.62,ped:'seg',y:.16},{w:.3,h:.44},{w:.3,h:.46}]}),C=f('c',25,{fl:[7.6,5.4,3.8,2.59],w:[{w:.4,h:.66,y:.14,ped:'tri',a:1},{w:.34,h:.56,ped:'seg'},{w:.3,h:.46},{w:.26,h:.4}]}),Bw=f('b',15,{fl:[5.4,3.99],w:[{w:.36,h:.6,ped:'flat'},{w:.3,h:.46}]}),rf=E.rf('slate','#5b5f63');
  E.pave(G,196,214,.3,M('#ffffff',{r:1,map:E.tex('sb_gr',64,64,(x,w,h)=>{const r=E.rng('gv');x.fillStyle='#b8ac94';x.fillRect(0,0,64,64);for(let i=0;i<500;i++){x.fillStyle=E.shade('#b8ac94',(r()-.5)*.3);x.fillRect(r()*64,r()*64,1.5,1.5)}})}),0,-6,20);
  // 主樓：兩翼段＋中央高段
  for(const s of[-1,1]){E.bx(G,58,21,24,A,s*48,.3,0,0,5);E.cor(G,58,24,21.3,.8,1.1,tr,s*48,0);E.roofH(G,56,22,3.4,rf,s*48,22.4,0,0,[46,10],5);E.bx(G,20,21.6,30,A,s*82,.3,1,0,5);E.cor(G,20,30,21.9,.8,1.1,tr,s*82,1);E.roofH(G,19,29,4,rf,s*82,23,1,0,[8,18],5)}
  E.bx(G,40,25,28,C,0,.3,1,0,5);E.cor(G,40,28,25.3,.9,1.2,tr,0,1);E.box(G,38,1.6,26,tr,0,26.5,1);E.roofH(G,34,22,2.4,rf,0,27.6,1,0,[24,12],5);
  if(hi){// 女兒牆欄杆、雕像與戰利品
   for(const s of[-1,1]){E.box(G,56,1,.4,tr,s*48,22.4,11.6);for(let i=0;i<9;i++)E.statue(G,s*(22+i*6.6),23.2,11.6,2.3,M('#cfc5ab'),0,{s:i%2?1:-1})}for(let i=0;i<8;i++)E.statue(G,-17.5+i*5,28.1,14,2.6,M('#cfc5ab'),0,{up:i%3===0});
   // 雙向彎曲大階梯、中央陽台
   for(const s of[-1,1])for(let k=0;k<13;k++){const t=k/12,a=t*1.15;E.box(G,1.9,.35+(12-k)*.5,3.4,tr,s*(6.2+sin(a)*10.4),.3,22.4-(1-cos(a))*7,-s*a*.8)}E.box(G,13,.7,8.6,tr,0,6.2,19);for(let i=0;i<4;i++)E.colm(G,-5.4+i*3.6,.3,22.4,.45,5.9,tr,10);for(let i=0;i<3;i++)E.ext(G,E.arch(-1.3,2.6,3,8),.2,M('#5a4a34'),-3.6+i*3.6,.3,15.12);E.box(G,13,1,.3,tr,0,6.9,23.1)}
  else E.roofH(G,24,8,6.2,tr,0,.3,18.6,0,[11,7]);
  // 側翼：包出榮譽庭院
  for(const s of[-1,1]){E.bx(G,18,15,56,Bw,s*83,.3,44,0,5);E.cor(G,18,56,15.3,.6,.9,tr,s*83,44);E.roofH(G,17.6,55,3.6,rf,s*83,16.2,44,0,[4,40],5);if(hi){E.bx(G,40,8,8,Bw,s*52,.3,92,0,5);E.roofH(G,40,8,2.4,rf,s*52,8.3,92,0,[33,.4],5)}}
  // 方尖柱與金鷹、噴泉
  for(const s of[-1,1]){E.box(G,2.8,2.6,2.8,tr,s*10,.3,95);const o=E.cone(G,1.5,14,4,tr,s*10,2.9,95,PI/4);if(hi){const g=E.gold();E.sphere(G,.6,g,s*10,17.2,95,8);const b=E.sphere(G,.6,g,s*10,18.6,95,8);b.scale.y=1.5;for(const k of[-1,1])E.box(G,1.5,1.3,.2,g,s*10+k*.95,18.4,94.8,k*.5);
    E.cyl(G,7,7.3,1.1,32,tr,s*36,.3,54);E.cyl(G,6.5,6.5,.1,32,M('#6fa3b4',{r:.2}),s*36,1.3,54);E.dome(G,2.4,M('#9b9484',{r:.95}),s*36,1.2,54,1,8);E.statue(G,s*36,3,54,3.2,tr,0,{up:1})}}
  if(hi)for(const s of[-1,1])for(const [r,z] of[[24,80],[48,80]])E.lampp(G,s*r,.3,z,5);
  // 後花園花壇、海神噴泉、山丘與 Gloriette（縮近擺放）
  const lw=E.grass('#6b8a4e');for(const s of[-1,1])for(let i=0;i<(hi?2:1);i++){const z=hi?-24-i*17:-32;E.box(G,54,.28,hi?14:30,lw,s*36,.3,z);if(hi){for(const [w,d,c] of[[46,9,'#8a5a63'],[42,6.6,'#b9a05a'],[37,4.2,'#6b8a4e']])E.box(G,w,.12+(46-w)*.02,d,c==='#6b8a4e'?lw:M(c,{r:1}),s*36,.56,z);for(let k=0;k<6;k++)E.cone(G,.9,2.6,7,M('#38543a',{r:1}),s*(11+k*10),.5,z+8)}}
  if(hi){E.cyl(G,9,9.3,1,30,tr,0,.3,-58).scale.x=2;E.cyl(G,8.4,8.4,.1,30,M('#6fa3b4',{r:.2}),0,1.2,-58).scale.x=2;for(let i=0;i<5;i++)E.statue(G,-6+i*3,1.2,-61,i===2?5:3,tr,0,{up:i===2})}
  E.surf(G,hi?36:10,hi?8:3,(u,v)=>{const a=u*PI*2,r=1-v,h=17*Math.pow(sin(v*PI/2),1.5);return [cos(a)*r*88,.2+h,-88+sin(a)*r*(sin(a)>0?25:24.6)]},lw,14,3);
  if(hi)for(let i=0;i<30;i++){const s=i%2?1:-1,r=.34+(i%7)*.085,a=(i/30)*1.9-.95,x=s*cos(a)*r*88,z=-88+sin(a)*r*23;if(Math.abs(x)<13)continue;E.tr(G,x,.2+17*Math.pow(sin((1-r)*PI/2),1.5)-.3,z,8+(i%4)*2,i%5===0?'con':0,i)}
  {const z=-90,y=16.6,wh=M('#d9d2c0',{r:.9});E.box(G,56,1.2,8,wh,0,y,z);if(hi){const ar=E.arcade(20,9,5,2.7,6.6);for(const s of[-1,1]){E.ext(G,ar.pts,5,wh,s*18,y+1.2,z,0,ar.holes);E.cor(G,20.4,5.4,y+10.2,.4,.7,wh,s*18,z);for(let i=0;i<6;i++)E.statue(G,s*(9+i*3.8),y+10.9,z+2.2,1.6,wh,0)}const c=E.arcade(15.4,12,3,3.6,8.4);E.ext(G,c.pts,6.6,wh,0,y+1.2,z,0,c.holes);E.cor(G,15.6,6.8,y+13.2,.5,.9,wh,0,z);E.box(G,9,2.2,5,wh,0,y+14.1,z);E.sphere(G,1,E.gold(),0,y+17,z,8);for(const k of[-1,1])E.box(G,2.2,1,.3,E.gold(),k*1.3,y+16.9,z,k*.4)}
   else{E.face(G,56,10,E.fac('sb_gl',56,10,5,(f,W,H)=>{f.wall('#d9d2c0');for(let i=0;i<11;i++)f.win(4.6+i*4.68,0,3,7.6,{a:1,fw:0,m:'#8d9a88',gl:['#5f6f62','#7d8f78'],g:[1,1],sill:0});f.band(9,.9,'#e6dfcc')}),0,y+1.2,z+3);E.box(G,15,13,6,wh,0,y+1.2,z);E.box(G,55.6,10,5.8,wh,0,y+1.2,z)}}
 }});
// ---------- 藝術史博物館 ----------
E.add({id:'v_khm',key:'藝術史博物館 KHM',city:'v',cat:'bldg',name:'藝術史博物館',nameEn:'Kunsthistorisches Museum',
 real:'1891 年的新文藝復興宮殿。照片重點：米灰色砂岩，底層粗石砌，主樓層大拱窗夾雙柱，上緣欄杆與一整排雕像；中央是深灰色八角肋拱大圓頂、頂上燈亭與雅典娜像，圓頂四角各一座小圓頂亭子；前方瑪麗亞‧特蕾莎廣場有修剪成球形、錐形的黃楊與女皇銅像。',
 views:[[.22,.13],{az:.05,el:.08,d:110,t:[0,26,6]},[-.7,.28]],
 build(G,hi){const c='#bcae92',fr='#d8ccb0',tr=M('#cabd9f',{r:.9}),f=E.town('km_f',{W:5,H:23,wall:c,fr,g:8,gk:'rust',rh:.9,ra:.45,m:'#ddd5c2',fl:[10.4,4.59],w:[{a:1,w:.46,h:.68,y:.12,g:[3,3],key:1,bal:1},{w:.34,h:.44}],pil:.85}),rf=E.rf('slate','#676b6a'),dm=E.rf('lead','#5c6361'),g=E.gold(),bz=M('#4f6156',{r:.55,m:.3});
  E.pave(G,136,112,.3,E.cobble('#aba291'),0,16);
  E.bx(G,124,23,58,f,0,.3,-8,0,5);E.cor(G,124,58,23.3,1,1.4,tr,0,-8);E.roofH(G,120,54,3.4,rf,0,24.6,-8,0,[104,38],5);
  E.bx(G,34,26,6,f,0,.3,23,0,4.86);E.cor(G,34,6,26.3,1,1.4,tr,0,23);for(const s of[-1,1]){E.bx(G,20,24.6,5,f,s*52,.3,22.6,0,5);E.cor(G,20,5,24.9,1,1.3,tr,s*52,22.6)}
  if(hi){for(let i=0;i<7;i++)for(const d of[-.65,.65])E.colm(G,-14.6+i*4.86+d,8.4,26.5,.42,10.6,tr,10,1);E.box(G,34.6,1.6,1.8,tr,0,19,26.6);for(let i=0;i<8;i++)E.statue(G,-15+i*4.3,27.7,25,2.7,tr,0,{up:i%3===1,s:i%2?1:-1});for(const s of[-1,1])for(let i=0;i<6;i++)E.statue(G,s*(21+i*4.2),24.6,20.6,2.3,tr,0,{s});E.box(G,122,.9,.4,tr,0,24.7,20.4);for(const s of[-1,1])for(let i=0;i<4;i++){for(const d of[-.6,.6])E.colm(G,s*52-7.5+i*5+d,8.4,25.6,.4,10.6,tr,8,1)}
   for(let i=0;i<3;i++)E.ext(G,E.arch(-1.6,3.2,3.8,10),.3,M('#43372a'),-4.86+i*4.86,.8,26.06);for(let i=0;i<4;i++)E.box(G,20-i*1.2,.4,5-i,tr,0,.3+i*.15,28.6)}
  // 八角鼓座＋肋拱大圓頂＋燈亭＋雅典娜；四角小圓頂亭
  const oct=E.fac('km_o',10,10,hi?18:9,(f,W,H)=>{f.wall(c);f.win(5,1.8,3.4,6.4,{a:1,fr,fw:.4,g:[3,3],key:1,m:'#ddd5c2'});f.pil(1,1,.8,9,fr);f.pil(9,1,.8,9,fr);f.band(8.9,.9,fr)});E.bk(G,30,3.4,30,E.st(c),0,24.6,-8);E.surf(G,8,1,(u,v)=>{const a=u*PI*2+PI/8;return [cos(a)*12.6,28+v*10,-8+sin(a)*12.6]},oct,8,1);E.mould(G,E.ngon(12.6,8,0,-8,PI/8),[[0,0],[.9,.6],[.9,1.2],[-1,1.2]],tr,38);
  const pr=[[12.3,0],[12,2.6],[10.9,6],[8.8,9.6],[6,12.4],[3.2,14]];E.turn(G,pr,8,dm,0,39.2,-8,8,2,PI/8);if(hi){E.ribs(G,pr.map(p=>[p[0]*1.005,p[1]]),8,.34,M('#7d8480',{r:.6,m:.2}),0,39.2,-8,PI/8);for(let i=0;i<8;i++){const a=i/8*PI*2;E.cyl(G,1,1,.5,10,M('#8d8f82'),sin(a)*10.4,43.4,-8+cos(a)*10.4).rotation.set(PI/2-.35,0,-a,'YXZ')}}
  E.cyl(G,3.2,3.4,1,8,tr,0,53,-8);if(hi)for(let i=0;i<8;i++){const a=i/8*PI*2;E.cyl(G,.28,.28,4,6,tr,cos(a)*2.4,54,-8+sin(a)*2.4)}E.cyl(G,1.7,1.7,4,hi?8:5,M('#5d676a',{r:.4}),0,54,-8);E.turn(G,[[3,0],[2.6,1.2],[1.2,2.4],[.6,3.2],[0,3.8]],hi?12:6,dm,0,58,-8);if(hi)E.statue(G,0,61.4,-8,3.6,bz,0,{up:1});else E.cone(G,.5,3.6,3,bz,0,61.4,-8);
  for(const [a,b] of[[-1,-1],[1,-1],[1,1],[-1,1]]){const x=a*12.6,z=-8+b*12.6;E.bk(G,5,6,5,E.st(c),x,28,z);if(hi){E.cor(G,5,5,34,.35,.6,tr,x,z);E.plane(G,1.8,3.6,M('#39444d'),x,30.8,z+b*2.53,b>0?0:PI);E.plane(G,1.8,3.6,M('#39444d'),x+a*2.53,30.8,z,a*PI/2)}E.turn(G,[[3,0],[2.8,1.4],[1.8,3],[.7,3.8],[.7,5],[0,6.6]],hi?12:5,dm,x,34.4,z,3,1)}
  // 瑪麗亞‧特蕾莎廣場
  const lw=E.grass('#6b8a4e');for(const s of[-1,1]){E.box(G,50,.25,24,lw,s*34,.3,52);if(hi){E.box(G,30,.12,6,M('#8a5a63',{r:1}),s*34,.5,52);for(let i=0;i<5;i++){const x=s*(12+i*11);E.cone(G,2.1,5.4,12,M('#3f5c38',{r:1}),x,.5,61);const b=E.bu(G,2.3,x,2.2,43.4);b.scale.y=.9}}else E.cone(G,2.4,5.4,5,M('#3f5c38',{r:1}),s*22,.5,58)}
  E.bk(G,9,3,9,E.st('#a59a86'),0,.3,52);E.bk(G,5,6,5,E.st('#a59a86'),0,3.3,52);if(hi){E.cor(G,5,5,9.3,.4,.6,tr,0,52);E.statue(G,0,9.9,52,5.4,bz,0,{up:1});E.box(G,2,2.4,2,bz,0,9.9,51.2);for(const [a,b] of[[-1,-1],[1,-1],[1,1],[-1,1]])E.horse(G,a*4.6,2.2,52+b*4.6,3.4,bz,a>0?.7:-.7,0);for(let i=0;i<4;i++){const a=i*PI/2;E.statue(G,sin(a)*3.4,3.3,52+cos(a)*3.4,2.8,bz,a)}}else E.cone(G,1.6,6,4,bz,0,9.3,52);
 }});
// ---------- Café Central ----------
E.add({id:'v_central',key:'Café Central',city:'v',cat:'rest',name:'Café Central',nameEn:'Café Central (Palais Ferstel)',
 real:'Herrengasse／Strauchgasse 轉角的費斯特宮。照片重點：灰白石材的仿威尼斯立面，一樓高大半圓拱（粗石拱圈），拱裡深色招牌「CAFE CENTRAL」；二樓三連拱窗外是托石撐起的厚重石陽台，柱間站著一排雕像；再上兩層也是成組圓拱窗；頂上深出挑的托座簷口；轉角斜切。',
 views:[[.5,.12],{az:.12,el:.06,d:30,t:[0,8,5]},[-.5,.25]],
 build(G,hi){const c='#b9b1a2',fr='#d2cabb',tr=M('#c4bbab',{r:.9}),bay=5,f=E.fac('cn_f',bay,24,hi?26:16,(f,W,H)=>{f.wall(c,1.3);f.rust(.6,7.4,.75,.4);f.win(W/2,.5,3.2,6.2,{a:1,fr,fw:.55,m:'#3a322c',g:[3,3],gl:['#4a3e32','#8f7350'],sill:0,key:1});f.band(7.5,.6,fr);for(let i=0;i<3;i++)f.win(W/2+(i-1)*1.25,9.7,.95,3.6,{a:1,fr,fw:.16,m:'#5d564c',g:[1,3],sill:0});f.pil(.25,.5,9,14.2,fr);f.pil(W-.25,.5,9,14.2,fr);f.band(14.4,.45,fr);for(let i=0;i<3;i++)f.win(W/2+(i-1)*1.25,15.9,.95,2.7,{a:1,fr,fw:.16,m:'#5d564c',g:[1,2]});f.band(19.3,.35,fr);for(let i=0;i<2;i++)f.win(W/2+(i-.5)*1.7,20.2,1,2.2,{a:1,fr,fw:.16,m:'#5d564c'});f.fade(H-1.4,1.4,.42,0)}),wd=M('#4a3a2c');
  E.pave(G,31.4,28.4,.25,E.cobble('#9d958a'),0,.2);
  // 主體＋轉角斜切
  const P=[[-13,-10.5],[13,-10.5],[13,7],[9.4,10.6],[-13,10.6]];const L=P.map((p,i)=>{const q=P[(i+1)%5];return Math.hypot(q[0]-p[0],q[1]-p[1])});P.forEach((p,i)=>{const q=P[(i+1)%5],mx=(p[0]+q[0])/2,mz=(p[1]+q[1])/2,ry=Math.atan2(q[0]-p[0],q[1]-p[1]);const a=Math.atan2(-(q[1]-p[1]),q[0]-p[0]);E.face(G,L[i],24,f,mx,.2,mz,a+PI,Math.max(1,Math.round(L[i]/bay)),1)});
  E.mould(G,P,hi?[[0,0],[.4,.3],[.5,.9],[1.3,1.2],[1.4,1.9],[-.6,1.9]]:[[0,0],[1.3,1.2],[1.4,1.9],[-.6,1.9]],tr,24.2);E.roofH(G,26,21,3.2,E.rf('slate','#5f6468'),0,26,0,0,[16,11],4);E.mould(G,P,[[0,0],[.35,.2],[.35,.5],[0,.5]],tr,7.6);
  if(hi){const co=[];for(let i=0;i<24;i++)E.box(G,.4,.7,.9,tr,-12.4+i*.95,24,11);for(let i=0;i<20;i++)E.box(G,.9,.7,.4,tr,13.4,24,-10+i*.9);
   for(let i=0;i<4;i++){const x=-10.2+i*5.6*.93;E.box(G,4,.4,1.5,tr,x,9,11.3);for(let k=0;k<9;k++)E.cyl(G,.09,.12,.75,6,tr,x-1.8+k*.45,9.4,11.9);E.box(G,4,.18,.3,tr,x,10.15,11.9);for(const s of[-1,1]){E.box(G,.45,1,1.2,tr,x+s*1.5,8,11.1);E.statue(G,x+s*2.55,10,11,2.3,tr,0,{s})}}
   for(let i=0;i<3;i++){const z=-7.5+i*5.8;E.box(G,1.5,.4,4,tr,13.7,9,z);E.box(G,.2,.9,4,tr,14.3,9.4,z)}
   for(let i=0;i<3;i++){const x=-9+i*6;E.cyl(G,.55,.55,.06,14,M('#d9d2c2'),x,1,13);E.cyl(G,.05,.05,.8,5,M('#3d3a36'),x,.25,13);for(const a of[-1,1]){E.box(G,.42,.06,.42,wd,x+a*.9,.7,13);E.box(G,.05,.5,.42,wd,x+a*1.1,.7,13)}}for(const x of[-11.8,2.6])E.lampp(G,x,.25,13.4,4)}
  E.plane(G,3.3,.75,M('#ffffff',{map:E.tex('cn_s',256,64,(x,w,h)=>{x.fillStyle='#23262a';x.fillRect(0,0,w,h);x.fillStyle='#efe7d2';x.textAlign='center';x.textBaseline='middle';x.font='bold 36px Georgia,serif';x.fillText('CAFE CENTRAL',w/2,h/2+2)})}),11.33,4.7,8.93,PI/4);E.plane(G,3.1,.7,M('#ffffff',{map:E.tex('cn_s',256,64,()=>{})}),1.0,4.9,10.72);
 }});
// ---------- Figlmüller ----------
E.add({id:'v_figl',key:'Figlmüller Wollzeile',city:'v',cat:'rest',name:'Figlmüller',nameEn:'Figlmüller (Wollzeile 5)',
 real:'1905 年創立的炸豬排老店，店在 Wollzeile 5 老房子的窄通道裡。照片重點：淺灰綠與深綠相間的木造店面、大片玻璃、鑄鐵花格，門邊有玻璃菜單框，橢圓形鐵藝吊牌；上面是米白灰泥老屋、整齊的白框窗、陶瓦屋頂；通道是拱形穿堂。',
 views:[[.25,.1],{az:.12,el:.05,d:22,t:[0,4,4]},[-.6,.25]],
 build(G,hi){const c='#d5c9ac',fr='#e9e0ca',f=E.town('fg_f',{W:2.9,H:20.6,wall:c,fr,g:5.2,gk:'plain',gc:'#c9bc9d',fl:[4.2,3.9,3.7,3.59],w:[{ped:'seg',w:.4,h:.56,m:'#f4f0e4'},{ped:'flat',w:.4,h:.54,m:'#f4f0e4'},{w:.38,h:.52,m:'#f4f0e4'},{w:.36,h:.48,m:'#f4f0e4'}]}),tr=M(fr,{r:.9}),dg=M('#1f4d3a',{r:.6}),sg=M('#8fa58c',{r:.7});
  E.pave(G,20.4,18.6,.25,E.cobble('#948b7e'),0,1.2);
  E.bx(G,17.4,20.6,12,f,0,.2,-1.6,0,2.9);E.cor(G,17.4,12,20.8,.6,.9,tr,0,-1.6);E.roofG(G,17.8,12.8,5,E.rf('clay','#7d4a3a'),0,21.6,-1.6,0,3.4,M(c));E.cor(G,17.4,12,5.3,.22,.35,tr,0,-1.6,0);
  // 店面（深綠木框＋淺灰綠柱）與拱形穿堂
  const shop=E.fac('fg_s',9.6,4.4,hi?50:22,(f,W,H)=>{f.R(0,0,W,H,'#1f4d3a');f.R(0,3.55,W,.85,'#17402f');for(const x of [.35,3.1,5.4,9.25])f.R(x-.3,0,.6,3.55,'#8fa58c');for(const x of[.35,3.1,5.4,9.25])f.R(x-.14,.4,.28,2.8,'#a6b8a0');f.win(1.72,.95,1.95,2.45,{fw:0,m:'#b08a5a',g:[2,2],gl:['#4a3626','#96744a'],sill:0});f.win(7.3,.95,3.1,2.45,{fw:0,m:'#b08a5a',g:[3,2],gl:['#4a3626','#96744a'],sill:0});f.win(4.25,.05,1.5,3.35,{fw:0,m:'#7a5230',g:[2,3],gl:['#4a3626','#8f6a40'],sill:0});f.R(.7,.15,2.1,.6,'#2a6048');f.R(5.75,.15,3.15,.6,'#2a6048');f.text('Figlmüller',W/2,3.98,.62,'#e7dcb4','italic bold');f.line([[.2,3.55],[W-.2,3.55]],'#c9b46a',.05)});
  E.box(G,9.8,4.5,.5,dg,3.3,.2,4.5);E.face(G,9.7,4.4,shop,3.3,.25,4.78);
  E.ext(G,E.arch(-1.8,3.6,2.8,hi?12:4),.12,M('#2d2620'),-5.2,.2,4.43);
  if(hi){const p=[];for(let k=0;k<=12;k++){const a=k/12*PI;p.push([-5.2+cos(a)*1.95,3+sin(a)*1.95,4.5])}E.tube(G,[[-3.25,.2,4.5],...p,[-7.15,.2,4.5]],.2,tr,6);E.sphere(G,.24,M('#f3e2b4',{em:'#5a4418'}),-5.2,3.9,4.7,8);E.box(G,9.9,.25,.8,dg,3.3,4.7,4.7);// 菜單框、鐵花格、桌椅、盆栽
   E.box(G,.6,.9,.08,M('#7a5230'),5.3+.01,1.6,4.84);E.box(G,.46,.74,.04,M('#efe9d8'),5.31,1.68,4.9);for(let i=0;i<7;i++)E.seg(G,[-.25+i*.32,3.35,4.86],[-.25+i*.32,2.9,4.86],.02,M('#25322a'),3);const wd=M('#6b4630');for(let i=0;i<2;i++){const x=1.4+i*4;E.box(G,1.3,.08,1,M('#e9e2d0'),x,.95,7);E.box(G,.1,.7,.1,wd,x,.25,7);for(const s of[-1,1]){E.box(G,.45,.06,.8,wd,x+s*1.05,.7,7);E.box(G,.06,.55,.8,wd,x+s*1.28,.72,7)}}for(const x of[-2.6,8.4]){E.cyl(G,.35,.28,.6,10,M('#8a5a42'),x,.25,5.6);const b=E.bu(G,.5,x,1.25,5.6)}}
  // 橢圓鐵藝吊牌
  E.seg(G,[-2.3,5.7,4.4],[-2.3,5.7,6.2],.05,M('#2d322e'),4);{const m=M('#ffffff',{ds:true,map:E.tex('fg_o',128,96,(x,w,h)=>{x.fillStyle='#1f4d3a';x.fillRect(0,0,w,h);x.strokeStyle='#d9c27a';x.lineWidth=4;x.beginPath();x.ellipse(64,48,56,40,0,0,7);x.stroke();x.fillStyle='#efe3b6';x.font='italic bold 26px Georgia,serif';x.textAlign='center';x.textBaseline='middle';x.fillText('Figlmüller',64,48)})}),d=E.disc(G,.75,m,-2.3,4.8,5.6,PI/2,hi?24:8);d.scale.y=.78}
 }});
// ---------- Café Sacher ----------
E.add({id:'v_sacher',key:'Café Sacher',city:'v',cat:'rest',name:'Café Sacher',nameEn:'Café Sacher (Hotel Sacher)',
 real:'國家歌劇院後方的薩赫飯店，六層。照片重點：灰米色歷史主義立面，逐層壁柱與三角、弧形窗楣，中央段有整排白石欄杆陽台、插著旗子；門口是深色弧形雨庇、金字「HOTEL SACHER」，兩旁石像；一樓咖啡廳是酒紅色遮陽篷與暖黃櫥窗。',
 views:[[.45,.1],{az:.1,el:.06,d:34,t:[0,7,5]},[-.45,.25]],
 build(G,hi){const c='#b8ac94',fr='#d6ccb6',tr=M('#cdc2aa',{r:.9}),bay=3.6,f=E.town('sc_f',{W:bay,H:25,wall:c,fr,g:5.6,gk:'arch',gw:.68,gm:'#4a2f24',ggl:['#4f4032','#a08058'],rh:.7,ra:.3,fl:[4.8,4.4,3.9,3.4,2.89],w:[{ped:'tri',w:.4,h:.6,bal:1},{ped:'seg',w:.38,h:.58},{ped:'flat',w:.36,h:.56},{w:.34,h:.54},{w:.3,h:.44}],pil:.5,m:'#ece6d6'}),red=M('#6f1f2a',{r:.85,ds:true}),g=E.gold();
  E.pave(G,34,28.4,.25,E.cobble('#9d958a'),0,.4);
  E.bx(G,28.8,25,19,f,0,.2,-1.4,0,bay);E.cor(G,28.8,19,25.2,.9,1.2,tr,0,-1.4);E.roofH(G,28.6,18.8,4.4,E.rf('slate','#565c62'),0,26.4,-1.4,0,[22,12],4);E.cor(G,28.8,19,5.6,.3,.45,tr,0,-1.4,0);E.cor(G,28.8,19,18.6,.35,.4,tr,0,-1.4,0);
  // 中央凸出段：欄杆陽台
  if(hi){for(const y of[6,10.8,15.2]){E.box(G,10.8,.35,1.3,tr,0,y,8.7);for(let i=0;i<20;i++)E.cyl(G,.09,.13,.75,6,tr,-5.1+i*.54,y+.35,9.2);E.box(G,10.8,.18,.3,tr,0,y+1.1,9.2);for(let i=0;i<4;i++)E.box(G,.4,.8,1,tr,-4.8+i*3.2,y-.8,8.6)}
   for(let i=0;i<5;i++){const x=-4.6+i*2.3,fl=[['#9c2b2b','#e6dfce','#9c2b2b'],['#26407a','#26407a','#26407a'],['#7a1f2a','#7a1f2a','#c9a23a'],['#e6dfce','#9c2b2b','#e6dfce'],['#9c2b2b','#e6dfce','#9c2b2b']][i];E.seg(G,[x,11.6,9.3],[x,13.4,11],.04,M('#d9c27a'),4);fl.forEach((q,k)=>{E.box(G,.42,1.7,.06,M(q,{r:.9}),x-.42+k*.42,11.7,10.55)})}}
  // 弧形雨庇
  const cp=M('#262a2c',{r:.5});E.box(G,6.4,.9,2.6,cp,0,4.3,9.3);E.plane(G,5.6,.75,M('#ffffff',{map:E.tex('sc_s',256,40,(x,w,h)=>{x.fillStyle='#262a2c';x.fillRect(0,0,w,h);x.fillStyle='#d9b45c';x.textAlign='center';x.textBaseline='middle';x.font='bold 28px Georgia,serif';x.fillText('HOTEL SACHER',w/2,h/2+1)})}),0,4.75,10.62);
  // 酒紅遮陽篷（側邊有擋布，不是一片平板）
  for(const [x0,x1] of [[-14.2,-3.7],[3.7,14.2]]){const w=x1-x0,cx=(x0+x1)/2;const P=[[0,0],[1.7,-1.1],[1.7,-1.5]];const p=[],u=[];const q=(a,b)=>{const A=[x0,4.9+a[1],8.15+a[0]],B=[x1,4.9+a[1],8.15+a[0]],C=[x1,4.9+b[1],8.15+b[0]],D=[x0,4.9+b[1],8.15+b[0]];[A,D,C,A,C,B].forEach(v=>{p.push(...v);u.push(.5,.5)})};q(P[0],P[1]);q(P[1],P[2]);E.put(G,E.geo(p,u),red,0,0,0);if(hi)for(const x of[x0,x1]){E.put(G,E.geo([x,4.9,8.15,x,3.4,9.85,x,3.8,9.85,x,4.9,8.15,x,3.4,8.15,x,3.4,9.85],Array(12).fill(.5)),red,0,0,0)}
   E.plane(G,3.4,.42,M('#ffffff',{map:E.tex('sc_c',256,32,(c,w,h)=>{c.fillStyle='#6f1f2a';c.fillRect(0,0,w,h);c.fillStyle='#e2c479';c.textAlign='center';c.textBaseline='middle';c.font='italic bold 28px Georgia,serif';c.fillText('Café Sacher',w/2,h/2+1)})}),cx,3.6,9.9)}
  if(hi){const wd=M('#7a4a34');for(const s of[-1,1]){E.box(G,1,1.2,1,tr,s*3.6,.25,9.6);E.statue(G,s*3.6,1.45,9.6,1.7,tr,0,{s});for(let i=0;i<3;i++){const x=s*(5.6+i*3);E.cyl(G,.5,.5,.06,14,M('#efe9da'),x,1,11);E.cyl(G,.05,.05,.8,5,M('#3d3a36'),x,.25,11);for(const a of[-1,1]){E.box(G,.42,.06,.42,wd,x+a*.8,.7,11);E.box(G,.05,.5,.42,wd,x+a*1,.7,11)}}E.lampp(G,s*15.6,.25,11.6,4.4)}
   for(let i=0;i<6;i++){const x=-11.4+i*4.56;E.box(G,1.3,1.8,1.6,tr,x,26.6,6.6);E.roofG(G,1.9,1.6,.8,E.rf('slate','#565c62'),x,28.4,6.6,PI/2)}}
 }});
})();
