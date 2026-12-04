/* verify-t85.js — Turno 85: captura rápida de ideas (P4).
   1) El formulario «+ Añadir una idea nueva» abre en lo esencial: Título +
      Idea original + botón Guardar idea (capturar materia prima sin juzgarla).
   2) Un bloque plegado «Más campos» (details.nb-form-mas) agrupa el resto:
      tema, observación, opinión, ángulo (+ ejemplos), estado, etiquetas
      (+ sugerencias) y persona escénica (+ su encarte).
   3) El aviso de Nanard sigue junto al botón Guardar idea, fuera del bloque.
   4) Validación sin cambios: solo el título es obligatorio.
   5) CSS: .nb-form-mas con borde discontinuo, alineado con .nb-ejemplos.
   6) Los formularios de chistes, bits y textos NO cambian (parcours guidés).
   7) El archivo único generado contiene todo lo anterior.
   Ejecutar: node verify-t85.js */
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
var nb = leer('js/notebook.js');
var css = leer('styles.css');
var solo = leer('taller-standup-unsoloarchivo.html');

/* ---------- 1. Nivel rápido: lo esencial visible ---------- */
check('T85-01 Título e Idea original en una sola línea de grid (nivel rápido)', nb.indexOf('\'<div class="form-grid"><label>T\\u00edtulo<input id="idea-titulo" type="text" placeholder="Mi madre y los cupones"></label></div>\'') !== -1);
check('T85-02 la Idea original va antes del bloque Más campos', nb.indexOf('id="idea-idea"') < nb.indexOf('nb-form-mas'));
check('T85-03 el botón Guardar idea sigue presente', nb.indexOf('data-idea-add data-principal>Guardar idea</button>') !== -1);

/* ---------- 2. Nivel avanzado: el bloque Más campos ---------- */
check('T85-04 bloque plegado details.nb-form-mas presente', nb.indexOf('\'<details class="nb-form-mas"><summary>M\\u00e1s campos') !== -1);
check('T85-05 el resumen anuncia los 7 campos agrupados', nb.indexOf('M\\u00e1s campos (tema, observaci\\u00f3n, opini\\u00f3n, \\u00e1ngulo, estado, etiquetas, persona)') !== -1);
check('T85-06 Tema dentro del bloque (después del summary Más campos)', nb.indexOf('nb-form-mas') < nb.indexOf('id="idea-tema"'));
check('T85-07 Observación y Opinión dentro del bloque', nb.indexOf('nb-form-mas') < nb.indexOf('id="idea-obs"') && nb.indexOf('nb-form-mas') < nb.indexOf('id="idea-opinion"'));
check('T85-08 Ángulo y sus ejemplos dentro del bloque', nb.indexOf('nb-form-mas') < nb.indexOf('id="idea-angulo"') && nb.indexOf('nb-form-mas') < nb.indexOf("anguloEjemplosHTML('idea-angulo')"));
check('T85-09 Estado y Etiquetas dentro del bloque', nb.indexOf('nb-form-mas') < nb.indexOf("selectEstadosId('idea-estado'") && nb.indexOf('nb-form-mas') < nb.indexOf('id="idea-etiquetas"'));
check('T85-10 sugerencias de etiquetas dentro del bloque', nb.indexOf('nb-form-mas') < nb.indexOf("sugerenciasEtq('idea-etiquetas')"));
check('T85-11 Persona escénica y su encarte dentro del bloque', nb.indexOf('nb-form-mas') < nb.indexOf("selectPersonas('idea-persona', '')") && nb.indexOf('nb-form-mas') < nb.indexOf('id="idea-persona-info"'));
check('T85-12 el bloque se cierra antes del aviso de Nanard', nb.indexOf('nb-form-mas') < nb.lastIndexOf("'</details>' +\n      window.NANARD.box('Antes de guardar:"));

/* ---------- 3. Aviso de Nanard junto al botón, fuera del bloque ---------- */
check('T85-13 el aviso «Antes de guardar» sigue presente', nb.indexOf('Antes de guardar: la idea no se juzga al entrar') !== -1);
check('T85-14 el aviso va justo antes del botón Guardar idea', nb.indexOf('Antes de guardar:') < nb.indexOf('data-idea-add data-principal>Guardar idea</button>'));

/* ---------- 4. Validación sin cambios ---------- */
check('T85-15 solo el título es obligatorio al guardar', nb.indexOf("if (!titulo) { UTIL.toast('Ponle al menos un t\u00edtulo a la idea.', 'err'); return; }") !== -1);

/* ---------- 5. CSS ---------- */
check('T85-16 CSS .nb-form-mas presente', css.indexOf('.nb-form-mas') !== -1);
check('T85-17 CSS .nb-form-mas > summary clicable', css.indexOf('.nb-form-mas > summary') !== -1);

/* ---------- 6. Los parcours guidés no cambian ---------- */
check('T85-18 el formulario de chistes conserva su fieldset de origen', nb.indexOf('<fieldset class="origen-box" id="ch-origen-fs">') !== -1);
check('T85-19 el formulario de bits conserva sus pasos', nb.indexOf('1 \\u00b7 Nombra el bit: persona, t\\u00edtulo y premisa') !== -1);
check('T85-20 un solo bloque nb-form-mas en todo el cuaderno', nb.split('nb-form-mas').length - 1 === 1);

/* ---------- 7. Archivo único regenerado ---------- */
check('T85-21 solo: captura rápida presente', solo.indexOf('form-grid"><label>T\\u00edtulo<input id="idea-titulo"') !== -1);
check('T85-22 solo: bloque Más campos presente', solo.indexOf('nb-form-mas') !== -1);
check('T85-23 solo: aviso de Nanard junto al botón', solo.indexOf('Antes de guardar: la idea no se juzga al entrar') !== -1);

console.log('');
console.log('Turno 85: ' + okN + ' OK, ' + fallos + ' fallos');
if (fallos) process.exit(1);
