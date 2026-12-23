/* Blog de Victyc: artículos de todo tipo (consejos, documentos, Europa, datos, familia, imprevistos).
   Regla: solo datos comprobados en fuentes oficiales; lo orientativo se marca como tal. */
const BCATS={novedades:'Novedades',consejos:'Antes de viajar',documentos:'Documentos',europa:'Europa',datos:'Datos',familia:'Familia',imprevistos:'Imprevistos'};
const UK_ETA=['AR','CL','CR','GT','MX','PA','PY','PE','UY'];
const latamSet=s=>[...s].filter(c=>c!=='ES').sort((a,b)=>coll.compare(nm(a),nm(b)));
const chips=l=>`<div class="chipl">${l.map(c=>`<span>${esc(nm(c))}</span>`).join('')}</div>`;

const vjBy=f=>Object.keys(VIAJE).filter(c=>c!=='XK'&&f(VIAJE[c])).sort((a,b)=>coll.compare(nm(a),nm(b)));
const vjLinks=l=>`<div class="chipl">${l.map(c=>`<a href="${pairLink('ES',c)}">${esc(nm(c))}</a>`).join('')}</div>`;
const vjAcc=(t,l,x,o)=>`<details class="acc2"${o?' open':''}><summary>${t} (${l.length})</summary>${x?`<p>${x}</p>`:''}${vjLinks(l)}</details>`;
const vjTips=l=>`<ul>${l.map(c=>`<li><strong>${esc(nm(c))}</strong>: ${esc(VIAJE[c][4])}</li>`).join('')}</ul>`;
const S_EXT=['Ministerio de Exteriores de España, recomendaciones de viaje por país (consultadas el 23/12/2026)','https://www.exteriores.gob.es/es/ServiciosAlCiudadano/Paginas/Recomendaciones-de-viaje.aspx'];

