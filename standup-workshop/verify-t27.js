/* verify-t27.js — Turno 27: escalera de bits, retirada de set lists,
   pastillas de Mis textos ancladas al texto del párrafo.
   Ejecutar: node verify-t27.js   (salida: OK/FAIL + veredicto final) */
'use strict';

var fs = require('fs');
var path = require('path');

var DIR = __dirname;
var fallos = 0;
var ok = 0;

function leer(f) { return fs.readFileSync(path.join(DIR, f), 'utf8'); }
function check(nombre, cond) {
  if (cond) { ok++; console.log('OK    ' + nombre); }
  else { fallos++; console.log('FAIL  ' + nombre); }
}

/* ---------- 1. Set lists retiradas ---------- */
var app = leer('js/app.js');
var notebook = leer('js/notebook.js');
var index = leer('index.html');
var css = leer('styles.css');

check('T27-01 js/setlist.js eliminado', !fs.existsSync(path.join(DIR, 'js/setlist.js')));
check('T27-02 sin script setlist.js en index.html', index.indexOf('js/setlist.js') === -1);
check('T27-03 sin enlace de menú #/setlist', index.indexOf('#/setlist') === -1);
check('T27-04 sin pestaña Set lists en Mis bits', notebook.indexOf('Set lists</a>') === -1);
check('T27-05 sin ruta SETLISTS.render en app.js', app.indexOf('SETLISTS.render') === -1);
check('T27-06 setlist fuera de NAV_KEYS', /NAV_KEYS = \[[^\]]*\]/.test(app) && app.match(/NAV_KEYS = \[([^\]]*)\]/)[1].indexOf("'setlist'") === -1);
check('T27-07 buscador global ya no indexa set lists', app.indexOf("STORE.data.setlists.forEach") === -1 && app.indexOf("tipo: 'Set list'") === -1);
check('T27-08 #/setlist antiguo redirige a Mis bits', app.indexOf("window.location.hash = '#/bits'") !== -1 && app.indexOf('setlist') !== -1);
check('T27-09 estadisticas sin Set lists', leer('js/estadisticas.js').indexOf("'Set lists'") === -1);
check('T27-10 exporter sin PDF de set list', leer('js/exporter.js').indexOf("spec.type === 'setlist'") === -1 && leer('js/exporter.js').indexOf('SETLISTS.buildPrint') === -1);
check('T27-11 logro de set list retirado', leer('js/carrera.js').indexOf('setlist-1') === -1);
check('T27-12 caminos sin herramienta setlist', leer('js/rutas.js').indexOf("ref: 'setlist'") === -1);
check('T27-13 CSS de set lists retirado', css.indexOf('.sl-row') === -1 && css.indexOf('.sl-preview') === -1 && css.indexOf('.sl-cat') === -1);

/* ---------- 2. Mis bits: escalera + puentes + montaje ---------- */
check('T27-14 constructor de bit presente (#bit-builder)', notebook.indexOf('bit-builder') !== -1);
check('T27-15 escalera con tensión 1–5 por chiste', notebook.indexOf('data-ten=') !== -1 && notebook.indexOf('Tensi\\u00f3n') !== -1);
check('T27-16 reordenar chistes (subir/bajar/cortar)', notebook.indexOf('data-bit-up=') !== -1 && notebook.indexOf('data-bit-down=') !== -1 && notebook.indexOf('data-bit-del=') !== -1);
check('T27-17 ordenación automática por tensión', notebook.indexOf('data-bit-sort') !== -1);
check('T27-18 puentes guiados entre pares de chistes', notebook.indexOf('data-puente=') !== -1 && notebook.indexOf('bit-puente-origen') !== -1);
check('T27-19 montaje del texto del bit', notebook.indexOf('data-bit-montar') !== -1);
check('T27-20 chequeo de escalada de Nanard (remate fuerte al final)', notebook.indexOf('chequeoEscalada') !== -1 && notebook.indexOf('no est\\u00e1 al final de la escalera') !== -1);
check('T27-21 importación sin duplicados en la escalera', notebook.indexOf("ya est\\u00e1 en la escalera") !== -1);
check('T27-22 CSS del constructor (bit-builder/bit-slot/bit-puente)', css.indexOf('.bit-builder {') !== -1 && css.indexOf('.bit-slot {') !== -1 && css.indexOf('.bit-puente {') !== -1);
check('T27-23 tarjeta de bit reestilada', css.indexOf('.nb-card[data-tipo="bit"]') !== -1);

