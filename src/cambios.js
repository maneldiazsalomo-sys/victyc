/* «Qué ha cambiado»: cambios de visados y tasas con fecha y fuente oficial.
   [fecha ISO, nacionalidades afectadas (null = todas), país para la foto, título, texto, ficha o guía, texto del enlace, fuente]
   Añadir uno nuevo aquí basta: la página lo ordena y lo pone en «Lo que viene» o en su mes. */
const LATAM=ORIG.filter(o=>o!=='ES');
const CB_US=LATAM.filter(o=>!['CL','CU','VE','GQ'].includes(o));
const srcOf=(p,re)=>{const s=p.find(x=>re.test(x[1]));if(!s)throw new Error('Cambios: falta la fuente '+re);return s};
const CAMBIOS=[
 ['2027-10-23',null,'avion','Nuevas normas europeas si tu vuelo se retrasa','Las indemnizaciones no bajan. Podrás llevar un accesorio personal gratis y no podrán anularte la vuelta por no hacer la ida.','blog-vuelo-retrasado-cancelado-indemnizacion','Leer el artículo',srcOf(BP['vuelo-retrasado-cancelado-indemnizacion'].s,/eur-lex/)],
 ['2027-12-31',['ES','MX'],'kr','Corea del Sur: último día sin K-ETA','Hasta esa fecha entras sin visado y sin pedir la autorización K-ETA.',{ES:'ruta-es-kr',MX:'ruta-mx-kr'},'Ver la ficha',srcOf(PAIR['MX-KR'].src,/./)],
 ['2027-01-01',LATAM,'es','España sube el dinero que pueden pedirte al entrar','128,60 euros por persona y día, con un mínimo de 1.157,40. Antes eran 122,10 y 1.098,90.','blog-dinero-para-entrar-en-europa','Ver todos los países',srcOf(BP['dinero-para-entrar-en-europa'].s,/24189/)],
 ['2027-01-01',['ES'],'kz','Kazajstán empieza a exigir la QazETA','Primero en los aeropuertos de Astaná y Almaty. El 1 de marzo, en el resto, y en julio de 2027, en todo el país. Es gratuita.','ruta-es-kz','Ver la ficha',srcOf(PAIR['ES-KZ'].src,/exteriores/)],
 ['2026-12-31',['ES'],'mn','Mongolia y Bielorrusia: acaba la entrada sin visado publicada','Si viajas en 2027, confirma antes si la han prorrogado.','ruta-es-mn','Ver la ficha de Mongolia',srcOf(PAIR['ES-MN'].src,/exteriores/)],
 ['2026-12-31',CB_US,'us','Estados Unidos: acaba la cita rápida de 750 dólares','La norma que la creó es temporal. Comprueba en el sistema de citas si sigue en 2027.','guia-cita-visa-americana','Leer la guía',srcOf(G['cita-visa-americana'].s,/2026-11513/)],
 ['2026-12-01',['ES','AR','CL','PE','UY'],'cn','China amplía hasta 2028 la entrada sin visado','Hasta 30 días por turismo, negocios o visitas.','guia-china-sin-visado','Leer la guía',srcOf(PAIR['AR-CN'].src,/mfa\.gov\.cn/)],
 ['2026-11-03',null,'us','Vuelos a Estados Unidos: declaración antes de embarcar','Declaras que no has estado en la República Democrática del Congo en los 21 días anteriores. La gestiona la aerolínea.','blog-vuelos-eeuu-declaracion-congo','Leer el artículo',srcOf(BP['vuelos-eeuu-declaracion-congo'].s,/attestation/)],
 ['2026-10-16',['ES','CL'],'us','El ESTA sube a 40,62 dólares','Antes costaba 40,27. Es el ajuste anual por inflación.','guia-esta-precio','Leer la guía',srcOf(PROG.US.src,/federalregister/)],
 ['2026-10-05',['ES'],'ke','Kenia exige un seguro médico local','Se contrata por la vía oficial de Kenia. No aceptan pólizas extranjeras.','ruta-es-ke','Ver la ficha',srcOf(PAIR['ES-KE'].src,/exteriores/)],
 ['2026-09-15',null,'th','Tailandia baja de 60 a 30 días sin visado','España sigue en la lista. México, Colombia y otros países necesitan visado.','blog-tailandia-30-dias-visado','Leer el artículo',srcOf(BP['tailandia-30-dias-visado'].s,/tatnews/)],
 ['2026-07-01',CB_US,'us','Estados Unidos estrena la cita rápida de pago','750 dólares, aparte de la tasa de 185, para una entrevista en 10 días laborables. No garantiza la visa.','guia-cita-visa-americana','Leer la guía',srcOf(G['cita-visa-americana'].s,/2026-11513/)],
 ['2026-04-27',LATAM,'es','España actualiza el dinero que pueden pedirte al entrar','122,10 euros por persona y día, con un mínimo de 1.098,90, hasta el 31/12/2026.','blog-dinero-para-entrar-en-europa','Ver todos los países',srcOf(BP['dinero-para-entrar-en-europa'].s,/2444/)],
 ['2026-04-10',LATAM,'de','Europa deja de sellar pasaportes','El Sistema de Entradas y Salidas (EES) funciona ya en 29 países: huellas y foto en la frontera.','blog-ees-sistema-entradas-salidas','Leer el artículo',srcOf(BP['ees-sistema-entradas-salidas'].s,/entry-exit-system_en/)],
 ['2026-04-02',['NI'],'us','Estados Unidos: fianza para visitantes de Nicaragua','Al aprobarte el visado B1/B2 pueden pedirte entre 10.000 y 20.000 dólares.','ruta-ni-us','Ver la ficha',US_BOND],
 ['2026-02-25',ORIG.filter(o=>REQ[o].GB==='a'),'gb','Reino Unido: sin ETA no se embarca','Cuesta 20 libras y dura 2 años. El DNI español no sirve.','guia-reino-unido-eta','Leer la guía',srcOf(PROG.GB.src,/gov\.uk\/eta/)],
 ['2026-02-16',['CO','CU','GQ','MX','PE','VE'],'ni','Nicaragua: visa previa para seis pasaportes','México, Colombia, Perú, Venezuela, Cuba y Guinea Ecuatorial necesitan visa consultada antes de viajar.',{CO:'ruta-co-ni',CU:'ruta-cu-ni',GQ:'ruta-gq-ni',MX:'ruta-mx-ni',PE:'ruta-pe-ni',VE:'ruta-ve-ni'},'Ver la ficha',NIS],
 ['2026-01-01',['CU','VE','GQ'],'us','Estados Unidos suspende visados','Cuba y Venezuela: turismo, estudios e inmigrante. Guinea Ecuatorial: todos. Hay excepciones.',{CU:'ruta-cu-us',VE:'ruta-ve-us',GQ:'ruta-gq-us'},'Ver la ficha',US_BAN]
].sort((a,b)=>b[0].localeCompare(a[0]));
const cbToday=()=>{const d=new Date();return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`};
const CB_M=['ene','feb','mar','abr','may','jun','jul','ago','sep','oct','nov','dic'];
const cbImg=k=>k==='avion'?'img/avion.jpg':img(k.toUpperCase());
const cbWho=w=>!w?'Todas las nacionalidades':w.length>5?`${w.length} nacionalidades`:w.map(nm).join(', ');
const cbLink=(l,o)=>typeof l==='string'?l:(l[o]||Object.values(l)[0]);
const cbDate=f=>{const [y,m,d]=f.split('-');return `<time datetime="${f}"><b class="num">${+d}</b><span>${CB_M[m-1]} ${y}</span></time>`};
const cbFor=o=>CAMBIOS.filter(c=>!o||!c[1]||c[1].includes(o));
const cbCard=(c,o)=>{const im=cbImg(c[2]);return `<li class="cb">${cbDate(c[0])}<div class="cbt"><p class="meta">${esc(cbWho(c[1]))}</p><h3>${esc(c[3])}</h3><p>${esc(c[4])}</p><p class="cbl"><a class="arrow" href="#${cbLink(c[5],o)}">${esc(c[6])} ${arrow}</a><a class="cbs" href="${esc(c[7][1])}" rel="noopener">Fuente oficial: ${esc(new URL(c[7][1]).hostname.replace(/^www\./,''))}</a></p></div>${im?`<div class="im"><img src="${im}" alt="" loading="lazy"></div>`:''}</li>`};
function cbList(o){
 const t=cbToday(),L=cbFor(o),next=L.filter(c=>c[0]>=t).reverse(),past=L.filter(c=>c[0]<t);
 const box=(h,l)=>l.length?`<h2 class="cbh">${h}</h2><ol class="cbo">${l.map(c=>cbCard(c,o)).join('')}</ol>`:'';
 return box('Lo que viene',next)+box('Ya en vigor',past)}
function cambiosView(){return `<section class="phead"><img src="img/avion.jpg" alt=""><div class="wrap"><div class="crumbs"><a href="#inicio">Inicio</a>/<span>Qué ha cambiado</span></div><p class="eyebrow" style="color:#ffb3a8">Visados y tasas</p><h1>Qué ha cambiado.</h1><p class="lead" style="color:#ffffffd0">Cada cambio, con su fecha y su fuente oficial.</p></div></section>
 <section class="wrap band" style="padding-top:48px"><label class="inline-sel" for="cbO">Ver los que me afectan<select id="cbO"><option value="">Todos los pasaportes</option>${opt(origSorted,'')}</select></label>
 <div id="cbL">${cbList('')}</div>
 ${shortVid('novedades')}
 <p class="src" style="margin-top:32px">Recogemos los cambios que hemos comprobado en una fuente oficial. Confírmalos siempre antes de viajar.</p></section>`}
/* Los tres más cercanos a hoy, para la portada */
const cambiosHome=()=>{const t=cbToday(),L=[...CAMBIOS.filter(c=>c[0]>=t).slice(-2).reverse(),...CAMBIOS.filter(c=>c[0]<t)].slice(0,3);
 return `<section class="band hcb" style="padding-top:0"><div class="wrap"><div class="sh rv"><div><p class="eyebrow">Al día</p><h2>Qué ha cambiado.</h2></div><a class="arrow" href="#novedades">Ver todos los cambios ${arrow}</a></div><div class="cbm">${L.map(c=>`<a class="rv" href="#${cbLink(c[5])}">${cbDate(c[0])}<span>${esc(c[3])}</span>${arrow}</a>`).join('')}</div></div></section>`};
document.addEventListener('change',e=>{if(e.target.id==='cbO')$('#cbL').innerHTML=fix(cbList(e.target.value))});
