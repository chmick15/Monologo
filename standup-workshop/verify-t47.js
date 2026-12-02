/* Turno 47 : Mis escritos (vistas puras + marcado compartido en el elemento) y
   Comedy Buddy (.nrd detectado por tipo, copia en zona buddy separada, diffs,
   comentarios con estado y Nanard, envio update-o-crear sin duplicar). */
var fs = require('fs');
function HAS(f, needle) { return fs.readFileSync(f, 'utf8').indexOf(needle) !== -1; }
function NOT(f, needle) { return fs.readFileSync(f, 'utf8').indexOf(needle) === -1; }
var soloPath = 'taller-standup-unsoloarchivo.html';
var solo = fs.existsSync(soloPath) ? fs.readFileSync(soloPath, 'utf8') : '';

var fails = 0, total = 0;
function check(id, name, cond) {
  total++;
  if (cond) console.log('OK   ' + id + ' ' + name);
  else { fails++; console.log('FAIL ' + id + ' ' + name); }
}

check('T47-01', 'Mis escritos: tres pestañas (todos / trabajados / validados)', HAS('js/escritos.js', "id: 'todos'") && HAS('js/escritos.js', "id: 'trabajados'") && HAS('js/escritos.js', "id: 'validados'"));
check('T47-02', 'Mis escritos es una vista pura (referencias al cuaderno)', HAS('js/escritos.js', 'coleccion()') && HAS('js/escritos.js', "'#/texto/' + t.id") && !HAS('js/escritos.js', 'unshift'));
check('T47-03', 'el marcado compartido vive EN el elemento (store)', HAS('js/store.js', 'it.compartido = !!on;') && HAS('js/escritos.js', 'setCompartido'));
check('T47-04', 'validados = Validado o Probado en público', HAS('js/escritos.js', "it.estado === 'Validado' || it.estado === 'Probado en p\\u00fablico'"));
check('T47-05', 'colección cubre textos, bits y chistes', HAS('js/escritos.js', 'd.textos') && HAS('js/escritos.js', 'd.bits') && HAS('js/escritos.js', 'd.chistes'));

check('T47-06', 'Buddy: detección de los 4 tipos desde el .nrd', HAS('js/buddy.js', "idea: 'ideas', chiste: 'chistes', bit: 'bits', texto: 'textos'"));
check('T47-07', 'Buddy: usa importNRD, nunca fusiona solo', HAS('js/buddy.js', 'STORE.importNRD(texto, frase)') && !/STORE\.importNRD[\s\S]{0,200}scheduleSave/.test(fs.readFileSync('js/buddy.js', 'utf8')));
check('T47-08', 'Buddy: copia en zona buddy separada del store', HAS('js/store.js', 'buddySave: function') && HAS('js/store.js', 'buddyGet: function') && HAS('js/store.js', 'buddy: {},'));
check('T47-09', 'Buddy: dos columnas original / copia', HAS('js/buddy.js', 'buddy-cols') && HAS('js/buddy.js', 'buddy-origen') && HAS('js/buddy.js', 'data-buddy-campo'));
check('T47-10', 'Buddy: diff resaltado (añadido / eliminado)', HAS('js/buddy.js', 'd-wins') && HAS('js/buddy.js', 'd-wdel') && HAS('js/buddy.js', 'function diffLineas'));
check('T47-11', 'Buddy: estado a tratar / tratado mostrado en lectura sola (bascule retirada en T60, queda la del modo revision)', HAS('js/buddy.js', '\\u2713 tratado') && HAS('js/buddy.js', '\\u25cb a tratar') && NOT('js/buddy.js', 'data-buddy-com-toggle') && HAS('js/buddy.js', 'data-buddy-rev-com-toggle'));
check('T47-12', 'Buddy: consejo de Nanard por tipo', HAS('js/buddy.js', 'NANARD_TIP') && HAS('js/buddy.js', 'buddy-nanard'));
check('T47-13', 'envío update-o-crear: texto existente guarda versión, no duplica', HAS('js/buddy.js', 'STORE.saveTexto(it.id, { contenido: campos.contenido })') && HAS('js/buddy.js', 'addTexto({ titulo: titulo, contenido: campos.contenido'));
check('T47-14', 'envío update-o-crear para bit / chiste / idea', HAS('js/buddy.js', 'updateBit(it.id, { texto: campos.texto })') && HAS('js/buddy.js', 'updateChiste(it.id, { setup: campos.setup, punchline: campos.punchline })') && HAS('js/buddy.js', 'updateIdea(it.id, { idea: campos.idea })'));
check('T47-15', 'reconocimiento por id: badge «ya está en tu cuaderno»', HAS('js/buddy.js', 'enCuaderno') && HAS('js/buddy.js', 'ya est\\u00e1 en tu cuaderno'));

check('T47-16', 'rutas y menú registrados', HAS('js/app.js', "'escritos': function (a) { ESCRITOS.render(view, a); }") && HAS('js/app.js', "'buddy': function (a) { BUDDY.render(view, a); }") && HAS('index.html', 'data-nav="escritos"') && HAS('index.html', 'data-nav="buddy"'));
check('T47-17', 'scripts cargados en index.html', HAS('index.html', '<script src="js/escritos.js"></script>') && HAS('index.html', '<script src="js/buddy.js"></script>'));
check('T47-18', 'CSS de escritos y Buddy', HAS('styles.css', '.esc-tabs') && HAS('styles.css', '.buddy-cols') && HAS('styles.css', '.buddy-diff .d-ins') && HAS('styles.css', '.buddy-nanard'));
check('T47-19', 'archivo único regenerado con el Turno 47', solo.indexOf('Comedy Buddy') !== -1 && solo.indexOf('escritos.js') === -1 && solo.indexOf('data-buddy-enviar') !== -1);

console.log('---');
console.log('VERIFY-T47: ' + (total - fails) + '/' + total + ' OK');
process.exit(fails ? 1 : 0);
