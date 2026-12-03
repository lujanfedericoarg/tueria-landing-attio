/* Animaciones de maqueta: portales, pipeline, órbita, objetivos, flujo, radar, carrusel. Datos de ejemplo. */
(function(){
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const I=()=>window.TQI&&TQI.I?TQI.I:()=>'';
const wait=ms=>new Promise(r=>setTimeout(r,reduce?0:ms));
const fmt=n=>Math.round(n).toLocaleString('es-AR');
function tween(dur,fn,done){if(reduce){fn(1);done&&done();return}const t0=performance.now();(function f(t){const p=Math.min(1,((t||t0)-t0)/dur),e=1-Math.pow(1-p,3);fn(e);if(p<1)requestAnimationFrame(f);else done&&done();})(t0);}
function onView(el,fn,th=.35){if(!el)return;const io=new IntersectionObserver(es=>es.forEach(x=>{if(x.isIntersecting){fn();io.disconnect();}}),{threshold:th});io.observe(el);}
function auto(el,idle=14000){const g={vis:false,until:0,run:0};
  if(el) new IntersectionObserver(es=>es.forEach(x=>g.vis=x.isIntersecting),{threshold:.3}).observe(el);
  g.touch=()=>{g.until=Date.now()+idle;g.run++;};
  g.ok=id=>id===g.run;
  g.gate=async()=>{while(Date.now()<g.until||!(g.vis||(el&&el.getBoundingClientRect().top<innerHeight*.85&&el.getBoundingClientRect().bottom>innerHeight*.15)))await wait(400);};
  return g;}

/* ---------- Portales (TD-25) ---------- */
const PT=[{n:'Zonaprop',img:'zonaprop-128.png',sq:1},{n:'Argenprop',img:'argenprop.png',sq:1},{n:'Inmuebles Clarín',img:'inmuebles-clarin.png',sq:0},{n:'Buscainmueble',img:'buscainmueble.png',sq:0},{n:'Mercado Libre',img:'mercadolibre.svg',sq:1}];
function chip(st,sel){
  if(!sel)return '<span class="chip no">No elegido</span>';
  if(st==='go')return '<span class="chip go"><i class="ispin"></i>Publicando…</span>';
  if(st==='ok')return '<span class="chip ok pop">'+I()('check')+' Publicado</span>';
  if(st==='out')return '<span class="chip out">Retirado</span>';
  if(st==='upd')return '<span class="chip upd pop">Actualizado</span>';
  return '<span class="chip wait">Pendiente</span>';
}
function bindPublish(root){
  if(!root||root.dataset.bound)return;root.dataset.bound='1';
  const L=$('.plist',root)||root.querySelector('[data-plist]')||root;
  const stat=$('.pstat, #pstat, #mkPstat',root)||$('#pstat',root);
  const btn=$('.ppub, #ppub, [data-ppub]',root);
  const price=$('.price',root);
  const statEl=stat||document.createElement('span');
  let sel=new Set(),st=PT.map(()=>'off'),run=0,busy=false,didAuto=false;
  const A=auto(root);
  function count(){return sel.size;}
  function paint(){
    // keep toast if any
    const toast=$('.p-toast',root);
    L.innerHTML=PT.map((p,i)=>`<button type="button" class="prow" data-i="${i}" aria-pressed="${sel.has(i)}"><i class="tg ${sel.has(i)?'on':''}"></i><span class="lgw ${p.sq?'':'full'}"><img src="assets/portales/${p.img}" alt="">${p.sq?p.n:''}</span>${sel.has(i)&&st[i]==='go'?'<i class="bar-go"></i>':''}${chip(st[i],sel.has(i))}</button>`).join('');
    if(toast)root.appendChild(toast);
    const n=count();
    const se=($('#pstat',root)||$('#mkPstat',root)||$('.pstat',root));
    if(se)se.textContent=n+(n===1?' portal elegido':' portales elegidos');
    $$('.prow',L).forEach(b=>b.addEventListener('click',e=>{e.preventDefault();A.touch();const i=+b.dataset.i;
      if(sel.has(i)){sel.delete(i);st[i]=(st[i]==='ok'||st[i]==='upd')?'out':'off';}
      else {sel.add(i);st[i]='wait';}
      resetBtn();paint();
    }));
    TQI.paint&&TQI.paint(root);
  }
  function resetBtn(){
    if(!btn)return;btn.classList.remove('done');btn.disabled=false;
    btn.innerHTML=I()('send')+'<span>Publicar</span>';
    const rp=$('.repub',root);if(rp)rp.remove();
  }
  async function publish(id){
    if(!sel.size){const se=$('#pstat',root)||$('#mkPstat',root);if(se)se.textContent='Elegí al menos un portal';return;}
    busy=true;if(btn){btn.disabled=true;btn.innerHTML=I()('sync')+'<span>Publicando</span>';}
    const order=[...sel].sort((a,b)=>a-b);
    for(const i of order){if(id!==run){busy=false;return;}st[i]='go';paint();await wait(420);if(id!==run){busy=false;return;}st[i]='ok';paint();}
    if(btn){btn.disabled=false;btn.classList.add('done');btn.innerHTML=I()('check')+'<span>Publicado en '+sel.size+' portales</span>';}
    let rp=$('.repub',root);if(!rp&&btn){rp=document.createElement('button');rp.className='repub';rp.type='button';rp.textContent='Volver a publicar';btn.parentNode.insertBefore(rp,btn);rp.addEventListener('click',()=>{A.touch();run++;[...sel].forEach(i=>st[i]='wait');resetBtn();paint();publish(run);});}
    busy=false;
    if(id===run) await afterPublish(id);
  }
  async function afterPublish(id){
    await wait(700);if(id!==run)return;
    // consulta entrante
    let toast=$('.p-toast',root);if(!toast){toast=document.createElement('div');toast.className='p-toast';root.appendChild(toast);}
    toast.innerHTML=`<img src="assets/portales/zonaprop-128.png" alt=""><div><b>Nueva consulta</b><small>Lucía Méndez · Zonaprop · Thames 1647</small></div>`;
    requestAnimationFrame(()=>toast.classList.add('on'));
    await wait(2400);if(id!==run)return;toast.classList.remove('on');
    await wait(500);if(id!==run)return;
    // cambio de precio
    if(price){price.classList.add('flash');tween(700,e=>{price.textContent='USD '+(310000-Math.round(12000*e)).toLocaleString('es-AR');});}
    [...sel].forEach(i=>{if(st[i]==='ok')st[i]='upd';});paint();
    await wait(1600);if(price)price.classList.remove('flash');
  }
  if(btn)btn.addEventListener('click',e=>{e.preventDefault();if(e.isTrusted)A.touch();if(btn.classList.contains('done')){return;}run++;publish(run);});
  paint();
  (async function loop(){
    if(reduce)return;
    await A.gate();if(didAuto)return;didAuto=true;
    const autoId=++A.run,id=++run;
    sel.clear();st=PT.map(()=>'off');resetBtn();paint();
    for(let i=0;i<4;i++){if(!A.ok(autoId)||id!==run)return;await wait(280);sel.add(i);st[i]='wait';paint();}
    await wait(400);if(!A.ok(autoId)||id!==run)return;await publish(id);
  })();
}

/* ---------- Pipeline consultas (TD-29) ---------- */
const COLS=[['nueva','Nueva','#9aa5a9'],['resp','Respondida','#E8743B'],['vis','Visita agendada','#2B6B48']];
const LEADS=[
  {n:'Lucía Méndez',p:'Thames 1647 · 4° B',o:'Zonaprop',img:'zonaprop-128.png',msg:'Hola, quiero visitar el departamento de Thames. ¿Tienen horario el jueves?'},
  {n:'Pablo Gómez',p:'Casa · Tigre',o:'Mercado Libre',img:'mercadolibre.svg',msg:'Vi la casa con jardín y pileta. ¿Sigue disponible? Puedo ir el fin de semana.'},
  {n:'Ana Paz',p:'PH · Caballito',o:'Argenprop',img:'argenprop.png',msg:'Me interesa el PH. ¿Me pasan más fotos de la planta baja?'},
  {n:'Martín Ruiz',p:'Juramento 2150',o:'Inmuebles Clarín',img:'inmuebles-clarin.png',msg:'Consulta por el PH de Juramento. ¿Aceptan mascotas?'}
];
function bindPipe(root){
  if(!root||root.dataset.bound)return;root.dataset.bound='1';
  const board=$('.pipe-board',root),panel=$('.pipe-panel',root);
  const place=COLS.map(()=>[]);
  let sel=-1,run=0;
  const A=auto(root);
  function paint(){
    board.innerHTML=COLS.map((c,ci)=>`<div class="pipe-col" data-c="${c[0]}"><h6><s style="background:${c[2]}"></s>${c[1]}<em>${place[ci].length}</em></h6>${place[ci].map(id=>`<div class="pcard-k on ${sel===id?'sel':''}" data-id="${id}"><b>${LEADS[id].n}</b><small>${LEADS[id].p}</small><span class="chip o">${LEADS[id].o}</span></div>`).join('')}</div>`).join('');
    $$('.pcard-k',board).forEach(k=>k.addEventListener('click',()=>{A.touch();sel=+k.dataset.id;show(sel);paint();}));
    TQI.paint&&TQI.paint(root);
  }
  function show(id,typing){
    const L=LEADS[id];if(!panel)return;
    panel.innerHTML=`<div class="ph">Consulta · ${L.o}</div>
      <div class="who"><i class="av t">${L.n.split(' ').map(x=>x[0]).join('')}</i><b>${L.n}</b></div>
      <div class="msg">${L.msg}</div>
      <div class="msg out type" id="preply"><span></span></div>
      <div class="cta"><span class="btn dark sm">Enviar</span><span class="btn ghost sm">Agendar visita</span></div>`;
    const reply=`Hola ${L.n.split(' ')[0]}, sí está disponible. Te propongo el jueves a las 10:30. ¿Te viene bien?`;
    const sp=$('#preply span',panel);
    if(typing&&!reduce){let i=0;(function tick(){sp.textContent=reply.slice(0,++i);if(i<reply.length)setTimeout(tick,16);})();}
    else sp.textContent=reply;
  }
  function move(id,to){
    place.forEach(a=>{const i=a.indexOf(id);if(i>=0)a.splice(i,1);});
    place[to].push(id);
  }
  paint();if(panel)panel.innerHTML='<div class="ph">Bandeja de consultas</div><p style="color:var(--mut);font-size:13px">Las consultas aparecen con su portal de origen y se responden acá.</p>';
  (async function loop(){
    for(;;){
      await A.gate();const id=++A.run;run=id;
      place.forEach(a=>a.length=0);sel=-1;paint();
      if(panel)panel.innerHTML='<div class="ph">Bandeja de consultas</div><p style="color:var(--mut);font-size:13px">Esperando consultas…</p>';
      await wait(500);if(!A.ok(id))continue;
      for(let i=0;i<LEADS.length;i++){
        if(!A.ok(id))break;
        place[0].push(i);sel=i;paint();show(i,true);
        await wait(1100);if(!A.ok(id))break;
        move(i,1);paint();await wait(600);
        if(i%2===0){move(i,2);paint();await wait(500);}
      }
      await wait(2800);
    }
  })();
}

/* ---------- Órbita (TD-29) ---------- */
function orbitHTML(kind){
  const portals=[['Zonaprop','portales/zonaprop-128.png'],['Argenprop','portales/argenprop.png'],['Inmuebles Clarín','portales/inmuebles-clarin.png'],['Buscainmueble','portales/buscainmueble.png'],['Mercado Libre','portales/mercadolibre.svg']];
  const ais=[['Claude','logos/claude.svg'],['ChatGPT','logos/chatgpt.svg'],['Gemini','logos/googlegemini.svg'],['Grok','logos/grok.svg'],['Gmail','logos/gmail.svg'],['Calendar','logos/googlecalendar.svg']];
  const items=kind==='mcp'?ais:portals;
  const chips=kind==='mcp'
    ?[['MCP conectado','g',-20,96],['¿Visitas de mañana?','b',85,118],['Precio del m²','o',200,96],['Consultas sin responder','b',280,118]]
    :[['Publicado','g',-18,96],['Consulta nueva','o',72,118],['Precio actualizado','b',188,96],['En 5 portales','g',268,118]];
  const sats=items.map((it,i)=>{
    const a=(360/items.length)*i-90;
    const r=kind==='mcp'?(i%2?88:68):80;
    return `<div class="tq-orb-item" style="--a:${a}deg;--r:${r}px"><div class="tq-orb-c"><span class="tq-orb-lg"><img src="assets/${it[1]}" alt="${it[0]}"></span></div></div>`;
  }).join('');
  const ch=chips.map(c=>`<div class="tq-orb-item" style="--a:${c[2]}deg;--r:${c[3]}px"><div class="tq-orb-c"><span class="tq-orb-ch ${c[1]}">${c[0]}</span></div></div>`).join('');
  return `<div class="tq-orb" data-orb="${kind}"><span class="tq-orb-r a"></span><span class="tq-orb-r b"></span><span class="tq-orb-r c"></span><div class="tq-orb-spin">${sats}</div><div class="tq-orb-spin rev">${ch}</div><div class="tq-orb-core"><span class="mk"></span></div></div>`;
}

/* ---------- Objetivos app (TD-27) ---------- */
const EXP=91;
function objHTML(){
  const rit=[['clip','Tasaciones','a',72,'4 / sem'],['home','Captaciones','b',58,'3 / sem'],['chat','Consultas','c',80,'14 / sem'],['users','Visitas','d',64,'8 / sem'],['docok','Cierres','e',50,'2 / sem']];
  const cards=[['Facturación','US$ 96.400','64 % de 150k',64,96400,'US$'],['Cierres','9','45 % de 20',45,9],['Captaciones','31','62 % de 50',62,31],['Consultas','412','69 % de 600',69,412],['Visitas','128','51 % de 250',51,128],['Tasaciones','46','58 % de 80',58,46]];
  return `<div class="obj-app" data-obj>
    <div class="oa-h"><div class="ttl">Objetivo de oficina 2026<small>Meta y avance de la actividad de la oficina.</small></div><span class="oa-tag">${I()('check')} En ritmo</span><span class="demo-tag">Datos de ejemplo</span></div>
    <div class="oa-tabs"><span class="on">Objetivo</span><span>Historial</span></div>
    <div class="oa-row">
      <div class="oa-meta"><div class="k">Meta de honorarios brutos</div><div class="v"><b data-n="96400" data-p="US$">US$ 0</b><span>de 150.000</span><em>64 %</em></div><div class="oa-hbar"><i style="--w:64%"></i><u title="Ritmo esperado a hoy"></u></div></div>
      <div class="oa-rit"><b>Ritmo para llegar</b> <span class="sub">lo que necesitás por semana hasta diciembre</span>
        ${rit.map(r=>`<div class="oa-rr"><span class="oa-ic ${r[2]}">${I()(r[0])}</span><span>${r[1]}</span><div class="oa-rbar"><i style="--w:${r[3]}%"></i><u></u></div><strong>${r[4]}</strong></div>`).join('')}
      </div>
    </div>
    <div class="oa-cards">${cards.map(c=>`<div class="oa-card"><small>${c[0]}</small><b ${c[4]?`data-n="${c[4]}" data-p="${c[5]||''}"`:''}>${c[5]?'US$ 0':'0'}</b><div class="bar"><i style="--w:${c[3]}%"></i><u></u></div><em>${c[2]}</em></div>`).join('')}</div>
  </div>`;
}
function bindObj(root){
  if(!root)return;
  let app=root.classList.contains('obj-app')?root:$('.obj-app',root);
  if(!app){root.innerHTML=objHTML();app=$('.obj-app',root);}
  if(!app||app.dataset.bound)return;app.dataset.bound='1';
  TQI.paint&&TQI.paint(app);
  const run=()=>{
    app.classList.add('go');
    $$('b[data-n]',app).forEach(b=>{
      const n=+b.dataset.n,pre=b.dataset.p||'';
      tween(1100,e=>b.textContent=(pre?pre+' ':'')+fmt(n*e));
    });
  };
  if(reduce)run();else onView(app,run,.3);
}

/* ---------- Flujo (TD-30) ---------- */
const NODES=[
  {k:'tas',i:'clip',t:'Tasación',s:'Valor de la propiedad',tag:'Trigger',x:0,y:18},
  {k:'prop',i:'home',t:'Propiedad captada',s:'Ficha y fotos listas',tag:'Completed',x:18,y:18},
  {k:'pub',i:'send',t:'Publicación en portales',s:'Sale en los 5 portales',tag:'Completed',x:38,y:18},
  {k:'cpor',i:'mail',t:'Consulta de portal',s:'Lucía · Zonaprop',tag:'Completed',x:58,y:0},
  {k:'cdir',i:'chat',t:'Consulta directa',s:'WhatsApp del cartel',tag:'Completed',x:58,y:42},
  {k:'vis',i:'calendar',t:'Visita agendada',s:'Jueves 10:30',tag:'Completed',x:76,y:18},
  {k:'cie',i:'docok',t:'Reserva / Cierre',s:'Seña y boleto',tag:'Completed',x:90,y:8},
  {k:'cob',i:'wallet',t:'Cobro',s:'Honorarios registrados',tag:'Completed',x:90,y:36}
];
function mountFlow(root){
  if(!root)return;
  const canvas=$('#flowCanvas',root)||root;
  const isM=()=>innerWidth<=1000;
  function layout(){
    const mobile=isM();
    canvas.innerHTML=mobile
      ? NODES.map((n,i)=>`${i?`<div class="flow-vline" data-i="${i}"></div>`:''}<div class="fnod" data-i="${i}"><span class="ic">${I()(n.i)}</span><div><b>${n.t}</b><small>${n.s}</small></div><span class="tag">${n.k==='tas'?'Inicio':'Pendiente'}</span></div>`).join('')
      : `<svg class="flow-svg" viewBox="0 0 100 64" preserveAspectRatio="none">
          <path class="draw" data-i="1" d="M10 26 H22"/>
          <path class="draw" data-i="2" d="M30 26 H42"/>
          <path class="draw" data-i="3" d="M50 26 C54 26 56 14 62 14"/>
          <path class="draw" data-i="4" d="M50 26 C54 26 56 42 62 42"/>
          <path class="draw" data-i="5" d="M70 14 C74 14 74 26 78 26"/>
          <path class="draw" data-i="5b" d="M70 42 C74 42 74 26 78 26"/>
          <path class="draw" data-i="6" d="M86 26 C90 26 90 18 94 16"/>
          <path class="draw" data-i="7" d="M86 26 C90 26 90 38 94 40"/>
        </svg>`+NODES.map((n,i)=>`<div class="fnod" data-i="${i}" style="left:${n.x}%;top:${n.y}%"><span class="ic">${I()(n.i)}</span><div><b>${n.t}</b><small>${n.s}</small></div><span class="tag">${n.k==='tas'?'Inicio':'Pendiente'}</span></div>`).join('');
    TQI.paint&&TQI.paint(canvas);
  }
  layout();
  addEventListener('resize',()=>{const m=isM();if(canvas.dataset.m!==String(m)){canvas.dataset.m=m;layout();root.classList.remove('on');if(reduce)lightAll();}});
  function lightAll(){
    root.classList.add('on');
    $$('.fnod',root).forEach((n,i)=>{n.classList.add('done');if(i===0)n.classList.add('trig');$('.tag',n).textContent=i===0?'Inicio':'Completado';});
    $$('.flow-svg path',root).forEach(p=>p.classList.add('lit'));
    $$('.flow-vline',root).forEach(v=>v.classList.add('lit'));
  }
  async function play(){
    if(reduce){lightAll();return;}
    root.classList.add('on');
    const nods=$$('.fnod',root);
    for(let i=0;i<nods.length;i++){
      await wait(i?280:80);
      nods[i].classList.add('done');if(i===0)nods[i].classList.add('trig');
      $('.tag',nods[i]).textContent=i===0?'Inicio':'Completado';
      $$(`.flow-svg path[data-i="${i}"], .flow-svg path[data-i="${i}b"]`,root).forEach(p=>p.classList.add('lit'));
      const vl=$(`.flow-vline[data-i="${i}"]`,root);if(vl)vl.classList.add('lit');
    }
  }
  onView(root,play,.25);
}

/* ---------- Radar (TD-31) ---------- */
const RTABS=[
  {h:'Tu día ordenado',p:'Las consultas entran, se responden y la visita queda agendada. Vos ves el pulso de la oficina en un solo lugar.',
   pings:[{a:-30,d:-110,t:'Consulta nueva'},{a:50,d:-70,t:'Visita agendada'},{a:160,d:-130,t:'Respondida'},{a:230,d:-80,t:'Agenda de hoy'}]},
  {h:'Tus propiedades en todos los portales',p:'Publicás una vez y el aviso se actualiza en todos. Un cambio de precio llega a la vez.',
   pings:[{a:-20,d:-120,t:'Propiedad publicada'},{a:80,d:-90,t:'Precio actualizado'},{a:180,d:-140,t:'En 5 portales'},{a:260,d:-70,t:'Consulta de Zonaprop'}]},
  {h:'El mercado de tu zona',p:'El m² de tu barrio, la demanda y las reservas de la zona, para tasar con argumentos.',
   pings:[{a:10,d:-100,t:'US$ 2.511 / m²'},{a:100,d:-140,t:'Floresta · mediana'},{a:200,d:-80,t:'96 reservas'},{a:280,d:-120,t:'4.820 búsquedas'}]}
];
function mountRadar(root){
  if(!root)return;
  const tabs=$$('.rtab',root),h=$('#radarH',root),p=$('#radarP',root),box=$('#rpings',root);
  let i=0,tm=null;
  function pings(idx){
    if(!box)return;
    box.innerHTML=RTABS[idx].pings.map((x,k)=>`<div class="rping" style="--a:${x.a}deg;--d:${x.d}px"><i></i><span>${x.t}</span></div>`).join('');
    $$('.rping',box).forEach((e,k)=>setTimeout(()=>e.classList.add('on'),reduce?0:180+k*140));
  }
  function set(idx,auto){
    i=idx;tabs.forEach((t,k)=>t.classList.toggle('on',k===idx));
    if(h)h.textContent=RTABS[idx].h;if(p)p.textContent=RTABS[idx].p;
    pings(idx);
    if(!reduce&&auto!==false)arm();
  }
  function arm(){
    clearTimeout(tm);
    // restart bar animation
    const bar=$('.rbar i',tabs[i]);if(bar){bar.style.animation='none';void bar.offsetWidth;bar.style.animation='';}
    tm=setTimeout(()=>set((i+1)%RTABS.length),5500);
  }
  tabs.forEach((t,k)=>t.addEventListener('click',()=>{clearTimeout(tm);set(k,!reduce);}));
  onView(root,()=>set(0),.35);
  if(reduce)set(0,false);
}

/* ---------- Carrusel mobile (TD-28) ---------- */
function mountCarousel(){
  const car=$('#mcar'),dots=$('#mcarDots'),frac=$('#mcarFrac');
  if(!car||!window.MK)return;
  const L=MK.list;
  car.innerHTML=L.map((m,i)=>`<article class="mcar-card" data-i="${i}" data-k="${m.k}">
    <div class="mh"><span class="ico">${I()(m.i)}</span><h3>${m.t}</h3></div>
    <p class="mdsc">${m.d}</p>
    <div class="phone" data-mock="${m.k}">${MK.build(m.k)}</div>
  </article>`).join('');
  if(dots)dots.innerHTML=L.map((_,i)=>`<i ${i===0?'class="on"':''}></i>`).join('');
  TQI.paint&&TQI.paint(car);
  // bind demos inside cards
  $$('[data-pub], .pcard, #mkPlist',car).forEach(el=>{
    const card=el.closest('.mcar-card')||el.closest('.phone')||el;
    const pub=el.classList.contains('plist')?el.parentElement:el.closest('.pub-stack')||el.closest('.phone')||card;
  });
  $$('.phone[data-mock="portales"]',car).forEach(p=>{
    const wrap=p.querySelector('[data-pub], .pcard, .pub-stack')||p;
    bindPublish(wrap);
  });
  $$('.phone [data-pipe], .phone .pipe',car).forEach(bindPipe);
  $$('.phone [data-obj], .phone .obj-app',car).forEach(a=>bindObj(a.closest('.obj-app')||a));
  function upd(){
    const cs=[...car.children];if(!cs.length)return;
    const mid=car.scrollLeft+car.clientWidth/2;
    let a=0,best=1e9;cs.forEach((c,i)=>{const d=Math.abs(c.offsetLeft+c.offsetWidth/2-mid);if(d<best){best=d;a=i;}});
    if(dots)$$('i',dots).forEach((d,i)=>d.classList.toggle('on',i===a));
    if(frac)frac.textContent=(a+1)+' / '+L.length;
  }
  car.addEventListener('scroll',upd,{passive:true});
  if(dots)$$('i',dots).forEach((d,i)=>d.addEventListener('click',()=>car.children[i].scrollIntoView({behavior:reduce?'auto':'smooth',inline:'center',block:'nearest'})));
  upd();
}

window.TQDemo={bindPublish,bindPipe,bindObj,orbitHTML,objHTML,mountFlow,mountRadar,mountCarousel,PT};
})();
