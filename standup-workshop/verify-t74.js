/* verify-t74.js — Turno 74: referencias clicables y adiós a las etiquetas <p> visibles.
   1) Las menciones en texto ("módulo 04", "sesión 03") se convierten en enlaces reales
      (ctrl+clic abre en pestaña nueva), sin tocar atributos ni <a> existentes.
   2) Donde el HTML del curso se mostraba escapado (Buscar, Mis respuestas, export PDF)
      ya no se ven etiquetas <p>/<strong> en crudo.
   Ejecutar: node verify-t74.js */
'use strict';

var fs = require('fs');
var path = require('path');

var DIR = __dirname;
var fallos = 0, okN = 0;

function check(nombre, cond) {
  if (cond) { okN++; console.log('OK    ' + nombre); }
  else { fallos++; console.log('FAIL  ' + nombre); }
}

var leer = function (f) { return fs.readFileSync(path.join(DIR, f), 'utf8'); };
var course = leer('js/course.js');
var render = leer('js/render.js');
var app = leer('js/app.js');
var progress = leer('js/progress.js');
var exporter = leer('js/exporter.js');
var solo = fs.existsSync(path.join(DIR, 'taller-standup-unsoloarchivo.html')) ? leer('taller-standup-unsoloarchivo.html') : '';

/* ---------- 1. Autolien de referencias ---------- */
check('T74-01 autolinkRefs definido y expuesto en COURSE', course.indexOf('function autolinkRefs(html)') !== -1 && course.indexOf('C.autolinkRefs = autolinkRefs') !== -1);
check('T74-02 enlaza módulo y sesión con destino real (#/modulo, #/sesion)', course.indexOf("'<a href=\"#/modulo/' + dest + '\">'") !== -1 && course.indexOf("'<a href=\"#/sesion/' + dest + '\">'") !== -1);
check('T74-03 no toca atributos ni <a> existentes (solo nodos de texto)', course.indexOf('split(/(<a[\\s\\S]*?<\\/a>)/i)') !== -1 && course.indexOf("part.charAt(0) === '<' ? part : linkar(part)") !== -1);
check('T74-04 teoria de sesiones y de modulos pasa por autolinkRefs', course.indexOf('autolinkRefs(t.h)') !== -1 && course.indexOf('autolinkRefs(s.h)') !== -1);
check('T74-05 consignas, explicaciones y pasos de ejercicios enlazados (render.js)', render.indexOf('AL(ex.consigna)') !== -1 && render.indexOf('AL(ex.explicacion)') !== -1 && render.indexOf('AL(ex.objetivo)') !== -1 && render.indexOf("'<li>' + AL(p) + '</li>'") !== -1);
check('T74-06 resultado y siguientes pasos de sesion enlazados', course.indexOf('autolinkRefs(s.resultado)') !== -1 && course.indexOf('autolinkRefs(s.siguiente)') !== -1);

/* ---------- 2. Adiós a las etiquetas visibles ---------- */
check('T74-07 Buscar: los extractos ya no muestran etiquetas HTML', app.indexOf("replace(/<[^>]+>/g, ' ').replace(/\\s+/g, ' ').trim()") !== -1);
check('T74-08 Mis respuestas: consigna renderizada (sin esc que muestre <p>)', progress.indexOf('\' + f.ex.consigna + \'') !== -1 && progress.indexOf('UTIL.esc(f.ex.consigna)') === -1);
check('T74-09 export PDF: consigna renderizada igual', exporter.indexOf('\' + f.ex.consigna + \'') !== -1 && exporter.indexOf('UTIL.esc(f.ex.consigna)') === -1);

/* ---------- 3. Tests funcionales del autolink (Node) ---------- */
global.window = {};
require('./js/data/modulos-a.js');
require('./js/data/modulos-b.js');
require('./js/data/modulos-c.js');
require('./js/data/modulos-d.js');
require('./js/data/modulos-e.js');
require('./js/data/modulos-f.js');
require('./js/data/modulos-g.js');
require('./js/data/mechanisms.js');
require('./js/data/sesiones.js');
require('./js/store.js');
global.STORE = window.STORE;

require('./js/course.js');
var C = window.COURSE;
check('T74-10 COURSE cargado con autolinkRefs', !!C && typeof C.autolinkRefs === 'function');

var linkado = C.autolinkRefs('<p>Repasa el módulo 04 tres veces, como dice la sesión 03.</p>');
check('T74-11 "módulo 04" se convierte en enlace a su módulo', /<a href="#\/modulo\/[^"]+">módulo 04<\/a>/.test(linkado));
check('T74-12 "sesión 03" se convierte en enlace a su sesión', /<a href="#\/sesion\/[^"]+">sesión 03<\/a>/.test(linkado));

var yaEnlazado = C.autolinkRefs('Repasa <a href="#/modulo/m02">Módulo 02 · Mirada cómica</a> y también módulo 03.');
check('T74-13 un enlace existente no se anida ni se duplica', yaEnlazado.indexOf('<a href="#/modulo/m02">Módulo 02 · Mirada cómica</a>') !== -1 && yaEnlazado.indexOf('<a href="#/modulo/m02"><a') === -1 && /<a href="#\/modulo\/[^"]+">módulo 03<\/a>/.test(yaEnlazado));

var enAtributo = C.autolinkRefs('<img alt="módulo 05" src="x.png"> texto módulo 05');
check('T74-14 atributos intactos (solo el texto se enlaza)', enAtributo.indexOf('alt="módulo 05"') !== -1 && /texto <a href="#\/modulo\/[^"]+">módulo 05<\/a>$/.test(enAtributo));

var plural = C.autolinkRefs('Los módulos avanzan: módulo 07 y sesión 7.');
check('T74-15 singular y plural, 1 o 2 dígitos', plural.indexOf('#/modulo/') !== -1 && /módulo 07<\/a>/.test(plural) && /sesión 7<\/a>/.test(plural) && plural.indexOf('#/sesion/') !== -1);

var sinRef = C.autolinkRefs('Texto sin ninguna referencia numérica.');
check('T74-16 sin referencias: texto intacto', sinRef === 'Texto sin ninguna referencia numérica.');

var inexistente = C.autolinkRefs('El módulo 99 no existe.');
check('T74-17 número desconocido: se deja tal cual', inexistente === 'El módulo 99 no existe.');

/* ---------- 4. Sintaxis + archivo unico ---------- */
var archivos = fs.readdirSync(path.join(DIR, 'js')).filter(function (f) { return f.slice(-3) === '.js'; });
var sintaxisOk = true;
archivos.forEach(function (f) {
  try { new Function(fs.readFileSync(path.join(DIR, 'js/' + f), 'utf8')); } catch (e) { sintaxisOk = false; console.log('      sintaxis rota en js/' + f + ': ' + e.message); }
});
check('T74-18 sintaxis válida en js/ (' + archivos.length + ' archivos)', sintaxisOk);
check('T74-19 archivo único regenerado con autolinkRefs', solo.indexOf('function autolinkRefs(html)') !== -1 && solo.indexOf('COURSE.autolinkRefs') !== -1);

console.log('');
if (fallos === 0) {
  console.log('VERIFY-T74: ' + okN + '/' + okN + ' OK');
} else {
  console.log('VERIFY-T74: ' + okN + ' OK, ' + fallos + ' FAIL');
  process.exit(1);
}
