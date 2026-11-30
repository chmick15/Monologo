/* verify-t35.js — Turno 35: en Mis Bits, los ejercicios del bit ayudan a crear
   (apertura, hilo/premisa y cierre, cada uno con un ejemplo construido con TUS
   chistes y con tus propias respuestas de ejercicios) y al rellenarlos el texto
   del bit actual se actualiza solo (composicion viva: apertura + chistes +
   puentes + cierre en el paso 3, con contador de palabras y minutos en vivo).
   Ejecutar: node verify-t35.js   (salida: OK/FAIL + veredicto final) */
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

/* ---------- 1. Helpers de ejercicios del bit (estaticos) ---------- */
check('T35-01 helperCardsHTML extraido y helpersUserMulti', notebook.indexOf('function helperCardsHTML(hits) {') !== -1 && notebook.indexOf('function helpersUserMulti(terminos) {') !== -1);
check('T35-02 palabrasDe extraida y usada por palabraPuente', notebook.indexOf('function palabrasDe(x) {') !== -1 && notebook.indexOf('palabrasDe(txtB).forEach') !== -1 && notebook.indexOf('var palabras = function (x)') === -1);
check('T35-03 terminosDeSlots busca en premisas y setups de la escalera', notebook.indexOf('function terminosDeSlots(slots) {') !== -1);
check('T35-04 ejemplos con TUS chistes (apertura, cierre, premisa)', notebook.indexOf('function ejemploApertura(slots) {') !== -1 && notebook.indexOf('function ejemploCierre(slots) {') !== -1 && notebook.indexOf('function ejemploPremisa(slots) {') !== -1);
check('T35-05 ejerciciosBitHTML renderiza los 3 ejercicios', notebook.indexOf('function ejerciciosBitHTML(slots, valores, terminos) {') !== -1 && notebook.indexOf("data-bit-ej=\"' + e.k + '\"") !== -1 && notebook.indexOf("k: 'apertura'") !== -1 && notebook.indexOf("k: 'premisa'") !== -1 && notebook.indexOf("k: 'cierre'") !== -1);
check('T35-06 ejerciciosBitHTML exportada', notebook.indexOf('N.ejerciciosBitHTML = ejerciciosBitHTML;') !== -1);

/* ---------- 2. Composicion viva del bit actual ---------- */
check('T35-07 el builder muestra los ejercicios', notebook.indexOf('ejerciciosBitHTML(slots, ejerciciosBit, terminosDeSlots(slots))') !== -1);
check('T35-08 textoBitCompuesto junta apertura, chistes, puentes y cierre', notebook.indexOf('function textoBitCompuesto() {') !== -1 && notebook.indexOf("if ((ejerciciosBit.apertura || '').trim()) partes.push(ejerciciosBit.apertura.trim());") !== -1 && notebook.indexOf("if ((ejerciciosBit.cierre || '').trim()) partes.push(ejerciciosBit.cierre.trim());") !== -1);
check('T35-09 escribir un ejercicio o puente actualiza el texto del bit', notebook.indexOf('if (ta || ej) actualizarTextoBit();') !== -1);
check('T35-10 la premisa del ejercicio llega al campo Premisa del bit', notebook.indexOf("if (k === 'premisa') {") !== -1 && notebook.indexOf('pm.value = ej.value;') !== -1);
check('T35-11 montar usa la misma composicion', notebook.indexOf('var texto = textoBitCompuesto();') !== -1);
check('T35-12 estado en vivo con palabras y minutos', notebook.indexOf("'Texto del bit actualizado: '") !== -1 && notebook.indexOf('#bit-ej-status') !== -1);

/* ---------- 3. CSS ---------- */
check('T35-13 estilos de los ejercicios del bit', styles.indexOf('.bit-ejercicios') !== -1 && styles.indexOf('.bit-ej-grid') !== -1 && styles.indexOf('.bit-ej-ejemplo') !== -1 && styles.indexOf('#bit-ej-status') !== -1);

/* ---------- 4. Tests funcionales (con stubs) ---------- */
global.window = { NANARD: { box: function (t) { return '<div class="nanard-tip">' + String(t) + '</div>'; } } };
global.STORE = {
  data: { ideas: [], chistes: [], bits: [], ejercicios: {} },
  getEx: function (id) {
    if (!this.data.ejercicios[id]) this.data.ejercicios[id] = { borrador: {}, respuestas: [], favorito: false, notas: '' };
    return this.data.ejercicios[id];
  }
};
global.UTIL = { esc: function (x) { return String(x); }, words: function () { return 0; }, debounce: function (f) { return f; }, toast: function () {}, fmtDate: function () { return ''; }, nowISO: function () { return ''; } };
global.document = { querySelectorAll: function () { return []; }, createElement: function () { return { style: {} }; } };

