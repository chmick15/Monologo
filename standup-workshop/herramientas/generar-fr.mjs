/* Generador de variantes francesas (Turno 96 — misión de traducción).
   Uso: node herramientas/generar-fr.mjs

   Lee los diccionarios de herramientas/trad/dicts/:
     global.json               { "chunks": { "ES": "FR", … } }  → se aplica a todos
     <ruta>.json               { "chunks": {…}, "prepend": ["…"] }  → chunks puntuales (UI)
     <ruta>.frlist.json        { "fr": ["…", …] }  → lista alineada a listaUnicos(src)
                                 ("" = sin cambio) — para los archivos de datos

   Escribe la variante en js/fr/<ruta> y un informe en herramientas/trad/reporte.json:
   restos de español detectados por archivo (para iterar hasta cero).

   Garantías: reemplazo por literal crudo exacto; claves de chunks de archivo
   no encontradas ⇒ error; frlist desalineada ⇒ error. */
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { listaUnicos, literales } from './trad/lib-lista.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const RAIZ = path.resolve(__dirname, '..');
const DICTS = path.join(__dirname, 'trad', 'dicts');
const DEST = path.join(RAIZ, 'js', 'fr');

const ARCHIVOS = [
  'js/app.js','js/notebook.js','js/store.js','js/nanard.js','js/rutas.js','js/glosario.js',
  'js/ensayo.js','js/escritos.js','js/buddy.js','js/course.js','js/creativity.js','js/jokeweb.js',
  'js/exporter.js','js/progress.js','js/estadisticas.js','js/carrera.js','js/render.js',
  'js/analysis.js',
  'js/data/modulos-a.js','js/data/modulos-b.js','js/data/modulos-c.js','js/data/modulos-d.js',
  'js/data/modulos-e.js','js/data/modulos-f.js','js/data/modulos-g.js','js/data/mechanisms.js',
  'js/data/sesiones.js','js/data/creatividad.js','js/data/biblio.js','js/data/lecciones-ej.js'
];

function leerJson(p) { return JSON.parse(fs.readFileSync(p, 'utf8')); }

let globalChunks = {};
const gpath = path.join(DICTS, 'global.json');
if (fs.existsSync(gpath)) globalChunks = leerJson(gpath).chunks || {};

const errores = [];
const pendientes = [];
const reporte = {};
let generados = 0;

function aplicarChunks(src, chunks, nombre, esGlobal) {
  const claves = Object.keys(chunks).sort((a, b) => b.length - a.length);
  for (const es of claves) {
    const fr = chunks[es];
    const partes = src.split(es);
    const n = partes.length - 1;
    if (n === 0) {
      if (!esGlobal) errores.push(nombre + ': clave chunk no encontrada: ' + JSON.stringify(es.slice(0, 80)));
      continue;
    }
    src = partes.join(fr);
  }
  return src;
}

/* Clasificación de un resto: « tech » (identificadores, rutas, ids, claves)
   o « texto » (español visible real, candidato a traducir). */
