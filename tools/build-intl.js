// Web europea de Victyc: una portada por idioma (/en/, /fr/, /de/...) y una ficha por pasaporte europeo
// (/de/at/, /pl/pl/...) con los requisitos para 198 destinos. Sin navegador: HTML estático puro.
// Lo llama tools/build.js; devuelve las URL indexables para el sitemap.
const fs = require('fs');
const path = require('path');

const REVISION = '22/12/2026'; // fecha de la última comprobación de las fuentes oficiales de VERIFIED

// Idiomas: [ruta, lang HTML, nombre propio, pasaportes en ese idioma, foto de portada]
const LANGS = [
  ['en', 'en', 'English', ['GB', 'IE', 'MT'], 'gb'],
  ['fr', 'fr', 'Français', ['FR', 'BE', 'LU', 'MC', 'CH'], 'fr'],
  ['de', 'de', 'Deutsch', ['DE', 'AT', 'CH', 'LI', 'LU', 'BE'], 'de'],
  ['it', 'it', 'Italiano', ['IT', 'SM', 'VA', 'CH'], 'it'],
  ['pt', 'pt', 'Português', ['PT'], 'pt'],
  ['nl', 'nl', 'Nederlands', ['NL', 'BE'], 'avion'],
  ['ca', 'ca', 'Català', ['AD', 'ES'], 'es-barcelona'],
  ['pl', 'pl', 'Polski', ['PL'], 'hero'],
  ['cs', 'cs', 'Čeština', ['CZ'], 'avion'],
  ['sk', 'sk', 'Slovenčina', ['SK'], 'hero'],
  ['hu', 'hu', 'Magyar', ['HU'], 'avion'],
  ['ro', 'ro', 'Română', ['RO', 'MD'], 'hero'],
  ['bg', 'bg', 'Български', ['BG'], 'avion'],
  ['el', 'el', 'Ελληνικά', ['GR', 'CY'], 'hero'],
  ['hr', 'hr', 'Hrvatski', ['HR'], 'avion'],
  ['sl', 'sl', 'Slovenščina', ['SI'], 'hero'],
  ['sr', 'sr-Latn', 'Srpski', ['RS', 'ME'], 'avion'],
  ['bs', 'bs', 'Bosanski', ['BA'], 'hero'],
  ['mk', 'mk', 'Македонски', ['MK'], 'avion'],
  ['sq', 'sq', 'Shqip', ['AL', 'XK'], 'hero'],
  ['et', 'et', 'Eesti', ['EE'], 'avion'],
  ['lv', 'lv', 'Latviešu', ['LV'], 'hero'],
  ['lt', 'lt', 'Lietuvių', ['LT'], 'avion'],
  ['fi', 'fi', 'Suomi', ['FI'], 'hero'],
  ['sv', 'sv', 'Svenska', ['SE', 'FI'], 'avion'],
  ['da', 'da', 'Dansk', ['DK'], 'hero'],
  ['no', 'nb', 'Norsk', ['NO'], 'avion'],
  ['is', 'is', 'Íslenska', ['IS'], 'hero'],
  ['uk', 'uk', 'Українська', ['UA'], 'avion'],
  ['ru', 'ru', 'Русский', ['RU', 'BY'], 'hero'],
  ['tr', 'tr', 'Türkçe', ['TR'], 'avion'],
];
const PHOTO = new Set(fs.readdirSync(path.join(__dirname, '..', 'img')).filter(f => /^[a-z]{2}\.jpg$/.test(f)).map(f => f.slice(0, 2)));

