/* Analisis WCAG 2.1 de los contrastes de la paleta (tema claro + modo escenario).
   Uso: node tools/analizar-contraste.js  (exit 1 si una combinacion baja del umbral AA) */
const fs = require('fs');
const path = require('path');

const css = fs.readFileSync(path.join(__dirname, '..', 'styles.css'), 'utf8');

function block(sel) {
  const re = new RegExp(sel.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '\\s*\\{([\\s\\S]*?)\\}');
  const m = css.match(re);
  const vars = {};
  if (m) {
    for (const line of m[1].split('\n')) {
      const vm = line.match(/^\s*--([a-z-]+):\s*([^;]+);/);
      if (vm) vars[vm[1]] = vm[2].trim();
    }
  }
  return vars;
}

const claro = block(':root');
const oscuro = block('body.tema-oscuro');

function parse(c) {
  c = c.trim();
  if (c.startsWith('var(')) c = claro[c.slice(4, -1).trim()] || '#000';
  const m = c.match(/^#([0-9a-f]{6})$/i);
  if (!m) return null;
  const n = parseInt(m[1], 16);
  return [n >> 16 & 255, n >> 8 & 255, n & 255];
}
function lum([r, g, b]) {
  const f = v => { v /= 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); };
  return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b);
}
function ratio(a, b) {
  const la = lum(a), lb = lum(b);
  return (Math.max(la, lb) + 0.05) / (Math.min(la, lb) + 0.05);
}
function hex([r, g, b]) { return '#' + [r, g, b].map(v => v.toString(16).padStart(2, '0')).join(''); }
function needs475(fg, bg) { return ratio(fg, bg) < 4.5; }

const pairs = [
  ['ink / bg (texte principal)', 'ink', 'bg', 4.5],
  ['ink / bg-card (texte sur carte)', 'ink', 'bg-card', 4.5],
  ['ink / bg-inset (texte sur encadré)', 'ink', 'bg-inset', 4.5],
  ['ink-soft / bg (texte secondaire)', 'ink-soft', 'bg', 4.5],
  ['ink-soft / bg-card', 'ink-soft', 'bg-card', 4.5],
  ['ink-faint / bg (texte tertiaire)', 'ink-faint', 'bg', 4.5],
  ['ink-faint / bg-card (placeholders, dates)', 'ink-faint', 'bg-card', 4.5],
  ['accent / bg (liens, boutons texte)', 'accent', 'bg', 4.5],
  ['accent / bg-card', 'accent', 'bg-card', 4.5],
  ['accent / accent-soft (texte sur pastille accent)', 'accent', 'accent-soft', 4.5],
  ['ok / bg', 'ok', 'bg', 4.5],
  ['warn / bg', 'warn', 'bg', 4.5],
  ['err / bg', 'err', 'bg', 4.5],
  ['star / bg', 'star', 'bg', 3.0],
];

const darkInputBg = parse('#241c2d');

let fails = 0;
for (const theme of [['CLAIR', claro, null], ['OSCURO (tema-oscuro)', oscuro, darkInputBg]]) {
  const [name, vars, inputBg] = theme;
  console.log('\n=== Thème ' + name + ' ===');
  for (const [label, fgK, bgK, min] of pairs) {
    const fg = parse(vars[fgK] || claro[fgK]);
    let bg = parse(vars[bgK] || claro[bgK]);
    if (inputBg && (bgK === 'bg-card' || bgK === 'bg') && label.includes('placeholder')) bg = inputBg;
    const r = ratio(fg, bg);
    const ok = r >= min;
    if (!ok) fails++;
    console.log((ok ? 'OK  ' : 'FAIL') + ' ' + r.toFixed(2) + ':1 (min ' + min + ') ' + label + '  [' + hex(fg) + ' sur ' + hex(bg) + ']');
  }
  if (inputBg) {
    for (const k of ['ink', 'ink-soft', 'ink-faint']) {
      const fg = parse(vars[k]);
      const r = ratio(fg, inputBg);
      const min = 4.5;
      const ok = r >= min;
      if (!ok) fails++;
      console.log((ok ? 'OK  ' : 'FAIL') + ' ' + r.toFixed(2) + ':1 (min ' + min + ') ' + k + ' / champ input #241c2d  [' + hex(fg) + ' sur #241c2d]');
    }
  }
}
console.log('\nResultado: ' + fails + ' combinacion(es) por debajo del umbral WCAG AA.');
process.exit(fails > 0 ? 1 : 0);
