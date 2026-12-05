/* Révision et partage (renombre de la vista transversal del cuaderno): textos, bits y chistes.
   Ninguna copia: cada fila es una referencia viva al elemento original.
   El marcado manual "compartido" vive EN el elemento; la seleccion con
   checkboxes genera un perfil .nrd parcial que Comedy Buddy puede abrir. */
(function () {
  'use strict';
  if (!window.UTIL || !window.STORE) return;
  var U = window.UTIL;
  var E = {};

  var TABS = [
    { id: 'todos', nombre: 'Tous' },
    { id: 'trabajados', nombre: 'Travaillés / Partagés' },
    { id: 'validados', nombre: 'Validés' }
  ];
  var TIPOS = [
    { clave: 'Texte', plural: 'Textes', emoji: '\uD83D\uDCDD' },
    { clave: 'Bit', plural: 'Bits', emoji: '\uD83C\uDFAC' },
    { clave: 'Blague', plural: 'Blagues', emoji: '\uD83D\uDE02' }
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
      out.push({ tipo: 'Texte', emoji: '\uD83D\uDCDD', id: t.id, titulo: t.titulo || 'Texte sans titre', estado: t.estado || 'Idée', compartido: !!t.compartido, texto: t.contenido || '', ref: '#/texto/' + t.id, fecha: t.modificado });
    });
    (d.bits || []).forEach(function (b) {
      out.push({ tipo: 'Bit', emoji: '\uD83C\uDFAC', id: b.id, titulo: b.titulo || 'Bit sans titre', estado: b.estado || 'Idée', compartido: !!b.compartido, texto: b.texto || '', ref: '#/bits', fecha: b.modificado });
    });
    (d.chistes || []).forEach(function (c) {
      out.push({ tipo: 'Blague', emoji: '\uD83D\uDE02', id: c.id, titulo: c.premisa || 'Blague sans prémisse', estado: c.estado || 'Idée', compartido: !!c.compartido, texto: [c.setup, c.punchline].filter(Boolean).join('\n'), ref: '#/chistes', fecha: c.modificado });
    });
    out.sort(function (x, y) { return String(y.fecha || '').localeCompare(String(x.fecha || '')); });
    return out;
  }

  function esValidado(it) {
    return it.estado === 'Validé' || it.estado === 'Testé en public';
  }

  function estadoChip(estado) {
    var cls = { 'Archivé': 'st-archivado', 'Validé': 'st-validado', 'Testé en public': 'st-probado' }[estado] || '';
    return '<span class="chip ' + cls + '">' + U.esc(estado) + '</span>';
  }

  function filaHTML(it, tab) {
    return '<div class="esc-fila">' +
      '<input type="checkbox" class="esc-check" data-esc-check="' + it.tipo + ':' + it.id + '"' + (E._sel[it.tipo + ':' + it.id] ? ' checked' : '') + ' title="Sélectionner pour partager">' +
      '<span aria-hidden="true">' + it.emoji + '</span>' +
      '<a class="esc-tit" href="' + it.ref + '">' + U.esc(it.titulo) + '</a>' +
      '<span class="chip">' + it.tipo + '</span>' +
      estadoChip(it.estado) +
      (tab === 'trabajados' ? '<span class="chip">🤝 partagé</span>' : '') +
      (tab === 'validados' ? '<span class="chip st-validado">✓ validé</span>' : '') +
      '</div>';
  }

  E.render = function (view, actions) {
    if (window.EXPORTER && actions) window.EXPORTER.mount(actions, { type: 'escritos', titulo: 'Révision et partage' });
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
      '<span class="muted">' + (nSel === 1 ? '1 écrit sélectionné' : nSel + ' écrits sélectionnés') + '</span>' +
      '<button type="button" class="btn" data-esc-enviar' + (nSel ? '' : ' disabled') + '>🤝 Partager la sélection (télécharger .nrd)</button>' +
      '<button type="button" class="btn btn-ghost" data-esc-limpiar' + (nSel ? '' : ' disabled') + '>Retirer la sélection</button>' +
      '</div>';

    var grupos = TIPOS.map(function (t) {
      var delTipo = vis.filter(function (it) { return it.tipo === t.clave; });
      if (!delTipo.length) return '';
      return '<details class="esc-grupo"><summary class="esc-grupo-sum">' + t.emoji + ' ' + t.plural + ' (' + delTipo.length + ')</summary><div class="esc-grupo-body">' +
        delTipo.map(function (it) { return filaHTML(it, tab); }).join('') +
        '</div></details>';
    }).join('');

    var lista = grupos || '<p class="muted">' + (tab === 'trabajados'
      ? 'Aucun écrit partagé pour l’instant : clique « Partager » sur un écrit pour le travailler (scène, Comedy Buddy, retours).'
      : tab === 'validados'
        ? 'Rien de validé pour l’instant : marque « Validé » ou « Testé en public » dans le cahier et ça apparaîtra ici.'
        : 'Il n’y a pas encore d’écrits : crée des textes, des bits ou des blagues dans le cahier.') + '</p>';

    view.innerHTML =
      '<header class="page-head"><p class="page-kicker">Cahier</p><h2>Révision et partage</h2>' +
      '<p class="page-sub">Les trois étapes de tes pièces en un seul lieu, groupées par type de document. Sans copies : chaque ligne vit dans Mes textes, Mes bits ou Mes blagues. Sélectionne avec les cases et partage un .nrd qui s’ouvre dans Comedy Buddy.</p></header>' +
      '<div class="esc-tabs">' + tabsHTML + '</div>' +
      '<div class="esc-filtros"><input id="esc-buscar" type="search" placeholder="Chercher dans mes écrits…" value="' + U.esc(E._filtro) + '"></div>' +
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
  };

  function descargarSeleccion() {
    var sel = Object.keys(E._sel).map(function (k) {
      var p = k.split(':');
      return { tipo: p[0].toLowerCase(), id: p[1] };
    });
    if (!sel.length) return;
    sel.forEach(function (s) { window.STORE.setCompartido(s.tipo, s.id, true); });
    window.STORE.exportEscritos(sel, '').then(function (json) {
      var blob = new Blob([json], { type: 'application/json' });
      var url = URL.createObjectURL(blob);
      var a = document.createElement('a');
      a.href = url;
      a.download = 'escritos-compartidos-' + (window.STORE.isoDayLocal ? window.STORE.isoDayLocal() : '') + '.nrd';
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(function () { URL.revokeObjectURL(url); }, 2000);
      U.toast('Fichier .nrd avec ' + sel.length + ' écrits téléchargé : ouvre-le dans Comedy Buddy.');
    });
  }

  E.coleccion = coleccion;
  E.esValidado = esValidado;
  window.ESCRITOS = E;
})();
