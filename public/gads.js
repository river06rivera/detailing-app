/* Google Ads booking tracking. Loads only when the shop pasted its code in Setup, Brand and link. */
(()=>{let on='';
const ok=t=>/^AW-\d{6,15}\/[\w-]{4,40}$/.test(t||'');
self.gads=t=>{if(!ok(t)||on||!self.API)return;on=t;const id=t.split('/')[0];
 self.dataLayer=self.dataLayer||[];self.gtag=function(){dataLayer.push(arguments)};gtag('js',new Date());gtag('config',id);
 const s=document.createElement('script');s.async=true;s.src='https://www.googletagmanager.com/gtag/js?id='+encodeURIComponent(id);document.head.appendChild(s)};
self.gadsBooked=(t,value,token)=>{if(!ok(t)||!self.API)return;self.gads(t);
 try{gtag('event','conversion',{send_to:t,value:+value||0,currency:'USD',transaction_id:String(token||'')})}catch(e){}};
})();
