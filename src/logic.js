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
const ETIAS_PREV=['Comisión Europea, COM(2026) 682, nota 25: previsión de inicio del ETIAS (01/12/2026, en inglés)','https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX%3A52026DC0682'];
const ETIAS_SRC=['Comisión Europea, Asuntos de Interior: ETIAS','https://home-affairs.ec.europa.eu/policies/schengen/smart-borders/european-travel-information-authorisation-system_en'];

/* Rutas verificadas el 22/12/2026.
   España: recomendaciones de viaje del Ministerio de Asuntos Exteriores. Clave: [código, nombre, título, datos, notas, slug, fecha de la página] */
const EXT='https://www.exteriores.gob.es/es/ServiciosAlCiudadano/Paginas/Detalle-recomendaciones-de-viaje.aspx?trc=';
const PP6=['6 meses','Validez mínima del pasaporte'];
const FREE=['0 €','Sin visado previo'];
const ESR={
 MX:['180','Entrada sin visado','Sin visado: hasta 180 días',[['Hasta 180 días','Los fija el agente a la entrada'],FREE],['Mira cuántos días te conceden: pueden ser menos de 180.','Lleva pruebas del motivo del viaje, reserva de alojamiento y billete de vuelta: ha habido españoles inadmitidos por no acreditarlo.'],'M%C3%A9xico','18/11/2026'],
 EG:['o','Visado a la llegada','Visado a la llegada o electrónico, 30 días',[['36 $','Tasa: 30 de visado y 6 de gestión'],['30 días','Una sola entrada'],PP6],['También puedes pedirlo por internet antes de viajar.','Si entras directamente por el Sinaí y no sales de allí, no necesitas visado para menos de 15 días, pero pagas una tasa de 30 $.'],'Egipto','19/10/2026'],
 ID:['o','Visado a la llegada','Visado a la llegada (VoA) o electrónico (e-VoA)',[['500.000 IDR','Tasa del visado'],['30 días','Prorrogables otros 30'],PP6],['El pasaporte debe valer 6 meses desde la salida de Indonesia y tener una página en blanco por entrada.','El e-VoA se pide en evisa.imigrasi.go.id.','No admiten pasaportes provisionales sin visado previo.'],'Indonesia','27/05/2026'],
 VN:['45','Exención de visado','Sin visado: hasta 45 días',[['45 días','Estancia máxima sin visado'],['14/03/2028','Fecha hasta la que vale la exención'],PP6],['Para quedarte entre 45 y 90 días puedes pedir el visado electrónico.'],'Vietnam','09/07/2025'],
 IN:['e','e-Tourist Visa','Visado electrónico de turismo (e-Tourist Visa)',[['30 días','Desde la llegada, sin prórroga'],['2','Entradas permitidas'],PP6],['Pídelo antes de volar: sin visado te devuelven al origen.','El pasaporte necesita 2 páginas en blanco.'],'India','04/09/2026'],
 LK:['a','ETA gratuita','ETA de Sri Lanka, gratuita para españoles',[['Gratis','Tasa de la ETA desde el 25/05/2026'],['30 días','Estancia máxima, doble entrada'],PP6],['Es obligatoria: pídela antes de viajar.','El pasaporte necesita 2 páginas en blanco.'],'Sri%20Lanka','18/06/2026'],
 JO:['o','Visado a la llegada','Visado a la llegada o en línea',[['40 JOD','Tasa del visado de una entrada'],['70 a 80 JOD','Jordan Pass, con Petra incluida'],['30 días','Duración habitual']],['El Jordan Pass sirve como visado si pasas al menos 3 noches en Jordania.','Si te quedas más de 14 días con el visado normal, debes registrarte en una comisaría.','Pasaporte con 6 meses de validez.'],'Jordania','11/12/2026'],
 AE:['90','Exención de visado','Sin visado: hasta 90 días en 180',[['90 días','Máximo en un periodo de 180 días'],FREE,PP6],[],'Emiratos%20%C3%81rabes%20Unidos','09/12/2026'],
 KR:['90','Exención de visado','Sin visado ni K-ETA: hasta 90 días',[['90 días','Estancia máxima'],['31/12/2027','Fecha hasta la que no piden K-ETA'],PP6],['Rellena la tarjeta de llegada electrónica (e-Arrival Card) en los 3 días antes de llegar.'],'Corea','14/12/2026'],
 BR:['90','Entrada sin visado','Sin visado: menos de 90 días',[['90 días','Estancia por turismo o negocios'],FREE,PP6],['El DNI no sirve.','Pueden pedirte billete de vuelta, reserva de alojamiento y tarjeta de crédito con su última factura.'],'Brasil','17/12/2026'],
 CU:['e','e-Visa de turismo','Visado electrónico de turismo (e-Visa)',[['90 días','Estancia máxima, prorrogable una vez'],['1','Entrada permitida'],PP6],['Se pide en evisacuba.cu.','También necesitas el código QR del formulario D’Viajeros, seguro médico y billete de ida y vuelta.'],'Cuba','16/10/2026'],
 DO:['30','Entrada sin visado','Sin visado: hasta 30 días',[['30 días','Estancia máxima como turista'],FREE,PP6],['Si te quedas más tiempo sin visado, pagas una tasa a la salida que puede superar los 1.400 €.'],'Rep%C3%BAblica%20Dominicana','21/05/2026'],
 MA:['90','Entrada sin visado','Sin visado: hasta 90 días',[['90 días','Máximo en cada periodo de 6 meses'],FREE,PP6],['El DNI español no permite entrar en Marruecos.'],'Marruecos','03/12/2026'],
 TR:['90','Exención de visado','Sin visado: hasta 90 días en 180',[['90 días','Máximo en un periodo de 180 días'],FREE,['6 meses','Validez mínima del pasaporte o DNI']],['Puedes entrar con DNI por algunos aeropuertos y pasos, pero el Ministerio recomienda el pasaporte.'],'Turqu%C3%ADa','17/04/2026'],
 KE:['a','eTA de Kenia','Autorización electrónica de viaje (eTA)',[['3 días','Hábiles, tiempo mínimo de tramitación'],['3 meses','Antelación máxima para pedirla'],PP6],['Desde el 05/10/2026 es obligatorio un seguro médico de viaje contratado por la vía oficial de Kenia. No aceptan pólizas extranjeras.','La necesitan todos los viajeros, también los menores.','Hay webs fraudulentas: usa solo la oficial.'],'Kenia','14/10/2026'],
 TZ:['o','Visado de turismo','Visado de turismo, en línea o a la llegada',[['50 $','Tasa del visado de turismo'],['90 días','Validez máxima']],['Los menores también necesitan visado.','Para ir a Zanzíbar lleva el pasaporte: hay control de inmigración.'],'Tanzania','20/10/2026'],
 TN:['90','Entrada sin visado','Sin visado: menos de 90 días',[['90 días','Estancia máxima'],FREE,['3 meses','Validez del pasaporte tras la salida']],['El DNI no sirve.'],'T%C3%BAnez','22/04/2026'],
 NZ:['a','NZeTA','Autorización electrónica de Nueva Zelanda (NZeTA)',[['3 meses','Estancia máxima por visita'],['2 años','Validez de la NZeTA']],['También tienes que rellenar la declaración de viajero y llevar billete de salida.','Pueden pedirte pruebas de fondos: 1.000 NZD al mes, o 400 NZD si ya tienes alojamiento.'],'Nueva%20Zelanda','17/03/2026'],
 MV:['o','Visado gratuito a la llegada','Visado de turista gratuito a la llegada',[['Gratis','Visado a la llegada'],['30 días','Estancia inicial'],PP6],['Rellena la Traveller Declaration en las 96 horas antes del viaje.','Lleva billete de salida y reserva de hotel o prueba de fondos.'],'Maldivas','18/06/2026'],
 SG:['90','Entrada sin visado','Sin visado: menos de 90 días',[['90 días','Límite de la estancia'],['Gratis','SG Arrival Card'],PP6],['Rellena la SG Arrival Card en los 3 días antes de llegar.'],'Singapur','25/11/2026'],
 MY:['90','Exención de visado','Sin visado: hasta 3 meses',[['3 meses','Estancia máxima'],FREE,PP6],['Rellena la Malaysia Digital Arrival Card (MDAC) en los 3 días antes de llegar.','Comprueba los días que te conceden a la entrada.'],'Malasia','21/04/2026'],
 PH:['30','Entrada sin visado','Sin visado: hasta 30 días',[['30 días','Prorrogables en Inmigración'],FREE,PP6],['Lleva impreso el billete de salida de Filipinas.'],'Filipinas','24/09/2025'],
 KH:['o','Visado a la llegada','Visado electrónico o a la llegada',[['1 mes','Validez, prorrogable una vez'],PP6],['El Ministerio recomienda pedir la e-Visa antes, en evisa.gov.kh.','Si lo pides a la llegada, lleva una foto y dólares en efectivo.'],'Camboya','22/07/2026'],
 LA:['e','e-Visa','Visado electrónico (e-Visa)',[['30 días','Estancia con la e-Visa'],PP6],['La e-Visa solo vale en algunos aeropuertos y pasos: compruébalo antes.','Hay visado a la llegada en ciertos puestos, pero el Ministerio recomienda la e-Visa.'],'Laos','22/07/2026'],
 NP:['o','Visado a la llegada','Visado a la llegada o en la embajada',[PP6,['2','Páginas en blanco en el pasaporte']],['Lleva dólares en efectivo para la tasa.','En los pasos terrestres piden dos fotos de carnet.'],'Nepal','07/09/2026'],
 SN:['90','Entrada sin visado','Sin visado: menos de 90 días',[['90 días','Estancia máxima'],FREE,PP6],['El DNI no sirve.','La vacuna de la fiebre amarilla es obligatoria si llegas desde un país con riesgo.'],'Senegal','03/12/2026'],
 ZA:['90','Entrada sin visado','Sin visado: hasta 90 días',[['90 días','Estancia máxima por turismo'],FREE,['30 días','Validez del pasaporte tras la salida']],['El pasaporte necesita 2 páginas en blanco.','Desde el 01/07/2026 debes presentar una declaración aduanera electrónica antes de viajar.'],'Sud%C3%A1frica','09/12/2026'],
 QA:['o','Permiso a la llegada','Permiso de entrada múltiple a la llegada, sin visado previo',[['50 QAR','Seguro mínimo, si te quedas más de 30 días'],PP6],['Lleva la reserva o el billete de vuelta.','No aceptan pasaportes provisionales sin visado.'],'Catar','09/12/2026'],
 CV:['30','Entrada sin visado','Sin visado: hasta 30 días',[['30 días','Estancia máxima'],PP6],['Es obligatorio el registro previo en línea y pagar la Tasa de Seguridad Aeroportuaria (TSA).'],'Cabo%20Verde','17/12/2026'],
 GE:['360','Entrada sin visado','Sin visado: hasta un año',[['1 año','Estancia máxima'],FREE],['Puedes entrar con DNI. Sal del país con el mismo documento con el que entraste.'],'Georgia','23/11/2026'],
 AL:['90','Entrada sin visado','Sin visado: menos de 3 meses',[['3 meses','Estancia por turismo'],FREE],['Puedes entrar con DNI con 3 meses de validez, aunque la embajada recomienda llevar también el pasaporte.'],'Albania','01/12/2026'],
 SA:['o','Visado de turismo','Visado de turismo, en línea o a la llegada',[['380 SAR','Tasa del visado a la llegada'],PP6],['Si sales de la zona internacional en una escala, también necesitas visado.'],'Arabia%20Saud%C3%AD','04/12/2026'],
 UZ:['30','Exención de visado','Sin visado: hasta 30 días',[['30 días','Estancia máxima por turismo'],FREE,['3 meses','Validez del pasaporte tras la estancia']],['Si te quedas más de 3 días, hay que registrarse. El hotel lo hace por ti.'],'Uzbekist%C3%A1n','29/10/2026'],
 AR:['90','Entrada sin visado','Sin visado: menos de 90 días',[['90 días','Prorrogables otros 90'],FREE,['3 meses','Validez mínima del pasaporte']],['El DNI español no sirve.','A la entrada rellenas una declaración jurada.'],'Argentina','12/05/2026'],
 CL:['90','Entrada sin visado','Sin visado: hasta 90 días',[['90 días','Estancia máxima por turismo'],FREE],['El DNI no sirve.','Pueden pedirte billete de regreso y pruebas de fondos (46 $ al día).'],'Chile','04/09/2026'],
 CO:['90','Entrada sin visado','Sin visado: hasta 90 días',[['90 días','Permiso inicial de turista'],['180 días','Máximo al año, con prórroga'],FREE],['Necesitas billete de ida y vuelta.'],'Colombia','15/08/2026'],
 PE:['90','Entrada sin visado','Sin visado: normalmente 90 días',[['90 días','Lo habitual; se fija a la entrada'],['183 días','Máximo con prórrogas'],PP6],[],'Per%C3%BA','28/08/2026'],
 EC:['90','Entrada sin visado','Sin visado: hasta 90 días',[['90 días','Estancia máxima'],FREE,PP6],[],'Ecuador','29/07/2026'],
 BO:['90','Entrada sin visado','Sin visado: hasta 90 días',[['90 días','Estancia máxima'],FREE,PP6],['Si te quedas más de un mes, pide un sello en la Dirección General de Migración.'],'Bolivia','16/10/2026'],
 PY:['90','Entrada sin visado','Sin visado: hasta 90 días',[['90 días','Con una sola prórroga posible'],FREE,['3 meses','Validez mínima del pasaporte']],['Pide el comprobante de entrada y guárdalo.'],'Paraguay','07/05/2026'],
 UY:['90','Entrada sin visado','Sin visado: hasta 90 días',[['90 días','Prorrogables'],FREE],['El pasaporte debe cubrir toda la estancia.'],'Uruguay','21/12/2026'],
 VE:['90','Entrada sin visado','Sin visado: hasta 3 meses',[['3 meses','Estancia por turismo'],PP6],['Te pueden pedir billete de retorno, medios económicos y reserva de hotel o carta de invitación notariada.'],'Venezuela','17/09/2026'],
 PA:['90','Entrada sin visado','Sin visado: menos de 90 días',[['90 días','Estancia máxima por turismo'],FREE,['3 meses','Validez mínima del pasaporte']],[],'Panam%C3%A1','19/08/2026'],
 CR:['180','Entrada sin visado','Sin visado: menos de 180 días',[['180 días','Estancia máxima'],FREE],['Necesitas billete de vuelta.','Si haces escala en Estados Unidos, necesitas ESTA.'],'Costa%20Rica','30/04/2026'],
 SV:['180','Entrada sin visado','Sin visado: hasta 180 días',[['180 días','Estancia máxima por turismo'],FREE,PP6],['Lleva billete de vuelta, reserva de hotel y medios económicos.'],'El%20Salvador','02/06/2026'],
 GT:['90','Entrada sin visado','Entrada sin visado por turismo',[['Gratis','Entrada, sin tasas'],PP6],['Comprueba que te sellan el pasaporte, sobre todo en los pasos terrestres.','Lleva billete de vuelta y reserva de alojamiento.'],'Guatemala','08/05/2026'],
 NI:['90','Entrada sin visado','Sin visado: menos de 90 días',[['90 días','Estancia máxima'],['10 $','Tasa de entrada'],PP6],[],'Nicaragua','26/05/2026']
};
for(const d in ESR){const [c,name,full,facts,notes,slug,f]=ESR[d];REQ.ES[d]=c;PAIR['ES-'+d]={rev:'22/12/2026',name,full,facts,notes,url:EXT+slug,urlName:'Exteriores · viajar a '+nm(d),src:[[`Ministerio de Asuntos Exteriores de España, recomendaciones de viaje a ${nm(d)} (actualizado el ${f})`,EXT+slug]],guide:null}}

/* México como destino (Instituto Nacional de Migración, lista de países que requieren visa, archivo del 26/05/2026) */
const MXV=['Instituto Nacional de Migración de México, países que requieren visa','https://www.inm.gob.mx/gobmx/word/index.php/paises-requieren-visa-para-mexico/'];
const MXN=['Instituto Nacional de Migración de México, países que no requieren visa','https://www.inm.gob.mx/gobmx/word/index.php/paises-no-requieren-visa-para-mexico/'];
for(const o of 'CU EC SV GT HN NI PE DO VE GQ'.split(' ')){REQ[o].MX='v';PAIR[o+'-MX']={rev:'22/12/2026',name:'Visa de visitante',full:'Visa de visitante, salvo si tienes visa o residencia de ciertos países',
 facts:[['180 días','Estancia máxima como visitante'],['No hace falta','Si tienes visa vigente de EE. UU., Canadá, Japón, Reino Unido o Schengen']],
 notes:['Tampoco necesitas visa con residencia permanente en Canadá, EE. UU., Japón, Reino Unido, un país Schengen, Chile, Colombia o Perú.','Se pide en un consulado de México. Lleva reserva de hotel y billete de regreso: pueden pedírtelos al entrar.'],
 url:MXV[1],urlName:'inm.gob.mx',src:[MXV],guide:null}}
for(const o of 'AR BO CL CO CR PA PY UY'.split(' ')){REQ[o].MX='180';PAIR[o+'-MX']={rev:'22/12/2026',name:'Entrada sin visa',full:'Sin visa: hasta 180 días',
 facts:[['Hasta 180 días','Los fija el agente a la entrada'],['0','Trámites previos']],
 notes:['Lleva reserva de hotel, billete de regreso e itinerario: pueden pedírtelos en el filtro migratorio.'],url:MXN[1],urlName:'inm.gob.mx',src:[MXN,MXV],guide:null}}

/* Turquía (Ministerio de Asuntos Exteriores de Turquía) */
const TRS=['Ministerio de Asuntos Exteriores de Turquía, información de visados para extranjeros (en inglés)','https://www.mfa.gov.tr/visa-information-for-foreigners.en.mfa'];
const TRB={rev:'22/12/2026',url:TRS[1],urlName:'mfa.gov.tr',src:[TRS],guide:null};
const TR_X={EC:'en cualquier periodo de 180 días',PA:'en 180 días desde la primera entrada',PE:'en 180 días',PY:'en 6 meses desde la primera entrada',VE:'en cada periodo de 6 meses'};
for(const o of 'AR BO CL CO CR EC SV GT HN NI PA PY PE UY VE'.split(' ')){const n=o==='CR'?30:90;REQ[o].TR=String(n);PAIR[o+'-TR']={...TRB,name:'Exención de visado',full:`Sin visado: hasta ${n} días`,facts:[[n+' días',TR_X[o]?'Máximo '+TR_X[o]:'Estancia máxima'],['0','Trámites previos']],notes:[]}}
PAIR['MX-TR']={...TRB,name:'e-Visa de Turquía',full:'Visado electrónico (e-Visa) o visado en el consulado',facts:[['30 días','Con la e-Visa, una entrada'],['90 días','Con visado del consulado, varias entradas']],notes:['La e-Visa se pide en evisa.gov.tr.']};
PAIR['CU-TR']={...TRB,name:'Visado obligatorio',full:'Visado obligatorio para pasaporte ordinario',facts:[['Visado','Antes de viajar'],['Consulado','Dónde se pide']],notes:[]};

/* Colombia (Resolución 12189 de 2026, lista vigente de países exentos) */
const COS=['Cancillería de Colombia, Resolución 12189 de 2026: países exentos de visa (31/08/2026)','https://cancilleria.gov.co/normograma/compilacion/docs/resolucion_minrelaciones_12189_2026.htm'];
const COR=['Cancillería de Colombia, Resolución 5488 de 2022, exención de visas','https://cancilleria.gov.co/normograma/compilacion/docs/resolucion_minrelaciones_5488_2022.htm'];
const COB={rev:'22/12/2026',url:COR[1],urlName:'cancilleria.gov.co',src:[COS,COR],guide:null};
for(const o of 'AR BO CL CR DO EC SV GT HN MX PA PY PE UY VE'.split(' ')){REQ[o].CO='90';PAIR[o+'-CO']={...COB,name:'Entrada sin visa',full:'Sin visa para estancias cortas',facts:[['90 días','Límite habitual de la estancia corta'],['180 días','Máximo, si te lo amplían']],notes:[]}}
REQ.NI.CO='v';PAIR['NI-CO']={...COB,name:'Visa, con excepciones',full:'Visa, salvo si tienes visa o residencia de EE. UU. o Schengen',facts:[['180 días','Vigencia mínima de tu visa de EE. UU. o Schengen para no necesitar la colombiana'],['90 días','Límite habitual de la estancia corta']],notes:['Con residencia vigente en Estados Unidos o en un país Schengen tampoco necesitas visa.','La exención también cubre a los naturales de las regiones autónomas de la Costa Caribe Norte y Sur.']};

/* México → Corea del Sur (Embajada de México en Corea) */
REQ.MX.KR='90';PAIR['MX-KR']={rev:'22/12/2026',name:'Exención de visado',full:'Sin visa ni K-ETA: hasta 90 días',facts:[['90 días','Estancia máxima'],['31/12/2027','Fecha hasta la que no piden K-ETA']],notes:['Vale para turismo, negocios, estancias cortas y tránsito. Trabajar sin permiso puede acabar en deportación.'],
 url:'https://embamex.sre.gob.mx/corea/servicios-a-mexicanos/avisos/119-keta-corea',urlName:'Embajada de México en Corea',src:[['Embajada de México en Corea, aviso sobre la K-ETA','https://embamex.sre.gob.mx/corea/servicios-a-mexicanos/avisos/119-keta-corea']],guide:null};

/* España, segunda tanda (22/12/2026). Misma fuente: recomendaciones de viaje del Ministerio de Asuntos Exteriores.
   Unión Europea, Schengen y microestados: basta el DNI. Clave: [slug, fecha de la página, nota] */
