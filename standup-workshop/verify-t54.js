/* verify-t54.js — Turno 54: rail de etapas vertical a la derecha, etapa
   Comentar en solo lectura con anclaje por seleccion, etapa Corregir con
   panel de diff caracter a caracter y comentarios en solo lectura, etapa
   Verificar y Cambios recibidos en bloques superpuestos con badge
   "Sin cambios" y texto mostrado.
   Ejecutar: node verify-t54.js   (salida: OK/FAIL + veredicto final) */
'use strict';

var fs = require('fs');
var DIR = __dirname;
var fails = 0, total = 0;
function HAS(f, s) { return fs.readFileSync(DIR + '/' + f, 'utf8').indexOf(s) !== -1; }
function COUNT(f, s) { var t = fs.readFileSync(DIR + '/' + f, 'utf8'); return t.split(s).length - 1; }
function check(id, name, cond) {
  total++;
  if (cond) console.log('OK   ' + id + ' ' + name);
  else { fails++; console.log('FAIL ' + id + ' ' + name); }
}

var soloPath = DIR + '/taller-standup-unsoloarchivo.html';
var solo = fs.existsSync(soloPath) ? fs.readFileSync(soloPath, 'utf8') : '';

/* ---------- 1. Rail de etapas vertical a la derecha ---------- */
check('T54-01', 'layout taller: zona principal + rail a la derecha', HAS('js/buddy.js', '<div class="buddy-taller"><div class="buddy-taller-main">') && HAS('js/buddy.js', '<aside class="buddy-rail">') && HAS('styles.css', '.buddy-taller { display: grid; grid-template-columns: minmax(0, 1fr) auto;'));
check('T54-02', 'rail pegajoso vertical con etapas apiladas', HAS('styles.css', '.buddy-rail') && HAS('styles.css', '.buddy-etapas { position: sticky; top: 10px; display: flex; flex-direction: column;'));
check('T54-03', 'etapas clicables con estado vista/activa conservado', HAS('js/buddy.js', 'data-buddy-etapa-ir=') && HAS('js/buddy.js', "' vista'") && HAS('js/buddy.js', "' activa'"));
check('T54-04', 'en pantalla estrecha el rail pasa arriba sin apilarse en vertical', HAS('styles.css', '.buddy-rail { order: -1; }') && HAS('styles.css', '.buddy-etapas { position: static; flex-direction: row; flex-wrap: wrap; }'));

/* ---------- 2. Etapa 2 Comentar: solo lectura + comentar seleccion ---------- */
check('T54-05', 'etapa Comentar separada de la etapa Corregir', HAS('js/buddy.js', '} else if (B._etapa === 2) {') && HAS('js/buddy.js', '} else if (B._etapa === 3) {'));
check('T54-06', 'copia en vista de solo lectura con anclas resaltadas', HAS('js/buddy.js', '(tu copia \\u00b7 solo lectura)') && HAS('js/buddy.js', '<div data-buddy-ro="' ) && HAS('js/buddy.js', 'previewHTML(campos[c.k], c.k, comentarios)'));
check('T54-07', 'sin textarea editable ni repertos en la etapa Comentar', (function () {
  var t = fs.readFileSync(DIR + '/js/buddy.js', 'utf8');
  var etapa2 = t.split('} else if (B._etapa === 2) {')[1].split('} else if (B._etapa === 3) {')[0];
  return etapa2.indexOf('<textarea') === -1 && etapa2.indexOf('data-buddy-rep=') === -1;
})());
check('T54-08', 'seleccion en texto no editable traducida a offsets (anclaje)', HAS('js/buddy.js', 'function seleccionEnVista(view)') && HAS('js/buddy.js', 'B._selPend || seleccionEnVista(view);'));
check('T54-09', 'panel de comentarios debajo del texto en la etapa Comentar', HAS('js/buddy.js', 'buddy-panel-com buddy-panel-abajo') && HAS('styles.css', '.buddy-panel-abajo { position: static;'));
check('T54-10', 'aviso: el texto se corrige en la etapa Corregir', HAS('js/buddy.js', 'El texto se corrige en la etapa Corregir.'));
check('T54-11', 'sin botones de repertos de juego en Comentar', (function () {
  var t = fs.readFileSync(DIR + '/js/buddy.js', 'utf8');
  var etapa2 = t.split('} else if (B._etapa === 2) {')[1].split('} else if (B._etapa === 3) {')[0];
  return etapa2.indexOf('data-buddy-rep=') === -1 && etapa2.indexOf('REPERES') === -1;
})());

