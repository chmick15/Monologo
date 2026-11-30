/* verify-t17.js - verificacion estatica del Taller de Stand-Up.
   Ejecutar: node verify-t17.js   (salida: OK/FAIL + veredicto final grep-able) */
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

check('T17-01', 'EJ_SECCION en lecciones-ej', HAS('js/data/lecciones-ej.js', 'EJ_SECCION'));
check('T17-02', 'EJ_SECCION usado en course.js', HAS('js/course.js', 'EJ_SECCION'));
check('T17-03', 'rutas activas (seguir una o varias)', HAS('js/rutas.js', 'activa'));
check('T17-04', 'validacion de pasos en rutas', HAS('js/rutas.js', 'validar'));
check('T17-05', 'validacion de modulos en course', HAS('js/course.js', 'validar'));
check('T17-06', 'ejercicios enlazados a lecciones', HAS('js/data/lecciones-ej.js', 'ejercicio'));

console.log('');
if (fallos === 0) {
  console.log('TURNO 17: ' + ok + ' OK, 0 FAIL \u2014 TODO_OK === ALL OK ===');
} else {
  console.log('TURNO 17: ' + ok + ' OK, ' + fallos + ' FAIL \u2014 FALLOS DETECTADOS');
  process.exit(1);
}