// --- Datos verificados en fuentes oficiales (21/12/2026) ---
const EUX = new Set('AT BE BG HR CY CZ DK EE FI FR DE GR HU IE IT LV LT LU MT NL PL PT RO SK SI ES SE IS LI NO CH'.split(' '));
const US_VWP = new Set('AD AT BE HR CZ DK EE FI FR DE GR HU IS IE IT LV LI LT LU MT MC NL NO PL PT SM SK SI ES SE CH GB'.split(' '));
const CA_ETA = new Set('AD AT BE BG HR CY CZ DK EE FI FR DE GR HU IS IE IT LV LI LT LU MT MC NL NO PL PT SM SK SI ES SE CH GB'.split(' '));
const CA_VISA = new Set('AL BA BY XK MD ME MK RU RS TR UA'.split(' '));
const UK_ETA = new Set('AD AT BE BG HR CY CZ DK EE FI FR DE GR HU IS IT LV LI LT LU MT MC NL NO PL PT RO SM SK SI ES SE CH VA'.split(' '));
const SRC = {
  eu: ['europa.eu, Your Europe', 'https://europa.eu/youreurope/citizens/travel/entry-exit/eu-citizen/index_en.htm'],
  vwp: ['travel.state.gov, Visa Waiver Program', 'https://travel.state.gov/content/travel/en/us-visas/tourism-visit/visa-waiver-program.html'],
  esta: ['Federal Register 2026-20185', 'https://www.federalregister.gov/documents/2026/10/01/2026-20185/certain-dhs-immigration-related-fees-required-by-hr-1-fiscal-year-2027-adjustments-for-inflation'],
  usv: ['travel.state.gov, visitor visa', 'https://travel.state.gov/content/travel/en/us-visas/tourism-visit/visitor.html'],
  ca: ['canada.ca, entry requirements by country', 'https://www.canada.ca/en/immigration-refugees-citizenship/services/visit-canada/entry-requirements-country.html'],
  cav: ['ircc.canada.ca, fees', 'https://ircc.canada.ca/english/information/fees/result.asp?lob=trv'],
  uk: ['gov.uk, electronic travel authorisation', 'https://www.gov.uk/eta'],
  ukl: ['gov.uk, Appendix ETA National List', 'https://www.gov.uk/guidance/immigration-rules/immigration-rules-appendix-eta-national-list'],
  ukv: ['gov.uk, Standard Visitor visa', 'https://www.gov.uk/standard-visitor'],
  etias: ['home-affairs.ec.europa.eu, ETIAS', 'https://home-affairs.ec.europa.eu/policies/schengen/smart-borders/european-travel-information-authorisation-system_en'],
};
// Tailandia, 15/09/2026: 30 días para la lista oficial; Rusia conserva su acuerdo bilateral. Fuera de la lista hace falta visado.
const TH_30 = new Set('AT BE BG HR CY CZ DK EE FI FR DE GR HU IS IE IT LV LI LT LU MT NL NO PL PT RO SK SI ES SE CH TR UA GB'.split(' '));
const TH_OUT = new Set('AD AL MC SM XK'.split(' '));
// China: exención de 30 días hasta el 31/12/2028, lista oficial de 49 países (01/12/2026).
const CN_30 = new Set('FR DE ES IT NL CH IE HU AT BE LU PL PT GR CY SI SK NO FI DK IS MC LI AD BG RO HR ME MK MT EE LV RU SE GB'.split(' '));
SRC.th = ['tatnews.org, Tourism Authority of Thailand', 'https://www.tatnews.org/2026/09/thailand-introduces-new-30-day-and-15-day-visa-exemption-rules-from-15-september/'];
SRC.cn = ['cs.mfa.gov.cn, Ministry of Foreign Affairs of China', 'https://cs.mfa.gov.cn/zyxx/202612/t20261201_12070696.html'];
// ETIAS: no afecta a quien necesita visado Schengen ni a Andorra, Mónaco, San Marino y Vaticano (Reglamento UE 2018/1240, art. 2).
const ETIAS_NO = new Set('BY RU TR AD MC SM VA'.split(' '));
// Devuelve {s, n?, fee?, src?, note?, ok}. s: f libre circulación, F sin visado, d días, a autorización, e e-visado, o a la llegada, v visado, n sin entrada.
function status(o, d, raw) {
  if (EUX.has(o) && EUX.has(d)) return { s: 'f', ok: true, src: [SRC.eu] };
  if (d === 'US') return US_VWP.has(o) ? { s: 'a', ok: true, fee: [40.62, 'USD'], name: 'ESTA', src: [SRC.vwp, SRC.esta] } : { s: 'v', ok: true, fee: [185, 'USD'], name: 'B1/B2', src: [SRC.vwp, SRC.usv] };
  if (d === 'CA') {
    if (CA_ETA.has(o)) return { s: 'a', ok: true, fee: [7, 'CAD'], name: 'eTA', src: [SRC.ca] };
    if (o === 'RO') return { s: 'a', ok: true, fee: [7, 'CAD'], name: 'eTA', note: 'epass', src: [SRC.ca] };
    if (CA_VISA.has(o)) return { s: 'v', ok: true, fee: [100, 'CAD'], fee2: [85, 'CAD'], src: [SRC.ca, SRC.cav] };
  }
  if (d === 'GB') {
    if (o === 'IE') return { s: 'F', ok: true, src: [SRC.uk] };
    if (UK_ETA.has(o)) return { s: 'a', ok: true, fee: [20, 'GBP'], name: 'ETA', src: [SRC.uk, SRC.ukl] };
    return { s: 'v', ok: true, fee: [135, 'GBP'], src: [SRC.ukl, SRC.ukv] };
  }
  if (raw === 'x') return null;
  if (d === 'TH' && TH_30.has(o)) return { s: 'd', n: 30, ok: true, src: [SRC.th] };
  if (d === 'TH' && o === 'RU') return { s: 'd', n: 30, ok: false };
  if (d === 'TH' && TH_OUT.has(o)) return { s: 'e', ok: false };
  if (d === 'CN' && CN_30.has(o)) return { s: 'd', n: 30, ok: true, src: [SRC.cn] };
  if (/^\d+$/.test(raw)) return { s: 'd', n: +raw, ok: false };
  return { s: raw === '?' ? 'v' : raw, ok: false };
}
const GROUP = { f: 'free', F: 'free', d: 'free', a: 'auth', e: 'auth', o: 'voa', v: 'visa', n: 'visa' };
const CLS = { f: 'f', F: 'f', d: 'f', a: 'a', e: 'e', o: 'o', v: 'v', n: 'n' };

