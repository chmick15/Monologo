/* verify-t59.js — Turno 59: el recuadro de comentario aparece DEBAJO del
   pasaje seleccionado y el pasaje queda RESALTADO mientras se escribe
   (marcas visuales persistentes, limpiadas al validar, Esc, scroll o clic
   fuera). Ejecutar: node verify-t59.js */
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

/* ---------- 1. Recuadro debajo de la seleccion ---------- */
check('T59-01', 'el recuadro se coloca debajo de la seleccion (repli encima si no cabe)', HAS('js/buddy.js', 'var top = r.bottom + 8;') && HAS('js/buddy.js', 'if ((pb && pb.bottom > pb.top && top + 54 > pb.top) || top + 54 > alto) top = Math.max(8, r.top - 54);') && NOT('js/buddy.js', 'var top = r.top - 54;') && NOT('js/buddy.js', 'data-buddy-com-toggle'));

/* ---------- 2. Resaltado persistente mientras se escribe ---------- */
check('T59-02', 'marcas visuales del pasaje (marcarSel sobre las rects de la seleccion)', HAS('js/buddy.js', 'function marcarSel()') && HAS('js/buddy.js', 'function limpiarMarcaSel()') && HAS('js/buddy.js', "m.className = 'buddy-sel-marca';") && HAS('js/buddy.js', 'var rects = sel.getRangeAt(0).getClientRects();'));
check('T59-03', 'al abrir el recuadro se marca el pasaje y el foco va al mini-input', HAS('js/buddy.js', 'if (pop && !pop.hidden) {\n            marcarSel();') && HAS('js/buddy.js', 'if (popIn) popIn.focus();'));
check('T59-04', 'al validar el comentario la marca se limpia y el recuadro desaparece', HAS('js/buddy.js', "popAdd.addEventListener('click', function () {") && HAS('js/buddy.js', 'limpiarMarcaSel();\n      if (!elegido)') && HAS('js/buddy.js', 'anadirComentario();'));
check('T59-05', 'Esc, scroll y clic fuera limpian la marca', HAS('js/buddy.js', "if (pop2) pop2.hidden = true;\n        limpiarMarcaSel();") && HAS('js/buddy.js', "if (p && !p.hidden) p.hidden = true;\n      limpiarMarcaSel();") && HAS('js/buddy.js', "p.hidden = true;\n      limpiarMarcaSel();"));

/* ---------- 3. Pista + CSS + sintaxis + archivo unico ---------- */
check('T59-06', 'pista actualizada: recuadro debajo y pasaje resaltado', HAS('js/buddy.js', 'escribe en el recuadro que aparece debajo (el pasaje queda resaltado)') && NOT('js/buddy.js', 'recuadro que aparece encima'));
check('T59-07', 'CSS de la marca (amarillo translucido, sin eventos de puntero)', HAS('styles.css', '.buddy-sel-marca { position: absolute;') && HAS('styles.css', 'background: rgba(255, 213, 79, .45);') && HAS('styles.css', 'pointer-events: none;'));
check('T59-08', 'sintaxis valida en js/', (function () {
  var archivos = fs.readdirSync(DIR + '/js').filter(function (f) { return f.slice(-3) === '.js'; });
  var bien = true;
  archivos.forEach(function (f) {
    try { new Function(fs.readFileSync(DIR + '/js/' + f, 'utf8')); } catch (e) { bien = false; console.log('      sintaxis rota en js/' + f + ': ' + e.message); }
  });
  return bien;
})());
check('T59-09', 'archivo unico regenerado con el turno 59', solo.indexOf('marcarSel') !== -1 && solo.indexOf('buddy-sel-marca') !== -1 && solo.indexOf('var top = r.bottom + 8;') !== -1);

console.log('---');
console.log('VERIFY-T59: ' + (total - fails) + '/' + total + ' OK');
process.exit(fails ? 1 : 0);
