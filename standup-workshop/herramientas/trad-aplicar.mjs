/* ============================================================
   Aplicación de las sesiones de trad-taller.html a los dicts FR.

   Uso:
     node herramientas/trad-aplicar.mjs <sesion-trad.json>            aplica y avisa
     node herramientas/trad-aplicar.mjs <sesion-trad.json> --generar  aplica y regenera js/fr

   Formato de <sesion-trad.json> (export de herramientas/trad-taller.html):
     { "herramienta": "trad-taller", "version": 1,
       "propuestas": [ { "archivo": "js/notebook.js", "es": "<raw literal>",
                         "fr": "<traducción>" }, … ] }

   Garantías:
     - <archivo> debe ser uno de los 30 ARCHIVOS de generar-fr.mjs.
     - <es> debe aparecer en el fuente ES de ese archivo (si aparece n>1
       veces se avisa: generar-fr.mjs sustituirá todas).
     - <fr> no vacío y distinto de <es>; sobrescribe la clave del dict si
       ya existía (copia .bak-trad antes).
     - Nunca se toca nada fuera de herramientas/trad/dicts/.
   ============================================================ */
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { execSync } from 'child_process';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const RAIZ = path.resolve(__dirname, '..');
const DICTS = path.join(__dirname, 'trad', 'dicts');

const ARCHIVOS = [
  'js/app.js', 'js/notebook.js', 'js/store.js', 'js/nanard.js', 'js/rutas.js', 'js/glosario.js',
  'js/ensayo.js', 'js/escritos.js', 'js/buddy.js', 'js/course.js', 'js/creativity.js', 'js/jokeweb.js',
  'js/exporter.js', 'js/progress.js', 'js/estadisticas.js', 'js/carrera.js', 'js/render.js',
  'js/analysis.js',
  'js/data/modulos-a.js', 'js/data/modulos-b.js', 'js/data/modulos-c.js', 'js/data/modulos-d.js',
  'js/data/modulos-e.js', 'js/data/modulos-f.js', 'js/data/modulos-g.js', 'js/data/mechanisms.js',
  'js/data/sesiones.js', 'js/data/creatividad.js', 'js/data/biblio.js', 'js/data/lecciones-ej.js'
];

const rutaSesion = process.argv[2];
if (!rutaSesion || process.argv.includes('-h') || process.argv.includes('--help')) {
  console.log('Uso: node herramientas/trad-aplicar.mjs <sesion-trad.json> [--generar]');
  process.exit(rutaSesion ? 0 : 1);
}

const sesion = JSON.parse(fs.readFileSync(rutaSesion, 'utf8'));
const propuestas = sesion.propuestas || [];
if (!Array.isArray(propuestas) || !propuestas.length) {
  console.log('La sesión no contiene propuestas.');
  process.exit(0);
}

const fuentes = {};
function fuenteDe(a) {
  if (!fuentes[a]) fuentes[a] = fs.readFileSync(path.join(RAIZ, a), 'utf8');
  return fuentes[a];
}

const informe = { aplicadas: 0, actualizadas: 0, rechazadas: [], sinCambio: 0 };
const dictsModificados = new Set();

for (const p of propuestas) {
  const { archivo, es, fr } = p;
  if (!ARCHIVOS.includes(archivo)) { informe.rechazadas.push(archivo + ': archivo fuera de la lista'); continue; }
  if (!es || typeof es !== 'string') { informe.rechazadas.push(archivo + ': literal ES vacío'); continue; }
  if (!fr || typeof fr !== 'string' || !fr.trim()) { informe.rechazadas.push(archivo + ': FR vacío para: ' + JSON.stringify(es.slice(0, 60))); continue; }
  if (fr === es) { informe.sinCambio++; continue; }

  const src = fuenteDe(archivo);
  const n = src.split(es).length - 1;
  if (n === 0) { informe.rechazadas.push(archivo + ': literal ES no encontrado en el fuente: ' + JSON.stringify(es.slice(0, 60))); continue; }
  if (n > 1) console.log('aviso: ' + archivo + ' — literal presente ' + n + ' veces (se sustituirán todas): ' + JSON.stringify(es.slice(0, 60)));

  const nom = archivo.replace(/^js\//, '').replace(/\//g, '__');
  const rutaDict = path.join(DICTS, nom + '.json');
  let dict = { chunks: {} };
  if (fs.existsSync(rutaDict)) dict = JSON.parse(fs.readFileSync(rutaDict, 'utf8'));
  if (!dict.chunks) dict.chunks = {};

  if (dict.chunks[es] === fr) { informe.sinCambio++; continue; }
  if (dict.chunks[es] !== undefined) {
    console.log('aviso: ' + archivo + ' — clave ya traducida, se actualiza: ' + JSON.stringify(es.slice(0, 60)));
    informe.actualizadas++;
  } else {
    informe.aplicadas++;
  }
  dict.chunks[es] = fr;
  if (fs.existsSync(rutaDict)) fs.copyFileSync(rutaDict, rutaDict + '.bak-trad');
  fs.writeFileSync(rutaDict, JSON.stringify(dict, null, 1));
  dictsModificados.add(nom);
}

console.log('\n— Informe —');
console.log('aplicadas:', informe.aplicadas, '| actualizadas:', informe.actualizadas, '| sin cambio:', informe.sinCambio, '| rechazadas:', informe.rechazadas.length);
informe.rechazadas.forEach(r => console.log(' - RECHAZADA: ' + r));
console.log('dicts modificados:', [...dictsModificados].join(', ') || '(ninguno)');

if (process.argv.includes('--generar')) {
  console.log('\nRegenerando variantes…');
  execSync('node herramientas/generar-fr.mjs', { cwd: RAIZ, stdio: 'inherit' });
} else if (dictsModificados.size) {
  console.log('\nSiguiente paso: node herramientas/generar-fr.mjs');
}
