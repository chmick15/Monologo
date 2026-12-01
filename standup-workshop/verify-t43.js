/* Turno 43 : etapa 4 conectada al cuaderno — duración con medida manual y
   estimación visible, y recogida automática de Tags, Callbacks y Frase de
   cierre desde los chistes (o ideas de origen) etiquetados como tales. */
var fs = require('fs');
var nb = fs.readFileSync('js/notebook.js', 'utf8');
var store = fs.readFileSync('js/store.js', 'utf8');
var css = fs.readFileSync('styles.css', 'utf8');
var soloPath = 'taller-standup-unsoloarchivo.html';
var solo = fs.existsSync(soloPath) ? fs.readFileSync(soloPath, 'utf8') : '';

var fails = 0, total = 0;
function check(name, cond) {
  total++;
  if (cond) console.log('OK   ' + name);
  else { fails++; console.log('FAIL ' + name); }
}

/* A - Duracion: estimacion visible + medida manual */
check('T43-01 input de duracion conserva la edicion manual', nb.indexOf('<input id="bit-duracion" type="number" step="0.5" min="0"><span id="bit-dur-est" class="muted">') !== -1);
check('T43-02 indicador de estimacion en vivo (#bit-dur-est)', nb.indexOf("if (est) est.textContent = texto ? '~' + duracionEstimada(texto) + ' min estimados' : '';") !== -1 && nb.indexOf("if (estM) estM.textContent = texto ? '~' + duracionEstimada(texto) + ' min estimados' : '';") !== -1);
check('T43-03 tip: el tiempo cronometrado manda sobre la estimacion', nb.indexOf('Si lo cronometras en el escenario, escribe aqu\u00ed tu tiempo real: tu medida manda sobre la estimaci\u00f3n.') !== -1);

/* B - Recogida automatica desde etiquetas */
check('T43-04 helper normalizaEtq (sin acentos, minusculas)', nb.indexOf("function normalizaEtq(s)") !== -1 && nb.indexOf(".replace(/[\\u0300-\\u036f]/g, '')") !== -1);
check('T43-05 helper rematesEtiquetados (chiste o idea de origen)', nb.indexOf('function rematesEtiquetados(variantes)') !== -1 && nb.indexOf('c.origenIdea ? STORE.data.ideas.filter') !== -1 && nb.indexOf('etqs.concat(etqDe(idea))') !== -1);
check('T43-06 helper rellenarRecogidos solo rellena campos vacios', nb.indexOf("if (el && !el.value.trim() && rec[id].length) el.value = rec[id].join('\\n');") !== -1);
check('T43-07 variantes: tag/tags, callback/callbacks, cierre', nb.indexOf("rematesEtiquetados(['tag', 'tags'])") !== -1 && nb.indexOf("rematesEtiquetados(['callback', 'callbacks', 'call back'])") !== -1 && nb.indexOf("rematesEtiquetados(['cierre', 'cierre general', 'frase de cierre'])") !== -1);
check('T43-08 recogida en vivo al montar, al componer y al anadir a la escalera', nb.split('rellenarRecogidos();').length - 1 >= 3);
check('T43-09 fallback al guardar para tags, callbacks y cierre', nb.indexOf("tags: view.querySelector('#bit-tags').value || rematesEtiquetados(['tag', 'tags']).join('\\n')") !== -1 && nb.indexOf("cierre: view.querySelector('#bit-cierre').value || rematesEtiquetados(['cierre', 'cierre general', 'frase de cierre']).join('\\n')") !== -1);

/* C - consejos de Nanard con ejemplo */
check('T43-10 tip Tags con etiqueta y ejemplo', nb.indexOf('Si un chiste del bit lleva la etiqueta \u00abtag\u00bb, su remate aparece aqu\u00ed solo.') !== -1 && nb.indexOf('la maleta tambi\u00e9n opinaba') !== -1);
check('T43-11 tip Callbacks con etiqueta y ejemplo conservado', nb.indexOf('Si un chiste del bit lleva la etiqueta \u00abcallback\u00bb, aparece aqu\u00ed solo.') !== -1 && nb.indexOf('igual que los cupones: por si acaso') !== -1);
check('T43-12 tip Frase de cierre con etiqueta y ejemplo conservado', nb.indexOf('Si un chiste del bit lleva la etiqueta \u00abcierre\u00bb, se propone aqu\u00ed solo.') !== -1 && nb.indexOf('En esta casa tirar es un tr\u00e1mite, nunca un acto.') !== -1);

/* D - bug addBit: cierre nunca se guardaba al crear */
check('T43-14 addBit guarda el campo cierre', store.indexOf("callbacks: obj.callbacks || '', cierre: obj.cierre || ''") !== -1);

/* E - archivo unico */
check('T43-13 archivo unico regenerado con el Turno 43', solo.indexOf('function rematesEtiquetados(variantes)') !== -1 && solo.indexOf('bit-dur-est') !== -1 && solo.indexOf('tu medida manda sobre la estimaci\u00f3n') !== -1);

console.log('---');
console.log('VERIFY-T43: ' + (total - fails) + '/' + total + ' OK');
process.exit(fails ? 1 : 0);
