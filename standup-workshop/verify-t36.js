/* verify-t36.js — Turno 36: Mis Bits se reorganiza alrededor de la escalera y
   de las transiciones: la "4 · Escalada de remates y cierre" se convierte en
   "La escalada de tus chistes y el cierre", con la escalada VISIBLE y VIVA
   (una fila por chiste con barra de tension, remate real y consejo de Nanard
   que sube/baja/se queda igual) tanto en la escalera (paso 1) como en el paso 4,
   actualizada al anadir chistes y al cambiar tensiones.
   Ejecutar: node verify-t36.js   (salida: OK/FAIL + veredicto final) */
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
var styles = leer('styles.css');

/* ---------- 1. Motor de la escalada visible ---------- */
check('T36-01 escaladaHTML + estadoEscalada + export', notebook.indexOf('function estadoEscalada(prev, actual) {') !== -1 && notebook.indexOf('function escaladaHTML(slots, conAviso) {') !== -1 && notebook.indexOf('N.escaladaHTML = escaladaHTML;') !== -1);
check('T36-02 cada fila muestra remate real, barra y consejo', notebook.indexOf("var rem = (c && c.punchline) || (String(sl.texto || '').split('\\n').filter(Boolean).pop() || sl.label);") !== -1 && notebook.indexOf('bit-esc-bar') !== -1 && notebook.indexOf('Baja: el remate m\\u00e1s fuerte se queda para el final.') !== -1);
check('T36-03 aviso cuando el remate mas fuerte no esta al final', notebook.indexOf('no est\\u00e1 al final: el cierre paga el mejor remate.') !== -1);
check('T36-04 version compacta sin aviso para el paso 4', notebook.indexOf("if (!conAviso) return cab + '<div class=\"bit-esc-lista\">' + rows + '</div>';") !== -1);

/* ---------- 2. La escalada vive en la escalera y en el paso 4 ---------- */
check('T36-05 la escalada visual esta en la escalera, antes de los ejercicios', notebook.indexOf("'<div id=\"bit-escalada-bit\"></div>' +") !== -1 && notebook.indexOf('<div id="bit-escalada-bit"></div>') < notebook.indexOf('ejerciciosBitHTML(slots, ejerciciosBit, terminosDeSlots(slots))'));
check('T36-06 el paso 4 muestra la escalada de TUS chistes en vivo', notebook.indexOf("'<div id=\"bit-escalada-res\"></div>' +") !== -1);
check('T36-07 refrescarEscalada actualiza los dos sitios', notebook.indexOf("if (inB) inB.innerHTML = escaladaHTML(slots, true);") !== -1 && notebook.indexOf("if (res) res.innerHTML = escaladaHTML(slots, false);") !== -1);
check('T36-08 renderBuilder refresca la escalada (anadir, ordenar, cortar)', notebook.indexOf('builder.innerHTML = html;\n      refrescarEscalada();') !== -1);
check('T36-09 cambiar la tension actualiza la escalada en vivo', notebook.indexOf("tension = parseInt(sel.value, 10); refrescarEscalada(); }") !== -1);
check('T36-10 llamada inicial (el paso 4 guia desde el principio)', notebook.indexOf('actualizarTextoBit();\n    });\n    refrescarEscalada();') !== -1);

/* ---------- 3. Fieldset 4 reorganizado ---------- */
check('T36-11 nueva leyenda del paso 4', notebook.indexOf('4 \u00b7 La escalada de tus chistes y el cierre') !== -1 && notebook.indexOf('4 \u00b7 Escalada de remates y cierre</legend>') === -1);
check('T36-12 el paso 4 explica donde se escriben las transiciones', notebook.indexOf('Las transiciones se escriben all') !== -1 && notebook.indexOf('recogen el remate anterior y abren la escena siguiente sin explicar el chiste') !== -1);

/* ---------- 4. CSS ---------- */
check('T36-13 estilos de la escalada visible', styles.indexOf('.bit-esc-row') !== -1 && styles.indexOf('.bit-esc-bar.on') !== -1 && styles.indexOf('.bit-esc-est.baja') !== -1 && styles.indexOf('.bit-esc-est.igual') !== -1);

