/* Blog de Victyc: artículos de todo tipo (consejos, documentos, Europa, datos, familia, imprevistos).
   Regla: solo datos comprobados en fuentes oficiales; lo orientativo se marca como tal. */
const BCATS={novedades:'Novedades',consejos:'Antes de viajar',documentos:'Documentos',europa:'Europa',datos:'Datos',familia:'Familia',imprevistos:'Imprevistos'};
const UK_ETA=['AR','CL','CR','GT','MX','PA','PY','PE','UY'];
const latamSet=s=>[...s].filter(c=>c!=='ES').sort((a,b)=>coll.compare(nm(a),nm(b)));
const chips=l=>`<div class="chipl">${l.map(c=>`<span>${esc(nm(c))}</span>`).join('')}</div>`;
/* Comparativa de pasaportes: solo destinos con los 18 pasaportes verificados en fuente oficial.
   cod: l = sin trámite previo, t = trámite en línea, v = visado */
function compPas(){const pas=LAT.filter(o=>o!=='GQ');
 const dest=['BS','CN','HK','IE','JM','KE','MV','NZ','PH','RS','SG','TH','TR','TW','ZA'].map(d=>[d,nm(d)]).concat([['SCH','Espacio Schengen'],['GB',nm('GB')],['JP',nm('JP')]]);
 const cod=(o,d)=>{if(d==='SCH')return EXEMPT_SCH.has(o)?'l':'v';if(d==='GB')return UK_ETA.includes(o)?'t':'v';if(d==='JP')return JPX_SET.has(o)?'l':'v';const c=REQ[o][d];return /^(\d+|f|o)$/.test(c)?'l':/^[ae]$/.test(c)?'t':'v'};
 const src=d=>d==='SCH'?[REG_SRC[1]]:d==='GB'?['https://www.gov.uk/guidance/immigration-rules/immigration-rules-appendix-visitor-visa-national-list','https://www.gov.uk/guidance/immigration-rules/immigration-rules-appendix-eta-national-list']:d==='JP'?[JPSRC[0][1]]:[...new Set(pas.flatMap(o=>PAIR[o+'-'+d].src.map(x=>x[1])))];
 return {pas,dest,cod,src}}

const vjBy=f=>Object.keys(VIAJE).filter(c=>c!=='XK'&&f(VIAJE[c])).sort((a,b)=>coll.compare(nm(a),nm(b)));
const vjLinks=l=>`<div class="chipl">${l.map(c=>`<a href="${pairLink('ES',c)}">${esc(nm(c))}</a>`).join('')}</div>`;
const vjAcc=(t,l,x,o)=>`<details class="acc2"${o?' open':''}><summary>${t} (${l.length})</summary>${x?`<p>${x}</p>`:''}${vjLinks(l)}</details>`;
const vjTips=l=>`<ul>${l.map(c=>`<li><strong>${esc(nm(c))}</strong>: ${esc(VIAJE[c][4])}</li>`).join('')}</ul>`;
const S_EXT=['Ministerio de Exteriores de España, recomendaciones de viaje por país (consultadas el 23/12/2026)','https://www.exteriores.gob.es/es/ServiciosAlCiudadano/Paginas/Recomendaciones-de-viaje.aspx'];

