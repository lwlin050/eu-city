// 布拉格 之二：查理大橋、餐廳、河
(function(){const E=EU,M=E.M,PI=Math.PI,sin=Math.sin,cos=Math.cos;
// 橋塔：燻黑砂岩方塔＋拱門＋楔形屋頂＋四角樓
function btower(G,hi,x,y,z,w,d,h,rh,c,o){o=o||{};const tf=E.fac('bt_'+c+h,w,h,hi?14:7,(f,W,H)=>{f.wall(c,1.7);f.ashlar(0,H,.6,1.2,.2,.18);for(let i=0;i<14;i++)f.R(f.r()*W-1,f.r()*H,1+f.r()*3,1+f.r()*5,`rgba(28,24,22,${.08+f.r()*.16})`);if(o.gate)f.win(W/2,0,W*.52,H*.33,{a:2,fr:E.shade(c,.2),fw:.5,gl:['#191a1d','#33302c'],m:'#33302c',g:[1,1],sill:0});for(const t of [.36,.62])f.band(H*t,.5,E.shade(c,.16));for(const t of [.42,.68])for(const s of [-1,1])f.win(W/2+s*W*.22,H*t,W*.16,H*.15,{a:2,fr:E.shade(c,.2),g:[2,2],m:'#8a8172',gl:['#22262c','#3f4750']});f.fade(H-1,1,.4,0)}),st=M(E.shade(c,.1),{r:.92}),rf=E.rf('slate','#39424a');
 E.bx(G,w,h,d,tf,x,y,z);E.cor(G,w,d,y+h,.6,.9,st,x,z);if(hi)E.cren(G,w+.9,d+.9,y+h+.9,1.1,st,x,z,1.7);E.wedge(G,hi,x,y+h+.7,z,w-.4,d-.4,rh,o.tw==null?w*.36:o.tw,.8,rf,{dorm:[[.25,1]]});if(o.tur!==0)for(const [a,b] of [[-1,-1],[1,-1],[1,1],[-1,1]])E.turret(G,hi,x+a*(w/2+.1),y+h-.6,z+b*(d/2+.1),.75,3,5.6,st,rf)}
E.add({id:'p_charles',key:'查理大橋',city:'p',cat:'bridge',name:'查理大橋',nameEn:'Charles Bridge',
 real:'1357 年動工的石橋。照片重點：砂岩黃褐色、一塊塊燻黑；橋拱是低而寬的近半圓拱，橋墩很厚，兩側都有尖形分水墩、上面是斜石帽；實心石欄杆，每座橋墩上方兩側各立一組深色雕像，雕像之間是路燈；橋上只走行人。東端是一座燻黑的舊城橋塔（尖拱門、楔形黑屋頂、四角樓），西端是小城橋塔：一高一矮兩座塔，中間用城垛門樓相連。',
 views:[[.35,.2],{az:.5,el:.14,d:100,t:[0,8,0]},[-2.8,.25]],
 build(G,hi){const L=E.fitL||516,n=Math.max(3,Math.round(L/31)),sp=L/n,H=12,W=10.6,sc='#a08d6e',st=E.st(sc,{b:.7}),sp2=M('#8d7b5f',{r:.93}),lt=M('#b09d7d',{r:.92}),br=M('#4a4741',{r:.75});
  if(!E.fitL)E.box(G,L+80,.1,90,M('#6f8f96',{r:.25,map:E.waterTex('vlt','#6f9aa6','#a9cbd2')}),0,0,0);
  const holes=[];for(let i=0;i<n;i++){const cx=-L/2+sp*(i+.5),w=sp*.72,r=w/2,rise=Math.min(8.6,r*.72),hp=[];for(let k=0;k<=(hi?16:6);k++){const a=PI-k/(hi?16:6)*PI;hp.push([cx+cos(a)*r,1+sin(a)*rise])}hp.push([cx+r,-.4],[cx-r,-.4]);holes.push(hp.reverse())}
  {const g=new THREE.Group();E.ext(g,[[-L/2,-.4],[L/2,-.4],[L/2,H],[-L/2,H]],W,st,0,0,0,0,holes);const m=g.children[0],uv=m.geometry.attributes.uv;for(let i=0;i<uv.count;i++)uv.setXY(i,uv.getX(i)*1.25,uv.getY(i)*1.25);G.add(m)}
  if(hi)for(let i=0;i<n;i++){const cx=-L/2+sp*(i+.5),r=sp*.36,rise=Math.min(8.6,r*.72);for(const s of[-1,1]){const p=[];for(let k=0;k<=14;k++){const a=PI-k/14*PI;p.push([cx+cos(a)*(r+.35),1+sin(a)*(rise+.35),s*(W/2+.03)])}E.tube(G,p,.34,lt,4)}}
  // 分水墩：兩側尖形、斜石帽；其上方欄杆外凸放雕像
  for(let i=0;i<=n;i++){const x=-L/2+sp*i;if(i===0||i===n)continue;for(const s of[-1,1]){const pw=sp*.2,z=s*W/2;const P=[[x-pw/2,z],[x+pw/2,z],[x+pw/2,z+s*2],[x,z+s*(4.6+pw*.3)],[x-pw/2,z+s*2]];const g=E.mould(G,s>0?P:P.slice().reverse(),[[0,-.4],[0,5.6]],st,0);// 斜石帽
     const Q=P.slice(2).concat([]),ap=[x,9.4,z],q=[],u=[];const ring=[P[1],P[2],P[3],P[4],P[0]];for(let k=0;k<4;k++){const a=[ring[k][0],5.6,ring[k][1]],b=[ring[k+1][0],5.6,ring[k+1][1]];(s>0?[a,ap,b]:[a,b,ap]).forEach(v=>{q.push(...v);u.push(.3,.3)})}E.put(G,E.geo(q,u),lt,0,0,0);
     if(hi){E.box(G,2.6,3.6,1.5,sp2,x,H-2.4,z+s*.35)}}}
  // 路面、實心石欄杆（壓頂石）
  E.bk(G,L,.12,W-1.2,E.cobble('#94887a'),0,H,0,0,7);for(const s of[-1,1]){E.box(G,L,1.05,.55,sp2,0,H,s*(W/2-.25));if(hi)E.box(G,L,.18,.8,lt,0,H+1.05,s*(W/2-.25))}
  // 雕像群（每墩兩側）與路燈
  for(let i=1;i<n;i++)for(const s of[-1,1]){const x=-L/2+sp*i,z=s*(W/2+(hi?.35:-.1)),k=(i*2+(s>0?1:0))%5,ry=s>0?PI:0;E.box(G,2.3,2.5,1.5,sp2,x,H+(hi?1.1:.6),z);if(!hi){E.cone(G,1.1,3.9,4,br,x,H+3,z);continue}const y=H+3.6;
    if(k===0){E.box(G,.28,4.6,.28,br,x,y,z);E.box(G,1.9,.26,.26,br,x,y+3.3,z);E.statue(G,x,y+1.5,z-s*.16,1.7,br,ry,{up:1});for(const a of[-1,1])E.statue(G,x+a*.9,y,z,2,br,ry,{s:a})}else if(k===1||k===3){E.statue(G,x,y+.5,z,3,br,ry,{up:k===1});for(const a of[-1,1])E.statue(G,x+a*.85,y,z-s*.1,2,br,ry+a*.5,{s:a})}else E.statue(G,x,y,z,3.4,br,ry,{s:k===2?-1:1,up:k===4})}
  if(hi)for(let i=0;i<n;i++)for(const s of[-1,1])E.lampp(G,-L/2+sp*(i+.5),H+1.05,s*(W/2-.25),3.4);
  // 東端舊城橋塔；西端小城雙塔與門樓
  const y0=H-12;btower(G,hi,L/2+5.5,y0,0,10.4,11.6,33,14,'#6c6152',{gate:1});
  btower(G,hi,-L/2-6,y0,-6.4,8.6,8.6,31,13,'#6f6455');E.bx(G,7.4,24,7.4,E.fac('bt_j',7.4,24,hi?12:6,(f,w,h)=>{f.wall('#9a8a6e',1.5);f.ashlar(0,h,.7,1.3,.16,.18);for(const y of [14,19])f.win(3.7,y,1.1,2,{a:1,g:[2,2]})}),-L/2-6,y0,6.8);E.cor(G,7.4,7.4,y0+24,.4,.5,lt,-L/2-6,6.8);E.wedge(G,hi,-L/2-6,y0+24.5,6.8,7.6,7.6,7,1.6,.4,E.rf('slate','#39424a'));
  E.bk(G,4,17.4,6.4,st,-L/2-6,y0,.6);if(hi){E.ext(G,E.arch(-1.9,3.8,3.2,10),.3,M('#2a2826'),-L/2-3.95,y0+12,.6,PI/2);E.cren(G,4,6.4,y0+17.4,1.2,lt,-L/2-6,.6,1.6)}
 }});
// ---------- Lokál Dlouhááá ----------
E.add({id:'p_lokal',key:'Lokál Dlouhááá',city:'p',cat:'rest',name:'Lokál Dlouhááá',nameEn:'Lokál Dlouhááá (Dlouhá 33)',
 real:'Dlouhá 33 街角的老公寓。照片重點：四層（底層＋三層），灰米色灰泥牆，底層是較深的橄欖灰橫條粗石，窗戶白框成列；平直的簷口，看不到屋頂；最左端門口上方是白色手寫體「Lokál」字樣，沒有遮陽篷；街角斜切，另一面沿小巷。',
 views:[[-.4,.1],[.7,.22],{az:-.25,el:.05,d:26,t:[-3,5,4]}],
 build(G,hi){const o={W:3.6,H:18.6,wall:'#b1a994',fr:'#cfc8b4',g:5.2,gk:'rust',gc:'#7f7a66',rh:.7,ra:.4,fl:[4.4,4.4,4.59],w:[{w:.36,h:.58,ped:'flat',m:'#f1efe8'},{w:.36,h:.56,m:'#f1efe8'},{w:.34,h:.5,m:'#f1efe8'}],m:'#f1efe8'},f=E.town('lk',o),tr=M('#c9c2ae',{r:.9});
  E.pave(G,24.4,20.4,.25,E.cobble('#8f897d'),0,1);
  E.bx(G,18,18.6,12,f,.9,.1,-1.6,0,3.6);E.cor(G,18,12,18.7,.75,1,tr,.9,-1.6);E.roofH(G,18.6,12.6,2.6,E.rf('slate','#6a6864'),.9,19.7,-1.6,0,[13,7],4);
  // 斜切街角（左端）
  E.bx(G,4.4,18.6,4.4,f,-8.1,.1,1.2,PI/4,3.6);E.cor(G,18,12,5.2,.18,.35,tr,.9,-1.6,0);
  // 門口：深色木門、燈光、手寫招牌
  E.box(G,2,3.7,.2,M('#4a3a2c'),-5.4,.1,4.45);if(hi){E.box(G,2.5,.35,.4,tr,-5.4,3.8,4.5);E.box(G,1.5,2.7,.06,M('#c99a55',{em:'#3a2408'}),-5.4,.4,4.57);for(let i=0;i<4;i++)E.box(G,2,.9,.35,M('#5c4634'),-1.4+i*3.6,1.05,4.5);E.lampp(G,-9.6,.2,6.6,4.6);E.box(G,1.1,1.3,.12,M('#2d3a34'),-3.7,1.4,4.48);E.box(G,1.6,14,.1,M('#a49c88'),9.95,5,-1.6,PI/2);for(const [x,h] of [[-3,1.75],[-2.3,1.65],[4,1.78]])E.statue(G,x,.25,7+x*.1,h,M(['#4b5a6b','#7c5348','#59604f'][Math.abs(Math.round(x))%3]),x)}
  E.plane(G,4.2,1.35,M('#ffffff',{map:E.tex('lk_s',256,96,(x,w,h)=>{x.fillStyle='#7f7a66';x.fillRect(0,0,w,h);x.fillStyle='rgba(30,24,18,.25)';x.fillRect(0,h*.5,w,5);x.fillStyle='#f7f4ea';x.font='italic bold 74px "Brush Script MT","Segoe Script",cursive';x.textAlign='center';x.textBaseline='middle';x.fillText('Lokál',w/2,h/2)})}),-5.4,4.62,4.46);
 }});
// ---------- Café Savoy ----------
E.add({id:'p_savoy',key:'Café Savoy',city:'p',cat:'rest',name:'Café Savoy',nameEn:'Café Savoy (Vítězná 5)',
 real:'1893 年開業。照片重點：奶油灰色的新文藝復興公寓，一樓是一整排高大的半圓拱窗（深色木窗框、內部暖黃燈光），拱上有小天使與花環的灰泥飾帶，再上面是寬簷帶，中間酒紅色「CAFÉ SAVOY」字樣；樓上牆面淺色塊石紋、米色窗框，二樓窗上是三角窗楣；頂樓簷口出挑。',
 views:[[.5,.12],{az:.1,el:.06,d:34,t:[0,7,4]},[-.5,.25]],
 build(G,hi){const cr='#cbbd9d',fr='#e2d7bd',bay=3.1,f=E.fac('sv_f',bay,22,hi?24:18,(f,W,H)=>{f.wall(cr);f.R(0,0,W,.7,'#8f8570');f.win(W/2,.7,2.2,5,{a:1,fr,fw:.24,m:'#4a3628',g:[2,3],gl:['#4f4234','#a08258'],sill:0,key:1});f.pil(0,.55,.7,5.2,fr);f.pil(W,.55,.7,5.2,fr);
    f.band(6.1,.25,fr,.2);for(let i=0;i<3;i++){f.circ(W*(i+.5)/3,6.85,.22,'#ddd0b0');f.line([[W*i/3,7],[W*(i+.25)/3,6.7],[W*(i+.5)/3,6.62]],'rgba(90,76,54,.5)',.06);f.line([[W*(i+.5)/3,6.62],[W*(i+.75)/3,6.7],[W*(i+1)/3,7]],'rgba(90,76,54,.5)',.06)}f.R(0,7.35,W,1.15,'#d8ccb0');f.band(8.5,.4,fr);
    f.ashlar(9,H-.9,.5,1,.07,.16);f.win(W/2,10,1.25,2.5,{ped:'tri',fr,sill:1,m:'#f0ebdc'});f.win(W/2,14.4,1.25,2.3,{ped:'flat',fr,m:'#f0ebdc'});f.win(W/2,18.4,1.2,1.9,{fr,m:'#f0ebdc'});f.band(13.5,.22,fr);f.fade(H-1,1,.4,0)}),tr=M(fr,{r:.9});
  E.pave(G,31,27,.25,E.cobble('#8f897d'),0,.5);
  E.bx(G,25,22,17,f,0,.2,-1,0,bay);E.cor(G,25,17,8.7,.35,.4,tr,0,-1,0);E.cor(G,25,17,22.2,.9,1.1,tr,0,-1);E.roofH(G,25.6,17.6,4,E.rf('clay','#7d4a3a'),0,23.3,-1,0,[16,7],4);
  const sg=M('#ffffff',{map:E.tex('sv_s',512,64,(x,w,h)=>{x.fillStyle='#d8ccb0';x.fillRect(0,0,w,h);x.fillStyle='#7a2b2b';x.textAlign='center';x.textBaseline='middle';x.font='bold 44px Georgia,serif';x.fillText('CAFÉ SAVOY',w/2,h/2+2)})});E.plane(G,9,1.05,sg,0,8.12,7.56);
  if(hi){const rl=M('#ffffff',{map:E.tex('sv_r',64,32,(x,w,h)=>{x.fillStyle='#b8ac90';x.fillRect(0,0,w,h);x.fillStyle='#6a6254';for(let i=0;i<10;i++)x.fillRect(3+i*6.2,4,2,h-6);x.fillStyle='#8a806c';x.fillRect(0,0,w,4);x.fillRect(0,h-3,w,3)})});for(const x of[-7.75,-1.55,1.55,7.75]){E.box(G,2.1,.25,1,tr,x,13.4,8);E.box(G,2.1,.95,.1,tr,x,13.65,8.45);E.plane(G,2.1,.95,rl,x,14.125,8.53)}/* 陽台對齊三樓窗戶、鐵欄杆 */for(let i=0;i<9;i++)if(Math.abs(i-4)>1)E.box(G,.35,.6,.6,tr,-12.4+i*3.1,8.4,7.7);
   for(const s of[-1,1])for(let k=0;k<2;k++){const x=s*(6+k*3.4);E.cyl(G,.5,.5,.06,14,M('#e9e4d6'),x,1.05,10);E.cyl(G,.05,.05,.8,5,M('#3d3a36'),x,.25,10);for(const a of[-1,1]){E.box(G,.42,.06,.42,M('#6b4630'),x+a*.85,.7,10);E.box(G,.05,.5,.42,M('#6b4630'),x+a*1.05,.7,10);E.box(G,.34,.45,.34,M('#54402e'),x+a*.85,.25,10)}}for(let i=0;i<3;i++)E.box(G,1.3,2.2,1.6,tr,-6+i*6,24.2,5.4)}
 }});
// ---------- 伏爾塔瓦河 ----------
E.add({id:'p_vltava',key:'伏爾塔瓦河',city:'p',cat:'river',name:'伏爾塔瓦河（市中心段）',nameEn:'Vltava River (central Prague)',
 real:'由南往北流過布拉格，市中心河寬約 250–300 m；石砌堤岸、綠樹成排；西岸坎帕島被窄窄的魔鬼運河隔開，南邊有射手島、斯拉夫島；查理大橋上游有一道斜跨河面的攔河堰，白浪一條線。河水是帶綠的灰藍色，映著兩岸。',
 views:[[0,.9,.75],[.5,.45],[-2.5,.4]],
 build(G,hi){const wat=M('#ffffff',{r:.28,m:.05,map:E.river('vlt')}),emb=E.st('#9d9382',{b:.9}),gr=E.grass('#6f8c55');
  const C=[[0,700,280],[-10,500,280],[-20,300,300],[-15,100,270],[0,-100,250],[20,-300,240],[60,-480,250],[150,-620,260]],Lb=[],Rb=[];C.forEach(([x,z,w],i)=>{const n=C[Math.min(i+1,C.length-1)],p=C[Math.max(i-1,0)],dx=n[0]-p[0],dz=n[1]-p[1],l=Math.hypot(dx,dz),nx=-dz/l,nz=dx/l;Lb.push([x-nx*w/2,z-nz*w/2]);Rb.push([x+nx*w/2,z+nz*w/2])});
  const riv=[...Lb,...Rb.slice().reverse()];E.box(G,900,.5,1500,M('#a39c8b'),0,-4,40);E.flat(G,[[-450,-710],[450,-710],[450,790],[-450,790]],E.cobble('#a89f8e'),0,.03,[riv]);E.flat(G,riv,wat,-1.6,.012);for(const B of [Lb,Rb]){E.wall(G,B,3.4,4,emb,-1.8);if(hi)E.wall(G,B,1.1,1,M('#b5ab98'),1.5)}
  const isl=(p)=>{E.flat(G,p,gr,.5,.05);E.wall(G,[...p,p[0]],1.9,2,emb,-1.6)};isl([[-160,180],[-122,170],[-112,40],[-120,-60],[-128,-120],[-150,-115],[-158,0]]);isl([[-40,420],[-10,330],[0,250],[-25,240],[-55,330]]);isl([[110,470],[128,380],[135,300],[118,300],[100,380]]);
  const w1=M('#e6eeee',{r:.5});E.seg(G,[110,-1,-20],[-60,-1,-150],1.5,w1,4);if(hi)for(let i=0;i<26;i++){const t=i/26;E.seg(G,[110-170*t+4,-1.35,-20-130*t-5],[110-170*t-2,-1.3,-20-130*t-14-(i%3)*3],.5,w1,3)}
  const cs=['#d8ccb0','#cdb48c','#c9a48c','#bfc0ac'],rf=E.rf('clay');let k=0;for(let i=0;i<C.length-1;i++){const a=C[i],b=C[i+1];for(let t=0;t<1;t+=hi?.2:.5){const x=a[0]+(b[0]-a[0])*t,z=a[1]+(b[1]-a[1])*t,w=a[2]/2+16;for(const s of[-1,1]){k++;E.tr(G,x+s*w,0,z,14,0,k);if(hi){const c=cs[k%4],m=E.town('vl'+(k%4),{W:4,H:18,wall:c,g:4.5,gk:'plain',fl:[4.6,4.4,4.49],ppm:12});E.bx(G,30,18,24,m,x+s*(w+34),0,z,0,4);E.roofG(G,30,25,8,rf,x+s*(w+34),18,z,0,4,M(c))}}}}
  for(let i=0;i<(hi?10:4);i++)E.tr(G,-140+(i%2)*14,.5,150-i*28,14,0,50+i);
 }});
})();