const DNI3='El documento debe valer al menos 3 meses.';
const ESU={DE:['Alemania','23/06/2026','El DNI digital no sirve: lleva el físico.'],AD:['Andorra','04/12/2026'],AT:['Austria','29/04/2025'],BE:['Bélgica','14/07/2026'],BG:['Bulgaria','21/12/2026',DNI3],CY:['Chipre','05/10/2026','Si haces escala fuera de la UE, pueden pedirte el pasaporte.'],HR:['Croacia','01/06/2026'],DK:['Dinamarca','18/05/2026','Para Groenlandia y las islas Feroe necesitas pasaporte.'],SK:['Eslovaquia','30/01/2024'],SI:['Eslovenia','30/11/2026'],EE:['Estonia','07/05/2026'],FI:['Finlandia','08/06/2026'],FR:['Francia','29/10/2026'],GR:['Grecia','29/07/2026'],HU:['Hungría','11/12/2026'],IE:['Irlanda','10/06/2026'],IS:['Islandia','10/07/2026',DNI3+' Si haces escala en el Reino Unido, necesitas pasaporte.'],IT:['Italia','09/08/2026','Si llegas en vuelo desde un país de fuera de la UE, necesitas pasaporte.'],LV:['Letonia','14/09/2026'],LI:['Liechtenstein','09/07/2025'],LT:['Lituania','15/12/2025'],LU:['Luxemburgo','15/04/2026'],MT:['Malta','25/11/2026'],MC:['Mónaco','04/06/2026'],NO:['Noruega','09/12/2026','Si haces escala en el Reino Unido, necesitas pasaporte.'],NL:['Países Bajos','27/11/2026'],PL:['Polonia','10/11/2026'],PT:['Portugal','26/11/2026','También lo necesitas si viajas por carretera.'],CZ:['República Checa','21/10/2025',DNI3],RO:['Rumanía','01/09/2026'],SM:['San Marino','07/03/2025'],SE:['Suecia','04/12/2026'],CH:['Suiza','10/09/2025'],VA:['Santa Sede','04/06/2025']};
const esExt=(d,slug,f)=>({rev:'22/12/2026',url:EXT+encodeURIComponent(slug),urlName:'Exteriores · viajar a '+nm(d),src:[[`Ministerio de Asuntos Exteriores de España, recomendaciones de viaje a ${nm(d)} (actualizado el ${f})`,EXT+encodeURIComponent(slug)]],guide:null});
for(const d in ESU){const [slug,f,n]=ESU[d];if(!REQ.ES[d])continue;REQ.ES[d]='f';PAIR['ES-'+d]={...esExt(d,slug,f),name:'Entrada con DNI',full:'Sin visado: con DNI o pasaporte en vigor',facts:[['DNI','O pasaporte, en vigor todo el viaje'],['0 €','Sin visado ni trámite previo']],notes:n?[n]:[]}}
const PV=n=>[n,'Validez mínima del pasaporte'];
const DN=['DNI','O pasaporte en vigor'];
const d90=x=>['90 días',x||'Estancia máxima'];
const ESR2={
 AL:['90','Entrada sin visado','Sin visado: menos de 3 meses',[['3 meses','Límite de la estancia'],DN],['El DNI debe valer al menos 3 meses.'],'Albania','01/12/2026'],
 BA:['90','Entrada sin visado','Sin visado: hasta 90 días',[d90(),DN],['El documento debe valer más de 90 días desde la salida prevista.','Si te quedas dos días o más, inscríbete en la policía local en las primeras 24 horas.'],'Bosnia y Herzegovina','21/07/2026'],
 ME:['90','Entrada sin visado','Sin visado: hasta 90 días',[d90('Máximo en 6 meses'),DN],[],'Montenegro','10/05/2024'],
 MK:['90','Exención de visado','Sin visado: menos de 90 días en 180',[d90('Límite en un periodo de 180 días'),DN],['Si viajas con pasaporte, debe valer más de 3 meses.'],'Macedonia del Norte','26/11/2026'],
 RS:['90','Entrada sin visado','Sin visado: hasta 90 días',[d90('Máximo en 6 meses'),DN],['Mejor con al menos 3 meses de validez desde la salida.'],'Serbia','10/05/2024'],
 GE:['360','Entrada sin visado','Sin visado: hasta un año',[['1 año','Estancia máxima'],DN],['Sal del país con el mismo documento con el que entraste.'],'Georgia','23/11/2026'],
 AM:['180','Entrada sin visado','Sin visado: hasta 180 días al año',[['180 días','Máximo en un año'],['0','Trámites previos']],['El pasaporte debe estar vigente toda la estancia.'],'Armenia','29/10/2026'],
 AZ:['e','Visado electrónico','Visado obligatorio, se puede pedir en línea',[['En línea','O en la embajada, antes de viajar'],PV('3 meses')],['El DNI no sirve.','Viaja con el visado electrónico impreso.'],'Azerbaiyán','12/06/2026'],
 UA:['90','Exención de visado','Sin visado: menos de 90 días en 180',[d90('Límite en un periodo de 180 días'),['Pasaporte','El DNI no sirve']],['Consulta los avisos de seguridad del Ministerio antes de plantearte el viaje.'],'Ucrania','04/12/2026'],
 RU:['e','e-Visa','Visado obligatorio, disponible en formato electrónico (e-Visa)',[PV('6 meses'),['2','Páginas contiguas en blanco']],['Sal antes de que caduque el visado: ni unas horas de margen.','Consulta los avisos de seguridad del Ministerio antes de plantearte el viaje.'],'Rusia','08/06/2026'],
 IL:['a','ETA-IL','Autorización electrónica ETA-IL',[['90 días','Estancia máxima'],['2 años','Validez, o hasta que caduque el pasaporte'],PV('6 meses')],['Pídela antes de viajar.','Consulta los avisos de seguridad del Ministerio antes de plantearte el viaje.'],'Israel','11/12/2026'],
 OM:['14','Exención de visado','Sin visado: hasta 14 días',[['14 días','Estancia máxima sin visado'],PV('6 meses')],['Para más tiempo hay visado a la llegada o en línea.','El DNI no sirve y no aceptan pasaportes provisionales.'],'Omán','16/11/2026'],
 KW:['o','Visado a la llegada','Visado en línea o a la llegada',[['3 KD','Precio del visado, unos 9,50 €'],['90 días','Máximo con el visado en línea'],PV('6 meses')],['No aceptan pasaportes provisionales.','Se han dado casos de entrada denegada por llevar sellos de Israel.'],'Kuwait','15/12/2026'],
 BH:['o','Visado a la llegada','Visado en línea o a la llegada',[['2 semanas','Renovables por otras dos'],PV('6 meses')],['El DNI no sirve y no aceptan pasaportes provisionales.'],'Bahréin','04/12/2026'],
 KG:['30','Entrada sin visado','Sin visado: menos de 30 días',[['30 días','Límite en un periodo de 60 días'],PV('6 meses')],[],'Kirguistán','22/06/2026'],
 UZ:['30','Entrada sin visado','Sin visado: hasta 30 días',[['30 días','Estancia por turismo'],PV('3 meses')],['Si te quedas más de 3 días, hay que registrarse ante las autoridades locales.'],'Uzbekistán','29/10/2026'],
 TW:['90','Exención de visado','Sin visado: hasta 90 días',[d90(),PV('6 meses')],['Pueden pedirte el billete de salida.'],'Taiwán','17/03/2026'],
 PK:['e','Visado electrónico','Visado electrónico obligatorio',[['En línea','Única forma de pedirlo'],PV('6 meses')],[],'Pakistán','27/11/2026'],
 BD:['v','Visado obligatorio','Visado en la embajada, antes de viajar',[['Embajada','Dónde se pide'],PV('6 meses')],['El visado a la llegada es para quien viene de un país sin embajada de Bangladés: a los españoles a veces se lo niegan.','El pasaporte necesita 2 páginas en blanco.'],'Bangladesh','27/06/2025'],
 BT:['v','Visado obligatorio','Visado antes de viajar, más tasa diaria',[['40 $','Tasa aproximada del visado'],['100 $','Al día por adulto, aproximadamente'],PV('6 meses')],['No hay visado a la llegada.','De 6 a 12 años se pagan unos 50 $ al día; los menores de 6 no pagan.'],'Bután','08/04/2026'],
 BN:['90','Exención de visado','Sin visado: hasta 90 días',[d90(),PV('6 meses')],[],'Brunéi','21/04/2026'],
 HN:['90','Entrada sin visado','Sin visado: hasta 90 días',[d90(),PV('6 meses')],['Comprueba en la entrada los días que te conceden.'],'Honduras','30/11/2026'],
 BZ:['30','Entrada sin visado','Sin visado: menos de 30 días',[['30 días','Se puede prorrogar hasta 6 meses, pagando'],PV('3 meses')],['El DNI no sirve.'],'Belice','19/05/2026'],
 JM:['90','Entrada sin visado','Sin visado: hasta 90 días',[d90('Máximo por entrada'),['180 días','Máximo al año']],['A la llegada pueden concederte menos días, a menudo un mes.'],'Jamaica','27/10/2026'],
 BS:['90','Entrada sin visado','Sin visado: hasta 90 días',[d90(),PV('6 meses')],['Hay una tasa de salida en el aeropuerto.'],'Bahamas ','27/10/2026'],
 BB:['90','Entrada sin visado','Sin visado: menos de 90 días en 180',[d90('Límite en un periodo de 180 días'),['Pasaporte','Válido toda la estancia']],[],'Barbados','14/12/2026'],
 TT:['90','Entrada sin visado','Sin visado: menos de 3 meses',[['3 meses','Límite de la estancia'],PV('6 meses')],[],'Trinidad y Tobago','01/10/2026'],
 LC:['90','Entrada sin visado','Sin visado: menos de 3 meses',[['3 meses','Límite de la estancia'],PV('6 meses')],['Hay una tasa de salida.'],'Santa Lucía','14/12/2026'],
 DM:['90','Entrada sin visado','Sin visado: hasta 3 meses',[['3 meses','Estancia máxima'],['33 $','Tasa de salida'],PV('6 meses')],[],'Dominica','27/10/2026'],
 GY:['30','Entrada sin visado','Sin visado: menos de un mes',[['1 mes','Límite de la estancia'],PV('6 meses')],['Son muy estrictos con quien se pasa del plazo.'],'Guyana','14/12/2026'],
 SR:['90','Tasa de entrada','Sin visado previo, con tasa de entrada',[['50 €','O 50 $, más 8 de gestión'],d90(),PV('6 meses')],['Se paga en línea o a la llegada. Si sales y vuelves a entrar, se paga otra vez.'],'Surinam','14/12/2026'],
 DZ:['v','Visado obligatorio','Visado antes de viajar',[['Consulado','Dónde se pide'],PV('6 meses')],['Solo hay visado en frontera para viajes organizados al sur con agencias autorizadas.'],'Argelia','02/12/2026'],
 ET:['e','Visado de turismo','Visado en línea o en la embajada',[['1','Entrada permitida'],PV('6 meses')],['Aunque existe visado en el aeropuerto, suelen pedirlo antes de embarcar.'],'Etiopía','23/11/2026'],
 UG:['e','e-Visa','Visado electrónico obligatorio',[['3 meses','Máximo con visado de turismo'],['1','Entrada permitida'],PV('6 meses')],['Ya no se dan visados en la frontera.'],'Uganda','01/09/2026'],
 RW:['o','Visado de turismo','Visado de turismo obligatorio',[['50 $','Una entrada, 30 días'],['70 $','Varias entradas, 90 días'],PV('6 meses')],['Lleva efectivo si entras por tierra: no siempre aceptan tarjeta.'],'Ruanda','06/05/2026'],
 GH:['e','Visado de Ghana','Visado en línea o en la embajada',[['60 €','Tasa ordinaria en la embajada'],['260 $','Tasa en línea'],PV('6 meses')],[],'Ghana','11/12/2026'],
 NG:['e','Visado de Nigeria','Visado en línea o en la embajada',[['Visado','Antes de viajar'],PV('6 meses')],['Pídelo con antelación: pueden citarte a una entrevista.'],'Nigeria','17/12/2026'],
 GM:['28','Entrada sin visado','Sin visado: turismo de menos de 28 días',[['28 días','Límite, con una sola entrada'],['20 €','Tasa a la llegada, y otros 20 a la salida'],PV('6 meses')],['Vale si llegas al aeropuerto de Banjul.'],'Gambia','04/03/2025'],
 CI:['e','Visado obligatorio','Visado en línea o en la embajada',[['3 meses','Máximo del visado corto'],PV('6 meses')],['Piden el certificado de vacunación de la fiebre amarilla.'],'Costa de Marfil','09/06/2025'],
 CM:['e','e-Visa','Visado electrónico obligatorio',[['En línea','Única forma de pedirlo'],PV('6 meses')],['Debe estar aprobado antes de empezar el viaje.'],'Camerún','18/12/2026'],
 GQ:['e','Visado obligatorio','Visado obligatorio, se pide en línea',[['105 €','Visado de menos de 90 días'],PV('6 meses')],['Lleva siempre el pasaporte original con el visado.'],'Guinea Ecuatorial','14/12/2026'],
 AO:['30','Exención de visado','Sin visado: hasta 30 días por entrada',[['30 días','Seguidos, por entrada'],['90 días','Máximo al año']],['Solo para turismo.','Pueden comprobar la vacuna de la fiebre amarilla.'],'Angola','27/11/2026'],
 MZ:['a','Permiso de entrada','Sin visado hasta 30 días, con permiso en línea',[['30 días','Turismo o negocios'],['5 días','Antelación mínima recomendada'],PV('6 meses')],['Guarda el recibo del pago: te lo piden al entrar y al salir.'],'Mozambique','14/12/2026'],
 NA:['o','Visado a la llegada','Visado en línea o a la llegada',[['1.600 NAD','Precio del visado'],['90 días','Límite de la estancia'],PV('6 meses')],['Mejor en línea, antes de viajar.','El pasaporte necesita 3 páginas en blanco.'],'Namibia','02/12/2026'],
 BW:['90','Entrada sin visado','Sin visado: menos de 90 días',[d90('Límite por turismo'),PV('6 meses')],['Comprueba en la frontera los días que te conceden.'],'Botsuana','26/05/2026'],
 ZW:['o','Visado de turista','Visado de turista obligatorio',[['30 $','Una entrada'],['30 días','Prorrogables dos veces'],PV('6 meses')],['Dos entradas cuestan 45 $; varias, 55 $.','El pasaporte necesita 3 páginas libres.'],'Zimbabue','09/06/2026'],
 MG:['o','Visado a la llegada','Visado a la llegada',[['10 €','Gastos, si te quedas menos de 15 días'],['35 €','Menos de 30 días'],['50 €','3 meses']],['Lleva billete de ida y vuelta.'],'Madagascar','09/12/2026'],
 MU:['90','Entrada sin visado','Sin visado: hasta 90 días',[d90(),PV('6 meses')],['Rellena la tarjeta de inmigración antes de llegar o en el aeropuerto.'],'Mauricio','18/05/2026'],
 SC:['a','Autorización de viaje','Autorización de viaje en línea, sin visado previo',[['Antes','De embarcar, en línea'],['3 meses','Máximo con prórrogas']],[],'Seychelles','28/07/2026'],
 ST:['15','Entrada sin visado','Sin visado: hasta 15 días',[['15 días','Estancia máxima sin visado'],PV('6 meses')],['Para más tiempo hace falta visado, que puedes pedir en línea.'],'Santo Tomé y Príncipe','05/10/2026'],
 FJ:['120','Permiso a la llegada','Sin visado: permiso de hasta 4 meses',[['4 meses','Máximo del permiso de entrada'],PV('6 meses')],['Tienes que enseñar el billete de salida.'],'Fiyi','03/06/2026'],
 WS:['90','Entrada sin visado','Sin visado: hasta 90 días',[d90('Ampliables otros 90'),PV('6 meses')],['Tienes que enseñar el billete de salida.'],'Samoa','05/03/2025'],
 MR:['e','e-Visa','Visado electrónico obligatorio',[['e-Visa','Antes de embarcar'],PV('6 meses')],[],'Mauritania','19/11/2025'],
 MM:['e','Visado obligatorio','Visado en línea o en la embajada',[['Visado','Antes de viajar'],PV('6 meses')],['Consulta los avisos de seguridad del Ministerio antes de plantearte el viaje.'],'Myanmar','18/12/2026'],
 TL:['90','Entrada sin visado','Sin visado: hasta 90 días en 180',[d90('Máximo en un periodo de 180 días'),PV('6 meses')],[],'Timor Oriental','18/06/2025'],
 BJ:['e','e-Visa','Visado electrónico obligatorio',[['48 horas','Plazo habitual de respuesta'],PV('6 meses')],['Los consulados honorarios de España no lo tramitan.'],'Benín','12/05/2026'],
 TG:['e','Visado en línea','Visado en línea obligatorio',[['5 días','Antelación mínima para pedirlo'],['90 días','Máximo del visado corto'],PV('6 meses')],['Ya no hay visado en la frontera.'],'Togo','11/12/2026'],
 MW:['o','Visado a la llegada','Visado en línea o a la llegada',[['50 $','Una entrada'],PV('6 meses')],['En el aeropuerto se paga en efectivo.','El pasaporte necesita 3 páginas libres.'],'Malawi','09/06/2026'],
 DJ:['e','e-Visa','Visado antes de viajar, también en línea',[['e-Visa','Para estancias cortas y tránsito'],PV('6 meses')],[],'Yibuti','06/05/2026']
};
for(const d in ESR2){const [c,name,full,facts,notes,slug,f]=ESR2[d];if(!REQ.ES[d])continue;REQ.ES[d]=c;PAIR['ES-'+d]={...esExt(d,slug,f),name,full,facts,notes}}

/* Destinos latinoamericanos, China y Chipre desde Latinoamérica (22/12/2026). 'f' = sin visado, sin plazo oficial comprobado */
const addV=(d,src,free,visa,note,extra)=>{const b={rev:'22/12/2026',url:src[1],urlName:new URL(src[1]).hostname.replace(/^www\./,''),src:[src],guide:null};
 for(const o of free){REQ[o][d]='f';PAIR[o+'-'+d]={...b,name:'Entrada sin visa',full:'Sin visa para turismo',facts:[['Sin visa','Con pasaporte ordinario'],['En la frontera','Te confirman los días de estancia']],notes:note?[note]:[]}}
 for(const o of visa){REQ[o][d]='v';PAIR[o+'-'+d]={...b,name:'Visa obligatoria',full:'Visa obligatoria para turismo',facts:[['Visa','Antes de viajar'],['Consulado','Dónde se pide']],notes:(extra&&extra[o])||[]}}};
const L=s=>s.split(' ');
addV('AR',['Dirección Nacional de Migraciones de Argentina, régimen de visas','https://www.migraciones.gob.ar/accesible/indexdnm.php?visas='],L('BO CL CO CR EC SV GT HN MX NI PA PY PE UY VE'),L('CU DO GQ'),'',{DO:['Con visa o Green Card de Estados Unidos puedes optar a la vía simplificada que indica Migraciones.'],CU:['Migraciones te habilita para pedir la autorización electrónica (AVE).'],GQ:['Migraciones te habilita para pedir la autorización electrónica (AVE).']});
const CLS=['Diario Oficial de Chile, Decreto 359: países que necesitan visa o autorización previa (17/09/2025)','https://www.diariooficial.interior.gob.cl/publicaciones/2025/09/17/44253/01/2702355.pdf'];
addV('CL',CLS,L('AR BO CO CR EC SV GT HN MX NI PA PY PE UY'),L('CU DO GQ VE'));
const CLID=['Consulado de Chile en Buenos Aires, preguntas sobre turismo','https://www.chile.gob.cl/buenos-aires/visas/visas'];
for(const o of L('AR BO CO EC PY PE UY')){const p=PAIR[o+'-CL'];p.src=[CLS,CLID];p.notes=['Puedes entrar con tu documento de identidad si le quedan al menos 6 meses de vigencia.']}
addV('EC',['Cancillería del Ecuador, países que deben presentar visa','https://www.cancilleria.gob.ec/2020/06/30/lista-de-paises-que-deben-presentar-visa-al-ingresar-al-ecuador/'],L('AR BO CL CO CR DO SV GT HN MX NI PA PY PE UY GQ'),L('CU VE'));
addV('PE',['Consulados del Perú, requerimientos de visa para extranjeros','https://www.consulado.pe/Documents/visas/Requerimientos_de_visa_para_ciudadanos_extranjeros.pdf'],L('AR BO CL CO CR DO EC SV GT HN MX PA PY UY'),L('CU GQ NI VE'));
addV('PA',['Servicio Nacional de Migración de Panamá, clasificación de visas (octubre de 2026)','https://www.migracion.gob.pa/wp-content/uploads/2026/10/NacionalesquerequierenVisadeAcuerdoaPasaporteordinario.pdf'],L('AR BO CL CO CR DO EC SV GT HN MX NI PY PE UY'),L('CU GQ VE'));
const PYS=['Dirección Nacional de Migraciones de Paraguay, supresión de visas (enero de 2026)','https://migraciones.gov.py/wp-content/uploads/2026/01/ACUERDOS-DE-SUPRESION-DE-VISAS-2026.pdf'];
addV('PY',PYS,L('AR BO CL CO EC PE UY CR SV GT HN MX NI PA DO'),['CU']);
addV('PY',['Dirección Nacional de Migraciones de Paraguay, información sobre visas','https://migraciones.gov.py/informacion-sobre-visas/'],[],['GQ']);
for(const o of L('CR SV GT HN MX NI PA DO')){const n=o==='DO'?60:90;REQ[o].PY=String(n);Object.assign(PAIR[o+'-PY'],{full:`Sin visa: hasta ${n} días`,facts:[[n+' días','Estancia máxima por turismo'],['0','Trámites previos']],notes:['Para alargar la estancia o trabajar sí hace falta visa.']})}
addV('UY',['Ministerio del Interior de Uruguay, régimen de visas de admisión (19/08/2025)','https://www.gub.uy/ministerio-interior/comunicacion/publicaciones/regimen-visas-admision'],L('AR BO CL CO CR EC SV GT HN MX NI PA PY PE VE'),L('CU DO GQ'),'',{CU:['Necesita autorización previa.'],GQ:['Necesita autorización previa.'],DO:['No la necesitas si tienes visa de EE. UU. o Reino Unido vigente al menos 6 meses más.','Necesita autorización previa.']});
/* Costa Rica: directrices del 17/11/2025, por grupos */
const CRS=['Directrices generales de visas de Costa Rica (La Gaceta, 17/11/2025), copia de la Embajada','https://www.embajadadecostarica.org/wp-content/uploads/2025/12/Directrices-Generales-de-Visas-Noviembre-2025-Alcance-148-Gaceta-N%C2%B0-216-17-11-2025.pdf'];
addV('CR',CRS,L('AR CL MX PA PY PE UY BO GT HN SV'),L('CO EC DO GQ NI VE CU'));
for(const o of L('AR CL MX PA PY PE UY')){REQ[o].CR='180';Object.assign(PAIR[o+'-CR'],{full:'Sin visa: hasta 180 días',facts:[['180 días','Estancia máxima'],['1 día','Vigencia mínima del pasaporte']]})}
for(const o of L('BO GT HN')){REQ[o].CR='30';Object.assign(PAIR[o+'-CR'],{full:'Sin visa: hasta 30 días',facts:[['30 días','Prorrogables hasta 90'],['90 días','Vigencia mínima del pasaporte']]})}
PAIR['HN-CR'].notes=['Desde los 18 años piden certificado de antecedentes policiales.'];
for(const o of L('CO EC DO GQ NI VE CU'))Object.assign(PAIR[o+'-CR'],{name:'Visa, con excepciones',full:'Visa, salvo si tienes visa de EE. UU., Canadá o Schengen',facts:[['No hace falta','Con visa de entradas múltiples de EE. UU., Canadá o Schengen'],[o==='CO'||o==='NI'?'90 días':'180 días','Vigencia mínima del pasaporte']],notes:['También sirve la residencia en Estados Unidos, Canadá, la Unión Europea o el Reino Unido, con condiciones.',...(o==='VE'?['La visa de turismo se pide en un consulado de un tercer país.']:o==='CU'?['Es una visa restringida: la decide una comisión.']:[])]});
/* República Dominicana: solo México tiene una fuente oficial comprobada */
REQ.MX.DO='30';PAIR['MX-DO']={rev:'22/12/2026',name:'Entrada sin visa',full:'Sin visa: hasta 30 días',facts:[['30 días','Estancia máxima como turista'],['6 meses','Vigencia mínima del pasaporte']],notes:['La tarjeta de turista ya va incluida en el billete de avión.','Rellena el E-Ticket unas 72 horas antes y lleva el código QR.'],url:'https://mex.mirex.gob.do/preguntas-frecuentes/',urlName:'mex.mirex.gob.do',src:[['Embajada de la República Dominicana en México, preguntas frecuentes','https://mex.mirex.gob.do/preguntas-frecuentes/']],guide:null};
/* China: fuera de la lista unilateral (AR CL PE UY) y de los acuerdos para pasaporte ordinario, hace falta visado */
const CNM=['Ministerio de Asuntos Exteriores de China, acuerdos de exención mutua de visado (13/07/2026)','https://cs.mfa.gov.cn/lh/lhqz_149493/list/202607/t20260713_11981384.html'];
addV('CN',CNM,[],L('BO CO CR CU DO GT HN MX NI PA PY SV VE GQ'));
for(const o of L('BO CO CR CU DO GT HN MX NI PA PY SV VE GQ'))PAIR[o+'-CN'].src=[CNM,...PAIR['AR-CN'].src];
REQ.EC.CN='30';PAIR['EC-CN']={rev:'22/12/2026',name:'Exención de visado',full:'Sin visado: hasta 30 días',facts:[['30 días','Límite habitual de la estancia'],['0','Trámites previos']],notes:['Es un acuerdo entre los dos países para pasaporte ordinario, en vigor desde 2016.'],url:CNM[1],urlName:'cs.mfa.gov.cn',src:[CNM],guide:null};
/* Chipre: aplica la lista común de la UE, aunque no esté en Schengen */
addV('CY',['Reglamento (UE) 2018/1806, anexo I, versión consolidada del 30/12/2025','https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX%3A02018R1806-20251230'],[],L('BO CU DO EC GQ'));

