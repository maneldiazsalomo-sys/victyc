const $=s=>document.querySelector(s);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const RAW=window.VICTYC_DATA;
const ORIG=Object.keys(RAW.o);
const REQ={};for(const o of ORIG){REQ[o]={};for(const p of RAW.o[o].split(',')){const [k,v]=p.split(':');REQ[o][k]=v}}
/* Correcciones verificadas en fuente oficial: Nicaragua pasó a necesitar visado para el Reino Unido (gov.uk, lista de visa nationals, 10/12/2026) */
/* Tailandia (15/09/2026): fin de la exención de 60 días; 30 días solo para 60 países (España sí; ningún país latinoamericano). Sin acuerdo bilateral, hace falta visado, que se pide en thaievisa.go.th (TAT News y lista del Ministerio de Asuntos Exteriores de Tailandia) */
/* Perú-Tailandia: acuerdo bilateral, 90 días (lista de acuerdos bilaterales del Ministerio de Asuntos Exteriores de Tailandia) */
const OVR={'NI-GB':'v','ES-TH':'30','PE-TH':'90'};for(const o of 'MX CO EC GT CU DO PA UY VE BO PY SV CR'.split(' '))OVR[o+'-TH']='e';for(const k in OVR){const [o,d]=k.split('-');if(REQ[o])REQ[o][d]=OVR[k]}
let dn;try{dn=new Intl.DisplayNames(['es'],{type:'region'})}catch(e){dn=null}
const NM={XK:'Kosovo',PS:'Palestina',TW:'Taiwán',MO:'Macao',HK:'Hong Kong',CI:'Costa de Marfil'};
const nm=c=>NM[c]||(dn?(dn.of(c)||c):c);
const coll=new Intl.Collator('es');
const DESTS=RAW.dests.filter(c=>c.length===2).sort((a,b)=>coll.compare(nm(a),nm(b)));
/* Chipre no está aún en Schengen (ingreso previsto en 2027, a falta de la decisión del Consejo) */
const SCH=new Set('AT BE BG HR CZ DK EE FI FR DE GR HU IS IT LV LI LT LU MT NL NO PL PT RO SK SI ES SE CH'.split(' '));
const EU=new Set('AT BE BG HR CY CZ DK EE FI FR DE GR HU IE IT LV LT LU MT NL PL PT RO SK SI ES SE'.split(' '));
const REV='20/12/2026';
const DATASET='Passport Index (conjunto de datos público, actualizado el 17/02/2026)';
const DATASET_URL='https://github.com/imorte/passport-index-data';

const ST={f:['Sin visado','f'],a:['Autorización electrónica de viaje','a'],e:['Visado electrónico (e-Visa)','e'],o:['Visado a la llegada','o'],v:['Visado obligatorio','v'],n:['Entrada no admitida','n'],x:['Es tu propio país','x']};
const st=code=>{if(!code)return['Sin datos','x',null];if(/^\d+$/.test(code))return['Sin visado hasta '+code+' días','f',+code];const s=ST[code]||['Sin datos','x'];return[s[0],s[1],null]};
const short={f:'Sin visado',a:'Autorización',e:'e-Visa',o:'A la llegada',v:'Visado',n:'No admitida',x:'—'};

/* Datos verificados en fuentes oficiales (revisión 20/12/2026) */
const PROG={
 US:{when:'a',name:'ESTA',full:'ESTA (Sistema Electrónico de Autorización de Viaje)',
  facts:[['40,62 $','Tasa oficial desde el 16/10/2026'],['90 días','Estancia máxima por viaje'],['2 años','Validez, o hasta que caduque el pasaporte']],
  url:'https://esta.cbp.dhs.gov/',urlName:'esta.cbp.dhs.gov',
  src:[['Federal Register, aviso 2026-20185 (tasas año fiscal 2027)','https://www.federalregister.gov/documents/2026/10/01/2026-20185/certain-dhs-immigration-related-fees-required-by-hr-1-fiscal-year-2027-adjustments-for-inflation'],['Ministerio de Asuntos Exteriores de España, recomendaciones de viaje a EE. UU.','https://www.exteriores.gob.es/es/ServiciosAlCiudadano/Paginas/Detalle-recomendaciones-de-viaje.aspx?trc=Estados-Unidos']],
  guide:'esta-precio'},
 CA:{when:'a',name:'eTA',full:'eTA (Autorización Electrónica de Viaje de Canadá)',
  facts:[['7 CAD','Tasa oficial por persona'],['Hasta 5 años','Validez, o hasta que caduque el pasaporte'],['Hasta 6 meses','Estancia habitual por visita']],
  url:'https://www.canada.ca/en/immigration-refugees-citizenship/services/visit-canada/eta/apply.html',urlName:'canada.ca',
  src:[['Gobierno de Canadá, datos sobre la eTA','https://www.canada.ca/en/immigration-refugees-citizenship/services/visit-canada/eta/facts.html']],
  extra:'Para pedirla necesitas el pasaporte, una tarjeta de crédito y un correo electrónico. La mayoría de solicitudes se aprueban en minutos, aunque algunas tardan varios días si piden documentos.',
  guide:'canada-eta'},
 GB:{when:'a',name:'ETA',full:'ETA (Autorización Electrónica de Viaje del Reino Unido)',
  facts:[['20 £','Tasa oficial'],['Hasta 6 meses','Estancia permitida por visita']],
  url:'https://www.gov.uk/eta',urlName:'gov.uk/eta',
  src:[['GOV.UK, Get an electronic travel authorisation (ETA)','https://www.gov.uk/eta'],['GOV.UK, Immigration Rules, lista de nacionalidades con ETA (actualizada el 10/12/2026)','https://www.gov.uk/guidance/immigration-rules/immigration-rules-appendix-eta-national-list']],
  extra:'La ETA también sirve para Jersey, Guernsey y la Isla de Man.',
  guide:'reino-unido-eta'}
};
const PAIR={
 'ES-US':{notes:['El pasaporte debe tener chip biométrico. Los pasaportes provisionales no sirven para viajar sin visado.','Se recomienda pedir el ESTA al menos 72 horas antes del viaje.','Necesitas visado (no ESTA) para estudiar, trabajar, hacer de au pair o entrar en barco o avión privado, entre otros casos, y si has viajado a Irán, Irak, Corea del Norte, Sudán, Siria, Libia, Somalia, Yemen o Cuba en las fechas que indica el Ministerio.']},
 'ES-GB':{notes:['El DNI ya no sirve para entrar en el Reino Unido: necesitas pasaporte válido. Hay una excepción para quien tiene estatus del EU Settlement Scheme vinculado a su DNI.','Desde el 25/02/2026 no se permite embarcar sin una ETA aprobada, también para menores.'],src:[['Ministerio de Asuntos Exteriores de España, recomendaciones de viaje al Reino Unido','https://www.exteriores.gob.es/es/ServiciosAlCiudadano/Paginas/Detalle-recomendaciones-de-viaje.aspx?trc=Reino-Unido']]},
 'ES-TH':{name:'Exención de visado',full:'Entrada sin visado hasta 30 días (turismo)',
  facts:[['30 días','Estancia máxima sin visado desde el 15/09/2026'],['2 al año','Entradas por frontera terrestre con la exención'],['0 €','No hay trámite previo']],
  notes:['Hasta el 14/09/2026 la estancia sin visado era de 60 días. Quien entró antes de esa fecha conserva los 60 días.','Para estudiar, trabajar o quedarte más tiempo necesitas visado, que se pide en thaievisa.go.th.'],
  url:'https://www.tatnews.org/2026/09/thailand-introduces-new-30-day-and-15-day-visa-exemption-rules-from-15-september/',urlName:'Autoridad de Turismo de Tailandia',
  src:[['Autoridad de Turismo de Tailandia (TAT News), nuevas exenciones de 30 y 15 días desde el 15/09/2026','https://www.tatnews.org/2026/09/thailand-introduces-new-30-day-and-15-day-visa-exemption-rules-from-15-september/'],['Ministerio de Asuntos Exteriores de Tailandia, lista de países con exención de 30 días (15/09/2026)','https://image.mfa.go.th/mfa/0/zE6021nSnu/0303/%E0%B8%9C.30.pdf']],
  guide:null},
 'ES-CN':{name:'Exención de visado',full:'Entrada sin visado hasta 30 días',
  facts:[['30 días','Estancia máxima sin visado'],['31/12/2028','Fecha hasta la que se amplía la medida'],['0 €','No hay trámite previo']],
  notes:['Vale para negocios, turismo, visitas a familiares o amigos, intercambios y tránsito. Para trabajar o estudiar hace falta visado.','Necesitas un pasaporte ordinario español válido.'],
  url:'https://www.exteriores.gob.es/Consulados/pekin/es/Comunicacion/Noticias/Paginas/Articulos/China-prorroga-hasta-el-31-de-diciembre-de-2028-la-pol%C3%ADtica-de-exenci%C3%B3n-unilateral-de-visados-para-ciudadanos-espa%C3%B1oles.aspx',urlName:'Consulado General de España en Pekín',
  src:[['Consulado General de España en Pekín, aviso del 03/12/2026','https://www.exteriores.gob.es/Consulados/pekin/es/Comunicacion/Noticias/Paginas/Articulos/China-prorroga-hasta-el-31-de-diciembre-de-2028-la-pol%C3%ADtica-de-exenci%C3%B3n-unilateral-de-visados-para-ciudadanos-espa%C3%B1oles.aspx']],
  guide:'china-sin-visado'}
};
/* China: AR, CL, PE y UY están en la lista oficial de 49 países (Ministerio de Asuntos Exteriores de China, 01/12/2026) */
for(const o of ['AR','CL','PE','UY'])PAIR[o+'-CN']={rev:'22/12/2026',name:'Exención de visado',full:'Entrada sin visado hasta 30 días',
 facts:[['30 días','Estancia máxima sin visado'],['31/12/2028','Fecha hasta la que se amplía la medida'],['0 €','No hay trámite previo']],
 notes:['Vale para negocios, turismo, visitas a familiares o amigos, intercambios y tránsito. Para trabajar o estudiar hace falta visado.','Necesitas un pasaporte ordinario válido.'],
 url:'https://cs.mfa.gov.cn/zyxx/202612/t20261201_12070696.html',urlName:'Ministerio de Asuntos Exteriores de China',
 src:[['Ministerio de Asuntos Exteriores de China, prórroga de la exención de visado y lista de 49 países (01/12/2026, en chino)','https://cs.mfa.gov.cn/zyxx/202612/t20261201_12070696.html']],guide:'china-sin-visado'};
