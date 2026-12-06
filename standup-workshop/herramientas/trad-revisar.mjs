/* ============================================================
   Aplicación de la revisión ES (reformulación del autor) a los
   fuentes de la app + re-clave de los dicts FR.

   Uso:
     node herramientas/trad-revisar.mjs <sesion-revision-corregida.json>            aplica y reconstruye trad-taller
     node herramientas/trad-revisar.mjs <sesion-revision-corregida.json> --generar  aplica y regenera js/fr + trad-taller

   Formato de entrada (export de herramientas/trad-revisor.html):
     { "herramienta": "trad-revisor", "version": 1, "tipo": "revision-es-corregida",
       "revisiones": [ { "archivo": "js/notebook.js", "es": "<ES original>",
                          "esFinal": "<ES corregido por el corrector>",
                          "verificada": true }, ... ] }
   Se acepta también el tipo "revision-es" (sin verificación ortográfica)
   con un aviso explícito.

   Garantías:
     - <archivo> debe ser uno de los ARCHIVOS con dict (mismos 30 que trad-aplicar).
     - <es> debe aparecer en el fuente; si aparece n>1 veces se avisa y se
       sustituyen todas (misma regla que trad-aplicar.mjs).
     - Sintaxis JS verificada con new Function antes de escribir cada fuente.
     - Copia .bak-revisar de cada fuente y dict modificado.
     - Re-clave del dict: chunks[es] → chunks[esFinal] (se conserva la FR;
       si esFinal ya tenía otra FR, gana la existente y se avisa).
     - Nunca se toca nada fuera de los fuentes ARCHIVOS y herramientas/trad/dicts/.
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
  console.log('Uso: node herramientas/trad-revisar.mjs <sesion-revision-corregida.json> [--generar]');
  process.exit(rutaSesion ? 0 : 1);
}

const sesion = JSON.parse(fs.readFileSync(rutaSesion, 'utf8'));
const revisiones = sesion.revisiones || [];
if (!Array.isArray(revisiones) || !revisiones.length) {
  console.log('La sesión no contiene revisiones.');
  process.exit(0);
}
if (sesion.tipo !== 'revision-es-corregida') {
  console.log('AVISO: esta sesión NO pasó por el corrector ortográfico (tipo: ' + (sesion.tipo || '?') + ').');
  console.log('Recomendado: abrirla en herramientas/trad-revisor.html y exportar la sesión corregida.');
  if (!process.argv.includes('--sin-revisor')) {
    console.log('Abortado. Para aplicar sin corrector, añade --sin-revisor.');
    process.exit(1);
  }
}

const fuentes = {};
const modificados = new Map();
function fuenteDe(a) {
  if (!fuentes[a]) fuentes[a] = fs.readFileSync(path.join(RAIZ, a), 'utf8');
  return fuentes[a];
}
function poner(a, nuevo) { modificados.set(a, nuevo); }

const informe = { aplicadas: 0, reClaves: 0, sinCambio: 0, rechazadas: [] };
const dictsTocados = new Set();

/* La reformulación cambia el texto, nunca el balisage: los marcadores
   estructurales (comillas rectas, <, >) deben conservar su cantidad.
   Un desfase rompe atributos HTML embebidos en literales JS, cosa que
   new Function no detecta. */
function balanza(es, esFinal) {
  for (const c of ['"', "'", '<', '>']) {
    const n1 = es.split(c).length - 1;
    const n2 = esFinal.split(c).length - 1;
    if (n1 !== n2) return 'marca estructural ' + JSON.stringify(c) + ' cambia de cantidad (' + n1 + ' → ' + n2 + ')';
  }
  return null;
}

