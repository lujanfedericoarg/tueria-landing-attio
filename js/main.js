(function(){
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const I=TQI.I,TQ='<span class="tq">Tueria</span>';
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const clamp=(v,a=0,b=1)=>Math.min(b,Math.max(a,v));
const mobile=()=>innerWidth<=1000;
window.TUERIA_PRECIO_MENSUAL='64.900';
TQI.paint&&TQI.paint(document);

/* ---- banner ---- */
const ban=$('#topban'),banX=$('#topbanX');
if(banX)banX.addEventListener('click',()=>{ban&&ban.remove();document.body.classList.add('ban-off')});

/* ---- nav dropdowns (click en touch) ---- */
$$('.drop-btn').forEach(b=>{
  b.addEventListener('click',e=>{e.stopPropagation();const d=b.parentNode,on=d.classList.contains('open');$$('.drop').forEach(x=>x.classList.remove('open'));if(!on)d.classList.add('open');b.setAttribute('aria-expanded',String(!on));});
});
document.addEventListener('click',e=>{if(!e.target.closest('.drop'))$$('.drop').forEach(x=>x.classList.remove('open'))});

/* ---- historias (dots + auto) ---- */
(function(){
  const stories=$$('#stories .story'),dots=$$('#storyDots button');
  if(!stories.length)return;
  let i=0,tm;
  function show(n){
    i=(n+stories.length)%stories.length;
    stories.forEach((s,k)=>s.classList.toggle('on',k===i));
    dots.forEach((d,k)=>d.classList.toggle('on',k===i));
  }
  dots.forEach((d,k)=>d.addEventListener('click',()=>{show(k);arm();}));
  function arm(){clearInterval(tm);if(reduce)return;tm=setInterval(()=>{if(!document.hidden)show(i+1)},4200);}
  arm();
})();


/* ---- scroll suave (Lenis, con fallback nativo) ---- */
let lenis=null;
if(!reduce&&window.Lenis){try{lenis=new Lenis({duration:1.1,smoothWheel:true});}catch(e){lenis=null}}
const scrollToY=(y,imm)=>{if(lenis&&!imm)lenis.scrollTo(y,{duration:1.1});else scrollTo({top:y,behavior:(reduce||imm)?'auto':'smooth'})};
const scrollToEl=(el,off=0)=>scrollToY(el.getBoundingClientRect().top+scrollY+off);

/* ---- logos ---- */
const LG=[['Zonaprop','assets/portales/zonaprop-128.png'],['Argenprop','assets/portales/argenprop.png'],['Inmuebles Clarín','assets/portales/inmuebles-clarin.png',1],['Buscainmueble','assets/portales/buscainmueble.png',1],['Mercado Libre','assets/portales/mercadolibre.svg'],['Claude','assets/logos/claude.svg'],['ChatGPT','assets/logos/chatgpt.svg'],['Gemini','assets/logos/googlegemini.svg'],['Grok','assets/logos/grok.svg'],['Gmail','assets/logos/gmail.svg'],['Google Calendar','assets/logos/googlecalendar.svg'],['X','assets/logos/x.svg']];
const one=LG.map(l=>`<span class="lg-i" title="${l[0]}"><img ${l[2]?'class="full"':''} src="${l[1]}" alt="${l[0]}">${l[2]?'':l[0]}</span>`).join('');
$('#marq').innerHTML=one+one.replace(/alt="[^"]*"/g,'alt=""');

/* ---- palabras (hero + frases) ---- */
function wrapWords(el,start=0){let i=start;const walk=n=>[...n.childNodes].forEach(c=>{if(c.nodeType===3){const f=document.createDocumentFragment();c.textContent.split(/(\s+)/).forEach(w=>{if(!w)return;if(/^\s+$/.test(w)){f.appendChild(document.createTextNode(w));return}const s=document.createElement('span');s.className='w'+(n.classList&&n.classList.contains('tq')?' tq':'');s.textContent=w;s.style.setProperty('--i',i++);f.appendChild(s)});c.replaceWith(f)}else if(c.nodeType===1&&!c.classList.contains('w')){if(c.classList.contains('tq')){const s=document.createElement('span');s.className='w tq';s.style.setProperty('--i',i++);c.replaceWith(s);s.textContent=c.textContent;}else walk(c)}});walk(el);return $$('.w',el)}
wrapWords($('#h1'));
const stmt=wrapWords($('#stmt')),stmt2=wrapWords($('#stmt2'));
$('#h1').innerHTML=$('#h1').innerHTML.replace(/>hace andar a tu equipo</,'>hace andar a tu equipo<');

/* ---- hero mock ---- */
$('#heroMock').innerHTML=MK.hero();

/* ---- módulos ---- */
const L=MK.list,mlist=$('#mlist'),stage=$('#stage'),track=$('#modsTrack'),desc=$('#modsDesc');
mlist.innerHTML=L.map((m,i)=>`<button class="mi" role="tab" data-i="${i}"><span class="pg"></span><span class="mt">${I(m.i)}${m.t}</span><span class="md"><div><p>${m.d}</p></div></span></button>`).join('');
stage.innerHTML=L.map((m,i)=>`<div class="slide" data-k="${m.k}">${MK.build(m.k)}</div>`).join('');
track.style.setProperty('--n',L.length);
const items=$$('.mi',mlist),slides=$$('.slide',stage);
let cur=-1;
function setMod(i){if(i===cur)return;cur=i;items.forEach((x,k)=>{x.classList.toggle('on',k===i);x.setAttribute('aria-selected',k===i)});slides.forEach((s,k)=>s.classList.toggle('on',k===i));desc.textContent=L[i].d;if(mobile()){const it=items[i];mlist.scrollTo({left:it.offsetLeft-24,behavior:'smooth'})}}
items.forEach((b,i)=>b.addEventListener('click',()=>{const r=track.getBoundingClientRect(),top=r.top+scrollY,span=track.offsetHeight-innerHeight;scrollToY(top+span*((i+.5)/L.length),false)}));
/* ---- demos (portales, pipeline, órbita, objetivos, flujo, radar, carrusel) ---- */
if(window.TQDemo){
  TQDemo.mountCarousel();
  $$('[data-pub], #pcard').forEach(TQDemo.bindPublish);
  $$('.pipe').forEach(TQDemo.bindPipe);
  const oa=$('#objApp');if(oa)TQDemo.bindObj(oa);
  $$('.obj-app').forEach(TQDemo.bindObj);
  TQDemo.mountFlow($('#flow'));
  TQDemo.mountRadar($('#radar'));
  const porb=$('#porb');if(porb)porb.innerHTML=TQDemo.orbitHTML('portales');
}

/* ---- FAQ ---- */
const FAQ=[['¿Qué es Tueria?',`${TQ} es una Plataforma Inmobiliaria para inmobiliarias de Latinoamérica: propiedades, publicación en portales, consultas, agenda, análisis de mercado, objetivos y equipo en un solo lugar.`],
 ['¿En qué portales puedo publicar?','En Zonaprop, Argenprop, Inmuebles Clarín, Buscainmueble y Mercado Libre. Cargás la propiedad una vez y elegís dónde sale.'],
 ['¿Se conecta con Gmail y Google Calendar?','Sí. Cada agente conecta su cuenta: las consultas que llegan por mail entran a la bandeja y las visitas que agendás aparecen en su calendario.'],
 ['¿Qué es el MCP y con qué IA funciona?','Es una conexión que te deja consultar tu inmobiliaria en lenguaje natural desde Claude, ChatGPT, Gemini, Grok u otra IA compatible con MCP. Responde respetando los permisos de cada rol.'],
 ['¿Sirve si tengo varias sucursales?','Sí. Armás el organigrama con sucursales, responsables, teams y agentes, y cada uno ve lo que le toca.'],
 ['Vengo de planillas, ¿puedo pasar mi cartera?','Sí. Te ayudamos a pasar tus propiedades y contactos cuando arrancás.'],
 ['¿Cuánto cuesta?','Un solo plan: $ 64.900 por mes, con 5 usuarios incluidos y todo lo de esta página. El usuario adicional cuesta $ 3.500. Pedí una demo y lo vemos juntos.']];
$('#faq').innerHTML=FAQ.map((f,i)=>`<div class="fq ${i===0?'o':''}"><button aria-expanded="${i===0}">${f[0]}${I('plus')}</button><div class="fa"><div><p>${f[1]}</p></div></div></div>`).join('');

$$('.fq button').forEach(b=>b.addEventListener('click',()=>{const q=b.parentNode,on=!q.classList.contains('o');$$('.fq').forEach(x=>{x.classList.remove('o');$('button',x).setAttribute('aria-expanded','false')});if(on){q.classList.add('o');b.setAttribute('aria-expanded','true')}}));
TQI.paint&&TQI.paint(document);

/* ---- contadores ---- */
const fmt=(v,f)=>f==='usd'?'US$ '+Math.round(v).toLocaleString('es-AR'):Math.round(v).toLocaleString('es-AR');
const nums=$$('.num');
function runNum(el){if(el.classList.contains('go'))return;el.classList.add('go');const b=$('b',el),to=+el.dataset.to,f=el.dataset.fmt;if(reduce){b.textContent=fmt(to,f);return}const t0=performance.now(),d=1800;(function s(t){const p=clamp((t-t0)/d),e=1-Math.pow(1-p,3);b.textContent=fmt(to*e,f);if(p<1)requestAnimationFrame(s)})(t0)}
const ioN=new IntersectionObserver(es=>es.forEach(x=>{if(x.isIntersecting){runNum(x.target);ioN.unobserve(x.target)}}),{threshold:.45});
nums.forEach(n=>ioN.observe(n));

/* ---- reveals ---- */
const ioR=new IntersectionObserver(es=>es.forEach(x=>{if(x.isIntersecting){x.target.classList.add('in');ioR.unobserve(x.target)}}),{threshold:.15,rootMargin:'0px 0px -6% 0px'});
$$('.bf,.rise').forEach(e=>ioR.observe(e));
/* barras de objetivos */
const obj=$('#objCard');const ioO=new IntersectionObserver(es=>es.forEach(x=>{if(x.isIntersecting){x.target.classList.add('go');ioO.disconnect()}}),{threshold:.3});ioO.observe(obj);

/* ---- píldora ---- */
const secs=['inicio','flujo','modulos','mercado','sitio','portales','equipo','historias','precios','preguntas','radar','cierre'].map(id=>document.getElementById(id));
const pdots=$('#pdots'),pnm=$('#pnm'),pill=$('#pill');
pdots.innerHTML=secs.map(s=>`<a href="#${s.id}" aria-label="${s.dataset.label}" title="${s.dataset.label}"></a>`).join('');
const dots=$$('a',pdots);let curS=-1;
dots.forEach((d,i)=>d.addEventListener('click',e=>{e.preventDefault();goTo(secs[i].id)}));
function goTo(id){const el=document.getElementById(id);if(!el)return;if(id==='modulos'){scrollToEl(el,0)}else if(id==='mercado'){scrollToEl(el,0)}else scrollToEl(el,id==='inicio'?0:-10)}
$$('a[href^="#"]').forEach(a=>{if(a.closest('#pdots'))return;a.addEventListener('click',e=>{const id=a.getAttribute('href').slice(1);if(!id||!document.getElementById(id))return;e.preventDefault();$('#mnav').classList.remove('on');goTo(id)})});
function setSec(i){if(i===curS)return;curS=i;dots.forEach((d,k)=>d.classList.toggle('on',k===i));pnm.classList.add('sw');setTimeout(()=>{pnm.textContent=secs[i].dataset.label;pnm.classList.remove('sw')},160);}

/* ---- panel ---- */
const panel=$('#panel'),scrim=$('#scrim');
const FORMS={demo:['Agendar una demo','<p class="s">Contanos de tu inmobiliaria y coordinamos una videollamada.</p><form id="pf"><label class="fld"><span>Nombre</span><input required placeholder="Tu nombre"></label><label class="fld"><span>Email</span><input type="email" required placeholder="vos@inmobiliaria.com"></label><label class="fld"><span>Inmobiliaria</span><input placeholder="Nombre de la inmobiliaria"></label><label class="fld"><span>Tamaño del equipo</span><select><option>1 a 5 personas</option><option>6 a 15 personas</option><option>Más de 15</option></select></label><button class="btn dark" style="width:100%">Pedir la demo</button><p class="note">Maqueta de landing: este formulario no envía datos.</p></form>'],login:['Iniciar sesión','<p class="s">Ingresá con tu cuenta.</p><form id="pf"><label class="fld"><span>Email</span><input type="email" required></label><label class="fld"><span>Contraseña</span><input type="password" required></label><button class="btn dark" style="width:100%">Ingresar</button><p class="note">Maqueta de landing: no inicia sesión.</p></form>']};
function openP(k){const f=FORMS[k]||FORMS.demo;$('#ptitle').textContent=f[0];$('#pbody').innerHTML=f[1];panel.classList.add('on');scrim.classList.add('on');panel.setAttribute('aria-hidden','false');lenis&&lenis.stop();const form=$('#pf');form.addEventListener('submit',e=>{e.preventDefault();$('#pbody').innerHTML='<div class="okbox">'+I('check')+'<b>'+(k==='login'?'Listo (maqueta)':'¡Recibido! (maqueta)')+'</b><p class="s" style="margin-top:6px">No se envió ningún dato.</p></div>';TQI.paint&&TQI.paint(panel)});$('input',form)&&$('input',form).focus({preventScroll:true})}
function closeP(){panel.classList.remove('on');scrim.classList.remove('on');panel.setAttribute('aria-hidden','true');lenis&&lenis.start()}
document.addEventListener('click',e=>{const b=e.target.closest('[data-panel]');if(b){e.preventDefault();$('#mnav').classList.remove('on');openP(b.dataset.panel)}});
$('#pclose').addEventListener('click',closeP);scrim.addEventListener('click',closeP);addEventListener('keydown',e=>{if(e.key==='Escape')closeP()});
$('#burger').addEventListener('click',()=>{const o=$('#mnav').classList.toggle('on');$('#burger').setAttribute('aria-expanded',o)});

/* ---- sheet que sube: se nota el oscurecido del Mercado ---- */
const hero=$('#inicio'),heroT=$('#heroT'),tilt=$('#heroTilt'),hd=document.querySelector('.hd'),dpin=$('.dpin-in'),sheet=$('#sheet'),mods=$('#modulos'),closing=$('#cierre');
const stmtTrack=$('#stmt-track'),stmt2El=$('#stmt2');
function wordsProg(ws,p){const n=Math.round(clamp(p)*ws.length);ws.forEach((w,i)=>w.classList.toggle('on',i<n))}

const stmtBy=$('#stmtBy');
const darks=$$('[data-theme="dark"]');
function syncNav(){
  if(!hd)return;
  const box=hd.getBoundingClientRect();
  const on=darks.some(el=>{const r=el.getBoundingClientRect();return r.top<=box.bottom-8&&r.bottom>=box.top+8});
  hd.classList.toggle('on-dark',on);
}
function update(){
  const vh=innerHeight,y=scrollY;
  /* hero */
  const hp=clamp(y/(vh*.9));
  const desk=innerWidth>1000;
  if(!reduce && desk){
    if(heroT){heroT.style.transform=`translateY(${hp*-40}px)`;heroT.style.opacity=String(1-Math.min(1,hp/.55)*.95);}
    if(tilt)tilt.style.transform=`rotateX(${14*(1-clamp(y/(vh*.7)))}deg) scale(${.94+.06*clamp(y/(vh*.7))})`;
    $$('[data-depth]').forEach(el=>{
      const d=+el.dataset.depth,p=hp;
      el.style.transform=`translate3d(${(p-.15)*d*.8}px,${(0.5-p)*d*3.2}px,0)`;
    });
    const stage=$('#heroStage');
    if(stage)stage.style.opacity=String(1-Math.max(0,hp-.8)/.2);
  }
  hd.classList.toggle('sc',y>20);
  syncNav();
  /* frase */
  const st=stmtTrack.getBoundingClientRect();
  const qp=clamp((-st.top+vh*.1)/(st.height-vh*1.0));
  wordsProg(stmt,qp);
  if(stmtBy)stmtBy.classList.toggle('on',qp>.92);
  /* módulos (columna sticky solo en desktop) */
  if(!mobile()&&track){
    const mr=track.getBoundingClientRect(),span=track.offsetHeight-vh,mp=clamp(-mr.top/span);
    const idx=Math.min(L.length-1,Math.floor(mp*L.length));setMod(idx);
    items.forEach((it,k)=>it.style.setProperty('--p',k<idx?1:k>idx?0:clamp(mp*L.length-idx)));
  }
  /* cierre frase */
  const c2=stmt2El.getBoundingClientRect();wordsProg(stmt2,(vh*.85-c2.top)/(vh*.5));
  /* píldora */
  const mid=vh*.5;let a=0;secs.forEach((s,i)=>{if(s&&s.getBoundingClientRect().top<=mid)a=i});
  setSec(a);
  const sr=mods.getBoundingClientRect();
  const inMods=mobile()&&sr.top<80&&sr.bottom>vh*.45;
  pill.classList.toggle('away',inMods);
  pill.classList.toggle('show',sr.top<vh*.5&&!inMods);
}
let tick=false;
function raf(t){if(lenis)lenis.raf(t);update();requestAnimationFrame(raf)}
if(lenis){requestAnimationFrame(raf)}else{addEventListener('scroll',()=>{if(!tick){tick=true;requestAnimationFrame(()=>{tick=false;update()})}},{passive:true})}
addEventListener('resize',()=>{cur=-1;update()});
update();
if(reduce){$$('.num').forEach(runNum)}
window.__tq={update,lenis:()=>lenis};
})();
