/* Victyc · capa interactiva: pasaje animado y lista de viaje en las fichas,
   calculadora de datos en la página de eSIM, cinta de rutas en el inicio
   y pequeños detalles de movimiento. Todo se añade después de pintar la vista. */
const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
const hl=h=>BASE?H2P(h):'#'+h;
const curHash=()=>BASE?P2H(location.pathname):(location.hash.slice(1)||'inicio');
const fxPlane='<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M21 15.5v-2l-8-5V3.3a1.5 1.5 0 0 0-3 0v5.2l-8 5v2l8-2.5v5.3l-2 1.5V21l3.5-1 3.5 1v-1.5l-2-1.5v-5.3z"/></svg>';

/* Pasaje de embarque en la cabecera de cada ficha */
function boardingPass(o,d,s){
 const ph=document.querySelector('#app .phead .wrap');if(!ph||ph.querySelector('.bpass'))return;
 const tag={f:'Sin visado',a:'Autorización online',e:'e-Visa',o:'Visado a la llegada',v:'Visado',n:'No admitida',x:'—'}[s[1]]||'';const tg=d==='CA'&&s[1]==='v'&&CAX_SET.has(o)?'Visado o eTA':tag;
 const el=document.createElement('div');el.className='bpass';el.setAttribute('aria-hidden','true');
 el.innerHTML=`<div class="bp-c"><small>Desde</small><b>${esc(o)}</b><span>${esc(nm(o))}</span></div>
 <div class="bp-line"><i class="bp-plane">${fxPlane}</i></div>
 <div class="bp-c"><small>Hacia</small><b>${esc(d)}</b><span>${esc(nm(d))}</span></div>
 <div class="bp-stub"><small>Requisito</small><b>${esc(tg)}</b></div>`;
 ph.appendChild(el);
}

/* Lista de viaje que se guarda en el navegador */
function tripList(o,d,s,prog){
 const anchor=document.querySelector('#app .rgrid > div');if(!anchor||anchor.querySelector('.trip'))return;
 const key='victyc-lista-'+o+'-'+d;
 let saved={};try{saved=JSON.parse(localStorage.getItem(key)||'{}')}catch(e){}
 const req={a:`${prog?prog.name:'Autorización'} aprobada`,e:'e-Visa aprobada',v:'Visado aprobado',o:'Tasa del visado a la llegada'}[s[1]];
 const items=[
  ['pas',`Pasaporte en vigor${o==='ES'&&(EU.has(d)||SCH.has(d))?' (o DNI)':''}`,null],
  ...(req?[['req',req,null]]:[]),
  ['vue','Billete de vuelta',null],
  ['alo','Dirección del alojamiento',null],
  ['net',`Internet al aterrizar`,['esim','Ver eSIM']],
  ['cop','Foto de tus documentos',null]];
 const box=document.createElement('div');box.className='trip rv';
 box.innerHTML=`<div class="trip-h"><div><p class="eyebrow">Tu lista para el viaje</p><h2 class="h2s" style="margin:0">¿Lo tienes todo?</h2></div><div class="trip-n"><b>0</b>/${items.length}</div></div>
 <div class="trip-bar"><i></i></div>
 <ul>${items.map(([id,t,l])=>`<li><label><input type="checkbox" data-id="${id}"${saved[id]?' checked':''}><span class="tick">${check}</span><span class="tt">${esc(t)}</span></label>${l?`<a class="trip-l" href="${hl(l[0])}">${esc(l[1])} ${arrow}</a>`:''}</li>`).join('')}</ul>
 <p class="trip-ok">Listo para volar. Buen viaje a ${esc(nm(d))}.</p>
 <p class="src" style="margin:10px 0 0">La lista se guarda solo en este navegador.</p>`;
 const steps=anchor.querySelector('ol.stepc');
 if(steps)steps.after(box);else anchor.appendChild(box);
 const upd=(pop)=>{const cb=[...box.querySelectorAll('input')];const n=cb.filter(c=>c.checked).length;
  box.querySelector('.trip-n b').textContent=n;box.querySelector('.trip-bar i').style.transform=`scaleX(${n/cb.length})`;
  const done=n===cb.length;box.classList.toggle('done',done);if(done&&pop&&!RM)box.classList.add('cheer');};
 box.addEventListener('change',e=>{const c=e.target;if(!c.dataset.id)return;saved[c.dataset.id]=c.checked;try{localStorage.setItem(key,JSON.stringify(saved))}catch(err){}box.classList.remove('cheer');upd(true)});
 upd(false);
}

