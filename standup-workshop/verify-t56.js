/* verify-t56.js — Turno 56: Comentar mas simple (boton "Comentar" junto al
   input + boton flottante que valida), Corregir siempre editable (sin anclas
   ni bascule de vista) y modo revision del paquete recibido integrado en el
   taller de 5 etapas (Leer, Comentar, Corregir, Verificar, Enviar) con
   decisiones campo por campo persistidas en rec.decs.
   Ejecutar: node verify-t56.js   (salida: OK/FAIL + veredicto final) */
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

/* ---------- 1. Comentar: boton junto al input + flottante que valida ---------- */
check('T56-01', 'boton Comentar junto al input (buddy-com-nueva), sin boton Añadir del fondo', HAS('js/buddy.js', '<div class="buddy-com-nueva"><input id="buddy-com-txt"') && HAS('js/buddy.js', 'data-buddy-com-add>\\uD83D\\uDCAC Comentar</button>') && COUNT('js/buddy.js', 'A\\u00f1adir comentario</button>') === 0);
check('T56-02', 'CSS del grupo input + boton', HAS('styles.css', '.buddy-com-nueva') && HAS('styles.css', '.buddy-com-nueva input'));
check('T56-03', 'el flottante valida: copia el texto del recuadro en el panel y anade el comentario', HAS('js/buddy.js', "popAdd.addEventListener('click'") && HAS('js/buddy.js', 'panelIn.value = popIn.value;') && HAS('js/buddy.js', 'anadirComentario();'));
check('T56-04', 'anadirComentario es una funcion compartida (input + flottante)', HAS('js/buddy.js', 'function anadirComentario()') && HAS('js/buddy.js', "addBtn.addEventListener('click', anadirComentario)"));
check('T56-05', 'Enter sigue guardando el comentario', HAS('js/buddy.js', "if (ev.key === 'Enter') { ev.preventDefault(); view.querySelector('[data-buddy-com-add]').click(); }"));

/* ---------- 2. Corregir: siempre editable, sin anclas ---------- */
check('T56-06', 'sin bascule Ver anclas / Editar el texto en Corregir', NOT('js/buddy.js', 'data-buddy-preview=') && NOT('js/buddy.js', 'Ver anclas') && NOT('js/buddy.js', 'Editar el texto'));
check('T56-07', 'textarea permanente con repertos en Corregir', COUNT('js/buddy.js', 'data-buddy-campo=') >= 1 && HAS('js/buddy.js', 'repHTML + cuerpoC'));
check('T56-08', 'estado B._prev eliminado', NOT('js/buddy.js', 'B._prev'));
check('T56-09', 'los comentarios siguen en lectura sola al lado del diff en Corregir', HAS('js/buddy.js', 'solo lectura: se comentan en la etapa Comentar'));

