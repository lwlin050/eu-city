/* 各家瀏覽器的 sin、cos、atan2、hypot、tanh 最後一位小數不完全相同，擺房子、樹、路燈時誤差會一路累積，iPhone 和電腦就擺得不一樣。
   這裡用只含加減乘除、開根號的固定算法（fdlibm），任何瀏覽器算出來每一位都相同。 */
(function(){const f=new Float64Array(1),u=new Uint32Array(f.buffer),sq=Math.sqrt,ab=Math.abs,fl=Math.floor;
const hi=x=>{f[0]=x;return u[1]};
const S1=-1.66666666666666324348e-01,S2=8.33333333332248946124e-03,S3=-1.98412698298579493134e-04,S4=2.75573137070700676789e-06,S5=-2.50507602534068634195e-08,S6=1.58969099521155010221e-10;
const C1=4.16666666666666019037e-02,C2=-1.38888888888741095749e-03,C3=2.48015872894767294178e-05,C4=-2.75573143513906633035e-07,C5=2.08757232129817482790e-09,C6=-1.13596475577881948265e-11;
const ks=(x,y)=>{const z=x*x,v=z*x,r=S2+z*(S3+z*(S4+z*(S5+z*S6)));return x-((z*(.5*y-v*r)-y)-v*S1)};
const kc=(x,y)=>{const z=x*x,r=z*(C1+z*(C2+z*(C3+z*(C4+z*(C5+z*C6))))),a=ab(x);if(a<.3)return 1-(.5*z-(z*r-x*y));f[0]=a;const q=a>.78125?.28125:(u[1]=u[1]-0x200000,u[0]=0,f[0]),h=.5*z-q,b=1-q;return b-(h-(z*r-x*y))};
const ip=6.36619772367581382433e-01,P1=1.57079632673412561417e+00,P1t=6.07710050650619224932e-11,P2=6.07710050630396597660e-11,P2t=2.02226624879595063154e-21,P3=2.02226624871116645580e-21,P3t=8.47842766036889956997e-32;
let y0=0,y1=0;const rem=x=>{let t=ab(x);if(t>823549){t=t%6.283185307179586}const n=fl(t*ip+.5);let r=t-n*P1,w=n*P1t,a=r-w;const e=hi(t)>>>20&2047;let i=e-(hi(a)>>>20&2047);if(i>16){let q=r;w=n*P2;r=q-w;w=n*P2t-((q-r)-w);a=r-w;i=e-(hi(a)>>>20&2047);if(i>49){q=r;w=n*P3;r=q-w;w=n*P3t-((q-r)-w);a=r-w}}y0=a;y1=(r-a)-w;if(x<0){y0=-y0;y1=-y1;return -n}return n};
const PO4=.785398163397448;
const sin=x=>{x=+x;const a=ab(x);if(a<=PO4)return a<1.4901161193847656e-8?x:ks0(x);if(!(a<Infinity))return NaN;const n=rem(x)&3;return n===0?ks(y0,y1):n===1?kc(y0,y1):n===2?-ks(y0,y1):-kc(y0,y1)};
const ks0=x=>{const z=x*x,v=z*x;return x+v*(S1+z*(S2+z*(S3+z*(S4+z*(S5+z*S6)))))};
const cos=x=>{x=+x;const a=ab(x);if(a<=PO4)return a<7.450580596923828e-9?1:kc(x,0);if(!(a<Infinity))return NaN;const n=rem(x)&3;return n===0?kc(y0,y1):n===1?-ks(y0,y1):n===2?-kc(y0,y1):ks(y0,y1)};
const AH=[4.63647609000806093515e-01,7.85398163397448278999e-01,9.82793723247329054082e-01,1.57079632679489655800e+00],AL=[2.26987774529616870924e-17,3.06161699786838301793e-17,1.39033110312309984516e-17,6.12323399573676603587e-17];
const T=[3.33333333333329318027e-01,-1.99999999998764832476e-01,1.42857142725034663711e-01,-1.11111104054623557880e-01,9.09088713343650656196e-02,-7.69187620504482999495e-02,6.66107313738753120669e-02,-5.83357013379057348645e-02,4.97687799461593236017e-02,-3.65315727442169155270e-02,1.62858201153657823623e-02];
const atan=x=>{x=+x;const g=x<0,a=ab(x);if(a!==a)return NaN;if(a>=7.37869762948382e19)return g?-1.5707963267948966:1.5707963267948966;let d=-1,t=a;if(a<.4375){if(a<3.725290298461914e-9)return x}else if(a<1.1875){if(a<.6875){d=0;t=(2*a-1)/(2+a)}else{d=1;t=(a-1)/(a+1)}}else if(a<2.4375){d=2;t=(a-1.5)/(1+1.5*a)}else{d=3;t=-1/a}
 const z=t*t,w=z*z,s1=z*(T[0]+w*(T[2]+w*(T[4]+w*(T[6]+w*(T[8]+w*T[10]))))),s2=w*(T[1]+w*(T[3]+w*(T[5]+w*(T[7]+w*T[9]))));if(d<0){const r=t-t*(s1+s2);return g?-r:r}const r=AH[d]-((t*(s1+s2)-AL[d])-t);return g?-r:r};
const PI=3.1415926535897931160e+00,PL=1.2246467991473531772e-16;
const atan2=(y,x)=>{y=+y;x=+x;if(x!==x||y!==y)return NaN;if(x===1)return atan(y);const ny=y<0||y===0&&1/y<0,nx=x<0||x===0&&1/x<0;if(y===0)return nx?(ny?-PI:PI):y;if(x===0)return ny?-PI/2:PI/2;if(ab(x)===Infinity)return ab(y)===Infinity?(nx?3:1)*(ny?-PI:PI)/4:nx?(ny?-PI:PI):ny?-0:0;if(ab(y)===Infinity)return ny?-PI/2:PI/2;const k=((hi(y)&0x7fffffff)>>20)-((hi(x)&0x7fffffff)>>20);let z;if(k>60)z=PI/2+.5*PL;else if(nx&&k<-60)z=0;else z=atan(ab(y/x));return nx?(ny?(z-PL)-PI:PI-(z-PL)):ny?-z:z};
const hypot=function(a,b,c){const n=arguments.length;if(n===2){a=ab(a);b=ab(b);const m=a>b?a:b;if(!(m>0))return m===0?0:NaN;const p=a/m,q=b/m,s=p*p,t=q*q-(s-s),r=s+t;return sq(r)*m}if(!n)return 0;let m=0;for(let i=0;i<n;i++){const v=ab(arguments[i]);if(v!==v)return NaN;if(v>m)m=v}if(m===0)return 0;let s=0,k=0;for(let i=0;i<n;i++){const q=ab(arguments[i])/m,t=q*q-k,r=s+t;k=(r-s)-t;s=r}return sq(s)*m};
const asin=x=>atan2(x,sq((1-x)*(1+x))),acos=x=>atan2(sq((1-x)*(1+x)),x),tan=x=>sin(x)/cos(x);
const LN2H=6.93147180369123816490e-01,LN2L=1.90821492927058770002e-10,G=[6.666666666666735130e-01,3.999999999940941908e-01,2.857142874366239149e-01,2.222219843214978396e-01,1.818357216161805012e-01,1.531383769920937332e-01,1.479819860511658591e-01];
const log=x=>{x=+x;if(!(x>0))return x===0?-Infinity:NaN;if(x===Infinity)return x;let k=0;f[0]=x;if(u[1]<0x00100000){f[0]=x*18014398509481984;k=-54}k+=(u[1]>>>20)-1023;u[1]=u[1]&0xfffff|0x3ff00000;let m=f[0];if(m>1.4142135623730951){m*=.5;k++}const q=m-1,s=q/(2+q),z=s*s,w=z*z,R=w*(G[1]+w*(G[3]+w*G[5]))+z*(G[0]+w*(G[2]+w*(G[4]+w*G[6]))),h=.5*q*q;return k*LN2H-((h-(s*(h+R)+k*LN2L))-q)};
const exp=x=>{x=+x;if(x!==x)return x;if(x>709.782712893384)return Infinity;if(x<-745.1332191019411)return 0;const k=fl(x*1.4426950408889634+.5),h=x-k*LN2H,l=k*LN2L,r=h-l,t=r*r,c=r-t*(1.66666666666666019037e-01+t*(-2.77777777770155933842e-03+t*(6.61375632143793436117e-05+t*(-1.65339022054652515390e-06+t*4.13813679705723846039e-08)))),y=1-((l-r*c/(2-c))-h);if(k>-1000){f[0]=1;u[1]+=(k>1000?k-10:k)*1048576;return k>1000?y*f[0]*1024:y*f[0]}f[0]=1;u[1]+=(k+60)*1048576;return y*f[0]*8.673617379884035e-19};
const pow=(x,y)=>{x=+x;y=+y;if(y===0)return 1;if(y===.5)return sq(x);if(y===1)return x;if(y===2)return x*x;if(y===fl(y)&&ab(y)<=1024){let n=ab(y),r=1,b=x;while(n){if(n&1)r*=b;b*=b;n>>>=1}return y<0?1/r:r}if(x===0)return y>0?0:Infinity;if(x<0)return NaN;return exp(y*log(x))};
/* expm1、tanh：fdlibm 算法。地圖投影 prj 用到 tanh，Chromium 158 和 159 的最後一位不同 */
const p2=k=>{f[0]=1;u[1]+=k*1048576;return f[0]};
const expm1=x=>{x=+x;if(x!==x||x===0)return x;if(x>709.782712893384)return Infinity;if(x<-38.816242111356935)return -1;const a=ab(x);let k=0,c=0;
 if(a>.34657359027997264){let h,l;if(a<1.0397207708399179){if(x>0){h=x-LN2H;l=LN2L;k=1}else{h=x+LN2H;l=-LN2L;k=-1}}else{k=Math.trunc(1.4426950408889634*x+(x<0?-.5:.5));h=x-k*LN2H;l=k*LN2L}x=h-l;c=(h-x)-l}else if(a<5.551115123125783e-17)return x;
 const q=.5*x,z=x*q,r=1+z*(-3.33333333333331316428e-02+z*(1.58730158725481460165e-03+z*(-7.93650757867487942473e-05+z*(4.00821782732936239552e-06+z*-2.01099218183624371326e-07)))),t=3-r*q;let e=z*((r-t)/(6-x*t));if(k===0)return x-(x*e-z);e=(x*(e-c)-c)-z;
 if(k===-1)return .5*(x-e)-.5;if(k===1)return x<-.25?-2*(e-(x+.5)):1+2*(x-e);if(k<=-2||k>56){const y=1-(e-x);return(k===1024?y*2*p2(1023):y*p2(k))-1}
 if(k<20)return((1-p2(-k))-(e-x))*p2(k);return((x-(e+p2(-k)))+1)*p2(k)};
const tanh=x=>{x=+x;if(x!==x||x===0)return x;const a=ab(x);let z;if(a>=22)z=1;else if(a<2.7755575615628914e-17)return x;else if(a>=1)z=1-2/(expm1(2*a)+2);else{const t=expm1(-2*a);z=-t/(t+2)}return x<0?-z:z};
const D={sin,cos,tan,atan,atan2,asin,acos,hypot,log,exp,pow,expm1,tanh},N={};for(const k in D)N[k]=Math[k];
window.DETM={on(){for(const k in D)Math[k]=D[k]},off(){for(const k in N)Math[k]=N[k]},D,N};DETM.on()})();