/* Estados Unidos: suspensiones (Proclamación 10998, desde el 01/01/2026) y fianza de visado B1/B2 */
const US_BAN=['Departamento de Estado de EE. UU., suspensión de la emisión de visados (Proclamación 10998)','https://travel.state.gov/en/newsroom/visas/2026/suspension-of-visa-issuance-to-foreign-nationals-to-protect-the-security-of-the-united-states.html'];
const US_BOND=['Departamento de Estado de EE. UU., países sujetos a fianza de visado (02/10/2026)','https://travel.state.gov/en/newsroom/visas/2026/countries-subject-to-visa-bonds.html'];
const US_FEES=['Departamento de Estado de EE. UU., tasas de visado','https://travel.state.gov/content/travel/en/us-visas/visa-information-resources/fees/fees-visa-services.html'];
const US_EXC='Hay excepciones, por ejemplo para residentes permanentes de EE. UU. y para quien tiene otra nacionalidad y viaja con ese otro pasaporte.';
const US_STOP=['no|Emisión suspendida|No pagues la tasa sin confirmarlo','doc|Mira las excepciones|Otra nacionalidad o residencia','web|Consulta la embajada|La medida puede cambiar'];
for(const o of ['CU','VE'])PAIR[o+'-US']={rev:'22/12/2026',name:'Visado de turista suspendido',full:'Visado B1/B2: emisión suspendida, salvo excepciones',steps:US_STOP,
 facts:[['Suspendido','Emisión de visados de turista B1/B2'],['01/01/2026','Fecha desde la que se aplica']],
 notes:['Estados Unidos ha suspendido la emisión de visados de turismo y negocios (B1/B2), de estudios e intercambio (F, M y J) y de inmigrante para esta nacionalidad.',US_EXC,'Si te aplican una excepción, el país también está en la lista de fianza: pueden pedirte un depósito de 10.000, 15.000 o 20.000 dólares.'],
 url:US_BAN[1],urlName:'travel.state.gov',src:[US_BAN,US_BOND],guide:null};
PAIR['GQ-US']={rev:'22/12/2026',name:'Visados suspendidos',full:'Emisión de visados suspendida, salvo excepciones',steps:US_STOP,
 facts:[['Suspendido','Emisión de visados de todo tipo'],['01/01/2026','Fecha desde la que se aplica']],
 notes:['Estados Unidos ha suspendido la emisión de visados de no inmigrante y de inmigrante para los ciudadanos de Guinea Ecuatorial.',US_EXC],
 url:US_BAN[1],urlName:'travel.state.gov',src:[US_BAN],guide:null};
PAIR['NI-US']={rev:'22/12/2026',name:'Visado B1/B2 con fianza',full:'Visado de visitante B1/B2, con posible fianza',
 facts:[['185 $','Tasa de solicitud, no reembolsable'],['10.000 a 20.000 $','Fianza que pueden pedirte si te aprueban el visado']],
 notes:['Desde el 02/04/2026, Nicaragua está en la lista de países sujetos a fianza para el visado B1/B2. El importe (10.000, 15.000 o 20.000 dólares) se fija en la entrevista.','Paga la fianza solo si te lo indica el funcionario consular, y solo en Pay.gov, la web oficial de pagos.'],
 url:'https://travel.state.gov/content/travel/en/us-visas/tourism-visit/visitor.html',urlName:'travel.state.gov',src:[US_FEES,US_BOND],guide:null};
const ETIAS_SRC=['Comisión Europea, Asuntos de Interior: ETIAS','https://home-affairs.ec.europa.eu/policies/schengen/smart-borders/european-travel-information-authorisation-system_en'];

