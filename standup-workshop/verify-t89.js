/* Turno 89 (foco del acento, regla 60/30/10): verificar
   - los titulos de tarjetas (.sum-tit a) en tinta, hover acento
   - 'Abrir editor' de las tarjetas de texto en ghost (sin fondo acento por tarjeta)
   - la barra lateral ya en tinta con su unico estado activo en acento
   - el foco de acento por pantalla queda en: boton principal + progreso + activo */
var fs = require('fs');
var ok = 0, fail = 0;
function check(id, desc, cond) {
  if (cond) { ok++; console.log('OK    ' + id + ' ' + desc); }
  else { fail++; console.log('FAIL  ' + id + ' ' + desc); }
}
var css = fs.readFileSync('styles.css', 'utf8');
var nb = fs.readFileSync('js/notebook.js', 'utf8');
var solo = fs.readFileSync('taller-standup-unsoloarchivo.html', 'utf8');

/* A. Titulos de tarjetas */
check('T89-01', '.sum-tit a en tinta (ink), ya no en acento', css.indexOf('.sum-tit a { color: var(--ink); }') !== -1);
check('T89-02', 'hover del titulo pasa a acento', css.indexOf('.sum-tit a:hover { color: var(--accent); }') !== -1);
check('T89-03', 'el enlace global de acento no cambia (links editoriales intactos)', css.indexOf('a { color: var(--accent);') !== -1);

/* B. Boton por tarjeta: sin fondo acento repetido */
check('T89-04', 'Abrir editor de las tarjetas de texto es ghost', nb.indexOf('<a class="btn btn-sm btn-ghost" href="#/texto/') !== -1 && nb.indexOf('<a class="btn btn-sm" href="#/texto/') === -1);
check('T89-05', 'las acciones de ideas/chistes/bits ya eran ghost', nb.split('class="btn btn-sm btn-ghost" data-edit').length - 1 >= 3);
check('T89-06', 'el boton principal de creacion conserva el acento (uno por vista)', ['data-idea-add data-principal', 'data-ch-add data-principal', 'data-bit-add data-principal', 'data-tx-add data-principal'].every(function (a) { return nb.indexOf(a) !== -1; }));

/* C. Barra lateral ya conforme (se documenta, no se toca) */
check('T89-07', 'los enlaces de navegacion ya estan en tinta', css.indexOf('.nav-list a {\n  display: block; padding: var(--esp-1) var(--esp-2); border-radius: 8px;\n  color: var(--ink);') !== -1);
check('T89-08', 'un solo estado activo en acento (nav)', css.indexOf('.nav-list a.active { background: var(--accent-soft); color: var(--accent);') !== -1);

/* D. Tema oscuro y contraste */
check('T89-09', 'el tema oscuro hereda: sin regla sum-tit especifica rota', css.indexOf('body.tema-oscuro .sum-tit a { color: var(--accent)') === -1);
check('T89-10', 'archivo unico regenerado', solo.indexOf('.sum-tit a { color: var(--ink); }') !== -1 && solo.indexOf('btn-sm btn-ghost" href="#/texto/') !== -1);

console.log('\nTurno 89: ' + ok + ' OK, ' + fail + ' fallos');
process.exit(fail ? 1 : 0);
