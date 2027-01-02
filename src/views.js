const BASE=window.VICTYC_BASE||null;
const H2P=h=>{let m;if(h==='inicio'||!h)return BASE;
 if(m=h.match(/^ruta-([a-z]{2})-([a-z]{2})$/))return `${BASE}ruta/${m[1]}-${m[2]}/`;
 if(h==='destinos')return `${BASE}destinos/`;if(m=h.match(/^destinos-([a-z]{2})$/))return `${BASE}destinos/${m[1]}/`;
 if(h==='working-holiday')return `${BASE}working-holiday/`;if(m=h.match(/^wh-([a-z]{2})-([a-z]{2})$/))return `${BASE}working-holiday/${m[1]}-${m[2]}/`;
 if(h==='visados')return `${BASE}visados/`;if(m=h.match(/^visados-([a-z]{2})$/))return `${BASE}visados/${m[1]}/`;
 if(h==='becas')return `${BASE}becas/`;if(m=h.match(/^becas-([a-z]{2})$/))return `${BASE}becas/para/${m[1]}/`;if(m=h.match(/^beca-(.+)$/))return `${BASE}becas/${m[1]}/`;
 if(h==='estudiar')return `${BASE}estudiar/`;if(m=h.match(/^estudiar-([a-z]{2})$/))return `${BASE}estudiar/${m[1]}/`;
 if(h==='guias')return `${BASE}guias/`;if(m=h.match(/^guia-(.+)$/))return `${BASE}guias/${m[1]}/`;
 if(h==='blog')return `${BASE}blog/`;if(m=h.match(/^blog-tema-(.+)$/))return `${BASE}blog/tema/${m[1]}/`;if(m=h.match(/^blog-(.+)$/))return `${BASE}blog/${m[1]}/`;
 if(h==='herramientas')return `${BASE}herramientas/`;if(h==='calculadora-schengen'||h==='comparar'||h==='espera-visa-americana'||h==='varios-paises'||h==='web-oficial'||h==='widget')return `${BASE}herramientas/${h}/`;
 return `${BASE}${h}/`};
