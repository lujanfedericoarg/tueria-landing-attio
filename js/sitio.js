/* Tueria® — Sitio web propio: selector de plantillas (maquetas, datos de ejemplo). */
(function(){
  const root=document.getElementById('sitio');
  if(!root)return;
  const names={editorial:'Editorial',urbano:'Urbano',barrio:'Barrio',bento:'Bento',esquina:'Esquina',mapa:'Mapa'};
  const pvs=[...root.querySelectorAll('.sitio-pv')];
  const thumbs=[...root.querySelectorAll('.sitio-th')];
  const nameEl=document.getElementById('sitio-pv-name');
  function setTpl(k){
    if(!names[k])return;
    pvs.forEach(p=>{
      const on=p.dataset.tpl===k;
      p.classList.toggle('on',on);
      if(on)p.removeAttribute('hidden');
      else p.setAttribute('hidden','');
      p.setAttribute('aria-hidden',on?'false':'true');
    });
    thumbs.forEach(t=>{
      const on=t.dataset.tpl===k;
      t.classList.toggle('on',on);
      t.setAttribute('aria-selected',on?'true':'false');
    });
    if(nameEl)nameEl.textContent=names[k];
  }
  thumbs.forEach(t=>t.addEventListener('click',()=>setTpl(t.dataset.tpl)));
  const initial=thumbs.find(t=>t.classList.contains('on'))?.dataset.tpl||'editorial';
  setTpl(initial);
})();
