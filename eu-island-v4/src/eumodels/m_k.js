// 布拉提斯拉瓦（照實景重畫）：照實景照片與實際尺寸（公尺）
(function(){const E=EU,M=E.M,PI=Math.PI,sin=Math.sin,cos=Math.cos;
// ---------- 米歇爾門 ----------
E.add({id:'k_michael',key:'米歇爾門',city:'k',cat:'spot',name:'米歇爾門',nameEn:"Michael's Gate",
 real:'中世紀城牆唯一留下的城門，塔高 51 m。照片重點：白灰泥方塔，正面只有一列小窗，往上收成八角形鐘面層、外圍一圈欄杆走廊，頂上是分好幾節的銅綠洋蔥頂，最上面是金色的聖米迦勒像；底下是拱形城門通道，兩側緊貼米歇爾街的白、綠、粉色老屋。',
 views:[[.18,.1],{az:.1,el:.12,d:56,t:[0,34,0]},[-.7,.25]],
 build(G,hi){const w='#d8d3c6',fr='#ebe6da',tr=M('#dcd6c8',{r:.9}),cop=E.rf('copper','#639b86'),g=E.gold();
  E.pave(G,40,34,.25,E.cobble('#a0988a'),0,0);
  const tf=E.fac('mg_t',9,27,hi?16:9,(f,W,H)=>{f.wall(w,1.2);f.win(W/2,0,4.4,6.6,{a:1,fr:'#b3a994',fw:.55,gl:['#2b2824','#55503f'],m:'#55503f',g:[1,1],sill:0});for(const [x,y] of[[4.5,9],[4.5,13.4],[4.5,17.8],[4.5,22]])f.win(x,y,1.15,1.9,{fr:'#e6e0d2',fw:.2,m:'#8f9698'});for(let i=0;i<14;i++)for(const s of[0,1])f.R(s?W-.9-(i%2)*.4:0,i*1.95,.9+(i%2)*.4,1.75,'rgba(120,110,92,.2)');f.band(26,.9,fr)}),side=E.town('mg_s',{W:4.5,H:27,wall:w,fr,g:7,gk:'',fl:[5,5,5,4.99],w:[{w:.2,h:.34}]});
  E.bk(G,9,27,9,E.st(w),0,.2,0);E.face(G,9.02,27,tf,0,.2,4.52);E.face(G,9.02,27,tf,0,.2,-4.52,PI);for(const s of[-1,1])E.face(G,9,27,side,s*4.52,.2,0,s*PI/2,2,1);
  E.cor(G,9,9,27.2,.8,1,tr,0,0);// 欄杆走廊
  const rl=M('#6f7a76',{r:.6,ds:true});if(hi){for(const [a,b,r] of[[0,4.9,0],[0,-4.9,0],[4.9,0,1],[-4.9,0,1]]){E.box(G,r?.08:9.9,.09,r?9.9:.08,rl,a,29.2,b);for(let i=0;i<18;i++){const t=-4.8+i*.565;E.box(G,.05,1,.05,rl,r?a:t,28.2,r?t:b)}}}
  // 八角鐘面層
  const oct=E.fac('mg_o',3.4,9.6,hi?26:14,(f,W,H)=>{f.wall(w,1);f.pil(.2,.4,.2,H,fr);f.pil(W-.2,.4,.2,H,fr);f.win(W/2,1,1.1,2.8,{a:1,fr:'#e6e0d2',m:'#8f9698'});f.circ(W/2,6.9,1.35,'#c9a24a');f.circ(W/2,6.9,1.22,'#e9e4d6');for(let i=0;i<12;i++){const a=i/12*PI*2;f.circ(W/2+cos(a)*1,6.9+sin(a)*1,.08,'#33373b')}f.line([[W/2,6.9],[W/2+.5,7.35]],'#33373b',.09);f.line([[W/2,6.9],[W/2-.25,7.75]],'#33373b',.07);f.band(H-.5,.5,fr)});
  E.surf(G,8,1,(u,v)=>{const a=u*PI*2+PI/8;return [cos(a)*4.1,28.2+v*9.6,sin(a)*4.1]},oct,8,1);E.mould(G,E.ngon(4.1,8,0,0,PI/8),[[0,0],[.7,.5],[.7,.9],[-.6,.9]],tr,37.8);
  E.turn(G,[[4.5,0],[4.4,.5],[3.7,1.2],[2.5,1.8],[2.3,2.4],[3.1,3.1],[3.2,4],[2.5,5.1],[1.5,5.7],[1.4,6.3],[2.1,6.9],[2.15,7.7],[1.4,8.7],[.75,9.3],[.7,9.9],[1.05,10.3],[.8,11],[.3,11.8],[.22,13],[0,13.2]],hi?20:7,cop,0,38.7,0,4,3);
  E.sphere(G,.4,g,0,52,0,hi?10:4);if(hi){E.statue(G,0,52.3,0,2,g,0,{up:1});for(const s of[-1,1])E.box(G,.7,1.1,.12,g,s*.5,53.2,-.15,s*.4);E.seg(G,[.5,52.4,.4],[.5,55.2,.3],.05,g,4)}else E.cone(G,.4,2,3,g,0,52.3,0);
  // 兩側老屋
  const hs=[['#c9d0b6',-9.8,10.6,15.5,1.5],['#d9cdb2',-16.4,3.4,13,.4],['#d6d1c4',9.8,10.6,14.5,1],['#cfa99a',16.4,3.4,16,1.8]];hs.forEach(([c,x,L,H,z],i)=>{const f=E.town('mg_h'+i,{W:L>9?2.65:3.4,H,wall:c,fr:'#ece6d8',g:4.4,gk:i%2?'shop':'arch',gm:'#5a4636',fl:[4,H>14.8?3.8:4.59,...(H>14.8?[H-12.21]:[])],w:[{ped:'flat',w:.4,h:.56},{w:.38,h:.52},{w:.34,h:.46}],m:'#f2eee2'});E.bx(G,L,H,12,f,x,.2,z,0,L>9?2.65:3.4);E.cor(G,L,12,H+.2,.45,.6,tr,x,z);E.roofG(G,L,12.8,5.2,E.rf('clay'),x,H+.8,z,0,3.4,M(c));if(hi&&L>9)for(let k=0;k<2;k++){E.box(G,1.2,1.4,1.8,M(c),x-2.4+k*4.8,H+2,z+4.4);E.roofG(G,2,1.6,.8,E.rf('clay'),x-2.4+k*4.8,H+3.4,z+4.4,PI/2)}});
  if(hi){for(const [x,z] of[[-4.2,12],[4.6,12.4]])E.lampp(G,x,.25,z,4.6);const wd=M('#6b4630');for(const s of[-1,1])for(let i=0;i<2;i++){const x=s*(8+i*4.4),z=11.6;E.cyl(G,.5,.5,.06,14,M('#ded7c6'),x,1,z);E.cyl(G,.05,.05,.8,5,M('#3d3a36'),x,.25,z);for(const a of[-1,1])E.box(G,.42,.95,.42,wd,x+a*.85,.25,z)}for(const [x,z,c] of[[-1,9,'#4b5a6b'],[.8,10.6,'#7c5348'],[1.8,14,'#5c6650'],[-2.6,14.6,'#6a5d72']])E.statue(G,x,.25,z,1.74,M(c),x)}
 }});
// ---------- 藍色教堂 ----------
E.add({id:'k_blue',key:'藍教堂',city:'k',cat:'spot',name:'藍教堂（聖伊莉莎白教堂）',nameEn:'Blue Church (St. Elizabeth)',
 real:'1913 年 Lechner 設計的匈牙利新藝術教堂。照片重點：粉藍牆面、白色滾邊與波浪形飾線，屋頂是較深的藍色釉瓦、屋脊白色；右前方獨立的圓柱形鐘塔（36.8 m）：下段粉藍圓柱、上段開口拱廊、鐘面、藍瓦小尖頂與雙十字；正面是弧形山牆、門上方圓形馬賽克；門前兩根白柱，四周是草坪。',
 views:[[.5,.12],{az:.2,el:.08,d:42,t:[0,10,6]},[-.7,.25]],
 build(G,hi){const b='#a9bfd2',wt='#e4e8ea',tr=M('#dfe4e6',{r:.88}),rf=E.rf('slate','#55799c'),f=E.fac('bl_f',4.4,11,hi?28:16,(f,W,H)=>{f.wall(b,.8);f.R(0,0,W,1.1,'#8fa6ba');f.win(W/2,3,1.7,5.2,{a:1,fr:wt,fw:.3,m:'#e4e8ea',g:[2,4],gl:['#3f566b','#7e9ab0']});const p=[];for(let i=0;i<=20;i++)p.push([W*i/20,9.6+Math.abs(sin(i/20*PI*2))*.45]);f.line(p,wt,.16);f.line(p.map(q=>[q[0],q[1]+.35]),wt,.1);for(let i=0;i<4;i++)f.circ(W*(i+.5)/4,9.1,.16,'#5d86ad');f.pil(0,.7,0,H,wt);f.pil(W,.7,0,H,wt);f.fade(H-.8,.8,.3,0)});
  E.box(G,34,.3,42,E.grass('#6f9152'),0,0,0);E.pave(G,8,14,.34,E.cobble('#b0a898'),0,14);
  // 主殿：圓弧轉角、半圓屋頂
  E.bx(G,14,11,26,f,0,.3,-2,0,4.4);const roof=(w,L,h,x,y,z,ry,n)=>{E.surf(G,n,1,(u,v)=>{const a=PI*(1-u),q=Math.pow(sin(a),.8);return [cos(a)*w/2,q*h,(v-.5)*L]},rf,w/3,L/3,x,y,z,ry)};
  E.cor(G,14,26,11.3,.5,.5,tr,0,-2);roof(14.8,27,8,0,11.6,-2,0,hi?16:6);E.bx(G,18.6,9.5,8,f,0,.3,-6,0,4.4);roof(8.6,19.6,5.6,0,9.8,-6,PI/2,hi?14:5);
  E.cyl(G,5.4,5.4,9.5,hi?18:7,M(b,{r:.9}),0,.3,-15);E.turn(G,[[5.9,0],[5.6,1.4],[4,4],[1.6,5.8],[0,6.3]],hi?18:7,rf,0,9.8,-15,6,2);if(hi){E.tube(G,Array.from({length:12},(_,i)=>[0,19.75,-15+i*2.43]),.16,tr,6);for(const [x,z] of[[0,11.3]])E.cone(G,.2,1.2,6,tr,x,20,z)}
  // 正面弧形山牆（白色滾邊、圓形馬賽克、門廊）
  const gp=n=>{const p=[[-7.6,0],[7.6,0],[7.6,11]];for(let i=0;i<=n;i++){const t=i/n,a=t*PI;p.push([cos(a)*7.1*(1-.05*sin(a*4)),11.4+Math.pow(sin(a),.85)*9.2])}p.push([-7.6,11]);return p};
  E.ext(G,gp(hi?28:8),1,M(b,{r:.9}),0,.3,11.4);if(hi){E.tube(G,gp(28).slice(2).map(p=>[p[0],p[1]+.3,11.5]),.34,tr,6);E.tube(G,gp(28).slice(3,-1).map(p=>[p[0]*.84,p[1]*.94+.2,11.95]),.12,tr,5)}
  E.facS(G,gp(hi?28:8).map(p=>[p[0]*.93,p[1]*.955]),-6.8,13.6,18.6,E.fac('bl_g',13.6,18.6,hi?26:12,(f,W,H)=>{f.wall(b,.7);f.R(0,0,W,1.1,'#8fa6ba');f.win(W/2,.4,3,5.8,{a:1,fr:wt,fw:.5,m:'#5a4a3c',g:[2,3],gl:['#4a3a2e','#6b5644'],sill:0});f.circ(W/2,10.7,2.15,wt);f.circ(W/2,10.7,1.85,'#4f7396');f.circ(W/2,10.9,1.1,'#c79f52');f.R(W/2-.45,9.3,.9,1.8,'#7f4a4a');f.circ(W/2,11.5,.34,'#dcbf9a');for(let i=0;i<16;i++){const a=i/16*PI*2;f.circ(W/2+cos(a)*2.6,10.7+sin(a)*2.6,.16,'#5d86ad')}for(const x of[2.4,W-2.4])f.win(x,3,1.5,4.4,{a:1,fr:wt,fw:.26,m:wt,g:[2,3],gl:['#3f566b','#7e9ab0']});for(let k=0;k<2;k++){const p=[];for(let i=0;i<=40;i++)p.push([W*i/40,7.5+k*.45+Math.abs(sin(i/40*PI*7))*.4]);f.line(p,wt,.13)}for(let i=0;i<9;i++)f.circ(1.2+i*1.4,14.4+sin(i)*.0,.17,'#5d86ad')}),0,.32,11.93);
  if(hi){for(const s of[-1,1]){E.cyl(G,.42,.5,5.6,14,tr,s*2.6,.3,13.6);E.sphere(G,.6,M('#6f97bb'),s*2.6,6.2,13.6,12)}E.surf(G,12,1,(u,v)=>{const a=PI*(1-u);return [cos(a)*3.3,5.9+sin(a)*1.7,11.9+v*2.3]},rf,3,1);const p=[];for(let i=0;i<=12;i++){const a=i/12*PI;p.push([cos(a)*3.3,5.9+sin(a)*1.7,14.2])}E.tube(G,p,.2,tr,6);E.box(G,7,.35,3,tr,0,.3,13.4)}
  // 圓柱形鐘塔
  const tx=11.6,tz=9.4;E.cylT(G,3.1,22,hi?26:9,E.fac('bl_t',4.87,22,hi?20:12,(f,W,H)=>{f.wall(b,.7);f.R(0,0,W,1.1,'#8fa6ba');for(const y of[4,9.5])f.win(W/2,y,1.1,3.6,{a:1,fr:wt,fw:.24,m:wt,g:[1,3],gl:['#3f566b','#7e9ab0']});f.circ(W/2,17.6,1.25,wt);f.circ(W/2,17.6,1.05,'#dfe6ea');for(let i=0;i<12;i++){const a=i/12*PI*2;f.circ(W/2+cos(a)*.82,17.6+sin(a)*.82,.07,'#3a4a5a')}f.line([[W/2,17.6],[W/2+.5,17.9]],'#3a4a5a',.09);f.line([[W/2,17.6],[W/2,18.3]],'#3a4a5a',.07);for(const y of[14.2,20.6]){const p=[];for(let i=0;i<=20;i++)p.push([W*i/20,y+Math.abs(sin(i/20*PI*3))*.5]);f.line(p,wt,.15)}}),tx,.3,tz,[4.87,22]);
  for(const [y,p] of[[22.3,.35],[28.4,.35]])E.cyl(G,3.1+p,3.1+p*.6,.6,hi?26:9,tr,tx,y,tz);if(hi)for(let i=0;i<8;i++){const a=i/8*PI*2;E.cyl(G,.42,.42,5.5,8,tr,tx+cos(a)*2.6,22.9,tz+sin(a)*2.6)}E.cyl(G,hi?1.7:2.7,hi?1.7:2.7,5.5,hi?14:7,M('#8fa6ba'),tx,22.9,tz);
  E.turn(G,[[3.5,0],[3.2,1],[2.4,2.6],[1.3,4.4],[.5,5.8],[.3,6.4],[0,6.6]],hi?22:7,rf,tx,29,tz,5,2);if(hi){for(let i=0;i<6;i++){const a=i/6*PI*2;E.ext(G,E.arch(-.4,.8,.6,6),.5,tr,tx+cos(a)*2.9,29.3,tz+sin(a)*2.9,PI/2-a)}const g=E.gold();E.sphere(G,.32,g,tx,35.8,tz,8);E.box(G,.13,2.2,.13,g,tx,36,tz);E.box(G,1,.13,.13,g,tx,37,tz);E.box(G,.7,.13,.13,g,tx,37.5,tz);E.box(G,5,3.6,2.4,M(b,{r:.9}),8.2,.3,10.4);
   for(const [x,z,h] of[[-13,14,8],[-14,-6,10],[13,-12,9],[-11,3,6]])E.tr(G,x,.3,z,h);for(let i=0;i<7;i++)E.bu(G,.7,-5-i*1.2,.7,15)}else E.cone(G,.2,2.2,3,E.gold(),tx,35.6,tz);
 }});
// ---------- 布拉提斯拉瓦城堡 ----------
E.add({id:'k_castle',key:'布拉提斯拉瓦城堡',city:'k',cat:'bldg',name:'布拉提斯拉瓦城堡',nameEn:'Bratislava Castle',
 real:'照片重點：山丘上一座白色方正的四合院城堡，牆面窗戶小而稀、排列整齊，橘紅陶瓦屋頂；四個角各一座塔，都是紅色尖帽頂，其中西南角的皇冠塔明顯更粗更高；外圍有石砌城牆、白色門樓與下方樹林斜坡。',
 views:[[.45,.12],{az:.2,el:.07,d:150,t:[0,34,0]},[-.8,.3]],
 build(G,hi){const w='#d9d4c8',fr='#c9c2b2',rf=E.rf('clay','#9a4a32'),tr=M('#d2cbbb',{r:.9}),wl=E.st('#a89d89',{b:.9}),gs=E.grass('#67854b'),yb=20;
  const f=E.fac('cs_f',5.4,24,hi?18:10,(f,W,H)=>{f.wall(w,1);for(const [y,h] of[[3,1.8],[9,2.4],[15,2.3],[20.4,1.2]])f.win(W/2,y,h>2?1.45:1.2,h,{fr,fw:.22,m:'#8f928e',ped:h>2.35?'flat':null});f.band(H-.7,.7,fr);f.R(0,0,W,1.4,'rgba(120,108,88,.35)')});
  // 山丘（岩坡＋草坡＋樹）
  E.surf(G,hi?40:12,hi?8:3,(u,v)=>{const a=u*PI*2,q=.72,k=Math.pow(Math.pow(Math.abs(cos(a)),2/q)+Math.pow(Math.abs(sin(a)),2/q),-q/2),r=(72-32*v)*k*(1+.03*sin(a*5+v*4));return [cos(a)*r,yb*Math.pow(v,.8),sin(a)*r*.92]},gs,16,3);E.box(G,96,.6,86,E.cobble('#a89f8e'),0,yb-.5,0);
  const Wp=E.rc(92,82).map(p=>[p[0],p[1]]);for(let i=0;i<4;i++){const a=Wp[i],b=Wp[(i+1)%4],L=Math.hypot(b[0]-a[0],b[1]-a[1]);E.bk(G,L+2.4,8.4,2.4,wl,(a[0]+b[0])/2,yb-5,(a[1]+b[1])/2,-Math.atan2(b[1]-a[1],b[0]-a[0]))}
  if(hi){E.cren(G,92,82,yb+3.4,.9,wl,0,0,3);for(let i=0;i<44;i++){const a=i*2.39,r=56+(i%4)*3.6;E.tr(G,cos(a)*r,yb*Math.pow((72-r)/32,.8)-.6,sin(a)*r*.92,7+(i%5)*1.3,i%6===0?'con':0,i)}}else for(let i=0;i<7;i++){const a=i*.9+.3;E.tr(G,cos(a)*60,8,sin(a)*55,9,0,i)}
  // 四合院主體
  const S=58,D=15,H=24;for(const [x,z,L,r] of[[0,S/2-D/2,S,0],[0,-S/2+D/2,S,0],[S/2-D/2,0,S,1],[-S/2+D/2,0,S,1]]){E.bx(G,r?D:L,H,r?L-2*D:D,f,x,yb,z,0,5.4);E.roofG(G,L+1,D+1.4,7.6,rf,x,yb+H+.7,z,r?PI/2:0,4,null)}E.cor(G,S,S,yb+H,.7,.8,tr,0,0,0);
  if(hi)for(const s of[-1,1])for(let i=0;i<6;i++)for(const r of[0,1]){const t=-20+i*8,g=new THREE.Group();E.box(g,1.4,1.6,2.2,M(w),0,0,0);E.roofG(g,2.6,1.8,1,rf,0,1.6,0,PI/2);const o=s*(S/2-2);g.position.set(r?o:t,yb+H+2,r?t:o);g.rotation.y=r?PI/2:0;G.add(g)}
  // 四座角樓；皇冠塔較粗較高
  for(const [a,b] of[[-1,1],[1,1],[1,-1],[-1,-1]]){const big=a<0&&b>0,t=big?14:9.6,h=big?37:31,x=a*(S/2-(big?1:.4)),z=b*(S/2-(big?1:.4));E.bx(G,t,h,t,E.fac(big?'cs_t':'cs_u',t,h,hi?14:8,(f,W,H)=>{f.wall(w,1);const n=big?2:1;for(let k=0;k<(big?6:5);k++)for(let i=0;i<n;i++)f.win(W*(i+.5)/n,3+k*5.8,1.4,2.2,{fr,fw:.22,m:'#8f928e'});f.band(H-.8,.8,fr);for(let i=0;i<H/1.9;i++)for(const s of[0,1])f.R(s?W-.8-(i%2)*.4:0,i*1.9,.8+(i%2)*.4,1.7,'rgba(130,118,98,.16)')}),x,yb,z);E.cor(G,t,t,yb+h,.7,.8,tr,x,z);E.roofH(G,t+1.6,t+1.6,big?11:9,rf,x,yb+h+.7,z,0,[.3,.3],4);if(hi){E.sphere(G,.4,E.gold(),x,yb+h+(big?12:10),z,8);E.cone(G,.15,2,5,E.gold(),x,yb+h+(big?12.2:10.2),z)}}
  // 南側平台、門樓、斯瓦托普魯克騎馬像
  E.bx(G,14,9,8,E.town('cs_g',{W:4.66,H:9,wall:w,fr,g:5.4,gk:'arch',gm:'#4a3c30',fl:[3.59],w:[{w:.3,h:.5}]}),14,yb,39,0,4.66);E.roofH(G,15,9,4.4,rf,14,yb+9,39,0,[7,.4],4);E.box(G,16,1.4,5,tr,-6,yb,36);const bz=M('#4f6156',{r:.55,m:.3});E.bk(G,2.6,2.8,4.6,E.st('#a59a86'),-6,yb+1.4,36);if(hi){E.horse(G,-6,yb+4.2,36,4.4,bz,0,1);for(const s of[-1,1])for(let i=0;i<3;i++)E.lampp(G,s*(20+i*8),yb,34,4.2)}else E.box(G,1,3.4,3,bz,-6,yb+4.2,36);
 }});
// ---------- SNP 橋（UFO） ----------
E.add({id:'k_snp',key:'UFO 瞭望塔',city:'k',cat:'bridge',name:'SNP 橋與 UFO 瞭望台',nameEn:'Most SNP (UFO Bridge)',
 real:'1972 年的不對稱斜張橋，長 430 m、主跨 303 m。照片重點：只有南岸一座橋塔，是兩支往內靠攏的灰色鋼柱（往岸側傾斜），頂上 95 m 高處托著飛碟形餐廳：上面大圓盤、下面一圈較小的樓層；斜拉索只有中央一列；橋面是薄薄的鋼箱樑，下層兩側是人行道。',
 views:[[.35,.16],{az:.5,el:.08,d:150,t:[110,52,0]},[-2.6,.25]],
 build(G,hi){const L=E.fitL||430,k=L/430,st=M('#a4abac',{r:.7,m:.05}),dk=M('#848c8f',{r:.7,m:.05}),conc=E.st('#a39c8f',{b:1.2}),as=M('#595d61',{r:.95}),wh=M('#c9cccb',{r:.6}),px=L*.21,Y=12,W=21;
  if(!E.fitL)E.box(G,L+80,.1,140,M('#ffffff',{r:.28,map:E.river('dnb')}),0,0,0);
  // 橋面鋼箱樑、車道、護欄、下層人行道
  E.ext(G,[[-W/2,0],[-W/2+4,-3.6],[W/2-4,-3.6],[W/2,0],[W/2,.7],[-W/2,.7]],L,st,0,Y,0,PI/2);E.box(G,L,.1,W-2.4,as,0,Y+.7,0);for(const s of[-1,1]){E.box(G,L,.9,.25,wh,0,Y+.7,s*(W/2-.4));if(hi){E.box(G,L,.18,2.4,conc,0,Y-3.2,s*(W/2-1.4));E.box(G,L,.12,.12,dk,0,Y-2,s*(W/2-.3));for(let i=0;i<L/6;i++){E.box(G,.1,1.2,.1,dk,-L/2+i*6,Y-3.1,s*(W/2-.3));E.box(G,2.4,.03,.16,M('#d9dbd8'),-L/2+i*6+1,Y+.81,s*4.6)}}}if(hi)E.box(G,L,.7,.3,wh,0,Y+.8,0);
  // 橋塔：兩支往內靠攏、往岸側後傾
  const top=[px+13*k+4,86],leg=s=>[[px-3,-1,s*13.4],[top[0],top[1],s*4.4]];for(const s of[-1,1]){const [A,B]=leg(s),d=B.map((v,i)=>v-A[i]),l=Math.hypot(...d),m=E.put(G,new THREE.CylinderGeometry(hi?2.1:2.2,3.3,l,hi?4:4,1),st,(A[0]+B[0])/2,(A[1]+B[1])/2,(A[2]+B[2])/2);m.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),new THREE.Vector3(...d).normalize());m.rotateY(PI/4)}
  const at=t=>[px-3+(top[0]-px+3)*t,-1+87*t];for(const t of[.62,.86]){const p=at(t);E.box(G,3,3.2,2*(13.4-9*t),st,p[0],p[1],0)}E.box(G,1.6,16,1.6,dk,at(.9)[0],70,0);
  // UFO：下層小環、上層大飛碟、窗帶、頂上圍欄與天線
  {const [x,y]=top,win=E.fac('uf_w',3,2.4,24,(f,W,H)=>{f.R(0,0,W,H,'#7b8488');f.R(0,.3,W,1.8,'#3c4a54');for(let i=0;i<4;i++)f.R(i*.75,.3,.07,1.8,'#aab1b2');f.poly([[.2,.3],[.7,.3],[1.4,2.1],[.9,2.1]],'rgba(210,226,234,.22)')},{r:.4});
   E.turn(G,[[3.6,-2],[7.6,-.6],[8.2,.4],[8.2,2.6],[7.4,3.2]],hi?32:10,dk,x,y,0);if(hi)E.surf(G,32,1,(u,v)=>{const a=u*PI*2;return [x+cos(a)*8.26,y+.5+v*2,sin(a)*8.26]},win,17,1);
   E.turn(G,[[6.4,3],[12,5],[16,6.4],[16.4,7]],hi?40:12,st,x,y,0);E.surf(G,hi?40:12,1,(u,v)=>{const a=u*PI*2,r=16.2-v*1.4;return [x+cos(a)*r,y+7+v*2.4,sin(a)*r]},win,34,1);E.turn(G,[[16.6,6.7],[16.7,7.1],[16.2,7.2]],hi?40:12,wh,x,y,0);E.turn(G,[[15.2,9.3],[15,9.8],[10,10.6],[0,11]],hi?40:12,wh,x,y,0);if(hi){for(let i=0;i<30;i++){const a=i/30*PI*2;E.seg(G,[x+cos(a)*10,y+10.6,sin(a)*10],[x+cos(a)*10,y+11.7,sin(a)*10],.05,dk,3)}E.put(G,new THREE.TorusGeometry(10,.06,4,40),dk,x,y+11.7,0,0,PI/2);E.cyl(G,1.6,1.6,2.6,12,st,x,y+10.8,0)}E.seg(G,[x,y+11,0],[x,y+(hi?21:19),0],.14,dk,4);
   // 中央一列斜拉索（扇形）
   const nc=hi?10:5;for(let i=0;i<nc;i++){const t=(i+1)/nc,X=px-8-(px+L/2-26)*t;for(const z of hi?[-.5,.5]:[0])E.seg(G,[x-2,y-1.5-i*(hi?.9:1.8),z],[X,Y+.8,z],hi?.13:.17,wh,3)}for(let i=0;i<3;i++)E.seg(G,[x+1.6,y-2-i*2,0],[L/2-2-i*3,Y+.5,0],hi?.2:.24,wh,3)}
  for(const s of[-1,1])E.bk(G,13,Y+4,W+5,conc,s*(L/2+4),-4,0);
 }});
