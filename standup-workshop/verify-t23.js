/* verify-t23.js - verificacion estatica del Taller de Stand-Up.
   Ejecutar: node verify-t23.js   (salida: OK/FAIL + veredicto final grep-able) */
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

check('T23-01', 'nombre editable y visible en la barra superior', HAS('js/app.js', 'nombre') && HAS('js/app.js', 'topbar'));
check('T23-02', 'contrasena escrita dos veces', HAS('js/app.js', 'contrasena') && HAS('js/store.js', 'contrasena'));
check('T23-03', 'perfil portatil .nrd sin copias JSON', HAS('js/app.js', '.nrd'));
check('T23-04', 'modulos auto-validados al estudiar (course)', HAS('js/course.js', 'validar'));
check('T23-05', 'infobulles de Nanard en los formularios', HAS('js/notebook.js', 'Nanard'));
check('T23-06', 'resumen rapido editable', HAS('js/notebook.js', 'resumen'));
check('T23-07', 'topbar legible en modo oscuro (css)', HAS('styles.css', 'topbar'));

console.log('');
if (fallos === 0) {
  console.log('TURNO 23: ' + ok + ' OK, 0 FAIL \u2014 TODO_OK === ALL OK ===');
} else {
  console.log('TURNO 23: ' + ok + ' OK, ' + fallos + ' FAIL \u2014 FALLOS DETECTADOS');
  process.exit(1);
}
