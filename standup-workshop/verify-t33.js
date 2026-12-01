/* verify-t33.js — Turno 33: el panel "Cómo está construido el texto" y todas
   las vías de pastillas trabajan sobre el CONTENIDO VIVO de la textarea (lo
   escrito o importado sin guardar ya es categorizable y muestra sus pastillas,
   incluidos Remate y Tag de lo importado), y los checkboxes de Personalidad
   se pueden marcar siempre (nunca desactivados).
   Ejecutar: node verify-t33.js   (salida: OK/FAIL + veredicto final) */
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

/* ---------- 1. Contenido vivo en todas las vías del editor ---------- */
check('T33-01 textoVivo copia el texto con el contenido real de la textarea', notebook.indexOf('function textoVivo() {') !== -1 && notebook.indexOf('live.contenido = contenido.value;') !== -1);
check('T33-02 la capa de color usa el contenido vivo', /function estructuraActual\(\) \{\s*\n\s*var t2 = textoVivo\(\);/.test(notebook));
check('T33-03 el panel pinta el contenido vivo (lo escrito sin guardar aparece)', /function refrescarConstruido\(\) \{\s*\n\s*var t2 = textoVivo\(\);/.test(notebook));
check('T33-04 el desplegable del panel ancla sobre el contenido vivo', /var t2 = textoVivo\(\);\s*\n\s*if \(!t2\) return;\s*\n\s*anclarRol\(t2, parseInt\(sel\.getAttribute\('data-est-i'\), 10\), sel\.value\);/.test(notebook));
check('T33-05 la barra de pastillas trabaja sobre el contenido vivo', /var t2 = textoVivo\(\);\s*\n\s*if \(!t2\) return;\s*\n\s*var est = rolesPorParrafo\(t2\);/.test(notebook));
check('T33-06 el import ancla sobre el contenido vivo', /STORE\.registrarUsoTexto\(id, it\.tipoId, it\.oid\);\s*\n\s*var t2 = textoVivo\(\);/.test(notebook));

/* ---------- 2. Checkboxes de Personalidad siempre marcables ---------- */
check('T33-07 los rasgos nunca van desactivados', notebook.indexOf("(v ? '' : ' disabled')") === -1 && notebook.indexOf('data-rasgo=') !== -1);
check('T33-08 el aviso (sin rellenar en Mis personajes) se conserva', notebook.indexOf('(sin rellenar en Mis personajes)') !== -1);
check('T33-09 marcar un rasgo lo guarda en el texto', notebook.indexOf("cb.addEventListener('change', function () { STORE.saveTexto(id, { personaRasgos: rasgosMarcados() }); });") !== -1);

/* ---------- 3. Tests funcionales (import con Remate/Tag ya pastillado) ---------- */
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

global.STORE.data.chistes.push({ id: 'ch33', premisa: 'Premisa treinta y tres.', setup: 'Setup treinta y tres.', punchline: 'Remate treinta y tres.', tags: 't33' });
var txt = 'Setup treinta y tres.\n\nRemate treinta y tres.\n\nTag: t33';
var anchos = N.anclajeImportado(txt, N.paresDeItem({ tipoId: 'chiste', oid: 'ch33' }));
check('T33-10 chiste importado: cada pieza con su pastilla', anchos.length === 3 && anchos[0].r === 'Preparación' && anchos[1].r === 'Remate' && anchos[2].r === 'Tag');
var roles = N.rolesPorParrafo({ id: 'tx33', contenido: 'Intro.\n\n' + txt, estructuraAnclada: anchos.slice() });
check('T33-11 en el texto montado los colores caen sobre cada parrafo', roles[1] === 'Preparación' && roles[2] === 'Remate' && roles[3] === 'Tag');

/* ---------- 4. Archivo unico y sintaxis ---------- */
var solo = leer('taller-standup-unsoloarchivo.html');
check('T33-12 archivo unico regenerado con el contenido vivo', solo.indexOf('live.contenido = contenido.value;') !== -1 && solo.indexOf('var t2 = textoVivo();') >= 0);
check('T33-13 archivo unico: rasgos sin disabled', solo.indexOf("(v ? '' : ' disabled')") === -1);

try { new Function(notebook); check('T33-14 sintaxis válida de notebook.js', true); }
catch (e) { check('T33-14 sintaxis válida de notebook.js', false); console.log('      ' + e.message); }

console.log('');
if (fallos === 0) {
  console.log('TURNO 33: ' + ok + ' OK, 0 FAIL \u2014 TODO_OK === ALL OK ===');
} else {
  console.log('TURNO 33: ' + ok + ' OK, ' + fallos + ' FAIL \u2014 FALLOS DETECTADOS');
  process.exit(1);
}