/* España, tercera tanda (23/12/2026). Misma fuente: recomendaciones de viaje del Ministerio de Asuntos Exteriores */
const SEG='Antes de decidir el viaje, lee el apartado de seguridad de Exteriores.';
const VAN=['Visado','Antes de viajar'];
const ESR3={
 PW:['90','Entrada sin visado','Sin visado: hasta 90 días',[d90(),PV('6 meses')],['Te pedirán el billete de salida.','Al salir se paga en efectivo un impuesto en el aeropuerto.'],'Palaos','04/07/2024'],
 KI:['90','Entrada sin visado','Sin visado: hasta 90 días en 12 meses',[d90('Máximo en 12 meses'),PV('6 meses')],['Lleva dos páginas libres en el pasaporte, billete de salida y prueba de fondos.'],'Kiribati','27/11/2026'],
 SB:['90','Entrada sin visado','Sin visado: hasta 90 días',[d90('Como turista'),PV('6 meses')],[],'Islas Salomón','15/04/2026'],
 TL:['90','Entrada sin visado','Sin visado: hasta 90 días en 180',[d90('Límite en un periodo de 180 días'),PV('6 meses')],['La exención no permite trabajar.'],'Timor Oriental','18/06/2025'],
 KN:['90','Entrada sin visado','Sin visado: hasta 90 días',[d90('Como turista'),PV('6 meses')],['Se pide billete de ida y vuelta.'],'San Cristóbal y Nieves','27/10/2026'],
 AG:['90','Entrada sin visado','Sin visado: estancia inicial de 3 meses',[['3 meses','Estancia inicial'],PV('6 meses')],['Si tu billete de vuelta es anterior, te dan permiso solo hasta esa fecha.'],'Antigua y Barbuda','27/10/2026'],
 GD:['90','Entrada sin visado','Sin visado: menos de 3 meses',[['3 meses','Límite de la estancia'],PV('6 meses')],['Lleva una hoja libre en el pasaporte y el billete de vuelta.'],'Granada','14/12/2026'],
 VC:['90','Entrada sin visado','Sin visado: menos de 3 meses',[['3 meses','Límite de la estancia'],PV('6 meses')],[],'San Vicente y las Granadinas','14/12/2026'],
 TO:['30','Entrada sin visado','Sin visado: hasta 30 días',[['30 días','Estancia máxima'],PV('6 meses')],['Necesitas billete de salida del país.'],'Tonga','03/06/2026'],
 TV:['30','Entrada sin visado','Sin visado: hasta 30 días',[['30 días','Estancia máxima como turista'],PV('6 meses')],['Lleva billete de salida y prueba de fondos.'],'Tuvalu','22/12/2026'],
 FM:['30','Entrada sin visado','Sin visado: hasta 30 días',[['30 días','Estancia máxima'],PV('180 días')],['Necesitas billete de salida a otro país.'],'Micronesia','08/04/2026'],
 MH:['30','Entrada sin visado','Sin visado: menos de 30 días',[['30 días','Límite de la estancia'],PV('6 meses')],['Se pide billete de salida.'],'Islas Marshall','04/07/2024'],
 VU:['30','Entrada sin visado','Sin visado: menos de 30 días',[['30 días','Límite como turista'],PV('6 meses')],[],'Vanuatu','22/12/2026'],
 KG:['30','Entrada sin visado','Sin visado: menos de 30 días en 60',[['30 días','Límite en un periodo de 60 días'],PV('6 meses')],[],'Kirguistán','22/06/2026'],
 KZ:['30','Entrada sin visado','Sin visado: hasta 30 días',[['30 días','Por entrada, 90 en 180 días'],['Julio de 2027','QazETA obligatoria en todo el país']],['La autorización electrónica QazETA es gratuita y se pide al menos 72 horas antes.','Ya se exige en algunos pasos fronterizos. En los aeropuertos de Astaná y Almaty, desde el 1 de enero de 2027, y en el resto, desde el 1 de marzo de 2027.','La exención no vale para trabajo ni negocios.'],'Kazajstán','18/11/2026'],
 MN:['30','Exención de visado','Sin visado: hasta 30 días',[['30 días','Estancia máxima por turismo'],PV('6 meses')],['La exención publicada llega hasta el 31/12/2026. Para viajar en 2027, confirma antes si la han prorrogado.'],'Mongolia','20/01/2026'],
 BY:['30','Exención de visado','Sin visado: hasta 30 días',[['30 días','Estancia máxima'],PV('6 meses')],['Bielorrusia ha prorrogado la exención hasta el 31/12/2027.','El total sin visado no puede pasar de 90 días por año natural.','Si te quedas 5 días o más, hay que registrarse. En los hoteles lo hace el propio hotel.'],'Bielorrusia','29/10/2026'],
 GM:['28','Entrada sin visado','Sin visado de pago: menos de 28 días',[['28 días','Límite por turismo, por el aeropuerto de Banjul'],['20 €','Tasa al entrar y otra al salir']],['El pasaporte debe valer más de 6 meses.'],'Gambia','04/03/2025'],
 LS:['14','Entrada sin visado','Sin visado: hasta 14 días',[['14 días','Estancia máxima por turismo'],PV('30 días tras la salida')],['El pasaporte necesita 2 páginas libres.'],'Lesoto','09/12/2026'],
 SZ:['f','Entrada sin visado','Sin visado para turismo',[['Sin visado','Para ciudadanos de la UE'],PV('3 meses')],['El pasaporte necesita 2 páginas libres.','La página de Exteriores no indica el máximo de días: confírmalo antes de viajar.'],'Esuatini','14/12/2026'],
 ZM:['f','Entrada sin visado','Sin visado para turismo',[['Sin visado','Para viajeros españoles'],PV('6 meses')],['El pasaporte necesita 3 páginas libres.','La página de Exteriores no indica el máximo de días: confírmalo antes de viajar.'],'Zambia','09/06/2026'],
 HT:['f','Entrada sin visado','Sin visado, con tasa de entrada',[['10 $','Tasa turística al entrar'],PV('6 meses')],['Exteriores desaconseja todo viaje a Haití.'],'Haití','13/05/2026'],
 MD:['f','Entrada sin visado','Entrada con DNI o pasaporte',[['DNI o pasaporte','Válidos para entrar'],['Viñeta','Si entras con coche matriculado fuera']],['La página de Exteriores no indica el máximo de días: confírmalo antes de viajar.'],'Moldavia','24/06/2025'],
 LB:['o','Sello de entrada a la llegada','Sello gratuito en el aeropuerto de Beirut',[['1 mes','Validez del sello'],['0 €','Precio en el aeropuerto']],['También puedes pedir el visado en la Embajada.','Un sello de Israel en el pasaporte impide la entrada.','Exteriores desaconseja el viaje salvo extrema necesidad.'],'Líbano','14/12/2026'],
 KM:['o','Visado a la llegada','Visado en el aeropuerto',[['30 €','Precio del visado'],['45 días','Duración, una entrada']],['El pasaporte debe valer más de 6 meses.'],'Comoras','18/05/2026'],
 SO:['o','Visado a la llegada','Visado en embajada o a la llegada',[['60 $','En efectivo, una entrada'],['1 mes','Validez del visado']],['El pasaporte debe valer 6 meses.',SEG],'Somalia','28/05/2026'],
 BI:['e','Visado obligatorio','Visado en línea o en el aeropuerto',[['90 $','Precio del visado'],['1 mes','Estancia que permite']],['En línea, pídelo al menos 15 días antes.','La vacuna de la fiebre amarilla es obligatoria.'],'Burundi','06/05/2026'],
 SY:['e','Visado obligatorio','Visado en línea o a la llegada',[['Visado','En línea, en el aeropuerto de Damasco o en la frontera'],['15 días','Si te quedas más, hay que presentarse a la policía']],['Un sello de Israel en el pasaporte impide la entrada.',SEG],'Siria','14/12/2026'],
 SL:['e','Visado obligatorio','Visado antes de viajar, también en línea',[['30 días','Duración habitual'],PV('6 meses')],[],'Sierra Leona','25/11/2026'],
 BF:['e','e-Visa','Visado electrónico antes de viajar',[['e-Visa','Se lleva impresa'],['A la llegada','No se expiden visados']],[SEG],'Burkina Faso','19/05/2025'],
 PG:['e','Visado obligatorio','Visado en línea antes de viajar',[['Visado','Se pide en línea'],PV('6 meses')],['Lleva billete de salida y prueba de fondos.',SEG],'Papúa Nueva Guinea','15/04/2026'],
 GA:['e','Visado obligatorio','Visado en embajada o en línea',[['e-Visa','Autorización previa, se recoge en Libreville'],PV('6 meses')],['Con la vía en línea se paga en efectivo al llegar.'],'Gabón','01/06/2026'],
 TD:['e','Visado obligatorio','Visado en línea antes de viajar',[['En línea','Única vía con pasaporte ordinario'],PV('6 meses')],['Desde el 21/05/2026 no se acepta otro visado que el tramitado en línea.',SEG],'Chad','18/12/2026'],
 SS:['e','Visado obligatorio','Visado en embajada o en línea',[VAN,PV('6 meses')],['El pasaporte necesita 2 hojas libres.',SEG],'Sudán del Sur','28/03/2025'],
 IQ:['e','Visado obligatorio','Visado en línea antes de viajar',[['160 $','Precio aproximado'],PV('6 meses')],['Es para el Irak federal. El Kurdistán iraquí tiene su propio visado, que no vale para el resto del país.',SEG],'Irak','10/12/2026'],
 GN:['e','Visado obligatorio','Visado antes de viajar, se pide en línea',[['En línea','Plataforma de la policía de fronteras'],['Embajada','Conviene contactar antes, en Madrid']],[],'Guinea','25/11/2026'],
 IR:['v','Visado obligatorio','Visado con presolicitud en línea',[['Presolicitud','En la web oficial, con tiempo'],PV('6 meses')],['Un sello o visado de Israel en el pasaporte impide la entrada.',SEG],'Irán','10/12/2026'],
 YE:['v','Visado obligatorio','Visado antes de viajar',[VAN,PV('6 meses')],['No se expide en el aeropuerto.','Un sello o visado de Israel en el pasaporte impide la entrada.',SEG],'Yemen','05/02/2026'],
 CF:['v','Visado obligatorio','Visado antes de viajar, en la Embajada en París',[VAN,PV('6 meses')],['La vacuna de la fiebre amarilla es obligatoria.','Exteriores desaconseja viajar al país.'],'República Centroafricana','18/12/2026'],
 LY:['v','Visado obligatorio','No se emiten visados de turismo',[['Turismo','Sin visados por ahora'],PV('6 meses')],['Solo hay visados de trabajo, misión, visita o reagrupación, con invitación.',SEG],'Libia','16/11/2026'],
 CD:['v','Visado obligatorio','Visado antes de viajar, en la Embajada en Madrid',[VAN,['Fiebre amarilla','Vacuna obligatoria']],[SEG],'República Democrática del Congo','18/08/2026'],
 CG:['v','Visado obligatorio','Visado antes de viajar, en la Embajada en París',[VAN,['París','Embajada que lo tramita']],[],'República del Congo','04/07/2024'],
 ML:['v','Visado obligatorio','Visado antes de viajar',[VAN,PV('6 meses')],['No se expide en la frontera.',SEG],'Mali','30/04/2026'],
 LR:['v','Visado obligatorio','Visado antes de viajar',[VAN,PV('6 meses')],['No se puede obtener en el aeropuerto.'],'Liberia','25/03/2024'],
 NR:['v','Visado obligatorio','Visado antes de viajar',[VAN,PV('6 meses')],['Lleva billete de salida y reserva de alojamiento.'],'Nauru','15/04/2026'],
 ER:['v','Visado obligatorio','Visado antes de viajar',[VAN,PV('6 meses')],[],'Eritrea','28/02/2025'],
 NE:['v','Visado obligatorio','Visado antes de viajar, en la Embajada en Bruselas',[VAN,PV('6 meses')],['No se expide en el aeropuerto ni en la frontera.',SEG],'Níger','09/02/2026'],
 SD:['v','Visado obligatorio','Visado antes de viajar',[VAN,PV('6 meses')],['Hay que registrarse en los 3 días siguientes a la llegada.',SEG],'Sudán','28/02/2025'],
 GW:['v','Visado obligatorio','Visado antes de viajar, en la Embajada en Madrid',[VAN,PV('6 meses')],[],'Guinea-Bissau','19/03/2026'],
 AF:['v','Visado obligatorio','Visado antes de viajar',[VAN,['Frontera','No se expiden visados']],['El visado debe valer hasta el día de salida.',SEG],'Afganistán','24/04/2026'],
 KP:['v','Visado obligatorio','Visado antes de viajar',[VAN,PV('6 meses')],['Se entra desde China o Rusia: cumple también sus requisitos.'],'Corea del Norte','02/12/2026']
};
for(const d in ESR3){const [c,name,full,facts,notes,slug,f]=ESR3[d];if(!REQ.ES[d])continue;REQ.ES[d]=c;PAIR['ES-'+d]={...esExt(d,slug,f),rev:'23/12/2026',name,full,facts,notes}}

/* 30/12/2026: prórroga del régimen sin visado de Bielorrusia para 2027 */
PAIR['ES-BY']={...PAIR['ES-BY'],rev:'30/12/2026',src:[...PAIR['ES-BY'].src,['Embajada de Bielorrusia en Estonia, entrada sin visado hasta el 31/12/2027 (en ruso)','https://estonia.mfa.gov.by/ru/embassy/news/b3ba268d4dc484e6.html']]};

/* Latinoamérica, segunda tanda (23/12/2026). Cada bloque lleva su fuente oficial */
const addR=(d,src,code,list,name,full,facts,notes)=>{for(const o of list){REQ[o][d]=code;PAIR[o+'-'+d]={rev:'23/12/2026',url:src[1],urlName:new URL(src[1]).hostname.replace(/^www\./,''),src:[src],guide:null,name,full,facts,notes:notes||[]}}};
const LAT=L('AR BO CL CO CR CU DO EC SV GT GQ HN MX NI PA PY PE UY VE');
const sin=(...x)=>LAT.filter(o=>!x.includes(o));
/* Nueva Zelanda */
const NZS=['Inmigración de Nueva Zelanda, países con exención de visado (en inglés)','https://www.immigration.govt.nz/visit/what-you-need-to-visit-new-zealand/visa-waiver-countries-and-territories/'];
addR('NZ',NZS,'a',L('AR CL MX UY'),'NZeTA','Autorización electrónica NZeTA, sin visa',[['3 meses','Límite de la estancia'],['NZeTA','Se pide antes de viajar']],['Lleva billete de salida y prueba de fondos.']);
addR('NZ',NZS,'v',sin('AR','CL','MX','UY'),'Visa de visitante','Visa de visitante antes de viajar',[['Visa','Antes de viajar'],['NZeTA','No disponible con este pasaporte']]);
/* Filipinas */
const PHS=['Gobierno de Filipinas, eVisaPH: entrada sin visado (en inglés)','https://evisa.gov.ph/page/policy?l1=Non-Immigrant+Visas&amp=&l2=Free+to+enter+the+Philippines+without+Visa'];
addR('PH',PHS,'30',sin('CU'),'Entrada sin visa','Sin visa: hasta 30 días',[['30 días','Estancia inicial'],['6 meses','Vigencia del pasaporte tras la estancia']],['Necesitas billete de vuelta o de salida a otro país.']);
addR('PH',PHS,'v',['CU'],'Visa obligatoria','Visa antes de viajar',[['Visa','Antes de viajar'],['Consulado','Dónde se pide']]);
/* Singapur */
addR('SG',['Autoridad de Inmigración de Singapur, países que necesitan visado (25/11/2026, en inglés)','https://www.ica.gov.sg/information-and-e-services/entry-and-departure/entering-singapore/visa-guidelines'],'f',LAT,'Entrada sin visa','Sin visa para turismo',[['Sin visa','Tu país no está en la lista que la exige'],['3 días antes','Plazo para enviar la SG Arrival Card']],['En la frontera te asignan los días y te los envían por correo electrónico.']);
/* Vietnam. CL, CU y PA quedan fuera: pueden tener exención propia sin comprobar */
addR('VN',['Departamento de Inmigración de Vietnam, portal de la e-Visa (en inglés)','https://evisa.gov.vn/'],'e',sin('CL','CU','PA'),'e-Visa','Visa electrónica antes de viajar',[['25 $','Una entrada (50 $ entradas múltiples)'],['90 días','Validez máxima']],['La tasa no se devuelve si la deniegan.','Solo vale para los puestos fronterizos de la lista oficial.']);
/* Corea del Sur */
const KRS=['K-ETA, web oficial de Corea: países que pueden pedirla (en inglés)','https://www.k-eta.go.kr/portal/guide/viewetaalification.do'];
const KRX=['La K-ETA cuesta 10.000 wones.','Corea exime de la K-ETA a algunos países hasta el 31/12/2027. Al elegir tu nacionalidad, la web oficial avisa si el tuyo está exento.'];
addR('KR',KRS,'a',L('AR CL CR DO EC SV GT NI PA PE UY VE'),'K-ETA','Sin visa, con autorización K-ETA',[['90 días','Estancia máxima'],['K-ETA','Se pide antes de volar']],KRX);
addR('KR',KRS,'a',L('HN PY'),'K-ETA','Sin visa, con autorización K-ETA',[['30 días','Estancia máxima'],['K-ETA','Se pide antes de volar']],KRX);
addR('KR',KRS,'v',L('BO CU GQ'),'Visa obligatoria','Visa antes de viajar',[['Visa','Antes de viajar'],['K-ETA','No disponible con este pasaporte']]);
/* Malasia: páginas de sus embajadas */
const kln=(c,n)=>[`Embajada de Malasia en ${n}, requisitos para extranjeros (en inglés)`,`https://www.kln.gov.my/web/${c}/requirement_foreigner`];
const MYN=['Rellena la tarjeta de llegada digital (MDAC) en los 3 días anteriores.'];
const my=(src,code,list,n,cap)=>addR('MY',src,code,list,'Entrada sin visa','Sin visa: '+n,[[cap,'Límite de la estancia'],['MDAC','Tarjeta de llegada digital']],MYN);
my(kln('per_lima','Lima'),'90',['PE'],'menos de 90 días','90 días');
my(kln('per_lima','Lima'),'30',['BO','PA'],'menos de 30 días','30 días');
my(kln('chl_santiago','Santiago'),'30',['CL','EC'],'hasta 30 días','30 días');
my(kln('mex_mexico-city','Ciudad de México'),'30',['MX'],'hasta 30 días','30 días');
my(kln('mex_mexico-city','Ciudad de México'),'30',L('CR SV GT HN'),'hasta 1 mes','1 mes');
addR('MY',kln('arg_buenos-aires','Buenos Aires'),'90',['AR','UY'],'Permiso a la llegada','Permiso de entrada a la llegada: hasta 3 meses',[['3 meses','Estancia máxima'],['6 meses','Vigencia mínima del pasaporte']],MYN);
addR('MY',kln('arg_buenos-aires','Buenos Aires'),'30',['PY'],'Permiso a la llegada','Permiso de entrada a la llegada: hasta 1 mes',[['1 mes','Estancia máxima'],['6 meses','Vigencia mínima del pasaporte']],[...MYN,'La vacuna de la fiebre amarilla es obligatoria.']);
PAIR['AR-MY'].notes=[...MYN,'La vacuna de la fiebre amarilla es obligatoria.'];
addR('MY',kln('zaf_pretoria','Pretoria'),'v',['CO','GQ'],'Visa obligatoria','Visa antes de viajar',[['Visa','Antes de viajar'],['MDAC','Tarjeta de llegada digital']],MYN);
/* Emiratos Árabes Unidos (GQ sin comprobar) */
const AES=['Ministerio de Asuntos Exteriores de los Emiratos, exención de visado por nacionalidad (en árabe)','https://www.mofa.gov.ae/ar-AE/Visa-Exemptions-For-Non-Citizen'];
addR('AE',AES,'f',L('AR CL CO CR EC SV HN MX PY PE UY'),'Entrada sin visa','Sin visa previa para turismo',[['Sin visa','Con pasaporte ordinario'],['En la frontera','Te confirman los días de estancia']]);
addR('AE',AES,'v',L('BO CU DO GT NI PA VE'),'Visa obligatoria','Visa antes de viajar',[['Visa','Antes de viajar'],['Sin exención','Para este pasaporte']]);
/* Bolivia (DO sin comprobar: las embajadas no coinciden) */
const BOS=['Embajada de Bolivia en Ecuador, visas de turismo por grupos de países','https://www.embajadabolivia.ec/tramites/visas.html'];
addR('BO',BOS,'90',L('AR CL CO EC MX PE'),'Entrada sin visa','Sin visa: hasta 90 días al año',[['90 días','Máximo por año natural'],['Fiebre amarilla','Certificado para zonas tropicales']]);
addR('BO',BOS,'v',L('CU SV GT GQ HN NI'),'Visa de turismo','Visa de turismo antes de viajar',[['30 días','Por entrada, prorrogables hasta 90 al año'],['0 $','Trámite gratuito en el consulado']],['Tu país está en el Grupo II: visa sin consulta previa a Bolivia.']);
addR('BO',['Embajada de Bolivia en Londres, visas por grupos de países','https://bolivianembassy.co.uk/visa-grupos-1-2-3/'],'f',L('CR PA PY UY VE'),'Entrada sin visa','Sin visa para turismo',[['Sin visa','Tu país está en el Grupo I'],['6 meses','Vigencia mínima del pasaporte']],['En zonas tropicales piden el certificado de la fiebre amarilla.']);
/* República Dominicana */
const DOS=['Consulado General de la República Dominicana (EE. UU.), listado de países y condiciones de visado','https://consulatedrwest.gob.do/en/listado-de-paises-y-condiciones-de-visado'];
addR('DO',DOS,'f',L('AR CL EC PE UY'),'Entrada sin visa','Sin visa ni tarjeta de turista',[['Sin visa','Para turismo'],['En la frontera','Te confirman los días de estancia']]);
addR('DO',DOS,'f',L('BO CO CR SV GT HN NI PA PY'),'Entrada sin visa','Sin visa, con tarjeta de turista',[['Sin visa','Para turismo'],['Tarjeta de turista','Suele ir incluida en el billete de avión']]);
addR('DO',DOS,'v',L('CU GQ VE'),'Visa obligatoria','Visa antes de viajar',[['Visa','Antes de viajar'],['Consulado','Dónde se pide']]);
/* Cuba: consulados que publican el trámite */
const cub=(o,p,facts,notes)=>addR('CU',[`Consulado de Cuba en ${nm(o)}, servicios consulares`,`https://misiones.cubaminrex.cu/es/${p}/servicios-consulares`],'e',[o],'e-Visa de turista','Visa de turista electrónica',facts,notes);
const CU90=['90 días','Prorrogables otros 90'],CUD='Completa también el formulario D’Viajeros antes de viajar.';
cub('PE','peru',[CU90,['1 año','Plazo para usar la visa']],[CUD,'Vale para una sola entrada.']);
cub('SV','el-salvador',[CU90,['Una entrada','Por cada visa']],[]);
cub('HN','honduras',[['e-Visa','Se solicita en línea'],['Con cita','Se paga en el consulado']],['Al consulado hay que llevar copia del pasaporte y del billete.']);
cub('UY','uruguay',[['e-Visa','Se solicita en línea'],['Antes de viajar','Debe estar concedida']],[]);
cub('MX','mexico',[['En línea','Visa de turista'],['Antes de viajar','Debe estar concedida']],[]);
addR('CU',['Consulado de Cuba en República Dominicana, requisitos para viajar como turista','https://misiones.cubaminrex.cu/es/republica-dominicana/servicios-consulares'],'v',['DO'],'Visa de turista','Visa de turista antes de viajar',[['Visa','Antes de viajar'],['6 meses','Vigencia mínima del pasaporte']],['Piden billete de vuelta y seguro médico que cubra Cuba.']);
/* Indonesia: solo los países de la lista de la e-VOA */
addR('ID',['Inmigración de Indonesia, países con visado electrónico a la llegada (en inglés)','https://www.imigrasi.go.id/faq/visa?lang=en-US'],'o',L('AR CL EC GT MX VE'),'e-VOA','Visa a la llegada, también en línea',[['e-VOA','Se puede pedir antes de volar'],['6 meses','Vigencia mínima del pasaporte']],['Necesitas billete de vuelta o de salida a otro país.']);
/* Japón */
addR('JP',['Embajada de Japón en Colombia, preguntas frecuentes sobre visas','https://www.colombia.emb-japan.go.jp/itpr_es/preguntasvisas.html'],'v',['CO'],'Visa de corta estadía','Visa de corta estadía antes de viajar',[['0 $','Gratis para colombianos'],['13 días hábiles','Tiempo de estudio']],['Se pide con cita, desde 3 meses antes del viaje. Permite hasta 90 días.']);
addR('JP',['Embajada de Japón en Ecuador, trámite de visa (25/09/2026)','https://www.ec.emb-japan.go.jp/itpr_es/consular_es_Visas.html'],'v',['EC'],'Visa obligatoria','Visa antes de viajar',[['101 $','Visa de una entrada'],['1 o 2 semanas','Tiempo de trámite']],['Pide la cita unos 4 meses antes: los cupos son limitados.','El pasaporte debe valer 6 meses desde la fecha del viaje.']);
addR('JP',['Embajada de Japón en Venezuela, solicitud de visa (01/07/2026)','https://www.ve.emb-japan.go.jp/itpr_es/05_visa.html'],'v',['VE'],'Visa obligatoria','Visa antes de viajar',[['90 días','Estancia máxima'],['2 o 3 días hábiles','Tiempo de trámite habitual']],['La visa vale 3 meses desde su emisión.']);
addR('JP',['Ministerio de Asuntos Exteriores de Japón, exención de visado (en inglés)','https://www.mofa.go.jp/j_info/visit/visa/short/novisa.html'],'v',L('BO CU GQ NI'),'Visa obligatoria','Visa antes de viajar',[['Visa','Antes de viajar'],['Sin exención','Para este pasaporte']]);
/* Turquía */
addR('TR',TRS,'e',['DO'],'e-Visa','Visa electrónica o a la llegada',[['3 meses','Validez, entradas múltiples'],['En línea','También a la llegada o en consulado']],['La web oficial es evisa.gov.tr.']);
addR('TR',TRS,'v',['GQ'],'Visa obligatoria','Visa antes de viajar',[['Visa','Antes de viajar'],['30 días','e-Visa si cumples las condiciones']],['La e-Visa solo es posible con visa o residencia vigente de Schengen, EE. UU., Reino Unido o Irlanda.']);
/* Latinoamérica, tercera tanda (26/12/2026): un organismo oficial por destino, leído país por país */
let RVN='26/12/2026';
const addN=(d,src,code,list,name,full,facts,notes)=>{addR(d,src,code,list,name,full,facts,notes);for(const o of list)PAIR[o+'-'+d].rev=RVN};
const libre=(d,src,n,list,facts,notes,cap)=>addN(d,src,''+n,list,'Entrada sin visa','Sin visa: hasta '+n+' días',[[n+' días',cap||'Máximo por visita'],...facts],notes);
/* Hong Kong */
const HKS=['Departamento de Inmigración de Hong Kong, requisitos de visado por país (22/09/2026, en inglés)','https://www.immd.gov.hk/eng/services/visas/visit-transit/visit-visa-entry-permit.html'],HKF=[['Hong Kong','No sirve para entrar en China continental']],HKN=['China continental tiene sus propias reglas: consúltalas aparte si vas a cruzar la frontera.'];
libre('HK',HKS,90,L('AR CL CO EC MX UY VE'),HKF,HKN);
addN('HK',HKS,'90',['ES'],'Entrada sin visado','Sin visado: hasta 90 días',[['90 días','Máximo por visita'],...HKF],HKN);
libre('HK',HKS,30,L('BO CR DO SV GT HN NI PA PY PE'),HKF,HKN);
libre('HK',HKS,14,['GQ'],HKF,HKN);
addN('HK',HKS,'v',['CU'],'Visa obligatoria','Visa antes de viajar',[['Visa','Antes de viajar'],['Tránsito','Exento si es directo y no sales del aeropuerto']],HKN);
/* Taiwán */
const TWS=['Oficina de Asuntos Consulares de Taiwán, entrada sin visado (17/07/2026, en inglés)','https://www.boca.gov.tw/cp-149-4486-7785a-2.html'],TWF=[['6 meses','Vigencia mínima del pasaporte']],TWN=['Necesitas billete de vuelta o de salida con plaza confirmada.','La estancia no se puede prorrogar.'];
libre('TW',TWS,90,L('CL GT HN PY'),TWF,TWN);
libre('TW',TWS,30,['DO'],TWF,TWN);
addN('TW',TWS,'v',sin('CL','GT','HN','PY','DO'),'Visa obligatoria','Visa antes de viajar',[['Visa','Antes de viajar'],['Sin exención','Tu país no está en la lista de entrada sin visado']]);
/* Serbia: una página oficial por país */
const RSP={AR:'argentina',BO:'bolivija',CL:'cile',CO:'kolumbija',CR:'kostarika',CU:'kuba',DO:'dominikanska-republika',EC:'ekvador',SV:'el-salvador',GQ:'ekvatorijalna-gvineja',GT:'gvatemala',HN:'honduras',MX:'meksiko',NI:'nikaragva',PA:'panama',PY:'paragvaj',PE:'peru',UY:'urugvaj',VE:'venecuela'};
const rss=o=>['Ministerio de Asuntos Exteriores de Serbia, régimen de visados para '+nm(o)+' (en inglés)','https://www.mfa.gov.rs/en/citizens/travel-serbia/visa-regime/'+RSP[o]];
for(const o of L('AR CL CR MX PA PE UY VE'))libre('RS',rss(o),90,[o],[['6 meses','Periodo en el que cuentan esos días']],['Serbia no es Schengen: los días que pases allí no cuentan para los 90 de Schengen.'],'Estancia máxima');
for(const o of L('CO PY'))libre('RS',rss(o),30,[o],[['1 año','Periodo en el que cuentan esos días']],['Serbia no es Schengen: los días que pases allí no cuentan para los 90 de Schengen.'],'Estancia máxima');
for(const o of L('BO CU DO EC SV GQ GT HN NI'))addN('RS',rss(o),'v',[o],'Visa obligatoria','Visa antes de viajar',[['Visa','Antes de viajar'],['Pasaporte ordinario','Sin exención para tu país']],o==='CU'?['Además de la visa, en la frontera piden documentos propios para cubanos, como una carta de invitación ante notario: están en la página oficial.']:[]);
/* Jamaica */
const JMS=['PICA, inmigración de Jamaica, requisitos de visado por país (en inglés)','https://www.pica.gov.jm/immigration/entry-visa-requirements'],JMF=[['Turismo','Motivo del viaje']],JMY=['Piden el certificado de vacuna de la fiebre amarilla.'];
libre('JM',JMS,180,['DO'],JMF);
libre('JM',JMS,90,L('CL MX'),JMF);
libre('JM',JMS,30,L('AR CO CR EC SV GT PA UY VE'),JMF);
libre('JM',JMS,30,L('BO PY PE'),[['Fiebre amarilla','Certificado de vacunación obligatorio']],JMY);
addN('JM',JMS,'v',['HN'],'Visa, con excepción','Visa, salvo que tengas la de EE. UU., Canadá, Reino Unido o Schengen',[['30 días','Sin visa de Jamaica si tienes una de esas cuatro'],['Visa','En los demás casos, antes de viajar']]);
addN('JM',JMS,'v',L('CU GQ NI'),'Visa obligatoria','Visa antes de viajar',[['Visa','Antes de viajar'],['Pasaporte ordinario','Sin exención para tu país']]);
/* Irlanda */
const IES=['Gobierno de Irlanda, nacionalidades con y sin visado (12/05/2025, en inglés)','https://assets.ireland.ie/documents/List_of_Visa_Required_Non_Visa_Required_Nationalities_-_May_2025.pdf'],IEN=['Irlanda no es Schengen: una visa Schengen no sirve para entrar.'];
addN('IE',IES,'f',L('AR CL CR SV GT MX NI PA PY UY'),'Entrada sin visa','Sin visa para turismo',[['Sin visa','Tu país está en la lista de exentos'],['En la frontera','Te confirman los días de estancia']],IEN);
addN('IE',IES,'v',L('BO CO CU DO EC GQ HN PE VE'),'Visa obligatoria','Visa antes de viajar',[['Visa','Antes de viajar'],['No es Schengen','La visa Schengen no sirve']],IEN);
/* Bahamas */
const BSS=['Departamento de Inmigración de Bahamas, requisitos de visado por país (en inglés)','https://www.immigration.gov.bs/entry-requirements/before-your-arrival/'];
libre('BS',BSS,90,L('AR BO CL CO CR EC SV GT HN MX NI PA PY PE UY VE'),[['Turismo','El agente de frontera fija los días']],['La norma dice hasta 3 meses.'],'Hasta 3 meses');
addN('BS',BSS,'v',['DO'],'Visa, con excepción','Visa, salvo con visa o residencia de EE. UU., Canadá, Reino Unido o Schengen',[['3 meses','Sin visa de Bahamas si tienes una de esas'],['6 meses','Vigencia que le debe quedar a esa visa o residencia']],['La excepción por residencia solo vale para la permanente.']);
addN('BS',BSS,'v',L('CU GQ'),'Visa obligatoria','Visa antes de viajar',[['Visa','Antes de viajar'],['e-Visa','Se pide al Ministerio de Exteriores de Bahamas']]);
/* Tailandia */
const THS=['Embajada de Tailandia en Doha, lista completa de exenciones (16/09/2026, en inglés)','https://doha.thaiembassy.org/en/publicservice/tourist-visa-exemption-visa-on-arrival'];
libre('TH',THS,90,L('AR CL PE'),[['20.000 THB','Dinero que pueden pedirte por persona']],['Por tierra o mar solo se puede entrar así 2 veces al año.','Rellena antes la tarjeta digital de llegada (TDAC).']);
addN('TH',THS,'e',sin('AR','CL','PE'),'e-Visa','Visa electrónica antes de viajar',[['e-Visa','Se pide en thaievisa.go.th'],['15/09/2026','Desde entonces ya no hay exención de 60 días']],['Tampoco hay visa a la llegada para tu pasaporte.','Rellena antes la tarjeta digital de llegada (TDAC).']);
/* Kenia */
const KES=['Gobierno de Kenia, quién necesita la eTA (en inglés)','https://etakenya.go.ke/how-to-apply'];
addN('KE',KES,'a',sin('GQ'),'eTA de Kenia','Autorización electrónica de viaje (eTA)',[['3 días','Hábiles, tiempo habitual de tramitación'],['6 meses','Vigencia mínima del pasaporte']],['La necesitan todos los viajeros, también los bebés.','Lleva reserva de alojamiento y el itinerario de ida y vuelta.']);
libre('KE',KES,60,['GQ'],[['Sin eTA','Tu país está exento']]);
/* Maldivas */
addN('MV',['Inmigración de Maldivas, visado de turista a la llegada (en inglés)','https://www.immigration.gov.mv/visa/tourist-visa'],'o',LAT,'Visa a la llegada','Visa de turista a la llegada, sin trámite previo',[['A la llegada','Para todas las nacionalidades'],['96 horas','Antes del vuelo: Traveller Declaration, gratis']],['Lleva billete de vuelta y hotel reservado.','El pasaporte debe ser de lectura mecánica.','Si llegas desde un país con fiebre amarilla, piden el certificado de vacuna.']);


