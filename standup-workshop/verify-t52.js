/* Turno 52 (parte 1): memoria de Comedy Buddy — journal complet de los
   paquetes enviados y recibidos (clic para ver el detalle), brouillon auto
   del paquete (seleccion, mensaje, observaciones, ancla) y boton
   "Continuar donde lo dejaste". */
var fs = require('fs');
function HAS(f, needle) { return fs.readFileSync(f, 'utf8').indexOf(needle) !== -1; }
var soloPath = 'taller-standup-unsoloarchivo.html';
var solo = fs.existsSync(soloPath) ? fs.readFileSync(soloPath, 'utf8') : '';

var fails = 0, total = 0;
function check(id, name, cond) {
  total++;
  if (cond) console.log('OK   ' + id + ' ' + name);
  else { fails++; console.log('FAIL ' + id + ' ' + name); }
}

check('T52-01', 'estado persistente nuevo: buddyJournal, buddyBorrador, buddyLast', HAS('js/store.js', 'buddyJournal: []') && HAS('js/store.js', 'buddyBorrador: null') && HAS('js/store.js', 'buddyLast: null'));
check('T52-02', 'API del journal y del borrador en STORE', HAS('js/store.js', 'buddyJournalAdd: function (entrada)') && HAS('js/store.js', 'buddyJournalList: function ()') && HAS('js/store.js', 'setBuddyBorrador: function (b)') && HAS('js/store.js', 'getBuddyBorrador: function ()') && HAS('js/store.js', 'setBuddyLast: function (l)') && HAS('js/store.js', 'getBuddyLast: function ()'));
check('T52-03', 'journal: entrada enviada al generar el paquete de vuelta', HAS('js/buddy.js', "window.STORE.buddyJournalAdd({ dir: 'enviado'") && HAS('js/buddy.js', 'cifrado: !!frase })'));
check('T52-04', 'journal: entrada recibida al importar una devolucion', HAS('js/buddy.js', "window.STORE.buddyJournalAdd({ dir: 'recibido'"));
check('T52-05', 'el journal nunca se pierde (tope 100 entradas, unshift)', HAS('js/store.js', 'store.data.buddyJournal.unshift(entrada)') && HAS('js/store.js', 'store.data.buddyJournal.length > 100'));
check('T52-06', 'brouillon auto del paquete: casillas y campos persistidos', HAS('js/buddy.js', 'function guardarBorradorPack()') && HAS('js/buddy.js', 'b.packSel = B._packSel') && HAS('js/buddy.js', "inp.addEventListener('input', function () { B[par[1]] = inp.value; guardarBorradorPack(); })"));
check('T52-07', 'brouillon auto del taller: mensaje, observaciones, frase y ancla', HAS('js/buddy.js', 'function guardarBorradorTaller()') && HAS('js/buddy.js', "b.tallerKey = entryKey(B._sel.tipo, B._sel.id)") && HAS('js/buddy.js', 'b.ancla = B._ancla') && HAS('js/buddy.js', "if (inp) inp.addEventListener('input', guardarBorradorTaller)"));
check('T52-08', 'borrador restaurado: pack en la lista y taller al reabrir', HAS('js/buddy.js', 'if (borr && !B._borrCargado)') && HAS('js/buddy.js', "borrT.tallerKey === entryKey(tipo, it.id)") && HAS('js/buddy.js', 'if (borrT.ancla) B._ancla = borrT.ancla'));
check('T52-09', 'borrador limpiado al generar el paquete', HAS('js/buddy.js', 'window.STORE.setBuddyBorrador(null);') && HAS('js/buddy.js', 'B._borrCargado = false;'));
check('T52-10', 'ultimo taller recordado al abrir (setBuddyLast)', HAS('js/buddy.js', "window.STORE.setBuddyLast({ tipo: parts[0], id: parts[1], fecha: U.nowISO() })"));
check('T52-11', 'boton Continuar donde lo dejaste en la lista', HAS('js/buddy.js', 'data-buddy-continuar') && HAS('js/buddy.js', "Continuar donde lo dejaste: '") && HAS('js/buddy.js', 'buddy-continuar'));
check('T52-12', 'seccion Historial de paquetes con entradas desplegables', HAS('js/buddy.js', 'Historial de paquetes') && HAS('js/buddy.js', 'data-buddy-jrn=') && HAS('js/buddy.js', 'buddy-jrn-det-') && HAS('js/buddy.js', "det.hidden = !det.hidden"));
check('T52-13', 'CSS del turno 52 (journal y reprise bien places)', HAS('styles.css', '.buddy-continuar') && HAS('styles.css', '.buddy-jrn-item') && HAS('styles.css', '.buddy-jrn-dir.out') && HAS('styles.css', '.buddy-jrn-dir.in') && HAS('styles.css', '.buddy-jrn-det'));
check('T52-14', 'archivo unico regenerado con la parte 1', solo.indexOf('buddyJournalAdd') !== -1 && solo.indexOf('Continuar donde lo dejaste') !== -1 && solo.indexOf('Historial de paquetes') !== -1 && solo.indexOf('buddy-jrn-item') !== -1);

console.log('---');
console.log('VERIFY-T52: ' + (total - fails) + '/' + total + ' OK');
process.exit(fails ? 1 : 0);
