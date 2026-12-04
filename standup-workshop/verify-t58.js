/* verify-t58.js — Turno 58: tutoriel repensé — tour guidé de Nanard en 7
   étapes (Anterior/Siguiente + points de progression + liens « Abrir »),
   automatique au tout premier lancement seulement (tourVisto en STORE),
   plus de bouton dans Inicio, accès manuel depuis Ajustes, et bouton
   « Crear mi perfil ahora » sur la dernière étape si pas de profil.
   Ejecutar: node verify-t58.js   (salida: OK/FAIL + veredicto final) */
'use strict';

var fs = require('fs');
var DIR = __dirname;
var fails = 0, total = 0;
function HAS(f, s) { return fs.readFileSync(DIR + '/' + f, 'utf8').indexOf(s) !== -1; }
function NOT(f, s) { return fs.readFileSync(DIR + '/' + f, 'utf8').indexOf(s) === -1; }
function COUNT(f, s) { var t = fs.readFileSync(DIR + '/' + f, 'utf8'); return t.split(s).length - 1; }
function check(id, name, cond) {
  total++;
  if (cond) console.log('OK   ' + id + ' ' + name);
  else { fails++; console.log('FAIL ' + id + ' ' + name); }
}

var soloPath = DIR + '/taller-standup-unsoloarchivo.html';
var solo = fs.existsSync(soloPath) ? fs.readFileSync(soloPath, 'utf8') : '';

/* ---------- 1. Momento de aparicion ---------- */
check('T58-01', 'flag tourVisto en STORE (por defecto false)', HAS('js/store.js', 'tourVisto: false,'));
check('T58-02', 'el tour se marca visto al mostrarse (nunca se re-impone)', HAS('js/app.js', 'STORE.data.tourVisto = true;') && HAS('js/app.js', 'if (!STORE.data.tourVisto) showTourNanard();'));
check('T58-03', 'el onboarding (crear perfil) pasa detras del tour en el arranque', HAS('js/app.js', 'else if (!STORE.data.perfil.nombre && !hayContenido() && !STORE.data.perfil.vistoOnboarding) showOnboarding();'));
check('T58-04', 'ya no salta al crear el perfil', NOT('js/app.js', 'ov.remove();\n      showTourNanard();'));

/* ---------- 2. Accesos ---------- */
check('T58-05', 'Inicio sin boton de presentacion (texto allege con enlace a Ajustes)', NOT('js/app.js', 'Ver la presentaci\\u00f3n de la aplicaci\\u00f3n') && HAS('js/app.js', 'puedes repetirla cuando quieras desde <a href="#/ajustes">Ajustes</a>') && HAS('js/app.js', 'Hojea los cursos por mi cuenta'));
check('T58-06', 'Ajustes: seccion Presentacion del taller con boton para repetirla', HAS('js/app.js', 'Presentaci\u00f3n del taller</h3>') && HAS('js/app.js', 'data-tour-ver>\\uD83E\\uDDFE Ver la presentaci\u00f3n del taller</button>') && HAS('js/app.js', "viewEl.querySelector('[data-tour-ver]').addEventListener('click', function () { showTourNanard(); });"));

/* ---------- 3. Tour guiado: 7 pasos ---------- */
check('T58-07', '7 pasos definidos con iconos y titulos', HAS('js/app.js', 'var TOUR_PASOS = [') && HAS('js/app.js', "tit: 'Bienvenida'") && HAS('js/app.js', "tit: 'Aprender'") && HAS('js/app.js', "tit: 'Cuaderno'") && HAS('js/app.js', "tit: 'Comedy Buddy'") && HAS('js/app.js', "tit: 'Herramientas'") && HAS('js/app.js', "tit: 'Seguimiento'") && HAS('js/app.js', "tit: 'Tus datos'"));
check('T58-08', 'Comedy Buddy presente con las 5 etapas y el diff del retorno', HAS('js/app.js', 'Leer \\u00b7 Comentar \\u00b7 Corregir \\u00b7 Verificar \\u00b7 Enviar') && HAS('js/app.js', 'revisas con diff car\\u00e1cter a car\\u00e1cter'));
check('T58-09', '7 pasos con enlace Abrir que cierra el tour y navega (analizador desde Turno 91)', COUNT('js/app.js', "link: '#/") === 7 && HAS('js/app.js', "link: '#/buddy'") && HAS('js/app.js', "link: '#/rutas'") && HAS('js/app.js', "link: '#/ideas'") && HAS('js/app.js', "link: '#/analisis'") && HAS('js/app.js', "link: '#/evolucion'") && HAS('js/app.js', "link: '#/ajustes'"));
check('T58-10', 'navegacion Anterior/Siguiente con extremos correctos', HAS('js/app.js', 'id="tour-prev"') && HAS('js/app.js', 'id="tour-next"') && HAS('js/app.js', '\\u2190 Anterior</button>') && HAS('js/app.js', "'Siguiente \\u2192'") && HAS('js/app.js', "if (paso < TOUR_PASOS.length - 1) { paso++; render(); } else { cerrar(); }"));
check('T58-11', 'puntos de progresion clicables', HAS('js/app.js', 'class="tour-punto') && HAS('js/app.js', 'data-tour-punto=') && HAS('js/app.js', "paso = Number(b.getAttribute('data-tour-punto'))"));
check('T58-12', 'ultima etapa: Entendido: a escribir', HAS('js/app.js', "'Entendido: a escribir'"));
check('T58-13', 'sin perfil: boton Crear mi perfil ahora en el pie', HAS('js/app.js', 'id="tour-perfil"') && HAS('js/app.js', 'Crear mi perfil ahora') && HAS('js/app.js', "if (perfilBtn) perfilBtn.addEventListener('click', function () { cerrar(true); })"));
check('T58-14', 'Escape/flechas y clic fuera cierran el tour (listener limpiado)', HAS('js/app.js', "document.addEventListener('keydown', tourKey, true);") && HAS('js/app.js', "document.removeEventListener('keydown', tourKey, true);") && HAS('js/app.js', "if (ev.target === ov) cerrar();") && HAS('js/app.js', "ev.key === 'Escape'"));

/* ---------- 4. CSS + sintaxis + archivo unico ---------- */
check('T58-15', 'CSS del tour guiado (puntos, paso, pie)', HAS('styles.css', '.tour-puntos { display: flex;') && HAS('styles.css', '.tour-punto.on') && HAS('styles.css', '.tour-pie { display: flex;') && NOT('styles.css', '.tour-lista'));
check('T58-16', 'sintaxis valida en js/', (function () {
  var archivos = fs.readdirSync(DIR + '/js').filter(function (f) { return f.slice(-3) === '.js'; });
  var bien = true;
  archivos.forEach(function (f) {
    try { new Function(fs.readFileSync(DIR + '/js/' + f, 'utf8')); } catch (e) { bien = false; console.log('      sintaxis rota en js/' + f + ': ' + e.message); }
  });
  return bien;
})());
check('T58-17', 'archivo unico regenerado con el turno 58', solo.indexOf('TOUR_PASOS') !== -1 && solo.indexOf('tourVisto') !== -1 && solo.indexOf('Crear mi perfil ahora') !== -1 && solo.indexOf('Ver la presentaci\\u00f3n de la aplicaci\\u00f3n') === -1);

console.log('---');
console.log('VERIFY-T58: ' + (total - fails) + '/' + total + ' OK');
process.exit(fails ? 1 : 0);
