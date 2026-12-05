/* Inventario de literales por archivo para la misión FR (Turno 96).
   Uso: node herramientas/trad-extraer.mjs  → herramientas/trad/inventario.json */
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

const inventario = {};
let totLit = 0, totUniq = 0;
for (const a of ARCHIVOS) {
  const ruta = path.join(RAIZ, a);
  if (!fs.existsSync(ruta)) { inventario[a] = { error: 'no existe' }; continue; }
  const src = fs.readFileSync(ruta, 'utf8');
  const lista = listaUnicos(src);
  totLit += lista.reduce((s, x) => s + x.n, 0);
  totUniq += lista.length;
  inventario[a] = { literales: lista.reduce((s, x) => s + x.n, 0), unicos: lista.length, lista };
}
fs.writeFileSync(path.join(__dirname, 'trad', 'inventario.json'), JSON.stringify(inventario, null, 1));
console.log('Total literales:', totLit, '| únicos:', totUniq);
