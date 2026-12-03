/* Turno 52 (parte 1): memoria de Comedy Buddy — journal complet de los
   paquetes enviados y recibidos (clic para ver el detalle), brouillon auto
   del paquete (seleccion, mensaje, observaciones, ancla) y boton
   "Continuar donde lo dejaste". */
var fs = require('fs');
function HAS(f, needle) { return fs.readFileSync(f, 'utf8').indexOf(needle) !== -1; }
function NOT(f, needle) { return fs.readFileSync(f, 'utf8').indexOf(needle) === -1; }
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
check('T52-03', 'journal: entrada enviada al generar el paquete de vuelta', HAS('js/buddy.js', "window.STORE.buddyJournalAdd({ dir: 'enviado'") && HAS('js/buddy.js', 'cifrado: !!frase, correspondiente: String(correspondiente'));
check('T52-04', 'journal: entrada recibida al importar una devolucion', HAS('js/buddy.js', "window.STORE.buddyJournalAdd({ dir: 'recibido'"));
check('T52-05', 'el journal nunca se pierde (tope 100 entradas, unshift)', HAS('js/store.js', 'store.data.buddyJournal.unshift(entrada)') && HAS('js/store.js', 'store.data.buddyJournal.length > 100'));
check('T52-06', 'brouillon auto del paquete: casillas y campos persistidos', HAS('js/buddy.js', 'function guardarBorradorPack()') && HAS('js/buddy.js', 'b.packSel = B._packSel') && HAS('js/buddy.js', "inp.addEventListener('input', function () { B[par[1]] = inp.value; guardarBorradorPack(); })"));
check('T52-07', 'brouillon auto del taller: mensaje, observaciones, frase y ancla', HAS('js/buddy.js', 'function guardarBorradorTaller()') && HAS('js/buddy.js', "b.tallerKey = entryKey(B._sel.tipo, B._sel.id)") && HAS('js/buddy.js', 'b.ancla = B._ancla') && HAS('js/buddy.js', "if (inp) inp.addEventListener('input', guardarBorradorTaller)"));
check('T52-08', 'borrador restaurado: pack en la lista y taller al reabrir', HAS('js/buddy.js', 'if (borr && !B._borrCargado)') && HAS('js/buddy.js', "borrT.tallerKey === entryKey(tipo, it.id)") && HAS('js/buddy.js', 'if (borrT.ancla) B._ancla = borrT.ancla'));
check('T52-09', 'borrador limpiado al generar el paquete', HAS('js/buddy.js', 'window.STORE.setBuddyBorrador(null);') && HAS('js/buddy.js', 'B._borrCargado = false;'));
check('T52-10', 'ultimo taller recordado al abrir (setBuddyLast)', HAS('js/buddy.js', "window.STORE.setBuddyLast({ tipo: parts[0], id: parts[1], fecha: U.nowISO() })"));
check('T52-11', 'boton Continuar donde lo dejaste en la lista', HAS('js/buddy.js', 'data-buddy-continuar') && HAS('js/buddy.js', "Continuar donde lo dejaste: '") && HAS('js/buddy.js', 'buddy-continuar'));
check('T52-12', 'journal de paquetes sigue registrandose en STORE (su seccion de visualizacion se retiro en T57)', HAS('js/buddy.js', "window.STORE.buddyJournalAdd({ dir: 'enviado'") && HAS('js/buddy.js', "window.STORE.buddyJournalAdd({ dir: 'recibido'") && NOT('js/buddy.js', 'Historial de paquetes'));
check('T52-13', 'CSS del turno 52 (reprise bien place, reglas del journal retiradas en T57)', HAS('styles.css', '.buddy-continuar') && NOT('styles.css', '.buddy-jrn-item'));
check('T52-14', 'archivo unico regenerado con la parte 1', solo.indexOf('buddyJournalAdd') !== -1 && solo.indexOf('Continuar donde lo dejaste') !== -1 && solo.indexOf('buddy-sel-pop') !== -1);
check('T52-15', 'carnet persistente de corresponsales en STORE', HAS('js/store.js', 'buddyContactos: {}') && HAS('js/store.js', 'buddyContactSave: function (nombre, info)') && HAS('js/store.js', 'buddyContactList: function ()'));
check('T52-16', 'corresponsal capturado al importar (campo buddy-corresp)', HAS('js/buddy.js', '#buddy-corresp') && HAS('js/buddy.js', 'Nombre de la persona (corresponsal, opcional)') && HAS('js/buddy.js', 'if (corrIn) B._correspondiente = corrIn.value;'));
check('T52-17', 'corresponsal en el paquete: campo en la barra y en el taller', HAS('js/buddy.js', '#buddy-pack-para') && HAS('js/buddy.js', '#buddy-dev-para') && HAS('js/buddy.js', 'Para (corresponsal, opcional)'));
check('T52-18', 'journal y carnut alimentados con el corresponsal', HAS('js/buddy.js', "correspondiente: String(correspondiente || '').trim()") && HAS('js/buddy.js', "correspondiente: String(B._correspondiente || '').trim()") && HAS('js/buddy.js', 'if (corr) window.STORE.buddyContactSave(corr);'));
check('T52-19', 'carnet de corresponsales persiste en STORE (su seccion se retiro en T57)', HAS('js/store.js', 'buddyContactSave: function (nombre, info)') && NOT('js/buddy.js', 'Corresponsales</h3>') && NOT('js/buddy.js', 'data-buddy-contacto='));
check('T52-20', 'campo corresponsal al importar se conserva (filtro de historial retirado en T57)', HAS('js/buddy.js', '#buddy-corresp') && NOT('js/buddy.js', 'B._jrnFiltro') && NOT('js/buddy.js', 'data-buddy-jrn-todos'));
check('T52-21', 'filtros por estado y tipo con contadores', HAS('js/buddy.js', 'data-buddy-festado=') && HAS('js/buddy.js', 'data-buddy-ftipo=') && HAS('js/buddy.js', 'estadoCounts') && HAS('js/buddy.js', "['modificada', '"));
check('T52-22', 'busqueda por titulo (normalizada)', HAS('js/buddy.js', '#buddy-buscar') && HAS('js/buddy.js', 'norm(tituloDe(tipo, it)).indexOf(q) === -1'));
check('T52-23', 'los filtros se aplican a las tarjetas', HAS('js/buddy.js', "if (B._filtro.tipo && tipo !== B._filtro.tipo) return false;") && HAS('js/buddy.js', "e && e.enviado ? 'enviada' : (st && st.mod ? 'modificada' : 'original')"));
check('T52-24', 'CSS de filtros (reglas de corresponsales retiradas en T57)', HAS('styles.css', '.buddy-filtros') && HAS('styles.css', '.buddy-filtros .btn.activa') && HAS('styles.css', '.buddy-filtro-activo') && NOT('styles.css', '.buddy-contacto'));
check('T52-25', 'archivo unico regenerado con la parte 2', solo.indexOf('buddyContactSave') !== -1 && solo.indexOf('data-buddy-festado') !== -1 && solo.indexOf('buddy-buscar') !== -1 && solo.indexOf('buddy-corresp') !== -1);
check('T52-26', 'resumen de cambio por elemento y global (Nanard resume)', HAS('js/buddy.js', 'function contarTrozos(orig, copia)') && HAS('js/buddy.js', 'function resumenDe(el)') && HAS('js/buddy.js', '<strong>Nanard resume:</strong> ') && HAS('js/buddy.js', 'palabra(s) a\\u00f1adida(s), '));
check('T52-27', 'resumen mini bajo cada elemento recibido', HAS('js/buddy.js', 'buddy-resumen-mini') && HAS('js/buddy.js', "' comentario(s) a tratar</p>'"));
check('T52-28', 'sugerencias de feedback contextuales por tipo', HAS('js/buddy.js', 'var SUGER = {') && HAS('js/buddy.js', 'var SUGER_MSJ = {') && HAS('js/buddy.js', "'El remate llega tarde: recorta la mitad del setup'") && HAS('js/buddy.js', 'data-buddy-suger=') && HAS('js/buddy.js', 'data-buddy-suger-msj='));
check('T52-29', 'sugerencias rellenan el comentario y el mensaje', HAS('js/buddy.js', "inp.value = inp.value ? inp.value + ' ' + b.getAttribute('data-buddy-suger') : b.getAttribute('data-buddy-suger');") && HAS('js/buddy.js', "inp.value + ' ' + b.getAttribute('data-buddy-suger-msj')"));
check('T52-30', 'export de la zona Buddy completa (nuevo formato nanard-buddy-zona)', HAS('js/store.js', "exportEnv('nanard-buddy-zona'") && HAS('js/store.js', 'function exportBuddyZone(frase)') && HAS('js/buddy.js', 'data-buddy-zona-exp') && HAS('js/buddy.js', "'zona-buddy-'"));
check('T52-31', 'import de la zona Buddy con fusion sin duplicar', HAS('js/store.js', 'function importBuddyZone(texto, frase)') && HAS('js/store.js', 'Object.assign({}, store.data.buddy || {}, z.buddy || {})') && HAS('js/buddy.js', "peek.formato === 'nanard-buddy-zona'") && HAS('js/buddy.js', 'Zona Buddy restaurada:'));
check('T52-32', 'CSS del resumen y las sugerencias', HAS('styles.css', '.buddy-resumen') && HAS('styles.css', '.buddy-resumen-mini') && HAS('styles.css', '.buddy-suger') && HAS('styles.css', '.buddy-zona-actions'));
check('T52-33', 'archivo unico regenerado con la parte 3', solo.indexOf('nanard-buddy-zona') !== -1 && solo.indexOf('Nanard resume') !== -1 && solo.indexOf('data-buddy-suger') !== -1 && solo.indexOf('Exportar mi zona Buddy') !== -1);

console.log('---');
console.log('VERIFY-T52: ' + (total - fails) + '/' + total + ' OK');
process.exit(fails ? 1 : 0);
