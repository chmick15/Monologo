/* verify-t65.js — Turno 65: expansión de contenido a partir de las fuentes.
   1) 31 mecanismos (25-31: misdirection, pullback, antonomasia, calambur,
      eufemismo/disfemismo, oxímoron/paradoja, «qué será lo próximo»).
   2) Módulos 21 (tema/tesis/punto de vista) y 22 (historia del stand-up).
   3) Secciones y ejercicios nuevos en m01, m14, m16, m18 + mapa EJ_SECCION.
   4) Creatividad 73 ejercicios (c63-c73, categorías Vida diaria y A dos).
   5) Bibliografía: deviens-marrant, Llama School, Fundación SGAE + Fase V.
   6) Glosario 58 términos (Misdirection, Tesis, Autoficción…), fix David Nihill.
   7) Contadores coherentes (22 módulos, 102+73 ejercicios) y archivo único.
   Ejecutar: node verify-t65.js */
'use strict';

var fs = require('fs');
var DIR = __dirname;
var fails = 0, total = 0;
function HAS(f, s) { return fs.readFileSync(DIR + '/' + f, 'utf8').indexOf(s) !== -1; }
function NOT(f, s) { return fs.readFileSync(DIR + '/' + f, 'utf8').indexOf(s) === -1; }
function check(id, name, cond) {
  total++;
  if (cond) console.log('OK   ' + id + ' ' + name);
  else { fails++; console.log('FAIL ' + id + ' ' + name); }
}

var soloPath = DIR + '/taller-standup-unsoloarchivo.html';
var solo = fs.existsSync(soloPath) ? fs.readFileSync(soloPath, 'utf8') : '';

