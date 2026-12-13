(()=>{
const D=window.PORTFOLIO,$=(s,r=document)=>r.querySelector(s);
const SZ={post:[800,800],poster:[800,1100],banner:[1200,480],card:[1000,620],logo:[800,800],pack:[800,800],thumb:[1280,720],reel:[720,1280],wide:[1200,800]};
const cs=getComputedStyle(document.documentElement),V=(k,d)=>cs.getPropertyValue(k).trim()||d;
const PAL=()=>{const g=V('--gold','#ff9d2e'),g2=V('--gold2','#ff7a1a'),g3=V('--gold3','#ffd08a'),b=V('--blue','#2f8bff');return[[g,b],[b,g2],[g3,b],[g2,b]]};
const BG=()=>'rgb('+V('--card-rgb','30,32,37')+')',TX=()=>V('--tx','${TX()}');
const esc=s=>String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/"/g,'&quot;').replace(/</g,'&lt;');
let n=0;
function mock(type,label){const [W,H]=SZ[type],c=PAL()[n++%4];
 let x=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}"><defs><radialGradient id="a"><stop offset="0" stop-color="${c[0]}"/><stop offset="1" stop-color="${c[0]}" stop-opacity="0"/></radialGradient><radialGradient id="b"><stop offset="0" stop-color="${c[1]}"/><stop offset="1" stop-color="${c[1]}" stop-opacity="0"/></radialGradient><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${c[0]}"/><stop offset="1" stop-color="${c[1]}"/></linearGradient></defs><rect width="${W}" height="${H}" fill="${BG()}"/><circle cx="${W*.75}" cy="${H*.28}" r="${Math.min(W,H)*.55}" fill="url(#a)" opacity=".75"/><circle cx="${W*.2}" cy="${H*.85}" r="${Math.min(W,H)*.5}" fill="url(#b)" opacity=".7"/>`;
 const m=Math.min(W,H);
 if(type==='card')x+=`<g transform="rotate(-8 ${W/2} ${H/2})"><rect x="${W*.16}" y="${H*.2}" width="${W*.56}" height="${H*.52}" rx="18" fill="#101114"/><rect x="${W*.2}" y="${H*.28}" width="${W*.2}" height="14" rx="7" fill="url(#g)"/><rect x="${W*.2}" y="${H*.5}" width="${W*.35}" height="10" rx="5" fill="#555"/></g><rect x="${W*.36}" y="${H*.32}" width="${W*.5}" height="${H*.5}" rx="18" fill="url(#g)"/>`;
 else if(type==='logo')x+=`<circle cx="${W/2}" cy="${H*.42}" r="${m*.2}" fill="none" stroke="url(#g)" stroke-width="${m*.05}"/><circle cx="${W/2}" cy="${H*.42}" r="${m*.07}" fill="${TX()}"/><rect x="${W*.3}" y="${H*.72}" width="${W*.4}" height="${m*.04}" rx="8" fill="${TX()}" opacity=".85"/>`;
 else if(type==='pack')x+=`<polygon points="${W*.25},${H*.3} ${W*.6},${H*.2} ${W*.6},${H*.7} ${W*.25},${H*.8}" fill="url(#g)"/><polygon points="${W*.6},${H*.2} ${W*.8},${H*.3} ${W*.8},${H*.8} ${W*.6},${H*.7}" fill="#101114"/><rect x="${W*.31}" y="${H*.46}" width="${W*.22}" height="${H*.12}" rx="6" fill="${TX()}" opacity=".9"/>`;
 else{const px=W*.08,pw=W*.84;x+=`<rect x="${px}" y="${H*.08}" width="${pw}" height="${H*.84}" rx="${m*.03}" fill="#101114" opacity=".55"/><rect x="${W*.14}" y="${H*.6}" width="${W*.55}" height="${m*.06}" rx="10" fill="${TX()}"/><rect x="${W*.14}" y="${H*.6+m*.09}" width="${W*.38}" height="${m*.035}" rx="8" fill="${TX()}" opacity=".5"/><rect x="${W*.14}" y="${H*.14}" width="${W*.2}" height="${m*.05}" rx="${m*.025}" fill="url(#g)"/>`}
 x+=`<rect x="${W-168}" y="16" width="152" height="30" rx="15" fill="#000" opacity=".6"/><text x="${W-92}" y="37" text-anchor="middle" font-family="sans-serif" font-size="16" fill="#ffd08a" letter-spacing="2">PLACEHOLDER</text></svg>`;
 return 'data:image/svg+xml;utf8,'+encodeURIComponent(x)}
D.brands.forEach(b=>{if(!b.items||!b.items.length)b.items=[{title:b.name,type:'post'}]});
const prep=a=>a.forEach(o=>{o.ph=!o.src;o.img=o.src||mock(o.type,o.title);o.w=SZ[o.type][0];o.h=SZ[o.type][1]});
D.brands.forEach(b=>prep(b.items));[D.gallery,D.reels].forEach(prep);
const img=(o,c='')=>`<img class="${c}" src="${o.img}" width="${o.w}" height="${o.h}" alt="${esc(o.title)}${o.ph?' (placeholder)':''}" loading="lazy" decoding="async">`;
const badge=o=>o.ph?'<em class="ph">Placeholder</em>':'';
/* brands */
$('#brandList').innerHTML=D.brands.map((b,i)=>`<article class="brand rv" style="--i:${i}"><button class="bcover" data-b="${i}" aria-label="View ${esc(b.name)} project">${img(b.items[0])}<span class="more">View project (${b.items.length} designs)</span></button><div class="binfo"><h3>${esc(b.name)}</h3><p>${esc(b.desc)}</p><div class="thumbs">${b.items.map((o,j)=>`<button data-b="${i}" data-j="${j}" aria-label="Open ${esc(o.title)}">${img(o)}</button>`).join('')}</div></div></article>`).join('');
/* gallery */
$('#chips').innerHTML=['All',...D.cats].map((c,i)=>`<button class="chip${i?'':' on'}" data-c="${c}">${c}</button>`).join('');
function drawG(c){const L=D.gallery.filter(o=>c==='All'||o.cat===c);
 $('#masonry').innerHTML=L.map((o,i)=>`<button class="mi" data-g="${D.gallery.indexOf(o)}" style="--i:${i}"><figure>${img(o)}<figcaption>${esc(o.title)}<small>${o.cat}</small></figcaption></figure></button>`).join('')}
drawG('All');
$('#chips').onclick=e=>{const b=e.target.closest('.chip');if(!b)return;document.querySelectorAll('.chip').forEach(x=>x.classList.toggle('on',x===b));drawG(b.dataset.c)};
/* reels */
$('#reelRow').innerHTML=D.reels.map((o,i)=>`<button class="reel rv" data-r="${i}" style="--i:${i}">${img(o)}<span class="play" aria-hidden="true"></span><span class="rl">${esc(o.title)}<small>${o.kind}</small></span></button>`).join('');
/* lightbox */
const lb=$('#lb'),stage=$('#lbStage'),cap=$('#lbCap');let list=[],k=0;
function show(){const o=list[k];stage.innerHTML='';
 if(o.video!==undefined){stage.innerHTML=o.video?`<video src="${o.video}" poster="${o.src||''}" controls autoplay playsinline></video>`:`${img(o)}<p class="note">No video uploaded yet. Add a video file for this reel in the Admin Panel.</p>`}
 else stage.innerHTML=img(o);
 cap.textContent=o.title+(o.ph?' (placeholder)':'');$('#lbPrev').hidden=$('#lbNext').hidden=list.length<2}
function open(l,i){list=l;k=i;show();lb.hidden=false;document.body.style.overflow='hidden';$('#lbClose').focus()}
function close(){lb.hidden=true;stage.innerHTML='';document.body.style.overflow=''}
const step=d=>{k=(k+d+list.length)%list.length;show()};
document.addEventListener('click',e=>{const t=e.target.closest('[data-b],[data-g],[data-r]');if(t){const d=t.dataset;
 if(d.b!==undefined)open(D.brands[d.b].items,+(d.j||0));else if(d.g!==undefined)open(D.gallery,+d.g);else open(D.reels,+d.r);return}
 if(e.target===lb||e.target.closest('#lbClose'))close();if(e.target.closest('#lbPrev'))step(-1);if(e.target.closest('#lbNext'))step(1)});
addEventListener('keydown',e=>{if(lb.hidden)return;if(e.key==='Escape')close();if(e.key==='ArrowLeft')step(-1);if(e.key==='ArrowRight')step(1)});
/* section nav highlight */
const links=[...document.querySelectorAll('.subnav a')],secs=links.map(a=>$(a.getAttribute('href')));
new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)links.forEach((a,i)=>a.classList.toggle('on',secs[i]===e.target))}),{rootMargin:'-40% 0px -55% 0px'}).observe&&secs.forEach(s=>new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)links.forEach((a,i)=>a.classList.toggle('on',secs[i]===e.target))}),{rootMargin:'-40% 0px -55% 0px'}).observe(s));
})();
