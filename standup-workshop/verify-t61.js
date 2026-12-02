/* verify-t61.js — Turno 61: la bulle flottante obéit strictement aux deux
   règles — JAMAIS en bas (elle vit juste à côté du pasaje sélectionné) et
   absente dès qu'il n'y a pas de sélection (tout clic hors de la bulle la
   cache aussitôt ; seule une nouvelle sélection valide la rouvre).
   Ejecutar: node verify-t61.js */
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

/* ---------- 1. Pas de selection -> pas de bulle ---------- */
check('T61-01', 'tout clic hors de la bulle la cache aussitot (plus d exception sur le texte)', NOT('js/buddy.js', "ev.target.closest('[data-buddy-ro]')") && HAS('js/buddy.js', "p.hidden = true;\n      limpiarMarcaSel();"));
check('T61-02', 'pointerup sans selection valide: bulle cachee et marque nettoyee', HAS('js/buddy.js', 'if (!r || (!r.width && !r.height)) { pop.hidden = true; return; }') && HAS('js/buddy.js', '} else {\n            limpiarMarcaSel();\n          }'));
check('T61-03', 'seule une selection valide rouvre la bulle (a cote du pasaje, en dessous)', HAS('js/buddy.js', 'B._selPend = seleccionEnVista(view);') && HAS('js/buddy.js', 'marcarSel();') && HAS('js/buddy.js', 'var top = r.bottom + 8;'));

/* ---------- 2. JAMAIS en bas ---------- */
check('T61-04', 'la bulle evite le panneau de commentaires du bas (repli au-dessus du pasaje)', HAS('js/buddy.js', "var abajo = view.querySelector('.buddy-panel-abajo');") && HAS('js/buddy.js', 'top = Math.max(8, pb.top - 62);'));

/* ---------- 3. Sintaxis + archivo unico ---------- */
check('T61-05', 'sintaxis valida en js/', (function () {
  var archivos = fs.readdirSync(DIR + '/js').filter(function (f) { return f.slice(-3) === '.js'; });
  var bien = true;
  archivos.forEach(function (f) {
    try { new Function(fs.readFileSync(DIR + '/js/' + f, 'utf8')); } catch (e) { bien = false; console.log('      sintaxis rota en js/' + f + ': ' + e.message); }
  });
  return bien;
})());
check('T61-06', 'archivo unico regenerado con el turno 61', solo.indexOf('buddy-sel-pop') !== -1 && solo.indexOf("ev.target.closest('[data-buddy-ro]')") === -1 && solo.indexOf('var top = r.bottom + 8;') !== -1);

console.log('---');
console.log('VERIFY-T61: ' + (total - fails) + '/' + total + ' OK');
process.exit(fails ? 1 : 0);
