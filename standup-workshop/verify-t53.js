/* Turno 53: taller guiado de Comedy Buddy en 5 etapas (Leer, Comentar,
   Corregir, Verificar, Enviar) \u2014 barra de etapas con progreso, analisis
   del original por Nanard, panel lateral de comentarios con salto al
   pasaje, repertos de juego con surlignage y contador, editor mejorado
   (autoaltura, contador, Ctrl+S), diff compacto en vivo, diff cote a cote
   navegable en Verificar, paquete de vuelta repliegado con resumen de
   confirmacion y barra de acciones pegajosa con navegacion. */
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

check('T53-01', 'constantes del taller guiado: ETAPAS (5) y REPERES', HAS('js/buddy.js', 'var ETAPAS = [') && HAS('js/buddy.js', "{ k: 5, ico: '\\uD83D\\uDCE6', nom: 'Enviar' }") && HAS('js/buddy.js', "var REPERES = ['[pausa]', '[pausa larga]', '[mirada al p\\u00fablico]', '[subir ritmo]', '[bajar ritmo]', '[silencio]'];"));
check('T53-02', 'estado del taller guiado: etapa, etapaMax, chgIdx, packAbierto, guardado', HAS('js/buddy.js', 'B._etapa = 1;') && HAS('js/buddy.js', 'B._etapaMax = 1;') && HAS('js/buddy.js', 'B._chgIdx = 0;') && HAS('js/buddy.js', 'B._packAbierto = false;') && HAS('js/buddy.js', "B._guardado = '';"));
check('T53-03', 'la etapa viaja en el borrador del taller (reprise)', HAS('js/buddy.js', 'b.etapa = B._etapa;') && HAS('js/buddy.js', 'if (borrT.etapa) B._etapa = borrT.etapa;'));
check('T53-04', 'rail de etapas con progreso y clic para volver (vertical a la derecha desde T54)', HAS('js/buddy.js', 'data-buddy-etapa-ir=') && HAS('js/buddy.js', "' vista'") && HAS('js/buddy.js', "' activa'") && HAS('styles.css', '.buddy-etapas') && HAS('styles.css', '.buddy-etapa.activa'));
check('T53-05', 'cambio de etapa con autoguardado silencioso de la copia', HAS('js/buddy.js', 'function guardarSilencioso()') && HAS('js/buddy.js', 'function irEtapa(n)') && HAS('js/buddy.js', 'guardarSilencioso();') && HAS('js/buddy.js', 'guardarBorradorTaller();'));
check('T53-06', 'abrir o continuar reinicia el taller al paso 1', HAS('js/buddy.js', "B._etapa = 1; B._etapaMax = 1; B._chgIdx = 0; B._packAbierto = false;"));
check('T53-07', 'etapa Leer: original completo + analisis automatico de Nanard', HAS('js/buddy.js', 'function analizarTexto(txt)') && HAS('js/buddy.js', 'function avisosDe(tipo, campos)') && HAS('js/buddy.js', '<strong>Nanard analiza el original:</strong> ') && HAS('js/buddy.js', 'Frase larga ('));
check('T53-08', 'analisis: frases largas (22+ palabras) y palabras repetidas', HAS('js/buddy.js', 'if (n >= 22)') && HAS('js/buddy.js', 'if (freq[w] >= 3)'));
check('T53-09', 'etapa Leer: resumen de comentarios y CTA Comenzar a comentar', HAS('js/buddy.js', 'Comentarios (\' + comentarios.length + \', \' + pend + \' a tratar)') && HAS('js/buddy.js', "data-buddy-etapa-ir=\"2\">\\u2192 Comenzar a comentar"));
check('T53-10', 'etapas Comentar/Corregir: panel lateral pegajoso de comentarios', HAS('js/buddy.js', 'buddy-panel-com') && HAS('js/buddy.js', 'buddy-cols-edit') && HAS('styles.css', '.buddy-cols-edit') && HAS('styles.css', '.buddy-panel-com { position: sticky;'));
check('T53-11', 'comentario = tarea: botones ir al pasaje (\\u25b8) y corregir (\\u270e)', HAS('js/buddy.js', 'data-buddy-com-ir=') && HAS('js/buddy.js', 'data-buddy-com-corr=') && HAS('js/buddy.js', 'ta.setSelectionRange(a.desde, a.hasta);'));
check('T53-12', 'corregir pasaje salta a la etapa 3 con la seleccion', HAS('js/buddy.js', 'B._etapa = 3;') && HAS('js/buddy.js', 'var ta2 = view.querySelector(\'#buddy-campo-\' + c.campo);'));
check('T53-13', 'Nanard reactivo: consejo segun comentarios, recortes y anadidos', HAS('js/buddy.js', 'function nanardReactivo(tipo, it, campos, comentarios)') && HAS('js/buddy.js', "id=\"buddy-reactivo\"") && HAS('js/buddy.js', 'if (del > 20 && del >= add)') && HAS('js/buddy.js', 'recortar es editar'));
check('T53-14', 'editor: autoaltura + contador palabras/caracteres/diff en vivo', HAS('js/buddy.js', 'function autoAltura(ta)') && HAS('js/buddy.js', 'function contadorTxt(txt, orig)') && HAS('js/buddy.js', 'data-buddy-cont="') && HAS('js/buddy.js', 'autoAltura(ta);'));
check('T53-15', 'Ctrl+S guarda la copia con indicador \\u2713 guardado', HAS('js/buddy.js', "(ev.ctrlKey || ev.metaKey) && (ev.key === 's' || ev.key === 'S')") && HAS('js/buddy.js', "id=\"buddy-guardado\"") && HAS('js/buddy.js', 'B._guardado = new Date().toTimeString().slice(0, 5);'));
check('T53-16', 'repertos de juego: boton inserta en el cursor y se cuenta', HAS('js/buddy.js', 'data-buddy-rep="') && HAS('js/buddy.js', 'data-buddy-rep-campo=') && HAS('js/buddy.js', 'ta.value = pre + sep + rep + colar + post;') && HAS('js/buddy.js', "marca(s) de juego"));
check('T53-17', 'repertos surlignados en la vista de anclas y en el diff', HAS('js/buddy.js', 'function marcarReperes(escTxt)') && HAS('js/buddy.js', "class=\"buddy-repere\"") && HAS('js/buddy.js', 'marcarReperes(U.esc(t.del))') && HAS('styles.css', '.buddy-repere'));
check('T53-18', 'diff compacto en vivo bajo el editor (se actualiza al escribir)', HAS('js/buddy.js', "view.querySelector('[data-buddy-diff=\"' + k + '\"]')") && HAS('js/buddy.js', 'zona.innerHTML = diffHTML(textoCampo(it, k), ta.value);'));
check('T53-19', 'etapa Verificar: diff original/copia en bloques superpuestos alineados (T54)', HAS('js/buddy.js', 'function diffPilaHTML(orig, copia, arranque, campo, comentarios)') && HAS('js/buddy.js', 'buddy-pila-bloc') && HAS('js/buddy.js', 'buddy-pila-tit') && HAS('styles.css', '.buddy-pila-linea'));
check('T53-20', 'navegacion cambio a cambio (\\u2191 \\u2193) con contador y resaltado', HAS('js/buddy.js', 'data-buddy-chg="prev"') && HAS('js/buddy.js', 'data-buddy-chg="next"') && HAS('js/buddy.js', "id=\"buddy-chg-n\"") && HAS('js/buddy.js', "el.classList.add('buddy-chg-activa');") && HAS('styles.css', '.buddy-chg-activa'));
check('T53-21', 'etapa Enviar: paquete de vuelta repliegado con badge', HAS('js/buddy.js', 'data-buddy-pack-toggle') && HAS('js/buddy.js', "id=\"buddy-pack-badge\"") && HAS('js/buddy.js', 'B._packAbierto = !B._packAbierto;'));
check('T53-22', 'resumen de confirmacion: lo que recibira la persona, antes de generar', HAS('js/buddy.js', '<strong>Antes de generar, esto es lo que recibir\\u00e1 la persona:</strong>') && HAS('js/buddy.js', 'buddy-recap-list') && HAS('js/buddy.js', '\\uD83D\\uDCE1 Confirmar y generar paquete de vuelta (.nrd)'));
check('T53-23', 'barra de acciones pegajosa con navegacion de etapas', HAS('js/buddy.js', 'data-buddy-etapa-prev') && HAS('js/buddy.js', 'data-buddy-etapa-next') && HAS('js/buddy.js', "buddy-barra-etapa\">Etapa ' + B._etapa + '/5 "));
check('T53-24', 'envio y generacion usan la copia guardada cuando no hay editor', HAS('js/buddy.js', "var campos2 = hayTA ? camposDeVista() : copiaActual(tipo, it);") && HAS('styles.css', '.buddy-barra .btn[disabled]'));
check('T53-25', 'el ancla consumida se limpia del borrador al anadir el comentario', HAS('js/buddy.js', 'com.cita = B._ancla.cita;') && HAS('js/buddy.js', 'B._ancla = null;\n        guardarBorradorTaller();'));
check('T53-26', 'CSS completo del taller guiado', HAS('styles.css', '.buddy-avisos') && HAS('styles.css', '.buddy-repere') && HAS('styles.css', '.buddy-contador') && HAS('styles.css', '.buddy-campo-toolbar') && HAS('styles.css', '.buddy-recap-list') && HAS('styles.css', '.buddy-pila del.d-wdel') && HAS('styles.css', '.buddy-pila ins.d-wins'));
check('T53-27', 'archivo unico regenerado con el turno 53', solo.indexOf('data-buddy-etapa-ir') !== -1 && solo.indexOf('nanardReactivo') !== -1 && solo.indexOf('buddy-pila-bloc') !== -1 && solo.indexOf('Antes de generar, esto es lo que recibir') !== -1 && solo.indexOf('buddy-chg-activa') !== -1);

console.log('---');
console.log('VERIFY-T53: ' + (total - fails) + '/' + total + ' OK');
process.exit(fails ? 1 : 0);
