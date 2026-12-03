/* verify-t71.js — Turno 71: fin del Modo práctica + ensayo del monólogo en Mis textos.
   1) El botón Modo práctica (casi inerte y mal etiquetado) desaparece con todo su CSS y su migración.
   2) Nuevo bloque "Ensayo" en cada texto: lectura en grande (pantalla completa),
      memorización por occlusión progresiva de palabras y tomas grabadas (MediaRecorder + IndexedDB).
   Ejecutar: node verify-t71.js */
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

/* ---------- 1. Fin del Modo práctica ---------- */
check('T71-01', 'sin botón ni lógica del modo práctica en app.js', NOT('js/app.js', 'initModeToggle') && NOT('js/app.js', 'applyMode') && NOT('js/app.js', 'btn-modo') && NOT('js/app.js', 'Modo pr'));
check('T71-02', 'sin reglas CSS del modo (only-practice / mode-practice / mode-study)', NOT('styles.css', '.only-practice') && NOT('styles.css', 'mode-practice') && NOT('styles.css', 'mode-study'));
check('T71-03', 'teoría de sesiones siempre visible (sin only-study)', HAS('js/course.js', '<section class="section theory"><h3>') && NOT('js/course.js', 'only-study'));
check('T71-04', 'store.js sin modo en ajustes (default y merge limpios)', NOT('js/store.js', "modo: d[k].modo") && NOT('js/store.js', "modo: 'estudio'"));

/* ---------- 2. Capacidad IndexedDB de las tomas ---------- */
check('T71-05', 'idb.js: IDBTAKES con tienda sw-takes y API completa', HAS('js/idb.js', "window.IDBTAKES") && HAS('js/idb.js', "'sw-takes'") && HAS('js/idb.js', 'todas: function (textoId)') && HAS('js/idb.js', 'guardar: function (toma)') && HAS('js/idb.js', 'borrar: function (id)') && HAS('js/idb.js', 'disponible: function ()'));
check('T71-06', 'los datos del cuaderno no dependen de IndexedDB (separado de sw:data)', NOT('js/store.js', 'indexedDB'));

/* ---------- 3. Ensayo: lectura en grande + memorizar ---------- */
check('T71-07', 'ensayo.js: teleprompter con pantalla completa y cierre por Esc', HAS('js/ensayo.js', 'ov.requestFullscreen()') && HAS('js/ensayo.js', "if (e.key === 'Escape')") && HAS('js/ensayo.js', "data-ens-cerrar"));
check('T71-08', 'tamaño de letra ajustable y desfile automático (el desfile scrollea el overlay, contenedor real del scroll)', HAS('js/ensayo.js', 'data-ens-mas') && HAS('js/ensayo.js', 'data-ens-menos') && HAS('js/ensayo.js', 'data-ens-auto') && HAS('js/ensayo.js', 'ov.scrollTop += vel'));
check('T71-09', 'oculsión progresiva: niveles 0/25/50/75/100 %', HAS('js/ensayo.js', "data-ens-nivel") && HAS('js/ensayo.js', '[0, 25, 50, 75, 100]'));
check('T71-10', 'clic en palabra oculta la revela y el contador informa', HAS('js/ensayo.js', "closest('.w-oculta')") && HAS('js/ensayo.js', 'w-revelada') && HAS('js/ensayo.js', 'data-ens-contador'));
check('T71-11', 'los remates se ocultan al final (referencia durante la memorización)', HAS('js/ensayo.js', 'esRemate[a] !== esRemate[b]') && HAS('js/ensayo.js', 'data-rol'));

/* ---------- 4. Tomas grabadas (MediaRecorder + IndexedDB) ---------- */
check('T71-12', 'grabación con soporte verificado (getUserMedia + MediaRecorder + IDB)', HAS('js/ensayo.js', 'navigator.mediaDevices.getUserMedia') && HAS('js/ensayo.js', 'window.MediaRecorder') && HAS('js/ensayo.js', 'IDBTAKES.disponible()'));
check('T71-13', 'nota honesta: las tomas viven en este navegador, fuera de los export .nrd', HAS('js/ensayo.js', 'solo en este navegador (IndexedDB)') && HAS('js/ensayo.js', 'no van en los export .nrd'));
check('T71-14', 'lista de tomas con reproducción, renombrar y eliminar con confirmación', HAS('js/ensayo.js', 'data-toma-ren') && HAS('js/ensayo.js', 'data-toma-del') && HAS('js/ensayo.js', 'window.confirm'));
check('T71-15', 'comparación A/B con dos tomas seleccionables', HAS('js/ensayo.js', 'data-ens-aba') && HAS('js/ensayo.js', 'data-ens-abb') && HAS('js/ensayo.js', 'Toma A') && HAS('js/ensayo.js', 'Toma B'));

/* ---------- 5. Integración en Mis textos ---------- */
check('T71-16', 'sección Ensayo en el editor de textos y llamada a ENSAYO.render', HAS('js/notebook.js', 'ensayo-seccion') && HAS('js/notebook.js', "ENSAYO.render(view.querySelector('#ensayo-wrap'), textoVivo)"));
check('T71-17', 'scripts cargados en index.html (idb antes de ensayo, tras notebook)', HAS('index.html', '<script src="js/notebook.js"></script>\n<script src="js/idb.js"></script>\n<script src="js/ensayo.js"></script>'));
check('T71-18', 'CSS del ensayo: overlay, palabras ocultas y comparación A/B', HAS('styles.css', '#ensayo-lectura') && HAS('styles.css', '.w-oculta') && HAS('styles.css', '.ab-compare') && HAS('styles.css', '#velo-privacidad, #ensayo-lectura'));

/* ---------- 6. Sintaxis + archivo único ---------- */
check('T71-19', 'sintaxis válida en todos los js/', (function () {
  var bien = true;
  fs.readdirSync(DIR + '/js').filter(function (f) { return f.slice(-3) === '.js'; }).forEach(function (f) {
    try { new Function(fs.readFileSync(DIR + '/js/' + f, 'utf8')); } catch (e) { bien = false; console.log('      js/' + f + ': ' + e.message); }
  });
  return bien;
})());
check('T71-20', 'archivo único regenerado con idb.js y ensayo.js', solo.indexOf('window.IDBTAKES') !== -1 && solo.indexOf('window.ENSAYO') !== -1 && solo.indexOf('ensayo-seccion') !== -1);

console.log(fails === 0 ? 'VERIFY-T71: ' + total + '/' + total + ' OK' : 'VERIFY-T71: ' + (total - fails) + '/' + total + ' OK');
process.exit(fails ? 1 : 0);
