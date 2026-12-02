/* verify-t60.js — Turno 60: borrar comentario con confirmacion, recuadro
   flottante que nunca pisa el panel de comentarios de abajo, y sin bascula
   "a tratar / tratado" en el taller de creacion (solo lectura; la bascula
   queda en el modo revision del paquete recibido).
   Ejecutar: node verify-t60.js */
'use strict';

var fs = require('fs');
var DIR = __dirname;
var fails = 0, total = 0;
function HAS(f, s) { return fs.readFileSync(DIR + '/' + f, 'utf8').indexOf(s) !== -1; }
function NOT(f, s) { return fs.readFileSync(DIR + '/' + f, 'utf8').indexOf(s) === -1; }
function COUNT(f, s) { var t = fs.readFileSync(DIR + '/' + f, 'utf8'); return t.split(s).length - 1; }
function check(id, name, cond) {
  total++;
  if (cond) console.log('OK   ' + id + ' ' + name);
  else { fails++; console.log('FAIL ' + id + ' ' + name); }
}

var soloPath = DIR + '/taller-standup-unsoloarchivo.html';
var solo = fs.existsSync(soloPath) ? fs.readFileSync(soloPath, 'utf8') : '';

/* ---------- 1. Borrar un comentario ---------- */
check('T60-01', 'boton X por comentario en las listas del taller', COUNT('js/buddy.js', 'data-buddy-com-del=') === 1 && HAS('js/buddy.js', 'title="Borrar este comentario"'));
check('T60-02', 'borrado con confirmacion y persistido en STORE', HAS('js/buddy.js', "window.confirm('\\u00bfBorrar este comentario?')") && HAS('js/buddy.js', 'actual.comentarios.splice(idx2, 1);') && HAS('js/buddy.js', 'window.STORE.buddySave(entryKey(tipo, it.id), actual);'));

/* ---------- 2. Sin bascula de estado en el taller de creacion ---------- */
check('T60-03', 'bascula a tratar/tratado retirada del taller (estado en lectura sola)', NOT('js/buddy.js', 'data-buddy-com-toggle') && HAS('js/buddy.js', "(c.hecho ? '\\u2713 tratado' : '\\u25cb a tratar')") && HAS('js/buddy.js', "data-buddy-com-ir=") && HAS('js/buddy.js', "data-buddy-com-corr="));
check('T60-04', 'la bascula sigue en el modo revision del paquete recibido', HAS('js/buddy.js', 'data-buddy-rev-com-toggle=') && HAS('js/buddy.js', "view.querySelectorAll('[data-buddy-rev-com-toggle]')"));

/* ---------- 3. Recuadro flottante fuera del panel de abajo ---------- */
check('T60-05', 'el recuadro detecta el panel de comentarios de abajo', HAS('js/buddy.js', "var abajo = view.querySelector('.buddy-panel-abajo');") && HAS('js/buddy.js', 'var pb = abajo ? abajo.getBoundingClientRect() : null;'));
check('T60-06', 'si toca el panel: pasa encima del pasaje, y se ajusta al borde del panel', HAS('js/buddy.js', 'if ((pb && pb.bottom > pb.top && top + 54 > pb.top) || top + 54 > alto) top = Math.max(8, r.top - 54);') && HAS('js/buddy.js', 'top = Math.max(8, pb.top - 62);'));
check('T60-07', 'por defecto sigue debajo de la seleccion', HAS('js/buddy.js', 'var top = r.bottom + 8;'));

/* ---------- 4. Sintaxis + archivo unico ---------- */
check('T60-08', 'sintaxis valida en js/', (function () {
  var archivos = fs.readdirSync(DIR + '/js').filter(function (f) { return f.slice(-3) === '.js'; });
  var bien = true;
  archivos.forEach(function (f) {
    try { new Function(fs.readFileSync(DIR + '/js/' + f, 'utf8')); } catch (e) { bien = false; console.log('      sintaxis rota en js/' + f + ': ' + e.message); }
  });
  return bien;
})());
check('T60-09', 'archivo unico regenerado con el turno 60', solo.indexOf('data-buddy-com-del') !== -1 && solo.indexOf('Borrar este comentario') !== -1 && solo.indexOf('data-buddy-com-toggle') === -1 && solo.indexOf('buddy-panel-abajo') !== -1);

console.log('---');
console.log('VERIFY-T60: ' + (total - fails) + '/' + total + ' OK');
process.exit(fails ? 1 : 0);
