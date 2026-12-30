/* Becas y visados de estudiante: /becas/, /becas/<id>/, /becas/para/<xx>/, /estudiar/ y /estudiar/<xx>/.
   Datos en src/becas.json y src/estudiar.json (fuentes oficiales, fecha en «rev»).
   Campos de una beca: n nombre, d destinos (EU, ALL o países), o nacionalidades («all» o lista), l niveles, big [cifra, etiqueta],
   cm mes en que cerró la última convocatoria, dl cierre, opens apertura, cap caducidad del estado, s estado, k «credito»,
   chk la lista de países se confirma en la web oficial. */
const BC=window.VICTYC_BECAS||[];
const BCM=Object.fromEntries(BC.map(b=>[b.id,b]));
const EST=window.VICTYC_ESTUDIAR||{};
const EST_C=Object.keys(EST).sort((a,b)=>coll.compare(nm(a),nm(b)));
const BC_L=[['grado','Grado'],['master','Máster'],['doctorado','Doctorado'],['investigacion','Investigar'],['practicas','Prácticas'],['idiomas','Idiomas']];
const BC_LN={grado:'Grado',master:'Máster',doctorado:'Doctorado',postdoc:'Posdoctorado',investigacion:'Investigación',practicas:'Prácticas',idiomas:'Idiomas'};
const BC_D=[['','Donde sea'],['UE','Europa'],['ES','España'],['AM','América'],['AS','Asia']];
const BC_EUR=new Set('EU ES FR HU DE GB IT NL IE CH AT BE PL SE AL PT'.split(' ')),BC_AM=new Set('US CA BR CL'.split(' ')),BC_AS=new Set('CN JP KR TW TR'.split(' '));
const BC_MES='enero febrero marzo abril mayo junio julio agosto septiembre octubre noviembre diciembre'.split(' ');
const bcNow=()=>{const d=new Date();return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`};
const bcDiff=(a,b)=>Math.round((Date.parse(b)-Date.parse(a))/864e5);
const bcFecha=s=>`${+s.slice(8)} de ${BC_MES[+s.slice(5,7)-1]} de ${s.slice(0,4)}`;
const bcCorta=s=>`${s.slice(8)} ${BC_MES[+s.slice(5,7)-1].slice(0,3)}`;
/* El estado se calcula con la fecha de hoy: una convocatoria vencida se cierra sola */
function bcSt(b){
 const t=bcNow(),end=b.dl||b.cap,age=bcDiff(b.rev,t);
 const cer={k:'x',t:'Cerrada',w:4},con={k:'c',t:'Consulta el plazo',w:3},pro={k:'p',t:'Próximamente',w:2};
 if(b.s==='cerrada')return cer;
 if(b.s==='continua')return {k:'f',t:'Plazo según centro',w:1};
 if(b.s==='consulta')return con;
 if(b.opens&&t<b.opens)return {...pro,t:`Abre el ${bcCorta(b.opens)}`,open:b.opens,days:bcDiff(t,b.opens)};
 if(end&&t>end)return b.s==='proxima'&&b.dl&&b.dl<b.rev?(age>150?con:pro):cer;
 if(b.s==='abierta'||b.opens&&end)return end?{k:'a',t:'Abierta',w:0,days:b.dl?bcDiff(t,b.dl):null,end:b.dl}:(age>60?con:{k:'a',t:'Abierta',w:0});
 return age>150?con:pro}
const bcOk=(b,o)=>!o||b.o==='all'||b.o.includes(o);
const bcIn=(b,z)=>!z||b.d.includes('ALL')||b.d.some(d=>z==='UE'?BC_EUR.has(d):z==='AM'?BC_AM.has(d):z==='AS'?BC_AS.has(d):d===z||(d==='EU'&&z!=='ES'&&EU.has(z)));
const bcDest=b=>b.d.includes('ALL')?'Cualquier país':b.d.includes('EU')?'Unión Europea':b.d.length>1?b.d.map(nm).join(', '):nm(b.d[0]);
const bcImg=b=>{const d=b.d[0];return img(d)||({BE:'img/estudiantes.jpg',SE:'img/estudiantes.jpg',EU:'img/estudiantes.jpg',ALL:'img/graduacion.jpg'}[d]||'img/biblioteca.jpg')};
const bcFind=(o,l,z)=>BC.map((b,i)=>[b,bcSt(b),i]).filter(([b])=>bcOk(b,o)&&(!l||b.l.includes(l)||(l==='investigacion'&&b.l.includes('postdoc')))&&bcIn(b,z)).sort((x,y)=>x[1].w-y[1].w||x[2]-y[2]);
const bcLeft=s=>s.days==null?'':s.days===0?(s.open?'abre hoy':'cierra hoy'):`${s.open?'faltan':'quedan'} ${s.days} ${s.days===1?'día':'días'}`.replace(/^(faltan|quedan) 1 día/,(m,v)=>v.slice(0,-1)+' 1 día');
const bcKey='victyc-becas';
const bcSaved=()=>{try{return JSON.parse(localStorage.getItem(bcKey)||'[]').filter(i=>BCM[i])}catch(e){return []}};
const bcSave=(id,on)=>{const s=new Set(bcSaved());on?s.add(id):s.delete(id);try{localStorage.setItem(bcKey,JSON.stringify([...s]))}catch(e){}bcPaintSaved()};
const cap='<svg viewBox="0 0 48 34" aria-hidden="true"><path d="M24 2L2 12l22 10 22-10z" fill="currentColor"/><path d="M11 18v8c0 3 6 6 13 6s13-3 13-6v-8l-13 6z" fill="currentColor" opacity=".72"/><path d="M42 14v12" stroke="#e0a526" stroke-width="2.4"/><path d="M39.500 25h5v7h-5z" fill="#e0a526"/></svg>';
const bcStar='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 3h12v18l-6-4.500L6 21z" stroke="currentColor" stroke-width="1.800" fill="var(--bf,none)" stroke-linejoin="round"/></svg>';
const bcTag=s=>`<span class="bst b-${s.k}"><i></i>${esc(s.t)}</span>`;

function bcCard([b,s],i){
 return `<article class="bcd b-${s.k}${i>11?' more':''}" style="--i:${i%12}"><a href="#beca-${b.id}"><div class="bt">${bcTag(s)}${s.days!=null&&s.days<100?`<em>${esc(bcLeft(s))}</em>`:''}</div>
  <p class="bg num">${esc(b.big[0])}<small>${esc(b.big[1])}</small></p><h3>${esc(b.n)}</h3><p class="bd">${esc(bcDest(b))}</p>
  <p class="bl">${b.k==='credito'?'<b>Crédito</b>':''}${b.l.map(l=>`<span>${BC_LN[l]||l}</span>`).join('')}</p></a>
  <button type="button" class="bsv" data-save="${b.id}" aria-pressed="false" aria-label="Guardar ${esc(b.n)}">${bcStar}</button></article>`}
const bcGrid=l=>l.length?`<div class="bcg">${l.map(bcCard).join('')}</div>${l.length>12?`<p class="bmore"><button type="button" class="btn" data-bmore>Ver las ${l.length} becas</button></p>`:''}`:`<p class="lead">No tenemos ninguna beca verificada con esa combinación. Prueba con otro nivel u otro destino.</p>`;

/* Panel de salidas: próximos cierres y aperturas */
function bcBoard(o,max=8){
 const t=bcNow();const rows=BC.filter(b=>bcOk(b,o)).map(b=>[b,bcSt(b)]).filter(([,s])=>s.end||s.open).map(([b,s])=>[b,s,s.open||s.end]).filter(r=>r[2]>=t).sort((a,b)=>a[2]<b[2]?-1:1).slice(0,max);
 if(!rows.length)return '';
 return `<div class="bbd" role="list"><div class="bbh" aria-hidden="true"><span>Fecha</span><span>Beca</span><span>Destino</span><span>Estado</span></div>${rows.map(([b,s,f])=>{const last=!s.open&&s.days<=14;return `<a role="listitem" class="bbr" href="#beca-${b.id}"><span class="fl num" data-fl>${bcCorta(f).toUpperCase()}</span><span class="bn">${esc(b.n)}</span><span class="bo">${esc(bcDest(b))}</span><span class="be ${s.open?'op':last?'la':'on'}"><b>${s.open?'Abre pronto':last?'Última llamada':'Embarcando'}</b><small>${esc(bcLeft(s))}</small></span></a>`}).join('')}</div>`}

/* El año de las becas: un cuadro por beca en el mes en que cerró su última convocatoria */
function bcYear(o){
 const m=+bcNow().slice(5,7);
 return `<div class="byr">${BC_MES.map((n,i)=>{const l=BC.filter(b=>b.cm===i+1&&bcOk(b,o));return `<div class="bym${i+1===m?' now':''}"><span>${n.slice(0,3)}</span><div>${l.map((b,j)=>`<a href="#beca-${b.id}" class="${b.d.some(d=>BC_EUR.has(d))?'eu':'mu'}" style="--j:${i+j}" data-t="${esc(b.n)}" aria-label="${esc(b.n)}"></a>`).join('')}</div><b class="num">${l.length||''}</b></div>`}).join('')}</div>`}

/* Simulador Erasmus+: SEPIE fija un mínimo y un máximo por grupo de país; cada universidad elige la cifra */
const ERA={350:'DE AT BE DK FI FR IE IS IT LI LU NO NL GB SE CH AD MC SM VA FO'.split(' '),300:'CZ CY SK SI EE GR LV MT PT'.split(' '),250:'BG HR HU LT PL MK RO RS TR'.split(' ')};
const ERA_MAX={350:674,300:606,250:550};
const eraOf=c=>+Object.keys(ERA).find(k=>ERA[k].includes(c));
const eraSim=()=>`<div class="era" id="era"><div class="eraL">
 <label for="eraC">Me voy a<select id="eraC">${Object.values(ERA).flat().sort((a,b)=>coll.compare(nm(a),nm(b))).map(c=>`<option value="${c}"${c==='IT'?' selected':''}>${esc(nm(c))}</option>`).join('')}</select></label>
 <label for="eraM">Durante <b><span id="eraMo">9</span> meses</b><input type="range" id="eraM" min="2" max="12" value="9"></label>
 <label class="sw" for="eraX"><input type="checkbox" id="eraX"><i></i><span>Tuve beca del Ministerio o tengo menos oportunidades<small>+250 € al mes</small></span></label></div>
 <div class="eraR" aria-live="polite"><p>Tu ayuda Erasmus+, como mínimo</p><div class="eraT num"><b id="eraT">3.150</b> €</div><p id="eraP">Entre 350 y 674 € al mes. La cifra la fija tu universidad.</p><div class="eraB" id="eraB" aria-hidden="true">${Array(12).fill('<i></i>').join('')}</div></div></div>`;
function eraCalc(){const c=$('#eraC');if(!c)return;const m=+$('#eraM').value,p=eraOf(c.value),x=$('#eraX').checked?250:0;
 $('#eraMo').textContent=m;$('#eraP').textContent=`Entre ${p+x} y ${ERA_MAX[p]+x} € al mes${x?', con los 250 € extra':''}. La cifra la fija tu universidad.`;
 const el=$('#eraT'),to=(p+x)*m,from=+el.dataset.v||0;el.dataset.v=to;const f=n=>String(Math.round(n)).replace(/\B(?=(\d{3})+$)/g,'.');
 if(matchMedia('(prefers-reduced-motion: reduce)').matches)el.textContent=f(to);else{const t0=performance.now();const st=t=>{if(+el.dataset.v!==to)return;const k=Math.min(1,Math.max(0,(t-t0)/420));el.textContent=f(from+(to-from)*(1-(1-k)**3));if(k<1)requestAnimationFrame(st)};requestAnimationFrame(st)}
 $('#eraB').querySelectorAll('i').forEach((b,i)=>{b.className=i<m?(x?'on x':'on'):'';b.style.height=i<m?`${(p+x)/6}%`:'8%'})}

const bcFaq=[
 ['¿Puedo pedir varias becas a la vez?','Casi siempre puedes solicitar varias, pero muchas no se pueden cobrar a la vez. Lo dicen las bases de cada convocatoria, en el apartado de incompatibilidades.'],
 ['¿La beca incluye el visado?','Normalmente no lo tramita por ti. Algunas pagan la tasa o te dan una carta que sirve como prueba de medios económicos. El visado de estudiante lo pides tú, con la carta de admisión.'],
 ['¿Qué diferencia hay entre beca y crédito?','La beca no se devuelve si cumples las condiciones. El crédito sí, aunque algunos, como COLFUTURO, perdonan una parte si vuelves a tu país. Aquí los marcamos con la etiqueta «Crédito».'],
 ['¿Me pueden cobrar por solicitar una beca?','Desconfía de quien te pida dinero por conseguirte una. Solicítala siempre en la web oficial, que enlazamos en cada ficha.']];
const bcFaqH=l=>`<div>${l.map(([q,a])=>`<details class="acc"><summary>${esc(q)}<i aria-hidden="true"></i></summary><div class="body"><p>${esc(a)}</p></div></details>`).join('')}</div>`;
const bcRain=()=>`<div class="caps" aria-hidden="true">${[8,22,38,55,70,84].map((x,i)=>`<i style="--x:${x}%;--d:${i*1.3}s;--s:${26+i%3*12}px">${cap}</i>`).join('')}</div>`;
let bcF={o:'',l:'',z:''};
const bcOpts=(o,any)=>`<option value="">${any}</option>${opt(origSorted,o)}`;

function becasHub(){
 try{if(!window.VICTYC_BUILD&&!bcF.o)bcF.o=localStorage.getItem('vc-origin')||''}catch(e){}
 if(!ORIG.includes(bcF.o))bcF.o='';
 const l=bcFind(bcF.o,bcF.l,bcF.z),open=BC.filter(b=>bcSt(b).k==='a').length;
 return `<section class="hero lvhero bhero"><img class="bg par" data-k=".25" src="img/graduacion.jpg" alt="Estudiantes lanzando sus birretes al aire">${bcRain()}
  <div class="wrap"><p class="eyebrow" style="color:#ffd27a">Becas para estudiar fuera</p><h1>Estudia fuera. Que lo pague otro.</h1>
  <p class="lead">Becas de la Unión Europea y de medio mundo, con su plazo y su web oficial.</p>
  <form class="search" id="bcF" aria-label="Buscar becas"><label for="bcO">Soy de<select id="bcO">${bcOpts(bcF.o,'Cualquier país')}</select></label><label for="bcL">Quiero hacer<select id="bcL"><option value="">Lo que sea</option>${BC_L.map(([k,t])=>`<option value="${k}"${k===bcF.l?' selected':''}>${t}</option>`).join('')}</select></label><button>Buscar becas ${arrow}</button></form>
  <div class="quick"><span>Lo más buscado:</span><a href="#beca-fundacion-carolina-postgrado">Fundación Carolina</a><a href="#beca-erasmus-mundus-joint-masters">Erasmus Mundus</a><a href="#beca-becas-santander-erasmus">Santander</a><a href="#beca-fulbright-ampliacion-estudios-master-phd">Fulbright</a></div>
  <div class="hstats"><div><b class="num">${BC.length}</b>becas y ayudas</div><div><b class="num">${open}</b>abiertas ahora</div><div><b class="num">${EST_C.length}</b>visados de estudiante</div><div><b>0 €</b>por consultar</div></div></div></section>
 <section class="dark band bsal"><div class="wrap"><div class="sh rv"><div><p class="eyebrow">Próximas salidas</p><h2>Que no se te escape el plazo.</h2></div></div><div id="bcBoard">${bcBoard(bcF.o)}</div></div></section>
 <section class="band" id="bcMatch"><div class="wrap bmt"><div><p class="eyebrow">Beca a beca</p><h2>Desliza y quédate con la tuya.</h2><p class="lead">A la derecha la guardas. A la izquierda, la siguiente.</p>
   <div class="bsaved" id="bcSaved"></div></div><div class="bdk" id="bcDeck" aria-label="Becas para deslizar"></div></div></section>
 <section class="band eub"><div class="wrap"><div class="sh rv"><div><p class="eyebrow">Unión Europea</p><h2>¿Cuánto te dan de Erasmus?</h2></div><p class="lead" style="max-width:34ch">Mueve los meses y mira la cifra.</p></div>${eraSim()}
  <p class="src">Ayuda para estudios de la convocatoria 2026, para universidades españolas. Desde Canarias son 786 € al mes. Tu comunidad o tu universidad pueden sumar más. Fuente: <a href="${BCM['erasmus-plus-estudios'].src2[1]}" rel="noopener">SEPIE, importes de la convocatoria 2026</a>.</p>
  <div class="eul">${['erasmus-mundus-joint-masters','erasmus-plus-estudios','erasmus-plus-icm','msca-doctoral-networks','becas-santander-erasmus','erasmus-plus-practicas'].map(i=>BCM[i]).map(b=>`<a class="rv" href="#beca-${b.id}"><b class="num">${esc(b.big[0])}</b><span>${esc(b.n.replace(/ – .*| \(EMJM\)/,''))}<small>${esc(b.o==='all'?'Cualquier nacionalidad':b.o.length===1?'Desde universidades españolas':'Desde Latinoamérica')}</small></span>${arrow}</a>`).join('')}</div></div></section>
 <section class="band" id="bcRes"><div class="wrap"><div class="sh"><div><p class="eyebrow">Todas las becas</p><h2 id="bcH">${bcTit(l)}</h2></div></div>
  <div class="bfl" role="group" aria-label="Destino">${BC_D.map(([k,t])=>`<button type="button" data-bz="${k}" aria-pressed="${k===bcF.z}">${t}</button>`).join('')}</div>
  <div id="bcGrid">${bcGrid(l)}</div></div></section>
 <section class="band soft"><div class="wrap"><div class="sh rv"><div><p class="eyebrow">El año de las becas</p><h2>Cada cuadro, una beca que cierra ese mes.</h2></div><p class="bkey"><span class="eu"></span>Europa <span class="mu"></span>Resto del mundo</p></div><div id="bcYear">${bcYear(bcF.o)}</div><p class="byt" id="byT">Toca un cuadro. Meses según la última convocatoria de cada beca.</p></div></section>
 <section class="band"><div class="wrap"><div class="sh rv"><div><p class="eyebrow">Por nacionalidad</p><h2>¿De dónde eres?</h2></div></div><div class="bna">${origSorted.map(o=>`<a class="rv" href="#becas-${o.toLowerCase()}"><b>${esc(nm(o))}</b><span class="num">${BC.filter(b=>bcOk(b,o)).length}</span></a>`).join('')}</div>
  ${estBan()}</div></section>
 <section class="band" style="padding-top:0"><div class="wrap faq"><div><p class="eyebrow">Preguntas frecuentes</p><h2>Antes de pedirla.</h2></div>${bcFaqH(bcFaq)}</div></section>`}
const bcTit=l=>{const n=l.length;return `${n} ${n===1?'beca':'becas'}${bcF.o?' para '+esc(nm(bcF.o)):''}.`};
const estBan=()=>`<a class="ebn rv" href="#estudiar"><img src="img/biblioteca.jpg" alt="" loading="lazy"><div><p class="eyebrow">Y después de la beca</p><h3>El visado de estudiante, país por país</h3><p>Cuánto cuesta, cuánto dinero te piden y cuántas horas puedes trabajar.</p></div><span class="go">${arrow}</span></a>`;
function bcDraw(){const g=$('#bcGrid');if(!g)return;const l=bcFind(bcF.o,bcF.l,bcF.z);g.innerHTML=fix(bcGrid(l));$('#bcH').innerHTML=bcTit(l);
 document.querySelectorAll('[data-bz]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.bz===bcF.z));
 const bd=$('#bcBoard');if(bd){bd.innerHTML=fix(bcBoard(bcF.o));bcFlap();$('#bcYear').innerHTML=fix(bcYear(bcF.o));bcDeckNew()}bcPaintSaved()}

/* Baraja para deslizar */
let bcQ=[];
function bcDeckNew(){const d=$('#bcDeck');if(!d)return;const s=new Set(bcSaved());bcQ=bcFind(bcF.o,bcF.l,bcF.z).filter(([b,x])=>x.w<4&&!s.has(b.id));bcDeckDraw()}
function bcDeckDraw(){const d=$('#bcDeck');if(!d)return;
 d.innerHTML=fix(bcQ.length?`<div class="dkc">${bcQ.slice(0,3).map(([b,s],i)=>`<div class="dk" data-id="${b.id}" style="--n:${i};z-index:${3-i}"${i?' aria-hidden="true" inert':''}><img src="${bcImg(b)}" alt="" draggable="false"><div class="dkb">${bcTag(s)}<p class="bg num">${esc(b.big[0])}<small>${esc(b.big[1])}</small></p><h3>${esc(b.n)}</h3><p>${esc(b.h||bcDest(b))}</p></div><span class="dy">Guardada</span><span class="dn">Siguiente</span></div>`).join('')}</div><div class="dka"><button type="button" data-dk="0">Siguiente</button><a href="#beca-${bcQ[0][0].id}">Ver ficha</a><button type="button" class="y" data-dk="1">Guardar</button></div>`:`<div class="dkend"><i>${cap}</i><h3>Has visto toda la baraja.</h3><button type="button" class="btn" data-dk="r">Barajar otra vez</button></div>`)}
function bcSwipe(yes){const c=document.querySelector('#bcDeck .dk');if(!c||c.classList.contains('out'))return;c.classList.add('out',yes?'oy':'on');c.style.transform=`translate(${yes?130:-130}%,-6%) rotate(${yes?18:-18}deg)`;if(yes)bcSave(c.dataset.id,true);setTimeout(()=>{bcQ.shift();bcDeckDraw()},260)}
function bcPaintSaved(){const s=bcSaved();document.querySelectorAll('[data-save]').forEach(b=>b.setAttribute('aria-pressed',s.includes(b.dataset.save)));
 const el=$('#bcSaved');if(el)el.innerHTML=fix(s.length?`<p class="bsh"><b class="num">${s.length}</b> en tu maleta</p>${s.map(i=>`<div><a href="#beca-${i}">${esc(BCM[i].n)}</a><button type="button" data-unsave="${i}" aria-label="Quitar ${esc(BCM[i].n)}">×</button></div>`).join('')}<p class="src">Se guarda solo en este navegador.</p>`:'<p class="bsh">Tu maleta está vacía. De momento.</p>')}
/* Letras del panel que giran al aparecer */
function bcFlap(){if(matchMedia('(prefers-reduced-motion: reduce)').matches||!('IntersectionObserver' in window))return;const A='ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
 const io=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;io.unobserve(e.target);const el=e.target,t=el.textContent;let n=0;const iv=setInterval(()=>{n++;el.textContent=[...t].map((c,i)=>c===' '||n>i*2+4?c:A[Math.random()*36|0]).join('');if(n>t.length*2+4)clearInterval(iv)},45)}),{threshold:.6});
 document.querySelectorAll('[data-fl]').forEach(e=>io.observe(e))}
function becasAfter(){bcDeckNew();eraCalc();bcFlap();bcPaintSaved()}

/* Becas por nacionalidad */
function becasDe(o){
 const l=bcFind(o,'',''),own=l.filter(([b])=>b.o.length===1),eu=l.filter(([b])=>b.o.length!==1&&b.d.some(d=>BC_EUR.has(d))),rest=l.filter(x=>!own.includes(x)&&!eu.includes(x));
 const sec=(t,h,a,c='')=>a.length?`<section class="band ${c}" style="padding-block:clamp(44px,6vw,80px)"><div class="wrap"><div class="sh rv"><div><p class="eyebrow">${t}</p><h2>${h}</h2></div></div><div class="bcg">${a.map((x,i)=>bcCard(x,i%12)).join('')}</div></div></section>`:'';
 const bd=bcBoard(o,6);
 return `<section class="phead bph"><img class="par" data-k=".2" src="${img(o)||'img/graduacion.jpg'}" alt="">${bcRain()}<div class="wrap"><div class="crumbs"><a href="#inicio">Inicio</a>/<a href="#becas">Becas</a>/<span>${esc(nm(o))}</span></div><p class="eyebrow" style="color:#ffd27a">Becas para estudiar fuera</p><h1>${l.length} becas para ${esc(nm(o))}.</h1><p class="lead" style="color:#ffffffd0">${own.length?`${own.length} ${own.length===1?'es solo':'son solo'} para tu nacionalidad.`:'Abiertas a tu nacionalidad.'}</p>
  <div class="bto"><label for="bcTo">Soy de<select id="bcTo">${opt(origSorted,o)}</select></label></div></div></section>
 ${bd?`<section class="dark band bsal" style="padding-block:clamp(44px,6vw,80px)"><div class="wrap"><div class="sh rv"><div><p class="eyebrow">Próximas salidas</p><h2>Lo que cierra antes.</h2></div></div>${bd}</div></section>`:''}
 ${sec('Solo para ti',`Con pasaporte de ${esc(nm(o))}.`,own)}${sec('Europa','Destino Europa.',eu,own.length?'soft':'')}${sec('El resto del mundo','Un poco más lejos.',rest)}
 <section class="band" style="padding-top:0"><div class="wrap">${estBan()}</div></section>`}

/* Ficha de una beca */
/* Lo que pide el visado de estudiante en el destino de la beca (datos de estudiar.json) */
const bcRow=c=>{const e=EST[c],f=[['Tasa',e.fee],['Dinero que piden',e.f],['Cuánto tarda',e.t],['Trabajar',e.w],['Al terminar',e.p]].filter(x=>x[1]);return `<ul class="bvi">${f.map(([k,v])=>`<li><small>${k}</small>${esc(v)}</li>`).join('')}</ul><a class="arrow" style="border:0" href="#estudiar-${c.toLowerCase()}">Ver la ficha de ${esc(nm(c))} ${arrow}</a>`};
function bcVisa(b){
 const one=b.d.filter(d=>EST[d]),all=b.d.includes('ALL'),eu=b.d.includes('EU');
 const l=one.length?one:all?EST_C:eu?EST_C.filter(c=>EU.has(c)):[];if(!l.length)return '';
 return `<h2 class="h2s" style="margin-top:44px">${one.length===1?`El visado para ${esc(nm(one[0]))}`:'El visado, según adónde vayas'}</h2>${eu&&!one.length?'<p class="src" style="margin-top:0">Con pasaporte de la UE no necesitas visado de estudiante.</p>':''}${l.map(c=>`<details class="acc"${l.length===1?' open':''}><summary>${l.length===1?'Qué te pedirán':esc(nm(c))}<i aria-hidden="true"></i></summary><div class="body">${bcRow(c)}</div></details>`).join('')}${one.length===1&&b.d.length===1?viajeBox(null,one[0],'Al llegar'):''}`}
function becaView(b){
 const s=bcSt(b),im=bcImg(b),reqs=b.r||[];const rel=bcFind('','','').filter(([x])=>x.id!==b.id&&x.l.some(l=>b.l.includes(l))&&(x.d.some(d=>b.d.includes(d))||x.d.some(d=>BC_EUR.has(d))===b.d.some(d=>BC_EUR.has(d)))).slice(0,4);
 const who=b.o==='all'?origSorted:b.o.filter(o=>ORIG.includes(o)).sort((x,y)=>coll.compare(nm(x),nm(y)));
 const vis=b.d.filter(d=>EST[d]);
 return `<section class="phead bph"><img class="par" data-k=".2" src="${im}" alt=""><div class="wrap"><div class="crumbs"><a href="#inicio">Inicio</a>/<a href="#becas">Becas</a>/<span>${esc(b.n)}</span></div>
  <p class="eyebrow" style="color:#ffd27a">${esc(bcDest(b))} · ${b.l.map(l=>BC_LN[l]||l).join(', ')}</p><h1 class="bh1">${esc(b.n)}</h1><p class="lead" style="color:#ffffffd0">${esc(b.h||'')}</p>
  <div class="bchk"><div><small>${b.k==='credito'?'Crédito':'Te da'}</small><b class="num">${esc(b.big[0])}</b><span>${esc(b.big[1])}</span></div><div class="stub b-${s.k}"><small>Estado</small><b>${esc(s.t)}</b><span>${s.days!=null?esc(bcLeft(s)):b.dl&&s.k==='x'?`desde el ${bcCorta(b.dl)}`:'mira el plazo abajo'}</span></div></div></div></section>
 <section class="band" style="padding-top:56px"><div class="wrap rgrid"><div>
  <p class="badge ok">${check}Revisado en la fuente oficial el ${isoDate(b.rev)}</p>
  <div class="bfx"><div class="rv"><i>${ico('pay')}</i><h2>${b.k==='credito'?'Qué te prestan':'Qué te pagan'}</h2><p>${esc(b.cov||'')}</p></div><div class="rv"><i>${ico('cal')}</i><h2>Cuándo</h2><p>${esc(b.dt||'')}</p>${s.end||s.open?`<button type="button" class="btn" data-ics="${b.id}">Añadir al calendario</button>`:''}</div>${b.m?`<div class="rv"><i>${ico('go')}</i><h2>Cuánto dura</h2><p>${esc(b.m)}</p></div>`:''}</div>
  ${reqs.length?`<div class="bqz rv" id="bqz"><div class="trip-h"><div><p class="eyebrow">Compruébalo en 10 segundos</p><h2 class="h2s" style="margin:0">¿Cumples?</h2></div><div class="trip-n"><b>0</b>/${reqs.length}</div></div><div class="trip-bar"><i></i></div>${reqs.map(r=>`<button type="button" aria-pressed="false" data-rq><span class="tick">${check}</span>${esc(r)}</button>`).join('')}<p class="bqo">Tiene buena pinta. Lee las bases y a por ella.</p></div>`:''}
  ${b.tip?`<div class="note rv"><b>Truco</b>${esc(b.tip)}</div>`:''}
  ${b.mas?`<h2 class="h2s" style="margin-top:44px">Los detalles</h2>${b.mas.map(([q,l],i)=>`<details class="acc"${i?'':' open'}><summary>${esc(q)}<i aria-hidden="true"></i></summary><div class="body"><ul>${l.map(x=>`<li>${esc(x)}</li>`).join('')}</ul></div></details>`).join('')}`:''}
  <h2 class="h2s" style="margin-top:44px">Quién puede pedirla</h2><div class="bwho">${who.map(o=>`<a href="#becas-${o.toLowerCase()}">${esc(nm(o))}</a>`).join('')}</div>${b.chk?'<p class="src">Confirma que tu país está en la lista de la convocatoria: cambia de un año a otro.</p>':b.o==='all'?'<p class="src">Abierta a cualquier nacionalidad.</p>':''}
  ${bcVisa(b)}
  <p class="src">Fuentes: <a href="${esc(b.u)}" rel="noopener">${esc(b.org)}</a>${b.src2?` · <a href="${esc(b.src2[1])}" rel="noopener">${esc(b.src2[0])}</a>`:''}. Victyc no gestiona becas ni solicitudes.</p>
 </div><aside class="side"><a class="official" href="${esc(b.u)}" rel="noopener"><span>Ir a la web oficial<small>${esc(new URL(b.u).hostname.replace(/^www\./,''))}</small></span>${arrow}</a>
  <button type="button" class="bsvb" data-save="${b.id}" aria-pressed="false">${bcStar}<span>Guardar en mi maleta</span></button>
  ${vis.length?`<div class="box"><h3>Y el visado</h3>${vis.map(d=>`<p style="margin:0 0 8px"><a class="arrow" style="border:0" href="#estudiar-${d.toLowerCase()}">Estudiar en ${esc(nm(d))} ${arrow}</a></p>`).join('')}</div>`:`<div class="box"><h3>Y el visado</h3><p style="margin:0"><a class="arrow" style="border:0" href="#estudiar">Compara 20 países ${arrow}</a></p></div>`}</aside></div></section>
 ${rel.length?`<section class="band soft" style="padding-block:clamp(48px,6vw,90px)"><div class="wrap"><div class="sh"><div><p class="eyebrow">Sigue mirando</p><h2>Becas parecidas.</h2></div><a class="arrow" href="#becas">Todas las becas ${arrow}</a></div><div class="bcg">${rel.map(bcCard).join('')}</div></div></section>`:''}`}

/* Visado de estudiante: comparativa y ficha por país */
const estPic=c=>img(c)||(c==='BE'||c==='SE'?'img/estudiantes.jpg':'img/biblioteca.jpg');
function estHub(){const o=origin;const hs=EST_C.filter(c=>EST[c].h!=null).sort((a,b)=>EST[b].h-EST[a].h);
 return `<section class="hero lvhero"><img class="bg par" data-k=".25" src="img/biblioteca.jpg" alt="Pasillo de una biblioteca universitaria"><div class="wrap"><p class="eyebrow" style="color:#ffd27a">Visado de estudiante</p><h1>Elige campus. Te contamos los papeles.</h1><p class="lead">Lo que cuesta, lo que te piden y lo que puedes trabajar en ${EST_C.length} países.</p>
  <form class="search" id="esF" aria-label="Buscar visado de estudiante"><label for="esO">Soy de<select id="esO">${opt(origSorted,o)}</select></label><label for="esD">Quiero estudiar en<select id="esD">${opt(EST_C,o==='ES'?'US':'ES')}</select></label><button>Ver visado ${arrow}</button></form></div></section>
 <section class="dark band"><div class="wrap"><div class="sh rv"><div><p class="eyebrow">Trabajar mientras estudias</p><h2>¿Cuántas horas te dejan?</h2></div><p class="lead" style="max-width:32ch">Horas a la semana durante el curso, con visado de estudiante.</p></div>
  <div class="ehr">${hs.map((c,i)=>`<a href="#estudiar-${c.toLowerCase()}" style="--w:${EST[c].h/30};--i:${i}"><span>${esc(nm(c))}</span><i><u></u></i><b class="num">${EST[c].hl||(EST[c].h?EST[c].h+' h':'No')}</b></a>`).join('')}</div><p class="src" style="color:#9a978f">Con condiciones en cada país: mira la ficha. En Estados Unidos, solo en el campus. Australia permite 48 horas cada dos semanas y Francia, 964 al año.</p></div></section>
 <section class="band"><div class="wrap"><div class="sh rv"><div><p class="eyebrow">${EST_C.length} países</p><h2>Tu próxima universidad está aquí.</h2></div></div><div class="ecs">${EST_C.map(c=>{const e=EST[c],n=BC.filter(b=>b.d.includes(c)).length;return `<a class="ec rv" href="#estudiar-${c.toLowerCase()}"><div class="im"><img src="${estPic(c)}" alt="" loading="lazy"><h3>${esc(nm(c))}</h3></div><dl>${e.fee?`<div><dt>Tasa</dt><dd>${esc(e.fee)}</dd></div>`:''}${e.f?`<div><dt>Fondos</dt><dd>${esc(e.f)}</dd></div>`:''}${!e.f&&e.p?`<div><dt>Después</dt><dd>${esc(e.p)}</dd></div>`:''}</dl>${n?`<p class="ecn"><b class="num">${n}</b> ${n===1?'beca':'becas'}</p>`:''}</a>`}).join('')}</div></div></section>
 <section class="band eub"><div class="wrap split"><div><p class="eyebrow">Con pasaporte español</p><h2>En la Unión Europea no necesitas visado.</h2><p class="lead">Matricúlate y vete. Si te quedas más de tres meses, te registras y listo.</p></div><div><p class="eyebrow">Con pasaporte latinoamericano</p><h2>Primero la admisión, luego el visado.</h2><p class="lead">Sin carta de la universidad no hay visado. Empieza por ahí.</p></div></div></section>
 <section class="band"><div class="wrap"><a class="ebn rv" href="#becas"><img src="img/graduacion.jpg" alt="" loading="lazy"><div><p class="eyebrow">Que lo pague otro</p><h3>${BC.length} becas y ayudas para irte</h3><p>De la Unión Europea, de tu gobierno o del país al que vas.</p></div><span class="go">${arrow}</span></a></div></section>`}
function estPass(c,o){return o===c?`<p><b>Es tu país.</b> No necesitas visado para estudiar en ${esc(nm(c))}.</p>`:o==='ES'&&(EU.has(c)||c==='CH')?`<p><b>No necesitas visado.</b> ${c==='CH'?'Como ciudadano de la UE solo tienes que registrarte y pedir el permiso de residencia al llegar.':'Como ciudadano de la UE puedes estudiar y trabajar allí. Lo de abajo es para quien viaja con otro pasaporte.'}</p>`:`<p><b>Necesitas visado o permiso de estudios</b> si el curso es largo. Aquí tienes lo que piden.</p>`}
function estView(c){const e=EST[c],n=nm(c),bl=bcFind('','','').filter(([b])=>b.d.includes(c)),eu=EU.has(c)?bcFind('','','').filter(([b])=>b.d.includes('EU')):[];const all=[...bl,...eu];
 const f=[['pay','Tasa oficial',e.fee],['doc','Dinero que debes demostrar',e.f],['cal','Cuánto tarda',e.t],['ok','Al terminar',e.p]];
 const L=LV[c];
 return `<section class="phead bph"><img class="par" data-k=".2" src="${estPic(c)}" alt="${esc(n)}"><div class="wrap"><div class="crumbs"><a href="#inicio">Inicio</a>/<a href="#estudiar">Estudiar fuera</a>/<span>${esc(n)}</span></div><p class="eyebrow" style="color:#ffd27a">Visado de estudiante</p><h1>Estudiar en ${esc(n)}.</h1><p class="lead" style="color:#ffffffd0">${esc(e.n)}</p>${e.w?`<div class="ewk"><b class="num">${e.hl||(e.h?e.h+' h':'0 h')}</b><span>${esc(e.w)}</span></div>`:''}</div></section>
 <section class="band" style="padding-top:56px"><div class="wrap rgrid"><div><div class="lvpass"><label for="esPO">Con pasaporte de<select id="esPO" data-c="${c}">${opt(origSorted,origin)}</select></label><div id="esPR">${estPass(c,origin)}</div></div>
  <div class="bfx">${f.map(([i,t,v])=>`<div class="rv"><i>${ico(i)}</i><h2>${t}</h2><p>${v?esc(v):'<span class="pendv">Pendiente de verificar</span>'}</p></div>`).join('')}</div>
  ${e.tip?`<div class="note"><b>Truco</b>${esc(e.tip)}</div>`:''}
  <h2 class="h2s" style="margin-top:44px">En cuatro pasos</h2>${stepCards(['doc|Consigue plaza|La carta de admisión abre la puerta','pay|Junta los fondos|Ahorros, beca o familia','web|Pide el visado|Solo en la web o el consulado oficial','go|Vuela y regístrate|Muchos países piden un permiso al llegar'])}
  ${viajeBox(null,c,'Al llegar')}
  <p class="src">Revisado el ${isoDate(e.rev)}. Fuentes: <a href="${esc(e.u)}" rel="noopener">web oficial</a>${e.s.map(([t,u])=>` · <a href="${esc(u)}" rel="noopener">${esc(t)}</a>`).join('')}. Las cifras cambian: confírmalas antes de pagar.</p>
 </div><aside class="side"><a class="official" href="${esc(e.u)}" rel="noopener"><span>Ir a la web oficial<small>${esc(new URL(e.u).hostname.replace(/^www\./,''))}</small></span>${arrow}</a>${L?`<div class="box"><h3>¿Y para quedarte?</h3><p style="margin:0"><a class="arrow" style="border:0" href="#visados-${c.toLowerCase()}">Todos los visados de ${esc(n)} ${arrow}</a></p></div>`:''}</aside></div></section>
 ${all.length?`<section class="band soft" style="padding-block:clamp(48px,6vw,90px)"><div class="wrap"><div class="sh"><div><p class="eyebrow">Becas</p><h2>Becas para estudiar en ${esc(n)}.</h2></div><a class="arrow" href="#becas">Todas las becas ${arrow}</a></div><div class="bcg">${all.map((x,i)=>bcCard(x,i%12)).join('')}</div></div></section>`:`<section class="band" style="padding-top:0"><div class="wrap"><a class="ebn" href="#becas"><img src="img/graduacion.jpg" alt="" loading="lazy"><div><p class="eyebrow">Que lo pague otro</p><h3>Mira todas las becas</h3><p>Muchas valen para cualquier país.</p></div><span class="go">${arrow}</span></a></div></section>`}
 <section class="band"${all.length?'':' style="padding-top:0"'}><div class="wrap"><div class="sh"><div><p class="eyebrow">Compara</p><h2>Otros países para estudiar.</h2></div><a class="arrow" href="#estudiar">Ver los ${EST_C.length} ${arrow}</a></div><div class="rail">${EST_C.filter(x=>x!==c).map(x=>`<a class="ph" href="#estudiar-${x.toLowerCase()}"><img src="${estPic(x)}" alt="" loading="lazy"><h3>${esc(nm(x))}</h3><span class="tag">${EST[x].h?`${EST[x].hl||EST[x].h+' h/semana'} de trabajo`:'Ver requisitos'}</span></a>`).join('')}</div></div></section>`}

/* Franja de la portada */
const becasHome=()=>`<section class="band eub"><div class="wrap"><div class="sh rv"><div><p class="eyebrow">Nuevo: becas</p><h2>Estudia fuera. Que lo pague otro.</h2></div><a class="arrow" href="#becas">Ver las ${BC.length} becas ${arrow}</a></div><div class="eul">${['erasmus-mundus-joint-masters','fundacion-carolina-postgrado','eiffel-excellence','fulbright-ampliacion-estudios-master-phd','stipendium-hungaricum','becas-santander-erasmus'].map(i=>BCM[i]).map(b=>`<a class="rv" href="#beca-${b.id}"><b class="num">${esc(b.big[0])}</b><span>${esc(b.n.replace(/ \(EMJM\)/,''))}<small>${esc(b.big[1])}</small></span>${arrow}</a>`).join('')}</div></div></section>`;

function becasMeta(h){const T=' | Victyc',y=+bcNow().slice(0,4)+(+bcNow().slice(5,7)>8?1:0);let m;
 if(h==='becas')return [`Becas para estudiar en el extranjero ${y}: plazos y cuánto pagan${T}`,`${BC.length} becas de la Unión Europea, España, América y Asia para hispanohablantes: Erasmus, Fundación Carolina, Fulbright, Santander y más, con importe, plazo y web oficial.`];
 if(h==='estudiar')return [`Visado de estudiante: requisitos, dinero y horas de trabajo en ${EST_C.length} países${T}`,'Compara el visado de estudiante de España, Estados Unidos, Canadá, Alemania y más: tasa oficial, fondos que te piden y cuántas horas puedes trabajar.'];
 if((m=h.match(/^beca-(.+)$/))&&BCM[m[1]]){const b=BCM[m[1]];return [(b.seoT||`${b.n}${/20\d\d/.test(b.n)?'':' '+y}: cuánto paga y plazo`)+T,b.seoD||`${b.h||b.n}. Importe, requisitos, plazo y enlace a la web oficial de ${b.org}.`]}
 if((m=h.match(/^becas-([a-z]{2})$/))&&ORIG.includes(m[1].toUpperCase())){const o=m[1].toUpperCase();return [`Becas para estudiar en el extranjero desde ${nm(o)} ${y}${T}`,`${BC.filter(b=>bcOk(b,o)).length} becas a las que puedes optar con nacionalidad de ${nm(o)}: importe, plazo, requisitos y web oficial de cada una.`]}
 if((m=h.match(/^estudiar-([a-z]{2})$/))&&EST[m[1].toUpperCase()]){const c=m[1].toUpperCase(),e=EST[c];return [`Estudiar en ${nm(c)}: visado de estudiante, requisitos y becas${T}`,`Visado de estudiante de ${nm(c)}${e.fee?`: tasa ${e.fee}`:''}${e.f?`, fondos ${e.f}`:''}. Horas de trabajo permitidas, becas y web oficial.`]}
 return null}
function becasFor(h){let m;
 if(h==='becas')return {html:becasHub(),view:'becas',after:becasAfter};
 if(h==='estudiar')return {html:estHub(),view:'becas',after:null};
 if((m=h.match(/^beca-(.+)$/))&&BCM[m[1]])return {html:becaView(BCM[m[1]]),view:'becas',after:bcPaintSaved};
 if((m=h.match(/^becas-([a-z]{2})$/))&&ORIG.includes(m[1].toUpperCase())){const o=m[1].toUpperCase();return {html:becasDe(o),view:'becas',after:()=>{bcFlap();bcPaintSaved()}}}
 if((m=h.match(/^estudiar-([a-z]{2})$/))&&EST[m[1].toUpperCase()])return {html:estView(m[1].toUpperCase()),view:'becas',after:bcPaintSaved};
 return null}
const BC_HASH=()=>['becas',...BC.map(b=>'beca-'+b.id),...ORIG.map(o=>'becas-'+o.toLowerCase()),'estudiar',...EST_C.map(c=>'estudiar-'+c.toLowerCase())];

/* Interacción */
document.addEventListener('submit',e=>{
 if(e.target.id==='bcF'){e.preventDefault();$('#bcRes').scrollIntoView({behavior:'smooth'})}
 if(e.target.id==='esF'){e.preventDefault();setOrigin($('#esO').value);go('estudiar-'+$('#esD').value.toLowerCase())}});
document.addEventListener('change',e=>{const i=e.target.id;
 if(i==='bcO'){bcF.o=e.target.value;if(bcF.o)setOrigin(bcF.o);bcDraw()}
 if(i==='bcL'){bcF.l=e.target.value;bcDraw()}
 if(i==='bcTo')go('becas-'+e.target.value.toLowerCase());
 if(i==='esPO'){setOrigin(e.target.value);$('#esPR').innerHTML=estPass(e.target.dataset.c,e.target.value)}});
document.addEventListener('input',e=>{if(e.target.closest('#era'))eraCalc()});
document.addEventListener('click',e=>{const q=s=>e.target.closest(s);let b;
 if(b=q('[data-bz]')){bcF.z=b.dataset.bz;bcDraw();return}
 if(b=q('[data-bmore]')){const g=$('#bcGrid .bcg')||b.closest('section').querySelector('.bcg');g.classList.add('all');b.parentElement.remove();return}
 if(b=q('[data-save]')){bcSave(b.dataset.save,b.getAttribute('aria-pressed')!=='true');return}
 if(b=q('[data-unsave]')){bcSave(b.dataset.unsave,false);return}
 if(b=q('[data-dk]')){b.dataset.dk==='r'?bcDeckNew():bcSwipe(b.dataset.dk==='1');return}
 if(b=q('[data-rq]')){b.setAttribute('aria-pressed',b.getAttribute('aria-pressed')!=='true');const z=$('#bqz'),l=[...z.querySelectorAll('[data-rq]')],n=l.filter(x=>x.getAttribute('aria-pressed')==='true').length;z.querySelector('.trip-n b').textContent=n;z.querySelector('.trip-bar i').style.transform=`scaleX(${n/l.length})`;z.classList.toggle('done',n===l.length);return}
 if(b=q('[data-ics]')){const x=BCM[b.dataset.ics],s=bcSt(x),d=(s.open||s.end).replace(/-/g,'');const tx=t=>t.replace(/([,;\\])/g,'\\$1');
  const f=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Victyc//Becas//ES','BEGIN:VEVENT',`UID:${x.id}-${d}@victyc.com`,`DTSTAMP:${d}T000000Z`,`DTSTART;VALUE=DATE:${d}`,`SUMMARY:${tx((s.open?'Abre: ':'Cierra: ')+x.n)}`,`URL:${x.u}`,'BEGIN:VALARM','TRIGGER:-P7D','ACTION:DISPLAY',`DESCRIPTION:${tx(x.n)}`,'END:VALARM','END:VEVENT','END:VCALENDAR'].join('\r\n');
  const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([f],{type:'text/calendar'}));a.download=x.id+'.ics';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),2000);return}
 if((b=q('.byr a'))&&!b.classList.contains('sel')){e.preventDefault();document.querySelectorAll('.byr .sel').forEach(x=>x.classList.remove('sel'));b.classList.add('sel');$('#byT').innerHTML=`<a class="arrow" href="${b.getAttribute('href')}">${esc(b.dataset.t)}</a>`}
});
{let d=null;
 document.addEventListener('pointerdown',e=>{const c=e.target.closest('#bcDeck .dk');if(c&&!c.classList.contains('out')&&e.button===0)d={c,x:e.clientX,id:e.pointerId,v:0}});
 document.addEventListener('pointermove',e=>{if(!d||e.pointerId!==d.id)return;d.v=e.clientX-d.x;d.c.classList.add('drag');d.c.style.transform=`translateX(${d.v}px) rotate(${d.v/22}deg)`;d.c.classList.toggle('py',d.v>50);d.c.classList.toggle('pn',d.v<-50)});
 const up=e=>{if(!d||e.pointerId!==d.id)return;const {c,v}=d;d=null;c.classList.remove('drag');if(e.type==='pointerup'&&Math.abs(v)>90)bcSwipe(v>0);else{c.style.transform='';c.classList.remove('py','pn')}};
 document.addEventListener('pointerup',up);document.addEventListener('pointercancel',up)}
