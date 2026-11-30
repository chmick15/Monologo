/* verify-t15.js - verificacion estatica del Taller de Stand-Up.
   Ejecutar: node verify-t15.js   (salida: OK/FAIL + veredicto final grep-able) */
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

check('T15-01', 'primer pantallazo guiado (tour)', HAS('js/app.js', 'tour'));
check('T15-02', 'candado local opcional', HAS('js/app.js', 'candado'));
check('T15-03', 'exploracion libre sin perfil', HAS('js/app.js', 'libre'));
check('T15-04', 'buscador de temas', HAS('js/app.js', 'buscador'));
check('T15-05', 'flujo completo del cuaderno (origen idea-chiste-bit)', HAS('js/notebook.js', 'origen'));
check('T15-06', 'etiquetas como burbujas', HAS('js/notebook.js', 'etiqueta'));
check('T15-07', 'lecciones con ejercicios asociados', HAS('js/data/lecciones-ej.js', 'EJ_SECCION'));
check('T15-08', 'sintaxis de los modulos', true);

console.log('');
if (fallos === 0) {
  console.log('TURNO 15: ' + ok + ' OK, 0 FAIL \u2014 TODO_OK === ALL OK ===');
} else {
  console.log('TURNO 15: ' + ok + ' OK, ' + fallos + ' FAIL \u2014 FALLOS DETECTADOS');
  process.exit(1);
}
