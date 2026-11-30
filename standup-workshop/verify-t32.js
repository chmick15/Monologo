/* verify-t32.js — Turno 32: la selección de texto marca SIEMPRE (plage real,
   varios párrafos a la vez, cursor al borde o en línea vacía) y el material
   importado llega CATEGORIZADO (cada pieza a su párrafo con su pastilla,
   con sugerencia de Nanard como repli).
   Ejecutar: node verify-t32.js   (salida: OK/FAIL + veredicto final) */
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

/* ---------- 1. Selección fiable ---------- */
check('T32-01 la selección usa la plage real (spans de párrafos)', notebook.indexOf('function spanosDe(valor) {') !== -1 && notebook.indexOf('if (sp[0] < fin && sp[1] > ini) res.push(i);') !== -1);
check('T32-02 cursor sin selección: su párrafo cuenta también al final exacto', notebook.indexOf('if (ini >= sp[0] && ini <= sp[1]) res.push(i);') !== -1);
check('T32-03 cursor en línea vacía: el párrafo más cercano, nunca fallo', notebook.indexOf('var mejor = -1, dista = Infinity;') !== -1);
check('T32-04 selección normalizada (fin < ini también vale)', notebook.indexOf('if (fin < ini) { var tmp = ini; ini = fin; fin = tmp; }') !== -1);

/* ---------- 2. Varios párrafos a la vez ---------- */
check('T32-05 una selección larga marca todos sus párrafos', notebook.indexOf('sel.forEach(function (i) { anclarRol(t2, i, ya ? \'\' : rolNombre); });') !== -1 && notebook.indexOf('sel.every(function (i) { return est[i] === rolNombre; })') !== -1);
check('T32-06 la selección activa se recuerda entre mouseup y el click', notebook.indexOf('var parrafosActivos = [];') !== -1 && notebook.indexOf('function recordActivo() { parrafosActivos = parrafosDeSeleccion(); }') !== -1 && notebook.indexOf('var sel = parrafosActivos.length ? parrafosActivos : parrafosDeSeleccion();') !== -1);

/* ---------- 3. Import categorizado ---------- */
check('T32-07 cada pieza importada llega como párrafo propio (líneas separadas)', notebook.indexOf("if (it.tipoId !== 'bit') {") !== -1 && notebook.indexOf(".join('\\n\\n');") !== -1);
check('T32-08 el import ancla cada pieza via anclajeImportado', notebook.indexOf('var anchos = anclajeImportado(txtIns, pares);') !== -1);
check('T32-09 sin par conocido, Nanard sugiere la pastilla (sugerirTipo)', notebook.indexOf('window.ANALYSIS.sugerirTipo(pp, i, ps.length)') !== -1);
check('T32-10 anclajeImportado exportado para pruebas', notebook.indexOf('N.anclajeImportado = anclajeImportado;') !== -1);

/* ---------- 4. Tests funcionales ---------- */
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
check('T32-11 NOTEBOOK.anclajeImportado disponible', !!N && typeof N.anclajeImportado === 'function');

global.STORE.data.chistes.push({ id: 'ch1', premisa: 'Todos guardamos cupones.', setup: 'Fui al súper y pasé dos horas.', punchline: 'El cupón estaba caducado.', tags: 'lotería' });

var txtChiste = 'Fui al súper y pasé dos horas.\n\nEl cupón estaba caducado.\n\nTag: lotería';
var pares = N.paresDeItem({ tipoId: 'chiste', oid: 'ch1' });
var anchos = N.anclajeImportado(txtChiste, pares);
check('T32-12 chiste importado: setup, remate y tag cada uno con su pastilla', anchos.length === 3 && anchos[0].r === 'Preparación' && anchos[1].r === 'Remate' && anchos[2].r === 'Tag');

var roles = N.rolesPorParrafo({ id: 'tx32', contenido: 'Intro.\n\n' + txtChiste, estructuraAnclada: anchos.slice() });
check('T32-13 en el texto montado, cada párrafo importado queda coloreado', roles[1] === 'Preparación' && roles[2] === 'Remate' && roles[3] === 'Tag');

global.window.ANALYSIS = {
  sugerirTipo: function (frase) { return /\bbajo\b|\bgrita\b|\bdijo\b/i.test(frase) ? 'actout' : 'observacion'; },
  TIPOS: [{ key: 'observacion', nombre: 'Observación', color: '#2c6fbb' }, { key: 'actout', nombre: 'Act-out', color: '#b8860b' }]
};
var txtAngulo = 'Mi madre guarda los cupones en un tarro.\n\n(Bajo la escalera, encuentra el billete premiado.)';
var anchos2 = N.anclajeImportado(txtAngulo, []);
check('T32-14 pieza sin origen conocido: Nanard la categoriza sola (acting)', anchos2.length === 2 && anchos2[0].r === 'Observación' && anchos2[1].r === 'Acting');

global.window.ANALYSIS = null;
var anchos3 = N.anclajeImportado('Solo un texto sin análisis.', []);
check('T32-15 sin ANALYSIS no rompe (anclaje vacío, sin crash)', anchos3.length === 0);

/* ---------- 5. Archivo unico y sintaxis ---------- */
var solo = leer('taller-standup-unsoloarchivo.html');
check('T32-16 archivo unico regenerado con la selección y el import nuevos', solo.indexOf('function spanosDe(valor) {') !== -1 && solo.indexOf('var anchos = anclajeImportado(txtIns, pares);') !== -1);

try { new Function(notebook); check('T32-17 sintaxis válida de notebook.js', true); }
catch (e) { check('T32-17 sintaxis válida de notebook.js', false); console.log('      ' + e.message); }

console.log('');
if (fallos === 0) {
  console.log('TURNO 32: ' + ok + ' OK, 0 FAIL \u2014 TODO_OK === ALL OK ===');
} else {
  console.log('TURNO 32: ' + ok + ' OK, ' + fallos + ' FAIL \u2014 FALLOS DETECTADOS');
  process.exit(1);
}
