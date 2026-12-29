// Genera la web estática de Victyc a partir de src/.
// Uso: NODE_PATH=<carpeta con playwright> node tools/build.js [base] [origen]
//   base:   ruta donde se sirve la web (por defecto /victyc/; con dominio propio, /)
//   origen: dominio para URLs canónicas y sitemap
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const { chromium } = require('playwright');

const ROOT = path.join(__dirname, '..');
const SRC = path.join(ROOT, 'src');
// La web vive en https://victyc.com desde el 21/12/2026. Los argumentos antiguos (/victyc/ y github.io) se ignoran.
const OLD = a => !a || a === '/victyc/' || /github\.io/.test(a);
const BASE = OLD(process.argv[2]) ? '/' : process.argv[2];
const ORIGIN = OLD(process.argv[3]) ? 'https://victyc.com' : process.argv[3];

const read = f => fs.readFileSync(path.join(SRC, f), 'utf8');
const attr = s => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

// Quita los cuerpos «b:`…`» de guías y artículos. Recorre la plantilla respetando los ${…} anidados.
function noBodies(code) {
  const end = i => {  // i apunta justo después de la comilla invertida inicial
    for (; i < code.length; i++) {
      if (code[i] === '\\') i++;
      else if (code[i] === '`') return i + 1;
      else if (code[i] === '$' && code[i + 1] === '{') {
        let depth = 1;
        for (i += 2; depth; i++) {
          const c = code[i];
          if (c === '`') i = end(i + 1) - 1;
          else if (c === "'" || c === '"') { for (i++; code[i] !== c; i++) if (code[i] === '\\') i++; }
          else if (c === '{') depth++;
          else if (c === '}') depth--;
        }
        i--;
      }
    }
    throw new Error('Plantilla sin cerrar al quitar los cuerpos');
  };
  let out = '', last = 0;
  for (const m of code.matchAll(/^ {2}b:`/gm)) {
    if (m.index < last) continue;
    out += code.slice(last, m.index) + "  b:''";
    last = end(m.index + m[0].length);
  }
  return out + code.slice(last);
}

function writeAssets() {
  const dir = path.join(ROOT, 'assets');
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, 'style.css'), read('style.css'));
  fs.writeFileSync(path.join(dir, 'consent.js'), read('consent.js'));
  const data = k => `window.VICTYC_${k[0]}=${read(k[1]).trim()};\n`;
  const code = `{\n${read('logic.js')}\n${read('blog.js')}\n${read('becas.js')}\n${read('cambios.js')}\n${read('views.js')}\n${read('fun.js')}\n}\n`;
  const D = ['DATA', 'data.json'], V = ['VIAJE', 'viaje.json'], L = ['LARGAS', 'largas.json'], B = ['BECAS', 'becas.json'], E = ['ESTUDIAR', 'estudiar.json'], W = ['ESPERA', 'espera.json'];
  const app = [D, V, L, B, E, W].map(data).join('') + code;
  fs.writeFileSync(path.join(dir, 'app.js'), app);
  // Paquetes ligeros: el mismo código sin los datos que la página no usa (becas y estudios; visados de larga estancia).
  // El build decide qué paquete lleva cada página comparando lo que pinta cada uno con el completo.
  // Sin largas.json, el menú y el pie siguen necesitando la lista de países de «Vivir fuera».
  const menuLv = `window.VICTYC_LARGAS_C=${JSON.stringify(Object.keys(JSON.parse(read('largas.json'))))};\n`;
  fs.writeFileSync(path.join(dir, 'app-b.js'), [D, V, L, W].map(data).join('') + code);
  fs.writeFileSync(path.join(dir, 'app-c.js'), [D, V, W].map(data).join('') + menuLv + code);
  // El más ligero, para las fichas: además, sin el texto de las guías y los artículos (solo hacen falta títulos y resúmenes).
  fs.writeFileSync(path.join(dir, 'app-d.js'), [D, V, W].map(data).join('') + menuLv + noBodies(code));
  return path.join(dir, 'app.js');
}

const REV = (read('logic.js').match(/const REV='(\d\d)\/(\d\d)\/(\d{4})'/) || []).slice(1);
const REV_ISO = REV.length ? `${REV[2]}-${REV[1]}-${REV[0]}` : null;
const strip = s => String(s).replace(/<[^>]+>/g, '').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').trim();
const ld = o => `<script type="application/ld+json">${JSON.stringify(o).replace(/</g, '\\u003c')}</script>`;

// Datos estructurados: migas en todas las páginas con migas, Organization y WebSite en el inicio, Article en las guías.
function jsonld(h, title, url, main, date, pub, desc) {
  const out = [];
  const org = { '@type': 'Organization', name: 'Victyc', url: ORIGIN + BASE, logo: ORIGIN + BASE + 'img/favicon-192.png', email: 'hola.victyc@outlook.com', sameAs: ['https://www.instagram.com/somosvictyc/', 'https://www.youtube.com/@victyc', 'https://www.facebook.com/profile.php?id=61598015216040'] };
  if (h === 'inicio') {
    out.push({ '@context': 'https://schema.org', ...org });
    out.push({ '@context': 'https://schema.org', '@type': 'WebSite', name: 'Victyc', url: ORIGIN + BASE, inLanguage: 'es' });
  }
  if (h === 'metodo') out.push({ '@context': 'https://schema.org', '@type': 'AboutPage', name: strip(title.replace(/ \| Victyc$/, '')), url, inLanguage: 'es', about: org, publisher: org });
  // Fichas, directorios y páginas «Vivir fuera» con dato verificado: la fecha de revisión oficial va también en los datos
  // estructurados, para que Google y los buscadores con IA vean de cuándo es el dato (frescura).
  const rv = !h.startsWith('guia-') && !h.startsWith('blog-') && main.match(/class="badge ok"[^>]*>(?:(?!<\/p>)[\s\S])*? el (\d{1,2})\/(\d{1,2})\/(\d{4})/);
  if (rv) {
    const iso = `${rv[3]}-${rv[2].padStart(2, '0')}-${rv[1].padStart(2, '0')}`;
    out.push({ '@context': 'https://schema.org', '@type': 'WebPage', name: strip(title.replace(/ \| Victyc$/, '')), ...(desc ? { description: strip(desc) } : {}), url, inLanguage: 'es', dateModified: iso, lastReviewed: iso, isPartOf: { '@type': 'WebSite', name: 'Victyc', url: ORIGIN + BASE }, publisher: org });
  }
  const cr = main.match(/<div class="crumbs">([\s\S]*?)<\/div>/);
  if (cr) {
    const items = [...cr[1].matchAll(/<a href="([^"]+)">([\s\S]*?)<\/a>|<span>([\s\S]*?)<\/span>/g)].map(m => m[1] ? { name: strip(m[2]), item: ORIGIN + m[1] } : { name: strip(m[3]), item: url });
    const h1 = main.match(/<h1[^>]*>([\s\S]*?)<\/h1>/);
    if (items.length && items[items.length - 1].item !== url && h1) items.push({ name: strip(h1[1]), item: url });
    if (items.length > 1) out.push({ '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: items.map((x, i) => ({ '@type': 'ListItem', position: i + 1, name: x.name, item: x.item })) });
  }
  // Portadas de sección sin migas visibles: se declaran igualmente en los datos estructurados.
  const SEC = { becas: 'Becas', estudiar: 'Visado de estudiante', visados: 'Vivir fuera', 'working-holiday': 'Working Holiday' };
  if (!cr && SEC[h]) out.push({ '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Inicio', item: ORIGIN + BASE }, { '@type': 'ListItem', position: 2, name: SEC[h], item: url }] });
  if (h.startsWith('guia-') || (h.startsWith('blog-') && !h.startsWith('blog-tema-'))) {
    const im = main.match(/<section class="phead"><img src="([^"]+)"/);
    out.push({ '@context': 'https://schema.org', '@type': 'Article', headline: title.replace(/ \| Victyc$/, ''), ...(desc ? { description: strip(desc) } : {}), inLanguage: 'es', mainEntityOfPage: url, ...(im ? { image: ORIGIN + im[1] } : {}), ...((date || REV_ISO) ? { datePublished: h.startsWith('blog-') ? (pub || date || REV_ISO) : REV_ISO, dateModified: date || REV_ISO } : {}), author: org, publisher: org });
  }
  return out.map(ld).join('\n');
}

// Fichas sin verificar o fuera de la lista IDX (src/logic.js): visibles para el usuario, pero fuera del índice de Google y del sitemap.
const indexable = (h, main, out) => !/^(ruta|viajar-a)-/.test(h) || (!out && main.includes('class="badge ok"'));

// Fecha del último cambio real del texto de cada página, para el lastmod del sitemap. Se guarda una huella del contenido
// principal, sin la barra lateral ni los enlaces a otras páginas; si la huella no cambia, la fecha tampoco.
function lastChange(file) {
  const old = fs.existsSync(file) ? JSON.parse(fs.readFileSync(file, 'utf8')) : {}, now = {};
  const today = new Date().toLocaleDateString('sv-SE', { timeZone: 'Europe/Madrid' });
  const fn = (url, main) => {
    const text = main.replace(/<aside class="side">[\s\S]*?<\/aside>/g, ' ').replace(/<div class="bpass"[\s\S]*?<\/section>/, ' ').replace(/<p class="eyebrow">Sigue explorando[\s\S]*$/, ' ').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ');
    const h = crypto.createHash('md5').update(text).digest('hex').slice(0, 10);
    now[url] = old[url] && old[url][0] === h ? old[url] : [h, today];
    return now[url][1];
  };
  fn.save = () => fs.writeFileSync(file, '{\n' + Object.keys(now).sort().map(k => `${JSON.stringify(k)}:${JSON.stringify(now[k])}`).join(',\n') + '\n}\n');
  return fn;
}

function page(tpl, { h, title, desc, url, main, noindex, date, pub, pre }) {
  return tpl
    .replace('{{PRE}}', pre ? ` data-pre="${pre}"` : '')
    .replace('{{ROBOTS}}', noindex ? '\n<meta name="robots" content="noindex, follow">' : '')
    .replace('{{JSONLD}}', () => jsonld(h, title, url, main, date, pub, desc))
    .replaceAll('{{TITLE}}', attr(title))
    .replaceAll('{{DESC}}', attr(desc))
    .replaceAll('{{URL}}', url)
    .replaceAll('{{ORIGIN}}', ORIGIN)
    .replaceAll('{{BASE}}', BASE)
    .replace('{{MAIN}}', () => main.replace(/(<section class="phead[^>]*>\s*)<img /, '$1<img fetchpriority="high" '));  // la foto de cabecera es lo primero que se pinta
}

(async () => {
  const appFile = writeAssets();
  const ver = f => crypto.createHash('sha1').update(fs.readFileSync(path.join(ROOT, 'assets', f))).digest('hex').slice(0, 8);
  const tpl = read('page.html').replace('assets/style.css', 'assets/style.css?v=' + ver('style.css')).replace('assets/app.js', 'assets/app.js?v=' + ver('app.js')).replace('assets/consent.js', 'assets/consent.js?v=' + ver('consent.js'));

  // Página auxiliar que carga la app sin pintarla, para generar cada vista.
  const shell = tpl.replace('{{MAIN}}', '').replace('{{PRE}}', '')
    .replace(/<script>window\.VICTYC_BASE[^<]*<\/script>/, `<script>window.VICTYC_BASE=${JSON.stringify(BASE)};window.VICTYC_BUILD=true</script>`)
    .replace(/<script src="[^"]*app\.js[^"]*" defer><\/script>/, `<script src="file://${appFile}"></script>`);
  const tmp = path.join(ROOT, '.build.html');
  fs.writeFileSync(tmp, shell);

  const browser = await chromium.launch({ executablePath: process.env.CHROME || undefined });
  const p = await browser.newPage();
  const errors = [];
  p.on('pageerror', e => errors.push(e.message));
  await p.goto('file://' + tmp);
  await p.waitForFunction(() => window.__V);

  const hashes = await p.evaluate(() => {
    const V = window.__V, out = ['inicio', 'destinos', 'novedades', 'guias', 'herramientas', 'calculadora-schengen', 'comparar', 'espera-visa-americana', 'varios-paises', 'web-oficial', 'widget', 'metodo', 'legal', 'afiliados', 'esim'];
    for (const o of V.ORIG) out.push('destinos-' + o.toLowerCase());
    for (const g of V.GUIDES) out.push('guia-' + g.id);
    out.push('working-holiday'); out.push(...V.WH); out.push('visados'); for (const c of V.LV_C) out.push('visados-' + c.toLowerCase());
    out.push(...V.BECAS);
    out.push('blog');
    for (const c of Object.keys(V.BCATS)) out.push('blog-tema-' + c);
    for (const b of V.POSTS) out.push('blog-' + b.id);
    for (const d of V.HUB) out.push('viajar-a-' + d.toLowerCase());
    for (const o of V.ORIG) for (const d of V.DESTS) if (o !== d) out.push(`ruta-${o.toLowerCase()}-${d.toLowerCase()}`);
    return out;
  });

  // Qué paquete necesita cada página: el más ligero que pinta exactamente lo mismo que el completo.
  const pack = {};
  {
    const full = {};
    for (let i = 0; i < hashes.length; i += 300) Object.assign(full, await p.evaluate(hs => Object.fromEntries(hs.map(h => [h, window.__V.viewFor(h)])), hashes.slice(i, i + 300)));
    for (const v of ['app-d.js', 'app-c.js', 'app-b.js']) {
      const tmpv = path.join(ROOT, '.build-v.html');
      fs.writeFileSync(tmpv, fs.readFileSync(tmp, 'utf8').replace(`file://${appFile}`, 'file://' + path.join(ROOT, 'assets', v)));
      const pv = await browser.newPage();
      pv.on('pageerror', () => {});
      await pv.goto('file://' + tmpv);
      const ok = await pv.waitForFunction(() => window.__V, null, { timeout: 15000 }).then(() => true, () => false);
      if (ok) for (let i = 0; i < hashes.length; i += 300) {
        const out = await pv.evaluate(hs => Object.fromEntries(hs.map(h => { try { return [h, window.__V.viewFor(h)]; } catch (e) { return [h, null]; } })), hashes.slice(i, i + 300));
        for (const h in out) if (!pack[h] && h !== 'inicio' && out[h] === full[h]) pack[h] = v;
      }
      await pv.close();
      fs.unlinkSync(tmpv);
    }
    const n = Object.values(pack).reduce((a, v) => (a[v] = (a[v] || 0) + 1, a), {});
    console.log('Paquetes ligeros:', JSON.stringify(n), 'de', hashes.length, 'páginas');
  }

  // Cabecera y pie: enlaces reales en el HTML (antes eran «#ancla» y solo funcionaban con JavaScript).
  const chrome = [...new Set([...tpl.matchAll(/href="#([a-z0-9-]+)"/g)].map(m => m[1]))];
  const real = await p.evaluate(hs => Object.fromEntries(hs.map(h => [h, window.__V.H2P(h)])), chrome);
  // Las listas del pie las pinta el navegador: aquí van ya escritas para que los buscadores sigan esos enlaces desde cualquier página.
  const lists = await p.evaluate(ids => Object.fromEntries(ids.map(id => [id, document.getElementById(id).innerHTML.replace(/href="#([a-z0-9-]+)"/g, (_, h) => `href="${window.__V.H2P(h)}"`)])), ['fOrig', 'fOrig2', 'fLv', 'fGuides']);
  const tplOut = tpl.replace(/href="#([a-z0-9-]+)"/g, (_, h) => `href="${real[h]}"`)
    .replace(/(<div id="(fOrig2?|fLv|fGuides)"[^>]*>)<\/div>/g, (_, tag, id) => tag + lists[id] + '</div>');

  const urls = [], modOf = {}, info = {};
  const changed = lastChange(path.join(ROOT, 'tools', 'lastmod.json'));
  let hidden = 0;
  for (let i = 0; i < hashes.length; i += 200) {
    const batch = await p.evaluate(hs => hs.map(h => {
      const [title, desc] = window.__V.meta(h);
      const main = window.__V.viewFor(h);
      return { h, path: window.__V.H2P(h), title, desc, main, pre: window.__V.huella(main), out: window.__V.nofo(h), date: window.__V.dateOf(h), pub: window.__V.pubOf(h) };
    }), hashes.slice(i, i + 200));
    for (const r of batch) {
      const rel = r.path.slice(BASE.length);
      const dir = path.join(ROOT, rel);
      fs.mkdirSync(dir, { recursive: true });
      const url = ORIGIN + r.path;
      const noindex = !indexable(r.h, r.main, r.out);
      const html = page(tplOut, { ...r, url, noindex });
      fs.writeFileSync(path.join(dir, 'index.html'), pack[r.h] ? html.replace(/assets\/app\.js\?v=[0-9a-f]+/, `assets/${pack[r.h]}?v=${ver(pack[r.h])}`) : html);
      if (r.h === 'inicio') fs.writeFileSync(path.join(ROOT, '404.html'), page(tplOut, { ...r, url, noindex: true }).replace('<head>', '<head>\n<script>if(location.pathname.indexOf("/victyc/")===0)location.replace(location.pathname.slice(7)+location.search+location.hash)</script>'));
      if (noindex) hidden++; else (urls.push(url), modOf[url] = changed(r.path, r.main), info[r.h] = { url, t: r.title.replace(/ \| Victyc$/, ''), d: r.desc }, r.date && (modOf[url] = r.date));
    }
  }
  // Widget para otras webs (/widget/): página ligera e independiente que se puede incrustar con un iframe.
  {
    const w = await p.evaluate(() => window.__V.widget());
    w.u = ORIGIN;
    const dir = path.join(ROOT, 'widget');
    fs.mkdirSync(dir, { recursive: true });
    const js = `window.VICTYC_W=${JSON.stringify(w)};\n`;
    fs.writeFileSync(path.join(dir, 'data.js'), js);
    const v = crypto.createHash('sha1').update(js).digest('hex').slice(0, 8);
    fs.writeFileSync(path.join(dir, 'index.html'), fs.readFileSync(path.join(__dirname, 'widget.html'), 'utf8').replaceAll('{{ORIGIN}}', ORIGIN).replace('{{VER}}', v));
  }
  await browser.close();
  // hreflang por país (es-MX, es-AR…): las páginas que existen una vez por nacionalidad se enlazan entre sí,
  // para que Google enseñe a cada país la suya. Solo entre páginas indexables; la genérica va como x-default.
  {
    const have = new Set(urls), groups = {};
    const put = (k, cc, u, xd) => { (groups[k] = groups[k] || { m: [], xd }).m.push([cc, u]); };
    for (const u of urls) {
      const q = u.slice(ORIGIN.length + BASE.length); let m;
      if (m = q.match(/^ruta\/([a-z]{2})-([a-z]{2})\/$/)) put('r' + m[2], m[1], u, `${ORIGIN}${BASE}viajar-a-${m[2]}/`);
      else if (m = q.match(/^destinos\/([a-z]{2})\/$/)) put('d', m[1], u, `${ORIGIN}${BASE}destinos/`);
      else if (m = q.match(/^becas\/para\/([a-z]{2})\/$/)) put('b', m[1], u, `${ORIGIN}${BASE}becas/`);
      else if (m = q.match(/^working-holiday\/([a-z]{2})-([a-z]{2})\/$/)) put('w' + m[2], m[1], u, `${ORIGIN}${BASE}working-holiday/`);
    }
    let n = 0;
    for (const g of Object.values(groups)) {
      if (g.m.length < 2) continue;
      const xd = have.has(g.xd) && !g.xd.endsWith('/destinos/') && !g.xd.endsWith('/becas/') && !g.xd.endsWith('/working-holiday/') ? g.xd : null;
      const alts = [...g.m.map(([cc, u]) => `<link rel="alternate" hreflang="es-${cc.toUpperCase()}" href="${u}">`), ...(xd ? [`<link rel="alternate" hreflang="es" href="${xd}">`, `<link rel="alternate" hreflang="x-default" href="${xd}">`] : [])].join('\n');
      for (const u of [...g.m.map(x => x[1]), ...(xd ? [xd] : [])]) {
        const f = path.join(ROOT, u.slice(ORIGIN.length + BASE.length), 'index.html');
        fs.writeFileSync(f, fs.readFileSync(f, 'utf8').replace(/(<link rel="canonical"[^>]*>)/, `$1\n${alts}`)); n++;
      }
    }
    console.log(`hreflang por país en ${n} páginas`);
  }
  // Web europea: portadas por idioma y fichas por pasaporte (tools/build-intl.js)
  const intl = require('./build-intl.js')({ ROOT, ORIGIN, BASE });
  urls.push(...intl.urls);
  // La portada en español enlaza sus versiones en otros idiomas (hreflang)
  {
    const f = path.join(ROOT, 'index.html');
    const alts = intl.homeAlts.map(([h, u]) => `<link rel="alternate" hreflang="${h}" href="${ORIGIN}${u}">`).join('\n');
    fs.writeFileSync(f, fs.readFileSync(f, 'utf8').replace(/(<link rel="canonical"[^>]*>)/, `$1\n${alts}`));
  }
  const tmp2 = tmp.replace('.build.html', '.build2.html'); fs.renameSync(tmp, tmp2);

  // lastmod: día en que cambió de verdad el texto de la página (lastChange). Artículos y guías llevan su propia fecha; las páginas de otros idiomas, la de la última revisión de datos.
  const today = new Date();
  const lastmod = REV_ISO || `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}`;
  changed.save();
  fs.writeFileSync(path.join(ROOT, 'sitemap.xml'),
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
    urls.map(u => `<url><loc>${u}</loc><lastmod>${modOf[u] || lastmod}</lastmod></url>`).join('\n') + '\n</urlset>\n');
  // Avisos: canal RSS con las guías (novedades y cambios de normativa).
  const guides = await (async () => { const b = await chromium.launch({ executablePath: process.env.CHROME || undefined }); const pg = await b.newPage(); await pg.goto('file://' + tmp2); await pg.waitForFunction(() => window.__V); const g = await pg.evaluate(() => [...window.__V.POSTS.map(x => ({ id: x.id, t: x.t, d: x.d, f: x.f || null, path: window.__V.H2P('blog-' + x.id) })), ...window.__V.GUIDES.map(x => ({ id: x.id, t: x.t, d: x.d, f: x.f || null, path: window.__V.H2P('guia-' + x.id) }))]); await b.close(); return g; })();
  const xml = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const rfc = iso => new Date(iso + 'T09:00:00Z').toUTCString();
  fs.writeFileSync(path.join(ROOT, 'feed.xml'),
    `<?xml version="1.0" encoding="UTF-8"?>\n<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom"><channel>\n<title>Victyc: novedades sobre visados y requisitos de entrada</title>\n<link>${ORIGIN}${BASE}</link>\n<atom:link href="${ORIGIN}${BASE}feed.xml" rel="self" type="application/rss+xml"/>\n<description>Cambios de normativa, tasas oficiales y guías para viajeros hispanohablantes.</description>\n<language>es</language>\n` +
    guides.map(g => `<item><title>${xml(g.t)}</title><link>${ORIGIN}${g.path}</link><guid>${ORIGIN}${g.path}</guid><description>${xml(g.d)}</description>${(g.f || REV_ISO) ? `<pubDate>${rfc(g.f || REV_ISO)}</pubDate>` : ''}</item>`).join('\n') + '\n</channel></rss>\n');
  fs.unlinkSync(tmp2);

  fs.writeFileSync(path.join(ROOT, 'robots.txt'), `User-agent: *\nAllow: /\nDisallow: ${BASE}p/\nSitemap: ${ORIGIN}${BASE}sitemap.xml\n`);
  // llms.txt: índice en Markdown para asistentes de IA (ChatGPT, Claude, Perplexity…). Google no lo usa; cuesta poco y
  // se rehace solo en cada build con las páginas indexables. Solo lo esencial: secciones, guías, blog y requisitos por destino.
  {
    const line = x => `- [${x.t}](${x.url})${x.d ? ': ' + strip(x.d) : ''}`;
    const pick = re => Object.keys(info).filter(h => re.test(h)).map(h => line(info[h]));
    const sec = (t, a) => a.length ? `\n## ${t}\n\n${a.join('\n')}\n` : '';
    fs.writeFileSync(path.join(ROOT, 'llms.txt'),
      `# Victyc\n\n> Requisitos de entrada, visados y autorizaciones de viaje para viajeros de países hispanohablantes, con precios y plazos comprobados en las webs oficiales de cada gobierno. Cada ficha indica si el dato está verificado en fuente oficial, la fecha de revisión y el enlace a la fuente. Victyc es informativa: no tramita visados ni pide documentos.\n\nMétodo y fuentes: ${ORIGIN}${BASE}metodo/ · Cambios de normativa: ${ORIGIN}${BASE}novedades/ · Mapa del sitio: ${ORIGIN}${BASE}sitemap.xml\n` +
      sec('Guías', pick(/^guia-/)) +
      sec('Requisitos para viajar a cada destino, por nacionalidad', pick(/^viajar-a-/)) +
      sec('Países sin visado para cada pasaporte', pick(/^destinos-/)) +
      sec('Herramientas', pick(/^(calculadora-schengen|comparar|esim)$/)) +
      sec('Vivir, estudiar y trabajar fuera', pick(/^(visados|working-holiday|estudiar|becas)$/)) +
      sec('Blog', pick(/^blog-(?!tema-)/)) +
      `\n## Optional\n\n- Fichas por pareja de países (origen-destino): ${ORIGIN}${BASE}ruta/mx-es/ y similares; la lista completa está en el sitemap.\n`);
  }
  if (ORIGIN === 'https://victyc.com') fs.writeFileSync(path.join(ROOT, 'CNAME'), 'victyc.com\n');

  if (errors.length) { console.error('Errores en la app:', errors); process.exit(1); }
  console.log(`${urls.length} páginas indexables en el sitemap, ${hidden} con noindex`);
})();
