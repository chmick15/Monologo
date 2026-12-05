/* Turno 90 (menu coherente + volver + Inicio plegado): verificar
   - U1: Mis textos pasa del grupo Herramientas al grupo Cuaderno (tras bits)
   - U4: el grupo Escritos desaparece; Escritos a Cuaderno, Comedy Buddy a Herramientas
   - U2: enlace de vuelta en el kicker de las paginas profundas (texto, modulo, sesion; camino ya lo tenia)
   - U3: la presentacion de Inicio se pliega dentro del details del sumario
   - los textos de presentacion describen la nueva organizacion */
var fs = require('fs');
var ok = 0, fail = 0;
function check(id, desc, cond) {
  if (cond) { ok++; console.log('OK    ' + id + ' ' + desc); }
  else { fail++; console.log('FAIL  ' + id + ' ' + desc); }
}
var idx = fs.readFileSync('index.html', 'utf8');
var app = fs.readFileSync('js/app.js', 'utf8');
var crs = fs.readFileSync('js/course.js', 'utf8');
var nb = fs.readFileSync('js/notebook.js', 'utf8');
var rt = fs.readFileSync('js/rutas.js', 'utf8');
var solo = fs.readFileSync('taller-standup-unsoloarchivo.html', 'utf8');

/* A. U1 + U4: grupos del menu */
var cuaderno = idx.split('ui.cuaderno')[1].split('</details>')[0];
check('T90-01', 'Mis textos vive en el grupo Cuaderno, tras Mis bits', cuaderno.indexOf('href="#/textos" data-nav="textos"') !== -1 && cuaderno.indexOf('href="#/bits" data-nav="bits"') !== -1 && cuaderno.indexOf('#/textos') > cuaderno.indexOf('#/bits'));
check('T90-02', 'Mis escritos vive tambien en el grupo Cuaderno', cuaderno.indexOf('href="#/escritos" data-nav="escritos"') !== -1);
var herramientas = idx.split('ui.herramientas')[1].split('</details>')[0];
check('T90-03', 'Herramientas ya no contiene Mis textos', herramientas.indexOf('href="#/textos"') === -1);
check('T90-04', 'Comedy Buddy vive en Herramientas', herramientas.indexOf('href="#/buddy" data-nav="buddy"') !== -1);
check('T90-05', 'el grupo Escritos desaparece del menu', idx.indexOf('ui.escritos_grupo') === -1);
check('T90-06', 'sin clave i18n huerfana del grupo suprimido', fs.readFileSync('js/i18n.js', 'utf8').indexOf('ui.escritos_grupo') === -1);

/* B. U2: enlaces de vuelta en paginas profundas */
check('T90-07', 'editor de texto: volver a Mis textos en el kicker', nb.indexOf('<p class="page-kicker"><a href="#/textos">\u2190 Mis textos</a></p>') !== -1);
check('T90-08', 'modulo: volver a Cursos en el kicker', crs.indexOf('<a href="#/curso">\u2190 Cursos</a>') !== -1);
check('T90-09', 'sesion guiada: volver a Sesiones guiadas en el kicker', crs.indexOf('<a href="#/sesiones">\u2190 Sesiones guiadas</a>') !== -1);
check('T90-10', 'camino conserva su vuelta ya existente (regresion)', rt.indexOf('<a href="#/rutas">\u2190 Caminos</a>') !== -1);

/* C. U3: presentacion plegada en el sumario */
check('T90-11', 'Inicio ya no muestra la seccion Presentacion desplegada', app.indexOf('home-presentacion"><h3>') === -1);
check('T90-12', 'la presentacion se pliega en un details antes del tiempo', app.indexOf('<section class="section home-presentacion">\' +\n      \'<details class="nav-guia-det"><summary>') !== -1);
check('T90-13', 'el sumario incluye el contenido de la presentacion', app.indexOf('Presentaci\u00f3n y sumario del taller') !== -1 && app.indexOf('nav-guia-lista') !== -1);

/* D. Textos actualizados a la nueva organizacion */
check('T90-14', 'la presentacion describe Cuaderno con textos y la vista Revisi\u00f3n y compartir (Turno 95)', app.indexOf('bits \u2192 textos, con etiquetas reutilizables') !== -1);
check('T90-15', 'Herramientas ya no se anuncia con el editor de textos', app.indexOf('(editor de textos, analizador, Joke Web') === -1);
check('T90-16', 'el sumario anuncia Herramientas sin Mis textos y con Buddy', app.indexOf('Analizador de textos, Joke Web (telara\u00f1a de Sally Holloway), Comedy Buddy') !== -1);

/* E. Archivo unico regenerado */
check('T90-17', 'archivo unico con el menu y el plegado nuevos', solo.indexOf('href="#/textos" data-nav="textos"') !== -1 && solo.indexOf('ui.escritos_grupo') === -1 && solo.indexOf('Presentaci\u00f3n y sumario del taller') !== -1 && solo.indexOf('\u2190 Sesiones guiadas') !== -1);

console.log('\nTurno 90: ' + ok + ' OK, ' + fail + ' fallos');
process.exit(fail ? 1 : 0);