const P2H=p=>{let r=p.startsWith(BASE)?p.slice(BASE.length):p.replace(/^\//,'');r=r.replace(/index\.html$/,'').replace(/\/$/,'');let m;if(!r)return 'inicio';
 if(m=r.match(/^ruta\/([a-z]{2})-([a-z]{2})$/))return `ruta-${m[1]}-${m[2]}`;
 if(r==='destinos')return 'destinos';if(m=r.match(/^destinos\/([a-z]{2})$/))return 'destinos-'+m[1];
 if(r==='working-holiday')return 'working-holiday';if(m=r.match(/^working-holiday\/([a-z]{2})-([a-z]{2})$/))return `wh-${m[1]}-${m[2]}`;
 if(r==='visados')return 'visados';if(m=r.match(/^visados\/([a-z]{2})$/))return 'visados-'+m[1];
 if(r==='becas')return 'becas';if(m=r.match(/^becas\/para\/([a-z]{2})$/))return 'becas-'+m[1];if(m=r.match(/^becas\/(.+)$/))return 'beca-'+m[1];
 if(r==='estudiar')return 'estudiar';if(m=r.match(/^estudiar\/([a-z]{2})$/))return 'estudiar-'+m[1];
 if(r==='guias')return 'guias';if(m=r.match(/^guias\/(.+)$/))return 'guia-'+m[1];
 if(r==='blog')return 'blog';if(m=r.match(/^blog\/tema\/(.+)$/))return 'blog-tema-'+m[1];if(m=r.match(/^blog\/(.+)$/))return 'blog-'+m[1];
 if(r==='herramientas')return 'herramientas';if(m=r.match(/^herramientas\/(.+)$/))return m[1];
 return r};
/* Fotos HD: si hay versiones en img/hd/ (tools/fotos-hd.py), el navegador elige el tamaño justo para la pantalla (de 640 a 3840 px). */
const HD=new Set('hero us jp fr pe gb it mx cn br ca au es co gente avion es-barcelona graduacion us-skyline estudiantes biblioteca'.split(' '));const HDW=[640,1080,1600,2400,3840];
/* Fotos de país: hasta 2400 px (bastan para su tamaño en pantalla y pesan la mitad) */
const HD2=new Set('ad ae ag al am ar at az ba bb bd be bg bn bo bs bt bw by bz ch cl cr cu cv cy cz de dk do dz ec ee eg et fi fj ge gh gm gr gt hn hr hu id ie il in is jm jo ke kg kh kr kw kz lb lc lk lt lu lv ma mc md me mg mn mt mu mv my mz na ni nl no np nz om pa ph pl pt py ro rs rw sc se sg si sk sn sv th tn tr tt tw tz ug uy uz ve vn vu za zw'.split(' '));
const hdImg=html=>html.replace(/<img ([^>]*?)src="img\/([a-z-]+)\.jpg"([^>]*)>/g,(x,a,n,b)=>{const ws=HD.has(n)?HDW:HD2.has(n)?HDW.slice(0,4):null;if(!ws||/srcset=/.test(a+b))return x;const big=/class="[^"]*\b(bg|par)\b/.test(a+b);const sz=/sizes=/.test(a+b)?'':` sizes="${big?'100vw':'(max-width:700px) 100vw, 50vw'}"`;return `<img ${a}src="img/${n}.jpg" srcset="${ws.map(w=>`img/hd/${n}-${w}.webp ${w}w`).join(', ')}"${sz} decoding="async"${b}>`});
/* Fichas fuera de Google (noindex): enlace con nofollow para que gaste el rastreo en las demás */
const nofo=h=>{const m=h.match(/^ruta-([a-z]{2})-([a-z]{2})$/);if(!m)return false;const o=m[1].toUpperCase(),d=m[2].toUpperCase();return !!(REQ[o]&&REQ[o][d]&&!isIdx(o,d))};
const fix=html=>(html=hdImg(html),BASE?html.replace(/(href|data-h)="#([a-z0-9-]+)"/g,(x,a,h)=>`${a}="${H2P(h)}"${a==='href'&&nofo(h)?' rel="nofollow"':''}`).replace(/(src|srcset)="img\//g,`$1="${BASE}img/`).replace(/, img\/hd\//g,`, ${BASE}img/hd/`):html);
const go=h=>{if(BASE&&h.startsWith('/')){location.href=h;return}h=h.replace(/^#/,'');if(BASE)location.href=H2P(h);else location.hash=h};
const opt=(list,sel)=>list.map(c=>`<option value="${c}"${c===sel?' selected':''}>${esc(nm(c))}</option>`).join('');
const origSorted=[...ORIG].sort((a,b)=>coll.compare(nm(a),nm(b)));
const pairLink=(o,d)=>`#ruta-${o.toLowerCase()}-${d.toLowerCase()}`;
/* Caja de autoría (E-E-A-T): quién escribe, cuándo se revisó y cómo trabajamos */
const byBox=(d,n)=>`<div class="byb"><b>Redacción Victyc</b><span>Revisado el ${d}${n?` · ${n} fuente${n>1?'s':''} citada${n>1?'s':''}`:''}</span><p>Cada dato sale de la web oficial que lo publica, enlazada arriba. Información orientativa: verifica siempre en la web oficial antes de viajar. <a href="#metodo">Cómo trabajamos</a> · <a href="mailto:hola.victyc@outlook.com?subject=Correcci%C3%B3n">¿Ves un error? Avísanos</a></p></div>`;
const srcList=s=>s&&s.length?`<p class="src">Fuentes: ${s.map(([t,u])=>`<a href="${esc(u)}" rel="noopener">${esc(t)}</a>`).join(' · ')}</p>`:'';
const arrow='<svg width="18" height="18" viewBox="0 0 20 20" aria-hidden="true"><path d="M3 10h13M11 4.5l5.5 5.5-5.5 5.5" stroke="currentColor" stroke-width="1.8" fill="none"/></svg>';
const check='<svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><path d="M2.5 8.5l3.5 3.5 7.5-8" stroke="currentColor" stroke-width="2" fill="none"/></svg>';
const KEYS=['f','a','e','o','v','n'];
const VW=o=>o==='ES'||o==='GQ'?'visado':'visa';
const IMG={US:'us',FR:'fr',GB:'gb',JP:'jp',IT:'it',ES:'es',MX:'mx',PE:'pe',BR:'br',AU:'au',TH:'th',CA:'ca',PT:'pt',DE:'de',CN:'cn',AR:'ar',CO:'co'};
for(const c of 'tr ma eg id vn in lk jo ae kr cu do ke tz tn nz mv sg my ph kh np sn za qa cv pa cl ec cr uy py bo gt gr nl ch at be bg hr cy cz dk ee fi hu ie is lv lt lu mt no pl ro sk si se ad al me rs ba ge am om mc hn sv ni uz tw mu sc et bb bn bw by bz gh il jm kg kz la lb md mg mn na rw ug zw ag az bd bs bt dz fj gm kw lc mz tt ve vu'.split(' '))IMG[c.toUpperCase()]=c;
const img=c=>IMG[c]?`img/${IMG[c]}.jpg`:null;
const GIMG={'visa-americana-negada':'us','visa-integrity-fee':'us-skyline','cuanto-cuesta-visa-americana':'us','visa-americana-peru':'us','visa-americana-ecuador':'us','cita-visa-americana':'us','eta-canada-mexico':'ca','visa-americana-mexico':'mx','visa-americana-colombia':'co','ds-160':'us','esta-precio':'us-skyline','etias':'fr','china-sin-visado':'cn','reino-unido-eta':'gb','canada-eta':'ca','webs-oficiales':'avion','visado-schengen':'es'};
const counts=o=>{const c={};let t=0;for(const d of DESTS){if(d===o)continue;const k=st(REQ[o][d])[1];c[k]=(c[k]||0)+1;t++}return [c,t]};
const label=(o,d)=>{const s=st(REQ[o][d]);return `<span class="tag"><i class="sq s-${s[1]}"></i>${esc(s[0])}</span>`};

function heroSearch(o,d){
 return `<form id="search" class="search" aria-label="Consultar requisitos">
 <label for="selO">Tu nacionalidad<select id="selO">${opt(origSorted,o)}</select></label>
 <label for="selD">Tu destino<select id="selD">${opt(DESTS.filter(c=>c!==o),d)}</select></label>
 <button type="submit">Consultar requisitos ${arrow}</button></form>`}
function bindPass(){
 const f=$('#search');if(!f)return;
 $('#selO').addEventListener('change',()=>{const o=$('#selO').value,d=$('#selD').value;$('#selD').innerHTML=opt(DESTS.filter(c=>c!==o),d===o?'US':d);setOrigin(o);paintHome(o)});
 f.addEventListener('submit',e=>{e.preventDefault();go(pairLink($('#selO').value,$('#selD').value))});
}

const MOS=[['US','big'],['JP',''],['FR',''],['PE','wide'],['GB',''],['IT',''],['MX',''],['CN',''],['BR','wide'],['CA',''],['AU','']];
const mosaic=o=>MOS.filter(([d])=>d!==o).map(([d,c])=>`<a class="ph ${c}" href="${pairLink(o,d)}"><img src="${img(d)}" sizes="${c==="big"?"(max-width:700px) 100vw, 50vw":"(max-width:700px) 100vw, 25vw"}" alt="" loading="lazy"><h3>${esc(nm(d))}</h3>${label(o,d)}</a>`).join('');

function home(){
 const d0=origin==='US'?'ES':'US';const [c,t]=counts(origin);
 return `<section class="ah"><div class="wrap ahc">
   <p class="ah-k">Requisitos de entrada para viajeros hispanohablantes</p>
   <h1>Todo lo que te piden para entrar en otro país.</h1>
   <p class="ah-s">Te lo contamos claro, con la fuente oficial al lado. Para 20 nacionalidades, gratis y sin intermediarios.</p>
   ${heroSearch(origin,d0)}
   <div class="quick"><span>Más consultado:</span><a href="#ruta-es-us">ESTA Estados Unidos</a><a href="#ruta-mx-es">México a España</a><a href="#ruta-es-gb">ETA Reino Unido</a><a href="#guia-etias">ETIAS</a><a href="#ruta-es-cn">China sin visado</a></div>
  </div>
  <div class="ah-img"><img class="bg" src="img/hero.jpg" alt="Amigos mirando la ciudad al atardecer" fetchpriority="high"></div>
  <div class="wrap"><div class="hstats"><div><b class="num">20</b>nacionalidades</div><div><b class="num">${DESTS.length}</b>destinos</div><div><b class="num">${ORIG.length*(DESTS.length-1)}</b>combinaciones</div><div><b>0 €</b>por consultar</div></div></div>
 </section>

 <section class="tiles">
  ${[['us','Estados Unidos','ESTA a 40,62 $. Vale dos años.','#ruta-es-us','Ver requisitos','full'],
     ['gb','Reino Unido','ETA a 20 £. Sin ella no embarcas.','#ruta-es-gb','Ver requisitos',''],
     ['ca','Canadá','eTA a 7 CAD. Hasta cinco años.','#ruta-es-ca','Ver requisitos',''],
     ['fr','Europa','ETIAS: aún no se pide. Costará 20 €.','#guia-etias','Leer la guía',''],
     ['cn','China','30 días sin visado. Hasta el 31/12/2028.','#ruta-es-cn','Ver requisitos','']]
   .map(([im,t,d,h,l,c])=>`<a class="tile${c?' t-'+c:''}" href="${h}"><img src="img/${im}.jpg" sizes="${c?'100vw':'(max-width:800px) 100vw, 50vw'}" alt="" loading="lazy"><div class="tc"><h2>${t}</h2><p>${d}</p><span class="lk">${l} <i aria-hidden="true">›</i></span></div></a>`).join('')}
  <p class="tnote">Con pasaporte español. Tasas de los gobiernos, comprobadas el ${REV}.</p>
 </section>

 <section class="band hdest"><div class="wrap">
  <div class="sh rv"><div><p class="eyebrow">Destinos populares</p><h2>¿Adónde vas?</h2></div>
   <label class="inline-sel" for="mosO">Requisitos para pasaporte de<select id="mosO">${opt(origSorted,origin)}</select></label></div>
  <div class="mosaic" id="mosaic">${mosaic(origin)}</div>
  <p style="margin-top:28px"><a class="arrow" href="#destinos" id="allLink">Ver los ${DESTS.length} destinos ${arrow}</a></p>
 </div></section>

 ${cambiosHome()}
 <section class="band hkit" style="padding-top:0"><div class="wrap">${kit(null,null,'wide')}</div></section>
 ${becasHome()}

 <section class="band nomob"><div class="wrap split">
  <div class="photo rv"><img class="par2" src="img/gente.jpg" alt="Viajera sonriendo en una estación" loading="lazy"><div class="over"><b class="num">0</b><span>datos personales que te pedimos. Solo información.</span></div></div>
  <div><p class="eyebrow">Cómo funciona</p><h2>Tres pasos y sabes qué hacer.</h2><p class="lead">Sin registros. Sin recargos.</p>
   <div class="how">
    <div class="howc rv"><i>${ico('pas')}</i><b>1</b><h3>Elige pasaporte y destino</h3></div>
    <div class="howc rv"><i>${ico('doc')}</i><b>2</b><h3>Lee tu ficha</h3></div>
    <div class="howc rv"><i>${ico('web')}</i><b>3</b><h3>Hazlo en la web oficial</h3></div>
   </div></div>
 </div></section>

 <section class="band nomob" style="background:var(--soft)"><div class="wrap">
  <div class="sh rv"><div><p class="eyebrow">La fuerza de tu pasaporte</p><h2 id="pwT"></h2></div><label class="inline-sel" for="pwO">Pasaporte de<select id="pwO">${opt(origSorted,origin)}</select></label></div>
  <div class="power" id="pw"></div>
  <p class="src" style="margin-top:20px">Datos orientativos. <a href="#destinos" id="pwL">Ver la lista completa</a></p>
 </div></section>

 <section class="band nomob"><div class="wrap">
  <div class="sh rv"><div><p class="eyebrow">Guías</p><h2>Lo último en visados.</h2></div><a class="arrow" href="#guias">Todas las guías ${arrow}</a></div>
  <div class="ed">
   ${leadStory(GUIDES[0])}
   <div>${GUIDES.slice(1,5).map(sideStory).join('')}</div>
  </div></div></section>

 <section class="band hblog" style="padding-top:0"><div class="wrap">
  <div class="sh rv"><div><p class="eyebrow">Blog</p><h2>Para leer antes de hacer la maleta.</h2></div><a class="arrow" href="#blog">Todo el blog ${arrow}</a></div>
  <div class="gcards">${POSTS.slice(0,3).map(bCard).join('')}</div>
 </div></section>

 <section class="band nomob" style="padding-top:0"><div class="wrap">
  <div class="sh rv"><div><p class="eyebrow">Herramientas gratuitas</p><h2>Planifica sin sorpresas.</h2></div><a class="arrow" href="#herramientas">Todas las herramientas ${arrow}</a></div>
  ${toolCards()}
 </div></section>

 <section class="band nomob" style="padding-top:0"><div class="wrap faq">
  <div><p class="eyebrow">Preguntas frecuentes</p><h2>Sin letra pequeña.</h2></div>
  <div>${faq([['¿Victyc tramita visados?','No. Somos una web informativa. No pedimos pasaportes, DNI ni datos de viaje, y no hacemos trámites por nadie. Te enlazamos a la web oficial para que lo hagas tú.'],
  ['¿De dónde salen los datos?','Los precios y condiciones marcados como verificados salen de webs oficiales de gobiernos, con fecha de revisión. El requisito general para cada combinación de países sale de un conjunto de datos público y lo marcamos como orientativo hasta verificarlo.'],
  ['¿Qué significa «pendiente de verificar»?','Que todavía no hemos comprobado ese dato en una fuente oficial. Úsalo como orientación y confírmalo en la web del gobierno de destino o en tu Ministerio de Exteriores.'],
  ['¿Cobráis algo?','No. La información es gratuita. La web se mantiene con publicidad y con enlaces de afiliado, siempre con un aviso de que podemos recibir una comisión.'],
  ['¿Los enlaces de afiliado cambian lo que contáis?','No. Una comisión nunca cambia el contenido de una ficha ni el orden de la información oficial, que siempre va primero.']])}</div>
 </div></section>`}
const leadStory=g=>`<a class="lead-story rv" href="#guia-${g.id}"><div class="im"><img src="img/${GIMG[g.id]}.jpg" alt="" loading="lazy"></div><h3>${esc(g.t)}</h3><p>${esc(g.d)}</p></a>`;
const sideStory=g=>`<a class="side-story rv" href="#guia-${g.id}"><div class="im"><img src="img/${GIMG[g.id]}.jpg" alt="" loading="lazy"></div><div><span class="meta">Guía · ${g.rev||REV}</span><h3>${esc(g.t)}</h3><p>${esc(g.d)}</p></div></a>`;
const faq=list=>list.map(([q,a])=>`<details class="acc"><summary>${esc(q)}<i aria-hidden="true"></i></summary><div class="body"><p>${esc(a)}</p></div></details>`).join('');

function paintHome(o){
 const m=$('#mosaic');if(m)m.innerHTML=fix(mosaic(o));
 ['#mosO','#pwO','#selO'].forEach(s=>{const e=$(s);if(e&&e.value!==o)e.value=o});
 const al=$('#allLink');if(al)al.href=BASE?H2P('destinos-'+o.toLowerCase()):'#destinos-'+o.toLowerCase();
 if(!$('#pw'))return;const [c]=counts(o);
 const free=(c.f||0)+(c.o||0),easy=(c.a||0)+(c.e||0),visa=(c.v||0)+(c.n||0);
 $('#pwT').textContent=`Con pasaporte de ${nm(o)}, ${free} países te abren la puerta sin visado previo.`;
 $('#pw').innerHTML=[[free,'Sin visado o con visado a la llegada','f'],[easy,'Con autorización o e-Visa online','a'],[visa,'Con visado de embajada o sin acceso','v']].map(([n,l,k])=>`<div><b class="num" data-n="${n}">0</b><span><i class="sq s-${k}"></i>${l}</span></div>`).join('');
 $('#pwL').href=BASE?H2P('destinos-'+o.toLowerCase()):'#destinos-'+o.toLowerCase();
 document.querySelectorAll('#pw b').forEach(b=>{const n=+b.dataset.n,t0=performance.now();const step=t=>{const k=Math.min(1,(t-t0)/1000);b.textContent=Math.round(n*(1-(1-k)**3));if(k<1)requestAnimationFrame(step)};requestAnimationFrame(step)});
}

/* Embajada y consulados de España en cada país hispanohablante, y dónde se presenta el visado Schengen de España (exteriores.gob.es, consultado el 24/12/2026) */
const MIS_REV='24/12/2026',MIS_EXT='https://www.exteriores.gob.es/';
const MIS_ES={AR:['buenosaires','buenosaires Buenos Aires|bahiablanca Bahía Blanca|cordoba Córdoba|mendoza Mendoza|rosario Rosario'],BO:['lapaz','santacruzdelasierra Santa Cruz de la Sierra'],CL:['santiagodechile','santiagodechile Santiago de Chile'],CO:['bogota','bogota Bogotá|cartagenadeindias Cartagena de Indias'],CR:['sanjosedecostarica',''],CU:['lahabana','lahabana La Habana'],EC:['quito','quito Quito|guayaquil Guayaquil'],SV:['sansalvador',''],GT:['guatemala',''],HN:['tegucigalpa',''],MX:['mexico','mexico Ciudad de México|guadalajara Guadalajara|monterrey Monterrey'],NI:['managua',''],PA:['panama',''],PY:['asuncion',''],PE:['lima','lima Lima'],DO:['santodomingo','santodomingo Santo Domingo'],UY:['montevideo','montevideo Montevideo'],VE:['caracas','caracas Caracas'],GQ:['malabo','bata Bata']};
const MIS_LUG=(m,c,n)=>`${MIS_EXT}${m}/es/ServiciosConsulares/Paginas/index.aspx?scco=${encodeURIComponent(c)}&scd=${n}&scca=Visados&scs=${encodeURIComponent('Lugar de presentación de solicitudes de visado')}`;
const MIS_SV={EC:['Centro de visados BLS International, en Quito y en Guayaquil. Los visados Schengen se tramitan solo allí.',[['Consulado en Quito',MIS_LUG('Consulados/quito','Ecuador',234)],['Consulado en Guayaquil',MIS_LUG('Consulados/guayaquil','Ecuador',149)]]],
 BO:['Centro de visados BLS International, en La Paz y en Santa Cruz de la Sierra. La cita se pide en su web.',[['bolivia.blsspainvisa.com','https://bolivia.blsspainvisa.com'],['Embajada en La Paz',MIS_LUG('Embajadas/lapaz','Bolivia',168)],['Consulado en Santa Cruz',MIS_LUG('Consulados/santacruzdelasierra','Bolivia',256)]]],
 DO:['Centro de visados BLS International, en Santo Domingo (Piantini).',[['do.blsspainvisa.com','https://do.blsspainvisa.com'],['Consulado en Santo Domingo',MIS_LUG('Consulados/santodomingo','República Dominicana',262)]]],
 CU:['Centro de Solicitud de Visados para España en Cuba, en Miramar-Playa (La Habana). Allí también se recogen el pasaporte y la resolución.',[['spainvisa-cuba.com','https://www.spainvisa-cuba.com/'],['Consulado en La Habana',MIS_LUG('Consulados/lahabana','Cuba',166)]]],
 GQ:['Centro de visados BLS International, en Malabo y en Bata. Se puede entregar la solicitud sin cita previa.',[['gq.blsspainvisa.com','https://gq.blsspainvisa.com/spanish/index.php'],['Embajada en Malabo',MIS_LUG('Embajadas/malabo','Guinea Ecuatorial',184)]]]};
const misBox=o=>{const m=MIS_ES[o];if(!m)return '';const c=m[1]?m[1].split('|').map(x=>{const i=x.indexOf(' ');return [x.slice(0,i),x.slice(i+1)]}):[];
 return `<details class="acc docs"><summary>Embajada y consulados de España en ${esc(nm(o))}<i aria-hidden="true"></i></summary><div class="body"><ul><li><a href="${MIS_EXT}Embajadas/${m[0]}/es/Paginas/index.aspx" rel="noopener">Embajada de España en ${esc(nm(o))}</a></li>${c.map(([s,n])=>`<li><a href="${MIS_EXT}Consulados/${s}/es/Paginas/index.aspx" rel="noopener">Consulado de España en ${esc(n)}</a></li>`).join('')}</ul><p class="src">Direcciones, horarios y citas en cada web. Fuente: Ministerio de Asuntos Exteriores de España, consultado el ${MIS_REV}.</p></div></details>`};
/* Otros destinos: dónde se presenta el visado Schengen (webs oficiales de cada país, consultadas el 24/12/2026) */
const FRV='https://france-visas.gouv.fr/es/';
const SV_D={ES:MIS_SV,
 FR:{EC:['Con cita en VFS Global, en Quito. Antes se rellena la solicitud en France-Visas. Francia también tramita aquí los visados de corta estancia para Bélgica.',[['France-Visas, Ecuador',FRV+'equateur'],['VFS Global','https://visa.vfsglobal.com/ecu/es/fra']]],
  BO:['Francia no los tramita en Bolivia: se presentan en el centro BLS de España, en La Paz o en Santa Cruz según tu departamento.',[['France-Visas, Bolivia',FRV+'bolivie'],['bolivia.blsspainvisa.com','https://bolivia.blsspainvisa.com']]],
  CU:['En el servicio de visados de la Embajada de Francia en La Habana (Miramar, Playa), con cita. La tasa se paga en euros y en efectivo.',[['France-Visas, Cuba',FRV+'cuba']]],
  DO:['En el servicio de visados de la Embajada de Francia en Santo Domingo (Piantini), con cita. La tasa se paga en pesos dominicanos y en efectivo.',[['France-Visas, República Dominicana',FRV+'dominicaine-republique']]],
  GQ:['En el servicio de visados de la Embajada de Francia en Malabo, con cita, de lunes a jueves. La tasa se paga en francos CFA y en efectivo.',[['France-Visas, Guinea Ecuatorial',FRV+'guinee-equatoriale']]]},
 DE:{EC:['En la Embajada de Alemania en Quito, con cita en línea. También tramita los visados para Austria.',[['Embajada de Alemania en Quito','https://quito.diplo.de/ec-es/service/visa-einreise/2809692-2809692']]],
  BO:['En la Embajada de Alemania en La Paz, con cita en su sistema de reservas.',[['Embajada de Alemania en La Paz','https://la-paz.diplo.de/bo-es/service/2480790-2480790']]]},
 IT:{EC:['En persona y con cita. Además de la tasa se paga el servicio de VFS Global.',[['Embajada de Italia en Quito, visado de turismo','https://ambquito.esteri.it/wp-content/uploads/2026/06/visa_de_turismo.pdf']]]},
 AT:{EC:['En la Embajada de Alemania en Quito, que tramita los visados para Austria.',[['Embajada de Alemania en Quito','https://quito.diplo.de/ec-es/service/visa-einreise/2809692-2809692']]]},
 BE:{EC:['La Embajada de Francia en Quito tramita los visados de corta estancia para Bélgica, con cita en VFS Global.',[['France-Visas, Ecuador',FRV+'equateur']]]}};
const NLW='https://www.netherlandsworldwide.nl/visa-the-netherlands/schengen-visa/apply-';
Object.assign(SV_D.DE,{CU:['En la Embajada de Alemania en La Habana, con cita. En temporada alta (mayo a agosto) la espera puede pasar de 2 meses.',[['Embajada de Alemania en La Habana','https://havanna.diplo.de/cu-es/service/visa-einreise/2080056-2080056']]],
 DO:['En la Embajada de Alemania en Santo Domingo, con cita en su sistema de reservas.',[['Embajada de Alemania en Santo Domingo','https://santo-domingo.diplo.de/do-es/service/visa-einreise/2039734-2039734']]]});
Object.assign(SV_D.IT,{BO:['En la Embajada de Italia en La Paz. La cita se pide enviando el formulario firmado a lapaz.citavisaturismo@esteri.it, como pronto 6 meses antes del viaje.',[['Embajada de Italia en La Paz','https://amblapaz.esteri.it/wp-content/uploads/2026/07/Instrucciones-para-solicitud-de-cita-Visa-Corta-Duracion.pdf']]],
 CU:['En la Embajada de Italia en La Habana, en persona y con cita reservada en Prenot@mi. La tasa se paga en efectivo el día de la cita.',[['Embajada de Italia en La Habana','https://amblavana.esteri.it/wp-content/uploads/2025/08/Visado-por-Turismo.pdf']]]});
SV_D.NL={CU:['En la Embajada de los Países Bajos en La Habana.',[['NetherlandsWorldwide, Cuba',NLW+'cuba']]],DO:['En el centro de VFS Global en Santo Domingo.',[['NetherlandsWorldwide, República Dominicana',NLW+'dominican-republic']]]};
SV_D.CH={EC:['En la Embajada de Suiza en Quito. La solicitud y la cita se hacen en línea en swiss-visa.ch.',[['Embajada de Suiza en Ecuador','https://www.schweiz-ecuador.eda.admin.ch/es/donde-presentar-mi-solicitud-de-visado-schengen']]],
 DO:['En la Embajada de Suiza en Santo Domingo, en persona. La cita es gratuita y se reserva en swiss-visa.ch.',[['Embajada de Suiza en República Dominicana','https://www.schweiz-dominikanischerepublik.eda.admin.ch/es/donde-presentar-mi-solicitud-de-visado-schengen']]]};
/* España tramita el visado Schengen de otros países (acuerdos de representación, exteriores.gob.es, 24/12/2026) */
const MIS_EST=(m,c,n)=>MIS_LUG(m,c,n).replace(encodeURIComponent('Lugar de presentación de solicitudes de visado'),encodeURIComponent('Visado de estancia (visado Schengen)'));
const REP_ES={EC:[['LT FI NL','España lo tramita en sus centros BLS de Quito y Guayaquil.',[['Consulado de España en Quito',MIS_EST('Consulados/quito','Ecuador',234)],['Consulado de España en Guayaquil',MIS_EST('Consulados/guayaquil','Ecuador',149)]]],['GR MT LU PT','El Consulado de España en Quito tramita este visado. Se presenta en el centro BLS de Quito.',[['Consulado de España en Quito',MIS_EST('Consulados/quito','Ecuador',234)]]]],
 BO:[['AT BE FR GR HU LT PT NL CH','España lo tramita en sus centros BLS de La Paz y Santa Cruz, según tu departamento.',[['Embajada de España en La Paz',MIS_EST('Embajadas/lapaz','Bolivia',168)],['bolivia.blsspainvisa.com','https://bolivia.blsspainvisa.com']]],['LV LU CZ','Lo tramita la Embajada de España en La Paz, también para quien vive en Santa Cruz. Se presenta en el centro BLS.',[['Embajada de España en La Paz',MIS_EST('Embajadas/lapaz','Bolivia',168)],['bolivia.blsspainvisa.com','https://bolivia.blsspainvisa.com']]]],
 CU:[['BE LU MT','España lo tramita en el Centro de Solicitud de Visados para España en Cuba, en Miramar-Playa.',[['Consulado de España en La Habana',MIS_EST('Consulados/lahabana','Cuba',166)],['spainvisa-cuba.com','https://www.spainvisa-cuba.com/']]]],
 DO:[['CZ GR LT MT PT SE','España lo tramita en el centro BLS de Santo Domingo.',[['Consulado de España en Santo Domingo',MIS_EST('Consulados/santodomingo','República Dominicana',262)],['do.blsspainvisa.com','https://do.blsspainvisa.com']]]],
 GQ:[['BE CZ DE GR IT LU NL AT PT SI SE','España lo tramita en el centro BLS de Malabo o de Bata.',[['Embajada de España en Malabo',MIS_EST('Embajadas/malabo','Guinea Ecuatorial',184)],['gq.blsspainvisa.com','https://gq.blsspainvisa.com/spanish/index.php']]]]};
const repES=(o,d)=>{const r=(REP_ES[o]||[]).find(x=>x[0].split(' ').includes(d));return r?[r[1],r[2]]:null};
/* Declaración de entrada en Portugal (AIMA, comprobado el 31/12/2026) */
const PT_DECL='Si llegas a Portugal desde otro país Schengen (por ejemplo, con escala en Madrid) y no te alojas en un hotel o similar, tienes 3 días hábiles para presentar la declaración de entrada ante la PSP o la GNR.';
const PT_SRC=['AIMA: declaración de entrada (en portugués)','https://aima.gov.pt/media/pages/documents/cb10fe945f-1742142374/assuntos-gerais-_pt.pdf'];
const svBox=(o,d)=>{const v=(SV_D[d]||{})[o]||repES(o,d);return v?`<div class="note"><b>Dónde se presenta en ${esc(nm(o))}</b>${esc(v[0])} ${v[1].map(([a,u])=>`<a href="${esc(u)}" rel="noopener">${esc(a)}</a>`).join(' · ')}</div>`:''};
/* Franquicias de aduana al entrar en la UE desde fuera (Tu Europa, comprobado el 21/09/2026) */
const ADU_SRC=[['Tu Europa, alcohol, tabaco e impuestos especiales','https://europa.eu/youreurope/citizens/travel/carry/alcohol-tobacco-cash/index_es.htm'],['Tu Europa, viajar con dinero en efectivo','https://europa.eu/youreurope/citizens/travel/carry/carrying-cash/index_es.htm']];
const aduana=d=>`<details class="acc docs"><summary>Qué puedes llevar en la maleta (aduana)<i aria-hidden="true"></i></summary><div class="body"><ul><li><b>Compras y regalos:</b> hasta 430 € por persona si llegas en avión o barco, 300 € por tierra. Algunos países fijan 150 € para menores de 15 años.</li><li><b>Tabaco:</b> hasta 200 cigarrillos, 100 puritos, 50 puros o 250 g de tabaco. Por tierra o mar, algunos países bajan a 40 cigarrillos.</li><li><b>Alcohol:</b> 4 litros de vino, 16 de cerveza y, además, 1 litro de bebidas de más de 22° o 2 litros de vino espumoso o generoso.</li><li><b>Menores de 17 años:</b> sin franquicia de tabaco ni alcohol.</li><li><b>Dinero en efectivo:</b> si llevas 10.000 € o más, o su valor en otra moneda, tienes que declararlo en la aduana.</li></ul>${srcList(ADU_SRC)}<p class="src">Normas comunes de la Unión Europea al llegar a ${esc(nm(d))} desde fuera de la UE.</p></div></details>`;
/* Respuesta directa a la pregunta que se busca en Google; solo en fichas verificadas */
const QA_ANS={f:'No.',a:'No hace falta visado, pero sí una autorización electrónica antes de viajar.',e:'Sí.',o:'Sí.',v:'Sí.'};
const qaLine=(o,d,s,ver,title)=>{if(!ver||!QA_ANS[s[1]])return '';const W=VW(o);const ans=ver===CAX?'Depende de cómo llegues y de tus visados anteriores.':QA_ANS[s[1]].replace('visado,',W+',');return `<p class="qa"><strong>¿Se necesita ${W} para viajar a ${esc(nm(d))} desde ${esc(nm(o))}?</strong> ${ans} ${esc(title)}.</p>`};
const fxPlane='<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M21 15.5v-2l-8-5V3.3a1.5 1.5 0 0 0-3 0v5.2l-8 5v2l8-2.5v5.3l-2 1.5V21l3.5-1 3.5 1v-1.5l-2-1.5v-5.3z"/></svg>';
/* Pasaje de embarque en la cabecera de cada ficha. Va en el HTML, no se añade después, para que la página no salte al cargar. */
function bpass(o,d,s){
 const tag={f:'Sin visado',a:'Autorización online',e:'e-Visa',o:'Visado a la llegada',v:'Visado',n:'No admitida',x:'—'}[s[1]]||'';const tg=d==='CA'&&s[1]==='v'&&CAX_SET.has(o)?'Visado o eTA':tag;
 return `<div class="bpass" aria-hidden="true"><div class="bp-c"><small>Desde</small><b>${esc(o)}</b><span>${esc(nm(o))}</span></div>
 <div class="bp-line"><i class="bp-plane">${fxPlane}</i></div>
 <div class="bp-c"><small>Hacia</small><b>${esc(d)}</b><span>${esc(nm(d))}</span></div>
 <div class="bp-stub"><small>Requisito</small><b>${esc(tg)}</b></div></div>`}
function route(o,d){
 const code=REQ[o]&&REQ[o][d];const s=st(code);const k=o+'-'+d;
 const pair=PAIR[k];const prog=getProg(o,d,s,code);
 const ver=pair&&pair.facts?pair:prog;
 const etias=(SCH.has(d)||d==='CY')&&!EU.has(o)&&s[1]==='f';
 const euMove=EU.has(o)&&(EU.has(d)||SCH.has(d));
 const title=ver?ver.full:s[0];
 const notes=[...((SEO_R[o+'-'+d]||{}).n||[]),...(prog&&prog.extra?[prog.extra]:[]),...(pair&&pair.notes?pair.notes:[]),...(d==='PT'&&!EU.has(o)&&ver?[PT_DECL]:[])];
 const srcs=[...(ver?ver.src:[]),...(pair&&pair.src&&pair!==ver?pair.src:[]),...(d==='PT'&&!EU.has(o)&&ver?[PT_SRC]:[])];
 const steps=(pair&&pair.steps)||(ver===SCHV?STEPS.sv:0)||STEPS[s[1]]||[];const schIn=SCH.has(d)&&!EU.has(o);const rev=(ver&&ver.rev)||REV;
 const others=ORIG.filter(x=>x!==o&&x!==d);
 const more=Object.keys(IMG).filter(x=>x!==o&&x!==d).slice(0,10);
 /* Destinos verificados siguientes en el orden alfabético: así cada ficha indexable recibe enlaces de otras del mismo pasaporte. */
 const verD=DESTS.filter(x=>x!==o&&REQ[o][x]&&(x===d||isIdx(o,x))),vi=verD.indexOf(d);
 const next=[...verD.slice(vi+1),...verD.slice(0,vi)].slice(0,12);if(next.length<12)next.push(...DESTS.filter(x=>x!==o&&REQ[o][x]&&isVer(o,x)&&!verD.includes(x)).slice(0,12-next.length));
 const rel=GUIDES.filter(g=>g.r.includes(k)||(ver&&ver.guide===g.id)||(etias&&g.id==='etias'));
 const im=img(d);
 return `<section class="phead${im?'':' plain'}">${im?`<img class="par" data-k=".2" src="${im}" alt="${esc(nm(d))}">`:''}<div class="wrap">
   <div class="crumbs"><a href="#inicio">Inicio</a>/<a href="#destinos-${o.toLowerCase()}">Desde ${esc(nm(o))}</a>/<span>${esc(nm(d))}</span></div>
   <p class="eyebrow" style="color:#ffb3a8">De ${esc(nm(o))} a</p><h1>${esc(nm(d))}</h1>
   <div class="verdict"><i class="sq s-${s[1]}"></i>${esc(title)}</div>
   ${bpass(o,d,s)}
  </div></section>
  <section class="band" style="padding-top:56px"><div class="wrap rgrid">
   <div>
    ${qaLine(o,d,s,ver,title)}
    ${ver?`<p class="badge ok">${check}Verificado en fuente oficial el ${rev}</p><div class="fstrip">${ver.facts.map(([a,b])=>`<div><b class="num${a.length>8?' lg':''}">${esc(a)}</b><span>${esc(b)}</span></div>`).join('')}</div>`
     :`<p class="badge pend">Pendiente de verificar</p><div class="note w"><b>Dato orientativo</b>Aún sin comprobar en fuente oficial. Confírmalo con la embajada de ${esc(nm(d))} antes de viajar.</div>`}
    ${ver?`<a class="official mob" href="${esc(ver.url)}" rel="noopener"><span>Ir a la web oficial<small>${esc(ver.urlName)}</small></span>${arrow}</a>`:''}
    <button type="button" class="btn prt" data-print>${ico('doc')}Imprimir o guardar en PDF</button>
    <details class="acc docs"><summary>Documentos que conviene llevar<i aria-hidden="true"></i></summary><div class="body"><ul><li>${schIn?'Pasaporte expedido en los últimos 10 años y válido al menos 3 meses después de tu salida.':`Pasaporte en vigor${o==='ES'&&(EU.has(d)||SCH.has(d))?' o DNI':''}.`}</li>${s[1]!=='f'&&s[1]!=='x'?`<li>La autorización o el visado aprobado, impreso o en el móvil.</li>`:''}<li>Billete de vuelta o de salida del país.</li><li>Reserva de alojamiento o carta de invitación.</li><li>${ver===SCHV?'Seguro médico de viaje obligatorio, con cobertura mínima de 30.000 €.':'Seguro de viaje: no siempre es obligatorio, pero es muy recomendable.'}</li></ul><p class="src">Lista general orientativa. Los documentos exactos los fija el país de destino.</p></div></details>
    ${EU.has(d)&&!EU.has(o)?aduana(d):''}
    ${d==='ES'?misBox(o):''}
    ${euMove?`<div class="note"><b>Libre circulación</b>Como ciudadano de la Unión Europea, viajas a este país con tu documento de identidad o pasaporte en vigor.</div>`:''}
    ${etias?`<div class="note"><b>ETIAS, cuando llegue</b>Hoy no se puede pedir. Costará 20 €. La Comisión Europea prevé que empiece en el segundo trimestre de 2027, sin día confirmado. <a href="#guia-etias">Leer la guía</a></div>`:''}
    ${notes.length?`<h2 class="h2s">Lo que tienes que saber</h2><ul style="padding-left:1.2em">${notes.map(n=>`<li style="margin-bottom:10px">${esc(n)}</li>`).join('')}</ul>`:''}
    ${steps.length?`<h2 class="h2s">Paso a paso</h2>${stepCards(steps)}`:''}
    ${ver&&schIn?dineroBox(d):''}
    ${ver===SCHV?svBox(o,d):''}
    ${ver&&d==='US'&&s[1]==='v'?espBox(o):''}
    ${s[1]!=='n'&&s[1]!=='x'?viajeBox(o,d):''}
    ${shortVid(k)}
    <div style="margin-top:36px">
    <details class="acc"${LV[d]?' open':''}><summary>¿Y si viajo por estudios o trabajo?<i aria-hidden="true"></i></summary><div class="body"><p>Esta ficha cubre viajes cortos de turismo o negocios. ${euMove?`Como ciudadano de la UE puedes estudiar, trabajar y vivir en ${esc(nm(d))} sin visado.`:`Para estudiar, trabajar o vivir en ${esc(nm(d))} hace falta un visado específico, que se pide en la embajada o el consulado.`}</p>${LV[d]&&!euMove?`${(()=>{const t=LV[d].types.find(t=>t.id==='vacaciones_trabajo');return t&&(t.eligible||[]).includes(o)?`<p><b>Buena noticia:</b> con pasaporte de ${esc(nm(o))} puedes pedir el visado de vacaciones y trabajo. <a href="${whLink(o,d)}">Ver tu Working Holiday</a></p>`:''})()}<p><a class="arrow" href="#visados-${d.toLowerCase()}">Ver visados de estudios, trabajo y residencia en ${esc(nm(d))} ${arrow}</a></p>`:''}</div></details>
    <details class="acc"><summary>Fuentes y fecha de revisión<i aria-hidden="true"></i></summary><div class="body">${srcList(srcs)}<p class="src">${ver?'':`Requisito general: <a href="${DATASET_URL}" rel="noopener">${esc(DATASET)}</a>. `}Ficha revisada el ${rev}.</p></div></details>
    </div>
    <p class="src" style="margin-top:22px">Información orientativa. Confírmala en la web oficial antes de viajar.</p>
    ${s[1]!=='n'&&s[1]!=='x'&&!(pair&&pair.steps)?segBox(ver===SCHV,o)+kit(o,d)+tiq(d,o):''}
   </div>
   <aside class="side">
    ${ver?`<a class="official dsk" href="${esc(ver.url)}" rel="noopener"><span>Ir a la web oficial<small>${esc(ver.urlName)}</small></span>${arrow}</a>`:`<div class="box"><h3>Dónde confirmarlo</h3><p style="font-size:15px;margin:0;color:var(--mute)">En la embajada o el consulado de ${esc(nm(d))} en ${esc(nm(o))}, y en las recomendaciones de viaje del Ministerio de Exteriores de ${esc(nm(o))}.</p></div>`}
    <div class="box mini"><h3>Consultar otra ruta</h3>${miniSearch(o,d)}</div>
    ${toolBox(routeTools(o,d,s[1]))}
    ${rel.length?`<div class="box"><h3>Guías relacionadas</h3>${rel.map(g=>`<p style="margin:0 0 12px"><a class="arrow" style="border:0" href="#guia-${g.id}">${esc(g.t)}</a></p>`).join('')}</div>`:''}
   </aside>
  </div></section>
  <section class="band" style="padding-top:0"><div class="wrap">
   <div class="sh"><div><p class="eyebrow">Sigue explorando</p><h2>Más destinos desde ${esc(nm(o))}.</h2></div><a class="arrow" href="#destinos-${o.toLowerCase()}">Ver los ${DESTS.length-1} ${arrow}</a></div>
   <div class="rail">${more.map(x=>`<a class="ph" href="${pairLink(o,x)}"><img src="${img(x)}" sizes="340px" alt="" loading="lazy"><h3>${esc(nm(x))}</h3>${label(o,x)}</a>`).join('')}</div>
   <div class="links" style="margin-top:28px">${next.map(x=>{const t=st(REQ[o][x]);return `<a href="${pairLink(o,x)}"><i class="sq s-${t[1]}"></i>${esc(nm(x))}<em>${t[2]?t[2]+' días':short[t[1]]}</em></a>`}).join('')}</div>
   <div class="sh" style="margin-top:56px"><h3 style="font-size:28px;margin:0">Viajar a ${esc(nm(d))} desde otros países</h3>${HUB.includes(d)?`<a class="arrow" href="#viajar-a-${d.toLowerCase()}">¿Necesitas visa para ${esc(nm(d))}? Tabla completa ${arrow}</a>`:''}</div>
   <div class="links">${others.map(x=>{const t=st(REQ[x][d]);return `<a href="${pairLink(x,d)}"><i class="sq s-${t[1]}"></i>${esc(nm(x))}<em>${t[2]?t[2]+' días':short[t[1]]}</em></a>`}).join('')}</div>
  </div></section>`}

/* Dinero que cada país Schengen puede pedir en la frontera (lista de la Comisión Europea, 08/06/2026). Lo usan las fichas, /viajar-a-xx/ y el artículo del blog. */
const DINERO_UE=[['DE','45 €',''],['BE','95 € en hotel','45 € si te aloja un particular'],['BG','50 €','Mínimo 500 € por estancia'],['HR','70 €','30 € con reserva turística o carta de garantía'],['DK','350 DKK',''],['SK','56 €',''],['SI','70 €','35 € los menores que van con sus padres'],['ES','122,10 € hasta el 31/12/2026; 128,60 € desde el 1/1/2027','Mínimo por persona: 1.098,90 € hasta el 31/12/2026 y 1.157,40 € desde el 1/1/2027 (2027: cálculo de Victyc)'],['EE','70 €',''],['FI','50 €','Se valora caso por caso; aparte, billete de salida y alojamiento'],['FR','65 € con hotel reservado','120 € sin reserva; 32,50 € si te aloja un particular'],['GR','50 €','300 € para estancias de hasta 5 días; 25 € al día los menores'],['HU','40 €',''],['IS','8.000 ISK','Más 40.000 ISK por entrada'],['IT','269,60 € en total','Cantidad fija para 1 a 5 días. Para más días, consulta la web oficial'],['LV','14 €','Para más de 30 días, al menos 700 €'],['LI','100 CHF','30 CHF los estudiantes'],['LT','50 €',''],['LU','67 €',''],['MT','48 €',''],['NO','1.300 NOK sin alojamiento','300 NOK con alojamiento pagado o en casa de alguien'],['NL','55 €',''],['PL','75 PLN','300 PLN para estancias de hasta 4 días'],['PT','40 €','Más 75 € por cada entrada'],['CZ','1.565 CZK','Hasta 30 días; la mitad para menores de 18 años'],['RO','50 €','Mínimo 500 € por estancia'],['SE','700 SEK','Desde el 15/04/2026'],['CH','100 CHF','30 CHF los estudiantes']];
const DINERO_SRC='https://home-affairs.ec.europa.eu/document/download/9bf9a98f-3bd1-4e14-9b39-c9087a08a32f_en?filename=Reference_amounts_table.pdf';
function dineroBox(d){
 const x=DINERO_UE.find(r=>r[0]===d);if(!x&&d!=='AT')return '';
 return `<h2 class="h2s">¿Cuánto dinero piden para entrar en ${esc(nm(d))}?</h2><p>${x?`${/total/.test(x[1])?'Por persona':'Por persona y día'}: <strong>${x[1]}</strong>.${x[2]?` ${x[2]}.`:''}`:'Austria no publica una cifra: decide caso por caso.'} No siempre lo piden, pero en la frontera pueden pedirte que lo demuestres.</p><p><a class="arrow" href="#blog-dinero-para-entrar-en-europa">Comparar con otros países de Europa ${arrow}</a></p><p class="src">Fuente: <a href="${DINERO_SRC}" rel="noopener">Comisión Europea, cantidades de referencia</a> (08/06/2026).${d==='ES'?` ${CALC_2027}`:''}</p>`}

/* Páginas por destino (25/12/2026): «¿Necesitas visa para viajar a X?» con todas las nacionalidades hispanohablantes.
   Responden a las búsquedas genéricas («necesito visa para ir a España», «visa Portugal»). Solo se indexan si la mayoría de fichas están verificadas. */
const HUB=[...SCH,'US','CA','GB','JP','AU','CN','KR'].filter(d=>DESTS.includes(d));
const hubOk=d=>ORIG.filter(o=>o!==d&&isVer(o,d)).length*2>ORIG.filter(o=>o!==d).length;
function hubIntro(d,g){
 const n=esc(nm(d)),L=a=>a.map(o=>esc(nm(o))).join(', ').replace(/, ([^,]*)$/,' y $1');
 const free=g.f||[],need=[...(g.v||[]),...(g.e||[]),...(g.o||[])],auth=g.a||[];
 const p=[];
 if(SCH.has(d)){p.push(`${n} forma parte del espacio Schengen: las reglas de entrada son las mismas que en los otros ${SCH.size-1} países del área, y los días que pases en cualquiera de ellos cuentan juntos.`);
  if(free.length)p.push(`Con pasaporte de ${L(free)} entras por turismo <strong>sin visa</strong> hasta <strong>90 días en cualquier periodo de 180</strong>. Te pueden pedir en la frontera billete de vuelta, alojamiento y medios económicos.`);
  if(free.length)p.push('La autorización ETIAS todavía no se pide y costará 20 €. La Comisión Europea prevé que empiece en el segundo trimestre de 2027, sin día confirmado. <a href="#guia-etias">Qué es ETIAS</a>.');
  if(need.length)p.push(`Con pasaporte de ${L(need)} necesitas un <strong>visado Schengen</strong> (tipo C) antes de viajar: se pide en el consulado de ${n} con cita, cuesta 90 € y exige un seguro médico de al menos 30.000 €.`);
  if(d!=='ES')p.push('Los españoles viajan con DNI o pasaporte y sin límite de días, por la libre circulación de la Unión Europea.');}
 else{
  const pr=PROG[d];
  if(free.length)p.push(`Con pasaporte de ${L(free)} entras por turismo <strong>sin visa</strong>.`);
  if(auth.length)p.push(`Con pasaporte de ${L(auth)} no hace falta visa, pero sí una <strong>autorización electrónica${pr?` (${esc(pr.name)})`:''}</strong> que se pide en línea antes de volar${pr&&pr.facts[0]?`: ${esc(pr.facts[0][0])}, ${esc(pr.facts[0][1].toLowerCase())}`:''}.`);
  if(need.length)p.push(`Con pasaporte de ${L(need)} necesitas <strong>visa</strong>, que se tramita en la embajada o el consulado de ${n}${(g.e||[]).length?' (en algunos casos, en línea)':''}.`);}
 if(LV[d])p.push(`Para estudiar, trabajar o vivir en ${n} hace falta otro visado: los tienes en <a href="#visados-${d.toLowerCase()}">visados de larga estancia en ${n}</a>.`);
 return p.map(x=>`<p>${x}</p>`).join('')}
const hubLead=(g,t)=>{const f=(g.f||[]).length,a=(g.a||[]).length,v=t-f-a-(g.n||[]).length;return f===t?`Las ${t} nacionalidades hispanohablantes entran sin visa por turismo.`:[f?`${f} de ${t} nacionalidades hispanohablantes entran sin visa`:`Ninguna nacionalidad hispanohablante entra sin trámite previo`,a?`${a} necesita${a>1?'n':''} una autorización electrónica`:'',v>0?`${v} necesita${v>1?'n':''} visa`:''].filter(Boolean).join(', ').replace(/, ([^,]*)$/,' y $1')+'.'};
function hubView(d){
 const os=origSorted.filter(o=>o!==d),im=img(d),n=esc(nm(d));
 const g={};for(const o of os){const k=st(REQ[o][d])[1];(g[k]=g[k]||[]).push(o)}
 const nv=os.filter(o=>isVer(o,d)).length,ok=hubOk(d);
 const rel=GUIDES.filter(x=>x.r.some(r=>r.endsWith('-'+d))||(PROG[d]&&PROG[d].guide===x.id)||(SCH.has(d)&&(x.id==='visado-schengen'||x.id==='etias')));
 const rows=os.map(o=>{const s=st(REQ[o][d]),v=isVer(o,d);return `<tr data-h="${pairLink(o,d)}"><td><a href="${pairLink(o,d)}">${esc(nm(o))}</a></td><td><span class="req"><i class="sq s-${s[1]}"></i>${esc(EU.has(o)&&(EU.has(d)||SCH.has(d))?'Libre circulación (UE)':ST[s[1]]?ST[s[1]][0]:s[0])}</span></td><td class="hide num">${s[2]?s[2]+' días':'—'}</td><td class="hide">${v?'<span class="vf">Verificado</span>':'<span class="src">Orientativo</span>'}</td></tr>`}).join('');
 return `<section class="phead${im?'':' plain'}">${im?`<img class="par" data-k=".2" src="${im}" alt="${n}">`:''}<div class="wrap">
   <div class="crumbs"><a href="#inicio">Inicio</a>/<a href="#destinos">Destinos</a>/<span>Viajar a ${n}</span></div>
   <p class="eyebrow" style="color:#ffb3a8">Requisitos por nacionalidad</p><h1>¿Necesitas visa para viajar a ${n}?</h1>
   <p class="lead" style="color:#ffffffd0">${hubLead(g,os.length)} Busca la tuya en la tabla.</p>
  </div></section>
  <section class="band" style="padding-top:56px"><div class="wrap rgrid">
   <div>
    ${ok?`<p class="badge ok">${check}${nv} de ${os.length} fichas verificadas en fuente oficial</p>`:`<p class="badge pend">${nv} de ${os.length} fichas verificadas</p>`}
    <div class="fstrip">${KEYS.filter(k=>g[k]).map(k=>`<div><b class="num">${g[k].length}</b><span>${esc(ST[k][0])}</span></div>`).join('')}</div>
    <div class="hubtxt">${hubIntro(d,g)}</div>
    <h2 class="h2s">Requisito según tu pasaporte</h2>
    <table class="dt"><thead><tr><th>Nacionalidad</th><th>Requisito</th><th class="hide">Estancia sin visa</th><th class="hide">Ficha</th></tr></thead><tbody>${rows}</tbody></table>
    ${SCH.has(d)?dineroBox(d):''}
    ${SCH.has(d)?`<div class="note" style="margin-top:28px"><b>Cuenta tus días</b>Si entras sin visa, el límite es de 90 días en 180 en todo Schengen. <a href="#calculadora-schengen">Usa la calculadora Schengen</a> antes de comprar los billetes.</div>`:''}
    ${SCH.has(d)?`<p style="margin-top:18px">Si tu pasaporte no es de la UE, debe valer <strong>3 meses más</strong> que tu fecha de salida y tener <strong>menos de 10 años</strong>: <a href="#blog-pasaporte-validez-europa">comprueba la validez de tu pasaporte</a>.</p>`:''}
    <p class="src" style="margin-top:22px">${nv<os.length?`Fichas sin verificar: <a href="${DATASET_URL}" rel="noopener">${esc(DATASET)}</a>. `:''}«Verificado» indica que el requisito se ha comprobado en una fuente oficial, enlazada en cada ficha. Información orientativa: confírmala antes de viajar.</p>
   </div>
   <aside class="side">
    ${rel.length?`<div class="box"><h3>Guías relacionadas</h3>${rel.slice(0,6).map(x=>`<p style="margin:0 0 12px"><a class="arrow" style="border:0" href="#guia-${x.id}">${esc(x.t)}</a></p>`).join('')}</div>`:''}
    <div class="box mini"><h3>Consultar tu ruta</h3>${miniSearch(os.includes('MX')?'MX':os[0],d)}</div>
    ${toolBox(d==='US'?['espera-visa-americana','web-oficial']:SCH.has(d)?['calculadora-schengen','varios-paises']:['web-oficial','varios-paises'])}
   </aside>
  </div></section>
  <section class="band" style="padding-top:0"><div class="wrap">
   <h3 style="font-size:28px">Otros destinos</h3>
   <div class="links">${HUB.filter(x=>x!==d).map(x=>`<a href="#viajar-a-${x.toLowerCase()}">¿Visa para ${esc(nm(x))}?</a>`).join('')}</div>
  </div></section>`}

/* Visados de larga estancia: estudios, trabajo, residencia (datos en src/largas.json, revisados en fuentes oficiales) */
const LV=window.VICTYC_LARGAS||{};
const LV_C=Object.keys(LV).sort((a,b)=>coll.compare(nm(a),nm(b)));
const LV_T={estudios:'Estudios',trabajo:'Trabajo',trabajo_bluecard:'Tarjeta Azul UE',busqueda_empleo:'Buscar empleo',vacaciones_trabajo:'Vacaciones y trabajo',nomada_digital:'Nómada digital',residencia:'Vivir sin trabajar',familiar:'Familia y pareja',permanente:'Residencia permanente'};
/* Objetivos del buscador: verbo, tipos que incluye y color (cuadrado de la leyenda) */
const LV_G=[
 ['estudios','Estudiar',['estudios'],'#2f5fb3','Universidad, máster o cursos largos.'],
 ['trabajo','Trabajar',['trabajo','trabajo_bluecard','busqueda_empleo'],'#d6382b','Con contrato, oferta o buscando empleo.'],
 ['vacaciones_trabajo','Vacaciones y trabajo',['vacaciones_trabajo'],'#d98a1c','Working Holiday: un año para viajar y trabajar.'],
 ['nomada_digital','Teletrabajar',['nomada_digital'],'#13897a','Visado de nómada digital.'],
 ['residencia','Vivir sin trabajar',['residencia'],'#6d4bb0','Rentas, ahorros o jubilación.'],
 ['familiar','Reunirme con mi familia',['familiar'],'#b8436f','Pareja, hijos o padres.'],
 ['permanente','Quedarme para siempre',['permanente'],'#8c7a5b','Residencia permanente o de larga duración.']];
const LV_GM=Object.fromEntries(LV_G.map(g=>[g[0],g]));
const lvGoalOf=id=>LV_G.find(g=>g[2].includes(id))||LV_G[0];
const lvCol=id=>lvGoalOf(id)[3];
const isoDate=s=>s?s.split('-').reverse().join('/'):REV;
const pend='<span class="pendv">Pendiente de verificar</span>';
const lvShort=s=>{if(!s)return null;let t=s.replace(/\s*\([^)]*\)/g,'').split(/;|\. /)[0].trim().replace(/[.,]$/,'');return t.length>64?t.slice(0,62).replace(/\s\S*$/,'')+'…':t};
const lvHref=(c,id)=>BASE?`${H2P('visados-'+c.toLowerCase())}${id?'#'+id:''}`:`#visados-${c.toLowerCase()}`;
const lvWH=c=>LV[c].types.find(t=>t.id==='vacaciones_trabajo');
const lvEl=(c,o)=>{const t=lvWH(c);return !!(t&&(t.eligible||[]).includes(o))};
const LV_N=LV_C.reduce((n,c)=>n+LV[c].types.length,0);
const LV_WHN=LV_C.reduce((n,c)=>{const t=lvWH(c);return n+(t&&t.eligible?t.eligible.length:0)},0);
const sqc=col=>`<span class="lsq" style="background:${col}"></span>`;

/* Qué significa tu pasaporte para este país */
function lvPass(c,o){
 if(o===c)return `<p><b>Es tu país.</b> No necesitas ningún visado para vivir en ${esc(nm(c))}.</p>`;
 const out=[];
 if(EU.has(c)&&EU.has(o))out.push(`<p><b>No necesitas visado.</b> Como ciudadano de la Unión Europea puedes estudiar, trabajar y vivir en ${esc(nm(c))}. Si te quedas más de tres meses, solo tienes que registrarte.</p>`);
 else{
  out.push(`<p><b>Necesitas un visado o permiso específico</b> para estudiar, trabajar o vivir en ${esc(nm(c))}. Abajo tienes cada opción.</p>`);
  const t=lvWH(c);
  if(t)out.push(lvEl(c,o)?`<p class="ok">${check} <span>Con pasaporte de ${esc(nm(o))} <b>sí puedes pedir el visado de vacaciones y trabajo</b>. <a href="${whLink(o,c)}">Embarcar</a></span></p>`:`<p class="no">Con pasaporte de ${esc(nm(o))} no puedes pedir el visado de vacaciones y trabajo: no hay acuerdo confirmado.</p>`);
 }
 out.push(`<p><a class="arrow" href="${pairLink(o,c)}">Requisitos para un viaje corto de turismo ${arrow}</a></p>`);
 return out.join('')}

const icoSm=ico('ok');
const lvFacts=t=>[[t.fee,'Tasa oficial'],[t.duration,'Duración'],...(t.money?[[t.money,'Medios económicos']]:[])];
function lvType(c,t){
 const col=lvCol(t.id);
 const el=t.eligible&&t.eligible.length?`<div class="lv-el"><p class="eyebrow" style="margin:0 0 10px">Nacionalidades hispanohablantes que pueden pedirlo</p><div class="chips">${t.eligible.map(o=>`<a class="chip" href="${whLink(o,c)}">${esc(nm(o))}</a>`).join('')}</div>${t.ages?`<p style="margin:12px 0 0"><b>Edad:</b> ${esc(t.ages)}</p>`:''}${t.quota?`<p style="margin:6px 0 0"><b>Cupos:</b> ${esc(t.quota)}</p>`:''}</div>`:'';
 return `<details class="acc lv" id="${t.id}" style="--c:${col}"><summary>${sqc(col)}<span class="lv-h"><b>${esc(LV_T[t.id]||t.id)}</b><small>${esc(t.name)}</small></span><i aria-hidden="true"></i></summary><div class="body">
  <p class="lead" style="font-size:19px;margin-top:0">${esc(t.what||'')}</p>
  <div class="fstrip lvf">${lvFacts(t).map(([v,l])=>`<div><b>${v?esc(lvShort(v)):pend}</b><span>${esc(l)}</span></div>`).join('')}</div>
  ${t.id==='estudios'&&EST[c]?`<p class="lvst">${EST[c].w?`<span><b>Trabajar mientras estudias.</b> ${esc(EST[c].w)}.</span>`:''}<a class="arrow" href="#estudiar-${c.toLowerCase()}">Estudiar en ${esc(nm(c))}: visado y becas ${arrow}</a></p>`:''}
  ${el}
  ${t.requirements&&t.requirements.length?`<ul class="lv-req">${t.requirements.map(r=>`<li>${icoSm}<span>${esc(r)}</span></li>`).join('')}</ul>`:''}
  ${t.url?`<a class="official lvo" href="${esc(t.url)}" rel="noopener"><span>Ir a la web oficial<small>${esc(new URL(t.url).hostname.replace(/^www\./,''))}</small></span>${arrow}</a>`:''}
  <details class="lvm"><summary>Quién, cómo y letra pequeña</summary><div>${t.who?`<p><b>Quién puede pedirlo.</b> ${esc(t.who)}</p>`:''}${t.how?`<p><b>Cómo se pide.</b> ${esc(t.how)}</p>`:''}${lvFacts(t).filter(([v])=>v&&lvShort(v)!==v.replace(/[.,]$/,'')).map(([v,l])=>`<p><b>${esc(l)}.</b> ${esc(v)}</p>`).join('')}${srcList(t.sources)}</div></details>
 </div></details>`}

function lvView(c){
 const L=LV[c];const im=img(c);const o=origin;
 const goals=LV_G.filter(g=>L.types.some(t=>g[2].includes(t.id)));
 return `<section class="phead lvph${im?'':' plain'}">${im?`<img class="par" data-k=".2" src="${im}" alt="${esc(nm(c))}">`:''}<div class="wrap">
  <div class="crumbs"><a href="#inicio">Inicio</a>/<a href="#visados">Vivir fuera</a>/<span>${esc(nm(c))}</span></div>
  <p class="eyebrow" style="color:#ffb3a8">Visados de larga estancia</p><h1>Vivir en ${esc(nm(c))}.</h1>
  <p class="lead" style="color:#ffffffd0">${esc(L.intro.split(/(?<=\.)\s/)[0])}</p>
  <div class="lvleg">${goals.map(g=>`<a href="${lvHref(c,L.types.find(t=>g[2].includes(t.id)).id)}" data-a="${L.types.find(t=>g[2].includes(t.id)).id}">${sqc(g[3])}${esc(g[1])}</a>`).join('')}</div></div></section>
 <section class="band" style="padding-top:56px"><div class="wrap">
  <div class="sh rv"><div><p class="eyebrow">En resumen</p><h2>${L.types.length} maneras de quedarte en ${esc(nm(c))}.</h2></div><p class="badge ok" style="margin:0">${check}Revisado en fuentes oficiales el ${isoDate(L.checked)}</p></div>
  <div class="lvtiles">${L.types.map((t,i)=>{const f=lvShort(t.fee),m=lvShort(t.money),d=lvShort(t.duration);return `<a class="lvt rv" style="--c:${lvCol(t.id)}" href="${lvHref(c,t.id)}" data-a="${t.id}"><span class="n">${String(i+1).padStart(2,'0')}</span><h3>${esc(LV_T[t.id]||t.id)}</h3><p>${esc(t.name)}</p><dl>${f?`<div><dt>Tasa</dt><dd>${esc(f)}</dd></div>`:''}${!f&&d?`<div><dt>Duración</dt><dd>${esc(d)}</dd></div>`:''}${m?`<div><dt>Fondos</dt><dd>${esc(m)}</dd></div>`:''}${!f&&!d&&!m?`<div><dt>Datos</dt><dd>Pendientes de verificar</dd></div>`:''}</dl><span class="go">${arrow}</span></a>`}).join('')}</div>
 </div></section>
 <section class="band" style="padding-top:0"><div class="wrap rgrid"><div>
  <div class="lvpass rv"><label for="lvPO">Con pasaporte de<select id="lvPO" data-c="${c}">${opt(origSorted,o)}</select></label><div id="lvPR">${lvPass(c,o)}</div></div>
  ${L.special.map(s=>`<div class="note"><b>A tener en cuenta</b>${esc(s.text)}${s.src?` <a href="${esc(s.src[1])}" rel="noopener">Fuente</a>`:''}</div>`).join('')}
  <h2 class="h2s" style="margin-top:48px">Cada visado, en detalle</h2>
  <div>${L.types.map(t=>lvType(c,t)).join('')}</div>
  ${viajeBox(null,c,'Al llegar')}
  <p class="src" style="margin-top:22px">Las tasas cambian a menudo: confírmalas en la web oficial. Victyc no tramita visados.</p>
 </div><aside class="side">
  <div class="box lvtoc"><h3>En esta página</h3>${L.types.map(t=>`<a href="${lvHref(c,t.id)}" data-a="${t.id}">${sqc(lvCol(t.id))}${esc(LV_T[t.id]||t.id)}</a>`).join('')}</div>
 </aside></div></section>
 <section class="band" style="padding-top:0"><div class="wrap">
  <div class="sh"><div><p class="eyebrow">Compara</p><h2>Otros países para vivir fuera.</h2></div><a class="arrow" href="#visados">Ver todos ${arrow}</a></div>
  <div class="rail">${LV_C.filter(x=>x!==c).map(x=>`<a class="ph" href="#visados-${x.toLowerCase()}"><img src="${img(x)}" alt="" loading="lazy"><h3>${esc(nm(x))}</h3><span class="tag lvdots">${LV[x].types.map(t=>sqc(lvCol(t.id))).join('')}</span></a>`).join('')}</div>
 </div></section>`}

/* Tarjetas del buscador de la portada */
function lvCards(o,g){
 const G=LV_GM[g]||LV_G[0];const has=LV_C.filter(c=>LV[c].types.some(t=>G[2].includes(t.id)));
 const ok=(g==='vacaciones_trabajo'?has.filter(c=>lvEl(c,o)):has).filter(c=>c!==o);
 const rest=LV_C.filter(c=>!ok.includes(c)&&c!==o);
 const card=c=>{const t=LV[c].types.find(t=>G[2].includes(t.id));const f=lvShort(t.fee),m=lvShort(t.money),d=lvShort(t.duration);
  const free=EU.has(c)&&EU.has(o);
  return `<a class="lvc" href="${lvHref(c,t.id)}" style="--c:${G[3]}"><div class="im"><img src="${img(c)}" alt="" loading="lazy"><span>${esc(nm(c))}</span></div><div class="bd"><p class="nm">${esc(t.name)}</p>
   ${free?`<p class="flag">${check} Con tu pasaporte no necesitas visado</p>`:''}${g==='vacaciones_trabajo'&&t.ages?`<p class="flag">${check} Tu nacionalidad tiene acuerdo · ${esc(((WH_P[c]||{})[o]||[])[0]||t.ages)}</p>`:''}
   <dl>${f?`<div><dt>Tasa</dt><dd>${esc(f)}</dd></div>`:''}${d?`<div><dt>Duración</dt><dd>${esc(d)}</dd></div>`:''}${m?`<div><dt>Fondos</dt><dd>${esc(m)}</dd></div>`:''}${!f&&!d&&!m?`<div><dt>Datos</dt><dd>Pendientes de verificar</dd></div>`:''}</dl><span class="arrow">Ver requisitos ${arrow}</span></div></a>`};
 const eyebrow=`${G[1]} · con pasaporte de ${nm(o)}`;
 const h=ok.length?(g==='vacaciones_trabajo'?`${ok.length} ${ok.length===1?'país te abre':'países te abren'} la puerta.`:`${ok.length} países con esta vía.`):(g==='vacaciones_trabajo'?'Ningún acuerdo confirmado para tu nacionalidad.':'Ningún país con esta vía.');
 return {eyebrow,h,html:ok.map(card).join('')||`<p class="lead">De momento no hemos confirmado acuerdos de vacaciones y trabajo para ${esc(nm(o))} en estos ${LV_C.length} países. Mira las otras opciones, como estudiar o trabajar.</p>`,
  rest:rest.length?`<p class="src" style="margin-top:22px">${g==='vacaciones_trabajo'?'Sin acuerdo para tu nacionalidad':'Sin esta vía o sin datos verificados'}: ${rest.map(c=>`<a href="#visados-${c.toLowerCase()}">${esc(nm(c))}</a>`).join(', ')}.</p>`:''}}
function drawLv(){
 const o=$('#lvO'),g=$('#lvG');if(!o||!g)return;const r=lvCards(o.value,g.value);
 $('#lvEy').textContent=r.eyebrow;$('#lvH').textContent=r.h;$('#lvCards').innerHTML=fix(r.html);$('#lvRest').innerHTML=fix(r.rest);
 document.querySelectorAll('.lvgoal').forEach(b=>b.setAttribute('aria-pressed',b.dataset.g===g.value));
 document.querySelectorAll('.whm tbody tr').forEach(tr=>tr.classList.toggle('me',tr.dataset.o===o.value));if(WH_O.includes(o.value)){document.querySelectorAll('[data-who]').forEach(x=>x.setAttribute('aria-pressed',x.dataset.who===o.value));const el=$('#whxIn');if(el)el.innerHTML=fix(whxInner(o.value))}
}
const LV_FAQ=[
 ['¿Qué diferencia hay entre un visado y un permiso de residencia?','El visado te deja entrar en el país con un propósito concreto. En muchos países, al llegar tienes que pedir además un permiso o tarjeta de residencia, que es lo que te permite quedarte. En cada ficha te decimos cómo funciona en ese país.'],
 ['¿Puedo pedir un visado de estudios o trabajo ya estando allí como turista?','Depende del país y del tipo de visado. En la mayoría hay que pedirlo desde tu país de residencia, en el consulado o en el portal oficial. Compruébalo en la web oficial antes de viajar.'],
 ['¿Qué es un Working Holiday?','Un visado para jóvenes, normalmente de 18 a 30 o 35 años, que permite pasar hasta un año en otro país y trabajar para financiar el viaje. Solo existe entre países con acuerdo, y muchos tienen cupos anuales.'],
 ['¿Las tasas que mostráis son las definitivas?','Son las tasas oficiales publicadas por cada gobierno en la fecha de revisión. Cambian a menudo, así que confírmalas siempre en la web oficial antes de pagar. Si no hemos podido verificar una cifra, lo indicamos.']];
function lvHub(){
 const o=origin,g='estudios';const r=lvCards(o,g);
 const W=LV_C.filter(c=>{const t=lvWH(c);return t&&t.eligible});
 const whO=origSorted.filter(x=>W.some(c=>lvEl(c,x)));
 const MZ=[['CA','big'],['JP',''],['FR',''],['ES','wide'],['DE',''],['GB',''],['AU','wide'],['IT',''],['US',''],['PT','wide']].filter(([c])=>LV[c]);
 return `<section class="hero lvhero"><img class="bg par" data-k=".25" src="img/ca.jpg" alt="">
  <div class="wrap">
   <p class="eyebrow" style="color:#ffb3a8">Visados de larga estancia</p>
   <h1>Tu próxima etapa, en otro país.</h1>
   <p class="lead">Estudiar, trabajar o empezar de cero en ${LV_C.length} países, según tu pasaporte.</p>
   <form class="search" id="lvF" aria-label="Buscar visados de larga estancia"><label for="lvO">Soy de<select id="lvO">${opt(origSorted,o)}</select></label><label for="lvG">Quiero<select id="lvG">${LV_G.map(x=>`<option value="${x[0]}"${x[0]===g?' selected':''}>${esc(x[1])}</option>`).join('')}</select></label><button>Ver opciones ${arrow}</button></form>
   <div class="quick"><span>Lo más buscado:</span><a href="#working-holiday">Working Holiday</a><a href="${lvHref('ES','nomada_digital')}">Nómada digital en España</a><a href="${lvHref('CA','estudios')}">Estudiar en Canadá</a><a href="${lvHref('DE','busqueda_empleo')}">Chancenkarte de Alemania</a></div>
   <div class="hstats"><div><b class="num">${LV_C.length}</b>países</div><div><b class="num">${LV_N}</b>visados explicados</div><div><b class="num">${LV_WHN}</b>acuerdos Working Holiday</div><div><b>0 €</b>por consultar</div></div>
  </div></section>
 <section class="band" id="lvRes"><div class="wrap">
  <div class="sh"><div><p class="eyebrow" id="lvEy">${esc(r.eyebrow)}</p><h2 id="lvH">${esc(r.h)}</h2></div></div>
  <div class="lvgoals" role="group" aria-label="Qué quieres hacer">${LV_G.map(x=>`<button type="button" class="lvgoal" data-g="${x[0]}" aria-pressed="${x[0]===g}">${sqc(x[3])}${esc(x[1])}</button>`).join('')}</div>
  <div class="lvcards" id="lvCards">${r.html}</div><div id="lvRest">${r.rest}</div>
  <div style="margin-top:44px"><a class="ebn rv" href="#becas"><img src="img/graduacion.jpg" alt="" loading="lazy"><div><p class="eyebrow">¿Vas a estudiar?</p><h3>${BC.length} becas y ayudas para irte</h3><p>De la Unión Europea, de tu gobierno o del país al que vas.</p></div><span class="go">${arrow}</span></a></div>
 </div></section>
 <section class="dark band"><div class="wrap">
  <div class="sh rv"><div><p class="eyebrow">Siete formas de irte</p><h2>¿Qué te lleva fuera?</h2></div></div>
  <div class="lvways">${LV_G.map((x,i)=>{const n=LV_C.filter(c=>LV[c].types.some(t=>x[2].includes(t.id))).length;return `<a class="lvw rv" href="#visados" data-g="${x[0]}" style="--c:${x[3]}"><span class="k">${String(i+1).padStart(2,'0')}</span><h3>${esc(x[1])}</h3><p>${esc(x[4])}</p><span class="n"><b class="num">${n}</b> ${n===1?'país':'países'}</span></a>`}).join('')}<a class="lvw lvcta rv" href="#visados" data-s="wh"><span class="k">08</span><h3>¿Tienes menos de 35 años?</h3><p>Mira tus acuerdos de Working Holiday.</p><span class="n">Ver la tabla ${arrow}</span></a></div>
 </div></section>
 <section class="band"><div class="wrap">
  <div class="sh rv"><div><p class="eyebrow">${LV_C.length} países, a fondo</p><h2>Elige destino.</h2></div></div>
  <div class="mosaic lvmz">${MZ.map(([c,k])=>`<a class="ph ${k}" href="#visados-${c.toLowerCase()}"><img src="${img(c)}" alt="" loading="lazy"><h3>${esc(nm(c))}</h3><span class="tag lvdots">${LV[c].types.map(t=>sqc(lvCol(t.id))).join('')}<em>${LV[c].types.length} visados</em></span></a>`).join('')}</div>
  <div class="lvkey">${LV_G.map(x=>`<span>${sqc(x[3])}${esc(x[1])}</span>`).join('')}</div>
 </div></section>
 <section class="band soft" id="wh"><div class="wrap">
  <div class="sh rv"><div><p class="eyebrow">Working Holiday</p><h2>¿Qué puertas te abre tu pasaporte?</h2></div><p class="lead" style="max-width:44ch">Pulsa tu nacionalidad y embarca. <a href="#working-holiday">Ver la guía</a></p></div>
  ${whx(o)}${whMatrix(o)}
 </div></section>
 <section class="band"><div class="wrap faq">
  <div><p class="eyebrow">Preguntas frecuentes</p><h2>Antes de hacer las maletas.</h2></div>
  <div>${LV_FAQ.map(([q,a])=>`<details class="acc"><summary>${esc(q)}<i aria-hidden="true"></i></summary><div class="body"><p>${esc(a)}</p></div></details>`).join('')}</div>
 </div></section>`}
document.addEventListener('change',e=>{
 if(e.target.id==='lvO'||e.target.id==='lvG'){if(e.target.id==='lvO')setOrigin(e.target.value);drawLv()}
 if(e.target.id==='lvPO'){setOrigin(e.target.value);const r=$('#lvPR');if(r)r.innerHTML=fix(lvPass(e.target.dataset.c,e.target.value))}
});
document.addEventListener('click',e=>{
 const sc=e.target.closest('[data-s]');if(sc&&document.getElementById(sc.dataset.s)){e.preventDefault();document.getElementById(sc.dataset.s).scrollIntoView({behavior:'smooth'});return}
 const b=e.target.closest('[data-g]');if(b&&$('#lvG')){e.preventDefault();$('#lvG').value=b.dataset.g;drawLv();$('#lvRes').scrollIntoView({behavior:'smooth'});return}
 if(e.target.closest('#lvF button')){e.preventDefault();drawLv();$('#lvRes').scrollIntoView({behavior:'smooth'})}
});

/* Working Holiday: explorador por pasaporte, tarjetas de embarque y página por pareja */
const WH_P={
 FR:{AR:['18 a 35 años','1.500 al año'],CL:['18 a 30 años','400 al año'],CO:['18 a 30 años','400 al año'],EC:['18 a 30 años','300 al año'],MX:['18 a 30 años','300 al año'],PE:['18 a 30 años','300 al año'],UY:['18 a 30 años','300 al año']},
 AU:{AR:['18 a 30 años','3.400'],CL:['18 a 30 años','3.400'],ES:['18 a 30 años','3.400'],PE:['18 a 30 años','1.500'],UY:['18 a 30 años','1.500']},
 CA:{CL:['18 a 35 años','655 plazas en 2027'],CR:['18 a 35 años','80 plazas en 2027'],ES:['18 a 35 años','834 plazas en 2027']},
 ES:{AR:['18 a 35 años','500 al año']},
 JP:{ES:['18 a 30 años','700 al año'],AR:['18 a 30 años','400 al año'],CL:['18 a 30 años','200 al año'],UY:['18 a 30 años','100 al año'],PA:['18 a 30 años','100 al año']},
 DE:{AR:['18 a 30 años',null],CL:['18 a 30 años',null],UY:['18 a 30 años',null]},
 GB:{UY:['18 a 30 años',null]},
 PT:{AR:['18 a 30 años','100 al año'],CL:['18 a 30 años',null],PE:['18 a 31 años',null],UY:['18 a 35 años','200 al año']}};
/* Datos propios de una pareja, cuando su embajada los publica (sustituyen a los generales del programa) */
const WH_X={'MX-FR':{checked:'2026-12-31',fee:'',
 money:'El equivalente en pesos de 2.500 EUR para gastos diarios, más el billete de ida y vuelta o 1.500 EUR más, en tu último estado de cuenta bancario.',
 requirements:['Pasaporte mexicano y menos de 31 años al solicitarla','2.500 EUR en el banco, más el billete de ida y vuelta o 1.500 EUR','Certificado de antecedentes penales federal','Certificado médico','Seguro para toda la estancia (el seguro Schengen no sirve)','Carta de motivación y diplomas'],
 how:'La campaña 2027 empieza el 11 de enero de 2027 y el calendario de citas se abrió el 21 de diciembre de 2026. Hay 300 visas al año y solo se puede usar una vez. Se rellena la solicitud en France-Visas (motivo «otro», «VVT») y se pide cita, que es gratuita, en el Consulado General de Francia en México.',
 sources:[['Embajada de Francia en México: visa vacaciones-trabajo 2027','https://mx.diplomatie.gouv.fr/es/visa-vacaciones-trabajo-2027-para-francia']],
 seo:['Working Holiday en Francia 2027 para mexicanos: requisitos','Visa vacaciones-trabajo de Francia 2027 para mexicanos: 300 cupos, hasta 30 años, 2.500 EUR de fondos y campaña desde el 11 de enero.']}};
const whT=(o,c)=>({...lvWH(c),...(WH_X[o+'-'+c]||{})});
const WH_D=LV_C.filter(c=>{const t=lvWH(c);return t&&t.eligible&&t.eligible.length});
const WH_O=origSorted.filter(o=>WH_D.some(c=>lvEl(c,o)));
const whLink=(o,c)=>`#wh-${o.toLowerCase()}-${c.toLowerCase()}`;
const whMoney=(o,c)=>{const t=whT(o,c);return c==='DE'&&o!=='AR'?null:t.money};
const plane='<svg width="30" height="30" viewBox="0 0 24 24" aria-hidden="true"><path transform="rotate(90 12 12)" d="M21 16v-2l-8-5V3.5c0-.83-.67-1.5-1.5-1.5S10 2.67 10 3.5V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5l8 2.5z" fill="currentColor"/></svg>';
function pass(o,c,big){
 const t=whT(o,c);const p=(WH_P[c]||{})[o]||[t.ages,t.quota];const f=lvShort(t.fee),d=lvShort(t.duration)&&lvShort(t.duration).split(',')[0];
 return `<a class="pass${big?' big':''}" href="${whLink(o,c)}">
  <div class="pl"><div class="ptop"><span>victyc · working holiday</span><span>Tarjeta de embarque</span></div>
   <div class="route"><div><small>Desde</small><b>${o}</b><em>${esc(nm(o))}</em></div><span class="pln">${plane}</span><div><small>Hacia</small><b>${c}</b><em>${esc(nm(c))}</em></div></div>
   <dl class="pf"><div><dt>Edad</dt><dd>${p[0]?esc(p[0]):'Por verificar'}</dd></div><div><dt>Estancia</dt><dd>${d?esc(d):'Por verificar'}</dd></div><div><dt>Cupo</dt><dd>${p[1]?esc(p[1]):'Sin cupo publicado'}</dd></div><div><dt>Tasa</dt><dd>${f?esc(f):'Por verificar'}</dd></div></dl></div>
  <div class="pr"><img src="${img(c)}" alt="" loading="lazy"><span class="brd">Embarcar ${arrow}</span><i class="bc" aria-hidden="true"></i></div></a>`}
function whxInner(o){
 const ok=WH_D.filter(c=>lvEl(c,o)),no=WH_D.filter(c=>!lvEl(c,o)&&c!==o);
 return `<div class="whx-score"><p><b class="num">${ok.length}</b><span>de ${WH_D.length} puertas abiertas<br>con pasaporte de ${esc(nm(o))}</span></p><div class="bar"><i style="width:${Math.round(ok.length/WH_D.length*100)}%"></i></div></div>
  <div class="passes">${ok.map(c=>pass(o,c)).join('')}</div>
  ${no.length?`<div class="closed"><p class="eyebrow" style="margin:0 0 10px;color:var(--mute)">Sin acuerdo para ${esc(nm(o))}</p><div class="chips">${no.map(c=>`<a class="chip off" href="#visados-${c.toLowerCase()}">${esc(nm(c))}<small>otras vías</small></a>`).join('')}</div></div>`:''}`}
function whx(o){
 if(!WH_O.includes(o))o=WH_O[0];
 return `<div class="whx" id="whx"><div class="whx-pick" role="group" aria-label="Elige tu pasaporte"><span>Mi pasaporte es de</span>${WH_O.map(x=>`<button type="button" data-who="${x}" aria-pressed="${x===o}">${esc(nm(x))}</button>`).join('')}</div><div id="whxIn">${whxInner(o)}</div>
  <p class="src" style="margin-top:20px">Sin acuerdos confirmados en estos ${LV_C.length} países: ${esc(origSorted.filter(x=>!WH_O.includes(x)).map(nm).join(', '))}. Eso no impide ir: mira las vías de <a href="#visados">estudios y trabajo</a>.</p></div>`}
function whMatrix(o){
 return `<details class="acc whmx"><summary>Ver todas las combinaciones en una tabla<i aria-hidden="true"></i></summary><div class="body"><div class="whwrap"><table class="whm"><thead><tr><th></th>${WH_D.map(c=>`<th><a href="#visados-${c.toLowerCase()}">${esc(nm(c))}</a></th>`).join('')}</tr></thead><tbody>${WH_O.map(x=>`<tr data-o="${x}"${x===o?' class="me"':''}><th>${esc(nm(x))}</th>${WH_D.map(c=>lvEl(c,x)?`<td><a class="y" href="${whLink(x,c)}" title="Working Holiday en ${esc(nm(c))} con pasaporte de ${esc(nm(x))}"><span>Ver</span></a></td>`:'<td><span class="n" aria-label="no"></span></td>').join('')}</tr>`).join('')}</tbody></table></div></div></details>`}
function whHub(){
 return `<section class="hero lvhero whhero"><img class="bg par" data-k=".25" src="img/au.jpg" alt="">
  <div class="wrap"><div class="crumbs" style="color:#fff"><a href="#inicio">Inicio</a>/<a href="#visados">Vivir fuera</a>/<span>Working Holiday</span></div>
   <p class="eyebrow" style="color:#ffb3a8">Working Holiday para hispanohablantes</p>
   <h1>Un año fuera. Trabajando. Con tu pasaporte.</h1>
   <p class="lead">Edad, cupo y tasa oficial de cada programa.</p>
   <div class="hstats"><div><b class="num">${WH_D.length}</b>países con programa</div><div><b class="num">${WH_O.length}</b>nacionalidades con acuerdo</div><div><b class="num">${LV_WHN}</b>combinaciones</div></div></div></section>
 <section class="band"><div class="wrap">${whx(origin)}${whMatrix(origin)}</div></section>`}
function whPage(o,c){
 const t=whT(o,c);const p=(WH_P[c]||{})[o]||[t.ages,t.quota];const im=img(c);const m=whMoney(o,c);
 const reqs=(t.requirements||[]).filter(r=>{const m=r.match(/^([^:]{3,40}):/);const cs=m?(t.eligible||[]).filter(x=>m[1].includes(nm(x))):[];return !cs.length||cs.includes(o)});const others=WH_D.filter(x=>x!==c&&lvEl(x,o));const mates=(t.eligible||[]).filter(x=>x!==o);
 const key=`wh-${o}-${c}`;
 return `<section class="phead${im?'':' plain'}">${im?`<img class="par" data-k=".2" src="${im}" alt="${esc(nm(c))}">`:''}<div class="wrap">
  <div class="crumbs"><a href="#inicio">Inicio</a>/<a href="#working-holiday">Working Holiday</a>/<span>${esc(nm(o))} → ${esc(nm(c))}</span></div>
  <p class="eyebrow" style="color:#ffb3a8">Working Holiday · ${esc(t.name)}</p><h1>Working Holiday en ${esc(nm(c))} con pasaporte de ${esc(nm(o))}.</h1>
  <div class="verdict"><span class="lsq" style="background:#d98a1c"></span>Tu nacionalidad tiene acuerdo</div></div></section>
 <section class="band" style="padding-top:56px"><div class="wrap rgrid"><div>
  ${pass(o,c,true)}
  <p class="badge ok" style="margin-top:26px">${check}Revisado en fuentes oficiales el ${isoDate(t.checked||LV[c].checked)}</p>
  <p class="lead">${esc(t.what||'')}</p>
  ${m?`<div class="note"><b>Fondos</b>${esc(m)}</div>`:''}
  <h2 class="h2s">Tu lista antes de irte</h2>
  <div class="wchk" data-k="${key}">${reqs.map((r,i)=>`<label><input type="checkbox" data-i="${i}"><span>${esc(r)}</span></label>`).join('')}<p class="wprog"><b id="wDone">0</b> de ${reqs.length} listos<span class="bar"><i id="wBar"></i></span></p></div>
  <h2 class="h2s">Calcula tu colchón</h2>
  <div class="wcalc" id="wcalc"><p class="src" style="margin:0 0 14px">Tu estimación, en tu moneda.</p>
   <div class="wgrid">${[['wv','Vuelo de ida'],['wt','Tasa del visado'],['ws','Seguro médico'],['wa','Primer mes de alojamiento'],['wf','Fondos que debes demostrar'],['we','Ahorro semanal trabajando allí']].map(([id,l])=>`<label for="${id}">${l}<input id="${id}" type="number" min="0" inputmode="decimal" placeholder="0"></label>`).join('')}</div>
   <div class="wres"><div><span>Necesitas salir con</span><b class="num" id="wTot">0</b></div><div><span>Recuperas el gasto en</span><b class="num" id="wWk">—</b></div></div></div>
  ${viajeBox(o,c,'Al llegar')}
  <h2 class="h2s">Cómo se pide</h2><p>${esc(t.how||'')}</p>
  ${t.url?`<a class="official lvo" href="${esc(t.url)}" rel="noopener"><span>Ir a la web oficial<small>${esc(new URL(t.url).hostname.replace(/^www\./,''))}</small></span>${arrow}</a>`:''}
  ${srcList(t.sources)}
  <p class="src" style="margin-top:18px">Los cupos cambian cada año: confírmalos en la web oficial.</p>
 </div><aside class="side">
  <div class="box"><h3>Más puertas para ${esc(nm(o))}</h3>${others.length?others.map(x=>`<p style="margin:0 0 10px"><a class="arrow" style="border:0" href="${whLink(o,x)}">Working Holiday en ${esc(nm(x))}</a></p>`).join(''):'<p style="font-size:15px;color:var(--mute);margin:0">Este es tu único acuerdo en los países que cubrimos.</p>'}<p style="margin:14px 0 0"><a class="arrow" href="#working-holiday">Ver todas</a></p></div>
  <div class="aff"><span class="lbl">Para tu viaje</span><h3 style="font-size:19px">eSIM para tus primeras semanas</h3><p style="font-size:15px;margin:0 0 12px;color:var(--mute)">Datos desde que aterrizas, mientras consigues una línea local.</p><p style="margin:0"><a class="arrow" href="#esim">Cómo elegir una eSIM ${arrow}</a></p></div>
  <div class="box"><h3>También en ${esc(nm(c))}</h3><p style="margin:0 0 10px"><a class="arrow" style="border:0" href="#visados-${c.toLowerCase()}">Estudiar, trabajar o vivir en ${esc(nm(c))}</a></p><p style="margin:0"><a class="arrow" style="border:0" href="${pairLink(o,c)}">Viaje corto de turismo</a></p></div>
 </aside></div></section>
 ${mates.length?`<section class="band" style="padding-top:0"><div class="wrap"><h3 style="font-size:28px">Otros pasaportes con Working Holiday en ${esc(nm(c))}</h3><div class="chips" style="margin-top:16px">${mates.map(x=>`<a class="chip" href="${whLink(x,c)}">${esc(nm(x))}</a>`).join('')}</div></div></section>`:''}`}
function whAfter(o,c){
 const box=document.querySelector('.wchk');if(box){const k=box.dataset.k;let s=[];try{s=JSON.parse(localStorage.getItem(k)||'[]')}catch(e){}
  const upd=()=>{const all=[...box.querySelectorAll('input')];const n=all.filter(i=>i.checked).length;$('#wDone').textContent=n;$('#wBar').style.width=(n/all.length*100)+'%';box.classList.toggle('done',n===all.length)};
  box.querySelectorAll('input').forEach(i=>{i.checked=s.includes(+i.dataset.i)});upd();
  box.addEventListener('change',()=>{const v=[...box.querySelectorAll('input')].filter(i=>i.checked).map(i=>+i.dataset.i);try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}upd()})}
 const cal=$('#wcalc');if(cal){const nf=new Intl.NumberFormat('es-ES',{maximumFractionDigits:0});const v=id=>Math.max(0,parseFloat($('#'+id).value)||0);
  cal.addEventListener('input',()=>{const cost=v('wv')+v('wt')+v('ws')+v('wa');const tot=cost+v('wf');$('#wTot').textContent=nf.format(tot);const w=v('we');$('#wWk').textContent=w>0?`${Math.ceil(cost/w)} semanas`:'—'})}
}
document.addEventListener('click',e=>{const b=e.target.closest('[data-who]');if(!b)return;const o=b.dataset.who;setOrigin(o);document.querySelectorAll('[data-who]').forEach(x=>x.setAttribute('aria-pressed',x===b));const el=$('#whxIn');if(el)el.innerHTML=fix(whxInner(o));document.querySelectorAll('.whm tbody tr').forEach(tr=>tr.classList.toggle('me',tr.dataset.o===o))});
const miniSearch=(o,d)=>`<form id="mini"><label for="mO">Nacionalidad<select id="mO">${opt(origSorted,o)}</select></label><label for="mD">Destino<select id="mD">${opt(DESTS,d)}</select></label><button>Ver ficha ${arrow}</button></form>`;

