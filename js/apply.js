/* Runs at the end of every page, before the page scripts: fills text, photos and the Home Page lists. */
(function(){
const S=SITE,e=s=>String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/"/g,'&quot;');
document.querySelectorAll('[data-k]').forEach(el=>{const v=S.texts[el.dataset.k];if(v!==undefined)el.textContent=v});
document.querySelectorAll('[data-img]').forEach(el=>{const v=S.photos[el.dataset.img];if(v)el.src=v});
if(!document.getElementById('stats'))return;
const H=S.home,$=id=>document.getElementById(id);
$('stats').innerHTML=H.stats.map(s=>`<div><b data-count="${+s.n||0}" data-suffix="${e(s.s)}">0</b><span>${e(s.l)}</span></div>`).join('');
const IC=['<path d="M12 3l2.6 5.6 6.1.7-4.5 4.2 1.2 6L12 16.5 6.6 19.5l1.2-6L3.3 9.3l6.1-.7z"/>','<rect x="3" y="4" width="18" height="16" rx="3"/><path d="M3 15l5-5 4 4 3-3 6 6"/>','<path d="M4 20c1-6 5-10 12-12M14 4l6 0 0 6M5 20l4-1"/>','<path d="M5 3h10l4 4v14H5z"/><path d="M9 12h6M9 16h6"/>'];
$('teaser').innerHTML=H.teaser.map((t,i)=>`<article><svg viewBox="0 0 24 24">${IC[i%4]}</svg><h3>${e(t.title)}</h3><p>${e(t.desc)}</p></article>`).join('');
$('featured').innerHTML=H.featured.map((f,i)=>`<a href="portfolio.html" class="tile t${i%6+1}${f.src?' has-img':''}"${f.src?` style="--bgi:url('${e(new URL(f.src,document.baseURI).href.replace(/'/g,'%27'))}') center/contain no-repeat"`:''}><span>${e(f.title)}<small>${e(f.sub)}</small></span></a>`).join('');
$('quotes').innerHTML=H.testimonials.map(t=>`<blockquote><p>${e(t.q)}</p><cite>${e(t.by)}</cite></blockquote>`).join('');
const b=H.brands.map(n=>`<span>${e(n)}</span>`).join('');$('brandRow').innerHTML=b+b.replace(/<span>/g,'<span aria-hidden="true">');
})();
