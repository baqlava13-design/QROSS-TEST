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
 if(f&&location.protocol.startsWith('http')){const topic=sessionStorage.getItem('qbTopic');if(topic){f.elements.topic.value=topic;sessionStorage.removeItem('qbTopic')}}
 if(f)f.onsubmit=e=>{e.preventDefault();const d=new FormData(f);location.href='mailto:qontact@qrossborder.com?subject='+encodeURIComponent('Qrossborder | '+d.get('topic'))+'&body='+encodeURIComponent([d.get('message'),d.get('name'),d.get('company'),d.get('email'),d.get('phone')].filter(Boolean).join('\n'))}
 document.querySelectorAll('[data-topic]').forEach(a=>a.onclick=()=>{if(f)f.elements.topic.value=a.dataset.topic;else if(location.protocol.startsWith("http"))sessionStorage.setItem("qbTopic",a.dataset.topic)})
 reveal()
}
window.addEventListener('hashchange',reveal);setup()