/* ---------- 1. Mecanismos 25-31 ---------- */
check('T65-01', 'mech(25) Misdirection presente con sus dos tipos (contexto y acción)', HAS('js/data/mechanisms.js', "mech(25, 'Misdirection'") && HAS('js/data/mechanisms.js', 'el de contexto (la situación que describes induce una suposición equivocada)'));
check('T65-02', 'mech(26) Pullback and reveal (el reencuadre completa, no desmiente)', HAS('js/data/mechanisms.js', "mech(26, 'Pullback and reveal'"));
check('T65-03', 'mech(27) Antonomasia (el epíteto sentencia)', HAS('js/data/mechanisms.js', "mech(27, 'Antonomasia'"));
check('T65-04', 'mech(28) Calambur y paranomasia', HAS('js/data/mechanisms.js', "mech(28, 'Calambur y paranomasia'"));
check('T65-05', 'mech(29) Eufemismo y disfemismo', HAS('js/data/mechanisms.js', "mech(29, 'Eufemismo y disfemismo'"));
check('T65-06', 'mech(30) Oxímoron y paradoja', HAS('js/data/mechanisms.js', "mech(30, 'Oxímoron y paradoja'"));
check('T65-07', 'mech(31) El «qué será lo próximo»', HAS('js/data/mechanisms.js', "mech(31, 'El «qué será lo próximo»'"));
check('T65-08', 'exactamente 31 mecanismos (sin duplicados)', (fs.readFileSync(DIR + '/js/data/mechanisms.js', 'utf8').match(/mech\(\d+, '/g) || []).length === 31);
check('T65-09', 'm03 actualizado a 31 (objetivo, catálogo y resultado)', HAS('js/data/modulos-b.js', 'El catálogo: 31 mecanismos') && HAS('js/data/modulos-b.js', '31 mecanismos prácticos') && NOT('js/data/modulos-b.js', 'catálogo de 24'));

/* ---------- 2. Módulos 21 y 22 ---------- */
check('T65-10', 'm21 tema-tesis-punto-vista (2 secciones clave + 2 ejercicios)', HAS('js/data/modulos-g.js', "id: 'm21'") && HAS('js/data/modulos-g.js', 'Tema no es tesis') && HAS('js/data/modulos-g.js', "id: 'm21-tesis'") && HAS('js/data/modulos-g.js', "id: 'm21-costumbre'"));
check('T65-11', 'm22 historia del stand-up (5 épocas + 5 ejercicios, uno por época)', HAS('js/data/modulos-g.js', "id: 'm22'") && HAS('js/data/modulos-g.js', "id: 'm22-sinpalabras'") && HAS('js/data/modulos-g.js', "id: 'm22-dialogo'") && HAS('js/data/modulos-g.js', "id: 'm22-comprometida'") && HAS('js/data/modulos-g.js', "id: 'm22-sinsentido'") && HAS('js/data/modulos-g.js', "id: 'm22-limites'"));
check('T65-12', 'm22 cita a Pepe Macías / Fundación SGAE en la bibliografía', HAS('js/data/modulos-g.js', 'Pepe Mac\u00edas, Fundaci\u00f3n SGAE'));

/* ---------- 3. Secciones y ejercicios nuevos en m01/m14/m16/m18 ---------- */
check('T65-13', 'm01: sección plan diario 5/10/15 + ejercicio m01-rutina', HAS('js/data/modulos-a.js', 'Tu rutina diaria: el plan de 5, 10 y 15 minutos') && HAS('js/data/modulos-a.js', "id: 'm01-rutina'"));
check('T65-14', 'm14: sección incidentes de sala (heckler, público que habla, noche imposible) + ejercicio', HAS('js/data/modulos-e.js', 'Incidentes de sala: hecklers, público que habla y noches imposibles') && HAS('js/data/modulos-e.js', "id: 'm14-incidentes'"));
check('T65-15', 'm16: sección autoficción y cuarta pared + ejercicio', HAS('js/data/modulos-f.js', 'Autoficción y cuarta pared') && HAS('js/data/modulos-f.js', "id: 'm16-autoficcion'"));
check('T65-16', 'm18: elegir y ordenar una hora + ensayo del estreno (2 secciones, 2 ejercicios)', HAS('js/data/modulos-g.js', 'Elegir y ordenar los bloques de una hora') && HAS('js/data/modulos-g.js', 'Ensayar la hora antes del estreno') && HAS('js/data/modulos-g.js', "id: 'm18-hora'") && HAS('js/data/modulos-g.js', "id: 'm18-estreno'"));
check('T65-17', 'mapa EJ_SECCION actualizado (los 5 ejercicios apuntan a su lección)', HAS('js/data/lecciones-ej.js', "'m01-rutina': [8],") && HAS('js/data/lecciones-ej.js', "'m14-incidentes': [6],") && HAS('js/data/lecciones-ej.js', "'m16-autoficcion': [5],") && HAS('js/data/lecciones-ej.js', "'m18-hora': [5],") && HAS('js/data/lecciones-ej.js', "'m18-estreno': [6],"));

/* ---------- 4. Creatividad c63-c73 ---------- */
var cre = fs.readFileSync(DIR + '/js/data/creatividad.js', 'utf8');
var cIds = (cre.match(/\{ id:'c\d+',/g) || []);
check('T65-18', '73 ejercicios de creatividad (c01-c73, sin duplicados)', cIds.length === 73 && (new Set(cIds.map(function (s) { return s.slice(6, 9); }))).size === 73);
check('T65-19', 'c63 réplica tardía, c65 radar, c66 cumplido imposible (Vida diaria y nuevas fuentes)', HAS('js/data/creatividad.js', "id:'c63'") && HAS('js/data/creatividad.js', "id:'c65'") && HAS('js/data/creatividad.js', "id:'c66'") && HAS('js/data/creatividad.js', "cat:'Vida diaria'"));
check('T65-20', 'c67 ping-pong a dos, c68 titular como remate, c69 informativo absurdo', HAS('js/data/creatividad.js', "id:'c67'") && HAS('js/data/creatividad.js', "cat:'A dos'") && HAS('js/data/creatividad.js', "id:'c68'") && HAS('js/data/creatividad.js', "id:'c69'"));
check('T65-21', 'c71 contraposición, c72 silencio como herramienta, c73 epitafio cómico', HAS('js/data/creatividad.js', "id:'c71'") && HAS('js/data/creatividad.js', "id:'c72'") && HAS('js/data/creatividad.js', "id:'c73'"));

/* ---------- 5. Bibliografía: 3 nuevos grupos + Fase V ---------- */
check('T65-22', 'biblio: grupo deviensMarrant con enlace y inspire list', HAS('js/data/biblio.js', 'deviensMarrant:') && HAS('js/data/biblio.js', 'https://deviens-marrant.fr/blog/exercices-developper-humour/'));
check('T65-23', 'biblio: grupo lallamaSchool con los 6 cursos y sus temarios', HAS('js/data/biblio.js', 'lallamaSchool:') && HAS('js/data/biblio.js', 'curso-formulas-del-chiste') && HAS('js/data/biblio.js', 'tu-primer-show-stand-up') && (fs.readFileSync(DIR + '/js/data/biblio.js', 'utf8').match(/\{ t: '[^']+', url: 'https:\/\/lallamaschool/g) || []).length === 6);
check('T65-24', 'biblio: grupo fundacionSgae con el PDF y las 5 etapas', HAS('js/data/biblio.js', 'fundacionSgae:') && HAS('js/data/biblio.js', 'Escritura_de_Monologos_Pepe_Macias.pdf') && (fs.readFileSync(DIR + '/js/data/biblio.js', 'utf8').match(/\n        '1\. El principio/g) || []).length === 1);
check('T65-25', 'course.js: Fase IV cerrada en m20 y nueva Fase V (contexto y horizonte)', HAS('js/course.js', "desde: 14, hasta: 20 }") && HAS('js/course.js', "Fase V · Contexto y horizonte"));
check('T65-26', 'renderBibliografía pinta los tres nuevos grupos', HAS('js/course.js', 'b.deviensMarrant.intro') && HAS('js/course.js', 'b.lallamaSchool.cursos') && HAS('js/course.js', 'b.fundacionSgae.programa'));

/* ---------- 6. Glosario ---------- */
var glos = fs.readFileSync(DIR + '/js/glosario.js', 'utf8');
check('T65-27', 'glosario: 58 términos con los 16 nuevos (Misdirection, Tesis, Autoficción…)', (glos.match(/\{ cat: '/g) || []).length === 58 && HAS('js/glosario.js', "t: 'Misdirection'") && HAS('js/glosario.js', "t: 'Tesis'") && HAS('js/glosario.js', "t: 'Autoficci\u00f3n'") && HAS('js/glosario.js', "t: 'Running gag'"));
check('T65-28', 'glosario: David Nihill (era Ross Nihill) y mecanismo pasa de 24 a 31', HAS('js/glosario.js', 'David Nihill (Do You Talk Funny)') && NOT('js/glosario.js', 'Ross Nihill') && HAS('js/glosario.js', 'La lista de 31 del módulo 03'));

/* ---------- 7. Contadores + archivo único ---------- */
check('T65-29', 'rutas: recorrido completo veraz (16 semanas, 22 módulos); onboarding: 22 módulos, 102+73 ejercicios', HAS('js/rutas.js', "duracion: '16 semanas · 3–5 h/semana'") && HAS('js/rutas.js', 'El recorrido del curso en 16 semanas, de la materia prima a la historia del stand-up, con hito semanal.') && HAS('js/app.js', '22 módulos, 8 sesiones guiadas, 102 ejercicios de curso, 73 del laboratorio de creatividad'));
check('T65-30', 'sintaxis válida en js/ (incluidos los 7 ficheros tocados)', (function () {
  var archivos = ['js/data/mechanisms.js', 'js/data/modulos-a.js', 'js/data/modulos-b.js', 'js/data/modulos-e.js', 'js/data/modulos-f.js', 'js/data/modulos-g.js', 'js/data/creatividad.js', 'js/data/biblio.js', 'js/data/lecciones-ej.js', 'js/glosario.js', 'js/course.js', 'js/app.js', 'js/rutas.js'];
  var bien = true;
  archivos.forEach(function (f) {
    try { new Function(fs.readFileSync(DIR + '/' + f, 'utf8')); } catch (e) { bien = false; console.log('      sintaxis rota en ' + f + ': ' + e.message); }
  });
  return bien;
})());
check('T65-31', 'archivo único regenerado (m22, mech 31, c73, Fase V, 58 términos)', solo.indexOf("id: 'm22'") !== -1 && solo.indexOf("mech(31, 'El «qué será lo próximo»'") !== -1 && solo.indexOf("id:'c73'") !== -1 && solo.indexOf('Fase V · Contexto y horizonte') !== -1);
check('T65-32', 'README actualizado (22 módulos, 5 fases, 31 mecanismos, 73 ejercicios)', HAS('../standup-workshop/README.md', 'curso de 22 módulos organizados en 5 fases') && HAS('../standup-workshop/README.md', '31 mecanismos del humor') && HAS('../standup-workshop/README.md', '73 ejercicios originales en 27 categorías'));

/* ---------- 8. Revisión del Turno 65 (correcciones post-entrega) ---------- */
check('T65-33', 'EJ_SECCION completo: los 7 ejercicios de m21/m22 apuntan a su lección', HAS('js/data/lecciones-ej.js', "'m21-tesis': [0, 1],") && HAS('js/data/lecciones-ej.js', "'m21-costumbre': [2],") && HAS('js/data/lecciones-ej.js', "'m22-sinpalabras': [0],") && HAS('js/data/lecciones-ej.js', "'m22-dialogo': [1],") && HAS('js/data/lecciones-ej.js', "'m22-comprometida': [2],") && HAS('js/data/lecciones-ej.js', "'m22-sinsentido': [3],") && HAS('js/data/lecciones-ej.js', "'m22-limites': [4],"));
check('T65-34', 'badge de fase derivado de FASES (m21/m22 en Fase V) y m14-incidentes sin prefijo de letra falso', HAS('js/course.js', "f.nombre.split('·')[0].replace('Fase', '').trim()") && NOT('js/data/modulos-e.js', "titulo: 'E · Mi protocolo de incidentes'"));
check('T65-35', 'transparencia al día: 31 mecanismos en cómo está construido y fuentes nuevas citadas', HAS('js/data/biblio.js', 'presentar 31 "mecanismos del humor"') && HAS('js/data/biblio.js', 'Deviens-marrant, La Llama School y Fundación SGAE'));

check('T65-36', 'ruta desde cero ampliada a 16 semanas (m19, m20, m21, m22 con hito semanal)', HAS('js/rutas.js', "ref: 'm19', titulo: 'Semana 13") && HAS('js/rutas.js', "ref: 'm20', titulo: 'Semana 14") && HAS('js/rutas.js', "ref: 'm21', titulo: 'Semana 15") && HAS('js/rutas.js', "ref: 'm22', titulo: 'Semana 16") && (fs.readFileSync(DIR + '/js/rutas.js', 'utf8').match(/ref: 'm\d+'/g) || []).length >= 30);
check('T65-37', 'hilos: hilo verde 4/4 (m21) y hilo dorado (m22); catálogo con 31 mecanismos; sin ids rotos', HAS('js/rutas.js', "Hilo verde 4/4 · Tema, tesis y punto de vista") && HAS('js/rutas.js', "Hilo dorado 1/1 · Raíces del stand-up") && HAS('js/rutas.js', 'Catálogo completo (31 mecanismos)') && NOT('js/rutas.js', '26 mecanismos') && NOT('js/rutas.js', 'm12-distancias'));
check('T65-38', 'biblioteca Standup France al completo: los 114 artículos de la categoría Exercices pratiques (páginas 1-6) con ficha, URL real y destino documentado', (function () { var m = fs.readFileSync(DIR + '/js/data/biblio.js', 'utf8').match(/https:\/\/standupfrance\.fr\/20\d\d\//g) || []; return m.length === 114; })() && HAS('js/data/biblio.js', 'exercice-de-creativite-lepitaphe') && HAS('js/data/biblio.js', 'exercice-qui-netes-vous-pas') && HAS('js/data/biblio.js', 'exercice-decriture-le-detournement-de-news') && HAS('js/data/biblio.js', 'ecrire-tous-les-jours-avec-la-methode-des-croix-de-jerry-seinfeld') && HAS('js/data/biblio.js', 'exercice-de-creativite-les-strategies-obliques') && HAS('js/data/biblio.js', 'exercice-de-creativite-donner-des-surnoms') && HAS('js/data/biblio.js', 'los 114 artículos de la categoría «Exercices pratiques» (páginas 1 a 6) tienen aquí su ficha individual'));

console.log('---');
console.log('VERIFY-T65: ' + (total - fails) + '/' + total + ' OK');
process.exit(fails ? 1 : 0);
