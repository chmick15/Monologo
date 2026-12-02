/* verify-t66.js — Turno 66: mejoras de contenido tras el boletín de calificaciones.
   1) Laboratorio: los 73 ejercicios de creatividad tienen criterios de evaluación (≥2).
   2) Curso: los 102 ejercicios de módulo tienen ejemplo y consejos (102/102).
   3) Sesiones: s01 cierra en s01-i (9 ejercicios); s02 abre con s01-j/k/l
      (ids intactos, letras A-F renumeradas) y sigue siendo 8 sesiones.
   4) Coherencia pedagógica: duraciones, títulos y textos de cierre actualizados.
   Ejecutar: node verify-t66.js */
'use strict';

var fs = require('fs');
var DIR = __dirname;
var fails = 0, total = 0;
function HAS(f, s) { return fs.readFileSync(DIR + '/' + f, 'utf8').indexOf(s) !== -1; }
function NOT(f, s) { return fs.readFileSync(DIR + '/' + f, 'utf8').indexOf(s) === -1; }
function check(id, name, cond) {
  total++;
  if (cond) console.log('OK   ' + id + ' ' + name);
  else { fails++; console.log('FAIL ' + id + ' ' + name); }
}

global.window = { DATA: {}, MECHANISMS: [] };
['modulos-a', 'modulos-b', 'modulos-c', 'modulos-d', 'modulos-e', 'modulos-f', 'modulos-g',
 'sesiones', 'creatividad'].forEach(function (f) {
  new Function(fs.readFileSync(DIR + '/js/data/' + f + '.js', 'utf8'))();
});
var MODULOS = window.DATA.modulos, SES = window.DATA.sesiones, CREA = window.DATA.creatividad;

var soloPath = DIR + '/taller-standup-unsoloarchivo.html';
var solo = fs.existsSync(soloPath) ? fs.readFileSync(soloPath, 'utf8') : '';

/* ---------- 1. Laboratorio: criterios 73/73 ---------- */
check('T66-01', 'los 73 ejercicios de creatividad tienen al menos 2 criterios', CREA.length === 73 && CREA.every(function (e) { return Array.isArray(e.criterios) && e.criterios.length >= 2; }));
check('T66-02', 'los criterios son específicos por ejercicio (muestras c01, c06, c23, c59, c67, c73)', (function () {
  var g = function (id) { return CREA.filter(function (e) { return e.id === id; })[0]; };
  return g('c01').criterios[0].indexOf('reconozca al instante') !== -1 &&
    g('c06').criterios[0].indexOf('pelda\u00f1o') !== -1 &&
    g('c23').criterios[0].indexOf('\u00e1ngulo') !== -1 &&
    g('c59').criterios[1].indexOf('\u00faltima') !== -1 &&
    g('c67').criterios[0].indexOf('sin pausas') !== -1 &&
    g('c73').criterios[1].indexOf('cita prestada') !== -1;
})());
check('T66-03', 'renderizador y exportador ya muestran criterios (sin cambios de vista)', HAS('js/render.js', 'Criterios para evaluar tu resultado') && HAS('js/exporter.js', "bloque('Criterios'") && HAS('js/exporter.js', 'ex.criterios'));

/* ---------- 2. Curso: ejemplo + consejos 102/102 ---------- */
check('T66-04', 'los 102 ejercicios de módulo tienen ejemplo y consejos', (function () {
  var t = 0, e = 0, c = 0;
  MODULOS.forEach(function (m) { (m.ejercicios || []).forEach(function (x) { t++; if (x.ejemplo && x.ejemplo.length) e++; if (x.consejos && x.consejos.length) c++; }); });
  return t === 102 && e === 102 && c === 102;
})());
check('T66-05', 'los 8 ejercicios m19/m20 completados con muestra inventada y 2 consejos', (function () {
  var ids = ['m19-protocolo', 'm19-escucha', 'm19-metricas', 'm19-reescritura', 'm20-ficha', 'm20-comparar', 'm20-homenaje', 'm20-ruta'];
  var all = [];
  MODULOS.forEach(function (m) { all = all.concat(m.ejercicios || []); });
  return ids.every(function (id) {
    var x = all.filter(function (e) { return e.id === id; })[0];
    return x && x.ejemplo && x.ejemplo.length === 1 && x.ejemplo[0].text.length > 60 &&
      Array.isArray(x.consejos) && x.consejos.length === 2;
  });
})());
check('T66-06', 'las muestras nuevas están etiquetadas como inventadas (transparencia)', (function () {
  var n = (fs.readFileSync(DIR + '/js/data/modulos-g.js', 'utf8').match(/Muestra \(inventada para este curso\)/g) || []).length;
  return n >= 8;
})());

