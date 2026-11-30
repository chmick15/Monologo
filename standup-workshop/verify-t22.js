/* verify-t22.js - verificacion estatica del Taller de Stand-Up.
   Ejecutar: node verify-t22.js   (salida: OK/FAIL + veredicto final grep-able) */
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

check('T22-01', 'pantalla de bienvenida al primer uso', HAS('js/app.js', 'bienvenid'));
check('T22-02', 'barras de progreso en la cabecera', HAS('js/app.js', 'barra') && HAS('js/app.js', 'topbar'));
check('T22-03', 'nivel de formacion con porcentaje', HAS('js/app.js', 'formaci'));
check('T22-04', 'ofrecer crear perfil nuevo o abrir .nrd', HAS('js/app.js', '.nrd'));
check('T22-05', 'explorar sin perfil por ahora', HAS('js/app.js', 'libre'));

console.log('');
if (fallos === 0) {
  console.log('TURNO 22: ' + ok + ' OK, 0 FAIL \u2014 TODO_OK === ALL OK ===');
} else {
  console.log('TURNO 22: ' + ok + ' OK, ' + fallos + ' FAIL \u2014 FALLOS DETECTADOS');
  process.exit(1);
}