/* Latinoamérica, cuarta tanda (27/12/2026) */
RVN='27/12/2026';
/* Nicaragua: norma nueva desde el 16/02/2026 */
const NIS=['Migración de Nicaragua, Disposición 002-2026, publicada por el INAC (18/02/2026)','https://www.inac.gob.ni/cambio-de-categorias-migratorias-de-visa-para-ingresar-a-nicaragua/'];
addN('NI',NIS,'f',L('AR BO CL CR DO EC SV GT HN PA PY UY'),'Entrada sin visa','Sin visa (libre visado)',[['Sin visa','Tu país está en la lista de exentos'],['16/02/2026','Desde cuándo rige esta lista']],['La norma no fija los días: te los confirman en la frontera.']);
addN('NI',NIS,'v',L('CO CU GQ MX PE VE'),'Visa consultada','Visa consultada antes de viajar',[['Categoría C','La autoriza Migración de Nicaragua'],['16/02/2026','Desde cuándo es obligatoria']],['Una norma de febrero de 2026 cambió la lista: no te fíes de páginas anteriores a esa fecha.']);
PAIR['CO-NI'].notes=['Los raizales nacidos en San Andrés, Providencia y Santa Catalina conservan el libre visado.',...PAIR['CO-NI'].notes];
/* El Salvador: buscador oficial por nacionalidad y pasaporte */
const SVS=['Ministerio de Relaciones Exteriores de El Salvador, buscador de visas por nacionalidad','https://rree.gob.sv/visas/'];
addN('SV',SVS,'f',L('AR BO CL CO CR DO EC MX PA PY PE UY'),'Entrada sin visa','Sin visa con pasaporte ordinario',[['Categoría A','Exento de visa'],['En la frontera','Te confirman los días de estancia']]);
addN('SV',SVS,'v',L('CU GQ VE'),'Visa consular, con excepción','Visa, salvo con visa vigente de EE. UU., Canadá o Schengen',[['Categoría B','Visa que da el consulado'],['Exento','Con visa vigente de EE. UU., Canadá o Schengen']],['Aunque estés exento por tener una de esas visas, pasa antes por el consulado: te ponen un sello en el pasaporte.','También puede cambiar tu caso si resides legalmente en un país exento.']);
/* Sudáfrica */
const ZAS=['Ministerio de Exteriores de Sudáfrica, países exentos de visado (en inglés)','https://dirco.gov.za/canberra/visa-countries/'],ZAM=['Embajada de Sudáfrica en México, información sobre visas (en inglés)','https://dirco.gov.za/mexico/visa-info/'];
libre('ZA',ZAS,90,L('AR CL EC PA PY UY VE'),[['Tránsito','También exento']]);
libre('ZA',ZAS,30,L('BO CR PE'),[['Tránsito','También exento']]);
addN('ZA',ZAS,'v',L('CO CU DO GQ'),'Visa obligatoria','Visa de visitante antes de viajar',[['Visa','Antes de viajar'],['Pasaporte ordinario','Sin exención para tu país']]);
addN('ZA',ZAM,'v',L('SV GT HN NI'),'Visa obligatoria','Visa de visitante antes de viajar',[['47 $','Tasa de la visa, más la comisión del banco'],['10 días hábiles','Tiempo de trámite'],['90 días','Estancia máxima']],['La tramita la Embajada de Sudáfrica en México.','Puede emitirse hasta 3 meses antes del viaje.']);
for(const o of L('SV GT HN NI'))PAIR[o+'-ZA'].src=[ZAM,ZAS];
addN('ZA',ZAM,'a',['MX'],'ETA de Sudáfrica','Autorización electrónica (ETA) o visa',[['ETA','Si llegas a Johannesburgo (O. R. Tambo o Lanseria) o Ciudad del Cabo'],['0 $','La visa, gratis para mexicanos'],['10 días hábiles','Tiempo de trámite de la visa']],['Si llegas por tierra o en crucero necesitas la visa de visitante.','La ETA se pide en eta.dha.gov.za. Una vez solicitada, ya no puedes pedir la visa en la embajada en Ciudad de México.']);
/* Pasaporte ecuatoriano: listado de su Cancillería, solo donde coincide con nuestros datos */
const ECS=['Cancillería del Ecuador, países que no requieren visa a los ecuatorianos (05/08/2025)','https://www.cancilleria.gob.ec/2020/07/13/listado-de-paises-que-no-requieren-visa-a-los-ciudadanos-ecuatorianos/'],ECN='El listado oficial es de agosto de 2025: confírmalo con el consulado del destino antes de comprar.';
for(const [d,n] of Object.entries({BR:90,HN:90,VE:90,RU:90,BB:90,GE:90,QA:30,BY:30,KZ:30,TJ:30,DM:21,OM:14}))libre(d,ECS,n,['EC'],[['Turismo','Con pasaporte ordinario']],[ECN]);
PAIR['EC-KZ'].notes.unshift('Kazajistán está implantando la autorización QazETA: comprueba si ya te la piden.');
for(const d of L('AM GD GY HT VC'))addN(d,ECS,'f',['EC'],'Entrada sin visa','Sin visa con pasaporte ordinario',[['Sin visa','Para turismo'],['En la frontera','Te confirman los días de estancia']],[ECN]);
for(const d of L('BH BI KH KM JO MG MW MU MH NA NP RW WS LC TZ TL ZM ZW'))addN(d,ECS,'o',['EC'],'Visa a la llegada','Visa a la llegada',[['A la llegada','Con pasaporte ordinario'],['Antes de volar','Confirma el precio y los días']],[ECN]);

