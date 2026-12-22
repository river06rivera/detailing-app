/* The 3D studio: one car whose paint, dirt, gloss and water beads follow the quote. */
self.Studio=(()=>{
const U={uDirt:{value:0},uGloss:{value:0},uBead:{value:0},uSweep:{value:9},uFoam:{value:0}};
const NOISE=`uniform float uDirt,uGloss,uBead,uSweep,uFoam;varying vec3 vW;varying vec3 vWN;
float h3(vec3 p){p=fract(p*.3183099+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float n3(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y),f.z);}
float fb(vec3 p){return n3(p)*.55+n3(p*2.1)*.28+n3(p*4.7)*.17;}
float dirtAt(vec3 w){float low=1.-smoothstep(.15,1.25+uDirt*.45,w.y);float n=fb(w*5.);float d=smoothstep(1.02-uDirt*.5,1.3-uDirt*.42,n*.8+low*.62);d+=.5*smoothstep(.74,.8,n3(w*38.))*low*uDirt;d+=uDirt*.05+smoothstep(.6,1.2,uDirt)*(.22+.4*smoothstep(.42,.62,fb(w*2.6+4.)));return clamp(d,0.,1.)*smoothstep(0.,.08,uDirt)*step(uSweep,w.z);}
float foamAt(vec3 w){float e=abs(w.z-uSweep);return uFoam*smoothstep(.46,.1,e+fb(w*9.)*.34-.1);}
vec4 bead(vec3 w,vec3 n){vec3 a=abs(n);vec2 p=a.y>a.x&&a.y>a.z?w.xz:a.x>a.z?w.zy:w.xy;vec4 r=vec4(0.);for(int k=0;k<2;k++){float s=k==0?26.:47.;vec2 q=p*s+float(k)*7.3,i=floor(q),f=fract(q)-.5;float h=h3(vec3(i,3.+float(k)));vec2 o=(vec2(h3(vec3(i,1.)),h3(vec3(i,2.)))-.5)*.4;float rad=.12+.24*h;vec2 dl=f-o;float m=smoothstep(rad,rad*.82,length(dl))*step(.38,h);if(m>r.w)r=vec4(dl/rad,0.,m);}return r;}
`;
const MASK=`uniform sampler2D mS,mT,mF,mR,hS,hT,hF,hR;uniform vec4 uZ;uniform vec3 uWh;
int pk;vec2 pu,pa,pb;
void project(){vec3 n=abs(vWN),a=dFdx(vW),b=dFdy(vW);pk=n.x>=n.y&&n.x>=n.z*.86?0:(n.z>n.y*1.15?(vW.z>0.?1:3):2);vec2 kz=vec2(1./uZ.y,.5),kt=vec2(1./2.2,1./uZ.y),kf=vec2(1./2.2,.5);
 if(pk==0){pu=vec2(vW.z-uZ.x,vW.y)*kz;pa=a.zy*kz;pb=b.zy*kz;}else if(pk==2){pu=vec2(vW.x+1.1,vW.z-uZ.x)*kt;pa=a.xz*kt;pb=b.xz*kt;}else{pu=vec2(vW.x+1.1,vW.y)*kf;pa=a.xy*kf;pb=b.xy*kf;}}
vec3 maskAt(){return pk==0?textureGrad(mS,pu,pa,pb).rgb:pk==2?textureGrad(mT,pu,pa,pb).rgb:pk==1?textureGrad(mF,pu,pa,pb).rgb:textureGrad(mR,pu,pa,pb).rgb;}
float hq(vec2 u){return pk==0?textureGrad(hS,u,pa,pb).r:pk==2?textureGrad(hT,u,pa,pb).r:pk==1?textureGrad(hF,u,pa,pb).r:textureGrad(hR,u,pa,pb).r;}
vec3 relief(vec3 N){float e=.0035;vec2 s=pk==0?vec2(1./uZ.y,.5):pk==2?vec2(1./2.2,1./uZ.y):vec2(1./2.2,.5);float gu=hq(pu+vec2(e*s.x,0.))-hq(pu-vec2(e*s.x,0.)),gv=hq(pu+vec2(0.,e*s.y))-hq(pu-vec2(0.,e*s.y));vec3 g=pk==0?vec3(0.,gv,gu):pk==2?vec3(gu,0.,gv):vec3(gu,gv,0.);return normalize(N-1.15*(viewMatrix*vec4(g,0.)).xyz);}`;
function patch(m,body){if(body)m.customProgramCacheKey=()=>'body';m.onBeforeCompile=s=>{Object.assign(s.uniforms,U);if(body)Object.assign(s.uniforms,body);
 s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vW;varying vec3 vWN;').replace('#include <project_vertex>','#include <project_vertex>\nvW=(modelMatrix*vec4(transformed,1.)).xyz;vW.y=abs(vW.y);vWN=normalize(mat3(modelMatrix)*normal);');
 s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\n'+NOISE+(body?MASK:''));
 if(body)s.fragmentShader=s.fragmentShader.replace('#include <clipping_planes_fragment>',`#include <clipping_planes_fragment>
 if(abs(vW.x)>.45&&(length(vec2(vW.z-uWh.x,vW.y-uWh.z))<uWh.z+.055||length(vec2(vW.z-uWh.y,vW.y-uWh.z))<uWh.z+.055))discard;project();vec3 mk=maskAt();float ch=smoothstep(.7,.95,min(mk.r,mk.g));`)
 .replace('#include <color_fragment>',`#include <color_fragment>
 diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.012,.013,.015),mk.g);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.004,.006,.008),mk.r);diffuseColor.rgb=mix(diffuseColor.rgb,vW.z>0.?vec3(.5,.55,.6):vec3(.3,.01,.01),mk.b);if(vW.z<0.&&mk.r>.25&&mk.r<.45&&mk.g<.1)diffuseColor.rgb=vec3(.12,.004,.004);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.78,.8,.83),ch);`)
 .replace('#include <emissivemap_fragment>',`#include <emissivemap_fragment>
 totalEmissiveRadiance+=mk.b*(vW.z>0.?vec3(2.6,2.8,3.1):vec3(1.7,.05,.03))*(1.-dt*.85)*(1.-fm);`);
 s.fragmentShader=s.fragmentShader
 .replace('#include <roughnessmap_fragment>',`#include <roughnessmap_fragment>
 float dt=dirtAt(vW),fm=foamAt(vW);diffuseColor.rgb=mix(diffuseColor.rgb,mix(vec3(.13,.085,.045),vec3(.3,.22,.14),fb(vW*14.)),dt*.94);${body?'roughnessFactor=mix(roughnessFactor,.62,mk.g);roughnessFactor=mix(roughnessFactor,.1,mk.r);roughnessFactor=mix(roughnessFactor,.16,ch);':''}roughnessFactor=mix(roughnessFactor,.95,dt);
 float bub=.82+.18*n3(vW*60.);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.93,.96,1.)*bub,fm);roughnessFactor=mix(roughnessFactor,.6,fm);${m.transparent?'diffuseColor.a=max(diffuseColor.a,max(dt*.9,fm));':''}`)
 .replace('#include <metalnessmap_fragment>','#include <metalnessmap_fragment>\nmetalnessFactor*=1.-max(dt,fm);'+(body?'metalnessFactor=mix(metalnessFactor*(1.-max(mk.r,max(mk.g,mk.b))),1.-max(dt,fm),ch);':''))
 .replace('#include <normal_fragment_maps>',`#include <normal_fragment_maps>\n ${body?'normal=relief(normal);':''} vec4 bd=bead(vW,vWN)*uBead*(1.-fm)*step(vW.z,20.);vec3 bn=normalize(normal+vec3(bd.xy,0.)*.75*bd.w);normal=bn;`)
 .replace('#include <clearcoat_normal_fragment_begin>','#include <clearcoat_normal_fragment_begin>\n#ifdef USE_CLEARCOAT\nclearcoatNormal=bn;\n#endif')
 .replace('#include <lights_physical_fragment>','#include <lights_physical_fragment>\n#ifdef USE_CLEARCOAT\nmaterial.clearcoat*=(1.-max(dt,fm))'+(body?'*(1.-max(mk.g*.9,mk.r*.75))':'')+';\n#endif')};return m}
const VIEW={front:[-.68,.17,8.1,.42],side:[-1.5,.1,8.2,.42],low:[-2.25,.06,7.6,.42],top:[-1.1,.55,7.8,.4],hood:[-.4,.34,6,.55],rear:[-2.6,.22,8,.42],hero:[-.85,.13,7.9,.42]};
return class{
constructor(el){this.el=el;this.t=0;this.want={dirt:.35,gloss:0,bead:0,view:'front'};this.col=null;this.drag=0;
 const T=THREE,r=this.r=new T.WebGLRenderer({antialias:true,alpha:false,powerPreference:'high-performance'});r.outputEncoding=T.sRGBEncoding;r.toneMapping=T.ACESFilmicToneMapping;r.toneMappingExposure=1.05;el.appendChild(r.domElement);r.domElement.style.cssText='display:block;width:100%;height:100%;touch-action:pan-y;cursor:grab';
 const s=this.s=new T.Scene();s.background=new T.Color(0x0b0c0e);s.fog=new T.Fog(0x0b0c0e,9,19);this.cam=new T.PerspectiveCamera(27,1,.1,60);
 /* softbox studio, baked to an environment map */
 const e=new T.Scene();e.background=new T.Color(0x07080a);const box=(w,h,x,y,z,i,c=0xffffff)=>{const m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({color:new T.Color(c).multiplyScalar(i),side:2}));m.position.set(x,y,z);m.lookAt(0,0,0);e.add(m)};
 box(3,14,0,8,0,7);box(1,12,-5,5.5,0,5);box(1,12,5,5.5,0,5);box(9,1.2,0,3,11,5);box(9,1.2,0,3,-11,4);box(.7,5,-9,2,6,6,0xdfe8ff);box(.7,5,9,2,-6,6,0xffe9d8);box(30,30,0,-6,0,.05);
 const pm=new T.PMREMGenerator(r);s.environment=pm.fromScene(e,.012).texture;pm.dispose();
 const key=new T.DirectionalLight(0xffffff,.9);key.position.set(3,7,4);s.add(key);
 const P=(c,o)=>new T.MeshPhysicalMaterial({color:c,...o}),S=(c,o)=>new T.MeshStandardMaterial({color:c,...o});
 this.paint=P(0xff5a1f,{metalness:.55,roughness:.34,clearcoat:1,clearcoatRoughness:.05});
 this.M={paint:patch(this.paint),paint2:patch(P(0x0c0d0f,{metalness:.3,roughness:.35,clearcoat:.8,clearcoatRoughness:.1})),glass:patch(P(0x0a0d10,{metalness:0,roughness:.03,transparent:true,opacity:.8,envMapIntensity:1.1})),dark:patch(S(0x0b0b0c,{roughness:.7})),trim:S(0x17181a,{roughness:.75}),seat:S(0x4a4d52,{roughness:.6}),metal:S(0x8a8d91,{metalness:.9,roughness:.3}),signallight:S(0x301004,{emissive:0xff6a10,emissiveIntensity:.5}),brakelight:S(0x200202,{emissive:0xff1408,emissiveIntensity:1.6}),headlight:S(0x99a0aa,{emissive:0xdfeaff,emissiveIntensity:1.7}),mirror:S(0xb9bdc2,{metalness:1,roughness:.05}),brake:S(0xff5a1f,{metalness:.2,roughness:.4}),disc:S(0x8d9094,{metalness:.95,roughness:.35}),metal2:S(0xb9bec4,{metalness:1,roughness:.22}),well:S(0x020202,{roughness:1,side:2}),tireside:patch(S(0x0d0d0e,{roughness:.85})),tiretread:patch(S(0x0a0a0b,{roughness:.95})),rim:patch(S(0x1a1b1e,{metalness:.85,roughness:.28})),rim2:patch(S(0xb4b8be,{metalness:.95,roughness:.2}))};
 const bin=Uint8Array.from(atob(CAR_GLB),c=>c.charCodeAt(0)).buffer;
 this.ready=new Promise((ok,no)=>new T.GLTFLoader().parse(bin,'',g=>{const c=g.scene;c.traverse(o=>{if(o.isMesh){o.material=this.M[o.material.name]||this.M.dark;o.frustumCulled=false}});
  const b=new T.Box3().setFromObject(c,true);this.box=b;c.position.y-=b.min.y;s.add(c);this.car=c;
  this.wh=Bodies.wheel(c,this.M);this.cars={};this.skins=[];c.userData={dist:1,h:1.15,zf:b.max.z,zr:b.min.z,w:2.1};this.reg('coupe',c);this.floor();ok()},no));
 const ro=this.ro=new ResizeObserver(()=>this.size());ro.observe(el);this.size();
 let px=null;const cv=r.domElement;cv.addEventListener('pointerdown',e=>{px=e.clientX;cv.setPointerCapture(e.pointerId)});cv.addEventListener('pointermove',e=>{if(px===null)return;this.drag-=(e.clientX-px)*.009;px=e.clientX;this.kick()});cv.addEventListener('pointerup',()=>px=null);cv.addEventListener('pointercancel',()=>px=null);
 this.cur={a:-.3,p:.3,d:8.4,y:.5,dirt:.35,gloss:0,bead:0};this.still=matchMedia('(prefers-reduced-motion:reduce)').matches;this.on=true;this.kick()}
reg(k,c){const T=THREE,hide=['trim','seat','metal'].map(n=>this.M[n]),m=c.clone();if(c.parent)c.parent.remove(c);m.scale.y*=-1;m.position.y*=-1;m.traverse(o=>{if(o.isMesh&&hide.includes(o.material))o.visible=false;o.frustumCulled=false});c.traverse(o=>{if(o.isMesh){o.renderOrder=3;o.frustumCulled=false}});const g=new T.Group();g.add(c,m);g.visible=false;g.userData=c.userData;this.s.add(g);return this.cars[k]=g}
need(k){if(this.cars[k])return this.cars[k];if(!Bodies.SPEC[k])return this.cars.coupe;const T=THREE;return this.reg(k,Bodies.build(k,this.wh,this.M,(s,m)=>{const p=new T.MeshPhysicalMaterial({metalness:.55,roughness:.34,clearcoat:1,clearcoatRoughness:.05,side:2});p.color=this.paint.color;this.skins.push(p);p.userData.maps=m;return patch(p,{...Object.fromEntries(Object.entries(m).map(([k,v])=>[k,{value:v}])),uZ:{value:new T.Vector4(s.zr-.35,s.zf-s.zr+.7,0,0)},uWh:{value:new T.Vector3(s.wf,s.wr,s.R)}})}))}
show(k){const g=this.need(k);g.userData.used=performance.now();
 /* phones have little graphics memory: keep only the two generated vehicles seen last */
 const gen=Object.entries(this.cars).filter(([n])=>n!=='coupe').sort((a,b)=>(b[1].userData.used||0)-(a[1].userData.used||0));for(const[n,c]of gen.slice(2)){this.s.remove(c);c.traverse(o=>{const u=o.material?.userData?.maps;if(u){Object.values(u).forEach(t=>t.dispose());this.skins=this.skins.filter(p=>p!==o.material);o.material.dispose()}if(o.isMesh)o.geometry.dispose()});delete this.cars[n]}
 for(const c of Object.values(this.cars))c.visible=c===g;this.kind=k;const u=g.userData;this.fitd=u.dist;this.fith=u.h;if(this.sh){this.sh.scale.set(u.w/2.1,(u.zf-u.zr)/4.36,1);this.sh.position.z=(u.zf+u.zr)/2}}
floor(){const T=THREE,c=document.createElement('canvas');c.width=c.height=512;const x=c.getContext('2d');let g=x.createRadialGradient(256,256,20,256,256,256);g.addColorStop(0,'rgba(34,37,42,.80)');g.addColorStop(.45,'rgba(20,22,25,.88)');g.addColorStop(1,'rgba(11,12,14,1)');x.fillStyle=g;x.fillRect(0,0,512,512);
 const f=new T.Mesh(new T.PlaneGeometry(24,24),new T.MeshBasicMaterial({map:new T.CanvasTexture(c),transparent:true,depthWrite:false}));f.rotation.x=-Math.PI/2;f.position.y=.001;f.renderOrder=-1;f.material.map.encoding=T.sRGBEncoding;
 const k=document.createElement('canvas');k.width=128;k.height=256;const y=k.getContext('2d');y.shadowColor='#000';y.shadowBlur=26;y.shadowOffsetX=400;y.fillRect(26-400,26,76,204);y.fillRect(26-400,26,76,204);const b=this.box,sh=new T.Mesh(new T.PlaneGeometry((b.max.x-b.min.x)*1.35,(b.max.z-b.min.z)*1.2),new T.MeshBasicMaterial({map:new T.CanvasTexture(k),transparent:true,opacity:.85,depthWrite:false}));sh.rotation.x=-Math.PI/2;sh.position.y=.004;
 /* mirrored car is drawn first, the translucent floor over it, then the real car */
 f.material.transparent=sh.material.transparent=true;f.renderOrder=1;sh.renderOrder=2;this.s.add(f,sh);this.sh=sh;this.show(this.want.body||'coupe');this.M.glass.depthWrite=false}
size(){const w=this.el.clientWidth,h=this.el.clientHeight;if(!w||!h)return;this.r.setPixelRatio(Math.min(devicePixelRatio||1,1.75));this.r.setSize(w,h,false);this.cam.aspect=w/h;this.cam.updateProjectionMatrix();this.kick()}
set(o){if(o.color&&o.color!==this.col){this.col=o.color;this.to=new THREE.Color(o.color).convertSRGBToLinear()}if(o.accent)this.M.brake.color.set(o.accent).convertSRGBToLinear();if(o.view&&o.view!==this.want.view)this.drag=0;if(o.body&&this.car&&o.body!==(this.swap?.to||this.kind)){if(this.still)this.show(o.body);else this.swap={t:0,to:o.body}}Object.assign(this.want,o);this.kick()}
wash(after){if(this.still||!this.car){Object.assign(this.want,after);this.kick();return}this.sw={t:0,after};this.kick()}
pause(v){this.on=!v;if(this.on)this.kick()}
kick(){this.live=90;if(!this.raf&&this.on!==false)this.raf=requestAnimationFrame(t=>this.tick(t))}
tick(t){this.raf=0;if(!this.on)return;const dt=Math.min(.05,(t-(this.last||t))/1000);this.last=t;const k=this.still?1:1-Math.exp(-dt*3.2),c=this.cur,w=this.want;
 if(this.sw){this.sw.t+=dt/2.6;U.uFoam.value=1;if(this.sw.t>=1){Object.assign(w,this.sw.after);c.dirt=w.dirt;this.sw=null;U.uFoam.value=0}}
 for(const n of['dirt','gloss','bead'])c[n]+=(w[n]-c[n])*k;U.uDirt.value=c.dirt;U.uGloss.value=c.gloss;U.uBead.value=c.bead;if(!this.sw)U.uSweep.value=-9;else U.uSweep.value=this.sw.t*6-3;
 if(this.swap){const w=this.swap;w.t+=dt/.62;if(w.t>=.42&&this.kind!==w.to){this.show(w.to)}this.r.toneMappingExposure=1.05*(w.t<.42?Math.max(0,1-w.t/.36):Math.min(1,(w.t-.46)/.5))**2*1;this.spin=(1-Math.min(1,w.t))**2*(w.t<.42?0:1.5);if(w.t>=1){this.swap=null;this.spin=0;this.r.toneMappingExposure=1.05}}
 const K=(this.fitd||1);this.fk=(this.fk||K)+(K-(this.fk||K))*k;if(this.to)this.paint.color.lerp(this.to,k);this.paint.roughness=.4-.16*c.gloss;this.paint.clearcoatRoughness=.12-.1*c.gloss;this.paint.envMapIntensity=.9+.45*c.gloss;for(const p of this.skins||[]){p.roughness=this.paint.roughness;p.clearcoatRoughness=this.paint.clearcoatRoughness;p.envMapIntensity=this.paint.envMapIntensity}
 const v=VIEW[w.view]||VIEW.front,asp=this.cam.aspect,fit=Math.max(.9,1.4/asp);c.a+=(v[0]-c.a)*k;c.p+=(v[1]-c.p)*k;c.d+=(v[2]*fit*this.fk-c.d)*k;c.y+=(v[3]*((this.fith||1.15)/1.15)**.9-c.y)*k;
 this.t+=dt;const a=c.a+this.drag+(this.spin||0)+(this.still?0:Math.sin(this.t*.28)*.1),cp=Math.cos(c.p);this.cam.position.set(Math.sin(a)*cp*c.d,c.y+Math.sin(c.p)*c.d,Math.cos(a)*cp*c.d);this.cam.lookAt(0,c.y+(this.lift||0),0);
 this.r.render(this.s,this.cam);if(this.still?--this.live>0:true)this.raf=requestAnimationFrame(t=>this.tick(t))}
}})();
