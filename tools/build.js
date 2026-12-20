// Genera la web estática de Victyc a partir de src/.
// Uso: NODE_PATH=<carpeta con playwright> node tools/build.js [base] [origen]
//   base:   ruta donde se sirve la web (por defecto /victyc/; con dominio propio, /)
//   origen: dominio para URLs canónicas y sitemap
const fs = require('fs');
const path = require('path');
const { chromium } = require('playwright');

const ROOT = path.join(__dirname, '..');
const SRC = path.join(ROOT, 'src');
const BASE = process.argv[2] || '/victyc/';
const ORIGIN = process.argv[3] || 'https://maneldiazsalomo-sys.github.io';

const read = f => fs.readFileSync(path.join(SRC, f), 'utf8');
const attr = s => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

function writeAssets() {
  const dir = path.join(ROOT, 'assets');
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, 'style.css'), read('style.css'));
  const app = `window.VICTYC_DATA=${read('data.json').trim()};\n{\n${read('logic.js')}\n${read('views.js')}\n}\n`;
  fs.writeFileSync(path.join(dir, 'app.js'), app);
  return path.join(dir, 'app.js');
}

function page(tpl, { title, desc, url, main }) {
  return tpl
    .replaceAll('{{TITLE}}', attr(title))
    .replaceAll('{{DESC}}', attr(desc))
    .replaceAll('{{URL}}', url)
    .replaceAll('{{ORIGIN}}', ORIGIN)
    .replaceAll('{{BASE}}', BASE)
    .replace('{{MAIN}}', () => main);
}

(async () => {
  const appFile = writeAssets();
  const crypto = require('crypto');
  const ver = f => crypto.createHash('sha1').update(fs.readFileSync(path.join(ROOT, 'assets', f))).digest('hex').slice(0, 8);
  const tpl = read('page.html').replace('assets/style.css', 'assets/style.css?v=' + ver('style.css')).replace('assets/app.js', 'assets/app.js?v=' + ver('app.js'));

  // Página auxiliar que carga la app sin pintarla, para generar cada vista.
  const shell = tpl.replace('{{MAIN}}', '')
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
    const V = window.__V, out = ['inicio', 'destinos', 'guias', 'herramientas', 'calculadora-schengen', 'comparar', 'metodo', 'legal', 'afiliados'];
    for (const o of V.ORIG) out.push('destinos-' + o.toLowerCase());
    for (const g of V.GUIDES) out.push('guia-' + g.id);
    for (const o of V.ORIG) for (const d of V.DESTS) if (o !== d) out.push(`ruta-${o.toLowerCase()}-${d.toLowerCase()}`);
    return out;
  });

  const urls = [];
  for (let i = 0; i < hashes.length; i += 200) {
    const batch = await p.evaluate(hs => hs.map(h => {
      const [title, desc] = window.__V.meta(h);
      return { h, path: window.__V.H2P(h), title, desc, main: window.__V.viewFor(h) };
    }), hashes.slice(i, i + 200));
    for (const r of batch) {
      const rel = r.path.slice(BASE.length);
      const dir = path.join(ROOT, rel);
      fs.mkdirSync(dir, { recursive: true });
      const url = ORIGIN + r.path;
      fs.writeFileSync(path.join(dir, 'index.html'), page(tpl, { ...r, url }));
      if (r.h === 'inicio') fs.writeFileSync(path.join(ROOT, '404.html'), page(tpl, { ...r, url }));
      urls.push(url);
    }
  }
  await browser.close();
  fs.unlinkSync(tmp);

  const today = new Date();
  const lastmod = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}`;
  fs.writeFileSync(path.join(ROOT, 'sitemap.xml'),
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
    urls.map(u => `<url><loc>${u}</loc><lastmod>${lastmod}</lastmod></url>`).join('\n') + '\n</urlset>\n');
  fs.writeFileSync(path.join(ROOT, 'robots.txt'), `User-agent: *\nAllow: /\nDisallow: ${BASE}p/\nSitemap: ${ORIGIN}${BASE}sitemap.xml\n`);

  if (errors.length) { console.error('Errores en la app:', errors); process.exit(1); }
  console.log(`${urls.length} páginas generadas`);
})();
