/* Turno 42 : etapa 4 del creador de bits automatizada (duración calculada y
   remates recogidos de la escalera), pestaña residual eliminada, resumen del
   camino compacto y persistencia del seguimiento confirmada en store. */
var fs = require('fs');
var nb = fs.readFileSync('js/notebook.js', 'utf8');
var rutas = fs.readFileSync('js/rutas.js', 'utf8');
var css = fs.readFileSync('styles.css', 'utf8');
var store = fs.readFileSync('js/store.js', 'utf8');
var soloPath = 'taller-standup-unsoloarchivo.html';
var solo = fs.existsSync(soloPath) ? fs.readFileSync(soloPath, 'utf8') : '';

var fails = 0, total = 0;
function check(name, cond) {
  total++;
  if (cond) console.log('OK   ' + name);
  else { fails++; console.log('FAIL ' + name); }
}
function count(src, needle) { return src.split(needle).length - 1; }

/* A - pestaña residual eliminada */
check('T42-01 bloquesTabsHTML eliminado de notebook.js', nb.indexOf('bloquesTabsHTML') === -1);
check('T42-02 bt-tab eliminado de notebook.js y styles.css', nb.indexOf('bt-tab') === -1 && css.indexOf('bt-tab') === -1 && css.indexOf('.bloques-tabs') === -1);
check('T42-03 renderBits abre directamente el header', nb.indexOf("    view.innerHTML =\n      '<header class=\"page-head\">") !== -1);

/* B - helpers de automatizacion */
check('T42-04 helper rematesDeSlots definido (punchline o ultima linea)', nb.indexOf('function rematesDeSlots(slots)') !== -1 && nb.indexOf("(c && c.punchline) || (String(sl.texto || '').split('\\n').filter(Boolean).pop() || '')") !== -1);
check('T42-05 helper duracionEstimada definido (140 palabras/min + 30 %, minutos enteros)', nb.indexOf('function duracionEstimada(txt)') !== -1 && nb.indexOf('Math.max(1, Math.round((w / 140) * 1.3))') !== -1);

/* C - formulario etapa 4 */
check('T42-06 campo Punchlines retirado del creador (quedan solo casilla de composicion y edicion rapida)', nb.indexOf('id="bit-punch"') === -1 && (nb.split('Punchlines').length - 1) === 2);
check('T42-07 Duracion y Tags presentes con Callbacks', nb.indexOf('<input id="bit-duracion"') !== -1 && nb.indexOf('<textarea id="bit-tags"') !== -1 && nb.indexOf('<textarea id="bit-callbacks"') !== -1);
check('T42-08 tip de duracion explicativo (medida manual manda)', nb.indexOf('Se calcula sola con tu texto (~140 palabras/min + 30 % de risas).') !== -1 && nb.indexOf('tu medida manda sobre la estimaci\u00f3n') !== -1);
check('T42-09 box Nanard de la etapa 4 acortado', nb.indexOf('Aqu\u00ed cierras el bit: la escalada de arriba te recuerda si el remate m\u00e1s fuerte est\u00e1 al final') !== -1 && nb.indexOf('La escalada de arriba se actualiza con los chistes que a\u00f1ades') === -1);

/* D - guardado automatico */
check('T42-10 duracion por defecto = duracionEstimada(txt) al guardar', nb.indexOf("duracion: view.querySelector('#bit-duracion').value || duracionEstimada(txt)") !== -1);
check('T42-11 punchlines automaticas = rematesDeSlots(slots).join', nb.indexOf("punchlines: rematesDeSlots(slots).join('\\n')") !== -1);
check('T42-12 lista de limpieza sin bit-punch', nb.indexOf("['bit-titulo', 'bit-tema', 'bit-premisa', 'bit-texto', 'bit-duracion', 'bit-tags'") !== -1);
check('T42-13 edicion completa sin mapeo bit-punch', nb.indexOf("'#bit-punch': b.punchlines") === -1);
check('T42-14 relleno en vivo de la duracion al componer el texto', nb.indexOf("if (dur && !dur.value && texto) dur.value = duracionEstimada(texto) || '';") !== -1);

/* E - resumen del camino compacto */
check('T42-15 h3 Resumen del camino con chip N de M - P %', rutas.indexOf('<h3>Resumen del camino <span class="chip">') !== -1 && rutas.indexOf("pasos \u00b7 ' + pr.pct + ' %</span></h3>") !== -1);
check('T42-16 chips del sommaire estilizados (base, hover, done, oscuro)', count(css, '.rt-sum-chip') >= 4 && css.indexOf('.rt-sum-chip.done') !== -1 && css.indexOf('body.tema-oscuro .rt-sum-chip.done') !== -1);

/* F - persistencia del seguimiento (punto 4 del usuario: comportamiento correcto) */
check('T42-17 seguirRuta persiste via scheduleSave', store.indexOf('seguirRuta') !== -1 && /seguirRuta[\s\S]{0,400}scheduleSave\(\)/.test(store));
check('T42-19 rutasActivas en defaultData (sobrevive a deepMergeDefaults al recargar)', store.indexOf('rutasActivas: []') !== -1);
check('T42-20 montar el texto rellena la duracion en vivo', nb.indexOf("if (durM && !durM.value && texto) durM.value = duracionEstimada(texto) || '';") !== -1);

/* G - archivo unico */
check('T42-18 archivo unico regenerado (helpers presentes, pestaña ausente)', solo.indexOf('function duracionEstimada(txt)') !== -1 && solo.indexOf('Resumen del camino <span class="chip">') !== -1 && solo.indexOf('bt-tab') === -1);

console.log('---');
console.log('VERIFY-T42: ' + (total - fails) + '/' + total + ' OK');
process.exit(fails ? 1 : 0);
