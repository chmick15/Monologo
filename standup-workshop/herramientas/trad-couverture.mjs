/* Auditoría de cobertura (Turno 106, v2 Turno 107): garantiza que TODO literal
   de los 33 archivos está en el inventario (traducible y revisable en
   trad-taller) y muestra la cobertura FR por archivo contando los dos canales:
   chunks (dicts <ruta>.json) y frlist (maps índice→FR de los archivos de datos).
   Exit 1 si algún literal queda fuera del inventario (no traducible).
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

let totUniq = 0, hors = 0, totFr = 0;
const filas = [];
for (const a of ARCHIVOS) {
  const nom = a.replace(/^js\//, '').replace(/\//g, '__');
  let chunks = {};
  try { chunks = JSON.parse(fs.readFileSync(path.join(__dirname, 'trad', 'dicts', nom + '.json'), 'utf8')).chunks || {}; } catch (e) {}
  let frlist = {};
  try { frlist = JSON.parse(fs.readFileSync(path.join(__dirname, 'trad', 'dicts', nom + '.frlist.json'), 'utf8')); } catch (e) {}
  const lista = listaUnicos(fs.readFileSync(path.join(RAIZ, a), 'utf8'));
  let frOk = 0, fuera = [];
  for (let i = 0; i < lista.length; i++) {
    const raw = lista[i].raw;
    if (!normar(raw)) continue;
    if (!indice.has(a + '\u0000' + raw)) { fuera.push(raw); continue; }
    if (chunks[raw] || (frlist[String(i)] && String(frlist[String(i)]).trim())) frOk++;
  }
  for (const k of Object.keys(frlist)) {
    if (!(Number(k) < lista.length)) console.error('AVISO ' + a + ': frlist[' + k + '] fuera de rango (' + lista.length + ' literales) — regenerar');
  }
  totUniq += lista.length;
  hors += fuera.length;
  totFr += frOk;
  filas.push([a, lista.length, frOk, Math.round(100 * frOk / lista.length) + '%', fuera.length]);
}
filas.sort((x, y) => parseInt(x[3]) - parseInt(y[3]));
console.log('archivo | unicos | FR ok | FR % | fuera del inventario (no traducible)');
filas.forEach(f => console.log(f.join(' | ')));
console.log('TOTAL unicos:', totUniq, '| FR ok:', totFr, '| fuera del inventario:', hors);
console.log('cobertura FR (chunks + frlist):', Math.round(100 * totFr / totUniq) + '%');
if (hors > 0) {
  console.error('\u00c9XITO fallido: ' + hors + ' literal(es) fuera del inventario \u2014 ejecuta node herramientas/trad-extraer.mjs');
  process.exit(1);
}
