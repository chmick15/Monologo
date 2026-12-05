/* Turno 88 (enlace texto <-> Ensayo): verificar
   - boton 'Ensayar esta pieza' en las tarjetas de texto (deep-link #/ensayo/texto-<id>)
   - Ensayo acepta arg y preselecciona la pieza (el arg gana sobre la seleccion guardada)
   - el enlace inverso ya existente (Abrir en su pagina) se conserva */
var fs = require('fs');
var ok = 0, fail = 0;
function check(id, desc, cond) {
  if (cond) { ok++; console.log('OK    ' + id + ' ' + desc); }
  else { fail++; console.log('FAIL  ' + id + ' ' + desc); }
}
var en = fs.readFileSync('js/ensayo.js', 'utf8');
var ap = fs.readFileSync('js/app.js', 'utf8');
var nb = fs.readFileSync('js/notebook.js', 'utf8');
var solo = fs.readFileSync('taller-standup-unsoloarchivo.html', 'utf8');

/* A. Cartas de texto: boton hacia Ensayo */
check('T88-01', 'las tarjetas de texto tienen el boton Ensayar esta pieza', nb.split('Ensayar esta pieza').length - 1 === 1);
check('T88-02', 'el boton es un enlace profundo #/ensayo/texto-<id>', nb.indexOf('href="#/ensayo/texto-\' + t.id + \'') !== -1);
check('T88-03', 'el boton va en nb-actions junto a Abrir editor (ambos ghost)', nb.indexOf('>Abrir editor</a>\' +\n          \'<a class="btn btn-sm btn-ghost" href="#/ensayo/texto-') !== -1);
check('T88-04', 'sin duplicado: el editor de texto no cambia su enlace principal', nb.split('href="#/texto/\' + t.id + \'">Abrir editor').length - 1 === 1);

/* B. Ensayo: preseleccion por URL */
check('T88-05', 'renderSeccion acepta actions y arg', en.indexOf('window.ENSAYO.renderSeccion = function (viewEl, actionsEl, arg) {') !== -1);
check('T88-06', 'regex de preseleccion para los 4 tipos', en.indexOf("/^(texto|bit|chiste|idea)-(.+)$/.exec(arg || '')") !== -1);
check('T88-07', 'el arg gana sobre la seleccion guardada (se aplica despues)', en.indexOf('ensayoSel') < en.indexOf('var mEns ='));
check('T88-08', 'la preseleccion busca el indice en items por tipo e id', en.indexOf('if (x.tipo === mEns[1] && x.id === mEns[2]) inicial = i;') !== -1);
check('T88-09', 'el router pasa actions y arg a Ensayo', ap.indexOf("'ensayo': function (a, arg) { if (window.ENSAYO) ENSAYO.renderSeccion(view, a, arg); }") !== -1);

/* C. Enlace inverso intacto */
check('T88-10', 'el enlace inverso Abrir en su pagina sigue en la linea de info', en.indexOf('">Abrir en su pagina</a>') !== -1);
check('T88-11', 'los textos apuntan a su editor #/texto/<id> desde Ensayo', en.indexOf("link: '#/texto/' + t.id") !== -1);
check('T88-12', 'sin nueva ruta de navegacion (no se anaden vistas)', ap.indexOf('ensayo-texto-nav') === -1);

/* D. Regeneracion */
check('T88-13', 'archivo unico regenerado con el enlace y la preseleccion', solo.indexOf('Ensayar esta pieza') !== -1 && solo.indexOf('var mEns =') !== -1);

console.log('\nTurno 88: ' + ok + ' OK, ' + fail + ' fallos');
process.exit(fail ? 1 : 0);