/* Calculadora de datos en la página de eSIM */
const USE=[['ligero','Mapas y mensajes',0.3,'WhatsApp, mapas y alguna consulta'],['medio','Redes y fotos',1,'Instagram, TikTok y subir fotos'],['intenso','Vídeos y llamadas',2.5,'Vídeo, videollamadas y compartir internet']];
function esimCalc(){
 const post=document.querySelector('#app article.post');if(!post||post.querySelector('.dcalc'))return;
 const el=document.createElement('div');el.className='dcalc rv';
 el.innerHTML=`<p class="eyebrow">Calculadora rápida</p><h2 style="margin-top:4px">¿Cuántos datos vas a gastar?</h2>
 <div class="dc-row"><label for="dcDays">Días de viaje</label><div class="dc-days"><input id="dcDays" type="range" min="1" max="30" value="10"><output id="dcDaysO">10</output></div></div>
 <div class="dc-row"><span class="lbl2">Cómo usas el móvil</span><div class="chips" role="radiogroup">${USE.map(([k,t,,sub],i)=>`<button type="button" role="radio" aria-checked="${i===1}" data-k="${k}"><b>${t}</b><small>${sub}</small></button>`).join('')}</div></div>
 <div class="dc-res" aria-live="polite"><div class="dc-gb"><b id="dcGb">10</b><span>GB aprox.</span></div><p id="dcTxt"></p></div>
 <div class="dc-pick" id="dcPick"></div>
 <p class="src" style="margin:12px 0 0">Estimación orientativa de Victyc. Tu gasto real depende de tus apps.</p>`;
 const lead=post.querySelector('p.lead');(lead||post.firstChild).after(el);
 let use=USE[1];
 const calc=()=>{const days=+el.querySelector('#dcDays').value;el.querySelector('#dcDaysO').textContent=days;
  const gb=Math.max(1,Math.ceil(days*use[2]));const big=gb>15||use[0]==='intenso';
  const g=el.querySelector('#dcGb');const from=+g.textContent||0;
  if(RM)g.textContent=gb;else{const t0=performance.now();const st=t=>{const k=Math.min(1,(t-t0)/450);g.textContent=Math.round(from+(gb-from)*(1-(1-k)**3));if(k<1)requestAnimationFrame(st)};requestAnimationFrame(st)}
  el.querySelector('#dcTxt').innerHTML=big?`Mejor un <b>plan ilimitado</b>.`:`Te basta un <b>paquete de ${gb<=3?3:gb<=5?5:gb<=10?10:15} GB</b>.`;
  const pick=ESIM_P.filter(p=>big?/ilimit/i.test(p.k+p.pts.join(' ')):p.id!=='holafly');
  el.querySelector('#dcPick').innerHTML=`<span class="lbl">${pick.some(p=>p.aff)?'Empresas que recomendamos':'Servicios no oficiales'}</span><p>Opciones que encajan:</p><div class="dc-btns">${pick.map(p=>esimA(p,'arrow')).join('')}</div>${pick.some(p=>p.aff)?'<p class="kn">Podemos recibir una comisión si contratas, sin coste para ti.</p>':''}`;
 };
 el.addEventListener('input',e=>{if(e.target.id==='dcDays')calc()});
 el.addEventListener('click',e=>{const b=e.target.closest('button[data-k]');if(!b)return;use=USE.find(u=>u[0]===b.dataset.k);el.querySelectorAll('.chips button').forEach(x=>x.setAttribute('aria-checked',x===b));calc()});
 calc();
}

