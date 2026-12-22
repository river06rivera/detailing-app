/* Shared helpers, and the two data stores: this browser (demo) or the server. */
const $=i=>document.getElementById(i),esc=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const usd=n=>(n<0?'-$':'$')+Math.abs(Math.round(n||0)).toLocaleString('en-US');
const fday=(k,o)=>Core.date(k).toLocaleDateString('en-US',o||{weekday:'short',month:'short',day:'numeric'});
const near=k=>{const d=Core.diff(Core.now(tz()).day,k);return d===0?'Today':d===1?'Tomorrow':fday(k)};
const API=!!self.API,tz=()=>(D?.shop||P?.shop)?.tz||'';
let D=null;  /* everything the shop owner can see */
let P=null;  /* what a customer can see: {shop,busy} */
const BODY={coupe:['M22 124Q16 100 36 90L70 84Q130 51 188 51Q236 52 284 86L356 94Q382 99 380 124L376 132H26Z','M108 84Q148 60 184 60V86H106ZM193 60Q230 62 264 86H193Z'],sedan:['M22 124Q18 98 34 92L88 84Q126 47 170 45H226Q262 47 298 83L356 91Q381 96 380 124L376 132H26Z','M108 83Q136 56 170 54H192V84H107ZM201 54H225Q252 56 280 84H201Z'],suv:['M26 124V72Q30 37 62 34H222Q252 36 288 76L354 84Q379 90 380 124L376 132H28Z','M46 76Q48 48 66 45H116V76ZM125 45H188V76H125ZM197 45H220Q242 47 268 76H197Z'],truck:['M18 124V84L166 82V46Q168 35 180 34H234Q258 35 286 77L356 84Q381 89 380 124L376 132H22Z','M180 76V49Q181 45 186 45H216V76ZM225 45H234Q248 46 268 76H225Z'],van:['M20 124V50Q24 24 52 22H232Q272 26 314 74L358 85Q381 91 380 124L376 132H24Z','M38 68Q40 38 56 34H112V68ZM121 34H188V68H121ZM197 34H230Q258 37 290 72L288 74H197Z']};
const hex=c=>/^#[0-9a-f]{6}$/i.test(c)?c:'#e9ebee',lum=c=>{const[r,g,b]=[1,3,5].map(i=>parseInt(hex(c).slice(i,i+2),16));return r*.299+g*.587+b*.114};
const lift=c=>lum(c)<52?'#6f7680':hex(c);
const mini=(v,c)=>{const b=BODY[v]||BODY.sedan;return`<svg class="mini" viewBox="12 15 376 152" aria-hidden="true" style="${c?`color:${lift(c)}`:''}"><path d="${b[0]}" fill="currentColor"/><path d="${b[1]}" fill="var(--cut,#15171a)"/>${[98,304].map(x=>`<circle cx="${x}" cy="131" r="30" fill="var(--cut,#15171a)"/><circle cx="${x}" cy="131" r="23" fill="currentColor"/><circle cx="${x}" cy="131" r="11" fill="var(--cut,#15171a)"/>`).join('')}</svg>`};
const PAINT=[['#e9ebee','White'],['#1b1d20','Black'],['#6f7680','Gray'],['#b3161f','Red'],['#123a8c','Blue'],['#30573c','Green'],['#ff5a1f','Orange'],['#e8b818','Yellow']];
const fill=(t,v)=>String(t||'').replace(/\{(\w+)\}/g,(m,k)=>v[k]??'');
let tt;const toast=m=>{$('toast').textContent=m;$('toast').classList.add('on');clearTimeout(tt);tt=setTimeout(()=>$('toast').classList.remove('on'),2600)};
const copy=async t=>{try{await navigator.clipboard.writeText(t);toast('Copied')}catch(e){toast('Copy did not work here')}};
const brand=s=>{const l=Core.img(s.media?.logo);$('brand').innerHTML=l?`<img src="${esc(l)}" alt="${esc(s.name)}">`:esc(s.name)};
function theme(c){const r=document.documentElement.style;r.setProperty('--ac',hex(c));r.setProperty('--on',lum(c)>120?'#0b0c0e':'#fff')}
/* photos are shrunk on the device before they are saved or sent */
const shrink=(f,max,q,type)=>new Promise((ok,no)=>{const u=URL.createObjectURL(f),i=new Image();i.onload=()=>{const m=max||(API?1100:620),k=Math.min(1,m/Math.max(i.width,i.height)),c=document.createElement('canvas');c.width=i.width*k;c.height=i.height*k;c.getContext('2d').drawImage(i,0,0,c.width,c.height);URL.revokeObjectURL(u);ok(c.toDataURL(type||'image/jpeg',q||(API?.76:.62)))};i.onerror=()=>no(Error('That photo could not be opened. Try a JPEG or PNG.'));i.src=u});