const POSTS=[
 {id:'vuelo-retrasado-cancelado-indemnizacion',cat:'imprevistos',img:'avion',f:'2026-12-23',t:'Vuelo retrasado o cancelado: cuánto te deben y qué cambia en octubre de 2027',
  d:'De 250 a 600 euros según la distancia. Cuándo te corresponde, qué debe darte la aerolínea mientras esperas y las nuevas normas europeas.',
  r:['ES-US','MX-ES','CO-ES','AR-ES'],
  b:`<p>Si tu vuelo sale de un aeropuerto de la Unión Europea, te protegen las normas europeas <strong>sea cual sea tu nacionalidad</strong> y la aerolínea. También si vuelas hacia la UE con una aerolínea europea.</p>
<h2>Cuánto dinero te corresponde</h2><table class="dt"><tbody><tr><td>Hasta 1.500 km</td><td><strong>250 €</strong></td></tr><tr><td>Más de 1.500 km dentro de la UE, y el resto entre 1.500 y 3.500 km</td><td><strong>400 €</strong></td></tr><tr><td>Más de 3.500 km</td><td><strong>600 €</strong></td></tr></tbody></table><p>Un Bogotá-Madrid o un Ciudad de México-Madrid entran en la última línea. Si te recolocan en otro vuelo y llegas con poco retraso, la aerolínea puede pagar la mitad.</p>
<h2>Cuándo se cobra</h2><ul><li>Llegas a tu destino con <strong>3 horas o más</strong> de retraso. En vuelos de más de 3.500 km con origen o destino fuera de la UE, el umbral es de 4 horas.</li><li>Te cancelan el vuelo sin avisarte con tiempo.</li><li>No te dejan subir por exceso de reservas.</li></ul><p>No se cobra si la causa es <strong>extraordinaria</strong>, como el mal tiempo. Aun así, conservas el derecho a comida, hotel y vuelo alternativo.</p>
<h2>Mientras esperas</h2><p>La aerolínea debe darte comida y bebida a partir de 2, 3 o 4 horas de espera, según la distancia, y hotel si tienes que pasar la noche. Si el retraso llega a <strong>5 horas</strong>, puedes renunciar al viaje y pedir que te devuelvan el dinero.</p>
<h2>Cómo reclamar</h2><details class="acc2" open><summary>1. Guarda las pruebas</summary><p>Tarjeta de embarque, reserva, mensajes de la aerolínea y tiques de lo que gastes.</p></details><details class="acc2"><summary>2. Escribe primero a la aerolínea</summary><p>En su web, con el formulario de reclamación. No hace falta pagar a ningún intermediario.</p></details><details class="acc2"><summary>3. Si no responde o se niega</summary><p>Acude a la autoridad del país donde ocurrió el problema. En España es la Agencia Estatal de Seguridad Aérea (AESA).</p></details>
<h2>Qué cambia el 23 de octubre de 2027</h2><p>La UE ya ha aprobado la reforma: el <strong>Reglamento (UE) 2026/2202</strong>. Las cantidades no bajan. Hasta esa fecha valen las normas actuales.</p>
<ul><li>Podrás llevar un <strong>accesorio personal gratis</strong> en cabina: 40×30×15 cm o lo que quepa bajo el asiento.</li><li>El precio que se muestre por defecto incluirá una maleta de mano.</li><li>Si no haces el vuelo de ida, <strong>no podrán anularte la vuelta</strong> ni cobrarte por ello.</li><li>Corregir una errata en tu nombre será gratis al menos una vez, si lo pides 48 horas antes.</li><li>La aerolínea deberá decirte cómo pedir la compensación en 96 horas.</li><li>Tendrás <strong>9 meses</strong> para pedirla y la aerolínea, 30 días para pagar o justificar por qué no.</li><li>Si en 3 horas no te ofrecen otro transporte, podrás buscarlo tú y pedir que te lo paguen, con un límite del 400 % del billete.</li></ul>`,
  s:[['Tu Europa, derechos de los pasajeros aéreos','https://europa.eu/youreurope/citizens/travel/passenger-rights/air/index_es.htm'],['Diario Oficial de la UE, Reglamento (UE) 2026/2202','https://eur-lex.europa.eu/legal-content/ES/TXT/HTML/?uri=OJ:L_202602202'],['Comisión Europea, acuerdo sobre los derechos de los pasajeros (15/06/2026)','https://transport.ec.europa.eu/news-events/news/commission-welcomes-landmark-agreement-revised-air-passenger-rights-2026-06-15_en']]},

 {id:'paises-vacuna-fiebre-amarilla',cat:'documentos',img:'br',f:'2026-12-23',t:'Qué países exigen la vacuna de la fiebre amarilla: lista completa',
  d:'Dónde es obligatoria, dónde depende de tu escala y cómo conseguir el certificado, que vale para toda la vida.',
  r:['ES-GH','ES-NG','ES-BR','ES-TH'],
  b:()=>{const O=vjBy(x=>x[2]==='O'),R=vjBy(x=>'RFSCPT'.includes(x[2]||'-')),Q=vjBy(x=>x[2]==='B'||x[2]==='Q');return `<p>Hay <strong>${O.length} países</strong> que piden el certificado a todos los viajeros y otros <strong>${R.length}</strong> que solo lo piden según de dónde llegues. Lo segundo pilla a mucha gente: puede bastar con una escala.</p>
<h2>Obligatoria para todos</h2><p>Sin el certificado pueden no dejarte entrar.</p>${vjLinks(O)}
<h2>Depende de dónde vengas</h2><p>Si vuelas directo desde España no la necesitas. Sí te la pueden pedir si llegas de un país con fiebre amarilla o haces escala en él, y eso incluye zonas de Sudamérica y África. Míralo si sales de Brasil, Colombia, Perú, Bolivia, Ecuador o Venezuela.</p>${vjAcc('Ver los países',R)}
<h2>Recomendada, aunque no siempre obligatoria</h2>${vjLinks(Q)}
<h2>Cómo conseguir el certificado</h2><ul><li>En España, solo en un <strong>Centro de Vacunación Internacional</strong> autorizado. Pide cita con 4 a 6 semanas.</li><li>Vacúnate al menos <strong>10 días antes</strong> del viaje.</li><li>Con <strong>una dosis</strong> basta y el certificado vale <strong>toda la vida</strong>, aunque el tuyo ponga 10 años.</li><li>La tasa oficial es de <strong>19,46 €</strong> por vacuna (modelo 790-058).</li></ul>
<h2>Quién debe consultarlo antes</h2><details class="acc2"><summary>Bebés y niños</summary><p>No se vacuna a menores de 6 meses. De 6 a 8 meses se valora cada caso. Desde los 9 meses se recomienda si viajan a una zona de riesgo.</p></details><details class="acc2"><summary>Mayores de 60 años</summary><p>El riesgo de efectos graves es mayor: el médico valora si compensa.</p></details><details class="acc2"><summary>Embarazo, lactancia, alergia al huevo o defensas bajas</summary><p>Consúltalo siempre. Si no puedes vacunarte, el centro te da un <strong>certificado médico de exención</strong> para llevar en el viaje.</p></details>
<h2>¿Y desde América Latina?</h2><p>La lista de países sirve de orientación, pero la vacuna se pone en los centros autorizados de tu país. Confirma el requisito con la embajada del destino.</p>`},
  s:[S_EXT,['Ministerio de Sanidad, fiebre amarilla: información para el viajero','https://www.sanidad.gob.es/areas/sanidadExterior/laSaludTambienViaja/consejosSanitarios/docs/2023_FiebreAmarilla_ULT_vf.pdf'],['Ministerio de Sanidad, preguntas sobre vacunación internacional','https://www.sanidad.gob.es/areas/sanidadExterior/laSaludTambienViaja/centrosVacunacionInternacional/faq.htm'],['Ministerio de Sanidad, tasa por vacunación internacional','https://www.sanidad.gob.es/areas/sanidadExterior/laSaludTambienViaja/centrosVacunacionInternacional/tasa_Vacunacion_Internacional.htm']]},

 {id:'paises-pasaporte-6-meses-validez',cat:'documentos',img:'th',f:'2026-12-23',t:'Países que piden 6 meses de validez en el pasaporte',
  d:'La lista completa, los que se conforman con menos y por qué te pueden dejar en tierra con un pasaporte que aún no ha caducado.',
  r:['ES-TH','ES-ID','ES-EG','ES-CN'],
  b:()=>{const g=k=>vjBy(x=>x[3]===k),s=g('6'),t=g('3'),u=g('1'),e=g('e');return `<p>Tu pasaporte puede estar en vigor y no servirte. <strong>${s.length} países</strong> piden que le queden al menos <strong>6 meses</strong> de validez, y es la aerolínea quien lo comprueba en el mostrador.</p>
<h2>Piden 6 meses</h2><p>Son los que indica el Ministerio de Exteriores para quien viaja con pasaporte español.</p>${vjAcc('Ver la lista completa',s,'',1)}
<h2>Se conforman con menos</h2>${vjAcc('3 meses',t)}${vjAcc('1 mes después de salir',u)}${vjAcc('Válido durante el viaje',e)}
<h2>¿Y Europa?</h2><p>Para entrar en el espacio Schengen con pasaporte de fuera de la UE bastan 3 meses desde la salida, pero además debe tener menos de 10 años. Lo contamos en <a href="#blog-pasaporte-validez-europa">la regla de los 3 meses y los 10 años</a>.</p>
<h2>Haz la cuenta en un minuto</h2><ul><li>Mira la fecha de caducidad de tu pasaporte.</li><li>Réstale 6 meses.</li><li>Si tu viaje es después de esa fecha, renuévalo antes de comprar el vuelo.</li></ul><p>Ejemplo: si caduca el 30 de septiembre de 2027, para estos países cuenta como si terminara el 30 de marzo de 2027.</p>
<h2>Revisa también las páginas</h2><p>Algunos destinos piden una o dos páginas en blanco para sellos y visados. Si te quedan pocas, renuévalo aunque no haya caducado.</p>
<h2>Con otro pasaporte</h2><p>Esta lista es la de los viajeros españoles. Con otra nacionalidad suele coincidir, pero confírmalo en la embajada del destino. Si vas justo de tiempo, esto te interesa: <a href="#blog-perder-pasaporte-extranjero">qué hacer sin pasaporte en el extranjero</a>.</p>`},
  s:[S_EXT]},

 {id:'moneda-efectivo-tarjeta-por-pais',cat:'consejos',img:'jp',f:'2026-12-23',t:'Efectivo o tarjeta: qué dinero llevar según el país',
  d:'Dónde se paga en dólares o en euros, dónde la tarjeta casi no sirve y cuánto efectivo puedes llevar sin declararlo.',
  r:['ES-JP','ES-CU','ES-VN','ES-EG'],
  b:()=>{const W=l=>l.filter(c=>VIAJE[c]);const usd=vjBy(x=>x[1]==='USD').filter(c=>c!=='US');return `<p>Cada país tiene sus manías con el dinero. Aquí tienes las que más problemas dan, agrupadas para que encuentres tu destino en segundos.</p>
<h2>Se paga en dólares de EE. UU.</h2>${vjLinks([...usd,'PA'].sort((a,b)=>coll.compare(nm(a),nm(b))))}<p>En Panamá el dólar convive con el balboa. En Ecuador y El Salvador es la moneda del país.</p>
<h2>Usan el euro sin ser de la UE</h2>${vjLinks(W(['AD','MC','SM','VA','ME']))}
<h2>Lleva efectivo: la tarjeta falla</h2>${vjTips(W(['AF','GQ','GW','IQ','JP','LR','NE','NR','RW','SB','SL','SO','UG','UZ']))}
<h2>La moneda no sale del país</h2><p>Cambia lo justo: luego no podrás recuperarlo en casa.</p>${vjTips(W(['BD','DZ','KH','LY','SL']))}
<h2>Límites de efectivo más bajos de lo normal</h2><p>Muchos países piden declarar a partir de 10.000 dólares o euros. Estos son más estrictos:</p>${vjTips(W(['CU','EG','KI','MG','MZ','SD','TJ','VN']))}
<h2>Al entrar o salir de la Unión Europea</h2><p>Si llevas <strong>10.000 euros o más</strong>, o su equivalente en otra moneda, tienes que declararlo en la aduana. Cuentan los billetes, los cheques de viaje y también algunas monedas y lingotes de oro. El límite es <strong>por persona</strong>, y por los menores declaran sus padres. Si no lo haces, pueden retener el dinero y multarte.</p>
<h2>Tres costumbres que ahorran disgustos</h2><ul><li>Guarda los recibos de cambio: en países como India, Etiopía, Nepal o Sri Lanka te los pueden pedir.</li><li>Cambia en bancos u oficinas autorizadas, nunca en la calle.</li><li>Lleva dos tarjetas distintas y guárdalas separadas.</li></ul>`},
  s:[S_EXT,['Comisión Europea, control de efectivo en las fronteras de la UE','https://taxation-customs.ec.europa.eu/customs/customs-controls/prohibitions-restrictions/eu-cash-controls_en']]},

 {id:'cuanto-dinero-piden-estudiar-extranjero',cat:'datos',img:'graduacion',f:'2026-12-23',t:'Cuánto dinero te piden para estudiar en el extranjero, país por país',
  d:'Los fondos que exige el visado de estudiante, cuántas horas puedes trabajar y dónde te dejan quedarte al terminar.',
  r:['MX-ES','CO-ES','ES-US','AR-DE'],
  b:()=>{const T=k=>`<ul>${EST_C.filter(c=>EST[c][k]).map(c=>`<li><a href="#estudiar-${c.toLowerCase()}"><strong>${esc(nm(c))}</strong></a>: ${esc(EST[c][k])}</li>`).join('')}</ul>`;return `<p>Para dar un visado de estudiante, casi todos los países quieren ver que puedes mantenerte. La cifra y la forma de demostrarla cambian mucho de uno a otro.</p>
<h2>Cuánto dinero debes demostrar</h2><p>Es dinero para vivir. La matrícula suele ir aparte.</p>${T('f')}
<h2>Cuántas horas puedes trabajar</h2>${T('w')}
<h2>Qué pasa al terminar</h2><p>Muchos países te dejan quedarte un tiempo para buscar empleo.</p>${T('p')}
<h2>Cómo se demuestra el dinero</h2><details class="acc2" open><summary>Cuenta bloqueada</summary><p>Ingresas el dinero antes de viajar y te lo liberan mes a mes. Es lo habitual en Alemania.</p></details><details class="acc2"><summary>Extractos bancarios</summary><p>Tuyos o de quien te mantiene, con una carta que lo explique si el consulado la pide.</p></details><details class="acc2"><summary>Beca</summary><p>La carta de concesión suele valer como prueba. Mira las <a href="#becas">becas abiertas</a> antes de tocar tus ahorros.</p></details>
<p>Tienes la comparación completa en <a href="#estudiar">Estudiar fuera</a>.</p>`},
  get s(){return EST_C.filter(c=>EST[c].f).map(c=>[`${nm(c)}: web oficial`,EST[c].u])}},

 {id:'tailandia-30-dias-visado',cat:'novedades',img:'th',f:'2026-12-21',t:'Tailandia recorta a 30 días la entrada sin visado y México y Colombia ya necesitan visado',
  d:'Desde el 15 de septiembre de 2026 se acabaron los 60 días sin visado. Quién sigue entrando libre y quién tiene que pedir el visado electrónico.',
  r:['ES-TH','MX-TH','CO-TH','AR-TH'],
  b:`<p>Tailandia cambió sus reglas de entrada el <strong>15 de septiembre de 2026</strong>. La exención de <strong>60 días</strong> que tenían 93 países desapareció y se sustituyó por una nueva lista mucho más corta. Si viajas este invierno, conviene revisarlo antes de comprar el vuelo.</p>
<h2>Qué ha cambiado</h2><ul><li>La estancia sin visado para turismo baja a <strong>30 días</strong>.</li><li>Solo la tienen <strong>60 países y territorios</strong>. Las nuevas reglas se publicaron en la Gaceta Real el 31 de agosto de 2026.</li><li>Por frontera terrestre, la exención se puede usar <strong>dos veces por año natural</strong>, con algunas excepciones para países vecinos.</li><li>Quien entró hasta el 14 de septiembre conserva los 60 días de entonces.</li></ul>
<h2>España: sí, 30 días</h2><p>España está en la nueva lista. Con pasaporte español puedes entrar en Tailandia <strong>sin visado hasta 30 días</strong> por turismo. Para más tiempo, estudiar o trabajar necesitas visado.</p>
<h2>América Latina: ningún país en la lista de 30 días</h2><p>En la lista oficial de 60 países <strong>no aparece ningún país latinoamericano</strong>. Hay dos situaciones:</p>
<details class="acc2" open><summary>Argentina, Brasil, Chile y Perú</summary><p>Tienen <strong>acuerdos bilaterales</strong> de exención de visado con Tailandia, que siguen vigentes según el Ministerio de Asuntos Exteriores tailandés y permiten estancias de hasta <strong>90 días</strong>. Confírmalo con la embajada antes de viajar.</p></details>
<details class="acc2"><summary>México, Colombia y el resto</summary><p>Si tu país no está en la lista de 30 días ni tiene acuerdo bilateral, como México, Colombia, Cuba, República Dominicana, Ecuador, Guatemala, Panamá o Uruguay, <strong>necesitas visado</strong>. Se pide por internet en el portal oficial <a href="https://www.thaievisa.go.th/">thaievisa.go.th</a>.</p></details>
<h2>Cuidado con las webs que cobran de más</h2><p>El visado tailandés se tramita en <strong>thaievisa.go.th</strong>. Desconfía de páginas con nombres parecidos que cobran «gestión» por el mismo formulario.</p>
<h2>Revisa tu ruta</h2><p>Ya hemos actualizado las fichas de Victyc. Mira la ficha desde <a href="#ruta-es-th">España</a>, <a href="#ruta-mx-th">México</a>, <a href="#ruta-co-th">Colombia</a> o <a href="#ruta-ar-th">Argentina</a>.</p>`,
  s:[['Autoridad de Turismo de Tailandia (TAT News), nuevas exenciones de 30 y 15 días desde el 15/09/2026','https://www.tatnews.org/2026/09/thailand-introduces-new-30-day-and-15-day-visa-exemption-rules-from-15-september/'],['Ministerio de Asuntos Exteriores de Tailandia, lista de países con exención de 30 días (15/09/2026)','https://image.mfa.go.th/mfa/0/zE6021nSnu/0303/%E0%B8%9C.30.pdf'],['Ministerio de Asuntos Exteriores de Tailandia, resumen de la revisión de exenciones de visado de 2026','https://image.mfa.go.th/mfa/0/wdW3FTtVMc/2026-05-22/%E0%B8%95%E0%B8%B2%E0%B8%A3%E0%B8%B2%E0%B8%87%E0%B8%97%E0%B8%9A%E0%B8%97%E0%B8%A7%E0%B8%99%E0%B8%A1%E0%B8%B2%E0%B8%95%E0%B8%A3%E0%B8%81%E0%B8%B2%E0%B8%A3_ver._eng.pdf'],['Gobierno de Tailandia, portal oficial de visados electrónicos','https://www.thaievisa.go.th/']]},

 {id:'vuelos-eeuu-declaracion-congo',cat:'novedades',img:'us',f:'2026-12-21',t:'Vuelos a Estados Unidos: la declaración que te pedirá la aerolínea antes de embarcar',
  d:'Todos los pasajeros deben declarar que no han estado en la República Democrática del Congo en los últimos 21 días. Quién la firma y qué pasa si no lo haces.',
  r:['MX-US','ES-US','CO-US','AR-US'],
  b:`<p>Si vuelas a Estados Unidos, o haces escala allí, la aerolínea te pedirá una <strong>declaración de salud</strong> antes de embarcar. La exige el CDC, la agencia de salud pública de EE. UU., por el brote de ébola en la República Democrática del Congo.</p>
<h2>Qué declaras</h2><p>Que <strong>no has estado en la República Democrática del Congo en los 21 días anteriores</strong> a tu vuelo. Cuenta también una escala en un aeropuerto del Congo, aunque no salgas del avión.</p>
<h2>A quién afecta</h2><ul><li>A <strong>todos</strong> los pasajeros de vuelos internacionales a EE. UU., también en conexión.</li><li>Da igual si viajas con visa, con ESTA, con pasaporte estadounidense o con green card.</li><li>Por los menores de 18 años firma uno de los padres, el tutor u otro adulto autorizado.</li></ul>
<h2>Cómo se hace</h2><p>No hay que pedir nada por internet ni pagar. Lo gestiona <strong>la aerolínea</strong>: con una firma en papel o digital, una casilla en la web al facturar o de palabra en el mostrador. El formulario oficial existe en español.</p>
<h2>Desde cuándo y hasta cuándo</h2><p>Se aplica desde el <strong>3 de noviembre de 2026</strong> y el CDC la renovó en diciembre de 2026. Revisa la página oficial del CDC antes de volar, porque puede prorrogarse o terminar.</p>
<h2>Qué pasa si no la firmas</h2><p>La aerolínea <strong>no te dejará embarcar</strong>. Declarar algo falso a sabiendas puede ser un delito federal en EE. UU. Si te equivocas al responder, avisa a tu aerolínea: el CDC no puede corregir declaraciones.</p>
<h2>Lo demás no cambia</h2><p>Sigues necesitando tu <a href="#guia-visa-americana-mexico">visa americana</a> o tu <a href="#guia-esta-precio">ESTA</a>, como siempre.</p>`,
  s:[['CDC, orden de declaración para todos los viajeros aéreos a EE. UU.','https://www.cdc.gov/port-health/legal-authorities/attestation-order.html'],['CDC, situación del brote de ébola','https://www.cdc.gov/ebola/situation-summary/']]},

 {id:'regla-90-180',cat:'europa',img:'fr',f:'2026-12-21',t:'La regla de los 90 días en 180, explicada con ejemplos',
  d:'Cómo se cuentan de verdad los días en el espacio Schengen, por qué no se «reinicia» al salir y cómo evitar pasarte.',
  r:['MX-ES','AR-FR','CO-IT'],
  b:`<p>Si viajas a Europa sin visado desde México, Argentina, Colombia, Chile, Perú o la mayoría de países de América Latina, puedes quedarte en el espacio Schengen <strong>hasta 90 días dentro de cualquier periodo de 180 días</strong>. Parece sencillo, pero es la regla que más confusión provoca.</p>
<h2>La regla, en 20 segundos</h2><div class="ytsh"><iframe src="https://www.youtube-nocookie.com/embed/vE-jM5cuob8?rel=0" title="¿Cuántos días puedes estar en Europa? La regla 90/180" loading="lazy" allow="accelerometer; encrypted-media; picture-in-picture" allowfullscreen></iframe></div>
<h2>No son 90 días por viaje</h2><p>Los 90 días se cuentan sumando <strong>todas</strong> tus estancias en los 29 países que aplican la regla. Salir de Europa unos días no pone el contador a cero.</p>
<h2>La ventana se mueve contigo</h2><p>Cada día que pasas en Schengen, mira hacia atrás 180 días y suma cuántos estuviste dentro. Si la suma, contando el día de hoy, pasa de 90, te has excedido. El día de entrada y el de salida cuentan como días completos.</p>
<h2>Tres ejemplos</h2>
<details class="acc2" open><summary>Un viaje largo de una vez</summary><p>Entras el 1 de marzo y te quedas 90 días seguidos. Has agotado el cupo: no podrás volver hasta que los días de ese viaje vayan quedando fuera de la ventana de 180 días.</p></details>
<details class="acc2"><summary>Varios viajes cortos</summary><p>Haces tres viajes de 30 días en cinco meses. Al empezar el tercero ya llevas 60 días dentro de la ventana, así que solo te quedan 30. Un cuarto viaje en esas fechas ya te haría superar el límite.</p></details>
<details class="acc2"><summary>Salir unos días y volver</summary><p>Pasas 80 días en España, vas una semana a Marruecos y vuelves. Los 80 días siguen contando: solo te quedan 10 días hasta que los primeros días del viaje salgan de la ventana.</p></details>
<h2>Por qué ahora importa más</h2><p>Desde el <strong>10 de abril de 2026</strong> funciona en todas las fronteras el Sistema de Entradas y Salidas (EES), que sustituye los sellos del pasaporte y registra cada entrada y salida. Así se detectan automáticamente las estancias que superan el límite.</p>
<h2>Calcúlalo antes de comprar el vuelo</h2><p>En nuestra <a href="#calculadora-schengen">calculadora Schengen 90/180</a> puedes añadir tus viajes y ver cuántos días te quedan. La Comisión Europea tiene también su propia calculadora oficial.</p>`,
  s:[['Comisión Europea, calculadora de estancias cortas','https://home-affairs.ec.europa.eu/policies/schengen/schengen-visas/short-stay-calculator_en'],['Comisión Europea, Sistema de Entradas y Salidas (EES)','https://home-affairs.ec.europa.eu/policies/schengen-borders-and-visa/smart-borders/entry-exit-system_en'],['Tu Europa, documentos de viaje para ciudadanos de fuera de la UE','https://europa.eu/youreurope/citizens/travel/entry-exit/non-eu-nationals/index_en.htm']]},

 {id:'ees-sistema-entradas-salidas',cat:'europa',img:'de',f:'2026-12-21',t:'Sistema de Entradas y Salidas (EES): así funciona en las fronteras de Europa',
  d:'El Sistema de Entradas y Salidas de la UE sustituye a los sellos del pasaporte por un registro biométrico. Qué datos toma y a quién afecta.',
  r:['MX-ES','AR-IT','CL-FR'],
  b:`<p>El <strong>Sistema de Entradas y Salidas (EES)</strong> es el registro automático de las personas de fuera de la UE que viajan a Europa para estancias cortas. Empezó a funcionar de forma progresiva el <strong>12 de octubre de 2025</strong> y está plenamente operativo desde el <strong>10 de abril de 2026</strong>.</p>
<h2>Qué cambia para ti</h2><ul><li>Ya no te sellan el pasaporte: el EES <strong>sustituye los sellos</strong>.</li><li>La primera vez que cruzas, te toman las <strong>huellas dactilares</strong> y una <strong>foto de la cara</strong>.</li><li>Cada entrada y salida queda registrada con fecha y lugar.</li></ul>
<h2>Qué datos guarda</h2><p>Tu nombre, los datos del pasaporte, las huellas y la imagen facial, y la fecha y el lugar de cada entrada y salida. También registra las denegaciones de entrada.</p>
<h2>A quién afecta</h2><p>A los ciudadanos de fuera de la UE que viajan para estancias cortas, tanto si necesitan visado como si no. Se aplica en las fronteras exteriores de 29 países europeos.</p>
<h2>EES no es ETIAS</h2><p>Son dos sistemas distintos. El EES ya funciona y no hay que pedir nada: se hace en la frontera. El <a href="#guia-etias">ETIAS</a> será una autorización previa que se pedirá por internet, pero todavía no está en marcha.</p>
<h2>Consejo práctico</h2><p>Como el sistema calcula solo tus días de estancia, conviene llevar la cuenta de la <a href="#blog-regla-90-180">regla de 90 días en 180</a> antes de cada viaje.</p>`,
  s:[['Comisión Europea, Sistema de Entradas y Salidas (EES)','https://home-affairs.ec.europa.eu/policies/schengen-borders-and-visa/smart-borders/entry-exit-system_en'],['Comisión Europea, el EES empezó a funcionar el 12 de octubre de 2025','https://home-affairs.ec.europa.eu/news/new-entryexit-system-went-live-12-october-2025-10-13_en']]},

 {id:'pasaporte-validez-europa',cat:'documentos',img:'avion',f:'2026-12-21',t:'Validez del pasaporte para viajar a Europa: la regla de los 3 meses y los 10 años',
  d:'Cuánta vigencia debe tener tu pasaporte para entrar en el espacio Schengen: 3 meses tras la salida y expedido hace menos de 10 años. Con ejemplos.',
  r:['MX-ES','PE-ES','CO-ES'],
  b:`<p>Si no eres ciudadano de la UE, tu pasaporte tiene que cumplir <strong>dos condiciones</strong> el día que entras en el espacio Schengen. No basta con que «no esté caducado».</p>
<div class="note"><b>En resumen</b>Válido al menos <strong>3 meses después</strong> del día en que sales de la UE y expedido en los <strong>últimos 10 años</strong>. Tienen que cumplirse las dos.</div>
<h2>1. Validez de 3 meses tras la salida</h2><p>Debe seguir siendo válido al menos <strong>3 meses después del día en que piensas salir</strong> de la UE. Si viajas del 1 al 20 de julio, el pasaporte tiene que valer como mínimo hasta el 20 de octubre.</p>
<h2>2. Expedido hace menos de 10 años</h2><p>Además, tiene que haberse expedido <strong>en los últimos 10 años</strong> contando desde el día de entrada. Es la condición que más se olvida, sobre todo con pasaportes que tienen la fecha de caducidad prorrogada.</p>
<h2>Ejemplos</h2><div class="tblw"><table class="tbl"><thead><tr><th>Viaje</th><th>Pasaporte</th><th>¿Cumple?</th></tr></thead><tbody>
<tr><td>Del 1 al 20 de julio de 2027</td><td>Expedido en 2020, caduca el 15 de diciembre de 2027</td><td><strong>Sí</strong></td></tr>
<tr><td>Del 1 al 20 de julio de 2027</td><td>Expedido en 2020, caduca el 30 de septiembre de 2027</td><td><strong>No</strong>: le faltan los 3 meses tras la salida</td></tr>
<tr><td>Entrada el 1 de julio de 2027</td><td>Expedido el 1 de marzo de 2017, vigente hasta 2028</td><td><strong>No</strong>: se expidió hace más de 10 años</td></tr>
</tbody></table></div>
<h2>En qué países se aplica</h2><p>En los <strong>29 países del espacio Schengen</strong>: 25 de la UE (entre ellos España, Francia, Italia, Alemania y Portugal) más Islandia, Liechtenstein, Noruega y Suiza. <strong>Irlanda y Chipre</strong> no aplican las normas comunes y tienen reglas propias; el Reino Unido tampoco forma parte de Schengen.</p>
<h2>¿Y cuánto tiempo puedo quedarme?</h2><p>Como máximo <strong>90 días dentro de cada periodo de 180</strong>, con o sin visado. Calcúlalo con nuestra <a href="#calculadora-schengen">calculadora Schengen</a> o lee <a href="#blog-regla-90-180">cómo funciona la regla 90/180</a>.</p>
<h2>Qué más pueden pedirte en la frontera</h2><ul><li>Justificar el motivo del viaje.</li><li>Pruebas de que tienes medios económicos suficientes.</li><li>Una carta de invitación o la reserva del alojamiento.</li><li>El billete de vuelta o de salida.</li></ul><p>Los menores necesitan <strong>su propio pasaporte</strong>. Si te deniegan la entrada puedes recurrir según la ley de ese país, pero el recurso no suspende la decisión.</p>
<h2>Fuera de Europa, cada país pone su regla</h2><p>Muchos países piden <strong>seis meses</strong> de validez, como Estados Unidos para la entrevista de visado. Antes de cada viaje, revisa la ficha de tu ruta en Victyc, por ejemplo <a href="#ruta-mx-es">de México a España</a> o <a href="#ruta-co-es">de Colombia a España</a>.</p>
<h2>Preguntas frecuentes</h2>
<details class="acc2"><summary>¿Los 3 meses cuentan desde la entrada o desde la salida?</summary><p>Desde la <strong>fecha prevista de salida</strong> de la UE, no desde la entrada.</p></details>
<details class="acc2"><summary>Mi pasaporte vale más de 10 años. ¿Sirve?</summary><p>Solo mientras no hayan pasado 10 años desde la fecha de expedición el día que entras. Mira la fecha de expedición, no solo la de caducidad.</p></details>
<details class="acc2"><summary>¿Esto afecta a los ciudadanos de la UE?</summary><p>No. Estas dos condiciones son para nacionales de países de fuera de la UE.</p></details>`,
  s:[['Tu Europa, documentos de viaje para ciudadanos de fuera de la UE','https://europa.eu/youreurope/citizens/travel/entry-exit/non-eu-nationals/index_es.htm']]},

 {id:'seguro-viaje-schengen',cat:'documentos',img:'it',f:'2026-12-21',t:'Seguro médico para el visado Schengen: 30.000 euros y qué debe cubrir',
  d:'Si necesitas visado para Europa, el seguro de viaje es obligatorio. Esto es lo que tiene que incluir.',
  r:['BO-ES','EC-ES','DO-ES','CU-ES'],
  b:`<p>Para pedir un <strong>visado Schengen</strong> de corta duración tienes que presentar un seguro médico de viaje. Es un requisito común a todos los países de Schengen.</p>
<h2>Quién lo necesita</h2><p>Entre los países hispanohablantes, necesitan visado Schengen los ciudadanos de ${latamSet(VISA_SCH).map(c=>esc(nm(c))).join(', ')}. El resto de América Latina entra sin visado, aunque llevar seguro sigue siendo muy recomendable.</p>
<h2>Las condiciones del seguro</h2><ul><li>Cobertura mínima de <strong>30.000 euros</strong>.</li><li>Debe cubrir la <strong>repatriación por motivos médicos</strong>, la atención médica urgente, la hospitalización de urgencia y el fallecimiento.</li><li>Tiene que ser válido en <strong>todos los países de Schengen</strong> y durante <strong>toda la estancia</strong>.</li><li>Se recomienda contratarlo en tu país de residencia, pero las reclamaciones deben poder cobrarse en Europa.</li></ul>
<h2>Si pides un visado de varias entradas</h2><p>El seguro tiene que cubrir el primer viaje. Al pedirlo firmas una declaración de que contratarás seguro para los siguientes.</p>
<h2>Lo que cuesta el visado</h2><p>La tasa del visado Schengen es de <strong>90 euros</strong> para adultos y <strong>45 euros</strong> para niños de 6 a 11 años, desde el 11 de junio de 2024. El seguro se paga aparte.</p>`,
  s:[['Ministerio de Asuntos Exteriores de Croacia, seguro médico de viaje para el visado Schengen','https://mvep.gov.hr/consular-information-130483/visas-180450/travel-medical-insurance-257755/257755'],['Comisión Europea, subida de la tasa del visado Schengen (13/06/2024)','https://home-affairs.ec.europa.eu/news/schengen-visa-fee-increased-11-june-2024-2024-06-13_en'],REG_SRC]},

 {id:'foto-visa-americana',cat:'documentos',img:'us',f:'2026-12-21',t:'La foto para la visa americana: sin gafas y con fondo blanco',
  d:'Los requisitos oficiales de la foto que subes al DS-160 y los errores que hacen que la rechacen.',
  r:['MX-US','CO-US','PE-US','AR-US'],
  b:`<p>La foto es uno de los motivos más habituales de retraso en la <a href="#guia-ds-160">solicitud del DS-160</a>. El Departamento de Estado de EE. UU. publica estos requisitos.</p>
<h2>Lo básico</h2><ul><li><strong>En color</strong> y tomada en los <strong>últimos 6 meses</strong>.</li><li>Fondo <strong>blanco o blanco roto</strong>, liso.</li><li>Expresión neutra y los dos ojos abiertos.</li><li>La cabeza, de la barbilla a la parte de arriba, debe ocupar entre el <strong>50 % y el 69 %</strong> de la altura de la imagen.</li></ul>
<h2>Gafas: no</h2><p>Las gafas <strong>ya no se permiten</strong> en las fotos de visado. Solo hay excepciones médicas muy raras, con un certificado firmado.</p>
<h2>Gorros y velos</h2><p>No se permiten, salvo que los uses a diario por motivos religiosos. Aun así, la cara tiene que verse completa y sin sombras.</p>
<h2>Foto impresa</h2><p>Si te la piden en papel, mide <strong>5 x 5 cm</strong> (2 x 2 pulgadas) y va en papel fotográfico.</p>
<p>La decisión final sobre si una foto es válida la toma la embajada o el consulado.</p>`,
  s:[['Departamento de Estado de EE. UU., requisitos de la foto','https://travel.state.gov/content/travel/en/us-visas/visa-information-resources/photos.html']]},

 {id:'menores-viajar-solos-espana',cat:'familia',img:'es-barcelona',f:'2026-12-21',t:'Menores que viajan al extranjero sin sus padres: el permiso de la Policía',
  d:'Si un menor español viaja sin sus padres, necesita una declaración de permiso de viaje. Dónde se hace y qué llevar.',
  r:['ES-GB','ES-US','ES-FR'],
  b:`<p>Un menor español que viaja al extranjero <strong>sin ninguno de sus padres o tutores</strong> necesita, además de su documento de viaje, una <strong>declaración de permiso de viaje</strong> firmada por quien tiene la patria potestad.</p>
<h2>Dónde se hace</h2><p>En persona, en una <strong>comisaría de la Policía Nacional</strong>, en un <strong>puesto de la Guardia Civil</strong> o ante las policías autonómicas con esa competencia. Los formularios se descargan en la sede electrónica de la Policía y en la web de la Guardia Civil.</p>
<h2>Quién tiene que ir</h2><p>Basta con uno de los progenitores o tutores, siempre que cuente con el consentimiento del otro.</p>
<h2>Qué llevar</h2><ul><li>El DNI o pasaporte en vigor del adulto que firma.</li><li>Un documento que acredite la filiación y la patria potestad, como el libro de familia.</li></ul>
<h2>Y el menor, ¿con qué documento viaja?</h2><ul><li>Con <strong>DNI</strong> en vigor dentro de la UE, el Espacio Económico Europeo y Suiza.</li><li>Con <strong>pasaporte</strong> en vigor para el resto de países, incluido el <a href="#blog-autorizaciones-electronicas">Reino Unido, que ya no acepta el DNI</a>.</li></ul>
<h2>Menores extranjeros que viven en España</h2><p>Sus padres deben acudir al consulado de su país para preparar la documentación.</p>`,
  s:[['Ministerio del Interior, autorización para viaje de menores al extranjero','https://www.interior.gob.es/opencms/es/servicios-al-ciudadano/tramites-y-gestiones/pasaporte/autorizacion-para-viaje-de-menores-al-extranjero/']]},

 {id:'perder-pasaporte-extranjero',cat:'imprevistos',img:'th',f:'2026-12-21',t:'He perdido el pasaporte en el extranjero: qué hacer paso a paso',
  d:'Pasaporte perdido o robado de viaje: denuncia, consulado, salvoconducto gratuito o pasaporte provisional, y qué pasa con tu ESTA o tu ETA.',
  r:['ES-TH','ES-JP','ES-US'],
  b:`<p>Perder el pasaporte lejos de casa, o que te lo roben, tiene solución. Estos son los pasos, con lo que indica la Administración española para sus ciudadanos y lo que vale para cualquier nacionalidad.</p>
<div class="note"><b>En resumen</b>Denuncia en la policía local, declara la pérdida en tu consulado y pide allí el documento para volver: en el caso de España, un <strong>salvoconducto gratuito</strong> que puede salir el mismo día.</div>
<h2>1. Denuncia en la policía local</h2><p>Ve a la comisaría más cercana y pon una denuncia. Te protege si alguien usa tu documento de forma fraudulenta. Pide una copia: te servirá en el consulado y con tu seguro de viaje.</p>
<h2>2. Avisa al consulado</h2><p>Comunica la pérdida o el robo en el consulado de tu país. En el caso de España, la declaración en el consulado <strong>no sustituye a la denuncia</strong>. En cuanto lo comunicas, el pasaporte queda <strong>anulado</strong>: si lo encuentras después, no lo uses para viajar, porque figura como anulado en las bases de datos de las fronteras. El consulado más cercano lo encuentras en el <a href="https://www.exteriores.gob.es/es/EmbajadasConsulados/Paginas/index.aspx" rel="noopener">buscador de embajadas y consulados de España</a>.</p>
<h2>3. Elige el documento para volver</h2>
<details class="acc2" open><summary>Salvoconducto</summary><p>Sirve para un solo viaje de vuelta a España. Es <strong>gratuito</strong> y puede expedirse el mismo día si la documentación está en regla. Al llegar, se entrega a la policía en el aeropuerto o en una comisaría en los tres días hábiles siguientes. Se pide <strong>en persona</strong>; los menores van con sus padres o tutores. La lista de documentos que hay que llevar la da cada consulado.</p></details>
<details class="acc2"><summary>Pasaporte provisional</summary><p>Para cuando necesitas seguir viajando o vas a quedarte fuera. Tienes que justificar que el viaje es urgente y que no puedes esperar al pasaporte ordinario. Vale como máximo <strong>12 meses</strong>, no se prorroga y no lleva chip. Algunos países no lo aceptan o piden visado con él, así que compruébalo antes.</p></details>
<h2>Si viajas con autorización electrónica</h2><p>El ESTA, la eTA de Canadá y la ETA del Reino Unido van ligados al número de pasaporte. Con un pasaporte nuevo tendrás que pedir otra autorización. Aquí tienes <a href="#blog-autorizaciones-electronicas">las cuatro autorizaciones, con su precio oficial</a>.</p>
<h2>Si lo pierdes en España antes de salir</h2><p>Puedes pedir un duplicado urgente justificando el viaje. En los aeropuertos de <strong>Madrid y Barcelona</strong> hay un equipo de urgencia que expide pasaportes las 24 horas cuando el viaje es inminente y está justificado. La cita ordinaria se pide en el <strong>060</strong> o en citapreviadnie.es.</p>
<h2>Si no eres español</h2><p>Los dos primeros pasos son los mismos: denuncia y consulado de tu país. El documento para volver cambia de nombre y de condiciones según el país, así que pregunta en tu consulado cuál te corresponde, cuánto cuesta y si te sirve para hacer escala en otros países. Si necesitabas visado para el país donde estás, pregunta también a las autoridades de inmigración locales cómo acreditar tu entrada.</p>
<h2>Preguntas frecuentes</h2>
<details class="acc2"><summary>¿Puedo volar solo con la denuncia?</summary><p>La denuncia no es un documento de viaje. Para cruzar una frontera exterior necesitas un pasaporte o un documento de viaje válido, como el salvoconducto. Además, las aerolíneas pueden pedir su propia documentación.</p></details>
<details class="acc2"><summary>¿Cuánto tarda el salvoconducto?</summary><p>Según la Administración española, puede expedirse el mismo día si llevas la documentación necesaria y no hay impedimentos.</p></details>
<details class="acc2"><summary>He encontrado el pasaporte después de denunciarlo. ¿Puedo usarlo?</summary><p>No. Desde que lo declaras perdido o robado queda anulado, y así consta en los controles fronterizos.</p></details>
<h2>Antes de salir de casa</h2><ul><li>Guarda una foto o copia del pasaporte en el correo o en la nube.</li><li>Apunta el teléfono y la dirección del consulado de tu país en el destino.</li><li>Lleva otro documento con foto y un par de fotos de carné: agilizan el trámite.</li><li>Revisa qué cubre tu seguro de viaje si pierdes documentos.</li></ul>`,
  s:[['Administración General del Estado, pasaportes perdidos o robados','https://administracion.gob.es/pag_Home/Tu-espacio-europeo/derechos-obligaciones/ciudadanos/viajes/documentos/pasaportes-perdidos.html'],['Real Decreto 116/2013, pasaporte provisional y salvoconducto (BOE)','https://boe.es/buscar/act.php?id=BOE-A-2013-2033']]},

 {id:'autorizaciones-electronicas',cat:'consejos',img:'gb',f:'2026-12-21',t:'ESTA, eTA, ETA y ETIAS: las cuatro autorizaciones, cara a cara',
  d:'Qué es cada una, cuánto cuesta en la web oficial y qué pasa si no la tienes.',
  r:['ES-US','ES-CA','ES-GB','CL-US'],
  b:`<p>Cada vez más países piden una <strong>autorización electrónica</strong> a quien entra sin visado. No es un visado: se pide por internet, es más barata y suele resolverse en poco tiempo. Estas son las cuatro que más afectan a los viajeros hispanohablantes.</p>
<div class="tblw"><table class="tbl"><thead><tr><th>Destino</th><th>Nombre</th><th>Precio oficial</th><th>Dónde se pide</th></tr></thead><tbody>
<tr><td>Estados Unidos</td><td>ESTA</td><td><strong>40,62 $</strong></td><td><a href="https://esta.cbp.dhs.gov/">esta.cbp.dhs.gov</a></td></tr>
<tr><td>Canadá (en avión)</td><td>eTA</td><td><strong>7 CAD</strong></td><td><a href="https://www.canada.ca/en/immigration-refugees-citizenship/services/visit-canada/eta.html">canada.ca</a></td></tr>
<tr><td>Reino Unido</td><td>ETA</td><td><strong>20 £</strong></td><td><a href="https://www.gov.uk/eta">gov.uk/eta</a></td></tr>
<tr><td>Europa (Schengen)</td><td>ETIAS</td><td><strong>20 €</strong> (cuando funcione)</td><td>Aún no se puede pedir</td></tr>
</tbody></table></div>
<h2>ESTA, Estados Unidos</h2><p>Vale <strong>dos años</strong> o hasta que caduque el pasaporte, con estancias de hasta 90 días. Lo necesitan los países del Programa de Exención de Visados, como España y Chile. Más detalles en <a href="#guia-esta-precio">nuestra guía del ESTA</a>.</p>
<h2>eTA, Canadá</h2><p>Vale <strong>hasta cinco años</strong> o hasta que caduque el pasaporte. Solo hace falta si llegas en avión. <a href="#guia-canada-eta">Guía de la eTA</a>.</p>
<h2>ETA, Reino Unido</h2><p>Permite visitas de hasta 6 meses. Desde el 25 de febrero de 2026, sin ETA aprobada <strong>no te dejan embarcar</strong>. También hace falta si haces escala y pasas el control de pasaportes. La necesitan, entre otros, los ciudadanos de España, ${UK_ETA.map(c=>esc(nm(c))).join(', ')}.</p>
<h2>ETIAS, Europa</h2><p>Todavía no funciona. La tasa está fijada en 20 euros y la UE anunciará la fecha con meses de antelación. <a href="#guia-etias">Lo que sabemos del ETIAS</a>.</p>
<h2>Lo que tienen en común</h2><ul><li>Van ligadas al <strong>número de pasaporte</strong>: si lo renuevas, pides otra.</li><li><strong>No garantizan la entrada</strong>: la decisión final es del agente de frontera.</li><li>Hay webs no oficiales que cobran varias veces el precio. <a href="#guia-webs-oficiales">Aprende a distinguirlas</a>.</li></ul>`,
  s:[PROG.US.src[0],PROG.CA.src[0],['GOV.UK, Electronic travel authorisation (ETA)','https://www.gov.uk/eta'],ETIAS_SRC]},

 {id:'pasaportes-hispanohablantes',cat:'datos',img:'ar',f:'2026-12-21',t:'Qué pasaporte hispanohablante abre más puertas',
  d:'Comparamos los 20 pasaportes de habla hispana: a cuántos destinos entra cada uno sin visado previo.',
  r:['ES-JP','CL-US','MX-ES'],dyn:true,
  b:()=>{const rows=origSorted.map(o=>{const [c]=counts(o);return [o,(c.f||0)+(c.o||0),c.a||0,(c.e||0),c.v||0]}).sort((a,b)=>b[1]-a[1]||coll.compare(nm(a[0]),nm(b[0])));const mx=rows[0][1];
   return `<p>¿Con qué pasaporte de habla hispana se viaja más fácil? Hemos contado, para cada uno, a cuántos destinos se puede entrar <strong>sin tramitar nada antes</strong>: sin visado o con visado a la llegada.</p>
<div class="note"><b>Datos orientativos</b>El cálculo sale de ${esc(DATASET)}. Los requisitos cambian: antes de viajar, comprueba siempre la ficha de tu ruta.</div>
<h2>La clasificación</h2><div class="rank">${rows.map(([o,n,a,e,v],i)=>`<a class="rk" href="#destinos-${o.toLowerCase()}"><span class="pos">${i+1}</span><span class="nm">${esc(nm(o))}</span><span class="barw"><i style="--w:${(n/mx*100).toFixed(1)}%"></i></span><b>${n}</b></a>`).join('')}</div>
<p class="src">Número de destinos sin visado previo (incluye visado a la llegada). Toca un país para ver su lista completa.</p>
<h2>Lo que muestran los datos</h2><p>Los pasaportes de <strong>${esc(nm(rows[0][0]))}</strong>, <strong>${esc(nm(rows[1][0]))}</strong> y <strong>${esc(nm(rows[2][0]))}</strong> encabezan la lista. En el otro extremo, <strong>${esc(nm(rows[rows.length-1][0]))}</strong> es el que menos destinos tiene sin trámite previo.</p>
<p>La diferencia se nota sobre todo en Europa, Estados Unidos y Japón. Puedes ponerlos frente a frente con nuestro <a href="#comparar">comparador de pasaportes</a>.</p>`},
  s:[[DATASET,DATASET_URL]]},

 {id:'latinoamericanos-europa-uk-japon',cat:'datos',img:'jp',f:'2026-12-21',t:'Europa, Reino Unido y Japón sin visado: qué pasaportes latinoamericanos pueden',
  d:'Tres destinos muy buscados y tres listas comprobadas en las webs oficiales de cada gobierno.',
  r:['MX-JP','AR-GB','CO-ES'],
  b:`<p>Para ir de vacaciones a Europa, al Reino Unido o a Japón, no todos los pasaportes de América Latina tienen las mismas condiciones. Estas listas están <strong>verificadas en las fuentes oficiales</strong> de cada destino.</p>
<h2>Espacio Schengen: sin visado, hasta 90 días</h2>${chips(latamSet(EXEMPT_SCH))}<p>Necesitan visado Schengen: ${latamSet(VISA_SCH).map(c=>esc(nm(c))).join(', ')}. Recuerda la <a href="#blog-regla-90-180">regla de 90 días en 180</a>.</p>
<h2>Reino Unido: con ETA de 20 libras</h2>${chips(UK_ETA)}<p>El resto de países hispanohablantes necesita el visado de visitante estándar, que cuesta 135 libras. Nicaragua figura en la lista de países que necesitan visado.</p>
<h2>Japón: sin visado, hasta 90 días</h2>${chips(latamSet(JPX_SET))}<p>Paraguay, Perú y Panamá necesitan <strong>pasaporte electrónico</strong> con chip. Uruguay tiene un problema con los pasaportes emitidos desde el 16/04/2025 sin el campo «lugar de nacimiento»: con ellos hace falta visado.</p>
<h2>¿Y tu país no está?</h2><p>Busca tu ruta en el <a href="#inicio">buscador de Victyc</a>: te decimos qué trámite necesitas y te enlazamos a la web oficial.</p>`,
  s:[REG_SRC,['GOV.UK, lista de nacionalidades que necesitan visado (actualizada el 10/12/2026)','https://www.gov.uk/guidance/immigration-rules/immigration-rules-appendix-visitor-visa-national-list'],JPSRC[0]]},

 {id:'checklist-antes-de-viajar',cat:'consejos',img:'hero',f:'2026-12-21',t:'Antes de viajar: la lista de comprobación de 10 puntos',
  d:'Pasaporte, autorizaciones, seguro, copias y teléfonos de emergencia. Repásala dos semanas antes de salir.',
  r:['ES-US','MX-ES','CO-ES'],
  b:`<p>La mayoría de problemas en la frontera se evitan con una revisión tranquila unas semanas antes. Esta es la nuestra. Puedes ir marcando cada punto.</p>
<h2>Cuatro errores que te dejan en tierra</h2><div class="ytsh"><iframe src="https://www.youtube-nocookie.com/embed/q5FVgsxBrPM?rel=0" title="4 errores que te dejan en tierra" loading="lazy" allow="accelerometer; encrypted-media; picture-in-picture" allowfullscreen></iframe></div>
<ol class="check">
<li><label><input type="checkbox"> <span><strong>Validez del pasaporte.</strong> Mira cuántos meses te pide el destino. En Europa, 3 meses tras la salida y expedido hace menos de 10 años. <a href="#blog-pasaporte-validez-europa">Más</a></span></label></li>
<li><label><input type="checkbox"> <span><strong>Visado o autorización.</strong> Busca tu ruta en Victyc y pide el trámite solo en la web oficial.</span></label></li>
<li><label><input type="checkbox"> <span><strong>Escalas.</strong> Algunos países, como el Reino Unido, piden autorización aunque solo estés de paso si cruzas el control de pasaportes.</span></label></li>
<li><label><input type="checkbox"> <span><strong>Seguro de viaje.</strong> Obligatorio para el visado Schengen y muy recomendable siempre. <a href="#blog-seguro-viaje-schengen">Qué debe cubrir</a></span></label></li>
<li><label><input type="checkbox"> <span><strong>Billete de vuelta y alojamiento.</strong> Ten las reservas a mano: pueden pedírtelas en la frontera.</span></label></li>
<li><label><input type="checkbox"> <span><strong>Medios económicos.</strong> Lleva cómo demostrar que puedes pagar tu estancia, por ejemplo extractos o tarjetas.</span></label></li>
<li><label><input type="checkbox"> <span><strong>Menores.</strong> Si viajan sin sus padres, revisa los permisos. <a href="#blog-menores-viajar-solos-espana">El caso de España</a></span></label></li>
<li><label><input type="checkbox"> <span><strong>Copias.</strong> Guarda una foto del pasaporte y de las autorizaciones en el correo o en la nube.</span></label></li>
<li><label><input type="checkbox"> <span><strong>Consulado.</strong> Apunta la dirección y el teléfono del consulado de tu país en el destino.</span></label></li>
<li><label><input type="checkbox"> <span><strong>Días de estancia.</strong> Si vuelves a Europa este año, cuenta los días con la <a href="#calculadora-schengen">calculadora Schengen</a>.</span></label></li>
</ol>
<p>¿Algo sale mal en el viaje? Ten a mano nuestra guía sobre <a href="#blog-perder-pasaporte-extranjero">qué hacer si pierdes el pasaporte</a>.</p>`,
  s:[]},

 {id:'glosario-viajero',cat:'consejos',img:'pt',f:'2026-12-21',t:'Diccionario del viajero: 12 palabras que conviene entender',
  d:'Visado, exención, e-Visa, tránsito, apostilla… Qué significa cada término sin lenguaje de ventanilla.',
  r:['MX-US','ES-CN','AR-AU'],
  b:`<p>Los trámites de viaje tienen su propio idioma. Aquí lo traducimos. Toca cada palabra para ver su significado.</p>
${[['Visado','Permiso que da un país para entrar en su territorio. Se pide antes de viajar, normalmente en un consulado o por internet, y suele tener tasa y requisitos.'],
['Exención de visado','Acuerdo o decisión de un país por la que ciertas nacionalidades pueden entrar sin visado durante un tiempo limitado.'],
['Autorización electrónica de viaje','Permiso previo por internet para quienes no necesitan visado. Ejemplos: ESTA, eTA, ETA y, en el futuro, ETIAS.'],
['e-Visa','Visado que se pide y se recibe por internet, sin ir al consulado.'],
['Visado a la llegada','Visado que se obtiene en el aeropuerto o en la frontera al llegar, a veces pagando una tasa.'],
['Tránsito','Paso por un país para tomar otro vuelo. Según el país y si sales de la zona internacional, puede pedir visado o autorización.'],
['Espacio Schengen','Grupo de 29 países europeos sin controles en sus fronteras internas, con normas comunes de visado para estancias cortas.'],
['Regla 90/180','Límite de estancia en Schengen para quien entra sin visado: 90 días dentro de cualquier periodo de 180.'],
['Tasa consular','Lo que se paga por tramitar un visado. Normalmente no se devuelve aunque te lo nieguen.'],
['Carta de invitación','Documento de una persona que te recibe en el destino. Algunos países pueden pedirla para demostrar el motivo del viaje.'],
['Salvoconducto','Documento de emergencia que da un consulado para volver a tu país si pierdes el pasaporte.'],
['Apostilla','Sello que reconoce un documento público de un país en otro país del Convenio de La Haya. Se usa en trámites de residencia, estudios o matrimonio, no para turismo.']]
 .map(([k,v])=>`<details class="acc2"><summary>${k}</summary><p>${v}</p></details>`).join('')}
<p>Si quieres saber cuál de estos trámites necesitas tú, <a href="#inicio">consulta tu ruta</a>.</p>`,
  s:[]}
];
const BP=Object.fromEntries(POSTS.map(p=>[p.id,p]));
const bBody=p=>typeof p.b==='function'?p.b():p.b;
const bDate=iso=>{const [y,m,d]=iso.split('-').map(Number);return new Date(y,m-1,d).toLocaleDateString('es-ES',{day:'numeric',month:'long',year:'numeric'})};
const bMins=p=>Math.max(2,Math.round(bBody(p).replace(/<[^>]+>/g,' ').split(/\s+/).filter(Boolean).length/200));
const bMeta=p=>`<span class="meta"><b class="bcat">${esc(BCATS[p.cat])}</b> · ${bDate(p.f)} · ${bMins(p)} min de lectura</span>`;
const bCard=p=>`<a class="gcard bcard rv" href="#blog-${p.id}" data-cat="${p.cat}"><div class="im"><img src="img/${p.img}.jpg" alt="" loading="lazy"></div>${bMeta(p)}<h3>${esc(p.t)}</h3><p>${esc(p.d)}</p></a>`;
const bSide=p=>`<a class="side-story rv" href="#blog-${p.id}"><div class="im"><img src="img/${p.img}.jpg" alt="" loading="lazy"></div><div>${bMeta(p)}<h3>${esc(p.t)}</h3><p>${esc(p.d)}</p></div></a>`;

