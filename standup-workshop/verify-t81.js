/* ============================================================
   Verificación Turno 81 (ampliación del guía: campos, biblio,
   resultados y términos del glosario)
   Uso:  node verify-t81.js
   ============================================================ */
var pasos = 0, fallos = 0;
function comprobar(nombre, ok) {
  pasos++;
  if (ok) console.log('OK   ' + nombre);
  else { fallos++; console.log('FALLO ' + nombre); }
}

var fs = require('fs');
var vm = require('vm');
var path = require('path');

var data = fs.readFileSync(path.join(__dirname, 'herramientas', 'guia-data.js'), 'utf8');
var sandbox = { window: {} };
vm.createContext(sandbox);
vm.runInContext(data, sandbox);
var U = sandbox.window.GUIA.unidades;

function cuenta(re) {
  return U.filter(function (u) { return re.test(u.k); }).length;
}

comprobar('guia-data.js regenerado: >= 3.800 unidades', U.length >= 3800);
comprobar('etiquetas de campos extraídas (493)', cuenta(/^m\d+\.ejercicios\.\d+\.fields\.\d+\.label$/) + cuenta(/^c\d+\.fields\.\d+\.label$/) + cuenta(/^s\d+\.ejercicios\.\d+\.fields\.\d+\.label$/) === 493);
comprobar('placeholders con texto extraídos (176)', cuenta(/\.fields\.\d+\.ph$/) === 176);
comprobar('cabeceras de ejemplo extraídas (119)', cuenta(/\.ejemplo\.\d+\.label$/) === 119);
comprobar('frases de resultado de los 22 módulos (22)', cuenta(/^m\d+\.resultado$/) === 22);
comprobar('términos del glosario extraídos (58)', cuenta(/^glos\.\d+\.t$/) === 58);
comprobar('títulos de fuentes biblio (117)', cuenta(/^biblio\.\w+\.fuentes\.\d+\.titulo$/) === 117);
comprobar('cursos Llama: títulos + lecciones (54)', cuenta(/^biblio\.\w+\.cursos\.\d+\.t$/) === 6 && cuenta(/^biblio\.\w+\.cursos\.\d+\.lecciones\.\d+$/) === 48);
comprobar('libros: títulos + etiquetas de enlace (24)', cuenta(/^biblio\.libros\.\d+\.titulo$/) === 12 && cuenta(/^biblio\.libros\.\d+\.etiquetaEnlace$/) === 12);
comprobar('sin valores técnicos nuevos (fields.N.key / tall siguen fuera)', cuenta(/\.fields\.\d+\.(key|tall)$/) === 0);
comprobar('URLs y autores de libros siguen fuera', cuenta(/\.enlace$/) === 0 && cuenta(/\.autor$/) === 0);
comprobar('todas las unidades llevan contexto', U.every(function (u) { return typeof u.ctx === 'string' && u.ctx.length > 20; }));

var conProp = U.filter(function (u) { return u.prop; });
comprobar('propuestas FR fusionadas: >= 300', conProp.length >= 300);
comprobar('propuestas FR para los 22 resultados', U.filter(function (u) { return /^m\d+\.resultado$/.test(u.k); }).every(function (u) { return u.prop; }));
comprobar('propuestas FR para los 58 términos', U.filter(function (u) { return /^glos\.\d+\.t$/.test(u.k); }).every(function (u) { return u.prop; }));
comprobar('propuesta FR distinta del ES (salvo términos consagrados del glosario)', conProp.every(function (u) { return u.prop !== u.es || /^glos\.\d+\.t$/.test(u.k); }));

var gp = fs.readFileSync(path.join(__dirname, 'herramientas', 'guia-personal.html'), 'utf8');
var rg = fs.readFileSync(path.join(__dirname, 'herramientas', 'revisor-guia.html'), 'utf8');
comprobar('guia-personal.html regenerado con las nuevas unidades', gp.indexOf('guia-data') === -1 || gp.length > 2000000);
comprobar('guia-personal.html contiene unidades de resultado (m01.resultado)', gp.indexOf('m01.resultado') >= 0);
comprobar('guia-personal.html contiene términos del glosario (glos.0.t)', gp.indexOf('glos.0.t') >= 0);
comprobar('guia-personal.html contiene campos de formularios (fields)', gp.indexOf('.fields.0.label') >= 0);
comprobar('revisor-guia.html regenerado', rg.indexOf('m01.resultado') >= 0);

var solo = fs.readFileSync(path.join(__dirname, 'taller-standup-unsoloarchivo.html'), 'utf8');
comprobar('archivo único regenerado (contiene textoTip/GUIA_FR)', solo.indexOf('textoTip') >= 0 && solo.indexOf('GUIA_FR') >= 0);

console.log('---');
console.log('T81: ' + (pasos - fallos) + ' OK, ' + fallos + ' FALLOS');
process.exit(fallos ? 1 : 0);
