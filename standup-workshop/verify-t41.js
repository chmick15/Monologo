/* Turno 41 : legends de los origen-box dentro del marco, iconos Nanard anclados
   arriba a la derecha del label, tooltip canonico (una sola definicion) legible,
   posicionamiento preferente bajo el icono alineado a la derecha. */
var fs = require('fs');
var nb = fs.readFileSync('js/notebook.js', 'utf8');
var app = fs.readFileSync('js/app.js', 'utf8');
var css = fs.readFileSync('styles.css', 'utf8');
var soloPath = 'taller-standup-unsoloarchivo.html';
var solo = fs.existsSync(soloPath) ? fs.readFileSync(soloPath, 'utf8') : '';

var fails = 0, total = 0;
function check(name, cond) {
  total++;
  if (cond) console.log('OK   ' + name);
  else { fails++; console.log('FAIL ' + name); }
}
function count(src, needle) { return src.split(needle).length - 1; }

/* A · Legend dentro del marco */
check('T41-01 legend pastilla: float left + ancho completo + fondo tarjeta', css.indexOf('fieldset.origen-box > legend {\n  float: left; width: 100%;') !== -1 && css.indexOf('border-radius: 999px;\n}\nfieldset.origen-box > legend ~ *') !== -1);
check('T41-02 clear para el contenido tras la legend flotante', css.indexOf('fieldset.origen-box > legend ~ * { clear: both; }') !== -1);
check('T41-03 padding superior del origen-box ampliado', css.indexOf('padding: .75rem .75rem .75rem;') !== -1);
check('T41-04 tipografia de legend conservada', css.indexOf('.origen-box legend { font-weight: 700; font-size: .9rem; }') !== -1);
check('T41-05 legend sub conserva su tamano menor', css.indexOf('fieldset.origen-box.sub > legend { font-size: .84rem; }') !== -1);

/* B · Icono Nanard anclado */
check('T41-06 icono Nanard absoluto arriba a la derecha del label', css.indexOf('.nanard-ico { position: absolute; right: .15rem; top: .1rem;') !== -1);
check('T41-07 excepcion bit-slot-ten: icono en linea (no tapa el select)', css.indexOf('.bit-slot-ten .nanard-ico { position: static; margin-left: .25rem; }') !== -1);
check('T41-08 edit-zone labels block + posicionados (ancla correcta)', css.indexOf('.edit-zone > label { display: block; position: relative;') !== -1);
check('T41-09 ancras position relative ampliadas (edit-zone label, puentes-recap)', css.indexOf('.form-grid label, .nb-form label, .edit-zone label, .puentes-recap, .an-toolbar, .page-head { position: relative; }') !== -1);

/* C · Tooltip canonico */
check('T41-10 una sola definicion de .nanard-tip-txt', count(css, '\n.nanard-tip-txt {') === 1);
check('T41-11 z-index 65 (sobre las cartas, bajo modales y Nanard)', css.indexOf('z-index: 65;') !== -1);
check('T41-12 ancho max-content limitado a 320px/80vw', css.indexOf('width: max-content; max-width: min(320px, 80vw);') !== -1);
check('T41-13 tip alineado a la derecha bajo el icono (left auto, right 0)', css.indexOf('position: absolute; left: auto; right: 0; top: calc(100% + 6px); z-index: 65;') !== -1);
check('T41-14 legibilidad: fuente .84rem, interlineado 1.5', css.indexOf('font-size: .84rem; line-height: 1.5;') !== -1);
check('T41-15 caret apuntando al icono (::before borde + ::after fondo)', css.indexOf('.nanard-tip-txt::before') !== -1 && css.indexOf('.nanard-tip-txt::after') !== -1);
check('T41-16 reglas tip-info/tip-ej conservadas tras la fusion', css.indexOf('.nanard-tip-txt .tip-info { margin-top: 0; font-weight: 500; }') !== -1 && css.indexOf('.nanard-tip-txt .tip-ej { margin-bottom: 0; font-style: italic;') !== -1);
check('T41-17 el bloque duplicado antiguo desaparecio', css.indexOf('width: max-content; max-width: min(80vw, 320px); padding: .5rem .65rem;') === -1);

/* D · Posicionamiento JS */
check('T41-18 positionarTips prefiere colocar debajo, alineado a la derecha', app.indexOf('var bajo = Math.max(-a.left + 8, Math.min(a.width - w, vw - 8 - (a.left + w)));') !== -1 && app.indexOf('if (a.top + a.height + 6 + h <= vh - 8) { dx = bajo; dy = a.height + 6; }') !== -1);
check('T41-19 los fallbacks (derecha, izquierda, arriba) siguen presentes', app.indexOf('dx = derecha; dy = 0;') !== -1 && app.indexOf('dx = izquierda; dy = 0;') !== -1 && app.indexOf('dy = -h - 6;') !== -1);

/* E · Estructura que se beneficia */
check('T41-20 los 10 fieldsets origen-box siguen presentes (5 chistes + 5 bits)', count(nb, '<fieldset') === 10 && count(nb, 'fieldset class="origen-box') === 10);
check('T41-21 el fieldset de origen de chistes conserva su id', nb.indexOf('<fieldset class="origen-box" id="ch-origen-fs">') !== -1);
check('T41-22 los tips siguen generandose con la misma funcion', nb.indexOf("'<span class=\"nanard-ico\" tabindex=\"0\">' + b +") !== -1);

/* F · archivo unico */
check('T41-23 archivo unico regenerado con el Turno 41', solo.indexOf('fieldset.origen-box > legend') !== -1 && solo.indexOf('.nanard-tip-txt::before') !== -1 && solo.indexOf('var bajo = Math.max') !== -1);

console.log('---');
console.log('VERIFY-T41: ' + (total - fails) + '/' + total + ' OK');
process.exit(fails ? 1 : 0);
