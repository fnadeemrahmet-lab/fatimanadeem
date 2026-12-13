const ABOUT={timeline:SITE.about.timeline,skills:SITE.about.skills.map(k=>[k.name,k.level])};
const e=s=>String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/"/g,'&quot;');
document.getElementById('tl').innerHTML=ABOUT.timeline.map((m,i)=>`<li class="rv" style="--i:${i}"><small>${m.when}</small><h3>${e(m.t)}</h3><p>${e(m.d)}</p></li>`).join('');
document.getElementById('sk').innerHTML=ABOUT.skills.map((s,i)=>`<div class="sk rv" style="--i:${i%2};--v:${s[1]}%"><header><span>${e(s[0])}</span><b data-count="${s[1]}" data-suffix="%">0</b></header><div class="meter" role="img" aria-label="${s[0]} ${s[1]} percent"><i></i></div></div>`).join('');
