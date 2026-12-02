/* verify-t63.js — Turno 63: comentario general en el panel de abajo + reglas
   estrictas de la burbuja flotante. La burbuja vive pegada al pasaje
   seleccionado (nada de selección → nada de burbuja; cualquier clic fuera la
   oculta al instante) y el panel de abajo recupera un campo + botón para un
   comentario GENERAL, sin anclar a ningún pasaje.
   Ejecutar: node verify-t63.js */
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

/* ---------- 1. Comentario general en el panel de abajo ---------- */
check('T63-01', 'campo + boton Comentar para el comentario general', HAS('js/buddy.js', '<div class="buddy-com-gen"><input id="buddy-com-gen-txt" type="text" placeholder="Comentario general (sin anclar a un pasaje)...">') && HAS('js/buddy.js', 'data-buddy-com-gen>\\uD83D\\uDCAC Comentar</button>'));
check('T63-02', 'anadirComentarioGeneral guarda sin anclaje (sin campo/desde/hasta/cita)', HAS('js/buddy.js', 'function anadirComentarioGeneral()') && HAS('js/buddy.js', "actual.comentarios.push({ texto: txt, hecho: false, fecha: U.nowISO() });"));
check('T63-03', 'Enter y el boton guardan el comentario general', HAS('js/buddy.js', "if (genBtn) genBtn.addEventListener('click', anadirComentarioGeneral);") && HAS('js/buddy.js', "if (ev.key === 'Enter') { ev.preventDefault(); anadirComentarioGeneral(); }"));
check('T63-04', 'el comentario general persiste en STORE', HAS('js/buddy.js', 'window.STORE.buddySave(entryKey(tipo, it.id), actual);'));
check('T63-05', 'CSS del campo general', HAS('styles.css', '.buddy-com-gen { display: flex;') && HAS('styles.css', '.buddy-com-gen input'));

/* ---------- 2. La burbuja: pegada al pasaje o ausente ---------- */
check('T63-06', 'sin seleccion valida: nada de burbuja', HAS('js/buddy.js', 'if (!r || (!r.width && !r.height)) { pop.hidden = true; return; }'));
check('T63-07', 'todo clic fuera de la burbuja la oculta al instante (incluso en el vacio)', HAS('js/buddy.js', "document.addEventListener('pointerdown', function (ev) {") && HAS('js/buddy.js', "p.hidden = true;\n      limpiarMarcaSel();") && NOT('js/buddy.js', "ev.target.closest('[data-buddy-ro]')"));
check('T63-08', 'la burbuja se coloca pegada al pasaje (justo debajo, nunca lejos)', HAS('js/buddy.js', 'var top = r.bottom + 4;') && HAS('js/buddy.js', "pop.style.left = Math.min(Math.max(r.left, 8)") && NOT('js/buddy.js', 'pb.top - 62'));
check('T63-09', 'la burbuja sigue siendo el unico comentario anclado (sin campo anclado en el panel)', NOT('js/buddy.js', 'buddy-com-nueva') && NOT('js/buddy.js', 'id="buddy-com-txt"') && NOT('js/buddy.js', 'data-buddy-com-add'));

/* ---------- 3. Sintaxis + archivo unico ---------- */
check('T63-10', 'sintaxis valida en js/', (function () {
  var archivos = fs.readdirSync(DIR + '/js').filter(function (f) { return f.slice(-3) === '.js'; });
  var bien = true;
  archivos.forEach(function (f) {
    try { new Function(fs.readFileSync(DIR + '/js/' + f, 'utf8')); } catch (e) { bien = false; console.log('      sintaxis rota en js/' + f + ': ' + e.message); }
  });
  return bien;
})());
check('T63-11', 'archivo unico regenerado con el turno 63', solo.indexOf('buddy-com-gen') !== -1 && solo.indexOf('buddy-com-nueva') === -1 && solo.indexOf('id="buddy-pop-txt"') !== -1);

console.log('---');
console.log('VERIFY-T63: ' + (total - fails) + '/' + total + ' OK');
process.exit(fails ? 1 : 0);