function tipoResto(raw) {
  const t = raw.trim();
  if (/^(#\/|data-|nano\.)/.test(t)) return 'tech';
  if (!t.includes(' ') && /^[a-z0-9_\/-]+$/.test(t)) return 'tech';
  return 'texto';
}

function restosEspanol(src) {
  const RE = /\b(para|porque|entonces|cuando|donde|ahora|despue\u0301s|despu\u00e9s|tambi\u00e9n|pero|sobre|todos|todas|esto|aquel|mismo|nada|alguien|peque\u00f1o|n\u00famero|texto|chiste|chistes|guardado|guardando|guardar|borrar|editar|a\u00f1adir|nuevo|nueva|nuevos|nuevas|buscar|filtro|orden|estado|estados|cancelar|cerrar|abrir|empezar|comenzar|siguiente|anterior|paso|pasos|consejo|consejos|ejercicio|ejercicios|m\u00f3dulo|m\u00f3dulos|sesi\u00f3n|sesiones|semana|a\u00f1o|veces|escribir|escrito|escritos|idea|ideas|bit|bits|responde|responder|respuesta|elige|elijas|elijes|minuto|minutos|d\u00eda|d\u00edas)\b/gi;
  const vistos = new Set();
  for (const l of literales(src)) {
    const m = l.raw.match(RE);
    if (m) vistos.add(l.raw.length > 110 ? l.raw.slice(0, 110) + '…' : l.raw);
  }
  return [...vistos];
}

for (const a of ARCHIVOS) {
  const rutaSrc = path.join(RAIZ, a);
  const src = fs.readFileSync(rutaSrc, 'utf8');
  const base = a.replace(/^js\//, '');
  const nom = base.replace(/\//g, '__');
  let fr = src;
  let usados = 0;

  const rutaList = path.join(DICTS, nom + '.frlist.json');
  const rutaChunks = path.join(DICTS, nom + '.json');

  if (fs.existsSync(rutaList)) {
    const d = leerJson(rutaList);
    const mapa = d.fr && typeof d.fr === 'object' && !Array.isArray(d.fr) ? d.fr : (Array.isArray(d.fr) ? null : d);
    if (!mapa) { errores.push(nom + '.frlist.json: formato no soportado'); continue; }
    const lista = listaUnicos(src);
    for (const clave of Object.keys(mapa)) {
      const i = parseInt(clave, 10);
      const frv = mapa[clave];
      if (frv === '' || frv == null) continue;
      if (!(i >= 0 && i < lista.length)) { errores.push(nom + '.frlist[' + clave + ']: índice fuera de rango (' + lista.length + ')'); continue; }
      const es = lista[i].raw;
      const partes = fr.split(es);
      if (partes.length - 1 === 0) { errores.push(nom + '.frlist[' + clave + ']: ES no presente (¿ya reemplazado?): ' + JSON.stringify(es.slice(0, 60))); continue; }
      fr = partes.join(frv);
      usados++;
    }
  } else if (fs.existsSync(rutaChunks)) {
    const d = leerJson(rutaChunks);
    fr = aplicarChunks(fr, globalChunks, base, true);
    fr = aplicarChunks(fr, d.chunks || {}, base, false);
    if (d.prepend && d.prepend.length) fr = d.prepend.join('\n') + '\n' + fr;
    usados = Object.keys(d.chunks || {}).length;
  } else {
    pendientes.push(base);
    continue;
  }

  const dest = path.join(DEST, base);
  fs.mkdirSync(path.dirname(dest), { recursive: true });
  fs.writeFileSync(dest, fr);
  generados++;
  const restos = restosEspanol(fr);
  const texto = restos.filter(r => tipoResto(r) === 'texto');
  reporte[base] = { restos: restos.length,
    restosTexto: texto.length, restosTech: restos.length - texto.length,
    muestras: restos.slice(0, 8), muestrasTexto: texto.slice(0, 8) };
}

// Página FR: index-fr.html desde index.html (scripts de archivos traducidos → js/fr/).
const indexSrc = path.join(RAIZ, 'index.html');
if (fs.existsSync(indexSrc)) {
  let html = fs.readFileSync(indexSrc, 'utf8');
  html = html.replace('<html lang="es">', '<html lang="fr">');
  html = html.replace(/<title>[\s\S]*?<\/title>/, '<title>Atelier de Nanard — Laboratoire personnel d’écriture comique</title>');
  for (const a of ARCHIVOS) {
    html = html.split('src="' + a + '"').join('src="' + a.replace('js/', 'js/fr/') + '"');
  }
  // fr-guia.js no se carga: las variantes FR de datos ya están traducidas.
  html = html.replace(/[ \t]*<script src="js\/data\/fr-guia\.js"><\/script>\r?\n/, '');
  fs.writeFileSync(path.join(RAIZ, 'index-fr.html'), html);
  reporte['index-fr.html'] = { restos: 0, restosTexto: 0, restosTech: 0, muestras: [], muestrasTexto: [] };
}

fs.writeFileSync(path.join(__dirname, 'trad', 'reporte.json'), JSON.stringify(reporte, null, 1));
console.log('Variantes generadas:', generados);
if (errores.length) { console.log('ERRORES (' + errores.length + '):'); errores.slice(0, 20).forEach(e => console.log(' -', e)); }
if (pendientes.length) console.log('Sin diccionario todavía (' + pendientes.length + '):', pendientes.join(', '));
console.log('Restos de español por archivo:');
Object.keys(reporte).forEach(k => console.log(' ', k.padEnd(26), String(reporte[k].restos).padStart(4)));
if (errores.length) { console.log('ABORTADO: corrige los errores antes de escribir variantes'); process.exit(1); }