for (const r of revisiones) {
  const { archivo, es, esFinal, verificada } = r;
  if (!ARCHIVOS.includes(archivo)) { informe.rechazadas.push(archivo + ': archivo fuera de la lista'); continue; }
  if (!es || typeof es !== 'string') { informe.rechazadas.push(archivo + ': ES original vacío'); continue; }
  if (!esFinal || typeof esFinal !== 'string' || !esFinal.trim()) { informe.rechazadas.push(archivo + ': ES final vacío para: ' + JSON.stringify(es.slice(0, 60))); continue; }
  if (esFinal === es) { informe.sinCambio++; continue; }
  if (verificada === false) console.log('aviso: ' + archivo + ' — revisión SIN marcar verificada: ' + JSON.stringify(es.slice(0, 60)));
  const desbalance = balanza(es, esFinal);
  if (desbalance) { informe.rechazadas.push(archivo + ': ' + desbalance + ' — conserva el balisage, cambia solo el texto: ' + JSON.stringify(es.slice(0, 60))); continue; }

  const src = fuenteDe(archivo);
  const actual = modificados.has(archivo) ? modificados.get(archivo) : src;
  const n = actual.split(es).length - 1;
  if (n === 0) { informe.rechazadas.push(archivo + ': literal ES no encontrado en el fuente: ' + JSON.stringify(es.slice(0, 60))); continue; }
  if (n > 1) console.log('aviso: ' + archivo + ' — literal presente ' + n + ' veces (se sustituirán todas): ' + JSON.stringify(es.slice(0, 60)));

  const nuevo = actual.split(es).join(esFinal);
  try { new Function(nuevo); } catch (e) {
    informe.rechazadas.push(archivo + ': sintaxis JS rota tras sustituir (' + e.message + '): ' + JSON.stringify(es.slice(0, 60)));
    continue;
  }
  poner(archivo, nuevo);
  informe.aplicadas++;
}

for (const [archivo, nuevo] of modificados) {
  const ruta = path.join(RAIZ, archivo);
  fs.copyFileSync(ruta, ruta + '.bak-revisar');
  fs.writeFileSync(ruta, nuevo);

  const nom = archivo.replace(/^js\//, '').replace(/\//g, '__');
  const rutaDict = path.join(DICTS, nom + '.json');
  if (!fs.existsSync(rutaDict)) continue;
  const dict = JSON.parse(fs.readFileSync(rutaDict, 'utf8'));
  if (!dict.chunks) continue;
  let tocado = false;
  for (const r of revisiones) {
    if (r.archivo !== archivo || !r.es || !r.esFinal || r.esFinal === r.es) continue;
    if (dict.chunks[r.es] === undefined) continue;
    Object.keys(dict.chunks).forEach(k => {
      if (k !== r.es && k.includes(r.es)) console.log('aviso: ' + nom + ' — clave más larga contiene a la revisada (riesgo de solapamiento): ' + JSON.stringify(k.slice(0, 60)));
    });
    const fr = dict.chunks[r.es];
    delete dict.chunks[r.es];
    if (dict.chunks[r.esFinal] !== undefined && dict.chunks[r.esFinal] !== fr) {
      console.log('aviso: ' + nom + ' — ' + JSON.stringify(r.esFinal.slice(0, 60)) + ' ya tenía otra FR; se conserva la existente.');
    } else {
      dict.chunks[r.esFinal] = fr;
    }
    informe.reClaves++;
    tocado = true;
  }
  if (tocado) {
    fs.copyFileSync(rutaDict, rutaDict + '.bak-revisar');
    fs.writeFileSync(rutaDict, JSON.stringify(dict, null, 1));
    dictsTocados.add(nom);
  }
}

console.log('\n— Informe —');
console.log('aplicadas:', informe.aplicadas, '| re-claves dict:', informe.reClaves, '| sin cambio:', informe.sinCambio, '| rechazadas:', informe.rechazadas.length);
informe.rechazadas.forEach(x => console.log(' - RECHAZADA: ' + x));
console.log('fuentes modificados:', [...modificados.keys()].join(', ') || '(ninguno)');
if (dictsTocados.size) console.log('dicts re-clavados:', [...dictsTocados].join(', '));

if (modificados.size) {
  if (process.argv.includes('--generar')) {
    console.log('\nRegenerando variantes + herramientas…');
    execSync('node herramientas/generar-fr.mjs', { cwd: RAIZ, stdio: 'inherit' });
    execSync('node herramientas/construir.mjs', { cwd: RAIZ, stdio: 'inherit' });
  } else {
    console.log('\nSiguiente paso: node herramientas/trad-revisar.mjs ' + path.basename(rutaSesion) + ' --generar');
  }
}
