/* Boot, events, and which side to show. */
let side='cust';
const keep=()=>{};
function showSide(v){side=v;$('cust').hidden=v!=='cust';$('desk').hidden=v!=='desk';$('studio').style.display=v==='desk'?'none':'';if(v==='desk')$('hero').classList.remove('on');$('v-cust').setAttribute('aria-pressed',v==='cust');$('v-desk').setAttribute('aria-pressed',v==='desk');studio?.pause(v==='desk')}
Object.assign(A,{async view(v){sheet(null);if(API&&v==='cust'){location.href='/b/'+D.shop.slug;return}if(v==='cust'){await Store.open();if(T)T=await Store.track(T.job.token).catch(()=>null);showSide(v);drawCust(1)}else{await Store.load();showSide(v);V.tab='today';drawDesk(1)}},
 async auth(v){const g=i=>$(i)?.value||'';try{await call('POST',v,{email:g('a-e'),password:g('a-p'),name:g('a-n'),phone:g('a-t'),tz:Intl.DateTimeFormat().resolvedOptions().timeZone});await Store.load();history.replaceState(0,'','/');showSide('desk');if(v==='signup'){V.tab='shop';V.stab='menu';if(!D.approved)setTimeout(()=>toast('Set up your shop. Your link turns on once you are approved.'),400)}drawDesk(1)}catch(e){$('err').textContent=e.message}},amode(v){authUI(v)}});
function authUI(m='login'){const s=m==='signup';showSide('cust');theme('#ff5a1f');$('brand').textContent='Foamline';$('bar').hidden=true;Car({view:'hero',color:'#ff5a1f',dirt:0,gloss:1,bead:0});$('panel').innerHTML=`<h1 tabindex="-1" id="h">${s?'Open your shop':'Welcome back'}</h1><p>${s?'Your prices, your link, booked by tonight.':'Log in to run your day.'}</p><form class="auth" style="margin:0" id="af" data-m="${m}">${s?'<label for="a-n">Shop name<input id="a-n" autocomplete="organization" required></label><label for="a-t">Phone<input id="a-t" type="tel" autocomplete="tel"></label>':''}<label for="a-e">Email<input id="a-e" type="email" autocomplete="username" required></label><label for="a-p">Password<input id="a-p" type="password" autocomplete="${s?'new-password':'current-password'}" ${s?'minlength="10"':''} required></label><div class="err" id="err" role="alert"></div><button class="btn k w" style="min-height:54px">${s?'Create shop':'Log in'}</button><button type="button" class="btn q" data-a="amode" data-v="${s?'login':'signup'}">${s?'I already have an account':'Create a shop account'}</button></form>`}
document.addEventListener('submit',e=>{e.preventDefault();if(e.target.id==='af')A.auth(e.target.dataset.m)});
document.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(!b||b.disabled)return;if(V.sure&&b.dataset.a!=='wipe')V.sure=0;Promise.resolve(A[b.dataset.a](b.dataset.v,b)).catch(x=>toast(x.message))});
let cz;
document.addEventListener('input',e=>{const t=e.target,d=t.dataset,on=t.type==='checkbox';
 if('cmp'in d)t.parentNode.children[1].style.clipPath=`inset(0 ${100-t.value}% 0 0)`;
 else if(d.c)B.c[d.c]=on?t.checked:t.value;else if(t.id==='agree')B.agree=t.checked;else if(t.id==='ln')B.c.name=t.value;else if(t.id==='lp')B.c.phone=t.value;
 else if(t.id==='zip'){B.q.zip=t.value.replace(/\D/g,'');if(B.q.zip.length===5||B.zl===5)drawCust();B.zl=B.q.zip.length}
 else if('find'in d){V.find=t.value;$('clist').innerHTML=clist(clients())}
 else if(d.b){const p=d.b.split('.'),k=p.pop(),o=p.reduce((a,x)=>a[x],D.shop);o[k]=on?t.checked:(t.type==='number'||'num'in d)?Math.max(0,+t.value||0):t.value;if(d.b==='color')theme(t.value);if(d.b==='name')brand(D.shop);saveShop()}
 else if(d.ck){D.shop.checks[d.ck]=t.value.split('\n').map(x=>x.trim()).filter(Boolean);saveShop()}
 else if(d.j){const j=J();j[d.j]=on?t.checked:Math.max(0,+t.value||0);if(d.j==='total')$('jt').textContent=usd(j.total);clearTimeout(cz);cz=setTimeout(()=>{put('jobs',j);drawDesk()},400)}
 else if(d.chk){const j=J();j.checks[+d.chk].d=t.checked?1:0;put('jobs',j);sheet(Sh,0)}
 else if(d.note!==undefined){D.notes[d.note]=t.value;clearTimeout(cz);const id=d.note;if(/^\w+$/.test(id))cz=setTimeout(()=>put('notes',{id,t:D.notes[id]}),500)}
 else if(d.n){const f=Sh.f;f[d.n]=d.n==='start'?+t.value:t.value;if(t.tagName==='SELECT'||d.n==='day'||(d.n==='zip'&&t.value.length===5)){fixf(f);sheet(Sh,0)}}
 else if(t.id==='mt'&&$('smsgo'))$('smsgo').href='sms:+1'+Core.digits(Sh.o.phone)+'?&body='+encodeURIComponent(t.value)});
