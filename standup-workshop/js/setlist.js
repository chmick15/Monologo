/* Constructor de set lists: elige elementos del cuaderno (ideas, chistes,
   bits, textos o líneas libres), ordénalos, estima duraciones y curva de
   energía, y comprueba apertura, cierre y tiempo total vs objetivo.
   Persistencia: STORE.data.setlists[{ id, titulo, objetivoMin, items, notas }]
   donde items = [{ refId, refType, titulo, duracionMin, energia, cierre }]. */
(function () {
  'use strict';

  var S = {};
  var PPM = 130;

  function itemNuevo() {
    return { refId: '', refType: 'libre', titulo: '', duracionMin: 0, energia: 3, cierre: false };
  }

  function catalogo() {
    var out = [];
    STORE.data.bits.forEach(function (b) {
      out.push({ refType: 'bit', refId: b.id, label: 'Bit · ' + (b.titulo || 'sin título'), duracionSugerida: parseFloat(b.duracion) || null });
    });
    STORE.data.chistes.forEach(function (c, i) {
      var p = c.punchline || c.setup || ('chiste ' + (i + 1));
      out.push({ refType: 'chiste', refId: c.id, label: 'Chiste · ' + String(p).slice(0, 50), duracionSugerida: 0.5 });
    });
    STORE.data.textos.forEach(function (t) {
      var est = UTIL.words(t.contenido) / PPM;
      out.push({ refType: 'texto', refId: t.id, label: 'Texto · ' + (t.titulo || 'sin título'), duracionSugerida: Math.round(est * 10) / 10 });
    });
    STORE.data.ideas.forEach(function (i2) {
      out.push({ refType: 'idea', refId: i2.id, label: 'Idea · ' + (i2.titulo || 'sin título'), duracionSugerida: null });
    });
    return out;
  }

  function totalMin(items) {
    return Math.round(items.reduce(function (a, it) { return a + (parseFloat(it.duracionMin) || 0); }, 0) * 10) / 10;
  }

  function curvaEnergiaHTML(items) {
    if (items.length < 2) return '<p class="muted">Con dos o más elementos verás aquí la curva de energía del show.</p>';
    var w = Math.max(320, items.length * 60), h = 150, pad = 24;
    var step = (w - pad * 2) / (items.length - 1);
    var pts = items.map(function (it, i) {
      var e = Math.min(5, Math.max(1, parseFloat(it.energia) || 3));
      var x = pad + i * step;
      var y = h - pad - ((e - 1) / 4) * (h - pad * 2);
      return { x: x, y: y, e: e };
    });
    var path = pts.map(function (p, i) { return (i ? 'L' : 'M') + p.x.toFixed(1) + ',' + p.y.toFixed(1); }).join(' ');
    var dots = pts.map(function (p) { return '<circle cx="' + p.x.toFixed(1) + '" cy="' + p.y.toFixed(1) + '" r="4" fill="#663399"/>'; }).join('');
    var lineas = '<line x1="' + pad + '" y1="' + (h - pad) + '" x2="' + (w - pad) + '" y2="' + (h - pad) + '" stroke="#ccc"/>' +
      '<line x1="' + pad + '" y1="' + pad + '" x2="' + pad + '" y2="' + (h - pad) + '" stroke="#ccc"/>' +
      '<text x="' + (pad - 6) + '" y="' + (pad + 4) + '" text-anchor="end" font-size="10">5</text>' +
      '<text x="' + (pad - 6) + '" y="' + (h - pad + 4) + '" text-anchor="end" font-size="10">1</text>';
    return '<svg class="chart" viewBox="0 0 ' + w + ' ' + h + '" role="img" aria-label="Curva de energía del set list">' + lineas +
      '<path d="' + path + '" fill="none" stroke="#663399" stroke-width="2.5"/>' + dots + '</svg>' +
      '<p class="muted">Energía (1–5) por elemento en el orden del show. Sube hacia el final y cae en picado en el cierre: es la forma clásica (ver módulo 18).</p>';
  }

  function comprobacionesHTML(sl) {
    var items = sl.items, notas = [];
    var total = totalMin(items);
    var obj = parseFloat(sl.objetivoMin) || 0;
    if (!items.length) notas.push('El set list está vacío: añade elementos desde tu cuaderno.');
    else {
      var primero = items[0], ultimo = items[items.length - 1];
      if ((parseFloat(primero.energia) || 3) < 3 && !primero.cierre) notas.push('Apertura floja: el primer elemento debería entrar con energía 3 o más.');
      if (ultimo.cierre) notas.push('Cierre marcado ✓. Recuerda: el cierre por defecto es tu remate más seguro, no el más valiente.');
      else notas.push('Ningún elemento marcado como cierre: marca el último con la casilla «cierre».');
      if (obj) {
        if (total > obj * 1.1) notas.push('Te pasas del objetivo (' + total + ' min > ' + obj + ' min): corta algo antes de que lo corte el organizador.');
        else if (total < obj * 0.9) notas.push('Te queda corto (' + total + ' min < ' + obj + ' min): deja hueco para el material que nace en el escenario.');
        else notas.push('Duración dentro del objetivo ✓ (' + total + ' min de ' + obj + ').');
      }
      var sinDur = items.filter(function (it) { return !(parseFloat(it.duracionMin) > 0); }).length;
      if (sinDur) notas.push(sinDur + ' elemento(s) sin duración estimada: la suma no es fiable todavía.');
    }
    return '<ul class="compact">' + notas.map(function (n) { return '<li>' + n + '</li>'; }).join('') + '</ul>';
  }

  S.render = function (view, actions, arg) {
    if (!arg) { renderLista(view, actions); return; }
    var sl = STORE.data.setlists.find(function (x) { return x.id === arg; });
    if (!sl) {
      view.innerHTML = '<header class="page-head"><h2>Set list no encontrado</h2></header>';
      return;
    }
    renderEditor(view, actions, sl);
  };

  function renderLista(view, actions) {
    var lista = STORE.data.setlists;
    view.innerHTML =
      '<header class="page-head"><p class="page-kicker">Herramientas</p><h2>Set lists</h2>' +
      '<p class="page-sub">El constructor de tu orden de show: elige material de tu cuaderno, ordénalo, estima tiempos y revisa la curva de energía antes del mic.</p></header>' +
      '<section class="section"><h3>Nuevo set list</h3><div class="section-body">' +
      '<form id="sl-nueva"><input class="in" id="sl-titulo" placeholder="Título (ej.: Open mic La Chispa — 22:00)">' +
      '<input class="in" id="sl-objetivo" type="number" min="1" max="90" step="0.5" placeholder="Minutos objetivo (ej.: 5)">' +
      '<button type="submit" class="btn">Crear</button></form></div></section>' +
      '<section class="section"><h3>Mis set lists (' + lista.length + ')</h3><div class="section-body">' +
      (lista.length ? lista.map(function (sl) {
        var total = totalMin(sl.items);
        return '<article class="item-row"><span class="item-main"><a href="#/setlist/' + sl.id + '">' + UTIL.esc(sl.titulo) + '</a>' +
          '<span class="muted"> · ' + sl.items.length + ' elementos · ' + total + ' / ' + sl.objetivoMin + ' min · ' + UTIL.fmtDate(sl.modificado) + '</span></span>' +
          '<button type="button" class="btn btn-ghost btn-sm" data-del-sl="' + sl.id + '">Eliminar</button></article>';
      }).join('') : '<p class="muted">Aún no hay set lists. Empieza con uno de 5 minutos: dos bits y tres chistes.</p>') +
      '</div></section>';

    view.querySelector('#sl-nueva').addEventListener('submit', function (e) {
      e.preventDefault();
      var sl = STORE.addSetlist({
        titulo: view.querySelector('#sl-titulo').value.trim(),
        objetivoMin: parseFloat(view.querySelector('#sl-objetivo').value) || 5
      });
      window.location.hash = '#/setlist/' + sl.id;
      window.dispatchEvent(new HashChangeEvent('hashchange'));
    });
    view.querySelectorAll('[data-del-sl]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        if (!window.confirm('¿Eliminar este set list?')) return;
        STORE.deleteSetlist(btn.getAttribute('data-del-sl'));
        S.render(view, actions, '');
      });
    });
  }

  function renderEditor(view, actions, sl) {
    var cat = catalogo();
    var total = totalMin(sl.items);
    var html =
      '<header class="page-head"><p class="page-kicker">Set list</p><h2>' + UTIL.esc(sl.titulo) + '</h2>' +
      '<p class="page-sub">Ordena los elementos arrastrando las filas (o con subir/bajar), ajusta duración y energía. El tiempo total y las comprobaciones se recalculan al guardar.</p></header>' +
      '<section class="section"><h3>Elementos (' + sl.items.length + ')</h3><div class="section-body">';

    html += sl.items.length ? sl.items.map(function (it, i) {
      return '<div class="sl-row" data-i="' + i + '" draggable="true">' +
        '<span class="sl-orden" title="Arrastra la fila para reordenar">' + (i + 1) + '</span>' +
        '<span class="sl-titulo">' + UTIL.esc(it.titulo || '(sin título)') + ' <span class="muted">(' + it.refType + ')</span></span>' +
        '<label class="sl-mini">min <input class="in sl-min" data-i="' + i + '" type="number" step="0.5" min="0" value="' + (it.duracionMin || 0) + '"></label>' +
        '<label class="sl-mini">energía <select class="sl-ene" data-i="' + i + '">' + [1, 2, 3, 4, 5].map(function (n) {
          return '<option value="' + n + '"' + (parseInt(it.energia, 10) === n ? ' selected' : '') + '>' + n + '</option>';
        }).join('') + '</select></label>' +
        '<label class="sl-mini sl-check"><input type="checkbox" class="sl-cierre" data-i="' + i + '"' + (it.cierre ? ' checked' : '') + '> cierre</label>' +
        '<span class="sl-btns">' +
        '<button type="button" class="btn btn-ghost btn-sm" data-subir="' + i + '" ' + (i === 0 ? 'disabled' : '') + '>↑</button>' +
        '<button type="button" class="btn btn-ghost btn-sm" data-bajar="' + i + '" ' + (i === sl.items.length - 1 ? 'disabled' : '') + '>↓</button>' +
        '<button type="button" class="btn btn-ghost btn-sm" data-quitar="' + i + '">✕</button>' +
        '</span></div>';
    }).join('') : '<p class="muted">Sin elementos todavía. Añádelos desde tu cuaderno abajo.</p>';

    html += '<p><strong>Total: ' + total + ' min</strong> de un objetivo de ' + sl.objetivoMin + ' min</p>' +
      '<div class="sl-add">' +
      '<select id="sl-pick" class="in"><option value="">— Añadir de mi cuaderno —</option>' +
      cat.map(function (c, i) { return '<option value="' + i + '">' + UTIL.esc(c.label) + (c.duracionSugerida ? ' (~' + c.duracionSugerida + ' min)' : '') + '</option>'; }).join('') +
      '</select><button type="button" class="btn" id="sl-add-cat">Añadir</button>' +
      '<input class="in" id="sl-libre" placeholder="O una línea libre (ej.: entradilla de bienvenida)">' +
      '<button type="button" class="btn btn-ghost" id="sl-add-libre">Añadir libre</button>' +
      '</div></div></section>' +
      '<section class="section"><h3>Curva de energía</h3><div class="section-body">' + curvaEnergiaHTML(sl.items) + '</div></section>' +
      '<section class="section"><h3>Comprobaciones</h3><div class="section-body">' + comprobacionesHTML(sl) + '</div></section>' +
      '<section class="section"><h3>Notas del día (sala, público, aprendizajes)</h3><div class="section-body">' +
      '<textarea id="sl-notas" class="in" rows="4" placeholder="Sala: … / Público: … / Qué funcionó…">' + UTIL.esc(sl.notas || '') + '</textarea>' +
      '<button type="button" class="btn" id="sl-guardar-notas">Guardar notas</button></div></section>';

    view.innerHTML = html;
    if (window.EXPORTER && sl.items.length) window.EXPORTER.mount(actions, { type: 'setlist', id: sl.id });

    function persistir(mut) {
      mut(sl);
      STORE.updateSetlist(sl.id, { items: sl.items, notas: sl.notas, objetivoMin: sl.objetivoMin });
      S.render(view, actions, sl.id);
    }

    view.querySelector('#sl-add-cat').addEventListener('click', function () {
      var idx = parseInt(view.querySelector('#sl-pick').value, 10);
      if (isNaN(idx) || !cat[idx]) return;
      var c = cat[idx];
      var it = itemNuevo();
      it.refType = c.refType; it.refId = c.refId; it.titulo = c.label.replace(/^[A-Za-z]+ · /, '');
      if (c.duracionSugerida) it.duracionMin = c.duracionSugerida;
      persistir(function (s) { s.items.push(it); });
    });
    view.querySelector('#sl-add-libre').addEventListener('click', function () {
      var v = view.querySelector('#sl-libre').value.trim();
      if (!v) return;
      var it = itemNuevo();
      it.titulo = v; it.refType = 'libre';
      persistir(function (s) { s.items.push(it); });
    });
    view.querySelectorAll('[data-subir]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var i = parseInt(btn.getAttribute('data-subir'), 10);
        if (i <= 0) return;
        persistir(function (s) { var tmp = s.items[i - 1]; s.items[i - 1] = s.items[i]; s.items[i] = tmp; });
      });
    });
    view.querySelectorAll('[data-bajar]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var i = parseInt(btn.getAttribute('data-bajar'), 10);
        if (i >= sl.items.length - 1) return;
        persistir(function (s) { var tmp = s.items[i + 1]; s.items[i + 1] = s.items[i]; s.items[i] = tmp; });
      });
    });
    (function () {
      var origen = null;
      view.querySelectorAll('.sl-row').forEach(function (row) {
        row.addEventListener('dragstart', function (e) {
          origen = parseInt(row.getAttribute('data-i'), 10);
          row.classList.add('sl-drag');
          e.dataTransfer.effectAllowed = 'move';
          try { e.dataTransfer.setData('text/plain', String(origen)); } catch (err) { /* IE */ }
        });
        row.addEventListener('dragend', function () { row.classList.remove('sl-drag'); });
        row.addEventListener('dragover', function (e) {
          e.preventDefault();
          e.dataTransfer.dropEffect = 'move';
          row.classList.add('sl-over');
        });
        row.addEventListener('dragleave', function () { row.classList.remove('sl-over'); });
        row.addEventListener('drop', function (e) {
          e.preventDefault();
          row.classList.remove('sl-over');
          var destino = parseInt(row.getAttribute('data-i'), 10);
          if (isNaN(origen) || isNaN(destino) || origen === destino) return;
          persistir(function (s) {
            var movido = s.items.splice(origen, 1)[0];
            s.items.splice(destino, 0, movido);
          });
        });
      });
    })();

    view.querySelectorAll('[data-quitar]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        persistir(function (s) { s.items.splice(parseInt(btn.getAttribute('data-quitar'), 10), 1); });
      });
    });
    view.querySelectorAll('.sl-min').forEach(function (inp) {
      inp.addEventListener('change', function () {
        var i = parseInt(inp.getAttribute('data-i'), 10);
        sl.items[i].duracionMin = parseFloat(inp.value) || 0;
        STORE.updateSetlist(sl.id, { items: sl.items });
      });
    });
    view.querySelectorAll('.sl-ene').forEach(function (sel) {
      sel.addEventListener('change', function () {
        var i = parseInt(sel.getAttribute('data-i'), 10);
        sl.items[i].energia = parseInt(sel.value, 10) || 3;
        STORE.updateSetlist(sl.id, { items: sl.items });
      });
    });
    view.querySelectorAll('.sl-cierre').forEach(function (chk) {
      chk.addEventListener('change', function () {
        var i = parseInt(chk.getAttribute('data-i'), 10);
        sl.items[i].cierre = chk.checked;
        STORE.updateSetlist(sl.id, { items: sl.items });
      });
    });
    view.querySelector('#sl-guardar-notas').addEventListener('click', function () {
      STORE.updateSetlist(sl.id, { notas: view.querySelector('#sl-notas').value });
      UTIL.toast('Notas guardadas.');
    });
  }

  S.buildPrint = function (sl) {
    var total = totalMin(sl.items);
    var filas = sl.items.map(function (it, i) {
      return '<tr><td>' + (i + 1) + '</td><td>' + UTIL.esc(it.titulo) + '</td><td>' + (it.refType) + '</td><td>' +
        (it.duracionMin || '—') + '</td><td>' + (it.energia || '—') + '/5</td><td>' + (it.cierre ? 'CIERRE' : '') + '</td></tr>';
    }).join('');
    return '<h2>Orden del show</h2><table><thead><tr><th>#</th><th>Elemento</th><th>Tipo</th><th>Min</th><th>Energía</th><th>Cierre</th></tr></thead><tbody>' +
      filas + '</tbody></table>' +
      '<p><strong>Total: ' + total + ' min de ' + sl.objetivoMin + ' min objetivo</strong></p>' +
      '<h2>Comprobaciones</h2>' + comprobacionesHTML(sl) +
      (sl.notas ? '<h2>Notas del día</h2><div>' + UTIL.esc(sl.notas) + '</div>' : '');
  };

  window.SETLISTS = S;
})();
