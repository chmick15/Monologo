/* verify-t84.js — Turno 84: listas previsibles (P3): orden + archivados.
   1) Un helper común dibuja el selector «Ordenar» (Recientes / Título A-Z /
      Estado) y ordena cada lista: recientes = orden actual, titulo =
      localeCompare es, estado = recorrido ESTADOS con Archivado al final.
   2) Los elementos «Archivado» se ocultan por defecto en las cuatro listas
      (ideas, chistes, bits, textos): una bascule «Ver archivados (N)» con
      contador los trae de vuelta; el filtro Estado = Archivado los muestra
      explícitamente. El contador de la lista cuenta solo lo visible.
   3) Sesión solamente: sin localStorage, el defecto vuelve en cada visita.
   4) CSS: .nb-orden alineado con .nb-buscar y .nb-estado.
   5) El archivo único generado contiene todo lo anterior.
   Ejecutar: node verify-t84.js */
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
var nb = leer('js/notebook.js');
var css = leer('styles.css');
var solo = leer('taller-standup-unsoloarchivo.html');

function veces(paja, aguja) {
  var n = 0, i = paja.indexOf(aguja);
  while (i !== -1) { n++; i = paja.indexOf(aguja, i + aguja.length); }
  return n;
}

/* ---------- 1. Helpers comunes ---------- */
check('T84-01 helper ordenSelectHTML definido una vez', veces(nb, 'function ordenSelectHTML(id, modo)') === 1);
check('T84-02 tres órdenes propuestos: Recientes, Título A-Z, Estado', nb.indexOf("['recientes', 'Recientes'], ['titulo', 'T\u00edtulo A-Z'], ['estado', 'Estado']") !== -1);
check('T84-03 helper ordenarLista definido una vez', veces(nb, 'function ordenarLista(arr, modo, titDe)') === 1);
check('T84-04 orden por título con localeCompare es (insensible a acentos)', nb.indexOf("localeCompare(String(titDe(b) || ''), 'es', { sensitivity: 'base' })") !== -1);
check('T84-05 orden por estado usa el recorrido ESTADOS con índice de reserva', nb.indexOf('var ia = ESTADOS.indexOf(a.estado); if (ia === -1) ia = ESTADOS.length;') !== -1);
check('T84-06 helper tapaArchivados definido una vez', veces(nb, 'function tapaArchivados(arr, ver, filtroEstado)') === 1);
check('T84-07 el filtro Estado = Archivado muestra los archivados explícitamente', nb.indexOf("return ver || filtroEstado === 'Archivado' || x.estado !== 'Archivado';") !== -1);
check('T84-08 helper txtBtnArchivados con contador y estado', veces(nb, "return ver ? 'Ocultar archivados' : 'Ver archivados (' + n + ')';") === 1);

/* ---------- 2. Las cuatro listas: selector + bascule + filtrado ---------- */
[['idea', 'Idea', 'it'], ['ch', 'Ch', 'c'], ['bit', 'Bt', 'b'], ['tx', 'Tx', 't']].forEach(function (par) {
  var id = par[0], v = par[1], arg = par[2];
  check('T84-09 select #orden en la vista ' + id, nb.indexOf("ordenSelectHTML('" + id + "-orden', filtroOrden" + v + ")") !== -1);
  check('T84-10 botón #arch-btn presente en la vista ' + id, nb.indexOf('id="' + id + '-arch-btn"') !== -1);
  check('T84-11 estado de sesión (filtroOrden/verArch) en la vista ' + id, nb.indexOf("var filtroOrden" + v + " = 'recientes';") !== -1 && nb.indexOf('var verArch' + v + ' = false;') !== -1);
  check('T84-12 lista ordenada y archivados tapados en la vista ' + id, nb.indexOf('ordenarLista(tapaArchivados(todas' + v + ', verArch' + v + ', filtroEstado' + v + '), filtroOrden' + v) !== -1);
  check('T84-13 contador de archivados calculado en la vista ' + id, nb.indexOf("var arch" + v + " = todas" + v + ".filter(function (" + arg + ") { return " + arg + ".estado === 'Archivado'; }).length;") !== -1);
  check('T84-14 botón actualizado en cada refresh de la vista ' + id, nb.indexOf("view.querySelector('#" + id + "-arch-btn').textContent = txtBtnArchivados(verArch" + v + ", arch" + v + ");") !== -1);
  check('T84-15 listeners orden y bascule en la vista ' + id, nb.indexOf("view.querySelector('#" + id + "-orden').addEventListener('change'") !== -1 && nb.indexOf("view.querySelector('#" + id + "-arch-btn').addEventListener('click'") !== -1);
});

/* ---------- 3. Sesión solamente ---------- */
check('T84-16 sin persistencia del orden (no localStorage)', nb.indexOf("localStorage.getItem('orden") === -1);

/* ---------- 4. CSS ---------- */
check('T84-17 CSS .nb-orden alineado con nb-buscar y nb-estado', css.indexOf('.nb-toolbar .nb-orden') !== -1);

/* ---------- 5. Archivo único regenerado ---------- */
check('T84-18 solo: selector Ordenar presente (4 vistas)', veces(solo, 'ordenSelectHTML(') >= 4);
check('T84-19 solo: bascule archivados presente (4 vistas)', veces(solo, '-arch-btn"') >= 4);
check('T84-20 solo: helpers de orden presentes', solo.indexOf('function ordenarLista(arr, modo, titDe)') !== -1 && solo.indexOf('function tapaArchivados(arr, ver, filtroEstado)') !== -1);

console.log('');
console.log('Turno 84: ' + okN + ' OK, ' + fallos + ' fallos');
if (fallos) process.exit(1);