/* ---------- 5. Tests funcionales (con stubs) ---------- */
global.window = { NANARD: { box: function (t) { return '<div class="nanard-tip">' + String(t) + '</div>'; } } };
global.STORE = { data: { ideas: [], chistes: [], bits: [] } };
global.UTIL = { esc: function (x) { return String(x); }, words: function () { return 0; }, debounce: function (f) { return f; }, toast: function () {}, fmtDate: function () { return ''; }, nowISO: function () { return ''; } };
global.document = { querySelectorAll: function () { return []; }, createElement: function () { return { style: {} }; } };

require('./js/notebook.js');
var N = window.NOTEBOOK;

check('T36-14 sin chistes: mensaje guia', N.escaladaHTML([], true).indexOf('A\u00f1ade chistes a la escalera') !== -1);

global.STORE.data.chistes.push({ id: 'chA', premisa: 'Premisa A', setup: 'Setup A', punchline: 'El cup\u00f3n estaba caducado', tags: '' });
global.STORE.data.chistes.push({ id: 'chB', premisa: 'Premisa B', setup: 'Setup B', punchline: 'El buz\u00f3n se trag\u00f3 la carta', tags: '' });
var slots = [{ id: 'chA', label: 'Chiste A', texto: 'Setup A.\n\nEl cup\u00f3n estaba caducado.', tension: 3 }, { id: 'chB', label: 'Chiste B', texto: 'Setup B.\n\nEl buz\u00f3n se trag\u00f3 la carta.', tension: 5 }];

var completa = N.escaladaHTML(slots, true);
check('T36-15 una fila por chiste con su remate real', (completa.match(/bit-esc-row/g) || []).length === 2 && completa.indexOf('El cup\u00f3n estaba caducado') !== -1 && completa.indexOf('El buz\u00f3n se trag\u00f3 la carta') !== -1);
check('T36-16 barra de tension de 5 marcas por fila', (completa.match(/bit-esc-bars/g) || []).length === 2 && completa.indexOf('bit-esc-bar on') !== -1);
check('T36-17 escalada correcta: consejo positivo y sin aviso de fallo', completa.indexOf('Sube: la tensi\u00f3n crece.') !== -1 && completa.indexOf('Escalada vista con TUS chistes') !== -1 && completa.indexOf('no est\u00e1 al final') === -1);

var slotsMal = [{ id: 'chA', label: 'Chiste A', texto: 'x', tension: 5 }, { id: 'chB', label: 'Chiste B', texto: 'y', tension: 2 }];
var mala = N.escaladaHTML(slotsMal, true);
check('T36-18 remate fuerte no al final: aviso y fila marcada', mala.indexOf('no est\u00e1 al final') !== -1 && mala.indexOf('Baja: el remate m\u00e1s fuerte se queda para el final.') !== -1 && mala.indexOf('bit-esc-est baja') !== -1);

var igual = N.escaladaHTML([{ id: 'chA', label: 'A', texto: 'x', tension: 3 }, { id: 'chB', label: 'B', texto: 'y', tension: 3 }], true);
check('T36-19 mismo nivel marcado', igual.indexOf('bit-esc-est igual') !== -1 && igual.indexOf('Mismo nivel: sube un punto, o es tu remate final.') !== -1);

check('T36-20 version compacta sin box de Nanard', N.escaladaHTML(slots, false).indexOf('nanard-tip') === -1 && N.escaladaHTML(slots, false).indexOf('El buz\u00f3n se trag\u00f3 la carta') !== -1);
check('T36-21 sin punchline usa la ultima linea del texto del slot', N.escaladaHTML([{ id: 'nope', label: 'Chiste Z', texto: 'linea uno.\n\nlinea dos final.', tension: 2 }], false).indexOf('linea dos final.') !== -1);

/* ---------- 6. Archivo unico y sintaxis ---------- */
var solo = leer('taller-standup-unsoloarchivo.html');
check('T36-22 archivo unico regenerado con la escalada viva', solo.indexOf('bit-escalada-bit') !== -1 && solo.indexOf('bit-escalada-res') !== -1 && solo.indexOf('function escaladaHTML') !== -1);

try { new Function(notebook); check('T36-23 sintaxis v\u00e1lida de notebook.js', true); }
catch (e) { check('T36-23 sintaxis v\u00e1lida de notebook.js', false); console.log('      ' + e.message); }

console.log('');
if (fallos === 0) {
  console.log('TURNO 36: ' + ok + ' OK, 0 FAIL \u2014 TODO_OK === ALL OK ===');
} else {
  console.log('TURNO 36: ' + ok + ' OK, ' + fallos + ' FAIL \u2014 FALLOS DETECTADOS');
  process.exit(1);
}
