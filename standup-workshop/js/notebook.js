/* Cuaderno personal: banco de ideas, chistes, bits, persona escénica y textos con versiones. */
(function () {
  'use strict';

  var N = {};
  var ESTADOS = ['Idea', 'En desarrollo', 'Primera versión', 'En reescritura', 'Ensayado', 'Probado en público', 'Validado', 'Archivado'];
  N.ESTADOS = ESTADOS;

  function selectEstados(sel) {
    return '<select>' + ESTADOS.map(function (e) {
      return '<option' + (e === sel ? ' selected' : '') + '>' + e + '</option>';
    }).join('') + '</select>';
  }

  function normTxt(t) {
    return String(t || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  }

  /* Orden y archivados de las listas del cuaderno (Turno 84) */
  var ORDENES = [['recientes', 'Recientes'], ['titulo', 'Título A-Z'], ['estado', 'Estado']];
  function ordenSelectHTML(id, modo) {
    return '<label class="nb-orden">Ordenar <select id="' + id + '">' + ORDENES.map(function (o) {
      return '<option value="' + o[0] + '"' + (o[0] === modo ? ' selected' : '') + '>' + o[1] + '</option>';
    }).join('') + '</select></label>';
  }
  function ordenarLista(arr, modo, titDe) {
    var copia = arr.slice();
    if (modo === 'titulo') {
      copia.sort(function (a, b) { return String(titDe(a) || '').localeCompare(String(titDe(b) || ''), 'es', { sensitivity: 'base' }); });
    } else if (modo === 'estado') {
      copia.sort(function (a, b) {
        var ia = ESTADOS.indexOf(a.estado); if (ia === -1) ia = ESTADOS.length;
        var ib = ESTADOS.indexOf(b.estado); if (ib === -1) ib = ESTADOS.length;
        return ia - ib;
      });
    }
    return copia;
  }
  function tapaArchivados(arr, ver, filtroEstado) {
    return arr.filter(function (x) { return ver || filtroEstado === 'Archivado' || x.estado !== 'Archivado'; });
  }
  function txtBtnArchivados(ver, n) {
    return ver ? 'Ocultar archivados' : 'Ver archivados (' + n + ')';
  }

  function listaEstados(estado) {
    var cls = { 'Archivado': 'st-archivado', 'Validado': 'st-validado', 'Probado en público': 'st-probado' }[estado] || '';
    return '<span class="chip ' + cls + '">' + UTIL.esc(estado) + '</span>';
  }

  /* ================= Etiquetas reutilizables ================= */
  var BLOQUES_ACT = [];

  function etqDe(x) {
    if (!x) return [];
    if (Array.isArray(x.etiquetas)) return x.etiquetas.map(function (s) { return String(s).trim(); }).filter(Boolean);
    if (typeof x.etiquetas === 'string') return x.etiquetas.split(',').map(function (s) { return s.trim(); }).filter(Boolean);
    return [];
  }

  function unionEtiquetas() {
    var vistos = {}, out = [];
    ['ideas', 'chistes', 'bits', 'textos'].forEach(function (k) {
      (STORE.data[k] || []).forEach(function (x) {
        etqDe(x).forEach(function (e) {
          var clave = e.toLowerCase();
          if (!vistos[clave]) { vistos[clave] = true; out.push(e); }
        });
      });
    });
    return out.sort(function (a, b) { return a.localeCompare(b, 'es'); });
  }

  function pasaFiltro(arr, filtro) {
    if (!filtro) return arr.slice();
    var f = filtro.toLowerCase();
    return arr.filter(function (x) {
      return etqDe(x).some(function (e) { return e.toLowerCase() === f; });
    });
  }

  function chipsEtiquetas(filtro) {
    var todas = unionEtiquetas();
    if (!todas.length) return '<span class="muted">A\u00fan no hay etiquetas: se crean al guardar chistes, bits, ideas o textos con el campo Etiquetas.</span>';
    var html = '<span class="etq-clear">Filtrar por etiqueta:</span> ';
    html += todas.map(function (e) {
      var on = filtro && filtro.toLowerCase() === e.toLowerCase();
      return '<button type="button" class="etq-chip' + (on ? ' on' : '') + '" data-etq="' + UTIL.esc(e) + '">' + UTIL.esc(e) + '</button>';
    }).join('');
    if (filtro) html += ' <button type="button" class="etq-chip etq-clear-btn" data-etq="">\u2715 Quitar filtro</button>';
    return html;
  }

  function bindFiltroEtq(container, setFiltro, refreshFn) {
    container.querySelectorAll('.etq-chip').forEach(function (b) {
      b.addEventListener('click', function () { setFiltro(b.getAttribute('data-etq') || ''); refreshFn(); });
    });
  }

  function etqChipsDe(x, conBorrar) {
    var es = etqDe(x);
    if (!es.length) return '';
    return '<div class="card-etq">' + es.map(function (e) {
      var del = conBorrar ? ' <button type="button" class="etq-x" data-etq-del-item="' + UTIL.esc(e) + '" title="Quitar esta etiqueta">×</button>' : '';
      return '<span class="chip-etq">' + UTIL.esc(e) + del + '</span>';
    }).join('') + '</div>';
  }

  function actualizarEtiquetas(tipo, id, nuevas) {
    if (tipo === 'idea') STORE.updateIdea(id, { etiquetas: nuevas });
    else if (tipo === 'chiste') STORE.updateChiste(id, { etiquetas: nuevas });
    else if (tipo === 'bit') STORE.updateBit(id, { etiquetas: nuevas });
    else STORE.saveTexto(id, { etiquetas: nuevas });
  }

  function bindEtqItem(list, refresh) {
    list.querySelectorAll('[data-etq-del-item]').forEach(function (b) {
      b.addEventListener('click', function () {
        var card = b.closest('.nb-card');
        if (!card) return;
        var tipo = card.getAttribute('data-tipo');
        var id = card.getAttribute('data-id');
        var col = { idea: 'ideas', chiste: 'chistes', bit: 'bits', texto: 'textos' }[tipo];
        var it = (STORE.data[col] || []).filter(function (x) { return x.id === id; })[0];
        if (!it) return;
        var e = b.getAttribute('data-etq-del-item');
        var nuevas = etqDe(it).filter(function (t) { return t.toLowerCase() !== e.toLowerCase(); });
        if (nuevas.length === etqDe(it).length) return;
        actualizarEtiquetas(tipo, id, nuevas);
        refresh();
        UTIL.toast('Etiqueta quitada: ' + e + '. La lista del banco se actualiza.');
      });
    });
  }

  function sugerenciasEtq(inputId) {
    var todas = unionEtiquetas();
    if (!todas.length) return '<div class="etq-sug-wrap" data-sug-for="' + inputId + '"></div>';
    return '<div class="etq-sug-wrap" data-sug-for="' + inputId + '"><div class="etq-sugerencias"><span class="muted">Tus etiquetas (clic para marcar o desmarcar):</span> ' + todas.slice(0, 14).map(function (e) {
      return '<button type="button" class="etq-chip etq-add" data-etq-add="' + UTIL.esc(e) + '" data-target="' + inputId + '">+ ' + UTIL.esc(e) + '</button>';
    }).join('') + '</div></div>';
  }

  /* Actualiza en caliente datalists y chips de sugerencias (etiquetas en tiempo real). */
  function refrescarDatalists(scope) {
    (scope || document).querySelectorAll('datalist[id="etq-datalist"]').forEach(function (dl) {
      dl.innerHTML = unionEtiquetas().map(function (e) { return '<option value="' + UTIL.esc(e) + '">'; }).join('');
    });
  }
  function refrescarSugerencias(scope) {
    var v = scope || document;
    v.querySelectorAll('.etq-sug-wrap').forEach(function (w) {
      var id = w.getAttribute('data-sug-for');
      if (id) w.innerHTML = sugerenciasEtq(id);
    });
    bindSugerenciasEtq(v);
    refrescarDatalists(v);
  }

  function etqSyncChips(view) {
    view.querySelectorAll('[data-etq-add]').forEach(function (b) {
      var inp = view.querySelector('#' + b.getAttribute('data-target'));
      if (!inp) return;
      var e = (b.getAttribute('data-etq-add') || '').toLowerCase();
      var hay = inp.value.split(',').map(function (t) { return t.trim().toLowerCase(); }).indexOf(e) >= 0;
      b.classList.toggle('on', hay);
      b.textContent = (hay ? '\u2713 ' : '+ ') + b.getAttribute('data-etq-add');
    });
  }

  function bindSugerenciasEtq(scope) {
    var view = scope || document;
    var vistos = {};
    view.querySelectorAll('[data-etq-add]').forEach(function (b) {
      var t = b.getAttribute('data-target');
      if (t && !vistos[t]) vistos[t] = true;
      b.addEventListener('click', function () {
        var inp = view.querySelector('#' + b.getAttribute('data-target'));
        if (!inp) return;
        var e = b.getAttribute('data-etq-add');
        var actuales = inp.value.split(',').map(function (t) { return t.trim(); }).filter(Boolean);
        var idx = -1;
        for (var i = 0; i < actuales.length; i++) {
          if (actuales[i].toLowerCase() === e.toLowerCase()) { idx = i; break; }
        }
        if (idx >= 0) actuales.splice(idx, 1); else actuales.push(e);
        inp.value = actuales.join(', ');
        etqSyncChips(view);
      });
    });
    Object.keys(vistos).forEach(function (t) {
      var inp = view.querySelector('#' + t);
      if (inp && !inp.getAttribute('data-etq-sync')) {
        inp.setAttribute('data-etq-sync', '1');
        inp.addEventListener('input', function () { etqSyncChips(view); });
      }
    });
    etqSyncChips(view);
  }
  function gestionEtqHTML() {
    var todas = unionEtiquetas();
    if (!todas.length) return '<p class="muted">Aún no hay etiquetas en el cuaderno.</p>';
    return '<div class="etq-gestion">' + todas.map(function (e) {
      return '<span class="chip-etq">' + UTIL.esc(e) +
        ' <button type="button" class="etq-x" data-etq-ren="' + UTIL.esc(e) + '" title="Renombrar en todo el cuaderno">✎</button>' +
        ' <button type="button" class="etq-x etq-x-del" data-etq-delg="' + UTIL.esc(e) + '" title="Eliminar en todo el cuaderno">×</button></span>';
    }).join('') + '</div><p class="muted">Renombrar o eliminar afecta a todas las ideas, chistes, bits y textos que la usan.</p>';
  }

  function mapEtiquetas(fn) {
    ['ideas', 'chistes', 'bits', 'textos'].forEach(function (col) {
      (STORE.data[col] || []).forEach(function (x) {
        var es = etqDe(x);
        if (!es.length) return;
        var nuevas = fn(es);
        if (nuevas.join('§') !== es.join('§')) actualizarEtiquetas(col === 'ideas' ? 'idea' : col === 'chistes' ? 'chiste' : col === 'bits' ? 'bit' : 'texto', x.id, nuevas);
      });
    });
  }
  function renombrarEtiqueta(vieja, nueva) {
    mapEtiquetas(function (es) {
      return es.map(function (t) { return t.toLowerCase() === vieja.toLowerCase() ? nueva : t; });
    });
  }
  function eliminarEtiqueta(e) {
    mapEtiquetas(function (es) {
      return es.filter(function (t) { return t.toLowerCase() !== e.toLowerCase(); });
    });
  }
  function bindGestionEtq(view, refresh) {
    view.querySelectorAll('[data-etq-ren]').forEach(function (b) {
      b.addEventListener('click', function () {
        var vieja = b.getAttribute('data-etq-ren');
        var nueva = window.prompt('Nuevo nombre para la etiqueta "' + vieja + '" (se cambia en todo el cuaderno):', vieja);
        if (!nueva || !nueva.trim() || nueva.trim() === vieja) return;
        renombrarEtiqueta(vieja, nueva.trim());
        refresh();
        UTIL.toast('Etiqueta renombrada en todo el cuaderno.');
      });
    });
    view.querySelectorAll('[data-etq-delg]').forEach(function (b) {
      b.addEventListener('click', function () {
        var e = b.getAttribute('data-etq-delg');
        if (!window.confirm('¿Eliminar la etiqueta "' + e + '" de todos los elementos del cuaderno?')) return;
        eliminarEtiqueta(e);
        refresh();
        UTIL.toast('Etiqueta eliminada de todo el cuaderno.');
      });
    });
  }

  function selectEstadosId(idHtml, sel) {
    return '<select id="' + idHtml + '">' + ESTADOS.map(function (e) {
      return '<option' + (e === sel ? ' selected' : '') + '>' + e + '</option>';
    }).join('') + '</select>';
  }

  /* ---------- Modal ligero (pop-ups de tecnica y ejemplos) ---------- */
  function abrirModal(html) {
    cerrarModal();
    var ov = document.createElement('div');
    ov.className = 'modal-overlay';
    ov.innerHTML = '<div class="modal-box" role="dialog" aria-modal="true"><button type="button" class="modal-x" aria-label="Cerrar">\u2715</button><div class="modal-cuerpo">' + html + '</div></div>';
    document.body.appendChild(ov);
    ov.querySelector('.modal-x').addEventListener('click', cerrarModal);
    ov.addEventListener('click', function (ev) { if (ev.target === ov) cerrarModal(); });
    document.addEventListener('keydown', modalEsc);
  }
  function modalEsc(ev) { if (ev.key === 'Escape') cerrarModal(); }
  function cerrarModal() {
    var ov = document.querySelector('.modal-overlay');
    if (ov) ov.remove();
    document.removeEventListener('keydown', modalEsc);
  }

  /* ---------- Helpers: ejemplos que YO escribi en ejercicios ---------- */
  function respuestasCon(termino) {
    var out = [];
    var term = String(termino || '').toLowerCase();
    if (!term) return out;
    try {
      (window.RENDER && window.RENDER.allExercises ? window.RENDER.allExercises() : []).forEach(function (slot) {
        var ex = STORE.getEx(slot.ex.id);
        (ex.respuestas || []).forEach(function (r) {
          var blob = Object.keys(r.campos || {}).map(function (k) { return r.campos[k]; }).concat([r.notas || '']).join(' ').toLowerCase();
          if (blob.indexOf(term) >= 0) out.push({ ex: slot.ex, r: r, padre: slot.padre, ctx: slot.ctx });
        });
      });
    } catch (e) { /* sin helpers si falla */ }
    return out;
  }
  function helperCardsHTML(hits) {
    if (!hits.length) return '';
    return '<div class="helpers-user"><p class="muted"><strong>Tus ejemplos escritos</strong> (de tus ejercicios, en <a href="#/respuestas">Mis respuestas</a>):</p>' +
      hits.map(function (h) {
        var frag = Object.keys(h.r.campos || {}).map(function (k) { return (h.r.campos[k] || '').trim(); }).filter(Boolean)[0] || h.r.notas || '';
        var donde = h.ctx === 'sesion' ? 'Sesi\u00f3n' : (h.ctx === 'creatividad' ? 'Creatividad' : (h.padre ? h.padre.titulo : 'M\u00f3dulo'));
        return '<div class="helper-card"><strong>' + UTIL.esc(h.ex.titulo || h.ex.id) + '</strong> <span class="muted">(' + UTIL.esc(donde) + ')</span>' +
          '<p>' + UTIL.esc(String(frag).slice(0, 220)) + (frag.length > 220 ? '\u2026' : '') + '</p></div>';
      }).join('') + '</div>';
  }
  function helpersUserHTML(termino) {
    return helperCardsHTML(respuestasCon(termino).slice(0, 3));
  }
  function helpersUserMulti(terminos) {
    var vistos = {};
    var hits = [];
    (terminos || []).forEach(function (t) {
      respuestasCon(t).forEach(function (h) {
        var k = h.ex.id + '|' + (h.r.fecha || '') + '|' + Object.keys(h.r.campos || {}).join(',');
        if (!vistos[k]) { vistos[k] = true; hits.push(h); }
      });
    });
    return helperCardsHTML(hits.slice(0, 3));
  }

  /* ---------- Ejemplos de Nanard para el campo Angulo ---------- */
  var ANGULO_EJEMPLOS = [
    { t: 'Exageraci\u00f3n controlada', e: 'Llevar el hecho al extremo con l\u00f3gica interna: \u00abmi madre no tira nada: el piso de abajo nos demanda por sillares de sombra\u00bb.' },
    { t: 'Regla de 3', e: 'Dos ejemplos normales y un tercero roto: \u00aben mi casa guardamos: fotograf\u00edas, cartas y cables que no enchufan a nada\u00bb.' },
    { t: 'Invertir el punto de vista', e: 'Contarlo desde el otro lado: \u00abno es que mi madre guarde cosas: soy yo quien se deshace de su infancia sin permiso\u00bb.' },
    { t: 'Cambio de registro', e: 'Contar algo nimio con tono solemne: \u00abla liga de cupones de la loter\u00eda, jornada 12: mi madre sigue l\u00edder\u00bb.' },
    { t: 'Comparaci\u00f3n absurda', e: 'Cruzar con otro mundo: \u00abguardar cupones es mi herencia familiar: el tarro de galletas es nuestro banco suizo\u00bb.' },
    { t: 'Actitud dominante', e: 'Contarlo con una sola emoci\u00f3n (rabia, ternura, arrogancia): la actitud es el \u00e1ngulo (Kaplan). Elige una y no la sueltes.' },
    { t: 'Cronolog\u00eda al rev\u00e9s', e: 'Empezar por el final: \u00abenterramos a mi madre con un cupone\u00f3n premiado. Te explico c\u00f3mo llegamos ah\u00ed\u00bb.' },
    { t: 'Persona esc\u00e9nica', e: 'Contarlo como lo contar\u00eda tu persona: con su actitud, su vocabulario y su contradicci\u00f3n central. Ese filtro ya es un \u00e1ngulo.' }
  ];
  /* ---------- Infobulle de Nanard: guide la question sans llenar el campo ---------- */
  function nanardTip(info, ej) {
    var b = window.NANARD ? NANARD.beretSVG(16) : '';
    var cuerpo = '<p class="tip-info">' + info + '</p>' + (ej ? '<p class="tip-ej"><strong>Ej.:</strong> ' + ej + '</p>' : '');
    return '<span class="nanard-ico" tabindex="0">' + b +
      '<span class="nanard-tip-txt" role="tooltip">' + cuerpo + '</span></span>';
  }
  function anguloEjemplosHTML(inputId) {
    return '<div class="angulo-ej"><p class="muted">Ejemplos de Nanard para el \u00e1ngulo (clic para copiarlo al campo):</p><div class="tec-grid">' +
      ANGULO_EJEMPLOS.map(function (a, i) {
        return '<button type="button" class="tec-card ang-card" data-ang="' + i + '" data-ang-in="' + inputId + '"><strong>' + UTIL.esc(a.t) + '</strong><span class="muted">' + UTIL.esc(a.e) + '</span></button>';
      }).join('') + '</div>' + helpersUserHTML('\u00e1ngulo') + '</div>';
  }
  function bindAnguloEjemplos(scope) {
    (scope || document).querySelectorAll('[data-ang]').forEach(function (b) {
      b.addEventListener('click', function () {
        var a = ANGULO_EJEMPLOS[parseInt(b.getAttribute('data-ang'), 10)];
        var inp = (scope || document).querySelector('#' + b.getAttribute('data-ang-in'));
        if (!a || !inp) return;
        inp.value = (inp.value ? inp.value + ' ' : '') + a.t + ': ' + a.e;
        inp.dispatchEvent(new Event('input'));
        UTIL.toast('Ejemplo copiado al \u00e1ngulo. Ahora c\u00e1mbiale el tema por el tuyo.');
      });
    });
  }

  /* ---------- Persona escénica: c\u00f3mo interpretar el material ---------- */
  function personaJuegoHTML(pid) {
    var p = (STORE.getPersonas() || []).filter(function (x) { return x.id === pid; })[0];
    if (!p) return '';
    var cp = (p.campos || {});
    var filas = [
      ['Actitud dominante', cp.actitud, 'Cuenta TODO el chiste con esa actitud: es el motor del chiste (Dean).'],
      ['Contradicci\u00f3n central', cp.contradiccionCentral, 'Por fuera parezco... / por dentro soy...: esa grieta es donde vive tu humor.'],
      ['Defecto como superpoder', cp.defectoSuperpoder, 'Lleva ese defecto al extremo en el chiste: el p\u00fablico r\u00ede de la verdad amplificada.'],
      ['C\u00f3mo quiero que me vean', cp.comoMeVen, 'El setup lo dice tu imagen exterior; el remate revela tu realidad interior.']
    ].filter(function (f) { return f[1] && String(f[1]).trim(); });
    if (!filas.length) {
      return window.NANARD.box('Esta persona no tiene rasgos todav\u00eda: antes de escribir, rellena al menos actitud y contradicci\u00f3n central en <a href="#/personaje">Mis personajes</a>. Sin persona, el chiste es una frase; con persona, es un n\u00famero.');
    }
    return '<div class="persona-juego"><h4>C\u00f3mo lo interpreta ' + UTIL.esc(p.nombre) + '</h4>' +
      filas.map(function (f) { return '<p><strong>' + UTIL.esc(f[0]) + ':</strong> ' + UTIL.esc(f[1]) + '<br><span class="muted">' + UTIL.esc(f[2]) + '</span></p>'; }).join('') +
      window.NANARD.box('Escribe premisa, setup y remate con estos rasgos delante: la premisa es lo que ' + UTIL.esc(p.nombre) + ' opina con su actitud; el setup, c\u00f3mo se comporta; el remate, c\u00f3mo su contradicci\u00f3n rompe la expectativa. Acting-out (Dean): cuando ' + UTIL.esc(p.nombre) + ' aparezca, hazle un instante de voz y cuerpo.') +
      '</div>';
  }

  function tecnicaDatalist() {
    return '<datalist id="tecnicas-dl">' + (window.MECHANISMS || []).map(function (m) {
      return '<option value="' + UTIL.esc(m.nombre) + '">';
    }).join('') + '</datalist>';
  }

  /* ---------- Selector de tecnica en tarjetas (mecanismos del humor) ---------- */
  function tecnicaPickerHTML(inputId, helpId) {
    if (!(window.MECHANISMS || []).length) return '';
    return '<div class="tec-picker-wrap"><button type="button" class="btn btn-sm btn-ghost" data-tec-open="' + inputId + '|' + helpId + '">\uD83C\uDFAF Elegir t\u00e9cnica con explicaci\u00f3n y ejemplo (' + window.MECHANISMS.length + ' mecanismos)</button><div id="' + helpId + '"></div></div>';
  }
  function tecnicaGridHTML(inputId, helpId) {
    var val = (document.getElementById(inputId) || {}).value || '';
    return '<h3 class="tec-modal-t">Elige la t\u00e9cnica del chiste</h3>' +
      '<p class="muted">Clic en una tarjeta: explicaci\u00f3n completa, idea de remate y consejo de Nanard. Otro clic en \u00abElegir esta t\u00e9cnica\u00bb la aplica (o la quita si ya est\u00e1 puesta).</p>' +
      '<div class="tec-grid">' + window.MECHANISMS.map(function (m, i) {
        var on = val.trim().toLowerCase() === m.nombre.toLowerCase();
        return '<button type="button" class="tec-card' + (on ? ' on' : '') + '" data-tec="' + i + '" data-tec-in="' + inputId + '" data-tec-help="' + helpId + '"><strong>' + UTIL.esc(m.nombre) + '</strong><span class="muted">' + UTIL.esc(m.resumen) + '</span></button>';
      }).join('') + '</div>';
  }
  function tecnicaAyudaHTML(m, inputId, helpId) {
    return '<div class="tec-ayuda"><h4>' + UTIL.esc(m.nombre) + '</h4>' +
      '<p>' + UTIL.esc(m.explicacion) + '</p>' +
      '<p class="tec-ej"><strong>Idea de remate con esta t\u00e9cnica:</strong> ' + UTIL.esc(m.ejemplo) + '</p>' +
      '<p><strong>Pista de escritura:</strong> ' + UTIL.esc(m.variaciones) + '</p>' +
      helpersUserHTML(m.nombre) +
      window.NANARD.box('Con \u00ab' + m.nombre + '\u00bb el remate sale de esto: ' + m.resumen + ' Usa el ejemplo como molde y c\u00e1mbiale el tema; el error t\u00edpico es: ' + m.error) +
      '</div>';
  }

  function bindTecnicaPicker(scope) {
    var view = scope || document;
    view.querySelectorAll('[data-tec-open]').forEach(function (b) {
      b.addEventListener('click', function () {
        var parts = b.getAttribute('data-tec-open').split('|');
        abrirModal(tecnicaGridHTML(parts[0], parts[1]));
        bindTecModal(document.querySelector('.modal-cuerpo'));
      });
    });
  }
  function bindTecModal(scope) {
    if (!scope) return;
    scope.querySelectorAll('[data-tec]').forEach(function (b) {
      b.addEventListener('click', function () {
        var m = (window.MECHANISMS || [])[parseInt(b.getAttribute('data-tec'), 10)];
        var inp = document.getElementById(b.getAttribute('data-tec-in'));
        var help = document.getElementById(b.getAttribute('data-tec-help'));
        if (!m || !inp) return;
        var ya = inp.value.trim().toLowerCase() === m.nombre.toLowerCase();
        inp.value = ya ? '' : m.nombre;
        inp.dispatchEvent(new Event('input'));
        if (help) help.innerHTML = tecnicaAyudaHTML(m, b.getAttribute('data-tec-in'), b.getAttribute('data-tec-help'));
        if (ya) { cerrarModal(); UTIL.toast('T\u00e9cnica quitada del campo.'); return; }
        abrirModal('<h3 class="tec-modal-t">' + UTIL.esc(m.nombre) + '</h3>' + tecnicaAyudaHTML(m, b.getAttribute('data-tec-in'), b.getAttribute('data-tec-help')) +
          '<div class="nb-actions"><button type="button" class="btn" data-tec-elegir>\u2713 Elegir esta t\u00e9cnica</button>' +
          '<button type="button" class="btn btn-ghost" data-tec-volver>Volver a la lista</button></div>');
        var cuerpo = document.querySelector('.modal-cuerpo');
        cuerpo.querySelector('[data-tec-elegir]').addEventListener('click', function () { cerrarModal(); UTIL.toast('T\u00e9cnica elegida: ' + m.nombre + '.'); });
        cuerpo.querySelector('[data-tec-volver]').addEventListener('click', function () {
          var parts2 = b.getAttribute('data-tec-in') + '|' + b.getAttribute('data-tec-help');
          abrirModal(tecnicaGridHTML(parts2.split('|')[0], parts2.split('|')[1]));
          bindTecModal(document.querySelector('.modal-cuerpo'));
        });
      });
    });
  }
  function personaInfoHTML(pid) {
    var p = (STORE.getPersonas() || []).filter(function (x) { return x.id === pid; })[0];
    if (!p) return '';
    var llenos = PERSONA_CAMPOS.filter(function (c) { var v = (p.campos || {})[c.key]; return v && String(v).trim(); });
    var rasgos = llenos.map(function (c) {
      var v = (p.campos || {})[c.key];
      return '<li><strong>' + UTIL.esc(c.label) + ':</strong> ' + UTIL.esc(v) + '</li>';
    }).join('');
    var consejo;
    if (!llenos.length) {
      consejo = window.NANARD.box('Esta persona a\u00fan no tiene rasgos: antes de usarla, rellena al menos su contradicci\u00f3n central y su actitud dominante en \u00abMis personajes\u00bb. Una persona sin contradicci\u00f3n no da chistes.');
    } else if (llenos.length < 4) {
      var vacios = PERSONA_CAMPOS.filter(function (c) { var v = (p.campos || {})[c.key]; return !v || !String(v).trim(); }).slice(0, 2).map(function (c) { return c.label; });
      consejo = window.NANARD.box('Ficha a medio llenar (' + llenos.length + ' rasgos): lo vac\u00edo es donde est\u00e1 el material. Completa en \u00abMis personajes\u00bb: ' + vacios.join(' \u00b7 ') + '.');
    } else {
      consejo = window.NANARD.box('Cuenta este material con la voz de ' + UTIL.esc(p.nombre) + ': su actitud dominante es el motor y su contradicci\u00f3n central es la mina de humor. Si el remate no suena a \u00e9l o a ella, a\u00fan no es suyo. Acting-out (Dean): cuando esta persona aparezca en el chiste, int\u00e9rpreta un instante \u2014cambia de voz y de cuerpo\u2014, paga el remate y vuelve a ti.');
    }
    return '<div class="persona-info"><h4>' + UTIL.esc(p.nombre) + '</h4>' +
      (rasgos ? '<ul class="persona-rasgos">' + rasgos + '</ul>' : '') +
      consejo +
      '</div>';
  }
  function ideaInfoHTML(it) {
    return '<div class="persona-info"><h4>' + UTIL.esc(it.titulo) + '</h4><dl class="nb-dl">' +
      (it.tema ? '<div><dt>Tema</dt><dd>' + UTIL.esc(it.tema) + '</dd></div>' : '') +
      (it.idea ? '<div><dt>Idea</dt><dd>' + UTIL.esc(it.idea) + '</dd></div>' : '') +
      (it.observacion ? '<div><dt>Observación</dt><dd>' + UTIL.esc(it.observacion) + '</dd></div>' : '') +
      (it.opinion ? '<div><dt>Opinión</dt><dd>' + UTIL.esc(it.opinion) + '</dd></div>' : '') +
      (it.angulo ? '<div><dt>Ángulo</dt><dd>' + UTIL.esc(it.angulo) + '</dd></div>' : '') +
      '</dl>' +
      window.NANARD.box('De esta idea al chiste, pregunta a pregunta: 1) ¿qué opinas de verdad? → premisa. 2) ¿cómo cuentas la escena para crear expectativa? → setup. 3) ¿qué sorpresa rompe esa expectativa? → remate. 4) ¿qué segunda sorpresa cabe? → tag.') +
      '</div>';
  }

  function etqInput(id, val) {
    return '<input id="' + id + '" type="text" list="etq-datalist" placeholder="familia, trabajo, oficina\u2026 (separadas por comas)" value="' + UTIL.esc(val || '') + '">';
  }

  function etqDatalist() {
    return '<datalist id="etq-datalist">' + unionEtiquetas().map(function (e) {
      return '<option value="' + UTIL.esc(e) + '">';
    }).join('') + '</datalist>';
  }

  function personaNombre(id) {
    if (!id) return '';
    var p = (STORE.getPersonas() || []).filter(function (x) { return x.id === id; })[0];
    return p ? p.nombre : '';
  }

  function selectPersonas(idHtml, sel) {
    var ps = STORE.getPersonas() || [];
    if (!ps.length) return '<select id="' + idHtml + '"><option value="">(sin persona)</option></select>';
    return '<select id="' + idHtml + '"><option value="">(sin persona)</option>' + ps.map(function (p) {
      return '<option value="' + UTIL.esc(p.id) + '"' + (p.id === sel ? ' selected' : '') + '>' + UTIL.esc(p.nombre) + '</option>';
    }).join('') + '</select>';
  }

  function chipUsos(tipo, id) {
    var u = STORE.usoDe(tipo, id);
    function parte(n, sing, plur, hash) {
      var txt = n + ' ' + (n > 1 ? plur : sing);
      return hash ? '<a href="' + hash + '" title="Ver en su lista">' + txt + '</a>' : txt;
    }
    var partes = [];
    if (u.enChistes) partes.push(parte(u.enChistes, 'chiste', 'chistes', '#/chistes/hijos-idea-' + id));
    if (u.enBits) partes.push(parte(u.enBits, 'bit', 'bits', '#/bits/hijos-ch-' + id));
    if (u.enTextos) partes.push(parte(u.enTextos, 'texto', 'textos', tipo === 'idea' ? '#/textos/hijos-idea-' + id : (tipo === 'chiste' ? '#/textos/hijos-ch-' + id : (tipo === 'bit' ? '#/textos/hijos-bit-' + id : ''))));
    if (!partes.length) return '<span class="chip chip-uso chip-uso-libre">Sin usar todav\u00eda</span>';
    return '<span class="chip chip-uso">\u21aa usado en: ' + partes.join(' \u00b7 ') + '</span>';
  }

  function chipHijos(id, tipoStore) {
    if (!id) return '';
    var it = (STORE.data[tipoStore] || []).filter(function (x) { return x.id === id; })[0];
    var nom = it ? (it.titulo || it.premisa || it.idea || 'sin t\u00edtulo') : id;
    return '<button type="button" class="chip chip-uso" data-quit-hijos title="Quitar este filtro">\u21aa hijos de: ' + UTIL.esc(recorte(String(nom), 30)) + ' \u2715</button>';
  }

  function chipOrigen(tipo, id, etiqueta) {
    if (!id) return '';
    var titulo = '';
    if (tipo === 'idea') { var i2 = STORE.data.ideas.filter(function (x) { return x.id === id; })[0]; titulo = i2 ? i2.titulo : ''; }
    else if (tipo === 'chiste') { var c = STORE.data.chistes.filter(function (x) { return x.id === id; })[0]; titulo = c ? c.premisa : ''; }
    else if (tipo === 'bit') { var b = STORE.data.bits.filter(function (x) { return x.id === id; })[0]; titulo = b ? b.titulo : ''; }
    if (!titulo) return '';
    return '<span class="chip chip-uso chip-origen">\u27f5 ' + UTIL.esc(etiqueta || tipo) + ': ' + UTIL.esc(String(titulo).slice(0, 40)) + '</span>';
  }

  function chipPersona(pid) {
    var n = personaNombre(pid);
    if (!n) return '';
    return '<span class="chip chip-uso chip-persona">\uD83C\uDFAD ' + UTIL.esc(n) + '</span>';
  }

  function selectOrigenIdeas(idHtml, sel) {
    var ideas = STORE.data.ideas || [];
    if (!ideas.length) return '<select id="' + idHtml + '"><option value="">(a\u00fan no hay ideas en el banco)</option></select>';
    return '<select id="' + idHtml + '"><option value="">(ninguna: chiste nuevo)</option>' + ideas.map(function (i2) {
      return '<option value="' + UTIL.esc(i2.id) + '"' + (i2.id === sel ? ' selected' : '') + '>' + UTIL.esc(i2.titulo) + '</option>';
    }).join('') + '</select>';
  }

  function selectOrigenChistes(idHtml, sel) {
    var cs = STORE.data.chistes || [];
    if (!cs.length) return '<select id="' + idHtml + '"><option value="">(a\u00fan no hay chistes)</option></select>';
    return '<select id="' + idHtml + '"><option value="">(ninguno: bit nuevo)</option>' + cs.map(function (c) {
      return '<option value="' + UTIL.esc(c.id) + '"' + (c.id === sel ? ' selected' : '') + '>' + UTIL.esc((c.premisa || 'Chiste').slice(0, 50)) + '</option>';
    }).join('') + '</select>';
  }

  function materialItems() {
    var items = [];
    (STORE.data.ideas || []).forEach(function (i2) {
      var txt = [i2.idea, i2.observacion, i2.opinion, i2.angulo].filter(Boolean).join('\n') || i2.titulo;
      items.push({ tipo: 'Idea', tipoId: 'idea', oid: i2.id, titulo: i2.titulo, txt: txt });
    });
    (STORE.data.chistes || []).forEach(function (c) {
      var txt = (c.setup ? c.setup + '\n' : '') + c.punchline + (c.tags ? '\nTag: ' + c.tags : '');
      items.push({ tipo: 'Chiste', tipoId: 'chiste', oid: c.id, titulo: c.premisa, txt: txt });
    });
    (STORE.data.bits || []).forEach(function (bk) {
      items.push({ tipo: 'Bit', tipoId: 'bit', oid: bk.id, titulo: bk.titulo, txt: bk.texto });
    });
    return items;
  }
  function paresDeItem(it) {
    var pares = [];
    if (!it) return pares;
    if (it.tipoId === 'idea') {
      var i2 = STORE.data.ideas.filter(function (x) { return x.id === it.oid; })[0];
      if (!i2) return pares;
      if (i2.idea || i2.observacion) pares.push({ txt: i2.idea || i2.observacion, rol: 'Observación' });
      if (i2.opinion) pares.push({ txt: i2.opinion, rol: 'Premisa' });
    } else if (it.tipoId === 'chiste') {
      var c = STORE.data.chistes.filter(function (x) { return x.id === it.oid; })[0];
      if (!c) return pares;
      if (c.punchline) pares.push({ txt: c.punchline, rol: 'Remate' });
      if (c.tags) pares.push({ txt: 'Tag: ' + c.tags, rol: 'Tag' });
      if (c.premisa) pares.push({ txt: c.premisa, rol: 'Premisa' });
      if (c.setup) pares.push({ txt: c.setup, rol: 'Preparación' });
    } else if (it.tipoId === 'bit') {
      var b = STORE.data.bits.filter(function (x) { return x.id === it.oid; })[0];
      if (!b) return pares;
      var oc = STORE.data.chistes.filter(function (x) { return x.id === b.origenChiste; })[0];
      if (oc) {
        if (oc.punchline) pares.push({ txt: oc.punchline, rol: 'Remate' });
        if (oc.tags) pares.push({ txt: 'Tag: ' + oc.tags, rol: 'Tag' });
        if (oc.premisa) pares.push({ txt: oc.premisa, rol: 'Premisa' });
        if (oc.setup) pares.push({ txt: oc.setup, rol: 'Preparación' });
      }
      String(b.punchlines || '').split('\n').forEach(function (l) {
        l = l.trim();
        if (l) pares.push({ txt: l, rol: 'Remate' });
      });
      String(b.tags || '').split('\n').forEach(function (l) {
        l = l.trim();
        if (l) pares.push({ txt: l, rol: 'Tag' });
      });
    }
    return pares;
  }
  function anclajeImportado(txtIns, pares) {
    var ps = String(txtIns || '').split(/\n\s*\n/).map(function (x) { return x.trim(); }).filter(Boolean);
    var mapa = { setup: 'Preparación', actout: 'Acting', pausa: 'Nota escénica' };
    return ps.map(function (pp, i) {
      var np = normParrafo(pp);
      var rol = '';
      for (var k = 0; k < (pares || []).length; k++) {
        var nt = normParrafo(pares[k].txt);
        if (nt && (np === nt || np.indexOf(nt) !== -1 || nt.indexOf(np) !== -1)) { rol = pares[k].rol; break; }
      }
      if (!rol && window.ANALYSIS && window.ANALYSIS.sugerirTipo) {
        var key = window.ANALYSIS.sugerirTipo(pp, i, ps.length);
        rol = key ? (mapa[key] || ((window.ANALYSIS.TIPOS.filter(function (x) { return x.key === key; })[0] || {}).nombre || '')) : '';
      }
      return rol ? { t: pp, r: rol } : null;
    }).filter(Boolean);
  }
  N.anclajeImportado = anclajeImportado;

  function materialChipsHTML() {
    var items = materialItems();
    if (!items.length) return '<p class="muted">A\u00fan no hay material en el cuaderno (ideas, chistes, bits): aparecer\u00e1n aqu\u00ed para insertarlos con un clic donde tengas el cursor.</p>';
    return items.map(function (it, i) {
      return '<button type="button" class="bloque-chip" data-mat="' + i + '" title="' + UTIL.esc(it.titulo || '') + '">' +
        '<span class="bloque-tipo">' + it.tipo + '</span> ' + UTIL.esc(String(it.titulo || it.txt).slice(0, 70)) + '</button>';
    }).join('');
  }
  /* ================= Banco de ideas ================= */
  N.renderIdeas = function (view, actions) {
    view.classList.add('nb-flex');
    var filtroOrdenIdea = 'recientes';
    var verArchIdea = false;
    view.innerHTML = '<header class="page-head"><p class="page-kicker">Cuaderno</p><h2>Banco de ideas</h2>' +
      '<p class="page-sub">Captura temas, observaciones, opiniones y ángulos. Una idea bien anotada hoy es un bit dentro de tres meses.</p></header>' +
      '<section class="nb-list nb-list-top"><h3>Mis ideas (<span id="idea-count">0</span>)</h3>' +
      '<div class="nb-toolbar no-print"><label class="nb-buscar">Buscar <input id="idea-q" type="search" placeholder="título, tema, observación…" autocomplete="off"></label>' +
      '<label class="nb-estado">Estado <select id="idea-f-estado"><option value="">Todos</option>' +
      ESTADOS.map(function (e) { return '<option>' + e + '</option>'; }).join('') +
      '</select></label>' + ordenSelectHTML('idea-orden', filtroOrdenIdea) +
      '<button type="button" class="btn btn-sm btn-ghost" id="idea-arch-btn"></button><div id="idea-filtro" class="filtro-etq"></div></div>' +
      '<details class="nb-form-crear nb-gestion"><summary>Gestionar etiquetas del cuaderno (renombrar o eliminar)</summary><div id="idea-gestion"></div></details>' +
      '<section class="nb-form"><details class="nb-form-crear"><summary>+ Añadir una idea nueva</summary>' +
      '<details class="nb-ejemplos"><summary>¿Cómo se escribe una buena idea? Ver ejemplos</summary><div class="section-body"><ul class="compact">' +
      '<li><strong>Observación (hecho real):</strong> «Mi madre guarda los cupones de la lotería en un tarro de galletas marcado «té»».</li>' +
      '<li><strong>Opinión con tensión:</strong> «No ahorra: compite, y su contrincante es el azar».</li>' +
      '<li><strong>Ángulo inesperado:</strong> «Contarlo como una retransmisión deportiva de la liga de cupones».</li>' +
      '<li>Regla (Carter): materia prima = hecho real + tu postura. Sin opinión, solo hay información.</li>' +
      '</ul></div></details>' +
      '<div class="form-grid"><label>T\u00edtulo<input id="idea-titulo" type="text" placeholder="Mi madre y los cupones"></label></div>' +
      '<label>Idea original' + nanardTip('Copia la idea tal como te llegó, sin pulir: aquí capturas materia prima.', 'Hoy vi a un señor discutir con un cajero automático. En voz alta.') + '<textarea id="idea-idea" rows="3"></textarea></label>' +
      '<details class="nb-form-mas"><summary>M\u00e1s campos (tema, observaci\u00f3n, opini\u00f3n, \u00e1ngulo, estado, etiquetas, persona)</summary>' +
      '<label>Tema<input id="idea-tema" type="text" placeholder="Familia, dinero, vecinos…"></label>' +
      '<div class="form-grid">' +
      '<label>Observación' + nanardTip('El hecho real y concreto: quién, dónde, qué hizo (Carter).', 'Mi madre guarda cupones de lotería desde 1998.') + '<textarea id="idea-obs" rows="2"></textarea></label>' +
      '<label>Opinión' + nanardTip('Tu postura con tensión: lo que defiendes aunque moleste.', 'Guardar cupones no es ahorro: es no aceptar que el dinero se acaba.') + '<textarea id="idea-opinion" rows="2"></textarea></label>' +
      '</div>' +
      '<label>Ángulo' + nanardTip('La puerta de entrada inesperada: desde dónde lo contarás.', 'En mi familia se heredan… cupones.') + '<textarea id="idea-angulo" rows="2"></textarea></label>' +
      anguloEjemplosHTML('idea-angulo') +
      '<div class="form-grid">' +
      '<label>Estado' + selectEstadosId('idea-estado', 'Idea') + '</label>' +
      '<label>Etiquetas (separadas por coma)<input id="idea-etiquetas" type="text" list="etq-datalist" placeholder="familia, dinero"></label>' +
      '</div>' +
      sugerenciasEtq('idea-etiquetas') + etqDatalist() +
      '<div class="form-grid">' +
      '<label>Persona escénica que la viviría' + selectPersonas('idea-persona', '') + '</label>' +
      '</div>' +
      '<div id="idea-persona-info"></div>' +
      '</details>' +
      window.NANARD.box('Antes de guardar: la idea no se juzga al entrar, se juzga al reescribir. Y si ya sabes quién la cuenta (tu persona escénica), elígela: el ángulo sale solo.') +
      '<button type="button" class="btn" data-idea-add data-principal>Guardar idea</button></details></section>' +
      '<div id="ideas-list"></div></section>';

    var list = view.querySelector('#ideas-list');
    var filtroIdea = '';
    var filtroQIdea = '';
    var filtroEstadoIdea = '';
    function refresh() {
      var todasIdea = pasaFiltro(STORE.data.ideas, filtroIdea).filter(function (it) {
        if (filtroEstadoIdea && it.estado !== filtroEstadoIdea) return false;
        if (filtroQIdea) {
          var blob = normTxt([it.titulo, it.tema, it.idea, it.observacion, it.opinion, it.angulo].join(' '));
          if (blob.indexOf(filtroQIdea) === -1) return false;
        }
        return true;
      });
      var archIdea = todasIdea.filter(function (it) { return it.estado === 'Archivado'; }).length;
      var ideas = ordenarLista(tapaArchivados(todasIdea, verArchIdea, filtroEstadoIdea), filtroOrdenIdea, function (x) { return x.titulo; });
      view.querySelector('#idea-count').textContent = ideas.length;
      view.querySelector('#idea-arch-btn').textContent = txtBtnArchivados(verArchIdea, archIdea);
      view.querySelector('#idea-gestion').innerHTML = gestionEtqHTML();
      bindGestionEtq(view, refresh);
      view.querySelector('#idea-filtro').innerHTML = chipsEtiquetas(filtroIdea);
      bindFiltroEtq(view.querySelector('#idea-filtro'), function (e) { filtroIdea = e; }, refresh);
      if (!ideas.length) { list.innerHTML = '<p class="muted">' + ((filtroIdea || filtroQIdea || filtroEstadoIdea) ? 'Ninguna idea coincide con la búsqueda o el filtro.' : 'Todavía no hay ideas. Usa «+ Añadir una idea nueva» de arriba: es tu capturador.') + '</p>'; return; }
      list.innerHTML = ideas.map(function (it) {
        return '<details class="nb-card" data-tipo="idea" data-id="' + it.id + '" data-idea="' + it.id + '">' +
          '<summary><span class="sum-tit">' + UTIL.esc(it.titulo) + '</span><span class="sum-meta">' + listaEstados(it.estado) + ' <small class="muted">' + UTIL.fmtDate(it.modificado) + '</small></span></summary>' +
          '<div class="card-usos">' + chipUsos('idea', it.id) + chipPersona(it.personaId) + '</div>' +
          etqChipsDe(it, true) +
          '<dl class="nb-dl">' +
          (it.tema ? '<div><dt>Tema</dt><dd>' + UTIL.esc(it.tema) + '</dd></div>' : '') +
          (it.idea ? '<div><dt>Idea</dt><dd>' + UTIL.esc(it.idea) + '</dd></div>' : '') +
          (it.observacion ? '<div><dt>Observación</dt><dd>' + UTIL.esc(it.observacion) + '</dd></div>' : '') +
          (it.opinion ? '<div><dt>Opinión</dt><dd>' + UTIL.esc(it.opinion) + '</dd></div>' : '') +
          (it.angulo ? '<div><dt>Ángulo</dt><dd>' + UTIL.esc(it.angulo) + '</dd></div>' : '') +
          '</dl>' +
          '<div class="nb-actions">' +
          '<button type="button" class="btn btn-sm btn-ghost" data-edit>Editar</button>' +
          '<button type="button" class="btn btn-sm btn-ghost" data-evol-ch data-idea="' + it.id + '" title="Abrir Mis chistes con esta idea como origen (evolución idea → chiste)">Evolucionar a chiste</button>' +
          '<button type="button" class="btn btn-sm btn-ghost" data-a-texto>Crear texto a partir de esta idea</button>' +
          '<button type="button" class="btn btn-sm btn-danger" data-del>🗑 Eliminar</button>' +
          '</div>' +
          '<div class="edit-zone" hidden>' +
          '<h5>Edición rápida</h5>' +
          '<div class="form-grid">' +
          '<label>Título<input data-f="titulo" type="text" value="' + UTIL.esc(it.titulo) + '"></label>' +
          '<label>Tema<input data-f="tema" type="text" value="' + UTIL.esc(it.tema) + '"></label>' +
          '</div>' +
          '<label>Idea<textarea data-f="idea" rows="3">' + UTIL.esc(it.idea) + '</textarea></label>' +
          '<div class="form-grid">' +
          '<label>Observación<textarea data-f="observacion" rows="2">' + UTIL.esc(it.observacion) + '</textarea></label>' +
          '<label>Opinión<textarea data-f="opinion" rows="2">' + UTIL.esc(it.opinion) + '</textarea></label>' +
          '</div>' +
          '<label>Ángulo' + nanardTip('La puerta de entrada inesperada. Pulsa un ejemplo de abajo si te bloqueas.') + '<textarea id="ang-ed-idea-' + it.id + '" data-f="angulo" rows="2">' + UTIL.esc(it.angulo) + '</textarea></label>' +
          anguloEjemplosHTML('ang-ed-idea-' + it.id) +
          '<div class="form-grid">' +
          '<label>Estado' + selectEstados(it.estado) + '</label>' +
          '<label>Etiquetas<input id="etq-ed-idea-' + it.id + '" data-f="etiquetas" type="text" list="etq-datalist" value="' + UTIL.esc((it.etiquetas || []).join(', ')) + '"></label>' +
          sugerenciasEtq('etq-ed-idea-' + it.id) +
          '</div>' +
          '<div class="form-grid"><label>Persona escénica que la viviría' + nanardTip('Si la idea la contará tu persona, elige aquí quién: ángulo y actitud salen de su ficha.') + '<select data-f="personaId">' + (STORE.getPersonas() || []).map(function (per) { return '<option value="' + UTIL.esc(per.id) + '"' + (per.id === it.personaId ? ' selected' : '') + '>' + UTIL.esc(per.nombre) + '</option>'; }).join('') + '</select></label></div>' +
          '<div class="pj-ed-idea-' + it.id + '">' + personaJuegoHTML(it.personaId) + '</div>' +
          '<button type="button" class="btn btn-sm" data-save-edit data-principal>Guardar cambios</button>' +
          '<button type="button" class="btn btn-sm btn-ghost" data-cancel-edit>Cancelar</button>' +
          '</div></details>';
      }).join('');

      list.querySelectorAll('.nb-card').forEach(function (card) {
        var id = card.getAttribute('data-idea');
        var editZone = card.querySelector('.edit-zone');
        card.querySelector('[data-edit]').addEventListener('click', function () { editZone.hidden = !editZone.hidden; });
        card.querySelector('[data-cancel-edit]').addEventListener('click', function () { editZone.hidden = true; });
        card.querySelector('[data-f="personaId"]').addEventListener('change', function (e) {
          var pj = card.querySelector('[class*="pj-ed-idea-"]');
          if (pj) pj.innerHTML = personaJuegoHTML(e.target.value);
        });
        card.querySelector('[data-save-edit]').addEventListener('click', function () {
          var campos = {};
          card.querySelectorAll('[data-f]').forEach(function (el) {
            campos[el.getAttribute('data-f')] = el.value;
          });
          campos.etiquetas = campos.etiquetas.split(',').map(function (s) { return s.trim(); }).filter(Boolean);
          if (!campos.titulo.trim()) { UTIL.toast('El título no puede estar vacío.', 'err'); return; }
          STORE.updateIdea(id, campos);
          refresh();
          UTIL.toast('Idea actualizada.');
        });
        card.querySelector('[data-del]').addEventListener('click', function () {
          if (window.confirm('¿Eliminar esta idea definitivamente?')) { STORE.deleteIdea(id); refresh(); UTIL.toast('Idea eliminada.'); }
        });
        card.querySelector('[data-a-texto]').addEventListener('click', function () {
          var it = STORE.data.ideas.find(function (x) { return x.id === id; });
          if (!it) return;
          var partes = [];
          if (it.idea || it.observacion) partes.push({ txt: it.idea || it.observacion, rol: 'Observación' });
          if (it.opinion) partes.push({ txt: 'Mi opinión: ' + it.opinion, rol: 'Premisa' });
          var t = STORE.addTexto({
            titulo: it.titulo,
            contenido: partes.map(function (p) { return p.txt; }).join('\n\n'),
            ideaId: id,
            estructuraAnclada: estructuraDesdePartes(partes)
          });
          window.location.hash = '#/texto/' + t.id;
        });
        card.querySelector('[data-evol-ch]').addEventListener('click', function () {
          window.location.hash = '#/chistes/origen-' + id;
        });
      });
      bindEtqItem(list, refresh);
      bindSugerenciasEtq(list);
      bindTecnicaPicker(list);
      bindAnguloEjemplos(list);
      refrescarSugerencias(view);
    }

    bindAnguloEjemplos(view);

    view.querySelector('#idea-persona').addEventListener('change', function (e) {
      view.querySelector('#idea-persona-info').innerHTML = e.target.value ? personaJuegoHTML(e.target.value) : '';
    });
    view.querySelector('[data-idea-add]').addEventListener('click', function () {
      var titulo = view.querySelector('#idea-titulo').value.trim();
      if (!titulo) { UTIL.toast('Ponle al menos un título a la idea.', 'err'); return; }
      STORE.addIdea({
        titulo: titulo,
        tema: view.querySelector('#idea-tema').value,
        idea: view.querySelector('#idea-idea').value,
        observacion: view.querySelector('#idea-obs').value,
        opinion: view.querySelector('#idea-opinion').value,
        angulo: view.querySelector('#idea-angulo').value,
        estado: view.querySelector('#idea-estado').value,
        personaId: view.querySelector('#idea-persona').value,
        etiquetas: view.querySelector('#idea-etiquetas').value.split(',').map(function (s) { return s.trim(); }).filter(Boolean)
      });
      ['idea-titulo', 'idea-tema', 'idea-idea', 'idea-obs', 'idea-opinion', 'idea-angulo', 'idea-etiquetas'].forEach(function (i) { view.querySelector('#' + i).value = ''; });
      view.querySelector('#idea-persona-info').innerHTML = '';
      refresh();
      window.scrollTo(0, 0);
      UTIL.toast('Idea guardada en el banco. La tienes arriba de la lista.');
      if (window.APP) window.APP.refreshProgress();
    });

    view.querySelector('#idea-q').addEventListener('input', UTIL.debounce(function (e) {
      filtroQIdea = normTxt(e.target.value.trim());
      refresh();
    }, 150));
    view.querySelector('#idea-f-estado').addEventListener('change', function (e) {
      filtroEstadoIdea = e.target.value;
      refresh();
    });
    view.querySelector('#idea-orden').addEventListener('change', function (e) {
      filtroOrdenIdea = e.target.value;
      refresh();
    });
    view.querySelector('#idea-arch-btn').addEventListener('click', function () {
      verArchIdea = !verArchIdea;
      refresh();
    });
    bindSugerenciasEtq(view);
    bindTecnicaPicker(view);
    refresh();
    if (window.EXPORTER) window.EXPORTER.mount(actions, { type: 'cuaderno-seccion', titulo: 'Banco de ideas' });
  };

  /* ================= Banco de chistes ================= */
  function refrescarEvolucion(view) {
    var box = view.querySelector('#ch-evolucion');
    if (!box || box.hidden) return;
    var campos = [
      { id: 'ch-premisa', nom: 'Premisa' },
      { id: 'ch-setup', nom: 'Setup' },
      { id: 'ch-punch', nom: 'Remate' },
      { id: 'ch-tags', nom: 'Tags' },
      { id: 'ch-tecnica', nom: 'Técnica' },
      { id: 'ch-persona', nom: 'Persona' }
    ];
    var faltan = [];
    var items = campos.map(function (c) {
      var v = view.querySelector('#' + c.id).value.trim();
      if (!v) faltan.push(c.nom);
      return '<span class="chip ' + (v ? 'evol-ok' : 'evol-pend') + '">' + (v ? '✓ ' : '· ') + c.nom + '</span>';
    });
    box.innerHTML = '<p class="muted">Evolución de la idea a chiste:</p><div class="evolucion-chips">' + items.join('') + '</div>' +
      (faltan.length ? '<p class="muted">Falta por completar: ' + faltan.join(', ') + '. Puedes guardar igual: el chiste quedará en desarrollo y podrás terminarlo después.</p>' : '<p class="muted">Chiste completo: todo listo para escena.</p>');
  }

  N.renderChistes = function (view, actions, arg) {
    view.classList.add('nb-flex');
    var filtroOrdenCh = 'recientes';
    var verArchCh = false;
    view.innerHTML = '<header class="page-head"><p class="page-kicker">Cuaderno</p><h2>Mis chistes</h2>' +
      '<p class="page-sub">Estructura cada chiste: premisa, preparación (setup), remate (punchline) y tags. La técnica elegida queda anotada para reutilizarla.</p></header>' +
      '<section class="nb-list"><h3>Mis chistes (<span id="ch-count">0</span>)</h3>' +
      '<div class="nb-toolbar no-print"><label class="nb-buscar">Buscar <input id="ch-q" type="search" placeholder="premisa, remate, técnica…" autocomplete="off"></label>' +
      '<label class="nb-estado">Estado <select id="ch-f-estado"><option value="">Todos</option>' +
      ESTADOS.map(function (e) { return '<option>' + e + '</option>'; }).join('') +
      '</select></label>' + ordenSelectHTML('ch-orden', filtroOrdenCh) +
      '<button type="button" class="btn btn-sm btn-ghost" id="ch-arch-btn"></button><div id="ch-filtro" class="filtro-etq"></div></div>' +
      '<section class="nb-form nb-form-top"><details class="nb-form-crear"><summary>+ Añadir un chiste</summary>' +
      '<h3 class="nb-crear-titulo">Nuevo chiste</h3>' +
      '<div id="ch-origen-aviso"></div>' +
      window.NANARD.box('Un chiste es una idea que ha evolucionado. Elige primero su origen: si nace de una idea de tu banco, verás qué te falta para completar la evolución idea → chiste.') +
      '<fieldset class="origen-box" id="ch-origen-fs"><legend>0 · ¿De dónde viene este chiste?</legend>' +
      '<div class="radio-row">' +
      '<label><input type="radio" name="ch-origen-tipo" value="existente"> De una idea de mi banco</label>' +
      '<label><input type="radio" name="ch-origen-tipo" value="nueva"> De una idea nueva (se guarda también en el banco)</label>' +
      '<label><input type="radio" name="ch-origen-tipo" value="libre" checked> Chiste libre</label>' +
      '</div>' +
      '<div id="ch-origen-existente" hidden><label>Idea origen' + selectOrigenIdeas('ch-origen', '') + '</label><div id="ch-idea-info"></div><div id="ch-evolucion" hidden></div></div>' +
      '<div id="ch-origen-nueva" hidden>' +
      '<div class="form-grid"><label>Título de la idea' + nanardTip('Vacío = se usa la premisa como título.') + '<input id="ch-idea-titulo" type="text"></label>' +
      '<label>Tema' + nanardTip('El cajón del banco: familia, trabajo, dinero… Sirve para filtrar.', 'familia') + '<input id="ch-idea-tema" type="text"></label></div>' +
      '<label>La idea' + nanardTip('El hecho tal como te llegó; se guarda también en el banco, sin pulir.') + '<textarea id="ch-idea-texto" rows="2"></textarea></label>' +
      '<label>Observación' + nanardTip('Qué viste exactamente: quién, dónde, qué hizo.', 'Mi madre, en la cocina, guardando un cupón caducado.') + '<textarea id="ch-idea-obs" rows="2"></textarea></label>' +
      '<label>Opinión' + nanardTip('Lo que piensas de verdad, con tensión. De aquí sale la premisa.') + '<textarea id="ch-idea-opinion" rows="2"></textarea></label>' +
      '</div></fieldset>' +
      '<fieldset class="origen-box sub"><legend>1 \u00b7 La persona esc\u00e9nica que lo dice</legend>' +
      '<div class="form-grid"><label>Persona esc\u00e9nica que lo dice' + nanardTip('Elige primero: su actitud decide C\u00d3MO se cuenta el setup y el remate.', 'Actitud ir\u00f3nica: cuenta la escena sin opinar hasta el remate.') + selectPersonas('ch-persona', '') + '</label></div>' +
      '<div id="ch-persona-info"></div>' +
      '</fieldset>' +
      '<fieldset class="origen-box sub"><legend>2 \u00b7 De la idea al chiste</legend>' +
      '<label>Premisa' + nanardTip('Tu opini\u00f3n con tensi\u00f3n, sacada de la Opini\u00f3n de la idea. No es el chiste: es lo que defiendes.', 'Guardar cosas caducadas es negarse a despedirse.') + '<textarea id="ch-premisa" rows="2"></textarea></label>' +
      '<label>Preparaci\u00f3n (setup)' + nanardTip('Cuenta la escena de la Observaci\u00f3n creando expectativa; cada palabra extra adelanta el remate.', 'Mi madre guarda cupones de 1998. Los tiene ordenados por a\u00f1o.') + '<textarea id="ch-setup" rows="2"></textarea></label>' +
      '<label>Remate (punchline)' + nanardTip('La sorpresa que rompe la expectativa; su palabra va al final.', '\u2026y el d\u00eda que gan\u00f3, el cup\u00f3n estaba caducado.') + '<textarea id="ch-punch" rows="2"></textarea></label>' +
      '</fieldset>' +
      '<fieldset class="origen-box sub"><legend>3 \u00b7 Remates extra y t\u00e9cnica</legend>' +
      '<div class="form-grid">' +
      '<label>Tags (remates extra)' + nanardTip('M\u00e1s remates sobre la MISMA sorpresa: aprieta, no cambies de tema.', 'Y sigui\u00f3 guard\u00e1ndolo. \u00abPor si acaso\u00bb.') + '<textarea id="ch-tags" rows="2"></textarea></label>' +
      '<label>T\u00e9cnica utilizada<input id="ch-tecnica" type="text" list="tecnicas-dl" placeholder="Elige de la lista o escribe la tuya"></label>' +
      '</div>' + tecnicaDatalist() + tecnicaPickerHTML('ch-tecnica', 'ch-tec-help') +
      '</fieldset>' +
      '<fieldset class="origen-box sub"><legend>4 \u00b7 Estado, notas y etiquetas</legend>' +
      '<div class="form-grid">' +
      '<label>Estado' + selectEstadosId('ch-estado', 'En desarrollo') + '</label>' +
      '<label>Notas' + nanardTip('L\u00e9elo en voz alta y anota d\u00f3nde te trabas: ah\u00ed trabas al p\u00fablico tambi\u00e9n.') + '<textarea id="ch-notas" rows="2"></textarea></label>' +
      '</div>' +
      '<div class="form-grid"><label>Etiquetas (reutilizables)' + etqInput('ch-etq', '') + '</label></div>' +
      sugerenciasEtq('ch-etq') + etqDatalist() +
      '<button type="button" class="btn" data-ch-add data-principal>Guardar chiste</button>' +
      '</fieldset>' +
      '</details></section>' +
      '<div id="chistes-list"></div></section>';

    var list = view.querySelector('#chistes-list');
    var filtroCh = '';
    var filtroQCh = '';
    var filtroEstadoCh = '';
    var mHijCh = /^hijos-idea-(.+)$/.exec(arg || '');
    var filtroHijosCh = mHijCh ? mHijCh[1] : '';
    function refresh() {
      var todasCh = pasaFiltro(STORE.data.chistes, filtroCh).filter(function (c) {
        if (filtroEstadoCh && c.estado !== filtroEstadoCh) return false;
        if (filtroHijosCh && c.origenIdea !== filtroHijosCh) return false;
        if (filtroQCh) {
          var blob = normTxt([c.premisa, c.setup, c.punchline, c.tags, c.tecnica, c.notas].join(' '));
          if (blob.indexOf(filtroQCh) === -1) return false;
        }
        return true;
      });
      var archCh = todasCh.filter(function (c) { return c.estado === 'Archivado'; }).length;
      var cs = ordenarLista(tapaArchivados(todasCh, verArchCh, filtroEstadoCh), filtroOrdenCh, function (x) { return x.premisa; });
      var hayFiltroCh = !!filtroCh || !!filtroQCh || !!filtroEstadoCh || !!filtroHijosCh;
      view.querySelector('#ch-filtro').innerHTML = chipHijos(filtroHijosCh, 'ideas') + chipsEtiquetas(filtroCh);
      bindFiltroEtq(view.querySelector('#ch-filtro'), function (e) { filtroCh = e; }, refresh);
      var qhCh = view.querySelector('#ch-filtro [data-quit-hijos]');
      if (qhCh) qhCh.addEventListener('click', function () { filtroHijosCh = ''; refresh(); });
      view.querySelector('#ch-count').textContent = cs.length;
      view.querySelector('#ch-arch-btn').textContent = txtBtnArchivados(verArchCh, archCh);
      if (!cs.length) { list.innerHTML = '<p class="muted">' + (hayFiltroCh ? 'Ningún chiste coincide con la búsqueda o el filtro.' : 'Nada guardado aún. Abre «+ Añadir un chiste» arriba, o trae aquí los resultados del módulo de mecanismos.') + '</p>'; return; }
      list.innerHTML = cs.map(function (c) {
        return '<details class="nb-card" data-tipo="chiste" data-id="' + c.id + '" data-ch="' + c.id + '" data-origen="' + UTIL.esc(c.origenIdea || '') + '">' +
          '<summary><span class="sum-tit">' + (UTIL.esc(c.premisa.slice(0, 60)) || 'Chiste') + (c.premisa.length > 60 ? '…' : '') + '</span><span class="sum-meta">' + listaEstados(c.estado) + ' <small class="muted">' + UTIL.fmtDate(c.modificado) + '</small></span></summary>' +
          '<div class="card-usos">' + chipOrigen('idea', c.origenIdea, 'idea') + chipPersona(c.personaId) + chipUsos('chiste', c.id) + '</div>' +
          etqChipsDe(c, true) +
          '<dl class="nb-dl">' +
          '<div><dt>Premisa</dt><dd>' + UTIL.esc(c.premisa) + '</dd></div>' +
          '<div><dt>Setup</dt><dd>' + UTIL.esc(c.setup) + '</dd></div>' +
          '<div><dt>Punchline</dt><dd><strong>' + UTIL.esc(c.punchline) + '</strong></dd></div>' +
          (c.tags ? '<div><dt>Tags</dt><dd>' + UTIL.esc(c.tags) + '</dd></div>' : '') +
          (c.tecnica ? '<div><dt>Técnica</dt><dd>' + UTIL.esc(c.tecnica) + '</dd></div>' : '') +
          (c.notas ? '<div><dt>Notas</dt><dd>' + UTIL.esc(c.notas) + '</dd></div>' : '') +
          '</dl>' +
          '<div class="nb-actions">' +
          '<button type="button" class="btn btn-sm btn-ghost" data-edit>Editar</button>' +
          '<button type="button" class="btn btn-sm btn-ghost" data-evol-bit data-ch="' + c.id + '" title="Importar este chiste en un bit nuevo (escalera y puentes)">Importar en un bit nuevo</button>' +
          '<button type="button" class="btn btn-sm btn-ghost" data-a-texto>Abrir como texto</button>' +
          '<button type="button" class="btn btn-sm btn-danger" data-del>🗑 Eliminar</button>' +
          '</div>' +
          '<div class="edit-zone" hidden>' +
          '<h5>Edición rápida</h5>' +
          '<div class="form-grid">' +
          '<label>Estado<select data-f="estado">' + ESTADOS.map(function (e) { return '<option' + (e === c.estado ? ' selected' : '') + '>' + e + '</option>'; }).join('') + '</select></label>' +
          '<label>Persona escénica que lo dice' + nanardTip('Su actitud decide CÓMO se cuenta el setup y el remate.') + '<select data-f="personaId">' + (STORE.getPersonas() || []).map(function (per) { return '<option value="' + UTIL.esc(per.id) + '"' + (per.id === c.personaId ? ' selected' : '') + '>' + UTIL.esc(per.nombre) + '</option>'; }).join('') + '</select></label>' +
          '</div>' +
          '<label>Premisa' + nanardTip('Tu opinión con tensión. No es el chiste: es lo que defiendes.') + '<textarea data-f="premisa" rows="2">' + UTIL.esc(c.premisa) + '</textarea></label>' +
          '<label>Preparación (setup)' + nanardTip('Cuenta la escena creando expectativa; cada palabra extra adelanta el remate.') + '<textarea data-f="setup" rows="2">' + UTIL.esc(c.setup) + '</textarea></label>' +
          '<label>Remate (punchline)' + nanardTip('La sorpresa que rompe la expectativa; su palabra va al final.') + '<textarea data-f="punchline" rows="2">' + UTIL.esc(c.punchline) + '</textarea></label>' +
          '<div class="form-grid">' +
          '<label>Tags (remates extra)' + nanardTip('Más remates sobre la MISMA sorpresa: aprieta, no cambies de tema.') + '<textarea data-f="tags" rows="2">' + UTIL.esc(c.tags) + '</textarea></label>' +
          '<label>Técnica utilizada<input data-f="tecnica" type="text" list="tecnicas-dl" value="' + UTIL.esc(c.tecnica) + '"></label>' +
          '</div>' +
          '<div class="form-grid">' +
          '<label>Notas' + nanardTip('Léelo en voz alta y anota dónde te trabas: ahí trabas al público también.') + '<textarea data-f="notas" rows="2">' + UTIL.esc(c.notas) + '</textarea></label>' +
          '</div>' +
          '<div class="form-grid"><label>Etiquetas<input id="etq-ed-ch-' + c.id + '" data-f="etiquetas" type="text" list="etq-datalist" value="' + UTIL.esc(etqDe(c).join(', ')) + '"></label>' +
          sugerenciasEtq('etq-ed-ch-' + c.id) +
          '</div>' +
          '<button type="button" class="btn btn-sm" data-save-edit data-principal>Guardar cambios</button>' +
          '<button type="button" class="btn btn-sm btn-ghost" data-save-new>Guardar como nuevo chiste</button>' +
          '<button type="button" class="btn btn-sm btn-ghost" data-cancel-edit>Cancelar</button>' +
          '</div></details>';
      }).join('');

      list.querySelectorAll('.nb-card').forEach(function (card) {
        var id = card.getAttribute('data-ch');
        var editZone = card.querySelector('.edit-zone');
        card.querySelector('[data-edit]').addEventListener('click', function () { editZone.hidden = !editZone.hidden; });
        card.querySelector('[data-cancel-edit]').addEventListener('click', function () { editZone.hidden = true; });
        card.querySelector('[data-save-edit]').addEventListener('click', function () {
          var campos = {};
          card.querySelectorAll('[data-f]').forEach(function (el) { campos[el.getAttribute('data-f')] = el.value; });
          if (!String(campos.premisa || '').trim() && !String(campos.setup || '').trim() && !String(campos.punchline || '').trim()) { UTIL.toast('Escribe al menos la premisa, el setup o el remate.', 'err'); return; }
          campos.etiquetas = String(campos.etiquetas || '').split(',').map(function (s) { return s.trim(); }).filter(Boolean);
          STORE.updateChiste(id, campos);
          refresh();
          UTIL.toast('Chiste actualizado.');
        });
        card.querySelector('[data-save-new]').addEventListener('click', function () {
          var campos = {};
          card.querySelectorAll('[data-f]').forEach(function (el) { campos[el.getAttribute('data-f')] = el.value; });
          if (!String(campos.premisa || '').trim() && !String(campos.setup || '').trim() && !String(campos.punchline || '').trim()) { UTIL.toast('Escribe al menos la premisa, el setup o el remate.', 'err'); return; }
          campos.etiquetas = String(campos.etiquetas || '').split(',').map(function (s) { return s.trim(); }).filter(Boolean);
          var original = STORE.data.chistes.filter(function (x) { return x.id === id; })[0];
          campos.origenIdea = original ? (original.origenIdea || '') : '';
          STORE.addChiste(campos);
          refresh();
          UTIL.toast('Guardado como un chiste nuevo: el original no cambia.');
          if (window.APP) window.APP.refreshProgress();
        });
        card.querySelector('[data-evol-bit]').addEventListener('click', function () {
          window.location.hash = '#/bits/origen-' + id;
        });
        card.querySelector('[data-del]').addEventListener('click', function () {
          if (window.confirm('¿Eliminar este chiste definitivamente?')) { STORE.deleteChiste(id); refresh(); }
        });
        card.querySelector('[data-a-texto]').addEventListener('click', function () {
          var c = STORE.data.chistes.find(function (x) { return x.id === id; });
          if (!c) return;
          var partes = [];
          if (c.premisa) partes.push({ txt: c.premisa, rol: 'Premisa' });
          if (c.setup || c.punchline) partes.push({ txt: [c.setup, c.punchline].filter(Boolean).join('\n'), rol: c.punchline ? 'Remate' : 'Preparación' });
          if (c.tags) partes.push({ txt: 'Tag: ' + c.tags, rol: 'Tag' });
          if (c.notas) partes.push({ txt: c.notas, rol: 'Nota escénica' });
          var t = STORE.addTexto({
            titulo: c.premisa ? c.premisa.slice(0, 60) : 'Chiste',
            contenido: partes.map(function (p) { return p.txt; }).join('\n\n'),
            estado: c.estado,
            personaId: c.personaId || '',
            estructuraAnclada: estructuraDesdePartes(partes)
          });
          window.location.hash = '#/texto/' + t.id;
        });
      });
      bindEtqItem(list, refresh);
      bindSugerenciasEtq(list);
      bindTecnicaPicker(list);
      refrescarSugerencias(view);
    }

    view.querySelectorAll('[name="ch-origen-tipo"]').forEach(function (r) {
      r.addEventListener('change', function () {
        if (!r.checked) return;
        var v = r.value;
        view.querySelector('#ch-origen-existente').hidden = v !== 'existente';
        view.querySelector('#ch-origen-nueva').hidden = v !== 'nueva';
        var ev = view.querySelector('#ch-evolucion');
        if (ev) ev.hidden = v !== 'existente';
      });
    });
    view.querySelector('#ch-origen').addEventListener('change', function (e) {
      var id = e.target.value;
      var ev = view.querySelector('#ch-evolucion');
      if (!id) { ev.hidden = true; view.querySelector('#ch-idea-info').innerHTML = ''; return; }
      var it = STORE.data.ideas.filter(function (x) { return x.id === id; })[0];
      if (!it) return;
      var pr = view.querySelector('#ch-premisa');
      if (!pr.value.trim()) pr.value = it.opinion || it.idea || '';
      var etq = view.querySelector('#ch-etq');
      if (!etq.value.trim() && (it.etiquetas || []).length) etq.value = it.etiquetas.join(', ');
      view.querySelector('#ch-idea-info').innerHTML = ideaInfoHTML(it);
      ev.hidden = false;
      if (it.personaId && !view.querySelector('#ch-persona').value) {
        view.querySelector('#ch-persona').value = it.personaId;
        view.querySelector('#ch-persona-info').innerHTML = personaJuegoHTML(it.personaId);
      }
      refrescarEvolucion(view);
    });
    ['ch-premisa', 'ch-setup', 'ch-punch', 'ch-tags', 'ch-tecnica'].forEach(function (i) {
      view.querySelector('#' + i).addEventListener('input', function () { refrescarEvolucion(view); });
    });
    view.querySelector('#ch-q').addEventListener('input', UTIL.debounce(function (e) {
      filtroQCh = normTxt(e.target.value.trim());
      refresh();
    }, 150));
    view.querySelector('#ch-f-estado').addEventListener('change', function (e) {
      filtroEstadoCh = e.target.value;
      refresh();
    });
    view.querySelector('#ch-orden').addEventListener('change', function (e) {
      filtroOrdenCh = e.target.value;
      refresh();
    });
    view.querySelector('#ch-arch-btn').addEventListener('click', function () {
      verArchCh = !verArchCh;
      refresh();
    });
    bindSugerenciasEtq(view);
    bindTecnicaPicker(view);

    view.querySelector('#ch-persona').addEventListener('change', function (e) {
      view.querySelector('#ch-persona-info').innerHTML = e.target.value ? personaJuegoHTML(e.target.value) : '';
    });
    view.querySelector('[data-ch-add]').addEventListener('click', function () {
      var p = view.querySelector('#ch-premisa').value.trim();
      var s = view.querySelector('#ch-setup').value.trim();
      var pu = view.querySelector('#ch-punch').value.trim();
      if (!p && !s && !pu) { UTIL.toast('Escribe al menos la premisa, el setup o el remate.', 'err'); return; }
      var tipoOr = (view.querySelector('[name="ch-origen-tipo"]:checked') || {}).value || 'libre';
      var origen = '';
      var etiquetas = etqDe({ etiquetas: view.querySelector('#ch-etq').value });
      if (tipoOr === 'nueva') {
        var nueva = STORE.addIdea({
          titulo: view.querySelector('#ch-idea-titulo').value.trim() || p || pu || 'Idea nueva',
          tema: view.querySelector('#ch-idea-tema').value,
          idea: view.querySelector('#ch-idea-texto').value,
          observacion: view.querySelector('#ch-idea-obs').value,
          opinion: p,
          angulo: '',
          etiquetas: etiquetas
        });
        origen = nueva.id;
      } else if (tipoOr === 'existente') {
        origen = view.querySelector('#ch-origen').value;
      }
      var faltan = [];
      if (!p) faltan.push('premisa');
      if (!s) faltan.push('setup');
      if (!pu) faltan.push('remate');
      if (!view.querySelector('#ch-tags').value.trim()) faltan.push('tags');
      STORE.addChiste({
        premisa: p, setup: view.querySelector('#ch-setup').value, punchline: pu,
        tags: view.querySelector('#ch-tags').value, tecnica: view.querySelector('#ch-tecnica').value,
        estado: view.querySelector('#ch-estado').value, notas: view.querySelector('#ch-notas').value,
        etiquetas: etiquetas, origenIdea: origen, personaId: view.querySelector('#ch-persona').value
      });
      ['ch-premisa', 'ch-setup', 'ch-punch', 'ch-tags', 'ch-tecnica', 'ch-notas', 'ch-etq', 'ch-idea-titulo', 'ch-idea-tema', 'ch-idea-texto', 'ch-idea-obs', 'ch-idea-opinion'].forEach(function (i) { view.querySelector('#' + i).value = ''; });
      refresh();
      window.scrollTo(0, 0);
      var msg = 'Chiste guardado.';
      if (tipoOr === 'nueva') msg = 'Chiste guardado y también la idea nueva en el banco.';
      if (faltan.length) msg += ' Pendiente por completar: ' + faltan.join(', ') + '.';
      UTIL.toast(msg);
      if (window.APP) window.APP.refreshProgress();
    });

    var mOr = /^origen-(.+)$/.exec(arg || '');
    if (mOr) {
      var ideaOr = STORE.data.ideas.filter(function (x) { return x.id === mOr[1]; })[0];
      if (ideaOr) {
        var detOr = view.querySelector('.nb-form-crear');
        if (detOr) detOr.open = true;
        var rEx = view.querySelector('[name="ch-origen-tipo"][value="existente"]');
        if (rEx) { rEx.checked = true; rEx.dispatchEvent(new Event('change')); }
        var selOr = view.querySelector('#ch-origen');
        if (selOr) { selOr.value = ideaOr.id; selOr.dispatchEvent(new Event('change')); }
        var avOr = view.querySelector('#ch-origen-aviso');
        if (avOr) avOr.innerHTML = window.NANARD.box('Est\u00e1s evolucionando la idea \u00ab' + UTIL.esc(ideaOr.titulo || ideaOr.idea || 'sin t\u00edtulo') + '\u00bb: completa premisa, setup y remate. Nada se guarda hasta pulsar Guardar chiste.');
        if (detOr && detOr.scrollIntoView) detOr.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }

    refresh();
    if (window.EXPORTER) window.EXPORTER.mount(actions, { type: 'cuaderno-seccion', titulo: 'Banco de chistes' });
  };

  /* ================= Biblioteca de bits ================= */
  function bitFuentesHTML() {
    var cs = STORE.data.chistes || [];
    if (!cs.length) return '<p class="muted">Aún no tienes chistes: crea alguno en Mis chistes y podrás importarlo aquí.</p>';
    return cs.map(function (c) {
      return '<details class="bit-src"><summary>' + UTIL.esc((c.premisa || 'Chiste').slice(0, 70)) + '</summary>' +
        '<div class="bit-src-body">' +
        '<dl class="nb-dl">' +
        (c.premisa ? '<div><dt>Premisa</dt><dd>' + UTIL.esc(c.premisa) + '</dd></div>' : '') +
        (c.setup ? '<div><dt>Setup</dt><dd>' + UTIL.esc(c.setup) + '</dd></div>' : '') +
        (c.punchline ? '<div><dt>Punchline</dt><dd><strong>' + UTIL.esc(c.punchline) + '</strong></dd></div>' : '') +
        (c.tags ? '<div><dt>Tags</dt><dd>' + UTIL.esc(c.tags) + '</dd></div>' : '') +
        '</dl>' +
        '<div class="radio-row">' +
        '<label class="check-label"><input type="checkbox" class="bi-premisa" checked> Premisa</label>' +
        '<label class="check-label"><input type="checkbox" class="bi-setup" checked> Setup + remate como texto</label>' +
        '<label class="check-label"><input type="checkbox" class="bi-punch" checked> Punchlines</label>' +
        '<label class="check-label"><input type="checkbox" class="bi-tags" checked> Tags</label>' +
        '</div>' +
        '<button type="button" class="btn btn-sm" data-bit-src-copy="' + c.id + '">+ Añadir a la escalera del bit</button>' +
        '</div></details>';
    }).join('');
  }

  function recorte(s, n) {
    s = String(s || '').replace(/\s+/g, ' ').trim();
    return s.length > n ? s.slice(0, n - 1).replace(/[\s,;:.!?]+$/, '') + '\u2026' : s;
  }
  function palabrasDe(x) {
    return String(x || '').toLowerCase().replace(/[^a-z\u00e1\u00e9\u00ed\u00f3\u00fa\u00fc\u00f1]+/gi, ' ').split(/\s+/).filter(function (w) { return w.length > 3; });
  }
  function palabraPuente(txtA, txtB) {
    var enB = {};
    palabrasDe(txtB).forEach(function (w) { enB[w] = true; });
    return palabrasDe(txtA).filter(function (w) { return enB[w]; })[0] || '';
  }
  function chisteDeSlot(sl) {
    return sl ? (STORE.data.chistes.filter(function (x) { return x.id === sl.id; })[0] || null) : null;
  }
  function ayudaPuenteHTML(sl, sig, i) {
    var a = chisteDeSlot(sl);
    var b = chisteDeSlot(sig);
    var remA = (a && a.punchline) || String(sl.texto || '').split('\n').filter(Boolean).pop() || sl.label;
    var setupB = (b && b.setup) || '';
    var preB = (b && (b.setup || b.premisa)) || sig.label;
    var comun = palabraPuente(remA + ' ' + preB, setupB) || palabraPuente(remA, preB);
    var apertura = setupB ? recorte(setupB, 55) : recorte(preB, 55);
    var ej = 'Tras \u00ab' + recorte(remA, 45) + '\u00bb prueba: \u00abY hablando de ' + (comun || 'eso') + (apertura ? ': ' + apertura.charAt(0).toLowerCase() + apertura.slice(1) : '') + '\u00bb.';
    var preguntas = [
      '\u00bfQu\u00e9 palabra o imagen del remate \u00ab' + recorte(remA, 40) + '\u00bb puedes recoger (repetirla, girarla) para abrir el chiste siguiente?',
      '\u00bfQu\u00e9 comparten los dos chistes \u2014objeto, persona, lugar, obsesi\u00f3n\u2014? Si \u00ab' + recorte(preB, 40) + '\u00bb no conecta con lo anterior, quiz\u00e1 no sirve a la premisa.',
      '\u00bfPuedes abrir con una acci\u00f3n o una pregunta (\u00abY entonces\u2026\u00bb, \u00ab\u00bfY sabes lo peor?\u00bb), sin explicar ninguno de los dos chistes?'
    ];
    return '<p class="bit-puente-objetivo">Lo que acaba de sonar: \u00ab' + UTIL.esc(recorte(remA, 60)) + '\u00bb. Lo que viene: \u00ab' + UTIL.esc(recorte(preB, 60)) + '\u00bb.</p>' +
      window.NANARD.box('Puente ' + (i + 1) + ' \u2192 ' + (i + 2) + ': recoge el remate anterior y abre la escena siguiente sin explicar ninguno de los dos chistes. Tres preguntas de escritura y un ejemplo con TUS chistes:') +
      '<ul class="bit-puente-pregs">' + preguntas.map(function (q) { return '<li>' + UTIL.esc(q) + '</li>'; }).join('') + '</ul>' +
      '<p class="bit-puente-ej">' + UTIL.esc(ej) + '</p>';
  }
  N.ayudaPuenteHTML = ayudaPuenteHTML;
  N.palabraPuente = palabraPuente;
  function terminosDeSlots(slots) {
    var terms = [];
    (slots || []).forEach(function (sl) {
      var c = chisteDeSlot(sl);
      if (!c) return;
      palabrasDe((c.premisa || '') + ' ' + (c.setup || '')).forEach(function (w) { if (terms.indexOf(w) === -1) terms.push(w); });
    });
    return terms.slice(0, 6);
  }
  function ejemploApertura(slots) {
    if (!slots || !slots.length) return '';
    var a = chisteDeSlot(slots[0]);
    var setupA = (a && a.setup) || (String(slots[0].texto || '').split('\n').filter(Boolean)[0] || '');
    if (!setupA) return '';
    return 'Entra directo en la escena: \u00ab' + recorte(setupA, 70) + '\u00bb. No presentes el bit: la primera frase ya es la escena.';
  }
  function ejemploCierre(slots) {
    if (!slots || !slots.length) return '';
    var ult = chisteDeSlot(slots[slots.length - 1]);
    var pri = chisteDeSlot(slots[0]);
    var remUlt = (ult && ult.punchline) || (String(slots[slots.length - 1].texto || '').split('\n').filter(Boolean).pop() || '');
    var remPri = (pri && pri.punchline) || (String(slots[0].texto || '').split('\n').filter(Boolean).pop() || '');
    var out = 'Cierra con tu \u00faltima frase: \u00ab' + recorte(remUlt, 60) + '\u00bb.';
    if (remPri && remPri !== remUlt) out += ' Y si quieres premiar la memoria del p\u00fablico, un callback al detalle de \u00ab' + recorte(remPri, 45) + '\u00bb.';
    return out;
  }
  function ejemploPremisa(slots) {
    var prems = [];
    (slots || []).forEach(function (sl) { var c = chisteDeSlot(sl); if (c && c.premisa && prems.indexOf(c.premisa) === -1) prems.push(c.premisa); });
    if (!prems.length) return '';
    return 'Tus chistes dicen: \u00ab' + recorte(prems[0], 45) + '\u00bb' + (prems[1] ? ' y \u00ab' + recorte(prems[1], 45) + '\u00bb' : '') + '. La premisa del bit es TU opini\u00f3n com\u00fan en una sola frase.';
  }
  function ejerciciosBitHTML(slots, valores, terminos) {
    var vals = valores || {};
    var ejs = [
      { k: 'apertura', t: 'Apertura', s: 'la primera frase, antes del chiste 1', ph: 'C\u00f3mo entras: la escena, sin presentar nada\u2026', ej: ejemploApertura(slots) },
      { k: 'premisa', t: 'El hilo (premisa)', s: 'la opini\u00f3n que une los chistes', ph: 'Una sola frase: tu opini\u00f3n, no el tema\u2026', ej: ejemploPremisa(slots) },
      { k: 'cierre', t: 'Cierre', s: 'la frase final, despu\u00e9s del \u00faltimo remate', ph: 'La frase universal que cierra el tema\u2026', ej: ejemploCierre(slots) }
    ];
    return '<div class="bit-ejercicios"><h4>C \u00b7 Ejercicios del bit: escr\u00edbelos y el texto se actualiza</h4>' +
      window.NANARD.box('Tres escrituras cortas que convierten una suma de chistes en un bit: la apertura, el hilo conductor y el cierre (los puentes ya tienen sus preguntas arriba). Cada ejercicio tiene un ejemplo con TUS chistes; al escribir, el texto del bit se actualiza solo en el paso 3.') +
      '<div class="bit-ej-grid">' + ejs.map(function (e) {
        return '<label class="bit-ej"><strong>' + e.t + '</strong> <span class="muted">(' + e.s + ')</span>' +
          '<textarea data-bit-ej="' + e.k + '" rows="2" placeholder="' + e.ph + '">' + UTIL.esc(vals[e.k] || '') + '</textarea>' +
          (e.ej ? '<p class="bit-ej-ejemplo">' + UTIL.esc(e.ej) + '</p>' : '') +
          '</label>';
      }).join('') + '</div>' +
      helpersUserMulti(terminos) +
      '<span id="bit-ej-status" class="muted"></span></div>';
  }
  N.ejerciciosBitHTML = ejerciciosBitHTML;
  N.palabrasDe = palabrasDe;
  N.ejemploApertura = ejemploApertura;
  N.ejemploCierre = ejemploCierre;
  N.ejemploPremisa = ejemploPremisa;
  function rematesDeSlots(slots) {
    return (slots || []).map(function (sl) {
      var c = chisteDeSlot(sl);
      return (c && c.punchline) || (String(sl.texto || '').split('\n').filter(Boolean).pop() || '');
    }).filter(Boolean);
  }
  function duracionEstimada(txt) {
    var w = UTIL.words(txt);
    return w ? Math.max(1, Math.round((w / 140) * 1.3)) : 0;
  }

  function estadoEscalada(prev, actual) {
    return actual > prev ? 'sube' : (actual === prev ? 'igual' : 'baja');
  }
  function escaladaHTML(slots, conAviso) {
    if (!slots || !slots.length) return '<p class="muted">A\u00f1ade chistes a la escalera (paso 1) y aqu\u00ed se ve la escalada de remates con TUS chistes.</p>';
    var rows = slots.map(function (sl, i) {
      var c = chisteDeSlot(sl);
      var rem = (c && c.punchline) || (String(sl.texto || '').split('\n').filter(Boolean).pop() || sl.label);
      var est = i === 0 ? 'arranque' : estadoEscalada(slots[i - 1].tension, sl.tension);
      var consejo = est === 'arranque' ? 'Arranque: empieza suave.' : est === 'sube' ? 'Sube: la tensi\u00f3n crece.' : est === 'igual' ? 'Mismo nivel: sube un punto, o es tu remate final.' : 'Baja: el remate m\u00e1s fuerte se queda para el final.';
      var bar = '';
      for (var t = 1; t <= 5; t++) bar += '<span class="bit-esc-bar' + (t <= sl.tension ? ' on' : '') + '"></span>';
      return '<div class="bit-esc-row"><span class="bit-esc-num">' + (i + 1) + '</span>' +
        '<span class="bit-esc-bars" title="Tensi\u00f3n ' + sl.tension + ' de 5">' + bar + '</span>' +
        '<span class="bit-esc-lab">' + UTIL.esc(sl.label) + '</span>' +
        '<span class="bit-esc-rem">\u00ab' + UTIL.esc(recorte(rem, 70)) + '\u00bb</span>' +
        '<span class="bit-esc-est' + (est === 'baja' ? ' baja' : (est === 'igual' ? ' igual' : '')) + '">' + consejo + '</span></div>';
    }).join('');
    var cab = conAviso ? '<h4 class="bit-esc-t">B \u00b7 La escalada de remates, con TUS chistes</h4>' : '';
    if (!conAviso) return cab + '<div class="bit-esc-lista">' + rows + '</div>';
    var maxT = Math.max.apply(null, slots.map(function (sl) { return sl.tension; }));
    var aviso = slots[slots.length - 1].tension < maxT
      ? window.NANARD.box('\u26a0\ufe0f Tu remate con tensi\u00f3n ' + maxT + ' no est\u00e1 al final: el cierre paga el mejor remate. Reordena con \u00abOrdenar por tensi\u00f3n\u00bb o revisa las tensiones.')
      : window.NANARD.box('Escalada vista con TUS chistes: cada fila es un chiste con su tensi\u00f3n y su remate. Si una fila baja o se queda igual, sube su tensi\u00f3n o c\u00f3rtala; el \u00faltimo remate es el que el p\u00fablico se lleva.');
    return cab + '<div class="bit-esc-lista">' + rows + '</div>' + aviso;
  }
  N.escaladaHTML = escaladaHTML;

  N.renderBits = function (view, actions, arg) {
    view.classList.add('nb-flex');
    var filtroOrdenBt = 'recientes';
    var verArchBt = false;
    view.innerHTML =
      '<header class="page-head"><p class="page-kicker">Cuaderno</p><h2>Mis bits</h2>' +
      '<p class="page-sub">Un bit es una suite de chistes que funcionan bien juntos: mismo hilo conductor, escalada de remates y transiciones trabajadas. Escribe la idea, conviértela en chistes, asócialos en bits.</p></header>' +
      '<section class="nb-list"><h3>Mis bits (<span id="bit-count">0</span>)</h3>' +
      '<div class="nb-toolbar no-print"><label class="nb-buscar">Buscar <input id="bit-q" type="search" placeholder="título, texto, callbacks…" autocomplete="off"></label>' +
      '<label class="nb-estado">Estado <select id="bit-f-estado"><option value="">Todos</option>' +
      ESTADOS.map(function (e) { return '<option>' + e + '</option>'; }).join('') +
      '</select></label>' + ordenSelectHTML('bit-orden', filtroOrdenBt) +
      '<button type="button" class="btn btn-sm btn-ghost" id="bit-arch-btn"></button><div id="bit-filtro" class="filtro-etq"></div></div>' +
      '<section class="nb-form nb-form-top"><details class="nb-form-crear"><summary id="bit-resumen">+ Añadir un bit</summary>' +
      '<h3 class="nb-crear-titulo">Nuevo bit</h3>' +
      '<div id="bit-edit-aviso"></div>' +
      window.NANARD.box('Un bit es una suite de chistes que funcionan bien juntos: mismo hilo conductor, cada remate prepara el siguiente y las transiciones se trabajan tanto como los remates. Camino: nombra el bit y su premisa (1), crea la escalera con tus chistes y sus puentes (2), monta y afina el texto (3), cierra con callbacks y frase final (4) y guarda (5).') +
      '<fieldset class="origen-box bit-paso"><legend>1 \u00b7 Nombra el bit: persona, t\u00edtulo y premisa</legend>' +
      window.NANARD.box('Primero el nombre y el hilo: un bit es UNA opini\u00f3n con chistes detr\u00e1s, no una lista. La premisa decide qu\u00e9 chistes entran: el que no la sirve, sobra.') +
      '<div class="form-grid"><label>Persona esc\u00e9nica' + selectPersonas('bit-persona', '') + '</label></div>' +
      '<div id="bit-persona-info"></div>' +
      '<div class="form-grid">' +
      '<label>T\u00edtulo<input id="bit-titulo" type="text" placeholder="La mudanza"></label>' +
      '<label>Tema central<input id="bit-tema" type="text" placeholder="Mudanzas, desapego\u2026"></label>' +
      '</div>' +
      '<label>Premisa (el hilo que une todos los chistes)' + nanardTip('La opini\u00f3n \u00fanica que une todos los chistes del bit: si un chiste no la sirve, sobra.', 'Mi familia no tira nada: somos un museo con puertas.') + '<textarea id="bit-premisa" rows="2"></textarea></label>' +
      '</fieldset>' +
      '<fieldset class="origen-box bit-paso"><legend>2 \u00b7 Crea la escalera con tus chistes</legend>' +
      window.NANARD.box('Importa tus chistes con \u00ab+ A\u00f1adir a la escalera\u00bb: dales orden y tensi\u00f3n, mira la escalada de remates con Nanard, escribe el puente entre cada par (secci\u00f3n D del builder) y monta el texto. La escalera es el bit.') +
      bitFuentesHTML() +
      '<div id="bit-import-res" class="muted"></div>' +
      '<div id="bit-builder" class="bit-builder" hidden></div>' +
      '</fieldset>' +
      '<fieldset class="origen-box sub"><legend>3 \u00b7 El texto del bit, ya montado</legend>' +
      '<label>Texto completo' + nanardTip('Escr\u00edbelo tal como lo dir\u00edas en escena: apertura, construcci\u00f3n, remates.') + '<textarea id="bit-texto" rows="8" class="mono"></textarea></label>' +
      window.NANARD.box('Este texto nace solo: \u00abMontar el texto del bit\u00bb (paso 2) junta tu apertura, tus chistes, cada puente y tu cierre. Las transiciones se escriben all\u00ed, puente a puente, con las preguntas de Nanard y un ejemplo con TUS chistes; aqu\u00ed afinas el conjunto: ritmo, muletillas, notas de escena.') +
      '<label>Notas (mise en situation, ritmo, objetos\u2026)' + nanardTip('D\u00f3nde est\u00e1s, qu\u00e9 objeto tienes en la mano, a qu\u00e9 ritmo vas: la puesta en escena tambi\u00e9n se escribe.', 'De pie junto a una silla como si fuera la puerta de casa.') + '<textarea id="bit-notas" rows="2"></textarea></label>' +
      '</fieldset>' +
      '<fieldset class="origen-box sub"><legend>4 · La escalada de tus chistes y el cierre</legend>' +
      '<div id="bit-escalada-res"></div>' +
      window.NANARD.box('Aquí cierras el bit: la escalada de arriba te recuerda si el remate más fuerte está al final. Las transiciones se escriben allí mismo, en cada puente: recogen el remate anterior y abren la escena siguiente sin explicar el chiste. La duración se calcula sola con tu texto, los callbacks hacen eco de un chiste anterior y la frase de cierre universal es tu opinión sin explicar el chiste.') +
      '<div class="form-grid">' +
      '<label>Duración (min)' + nanardTip('Se calcula sola con tu texto (~140 palabras/min + 30 % de risas). Si lo cronometras en el escenario, escribe aquí tu tiempo real: tu medida manda sobre la estimación.') + '<input id="bit-duracion" type="number" step="1" min="0"><span id="bit-dur-est" class="muted"></span></label>' +
      '</div>' +
      '<label>Tags' + nanardTip('Remates extra tras el principal, sin cambiar de tema. Si un chiste del bit lleva la etiqueta «tag», su remate aparece aquí solo.', '«Y además pagó por exceso de equipaje: la maleta también opinaba.»') + '<textarea id="bit-tags" rows="2"></textarea></label>' +
      '<label>Callbacks' + nanardTip('Eco de un chiste anterior al cierre: el público premia la memoria compartida. Si un chiste del bit lleva la etiqueta «callback», aparece aquí solo.', '«…igual que los cupones: por si acaso».') + '<textarea id="bit-callbacks" rows="2"></textarea></label>' +
      '</div>' +
      '<label>Frase de cierre general' + nanardTip('La frase que cierra y hace universal: tu opinión sin explicar el chiste. Si un chiste del bit lleva la etiqueta «cierre», se propone aquí solo.', 'En esta casa tirar es un trámite, nunca un acto.') + '<textarea id="bit-cierre" rows="2"></textarea></label>' +
      '</fieldset>' +
      '<fieldset class="origen-box sub"><legend>5 · Guardar el bit</legend>' +
      window.NANARD.box('Último chequeo: ¿el remate más fuerte está al final? ¿Cada transición recoge el remate anterior? Si las dos respuestas son sí, el bit aguanta un escenario.') +
      '<div class="form-grid">' +
      '<label>Estado' + selectEstadosId('bit-estado', 'Idea') + '</label>' +
      '<label>Etiquetas (reutilizables)' + etqInput('bit-etq', '') + '</label></div>' +
      sugerenciasEtq('bit-etq') + etqDatalist() +
      '<input type="hidden" id="bit-origen">' +
      '<button type="button" class="btn" data-bit-add data-principal>Guardar bit</button>' +
      '</fieldset>' +
      '</details></section>' +
      '<div id="bits-list"></div></section>';

    var list = view.querySelector('#bits-list');
    var builder = view.querySelector('#bit-builder');
    var slots = [];
    var puentes = {};
    var ejerciciosBit = {};
    var bitEditId = '';

    function textoDeChiste(c, det) {
      var partes = [];
      if (det.querySelector('.bi-premisa').checked && c.premisa) partes.push(c.premisa);
      if (det.querySelector('.bi-setup').checked) {
        var txt = [c.setup, c.punchline].filter(Boolean).join('\n');
        if (txt) partes.push(txt);
      }
      if (det.querySelector('.bi-tags').checked && c.tags) partes.push('Tag: ' + c.tags);
      return partes.join('\n\n');
    }
    function renderBuilder() {
      var res = view.querySelector('#bit-import-res');
      if (res) res.textContent = slots.length ? slots.length + ' chiste' + (slots.length > 1 ? 's' : '') + ' en la escalera.' : '';
      if (!slots.length) { builder.hidden = true; builder.innerHTML = ''; return; }
      builder.hidden = false;
      var html = '<h4 class="bit-b-titulo">A \u00b7 La escalera: tus chistes, en orden y con tensi\u00f3n</h4>' +
        '<div class="bit-esc">' + slots.map(function (sl, i) {
          return '<div class="bit-slot"' + (sl.tension >= 4 ? ' data-alta="1"' : '') + '>' +
            '<span class="bit-slot-num">' + (i + 1) + '</span>' +
            '<div class="bit-slot-main"><strong>' + UTIL.esc(sl.label) + '</strong>' +
            '<span class="bit-slot-txt">' + UTIL.esc(String(sl.texto).slice(0, 140)) + (String(sl.texto).length > 140 ? '\u2026' : '') + '</span></div>' +
            '<label class="bit-slot-ten">Tensi\u00f3n' + nanardTip('1 = arranca suave, 5 = tu remate m\u00e1s fuerte. La escalada debe subir: el 5 va al final.', '') +
            '<select data-ten="' + i + '">' + [1, 2, 3, 4, 5].map(function (n) { return '<option value="' + n + '"' + (sl.tension === n ? ' selected' : '') + '>' + n + '</option>'; }).join('') + '</select></label>' +
            '<div class="bit-slot-btns">' +
            '<button type="button" class="btn btn-sm btn-ghost" data-bit-up="' + i + '" title="Subir" aria-label="Subir chiste ' + (i + 1) + '">\u2191</button>' +
            '<button type="button" class="btn btn-sm btn-ghost" data-bit-down="' + i + '" title="Bajar" aria-label="Bajar chiste ' + (i + 1) + '">\u2193</button>' +
            '<button type="button" class="btn btn-sm btn-ghost btn-danger" data-bit-del="' + i + '" title="Cortar del bit" aria-label="Cortar chiste ' + (i + 1) + '">\u2715</button>' +
            '</div></div>';
        }).join('') + '</div>' +
        '<div class="bit-builder-actions"><button type="button" class="btn btn-ghost btn-sm" data-bit-sort>Ordenar por tensi\u00f3n (escalada)</button></div>' +
        '<div id="bit-escalada-bit"></div>' +
        ejerciciosBitHTML(slots, ejerciciosBit, terminosDeSlots(slots));
      if (slots.length > 1) {
        html += '<h4 class="bit-b-titulo">D \u00b7 Las transiciones: un puente entre cada par de chistes</h4>' +
          window.NANARD.box('El puente es la transici\u00f3n: recoge el remate anterior y abre la escena siguiente sin explicar ninguno de los dos chistes. Cada puente tiene sus preguntas de escritura y un ejemplo con TUS chistes: haz que el p\u00fablico no note la costura.') +
          '<div class="bit-puentes">' + slots.slice(0, -1).map(function (sl, i) {
          var sig = slots[i + 1];
          return '<div class="bit-puente"><h5>Puente ' + (i + 1) + ' \u2192 ' + (i + 2) + '</h5>' +
            '<p class="bit-puente-origen">Recoge <strong>\u00ab' + UTIL.esc(String(sl.label).slice(0, 50)) + '\u00bb</strong> y abre <strong>\u00ab' + UTIL.esc(String(sig.label).slice(0, 50)) + '\u00bb</strong>.</p>' +
            ayudaPuenteHTML(sl, sig, i) +
            '<textarea data-puente="' + i + '" rows="2" placeholder="Escribe el puente entre estos dos chistes\u2026">' + UTIL.esc(puentes[i] || '') + '</textarea></div>';
        }).join('') + '</div>';
      }
      html += '<div class="bit-builder-actions"><button type="button" class="btn" data-bit-montar>Montar el texto del bit</button>' +
        '<span class="muted">El texto se monta en el paso 3 y ah\u00ed lo afinas: ritmo, notas y cierre.</span></div>' +
        '<div id="bit-montado-msg"></div>';
      builder.innerHTML = html;
      refrescarEscalada();
    }
    function normalizaEtq(s) {
      return String(s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').trim();
    }
    function rematesEtiquetados(variantes) {
      var out = [];
      slots.forEach(function (sl) {
        var c = chisteDeSlot(sl);
        if (!c) return;
        var etqs = etqDe(c);
        var idea = c.origenIdea ? STORE.data.ideas.filter(function (it) { return it.id === c.origenIdea; })[0] : null;
        if (idea) etqs = etqs.concat(etqDe(idea));
        var marcado = etqs.some(function (e) { return variantes.indexOf(normalizaEtq(e)) !== -1; });
        if (!marcado) return;
        var rem = c.punchline || (String(sl.texto || '').split('\n').filter(Boolean).pop() || '');
        if (rem && out.indexOf(rem) < 0) out.push(rem);
      });
      return out;
    }
    function rellenarRecogidos() {
      var rec = { 'bit-tags': rematesEtiquetados(['tag', 'tags']), 'bit-callbacks': rematesEtiquetados(['callback', 'callbacks', 'call back']), 'bit-cierre': rematesEtiquetados(['cierre', 'cierre general', 'frase de cierre']) };
      Object.keys(rec).forEach(function (id) {
        var el = view.querySelector('#' + id);
        if (el && !el.value.trim() && rec[id].length) el.value = rec[id].join('\n');
      });
    }

    function textoBitCompuesto() {
      var partes = [];
      if ((ejerciciosBit.apertura || '').trim()) partes.push(ejerciciosBit.apertura.trim());
      slots.forEach(function (sl, i2) {
        partes.push(sl.texto);
        if (puentes[i2]) partes.push(puentes[i2]);
      });
      if ((ejerciciosBit.cierre || '').trim()) partes.push(ejerciciosBit.cierre.trim());
      return partes.filter(Boolean).join('\n\n');
    }
    function actualizarTextoBit() {
      var texto = textoBitCompuesto();
      var est = view.querySelector('#bit-dur-est');
      if (est) est.textContent = texto ? '~' + duracionEstimada(texto) + ' min estimados' : '';
      rellenarRecogidos();
      if (!texto) return;
      var ta = view.querySelector('#bit-texto');
      if (ta) ta.value = texto;
      var dur = view.querySelector('#bit-duracion');
      if (dur && !dur.value && texto) dur.value = duracionEstimada(texto) || '';
      var st = view.querySelector('#bit-ej-status');
      if (st) {
        var w = UTIL.words(texto);
        st.textContent = 'Texto del bit actualizado: ' + w + ' palabras \u00b7 ~' + duracionEstimada(texto) + ' min estimados.';
      }
    }
    function refrescarEscalada() {
      var inB = view.querySelector('#bit-escalada-bit');
      if (inB) inB.innerHTML = escaladaHTML(slots, true);
      var res = view.querySelector('#bit-escalada-res');
      if (res) res.innerHTML = escaladaHTML(slots, false);
    }
    function refrescarEditAviso() {
      var av = view.querySelector('#bit-edit-aviso');
      var sm = view.querySelector('#bit-resumen');
      var bt = view.querySelector('[data-bit-add]');
      if (!bitEditId) {
        if (av) av.innerHTML = '';
        if (sm) sm.textContent = '+ A\u00f1adir un bit';
        if (bt) bt.textContent = 'Guardar bit';
        return;
      }
      var b = STORE.data.bits.filter(function (x) { return x.id === bitEditId; })[0];
      if (av) av.innerHTML = window.NANARD.box('Est\u00e1s editando el bit \u00ab' + UTIL.esc((b && b.titulo) || '') + '\u00bb: al guardar se sustituye todo el bit guardado (nombre, escalera, puentes y texto). <button type="button" class="btn btn-sm btn-ghost" data-bit-edit-cancel>Salir sin guardar</button>');
      if (sm) sm.textContent = 'Editando el bit: ' + ((b && b.titulo) || '');
      if (bt) bt.textContent = 'Guardar cambios del bit';
      var cb = av ? av.querySelector('[data-bit-edit-cancel]') : null;
      if (cb) cb.addEventListener('click', function () { bitEditId = ''; slots = []; puentes = {}; ejerciciosBit = {}; renderBuilder(); refrescarEditAviso(); });
    }
    function editarBitCompleto(b) {
      bitEditId = b.id;
      var campos = { '#bit-titulo': b.titulo, '#bit-tema': b.tema, '#bit-premisa': b.premisa, '#bit-texto': b.texto, '#bit-duracion': b.duracion, '#bit-tags': b.tags, '#bit-callbacks': b.callbacks, '#bit-cierre': b.cierre, '#bit-notas': b.notas, '#bit-etq': etqDe(b).join(', ') };
      Object.keys(campos).forEach(function (k) { var el = view.querySelector(k); if (el) el.value = campos[k] || ''; });
      var st = view.querySelector('#bit-estado'); if (st) st.value = b.estado || 'Idea';
      var og = view.querySelector('#bit-origen'); if (og) og.value = b.origenChiste || '';
      var pr = view.querySelector('#bit-persona'); if (pr) pr.value = b.personaId || '';
      var pi = view.querySelector('#bit-persona-info'); if (pi) pi.innerHTML = b.personaId ? personaJuegoHTML(b.personaId) : '';
      slots = (b.escalera || []).map(function (x) { return { id: x.id, label: x.label, texto: x.texto, tension: x.tension || 3 }; });
      puentes = {};
      (b.puentes || []).forEach(function (p2, i3) { if (String(p2 || '').trim()) puentes[i3] = p2; });
      ejerciciosBit = {};
      Object.keys(b.ejerciciosBit || {}).forEach(function (k) { ejerciciosBit[k] = b.ejerciciosBit[k]; });
      var det = view.querySelector('.nb-form-crear');
      if (det) det.open = true;
      renderBuilder();
      refrescarEditAviso();
      var t1 = view.querySelector('#bit-titulo');
      if (t1) t1.scrollIntoView({ behavior: 'smooth', block: 'center' });
      UTIL.toast('Editando el bit completo: nombre, escalera, transiciones y cierre. Guarda cuando acabes.');
    }
    function chequeoEscalada() {
      if (slots.length < 2) return '';
      var maxT = Math.max.apply(null, slots.map(function (sl) { return sl.tension; }));
      if (slots[slots.length - 1].tension < maxT) {
        return window.NANARD.box('\u26a0\ufe0f Tu chiste con tensi\u00f3n ' + maxT + ' no est\u00e1 al final de la escalera: el remate m\u00e1s fuerte se queda para el cierre, o el p\u00fablico paga dos veces por lo mismo.');
      }
      return window.NANARD.box('Escalada correcta: cada chiste sube hacia el final. Lee el texto montado en voz alta: si un puente se explica m\u00e1s que conecta, c\u00f3rtalo.');
    }
    builder.addEventListener('click', function (ev) {
      var b = ev.target.closest('button');
      if (!b) return;
      if (b.hasAttribute('data-bit-up') || b.hasAttribute('data-bit-down')) {
        var i = parseInt(b.getAttribute('data-bit-up') || b.getAttribute('data-bit-down'), 10);
        var j = b.hasAttribute('data-bit-up') ? i - 1 : i + 1;
        if (j < 0 || j >= slots.length) return;
        var tmp = slots[i]; slots[i] = slots[j]; slots[j] = tmp;
        var tp = puentes[i]; puentes[i] = puentes[j]; puentes[j] = tp;
        renderBuilder();
      } else if (b.hasAttribute('data-bit-del')) {
        var d = parseInt(b.getAttribute('data-bit-del'), 10);
        slots.splice(d, 1);
        puentes = {};
        renderBuilder();
      } else if (b.hasAttribute('data-bit-sort')) {
        slots.sort(function (a, b2) { return a.tension - b2.tension; });
        puentes = {};
        renderBuilder();
        UTIL.toast('Escalera ordenada por tensi\u00f3n: revisa los puentes.');
      } else if (b.hasAttribute('data-bit-montar')) {
        var texto = textoBitCompuesto();
        view.querySelector('#bit-texto').value = texto;
        var durM = view.querySelector('#bit-duracion');
        if (durM && !durM.value && texto) durM.value = duracionEstimada(texto) || '';
        var estM = view.querySelector('#bit-dur-est');
        if (estM) estM.textContent = texto ? '~' + duracionEstimada(texto) + ' min estimados' : '';
        rellenarRecogidos();
        var w = UTIL.words(texto);
        var faltan = [];
        slots.slice(0, -1).forEach(function (sl2, k) { if (!(puentes[k] || '').trim()) faltan.push((k + 1) + ' \u2192 ' + (k + 2)); });
        var msg = view.querySelector('#bit-montado-msg');
        if (msg) msg.innerHTML = '<p class="muted">Texto montado: ' + w + ' palabras \u00b7 ~' + duracionEstimada(texto) + ' min estimados.</p>' +
          (faltan.length ? window.NANARD.box('\u26a0\ufe0f Faltan puentes entre ' + faltan.join(', ') + ': el p\u00fablico nota el salto. Arriba, cada puente tiene sus preguntas de escritura y un ejemplo con tus propios chistes.') : '') +
          chequeoEscalada();
        view.querySelector('#bit-texto').scrollIntoView({ behavior: 'smooth', block: 'center' });
        UTIL.toast('Texto del bit montado: rev\u00edsalo y afina las transiciones.');
      }
    });
    builder.addEventListener('change', function (ev) {
      var sel = ev.target.closest('select[data-ten]');
      if (sel) { slots[parseInt(sel.getAttribute('data-ten'), 10)].tension = parseInt(sel.value, 10); refrescarEscalada(); }
    });
    builder.addEventListener('input', function (ev) {
      var ta = ev.target.closest('textarea[data-puente]');
      if (ta) { puentes[parseInt(ta.getAttribute('data-puente'), 10)] = ta.value; }
      var ej = ev.target.closest('textarea[data-bit-ej]');
      if (ej) {
        var k = ej.getAttribute('data-bit-ej');
        ejerciciosBit[k] = ej.value;
        if (k === 'premisa') {
          var pm = view.querySelector('#bit-premisa');
          if (pm) pm.value = ej.value;
        }
      }
      if (ta || ej) actualizarTextoBit();
    });
    refrescarEscalada();
    refrescarEditAviso();
    var filtroBt = '';
    var filtroQBt = '';
    var filtroEstadoBt = '';
    var mHijBt = /^hijos-ch-(.+)$/.exec(arg || '');
    var filtroHijosBt = mHijBt ? mHijBt[1] : '';
    function refresh() {
      var todasBt = pasaFiltro(STORE.data.bits, filtroBt).filter(function (b) {
        if (filtroEstadoBt && b.estado !== filtroEstadoBt) return false;
        if (filtroHijosBt && b.origenChiste !== filtroHijosBt) return false;
        if (filtroQBt) {
          var blob = normTxt([b.titulo, b.tema, b.premisa, b.texto, b.punchlines, b.tags, b.callbacks].join(' '));
          if (blob.indexOf(filtroQBt) === -1) return false;
        }
        return true;
      });
      var archBt = todasBt.filter(function (b) { return b.estado === 'Archivado'; }).length;
      var bs = ordenarLista(tapaArchivados(todasBt, verArchBt, filtroEstadoBt), filtroOrdenBt, function (x) { return x.titulo; });
      var hayFiltroBt = !!filtroBt || !!filtroQBt || !!filtroEstadoBt || !!filtroHijosBt;
      view.querySelector('#bit-filtro').innerHTML = chipHijos(filtroHijosBt, 'chistes') + chipsEtiquetas(filtroBt);
      bindFiltroEtq(view.querySelector('#bit-filtro'), function (e) { filtroBt = e; }, refresh);
      var qhBt = view.querySelector('#bit-filtro [data-quit-hijos]');
      if (qhBt) qhBt.addEventListener('click', function () { filtroHijosBt = ''; refresh(); });
      view.querySelector('#bit-count').textContent = bs.length;
      view.querySelector('#bit-arch-btn').textContent = txtBtnArchivados(verArchBt, archBt);
      if (!bs.length) { list.innerHTML = '<p class="muted">' + (hayFiltroBt ? 'Ningún bit coincide con la búsqueda o el filtro.' : 'Ningún bit todavía. Abre «+ Añadir un bit» arriba, o importa chistes y trabájalos en conjunto.') + '</p>'; return; }
      list.innerHTML = bs.map(function (b) {
          var est = parseFloat(b.duracion) || duracionEstimada(b.texto);
        return '<details class="nb-card" data-tipo="bit" data-id="' + b.id + '" data-bit="' + b.id + '">' +
          '<summary><span class="sum-tit">' + UTIL.esc(b.titulo) + '</span><span class="sum-meta">' + listaEstados(b.estado) + ' <span class="chip">' + est + ' min est.</span> <small class="muted">' + UTIL.fmtDate(b.modificado) + '</small></span></summary>' +
          '<div class="card-usos">' + chipOrigen('chiste', b.origenChiste, 'chiste') + chipPersona(b.personaId) + chipUsos('bit', b.id) + '</div>' +
          etqChipsDe(b, true) +
          '<dl class="nb-dl">' +
          (b.tema ? '<div><dt>Tema</dt><dd>' + UTIL.esc(b.tema) + '</dd></div>' : '') +
          (b.premisa ? '<div><dt>Premisa</dt><dd>' + UTIL.esc(b.premisa) + '</dd></div>' : '') +
          (!((b.escalera && b.escalera.length) || (b.puentes && b.puentes.length)) && b.transiciones ? '<div><dt>Transiciones</dt><dd>' + UTIL.esc(b.transiciones) + '</dd></div>' : '') +
          (b.cierre ? '<div><dt>Cierre general</dt><dd>' + UTIL.esc(b.cierre) + '</dd></div>' : '') +
          (b.notas ? '<div><dt>Notas</dt><dd>' + UTIL.esc(b.notas) + '</dd></div>' : '') +
          '</dl>' +
          '<pre class="bit-texto mono">' + UTIL.esc(b.texto) + '</pre>' +
          '<div class="nb-actions">' +
          '<button type="button" class="btn btn-sm" data-bit-full="1" title="Edición guiada: escalera, puentes y ejercicios">Editar completo (escalera y puentes)</button>' +
          '<button type="button" class="btn btn-sm btn-ghost" data-edit title="Campos de la ficha: título, texto, notas, etiquetas…">Editar rápido</button>' +
          '<button type="button" class="btn btn-sm btn-ghost" data-a-texto>Abrir como texto</button>' +
          '<button type="button" class="btn btn-sm btn-danger" data-del>🗑 Eliminar</button>' +
          '</div>' +
          '<div class="edit-zone" hidden>' +
          '<h5>Edición rápida</h5>' +
          '<div class="form-grid">' +
          '<label>Título<input data-f="titulo" type="text" value="' + UTIL.esc(b.titulo) + '"></label>' +
          '<label>Tema<input data-f="tema" type="text" value="' + UTIL.esc(b.tema) + '"></label>' +
          '</div>' +
          '<label>Premisa' + nanardTip('La opinión única que une los chistes del bit.', 'Mi familia no tira nada: somos un museo con puertas.') + '<textarea data-f="premisa" rows="2">' + UTIL.esc(b.premisa) + '</textarea></label>' +
          '<label>Texto completo' + nanardTip('Tal como lo dirías en escena: apertura, construcción, remates.') + '<textarea data-f="texto" rows="8" class="mono">' + UTIL.esc(b.texto) + '</textarea></label>' +
          '<div class="puentes-recap"><h5>Puentes (transiciones entre chistes)</h5>' + nanardTip('Recogen el remate anterior y abren la escena siguiente sin explicar el chiste. Se escriben en la escalera de la edición completa.', 'Y no solo guarda cupones: también discute con el buzón.') + puentesRecapHTML(b) + '<button type="button" class="btn btn-sm btn-ghost" data-goto-full>Editar completo (escalera y puentes)</button></div>' +
          '<label>Notas' + nanardTip('Dónde estás, qué objeto tienes en la mano, a qué ritmo vas: la puesta en escena también se escribe.', 'De pie junto a una silla como si fuera la puerta de casa.') + '<textarea data-f="notas" rows="2">' + UTIL.esc(b.notas || '') + '</textarea></label>' +
          '<div class="form-grid">' +
          '<label>Duración (min)<input data-f="duracion" type="number" step="1" min="0" value="' + UTIL.esc(b.duracion) + '"></label>' +
          '<label>Estado' + selectEstados(b.estado) + '</label>' +
          '</div>' +
          '<div class="form-grid">' +
          '<label>Punchlines<textarea data-f="punchlines" rows="2">' + UTIL.esc(b.punchlines) + '</textarea></label>' +
          '<label>Tags<textarea data-f="tags" rows="2">' + UTIL.esc(b.tags) + '</textarea></label>' +
          '</div>' +
          '<label>Callbacks' + nanardTip('Ecos de chistes anteriores para el cierre.', '«…igual que los cupones: por si acaso».') + '<textarea data-f="callbacks" rows="2">' + UTIL.esc(b.callbacks) + '</textarea></label>' +
          '<label>Frase de cierre general' + nanardTip('La moraleja cómica: tu opinión sin explicar el chiste.', 'En esta casa tirar es un trámite, nunca un acto.') + '<textarea data-f="cierre" rows="2">' + UTIL.esc(b.cierre || '') + '</textarea></label>' +
          '<label>Persona esc\u00e9nica que lo cuenta' + nanardTip('Su actitud y su voz deben notarse en cómo está escrito el texto.') + '<select data-f="personaId">' + (STORE.getPersonas() || []).map(function (per) { return '<option value="' + UTIL.esc(per.id) + '"' + (per.id === b.personaId ? ' selected' : '') + '>' + UTIL.esc(per.nombre) + '</option>'; }).join('') + '</select></label>' +
          '<label>Etiquetas<input id="etq-ed-bit-' + b.id + '" data-f="etiquetas" type="text" list="etq-datalist" value="' + UTIL.esc(etqDe(b).join(', ')) + '"></label>' +
          sugerenciasEtq('etq-ed-bit-' + b.id) +
          '<button type="button" class="btn btn-sm" data-save-edit data-principal>Guardar cambios</button>' +
          '<button type="button" class="btn btn-sm btn-ghost" data-cancel-edit>Cancelar</button>' +
          '</div></details>';
      }).join('');

      list.querySelectorAll('.nb-card').forEach(function (card) {
        var id = card.getAttribute('data-bit');
        var editZone = card.querySelector('.edit-zone');
        card.querySelector('[data-bit-full]').addEventListener('click', function () {
          var bfull = STORE.data.bits.filter(function (x) { return x.id === id; })[0];
          if (bfull) editarBitCompleto(bfull);
        });
        card.querySelector('[data-goto-full]').addEventListener('click', function () {
          var bfull = STORE.data.bits.filter(function (x) { return x.id === id; })[0];
          if (bfull) editarBitCompleto(bfull);
        });
        card.querySelector('[data-edit]').addEventListener('click', function () { editZone.hidden = !editZone.hidden; });
        card.querySelector('[data-cancel-edit]').addEventListener('click', function () { editZone.hidden = true; });
        card.querySelector('[data-save-edit]').addEventListener('click', function () {
          var campos = {};
          card.querySelectorAll('[data-f]').forEach(function (el) { campos[el.getAttribute('data-f')] = el.value; });
          STORE.updateBit(id, campos);
          refresh();
          UTIL.toast('Bit actualizado.');
        });
        card.querySelector('[data-del]').addEventListener('click', function () {
          if (window.confirm('¿Eliminar este bit definitivamente?')) { STORE.deleteBit(id); refresh(); }
        });
        card.querySelector('[data-a-texto]').addEventListener('click', function () {
          var b = STORE.data.bits.find(function (x) { return x.id === id; });
          if (!b) return;
          var pares = [];
          var oc = STORE.data.chistes.filter(function (x) { return x.id === b.origenChiste; })[0];
          if (oc) {
            if (oc.punchline) pares.push({ txt: oc.punchline, rol: 'Remate' });
            if (oc.tags) pares.push({ txt: 'Tag: ' + oc.tags, rol: 'Tag' });
            if (oc.premisa) pares.push({ txt: oc.premisa, rol: 'Premisa' });
            if (oc.setup) pares.push({ txt: oc.setup, rol: 'Preparación' });
          }
          String(b.punchlines || '').split('\n').forEach(function (l) {
            l = l.trim();
            if (l) pares.push({ txt: l, rol: 'Remate' });
          });
          String(b.tags || '').split('\n').forEach(function (l) {
            l = l.trim();
            if (l) pares.push({ txt: l, rol: 'Tag' });
          });
          var t = STORE.addTexto({
            titulo: b.titulo, contenido: b.texto, estado: b.estado, bitId: id, personaId: b.personaId || '',
            estructuraAnclada: estructuraDesdeTexto(b.texto, pares)
          });
          window.location.hash = '#/texto/' + t.id;
        });
      });
      bindEtqItem(list, refresh);
      bindSugerenciasEtq(list);
      bindTecnicaPicker(list);
      refrescarSugerencias(view);
    }

    view.querySelectorAll('[data-bit-src-copy]').forEach(function (b) {
      b.addEventListener('click', function () {
        var c = STORE.data.chistes.filter(function (x) { return x.id === b.getAttribute('data-bit-src-copy'); })[0];
        if (!c) return;
        var det = b.closest('.bit-src');
        var texto = textoDeChiste(c, det);
        if (!texto) { view.querySelector('#bit-import-res').textContent = 'Marca al menos una casilla para a\u00f1adir este chiste.'; return; }
        if (slots.some(function (sl) { return sl.id === c.id; })) { UTIL.toast('Ese chiste ya est\u00e1 en la escalera.', 'err'); return; }
        slots.push({ id: c.id, label: c.premisa || c.setup || 'Chiste', texto: texto, tension: 3 });
        if (!view.querySelector('#bit-origen').value) view.querySelector('#bit-origen').value = c.id;
        if (c.premisa && !view.querySelector('#bit-premisa').value) view.querySelector('#bit-premisa').value = c.premisa;
        rellenarRecogidos();
        renderBuilder();
        builder.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        UTIL.toast('Chiste a\u00f1adido a la escalera (el original no cambia). Le toca puente si tiene vecino.');
      });
    });
    view.querySelector('#bit-persona').addEventListener('change', function (e) {
      view.querySelector('#bit-persona-info').innerHTML = e.target.value ? personaJuegoHTML(e.target.value) : '';
    });
    bindSugerenciasEtq(view);
    bindTecnicaPicker(view);

    view.querySelector('#bit-q').addEventListener('input', UTIL.debounce(function (e) {
      filtroQBt = normTxt(e.target.value.trim());
      refresh();
    }, 150));
    view.querySelector('#bit-f-estado').addEventListener('change', function (e) {
      filtroEstadoBt = e.target.value;
      refresh();
    });
    view.querySelector('#bit-orden').addEventListener('change', function (e) {
      filtroOrdenBt = e.target.value;
      refresh();
    });
    view.querySelector('#bit-arch-btn').addEventListener('click', function () {
      verArchBt = !verArchBt;
      refresh();
    });
    view.querySelector('[data-bit-add]').addEventListener('click', function () {
      var tit = view.querySelector('#bit-titulo').value.trim();
      var txt = view.querySelector('#bit-texto').value.trim();
      if (!tit || !txt) { UTIL.toast('Un bit necesita título y texto.', 'err'); return; }
      var eraEdicion = !!bitEditId;
      var campos = {
        titulo: tit, tema: view.querySelector('#bit-tema').value, premisa: view.querySelector('#bit-premisa').value,
        texto: txt, duracion: view.querySelector('#bit-duracion').value || duracionEstimada(txt), punchlines: rematesDeSlots(slots).join('\n'),
        tags: view.querySelector('#bit-tags').value || rematesEtiquetados(['tag', 'tags']).join('\n'), callbacks: view.querySelector('#bit-callbacks').value || rematesEtiquetados(['callback', 'callbacks', 'call back']).join('\n'),
        cierre: view.querySelector('#bit-cierre').value || rematesEtiquetados(['cierre', 'cierre general', 'frase de cierre']).join('\n'), notas: view.querySelector('#bit-notas').value,
        etiquetas: etqDe({ etiquetas: view.querySelector('#bit-etq').value }),
        estado: view.querySelector('#bit-estado').value,
        origenChiste: view.querySelector('#bit-origen').value, personaId: view.querySelector('#bit-persona').value,
        escalera: slots.map(function (sl) { return { id: sl.id, label: sl.label, texto: sl.texto, tension: sl.tension }; }),
        puentes: slots.slice(0, -1).map(function (sl, i2) { return puentes[i2] || ''; }),
        ejerciciosBit: ejerciciosBit
      };
      if (eraEdicion) { STORE.updateBit(bitEditId, campos); } else { STORE.addBit(campos); }
      ['bit-titulo', 'bit-tema', 'bit-premisa', 'bit-texto', 'bit-duracion', 'bit-tags', 'bit-callbacks', 'bit-cierre', 'bit-notas', 'bit-etq'].forEach(function (i) { view.querySelector('#' + i).value = ''; });
      slots = [];
      puentes = {};
      ejerciciosBit = {};
      bitEditId = '';
      renderBuilder();
      refrescarEditAviso();
      view.querySelector('#bit-origen').value = '';
      view.querySelector('#bit-persona-info').innerHTML = '';
      refresh();
      window.scrollTo(0, 0);
      UTIL.toast(eraEdicion ? 'Bit actualizado: nombre, escalera, transiciones y texto guardados.' : 'Bit guardado en la biblioteca. Lo tienes arriba de la lista.');
      if (window.APP) window.APP.refreshProgress();
    });

    var mOrB = /^origen-(.+)$/.exec(arg || '');
    if (mOrB) {
      var chOr = STORE.data.chistes.filter(function (x) { return x.id === mOrB[1]; })[0];
      var btnOr = chOr ? view.querySelector('[data-bit-src-copy="' + mOrB[1] + '"]') : null;
      if (btnOr) {
        var detOrB = view.querySelector('.nb-form-crear');
        if (detOrB) detOrB.open = true;
        btnOr.click();
        var avOrB = view.querySelector('#bit-edit-aviso');
        if (avOrB) avOrB.innerHTML = window.NANARD.box('Est\u00e1s creando un bit a partir del chiste \u00ab' + UTIL.esc(recorte(chOr.premisa || chOr.setup || 'Chiste', 60)) + '\u00bb: ya est\u00e1 en la escalera. A\u00f1ade m\u00e1s chistes, escribe los puentes y cierra con callback. Nada se guarda hasta pulsar Guardar bit.');
      }
    }

    refresh();
    if (window.EXPORTER) window.EXPORTER.mount(actions, { type: 'cuaderno-seccion', titulo: 'Biblioteca de bits' });
  };

  /* ================= Persona escénica ================= */
  var PERSONA_CAMPOS = [
    { key: 'comoMeVen', label: 'Cómo quiero que me vean en el escenario', guia: 'Pregunta: \u00bfcon qu\u00e9 dos o tres palabras quieres que te recuerden esta noche?' },
    { key: 'comoSoy', label: 'Cómo soy en realidad (según mi gente)', guia: 'Pregunta: \u00bfqu\u00e9 dir\u00eda de ti tu familia, sin filtros y con ejemplos?' },
    { key: 'quieroDominar', label: 'Qué quiero dominar o que me teman respetar', guia: 'Pregunta: \u00bfqu\u00e9 te gustar\u00eda que el p\u00fablico respetara de ti a la fuerza?' },
    { key: 'meCuesta', label: 'Qué me cuesta reconocer de mí', guia: 'Pregunta: \u00bfqu\u00e9 prefieres que nadie note de ti? Ah\u00ed suele estar el material.' },
    { key: 'critico', label: 'Qué critico de los demás (y también hago yo)', guia: 'Pregunta: \u00bfqu\u00e9 te saca de quicio de los dem\u00e1s? \u00bfY cu\u00e1ndo lo haces t\u00fa?' },
    { key: 'superior', label: 'De qué me siento superior', guia: 'Pregunta: \u00bfde qu\u00e9 te sientes superior sin decirlo en voz alta?' },
    { key: 'inseguro', label: 'De qué me siento inseguro', guia: 'Pregunta: \u00bfde qu\u00e9 duda tu competencia incluso hoy?' },
    { key: 'contradiccionCentral', label: 'Mi contradicción central (imagen exterior / realidad interior)', guia: 'Pregunta: completa las dos partes \u2014 por fuera parezco\u2026 / por dentro soy\u2026' },
    { key: 'defectoSuperpoder', label: 'Mi defecto convertido en superpoder cómico', guia: 'Pregunta: \u00bfqu\u00e9 defecto tuyo hace re\u00edr cuando lo cuentas con detalle?' },
    { key: 'actitud', label: 'Mi actitud dominante en escena (nervios, arrogancia, ternura, rabia…)' , guia: 'Pregunta: \u00bfqu\u00e9 emoci\u00f3n manda cuando cuentas algo: rabia, ternura, arrogancia, nervios?' }
  ];
  N.PERSONA_CAMPOS = PERSONA_CAMPOS;

  N.renderPersona = function (view, actions) {
    var editando = false;
    var dirty = false;
    function render() {
      var personas = STORE.getPersonas();
      var activa = STORE.personaActivaObj() || personas[0] || { id: '', nombre: '', campos: {}, notas: '' };
      var p = activa.campos || {};
      var head = '<header class="page-head"><p class="page-kicker">Cuaderno</p><h2>Mis personajes \u2014 personas esc\u00e9nicas</h2>' +
        '<p class="page-sub">Cada tarjeta es una persona con su propia ficha y sus notas; la activa alimenta tus ideas, chistes, bits y textos.</p></header>' +
        window.NANARD.box('No la llenes de un tir\u00f3n: una pregunta por d\u00eda. La persona esc\u00e9nica nace del choque entre c\u00f3mo quieres que te vean y c\u00f3mo eres de verdad; si tu persona no quiere algo en escena, solo recita. Los campos vac\u00edos son material pendiente, no fracaso.');
      var cards = '<section class="section"><h3>Mis personajes (' + personas.length + ')</h3><div class="section-body"><div class="per-grid">' +
        personas.map(function (per) {
          var cp = per.campos || {};
          var llenos = PERSONA_CAMPOS.filter(function (c) { return (cp[c.key] || '').trim(); }).length;
          var prev = [cp.actitud, cp.contradiccionCentral].filter(Boolean).map(function (x) { return String(x).slice(0, 90); }).join(' \u00b7 ');
          return '<article class="per-card' + (per.id === activa.id ? ' per-activa' : '') + '">' +
            '<h4>' + UTIL.esc(per.nombre) + (per.id === activa.id ? ' <span class="chip chip-mod-ok">activa</span>' : '') + '</h4>' +
            '<p class="muted">' + llenos + ' de ' + PERSONA_CAMPOS.length + ' campos rellenados</p>' +
            (prev ? '<p class="per-prev">' + UTIL.esc(prev) + '\u2026</p>' : '<p class="muted">Sin actitud ni contradicci\u00f3n todav\u00eda: empieza por ah\u00ed.</p>') +
            '<div class="nb-actions">' +
            (per.id === activa.id ? '' : '<button type="button" class="btn btn-sm btn-ghost" data-per-usar="' + per.id + '">Usar esta persona</button>') +
            '<button type="button" class="btn btn-sm" data-per-editar="' + per.id + '">Editar</button>' +
            '</div></article>';
        }).join('') +
        '</div><div class="nb-actions"><button type="button" class="btn" data-per-nueva>+ Nueva persona</button></div></div></section>';
      var ficha = '<section class="nb-form">' +
        '<h3 class="nb-crear-titulo">Ficha de ' + UTIL.esc(activa.nombre) + '</h3>' +
        '<div class="form-grid">' +
        PERSONA_CAMPOS.map(function (c) {
          return '<label>' + UTIL.esc(c.label) + nanardTip(c.guia || 'Escribe sin censura; nadie lee esto excepto t\u00fa.') + '<textarea id="per-' + c.key + '" rows="3">' + UTIL.esc(p[c.key] || '') + '</textarea></label>';
        }).join('') +
        '</div>' +
        '<label>Notas generales<textarea id="per-notas" rows="4">' + UTIL.esc(activa.notas || '') + '</textarea></label>' +
        '<div class="nb-actions">' +
        '<button type="button" class="btn" data-per-save>Guardar cambios</button>' +
        '<button type="button" class="btn btn-ghost" data-per-volver>Volver a las tarjetas</button>' +
        '<button type="button" class="btn btn-ghost" data-per-nueva>+ Nueva persona</button>' +
        (personas.length > 1 ? '<button type="button" class="btn btn-ghost btn-danger" data-per-borrar>Borrar esta persona</button>' : '') +
        '</div>' +
        '<p class="muted" id="per-fecha">' + (activa.actualizado ? '\u00daltima actualizaci\u00f3n: ' + UTIL.fmtDate(activa.actualizado) : 'A\u00fan no has guardado esta ficha.') + '</p>' +
        '</section>' +
        '<section class="section"><h3>Consejos para trabajar esta ficha</h3><div class="section-body">' +
        '<ul><li>No la completes de un tir\u00f3n: los m\u00f3dulos 06 y 07 te dar\u00e1n material real.</li>' +
        '<li>La "realidad interior" es la m\u00e1s valiosa; el p\u00fablico se r\u00ede de la verdad.</li>' +
        '<li>Si una contradicci\u00f3n te da algo de verg\u00fcenza, probablemente sea tu mejor material.</li>' +
        '<li>Revisa la ficha despu\u00e9s de cada open mic: el escenario siempre a\u00f1ade informaci\u00f3n.</li></ul></div></section>';
      view.innerHTML = head + (editando ? ficha : cards);

      view.querySelectorAll('[data-per-usar]').forEach(function (b) {
        b.addEventListener('click', function () {
          STORE.setPersonaActiva(b.getAttribute('data-per-usar'));
          render();
          if (window.APP && window.APP.refreshProgress) window.APP.refreshProgress();
          UTIL.toast('Persona esc\u00e9nica activada.');
        });
      });
      view.querySelectorAll('[data-per-editar]').forEach(function (b) {
        b.addEventListener('click', function () {
          STORE.setPersonaActiva(b.getAttribute('data-per-editar'));
          editando = true;
          render();
        });
      });
      view.querySelector('[data-per-nueva]').addEventListener('click', function () {
        var nom = window.prompt('Nombre de la nueva persona esc\u00e9nica (por ejemplo: Alter ego, Yo de club):', '');
        if (!nom || !nom.trim()) return;
        STORE.addPersona(nom.trim());
        editando = true;
        render();
        if (window.APP && window.APP.refreshProgress) window.APP.refreshProgress();
        UTIL.toast('Persona esc\u00e9nica creada y activada.');
      });
      if (editando) {
        view.querySelectorAll('.nb-form textarea').forEach(function (t) {
          t.addEventListener('input', function () { dirty = true; });
        });
        view.querySelector('[data-per-save]').addEventListener('click', function () {
          var campos = {};
          PERSONA_CAMPOS.forEach(function (c) { campos[c.key] = view.querySelector('#per-' + c.key).value; });
          STORE.savePersona(campos, view.querySelector('#per-notas').value);
          dirty = false;
          view.querySelector('#per-fecha').textContent = '\u00daltima actualizaci\u00f3n: ' + UTIL.fmtDate(STORE.personaActivaObj().actualizado);
          UTIL.toast('Persona esc\u00e9nica guardada.');
        });
        view.querySelector('[data-per-volver]').addEventListener('click', function () {
          if (dirty && !window.confirm('Hay cambios sin guardar en esta ficha. ¿Volver y perderlos?')) return;
          editando = false;
          render();
        });
        if (personas.length > 1) {
          view.querySelector('[data-per-borrar]').addEventListener('click', function () {
            if (!window.confirm('\u00bfEliminar la persona esc\u00e9nica "' + activa.nombre + '"? Sus notas se perder\u00e1n.')) return;
            STORE.deletePersona(activa.id);
            editando = false;
            render();
            if (window.APP && window.APP.refreshProgress) window.APP.refreshProgress();
            UTIL.toast('Persona esc\u00e9nica eliminada.');
          });
        }
      }
    }
    render();
    if (window.EXPORTER) window.EXPORTER.mount(actions, { type: 'persona', titulo: 'Mi persona esc\u00e9nica' });
  };

  /* ================= Biblioteca de textos ================= */
  function puentesRecapHTML(b) {
    var esc = (b.escalera || []).map(function (e) { return e.label; });
    var pu = b.puentes || [];
    if (!pu.length) return '<p class="muted">Sin puentes todavía: se escriben en la escalera de la edición completa.</p>';
    return '<ul class="compact">' + pu.map(function (p, i) {
      var de = esc[i] || 'Chiste ' + (i + 1);
      var a = esc[i + 1] || 'Chiste ' + (i + 2);
      return '<li><strong>' + UTIL.esc(de) + ' → ' + UTIL.esc(a) + '</strong>: ' + (p ? UTIL.esc(p) : '<span class="muted">puente vacío</span>') + '</li>';
    }).join('') + '</ul>';
  }
  function bitsChecksHTML() {
    var bs = STORE.data.bits || [];
    if (!bs.length) return '<p class="muted">A\u00fan no tienes bits: crea alguno en Mis bits para poder componer textos a partir de ellos.</p>';
    return '<div class="bit-checks">' + bs.map(function (b) {
      var min = duracionEstimada(b.texto);
      var per = personaNombre(b.personaId);
      return '<label class="bit-check"><span class="bit-check-head"><input type="checkbox" value="' + b.id + '">' +
        '<strong>' + UTIL.esc(b.titulo) + '</strong>' +
        '<span class="chip">' + min + ' min est.</span>' +
        '<span class="chip">' + UTIL.esc(b.estado) + '</span>' +
        (per ? '<span class="chip chip-mod-ok">\uD83C\uDFAD ' + UTIL.esc(per) + '</span>' : '') +
        '</span>' + (b.premisa ? '<span class="muted bit-check-prev">' + UTIL.esc(String(b.premisa).slice(0, 100)) + '</span>' : '<span class="muted bit-check-prev">' + UTIL.esc(String(b.texto || '').slice(0, 100)) + '</span>') +
        '<details class="bit-check-det"><summary>Ver resumen r\u00e1pido</summary><span class="bit-check-res">' +
        (per ? '<span><strong>Personaje:</strong> ' + UTIL.esc(per) + '</span>' : '') +
        (b.premisa ? '<span><strong>Narración:</strong> ' + UTIL.esc(String(b.premisa).slice(0, 140)) + '</span>' : '') +
        (b.punchlines ? '<span><strong>Remate:</strong> ' + UTIL.esc(String(b.punchlines).split('\n')[0].slice(0, 120)) + '</span>' : '') +
        (b.callbacks ? '<span><strong>Callbacks:</strong> ' + UTIL.esc(String(b.callbacks).slice(0, 100)) + '</span>' : '') +
        ' <a href="#/bits">Editar este bit en Mis bits</a>' +
        '</span></details>' +
        '</label>';
    }).join('') + '</div>';
  }
  N.renderTextos = function (view, actions, arg) {
    view.classList.add('nb-flex');
    var filtroOrdenTx = 'recientes';
    var verArchTx = false;
    view.innerHTML = '<header class="page-head"><p class="page-kicker">Cuaderno</p><h2>Mis textos</h2>' +
      '<p class="page-sub">Documentos independientes con historial de versiones: cada guardado conserva la versión anterior; puedes compararlas y restaurarlas. Nunca se sobrescribe en silencio.</p></header>' +
      '<section class="nb-form nb-form-top"><details class="nb-form-crear"><summary>+ Añadir un texto</summary>' +
      '<h3 class="nb-crear-titulo">Nuevo texto</h3>' +
      window.NANARD.box('Un texto es un conjunto de bits con hilo conductor. Estructura sugerida: 1) Apertura — tu mejor bit corto o la promesa del show. 2) Desarrollo — encadena los bits por tema o por persona: que cada remate prepare el siguiente. 3) Remate acumulado — guarda el más fuerte para el final. 4) Callback final — retoma un remate anterior: el público premia la memoria compartida. Dentro del editor seleccionarás cada trozo de texto y le pondrás su pastilla (Preparación, Remate, Acting…).') +
      '<label>Título<input id="tx-titulo" type="text" placeholder="Mi primer texto de 5 minutos"></label>' +
      '<label>Etiquetas (reutilizables)' + etqInput('tx-etq', '') + '</label>' +
      sugerenciasEtq('tx-etq') + etqDatalist() +
      '<div class="form-grid"><label>Persona esc\u00e9nica que narra' + selectPersonas('tx-persona', '') + '</label></div>' +
      '<div id="tx-persona-info"></div>' +
      '<button type="button" class="btn" data-tx-add data-principal>Crear texto</button></details></section>' +
      '<section class="nb-form nb-form-top"><details class="nb-form-crear tx-componer"><summary>Componer a partir de mis bits (copia única)</summary>' +
      '<h3 class="nb-crear-titulo">Componer desde bits</h3>' +
      '<div id="tx-bits">' + bitsChecksHTML() + '</div>' +
      '<p class="muted">Se crea un texto nuevo con el contenido de los bits unidos: los bits originales no se modifican y quedan registrados como material usado del texto.</p>' +
      '<button type="button" class="btn" data-tx-add data-principal>Crear texto</button></details></section>' +
      '<section class="nb-list"><h3>Mis textos (<span id="tx-count">0</span>)</h3>' +
      '<div class="nb-toolbar no-print"><label class="nb-buscar">Buscar <input id="tx-q" type="search" placeholder="título, contenido…" autocomplete="off"></label>' +
      '<label class="nb-estado">Estado <select id="tx-f-estado"><option value="">Todos</option>' +
      ESTADOS.map(function (e) { return '<option>' + e + '</option>'; }).join('') +
      '</select></label>' + ordenSelectHTML('tx-orden', filtroOrdenTx) +
      '<button type="button" class="btn btn-sm btn-ghost" id="tx-arch-btn"></button><div id="tx-filtro" class="filtro-etq"></div></div>' +
      '<div id="textos-list"></div></section>' +
      '<section class="section an-viejos" hidden><h3>Análisis anteriores (analizador clásico)</h3><div class="section-body an-viejos-lista"></div></section>';

    var list = view.querySelector('#textos-list');
    var filtroTx = '';
    var filtroQTx = '';
    var filtroEstadoTx = '';
    var mHijTx = /^hijos-(idea|ch|bit)-(.+)$/.exec(arg || '');
    var filtroHijosTx = mHijTx ? { tipo: mHijTx[1], id: mHijTx[2] } : null;
    function refresh() {
      var todasTx = pasaFiltro(STORE.data.textos, filtroTx).filter(function (t) {
        if (filtroEstadoTx && t.estado !== filtroEstadoTx) return false;
        if (filtroHijosTx) {
          var matsTx = t.materiales || [];
          if (filtroHijosTx.tipo === 'idea') { if (t.ideaId !== filtroHijosTx.id && !matsTx.some(function (m) { return m.tipo === 'idea' && m.id === filtroHijosTx.id; })) return false; }
          else if (filtroHijosTx.tipo === 'ch') { if (!matsTx.some(function (m) { return m.tipo === 'chiste' && m.id === filtroHijosTx.id; })) return false; }
          else if (t.bitId !== filtroHijosTx.id && !matsTx.some(function (m) { return m.tipo === 'bit' && m.id === filtroHijosTx.id; })) return false;
        }
        if (filtroQTx) {
          var blob = normTxt([t.titulo, t.contenido].join(' '));
          if (blob.indexOf(filtroQTx) === -1) return false;
        }
        return true;
      });
      var archTx = todasTx.filter(function (t) { return t.estado === 'Archivado'; }).length;
      var ts = ordenarLista(tapaArchivados(todasTx, verArchTx, filtroEstadoTx), filtroOrdenTx, function (x) { return x.titulo; });
      var hayFiltroTx = !!filtroTx || !!filtroQTx || !!filtroEstadoTx || !!filtroHijosTx;
      view.querySelector('#tx-filtro').innerHTML = (filtroHijosTx ? chipHijos(filtroHijosTx.id, filtroHijosTx.tipo === 'idea' ? 'ideas' : (filtroHijosTx.tipo === 'ch' ? 'chistes' : 'bits')) : '') + chipsEtiquetas(filtroTx);
      bindFiltroEtq(view.querySelector('#tx-filtro'), function (e) { filtroTx = e; }, refresh);
      var qhTx = view.querySelector('#tx-filtro [data-quit-hijos]');
      if (qhTx) qhTx.addEventListener('click', function () { filtroHijosTx = null; refresh(); });
      view.querySelector('#tx-count').textContent = ts.length;
      view.querySelector('#tx-arch-btn').textContent = txtBtnArchivados(verArchTx, archTx);
      if (!ts.length) { list.innerHTML = '<p class="muted">' + (hayFiltroTx ? 'Ningún texto coincide con la búsqueda o el filtro.' : 'Ningún texto todavía. Abre «+ Añadir un texto» arriba, o convierte una idea o un bit en texto.') + '</p>'; return; }
      list.innerHTML = ts.map(function (t) {
        var min = duracionEstimada(t.contenido);
        return '<details class="nb-card" data-tipo="texto" data-id="' + t.id + '"><summary><span class="sum-tit"><a href="#/texto/' + t.id + '">' + UTIL.esc(t.titulo) + '</a></span>' +
          '<span class="sum-meta">' + listaEstados(t.estado) + ' <span class="chip">' + min + ' min est.</span> <span class="chip">' + t.versiones.length + ' versión(es)</span> <small class="muted">' + UTIL.fmtDate(t.modificado) + '</small></span></summary>' +
          '<div class="card-usos">' + (t.ideaId ? chipOrigen('idea', t.ideaId, 'idea') : '') + (t.bitId ? chipOrigen('bit', t.bitId, 'bit') : '') + chipPersona(t.personaId) + chipUsos('texto', t.id) + '</div>' +
          etqChipsDe(t, true) +
          '<p class="muted">Creado: ' + UTIL.fmtDate(t.creado) + ' · Última modificación: ' + UTIL.fmtDate(t.modificado) + '</p>' +
          '<div class="nb-actions">' +
          '<a class="btn btn-sm btn-ghost" href="#/texto/' + t.id + '">Abrir editor</a>' +
          '<a class="btn btn-sm btn-ghost" href="#/ensayo/texto-' + t.id + '" title="Abrir esta pieza en la vista de ensayo">\ud83c\udfa4 Ensayar esta pieza</a>' +
          '<button type="button" class="btn btn-sm btn-danger" data-del="' + t.id + '">🗑 Eliminar</button>' +
          '</div></details>';
      }).join('');
      list.querySelectorAll('[data-del]').forEach(function (b) {
        b.addEventListener('click', function () {
          if (window.confirm('¿Eliminar este texto y todas sus versiones? Esta acción no se puede deshacer.')) {
            STORE.deleteTexto(b.getAttribute('data-del'));
            refresh();
            UTIL.toast('Texto eliminado.');
          }
        });
      });
      bindEtqItem(list, refresh);
      bindSugerenciasEtq(list);
      bindTecnicaPicker(list);
      refrescarSugerencias(view);
    }

    bindSugerenciasEtq(view);
    bindTecnicaPicker(view);
    view.querySelector('#tx-persona').addEventListener('change', function (e) {
      view.querySelector('#tx-persona-info').innerHTML = e.target.value ? personaJuegoHTML(e.target.value) : '';
    });
    view.querySelector('#tx-q').addEventListener('input', UTIL.debounce(function (e) {
      filtroQTx = normTxt(e.target.value.trim());
      refresh();
    }, 150));
    view.querySelector('#tx-f-estado').addEventListener('change', function (e) {
      filtroEstadoTx = e.target.value;
      refresh();
    });
    view.querySelector('#tx-orden').addEventListener('change', function (e) {
      filtroOrdenTx = e.target.value;
      refresh();
    });
    view.querySelector('#tx-arch-btn').addEventListener('click', function () {
      verArchTx = !verArchTx;
      refresh();
    });
    function txCrear() {
      var tit = view.querySelector('#tx-titulo').value.trim();
      if (!tit) { UTIL.toast('Dale un título al texto.', 'err'); return; }
      var elegidos = Array.prototype.slice.call(view.querySelectorAll('#tx-bits input:checked')).map(function (i) { return i.value; });
      var partes = [];
      elegidos.forEach(function (bid) {
        var b = STORE.data.bits.filter(function (x) { return x.id === bid; })[0];
        if (b) partes.push(b.texto || '');
      });
      var t = STORE.addTexto({
        titulo: tit,
        contenido: partes.join('\n\n'),
        etiquetas: view.querySelector('#tx-etq').value.split(',').map(function (s) { return s.trim(); }).filter(Boolean),
        bitId: elegidos[0] || '',
        personaId: view.querySelector('#tx-persona').value,
        estado: elegidos.length ? 'Primera versión' : 'Idea'
      });
      elegidos.forEach(function (bid) { if (bid !== elegidos[0]) STORE.registrarUsoTexto(t.id, 'bit', bid); });
      view.querySelector('#tx-titulo').value = '';
      view.querySelector('#tx-etq').value = '';
      refresh();
      if (elegidos.length) UTIL.toast('Texto creado a partir de ' + elegidos.length + ' bit(s), como copia única.');
      window.location.hash = '#/texto/' + t.id;
    }
    Array.prototype.forEach.call(view.querySelectorAll('[data-tx-add]'), function (bAdd) { bAdd.addEventListener('click', txCrear); });

    (function () {
      var ans = STORE.data.analisis || [];
      if (!ans.length) return;
      var sec = view.querySelector('.an-viejos');
      sec.hidden = false;
      view.querySelector('.an-viejos-lista').innerHTML = ans.map(function (a) {
        return '<article class="item-row"><span class="item-main"><strong>' + UTIL.esc(a.titulo) + '</strong>' +
          '<span class="muted"> · ' + UTIL.words(a.texto) + ' palabras · ' + UTIL.fmtDate(a.modificado) + '</span></span>' +
          '<button type="button" class="btn btn-sm btn-ghost" data-an-a-texto="' + a.id + '">Convertir en texto</button></article>';
      }).join('');
      view.querySelectorAll('[data-an-a-texto]').forEach(function (b) {
        b.addEventListener('click', function () {
          var a = ans.filter(function (x) { return x.id === b.getAttribute('data-an-a-texto'); })[0];
          if (!a) return;
          var t2 = STORE.addTexto({ titulo: a.titulo.replace(/^Análisis: /, ''), contenido: a.texto, estado: 'Primera versión' });
          UTIL.toast('Análisis convertido en texto: ahora lo marcas con pastillas dentro del editor.');
          window.location.hash = '#/texto/' + t2.id;
          window.dispatchEvent(new HashChangeEvent('hashchange'));
        });
      });
    })();

    refresh();
    if (window.EXPORTER) window.EXPORTER.mount(actions, { type: 'cuaderno-seccion', titulo: 'Biblioteca de textos' });
  };

  var ROLES = ['', 'Preparación', 'Remate', 'Acting', 'Nota escénica', 'Observación', 'Contexto', 'Premisa', 'Setup', 'Desvío', 'Tag', 'Act-out', 'Pausa', 'Callback', 'Chuta emocional'];

  function parrafosDe(txt) {
    var ps = String(txt || '').split(/\n\s*\n/).map(function (s) { return s.trim(); }).filter(Boolean);
    if (ps.length <= 1) ps = String(txt || '').split('\n').map(function (s) { return s.trim(); }).filter(Boolean);
    return ps;
  }

  /* Turno 27: las pastillas se anclan al TEXTO de cada párrafo (estructuraAnclada),
     no a su posición: editar, mover o añadir párrafos ya no desplaza las pastillas. */
  function estructuraDesdePartes(partes) {
    return (partes || []).filter(function (p) { return p && p.rol && p.txt; }).map(function (p) { return { t: p.txt, r: p.rol }; });
  }
  function estructuraDesdeTexto(contenido, pares) {
    return String(contenido || '').split(/\n\s*\n/).map(function (x) { return x.trim(); }).filter(Boolean).map(function (p) {
      var np = normParrafo(p);
      var rol = '';
      for (var i = 0; i < (pares || []).length; i++) {
        var nt = normParrafo(pares[i].txt);
        if (!nt) continue;
        if (np === nt || np.indexOf(nt) !== -1 || nt.indexOf(np) !== -1) { rol = pares[i].rol; break; }
      }
      return rol ? { t: p, r: rol } : null;
    }).filter(Boolean);
  }
  function normParrafo(s) {
    return String(s || '').replace(/\s+/g, ' ').trim().toLowerCase();
  }
  function palabrasClave(s) {
    return normParrafo(s).replace(/[^\p{L}\p{N}]+/gu, ' ').split(' ').filter(Boolean);
  }
  function parecido(a, b) {
    var A = palabrasClave(a), B = palabrasClave(b);
    if (!A.length || !B.length) return 0;
    var cuenta = {};
    A.forEach(function (w) { cuenta[w] = (cuenta[w] || 0) + 1; });
    var comunes = 0;
    B.forEach(function (w) { if (cuenta[w]) { comunes++; cuenta[w]--; } });
    return (2 * comunes) / (A.length + B.length);
  }
  var UMBRAL_ANCLA = 0.5;
  function estructuraAnclada(t) {
    if (!Array.isArray(t.estructuraAnclada)) {
      var vieja = Array.isArray(t.estructura) ? t.estructura : [];
      var ps = parrafosDe(t.contenido);
      t.estructuraAnclada = [];
      vieja.forEach(function (r, i) { if (r && ps[i]) t.estructuraAnclada.push({ t: ps[i], r: r }); });
      if (t.estructuraAnclada.length) STORE.saveTexto(t.id, { estructuraAnclada: t.estructuraAnclada });
    }
    return t.estructuraAnclada;
  }
  function rolesPorParrafo(t) {
    var ps = parrafosDe(t.contenido);
    var anch = estructuraAnclada(t).filter(function (a) { return a && a.r; });
    var out = ps.map(function () { return ''; });
    var usados = anch.map(function () { return false; });
    ps.forEach(function (p, i) {
      var np = normParrafo(p);
      for (var k = 0; k < anch.length; k++) {
        if (usados[k]) continue;
        if (normParrafo(anch[k].t) === np) { out[i] = anch[k].r; usados[k] = true; break; }
      }
    });
    var pares = [];
    anch.forEach(function (a, k) {
      if (usados[k]) return;
      if (!normParrafo(a.t)) return;
      ps.forEach(function (p, i) {
        if (out[i]) return;
        if (!normParrafo(p)) return;
        var s = parecido(a.t, p);
        if (s >= UMBRAL_ANCLA) pares.push({ k: k, i: i, s: s });
      });
    });
    pares.sort(function (x, y) { return y.s - x.s; });
    pares.forEach(function (p) {
      if (usados[p.k] || out[p.i]) return;
      out[p.i] = anch[p.k].r;
      usados[p.k] = true;
    });
    return out;
  }
  function anclarRol(t, i, rol) {
    var ps = parrafosDe(t.contenido);
    var anch = estructuraAnclada(t);
    var np = normParrafo(ps[i] || '');
    var a = anch.filter(function (x) { return normParrafo(x.t) === np; })[0];
    if (!a) {
      var exactos = {};
      ps.forEach(function (p) { exactos[normParrafo(p)] = true; });
      var mejor = -1, ms = 0;
      anch.forEach(function (x, k) {
        if (exactos[normParrafo(x.t)]) return;
        var s = parecido(x.t, ps[i] || '');
        if (s > ms) { ms = s; mejor = k; }
      });
      if (mejor >= 0 && ms >= UMBRAL_ANCLA) { a = anch[mejor]; a.t = ps[i] || ''; }
    }
    if (!a) { a = { t: ps[i] || '', r: '' }; anch.push(a); }
    a.r = rol;
    t.estructuraAnclada = anch;
    STORE.saveTexto(t.id, { estructuraAnclada: anch, estructura: rolesPorParrafo(t) });
  }
  N.rolesPorParrafo = rolesPorParrafo;
  N.normParrafo = normParrafo;
  N.estructuraDesdePartes = estructuraDesdePartes;
  N.estructuraDesdeTexto = estructuraDesdeTexto;
  N.paresDeItem = paresDeItem;

  function diffPalabras(viejo, nuevo) {
    var MAX = 2500;
    var a = String(viejo || '').trim().split(/\s+/).filter(Boolean);
    var b = String(nuevo || '').trim().split(/\s+/).filter(Boolean);
    if (!a.length && !b.length) return null;
    if (a.length > MAX || b.length > MAX) return null;
    var n = a.length, m = b.length, w = m + 1;
    var dp = new Int32Array((n + 1) * w);
    for (var i = n - 1; i >= 0; i--) {
      for (var j = m - 1; j >= 0; j--) {
        dp[i * w + j] = a[i] === b[j] ? dp[(i + 1) * w + j + 1] + 1 : Math.max(dp[(i + 1) * w + j], dp[i * w + j + 1]);
      }
    }
    var ops = [], x = 0, y = 0;
    while (x < n && y < m) {
      if (a[x] === b[y]) { ops.push(['=', a[x]]); x++; y++; }
      else if (dp[(x + 1) * w + y] >= dp[x * w + y + 1]) { ops.push(['-', a[x]]); x++; }
      else { ops.push(['+', b[y]]); y++; }
    }
    while (x < n) { ops.push(['-', a[x]]); x++; }
    while (y < m) { ops.push(['+', b[y]]); y++; }
    var html = '', k = 0, ins = 0, del = 0;
    while (k < ops.length) {
      var op = ops[k][0];
      if (op === '=') { html += UTIL.esc(ops[k][1]) + ' '; k++; continue; }
      var buf = [];
      while (k < ops.length && ops[k][0] === op) { buf.push(ops[k][1]); k++; }
      if (op === '-') { del++; html += '<del>' + UTIL.esc(buf.join(' ')) + '</del> '; }
      else { ins++; html += '<ins>' + UTIL.esc(buf.join(' ')) + '</ins> '; }
    }
    return { html: html, antes: n, despues: m, ins: ins, del: del };
  }

  function diffLadoALado(viejo, nuevo) {
    var d = diffPalabras(viejo, nuevo);
    if (d) {
      return '<div class="diff diff-words"><p class="diff-stats muted">Palabras: antes ' + d.antes + ' · después ' + d.despues +
        ' · añadidas ' + d.ins + ' · eliminadas ' + d.del + '</p>' +
        '<div class="diff-inline mono">' + d.html + '</div></div>';
    }
    var lineasV = String(viejo || '').split('\n');
    var lineasN = String(nuevo || '').split('\n');
    var max = Math.max(lineasV.length, lineasN.length);
    var out = '<div class="diff"><div class="diff-col"><h5>Versión anterior</h5><div class="diff-old mono">';
    for (var i = 0; i < max; i++) out += (lineasV[i] || '') + '\n';
    out += '</div></div><div class="diff-col"><h5>Versión actual</h5><div class="diff-new mono">';
    for (var j = 0; j < max; j++) out += (lineasN[j] || '') + '\n';
    out += '</div></div></div>';
    return out;
  }

  function rolColor(rol) {
    if (!rol || !window.ANALYSIS) return '';
    var key = { 'Preparaci\u00f3n': 'setup', 'Acting': 'actout', 'Nota esc\u00e9nica': 'pausa' }[rol];
    var tp = window.ANALYSIS.TIPOS.filter(function (x) { return key ? x.key === key : x.nombre === rol; })[0];
    return tp ? tp.color : '';
  }
  function rgba(hex, a) {
    var m = /^#([0-9a-f]{6})$/i.exec(hex || '');
    if (!m) return hex;
    var v = parseInt(m[1], 16);
    return 'rgba(' + ((v >> 16) & 255) + ',' + ((v >> 8) & 255) + ',' + (v & 255) + ',' + a + ')';
  }
  function hlHTML(texto, est) {
    var trozos = String(texto || '').split('\n');
    if (!trozos.length || (trozos.length === 1 && !trozos[0])) return '';
    var parrafos = [], porLinea = [], enPar = false, actual = -1;
    trozos.forEach(function (l) {
      if (l.trim()) {
        if (!enPar) { actual = parrafos.length; parrafos.push(l); enPar = true; }
        else parrafos[actual] += '\n' + l;
        porLinea.push(actual);
      } else { enPar = false; porLinea.push(-1); }
    });
    return trozos.map(function (l, k) {
      var pi = porLinea[k];
      if (pi < 0) return '';
      var col = rolColor((est || [])[pi] || '');
      if (!col) return UTIL.esc(l);
      var lead = l.match(/^\s*/)[0];
      var core = l.replace(/^\s+/, '').replace(/\s+$/, '');
      var trail = l.slice(lead.length + core.length);
      if (!core) return UTIL.esc(l);
      return UTIL.esc(lead) + '<mark style="background:' + rgba(col, 0.2) + '; box-shadow: inset 3px 0 0 ' + col + '">' + UTIL.esc(core) + '</mark>' + UTIL.esc(trail);
    }).join('\n');
  }

  function composicionHTML(t) {
    var ps = parrafosDe(t.contenido);
    var est = rolesPorParrafo(t);
    if (!ps.length) return '<p class="muted">Escribe el contenido y aquí verás su composición, párrafo a párrafo: elige la pastilla de cada uno en su desplegable.</p>';
    return '<div class="comp-texto">' + ps.map(function (pp, i) {
      var rol = est[i] || '';
      var clsChip = rol === 'Remate' ? ' comp-remate' : rol === 'Acting' ? ' comp-acting' : rol === 'Nota escénica' ? ' comp-nota' : rol ? ' comp-prep' : ' comp-nada';
      var clsP = rol === 'Remate' ? ' comp-p-remate' : rol === 'Acting' ? ' comp-p-acting' : rol === 'Nota escénica' ? ' comp-p-nota' : '';
      var col = rolColor(rol);
      var chipSt = col ? ' style="background:' + col + '"' : '';
      var pSt = col ? ' style="border-left-color:' + col + '"' : '';
      var sel = '<select class="comp-select" data-est-i="' + i + '" aria-label="Pastilla del párrafo ' + (i + 1) + '">' + ROLES.map(function (r) {
        return '<option value="' + r + '"' + (rol === r ? ' selected' : '') + '>' + (r || 'Sin marcar') + '</option>';
      }).join('') + '</select>';
      return '<div class="comp-p' + clsP + '"' + pSt + '><div class="comp-cab"><span class="estr-num">' + (i + 1) + '</span>' +
        '<span class="comp-chip pastilla-chip' + clsChip + '"' + chipSt + '>' + (rol || 'sin marcar') + '</span>' + sel + '</div>' +
        '<span class="comp-txt">' + UTIL.esc(pp) + '</span></div>';
    }).join('') + '</div>';
  }

  function estructuraNanardHTML(t) {
    var ps = parrafosDe(t.contenido);
    var est = rolesPorParrafo(t);
    var nPrep = 0, nRem = 0, nAct = 0;
    ps.forEach(function (pp, i) {
      var rol = est[i] || '';
      if (rol === 'Preparaci\u00f3n') nPrep++;
      if (rol === 'Remate') nRem++;
      if (rol === 'Acting') nAct++;
    });
    var faltan = [];
    if (!nPrep) faltan.push('marca al menos un p\u00e1rrafo como Preparaci\u00f3n: tu apertura crea la expectativa');
    if (!nRem) faltan.push('marca los Remates: sin ellos la versi\u00f3n final no destaca los pagos');
    if (ps.length > 2 && !nAct) faltan.push('un Acting de vez en cuando da aire visual (Dean)');
    var msg = 'Estructura para narrar: 1) Apertura \u2014 tu preparaci\u00f3n m\u00e1s fuerte o la promesa del show. 2) Desarrollo \u2014 cada remate prepara el siguiente. 3) Remate acumulado \u2014 el m\u00e1s fuerte, cerca del final. 4) Callback final \u2014 retoma un remate anterior: el p\u00fablico premia la memoria compartida.' +
      (faltan.length ? ' Falta: ' + faltan.join('; ') + '.' : ' Composici\u00f3n completa: l\u00e9elo en voz alta: la prueba real es el mic.');
    return window.NANARD.box(msg);
  }
  N.renderTexto = function (id, view, actions) {
    var t = STORE.data.textos.find(function (x) { return x.id === id; });
    if (!t) { view.innerHTML = '<p class="muted">Texto no encontrado. <a href="#/textos">Volver a la biblioteca</a>.</p>'; return; }

    view.innerHTML = '<header class="page-head"><p class="page-kicker"><a href="#/textos">← Mis textos</a></p><h2>' + UTIL.esc(t.titulo) + '</h2>' +
      '<p class="page-sub">Creado: ' + UTIL.fmtDate(t.creado) + ' · Modificado: ' + UTIL.fmtDate(t.modificado) + '</p></header>' +
      '<section class="nb-form">' +
      '<div class="form-grid">' +
      '<label>Título<input id="ed-titulo" type="text" value="' + UTIL.esc(t.titulo) + '"></label>' +
      '<label>Estado' + selectEstados(t.estado) + '</label>' +
      '<label>Etiquetas (reutilizables)' + etqInput('ed-etq', etqDe(t).join(', ')) + '</label>' +
      '<label>Persona escénica que narra' + selectPersonas('ed-persona', t.personaId) + '</label>' +
      etqDatalist() +
      '</div>' +
      '<label>Contenido (leer en voz alta mientras escribes: es la prueba definitiva)<span class="hl-wrap"><pre id="ed-hl" class="hl-back mono" aria-hidden="true"></pre><textarea id="ed-contenido" class="mono" rows="18">' + UTIL.esc(t.contenido) + '</textarea></span></label>' +
      '<div class="an-toolbar no-print" id="ed-pastillas"><span class="muted">Colócate en un párrafo del texto y pulsa su pastilla (Nanard te sugiere una); también puedes cambiarla en «Cómo está construido el texto»:</span>' +
      '<div class="an-pastillas">' + (window.ANALYSIS ? window.ANALYSIS.TIPOS : []).map(function (tp) {
        return '<button type="button" class="pastilla an-pick" data-anpick="' + tp.key + '" style="background:' + tp.color + '">' + UTIL.esc(tp.nombre) + '</button>';
      }).join('') + '</div>' +
      '<p class="muted an-sug" id="ed-pastilla-sug"></p></div>' +
      '<div class="an-leyenda no-print"><dt></dt>' + (window.ANALYSIS ? window.ANALYSIS.TIPOS : []).map(function (tp) {
        return '<div><dt><span class="pastilla" style="background:' + tp.color + '">' + UTIL.esc(tp.nombre) + '</span></dt><dd>' + window.ANALYSIS.LEYENDA[tp.key] + '</dd></div>';
      }).join('') + '</div>' +
      '<details class="section tx-material no-print"><summary>Añadir material del cuaderno al cursor</summary><div class="section-body"><div id="tx-material-lista" class="mat-chips">' + materialChipsHTML() + '</div></div></details>' +
      '<p class="muted" id="ed-stats">' + UTIL.words(t.contenido) + ' palabras · ~' + duracionEstimada(t.contenido) + ' min estimados (140 palabras/min + 30 % por risas) <span id="ed-dirty" class="chip ed-dirty" hidden>Cambios sin guardar</span></p>' +
      '<label>Notas<textarea id="ed-notas" rows="3">' + UTIL.esc(t.notas || '') + '</textarea></label>' +
      '<div class="nb-actions">' +
      '<button type="button" class="btn" data-ed-save>Guardar nueva versión</button>' +
      '<button type="button" class="btn btn-ghost" data-ed-silencioso>Guardar sin crear versión (mismo contenido)</button>' +
      '</div></section>' +
      '<section class="section ensayo-seccion no-print"><h3>\uD83C\uDFA4 Ensayo: leer, memorizar, grabar</h3><div class="section-body" id="ensayo-wrap"></div></section>' +
      '<section class="section comp-seccion"><h3>Cómo está construido el texto</h3><div class="section-body" id="comp-wrap">' +
      estructuraNanardHTML(t) +
      composicionHTML(t) +
      '</div></section>' +
      '<section class="section persona-rasgos"><h3>Personalidad de la persona escénica</h3><div class="section-body" id="rasgos-wrap">' +
      window.NANARD.box('La persona no es decoración: la actitud domina CÓMO dices cada frase; la contradicción central es donde vive tu humor; "cómo quieres que me vean" decide qué oculta tu setup y qué revela tu remate; el defecto-superpoder da el tono del acting. Elige solo los rasgos que alimentan ESTE texto: son los mismos que ya guían tus ideas, chistes y bits.') +
      '<div id="rasgos-lista"></div></div></section>' +
      '<section class="section"><h3>Historial de versiones (<span id="ver-count">' + t.versiones.length + '</span>)</h3>' +
      '<div id="versiones-list">' + (t.versiones.length
        ? t.versiones.map(function (v, i) {
          return '<article class="version-item" data-ver="' + i + '"><header>' +
            '<strong>Versión de ' + UTIL.fmtDate(v.fecha) + '</strong>' +
            '<span>' + UTIL.words(v.contenido) + ' palabras</span></header>' +
            '<div class="nb-actions">' +
            '<button type="button" class="btn btn-sm btn-ghost" data-ver-comparar>Comparar con la actual</button>' +
            '<button type="button" class="btn btn-sm btn-ghost" data-ver-restaurar>Restaurar esta versión</button>' +
            '<button type="button" class="btn btn-sm btn-ghost btn-danger" data-ver-eliminar>Eliminar versión</button>' +
            '</div><div class="diff-zone" hidden></div></article>';
        }).join('')
        : '<p class="muted">Aún no hay versiones anteriores. Cuando guardes un cambio de contenido, la versión previa se archivará aquí automáticamente.</p>') +
      '</div></section>';

    var contenido = view.querySelector('#ed-contenido');
    var hlBack = view.querySelector('#ed-hl');
    function textoVivo() {
      var t2 = STORE.data.textos.find(function (x) { return x.id === id; });
      if (!t2) return null;
      var live = {};
      for (var k in t2) { if (Object.prototype.hasOwnProperty.call(t2, k)) live[k] = t2[k]; }
      live.contenido = contenido.value;
      return live;
    }
    function estructuraActual() {
      var t2 = textoVivo();
      return t2 ? rolesPorParrafo(t2) : [];
    }
    function pintaHl() {
      if (!hlBack) return;
      hlBack.innerHTML = hlHTML(contenido.value, estructuraActual());
      hlBack.scrollTop = contenido.scrollTop;
      hlBack.scrollLeft = contenido.scrollLeft;
    }
    pintaHl();
    contenido.addEventListener('scroll', function () {
      hlBack.scrollTop = contenido.scrollTop;
      hlBack.scrollLeft = contenido.scrollLeft;
    });
    function refrescarConstruido() {
      var t2 = textoVivo();
      var wrap = view.querySelector('#comp-wrap');
      if (wrap && t2) wrap.innerHTML = estructuraNanardHTML(t2) + composicionHTML(t2);
    }
    (function () {
      var wrap = view.querySelector('#comp-wrap');
      if (!wrap) return;
      wrap.addEventListener('change', function (ev) {
        var sel = ev.target && ev.target.closest ? ev.target.closest('[data-est-i]') : null;
        if (!sel) return;
        var t2 = textoVivo();
        if (!t2) return;
        anclarRol(t2, parseInt(sel.getAttribute('data-est-i'), 10), sel.value);
        refrescarConstruido();
        pintaHl();
        UTIL.toast(sel.value ? 'Pastilla puesta: ' + sel.value : 'Pastilla quitada.');
      });
    })();
    function bindMaterial() {
      var wrap = view.querySelector('#tx-material-lista');
      if (!wrap) return;
      wrap.querySelectorAll('[data-mat]').forEach(function (chip) {
        chip.addEventListener('click', function () {
          var it = materialItems()[parseInt(chip.getAttribute('data-mat'), 10)];
          if (!it) return;
          var txtIns = it.txt;
          if (it.tipoId !== 'bit') {
            txtIns = String(txtIns || '').split('\n').map(function (l) { return l.trim(); }).filter(Boolean).join('\n\n');
          }
          insertarEnCursor(txtIns);
          STORE.registrarUsoTexto(id, it.tipoId, it.oid);
          var t2 = textoVivo();
          if (!t2) return;
          var pares = paresDeItem(it);
          var anchos = anclajeImportado(txtIns, pares);
          if (anchos.length) {
            t2.estructuraAnclada = (t2.estructuraAnclada || []).concat(anchos);
            STORE.saveTexto(t2.id, { estructuraAnclada: t2.estructuraAnclada, estructura: rolesPorParrafo(t2) });
          }
          refrescarConstruido();
          pintaHl();
        });
      });
    }
    function insertarEnCursor(txt) {
      if (!txt) return;
      var ini = contenido.selectionStart != null ? contenido.selectionStart : contenido.value.length;
      var fin = contenido.selectionEnd != null ? contenido.selectionEnd : ini;
      var antes = contenido.value.slice(0, ini);
      var desp = contenido.value.slice(fin);
      var sep = antes && !/\n$/.test(antes) ? '\n\n' : (antes ? '\n' : '');
      contenido.value = antes + sep + txt + '\n\n' + desp.replace(/^\n+/, '');
      contenido.dispatchEvent(new Event('input'));
      UTIL.toast('Bloque insertado en el texto.');
    }
    bindMaterial();
    if (window.ENSAYO && window.IDBTAKES) ENSAYO.render(view.querySelector('#ensayo-wrap'), textoVivo);
    contenido.addEventListener('input', UTIL.debounce(function () {
      var w = UTIL.words(contenido.value);
      view.querySelector('#ed-stats').childNodes[0].textContent = w + ' palabras · ~' + (w ? Math.max(1, Math.round((w / 140) * 1.3)) : 0) + ' min estimados (140 palabras/min + 30 % por risas) ';
      view.querySelector('#ed-dirty').hidden = contenido.value === STORE.data.textos.find(function (x) { return x.id === id; }).contenido;
      refrescarConstruido();
      pintaHl();
    }, 400));

    (function () {
      var parrafosActivos = [];
      function spanosDe(valor) {
        var spans = [], acum = 0, dentro = false, comienzo = 0;
        var total = String(valor || '').length;
        String(valor || '').split('\n').forEach(function (l) {
          var ini = acum; acum += l.length + 1;
          if (l.trim()) { if (!dentro) { dentro = true; comienzo = ini; } }
          else if (dentro) { dentro = false; spans.push([comienzo, ini]); }
        });
        if (dentro) spans.push([comienzo, total]);
        return spans;
      }
      function parrafosDeSeleccion() {
        var ini = contenido.selectionStart != null ? contenido.selectionStart : 0;
        var fin = contenido.selectionEnd != null ? contenido.selectionEnd : ini;
        if (fin < ini) { var tmp = ini; ini = fin; fin = tmp; }
        var spans = spanosDe(contenido.value);
        var res = [];
        if (ini === fin) {
          spans.forEach(function (sp, i) { if (ini >= sp[0] && ini <= sp[1]) res.push(i); });
        } else {
          spans.forEach(function (sp, i) { if (sp[0] < fin && sp[1] > ini) res.push(i); });
        }
        if (!res.length && spans.length) {
          var mejor = -1, dista = Infinity;
          spans.forEach(function (sp, i) {
            var d = ini <= sp[0] ? sp[0] - ini : (ini >= sp[1] ? ini - sp[1] : 0);
            if (d < dista) { dista = d; mejor = i; }
          });
          if (mejor >= 0) res.push(mejor);
        }
        return res;
      }
      function parrafoDeSeleccion() {
        var sel = parrafosDeSeleccion();
        return sel.length ? sel[0] : -1;
      }
      function textoParrafo(i) {
        var ps = String(contenido.value || '').split(/\n\s*\n/).map(function (s) { return s.trim(); }).filter(Boolean);
        if (ps.length <= 1) ps = String(contenido.value || '').split('\n').map(function (s) { return s.trim(); }).filter(Boolean);
        return ps[i] || '';
      }
      function actualizarEst(i) {
        var est = (STORE.data.textos.find(function (x) { return x.id === id; }).estructura || []).slice();
        return est[i] || '';
      }
      function pintarSugerencia() {
        var sug = view.querySelector('#ed-pastilla-sug');
        var i = parrafoDeSeleccion();
        if (i < 0 || !window.ANALYSIS) { if (sug) sug.textContent = ''; return; }
        var fs = textoParrafo(i);
        var key = window.ANALYSIS.sugerirTipo(fs, i, contenido.value.split(/\n\s*\n/).filter(function (s) { return s.trim(); }).length);
        var t = window.ANALYSIS.TIPOS.filter(function (x) { return x.key === key; })[0];
        view.querySelectorAll('.an-pick').forEach(function (b) { b.classList.toggle('sug', b.getAttribute('data-anpick') === key); });
        if (sug) sug.innerHTML = t ? 'Nanard sugiere <span class="pastilla" style="background:' + t.color + '">' + UTIL.esc(t.nombre) + '</span> para este párrafo (' + window.ANALYSIS.LEYENDA[key] + ')' : '';
      }
      function recordActivo() { parrafosActivos = parrafosDeSeleccion(); }
      contenido.addEventListener('mouseup', function () { recordActivo(); pintarSugerencia(); });
      contenido.addEventListener('keyup', function () { recordActivo(); pintarSugerencia(); });
      contenido.addEventListener('focus', recordActivo);
      contenido.addEventListener('click', recordActivo);
      contenido.addEventListener('input', recordActivo);
      view.querySelectorAll('[data-anpick]').forEach(function (b) {
        b.addEventListener('click', function () {
          var key = b.getAttribute('data-anpick');
          var t2 = window.ANALYSIS ? window.ANALYSIS.TIPOS.filter(function (x) { return x.key === key; })[0] : null;
          if (!t2) return;
          var rolNombre = { setup: 'Preparación', actout: 'Acting', pausa: 'Nota escénica' }[key] || t2.nombre;
          var t2 = textoVivo();
          if (!t2) return;
          var est = rolesPorParrafo(t2);
          var sel = parrafosActivos.length ? parrafosActivos : parrafosDeSeleccion();
          if (!sel.length) { UTIL.toast('Coloca el cursor dentro de un párrafo para marcarlo.', 'err'); return; }
          var ya = sel.every(function (i) { return est[i] === rolNombre; });
          sel.forEach(function (i) { anclarRol(t2, i, ya ? '' : rolNombre); });
          pintarSugerencia();
          refrescarConstruido();
          pintaHl();
          UTIL.toast((ya ? 'Pastilla quitada' : 'Pastilla puesta: ' + rolNombre) + ' — ' + window.ANALYSIS.LEYENDA[key]);
        });
      });
    })();

    view.querySelector('[data-ed-save]').addEventListener('click', function () {
      var nuevoTitulo = view.querySelector('#ed-titulo').value.trim();
      if (!nuevoTitulo) { UTIL.toast('El título no puede estar vacío.', 'err'); return; }
      var antes = t.contenido;
      STORE.saveTexto(id, {
        titulo: nuevoTitulo,
        contenido: contenido.value,
        estado: view.querySelector('.nb-form select').value,
        notas: view.querySelector('#ed-notas').value,
        personaId: view.querySelector('#ed-persona').value,
        etiquetas: view.querySelector('#ed-etq').value.split(',').map(function (s) { return s.trim(); }).filter(Boolean)
      });
      var despues = STORE.data.textos.find(function (x) { return x.id === id; });
      if (despues.versiones.length > t.versiones.length) {
        UTIL.toast('Versión guardada. La anterior queda archivada en el historial.');
      } else {
        UTIL.toast('Guardado (el contenido no había cambiado).');
      }
      N.renderTexto(id, view, actions);
    });

    view.querySelector('[data-ed-silencioso]').addEventListener('click', function () {
      var actual = STORE.data.textos.find(function (x) { return x.id === id; });
      var val = contenido.value;
      if (val !== actual.contenido) {
        UTIL.toast('El contenido ha cambiado: usa "Guardar nueva versión" para no perderlo.', 'err');
        return;
      }
      STORE.saveTexto(id, {
        titulo: view.querySelector('#ed-titulo').value.trim(),
        estado: view.querySelector('.nb-form select').value,
        notas: view.querySelector('#ed-notas').value,
        personaId: view.querySelector('#ed-persona').value,
        etiquetas: view.querySelector('#ed-etq').value.split(',').map(function (s) { return s.trim(); }).filter(Boolean)
      });
      UTIL.toast('Guardado sin nueva versión.');
      N.renderTexto(id, view, actions);
    });

    (function () {
      var rasgosLista = view.querySelector('#rasgos-lista');
      function rasgosMarcados() {
        return Array.prototype.slice.call(rasgosLista.querySelectorAll('[data-rasgo]:checked')).map(function (x) { return x.getAttribute('data-rasgo'); });
      }
      function renderRasgos() {
        var pid = view.querySelector('#ed-persona').value;
        var p = (STORE.getPersonas() || []).filter(function (x) { return x.id === pid; })[0];
        if (!p) {
          rasgosLista.innerHTML = '<p class="muted">Sin persona escénica asignada: elige una arriba (o créala en «Mis personajes») y sus rasgos aparecerán aquí para elegir cuáles usar en este texto.</p>';
          return;
        }
        var sel = t.personaRasgos || [];
        rasgosLista.innerHTML = PERSONA_CAMPOS.filter(function (c) { return ['comoMeVen', 'contradiccionCentral', 'defectoSuperpoder', 'actitud'].indexOf(c.key) >= 0; }).map(function (c) {
          var v = (p.campos || {})[c.key] || '';
          return '<label class="rasgo-fila"><input type="checkbox" data-rasgo="' + c.key + '"' + (sel.indexOf(c.key) >= 0 ? ' checked' : '') + '' + '> <span><strong>' + UTIL.esc(c.label) + '</strong>' + (v ? '<em>' + UTIL.esc(v) + '</em>' : '<em class="muted">(sin rellenar en Mis personajes)</em>') + '</span></label>';
        }).join('') +
          '<div class="nb-actions"><button type="button" class="btn btn-sm" id="rasgos-insertar">Insertar los rasgos marcados en el texto</button><span class="muted">La selección se guarda sola al marcar cada rasgo.</span></div>';
        rasgosLista.querySelectorAll('[data-rasgo]').forEach(function (cb) {
          cb.addEventListener('change', function () { STORE.saveTexto(id, { personaRasgos: rasgosMarcados() }); });
        });
        var ins = rasgosLista.querySelector('#rasgos-insertar');
        if (ins) ins.addEventListener('click', function () {
          var pid2 = view.querySelector('#ed-persona').value;
          var p2 = (STORE.getPersonas() || []).filter(function (x) { return x.id === pid2; })[0];
          var marcados = rasgosMarcados();
          if (!p2 || !marcados.length) { UTIL.toast('Marca al menos un rasgo rellenado de la persona escénica.', 'err'); return; }
          var lineas = marcados.map(function (k) {
            var c = PERSONA_CAMPOS.filter(function (x) { return x.key === k; })[0];
            return '🎭 ' + p2.nombre + ' — ' + c.label + ': ' + ((p2.campos || {})[k] || '');
          }).join('\n');
          insertarEnCursor(lineas);
          UTIL.toast('Rasgos de «' + p2.nombre + '» insertados en el texto.');
        });
      }
      renderRasgos();
      view.querySelector('#ed-persona').addEventListener('change', function () {
        STORE.saveTexto(id, { personaId: this.value, personaRasgos: [] });
        t = STORE.data.textos.find(function (x) { return x.id === id; });
        renderRasgos();
      });
    })();

    view.querySelectorAll('.version-item').forEach(function (item) {
      var i = parseInt(item.getAttribute('data-ver'), 10);
      var zone = item.querySelector('.diff-zone');
      item.querySelector('[data-ver-comparar]').addEventListener('click', function () {
        if (!zone.hidden) { zone.hidden = true; return; }
        zone.innerHTML = diffLadoALado(t.versiones[i].contenido, contenido.value);
        zone.hidden = false;
      });
      item.querySelector('[data-ver-restaurar]').addEventListener('click', function () {
        if (window.confirm('Se restaurará esta versión y la actual se archivará también en el historial. ¿Continuar?')) {
          STORE.restoreTextoVersion(id, i);
          UTIL.toast('Versión restaurada; la anterior queda archivada.');
          N.renderTexto(id, view, actions);
        }
      });
      item.querySelector('[data-ver-eliminar]').addEventListener('click', function () {
        if (window.confirm('¿Eliminar definitivamente esta versión del historial?')) {
          STORE.deleteTextoVersion(id, i);
          N.renderTexto(id, view, actions);
        }
      });
    });

    if (window.EXPORTER) window.EXPORTER.mount(actions, {
      type: 'texto', id: id, titulo: t.titulo,
      beforeExport: function () {
        var guardado = STORE.data.textos.find(function (x) { return x.id === id; });
        if (guardado && contenido.value !== guardado.contenido) {
          UTIL.toast('\uD83E\uDDBE Nanard: hay cambios sin guardar. Pulsa \u00abGuardar nueva versión» antes de imprimir, o el PDF saldrá con la versión anterior.', 'err');
        }
      }
    });
  };

  if (document.addEventListener) document.addEventListener('keydown', function (ev) {
    if (!(ev.ctrlKey || ev.metaKey) || ev.key !== 'Enter') return;
    var el = document.activeElement;
    if (!el || !el.closest) return;
    var zona = el.closest('.nb-form-crear, .edit-zone');
    if (!zona) return;
    var btn = zona.querySelector('[data-principal]');
    if (!btn) return;
    ev.preventDefault();
    btn.click();
  });

  window.NOTEBOOK = N;
})();
