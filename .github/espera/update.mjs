// Actualiza src/espera.json con la tabla oficial «Global Visa Wait Times» del Departamento de Estado.
// Columnas de la tabla: ciudad | B1/B2 media | B1/B2 próxima cita | F/M/J | H,L,O,P,Q | C,D.
// Guardamos: [ciudad en inglés, país, nombre en español, B1/B2 media, B1/B2 próxima, F/M/J].
import fs from 'node:fs';
const URL = 'https://travel.state.gov/content/travel/en/us-visas/visa-information-resources/global-visa-wait-times.html';
const FILE = 'src/espera.json';
const out = v => fs.appendFileSync(process.env.GITHUB_OUTPUT || '/dev/null', v + '\n');
const MON = { JAN: 1, FEB: 2, MAR: 3, APR: 4, MAY: 5, JUN: 6, JUL: 7, AUG: 8, SEP: 9, OCT: 10, NOV: 11, DEC: 12 };

const res = await fetch(URL, { headers: { 'User-Agent': 'Mozilla/5.0 (compatible; victyc-espera/1.0)' } });
if (!res.ok) throw new Error('HTTP ' + res.status);
const html = await res.text();

const txt = s => s.replace(/<[^>]+>/g, ' ').replace(/&nbsp;/g, ' ').replace(/&lt;/g, '<').replace(/&amp;/g, '&').replace(/\s+/g, ' ').trim();
const val = s => { const t = txt(s); const m = t.match(/<\s*0?\.5|\d+(\.\d+)?/); return !m ? 'NA' : m[0].startsWith('<') ? '<0.5' : m[0]; };
const key = s => txt(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z ]/g, '').trim();

const rows = {};
for (const tr of html.match(/<tr[\s\S]*?<\/tr>/gi) || []) {
  const td = tr.match(/<t[dh][^>]*>[\s\S]*?<\/t[dh]>/gi) || [];
  if (td.length < 4) continue;
  rows[key(td[0])] = td.slice(1).map(val);
}
const lu = html.match(/Last updated:?\s*(\d{1,2})-([A-Z]{3})[A-Z]*-(\d{4})/i);

const data = JSON.parse(fs.readFileSync(FILE, 'utf8'));
let found = 0, changed = 0;
for (const r of data.rows) {
  const v = rows[key(r[0])];
  if (!v) { console.log('No encontrado:', r[0]); continue; }
  found++;
  const nv = [v[0], v[1], v[2]];
  if (nv.join() !== r.slice(3).join()) { console.log(r[0], r.slice(3).join(' '), '->', nv.join(' ')); changed++; }
  r.splice(3, 3, ...nv);
}
console.log(`${Object.keys(rows).length} filas en la tabla, ${found}/${data.rows.length} consulados encontrados, ${changed} cambios`);
if (found < data.rows.length * 0.8) throw new Error('La tabla ha cambiado de formato: revisar update.mjs');
if (lu) data.rev = `${lu[3]}-${String(MON[lu[2].toUpperCase()]).padStart(2, '0')}-${lu[1].padStart(2, '0')}`;
data.read = new Date().toISOString().slice(0, 10);
const body = '{' + `"rev":"${data.rev}","read":"${data.read}","rows":[\n` + data.rows.map(r => JSON.stringify(r)).join(',\n') + '\n]}\n';
fs.writeFileSync(FILE, body);
out('changed=' + (changed || (lu ? 1 : 0)));
