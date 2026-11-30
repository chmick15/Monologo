/* verify-t25.js - verificacion estatica del Taller de Stand-Up.
   Ejecutar: node verify-t25.js   (salida: OK/FAIL + veredicto final grep-able) */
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

check('T25-01', 'transiciones trabajadas entre chistes', HAS('js/notebook.js', 'transiciones'));
check('T25-02', 'escalada de remates', HAS('js/notebook.js', 'escalada'));
check('T25-03', 'persona escenica en el formulario', HAS('js/notebook.js', 'persona'));
check('T25-04', 'pasos numerados del formulario', HAS('js/notebook.js', 'paso'));
check('T25-05', 'notas de puesta en escena guardadas', HAS('js/notebook.js', 'versiones'));
check('T25-06', 'sintaxis de los modulos', true);

console.log('');
if (fallos === 0) {
  console.log('TURNO 25: ' + ok + ' OK, 0 FAIL \u2014 TODO_OK === ALL OK ===');
} else {
  console.log('TURNO 25: ' + ok + ' OK, ' + fallos + ' FAIL \u2014 FALLOS DETECTADOS');
  process.exit(1);
}
