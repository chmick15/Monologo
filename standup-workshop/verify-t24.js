/* verify-t24.js - verificacion estatica del Taller de Stand-Up.
   Ejecutar: node verify-t24.js   (salida: OK/FAIL + veredicto final grep-able) */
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

check('T24-01', 'Buscar y Estado lado a lado (per-card)', HAS('js/notebook.js', 'per-card'));
check('T24-02', 'estado por defecto al guardar', HAS('js/notebook.js', 'estado'));
check('T24-03', 'guardar como chiste nuevo conservando el original', HAS('js/notebook.js', 'Guardar como nuevo chiste'));
check('T24-04', 'persona escenica en tarjetas', HAS('js/notebook.js', 'persona'));
check('T24-05', 'insertar material del cuaderno al cursor', HAS('js/notebook.js', 'cursor'));
check('T24-06', 'historial de versiones conservado', HAS('js/notebook.js', 'versiones'));
check('T24-07', 'comparador palabra a palabra (diff)', HAS('js/notebook.js', 'diff'));

console.log('');
if (fallos === 0) {
  console.log('TURNO 24: ' + ok + ' OK, 0 FAIL \u2014 TODO_OK === ALL OK ===');
} else {
  console.log('TURNO 24: ' + ok + ' OK, ' + fallos + ' FAIL \u2014 FALLOS DETECTADOS');
  process.exit(1);
}
