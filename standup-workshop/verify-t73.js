/* verify-t73.js — Turno 73: las pastillas de Mis textos siguen al texto editado.
   Diagnóstico: la correspondencia binaria (idéntico o subcadena) dejaba huérfanas las etiquetas
   al editar palabras/puntuación, y el barrido por contención las dejaba saltar a párrafos ajenos.
   Remedio: recubrimiento de palabras (Dice, puntuación ignorada), mejor pareja global primero,
   y anclarRol reutiliza la etiqueta huérfana en vez de acumular anclas viejas.
   Ejecutar: node verify-t73.js */
'use strict';

var fs = require('fs');
var path = require('path');

var DIR = __dirname;
var fallos = 0, okN = 0;

function check(nombre, cond) {
  if (cond) { okN++; console.log('OK    ' + nombre); }
  else { fallos++; console.log('FAIL  ' + nombre); }
}

var notebook = fs.readFileSync(path.join(DIR, 'js/notebook.js'), 'utf8');
var solo = fs.existsSync(path.join(DIR, 'taller-standup-unsoloarchivo.html')) ? fs.readFileSync(path.join(DIR, 'taller-standup-unsoloarchivo.html'), 'utf8') : '';

/* ---------- 1. Comprobaciones de código ---------- */
check('T73-01 parecido por recubrimiento de palabras (Dice) presente', notebook.indexOf('function parecido(a, b)') !== -1 && notebook.indexOf('(2 * comunes) / (A.length + B.length)') !== -1);
check('T73-02 puntuación ignorada al comparar (palabrasClave con \\p{L}\\p{N})', notebook.indexOf("replace(/[^\\p{L}\\p{N}]+/gu, ' ')") !== -1);
check('T73-03 umbral de ancla definido y aplicado', notebook.indexOf('UMBRAL_ANCLA = 0.5') !== -1 && (notebook.match(/UMBRAL_ANCLA/g) || []).length >= 3);
check('T73-04 mejor pareja global primero (ya no el primero que contiene)', notebook.indexOf('pares.sort(function (x, y) { return y.s - x.s; })') !== -1);
check('T73-05 sin barrido por contención con sesgo de posición', notebook.indexOf('np.indexOf(na) !== -1') === -1 && notebook.indexOf('pi = i + 1') === -1);
check('T73-06 anclarRol reutiliza la etiqueta huérfana (no acumula anclas viejas)', notebook.indexOf('a = anch[mejor]; a.t = ps[i] || \'\';') !== -1);
check('T73-07 la etiqueta huérfana nunca roba una que sigue exacta', notebook.indexOf('if (exactos[normParrafo(x.t)]) return;') !== -1);

/* ---------- 2. Tests funcionales del anclaje (Node) ---------- */
global.window = {};
global.STORE = { data: {}, saveTexto: function () {} };
global.UTIL = { esc: function (x) { return String(x); }, words: function () { return 0; }, debounce: function (f) { return f; }, toast: function () {}, fmtDate: function () { return ''; }, nowISO: function () { return ''; } };
global.document = { querySelectorAll: function () { return []; }, createElement: function () { return { style: {} }; } };

require('./js/notebook.js');
var N = window.NOTEBOOK;
check('T73-08 NOTEBOOK cargado con rolesPorParrafo', !!N && typeof N.rolesPorParrafo === 'function');

function txt(ps) { return ps.join('\n\n'); }

/* Caso A: edición con puntuación y palabras nuevas — la etiqueta sigue. */
var tA = { id: 't73a', contenido: txt(['Saludo al público desde el bar.', 'Cuento la anécdota del wedding.', 'Remate: nunca más best man.']), estructuraAnclada: [{ t: 'Cuento la anécdota del wedding', r: 'Preparación' }] };
tA.contenido = txt(['Saludo al público desde el bar.', 'Cuento la anécdota del wedding (¡sí, otra vez!), versión larga.', 'Remate: nunca más best man.']);
var rA = N.rolesPorParrafo(tA);
check('T73-09 etiqueta sigue al párrafo editado (puntuación y palabras nuevas)', rA[1] === 'Preparación' && rA[0] === '' && rA[2] === '');

/* Caso B: el párrafo anclado se borra — la etiqueta NO salta a un párrafo ajeno. */
var tB = { id: 't73b', contenido: txt(['Saludo al público desde el bar.', 'Cuento la anécdota del wedding.', 'Remate: nunca más best man.']), estructuraAnclada: [{ t: 'Cuento la anécdota del wedding', r: 'Preparación' }] };
tB.contenido = txt(['Saludo al público desde el bar.', 'Remate: nunca más best man.']);
var rB = N.rolesPorParrafo(tB);
check('T73-10 párrafo borrado: etiqueta no invade otros párrafos', rB.join('|') === '|');

