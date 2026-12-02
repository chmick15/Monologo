/* verify-t57.js — Turno 57: Inicio con seccion activa bien marcada, lista
   allegee (Historial de paquetes y Corresponsales retirados, pero el journal
   y el carnet siguen grabandose), paquete recibido persistido y revisable sin
   cargar archivo, mensaje claro sin perfil, y comentario con recuadro
   flottante encima de la seleccion (input mini integrado).
   Ejecutar: node verify-t57.js   (salida: OK/FAIL + veredicto final) */
'use strict';

var fs = require('fs');
var DIR = __dirname;
var fails = 0, total = 0;
function HAS(f, s) { return fs.readFileSync(DIR + '/' + f, 'utf8').indexOf(s) !== -1; }
function NOT(f, s) { return fs.readFileSync(DIR + '/' + f, 'utf8').indexOf(s) === -1; }
function check(id, name, cond) {
  total++;
  if (cond) console.log('OK   ' + id + ' ' + name);
  else { fails++; console.log('FAIL ' + id + ' ' + name); }
}

var soloPath = DIR + '/taller-standup-unsoloarchivo.html';
var solo = fs.existsSync(soloPath) ? fs.readFileSync(soloPath, 'utf8') : '';

/* ---------- 1. Inicio: seccion activa evidente ---------- */
check('T57-01', 'enlace activo del menu claramente resaltado (fondo + color + negrita + barra)', HAS('styles.css', '.nav-list a.active { background: var(--accent-soft); color: var(--accent); font-weight: 700; box-shadow: inset 3px 0 0 var(--accent); }'));

/* ---------- 2. Lista allegee: Historial y Corresponsales retirados ---------- */
check('T57-02', 'seccion Historial de paquetes retirada de la vista', NOT('js/buddy.js', 'Historial de paquetes') && NOT('js/buddy.js', 'data-buddy-jrn=') && NOT('js/buddy.js', 'buddy-jrn-item'));
check('T57-03', 'el journal sigue registrando envios y recepciones', HAS('js/buddy.js', "window.STORE.buddyJournalAdd({ dir: 'enviado'") && HAS('js/buddy.js', "window.STORE.buddyJournalAdd({ dir: 'recibido'"));
check('T57-04', 'seccion Corresponsales retirada, sin filtro de historial', NOT('js/buddy.js', 'Corresponsales</h3>') && NOT('js/buddy.js', 'data-buddy-contacto=') && NOT('js/buddy.js', 'B._jrnFiltro') && NOT('styles.css', '.buddy-contacto'));
check('T57-05', 'el campo Nombre de la persona sigue en la importacion y en los paquetes', HAS('js/buddy.js', '#buddy-corresp') && HAS('js/buddy.js', 'Nombre de la persona (corresponsal, opcional)') && HAS('js/buddy.js', '#buddy-pack-para') && HAS('js/buddy.js', '#buddy-dev-para'));

/* ---------- 3. Paquete recibido: persistido y revisable sin archivo ---------- */
check('T57-06', 'el paquete recibido se guarda en STORE (sobrevive al reinicio)', HAS('js/store.js', 'setBuddyRecibido: function (rec) { store.data.buddyRecibido = rec || null; store.scheduleSave(); }') && HAS('js/store.js', 'getBuddyRecibido: function () { return store.data.buddyRecibido || null; }'));
check('T57-07', 'revision en el taller sin cargar archivo (boton Revisar en el taller)', HAS('js/buddy.js', 'data-buddy-rev-abrir>Revisar en el taller</button>') && HAS('js/buddy.js', 'function renderRevision(view)'));
check('T57-08', 'mensaje claro cuando no hay perfil cargado, con pista del paquete recibido', HAS('js/buddy.js', 'Importa un perfil .nrd para ver aqu\\u00ed sus ideas, chistes, bits y textos, detectados autom\\u00e1ticamente.') && HAS('js/buddy.js', 'El paquete recibido se revisa sin cargar nada: pulsa \\u00abRevisar en el taller\\u00bb arriba.'));

/* ---------- 4. Comentar: recuadro encima de la seleccion ---------- */
check('T57-09', 'recuadro flottante con mini-input y boton Comentar', HAS('js/buddy.js', '<div class="buddy-sel-pop" id="buddy-sel-pop" hidden>') && HAS('js/buddy.js', '<input id="buddy-pop-txt" type="text" placeholder="Comentario sobre el pasaje...">') && HAS('js/buddy.js', 'data-buddy-pop-add>\\uD83D\\uDCAC Comentar</button>'));
check('T57-10', 'el recuadro se coloca ENCIMA de la seleccion (no al lado del mot)', HAS('js/buddy.js', 'function moverPopSel(view)') && HAS('js/buddy.js', 'var top = r.top - 54;') && NOT('js/buddy.js', 'moverBotonSel') && NOT('js/buddy.js', 'buddy-sel-btn'));
check('T57-11', 'Enter guarda y Esc cierra el recuadro', HAS('js/buddy.js', "popInp.addEventListener('keydown'") && HAS('js/buddy.js', "if (add) add.click();") && HAS('js/buddy.js', "if (pop2) pop2.hidden = true;"));
check('T57-12', 'el recuadro se esconde al scroll o clic fuera (una sola vez, B._popBound)', HAS('js/buddy.js', 'B._popBound') && HAS('js/buddy.js', "window.addEventListener('scroll', function () {") && HAS('js/buddy.js', "document.addEventListener('pointerdown', function (ev) {"));
check('T57-13', 'CSS del recuadro flottante (la del boton antiguo retirada)', HAS('styles.css', '.buddy-sel-pop { position: fixed;') && HAS('styles.css', '.buddy-sel-pop input { min-width: 180px; }') && NOT('styles.css', '.buddy-sel-btn'));
check('T57-14', 'el texto del panel se prefiere en el recuadro y el foco va al mini-input', HAS('js/buddy.js', 'if (pop && !pop.hidden && popIn && panelIn && !popIn.value) popIn.value = panelIn.value;') && HAS('js/buddy.js', 'if (pop && !pop.hidden && popIn) popIn.focus();'));
check('T57-15', 'la lista de comentarios sigue en el panel de abajo', HAS('js/buddy.js', 'buddy-panel-com buddy-panel-abajo') && HAS('js/buddy.js', 'data-buddy-com-add>\\uD83D\\uDCAC Comentar</button>'));

/* ---------- 5. Sintaxis + archivo unico ---------- */
(function () {
  var archivos = fs.readdirSync(DIR + '/js').filter(function (f) { return f.slice(-3) === '.js'; });
  var bien = true;
  archivos.forEach(function (f) {
    try { new Function(fs.readFileSync(DIR + '/js/' + f, 'utf8')); } catch (e) { bien = false; console.log('      sintaxis rota en js/' + f + ': ' + e.message); }
  });
  check('T57-16', 'sintaxis valida en js/ (' + archivos.length + ' archivos)', bien);
})();
check('T57-17', 'archivo unico regenerado con el turno 57', solo.indexOf('buddy-sel-pop') !== -1 && solo.indexOf('moverPopSel') !== -1 && solo.indexOf('B._popBound') !== -1 && solo.indexOf('Historial de paquetes') === -1 && solo.indexOf('.nav-list a.active { background: var(--accent-soft); color: var(--accent); font-weight: 700;') !== -1);

console.log('---');
console.log('VERIFY-T57: ' + (total - fails) + '/' + total + ' OK');
process.exit(fails ? 1 : 0);
