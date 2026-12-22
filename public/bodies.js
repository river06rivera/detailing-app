/* Sedan, SUV, truck and van, generated in code. z is forward, y is up, metres.
   Each body is one sculpted skin. Glass, lamps, grille, chrome and panel gaps are drawn on canvases and projected onto it,
   with a matching height drawing so gaps and slats catch the light. */
self.Bodies=(()=>{
const SPEC={
sedan:{style:'sedan',zf:2.4,zr:-2.42,H:1.45,wf:1.45,wr:-1.42,R:.36,dist:1.04,mid:.86,top:.665,flare:.016,muscle:.034,scallop:.03,hood:.016,bowF:.2,bowR:.12,
 pf:[[.2,-.02],[.34,.05],[.5,.055],[.6,.03],[.72,-.02],[.85,-.1]],pr:[[.2,-.05],[.36,.04],[.55,.05],[.64,.0],[.84,-.03],[.98,.035],[1.06,0]],
 ys:[[-2.42,.96],[-1.8,.985],[-1,.955],[.2,.915],[1.1,.885],[1.9,.825],[2.4,.75]],yr:[[-2.42,1],[-2.2,1.045],[-1.86,1.075],[-1.35,1.23],[-.8,1.385],[-.2,1.44],[.2,1.425],[.68,1.25],[1.16,1.0],[1.6,.935],[2.1,.87],[2.4,.795]],w:[[-2.42,.84],[-2.1,.9],[-1.4,.925],[0,.905],[1.4,.925],[2,.89],[2.4,.8]],yb:[[-2.42,.3],[-2,.22],[0,.17],[2,.17],[2.4,.2]],
 win:[[-1.62,1.0],[-1.36,1.14],[-.9,1.31],[-.3,1.362],[.14,1.342],[.6,1.185],[1.0,.965]],posts:[[-.3,.075],[-1.2,.03]],doors:[-1.04,-.24,.95],hand:.85,ws:[.27,1.1,.58,.76],rw:[-1.82,-.86,.57,.72]},
suv:{style:'suv',zf:2.42,zr:-2.42,H:1.84,wf:1.48,wr:-1.44,R:.425,dist:1.13,mid:.905,top:.785,flare:.03,muscle:.03,scallop:.032,hood:.022,bowF:.15,bowR:.07,clad:1,rails:1,
 pf:[[.35,-.04],[.5,.05],[.64,.06],[.74,.02],[.95,.01],[1.06,-.05],[1.15,-.12]],pr:[[.35,-.05],[.5,.05],[.68,.055],[.76,0],[1.1,0],[1.3,-.012],[1.7,-.07]],
 ys:[[-2.42,1.15],[-1.6,1.165],[0,1.145],[1.1,1.125],[1.95,1.085],[2.42,1.03]],yr:[[-2.42,1.195],[-2.35,1.45],[-2.22,1.71],[-1.8,1.79],[-.6,1.825],[.05,1.81],[.36,1.71],[.76,1.43],[1.06,1.215],[1.5,1.185],[2.1,1.14],[2.42,1.085]],w:[[-2.42,.91],[-2.2,.955],[-1.44,.975],[0,.955],[1.48,.975],[2.1,.95],[2.42,.885]],yb:[[-2.42,.44],[-2,.36],[0,.31],[2,.34],[2.42,.38]],
 win:[[-2.1,1.255],[-2.02,1.6],[-1.86,1.685],[-.6,1.735],[0,1.71],[.35,1.555],[.86,1.205]],posts:[[-1.3,.1],[-.22,.085]],doors:[-1.08,-.15,.93],hand:1.05,ws:[.1,.99,.7,.83],back:[1.27,1.64,.7]},
truck:{style:'truck',zf:2.95,zr:-2.98,H:1.95,wf:1.98,wr:-1.8,R:.45,dist:1.31,mid:.925,top:.81,flare:.036,muscle:.018,scallop:.03,hood:.03,bowF:.1,bowR:.03,clad:0,bed:[-2.86,-1.16],gap:-1.04,
 pf:[[.42,-.04],[.52,.07],[.74,.075],[.79,.01],[1.1,.0],[1.22,-.04],[1.3,-.1]],pr:[[.45,-.02],[.55,.09],[.72,.09],[.76,0],[1.25,0]],
 ys:[[-2.98,1.21],[-1.5,1.215],[0,1.2],[1.5,1.19],[2.4,1.165],[2.95,1.12]],yr:[[-2.98,1.245],[-2.8,1.265],[-1.1,1.275],[-.97,1.74],[-.78,1.875],[-.3,1.92],[.3,1.92],[.66,1.83],[1.08,1.5],[1.42,1.29],[1.9,1.265],[2.6,1.235],[2.95,1.18]],w:[[-2.98,.975],[-2.7,.995],[-1.8,1.005],[0,.985],[1.98,1.005],[2.6,.985],[2.95,.94]],yb:[[-2.98,.55],[-2.5,.47],[0,.42],[2.5,.44],[2.95,.48]],
 win:[[-.84,1.3],[-.79,1.69],[-.62,1.765],[.2,1.79],[.54,1.745],[.86,1.52],[1.24,1.27]],posts:[[.08,.09]],doors:[-.9,.1,1.29],hand:1.1,ws:[.55,1.34,.74,.87],back:[1.4,1.72,.66]},
van:{style:'van',zf:2.55,zr:-2.62,H:1.8,wf:1.64,wr:-1.5,R:.375,dist:1.18,mid:.92,top:.8,flare:.014,muscle:.02,scallop:.028,hood:.014,bowF:.2,bowR:.08,slide:1,rails:1,
 pf:[[.2,-.03],[.36,.045],[.55,.05],[.66,.02],[.85,-.04],[.98,-.12]],pr:[[.25,-.04],[.42,.045],[.62,.05],[.7,0],[1.1,0],[1.3,-.015],[1.7,-.08]],
 ys:[[-2.62,1.06],[-1.6,1.065],[0,1.035],[1.2,1.0],[2,.93],[2.55,.83]],yr:[[-2.62,1.1],[-2.55,1.37],[-2.4,1.665],[-1.9,1.755],[-.8,1.785],[.2,1.765],[.66,1.64],[1.16,1.36],[1.6,1.11],[2,1.01],[2.3,.945],[2.55,.87]],w:[[-2.62,.91],[-2.35,.965],[-1.5,.985],[0,.975],[1.6,.98],[2.2,.93],[2.55,.84]],yb:[[-2.62,.32],[-2.2,.23],[0,.19],[2.1,.2],[2.55,.24]],
 win:[[-2.34,1.13],[-2.25,1.54],[-2.06,1.64],[-.7,1.695],[.1,1.67],[.6,1.5],[1.36,1.065]],posts:[[-1.25,.09],[0,.09],[.82,.05]],doors:[-1.2,.06,1.12],hand:.95,ws:[.4,1.52,.71,.85],back:[1.17,1.58,.72]}};
/* monotone cubic through control points */
function curve(p){const n=p.length,d=[],m=[];for(let i=0;i<n-1;i++)d.push((p[i+1][1]-p[i][1])/(p[i+1][0]-p[i][0]));m[0]=d[0];m[n-1]=d[n-2];for(let i=1;i<n-1;i++)m[i]=d[i-1]*d[i]<=0?0:2*d[i-1]*d[i]/(d[i-1]+d[i]);return z=>{z=Math.max(p[0][0],Math.min(p[n-1][0],z));let i=0;while(i<n-2&&z>p[i+1][0])i++;const h=p[i+1][0]-p[i][0],t=(z-p[i][0])/h,a=t*t,b=a*t;return(2*b-3*a+1)*p[i][1]+(b-2*a+t)*h*m[i]+(3*a-2*b)*p[i+1][1]+(b-a)*h*m[i+1]}}
const ss=(a,b,x)=>{const t=Math.max(0,Math.min(1,(x-a)/(b-a)));return t*t*(3-2*t)},gs=(x,c,s)=>Math.exp(-(((x-c)/s)**2));
function section(w,yb,ys,yr,mid,top){const h=yr-ys,g=Math.min(1,Math.max(0,(h-.1)/.25)),L=(a,b)=>a+(b-a)*g;
 let p=[[0,yb],[w*.84,yb],[w*.955,yb+.035],[w*.985,yb+.13],[w*.978,yb+(ys-yb)*.48],[w*.988,ys-.18],[w,ys-.142],[w,ys-.132],[w*.988,ys-.07],[w*.972,ys-.016],[w*.95,ys-.001],[w*L(.8,.928),ys+L(h*.5,.018)],[w*L(.66,mid),ys+h*L(.78,.48)],[w*L(.5,top+.03),ys+h*L(.9,.9)],[w*L(.36,top-.08),yr-h*L(.04,.02)],[w*.25,yr],[0,yr]];
 for(let k=0;k<3;k++){const r=k?.22:.17,q=[p[0]];for(let i=0;i<p.length-1;i++){const[a,b]=[p[i],p[i+1]];if(i)q.push([a[0]*(1-r)+b[0]*r,a[1]*(1-r)+b[1]*r]);if(i<p.length-2)q.push([a[0]*r+b[0]*(1-r),a[1]*r+b[1]*(1-r)])}q.push(p[p.length-1]);p=q}return p}
/* sculpting on top of the loft: fenders, arch lips, door scallop, hood ridges, bumpers and the curve of nose and tail */
function shaper(s){const ys=curve(s.ys),yb=curve(s.yb),w=curve(s.w),pf=curve(s.pf),pr=curve(s.pr),zm=(s.wf+s.wr)/2,cowl=s.ws[1];
 return(x,y,z)=>{const W=w(z),q=x/W,side=ss(.72,.94,q),Y=ys(z);let dx=0,dy=0,dz=0;
  for(const c of[s.wf,s.wr]){const r=Math.hypot(z-c,y-s.R);dx+=s.flare*gs(r,s.R+.085,.055)*ss(s.R*.35,s.R*.8,y);dx+=s.muscle*gs(z,c,.52)*gs(y,Y-.16,.2)}
  dx-=s.scallop*gs(z,zm,.8)*gs(y,yb(z)+(Y-yb(z))*.36,.15);dx*=side;
  if(z>cowl&&y>Y-.03)dy+=s.hood*ss(.6,.5,x)*ss(cowl+.05,cowl+.4,z)*ss(s.zf+.02,s.zf-.3,z);
  if(s.bed&&z<s.gap)dy-=0;
  const f=ss(s.zf-.6,s.zf,z),b=ss(s.zr+.5,s.zr,z),n=1-Math.min(1,(x/.98)**2);if(f)dz+=f*(s.bowF*n+pf(y));if(b)dz-=b*(s.bowR*n+pr(y));
  return[x+dx,y+dy,z+dz]}}
function skin(s){const T=THREE,ys=curve(s.ys),yr=curve(s.yr),w=curve(s.w),yb=curve(s.yb),sh=shaper(s),rows=[],N=185;
 const at=z=>section(w(z),yb(z),ys(z),yr(z),s.mid,s.top);
 const cap=(z,dir,r)=>{const b=at(z),c=(yb(z)+yr(z))/2,o=[],hw=w(z),hh=(yr(z)-yb(z))/2,put=(ins,dz)=>{const kx=1-ins/hw,ky=1-ins/hh;o.push(b.map(([x,y])=>[x*kx,c+(y-c)*ky,z+dir*dz]))};for(let i=1;i<=7;i++){const a=i/7*Math.PI/2;put(r*(1-Math.cos(a)),r*Math.sin(a))}for(let i=1;i<=15;i++){const k=1-i/15,kx=(1-r/hw)*k,ky=(1-r/hh)*k;o.push(b.map(([x,y])=>[x*kx,c+(y-c)*ky,z+dir*r]))}return o};
 rows.push(...cap(s.zr,-1,.055).reverse());const zs=[];if(s.back&&!s.bed)for(let i=0;i<30;i++)zs.push(s.zr+.3*(i/30)**1.6);const z0=zs.length?s.zr+.3:s.zr;for(let i=0;i<=N;i++)zs.push(z0+(s.zf-z0)*i/N);for(const z of zs){rows.push(at(z).map(([x,y])=>[x,y,z]))}rows.push(...cap(s.zf,1,.06));
 const M=rows[0].length,pos=[],ix=[],C=2*M-1;for(const r of rows){const R=r.map(p=>sh(...p));for(let j=0;j<M;j++)pos.push(R[j][0],R[j][1],R[j][2]);for(let j=M-2;j>=0;j--)pos.push(-R[j][0],R[j][1],R[j][2])}
 for(let i=0;i<rows.length-1;i++)for(let j=0;j<C-1;j++){const a=i*C+j,b=a+1,c=a+C,d=c+1;ix.push(a,b,c,b,d,c)}
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setIndex(ix);g.computeVertexNormals();return g}
/* drawings. red = glass, green = black trim, red+green = chrome, blue = lit lamp. Height: mid grey is flush. */
const G='#f00',K='#0f0',C='#ff0',B='#00f',Y=2,BX=2.2;
const Q=Math.min(innerWidth,innerHeight)<700?.75:1;
function pad(W,H,X,V,ux,uy){const mk=()=>{const c=document.createElement('canvas');c.width=W*Q;c.height=H*Q;const x=c.getContext('2d');x.scale(Q,Q);return x},m=mk(),h=mk();m.fillStyle='#000';m.fillRect(0,0,W,H);h.fillStyle='#808080';h.fillRect(0,0,W,H);for(const c of[m,h]){c.lineJoin='round';c.lineCap='round'}
 const path=(c,p,closed=1)=>{c.beginPath();p.forEach(([a,b],i)=>i?c.lineTo(X(a),V(b)):c.moveTo(X(a),V(b)));if(closed)c.closePath()};
 const o={m,h,X,V,ux,uy,path,
  fill(p,c){path(m,p);m.fillStyle=c;m.fill()},line(p,c,w,closed=0){path(m,p,closed);m.strokeStyle=c;m.lineWidth=w*ux;m.stroke()},
  /* soft edged groove (d<0) or ridge (d>0) */
  cut(p,w,d,closed=0){for(const[k,a]of[[2.2,.25],[1.5,.4],[1,.8]]){path(h,p,closed);h.strokeStyle=d<0?`rgba(0,0,0,${a*-d})`:`rgba(255,255,255,${a*d})`;h.lineWidth=w*k*ux;h.stroke()}},
  sink(p,d){path(h,p);h.fillStyle=d<0?`rgba(0,0,0,${-d})`:`rgba(255,255,255,${d})`;h.fill()},
  gap(p,w=.009,closed=0){o.line(p,'#0c0',w,closed);o.cut(p,w,-.9,closed)},
  box(a,b,c,d){return[[a,c],[b,c],[b,d],[a,d]]},
  disc(a,b,r,c){m.beginPath();m.ellipse(X(a),V(b),r*ux,r*uy,0,0,7);m.fillStyle=c;m.fill()},
  ring(a,b,r,c,w){m.beginPath();m.ellipse(X(a),V(b),r*ux,r*uy,0,0,7);m.strokeStyle=c;m.lineWidth=w*ux;m.stroke()}};
 o.tex=()=>[m,h].map((c,i)=>{const t=new THREE.CanvasTexture(c.canvas);t.anisotropy=8;if(i)t.format=THREE.RedFormat;return t});return o}
/* round the corners of a polygon */
const rnd=(p,r)=>{const o=[];p.forEach((b,i)=>{const a=p[(i+p.length-1)%p.length],c=p[(i+1)%p.length],f=(q)=>{const d=Math.hypot(q[0]-b[0],q[1]-b[1]),k=Math.min(.45,r/d);return[b[0]+(q[0]-b[0])*k,b[1]+(q[1]-b[1])*k]},u=f(a),v=f(c);for(let t=0;t<=1;t+=.2)o.push([(1-t)**2*u[0]+2*t*(1-t)*b[0]+t*t*v[0],(1-t)**2*u[1]+2*t*(1-t)*b[1]+t*t*v[1]])});return o};
const LAMP={sedan:{f:[[.36,.655],[.62,.66],[.98,.665],[.98,.77],[.74,.75],[.4,.69]],sf:[.665,.77,.34,.8],r:[[.0,.9],[.5,.885],[.98,.87],[.98,.975],[.5,.945],[0,.925]],sr:[.87,.975,.3]},
 suv:{f:[[.6,.93],[.98,.9],[.98,1.04],[.6,1.03]],sf:[.9,1.04,.26,1.03],r:[[.52,1.06],[.98,1.0],[.98,1.2],[.52,1.13]],sr:[1.0,1.2,.26]},
 truck:{f:[[.66,.84],[1,.84],[1,1.12],[.66,1.12]],sf:[.86,1.12,.17,1.1],r:[[.8,.84],[1.02,.84],[1.02,1.2],[.8,1.2]],sr:[.84,1.2,.12]},
 van:{f:[[.4,.71],[.98,.72],[.98,.86],[.7,.83],[.42,.755]],sf:[.72,.86,.42,.9],r:[[.8,.98],[1,.98],[1,1.56],[.88,1.56],[.8,1.25]],sr:[.98,1.56,.1]}};
function side(s){const Z0=s.zr-.35,ZL=s.zf-s.zr+.7,W=2560,H=896,X=z=>(z-Z0)/ZL*W,V=y=>H-y/Y*H,o=pad(W,H,X,V,W/ZL,H/Y),w=s.win,n=w.length,lo=s.yb[2][1]+.12,L=LAMP[s.style];
 /* rocker and arch cladding */
 const rock=s.yb[2][1]+(s.clad?.15:s.bed?.1:.075);o.fill(o.box(Z0,Z0+ZL,0,rock),K);o.cut([[s.wr+s.R,rock],[s.wf-s.R,rock]],.02,-.6);
 if(s.clad)for(const z of[s.wf,s.wr]){o.ring(z,s.R,s.R+.095,K,.1);o.h.beginPath();o.h.ellipse(X(z),V(s.R),(s.R+.15)*o.ux,(s.R+.15)*o.uy,0,0,7);o.h.strokeStyle='rgba(0,0,0,.7)';o.h.lineWidth=.01*o.ux;o.h.stroke()}
 /* glass with a black frame and a bright beltline */
 const gl=rnd(w,.05);o.line(gl,K,.05,1);o.fill(gl,G);o.cut(gl,.02,-.8,1);o.m.save();o.path(o.m,gl);o.m.clip();for(const[z,d]of s.posts){const l=.12;o.fill([[z-d/2+l*.3,w[0][1]-.1],[z+d/2+l*.3,w[0][1]-.1],[z+d/2-l*.3,s.H],[z-d/2-l*.3,s.H]],K)}o.m.restore();
 if(s.style!=='truck'){const a=w[0],b=w[n-1];o.line([[a[0]-.02,a[1]-.018],[b[0]+.02,b[1]-.018]],C,.016);if(s.style!=='van')o.line(w.slice(0,n).map(([z,y])=>[z,y+.02]),C,.012)}
 /* doors */
 const top=z=>{for(let i=0;i<n-1;i++)if(z>=w[i][0]&&z<=w[i+1][0])return w[i][1]+(w[i+1][1]-w[i][1])*(z-w[i][0])/(w[i+1][0]-w[i][0]);return w[0][1]};
 const[d0,d1,d2]=s.doors,ra=s.R+.1,bl=w[0][1]-.03,in0=Math.abs(d0-s.wr)<ra+.04;
 const rear=in0?[[d0-.06,bl],[d0,s.R+ra*.98]]:[[d0,bl]];if(in0)for(let t=.25;t<=1.2;t+=.16){const a=Math.acos(Math.min(1,(d0-s.wr)/ra))*(1-t/1.25);rear.push([s.wr+Math.cos(a)*(ra+.02),s.R+Math.sin(a)*(ra+.02)])}rear.push([rear[rear.length-1][0]+.04,lo]);
 const front=[[d2-.02,w[n-1][1]-.03],[d2+.015,lo+.35],[d2-.03,lo]];o.gap([...rear,...front.slice().reverse()]);o.gap([[d1,bl+.02],[d1+.012,lo]]);
 if(s.gap)o.gap([[s.gap,1.27],[s.gap,lo-.03]],.022);if(s.slide)o.gap([[d0-.04,s.hand+.02],[s.zr+.3,s.hand+.03]],.016);
 /* fuel door, side marker */
 if(!s.bed){o.ring(s.wr-.3,s.ys[1][1]-.17,.075,'#0a0',.006)}o.fill(rnd(o.box(s.wf-.62,s.wf-.5,s.hand-.1,s.hand-.075),.01),C);
 /* lamps wrap round */
 const f=L.sf,r=L.sr,fe=s.zf+.35,re=s.zr-.35;const fl=[[fe,f[0]],[s.zf-.05,f[0]],[s.zf-f[2],(f[0]+f[1])/2+.02],[s.zf-f[2]-.02,f[1]],[fe,f[1]]];o.fill(fl,G);o.cut(fl,.01,-.8,1);o.line([[fe,f[1]-.022],[s.zf-f[2]+.04,f[1]-.02]],B,.018);
 const rl=[[re,r[0]],[s.zr+r[2]*.8,r[0]+.01],[s.zr+r[2],(r[0]+r[1])/2],[s.zr+r[2]*.85,r[1]],[re,r[1]]];o.fill(rl,'#500');o.fill([[re,r[0]+.02],[s.zr+r[2]*.75,r[0]+.03],[s.zr+r[2]*.8,r[1]-.02],[re,r[1]-.02]],'#009');o.cut(rl,.01,-.8,1);
 /* bumper seams */
 o.gap([[s.zf-.33,f[0]-.01],[s.wf+ra*.86,s.R+ra*.55]],.007);o.gap([[s.zr+.3,r[0]-.02],[s.wr-ra*.86,s.R+ra*.55]],.007);
 if(s.style==='truck'){o.fill(o.box(s.zf-.28,fe,.5,.74),C);o.fill(o.box(re,s.zr+.24,.56,.72),C)}
 return o.tex()}
function topv(s){const Z0=s.zr-.35,ZL=s.zf-s.zr+.7,W=896,H=2560,X=a=>(a+BX/2)/BX*W,V=z=>H-(z-Z0)/ZL*H,o=pad(W,H,X,V,W/BX,H/ZL);
 const glass=(z0,z1,a,b,bow)=>{const p=[];for(let i=-10;i<=10;i++)p.push([a*i/10,z0+bow*(1-(i/10)**2)]);for(let i=10;i>=-10;i--)p.push([b*i/10,z1+bow*1.5*(1-(i/10)**2)]);o.line(p,K,.04,1);o.fill(p,G);o.cut(p,.015,-.7,1);return p};
 const[a,b,c,d]=s.ws;glass(a,b,c,d,.07);o.fill([[-d+.03,b+.02],[0,b+.15],[d-.03,b+.02],[d-.03,b+.1],[0,b+.2],[-d+.03,b+.1]],K);
 /* wipers */o.line([[-.62,b-.0],[-.04,b+.02]],'#0a0',.018);o.line([[.06,b+.06],[.66,b-.02]],'#0a0',.018);
 if(s.rw)glass(s.rw[1],s.rw[0],s.rw[2],s.rw[3],-.07);
 const h0=b+.16,h1=s.zf+(s.style==='truck'?.0:-.08);o.gap([[-d+.02,h0-.08],[-.78,s.zf-.45],[-.7,h1-.02],[-.35,h1+s.bowF*.75],[0,h1+s.bowF*.92],[.35,h1+s.bowF*.75],[.7,h1-.02],[.78,s.zf-.45],[d-.02,h0-.08]]);
 if(s.rw)o.gap([[-.7,s.rw[0]-.06],[-.68,s.zr+.02],[0,s.zr-.08],[.68,s.zr+.02],[.7,s.rw[0]-.06]]);
 if(s.bed){const p=rnd([[-.86,s.bed[0]],[.86,s.bed[0]],[.86,s.bed[1]],[-.86,s.bed[1]]],.04);o.fill(p,K);o.cut(p,.03,-.9,1);for(let i=1;i<4;i++){const z=s.bed[0]+(s.bed[1]-s.bed[0])*i/4;o.cut([[-.84,z],[.84,z]],.02,-.9)}}
 else{const r1=a-.2,r0=s.rw?s.rw[1]+.14:s.zr+.75,p=rnd([[-.5,r0],[.5,r0],[.5,r1],[-.5,r1]],.06);o.line(p,K,.02,1);o.fill(p,G);o.cut(p,.015,-.6,1);if(!s.rw){const m=(r0+r1)/2;o.line([[-.5,m],[.5,m]],K,.07)}}
 return o.tex()}
const mir=(p)=>p.map(([x,y])=>[-x,y]);
function face(s,fr){const W=1280,H=1164,X=a=>(a+BX/2)/BX*W,V=y=>H-y/Y*H,o=pad(W,H,X,V,W/BX,H/Y),L=LAMP[s.style],both=f=>{f(p=>p);f(mir)},low=s.yb[fr?4:0][1];
 const slats=(p,y0,y1,st,hw,c='#0a0')=>{o.m.save();o.path(o.m,p);o.m.clip();o.h.save();o.path(o.h,p);o.h.clip();for(let y=y0+st*.5;y<y1;y+=st){o.line([[-hw,y],[hw,y]],c,st*.3);o.cut([[-hw,y],[hw,y]],st*.3,.9)}o.m.restore();o.h.restore()};
 const mesh=(p,st,y0,y1,hw)=>{o.m.save();o.path(o.m,p);o.m.clip();o.h.save();o.path(o.h,p);o.h.clip();for(let x=-hw-1;x<hw+1;x+=st)for(const k of[1,-1])o.cut([[x,y0],[x+k*(y1-y0),y1]],st*.2,.9);o.m.restore();o.h.restore()};
 if(fr){
  o.fill(o.box(-1.1,1.1,0,low+.05),K);
  if(s.style==='sedan'){const g=rnd([[-.5,.4],[.5,.4],[.36,.63],[-.36,.63]],.06);o.line(g,C,.024,1);o.fill(g,K);o.sink(g,-.6);slats(g,.4,.63,.034,.5);const l=rnd([[-.74,.215],[.74,.215],[.62,.34],[-.62,.34]],.04);o.fill(l,K);o.sink(l,-.6);mesh(l,.05,.2,.36,.8);both(m=>{const v=m(rnd([[.7,.3],[.9,.36],[.9,.54],[.76,.48]],.04));o.fill(v,K);o.sink(v,-.5);o.line(m([[.74,.31],[.87,.36]]),C,.012)})}
  if(s.style==='suv'){const g=rnd([[-.54,.72],[.54,.72],[.58,1.0],[-.58,1.0]],.05);o.line(g,C,.032,1);o.fill(g,K);o.sink(g,-.6);mesh(g,.07,.7,1.02,.6);o.line([[-.56,.86],[.56,.86]],C,.026);const l=rnd([[-.6,.5],[.6,.5],[.66,.62],[-.66,.62]],.03);o.fill(l,K);o.sink(l,-.5);slats(l,.5,.62,.03,.7);const k=rnd([[-.42,.41],[.42,.41],[.5,.48],[-.5,.48]],.02);o.fill(k,C);both(m=>{const v=m(rnd([[.72,.54],[.92,.56],[.92,.76],[.76,.72]],.03));o.fill(v,K);o.sink(v,-.5);o.line(m([[.79,.6],[.89,.61]]),B,.022)})}
  if(s.style==='truck'){const g=rnd([[-.62,.8],[.62,.8],[.62,1.15],[-.62,1.15]],.05);o.line(g,C,.05,1);o.fill(g,K);o.sink(g,-.7);mesh(g,.085,.78,1.18,.64);o.line([[-.62,1.03],[.62,1.03]],C,.04);o.line([[-.62,.91],[.62,.91]],C,.04);o.fill(o.box(-1.1,1.1,.55,.745),C);o.gap([[-1.1,.755],[1.1,.755]],.014);const l=rnd([[-.46,.575],[.46,.575],[.5,.68],[-.5,.68]],.03);o.fill(l,K);o.sink(l,-.6);slats(l,.57,.69,.03,.5);both(m=>{o.fill(m(rnd([[.68,.6],[.84,.6],[.84,.69],[.68,.69]],.03)),K);o.line(m([[.71,.645],[.81,.645]]),B,.026)})}
  if(s.style==='van'){const g=rnd([[-.7,.3],[.7,.3],[.56,.56],[-.56,.56]],.07);o.line(g,C,.018,1);o.fill(g,K);o.sink(g,-.6);slats(g,.3,.56,.038,.72);o.line([[-.4,.68],[.4,.68]],C,.02);both(m=>{const v=m(rnd([[.77,.36],[.92,.4],[.92,.54],[.8,.5]],.03));o.fill(v,K);o.sink(v,-.5);o.line(m([[.81,.45],[.89,.465]]),B,.02)})}
  /* headlamps: dark housing, projectors, bright running light */
  both(m=>{const p=m(rnd(L.f,.025));o.fill(p,G);o.cut(p,.012,-.9,1);const q=L.f,ys=q.map(v=>v[1]),y0=Math.min(...ys),y1=Math.max(...ys),x0=Math.min(...q.map(v=>v[0]));
   if(s.style==='truck'){o.line(m([[.96,y0+.035],[.7,y0+.035],[.7,y1-.035],[.96,y1-.035]]),B,.026);for(const y of[.93,1.03]){o.disc(m([[.83,y]])[0][0],y,.04,'#00a');o.ring(m([[.83,y]])[0][0],y,.047,C,.01)}}
   else if(s.style==='suv'){o.line(m([[x0+.02,y1-.028],[.98,y1-.022]]),B,.02);for(const x of[.7,.82]){o.disc(m([[x,.965]])[0][0],.965,.03,'#00a');o.ring(m([[x,.965]])[0][0],.965,.036,C,.008)}}
   else{const t=q.slice(3).reverse();o.line(m(t.map(([x,y])=>[x,y-.02])),B,.022);o.line(m(q.slice(0,3).map(([x,y])=>[x-.01,y+.02])),'#005',.012);for(const x of s.style==='sedan'?[.72,.84]:[.68,.82]){const y=s.style==='sedan'?.7:.77;o.disc(m([[x,y]])[0][0],y,.024,'#00a');o.ring(m([[x,y]])[0][0],y,.03,C,.007)}}});
  if(s.style==='suv'){o.line([[-.58,1.045],[.58,1.045]],'#00a',.012)}
 }else{
  o.fill(rnd(o.box(-.98,.98,0,low+(s.style==='truck'?.02:.17)),.04),K);
  if(s.back){const[b0,b1,bw]=s.back,g=rnd([[-bw-.05,b0],[bw+.05,b0],[bw-.02,b1],[-bw+.02,b1]],.07);o.line(g,K,.04,1);o.fill(g,G);o.cut(g,.02,-.8,1);if(!s.bed)o.line([[-.3,b0+.02],[.3,b0+.05]],'#0a0',.016)}
  const pl=s.style==='sedan'?.66:s.style==='truck'?.62:.84,pb=rnd(o.box(-.2,.2,pl,pl+.12),.015);const rc=rnd(o.box(-.3,.3,pl-.03,pl+.15),.03);if(s.style!=='truck'){o.sink(rc,-.35);o.cut(rc,.012,-.5,1)}
  if(s.style==='truck'){o.fill(o.box(-1.1,1.1,.55,.74),C);o.fill(rnd(o.box(-.34,.34,.59,.74),.02),K);o.gap([[-.76,.78],[.76,.78],[.76,1.23]],.012);o.gap([[-.76,.78],[-.76,1.23]],.012);const h=rnd(o.box(-.14,.14,1.08,1.15),.02);o.fill(h,K);o.sink(h,-.6);const e=rnd([[-.6,.86],[.6,.86],[.6,1.02],[-.6,1.02]],.04);o.sink(e,-.22);o.cut(e,.014,-.4,1)}
  else{const t0=low+.2,t1=s.back?s.back[1]+.07:1.0;o.gap([[-.74,t1],[-.78,s.back?1.0:.85],[-.7,t0+.12],[0,t0+.08],[.7,t0+.12],[.78,s.back?1.0:.85],[.74,t1]],.009);o.line([[-.5,low+.1],[.5,low+.1]],C,.018);both(m=>{const x=m(rnd(o.box(.56,.78,low+.05,low+.1),.015));o.fill(x,C);o.sink(x,-.4)})}
  o.fill(pb,'#330');
  both(m=>{const p=m(rnd(L.r,.02));o.fill(p,'#500');o.cut(p,.012,-.9,1);if(s.style==='truck'){o.line(m([[.98,.88],[.84,.88],[.84,1.16],[.98,1.16]]),B,.034);o.fill(m(o.box(.88,.98,.98,1.06)),C)}else if(s.style==='van'){o.line(m([[.96,1.02],[.85,1.02],[.85,1.22],[.92,1.52]]),B,.03)}else{const a=L.r;o.line(m([[a[0][0]+.02,(a[0][1]+a[a.length-1][1])/2],[.98,(L.sr[0]+L.sr[1])/2+.02]]),B,s.style==='suv'?.05:.022);if(s.style==='suv')o.line(m([[.62,1.06],[.98,1.035]]),B,.02)}});
  if(s.style==='suv')o.line([[-.52,1.095],[.52,1.095]],'#00d',.02)
 }return o.tex()}
function masks(s){const[a,ah]=side(s),[b,bh]=topv(s),[c,ch]=face(s,1),[d,dh]=face(s,0);return{mS:a,hS:ah,mT:b,hT:bh,mF:c,hF:ch,mR:d,hR:dh}}
/* take one unturned rear wheel out of the coupe model and reuse it */
function wheel(car,M){car.updateMatrixWorld(true);const T=THREE,g=new T.Group(),v=new T.Vector3(),n=new T.Vector3(),parts=[],box=new T.Box3();
 car.traverse(o=>{if(!o.isMesh||!/^(rim|rim2|tireside|tiretread|disc|brake)$/.test(Object.keys(M).find(k=>M[k]===o.material)))return;const P=o.geometry.attributes.position,Q=o.geometry.attributes.normal,I=o.geometry.index,nm=new T.Matrix3().getNormalMatrix(o.matrixWorld),pos=[],nor=[],tire=o.material===M.tireside;
  for(let i=0;i<I.count;i+=3){v.fromBufferAttribute(P,I.getX(i)).applyMatrix4(o.matrixWorld);if(v.z>0||v.x<0)continue;for(let k=0;k<3;k++){const j=I.getX(i+k);v.fromBufferAttribute(P,j).applyMatrix4(o.matrixWorld);n.fromBufferAttribute(Q,j).applyMatrix3(nm).normalize();pos.push(v.x,v.y,v.z);nor.push(n.x,n.y,n.z);if(tire)box.expandByPoint(v)}}
  if(pos.length){const b=new T.BufferGeometry();b.setAttribute('position',new T.Float32BufferAttribute(pos,3));b.setAttribute('normal',new T.Float32BufferAttribute(nor,3));parts.push([b,o.material])}});
 const c=box.getCenter(new T.Vector3()),r=(box.max.y-box.min.y)/2;for(const[b,m]of parts){b.translate(-c.x,-c.y,-c.z);g.add(new T.Mesh(b,m))}return{g,r,hw:(box.max.x-box.min.x)/2}}

/* bevelled solid from a 2D outline */
const solid=(p,depth,bev)=>{const sh=new THREE.Shape(p.map(q=>new THREE.Vector2(q[0],q[1]))),g=new THREE.ExtrudeGeometry(sh,{depth,bevelEnabled:true,bevelThickness:bev,bevelSize:bev,bevelSegments:4,curveSegments:6});g.translate(0,0,-depth/2);return g};
let glowTex=null;
function build(kind,wh,M,paintFor){const T=THREE,s=SPEC[kind],g=new T.Group(),k=s.R/wh.r,w=curve(s.w),ys=curve(s.ys),yr=curve(s.yr),yb=curve(s.yb),sh=shaper(s),add=(geo,m,x,y,z)=>{const o=new T.Mesh(geo,m);o.position.set(x,y,z);g.add(o);return o};
 /* how far out the body side is at a given point */
 const sx=(z,y)=>{const p=section(w(z),yb(z),ys(z),yr(z),s.mid,s.top);let b=w(z);for(let i=1;i<p.length;i++)if(p[i-1][1]<=y&&p[i][1]>=y&&p[i][0]>.4){const t=(y-p[i-1][1])/(p[i][1]-p[i-1][1]||1);b=p[i-1][0]+(p[i][0]-p[i-1][0])*t}return sh(b,y,z)[0]};
 g.add(new T.Mesh(skin(s),paintFor(s,masks(s))));
 for(const z of[s.wf,s.wr])for(const d of[1,-1]){const o=wh.g.clone(),hw=wh.hw*k;o.scale.set(k*d,k,k*d);o.position.set(d*(sx(z,s.R*2+.1)-hw*.96),s.R,z);g.add(o);
  const well=add(new T.CylinderGeometry(s.R+.062,s.R+.062,.5,48,1,true),M.well,d*(w(z)-.275),s.R,z);well.rotation.z=Math.PI/2;const disc=add(new T.CircleGeometry(s.R+.062,40),M.well,d*(w(z)-.52),s.R,z);disc.rotation.y=d*Math.PI/2}
 /* mirrors */
 const mz=s.ws[1]-(s.bed?.16:.2),my=s.win[s.win.length-1][1]+(s.bed?.1:.05),big=s.bed?1.35:s.style==='sedan'?.95:1.1,shell=solid(rnd([[-.1,-.055],[.1,-.065],[.115,.05],[-.06,.07]],.04),.05,.022),glass=new T.PlaneGeometry(.19,.11);for(const d of[1,-1]){const bx=sx(mz,my),o=add(shell,M.paint,d*(bx+.15*big),my+.06,mz);o.scale.set(d*big,big,big);o.rotation.y=d*-.12;const r=add(glass,M.mirror,d*(bx+.155*big),my+.06,mz-.052*big);r.scale.setScalar(big*.95);r.rotation.y=Math.PI+d*-.12;const a=add(solid(rnd([[-.07,-.02],[.07,-.02],[.07,.02],[-.07,.02]],.015),.04,.008),M.paint2,d*(bx+.05),my+.005,mz+.01);a.rotation.z=d*.22}
 /* door handles */
 const hg=solid(rnd([[-.1,-.011],[.1,-.011],[.1,.011],[-.1,.011]],.01),.012,.006);for(const z of[s.doors[0]+(s.style==='truck'?.14:.17),s.doors[1]+.16])for(const d of[1,-1]){const o=add(hg,s.style==='truck'?M.paint2:M.paint,d*(sx(z,s.hand)+.018),s.hand,z);o.rotation.y=Math.PI/2}
 if(s.rails){const n=18,a=s.zr+.5,b=s.ws[0]-.1;for(const d of[1,-1]){const p=[];for(let i=0;i<=n;i++){const z=a+i/n*(b-a);p.push(new T.Vector3(d*w(z)*(s.top-.06),yr(z)+(i===0||i===n?-.04:.022),z))}g.add(new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(p),54,.016,10),s.style==='suv'?M.metal2:M.paint2))}}
 if(!s.bed){const z=s.rw?s.rw[1]+.07:s.zr+.5,f=add(solid([[-.09,0],[.07,0],[-.055,.06],[-.085,.06]],.008,.008),M.paint2,0,yr(z)-.004,z);f.rotation.y=-Math.PI/2}
 if(s.back&&!s.bed){const z=s.zr+.2,y=yr(s.zr+.27)-.004,p=add(solid(rnd([[-.1,-.012],[.12,-.02],[.12,.02],[-.1,.012]],.01),1.3,.008),M.paint,0,y,z-.06);p.rotation.y=Math.PI/2;p.rotation.order='YXZ'}
 if(s.bed){for(const d of[1,-1]){const st=add(new T.CylinderGeometry(.045,.045,2.1,16),M.metal2,d*(w(0)-.03),s.yb[2][1]-.02,.2);st.rotation.x=Math.PI/2}}
 /* soft glow round the running lights */
 if(!glowTex){const c=document.createElement('canvas');c.width=c.height=128;const x=c.getContext('2d'),q=x.createRadialGradient(64,64,2,64,64,64);q.addColorStop(0,'rgba(225,236,255,.9)');q.addColorStop(.18,'rgba(190,212,255,.34)');q.addColorStop(1,'rgba(150,180,255,0)');x.fillStyle=q;x.fillRect(0,0,128,128);glowTex=new T.CanvasTexture(c)}
 const ly=(LAMP[kind].sf[0]+LAMP[kind].sf[1])/2,pf=curve(s.pf);for(const d of[1,-1]){const o=new T.Sprite(new T.SpriteMaterial({map:glowTex,blending:T.AdditiveBlending,transparent:true,opacity:.5,depthWrite:false}));o.scale.set(.62,.36,1);o.onBeforeRender=(_,__,cam)=>{const c=cam.position,l=Math.hypot(c.x,c.z);o.material.opacity=.6*Math.max(0,c.z/l)**1.5};o.position.set(d*.8,ly,s.zf+.04+s.bowF*.3+pf(ly));o.renderOrder=5;g.add(o)}
 const ub=add(new T.BoxGeometry(1.25,.1,s.zf-s.zr-.8),M.well,0,s.yb[2][1]+.06,0);ub.renderOrder=3;g.userData={dist:s.dist,h:s.H,zf:s.zf,zr:s.zr,w:2};return g}
return{SPEC,wheel,build}})();