let filt='all',q='';
/* Lista de países sin visa por continente (texto en el HTML, para «a cuántos países puedo viajar sin visa») */
const REGS={
 'Europa':'AD AL AT BA BE BG BY CH CY CZ DE DK EE ES FI FR GB GR HR HU IE IS IT LI LT LU LV MC MD ME MK MT NL NO PL PT RO RS RU SE SI SK SM UA VA XK',
 'América del Sur':'AR BO BR CL CO EC GY PE PY SR UY VE',
 'Norteamérica, Centroamérica y Caribe':'AG BB BS BZ CA CR CU DM DO GD GT HN HT JM KN LC MX NI PA SV TT US VC',
 'Asia y Oriente Medio':'AE AF AM AZ BD BH BN BT CN GE HK ID IL IN IQ IR JO JP KG KH KP KR KW KZ LA LB LK MM MN MO MV MY NP OM PH PK PS QA SA SG SY TH TJ TL TM TR TW UZ VN YE',
 'África':'AO BF BI BJ BW CD CF CG CI CM CV DJ DZ EG ER ET GA GH GM GN GQ GW KE KM LR LS LY MA MG ML MR MU MW MZ NA NE NG RW SC SD SL SN SO SS ST SZ TD TG TN TZ UG ZA ZM ZW',
 'Oceanía':'AU FJ FM KI MH NR NZ PG PW SB TO TV VU WS'};
