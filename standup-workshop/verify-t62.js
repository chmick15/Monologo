/* verify-t62.js — Turno 62: la burbuja flotante es el ÚNICO mecanismo para
   añadir un comentario. El campo "Nuevo comentario" del panel de abajo
   (buddy-com-nueva / #buddy-com-txt / data-buddy-com-add) desaparece, igual
   que la fila de ancla; la burbuja vive siempre justo al lado del pasaje
   seleccionado (debajo, encima si no cabe) y nunca se ancla al fondo.
   Ejecutar: node verify-t62.js */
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

/* ---------- 1. El panel de abajo ya no añade comentarios ---------- */
check('T62-01', 'sin campo Nuevo comentario en el panel de abajo (buddy-com-nueva retirado)', NOT('js/buddy.js', 'buddy-com-nueva') && NOT('js/buddy.js', 'id="buddy-com-txt"') && NOT('js/buddy.js', 'data-buddy-com-add'));
check('T62-02', 'sin fila de ancla en el panel (el resaltado amarillo basta)', NOT('js/buddy.js', 'buddy-com-ancla') && NOT('js/buddy.js', 'data-buddy-ancla-x'));
check('T62-03', 'el CSS del campo retirado no queda huerfano', NOT('styles.css', '.buddy-com-nueva') && NOT('styles.css', '.buddy-com-ancla'));

/* ---------- 2. La burbuja es el unico mecanismo ---------- */
check('T62-04', 'anadirComentario lee directamente la burbuja (#buddy-pop-txt)', HAS('js/buddy.js', "var inp = view.querySelector('#buddy-pop-txt');") && NOT('js/buddy.js', 'panelIn.value = popIn.value;'));
check('T62-05', 'el boton de la burbuja ancla el pasaje y guarda el comentario', HAS('js/buddy.js', 'B._ancla = elegido;') && HAS('js/buddy.js', 'anadirComentario();'));
check('T62-06', 'las sugerencias rellenan la burbuja (y avisan si no hay seleccion)', HAS('js/buddy.js', "var inp = view.querySelector('#buddy-pop-txt');\n        var popS = view.querySelector('#buddy-sel-pop');") && HAS('js/buddy.js', "if (!inp || !popS || popS.hidden) { U.toast('Selecciona primero un pasaje de tu copia.', 'err'); return; }"));

/* ---------- 3. La burbuja vive junto al pasaje, nunca en el fondo ---------- */
check('T62-07', 'posicion: debajo del pasaje, encima si no cabe, sin repli hacia el panel bajo', HAS('js/buddy.js', 'var top = r.bottom + 4;') && HAS('js/buddy.js', 'if (top + ph > alto) top = Math.max(8, r.top - ph - 4);') && NOT('js/buddy.js', "view.querySelector('.buddy-panel-abajo')"));
check('T62-08', 'la lista de comentarios y las sugerencias siguen en el panel de abajo', HAS('js/buddy.js', 'buddy-panel-com buddy-panel-abajo') && HAS('js/buddy.js', 'data-buddy-suger=') && HAS('js/buddy.js', 'data-buddy-com-del='));

/* ---------- 4. Sintaxis + archivo unico ---------- */
check('T62-09', 'sintaxis valida en js/', (function () {
  var archivos = fs.readdirSync(DIR + '/js').filter(function (f) { return f.slice(-3) === '.js'; });
  var bien = true;
  archivos.forEach(function (f) {
    try { new Function(fs.readFileSync(DIR + '/js/' + f, 'utf8')); } catch (e) { bien = false; console.log('      sintaxis rota en js/' + f + ': ' + e.message); }
  });
  return bien;
})());
check('T62-10', 'archivo unico regenerado con el turno 62', solo.indexOf('buddy-sel-pop') !== -1 && solo.indexOf('buddy-com-nueva') === -1 && solo.indexOf('id="buddy-pop-txt"') !== -1 && solo.indexOf("var inp = view.querySelector('#buddy-pop-txt');") !== -1);

console.log('---');
console.log('VERIFY-T62: ' + (total - fails) + '/' + total + ' OK');
process.exit(fails ? 1 : 0);