// Holafly (Impact, EUR) va primera y destacada; su web solo existe en estos idiomas, el resto va a la inglesa.
const HF_L = new Set(['de', 'it', 'fr', 'pt', 'pl', 'nl', 'sv', 'no', 'da']);
const holafly = (l) => 'https://holafly.sjv.io/c/8494140/2006335/24764?u=' + encodeURIComponent(`https://esim.holafly.com/${HF_L.has(l === 'nb' ? 'no' : l) ? (l === 'nb' ? 'no' : l) + '/' : ''}`);
// eSIM FOX (Awin 66920, EUR): su web existe en estos idiomas; el resto va a la inglesa
const FOX_L = new Set(['cs', 'de', 'en', 'fr', 'it', 'nl', 'pl', 'pt', 'ru', 'tr', 'uk']);
const fox = (l) => 'https://www.awin1.com/cread.php?awinmid=66920&awinaffid=3195661&ued=' + encodeURIComponent('https://esimfox.com/' + (FOX_L.has(l) ? l : 'en'));
const AFF = [
  ['Airalo', 'https://airalo.tpx.lu/V6V9t72v'],
  ['Saily', 'https://saily.tpx.lu/HxCxPGOo'],
  ['JamboSim', 'https://connect.jambosim.com/c/?si=21847&li=1920005&wi=463714&ws=&dl='],
];

// Tiqets (Awin) por idioma: solo programas aprobados que pagan en EUR
// Tiqets (Awin, EUR): programa DE para alemán, programa ES para el resto (Tiqets acepta un solo programa por publisher).
// site = idioma de tiqets.com; si Tiqets no tiene ese idioma, inglés con el nombre del país en inglés.
const TQ = {
  en: { mid: 12426, site: 'en', lbl: 'Tickets & activities' },
  fr: { mid: 12426, site: 'fr', lbl: 'Billets et activités' },
  de: { mid: 8616, site: 'de', lbl: 'Tickets & Aktivitäten' },
  it: { mid: 12426, site: 'it', lbl: 'Biglietti e attività' },
  pt: { mid: 12426, site: 'pt', lbl: 'Bilhetes e atividades' },
  nl: { mid: 12426, site: 'nl', lbl: 'Tickets en activiteiten' },
  ca: { mid: 12426, site: 'ca', lbl: 'Entrades i activitats' },
  pl: { mid: 12426, site: 'pl', lbl: 'Bilety i atrakcje' },
  cs: { mid: 12426, site: 'cs', lbl: 'Vstupenky a aktivity' },
  sk: { mid: 12426, site: 'en', lbl: 'Vstupenky a aktivity' },
  hu: { mid: 12426, site: 'en', lbl: 'Jegyek és programok' },
  ro: { mid: 12426, site: 'en', lbl: 'Bilete și activități' },
  bg: { mid: 12426, site: 'en', lbl: 'Билети и забавления' },
  el: { mid: 12426, site: 'el', lbl: 'Εισιτήρια και δραστηριότητες' },
  hr: { mid: 12426, site: 'en', lbl: 'Ulaznice i aktivnosti' },
  sl: { mid: 12426, site: 'en', lbl: 'Vstopnice in dejavnosti' },
  sr: { mid: 12426, site: 'en', lbl: 'Ulaznice i aktivnosti' },
  bs: { mid: 12426, site: 'en', lbl: 'Ulaznice i aktivnosti' },
  mk: { mid: 12426, site: 'en', lbl: 'Билети и активности' },
  sq: { mid: 12426, site: 'en', lbl: 'Bileta dhe aktivitete' },
  et: { mid: 12426, site: 'en', lbl: 'Piletid ja tegevused' },
  lv: { mid: 12426, site: 'en', lbl: 'Biļetes un aktivitātes' },
  lt: { mid: 12426, site: 'en', lbl: 'Bilietai ir veiklos' },
  fi: { mid: 12426, site: 'en', lbl: 'Liput ja aktiviteetit' },
  sv: { mid: 12426, site: 'sv', lbl: 'Biljetter och aktiviteter' },
  da: { mid: 12426, site: 'da', lbl: 'Billetter og aktiviteter' },
  no: { mid: 12426, site: 'en', lbl: 'Billetter og aktiviteter' },
  is: { mid: 12426, site: 'en', lbl: 'Miðar og afþreying' },
  uk: { mid: 12426, site: 'en', lbl: 'Квитки та розваги' },
  ru: { mid: 12426, site: 'ru', lbl: 'Билеты и развлечения' },
  tr: { mid: 12426, site: 'en', lbl: 'Biletler ve aktiviteler' },
};
const tqTpl = (l, t) => { const q = TQ[l]; if (!q) return ''; const base = `https://www.awin1.com/cread.php?awinmid=${q.mid}&awinaffid=3195661&ued=`; return `<p class="ix-esr ix-tq"><span>${esc(q.lbl)}</span><a data-tq="${esc(base)}"${q.site !== l ? ' data-tqen="1"' : ''} data-tqs="https://www.tiqets.com/${q.site}/search?q=" href="${esc(base + encodeURIComponent('https://www.tiqets.com/' + q.site + '/'))}" target="_blank" rel="sponsored noopener">Tiqets →</a></p>`; };

