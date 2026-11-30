/* verify-t30.js — Turno 30: asignar pastillas desde el panel "Cómo está
   construido" (los selects data-est-i estaban sin conectar) y bloques de
   material importado que nacen con sus pastillas (colores visibles).
   Ejecutar: node verify-t30.js   (salida: OK/FAIL + veredicto final) */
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

/* ---------- 1. Selects de pastilla conectados (delegacion en #comp-wrap) ---------- */
check('T30-01 change delegado sobre #comp-wrap', notebook.indexOf("wrap.addEventListener('change', function (ev) {") !== -1);
check('T30-02 el change ataca los selects data-est-i', notebook.indexOf("ev.target.closest('[data-est-i]')") !== -1);
check('T30-03 el cambio de rol persiste via anclarRol', notebook.indexOf("anclarRol(t2, parseInt(sel.getAttribute('data-est-i'), 10), sel.value)") !== -1);
check('T30-04 tras cambiar la pastilla se repinta el editor', /anclarRol\(t2, parseInt\(sel\.getAttribute\('data-est-i'\), 10\), sel\.value\);\s*\n\s*refrescarConstruido\(\);\s*\n\s*pintaHl\(\);/.test(notebook));

/* ---------- 2. Material importado con pastillas (codigo de colores) ---------- */
check('T30-05 el import calcula las pastillas del bloque (paresDeItem)', notebook.indexOf('var pares = paresDeItem(it);') !== -1);
check('T30-06 el import ancla las pastillas y las persiste', notebook.indexOf('t2.estructuraAnclada = (t2.estructuraAnclada || []).concat(anchos);') !== -1 && notebook.indexOf("STORE.saveTexto(t2.id, { estructuraAnclada: t2.estructuraAnclada, estructura: rolesPorParrafo(t2) })") !== -1);
check('T30-07 el import repinta capa y composicion', /refrescarConstruido\(\);\s*\n\s*pintaHl\(\);\s*\n\s*\}\);\s*\n\s*\}\);\s*\n\s*\}\s*\n\s*function insertarEnCursor/.test(notebook));
check('T30-08 chistes importados: remate y tag reconocidos', notebook.indexOf("if (c.punchline) pares.push({ txt: c.punchline, rol: 'Remate' });") !== -1 && notebook.indexOf("pares.push({ txt: 'Tag: ' + c.tags, rol: 'Tag' });") !== -1);
check('T30-09 ideas importadas: observacion y premisa reconocidas', notebook.indexOf("pares.push({ txt: i2.idea || i2.observacion, rol: 'Observación' });") !== -1);
check('T30-10 bits importados: remates extra y tags del bit reconocidos', notebook.indexOf("pares.push({ txt: l, rol: 'Remate' });") >= 0 && notebook.indexOf("pares.push({ txt: l, rol: 'Tag' });") >= 0);

/* ---------- 3. Tests funcionales ---------- */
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
check('T30-11 NOTEBOOK expone paresDeItem', !!N && typeof N.paresDeItem === 'function');

var chisteTxt = 'Fui al super y pasé dos horas.\nEl cupón estaba caducado.\nTag: cupones';
global.STORE.data.chistes.push({ id: 'ch1', premisa: 'Todos guardamos cupones.', setup: 'Fui al super y pasé dos horas.', punchline: 'El cupón estaba caducado.', tags: 'lotería' });
var pares = N.paresDeItem({ tipoId: 'chiste', oid: 'ch1' });
check('T30-12 paresDeItem(chiste): remate primero', pares.length >= 3 && pares[0].rol === 'Remate' && pares[0].txt === 'El cupón estaba caducado.');

var t = {
  id: 'tx30',
  contenido: 'Intro del show.\n\n' + chisteTxt,
  estructuraAnclada: N.estructuraDesdeTexto(chisteTxt, pares)
};
var roles = N.rolesPorParrafo(t);
check('T30-13 bloque importado: el parrafo del remate queda coloreado', roles[1] === 'Remate');
check('T30-14 bloque importado: lo que ya habia sigue sin marcar', roles[0] === '' && t.estructuraAnclada.every(function (a) { return a.t.indexOf('Intro') === -1; }));

global.STORE.data.bits.push({ id: 'b1', origenChiste: 'ch1', texto: chisteTxt, punchlines: 'Segundo remate del bit.', tags: '' });
var paresBit = N.paresDeItem({ tipoId: 'bit', oid: 'b1' });
check('T30-15 paresDeItem(bit): remate del chiste + punchlines extra', paresBit.filter(function (p) { return p.rol === 'Remate'; }).length === 2);

/* ---------- 4. Sintaxis ---------- */
try { new Function(notebook); check('T30-16 sintaxis válida de notebook.js', true); }
catch (e) { check('T30-16 sintaxis válida de notebook.js', false); console.log('      ' + e.message); }

console.log('');
if (fallos === 0) {
  console.log('TURNO 30: ' + ok + ' OK, 0 FAIL \u2014 TODO_OK === ALL OK ===');
} else {
  console.log('TURNO 30: ' + ok + ' OK, ' + fallos + ' FAIL \u2014 FALLOS DETECTADOS');
  process.exit(1);
}
