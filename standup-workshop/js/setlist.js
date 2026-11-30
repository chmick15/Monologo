/* Constructor de set lists: elige elementos del cuaderno (ideas, chistes,
   bits, textos o líneas libres), ordénalos, estima duraciones y curva de
   energía, y comprueba apertura, cierre y tiempo total vs objetivo.
   Persistencia: STORE.data.setlists[{ id, titulo, objetivoMin, items, notas }]
   donde items = [{ refId, refType, titulo, duracionMin, energia, cierre }]. */
(function () {
  'use strict';

  var S = {};
  var PPM = 130;

  /* ---------- Modal para elegir elementos viendo su contenido ---------- */
  function escSL(ev) { if (ev.key === 'Escape') cerrarModalSL(); }
  function cerrarModalSL() {
    var ov = document.querySelector('.modal-overlay');
    if (ov) ov.remove();
    document.removeEventListener('keydown', escSL);
  }
  function abrirModalSL(html) {
    cerrarModalSL();
    var ov = document.createElement('div');
    ov.className = 'modal-overlay';
    ov.innerHTML = '<div class="modal-box modal-box-wide" role="dialog" aria-modal="true"><button type="button" class="modal-x" aria-label="Cerrar">\u2715</button><div class="modal-cuerpo">' + html + '</div></div>';
    document.body.appendChild(ov);
    ov.querySelector('.modal-x').addEventListener('click', cerrarModalSL);
    ov.addEventListener('click', function (ev) { if (ev.target === ov) cerrarModalSL(); });
    document.addEventListener('keydown', escSL);
  }
  function pickerModalHTML(cat) {
    var GRUPOS = [
      { key: 'bit', nombre: 'Bits', icono: '\uD83E\uDE95' },
      { key: 'chiste', nombre: 'Chistes', icono: '\uD83C\uDFAF' },
      { key: 'texto', nombre: 'Textos', icono: '\uD83D\uDCD3' },
      { key: 'idea', nombre: 'Ideas', icono: '\uD83D\uDCA1' }
    ];
    var out = '<h3 class="tec-modal-t">Elegir elementos del cuaderno</h3>' +
      '<p class="muted">Despliega cada elemento para ver cómo está construido (consigna, persona y contenido). Añádelo al set: después podrás escribir su nota y ajustar duración y energía sin tocar el original.</p>';
    GRUPOS.forEach(function (g) {
      var its = cat.map(function (c, i) { return { c: c, i: i }; }).filter(function (x) { return x.c.refType === g.key; });
      if (!its.length) return;
      out += '<details class="sl-pick-grupo" open><summary>' + g.icono + ' ' + g.nombre + ' (' + its.length + ')</summary><div class="sl-pick-lista">' +
        its.map(function (x) {
          var c = contenidoDe(x.c.refType, x.c.refId);
          var per = c && c.personaId ? personaDe(c.personaId) : null;
          var cuerpo = '';
          if (per) cuerpo += '<p class="sl-prev-persona">\uD83C\uDFAD ' + UTIL.esc(per.nombre) + '</p>';
          if (c && c.consigna) cuerpo += '<p class="sl-consigna"><strong>Consigna original:</strong> ' + UTIL.esc(c.consigna) + '</p>';
          if (c) cuerpo += '<div class="sl-preview-texto">' + (cuerpoHTML(c) || '<p class="muted">(sin contenido escrito todavía)</p>') + '</div>';
          else cuerpo += '<p class="muted">(sin contenido)</p>';
          return '<details class="sl-pick-item"><summary>' + UTIL.esc(x.c.label) + '</summary>' +
            '<div class="sl-preview-body">' + cuerpo +
            '<div class="nb-actions"><button type="button" class="btn btn-sm" data-sl-pick-add="' + x.i + '">Añadir al set</button></div>' +
            '</div></details>';
        }).join('') + '</div></details>';
    });
    if (!cat.length) out += '<p class="muted">Tu cuaderno está vacío: crea ideas, chistes, bits o textos primero.</p>';
    return out;
  }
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

  function personaDe(pid) {
    if (!pid) return null;
    return (STORE.getPersonas() || []).filter(function (x) { return x.id === pid; })[0] || null;
  }
  function lineasDe(s) {
    return String(s || '').split('\n').map(function (x) { return x.trim(); }).filter(Boolean);
  }
  function parrafosDe(txt) {
    var ps = String(txt || '').split('\n\s*\n').map(function (s) { return s.trim(); }).filter(Boolean);
    if (ps.length <= 1) ps = String(txt || '').split('\n').map(function (s) { return s.trim(); }).filter(Boolean);
    return ps;
  }
  /* Contenido real del elemento del cuaderno, para previsualizar y exportar. */
  function contenidoDe(refType, refId) {
    if (refType === 'bit') {
      var b = STORE.data.bits.find(function (x) { return x.id === refId; });
      return b ? { setup: '', parrafos: parrafosDe(b.texto), remates: lineasDe(b.punchlines), roles: null, personaId: b.personaId, consigna: b.premisa || '', href: '#/bits' } : null;
    }
    if (refType === 'chiste') {
      var c = STORE.data.chistes.find(function (x) { return x.id === refId; });
      return c ? { setup: c.setup || '', parrafos: [], remates: [c.punchline].concat(lineasDe(c.tags)).filter(Boolean), roles: null, personaId: c.personaId, consigna: c.premisa || '', href: '#/chistes' } : null;
    }
    if (refType === 'texto') {
      var t = STORE.data.textos.find(function (x) { return x.id === refId; });
      if (!t) return null;
      return { setup: '', parrafos: parrafosDe(t.contenido), remates: [], roles: t.estructura || null, personaId: t.personaId, consigna: '', href: '#/texto/' + t.id };
    }
    if (refType === 'idea') {
      var i2 = STORE.data.ideas.find(function (x) { return x.id === refId; });
      return i2 ? { setup: '', parrafos: [i2.idea, i2.observacion, i2.opinion, i2.angulo].filter(Boolean), remates: [], roles: null, personaId: '', consigna: i2.opinion || i2.angulo || '', href: '#/ideas' } : null;
    }
    return null;
  }
  /* Firma del contenido de un elemento: sirve para detectar si el cuaderno
     cambio desde que el elemento se añadio al set (nueva version). */
  function textoFirmaDe(refType, refId) {
    if (refType === 'bit') {
      var b = STORE.data.bits.find(function (x) { return x.id === refId; });
      return b ? String(b.texto || '') : '';
    }
    if (refType === 'chiste') {
      var c = STORE.data.chistes.find(function (x) { return x.id === refId; });
      return c ? [c.setup, c.punchline].concat(lineasDe(c.tags)).filter(Boolean).join('\n') : '';
    }
    if (refType === 'texto') {
      var t = STORE.data.textos.find(function (x) { return x.id === refId; });
      return t ? String(t.contenido || '') : '';
    }
    if (refType === 'idea') {
      var i2 = STORE.data.ideas.find(function (x) { return x.id === refId; });
      return i2 ? [i2.idea, i2.opinion].filter(Boolean).join('\n') : '';
    }
    return '';
  }
  /* Indicaciones de juego e interpretacion cuando el elemento lleva persona. */
  function personaJuegoMiniHTML(per) {
    var campos = (per && per.campos) || {};
    var filas = [];
    if (campos.contradiccionCentral) filas.push('<li><strong>Contradicción central:</strong> ' + UTIL.esc(campos.contradiccionCentral) + '</li>');
    if (campos.actitud) filas.push('<li><strong>Actitud dominante:</strong> ' + UTIL.esc(campos.actitud) + ' — cuéntalo desde esa emoción, no «sobre» ella.</li>');
    if (campos.defectoSuperpoder) filas.push('<li><strong>Defecto-superpoder:</strong> ' + UTIL.esc(campos.defectoSuperpoder) + ' — si el bloque flaquea, enséñalo un poco más.</li>');
    if (!filas.length) return '';
    return '<div class="persona-juego sl-persona-juego"><strong>Juego e interpretación con ' + UTIL.esc(per.nombre) + ':</strong><ul class="compact">' + filas.join('') + '</ul>' +
      '<p class="muted">Si la actitud no pega con el material, no cambies los chistes: cambia la entrada (cómo presentas el tema) en la nota de este set.</p></div>';
  }

  /* Cuerpo con remates en negrita (texto de escenario). */
  function cuerpoHTML(c) {
    var out = '';
    if (c.setup) out += '<p>' + UTIL.esc(c.setup) + '</p>';
    (c.parrafos || []).forEach(function (p, i) {
      var rol = c.roles ? c.roles[i] : '';
      if (rol === 'Remate') out += '<p class="estr-remate"><strong>' + UTIL.esc(p) + '</strong></p>';
      else out += '<p>' + UTIL.esc(p) + '</p>';
    });
    (c.remates || []).forEach(function (r) { out += '<p class="estr-remate"><strong>' + UTIL.esc(r) + '</strong></p>'; });
    return out;
  }
  /* Vista previa y ajustes específicos de este set (no tocan el original). */
  function previewHTML(it, i) {
    var c = it.refId ? contenidoDe(it.refType, it.refId) : null;
    var per = c && c.personaId ? personaDe(c.personaId) : null;
    var body = '';
    var firma = it.refId ? textoFirmaDe(it.refType, it.refId) : '';
    if (c) {
      body += (per ? '<p class="sl-prev-persona">🎭 ' + UTIL.esc(per.nombre) + '</p>' : '');
      if (per) body += personaJuegoMiniHTML(per);
      if (c.consigna) body += '<p class="sl-consigna"><strong>Consigna original:</strong> ' + UTIL.esc(c.consigna) + '</p>';
      body += '<div class="sl-preview-texto">' + (cuerpoHTML(c) || '<p class="muted">(sin contenido escrito todavía)</p>') + '</div>';
      if (it.snap && firma && firma !== it.snap.v) {
        body += '<div class="sl-nueva-version"><strong>Nueva versión en el cuaderno:</strong> este elemento cambió desde que lo añadiste al set (' + UTIL.fmtDate(it.snap.fecha) + '). La vista de arriba ya enseña la versión nueva; decide qué hacer.' +
          '<button type="button" class="btn btn-sm" data-snap-accept="' + i + '">Actualizar la versión del set</button>' +
          (it.snap.v ? '<details class="sl-snap-old"><summary>Ver la versión que guardó el set</summary><div class="sl-preview-texto">' +
            it.snap.v.split('\n').map(function (l) { return '<p>' + UTIL.esc(l) + '</p>'; }).join('') + '</div></details>' : '') +
          '</div>';
      }
    } else {
      body += '<p class="muted">Elemento libre o sin contenido enlazado: usa la nota de abajo para tus ajustes de este set.</p>';
      body += window.NANARD ? window.NANARD.box('Elemento libre: antes de subirlo decide tres cosas. <em>¿Qué papel tiene?</em> (abrir, coser dos bloques, subir la energía o cerrar), <em>¿cuál es tu frase de entrada?</em> (la primera frase debe dar gusto decirse) y <em>¿cómo conecta con el siguiente?</em> (un callback o un cambio de tema claro). Escríbelo en la nota de abajo: es tu guion de transición.') : '';
      var catL = catalogo();
      if (catL.length) {
        body += '<div class="an-import"><select class="in sl-libre-src" data-i="' + i + '"><option value="">— Rellenar desde mi cuaderno —</option>' +
          catL.map(function (c2, j) { return '<option value="' + j + '">' + UTIL.esc(c2.label) + '</option>'; }).join('') +
          '</select><button type="button" class="btn btn-ghost btn-sm" data-libre-fill="' + i + '">Rellenar la nota</button></div>' +
          '<p class="muted">Crea una copia para este set desde una idea, chiste, bit o texto: el original no se modifica.</p>';
      }
    }
    body += '<label class="sl-nota">Nota para este set (no modifica el elemento original)<textarea class="sl-nota-ta" data-i="' + i + '" rows="2" placeholder="Versión corta, entradilla distinta, recordatorio de actuación...">' + UTIL.esc(it.nota || '') + '</textarea></label>';
    return '<details class="sl-preview"><summary>Ver contenido y ajustar para este set</summary><div class="sl-preview-body">' + body + '</div></details>';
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

  /* Ritmo y cronologia: narracion vs material con remate, rachas de relato,
     energia media y consejos de Nanard sobre duracion y cadencia. */
  function ritmoHTML(sl) {
    if (!sl.items.length) return '<p class="muted">Añade elementos y Nanard te leerá el ritmo del set.</p>';
    var narr = 0, remates = 0, narrMins = 0, remMins = 0, run = 0, maxRun = 0, eSum = 0, ideas = 0, bromas = 0;
    sl.items.forEach(function (it) {
      var esNarr = it.refType === 'idea' || it.refType === 'libre';
      if (esNarr) { narr++; narrMins += parseFloat(it.duracionMin) || 0; run++; if (run > maxRun) maxRun = run; }
      else { remates++; remMins += parseFloat(it.duracionMin) || 0; run = 0; }
      if (it.refType === 'idea') ideas++;
      if (it.refType === 'bit' || it.refType === 'chiste' || it.refType === 'texto') bromas++;
      eSum += parseInt(it.energia, 10) || 3;
    });
    var filas = [
      '<li>Arranque: ' + ideas + ' ideas y ' + bromas + ' piezas con remate (chistes, bits, textos).</li>',
      '<li>Narración: ' + narr + ' elementos (' + narrMins + ' min) · material con remate: ' + remates + ' (' + remMins + ' min).</li>',
      '<li>Energía media: ' + (Math.round((eSum / sl.items.length) * 10) / 10) + ' / 5 · racha más larga de relato seguido: ' + maxRun + ' elemento(s).</li>'
    ];
    var consejos = [];
    if (ideas >= 3 && bromas <= 1) consejos.push('Muchas ideas y pocas bromas: el público paga por reír, no por oír tu diario. Elige la idea que más rabia te dé y búscale un remate (módulo 8).');
    else if (narr > bromas && sl.items.length >= 3) consejos.push('Hay más narración que material con remate: convierte tus ideas más fuertes en chistes antes de subir.');
    if (narrMins > remMins && remates > 0) consejos.push('Pasas más minutos contando contexto que rematando: recorta la preparación a lo mínimo que haga falta para entender el chiste.');
    if (maxRun >= 3) consejos.push('Hay ' + maxRun + ' elementos seguidos de puro relato sin remate: inserta un chiste corto entre medias para sostener la atención.');
    if (!consejos.length) consejos.push('Buen equilibrio narración/remates. Ahora pule las entradas: que la primera frase de cada bloque dé gusto decirse.');
    return '<ul class="compact">' + filas.join('') + '</ul>' +
      (window.NANARD ? window.NANARD.box('Sobre el ritmo: ' + consejos.join(' ')) : '<ul class="compact">' + consejos.map(function (c) { return '<li>' + c + '</li>'; }).join('') + '</ul>');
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
      (window.NOTEBOOK && window.NOTEBOOK.bloquesTabsHTML ? window.NOTEBOOK.bloquesTabsHTML('set') : '') +
      '<header class="page-head"><p class="page-kicker">Herramientas</p><h2>Set lists</h2>' +
      '<p class="page-sub">El constructor de tu orden de show: elige material de tu cuaderno, ordénalo, estima tiempos y revisa la curva de energía antes del mic.</p></header>' +
      '<section class="section"><h3>Mis set lists (' + lista.length + ')</h3><div class="section-body">' +
      (lista.length ? lista.map(function (sl) {
        var total = totalMin(sl.items);
        return '<article class="item-row"><span class="item-main"><a href="#/setlist/' + sl.id + '">' + UTIL.esc(sl.titulo) + '</a>' +
          '<span class="muted"> · ' + sl.items.length + ' elementos · ' + total + ' / ' + sl.objetivoMin + ' min · ' + UTIL.fmtDate(sl.modificado) + '</span></span>' +
          '<button type="button" class="btn btn-ghost btn-sm" data-del-sl="' + sl.id + '">Eliminar</button></article>';
      }).join('') : '<p class="muted">Aún no hay set lists. Crea el primero abajo: empieza con uno de 5 minutos, dos bits y tres chistes.</p>') +
      '</div></section>' +
      '<details class="section nb-form-crear"><summary>+ Crear un nuevo set list</summary><div class="section-body">' +
      '<form id="sl-nueva"><input class="in" id="sl-titulo" placeholder="Título (ej.: Open mic La Chispa — 22:00)">' +
      '<input class="in" id="sl-objetivo" type="number" min="1" max="90" step="0.5" placeholder="Minutos objetivo (ej.: 5)">' +
      '<button type="submit" class="btn">Crear</button></form></div></details>';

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

  function visionCategoriasHTML(sl) {
    if (!sl.items.length) return '<p class="muted">Añade elementos y verás aquí el reparto por categorías.</p>';
    var CATS = [
      { key: 'bit', nombre: 'Bits' },
      { key: 'chiste', nombre: 'Chistes' },
      { key: 'texto', nombre: 'Textos' },
      { key: 'idea', nombre: 'Ideas' },
      { key: 'libre', nombre: 'Líneas libres' }
    ];
    return '<div class="sl-cats">' + CATS.map(function (cat) {
      var pos = [], mins = 0;
      sl.items.forEach(function (it, k) {
        if (it.refType !== cat.key) return;
        pos.push('#' + (k + 1));
        mins += parseFloat(it.duracionMin) || 0;
      });
      if (!pos.length) return '';
      return '<div class="sl-cat"><h4>' + cat.nombre + ' (' + pos.length + (mins ? ' · ' + mins + ' min' : '') + ')</h4>' +
        '<p class="muted">Posición en el show: ' + pos.join(', ') + '</p></div>';
    }).join('') + '</div>';
  }

  function renderEditor(view, actions, sl) {
    var cat = catalogo();
    var snapInit = false;
    sl.items.forEach(function (it) {
      if (it.refId && it.refType !== 'libre' && !it.snap) { it.snap = { v: textoFirmaDe(it.refType, it.refId), fecha: UTIL.nowISO() }; snapInit = true; }
    });
    if (snapInit) STORE.updateSetlist(sl.id, { items: sl.items });
    var total = totalMin(sl.items);
    var html =
      '<header class="page-head"><p class="page-kicker">Set list</p><h2>' + UTIL.esc(sl.titulo) + '</h2>' +
      '<p class="page-sub">Ordena los elementos arrastrando las filas (o con subir/bajar), ajusta duración y energía. El tiempo total y las comprobaciones se recalculan al guardar.</p></header>' +
      '<section class="section"><h3>Elementos (' + sl.items.length + ')</h3><div class="section-body">';

    html += sl.items.length ? sl.items.map(function (it, i) {
      return '<div class="sl-item"><div class="sl-row" data-i="' + i + '" draggable="true">' +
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
        '</span></div>' +
        previewHTML(it, i) + '</div>';
    }).join('') : '<p class="muted">Sin elementos todavía. Añádelos desde tu cuaderno abajo.</p>';

    html += '<p><strong>Total: ' + total + ' min</strong> de un objetivo de ' + sl.objetivoMin + ' min</p>' +
      '<div class="sl-add">' +
      '<select id="sl-pick" class="in"><option value="">— Añadir de mi cuaderno —</option>' +
      cat.map(function (c, i) { return '<option value="' + i + '">' + UTIL.esc(c.label) + (c.duracionSugerida ? ' (~' + c.duracionSugerida + ' min)' : '') + '</option>'; }).join('') +
      '</select><button type="button" class="btn" id="sl-add-cat">Añadir</button>' +
      '<input class="in" id="sl-libre" placeholder="O una línea libre (ej.: entradilla de bienvenida)">' +
      '<button type="button" class="btn btn-ghost" id="sl-add-libre">Añadir libre</button>' +
      '<button type="button" class="btn" id="sl-add-modal">Elegir viendo el contenido</button>' +
      '</div></div></section>' +
      '<section class="section"><h3>Visión por categorías</h3><div class="section-body">' + visionCategoriasHTML(sl) + '</div></section>' +
      '<section class="section"><h3>Curva de energía</h3><div class="section-body">' + curvaEnergiaHTML(sl.items) + '</div></section>' +
      '<section class="section"><h3>Comprobaciones</h3><div class="section-body">' + comprobacionesHTML(sl) + '</div></section>' +
      '<section class="section"><h3>Ritmo y cronología (Nanard)</h3><div class="section-body">' + ritmoHTML(sl) + '</div></section>' +
      '<section class="section"><h3>Notas del día (sala, público, aprendizajes)</h3><div class="section-body">' +
      '<textarea id="sl-notas" class="in" rows="4" placeholder="Sala: … / Público: … / Qué funcionó…">' + UTIL.esc(sl.notas || '') + '</textarea>' +
      '<button type="button" class="btn" id="sl-guardar-notas">Guardar notas</button></div></section>';

    view.innerHTML = (window.NOTEBOOK && window.NOTEBOOK.bloquesTabsHTML ? window.NOTEBOOK.bloquesTabsHTML('set') : '') + html;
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
    view.querySelector('#sl-add-modal').addEventListener('click', function () {
      abrirModalSL(pickerModalHTML(catalogo()));
      bindPicker();
    });
    function bindPicker() {
      var cuerpo = document.querySelector('.modal-cuerpo');
      if (!cuerpo) return;
      cuerpo.querySelectorAll('[data-sl-pick-add]').forEach(function (b) {
        b.addEventListener('click', function () {
          var c = catalogo()[parseInt(b.getAttribute('data-sl-pick-add'), 10)];
          if (!c) return;
          var it = itemNuevo();
          it.refType = c.refType; it.refId = c.refId; it.titulo = c.label.replace(/^[A-Za-z]+ · /, '');
          if (c.duracionSugerida) it.duracionMin = c.duracionSugerida;
          sl.items.push(it);
          STORE.updateSetlist(sl.id, { items: sl.items });
          UTIL.toast('Añadido al set: ' + c.label + '. Ajusta su nota, duración y energía en la lista.');
          cerrarModalSL();
          S.render(view, actions, sl.id);
        });
      });
    }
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

    view.querySelectorAll('[data-libre-fill]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var i = parseInt(btn.getAttribute('data-libre-fill'), 10);
        var sel = view.querySelector('.sl-libre-src[data-i="' + i + '"]');
        var c = cat[parseInt(sel.value, 10)];
        if (!c) return;
        var cont = contenidoDe(c.refType, c.refId);
        var txt = cont ? (cont.setup ? cont.setup + '\n\n' : '') + (cont.parrafos || []).join('\n\n') + ((cont.remates && cont.remates.length) ? '\n\n' + cont.remates.join('\n') : '') : '';
        if (!txt.trim()) { UTIL.toast('Ese elemento no tiene texto todavía.', 'err'); return; }
        sl.items[i].nota = 'Copia para este set (el original queda intacto):\n' + txt;
        STORE.updateSetlist(sl.id, { items: sl.items });
        S.render(view, actions, sl.id);
        UTIL.toast('Nota del elemento rellenada desde el cuaderno (solo este set).');
      });
    });
    view.querySelectorAll('[data-snap-accept]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var i = parseInt(btn.getAttribute('data-snap-accept'), 10);
        if (isNaN(i) || !sl.items[i]) return;
        persistir(function (s) { s.items[i].snap = { v: textoFirmaDe(s.items[i].refType, s.items[i].refId), fecha: UTIL.nowISO() }; });
        UTIL.toast('Set actualizado a la versión nueva del cuaderno. Tus notas de este set se conservan.');
      });
    });
    view.querySelectorAll('[data-quitar]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        persistir(function (s) { s.items.splice(parseInt(btn.getAttribute('data-quitar'), 10), 1); });
      });
    });
    view.querySelectorAll('.sl-min').forEach(function (inp) {
      inp.addEventListener('change', function () {
        var i = parseInt(inp.getAttribute('data-i'), 10);
        persistir(function (s) { s.items[i].duracionMin = parseFloat(inp.value) || 0; });
      });
    });
    view.querySelectorAll('.sl-ene').forEach(function (sel) {
      sel.addEventListener('change', function () {
        var i = parseInt(sel.getAttribute('data-i'), 10);
        persistir(function (s) { s.items[i].energia = parseInt(sel.value, 10) || 3; });
      });
    });
    view.querySelectorAll('.sl-cierre').forEach(function (chk) {
      chk.addEventListener('change', function () {
        var i = parseInt(chk.getAttribute('data-i'), 10);
        persistir(function (s) { s.items[i].cierre = chk.checked; });
      });
    });
    view.querySelectorAll('.sl-nota-ta').forEach(function (ta) {
      ta.addEventListener('change', function () {
        var i = parseInt(ta.getAttribute('data-i'), 10);
        sl.items[i].nota = ta.value;
        STORE.updateSetlist(sl.id, { items: sl.items });
        UTIL.toast('Nota del elemento guardada para este set.');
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
    var textos = sl.items.map(function (it, i) {
      var c = it.refId ? contenidoDe(it.refType, it.refId) : null;
      if (!c) return '';
      var per = c.personaId ? personaDe(c.personaId) : null;
      return '<h3>' + (i + 1) + '. ' + UTIL.esc(it.titulo) + (per ? ' — con ' + UTIL.esc(per.nombre) : '') + '</h3>' +
        cuerpoHTML(c) +
        (it.nota ? '<p><em>Nota de este set: ' + UTIL.esc(it.nota) + '</em></p>' : '');
    }).filter(Boolean).join('');
    return '<h2>Orden del show</h2><table><thead><tr><th>#</th><th>Elemento</th><th>Tipo</th><th>Min</th><th>Energía</th><th>Cierre</th></tr></thead><tbody>' +
      filas + '</tbody></table>' +
      '<p><strong>Total: ' + total + ' min de ' + sl.objetivoMin + ' min objetivo</strong></p>' +
      '<h2>Resumen del show</h2><ul class="compact">' +
      '<li>' + sl.items.length + ' elementos · ' + total + ' min de ' + sl.objetivoMin + ' min objetivo.</li>' +
      (sl.items.length ? '<li>Apertura: ' + UTIL.esc(sl.items[0].titulo) + ' (energía ' + (sl.items[0].energia || 3) + '/5).</li>' : '<li>Sin elementos todavía.</li>') +
      (function () {
        var ci = sl.items.filter(function (x) { return x.cierre; })[0];
        return '<li>Cierre: ' + (ci ? UTIL.esc(ci.titulo) + ' (energía ' + (ci.energia || 3) + '/5).' : 'sin marcar: marca el último elemento con la casilla cierre.') + '</li>';
      })() +
      '</ul>' +
      '<h2>Curva de energía</h2>' + curvaEnergiaHTML(sl.items) +
      '<h2>Comprobaciones</h2>' + comprobacionesHTML(sl) +
      '<p class="print-nota-tipografia">Tipografía de lectura: los remates van en <strong>negrita</strong>, las notas de acting entre paréntesis y las notas escénicas entre corchetes. Marca las pausas con «(pausa)» al ensayar: la risa necesita sitio para nacer.</p>' +
      (textos ? '<h2>Textos para el mic (remates en negrita)</h2>' + textos : '') +
      '<h2>Consejos de aprendizaje</h2><ul class="compact">' +
      '<li>Apertura sólida: el primer minuto decide si te escuchan.</li>' +
      '<li>Marca las pausas en el texto: la risa necesita sitio para nacer.</li>' +
      '<li>Deja hueco para los callbacks: son remates gratis si el material anterior aterrizó.</li>' +
      '<li>Léelo en voz alta con el temporizador antes de subir: ~140 palabras = 1 minuto.</li>' +
      '<li>Después del mic, rellena las notas del día con hechos, no adjetivos.</li>' +
      '</ul>' +
      (sl.notas ? '<h2>Notas del día</h2><div>' + UTIL.esc(sl.notas) + '</div>' : '');
  };

  window.SETLISTS = S;
})();
