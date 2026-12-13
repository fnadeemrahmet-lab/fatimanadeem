/* Services come from js/portfolio-data.js, so one edit updates both pages.
   To show a price, add  price:"$50"  to a service there. Without it the card shows "Quote on request". */
const IC=['<path d="M12 3l2.6 5.6 6.1.7-4.5 4.2 1.2 6L12 16.5 6.6 19.5l1.2-6L3.3 9.3l6.1-.7z"/>',
'<rect x="3" y="4" width="18" height="16" rx="3"/><path d="M3 15l5-5 4 4 3-3 6 6"/>',
'<path d="M5 3h10l4 4v14H5z"/><path d="M9 12h6M9 16h6"/>',
'<rect x="3" y="6" width="18" height="12" rx="2"/><path d="M7 10h4M7 14h7"/>',
'<path d="M4 7l8-4 8 4v10l-8 4-8-4z"/><path d="M4 7l8 4 8-4M12 11v10"/>',
'<path d="M4 8l8-5 8 5-8 5z"/><path d="M4 8v8l8 5 8-5V8"/>',
'<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
'<rect x="3" y="5" width="18" height="14" rx="3"/><path d="M10 9l5 3-5 3z"/>',
'<path d="M3 11l14-6v14L3 13zM7 14l1 6h3l-1-5"/>',
'<path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5L18 18M18 6l-2.5 2.5M8.5 15.5L6 18"/>'];
const e=s=>String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/"/g,'&quot;');
document.getElementById('sv').innerHTML=window.PORTFOLIO.services.map((s,i)=>`<article class="svc-card rv" style="--i:${i%3}">${s.src?`<img class="simg" src="${e(s.src)}" alt="${e(s.title)}" loading="lazy">`:""}<div class="ic"><svg viewBox="0 0 24 24" aria-hidden="true">${IC[i%IC.length]}</svg></div><h3>${e(s.title)}</h3><p>${e(s.desc)}</p><div class="price">${s.price?`<span>Starting at <b>${e(s.price)}</b></span>`:'<span>Quote on request</span>'}<a href="contact.html">Enquire</a></div></article>`).join('');
