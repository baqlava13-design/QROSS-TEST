function reveal(){
 const id=location.hash.slice(1), el=document.getElementById(id);
 if(el?.matches('details')){el.open=true;el.scrollIntoView()}
}
function setup(){
 const menu=document.querySelector('.menu'),nav=document.querySelector('nav');
 menu.onclick=()=>menu.setAttribute('aria-expanded',nav.classList.toggle('open'));
 nav.onclick=()=>{nav.classList.remove('open');menu.setAttribute('aria-expanded','false')};
 document.onkeydown=e=>{if(e.key==='Escape'&&nav.classList.contains('open')){nav.onclick();menu.focus()}};
 const c=document.querySelector('.calc');
 if(c){c.oninput=()=>{let h=c.hours.valueAsNumber;c.querySelector('output').textContent=c.hours.checkValidity()?new Intl.NumberFormat(document.documentElement.lang,{style:'currency',currency:'EUR'}).format(h*c.rate.value/100):'—'};c.oninput()}
 const f=document.querySelector('.form');
 if(f){
  try{
   const topic=sessionStorage.getItem('qbTopic')
   if(topic){f.elements.topic.value=topic;sessionStorage.removeItem('qbTopic')}
  }catch{}
  f.onsubmit=async e=>{
   e.preventDefault()
   const button=f.querySelector('button'), status=f.querySelector('[role=status]')
   if(button.disabled)return
   const en=document.documentElement.lang==='en'
   const d=Object.fromEntries(new FormData(f))
   const job=d.categorie==='kandidaat'
   const other=['Overige vraag','Other enquiry'].includes(d.topic)
   const payload={access_key:d.access_key,from_name:d.from_name,
    subject:other?'Qrossborder - Overige vraag':d.subject,
    categorie:other?'overig':d.categorie,name:d.name,email:d.email,replyto:d.email,
    [job?'woonland':'bedrijfsnaam']:d.company,telefoon:d.phone,interesse:d.topic,
    message:d.message,botcheck:d.botcheck||''}
   button.disabled=true
   status.textContent=en?'Sending…':'Bezig met verzenden…'
   try{
    if(!d.access_key||d.botcheck)throw Error()
    const res=await fetch(f.action,{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify(payload),signal:AbortSignal.timeout(20000)})
    if(!res.ok||(await res.json()).success!==true)throw Error()
    status.textContent=en?'Thank you! Your message has been sent.':'Bedankt! Je bericht is verzonden.'
    f.reset()
   }catch{
    status.textContent=en?'Sending could not be confirmed. Please try again or email qontact@qrossborder.com.':'Verzending niet bevestigd. Probeer het opnieuw of mail naar qontact@qrossborder.com.'
   }finally{button.disabled=false}
  }
 }
 document.querySelectorAll('[data-topic]').forEach(a=>a.onclick=()=>{if(f)f.elements.topic.value=a.dataset.topic;else if(location.protocol.startsWith("http"))sessionStorage.setItem("qbTopic",a.dataset.topic)})
 reveal()
}
window.addEventListener('hashchange',reveal);setup()