const ICO={
 vac:'<path d="M17 3l4 4M19 5l-3 3M9 7l8 8M15 6l3 3-8.5 8.5H6.5v-3zM6.5 17.5L3 21M10 10l2 2M8 12l2 2"/>',
 cash:'<rect x="2.5" y="6" width="19" height="12" rx="2"/><circle cx="12" cy="12" r="2.6"/><path d="M6 9.5v5M18 9.5v5"/>',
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
/* Datos prácticos por destino (src/viaje.json): [moneda, código, vacuna, validez del pasaporte, consejo de dinero].
   Vacuna, pasaporte y dinero: recomendaciones de viaje del Ministerio de Exteriores de España, leídas país por país el 23/12/2026. Moneda: ISO 4217. Vacío = la fuente no lo dice y no se muestra. */
const VIAJE=window.VICTYC_VIAJE||{};const VJ_REV='23/12/2026';
const VJ_V={'0':['Ninguna obligatoria','Según el dato para viajeros desde España'],O:['Fiebre amarilla','Obligatoria. Lleva el certificado internacional'],R:['Fiebre amarilla, según de dónde vengas','Certificado si llegas de un país con riesgo o haces escala en él'],
 F:['Fiebre amarilla, según de dónde vengas','Certificado si llegas de un país donde hay fiebre amarilla'],S:['Fiebre amarilla, si llegas de África o Sudamérica','Lleva el certificado internacional'],C:['Fiebre amarilla y cólera, según de dónde vengas','Si llegas de un país donde existen'],E:['Ninguna, salvo epidemia','Certificado si vienes de un país con epidemia declarada'],
 Q:['Fiebre amarilla: pueden pedirla','Se recomienda llevar el certificado'],B:['Fiebre amarilla, recomendada','Depende de la zona que visites'],Z:['Sarampión','Obligatoria de los 6 meses a los 62 años'],P:['Fiebre amarilla, según de dónde vengas','Si llegas de Brasil, Bolivia, Perú o Venezuela'],T:['Fiebre amarilla','No se exige en vuelo directo desde Europa']};
const VJ_P={'6':['6 meses de validez','Comprueba la fecha antes de comprar el vuelo'],'3':['3 meses de validez','Comprueba la fecha antes de comprar el vuelo'],'1':['1 mes tras la salida','Validez mínima después de tu viaje'],e:['Válido todo el viaje','No piden meses extra']};
const VJ_N={BH:'Bahréin',BD:'Bangladesh',KR:'Corea',GW:'Guinea-Bissau',KZ:'Kazajstán',MW:'Malawi',MM:'Myanmar',CZ:'República Checa',CG:'República del Congo',VA:'Santa Sede',TL:'Timor Oriental',BS:'Bahamas ',HK:'China',MO:'China'};
const vjUrl=d=>'https://www.exteriores.gob.es/es/ServiciosAlCiudadano/Paginas/Detalle-recomendaciones-de-viaje.aspx?trc='+encodeURIComponent(VJ_N[d]||nm(d)).replace(/%20/g,'+');
function viajeBox(o,d,h){
 const x=VIAJE[d];if(!x||o===d)return '';const [cur,code,v,p,tip]=x;const c=[['cash','Moneda',cur,code]];
 if(p&&o&&!(EU.has(o)&&(EU.has(d)||SCH.has(d))))c.push(['pas','Pasaporte',VJ_P[p][0],o==='ES'?VJ_P[p][1]:'Lo que piden a los españoles. Confírmalo para el tuyo']);
 if(v)c.push(['vac','Vacunas',...VJ_V[v]]);
 if(tip)c.push(['pay','Dinero',tip,'']);
 if(d==='XK'||d==='MO')return '';const one=c.length<2;
 return `<h2 class="h2s">${h||'Prepara el viaje'}</h2><ul class="vj">${c.map(([k,l,b,s])=>`<li><i>${ico(k)}</i><div><small>${l}</small><b${l==='Dinero'?' class="t"':''}>${esc(b)}</b>${s?`<span>${esc(s)}</span>`:''}</div></li>`).join('')}</ul><p class="src vjs">${one?'Avisos de seguridad y sanidad':'Fuente'}: <a href="${vjUrl(d)}" rel="noopener">Ministerio de Exteriores de España</a>, consultado el ${VJ_REV}.${one?'':` Ahí tienes también los avisos de seguridad de ${esc(nm(d))}.`}</p>`}
const STEPS={
 a:['pas|Pasaporte en vigor|Válido todo el viaje','web|Solo en la web oficial|Las intermediarias cobran más','pay|Paga la tasa|Guarda el justificante','ok|Espera el sí|Antes de comprar nada','go|Viaja con ese pasaporte|El mismo de la solicitud'],
 e:['web|Portal oficial|Desconfía de otras webs','doc|Pasaporte, foto y datos|Lo que pida el formulario','pay|Paga la tasa|Guarda el justificante','ok|Llévalo contigo|Impreso o en el móvil'],
 o:['web|Confirma dónde|Aeropuertos y fronteras','pay|Lleva la tasa|En la forma de pago que acepten','doc|Ten a mano|Vuelta, alojamiento y dinero'],
 v:['doc|Elige tu visado|Turismo, negocios, estudios…','web|Embajada o consulado|Y su lista de documentos','pay|Cita y tasa|Presenta la solicitud','ok|Espera el visado|Billetes, después'],
 f:['pas|Pasaporte en vigor|Algunos piden meses extra','cal|Cuenta los días|No te pases del máximo','doc|Ten a mano|Vuelta, alojamiento y dinero','web|Registro previo|Mira si hace falta'],
 n:['no|Entrada no permitida|Según los datos actuales','web|Consulta antes|Embajada y tu Ministerio de Exteriores'],
 sv:['web|Consulado del destino|Si son varios, el de más días','cal|De 6 meses a 15 días antes|Casi siempre con cita','doc|Seguro de 30.000 €|Más medios, alojamiento y vuelta','ok|90 € y 15 días|Tasa y plazo de respuesta']
};

const GUIDES=[
 {id:"cuanto-cuesta-visa-americana",rev:"28/12/2026",t:"Cuánto cuesta la visa americana en 2026 y 2027: 185 dólares",d:"La tasa oficial es de 185 dólares por persona. La cita no se paga aparte. Tabla de precios por tipo de visa y los cobros extra que pueden sumarse.",r:["MX-US","CO-US","PE-US","EC-US","AR-US"],
  b:`<p>El trámite de la visa americana de turismo o negocios (B1/B2) cuesta <strong>185 dólares por persona</strong>. Es la tasa de solicitud, que el sistema oficial llama arancel MRV, y la pagan también los <strong>niños</strong>, con una excepción para los mexicanos menores de 15 años. La cifra es la que publica el <strong>Departamento de Estado de Estados Unidos</strong>.</p>
<div class="note"><b>En resumen</b>Agendar la cita <strong>no tiene un costo aparte</strong>: va incluida en los 185 dólares. Quien te cobre «por la cita» es un intermediario, no el consulado.</div>
<h2>Precio según el tipo de visa</h2>
<table class="tbl"><thead><tr><th>Tasa</th><th>Tipos de visa</th></tr></thead><tbody>
<tr><td><strong>185 USD</strong></td><td>B (turismo, negocios, tratamiento médico), C (tránsito), D (tripulación), F y M (estudiantes), I (periodistas), J (intercambio)</td></tr>
<tr><td><strong>205 USD</strong></td><td>H (trabajo temporal), L (traslado dentro de la empresa), O, P, Q y R</td></tr>
<tr><td><strong>265 USD</strong></td><td>K (prometido o cónyuge de ciudadano estadounidense)</td></tr>
<tr><td><strong>315 USD</strong></td><td>E1, E2 y E3 (tratados e inversión)</td></tr>
</tbody></table>
<h2>Cuánto paga una familia</h2><table class="tbl"><thead><tr><th>Quién viaja</th><th>Total</th></tr></thead><tbody>
<tr><td>1 persona</td><td><strong>185 USD</strong></td></tr>
<tr><td>Pareja</td><td><strong>370 USD</strong></td></tr>
<tr><td>Pareja y 2 niños</td><td><strong>740 USD</strong></td></tr>
<tr><td>Pareja y 2 niños mexicanos con la tasa reducida</td><td><strong>400 USD</strong></td></tr>
</tbody></table>
<h2>Mexicanos menores de 15 años: 15 dólares</h2><p>Pueden pagar una tasa reducida de <strong>15 dólares</strong> por la visa de visitante (B1/B2) si al menos uno de los padres o el tutor legal es mexicano y cumple una de estas condiciones:</p><ul><li>Pide su visa de visitante <strong>al mismo tiempo</strong>.</li><li>Ya tiene una visa de visitante con <strong>10 años de validez</strong>.</li></ul><p>Esa visa vale 10 años o hasta que el menor cumpla 15, lo que ocurra primero. Con la tasa completa de 185, vale 10 años enteros. Después de pagar la reducida <strong>no se puede cambiar</strong> a la completa abonando la diferencia.</p>
<h2>Lo que tienes que saber antes de pagar</h2><ul><li><strong>No se devuelve</strong>, tampoco si te niegan la visa, y no se puede pasar a otra persona.</li><li>Sirve para <strong>una sola solicitud</strong> y vence a los <strong>365 días</strong> del pago.</li><li>Solo vale en el país donde la pagaste.</li><li>Si el pago vence antes de tu cita, la cita <strong>sigue en pie</strong>. Pero si la cancelas, la cambias o faltas, pagas otra vez. Mira la fecha en tu cuenta, en «Recibo de pago».</li><li>Puedes cancelar o reprogramar la cita en el mismo país sin pagar de nuevo.</li><li>Si pagas en efectivo, el pago tarda unos días hábiles en registrarse antes de poder agendar.</li></ul>
<h2>Pagos que pueden sumarse</h2>
<details class="acc2" open><summary>Cita prioritaria de pago: 750 dólares</summary><p>Es opcional y solo existe en ciertos países: adelanta la entrevista de una visa B a los siguientes 10 días laborables. Es un programa temporal, aprobado <strong>hasta el 31/12/2026</strong>: antes de contar con ella en 2027, mira si sigue en el sistema de citas. No garantiza la visa. Está explicada en la <a href="#guia-cita-visa-americana">guía de la cita</a>.</p></details>
<details class="acc2"><summary>Arancel de reciprocidad</summary><p>Según tu nacionalidad y el tipo de visa, puede cobrarse un arancel adicional al emitir la visa. Se consulta por país en la <a href="https://travel.state.gov/content/travel/en/us-visas/Visa-Reciprocity-and-Civil-Documents-by-Country.html" rel="noopener">tabla de reciprocidad</a> del Departamento de Estado.</p></details>
<details class="acc2"><summary>Arancel SEVIS, solo estudiantes e intercambio</summary><p>Quien pide una visa F, M o J paga además el arancel SEVIS, por separado, y debe presentar el comprobante antes de que le emitan la visa.</p></details>
<details class="acc2"><summary>«Visa integrity fee»: 250 dólares</summary><p>Una ley de EE. UU. de 2025 prevé esta tasa adicional. A 29/12/2026 la página oficial de tasas del Departamento de Estado no la incluye y no hay fecha oficial de inicio. Antes de la entrevista, mira la web de tu embajada por si la pide. <a href="#guia-visa-integrity-fee">Qué es, quién la pagaría y si ya se cobra</a>.</p></details>
<h2>Si tienes pasaporte de España o de Chile</h2><p>No necesitas visa para turismo o negocios, sino la autorización ESTA, que es más barata: mira <a href="#guia-esta-precio">cuánto cuesta el ESTA</a>.</p>
<h2>¿Y el formulario DS-160?</h2><p>Llenar el <a href="#guia-ds-160">DS-160</a> es gratis. Se paga solo la tasa de solicitud.</p>
<h2>Por país</h2><p>Cómo y dónde se paga cambia según el país: <a href="#guia-visa-americana-mexico">México</a>, <a href="#guia-visa-americana-colombia">Colombia</a>, <a href="#guia-visa-americana-peru">Perú</a> y <a href="#guia-visa-americana-ecuador">Ecuador</a>.</p>
<h2>Preguntas frecuentes</h2>
<details class="acc2"><summary>¿Cuánto cuesta la cita para la visa?</summary><p>Nada aparte. La cita se agenda después de pagar la tasa de 185 dólares, sin otro cobro.</p></details>
<details class="acc2"><summary>¿Los niños pagan lo mismo?</summary><p>Sí, salvo los mexicanos menores de 15 años que cumplan las condiciones de la tasa reducida de 15 dólares.</p></details>
<details class="acc2"><summary>Me negaron la visa. ¿Me devuelven el dinero?</summary><p>No. La tasa se paga por tramitar la solicitud, se emita o no la visa. <a href="#guia-visa-americana-negada">Qué hacer si te la negaron</a>.</p></details>`,
  s:[["Departamento de Estado de EE. UU., aranceles de visa (sistema oficial de citas, México)","https://ais.usvisa-info.com/es-mx/niv/information/fee"],["Anuncios del sistema oficial de citas, vencimiento del pago","https://ais.usvisa-info.com/es-mx/niv/information/announcements"],["Aranceles de visa en Perú","https://ais.usvisa-info.com/es-pe/niv/information/fee"],["Departamento de Estado de EE. UU., tasas de visado","https://travel.state.gov/content/travel/en/us-visas/visa-information-resources/fees/fees-visa-services.html"]]},
 {id:"visa-integrity-fee",rev:"29/12/2026",t:"Visa integrity fee: qué es la tasa de 250 dólares y si ya se cobra",d:"Una ley de EE. UU. añade al menos 250 dólares a cada visa aprobada. No hay fecha oficial de inicio. Quién la pagaría, quién no y cuánto costaría la visa en 2027.",r:["MX-US","CO-US","PE-US","EC-US","AR-US"],
  b:`<p>La «visa integrity fee» es una tasa extra de <strong>al menos 250 dólares</strong> para quien reciba una visa de no inmigrante de Estados Unidos, incluida la de turismo. Está en una ley de julio de 2025, pero <strong>el Gobierno no ha publicado una fecha de inicio</strong>.</p>
<div class="note"><b>A 29/12/2026</b>La página oficial de tasas del Departamento de Estado <strong>no la incluye</strong>: la visa B1/B2 sigue en <strong>185 dólares</strong>.</div>
<h2>¿Ya se cobra?</h2><p>No hay una confirmación oficial. Esto es lo que dice cada fuente:</p>
<table class="tbl"><thead><tr><th>Fuente</th><th>Qué dice</th></tr></thead><tbody>
<tr><td>Ley de EE. UU. (8 U.S.C. 1806)</td><td>La tasa existe y se paga al emitir la visa</td></tr>
<tr><td>Departamento de Estado, página de tasas</td><td>No aparece</td></tr>
<tr><td>Servicio de Investigación del Congreso, 09/10/2026</td><td>No pudo verificar que se esté aplicando</td></tr></tbody></table>
<p>Mira la web de tu embajada antes de la entrevista y no pagues esta tasa a intermediarios.</p>
<h2>Costo de la visa americana en 2027</h2><p>Hoy pagas <strong>185 dólares</strong>. Si empieza a cobrarse la tasa nueva, serían <strong>435 o más</strong> por persona.</p>
<table class="tbl"><thead><tr><th>Concepto</th><th>Importe</th><th>Cuándo se paga</th></tr></thead><tbody>
<tr><td>Tasa de solicitud B1/B2</td><td><strong>185 $</strong></td><td>Antes de la cita. No se devuelve</td></tr>
<tr><td>Visa integrity fee, si te la cobran</td><td><strong>250 $ o más</strong></td><td>Cuando te aprueban la visa</td></tr>
<tr><td><strong>Total con las dos</strong></td><td><strong>435 $ o más</strong></td><td></td></tr></tbody></table>
<p>Según el tipo de visa y para una familia:</p>
<table class="tbl"><thead><tr><th>Tipo de visa</th><th>Hoy</th><th>Con la tasa nueva</th></tr></thead><tbody>
<tr><td>Turismo, estudios, intercambio, tránsito</td><td>185&nbsp;$</td><td>435&nbsp;$ o más</td></tr>
<tr><td>Trabajo temporal (H, L, O, P)</td><td>205&nbsp;$</td><td>455&nbsp;$ o más</td></tr>
<tr><td>Una pareja con 2 hijos, de turismo</td><td>740&nbsp;$</td><td>1.740&nbsp;$ o más</td></tr></tbody></table>
<p>Todos los precios de hoy, en <a href="#guia-cuanto-cuesta-visa-americana">cuánto cuesta la visa americana</a>.</p>
<p>Los 250 dólares eran el mínimo para el año fiscal 2025. La ley manda subirlos cada año con la inflación, así que la cifra final puede ser algo más alta.</p>
<h2>Quién la pagaría y quién no</h2><ul><li><strong>Sí:</strong> quien reciba una visa de no inmigrante: turismo, estudios, intercambio o trabajo temporal. La ley no permite rebajas ni exenciones, tampoco para niños.</li><li><strong>No, si te <a href="#guia-visa-americana-negada">niegan la visa</a>:</strong> se cobra al emitirla. Lo que pierdes es la tasa de 185 dólares.</li><li><strong>No, si viajas con <a href="#guia-esta-precio">ESTA</a>:</strong> pasaportes de España y Chile, porque no se emite una visa.</li><li><strong>No, si ya tienes visa vigente:</strong> la tasa va ligada a la emisión de una nueva.</li></ul>
<h2>¿Se puede recuperar?</h2><p>La ley dice que el Gobierno <strong>puede</strong> devolverla, no que esté obligado. Solo cuando la visa haya caducado, si cumpliste todas sus condiciones, no trabajaste sin permiso y saliste del país como tarde <strong>5 días</strong> después del último día de validez, sin pedir una prórroga. También si dentro del plazo te concedieron una prórroga o la residencia. Todavía no hay un trámite publicado para pedirla.</p>
<h2>Qué hacer ahora</h2><ul><li>Calcula tu viaje con <strong>250 dólares más por persona</strong>, por si acaso.</li><li>Si vas a pedir la visa, empieza por el <a href="#guia-ds-160">DS-160</a> y la <a href="#guia-cita-visa-americana">cita</a>. La tasa de solicitud sigue siendo de 185 dólares.</li><li>Mira los pasos de tu país: <a href="#guia-visa-americana-mexico">México</a>, <a href="#guia-visa-americana-colombia">Colombia</a>, <a href="#guia-visa-americana-peru">Perú</a> y <a href="#guia-visa-americana-ecuador">Ecuador</a>.</li></ul>`,
  s:[["Código de Estados Unidos, 8 U.S.C. 1806, visa integrity fee","https://uscode.house.gov/us/usc/t8/s1806/"],["Departamento de Estado de EE. UU., tasas de visado","https://travel.state.gov/content/travel/en/us-visas/visa-information-resources/fees/fees-visa-services.html"],["Servicio de Investigación del Congreso, informe R47857 (09/10/2026)","https://www.congress.gov/crs_external_products/R/PDF/R47857/R47857.8.pdf"]]},
 {id:"visa-americana-negada",rev:"28/12/2026",t:"Visa americana negada o revocada: qué significa y qué hacer",d:"Por qué niegan o revocan la visa americana: cartas 214(b) y 221(g), cuándo volver a pedirla, si devuelven el dinero y cómo saber si está revocada.",r:["MX-US","CO-US","PE-US","EC-US","DO-US"],
  b:`<p>Que te nieguen la visa americana no te cierra la puerta para siempre. En la mayoría de los casos puedes <strong>volver a pedirla</strong>. Lo que tienes que hacer depende del número de artículo que aparece en la carta que te dan.</p>
<div class="note"><b>En resumen</b>Con <strong>214(b)</strong> empiezas de nuevo: otro formulario, otro pago y otra entrevista. Con <strong>221(g)</strong> falta algo: tienes <strong>un año</strong> para entregarlo sin volver a pagar. Y si ya la tenías, te la pueden <strong>revocar</strong> sin avisarte: <a href="https://ceac.state.gov/ceacstattracker/status.aspx">consulta su estado</a>.</div>
<h2>Qué dice tu carta</h2>
<table class="tbl"><thead><tr><th>Artículo</th><th>Qué significa</th><th>Qué haces</th></tr></thead><tbody>
<tr><td><strong>214(b)</strong></td><td>No demostraste que cumples los requisitos de esa visa o que volverás a tu país</td><td>Solicitud nueva cuando tu situación haya cambiado</td></tr>
<tr><td><strong>221(g)</strong></td><td>Falta un documento o el consulado necesita más tiempo para revisar tu caso</td><td>Entregas lo que pide la carta o esperas a que te avisen</td></tr>
<tr><td><strong>212(a)(6)(C)(i)</strong></td><td>Mentiste sobre un dato importante o hubo fraude</td><td>Es permanente. Solo queda pedir un perdón («waiver»), si el cónsul te dice que puedes</td></tr>
<tr><td><strong>212(a)(9)(B)(i)</strong></td><td>Te quedaste antes en EE. UU. más tiempo del permitido</td><td>Pregunta al consulado por tu caso</td></tr></tbody></table>
<h2>Negada por 214(b)</h2><p>La ley supone que quien pide una visa de turismo quiere quedarse a vivir. Te toca a ti demostrar lo contrario con tus <strong>vínculos</strong>: trabajo, casa, familia y amigos en tu país. El cónsul mira también tu plan de viaje y tu dinero.</p>
<ul><li>La negativa vale <strong>solo para esa solicitud</strong>.</li><li><strong>No se puede apelar</strong>.</li><li>Más papeles no bastan por sí solos: lo que se valora es si vas a volver.</li></ul>
<h2>¿Cuánto hay que esperar para volver a pedirla?</h2><p>El Departamento de Estado no fija un plazo. Lo que pide es que puedas enseñar <strong>cambios importantes</strong> desde la última vez: por ejemplo, un trabajo estable. Si nada ha cambiado, te arriesgas a la misma respuesta y a perder otra vez la tasa.</p>
<ol><li>Rellena un <a href="#guia-ds-160">DS-160</a> nuevo y revisa que todo sea exacto.</li><li>Paga otra vez los <a href="#guia-cuanto-cuesta-visa-americana">185 dólares</a>.</li><li>Pide otra <a href="#guia-cita-visa-americana">cita para la entrevista</a>.</li><li>Prepárate para explicar qué ha cambiado.</li></ol>
<h2>Negada por 221(g)</h2><p>Hay dos casos:</p><ul><li><strong>Falta algo.</strong> La carta dice qué documentos y cómo entregarlos. Si los llevas dentro de <strong>un año</strong>, revisan tu caso sin cobrarte de nuevo. Pasado el año, empiezas de cero y pagas otra vez.</li><li><strong>Proceso administrativo.</strong> El consulado sigue revisando y te contacta cuando termine. El tiempo cambia en cada caso.</li></ul>
<h2>Visa revocada: por qué te la pueden quitar</h2><p>Una visa aprobada se puede revocar en cualquier momento. La Embajada de EE. UU. en Santo Domingo cita estos motivos, entre otros:</p><ul><li>Una detención o una condena.</li><li>Hacer algo que tu visa no permite, como trabajar con una de turismo.</li><li>Quedarte más tiempo del autorizado.</li><li>Ser considerado un riesgo para la seguridad.</li></ul>
<h2>Cómo saber si tu visa está revocada</h2><p>El Gobierno <strong>no siempre está obligado a avisarte</strong>, y la visa deja de valer aunque no hayas recibido nada. Mira estos dos sitios:</p><ul><li>El <strong>correo</strong> que pusiste en tu última solicitud. La embajada en Santo Domingo avisa por ahí.</li><li>La web oficial <a href="https://ceac.state.gov/ceacstattracker/status.aspx">ceac.state.gov</a>, donde se consulta el estado de la visa.</li></ul><p>Si está revocada y quieres viajar, tienes que hacer una solicitud nueva y pagar otra vez.</p>
<h2>Preguntas frecuentes</h2>
<details class="acc2"><summary>¿Me devuelven los 185 dólares?</summary><p>No. Es el pago por tramitar la solicitud, te la aprueben o no.</p></details>
<details class="acc2"><summary>¿Puedo viajar con ESTA si me negaron la visa?</summary><p>El ESTA es solo para pasaportes de algunos países, como España y Chile. Con los demás necesitas la visa. <a href="#guia-esta-precio">Quién puede usar el ESTA</a>.</p></details>
<details class="acc2"><summary>¿Un gestor puede arreglar una negativa?</summary><p>No hay recurso contra un 214(b). Desconfía de quien te prometa la aprobación a cambio de dinero.</p></details>
<details class="acc2"><summary>¿Pueden preguntar por mi caso mis familiares?</summary><p>En general, no. Los datos de tu solicitud son confidenciales y solo te informan a ti, con pocas excepciones, como tu abogado.</p></details>`,
  s:[["Departamento de Estado de EE. UU., visas negadas (en inglés)","https://travel.state.gov/content/travel/en/us-visas/visa-information-resources/visa-denials.html"],["Embajada de EE. UU. en Argentina, qué hacer si te rechazan la visa","https://ar.usembassy.gov/es/que-hacer-en-caso-de-ser-rechazada-la-visa/"],["Embajada de EE. UU. en Santo Domingo, por qué se revoca una visa (04/02/2026, en inglés)","https://do.usembassy.gov/how-and-why-a-u-s-visa-can-be-revoked/"],["Código de Regulaciones Federales, 22 CFR 41.122, revocación de visas (en inglés)","https://www.ecfr.gov/current/title-22/chapter-I/subchapter-E/part-41/subpart-L/section-41.122"]]},
 {id:"visa-americana-peru",rev:"22/12/2026",t:"Visa americana desde Perú: pasos, costo y cita en Lima",d:"Cuánto cuesta, cómo pagar, las dos citas (CAS y entrevista) y qué llevar si solicitas la visa de EE. UU. en Perú.",r:["PE-US"],
  b:`<p>Los peruanos necesitan la <strong>visa de visitante B1/B2</strong> para viajar a Estados Unidos por turismo o negocios. La tasa es de <strong>185 dólares</strong> por persona, niños incluidos, y no es reembolsable ni transferible.</p>
<h2>Los pasos, en orden</h2><ol><li>Llena el formulario <strong>DS-160</strong> en <a href="https://ceac.state.gov/genniv/">ceac.state.gov</a> y guarda el número de confirmación. Te lo explicamos en la <a href="#guia-ds-160">guía del DS-160</a>.</li><li>Crea una cuenta en <a href="https://ais.usvisa-info.com/es-pe/niv">ais.usvisa-info.com</a>, el sistema oficial de citas para Perú.</li><li>Paga la tasa: en efectivo, con la hoja de pago que te da el sistema (tarda hasta <strong>2 días hábiles</strong> en registrarse), o con tarjeta de crédito.</li><li>Programa la cita del <strong>CAS</strong> (huellas y foto) al menos un día antes de la entrevista consular.</li><li>Acude a las dos citas. La Sección Consular está en la Embajada en Lima.</li></ol>
<h2>Qué llevar a la cita del CAS</h2><ul><li>Pasaporte vigente, con al menos <strong>seis meses</strong> de validez después de la fecha en que piensas entrar en EE. UU. No hace falta llevar pasaportes anteriores.</li><li>La página de confirmación del DS-160.</li><li>La hoja de confirmación de la cita, impresa.</li></ul>
<h2>El pago dura un año</h2><p>Vale <strong>365 días</strong> desde la fecha de pago y sirve para una sola solicitud en Perú: no se puede usar en otro país. Puedes cancelar o reprogramar la cita desde tu cuenta sin pagar de nuevo.</p>
<h2>Si necesitas viajar pronto o faltaste a la cita</h2><p>Lo tienes en la <a href="#guia-cita-visa-americana">guía de la cita para la visa americana</a>: cita de emergencia, cita prioritaria de pago y qué hacer si no te presentaste.</p>
<h2>Renovar sin entrevista</h2><p>En casos limitados se puede renovar sin entrevista en persona. Entre las condiciones que cita el sistema: que te tomaran las diez huellas con la visa anterior, que esa visa no se perdiera ni fuera revocada y que no te hayan negado una visa después. El sistema te dice si calificas al agendar, y el consulado puede pedirte entrevista igualmente.</p>
<h2>Si te la niegan</h2><p>El funcionario consular te entrega una carta con el motivo. Si es la sección <strong>214(b)</strong>, para volver a intentarlo hay que hacer una solicitud nueva y pagar otra vez la tasa. Todos los casos, en <a href="#guia-visa-americana-negada">visa negada o revocada</a>.</p>
<h2>Si tu visa llega con un error</h2><p>Si el nombre o una fecha están mal impresos, escribe a LimaNIV@state.gov.</p>`,
  s:[["Departamento de Estado de EE. UU., cómo solicitar la visa en Perú (ais.usvisa-info.com)","https://ais.usvisa-info.com/es-pe/niv/information/niv"],["Aranceles de visa en Perú","https://ais.usvisa-info.com/es-pe/niv/information/fee"],["Información del CAS en Perú","https://ais.usvisa-info.com/es-pe/niv/information/asc"]]},
 {id:"visa-americana-ecuador",rev:"22/12/2026",t:"Visa americana desde Ecuador: pasos, costo y cita",d:"Cuánto cuesta, cómo pagar, las dos citas (CAS y entrevista) y qué llevar si solicitas la visa de EE. UU. en Ecuador.",r:["EC-US"],
  b:`<p>Los ecuatorianos necesitan la <strong>visa de visitante B1/B2</strong> para viajar a Estados Unidos por turismo o negocios. La tasa es de <strong>185 dólares</strong> por persona, niños incluidos, y no es reembolsable ni transferible.</p>
<h2>Los pasos, en orden</h2><ol><li>Llena el formulario <strong>DS-160</strong> en <a href="https://ceac.state.gov/genniv/">ceac.state.gov</a> y guarda el número de confirmación. Te lo explicamos en la <a href="#guia-ds-160">guía del DS-160</a>.</li><li>Crea una cuenta en <a href="https://ais.usvisa-info.com/es-ec/niv">ais.usvisa-info.com</a>, el sistema oficial de citas para Ecuador.</li><li>Paga la tasa: en efectivo, con la hoja de pago que te da el sistema (tarda hasta <strong>2 días hábiles</strong> en registrarse), o con tarjeta de crédito.</li><li>Programa la cita del <strong>CAS</strong> (huellas y foto) al menos un día antes de la entrevista consular.</li><li>Acude a las dos citas. Hay sección consular en Quito y en Guayaquil.</li></ol>
<h2>Qué llevar a la cita del CAS</h2><ul><li>Pasaporte vigente, con al menos <strong>seis meses</strong> de validez después de la fecha en que piensas entrar en EE. UU. No hace falta llevar pasaportes anteriores.</li><li>La página de confirmación del DS-160.</li><li>La hoja de confirmación de la cita, impresa.</li></ul>
<h2>El pago dura un año</h2><p>Vale <strong>365 días</strong> desde la fecha de pago y sirve para una sola solicitud en Ecuador: no se puede usar en otro país. Puedes cancelar o reprogramar la cita desde tu cuenta sin pagar de nuevo.</p>
<h2>Si necesitas viajar pronto o faltaste a la cita</h2><p>Lo tienes en la <a href="#guia-cita-visa-americana">guía de la cita para la visa americana</a>: cita de emergencia, cita prioritaria de pago y qué hacer si no te presentaste.</p>
<h2>Renovar sin entrevista</h2><p>En casos limitados se puede renovar sin entrevista en persona. Entre las condiciones que cita el sistema: que te tomaran las diez huellas con la visa anterior, que esa visa no se perdiera ni fuera revocada y que no te hayan negado una visa después. El sistema te dice si calificas al agendar, y el consulado puede pedirte entrevista igualmente.</p>
<h2>Si te la niegan</h2><p>El funcionario consular te entrega una carta con el motivo. Si es la sección <strong>214(b)</strong>, para volver a intentarlo hay que hacer una solicitud nueva y pagar otra vez la tasa. Todos los casos, en <a href="#guia-visa-americana-negada">visa negada o revocada</a>.</p>
<h2>Si tu visa llega con un error</h2><p>Si el nombre o una fecha están mal impresos, escribe a ConsularQuito@state.gov (Quito) o nivguayaquil@state.gov (Guayaquil).</p>`,
  s:[["Departamento de Estado de EE. UU., cómo solicitar la visa en Ecuador (ais.usvisa-info.com)","https://ais.usvisa-info.com/es-ec/niv/information/niv"],["Aranceles de visa en Ecuador","https://ais.usvisa-info.com/es-ec/niv/information/fee"],["Información del CAS en Ecuador","https://ais.usvisa-info.com/es-ec/niv/information/asc"]]},
 {id:"cita-visa-americana",rev:"28/12/2026",t:"Cita para la visa americana: agendar, adelantar o reprogramar",d:"Las dos citas (CAS y consulado), la cita de emergencia, la cita prioritaria de pago de 750 dólares y qué hacer si faltaste a la entrevista. Con las respuestas del sistema oficial.",r:["MX-US","CO-US","AR-US","PE-US","EC-US"],
  b:`<p>La cita para la visa americana se agenda en un único sitio oficial, <a href="https://ais.usvisa-info.com/es-mx/niv" rel="noopener">ais.usvisa-info.com</a>, después de llenar el <a href="#guia-ds-160">DS-160</a> y pagar la tasa de <strong>185 dólares</strong>. Esta guía resume lo que responde ese sistema en su versión para México; el mismo sistema da las citas en Colombia y en otros países de América Latina, donde algunos detalles pueden cambiar.</p>
<div class="note"><b>En resumen</b>Nadie consigue citas antes que tú: el Departamento de Estado dice que cualquier tercero que prometa un acceso más rápido <strong>está cometiendo un fraude</strong>. Las únicas vías para adelantar son la cita de emergencia y, donde exista, la cita prioritaria de pago.</div>
<h2>Son dos citas, no una</h2><p>Primero la del <strong>CAS</strong> (huellas y foto) y después la de la <strong>Sección Consular</strong> (entrevista). La del CAS tiene que ser al menos un día antes. Los pasos completos y las direcciones están en las guías de <a href="#guia-visa-americana-mexico">México</a> y <a href="#guia-visa-americana-colombia">Colombia</a>.</p>
<h2>¿Cuánto tarda la cita?</h2><p>Depende del consulado, y dentro de un mismo país cambia mucho. Mira los <a href="#espera-visa-americana">meses de espera en cada ciudad</a> antes de elegir dónde agendar.</p>
<h2>Cómo adelantar la cita</h2>
<details class="acc2" open><summary>Cita de emergencia (sin costo extra)</summary><p>El consulado puede adelantar la entrevista si hay una situación <strong>urgente e imprevista</strong>, como un funeral, una emergencia médica o el inicio del curso escolar. Primero reserva una cita normal; después pídela desde tu cuenta y adjunta una justificación que lo demuestre.</p></details>
<details class="acc2"><summary>Cita prioritaria de pago (750 dólares)</summary><p>La norma que la creó es temporal y llega <strong>hasta el 31/12/2026</strong>: para 2027, comprueba si el sistema la sigue ofreciendo.</p><p>Para visas de turismo o negocios (categoría B). Cada solicitante paga <strong>750 USD</strong>, aparte de la tasa de 185, para agendar una cita dentro de los siguientes <strong>10 días laborables</strong>. El sistema avisa de que solo existe en ciertos países y solo aparece si hay citas disponibles y cumples los criterios. Se pide desde tu cuenta, en «Pedir Entrevista Urgente».</p><ul><li><strong>No garantiza la visa</strong>: solo da una fecha más temprana.</li><li>No es reembolsable ni transferible.</li><li>Se agenda <strong>una sola vez</strong>: no se puede reprogramar. Si la cancelas o no te presentas, pierdes los 750 dólares.</li><li>En un grupo o familia, paga cada persona; el sistema deja separar el grupo.</li><li>No sirve para renovaciones sin entrevista.</li></ul></details>
<h2>Si faltaste a la entrevista</h2><p>Entra en tu cuenta, pulsa «Continuar» y elige el enlace «Falté a mi cita». Tienes que esperar <strong>24 horas</strong> antes de poder pedir la aprobación para reprogramarla.</p>
<h2>Errores con el DS-160 que cuestan la cita</h2><p>El número de confirmación del DS-160 que presentas el día de la entrevista tiene que ser <strong>el mismo</strong> que pusiste al agendar. Si llenaste un formulario nuevo o te equivocaste, puedes corregirlo en tu cuenta hasta <strong>3 días hábiles antes</strong> de la cita, sin cancelarla. Si no lo haces, tendrás que reprogramar y puede que pagar otra vez.</p>
<h2>Citas en grupo o en familia</h2><p>Para añadir o cambiar personas en una cita grupal ya agendada hay que <strong>cancelarla</strong>, modificar el grupo y volver a programarla. A la entrevista solo entran quienes tienen cita; los menores pueden entrar con sus padres o tutores legales.</p>
<h2>Si renovaste el pasaporte antes de la cita</h2><p>Puedes acudir a la cita con el pasaporte nuevo. Si no lo tienes a tiempo, cancela o reprograma: no se puede solicitar la visa sin un pasaporte válido.</p>
<h2>La tasa no se devuelve</h2><p>El pago de 185 dólares no es reembolsable ni se puede pasar a otra persona, tampoco si te niegan la visa. Vale <strong>365 días</strong> para agendar. Si vence antes de la entrevista, la cita que ya tienes sigue siendo válida, pero ya no puedes cancelarla ni cambiarla sin <strong>pagar de nuevo</strong>. La fecha aparece en tu cuenta, en «Recibo de pago».</p>
<h2>Preguntas frecuentes</h2>
<details class="acc2"><summary>¿Un gestor puede conseguirme una cita antes?</summary><p>No. Según el sistema oficial, todas las empresas y personas usan el mismo servicio y a nadie se le da preferencia.</p></details>
<details class="acc2"><summary>¿La cita prioritaria de pago está disponible en mi país?</summary><p>Solo lo sabrás dentro de tu cuenta: la opción «Citas prioritarias de pago» aparece únicamente si existe en el país donde agendas, hay citas y cumples los criterios.</p></details>
<details class="acc2"><summary>Me negaron la cita de emergencia. ¿Puedo pagar la prioritaria?</summary><p>Sí, si cumples los criterios de la cita prioritaria de pago.</p></details>
<details class="acc2"><summary>¿Todos tienen que ir a la entrevista?</summary><p>En casos limitados se puede renovar sin entrevista; el sistema lo determina con tus respuestas al agendar, y el consulado puede pedir la entrevista igualmente.</p></details>`,
  s:[["Federal Register, tasa de cita prioritaria (del 01/07/2026 al 31/12/2026)","https://www.federalregister.gov/documents/2026/06/09/2026-11513/schedule-of-fees-for-consular-services-department-of-state-and-overseas-embassies-and"],["Departamento de Estado de EE. UU., preguntas frecuentes del sistema de citas en México (ais.usvisa-info.com)","https://ais.usvisa-info.com/es-mx/niv/information/faqs"],["Anuncios del sistema oficial de citas en México","https://ais.usvisa-info.com/es-mx/niv/information/announcements"],["Departamento de Estado de EE. UU., cómo solicitar la visa en México","https://ais.usvisa-info.com/es-mx/niv/information/niv"],["Departamento de Estado de EE. UU., tasas de visado","https://travel.state.gov/content/travel/en/us-visas/visa-information-resources/fees/fees-visa-services.html"]]},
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
 {id:"visa-americana-mexico",rev:"28/12/2026",t:"Visa americana en México: costo, requisitos y cita 2027",d:"Cuesta 185 dólares. Los pasos en orden, las direcciones y horarios de los 10 CAS, qué llevar y los errores que te hacen perder la cita.",r:["MX-US"],
  b:`<p>Para viajar a Estados Unidos por turismo o negocios, los mexicanos necesitan la <strong>visa de visitante B1/B2</strong>. La tasa de solicitud es de <strong>185 dólares</strong> por persona y no se devuelve aunque te nieguen la visa. Los menores de 15 años pueden pagar solo <strong>15 dólares</strong> si uno de sus padres es mexicano y <a href="#guia-cuanto-cuesta-visa-americana">cumplen las condiciones</a>.</p>
<div class="tblw"><table class="tbl"><thead><tr><th>Lo básico</th><th></th></tr></thead><tbody>
<tr><td>Costo</td><td><strong>185 dólares</strong>; 15 para algunos menores de 15 años</td></tr>
<tr><td>Citas</td><td>Dos: CAS (huellas y foto) y consulado (entrevista)</td></tr>
<tr><td>Pasaporte</td><td>Vigente 6 meses más que tu fecha de entrada</td></tr>
<tr><td>El pago vale</td><td>365 días, solo en México</td></tr>
<tr><td>Entrega</td><td>Por mensajería, hasta 3 días hábiles desde que el consulado entrega el pasaporte</td></tr>
</tbody></table></div>
<h2>Los pasos, en orden</h2><ol><li>Llena el formulario <strong>DS-160</strong> en <a href="https://ceac.state.gov/genniv/">ceac.state.gov</a>, la única web oficial. Guarda el número de confirmación.</li><li>Crea una cuenta en <a href="https://ais.usvisa-info.com/es-mx/niv">ais.usvisa-info.com</a>, añade tus datos y el número del DS-160.</li><li>Elige dónde quieres recoger el pasaporte.</li><li>Paga la tasa. Si pagas en efectivo, el pago tarda hasta 2 días hábiles en aparecer.</li><li>Programa dos citas: la del <strong>CAS</strong> (huellas y foto) y la de la <strong>Sección Consular</strong> (entrevista). La del CAS tiene que ser al menos un día antes.</li><li>Acude a las dos citas y sigue las instrucciones de entrega.</li></ol>
<h2>Dónde se tramita</h2><p>Hay Sección Consular en Ciudad de México, Guadalajara, Monterrey, Mérida, Tijuana, Ciudad Juárez, Hermosillo, Nogales, Nuevo Laredo y Matamoros. Desde septiembre de 2025, la cita debe pedirse en el país donde vives o del que eres ciudadano.</p>
<h2>Dónde está cada CAS y a qué hora abre</h2><div class="tblw"><table class="tbl"><thead><tr><th>Ciudad</th><th>Dirección y horario del CAS</th></tr></thead><tbody>
<tr><td><strong>Ciudad de México</strong></td><td>Hamburgo 213, PB Anexo, Col. Juárez<br>L-V 7:00-17:00<br>Sáb. 7:00-14:00</td></tr>
<tr><td><strong>Guadalajara</strong></td><td>Av. Unión 210, esq. Av. La Paz, Col. Obrera Centro<br>L-V 7:00-17:00<br>Sáb. 8:00-15:00</td></tr>
<tr><td><strong>Monterrey</strong></td><td>Av. Hidalgo 400 Poniente, Col. Centro<br>L-J 6:30-17:00 · V 8:00-17:00<br>Sáb. 8:00-15:00</td></tr>
<tr><td><strong>Tijuana</strong></td><td>Blvd. Agua Caliente 10470, local A, Col. Revolución (C. C. Barranquita)<br>L-V 6:00-16:00<br>Sáb. 6:00-12:00</td></tr>
<tr><td><strong>Ciudad Juárez</strong></td><td>Av. Paseo de la Victoria 3640 L-2, Col. Partido Senecú<br>L-V 7:00-17:00<br>Sáb. 8:00-15:00</td></tr>
<tr><td><strong>Mérida</strong></td><td>Gran Plaza fase II, planta baja, local 214, Calle 75, Col. Montes de Amé<br>L-V 7:00-17:00<br>Sáb. 8:00-14:00</td></tr>
<tr><td><strong>Hermosillo</strong></td><td>Paseo Río Sonora Norte 76, int. 201, Col. Proyecto Río Sonora (La Gran Plaza)<br>L-V 8:00-18:00<br>Sáb. 8:00-15:00</td></tr>
<tr><td><strong>Nogales</strong></td><td>Reforma, esq. Periférico Luis Donaldo Colosio, Col. del Rosario (Centro Corporativo Norte)<br>L-V 8:00-18:00<br>Sáb. 8:00-15:00</td></tr>
<tr><td><strong>Nuevo Laredo</strong></td><td>Av. Álvaro Obregón 3434, Col. Jardín<br>L-V 6:30-17:00<br>Sáb. 8:00-13:00</td></tr>
<tr><td><strong>Matamoros</strong></td><td>Av. Las Rosas 70, Col. Jardín (Plaza Jardín)<br>L-V 7:00-17:00<br>Sáb. 8:00-13:00</td></tr>
</tbody></table></div><p>Es la lista oficial, leída el 28/12/2026. Al CAS lleva el pasaporte vigente, la confirmación del DS-160 y la hoja de la cita impresa. No hace falta el pasaporte anterior.</p>
<h2>Qué llevar a la entrevista</h2><ul><li>Pasaporte vigente, con al menos <strong>seis meses</strong> de validez después de la fecha en que piensas entrar.</li><li>El pasaporte con tu última visa, si ya tuviste una.</li><li>La hoja de confirmación del DS-160 y la de la cita, impresas.</li><li>Una foto a color de 5 x 5 cm, de los últimos seis meses.</li></ul><p>Para turismo no hace falta carta de invitación. Aun así, el funcionario puede pedirte pruebas de tu viaje, de tus lazos en México o de cómo lo pagarás.</p>
<h2>Un error que te deja sin entrevista</h2><p>El número del DS-160 que llevas a la entrevista tiene que ser <strong>el mismo</strong> que pusiste al agendar. Empieza por AA. Si no coincide, no te entrevistan. Corrígelo en tu cuenta al menos <strong>3 días hábiles antes</strong>, sin cancelar la cita: «Configuración», «Editar» y «Número DS-160».</p>
<h2>El pago dura un año</h2><p>La tasa pagada vale <strong>365 días</strong>, solo para una solicitud y solo en México. Si cambias la cita dentro del país, no pagas otra vez, pero hazlo antes de que venza el pago. Después, la cita que ya tienes sigue siendo válida, pero <strong>si la cancelas, la cambias o faltas, pagas de nuevo</strong>. La fecha de vencimiento está en tu cuenta, en «Recibo de pago».</p>
<h2>Si necesitas viajar pronto</h2><p>Primero reserva una cita normal en la primera fecha libre. Después, desde tu cuenta, pide la <strong>cita urgente</strong> e indica la fecha y el motivo del viaje. Todas las opciones, en la <a href="#guia-cita-visa-americana">guía de la cita para la visa americana</a>.</p><h2>Renovar sin entrevista</h2><p>Algunos solicitantes pueden renovar sin entrevista en persona. En general, el Departamento de Estado lo permite si renuevas una visa B1/B2 que está vigente o caducó en los últimos <strong>12 meses</strong>, tenías al menos <strong>18 años</strong> cuando te la dieron, te tomaron las diez huellas entonces, la visa no se perdió ni fue revocada y no te han negado una visa después. El propio sistema de citas te dice si calificas, y el consulado puede pedirte entrevista igualmente.</p><h2>Si te la niegan</h2><p>El funcionario te entrega una carta con el motivo. Si es la sección <strong>214(b)</strong>, para volver a intentarlo hay que hacer una solicitud nueva, pagar otra vez la tasa y explicar qué ha cambiado en tu situación. Todos los casos, en <a href="#guia-visa-americana-negada">visa negada o revocada</a>.</p>
<h2>Cómo recoges el pasaporte</h2><p>La mensajería está incluida en el trámite. Te avisan por correo con un número de rastreo. Si lo recoges en la oficina, tienes <strong>30 días</strong>; después vuelve al consulado. Otra persona puede recogerlo con una carta firmada por ti, copia de tu identificación y la suya. Si pagas la entrega premium, puedes elegir ese servicio hasta el día hábil siguiente a la entrevista.</p>
<h2>Preguntas frecuentes</h2>
<details class="acc2"><summary>¿Me conviene pagar 15 dólares por mi hijo?</summary><p>La visa de 15 dólares vale 10 años o hasta que cumpla 15, lo que ocurra primero. La de 185 vale 10 años completos. Una vez pagada la reducida, no se puede cambiar a la completa pagando la diferencia.</p></details>
<details class="acc2"><summary>¿Puedo pedir la cita en otro país?</summary><p>Solo si vives allí o tienes esa nacionalidad. Y lo que pagaste en México no sirve fuera de México.</p></details>
<details class="acc2"><summary>¿Puedo pagar en efectivo?</summary><p>Sí. El sistema te da una hoja de pago para imprimir. Tarda hasta 2 días hábiles en registrarse, y hasta entonces no puedes agendar.</p></details>
<details class="acc2"><summary>¿Alguien puede conseguirme la cita antes?</summary><p>No. Ninguna empresa tiene preferencia. No des a nadie la contraseña de tu cuenta: el sistema oficial nunca la pide por teléfono ni por correo.</p></details>
<h2>Otra tasa que conviene vigilar</h2><p>Una ley de EE. UU. de 2025 prevé una tasa adicional llamada «visa integrity fee». Son <strong>250 dólares</strong> al aprobarte la visa. A 27/12/2026, la página oficial de tasas del Departamento de Estado no la incluye y no hay fecha oficial de inicio. <a href="#guia-visa-integrity-fee">Quién la pagaría y si ya se cobra</a>.</p><p>No compres boletos no reembolsables hasta tener la visa en el pasaporte.</p>`,
  s:[["Departamento de Estado de EE. UU., cómo solicitar la visa en México (ais.usvisa-info.com)", "https://ais.usvisa-info.com/es-mx/niv/information/niv"], ["Pagos de la visa en México", "https://ais.usvisa-info.com/es-mx/niv/information/fee"], ["Anuncios del sistema oficial de citas en México", "https://ais.usvisa-info.com/es-mx/niv/information/announcements"], ["Entrega del pasaporte en México", "https://ais.usvisa-info.com/es-mx/niv/information/courier"], ["Información del CAS en México", "https://ais.usvisa-info.com/es-mx/niv/information/asc"], ["Documentación requerida en México", "https://ais.usvisa-info.com/es-mx/niv/information/required_docs"], ["Departamento de Estado de EE. UU., visa de visitante", "https://travel.state.gov/content/travel/en/us-visas/tourism-visit/visitor.html"], ["Departamento de Estado de EE. UU., tasas de visado", "https://travel.state.gov/content/travel/en/us-visas/visa-information-resources/fees/fees-visa-services.html"]]},
 {id:"visa-americana-colombia",rev:"28/12/2026",t:"Visa americana desde Colombia: costo, requisitos y cita 2027",d:"Cuesta 185 dólares. Los pasos en orden, cómo pagar, la cita en Bogotá, qué llevar y qué hacer si algo cambia antes de la entrevista.",r:["CO-US"],
  b:`<p>Los colombianos necesitan la <strong>visa de visitante B1/B2</strong> para viajar a Estados Unidos por turismo o negocios. La tasa es de <strong>185 dólares</strong> por persona, niños incluidos, y no es reembolsable.</p>
<div class="tblw"><table class="tbl"><thead><tr><th>Lo básico</th><th></th></tr></thead><tbody>
<tr><td>Costo</td><td><strong>185 dólares</strong> por persona, también si te la niegan</td></tr>
<tr><td>Dónde se pide</td><td>Embajada de EE. UU. en <strong>Bogotá</strong></td></tr>
<tr><td>Citas</td><td>Dos: huellas y foto en el CAS, y entrevista</td></tr>
<tr><td>Pasaporte</td><td>Vigente 6 meses más que tu viaje</td></tr>
<tr><td>El pago vale</td><td>365 días, solo en Colombia</td></tr>
</tbody></table></div>
<h2>Los pasos, en orden</h2><ol><li>Llena el formulario <strong>DS-160</strong> en <a href="https://ceac.state.gov/genniv/">ceac.state.gov</a>. Guarda el número de confirmación.</li><li>Crea una cuenta en <a href="https://ais.usvisa-info.com/es-co/niv">ais.usvisa-info.com</a> y registra el DS-160.</li><li>Paga la tasa: en efectivo (tarda hasta 3 días hábiles en registrarse), con tarjeta de crédito o por ePayco.</li><li>Programa la cita del <strong>CAS</strong> (huellas y foto) al menos un día antes de la entrevista en la Embajada.</li><li>Acude a las dos citas.</li></ol>
<h2>El CAS de Bogotá</h2><p>Está en la <strong>Calle 26 # 92-32, Connecta, Gold 4</strong>, primer piso, lado occidental. Abre de lunes a viernes de 7:00 a 18:00 y los sábados de 8:00 a 13:00. Lleva el pasaporte vigente, la confirmación del DS-160 y la hoja de la cita impresa.</p>
<h2>Qué llevar a la entrevista</h2><ul><li>Pasaporte con al menos <strong>seis meses</strong> de validez después de tu llegada prevista.</li><li>El pasaporte con tu última visa, si la tuviste.</li><li>Confirmación del DS-160 y de la cita.</li><li>Pruebas de tu viaje y de tus lazos en Colombia, por si las piden.</li></ul>
<h2>El pago dura un año</h2><p>Vale <strong>365 días</strong> para una sola solicitud en Colombia. Puedes cambiar la cita sin pagar de nuevo.</p>
<h2>Si necesitas viajar pronto</h2><p>Reserva una cita normal y, después, pide la <strong>cita urgente</strong> desde tu cuenta con la fecha y el motivo del viaje. Todas las opciones, en la <a href="#guia-cita-visa-americana">guía de la cita para la visa americana</a>.</p><h2>Renovar sin entrevista</h2><p>Algunos solicitantes pueden renovar sin entrevista en persona. En general, el Departamento de Estado lo permite si renuevas una visa B1/B2 que está vigente o caducó en los últimos <strong>12 meses</strong>, tenías al menos <strong>18 años</strong> cuando te la dieron, te tomaron las diez huellas entonces, la visa no se perdió ni fue revocada y no te han negado una visa después. El propio sistema de citas te dice si calificas, y el consulado puede pedirte entrevista igualmente.</p><h2>Si te la niegan</h2><p>El funcionario te entrega una carta con el motivo. Si es la sección <strong>214(b)</strong>, para volver a intentarlo hay que hacer una solicitud nueva, pagar otra vez la tasa y explicar qué ha cambiado en tu situación. Todos los casos, en <a href="#guia-visa-americana-negada">visa negada o revocada</a>.</p>
<h2>El DS-160 tiene que coincidir</h2><p>El número del DS-160 que llevas a la entrevista debe ser el mismo que usaste para la cita. Si llenaste otro, cámbialo en tu cuenta al menos <strong>3 días hábiles antes</strong>. Si no, pierdes la cita.</p>
<h2>Antes de pagar, revisa tus datos</h2><p>Después de pagar <strong>no puedes cambiar</strong> tu nombre, tus apellidos, tu fecha de nacimiento ni los países de nacimiento y del pasaporte. El número de pasaporte o el del DS-160 se cambian <strong>una sola vez</strong>. El correo y el teléfono, cuando quieras.</p>
<h2>Preguntas frecuentes</h2>
<details class="acc2"><summary>¿Puede un tramitador conseguirme la cita antes?</summary><p>No. Según la web oficial, ninguna empresa ni persona tiene preferencia, y quien te lo garantiza te está engañando.</p></details>
<details class="acc2"><summary>¿Y si renuevo el pasaporte antes de la cita?</summary><p>Ve a la cita con el pasaporte nuevo. Si todavía no lo tienes, cambia la fecha: no se puede pedir la visa sin un pasaporte válido.</p></details>
<details class="acc2"><summary>¿Sirve mi visa si el pasaporte está vencido?</summary><p>Sí, si la visa sigue vigente y no está dañada. Viaja con los dos pasaportes: el vencido con la visa y el nuevo. Los dos deben ser del mismo tipo y del mismo país.</p></details>
<details class="acc2"><summary>¿Compro el tiquete antes de la entrevista?</summary><p>La web oficial recomienda no hacer reservas hasta tener el pasaporte con la visa.</p></details>
<details class="acc2"><summary>¿Cómo me devuelven el pasaporte?</summary><p>Por mensajería. Recibes un correo con el número de envío. El lugar de entrega se puede cambiar hasta 24 horas antes de la cita.</p></details>
<details class="acc2"><summary>¿Qué pasa si falto a la entrevista?</summary><p>Entra en tu cuenta y elige «Falté a mi cita». Hay que esperar 24 horas para poder pedir otra fecha.</p></details>
<h2>Otra tasa que conviene vigilar</h2><p>Una ley de EE. UU. de 2025 prevé una tasa adicional llamada «visa integrity fee». Son <strong>250 dólares</strong> al aprobarte la visa. A 27/12/2026, la página oficial de tasas del Departamento de Estado no la incluye y no hay fecha oficial de inicio. <a href="#guia-visa-integrity-fee">Quién la pagaría y si ya se cobra</a>.</p>`,
  s:[["Departamento de Estado de EE. UU., cómo solicitar la visa en Colombia (ais.usvisa-info.com)", "https://ais.usvisa-info.com/es-co/niv/information/niv"], ["Aranceles de visa en Colombia", "https://ais.usvisa-info.com/es-co/niv/information/fee"], ["Preguntas frecuentes de la web oficial de citas en Colombia", "https://ais.usvisa-info.com/es-co/niv/information/faqs"], ["Anuncios del sistema oficial de citas en Colombia", "https://ais.usvisa-info.com/es-co/niv/information/announcements"], ["Información del CAS en Colombia", "https://ais.usvisa-info.com/es-co/niv/information/asc"], ["Departamento de Estado de EE. UU., visa de visitante", "https://travel.state.gov/content/travel/en/us-visas/tourism-visit/visitor.html"], ["Departamento de Estado de EE. UU., tasas de visado", "https://travel.state.gov/content/travel/en/us-visas/visa-information-resources/fees/fees-visa-services.html"]]},
 {id:"ds-160",rev:"28/12/2026",t:"Formulario DS-160 paso a paso: cómo llenarlo sin perder lo hecho",d:"Dónde se llena, cómo guardar el avance, qué foto subir y qué hacer cuando lo envías.",r:["MX-US", "CO-US", "AR-US", "PE-US"],
  b:`<p>El <strong>DS-160</strong> es el formulario de solicitud de visa de no inmigrante de Estados Unidos. Es obligatorio para la visa de turista B1/B2 y se llena antes de pedir cualquier cita. <strong>Es gratis</strong>: la tasa de 185 dólares se paga después, en la web de citas.</p>
<h2>Dónde se llena</h2><p>Solo en <a href="https://ceac.state.gov/genniv/">ceac.state.gov</a>, la web del Departamento de Estado. Cada persona necesita su propio DS-160, también los niños.</p>
<h2>Cómo no perder lo que llevas</h2><ul><li>Apunta el <strong>Application ID</strong> que aparece arriba a la derecha. Sin él no puedes volver a abrir la solicitud.</li><li>Guarda a menudo. La sesión se cierra tras <strong>20 minutos</strong> sin actividad y pierdes lo que no hayas guardado.</li></ul>
<h2>La foto</h2><p>Se sube durante el formulario y debe cumplir los requisitos del Departamento de Estado: a color, reciente y de 5 x 5 cm en papel si tienes que llevarla. Si la subida falla, lleva una foto impresa a la cita.</p>
<h2>Después de enviarlo</h2><ol><li>Imprime o guarda la <strong>página de confirmación</strong>.</li><li>Entra en la web de citas de tu país (<a href="https://ais.usvisa-info.com/">ais.usvisa-info.com</a> en México y Colombia), registra el número de confirmación y paga la tasa.</li><li>Lleva la confirmación a la cita del CAS y a la entrevista.</li></ol>
<h2>El número tiene que coincidir con el de la cita</h2><p>Desde el 1 de mayo de 2025, el número de confirmación que llevas a la entrevista, que empieza por <strong>AA</strong>, debe ser el mismo que pusiste al agendar. Si llenas otro DS-160, actualiza el número en tu cuenta al menos <strong>3 días hábiles antes</strong>. Si no coincide, no hay entrevista y tienes que pedir otra cita. Envía también el formulario con 3 días hábiles de margen.</p>
<h2>Errores que más retrasan</h2><ul><li>Llenarlo en una web que no es ceac.state.gov y pagar por ello.</li><li>Perder el Application ID y tener que empezar de cero.</li><li>Pasaporte con menos de seis meses de validez tras la fecha de entrada.</li></ul>`,
  s:[["Formulario DS-160 (ceac.state.gov)", "https://ceac.state.gov/genniv/"], ["Departamento de Estado de EE. UU., visa de visitante", "https://travel.state.gov/content/travel/en/us-visas/tourism-visit/visitor.html"], ["Anuncios del sistema oficial de citas (número del DS-160)", "https://ais.usvisa-info.com/es-mx/niv/information/announcements"], ["Departamento de Estado de EE. UU., cómo solicitar la visa en México (ais.usvisa-info.com)", "https://ais.usvisa-info.com/es-mx/niv/information/niv"]]},
 {id:'esta-precio',rev:'29/12/2026',t:'Cuánto cuesta el ESTA en 2026 y 2027: 40,62 $, precio oficial',d:'¿Cuánto vale el ESTA para USA? 40,62 dólares por persona, niños incluidos. Cómo se paga, qué pierdes si lo deniegan y cuál es la web oficial.',r:['ES-US','CL-US'],
  b:`<p>El ESTA, la autorización para viajar a Estados Unidos sin visado, cuesta <strong>40,62 dólares por persona</strong> desde el <strong>16 de octubre de 2026</strong>. Antes costaba 40,27. Es la tasa del año fiscal 2027 de Estados Unidos, así que también vale para los viajes de 2027.</p>
<div class="note"><b>En resumen</b><strong>40,62 dólares</strong>, un pago por persona. Vale <strong>2 años</strong> y te deja estar hasta <strong>90 días</strong> por viaje. Se pide solo en <a href="https://esta.cbp.dhs.gov/">esta.cbp.dhs.gov</a>, mejor con <strong>72 horas</strong> o más de margen.</div>
<h2>Qué incluye el precio del ESTA</h2>
<table class="tbl"><thead><tr><th>Parte</th><th>Importe</th><th>Cuándo se cobra</th></tr></thead><tbody>
<tr><td>Coste de tramitar la solicitud</td><td><strong>10,62 $</strong></td><td>Siempre, también si te la deniegan</td></tr>
<tr><td>Tasa por autorización</td><td><strong>17 $</strong></td><td>Solo si se aprueba</td></tr>
<tr><td>Tasa por autorización</td><td><strong>13 $</strong></td><td>Solo si se aprueba</td></tr>
<tr><td><strong>Total</strong></td><td><strong>40,62 $</strong></td><td></td></tr></tbody></table>
<p>Una familia de cuatro personas paga <strong>162,48 dólares</strong>: cada niño necesita su propio ESTA, también los bebés. La tasa está en dólares; tu banco aplica su cambio y, a veces, una comisión.</p>
<h2>Cuánto vale el ESTA en euros</h2><p>El precio oficial se fija en dólares. Con el cambio de referencia del Banco Central Europeo del 28/12/2026 (1 euro = 1,0677 dólares), los 40,62 dólares son <strong>unos 38 euros</strong>. La cifra en euros cambia cada día y tu banco puede sumar una comisión.</p>
<h2>Cómo se paga el ESTA</h2><ul><li>Con tarjeta de crédito o débito <strong>Visa, MasterCard, American Express o Discover</strong> (también JCB y Diners Club), o con <strong>PayPal</strong>.</li><li>Puedes pagar después de enviar la solicitud, con un plazo de <strong>7 días</strong>. Si se pasa, hay que rellenarla de nuevo.</li><li>Si presentáis varias solicitudes a la vez, se pueden pagar juntas, aunque no viajéis juntos.</li></ul><p>La web oficial calcula <strong>23 minutos</strong> de media para completar la solicitud. Conviene enviarla en cuanto tengas el plan de viaje.</p>
<h2>Quién puede pedir el ESTA</h2><p>Los ciudadanos de países del Programa de Exención de Visados que viajan por turismo o negocios. Entre los países hispanohablantes son <strong>España y Chile</strong>. El resto necesita <a href="#guia-cuanto-cuesta-visa-americana">visa, que cuesta 185 dólares</a>.</p><ul><li>Pasaporte <strong>electrónico, con chip</strong>. El provisional no sirve.</li><li>Pasaporte válido al menos <strong>6 meses</strong> después de tu salida de Estados Unidos, salvo que tu país tenga un acuerdo que lo evite.</li><li>Viaje de turismo, visita, tratamiento médico o negocios. Para estudiar con créditos o trabajar hace falta visado.</li></ul>
<h2>Quién no puede usar el ESTA</h2><p>Aunque tengas pasaporte español o chileno, tienes que pedir visado si:</p><ul><li>Has estado en <strong>Cuba</strong> desde el <strong>12 de enero de 2021</strong>.</li><li>Has estado en Irán, Irak, Libia, Somalia, Sudán, Siria, Yemen o Corea del Norte desde el <strong>1 de marzo de 2011</strong>.</li><li>Tienes también la nacionalidad de <strong>Cuba</strong>, Corea del Norte, Irán, Irak, Sudán o Siria.</li></ul><p>Si viajas a Cuba con un ESTA ya aprobado, te lo revocan.</p>
<h2>Cuánto dura y cuándo hay que pagar otro</h2><p>Vale <strong>dos años</strong>, o hasta que caduque el pasaporte si es antes, y sirve para varios viajes. Tienes que pedir uno nuevo, y pagarlo, si:</p><ul><li>Renuevas el pasaporte.</li><li>Cambias de nombre o de nacionalidad.</li><li>Cambia alguna de tus respuestas de sí o no del formulario.</li></ul>
<h2>Dónde pedirlo sin pagar de más</h2><p>La única web oficial es <a href="https://esta.cbp.dhs.gov/">esta.cbp.dhs.gov</a>. Muchas webs con nombres parecidos cobran el ESTA a varias veces su precio. Si te piden más de 40,62 dólares, no estás en la web oficial. ¿Dudas? <a href="#web-oficial">Pega aquí la dirección y te decimos si es oficial</a>.</p>
<h2>Preguntas frecuentes</h2>
<details class="acc2"><summary>¿Una agencia me lo aprueba antes?</summary><p>No. Un familiar o una agencia pueden rellenarlo por ti, pero la aduana de Estados Unidos (CBP) avisa de que un servicio privado no acelera la respuesta.</p></details>
<details class="acc2"><summary>¿Qué pasa si me deniegan el ESTA?</summary><p>Solo pagas los 10,62 dólares de tramitación. Si tus circunstancias no han cambiado, una nueva solicitud también se denegará: para viajar tienes que pedir un visado en la embajada o el consulado. Antes de planificar, <a href="#espera-visa-americana">mira la espera para la cita</a>.</p></details>
<details class="acc2"><summary>Me han cobrado más de 40,62 dólares. ¿Qué hago?</summary><p>Lo más probable es que hayas usado una web privada. Comprueba en <a href="https://esta.cbp.dhs.gov/">esta.cbp.dhs.gov</a>, con tu número de solicitud, que tu ESTA existe y que los datos son correctos. CBP no devuelve el dinero pagado a otras webs.</p></details>
<details class="acc2"><summary>¿Necesito ESTA para una escala?</summary><p>Sí, también si solo cambias de avión. En la dirección de Estados Unidos escribe «In Transit» y tu destino final. Más casos en <a href="#blog-escala-visado-transito">la guía de escalas</a>.</p></details>
<details class="acc2"><summary>¿Y si entro por tierra desde México o Canadá?</summary><p>También necesitas el ESTA aprobado antes de llegar al paso fronterizo. Además se paga allí el registro I-94: <strong>30 dólares</strong>.</p></details>
<details class="acc2"><summary>¿Puedo ir unos días a México o Canadá y volver?</summary><p>En general, sí, pero esos días cuentan dentro de los mismos 90.</p></details>
<details class="acc2"><summary>¿Puedo alargar la estancia?</summary><p>No. Con ESTA no se puede ampliar ni cambiar a otro tipo de permiso. Para más de 90 días hace falta visado.</p></details>
<details class="acc2"><summary>¿Con el ESTA tengo la entrada asegurada?</summary><p>No. Decide el agente de frontera al llegar.</p></details>
<details class="acc2"><summary>¿Se paga la «visa integrity fee» con el ESTA?</summary><p>No. Esa tasa se aplica a los visados, no al ESTA. <a href="#guia-visa-integrity-fee">Qué es y si ya se cobra</a>.</p></details>`,
  s:[PROG.US.src[0],["Departamento de Estado de EE. UU., Programa de Exención de Visados","https://travel.state.gov/content/travel/en/us-visas/tourism-visit/visa-waiver-program.html"],["CBP, preguntas frecuentes sobre el ESTA","https://www.cbp.gov/travel/international-visitors/esta/frequently-asked-questions-about-visa-waiver-program-vwp-and-electronic-system-travel"],PROG.US.src[1],["Web oficial del ESTA, preguntas frecuentes: pagos y denegaciones (CBP)","https://esta.cbp.dhs.gov/faq"],["Banco Central Europeo, tipo de cambio de referencia del euro","https://www.ecb.europa.eu/stats/policy_and_exchange_rates/euro_reference_exchange_rates/html/index.en.html"]]},
 {id:"visado-schengen",rev:"24/12/2026",t:"Visado Schengen paso a paso: dónde pedirlo, cuándo y qué llevar",d:"Para Ecuador, Bolivia, Cuba, República Dominicana y Guinea Ecuatorial. Consulado que toca, plazos, seguro de 30.000 euros, tasa y respuesta.",r:["EC-ES","BO-ES","DO-ES","CU-ES","GQ-ES","EC-IT","EC-FR","BO-IT","DO-FR"],
  b:`<p>Con pasaporte de <strong>Ecuador, Bolivia, Cuba, República Dominicana o Guinea Ecuatorial</strong> necesitas un visado Schengen para viajar a España, Francia, Italia, Alemania o cualquier otro de los 29 países del espacio Schengen, también para turismo. El resto de países hispanohablantes no lo necesita para estancias cortas. La tasa, según la <strong>Comisión Europea</strong>, es de <strong>90 euros</strong> por adulto y 45 por niño de 6 a 11 años.</p>
<div class="note"><b>En resumen</b>Se pide en el consulado del país donde pasarás más días, entre <strong>6 meses y 15 días antes</strong> del viaje. Cuesta <strong>90 euros</strong> (45 euros de 6 a 11 años), exige un seguro médico de al menos <strong>30.000 euros</strong> y la respuesta llega en unos <strong>15 días</strong>.</div>
<h2>Qué consulado te toca</h2><ul><li>Si visitas <strong>un solo país</strong>, el consulado de ese país.</li><li>Si visitas <strong>varios</strong>, el del país donde pasarás más tiempo.</li><li>Si estarás <strong>los mismos días</strong> en varios, el del primero al que entras.</li></ul><p>Muchos consulados no reciben en persona: trabajan con un <strong>centro de solicitud de visados</strong> autorizado. El enlace correcto está siempre en la web de la embajada del país de destino en tu país, nunca en un anuncio.</p>
<h2>Cuándo pedirlo</h2><p>Como pronto <strong>6 meses</strong> antes del viaje y como tarde <strong>15 días</strong> antes. En temporada alta las citas se agotan: pide la tuya en cuanto tengas fechas.</p>
<h2>Qué llevar</h2><ul><li><strong>Pasaporte</strong> expedido en los últimos 10 años, válido al menos 3 meses después de la fecha en que saldrás del espacio Schengen y con dos páginas en blanco.</li><li><strong>Formulario</strong> de solicitud firmado. Por un menor firma su padre, madre o tutor.</li><li><strong>Foto</strong> reciente, en color y con fondo claro.</li><li><strong>Seguro médico de viaje</strong> con cobertura mínima de 30.000 euros, que incluya urgencias, hospital y repatriación. Te lo explicamos en <a href="#blog-seguro-viaje-schengen">el seguro para el visado Schengen</a>.</li><li>Pruebas del <strong>motivo</strong> del viaje y del <strong>alojamiento</strong>: reservas o una <a href="#blog-carta-invitacion-espana">carta de invitación</a>.</li><li>Pruebas de <strong>dinero suficiente</strong> y de que vas a volver: trabajo, estudios, familia. Las cantidades de España están en <a href="#blog-dinero-para-entrar-en-europa">cuánto dinero piden para entrar en Europa</a>.</li><li>El pago de la <strong>tasa</strong>.</li></ul><p>Al presentar la solicitud te toman las <strong>huellas dactilares</strong>. Cada consulado puede pedir documentos extra: su lista manda.</p>
<h2>Cuánto cuesta</h2><table class="tbl"><thead><tr><th>Quién</th><th>Tasa</th></tr></thead><tbody><tr><td>Adultos</td><td><strong>90 €</strong></td></tr><tr><td>Niños de 6 a 11 años</td><td><strong>45 €</strong></td></tr></tbody></table><p>Si presentas la solicitud en un centro de visados, este puede cobrarte un <strong>cargo de servicio aparte</strong>.</p>
<h2>Cuánto tarda</h2><p>El plazo normal es de <strong>15 días</strong> desde que presentas la solicitud. Puede alargarse hasta <strong>45 días</strong> si te piden una entrevista o más documentos. No compres billetes que no se puedan cambiar hasta tener el visado.</p>
<h2>Visado de varias entradas</h2><p>Si viajas a menudo, el consulado puede darte un visado de varias entradas: sirve para varios viajes mientras esté vigente, siempre sin pasar de 90 días en cualquier periodo de 180. Para contarlos usa la <a href="#calculadora-schengen">calculadora Schengen</a>.</p>
<h2>Si te lo niegan</h2><p>Te entregan una carta con el motivo y puedes recurrir o volver a pedirlo. Lo tienes en <a href="#blog-visado-schengen-denegado">visado Schengen denegado</a>.</p>`,
  s:[["Comisión Europea, cómo solicitar un visado Schengen","https://home-affairs.ec.europa.eu/policies/schengen/schengen-visas/applying-schengen-visa_en"],["Ministerio de Asuntos Exteriores de España, visados Schengen","https://exteriores.gob.es/Embajadas/islamabad/en/ServiciosConsulares/Paginas/Consular/Visados-Schengen.aspx"],["Tu Europa, documentos de viaje para ciudadanos de fuera de la UE","https://europa.eu/youreurope/citizens/travel/entry-exit/non-eu-nationals/index_es.htm"],["Comisión Europea, subida de la tasa del visado Schengen (13/06/2024)","https://home-affairs.ec.europa.eu/news/schengen-visa-fee-increased-11-june-2024-2024-06-13_en"]]},
 {id:'etias',rev:'29/12/2026',t:'ETIAS 2027: cuándo empieza, cuánto cuesta y quién lo necesita',d:'Todavía no se puede pedir. Se prevé para el segundo trimestre de 2027 y costará 20 euros. Mira si tu pasaporte lo necesitará.',r:['MX-ES','AR-ES','CO-FR'],
  b:`<p>El ETIAS es la autorización de viaje que tendrán que pedir quienes entran sin visado en 30 países europeos. A día de hoy <strong>no está en funcionamiento</strong> y no se aceptan solicitudes. Según la <strong>Comisión Europea</strong>, se prevé para el segundo trimestre de 2027 y costará <strong>20 euros</strong>.</p>
<div class="note"><b>En resumen</b>Si viajas a Europa ahora, <strong>no necesitas ETIAS</strong> y no tienes que pagar nada. La Comisión Europea prevé que empiece en el <strong>segundo trimestre de 2027</strong>, pero no hay un día confirmado. Cualquier web que hoy te lo venda no es oficial.</div>
<h2>Qué se sabe y qué no</h2><div class="tblw"><table class="tbl"><thead><tr><th>Pregunta</th><th>Respuesta oficial</th></tr></thead><tbody>
<tr><td>¿Se puede pedir ya?</td><td><strong>No.</strong> No se recogen solicitudes</td></tr>
<tr><td>¿Cuándo empieza?</td><td><strong>Previsto para el segundo trimestre de 2027</strong> (de abril a junio). Es una previsión: el día exacto no está confirmado y la Unión Europea lo anunciará varios meses antes</td></tr>
<tr><td>¿Cuánto costará?</td><td><strong>20 euros</strong>, en lugar de los 7 previstos al principio. <strong>Gratis</strong> para menores de 18 años y mayores de 70</td></tr>
<tr><td>¿Cuánto durará?</td><td><strong>3 años</strong>, o hasta que caduque el pasaporte. Podrás entrar y salir las veces que quieras</td></tr>
<tr><td>¿Cuánto tardará?</td><td>Casi siempre minutos, y como tarde <strong>96 horas</strong>. Si piden documentos o una entrevista, hasta 30 días más</td></tr>
<tr><td>¿Dónde se pedirá?</td><td>En una web y una aplicación oficiales</td></tr>
<tr><td>¿Para qué estancias?</td><td>Cortas: hasta 90 días en cualquier periodo de 180</td></tr>
</tbody></table></div>
<h2>Quién lo necesitará, según tu pasaporte</h2><div class="tblw"><table class="tbl"><thead><tr><th>Cuando empiece</th><th>Pasaporte de</th></tr></thead><tbody>
<tr><td><strong>Pedirá ETIAS</strong></td><td><a href="#ruta-mx-es">México</a>, <a href="#ruta-co-es">Colombia</a>, <a href="#ruta-ar-es">Argentina</a>, <a href="#ruta-pe-es">Perú</a>, <a href="#ruta-cl-es">Chile</a>, <a href="#ruta-ve-es">Venezuela</a>, <a href="#ruta-uy-es">Uruguay</a>, <a href="#ruta-py-es">Paraguay</a>, <a href="#ruta-cr-es">Costa Rica</a>, <a href="#ruta-pa-es">Panamá</a>, <a href="#ruta-gt-es">Guatemala</a>, <a href="#ruta-hn-es">Honduras</a>, <a href="#ruta-sv-es">El Salvador</a> y <a href="#ruta-ni-es">Nicaragua</a></td></tr>
<tr><td><strong>Seguirá con visado Schengen</strong></td><td><a href="#ruta-ec-es">Ecuador</a>, <a href="#ruta-bo-es">Bolivia</a>, <a href="#ruta-cu-es">Cuba</a>, <a href="#ruta-do-es">República Dominicana</a> y <a href="#ruta-gq-es">Guinea Ecuatorial</a></td></tr>
<tr><td><strong>Nada</strong></td><td>España y el resto de la Unión Europea</td></tr>
</tbody></table></div><p>Son las normas de visado de hoy. Tampoco lo pedirá quien ya tenga un permiso de residencia o un visado de larga duración de un país Schengen.</p>
<h2>Qué te preguntarán</h2><ul><li>Tus datos personales, la dirección, el correo y el teléfono.</li><li>El nombre de tus padres.</li><li>Los datos del pasaporte.</li><li>Tu nivel de estudios y tu trabajo.</li><li>El primer país al que vas y la dirección donde te alojas.</li><li>Si tienes condenas penales, has estado en zonas de guerra o te han ordenado salir de un país hace poco.</li></ul><p>El formulario estará en los 24 idiomas oficiales de la UE, también en español. El pasaporte tendrá que ser válido <strong>más de 3 meses</strong> después de la fecha en que piensas salir y no tener más de 10 años.</p>
<h2>Qué necesitas hoy para entrar</h2><ul><li>Un pasaporte válido y los documentos que justifican tu viaje. Los tienes en la ficha de tu ruta.</li><li>No pasar de 90 días en 180. Cuéntalos con la <a href="#calculadora-schengen">calculadora Schengen</a>.</li></ul>
<h2>Preguntas frecuentes</h2>
<details class="acc2"><summary>Viajo antes de abril de 2027. ¿Tengo que hacer algo?</summary><p>Con el ETIAS, no. Lo que sí funciona ya es el <a href="#blog-ees-sistema-entradas-salidas">control de huellas y foto en la frontera (EES)</a>, que no se pide antes ni se paga.</p></details>
<details class="acc2"><summary>Soy familiar de un ciudadano de la UE. ¿Pagaré?</summary><p>No, si cumples las condiciones para que te reconozcan como familiar.</p></details>
<details class="acc2"><summary>¿Puedo pedir uno para toda la familia?</summary><p>No. Cada persona necesita el suyo, también los niños. Los menores de 18 no pagan.</p></details>
<details class="acc2"><summary>Solo hago escala en un aeropuerto europeo. ¿Lo necesitaré?</summary><p>No, si te quedas en la zona de tránsito internacional. Si sales de ella, sí.</p></details>
<details class="acc2"><summary>¿Puede pedirlo una agencia por mí?</summary><p>Sí, pero la solicitud directa cuesta 20 euros. Todo lo que te cobren de más se lo queda la agencia.</p></details>
<details class="acc2"><summary>Si cambio de pasaporte, ¿me sirve?</summary><p>No. Va unido al pasaporte, así que tendrás que pedir otro.</p></details>
<details class="acc2"><summary>¿Y si me lo deniegan?</summary><p>Podrás recurrir en el país que tomó la decisión, según sus leyes.</p></details>
<details class="acc2"><summary>He pagado un ETIAS en una web. ¿Me sirve?</summary><p>No. El sistema no acepta solicitudes, así que nadie puede tramitarlo todavía. <a href="#guia-webs-oficiales">Cómo distinguir la web oficial</a>.</p></details>
<details class="acc2"><summary>¿El ETIAS será un visado?</summary><p>No. Es una autorización para quienes ya pueden entrar sin visado. No cambia el máximo de 90 días.</p></details>
<details class="acc2"><summary>Tengo pasaporte español y también de otro país. ¿Lo necesitaré?</summary><p>Los ciudadanos de la UE no lo necesitan. Viaja con tu pasaporte español.</p></details>`,
  s:[ETIAS_SRC,ETIAS_PREV,['Unión Europea, web oficial del ETIAS: preguntas frecuentes (en inglés)','https://travel-europe.europa.eu/etias/faq'],['Reglamento (UE) 2018/1240, que crea el ETIAS','https://eur-lex.europa.eu/legal-content/ES/TXT/HTML/?uri=CELEX:32018R1240']]},
 {id:'china-sin-visado',rev:'28/12/2026',t:'Visado para China: los españoles entran sin visado hasta 2028',d:'Hasta 30 días sin visado para turismo, negocios y visitas. Qué pasaporte vale, cómo se cuentan los días, lista de países y qué pueden hacer los mexicanos.',r:['ES-CN','AR-CN','CL-CN','PE-CN','UY-CN'],
  b:`<p>China ha prorrogado hasta el <strong>31 de diciembre de 2028</strong> la exención unilateral de visado para los ciudadanos españoles. Lo anunció el 1 de diciembre de 2026 y lo recoge el Consulado General de España en Pekín.</p>
<div class="note"><b>En resumen</b>Con pasaporte ordinario de <strong>España, Argentina, Chile, Perú o Uruguay</strong> puedes estar hasta <strong>30 días</strong> sin pedir visado.</div>
<h2>Para qué sirve y para qué no</h2><div class="tblw"><table class="tbl"><thead><tr><th>Motivo</th><th>¿Sin visado?</th></tr></thead><tbody>
<tr><td>Turismo</td><td><strong>Sí</strong>, hasta 30 días</td></tr>
<tr><td>Negocios</td><td><strong>Sí</strong>, hasta 30 días</td></tr>
<tr><td>Visitar a familiares o amigos</td><td><strong>Sí</strong>, hasta 30 días</td></tr>
<tr><td>Intercambios y tránsito</td><td><strong>Sí</strong>, hasta 30 días</td></tr>
<tr><td>Trabajar</td><td>No, hace falta visado</td></tr>
<tr><td>Estudios de larga duración</td><td>No, hace falta visado</td></tr>
</tbody></table></div>
<h2>Quién entra en la lista</h2><p>La lista oficial tiene <strong>49 países</strong>. Entre los hispanohablantes están España, Argentina, Chile, Perú y Uruguay, con las mismas condiciones y la misma fecha límite.</p><p>México, Colombia y el resto de países hispanohablantes no están en esta lista. Mira tu caso en la ficha de tu ruta: <a href="#ruta-mx-cn">México → China</a>, <a href="#ruta-co-cn">Colombia → China</a>.</p>
<details class="acc2"><summary>Ver los 49 países</summary><p><strong>América:</strong> Argentina, Brasil, Canadá, Chile, Perú y Uruguay.</p><p><strong>Europa:</strong> Alemania, Andorra, Austria, Bélgica, Bulgaria, Chipre, Croacia, Dinamarca, Eslovaquia, Eslovenia, España, Estonia, Finlandia, Francia, Grecia, Hungría, Irlanda, Islandia, Italia, Letonia, Liechtenstein, Luxemburgo, Macedonia del Norte, Malta, Mónaco, Montenegro, Noruega, Países Bajos, Polonia, Portugal, Reino Unido, Rumanía, Rusia, Suecia y Suiza.</p><p><strong>Asia y Oceanía:</strong> Arabia Saudí, Australia, Baréin, Corea del Sur, Japón, Kuwait, Nueva Zelanda y Omán.</p><p>Brunéi también entra sin visado, sin fecha límite.</p></details>
<h2>Cómo se cuentan los 30 días</h2><p>Se cuentan en días naturales y empiezan <strong>el día siguiente al de tu entrada</strong>. Si llegas el 1 de marzo, el día 1 de la cuenta es el 2 de marzo. No hay límite de entradas ni de días en total, siempre que lo que hagas allí coincida con el motivo del viaje.</p>
<h2>Qué llevar</h2><ul><li><strong>Pasaporte ordinario</strong> válido durante toda la estancia. El pasaporte provisional, el de emergencia y los documentos de viaje no sirven para entrar sin visado.</li><li>Algo que explique tu viaje: los <strong>billetes de avión</strong>, la <strong>reserva de hotel</strong> o una carta de invitación. China lo recomienda, por si te lo preguntan en la frontera.</li></ul><p>No hay que avisar antes a la embajada ni rellenar una solicitud de visado. Puedes salir hacia China desde cualquier país, y los niños tienen las mismas condiciones que los adultos.</p>
<h2>Si eres mexicano: 10 días en tránsito</h2><p>México no está en la lista de 30 días, pero sí en la del <strong>tránsito sin visado de 240 horas</strong>, unos 10 días. Sirve si haces escala en China <strong>camino de otro país</strong>, no para ir y volver a México directamente. Necesitas:</p><ul><li>Pasaporte ordinario con al menos <strong>3 meses</strong> de validez.</li><li>Billete a un tercer país o región con <strong>fecha y asiento confirmados</strong>, dentro de las 240 horas.</li><li>Entrar por uno de los <strong>65 puertos</strong> autorizados y no salir de las 24 provincias permitidas.</li></ul><p>Los 10 días cuentan desde las 00:00 del día siguiente a tu llegada. Colombia, Ecuador y Venezuela no están en esa lista.</p>
<h2>Preguntas frecuentes</h2>
<details class="acc2"><summary>¿Y si quiero quedarme más de 30 días?</summary><p>La exención no lo cubre. Pide el visado en el consulado o centro de visados antes de viajar. Si ya estás en China y te surge un motivo justificado, tienes que pedir un permiso de estancia en la oficina de entradas y salidas de la policía.</p></details>
<details class="acc2"><summary>¿Vale cualquier pasaporte?</summary><p>No. Tiene que ser un pasaporte ordinario y estar vigente todo el viaje. Con un pasaporte provisional necesitas visado.</p></details>
<details class="acc2"><summary>¿Qué pasa después del 31 de diciembre de 2028?</summary><p>No se sabe. Es una medida temporal que China ha ido prorrogando, así que comprueba la fecha si viajas más adelante.</p></details>`,
  s:[...PAIR['ES-CN'].src,...PAIR['AR-CN'].src,['Embajada de China en Estados Unidos, preguntas frecuentes sobre la entrada sin visado','https://us.china-embassy.gov.cn/eng/lsfw/zj/notice/202412/t20241224_11516392.htm'],['Administración Nacional de Inmigración de China, tránsito sin visado','https://en.nia.gov.cn/n147418/n147463/c183412/content.html'],['Gobierno de Shanghái, tránsito de 240 horas','https://english.shanghai.gov.cn/en-Latest-WhatsNew/20260820/bcaad9737db44e6ab788dfd785832b6b.html']]},
 {id:'reino-unido-eta',rev:'29/12/2026',t:'ETA de Reino Unido: precio, requisitos y cómo pedirla',d:'Sin ETA no se embarca y el DNI ya no sirve. Cuesta 20 libras, dura 2 años y se pide en gov.uk. Quién la necesita según su pasaporte y cómo usar la aplicación.',r:['ES-GB','MX-GB','AR-GB'],
  b:`<p>Para viajar al Reino Unido por turismo, negocios o visitas de hasta seis meses, los españoles y muchos latinoamericanos necesitan una <strong>ETA</strong>. Se pide en <a href="https://www.gov.uk/eta" rel="noopener">gov.uk/eta</a> o en la aplicación oficial. Desde el <strong>25 de febrero de 2026</strong> no se puede embarcar sin ella. Según el <strong>Gobierno británico</strong>, cuesta <strong>20 libras</strong> por persona y vale 2 años, o hasta que caduque el pasaporte.</p>
<div class="tblw"><table class="tbl"><thead><tr><th>Lo básico</th><th></th></tr></thead><tbody>
<tr><td>Precio</td><td><strong>20 libras</strong> por persona, sin devolución</td></tr>
<tr><td>Validez</td><td><strong>2 años</strong>, o hasta que caduque el pasaporte</td></tr>
<tr><td>Viajes</td><td>Los que quieras mientras sea válida</td></tr>
<tr><td>Estancia</td><td>Hasta 6 meses en cada visita</td></tr>
<tr><td>Respuesta</td><td>Normalmente en un día. Cuenta hasta 3 días laborables</td></tr>
<tr><td>También sirve para</td><td>Jersey, Guernsey e isla de Man</td></tr>
</tbody></table></div>
<h2>Quién la necesita, según tu pasaporte</h2><div class="tblw"><table class="tbl"><thead><tr><th>Necesitas</th><th>Pasaporte de</th></tr></thead><tbody>
<tr><td><strong>ETA</strong>, 20 libras</td><td><a href="#ruta-es-gb">España</a>, <a href="#ruta-mx-gb">México</a>, <a href="#ruta-ar-gb">Argentina</a>, <a href="#ruta-cl-gb">Chile</a>, <a href="#ruta-pe-gb">Perú</a>, <a href="#ruta-uy-gb">Uruguay</a>, <a href="#ruta-py-gb">Paraguay</a>, <a href="#ruta-cr-gb">Costa Rica</a>, <a href="#ruta-pa-gb">Panamá</a> y <a href="#ruta-gt-gb">Guatemala</a></td></tr>
<tr><td><strong>Visado</strong>, desde 135 libras</td><td><a href="#ruta-co-gb">Colombia</a>, <a href="#ruta-ec-gb">Ecuador</a>, <a href="#ruta-ve-gb">Venezuela</a>, <a href="#ruta-bo-gb">Bolivia</a>, <a href="#ruta-cu-gb">Cuba</a>, <a href="#ruta-do-gb">República Dominicana</a>, <a href="#ruta-hn-gb">Honduras</a>, <a href="#ruta-sv-gb">El Salvador</a>, <a href="#ruta-ni-gb">Nicaragua</a> y <a href="#ruta-gq-gb">Guinea Ecuatorial</a></td></tr>
</tbody></table></div><p>Es la lista oficial del Gobierno británico, actualizada el 10/12/2026.</p>
<h2>Cómo se pide</h2><ol><li>Ten a mano el <strong>pasaporte</strong> con el que vas a viajar, un correo y una tarjeta, Apple Pay o Google Pay.</li><li>Haz una foto del pasaporte y otra de tu cara.</li><li>Responde a las preguntas y paga las 20 libras.</li><li>Repite el proceso <strong>por cada viajero</strong>, también bebés y niños.</li></ol>
<h2>Con la aplicación del móvil</h2><p>La aplicación oficial se llama <strong>UK ETA</strong> y solo está en inglés. Funciona con iPhone 7 o posterior (iOS 16) y con Android 12 o posterior con NFC.</p><ol><li>Fotografía la página de datos del pasaporte.</li><li>Quita las fundas y apoya el móvil sobre el pasaporte para leer el chip.</li><li>Escanea tu cara. A los niños de 9 años o menos no se les pide.</li><li>Hazte la foto, contesta las preguntas y paga.</li></ol><p>Si no lee el chip, la aplicación toma los datos de la foto. <strong>Revísalos uno a uno</strong>: un error retrasa la respuesta o hace que la rechacen. Para pedirla por alguien que no está contigo, usa la web.</p>
<h2>Pasaporte, no DNI</h2><p>Los españoles ya no pueden entrar con DNI. Hace falta pasaporte válido, salvo quien tiene estatus del EU Settlement Scheme vinculado al DNI.</p>
<h2>Qué puedes hacer y qué no</h2><div class="tblw"><table class="tbl"><thead><tr><th>Con la ETA sí</th><th>Con la ETA no</th></tr></thead><tbody>
<tr><td>Turismo y visitas a familia o amigos</td><td>Quedarte más de 6 meses</td></tr>
<tr><td>Viajes de negocios</td><td>Trabajar para una empresa británica o por tu cuenta, salvo actividades pagadas permitidas</td></tr>
<tr><td>Estudios de corta duración</td><td>Vivir allí encadenando visitas</td></tr>
<tr><td>Tránsito pasando el control de pasaportes</td><td>Casarte o registrar una pareja: se pide otro visado</td></tr>
</tbody></table></div>
<h2>Preguntas frecuentes</h2>
<details class="acc2"><summary>¿Cómo sé si mi ETA sigue vigente?</summary><p>Compruébalo en <a href="https://www.gov.uk/check-eta" rel="noopener">gov.uk/check-eta</a> con el pasaporte que usaste al pedirla. Te dice cuándo caduca.</p></details>
<details class="acc2"><summary>Han pasado 3 días y no tengo respuesta.</summary><p>Mira el correo no deseado. Si no hay nada pasados 3 días laborables, escribe al servicio de inmigración británico (UKVI). No viajes hasta recibir la confirmación.</p></details>
<details class="acc2"><summary>Me la han rechazado o me he equivocado en un dato.</summary><p>Hay que pedir otra y pagar de nuevo. No devuelven el dinero.</p></details>
<details class="acc2"><summary>¿Tengo que imprimirla?</summary><p>No hace falta. Va unida al pasaporte de forma digital, así que en la frontera enseñas el pasaporte.</p></details>
<details class="acc2"><summary>Solo hago escala en Londres. ¿La necesito?</summary><p>Sí, si pasas el control de pasaportes. Si te quedas en la zona de tránsito y no lo pasas, no.</p></details>
<details class="acc2"><summary>Tengo pasaporte británico o irlandés además del español.</summary><p>No puedes pedir la ETA. Viaja con el pasaporte británico o irlandés, o con un certificado del derecho a residir (certificate of entitlement).</p></details>
<details class="acc2"><summary>Ya tengo visado o permiso de residencia británico.</summary><p>Entonces no necesitas ETA.</p></details>
<details class="acc2"><summary>He renovado el pasaporte. ¿Me sirve la ETA anterior?</summary><p>No. La ETA termina con el pasaporte con el que la pediste, así que tienes que pedir otra.</p></details>
<details class="acc2"><summary>¿La ETA garantiza la entrada?</summary><p>No. La decisión final es del control de fronteras. Si tienes antecedentes penales o te han negado la entrada antes, el Gobierno británico aconseja valorar un visado de visitante.</p></details>`,
  s:[PROG.GB.src[0],['GOV.UK, cómo pedir la ETA','https://www.gov.uk/eta/apply'],['GOV.UK, quién no necesita la ETA','https://www.gov.uk/eta/when-not-need-eta'],['GOV.UK, cómo usar la aplicación UK ETA','https://www.gov.uk/guidance/using-the-uk-eta-app'],['GOV.UK, comprobar una ETA','https://www.gov.uk/check-eta'],PROG.GB.src[1],['GOV.UK, qué puedes hacer con la ETA','https://www.gov.uk/eta/what-you-can-cannot-do'],PAIR['ES-GB'].src[0]]},
 {id:'canada-eta',rev:'23/12/2026',t:'eTA de Canadá: 7 dólares canadienses y hasta cinco años',d:'Quién la necesita, cuánto tarda y cuándo no hace falta para entrar en Canadá.',r:['ES-CA','CL-CA','MX-CA','AR-CA','CR-CA','PA-CA','UY-CA'],
  b:`<p>Si viajas <strong>en avión</strong> a Canadá y eres de un país exento de visado, como España o Chile, necesitas una <strong>eTA</strong>. También la necesitas para hacer escala en un aeropuerto canadiense. Según el <strong>Gobierno de Canadá</strong>, cuesta <strong>7 dólares canadienses</strong> y vale hasta 5 años, o hasta que caduque el pasaporte.</p>
<div class="tblw"><table class="tbl"><thead><tr><th>Lo básico</th><th></th></tr></thead><tbody>
<tr><td>Precio</td><td><strong>7 dólares canadienses</strong> por persona</td></tr>
<tr><td>Validez</td><td>Hasta <strong>5 años</strong>, o hasta que caduque el pasaporte</td></tr>
<tr><td>Estancia</td><td>Normalmente hasta 6 meses en cada visita</td></tr>
<tr><td>Respuesta</td><td>Casi siempre en minutos. Algunas tardan varios días</td></tr>
<tr><td>Qué necesitas</td><td>Pasaporte, tarjeta y correo electrónico</td></tr>
</tbody></table></div>
<h2>Depende de cómo llegues</h2><div class="tblw"><table class="tbl"><thead><tr><th>Llegas en</th><th>Exento de visado</th><th>México, Argentina, Costa Rica, Panamá y Uruguay</th></tr></thead><tbody>
<tr><td>Avión</td><td>eTA</td><td>eTA si cumples las condiciones. Si no, visado</td></tr>
<tr><td>Coche, autobús, tren o barco</td><td>No hace falta eTA</td><td>Visado</td></tr>
</tbody></table></div>
<p>Para los cinco países de la última columna, la eTA solo vale si has tenido un visado de visitante canadiense en los últimos 10 años o tienes un visado de no inmigrante de Estados Unidos vigente. Lo explicamos paso a paso en <a href="#guia-eta-canada-mexico">eTA de Canadá para mexicanos</a>.</p>
<h2>Tres errores que te dejan en tierra</h2><ol><li><strong>Un número de pasaporte mal escrito.</strong> Si no coincide con el tuyo, la eTA no sirve y hay que pedir otra.</li><li><strong>Cambiar de pasaporte.</strong> La eTA va unida al pasaporte: con uno nuevo necesitas una nueva.</li><li><strong>Pedir una sola para toda la familia.</strong> Cada solicitud es para una persona, también los niños.</li></ol>
<h2>Preguntas frecuentes</h2>
<details class="acc2"><summary>Tengo doble nacionalidad y una es la canadiense.</summary><p>No puedes pedir la eTA. Para volar necesitas tu pasaporte canadiense.</p></details>
<details class="acc2"><summary>Soy residente permanente en Estados Unidos.</summary><p>No necesitas eTA, pero lleva el pasaporte y la prueba de tu residencia.</p></details>
<details class="acc2"><summary>¿Cuándo la pido?</summary><p>Antes de comprar el vuelo. Aunque la mayoría se aprueban en minutos, algunas necesitan documentos y tardan días.</p></details>
<details class="acc2"><summary>¿La eTA garantiza la entrada?</summary><p>No. Al llegar decide el agente de fronteras.</p></details>`,
  s:PROG.CA.src},
 {id:'webs-oficiales',t:'Cómo distinguir la web oficial de un intermediario',d:'Cinco comprobaciones rápidas antes de pagar cualquier autorización de viaje.',r:['ES-US','ES-GB','ES-CA'],
  b:`<p>El Ministerio de Exteriores de España ha avisado de webs fraudulentas que ofrecen tramitar la ETA británica. Pasa lo mismo con otras autorizaciones de viaje. Estas comprobaciones te ayudan a no caer.</p>
<h2>1. Mira el dominio</h2><p>Las webs oficiales usan dominios del gobierno: <strong>.gov</strong> en EE. UU., <strong>canada.ca</strong>, <strong>gov.uk</strong>, <strong>europa.eu</strong>. Un nombre con «esta», «visa» o «etias» no la hace oficial.</p>
<h2>2. Compara el precio</h2><p>En las fichas verificadas de Victyc tienes la tasa oficial y el enlace a la web del gobierno. Si te piden más, estás pagando un servicio extra.</p>
<h2>3. Busca quién está detrás</h2><p>Un intermediario legal debe decir que no es oficial y quién es la empresa. Si no lo dice, no sigas.</p>
<h2>4. Desconfía de las prisas</h2><p>Mensajes como «últimas plazas» son una señal de alerta: las autorizaciones de viaje no se agotan.</p>
<h2>5. Usar un gestor puede tener sentido</h2><p>Para visados consulares complejos, un servicio de tramitación puede ahorrarte tiempo. Que sea una elección, no un engaño.</p><p>Para salir de dudas, pega la dirección en nuestra herramienta <a href="#web-oficial">¿Es oficial esta web?</a></p>`,
  s:[['Consulado de España en Edimburgo, advertencia sobre solicitudes fraudulentas de la ETA (21/05/2025)','https://www.exteriores.gob.es/Consulados/edimburgo/es/Comunicacion/Noticias/Paginas/Articulos/Advertencia-sobre-solicitudes-fraudulentas-de-la-Autorizaci%C3%B3n-Electr%C3%B3nica-de-Viaje-(ETA)--.aspx']]}
];

/* Ampliación de datos verificados (20/12/2026) */
const EXEMPT_SCH=new Set('AR CL CO CR SV GT HN MX NI PA PY PE UY VE'.split(' '));
const VISA_SCH=new Set('BO CU DO EC GQ'.split(' '));
const SCHV_HOW=['Comisión Europea, cómo solicitar un visado Schengen','https://home-affairs.ec.europa.eu/policies/schengen/schengen-visas/applying-schengen-visa_en'];
const SCHV_INS=['Ministerio de Asuntos Exteriores de España, visados Schengen (seguro mínimo de 30.000 €)','https://exteriores.gob.es/Embajadas/islamabad/en/ServiciosConsulares/Paginas/Consular/Visados-Schengen.aspx'];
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
 src:[REG_SRC,['Comisión Europea, subida de la tasa del visado Schengen (13/06/2024)','https://home-affairs.ec.europa.eu/news/schengen-visa-fee-increased-11-june-2024-2024-06-13_en'],SCHV_HOW,SCHV_INS],guide:'visado-schengen'};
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
/* Fichas que se ofrecen a Google (decisión del 28/12/2026): las que ya han salido en búsquedas o tienen texto propio.
   El resto de verificadas siguen en la web con noindex, porque su texto es casi igual al de otra ficha del mismo destino.
   Una ficha nueva solo entra aquí si aporta datos propios de esa pareja de países. */