/* ---------- 3. Sesiones: reequilibrio s01/s02 ---------- */
var s1 = SES.filter(function (s) { return s.id === 's01'; })[0];
var s2 = SES.filter(function (s) { return s.id === 's02'; })[0];
check('T66-07', '8 sesiones y la referencia s01-c de biblio.js sigue resolviendo', SES.length === 8 && !!s1.ejercicios.filter(function (e) { return e.id === 's01-c'; })[0]);
check('T66-08', 's01 termina en s01-i (9 ejercicios A-I)', s1.ejercicios.length === 9 && s1.ejercicios[8].id === 's01-i' && NOT('js/data/sesiones.js', "Paso J"));
check('T66-09', 's02 abre con s01-j/k/l (ids intactos) seguidos de s02-a/b/c', (function () {
  var ids = s2.ejercicios.map(function (e) { return e.id; });
  return ids.join(',') === 's01-j,s01-k,s01-l,s02-a,s02-b,s02-c';
})());
check('T66-10', 'pasos A-F renumerados en s02 con prefijo Paso (continuidad con s01, sin huecos ni duplicados)', (function () {
  var L = 'ABCDEF'.split('');
  return s2.ejercicios.every(function (e, i) { return e.titulo.indexOf('Paso ' + L[i] + ' \u00b7 ') === 0; });
})());
check('T66-11', 'duraciones coherentes: s01 90-105 min, s02 75-90 min', s1.duracion === '90\u2013105 min' && s2.duracion === '75\u201390 min' && HAS('js/data/sesiones.js', 'desarrollada a fondo (90\u2013105 min)'));
check('T66-12', 'títulos y textos de cierre actualizados (teoría, resultado, autoeval, siguiente)', HAS('js/data/sesiones.js', 'Sesi\u00f3n 02 \u00b7 Cerrar el primer texto y desarrollar premisas') && HAS('js/data/sesiones.js', 'la relectura y la edici\u00f3n llegan en la Sesi\u00f3n 02') && HAS('js/data/sesiones.js', 'un bit de 1 minuto listo para la Sesi\u00f3n 02') && HAS('js/data/sesiones.js', 'Cerr\u00e9 el texto de la Sesi\u00f3n 01') && SES.every(function (s) { return s.autoeval.length === 5; }) && HAS('js/data/sesiones.js', 'esta primera sesi\u00f3n de escritura') && HAS('js/data/sesiones.js', 'Paso I (Sesi\u00f3n 01)'));

/* ---------- 4. Coherencia global + archivo único ---------- */
check('T66-13', 'onboarding sin cambios (22 módulos, 102+73, 8 sesiones)', HAS('js/app.js', '22 m\u00f3dulos, 8 sesiones guiadas, 102 ejercicios de curso, 73 del laboratorio de creatividad'));
check('T66-14', 'sintaxis válida en los ficheros tocados', (function () {
  var bien = true;
  ['js/data/creatividad.js', 'js/data/modulos-g.js', 'js/data/sesiones.js'].forEach(function (f) {
    try { new Function(fs.readFileSync(DIR + '/' + f, 'utf8')); } catch (e) { bien = false; console.log('      sintaxis rota en ' + f + ': ' + e.message); }
  });
  return bien;
})());
check('T66-15', 'archivo único regenerado (criterios, m19/m20 completos, s02 con A-F)', solo.indexOf('Criterios para evaluar tu resultado') !== -1 && solo.indexOf("id: 'm20-ruta'") !== -1 && solo.indexOf('Muestra (inventada para este curso)') !== -1 && solo.indexOf('Sesi\u00f3n 02 \u00b7 Cerrar el primer texto y desarrollar premisas') !== -1);

console.log('---');
console.log('VERIFY-T66: ' + (total - fails) + '/' + total + ' OK');
process.exit(fails ? 1 : 0);