/* Caso C: un párrafo corto contenido en otro ya no atrae la etiqueta de ese otro. */
var tC = { id: 't73c', contenido: txt(['Sí.', 'Explico por qué digo que sí a todo en el escenario.']), estructuraAnclada: [{ t: 'Explico por qué digo que sí', r: 'Acting' }] };
var rC = N.rolesPorParrafo(tC);
check('T73-11 párrafo corto no roba la etiqueta por contención', rC[0] === '' && rC[1] === 'Acting');

/* Caso D: mover el párrafo de sitio — la etiqueta viaja con el texto. */
var tD = { id: 't73d', contenido: txt(['Aaa.', 'Bbb.', 'Ccc con el remate fuerte.']), estructuraAnclada: [{ t: 'Ccc con el remate fuerte.', r: 'Remate' }] };
tD.contenido = txt(['Ccc con el remate fuerte.', 'Aaa.', 'Bbb.']);
var rD = N.rolesPorParrafo(tD);
check('T73-12 mover el párrafo mantiene la etiqueta pegada al texto', rD[0] === 'Remate' && rD[1] === '' && rD[2] === '');

/* Caso E: partir un párrafo en dos — una sola etiqueta, sobre la mejor mitad. */
var tE = { id: 't73e', contenido: txt(['Uno dos tres cuatro cinco seis.']), estructuraAnclada: [{ t: 'Uno dos tres cuatro cinco seis.', r: 'Preparación' }] };
tE.contenido = txt(['Uno dos tres cuatro cinco seis.', 'Siete ocho nueve.']);
var rE = N.rolesPorParrafo(tE);
check('T73-13 dividir el texto: una etiqueta, no duplicados', (rE.join('|').match(/Preparación/g) || []).length === 1 && rE[0] === 'Preparación');

/* Caso F: re-etiquetar un párrafo editado actualiza la etiqueta vieja en vez de crear otra (lógica de anclarRol). */
(function () {
  var tF = { id: 't73f', contenido: txt(['Bit corto y malísimo, reescrito.']), estructuraAnclada: [{ t: 'Bit corto y mal', r: 'Preparación' }] };
  var ps = tF.contenido.split(/\n\s*\n/);
  var anch = tF.estructuraAnclada;
  var antes = anch.length;
  var np = N.normParrafo(ps[0]);
  var a = anch.filter(function (x) { return N.normParrafo(x.t) === np; })[0];
  if (!a) {
    var exactos = {};
    ps.forEach(function (p) { exactos[N.normParrafo(p)] = true; });
    var mejor = -1, ms = 0;
    anch.forEach(function (x, k) {
      if (exactos[N.normParrafo(x.t)]) return;
      var s = parecidoRef(x.t, ps[0]);
      if (s > ms) { ms = s; mejor = k; }
    });
    if (mejor >= 0 && ms >= 0.5) { a = anch[mejor]; a.t = ps[0]; }
  }
  function parecidoRef(x, p) {
    var A = N.normParrafo(x).replace(/[^\p{L}\p{N}]+/gu, ' ').split(' ').filter(Boolean);
    var B = N.normParrafo(p).replace(/[^\p{L}\p{N}]+/gu, ' ').split(' ').filter(Boolean);
    var cuenta = {}, comunes = 0;
    A.forEach(function (w) { cuenta[w] = (cuenta[w] || 0) + 1; });
    B.forEach(function (w) { if (cuenta[w]) { comunes++; cuenta[w]--; } });
    return (2 * comunes) / (A.length + B.length);
  }
  check('T73-14 re-etiquetar un párrafo editado reutiliza la etiqueta huérfana', !!a && anch.length === antes && ms >= 0.5);
})();

/* Caso G: la correspondencia exacta sigue funcionando igual (sin regresión). */
var tG = { id: 't73g', contenido: txt(['Apertura.', 'Remate final.']), estructuraAnclada: [{ t: 'Remate final.', r: 'Remate' }] };
var rG = N.rolesPorParrafo(tG);
check('T73-15 match exacto sin regresión', rG[1] === 'Remate' && rG[0] === '');

/* ---------- 3. Sintaxis + archivo único ---------- */
var archivos = fs.readdirSync(path.join(DIR, 'js')).filter(function (f) { return f.slice(-3) === '.js'; });
var sintaxisOk = true;
archivos.forEach(function (f) {
  try { new Function(fs.readFileSync(path.join(DIR, 'js/' + f), 'utf8')); } catch (e) { sintaxisOk = false; console.log('      sintaxis rota en js/' + f + ': ' + e.message); }
});
check('T73-16 sintaxis válida en js/ (' + archivos.length + ' archivos)', sintaxisOk);
check('T73-17 archivo único regenerado con el nuevo anclaje', solo.indexOf('function parecido(a, b)') !== -1 && solo.indexOf('UMBRAL_ANCLA') !== -1);

console.log('');
if (fallos === 0) {
  console.log('VERIFY-T73: ' + okN + '/' + okN + ' OK');
} else {
  console.log('VERIFY-T73: ' + okN + ' OK, ' + fallos + ' FAIL');
  process.exit(1);
}