const ICO={
 pas:'<rect x="5" y="3" width="14" height="18" rx="2"/><circle cx="12" cy="10" r="3"/><path d="M9 17h6"/>',
 web:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.8 3 2.8 15 0 18M12 3c-2.8 3-2.8 15 0 18"/>',
 pay:'<rect x="3" y="6" width="18" height="13" rx="2"/><path d="M3 10.5h18M7 15h4"/>',
 ok:'<circle cx="12" cy="12" r="9"/><path d="M8 12.5l3 3 5.5-6.5"/>',
 go:'<path d="M3 13l18-8-6 16-3.5-6.5z"/><path d="M11.5 14.5L21 5"/>',
 doc:'<path d="M7 3h7l4 4v14H7z"/><path d="M14 3v4h4M10 12h6M10 16h6"/>',
 cal:'<rect x="4" y="5" width="16" height="16" rx="2"/><path d="M4 10h16M9 3v4M15 3v4"/>',
 no:'<circle cx="12" cy="12" r="9"/><path d="M6 6l12 12"/>',
 phone:'<rect x="7" y="2.5" width="10" height="19" rx="2"/><path d="M11 18h2"/>',
 lock:'<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8.5 11V8a3.5 3.5 0 0 1 7-.8"/>',
 wifi:'<path d="M3 9.5c5-5 13-5 18 0M6.5 13c3-3 8-3 11 0M10 16.5c1.2-1.2 2.8-1.2 4 0"/><circle cx="12" cy="19.5" r=".6"/>',
 sim:'<path d="M7 3h7l4 4v14H7z"/><rect x="10" y="12" width="5" height="6" rx="1"/>',
 calc:'<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M8.5 7.5h7M8.5 12h1.5M14 12h1.5M8.5 16.5h1.5M14 16.5h1.5"/>',
 cmp:'<path d="M12 4v16M4 8h6M14 8h6M5 8l-2 6h6zM17 8l-2 6h6z" transform="translate(1 0)"/>',
 list:'<path d="M9 6h11M9 12h11M9 18h11"/><circle cx="4.5" cy="6" r="1"/><circle cx="4.5" cy="12" r="1"/><circle cx="4.5" cy="18" r="1"/>'
};
const ico=k=>`<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICO[k]||''}</svg>`;
const stepCards=list=>`<ol class="stepc">${list.map(x=>{const [k,t,d]=x.split('|');return `<li class="rv"><i>${ico(k)}</i><b>${esc(t)}</b><span>${esc(d)}</span></li>`}).join('')}</ol>`;
const STEPS={
 a:['pas|Pasaporte en vigor|Válido todo el viaje','web|Solo en la web oficial|Las intermediarias cobran más','pay|Paga la tasa|Guarda el justificante','ok|Espera el sí|Antes de comprar nada','go|Viaja con ese pasaporte|El mismo de la solicitud'],
 e:['web|Portal oficial|Desconfía de otras webs','doc|Pasaporte, foto y datos|Lo que pida el formulario','pay|Paga la tasa|Guarda el justificante','ok|Llévalo contigo|Impreso o en el móvil'],
 o:['web|Confirma dónde|Aeropuertos y fronteras','pay|Lleva la tasa|En la forma de pago que acepten','doc|Ten a mano|Vuelta, alojamiento y dinero'],
 v:['doc|Elige tu visado|Turismo, negocios, estudios…','web|Embajada o consulado|Y su lista de documentos','pay|Cita y tasa|Presenta la solicitud','ok|Espera el visado|Billetes, después'],
 f:['pas|Pasaporte en vigor|Algunos piden meses extra','cal|Cuenta los días|No te pases del máximo','doc|Ten a mano|Vuelta, alojamiento y dinero','web|Registro previo|Mira si hace falta'],
 n:['no|Entrada no permitida|Según los datos actuales','web|Consulta antes|Embajada y tu Ministerio de Exteriores']
};

