/* Turno 40 : formularios de edicion (Mis chistes, Mis bits, Mis personajes, Mis ideas)
   - ideas: form-grid Estado/Etiquetas cerrado antes del bloque Persona (sin anidamiento)
   - bits: textarea transiciones residual sustituida por recap de puentes + acceso a edicion completa
   - bits: botones clarificados (Editar rapido / Editar completo) + h5 Edicion rapida
   - chistes: fieldset de origen oculto al editar + banner de edicion + notas rows 2
   (adaptado al Turno 83: la edicion del chiste vive ahora en la tarjeta; el
    formulario superior queda solo para crear y el banner desaparece)
   - personajes: ficha en form-grid, confirmacion al volver con cambios, Usar esta persona, contador plural
   - CSS: .puentes-recap, .ch-edit-banner, .nb-ejemplos
*/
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
function HAS(src, needle) { return src.indexOf(needle) !== -1; }

/* A · Mis ideas */
check('T40-01 edit-zone ideas: form-grid Estado/Etiquetas cerrado antes de Persona', HAS(nb, "sugerenciasEtq('etq-ed-idea-' + it.id) +\n          '</div>' +"));
check('T40-02 edit-zone ideas: bloque Persona en form-grid propio (sin anidar)', HAS(nb, "'</div>' +\n          '<div class=\"form-grid\"><label>Persona esc"));
check('T40-03 edit-zone ideas: titulo h5 Edicion rapida', HAS(nb, "'<div class=\"edit-zone\" hidden>' +\n          '<h5>Edici\u00f3n r\u00e1pida</h5>'"));

/* B · Mis bits */
check('T40-04 la textarea residual data-f transiciones desaparece', nb.indexOf('data-f="transiciones"') === -1);
check('T40-05 recap de puentes en la edit-zone con tip de Nanard', HAS(nb, '<div class="puentes-recap"><h5>Puentes (transiciones entre chistes)</h5>') && HAS(nb, 'puentesRecapHTML(b)'));
check('T40-06 helper puentesRecapHTML definido (etiquetas de la escalera o Chiste N)', HAS(nb, 'function puentesRecapHTML(b)') && HAS(nb, "esc[i] || 'Chiste ' + (i + 1)"));
check('T40-07 recap sin puentes avisa y remite a la edicion completa', HAS(nb, 'Sin puentes todav\u00eda: se escriben en la escalera'));
check('T40-08 boton Editar completo (escalera y puentes) en la recap', HAS(nb, 'data-goto-full>Editar completo (escalera y puentes)</button>'));
check('T40-09 bind del boton data-goto-full', HAS(nb, "card.querySelector('[data-goto-full]').addEventListener('click'"));
check('T40-10 boton Editar rapido con title explicativo', HAS(nb, 'data-edit title="Campos de la ficha'));
check('T40-11 boton Editar completo con title explicativo', HAS(nb, 'data-bit-full="1" title="Edici\u00f3n guiada'));
check('T40-12 Transiciones legacy en la carta solo si no hay escalera/puentes', HAS(nb, '(!((b.escalera && b.escalera.length) || (b.puentes && b.puentes.length)) && b.transiciones'));
check('T40-13 tip de Nanard en Persona escenica de la edit-zone bits', HAS(nb, 'Su actitud y su voz deben notarse'));
check('T40-14 Persona y Etiquetas de la edit-zone bits en labels de ancho completo', HAS(nb, "'</select></label>' +\n          '<label>Etiquetas<input id=\"etq-ed-bit-"));

/* C · Mis chistes */
check('T40-15 fieldset de origen con id para ocultarlo al editar', HAS(nb, '<fieldset class="origen-box" id="ch-origen-fs">'));
check('T40-16 banner de edicion eliminado: la edicion del chiste pasa a la tarjeta (Turno 83)', nb.indexOf('ch-edit-banner') === -1);
check('T40-17 el formulario superior ya no entra en modo edicion (Turno 83)', nb.indexOf('editandoCh') === -1 && nb.indexOf('cargarEnFormulario') === -1);
check('T40-18 modoCreacion retirado: el formulario superior queda en modo creacion (Turno 83)', nb.indexOf('modoCreacion') === -1);
check('T40-19 Notas del chiste con rows 2', HAS(nb, 'ch-notas" rows="2"'));

/* D · Mis personajes */
check('T40-20 boton Usar esta persona', HAS(nb, '">Usar esta persona</button>'));
check('T40-21 contador al plural Mis personajes', HAS(nb, "<h3>Mis personajes (' + personas.length + ')</h3>"));
check('T40-22 ficha de personaje en form-grid de dos columnas', HAS(nb, "'<div class=\"form-grid\">' +\n        PERSONA_CAMPOS.map"));
check('T40-23 confirmacion al volver con cambios sin guardar', HAS(nb, 'dirty && !window.confirm') && HAS(nb, 'Hay cambios sin guardar en esta ficha'));
check('T40-24 dirty se resetea al guardar', HAS(nb, "dirty = false;") );
check('T40-25 boton Guardar cambios en la ficha', HAS(nb, 'data-per-save>Guardar cambios</button>'));

/* E · CSS */
check('T40-26 CSS .puentes-recap', HAS(css, '.puentes-recap'));
check('T40-27 CSS .ch-edit-banner eliminado con el modo edicion del formulario (Turno 83)', css.indexOf('.ch-edit-banner') === -1);
check('T40-28 CSS .nb-ejemplos', HAS(css, '.nb-ejemplos'));
check('T40-29 CSS .edit-zone h5 sigue disponible para el titulo de zona', HAS(css, '.edit-zone h5'));

/* F · archivo unico */
check('T40-30 archivo unico regenerado con el Turno 40 (banner retirado en el Turno 83)', solo.indexOf('puentes-recap') !== -1 && solo.indexOf('ch-edit-banner') === -1 && solo.indexOf('nb-ejemplos {') !== -1 && solo.indexOf('data-f="transiciones"') === -1);

console.log('---');
console.log('VERIFY-T40: ' + (total - fails) + '/' + total + ' OK');
process.exit(fails ? 1 : 0);
