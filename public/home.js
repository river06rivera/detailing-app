/* Homepage: the hero vehicle the visitor can change, dirty and wash. */
{const $=i=>document.getElementById(i),VE=[['coupe','Coupe'],['sedan','Sedan'],['suv','SUV'],['truck','Truck'],['van','Van']],PA=[['#ff5a1f','Orange'],['#b3161f','Red'],['#123a8c','Blue'],['#e9ebee','White'],['#1b1d20','Black']];
let v='suv',p='#b3161f',d=.82,st=null,busy=0;
const draw=()=>{$('veh').innerHTML=VE.map(x=>`<button data-v="${x[0]}" id="hv-${x[0]}" aria-pressed="${x[0]===v}">${x[1]}</button>`).join('');$('paint').innerHTML=PA.map(x=>`<button data-p="${x[0]}" id="hp-${x[1]}" style="background:${x[0]}" aria-label="${x[1]}" aria-pressed="${x[0]===p}"></button>`).join('');$('dirty').disabled=d>=1.2;$('dirty').style.opacity=d>=1.2?.45:1};
const sync=()=>st?.set({body:v,color:p,dirt:d,gloss:d?.2:1,bead:0,view:'front',accent:'#ff5a1f'});
const go=f=>{const a=document.activeElement?.id;f();draw();if(a)$(a)?.focus()};
$('veh').onclick=e=>{const b=e.target.closest('button');if(b)go(()=>{v=b.dataset.v;sync()})};
$('paint').onclick=e=>{const b=e.target.closest('button');if(b)go(()=>{p=b.dataset.p;sync()})};
$('dirty').onclick=()=>go(()=>{d=d<.5?.55:d<.8?.85:1.2;if(st)st.sw=null;sync()});
$('wash').onclick=()=>go(()=>{d=0;st?.wash({dirt:0,gloss:1})});
draw();
setTimeout(()=>{try{st=new Studio($('car'));st.lift=innerWidth<1000?.1:0;sync();st.ready.then(()=>{$('car').classList.add('up');st.show(v)}).catch(()=>{});let vis=true;const set=()=>st.pause(!vis||document.hidden);new IntersectionObserver(e=>{vis=e[0].isIntersecting;set()}).observe($('car'));document.addEventListener('visibilitychange',set)}catch(e){}},30)}