/* ---------- 3. Etapa 3 Corregir: diff al lado, comentarios solo lectura ---------- */
check('T54-12', 'panel derecho de Corregir = cambios caracter a caracter', HAS('js/buddy.js', 'Cambios respecto al original \\u00b7 car\\u00e1cter a car\\u00e1cter') && HAS('js/buddy.js', "var colDiff = CAMPOS[tipo].map(function (c) {"));
check('T54-13', 'diff vivo actualizado en el panel al escribir', HAS('js/buddy.js', "view.querySelector('[data-buddy-diff=\"' + k + '\"]')") && HAS('js/buddy.js', 'zona.innerHTML = diffHTML(textoCampo(it, k), ta.value);'));
check('T54-14', 'comentarios en solo lectura dentro de Corregir', HAS('js/buddy.js', 'var comRoHTML = comentarios.length') && HAS('js/buddy.js', 'solo lectura: se comentan en la etapa Comentar'));
check('T54-15', 'un solo formulario de comentario (en Comentar, no en Corregir)', COUNT('js/buddy.js', 'id="buddy-com-txt" type="text"') === 1 && COUNT('js/buddy.js', 'data-buddy-com-add>\\uD83D\\uDCAC Comentar</button>') === 1 && COUNT('js/buddy.js', 'data-buddy-com-sel hidden>\\uD83D\\uDCAC Comentar</button>') === 1 && COUNT('js/buddy.js', 'A\\u00f1adir comentario</button>') === 0);
check('T54-16', 'repertos de juego conservados en Corregir', HAS('js/buddy.js', 'data-buddy-rep-campo=') && HAS('js/buddy.js', "ta.value = pre + sep + rep + colar + post;"));

/* ---------- 4. Etapa 4 Verificar: bloques superpuestos + badge ---------- */
check('T54-17', 'bloques superpuestos Original arriba / Tu copia debajo', HAS('js/buddy.js', '<span class="buddy-pila-tit">Original</span>') && HAS('js/buddy.js', '<span class="buddy-pila-tit">Tu copia</span>'));
check('T54-18', 'cambios marcados caracter a caracter y navegables', HAS('js/buddy.js', "data-chg=\"' + idv + '\"") && HAS('js/buddy.js', 'data-buddy-chg="prev"') && HAS('js/buddy.js', 'data-buddy-chg="next"') && HAS('styles.css', '.buddy-chg-activa'));
check('T54-19', 'badge por campo: N cambio(s) o Sin cambios', HAS('js/buddy.js', "' cambio(s) de texto</span>'") && HAS('js/buddy.js', 'Sin cambios \\u2713</span>'));
check('T54-20', 'sin cambios: el texto completo se muestra igualmente', HAS('js/buddy.js', 'function pilaSinCambios(txt, campo, comentarios)') && HAS('js/buddy.js', 'este es el texto'));
check('T54-21', 'pasajes anclados a comentarios resaltados en los bloques', HAS('js/buddy.js', 'function textoConCitas(txt, campo, comentarios)') && HAS('js/buddy.js', 'class="buddy-cita-rec"') && HAS('styles.css', '.buddy-cita-rec'));

/* ---------- 5. Cambios recibidos alineado con Verificar ---------- */
check('T54-22', 'cambios recibidos usa los mismos bloques superpuestos', HAS('js/buddy.js', 'var d = diffPilaHTML(camposOrig[c.k], copia[c.k], 0, c.k, comentarios);') && HAS('js/buddy.js', "(d.n ? d.html : pilaSinCambios(copia[c.k], c.k, comentarios))"));
check('T54-23', 'cambios recibidos: badge Sin cambios + texto mostrado', HAS('js/buddy.js', 'Sin cambios \\u2713</span>'));

/* ---------- 6. No regresion + archivo unico ---------- */
check('T54-24', 'etapa Enviar intacta (paquete de vuelta repliegado)', HAS('js/buddy.js', 'data-buddy-pack-toggle') && HAS('js/buddy.js', "id=\"buddy-pack-badge\"") && HAS('js/buddy.js', '<strong>Antes de generar, esto es lo que recibir\\u00e1 la persona:</strong>'));
check('T54-25', 'CSS de los bloques superpuestos completo', HAS('styles.css', '.buddy-pila {') && HAS('styles.css', '.buddy-pila-bloc {') && HAS('styles.css', '.buddy-pila del.d-wdel') && HAS('styles.css', '.buddy-pila ins.d-wins') && HAS('styles.css', '.buddy-chip-ok'));
check('T54-26', 'archivo unico regenerado con el turno 54', solo.indexOf('buddy-taller') !== -1 && solo.indexOf('buddy-rail') !== -1 && solo.indexOf('seleccionEnVista') !== -1 && solo.indexOf('diffPilaHTML') !== -1 && solo.indexOf('buddy-pila-bloc') !== -1 && solo.indexOf('data-buddy-ro=') !== -1);

console.log('---');
console.log('VERIFY-T54: ' + (total - fails) + '/' + total + ' OK');
process.exit(fails ? 1 : 0);
