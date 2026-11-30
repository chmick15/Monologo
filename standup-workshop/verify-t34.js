/* verify-t34.js — Turno 34: Nanard ayuda a escribir los puentes entre chistes
   de la escalera en Mis Bits: para cada par de chistes muestra lo que acaba de
   sonar (el remate real) y lo que viene (el setup real), tres preguntas de
   escritura y un ejemplo construido con TUS chistes (palabra comun detectada),
   y al montar avisa de los puentes que faltan.
   Ejecutar: node verify-t34.js   (salida: OK/FAIL + veredicto final) */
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

/* ---------- 1. Helpers del puente (estaticos) ---------- */
check('T34-01 recorte trunca limpio', notebook.indexOf('function recorte(s, n) {') !== -1);
check('T34-02 palabraPuente busca la palabra comun', notebook.indexOf('function palabraPuente(txtA, txtB) {') !== -1);
check('T34-03 ayudaPuenteHTML exportada', notebook.indexOf('N.ayudaPuenteHTML = ayudaPuenteHTML;') !== -1);
check('T34-04 palabraPuente exportada', notebook.indexOf('N.palabraPuente = palabraPuente;') !== -1);
check('T34-05 el box estatico generico del puente fue sustituido', notebook.indexOf('Ej.: A termina en') === -1 && notebook.indexOf('ayudaPuenteHTML(sl, sig, i)') !== -1);

/* ---------- 2. Contenido de la ayuda de Nanard ---------- */
check('T34-06 objetivo: lo que acaba de sonar / lo que viene', notebook.indexOf('bit-puente-objetivo') !== -1 && notebook.indexOf('Lo que acaba de sonar:') !== -1 && notebook.indexOf('Lo que viene:') !== -1);
check('T34-07 tres preguntas de escritura', notebook.indexOf('bit-puente-pregs') !== -1);
check('T34-08 ejemplo construido con TUS chistes', notebook.indexOf('bit-puente-ej') !== -1 && notebook.indexOf('Y hablando de ') !== -1);
check('T34-09 el remate real alimenta la ayuda', notebook.indexOf("(a && a.punchline) || String(sl.texto || '').split('\\n').filter(Boolean).pop()") !== -1);
check('T34-10 el setup/premisa real alimenta la ayuda', notebook.indexOf("(b && (b.setup || b.premisa)) || sig.label") !== -1);

/* ---------- 3. Control de puentes faltantes al montar ---------- */
check('T34-11 faltan calculado al montar el texto', notebook.indexOf("slots.slice(0, -1).forEach(function (sl2, k) { if (!(puentes[k] || '').trim()) faltan.push(") !== -1);
check('T34-12 aviso de puentes faltantes', notebook.indexOf('Faltan puentes entre ') !== -1);

/* ---------- 4. CSS ---------- */
check('T34-13 estilos del puente presentes', styles.indexOf('.bit-puente-objetivo') !== -1 && styles.indexOf('.bit-puente-pregs') !== -1 && styles.indexOf('.bit-puente-ej') !== -1);

/* ---------- 5. Tests funcionales (con stubs) ---------- */
global.window = { NANARD: { box: function (t) { return '<div class="nanard-tip">' + String(t) + '</div>'; } } };
global.STORE = { data: { ideas: [], chistes: [], bits: [] } };
global.UTIL = { esc: function (x) { return String(x); }, words: function () { return 0; }, debounce: function (f) { return f; }, toast: function () {}, fmtDate: function () { return ''; }, nowISO: function () { return ''; } };
global.document = { querySelectorAll: function () { return []; }, createElement: function () { return { style: {} }; } };

require('./js/notebook.js');
var N = window.NOTEBOOK;

check('T34-14 palabraPuente detecta la palabra comun', N.palabraPuente('El buz\u00f3n estaba lleno de agua', 'El buz\u00f3n discute con la lluvia') === 'buz\u00f3n');
check('T34-15 palabraPuente sin palabra comun devuelve cadena vacia', N.palabraPuente('Un oso pescaba', 'Vaya calor hoy') === '');

global.STORE.data.chistes.push({ id: 'chA', premisa: 'Premisa A.', setup: 'Setup A.', punchline: 'El buz\u00f3n estaba lleno de agua.', tags: '' });
global.STORE.data.chistes.push({ id: 'chB', premisa: 'Premisa B.', setup: 'El buz\u00f3n discute con la lluvia cada ma\u00f1ana.', punchline: 'Remate B.', tags: '' });
var html = N.ayudaPuenteHTML({ id: 'chA', label: 'Chiste A', texto: 'Setup A.\n\nEl buz\u00f3n estaba lleno de agua.' }, { id: 'chB', label: 'Chiste B' }, 0);
check('T34-16 la ayuda usa el remate real del primer chiste', html.indexOf('El buz\u00f3n estaba lleno de agua') !== -1);
check('T34-17 la ayuda usa el setup real del chiste siguiente', html.indexOf('El buz\u00f3n discute con la lluvia') !== -1);
check('T34-18 tres preguntas de escritura en la ayuda', (html.match(/<li>/g) || []).length === 3);
check('T34-19 el ejemplo usa la palabra comun de TUS chistes', html.indexOf('Y hablando de buz\u00f3n') !== -1 && html.indexOf('El buz\u00f3n discute con la lluvia cada') !== -1);
check('T34-20 cabecera del puente 1 \u2192 2', html.indexOf('Puente 1 \u2192 2') !== -1);

var htmlFallback = N.ayudaPuenteHTML({ id: 'chX', label: 'Chiste X', texto: 'linea uno.\n\nlinea dos final.' }, { id: 'chY', label: 'Chiste Y' }, 0);
check('T34-21 sin punchline usa la ultima linea del texto del slot', htmlFallback.indexOf('linea dos final.') !== -1);

/* ---------- 6. Archivo unico y sintaxis ---------- */
var solo = leer('taller-standup-unsoloarchivo.html');
check('T34-22 archivo unico regenerado con la ayuda del puente', solo.indexOf('bit-puente-ej') !== -1 && solo.indexOf('ayudaPuenteHTML') !== -1 && solo.indexOf('function palabraPuente') !== -1);

try { new Function(notebook); check('T34-23 sintaxis v\u00e1lida de notebook.js', true); }
catch (e) { check('T34-23 sintaxis v\u00e1lida de notebook.js', false); console.log('      ' + e.message); }

console.log('');
if (fallos === 0) {
  console.log('TURNO 34: ' + ok + ' OK, 0 FAIL \u2014 TODO_OK === ALL OK ===');
} else {
  console.log('TURNO 34: ' + ok + ' OK, ' + fallos + ' FAIL \u2014 FALLOS DETECTADOS');
  process.exit(1);
}
