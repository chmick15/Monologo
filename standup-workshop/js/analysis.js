/* Analizador de textos: etiqueta fragmentos con pastillas estructurales
   (observación, contexto, premisa, setup, desvío, remate, tag, act-out,
   pausa, callback, chuta emocional) y calcula métricas del texto.
   Persistencia: STORE.data.analisis[{ id, titulo, texto, tipos }] donde
   tipos es un mapa { índiceDeFrase: tipo }. */
(function () {
  'use strict';

  var A = {};

  var TIPOS = [
    { key: 'observacion',  nombre: 'Observación',      color: '#2c6fbb' },
    { key: 'contexto',     nombre: 'Contexto',         color: '#7a7a7a' },
    { key: 'premisa',      nombre: 'Premisa',          color: '#663399' },
    { key: 'setup',        nombre: 'Setup',            color: '#2e7d32' },
    { key: 'desvio',       nombre: 'Desvío',           color: '#ef6c00' },
    { key: 'remate',       nombre: 'Remate',           color: '#c62828' },
    { key: 'tag',          nombre: 'Tag',              color: '#00838f' },
    { key: 'actout',       nombre: 'Act-out',          color: '#b8860b' },
    { key: 'pausa',        nombre: 'Pausa',            color: '#424242' },
    { key: 'callback',     nombre: 'Callback',         color: '#6a1b9a' },
    { key: 'chuta',        nombre: 'Chuta emocional',  color: '#1a237e' }
  ];

  var LEYENDA = {
    observacion: 'Algo que has visto de verdad: el punto de partida del material. Por sí sola no hace reír: hace creer.',
    contexto: 'Información que el público necesita para entender el chiste. Mantenla al mínimo: cada palabra de contexto retrasa el pago.',
    premisa: 'La opinión seria con tensión: lo que defiendes de verdad. Sin premisa fuerte no hay chiste que aguante.',
    setup: 'La construcción de la expectativa: lo que el público oye primero y le hace imaginar un final.',
    desvio: 'Un giro que cambia el tema o el punto de vista sin pagar aún: sirve para recaptar la atención, no abuses.',
    remate: 'La sorpresa que rompe la expectativa. Debe ir lo más tarde posible y con las mejores palabras.',
    tag: 'Segundo o tercer remate sobre la misma expectativa: risa casi gratis, no hace repetir el setup.',
    actout: 'Interpretas a un personaje del chiste y lo dejas hablar. Rompe el ritmo a propósito y da aire visual.',
    pausa: 'Silencio marcado: la risa necesita sitio para nacer. Marca dónde callar, no solo qué decir.',
    callback: 'Referencia a un chiste anterior ya aterrizado: remate gratis que premia a quien siguió el show.',
    chuta: 'Remate emocional que cierra un bloque con verdad o ternura: cambia el registro y da profundidad.'
  };

  function tipoInfo(key) {
    return TIPOS.find(function (t) { return t.key === key; }) || null;
  }

  function sugerirTipo(frase, i, total) {
    var f = String(frase || '').trim();
    var palabras = f ? f.split(/\s+/).length : 0;
    if (i === total - 1 && palabras <= 12) return 'callback';
    if (/[¿?]/.test(f)) return 'desvio';
    if (palabras <= 8 && i > 0) return 'remate';
    if (palabras > 25) return 'contexto';
    if (i === 0) return 'observacion';
    if (/(^\(|\bdijo\b|\bgrita\b|\bresponde\b)/i.test(f)) return 'actout';
    return 'setup';
  }

  /* Elementos del cuaderno importables como texto a analizar. */
  function catalogoCuaderno() {
    var out = [];
    (STORE.data.textos || []).forEach(function (t) {
      out.push({ tipo: 'texto', id: t.id, label: 'Texto · ' + (t.titulo || 'sin título'), texto: t.contenido, href: '#/texto/' + t.id });
    });
    (STORE.data.bits || []).forEach(function (b) {
      out.push({ tipo: 'bit', id: b.id, label: 'Bit · ' + (b.titulo || 'sin título'), texto: b.texto, href: '#/bits' });
    });
    (STORE.data.chistes || []).forEach(function (c, i) {
      var txt = (c.setup ? c.setup + '\n' : '') + (c.punchline || '');
      out.push({ tipo: 'chiste', id: c.id, label: 'Chiste · ' + String(c.premisa || ('chiste ' + (i + 1))).slice(0, 45), texto: txt, href: '#/chistes' });
    });
    (STORE.data.ideas || []).forEach(function (i2) {
      var txt = [i2.idea, i2.observacion, i2.opinion, i2.angulo].filter(Boolean).join('\n');
      out.push({ tipo: 'idea', id: i2.id, label: 'Idea · ' + (i2.titulo || 'sin título'), texto: txt, href: '#/ideas' });
    });
    return out;
  }
  function origenHTML(a) {
    if (!a.origenTipo || !a.origenId) return '';
    var c = catalogoCuaderno().filter(function (x) { return x.tipo === a.origenTipo && x.id === a.origenId; })[0];
    if (!c) return '';
    return '<div class="an-origen"><span class="muted">Origen (cuaderno):</span> <a class="lej-ej" href="' + c.href + '">' + UTIL.esc(c.label) + '</a></div>';
  }

  /* Divide el texto en frases numeradas (por líneas y puntuación). */
  function frases(texto) {
    var out = [];
    String(texto || '').split(/\n+/).forEach(function (linea) {
      var limpio = linea.trim();
      if (!limpio) return;
      var trozos = limpio.split(/(?<=[.!?…])\s+/);
      trozos.forEach(function (t) { if (t.trim()) out.push(t.trim()); });
    });
    return out;
  }

  function metricas(texto, tipos) {
    var fs = frases(texto);
    var totalPalabras = UTIL.words(texto);
    var numRemates = 0, palabrasRemates = 0, numTags = 0, numPausas = 0;
    var tieneCallback = false, tieneChuta = false, numSetup = 0, palabrasSetup = 0;
    fs.forEach(function (f, i) {
      var t = tipos[i];
      if (t === 'remate') { numRemates++; palabrasRemates += UTIL.words(f); }
      if (t === 'tag') numTags++;
      if (t === 'pausa') numPausas++;
      if (t === 'callback') tieneCallback = true;
      if (t === 'chuta') tieneChuta = true;
      if (t === 'setup') { numSetup++; palabrasSetup += UTIL.words(f); }
    });
    var minutos = totalPalabras / 130;
    var densidad = minutos > 0 ? (numRemates + numTags) / minutos : 0;
    return {
      frases: fs.length, totalPalabras: totalPalabras, numRemates: numRemates,
      palabrasRemates: palabrasRemates, mediaRemate: numRemates ? Math.round(palabrasRemates / numRemates * 10) / 10 : 0,
      numTags: numTags, numPausas: numPausas, numSetup: numSetup,
      mediaSetup: numSetup ? Math.round(palabrasSetup / numSetup * 10) / 10 : 0,
      ratio: numRemates ? Math.round((numSetup / numRemates) * 10) / 10 : 0,
      minutos: Math.round(minutos * 10) / 10, densidad: Math.round(densidad * 10) / 10,
      tieneCallback: tieneCallback, tieneChuta: tieneChuta
    };
  }

  function pastillasHTML(m) {
    return '<div class="pastillas">' +
      TIPOS.map(function (t) { return '<span class="pastilla" style="background:' + t.color + '">' + t.nombre + '</span>'; }).join('') +
      '</div>';
  }

  function textoAnotadoHTML(a) {
    var fs = frases(a.texto);
    if (!fs.length) return '<p class="muted">Escribe el texto para empezar a etiquetarlo.</p>';
    return '<div class="an-texto">' + fs.map(function (f, i) {
      var t = tipoInfo(a.tipos[i]);
      var clase = t ? ' an-frase t-' + t.key : ' an-frase';
      return '<span class="' + clase.trim() + '" data-idx="' + i + '" data-idx-texto="' + i + '">' +
        (t ? '<span class="an-chip" style="background:' + t.color + '">' + t.nombre + '</span>' : '') +
        '<span class="an-frag">' + UTIL.esc(f) + '</span></span> ';
    }).join('') + '</div>';
  }

  function metricasHTML(m) {
    return '<div class="stat-grid">' +
      '<div class="stat"><strong>' + m.totalPalabras + '</strong><span>palabras · ~' + m.minutos + ' min a 130 ppm</span></div>' +
      '<div class="stat"><strong>' + m.numRemates + '</strong><span>remates · media ' + m.mediaRemate + ' palabras</span></div>' +
      '<div class="stat"><strong>' + m.numSetup + '</strong><span>setups · media ' + m.mediaSetup + ' palabras</span></div>' +
      '<div class="stat"><strong>' + m.numTags + '</strong><span>tags</span></div>' +
      '<div class="stat"><strong>' + m.numPausas + '</strong><span>pausas marcadas</span></div>' +
      '<div class="stat"><strong>' + m.ratio + ':1</strong><span>ratio setup/remate</span></div>' +
      '<div class="stat"><strong>' + m.densidad + '</strong><span>remates por minuto</span></div>' +
      '<div class="stat"><strong>' + (m.tieneCallback ? 'sí' : 'no') + '</strong><span>callback presente</span></div>' +
      '</div>';
  }

  function diagnosticoHTML(m) {
    var notas = [];
    if (m.numRemates === 0) notas.push('Aún no has marcado ningún remate: marca al menos uno para poder leer métricas.');
    else {
      if (m.mediaRemate > 10) notas.push('Remates largos (media ' + m.mediaRemate + ' palabras): aplica la dieta del chiste (módulo 15), busca la versión con 30 % menos.');
      if (m.ratio > 3) notas.push('Mucho setup por remate (' + m.ratio + ':1): la sala espera mucho entre pagos; corta contexto o añade tags.');
      if (m.densidad < 2) notas.push('Densidad baja (< 2 remates/min): material para sets largos o estilo narrativo; para un set corto, sube el número de remates.');
      if (!m.tieneCallback) notas.push('No hay callback: revisa tu biblioteca de bits, un eco barato puede valer un remate (módulo 05).');
      if (!m.tieneChuta && m.numRemates >= 5) notas.push('Sin chuta emocional: un cierre con resonancia (módulo 16) convierte un buen texto en un show.');
    }
    if (!notas.length) notas.push('Métricas dentro de rango: la prueba real sigue siendo el mic.');
    return '<ul class="compact">' + notas.map(function (n) { return '<li>' + n + '</li>'; }).join('') + '</ul>';
  }

  A.render = function (view, actions, arg) {
    if (!arg) { renderLista(view, actions); return; }
    var a = STORE.data.analisis.find(function (x) { return x.id === arg; });
    if (!a) {
      view.innerHTML = '<header class="page-head"><h2>Análisis no encontrado</h2></header>';
      return;
    }
    renderEditor(view, actions, a);
  };

  function renderLista(view, actions) {
    var lista = STORE.data.analisis;
    view.innerHTML =
      '<header class="page-head"><p class="page-kicker">Herramientas</p><h2>Analizador de textos</h2>' +
      '<p class="page-sub">Pega o escribe un texto, divídelo en frases y etiqueta cada una con su función (observación, setup, remate, tag, act-out…). Verás el texto con pastillas de colores y métricas: remates por minuto, palabras por remate, ratio setup/remate y tiempo de recitado.</p></header>' +
      '<details class="section how-to"><summary>¿Cómo funciona el analizador? (léelo una vez, 2 minutos)</summary><div class="section-body an-como">' +
      '<ol>' +
      '<li><strong>Crea el análisis</strong>: desde «Nuevo análisis» o importando un texto, bit, chiste o idea de tu cuaderno (queda enlazado a su origen).</li>' +
      '<li><strong>Marca las frases</strong>: haz clic en una frase del texto y luego en el tipo que le corresponde. Cada frase recibe una pastilla de color.</li>' +
      '<li><strong>Lee las métricas</strong>: remates por minuto (densidad), palabras por remate (dieta del chiste), ratio setup/remate, pausas, callbacks y duración estimada a 130 palabras por minuto.</li>' +
      '<li><strong>Aplica el diagnóstico</strong>: debajo de las métricas hay sugerencias concretas (acortar remates, cortar contexto, añadir tags, meter un callback). Reanaliza tras reescribir y compara.</li>' +
      '</ol>' +
      '<h4>Leyenda de pastillas</h4>' +
      '<dl class="an-leyenda">' +
      TIPOS.map(function (t) { return '<div><dt><span class="pastilla" style="background:' + t.color + '">' + t.nombre + '</span></dt><dd>' + LEYENDA[t.key] + '</dd></div>'; }).join('') +
      '</dl>' +
      '</div></details>' +
      '<section class="section"><h3>Nuevo análisis</h3><div class="section-body">' +
      '<form id="an-nueva"><input class="in" id="an-titulo" placeholder="Título (ej.: Bit del gimnasio — versión 3)">' +
      '<button type="submit" class="btn">Crear análisis</button></form></div></section>' +
      '<section class="section"><h3>Analizar un elemento de mi cuaderno</h3><div class="section-body">' +
      (function () {
        var cat = catalogoCuaderno();
        if (!cat.length) return '<p class="muted">Guarda textos, bits, chistes o ideas en el cuaderno y podrás analizarlos aquí con un clic.</p>';
        return '<div class="an-import"><select id="an-cat" class="in">' +
          cat.map(function (c, i) { return '<option value="' + i + '">' + UTIL.esc(c.label) + '</option>'; }).join('') +
          '</select><button type="button" class="btn btn-ghost" id="an-importar">Analizar este elemento</button></div>' +
          '<p class="muted">Crea un análisis con el texto del elemento y queda enlazado a su origen.</p>';
      })() +
      '</div></section>' +
      '<section class="section"><h3>Mis análisis (' + lista.length + ')</h3><div class="section-body">' +
      (lista.length ? lista.map(function (a) {
        return '<article class="item-row"><span class="item-main"><a href="#/analisis/' + a.id + '">' + UTIL.esc(a.titulo) + '</a>' +
          '<span class="muted"> · ' + UTIL.words(a.texto) + ' palabras · ' + Object.keys(a.tipos).length + ' frases etiquetadas · ' + UTIL.fmtDate(a.modificado) + '</span></span>' +
          '<button type="button" class="btn btn-ghost btn-sm" data-del-an="' + a.id + '">Eliminar</button></article>';
      }).join('') : '<p class="muted">Aún no hay análisis. El mejor candidato: el texto de un bit que ya funcione (módulo 05).</p>') +
      '</div></section>';

    var btnImp = view.querySelector('#an-importar');
    if (btnImp) btnImp.addEventListener('click', function () {
      var cat = catalogoCuaderno();
      var c = cat[parseInt(view.querySelector('#an-cat').value, 10)];
      if (!c || !String(c.texto || '').trim()) { UTIL.toast('Ese elemento no tiene texto todavía.', 'err'); return; }
      var a = STORE.addAnalisis({ titulo: 'Análisis: ' + (c.label.split('·')[1] || c.label).trim() });
      STORE.updateAnalisis(a.id, { texto: c.texto, origenTipo: c.tipo, origenId: c.id });
      window.location.hash = '#/analisis/' + a.id;
      window.dispatchEvent(new HashChangeEvent('hashchange'));
    });

    view.querySelector('#an-nueva').addEventListener('submit', function (e) {
      e.preventDefault();
      var titulo = view.querySelector('#an-titulo').value.trim();
      var a = STORE.addAnalisis({ titulo: titulo });
      window.location.hash = '#/analisis/' + a.id;
      window.dispatchEvent(new HashChangeEvent('hashchange'));
    });
    view.querySelectorAll('[data-del-an]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        if (!window.confirm('¿Eliminar este análisis?')) return;
        STORE.deleteAnalisis(btn.getAttribute('data-del-an'));
        A.render(view, actions, '');
      });
    });
  }

  function renderEditor(view, actions, a) {
    var modoEdicion = view.dataset.anEditar === a.id;
    var fs = frases(a.texto);
    var m = metricas(a.texto, a.tipos);

    var html =
      '<header class="page-head"><p class="page-kicker">Analizador de textos</p><h2>' + UTIL.esc(a.titulo) + '</h2>' +
      '<p class="page-sub">Haz clic en una frase y asígnale un tipo. Las pastillas de color muestran la estructura; el panel de métricas se recalcula al guardar.</p>' +
      origenHTML(a) + '</header>' +
      '<section class="section"><h3>Texto</h3><div class="section-body">';
    if (modoEdicion || !a.texto.trim()) {
      html += '<textarea id="an-texto" class="in" rows="10" placeholder="Pega aquí tu texto (chiste, bit, monólogo)…">' + UTIL.esc(a.texto) + '</textarea>' +
        '<div><button type="button" class="btn" id="an-guardar-texto">Guardar texto (' + fs.length + ' frases detectadas)</button>' +
        (a.texto.trim() ? ' <button type="button" class="btn btn-ghost" id="an-cancelar">Cancelar</button>' : '') + '</div>';
    } else {
      html += textoAnotadoHTML(a) +
        '<div><button type="button" class="btn btn-ghost" id="an-editar">✏️ Editar texto</button></div>';
    }
    html += '</div></section>' +
      '<section class="section"><h3>Importar del cuaderno</h3><div class="section-body">' +
      (function () {
        var cat = catalogoCuaderno();
        if (!cat.length) return '<p class="muted">Aún no hay elementos con texto en el cuaderno.</p>';
        return '<div class="an-import"><select id="an-cat-edit" class="in">' +
          cat.map(function (c, i) { return '<option value="' + i + '">' + UTIL.esc(c.label) + '</option>'; }).join('') +
          '</select><button type="button" class="btn btn-ghost" id="an-importar-edit">Cargar este texto (reemplaza el actual)</button></div>' +
          '<p class="muted">Si el número de frases cambia, revisa las etiquetas: los tipos guardados quedan por posición.</p>';
      })() +
      '</div></section>';

    if (a.texto.trim() && !modoEdicion) {
      html += '<section class="section"><h3>Etiquetar la frase seleccionada</h3><div class="section-body">' +
        '<p class="muted" id="an-sel-info">Frase seleccionada: ninguna</p>' +
        '<div id="an-sel-sug"></div>' +
        '<div class="an-tipos">' + TIPOS.map(function (t) {
          return '<button type="button" class="btn btn-ghost btn-sm an-tipo" data-tipo="' + t.key + '" data-color="' + t.color + '">' + t.nombre + '</button>';
        }).join('') +
        '<button type="button" class="btn btn-ghost btn-sm an-tipo" data-tipo="">Quitar etiqueta</button></div>' +
        '</div></section>' +
        '<section class="section"><h3>Métricas</h3><div class="section-body">' + metricasHTML(m) + '</div></section>' +
        '<section class="section"><h3>Diagnóstico</h3><div class="section-body">' + diagnosticoHTML(m) + '</div></section>' +
        '<section class="section"><h3>Leyenda</h3><div class="section-body">' + pastillasHTML({}) + '</div></section>';
    }

    view.innerHTML = html;
    if (window.EXPORTER && a.texto.trim()) window.EXPORTER.mount(actions, { type: 'analisis', id: a.id });

    var seleccion = null;
    var selMulti = null;

    function refrescarSelInfo() {
      var info = view.querySelector('#an-sel-info');
      var sug = view.querySelector('#an-sel-sug');
      view.querySelectorAll('.an-tipo').forEach(function (b) { b.classList.remove('an-tipo-sug'); });
      if (sug) sug.innerHTML = '';
      var multi = selMulti && selMulti.length > 1 ? selMulti : null;
      if (info) info.textContent = seleccion == null ? 'Frase seleccionada: ninguna'
        : multi ? 'Seleccionadas: ' + multi.length + ' frases (del n.\u00ba ' + (Math.min.apply(null, multi) + 1) + ' al n.\u00ba ' + (Math.max.apply(null, multi) + 1) + ')'
        : 'Frase seleccionada: n.\u00ba ' + (seleccion + 1) + ' \u2014 \u00ab' + UTIL.esc(frases(a.texto)[seleccion] || '').slice(0, 60) + '\u2026\u00bb';
      if (seleccion == null || !sug) return;
      var fs = frases(a.texto);
      var key = sugerirTipo(fs[seleccion] || '', seleccion, fs.length);
      var t = tipoInfo(key);
      if (!t) return;
      var btn = view.querySelector('.an-tipo[data-tipo="' + key + '"]');
      if (btn) btn.classList.add('an-tipo-sug');
      sug.innerHTML = window.NANARD.box('Te propongo la pastilla <strong>' + t.nombre + '</strong> para ' + (multi ? 'estas ' + multi.length + ' frases' : 'esta frase') + '. ' + LEYENDA[key] + ' No es una regla: etiqueta con lo que oigas en escena.');
    }
    var anTexto = view.querySelector('.an-texto');
    if (anTexto) anTexto.addEventListener('mouseup', function () {
      var s = window.getSelection ? String(window.getSelection()) : '';
      s = s.replace(/\s+/g, ' ').trim().toLowerCase();
      if (!s || s.length < 8) return;
      var fs = frases(a.texto);
      var idxs = [];
      fs.forEach(function (f, i) {
        var fN = String(f).replace(/\s+/g, ' ').trim().toLowerCase();
        if (s.indexOf(fN) !== -1 || (fN.indexOf(s) !== -1 && s.length >= 8)) idxs.push(i);
      });
      if (!idxs.length) return;
      view.querySelectorAll('.an-frase.sel').forEach(function (x) { x.classList.remove('sel'); });
      idxs.forEach(function (i2) {
        var el2 = view.querySelector('.an-frase[data-idx="' + i2 + '"]');
        if (el2) el2.classList.add('sel');
      });
      seleccion = idxs[0];
      selMulti = idxs;
      refrescarSelInfo();
    });
    view.querySelectorAll('.an-frase').forEach(function (el) {
      el.addEventListener('click', function () {
        view.querySelectorAll('.an-frase.sel').forEach(function (x) { x.classList.remove('sel'); });
        el.classList.add('sel');
        seleccion = parseInt(el.getAttribute('data-idx'), 10);
        selMulti = null;
        refrescarSelInfo();
      });
    });
    function refrescarMetricas() {
      var m2 = metricas(a.texto, a.tipos);
      view.querySelectorAll('section').forEach(function (s) {
        var h = s.querySelector('h3');
        if (!h) return;
        var t3 = h.textContent || '';
        if (t3.indexOf('tricas') !== -1) s.querySelector('.section-body').innerHTML = metricasHTML(m2);
        else if (t3.indexOf('agn\u00f3stico') !== -1 || t3.indexOf('Diagn') !== -1) s.querySelector('.section-body').innerHTML = diagnosticoHTML(m2);
      });
    }

    view.querySelectorAll('.an-tipo').forEach(function (btn) {
      btn.addEventListener('click', function () {
        if (seleccion == null) { UTIL.toast('Primero haz clic en una frase, o selecciona un trozo de texto con el rat\u00f3n.', 'err'); return; }
        var t = btn.getAttribute('data-tipo');
        var targets = (selMulti && selMulti.length) ? selMulti.slice() : [seleccion];
        targets.forEach(function (idx) {
          if (t) a.tipos[idx] = t; else delete a.tipos[idx];
          var el = view.querySelector('.an-frase[data-idx="' + idx + '"]');
          if (!el) return;
          var info = tipoInfo(t);
          var chip = el.querySelector('.an-chip');
          if (!info) { if (chip) chip.remove(); el.className = 'an-frase'; }
          else {
            if (!chip) { chip = document.createElement('span'); el.insertBefore(chip, el.firstChild); }
            chip.className = 'an-chip'; chip.style.background = info.color; chip.textContent = info.nombre;
            el.className = 'an-frase t-' + info.key;
          }
          el.classList.add('sel');
        });
        selMulti = null;
        STORE.updateAnalisis(a.id, { tipos: a.tipos });
        refrescarMetricas();
      });
    });
    var btnImpEd = view.querySelector('#an-importar-edit');
    if (btnImpEd) btnImpEd.addEventListener('click', function () {
      var cat = catalogoCuaderno();
      var c = cat[parseInt(view.querySelector('#an-cat-edit').value, 10)];
      if (!c || !String(c.texto || '').trim()) { UTIL.toast('Ese elemento no tiene texto todavía.', 'err'); return; }
      STORE.updateAnalisis(a.id, { texto: c.texto, origenTipo: c.tipo, origenId: c.id });
      view.dataset.anEditar = '';
      A.render(view, actions, a.id);
      UTIL.toast('Texto cargado del cuaderno: revisa las etiquetas si cambió el número de frases.');
    });

    var btnEditar = view.querySelector('#an-editar');
    if (btnEditar) btnEditar.addEventListener('click', function () {
      view.dataset.anEditar = a.id;
      A.render(view, actions, a.id);
    });
    var btnCancelar = view.querySelector('#an-cancelar');
    if (btnCancelar) btnCancelar.addEventListener('click', function () {
      view.dataset.anEditar = '';
      A.render(view, actions, a.id);
    });
    var btnGuardar = view.querySelector('#an-guardar-texto');
    if (btnGuardar) btnGuardar.addEventListener('click', function () {
      STORE.updateAnalisis(a.id, { texto: view.querySelector('#an-texto').value });
      view.dataset.anEditar = '';
      A.render(view, actions, a.id);
    });
  }

  /* Para el exportador PDF */
  A.buildPrint = function (a) {
    var fs = frases(a.texto);
    var m = metricas(a.texto, a.tipos);
    var filas = fs.map(function (f, i) {
      var t = tipoInfo(a.tipos[i]);
      return '<tr><td>' + (t ? '<strong>' + t.nombre + '</strong>' : '—') + '</td><td>' + UTIL.esc(f) + '</td></tr>';
    }).join('');
    return '<h2>Estructura del texto</h2><div class="table-scroll"><table><thead><tr><th style="width:22%">Tipo</th><th>Frase</th></tr></thead><tbody>' + filas + '</tbody></table></div>' +
      '<h2>Métricas</h2>' + metricasHTML(m) + '<h2>Diagnóstico</h2>' + diagnosticoHTML(m);
  };

  A.TIPOS = TIPOS;
  A.LEYENDA = LEYENDA;
  A.sugerirTipo = sugerirTipo;
  A.metricas = metricas;
  window.ANALYSIS = A;
})();
