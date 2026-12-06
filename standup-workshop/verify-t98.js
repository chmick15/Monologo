/* Turno 98 (trad-taller: l'app réelle comme logiciel de traduction): verificar
   - M1: i18n acepta un modo sin redirección (window.I18N_NO_REDIRECT) en init y setLang
   - M2: trad-taller.src.html tiene panel, voile, sesión y exportación
   - M3: construir.mjs genera trad-taller.html con el cuerpo real de index.html + TRAD_DATA
   - M4: trad-aplicar.mjs valida (fuera de lista, literal ausente) y respalda (.bak-trad)
   - M5: index.html queda intacto (el cuerpo se extrae, no se mueve) */
var fs = require('fs');
var ok = 0, fail = 0;
function check(id, desc, cond) {
  if (cond) { ok++; console.log('OK    ' + id + ' ' + desc); }
  else { fail++; console.log('FAIL  ' + id + ' ' + desc); }
}
var i18 = fs.readFileSync('js/i18n.js', 'utf8');
var src = fs.readFileSync('herramientas/trad-taller.src.html', 'utf8');
var con = fs.readFileSync('herramientas/construir.mjs', 'utf8');
var apl = fs.readFileSync('herramientas/trad-aplicar.mjs', 'utf8');
var idx = fs.readFileSync('index.html', 'utf8');
var built = fs.readFileSync('herramientas/trad-taller.html', 'utf8');

/* A. M1: escape hatch i18n */
check('T98-01', 'init() respeta I18N_NO_REDIRECT', i18.indexOf('if (!window.I18N_NO_REDIRECT && paginaActual() !== paginaDe(lang))') !== -1);
check('T98-02', 'setLang() respeta I18N_NO_REDIRECT (2 usos)', i18.split('!window.I18N_NO_REDIRECT').length === 3);

/* B. M2: la herramienta */
check('T98-03', 'panel con 2 pestañas (cobertura/fragments, sesión — mapa retirado en Turno 105)', src.indexOf('data-tab="cobertura"') !== -1 && src.indexOf('data-tab="sesion"') !== -1 && src.indexOf('data-tab="mapa"') === -1);
check('T98-04', 'voile .trad-veil + escaneo por zonas reales de la app', src.indexOf('.trad-veil') !== -1 && src.indexOf("'#view', '.topbar', '#sidebar'") !== -1);
check('T98-05', 'sesión persistente + export JSON + regla de apóstrofo', src.indexOf('trad-taller-sesion-v1') !== -1 && src.indexOf('sesion-trad.json') !== -1 && src.indexOf("Apostrophe droite interdite") !== -1);
check('T98-06', 'carga las dos variantes según ?variante= (fr sin fr-guia)', src.indexOf("VARIANTE === 'fr' && p === 'js/data/fr-guia.js'") !== -1 && src.indexOf('../js/fr/') !== -1);

/* C. M3: construcción */
check('T98-07', 'construir.mjs extrae el cuerpo de index.html y arma TRAD_DATA', con.indexOf("index.indexOf('<script src=')") !== -1 && con.indexOf('window.TRAD_DATA') !== -1 && con.indexOf('.frlist.json') !== -1);
check('T98-08', 'trad-taller.html generado: app real + datos, sin scripts fijos', built.indexOf('id="view"') !== -1 && built.indexOf('window.TRAD_DATA') !== -1 && built.indexOf('id="btn-idioma"') !== -1 && built.indexOf('<script src="js/app.js"') === -1);

/* D. M4: trad-aplicar */
check('T98-09', 'validaciones (archivo, literal ausente) y .bak-trad', apl.indexOf('ARCHIVOS.includes(archivo)') !== -1 && apl.indexOf('literal ES no encontrado') !== -1 && apl.indexOf('.bak-trad') !== -1 && apl.indexOf('new Set()') !== -1);

/* E. M5: index.html intacto */
check('T98-10', 'index.html conserva sus scripts (el cuerpo se copia, no se mueve)', idx.indexOf('<script src="js/app.js"></script>') !== -1 && idx.indexOf('<script src="js/i18n.js"></script>') !== -1);

console.log('\nTurno 98: ' + ok + ' OK, ' + fail + ' fallos');
process.exit(fail ? 1 : 0);