function regList(o){
 return Object.entries(REGS).map(([n,l])=>{
  const c=l.split(' ').filter(d=>d!==o&&DESTS.includes(d)&&st(REQ[o][d])[1]==='f').sort((a,b)=>coll.compare(nm(a),nm(b)));
  return c.length?`<details class="acc2"><summary>${n}: ${c.length} ${c.length===1?'país':'países'} sin ${VW(o)}</summary><p>${c.map(d=>{const s=st(REQ[o][d]);return esc(nm(d))+(s[2]?` (${s[2]} días)`:'')+(isVer(o,d)?'':'*')}).join(', ')}.</p></details>`:''}).join('')}
function dirView(o){
 const [c,t]=counts(o);
 return `<section class="phead"><img src="img/es-barcelona.jpg" alt=""><div class="wrap"><div class="crumbs"><a href="#inicio">Inicio</a>/<span>Destinos</span></div><p class="eyebrow" style="color:#ffb3a8">Directorio de destinos</p><h1>Países sin ${VW(o)} con pasaporte de ${esc(nm(o))}.</h1>
  <p class="lead" style="color:#ffffffd0">${c.f||0} países sin ${VW(o)} y el requisito de entrada para turismo en ${t} destinos.</p></div></section>
  <section class="wrap band" style="padding-top:48px">
   <div class="sh"><div><p class="eyebrow">Destacados</p><h2>Los más buscados desde ${esc(nm(o))}.</h2></div></div>
   <div class="rail" style="margin-bottom:56px">${MOS.map(x=>x[0]).filter(x=>x!==o).map(x=>`<a class="ph" href="${pairLink(o,x)}"><img src="${img(x)}" sizes="340px" alt="" loading="lazy"><h3>${esc(nm(x))}</h3>${label(o,x)}</a>`).join('')}</div>
   <h2 style="font-size:clamp(28px,3vw,40px)">¿A cuántos países puedes viajar con ${esc(pasDe(o))} sin ${VW(o)}?</h2>
   <p style="max-width:70ch;margin:0 0 26px;color:var(--mute)">${GENT[o]?`Los ${GENT[o][1]} pueden`:'Puedes'} entrar por turismo <strong>sin ${VW(o)} en ${c.f||0} países</strong>${c.o?` y con visado a la llegada en ${c.o}`:''}. ${c.a?`${c.a} piden una autorización electrónica de viaje, `:''}${c.e?`${c.e} un visado electrónico `:''}${c.v?`y ${c.v} un visado tramitado antes de viajar`:''}. Abre la ficha de cada país para ver la estancia permitida, el precio oficial y el enlace a la web del gobierno.</p>
   <div style="max-width:70ch;margin:0 0 40px">${regList(o)}<p class="src" style="margin-top:14px">* Dato orientativo, todavía sin comprobar en una fuente oficial. Llevamos ${DESTS.filter(d=>d!==o&&isVer(o,d)).length} de ${t} destinos comprobados para este pasaporte.</p></div>
   <div class="tools"><label for="dO">Nacionalidad<select id="dO">${opt(origSorted,o)}</select></label><label for="dq">Buscar destino<input id="dq" type="search" placeholder="Escribe un país" value="${esc(q)}"></label></div>
   <div class="tabs" role="tablist" id="ftabs"><button role="tab" data-k="all" aria-selected="${filt==='all'}">Todos <em>${t}</em></button>${KEYS.filter(k=>c[k]).map(k=>`<button role="tab" data-k="${k}" aria-selected="${filt===k}"><i class="sq s-${k}"></i>${ST[k][0]} <em>${c[k]}</em></button>`).join('')}</div>
   <table class="dt"><thead><tr><th>País</th><th>Requisito</th><th class="hide">Estancia sin visado</th><th class="hide">Ficha</th></tr></thead><tbody id="dir">${dirRows(o)}</tbody></table>
   <p class="src" style="margin-top:28px">«Verificado» indica que el requisito se ha comprobado en una fuente oficial, enlazada en la ficha. «Orientativo»: <a href="${DATASET_URL}" rel="noopener">${esc(DATASET)}</a>, pendiente de comprobar.</p>
   <h2 style="font-size:clamp(24px,2.4vw,32px);margin-top:64px">Requisitos por destino, para todas las nacionalidades</h2>
   <div class="links">${HUB_TOP.filter(x=>x!==o).map(x=>`<a href="#viajar-a-${x.toLowerCase()}">¿Visa para ${esc(nm(x))}?</a>`).join('')}</div>
  </section>`}