const GUIDES=[
 {id:"cita-visa-americana",rev:"22/12/2026",t:"Cita para la visa americana: cómo agendarla, adelantarla y qué pasa si faltas",d:"Las dos citas (CAS y consulado), la cita de emergencia, la cita prioritaria de pago de 750 dólares y qué hacer si faltaste a la entrevista. Con las respuestas del sistema oficial.",r:["MX-US","CO-US","AR-US","PE-US"],
  b:`<p>La cita para la visa americana se agenda en un único sitio oficial, <a href="https://ais.usvisa-info.com/es-mx/niv" rel="noopener">ais.usvisa-info.com</a>, después de llenar el <a href="#guia-ds-160">DS-160</a> y pagar la tasa de <strong>185 dólares</strong>. Esta guía resume lo que responde ese sistema en su versión para México; el mismo sistema da las citas en Colombia y en otros países de América Latina, donde algunos detalles pueden cambiar.</p>
<div class="note"><b>En resumen</b>Nadie consigue citas antes que tú: el Departamento de Estado dice que cualquier tercero que prometa un acceso más rápido <strong>está cometiendo un fraude</strong>. Las únicas vías para adelantar son la cita de emergencia y, donde exista, la cita prioritaria de pago.</div>
<h2>Son dos citas, no una</h2><p>Primero la del <strong>CAS</strong> (huellas y foto) y después la de la <strong>Sección Consular</strong> (entrevista). La del CAS tiene que ser al menos un día antes. Los pasos completos y las direcciones están en las guías de <a href="#guia-visa-americana-mexico">México</a> y <a href="#guia-visa-americana-colombia">Colombia</a>.</p>
<h2>Cómo adelantar la cita</h2>
<details class="acc2" open><summary>Cita de emergencia (sin costo extra)</summary><p>El consulado puede adelantar la entrevista si hay una situación <strong>urgente e imprevista</strong>, como un funeral, una emergencia médica o el inicio del curso escolar. Primero reserva una cita normal; después pídela desde tu cuenta y adjunta una justificación que lo demuestre.</p></details>
<details class="acc2"><summary>Cita prioritaria de pago (750 dólares)</summary><p>Para visas de turismo o negocios (categoría B). Cada solicitante paga <strong>750 USD</strong>, aparte de la tasa de 185, para agendar una cita dentro de los siguientes <strong>10 días laborables</strong>. El sistema avisa de que solo existe en ciertos países y solo aparece si hay citas disponibles y cumples los criterios. Se pide desde tu cuenta, en «Pedir Entrevista Urgente».</p><ul><li><strong>No garantiza la visa</strong>: solo da una fecha más temprana.</li><li>No es reembolsable ni transferible.</li><li>Se agenda <strong>una sola vez</strong>: no se puede reprogramar. Si la cancelas o no te presentas, pierdes los 750 dólares.</li><li>En un grupo o familia, paga cada persona; el sistema deja separar el grupo.</li><li>No sirve para renovaciones sin entrevista.</li></ul></details>
<h2>Si faltaste a la entrevista</h2><p>Entra en tu cuenta, pulsa «Continuar» y elige el enlace «Falté a mi cita». Tienes que esperar <strong>24 horas</strong> antes de poder pedir la aprobación para reprogramarla.</p>
<h2>Errores con el DS-160 que cuestan la cita</h2><p>El número de confirmación del DS-160 que presentas el día de la entrevista tiene que ser <strong>el mismo</strong> que pusiste al agendar. Si llenaste un formulario nuevo o te equivocaste, puedes corregirlo en tu cuenta hasta <strong>3 días hábiles antes</strong> de la cita, sin cancelarla. Si no lo haces, tendrás que reprogramar y puede que pagar otra vez.</p>
<h2>Citas en grupo o en familia</h2><p>Para añadir o cambiar personas en una cita grupal ya agendada hay que <strong>cancelarla</strong>, modificar el grupo y volver a programarla. A la entrevista solo entran quienes tienen cita; los menores pueden entrar con sus padres o tutores legales.</p>
<h2>Si renovaste el pasaporte antes de la cita</h2><p>Puedes acudir a la cita con el pasaporte nuevo. Si no lo tienes a tiempo, cancela o reprograma: no se puede solicitar la visa sin un pasaporte válido.</p>
<h2>La tasa no se devuelve</h2><p>El pago de 185 dólares no es reembolsable ni se puede pasar a otra persona, tampoco si te niegan la visa. Vale <strong>365 días</strong> para agendar.</p>
<h2>Preguntas frecuentes</h2>
<details class="acc2"><summary>¿Un gestor puede conseguirme una cita antes?</summary><p>No. Según el sistema oficial, todas las empresas y personas usan el mismo servicio y a nadie se le da preferencia.</p></details>
<details class="acc2"><summary>¿La cita prioritaria de pago está disponible en mi país?</summary><p>Solo lo sabrás dentro de tu cuenta: la opción «Citas prioritarias de pago» aparece únicamente si existe en el país donde agendas, hay citas y cumples los criterios.</p></details>
<details class="acc2"><summary>Me negaron la cita de emergencia. ¿Puedo pagar la prioritaria?</summary><p>Sí, si cumples los criterios de la cita prioritaria de pago.</p></details>
<details class="acc2"><summary>¿Todos tienen que ir a la entrevista?</summary><p>En casos limitados se puede renovar sin entrevista; el sistema lo determina con tus respuestas al agendar, y el consulado puede pedir la entrevista igualmente.</p></details>`,
  s:[["Departamento de Estado de EE. UU., preguntas frecuentes del sistema de citas en México (ais.usvisa-info.com)","https://ais.usvisa-info.com/es-mx/niv/information/faqs"],["Departamento de Estado de EE. UU., cómo solicitar la visa en México","https://ais.usvisa-info.com/es-mx/niv/information/niv"],["Departamento de Estado de EE. UU., tasas de visado","https://travel.state.gov/content/travel/en/us-visas/visa-information-resources/fees/fees-visa-services.html"]]},
 {id:"eta-canada-mexico",rev:"22/12/2026",t:"eTA de Canadá para mexicanos: quién puede pedirla y cuándo toca visa",d:"Los mexicanos necesitan visa para Canadá desde 2024, salvo que cumplan tres condiciones para la eTA de 7 dólares canadienses. Compruébalo antes de comprar el vuelo.",r:["MX-CA"],
  b:`<p>Desde el <strong>29 de febrero de 2024</strong>, los ciudadanos mexicanos necesitan <strong>visa de visitante</strong> para entrar en Canadá. Hay una excepción: si cumples tres condiciones, puedes pedir la <strong>eTA</strong>, que cuesta <strong>7 dólares canadienses</strong> y se tramita por internet.</p>
<div class="note"><b>En resumen</b>eTA si <strong>vuelas</strong>, vas por poco tiempo y tienes una <strong>visa estadounidense de no inmigrante vigente</strong> o tuviste una <strong>visa canadiense de visitante en los últimos 10 años</strong>. En cualquier otro caso, visa.</div>
<h2>Las tres condiciones de la eTA</h2><p>Tienes que cumplir <strong>las tres a la vez</strong>:</p><ol><li>Viajas con pasaporte mexicano válido y llegas <strong>en avión</strong> a Canadá, o haces escala en un aeropuerto canadiense.</li><li>Vas por una estancia corta, normalmente de <strong>hasta 6 meses</strong>.</li><li>Has tenido una <strong>visa de visitante de Canadá en los últimos 10 años</strong>, o tienes ahora una <strong>visa de no inmigrante de Estados Unidos vigente</strong>.</li></ol><p>La visa de Estados Unidos tiene que estar vigente <strong>el día que pides la eTA</strong>; el Gobierno de Canadá indica que no hace falta que lo esté el día del viaje. Si la visa está en otro pasaporte, pide la eTA con el pasaporte con el que vas a viajar y explícalo en la casilla de preguntas de antecedentes, con el número del otro pasaporte.</p>
<h2>Cuándo necesitas visa de visitante</h2><ul><li>Si <strong>no cumples</strong> alguna de las tres condiciones.</li><li>Si entras por <strong>tierra o por mar</strong>: en auto desde Estados Unidos, en autobús, en tren o en barco. También en un <strong>crucero</strong>, aunque no bajes del barco.</li><li>Cada persona se evalúa por separado: tus familiares pueden necesitar visa aunque tú puedas pedir la eTA.</li></ul>
<div class="tblw"><table class="tbl"><thead><tr><th></th><th>eTA</th><th>Visa de visitante</th></tr></thead><tbody>
<tr><td>Costo oficial</td><td><strong>7 CAD</strong></td><td><strong>100 CAD</strong> más <strong>85 CAD</strong> de datos biométricos</td></tr>
<tr><td>Cómo se llega</td><td>Solo en avión</td><td>Avión, tierra o mar</td></tr>
<tr><td>Vigencia</td><td>Hasta 5 años o hasta que caduque el pasaporte</td><td>La mayoría son de entradas múltiples y valen hasta 10 años</td></tr>
</tbody></table></div>
<h2>Si tenías una eTA de antes</h2><p>Las eTA de mexicanos emitidas antes de las 23:30 (hora del Este) del 29 de febrero de 2024 quedaron <strong>canceladas</strong>, salvo las de quienes tienen un permiso de trabajo o de estudio canadiense válido. Si la tuya es de antes de esa fecha, tienes que pedir una eTA nueva, si cumples las condiciones, o una visa.</p>
<h2>Cómo pedir la eTA</h2><p>Se pide solo en la web oficial, <a href="https://www.canada.ca/en/immigration-refugees-citizenship/services/visit-canada/eta/apply.html" rel="noopener">canada.ca</a>. Necesitas el pasaporte, una tarjeta y un correo electrónico. La mayoría se aprueban en minutos, pero algunas tardan varios días si piden documentos, así que pídela antes de comprar el vuelo. Hay webs que cobran varias veces el precio: <a href="#guia-webs-oficiales">aprende a distinguir la oficial</a>.</p>
<h2>Preguntas frecuentes</h2>
<details class="acc2"><summary>Tengo visa americana de turista vigente. ¿Me sirve?</summary><p>Sí, si es una visa de no inmigrante vigente el día que pides la eTA y vas a llegar a Canadá en avión para una estancia corta.</p></details>
<details class="acc2"><summary>Voy a cruzar a Canadá en auto desde Estados Unidos. ¿Puedo usar la eTA?</summary><p>No. La eTA solo vale para llegar en avión. Por tierra o por mar necesitas visa de visitante.</p></details>
<details class="acc2"><summary>Solo hago escala en Toronto o Vancouver. ¿Necesito algo?</summary><p>Sí. Para hacer escala en un aeropuerto canadiense necesitas la eTA, si cumples las condiciones, o una visa.</p></details>
<p>Si además vas a Estados Unidos, aquí tienes la <a href="#guia-visa-americana-mexico">guía de la visa americana desde México</a>.</p>`,
  s:[["Gobierno de Canadá, cambios en la eTA y la visa de visitante para los ciudadanos mexicanos","https://www.canada.ca/en/immigration-refugees-citizenship/campaigns/eta-work-visa-mexico-es.html"],["Gobierno de Canadá, eTA para ciudadanos de algunos países que requieren visa (actualizada el 02/12/2026)","https://www.canada.ca/en/immigration-refugees-citizenship/services/visit-canada/eta/eligibility/eta-x.html"],["Gobierno de Canadá, datos sobre la eTA","https://www.canada.ca/en/immigration-refugees-citizenship/services/visit-canada/eta/facts.html"]]},
 {id:"visa-americana-mexico",rev:"22/12/2026",t:"Visa americana desde México: pasos, costo y citas",d:"Cuánto cuesta, cómo pedir la cita en el CAS y en el consulado, qué llevar y cuándo se puede renovar sin entrevista.",r:["MX-US"],
  b:`<p>Para viajar a Estados Unidos por turismo o negocios, los mexicanos necesitan la <strong>visa de visitante B1/B2</strong>. La tasa de solicitud es de <strong>185 dólares</strong> por persona, también para los niños, y no se devuelve aunque te nieguen la visa.</p>
<h2>Los pasos, en orden</h2><ol><li>Llena el formulario <strong>DS-160</strong> en <a href="https://ceac.state.gov/genniv/">ceac.state.gov</a>, la única web oficial. Guarda el número de confirmación.</li><li>Crea una cuenta en <a href="https://ais.usvisa-info.com/es-mx/niv">ais.usvisa-info.com</a>, añade tus datos y el número del DS-160.</li><li>Elige dónde quieres recoger el pasaporte.</li><li>Paga la tasa. Si pagas en efectivo, el pago tarda hasta 2 días hábiles en aparecer.</li><li>Programa dos citas: la del <strong>CAS</strong> (huellas y foto) y la de la <strong>Sección Consular</strong> (entrevista). La del CAS tiene que ser al menos un día antes.</li><li>Acude a las dos citas y sigue las instrucciones de entrega.</li></ol>
<h2>Dónde se tramita</h2><p>Hay Sección Consular en Ciudad de México, Guadalajara, Monterrey, Mérida, Tijuana, Ciudad Juárez, Hermosillo, Nogales, Nuevo Laredo y Matamoros. Desde septiembre de 2025, la cita debe pedirse en el país donde vives o del que eres ciudadano.</p>
<h2>Qué llevar</h2><ul><li>Pasaporte vigente, con al menos <strong>seis meses</strong> de validez después de la fecha en que piensas entrar.</li><li>El pasaporte con tu última visa, si ya tuviste una.</li><li>La hoja de confirmación del DS-160 y la de la cita, impresas.</li><li>Una foto a color de 5 x 5 cm, de los últimos seis meses.</li></ul><p>Para turismo no hace falta carta de invitación. Aun así, el funcionario puede pedirte pruebas de tu viaje, de tus lazos en México o de cómo lo pagarás.</p>
<h2>El pago dura un año</h2><p>La tasa pagada vale <strong>365 días</strong>, solo para una solicitud y solo en México. Si cambias la cita dentro del país, no pagas otra vez.</p>
<h2>Si necesitas viajar pronto</h2><p>Primero reserva una cita normal en la primera fecha libre. Después, desde tu cuenta, pide la <strong>cita urgente</strong> e indica la fecha y el motivo del viaje. Todas las opciones, en la <a href="#guia-cita-visa-americana">guía de la cita para la visa americana</a>.</p><h2>Renovar sin entrevista</h2><p>Algunos solicitantes pueden renovar sin entrevista en persona. En general, el Departamento de Estado lo permite si renuevas una visa B1/B2 que está vigente o caducó en los últimos <strong>12 meses</strong>, tenías al menos <strong>18 años</strong> cuando te la dieron, te tomaron las diez huellas entonces, la visa no se perdió ni fue revocada y no te han negado una visa después. El propio sistema de citas te dice si calificas, y el consulado puede pedirte entrevista igualmente.</p><h2>Si te la niegan</h2><p>El funcionario te entrega una carta con el motivo. Si es la sección <strong>214(b)</strong>, para volver a intentarlo hay que hacer una solicitud nueva, pagar otra vez la tasa y explicar qué ha cambiado en tu situación.</p>
<h2>Otra tasa que conviene vigilar</h2><p>Una ley de EE. UU. de 2025 prevé una tasa adicional llamada «visa integrity fee». A 22/12/2026, la página oficial de tasas del Departamento de Estado no la incluye, pero la Universidad de Boston avisa a sus estudiantes de que <a href="https://www.bu.edu/isso/2026/05/19/visa-integrity-fee/" rel="noopener">algunos consulados ya la cobran</a>: <strong>250 dólares</strong>, al aprobarte la visa. Cuenta con ella en tu presupuesto y confírmala en la web de la embajada.</p><p>No compres boletos no reembolsables hasta tener la visa en el pasaporte.</p>`,
  s:[["Departamento de Estado de EE. UU., cómo solicitar la visa en México (ais.usvisa-info.com)", "https://ais.usvisa-info.com/es-mx/niv/information/niv"], ["Pagos de la visa en México", "https://ais.usvisa-info.com/es-mx/niv/information/fee"], ["Información del CAS en México", "https://ais.usvisa-info.com/es-mx/niv/information/asc"], ["Documentación requerida en México", "https://ais.usvisa-info.com/es-mx/niv/information/required_docs"], ["Departamento de Estado de EE. UU., visa de visitante", "https://travel.state.gov/content/travel/en/us-visas/tourism-visit/visitor.html"], ["Departamento de Estado de EE. UU., tasas de visado", "https://travel.state.gov/content/travel/en/us-visas/visa-information-resources/fees/fees-visa-services.html"]]},
 {id:"visa-americana-colombia",rev:"22/12/2026",t:"Visa americana desde Colombia: pasos, costo y cita en Bogotá",d:"Cuánto cuesta, cómo pagar, la cita en el CAS de Bogotá y qué documentos llevar a la entrevista.",r:["CO-US"],
  b:`<p>Los colombianos necesitan la <strong>visa de visitante B1/B2</strong> para viajar a Estados Unidos por turismo o negocios. La tasa es de <strong>185 dólares</strong> por persona, niños incluidos, y no es reembolsable.</p>
<h2>Los pasos, en orden</h2><ol><li>Llena el formulario <strong>DS-160</strong> en <a href="https://ceac.state.gov/genniv/">ceac.state.gov</a>. Guarda el número de confirmación.</li><li>Crea una cuenta en <a href="https://ais.usvisa-info.com/es-co/niv">ais.usvisa-info.com</a> y registra el DS-160.</li><li>Paga la tasa: en efectivo (tarda hasta 3 días hábiles en registrarse), con tarjeta de crédito o por ePayco.</li><li>Programa la cita del <strong>CAS</strong> (huellas y foto) al menos un día antes de la entrevista en la Embajada.</li><li>Acude a las dos citas.</li></ol>
<h2>El CAS de Bogotá</h2><p>Está en la <strong>Calle 26 # 92-32, Connecta, Gold 4</strong>, primer piso, lado occidental. Abre de lunes a viernes de 7:00 a 18:00 y los sábados de 8:00 a 13:00. Lleva el pasaporte vigente, la confirmación del DS-160 y la hoja de la cita impresa.</p>
<h2>Qué llevar a la entrevista</h2><ul><li>Pasaporte con al menos <strong>seis meses</strong> de validez después de tu llegada prevista.</li><li>El pasaporte con tu última visa, si la tuviste.</li><li>Confirmación del DS-160 y de la cita.</li><li>Pruebas de tu viaje y de tus lazos en Colombia, por si las piden.</li></ul>
<h2>El pago dura un año</h2><p>Vale <strong>365 días</strong> para una sola solicitud en Colombia. Puedes cambiar la cita sin pagar de nuevo.</p>
<h2>Si necesitas viajar pronto</h2><p>Reserva una cita normal y, después, pide la <strong>cita urgente</strong> desde tu cuenta con la fecha y el motivo del viaje. Todas las opciones, en la <a href="#guia-cita-visa-americana">guía de la cita para la visa americana</a>.</p><h2>Renovar sin entrevista</h2><p>Algunos solicitantes pueden renovar sin entrevista en persona. En general, el Departamento de Estado lo permite si renuevas una visa B1/B2 que está vigente o caducó en los últimos <strong>12 meses</strong>, tenías al menos <strong>18 años</strong> cuando te la dieron, te tomaron las diez huellas entonces, la visa no se perdió ni fue revocada y no te han negado una visa después. El propio sistema de citas te dice si calificas, y el consulado puede pedirte entrevista igualmente.</p><h2>Si te la niegan</h2><p>El funcionario te entrega una carta con el motivo. Si es la sección <strong>214(b)</strong>, para volver a intentarlo hay que hacer una solicitud nueva, pagar otra vez la tasa y explicar qué ha cambiado en tu situación.</p>
<h2>Otra tasa que conviene vigilar</h2><p>Una ley de EE. UU. de 2025 prevé una tasa adicional llamada «visa integrity fee». A 22/12/2026, la página oficial de tasas del Departamento de Estado no la incluye, pero la Universidad de Boston avisa a sus estudiantes de que <a href="https://www.bu.edu/isso/2026/05/19/visa-integrity-fee/" rel="noopener">algunos consulados ya la cobran</a>: <strong>250 dólares</strong>, al aprobarte la visa. Cuenta con ella en tu presupuesto y confírmala en la web de la embajada.</p>`,
  s:[["Departamento de Estado de EE. UU., cómo solicitar la visa en Colombia (ais.usvisa-info.com)", "https://ais.usvisa-info.com/es-co/niv/information/niv"], ["Aranceles de visa en Colombia", "https://ais.usvisa-info.com/es-co/niv/information/fee"], ["Información del CAS en Colombia", "https://ais.usvisa-info.com/es-co/niv/information/asc"], ["Departamento de Estado de EE. UU., visa de visitante", "https://travel.state.gov/content/travel/en/us-visas/tourism-visit/visitor.html"], ["Departamento de Estado de EE. UU., tasas de visado", "https://travel.state.gov/content/travel/en/us-visas/visa-information-resources/fees/fees-visa-services.html"]]},
 {id:"ds-160",t:"Formulario DS-160 paso a paso: cómo llenarlo sin perder lo hecho",d:"Dónde se llena, cómo guardar el avance, qué foto subir y qué hacer cuando lo envías.",r:["MX-US", "CO-US", "AR-US", "PE-US"],
  b:`<p>El <strong>DS-160</strong> es el formulario de solicitud de visa de no inmigrante de Estados Unidos. Es obligatorio para la visa de turista B1/B2 y se llena antes de pedir cualquier cita. <strong>Es gratis</strong>: la tasa de 185 dólares se paga después, en la web de citas.</p>
<h2>Dónde se llena</h2><p>Solo en <a href="https://ceac.state.gov/genniv/">ceac.state.gov</a>, la web del Departamento de Estado. Cada persona necesita su propio DS-160, también los niños.</p>
<h2>Cómo no perder lo que llevas</h2><ul><li>Apunta el <strong>Application ID</strong> que aparece arriba a la derecha. Sin él no puedes volver a abrir la solicitud.</li><li>Guarda a menudo. La sesión se cierra tras <strong>20 minutos</strong> sin actividad y pierdes lo que no hayas guardado.</li></ul>
<h2>La foto</h2><p>Se sube durante el formulario y debe cumplir los requisitos del Departamento de Estado: a color, reciente y de 5 x 5 cm en papel si tienes que llevarla. Si la subida falla, lleva una foto impresa a la cita.</p>
<h2>Después de enviarlo</h2><ol><li>Imprime o guarda la <strong>página de confirmación</strong>.</li><li>Entra en la web de citas de tu país (<a href="https://ais.usvisa-info.com/">ais.usvisa-info.com</a> en México y Colombia), registra el número de confirmación y paga la tasa.</li><li>Lleva la confirmación a la cita del CAS y a la entrevista.</li></ol>
<h2>Errores que más retrasan</h2><ul><li>Llenarlo en una web que no es ceac.state.gov y pagar por ello.</li><li>Perder el Application ID y tener que empezar de cero.</li><li>Pasaporte con menos de seis meses de validez tras la fecha de entrada.</li></ul>`,
  s:[["Formulario DS-160 (ceac.state.gov)", "https://ceac.state.gov/genniv/"], ["Departamento de Estado de EE. UU., visa de visitante", "https://travel.state.gov/content/travel/en/us-visas/tourism-visit/visitor.html"], ["Departamento de Estado de EE. UU., cómo solicitar la visa en México (ais.usvisa-info.com)", "https://ais.usvisa-info.com/es-mx/niv/information/niv"]]},
 {id:'esta-precio',t:'El ESTA cuesta ahora 40,62 dólares: qué cambia y dónde pedirlo',d:'EE. UU. ajustó la tasa el 16 de octubre de 2026. Te contamos cuánto cuesta, cuánto dura y cómo evitar pagar de más.',r:['ES-US','CL-US'],
  b:`<p>Desde el <strong>16 de octubre de 2026</strong>, la autorización ESTA para viajar a Estados Unidos sin visado cuesta <strong>40,62 dólares</strong>. Antes costaba 40,27. El cambio es un ajuste anual por inflación que publicó el Departamento de Seguridad Nacional en el Federal Register.</p>
<h2>Quién necesita el ESTA</h2><p>Los ciudadanos de países del Programa de Exención de Visados que viajan por turismo o negocios. Entre los países hispanohablantes, según los datos que usamos, es el caso de España y Chile. El resto necesita visado.</p>
<h2>Cuánto dura y cuánto puedes quedarte</h2><p>El ESTA vale <strong>dos años</strong>, o hasta que caduque el pasaporte si es antes. Cada estancia puede durar hasta <strong>90 días</strong>. Se recomienda pedirlo al menos 72 horas antes del viaje.</p>
<h2>Dónde pedirlo sin pagar de más</h2><p>La única web oficial es <a href="https://esta.cbp.dhs.gov/">esta.cbp.dhs.gov</a>. Muchas webs con nombres parecidos cobran el ESTA a varias veces su precio. Si te piden más de 40,62 dólares, no estás en la web oficial.</p>`,
  s:[PROG.US.src[0],PROG.US.src[1]]},
 {id:'etias',t:'ETIAS: todavía no se puede pedir y costará 20 euros',d:'La autorización para entrar en Europa sin visado aún no funciona. Esto es lo que sí es oficial.',r:['MX-ES','AR-ES','CO-FR'],
  b:`<p>El ETIAS es la autorización de viaje que tendrán que pedir quienes entran sin visado en 30 países europeos. A día de hoy <strong>no está en funcionamiento</strong> y no se aceptan solicitudes.</p>
<h2>Cuánto costará</h2><p>La Comisión Europea ha fijado la tasa en <strong>20 euros</strong>, en lugar de los 7 previstos al principio. Se aplicará cuando el sistema empiece a funcionar.</p>
<h2>Cuándo empieza</h2><p>No hay fecha oficial. La Unión Europea ha dicho que la anunciará varios meses antes del lanzamiento. Desconfía de cualquier web que hoy te cobre por un ETIAS.</p>
<h2>A quién afecta</h2><p>A los viajeros de países exentos de visado, como México, Argentina, Colombia, Chile o Perú, entre otros. Los ciudadanos de la UE, como los españoles, no lo necesitan para moverse por Europa.</p>`,
  s:[ETIAS_SRC]},
 {id:'china-sin-visado',rev:'22/12/2026',t:'China amplía hasta 2028 la entrada sin visado para españoles',d:'Hasta 30 días sin visado para turismo, negocios y visitas. También para argentinos, chilenos, peruanos y uruguayos.',r:['ES-CN','AR-CN','CL-CN','PE-CN','UY-CN'],
  b:`<p>China ha prorrogado hasta el <strong>31 de diciembre de 2028</strong> la exención unilateral de visado para los ciudadanos españoles. Lo anunció el 1 de diciembre de 2026 y lo recoge el Consulado General de España en Pekín.</p>
<h2>También para Argentina, Chile, Perú y Uruguay</h2><p>La lista oficial tiene <strong>49 países</strong>. Entre los hispanohablantes están <strong>España, Argentina, Chile, Perú y Uruguay</strong>, con las mismas condiciones y la misma fecha límite.</p>
<h2>Qué permite</h2><p>Entrar y quedarte hasta <strong>30 días</strong> por negocios, turismo, visitas a familiares o amigos, intercambios o tránsito. Necesitas un pasaporte ordinario válido.</p>
<h2>Qué no cubre</h2><p>Trabajar, estudiar a largo plazo u otras actividades fuera de esos motivos. Para eso hay que pedir visado en el consulado o centro de visados.</p>`,
  s:[...PAIR['ES-CN'].src,...PAIR['AR-CN'].src]},
 {id:'reino-unido-eta',t:'Reino Unido: sin ETA no se embarca y el DNI ya no sirve',d:'Desde febrero de 2026 la ETA es obligatoria para embarcar. Cuesta 20 libras.',r:['ES-GB','MX-GB','AR-GB'],
  b:`<p>Para viajar al Reino Unido por turismo, negocios o visitas de menos de seis meses, los españoles y muchos latinoamericanos necesitan una <strong>ETA</strong>. Cuesta <strong>20 libras</strong> y se pide en <a href="https://www.gov.uk/eta">gov.uk/eta</a>.</p>
<h2>Sin ETA no se embarca</h2><p>Desde el <strong>25 de febrero de 2026</strong> las compañías no dejan embarcar sin una ETA aprobada. También la necesitan los menores.</p>
<h2>Pasaporte, no DNI</h2><p>Los españoles ya no pueden entrar con DNI. Hace falta pasaporte válido, salvo quien tiene estatus del EU Settlement Scheme vinculado al DNI.</p>`,
  s:[PROG.GB.src[0],PAIR['ES-GB'].src[0]]},
 {id:'canada-eta',t:'eTA de Canadá: 7 dólares canadienses y hasta cinco años',d:'Cómo funciona la autorización para volar a Canadá sin visado.',r:['ES-CA','CL-CA','MX-CA','AR-CA','CR-CA','PA-CA','UY-CA'],
  b:`<p>Si viajas en avión a Canadá y eres de un país exento de visado, necesitas una <strong>eTA</strong>. Cuesta <strong>7 dólares canadienses</strong> por persona y vale <strong>hasta cinco años</strong>, o hasta que caduque el pasaporte.</p>
<h2>Qué necesitas</h2><p>Pasaporte, tarjeta de crédito y correo electrónico. Cada solicitud es para una sola persona.</p>
<h2>Cuánto tarda</h2><p>La mayoría se aprueban en minutos. Algunas tardan varios días si piden documentos, así que mejor pedirla antes de comprar el vuelo.</p>`,
  s:PROG.CA.src},
 {id:'webs-oficiales',t:'Cómo distinguir la web oficial de un intermediario',d:'Cinco comprobaciones rápidas antes de pagar cualquier autorización de viaje.',r:['ES-US','ES-GB','ES-CA'],
  b:`<p>El Gobierno de Estados Unidos y la Comisión Europea avisan de webs que cobran de más por trámites que se piden directamente. Estas comprobaciones te ayudan a no caer.</p>
<h2>1. Mira el dominio</h2><p>Las webs oficiales usan dominios del gobierno: <strong>.gov</strong> en EE. UU., <strong>canada.ca</strong>, <strong>gov.uk</strong>, <strong>europa.eu</strong>. Un nombre con «esta», «visa» o «etias» no la hace oficial.</p>
<h2>2. Compara el precio</h2><p>En cada ficha de Victyc tienes la tasa oficial verificada. Si te piden más, estás pagando un servicio extra.</p>
<h2>3. Busca quién está detrás</h2><p>Un intermediario legal debe decir que no es oficial y quién es la empresa. Si no lo dice, no sigas.</p>
<h2>4. Desconfía de las prisas</h2><p>Mensajes como «últimas plazas» o «tramitación urgente» no tienen sentido en un trámite oficial online.</p>
<h2>5. Usar un gestor puede tener sentido</h2><p>Para visados consulares complejos, un servicio de tramitación puede ahorrarte tiempo. Que sea una elección, no un engaño.</p>`,
  s:[]}
];

