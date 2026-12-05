/* Turno 91 (tour a dia, rapel .nrd, atajos, micro-a11y, idioma asumido): verificar
   - M1: la visita guiada describe el Cuaderno con Textos (y escritos) y Herramientas sin el editor de textos
   - M2: horodatage ultimoExportNrd al exportar y sugerencia de Nanard si nunca o hace 30 dias
   - M3: tecla / para abrir la busqueda + leyenda de atajos en el panel (i18n FR incluida)
   - M4: aria-current en el enlace activo del menu
   - M5: skip-link al contenido (HTML + JS + CSS)
   - M6: boton de idioma activo con titulo bilingue (switch ES/FR entre index.html e index-fr.html) */
var fs = require('fs');
var ok = 0, fail = 0;
function check(id, desc, cond) {
  if (cond) { ok++; console.log('OK    ' + id + ' ' + desc); }
  else { fail++; console.log('FAIL  ' + id + ' ' + desc); }
}
var app = fs.readFileSync('js/app.js', 'utf8');
var nrd = fs.readFileSync('js/nanard.js', 'utf8');
var idx = fs.readFileSync('index.html', 'utf8');
var i18 = fs.readFileSync('js/i18n.js', 'utf8');
var css = fs.readFileSync('styles.css', 'utf8');
var solo = fs.readFileSync('taller-standup-unsoloarchivo.html', 'utf8');

/* A. M1: visita guiada a dia */
check('T91-01', 'paso Cuaderno nombra Textos en la jerarquia y la vista Revisi\u00f3n y compartir (nombre del Turno 95)', app.indexOf('<strong>Ideas \\u2192 Chistes \\u2192 Bits \\u2192 Textos</strong>') !== -1 && app.indexOf('Revisi\u00f3n y compartir</strong> para verlos y enviarlos todos juntos') !== -1);
check('T91-02', 'paso Herramientas ya no presenta el editor de textos', app.indexOf('Editor de textos con <strong>repertorios anclados') === -1);
check('T91-03', 'paso Herramientas apunta al analizador', app.indexOf("link: '#/analisis', ver: 'Abrir el analizador'") !== -1);
check('T91-04', 'los 8 titulos del tour siguen intactos', ['Bienvenida', 'Aprender', 'Cuaderno', 'Comedy Buddy', 'Herramientas', 'Ensayo', 'Seguimiento', 'Tus datos'].every(function (t) { return app.indexOf("tit: '" + t + "'") !== -1; }));

/* B. M2: rapel de copia .nrd */
check('T91-05', 'la exportacion .nrd horodatage ultimoExportNrd', app.indexOf('STORE.data.ajustes.ultimoExportNrd = UTIL.nowISO();') !== -1 && app.indexOf('ultimoExportNrd = UTIL.nowISO();') !== -1 && app.split('ultimoExportNrd').length >= 2);
check('T91-06', 'Nanard avisa si nunca se exporto o hace 30 dias', nrd.indexOf('Nunca has exportado una copia .nrd') !== -1 && nrd.indexOf('copia fresca desde Ajustes') !== -1 && nrd.indexOf('diasCop >= 30') !== -1);

/* C. M3: atajo / + leyenda */
check('T91-07', 'la tecla / abre el panel de busqueda fuera de campos', app.indexOf("if (e.key === '/' && !e.ctrlKey && !e.metaKey && !e.altKey)") !== -1 && app.indexOf("tg !== 'INPUT' && tg !== 'TEXTAREA' && tg !== 'SELECT'") !== -1);
check('T91-08', 'leyenda de atajos en el panel con clave i18n', idx.indexOf('class="search-ayuda" data-i18n="ui.atajos_ayuda"') !== -1 && i18.split('ui.atajos_ayuda').length - 1 === 1);

/* D. M4+M5: micro-accesibilidad */
check('T91-09', 'aria-current page en el enlace activo del menu', app.indexOf("if (active) link.setAttribute('aria-current', 'page');") !== -1 && app.indexOf("else link.removeAttribute('aria-current');") !== -1);
check('T91-10', 'skip-link presente (HTML, JS y CSS)', idx.indexOf('<a class="skip-link" href="#main" data-i18n="ui.skip">Ir al contenido</a>') !== -1 && app.indexOf("var skip = document.querySelector('.skip-link');") !== -1 && css.indexOf('.skip-link:focus { left: var(--esp-2); }') !== -1);

/* E. M6: switch de idioma activo */
check('T91-11', 'boton de idioma activo con titulo bilingue y redireccion a index-fr.html', idx.indexOf('title="Espa\u00f1ol / Fran\u00e7ais"') !== -1 && idx.indexOf('disabled>FR</button>') === -1 && i18.indexOf("paginaDe(lang) + location.hash") !== -1);

/* F. Archivo unico regenerado */
check('T91-12', 'archivo unico con los cambios del turno 91', solo.indexOf('<strong>Ideas \\u2192 Chistes \\u2192 Bits \\u2192 Textos</strong>') !== -1 && solo.indexOf('skip-link') !== -1 && solo.indexOf('search-ayuda') !== -1 && solo.indexOf('Nunca has exportado una copia .nrd') !== -1 && solo.indexOf('disabled>FR</button>') !== -1);

console.log('\nTurno 91: ' + ok + ' OK, ' + fail + ' fallos');
process.exit(fail ? 1 : 0);
