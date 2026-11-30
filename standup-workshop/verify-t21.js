/* verify-t21.js - verificacion estatica del Taller de Stand-Up.
   Ejecutar: node verify-t21.js   (salida: OK/FAIL + veredicto final grep-able) */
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

check('T21-01', 'cuaderno en tarjetas desplegables', HAS('js/notebook.js', 'tarjeta') && HAS('styles.css', 'nb-card'));
check('T21-02', 'tecnicas en ventana emergente', HAS('js/notebook.js', 'tecnica') && HAS('js/notebook.js', 'termino'));
check('T21-03', 'boton de creacion arriba (Aadir)', HAS('js/notebook.js', 'adir'));
check('T21-04', 'resumen en la cabecera de tarjeta', HAS('js/notebook.js', 'resumen'));
check('T21-05', 'consignas de Nanard en el cuaderno', HAS('js/notebook.js', 'Nanard'));

console.log('');
if (fallos === 0) {
  console.log('TURNO 21: ' + ok + ' OK, 0 FAIL \u2014 TODO_OK === ALL OK ===');
} else {
  console.log('TURNO 21: ' + ok + ' OK, ' + fallos + ' FAIL \u2014 FALLOS DETECTADOS');
  process.exit(1);
}