/* Ampliación de datos verificados (20/12/2026) */
const EXEMPT_SCH=new Set('AR CL CO CR SV GT HN MX NI PA PY PE UY VE'.split(' '));
const VISA_SCH=new Set('BO CU DO EC GQ'.split(' '));
const REG_SRC=['Reglamento (UE) 2018/1806, anexos I y II (Ministerio de Asuntos Exteriores de España)','https://www.exteriores.gob.es/Consulados/londres/en/Information-consular-services/Documents/Reglamento%202018-1806%20_%20anexos.pdf'];
const PROGV={
 US:{name:'Visado B1/B2',full:'Visado de visitante B1/B2 (turismo y negocios)',facts:[['185 $','Tasa de solicitud, no reembolsable']],
  url:'https://travel.state.gov/content/travel/en/us-visas/tourism-visit/visitor.html',urlName:'travel.state.gov',
  src:[['Departamento de Estado de EE. UU., tasas de visado','https://travel.state.gov/content/travel/en/us-visas/visa-information-resources/fees/fees-visa-services.html']],guide:null},
 CA:{name:'Visado de visitante',full:'Visado de visitante de Canadá (TRV)',facts:[['100 CAD','Tasa por persona'],['85 CAD','Datos biométricos por persona'],['500 CAD','Tasa por familia de 5 o más']],
  url:'https://www.canada.ca/en/immigration-refugees-citizenship/services/visit-canada/visitor-visa.html',urlName:'canada.ca',
  src:[['IRCC, tabla de tasas del visado de visitante','https://ircc.canada.ca/english/information/fees/result.asp?lob=trv']],guide:null},
 GB:{name:'Visado de visitante',full:'Visado de visitante estándar del Reino Unido (Standard Visitor)',facts:[['135 £','Tasa para una estancia de hasta 6 meses'],['6 meses','Estancia máxima habitual']],
  url:'https://www.gov.uk/standard-visitor',urlName:'gov.uk',
  src:[['GOV.UK, Standard Visitor visa','https://www.gov.uk/standard-visitor'],['GOV.UK, Immigration Rules, lista de nacionalidades que necesitan visado (actualizada el 10/12/2026)','https://www.gov.uk/guidance/immigration-rules/immigration-rules-appendix-visitor-visa-national-list']],guide:null}
};
const SCHX={name:'Exención de visado Schengen',full:'Sin visado: hasta 90 días en 180 (espacio Schengen)',facts:[['90 días','Máximo en cualquier periodo de 180 días'],['0 €','Sin trámite previo hoy']],
 url:'https://home-affairs.ec.europa.eu/policies/schengen/schengen-visas/short-stay-calculator_en',urlName:'Comisión Europea · calculadora oficial',
 src:[REG_SRC,['Comisión Europea, calculadora de estancias cortas','https://home-affairs.ec.europa.eu/policies/schengen/schengen-visas/short-stay-calculator_en']],guide:'etias'};
