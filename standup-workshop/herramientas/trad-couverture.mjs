/* Auditor\u00eda de cobertura (Turno 106): garantiza que TODO literal de los
   33 archivos est\u00e1 en el inventario (traducible y revisable en trad-taller)
   y muestra la cobertura FR por archivo. Exit 1 si alg\u00fan literal queda
   fuera del inventario (no traducible).
   Uso: node herramientas/trad-couverture.mjs */
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { listaUnicos } from './trad/lib-lista.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const RAIZ = path.resolve(__dirname, '..');

const ARCHIVOS = [
  'js/app.js','js/notebook.js','js/store.js','js/nanard.js','js/rutas.js','js/glosario.js',
  'js/ensayo.js','js/escritos.js','js/buddy.js','js/course.js','js/creativity.js','js/jokeweb.js',
  'js/exporter.js','js/progress.js','js/estadisticas.js','js/carrera.js','js/render.js',
  'js/analysis.js','js/idb.js','js/i18n.js',
  'js/data/modulos-a.js','js/data/modulos-b.js','js/data/modulos-c.js','js/data/modulos-d.js',
  'js/data/modulos-e.js','js/data/modulos-f.js','js/data/modulos-g.js','js/data/mechanisms.js',
  'js/data/sesiones.js','js/data/creatividad.js','js/data/biblio.js','js/data/lecciones-ej.js',
  'js/data/fr-guia.js'
];

const normar = s => s.replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim().toLowerCase();

const inv = JSON.parse(fs.readFileSync(path.join(__dirname, 'trad', 'inventario.json'), 'utf8'));
const indice = new Set();
for (const a of Object.keys(inv)) {
  if (!inv[a] || !inv[a].lista) continue;
  for (const lit of inv[a].lista) { if (normar(lit.raw)) indice.add(a + '\u0000' + lit.raw); }
}

let totUniq = 0, hors = 0, totFr = 0, totConDicts = 0;
const filas = [];
for (const a of ARCHIVOS) {
  const nom = a.replace(/^js\//, '').replace(/\//g, '__');
  let chunks = {};
  try { chunks = JSON.parse(fs.readFileSync(path.join(__dirname, 'trad', 'dicts', nom + '.json'), 'utf8')).chunks || {}; } catch (e) {}
  const conDicts = Object.keys(chunks).length > 0;
  const lista = listaUnicos(fs.readFileSync(path.join(RAIZ, a), 'utf8'));
  let frOk = 0, fuera = [];
  for (const lit of lista) {
    if (!normar(lit.raw)) continue;
    if (indice.has(a + '\u0000' + lit.raw)) { if (chunks[lit.raw]) frOk++; }
    else fuera.push(lit.raw);
  }
  totUniq += lista.length;
  hors += fuera.length;
  if (conDicts) { totFr += frOk; totConDicts += lista.length; }
  filas.push([a, lista.length, conDicts ? frOk : null, fuera.length]);
}
filas.sort((x, y) => y[3] - x[3]);
console.log('archivo | unicos | FR ok | fuera del inventario (no traducible)');
filas.forEach(f => console.log(f.join(' | ')));
console.log('TOTAL unicos:', totUniq, '| FR ok:', totFr, '| fuera del inventario:', hors);
console.log('cobertura FR (archivos con dicts):', Math.round(100 * totFr / totConDicts) + '%');
if (hors > 0) {
  console.error('\u00c9XITO fallido: ' + hors + ' literal(es) fuera del inventario \u2014 ejecuta node herramientas/trad-extraer.mjs');
  process.exit(1);
}
