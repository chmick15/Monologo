/* Turno 50: comentarios anclados por seleccion en el taller de Comedy Buddy,
   paquete de vuelta .nrd (copia + comentarios anclados + mensaje + original),
   vista "Cambios recibidos" detectada al importar y decision por elemento
   (Aceptar cambios / Descartar / Aceptar todo) que actualiza sin duplicar. */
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

check('T50-01', 'STORE.peekNRD lee el envoltorio sin validar contenido', HAS('js/store.js', 'function peekNRD(texto, frase)') && HAS('js/store.js', 'peekNRD: function (texto, frase)'));
check('T50-02', 'formato nanard-devolucion con exportDevolucion', HAS('js/store.js', "formato: 'nanard-devolucion'") && HAS('js/store.js', 'exportDevolucion: function (paquete, frase)'));
check('T50-03', 'paquete recibido persistido en la zona buddy (buddyRecibido)', HAS('js/store.js', 'buddyRecibido: null') && HAS('js/store.js', 'setBuddyRecibido') && HAS('js/store.js', 'getBuddyRecibido') && HAS('js/store.js', 'clearBuddyRecibido'));
check('T50-04', 'Buddy detecta el paquete de vuelta al importar', HAS('js/buddy.js', "peek.formato === 'nanard-devolucion'") && HAS('js/buddy.js', 'window.STORE.setBuddyRecibido({ paquete: p, recibido: U.nowISO(), resueltas: {} })'));
check('T50-05', 'anclar comentario: boton Comentar seleccion con selectionStart/End', HAS('js/buddy.js', 'data-buddy-com-sel') && HAS('js/buddy.js', 'ta.selectionStart') && HAS('js/buddy.js', 'ta.selectionEnd'));
check('T50-06', 'comentario anclado guarda campo, desde, hasta y cita', HAS('js/buddy.js', 'com.campo = B._ancla.campo;') && HAS('js/buddy.js', 'com.desde = B._ancla.desde;') && HAS('js/buddy.js', 'com.hasta = B._ancla.hasta;') && HAS('js/buddy.js', 'com.cita = B._ancla.cita;'));
check('T50-07', 'los comentarios anclados citan el passage (buddy-com-cita)', HAS('js/buddy.js', 'buddy-com-cita'));
check('T50-08', 'vista de anclas: preview con marcas resaltadas y salto al comentario', HAS('js/buddy.js', 'buddy-preview') && HAS('js/buddy.js', '<mark class="buddy-anchor" data-buddy-ir=') && HAS('js/buddy.js', 'data-buddy-preview='));
check('T50-09', 'paquete de vuelta: mensaje + observaciones + por elemento copia, original y comentarios', HAS('js/buddy.js', '#buddy-dev-msg') && HAS('js/buddy.js', '#buddy-dev-obs') && HAS('js/buddy.js', 'original: {}, copia: campos2, comentarios: (e2 && e2.comentarios) || []'));
check('T50-10', 'generar el paquete marca entry.enviado (chip T49)', HAS('js/buddy.js', 'e2.enviado = U.nowISO();'));
check('T50-11', 'vista Cambios recibidos con diff, aceptar, descartar y aceptar todo', HAS('js/buddy.js', 'renderRecibidos') && HAS('js/buddy.js', 'Cambios recibidos') && HAS('js/buddy.js', "data-buddy-rec-ok") && HAS('js/buddy.js', "data-buddy-rec-no") && HAS('js/buddy.js', "data-buddy-rec-todo"));
check('T50-12', 'aceptar reutiliza enviarACuaderno: update in place, nunca duplicado', (HAS('js/buddy.js', 'enviarACuaderno(el.tipo, { id: el.refId, titulo: el.titulo, premisa: el.titulo }, el.copia || {})')));
check('T50-13', 'banner de cambios recibidos en la portada de Buddy', HAS('js/buddy.js', 'data-buddy-rec-abrir') && HAS('js/buddy.js', 'recibidoPendientes'));
check('T50-14', 'CSS del turno 50', HAS('styles.css', '.buddy-com-cita') && HAS('styles.css', '.buddy-preview') && HAS('styles.css', '.buddy-rec-item') && HAS('styles.css', '.buddy-rec-msg'));
check('T50-15', 'archivo unico regenerado con el Turno 50', solo.indexOf('nanard-devolucion') !== -1 && solo.indexOf('Comentar selecci\\u00f3n') !== -1 && solo.indexOf('renderRecibidos') !== -1);

console.log('---');
console.log('VERIFY-T50: ' + (total - fails) + '/' + total + ' OK');
process.exit(fails ? 1 : 0);
