/* Loaded in <head> on every page: merges saved content over the defaults and applies the colour theme. */
(function(){
const C=window.CONTENT||{},D=window.DEFAULTS;
const S=JSON.parse(JSON.stringify(D));
['home','portfolio','about'].forEach(k=>Object.assign(S[k],C[k]||{}));
['services','awards'].forEach(k=>{if(Array.isArray(C[k]))S[k]=C[k]});
Object.assign(S.contact,C.contact||{});Object.assign(S.photos,C.photos||{});
S.texts=C.texts||{};S.fonts=C.fonts||{};S.theme=C.theme||'charcoal';
window.SITE=S;
window.THEMES={
 charcoal:{name:'Charcoal Orange',bg:'#16171a',card:'#1e2025',tx:'#f2eee8',mu:'#a29c92',gold:'#ff9d2e',gold2:'#ff7a1a',gold3:'#ffd08a',blue:'#2f8bff',glow3:'#c85a12'},
 midnight:{name:'Midnight Blue',bg:'#0b1220',card:'#131c2f',tx:'#eaf1ff',mu:'#8fa1c0',gold:'#4da3ff',gold2:'#2563eb',gold3:'#bcdcff',blue:'#22d3ee',glow3:'#1d4ed8'},
 purple:{name:'Slate Purple',bg:'#1a1822',card:'#24212e',tx:'#f1edf7',mu:'#a79fb8',gold:'#b388ff',gold2:'#8b5cf6',gold3:'#e0cfff',blue:'#ff7ab6',glow3:'#6d28d9'},
 emerald:{name:'Emerald Dark',bg:'#0f1a17',card:'#162420',tx:'#ecf5f0',mu:'#8fa89f',gold:'#34d399',gold2:'#059669',gold3:'#a7f3d0',blue:'#f5c451',glow3:'#047857'},
 crimson:{name:'Crimson Night',bg:'#160f11',card:'#211619',tx:'#f8eeee',mu:'#b39c9f',gold:'#ff5d6c',gold2:'#f43f5e',gold3:'#ffb3ba',blue:'#ffb03a',glow3:'#9f1239'},
 rose:{name:'Rose Pink',bg:'#1b1218',card:'#271b23',tx:'#fbeef5',mu:'#b9a0ae',gold:'#ff77b7',gold2:'#f0529c',gold3:'#ffc4df',blue:'#a78bfa',glow3:'#a21d5f'},
 ocean:{name:'Ocean Teal',bg:'#08191d',card:'#10252b',tx:'#e8f7f8',mu:'#8aabb0',gold:'#2dd4bf',gold2:'#14b8c4',gold3:'#a5f3e9',blue:'#60a5fa',glow3:'#0e7490'},
 royal:{name:'Royal Gold',bg:'#0f0e0c',card:'#1b1915',tx:'#f6f1e4',mu:'#aca38e',gold:'#e8c15a',gold2:'#c9972f',gold3:'#f7e2a1',blue:'#8fb8ff',glow3:'#8a6416'},
 lavender:{name:'Soft Lavender',bg:'#171526',card:'#221f36',tx:'#f2f0ff',mu:'#a5a1c4',gold:'#c4b5fd',gold2:'#a78bfa',gold3:'#e4dcff',blue:'#7dd3fc',glow3:'#5b45b0'},
 sunset:{name:'Sunset Coral',bg:'#1a1216',card:'#271a20',tx:'#fff0ea',mu:'#bba29c',gold:'#ff8a65',gold2:'#ff6f59',gold3:'#ffc7ae',blue:'#c77dff',glow3:'#b93a32'},
 lime:{name:'Neon Lime',bg:'#111410',card:'#1b2019',tx:'#f1f6ea',mu:'#9fa896',gold:'#b5e853',gold2:'#84cc16',gold3:'#e2f9ad',blue:'#38bdf8',glow3:'#4d7c0f'},
 mono:{name:'Black & White',bg:'#101010',card:'#1b1b1b',tx:'#f5f5f5',mu:'#a3a3a3',gold:'#f2f2f2',gold2:'#cfcfcf',gold3:'#ffffff',blue:'#9a9a9a',glow3:'#555555'}};
window.applyTheme=function(id){const t=THEMES[id]||THEMES.charcoal,r=document.documentElement.style,rgb=h=>[1,3,5].map(i=>parseInt(h.substr(i,2),16)).join(',');
 const m={'--bg':t.bg,'--bg-rgb':rgb(t.bg),'--card-rgb':rgb(t.card),'--tx':t.tx,'--mu':t.mu,'--gold':t.gold,'--gold-rgb':rgb(t.gold),'--gold2':t.gold2,'--gold3':t.gold3,'--blue':t.blue,'--blue-rgb':rgb(t.blue),'--glow3':t.glow3};
 for(const k in m)r.setProperty(k,m[k])};
applyTheme(S.theme);
/* Fonts: name -> [weights available on Google Fonts, fallback] */
window.FONTS={
 'Syne':['400;600;700;800','sans-serif'],'Manrope':['400;500;600;700;800','sans-serif'],
 'Poppins':['400;500;600;700;800','sans-serif'],'Montserrat':['400;500;600;700;800','sans-serif'],
 'Inter':['400;500;600;700;800','sans-serif'],'Roboto':['400;500;600;700;800','sans-serif'],
 'Open Sans':['400;500;600;700;800','sans-serif'],'Lato':['400;700;900','sans-serif'],
 'Raleway':['400;500;600;700;800','sans-serif'],'Nunito':['400;500;600;700;800','sans-serif'],
 'DM Sans':['400;500;600;700;800','sans-serif'],'Outfit':['400;500;600;700;800','sans-serif'],
 'Space Grotesk':['400;500;600;700','sans-serif'],'Oswald':['400;500;600;700','sans-serif'],
 'Bebas Neue':['400','sans-serif'],'Playfair Display':['400;500;600;700;800','serif'],
 'Merriweather':['400;500;600;700;800','serif'],'Lora':['400;500;600;700','serif'],
 'Cormorant Garamond':['400;500;600;700','serif'],'Dancing Script':['400;500;600;700','cursive'],
 'Pacifico':['400','cursive']};
window.fontCSS=n=>"'"+n+"',"+FONTS[n][1];
window.loadFont=function(n){const id='gf-'+n.replace(/ /g,'-');if(!FONTS[n]||document.getElementById(id))return;
 const l=document.createElement('link');l.id=id;l.rel='stylesheet';
 l.href='https://fonts.googleapis.com/css2?family='+n.replace(/ /g,'+')+':wght@'+FONTS[n][0]+'&display=swap';
 document.head.appendChild(l)};
window.applyFonts=function(f){const r=document.documentElement.style;
 [['--d',(f||{}).head],['--b',(f||{}).body]].forEach(([v,n])=>{if(FONTS[n]){loadFont(n);r.setProperty(v,fontCSS(n))}else r.removeProperty(v)})};
applyFonts(S.fonts);
})();
