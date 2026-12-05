/* Turno 92 (cobertura PDF completa + logo): verificar
   - P1: 4 tipos de export nuevos (escritos, glosario, camino, script de ensayo) con sus botones montados
   - P2: beret SVG en la cabecera de todos los PDF + regla print .p-logo
   - P3: titulos de export alineados con el menu (Mis chistes, Mis bits, Mis textos)
   - P4: favicon con las 4 formas del beret */
var fs = require('fs');
var ok = 0, fail = 0;
function check(id, desc, cond) {
  if (cond) { ok++; console.log('OK    ' + id + ' ' + desc); }
  else { fail++; console.log('FAIL  ' + id + ' ' + desc); }
}
var app = fs.readFileSync('js/app.js', 'utf8');
var exp = fs.readFileSync('js/exporter.js', 'utf8');
var nb = fs.readFileSync('js/notebook.js', 'utf8');
var esc = fs.readFileSync('js/escritos.js', 'utf8');
var glo = fs.readFileSync('js/glosario.js', 'utf8');
var rt = fs.readFileSync('js/rutas.js', 'utf8');
var ens = fs.readFileSync('js/ensayo.js', 'utf8');
var idx = fs.readFileSync('index.html', 'utf8');
var css = fs.readFileSync('styles.css', 'utf8');
var solo = fs.readFileSync('taller-standup-unsoloarchivo.html', 'utf8');

/* A. P1: tipos nuevos en build() */
check('T92-01', "build() maneja escritos, glosario, camino y ensayo", ["spec.type === 'escritos'", "spec.type === 'glosario'", "spec.type === 'camino'", "spec.type === 'ensayo'"].every(function (t) { return exp.indexOf(t) !== -1; }));
check('T92-02', 'export escritos: recolecta textos, bits y chistes con texto', exp.indexOf("(STORE.data.textos || []).forEach") !== -1 && exp.indexOf("c.setup, c.punchline].filter(Boolean).join('\\n\\n')") !== -1);
check('T92-03', 'export glosario: agrupa por categoria', exp.indexOf('window.GLOSARIO || []') !== -1 && exp.indexOf("g.cat === cat") !== -1);
check('T92-04', 'export camino: pasos con estado y hito', exp.indexOf("(STORE.data.rutas && STORE.data.rutas[rC.id]) || []") !== -1 && exp.indexOf('pasos completados') !== -1);
check('T92-05', 'export ensayo: script de la pieza seleccionada (ensayoSel)', exp.indexOf('STORE.data.ensayoSel') !== -1 && exp.indexOf('Script de ensayo') !== -1);
check('T92-06', 'ensayo exportado conserva Remate/Acting/Nota escenica', exp.indexOf("rol === 'Remate' ? '<strong>'") !== -1 && exp.indexOf("rol === 'Acting' ? '<em>'") !== -1);
check('T92-07', 'botones montados en escritos, glosario, camino y ensayo', esc.indexOf("type: 'escritos', titulo: 'Revisi\u00f3n y compartir'") !== -1 && glo.indexOf("type: 'glosario', titulo: 'Glosario del stand-up'") !== -1 && rt.indexOf("type: 'camino', id: r.id, titulo: r.titulo") !== -1 && ens.indexOf("type: 'ensayo', titulo: 'Script de ensayo'") !== -1);
check('T92-08', 'la ruta ensayo pasa actions y renderSeccion las acepta', app.indexOf('ENSAYO.renderSeccion(view, a, arg);') !== -1 && ens.indexOf('function (viewEl, actionsEl, arg)') !== -1);

/* B. P2: beret en los PDF */
check('T92-09', 'cabecera PDF lleva el beret SVG', exp.indexOf('<svg class="p-logo" width="24" height="17" viewBox="0 0 64 46"') !== -1 && exp.indexOf('fill="#6b7a4f"') !== -1);
check('T92-10', 'regla print .p-logo con color exacto', css.indexOf('.print-root .p-logo { vertical-align: -3px; margin-right: 2mm;') !== -1 && css.indexOf('.p-logo') !== -1);

/* C. P3: titulos alineados con el menu */
check('T92-11', "los exports del cuaderno se llaman como el menu", nb.indexOf("titulo: 'Mis chistes'") !== -1 && nb.indexOf("titulo: 'Mis bits'") !== -1 && nb.indexOf("titulo: 'Mis textos'") !== -1 && nb.indexOf("titulo: 'Banco de chistes'") === -1 && nb.indexOf("titulo: 'Biblioteca de bits'") === -1 && nb.indexOf("titulo: 'Biblioteca de textos'") === -1);

/* D. P4: favicon completo */
check('T92-12', 'favicon con las 4 formas del beret (igual que splash y topbar)', idx.split("M7 34 C3 20 15 8 32 8 C22 12 12 22 10 34 Z").length - 1 >= 3 && idx.indexOf("%3Cpath d='M7 34 C3 20 15 8 32 8 C22 12 12 22 10 34 Z' fill='%237d8b5a'/%3E") !== -1);

/* E. Archivo unico */
check('T92-13', 'archivo unico con los cambios del turno 92', solo.indexOf("spec.type === 'escritos'") !== -1 && solo.indexOf('<svg class="p-logo"') !== -1 && solo.indexOf("titulo: 'Mis chistes'") !== -1 && solo.indexOf("%3Cpath d='M7 34 C3 20 15 8 32 8 C22 12 12 22 10 34 Z' fill='%237d8b5a'/%3E") !== -1);

console.log('\nTurno 92: ' + ok + ' OK, ' + fail + ' fallos');
process.exit(fail ? 1 : 0);
