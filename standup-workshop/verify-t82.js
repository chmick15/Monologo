/* verify-t82.js — Turno 82: jerarquía ideas → chistes → bits (P1).
   1) Botón «Evolucionar a chiste» en cada tarjeta de idea: navega a
      #/chistes/origen-<ideaId>.
   2) Botón «Importar en un bit nuevo» en cada tarjeta de chiste: navega a
      #/bits/origen-<chisteId>.
   3) El router pasa el tercer argumento (arg) a renderChistes y renderBits.
   4) renderChistes preselecciona la idea como origen: abre el formulario,
      marca «De una idea de mi banco», selecciona la idea, muestra el aviso
      de Nanard y hace scroll al formulario.
   5) renderBits importa el chiste en la escalera: abre el formulario,
      dispara [data-bit-src-copy], muestra el aviso de Nanard.
   6) El archivo único generado contiene todo lo anterior.
   Ejecutar: node verify-t82.js */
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
var app = leer('js/app.js');
var solo = leer('taller-standup-unsoloarchivo.html');

/* ---------- 1. Botón en las tarjetas de ideas ---------- */
check('T82-01 botón «Evolucionar a chiste» con data-evol-ch', nb.indexOf('data-evol-ch data-idea=') !== -1);
check('T82-02 etiqueta «Evolucionar a chiste»', nb.indexOf('Evolucionar a chiste') !== -1);
check('T82-03 handler data-evol-ch navega a #/chistes/origen-', /data-evol-ch[^]*?window\.location\.hash = '#\/chistes\/origen-' \+ id/.test(nb));

/* ---------- 2. Botón en las tarjetas de chistes ---------- */
check('T82-04 botón «Importar en un bit nuevo» con data-evol-bit', nb.indexOf('data-evol-bit data-ch=') !== -1);
check('T82-05 etiqueta «Importar en un bit nuevo»', nb.indexOf('Importar en un bit nuevo') !== -1);
check('T82-06 handler data-evol-bit navega a #/bits/origen-', /data-evol-bit[^]*?window\.location\.hash = '#\/bits\/origen-' \+ id/.test(nb));

/* ---------- 3. Router: tercer argumento ---------- */
check('T82-07 router pasa arg a renderChistes', app.indexOf("'chistes': function (a, arg) { NOTEBOOK.renderChistes(view, a, arg); },") !== -1);
check('T82-08 router pasa arg a renderBits', app.indexOf("'bits': function (a, arg) { NOTEBOOK.renderBits(view, a, arg); },") !== -1);
check('T82-09 renderChistes acepta arg', nb.indexOf('N.renderChistes = function (view, actions, arg)') !== -1);
check('T82-10 renderBits acepta arg', nb.indexOf('N.renderBits = function (view, actions, arg)') !== -1);

/* ---------- 4. Preselección en renderChistes ---------- */
check('T82-11 parseo origen-<id> en chistes', nb.indexOf("/^origen-(.+)$/.exec(arg || '')") !== -1);
check('T82-12 aviso #ch-origen-aviso existe en el formulario', nb.indexOf('id="ch-origen-aviso"') !== -1);
check('T82-13 aviso de evolución con Nanard', nb.indexOf('Est\\u00e1s evolucionando la idea') !== -1);
check('T82-14 marca el radio «existente» y dispara change', /rEx\.checked = true; rEx\.dispatchEvent\(new Event\('change'\)\)/.test(nb));
check('T82-15 selecciona la idea en #ch-origen y dispara change', /selOr\.value = ideaOr\.id; selOr\.dispatchEvent\(new Event\('change'\)\)/.test(nb));
check('T82-16 abre el formulario (details.nb-form-crear)', nb.indexOf('detOr.open = true') !== -1);

/* ---------- 5. Preselección en renderBits ---------- */
check('T82-17 importa el chiste vía [data-bit-src-copy].click()', nb.indexOf("btnOr.click()") !== -1 && nb.indexOf("'[data-bit-src-copy=\"' + mOrB[1] + '\"]'") !== -1);
check('T82-18 aviso de creación de bit con Nanard', nb.indexOf('Est\\u00e1s creando un bit a partir del chiste') !== -1);
check('T82-19 aviso #bit-edit-aviso rellenado', /avOrB\.innerHTML = window\.NANARD\.box\(/.test(nb));
check('T82-20 abre el formulario de bits', nb.indexOf('detOrB.open = true') !== -1);

/* ---------- 6. Archivo único regenerado ---------- */
check('T82-21 solo: botón Evolucionar a chiste', solo.indexOf('Evolucionar a chiste') !== -1);
check('T82-22 solo: botón Importar en un bit nuevo', solo.indexOf('Importar en un bit nuevo') !== -1);
check('T82-23 solo: hash #/chistes/origen-', solo.indexOf("'#/chistes/origen-' + id") !== -1);
check('T82-24 solo: hash #/bits/origen-', solo.indexOf("'#/bits/origen-' + id") !== -1);
check('T82-25 solo: aviso de evolución', solo.indexOf('Est\\u00e1s evolucionando la idea') !== -1);
check('T82-26 solo: aviso de creación de bit', solo.indexOf('Est\\u00e1s creando un bit a partir del chiste') !== -1);
check('T82-27 solo: router pasa arg a chistes/bits', solo.indexOf("renderChistes(view, a, arg)") !== -1 && solo.indexOf("renderBits(view, a, arg)") !== -1);

console.log('');
console.log('Turno 82: ' + okN + ' OK, ' + fallos + ' fallos');
if (fallos) process.exit(1);
