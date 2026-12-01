/* Mis escritos: vistas puras sobre el cuaderno (textos, bits, chistes).
   Ninguna copia: cada fila es una referencia viva al elemento original.
   El marcado manual "compartido" vive EN el elemento; la seleccion con
   checkboxes genera un perfil .nrd parcial que Comedy Buddy puede abrir. */
(function () {
  'use strict';
  if (!window.UTIL || !window.STORE) return;
  var U = window.UTIL;
  var E = {};

  var TABS = [
    { id: 'todos', nombre: 'Todos' },
    { id: 'trabajados', nombre: 'Trabajados / Compartidos' },
    { id: 'validados', nombre: 'Validados' }
  ];
  var TIPOS = [
    { clave: 'Texto', plural: 'Textos', emoji: '\uD83D\uDCDD' },
    { clave: 'Bit', plural: 'Bits', emoji: '\uD83C\uDFAC' },
    { clave: 'Chiste', plural: 'Chistes', emoji: '\uD83D\uDE02' }
  ];

  E._tab = 'todos';
  E._filtro = '';
  E._sel = {};

  function norm(t) {
    return String(t || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  }

  function coleccion() {
    var d = window.STORE.data, out = [];
    (d.textos || []).forEach(function (t) {
      out.push({ tipo: 'Texto', emoji: '\uD83D\uDCDD', id: t.id, titulo: t.titulo || 'Texto sin t\u00edtulo', estado: t.estado || 'Idea', compartido: !!t.compartido, texto: t.contenido || '', ref: '#/texto/' + t.id, fecha: t.modificado });
    });
    (d.bits || []).forEach(function (b) {
      out.push({ tipo: 'Bit', emoji: '\uD83C\uDFAC', id: b.id, titulo: b.titulo || 'Bit sin t\u00edtulo', estado: b.estado || 'Idea', compartido: !!b.compartido, texto: b.texto || '', ref: '#/bits', fecha: b.modificado });
    });
    (d.chistes || []).forEach(function (c) {
      out.push({ tipo: 'Chiste', emoji: '\uD83D\uDE02', id: c.id, titulo: c.premisa || 'Chiste sin premisa', estado: c.estado || 'Idea', compartido: !!c.compartido, texto: [c.setup, c.punchline].filter(Boolean).join('\n'), ref: '#/chistes', fecha: c.modificado });
    });
    out.sort(function (x, y) { return String(y.fecha || '').localeCompare(String(x.fecha || '')); });
    return out;
  }

  function esValidado(it) {
    return it.estado === 'Validado' || it.estado === 'Probado en p\u00fablico';
  }

  function estadoChip(estado) {
    var cls = { 'Archivado': 'st-archivado', 'Validado': 'st-validado', 'Probado en p\u00fablico': 'st-probado' }[estado] || '';
    return '<span class="chip ' + cls + '">' + U.esc(estado) + '</span>';
  }

  function filaHTML(it, tab) {
    return '<div class="esc-fila">' +
      '<input type="checkbox" class="esc-check" data-esc-check="' + it.tipo + ':' + it.id + '"' + (E._sel[it.tipo + ':' + it.id] ? ' checked' : '') + ' title="Seleccionar para compartir">' +
      '<span aria-hidden="true">' + it.emoji + '</span>' +
      '<a class="esc-tit" href="' + it.ref + '">' + U.esc(it.titulo) + '</a>' +
      '<span class="chip">' + it.tipo + '</span>' +
      estadoChip(it.estado) +
      (tab === 'trabajados' ? '<span class="chip">\uD83E\uDD1D compartido</span>' : '') +
      (tab === 'validados' ? '<span class="chip st-validado">\u2713 validado</span>' : '') +
      '<button type="button" class="btn btn-sm ' + (it.compartido ? '' : 'btn-ghost') + '" data-esc-compartir="' + it.tipo + ':' + it.id + '">' + (it.compartido ? 'Dejar de compartir' : '\uD83E\uDD1D Compartir') + '</button>' +
      '</div>';
  }

  E.render = function (view) {
    var items = coleccion();
    var tab = E._tab;
    var vis = items.filter(function (it) {
      if (tab === 'trabajados') return it.compartido;
      if (tab === 'validados') return esValidado(it);
      return true;
    });
    var f = norm(E._filtro);
    if (f) vis = vis.filter(function (it) { return norm(it.titulo + ' ' + it.texto).indexOf(f) !== -1; });

    var counts = { todos: items.length, trabajados: items.filter(function (i) { return i.compartido; }).length, validados: items.filter(esValidado).length };
    var tabsHTML = TABS.map(function (t) {
      return '<button type="button" class="esc-tab' + (tab === t.id ? ' activa' : '') + '" data-esc-tab="' + t.id + '">' + U.esc(t.nombre) + ' (' + counts[t.id] + ')</button>';
    }).join('');

    var nSel = Object.keys(E._sel).length;
    var acciones =
      '<div class="esc-actions">' +
      '<span class="muted">' + (nSel === 1 ? '1 escrito seleccionado' : nSel + ' escritos seleccionados') + '</span>' +
      '<button type="button" class="btn" data-esc-enviar' + (nSel ? '' : ' disabled') + '>\uD83E\uDD1D Compartir la selecci\u00f3n (descargar .nrd)</button>' +
      '<button type="button" class="btn btn-ghost" data-esc-limpiar' + (nSel ? '' : ' disabled') + '>Quitar selecci\u00f3n</button>' +
      '</div>';

    var grupos = TIPOS.map(function (t) {
      var delTipo = vis.filter(function (it) { return it.tipo === t.clave; });
      if (!delTipo.length) return '';
      return '<details class="esc-grupo" open><summary class="esc-grupo-sum">' + t.emoji + ' ' + t.plural + ' (' + delTipo.length + ')</summary><div class="esc-grupo-body">' +
        delTipo.map(function (it) { return filaHTML(it, tab); }).join('') +
        '</div></details>';
    }).join('');

    var lista = grupos || '<p class="muted">' + (tab === 'trabajados'
      ? 'Ning\u00fan escrito compartido todav\u00eda: pulsa \u00abCompartir\u00bb en un escrito para trabajarlo (escenario, Comedy Buddy, devoluciones).'
      : tab === 'validados'
        ? 'Nada validado todav\u00eda: marca \u00abValidado\u00bb o \u00abProbado en p\u00fablico\u00bb en el cuaderno y aparecer\u00e1 aqu\u00ed.'
        : 'A\u00fan no hay escritos: crea textos, bits o chistes en el cuaderno.') + '</p>';

    view.innerHTML =
      '<header class="page-head"><p class="page-kicker">Cuaderno</p><h2>Mis escritos</h2>' +
      '<p class="page-sub">Las tres etapas de tus piezas en un solo lugar, agrupadas por tipo de documento. Sin copias: cada fila vive en Mis textos, Mis bits o Mis chistes. Selecciona con las casillas y comparte un .nrd que se abre en Comedy Buddy.</p></header>' +
      '<div class="esc-tabs">' + tabsHTML + '</div>' +
      '<div class="esc-filtros"><input id="esc-buscar" type="search" placeholder="Buscar en mis escritos\u2026" value="' + U.esc(E._filtro) + '"></div>' +
      acciones +
      '<div id="esc-lista">' + lista + '</div>';

    view.querySelectorAll('[data-esc-tab]').forEach(function (b) {
      b.addEventListener('click', function () { E._tab = b.getAttribute('data-esc-tab'); E.render(view); });
    });
    var buscar = view.querySelector('#esc-buscar');
    buscar.addEventListener('input', function () { E._filtro = buscar.value; });
    buscar.addEventListener('change', function () { E.render(view); });
    view.querySelectorAll('[data-esc-check]').forEach(function (cb) {
      cb.addEventListener('change', function () {
        var k = cb.getAttribute('data-esc-check');
        if (cb.checked) E._sel[k] = true; else delete E._sel[k];
        E.render(view);
      });
    });
    view.querySelector('[data-esc-enviar]').addEventListener('click', descargarSeleccion);
    view.querySelector('[data-esc-limpiar]').addEventListener('click', function () {
      E._sel = {};
      E.render(view);
    });
    view.querySelectorAll('[data-esc-compartir]').forEach(function (b) {
      b.addEventListener('click', function () {
        var parts = b.getAttribute('data-esc-compartir').split(':');
        var actual = coleccion().filter(function (x) { return x.tipo === parts[0] && x.id === parts[1]; })[0];
        var it = window.STORE.setCompartido(parts[0].toLowerCase(), parts[1], actual ? !actual.compartido : true);
        if (it) U.toast(it.compartido ? 'Escrito compartido: lo ver\u00e1s en Trabajados / Compartidos y en Comedy Buddy.' : 'Escrito retirado de compartidos.');
        E.render(view);
      });
    });
  };

  function descargarSeleccion() {
    var sel = Object.keys(E._sel).map(function (k) {
      var p = k.split(':');
      return { tipo: p[0].toLowerCase(), id: p[1] };
    });
    if (!sel.length) return;
    var json = window.STORE.exportEscritos(sel, '');
    var blob = new Blob([json], { type: 'application/json' });
    var url = URL.createObjectURL(blob);
    var a = document.createElement('a');
    a.href = url;
    a.download = 'escritos-compartidos-' + (window.STORE.isoDayLocal ? window.STORE.isoDayLocal() : '') + '.nrd';
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(function () { URL.revokeObjectURL(url); }, 2000);
    U.toast('Archivo .nrd con ' + sel.length + ' escritos descargado: \u00e1brelo en Comedy Buddy.');
  }

  E.coleccion = coleccion;
  E.esValidado = esValidado;
  window.ESCRITOS = E;
})();