/* Destinos de /viajar-a-xx/ en el orden en que más se buscan (Search Console, 29/12/2026) y después el resto */
const HUB_TOP=[...new Set(['ES','US','PT','FR','IT','DE','CA','GB','JP','AU','CH','NL',...HUB])].filter(d=>HUB.includes(d));
const fold=s=>s.toLowerCase().normalize('NFD').replace(/\p{M}/gu,'');
/* Gentilicio (singular y plural) para escribir la consulta como la busca la gente: «pasaporte chileno», «países sin visa para chilenos» */
const GENT={ES:['español','españoles'],MX:['mexicano','mexicanos'],AR:['argentino','argentinos'],CO:['colombiano','colombianos'],PE:['peruano','peruanos'],CL:['chileno','chilenos'],EC:['ecuatoriano','ecuatorianos'],VE:['venezolano','venezolanos'],BO:['boliviano','bolivianos'],PY:['paraguayo','paraguayos'],UY:['uruguayo','uruguayos'],CR:['costarricense','costarricenses'],PA:['panameño','panameños'],GT:['guatemalteco','guatemaltecos'],HN:['hondureño','hondureños'],SV:['salvadoreño','salvadoreños'],NI:['nicaragüense','nicaragüenses'],CU:['cubano','cubanos'],DO:['dominicano','dominicanos'],GQ:['ecuatoguineano','ecuatoguineanos']};
const pasDe=o=>GENT[o]?`pasaporte ${GENT[o][0]}`:`pasaporte de ${nm(o)}`;
function dirRows(o){
 const nq=fold(q.trim());
 const rows=DESTS.filter(d=>d!==o).filter(d=>{const s=st(REQ[o][d]);return(filt==='all'||s[1]===filt)&&(!nq||fold(nm(d)).includes(nq))});
 let L='',h='';
 for(const d of rows){const n=nm(d),l=fold(n)[0].toUpperCase();if(l!==L){L=l;h+=`<tr class="L"><td colspan="4">${esc(l)}</td></tr>`}
  const s=st(REQ[o][d]);const v=isVer(o,d);
  h+=`<tr data-h="${pairLink(o,d)}"><td><a href="${pairLink(o,d)}">${esc(n)}</a></td><td><span class="req"><i class="sq s-${s[1]}"></i>${esc(ST[s[1]]?ST[s[1]][0]:s[0])}</span></td><td class="hide num">${s[2]?s[2]+' días':'—'}</td><td class="hide">${v?'<span class="vf">Verificado</span>':'<span class="src">Orientativo</span>'}</td></tr>`}
 return h}
function drawDir(o){
 const el=$('#dir');if(!el)return;
 el.innerHTML=fix(dirRows(o))||'<tr><td colspan="4">No hay países con ese filtro.</td></tr>';
}

function guidesView(){return `<section class="phead"><img src="img/avion.jpg" alt=""><div class="wrap"><div class="crumbs"><a href="#inicio">Inicio</a>/<span>Guías</span></div><p class="eyebrow" style="color:#ffb3a8">Guías Victyc</p><h1>Lo que cambia en visados, explicado.</h1><p class="lead" style="color:#ffffffd0">Novedades sobre autorizaciones y tasas, siempre con su fuente oficial.</p></div></section>
 <section class="wrap band" style="padding-top:56px"><div class="gcards">${GUIDES.map(g=>`<a class="gcard rv" href="#guia-${g.id}"><div class="im"><img src="img/${GIMG[g.id]}.jpg" alt="" loading="lazy"></div><span class="meta">Guía · revisada el ${g.rev||REV}</span><h3>${esc(g.t)}</h3><p>${esc(g.d)}</p></a>`).join('')}</div></section>`}
/* Herramientas relacionadas: enlace en el lateral de guías, artículos, fichas y páginas por destino */
const TOOLS={'espera-visa-americana':'Meses de espera para la cita de la visa','varios-paises':'¿Vas a varios países? Mira qué te pide cada uno','web-oficial':'¿Es oficial esta web? Compruébalo','calculadora-schengen':'Calcula tus días en Schengen'};
const TOOL_P={
 'cita-visa-americana':['espera-visa-americana','web-oficial'],'cuanto-cuesta-visa-americana':['espera-visa-americana','web-oficial'],'visa-integrity-fee':['espera-visa-americana','web-oficial'],'visa-americana-negada':['espera-visa-americana','web-oficial'],'ds-160':['espera-visa-americana','web-oficial'],
 'visa-americana-mexico':['espera-visa-americana','web-oficial'],'visa-americana-colombia':['espera-visa-americana','web-oficial'],'visa-americana-peru':['espera-visa-americana','web-oficial'],'visa-americana-ecuador':['espera-visa-americana','web-oficial'],
 'foto-visa-americana':['espera-visa-americana'],'esta-precio':['web-oficial','varios-paises'],'reino-unido-eta':['web-oficial','varios-paises'],'canada-eta':['web-oficial','varios-paises'],'eta-canada-mexico':['web-oficial','espera-visa-americana'],
 'etias':['calculadora-schengen','web-oficial'],'webs-oficiales':['web-oficial'],'china-sin-visado':['varios-paises'],'visado-schengen':['calculadora-schengen','varios-paises'],
 'autorizaciones-electronicas':['web-oficial','varios-paises'],'escala-visado-transito':['varios-paises'],'regla-90-180':['calculadora-schengen','varios-paises'],'ees-sistema-entradas-salidas':['calculadora-schengen'],
 'latinoamericanos-europa-uk-japon':['varios-paises'],'dinero-para-entrar-en-europa':['varios-paises'],'pasaporte-validez-europa':['varios-paises'],'paises-pasaporte-6-meses-validez':['varios-paises'],'paises-vacuna-fiebre-amarilla':['varios-paises'],'checklist-antes-de-viajar':['varios-paises','web-oficial']};
const toolBox=l=>l&&l.length?`<div class="box"><h3>Herramientas gratis</h3>${l.map(x=>`<p style="margin:0 0 12px"><a class="arrow" style="border:0" href="#${x}">${esc(TOOLS[x])}</a></p>`).join('')}</div>`:'';
const routeTools=(o,d,k)=>d==='US'&&ESP_C.includes(o)&&k==='v'?['espera-visa-americana','web-oficial']:k==='a'||k==='e'?['web-oficial','varios-paises']:SCH.has(d)&&!EU.has(o)?['calculadora-schengen','varios-paises']:['varios-paises'];
/* Espera de la cita para la visa americana en los consulados de un país (mismos datos que la herramienta) */
function espBox(o){
 const l=ESP.rows.filter(r=>r[1]===o&&/^<?[0-9.]+$/.test(r[4]));if(!l.length)return '';
 return `<h2 class="h2s">¿Cuánto tarda la cita en ${esc(nm(o))}?</h2><table class="tbl"><thead><tr><th>Consulado</th><th>Próxima cita de turismo (B1/B2)</th></tr></thead><tbody>${l.map(r=>`<tr><td>${esc(r[2])}</td><td><strong>${esc(espT(r[4]))}</strong></td></tr>`).join('')}</tbody></table><p class="src">Estimación del <a href="${ESP_URL}" rel="noopener">Departamento de Estado</a>, actualizada el ${esc(espF(ESP.rev))}. <a href="#espera-visa-americana">Ver todos los consulados</a>.</p>`}
const ESP_G={'visa-americana-mexico':'MX','visa-americana-colombia':'CO','visa-americana-peru':'PE','visa-americana-ecuador':'EC'};
function guideView(g){
 const US=/visa-americana|ds-160|esta-precio|visa-integrity/;const clu=US.test(g.id)?GUIDES.filter(x=>x!==g&&US.test(x.id)):[];
 const others=[...clu,...GUIDES.filter(x=>x!==g&&!clu.includes(x))].slice(0,4);const dc=g.r[0].split('-')[1];
 return `<section class="phead"><img src="img/${GIMG[g.id]}.jpg" alt="${esc(g.t)}"><div class="wrap"><div class="crumbs"><a href="#inicio">Inicio</a>/<a href="#guias">Guías</a></div><p class="eyebrow" style="color:#ffb3a8">Guía · revisada el ${g.rev||REV}</p><h1 style="font-size:clamp(36px,5vw,68px);max-width:20ch">${esc(g.t)}</h1></div></section>
 <section class="wrap band" style="padding-top:56px"><div class="rgrid"><article class="post"><p class="lead">${esc(g.d)}</p>${g.b}${ESP_G[g.id]?espBox(ESP_G[g.id]):''}${srcList(g.s)}${byBox(g.rev||REV,(g.s||[]).length)}</article>
 <aside class="side">${toolBox(TOOL_P[g.id])}${clu.length?`<div class="box"><h3>Todo sobre la visa americana</h3><div class="links" style="grid-template-columns:minmax(0,1fr)">${clu.map(x=>`<a href="#guia-${x.id}">${esc(x.t)}</a>`).join('')}</div></div>`:''}<div class="box"><h3>Fichas relacionadas</h3><div class="links" style="grid-template-columns:minmax(0,1fr)">${g.r.map(k=>{const [o,d]=k.split('-');const t=st(REQ[o][d]);return `<a href="${pairLink(o,d)}"><i class="sq s-${t[1]}"></i>${esc(nm(o))} → ${esc(nm(d))}</a>`}).join('')}</div></div><div class="box mini"><h3>Consultar una ruta</h3>${miniSearch(origin,dc)}</div></aside></div></section>
 <section class="band" style="background:var(--soft)"><div class="wrap"><div class="sh"><h2>Sigue leyendo.</h2><a class="arrow" href="#guias">Todas las guías ${arrow}</a></div><div class="ed"><div>${others.slice(0,2).map(sideStory).join('')}</div><div>${others.slice(2).map(sideStory).join('')}</div></div></div></section>`}

function textView(kind){
 const T={
 metodo:['Cómo trabajamos','img/es.jpg',`<p>Cada ficha combina dos tipos de información, y siempre te decimos cuál es cuál.</p><h2>Datos verificados</h2><p>Precios, validez y condiciones que hemos comprobado en la web oficial de un gobierno. Llevan la marca «Verificado», la fecha de revisión y el enlace a la fuente.</p><h2>Datos orientativos</h2><p>El requisito general de entrada para cada combinación de países sale de ${esc(DATASET)}. Lo marcamos como «Pendiente de verificar» hasta comprobarlo en una fuente oficial.</p><h2>Moneda, vacunas y pasaporte</h2><p>El apartado «Prepara el viaje» de cada ficha sale de las recomendaciones de viaje del Ministerio de Exteriores de España, leídas país por país. Si el Ministerio no da un dato, no lo mostramos.</p><h2>Revisión periódica</h2><p>Cada día comprobamos de forma automática si han cambiado las páginas oficiales que citamos en las fichas. Cuando cambia un dato, corregimos la ficha y su fecha de revisión.</p><h2>Qué no hacemos</h2><p>No tramitamos visados, no representamos a nadie y no pedimos ni guardamos pasaportes, DNI ni datos de viaje.</p><h2>Fotografías</h2><p>Las fotografías proceden de Unsplash y se usan bajo la Licencia Unsplash.</p>`],
 legal:['Aviso legal y privacidad',null,`<div class="note w"><b>Borrador</b>Pendiente de revisión por un abogado.</div><h2>Naturaleza de la web</h2><p>Victyc es una web de información general sobre requisitos de entrada. No es un organismo oficial, no presta servicios de tramitación y no actúa en representación de nadie.</p><h2>Responsabilidad</h2><p>La información es orientativa y puede cambiar sin aviso. Antes de viajar, comprueba siempre los requisitos en la web oficial del país de destino o de tu Ministerio de Exteriores. Victyc no se hace responsable de decisiones tomadas a partir de esta información.</p><h2>Privacidad</h2><p>No te pedimos datos personales para usar la web. Tu nacionalidad y tus listas de viaje se guardan solo en tu navegador para tu comodidad.</p><p>La web carga servicios de terceros que pueden recibir datos técnicos (por ejemplo, tu dirección IP) según sus propias políticas.</p><h2>Red de afiliación Travelpayouts</h2><p>Solo si lo aceptas en el aviso de cookies, cargamos el código de Travelpayouts, que puede convertir enlaces en enlaces de afiliado, recibir datos técnicos (por ejemplo, tu dirección IP) y usar cookies según su propia política. Si no aceptas, no se carga. Los enlaces de afiliado siguen funcionando igual.</p><h2>Cookies de analítica</h2><p>Si lo aceptas en el aviso de cookies, usamos Google Analytics (Google Ireland Limited) para contar visitas de forma agregada: páginas vistas, país aproximado, tipo de dispositivo y de dónde llegas. Sirve solo para mejorar la web; no lo usamos para publicidad ni para identificarte. Guarda las cookies _ga y _ga_* hasta 2 años. Si no aceptas, Google Analytics no se carga.</p><p>Puedes cambiar tu elección cuando quieras: <a href="#legal" data-cookies>configurar cookies</a>. Más información en la <a href="https://policies.google.com/technologies/partner-sites?hl=es" target="_blank" rel="noopener">política de Google</a>.</p><h2>Estadísticas sin cookies</h2><p>Si pulsas «Aceptar» en el aviso de cookies, contamos además las visitas con Cloudflare Web Analytics (Cloudflare, Inc.), que no usa cookies ni guarda nada en tu dispositivo. Un pequeño programa de la página le envía datos técnicos: la página que ves, la web desde la que llegas, el tipo de dispositivo y navegador y lo que tarda en cargar. También obtiene el país aproximado. Solo lo usamos para obtener estadísticas de esta web, sin identificarte ni seguirte en otras. La base es tu consentimiento (art. 6.1.a del RGPD).</p><p>Si no aceptas, no se carga. Si aceptaste antes de que añadiéramos Cloudflare, tampoco se carga hasta que vuelvas a pulsar «Aceptar». Si después pulsas «Rechazar», la página se recarga y deja de cargarse. Puedes cambiar tu elección en «configurar cookies».</p><p>Cloudflare actúa por encargo nuestro, con un <a href="https://www.cloudflare.com/cloudflare-customer-dpa/" target="_blank" rel="noopener">contrato de tratamiento de datos</a>. Recibe tu dirección IP al conectar, pero según su <a href="https://developers.cloudflare.com/speed/observatory/rum-beacon/" target="_blank" rel="noopener">documentación</a> la descarta y no la guarda en sus registros. Sus condiciones le permiten usar datos derivados del tráfico de su red para prestar y mejorar sus servicios. Puede tratar datos fuera de la Unión Europea, incluido EE. UU., al amparo del Marco de Privacidad de Datos UE-EE. UU. Más información en la <a href="https://www.cloudflare.com/privacypolicy/" target="_blank" rel="noopener">política de privacidad de Cloudflare</a>.</p><h2>Titular</h2><p>En cumplimiento de la Ley 34/2002 de servicios de la sociedad de la información, se informa de que el titular de esta web es Manel Díaz Salomó, con NIF 26650190K y domicilio en Carrer de l'Abat Marcet, 39, 08173 Sant Cugat del Vallès (Barcelona).</p><p>Correo de contacto: <a href="mailto:hola.victyc@outlook.com">hola.victyc@outlook.com</a>.</p>`],
 afiliados:['Publicidad y afiliados',null,`<p>Victyc es gratuita y se mantiene con publicidad y con enlaces de afiliado.</p><h2>Cómo los marcamos</h2><p>Cualquier enlace a un servicio de pago, como seguros de viaje, eSIM o tramitación, aparece en bloques de «Empresas que recomendamos», separados de la información oficial, con un aviso de que podemos recibir una comisión si contratas.</p><h2>Cómo elegimos la destacada</h2><p>El orden de las empresas y la marca «Destacada» los decidimos nosotros. Tenemos en cuenta lo conocida que es la empresa y también la comisión que recibimos. No significa que sea la más barata: compara antes de contratar.</p><h2>Qué no cambia nunca</h2><p>La web oficial y su precio aparecen siempre primero. Una comisión no modifica el contenido de ninguna ficha.</p><h2>Con quién trabajamos</h2><p>Victyc forma parte de la red de afiliación Travelpayouts. Si aceptas el aviso de cookies, su código puede añadir enlaces de afiliado a servicios de viaje. Cuando un enlace a un proveedor de eSIM, seguros o actividades es de afiliado, lo indicamos con ese aviso y el enlace lleva la marca rel="sponsored".</p><h2>Cookies</h2><p>Los enlaces de afiliado usan cookies del proveedor para atribuir la compra. Victyc no guarda datos personales. Si aceptas el aviso de cookies, usamos Google Analytics para contar visitas y cargamos el código de Travelpayouts (más detalles en <a href="#legal">Aviso legal y privacidad</a>).</p>`]};
 const [t,im,b]=T[kind];
 return `<section class="phead${im?'':' plain'}">${im?`<img src="${im}" alt="">`:''}<div class="wrap"><div class="crumbs"><a href="#inicio">Inicio</a>/<span>${t}</span></div><h1>${t}</h1></div></section><section class="wrap band" style="padding-top:56px"><article class="post">${b}</article></section>`}

/* eSIM */
const RLAH=new Set([...EU,'IS','LI','NO','UA','MD']);
const RLAH_URL='https://digital-strategy.ec.europa.eu/en/faqs/roaming-questions-answers';
// aff: enlace de afiliado cuando el programa esté aprobado; mientras sea null se enlaza la web normal, sin comisión.
// El enlace aplica solo el código VICTYC (5 % de descuento, comprobado el 28/12/2026).
// Holafly (Impact, EUR, 10 %, 30 días) va primera y destacada (top): es la más buscada en España y México y la que mejor rinde. Revisar con datos propios.
const ESIM_P=[
 {id:'holafly',n:'Holafly',url:'https://esim.holafly.com/es/',aff:'https://holafly.sjv.io/c/8494140/2006335/24764?u=https%3A%2F%2Fesim.holafly.com%2Fes%2F',top:1,src:'https://esim.holafly.com/es/',k:'Datos ilimitados por días',pts:['Más de 200 destinos','Plan ilimitado con opción de compartir internet (límite según días)','Soporte por chat las 24 horas','5 % de descuento con el código VICTYC: se aplica solo al entrar desde aquí']},
 {id:'airalo',n:'Airalo',url:'https://www.airalo.com/es',aff:'https://airalo.tpx.lu/V6V9t72v',src:'https://www.airalo.com/es',k:'Paquetes por país, región o todo el mundo',pts:['Más de 200 destinos','Paquetes locales, regionales y globales, también ilimitados','App para iOS y Android para comprar y recargar']},
 {id:'saily',n:'Saily',url:'https://saily.com/',aff:'https://clk.tradedoubler.com/click?p=391440&a=3516061',src:'https://saily.com/',k:'De 1 GB a ilimitado, de Nord Security',pts:['Más de 200 destinos','Planes de 1 GB a ilimitado','Bloqueo de webs maliciosas y anuncios; número de EE. UU. opcional']},
 {id:'jambosim',n:'JamboSim',url:'https://jambosim.com/',aff:'https://connect.jambosim.com/c/?si=21847&li=1920005&wi=463714&ws=&dl=',src:'https://jambosim.com/',k:'Paquetes de datos por región',pts:['Paquetes para Europa, Norteamérica y todo el mundo','Global+ incluye llamadas y SMS','Web en español; empresa de Países Bajos']},
 // eSIM FOX (Awin, EUR, 25 % desde el 24/12/2026)
 {id:'esimfox',n:'eSIM FOX',url:'https://esimfox.com/es',aff:'https://www.awin1.com/cread.php?awinmid=66920&awinaffid=3195661&ued=https%3A%2F%2Fesimfox.com%2Fes',src:'https://esimfox.com/es',k:'Planes por país, región o todo el mundo',pts:['Más de 190 destinos','Planes regionales y mundiales, también ilimitados (velocidad reducida tras el límite diario)','Web en español, con planes desde 1,99 €']}];
