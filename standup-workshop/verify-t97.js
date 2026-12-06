/* Turno 97 (mobile: tableaux scrollables, topbar, zoom iOS, cibles tactiles, drawer, safe-area): verificar
   - M1: la table de l'Analyseur est dans .table-scroll (ES et FR) — plus de contenu coupé sous 640px
   - M2: sous 640px les champs font 16px (Safari iOS ne zoome plus au focus)
   - M3: sous 640px la recherche de la topbar passe en icône seule, l'indicateur de sauvegarde est tronqué
   - M4: cibles tactiles élargies (.btn/.btn-sm 40px, chips 8/12, étoiles 8px)
   - M5: Échap ferme aussi le drawer du menu
   - M6: encoche iPhone respectée (safe-area-inset sur topbar et téléprompteur) */
var fs = require('fs');
var ok = 0, fail = 0;
function check(id, desc, cond) {
  if (cond) { ok++; console.log('OK    ' + id + ' ' + desc); }
  else { fail++; console.log('FAIL  ' + id + ' ' + desc); }
}
var an = fs.readFileSync('js/analysis.js', 'utf8');
var anFr = fs.readFileSync('js/fr/analysis.js', 'utf8');
var app = fs.readFileSync('js/app.js', 'utf8');
var css = fs.readFileSync('styles.css', 'utf8');

/* A. M1: tableaux scrollables */
check('T97-01', 'table de l\u2019Analyseur envelopp\u00e9e dans .table-scroll (ES)', an.indexOf('<div class="table-scroll"><table><thead><tr><th style="width:22%">Tipo') !== -1 && an.indexOf('</tbody></table></div>') !== -1);
check('T97-02', 'variante FR de l\u2019Analyseur envelopp\u00e9e aussi', anFr.indexOf('<div class="table-scroll"><table><thead><tr><th style="width:22%">Type') !== -1);

/* B. M2: anti-zoom iOS */
var m97 = css.slice(css.indexOf('Turno 97: mobile'));
check('T97-03', 'sous 640px les champs passent \u00e0 16px', m97.indexOf('input[type="text"], input[type="search"], input[type="number"], select, textarea { font-size: 16px; }') !== -1 && css.indexOf('Turno 97: mobile') < css.lastIndexOf('@media (max-width: 640px) {'));
check('T97-04', 'la r\u00e8gle 16px est dans le bloc @media 640px (pas globale)', m97.indexOf('@media (max-width: 640px)') !== -1 && m97.indexOf('font-size: 16px') !== -1);

/* C. M3: topbar compacte */
check('T97-05', 'recherche en ic\u00f4ne seule sous 640px', m97.indexOf('#btn-buscar span[data-i18n="ui.buscar"] { display: none; }') !== -1);
check('T97-06', 'indicateur de sauvegarde tronqu\u00e9 (ellipsis 96px)', m97.indexOf('.save-indicator { max-width: 96px; overflow: hidden; text-overflow: ellipsis; }') !== -1);

/* D. M4: cibles tactiles */
check('T97-07', 'boutons 40px, chips 8/12, \u00e9toiles \u00e9largies sous 640px', m97.indexOf('.btn, .btn-sm { min-height: 40px; }') !== -1 && m97.indexOf('.chip { padding: 8px 12px; }') !== -1 && m97.indexOf('.eval-item button { padding: 8px; font-size: 1.2rem; }') !== -1);

/* E. M5: \u00c9chap ferme le drawer */
check('T97-08', 'Escape appelle closeSidebar dans le keydown global', app.indexOf("if (e.key === 'Escape' && !panel.hidden) { panel.hidden = true; }") !== -1 && app.indexOf("if (e.key === 'Escape') closeSidebar();") !== -1 && app.indexOf('function closeSidebar()') !== -1);

/* F. M6: safe-area (encoche iPhone) */
check('T97-09', 'topbar avec safe-area-inset gauche/droite', m97.indexOf('.topbar { padding-left: max(1rem, env(safe-area-inset-left)); padding-right: max(1rem, env(safe-area-inset-right)); }') !== -1);
check('T97-10', 't\u00e9l\u00e9prompteur avec safe-area (haut + barre)', m97.indexOf('calc(72px + env(safe-area-inset-top))') !== -1 && m97.indexOf('max(8px, env(safe-area-inset-top))') !== -1);

console.log('\nTurno 97: ' + ok + ' OK, ' + fail + ' fallos');
process.exit(fail ? 1 : 0);
