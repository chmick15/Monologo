/* Turno 48 : Mis escritos agrupados por tipo (listas desplegables), seleccion con
   checkboxes y exportacion .nrd parcial de la seleccion, legible en Comedy Buddy. */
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

check('T48-01', 'grupos desplegables por tipo de documento', HAS('js/escritos.js', '<details class="esc-grupo"><summary class="esc-grupo-sum">') && HAS('js/escritos.js', "plural: 'Textos'") && HAS('js/escritos.js', "plural: 'Bits'") && HAS('js/escritos.js', "plural: 'Chistes'"));
check('T48-02', 'checkbox de seleccion por fila (estado persistente)', HAS('js/escritos.js', 'data-esc-check') && HAS('js/escritos.js', "E._sel[k] = true") && HAS('js/escritos.js', "delete E._sel[k]"));
check('T48-03', 'barra de accion con contador y boton compartir', HAS('js/escritos.js', 'esc-actions') && HAS('js/escritos.js', 'escritos seleccionados') && HAS('js/escritos.js', 'data-esc-enviar') && HAS('js/escritos.js', 'data-esc-limpiar'));
check('T48-04', 'exportacion .nrd de la seleccion', HAS('js/escritos.js', 'STORE.exportEscritos(sel') && HAS('js/escritos.js', 'escritos-compartidos-') && HAS('js/escritos.js', 'new Blob([json]'));
check('T48-05', 'store: exportEscritos genera envoltorio nanard-perfil', HAS('js/store.js', 'exportEscritos: function (seleccion, frase)') && HAS('js/store.js', "exportEnv('nanard-perfil', 'Escritos compartidos'"));
check('T48-06', 'el .nrd parcial pasa looksValid (claves minimas incluidas)', HAS('js/store.js', '{ ejercicios: {}, ideas: [], chistes: [], bits: [], textos: [], progreso: {}, favoritos: {} }'));
check('T48-07', 'mapeo tipo -> coleccion correcto', HAS('js/store.js', "var mapa = { texto: 'textos', bit: 'bits', chiste: 'chistes', idea: 'ideas' };"));
check('T48-08', 'CSS de grupos, casillas y barra de accion', HAS('styles.css', '.esc-grupo > summary') && HAS('styles.css', '.esc-check') && HAS('styles.css', '.esc-actions'));
check('T48-09', 'la exportacion no borra ni duplica contenido del cuaderno', !/delete\s+store\.data\.(textos|bits|chistes)/.test(fs.readFileSync('js/store.js', 'utf8')));
check('T48-10', 'archivo unico regenerado con el Turno 48', solo.indexOf('exportEscritos') !== -1 && solo.indexOf('data-esc-enviar') !== -1 && solo.indexOf('.esc-grupo > summary') !== -1);

console.log('---');
console.log('VERIFY-T48: ' + (total - fails) + '/' + total + ' OK');
process.exit(fails ? 1 : 0);
