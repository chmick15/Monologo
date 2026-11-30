/* verify-single.js - verificacion estatica del Taller de Stand-Up.
   Ejecutar: node verify-single.js   (salida: OK/FAIL + veredicto final grep-able) */
'use strict';

var fs = require('fs');
var path = require('path');

var DIR = __dirname;
var ok = 0;
var fallos = 0;

function leer(f) { return fs.readFileSync(path.join(DIR, f), 'utf8'); }
function check(id, nombre, cond) {
  if (cond) { ok++; console.log('OK    ' + id + ' ' + nombre); }
  else { fallos++; console.log('FAIL  ' + id + ' ' + nombre); }
}
function HAS(f, s) { return leer(f).indexOf(s) !== -1; }
function NOT(f, s) { return leer(f).indexOf(s) === -1; }
function EXISTS(f) { return fs.existsSync(path.join(DIR, f)); }
function SINTAXIS(id) {
  var archivos = fs.readdirSync(path.join(DIR, 'js')).filter(function (f) { return f.slice(-3) === '.js'; });
  var bien = true;
  archivos.forEach(function (f) {
    try { new Function(leer('js/' + f)); } catch (e) { bien = false; console.log('      sintaxis rota en js/' + f + ': ' + e.message); }
  });
  check(id, 'sintaxis valida en js/ (' + archivos.length + ' archivos)', bien);
}

check('S-01', 'taller-standup-unsoloarchivo.html presente', EXISTS('taller-standup-unsoloarchivo.html'));
check('S-02', 'sin scripts externos (todo inline)', NOT('taller-standup-unsoloarchivo.html', '<script src="js/'));
check('S-03', 'sin link externo a styles.css', NOT('taller-standup-unsoloarchivo.html', 'href="styles.css"'));
check('S-04', 'CSS inline en <style>', HAS('taller-standup-unsoloarchivo.html', '<style>'));
check('S-05', 'persistencia sw:data incluida', HAS('taller-standup-unsoloarchivo.html', 'sw:data'));
check('S-06', 'sin UI de set lists (Turno 27 sincronizado)', NOT('taller-standup-unsoloarchivo.html', 'data-nav="setlist"') && NOT('taller-standup-unsoloarchivo.html', 'SETLISTS.render') && NOT('taller-standup-unsoloarchivo.html', 'Set lists</a>'));
check('S-07', 'escalera de bits incluida (Turno 27)', HAS('taller-standup-unsoloarchivo.html', 'bit-builder'));
check('S-08', 'pastillas ancladas incluidas (Turno 27)', HAS('taller-standup-unsoloarchivo.html', 'estructuraAnclada'));
check('S-09', 'caminos con Continuar con el siguiente paso', HAS('taller-standup-unsoloarchivo.html', 'Continuar con el siguiente paso'));
check('S-10', 'edicion unificada: Guardar como nuevo chiste', HAS('taller-standup-unsoloarchivo.html', 'Guardar como nuevo chiste'));
check('S-11', 'mapa EJ_SECCION incluido', HAS('taller-standup-unsoloarchivo.html', 'EJ_SECCION'));
check('S-12', 'documento completo (</html>)', HAS('taller-standup-unsoloarchivo.html', '</html>'));

console.log('');
if (fallos === 0) {
  console.log('ARCHIVO UNICO: ' + ok + ' OK, 0 FAIL \u2014 TODO_OK === ALL OK ===');
} else {
  console.log('ARCHIVO UNICO: ' + ok + ' OK, ' + fallos + ' FAIL \u2014 FALLOS DETECTADOS');
  process.exit(1);
}
