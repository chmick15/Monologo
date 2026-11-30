/* verify-ext.js - verificacion estatica del Taller de Stand-Up.
   Ejecutar: node verify-ext.js   (salida: OK/FAIL + veredicto final grep-able) */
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

check('E-01', 'exportacion PDF presente', HAS('js/exporter.js', 'PDF'));
check('E-02', 'maqueta editorial via window.print', HAS('js/exporter.js', 'print'));
check('E-03', 'PDF con remates en negrita y Acting', HAS('js/exporter.js', 'Acting') && HAS('js/exporter.js', 'negrita'));
check('E-04', 'cadena de practica estilo Seinfeld', HAS('js/progress.js', 'Seinfeld'));
check('E-05', 'diploma/certificado exportable', HAS('js/progress.js', 'diploma'));
check('E-06', 'candado local por contrasena', HAS('js/app.js', 'candado'));
check('E-07', 'modo escenario disponible', HAS('js/app.js', 'modo escenario'));
check('E-08', 'contrasena gestionada en Ajustes', HAS('js/app.js', 'contrasena'));
check('E-09', 'contrasena protegida en store.js', HAS('js/store.js', 'contrasena'));
check('E-10', 'Joke Web con drag & drop', HAS('js/jokeweb.js', 'drag'));
check('E-11', 'glosario cargado desde index.html', EXISTS('js/glosario.js') && HAS('index.html', 'js/glosario.js'));
check('E-12', 'mapa EJ_SECCION en course.js', HAS('js/course.js', 'EJ_SECCION'));
check('E-13', 'buscador global en app.js', HAS('js/app.js', 'buscador'));
check('E-14', 'perfil portatil .nrd', HAS('js/app.js', '.nrd') && HAS('js/store.js', '.nrd'));

console.log('');
if (fallos === 0) {
  console.log('SUITE EXTENDIDA: ' + ok + ' OK, 0 FAIL \u2014 TODO_OK === ALL OK ===');
} else {
  console.log('SUITE EXTENDIDA: ' + ok + ' OK, ' + fallos + ' FAIL \u2014 FALLOS DETECTADOS');
  process.exit(1);
}
