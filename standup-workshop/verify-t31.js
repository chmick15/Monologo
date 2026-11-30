/* verify-t31.js — Turno 31: las pastillas del editor se cambian desde el panel
   "Cómo está construido el texto" (desplegable por párrafo con su chip de color),
   la barra de pastillas recuerda el párrafo activo y todo queda anclado al TEXTO.
   Ejecutar: node verify-t31.js   (salida: OK/FAIL + veredicto final) */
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

var notebook = leer('js/notebook.js');

/* ---------- 1. El panel "Cómo está construido" manda: desplegable por párrafo ---------- */
var iComp = notebook.indexOf('function composicionHTML(t) {');
var iNanard = notebook.indexOf('function estructuraNanardHTML(t) {');
check('T31-01 composicionHTML existe y va antes del box de Nanard', iComp !== -1 && iNanard !== -1 && iComp < iNanard);
var cuerpoComp = iComp !== -1 ? notebook.slice(iComp, iNanard) : '';
check('T31-02 cada parrafo del panel lleva su desplegable data-est-i', cuerpoComp.indexOf('<select class="comp-select" data-est-i="') !== -1);
check('T31-03 el desplegable se prellena con la pastilla actual', cuerpoComp.indexOf("(rol === r ? ' selected' : '')") !== -1);
check('T31-04 el desplegable ofrece todos los ROLES', cuerpoComp.indexOf('+ ROLES.map(function (r) {') !== -1 && cuerpoComp.indexOf("(r || 'Sin marcar')") !== -1);
check('T31-05 cada parrafo muestra su chip de color (codigo de colores visible)', cuerpoComp.indexOf('<span class="comp-chip pastilla-chip') !== -1 && cuerpoComp.indexOf("' style=\"background:' + col + '\"'") !== -1);
check('T31-06 cada parrafo se numera y muestra su texto', cuerpoComp.indexOf('<span class="estr-num">') !== -1 && cuerpoComp.indexOf('<span class="comp-txt">') !== -1);

/* ---------- 2. Código muerto retirado ---------- */
check('T31-07 estructHTML (muerto desde el Turno 24) retirado', notebook.indexOf('function estructHTML') === -1);
check('T31-08 vistaFinalHTML (muerta desde el Turno 24) retirada', notebook.indexOf('function vistaFinalHTML') === -1);

/* ---------- 3. El change del panel sigue conectado y persiste anclado al texto ---------- */
check('T31-09 change delegado sobre #comp-wrap para los selects', notebook.indexOf("wrap.addEventListener('change', function (ev) {") !== -1 && notebook.indexOf("ev.target.closest('[data-est-i]')") !== -1);
check('T31-10 el cambio persiste via anclarRol y repinta capa y panel', notebook.indexOf("anclarRol(t2, parseInt(sel.getAttribute('data-est-i'), 10), sel.value)") !== -1 && /anclarRol\(t2, parseInt\(sel\.getAttribute\('data-est-i'\), 10\), sel\.value\);\s*\n\s*refrescarConstruido\(\);\s*\n\s*pintaHl\(\);/.test(notebook));

/* ---------- 4. La barra de pastillas recuerda el parrafo activo ---------- */
check('T31-11 la seleccion se recuerda (parrafosActivos)', notebook.indexOf('var parrafosActivos = [];') !== -1 && notebook.indexOf('parrafosActivos = parrafosDeSeleccion();') !== -1);
check('T31-12 el click de pastilla usa la seleccion recordada', notebook.indexOf('var sel = parrafosActivos.length ? parrafosActivos : parrafosDeSeleccion();') !== -1);
check('T31-13 el parrafo activo se sigue en mouseup, keyup, focus, click e input', notebook.indexOf("contenido.addEventListener('focus', recordActivo);") !== -1 && notebook.indexOf("contenido.addEventListener('click', recordActivo);") !== -1 && notebook.indexOf("contenido.addEventListener('input', recordActivo);") !== -1 && /contenido\.addEventListener\('mouseup', function \(\) \{ recordActivo\(\); pintarSugerencia\(\); \}\);/.test(notebook));

/* ---------- 5. Tests funcionales (anclaje al TEXTO) ---------- */
global.window = {};
global.STORE = {
  data: { ideas: [], chistes: [], bits: [] },
  saveTexto: function () {},
  registrarUsoTexto: function () {}
};
global.UTIL = { esc: function (x) { return String(x); }, words: function () { return 0; }, debounce: function (f) { return f; }, toast: function () {}, fmtDate: function () { return ''; }, nowISO: function () { return ''; } };
global.document = { querySelectorAll: function () { return []; }, createElement: function () { return { style: {} }; } };

require('./js/notebook.js');
var N = window.NOTEBOOK;

var remateTxt = 'El cupón estaba caducado.';
var t = {
  id: 'tx31',
  contenido: 'Fui al súper y pasé dos horas.\n\n' + remateTxt,
  estructuraAnclada: [{ t: remateTxt, r: 'Remate' }]
};
var roles = N.rolesPorParrafo(t);
check('T31-14 la pastilla del remate cae sobre su parrafo', roles[0] === '' && roles[1] === 'Remate');

t.contenido = remateTxt + '\n\nFui al súper y pasé dos horas.';
roles = N.rolesPorParrafo(t);
check('T31-15 reordenar parrafos: la pastilla sigue al TEXTO, no a la posicion', roles[0] === 'Remate' && roles[1] === '');

t.contenido = 'Fui al súper y pasé dos horas.\n\n' + remateTxt + ' Jajaja.';
roles = N.rolesPorParrafo(t);
check('T31-16 editar el parrafo (añadir palabras): la pastilla sigue anclada', roles[1] === 'Remate');

/* ---------- 6. Archivo unico y sintaxis ---------- */
var solo = leer('taller-standup-unsoloarchivo.html');
check('T31-17 archivo unico regenerado con el panel nuevo', solo.indexOf('<select class="comp-select" data-est-i="') !== -1 && solo.indexOf('parrafosActivos.length ? parrafosActivos : parrafosDeSeleccion();') !== -1 && solo.indexOf('function estructHTML') === -1);
check('T31-18 el CSS del panel nuevo esta en el archivo unico', solo.indexOf('.comp-cab {') !== -1 && solo.indexOf('.comp-select {') !== -1);

try { new Function(notebook); check('T31-19 sintaxis válida de notebook.js', true); }
catch (e) { check('T31-19 sintaxis válida de notebook.js', false); console.log('      ' + e.message); }

console.log('');
if (fallos === 0) {
  console.log('TURNO 31: ' + ok + ' OK, 0 FAIL \u2014 TODO_OK === ALL OK ===');
} else {
  console.log('TURNO 31: ' + ok + ' OK, ' + fallos + ' FAIL \u2014 FALLOS DETECTADOS');
  process.exit(1);
}
