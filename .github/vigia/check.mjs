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
    const t = text(await r.text());
    const h = crypto.createHash('sha256').update(t).digest('hex');
    const prev = state[u];
    if (prev && prev.hash !== h) changed.push({ u, before: prev.len, after: t.length });
    state[u] = { hash: h, len: t.length, checked: new Date().toISOString().slice(0, 10) };
  } catch (e) { failed.push(`${u} (${e.name})`); }
}
fs.writeFileSync(STATE, JSON.stringify(state, null, 1) + '\n');

const lines = [];
if (changed.length) lines.push('## Páginas oficiales que han cambiado', '', ...changed.map(c => `- [ ] ${c.u} (texto: ${c.before} → ${c.after} caracteres)`), '', 'Revisar si cambia algún dato de Victyc (tasa, validez, requisito) y actualizar la ficha y la fecha de revisión.');
if (failed.length) lines.push('', '## No se han podido comprobar', '', ...failed.map(f => `- ${f}`));
fs.writeFileSync('.github/vigia/report.md', lines.join('\n') + '\n');
console.log(`${urls.length} fuentes, ${changed.length} cambiadas, ${failed.length} con error`);
fs.appendFileSync(process.env.GITHUB_OUTPUT || '/dev/null', `changed=${changed.length}\n`);