function blogView(cat){
 const list=cat?POSTS.filter(p=>p.cat===cat):POSTS;const [lead,...rest]=list;
 return `<section class="phead"><img src="img/pt.jpg" alt=""><div class="wrap"><div class="crumbs"><a href="#inicio">Inicio</a>/${cat?`<a href="#blog">Blog</a>/<span>${esc(BCATS[cat])}</span>`:'<span>Blog</span>'}</div><p class="eyebrow" style="color:#ffb3a8">Blog de Victyc</p><h1>${cat?esc(BCATS[cat]):'Historias para viajar sin sorpresas.'}</h1><p class="lead" style="color:#ffffffd0">Consejos, documentos, datos y novedades para viajeros hispanohablantes. Siempre con su fuente.</p></div></section>
 <section class="wrap band" style="padding-top:28px">
  <nav class="tabs btabs" aria-label="Categorías del blog"><a href="#blog"${cat?'':' aria-current="page"'}>Todo <em>${POSTS.length}</em></a>${Object.entries(BCATS).map(([k,v])=>`<a href="#blog-tema-${k}"${cat===k?' aria-current="page"':''}>${esc(v)} <em>${POSTS.filter(p=>p.cat===k).length}</em></a>`).join('')}</nav>
  ${lead?`<a class="bfeat rv" href="#blog-${lead.id}"><div class="im"><img src="img/${lead.img}.jpg" alt="" loading="lazy"></div><div class="tx">${bMeta(lead)}<h2>${esc(lead.t)}</h2><p>${esc(lead.d)}</p><span class="arrow">Leer artículo ${arrow}</span></div></a>`:''}
  <div class="gcards" style="margin-top:56px">${rest.map(bCard).join('')}</div>
 </section>
 <section class="band" style="background:var(--soft)"><div class="wrap"><div class="sh"><div><p class="eyebrow">Guías</p><h2>¿Buscas un trámite concreto?</h2></div><a class="arrow" href="#guias">Todas las guías ${arrow}</a></div><div class="ed"><div>${GUIDES.slice(0,2).map(sideStory).join('')}</div><div>${GUIDES.slice(2,4).map(sideStory).join('')}</div></div></div></section>`}

