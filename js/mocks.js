/* Maquetas de pantalla (HTML/CSS) — datos de ejemplo */
(function(){
const I=TQI.I;
const demo='<em class="demo-tag">Datos de ejemplo</em>';
const NAV=[['Hoy','home'],['Agenda','calendar'],['grp','Trabajo'],['Clientes','user'],['Tasaciones','clip'],['Propiedades','building'],['Consultas','mail'],['Compradores','users'],['Operaciones','docok'],['grp','Negocio'],['Gastos','wallet'],['Objetivos','target'],['Mercado','map']];
const sb=a=>'<aside class="sb"><div class="org"><i></i>Inmobiliaria Ríoja</div>'+NAV.map(n=>n[0]==='grp'?`<div class="grp">${n[1]}</div>`:`<a class="${n[0]===a?'on':''}">${I(n[1])}${n[0]}</a>`).join('')+'</aside>';
const app=(a,title,body,act='',opts={})=>`<div class="win"><div class="win-bar"><i></i><i></i><i></i><span>Tueria</span>${demo}</div><div class="app">${sb(a)}<div class="main"><div class="mh"><b>${title}</b><span class="sp"></span>${act}</div><div class="mb" ${opts.pad===0?'style="padding:0"':''}>${body}</div></div></div></div>`;
let n=0;const A=()=>`data-a style="--i:${n++}"`;
const kcard=(nm,p,c,d,ch='')=>`<div class="kcard" ${A()}><b>${nm}</b><small>${p}</small><div class="r"><span class="chip ${ch}">${c}</span><span>${d}</span></div></div>`;
const MOD={};

MOD.agenda=()=>{n=0;return app('Consultas','Consultas y agenda',`<div class="pipe" data-pipe ${A()}>
  <div class="pipe-board"></div>
  <aside class="pipe-panel"></aside>
</div>`,'<span class="bt w">Estado: Todas</span><span class="bt">+ Nueva consulta</span>');};


const cli=(i,nm,srch,ag,st,cl,d)=>`<tr ${A()}><td><span class="who"><i class="av ${i}">${nm.split(' ').map(x=>x[0]).join('')}</i>${nm}</span></td><td class="hm"><small>${srch}</small></td><td class="hm">${ag}</td><td><span class="chip ${cl}">${st}</span></td><td class="hm"><small>${d}</small></td></tr>`;
MOD.clientes=()=>{n=0;return app('Clientes','Clientes',`<div class="tabs"><span class="on">Todos 124</span><span>Compradores 71</span><span>Propietarios 38</span><span>Inquilinos 15</span></div><table class="tbl"><thead><tr><th>Cliente</th><th class="hm">Búsqueda</th><th class="hm">Agente</th><th>Estado</th><th class="hm">Último contacto</th></tr></thead><tbody>
${cli('t','Lucía Méndez','Depto 3 amb · Palermo · hasta USD 200.000','Nicolás V.','En seguimiento','o','hoy')}
${cli('p','Pablo Gómez','Casa con jardín · Tigre','Sofía M.','Visitó','b','ayer')}
${cli('s','Ana Paz','PH · Caballito · 2 amb','Nicolás V.','Visita agendada','g','2 días')}
${cli('','Martín Ruiz','Depto · Belgrano · cochera','Diego H.','Nuevo','y','3 días')}
${cli('t','Carla Vidal','Alquiler 2 amb · Colegiales','Sofía M.','En seguimiento','o','1 sem.')}
${cli('p','Sofía Herrera','Local · Villa Crespo','Diego H.','Reservó','g','1 sem.')}
</tbody></table>`,'<span class="bt w">Filtros</span><span class="bt">+ Nuevo cliente</span>');};

const pc=(t,s,p,ph,ch,cl)=>`<div class="pcd" ${A()}><div class="pph ${ph}"><span class="chip ${cl}">${ch}</span></div><div class="t"><b>${t}</b><small>${s}</small><em>${p}</em></div></div>`;
MOD.propiedades=()=>{n=0;return app('Propiedades','Propiedades',`<div class="tabs"><span class="on">Todas 48</span><span>Publicadas 36</span><span>Reservadas 5</span><span>Borrador 7</span></div><div class="pg3">
${pc('Thames 1647','Palermo · 4 amb. · 120 m²','USD 310.000','','Publicada','g')}${pc('Gorriti 4455','Palermo · 3 amb. · 82 m²','USD 210.000','b','Publicada','g')}${pc('Cabildo 2280','Belgrano · 2 amb. · 58 m²','USD 165.000','c','Reservada','o')}
${pc('Juramento 2150','Belgrano · PH · 95 m²','USD 198.000','c','Publicada','g')}${pc('Echeverría 1890','Núñez · 3 amb. · 90 m²','USD 99.000','b','Borrador','')}${pc('Honduras 5120','Palermo · 2 amb. · 54 m²','USD 132.000','','Publicada','g')}
</div>`,'<span class="bt w">Mapa</span><span class="bt">+ Nueva propiedad</span>');};

const LG=[['Zonaprop','portales/zonaprop-128.png',0],['Argenprop','portales/argenprop.png',0],['Inmuebles Clarín','portales/inmuebles-clarin.png',1],['Buscainmueble','portales/buscainmueble.png',1],['Mercado Libre','portales/mercadolibre.svg',0]];
const prow=(l,i)=>`<div class="prow" ${A()}><img class="${l[2]?'full':''}" src="assets/${l[1]}" alt=""><b>${l[2]?'':l[0]}</b><span class="st">No elegido</span><i class="tg" data-t="${i}"></i></div>`;
MOD.portales=()=>{n=0;return app('Propiedades','Publicación en portales',`<div class="pub-stack" data-pub="mod">
  <div class="pcard" style="box-shadow:none;padding:10px" ${A()}>
    <div class="pp"><img src="assets/casa-ejemplo.jpg" alt=""><div style="flex:1"><b>Casa con jardín y pileta</b><small>Tigre · 4 amb. · 220 m²</small></div><span class="price">USD 310.000</span></div>
    <div class="plist"></div>
    <div class="foot"><small><span class="pstat" id="mkPstat">0 portales elegidos</span> <span class="demo-tag">Datos de ejemplo</span></small><button class="btn dark sm ppub" type="button"><i data-i="send"></i><span>Publicar</span></button></div>
  </div>
</div>`,'<span class="bt w">Historial</span>');};


MOD.gastos=()=>{n=0;return app('Gastos','Gestión económica',`<div class="kpis"><div class="kpi" ${A()}><small>Gastos del mes</small><b>$ 4,28 M</b><s>-6%</s></div><div class="kpi" ${A()}><small>Sucursales</small><b>3</b></div><div class="kpi" ${A()}><small>Pendientes de pago</small><b>$ 612 mil</b></div></div>
<div ${A()}><div class="cols"><div style="--h:48%"></div><div style="--h:62%"></div><div style="--h:55%"></div><div style="--h:78%"></div><div style="--h:66%"></div><div class="t" style="--h:58%"></div></div><div class="cl"><span>Jun</span><span>Jul</span><span>Ago</span><span>Sep</span><span>Oct</span><span>Nov</span></div></div>
<table class="tbl" style="margin-top:8px"><tbody>
<tr ${A()}><td><span class="chip b">Alquiler</span></td><td>Sucursal Palermo</td><td style="text-align:right;font-weight:500">$ 1.200.000</td></tr>
<tr ${A()}><td><span class="chip o">Publicidad</span></td><td>Portales y redes</td><td style="text-align:right;font-weight:500">$ 840.000</td></tr>
<tr ${A()}><td><span class="chip g">Servicios</span></td><td>Sucursal Belgrano</td><td style="text-align:right;font-weight:500">$ 215.000</td></tr></tbody></table>`,'<span class="bt w">Mes: Noviembre</span><span class="bt">+ Gasto</span>');};

const orow=(a,nm,w,t)=>`<div class="orow" ${A()}><b><i class="av ${a}">${nm.split(' ').map(x=>x[0]).join('').slice(0,2)}</i>${nm}</b><div class="bar"><i class="${t?'t':''}" style="--w:${w}%"></i></div><span>${w}%</span></div>`;
MOD.objetivos=()=>{n=0;return app('Objetivos','Objetivos 2026',`<div ${A()}>${(window.TQDemo&&TQDemo.objHTML())||''}</div>`,'<span class="bt w">Oficina</span><span class="bt w">2026</span>');};


const ht=(c,nm,v,sel='')=>`<div class="ht ${c} ${sel}" ${A()}><b>${nm}</b><span>US$ ${v}/m²</span></div>`;
MOD.mercado=()=>{n=0;return app('Mercado','Mercado · CABA',`<div class="heat">
${ht('h5','Recoleta','3.480')}${ht('h5','Palermo','3.906','sel')}${ht('h4','Belgrano','3.120')}${ht('h4','Núñez','2.980')}
${ht('h3','Colegiales','2.650')}${ht('h3','Caballito','2.430')}${ht('h3','Villa Urquiza','2.380')}${ht('h2','Chacarita','2.150')}
${ht('h2','Villa Crespo','2.240')}${ht('h2','Almagro','2.050')}${ht('h1','Flores','1.870')}${ht('h1','Floresta','1.790')}</div>
<div class="ficha" ${A()}><div><small>Palermo · depto. en venta</small><b>US$ 3.906</b><small>mediana de noviembre</small></div><svg class="spark" viewBox="0 0 220 56" preserveAspectRatio="none"><path d="M0 44 L24 40 L48 42 L72 34 L96 30 L120 31 L144 22 L168 18 L192 14 L220 8"/><path class="d" d="M0 46 L40 44 L80 40 L120 37 L160 31 L220 24"/></svg></div>`,'<span class="bt w">AMBA</span><span class="bt w">CABA</span>');};

const AIS=[['claude','Claude',1],['chatgpt','ChatGPT'],['googlegemini','Gemini'],['grok','Grok']];
MOD.ia=()=>{n=0;return app('Hoy','IA y MCP',`<div class="pub-stack">
  <div class="orb-wrap" ${A()}>${(window.TQDemo&&TQDemo.orbitHTML('mcp'))||''}</div>
  <div class="chat">
    <div class="ais" ${A()}><span class="on"><img src="assets/logos/claude.svg" alt="" style="width:14px;height:14px">Claude</span><span><img src="assets/logos/chatgpt.svg" alt="" style="width:14px;height:14px">ChatGPT</span><span><img src="assets/logos/googlegemini.svg" alt="" style="width:14px;height:14px">Gemini</span><span><img src="assets/logos/grok.svg" alt="" style="width:14px;height:14px">Grok</span></div>
    <div class="bub u" ${A()}>¿Qué visitas tengo mañana?</div>
    <div class="bub a" ${A()}>Mañana tenés <b>2 visitas</b> agendadas:<ul><li>${I('calendar')}<b>10:30</b> Ana Paz · PH Caballito</li><li>${I('calendar')}<b>16:00</b> Martín Ruiz · Juramento 2150</li></ul></div>
    <div class="inp" ${A()}>Preguntá lo que quieras…<i data-i="up"></i></div>
  </div>
</div>`,'<span class="chip b">Ejemplos ilustrativos</span>');};


MOD.sitio=()=>{n=0;return `<div class="win"><div class="win-bar"><i></i><i></i><i></i><span>Vista previa del sitio · Barrio</span>${demo}</div><div class="site"><div class="nv"><b>Inmobiliaria Ríoja</b>Comprar · Alquilar · Tasaciones · Nosotros<span class="bt2">Escribinos</span></div><div class="hr" ${A()}><h4>Encontrá tu próximo hogar en el barrio</h4><p>Tus propiedades de Tueria, publicadas al instante.</p></div><div class="row"><div class="pcd" ${A()}><div class="pph c"></div><div class="t"><b>Gorriti 4455</b><small>3 amb.</small><em>USD 210.000</em></div></div><div class="pcd" ${A()}><div class="pph b"></div><div class="t"><b>Cabildo 2280</b><small>2 amb.</small><em>USD 165.000</em></div></div><div class="pcd" ${A()}><div class="pph"></div><div class="t"><b>Juramento 2150</b><small>PH</small><em>USD 198.000</em></div></div></div></div></div>`;};

window.MK={
 hero:()=>MOD.agenda(),
 list:[
  {k:'agenda',i:'calendar',t:'Agenda y consultas',d:'Un pipeline de consultas con responsable y portal de origen. Las visitas se agendan y se sincronizan con tu calendario.'},
  {k:'clientes',i:'user',t:'Clientes',d:'Cada cliente con su historial, sus búsquedas y sus visitas, para retomar donde quedó.'},
  {k:'propiedades',i:'building',t:'Propiedades',d:'Fichas con fotos, estados y ubicación. Cargás una vez y todo se mantiene al día.'},
  {k:'portales',i:'send',t:'Publicación en portales',d:'Elegís en qué portales sale y publicás con un click. Un cambio de precio se actualiza en todos.'},
  {k:'gastos',i:'wallet',t:'Gestión económica',d:'Los gastos de la inmobiliaria en un lugar, por sucursal y por mes.'},
  {k:'objetivos',i:'target',t:'Objetivos',d:'La meta anual por oficina, sucursal, team y agente, con el ritmo esperado a hoy.'},
  {k:'mercado',i:'map',t:'Mercado',d:'Precio por m² por zona, con tendencia, para tasar con argumentos.'},
  {k:'ia',i:'spark',t:'IA y MCP',d:'Consultá tu inmobiliaria en lenguaje natural desde Claude, ChatGPT, Gemini, Grok u otra IA con MCP.'},
  {k:'sitio',i:'globe',t:'Sitio web propio',d:'Tu página, sincronizada con tus propiedades, con plantilla a tu marca.'}
 ],
 build:k=>MOD[k]()
};
})();
