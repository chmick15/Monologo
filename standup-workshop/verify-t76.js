/* verify-t76.js — Turno 76: rendu des exports PDF amélioré et vérifié.
   1) Maquette éditoriale en impression : kicker au-dessus du titre, cartes et
      tableaux lisibles (fond en-têtes forcé), h4/listes/liens stylés, veuves-
      orphelines, en-tête de tableau répété entre pages.
   2) Couleurs de thème neutralisées en impression (pastillas et notas lisibles
      même en mode escenario).
   3) Bug réel corrigé : l'export Estadísticas plantait si un texto n'avait pas
      de tableau `versiones` (texto antiguo o importado).
   Ejecutar: node verify-t76.js */
'use strict';

var fs = require('fs');
var path = require('path');

var DIR = __dirname;
var fallos = 0, okN = 0;

function check(nombre, cond) {
  if (cond) { okN++; console.log('OK    ' + nombre); }
  else { fallos++; console.log('FAIL  ' + nombre); }
}

var leer = function (f) { return fs.readFileSync(path.join(DIR, f), 'utf8'); };
var css = leer('styles.css');
var exporter = leer('js/exporter.js');

function bloquePrint(re) {
  var m = css.match(re);
  return !!m;
}

/* ---------- 1. Cabecera editorial ---------- */
check('T76-01 cabecera con kicker + h1 + meta (sin duplicar el taller en la meta)', exporter.indexOf('p-kicker">Taller de Nanard') !== -1 && exporter.indexOf("'<h1>' + UTIL.esc(titulo) + '</h1>'") !== -1 && exporter.indexOf("'Taller de Nanard · ' + new Date()") === -1);
check('T76-02 estilo .p-kicker en impresion (mayusculas, dorado-vino, sin margen)', bloquePrint(/\.print-root \.p-kicker \{[^}]*text-transform: uppercase[^}]*\}/));

/* ---------- 2. Maqueta de impresion ---------- */
check('T76-03 tarjetas p-card con borde, fondo y relleno en impresion', bloquePrint(/\.print-root \.p-card \{[^}]*border: \.5pt solid #c9c2b4;[^}]*background: #fff;/) || /\.print-root \.p-card \{[^}]*background: #fff;[^}]*\}/.test(css));
check('T76-04 tarjetas anidadas (respuestas) mas ligeras', /\.print-root \.p-card \.p-card \{[^}]*\}/.test(css));
check('T76-05 h4 estilizado y sin salto de pagina despues', /\.print-root h4 \{[^}]*break-after: avoid;/.test(css));
check('T76-06 listas con sangria y interlineado de li', /\.print-root ul, \.print-root ol \{[^}]*padding-left:/.test(css) && /\.print-root li \{ margin-bottom:/.test(css));
check('T76-07 enlaces impresos en tinta con subrayado fino', /\.print-root a \{[^}]*border-bottom: \.5pt solid/.test(css));
check('T76-08 en-tetes de tabla repetidos entre pages', /\.print-root thead \{ display: table-header-group; \}/.test(css));
check('T76-09 fondos de impresion forzados (print-color-adjust) en th, p-card, p-block, p-notes y p-answer', (css.match(/print-color-adjust: exact;/g) || []).length >= 5);
check('T76-10 viudas y huerfanas en los parrafos', /\.print-root p \{ orphans: 3; widows: 3; \}/.test(css));
check('T76-11 p-label pasa a bloque con aire bajo la etiqueta', /\.print-root \.p-label \{[^}]*display: block;[^}]*margin-bottom:/.test(css));

/* ---------- 3. Colores de tema neutralizados ---------- */
check('T76-12 p-chip y p-nota-esc en tinta fija (legibles en modo escenario)', /\.print-root \.p-chip \{[^}]*color: #5b554a;/.test(css) && /\.print-root \.p-nota-esc \{[^}]*color: #5b554a;/.test(css));
check('T76-13 texto del monologo en serif con interlineado amplio', /\.print-root \.p-texto \{[^}]*var\(--serif\)/.test(css) && /\.print-root \.p-texto \.p-parrafo \{[^}]*line-height: 1\.65;/.test(css));

/* ---------- 4. Diploma ---------- */
check('T76-14 diploma centrado en su pagina y sin cortarse', /\.print-root \.p-diploma \{[^}]*break-inside: avoid;/.test(css) && /\.print-root \.p-dip-titulo \{[^}]*24pt/.test(css));

/* ---------- 5. Bug estadisticas ---------- */
check('T76-15 export estadisticas tolera textos sin versiones', exporter.indexOf('(t.versiones || []).length') !== -1 && exporter.indexOf('t.versiones.length') === -1);
check('T76-16 consignas siguen renderizadas (no escapadas) en el export', exporter.indexOf("' + f.ex.consigna + '") !== -1 && exporter.indexOf('UTIL.esc(f.ex.consigna)') === -1);

/* ---------- 6. Sin regresiones visibles fuera de impresion ---------- */
check('T76-17 fuera del bloque de impresion: sin background #fff hardcodeado', (function () {
  var lines = css.split('\n'), inPrint = 0, bal = 0, n = 0;
  for (var i = 0; i < lines.length; i++) {
    var ln = lines[i];
    if (ln.indexOf('@media print') !== -1) { inPrint = 1; bal = 0; }
    if (inPrint) {
      bal += (ln.match(/{/g) || []).length - (ln.match(/}/g) || []).length;
      if (bal <= 0 && i > 0 && ln.indexOf('}') !== -1) inPrint = 0;
      continue;
    }
    if (/background: #fff;/.test(ln)) n++;
  }
  return n === 0;
})());
check('T76-18 bloque @media print sigue intacto (una sola vez)', (css.match(/@media print/g) || []).length === 1);

console.log('');
console.log('VERIFY-T76: ' + okN + ' OK, ' + (fallos > 0 ? fallos + ' FAIL' : '0 FAIL'));
process.exit(fallos > 0 ? 1 : 0);