/* Cinta de rutas verificadas en el inicio */
function routeTicker(){
 const hero=document.querySelector('#app .hero:not(.lvhero) .wrap');if(!hero||document.querySelector('.ticker'))return;
 const pairs=[['MX','ES'],['CO','US'],['AR','JP'],['ES','US'],['PE','GB'],['CL','AU'],['ES','CN'],['VE','ES'],['UY','JP'],['ES','GB'],['CO','CA'],['MX','GB'],['EC','FR'],['ES','AU']]
  .filter(([o,d])=>REQ[o]&&REQ[o][d]&&isVer(o,d));
 const lab=(o,d)=>{const c=REQ[o][d],s=st(c),p=getProg(o,d,s,c),pr=PAIR[o+'-'+d],v=pr&&pr.facts?pr:p;return v?v.name:s[0]};
 const one=pairs.map(([o,d])=>`<a href="${hl('ruta-'+o.toLowerCase()+'-'+d.toLowerCase())}"><b>${esc(nm(o))}</b><i>${fxPlane}</i><b>${esc(nm(d))}</b><span>${esc(lab(o,d))}</span></a>`).join('');
 const t=document.createElement('section');t.className='ticker';t.setAttribute('aria-label','Rutas verificadas');
 t.innerHTML=`<div class="tk-in">${one}${one}</div>`;
 hero.closest('.hero').after(t);
}

/* Detalles: inclinación suave de tarjetas al pasar el ratón */
function tilt(){
 if(RM||!matchMedia('(hover:hover)').matches)return;
 document.querySelectorAll('#app .tool, #app .lead-story, #app .side-story').forEach(c=>{if(c.dataset.tl)return;c.dataset.tl=1;
  c.addEventListener('pointermove',e=>{const r=c.getBoundingClientRect();const x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;c.style.transform=`perspective(900px) rotateX(${(-y*3).toFixed(2)}deg) rotateY(${(x*4).toFixed(2)}deg) translateY(-3px)`});
  c.addEventListener('pointerleave',()=>{c.style.transform=''})});
}


/* Títulos que entran palabra a palabra */
function wordsIn(){
 if(RM)return;const h=document.querySelector('#app .phead h1, #app .hero h1');if(!h||h.dataset.w)return;h.dataset.w=1;
 const walk=n=>{[...n.childNodes].forEach(c=>{if(c.nodeType===3){const f=document.createDocumentFragment();c.textContent.split(/(\s+)/).forEach(w=>{if(!w)return;if(/^\s+$/.test(w)){f.appendChild(document.createTextNode(w));return}const s=document.createElement('span');s.className='wi';s.textContent=w;f.appendChild(s)});c.replaceWith(f)}else if(c.nodeType===1)walk(c)})};
 walk(h);h.querySelectorAll('.wi').forEach((s,i)=>s.style.animationDelay=(60+i*55)+'ms');
}
/* Rejillas que aparecen en cascada */
function stagger(){
 const seen=new Set();document.querySelectorAll('#app .rv').forEach(e=>{const p=e.parentElement;if(seen.has(p))return;seen.add(p);
  const kids=[...p.children].filter(k=>k.classList.contains('rv'));if(kids.length<3)return;
  kids.forEach((k,i)=>{const o=(i%4)*5;k.style.animationRange=`entry ${o}% cover ${25+o}%`})});
}

/* Cifras que cuentan al entrar en pantalla */
function countUp(){
 if(RM||!('IntersectionObserver' in window))return;
 const io=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;io.unobserve(e.target);const el=e.target,m=el.dataset.cu.match(/^(\D*)(\d+)(?:,(\d+))?(.*)$/);if(!m)return;
  const dec=m[3]?m[3].length:0,end=parseFloat(m[2]+(m[3]?'.'+m[3]:'')),t0=performance.now();
  const st=t=>{const k=Math.min(1,(t-t0)/900),v=end*(1-(1-k)**3);el.textContent=m[1]+(dec?v.toFixed(dec).replace('.',','):Math.round(v))+m[4];if(k<1)requestAnimationFrame(st);else el.textContent=el.dataset.cu};requestAnimationFrame(st)}),{threshold:.6});
 document.querySelectorAll('#app .hstats b, #app .prow .p, #app .fstrip b').forEach(el=>{if(el.dataset.cu||el.children.length)return;const t=el.textContent.trim();if(!/\d/.test(t))return;el.dataset.cu=t;io.observe(el)});
}
/* Avión que cruza la portada */
function heroPlane(){
 const hero=document.querySelector('#app .hero');if(!hero||hero.querySelector('.hfly')||RM)return;
 const d=document.createElement('div');d.className='hfly';d.setAttribute('aria-hidden','true');d.innerHTML=`<span>${fxPlane}</span>`;hero.appendChild(d);
}

