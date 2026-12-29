// 放大過的景點（續）：布達佩斯 3 座、布拉提斯拉瓦 3 座、布拉格 1 座、克魯姆洛夫 3 座
(function(){const E=EU,M=E.M,PI=Math.PI,sin=Math.sin,cos=Math.cos,bal=E.bal,urn=E.urn,ppl=E._ppl,parc=E._parc;
const oct=(G,x,z,r,y,h,mat,n,rt,k)=>E.surf(G,n||8,1,(u,v)=>{const a=-u*PI*2+PI/(n||8),q=r+((rt==null?r:rt)-r)*v;return[x+sin(a)*q,y+v*h,z+cos(a)*q]},mat,k||n||8,1);

// ---------- 匈牙利國家博物館 ----------
E.add({id:'b_museum',key:'匈牙利國家博物館',city:'b',cat:'bldg',name:'匈牙利國家博物館',nameEn:'Hungarian National Museum',
 real:'照片重點：淺米色新古典大樓；正中八根高大的科林斯柱撐著大三角山牆，山牆裡是滿滿的白色人物浮雕；門廊抬高在一大片寬石階上，兩側有石墩；後牆素淨、只有一扇深色大門；左右兩翼兩層樓、窗戶整齊；前面花園草地中央有詩人亞諾什的青銅坐像。',
 views:[[.3,.2],[-.7,.35],{az:0,el:.07,d:74,t:[0,13,0]}],
 build(G,hi){const w='#ddd3bd',fr='#efe8d8',tr=M('#ebe4d3',{r:.9}),st=E.st('#cfc5af',{b:.9}),wd='#5d5146',gl=['#333b42','#66747d'],bz=M('#456358',{r:.6,m:.25}),pp=hi?20:10;
  E.pave(G,84,84,.3,E.cobble('#cbbfa9'),0,0);const gr=E.grass('#6f9450');for(const s of[-1,1])E.pave(G,28,34,.5,gr,s*26.6,23);E.pave(G,72,8,.5,gr,0,-37);
  const f=E.fac('bm_w',5,19,pp,(f,W,H)=>{f.wall(w,.8);f.rust(1.4,6.6,.9,.26);f.R(0,0,W,1.4,E.shade(w,-.2));f.win(W/2,2.4,1.5,2.8,{fr,fw:.2,m:wd,gl});f.band(6.8,.7,fr);f.win(W/2,9,1.7,4.4,{fr,fw:.28,m:wd,gl,g:[2,3],ped:'flat'});f.R(W/2-1,8,2,.7,E.shade(w,.3));f.band(H-2.4,.5,fr);f.band(H-1,.9,fr)});
  E.bx(G,80,19,36,f,0,.3,-16,0,5);E.cor(G,80,36,19.2,1,1.2,tr,0,-16);if(hi)for(let i=0;i<62;i++)if(Math.abs(-39+i*1.28)>17)E.box(G,.5,.5,.6,tr,-39+i*1.28,18.9,2.4);
  E.roofH(G,78,34,4.4,E.rf('lead','#8a948e'),0,20.4,-16,0,[58,14],4);
  // 高起的中央與門廊
  E.bx(G,36,25,12,E.fac('bm_c',12,25,pp,(f,W,H)=>{f.wall(w,.7);f.band(H-1.2,1.1,fr)}),0,.3,-2,0,12);
  E.face(G,36,25,E.fac('bm_p',36,25,hi?14:7,(f,W,H)=>{f.wall(w,.7);const c=W/2;f.ashlar(6,24,1.1,3,.03,.12);f.win(c,6.2,3.2,8.4,{fr:E.shade(fr,-.12),fw:.6,m:'#3f2c22',mw:.3,g:[2,4],gl:['#2b1e17','#4a3529'],sill:0,ped:'flat'});for(const x of[-13.2,-8.8,-4.6,4.6,8.8,13.2]){f.R(c+x-.95,7.2,1.9,5,E.shade(w,-.16));f.R(c+x-.75,7.4,1.5,4.6,E.shade(w,.16));f.R(c+x-.95,17,1.9,2.4,E.shade(w,-.08))}f.fade(18,7,0,.3)}),0,.3,4.06);
  E.box(G,37,5.8,9.4,st,0,.3,8.6);for(let i=0;i<9;i++)E.box(G,33,.64*(9-i),1.3,i%2?st:tr,0,.3,14+i*1.15);for(const s of[-1,1]){E.box(G,3,5.2,12.4,st,s*18,.3,18.4);E.box(G,3.5,.6,12.8,tr,s*18,5.5,18.4);if(hi)urn(G,1,s*18,6.1,23,1.4,tr)}
  const col=M('#e6dfcd',{r:.9});for(let i=0;i<8;i++){const x=-16.1+i*4.6;E.colm(G,x,6.1,11.6,1.08,15.6,col,hi?16:6,1);if(hi)for(let k=0;k<8;k++){const a=k*PI/4;E.box(G,.4,1,.2,col,x+sin(a)*1.25,19.6,11.6+cos(a)*1.25,a)}}if(hi)for(const s of[-1,1])E.colm(G,s*16.1,6.1,7.6,1.08,15.6,col,12,1);
  E.box(G,36,3.4,10,E.st(fr),0,21.7,8.4);E.cor(G,36,10,25.1,1.3,1.1,tr,0,8.4);if(hi)for(let i=0;i<30;i++)E.box(G,.6,.5,.8,tr,-17.4+i*1.2,24.8,13.8);
  E.roofG(G,22,38,7.4,E.rf('lead','#8a948e'),0,26.2,2,PI/2,4,tr);E.pedi(G,38.4,7.6,3,tr,0,26.2,12.4,0,st);
  E.facS(G,[[-16.4,0],[16.4,0],[0,6.1]],-16.4,32.8,6.1,E.fac('bm_r',32.8,6.1,hi?18:9,(f,W,H)=>{f.R(0,0,W,H,'#a89d86');const r=E.rng('bmr');for(let k=0;k<3;k++)for(let i=0;i<34;i++){const x=1.8+i*.88+r()*.5,m=(H-.4)*(1-Math.abs(x-W/2)/(W/2));if(m<.7)continue;const h=Math.min(m,(k===0?m*.94:k===1?m*.62:Math.min(m,1.7))*(.85+r()*.2)),b=r()*.12,t=(r()-.5)*.6,u=E.shade('#efe9da',-b);f.line([[x+.12,b],[x+t+.12,h*.72]],'rgba(60,50,36,.5)',.7);f.line([[x,b],[x+t,h*.72]],u,.56);f.line([[x+t,h*.6],[x+t+(r()<.5?-.8:.8),h*(.4+r()*.5)]],u,.2);f.circ(x+t+.07,h*.86-.04,.27,'rgba(60,50,36,.5)');f.circ(x+t,h*.86,.24,'#f5f0e4')}}),0,26.8,13.95);
  if(hi)for(const [x,h]of[[-11,1.7],[-7.6,2.7],[-4,3.8],[0,5],[4,3.8],[7.6,2.7],[11,1.7]])E.statue(G,x,26.8,14.05,h,tr,x*.05,{s:x<0?1:-1,up:x===0});
  // 花園中的青銅坐像、樹
  E.box(G,7,.8,7,tr,0,.3,33);E.lathe(G,[[2.6,0],[2.6,.6],[1.9,1],[1.8,4.4],[2.3,4.8],[2.3,5.3]],hi?10:6,E.st('#d8cfbb'),0,1.1,33);if(hi){E.lathe(G,[[1.3,0],[1.4,1.5],[1,2.2],[1.05,3.4],[.5,4],[0,4.1]],9,bz,0,6.4,33);E.sphere(G,.55,bz,0,10.9,33.1,9);E.seg(G,[.8,9.4,33],[1.4,8,34],.28,bz,5);E.seg(G,[-.8,9.4,33],[-1.2,8.1,34],.28,bz,5);E.box(G,1.9,.6,1.8,bz,0,7.7,33.9);for(const s of[-1,1])E.statue(G,s*2.7,1.1,34.6,2.3,bz,0,{s})}else E._silM(G,0,6.4,33,4.6,bz);
  for(const s of[-1,1])for(const [x,z,h]of hi?[[37,12,11],[33,24,9.6],[37,35,10.4],[18,37,8]]:[[36,15,12],[34,33,11]])E.tr(G,s*x,.7,z,h);if(hi)for(const s of[-1,1]){E.lampp(G,s*10,.3,27,4.2);E.bu(G,1.4,s*22,1.7,10)}
  ppl(G,hi,[[-6,27,'#5b6472'],[-4.6,27.6,'#7a4f45'],[7,29,'#5d6b52'],[12,34,'#3f5377']]);
 }});

// ---------- 多哈尼街猶太會堂 ----------
E.add({id:'b_dohany',key:'多哈尼街猶太會堂',city:'b',cat:'bldg',name:'多哈尼街猶太會堂',nameEn:'Dohány Street Synagogue',
 real:'照片重點：摩爾復興式；黃磚配一道道紅磚橫紋；正面中央大圓拱門，門上一道金字，再上去是大玫瑰花窗和一排五個小圓窗，簷口一整排鋸齒花邊；兩座八角塔從方墩上長出來，也是黃紅條紋，頂著金色與深灰相間的洋蔥圓頂；兩側凸出的翼有三連拱窗；側面一樓整排圓拱廊。',
 views:[[.4,.16],[-.7,.3],{az:0,el:.08,d:88,t:[0,24,0]}],
 build(G,hi){const w='#d3bc8e',rd='#a65f4e',fr='#e4d3aa',tr=M('#cdb486',{r:.9}),dk='#6a5236',gd=E.gold(),gl=['#2c3238','#58646b'],wd='#cdb47e',pp=hi?22:11,rt=M('#a9614c',{r:.9});
  const wall=(f,W,H,s)=>{f.wall(w,.8);for(let y=.9;y<H;y+=1.9)f.R(0,y,W,.4,rd);f.c.globalAlpha=.4;for(let y=0;y<H;y+=.32)f.R(0,y,W,.045,'#8a7048');f.c.globalAlpha=1};
  const dia=(f,x0,x1,y,h)=>{f.R(x0,y,x1-x0,h,rd);const n=Math.max(2,Math.round((x1-x0)/h/1.1));for(let i=0;i<n;i++){const c=x0+(i+.5)*(x1-x0)/n,q=h*.36;f.poly([[c-q,y+h/2],[c,y+h/2+q],[c+q,y+h/2],[c,y+h/2-q]],fr)}};
  const tri=(f,c,y,s)=>{// 三連拱窗外加一圈紅白齒邊大拱
   f.P(c,y-.4,5.6*s,8.8*s,1);f.c.fillStyle=rd;f.c.fill();f.P(c,y-.2,5*s,8.4*s,1);f.c.fillStyle=fr;f.c.fill();f.P(c,y,4.5*s,8*s,1);f.c.fillStyle='#bda36e';f.c.fill();for(const q of[-1,0,1])f.win(c+q*1.42*s,y+.2,1.1*s,4.9*s,{a:1,fr:'#8d7850',fw:.08,m:'#9c8760',gl,g:[2,4],sill:0});for(const [q,h]of[[-.72,6],[.72,6]]){f.circ(c+q*s,y+h*s,.56*s,'#8d7850');f.circ(c+q*s,y+h*s,.42*s,'#39424a')}f.R(c-2.9*s,y-.9,5.8*s,.5,E.shade(fr,-.1))};
  E.pave(G,44,43.4,.3,E.cobble('#b9ae9d'),0,0);
  // 長長的主體：下層拱廊、上層三連窗
  const side=E.fac('bd_s',7.4,24,pp,(f,W,H)=>{wall(f,W,H);f.R(0,0,W,1.2,'#a8977a');f.win(W/2,.6,4.4,7,{a:1,fr,fw:.4,m:'#6b5439',gl:['#2a221b','#5b4a38'],g:[2,2],sill:0});dia(f,0,W,8.8,.9);tri(f,W/2,11.4,.86);dia(f,0,W,H-2.7,.8);f.R(0,H-1.7,W,1.7,fr);for(let i=0;i<8;i++)f.poly([[i*W/8,H-1.7],[(i+.5)*W/8,H-.5],[(i+1)*W/8,H-1.7]],rd)});
  E.bx(G,30,24,30,side,0,.3,-5,0,7.4);E.cor(G,30,30,24.3,.6,.9,tr,0,-5);E.roofG(G,28,24,5,E.rf('slate','#6f6a62'),0,25.2,-5,PI/2,4,tr);
  if(hi){for(const s of[-1,1])for(let i=0;i<20;i++)E.ext(G,[[-.6,0],[.6,0],[.6,.5],[0,1.3],[-.6,.5]],.3,tr,s*15.2,25.2,-19.3+i*1.5,PI/2);for(const [x,z]of[[-15,-20],[15,-20]])E.lathe(G,[[.8,0],[.8,1.2],[1.1,1.4],[1.1,2],[.7,2.4],[.9,3.2],[.4,4],[.06,4.8]],8,M('#5a5348',{r:.8}),x,25.2,z)}
  // 兩側往前凸的翼
  const zf=14.6;for(const s of[-1,1]){const x=s*15.4;E.bx(G,9,25,11,E.fac('bd_e',9,25,pp,(f,W,H)=>{wall(f,W,H);f.R(0,0,W,1.2,'#a8977a');f.win(W/2,1.4,2.8,5.6,{a:1,fr,fw:.34,m:'#6b5439',gl,g:[2,3]});dia(f,0,W,8.8,1);tri(f,W/2,11.2,1);dia(f,0,W,H-2.7,.8);f.R(0,H-1.7,W,1.7,fr);for(let i=0;i<9;i++)f.poly([[i,H-1.7],[i+.5,H-.5],[i+1,H-1.7]],rd)}),x,.3,zf-7,0,9);E.cor(G,9,11,25.3,.6,.9,tr,x,zf-7);if(hi){for(let i=0;i<7;i++)E.ext(G,[[-.55,0],[.55,0],[.55,.5],[0,1.3],[-.55,.5]],.3,tr,x-3.9+i*1.3,26.2,zf-1.4);for(const q of[-1,1])E.lathe(G,[[.8,0],[.8,1.2],[1.1,1.4],[1.1,2],[.7,2.4],[.9,3.2],[.4,4],[.06,4.8]],8,M('#5a5348',{r:.8}),x+q*4.1,26.2,zf-2)}}
  // 正中：大拱門、金字、玫瑰窗、五個小圓窗
  E.bx(G,14,30,10,E.fac('bd_cs',7,30,pp,(f,W,H)=>{wall(f,W,H);f.R(0,H-1.6,W,1.6,fr)}),0,.3,zf-7.6,0,7);
  E.face(G,14,30,E.fac('bd_c',14,30,hi?22:11,(f,W,H)=>{wall(f,W,H);const c=W/2;for(const x of[.5,W-.5])f.R(x-.5,0,1,H,rd);for(const x of[.5,W-.5])for(let y=.6;y<H;y+=1)f.poly([[x-.26,y],[x,y+.3],[x+.26,y],[x,y-.3]],fr);
    f.P(c,0,10.4,12.2,1);f.c.fillStyle='#a48b5c';f.c.fill();f.P(c,0,9.6,11.8,1);f.c.fillStyle=fr;f.c.fill();for(let i=0;i<13;i++){const a=(i+.5)/13*PI,r0=3.5,r1=4.7,q=.1;if(i%2)f.poly([[c+cos(a-q)*r0,7+sin(a-q)*r0],[c+cos(a-q)*r1,7+sin(a-q)*r1],[c+cos(a+q)*r1,7+sin(a+q)*r1],[c+cos(a+q)*r0,7+sin(a+q)*r0]],rd)}
    f.win(c,.05,6.6,10.2,{a:1,fr:'#8d7850',fw:.24,m:'#5a4430',mw:.24,g:[3,4],gl:['#231b15','#4c3b2c'],sill:0});
    dia(f,1,W-1,13.2,.8);f.R(1,14.1,W-2,1.5,'#7d4a38');f.text('ועשו לי מקדש ושכנתי בתוכם',c,14.8,.95,'#e8cc74','bold');dia(f,1,W-1,15.7,.6);
    f.circ(c,20.4,3.7,rd);for(let i=0;i<32;i++){const a=i/32*PI*2;f.circ(c+cos(a)*3.45,20.4+sin(a)*3.45,.15,fr)}f.circ(c,20.4,3.15,'#a48b5c');f.circ(c,20.4,2.75,'#39434b');for(let i=0;i<8;i++){const a=i*PI/4;f.c.strokeStyle='#b89f6e';f.c.lineWidth=.17;f.c.beginPath();f.c.arc(c+cos(a)*1.72,H-20.4-sin(a)*1.72,.82,0,7);f.c.stroke();f.line([[c,20.4],[c+cos(a+PI/8)*2.75,20.4+sin(a+PI/8)*2.75]],'#b89f6e',.17)}f.circ(c,20.4,.75,'#b89f6e');f.circ(c,20.4,.5,'#6c7f8c');
    dia(f,1,W-1,24.5,.5);for(let i=0;i<5;i++){const x=c+(i-2)*2.3;f.circ(x,26.4,.95,rd);f.circ(x,26.4,.78,fr);f.circ(x,26.4,.55,'#39434b');f.R(x-.05,25.9,.1,1,fr);f.R(x-.5,26.35,1,.1,fr)}f.R(0,H-1.9,W,1.9,fr);for(let i=0;i<14;i++){f.poly([[i,H-1.9],[i+.5,H-.4],[i+1,H-1.9]],rd)}}),0,.3,zf-2.56);
  E.cor(G,14,10,30.3,.6,.9,tr,0,zf-7.6);if(hi)for(let i=0;i<11;i++)E.ext(G,[[-.55,0],[.55,0],[.55,.6],[0,1.6],[-.55,.6]],.3,M('#6a5a44',{r:.9}),-6.4+i*1.28,31.2,zf-2.6);if(hi)E.tube(G,Array.from({length:13},(_,i)=>{const a=i/12*PI;return[cos(a)*4.9,7.4+sin(a)*4.9,zf-2.4]}),.3,rt,5);for(let i=0;i<3;i++)E.box(G,11-i,.2*(3-i),1,tr,0,.3,zf-1+0-i*.5+1);
  // 兩座八角塔
  const dkd=M('#4f5355',{r:.55,m:.2}),tt=E.fac('bd_t',3.1,24,pp,(f,W,H)=>{wall(f,W,H);dia(f,0,W,1,.8);f.win(W/2,4,1.05,5,{a:1,fr,fw:.24,m:wd,gl,g:[1,3]});dia(f,0,W,11.4,.8);f.win(W/2,13.4,.95,3.4,{a:1,fr,fw:.2,m:wd,gl,g:[1,2]});dia(f,0,W,18,.7);f.circ(W/2,20.4,.86,rd);f.circ(W/2,20.4,.7,'#efe6cf');for(let i=0;i<8;i++){const a=i*PI/4;f.circ(W/2+cos(a)*.52,20.4+sin(a)*.52,.06,'#3a2e20')}f.line([[W/2,20.4],[W/2,20.9]],'#3a2e20',.08);f.line([[W/2,20.4],[W/2+.32,20.3]],'#3a2e20',.08);f.R(0,H-1.1,W,1.1,fr)});
  const pt=E.fac('bd_p',8,31,pp,(f,W,H)=>{wall(f,W,H);f.R(0,0,W,1.2,'#a8977a');dia(f,0,W,8.8,1);f.win(W/2,11,1.9,7.4,{a:1,fr,fw:.5,m:wd,gl,g:[2,4]});dia(f,0,W,21.4,1);f.circ(W/2,26,1.15,rd);f.circ(W/2,26,.95,fr);f.circ(W/2,26,.66,'#39434b');f.R(W/2-.05,25.4,.1,1.2,fr);f.R(0,H-1.6,W,1.6,fr);for(let i=0;i<8;i++)f.poly([[i,H-1.6],[i+.5,H-.4],[i+1,H-1.6]],rd)});
  for(const s of[-1,1]){const x=s*8.6,z=zf-5;E.bx(G,8,31,9,pt,x,.3,z+1,0,8);E.cor(G,8,9,31.3,.6,.9,tr,x,z+1);oct(G,x,z+.6,4,32.2,24,tt);if(hi)for(const [a,b]of[[-1,-1],[1,-1],[1,1],[-1,1]])E.lathe(G,[[.6,0],[.6,1],[.85,1.2],[.5,1.9],[.65,2.5],[.05,3.8]],7,dkd,x+a*3.5,32.2,z+1+b*4);
   E.mould(G,E.ngon(4,8,x,z+.6,PI/8),[[0,0],[.7,.6],[.7,1.1],[0,1.2]],tr,55.4);E.lathe(G,[[3.5,0],[3.5,1.6],[3.9,1.9],[3.9,2.4]],hi?16:8,rt,x,56.6,z+.6);
   E.turn(G,[[3.2,0],[4.1,.9],[4.5,2.2],[4.2,3.7],[3,5],[1.5,6],[.8,6.5],[.7,7]],hi?16:8,dkd,x,59,z+.6,1,1);if(hi)E.ribs(G,[[3.3,0],[4.2,.9],[4.6,2.2],[4.3,3.7],[3.1,5],[1.55,6.05],[.85,6.6]],12,.34,gd,x,59,z+.6,0,4);E.mould(G,E.ngon(4.35,hi?16:8,x,z+.6),[[0,0],[.22,.2],[.22,.55],[0,.75]],gd,60.8);E.lathe(G,[[.9,0],[1.1,.5],[.6,1],[.8,1.8],[.2,2.6],[.08,4]],hi?9:5,gd,x,65.9,z+.6)}
  // 圍籬與樹
  if(hi){for(const s of[-1,1])for(let i=0;i<5;i++)E.cyl(G,.12,.12,2,5,M('#4b4a46'),s*(8+i*3),.3,19);for(const s of[-1,1])E.lampp(G,s*6.4,.3,18.6,4)}for(const s of[-1,1])E.tr(G,s*18.8,.3,18.4,8);
  ppl(G,hi,[[-2.4,17.6,'#5b6472'],[-1,18.2,'#7a4f45'],[3,19,'#5d6b52']]);
 }});

// ---------- 維達杭亞迪城堡 ----------
E.add({id:'b_vajda',key:'維達杭亞迪城堡',city:'b',cat:'bldg',name:'維達杭亞迪城堡',nameEn:'Vajdahunyad Castle',
 real:'照片重點：湖邊的童話城堡；左邊一座灰石方塔，上段往外張、頂著又高又尖的暗褐屋頂；中間是大廳，陡陡的褐紅屋頂，湖側一排石雕陽台窗、上面四個小尖頂；旁邊小禮拜堂有哥德窗；右後方是下石上紅磚木的門塔、綠色細尖頂和四個小角塔；最右一座矮圓塔戴圓錐屋頂；城堡倒映在湖面，周圍是樹。',
 views:[[.3,.14],[-.65,.3],{az:0,el:.06,d:84,t:[0,20,0]}],
 build(G,hi){const sg=E.st('#a39782',{b:.7}),sl=E.st('#cfc3aa',{b:.8}),tr=M('#d9ceb6',{r:.9}),br=E.rf('brown','#74473a'),rd=M('#8f4536',{r:.9}),cp=M('#5fa388',{r:.55,m:.15}),wd='#5a4a3c',gl=['#2c3238','#5a666d'],pp=hi?20:10,fr='#e0d6c0';
  E.pave(G,84,38.5,.3,E.grass('#6b8f4c'),0,0);E.box(G,82,.1,9.4,M('#5f8793',{r:.16,m:.1}),0,.32,14);E.bk(G,82,1.6,1.2,sg,0,.3,8.8);E.bk(G,82,.7,.7,sg,0,.3,18.8);
  const F=(k,W,H,c,fn)=>E.fac('bv_'+k,W,H,pp,(f,W,H)=>{f.wall(c,1.3);f.ashlar(0,H,.62,1.3,.16,.2);fn(f,W,H)});
  // 左：方塔（上段外張、高尖屋頂）
  const tx=-27,tz=-1;E.bx(G,10,27,10,F('t',10,27,'#9c907b',(f,W,H)=>{f.win(W/2,8,1.3,2.6,{fr,fw:.2,m:wd,gl});f.win(W/2,16.6,1.3,2.6,{fr,fw:.2,m:wd,gl});f.streak(8,.16)}),tx,.3,tz,0,10);E.mould(G,E.rc(10,10,tx,tz),[[0,0],[1.2,2.2],[1.2,2.6]],sg,27.3);E.bx(G,12.4,5,12.4,F('u',12.4,5,'#a99c86',(f,W,H)=>{for(let i=0;i<6;i++)f.win(1.2+i*2,1.4,.8,1.9,{fr,fw:.1,m:wd,gl,g:[1,1]})}),tx,29.9,tz,0,12.4);if(hi)for(let i=0;i<9;i++)for(const [a,b]of[[1,0],[0,1]])for(const s of[-1,1])E.box(G,a?.6:.7,1.6,a?.7:.6,sg,tx+(a?(i-4)*1.35:s*5.6),28,tz+(a?s*5.6:(i-4)*1.35));
  E.roofH(G,13.4,13.4,2.4,br,tx,34.9,tz,0,[9.6,9.6],3);E.roofH(G,9.6,9.6,14,br,tx,37.3,tz,0,[1,1],3);E.cone(G,.24,2.4,5,M('#5b5148'),tx,51.2,tz);if(hi){E.cyl(G,.8,.9,8,7,sl,tx+5.4,36,tz-1);E.cone(G,1.1,1.6,7,br,tx+5.4,44,tz-1);for(let k=0;k<4;k++){const a=k*PI/2;E.box(G,1.5,1.7,1.4,rd,tx+sin(a)*3.9,39.6,tz+cos(a)*3.9,a);E.cone(G,1.3,2,4,br,tx+sin(a)*3.9,41.3,tz+cos(a)*3.9,a+PI/4)}}
  // 中：大廳＋湖側陽台與四個小尖頂
  const hx=-9;E.bx(G,27,16,15,F('h',6.75,16,'#a89b85',(f,W,H)=>{f.win(W/2,2.4,1.5,3,{fr,fw:.24,m:wd,gl});f.win(W/2,10,1.6,3.4,{a:2,fr,fw:.24,m:wd,gl})}),hx,.3,-.6,0,6.75);E.cor(G,27,15,16.3,.6,.8,tr,hx,-.6);E.roofH(G,28.6,16.6,15.6,br,hx,17.1,-.6,0,[17,.6],3);if(hi){for(const s of[-1,1])E.cone(G,.2,2.2,5,M('#5b5148'),hx+s*8.4,32.6,-.6);for(let i=0;i<5;i++)for(const [y,z]of[[21,5.7],[26,3.2]]){const x=hx-8+i*4;if(y>25&&(i===0||i===4))continue;E.box(G,1.1,1,1.3,rd,x,y,z);E.cone(G,.95,1.2,4,br,x,y+1,z,PI/4)}}
  const bz=8.4;E.box(G,26.4,.8,3.4,sl,hx,7.6,bz-.2);if(hi)for(let i=0;i<14;i++)E.ext(G,[[0,0],[1.6,1.6],[1.6,2.4],[0,2.4]],.5,sl,hx-12.6+i*1.94,5.2,7,-PI/2);E.bx(G,25.6,7,2.8,F('b',3.2,7,'#d5cab2',(f,W,H)=>{f.win(W/2,1.8,2,3.9,{a:2,fr:'#efe7d6',fw:.24,m:'#cbbfa6',gl,g:[2,2]});f.band(H-.8,.7,'#efe7d6');for(let i=0;i<4;i++)f.poly([[i*.8+.1,.2],[i*.8+.4,1],[i*.8+.7,.2]],E.shade('#d5cab2',-.2))}),hx,8.4,bz-.4,0,3.2);E.roofH(G,26.6,4,1.8,br,hx,15.4,bz-.6,0,[24,.6],3);
  for(let i=0;i<4;i++){const x=hx-10+i*6.7;E.surf(G,hi?6:4,1,(u,v)=>{const a=PI*(1-u);return[x+cos(a)*1.9,8.2+v*8.6,bz+.7+sin(a)*1.6]},F('o',5.8,8.6,'#dcd2bb',(f,W,H)=>{for(let k=0;k<3;k++)f.win(W*(k+.5)/3,2,1.1,4.2,{a:2,fr:'#f0e9d9',fw:.16,m:'#cbbfa6',gl,g:[1,2]});f.band(H-.7,.6,'#efe7d6')}),1,1);E.cone(G,2.6,6.6,hi?8:5,br,x,16.6,bz+.6);if(hi){E.cone(G,.14,1.2,4,M('#5b5148'),x,23,bz+.6);E.cone(G,1.9,2.6,8,sl,x,5.6,bz+.6).rotation.x=PI}}
  // 小禮拜堂（多邊形、哥德窗）
  const cx=9.6;oct(G,cx,1.6,6.4,.3,15,F('c',4.9,15,'#cbbfa7',(f,W,H)=>{f.win(W/2,4.4,1.9,7.6,{a:2,fr:'#efe7d6',fw:.3,m:'#cbbfa6',gl,g:[2,3]});f.pil(0,.9,0,H,'#ddd2ba');f.band(H-.9,.8,'#efe7d6')}),8);E.box(G,12,15,10,sl,cx,.3,-4);E.cone(G,7.2,8,8,br,cx,15.3,1.6,PI/8);E.roofG(G,12,11,7,br,cx,15.3,-4,PI/2,3,sl);if(hi)for(let k=0;k<5;k++){const a=(k-2)*PI/4+PI/8*0;E.box(G,.9,12,1.4,sl,cx+sin(a+PI/8)*6.7,.3,1.6+cos(a+PI/8)*6.7,a+PI/8);E.pinn(G,cx+sin(a+PI/8)*6.7,12.3,1.6+cos(a+PI/8)*6.7,.7,2.4,sl,null,4)}
  // 右後：門塔（下石、上紅磚木、綠尖頂）
  const gx=20.5,gz=-6;E.bx(G,10,19,10,F('g',10,19,'#b3a68f',(f,W,H)=>{f.win(W/2,.1,3.6,6,{a:1,fr,fw:.5,m:'#46382b',gl:['#241d17','#46382b'],sill:0});f.win(W/2,10,1.5,3,{a:2,fr,fw:.24,m:wd,gl})}),gx,.3,gz,0,10);E.mould(G,E.rc(10,10,gx,gz),[[0,0],[1,1.2],[1,1.6]],sl,19.3);E.bx(G,12,8,12,E.fac('bv_r',12,8,pp,(f,W,H)=>{f.wall('#9a4b3a',1.2);for(let y=.4;y<H;y+=.4)f.R(0,y,W,.05,'rgba(60,24,18,.4)');for(let i=0;i<5;i++)f.win(1.6+i*2.2,3.2,1.2,3,{a:1,fr:'#d8c9ae',fw:.16,m:wd,gl,g:[1,2]});f.band(1.2,.5,'#d8c9ae');f.band(H-.7,.6,'#d8c9ae')}),gx,20.9,gz,0,12);
  E.roofH(G,13.4,13.4,9,br,gx,28.9,gz,0,[4,4],3);E.surf(G,8,1,(u,v)=>{const a=-u*PI*2;return[gx+sin(a)*1.9,37.4+v*4,gz+cos(a)*1.9]},cp,1,1);E.turn(G,[[2.6,0],[2.3,.8],[1.1,2.4],[.7,4],[.9,4.6],[.35,6],[.1,10]],hi?10:5,cp,gx,41.4,gz,1,1);for(const [a,b]of[[-1,-1],[1,-1],[1,1],[-1,1]]){E.cyl(G,1.2,1.2,3.4,hi?8:4,rd,gx+a*5.8,28.6,gz+b*5.8);E.cone(G,1.6,4,hi?8:4,br,gx+a*5.8,32,gz+b*5.8);if(hi)E.cone(G,.4,2.4,5,cp,gx+a*5.8,35.4,gz+b*5.8)}
  // 右：矮圓塔與城牆
  E.cyl(G,4.6,4.8,11,hi?16:8,sg,34,.3,1);E.lathe(G,[[4.6,0],[5.3,1],[5.3,2.8]],hi?16:8,sl,34,11.3,1);E.cone(G,6.1,8.6,hi?16:8,br,34,14.1,1);E.cone(G,.2,1.8,5,M('#5b5148'),34,22.6,1);E.bk(G,9,8,2.4,sg,27.6,.3,2);if(hi)E.cren(G,9,2.4,8.3,1.3,sg,27.6,2,2);E.bk(G,6,9,8,sl,16,.3,-3);E.roofG(G,6,8.6,5,br,16,9.3,-3,0,3,sl);E.bk(G,11,8,2,sg,-37,.3,-2);if(hi)E.cren(G,11,2,8.3,1.3,sg,-37,-2,2);
  // 後翼（巴洛克館，黃白牆）
  E.bx(G,40,14,8,E.fac('bv_q',5,14,pp,(f,W,H)=>{f.wall('#dccfae',1);f.win(W/2,1.6,1.7,3.6,{a:1,fr:'#f2ead8',m:wd,gl});f.band(6.6,.6,'#f2ead8');f.win(W/2,8,1.7,3.6,{fr:'#f2ead8',m:wd,gl,ped:'seg'});f.band(H-.9,.8,'#f2ead8')}),0,.3,-14.6,0,5);E.roofH(G,41,9,5.4,br,0,14.3,-14.6,0,[33,.6],3);
  for(const [x,z,h]of hi?[[-38,5,12],[-20,-14,13],[39.5,-8,12],[31,-14,11],[38,6,9],[-36,-13,12]]:[[-37,4,13],[38,-10,13]])E.tr(G,x,.3,z,h);if(hi)for(let i=0;i<9;i++)E.bu(G,1.2,-22+i*5.3,1.4,7.4);
 }});

// ---------- 聖馬丁大教堂 ----------
E.add({id:'k_martin',key:'聖馬丁大教堂',city:'k',cat:'bldg',name:'聖馬丁大教堂',nameEn:"St. Martin's Cathedral",
 real:'照片重點：白牆的哥德教堂；正面正中一座又高又瘦的白色方塔，窄尖拱窗、一個小圓窗和鐘；塔頂先是圓弧的銅綠帽、鏤空的八角小亭、再一根細長銅綠尖頂，最上面是金色的匈牙利王冠；塔兩側白牆斜斜往下接；後面長長的中殿蓋著紅橘色陡屋瓦，側牆有扶壁與尖拱窗；後端唱詩堂比較低、屋脊上有一支小尖塔。',
 views:[[.45,.12],[-.8,.25],{az:0,el:.06,d:110,t:[0,36,0]}],
 build(G,hi){const w='#e9e4d8',fr='#f6f2e8',tr=M('#efeadf',{r:.9}),st=E.st('#ddd6c6',{b:.9}),rf=E.rf('clay','#a9583e'),cp=E.rf('copper','#86b7a2'),cpd=M('#75a893',{r:.6,m:.1}),gd=E.gold(),wd='#7d7566',gl=['#2c3339','#545f66'],pp=hi?20:10;
  E.pave(G,40.5,47,.3,E.cobble('#b9afa0'),0,-2);E.pave(G,7,34,.5,E.grass('#6f9450'),-16,-6);
  const side=E.fac('km_s',7,19,pp,(f,W,H)=>{f.wall(w,1.1);f.R(0,0,W,1.4,'#b9b0a0');f.win(W/2,3,1.4,2.6,{fr,fw:.2,m:wd,gl});f.win(W/2,7,2.2,9.4,{a:2,fr,fw:.36,m:'#b3a992',gl,g:[2,4]});f.band(H-1,.9,fr);f.streak(4,.12)});
  // 中殿、較低的唱詩堂與多邊形後端
  E.bx(G,20,19,24,side,0,.3,2,0,7);E.cor(G,20,24,19.3,.5,.7,tr,0,2);E.roofG(G,24.4,21.6,17,rf,0,20,2,PI/2,3.6,M(w,{r:.9}));
  E.bx(G,14,17,13,side,0,.3,-15,0,7);const ez=-20.6;E.surf(G,5,1,(u,v)=>{const a=PI+u*PI;return[cos(a)*7*(1),.3+v*17,ez+sin(a)*4.4]},side,3,1);E.roofG(G,14,15.4,12,rf,0,17.3,-14.6,PI/2,3.6,null);E.surf(G,5,1,(u,v)=>{const a=PI+u*PI;return[cos(a)*7.7*(1-v),17.3+v*12,ez-1+(1-v)*sin(a)*4.8]},rf,3,3);
  E.box(G,1.6,2.4,1.6,cpd,0,28.6,-19);E.cone(G,1.2,6,hi?8:4,cpd,0,31,-19);if(hi)E.sphere(G,.3,gd,0,37.2,-19,6);
  if(hi)for(const s of[-1,1]){for(const z of[13.4,6.6,-.4,-7.4]){E.box(G,2.2,13,1.5,st,s*10.8,.3,z);const m=E.ext(G,[[-1.1,0],[1.1,0],[-1.1,3.4]].map(p=>[s*-p[0]*-1,p[1]]),1.5,tr,s*10.8,13.3,z)}for(const z of[-12,-17.4]){E.box(G,1.8,12,1.3,st,s*7.7,.3,z);E.pinn(G,s*7.7,12.3,z,1,2.6,tr,null,4)}}
  // 塔兩側斜牆（照片：白牆像袖子一樣往下斜）
  const W2=[[-11,0],[11,0],[11,13],[5.7,30],[-5.7,30],[-11,13]];E.ext(G,W2,3,st,0,.3,14.4);/* 和扶壁同一種石材 */E.facS(G,W2,-11,22,30,E.fac('km_f',22,30,pp,(f,W,H)=>{f.wall(w,1.1);f.R(0,0,W,1.6,'#b9b0a0');for(const s of[-1,1]){f.win(W/2+s*8.2,4,1.6,7,{a:2,fr,fw:.3,m:'#b3a992',gl,g:[2,3]});f.line([[W/2+s*11,13],[W/2+s*5.7,30]],'#cfc6b4',.9)}f.streak(6,.12)}),0,.3,15.94);
  // 高塔
  const T=11.4,tz=14.4;E.bx(G,T,48,T,E.fac('km_t',T,48,pp,(f,W,H)=>{f.wall(w,1.1);f.R(0,0,W,2,'#b9b0a0');const c=W/2;f.win(c,4.4,2,5,{a:2,fr,fw:.4,m:'#b3a992',gl,g:[2,3]});f.band(14.6,.6,fr);f.win(c,17.4,1.7,5.4,{a:2,fr,fw:.34,m:'#b3a992',gl,g:[2,3]});f.band(28.6,.6,fr);f.circ(c,32,1.5,'#b9ae97');f.circ(c,32,1.2,'#f3efe4');for(let i=0;i<12;i++){const a=i*PI/6;f.circ(c+sin(a)*.95,32+cos(a)*.95,.08,'#3a342c')}f.line([[c,32],[c+.1,32.8]],'#2f2a26',.13);f.line([[c,32],[c+.55,31.7]],'#2f2a26',.13);f.win(c,36.4,2.4,7,{a:2,fr,fw:.4,m:'#b3a992',gl:['#24292e','#454f56'],g:[2,4]});for(const s of[-1,1]){f.pil(c+s*(W/2-.5),.9,2,H-1.4,fr)}f.band(H-1.2,1.1,fr);f.streak(8,.12)}),0,.3,tz,0,T);E.cor(G,T,T,48.3,.8,1.1,tr,0,tz);
  if(hi)for(const s of[-1,1])E.box(G,1.5,22,1.5,st,s*5.2,.3,tz+6);
  // 銅綠弧帽、鏤空小亭、長尖頂、王冠
  const cap=[[1,0],[.94,1],[.85,2.8],[.7,4.8],[.52,6.6],[.42,7.8]];for(let k=0;k<4;k++){const a=k*PI/2;E.surf(G,1,5,(u,v)=>{const q=cap[Math.round(v*5)],r=q[0]*6.3,x=(1-u*2)*r;return[cos(a)*x+sin(a)*r,49.4+q[1],tz-sin(a)*x+cos(a)*r]},cp,3,2)}
  E.lathe(G,[[3.1,0],[3.1,.6],[2.4,.9]],8,cpd,0,57,tz,PI/8);oct(G,0,tz,1.6,57.6,5.4,M('#454f4b',{r:.9}));for(let k=0;k<8;k++){const a=k*PI/4+PI/8;E.box(G,.5,5.4,.5,cpd,sin(a)*2.2,57.6,tz+cos(a)*2.2,a)}E.turn(G,[[3,0],[2.9,.7],[2,2],[1.5,2.8],[1.35,3.6]],8,cp,0,63,tz,6,1);E.cone(G,1.4,12,hi?8:5,cp,0,66.4,tz,PI/8);
  E.lathe(G,[[.2,0],[1.1,.3],[1.15,1],[.95,1.1]],hi?10:6,gd,0,78,tz);E.dome(G,.95,gd,0,79,tz,1.05,hi?10:6);if(hi){for(let i=0;i<8;i++){const a=i*PI/4;E.sphere(G,.2,gd,sin(a)*1.1,79.2,tz+cos(a)*1.1,5)}E.box(G,.16,1.1,.16,gd,.1,79.9,tz);E.box(G,.6,.16,.16,gd,.1,80.5,tz)}
  for(const [x,z,h]of hi?[[-16,8,10],[-16.4,-3,8.4],[-16,-16,9.4],[16.4,-15,8.6]]:[[-16,2,11],[16,-14,9]])E.tr(G,x,.4,z,h);
  if(hi){E.bk(G,1,2.4,33,st,-12.8,.3,-6);E.lampp(G,12.6,.3,19.6,4.2);E.lampp(G,-12.6,.3,19.6,4.2);E.ext(G,E.arch(-1.5,3,3.6,8),.3,M('#4a3626'),14.2-14.2,.3,tz+5.86)}ppl(G,hi,[[4,20.4,'#5b6472'],[5.4,20.8,'#7a4f45'],[-8,20.6,'#5d6b52']]);G.children.forEach(c=>{c.position.z+=2});
 }});

// ---------- 主廣場與舊市政廳 ----------
E.add({id:'k_oldtown',key:'主廣場與舊市政廳',city:'k',cat:'bldg',name:'主廣場與舊市政廳',nameEn:'Main Square & Old Town Hall',
 real:'照片重點：正中一座奶黃色方塔，層層白線腳、上段有欄杆走道、大鐘和拱窗，頂著銅綠巴洛克盔頂；右邊白牆長樓蓋著陡陡的紅瓦大屋頂，屋頂三個紅白菱格小老虎窗，牆上有雕花石凸窗與一段哥德拱窗；左邊是白色山牆的耶穌會教堂；廣場上是羅蘭噴泉：大圓水池、中間石柱，頂上站著騎士。',
 views:[[.3,.22],[-.7,.35],{az:0,el:.08,d:110,t:[0,28,-10]}],
 build(G,hi){const y='#ead68f',fr='#f6edcb',wh='#f0ede4',wf='#fbf9f2',tr=M('#f2e6bd',{r:.9}),tw=M('#f4f1e8',{r:.9}),rf=E.rf('clay','#9b4a35'),cp=E.rf('copper','#6fae97'),cpd=M('#5f9c87',{r:.6,m:.1}),st=E.st('#b9ad97',{b:.8}),gs=M('#8d8576',{r:.92}),wd='#5a4a3c',gl=['#2c3238','#5a666d'],gd=E.gold(),pp=hi?18:9,Z=-22;
  E.pave(G,94,78,.3,E.cobble('#bfb3a0'),0,-4.8);
  // 右：市政廳長樓
  const hx=23.6;E.bx(G,46,21,24,E.fac('ko_h',46,21,hi?14:7,(f,W,H)=>{f.wall(wh,.9);f.R(0,0,W,1.4,'#b9b1a2');f.R(17.6,0,14.4,H-1,'#c4baa6');for(const x of[7.6,11.4,14.8]){f.win(x,3.2,2,3.6,{fr:'#6e675b',fw:.14,m:'#474440',gl});f.win(x,11,2,3.6,{fr:'#6e675b',fw:.14,m:'#474440',gl})}for(const x of[35.4,41.4]){f.win(x,3,2.6,4,{fr:'#6e675b',fw:.14,m:'#474440',gl});f.win(x,11,2.4,3.8,{fr:'#6e675b',fw:.14,m:'#474440',gl})}for(let i=0;i<5;i++)f.win(19.4+i*2.7,11,1.7,5.4,{a:2,fr:'#8f8674',fw:.26,m:'#9b917d',gl,g:[2,3]});f.win(24.8,.2,3,6.4,{a:2,fr:'#8f8674',fw:.4,m:'#55402e',gl:['#2a1f17','#55402e'],sill:0});f.win(20.4,3,1.4,3,{fr:'#8f8674',fw:.2,m:'#474440',gl});f.win(29.2,3,1.4,3,{fr:'#8f8674',fw:.2,m:'#474440',gl});f.band(H-1,.9,wf)}),hx,.3,Z-3,0,46);E.cor(G,46,24,21.3,.7,.9,tw,hx,Z-3);
  E.roofG(G,46.6,26,20,rf,hx,22.2,Z-3,0,3.6,M(wh,{r:.9}));E.box(G,1,18,.8,tw,hx+12,24,Z-2).rotation.x=0;if(hi)E.box(G,1.2,2,2,rf,hx+12,42,Z-3);
  // 屋頂紅白菱格老虎窗、雕花石凸窗與彩瓦小頂
  const dm=E.M('#ffffff',{r:.8,map:E.tex('ko_dia',64,64,(x,W,H)=>{const c=['#b03c34','#f2ece0','#3d5f94','#f2ece0'];const q=16;for(let j=-1;j<5;j++)for(let i=-1;i<5;i++){x.fillStyle=c[((i+j)%4+4)%4];x.beginPath();x.moveTo(i*q+q/2,j*q);x.lineTo(i*q+q,j*q+q/2);x.lineTo(i*q+q/2,j*q+q);x.lineTo(i*q,j*q+q/2);x.fill();x.fillStyle=c[((i-j+1)%4+4)%4];x.beginPath();x.moveTo(i*q+q,j*q+q/2);x.lineTo(i*q+q*1.5,j*q+q);x.lineTo(i*q+q,j*q+q*1.5);x.lineTo(i*q+q/2,j*q+q);x.fill()}})});
  for(const x of[6.6,15.6,27]){const z=Z+7.75;/* 窗面要剛好露出屋面 */E.bk(G,3,3.6,5,dm,x,24.4,z-1.6,0,3);E.ext(G,[[-1.5,0],[1.5,0],[0,2.6]],5,dm,x,28,z-1.6);E.box(G,1.5,2.4,.2,M('#3a4147'),x,25,z+.94);if(hi){E.tube(G,[[x-1.7,27.9,z+.9],[x,30.8,z+.9],[x+1.7,27.9,z+.9]],.18,gs,4);E.cone(G,.24,1.4,5,gs,x,30.8,z+.9)}}
  E.bx(G,5.4,8,2.6,E.fac('ko_o',5.4,8,pp,(f,W,H)=>{f.wall('#b9ad97',1);f.win(W/2,2.4,3,3.6,{fr:'#d8cdb6',fw:.24,m:'#474440',gl,g:[3,2]});f.band(1,.6,'#cfc4ad');f.band(H-1,.8,'#cfc4ad')}),3.6,9.4,Z+10.2,0,5.4);E.bk(G,5.8,2.6,3,E.zs('ko',['#2f6a52','#e8d8a0','#7a3a2c','#3f8a6a']),3.6,17.4,Z+10.2,0,3);if(hi)E.cone(G,3,3,4,gs,3.6,6.4,Z+10,PI/4).rotation.x=PI;E.ext(G,E.arch(-2,4,3.6,8),.4,M('#33291f'),3.6,.3,Z+9.1);if(hi)E.tube(G,Array.from({length:11},(_,i)=>{const a=i/10*PI;return[3.6+cos(a)*2.3,3.9+sin(a)*2.3,Z+9.4]}),.36,gs,5);
  // 正中：奶黃高塔
  const tx=-9,tz=Z+3.4,T=16;const ty=E.fac('ko_t',T,46,pp,(f,W,H)=>{f.wall(y,.9);f.R(0,0,W,1.8,'#b9b1a2');const c=W/2;for(const Y of[11.6,23.4,35])f.band(Y,.9,fr);for(const s of[-1,1])for(const q of[.8,3])f.pil(c+s*(W/2-q),1.2,1.8,H-1.6,fr);f.win(c,3.4,2.2,4.6,{a:1,fr,fw:.36,m:wd,gl,g:[2,2]});f.win(c,14,2,4.6,{fr,fw:.36,m:wd,gl,g:[2,3],ped:'seg'});f.win(c,25.4,1.8,4,{fr,fw:.34,m:wd,gl,g:[2,3],ped:'tri'});f.circ(c,40,2.3,fr);f.circ(c,40,1.9,'#4a5a58');f.circ(c,40,1.5,'#d8b75a');f.circ(c,40,.9,'#4a5a58');f.band(H-1.2,1.1,fr)});
  E.bx(G,T,46,T,ty,tx,.3,tz,0,T);E.cor(G,T,T,46.3,1,1.3,tr,tx,tz);for(const s of[-1,1]){bal(G,hi,tx-7.8,tz+s*7.8,tx+7.8,tz+s*7.8,47.6,tr,1.5);bal(G,hi,tx+s*7.8,tz-7.8,tx+s*7.8,tz+7.8,47.6,tr,1.5)}
  const t2=E.fac('ko_u',12.4,16,pp,(f,W,H)=>{f.wall(y,.9);const c=W/2;for(const s of[-1,1])for(const q of[.8,2.6])f.pil(c+s*(W/2-q),1.1,.6,H-1.6,fr);f.circ(c,4.6,2.5,fr);f.circ(c,4.6,2.1,'#f7f3e6');for(let i=0;i<12;i++){const a=i*PI/6;f.circ(c+sin(a)*1.7,4.6+cos(a)*1.7,.14,'#3a342c')}f.line([[c,4.6],[c+.2,6]],'#2f2a26',.2);f.line([[c,4.6],[c+1,4.1]],'#2f2a26',.2);f.win(c,8.4,2.6,5,{a:1,fr,fw:.4,m:wd,gl:['#22272b','#454f56'],g:[2,3],key:1});f.band(H-1.2,1.1,fr)});
  E.bx(G,12.4,16,12.4,t2,tx,47.6,tz,0,12.4);E.cor(G,12.4,12.4,63.6,1,1.2,tr,tx,tz);if(hi)for(const [a,b]of[[-1,-1],[1,-1],[1,1],[-1,1]]){urn(G,1,tx+a*6.2,64.8,tz+b*6.2,1.6,cpd);urn(G,1,tx+a*7.8,49.1,tz+b*7.8,1.2,tr)}
  const cap=[[1.03,0],[1,1],[.86,2.4],[.66,4],[.52,5.2],[.46,6.2]];for(let k=0;k<4;k++){const a=k*PI/2;E.surf(G,1,5,(u,v)=>{const q=cap[Math.round(v*5)],r=q[0]*6.4,x=(1-u*2)*r;return[tx+cos(a)*x+sin(a)*r,64.8+q[1],tz-sin(a)*x+cos(a)*r]},cp,3,2)}
  oct(G,tx,tz,2.5,71,3.6,M('#46564f',{r:.9}));for(let k=0;k<8;k++){const a=k*PI/4+PI/8;E.box(G,.6,3.6,.6,cpd,tx+sin(a)*2.7,71,tz+cos(a)*2.7,a)}E.turn(G,[[3.6,0],[3.4,.7],[2.2,2],[1.2,3.2],[1,4],[.4,5],[.12,7.4]],hi?12:6,cp,tx,74.6,tz,5,1);E.sphere(G,.6,gd,tx,82.4,tz,7);
  // 左：耶穌會教堂（白山牆）
  const jx=-32.4;E.bx(G,28,22,30,E.fac('ko_j',28,22,hi?14:7,(f,W,H)=>{f.wall(wh,.9);f.R(0,0,W,1.4,'#b9b1a2');const c=W/2;for(const s of[-1,1]){f.win(c+s*7.4,9,2.6,6.4,{a:1,fr:wf,fw:.36,m:wd,gl,g:[2,3]});f.pil(c+s*12.8,1.5,1.4,H-1.4,wf);f.pil(c+s*3.4,1.4,1.4,H-1.4,wf);f.win(c+s*7.4,3,1.4,2,{fr:wf,m:wd,gl})}f.win(c,.2,3.6,6.4,{a:1,fr:'#a49a87',fw:.6,m:'#55402e',gl:['#2a1f17','#55402e'],sill:0});f.win(c,11,2.6,5.4,{a:1,fr:wf,fw:.36,m:wd,gl,g:[2,3]});f.band(H-1.2,1.1,wf)}),jx,.3,Z-6,0,28);E.cor(G,28,30,22.3,.8,1.1,tw,jx,Z-6);E.roofH(G,29,31,14.6,rf,jx,23.4,Z-6,0,[.6,6],3.6);E.cone(G,.3,2.4,5,gd,jx,38,Z-3);if(hi)for(const s of[-1,1]){E.disc(G,1.1,M('#454f56'),jx+s*4,19.6,Z+9.1,0,12)}
  // 羅蘭噴泉
  const fz=17,fx=6,wt=M('#6ea3ae',{r:.16,m:.1}),fs=E.st('#b3a993',{b:.7});for(const [R,H,y0]of[[12,1.6,.3],[7,3.4,1.2]]){E.lathe(G,[[R,0],[R,H*.7],[R+.4,H*.8],[R+.4,H],[R-.8,H],[R-.8,H*.6]],hi?24:10,fs,fx,y0,fz);E.cyl(G,R-.7,R-.7,.1,hi?24:10,wt,fx,y0+H*.78,fz)}
  if(hi)for(let i=0;i<8;i++){const a=i*PI/4;E.sphere(G,.75,gs,fx+sin(a)*7.2,3.2,fz+cos(a)*7.2,7)}
  E.lathe(G,[[2.2,0],[2,1.6],[1.2,2.4],[1.1,4.2],[3.6,5.6],[3.8,6.2],[1.5,6.4],[1.3,7]],hi?14:7,gs,fx,3.6,fz);E.box(G,2.6,4.6,2.6,gs,fx,10.6,fz);E.cor(G,2.6,2.6,15.2,.6,.8,gs,fx,fz);E.box(G,2,2.6,2,gs,fx,16,fz);E.cor(G,2,2,18.6,.4,.6,gs,fx,fz);if(hi){for(let k=0;k<4;k++){const a=k*PI/2+PI/4;E.statue(G,fx+sin(a)*1.9,10.2,fz+cos(a)*1.9,3.6,gs,a)}E.statue(G,fx,19.2,fz,5,gs,0,{up:1});E.seg(G,[fx+1.2,20,fz+.4],[fx+1.6,25.6,fz+.4],.12,gs,4)}else E._silM(G,fx,19.2,fz,5,gs);
  for(const [x,z,h]of hi?[[-36,2,11],[-26,6,10],[-40,14,10],[38,2,9],[28,-1,8]]:[[-34,4,12],[36,1,10]])E.tr(G,x,.3,z,h);
  if(hi){for(const [x,z]of[[-20,16],[30,22],[-16,31],[24,31]])E.lampp(G,x,.3,z,5);for(const [x,z]of[[-24,26],[26,14]]){E.box(G,5,.4,1.4,M('#7a5236'),x,1.4,z);for(const s of[-1,1])E.box(G,.3,1.1,1.2,M('#3f4442'),x+s*2,.3,z)}}
  if(hi)for(const [x,z,c]of[[-10,8,'#5b6472'],[-8,9,'#7a4f45'],[12,2,'#5d6b52'],[22,27,'#3f5377'],[-22,28,'#8a5a4a'],[-20,28.6,'#5b6472']])E.statue(G,x,.35,z,2.3,M(c),x);
  G.children.forEach(c=>{c.position.z+=4.8});
 }});

// ---------- 總統府 ----------
E.add({id:'k_palace',key:'總統府',city:'k',cat:'bldg',name:'總統府（格拉薩爾科維奇宮）',nameEn:'Grassalkovich Palace',
 real:'照片重點：雪白的洛可可宮殿，橫向很長；正中三扇高拱窗、上面白色三角山牆和石像，前面一個開三個拱的陽台門廊，後面深灰綠的弧形屋頂；左右兩翼兩層窗、深灰綠屋頂有小老虎窗；兩端的角樓屋頂再高一階、有白煙囪；前面一整排弧形鍛鐵圍籬、米白石柱頂著石瓶，五支旗桿。',
 views:[[.28,.2],[-.65,.32],{az:0,el:.08,d:66,t:[0,9,0]}],
 build(G,hi){const w='#eceae4',wf='#fbfaf6',g0='#cfcdc6',tr=M('#f6f4ee',{r:.9}),rf=E.rf('slate','#5b655f'),wd='#5b4a3f',gl=['#333c44','#687680'],pp=hi?24:12,Z=-10,st=E.st('#d9d0be',{b:.6}),ir=M('#3a4043',{r:.6,m:.3}),gd=E.gold();
  E.pave(G,80,55,.3,E.cobble('#a9a39a'),0,0);for(const s of[-1,1])E.pave(G,24,9,.45,E.grass('#6f9450'),s*22,4.4);E.pave(G,74,4.6,.45,E.grass('#6f9450'),0,-24);
  const f=(k,W,H,up)=>E.fac('kp_'+k,W,H,pp,(f,W,H)=>{f.wall(w,.5);f.R(0,0,W,.7,'#bdb9af');f.win(W/2,1.5,1.2,1.6,{fr:wf,fw:.16,m:wd,gl,g:[2,2]});f.band(4.4,.5,wf);f.R(W/2-1.3,5.3,2.6,4.8,wf);f.win(W/2,5.8,1.35,2.9,{a:3,fr:wf,fw:.24,m:wd,gl,g:[2,3]});f.R(W/2-.9,9,1.8,.4,E.shade(w,-.1));f.R(0,5,.5,5.4,g0);f.R(W-.5,5,.5,5.4,g0);f.band(H-.9,.8,wf)});
  const f1=f('w',3.6,11.4);E.bx(G,74,11.4,14,f1,0,.3,Z,0,3.6);E.cor(G,74,14,11.5,.6,.7,tr,0,Z);E.roofH(G,74,14.6,5.4,rf,0,12.3,Z,0,[66,1],3);
  // 兩端角樓
  for(const s of[-1,1]){const x=s*30;E.bx(G,16,13,17.4,E.fac('kp_e',4,13,pp,(f,W,H)=>{f.wall(w,.5);f.R(0,0,W,.7,'#bdb9af');f.win(W/2,1.5,1.2,1.6,{fr:wf,fw:.16,m:wd,gl});f.band(4.4,.5,wf);f.R(W/2-1.35,5.3,2.7,5,wf);f.win(W/2,5.8,1.4,3,{a:3,fr:wf,fw:.24,m:wd,gl,g:[2,3],ped:'seg',ph:.3});f.pil(.1,.8,5,H-1,wf);f.pil(W-.1,.8,5,H-1,wf);f.band(H-.9,.8,wf)}),x,.3,Z+.6,0,4);E.cor(G,16,17.4,13.1,.6,.8,tr,x,Z+.6);E.roofH(G,16.6,18,4.2,rf,x,13.9,Z+.6,0,[13.6,15],3);E.roofH(G,13.6,15,4.4,rf,x,18.1,Z+.6,0,[4,2.4],3);if(hi){for(const q of[-1.6,1.6]){E.box(G,1.6,2.6,1.2,tr,x+q,21.6,Z);}for(let i=0;i<3;i++){E.box(G,1.5,1.3,1.4,M('#4c5550',{r:.8}),x-4.6+i*4.6,14.6,Z+8.4);E.box(G,1,.8,.1,M('#2f363a'),x-4.6+i*4.6,14.8,Z+9.14)}}else E.box(G,3.4,2.4,1.2,tr,x,21.6,Z)}
  if(hi)for(const s of[-1,1])for(const x of[13,18.4]){E.box(G,1.3,1.2,1.6,M('#4c5550',{r:.8}),s*x,14,Z+4.8);E.box(G,.8,.7,.1,M('#2f363a'),s*x,14.2,Z+5.64);E.box(G,1,2,1,tr,s*x+1,17,Z-1)}
  // 中央樓：三拱窗、山牆、石像、弧形高屋頂
  const zc=Z+4;E.bx(G,18.6,18,16,E.fac('kp_cs',4.6,18,pp,(f,W,H)=>{f.wall(w,.5);f.band(5.4,.5,wf);f.win(W/2,7,1.5,5.4,{a:1,fr:wf,fw:.26,m:wd,gl,g:[2,4]});f.band(H-1.4,1.2,wf)}),0,.3,zc-6,0,4.6);
  E.face(G,18.6,18,E.fac('kp_c',18.6,18,pp,(f,W,H)=>{f.wall(w,.5);const c=W/2;f.band(5.4,.5,wf);for(const x of[-5.4,0,5.4]){f.R(c+x-1.7,6,3.4,8.4,wf);f.win(c+x,6.6,1.9,6.2,{a:1,fr:wf,fw:.3,m:wd,gl:['#2f3f52','#5f7f9f'],g:[2,4],key:1});f.R(c+x-1.1,14.2,2.2,.9,E.shade('#d8c69a',0))}for(const x of[-8.6,-2.7,2.7,8.6])f.pil(c+x,1,5.9,H-1.6,wf);f.band(H-1.5,1.3,wf)}),0,.3,zc+2.03);
  E.cor(G,18.6,16,18.3,.9,1.1,tr,0,zc-6);E.pedi(G,20.4,4.6,2.6,tr,0,19.4,zc+1.2,0,M(w,{r:.9}));if(hi){E.disc(G,.9,gd,0,20.9,zc+2.4,0,12);for(const [x,q]of[[0,24],[-9.6,19.8],[9.6,19.8]])E.statue(G,x,q,zc+1.2,x?2.4:2.8,tr,0,{up:!x,s:x<0?1:-1});for(const x of[-2.6,2.6])E.statue(G,x,22.9,zc+1.2,2,tr,0,{s:x<0?1:-1})}
  const rp=[[1,0],[.97,1.4],[.86,3.2],[.66,4.8],[.4,5.8]];for(let k=0;k<4;k++){const a=k*PI/2;E.surf(G,1,4,(u,v)=>{const q=rp[Math.round(v*4)],rx=q[0]*9.8,rz=q[0]*8,r=k%2?rx:rz,t=(1-u*2)*(k%2?rz:rx);return[cos(a)*t+sin(a)*r,19.4+q[1],zc-7.4-sin(a)*t+cos(a)*r]},rf,k%2?4:5,2.4)}E.box(G,8,.4,6.6,M('#4c5550',{r:.8}),0,25,zc-7.4);
  // 陽台門廊（三個拱）
  const pc=[];for(const [x,r]of[[-7,2.6],[0,5.4],[7,2.6]])pc.push(E.arch(x-r/2,r,4-r/2,8));E.ext(G,[[-9.2,0],[9.2,0],[9.2,5],[-9.2,5]],1,M(wf,{r:.9}),0,.3,zc+6,0,pc);for(const s of[-1,1])E.box(G,1,5,4,M(wf,{r:.9}),s*8.7,.3,zc+4);E.box(G,19,.6,5,tr,0,5.3,zc+4.2);bal(G,hi,-9.2,zc+6.3,9.2,zc+6.3,5.9,tr,1.1);for(const s of[-1,1])bal(G,hi,s*9.2,zc+2.2,s*9.2,zc+6.3,5.9,tr,1.1);E.box(G,18,4.6,.1,M('#8d8a83'),0,.3,zc+2.2);if(hi)for(let i=0;i<9;i++)E.sphere(G,.42,M(i%2?'#b8434a':'#5d7f48',{r:1}),-8+i*2,6.5,zc+6.8,5);
  // 弧形圍籬、石柱與石瓶、旗桿
  const N=13,fp=i=>{const t=i/(N-1)*2-1;return[t*37.5,19.6+(Math.abs(t)<.56?cos(t/.56*PI/2)*4.4:0)]};for(let i=0;i<N;i++){const[x,z]=fp(i);E.box(G,1.5,5.4,1.5,st,x,.3,z);E.box(G,2,.5,2,tr,x,5.7,z);if(hi)urn(G,1,x,6.2,z,1,tr);if(i<N-1){const[x2,z2]=fp(i+1),L=Math.hypot(x2-x,z2-z),ry=-Math.atan2(z2-z,x2-x);E.box(G,L,1.1,.8,st,(x+x2)/2,.3,(z+z2)/2,ry);if(hi){for(const q of[1.8,4.8])E.box(G,L,.16,.16,ir,(x+x2)/2,q,(z+z2)/2,ry);for(let k=1;k<9;k++){const t=k/9;E.box(G,.13,3.7,.13,ir,x+(x2-x)*t,1.4,z+(z2-z)*t,ry)}}else E.box(G,L,.3,.2,ir,(x+x2)/2,4.6,(z+z2)/2,ry)}}
  const flag=(k,fn)=>E.M('#ffffff',{r:.9,ds:1,map:E.tex('kp_fl'+k,64,64,fn)}),sk=flag('s',(x,W,H)=>{['#f4f3ef','#2f4f9a','#c2382f'].forEach((c,i)=>{x.fillStyle=c;x.fillRect(0,i*H/3,W,H/3+1)});/* 斯洛伐克國徽：紅盾、白色雙十字、藍色三座山 */const X=22,p=(c,k)=>{x.fillStyle=c;x.beginPath();x.moveTo(X-12*k,32-17*k);x.lineTo(X+12*k,32-17*k);x.lineTo(X+12*k,32+4*k);x.quadraticCurveTo(X+11*k,32+14*k,X,32+19*k);x.quadraticCurveTo(X-11*k,32+14*k,X-12*k,32+4*k);x.fill()};p('#ffffff',1.14);p('#c2382f',1);x.fillStyle='#2f4f9a';for(const d of[-6,0,6]){x.beginPath();x.arc(X+d,46-(d?0:3),5,0,7);x.fill()}x.fillStyle='#ffffff';x.fillRect(X-1.5,19,3,22);x.fillRect(X-5,23,10,3);x.fillRect(X-7,30,14,3)}),eu=flag('e',(x,W,H)=>{x.fillStyle='#2c4a9e';x.fillRect(0,0,W,H);x.fillStyle='#f0c83a';for(let i=0;i<12;i++){const a=i*PI/6;x.beginPath();x.arc(32+cos(a)*15,32+sin(a)*20,3,0,7);x.fill()}});for(let i=0;i<5;i++){const x=-15+i*7.5,z=12.6;E.cyl(G,.12,.2,19,5,M('#d5d2cb',{r:.5,m:.2}),x,.3,z);E.sphere(G,.3,gd,x,19.4,z,6);E.plane(G,3.8,2.7,i%2?eu:sk,x+2.05,17.6,z)}
  for(const s of[-1,1])for(const x of hi?[14,20,26,32]:[17,29])E.put(G,new THREE.IcosahedronGeometry(1.3,hi?1:0),M('#4e6d3f',{r:1}),s*x,1.8,5);
  ppl(G,hi,[[-3,14,'#3a4a6a'],[3,14,'#3a4a6a'],[10,25.6,'#7a4f45'],[-12,25.8,'#5d6b52']]);
 }});

// ---------- 瓦茨拉夫廣場 ----------
E.add({id:'p_wenceslas',key:'瓦茨拉夫廣場',city:'p',cat:'bldg',name:'瓦茨拉夫廣場',nameEn:'Wenceslas Square',
 real:'照片重點：很長的大道，中間是寬闊的石板人行帶，兩旁各一排樹和車道；最前端高台上是深色青銅的聖瓦茨拉夫騎馬像，手持長矛旗，四角站著四位聖人；大道兩邊是六、七層樓的淺色商業大樓一棟接一棟，一樓全是店面；雕像前有一塊圓形花圃。',
 views:[[.5,.4],[-.7,.45],{az:0,el:.25,d:110,t:[0,8,0]}],
 build(G,hi){const bz=M('#3f4a45',{r:.55,m:.3}),gr=E.st('#8f8a83',{b:.9}),wd='#5a4c40',gl=['#2e363d','#6b7a84'],pp=hi?16:8,pv=E.cobble('#b7ada0'),as=M('#77756f',{r:.95}),rf=E.rf('clay','#9a5140'),sl=E.rf('slate','#6a6f73');
  E.pave(G,70,110,.3,pv,0,0);for(const s of[-1,1]){E.box(G,8.6,.12,110,as,s*15.4,.28,0);if(hi)for(let i=0;i<13;i++)E.box(G,.22,.03,3.6,M('#d8d4ca'),s*15.4,.4,-50+i*8.4)}
  // 兩側大樓：每棟顏色、樓層、屋頂都不同（淺黃、米白、灰、淡綠、淡紅，照片裡的樣子）
  const B=[['#e6d9ba','#f4ecd8',5,'m'],['#d8d5cd','#efece5',6,'f'],['#d9bfa6','#eedfcd',5,'g'],['#e9e5da','#faf8f1',6,'m'],['#c9cfc0','#e6eadf',5,'g']];
  for(const s of[-1,1])for(let i=0;i<5;i++){const [c,fr,n,rt]=B[(i+(s>0?2:0))%5],L=21.2,fh=3.5,H=4.8+n*fh,z=-44+i*22,x=s*28,ry=-s*PI/2,q=L/6;const m=E.town('pw_'+((i+(s>0?2:0))%5),{W:q,H,wall:c,fr,g:4.8,gk:'shop',gm:['#3f3a36','#5a4438','#45504e'][i%3],m:wd,gl,ppm:pp,fl:Array(n).fill(fh),w:[{w:.44,h:.62,ped:'flat'},{w:.42,h:.6},{w:.42,h:.58,sill:1}],pil:i%2?.5:0});
   E.bx(G,14,H,L,m,x,.3,z,0,q);E.cor(G,14,L,H+.2,.7,1,M(fr,{r:.9}),x,z);
   if(rt==='m'){E.roofH(G,13.6,L-.4,4.6,i%2?sl:rf,x,H+1.2,z,0,[7,L-7],3);if(hi)for(let k=0;k<3;k++){E.box(G,2.2,2,1.8,M(fr,{r:.9}),x-s*5,H+1.8,z-6+k*6);E.box(G,.1,1.3,1.1,M('#39424a'),x-s*6.14,H+2.1,z-6+k*6)}}else if(rt==='g')E.roofG(G,L-.2,14,5,rf,x,H+1.2,z,PI/2,3,M(c,{r:.9}));else{E.box(G,13.4,.3,L-.6,E.rf('lead','#8b8f90'),x,H+1.2,z);E.bx(G,9.4,3,L-5,m,x+s*1.4,H+1.4,z,0,q);E.box(G,10,.4,L-4.4,E.rf('lead','#8b8f90'),x+s*1.4,H+4.4,z)}
   if(hi){for(let k=0;k<4;k++)E.box(G,1.8,.24,3.4,M(['#9a3b33','#3f5b50','#c9b48a','#55606a'][(i+k)%4],{r:.9}),x-s*7.8,3.9,z-7.6+k*5.1);if(rt!=='f')for(const k of[-6,5])E.box(G,1.2,3,1.6,M('#a8604c',{r:.9}),x+s*2,H+4,z+k)}}
  // 行道樹
  for(const s of[-1,1])for(let i=0;i<(hi?11:6);i++){const z=hi?-50+i*9:-46+i*17;if(z>42)continue;E.tr(G,s*9.6,.3,z,hi?6.4+(i%3)*.5:7.6);if(hi&&i<9)E.lampp(G,s*7.6,.3,z+4.5,4.6)}
  // 聖瓦茨拉夫騎馬像：花崗岩高台、四位聖人、長矛旗
  const z=34;for(let i=0;i<3;i++)E.box(G,15-i*1.6,.5,17-i*1.6,gr,0,.3+i*.5,z);E.bk(G,8.4,5.2,11,gr,0,1.8,z);E.box(G,9.2,.8,11.8,gr,0,7,z);E.bk(G,5.6,3.4,8,gr,0,7.8,z);E.box(G,6.2,.6,8.6,bz,0,11.2,z);
  if(hi){E.horse(G,0,11.8,z+.4,6.4,bz,0,1);E.tube(G,[[2,14.4,z+.4],[2.5,26.4,z+.6]],.13,bz,5);E.ext(G,[[0,0],[2.4,.4],[1.7,1.1],[2.4,1.8],[0,2]],.1,bz,2.5,23.6,z+.6);E.cone(G,.3,1,4,bz,2.5,26.4,z+.6)}else{E._silH(G,0,11.8,z,6.2,bz);E.seg(G,[2,14,z],[2.5,26,z],.18,bz,3)}
  for(const [a,b]of[[-1,1],[1,1],[1,-1],[-1,-1]]){E.bk(G,2.6,4.6,2.6,gr,a*5.2,1.8,z+b*6.2);if(hi)E.statue(G,a*5.2,6.4,z+b*6.2,5.2,bz,a*.4,{s:a});else E._silM(G,a*5.2,6.4,z+b*6.2,5.2,bz)}
  // 前方圓花圃與中間帶的草花
  E.surf(G,hi?22:10,2,(u,v)=>{const a=u*PI*2,r=v<.4?1:v<.9?1:0;return[cos(a)*6*r,.3+(v>.4?.7:0),50+sin(a)*4*r]},E.grass('#5f8a45'),4,1);if(hi)for(let i=0;i<14;i++){const a=i/14*PI*2;E.sphere(G,.6,M(i%2?'#c2453c':'#e0b94a',{r:1}),cos(a)*4.4,1.2,50+sin(a)*2.8,5)}
  for(const q of[-34,-6])E.box(G,5,.7,12,E.grass('#6b9450'),0,.3,q);if(hi)for(const q of[-34,-6])for(const s of[-1,1])E.box(G,.5,.9,12.4,gr,s*2.8,.3,q);
  if(hi)for(const [x,q,c]of[[-3,16,'#5b6472'],[-1.6,16.6,'#7a4f45'],[4,8,'#5d6b52'],[5,-18,'#3f5377'],[-5,-20,'#8a5a4a'],[2,22,'#5b6472'],[-6,42,'#7a4f45']])E.statue(G,x,.35,q,2,M(c),x);
 }});

// ---------- 克魯姆洛夫城堡 ----------
E.add({id:'c_castle',key:'克魯姆洛夫城堡',city:'c',cat:'bldg',name:'克魯姆洛夫城堡',nameEn:'Český Krumlov Castle',
 real:'照片重點：長長的宮殿群蓋在灰色岩壁上；左邊上城堡最高大，米灰偏黃的牆上刻畫石塊線、小窗好幾層，橘紅陡瓦頂；往右一棟比一棟低，奶黃色牆、橘紅屋頂、屋頂上小老虎窗和煙囪；牆腳直接連著岩石，岩石下是綠樹。',
 views:[[.3,.18],[-.6,.35],{az:0,el:.08,d:130,t:[0,28,0]}],
 build(G,hi){const rk=E.M('#ffffff',{r:.96,map:E.tex('cc_rock',256,256,(x,W,H)=>{const r=E.rng('ccr');x.fillStyle='#8f8a7e';x.fillRect(0,0,W,H);for(let i=0;i<260;i++){x.fillStyle=E.shade('#8f8a7e',(r()-.55)*.5);const a=r()*W,b=r()*H,w=8+r()*34,h=14+r()*50;x.beginPath();x.moveTo(a,b);x.lineTo(a+w*.6,b+h*.2);x.lineTo(a+w,b+h);x.lineTo(a+w*.2,b+h*.8);x.fill()}for(let i=0;i<50;i++){x.strokeStyle='rgba(50,46,40,.4)';x.lineWidth=1+r()*2;x.beginPath();const a=r()*W,b=r()*H;x.moveTo(a,b);x.lineTo(a+(r()-.5)*26,b+30+r()*40);x.stroke()}for(let i=0;i<60;i++){x.fillStyle=`rgba(84,108,60,${.2+r()*.3})`;x.fillRect(r()*W,r()*H,4+r()*16,2+r()*5)}})}),rf=E.rf('clay','#b2603d'),wd='#5b4a3c',gl=['#2e343a','#5f6b73'],pp=hi?13:6.5,gs=E.grass('#6b8f4c');
  E.pave(G,153,69,.3,gs,0,0);
  // 岩壁：不規則的斜面台地（左高右低）
  const top=[[-70,-28],[72,-28],[73,-6],[52,4],[34,2],[12,9],[-12,8],[-34,13],[-58,12],[-71,4]],hh=[21,8,8,8,12,14,17,20,21,21],bot=top.map((p,i)=>{const o=[4,3,2.5,9,8,10,9,12,10,4][i],n=Math.hypot(p[0]*.35,p[1])||1;return[p[0]+p[0]*.35/n*o*.7,Math.max(-33.5,Math.min(33,p[1]+(p[1]>0?o:p[1]<-20?-3:o*.5)))]});
  {const P=[],U=[],N=top.length,rn=E.rng('cc'),L=hi?5:2,J=[];for(let i=0;i<N;i++){J[i]=[];for(let k=0;k<=L;k++){const t=k/L,j=k&&k<L?(rn()-.5)*3:0;J[i][k]=[bot[i][0]+(top[i][0]-bot[i][0])*Math.pow(t,.7)+j,.3+hh[i]*t,bot[i][1]+(top[i][1]-bot[i][1])*Math.pow(t,.7)+j]}}const tri=(a,b,c)=>{for(const v of[a,b,c]){P.push(...v);U.push((v[0]+v[2])/26,v[1]/26)}};for(let i=0;i<N;i++){const j=(i+1)%N;for(let k=0;k<L;k++){const a=J[i][k],b=J[j][k],c=J[j][k+1],d=J[i][k+1];tri(a,c,b);tri(a,d,c)}}E.put(G,E.geo(P,U),rk,0,0,0);
   const P2=[],U2=[],c=[0,15,-10];for(let i=0;i<N;i++){const j=(i+1)%N;for(const v of[J[i][L],c,J[j][L]]){P2.push(...v);U2.push(v[0]/8,v[2]/8)}}E.put(G,E.geo(P2,U2),gs,0,0,0)}
  const F=(k,W,H,c,fr,rows,o)=>E.fac('cc_'+k,W,H,pp,(f,W,H)=>{f.wall(c,1.3);if(o)f.ashlar(0,H,1.1,2.2,.07,.16);f.R(0,0,W,1.2,E.shade(c,-.16));rows.forEach(([y,h,w,n])=>{for(let i=0;i<n;i++)f.win(W*(i+.5)/n,y,w,h,{fr,fw:.24,m:wd,gl})});f.band(H-.9,.8,fr);f.streak(6,.14)});
  const hs=(x,y,z,w,h,d,rh,m,bw,o)=>{o=o||{};E.bk(G,w-.5,7,d-.5,E.st('#a69c88',{b:.9}),x,y-7,z);E.bx(G,w,h,d,m,x,y,z,0,bw);E.cor(G,w,d,y+h,.5,.6,M(o.tc||'#e2d6b8',{r:.9}),x,z);if(o.hip)E.roofH(G,w+1.4,d+1.4,rh,rf,x,y+h+.6,z,0,[Math.max(.6,w-d),.6],3.4);else E.roofG(G,w,d+1.6,rh,rf,x,y+h+.6,z,0,3.4,M(o.g||'#d9c79c',{r:.9}));
   if(hi){const n=Math.round(w/8);for(let i=0;i<n;i++){const X=x-w/2+(i+.5)*w/n,q=.34,Z=z+(d/2+.8)*(1-q);E.box(G,1.5,1.7,2.4,M('#d9c79c',{r:.9}),X,y+h+.6+rh*q-.3,Z-.8);E.box(G,.9,1,.1,M('#3a4147'),X,y+h+.6+rh*q+.1,Z+.44);E.roofG(G,1.7,2.8,1.1,rf,X,y+h+2+rh*q-.0,Z-.8,PI/2,3.4,null)}for(let i=0;i<Math.max(2,n-1);i++)E.box(G,1.2,3.4,1.2,M(i%2?'#b56a50':'#d8cbb0',{r:.9}),x+(o.hip?.32:1)*(i*w*.72/Math.max(1,n-2)-w*.36),y+h+rh-1,z-(i%2?1.6:-1))}};
  // 上城堡：最高的一區
  const up=F('up',9,25,'#c9b48c','#e2d3b0',[[2.4,1.6,1,2],[7,2.8,1.4,2],[13,2.8,1.4,2],[19,2.2,1.3,2]],1),up2=F('u2',9,22,'#d2bf96','#e9dcbb',[[2.4,1.6,1,2],[7.4,2.8,1.4,2],[13.4,2.8,1.4,2],[18.4,1.8,1.2,2]],1);
  hs(-44,20.6,-4,50,24,20,12,up2,9);hs(-21,20.6,-3,19,29,24,13,up,9.5,{hip:1});hs(-60,20.6,-18,24,20,16,9,up2,8);
  // 往右一階一階降低：奶黃色的宮殿
  const yl=F('yl',7,17,'#e3c67e','#f3e4b8',[[2.2,2.4,1.3,2],[7,2.8,1.4,2],[12.2,2.4,1.3,2]]),yl2=F('y2',7,13,'#e8d199','#f6eac8',[[2.2,2.4,1.3,2],[7.6,2.6,1.3,2]]);
  E.box(G,28,4,17,rk,3,11.6,-9);hs(3,15.4,-8,29,17,16,10,yl,7.25,{g:'#e3c67e'});hs(28,11.4,-11,24,17,15,10,yl,8,{g:'#e3c67e',hip:1});hs(54,8,-15,32,13,13,8,yl2,8,{g:'#e8d199'});hs(20,13,-23,30,14,9,7,yl2,7.5,{g:'#e8d199'});
  // 前面的擋土牆與圓角堡
  const wl=E.st('#b3a78f',{b:.9});E.bk(G,40,6,2,wl,30,.3+6,3);E.cyl(G,5,5.6,16,hi?14:7,wl,53,.3,0);E.cone(G,6,7,hi?14:7,rf,53,16.3,0);E.bk(G,30,9,2.4,wl,-34,13,9.6);if(hi)for(let i=0;i<9;i++)E.ext(G,E.arch(-1,2,2,6),.2,M('#6f675a',{r:.95}),-47+i*3.3,14,10.92);
  // 岩石下的樹
  const rn=E.rng('cct');for(let i=0;i<(hi?26:10);i++){const x=-72+i*(hi?5.7:15.4)+rn()*2,z=22+rn()*8;E.tr(G,x,.3,z,8+rn()*4.5,i%5===4?'con':0,'c'+i)}if(hi)for(let i=0;i<16;i++)E.bu(G,1.5+rn(),-66+i*8.4,8+rn()*7-(i>9?5:0),13+rn()*4-(i>8?6:0));
 }});

// ---------- 聖維特教堂（克魯姆洛夫） ----------
E.add({id:'c_vitus',key:'聖維特教堂',city:'c',cat:'bldg',name:'聖維特教堂',nameEn:'Church of St. Vitus',
 real:'照片重點：奶白牆的哥德教堂；側面一根根細扶壁夾著又高又窄的尖拱窗；中殿是很陡的深灰石板屋頂，後半唱詩堂低一階、換成橘紅瓦；正面細高的八角塔，深色尖頂四周圍著小尖角；整座站在石砌高台上，旁邊一排白色矮屋。',
 views:[[.8,.12],[-.8,.25],{az:PI/2,el:.06,d:110,t:[0,32,0]}],
 build(G,hi){const w='#eae3d0',fr='#f6f1e4',tr=M('#efe8d8',{r:.9}),st=E.st('#dcd3bf',{b:.9}),sl=E.rf('slate','#50575e'),rf=E.rf('clay','#b2603d'),dk=E.rf('slate','#43494c'),wd='#8d8472',gl=['#2c3339','#525d64'],pp=hi?20:10,gd=E.gold(),ws=E.st('#a2967f',{b:.8});
  E.pave(G,30,65,.3,E.cobble('#b9afa0'),0,0);E.bk(G,28,4.4,58,ws,0,.3,-2.4);E.box(G,28.6,.5,58.6,tr,0,4.7,-2.4);const y=5.2;
  const side=(k,W,H,wy,wh)=>E.fac('cv_'+k,W,H,pp,(f,W,H)=>{f.wall(w,1.2);f.R(0,0,W,1.6,'#c4baa5');f.win(W/2,wy,W*.36,wh,{a:2,fr,fw:.34,m:'#aaa08a',gl,g:[3,6]});f.band(H-.9,.8,fr);f.streak(4,.14)});
  // 中殿（深灰頂）、唱詩堂（橘紅頂）、多邊形後端
  E.bx(G,19,25,26,side('n',6.5,25,4.4,18),0,y,3,0,6.5);E.cor(G,19,26,y+25,.5,.7,tr,0,3);E.roofG(G,26,20.4,20,sl,0,y+25.7,3,PI/2,3.4,M(w,{r:.9}));
  E.bx(G,13,19,13,side('c',6.5,19,4,13),0,y,-16.4,0,6.5);E.surf(G,5,1,(u,v)=>{const a=PI+u*PI;return[cos(a)*6.5,y+v*19,-22.8+sin(a)*5.2]},side('c',6.5,19,4,13),3,1);E.roofG(G,13.4,14.4,13,rf,0,y+19.4,-16.4,PI/2,3.4,null);E.surf(G,5,1,(u,v)=>{const a=PI+u*PI;return[cos(a)*7.2*(1-v),y+19.4+v*13,-23+sin(a)*5.8*(1-v)]},rf,3,3);E.cone(G,.6,4,hi?6:4,M('#5a6660'),0,y+31.6,-20);
  if(hi){for(const s of[-1,1]){for(let i=0;i<=4;i++){const z=16-i*6.5;E.box(G,1.7,17,1.2,st,s*10.3,y,z);E.box(G,1.2,4.6,1.1,tr,s*10,y+17,z);E.pinn(G,s*10,y+21.6,z,.8,1.8,tr,null,4)}for(const z of[-16.4,-22.6]){E.box(G,1.5,14,1.1,st,s*7.2,y,z);E.pinn(G,s*7.2,y+14,z,.9,2,tr,null,4)}for(let i=0;i<4;i++){E.box(G,1.5,1.2,1.1,M('#4a5157'),s*(10.2*(1-.42)),y+25.4+20*.42,13-i*6.5);}}for(const a of[-.55,.55])E.box(G,1.1,14,1.3,st,sin(a+PI)*6.9*1.0,y,-22.8+cos(a+PI)*5.8,a)}
  // 正面山牆與大門
  E.face(G,19,25,E.fac('cv_f',19,25,pp,(f,W,H)=>{f.wall(w,1.1);f.R(0,0,W,1.6,'#c4baa5');for(const s of[-1,1])f.win(W/2+s*7,7,1.8,11,{a:2,fr,fw:.3,m:'#aaa08a',gl,g:[2,5]});f.band(H-.9,.8,fr)}),0,y,16.05);
  // 高塔：方底、八角身、深色尖頂與四個小尖角
  const tz=18.6;E.bx(G,9.4,29,8.6,E.fac('cv_t',9.4,29,pp,(f,W,H)=>{f.wall(w,1.1);f.R(0,0,W,1.6,'#c4baa5');f.band(10,.5,fr);f.win(W/2,12.4,1.9,6.4,{a:2,fr,fw:.3,m:'#aaa08a',gl,g:[2,3]});f.band(21.4,.5,fr);f.win(W/2,23,1.4,3.4,{a:2,fr,fw:.24,m:wd,gl});f.pil(.4,.9,1.8,H-1,fr);f.pil(W-.4,.9,1.8,H-1,fr);f.band(H-.9,.8,fr)}),0,y,tz,0,9.4);E.cor(G,9.4,8.6,y+29,.5,.8,tr,0,tz);{const a=parc(4.6,8,1,3.2,6.6,0);E.ext(G,[[-2.3,0],[2.3,0],[2.3,6],[0,8.6],[-2.3,6]],.5,st,0,y,tz+4.4,0,a.holes);E.ext(G,a.holes[0].slice().reverse(),.2,M('#5a4330',{r:.9}),0,y,tz+4.36)}
  oct(G,0,tz,4.5,y+29.8,17,E.fac('cv_o',7.2,17,pp,(f,W,H)=>{f.wall(w,1);for(const x of[1.8,5.4])f.win(x,1.4,1.3,5.6,{a:2,fr,fw:.24,m:wd,gl:['#22272b','#454f56'],g:[2,3]});f.band(8.4,.5,fr);f.circ(1.8,11.4,1.35,'#b9ae97');f.circ(1.8,11.4,1.1,'#f4f0e6');for(let i=0;i<12;i++){const a=i*PI/6;f.circ(1.8+sin(a)*.86,11.4+cos(a)*.86,.08,'#3a342c')}f.line([[1.8,11.4],[1.8+.1,12.1]],'#2f2a26',.12);f.line([[1.8,11.4],[1.8+.5,11.2]],'#2f2a26',.12);f.band(H-3,.4,fr);f.band(H-.9,.8,fr)}),8,null,4);
  E.mould(G,E.ngon(4.5,8,0,tz,PI/8),[[0,0],[.8,.6],[.8,1.2],[0,1.3]],tr,y+46.6);E.turn(G,[[5.3,0],[4,2.4],[2.4,8],[1.2,16],[.12,25]],hi?8:5,dk,0,y+47.8,tz,6,5);if(hi){for(let k=0;k<4;k++){const a=k*PI/2+PI/4,X=sin(a)*4.4,Z=tz+cos(a)*4.4;E.cyl(G,1.1,1.1,2.6,6,tr,X,y+46.4,Z);E.cone(G,1.4,6.4,6,dk,X,y+49,Z)}for(let k=0;k<4;k++){const a=k*PI/2;E.ext(G,[[-1.3,0],[1.3,0],[0,3]],2.2,dk,sin(a)*3,y+48.4,tz+cos(a)*3,a)}}else for(const s of[-1,1])E.cone(G,1.3,6,4,dk,s*3.6,y+48,tz+2);
  E.sphere(G,.5,gd,0,y+73.2,tz,7);E.box(G,.18,2.6,.18,gd,0,y+73.6,tz);if(hi)E.box(G,1.2,.18,.18,gd,0,y+75.2,tz);
  // 高台旁的白色矮屋（照片：唱詩堂側面）、樹
  const lh=E.town('cv_h',{W:3.4,H:6,wall:'#f0ebe0',fr:'#faf7ef',g:2.6,gk:'plain',m:wd,gl,fl:[3.4],w:[{w:.34,h:.46}]});E.bx(G,3.6,6,17,lh,11.4,y,-19,0,3.4);E.roofH(G,4.2,17.6,1.8,rf,11.4,y+6,-19,0,[.4,14],3);
  for(const [x,z,h]of hi?[[-12,-24,8],[-12.4,22,7],[12.6,24,7]]:[[-12,-24,8],[12.4,24,8]])E.tr(G,x,z>20?.3:y,z,h);for(let i=0;i<4;i++)E.box(G,8,1.1*(4-i),1.3,ws,0,.3,27.4+i*1.2);ppl(G,hi,[[4,31.4,'#5b6472'],[-5,31,'#7a4f45']]);
 }});

// ---------- 城堡塔樓 ----------
E.add({id:'c_tower',key:'城堡博物館與城堡塔樓',city:'c',cat:'bldg',name:'城堡塔樓與小城堡',nameEn:'Castle Tower & Little Castle',
 real:'照片重點：圓筒形高塔，牆面彩繪成粉紅、奶黃和灰的石塊與人物；中段一圈文藝復興圓拱走廊，上面再一圈小一號的塔身、有鐘；頂上暗綠色斜屋頂、四座小角塔、再一層小亭與尖頂，全部頂著金球；塔腳連著小城堡，奶黃彩繪牆、橘紅瓦頂，站在岩石上。',
 views:[[.4,.12],[-.8,.3],{az:0,el:.06,d:120,t:[0,40,0]}],
 build(G,hi){const cr='#ecd9b0',pk='#dba691',fr='#f5ead0',tr=M('#eedfbd',{r:.9}),rf=E.rf('clay','#b2603d'),cp=E.rf('copper','#66806f'),cpd=M('#5a7364',{r:.65,m:.1}),gd=E.gold(),wd='#5b4a3c',gl=['#2c3238','#5a666d'],pp=hi?18:9,rk=E.st('#98917f',{b:1.4}),tx=-2,tz=2,R=6.6;
  E.pave(G,31,33.5,.3,E.cobble('#b7ac9a'),0,0);
  // 岩石底座
  {const n=hi?14:8,rn=E.rng('ct');const rr=Array.from({length:n},()=>1+(rn()-.5)*.12);for(const [r0,r1,y0,y1]of[[1,.95,.3,3.4],[.95,.86,3.4,6.6]]){const P=[],U=[];for(let i=0;i<n;i++){const j=(i+1)%n,p=(k,r,y)=>{const a=k/n*PI*2;return[cos(a)*14.4*r*rr[k],y,-.6+sin(a)*15*r*rr[k]]};const a=p(i,r0,y0),b=p(j,r0,y0),c=p(j,r1,y1),d=p(i,r1,y1);for(const v of[a,c,b,a,d,c]){P.push(...v);U.push((v[0]+v[2])/8,v[1]/8)}}E.put(G,E.geo(P,U),rk,0,0,0)}const P=[],U=[];for(let i=0;i<n;i++){const j=(i+1)%n,p=k=>{const a=k/n*PI*2;return[cos(a)*14.4*.86*rr[k],6.6,-.6+sin(a)*15*.86*rr[k]]};for(const v of[p(i),[0,6.6,-.6],p(j)]){P.push(...v);U.push(v[0]/8,v[2]/8)}}E.put(G,E.geo(P,U),E.cobble('#b7ac9a'),0,0,0)}
  // 小城堡：彩繪奶黃牆、橘紅屋頂
  const hb=E.fac('ct_h',5,13,pp,(f,W,H)=>{f.wall(cr,1.1);f.R(0,0,W,1.2,'#c0b294');for(const x of[0,W])for(let y=1.2;y<H-1;y+=1.1)f.R(x-.5,y,1,.9,Math.round(y/1.1)%2?pk:'#c9b48e');for(const y of[2.4,8]){f.win(W/2,y,1.4,2.6,{fr:pk,fw:.3,m:wd,gl,g:[2,3],ped:'tri',ph:.4})}f.band(6.2,.7,pk);f.R(.8,6.4,W-1.6,.24,fr);f.band(H-.9,.8,fr)});
  E.bx(G,20,13,9,hb,2.6,6.4,-8.4,0,5);E.cor(G,20,9,19.4,.5,.6,tr,2.6,-8.4);E.roofG(G,20,10.4,7.6,rf,2.6,20,-8.4,0,3.2,M(cr,{r:.9}));E.bx(G,8.4,11,16,hb,9,6.4,-.4,0,5);E.cor(G,8.4,16,17.4,.5,.6,tr,9,-.4);E.roofG(G,16,9.8,6.6,rf,9,18,-.4,PI/2,3.2,M(cr,{r:.9}));if(hi){for(const z of[-3.6,2.6]){E.box(G,1.8,1.5,1.3,tr,12,19.6,z);E.cone(G,1.2,1.2,4,rf,12,21.1,z,PI/4)}for(const [x,z]of[[-3,-7],[6,-9.6],[9.4,3]])E.box(G,1.1,3,1.1,M('#c9a58c',{r:.9}),x,24,z)}
  // 塔身：下段彩繪石塊、花帶與人物
  const seg=hi?28:12;const cyl=(r0,r1,y,h,m,ru)=>E.surf(G,seg,1,(u,v)=>{const a=u*PI*2+PI/2,q=r0+(r1-r0)*v;return[tx+cos(a)*q,y+v*h,tz+sin(a)*q]},m,ru||4,1);
  cyl(R+.9,R+.2,4.4,6,E.st('#bfb298',{b:1}));
  cyl(R,R-.25,10.2,31,E.fac('ct_b',10.4,31,hi?22:11,(f,W,H)=>{f.wall('#e8cfae',1.1);for(let y=0;y<8;y+=1.15){const o=Math.round(y/1.15)%2;for(let i=-1;i<6;i++){f.R(i*2.08+(o?1.04:0)+.07,y+.07,1.94,1.01,['#d9b299','#e6d2ac','#c9b89c'][((i*2+o*3)%3+3)%3])}}f.band(8.2,.8,pk);
   for(let i=0;i<4;i++){const x=(i+.5)*W/4;f.R(x-1,10,2,6.4,'#f1e3c4');f.P(x,10.3,1.6,5.6,1);f.c.fillStyle=i%2?'#7f8f97':'#b98a72';f.c.fill();if(i%2===0){f.circ(x,14.2,.34,'#ecd6b8');f.poly([[x-.55,10.6],[x-.42,13.6],[x+.42,13.6],[x+.55,10.6]],'#8a5a4c');f.line([[x+.3,13],[x+.62,12.2]],'#ecd6b8',.16)}else f.win(x,11,1.1,3.6,{a:1,fr,fw:.12,m:wd,gl})}
   f.band(17,.9,'#c9b48e');for(let i=0;i<13;i++)f.circ(i*.8+.4,17.45,.24,i%2?pk:fr);for(let i=0;i<8;i++)f.R(i*1.3+.12,18.4,1.06,5,i%2?'#dfb39c':'#f0dfbb');for(let i=0;i<4;i++)f.win((i+.5)*W/4,19.2,.95,2.8,{fr,fw:.2,m:wd,gl});f.band(23.6,.8,pk);for(let i=0;i<4;i++){const x=(i+.5)*W/4;f.circ(x,27,1.25,'#c9b48e');f.circ(x,27,1,'#8c9ba0');f.circ(x,27,.5,fr)}f.band(H-1.6,.6,fr);f.band(H-.8,.7,pk);f.streak(6,.1)}));
  // 圓拱走廊（真的有柱子和深度）
  const y1=41.2;E.lathe(G,[[R-.3,0],[R+1.3,1.5],[R+1.5,1.7],[R+1.5,2.3]],seg,tr,tx,y1-1.6,tz);const n=hi?14:9;cyl(R-1.5,R-1.5,y1+.6,6.4,E.fac('ct_g',2.6,6.4,hi?26:13,(f,W,H)=>{f.wall('#d8bb9c',1);f.win(W/2,1.2,1.1,3.6,{a:1,fr:pk,fw:.24,m:wd,gl,g:[2,2]})}),n);
  if(hi)for(let i=0;i<24;i++){const a=(i+.5)/24*PI*2;E.cyl(G,.12,.16,1.1,5,tr,tx+sin(a)*(R+1.1),y1+.7,tz+cos(a)*(R+1.1))}E.lathe(G,[[R+.85,0],[R+1.35,0],[R+1.35,.25],[R+.85,.25]],seg,tr,tx,y1+1.8,tz);
  for(let i=0;i<n;i++){const a=(i+.5)/n*PI*2;E.cyl(G,.24,.3,4.6,hi?8:4,tr,tx+sin(a)*(R+1.05),y1+.7,tz+cos(a)*(R+1.05));if(hi){const b=(i+1)/n*PI*2,wW=2*PI*(R+1.05)/n;const g=E.arch(-wW*.4,wW*.8,.2,7);E.ext(G,[[-wW/2,0],[wW/2,0],[wW/2,1.9],[-wW/2,1.9]],.5,M(i%2?'#ecd9b0':'#e3c6a6',{r:.9}),tx+sin(b)*(R+1.02),y1+4.6,tz+cos(b)*(R+1.02),b,[g.map(p=>[p[0],p[1]+.02])])}}
  if(!hi)E.lathe(G,[[R+1.2,0],[R+1.2,1.2]],seg,tr,tx,y1+5.3,tz);E.lathe(G,[[R+.9,0],[R+1.7,.5],[R+1.7,1]],seg,tr,tx,y1+6.4,tz);
  // 走廊上方：斜屋頂、四座小角塔、鐘樓段
  E.turn(G,[[R+1.8,0],[R-.4,1.7],[R-2,2.8]],seg,cp,tx,y1+7.4,tz,10,1);const y2=y1+9.6;cyl(4.7,4.6,y2,7.6,E.fac('ct_u',7.4,7.6,hi?24:12,(f,W,H)=>{f.wall('#e8cfae',1);for(let i=0;i<4;i++)f.R(i*1.85,0,.9,H,i%2?'#dfb39c':'#d8c39a');f.circ(W/2,3.8,1.9,fr);f.circ(W/2,3.8,1.6,'#3e5568');for(let i=0;i<12;i++){const a=i*PI/6;f.circ(W/2+sin(a)*1.25,3.8+cos(a)*1.25,.12,'#e2c670')}f.line([[W/2,3.8],[W/2+.15,4.9]],'#e2c670',.16);f.line([[W/2,3.8],[W/2+.8,3.4]],'#e2c670',.16);for(const x of[.8,W-.8])f.win(x,2,.9,3.4,{a:1,fr,fw:.16,m:wd,gl});f.band(H-.9,.8,fr)}),4);
  E.lathe(G,[[4.6,0],[5.3,.4],[5.3,.9]],seg,tr,tx,y2+7.4,tz);
  for(let k=0;k<4;k++){const a=k*PI/2+PI/4,X=tx+sin(a)*5.7,Z=tz+cos(a)*5.7;E.cyl(G,1.1,1.1,3.6,hi?8:5,tr,X,y1+8,Z);E.turn(G,[[1.6,0],[1.3,.8],[.6,2],[.1,4]],hi?8:5,cp,X,y1+11.6,Z,3,1);if(hi){E.sphere(G,.3,gd,X,y1+15.9,Z,6);E.disc(G,.4,M('#3a4147'),X+sin(a)*1.12,y1+10,Z+cos(a)*1.12,a,8)}}
  const y3=y2+8.2;E.turn(G,[[5.5,0],[4.6,1.6],[2.7,4],[2.2,5]],hi?16:8,cp,tx,y3,tz,7,1);oct(G,tx,tz,1.5,y3+5,3.4,M('#4a5650',{r:.9}));for(let k=0;k<8;k++){const a=k*PI/4+PI/8;E.box(G,.4,3.4,.4,tr,tx+sin(a)*1.9,y3+5,tz+cos(a)*1.9,a)}E.turn(G,[[2.6,0],[2.4,.6],[1.5,1.8],[.8,2.8],[.7,3.6],[.3,5],[.08,9]],hi?12:6,cp,tx,y3+8.4,tz,4,1);E.sphere(G,.55,gd,tx,y3+17.6,tz,8);if(hi){E.seg(G,[tx,y3+17.6,tz],[tx,y3+20,tz],.08,gd,4);E.ext(G,[[0,0],[1.4,.2],[1.4,.8],[0,.9]],.08,gd,tx+.1,y3+18.8,tz)}
  for(const [x,z,h]of hi?[[-12.6,13.4,6],[12.8,13.6,6.4],[-13,-13,7]]:[[-12.6,13.2,7],[12.6,13.4,7]])E.tr(G,x,.3,z,h);if(hi){bal(G,1,-9.6,9.4,6,11,6.6,tr,1)}ppl(G,hi,[[0,15.6,'#5b6472'],[1.4,15.8,'#7a4f45']]);
 }});
})();