const call=async(m,u,b)=>{let r;try{r=await fetch('/api/'+u,{method:m,headers:b?{'Content-Type':'application/json'}:{},body:b?JSON.stringify(b):undefined})}catch(e){throw Error('No connection. Try again.')}const o=await r.json().catch(()=>({}));if(!r.ok){const e=Error(o.error||'Something went wrong.');e.code=r.status;throw e}return o};
const Remote={load:async()=>{D=await call('GET','state');Core.up(D.shop)},image:async d=>(await call('POST','image',{d})).src,saveShop:()=>call('PUT','shop',D.shop),put:(k,o)=>call('PUT',`item/${k}/${o.id}`,o),del:(k,id)=>call('DELETE',`item/${k}/${id}`,{}),
 open:async slug=>{P=await call('GET','p/'+slug);self.gads&&gads(P.shop.ads)},promo:c=>call('POST',`p/${P.shop.slug}/promo`,{code:c}),lead:l=>call('POST',`p/${P.shop.slug}/lead`,l),book:(q,c,photos,promo)=>call('POST',`p/${P.shop.slug}/book`,{q,c,photos,promo:promo?.code}),track:t=>call('GET','t/'+t),cancel:t=>call('POST',`t/${t}/cancel`,{})};
const KEY='foamline-v1';
const Local={async load(){if(!D){try{D=JSON.parse(localStorage.getItem(KEY))}catch(e){}if(!D?.shop)D=Core.demo();Core.up(D.shop)}},
 async image(d){return d},
 async save(){try{localStorage.setItem(KEY,JSON.stringify(D))}catch(e){toast('This browser is out of photo space. Remove a few pictures.')}},
 async saveShop(){await this.save()},async put(){await this.save()},async del(){await this.save()},
 async open(){await this.load();P={shop:Core.pub(D.shop),busy:Core.busyOf(D.jobs,D.blocks)}},
 async promo(c){const p=D.shop.promos.find(p=>p.on&&p.code.toUpperCase()===c.trim().toUpperCase());if(!p)throw Error('That code does not work.');return{code:p.code,pct:p.pct}},
 async lead(l){if(Core.digits(l.phone).length!==10)throw Error('Enter a 10-digit phone number.');D.leads.unshift({id:Core.uid(),created:Date.now(),name:l.name,phone:l.phone,q:{...l.q},total:Core.quote(D.shop,l.q).total,status:'open'});await this.save()},
 async book(q,c,ph,promo){const j=Core.book(D.shop,q,c,ph,promo,Core.busyOf(D.jobs,D.blocks));D.jobs.push(j);D.leads.forEach(l=>{if(l.status==='open'&&Core.digits(l.phone)===Core.digits(j.c.phone))l.status='won'});await this.save();return{token:j.token}},
 async track(t){const j=D.jobs.find(j=>j.token===t);if(!j)throw Error('We could not find that booking.');return Core.track(D.shop,j)},
 async cancel(t){const j=D.jobs.find(j=>j.token===t);if(!Core.canCancel(D.shop,j))throw Error('Call the shop to change this one.');j.status='cancelled';j.byCustomer=1;await this.save()}};
const Store=API?Remote:Local;
const link=p=>location.protocol.startsWith('http')&&API?location.origin+p:'https://your-domain.com'+p;
let studio=null;
const Car=o=>{studio?.set(o)};
const A={}; /* click actions, filled in by book.js and desk.js */
const cmp=(a,b)=>`<div class="cmp"><img src="${esc(b.d)}" alt="After"><img src="${esc(a.d)}" alt="Before" style="clip-path:inset(0 50% 0 0)"><b style="left:10px">Before</b><b style="right:10px">After</b><input type="range" min="0" max="100" value="50" data-cmp aria-label="Slide between before and after"></div>`;
