/* verify-t26.js - verificacion estatica del Taller de Stand-Up.
   Ejecutar: node verify-t26.js   (salida: OK/FAIL + veredicto final grep-able) */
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

check('T26-01', 'edicion unificada: Guardar como nuevo chiste', HAS('js/notebook.js', 'Guardar como nuevo chiste'));
check('T26-02', 'pre-llenado del formulario al editar', HAS('js/notebook.js', 'lleno'));
check('T26-03', 'conexion de chistes al crear un bit', HAS('js/notebook.js', 'bit-src'));
check('T26-04', 'orden por tension al crear el bit', HAS('js/notebook.js', 'tension'));
check('T26-05', 'Mis bits (nomenclatura del cuaderno)', HAS('js/notebook.js', 'Mis bits'));
check('T26-06', 'export PDF adaptado a cada elemento', HAS('js/exporter.js', 'Acting'));
check('T26-07', 'contenido coloreado por pastilla', HAS('styles.css', 'resalt') && HAS('js/notebook.js', 'estructura'));

console.log('');
if (fallos === 0) {
  console.log('TURNO 26: ' + ok + ' OK, 0 FAIL \u2014 TODO_OK === ALL OK ===');
} else {
  console.log('TURNO 26: ' + ok + ' OK, ' + fallos + ' FAIL \u2014 FALLOS DETECTADOS');
  process.exit(1);
}
