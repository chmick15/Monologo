/* Turno 86 (petites victoires, P5): verificar
   - Componer desde bits como seccion de mismo nivel (sin anidacion doble)
   - Contadores "usado en" clicables con filtro de hijos y pucita quitable
   - Ctrl/Cmd+Enter para la accion principal (creacion y edicion inline) */
var fs = require('fs');
var ok = 0, fail = 0;
function check(id, desc, cond) {
  if (cond) { ok++; console.log('OK    ' + id + ' ' + desc); }
  else { fail++; console.log('FAIL  ' + id + ' ' + desc); }
}
var nb = fs.readFileSync('js/notebook.js', 'utf8');
var ap = fs.readFileSync('js/app.js', 'utf8');
var css = fs.readFileSync('styles.css', 'utf8');
var solo = fs.readFileSync('taller-standup-unsoloarchivo.html', 'utf8');

/* A. Componer: seccion de mismo nivel */
check('T86-01', 'Componer ya no esta anidado: el boton Crear texto cierra la 1a seccion antes del bloque tx-componer', nb.indexOf('data-tx-add data-principal>Crear texto</button></details></section>\' +') < nb.indexOf('<details class="nb-form-crear tx-componer">'));
check('T86-02', 'Componer es una seccion propia nb-form nb-form-top con clase tx-componer', nb.indexOf('<section class="nb-form nb-form-top"><details class="nb-form-crear tx-componer">') !== -1);
check('T86-03', 'El bloque Componer tiene su titulo propio', nb.indexOf("<h3 class=\"nb-crear-titulo\">Componer desde bits</h3>") !== -1);
check('T86-04', 'Dos botones Crear texto (uno por seccion)', nb.split('data-tx-add data-principal>Crear texto').length - 1 === 2);
check('T86-05', 'Los dos botones se ligan con querySelectorAll', nb.indexOf("Array.prototype.forEach.call(view.querySelectorAll('[data-tx-add]'), function (bAdd) { bAdd.addEventListener('click', txCrear); });") !== -1);
check('T86-06', 'La funcion de creacion se llama txCrear', nb.indexOf('    function txCrear() {') !== -1);
check('T86-07', 'El aviso de copia unica sigue en el bloque Componer', nb.indexOf('material usado del texto.') > nb.indexOf('tx-componer'));

/* B. Contadores usados en clicables */
check('T86-08', 'chipUsos enlaza chistes hijos de una idea', nb.indexOf("'#/chistes/hijos-idea-' + id") !== -1);
check('T86-09', 'chipUsos enlaza bits hijos de un chiste', nb.indexOf("'#/bits/hijos-ch-' + id") !== -1);
check('T86-10', 'chipUsos enlaza textos por tipo de origen', nb.indexOf("'#/textos/hijos-idea-' + id") !== -1 && nb.indexOf("'#/textos/hijos-ch-' + id") !== -1 && nb.indexOf("'#/textos/hijos-bit-' + id") !== -1);
check('T86-11', 'Sin tipo conocido: texto sin enlace (sin hash)', nb.indexOf("(tipo === 'bit' ? '#/textos/hijos-bit-' + id : ''))") !== -1);

/* C. Filtro de hijos por vista */
check('T86-12', 'Chistes: regex hijos-idea + filtro por origenIdea', nb.indexOf("/^hijos-idea-(.+)$/.exec(arg || '')") !== -1 && nb.indexOf('if (filtroHijosCh && c.origenIdea !== filtroHijosCh) return false;') !== -1);
check('T86-13', 'Bits: regex hijos-ch + filtro por origenChiste', nb.indexOf("/^hijos-ch-(.+)$/.exec(arg || '')") !== -1 && nb.indexOf('if (filtroHijosBt && b.origenChiste !== filtroHijosBt) return false;') !== -1);
check('T86-14', 'Textos: regex hijos-(idea|ch|bit) y firma con arg', nb.indexOf("/^hijos-(idea|ch|bit)-(.+)$/.exec(arg || '')") !== -1 && nb.indexOf('function (view, actions, arg) {') !== -1);
check('T86-15', 'Textos: filtro combina ideaId/bitId y materiales', nb.indexOf("t.ideaId !== filtroHijosTx.id && !matsTx.some") !== -1 && nb.indexOf("t.bitId !== filtroHijosTx.id && !matsTx.some") !== -1);
check('T86-16', 'Router pasa arg a la vista textos', ap.indexOf("'textos': function (a, arg) { NOTEBOOK.renderTextos(view, a, arg); }") !== -1);
check('T86-17', 'Pucita quitable data-quit-hijos: 1 en chipHijos + 3 bindings', nb.split('data-quit-hijos').length - 1 === 4);
check('T86-18', 'chipHijos helper definido', nb.indexOf('function chipHijos(id, tipoStore) {') !== -1);
check('T86-19', 'Los contadores de vacio cuentan el filtro de hijos', nb.indexOf('!!filtroEstadoCh || !!filtroHijosCh') !== -1 && nb.indexOf('!!filtroEstadoBt || !!filtroHijosBt') !== -1 && nb.indexOf('!!filtroEstadoTx || !!filtroHijosTx') !== -1);

/* D. Ctrl/Cmd+Enter */
check('T86-20', 'Listener global Ctrl/Cmd+Enter', nb.indexOf("if (!(ev.ctrlKey || ev.metaKey) || ev.key !== 'Enter') return;") !== -1 && nb.indexOf("el.closest('.nb-form-crear, .edit-zone')") !== -1);
check('T86-21', 'data-principal en los 4 formularios de creacion', nb.split('data-idea-add data-principal').length - 1 === 1 && nb.split('data-ch-add data-principal').length - 1 === 1 && nb.split('data-bit-add data-principal').length - 1 === 1 && nb.split('data-tx-add data-principal').length - 1 === 2);
check('T86-22', 'data-principal en las 3 zonas de edicion inline', nb.split('data-save-edit data-principal').length - 1 === 3);
check('T86-23', 'El listener hace preventDefault y click', nb.indexOf('    ev.preventDefault();\n    btn.click();') !== -1);

/* E. Regeneracion y estilo */
check('T86-24', 'Archivo unico regenerado con los cambios', solo.indexOf('nb-form-crear tx-componer') !== -1 && solo.indexOf('data-quit-hijos') !== -1 && solo.indexOf("ev.key !== 'Enter'") !== -1);
check('T86-25', 'CSS para enlaces dentro de chip-uso', css.indexOf('.chip-uso a { color: inherit; text-decoration: underline; }') !== -1);
check('T86-26', 'Sin doble imbricacion: el antiguo opener anidado desaparecio', nb.indexOf('\n      \'<details class="nb-form-crear tx-componer">') === -1 && nb.split('tx-componer').length - 1 === 1);

console.log('\nTurno 86: ' + ok + ' OK, ' + fail + ' fallos');
process.exit(fail ? 1 : 0);
