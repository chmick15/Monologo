/* verify-t38.js — Turno 38: reparacion del CSS detectada en la auditoria de
   estilo: variable --muted definida (6 reglas la usaban sin fallback),
   grid de rutas reparado (card-grid no existia en CSS, ahora grid-cards),
   cese de palabra larga en .bit-texto y .comp-txt, .bit-checks unificado
   con min(280px, 100%), duplicados .stat-grid y .form-grid select retirados,
   toast y Nanard por encima de los modales (z-index 75), leccion leida con
   feedback visual y .item-main alineado.
   Ejecutar: node verify-t38.js   (salida: OK/FAIL + veredicto final) */
'use strict';

var fs = require('fs');
var path = require('path');

var DIR = __dirname;
var ok = 0;
var fallos = 0;

function leer(f) { return fs.readFileSync(path.join(DIR, f), 'utf8'); }
function check(nombre, cond) {
  if (cond) { ok++; console.log('OK    ' + nombre); }
  else { fallos++; console.log('FAIL  ' + nombre); }
}

var css = leer('styles.css');
var rutas = leer('js/rutas.js');

/* ---------- 1. Variable --muted definida ---------- */
check('T38-01 --muted definida en :root', css.indexOf('--muted: var(--ink-faint);') !== -1);
check('T38-02 todos los var(--muted) resolvibles', (css.match(/var\(--muted\)/g) || []).length >= 6 && css.indexOf('var(--muted,') === -1);

/* ---------- 2. Cese de palabra larga en textos de usuario ---------- */
check('T38-03 .bit-texto con overflow-wrap anywhere', css.indexOf('.bit-texto { white-space: pre-wrap; background: var(--bg-inset); border-radius: 8px; padding: .75rem 1rem; font-size: .88rem; margin: var(--esp-1) 0; overflow-wrap: anywhere; }') !== -1);
check('T38-04 .comp-txt con overflow-wrap anywhere', css.indexOf('.comp-txt { display: block; color: var(--ink); line-height: 1.55; overflow-wrap: anywhere; }') !== -1);

/* ---------- 3. Grid de rutas reparado ---------- */
check('T38-05 rutas usa grid-cards (que existe en CSS)', rutas.indexOf('grid-cards') !== -1 && rutas.indexOf('card-grid') === -1 && css.indexOf('.grid-cards { display: grid') !== -1);

/* ---------- 4. Duplicados unificados ---------- */
check('T38-06 .bit-checks: una sola definicion de columnas, con min(280px, 100%)', (css.match(/\.bit-checks \{[^}]*\}/g) || []).filter(function (r) { return r.indexOf('grid-template-columns') !== -1; }).length === 1 && css.indexOf('minmax(min(280px, 100%), 1fr)') !== -1 && css.indexOf('minmax(280px, 1fr)') === -1);
check('T38-07 .bit-checks conserva su margen', css.indexOf('.bit-checks { margin: .5rem 0; }') !== -1);
check('T38-08 .stat-grid sin columnas duplicadas', css.indexOf('repeat(2, 1fr)') === -1 && css.indexOf('repeat(4, 1fr)') === -1 && css.indexOf('.stat-grid { display: grid; gap: .75rem; margin: 1rem 0; }') !== -1);
check('T38-09 sin doble .form-grid select', css.indexOf('.form-grid select { width: 100%; }') === -1);

/* ---------- 5. Capas por encima de los modales ---------- */
check('T38-10 toast flotante sobre todas las capas (3000 desde Turno 94)', css.indexOf('position: fixed; left: 50%; transform: translateX(-50%); bottom: 1.4rem; z-index: 3000;') !== -1);
check('T38-11 Nanard flotante bajo las modales (65 desde Turno 94)', css.indexOf('.nanard-root { position: fixed; left: 1rem; bottom: 1rem; z-index: 65; }') !== -1);

/* ---------- 6. Feedback visual anadido ---------- */
check('T38-12 leccion leida marcada con tick', css.indexOf('.leccion-ok > summary::after') !== -1 && css.indexOf("content: ' \\2713'") !== -1);
check('T38-13 .item-main alineado', css.indexOf('.item-main { display: flex; flex-wrap: wrap; gap: .25rem var(--esp-1); align-items: baseline; min-width: 0; }') !== -1);

/* ---------- 7. Archivo unico y sintaxis ---------- */
var solo = leer('taller-standup-unsoloarchivo.html');
check('T38-14 archivo unico con las reparaciones', solo.indexOf('--muted: var(--ink-faint);') !== -1 && solo.indexOf('grid-cards') !== -1 && solo.indexOf('.nanard-root { position: fixed; left: 1rem; bottom: 1rem; z-index: 65; }') !== -1);

check('T38-15 llaves CSS equilibradas', (css.match(/\{/g) || []).length === (css.match(/\}/g) || []).length);

try { new Function(rutas); check('T38-16 sintaxis valida de rutas.js', true); }
catch (e) { check('T38-16 sintaxis valida de rutas.js', false); console.log('      ' + e.message); }

console.log('');
if (fallos === 0) {
  console.log('TURNO 38: ' + ok + ' OK, 0 FAIL — TODO_OK === ALL OK ===');
} else {
  console.log('TURNO 38: ' + ok + ' OK, ' + fallos + ' FAIL — FALLOS DETECTADOS');
  process.exit(1);
}
