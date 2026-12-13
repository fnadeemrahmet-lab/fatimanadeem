const AWARDS=SITE.awards;
const e=s=>String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/"/g,'&quot;');
document.getElementById('aw').innerHTML=AWARDS.map(a=>`<article class="ac rv">${a.ph?'<span class="tg">Placeholder</span>':''}<span class="ay">${e(a.year)}</span><h3>${e(a.name)}</h3><p class="by">${e(a.by)}</p><p>${e(a.why)}</p></article>`).join('');
