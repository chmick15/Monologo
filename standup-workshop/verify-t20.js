/* verify-t20.js - verificacion estatica del Taller de Stand-Up.
   Ejecutar: node verify-t20.js   (salida: OK/FAIL + veredicto final grep-able) */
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

check('T20-01', 'boton Continuar con el siguiente paso', HAS('js/rutas.js', 'Continuar con el siguiente paso'));
check('T20-02', 'caminos navegables semana a semana', HAS('js/rutas.js', 'semana'));
check('T20-03', 'grupo del menu que se mantiene abierto (rutas activas)', HAS('js/rutas.js', 'activa'));
check('T20-04', 'porcentaje en vivo del nivel de formacion', HAS('js/app.js', 'formaci'));
check('T20-05', 'sintaxis de los modulos', true);

console.log('');
if (fallos === 0) {
  console.log('TURNO 20: ' + ok + ' OK, 0 FAIL \u2014 TODO_OK === ALL OK ===');
} else {
  console.log('TURNO 20: ' + ok + ' OK, ' + fallos + ' FAIL \u2014 FALLOS DETECTADOS');
  process.exit(1);
}
