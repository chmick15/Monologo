/* Turno 94 (Ajustes en su sitio y capas ordenadas, tras el bug del candado):
   - C: Ajustes sale de Seguimiento y tiene grupo propio al final del menu
   - C: data-i18n en el summary de Seguimiento + clave FR del grupo Ajustes
   - A1: toast por encima de ensayo-lectura (z-index 3000)
   - A2: Nanard por debajo de las modales (z-index 65)
   - A4: memo de la escala de capas en styles.css
   - B1: fecha de la ultima copia .nrd en Ajustes
   - B2: espacio usado y piezas del cuaderno en Cmo funciona el guardado */
var fs = require('fs');
var ok = 0, fail = 0;
function check(id, desc, cond) {
  if (cond) { ok++; console.log('OK    ' + id + ' ' + desc); }
  else { fail++; console.log('FAIL  ' + id + ' ' + desc); }
}
var app = fs.readFileSync('js/app.js', 'utf8');
var i18 = fs.readFileSync('js/i18n.js', 'utf8');
var idx = fs.readFileSync('index.html', 'utf8');
var css = fs.readFileSync('styles.css', 'utf8');
var solo = fs.readFileSync('taller-standup-unsoloarchivo.html', 'utf8');

/* A. Capas */
check('T94-01', 'toast por encima de ensayo-lectura y modales (3000)', css.indexOf('bottom: 1.4rem; z-index: 3000;') !== -1 && css.indexOf('z-index: 75;') === -1);
check('T94-02', 'Nanard por debajo de las modales (65)', css.indexOf('.nanard-root { position: fixed; left: 1rem; bottom: 1rem; z-index: 65; }') !== -1);
check('T94-03', 'memo de la escala de capas en CSS', css.indexOf('Escala de capas (z-index)') !== -1 && css.indexOf('nunca montar una capa visible debajo del splash') !== -1);

/* B. Ajustes en su sitio */
var segAjustes = idx.slice(idx.indexOf('ui.seguimiento'), idx.indexOf('data-nav="ajustes"'));
check('T94-04', 'el grupo Seguimiento cierra antes del enlace Ajustes', segAjustes.indexOf('bibliografia') !== -1 && segAjustes.indexOf('</details></li>') !== -1 && segAjustes.indexOf('ui.ajustes_grupo') !== -1);
check('T94-05', 'Ajustes ya no cuelga de Seguimiento (grupo propio con 1 entrada)', idx.indexOf('ui.ajustes_grupo') !== -1 && (idx.match(/<details class="nav-grupo">/g) || []).length === 5);
check('T94-06', 'summary Seguimiento con data-i18n y clave FR del grupo', idx.indexOf('<summary class="nav-sep" data-i18n="ui.seguimiento">') !== -1 && i18.indexOf("'ui.ajustes_grupo': 'R\u00e9glages'") !== -1);

/* C. Contenido nuevo de Ajustes */
check('T94-07', 'fecha de la ultima copia .nrd en la seccion Perfil portatil', app.indexOf('id="nrd-ultima"') !== -1 && app.indexOf('STORE.data.ajustes.ultimoExportNrd;') !== -1 && app.indexOf('todav\u00eda ninguna') !== -1);
check('T94-08', 'espacio usado y piezas del cuaderno en el guardado', app.indexOf("localStorage.getItem('sw:data')") !== -1 && app.indexOf('Espacio usado: ') !== -1 && app.indexOf('piezas en el cuaderno') !== -1);

/* D. Archivo unico regenerado */
check('T94-09', 'archivo unico con los cambios del turno 94', solo.indexOf('z-index: 3000;') !== -1 && solo.indexOf('z-index: 65; }') !== -1 && solo.indexOf('nrd-ultima') !== -1 && solo.indexOf('Espacio usado: ') !== -1 && solo.indexOf('ui.ajustes_grupo') !== -1);

console.log('\nTurno 94: ' + ok + ' OK, ' + fail + ' fallos');
