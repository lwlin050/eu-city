// 布達佩斯 之一（照實景重畫）：照實景照片與實際尺寸（公尺）
(function(){const E=EU,M=E.M,PI=Math.PI,sin=Math.sin,cos=Math.cos;
// ---------- 漁夫堡＋馬加什教堂 ----------
E.add({id:'b_bastion',key:'漁夫堡',city:'b',cat:'spot',name:'漁夫堡與馬加什教堂',nameEn:"Fisherman's Bastion & Matthias Church",
 real:'照片重點：漁夫堡是米白石灰岩的新羅馬式觀景台，七座圓塔都是灰白石塊砌的尖錐頂（不是彩瓦），塔間以一整排小圓拱廊相連，下面是高高的石牆與大階梯。後面的馬加什教堂是白石哥德式，80 m 高鏤空尖塔，陡屋頂鋪橘、綠、米色菱格 Zsolnay 彩瓦；兩者之間有聖伊什特萬騎馬銅像。',
 views:[[.15,.18],[.8,.25],{az:.1,el:.06,d:80,t:[0,14,10]}],
 build(G,hi){const w='#d6cfbf',fr='#e6e0d2',ws=E.st(w,{b:.8}),tr=M('#ddd7c8',{r:.9}),cn=E.st('#bdb7aa',{b:.9}),zs=E.zs('mat',['#c9b48a','#b4642f','#4d6d4c','#8a5a34']),Y=11;
  // 下層擋土牆（大圓拱盲拱）、平台
  const rw=E.fac('ba_r',7,11,hi?16:9,(f,W,H)=>{f.wall(w,1.2);f.ashlar(0,H,.7,1.4,.12,.22);f.win(W/2,.6,3.6,7.4,{a:1,fr,fw:.4,m:'#8d8678',g:[1,1],gl:['#6f695d','#938c7e'],sill:0});f.band(H-.9,.5,fr)});
  E.bx(G,132,Y,64,rw,0,0,-14,0,7);E.box(G,132,.1,64,E.cobble('#b3aa9a'),0,Y,-14);E.bx(G,46,Y,14,rw,0,0,24,0,7);E.box(G,46,.1,14,E.cobble('#b3aa9a'),0,Y,24);
  // 正中大階梯：兩道側階下到前庭
  E.pave(G,150,24,.3,E.cobble('#a89f8f'),0,38);const ns=hi?22:5;for(const s of[-1,1])for(let i=0;i<ns;i++){const h=Y*(1-i/ns);E.box(G,18/ns+.02,h,7,i%2||!hi?tr:ws,s*(23+18*(i+.5)/ns),0,21.6)}for(const s of[-1,1]){E.ext(G,[[0,0],[19,0],[19,1.2],[0,Y+1.2]].map(p=>[s*p[0],p[1]]).sort((a,b)=>0),.7,ws,s*23,0,25.4)}
  // 拱廊女牆：真的開洞（近）／貼圖（遠）
  const gal=(x,z,L,ry)=>{if(hi){const n=Math.round(L/2.7),a=E.arcade(L,4.7,n,1.85,3.7,.55);const m=E.ext(G,a.pts,.8,ws,x,Y,z,ry,a.holes);E.bk(G,L+.4,.5,1.5,tr,x,Y+4.7,z,ry);E.bk(G,L+.3,.35,1.3,tr,x,Y+.2,z,ry);const c=cos(ry||0),s=sin(ry||0);for(let i=0;i<=n;i++){const t=-L/2+i*L/n;E.cyl(G,.2,.24,2.6,7,tr,x+t*c+s*.62,Y+.55,z-t*s+c*.62)}}
    else E.bx(G,L,5.1,.9,E.fac('ba_g',2.7,5.1,16,(f,W,H)=>{f.wall(w,.6);f.win(W/2,.7,1.8,3.4,{a:1,fr,fw:.15,m:'#6a655b',g:[1,1],gl:['#6d7f8c','#a7b9c2'],sill:0});f.band(H-.4,.4,fr)}),x,Y,z,ry,2.7)};
  // 圓塔：底座、拱廊層、線腳、石錐頂
  const tw=(x,z,r,hb,hc,y0)=>{y0=y0||0;const n=hi?20:6,Yt=Y+hb;E.cylT(G,r,Yt-y0,n,E.fac('ba_t'+(hb>9?'b':''),2.5,Yt-y0,hi?16:9,(f,W,H)=>{f.wall(w,1);f.ashlar(0,H,.7,1.25,.1,.2);const a=Y-y0;f.band(a-.2,.5,fr);for(let y=a+.8;y<H-3;y+=4.3)f.win(W/2,y,1.35,3,{a:1,fr,fw:.2,m:'#5b564d',g:[1,1],gl:['#3a3d40','#6b747a'],sill:0});f.band(H-.7,.7,fr)}),x,y0,z,[2*PI*r/Math.max(4,Math.round(2*PI*r/2.5)),Yt-y0]);
   if(hi)E.mould(G,E.ngon(r,n,x,z),[[0,0],[.35,.3],[.35,.55],[.75,.85],[.75,1.25],[-.2,1.25]],tr,Yt-.5);E.turn(G,hi?[[r+.75,0],[r*.98,.5],[r*.72,hc*.3],[r*.42,hc*.62],[r*.14,hc*.93],[.12,hc]]:[[r+.75,0],[r*.72,hc*.3],[.12,hc]],n,cn,x,Yt+.7,z,Math.max(3,Math.round(r*.9)),Math.max(2,Math.round(hc/7)));
   if(hi){E.lathe(G,[[.16,0],[.42,.3],[.42,.6],[.16,.9],[.1,2],[0,2.1]],8,tr,x,Yt+.5+hc,z);for(let i=0;i<4;i++){const a=i*PI/2+.4,q=r*.86;E.ext(G,E.arch(-.55,1.1,.9,6),.9,tr,x+sin(a)*q,Yt+1.3,z+cos(a)*q,a);E.box(G,.6,1,.1,M('#3f4346'),x+sin(a)*(q+.42),Yt+1.4,z+cos(a)*(q+.42),a)}}};
  gal(-36,17.6,46,0);gal(36,17.6,46,0);gal(0,30.6,36,0);gal(-65.4,-6,42,PI/2);gal(65.4,-6,42,PI/2);
  tw(0,31,4.6,14,13);for(const s of[-1,1]){tw(s*17,30.4,2.7,6.6,7.4);tw(s*38,18,3.3,8,9);tw(s*62,16,4,10,11)}
  // 聖伊什特萬騎馬像
  E.lathe(G,[[4.4,0],[4.4,.8],[3.6,.9],[3.4,1.8],[2.4,2],[2.2,4.6],[2.6,4.9],[2.6,5.3],[0,5.3]],hi?18:6,tr,28,Y,6);if(hi)E.horse(G,28,Y+5.3,6,3.8,M('#4e665a',{r:.55,m:.3}),.4,1);else E.box(G,1.2,3.6,3,M('#4e665a'),28,Y+5.3,6);
  // 馬加什教堂
  const nv=E.fac('mt_n',6,18,hi?20:11,(f,W,H)=>{f.wall('#d3cdc0',1.1);f.ashlar(0,H,.6,1.2,.09,.16);f.win(W/2,3.4,2.5,11,{a:2,fr,fw:.4,m:'#ded8ca',g:[3,4],gl:['#3b444c','#6d7a84']});f.pil(0,1.1,0,H-1.5,fr);f.pil(W,1.1,0,H-1.5,fr);f.band(H-1,.8,fr);f.band(2.2,.4,fr)}),cz=-22;
  E.bx(G,42,18,20,nv,4,Y,cz,0,6);E.cor(G,42,20,Y+18,.4,.7,tr,4,cz);E.roofG(G,43,21.4,17,zs,4,Y+18.6,cz,0,13,M('#d3cdc0'));
  {const P=E.ngon(9,8,25,cz,PI/8);E.surf(G,8,1,(u,v)=>{const a=u*PI*2+PI/8;return [25+cos(a)*9,Y+v*16,cz+sin(a)*9]},nv,8,1);E.mould(G,P,[[0,0],[.5,.4],[.5,.8],[-.5,.8]],tr,Y+16);E.turn(G,[[9.8,0],[.1,14]],8,zs,25,Y+16.7,cz,4.7,1.3,PI/8)}
  if(hi)for(const s of[-1,1])for(let i=0;i<7;i++){const x=-15+i*6.2,z=cz+s*10.6;E.box(G,1,14,1.6,ws,x,Y,z);E.pinn(G,x,Y+14,z,.8,4.6,tr,null,4)}
  const ty='#cfc8ba',bt=(H0)=>E.fac('mt_t'+H0,10.6,H0,hi?17:9,(f,W,H)=>{f.wall(ty,1.2);f.ashlar(0,H,.6,1.2,.1,.17);f.win(W/2,.4,4,6.6,{a:2,fr,fw:.7,m:'#6b4a36',g:[2,2],gl:['#3d3028','#58463a'],sill:0});for(let y=11;y<H-8;y+=10.5)for(const s of[-1,1])f.win(W/2+s*2.1,y,2.1,8,{a:2,fr,fw:.3,m:'#cfc9bc',g:[2,4],gl:['#33393f','#5b656d']});for(const y of[9.4,H*.55,H-1.2])f.band(y,.6,fr);for(const x of[.5,W-.5])f.pil(x,1,0,H-2,fr)});
  // 高塔：方塔→八角→鏤空尖塔
  E.bx(G,10.6,34,10.6,bt(34),-22,Y,cz+5.6);E.cor(G,10.6,10.6,Y+34,.6,.9,tr,-22,cz+5.6);E.surf(G,8,1,(u,v)=>{const a=u*PI*2+PI/8;return [-22+cos(a)*4.7,Y+34+v*13,cz+5.6+sin(a)*4.7]},E.fac('mt_o',3.6,13,hi?22:12,(f,W,H)=>{f.wall(ty,1);f.win(W/2,1.2,1.8,9,{a:2,fr,fw:.25,m:'#cfc9bc',g:[2,4],gl:['#2f353b','#566068']});f.band(H-.9,.7,fr)}),8,1);
  E.surf(G,8,1,(u,v)=>{const a=u*PI*2+PI/8,r=4.5*(1-v)+.14;return [-22+cos(a)*r,Y+47+v*25,cz+5.6+sin(a)*r]},E.fac('mt_s',3.6,25,hi?14:8,(f,W,H)=>{f.wall('#c9c2b4',1);for(let i=0;i<9;i++){const y=1.5+i*2.6;f.win(W/2,y,1.1,1.9,{a:2,fr:'#d9d3c5',fw:.16,m:'#5a5f63',g:[1,1],gl:['#40474c','#6c767c'],sill:0});f.R(0,y-.4,W,.16,'rgba(60,54,46,.4)')}}),8,1);
  if(hi){for(let k=0;k<8;k++){const a=k/8*PI*2+PI/8;for(let i=0;i<9;i++){const r=4.6*(1-i/10);E.sphere(G,.34,tr,-22+cos(a)*r,Y+47.5+i*2.5,cz+5.6+sin(a)*r,5)}E.pinn(G,-22+cos(a)*5,Y+45,cz+5.6+sin(a)*5,.6,6.5,tr,null,4)}for(const a of[-1,1])for(const b of[-1,1])E.pinn(G,-22+a*5.2,Y+33.5,cz+5.6+b*5.2,1,9.5,tr,null,4)}
  E.seg(G,[-22,Y+72,cz+5.6],[-22,Y+75.6,cz+5.6],.12,E.gold(),4);
  // 矮塔（貝拉塔）與正面玫瑰窗山牆
  E.bx(G,9.6,25,9.6,bt(25),-21.6,Y,cz-6);E.cor(G,9.6,9.6,Y+25,.5,.7,tr,-21.6,cz-6);E.roofH(G,10.4,10.4,15,zs,-21.6,Y+25.6,cz-6,0,[.3,.3],11);
  if(hi){for(const a of[-1,1])for(const b of[-1,1])E.pinn(G,-21.6+a*4.7,Y+25,cz-6+b*4.7,.7,5,tr,null,4);E.roofG(G,9,9,9,zs,8,Y+18.6,cz+7,PI/2,13,M('#d3cdc0'));E.box(G,1.6,3.4,.1,M('#4a545c'),8,Y+20,cz+11.55);for(const [x,z,h] of[[48,-8,8],[52,-24,10],[-50,-20,9],[-44,-4,7],[44,-36,9]])E.tr(G,x,Y,z,h);for(const x of[-12,10])E.lampp(G,x,Y,10,4.4);for(const [x,z] of[[-66,38],[66,40],[-52,44],[56,44]])E.tr(G,x,.3,z,8)}
 }});
// ---------- 英雄廣場 ----------
E.add({id:'b_heroes',key:'英雄廣場',city:'b',cat:'spot',name:'英雄廣場',nameEn:"Heroes' Square",
 real:'照片重點：36 m 高的淺灰白凹槽石柱，銅綠科林斯柱頭，頂上是展翅的銅綠大天使加百列（右手舉聖冠、左手十字）；柱腳方台圍著七部落首領騎馬銅像。後面兩道四分之一圓弧柱廊，柱間立匈牙利君王像，兩端的門柱上有青銅馬車與雕像。左邊美術館是希臘神殿式，右邊藝術宮是紅磚＋彩色馬賽克山牆；地面是大片幾何拼石。',
 views:[{az:0,el:.2,d:150,t:[0,12,0]},[.6,.22],{az:-.15,el:.05,d:70,t:[0,14,-10]}],
 build(G,hi){const w='#cfcabd',st=E.st(w,{b:.9}),tr=M('#d8d3c6',{r:.88}),br=M('#6f9082',{r:.62,m:.15}),pv=(k,c1,c2)=>M('#ffffff',{r:.95,map:E.tex('hr_p'+k,256,256,(x,W,H)=>{x.fillStyle=c1;x.fillRect(0,0,W,H);x.strokeStyle=c2;x.lineWidth=5;for(let i=0;i<4;i++)for(let j=0;j<4;j++){const X=i*64,Y=j*64;x.strokeRect(X+6,Y+6,52,52);x.beginPath();x.moveTo(X+32,Y+12);x.lineTo(X+52,Y+32);x.lineTo(X+32,Y+52);x.lineTo(X+12,Y+32);x.closePath();x.stroke()}for(let i=0;i<500;i++){x.fillStyle=`rgba(60,54,46,${Math.random()*0+.05})`;x.fillRect((i*73)%256,(i*151)%256,2,2)}})});
  E.bk(G,180,.25,128,pv('a','#b3ada1','#968f83'),0,0,0,0,26);
  // 千年紀念柱
  const cz=-14;E.bk(G,24,1,24,st,0,.25,cz);E.bk(G,18,1,18,st,0,1.25,cz);E.bk(G,9.5,6.4,9.5,st,0,2.25,cz);E.cor(G,9.5,9.5,8.65,.5,.7,tr,0,cz);E.bk(G,6.6,2.6,6.6,st,0,9.3,cz);E.cor(G,6.6,6.6,11.9,.3,.4,tr,0,cz);
  E.turn(G,[[2.3,0],[2.3,.4],[1.9,.9],[1.72,1.3],[1.7,9],[1.5,23.4]],hi?28:8,E.fac('hr_c',1.1,12,hi?26:12,(f,W,H)=>{f.wall('#d2cdc1',.7);const c=f.c;for(let i=0;i<3;i++){const x=i*W/3;f.R(x,0,W/9,H,'rgba(50,46,40,.34)');f.R(x+W/9,0,W/18,H,'rgba(255,252,244,.4)')}}),0,12.3,cz,hi?10:6,2);
  if(hi){E.lathe(G,[[1.5,0],[1.62,.3],[1.55,.5],[1.75,1.4],[1.7,1.6],[2.35,2.7]],14,br,0,35.6,cz);for(let r=0;r<2;r++)for(let i=0;i<10;i++){const a=(i+r*.5)/10*PI*2;E.tube(G,[[sin(a)*1.6,35.9+r*.9,cz+cos(a)*1.6],[sin(a)*2,36.9+r*.8,cz+cos(a)*2],[sin(a)*2.45,37+r*.8,cz+cos(a)*2.45]],.17,br,4)}}else E.cyl(G,2.2,1.5,2.7,6,br,0,35.6,cz);E.box(G,4.7,.6,4.7,br,0,38.3,cz);E.sphere(G,.8,br,0,39.4,cz,hi?12:6);
  if(hi){E.statue(G,0,40,cz,4.6,br,0,{up:1});for(const s of[-1,1]){const p=[[0,0],[s*.5,.5],[s*2.3,2.6],[s*2.5,1.5],[s*2.1,.2],[s*1.5,-.9],[s*.7,-1.3]];E.ext(G,s>0?p:p.slice().reverse(),.16,br,0,43,cz-.5,s*.35)}E.seg(G,[-1,42,cz+.6],[-1,45.6,cz+.6],.07,br,4);E.box(G,.9,.1,.1,br,-1,44.9,cz+.6);E.sphere(G,.3,br,1.15,44.9,cz+.6,6)}else{E.cone(G,.9,4.6,4,br,0,40,cz);E.box(G,4,1.8,.2,br,0,42.4,cz-.4)}
  // 七部落首領
  if(hi){E.horse(G,0,3.6,cz+6.6,3.6,br,0,1);for(const s of[-1,1])for(let i=0;i<3;i++)E.horse(G,s*(3.6+i*1.3),2.3,cz+6-i*4.6,3.3,br,s*(.35+i*.45),i%2)}else for(let i=0;i<5;i++)E.box(G,1.2,3.6,3,br,-6+i*3,2.3,cz+5.5+(i===2?1:-Math.abs(i-2)),(i-2)*.4);
  E.bk(G,5,.7,3,st,0,.25,8);// 無名英雄石碑
  // 兩道四分之一弧柱廊
  for(const s of[-1,1]){const R=46,cx=s*16,ccz=cz+16,A=t=>{const a=PI/2*(t);return [cx+s*R*sin(a)*1,ccz-R*cos(a)]},n=hi?28:6,seg=(y,h,d,mat)=>{for(let i=0;i<n;i++){const p=A((i)/n),q=A((i+1)/n),L=Math.hypot(q[0]-p[0],q[1]-p[1]);E.bk(G,L+(hi?.25:1),h,d,mat,(p[0]+q[0])/2,y,(p[1]+q[1])/2,-Math.atan2(q[1]-p[1],q[0]-p[0]))}};
   seg(.25,2.2,5.2,st);seg(12.2,1.5,4.4,tr);if(hi){seg(13.7,.5,5,tr);seg(14.2,.7,3.6,st)}
   const nb=7;for(let i=0;i<=nb;i++){const p=A((i+.0)/nb),a=PI/2*i/nb,nx=-s*sin(a),nz=cos(a);if(i===0||i===nb){E.bk(G,5.2,13.8,5.2,st,p[0],.25,p[1],-s*a);E.cor(G,5.2,5.2,14,.4,.8,tr,p[0],p[1]);if(hi){if(i===0){for(const k of[-.9,.9])E.horse(G,p[0]+k,14.8,p[1]+2,3.6,br,0,0);E.lathe(G,[[.3,0],[1.2,.3],[1.3,1.3],[1,1.4]],10,br,p[0],15.2,p[1]-1.2);E.statue(G,p[0],15.6,p[1]-1.2,3.2,br,0,{up:1})}else for(const k of[-1,1])E.statue(G,p[0]+k*.9,14.8,p[1],3.8,br,s*-PI/2,{s:k,up:k>0})}else E.box(G,2.4,3.6,3.6,br,p[0],14.8,p[1])}
    if(i<nb){const m=A((i+.5)/nb),b=PI/2*(i+.5)/nb;if(hi){for(const k of[.12,.88])for(const o of[-1.3,1.3]){const q=A((i+k)/nb),c=PI/2*(i+k)/nb;E.colm(G,q[0]-s*sin(c)*o,2.45,q[1]+cos(c)*o,.62,9.75,tr,12,1)}E.bk(G,2,2.4,2,st,m[0],2.45,m[1],-s*b);E.statue(G,m[0],4.85,m[1],3.9,br,-s*b,{s:i%2?1:-1,up:i%3===0})}else{for(const k of[.12,.88]){const q=A((i+k)/nb);E.cyl(G,.7,.7,9.75,4,tr,q[0],2.45,q[1],true)}E.cone(G,.9,6,4,br,m[0],2.45,m[1])}}}}
  // 美術館（左，面向廣場）與藝術宮（右）
  const mus=E.town('hr_m',{W:5,H:13,wall:'#cbbf9f',fr:'#ddd3b8',g:4.6,gk:'rust',fl:[8.4],w:[{ped:'tri',h:.5,w:.34}]});E.bx(G,20,13,56,mus,-78,.25,6,0,5);E.cor(G,20,56,13.25,.6,.9,tr,-78,6);E.roofG(G,56,20,4.4,E.rf('lead'),-78,14.1,6,PI/2,5);
  E.bk(G,9,2.6,26,st,-65,.25,6);for(let i=0;i<8;i++)E.colm(G,-61.6,2.85,6-11.6+i*3.32,.85,10.4,tr,12,1);E.bk(G,8,1.8,26,tr,-65,13.25,6);E.pedi(G,27,5,8,M('#d6ceb6',{r:.88}),-65,15,6,PI/2);if(hi){for(let i=0;i<9;i++)E.statue(G,-60.8,15.5,6-7+i*1.75,1.2+2.2*(1-Math.abs(i-4)/4.6),M('#c9c1aa'),PI/2);for(let i=0;i<6;i++)E.bk(G,1,2.6-i*.43,24,st,-60-i,.25,6)}
  const art=E.town('hr_a',{W:4.6,H:12,wall:'#a2563f',fr:'#dccfae',g:4.4,gk:'arch',gm:'#5b4636',fl:[7.6],w:[{a:1,h:.6,w:.4}]});E.bx(G,20,12,48,art,78,.25,6,0,4.6);E.cor(G,20,48,12.25,.6,.9,M('#d6c8a6'),78,6);E.roofG(G,48,20,4,E.rf('lead'),78,13.1,6,PI/2,5);
  E.bk(G,7,2,22,st,66.4,.25,6);for(let i=0;i<6;i++)E.colm(G,63.6,2.25,6-9+i*3.6,.8,10,tr,12,1);E.bk(G,7,1.8,22,M('#d6c8a6'),66.4,12.25,6);const ms=E.fac('hr_ms',23,5,hi?22:8,(f,W,H)=>{f.R(0,0,W,H,'#b8963f');for(let i=0;i<15;i++){const x=1.4+i*1.45,h=1+3*(1-Math.abs(i-7)/8);f.R(x,.2,.85,h,['#2f5c84','#8c3a34','#3f6d52','#d9ceb2'][i%4]);f.circ(x+.42,.4+h,.3,'#d9b48e')}});E.pedi(G,23,5,7,M('#d6c8a6',{r:.88}),66.4,14,6,-PI/2);E.facS(G,[[-9.6,.55],[9.6,.55],[0,4.3]],-11.5,23,5,ms,63.2,14.05,6,-PI/2);
  if(hi){for(const s of[-1,1])for(let i=0;i<5;i++)E.lampp(G,s*(34),.25,50-i*14,5);for(let i=0;i<8;i++){E.tr(G,-60+i*17+(i>3?2:0),.25,-58+(i%2)*4,11)}for(const [x,z,c] of[[4,26,'#5b6b7d'],[-9,34,'#8a5a4b'],[12,40,'#59664d'],[-20,22,'#6d5d74'],[24,30,'#7a7062']])E.statue(G,x,.25,z,1.75,M(c),x)}
 }});
// ---------- 塞切尼溫泉 ----------
E.add({id:'b_szechenyi',key:'塞切尼溫泉',city:'b',cat:'spot',name:'塞切尼溫泉浴場',nameEn:'Széchenyi Thermal Bath',
 real:'照片重點：面公園的入口樓是米灰石材，中央一座灰褐色大圓頂加燈籠、旁邊青銅雕像群；裡面的露天浴場四周是鮮黃牆、白線腳、一整排圓拱窗與柱廊，角落有小圓頂；池子是淡藍綠色，中間長方形泳池、兩側半圓溫水池，池邊有白雕像噴泉、躺椅和紅陽傘。',
 views:[[.25,.35],[-.5,.25],{az:.1,el:.12,d:90,t:[0,6,0]}],
 build(G,hi){const y='#d3a344',wt='#e9e1cc',tr=M('#e3dac4',{r:.88}),cp=E.rf('copper','#6d9482'),dm=E.rf('slate','#5d564e'),br=M('#6f9082',{r:.62,m:.15}),yl=(H,k)=>E.fac('sz_y'+H+(k||''),4.4,H,hi?24:12,(f,W,h)=>{f.wall(y,.9);f.R(0,0,W,.8,'#cfc5ad');f.win(W/2,1.1,2.4,H>9?5.6:h-3,{a:1,fr:wt,fw:.28,m:'#efe9da',g:[3,3]});if(H>9)f.win(W/2,H-3.4,1.6,1.7,{fr:wt,fw:.2,m:'#efe9da'});for(const x of[0,W])f.pil(x,.75,.8,h-1.1,wt);f.band(h-1,.9,wt)}),gs=E.st('#c2b8a2',{b:.8});
  E.pave(G,130,118,.3,E.cobble('#c3b69c'),0,0);
  // 圍合院落：後面主樓（面公園）、兩側翼、前面低翼
  E.bx(G,112,12,17,yl(12),0,.3,-46,0,4.4);E.cor(G,112,17,12.3,.5,.8,tr,0,-46);E.roofH(G,111,16,4,E.rf('lead'),0,13,-46,0,[100,3],5);for(const s of[-1,1]){E.bx(G,14,9,62,yl(9),s*49,.3,-8,0,4.4);E.cor(G,14,62,9.3,.5,.7,tr,s*49,-8);E.box(G,13,.3,61,M('#a99f8c'),s*49,9.8,-8);E.bx(G,30,7.6,12,yl(8),s*41,.3,38,0,4.4);E.cor(G,30,12,7.9,.4,.6,tr,s*41,38,0);E.box(G,29.4,.3,11.4,M('#a99f8c'),s*41,8,38)}
  if(hi)for(const s of[-1,1]){for(let i=0;i<26;i++)E.box(G,.4,.9,.4,tr,s*42.4,10,-37+i*2.3);E.box(G,.5,.22,61,tr,s*42.4,10.9,-8)}
  // 角樓小圓頂
  const cup=(x,z,r,y0,mat,big)=>{const n=hi?20:6;E.cylT(G,r,big?7.6:3.6,n,E.fac(big?'sz_dr':'sz_ds',big?4.2:3,big?7.6:3.6,hi?22:11,(f,W,H)=>{f.wall(big?'#c2b8a2':y,.8);f.win(W/2,.8,W*.42,H*.68,{a:1,fr:wt,fw:.2,m:wt,g:[2,3]});for(const q of[0,W])f.pil(q,.6,.2,H-.5,wt);f.band(H-.6,.6,wt)}),x,y0,z,[2*PI*r/Math.max(5,Math.round(2*PI*r/(big?4.2:3))),big?7.6:3.6]);const h=big?7.6:3.6,k=r/9.6;if(hi)E.mould(G,E.ngon(r,n,x,z),[[0,0],[.5,.3],[.5,.8],[-.5,.8]],tr,y0+h-.2);
   const P=[[r+.35,0],[r*1.02,r*.22],[r*.94,r*.5],[r*.76,r*.78],[r*.48,r],[r*.26,r*1.1]];E.turn(G,hi?P:[P[0],P[2],P[4],P[5]],n,mat,x,y0+h+.5,z,6,2);if(hi)E.ribs(G,P,8,.16+.1*k,big?M('#8b7f6c'):cp,x,y0+h+.5,z);E.cyl(G,r*.2,r*.24,r*.42,hi?10:5,tr,x,y0+h+.4+r*1.1,z);E.turn(G,[[r*.3,0],[r*.24,r*.16],[r*.06,r*.3],[r*.03,r*.62],[0,r*.64]],hi?10:4,mat,x,y0+h+.4+r*1.5,z)};
  // 公園側主門廳：石材、大圓頂（實際在建築後側；從庭院也看得到圓頂）
  E.bx(G,30,15,24,E.fac('sz_g',5,15,hi?22:11,(f,W,H)=>{f.wall('#c2b8a2',1);f.ashlar(0,4.4,.6,1.2,.1,.2);f.win(W/2,.6,2.6,3.6,{a:3,fr:wt,m:'#6a5442',g:[2,2],sill:0});f.win(W/2,5.6,2.6,6.4,{a:1,fr:wt,fw:.3,m:wt,g:[3,4]});for(const x of[0,W])f.pil(x,.9,4.6,H-1.2,'#d2c8b2');f.band(4.4,.5,wt);f.band(H-1,1,wt)}),0,.3,-46,0,5);E.cor(G,30,24,15.3,.7,1,tr,0,-46);E.box(G,20,2,20,gs,0,16.3,-46);cup(0,-46,9.6,17.6,dm,1);
  if(hi)for(const s of[-1,1])for(const z of[-57,-35]){E.box(G,3,2.4,3,gs,s*13,16.3,z);E.horse(G,s*13,18.7,z,3,br,s*.8,1);E.statue(G,s*10.6,16.3,z,3.4,br,s,{up:1})}
  if(hi){for(let i=0;i<4;i++)E.colm(G,-9+i*6,1.4,-59.2,.8,11,tr,12,1);E.box(G,24,1.4,4,tr,0,12.4,-59);E.pedi(G,25,4,4,tr,0,13.8,-59,PI)}else E.box(G,24,13,3,tr,0,.3,-59);
  for(const s of[-1,1]){E.bx(G,16,13,16,yl(12),s*48,.3,-44,0,4.4);E.cor(G,16,16,12.7,.5,.8,tr,s*48,-44);cup(s*48,-44,5.4,13.4,cp);E.bx(G,14,10.4,14,yl(9),s*49,.3,24,0,4.4);E.cor(G,14,14,10,.5,.8,tr,s*49,24);cup(s*49,24,4.6,10.8,cp)}
  // 半圓柱廊（兩側溫水池後）
  if(hi)for(const s of[-1,1])for(let i=0;i<9;i++){const z=-30+i*5;E.colm(G,s*40.6,.5,z,.42,5.6,tr,10);if(i<8)E.box(G,1.2,.8,5.2,tr,s*40.6,6.1,z+2.5)}
  // 池：中央長方＋兩側半圓
  const wa=M('#ffffff',{r:.2,map:E.tex('sz_w',128,128,(x,w,h)=>{const r=E.rng('szw');x.fillStyle='#6fb0b4';x.fillRect(0,0,w,h);for(let i=0;i<60;i++){x.strokeStyle=i%2?'rgba(214,240,238,.4)':'rgba(40,112,124,.25)';x.lineWidth=1+r();x.beginPath();const a=r()*w,b=r()*h;x.moveTo(a,b);x.quadraticCurveTo(a+8,b-5,a+18,b+(r()-.5)*5);x.stroke()}})}),pool=(p)=>{const ar=p.reduce((s,q,i)=>{const t=p[(i+1)%p.length];return s+q[0]*t[1]-t[0]*q[1]},0);E.flat(G,ar>0?p:p.slice().reverse(),wa,.62,.07);E.mould(G,p,[[0,0],[0,.55],[-.0,.7],[1.1,.7],[1.1,0]].map(q=>[q[0],q[1]]),tr,.3)};
  E.box(G,34,.34,18,wa,0,.3,-4);for(const [w,d,x,z] of[[36,1.1,0,-13.5],[36,1.1,0,5.5],[1.1,20,-17.5,-4],[1.1,20,17.5,-4]])E.box(G,w,.7,d,tr,x,.3,z);
  for(const s of[-1,1]){const p=[],n=hi?20:5;for(let i=0;i<=n;i++){const a=-PI/2+i/n*PI;p.push([s*(21.5+cos(a)*13.5),-6+sin(a)*17])}E.flat(G,s>0?p.slice().reverse():p,wa,.64,.07);const e=p.concat([p[0]]);if(hi)for(let i=0;i<e.length-1;i++){const a=e[i],b=e[i+1],L=Math.hypot(b[0]-a[0],b[1]-a[1]);E.box(G,L+.4,.7,1,tr,(a[0]+b[0])/2,.3,(a[1]+b[1])/2,-Math.atan2(b[1]-a[1],b[0]-a[0]))}}
  // 噴泉雕像、躺椅、陽傘、泳客、蒸氣
  for(const s of[-1,1]){E.lathe(G,[[2,0],[2,.6],[1,.8],[.9,2],[1.5,2.4],[1.5,2.6],[0,2.6]],hi?12:5,tr,s*33,.6,-6);if(hi)E.statue(G,s*33,3.2,-6,2.8,M('#d6cfbf'),-s*PI/2,{up:1})}
  if(hi){const rd=M('#a8423a'),ch=M('#dfe6e8');for(let i=0;i<9;i++){const x=-30+i*7.5,z=15+(i%2)*2;E.cyl(G,.05,.05,2.5,5,M('#8a8378'),x,.3,z);E.cone(G,1.7,.7,8,i%3?rd:M('#3f7263'),x,2.6,z);for(const a of[-1.2,1.2]){E.box(G,.7,.12,1.9,ch,x+a,.62,z+.6);E.box(G,.7,.7,.1,ch,x+a,.7,z-.35).rotation.x=-.5}}const r=E.rng('szp');for(let i=0;i<22;i++){const s=i%2?1:-1,x=i<8?(r()-.5)*28:s*(23+r()*9),z=i<8?-4+(r()-.5)*13:-6+(r()-.5)*20;E.sphere(G,.24,M('#c99a78'),x,1,z,7);E.sphere(G,.32,M(['#c99a78','#8a6248','#d8b090'][i%3]),x,.62,z,6)}for(const [x,z] of[[-24,28],[24,28],[-10,30],[10,30],[-60,52],[60,52]])E.tr(G,x,.3,z,7+(x&3));for(const x of[-16,16])E.lampp(G,x,.3,12,4)}
  else for(const x of[-24,24])E.tr(G,x,.3,28,8);
 }});
// ---------- 國會大廈 ----------
E.add({id:'b_parliament',key:'國會大廈',city:'b',cat:'bldg',name:'國會大廈',nameEn:'Hungarian Parliament Building',
 real:'長 268 m、寬 123 m 的新哥德式建築。照片重點：米白石材立面布滿直條細柱與小尖頂；正中央 96 m 高的暗紅褐色肋條圓頂，頂上白色石燈籠與細尖針；圓頂前方兩側各一座白色高尖塔；左右議事廳是暗紅陡屋頂＋四角尖塔，兩端樓閣同樣陡頂；河側一樓是一長排尖拱廊，下面石砌堤岸階梯。',
 views:[{az:0,el:.1,d:230,t:[0,30,0]},[.55,.22],{az:.05,el:.04,d:140,t:[0,30,40]}],
 build(G,hi){const w='#d6cfc0',fr='#e6e0d3',st=E.st(w,{b:1}),tr=M('#dfd9cb',{r:.9}),rf=E.rf('clay','#573a34'),
   F=(k,W,H,o)=>E.fac('hp_'+k,W,H,hi?14:8,(f)=>{f.wall(w,1);const g=8;f.R(0,0,W,1.2,'#a89f8e');f.win(W/2,1.3,W*.6,5.6,{a:2,fr,fw:.35,m:'#cfc8b9',g:[2,2],gl:['#38414b','#66747f'],sill:0});f.band(g-.6,.5,fr);const nf=Math.max(1,Math.round((H-g-1.4)/7.2)),fh=(H-g-1.4)/nf;for(let i=0;i<nf;i++){const y=g+.5+i*fh;f.win(W/2,y+.3,W*.46,fh*.8,{a:2,fr,fw:.3,m:'#d8d1c3',g:[2,3],gl:['#39434e','#6d7d8a']});if(i)f.band(y-.45,.3,fr)}for(const x of[0,W]){f.pil(x,.95,0,H-.4,fr)}f.R(W*.5-.1,H-1,.2,1,fr);f.band(H-1.1,.5,fr)}),f1=F('a',4.6,23),f2=F('b',4.6,31);
  E.bk(G,290,2,140,E.st('#b3a995',{b:1}),0,-1,0);E.box(G,288,.1,138,E.cobble('#aca392'),0,1,0);
  // 河岸階梯
  if(hi)for(const s of[-1,1])for(let i=0;i<5;i++)E.box(G,30,1-i*.4+1,1,tr,s*70,-1,70.5+i);
  const blk=(x,z,L,D,H,f,rh,rt,cz)=>{E.bx(G,L,H,D,f,x,1,z,0,4.6);E.cor(G,L,D,H+1,.4,.8,tr,x,z);E.roofH(G,L-1,D-1,rh,rf,x,H+1.8,z,0,rt,6)};
  blk(0,12,262,34,23,f1,11,[250,4]);blk(0,-34,120,40,23,f1,9,[112,6]);
  // 前方拱廊（河側低樓）
  E.bx(G,226,10,8,E.fac('hp_g',4.6,10,hi?18:9,(f,W,H)=>{f.wall(w,.9);f.R(0,0,W,1,'#a89f8e');f.win(W/2,1,3.1,7.2,{a:2,fr,fw:.35,m:'#4a4a4a',g:[1,1],gl:['#33373c','#565c61'],sill:0});f.band(H-1,.9,fr);f.pil(0,.8,0,H,fr);f.pil(W,.8,0,H,fr)}),0,1,33,0,4.6);E.box(G,226,.3,8,tr,0,11,33);
  // 議事廳與兩端樓閣：陡屋頂、四角尖塔
  const spr=(x,z,y0,r,hb,hs)=>{if(hi){E.surf(G,8,1,(u,v)=>{const a=u*PI*2+PI/8;return [x+cos(a)*r,y0+v*hb,z+sin(a)*r]},E.fac('hp_s',1.7,8,24,(f,W,H)=>{f.wall(w,.8);f.win(W/2,1.2,.7,5,{a:2,fr,fw:.14,m:fr,g:[1,3],gl:['#39434e','#6d7d8a']});f.band(H-.6,.5,fr)}),8,Math.max(1,Math.round(hb/8)));E.mould(G,E.ngon(r,8,x,z,PI/8),[[0,0],[.3,.3],[.3,.6],[-.2,.6]],tr,y0+hb-.2);E.cone(G,r*1.05,hs,8,tr,x,y0+hb+.3,z,PI/8);for(let k=0;k<4;k++){const a=k*PI/2+PI/4;E.pinn(G,x+cos(a)*r*1.05,y0+hb-.5,z+sin(a)*r*1.05,r*.24,hs*.32,tr,null,4)}E.sphere(G,r*.16,E.gold(),x,y0+hb+hs+.4,z,6)}else E.cone(G,r*1.25,hb+hs,3,tr,x,y0,z)};
  for(const s of[-1,1]){blk(s*64,8,34,44,31,f2,17,[22,5]);for(const a of[-1,1])for(const b of[-1,1])spr(s*64+a*16.6,8+b*21.6,24,2.3,14,13);
   blk(s*124,8,24,56,27,f1,14,[12,30]);for(const a of[-1,1])for(const b of[-1,1])spr(s*124+a*11.6,8+b*27.6,20,2,11,11);
   blk(s*100,-34,14,40,18,f1,7,[4,30]);
   // 圓頂兩側高尖塔
   E.bx(G,8,48,8,F('t',4,48),s*25,1,28,0,4);E.cor(G,8,8,49,.4,.8,tr,s*25,28);spr(s*25,28,49,3.3,9,17);if(hi)for(const a of[-1,1])for(const b of[-1,1])E.pinn(G,s*25+a*3.8,48,28+b*3.8,.8,8,tr,null,4);
   if(hi){E.roofG(G,10,9,7,rf,s*92,23.5,28,PI/2,6,tr);E.pinn(G,s*92,30,33,.5,4,tr,null,4)}}
  // 中央：方座、十六角鼓座、肋條圓頂
  blk(0,8,42,52,33,f2,6,[34,40]);const n=hi?32:10,dz=8;E.cylT(G,17.4,17,n,E.fac('hp_d',6.83,17,hi?16:9,(f,W,H)=>{f.wall(w,.9);f.win(W/2,2,3,11,{a:2,fr,fw:.45,m:fr,g:[2,4],gl:['#39434e','#6d7d8a']});f.pil(0,1.4,0,H-1,fr);f.pil(W,1.4,0,H-1,fr);f.band(H-1.3,.9,fr);f.band(.4,.5,fr)}),0,37,dz,[2*PI*17.4/16,17]);E.mould(G,E.ngon(17.4,n,0,dz),[[0,0],[.8,.5],[.8,1.1],[-.8,1.1]],tr,53.6);
  if(hi)for(let i=0;i<16;i++){const a=(i+.5)/16*PI*2,x=cos(a),z=sin(a);E.box(G,1.3,15,3.4,st,x*19,36,dz+z*19,-a+PI/2);E.pinn(G,x*20,51,dz+z*20,.95,8,tr,null,4);E.seg(G,[x*20,48,dz+z*20],[x*17.4,52,dz+z*17.4],.4,tr,4)}
  const P=[[17.6,0],[17.5,4],[16.6,8.6],[14.8,13],[12,17],[8.4,20.4],[4.6,22.8],[3.4,23.4]];E.turn(G,P,n,rf,0,54.7,dz,12,5);if(hi){E.ribs(G,P.map(p=>[p[0]+.12,p[1]]),16,.42,M('#a99a88',{r:.85}),0,54.7,dz,PI/16,4);for(let r=0;r<2;r++)for(let i=0;i<16;i++){const a=(i+0)/16*PI*2+(r?0:0),R=r?14.9:17.3,y=r?67:58;const q=new THREE.Group();E.box(q,1,1.6,1,tr,0,0,0);E.cone(q,.8,1.8,4,rf,0,1.6,0,PI/4);E.box(q,.5,.9,.1,M('#3a4048'),0,.3,.5);q.position.set(cos(a)*R,y,dz+sin(a)*R);q.rotation.y=PI/2-a;G.add(q)}}
  E.cyl(G,2.5,3,6,hi?12:5,st,0,78,dz);if(hi){E.mould(G,E.ngon(2.6,12,0,dz),[[0,0],[.5,.3],[.5,.7],[-.5,.7]],tr,83.6);for(let i=0;i<8;i++){const a=i/8*PI*2;E.pinn(G,cos(a)*2.9,83,dz+sin(a)*2.9,.35,3,tr,null,4);E.box(G,.7,3.6,.3,M('#454b52'),cos(a)*2.62,79.2,dz+sin(a)*2.62,PI/2-a)}}E.cone(G,2.4,13,hi?8:4,tr,0,84,dz);E.sphere(G,.6,E.gold(),0,97.2,dz,hi?8:5);
  // 牆頂小尖塔
  const pn=(x,z,y,h)=>hi?E.pinn(G,x,y,z,.62,h,tr,null,4):E.cone(G,.9,h,3,tr,x,y,z),stp=hi?4.6:19;for(let x=-108;x<=108;x+=stp)if(Math.abs(x)>21&&!(Math.abs(Math.abs(x)-64)<17)){pn(x,29.2,22.6,6.2)}for(let x=-111;x<=111;x+=hi?4.6:28)pn(x,37,10.4,3.4);if(hi){for(let x=-58;x<=58;x+=4.6)pn(x,-54,22.6,6);for(const s of[-1,1])for(let i=0;i<4;i++)pn(s*64-7.5+i*5,30.2,30.5,6.4)}
  // 中央門廊大山牆窗
  E.roofG(G,8,20,12,rf,0,33.8,33,PI/2,6,tr);if(hi){E.facS(G,[[-8.6,0],[8.6,0],[0,10.4]],-8.6,17.2,10.4,E.fac('hp_r',17.2,10.4,18,(f,W,H)=>{f.wall(w,.8);f.circ(W/2,3.9,2.7,fr);f.circ(W/2,3.9,2.2,'#4a5661');for(let i=0;i<8;i++){const a=i/8*PI*2;f.line([[W/2,3.9],[W/2+cos(a)*2.3,3.9+sin(a)*2.3]],fr,.2)}}),0,33.9,37.04);for(let i=0;i<9;i++)E.statue(G,-9+i*2.25,11.3,37.6,2.6,tr,0);for(const [x,z,h] of[[-120,-58,11],[-90,-62,12],[90,-62,12],[120,-58,11],[-134,58,8],[134,58,8]])E.tr(G,x,1,z,h);for(let i=0;i<9;i++)E.lampp(G,-104+i*26,1,60,5)}
 }});
})();