/* ---------- 3. Modo revision: el taller de 5 etapas sobre el paquete recibido ---------- */
check('T56-10', 'renderRevision reemplaza a la vista recibidos', HAS('js/buddy.js', 'function renderRevision(view)') && NOT('js/buddy.js', 'renderRecibidos') && HAS('js/buddy.js', 'renderRevision(view); return;'));
check('T56-11', 'mismo rail de 5 etapas (buddy-rail) en revision', HAS('js/buddy.js', 'data-buddy-rev-etapa-ir') && HAS('js/buddy.js', "ETAPAS[B._recEtapa - 1].nom"));
check('T56-12', 'etapa 1 Leer: bloques superpuestos + mensaje y observaciones del autor', HAS('js/buddy.js', '<strong>Mensaje del autor:</strong> ') && HAS('js/buddy.js', '<strong>Observaciones generales:</strong> ') && HAS('js/buddy.js', 'var d = diffPilaHTML(camposOrig[c.k], copia[c.k], 0, c.k, comentarios);'));
check('T56-13', 'etapa 2 Comentar: marcar tratada + respuesta por comentario', HAS('js/buddy.js', 'data-buddy-rev-com-toggle=') && HAS('js/buddy.js', 'data-buddy-rev-resp-in=') && HAS('js/buddy.js', 'data-buddy-rev-resp-save='));
check('T56-14', 'etapa 3 Corregir: copia recibida retocable (textarea pre-llenada) + diff vivo', HAS('js/buddy.js', '(copia recibida \\u00b7 retocable)') && HAS('js/buddy.js', 'data-buddy-rev-rep='));
check('T56-15', 'etapa 4 Verificar: decision campo por campo aceptar / original', HAS('js/buddy.js', 'data-buddy-rev-campo-ok=') && HAS('js/buddy.js', 'data-buddy-rev-campo-no=') && HAS('js/buddy.js', 'function decCampo(k)'));
check('T56-16', 'etapa 5 Enviar: validar en el cuaderno + aceptar todo + contra-paquete + archivar', HAS('js/buddy.js', 'data-buddy-rev-validar') && HAS('js/buddy.js', 'data-buddy-rev-todo') && HAS('js/buddy.js', 'data-buddy-rev-contrap') && HAS('js/buddy.js', 'data-buddy-rev-limpiar'));
check('T56-17', 'decisiones persistidas en rec.decs (campos y comentarios)', HAS('js/buddy.js', 'rec.decs[idx] = rec.decs[idx] || { campos: {}, coms: {} }') && HAS('js/buddy.js', 'function comTratada(c, j)'));
check('T56-18', 'aplicarElemento respeta las decisiones campo por campo', HAS('js/buddy.js', 'function aplicarElemento(i)') && HAS('js/buddy.js', "campos2[c.k] = d2.campos && d2.campos[c.k] === 'no' ? orig : cop;") && HAS('js/buddy.js', "enviarACuaderno(e2.tipo, { id: e2.refId, titulo: e2.titulo, premisa: e2.titulo }, campos2, 'Propuesto por Buddy')"));
check('T56-19', 'retoques de la etapa Corregir guardados en el paquete (el.copia)', HAS('js/buddy.js', 'function guardarRetoques()') && HAS('js/buddy.js', 'e2.copia[ta.getAttribute(\'data-buddy-campo\')] = ta.value;'));
check('T56-20', 'selector de elementos + progreso global', HAS('js/buddy.js', 'data-buddy-rev-sel=') && HAS('js/buddy.js', 'buddy-rec-progress') && HAS('styles.css', '.buddy-rec-sel') && HAS('styles.css', '.buddy-rec-progress'));
check('T56-21', 'Nanard acompana la revision (resume + intro)', HAS('js/buddy.js', '<strong>Nanard resume:</strong> ') && HAS('js/buddy.js', "' + NANARD_REC + '"));
check('T56-22', 'importar una devolucion abre el modo revision directamente', HAS('js/buddy.js', 'B._rec = true;') && HAS('js/buddy.js', 'B._recSel = 0;') && HAS('js/buddy.js', 'B._recEtapa = 1;'));
check('T56-23', 'banner de la portada abre la revision en el taller', HAS('js/buddy.js', 'data-buddy-rev-abrir') && HAS('js/buddy.js', 'Revisar en el taller') && NOT('js/buddy.js', 'data-buddy-rec-abrir'));

/* ---------- 4. CSS y archivo unico ---------- */
check('T56-24', 'CSS del turno 56', HAS('styles.css', '.buddy-com-nueva { display: flex;') && HAS('styles.css', '.buddy-rec-progress { display: flex;'));
check('T56-25', 'archivo unico regenerado con el Turno 56', solo.indexOf('renderRevision') !== -1 && solo.indexOf('buddy-com-nueva') !== -1 && solo.indexOf('data-buddy-rev-validar') !== -1);
check('T56-26', 'sin restos de la antigua vista recibidos', NOT('js/buddy.js', 'data-buddy-rec-ok') && NOT('js/buddy.js', 'data-buddy-resp-in') && NOT('js/buddy.js', 'cambiosReales'));

console.log('---');
console.log('VERIFY-T56: ' + (total - fails) + '/' + total + (fails ? ' — FALLA' : ' OK'));
process.exit(fails ? 1 : 0);
