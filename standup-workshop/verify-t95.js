/* Turno 95 (renombre Mis escritos a Revisión y compartir): la confusión
   textos/escritos reportada por el autor se resuelve con un nombre que dice
   lo que la página hace (vista transversal + envío .nrd a Comedy Buddy):
   - R1: menu con nombre nuevo y emoji distinto al de Mis textos
   - R2: clave i18n FR actualizada
   - R3: h2 de la página y titulo del montaje del exportador
   - R4: titulo por defecto en exporter.js
   - R5: la visita guiada ya no dice "textos y escritos" */
var fs = require('fs');
var ok = 0, fail = 0;
function check(id, desc, cond) {
  if (cond) { ok++; console.log('OK    ' + id + ' ' + desc); }
  else { fail++; console.log('FAIL  ' + id + ' ' + desc); }
}
var app = fs.readFileSync('js/app.js', 'utf8');
var esc = fs.readFileSync('js/escritos.js', 'utf8');
var exp = fs.readFileSync('js/exporter.js', 'utf8');
var i18 = fs.readFileSync('js/i18n.js', 'utf8');
var idx = fs.readFileSync('index.html', 'utf8');
var solo = fs.readFileSync('taller-standup-unsoloarchivo.html', 'utf8');

/* A. Menu */
var li = idx.slice(idx.indexOf('data-nav="escritos"') - 80, idx.indexOf('data-nav="escritos"') + 120);
check('T95-01', 'el menu muestra Revisión y compartir con emoji distinto de Mis textos', li.indexOf('Revisi\u00f3n y compartir') !== -1 && li.indexOf('\uD83D\uDDC2') !== -1 && li.indexOf('Mis escritos') === -1);
check('T95-02', 'Mis textos conserva su nombre y su emoji en el menu', idx.indexOf('data-nav="textos"') !== -1 && idx.indexOf('ui.textos">Mis textos') !== -1);

/* B. i18n */
check('T95-03', 'clave FR ui.escritos actualizada', i18.indexOf("'ui.escritos': 'R\u00e9vision et partage'") !== -1 && i18.indexOf('Mes \u00e9crits') === -1);

/* C. Pagina y exportador */
check('T95-04', 'h2 de la pagina y montaje del exportador con el nombre nuevo', esc.indexOf('<h2>Revisi\u00f3n y compartir</h2>') !== -1 && esc.indexOf("titulo: 'Revisi\u00f3n y compartir'") !== -1 && esc.indexOf('Mis escritos') === -1);
check('T95-05', 'titulo por defecto del exportador escritos', exp.indexOf("cabecera(spec.titulo || 'Revisi\u00f3n y compartir'") !== -1);

/* D. Visita guiada */
check('T95-06', 'el tour ya no dice "textos y escritos"', app.indexOf('textos y escritos') === -1 && app.indexOf('Revisi\u00f3n y compartir</strong> para verlos y enviarlos todos juntos') !== -1);

/* E. Rutas intactas (solo cambia el nombre visible) */
check('T95-07', 'la ruta y la clave de navegacion siguen siendo escritos', idx.indexOf('href="#/escritos" data-nav="escritos"') !== -1 && app.indexOf("'escritos': function (a) { ESCRITOS.render(view, a); }") !== -1);

/* F. Archivo unico regenerado */
check('T95-08', 'archivo unico con el renombre completo', solo.indexOf('Revisi\u00f3n y compartir') !== -1 && solo.indexOf('Mis escritos') === -1 && solo.indexOf('textos y escritos') === -1);

console.log('\nTurno 95: ' + ok + ' OK, ' + fail + ' fallos');
