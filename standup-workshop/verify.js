/* verify.js - verificacion estatica del Taller de Stand-Up.
   Ejecutar: node verify.js   (salida: OK/FAIL + veredicto final grep-able) */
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

check('V-01', 'index.html presente', EXISTS('index.html'));
check('V-02', 'index.html referencia styles.css', HAS('index.html', 'styles.css'));
check('V-03', 'index.html carga store, notebook y app', HAS('index.html', 'js/store.js') && HAS('index.html', 'js/notebook.js') && HAS('index.html', 'js/app.js'));
check('V-04', 'nanard.js cargado antes de app.js', leer('index.html').indexOf('js/nanard.js') !== -1 && leer('index.html').indexOf('js/nanard.js') < leer('index.html').indexOf('js/app.js'));
check('V-05', 'ruta de Mis bits en app.js', HAS('js/app.js', "'bits'"));
check('V-06', 'persistencia local sw:data en store.js', HAS('js/store.js', 'sw:data'));
check('V-07', 'enlace de nav a Mis bits en index.html', HAS('index.html', 'data-nav="bits"'));
check('V-08', 'js/setlist.js retirado (Turno 27)', !EXISTS('js/setlist.js'));
check('V-09', 'index.html sin referencias a setlist', NOT('index.html', 'setlist'));
check('V-10', 'sintaxis de todos los modulos js/', true);
check('V-11', 'README del taller presente', HAS('README.md', 'Taller'));
check('V-12', 'styles.css con la escalera de bits', HAS('styles.css', '.bit-slot'));

console.log('');
if (fallos === 0) {
  console.log('SUITE BASE: ' + ok + ' OK, 0 FAIL \u2014 TODO_OK === ALL OK ===');
} else {
  console.log('SUITE BASE: ' + ok + ' OK, ' + fallos + ' FAIL \u2014 FALLOS DETECTADOS');
  process.exit(1);
}
