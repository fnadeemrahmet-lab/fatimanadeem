const C=window.CONTACT;
const I={email:'<rect x="3" y="5" width="18" height="14" rx="3"/><path d="M3 7l9 6 9-6"/>',phone:'<path d="M5 4h4l2 5-2.5 1.5a11 11 0 005 5L15 13l5 2v4a2 2 0 01-2 2A16 16 0 013 6a2 2 0 012-2z"/>',whatsapp:'<path d="M4 20l1.4-4.2A8 8 0 1 1 8.3 18.7z"/><path d="M9 9c0 3 3 6 6 6l1-1.5-2-1-1 .7c-.8-.4-1.6-1.2-2-2l.7-1-1-2z"/>',instagram:'<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1"/>',behance:'<path d="M3 7h5a2.5 2.5 0 010 5H3zM3 12h6a2.5 2.5 0 010 5H3zM14 8h6M14 14a3 3 0 006 0 3 3 0 00-6 0z"/>',linkedin:'<path d="M5 9v10M5 5v.01M10 19V9m0 4a4 4 0 018 0v6"/>'};
const items=[
 ['email','Email',C.email,C.email&&'mailto:'+C.email,C.email],
 ['phone','Phone',C.phone,C.phone&&'tel:+'+C.whatsapp.replace(/\D/g,''),C.phone],
 ['whatsapp','WhatsApp',C.whatsapp,C.whatsapp&&'https://wa.me/'+C.whatsapp.replace(/\D/g,''),'Chat on WhatsApp ('+C.phone+')'],
 ['instagram','Instagram',C.instagram,C.instagram,'View Instagram profile'],
 ['behance','Behance',C.behance,C.behance,'View Behance portfolio'],
 ['linkedin','LinkedIn',C.linkedin,C.linkedin,'View LinkedIn profile']];
document.getElementById('cc').innerHTML=items.map(([k,n,v,h,t],i)=>{const inner=`<div class="ic"><svg viewBox="0 0 24 24" aria-hidden="true">${I[k]}</svg></div><div><b>${n}</b><span>${v?t:'Not added yet'}</span></div>`;
 return v?`<a class="card rv" style="--i:${i}" href="${h}"${(k==='email'||k==='phone')?'':' target="_blank" rel="noopener noreferrer"'}>${inner}</a>`:`<div class="card off rv" style="--i:${i}">${inner}</div>`}).join('');
const f=document.getElementById('f'),msg=document.getElementById('msg'),btn=f.querySelector('button');
const need={name:v=>v.trim().length>1,email:v=>/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()),type:v=>!!v,message:v=>v.trim().length>=10};
function check(el){const ok=need[el.name]?need[el.name](el.value):true;el.closest('.fld').classList.toggle('bad',!ok);return ok}
f.querySelectorAll('input,select,textarea').forEach(el=>el.addEventListener('blur',()=>check(el)));
f.addEventListener('submit',async e=>{e.preventDefault();msg.className='msg';msg.textContent='';
 if(f.hp.value)return;
 const bad=[...f.elements].filter(el=>el.name&&need[el.name]&&!check(el));if(bad.length){bad[0].focus();return}
 const d={name:f.name.value.trim(),email:f.email.value.trim(),project_type:f.type.value,budget:f.budget.value||'Not specified',message:f.message.value.trim(),_subject:'New portfolio enquiry from '+f.name.value.trim(),_template:'table',_captcha:'false',_replyto:f.email.value.trim()};
 btn.disabled=true;btn.textContent='Sending...';
 try{const r=await fetch(C.formEndpoint,{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify(d)});
  const j=await r.json().catch(()=>({}));
  if(r.ok&&(j.success===true||j.success==='true')){f.reset();msg.className='msg ok';msg.textContent='Thank you, '+d.name.split(' ')[0]+'. Your message has been sent and Fatima will reply by email soon.'}
  else throw new Error(j.message||'failed')}
 catch(err){const body=encodeURIComponent(`Name: ${d.name}\nProject type: ${d.project_type}\nBudget: ${d.budget}\n\n${d.message}`);
  msg.className='msg no';msg.innerHTML=`Your message could not be sent. Please try again, or <a href="mailto:${C.email}?subject=${encodeURIComponent(d._subject)}&body=${body}">email Fatima directly</a>.`}
 btn.disabled=false;btn.textContent='Send Message'});