/* Chipre: misma lista de países exentos, pero sus días no cuentan en Schengen mientras no ingrese */
const CYX={rev:'22/12/2026',name:'Exención de visado',full:'Sin visado: hasta 90 días en 180 (Chipre)',facts:[['90 días','Máximo en cualquier periodo de 180 días'],['0 €','Sin trámite previo hoy']],
 url:'https://europa.eu/youreurope/citizens/travel/entry-exit/non-eu-nationals/index_es.htm',urlName:'Tu Europa',
 extra:'Chipre es de la UE pero todavía no forma parte del espacio Schengen: los días que pasas en Chipre se cuentan aparte de los de Schengen.',
 src:[REG_SRC,['Tu Europa, documentos de viaje para ciudadanos de fuera de la UE','https://europa.eu/youreurope/citizens/travel/entry-exit/non-eu-nationals/index_es.htm']],guide:'etias'};
const SCHV={name:'Visado Schengen',full:'Visado Schengen de corta duración (tipo C)',facts:[['90 €','Tasa para adultos desde el 11/06/2024'],['45 €','Niños de 6 a 11 años'],['90 días','Estancia máxima en 180 días']],
 url:'https://home-affairs.ec.europa.eu/policies/schengen/schengen-visas_en',urlName:'Comisión Europea · visados Schengen',
 src:[REG_SRC,['Comisión Europea, subida de la tasa del visado Schengen (13/06/2024)','https://home-affairs.ec.europa.eu/news/schengen-visa-fee-increased-11-june-2024-2024-06-13_en']],guide:null};
