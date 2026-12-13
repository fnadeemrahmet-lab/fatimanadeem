const nav=document.getElementById('nav'),burger=document.getElementById('burger'),menu=document.getElementById('menu');
addEventListener('scroll',()=>nav.classList.toggle('s',scrollY>40),{passive:true});
burger.onclick=()=>{const o=menu.classList.toggle('open');burger.setAttribute('aria-expanded',o)};
menu.querySelectorAll('a').forEach(a=>a.onclick=()=>{menu.classList.remove('open');burger.setAttribute('aria-expanded',false)});
const io=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;e.target.classList.add('in');io.unobserve(e.target);e.target.querySelectorAll('[data-count]').forEach(count)}),{threshold:.2});
document.querySelectorAll('.rv').forEach(el=>io.observe(el));
function count(el){const t=+el.dataset.count,s=el.dataset.suffix||'',st=performance.now(),d=1800;
(function f(n){const p=Math.min((n-st)/d,1),e=1-Math.pow(1-p,3);el.textContent=Math.round(t*e)+(p===1?s:'');if(p<1)requestAnimationFrame(f)})(st)}
if(document.querySelector('.track')){const tr=document.querySelector('.track');
if(tr){
const n=tr.children.length,dots=document.getElementById('dots');let i=0,timer;
for(let k=0;k<n;k++){const b=document.createElement('button');b.setAttribute('aria-label','Show testimonial '+(k+1));b.onclick=()=>{go(k);auto()};dots.appendChild(b)}
function go(k){i=k;tr.style.transform=`translateX(-${i*100}%)`;[...dots.children].forEach((b,j)=>b.classList.toggle('on',j===i))}
function auto(){clearInterval(timer);timer=setInterval(()=>go((i+1)%n),5500)}
go(0);auto();
}
}
/* social icons: fill from js/contact-data.js, hide any that are not set yet */
(function(){const C=window.CONTACT;if(!C)return;
document.querySelectorAll('.soc a[data-s]').forEach(a=>{const u=C[a.dataset.s];if(u){a.href=u;a.target='_blank';a.rel='noopener noreferrer'}else a.style.display='none'})})();
