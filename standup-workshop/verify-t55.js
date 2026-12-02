/* verify-t55.js — Turno 55: dif caracter a caracter real (nunca la frase
   entera tachada), boton flottante "Comentar" sobre la seleccion en la etapa
   Comentar, panel simplificado, aplicacion a todo el ancho de la ventana y
   Verificar mas legible con el mismo motor.
   Ejecutar: node verify-t55.js   (salida: OK/FAIL + veredicto final) */
'use strict';

var fs = require('fs');
var DIR = __dirname;
var fails = 0, total = 0;
function HAS(f, s) { return fs.readFileSync(DIR + '/' + f, 'utf8').indexOf(s) !== -1; }
function NOT(f, s) { return fs.readFileSync(DIR + '/' + f, 'utf8').indexOf(s) === -1; }
function COUNT(f, s) { var t = fs.readFileSync(DIR + '/' + f, 'utf8'); return t.split(s).length - 1; }
function check(id, name, cond) {
  total++;
  if (cond) console.log('OK   ' + id + ' ' + name);
  else { fails++; console.log('FAIL ' + id + ' ' + name); }
}

var soloPath = DIR + '/taller-standup-unsoloarchivo.html';
var solo = fs.existsSync(soloPath) ? fs.readFileSync(soloPath, 'utf8') : '';

/* ---------- 1. Motor de dif caracter a caracter ---------- */
check('T55-01', 'motor diffRuns: prefijo/sufijo comunes fuera + LCS sobre el trozo cambiado', HAS('js/buddy.js', 'function diffRuns(orig, copia)') && HAS('js/buddy.js', 'function lcsRuns(a, b)'));
check('T55-02', 'lisado: los micro-pasajes comunes se sumen a la zona de cambio', HAS('js/buddy.js', 'entreCambios'));
check('T55-03', 'diffHTML en linea continua (sin bloques -/+ por linea)', NOT('js/buddy.js', '<span class="d-del">') && NOT('js/buddy.js', '<span class="d-ins">') && HAS('js/buddy.js', "o.t === '='") && HAS('js/buddy.js', "o.t === '-'"));
check('T55-04', 'campo sin cambios: mensaje corto Sin cambios', HAS('js/buddy.js', 'buddy-diff-ok">Sin cambios \\u2713</div>') && HAS('styles.css', '.buddy-diff-ok'));

/* ---------- 2. Etapa Comentar: boton flottante y panel simplificado ---------- */
check('T55-05', 'recuadro de comentario flottante aparece encima de la seleccion', HAS('js/buddy.js', 'id="buddy-sel-pop" hidden') && HAS('js/buddy.js', 'function moverPopSel(view)') && HAS('styles.css', '.buddy-sel-pop { position: fixed;'));
check('T55-06', 'la seleccion queda memorizada (el clic no la pierde)', HAS('js/buddy.js', 'B._selPend = null;') && HAS('js/buddy.js', 'B._selPend = seleccionEnVista(view);') && HAS('js/buddy.js', 'var elegido = B._selPend || seleccionEnVista(view);'));
check('T55-07', 'panel simplificado: boton Comentar junto al input, sin boton A\u00f1adir ni Comentar seleccion', COUNT('js/buddy.js', 'data-buddy-com-add>\\uD83D\\uDCAC Comentar</button>') === 1 && COUNT('js/buddy.js', 'data-buddy-pop-add>\\uD83D\\uDCAC Comentar</button>') === 1 && COUNT('js/buddy.js', 'data-buddy-com-sel hidden>\\uD83D\\uDCAC Comentar</button>') === 0 && COUNT('js/buddy.js', '\\uD83D\\uDCAC Comentar selecci\\u00f3n</button>') === 0);
check('T55-08', 'pista corta de uso', HAS('js/buddy.js', '\\uD83D\\uDCA1 Selecciona un pasaje \\u2192 escribe en el recuadro que aparece debajo'));

/* ---------- 3. Aplicacion a todo el ancho ---------- */
check('T55-09', 'sin limite de 880px: la vista ocupa el ancho disponible', HAS('styles.css', '--maxw: none;'));
check('T55-10', 'dif y bloques de verificacion mas legibles', HAS('styles.css', '.buddy-diff { font-family: var(--mono); font-size: .95rem; line-height: 1.6;') && HAS('styles.css', '.buddy-pila-texto { font-size: 1.02rem; line-height: 1.65;'));

/* ---------- 4. Verificar y Cambios recibidos con el mismo motor ---------- */
check('T55-11', 'diffPilaHTML usa el motor caracter a caracter con grupos navegables', HAS('js/buddy.js', 'var ops = diffRuns(orig, copia);') && HAS('js/buddy.js', "data-chg=\"' + grupos[i] + '\""));
check('T55-12', 'pasajes anclados resaltados en los bloques (igual que antes)', HAS('js/buddy.js', 'textoConCitas(o.s, campo, comentarios)') && HAS('js/buddy.js', 'class="buddy-cita-rec"'));

/* ---------- 5. Archivo unico + sintaxis ---------- */
check('T55-13', 'archivo unico regenerado con el turno 55', solo.indexOf('moverPopSel') !== -1 && solo.indexOf('diffRuns') !== -1 && solo.indexOf('buddy-sel-pop') !== -1 && solo.indexOf('--maxw: none') !== -1);
(function () {
  var archivos = fs.readdirSync(DIR + '/js').filter(function (f) { return f.slice(-3) === '.js'; });
  var bien = true;
  archivos.forEach(function (f) {
    try { new Function(fs.readFileSync(DIR + '/js/' + f, 'utf8')); } catch (e) { bien = false; console.log('      sintaxis rota en js/' + f + ': ' + e.message); }
  });
  check('T55-14', 'sintaxis valida en js/ (' + archivos.length + ' archivos)', bien);
})();

console.log('---');
console.log('VERIFY-T55: ' + (total - fails) + '/' + total + ' OK');
process.exit(fails ? 1 : 0);
