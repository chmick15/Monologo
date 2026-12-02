/* Turno 51: presentacion de Nanard en las tres vistas de Comedy Buddy,
   diff caracter a caracter (troc prefijo/sufijo con <del>/<ins> dentro de la
   linea) y mejor gestion de eventos del comentario (Enter anade, Esc suelta
   el ancla, foco automatico, placeholder contextual). */
var fs = require('fs');
function HAS(f, needle) { return fs.readFileSync(f, 'utf8').indexOf(needle) !== -1; }
var soloPath = 'taller-standup-unsoloarchivo.html';
var solo = fs.existsSync(soloPath) ? fs.readFileSync(soloPath, 'utf8') : '';

var fails = 0, total = 0;
function check(id, name, cond) {
  total++;
  if (cond) console.log('OK   ' + id + ' ' + name);
  else { fails++; console.log('FAIL ' + id + ' ' + name); }
}

check('T51-01', 'trocHTML aislase el trozo cambiado (prefijo y sufijo comunes fuera)', HAS('js/buddy.js', 'function trocHTML(del, ins)') && HAS('js/buddy.js', 'return { pre: a.slice(0, p), suf: a.slice(p, a.length - s), del: a.slice(p, a.length - s), ins: b.slice(p, b.length - s) };'));
check('T51-02', 'diffHTML empareja lineas -/+ y marca solo el trozo con del/ins', HAS('js/buddy.js', "var t = trocHTML(dels[j] !== undefined ? dels[j] : '', inss[j] !== undefined ? inss[j] : '');") && HAS('js/buddy.js', '\'<del class="d-wdel">\'') && HAS('js/buddy.js', '\'<ins class="d-wins">\''));
check('T51-03', 'CSS del diff caracter a caracter', HAS('styles.css', '.buddy-diff del.d-wdel') && HAS('styles.css', '.buddy-diff ins.d-wins'));
check('T51-04', 'constantes de presentacion NANARD_LISTA / NANARD_TALLER / NANARD_REC', HAS('js/buddy.js', 'var NANARD_LISTA =') && HAS('js/buddy.js', 'var NANARD_TALLER =') && HAS('js/buddy.js', 'var NANARD_REC ='));
check('T51-05', 'Nanard presenta la lista de Buddy', HAS('js/buddy.js', '<strong>Nanard te presenta el taller:</strong> \' + NANARD_LISTA') && HAS('js/buddy.js', 'buddy-nanard-intro'));
check('T51-06', 'Nanard explica el objetivo del taller (retrabajar y comentar)', HAS('js/buddy.js', '<strong>Nanard:</strong> \' + NANARD_TALLER') && HAS('js/buddy.js', 'retrabajar y comentar'));
check('T51-07', 'Nanard acompana la vista Cambios recibidos', HAS('js/buddy.js', '<strong>Nanard:</strong> \' + NANARD_REC'));
check('T51-08', 'placeholder contextual cuando hay un ancla activa', HAS('js/buddy.js', "(B._ancla ? 'Comentario sobre el pasaje seleccionado...' : '\\u00bfQu\\u00e9 probar aqu\\u00ed?')"));
check('T51-09', 'pista de uso del comentario (buddy-hint)', HAS('js/buddy.js', 'buddy-hint') && HAS('js/buddy.js', '\\uD83D\\uDCA1 Selecciona texto en tu copia (vista de solo lectura) y pulsa \\u00abComentar selecci\\u00f3n\\u00bb'));
check('T51-10', 'Enter anade el comentario y Esc suelta el ancla (keydown)', HAS('js/buddy.js', "inpEnter.addEventListener('keydown'") && HAS('js/buddy.js', "ev.key === 'Enter'") && HAS('js/buddy.js', "ev.key === 'Escape' && B._ancla"));
check('T51-11', 'foco automatico: al fallar la seleccion, tras anclar y tras anadir', HAS('js/buddy.js', 'if (campo0) campo0.focus();') && HAS('js/buddy.js', 'if (inp1) inp1.focus();') && HAS('js/buddy.js', 'if (inp2) inp2.focus();') && HAS('js/buddy.js', "inp.focus(); return;"));
check('T51-12', 'archivo unico regenerado con el turno 51', solo.indexOf('d-wdel') !== -1 && solo.indexOf('d-wins') !== -1 && solo.indexOf('Nanard te presenta el taller') !== -1 && solo.indexOf('buddy-hint') !== -1 && solo.indexOf('Comentario sobre el pasaje seleccionado') !== -1);

console.log('---');
console.log('VERIFY-T51: ' + (total - fails) + '/' + total + ' OK');
process.exit(fails ? 1 : 0);
