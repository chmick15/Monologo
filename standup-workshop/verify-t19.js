/* verify-t19.js - verificacion estatica del Taller de Stand-Up.
   Ejecutar: node verify-t19.js   (salida: OK/FAIL + veredicto final grep-able) */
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

check('T19-01', 'caminos activos con progreso en vivo', HAS('js/rutas.js', 'activa'));
check('T19-02', 'ejercicios desplegables en las lecciones', HAS('js/course.js', 'desplegar'));
check('T19-03', 'render de tarjetas desplegables', HAS('js/render.js', 'desplegar'));
check('T19-04', 'validacion de modulo', HAS('js/rutas.js', 'validar'));
check('T19-05', 'popup de terminos del glosario', HAS('js/notebook.js', 'termino') && HAS('js/course.js', 'termino'));
check('T19-06', 'XP de la carrera en progreso', HAS('js/progress.js', 'XP'));

console.log('');
if (fallos === 0) {
  console.log('TURNO 19: ' + ok + ' OK, 0 FAIL \u2014 TODO_OK === ALL OK ===');
} else {
  console.log('TURNO 19: ' + ok + ' OK, ' + fallos + ' FAIL \u2014 FALLOS DETECTADOS');
  process.exit(1);
}
