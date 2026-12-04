/* verify-t83.js — Turno 83: edición unificada en la tarjeta (P2).
   1) Mis chistes estrena edit-zone en la tarjeta (mismo modelo que ideas y
      bits desde el Turno 40): «Editar» despliega los campos en la propia
      tarjeta, con Guardar cambios / Cancelar en el sitio. Se acabó el salto
      al formulario de arriba (fricción F6).
   2) El formulario superior de chistes queda SOLO para crear: se retiran el
      modo edición (editandoCh, cargarEnFormulario, modoCreacion), el banner
      y los botones «Guardar como nuevo chiste» / «Cancelar edición».
   3) Mis bits no cambia: ya tenía edición rápida en tarjeta + «Editar
      completo (escalera y puentes)» hacia el formulario (Turno 40).
   4) CSS: .ch-edit-banner se retira; .edit-zone sigue disponible.
   5) El archivo único generado contiene todo lo anterior.
   Ejecutar: node verify-t83.js */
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

function veces(paja, aguja) {
  var n = 0, i = paja.indexOf(aguja);
  while (i !== -1) { n++; i = paja.indexOf(aguja, i + aguja.length); }
  return n;
}

/* ---------- 1. Edit-zone en la tarjeta de chiste ---------- */
check('T83-01 edit-zone con título «Edición rápida» en la tarjeta de chiste', veces(nb, "'<div class=\"edit-zone\" hidden>' +\n          '<h5>Edición rápida</h5>'") >= 3);
check('T83-02 campo Premisa editable en la tarjeta', nb.indexOf('data-f="premisa" rows="2">\' + UTIL.esc(c.premisa)') !== -1);
check('T83-03 campo Setup editable en la tarjeta', nb.indexOf('data-f="setup" rows="2">\' + UTIL.esc(c.setup)') !== -1);
check('T83-04 campo Punchline editable en la tarjeta', nb.indexOf('data-f="punchline" rows="2">\' + UTIL.esc(c.punchline)') !== -1);
check('T83-05 campos Tags y Técnica en form-grid de la tarjeta', nb.indexOf('data-f="tags" rows="2">\' + UTIL.esc(c.tags)') !== -1 && nb.indexOf('data-f="tecnica" type="text" list="tecnicas-dl"') !== -1);
check('T83-06 Estado y Persona con data-f (se guardan en la edición rápida)', nb.indexOf('data-f="estado">\' + ESTADOS.map') !== -1 && nb.indexOf('data-f="personaId">\' + (STORE.getPersonas()') !== -1);
check('T83-07 Etiquetas con sugerencias en la tarjeta (etq-ed-ch-)', nb.indexOf('etq-ed-ch-\' + c.id') !== -1 && veces(nb, "sugerenciasEtq('etq-ed-ch-' + c.id)") === 1);
check('T83-08 botones Guardar cambios / Cancelar en la tarjeta (3 vistas: ideas, chistes, bits)', veces(nb, 'data-save-edit data-principal>Guardar cambios</button>') >= 3 && veces(nb, 'data-cancel-edit>Cancelar</button>') >= 3);
check('T83-08b doble guardado conservado en la tarjeta: «Guardar como nuevo chiste»', nb.indexOf('data-save-new>Guardar como nuevo chiste</button>') !== -1 && nb.indexOf("campos.origenIdea = original ? (original.origenIdea || '') : '';") !== -1);

/* ---------- 2. Comportamiento del guardado inline ---------- */
check('T83-09 «Editar» alterna la edit-zone (mismo patrón que ideas y bits)', veces(nb, "card.querySelector('[data-edit]').addEventListener('click', function () { editZone.hidden = !editZone.hidden; });") >= 3);
check('T83-10 guardado inline con validación de premisa/setup/remate', nb.indexOf("if (!String(campos.premisa || '').trim() && !String(campos.setup || '').trim() && !String(campos.punchline || '').trim()) { UTIL.toast('Escribe al menos la premisa, el setup o el remate.', 'err'); return; }") !== -1);
check('T83-11 guardado inline pasa por STORE.updateChiste', nb.indexOf('STORE.updateChiste(id, campos);') !== -1);
check('T83-12 etiquetas parseadas desde el campo de texto', nb.indexOf("campos.etiquetas = String(campos.etiquetas || '').split(',')") !== -1);

/* ---------- 3. El formulario superior queda solo para crear ---------- */
check('T83-13 sin modo edición en el formulario (editandoCh retirado)', nb.indexOf('editandoCh') === -1 && nb.indexOf('cargarEnFormulario') === -1 && nb.indexOf('modoCreacion') === -1);
check('T83-14 banner de edición retirado del formulario', nb.indexOf('ch-edit-banner') === -1);
check('T83-15 botones «Guardar como nuevo chiste» y «Cancelar edición» retirados', nb.indexOf('data-ch-add-new') === -1 && nb.indexOf('data-ch-cancel') === -1);
check('T83-16 el botón de crear sigue presente y con su flujo de origen', nb.indexOf('data-ch-add data-principal>Guardar chiste</button>') !== -1 && nb.indexOf("view.querySelector('[data-ch-add]').addEventListener") !== -1);

/* ---------- 4. Mis bits sin cambios (modelo ya unificado) ---------- */
check('T83-17 bits: edición rápida en tarjeta intacta', nb.indexOf('data-edit title="Campos de la ficha') !== -1);
check('T83-18 bits: acceso a la escalera intacto (Editar completo)', nb.indexOf('data-goto-full>Editar completo (escalera y puentes)</button>') !== -1 && nb.indexOf('editarBitCompleto') !== -1);

/* ---------- 5. CSS ---------- */
check('T83-19 CSS .edit-zone sigue disponible para las tres vistas', css.indexOf('.edit-zone') !== -1);
check('T83-20 CSS .ch-edit-banner retirado', css.indexOf('.ch-edit-banner') === -1);

/* ---------- 6. Archivo único regenerado ---------- */
check('T83-21 solo: edit-zone de chistes presente', solo.indexOf('data-f="punchline" rows="2">') !== -1 && solo.indexOf('etq-ed-ch-') !== -1);
check('T83-22 solo: sin rastro del modo edición del formulario', solo.indexOf('ch-edit-banner') === -1 && solo.indexOf('data-ch-cancel') === -1 && solo.indexOf('data-ch-add-new') === -1);
check('T83-23 solo: bits intactos (editar completo)', solo.indexOf('Editar completo (escalera y puentes)') !== -1);

check('T83-24 solo: doble guardado presente en la tarjeta', solo.indexOf('data-save-new>Guardar como nuevo chiste</button>') !== -1);

console.log('');
console.log('Turno 83: ' + okN + ' OK, ' + fallos + ' fallos');
if (fallos) process.exit(1);