/* Bloque de viaje dentro de artículos y guías */
function kitInPost(h){
 if(h==='esim'||!/^(blog-|guia-)/.test(h))return;const post=document.querySelector('#app article.post');if(!post||post.querySelector('.kit'))return;
 const hs=post.querySelectorAll('h2');const at=hs[2]||hs[1];if(!at)return;
 const w=document.createElement('div');w.innerHTML=fix(kit(null,null,'inpost'));at.before(w.firstElementChild);
}
/* Aviso discreto en las fichas, al bajar */
function kitPill(o,d){
 if(document.querySelector('.kpill'))return;try{if(sessionStorage.getItem('victyc-pill'))return}catch(e){}
 if(o==='ES'&&RLAH.has(d))return;
 const el=document.createElement('div');el.className='kpill';
 el.innerHTML=`<a href="${hl('esim')}">${bars}<span>Internet en ${esc(nm(d))}</span><b>Ver eSIM</b></a><button type="button" aria-label="Cerrar">×</button>`;
 document.body.appendChild(el);
 const on=()=>{const k=scrollY/(document.documentElement.scrollHeight-innerHeight);el.classList.toggle('on',k>.28&&k<.9)};
 addEventListener('scroll',on,{passive:true});
 el.querySelector('button').addEventListener('click',()=>{el.remove();try{sessionStorage.setItem('victyc-pill','1')}catch(e){}});
}

/* Artículo «Validez del pasaporte»: las dos condiciones de Schengen con las fechas del lector. */
if(!window.VICTYC_BUILD)document.addEventListener('input',e=>{
 const F=e.target.closest('#pvF');if(!F)return;const r=F.querySelector('.pvr'),v=n=>pd(F.elements[n].value),i=v('i'),c=v('c'),en=v('e'),s=v('s');
 const say=(t,k)=>{r.textContent=t;r.className='pvr '+(k||'')};
 if(!i||!c||!en||!s)return say('Pon las cuatro fechas y te decimos si cumple.');
 if(c<=i||s<en)return say('Revisa las fechas: alguna no cuadra.');
 const min=new Date(s);min.setMonth(min.getMonth()+3);if(min.getDate()!==s.getDate())min.setDate(0);
 const max=new Date(i);max.setFullYear(max.getFullYear()+10);const bad=[];
 if(c<min)bad.push(`tiene que valer al menos hasta el ${fmt(min)}`);if(en>max)bad.push('se expidió hace más de 10 años');
 say(bad.length?`No cumple: ${bad.join(' y ')}.`:'Cumple las dos condiciones.',bad.length?'no':'ok');
});

function enhance(){
 const h=curHash();let m;
 if(m=h.match(/^ruta-([a-z]{2})-([a-z]{2})$/)){const o=m[1].toUpperCase(),d=m[2].toUpperCase();if(REQ[o]&&REQ[o][d]){const c=REQ[o][d],s=st(c);const susp=PAIR[o+'-'+d]&&PAIR[o+'-'+d].steps;boardingPass(o,d,s);if(!susp)tripList(o,d,s,getProg(o,d,s,c));if(!susp&&s[1]!=='n'&&s[1]!=='x')kitPill(o,d)}}
 if(h==='esim')esimCalc();
 kitInPost(h);const kp=document.querySelector('.kpill');if(kp&&!/^ruta-/.test(h))kp.remove();
 if(h==='inicio')routeTicker();
 tilt();wordsIn();stagger();countUp();heroPlane();
}
if(!window.VICTYC_BUILD){const app=$('#app');if(app){new MutationObserver(()=>enhance()).observe(app,{childList:true});enhance()}}