require('./js/notebook.js');
var N = window.NOTEBOOK;

check('T35-14 palabrasDe saca palabras de mas de 3 letras', N.palabrasDe('El buz\u00f3n de casa, s\u00ed.')[0] === 'buz\u00f3n');

var slots = [{ id: 'chA', label: 'Chiste A', texto: 'Mi madre guarda los cupones.\n\nEl cup\u00f3n estaba caducado.' }, { id: 'chB', label: 'Chiste B', texto: 'Fui a echar la carta.\n\nEl buz\u00f3n se trag\u00f3 la carta.' }];
global.STORE.data.chistes.push({ id: 'chA', premisa: 'Mi familia no tira nada', setup: 'Mi madre guarda los cupones de la loter\u00eda en un tarro', punchline: 'El cup\u00f3n estaba caducado', tags: '' });
global.STORE.data.chistes.push({ id: 'chB', premisa: 'El buz\u00f3n es el enemigo', setup: 'Fui a echar la carta del buz\u00f3n de casa', punchline: 'El buz\u00f3n se trag\u00f3 la carta', tags: '' });

check('T35-15 ejemploApertura usa el setup real del chiste 1', N.ejemploApertura(slots).indexOf('Mi madre guarda los cupones') !== -1);
check('T35-16 ejemploCierre usa el remate real y sugiere callback', N.ejemploCierre(slots).indexOf('El buz\u00f3n se trag\u00f3 la carta') !== -1 && N.ejemploCierre(slots).indexOf('El cup\u00f3n estaba caducado') !== -1);
check('T35-17 ejemploPremisa usa las premisas de TUS chistes', N.ejemploPremisa(slots).indexOf('Mi familia no tira nada') !== -1 && N.ejemploPremisa(slots).indexOf('El buz\u00f3n es el enemigo') !== -1);

var html = N.ejerciciosBitHTML(slots, { apertura: 'Entra directo.' }, ['cupones']);
check('T35-18 los 3 textareas de ejercicio en el HTML', (html.match(/data-bit-ej="/g) || []).length === 3);
check('T35-19 el valor guardado reaparece tras re-render', html.indexOf('Entra directo.') !== -1);
check('T35-20 ejemplo visible con TUS chistes', html.indexOf('bit-ej-ejemplo') !== -1 && html.indexOf('Mi madre guarda los cupones') !== -1);
check('T35-21 sin respuestas de ejercicios no hay helpers', html.indexOf('helpers-user') === -1);

global.window.RENDER = { allExercises: function () { return [{ ex: { id: 'ex1', titulo: 'Ex cupones' }, ctx: 'modulo', padre: { titulo: 'M\u00f3dulo X' } }]; } };
var ex = global.STORE.getEx('ex1');
ex.respuestas.push({ fecha: '2026-01-01', campos: { respuesta: 'Los cupones de la loter\u00eda guardados en un tarro de galletas.' }, eval: {}, notas: '' });
var html2 = N.ejerciciosBitHTML(slots, {}, ['cupones']);
check('T35-22 tus respuestas de ejercicios aparecen en el bit', html2.indexOf('Tus ejemplos escritos') !== -1 && html2.indexOf('Los cupones de la loter\u00eda guardados') !== -1);

/* ---------- 5. Archivo unico y sintaxis ---------- */
var solo = leer('taller-standup-unsoloarchivo.html');
check('T35-23 archivo unico regenerado con los ejercicios del bit', solo.indexOf('bit-ejercicios') !== -1 && solo.indexOf('ejerciciosBitHTML') !== -1 && solo.indexOf('textoBitCompuesto') !== -1);

try { new Function(notebook); check('T35-24 sintaxis v\u00e1lida de notebook.js', true); }
catch (e) { check('T35-24 sintaxis v\u00e1lida de notebook.js', false); console.log('      ' + e.message); }

console.log('');
if (fallos === 0) {
  console.log('TURNO 35: ' + ok + ' OK, 0 FAIL \u2014 TODO_OK === ALL OK ===');
} else {
  console.log('TURNO 35: ' + ok + ' OK, ' + fallos + ' FAIL \u2014 FALLOS DETECTADOS');
  process.exit(1);
}
