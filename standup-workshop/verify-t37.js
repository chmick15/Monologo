/* verify-t37.js — Turno 37: remodelaje completo de la creacion de bits en
   Mis Bits: flujo en 5 pasos (1 Nombra el bit, 2 Crea la escalera, 3 Texto
   montado, 4 Escalada y cierre, 5 Guardar), secciones A-D en el builder
   (escalera con tension, escalada de remates, ejercicios del bit, puentes)
   y EDICION COMPLETA de los bits existentes (editarBitCompleto restaura
   escalera, puentes y ejerciciosBit persistidos, con aviso de Nanard y
   boton para salir sin guardar).
   Ejecutar: node verify-t37.js   (salida: OK/FAIL + veredicto final) */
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
var store = leer('js/store.js');

/* ---------- 1. Flujo renombrado en 5 pasos ---------- */
check('T37-01 summary del formulario con id bit-resumen', notebook.indexOf('<summary id="bit-resumen">+ Añadir un bit</summary>') !== -1);
check('T37-02 banner de edicion bit-edit-aviso en el formulario', notebook.indexOf("'<div id=\"bit-edit-aviso\"></div>' +") !== -1);
check('T37-03 camino de Nanard en 5 pasos', notebook.indexOf('Camino: nombra el bit y su premisa (1), crea la escalera con tus chistes y sus puentes (2), monta y afina el texto (3), cierra con callbacks y frase final (4) y guarda (5).') !== -1);
check('T37-04 leyenda paso 1: Nombra el bit', notebook.indexOf('1 \\u00b7 Nombra el bit: persona, t\\u00edtulo y premisa') !== -1);
check('T37-05 leyenda paso 2: Crea la escalera con tus chistes', notebook.indexOf('2 \\u00b7 Crea la escalera con tus chistes</legend>') !== -1);
check('T37-06 leyenda paso 3: El texto del bit, ya montado', notebook.indexOf('3 \\u00b7 El texto del bit, ya montado</legend>') !== -1);
check('T37-07 el textarea bit-transiciones desaparece del flujo', notebook.indexOf('bit-transiciones') === -1);

/* ---------- 2. Secciones A-D del builder ---------- */
check('T37-08 A: la escalera en orden y con tension', notebook.indexOf('A \\u00b7 La escalera: tus chistes, en orden y con tensi\\u00f3n') !== -1);
check('T37-09 B: la escalada de remates con TUS chistes', notebook.indexOf('B \\u00b7 La escalada de remates, con TUS chistes') !== -1);
check('T37-10 C: ejercicios del bit que actualizan el texto', notebook.indexOf('C \\u00b7 Ejercicios del bit: escr\\u00edbelos y el texto se actualiza') !== -1);
check('T37-11 D: puentes entre cada par de chistes, con box de Nanard', notebook.indexOf('D \\u00b7 Las transiciones: un puente entre cada par de chistes') !== -1 && notebook.indexOf('haz que el p\\u00fablico no note la costura') !== -1);
check('T37-12 hint de montar actualizado (sin transiciones)', notebook.indexOf('lo afinas: ritmo, notas y cierre.') !== -1 && notebook.indexOf('lo afinas: transiciones, notas, cierre.') === -1);

/* ---------- 3. Edicion completa de bits existentes ---------- */
check('T37-13 estado de edicion bitEditId + refrescarEditAviso + editarBitCompleto', notebook.indexOf('var bitEditId = \'\';') !== -1 && notebook.indexOf('function refrescarEditAviso() {') !== -1 && notebook.indexOf('function editarBitCompleto(b) {') !== -1);
check('T37-14 banner de edicion con boton Salir sin guardar', notebook.indexOf('Est\\u00e1s editando el bit') !== -1 && notebook.indexOf('data-bit-edit-cancel>Salir sin guardar</button>') !== -1);
check('T37-15 summary y boton cambian en modo edicion', notebook.indexOf("sm.textContent = 'Editando el bit: '") !== -1 && notebook.indexOf("bt.textContent = 'Guardar cambios del bit';") !== -1);
check('T37-16 cancel restaura el modo creacion', notebook.indexOf("if (cb) cb.addEventListener('click', function () { bitEditId = ''; slots = []; puentes = {}; ejerciciosBit = {}; renderBuilder(); refrescarEditAviso(); });") !== -1);
check('T37-17 editarBitCompleto restaura escalera, puentes y ejercicios', notebook.indexOf('slots = (b.escalera || []).map') !== -1 && notebook.indexOf('(b.puentes || []).forEach') !== -1 && notebook.indexOf('Object.keys(b.ejerciciosBit || {})') !== -1);
check('T37-18 boton Editar el bit completo en las cartas + bind', notebook.indexOf('Editar completo (escalera y puentes)</button>') !== -1 && notebook.indexOf("card.querySelector('[data-bit-full]').addEventListener('click'") !== -1);