const esimA=(p,cls='btn')=>`<a class="${cls}" href="${esc(p.aff||p.url)}" rel="${p.aff?'sponsored ':''}noopener" target="_blank">${esc(p.n)}</a>`;
const AFL=()=>ESIM_P.some(p=>p.aff)?'Empresas que recomendamos':'Servicios no oficiales';
const kitBtn=p=>`<a class="kbtn${p.top?' top':''}" href="${esc(p.aff||p.url)}" rel="${p.aff?'sponsored ':''}noopener" target="_blank"><b>${esc(p.n)}</b><small>${p.top?'Destacada · 5 % de descuento':p.aff?'Ver planes':'web del proveedor'}</small>${arrow}</a>`;
const bars='<span class="bars" aria-hidden="true"><i></i><i></i><i></i><i></i></span>';
const TQ_ES='https://www.awin1.com/cread.php?awinmid=12426&awinaffid=3195661&ued=';
// Welcome Pickups (Travelpayouts, proyecto Victyc 622915, subID ruta)
const WP_ES='https://tpx.lu/xhotVhPL';
// Flibco (Awin, EUR): autobuses al aeropuerto, solo en los países donde opera
const FLIBCO='https://www.awin1.com/cread.php?awinmid=53945&awinaffid=3195661&ued='+encodeURIComponent('https://www.flibco.com/es');
const FLIBCO_C=new Set(['GB','IT','BE','NL','LU','FR','DE']);
// Tradedoubler (sitio 3516061, EUR), aprobados el 29/12/2026. Enlaces probados el 30/12.
const td=(p,u)=>'https://clk.tradedoubler.com/click?p='+p+'&a=3516061'+(u?'&url='+encodeURIComponent(u):'');
// Go City (383652) aprobado pero no puesto: tercer vendedor de entradas y comisión baja (4 %). Trainline: trenes en Europa. Direct Ferries: barcos desde España.
const TREN_C=new Set(['GB','FR','IT','DE','ES']);
const FERRY_C=new Set(['MA','DZ','IT','GB']);
const kb=(u,b,t)=>`<a class="kbtn" href="${esc(u)}" rel="sponsored noopener" target="_blank"><b>${b}</b><small>${t}</small>${arrow}</a>`;
// Shorts de YouTube (@victyc) por ruta: clave ORIGEN-DESTINO → [id, título]
const SHORTS={'ES-GB':['UVB2WRNwDkM','¿Puedo ir a Reino Unido con el DNI?'],'ES-KR':['mMnGtVsopGM','¿Visado para Corea del Sur, Malasia o China? Depende de tu pasaporte'],'PE-MY':['mMnGtVsopGM','¿Visado para Corea del Sur, Malasia o China? Depende de tu pasaporte'],'AR-CN':['mMnGtVsopGM','¿Visado para Corea del Sur, Malasia o China? Depende de tu pasaporte'],novedades:['yxcEfR4WOiM','¿Qué cambió en los visados en 2026?']};
const shortVid=k=>SHORTS[k]?`<h2 class="h2s">En 20 segundos</h2><div class="ytsh"><iframe src="https://www.youtube-nocookie.com/embed/${SHORTS[k][0]}?rel=0" title="${esc(SHORTS[k][1])}" loading="lazy" allow="accelerometer; encrypted-media; picture-in-picture" allowfullscreen></iframe></div>`:'';
const tiq=(d,o)=>`<div class="tq rv"><div><p class="eyebrow">Al llegar</p><h3>Qué hacer en ${esc(nm(d))}</h3><p>Entradas, actividades y traslados con reserva en línea.</p></div><div><span class="afl">Te recomendamos</span><a class="kbtn" href="${TQ_ES+encodeURIComponent('https://www.tiqets.com/es/search?q='+nm(d))}" rel="sponsored noopener" target="_blank"><b>Tiqets</b><small>Ver actividades</small>${arrow}</a>${kb(td(301197,'https://www.getyourguide.es/s/?q='+encodeURIComponent(nm(d))),'GetYourGuide','Tours y excursiones')}<a class="kbtn" href="${WP_ES}" rel="sponsored noopener" target="_blank"><b>Welcome Pickups</b><small>Traslado del aeropuerto, según ciudad</small>${arrow}</a>${FLIBCO_C.has(d)?`<a class="kbtn" href="${FLIBCO}" rel="sponsored noopener" target="_blank"><b>Flibco</b><small>Autobús al aeropuerto</small>${arrow}</a>`:''}${TREN_C.has(d)?kb(td(374691),'Trainline','Billetes de tren y autobús'):''}${o==='ES'&&FERRY_C.has(d)?kb(td(327261),'Direct Ferries','Ir en barco desde España'):''}<p class="kn">Podemos recibir una comisión si contratas, sin coste para ti.</p></div></div>`;
// IATI Seguros (Tradedoubler 403039, sitio 3516061, EUR). Coberturas leídas en iatiseguros.com el 28/12/2026
const iati=u=>'https://clk.tradedoubler.com/click?p=403039&a=3516061&url='+encodeURIComponent('https://www.iatiseguros.com/'+u);
const IATI_SCH=iati('seguros-viaje/26756/seguro-viaje-barato-europa-schengen/');
// Fit 2 Trip (Tradedoubler 362997, EUR, 15 %): solo para quien reside en España, así que solo sale en las fichas desde España
const F2T='https://clk.tradedoubler.com/click?p=362997&a=3516061&url='+encodeURIComponent('https://www.fit2trip.es/');
const segBox=(sch,o)=>`<div class="tq rv"><div><p class="eyebrow">Antes de salir</p><h3>${sch?'El seguro que pide el visado':'Seguro de viaje'}</h3><p>${sch?'El visado Schengen exige 30.000 € de cobertura médica. IATI Básico llega a 150.000 €.':'Médico y hospital cubiertos lejos de casa.'} Contrátalo antes de viajar.</p></div><div><span class="afl">Te recomendamos</span><a class="kbtn" href="${esc(sch?IATI_SCH:iati('seguros-viaje/'))}" rel="sponsored noopener" target="_blank"><b>IATI Seguros</b><small>${sch?'Ver IATI Básico':'Ver seguros'}</small>${arrow}</a>${o==='ES'?`<a class="kbtn" href="${esc(F2T)}" rel="sponsored noopener" target="_blank"><b>Fit 2 Trip</b><small>También con enfermedades previas</small>${arrow}</a>${kb(td(343758),'AXA','Seguro de viaje desde España')}`:''}<p class="kn">Podemos recibir una comisión si contratas, sin coste para ti.</p></div></div>`;
function kit(o,d,cls=''){
 if(o==='ES'&&d&&RLAH.has(d))return `<div class="kit soft ${cls} rv">${bars}<div class="kt"><p class="eyebrow">Para tu viaje</p><h3>En ${esc(nm(d))} navegas como en casa</h3><p>Con línea española no pagas roaming. ¿Sales de la UE después?</p><a class="arrow" href="#esim">Ver eSIM para otros destinos ${arrow}</a></div></div>`;
 const pick=ESIM_P.filter(p=>p.aff);
 return `<div class="kit ${cls} rv">${bars}<div class="kt"><p class="eyebrow">Para tu viaje</p><h3>${d?`Aterriza en ${esc(nm(d))} con internet`:'Internet desde que aterrizas'}</h3><p>Instala la eSIM antes de salir. Sin roaming ni cambiar de número.</p></div>
 <div class="kb"><span class="afl">${AFL()}</span><div class="kbs">${(pick.length?pick:ESIM_P).map(kitBtn).join('')}</div><a class="kcalc" href="#esim">¿Cuántos datos necesito? ${arrow}</a>${pick.length?`<p class="kn">Podemos recibir una comisión si contratas, sin coste para ti.</p>`:''}</div></div>`}
function esimBox(o,d){
 const home=o==='ES'&&RLAH.has(d);
 return `<div class="aff"><span class="lbl">${ESIM_P.some(p=>p.aff)?'Empresas que recomendamos':'Servicios no oficiales'}</span><h3 style="font-size:19px">Internet en ${esc(nm(d))}</h3><p style="font-size:15px;margin:0 0 12px;color:var(--mute)">${home?`Con una línea española, en ${esc(nm(d))} navegas como en casa (roaming UE). Solo necesitas eSIM si gastas muchos datos.`:`${o==='ES'&&d==='GB'?'La regla de roaming de la UE no cubre el Reino Unido. ':''}Una eSIM de datos suele salir más barata que el roaming de tu operador.`}</p><p style="margin:0"><a class="arrow" href="#esim">Cómo elegir una eSIM ${arrow}</a></p></div>`}
function esimView(){
 const lbl=ESIM_P.some(p=>p.aff)?'Empresas que recomendamos':'Servicios no oficiales';
 const cards=ESIM_P.map(p=>`<div class="pcard${p.top?' top':''} rv">${p.top?'<span class="ptag">Destacada</span>':''}<h3>${esc(p.n)}</h3><p class="k">${esc(p.k)}</p><ul>${p.pts.map(x=>`<li>${check}<span>${esc(x)}</span></li>`).join('')}</ul>${p.top?esimA(p,'btn').replace('>'+esc(p.n)+'<','>Ver planes de '+esc(p.n)+'<'):esimA(p,'arrow')}</div>`).join('');
 const yn=(k,t,d,c='')=>`<div class="ync ${c} rv"><i>${ico(k)}</i><b>${t}</b><span>${d}</span></div>`;
 return `<section class="phead"><img src="img/avion.jpg" alt=""><div class="wrap"><div class="crumbs"><a href="#inicio">Inicio</a>/<a href="#herramientas">Herramientas</a>/<span>eSIM</span></div><p class="eyebrow" style="color:#ffb3a8">Antes de viajar</p><h1>eSIM: internet desde que aterrizas.</h1><p class="lead" style="color:#ffffffd0">Sin cambiar de tarjeta ni de número.</p></div></section>
 <section class="wrap band" style="padding-top:56px"><div class="rgrid"><article class="post vis">
 <p class="lead">Una SIM digital: la compras en línea, escaneas un QR y tienes datos al llegar.</p>
 <h2>¿Te hace falta?</h2>
 <div class="yn">${yn('no','Línea española en la UE','No. Navegas como en casa en la UE, Islandia, Liechtenstein, Noruega, Ucrania y Moldavia.','n')}${yn('ok','Fuera de esa zona','Sí suele compensar. Incluye el Reino Unido y cualquier línea de Latinoamérica.','y')}</div>
 <h2>¿Tu móvil es compatible?</h2>
 <div class="yn t3">${yn('phone','iPhone','Ajustes › General › Información. ¿Ves «EID»? Vale.')}${yn('phone','Android','Marca <b>*#06#</b>. ¿Sale un «EID»? Vale.')}${yn('lock','Móvil libre','Si está bloqueado a un operador, no sirve.')}</div>
 <h2>Instálala en 4 pasos</h2>
 ${stepCards(['wifi|Antes de salir|Instálala con wifi','sim|Solo para datos|Tu SIM sigue para llamadas y SMS','go|Itinerancia|Actívala en la eSIM, apágala en tu SIM','ok|No la borres|Hasta volver a casa'])}
 <h2>¿Cuántos datos necesitas?</h2>
 <div class="yn t3">${yn('go','Mapas','Casi nada si descargas la zona con wifi antes de salir.')}${yn('phone','Netflix en el móvil','1 GB cada 4 horas en automático; cada 6 en «Ahorro de datos».')}${yn('no','Vídeo a máxima calidad','1 GB cada 20 minutos o más. Mejor con wifi.')}</div>
 <h2>Resuelve tu duda</h2>
 ${acc('¿Qué móviles admiten eSIM?','iPhone: desde el XR, XS y XS Max. En los iPhone de China continental solo unos pocos modelos recientes la admiten. Google Pixel: todos desde el Pixel 4. En otras marcas, marca *#06# y busca el código EID.')}
 ${acc('¿Cómo sé si mi móvil está libre?','En iPhone: Ajustes › General › Información. En «Bloqueo del operador» debe poner «Sin restricciones de SIM». En Android, pregunta a tu operador.')}
 ${acc('¿Dónde se añade?','iPhone: Ajustes › Datos móviles › Añadir eSIM. Pixel: Ajustes › Red e Internet › SIM › Añadir SIM. En otros Android, busca «eSIM» en los ajustes.')}
 ${acc('¿Pierdo mi número?','No. Tu línea sigue en el móvil: la eSIM se suma. Un iPhone compatible puede tener dos eSIM activas a la vez, la de casa y la del viaje.')}
 ${acc('¿Cuánto tiempo puedo usar mi línea española en la UE?','La norma es para viajar. Si durante 4 meses pasas más tiempo y gastas más datos fuera que en España, tu operador puede pedirte explicaciones y, después, aplicar un recargo pequeño.')}
 ${acc('¿Y si llamo desde España a otro país de la UE?','Eso no es roaming. Es una llamada internacional y se paga aparte, según tu tarifa.')}
 ${acc('¿Y en un barco o un avión?','Si el móvil se conecta por satélite, las normas europeas no valen y sale caro. Ponlo en modo avión. En la UE, el servicio se corta al llegar a 50 € de gasto extra, salvo que elijas otro límite.')}
 ${acc('¿Suiza y Reino Unido entran en el roaming europeo?','No por ley. Algunos operadores los incluyen: míralo en tu contrato antes de salir.')}
 <h2>Compara</h2>
 <p class="afl">${lbl}</p>
 <div class="pcards">${cards}</div>
 <p class="src">Datos de las webs de cada proveedor, consultadas el 21/12/2026. Los precios cambian: compruébalos en su web.</p>
 ${srcList([['Comisión Europea: roaming, preguntas y respuestas',RLAH_URL],['Tu Europa: roaming','https://europa.eu/youreurope/citizens/consumers/internet-telecoms/mobile-roaming-costs/index_es.htm'],['Apple: eSIM en el extranjero','https://support.apple.com/es-lamr/118227'],['Google: eSIM en Pixel','https://support.google.com/pixelphone/answer/7086887'],['Netflix: consumo de datos','https://help.netflix.com/en/node/87'],['Google Maps: mapas sin conexión','https://support.google.com/maps/answer/6291838?hl=es'],...ESIM_P.map(p=>[p.n,p.src])])}
 <p class="src">${ESIM_P.some(p=>p.aff)?'Algunos enlaces son de afiliado: si compras, Victyc recibe una comisión sin coste para ti. ':''}<a href="#afiliados">Cómo se financia Victyc</a>.</p>
 </article>
 <aside class="side"><div class="aff"><span class="lbl">${lbl}</span><h3 style="font-size:19px">Ver planes</h3><div style="display:grid;gap:10px">${ESIM_P.map(p=>esimA(p,'arrow')).join('')}</div><p class="kn">Podemos recibir una comisión si contratas, sin coste para ti.</p></div><div class="box mini"><h3>Requisitos de entrada</h3>${miniSearch(origin,'US')}</div></aside></div></section>`}

/* movimiento */
let pars=[];
const hdr=$('#top');
const onScroll=()=>{hdr.classList.toggle('solid',scrollY>40);const y=scrollY;if(y<1100)pars.forEach(p=>p.style.transform=`translateY(${y*p.dataset.k}px) scale(1.04)`)};
let tick=false;addEventListener('scroll',()=>{if(tick)return;tick=true;requestAnimationFrame(()=>{onScroll();tick=false})},{passive:true});

function viewFor(h){
 let html,view='inicio',after=null,title='',desc='';
 let m;const bc=becasFor(h);if(bc)return bc;
 if(m=h.match(/^ruta-([a-z]{2})-([a-z]{2})$/)){const o=m[1].toUpperCase(),d=m[2].toUpperCase();if(REQ[o]&&DESTS.includes(d)&&o!==d){setOrigin(o);html=route(o,d);view='';}}
 else if(m=h.match(/^destinos(?:-([a-z]{2}))?$/)){const o=m[1]?m[1].toUpperCase():origin;if(REQ[o]){setOrigin(o);html=dirView(o);view='destinos';after=()=>drawDir(o)}}
 else if(m=h.match(/^viajar-a-([a-z]{2})$/)){const d=m[1].toUpperCase();if(HUB.includes(d)){html=hubView(d);view='destinos'}}
 else if(h==='working-holiday'){html=whHub();view='visados'}
 else if(m=h.match(/^wh-([a-z]{2})-([a-z]{2})$/)){const o=m[1].toUpperCase(),c=m[2].toUpperCase();if(LV[c]&&lvEl(c,o)){html=whPage(o,c);view='visados';after=()=>whAfter(o,c)}}
 else if(h==='visados'){html=lvHub();view='visados';after=()=>drawLv()}
 else if(m=h.match(/^visados-([a-z]{2})$/)){const c=m[1].toUpperCase();if(LV[c]){html=lvView(c);view='visados';after=()=>{const po=$('#lvPO');if(po&&po.value!==origin){po.value=origin;$('#lvPR').innerHTML=fix(lvPass(c,origin))}const a=location.hash.slice(1);const el=BASE&&a&&document.getElementById(a);if(el){el.open=true;setTimeout(()=>el.scrollIntoView({block:'start'}),60)}}}}
 else if(h==='novedades'){html=cambiosView();view='guias'}
 else if(h==='guias'){html=guidesView();view='guias'}
 else if(m=h.match(/^guia-([a-z0-9-]+)$/)){if(G[m[1]]){html=guideView(G[m[1]]);view='guias'}}
 else if(h==='blog'){html=blogView();view='blog'}
 else if(m=h.match(/^blog-tema-([a-z]+)$/)){if(BCATS[m[1]]){html=blogView(m[1]);view='blog'}}
 else if(m=h.match(/^blog-([a-z0-9-]+)$/)){if(BP[m[1]]){html=postView(BP[m[1]]);view='blog';after=()=>bindProg()}}
 else if(['metodo','legal','afiliados'].includes(h)){html=textView(h);view=h==='metodo'?'metodo':''}
 else if(h==='esim'){html=esimView();view='herramientas'}
 else if(h==='herramientas'){html=toolsView();view='herramientas'}
 else if(h==='calculadora-schengen'){html=calcView();view='herramientas';after=()=>{addStay(-40,-30);addStay(-10,-3);calc()}}
 else if(h==='comparar'){html=cmpView();view='herramientas';after=()=>drawCmp()}
 else if(h==='widget'){html=wgView();view='herramientas';after=()=>bindWg()}
 else if(h==='web-oficial'){html=woView();view='herramientas';after=()=>bindWo()}
 else if(h==='varios-paises'){html=rvView();view='herramientas';after=()=>bindRv()}
 else if(h==='espera-visa-americana'){html=esperaView();view='herramientas';after=()=>bindEsp()}
 if(!html){html=home();view='inicio';after=()=>paintHome(origin)}
 return {html,view,after};
}
/* Reforços SEO per fitxa: títol i descripció propis i notes verificades (fonts: home-affairs.ec.europa.eu, 03/01/2025; commission.europa.eu, 10/04/2026; exteriores.gob.es Paraguay, 07/05/2026) */
const SEO_R={'CR-NO':{t:'¿Noruega pide visa a costarricenses? No, hasta 90 días',d:'Los costarricenses viajan a Noruega sin visa hasta 90 días en 180 (Schengen). Pasaporte, dinero que pueden pedir (1.300 NOK al día sin alojamiento) y ETIAS.',n:['Al entrar se aplica el Sistema de Entradas y Salidas (EES), en marcha desde el 10 de abril de 2026: registra el pasaporte, los datos biométricos y las entradas y salidas. No se pide antes del viaje.']},'SV-IT':{t:'Requisitos para viajar a Italia desde El Salvador: sin visa',d:'Los salvadoreños viajan a Italia sin visa hasta 90 días en 180. Pasaporte, dinero que pueden pedir (269,60 € de 1 a 5 días), aduana y ETIAS.',n:['Al entrar se aplica el Sistema de Entradas y Salidas (EES), en marcha desde el 10 de abril de 2026: registra el pasaporte, los datos biométricos y las entradas y salidas. No se pide antes del viaje.']},'VE-PT':{t:'Requisitos para viajar a Portugal desde Venezuela: sin visa',d:'Los venezolanos viajan a Portugal sin visa hasta 90 días en 180. Pasaporte, dinero que pueden pedir (40 € al día y 75 € por entrada) y declaración de entrada.'},'SV-PT':{t:'Requisitos para viajar a Portugal desde El Salvador: sin visa',d:'Los salvadoreños viajan a Portugal sin visa hasta 90 días en 180. Pasaporte, dinero que pueden pedir (40 € al día y 75 € por entrada) y declaración de entrada.'},'ES-PY':{t:'Requisitos para viajar a Paraguay desde España: sin visado',d:'Los españoles viajan a Paraguay sin visado hasta 90 días, con una sola prórroga. Pasaporte con 3 meses de validez y cuándo exigen la fiebre amarilla.',n:['La prórroga se pide una sola vez, en la Dirección General de Migraciones de Paraguay, antes de que venzan los 90 días.','Exteriores indica que si llegas desde Brasil, Bolivia, Perú o Venezuela debes estar vacunado contra la fiebre amarilla y llevar el certificado internacional de vacunación.']},'MX-RO':{t:'¿Rumanía pide visa a mexicanos? No, hasta 90 días',d:'Los mexicanos viajan a Rumanía sin visa hasta 90 días en 180. Rumanía es parte plena de Schengen desde 2025: pasaporte, dinero, EES y ETIAS.',n:['Rumanía es parte plena del espacio Schengen desde el 1 de enero de 2025: los 90 días se cuentan junto con los que pases en los demás países Schengen.','Al entrar se aplica el Sistema de Entradas y Salidas (EES), en marcha desde el 10 de abril de 2026: registra el pasaporte, los datos biométricos y las entradas y salidas. No se pide antes del viaje.']}};
function meta(h){let m;const T=' | Victyc';const bm=becasMeta(h);if(bm)return bm;
 if(m=h.match(/^ruta-([a-z]{2})-([a-z]{2})$/)){const o=m[1].toUpperCase(),d=m[2].toUpperCase();if(SEO_R[o+'-'+d]){const x=SEO_R[o+'-'+d];return [x.t+T,x.d]}if(REQ[o]&&REQ[o][d]){const c=REQ[o][d],s=st(c),p=getProg(o,d,s,c),pr=PAIR[o+'-'+d],v=pr&&pr.facts?pr:p;
  const W=VW(o),Wc=W[0].toUpperCase()+W.slice(1);
  const t0=`Requisitos y ${W} para viajar a ${nm(d)} desde ${nm(o)}`,t1=`${t0}: ${v?v.name:s[0]}`;
  return [(t1.length<=62?t1:t0)+T,`¿Necesitas ${W} para viajar de ${nm(o)} a ${nm(d)}? ${v?v.full:s[0]}.${(()=>{const f=v&&v.facts.find(x=>/tasa|precio|coste|gratu/i.test(x[1]));return f?' Precio oficial: '+f[0]+'.':''})()} Pasos, documentos y enlace a la web oficial.`]}}
 if(m=h.match(/^viajar-a-([a-z]{2})$/)){const d=m[1].toUpperCase();if(HUB.includes(d)){const os=ORIG.filter(o=>o!==d),f=os.filter(o=>st(REQ[o][d])[1]==='f').length;return [`Requisitos para viajar a ${nm(d)}: ¿necesitas visa? Por país${T}`,['AT','SK'].includes(d)?`Requisitos para viajar a ${nm(d)}: pasaporte, visa y estancia según tu nacionalidad. ${f} de ${os.length} países hispanohablantes entran sin visa hasta 90 días en 180.`:`Requisitos y visa para viajar a ${nm(d)} según tu nacionalidad: ${f} de ${os.length} países hispanohablantes entran sin visa. Tabla con estancia, requisito y ficha de cada pasaporte.`]}}
 if(m=h.match(/^destinos-([a-z]{2})$/)){const o=m[1].toUpperCase();if(REQ[o]){const c=counts(o)[0],own={HN:`Con pasaporte hondureño entras sin visa en ${c.f} destinos, como España, Francia y Japón. Estados Unidos, Canadá y México piden visa. Lista completa por país.`,CL:`Con pasaporte chileno entras sin visa en ${c.f} destinos, como España, Francia y Japón. Estados Unidos (ESTA), Reino Unido y Canadá piden permiso online.`}[o];return [`Países sin ${VW(o)} con pasaporte de ${nm(o)}: ${c.f||0} destinos${T}`,own||`${GENT[o]?`Países sin ${VW(o)} para ${GENT[o][1]}: ${c.f||0} destinos con ${pasDe(o)}`:`Con pasaporte de ${nm(o)} entras sin ${VW(o)} en ${c.f||0} países`}. Lista de ${DESTS.length-1} destinos: sin ${VW(o)}, con e-Visa o con visado.`]}}
 if(m=h.match(/^guia-(.+)$/)){const g=G[m[1]];if(g)return [g.t+T,g.d]}
 if(m=h.match(/^blog-tema-(.+)$/)){if(BCATS[m[1]])return [`${BCATS[m[1]]}: artículos del blog${T}`,`Artículos de Victyc sobre ${BCATS[m[1]].toLowerCase()}: consejos y datos para viajeros hispanohablantes, con fuentes oficiales.`]}
 if(m=h.match(/^blog-(.+)$/)){const p=BP[m[1]];if(p)return [p.t+T,p.d]}
 if(m=h.match(/^visados-([a-z]{2})$/)){const c=m[1].toUpperCase();if(LV[c])return [`Visados para estudiar, trabajar o vivir en ${nm(c)}${T}`,`${LV[c].types.map(t=>LV_T[t.id]).join(', ')}: requisitos, tasas oficiales y web de cada visado de larga estancia en ${nm(c)}.`]}
 if(h==='working-holiday')return [`Working Holiday para hispanohablantes: qué países tienen acuerdo con el tuyo${T}`,`Programas de vacaciones y trabajo en ${WH_D.length} países para pasaportes de ${WH_O.map(nm).join(', ')}: edad, cupo y tasa oficial.`];
 if(m=h.match(/^wh-([a-z]{2})-([a-z]{2})$/)){const o=m[1].toUpperCase(),c=m[2].toUpperCase();if(LV[c]&&lvEl(c,o)){const p=(WH_P[c]||{})[o]||[];const x=WH_X[o+'-'+c];if(x&&x.seo)return [x.seo[0]+T,x.seo[1]];return [`Working Holiday en ${nm(c)} con pasaporte de ${nm(o)}: requisitos y cupo${T}`,`Visado de vacaciones y trabajo en ${nm(c)} para ${nm(o)}${p[0]?': '+p[0]:''}${p[1]?', cupo '+p[1]:''}. Requisitos, tasa oficial, calculadora y enlace a la web oficial.`]}}
 if(h==='visados')return [`Visados para estudiar, trabajar o vivir en el extranjero${T}`,`Visados de estudios, trabajo, nómada digital, Working Holiday y residencia en ${LV_C.length} países, con fuentes oficiales.`];
 const F={novedades:['Cambios en visados y tasas 2026 y 2027: qué es nuevo y desde cuándo','Los últimos cambios en visados, ESTA, ETA y requisitos de entrada, con fecha, nacionalidades afectadas y fuente oficial.'],esim:['eSIM para viajar: cuándo compensa y cómo elegirla','Qué es una eSIM, cuándo te ahorra dinero frente al roaming, cómo comprobar si tu móvil es compatible y comparativa de Airalo, Holafly y Saily.'],blog:['Blog de viajes y visados','Consejos, documentos, datos y novedades para viajeros hispanohablantes, siempre con su fuente oficial.'],destinos:['Directorio de destinos por pasaporte','Requisitos de entrada en cada país del mundo para viajeros hispanohablantes.'],guias:['Guías de visados y autorizaciones de viaje','Novedades sobre ESTA, ETA, eTA, ETIAS y visados, con fuentes oficiales.'],herramientas:['Herramientas gratuitas para viajeros','Calculadora Schengen 90/180, comparador de pasaportes y directorio de destinos.'],'calculadora-schengen':['Calculadora Schengen 90/180 días','Calcula cuántos días te quedan en el espacio Schengen según la regla de 90 días en 180.'],widget:['Widget gratis «¿Necesito visado?» para tu web o blog','Añade a tu blog o web de viajes un buscador de requisitos de entrada y visados para viajeros hispanohablantes. Gratis, sin registro y sin cookies.'],'web-oficial':['¿Es oficial esta web? Comprueba dónde pedir la ESTA, la ETA o el visado','Pega la dirección y mira si es la web del gobierno o un intermediario que cobra de más. Lista de webs oficiales de ESTA, ETA, eTA, K-ETA, ETIAS y visados.'],'varios-paises':['Viaje por varios países: qué visado necesitas en cada destino','Añade todos los países de tu viaje y mira qué te pide cada uno según tu pasaporte: sin visado, permiso online o visado. Con aviso de los días Schengen.'],'espera-visa-americana':['Cita para la visa americana: meses de espera por consulado','Cuánto tarda la cita de la visa americana en cada consulado de México, Colombia, Perú, Centroamérica, Sudamérica y España. Datos oficiales del Departamento de Estado.'],comparar:['Comparar pasaportes','Compara dos nacionalidades hispanohablantes y mira adónde entra cada una sin visado.'],metodo:['Cómo trabajamos','Fuentes oficiales, datos verificados y datos orientativos en Victyc.'],legal:['Aviso legal y privacidad','Aviso legal y política de privacidad de Victyc.'],afiliados:['Publicidad y afiliados','Cómo se financia Victyc y cómo marcamos los enlaces de afiliado.']};
 if(F[h])return [F[h][0]+T,F[h][1]];
 return ['Victyc · Requisitos de entrada y visados para viajeros hispanohablantes','Qué visado o autorización necesitas para viajar desde cualquier país hispanohablante: precios oficiales verificados, pasos y enlace a la web del gobierno.']}
