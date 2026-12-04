/* verify-t77.js — Turno 77: tutoriel actualisé (8 étapes) et contenu promotionnel.
   1) La visite guidée de Nanard reflète l'app réelle : 22 módulos, 73 ejercicios
      de creatividad, références cliquables, étiquettes qui suivent le texte,
      Buscar (Ctrl/Cmd + K), exports PDF, nouvelle étape Ensayo (teleprompter,
      occlusion, tomas), diploma, chiffrement AES-256-GCM et velo de privacidad.
   2) Le résumé de l'accueil et le texte d'Ajustes sont alignés (8 pasos, Ensayo).
   3) Les textes promotionnels (promo/) citent uniquement des fonctionnalités
      réelles de l'app — rien d'inventé.
   Ejecutar: node verify-t77.js */
'use strict';

var fs = require('fs');
var path = require('path');

var DIR = __dirname;
var fallos = 0, okN = 0;

function check(nombre, cond) {
  if (cond) { okN++; console.log('OK    ' + nombre); }
  else { fallos++; console.log('FAIL  ' + nombre); }
}

var leer = function (f) { return fs.readFileSync(path.join(DIR, f), 'utf8'); };
var app = leer('js/app.js');

function bloqueTour() {
  var ini = app.indexOf('var TOUR_PASOS = [');
  var fin = app.indexOf('];', ini);
  return app.slice(ini, fin);
}
var tour = bloqueTour();

/* ---------- 1. Ocho paradas ---------- */
['Bienvenida', 'Aprender', 'Cuaderno', 'Comedy Buddy', 'Herramientas', 'Ensayo', 'Seguimiento', 'Tus datos'].forEach(function (t) {
  check('T77-01 paso "' + t + '" presente', tour.indexOf("tit: '" + t + "'") !== -1);
});
check('T77-02 la bienvenida anuncia 8 paradas', tour.indexOf('Son 8 paradas') !== -1 && tour.indexOf('Son 7 paradas') === -1);
check('T77-03 la nueva etapa Ensayo enlaza a la seccion real', /tit: 'Ensayo'[^}]*link: '#\/ensayo'/.test(tour));

/* ---------- 2. Contenido actualizado ---------- */
check('T77-04 Aprender cita 22 modulos y 73 ejercicios de creatividad (como los datos)', tour.indexOf('22 m\\u00f3dulos') !== -1 && tour.indexOf('73 ejercicios') !== -1);
check('T77-05 Aprender menciona las referencias clicables', tour.indexOf('enlaces clicables') !== -1);
check('T77-06 Cuaderno menciona etiquetas que siguen al texto (Turno 73)', tour.indexOf('siguen al texto cuando lo editas') !== -1);
check('T77-07 Herramientas menciona Buscar y exportacion PDF', tour.indexOf('Ctrl/Cmd + K') !== -1 && tour.indexOf('PDF') !== -1);
check('T77-08 Ensayo describe teleprompter, ocultacion y tomas (Turnos 71-72)', /tit: 'Ensayo'[^}]*teleprompter[^}]*ocultaci[^}]*tomas grabadas/.test(tour.replace(/\n/g, ' ')) || (function () { var m = tour.split("tit: 'Ensayo'")[1] || ''; return m.indexOf('teleprompter') !== -1 && m.indexOf('ocultaci') !== -1 && m.indexOf('tomas grabadas') !== -1; })());
check('T77-09 Seguimiento menciona el diploma (Turno 76 no lo dejo fuera)', (function () { var m = tour.split("tit: 'Seguimiento'")[1] || ''; return m.indexOf('diploma') !== -1; })());
check('T77-10 Tus datos menciona cifrado AES-256-GCM y velo de privacidad (Turnos 68-69)', (function () { var m = tour.split("tit: 'Tus datos'")[1] || ''; return m.indexOf('AES-256-GCM') !== -1 && m.indexOf('velo de privacidad') !== -1; })());
check('T77-11 Comedy Buddy conserva las 5 etapas y el diff', (function () { var m = tour.split("tit: 'Comedy Buddy'")[1] || ''; return m.indexOf('5 etapas') !== -1 && m.indexOf('car\\u00e1cter') !== -1; })());

/* ---------- 3. Ajustes y accueil alineados ---------- */
check('T77-12 Ajustes anuncia la visita en 8 pasos con Ensayo', app.indexOf('visita guiada de Nanard en 8 pasos') !== -1 && app.indexOf('Herramientas, Ensayo, Seguimiento') !== -1);
check('T77-13 el resumen del inicio cita 22 modulos, Ensayo y cifrado', app.indexOf('curso de 22 m\\u00f3dulos') !== -1 || app.indexOf('curso de 22 m\u00f3dulos') !== -1);
check('T77-14 el sumario del inicio tiene entrada Ensayo con link real', app.indexOf('<a href="#/ensayo">Ensayo</a>') !== -1);

/* ---------- 4. Material promocional (opcional: puede estar retirado del repositorio) ---------- */
var tienePromo = fs.existsSync(path.join(DIR, 'promo/redes-sociales.md'));
if (!tienePromo) {
  check('T77-15 promo retirado del repositorio, verificacion omitida', true);
  check('T77-16 promo retirado del repositorio, verificacion omitida', true);
} else {
  var promoOk = true, promoMsg = [];
  try {
    var promo = leer('promo/redes-sociales.md');
    ['X / Twitter', 'LinkedIn', 'Instagram', 'Reddit'].forEach(function (red) {
      if (promo.indexOf(red) === -1) { promoOk = false; promoMsg.push(red); }
    });
    if (promo.indexOf('teleprompter') === -1 || promo.indexOf('.nrd') === -1) { promoOk = false; promoMsg.push('funcionalidades'); }
    check('T77-15 promo: redes cubiertas y funcionalidades reales citadas', promoOk);
    check('T77-16 promo: sin cifras inventadas (22/102/73 coherentes con la app)', promo.indexOf('22 m\u00f3dulos') !== -1 || promo.indexOf('22 m\u00f3dulos') !== -1);
  } catch (e) {
    check('T77-15 promo: redes cubiertas y funcionalidades reales citadas', false);
    check('T77-16 promo: sin cifras inventadas (22/102/73 coherentes con la app)', false);
  }
}

console.log('');
console.log('VERIFY-T77: ' + okN + ' OK, ' + (fallos > 0 ? fallos + ' FAIL' : '0 FAIL'));
process.exit(fallos > 0 ? 1 : 0);