document.addEventListener('change',async e=>{const t=e.target;if(t.id==='promo'){const v=t.value.trim();if(v||B.promo)A.promo(v);return}if(t.dataset.img&&t.files[0]){const p=t.dataset.img.split('.'),k=p.pop(),logo=k==='logo',big=k==='banner';try{const src=await Store.image(await shrink(t.files[0],logo?420:big?(API?1800:1200):API?1200:760,logo?undefined:API?.78:.68,logo?'image/png':'image/jpeg'));p.reduce((a,x)=>a[x],D.shop)[k]=src;saveShop();drawDesk();toast('Picture added')}catch(x){toast(x.message)}return}if(!t.dataset.up)return;const k=t.dataset.up,j=k==='cust'?null:J(),n=k==='cust'?4-B.photos.length:6;try{for(const f of[...t.files].slice(0,n)){const d=await shrink(f);if(j)j.photos.push({k,d});else B.photos.push(d)}}catch(x){toast(x.message)}if(j){await put('jobs',j);sheet(Sh,0)}else drawCust()});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&Sh)A.close();if(e.key==='Enter'&&e.target.matches('#zip,#promo'))e.target.blur();if(e.key==='Tab'&&Sh){const f=[...$('sheet').querySelectorAll('button:not(:disabled),a[href],input,select,textarea')],a=document.activeElement;if(e.shiftKey&&(a===f[0]||a===$('sh'))){e.preventDefault();f.at(-1).focus()}else if(!e.shiftKey&&a===f.at(-1)){e.preventDefault();f[0].focus()}}});
setInterval(()=>{const el=$('tmr');if(el&&Sh?.k==='job'){const j=J();if(j?.since)el.textContent=hms(worked(j))}},1000);
document.addEventListener('visibilitychange',()=>studio?.pause(document.hidden||side==='desk'));
if(API)setInterval(async()=>{if(document.hidden||Sh||V.tab==='shop')return;try{if(T&&side==='cust'){T=await Store.track(T.job.token);drawCust()}else if(D&&side==='desk'&&!document.activeElement?.matches('input,textarea,select')){await Store.load();drawDesk()}}catch(e){}},25000);
addEventListener('popstate',()=>location.reload());
async function boot(saved){document.body.classList.toggle('api',API);$('sw').hidden=API;
 const[,r,id]=location.pathname.split('/');
 try{if(API&&(!r||r==='login'||r==='signup')){try{await Store.load();if(r)history.replaceState(0,'','/');showSide('desk');drawDesk(1)}catch(e){if(e.code!==401)toast(e.message);authUI(r==='signup'?'signup':'login')}}
  else if(API&&r==='t'){T=await Store.track(id);P={shop:T.shop,busy:[]};showSide('cust');drawCust(1)}
  else if(API){await Store.open(id);showSide('cust');drawCust(1);const pc=new URLSearchParams(location.search).get('code');if(pc&&P.shop.hasPromo){try{B.promo=await Store.promo(pc);drawCust();toast(`${B.promo.pct}% off is on your quote`)}catch(e){}}}
  else{await Store.load();await Store.open();if(saved?.B){B=saved.B;V=saved.V;T=saved.t?await Store.track(saved.t).catch(()=>null):null}showSide(saved?.side||'cust');side==='desk'?drawDesk():drawCust()}
 }catch(e){$('panel').innerHTML=`<h1>${esc(e.message)}</h1><p>Check the link, or ask the shop for a new one.</p>`;P=P||{shop:Core.shop(),busy:[]}}
 /* the page is usable before the car arrives; without WebGL it simply stays dark */
 setTimeout(()=>{try{studio=new Studio($('studio'));studio.pause(side==='desk');studio.ready.then(()=>{$('studio').classList.add('up');if(P&&side==='cust'&&$('tot')||T)carSync();else if(API&&!D)Car({view:'hero',color:'#ff5a1f',dirt:0,gloss:1})}).catch(()=>{})}catch(e){studio=null}},30)}
self.claude?.hot?.snapshot?.(()=>({B,V,side,t:T?.job?.token}));
if(self.claude?.hot?.ready)self.claude.hot.ready(boot);else boot(self.claude?.hot?.data);