/* ---------- 4. Guardado: escalera, puentes y ejercicios persisten ---------- */
check('T37-19 campos de guardado con escalera, puentes y ejerciciosBit', notebook.indexOf('escalera: slots.map(function (sl) { return { id: sl.id, label: sl.label, texto: sl.texto, tension: sl.tension }; })') !== -1 && notebook.indexOf('puentes: slots.slice(0, -1).map') !== -1 && notebook.indexOf('ejerciciosBit: ejerciciosBit') !== -1);
check('T37-20 guardar distingue edicion de creacion', notebook.indexOf('if (eraEdicion) { STORE.updateBit(bitEditId, campos); } else { STORE.addBit(campos); }') !== -1);
check('T37-21 addBit persiste las nuevas claves', store.indexOf('escalera: obj.escalera || [], puentes: obj.puentes || [], ejerciciosBit: obj.ejerciciosBit || {},') !== -1);

/* ---------- 5. Tests funcionales (con stubs) ---------- */
global.window = { NANARD: { box: function (t) { return '<div class="nanard-tip">' + String(t) + '</div>'; } } };
global.STORE = { data: { ideas: [], chistes: [], bits: [] } };
global.UTIL = { esc: function (x) { return String(x); }, words: function () { return 0; }, debounce: function (f) { return f; }, toast: function () {}, fmtDate: function () { return ''; }, nowISO: function () { return ''; } };
global.document = { querySelectorAll: function () { return []; }, createElement: function () { return { style: {} }; } };

require('./js/notebook.js');
var N = window.NOTEBOOK;

global.STORE.data.chistes.push({ id: 'chA', premisa: 'Premisa A', setup: 'Setup A', punchline: 'El cupón estaba caducado', tags: '' });
global.STORE.data.chistes.push({ id: 'chB', premisa: 'Premisa B', setup: 'Setup B', punchline: 'El buzón se tragó la carta', tags: '' });
var slots = [{ id: 'chA', label: 'Chiste A', texto: 'Setup A.\n\nEl cupón estaba caducado.', tension: 3 }, { id: 'chB', label: 'Chiste B', texto: 'Setup B.\n\nEl buzón se tragó la carta.', tension: 5 }];

check('T37-22 la escalada sigue viva en el builder (B)', N.escaladaHTML(slots, true).indexOf('Escalada vista con TUS chistes') !== -1 && N.escaladaHTML(slots, true).indexOf('El cupón estaba caducado') !== -1);
check('T37-23 la escalada compacta sigue en el paso 4', N.escaladaHTML(slots, false).indexOf('nanard-tip') === -1 && N.escaladaHTML(slots, false).indexOf('El buzón se tragó la carta') !== -1);
check('T37-24 el builder sin chistes guia al usuario', N.escaladaHTML([], true).indexOf('Añade chistes a la escalera') !== -1);

/* ---------- 6. Archivo unico y sintaxis ---------- */
var solo = leer('taller-standup-unsoloarchivo.html');
check('T37-25 archivo unico regenerado con el remodelaje', solo.indexOf('bit-edit-aviso') !== -1 && solo.indexOf('Editar completo (escalera y puentes)') !== -1 && solo.indexOf('bit-transiciones') === -1 && solo.indexOf('function editarBitCompleto') !== -1);

try { new Function(notebook); check('T37-26 sintaxis valida de notebook.js', true); }
catch (e) { check('T37-26 sintaxis valida de notebook.js', false); console.log('      ' + e.message); }

console.log('');
if (fallos === 0) {
  console.log('TURNO 37: ' + ok + ' OK, 0 FAIL — TODO_OK === ALL OK ===');
} else {
  console.log('TURNO 37: ' + ok + ' OK, ' + fallos + ' FAIL — FALLOS DETECTADOS');
  process.exit(1);
}
