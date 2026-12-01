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
check('T50-08', 'vista de anclas: preview con marcas resaltadas y salto al comentario', HAS('js/buddy.js', 'buddy-preview') && HAS('js/buddy.js', "'<mark class=\"buddy-anchor' + (r.hecho") && HAS('js/buddy.js', 'data-buddy-preview='));
check('T50-09', 'paquete de vuelta: mensaje + observaciones + por elemento copia, original y comentarios', HAS('js/buddy.js', '#buddy-dev-msg') && HAS('js/buddy.js', '#buddy-dev-obs') && HAS('js/buddy.js', 'original: {}, copia: campos2, comentarios: (e2 && e2.comentarios) || []'));
check('T50-10', 'generar el paquete marca entry.enviado (chip T49)', HAS('js/buddy.js', 'e.enviado = U.nowISO();') && HAS('js/buddy.js', 'generarDevolucion([el], msgIn ? msgIn.value'));
check('T50-11', 'vista Cambios recibidos con diff, aceptar, descartar y aceptar todo', HAS('js/buddy.js', 'renderRecibidos') && HAS('js/buddy.js', 'Cambios recibidos') && HAS('js/buddy.js', "data-buddy-rec-ok") && HAS('js/buddy.js', "data-buddy-rec-no") && HAS('js/buddy.js', "data-buddy-rec-todo"));
check('T50-12', 'aceptar reutiliza enviarACuaderno: update in place, nunca duplicado', HAS('js/buddy.js', "enviarACuaderno(el.tipo, { id: el.refId, titulo: el.titulo, premisa: el.titulo }, el.copia || {}, 'Propuesto por Buddy')"));
check('T50-13', 'banner de cambios recibidos en la portada de Buddy', HAS('js/buddy.js', 'data-buddy-rec-abrir') && HAS('js/buddy.js', 'recibidoPendientes'));
check('T50-14', 'CSS del turno 50', HAS('styles.css', '.buddy-com-cita') && HAS('styles.css', '.buddy-preview') && HAS('styles.css', '.buddy-rec-item') && HAS('styles.css', '.buddy-rec-msg'));
check('T50-15', 'archivo unico regenerado con el Turno 50', solo.indexOf('nanard-devolucion') !== -1 && solo.indexOf('Comentar selecci\\u00f3n') !== -1 && solo.indexOf('renderRecibidos') !== -1);
check('T50-16', 'recalado automatico de anclas tras editar (anclaViva + aviso de cita perdida)', HAS('js/buddy.js', 'function anclaViva(com, texto)') && HAS('js/buddy.js', 'la cita ya no est\\u00e1 en el texto'));
check('T50-17', 'la vista de anclas usa el recalado (marcas siempre sobre el pasaje citado)', HAS('js/buddy.js', 'var a = anclaViva(c, s);') && HAS('js/buddy.js', 'rango.push({ d: a.desde, h: a.hasta, idx: idx, hecho: comentarios[idx].hecho });'));
check('T50-18', 'elementos de tipo desconocido filtrados al importar con aviso', HAS('js/buddy.js', "el.tipo && PLURAL[el.tipo]") && HAS('js/buddy.js', 'p.ilegibles') && HAS('js/buddy.js', 'no se pudieron leer y fueron descartados'));
check('T50-19', 'aceptar sin cambios reales: chip y toast honestos, nada se aplica', HAS('js/buddy.js', 'function cambiosReales(el)') && HAS('js/buddy.js', 'sin cambios que aplicar (copia igual al original)') && HAS('js/buddy.js', 'Sin cambios que aplicar: la copia es igual al original.'));
check('T50-20', 'frase incorrecta en paquete cifrado: mensaje claro y foco en el campo', HAS('js/store.js', 'cifrado: !!env.cifrado') && HAS('js/buddy.js', 'la frase contrase\\u00f1a no coincide (o el archivo est\\u00e1 da\\u00f1ado).') && HAS('js/buddy.js', 'r.fraseErr'));
check('T50-21', 'archivo unico regenerado con la parte 2', solo.indexOf('anclaViva') !== -1 && solo.indexOf('cambiosReales') !== -1 && solo.indexOf('buddy-ancla-perdida') !== -1);
check('T50-22', 'paquete multi-elemento: casillas, contador y boton en la lista', HAS('js/buddy.js', 'data-buddy-pack="') && HAS('js/buddy.js', 'data-buddy-pack-gen') && HAS('js/buddy.js', 'data-buddy-pack-limpiar') && HAS('js/buddy.js', 'function elementoDe(tipo, id)'));
check('T50-23', 'generarDevolucion compartido por taller y seleccion, marca enviado siempre', HAS('js/buddy.js', 'function generarDevolucion(elementos, mensaje, observaciones, frase, nombre, correspondiente)') && HAS('js/buddy.js', 'contrapaquete'));
check('T50-24', 'estado de los comentarios viaja y se muestra al destinatario', HAS('js/buddy.js', "' <em class=\"muted\">\\u00b7 ' + (c.hecho ? '\\u2713 tratado' : '\\u25cb a tratar') + '</em>'"));
check('T50-25', 'respuestas del destinatario con contra-paquete y fusion en el taller del autor', HAS('js/buddy.js', 'data-buddy-resp-in') && HAS('js/buddy.js', 'data-buddy-resp-save') && HAS('js/buddy.js', 'data-buddy-rec-contrap') && HAS('js/buddy.js', 'c.texto === inc.texto') && HAS('js/buddy.js', 'buddy-com-resp'));
check('T50-26', 'frase contrasena opcional en el taller y en la seleccion', HAS('js/buddy.js', '#buddy-dev-frase') && HAS('js/buddy.js', '#buddy-pack-frase'));
check('T50-27', 'estado Propuesto por Buddy y marcas ambre/verde segun hecho', HAS('js/buddy.js', "estadoCreacion || 'En desarrollo'") && HAS('js/buddy.js', "'Propuesto por Buddy'") && HAS('js/buddy.js', 'buddy-anchor-hecho') && HAS('styles.css', 'mark.buddy-anchor-hecho'));
check('T50-28', 'archivo unico regenerado con la parte 3', solo.indexOf('Propuesto por Buddy') !== -1 && solo.indexOf('data-buddy-resp-in') !== -1 && solo.indexOf('buddy-anchor-hecho') !== -1 && solo.indexOf('Paquete de vuelta de la selecci\\u00f3n') !== -1);

console.log('---');
console.log('VERIFY-T50: ' + (total - fails) + '/' + total + ' OK');
process.exit(fails ? 1 : 0);