// ---------- Modrá Hviezda ----------
E.add({id:'k_modra',key:'Modrá Hviezda',city:'k',cat:'rest',name:'Modrá Hviezda',nameEn:'Modrá Hviezda (Beblavého 14)',
 real:'城堡下 Beblavého 斜坡石板巷裡的老屋餐廳。照片重點：淡藍色灰泥牆、白色窗框與窗楣，窗外深色鐵花格、粉紅色花箱，深色木台階通到門口，門邊直立菜單板；隔壁是米色老屋；屋頂是紅陶瓦；巷子是傾斜的圓石路。',
 views:[[.3,.12],{az:.12,el:.06,d:20,t:[0,3.4,4]},[-.6,.25]],
 build(G,hi){const c='#9fb7c9',fr='#e8e6de',tr=M(fr,{r:.9}),rf=E.rf('clay','#8a4a36'),wd=M('#4a3426',{r:.8}),f=E.fac('mh_f',2.7,7.6,hi?44:22,(f,W,H)=>{f.wall(c,1);f.R(0,0,W,.7,'#7f92a0');f.win(W/2,1.5,1.1,1.7,{fr,fw:.18,m:'#efece4',ped:'flat'});f.win(W/2,4.9,1.05,1.6,{fr,fw:.18,m:'#efece4',ped:'seg'});f.band(3.95,.18,fr);f.fade(H-.6,.6,.32,0)}),f2=E.fac('mh_g',2.7,8.4,hi?30:18,(f,W,H)=>{f.wall('#d3c5a4');f.R(0,0,W,.7,'#a99a7c');f.win(W/2,1.5,1.05,1.6,{m:'#efece4'});f.win(W/2,5.1,1.05,1.6,{m:'#efece4'});f.fade(H-.6,.6,.32,0)});
  // 斜坡石板巷
  {const p=[],u=[],q=(a,b,c,d,s,t)=>{[a,c,b,a,d,c].forEach((v,i)=>{p.push(...v);u.push((v[0])/s,(v[2]+v[1])/s)})};const y=x=>.25+(x+11)*.05;q([-11,y(-11),3],[11,y(11),3],[11,y(11),11],[-11,y(-11),11],6);q([-11,y(-11),11],[11,y(11),11],[11,0,11],[-11,0,11],6);q([11,y(11),11],[11,y(11),3],[11,0,3],[11,0,11],6);E.put(G,E.geo(p,u),E.cobble('#8f867a'),0,0,0);E.box(G,22,.25,14,E.cobble('#8f867a'),0,0,-2);}
  E.bx(G,13.5,7.6,9,f,-2.4,.2,-1.4,0,2.7);E.cor(G,13.5,9,7.8,.35,.45,tr,-2.4,-1.4);E.roofG(G,13.7,9.8,4.4,rf,-2.4,8.2,-1.4,0,3,M(c));E.bx(G,5.6,8.4,9,f2,7.4,.5,-1.6,0,2.7);E.cor(G,5.6,9,8.9,.3,.4,tr,7.4,-1.6);E.roofG(G,5.8,9.6,4,rf,7.4,9.3,-1.6,0,3,M('#d3c5a4'));
  E.box(G,1.5,2.5,.16,wd,-1.05,.55,3.14);
  if(hi){E.box(G,1.9,.22,.3,tr,-1.05,3.1,3.2);E.box(G,1.2,2.2,.05,M('#6b4a32'),-1.05,.6,3.24);for(let i=0;i<4;i++)E.box(G,2.3,.2,1.7-i*.4,wd,-1.05,.2+i*.12,3.9-i*.1);for(const s of[-1,1]){E.seg(G,[-1.05+s*1.1,.4,4.6],[-1.05+s*1.1,1.5,4.6],.03,M('#2d2f30'),4);E.seg(G,[-1.05+s*1.1,1.5,4.6],[-1.05+s*1.1,1.6,3.2],.03,M('#2d2f30'),4)}
   const ir=M('#2d3132',{r:.6}),pk=['#c46a86','#d98aa0','#a84a66'];for(let i=0;i<5;i++){const x=-7.8+i*2.7;if(i===2)continue;for(let k=0;k<5;k++)E.seg(G,[x-.45+k*.225,1.75,3.32],[x-.45+k*.225,3.3,3.32],.018,ir,3);for(let k=0;k<3;k++)E.seg(G,[x-.55,1.95+k*.55,3.32],[x+.55,1.95+k*.55,3.32],.016,ir,3)}for(let i=0;i<5;i++)for(const y of i===2?[4.85]:[1.4,4.85]){const x=-7.8+i*2.7;E.box(G,1.25,.24,.3,M('#6b4a36'),x,y,3.3);for(let k=0;k<7;k++){E.sphere(G,.13,M(k%2?'#4f7040':pk[k%3],{r:1}),x-.52+k*.17,y+.3+(k%2)*.05,3.36+(k%3)*.05,6)}}
   E.box(G,2.6,.55,.07,M('#2f4a63'),-4.9,4.05,3.2);E.plane(G,2.5,.48,M('#ffffff',{map:E.tex('mh_s',256,48,(x,w,h)=>{x.fillStyle='#2f4a63';x.fillRect(0,0,w,h);x.fillStyle='#e8d59a';x.textAlign='center';x.textBaseline='middle';x.font='italic bold 32px Georgia,serif';x.fillText('Modrá Hviezda',w/2,h/2+1)})}),-4.9,4.32,3.27);
   {const s=[];for(let i=0;i<10;i++){const a=i/10*PI*2+PI/2,r=i%2?.22:.52;s.push([cos(a)*r,sin(a)*r])}E.ext(G,s,.08,M('#3f6f9e',{r:.5}),1,5,4.1,PI/2);E.seg(G,[1,5.6,3.1],[1,5.6,4.4],.03,ir,4)}
   E.box(G,.62,1,.06,M('#26302c'),.9,.8,4.6,-.2);E.box(G,.62,1,.06,M('#26302c'),-3.2,.65,4.8,.2);for(let i=0;i<2;i++){const x=-6.4+i*3.4;E.cyl(G,.42,.42,.05,12,M('#d9d2c2'),x,1.05,6);E.cyl(G,.04,.04,.8,5,ir,x,.3,6);for(const a of[-1,1])E.box(G,.36,.85,.36,wd,x+a*.7,.3,6)}E.box(G,1,2,.9,M('#a98a72'),-5.2,10.6,-1.8);E.box(G,.9,1.8,.8,M('#a98a72'),1,10.8,-1)}
  else E.plane(G,2.5,.5,M('#2f4a63'),-4.9,4.32,3.14);
 }});
})();
