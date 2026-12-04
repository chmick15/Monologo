/* verify-t28.js — Turno 28: formulario "Nuevo bit" reestilado (boîtes de Nanard
   en bloque, escalera envolvente) y capa de resaltado de Mis textos alineada
   al scroll (métricas de fuente idénticas entre #ed-hl y el textarea).
   Ejecutar: node verify-t28.js   (salida: OK/FAIL + veredicto final) */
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

/* ---------- 1. Boîtes de Nanard en bloque (plus de conflit .nanard-tip) ---------- */
var nanard = leer('js/nanard.js');
var notebook = leer('js/notebook.js');
var app = leer('js/app.js');
var css = leer('styles.css');

check('T28-01 NANARD.box usa la clase dedicada nanard-box', nanard.indexOf('nanard-tip nanard-box') !== -1);
check('T28-02 la infobulle usa la clase dedicada nanard-ico', notebook.indexOf('class="nanard-ico"') !== -1);
check('T28-03 CSS de la boîte scopé sur .nanard-tip.nanard-box', css.indexOf('.nanard-tip.nanard-box {') !== -1);
check('T28-04 boîte en display:flex bloc (plus inline-flex)', css.indexOf('.nanard-tip.nanard-box {\n  display: flex;') !== -1);
check('T28-05 CSS de l\'icône scopé sur .nanard-ico', css.indexOf('.nanard-ico { position: absolute;') !== -1);
check('T28-06 l\'affichage de l\'infobulle passe par .nanard-ico', css.indexOf('.nanard-ico:hover .nanard-tip-txt') !== -1 && css.indexOf('.nanard-tip:hover .nanard-tip-txt') === -1);
check('T28-07 positionnement des infobulles branché sur .nanard-ico', app.indexOf("closest('.nanard-ico')") !== -1 && app.indexOf("closest('.nanard-tip')") === -1);
check('T28-08 curseur normal sur la boîte (pas cursor: help)', css.indexOf('.nanard-tip.nanard-box {\n  display: flex; gap: .5rem; align-items: flex-start; cursor: default;') !== -1);

/* ---------- 2. Escalera du Nouveau bit: slots enveloppants ---------- */
check('T28-09 .bit-slot enveloppe sur écran étroit (flex-wrap)', css.indexOf('flex-wrap: wrap;\n  background: var(--bg-card); border: 1px solid var(--line); border-radius: 10px;') !== -1);
check('T28-10 .bit-slot-main peut rétrécir (flex-basis min)', css.indexOf('.bit-slot-main { flex: 1 1 12rem;') !== -1);

/* ---------- 3. Couche de resaltado alignée au scroll ---------- */
check('T28-11 métricas de fuente idénticas (textarea y hl-back)', css.indexOf('.hl-wrap textarea,\n.hl-wrap .hl-back {') !== -1 && css.indexOf('.hl-wrap textarea,\n.hl-wrap .hl-back {\n  font-family: var(--mono); font-size: .9rem; font-weight: 400; line-height: 1.55;') !== -1);
check('T28-12 padding identique en las dos capas', css.indexOf('tab-size: 8; scrollbar-gutter: stable; padding: var(--esp-1) .75rem;') !== -1);
check('T28-13 hl-back sigue posicionado detrás sin capturar eventos', css.indexOf('.hl-wrap .hl-back {\n  position: absolute; inset: 0; z-index: 0; margin: 0;') !== -1 && css.indexOf('pointer-events: none; color: transparent;') !== -1);

/* ---------- 4. Test funcional de la boîte de Nanard ---------- */
global.window = {};
require('./js/nanard.js');
check('T28-14 NANARD.box genera un bloque con clase nanard-box', typeof window.NANARD === 'object' && window.NANARD.box('prueba').indexOf('class="nanard-tip nanard-box"') !== -1);
check('T28-15 NANARD.box no genera la clase de infobulle a secas', window.NANARD.box('prueba').indexOf('class="nanard-tip"') === -1);

/* ---------- 5. Sintaxis de los módulos modificados ---------- */
var archivos = ['js/nanard.js', 'js/notebook.js', 'js/app.js'];
var sintaxisOk = true;
archivos.forEach(function (f) {
  try { new Function(leer(f)); } catch (e) { sintaxisOk = false; console.log('      sintaxis rota en ' + f + ': ' + e.message); }
});
check('T28-16 sintaxis válida en los módulos modificados', sintaxisOk);

console.log('');
if (fallos === 0) {
  console.log('TURNO 28: ' + ok + ' OK, 0 FAIL \u2014 TODO_OK === ALL OK ===');
} else {
  console.log('TURNO 28: ' + ok + ' OK, ' + fallos + ' FAIL \u2014 FALLOS DETECTADOS');
  process.exit(1);
}