/* Australia (immi.homeaffairs.gov.au, consultado el 20/12/2026) */
const AUSRC=[['Departamento del Interior de Australia, eVisitor (subclase 651)','https://immi.homeaffairs.gov.au/visas/getting-a-visa/visa-listing/evisitor-651'],['Departamento del Interior de Australia, Visitor visa (subclase 600), turismo','https://immi.homeaffairs.gov.au/visas/getting-a-visa/visa-listing/visitor-600/tourist-stream-overseas']];
PROG.AU={when:'a',name:'eVisitor',full:'eVisitor (subclase 651), autorización electrónica gratuita',facts:[['Gratis','Sin tasa de solicitud'],['3 meses','Estancia máxima por entrada'],['12 meses','Puedes entrar las veces que quieras en ese periodo']],
 url:'https://immi.homeaffairs.gov.au/visas/getting-a-visa/visa-listing/evisitor-651',urlName:'immi.homeaffairs.gov.au',src:AUSRC,guide:null};
const PROGE={AU:{name:'Visitor visa (subclase 600)',full:'Visado de visitante de Australia (subclase 600), turismo, se pide en línea',facts:[['Desde 250 AUD','Tasa de solicitud'],['3, 6 o 12 meses','Estancia que pueden concederte']],
 url:'https://immi.homeaffairs.gov.au/visas/getting-a-visa/visa-listing/visitor-600/tourist-stream-overseas',urlName:'immi.homeaffairs.gov.au',src:AUSRC,guide:null}};
