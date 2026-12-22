/* Pricing, scheduling and booking rules. The browser and the server run this same file. */
(function(root){
const pad=n=>String(n).padStart(2,'0');
const key=d=>d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate());
const date=k=>{const[a,b,c]=k.split('-').map(Number);return new Date(a,b-1,c)};
const addDays=(k,n)=>{const d=date(k);d.setDate(d.getDate()+n);return key(d)};
const diff=(a,b)=>Math.round((date(b)-date(a))/864e5);
const clock=m=>{const h=Math.floor(m/60),x=m%60;return(h%12||12)+(x?':'+pad(x):'')+(h%24<12?' am':' pm')};
const dur=m=>{const h=Math.floor(m/60),x=Math.round(m%60);return(h?h+' hr':'')+(h&&x?' ':'')+(x||!h?x+' min':'')};
function now(tz){let p;try{p=Object.fromEntries(new Intl.DateTimeFormat('en-US',{timeZone:tz||undefined,year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit',hourCycle:'h23'}).formatToParts(new Date()).map(x=>[x.type,x.value]))}catch(e){return now()}return{day:`${p.year}-${p.month}-${p.day}`,min:+p.hour*60+ +p.minute}}
const uid=()=>{const a=new Uint8Array(12);(root.crypto||globalThis.crypto).getRandomValues(a);return[...a].map(x=>x.toString(36).padStart(2,'0')).join('').slice(0,20)};
const it=(id,name,price,min,desc,x)=>({id,name,price,min,desc:desc||'',on:true,...x});
const shop=()=>({media:media(),name:'Northside Detail',slug:'northside',phone:'(555) 014-2277',tag:'Mobile detailing. We bring the water and power.',color:'#ff5a1f',tz:'',
 days:[1,2,3,4,5,6],open:540,close:1140,buffer:30,lead:3,crew:1,mobile:true,goal:1800,review:'',auto:false,ads:'',
 deposit:20,payLink:'',policy:'Free to cancel or move up to 24 hours before. After that the deposit is kept.',
 zones:[{id:'z1',name:'Home area',zips:'22601, 22602, 22603',fee:0},{id:'z2',name:'Nearby',zips:'22655, 22630, 22657',fee:20}],outside:40,outsideOn:true,
 promos:[{id:'p1',code:'FIRST10',pct:10,on:true}],
 plans:[{id:'w2',name:'Every 2 weeks',weeks:2,off:20,on:true},{id:'w4',name:'Every 4 weeks',weeks:4,off:15,on:true},{id:'w8',name:'Every 8 weeks',weeks:8,off:10,on:true}],
 pkg:[it('full','Full detail',230,180,'Hand wash, decon, wax, wheels and the full interior',{i:1,o:1,pick:1}),it('ext','Exterior only',110,90,'Hand wash, bug and tar removal, wheels, wax, glass',{o:1}),it('int','Interior only',150,120,'Vacuum, steam, plastics, leather, mats, glass',{i:1})],
 veh:[it('coupe','Coupe',0,0),it('sedan','Sedan',10,0),it('suv','SUV',35,30),it('truck','Truck',40,30),it('van','3-row or van',55,45)],
 cond:[it('c0','Pretty clean',0,0,'A few crumbs and some dust'),it('c1','Lived in',30,20,'Visible dirt in carpet and crevices'),it('c2','Rough',70,45,'Ground-in dirt, spills, heavy buildup'),it('c3','Disaster',130,90,'Has not been cleaned in years')],
 ext:[it('x2','Pet hair',60,30,'',{g:'i'}),it('x1','Seat shampoo',70,40,'',{g:'i'}),it('x4','Stain removal',50,25,'',{g:'i'}),it('x3','Odor treatment',40,20,'',{g:'i'}),it('x5','Sand',30,20,'',{g:'i'}),it('x6','Clay bar and iron removal',60,35,'',{g:'o'}),it('x9','One-step polish',180,120,'',{g:'o'}),it('x8','Headlight restoration',80,40,'',{g:'o'}),it('x7','Glass water repellent',45,15,'',{g:'o'}),it('x10','Engine bay',50,25,'',{g:'o'})],
 cer:[it('k1','1-year ceramic',399,240,'Single layer. Gloss and water beading'),it('k3','3-year ceramic',849,420,'Two layers. Stronger chemical and UV resistance',{pick:1}),it('k7','7-year ceramic',1399,540,'Multi-layer, with paint correction first')],
 checks:{i:['Vacuum seats and carpet','Steam vents and crevices','Clean plastics and leather','Mats','Interior glass','Condition surfaces'],o:['Rinse and foam','Hand wash','Wheels and tires','Decon','Dry','Wax or sealant','Exterior glass'],c:['Panel wipe','Polish','Apply coating','Level and check under light','Cure']},
 msgs:{confirm:'Hi {name}, you are booked with {shop}. {day} at {time}. Track it here: {link}',onway:'Hi {name}, this is {shop}. On my way to your {car}. See you soon.',done:'Hi {name}, your {car} is done. Total is {total}. Photos and receipt: {link}',review:'Thanks again {name}. If you are happy with your {car}, a quick review helps a small shop a lot: {review}',rebook:'Hi {name}, it has been a while since we did your {car}. Want me to save you a spot this week?',lead:'Hi {name}, this is {shop}. Saw you priced a detail at {total}. Any questions, or want me to hold a time?',late:'Hi {name}, running about 20 minutes behind. Sorry about that. Still coming.'}});
/* pictures and banners a shop adds itself */
const media=()=>({logo:'',hero:'car',banner:'',title:'',notice:{on:false,text:'',code:''},galleryTitle:'Recent work',gallery:[],about:'',face:''});
const imgOk=r=>typeof r==='string'&&(/^\/img\/\w{6,40}$/.test(r)||/^sample-[\w-]+\.jpg$/.test(r)||/^data:image\/(jpeg|png);base64,[A-Za-z0-9+/=]+$/.test(r));
const img=r=>imgOk(r)?r:'';
const up=s=>{s.media={...media(),...(s.media||{})};s.media.notice={...media().notice,...(s.media.notice||{})};if(s.veh&&!s.veh.some(v=>v.id==='truck')){const i=s.veh.findIndex(v=>v.id==='suv'),o=s.veh[i]||{price:35,min:30};if(o.name==='SUV or truck')o.name='SUV';s.veh.splice(i+1,0,{id:'truck',name:'Truck',price:o.price,min:o.min,desc:'',on:true})}return s};
const cleanMedia=m=>{const d=media();m=m&&typeof m==='object'?m:{};return{logo:img(m.logo),hero:m.hero==='photo'?'photo':'car',banner:img(m.banner),title:cut(m.title,80),notice:{on:!!m.notice?.on,text:cut(m.notice?.text,140),code:cut(m.notice?.code,30)},galleryTitle:cut(m.galleryTitle??d.galleryTitle,60),gallery:(Array.isArray(m.gallery)?m.gallery:[]).slice(0,24).map(g=>({id:cut(g?.id,30),k:g?.k==='ba'?'ba':'one',a:img(g?.a),b:img(g?.b),cap:cut(g?.cap,120)})),about:cut(m.about,600),face:img(m.face)}};
const LISTS=['pkg','veh','cond','ext','cer'];
const get=(s,l,id)=>(s[l]||[]).find(x=>x.id===id&&x.on);
function flags(s,q){const p=q.svc!=='cer'&&get(s,'pkg',q.pkg);return{i:!!(p&&p.i),o:q.svc==='cer'||q.svc==='both'||!!(p&&p.o)}}
const extras=(s,q)=>{const f=flags(s,q);return s.ext.filter(x=>x.on&&f[x.g])};
function zone(s,zip){if(!s.mobile||!zip)return{fee:0};const z=s.zones.find(z=>(z.zips||'').split(/[\s,]+/).includes(String(zip)));return z?{fee:+z.fee||0,name:z.name}:s.outsideOn?{fee:+s.outside||0,name:'Outside area'}:{fee:0,no:true}}
function quote(s,q,promo){const L=[],add=(k,x)=>x&&L.push({s:k,id:x.id,n:x.name,p:+x.price||0,m:+x.min||0});const f=flags(s,q);
 if(q.svc!=='cer')add('pkg',get(s,'pkg',q.pkg));add('veh',get(s,'veh',q.veh));if(f.i)add('cond',get(s,'cond',q.cond));
 extras(s,q).filter(x=>(q.ex||[]).includes(x.id)).forEach(x=>add('ext',x));if(q.svc==='cer'||q.svc==='both')add('cer',get(s,'cer',q.cer));
 const sub=L.reduce((a,l)=>a+l.p,0),mins=L.reduce((a,l)=>a+l.m,0),plan=q.svc==='det'&&(s.plans||[]).find(p=>p.id===q.plan&&p.on),O=[];
 if(plan)O.push({n:plan.name+' plan',p:-Math.round(sub*plan.off/100)});if(promo&&+promo.pct>0)O.push({n:'Code '+promo.code,p:-Math.round(sub*Math.min(100,+promo.pct)/100)});
 const z=zone(s,q.zip);if(z.fee)O.push({n:'Travel',p:z.fee});const total=Math.max(0,sub+O.reduce((a,l)=>a+l.p,0));
 return{lines:L,adj:O,sub,total,mins,deposit:Math.round(total*(+s.deposit||0)/100),zone:z}}
const steps=(s,q)=>{const a=['svc'];if(q.svc!=='cer')a.push('pkg');a.push('veh');if(flags(s,q).i)a.push('cond');if(extras(s,q).length)a.push('ext');if(q.svc&&q.svc!=='det')a.push('cer');return[...a,'quote','time','you']};
const complete=(s,q)=>['det','cer','both'].includes(q.svc)&&(q.svc==='cer'||!!get(s,'pkg',q.pkg))&&!!get(s,'veh',q.veh)&&(!flags(s,q).i||!!get(s,'cond',q.cond))&&(q.svc==='det'||!!get(s,'cer',q.cer));
const span=(s,m)=>Math.min(Math.max(30,m),s.close-s.open);
/* busy: [{day,start,end,all}] */
function free(s,busy,day,start,mins,skip){const e=start+span(s,mins),n=now(s.tz);if(!s.days.includes(date(day).getDay())||start<s.open||e>s.close)return false;
 if(diff(n.day,day)*1440+start<n.min+(+s.lead||0)*60)return false;const b=+s.buffer||0,hit=busy.filter(x=>x.day===day&&x.id!==skip&&start<x.end+(x.all?0:b)&&e+(x.all?0:b)>x.start);
 if(hit.some(x=>x.all))return false;return hit.length<(+s.crew||1)}
function slots(s,busy,day,mins){const a=[];for(let t=s.open;t+span(s,mins)<=s.close;t+=30)if(free(s,busy,day,t,mins))a.push(t);return a}
const busyOf=(jobs,blocks,open)=>[...jobs.filter(j=>j.status!=='cancelled'&&(!open||j.status!=='done')).map(j=>({id:j.id,day:j.day,start:j.start,end:j.start+j.mins})),...blocks.map(b=>({day:b.day,start:b.start,end:b.end,all:1}))];
const digits=p=>String(p||'').replace(/\D/g,'').replace(/^1(?=\d{10}$)/,'');
const cut=(v,n)=>String(v??'').trim().slice(0,n);
const photoOk=d=>typeof d==='string'&&d.length<700000&&/^data:image\/jpeg;base64,[A-Za-z0-9+/=]+$/.test(d);
const person=(s,c)=>{const o={name:cut(c.name,80),phone:cut(c.phone,30),email:cut(c.email,120),car:cut(c.car,80),addr:cut(c.addr,160),zip:cut(c.zip,10),note:cut(c.note,800),water:!!c.water,power:!!c.power};
 if(!o.name)throw Error('Enter your name.');if(digits(o.phone).length!==10)throw Error('Enter a 10-digit phone number.');if(!o.car)throw Error('Enter your year, make and model.');if(s.mobile&&!o.addr)throw Error('Enter the address where the car will be.');return o};
const checks=(s,q)=>{const f=flags(s,q),c=s.checks||{};return[...(f.i?c.i||[]:[]),...(f.o?c.o||[]:[]),...(q.svc!=='det'?c.c||[]:[])].map(t=>({t,d:0}))};
function book(s,q,c,photos,promo,busy){if(!complete(s,q))throw Error('Finish the quote first.');const z=zone(s,q.zip);if(s.mobile&&!/^\d{5}$/.test(q.zip||''))throw Error('Enter a 5-digit ZIP code.');if(z.no)throw Error('That ZIP is outside the service area.');
 const p=person(s,{...c,zip:q.zip}),r=quote(s,q,promo);if(!/^\d{4}-\d\d-\d\d$/.test(q.day||'')||!Number.isInteger(q.start)||diff(now(s.tz).day,q.day)>120||!slots(s,busy,q.day,r.mins).includes(q.start))throw Error('That time was just taken. Pick another one.');
 return{id:uid(),token:uid(),created:Date.now(),status:s.auto?'confirmed':'new',day:q.day,start:q.start,mins:span(s,r.mins),c:p,q:{svc:q.svc,pkg:q.pkg,veh:q.veh,cond:q.cond,ex:(q.ex||[]).slice(0,40),cer:q.cer,plan:q.plan,paint:/^#[0-9a-f]{6}$/i.test(q.paint)?q.paint:'#e9ebee'},lines:r.lines,adj:r.adj,total:r.total,est:r.total,deposit:r.deposit,depPaid:false,plan:r.adj.some(a=>/ plan$/.test(a.n))?q.plan:null,photos:(photos||[]).filter(photoOk).slice(0,4).map(d=>({k:'customer',d})),checks:checks(s,q),worked:0,since:0,cost:Math.round(r.sub*.07),paid:null}}
const pub=s=>{const{msgs,goal,promos,checks,...r}=up(s);return{...r,hasPromo:(promos||[]).some(p=>p.on)}};
const track=(s,j)=>({shop:pub(s),job:{token:j.token,status:j.status,day:j.day,start:j.start,mins:j.mins,car:j.c.car,name:j.c.name.split(' ')[0],lines:j.lines,adj:j.adj,total:j.total,deposit:j.deposit,depPaid:j.depPaid,paint:j.q.paint,veh:j.q.veh,paid:!!j.paid,tip:j.paid?.tip||0,photos:j.photos.filter(p=>p.k!=='customer'),done:j.checks.filter(c=>c.d).length,of:j.checks.length}});
const canCancel=(s,j)=>['new','confirmed'].includes(j.status);

/* Four months of made-up history so the demo opens mid-business. */
function demo(){const s=shop();s.review='https://example.com/review';s.media.notice={on:true,text:'First detail? Take 10% off.',code:'FIRST10'};s.media.gallery=[['suv','Back from a muddy weekend'],['coupe','Wash and 3-year ceramic'],['sedan','Full detail before a sale']].map(([k,c],i)=>({id:'g'+i,k:'ba',a:`sample-${k}-a.jpg`,b:`sample-${k}-b.jpg`,cap:c}));let r=41;const R=()=>(r=r*16807%2147483647)/2147483647,pick=a=>a[Math.floor(R()*a.length)],T=now().day;
 const P=[['Dana Whitlock','2021 Honda Accord','sedan','#1b1d20'],['Marcus Bell','2023 Ford F-150','truck','#7d1420'],['Priya Raman','2019 Toyota Sienna','van','#e9ebee'],['Owen Castillo','2022 BMW M4','coupe','#123a8c'],['Leah Sutton','2020 Subaru Outback','suv','#30573c'],['Grant Meyers','2018 Chevy Tahoe','van','#1b1d20'],['Tessa Nguyen','2024 Tesla Model Y','suv','#e9ebee'],['Andre Wallace','2017 Dodge Charger','sedan','#ff5a1f'],['Hannah Brooks','2021 Jeep Wrangler','suv','#6f7680'],['Luis Ortega','2020 GMC Sierra','truck','#1b1d20'],['Nora Finch','2022 Mazda CX-5','suv','#7d1420'],['Caleb Royce','2016 Porsche 911','coupe','#6f7680']].map((p,i)=>({name:p[0],car:p[1],veh:p[2],paint:p[3],phone:`(555) 01${i%10}-${4100+i*317}`,addr:`${12+i*37} ${['Orchard Ln','Mill Rd','Larkspur Ct','Cedar St','Valley Pike','Fox Dr'][i%6]}`}));
 const jobs=[],mk=(p,day,start,status,o)=>{const q={svc:'det',pkg:pick(['full','full','ext','int']),veh:p.veh,paint:p.paint,cond:pick(['c0','c1','c1','c2']),ex:['x2','x1','x4','x6','x7','x8'].filter(()=>R()<.2),zip:'22601',...o};const v=quote(s,q);
  const j={id:uid(),token:uid(),created:Date.now()-864e5*3,status,day,start,mins:span(s,v.mins),c:{name:p.name,phone:p.phone,email:'',car:p.car,addr:p.addr,zip:q.zip,note:o?.note||'',water:R()<.6,power:R()<.7},q,lines:v.lines,adj:v.adj,total:v.total,est:v.total,deposit:v.deposit,depPaid:R()<.8,plan:q.plan||null,photos:[],checks:checks(s,q),worked:0,since:0,cost:Math.round(v.sub*(.05+R()*.05)),paid:null,sample:1};
  if(status==='done'){j.worked=Math.round(j.mins*(.85+R()*.35))*6e4;j.checks.forEach(c=>c.d=1);j.paid={m:pick(['Card','Cash','Venmo','Zelle']),amt:j.total,tip:R()<.55?pick([10,15,20,25,40]):0,at:day}}jobs.push(j);return j};
 for(let i=118;i>0;i--){const day=addDays(T,-i);if(!s.days.includes(date(day).getDay()))continue;const n=R()<.3+(118-i)/420?1:0;if(n){const p=pick(P),c=R();mk(p,day,540,'done',c<.07?{svc:'both',pkg:'ext',cer:pick(['k1','k3'])}:{});if(R()<.3)mk(pick(P),day,900,'done',{pkg:'ext',ex:[]})}}
 const D=[];for(let i=0;D.length<5;i++){const d=addDays(T,i);if(s.days.includes(date(d).getDay()))D.push(d)}
 mk(P[0],D[0],540,'confirmed',{pkg:'full',cond:'c1',ex:['x2'],note:'Golden retriever. Hair is everywhere in the back.'});mk(P[3],D[0],900,'confirmed',{pkg:'ext',ex:['x7'],plan:'w2'});mk(P[1],D[1],540,'new',{svc:'both',pkg:'ext',cer:'k3',ex:[]});mk(P[2],D[2],600,'new',{pkg:'int',cond:'c2',ex:['x1','x5'],note:'Two car seats. I can take them out.'});mk(P[6],D[3],540,'confirmed',{pkg:'full',cond:'c0',ex:[],plan:'w4'});
 const L=(i,h,q)=>{const v=quote(s,q);return{id:uid(),created:Date.now()-h*36e5,name:P[i].name.split(' ')[0],phone:P[i].phone,q,total:v.total,status:'open',sample:1}};
 const leads=[L(7,5,{svc:'both',pkg:'full',veh:'sedan',cond:'c1',ex:[],cer:'k1',zip:'22601'}),L(10,27,{svc:'det',pkg:'full',veh:'suv',cond:'c2',ex:['x2'],zip:'22655'}),L(4,50,{svc:'det',pkg:'int',veh:'suv',cond:'c1',ex:[],zip:'22603'})];
 const expenses=[];for(let m=0;m<4;m++)for(const[c,a,n]of[['Chemicals',70+R()*60,'Soap, APC, iron remover'],['Fuel',90+R()*50,''],['Towels and pads',25+R()*40,''],['Insurance',88,'']])expenses.push({id:uid(),day:addDays(T,-m*30-Math.floor(R()*9)),cat:c,amt:Math.round(a),note:n,sample:1});
 return{shop:s,jobs,leads,expenses,blocks:[{id:uid(),day:D[4],start:540,end:780,note:'Dentist',sample:1}],notes:{}}}
const Core={media,imgOk,img,up,cleanMedia,key,date,addDays,diff,clock,dur,now,uid,shop,LISTS,get,flags,extras,zone,quote,steps,complete,span,free,slots,busyOf,digits,cut,photoOk,book,pub,track,canCancel,checks,demo};
if(typeof module!=='undefined'&&module.exports)module.exports=Core;else root.Core=Core;
})(typeof self!=='undefined'?self:globalThis);