const IDX={ar:'at au be ca de ee es fr gb it jp lv mt nl pt se sk tr us',bo:'ar at au be bs ca ch cl cn co cr de dk do es fr gb hk it jm jp kr lv mt mx my nl pa pe py rs tr tw us uy vn za',cl:'at au bg ca de dk es fr gb hu jp my pe pt us',co:'ch de dk ec es fr gb it jp mx my ni nl no pl pt si us za',cr:'at au be ca es gr it jp no tr',cu:'ca cl cr ec es hk kr mx ph py rs sv tr us',do:'ar au bs ca ch cl cn co cr cu ee es gb hk jm jp lt lv mx ni nl no nz pa pe pt py rs se sg si th tr tw us uy vn za',ec:'ae am ar at au bb be bh bi bo br bs by ca ch cl cn co cr dm do es fr gb gd ge gy hk hn ht id jm jo jp kh km kz lc lt lu lv mg mh mu mw mx my na no np om pa pe ph pt py qa rs ru rw si th tj tl tr tw tz us uy vc ve vn ws za zm zw',es:'ad ae af ag al am ao ar at au az ba bb bd be bf bg bh bi bj bn bo br bs bt bw by bz ca cd cf cg ch ci cl cm cn co cr cu cv cy cz de dj dk dm do dz ec ee eg er et fi fj fm fr ga gb gd ge gh gm gn gq gr gt gw gy hk hn hr ht hu id ie il in iq ir is it jm jo jp ke kg kh ki km kn kp kr kw kz la lb lc li lk lr ls lt lu lv ly ma mc md me mg mh mk ml mm mn mr mt mu mv mw mx my mz na ne ng ni nl no np nr nz om pa pe pg ph pk pl pt pw py qa ro rs ru rw sa sb sc sd se sg si sk sl sm sn so sr ss st sv sy sz td tg th tl tn to tr tt tv tw tz ua ug us uy uz va vc ve vn vu ws ye za zm zw',gq:'cl cr ec es hk ke kr my ph ro rs sv tr us vn',gt:'au cr es it lt mt',hn:'ar ca cr cu de dk it jm mx us',mx:'ae au bg ca ch cl cy de do ee es fr hu it jp kr lv mt my ni nl no pt ro si th tr us za',ni:'cl co it jm jp us',pa:'ca cr ec fr gr pt se us',pe:'ca cu dk es fr gb hu jp lt mt mx my ni pl pt py rs se tr us',py:'cl es it nl pt',sv:'au be ca ch cr cu de es fi gr is it jp mt no pl pt se us',uy:'ca cl es hu it se us',ve:'au bo cl co de dk do ec es fr gr hu id it jm jp lu lv mt ni pa pt rs se sv us za'};
const isIdx=(o,d)=>isVer(o,d)&&((IDX[o.toLowerCase()]||'').split(' ').includes(d.toLowerCase()));

const G=Object.fromEntries(GUIDES.map(g=>[g.id,g]));

let origin='ES';try{const o=localStorage.getItem('vc-origin');if(o&&REQ[o])origin=o}catch(e){}
const setOrigin=o=>{origin=o;try{localStorage.setItem('vc-origin',o)}catch(e){}};

