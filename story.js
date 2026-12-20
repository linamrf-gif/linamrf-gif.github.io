{
const R=matchMedia('(prefers-reduced-motion: reduce)').matches,root=document.documentElement;
/* dialogs */
document.querySelectorAll('.open').forEach(b=>b.addEventListener('click',()=>document.getElementById(b.dataset.d).showModal()));
document.querySelectorAll('dialog').forEach(d=>{d.querySelector('.x').addEventListener('click',()=>d.close());d.addEventListener('click',e=>{if(e.target===d)d.close()})});
if(!R){
 root.classList.add('js');
 /* reveals */
 const sel='#chapter-good h2,.big li,.chips li,#exp h2,.exp article,#other h2,.other article,.beyond li,.end .huge,.end .sub,.end .cta';
 const g=new Map();
 document.querySelectorAll(sel).forEach(el=>{el.classList.add('rv');const p=el.parentElement,n=g.get(p)||0;g.set(p,n+1);el.style.setProperty('--d',Math.min(n,6)*.08+'s')});
 const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in-view');io.unobserve(e.target)}}),{rootMargin:'0px 0px -10% 0px'});
 document.querySelectorAll('.rv').forEach(el=>io.observe(el));
}
const intro=document.querySelector('.intro-pin'),scenes=document.querySelector('.scenes'),hp=document.querySelector('.hpin'),track=document.querySelector('.track'),prog=document.querySelector('.prog');
const lis=[...scenes.querySelectorAll('li')],dots=[...scenes.querySelectorAll('.dots i')],cimgs=[...document.querySelectorAll('.cimg img')];
const prog01=el=>{const r=el.getBoundingClientRect(),t=el.offsetHeight-innerHeight;return t>0?Math.max(0,Math.min(1,-r.top/t)):0};
function size(){if(R)return;const wide=innerWidth>860;hp.style.height=wide?(track.scrollWidth-innerWidth+innerHeight)+'px':'auto';frame()}
let tk=false;
function frame(){tk=false;const y=scrollY,H=document.documentElement.scrollHeight-innerHeight;prog.style.setProperty('--sp',H>0?(y/H).toFixed(4):0);
 if(R){intro.style.setProperty('--o2',1);return}
 const o=prog01(intro);intro.style.setProperty('--o',Math.min(1,o*1.5).toFixed(3));intro.style.setProperty('--o2',Math.max(0,Math.min(1,(o-.45)*2.5)).toFixed(3));
 const s=prog01(scenes),i=Math.min(lis.length-1,Math.floor(s*lis.length*0.999));
 lis.forEach((l,k)=>{l.classList.toggle('on',k===i);l.classList.toggle('past',k<i)});dots.forEach((d,k)=>d.classList.toggle('on',k===i));
 if(innerWidth>860){const h=prog01(hp),dx=-(track.scrollWidth-innerWidth)*h;track.style.setProperty('--hx',dx.toFixed(1));
  cimgs.forEach(im=>{const r=im.getBoundingClientRect(),c=(r.left+r.width/2)/innerWidth-.5;im.style.setProperty('--cs',(1-Math.min(.12,Math.abs(c)*.2)).toFixed(3))})}
}
addEventListener('scroll',()=>{if(!tk){tk=true;requestAnimationFrame(frame)}},{passive:true});
addEventListener('resize',size);addEventListener('load',size);size();frame();
}