/* ---------- 3. Pastillas ancladas al texto en Mis textos ---------- */
check('T27-24 estructura anclada persistida (estructuraAnclada)', notebook.indexOf('estructuraAnclada') !== -1 && notebook.indexOf('anclarRol') !== -1);
check('T27-25 migración automática de la estructura posicional', notebook.indexOf('function estructuraAnclada(t)') !== -1);

/* ---------- 4. Tests funcionales del anclaje ---------- */
global.window = {};
global.STORE = { data: {}, saveTexto: function () {} };
global.UTIL = { esc: function (x) { return String(x); }, words: function () { return 0; }, debounce: function (f) { return f; }, toast: function () {}, fmtDate: function () { return ''; }, nowISO: function () { return ''; } };
global.document = { querySelectorAll: function () { return []; }, createElement: function () { return { style: {} }; } };

require('./js/notebook.js');
var N = window.NOTEBOOK;
check('T27-26 NOTEBOOK cargado en Node con rolesPorParrafo', !!N && typeof N.rolesPorParrafo === 'function');

function txt(ps) { return ps.join('\n\n'); }

var base = ['Apertura del show.', 'Cuerpo del chiste que sigue.', 'Remate final potente.'];
var t1 = { id: 'tx1', contenido: txt(base), estructura: [] };
var roles = N.rolesPorParrafo(t1);
check('T27-27 sin pastillas: todo sin marcar', roles.join('|') === '||');

t1.estructuraAnclada = [{ t: 'Remate final potente.', r: 'Remate' }];
roles = N.rolesPorParrafo(t1);
check('T27-28 pastilla anclada al texto correcto (match exacto)', roles[2] === 'Remate' && roles[0] === '' && roles[1] === '');

var t2 = { id: 'tx2', contenido: txt(['Introducción nueva.', 'Apertura del show.', 'Cuerpo del chiste que sigue.', 'Remate final potente.']), estructuraAnclada: [{ t: 'Remate final potente.', r: 'Remate' }] };
roles = N.rolesPorParrafo(t2);
check('T27-29 insertar un párrafo NO desplaza la pastilla', roles[3] === 'Remate' && roles[2] === '' && roles[0] === '');

var t3 = { id: 'tx3', contenido: txt(['Apertura del show.', 'Cuerpo del chiste que sigue.']), estructura: ['', 'Remate'] };
roles = N.rolesPorParrafo(t3);
check('T27-30 migración de estructura posicional antigua', roles[1] === 'Remate' && Array.isArray(t3.estructuraAnclada) && t3.estructuraAnclada[0].t === 'Cuerpo del chiste que sigue.');

var t4 = { id: 'tx4', contenido: txt(['Apertura del show, versión alargada y editada después.', 'Otro párrafo.']), estructuraAnclada: [{ t: 'Apertura del show', r: 'Preparación' }] };
roles = N.rolesPorParrafo(t4);
check('T27-31 párrafo editado conserva su pastilla (match parcial)', roles[0] === 'Preparación');

var t5 = { id: 'tx5', contenido: txt(['A.', 'B.', 'C.']), estructuraAnclada: [{ t: 'b.', r: 'Remate' }] };
roles = N.rolesPorParrafo(t5);
check('T27-32 normalización: mayúsculas y espacios no rompen el ancla', roles[1] === 'Remate');

/* ---------- 5. Sintaxis de todos los módulos ---------- */
var archivos = fs.readdirSync(path.join(DIR, 'js')).filter(function (f) { return f.slice(-3) === '.js'; });
var sintaxisOk = true;
archivos.forEach(function (f) {
  try { new Function(leer('js/' + f)); } catch (e) { sintaxisOk = false; console.log('      sintaxis rota en js/' + f + ': ' + e.message); }
});
check('T27-33 sintaxis válida en js/ (' + archivos.length + ' archivos)', sintaxisOk);
check('T27-34 index.html sin referencias a setlist', index.indexOf('setlist') === -1);

console.log('');
if (fallos === 0) {
  console.log('TURNO 27: ' + ok + ' OK, 0 FAIL — TODO_OK === ALL OK ===');
} else {
  console.log('TURNO 27: ' + ok + ' OK, ' + fallos + ' FAIL — FALLOS DETECTADOS');
  process.exit(1);
}
