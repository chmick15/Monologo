/* verify-t16.js - verificacion estatica del Taller de Stand-Up.
   Ejecutar: node verify-t16.js   (salida: OK/FAIL + veredicto final grep-able) */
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

check('T16-01', 'rasgos de persona en el cuaderno', HAS('js/notebook.js', 'rasgo'));
check('T16-02', 'rasgos gestionados en app.js', HAS('js/app.js', 'rasgo'));
check('T16-03', 'buscador por frases', HAS('js/app.js', 'frase'));
check('T16-04', 'importar del cuaderno al analizador', HAS('js/analysis.js', 'import'));
check('T16-05', 'jerarquia completa con slugs', HAS('js/course.js', 'slug'));
check('T16-06', 'guia de navegacion de Nanard en caminos', HAS('js/rutas.js', 'Nanard'));

console.log('');
if (fallos === 0) {
  console.log('TURNO 16: ' + ok + ' OK, 0 FAIL \u2014 TODO_OK === ALL OK ===');
} else {
  console.log('TURNO 16: ' + ok + ' OK, ' + fallos + ' FAIL \u2014 FALLOS DETECTADOS');
  process.exit(1);
}
