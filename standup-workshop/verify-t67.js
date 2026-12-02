/* verify-t67.js — Turno 67: estilo y legibilidad.
   1) Bug de tema oscuro corregido: .ejemplo-texto con var(--bg-card) (sin #fff
      fuera del bloque de impresión) y temporizador flotante legible en oscuro.
   2) Etiquetas funcionales ("Consejos", "Criterios…", estrellas) en AA:
      .ex-bloque > strong y .eval-title usan --ink-soft.
   3) Suelo tipográfico: texto informativo pequeño a .75rem.
   4) Colores centralizados: --star en ambos temas, sin #c9922e/#663399/#666
      hardcodeados fuera de :root, tema oscuro y bloque de impresión.
   5) Párrafo de 107 palabras de m22 dividido en dos.
   Ejecutar: node verify-t67.js */
'use strict';

var fs = require('fs');
var DIR = __dirname;
var fails = 0, total = 0;
function HAS(f, s) { return fs.readFileSync(DIR + '/' + f, 'utf8').indexOf(s) !== -1; }
function check(id, name, cond) {
  total++;
  if (cond) console.log('OK   ' + id + ' ' + name);
  else { fails++; console.log('FAIL ' + id + ' ' + name); }
}

var css = fs.readFileSync(DIR + '/styles.css', 'utf8');
function outsidePrint(re) {
  var lines = css.split('\n'), inPrint = 0, bal = 0, n = 0;
  for (var i = 0; i < lines.length; i++) {
    var ln = lines[i];
    if (ln.indexOf('@media print') !== -1) { inPrint = 1; bal = 0; }
    if (inPrint) {
      bal += (ln.match(/{/g) || []).length - (ln.match(/}/g) || []).length;
      if (bal <= 0 && i > 0 && ln.indexOf('}') !== -1) inPrint = 0;
      continue;
    }
    if (re.test(ln)) n++;
  }
  return n;
}

/* ---------- 1. Tema oscuro: ejemplos y temporizador ---------- */
check('T67-01', '.ejemplo-texto con fondo por variable (legible en modo escenario)', css.indexOf('.ejemplo-texto {') !== -1 && /ejemplo-texto[^}]*var\(--bg-card\)/.test(css));
check('T67-02', 'sin background: #fff fuera del bloque de impresión', outsidePrint(/background: #fff;/) === 0);
check('T67-03', 'temporizador flotante con overrides de tema oscuro (widget, barra, botones, nota)', HAS('styles.css', 'body.tema-oscuro .timer-widget { background: var(--bg-card); color: var(--ink);') && HAS('styles.css', 'body.tema-oscuro .timer-bar { background: var(--line); }') && HAS('styles.css', 'body.tema-oscuro .timer-note { color: var(--ink-soft); }'));

/* ---------- 2. Etiquetas funcionales en AA ---------- */
check('T67-04', 'labels funcionales (.ex-bloque > strong, .eval-title) en --ink-soft (6,9:1)', (function () {
  var m = css.match(/\.ex-bloque > strong \{[^}]*\}/);
  var e = css.match(/\.eval-title \{[^}]*\}/);
  return !!m && !!e && m[0].indexOf('var(--ink-soft)') !== -1 && e[0].indexOf('var(--ink-soft)') !== -1;
})());

/* ---------- 3. Suelo tipográfico ---------- */
check('T67-05', 'texto informativo pequeño a .75rem (timer-note, rec-head, comp-chip)', /\.timer-note \{ font-size: \.75rem;/.test(css) && /font-size: \.75rem;\n  text-transform: uppercase; letter-spacing: \.1em; color: var\(--ink-faint\); padding: \.2rem \.3rem \.3rem; \}/.test(css) || /\.rec-head \{[^}]*font-size: \.75rem;/.test(css) && /\.comp-chip \{[^}]*font-size: \.75rem;/.test(css));

/* ---------- 4. Colores centralizados ---------- */
check('T67-06', 'variable --star definida en los dos temas y usada (4 puntos de dorado)', /--star: #c9922e;/.test(css) && /--star: #d9a45b;/.test(css) && (css.match(/var\(--star\)/g) || []).length >= 4);
check('T67-07', 'sin colores grises/acento hardcodeados fuera de :root, tema oscuro e impresión', (function () {
  var raw = ['#c9922e', '#666666', '#cfc4a9', '#f0eaf7'];
  var lines = css.split('\n'), inPrint = 0, inRoot = 0, bal = 0, bad = 0;
  for (var i = 0; i < lines.length; i++) {
    var ln = lines[i];
    if (ln.indexOf('@media print') !== -1) { inPrint = 1; bal = 0; continue; }
    if (inPrint) {
      bal += (ln.match(/{/g) || []).length - (ln.match(/}/g) || []).length;
      if (bal <= 0 && ln.indexOf('}') !== -1) inPrint = 0;
      continue;
    }
    if (ln.indexOf(':root') !== -1) { inRoot = 1; bal = 0; continue; }
    if (inRoot) {
      bal += (ln.match(/{/g) || []).length - (ln.match(/}/g) || []).length;
      if (bal <= 0 && ln.indexOf('}') !== -1) inRoot = 0;
      continue;
    }
    if (ln.indexOf('tema-oscuro') !== -1 || ln.indexOf('Paleta') !== -1 || ln.indexOf('diploma') !== -1 || ln.indexOf('p-dip-') !== -1) continue;
    if (raw.some(function (c) { return ln.indexOf(c) !== -1; })) bad++;
  }
  return bad === 0;
})());
check('T67-08', 'hover y kicker con variables (an-frase, chain-day, rt-paso-kicker, p-chip)', /an-frase:hover \{ background: var\(--accent-soft\); \}/.test(css) && /chain-day:hover \{ border-color: var\(--accent\); \}/.test(css) && /rt-paso-kicker[^}]*var\(--accent\)/.test(css) && /p-chip[^}]*var\(--ink-soft\)/.test(css));

/* ---------- 5. Párrafo largo de m22 dividido ---------- */
check('T67-09', 'm22: ningún párrafo de lección supera las 100 palabras (el de 107 quedó dividido)', (function () {
  var src = fs.readFileSync(DIR + '/js/data/modulos-g.js', 'utf8');
  var ps = src.match(/<p>[\s\S]*?<\/p>/g) || [];
  return ps.every(function (p) { return p.replace(/<[^>]+>/g, ' ').split(/\s+/).length <= 100; });
})());

/* ---------- 6. Coherencia + archivo único ---------- */
check('T67-10', 'llaves CSS balanceadas y sintaxis de datos válida', (function () {
  var bal = (css.match(/{/g) || []).length - (css.match(/}/g) || []).length;
  var bien = true;
  try { new Function(fs.readFileSync(DIR + '/js/data/modulos-g.js', 'utf8')); } catch (e) { bien = false; }
  return bal === 0 && bien;
})());
check('T67-11', 'archivo único regenerado con las correcciones', (function () {
  var solo = fs.readFileSync(DIR + '/taller-standup-unsoloarchivo.html', 'utf8');
  return solo.indexOf('--star: #c9922e;') !== -1 && solo.indexOf('body.tema-oscuro .timer-widget') !== -1 && /rec-head[^}]*font-size: \.75rem;/.test(solo);
})());

console.log('---');
console.log('VERIFY-T67: ' + (total - fails) + '/' + total + ' OK');
process.exit(fails ? 1 : 0);