// HanseMerkur (Awin, EUR), solo páginas en alemán: programa AT (32861) para Austria y DE (11705) para el resto; no se muestra a CH y LI
const hmTpl = (l, o) => { if (l !== 'de' || ['CH', 'LI'].includes(o)) return ''; const [m, u] = o === 'AT' ? [32861, 'https://www.hansemerkur.at/'] : [11705, 'https://www.hansemerkur.de/reiseversicherungen']; return `<p class="ix-esr ix-tq"><span>Reiseversicherung</span><a href="${esc(`https://www.awin1.com/cread.php?awinmid=${m}&awinaffid=3195661&ued=` + encodeURIComponent(u))}" target="_blank" rel="sponsored noopener">HanseMerkur →</a></p>`; };

// Flibco (Awin 53945, EUR): solo se muestra en los destinos donde opera (intl.js lo quita en el resto)
const FB_C = 'GB IT BE NL LU FR DE';
const FB = {
  en: ['en', 'Airport bus'],
  fr: ['fr', 'Bus pour l’aéroport'],
  de: ['de', 'Flughafenbus'],
  it: ['it', 'Bus per l’aeroporto'],
  pt: ['pt', 'Autocarro para o aeroporto'],
  nl: ['nl', 'Luchthavenbus'],
  ca: ['en', 'Bus a l’aeroport'],
  pl: ['en', 'Autobus na lotnisko'],
  cs: ['en', 'Autobus na letiště'],
  sk: ['en', 'Autobus na letisko'],
  hu: ['en', 'Reptéri busz'],
  ro: ['ro', 'Autobuz spre aeroport'],
  bg: ['en', 'Автобус до летището'],
  el: ['en', 'Λεωφορείο αεροδρομίου'],
  hr: ['en', 'Autobus do zračne luke'],
  sl: ['en', 'Avtobus do letališča'],
  sr: ['en', 'Autobus do aerodroma'],
  bs: ['en', 'Autobus do aerodroma'],
  mk: ['en', 'Автобус до аеродром'],
  sq: ['en', 'Autobus për në aeroport'],
  et: ['en', 'Lennujaama buss'],
  lv: ['en', 'Autobuss uz lidostu'],
  lt: ['en', 'Autobusas į oro uostą'],
  fi: ['en', 'Lentokenttäbussi'],
  sv: ['en', 'Flygbuss'],
  da: ['en', 'Lufthavnsbus'],
  no: ['en', 'Flybuss'],
  is: ['en', 'Flugrúta'],
  uk: ['en', 'Автобус до аеропорту'],
  ru: ['en', 'Автобус в аэропорт'],
  tr: ['tr', 'Havalimanı otobüsü'],
};
const fbTpl = l => { const q = FB[l]; return q ? `<p class="ix-esr ix-tq ix-fb" data-c="${FB_C}"><span>${esc(q[1])}</span><a href="${esc('https://www.awin1.com/cread.php?awinmid=53945&awinaffid=3195661&ued=' + encodeURIComponent('https://www.flibco.com/' + q[0]))}" target="_blank" rel="sponsored noopener">Flibco →</a></p>` : ''; };

const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const fill = (s, o) => s.replace(/\{(\w)\}/g, (_, k) => o[k] ?? '');

module.exports = function buildIntl({ ROOT, ORIGIN, BASE }) {
  const T = require('../src/intl/i18n.js');
  const TIPS = require('../src/intl/tips.js');
  const VJ = JSON.parse(fs.readFileSync(path.join(ROOT, 'src/viaje.json'), 'utf8'));
  // «Tu Europa» existe en las lenguas oficiales de la UE; el resto enlaza a la versión inglesa.
  const YE = new Set('bg cs da de el en et fi fr hr hu it lt lv nl pl pt ro sk sl sv'.split(' '));
  const EU27 = c => EUX.has(c) && !['IS', 'LI', 'NO', 'CH'].includes(c);
  const P = JSON.parse(fs.readFileSync(path.join(ROOT, 'src/intl/passports.json'), 'utf8'));
  const DATA = {};
  for (const [o, s] of Object.entries(P.o)) DATA[o] = Object.fromEntries(s.split(',').map(x => x.split(':')));
  const ORIGINS = Object.keys(DATA);
  const DESTS = P.dests;
  const native = {}; // pasaporte -> idiomas en que tiene ficha propia
  for (const [l, , , cs] of LANGS) for (const c of cs) (native[c] = native[c] || []).push(l);
  const hasPage = (l, c) => l === 'en' || (native[c] || []).includes(l);
  const pageLang = (l, c) => hasPage(l, c) ? l : (native[c] || ['en'])[0];
  const U = (l, c) => `${BASE}${l}/${c ? c.toLowerCase() + '/' : ''}`;
  // hreflang de las portadas: el idioma solo y, además, cada país donde se habla, a la misma dirección
  // (es + es-MX, es-AR…; bs + bs-BA). El mismo conjunto va en la portada española y en las 31 de idioma.
  const ES_CC = Object.keys(JSON.parse(fs.readFileSync(path.join(ROOT, 'src/data.json'), 'utf8')).o);
  const homeAlts = () => [...LANGS.map(([L, H, , cs]) => [H, U(L), cs]), ['es', BASE, ES_CC]]
    .flatMap(([H, u, cs]) => [[H, u], ...cs.filter(c => c !== 'XK').map(c => [`${H}-${c}`, u])]).concat([['x-default', U('en')]]);

  fs.mkdirSync(path.join(ROOT, 'assets'), { recursive: true });
  fs.copyFileSync(path.join(ROOT, 'src/intl/intl.css'), path.join(ROOT, 'assets/intl.css'));
  fs.copyFileSync(path.join(ROOT, 'src/intl/intl.js'), path.join(ROOT, 'assets/intl.js'));
  const crypto = require('crypto');
  const ver = f => crypto.createHash('sha1').update(fs.readFileSync(path.join(ROOT, 'assets', f))).digest('hex').slice(0, 8);
  const V = { base: ver('style.css'), css: ver('intl.css'), js: ver('intl.js'), ck: ver('consent.js') };

  const urls = [];
  let hidden = 0;
  for (const [l, hl, , mine, photo] of LANGS) {
    const t = T[l];
    const loc = hl === 'nb' ? 'nb' : hl;
    const dn = new Intl.DisplayNames([loc], { type: 'region' });
    const name = c => { try { return dn.of(c) || c; } catch { return c; } };
    const coll = new Intl.Collator(loc);
    const tip = TIPS[l];
    const cn = new Intl.DisplayNames([loc], { type: 'currency' });
    // Moneda del destino en el idioma de la página (código ISO 4217 de src/viaje.json)
    const curOf = d => { const k = (d === 'ES' ? 'EUR' : (VJ[d] || [])[1] || '').split(' / '); return k[0] ? k.map(x => { let n = x; try { n = cn.of(x) || x; } catch (e) {} return n === x ? x : `${n} (${x})`; }).join(' · ') : ''; };
    const ye = p => `https://europa.eu/youreurope/citizens/${p}/index_${YE.has(l) ? l : 'en'}.htm`;
    const know = o => {
      const c = [[tip.e, 'https://digital-strategy.ec.europa.eu/en/policies/112'], [tip.fly, ye('travel/passenger-rights/air')]];
      if (EU27(o)) c.push([tip.emb, ye('travel/security-and-emergencies/consular-protection')]);
      if (EUX.has(o)) c.push([tip.ehic, 'https://employment-social-affairs.ec.europa.eu/policies-and-activities/moving-working-europe/eu-social-security-coordination/european-health-insurance-card_en']);
      if (EUX.has(o) && o !== 'CH') c.push([tip.roam, ye('consumers/internet-telecoms/mobile-roaming-costs')]);
      return `<section class="band ix-tight"><div class="wrap"><h2 class="reveal">${esc(tip.h)}</h2><div class="ix-know stag">${c.filter(x => x[0]).map(([[h, x], u]) => `<div><h3>${esc(h)}</h3><p>${esc(x)}</p><a href="${u}" target="_blank" rel="noopener">${esc(T[l].src)} →</a></div>`).join('')}</div></div></section>`;
    };
    const money = ([v, cur]) => new Intl.NumberFormat(loc, { style: 'currency', currency: cur, minimumFractionDigits: v % 1 ? 2 : 0 }).format(v);
    const label = st => st.s === 'd' ? fill(t.days, { n: st.n }) : ({ f: t.fm, F: t.free, a: t.eta, e: t.evisa, o: t.voa, v: t.visa, n: t.noadm })[st.s];
    const others = ORIGINS.filter(c => !mine.includes(c)).sort((a, b) => coll.compare(name(a), name(b)));
    const passportList = [...mine, ...others];
    // Otras páginas del mismo idioma: las 8 siguientes, en círculo, para que ninguna quede enlazada solo desde la portada del idioma.
    const sib = o => {
      const own = passportList.filter(c => pageLang(l, c) === l), i = own.indexOf(o), l8 = i < 0 ? [] : [...own.slice(i + 1), ...own.slice(0, i)].slice(0, 8);
      return l8.length ? `<section class="band ix-tight"><div class="wrap"><h2 class="reveal">${esc(t.all_pp)}</h2><div class="ix-grid stag">${l8.map(c => `<a href="${U(pageLang(l, c), c)}"><i>${c}</i>${esc(name(c))}</a>`).join('')}</div></div></section>` : '';
    };

    const head = ({ title, desc, url, alts, noindex, img }) => `<!DOCTYPE html>
<html lang="${hl}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<link rel="canonical" href="${url}">${noindex ? '\n<meta name="robots" content="noindex, follow">' : ''}
${alts.map(([h, u]) => `<link rel="alternate" hreflang="${h}" href="${ORIGIN}${u}">`).join('\n')}
<meta property="og:type" content="website"><meta property="og:site_name" content="Victyc">
<meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(desc)}">
<meta property="og:url" content="${url}"><meta property="og:image" content="${ORIGIN}${BASE}img/og.jpg">
<meta name="twitter:card" content="summary_large_image">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Inter:ital,opsz,wght@0,14..32,400..800;1,14..32,400..600&display=swap" rel="stylesheet"><link href="https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@90,800&text=victyc&display=swap" rel="stylesheet">
<link rel="icon" type="image/svg+xml" href="${BASE}img/favicon.svg"><link rel="apple-touch-icon" href="${BASE}img/apple-touch-icon.png">
<link rel="preload" as="image" href="${BASE}img/${img}.jpg">
<link rel="stylesheet" href="${BASE}assets/style.css?v=${V.base}"><link rel="stylesheet" href="${BASE}assets/intl.css?v=${V.css}">
<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@type': 'WebPage', name: title.replace(/ \| Victyc$/, ''), inLanguage: hl, url, publisher: { '@type': 'Organization', name: 'Victyc', url: ORIGIN + BASE } }).replace(/</g, '\\u003c')}</script>
<script data-cmp-ab="2">(function(){var s=document.createElement("script");s.async=1;s.setAttribute("data-cmp-ab","2");s.src="https://emrldtp.com/NjIxNzY0.js?t=621764";document.head.appendChild(s)})();</script>
</head>
<body class="ix">`;

    const chev = '<svg width="12" height="8" viewBox="0 0 12 8" aria-hidden="true"><path d="M1 1.5l5 5 5-5" stroke="currentColor" stroke-width="1.8" fill="none"/></svg>';
    const logo = '<svg viewBox="0 0 256 256" aria-hidden="true"><rect width="256" height="256" rx="36" fill="#d6382b"/><path d="M48 92H88L116 160L166 52H208L136 204H96Z" fill="#fff"/></svg>victyc';
    // enlace de cada idioma: misma ficha si existe en ese idioma, si no, su portada
    const langMenu = cc => LANGS.map(([L, , auto]) => `<a href="${cc && hasPage(L, cc) ? U(L, cc) : U(L)}" lang="${L}"${L === l ? ' aria-current="true"' : ''}>${auto}</a>`).join('') + `<a href="${BASE}" lang="es">Español</a>`;
    const header = cc => `<header id="top">
  <div class="wrap bar">
    <a class="logo" href="${U(l)}" aria-label="Victyc">${logo}</a>
    <button class="burger" id="burger" aria-label="Menu" aria-expanded="false"><span></span><span></span><span></span></button>
    <nav class="main" id="nav">
      <div class="dd"><a href="${U(l)}#pp">${esc(t.mine)} ${chev}</a><button type="button" class="ddt" aria-label="${esc(t.mine)}" aria-expanded="false">${chev}</button>
        <div class="menu g"><div class="list ix-ml">${mine.map(c => `<a href="${U(l, c)}">${esc(name(c))}</a>`).join('')}<a class="arrow" href="${U(l)}#all">${esc(t.all_pp)}</a></div></div></div>
      <div class="dd"><a href="${U(l)}#lang">${esc(t.langs)} · ${l.toUpperCase()} ${chev}</a><button type="button" class="ddt" aria-label="${esc(t.langs)}" aria-expanded="false">${chev}</button>
        <div class="menu g ix-lm"><div class="list">${langMenu(cc)}</div></div></div>
      <a href="${cc ? '#esim' : U(l) + '#esim'}">eSIM</a>
      <a href="#check" class="cta">${esc(t.go)}</a>
    </nav>
  </div>
</header>`;
    // Mismos iconos de redes que el pie en español (src/page.html).
    const social = fs.readFileSync(path.join(ROOT, 'src/page.html'), 'utf8').match(/<div class="fsoc">.*?<\/div>/s)[0];
    const footer = cc => `<footer>
  <div class="wrap top">
    <div><div class="logo" style="margin-bottom:16px">${logo}</div><p style="color:#bdbab3;font-size:15px;max-width:40ch">${esc(t.disc)}</p>${social}</div>
    <div id="lang"><h4>${esc(t.langs)}</h4><div class="ix-fl">${langMenu(cc)}</div></div>
    <div><h4>${esc(t.all_pp)}</h4><div class="ix-fl">${passportList.slice(0, 47).map(c => `<a href="${U(pageLang(l, c), c)}">${esc(name(c))}</a>`).join('')}</div></div>
  </div>
  <div class="wrap"><div class="big" aria-hidden="true">victyc</div></div>
  <div class="wrap legal"><span>${esc(t.aff_n)}</span><span><a href="${BASE}legal/">Legal</a> · <a href="${BASE}legal/" data-cookies>Cookies</a> · <a href="${BASE}afiliados/">${esc(t.aff)}</a> · <a href="mailto:hola.victyc@outlook.com">hola.victyc@outlook.com</a> · Unsplash</span></div>
</footer>`;
    const conf = { l, base: BASE, pp: Object.fromEntries(ORIGINS.map(c => [c, U(pageLang(l, c), c)])), d: Object.fromEntries(DESTS.map(c => [name(c), c])) };
    const scripts = `<script>window.IX=${JSON.stringify(conf).replace(/</g, '\\u003c')}</script>\n<script src="${BASE}assets/intl.js?v=${V.js}" defer></script>\n<script src="${BASE}assets/consent.js?v=${V.ck}" defer></script>\n</body>\n</html>\n`;
    const datalist = `<datalist id="dl">${DESTS.map(c => `<option value="${esc(name(c))}">`).join('')}</datalist>`;
    const form = (cc) => `<form class="ix-form reveal" id="check" autocomplete="off">
  <label><span>${esc(t.from)}</span><select name="p">${passportList.map(c => `<option value="${c}"${c === (cc || mine[0]) ? ' selected' : ''}>${esc(name(c))}</option>`).join('')}</select></label>
  <label><span>${esc(t.to)}</span><input name="d" list="dl" placeholder="${esc(t.ph)}"></label>
  <button type="submit">${esc(t.go)} <b aria-hidden="true">→</b></button>
</form>${datalist}`;
    const esim = `<section class="band ix-esim" id="esim"><div class="wrap">
  <div class="ix-esim-in reveal"><div><div class="eyebrow">eSIM</div><h2>${esc(t.esim_h)}</h2><p class="lead">${esc(t.esim_p)}</p></div>
  <div><p class="ix-rec">${esc(t.rec)}</p><div class="ix-aff"><a class="top" href="${holafly(l)}" target="_blank" rel="sponsored noopener"><strong>Holafly −5 %</strong><span>${esc(t.esim_b)} →</span></a>${[...AFF, ['eSIM FOX', fox(l)]].map(([n, u]) => `<a href="${u}" target="_blank" rel="sponsored noopener"><strong>${n}</strong><span>${esc(t.esim_b)} →</span></a>`).join('')}</div></div></div>
  <p class="ix-small">${esc(t.aff_n)}</p>
</div></section>`;

    // --- Portada del idioma ---
    {
      const url = ORIGIN + U(l);
      const alts = homeAlts();
      const tiles = mine.map(c => { const im = PHOTO.has(c.toLowerCase()) ? c.toLowerCase() : null; return `<a class="ix-tile${im ? '' : ' txt'}" href="${U(l, c)}">${im ? `<img src="${BASE}img/${im}.jpg" alt="" loading="lazy">` : `<i aria-hidden="true">${c}</i>`}<span>${esc(name(c))}</span><b aria-hidden="true">→</b></a>`; }).join('');
      const main = `<section class="hero ix-hero"><img class="bg" src="${BASE}img/${photo}.jpg" alt="" fetchpriority="high"><div class="wrap">
  <div class="eyebrow" style="color:#fff">Victyc · ${LANGS.find(x => x[0] === l)[2]}</div>
  <h1 class="ix-h1">${esc(t.h1)}</h1>
  <p class="lead">${esc(t.lead)}</p>
  ${form()}
</div></section>
<section class="band" id="pp"><div class="wrap">
  <h2 class="reveal">${esc(t.mine)}</h2>
  <div class="ix-tiles stag">${tiles}</div>
</div></section>
<section class="band ix-soft" id="all"><div class="wrap">
  <h2 class="reveal">${esc(t.all_pp)}</h2>
  <div class="ix-grid stag">${passportList.map(c => `<a href="${U(pageLang(l, c), c)}"><i>${c}</i>${esc(name(c))}</a>`).join('')}</div>
</div></section>
${esim}`;
      const dir = path.join(ROOT, l);
      fs.mkdirSync(dir, { recursive: true });
      fs.writeFileSync(path.join(dir, 'index.html'), head({ title: t.t_home, desc: t.d_home, url, alts, img: photo }) + header() + `\n<main id="app">${main}</main>\n` + footer() + scripts);
      urls.push(url);
    }

    // --- Ficha de cada pasaporte ---
    for (const o of ORIGINS) {
      if (!hasPage(l, o)) continue;
      const url = ORIGIN + U(l, o);
      const noindex = false;
      const langsFor = LANGS.filter(([L]) => hasPage(L, o));
      // Idioma + país del pasaporte (fr-BE, de-AT, en-GB…). Kosovo (XK) no tiene código ISO oficial: solo idioma.
      const rg = String(o).toUpperCase() === 'XK' ? '' : '-' + String(o).toUpperCase();
      const alts = [...langsFor.map(([L, H]) => [H + rg, U(L, o)]), ['x-default', U('en', o)]];
      const rows = DESTS.filter(d => d !== o).map(d => [d, status(o, d, DATA[o][d] || '?')]).filter(r => r[1]).sort((a, b) => coll.compare(name(a[0]), name(b[0])));
      const cnt = { free: 0, auth: 0, voa: 0, visa: 0 };
      for (const [, st] of rows) cnt[GROUP[st.s]]++;
      const nm = name(o);
      const im = PHOTO.has(o.toLowerCase()) ? o.toLowerCase() : (EUX.has(o) ? 'hero' : 'avion');
      const feeTxt = st => st.fee ? money(st.fee) + (st.fee2 ? ' + ' + money(st.fee2) : '') : '';
      const srcs = st => st.src ? `<span class="ix-src">${esc(t.src)}: ${st.src.map(([n, u]) => `<a href="${u}" target="_blank" rel="noopener">${esc(n)}</a>`).join(' · ')}</span>` : '';
      const chip = st => `<em class="st s-${CLS[st.s]}">${esc(label(st))}${st.name ? ` · ${st.name}` : ''}</em>`;
      const key = (d, img, title) => { const st = d === 'EU' ? (EUX.has(o) ? { s: 'f', ok: true, src: [SRC.eu] } : null) : status(o, d, DATA[o][d]); if (!st) return ''; return `<article class="ix-key reveal"><img src="${BASE}img/${img}.jpg" alt="" loading="lazy"><div><h3>${esc(title)}</h3>${chip(st)}${st.fee ? `<p class="ix-fee"><small>${esc(t.fee)}</small><b class="num">${feeTxt(st)}</b></p>` : (st.s === 'f' ? `<p class="ix-eu">${esc(t.eu_p)}</p>` : '')}${st.note ? `<p class="ix-note">${esc(t[st.note])}</p>` : ''}${st.ok ? `<span class="ix-ok">✓ ${esc(t.ok)}</span>` : ''}${srcs(st)}</div></article>`; };
      const keys = [EUX.has(o) ? key('EU', 'it', t.eu_t) : '', o !== 'GB' ? key('GB', 'gb', name('GB')) : '', key('US', 'us', name('US')), key('CA', 'ca', name('CA'))].join('');
      const etias = !EUX.has(o) && !ETIAS_NO.has(o) ? `<p class="ix-etias reveal"><b>ETIAS</b> ${esc(t.etias)} <a href="${SRC.etias[1]}" target="_blank" rel="noopener">${esc(t.src)}</a></p>` : '';
      const list = rows.map(([d, st]) => `<details class="ix-row" id="d-${d}" data-g="${GROUP[st.s]}" data-n="${esc(name(d).toLowerCase())}"><summary><i>${d}</i><span class="nm">${esc(name(d))}</span>${chip(st)}${st.ok ? `<span class="ix-ok">✓ ${esc(t.ok)}</span>` : ''}<b class="pl" aria-hidden="true"></b></summary><div class="ix-det">${st.fee ? `<p class="ix-fee"><small>${esc(t.fee)}</small><b class="num">${feeTxt(st)}</b></p>` : ''}${st.note ? `<p class="ix-note">${esc(t[st.note])}</p>` : ''}${st.ok ? srcs(st) : `<span class="ix-src">${esc(t.guide)} · Passport Index 17/02/2026</span>`}${curOf(d) ? `<p class="ix-cur"><small>${esc(tip.c)}</small>${esc(curOf(d))}</p>` : ''}<div class="ix-es"></div></div></details>`).join('');
      const stats = [['free', t.st_free, 'f'], ['auth', t.st_auth, 'a'], ['voa', t.voa, 'o'], ['visa', t.st_visa, 'v']];
      const main = `<section class="hero ix-hero ix-oh"><img class="bg" src="${BASE}img/${im}.jpg" alt="" fetchpriority="high"><div class="wrap">
  <div class="crumbs"><a href="${U(l)}">${esc(t.home)}</a> / <span>${esc(nm)}</span></div>
  <div class="eyebrow" style="color:#fff">${esc(t.from)}</div>
  <h1 class="ix-h1">${esc(nm)}</h1>
  <div class="ix-stats">${stats.map(([g, lb, c]) => `<div class="s-${c}"><b class="num" data-to="${cnt[g]}">${cnt[g]}</b><span>${esc(lb)}</span></div>`).join('')}</div>
</div></section>
<section class="band ix-tight"><div class="wrap">${form(o)}</div></section>
<section class="band ix-soft"><div class="wrap">
  <h2 class="reveal">${esc(t.key_h)}</h2>
  <div class="ix-keys">${keys}</div>${etias}
</div></section>
<section class="band" id="list"><div class="wrap">
  <h2 class="reveal">${esc(t.all_h)} <small class="num">${rows.length}</small></h2>
  <div class="ix-tools reveal"><div class="ix-chips" role="group">${[['all', t.all_f], ...stats.map(([g, lb]) => [g, lb])].map(([g, lb], i) => `<button type="button" data-f="${g}"${i ? '' : ' aria-pressed="true"'}>${esc(lb)}</button>`).join('')}</div><input type="search" id="flt" placeholder="${esc(t.filt)}" aria-label="${esc(t.filt)}"></div>
  <div class="ix-list">${list}</div>
  <p class="ix-none" hidden>${esc(t.none)}</p>
  <p class="ix-small">${esc(fill(t.data_n, { d: REVISION }))}</p>
</div></section>
${know(o)}
${sib(o)}
${esim}
<template id="esimT"><p class="ix-esr"><span>eSIM · ${esc(t.rec)}</span><a class="top" href="${holafly(l)}" target="_blank" rel="sponsored noopener">Holafly −5 % →</a>${[...AFF, ['eSIM FOX', fox(l)]].map(([n, u]) => `<a href="${u}" target="_blank" rel="sponsored noopener">${n} →</a>`).join('')}</p>${hmTpl(l, o)}${tqTpl(l, t)}${fbTpl(l)}<p class="ix-esr"><small>${esc(t.aff_n)}</small></p></template>`;
      const dir = path.join(ROOT, l, o.toLowerCase());
      fs.mkdirSync(dir, { recursive: true });
      fs.writeFileSync(path.join(dir, 'index.html'), head({ title: fill(t.ti_or, { c: nm }), desc: fill(t.d_or, { c: nm }), url, alts, noindex, img: im }) + header(o) + `\n<main id="app">${main}</main>\n` + footer(o) + scripts);
      if (noindex) hidden++; else urls.push(url);
    }
  }
  return { urls, hidden, homeAlts: homeAlts() };
};