/* Las cifras de 2027 para entrar en España las calcula Victyc. Revisar cuando se publique el importe oficial. */
const CALC_2027='Las cifras de 2027 son un cálculo de Victyc (10 % y 90 % del SMI de 1.286 €, <a href="https://www.boe.es/boe/dias/2026/11/19/pdfs/BOE-A-2026-24189.pdf" rel="noopener">BOE</a>) hasta que se publique el importe oficial.';
const POSTS=[
 {id:'liquidos-equipaje-de-mano-avion',cat:'consejos',img:'avion',f:'2026-12-26',t:'Líquidos en el equipaje de mano: cuánto puedes llevar en el avión',
  d:'100 ml por envase en España, casi toda Europa y Estados Unidos. Qué cambia en el Reino Unido, qué pasa con las medicinas y cuántas baterías externas puedes llevar.',
  r:['ES-GB','ES-US','MX-ES','CO-ES'],
  b:`<p>La regla de siempre sigue en pie: envases de <strong>100 ml como máximo</strong>, todos en una bolsa transparente de <strong>1 litro</strong>. Algunos aeropuertos con escáneres nuevos ya permiten más, pero manda el aeropuerto donde pasas el control, no el país al que vas.</p>
<div class="note"><b>Si haces escala</b>Puedes salir de un aeropuerto que deja pasar 2 litros y encontrarte el límite de 100 ml en el siguiente. Prepara la bolsa para el más estricto.</div>
<h2>Cuánto líquido, según dónde embarques</h2><div class="tblw"><table class="tbl"><thead><tr><th>Sales de</th><th>Por envase</th><th>Bolsa</th></tr></thead><tbody>
<tr><td>España (Aena)</td><td><strong>100 ml</strong></td><td>1 litro, transparente y con cierre. Una por persona, también los niños</td></tr>
<tr><td>Dublín (Irlanda)</td><td><strong>2 litros</strong></td><td>No hace falta</td></tr>
<tr><td>Resto de la UE</td><td><strong>100 ml</strong>, salvo aeropuertos con escáner nuevo</td><td>1 litro. Mira la web del aeropuerto</td></tr>
<tr><td>Reino Unido</td><td><strong>100 ml</strong> en la mayoría, <strong>2 litros</strong> en algunos</td><td>1 litro donde la pidan</td></tr>
<tr><td>Estados Unidos</td><td><strong>100 ml</strong> (3,4 onzas)</td><td>Del tamaño de un cuarto de galón, cerca de 1 litro</td></tr></tbody></table></div>
<p>Cuenta el <strong>tamaño del envase</strong>, no lo que queda dentro: un bote de 200 ml medio vacío no pasa.</p>
<h2>Qué se considera líquido</h2><p>Más de lo que parece: agua, sopa, cremas, aceites, <strong>pasta de dientes</strong>, perfume, geles, espuma de afeitar y desodorante en espray. También cualquier cosa de textura parecida.</p>
<h2>Lo que sí puede pasar de 100 ml</h2><ul><li><strong>Medicinas</strong> que necesites en el viaje. Lleva la receta o un justificante médico.</li><li><strong>Comida y leche para bebés</strong>.</li><li>Productos de una <strong>dieta especial</strong>.</li><li>Compras del <strong>duty free</strong>, en su bolsa sellada y con el tique dentro. No la abras hasta el destino final.</li></ul><p>Van fuera de la bolsa de 1 litro y se enseñan aparte en el control.</p>
<h2>Baterías externas: máximo dos</h2><p>Desde el <strong>27 de marzo de 2026</strong> hay una norma internacional nueva:</p><ul><li><strong>Dos por persona</strong>, y siempre en cabina. Nunca en la maleta facturada.</li><li>Hasta <strong>100 Wh</strong> cada una. Si la tuya tiene más, pregunta antes a la aerolínea: la guía de IATA no las admite.</li><li>No se pueden <strong>recargar</strong> durante el vuelo.</li><li>Protege los contactos: en su caja, con cinta o en una bolsa aparte.</li></ul>
<details class="acc2"><summary>Cómo saber los Wh de mi batería</summary><p>Suelen venir impresos. Si solo ves mAh, multiplica los mAh por el voltaje y divide entre 1.000. Una de 20.000 mAh a 3,7 V son 74 Wh: pasa.</p></details>
<h2>Si vuelas a Europa, cuidado con la comida</h2><p>Al entrar en la Unión Europea desde fuera <strong>no puedes traer carne ni lácteos</strong>: ni embutido, ni queso. Si los llevas sin declarar te los quitan y puede haber multa. Sí puedes traer, por persona:</p><ul><li>Hasta <strong>2 kg</strong> de miel o huevos.</li><li>Hasta <strong>20 kg</strong> de pescado.</li><li>Hasta <strong>2 kg</strong> de leche en polvo o comida de bebé, en su envase cerrado y que no necesite nevera.</li></ul>
<h2>Preguntas frecuentes</h2>
<details class="acc2"><summary>¿Y en la maleta facturada?</summary><p>El límite de 100 ml no se aplica. Siguen prohibidos los productos inflamables o corrosivos.</p></details>
<details class="acc2"><summary>¿Puedo llevar líquidos congelados?</summary><p>En el Reino Unido, no: están prohibidos en el equipaje de mano. En otros países, pregunta al aeropuerto.</p></details>
<details class="acc2"><summary>¿Y tijeras o cortaúñas?</summary><p>Los objetos con punta o filo van en la maleta facturada. Cada aeropuerto tiene su lista, y el personal del control decide.</p></details>
<details class="acc2"><summary>¿Qué tamaño de maleta puedo subir?</summary><p>Lo fija cada aerolínea. Míralo en tu reserva.</p></details>
<h2>Antes de cerrar la maleta</h2><p>Repasa la <a href="#blog-checklist-antes-de-viajar">lista de antes de viajar</a>, si necesitas <a href="#blog-escala-visado-transito">visado para la escala</a> y <a href="#blog-vuelo-retrasado-cancelado-indemnizacion">qué te deben si el vuelo se retrasa</a>.</p>`,
  s:[['Aena, qué está permitido llevar en el avión','https://www.aena.es/es/pasajeros/equipajes-controles/equipaje-mano.html'],['AESA, equipaje de mano y líquidos (17/03/2026)','https://www.seguridadaerea.gob.es/es/node/266'],['Aeropuerto de Dublín, equipaje de mano','https://www.dublinairport.com/at-the-airport/security/carry-on-baggage'],['Tu Europa, restricciones de equipaje (16/06/2026)','https://europa.eu/youreurope/citizens/travel/carry/luggage-restrictions/indexamp_es.htm'],['GOV.UK, líquidos en el equipaje de mano','https://www.gov.uk/hand-luggage-restrictions/liquids'],['TSA, regla de líquidos en Estados Unidos','https://www.tsa.gov/travel/security-screening/liquids-aerosols-gels-rule'],['OACI, nuevas restricciones a las baterías externas (27/03/2026)','https://www.icao.int/news/new-power-bank-restrictions-will-safeguard-international-aviation'],['IATA, pasajeros con baterías de litio (31/03/2026)','https://www.iata.org/contentassets/6fea26dd84d24b26a7a1fd5788561d6e/passengers_travelling_with_lithium_batteries.pdf'],['Tu Europa, viajar con productos de origen animal','https://europa.eu/youreurope/citizens/travel/carry/meat-dairy-animal/index_es.htm']]},
 {id:'consulado-visado-schengen',cat:'europa',img:'pt',f:'2026-12-26',t:'¿En qué consulado pido el visado Schengen? Qué país te toca',
  d:'El del país donde pasas más días. Y si no tiene consulado en tu país, otro lo representa: lista para Bolivia, Cuba, Ecuador, República Dominicana y Guinea Ecuatorial.',
  r:['EC-PT','BO-FR','DO-PT','CU-BE'],
  b:`<p>Un solo visado sirve para los 29 países Schengen, pero no puedes pedirlo en el que tenga antes la cita. La norma europea dice cuál te toca.</p>
<div class="tblw"><table class="tbl"><thead><tr><th>Tu viaje</th><th>Consulado</th></tr></thead><tbody>
<tr><td>Un solo país</td><td>El de ese país</td></tr>
<tr><td>Varios países</td><td>El de tu <strong>destino principal</strong>: donde pasas más días, o el motivo del viaje</td></tr>
<tr><td>Los mismos días en varios</td><td>El del <strong>primero al que entras</strong></td></tr>
<tr><td>Solo haces escala</td><td>El del país del aeropuerto. <a href="#blog-escala-visado-transito">Mira si necesitas visado</a></td></tr></tbody></table></div>
<h2>Tres ejemplos</h2><ul><li><strong>6 días en Italia y 3 en Francia:</strong> Italia, aunque aterrices en París.</li><li><strong>4 días en España y 4 en Portugal</strong>, entrando por Madrid: España.</li><li><strong>2 días en Madrid y 7 en Lisboa:</strong> Portugal, aunque el vuelo sea a Madrid.</li></ul>
<h2>Si ese país no tiene consulado donde vives</h2><p>Otro país Schengen puede tramitar el visado en su nombre. Esto es lo que publican las embajadas, consultado el 26 de diciembre de 2026:</p>
<details class="acc2" open><summary>Ecuador</summary><p>El consulado de España en <strong>Quito</strong> tramita Grecia, Luxemburgo, Malta y Portugal para todo Ecuador. Para Países Bajos, Finlandia y Lituania vas al de Quito o al de <strong>Guayaquil</strong>, según tu provincia.</p></details>
<details class="acc2"><summary>Bolivia</summary><p>La embajada de España en <strong>La Paz</strong> tramita Austria, Bélgica, Francia, Grecia, Hungría, Letonia, Lituania, Luxemburgo, Países Bajos, Portugal, República Checa y Suiza.</p><p>Si vives en Santa Cruz, Beni, Pando o Tarija, te toca el consulado de España en <strong>Santa Cruz de la Sierra</strong>. Para Letonia, Luxemburgo y República Checa se va a La Paz.</p></details>
<details class="acc2"><summary>República Dominicana</summary><ul><li><strong>España:</strong> Grecia, Lituania, Malta, Portugal, República Checa y Suecia.</li><li><strong>Países Bajos:</strong> Bélgica, Finlandia, Hungría, Letonia, Luxemburgo y Noruega.</li><li><strong>Francia:</strong> Dinamarca e Islandia.</li><li><strong>Alemania:</strong> Eslovaquia y Estonia.</li><li><strong>Suiza:</strong> Austria, Eslovenia y Liechtenstein.</li><li><strong>Italia:</strong> solo Italia.</li></ul></details>
<details class="acc2"><summary>Cuba</summary><p>España tramita también Bélgica, Luxemburgo y Malta. Países Bajos recibe las solicitudes en su propia embajada en La Habana.</p></details>
<details class="acc2"><summary>Guinea Ecuatorial</summary><p>España tramita Alemania, Austria, Bélgica, Eslovenia, Grecia, Italia, Luxemburgo, Países Bajos, Portugal, República Checa y Suecia. En <strong>Malabo</strong> si vives en Bioko o Annobón, y en <strong>Bata</strong> si vives en la parte continental.</p></details>
<p>Estos acuerdos cambian. Confírmalo en la web de la embajada antes de pedir cita. Si tu destino no aparece, pregunta a su embajada más cercana.</p>
<h2>Si vives fuera de tu país</h2><p>Cuenta dónde <strong>resides legalmente</strong>, no tu pasaporte. Un ecuatoriano que vive en Chile lo pide en Chile. Si solo estás de paso en un país, tienes que justificar por qué lo presentas allí.</p>
<h2>¿Y si me equivoco de consulado?</h2><p>Según el Código de Visados, tiene que <strong>devolverte los papeles y la tasa</strong>, y decirte cuál te toca. Lo que pierdes es tiempo y la cita.</p>
<div class="note"><b>No inventes un destino</b>Pedir el visado en un país donde casi no vas a estar puede acabar en denegación. Las reservas tienen que coincidir con el consulado que eliges.</div>
<h2>Preguntas frecuentes</h2>
<details class="acc2"><summary>¿Puedo entrar por otro país?</summary><p>Sí. El visado normal vale para todo Schengen. Lo que importa es que el destino principal sea el que declaraste.</p></details>
<details class="acc2"><summary>¿Con cuánto tiempo lo pido?</summary><p>Entre <strong>6 meses y 15 días</strong> antes del viaje.</p></details>
<details class="acc2"><summary>¿Cuesta lo mismo en todos?</summary><p>Sí: <strong>90 euros</strong>, o 45 para niños de 6 a 11 años. El centro de visados puede cobrar aparte su servicio.</p></details>
<h2>El siguiente paso</h2><p>Mira <a href="#guia-visado-schengen">cómo se pide, paso a paso</a>, <a href="#blog-seguro-viaje-schengen">qué seguro sirve</a> y <a href="#blog-dinero-para-entrar-en-europa">cuánto dinero piden</a>. Si ya te dijeron que no, <a href="#blog-visado-schengen-denegado">qué hacer con una denegación</a>.</p>`,
  s:[['Código de Visados, Reglamento (CE) 810/2009, artículos 5, 6, 8 y 18 (BOE)','https://www.boe.es/buscar/doc.php?id=DOUE-L-2009-81660'],['Comisión Europea, cómo solicitar un visado Schengen','https://home-affairs.ec.europa.eu/policies/schengen/schengen-visas/applying-schengen-visa_en'],['Consulado de España en Quito','https://www.exteriores.gob.es/es/ServiciosAlCiudadano/Paginas/Servicios-consulares.aspx?scco=Ecuador&scd=234&scca=Visados&scs=Visado+de+estancia+%28visado+Schengen%29'],['Consulado de España en Guayaquil','https://www.exteriores.gob.es/Consulados/guayaquil/es/ServiciosConsulares/Paginas/index.aspx?scca=Visados&scco=Ecuador&scd=149&scs=Visado+de+estancia+%28visado+Schengen%29'],['Embajada de España en La Paz','https://www.exteriores.gob.es/Embajadas/lapaz/es/ServiciosConsulares/Paginas/index.aspx?scca=Visados&scco=Bolivia&scd=168&scs=Visado+de+estancia+%28visado+Schengen%29'],['Unión Europea en República Dominicana, sobre el visado Schengen','https://www.eeas.europa.eu/sites/default/files/documents/2025/Sobre%20el%20Visado%20Schengen.pdf'],['Consulado de España en La Habana','https://www.exteriores.gob.es/Consulados/lahabana/es/ServiciosConsulares/Paginas/index.aspx?scca=Visados&scco=Cuba&scd=166&scs=Visado+de+estancia+%28visado+Schengen%29'],['Países Bajos, visado Schengen desde Cuba','https://www.netherlandsworldwide.nl/visa-the-netherlands/schengen-visa/apply-cuba.es'],['Embajada de España en Malabo','https://exteriores.gob.es/Embajadas/malabo/es/ServiciosConsulares/Paginas/index.aspx?scca=Visados&scco=Guinea+Ecuatorial&scd=184&scs=Visado+de+estancia+%28visado+Schengen%29']]},
 {id:'permiso-salida-menores-colombia',cat:'familia',img:'co',f:'2026-12-24',t:'Permiso de salida de menores de Colombia: requisitos y qué debe decir',
  d:'Lo firma el padre o la madre que no viaja, en notaría o consulado. Qué datos lleva, cuánto dura y qué hacer si falta un padre.',
  r:['CO-ES','CO-US','CO-MX'],
  b:`<p>Si un niño o adolescente sale de Colombia <strong>sin uno de sus padres</strong>, el que no viaja tiene que firmar un <strong>permiso de salida</strong>. Migración Colombia lo pide en el aeropuerto.</p>
<div class="tblw"><table class="tbl"><thead><tr><th>El menor viaja</th><th>Quién firma</th></tr></thead><tbody>
<tr><td>Con los dos padres</td><td>Nadie</td></tr>
<tr><td>Con uno</td><td>El padre o la madre que <strong>no viaja</strong></td></tr>
<tr><td>Solo o con otra persona</td><td><strong>Los dos</strong></td></tr>
<tr><td>Solo la madre figura en el registro civil</td><td>Ella, si el menor viaja sin ella</td></tr></tbody></table></div>
<h2>Qué debe decir el permiso</h2><p>El formato es libre, pero tiene que incluir:</p><ul><li>Nombre completo y documento del menor.</li><li><strong>País y ciudad</strong> de destino. Si son varios, el primero o donde pase más tiempo.</li><li><strong>Fecha de salida</strong>: un día, un mes o un rango de 30 días como máximo.</li><li>Fecha prevista de <strong>regreso</strong>.</li><li><strong>Motivo</strong> del viaje.</li><li>Nombre y documento de quien lo acompaña, o «viaja solo».</li></ul>
<div class="note"><b>Cuidado con la fecha</b>El permiso solo sirve dentro de las fechas de salida que pone. Si cambias el vuelo, revisa que siga dentro.</div>
<h2>Dónde se firma</h2><ul><li><strong>En Colombia:</strong> en una notaría. El trámite genera un código que Migración usa para comprobarlo.</li><li><strong>En el exterior:</strong> en un consulado de Colombia. También ante un notario del país, con <strong>apostilla</strong> y traducción al español si hace falta.</li></ul>
<h2>Qué llevar al aeropuerto</h2><ul><li>Pasaporte vigente del menor.</li><li>Copia legible del <strong>registro civil de nacimiento</strong>.</li><li>El permiso. Si se firmó ante un notario extranjero, el original en papel.</li><li>Tiquete de salida.</li><li>Visa, si el destino la pide.</li></ul>
<h2>Casos especiales</h2>
<details class="acc2"><summary>Uno de los padres murió</summary><p>Se presenta su registro de defunción. Si es de otro país, apostillado y traducido.</p></details>
<details class="acc2"><summary>No sé dónde está el otro padre</summary><p>Acude al centro zonal del ICBF que corresponde al domicilio del menor. El permiso del defensor de familia vale <strong>60 días hábiles</strong>.</p></details>
<details class="acc2"><summary>El otro padre no quiere firmar</summary><p>Decide un juez de familia. Empieza con tiempo.</p></details>
<details class="acc2"><summary>¿Hay un permiso para varios viajes?</summary><p>Sí, por <strong>escritura pública</strong>. Pasados tres meses hay que añadir un certificado de vigencia de hace un mes o menos.</p></details>
<details class="acc2"><summary>El menor vive fuera de Colombia</summary><p>Si lleva al menos un año fuera y vuelve a su casa con el padre que tiene la custodia, no necesita el permiso. Hay que llevar el certificado de residencia del consulado, el documento de custodia y el registro civil.</p></details>
<details class="acc2"><summary>¿Cuánto cuesta en notaría?</summary><p>Pendiente de verificar: las páginas oficiales consultadas no dan el precio. Pregunta en tu notaría.</p></details>
<h2>Y en el país de destino</h2><p>Este permiso solo sirve para salir. Mira también <a href="#guia-visa-americana-colombia">la visa americana</a>, <a href="#blog-dinero-para-entrar-en-europa">el dinero que piden en Europa</a> o los permisos de <a href="#blog-autorizacion-viaje-menores-peru">Perú</a> y <a href="#blog-autorizacion-viaje-menores-argentina">Argentina</a>.</p>`,
  s:[['Superintendencia de Notariado y Registro (21/12/2026)','https://www.supernotariado.gov.co/prensa/noticias/snr-recuerda-requisitos-notariales-para-salida-de-menores-del-territorio-nacional'],['Migración Colombia, respuesta del 10/06/2026','https://www.migracioncolombia.gov.co/fileadmin/user_upload/informes-garc/2026/junio/213752.pdf'],['Consulado de Colombia en Frankfurt, permiso de salida','https://frankfurt.consulado.gov.co/sites/default/files/PERMISO%20DE%20SALIDA%20DEL%20PAIS%20DE%20MENOR%20DE%20EDAD%202024.pdf'],['ICBF, permiso de salida del país','https://www.icbf.gov.co/portafolio-de-servicios-icbf/permiso-de-salida-del-pais']]},
 {id:'autorizacion-viaje-menores-peru',cat:'familia',img:'pe',f:'2026-12-24',t:'Autorización de viaje para menores en Perú: notarial, consular o judicial',
  d:'Vale 90 días y un solo viaje. Quién firma si el menor sale del Perú con uno de sus padres, con otra persona o solo.',
  r:['PE-ES','PE-US','PE-CL'],
  b:`<p>Un menor que sale del Perú <strong>sin sus dos padres</strong> necesita una autorización de viaje. Vale <strong>90 días</strong> desde que se emite y sirve para <strong>un solo viaje</strong>.</p>
<div class="tblw"><table class="tbl"><thead><tr><th>El menor viaja</th><th>Qué necesita</th></tr></thead><tbody>
<tr><td>Con los dos padres</td><td>Sin autorización</td></tr>
<tr><td>Con uno</td><td>La firma del que <strong>no viaja</strong></td></tr>
<tr><td>Solo o con otra persona</td><td>La firma de <strong>los dos</strong></td></tr>
<tr><td>Con el único que lo reconoció</td><td>Sin autorización</td></tr>
<tr><td>Con uno, y el otro falleció</td><td>Copia del acta de defunción y acta de nacimiento</td></tr></tbody></table></div>
<h2>Cuál te toca</h2><ul><li><strong>Notarial:</strong> la normal, si los padres están en el Perú y de acuerdo.</li><li><strong>Consular:</strong> si uno o los dos viven en el extranjero. Después la legaliza el Ministerio de Relaciones Exteriores y, si hace falta, se traduce.</li><li><strong>Judicial:</strong> si uno abandonó el hogar, no hay acuerdo o hay un proceso en el juzgado.</li></ul>
<h2>Qué debe decir</h2><ul><li>Ciudad de <strong>salida</strong> y de <strong>destino</strong>.</li><li>Fechas de ida y de vuelta.</li><li>Quién se hace cargo del menor en el viaje y en la estancia.</li><li>La aerolínea.</li></ul>
<div class="note"><b>Cuenta los 90 días</b>La autorización tiene que seguir vigente cuando el menor pase por Migraciones. No la saques con demasiada antelación, y pide otra para el siguiente viaje.</div>
<h2>Cuándo basta la firma de un solo padre</h2><p>La Ley 32191, de diciembre de 2024, lo permite en casos concretos y con documentos que lo prueben:</p><ul><li><strong>Tratamiento médico urgente</strong> que no se puede dar en el Perú.</li><li><strong>Estudios:</strong> un intercambio o una beca completa.</li><li><strong>Representar al Perú</strong> en olimpiadas o competencias deportivas.</li></ul>
<h2>Preguntas frecuentes</h2>
<details class="acc2"><summary>¿Y si el viaje es dentro del Perú?</summary><p>Basta con la autorización de uno de los padres.</p></details>
<details class="acc2"><summary>Solo uno lo reconoció y viaja con otra persona</summary><p>Firma quien lo reconoció.</p></details>
<details class="acc2"><summary>¿Cuánto cuesta?</summary><p>Pendiente de verificar: las fuentes oficiales consultadas no dan un precio. Pregunta en la notaría.</p></details>
<h2>Y en el país de destino</h2><p>La autorización solo sirve para salir del Perú. Mira también <a href="#guia-visa-americana-peru">la visa americana</a>, <a href="#blog-dinero-para-entrar-en-europa">el dinero que piden en Europa</a> o los permisos de <a href="#blog-permiso-salida-menores-colombia">Colombia</a> y <a href="#blog-autorizacion-viaje-menores-argentina">Argentina</a>.</p>`,
  s:[['Diario Oficial El Peruano, requisitos de Migraciones (26/04/2026)','https://elperuano.pe/noticia/294371-migraciones-conoce-los-requisitos-para-viajar-al-extranjero-con-un-menor-de-edad'],['Congreso del Perú, Ley 32191','https://leyes.congreso.gob.pe/Documentos/2021_2026/ADLP/Texto_Consolidado/32191-TXM.pdf']]},
 {id:'autorizacion-viaje-menores-argentina',cat:'familia',img:'ar',f:'2026-12-24',t:'Autorización de viaje para menores en Argentina: dónde se hace y cuánto dura',
  d:'En Migraciones, en el Renaper o ante escribano. Qué opción conviene para un viaje o para todos hasta los 18 años.',
  r:['AR-ES','AR-US','AR-BR'],
  b:`<p>Un menor de 18 años que sale de Argentina <strong>sin sus dos padres</strong> necesita la autorización del que no viaja. Si va solo o con otra persona, la de <strong>los dos</strong>.</p>
<h2>Tres formas de hacerla</h2><div class="tblw"><table class="tbl"><thead><tr><th>Dónde</th><th>Para qué sirve</th></tr></thead><tbody>
<tr><td>Migraciones</td><td>Un viaje en los <strong>90 días</strong> siguientes, un período o hasta la mayoría de edad</td></tr>
<tr><td>Renaper o Registro Civil</td><td>Viajar solo a <strong>cualquier país</strong> hasta los 18 años o hasta que venza el pasaporte</td></tr>
<tr><td>Escribano</td><td>Lo que indique la autorización. La legaliza el colegio de escribanos</td></tr></tbody></table></div>
<p>Si el padre o la madre está en el exterior, la tramita en el <strong>consulado argentino</strong>.</p>
<h2>En Migraciones</h2><p>Con <strong>turno previo</strong>, uno por cada menor:</p><ul><li><strong>Normal:</strong> 10 días hábiles.</li><li><strong>Exprés:</strong> 48 horas.</li><li><strong>Al instante:</strong> hasta 2 horas. También en Ezeiza, Aeroparque y Buquebus.</li></ul><p>Precio: pendiente de verificar. La página del trámite no lo indica.</p>
<h2>En el Renaper</h2><p>Cuesta <strong>39.000 pesos</strong> en Argentina y 30 unidades consulares en el exterior. Es para menores argentinos con DNI y pasaporte vigentes. Los padres pueden ir juntos o por separado, y la autorización llega a Migraciones de forma digital.</p>
<div class="note"><b>Si renuevas el pasaporte</b>La autorización del Renaper se termina con él. Hay que hacerla otra vez.</div>
<h2>Qué llevar</h2><ul><li>DNI o pasaporte del menor, el último emitido. El DNI en trámite no sirve.</li><li>DNI de quien autoriza.</li><li><strong>Partida de nacimiento</strong>, libreta de familia o un DNI del menor en el que figuren los dos padres.</li></ul>
<p>El día del viaje, lleva también la prueba del vínculo, <strong>aunque viajen los dos padres</strong>.</p>
<h2>Casos especiales</h2>
<details class="acc2"><summary>Uno de los padres murió</summary><p>Se presenta la partida de defunción junto con la de nacimiento.</p></details>
<details class="acc2"><summary>En la partida figura un solo padre</summary><p>Autoriza solo esa persona. No pueden pedir más papeles.</p></details>
<details class="acc2"><summary>El otro padre no quiere firmar</summary><p>Decide un juez.</p></details>
<details class="acc2"><summary>¿Se puede anular?</summary><p>Sí. Puede hacerlo cualquiera de los padres que la firmó.</p></details>
<details class="acc2"><summary>El menor viaja con otra persona</summary><p>La autorización lleva los datos de ese adulto y el país de destino. Hasta los 13 años, también los de quien lo recibe, con su dirección.</p></details>
<h2>Y en el país de destino</h2><p>Esta autorización solo sirve para salir de Argentina. Mira también <a href="#blog-dinero-para-entrar-en-europa">el dinero que piden en Europa</a>, <a href="#blog-pasaporte-validez-europa">la validez del pasaporte</a> o los permisos de <a href="#blog-permiso-salida-menores-colombia">Colombia</a> y <a href="#blog-autorizacion-viaje-menores-peru">Perú</a>.</p>`,
  s:[['Migraciones, requisitos para viajar con menores (20/07/2026)','https://www.argentina.gob.ar/noticias/migraciones-recuerda-los-requisitos-para-viajar-al-exterior-con-menores-de-edad'],['Argentina.gob.ar, autorización de viaje para menores','https://www.argentina.gob.ar/servicio/autorizacion-de-viaje-para-menores-de-edad'],['Renaper, autorización con pasaporte','https://www.argentina.gob.ar/servicio/autorizacion-de-viaje-al-exterior-para-menores-de-dieciocho-18-anos-que-egresen-del-pais'],['Renaper, tarifario (25/11/2026)','https://www.argentina.gob.ar/interior/renaper/tarifario-de-tramites-de-renaper'],['Ley simple: salida de menores al extranjero','https://www.argentina.gob.ar/justicia/derechofacil/leysimple/salida-de-menores-al-extranjero']]},
 {id:'dinero-para-entrar-en-europa',cat:'europa',img:'fr',f:'2026-12-24',u:'2026-12-29',t:'Cuánto dinero piden para entrar en Europa: tabla por países',
  d:'España pide 122,10 euros al día hasta el 31/12/2026; para 2027, 128,60 según cálculo de Victyc. Y lo que fija cada país Schengen.',
  r:['MX-ES','AR-IT','CO-FR','PE-ES'],
  b:()=>`<p>Al entrar en Europa como turista pueden pedirte que demuestres que tienes dinero para el viaje, <strong>también si no necesitas visado</strong>. Cada país fija su cantidad.</p>
<div class="note"><b>En resumen</b>Para entrar por <strong>España</strong> cuenta la fecha en la que llegas. <strong>Hasta el 31/12/2026: 122,10 € por persona y día</strong>, con un mínimo de <strong>1.098,90 €</strong>. <strong>Desde el 1/1/2027: 128,60 € por día</strong>, con un mínimo de <strong>1.157,40 €</strong>. El mínimo se aplica a cada persona, aunque se quede pocos días. ${CALC_2027}</div>
<h2>Cuánto pide cada país</h2><div class="tblw"><table class="tbl"><thead><tr><th>País</th><th>Por persona y día</th><th>A tener en cuenta</th></tr></thead><tbody>
${DINERO_UE.slice()
 .sort((a,b)=>coll.compare(nm(a[0]),nm(b[0]))).map(([c,a,n])=>`<tr><td><strong>${esc(nm(c))}</strong></td><td>${a}</td><td>${n||'—'}</td></tr>`).join('')}
</tbody></table></div><p class="src">Austria no publica una cifra: decide caso por caso. Lista de la Comisión Europea del 08/06/2026.</p>
<h2>Ejemplo con España</h2><ul><li><strong>5 días, una persona:</strong> cuenta el mínimo: <strong>1.098,90 €</strong> (desde 2027, <strong>1.157,40 €</strong>).</li><li><strong>15 días, una persona:</strong> <strong>1.831,50 €</strong> (desde 2027, <strong>1.929 €</strong>).</li><li><strong>15 días, dos personas:</strong> <strong>3.663 €</strong> (desde 2027, <strong>3.858 €</strong>).</li></ul><p class="src">${CALC_2027}</p>
<h2>Qué más pueden pedirte</h2><ul><li>Pasaporte que cumpla <a href="#blog-pasaporte-validez-europa">la regla de los 3 meses y los 10 años</a>.</li><li>Billete de vuelta o de salida.</li><li>Reserva de alojamiento o, si te aloja un particular, una <a href="#blog-carta-invitacion-espana">carta de invitación</a>.</li><li>Explicar el motivo del viaje.</li></ul>
<h2>Dudas rápidas</h2>
<details class="acc2"><summary>¿Lo piden siempre?</summary><p>No siempre, pero pueden hacerlo. Si no cumples las condiciones, pueden negarte la entrada.</p></details>
<details class="acc2"><summary>Visito varios países. ¿Qué cantidad cuenta?</summary><p>El control lo hace el país por el que entras en Schengen. Para ir tranquilo, calcula con la cantidad más alta de tu ruta.</p></details>
<details class="acc2"><summary>¿Y si necesito visado?</summary><p>El consulado revisa tus medios económicos al pedirlo. No poder demostrarlos es <a href="#blog-visado-schengen-denegado">motivo de denegación</a>.</p></details>`,
  s:[['Comisión Europea, cantidades de referencia para cruzar la frontera exterior (08/06/2026)','https://home-affairs.ec.europa.eu/document/download/9bf9a98f-3bd1-4e14-9b39-c9087a08a32f_en?filename=Reference_amounts_table.pdf'],['Diario Oficial de la UE, importes de España (C/2026/2444, 27/04/2026)','https://www.boe.es/doue/2026/2444/Z00001-00002.pdf'],['BOE, salario mínimo para 2027 (Real Decreto 1013/2026)','https://www.boe.es/boe/dias/2026/11/19/pdfs/BOE-A-2026-24189.pdf'],['Diario Oficial de la UE, importes de Noruega y Suecia (19/06/2026)','https://eur-lex.europa.eu/eli/C/2026/3355/oj/eng'],['Tu Europa, documentos de viaje para ciudadanos de fuera de la UE','https://europa.eu/youreurope/citizens/travel/entry-exit/non-eu-nationals/index_es.htm']]},

 {id:'escala-visado-transito',cat:'consejos',img:'avion',f:'2026-12-24',t:'¿Necesito visa para hacer escala? Estados Unidos, Europa, Reino Unido y Canadá',
  d:'En Estados Unidos, sí: visa o ESTA aunque no salgas del aeropuerto. En Europa, casi nunca si no cruzas la frontera. Caso por caso.',
  r:['MX-US','CO-US','CU-ES','DO-ES'],
  b:()=>`<p>Depende de <strong>dónde</strong> haces la escala y de <strong>si pasas el control de pasaportes</strong>. Mira tu aeropuerto de conexión antes de comprar el vuelo.</p>
<div class="tblw"><table class="tbl"><thead><tr><th>Escala en</th><th>¿Qué necesitas?</th></tr></thead><tbody>
<tr><td><strong>Estados Unidos</strong></td><td>Siempre algo: visa, o ESTA con pasaporte de España o Chile</td></tr>
<tr><td><strong>Europa (Schengen)</strong></td><td>Nada en la zona internacional, salvo algunas nacionalidades</td></tr>
<tr><td><strong>Reino Unido</strong></td><td>Nada si no pasas el control de pasaportes, con una excepción para Venezuela</td></tr>
<tr><td><strong>Canadá</strong></td><td>eTA o visado, según tu pasaporte</td></tr></tbody></table></div>
<h2>Estados Unidos</h2><p>Hace falta autorización <strong>aunque solo cambies de avión</strong>.</p><ul><li><strong>España y Chile:</strong> basta el <a href="#guia-esta-precio">ESTA</a>. En la dirección de Estados Unidos se escribe «In Transit» y el destino final.</li><li><strong>El resto:</strong> visa de tránsito (C). Cuesta <strong>185 dólares</strong>. Si ya tienes una visa B vigente, puede servirte para la escala.</li></ul><p>Si quieres aprovechar para hacer turismo, la visa de tránsito no vale: necesitas la de visitante.</p>
<h2>Europa, sin salir de la zona internacional</h2><p>Si vuelas a un país de fuera de Schengen y no cruzas la frontera, la mayoría de hispanohablantes no necesita visado. En <strong>España</strong>:</p>
<ul><li><strong>Cuba:</strong> sí, visado de tránsito aeroportuario. No hace falta con visado o permiso de residencia de un país Schengen, entre otras excepciones.</li><li><strong>República Dominicana:</strong> no, si la escala dura menos de 24 horas y la maleta va facturada hasta el destino final.</li></ul>
<div class="note"><b>Otros países de Europa</b>La lista de la Comisión también incluye a Bolivia, Cuba y República Dominicana para algunos aeropuertos. Si es tu caso, confírmalo con el consulado del país de la escala.</div>
<p>Atención con <strong>dos vuelos dentro de Schengen</strong>, como Bogotá–Madrid–París–Dubái: el tramo Madrid–París cuenta como vuelo interior. Pasas la frontera en Madrid y tienes que cumplir los <a href="#blog-dinero-para-entrar-en-europa">requisitos de entrada</a>.</p>
<h2>Reino Unido</h2><ul><li><strong>Sin pasar el control de pasaportes:</strong> ningún país hispanohablante está en la lista que exige visado de tránsito. La excepción son los <strong>pasaportes venezolanos sin chip</strong>.</li><li><strong>Pasando el control:</strong> necesitas la <a href="#guia-reino-unido-eta">ETA</a> si tu país puede pedirla. Si tu país necesita visado, se pide el de visitante en tránsito, para salir antes de 48 horas.</li></ul>
<h2>Canadá</h2><ul><li>Si tu país entra con <a href="#guia-canada-eta">eTA</a>, la necesitas también para la escala en avión.</li><li>Si tu país necesita visado, se pide el de tránsito para escalas de <strong>48 horas o menos</strong>. Para más tiempo, el de visitante.</li><li>Los residentes permanentes de Estados Unidos no necesitan visado para la escala.</li></ul>
<h2>Antes de comprar el vuelo</h2><ul><li>Pregunta a la aerolínea si <strong>pasas el control de pasaportes</strong> en la conexión.</li><li>Con <strong>billetes separados</strong>, confirma si tienes que recoger la maleta y volver a facturar: eso suele obligarte a entrar en el país.</li><li>Comprueba que tienes los papeles del <strong>destino final</strong>.</li></ul>`,
  s:[['Departamento de Estado de EE. UU., visa de tránsito','https://travel.state.gov/content/travel/en/us-visas/other-visa-categories/transit.html'],['CBP, preguntas sobre el ESTA','https://www.cbp.gov/travel/international-visitors/esta/frequently-asked-questions-about-visa-waiver-program-vwp-and-electronic-system-travel'],['Consulado de España en La Habana, visado de tránsito aeroportuario','https://www.exteriores.gob.es/Consulados/lahabana/es/ServiciosConsulares/Paginas/index.aspx?scca=Visados&scco=Cuba&scd=166&scs=Visados+de+transito+aeroportuario'],['Consulado de España en Santo Domingo, visado de tránsito aeroportuario','https://www.exteriores.gob.es/Consulados/santodomingo/es/ServiciosConsulares/Paginas/index.aspx?scca=Visados&scco=Rep%C3%BAblica+Dominicana&scd=262&scs=Visados+de+transito+aeroportuario'],['Comisión Europea, lista de visados de tránsito aeroportuario','https://home-affairs.ec.europa.eu/document/download/7337515c-60a1-4510-b639-80de714f543e_en'],['Comisión Europea, preguntas frecuentes sobre el visado Schengen','https://home-affairs.ec.europa.eu/document/download/dae5e071-1564-4a5d-9714-2147f7641781_en'],['GOV.UK, visado de tránsito','https://www.gov.uk/transit-visa'],['Home Office, guía de tránsito (10/12/2026)','https://assets.publishing.service.gov.uk/media/6b19567c984d0a9fa8f8b26a/Transit.pdf'],['Gobierno de Canadá, tránsito','https://www.canada.ca/en/immigration-refugees-citizenship/services/visit-canada/transit.html']]},

 {id:'carta-invitacion-espana',cat:'documentos',img:'es-barcelona',f:'2026-12-24',t:'Carta de invitación para España: quién la pide, cuánto cuesta y qué papeles lleva',
  d:'La pide quien te aloja, en persona y en su comisaría. Cuesta 81,59 euros más las compulsas y vale 9 meses. Paso a paso.',
  r:['CO-ES','PE-ES','MX-ES','EC-ES'],
  b:`<p>Si viajas a España y te alojas en casa de un familiar o amigo, en la frontera pueden pedirte una <strong>carta de invitación</strong>. No la escribes tú ni vale una hecha a mano: la expide la <strong>Policía Nacional</strong> a petición de quien te aloja.</p>
<div class="note"><b>Lo importante</b>La carta solo demuestra <strong>dónde te alojas</strong>. No sustituye al visado, al <a href="#blog-dinero-para-entrar-en-europa">dinero para el viaje</a> ni al billete de vuelta, y no garantiza la entrada.</div>
<h2>Lo básico</h2><div class="tblw"><table class="tbl"><tbody>
<tr><td>Quién la pide</td><td>La persona que invita: española, de la UE o extranjera con residencia legal en España</td></tr>
<tr><td>Dónde</td><td>En persona, en la comisaría de su lugar de residencia. Puede hacer falta cita previa</td></tr>
<tr><td>Solicitud</td><td><strong>75,05 €</strong></td></tr>
<tr><td>Expedición de la carta</td><td><strong>6,54 €</strong></td></tr>
<tr><td>Compulsa</td><td>1,09 € por cada documento</td></tr>
<tr><td>Validez</td><td><strong>9 meses</strong> desde que se notifica la resolución</td></tr></tbody></table></div>
<h2>Paso a paso</h2><ol><li>Quien invita paga la tasa con el <strong>modelo 790, código 012</strong>.</li><li>Presenta la solicitud en su comisaría. Pueden llamarle a una entrevista.</li><li>Si se aprueba, recoge la carta con el justificante de pago.</li><li>Te envía la <strong>carta original</strong>. La llevas contigo o la entregas en el consulado si necesitas visado.</li></ol>
<h2>Qué tiene que preparar quien invita</h2><ul><li>Su DNI, pasaporte o tarjeta de extranjero.</li><li>Un documento de la vivienda: <strong>escritura, contrato de alquiler</strong> u otro que demuestre que dispone de ella.</li><li>La relación que tiene contigo.</li><li>Tus datos: nombre, nacimiento, nacionalidad, dirección y <strong>número de pasaporte</strong>.</li><li>Las fechas aproximadas del viaje.</li></ul>
<p>Al firmar se compromete a pagar los gastos de tu <strong>alojamiento</strong> durante la estancia. Dar datos falsos es motivo de denegación.</p>
<h2>Preguntas frecuentes</h2>
<details class="acc2"><summary>¿Es obligatoria?</summary><p>Pueden exigírtela en la frontera si te alojas con un particular. Si vas a un hotel, lleva la reserva.</p></details>
<details class="acc2"><summary>¿Cuánto tarda?</summary><p>La Policía avisa de que no es inmediata y no publica un plazo fijo. Conviene pedirla con mucho margen.</p></details>
<details class="acc2"><summary>¿Una carta sirve para toda la familia?</summary><p>Lo normal es una por persona. La norma permite incluir a varias de forma excepcional.</p></details>
<details class="acc2"><summary>¿Y si la deniegan o no contestan?</summary><p>Si no hay respuesta en plazo, se entiende denegada. Quien invita puede recurrir: un mes desde la denegación, o tres si no hubo respuesta.</p></details>
<details class="acc2"><summary>¿Y si voy a Francia?</summary><p>Allí existe la <strong>attestation d'accueil</strong>. La pide quien te aloja en su ayuntamiento y cuesta 30 euros.</p></details>`,
  s:[['Policía Nacional, autorización de carta de invitación','https://sede.policia.gob.es/portalCiudadano/_es/tramites_extranjeria_tramite_autorizacionexpedicion_cartainvitacion.php'],['Policía Nacional, tasas de extranjería','https://sede.policia.gob.es/portalCiudadano/_es/tramites_extranjeria_tasas.php'],['BOE, Orden PRE/1283/2007','https://www.boe.es/buscar/act.php?id=BOE-A-2007-9609'],['Service-Public (Francia), attestation d’accueil','https://www.service-public.gouv.fr/particuliers/vosdroits/F2191?lang=en']]},

 {id:'visado-schengen-denegado',cat:'imprevistos',img:'it',f:'2026-12-24',t:'Visado Schengen denegado: motivos, recurso y cómo volver a pedirlo',
  d:'Los motivos que recoge la norma europea, los plazos para recurrir en España y qué cambiar antes de presentar otra solicitud.',
  r:['EC-ES','BO-ES','DO-ES','CU-ES'],
  b:()=>`<p>Si te deniegan el visado, el consulado tiene que decirte <strong>por qué, por escrito</strong>, en un impreso igual para todos los países Schengen. Con ese motivo decides: recurrir o volver a pedirlo.</p>
<div class="note"><b>Plazos si lo denegó España</b><strong>Un mes</strong> para el recurso de reposición ante el consulado, o <strong>dos meses</strong> para acudir al Tribunal Superior de Justicia de Madrid.</div>
<h2>Los motivos, y qué puedes hacer</h2><div class="tblw"><table class="tbl"><thead><tr><th>Motivo</th><th>Qué reforzar</th></tr></thead><tbody>
<tr><td>No justificas el motivo o las condiciones del viaje</td><td>Reservas, plan de viaje, <a href="#blog-carta-invitacion-espana">carta de invitación</a></td></tr>
<tr><td>No demuestras dinero suficiente</td><td>Extractos y nóminas que cubran <a href="#blog-dinero-para-entrar-en-europa">la cantidad del país</a></td></tr>
<tr><td>Dudan de que vayas a volver</td><td>Trabajo, estudios, familia o propiedades en tu país, y billete de vuelta</td></tr>
<tr><td>El seguro no vale</td><td><a href="#blog-seguro-viaje-schengen">Seguro de 30.000 €</a> para todo Schengen y todos los días</td></tr>
<tr><td>Dudan de tus documentos</td><td>Originales y datos que coincidan en todos los papeles</td></tr>
<tr><td>Ya has pasado 90 días de los últimos 180</td><td>Espera y <a href="#calculadora-schengen">calcula tu próxima fecha</a></td></tr>
<tr><td>Hay un aviso para no dejarte entrar, o te consideran un riesgo</td><td>Pide ayuda a un abogado</td></tr>
</tbody></table></div><p class="src">Los motivos salen del Código de Visados. La segunda columna es orientación de Victyc, no una garantía.</p>
<p>¿Dudas de si lo pediste en el sitio correcto? Mira <a href="#blog-consulado-visado-schengen">qué consulado te toca</a>.</p>
<h2>¿Recurrir o pedirlo otra vez?</h2><ul><li><strong>Recurre</strong> si crees que el consulado se equivocó con lo que ya presentaste.</li><li><strong>Vuelve a pedirlo</strong> si te faltaba algo y ahora puedes demostrarlo. Se puede, y la Comisión aconseja resolver antes el motivo anterior.</li></ul>
<p>La tasa de <strong>90 euros</strong> (45 para niños de 6 a 11 años) <strong>no se devuelve</strong>, y con una solicitud nueva se paga otra vez.</p>
<h2>Cómo recurrir en España</h2><ol><li>Guarda la notificación con la <strong>fecha</strong> en que la recibiste.</li><li>Escribe el recurso de reposición y responde al motivo concreto, con pruebas.</li><li>Preséntalo en el consulado que lo denegó, antes de <strong>un mes</strong>. Mira en su web el horario y la forma de entregarlo.</li><li>Si también lo rechazan, quedan <strong>dos meses</strong> para ir a los tribunales.</li></ol>
<p>Si lo denegó otro país, valen sus plazos: aparecen en el propio impreso.</p>
<h2>Preguntas frecuentes</h2>
<details class="acc2"><summary>¿Queda registrado?</summary><p>Sí. Las denegaciones se anotan en el Sistema de Información de Visados (VIS), que comparten los países Schengen.</p></details>
<details class="acc2"><summary>¿Con cuánto tiempo pido el siguiente?</summary><p>Entre 6 meses y 15 días antes del viaje. Deciden en 15 días naturales, que pueden llegar a 45.</p></details>
<details class="acc2"><summary>Tengo el visado. ¿Entro seguro?</summary><p>No del todo. En la frontera pueden pedirte otra vez el alojamiento, el dinero y la vuelta. Lleva copias.</p></details>`,
  s:[['Código de Visados, Reglamento (CE) 810/2009 consolidado','https://eur-lex.europa.eu/legal-content/ES/TXT/HTML/?uri=CELEX:02009R0810-20240628'],['Consulado de España en Quito, visado Schengen y recursos','https://www.exteriores.gob.es/Consulados/quito/es/ServiciosConsulares/Paginas/index.aspx?scca=Visados&scco=Ecuador&scd=234&scs=Visado+de+estancia+%28visado+Schengen%29'],['Comisión Europea, preguntas frecuentes sobre el visado Schengen','https://home-affairs.ec.europa.eu/document/download/dae5e071-1564-4a5d-9714-2147f7641781_en']]},

 {id:'formato-sam-mexico-menores',cat:'familia',img:'mx',f:'2026-12-24',u:'2026-12-30',t:'Formato SAM: el permiso para que un menor salga de México sin sus padres',
  d:'Cuota de 2026: 294 pesos (en 2027 se actualiza). Vale para un solo viaje y hay que sellarlo en una oficina del INM. Quién lo necesita y qué copias llevar.',
  r:['MX-US','MX-ES','MX-CA'],
  b:`<p>Si un menor sale de México <strong>solo o con un adulto que no es su padre, madre o tutor</strong>, necesita un permiso. El más usado es el <strong>Formato SAM</strong> del Instituto Nacional de Migración (INM).</p>
<div class="note"><b>No hace falta</b> si viaja con <strong>uno de sus padres</strong>, con los dos o con su tutor.</div>
<h2>Lo básico</h2><div class="tblw"><table class="tbl"><tbody>
<tr><td>Precio</td><td><strong>294 pesos</strong> en 2026, en línea y con tarjeta Visa o Mastercard. La cuota se actualiza para 2027: confirma el importe al pagar</td></tr>
<tr><td>Validez</td><td><strong>6 meses</strong> y un solo viaje</td></tr>
<tr><td>Cuántos</td><td>Uno por cada menor y por cada viaje</td></tr>
<tr><td>Dónde se valida</td><td>En una oficina del INM. Sin el sello no sirve</td></tr></tbody></table></div>
<h2>Paso a paso</h2><ol><li>Llena el formulario en el <a href="https://www.inm.gob.mx/spublic/portal/inmex.html" rel="noopener">portal del INM</a>.</li><li>Revisa cada dato: <strong>solo se puede corregir una vez</strong>. Al segundo error hay que empezar y pagar de nuevo.</li><li>Paga con el enlace que llega a tu correo.</li><li>Ve a una oficina del INM, también las hay en aeropuertos, para que lo revisen y lo sellen. Hazlo <strong>antes del día del vuelo</strong>.</li></ol>
<h2>Qué llevar a la oficina</h2><p>Original y <strong>3 copias</strong> de:</p><ul><li>Pasaporte del menor.</li><li>Acta de nacimiento del menor.</li><li>Pasaporte o INE de quien autoriza el viaje.</li><li>Pasaporte del adulto que lo acompaña, si va con alguien.</li></ul><p>Añade una copia del comprobante de pago.</p>
<h2>Preguntas frecuentes</h2>
<details class="acc2"><summary>¿Tienen que ir los dos padres?</summary><p>No. Basta con uno, y no es obligatorio que vaya el menor. La documentación original sí tiene que estar completa.</p></details>
<details class="acc2"><summary>¿Puede hacerlo el tío o la abuela que viaja con él?</summary><p>Sí, si lleva una autorización de uno de los padres ante notario para hacer el trámite.</p></details>
<details class="acc2"><summary>¿Hay otra opción?</summary><p>Sí: un permiso ante notario o de un juez. También se presenta en original y tres copias.</p></details>
<h2>No olvides el país de destino</h2><p>El SAM solo permite salir de México. El menor necesita su pasaporte y, según el país, <a href="#guia-visa-americana-mexico">visa</a> o <a href="#guia-eta-canada-mexico">autorización</a>. Si el menor es español, mira <a href="#blog-menores-viajar-solos-espana">el permiso de la Policía en España</a>. Aquí tienes los permisos de <a href="#blog-permiso-salida-menores-colombia">Colombia</a>, <a href="#blog-autorizacion-viaje-menores-peru">Perú</a> y <a href="#blog-autorizacion-viaje-menores-argentina">Argentina</a>.</p>`,
  s:[['Instituto Nacional de Migración, Formato SAM (30/07/2026)','https://www.gob.mx/inm/acciones-y-programas/formato-de-autorizacion-de-salida-del-pais-de-ninas-ninos-adolescentes-y-personas-bajo-tutela-juridica'],['Ley Federal de Derechos, artículo 13, fracción VII (Cámara de Diputados)','https://www.diputados.gob.mx/LeyesBiblio/pdf/LFD.pdf']]},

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

 {id:'paises-vacuna-fiebre-amarilla',cat:'documentos',img:'br',f:'2026-12-23',u:'2027-01-02',t:'Países que requieren la vacuna de la fiebre amarilla en 2027: lista completa',
  d:'Dónde es obligatoria, dónde depende de tu escala y cómo conseguir el certificado, que vale para toda la vida.',
  r:['ES-GH','ES-NG','ES-BR','ES-TH'],
  b:()=>{const O=vjBy(x=>x[2]==='O'),R=vjBy(x=>'RFSCPT'.includes(x[2]||'-')),Q=vjBy(x=>x[2]==='B'||x[2]==='Q');return `<p>Hay <strong>${O.length} países</strong> que piden el certificado a todos los viajeros y otros <strong>${R.length}</strong> que solo lo piden según de dónde llegues. Lo segundo pilla a mucha gente: puede bastar con una escala.</p>
<h2>Obligatoria para todos</h2><p>Sin el certificado pueden no dejarte entrar.</p>${vjLinks(O)}
<h2>Depende de dónde vengas</h2><p>Si vuelas directo desde España no la necesitas. Sí te la pueden pedir si llegas de un país con fiebre amarilla o haces escala en él, y eso incluye zonas de Sudamérica y África. Míralo si sales de Brasil, Colombia, Perú, Bolivia, Ecuador o Venezuela.</p>${vjAcc('Ver los países',R)}
<h2>Recomendada, aunque no siempre obligatoria</h2>${vjLinks(Q)}
<h2>Cómo conseguir el certificado</h2><ul><li>En España, solo en un <strong>Centro de Vacunación Internacional</strong> autorizado. Pide cita con 4 a 6 semanas.</li><li>Vacúnate al menos <strong>10 días antes</strong> del viaje.</li><li>Con <strong>una dosis</strong> basta y el certificado vale <strong>toda la vida</strong>, aunque el tuyo ponga 10 años.</li><li>La tasa oficial es de <strong>19,46 €</strong> por vacuna (modelo 790-058).</li></ul>
<h2>Quién debe consultarlo antes</h2><details class="acc2"><summary>Bebés y niños</summary><p>No se vacuna a menores de 6 meses. De 6 a 8 meses se valora cada caso. Desde los 9 meses se recomienda si viajan a una zona de riesgo.</p></details><details class="acc2"><summary>Mayores de 60 años</summary><p>El riesgo de efectos graves es mayor: el médico valora si compensa.</p></details><details class="acc2"><summary>Embarazo, lactancia, alergia al huevo o defensas bajas</summary><p>Consúltalo siempre. Si no puedes vacunarte, el centro te da un <strong>certificado médico de exención</strong> para llevar en el viaje.</p></details>
<h2>Si viajas entre países de América Latina</h2><p>Aquí es donde más se pide, porque muchos vuelos salen de países con fiebre amarilla. Esto indica el Ministerio de Exteriores de España, consultado el 26 de diciembre de 2026:</p><div class="tblw"><table class="tbl"><thead><tr><th>Entras en</th><th>Te la piden si llegas de</th></tr></thead><tbody>
<tr><td>Bolivia</td><td>Argentina, Brasil, Colombia, Ecuador, Panamá, Paraguay, Perú, Venezuela y otros. También para ir a sus zonas de riesgo</td></tr>
<tr><td>Costa Rica</td><td>Los países de la lista de su Ministerio de Salud, que cambió el 31 de agosto de 2026. La aerolínea lo revisa</td></tr>
<tr><td>El Salvador</td><td>Un país con riesgo, de 1 a 59 años. No se aplica si antes pasas 6 días en un país sin riesgo</td></tr>
<tr><td>Guatemala</td><td>Un país con riesgo, o escala de más de 12 horas en él. Desde 1 año de edad</td></tr>
<tr><td>Honduras</td><td>Un país con riesgo, si estuviste en él en las últimas 4 semanas o hiciste escala de más de 12 horas</td></tr>
<tr><td>Nicaragua</td><td>Argentina, Bolivia, Brasil, Colombia, Ecuador, Panamá, Paraguay, Perú, Venezuela y otros</td></tr>
<tr><td>Panamá</td><td>África y algunos países de América Central y del Sur</td></tr>
<tr><td>Paraguay</td><td>Bolivia, Brasil, Perú o Venezuela</td></tr></tbody></table></div>
<p>En <strong>Colombia</strong> la vacuna es <strong>gratis</strong> en los puntos de vacunación de todo el país, seas de donde seas. En el resto, pregunta en los centros autorizados.</p>
<h2>Preguntas frecuentes</h2>
<details class="acc2"><summary>¿Una escala cuenta?</summary><p>Depende del país. En Guatemala y Honduras cuenta si dura más de 12 horas. En otros puede bastar una más corta: pregunta a la aerolínea.</p></details>
<details class="acc2"><summary>¿Cuándo empieza a valer el certificado?</summary><p>A los <strong>10 días</strong> de la vacuna. Si viajas antes, es como no tenerla.</p></details>
<details class="acc2"><summary>Mi carné ya pasó los 10 años. ¿Me vacuno otra vez?</summary><p>No. Vale para toda la vida.</p></details>
<details class="acc2"><summary>¿Quién lo revisa?</summary><p>Muchas veces la aerolínea, antes de embarcar. Llévalo en papel y en el equipaje de mano.</p></details>`},
  s:[S_EXT,['Ministerio de Sanidad, fiebre amarilla: información para el viajero','https://www.sanidad.gob.es/areas/sanidadExterior/laSaludTambienViaja/consejosSanitarios/docs/2023_FiebreAmarilla_ULT_vf.pdf'],['Ministerio de Sanidad, preguntas sobre vacunación internacional','https://www.sanidad.gob.es/areas/sanidadExterior/laSaludTambienViaja/centrosVacunacionInternacional/faq.htm'],['Ministerio de Sanidad, tasa por vacunación internacional','https://www.sanidad.gob.es/areas/sanidadExterior/laSaludTambienViaja/centrosVacunacionInternacional/tasa_Vacunacion_Internacional.htm'],['Ministerio de Salud de Costa Rica, requisitos desde el 31 de agosto de 2026','https://www.ministeriodesalud.go.cr/index.php/muestratitulocomunicado/2615-a-partir-del-31-de-agosto-se-actualizan-los-requisitos-de-vacunacion-contra-la-fiebre-amarilla-para-viajeros'],['Ministerio de Salud de Colombia, fiebre amarilla','https://www.minsalud.gov.co/salud/publica/PET/Paginas/fiebre-amarilla.aspx']]},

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

 {id:'regla-90-180',cat:'europa',img:'fr',f:'2026-12-21',t:'Regla 90/180 Schengen: cómo contar los días, con ejemplos',
  d:'Hasta 90 días dentro de cada periodo de 180 en Schengen: cómo se cuentan, por qué no se «reinicia» al salir y ejemplos para no pasarte.',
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
  s:[['Comisión Europea, calculadora de estancias cortas','https://home-affairs.ec.europa.eu/policies/schengen/schengen-visas/short-stay-calculator_en'],['Comisión Europea, Sistema de Entradas y Salidas (EES)','https://home-affairs.ec.europa.eu/policies/schengen/smart-borders/entry-exit-system_en'],['Tu Europa, documentos de viaje para ciudadanos de fuera de la UE','https://europa.eu/youreurope/citizens/travel/entry-exit/non-eu-nationals/index_en.htm']]},

 {id:'ees-sistema-entradas-salidas',cat:'europa',img:'de',f:'2026-12-21',u:'2026-12-26',t:'Sistema de Entradas y Salidas (EES): así funciona en las fronteras de Europa',
  d:'El Sistema de Entradas y Salidas de la UE sustituye a los sellos del pasaporte por un registro biométrico. Qué datos toma y a quién afecta.',
  r:['MX-ES','AR-IT','CL-FR'],
  b:`<p>El <strong>Sistema de Entradas y Salidas (EES)</strong> es el registro automático de las personas de fuera de la UE que viajan a Europa para estancias cortas. Empezó a funcionar de forma progresiva el <strong>12 de octubre de 2025</strong> y está plenamente operativo desde el <strong>10 de abril de 2026</strong>.</p>
<h2>Qué cambia para ti</h2><ul><li>Ya no te sellan el pasaporte: el EES <strong>sustituye los sellos</strong>.</li><li>La primera vez que cruzas, te toman las <strong>huellas dactilares</strong> y una <strong>foto de la cara</strong>.</li><li>Cada entrada y salida queda registrada con fecha y lugar.</li></ul>
<h2>Qué datos guarda</h2><p>Tu nombre, los datos del pasaporte, las huellas y la imagen facial, y la fecha y el lugar de cada entrada y salida. También registra las denegaciones de entrada.</p>
<h2>A quién afecta</h2><p>A los ciudadanos de fuera de la UE que viajan para estancias cortas, tanto si necesitan visado como si no. Se aplica en las fronteras exteriores de 29 países europeos.</p>
<h2>Cuánto cuesta y cuánto dura el registro</h2><div class="tblw"><table class="tbl"><tbody><tr><td>Precio</td><td><strong>Gratis</strong></td></tr><tr><td>Trámite previo</td><td>Ninguno: se hace en la frontera</td></tr><tr><td>Validez del registro</td><td><strong>3 años</strong></td></tr><tr><td>Menores de 12 años</td><td>Sin huellas, solo foto</td></tr></tbody></table></div>
<h2>Cuánto tiempo guardan tus datos</h2><div class="tblw"><table class="tbl"><tbody><tr><td>Cada entrada y salida</td><td><strong>3 años</strong></td></tr><tr><td>Tu ficha personal</td><td><strong>3 años y 1 día</strong> desde la última salida</td></tr><tr><td>Si no consta tu salida</td><td><strong>5 años</strong> desde que se acabó tu estancia permitida</td></tr></tbody></table></div>
<h2>En qué países funciona</h2><p>En los 29 de Schengen: Alemania, Austria, Bélgica, Bulgaria, Chequia, Croacia, Dinamarca, Eslovaquia, Eslovenia, España, Estonia, Finlandia, Francia, Grecia, Hungría, Islandia, Italia, Letonia, Liechtenstein, Lituania, Luxemburgo, Malta, Noruega, Países Bajos, Polonia, Portugal, Rumanía, Suecia y Suiza. <strong>No</strong> en Irlanda ni en Chipre.</p>
<h2>EES no es ETIAS</h2><p>Son dos sistemas distintos. El EES ya funciona y no hay que pedir nada: se hace en la frontera. El <a href="#guia-etias">ETIAS</a> será una autorización previa que se pedirá por internet, pero todavía no está en marcha. La Comisión Europea prevé que empiece en el segundo trimestre de 2027.</p>
<h2>Consejo práctico</h2><p>Como el sistema calcula solo tus días de estancia, conviene llevar la cuenta de la <a href="#blog-regla-90-180">regla de 90 días en 180</a> antes de cada viaje.</p>
<h2>Preguntas frecuentes</h2>
<details class="acc2"><summary>¿Puedo negarme a dar las huellas o la foto?</summary><p>Puedes, pero entonces <strong>no te dejan entrar</strong>.</p></details>
<details class="acc2"><summary>Tengo visado Schengen. ¿Me toman las huellas otra vez?</summary><p>No se guardan de nuevo: ya están en el sistema de visados (VIS).</p></details>
<details class="acc2"><summary>¿Se puede adelantar el registro con el móvil?</summary><p>Hay una aplicación oficial, <strong>Travel to Europe</strong>, para enviar los datos del pasaporte y la foto hasta 72 horas antes. Es voluntaria y solo sirve en los países que la han activado: Suecia fue el primero en confirmarla.</p></details>
<details class="acc2"><summary>Una web me cobra por el EES. ¿Es normal?</summary><p>No. El registro es gratis y se hace en el control de fronteras. No tienes que pagar a nadie.</p></details>
<details class="acc2"><summary>¿Qué pasa si me quedo más de 90 días?</summary><p>El sistema detecta solo a quien se pasa del tiempo permitido. Usa la <a href="#calculadora-schengen">calculadora Schengen</a> antes de reservar.</p></details>
<details class="acc2"><summary>¿Qué más me pueden pedir al entrar?</summary><p>Alojamiento, billete de vuelta y <a href="#blog-dinero-para-entrar-en-europa">dinero para la estancia</a>. Revisa también <a href="#blog-pasaporte-validez-europa">la validez del pasaporte</a>.</p></details>`,
  s:[ETIAS_PREV,['Comisión Europea, Sistema de Entradas y Salidas (EES)','https://home-affairs.ec.europa.eu/policies/schengen/smart-borders/entry-exit-system_en'],['Unión Europea, datos que guarda el EES','https://travel-europe.europa.eu/ees/data-held-by-ees'],['GOV.UK, países con EES (18/12/2026)','https://www.gov.uk/guidance/eu-entryexit-system'],['Frontex, aplicación Travel to Europe','https://www.frontex.europa.eu/what-we-do/etias-ees/travel-to-europe-app/'],['GOV.UK, requisitos de entrada en Francia: EES, menores y validez','https://www.gov.uk/foreign-travel-advice/france/entry-requirements'],['Comisión Europea, el EES empezó a funcionar el 12 de octubre de 2025','https://home-affairs.ec.europa.eu/news/new-entryexit-system-went-live-12-october-2025-10-13_en']]},

 {id:'pasaporte-validez-europa',cat:'documentos',img:'avion',f:'2026-12-21',u:'2026-12-29',t:'Validez del pasaporte para viajar a Europa: 3 meses y 10 años',
  d:'Cuánta vigencia debe tener tu pasaporte para entrar en el espacio Schengen: 3 meses tras la salida y expedido hace menos de 10 años. Con ejemplos.',
  r:['MX-ES','PE-ES','CO-ES'],
  b:`<p>Si no eres ciudadano de la UE, tu pasaporte tiene que cumplir <strong>dos condiciones</strong> el día que entras en el espacio Schengen. No basta con que «no esté caducado».</p>
<div class="note"><b>En resumen</b>Válido al menos <strong>3 meses después</strong> del día en que sales de la UE y expedido en los <strong>últimos 10 años</strong>. Tienen que cumplirse las dos.</div>
<h2>Comprueba el tuyo</h2><form class="pvf" id="pvF"><label class="field">Pasaporte expedido el<input type="date" name="i"></label><label class="field">Caduca el<input type="date" name="c"></label><label class="field">Entras en Europa el<input type="date" name="e"></label><label class="field">Sales el<input type="date" name="s"></label><p class="pvr" aria-live="polite">Pon las cuatro fechas y te decimos si cumple.</p></form>
<h2>1. Validez de 3 meses tras la salida</h2><p>Debe seguir siendo válido al menos <strong>3 meses después del día en que piensas salir</strong> de la UE. Si viajas del 1 al 20 de julio, el pasaporte tiene que valer como mínimo hasta el 20 de octubre.</p>
<h2>2. Expedido hace menos de 10 años</h2><p>Además, tiene que haberse expedido <strong>en los últimos 10 años</strong> contando desde el día de entrada. Es la condición que más se olvida, sobre todo con pasaportes que tienen la fecha de caducidad prorrogada.</p>
<h2>Ejemplos</h2><div class="tblw"><table class="tbl"><thead><tr><th>Viaje</th><th>Pasaporte</th><th>¿Cumple?</th></tr></thead><tbody>
<tr><td>Del 1 al 20 de julio de 2027</td><td>Expedido en 2020, caduca el 15 de diciembre de 2027</td><td><strong>Sí</strong></td></tr>
<tr><td>Del 1 al 20 de julio de 2027</td><td>Expedido en 2020, caduca el 30 de septiembre de 2027</td><td><strong>No</strong>: le faltan los 3 meses tras la salida</td></tr>
<tr><td>Entrada el 1 de julio de 2027</td><td>Expedido el 1 de marzo de 2017, vigente hasta 2028</td><td><strong>No</strong>: se expidió hace más de 10 años</td></tr>
</tbody></table></div>
<h2>En qué países se aplica</h2><p>En los <strong>29 países del espacio Schengen</strong>: 25 de la UE (entre ellos España, Francia, Italia, Alemania y Portugal) más Islandia, Liechtenstein, Noruega y Suiza. <strong>Irlanda y Chipre</strong> no aplican las normas comunes y tienen reglas propias; el Reino Unido tampoco forma parte de Schengen.</p>
<h2>¿Y cuánto tiempo puedo quedarme?</h2><p>Como máximo <strong>90 días dentro de cada periodo de 180</strong>, con o sin visado. Calcúlalo con nuestra <a href="#calculadora-schengen">calculadora Schengen</a> o lee <a href="#blog-regla-90-180">cómo funciona la regla 90/180</a>.</p>
<h2>Qué más pueden pedirte en la frontera</h2><ul><li>Justificar el motivo del viaje.</li><li>Pruebas de que tienes medios económicos suficientes: <a href="#blog-dinero-para-entrar-en-europa">cuánto pide cada país</a>.</li><li>Una <a href="#blog-carta-invitacion-espana">carta de invitación</a> o la reserva del alojamiento.</li><li>El billete de vuelta o de salida.</li></ul><p>Si además necesitas visado, el pasaporte debe tener <strong>dos páginas en blanco</strong>. Mira <a href="#blog-consulado-visado-schengen">en qué consulado te toca pedirlo</a>.</p><p>Los menores necesitan <strong>su propio pasaporte</strong>. Si te deniegan la entrada puedes recurrir según la ley de ese país, pero el recurso no suspende la decisión.</p>
<h2>Fuera de Europa, cada país pone su regla</h2><p>Muchos países piden <strong>seis meses</strong> de validez, como Estados Unidos para la entrevista de visado. Antes de cada viaje, revisa la ficha de tu ruta en Victyc, por ejemplo <a href="#ruta-mx-es">de México a España</a> o <a href="#ruta-co-es">de Colombia a España</a>.</p>
<h2>Preguntas frecuentes</h2>
<details class="acc2"><summary>¿Los 3 meses cuentan desde la entrada o desde la salida?</summary><p>Desde la <strong>fecha prevista de salida</strong> de la UE, no desde la entrada.</p></details>
<details class="acc2"><summary>Mi pasaporte vale más de 10 años. ¿Sirve?</summary><p>Solo mientras no hayan pasado 10 años desde la fecha de expedición el día que entras. Mira la fecha de expedición, no solo la de caducidad.</p></details>
<details class="acc2"><summary>¿Esto afecta a los ciudadanos de la UE?</summary><p>No. Estas dos condiciones son para nacionales de países de fuera de la UE.</p></details>`,
  s:[['Tu Europa, documentos de viaje para ciudadanos de fuera de la UE','https://europa.eu/youreurope/citizens/travel/entry-exit/non-eu-nationals/index_es.htm']]},

 {id:'seguro-viaje-schengen',cat:'documentos',img:'it',f:'2026-12-21',t:'Seguro médico para el visado Schengen: cobertura mínima de 30.000 euros',
  d:'Seguro para el visado Schengen: mínimo 30.000 € de cobertura médica, con repatriación, válido en todo Schengen. Quién lo necesita y qué revisar.',
  r:['BO-ES','EC-ES','DO-ES','CU-ES'],
  b:`<p>Para pedir un <strong>visado Schengen</strong> de corta duración tienes que presentar un seguro médico de viaje. Es un requisito común a todos los países de Schengen.</p>
<div class="note"><b>En resumen</b>La cobertura médica mínima exigida es de <strong>30.000 euros</strong>, válida en todo Schengen y durante toda la estancia. Es la misma para cualquier nacionalidad y país de residencia.</div>
<h2>Quién lo necesita</h2><p>Entre los países hispanohablantes, necesitan visado Schengen los ciudadanos de ${latamSet(VISA_SCH).map(c=>esc(nm(c))).join(', ')}. El resto de América Latina entra sin visado, aunque llevar seguro sigue siendo muy recomendable.</p>
<h2>Las condiciones del seguro</h2><ul><li>Cobertura mínima de <strong>30.000 euros</strong>.</li><li>Debe cubrir la <strong>repatriación por motivos médicos</strong>, la atención médica urgente, la hospitalización de urgencia y el fallecimiento.</li><li>Tiene que ser válido en <strong>todos los países de Schengen</strong> y durante <strong>toda la estancia</strong>.</li><li>Se recomienda contratarlo en tu país de residencia, pero las reclamaciones deben poder cobrarse en Europa.</li></ul>
<h2>Si pides un visado de varias entradas</h2><p>El seguro tiene que cubrir el primer viaje. Al pedirlo firmas una declaración de que contratarás seguro para los siguientes.</p>
<h2>Lo que cuesta el visado</h2><p>La tasa del visado Schengen es de <strong>90 euros</strong> para adultos y <strong>45 euros</strong> para niños de 6 a 11 años, desde el 11 de junio de 2024. El seguro se paga aparte.</p>
<h2>Antes de pagar la póliza, comprueba</h2><ul><li>Que el certificado diga <strong>30.000 euros</strong> o más y nombre el <strong>espacio Schengen</strong>.</li><li>Que cubra desde el día de llegada hasta el de salida.</li><li>Que tu nombre esté escrito igual que en el pasaporte.</li></ul>
<h2>Preguntas frecuentes</h2>
<details class="acc2"><summary>¿Quién no tiene que presentarlo?</summary><p>Los titulares de pasaporte diplomático. También algunos profesionales que ya van cubiertos por su trabajo, como los marinos.</p></details>
<details class="acc2"><summary>¿Puede contratarlo otra persona por mí?</summary><p>Sí, con las mismas condiciones.</p></details>
<details class="acc2"><summary>¿Me pueden denegar el visado por el seguro?</summary><p>Sí, es uno de los <a href="#blog-visado-schengen-denegado">motivos de denegación</a>.</p></details>`,
  s:[['Código de Visados, artículos 15 y 16 (texto consolidado)','https://eur-lex.europa.eu/legal-content/ES/TXT/HTML/?uri=CELEX:02009R0810-20240628'],['Ministerio de Asuntos Exteriores de Croacia, seguro médico de viaje para el visado Schengen','https://mvep.gov.hr/consular-information-130483/visas-180450/travel-medical-insurance-257755/257755'],['Comisión Europea, subida de la tasa del visado Schengen (13/06/2024)','https://home-affairs.ec.europa.eu/news/schengen-visa-fee-increased-11-june-2024-2024-06-13_en'],REG_SRC]},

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
<h2>Menores extranjeros que viven en España</h2><p>Sus padres deben acudir al consulado de su país para preparar la documentación.</p>
<h2>¿Y si el menor sale de otro país?</h2><p>En México el permiso es el <a href="#blog-formato-sam-mexico-menores">Formato SAM</a> del Instituto Nacional de Migración. También cambian en <a href="#blog-permiso-salida-menores-colombia">Colombia</a>, <a href="#blog-autorizacion-viaje-menores-peru">Perú</a> y <a href="#blog-autorizacion-viaje-menores-argentina">Argentina</a>.</p>`,
  s:[['Ministerio del Interior, autorización para viaje de menores al extranjero','https://www.interior.gob.es/opencms/es/servicios-al-ciudadano/tramites-y-gestiones/pasaporte/autorizacion-para-viaje-de-menores-al-extranjero/']]},

 {id:'perder-pasaporte-extranjero',cat:'imprevistos',img:'th',f:'2026-12-21',u:'2026-12-26',t:'He perdido el pasaporte en el extranjero: qué hacer paso a paso',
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
<h2>Si no eres español</h2><p>Los dos primeros pasos son los mismos: denuncia y consulado de tu país. El documento para volver cambia de nombre y de condiciones según el país, así que pregunta en tu consulado cuál te corresponde, cuánto cuesta y si te sirve para hacer escala en otros países. Si necesitabas visado para el país donde estás, pregunta también a las autoridades de inmigración locales cómo acreditar tu entrada.</p><p>Dos casos con su fuente oficial:</p>
<details class="acc2"><summary>México: pasaporte de emergencia</summary><p>Vale <strong>menos de un año</strong> y se da si hay una emergencia probada, como volver a México. Se pide en persona en el consulado con la denuncia, el billete u otra prueba de la urgencia, un documento que acredite la nacionalidad (por ejemplo, el acta de nacimiento) y una identificación oficial con foto, en original y copia.</p></details>
<details class="acc2"><summary>Uruguay: pasaporte de emergencia</summary><p>Se pide con la cédula, el itinerario y la denuncia. Solo se da si el pasaporte perdido seguía vigente. Lo <strong>retienen al entrar en Uruguay</strong>, así que para volver a salir necesitas uno nuevo.</p></details>
<details class="acc2"><summary>Otros países</summary><p>Pendiente de verificar. Pregunta en tu consulado antes de cambiar el vuelo.</p></details>
<h2>Preguntas frecuentes</h2>
<details class="acc2"><summary>¿Puedo volar solo con la denuncia?</summary><p>La denuncia no es un documento de viaje. Para cruzar una frontera exterior necesitas un pasaporte o un documento de viaje válido, como el salvoconducto. Además, las aerolíneas pueden pedir su propia documentación.</p></details>
<details class="acc2"><summary>¿Cuánto tarda el salvoconducto?</summary><p>Según la Administración española, puede expedirse el mismo día si llevas la documentación necesaria y no hay impedimentos.</p></details>
<details class="acc2"><summary>He encontrado el pasaporte después de denunciarlo. ¿Puedo usarlo?</summary><p>No. Desde que lo declaras perdido o robado queda anulado, y así consta en los controles fronterizos.</p></details>
<h2>Antes de salir de casa</h2><ul><li>Guarda una foto o copia del pasaporte en el correo o en la nube.</li><li>Apunta el teléfono y la dirección del consulado de tu país en el destino.</li><li>Lleva otro documento con foto y un par de fotos de carné: agilizan el trámite.</li><li>Revisa qué cubre tu seguro de viaje si pierdes documentos.</li></ul>`,
  s:[['Administración General del Estado, pasaportes perdidos o robados','https://administracion.gob.es/pag_Home/Tu-espacio-europeo/derechos-obligaciones/ciudadanos/viajes/documentos/pasaportes-perdidos.html'],['Real Decreto 116/2013, pasaporte provisional y salvoconducto (BOE)','https://boe.es/buscar/act.php?id=BOE-A-2013-2033'],['Embajada de México en Colombia, pasaportes de emergencia','https://embamex.sre.gob.mx/colombia/images/consulado/pasaportes/Pasaportes_de_Emergencia.pdf'],['Uruguay, pasaporte de emergencia','https://www.gub.uy/ministerio-relaciones-exteriores/consulado-general-rosario/tramites-servicios/pasaporte-emergencia']]},

 {id:'autorizaciones-electronicas',cat:'consejos',img:'gb',f:'2026-12-21',u:'2026-12-27',t:'ESTA, eTA, ETA y ETIAS: las cuatro autorizaciones, cara a cara',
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
<h2>ETIAS, Europa</h2><p>Todavía no funciona. La tasa está fijada en 20 euros. La Comisión Europea prevé que empiece en el segundo trimestre de 2027, sin día confirmado. <a href="#guia-etias">Lo que sabemos del ETIAS</a>.</p>
<h2>Lo que tienen en común</h2><ul><li>Van ligadas al <strong>número de pasaporte</strong>: si lo renuevas, pides otra.</li><li><strong>No garantizan la entrada</strong>: la decisión final es del agente de frontera.</li><li>Hay webs no oficiales que cobran varias veces el precio. <a href="#guia-webs-oficiales">Aprende a distinguirlas</a>.</li></ul>`,
  s:[PROG.US.src[0],PROG.CA.src[0],['GOV.UK, Electronic travel authorisation (ETA)','https://www.gov.uk/eta'],ETIAS_SRC,ETIAS_PREV]},

 {id:'pasaportes-hispanohablantes',cat:'datos',img:'ar',f:'2026-12-21',u:'2026-12-29',t:'Qué pasaporte latinoamericano abre más puertas',
  d:'Comparamos 18 pasaportes de habla hispana en 18 destinos, uno a uno en fuentes oficiales. Clasificación, método, fuentes y datos descargables.',
  r:['ES-JP','CL-US','MX-ES'],dyn:true,
  b:()=>{const {pas,dest,cod,src}=compPas();const K={l:0,t:1,v:2};
   const rows=pas.map(o=>{const n=[0,0,0];for(const d of dest)n[K[cod(o,d[0])]]++;return [o,...n]}).sort((a,b)=>b[1]-a[1]||a[3]-b[3]||coll.compare(nm(a[0]),nm(b[0])));
   const mx=rows[0][1],mn=rows[rows.length-1][1],lista=l=>{const n=l.map(x=>nm(x));return n.length>1?n.slice(0,-1).join(', ')+' y '+n[n.length-1]:n[0]||''};
   const por=dest.map(([d,n])=>{const g=[[],[],[]];for(const o of pas)g[K[cod(o,d)]].push(o);return [d,n,...g]}).sort((a,b)=>b[2].length-a[2].length||b[3].length-a[3].length||coll.compare(a[1],b[1]));
   const celda=l=>!l.length?'Ninguno':l.length===pas.length?`<strong>Los ${pas.length}</strong>`:`<strong>${l.length}:</strong> ${l.map(o=>esc(nm(o))).join(', ')}`;
   const todos=por.filter(x=>x[2].length===pas.length).map(x=>x[1]),linea=todos.length?`<li><strong>${esc(todos.join(' y '))}</strong> no piden ningún trámite previo a ninguno de los ${pas.length} pasaportes.</li>`:'';
   const lista2=n=>n.length>1?n.slice(0,-1).join(', ')+' y '+n[n.length-1]:n[0]||'';
   const csv=['Pasaporte;'+dest.map(d=>d[1]).join(';'),...rows.map(([o])=>nm(o)+';'+dest.map(d=>({l:'sin tramite previo',t:'tramite en linea',v:'visado'})[cod(o,d[0])]).join(';'))].join('\n');
   return `<p>¿Con qué pasaporte de América Latina se viaja con menos papeleo? Hemos revisado <strong>${pas.length} pasaportes de habla hispana en ${dest.length} destinos</strong> fuera de Hispanoamérica, uno por uno, en la web oficial de cada gobierno. Son ${pas.length*dest.length} combinaciones, contadas a 29/12/2026.</p>
<div class="note"><b>En resumen</b>${esc(lista(rows.filter(r=>r[1]===mx).map(r=>r[0])))}: entran sin trámite previo en <strong>${mx} de ${dest.length}</strong> destinos. ${esc(lista(rows.filter(r=>r[1]===mn).map(r=>r[0])))}: solo en <strong>${mn}</strong>.</div>
<h2>La clasificación</h2><div class="rank">${rows.map(([o,l],i)=>`<a class="rk" href="#destinos-${o.toLowerCase()}"><span class="pos">${1+rows.findIndex(r=>r[1]===l)}</span><span class="nm">${esc(nm(o))}</span><span class="barw"><i style="--w:${(l/mx*100).toFixed(1)}%"></i></span><b>${l}</b></a>`).join('')}</div>
<p class="src">Destinos, de ${dest.length}, a los que se llega sin hacer ningún trámite antes (sin visado o con visado a la llegada). Los empates comparten puesto.</p>
<h2>Destino por destino</h2><ul>${linea}<li>En <strong>${esc(lista2(por.filter(x=>!x[2].length).map(x=>x[1])))}</strong> ningún pasaporte de la lista entra sin trámite previo.</li></ul>
<div class="tblw"><table class="tbl"><thead><tr><th>Destino y fuente</th><th>Sin trámite previo</th><th>Trámite en línea</th></tr></thead><tbody>${por.map(([d,n,l,t])=>`<tr><td><strong>${esc(n)}</strong><br>${src(d).length>2?`<a href="${src(d)[0]}" rel="noopener">fuente</a> (una página por país)`:src(d).map((u,i)=>`<a href="${u}" rel="noopener">fuente${i?' '+(i+1):''}</a>`).join(' · ')}</td><td>${celda(l)}</td><td>${celda(t)}</td></tr>`).join('')}</tbody></table></div>
<p class="src">Quien no aparece en ninguna de las dos columnas necesita visado.</p>
<h2>Cómo lo hemos contado</h2><ul>
<li><strong>Qué viaje:</strong> turismo de corta estancia con pasaporte ordinario, sin otros visados ni residencias.</li>
<li><strong>Sin trámite previo:</strong> entrada sin visado o visado que se obtiene al llegar. No contamos como trámite los formularios de llegada o las declaraciones de aduana.</li>
<li><strong>Trámite en línea:</strong> autorización electrónica de viaje o visado electrónico que hay que pedir antes de salir.</li>
<li><strong>Visado:</strong> también cuando hay una excepción para quien ya tiene visado de otro país (por ejemplo, de Estados Unidos o Schengen).</li>
<li><strong>Qué destinos:</strong> solo aquellos en los que hemos verificado los ${pas.length} pasaportes. No es una clasificación mundial: Estados Unidos, Canadá o Australia, entre otros, no están. El espacio Schengen cuenta como un solo destino.</li>
<li><strong>Condiciones:</strong> los días permitidos cambian según el país. Japón pide pasaporte electrónico a Panamá, Paraguay y Perú, y tiene una condición especial para algunos pasaportes de Uruguay.</li>
<li><strong>Fecha:</strong> fuentes consultadas entre el 20 y el 27/12/2026. Las normas cambian: confirma la tuya antes de viajar.</li></ul>
<p>Puedes citar estos datos indicando «Fuente: Victyc» y enlazando a esta página.</p>
<p><a class="arrow" download="victyc-pasaportes-2026.csv" href="data:text/csv;charset=utf-8,%EF%BB%BF${encodeURIComponent(csv)}">Descargar la tabla completa (CSV) ${arrow}</a></p>`},
  s:[REG_SRC,['GOV.UK, lista de nacionalidades que necesitan visado (actualizada el 10/12/2026)','https://www.gov.uk/guidance/immigration-rules/immigration-rules-appendix-visitor-visa-national-list'],JPSRC[0]]},

 {id:'latinoamericanos-europa-uk-japon',cat:'datos',img:'jp',f:'2026-12-21',t:'Europa, Reino Unido y Japón sin visado: qué pasaportes latinoamericanos pueden',
  d:'Tres destinos muy buscados y tres listas comprobadas en las webs oficiales de cada gobierno.',
  r:['MX-JP','AR-GB','CO-ES'],
  b:`<p>Para ir de vacaciones a Europa, al Reino Unido o a Japón, no todos los pasaportes de América Latina tienen las mismas condiciones. Estas listas están <strong>verificadas en las fuentes oficiales</strong> de cada destino.</p>
<h2>Espacio Schengen: sin visado, hasta 90 días</h2>${chips(latamSet(EXEMPT_SCH))}<p>Necesitan visado Schengen: ${latamSet(VISA_SCH).map(c=>esc(nm(c))).join(', ')}. Recuerda la <a href="#blog-regla-90-180">regla de 90 días en 180</a>.</p>
<h2>Reino Unido: con ETA de 20 libras</h2>${chips(UK_ETA)}<p>El resto de países hispanohablantes necesita el visado de visitante estándar, que cuesta 135 libras. Nicaragua figura en la lista de países que necesitan visado.</p>
<h2>Japón: sin visado, hasta 90 días</h2>${chips(latamSet(JPX_SET))}<p>Paraguay, Perú y Panamá necesitan <strong>pasaporte electrónico</strong> con chip. Uruguay tiene un problema con los pasaportes emitidos desde el 16/04/2025 sin el campo «lugar de nacimiento»: con ellos hace falta visado.</p>
<h2>¿Y tu país no está?</h2><p>Busca tu ruta en el <a href="#inicio">buscador de Victyc</a>: te decimos qué trámite necesitas y te enlazamos a la web oficial.</p>`,
  s:[REG_SRC,['GOV.UK, lista de nacionalidades que necesitan visado (actualizada el 10/12/2026)','https://www.gov.uk/guidance/immigration-rules/immigration-rules-appendix-visitor-visa-national-list'],JPSRC[0]]},

 {id:'checklist-antes-de-viajar',cat:'consejos',img:'hero',f:'2026-12-21',u:'2026-12-27',t:'Antes de viajar: la lista de comprobación de 10 puntos',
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
  s:[['Tu Europa: documentos para entrar en la UE','https://europa.eu/youreurope/citizens/travel/entry-exit/non-eu-nationals/index_es.htm'],['Comisión Europea: solicitar un visado Schengen','https://home-affairs.ec.europa.eu/policies/schengen/visa-policy/applying-schengen-visa_en'],['GOV.UK: cuándo necesitas una ETA','https://www.gov.uk/eta/when-need-eta']]},

 {id:'glosario-viajero',cat:'consejos',img:'pt',f:'2026-12-21',u:'2026-12-27',t:'Diccionario del viajero: 12 palabras que conviene entender',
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
  s:[['Comisión Europea: espacio Schengen','https://home-affairs.ec.europa.eu/policies/schengen/schengen-area_en'],['Comisión Europea: solicitar un visado Schengen','https://home-affairs.ec.europa.eu/policies/schengen/visa-policy/applying-schengen-visa_en'],['GOV.UK: cuándo necesitas una ETA','https://www.gov.uk/eta/when-need-eta'],['Conferencia de La Haya: apostilla','https://www.hcch.net/en/instruments/conventions/specialised-sections/apostille']]}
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
 <section class="phead"><img src="img/${p.img}.jpg" alt="${esc(p.t)}"><div class="wrap"><div class="crumbs"><a href="#inicio">Inicio</a>/<a href="#blog">Blog</a>/<a href="#blog-tema-${p.cat}">${esc(BCATS[p.cat])}</a></div><p class="eyebrow" style="color:#ffb3a8">${esc(BCATS[p.cat])} · ${p.u?'Actualizado el '+bDate(p.u):bDate(p.f)} · ${bMins(p)} min</p><h1 style="font-size:clamp(34px,5vw,64px);max-width:22ch">${esc(p.t)}</h1></div></section>
 <section class="wrap band" style="padding-top:56px"><div class="rgrid"><article class="post"><p class="lead">${esc(p.d)}</p>
 ${hs.length>2?`<details class="toc"><summary>En este artículo</summary><ol>${hs.map((h,k)=>`<li><a href="#sec_${k+1}" data-toc>${esc(h)}</a></li>`).join('')}</ol></details>`:''}
 ${bodyA}${srcList(p.s)}${byBox(p.u?bDate(p.u):bDate(p.f),(p.s||[]).length)}</article>
 <aside class="side">${toolBox(TOOL_P[p.id])}<div class="box"><h3>Fichas relacionadas</h3><div class="links" style="grid-template-columns:minmax(0,1fr)">${p.r.map(k=>{const [o,d]=k.split('-');const t=st(REQ[o][d]);return `<a href="${pairLink(o,d)}"><i class="sq s-${t[1]}"></i>${esc(nm(o))} → ${esc(nm(d))}</a>`}).join('')}</div></div><div class="box mini"><h3>Consultar una ruta</h3>${miniSearch(origin,dc)}</div></aside></div></section>
 <section class="band" style="background:var(--soft)"><div class="wrap"><div class="sh"><h2>Sigue leyendo.</h2><a class="arrow" href="#blog">Todo el blog ${arrow}</a></div><div class="ed"><div>${more.slice(0,2).map(bSide).join('')}</div><div>${more.slice(2).map(bSide).join('')}</div></div></div></section>`}