/* Japón: exención de visado (Ministerio de Asuntos Exteriores de Japón, lista del 01/09/2025) */
const JPSRC=[['Ministerio de Asuntos Exteriores de Japón, exención de visado','https://www.mofa.go.jp/j_info/visit/visa/short/novisa.html']];
const JPX_SET=new Set('AR CL CR DO SV GT HN MX UY ES PY PE PA'.split(' '));
const JPNOTE={PY:'Necesitas un pasaporte electrónico (con chip, norma OACI). Con pasaporte sin chip, hace falta visado.',PE:'Necesitas un pasaporte electrónico (con chip, norma OACI). Con pasaporte sin chip, hace falta visado.',PA:'Necesitas un pasaporte electrónico (con chip, norma OACI). Con pasaporte sin chip, hace falta visado.',
 UY:'Japón no acepta los pasaportes uruguayos emitidos desde el 16/04/2025 sin el campo «lugar de nacimiento»; con ellos hace falta visado.',MX:'Si quieres quedarte más de 90 días, debes pedir una prórroga al Ministerio de Justicia de Japón antes de que termine la estancia.'};
const jpx=o=>({name:'Exención de visado',full:'Sin visado: hasta 90 días en Japón',facts:[['90 días','Estancia máxima por turismo o negocios'],['0 ¥','Sin trámite previo']],
 url:'https://www.mofa.go.jp/j_info/visit/visa/short/novisa.html',urlName:'mofa.go.jp',src:JPSRC,guide:null,extra:JPNOTE[o]||null});
/* Canadá: eTA para algunos países que necesitan visado, solo en avión (canada.ca, eta-x, actualizado el 02/12/2026) */
const CAX_SET=new Set('AR CR MX PA UY'.split(' '));
const CAX={name:'Visado o eTA',full:'Visado de visitante, o eTA si vuelas y cumples los requisitos',
 facts:[['7 CAD','eTA, si tienes visado de EE. UU. vigente o tuviste visado de Canadá en los últimos 10 años'],['100 CAD','Visado de visitante, si no cumples esos requisitos'],['85 CAD','Datos biométricos, solo con el visado']],
 url:'https://www.canada.ca/en/immigration-refugees-citizenship/services/visit-canada/eta/eligibility/eta-x.html',urlName:'canada.ca',
 src:[['IRCC, eTA para ciudadanos de algunos países que necesitan visado (actualizado el 02/12/2026)','https://www.canada.ca/en/immigration-refugees-citizenship/services/visit-canada/eta/eligibility/eta-x.html'],['IRCC, tabla de tasas del visado de visitante','https://ircc.canada.ca/english/information/fees/result.asp?lob=trv']],guide:'canada-eta',
 extra:'Puedes pedir la eTA (7 CAD, online) en vez del visado si llegas en avión, la estancia es corta (normalmente hasta 6 meses) y tienes un visado de no inmigrante de EE. UU. vigente el día que la pides o has tenido un visado de visitante de Canadá en los últimos 10 años. Si llegas por tierra o en barco, incluido un crucero, necesitas el visado. Si ya tienes un visado de Canadá vigente, viaja con él hasta que caduque.'};
function getProg(o,d,s,code){
 if(PROG[d]&&PROG[d].when===s[1]&&!/^\d+$/.test(code))return PROG[d];
 if(d==='CA'&&CAX_SET.has(o)&&s[1]==='v')return CAX;
 if(PROGV[d]&&s[1]==='v')return PROGV[d];
 if(PROGE[d]&&s[1]==='e')return PROGE[d];
 if(d==='JP'&&JPX_SET.has(o)&&s[1]==='f'&&s[2]===90)return jpx(o);
 if(d==='CY'&&EXEMPT_SCH.has(o)&&s[1]==='f')return CYX;
 if(SCH.has(d)&&EXEMPT_SCH.has(o)&&s[1]==='f')return SCHX;
 if(SCH.has(d)&&VISA_SCH.has(o)&&s[1]==='v')return SCHV;
 return null}
const isVer=(o,d)=>{const c=REQ[o][d];return !!(getProg(o,d,st(c),c)||(PAIR[o+'-'+d]&&PAIR[o+'-'+d].facts))};

const G=Object.fromEntries(GUIDES.map(g=>[g.id,g]));

let origin='ES';try{const o=localStorage.getItem('vc-origin');if(o&&REQ[o])origin=o}catch(e){}
const setOrigin=o=>{origin=o;try{localStorage.setItem('vc-origin',o)}catch(e){}};

