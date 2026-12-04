/* Turno 44 : duración en minutos enteros (estimación y campos step 1) y
   camino del menú con la misma tipografía que las demás entradas de la lista. */
var fs = require('fs');
var nb = fs.readFileSync('js/notebook.js', 'utf8');
var css = fs.readFileSync('styles.css', 'utf8');
var soloPath = 'taller-standup-unsoloarchivo.html';
var solo = fs.existsSync(soloPath) ? fs.readFileSync(soloPath, 'utf8') : '';

var fails = 0, total = 0;
function check(name, cond) {
  total++;
  if (cond) console.log('OK   ' + name);
  else { fails++; console.log('FAIL ' + name); }
}

/* A - minutos enteros */
check('T44-01 duracionEstimada redondea a minutos enteros (minimo 1)', nb.indexOf('return w ? Math.max(1, Math.round((w / 140) * 1.3)) : 0;') !== -1);
check('T44-02 ninguna formula decimal residual (* 1.3 * 10 / 10)', nb.indexOf('* 1.3 * 10') === -1);
check('T44-03 estado del texto compuesto usa el helper', nb.indexOf("+ duracionEstimada(texto) + ' min estimados.'") !== -1);
check('T44-04 mensaje de montar usa el helper', nb.indexOf("+ duracionEstimada(texto) + ' min estimados.</p>'") !== -1);
check('T44-05 chequeos y filas de bits/textos usan el helper', nb.indexOf('var est = parseFloat(b.duracion) || duracionEstimada(b.texto);') !== -1 && nb.indexOf('var min = duracionEstimada(b.texto);') !== -1 && nb.indexOf('var min = duracionEstimada(t.contenido);') !== -1);
check('T44-06 estadisticas del editor de texto usan el helper', nb.indexOf("~' + duracionEstimada(t.contenido) + ' min estimados (140 palabras/min + 30 % por risas)") !== -1);
check('T44-07 campos de duracion con step 1 (creador y edicion rapida)', nb.indexOf('<input id="bit-duracion" type="number" step="1" min="0">') !== -1 && nb.indexOf('<input data-f="duracion" type="number" step="1" min="0"') !== -1 && nb.indexOf('step="0.5"') === -1);

/* B - camino del menu como el resto de entradas */
check('T44-08 summary del camino con tipografia de enlace (.92rem, sin mayusculas)', css.indexOf('font-size: .92rem; text-transform: none; letter-spacing: normal;') !== -1);
check('T44-09 padding y radio de los items de la lista', css.indexOf('color: var(--ink); padding: .5rem .75rem; margin: .25rem 0; border-radius: 8px;') !== -1);
check('T44-10 hover con fondo como los enlaces', css.indexOf('.nav-camino > summary.nav-sep:hover { background: var(--bg-inset); }') !== -1);

/* C - archivo unico */
check('T44-11 archivo unico regenerado con el Turno 44', solo.indexOf('Math.max(1, Math.round((w / 140) * 1.3))') !== -1 && solo.indexOf('font-size: .92rem; text-transform: none;') !== -1);

console.log('---');
console.log('VERIFY-T44: ' + (total - fails) + '/' + total + ' OK');
process.exit(fails ? 1 : 0);
