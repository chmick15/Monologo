/* verify-t70.js — Turno 70: la sección marcada del menú SIEMPRE coincide con la página vista.
   1) Rutas interiores (módulo, sesión, recorrido, ruta/camino/caminos, texto, análisis)
      marcan su sección padre del menú (antes: ninguna marcada).
   2) Hash desconocido: se muestra Inicio y también se marca Inicio (antes: nada marcado).
   3) El resto de rutas siguen marcando su propia entrada del menú.
   Ejecutar: node verify-t70.js */
'use strict';

var fs = require('fs');
var DIR = __dirname;
var fails = 0, total = 0;
function HAS(f, s) { return fs.readFileSync(DIR + '/' + f, 'utf8').indexOf(s) !== -1; }
function NOT(f, s) { return fs.readFileSync(DIR + '/' + f, 'utf8').indexOf(s) === -1; }
function check(id, name, cond) {
  total++;
  if (cond) console.log('OK   ' + id + ' ' + name);
  else { fails++; console.log('FAIL ' + id + ' ' + name); }
}

var soloPath = DIR + '/taller-standup-unsoloarchivo.html';
var solo = fs.existsSync(soloPath) ? fs.readFileSync(soloPath, 'utf8') : '';

/* ---------- 1. Mapa de rutas interiores a sección padre ---------- */
check('T70-01', 'NAV_PADRE definido junto a NAV_KEYS', HAS('js/app.js', "var NAV_PADRE = { recorrido: 'curso', modulo: 'curso', sesion: 'curso', sesiones: 'curso', ruta: 'rutas', camino: 'rutas', caminos: 'rutas', texto: 'textos', analisis: 'textos' };"));
check('T70-02', 'route calcula nameNav para el marcado', HAS('js/app.js', "var nameNav = ROUTES[name] ? (NAV_PADRE[name] || name) : 'inicio';"));
check('T70-03', 'el marcado del menú usa nameNav (no name)', HAS('js/app.js', "link.getAttribute('data-nav') === nameNav;") && NOT('js/app.js', "link.getAttribute('data-nav') === name;"));

/* ---------- 2. Hash desconocido -> Inicio mostrado y marcado ---------- */
check('T70-04', 'fallback de ruta sigue siendo inicio (página mostrada)', HAS('js/app.js', "var fn = ROUTES[name] || ROUTES['inicio'];"));
check('T70-05', 'hash desconocido marca Inicio (la página vista)', HAS('js/app.js', ": 'inicio';"));

/* ---------- 3. RUTAS_PROTEGIDAS intactas (usan name, no nameNav) ---------- */
check('T70-06', 'curso-protegido sigue evaluando la ruta real', HAS('js/app.js', "RUTAS_PROTEGIDAS.indexOf(name) >= 0"));

/* ---------- 4. Sintaxis + archivo único ---------- */
check('T70-07', 'sintaxis válida en js/app.js', (function () {
  try { new Function(fs.readFileSync(DIR + '/js/app.js', 'utf8')); return true; } catch (e) { console.log('      ' + e.message); return false; }
})());
check('T70-08', 'archivo único regenerado con el fix', solo.indexOf('NAV_PADRE') !== -1 && solo.indexOf("link.getAttribute('data-nav') === nameNav;") !== -1);

console.log(fails === 0 ? 'VERIFY-T70: ' + total + '/' + total + ' OK' : 'VERIFY-T70: ' + (total - fails) + '/' + total + ' OK');
process.exit(fails ? 1 : 0);
