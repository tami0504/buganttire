{
const $=s=>document.querySelector(s),r=document.documentElement;
// menu
const m=$('#menu'),bu=$('#burger'),open=o=>{m.classList.toggle('open',o);bu.setAttribute('aria-expanded',o);bu.setAttribute('aria-label',o?'Цэс хаах':'Цэс нээх');$('#hd').classList.toggle('on',o||scrollY>40);document.body.style.overflow=o?'hidden':''};
bu.addEventListener('click',()=>open(!m.classList.contains('open')));m.addEventListener('click',e=>{if(e.target.closest('a'))open(false)});
addEventListener('keydown',e=>{if(e.key==='Escape'&&m.classList.contains('open')){open(false);bu.focus()}});matchMedia('(min-width:1001px)').addEventListener('change',()=>open(false));addEventListener('pageshow',e=>{if(e.persisted)open(false)});
const sc=()=>$('#hd').classList.toggle('on',scrollY>40||m.classList.contains('open'));addEventListener('scroll',sc,{passive:true});sc();
// day and night
$('#theme').addEventListener('click',()=>{const d=r.dataset.theme?r.dataset.theme==='dark':matchMedia('(prefers-color-scheme:dark)').matches,n=d?'light':'dark';r.dataset.theme=n;try{localStorage.setItem('bugant-theme',n)}catch(e){}});
if($('#form')){
const pick=()=>{const t={nii:'t1',avah:'t2',horongo:'t3'}[location.hash.slice(1)];if(t){document.getElementById(t).checked=true;$('#req').scrollIntoView()}};pick();addEventListener('hashchange',pick);document.querySelectorAll('.q').forEach(a=>a.addEventListener('click',()=>setTimeout(pick)));
// contact: the form posts to FormSubmit, which emails the address below
const TO='buganttire@gmail.com',say=(t,bad)=>{$('#msg').textContent=t;$('#msg').classList.toggle('bad',!!bad)},val=i=>$(i).value.trim(),topic=()=>$('input[name=topic]:checked').value;
const text=()=>`Сэдэв: ${topic()}\nНэр, байгууллага: ${val('#nm')}\nУтас: ${val('#ph')}\nИ-мэйл: ${val('#em')||'-'}\n\n${val('#tx')}`;
const view=ok=>{$('#form').hidden=ok;$('#done').hidden=!ok};
$('#form').addEventListener('submit',async e=>{e.preventDefault();const b=$('#send');if(b.disabled)return;if(val('#hny')){view(true);return}
b.disabled=true;b.firstElementChild.textContent='Илгээж байна';$('#alt').hidden=true;say('Түр хүлээнэ үү.');
const stop=new AbortController(),tm=setTimeout(()=>stop.abort(),20000);
try{const d={_subject:'Вэбсайтаас: '+topic(),_template:'table','Сэдэв':topic(),'Нэр, байгууллага':val('#nm'),'Утас':val('#ph'),'Зурвас':val('#tx')};if(val('#em')){d.email=val('#em');d._replyto=val('#em')}
const q=await fetch('https://formsubmit.co/ajax/'+TO,{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify(d),signal:stop.signal}),j=await q.json();
if(!q.ok||String(j.success)!=='true')throw new Error(j.message||q.status);
$('#form').reset();say('Мэдээлэл FormSubmit үйлчилгээгээр дамжин манай и-мэйлд ирнэ.');view(true);$('#done').focus()}
catch(x){console.warn('Contact form:',x&&x.message);$('#ml').href='mailto:'+TO+'?subject='+encodeURIComponent('Вэбсайтаас: '+topic())+'&body='+encodeURIComponent(text());$('#alt').hidden=false;say('Одоогоор шууд илгээж чадсангүй. Бичсэн зүйл тань хэвээр байгаа, доорх хоёр аргын нэгээр илгээнэ үү.',true)}
clearTimeout(tm);b.disabled=false;b.firstElementChild.textContent='Илгээх'});
$('#again').addEventListener('click',()=>{view(false);$('#nm').focus()});
$('#cp').addEventListener('click',async()=>{try{await navigator.clipboard.writeText(text());say('Хуулагдлаа. '+TO+' руу илгээнэ үү.',true)}catch(e){say('Хуулж чадсангүй. '+TO+' руу шууд бичнэ үү.',true)}});
}
}
