if(window.lucide)lucide.createIcons();
const toggle=document.querySelector('.menu-toggle');const nav=document.querySelector('.nav');if(toggle&&nav){toggle.addEventListener('click',()=>{const open=nav.classList.toggle('open');toggle.setAttribute('aria-expanded',String(open));toggle.setAttribute('aria-label',open?'Close navigation':'Open navigation');toggle.innerHTML=`<i data-lucide="${open?'x':'menu'}" aria-hidden="true"></i>`;if(window.lucide)lucide.createIcons()});nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');toggle.setAttribute('aria-expanded','false');toggle.setAttribute('aria-label','Open navigation');toggle.innerHTML='<i data-lucide="menu" aria-hidden="true"></i>';if(window.lucide)lucide.createIcons()}))}
document.getElementById('year').textContent=new Date().getFullYear();

const brief=document.getElementById('brief');
if(brief)brief.addEventListener('submit',e=>{e.preventDefault();const d=new FormData(brief);const v=k=>(d.get(k)||'').trim();
const msg=`Hi TWS Digital, I'm ${v('name')} from ${v('business')}. I need: ${v('need')}.`;
if(e.submitter&&e.submitter.value==='email')location.href=`mailto:hello@twsdigital.tech?subject=${encodeURIComponent('Project brief: '+v('business'))}&body=${encodeURIComponent(msg)}`;
else window.open(`https://wa.me/26773245174?text=${encodeURIComponent(msg)}`,'_blank','noopener');});
