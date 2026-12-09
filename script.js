document.addEventListener('DOMContentLoaded',()=>{
/* 1. Mobile nav toggle */
const btn=document.getElementById('menu-btn'),list=document.getElementById('nav-list');
if(btn&&list){btn.addEventListener('click',()=>{const o=list.classList.toggle('open');btn.setAttribute('aria-expanded',o)});
document.addEventListener('keydown',e=>{if(e.key==='Escape'){list.classList.remove('open');btn.setAttribute('aria-expanded',false)}})}
/* 2. Threat filter (issue page) */
const fb=document.querySelectorAll('.filters button'),cards=document.querySelectorAll('.card[data-cat]');
fb.forEach(b=>b.addEventListener('click',()=>{
fb.forEach(x=>x.setAttribute('aria-pressed',x===b));
const c=b.dataset.filter;
cards.forEach(k=>k.hidden=!(c==='all'||k.dataset.cat===c));}));
/* 3. FAQ accordion (action page) */
document.querySelectorAll('.acc button').forEach(b=>b.addEventListener('click',()=>{
const p=document.getElementById(b.getAttribute('aria-controls')),open=b.getAttribute('aria-expanded')==='true';
b.setAttribute('aria-expanded',!open);b.querySelector('span').textContent=open?'+':'−';
p.style.maxHeight=open?0:p.scrollHeight+'px';}));
/* 4. Live form validation (contact page) */
const f=document.getElementById('contact-form');
if(f){
const rules={name:v=>v.trim().length>=2||'Enter your name (2+ characters).',
email:v=>/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)||'Enter a valid email like name@example.com.',
message:v=>v.trim().length>=20||'Write at least 20 characters so we can help.'};
const check=el=>{const r=rules[el.name](el.value),e=document.getElementById(el.name+'-err');
const good=r===true;e.textContent=good?'':r;el.classList.toggle('bad',!good);el.classList.toggle('ok',good);
el.setAttribute('aria-invalid',!good);return good};
f.querySelectorAll('input,textarea').forEach(el=>el.addEventListener('input',()=>check(el)));
f.addEventListener('submit',e=>{e.preventDefault();
const all=[...f.querySelectorAll('input,textarea')].map(check);
if(all.every(Boolean)){f.hidden=true;document.getElementById('ok-msg').hidden=false}})}
});
