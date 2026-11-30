/* verify-t29.js — Turno 29: mismas tarjetas (CSS) para Mis ideas y Mis chistes
   que para Mis bits, y pastillas pre-llenadas al crear un texto desde una
   idea, un chiste o un bit (ajustables después).
   Ejecutar: node verify-t29.js   (salida: OK/FAIL + veredicto final) */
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
var css = leer('styles.css');

/* ---------- 1. Mismo CSS de tarjetas para ideas, chistes y bits ---------- */
check('T29-01 borde de acento compartido (idea, chiste, bit)', css.indexOf('.nb-card[data-tipo="bit"],\n.nb-card[data-tipo="chiste"],\n.nb-card[data-tipo="idea"] { border-left: 4px solid var(--accent); }') !== -1);
check('T29-02 titulo serif compartido en las tres secciones', css.indexOf('.nb-card[data-tipo="idea"] > summary .sum-tit') !== -1 && css.indexOf('.nb-card[data-tipo="chiste"] > summary .sum-tit') !== -1);

/* ---------- 2. addTexto acepta estructuraAnclada ---------- */
check('T29-03 store.addTexto persiste estructuraAnclada', store.indexOf('estructuraAnclada: obj.estructuraAnclada || []') !== -1);

/* ---------- 3. Ideas: texto creado con pastillas Observacion/Premisa ---------- */
check('T29-04 idea -> texto con estructura pre-llenada', notebook.indexOf("rol: 'Observaci") !== -1 && notebook.indexOf("rol: 'Premisa'") !== -1 && notebook.indexOf('estructuraAnclada: estructuraDesdePartes(partes)') !== -1);

/* ---------- 4. Chistes: boton Abrir como texto + Remate pre-marcado ---------- */
check('T29-05 boton Abrir como texto en tarjetas de chiste', notebook.indexOf('data-a-texto>Abrir como texto</button>') !== -1 && notebook.split('data-a-texto>Abrir como texto</button>').length - 1 >= 2);
check('T29-06 punchline del chiste nace con pastilla Remate', notebook.indexOf("rol: c.punchline ? 'Remate' : 'Preparaci") !== -1);

/* ---------- 5. Bits: pastillas deducidas del texto (match por contenido) ---------- */
check('T29-07 bit -> texto usa estructuraDesdeTexto', notebook.indexOf('estructuraAnclada: estructuraDesdeTexto(b.texto, pares)') !== -1);
check('T29-08 remates extra y tags del bit participan', notebook.indexOf("pares.push({ txt: l, rol: 'Remate' })") !== -1 && notebook.indexOf("pares.push({ txt: l, rol: 'Tag' })") !== -1);

/* ---------- 6. Tests funcionales del pre-llenado ---------- */
global.window = {};
global.STORE = { data: {}, saveTexto: function () {} };
global.UTIL = { esc: function (x) { return String(x); }, words: function () { return 0; }, debounce: function (f) { return f; }, toast: function () {}, fmtDate: function () { return ''; }, nowISO: function () { return ''; } };
global.document = { querySelectorAll: function () { return []; }, createElement: function () { return { style: {} }; } };

require('./js/notebook.js');
var N = window.NOTEBOOK;
check('T29-09 NOTEBOOK expone los helpers de estructura', !!N && typeof N.estructuraDesdePartes === 'function' && typeof N.estructuraDesdeTexto === 'function');

var partes = [
  { txt: 'Todos guardamos cupones.', rol: 'Premisa' },
  { txt: 'Fui al super y pasé dos horas.\nEl cupón estaba caducado.', rol: 'Remate' },
  { txt: '', rol: '' }
];
var anchos = N.estructuraDesdePartes(partes);
check('T29-10 desdePartes: solo partes con rol', anchos.length === 2 && anchos[1].t === 'Fui al super y pasé dos horas.\nEl cupón estaba caducado.' && anchos[1].r === 'Remate');

var contenido = partes.slice(0, 2).map(function (p) { return p.txt; }).join('\n\n');
var t = { id: 'tx29', contenido: contenido, estructuraAnclada: N.estructuraDesdePartes(partes) };
var roles = N.rolesPorParrafo(t);
check('T29-11 chiste -> texto: premisa marcada Premisa', roles[0] === 'Premisa');
check('T29-12 chiste -> texto: el parrafo del remate nace marcado Remate', roles[1] === 'Remate');

var bitTexto = 'Todos guardamos cupones.\n\nFui al super y pasé dos horas.\nEl cupón estaba caducado.\n\nY no solo guarda cupones: también discute con el buzón.';
var pares = [
  { txt: 'El cupón estaba caducado.', rol: 'Remate' },
  { txt: 'Todos guardamos cupones.', rol: 'Premisa' },
  { txt: 'Fui al super y pasé dos horas.', rol: 'Preparación' }
];
var t2 = { id: 'tx29b', contenido: bitTexto, estructuraAnclada: N.estructuraDesdeTexto(bitTexto, pares) };
var roles2 = N.rolesPorParrafo(t2);
check('T29-13 bit -> texto: el remate del chiste queda marcado en el montaje', roles2[1] === 'Remate');
check('T29-14 bit -> texto: el puente queda sin pastilla (ajustable)', t2.estructuraAnclada.filter(function (a) { return a.t.indexOf('buzón') !== -1; }).length === 0);

/* ---------- 7. Sintaxis de los módulos modificados ---------- */
var archivos = ['js/notebook.js', 'js/store.js'];
var sintaxisOk = true;
archivos.forEach(function (f) {
  try { new Function(leer(f)); } catch (e) { sintaxisOk = false; console.log('      sintaxis rota en ' + f + ': ' + e.message); }
});
check('T29-15 sintaxis válida en los módulos modificados', sintaxisOk);

console.log('');
if (fallos === 0) {
  console.log('TURNO 29: ' + ok + ' OK, 0 FAIL \u2014 TODO_OK === ALL OK ===');
} else {
  console.log('TURNO 29: ' + ok + ' OK, ' + fallos + ' FAIL \u2014 FALLOS DETECTADOS');
  process.exit(1);
}
