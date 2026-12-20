{
const root=document.documentElement,CV=window.CV||{};
const cvs=[...document.querySelectorAll('.cv')];
function setLang(l){
 root.classList.toggle('fr',l==='fr');root.lang=l;
 document.getElementById('l-en').setAttribute('aria-pressed',String(l==='en'));
 document.getElementById('l-fr').setAttribute('aria-pressed',String(l==='fr'));
 document.querySelectorAll('img[data-alt-fr]').forEach(i=>{i.alt=l==='fr'?i.dataset.altFr:(i.dataset.altEn||i.alt)});
 const u=CV[l]||CV.en||CV.fr||'';cvs.forEach(a=>{a.hidden=!u;if(u){a.href=u;if(!/^https?:/.test(u))a.removeAttribute('target')}});
 try{localStorage.setItem('lang',l)}catch(e){}
}
document.querySelectorAll('img[alt]').forEach(i=>{if(!i.dataset.altEn)i.dataset.altEn=i.alt});
document.getElementById('l-en').addEventListener('click',()=>setLang('en'));
document.getElementById('l-fr').addEventListener('click',()=>setLang('fr'));
let s='en';try{s=localStorage.getItem('lang')||((navigator.language||'').startsWith('fr')?'fr':'en')}catch(e){}
setLang(s==='fr'?'fr':'en');
}