/* Huella del contenido: el build la escribe en <main data-pre>. Si coincide con lo que se iba a pintar, la página ya está hecha y no se repinta. */
const huella=t=>{let a=5381;for(let i=0;i<t.length;i++)a=(a*33^t.charCodeAt(i))>>>0;return a.toString(36)};
function render(){
 if(BASE&&location.hash.length>1&&/^#[a-z0-9-]+$/.test(location.hash)&&P2H(location.pathname)==='inicio'){location.replace(H2P(location.hash.slice(1)));return}
 const h=BASE?P2H(location.pathname):(location.hash.slice(1)||'inicio');
 const {html,view,after}=viewFor(h);const [t]=meta(h);document.title=t;
 const app=$('#app'),out=fix(html),hecha=app.dataset.pre===huella(out);delete app.dataset.pre;
 if(!hecha){app.className='view';app.innerHTML=out}
 document.querySelectorAll('nav.main a[data-v]').forEach(a=>a.toggleAttribute('aria-current',a.dataset.v===view));
 hdr.classList.remove('open');$('#burger').setAttribute('aria-expanded','false');closeMenus();
 bindPass();if(after)after();
 pars=[...document.querySelectorAll('.par')];
 if(!hecha)window.scrollTo({top:0,behavior:'instant'});onScroll();
}
function closeMenus(except){document.querySelectorAll('.dd').forEach(d=>{if(d!==except){d.classList.remove('on');const b=d.querySelector('.ddt');if(b)b.setAttribute('aria-expanded','false')}})}

document.addEventListener('submit',e=>{if(e.target.id==='calcF'){e.preventDefault();return}if(e.target.id==='mini'){e.preventDefault();const o=$('#mO').value,d=$('#mD').value;if(o!==d)go(pairLink(o,d))}});
document.addEventListener('change',e=>{
 if(e.target.id==='dO'){go('destinos-'+e.target.value.toLowerCase())}
 if(e.target.id==='cA'||e.target.id==='cB')drawCmp();
 if(e.target.closest('#calcF'))calc();
 if(e.target.id==='mosO'||e.target.id==='pwO'){setOrigin(e.target.value);const s=$('#selO');if(s){s.value=e.target.value;s.dispatchEvent(new Event('change'))}else paintHome(e.target.value)}
});
document.addEventListener('input',e=>{if(e.target.id==='dq'){q=e.target.value;drawDir(origin)}if(e.target.closest('#calcF'))calc()});
document.addEventListener('click',e=>{
 const ja=e.target.closest('a[data-a]');if(ja){const t=document.getElementById(ja.dataset.a);if(t){e.preventDefault();t.open=true;t.scrollIntoView({behavior:'smooth',block:'start'});if(BASE)history.replaceState(null,'','#'+t.id)}return}
 const b=e.target.closest('#ftabs button');if(b){filt=b.dataset.k;document.querySelectorAll('#ftabs button').forEach(x=>x.setAttribute('aria-selected',x===b));drawDir(origin)}
 const tr=e.target.closest('tr[data-h]');if(tr&&!e.target.closest('a'))go(tr.dataset.h);
 const dd=e.target.closest('.ddt');if(dd){const p=dd.parentElement;const on=!p.classList.contains('on');closeMenus(p);p.classList.toggle('on',on);dd.setAttribute('aria-expanded',on);return}
 if(e.target.closest('.menu a')){hdr.classList.add('closing');setTimeout(()=>hdr.classList.remove('closing'),400)}
 const add=e.target.closest('#addStay');if(add){addStay();calc()}
 const rm=e.target.closest('.stay button');if(rm){rm.closest('.stay').remove();calc()}
});
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeMenus()});
let progEl=null;function bindProg(){progEl=$('#rprog');updProg()}
function updProg(){if(!progEl||!progEl.isConnected)return;const a=document.querySelector('article.post');if(!a)return;const r=a.getBoundingClientRect(),t=r.height-innerHeight*.6;progEl.style.transform=`scaleX(${Math.min(1,Math.max(0,-r.top/(t>0?t:1)))})`}
addEventListener('scroll',updProg,{passive:true});
document.addEventListener('click',e=>{const a=e.target.closest('a[data-toc]');if(!a)return;e.preventDefault();const t=document.getElementById(a.getAttribute('href').slice(1));if(t)t.scrollIntoView({behavior:'smooth',block:'start'})});

$('#burger').addEventListener('click',()=>{const o=hdr.classList.toggle('open');$('#burger').setAttribute('aria-expanded',o)});
$('#mDest').innerHTML=fix(['US','JP','FR','PE','GB','MX'].map(d=>d===origin?'ES':d).map(d=>`<a href="${pairLink(origin,d)}" data-d="${d}"><img src="${img(d)}" sizes="170px" alt="" loading="lazy"><span>${esc(nm(d))}</span></a>`).join(''));
$('#mOrig').innerHTML=origSorted.map(o=>`<a href="#destinos-${o.toLowerCase()}">Viajar desde ${esc(nm(o))}</a>`).join('');
const LV_MENU=[...(window.VICTYC_LARGAS_C||LV_C)].sort((a,b)=>coll.compare(nm(a),nm(b)));
$('#mLv').innerHTML=LV_MENU.map(c=>`<a href="#visados-${c.toLowerCase()}">${esc(nm(c))}</a>`).join('');
$('#fLv').innerHTML=LV_MENU.map(c=>`<a href="#visados-${c.toLowerCase()}">${esc(nm(c))}</a>`).join('');
$('#mGuides').innerHTML=GUIDES.map(g=>`<a href="#guia-${g.id}">${esc(g.t)}</a>`).join('');
$('#fOrig').innerHTML=origSorted.slice(0,10).map(o=>`<a href="#destinos-${o.toLowerCase()}">${esc(nm(o))}</a>`).join('');
$('#fOrig2').innerHTML=origSorted.slice(10).map(o=>`<a href="#destinos-${o.toLowerCase()}">${esc(nm(o))}</a>`).join('');
$('#mBlog').innerHTML=Object.entries(BCATS).map(([k,v])=>`<a href="#blog-tema-${k}">${esc(v)}</a>`).join('');
$('#mBlogP').innerHTML=POSTS.slice(0,4).map(p=>`<a href="#blog-${p.id}">${esc(p.t)}</a>`).join('');
$('#fGuides').innerHTML=GUIDES.map(g=>`<a href="#guia-${g.id}">${esc(g.t.split(':')[0])}</a>`).join('');

/* herramientas */
const acc=(t,b)=>`<details class="acc"><summary>${t}<i aria-hidden="true"></i></summary><div class="body"><p>${b}</p></div></details>`;
const toolCards=()=>`<div class="tools2">
 <a class="tool rv" href="#calculadora-schengen"><div><i class="tico">${ico('calc')}</i><p class="eyebrow">Europa</p><h3>Calculadora Schengen 90/180</h3><p>Cuántos días te quedan en Europa y hasta qué fecha puedes quedarte.</p></div><span class="arrow">Calcular ${arrow}</span></a>
 <a class="tool rv" href="#comparar"><div><i class="tico">${ico('cmp')}</i><p class="eyebrow">Pasaportes</p><h3>Comparar pasaportes</h3><p>Adónde entra cada uno sin visado y en qué destinos se diferencian.</p></div><span class="arrow">Comparar ${arrow}</span></a>
 <a class="tool rv" href="#varios-paises"><div><i class="tico">${ico('list')}</i><p class="eyebrow">Itinerario</p><h3>Viaje por varios países</h3><p>Todos los destinos de tu viaje y qué te pide cada uno, en una sola lista.</p></div><span class="arrow">Planificar ${arrow}</span></a>
 <a class="tool rv" href="#espera-visa-americana"><div><i class="tico">${ico('cal')}</i><p class="eyebrow">Estados Unidos</p><h3>Espera de la cita para la visa</h3><p>Meses hasta la primera entrevista en cada consulado, con datos oficiales.</p></div><span class="arrow">Ver esperas ${arrow}</span></a>
 <a class="tool rv" href="#web-oficial"><div><i class="tico">${ico('lock')}</i><p class="eyebrow">Seguridad</p><h3>¿Es oficial esta web?</h3><p>Pega la dirección y mira si es del gobierno o un intermediario que cobra de más.</p></div><span class="arrow">Comprobar ${arrow}</span></a>
 <a class="tool rv" href="#esim"><div><i class="tico">${ico('sim')}</i><p class="eyebrow">Conectividad</p><h3>eSIM para viajar</h3><p>Internet desde que aterrizas, sin cambiar de tarjeta.</p></div><span class="arrow">Ver guía ${arrow}</span></a>
 <a class="tool rv" href="#destinos"><div><i class="tico">${ico('list')}</i><p class="eyebrow">Directorio</p><h3>${DESTS.length} destinos por pasaporte</h3><p>Qué te piden en cada país: nada, un permiso online o un visado.</p></div><span class="arrow">Ver destinos ${arrow}</span></a>
</div>`;
function toolsView(){return `<section class="phead"><img src="img/es.jpg" alt=""><div class="wrap"><div class="crumbs"><a href="#inicio">Inicio</a>/<span>Herramientas</span></div><p class="eyebrow" style="color:#ffb3a8">Herramientas gratuitas</p><h1>Planifica tu viaje sin sorpresas.</h1></div></section>
 <section class="wrap band" style="padding-top:56px">${toolCards()}</section>
 <section class="band" style="background:var(--soft)"><div class="wrap"><div class="sh"><h2>¿Cuál necesitas?</h2></div><div>
  ${acc('Voy a Europa y no soy de la UE',`Mira en tu ruta si entras sin visado. Si es así, tienes 90 días en cualquier periodo de 180: cuéntalos con la <a href="#calculadora-schengen">calculadora Schengen</a>.`)}
  ${acc('Tengo dos nacionalidades',`<a href="#comparar">Compara tus dos pasaportes</a> y verás en qué destinos te conviene más viajar con uno que con otro.`)}
  ${acc('Todavía no sé adónde ir',`En el <a href="#destinos">directorio de destinos</a> ves todos los países según tu pasaporte, separados por requisito.`)}
  ${acc('Tengo un blog o una web de viajes','Pon gratis nuestro buscador «¿Necesito visado?» en tu web: <a href="#widget">consigue el código del widget</a>.')}
  ${acc('Quiero quedarme a vivir, estudiar o trabajar',`Estas herramientas son para viajes cortos. Para estancias largas, entra en <a href="#visados">Vivir fuera</a>.`)}
 </div></div></section>`}

const SCH_URL='https://home-affairs.ec.europa.eu/policies/schengen/schengen-visas/short-stay-calculator_en';
const ymd=d=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
const pd=s=>{if(!s)return null;const [y,m,d]=s.split('-').map(Number);return new Date(y,m-1,d)};
const addD=(d,n)=>{const x=new Date(d);x.setDate(x.getDate()+n);return x};
const fmt=d=>d.toLocaleDateString('es-ES',{day:'numeric',month:'short',year:'numeric'});
let sid=0;
function addStay(a,b){const L=$('#stays');if(!L)return;const t=new Date();const i=sid++;
 L.insertAdjacentHTML('beforeend',`<div class="stay"><label for="sa${i}">Entrada<input type="date" id="sa${i}" value="${a!=null?ymd(addD(t,a)):''}"></label><label for="sb${i}">Salida<input type="date" id="sb${i}" value="${b!=null?ymd(addD(t,b)):''}"></label><button type="button" aria-label="Quitar estancia">×</button><p class="serr" role="alert" hidden>La salida es anterior a la entrada: corrige las fechas. Esta estancia no se cuenta.</p></div>`)}
function calcView(){return `<section class="phead"><img src="img/fr.jpg" alt=""><div class="wrap"><div class="crumbs"><a href="#inicio">Inicio</a>/<a href="#herramientas">Herramientas</a>/<span>Calculadora Schengen</span></div><p class="eyebrow" style="color:#ffb3a8">Herramienta gratuita</p><h1>Calculadora Schengen 90/180.</h1><p class="lead" style="color:#ffffffd0">Si entras en Europa sin visado, puedes quedarte un máximo de 90 días en cualquier periodo de 180. Calcula cuántos te quedan.</p></div></section>
 <section class="wrap band" style="padding-top:56px"><div class="calc">
  <form id="calcF">
   <label class="field" for="ctrl">Fecha de control (el día que quieres comprobar)<input type="date" id="ctrl" value="${ymd(new Date())}"></label>
   <h3 style="margin-top:24px">Tus estancias en el espacio Schengen</h3>
   <div id="stays"></div>
   <p style="margin-top:16px"><button type="button" class="btn" id="addStay">+ Añadir estancia</button></p>
   <h3 style="margin-top:30px">La regla, en 20 segundos</h3><div class="ytsh"><iframe src="https://www.youtube-nocookie.com/embed/vE-jM5cuob8?rel=0" title="¿Cuántos días puedes estar en Europa? La regla 90/180" loading="lazy" allow="accelerometer; encrypted-media; picture-in-picture" allowfullscreen></iframe></div>
   <p class="src" style="margin-top:16px">Ejemplo precargado con dos viajes recientes: cambia las fechas por las tuyas.</p>
  </form>
  <div class="result" aria-live="polite"><p style="margin:0 0 6px">Días disponibles en la fecha de control</p><div class="n num" id="rLeft">90</div><p id="rUsed" style="margin-top:10px"></p>
   <div class="days" id="rDays" aria-hidden="true"></div><p class="src" style="color:#9a978f;margin:0">Los últimos 180 días hasta la fecha de control. En rojo, días en Schengen.</p>
   <p id="rMsg" style="margin:18px 0 0;color:#fff;font-weight:600"></p></div>
 </div></section>
 <section class="band" style="background:var(--soft)"><div class="wrap"><div class="sh"><h2>Cómo se cuentan los días.</h2></div>
  <div class="tools2"><div class="tool"><i class="tico">${ico('calc')}</i><div><h3>90 de 180</h3><p>Cada día se miran los 180 anteriores. En esa ventana no puede haber más de 90 días dentro.</p></div></div>
  <div class="tool"><i class="tico">${ico('list')}</i><div><h3>Entrada y salida cuentan</h3><p>Llegar un viernes e irte el domingo son 3 días, no 2.</p></div></div>
  <div class="tool"><i class="tico">${ico('cmp')}</i><div><h3>90 días fuera, a cero</h3><p>Si pasas 90 días seguidos fuera, puedes volver a estar hasta 90.</p></div></div></div>
  <div style="margin-top:44px">
  ${acc('Un ejemplo con fechas',`Estuviste en Schengen solo el 1 de enero de 2024 y vuelves el 1 de junio. El último día que puedes estar es el <strong>29 de agosto</strong>: el 1 de enero ya ha salido de la ventana de 180 días y tienes los 90 completos.`)}
  ${acc('Qué países suman',`Los 29 del espacio Schengen, todos juntos: 25 de la UE más Islandia, Noruega, Suiza y Liechtenstein. Dan igual las fronteras que cruces dentro. <strong>Irlanda y Chipre no cuentan</strong>, porque no son Schengen.`)}
  ${acc('Qué días no cuentan',`Los que pasas con un permiso de residencia o un visado de larga duración (tipo D) de un país Schengen.`)}
  ${acc('A quién se aplica',`A quienes no son ciudadanos de la UE y viajan para una estancia corta, con visado Schengen o sin él. Si tienes visado, no puedes pasar tampoco de los días que indica.`)}
  ${acc('¿El resultado me da derecho a quedarme?',`No. Es una ayuda para planificar y la decisión es de las autoridades de frontera. Compruébalo también en la <a href="${SCH_URL}" rel="noopener">calculadora de la Comisión Europea</a> y mira su <a href="https://ec.europa.eu/assets/home/visa-calculator/docs/short_stay_schengen_calculator_user_manual_en.pdf" rel="noopener">manual oficial</a>, de donde sale el ejemplo.`)}
  </div></div></section>`}
function calc(){
 const c=pd($('#ctrl')&&$('#ctrl').value);if(!c)return;const start=addD(c,-179);const used=new Set();
 let bad=0;
 document.querySelectorAll('.stay').forEach(r=>{const I=r.querySelectorAll('input'),[a,b]=[...I].map(i=>pd(i.value)),x=!!(a&&b&&b<a);r.querySelector('.serr').hidden=!x;I[1].setAttribute('aria-invalid',x);if(x)bad++;if(!a||!b||x)return;for(let d=new Date(a);d<=b;d=addD(d,1)){if(d>=start&&d<=c)used.add(ymd(d))}});
 const u=used.size,left=Math.max(0,90-u);
 $('#rLeft').textContent=left;$('#rUsed').textContent=`Has usado ${u} de 90 días entre el ${fmt(start)} y el ${fmt(c)}.`;
 let h='';for(let i=0;i<180;i++){const d=addD(start,i);h+=`<i class="${used.has(ymd(d))?'u':''}${i===179?' t':''}"></i>`}$('#rDays').innerHTML=h;
 $('#rMsg').textContent=u>90?`Superas el máximo en ${u-90} días.`:(left===0?'No te quedan días disponibles en esa fecha.':'Puedes estar en Schengen en esa fecha.');
 $('#rMsg').style.color=u>90?'#ff8f80':'#fff';
 // última fecha posible si te quedas seguido desde la fecha de control
 if(u<=90){const all=new Set();document.querySelectorAll('.stay').forEach(r=>{const [a,b]=[...r.querySelectorAll('input')].map(i=>pd(i.value));if(!a||!b||b<a)return;for(let d=new Date(a);d<=b&&d<c;d=addD(d,1))all.add(ymd(d))});
  let last=null;for(let d=c,k=0;k<90;d=addD(d,1),k++){all.add(ymd(d));let n=0;for(let i=0;i<180;i++)if(all.has(ymd(addD(d,-i))))n++;if(n>90)break;last=d}
  if(last)$('#rMsg').textContent=`Si estás en Schengen desde ese día sin salir, puedes quedarte hasta el ${fmt(last)}.`}
 if(bad){$('#rMsg').textContent=`Ojo: ${bad===1?'hay una estancia con la salida anterior a la entrada y no está contada':`hay ${bad} estancias con la salida anterior a la entrada y no están contadas`}. Corrige las fechas.`;$('#rMsg').style.color='#ff8f80'}
}

function cmpView(){const b=origin==='MX'?'ES':'MX';return `<section class="phead"><img src="img/us-skyline.jpg" alt=""><div class="wrap"><div class="crumbs"><a href="#inicio">Inicio</a>/<a href="#herramientas">Herramientas</a>/<span>Comparar pasaportes</span></div><p class="eyebrow" style="color:#ffb3a8">Herramienta gratuita</p><h1>Comparar pasaportes.</h1><p class="lead" style="color:#ffffffd0">Elige dos nacionalidades y mira adónde puede viajar cada una sin visado previo.</p></div></section>
 <section class="wrap band" style="padding-top:56px">
  <div class="tools"><label for="cA">Pasaporte A<select id="cA">${opt(origSorted,origin)}</select></label><label for="cB">Pasaporte B<select id="cB">${opt(origSorted,b)}</select></label></div>
  <div class="cmpx" id="cmpTop"></div>
  <h2 style="font-size:clamp(26px,3vw,38px)" id="cmpH"></h2>
  <table class="dt"><thead><tr><th>Destino</th><th id="thA"></th><th id="thB"></th></tr></thead><tbody id="cmpRows"></tbody></table>
  <p class="src" style="margin-top:24px">* Dato orientativo (<a href="${DATASET_URL}" rel="noopener">${esc(DATASET)}</a>). Sin asterisco: comprobado en una fuente oficial, enlazada en la ficha.</p>
 </section>
 <section class="band" style="background:var(--soft)"><div class="wrap"><div class="sh"><h2>Cómo leer la comparación.</h2></div><div>
  ${acc('Qué significa «sin visado previo»',`Suma los destinos donde entras sin visado y los que te lo dan al llegar. No incluye los que piden un permiso online antes de volar, como la ESTA de Estados Unidos o la ETA británica, ni los visados que se piden en un consulado.`)}
  ${acc('Tengo los dos pasaportes. ¿Con cuál viajo?',`Con el que te pida menos en el destino, pero hay excepciones: algunos países exigen a sus propios ciudadanos entrar con su pasaporte. Canadá, por ejemplo, pide a los canadienses su pasaporte canadiense para volar.`)}
  ${acc('¿Un pasaporte con más destinos es siempre mejor?',`Depende de adónde vayas. Mira la tabla de diferencias y pulsa en tu destino para ver días, precio y fuente oficial de cada caso.`)}
 </div></div></section>`}
const easy=k=>k==='f'||k==='o';
function drawCmp(){
 const a=$('#cA').value,b=$('#cB').value;const ca=counts(a)[0],cb=counts(b)[0];
 const fa=(ca.f||0)+(ca.o||0),fb=(cb.f||0)+(cb.o||0);
 $('#cmpTop').innerHTML=[[a,fa],[b,fb]].map(([o,n])=>`<div class="col"><span class="meta">${esc(nm(o))}</span><b class="num">${n}</b><span class="src">destinos sin visado previo</span></div>`).join('');
 const diff=DESTS.filter(d=>d!==a&&d!==b&&st(REQ[a][d])[1]!==st(REQ[b][d])[1]).sort((x,y)=>coll.compare(nm(x),nm(y)));
 $('#cmpH').textContent=`${diff.length} destinos con requisitos distintos`;
 $('#thA').textContent=nm(a);$('#thB').textContent=nm(b);
 const cell=(o,d)=>{const s=st(REQ[o][d]);return `<td><a href="${pairLink(o,d)}" class="req" style="font-weight:500"><i class="sq s-${s[1]}"></i>${esc(short[s[1]]==='Sin visado'&&s[2]?s[2]+' días sin visado':ST[s[1]]?ST[s[1]][0]:s[0])}${d===o||isVer(o,d)?'':'*'}</a></td>`};
 $('#cmpRows').innerHTML=fix(diff.map(d=>`<tr><td><strong>${esc(nm(d))}</strong></td>${cell(a,d)}${cell(b,d)}</tr>`).join(''));
}

