const btn=document.querySelector('.menu-btn'),menu=document.querySelector('.menu');
btn.addEventListener('click',()=>{const o=menu.classList.toggle('open');btn.setAttribute('aria-expanded',o)});
menu.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>menu.classList.remove('open')));
document.getElementById('y').textContent=new Date().getFullYear();
document.getElementById('wa-form').addEventListener('submit',e=>{
  e.preventDefault();const f=new FormData(e.target);
  const t=`Hola ALL IN, soy ${f.get('nombre')}.\n${f.get('tipo')}\n${f.get('mensaje')||''}`;
  window.open('https://wa.me/595972107000?text='+encodeURIComponent(t),'_blank');
});