function postView(p){
 const body=bBody(p);const hs=[...body.matchAll(/<h2>([\s\S]*?)<\/h2>/g)].map(m=>m[1].replace(/<[^>]+>/g,''));
 let i=0;const bodyA=body.replace(/<h2>/g,()=>`<h2 id="sec_${++i}">`);
 const same=POSTS.filter(x=>x!==p&&x.cat===p.cat),more=[...same,...POSTS.filter(x=>x!==p&&x.cat!==p.cat)].slice(0,4);
 const dc=p.r[0].split('-')[1];
 return `<div class="rprog" aria-hidden="true"><i id="rprog"></i></div>
 <section class="phead"><img src="img/${p.img}.jpg" alt="${esc(p.t)}"><div class="wrap"><div class="crumbs"><a href="#inicio">Inicio</a>/<a href="#blog">Blog</a>/<a href="#blog-tema-${p.cat}">${esc(BCATS[p.cat])}</a></div><p class="eyebrow" style="color:#ffb3a8">${esc(BCATS[p.cat])} · ${bDate(p.f)} · ${bMins(p)} min</p><h1 style="font-size:clamp(34px,5vw,64px);max-width:22ch">${esc(p.t)}</h1></div></section>
 <section class="wrap band" style="padding-top:56px"><div class="rgrid"><article class="post"><p class="lead">${esc(p.d)}</p>
 ${hs.length>2?`<details class="toc"><summary>En este artículo</summary><ol>${hs.map((h,k)=>`<li><a href="#sec_${k+1}" data-toc>${esc(h)}</a></li>`).join('')}</ol></details>`:''}
 ${bodyA}${srcList(p.s)}<p class="src">Por la redacción de Victyc. Información orientativa: verifica siempre en la web oficial antes de viajar.</p></article>
 <aside class="side"><div class="box"><h3>Fichas relacionadas</h3><div class="links" style="grid-template-columns:minmax(0,1fr)">${p.r.map(k=>{const [o,d]=k.split('-');const t=st(REQ[o][d]);return `<a href="${pairLink(o,d)}"><i class="sq s-${t[1]}"></i>${esc(nm(o))} → ${esc(nm(d))}</a>`}).join('')}</div></div><div class="box mini"><h3>Consultar una ruta</h3>${miniSearch(origin,dc)}</div></aside></div></section>
 <section class="band" style="background:var(--soft)"><div class="wrap"><div class="sh"><h2>Sigue leyendo.</h2><a class="arrow" href="#blog">Todo el blog ${arrow}</a></div><div class="ed"><div>${more.slice(0,2).map(bSide).join('')}</div><div>${more.slice(2).map(bSide).join('')}</div></div></div></section>`}
