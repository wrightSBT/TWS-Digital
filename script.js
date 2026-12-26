if(window.lucide)lucide.createIcons();
const toggle=document.querySelector('.menu-toggle');const nav=document.querySelector('.nav');if(toggle&&nav){toggle.addEventListener('click',()=>{const open=nav.classList.toggle('open');toggle.setAttribute('aria-expanded',String(open));toggle.setAttribute('aria-label',open?'Close navigation':'Open navigation');toggle.innerHTML=`<i data-lucide="${open?'x':'menu'}" aria-hidden="true"></i>`;if(window.lucide)lucide.createIcons()});nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');toggle.setAttribute('aria-expanded','false');toggle.setAttribute('aria-label','Open navigation');toggle.innerHTML='<i data-lucide="menu" aria-hidden="true"></i>';if(window.lucide)lucide.createIcons()}))}
document.getElementById('year').textContent=new Date().getFullYear();

const brief=document.getElementById('brief');
if(brief)brief.addEventListener('submit',e=>{e.preventDefault();const d=new FormData(brief);const v=k=>(d.get(k)||'').trim();
const msg=`Hi TWS Digital, I'm ${v('name')} from ${v('business')}. ${document.body.dataset.offer?`I'm interested in ${document.body.dataset.offer}`:`I need: ${v('need')}`}.`;
if(e.submitter&&e.submitter.value==='email')location.href=`mailto:hello@twsdigital.tech?subject=${encodeURIComponent('Project brief: '+v('business'))}&body=${encodeURIComponent(msg)}`;
else window.open(`https://wa.me/26773245174?text=${encodeURIComponent(msg)}`,'_blank','noopener');});


// Paste your booking link here, e.g. https://calendly.com/your-name/20min
const BOOKING_URL='https://cal.com/twsebate/intro';
const dialog=document.getElementById('brief-dialog');
if(dialog&&dialog.showModal){
const call=dialog.querySelector('[data-view="call"]');
function openBrief(view){
if(view==='call'&&!BOOKING_URL){window.open(`https://wa.me/26773245174?text=${encodeURIComponent("Hi TWS Digital, I'd like to book a call. A good day and time for me is: ")}`,'_blank','noopener');return;}
dialog.querySelector('[data-view="form"]').hidden=view==='call';call.hidden=view!=='call';
document.getElementById('brief-title').textContent=view==='call'?'Book a call':'Start a project';
if(view==='call'&&!call.firstChild){const f=document.createElement('iframe');f.src=BOOKING_URL;f.title='Book a call with TWS Digital';call.append(f);
const a=document.createElement('a');a.href=BOOKING_URL;a.target='_blank';a.rel='noopener';a.className='brief-switch';a.textContent='Open the booking page in a new tab';call.append(a);}
if(!dialog.open)dialog.showModal();}
document.querySelectorAll('[data-open]').forEach(b=>b.addEventListener('click',()=>openBrief(b.dataset.open)));
document.querySelectorAll('a[href="#contact"].button,a[href="#contact"].nav-cta').forEach(a=>a.addEventListener('click',e=>{e.preventDefault();openBrief('form')}));
dialog.querySelector('.brief-close').addEventListener('click',()=>dialog.close());
dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close()});
}
