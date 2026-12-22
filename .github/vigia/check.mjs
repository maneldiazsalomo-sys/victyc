// Vigía de fuentes oficiales: descarga cada página oficial citada en src/logic.js,
// compara su texto con la última revisión y abre un aviso (issue) si ha cambiado.
// Sin dependencias. Uso: node .github/vigia/check.mjs
import fs from 'node:fs';
import crypto from 'node:crypto';

const STATE = '.github/vigia/state.json';
const src = fs.readFileSync('src/logic.js', 'utf8');
const urls = [...new Set([...src.matchAll(/https:\/\/[^'"`\s<>)]+/g)].map(m => m[0]))]
  .filter(u => !/github\.com|unsplash/.test(u)).sort();
const state = fs.existsSync(STATE) ? JSON.parse(fs.readFileSync(STATE, 'utf8')) : {};

// Versión de la limpieza: al cambiarla, la primera pasada solo guarda la huella nueva, sin avisar.
const V = 2;
// Partes de cada web que cambian solas (contadores de visitas, «vigentes a fecha de hoy»).
const only = (h, from, to) => { const i = h.indexOf(from); if (i < 0) return h; const j = h.indexOf(to, i); return h.slice(i, j < 0 ? undefined : j); };
const pre = (u, h) => /federalregister\.gov/.test(u) ? only(h, 'id="fulltext_content_area"', 'id="footer"') : h;
const post = (u, t) => /exteriores\.gob\.es/.test(u) ? t.replace(/Recomendaciones vigentes a \d{1,2} de [a-záéíóú]+ de \d{4}/gi, ' ') : t;

const text = html => html
  .replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>|<noscript[\s\S]*?<\/noscript>/gi, ' ')
  .replace(/<[^>]+>/g, ' ').replace(/&[a-z#0-9]+;/gi, ' ')
  .replace(/\b\d{1,2}:\d{2}(:\d{2})?\b/g, ' ')          // horas
  .replace(/\s+/g, ' ').trim();

const changed = [], failed = [];
for (const u of urls) {
  try {
    const r = await fetch(u, { headers: { 'user-agent': 'Mozilla/5.0 (compatible; VictycVigia/1.0)' }, redirect: 'follow', signal: AbortSignal.timeout(30000) });
    if (!r.ok) { failed.push(`${u} (HTTP ${r.status})`); continue; }
    const t = post(u, text(pre(u, await r.text()))).replace(/\s+/g, ' ').trim();
    const h = crypto.createHash('sha256').update(t).digest('hex');
    const prev = state[u];
    if (prev && (prev.v || 1) === V && prev.hash !== h) changed.push({ u, before: prev.len, after: t.length });
    state[u] = { v: V, hash: h, len: t.length, checked: new Date().toISOString().slice(0, 10) };
  } catch (e) { failed.push(`${u} (${e.name})`); }
}
fs.writeFileSync(STATE, JSON.stringify(state, null, 1) + '\n');

const lines = [];
if (changed.length) lines.push('## Páginas oficiales que han cambiado', '', ...changed.map(c => `- [ ] ${c.u} (texto: ${c.before} → ${c.after} caracteres)`), '', 'Revisar si cambia algún dato de Victyc (tasa, validez, requisito) y actualizar la ficha y la fecha de revisión.');
if (failed.length) lines.push('', '## No se han podido comprobar', '', ...failed.map(f => `- ${f}`));
fs.writeFileSync('.github/vigia/report.md', lines.join('\n') + '\n');
console.log(`${urls.length} fuentes, ${changed.length} cambiadas, ${failed.length} con error`);
fs.appendFileSync(process.env.GITHUB_OUTPUT || '/dev/null', `changed=${changed.length}\n`);
