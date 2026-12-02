/* verify-t64.js — Turno 64: la burbuja flotante OBEDECE de verdad.
   1) display:flex ya no aplasta el atributo hidden: sin selección, la burbuja
      NO existe en pantalla (tampoco al abrir el taller: nada de burbuja abajo).
   2) Posición measures: pegada al pasaje (4px debajo, alineada con su borde
      izquierdo, ancho real medido para el límite de pantalla; encima si no cabe).
   Ejecutar: node verify-t64.js */
'use strict';

var fs = require('fs');
var DIR = __dirname;
var fails = 0, total = 0;
function HAS(f, s) { return fs.readFileSync(DIR + '/' + f, 'utf8').indexOf(s) !== -1; }
function NOT(f, s) { return fs.readFileSync(DIR + '/' + f, 'utf8').indexOf(s) === -1; }
function check(id, name, cond) {
  total++;
  if (cond) console.log('OK   ' + id + ' ' + name);
  else { fails++; console.log('FAIL ' + id + ' ' + name); }
}

var soloPath = DIR + '/taller-standup-unsoloarchivo.html';
var solo = fs.existsSync(soloPath) ? fs.readFileSync(soloPath, 'utf8') : '';

/* ---------- 1. Sin selección = sin burbuja (hidden respetado) ---------- */
check('T64-01', 'hidden ya no es aplastado por display:flex (regla CSS [hidden])', HAS('styles.css', '.buddy-sel-pop[hidden] { display: none; }'));
check('T64-02', 'la burbuja nace oculta (atributo hidden en el HTML)', HAS('js/buddy.js', '<div class="buddy-sel-pop" id="buddy-sel-pop" hidden>'));
check('T64-03', 'sin selección valida: moverPopSel la oculta otra vez', HAS('js/buddy.js', 'if (!r || (!r.width && !r.height)) { pop.hidden = true; return; }'));
check('T64-04', 'todo clic fuera la oculta al instante (clic en el vacío incluido)', HAS('js/buddy.js', "document.addEventListener('pointerdown', function (ev) {") && NOT('js/buddy.js', "ev.target.closest('[data-buddy-ro]')"));

/* ---------- 2. Pegada al pasaje, nunca lejos ---------- */
check('T64-05', '4px debajo del pasaje (pegada, no flotando lejos)', HAS('js/buddy.js', 'var top = r.bottom + 4;'));
check('T64-06', 'dimensiones reales medidas (altura y ancho de la burbuja)', HAS('js/buddy.js', 'var ph = pop.offsetHeight || 54, pw = pop.offsetWidth || 320;'));
check('T64-07', 'si no cabe debajo: encima del pasaje, con la altura real', HAS('js/buddy.js', 'if (top + ph > alto) top = Math.max(8, r.top - ph - 4);'));
check('T64-08', 'borde izquierdo alineado con el pasaje y límite de pantalla con el ancho real', HAS('js/buddy.js', 'pop.style.left = Math.min(Math.max(r.left, 8), Math.max(8, ancho - pw - 8)) + ' + "'px';"));

/* ---------- 3. Sintaxis + archivo unico ---------- */
check('T64-09', 'sintaxis valida en js/', (function () {
  var archivos = fs.readdirSync(DIR + '/js').filter(function (f) { return f.slice(-3) === '.js'; });
  var bien = true;
  archivos.forEach(function (f) {
    try { new Function(fs.readFileSync(DIR + '/js/' + f, 'utf8')); } catch (e) { bien = false; console.log('      sintaxis rota en js/' + f + ': ' + e.message); }
  });
  return bien;
})());
check('T64-10', 'archivo unico regenerado con el turno 64', solo.indexOf('.buddy-sel-pop[hidden] { display: none; }') !== -1 && solo.indexOf('var top = r.bottom + 4;') !== -1 && solo.indexOf('buddy-com-gen') !== -1);

console.log('---');
console.log('VERIFY-T64: ' + (total - fails) + '/' + total + ' OK');
process.exit(fails ? 1 : 0);
