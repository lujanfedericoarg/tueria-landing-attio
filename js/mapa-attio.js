/* Mapa AMBA/CABA en SVG (datos de ejemplo). */
(function(){
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const G=window.GEO_MERCADO;if(!G)return;
const RAMP=['#DCE6E8','#A9BDC2','#6F8C94','#3C5C66','#133039'],ND='#EEF1F2';
const all=[...G.barrios.features,...G.partidos.features].map(f=>f.properties.v).filter(v=>v!=null).sort((a,b)=>a-b);
const q=k=>all[Math.floor(all.length*k)];const TH=[q(.2),q(.4),q(.6),q(.8)];
const col=v=>v==null?ND:RAMP[TH.filter(t=>v>=t).length];
const bbox=fc=>{let a=[180,90,-180,-90];const walk=c=>{if(typeof c[0]==='number'){a[0]=Math.min(a[0],c[0]);a[1]=Math.min(a[1],c[1]);a[2]=Math.max(a[2],c[0]);a[3]=Math.max(a[3],c[1]);}else c.forEach(walk);};fc.features.forEach(f=>walk(f.geometry.coordinates));return a;};
const BND={amba:bbox(G.partidos),caba:bbox(G.barrios)};
const CABA_V=2511; /* captura de Federico */
const fmt=n=>Math.round(n).toLocaleString('es-AR');
const hs=s=>{let h=2166136261;for(const c of s){h^=c.charCodeAt(0);h=Math.imul(h,16777619)}return h>>>0;};
const rng=seed=>{let a=seed;return()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};};
function series(z){const r=rng(hs(z.n)),g=z.n==='CABA'?0.087:(.04+r()*.1),p=[],c=[],c0=20+r()*40,c1=c0*(1.4+r()*.8);for(let i=0;i<12;i++){const t=i/11;p.push(Math.round(z.v/(1+g)*(1+g*t)+(i&&i<11?(r()-.5)*z.v*.02:0)));c.push(Math.round(c0+(c1-c0)*t+(i&&i<11?(r()-.5)*c0*.3:0)));}p[11]=z.v;return {p,c,g};}
const MES=['Dic','Ene','Feb','Mar','Abr','May','Jun','Jul','Ago','Sep','Oct','Nov'];
function spark(z){const S=series(z),W=300,H=90,P=S.p,C=S.c;const lo=Math.min(...P),hi=Math.max(...P),cl=Math.min(...C),ch=Math.max(...C);
  const X=i=>8+i*(W-16)/11,Y=v=>10+(H-28)*(1-(v-lo)/((hi-lo)||1)),YC=v=>10+(H-28)*(1-(v-cl)/((ch-cl)||1));
  const d=P.map((v,i)=>(i?'L':'M')+X(i).toFixed(1)+' '+Y(v).toFixed(1)).join(''),dc=C.map((v,i)=>(i?'L':'M')+X(i).toFixed(1)+' '+YC(v).toFixed(1)).join('');
  const pct=(S.g*100).toFixed(1).replace('.',',');
  return `<svg class="spark" viewBox="0 0 ${W} ${H}"><defs><linearGradient id="spg" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#133039" stop-opacity=".16"/><stop offset="1" stop-color="#133039" stop-opacity="0"/></linearGradient></defs><path class="a" d="${d}L${X(11)} ${H-18}L${X(0)} ${H-18}Z"/><path class="l" d="${d}"/><path class="c" d="${dc}"/>${[0,3,6,9,11].map(i=>`<text x="${X(i)-8}" y="${H-4}">${MES[i]}</text>`).join('')}</svg><div class="sleg"><span><i style="background:#133039"></i>Precio m² · +${pct} % en 12 meses</span><span><i style="background:#E8743B"></i>Consultas</span></div>`;}
function project(lon,lat,b,W,H,pad){const [x0,y0,x1,y1]=b;const bw=x1-x0,bh=y1-y0;const aw=W-2*pad,ah=H-2*pad;const s=Math.min(aw/bw,ah/bh);const cx=(x0+x1)/2,cy=(y0+y1)/2;
  return [(lon-cx)*s+W/2,(cy-lat)*s+H/2];}
function rings(g){const c=g.coordinates;return g.type==='MultiPolygon'?c.flat():c;}
function dPath(feat,b,W,H){return rings(feat.geometry).map(ring=>{const pts=ring.map(c=>project(c[0],c[1],b,W,H,12));return pts.map((p,i)=>(i?'L':'M')+p[0].toFixed(1)+' '+p[1].toFixed(1)).join(' ')+'Z';}).join(' ');}

let mode='amba',cur={n:'CABA',v:CABA_V,t:'caba'},cmp=null;
const LABELS_AMBA=['Tigre','Pilar','Luján','La Plata'];
const find=n=>n==='CABA'?{n:'CABA',v:CABA_V,t:'caba'}:[...G.barrios.features,...G.partidos.features].find(f=>f.properties.n===n)?.properties;
const zonas=()=>mode==='caba'?G.barrios.features.filter(f=>f.properties.v).map(f=>f.properties.n).sort((a,b)=>a.localeCompare(b,'es'))
  :['CABA',...G.partidos.features.filter(f=>f.properties.v).map(f=>f.properties.n)].sort((a,b)=>a.localeCompare(b,'es'));

function ficha(anim){
  const F=$('#mficha');if(!F)return;
  const z=cur,opts=zonas().filter(n=>n!==z.n);
  let c='';if(cmp){const o=find(cmp);if(o&&o.v){const d=(z.v/o.v-1)*100;c=`<p>${z.n} está ${Math.abs(d).toFixed(1).replace('.',',')} % ${d>=0?'por encima':'por debajo'} de ${o.n} (US$ ${fmt(o.v)}).</p>`;}}
  F.innerHTML=`<div><div class="fk">${z.t==='barrio'?'BARRIO · CABA':z.t==='caba'?'CABA · AMBA':'PARTIDO · AMBA'}</div><div class="fn">${z.n}</div><div class="fp"><span id="fpv">US$ ${fmt(z.v)}</span> <small>/m²</small></div><p class="fsub">Venta · departamentos · mediana de noviembre</p>
    <div class="fcmp"><label>Comparar con <select id="fsel"><option value="">Elegí…</option>${opts.map(n=>`<option ${n===cmp?'selected':''}>${n}</option>`).join('')}</select></label>${c}</div></div><div>${spark(z)}</div>`;
  if(anim&&!reduce){const e=$('#fpv');const t0=z.v;const tw=(dur,fn)=>{const a=performance.now();(function s(t){const p=Math.min(1,((t||a)-a)/dur);fn(1-Math.pow(1-p,3));if(p<1)requestAnimationFrame(s);})(a);};tw(650,p=>e.textContent='US$ '+fmt(t0*p));}
  $('#fsel').addEventListener('change',e=>{cmp=e.target.value||null;ficha();});
}
function draw(){
  const svg=$('#msvg');if(!svg)return;
  const W=400,H=280,b=BND[mode];
  const feats=mode==='caba'?G.barrios.features:G.partidos.features;
  let html=feats.map(f=>{
    const fill=f.properties.v?col(f.properties.v):ND;
    const on=cur.n===f.properties.n;
    return `<path d="${dPath(f,b,W,H)}" fill="${fill}" data-n="${f.properties.n}" class="${on?'sel':''}"></path>`;
  }).join('');
  if(mode==='amba'){
    const onC=cur.t==='caba';
    html+=G.barrios.features.map(f=>{
      const fill=f.properties.v?col(f.properties.v):ND;
      return `<path d="${dPath(f,b,W,H)}" fill="${fill}" data-n="CABA" class="${onC?'sel':''}"></path>`;
    }).join('');
  }
  const labs=mode==='amba'?LABELS_AMBA.concat(['CABA']):['Palermo','Belgrano','Recoleta','Caballito','Flores','Núñez'];
  html+=labs.map(n=>{
    if(n==='CABA'){const c=[-58.42,-34.61];const [x,y]=project(c[0],c[1],b,W,H,12);return `<text class="mlab" x="${x.toFixed(1)}" y="${y.toFixed(1)}" text-anchor="middle">CABA</text>`;}
    const f=(mode==='amba'?G.partidos:G.barrios).features.find(x=>x.properties.n===n);if(!f||!f.properties.c)return '';
    const [x,y]=project(f.properties.c[0],f.properties.c[1],b,W,H,12);
    return `<text class="mlab" x="${x.toFixed(1)}" y="${y.toFixed(1)}" text-anchor="middle">${n}</text>`;
  }).join('');
  svg.innerHTML=html;
  $$('path',svg).forEach(p=>p.addEventListener('click',()=>{
    const pr=find(p.dataset.n);if(!pr)return;cur=pr;cmp=null;draw();ficha(true);
  }));
}
function setMode(m){
  mode=m;$$('#mseg button').forEach(b=>b.classList.toggle('on',b.dataset.m===m));
  if(m==='caba'&&cur.t!=='barrio'){cur=find('Palermo')||cur;}
  if(m==='amba'&&cur.t==='barrio'){cur={n:'CABA',v:CABA_V,t:'caba'};}
  draw();ficha(true);
}
function kpis(){
  const box=$('#dkpis');if(!box)return;
  const run=()=>{
    box.querySelectorAll('.dkk').forEach(el=>el.classList.add('in'));
    box.querySelectorAll('.dkk[data-n] > b').forEach(b=>{
      const n=+b.parentElement.dataset.n;
      if(reduce){b.textContent=fmt(n);return;}
      const t0=performance.now(),d=1600;
      (function s(t){const p=Math.min(1,((t||t0)-t0)/d),e=1-Math.pow(1-p,3);b.textContent=fmt(n*e);if(p<1)requestAnimationFrame(s);})(t0);
    });
  };
  const io=new IntersectionObserver(es=>es.forEach(x=>{if(x.isIntersecting){run();io.disconnect();}}),{threshold:.12,rootMargin:'0px 0px -8% 0px'});
  io.observe(box);
}
function init(){
  if(!$('#msvg'))return;
  $$('#mseg button').forEach(b=>b.addEventListener('click',()=>setMode(b.dataset.m)));
  draw();ficha(false);kpis();
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();