/* Espera de la cita para la visa americana: datos oficiales del Departamento de Estado (src/espera.json; se publican cada mes, hacia el día 18) */
const ESP=window.VICTYC_ESPERA||{rows:[]};
const ESP_URL='https://travel.state.gov/content/travel/en/us-visas/visa-information-resources/global-visa-wait-times.html';
const ESP_C=[...new Set(ESP.rows.map(r=>r[1]))].sort((a,b)=>coll.compare(nm(a),nm(b)));
const espD=s=>{const [y,m,d]=String(s||'').split('-').map(Number);return y?new Date(y,m-1,d):null};
const espF=s=>{const d=espD(s);return d?d.toLocaleDateString('es',{day:'numeric',month:'long',year:'numeric'}):''};
const espM=v=>v==='NA'||v==null||v===''?null:v.startsWith('<')?0.4:parseFloat(v);
const espT=v=>{const n=espM(v);if(n===null)return 'Sin dato';if(n<0.5)return 'Menos de 2 semanas';return `${String(n).replace('.',',')} ${n===1?'mes':'meses'}`};
const espCuando=v=>{const n=espM(v),d=espD(ESP.rev);if(n===null||!d)return '';if(n<0.5)return 'Hay citas casi enseguida';const x=new Date(d.getTime()+n*30.44*864e5);return `Primera cita hacia ${x.toLocaleDateString('es',{month:'long',year:'numeric'})}`};
const espLvl=v=>{const n=espM(v);return n===null?'n':n<1?'f':n<4?'o':'e'};
let espTrip=null;
const espEta=v=>{const n=espM(v),d=espD(ESP.rev);if(n===null||!d)return null;return new Date(d.getTime()+Math.max(n,0)*30.44*864e5)};
const espFit=v=>{if(!espTrip)return '';const e=espEta(v);if(!e)return '';return e<=espTrip?'<span class="fit ok">Llega antes de tu viaje</span>':'<span class="fit no">No llega a tiempo: mira otra ciudad o la cita de emergencia</span>'};
const espDef=()=>ESP_C.includes(origin)&&origin!=='ES'?origin:'MX';
function esperaView(){const c=espDef();return `<section class="phead"><img src="img/us.jpg" alt=""><div class="wrap"><div class="crumbs"><a href="#inicio">Inicio</a>/<a href="#herramientas">Herramientas</a>/<span>Espera de la cita para la visa americana</span></div><p class="eyebrow" style="color:#ffb3a8">Herramienta gratuita</p><h1>¿Cuánto tarda la cita para la visa americana?</h1><p class="lead" style="color:#ffffffd0">Meses de espera en cada consulado de Estados Unidos de México, Centroamérica, Sudamérica, el Caribe y España, con los datos oficiales del Departamento de Estado.</p></div></section>
 <section class="wrap band" style="padding-top:56px">
  <div class="tools espt"><label for="espC">Dónde pides la cita<select id="espC">${opt(ESP_C,c)}</select></label><label for="espV">Fecha de tu viaje (opcional)<input id="espV" type="date"></label></div>
  <div class="espx" id="espTop">${espCards(c)}</div>
  <p class="src">Datos del Departamento de Estado actualizados el ${esc(espF(ESP.rev))} (comprobados por Victyc el ${esc(espF(ESP.read))}). Son estimaciones: se abren citas nuevas a menudo y puede salirte antes.</p>
  <h2 style="font-size:clamp(26px,3vw,38px);margin-top:56px">Todos los consulados</h2>
  <table class="dt esp"><thead><tr><th>Consulado</th><th>Turismo y negocios (B1/B2)</th><th class="hide">Media del último mes</th><th class="hide">Estudiantes (F, M, J)</th></tr></thead><tbody>${espRows()}</tbody></table>
  <p class="src" style="margin-top:24px">Fuente: <a href="${ESP_URL}" rel="noopener">Departamento de Estado de EE. UU., Global Visa Wait Times</a>. «Sin dato»: la tabla oficial no da una cifra para ese consulado.</p>
 </section>
 <section class="band" style="background:var(--soft)"><div class="wrap"><div class="sh"><h2>Cómo leer estos datos.</h2></div><div>
  ${acc('Qué es «próxima cita»','Es el tiempo que, según el Departamento de Estado, tendrías que esperar hoy para la primera entrevista disponible en ese consulado. Se cuenta desde que pagas la tasa y entras en el sistema de citas.')}
  ${acc('Qué es la «media del último mes»','Es cuánto esperó de media la gente que tuvo su entrevista el mes anterior, desde el pago de la tasa hasta la entrevista. El Departamento de Estado solo la publica cuando la próxima cita está a más de tres meses.')}
  ${acc('¿Puedo pedir la cita en otra ciudad?','Sí: puedes elegir cualquier consulado de tu país que tenga citas. En México hay mucha diferencia entre ciudades. Ten en cuenta el viaje y que te pueden pedir volver para recoger el pasaporte.')}
  ${acc('Necesito viajar antes','Existe la cita de emergencia por motivos graves (salud, entierro, estudios que empiezan). Lo tienes en la <a href="#guia-cita-visa-americana">guía de la cita para la visa americana</a>.')}
  ${acc('¿Cuánto cuesta la visa?','La tasa general es de 185 dólares. Mira el precio en tu moneda y los pagos extra en <a href="#guia-cuanto-cuesta-visa-americana">cuánto cuesta la visa americana</a>.')}
 </div></div></section>`}
function espCards(c){return ESP.rows.filter(r=>r[1]===c).map(r=>`<div class="col l-${espLvl(r[4])}"><span class="meta">${esc(r[2])}</span><b class="num">${esc(espT(r[4]))}</b><span class="src">próxima cita de turismo (B1/B2)</span><span class="when">${esc(espCuando(r[4]))}</span>${espFit(r[4])}</div>`).join('')}
function espRows(){return ESP_C.map(c=>`<tr class="L"><td colspan="4">${esc(nm(c))}</td></tr>`+ESP.rows.filter(r=>r[1]===c).map(r=>`<tr data-c="${c}"><td><strong>${esc(r[2])}</strong></td><td><i class="sq s-${espLvl(r[4])}"></i>${esc(espT(r[4]))}</td><td class="hide">${r[3]==='NA'?'—':esc(espT(r[3]))}</td><td class="hide">${esc(espT(r[5]))}</td></tr>`).join('')).join('')}
function bindEsp(){const s=$('#espC'),v=$('#espV');if(!s)return;const draw=()=>{$('#espTop').innerHTML=fix(espCards(s.value))};
 s.addEventListener('change',()=>{draw();if(REQ[s.value])setOrigin(s.value)});
 v.addEventListener('change',()=>{const [y,m,d]=(v.value||'').split('-').map(Number);espTrip=y?new Date(y,m-1,d):null;draw()})}

/* Viaje por varios países: requisitos de cada destino de un mismo viaje (?d=FR,IT,JP para compartirlo) */
const RV_MAX=10;
const rvDef=()=>origin==='ES'?['GB','US','JP','TH']:['ES','FR','IT','GB'];
let rvList=null;
const rvGet=()=>{if(rvList)return rvList;let d=[];try{d=(new URLSearchParams(location.search).get('d')||'').toUpperCase().split(',').filter(x=>REQ[origin]&&REQ[origin][x]!==undefined&&DESTS.includes(x))}catch(e){}rvList=(d.length?d:rvDef()).slice(0,RV_MAX);return rvList};
function rvView(){const L=rvGet();return `<section class="phead"><img src="img/avion.jpg" alt=""><div class="wrap"><div class="crumbs"><a href="#inicio">Inicio</a>/<a href="#herramientas">Herramientas</a>/<span>Viaje por varios países</span></div><p class="eyebrow" style="color:#ffb3a8">Herramienta gratuita</p><h1>Viaje por varios países.</h1><p class="lead" style="color:#ffffffd0">Añade todos los destinos de tu viaje y mira de un vistazo qué te piden en cada uno: nada, un permiso online o un visado.</p></div></section>
 <section class="wrap band" style="padding-top:56px">
  <div class="tools rvt"><label for="rvO">Tu pasaporte<select id="rvO">${opt(origSorted,origin)}</select></label><label for="rvD">Añadir destino<select id="rvD"><option value="">Elige un país</option>${opt([...DESTS].sort((a,b)=>coll.compare(nm(a),nm(b))),'')}</select></label></div>
  <div class="rvchips" id="rvChips">${rvChips(L)}</div>
  <div id="rvOut">${rvOut(origin,L)}</div>
 </section>
 <section class="band" style="background:var(--soft)"><div class="wrap"><div class="sh"><h2>Antes de comprar los billetes.</h2></div><div>
  ${acc('Varios países de Schengen cuentan como uno','Si entras sin visado, los días en todos los países del espacio Schengen se suman: máximo 90 en cualquier periodo de 180. Cuéntalos con la <a href="#calculadora-schengen">calculadora Schengen</a>.')}
  ${acc('Las escalas también cuentan','Algunos países piden visado de tránsito aunque no salgas del aeropuerto, y en Estados Unidos y Canadá hace falta la ESTA, la eTA o un visado incluso para hacer escala. Lo explicamos en <a href="#blog-escala-visado-transito">escalas y visado de tránsito</a>.')}
  ${acc('El pasaporte tiene que durar todo el viaje','Cada país pone su mínimo de validez desde la fecha de salida. Mira cuáles piden 6 meses en <a href="#blog-paises-pasaporte-6-meses-validez">países que piden 6 meses de pasaporte</a>.')}
  ${acc('¿Estos datos son oficiales?',`Las fichas con la marca «Verificado» se han comprobado en la web oficial del gobierno. El resto son orientativos (${esc(DATASET)}): entra en cada destino y confirma en el enlace oficial antes de viajar.`)}
 </div></div></section>`}
function rvChips(L){return L.map(d=>`<button type="button" class="chip rvc" data-rm="${d}" aria-label="Quitar ${esc(nm(d))}">${esc(nm(d))}<span aria-hidden="true">×</span></button>`).join('')+(L.length?`<button type="button" class="chip off rvclr" data-rm="*">Vaciar</button>`:'')}
function rvOut(o,L){if(!L.length)return `<p class="lead" style="margin-top:28px">Añade al menos un destino.</p>`;
 const rs=L.map(d=>({d,s:d===o?['Es tu propio país','x',null]:st(REQ[o][d]),v:d!==o&&isVer(o,d)}));
 const k={f:0,a:0,e:0,o:0,v:0,n:0};rs.forEach(r=>{if(k[r.s[1]]!==undefined)k[r.s[1]]++});
 const sc=L.filter(d=>SCH.has(d));
 const top=[['f','Sin visado'],['a','Permiso online'],['e','Visado online'],['o','Visado al llegar'],['v','Visado en consulado'],['n','No admitida']].filter(([x])=>k[x]).map(([x,t])=>`<div class="col l-${x}"><b class="num">${k[x]}</b><span class="src">${t}</span></div>`).join('');
 const hard=k.v+k.n,mid=k.e+k.a+k.o;
 const msg=hard?(k.v?`Necesitas tramitar ${k.v===1?'un visado':k.v+' visados'} antes de salir${k.n?' y hay destinos que no admiten tu pasaporte':''}. Pídelo con tiempo.`:'Hay destinos que no admiten tu pasaporte: revisa su ficha.'):mid?'No necesitas visados de consulado, pero sí algún trámite online o al llegar.':'Con tu pasaporte entras sin visado en todos.';
 return `<div class="rvsum"><h2 style="font-size:clamp(26px,3vw,38px)">${esc(msg)}</h2><div class="espx">${top}</div>${sc.length>1?`<div class="note"><b>${sc.length} países de Schengen</b>Los días en ${sc.map(nm).join(', ')} se suman en el mismo límite. <a href="#calculadora-schengen">Calcula tus días</a>.</div>`:''}</div>
 <table class="dt rvtb"><thead><tr><th>Destino</th><th>Qué te piden</th><th class="hide">Ficha</th></tr></thead><tbody>${rs.map(r=>`<tr><td><strong>${esc(nm(r.d))}</strong>${r.v?' <span class="rvver">Verificado</span>':''}</td><td><i class="sq s-${r.s[1]}"></i> ${esc(r.s[0])}</td><td class="hide">${r.d===o?'':`<a class="arrow" href="${pairLink(o,r.d)}">Ver requisitos</a>`}</td></tr>`).join('')}</tbody></table>`}
function rvDraw(){const o=$('#rvO').value,L=rvGet();$('#rvChips').innerHTML=rvChips(L);$('#rvOut').innerHTML=fix(rvOut(o,L));
 try{history.replaceState(null,'',location.pathname+(L.length?'?d='+L.join(','):'')+location.hash)}catch(e){}}
function bindRv(){const O=$('#rvO'),D=$('#rvD');if(!O)return;
 O.addEventListener('change',()=>{setOrigin(O.value);rvDraw()});
 D.addEventListener('change',()=>{const d=D.value;D.value='';if(!d)return;const L=rvGet();if(!L.includes(d)&&L.length<RV_MAX)L.push(d);rvDraw()});
 $('#rvChips').addEventListener('click',e=>{const b=e.target.closest('[data-rm]');if(!b)return;const L=rvGet();if(b.dataset.rm==='*')L.length=0;else{const i=L.indexOf(b.dataset.rm);if(i>=0)L.splice(i,1)}rvDraw()})}

/* ¿Es oficial esta web? Comprueba el dominio en el navegador (no se envía a ningún sitio) */
const WO=[
 ['esta.cbp.dhs.gov','ESTA de Estados Unidos','Gobierno de EE. UU. (CBP)','guia-esta-precio'],
 ['ais.usvisa-info.com','Cita para la visa americana','Sistema oficial de citas del Departamento de Estado','guia-cita-visa-americana'],
 ['ceac.state.gov','Formulario DS-160 de la visa americana','Departamento de Estado de EE. UU.','guia-ds-160'],
 ['travel.state.gov','Visados de Estados Unidos','Departamento de Estado de EE. UU.',''],
 ['gov.uk','ETA y visados del Reino Unido','Gobierno del Reino Unido','guia-reino-unido-eta'],
 ['canada.ca','eTA y visados de Canadá','Gobierno de Canadá (IRCC)','guia-canada-eta'],
 ['europa.eu','ETIAS y sistema de entradas y salidas (EES)','Unión Europea','guia-etias'],
 ['immi.homeaffairs.gov.au','ETA y visados de Australia','Gobierno de Australia',''],
 ['immigration.govt.nz','NZeTA de Nueva Zelanda','Gobierno de Nueva Zelanda',''],
 ['k-eta.go.kr','K-ETA de Corea del Sur','Gobierno de Corea del Sur',''],
 ['etakenya.go.ke','eTA de Kenia','Gobierno de Kenia',''],
 ['evisa.gov.vn','e-Visa de Vietnam','Gobierno de Vietnam',''],
 ['evisa.gov.ph','e-Visa de Filipinas','Gobierno de Filipinas',''],
 ['ica.gov.sg','Tarjeta de llegada de Singapur','Gobierno de Singapur',''],
];
const WO_GOV=/(^|\.)((gov|gob|go|govt|gouv|gub|gv|admin|mil|government)\.[a-z]{2}|gov|europa\.eu|canada\.ca|gc\.ca|gouv\.fr|bund\.de|diplo\.de|admin\.ch|government\.nl|governo\.it|esteri\.it|gov\.pt|exteriores\.gob\.es)$/;
const WO_KW=/etias|visa|visado|ds-?160|esta|immigration|travel-?auth|(^|[.-])eta([.-]|$)|eta-?(uk|canada)|uketa|canadaeta/;
const woHost=s=>{s=String(s||'').trim().toLowerCase();if(!s)return '';s=s.replace(/^[a-z]+:\/\//,'').replace(/^[^@\/]*@/,'').split(/[\/?#:\s]/)[0].replace(/^www\./,'').replace(/\.$/,'');return /^[a-z0-9.-]+\.[a-z]{2,}$/.test(s)?s:''};
function woCheck(raw){const h=woHost(raw);if(!raw.trim())return '';if(!h)return `<div class="wor l-n"><b>Escribe una dirección web</b><p>Por ejemplo: esta.cbp.dhs.gov o https://www.ejemplo.com/esta</p></div>`;
 const k=WO.find(w=>h===w[0]||h.endsWith('.'+w[0]));
 if(k)return `<div class="wor l-f"><span class="meta">${esc(h)}</span><b>Web oficial</b><p>${esc(k[1])}. ${esc(k[2])}.${k[3]?` <a href="#${k[3]}">Lee nuestra guía</a>.`:''}</p></div>`;
 if(WO_GOV.test(h))return `<div class="wor l-f"><span class="meta">${esc(h)}</span><b>Dominio de un gobierno</b><p>La terminación de la dirección es de una administración pública. Aun así, comprueba que es el organismo del país al que viajas y que el precio coincide con la tasa oficial.</p></div>`;
 const kw=WO_KW.test(h.replace(/\.[a-z]+$/,''));
 return `<div class="wor l-v"><span class="meta">${esc(h)}</span><b>No es un dominio de gobierno</b><p>${kw?'Su nombre se parece al de un trámite oficial, pero la dirección no es de ningún gobierno. ':''}Puede ser un intermediario que cobra un servicio extra por un trámite que puedes hacer tú en la web oficial. Si es un centro de visados (BLS, VFS Global, TLScontact), entra desde la web de la embajada para asegurarte de que es el que ella indica.</p></div>`}
function woView(){return `<section class="phead"><img src="img/avion.jpg" alt=""><div class="wrap"><div class="crumbs"><a href="#inicio">Inicio</a>/<a href="#herramientas">Herramientas</a>/<span>¿Es oficial esta web?</span></div><p class="eyebrow" style="color:#ffb3a8">Herramienta gratuita</p><h1>¿Es oficial esta web?</h1><p class="lead" style="color:#ffffffd0">Pega la dirección donde vas a pedir tu ESTA, ETA, eTA o visado y te decimos si es la web del gobierno o un intermediario.</p></div></section>
 <section class="wrap band" style="padding-top:56px">
  <div class="tools wot"><label for="woIn">Dirección de la web<input id="woIn" type="text" inputmode="url" autocomplete="off" spellcheck="false" placeholder="Ejemplo: esta.cbp.dhs.gov"></label></div>
  <div id="woOut" aria-live="polite"></div>
  <p class="src">La comprobación se hace en tu navegador: la dirección no se envía ni se guarda.</p>
  <h2 style="font-size:clamp(26px,3vw,38px);margin-top:56px">Webs oficiales de los trámites más buscados</h2>
  <table class="dt wotb"><thead><tr><th>Trámite</th><th>Web oficial</th><th class="hide">Quién la gestiona</th></tr></thead><tbody>${WO.map(w=>`<tr><td><strong>${w[3]?`<a href="#${w[3]}">${esc(w[1])}</a>`:esc(w[1])}</strong></td><td><a href="https://${w[0]}/" rel="noopener">${esc(w[0])}</a></td><td class="hide">${esc(w[2])}</td></tr>`).join('')}</tbody></table>
 </section>
 <section class="band" style="background:var(--soft)"><div class="wrap"><div class="sh"><h2>Por qué importa.</h2></div><div>
  ${acc('¿Los intermediarios son ilegales?','No siempre. Pero cobran bastante más que la tasa oficial por rellenar el mismo formulario, y algunos no dicen que no son oficiales. El Consulado de España en Edimburgo, por ejemplo, avisó en 2025 de webs fraudulentas que ofrecían tramitar la ETA británica, cuya tasa oficial era de 16 libras.')}
  ${acc('Cómo saber cuánto cuesta de verdad','En las fichas verificadas de Victyc tienes la tasa oficial y el enlace a la web del gobierno. Si te piden más, estás pagando un servicio extra. Mira, por ejemplo, el <a href="#guia-esta-precio">precio oficial de la ESTA</a>.')}
  ${acc('Me han cobrado en una web no oficial','Guarda el justificante y contacta con tu banco para pedir la devolución del cargo si no te dijeron que era un servicio privado. Comprueba en la web oficial si tu solicitud existe de verdad.')}
  ${acc('Más señales de alerta','Lo explicamos en la guía <a href="#guia-webs-oficiales">cómo distinguir la web oficial de un intermediario</a>.')}
 </div></div></section>`}
function bindWo(){const i=$('#woIn');if(!i)return;const o=$('#woOut');let q='';try{q=new URLSearchParams(location.search).get('url')||''}catch(e){}if(q){i.value=q;o.innerHTML=fix(woCheck(q))}i.addEventListener('input',()=>{o.innerHTML=fix(woCheck(i.value))})}

/* Widget para otras webs: /widget/ (lo genera tools/build.js) y esta página con el código para copiar */
const WG_O='https://victyc.com';
const wgCode=(o,d)=>`<iframe src="${WG_O}/widget/?o=${o}&d=${d}" title="¿Necesito visado? Requisitos de viaje de Victyc" width="100%" height="280" style="border:0;max-width:640px" loading="lazy"></iframe>\n<p style="font-size:13px;margin:4px 0 0">Requisitos de viaje por <a href="${WG_O}/">Victyc</a></p>`;
function wgView(){const o=ORIG.includes(origin)&&origin!=='ES'?origin:'MX',d=o==='ES'?'US':'ES';return `<section class="phead"><img src="img/estudiantes.jpg" alt=""><div class="wrap"><div class="crumbs"><a href="#inicio">Inicio</a>/<a href="#herramientas">Herramientas</a>/<span>Widget para tu web</span></div><p class="eyebrow" style="color:#ffb3a8">Gratis para blogs y agencias</p><h1>Pon «¿Necesito visado?» en tu web.</h1><p class="lead" style="color:#ffffffd0">Un buscador de requisitos de entrada para tus lectores, con los datos de Victyc. Copias dos líneas de código y listo.</p></div></section>
 <section class="wrap band" style="padding-top:56px">
  <div class="tools rvt"><label for="wgO">Pasaporte que sale primero<select id="wgO">${opt(origSorted,o)}</select></label><label for="wgD">Destino que sale primero<select id="wgD">${opt([...DESTS].sort((a,b)=>coll.compare(nm(a),nm(b))),d)}</select></label></div>
  <div class="wgx"><div><h2 class="wgh">Así se ve</h2><iframe id="wgF" src="${BASE||'/'}widget/?o=${o}&d=${d}" title="Vista previa del widget de Victyc" width="100%" height="280" style="border:0" loading="lazy"></iframe></div>
  <div><h2 class="wgh">Código para pegar</h2><textarea id="wgC" class="wgc" readonly rows="7">${esc(wgCode(o,d))}</textarea><button type="button" class="btn" id="wgB">Copiar código</button><p class="src">Funciona en WordPress (bloque «HTML personalizado»), Blogger, Wix, Squarespace y cualquier web que acepte HTML.</p></div></div>
 </section>
 <section class="band" style="background:var(--soft)"><div class="wrap"><div class="sh"><h2>Preguntas.</h2></div><div>
  ${acc('¿Cuesta algo?','No. Es gratis, sin registro y sin publicidad dentro del widget.')}
  ${acc('¿Recoge datos de mis lectores?','No. No usa cookies ni guarda lo que eligen. Solo enlaza a la ficha de Victyc si quieren ver los pasos y la web oficial.')}
  ${acc('¿De dónde salen los datos?','De las mismas fichas de Victyc: las verificadas en fuentes oficiales y, el resto, datos orientativos que indicamos en cada ficha. Puedes leer <a href="#metodo">cómo trabajamos</a>.')}
  ${acc('¿Puedo cambiar el tamaño?','Sí: cambia el valor de height (alto) en el código. Con 280 cabe en móvil y en ordenador.')}
  ${acc('Tengo una duda o quiero otra versión','Escríbenos a <a href="mailto:hola.victyc@outlook.com">hola.victyc@outlook.com</a>.')}
 </div></div></section>`}
function bindWg(){const O=$('#wgO'),D=$('#wgD');if(!O)return;const up=()=>{$('#wgC').value=wgCode(O.value,D.value);$('#wgF').src=`${BASE||'/'}widget/?o=${O.value}&d=${D.value}`};O.addEventListener('change',up);D.addEventListener('change',up);
 $('#wgB').addEventListener('click',()=>{const t=$('#wgC');t.select();(navigator.clipboard?navigator.clipboard.writeText(t.value):Promise.reject()).catch(()=>document.execCommand('copy')).finally(()=>{$('#wgB').textContent='Copiado';setTimeout(()=>{$('#wgB').textContent='Copiar código'},2000)})})}

/* Imprimir o guardar en PDF: abre los desplegables para que salgan en papel */
document.addEventListener('click',e=>{if(e.target.closest('[data-print]'))window.print()});
addEventListener('beforeprint',()=>document.querySelectorAll('#app details:not([open])').forEach(d=>{d.open=true;d.dataset.pr=1}));
addEventListener('afterprint',()=>document.querySelectorAll('#app details[data-pr]').forEach(d=>{d.open=false;delete d.dataset.pr}));

if(BASE)document.querySelectorAll('header a[href^="#"],footer a[href^="#"]').forEach(a=>a.setAttribute('href',H2P(a.getAttribute('href').slice(1))));
if(BASE)document.querySelectorAll('header img,footer img').forEach(i=>{const s=i.getAttribute('src');if(s&&s.startsWith('img/'))i.setAttribute('src',BASE+s)});
if(!BASE)addEventListener('hashchange',render);
window.__V={huella,nofo,widget:()=>{const r={};for(const o of ORIG){r[o]={};for(const d of DESTS)if(d!==o&&REQ[o][d])r[o][d]=REQ[o][d]}const n={};for(const c of new Set([...ORIG,...DESTS]))n[c]=nm(c);return {o:[...ORIG].sort((a,b)=>coll.compare(nm(a),nm(b))),d:DESTS,n,r}},viewFor:h=>fix(viewFor(h).html),meta,H2P,ORIG,DESTS,GUIDES,HUB,dateOf:h=>{const g=h.startsWith('guia-')&&G[h.slice(5)];if(g)return (g.rev||REV).split('/').reverse().join('-');const b=h.startsWith('blog-')&&BP[h.slice(5)];return b?b.u||b.f:null},pubOf:h=>{const b=h.startsWith('blog-')&&BP[h.slice(5)];return b?b.f:null},LV_C,WH:WH_D.flatMap(c=>WH_O.filter(o=>lvEl(c,o)).map(o=>`wh-${o.toLowerCase()}-${c.toLowerCase()}`)),POSTS:POSTS.map(p=>({id:p.id,t:p.t,d:p.d,f:p.f,u:p.u,img:p.img})),BCATS,BECAS:BC_HASH()};
if(!window.VICTYC_BUILD)render();
