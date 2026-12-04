/* verify-t39.js — Turno 39: el nombre de un camino activo en la barra lateral
   es un ENLACE a su pagina (#/ruta/<id>): el primer clic muestra el resumen
   del camino en pantalla (barra de progreso + sommaire con chips), y la lista
   de pasos se despliega aparte (chip de porcentaje o flecha), abierta sola
   cuando ya estas dentro de esa pagina. Ademas la seccion pasa al plural:
   "Mis personajes" (menu, titulo de pagina, mensajes de Nanard y cursos).
   Ejecutar: node verify-t39.js   (salida: OK/FAIL + veredicto final) */
'use strict';

var fs = require('fs');
var path = require('path');

var DIR = __dirname;
var ok = 0;
var fallos = 0;

function leer(f) { return fs.readFileSync(path.join(DIR, f), 'utf8'); }
function check(nombre, cond) {
  if (cond) { ok++; console.log('OK    ' + nombre); }
  else { fallos++; console.log('FAIL  ' + nombre); }
}

var app = leer('js/app.js');
var css = leer('styles.css');
var index = leer('index.html');
var notebook = leer('js/notebook.js');
var rutas = leer('js/rutas.js');
var modc = leer('js/data/modulos-c.js');
var sesiones = leer('js/data/sesiones.js');

/* ---------- 1. El nombre del camino enlaza al resumen ---------- */
check('T39-01 nav-camino-link con href a la pagina del camino', app.indexOf('nav-camino-link" href="#/ruta/' + "' + r.id + '" + '" title="Ver el resumen del camino">') !== -1);
check('T39-02 el emoji y el titulo van dentro del enlace', app.indexOf("+ r.emoji + ' Camino: ' + UTIL.esc(r.titulo) + '</a>'") !== -1);
check('T39-03 el chip de porcentaje sigue desplegando la lista', app.indexOf('class="chip nav-camino-pct">' + "' + pct + ' %</span></summary><ul>'") !== -1);
check('T39-04 la lista se abre sola al entrar en la pagina del camino', app.indexOf("var enRuta = ('#/ruta/' + r.id) === ('#/' + hash) || ('#/ruta/' + r.id) === ('#' + hash);") !== -1 && app.indexOf('var abierto = prevOpen.hasOwnProperty(ri) ? prevOpen[ri] : (activoEn || enRuta);') !== -1);
check('T39-05 la pagina destino muestra resumen con barra y sommaire', rutas.indexOf('Resumen del camino <span class="chip">') !== -1 && rutas.indexOf('rt-bar big') !== -1 && rutas.indexOf('Sommaire del camino') !== -1);

/* ---------- 2. CSS del enlace en la barra lateral ---------- */
check('T39-06 summary del camino en fila flex', css.indexOf('.nav-camino > summary.nav-sep {\n  display: flex; align-items: center; gap: .25rem;') !== -1);
check('T39-07 enlace sin padding heredado, multilinea y con hover', css.indexOf('.nav-camino-link { flex: 1 1 auto; min-width: 0; color: inherit; text-decoration: none; padding: 0; display: inline; overflow-wrap: anywhere; }') !== -1 && css.indexOf('.nav-camino-link:hover { color: var(--accent);') !== -1);
check('T39-08 chip con cursor de clic', css.indexOf('.nav-camino-pct { flex: none; font-size: .68rem; padding: .25rem .5rem; margin-left: .25rem; cursor: pointer; }') !== -1);

/* ---------- 3. Mis personajes (plural) ---------- */
check('T39-09 menu al plural en index.html', index.indexOf('Mis personajes</span></a>') !== -1 && index.indexOf('Mi personaje') === -1);
check('T39-10 titulo de pagina al plural', notebook.indexOf('Mis personajes \\u2014 personas esc') !== -1 && notebook.indexOf('Mi personaje') === -1);
check('T39-11 mensajes de Nanard al plural', (notebook.match(/Mis personajes/g) || []).length >= 6);
check('T39-12 los cursos tambien usan el plural', modc.indexOf('Mis personajes') !== -1 && sesiones.indexOf('Mis personajes') !== -1 && modc.indexOf('Mi personaje') === -1 && sesiones.indexOf('Mi personaje') === -1);

/* ---------- 4. Archivo unico y sintaxis ---------- */
var solo = leer('taller-standup-unsoloarchivo.html');
check('T39-13 archivo unico con el enlace y el plural', solo.indexOf('nav-camino-link') !== -1 && solo.indexOf('.nav-camino-link { flex: 1 1 auto') !== -1 && solo.indexOf('Mis personajes') !== -1 && solo.indexOf('Mi personaje') === -1);

try { new Function(app); check('T39-14 sintaxis valida de app.js', true); }
catch (e) { check('T39-14 sintaxis valida de app.js', false); console.log('      ' + e.message); }
try { new Function(notebook); check('T39-15 sintaxis valida de notebook.js', true); }
catch (e) { check('T39-15 sintaxis valida de notebook.js', false); console.log('      ' + e.message); }

console.log('');
if (fallos === 0) {
  console.log('TURNO 39: ' + ok + ' OK, 0 FAIL — TODO_OK === ALL OK ===');
} else {
  console.log('TURNO 39: ' + ok + ' OK, ' + fallos + ' FAIL — FALLOS DETECTADOS');
  process.exit(1);
}
