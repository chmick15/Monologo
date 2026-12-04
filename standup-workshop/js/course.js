/* Vistas del curso: módulos, mecanismos, sesiones y bibliografía. */
(function () {
  'use strict';

  var C = {};

  function head(kicker, titulo, sub) {
    return '<header class="page-head"><p class="page-kicker"><a href="#/curso">← Cursos</a> · ' + kicker + '</p>' +
      '<h2>' + titulo + '</h2>' + (sub ? '<p class="page-sub">' + sub + '</p>' : '') + '</header>';
  }

  /* Turno 74: las referencias escritas como texto ("módulo 04", "sesión 03") se vuelven enlaces
     clicables (ctrl+clic abre en pestaña nueva). Solo nodos de texto: nunca dentro de atributos
     ni de <a> ya existentes. */
  function autolinkRefs(html) {
    var s = String(html || '');
    if (!/m[\u00f3o]dulo|sesi[\u00f3o]n/i.test(s)) return s;
    var mods = {}, ses = {};
    ((window.DATA || {}).modulos || []).forEach(function (m) {
      var n = parseInt(m.num, 10);
      if (!isNaN(n)) mods[n] = m.slug || m.id;
    });
    ((window.DATA || {}).sesiones || []).forEach(function (x) {
      var n = parseInt(String(x.id).replace(/\D/g, ''), 10);
      if (!isNaN(n)) ses[n] = x.id;
    });
    function linkar(texto) {
      return texto
        .replace(/m[\u00f3o]dulos?\s+(\d{1,2})(?![\d\p{L}])/giu, function (full, num) {
          var dest = mods[parseInt(num, 10)];
          return dest ? '<a href="#/modulo/' + dest + '">' + full + '</a>' : full;
        })
        .replace(/sesi[\u00f3o]n(?:es)?\s+(\d{1,2})(?![\d\p{L}])/giu, function (full, num) {
          var dest = ses[parseInt(num, 10)];
          return dest ? '<a href="#/sesion/' + dest + '">' + full + '</a>' : full;
        });
    }
    return s.split(/(<a[\s\S]*?<\/a>)/i).map(function (chunk) {
      if (/^<a[\s\S]*<\/a>$/i.test(chunk)) return chunk;
      return chunk.split(/(<[^>]+>)/).map(function (part) {
        return part.charAt(0) === '<' ? part : linkar(part);
      }).join('');
    }).join('');
  }
  C.autolinkRefs = autolinkRefs;

  /* ================= Curso (índice) ================= */
  var FASES = [
    { nombre: 'Fase I · Fundamentos', desc: 'De dónde sale el material y cómo se construye un chiste.', desde: 1, hasta: 4 },
    { nombre: 'Fase II · Escritura', desc: 'Bits, persona escénica, estilo y reescritura.', desde: 5, hasta: 8 },
    { nombre: 'Fase III · Escena', desc: 'Interpretación, sets, impro, especializaciones y circuito.', desde: 9, hasta: 13 },
    { nombre: 'Fase IV · Carrera y oficio', desc: 'Ritmo, voz, vivir de esto, show completo, registro propio y maestros.', desde: 14, hasta: 20 },
    { nombre: 'Fase V · Contexto y horizonte', desc: 'Tema, tesis y punto de vista, y una pequeña historia del stand-up.', desde: 21, hasta: 99 }
  ];

  function pctModulo(m) {
    var secs = m.secciones.length;
    var leidas = m.secciones.filter(function (s, i) { return STORE.isLeido(m.id + '-sec' + i); }).length;
    return Math.round((leidas / secs) * 100);
  }

  function normTxt(t) {
    return String(t || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  }

  function blobModulo(m) {
    var t = m.titulo + ' ' + m.sub + ' ' + m.objetivo + ' ' + m.comoUsarlo + ' ' + m.resultado;
    m.secciones.forEach(function (s) { t += ' ' + s.t + ' ' + String(s.h || '').replace(/<[^>]+>/g, ' '); });
    return normTxt(t);
  }

  C.renderCurso = function (view) {
    var mods = window.DATA.modulos;
    var ses = window.DATA.sesiones;
    var html = '<header class="page-head"><p class="page-kicker">Aprender · Cursos</p>' +
      '<h2>' + mods.length + ' módulos y ' + ses.length + ' sesiones, de la materia prima al escenario</h2>' +
      '<p class="page-sub">Cada módulo = lecciones teóricas + ejercicios prácticos (cada lección trae sus ejercicios para hacer ahí mismo y cada ejercicio señala su lección). Los módulos se combinan en los caminos de aprendizaje.</p></header>' +
      '<section class="section curso-buscar"><h3>Buscador de temas y sujetos</h3><div class="section-body">' +
      '<input id="curso-q" class="in" type="search" placeholder="Tema o sujeto: vecinos, familia, trabajo, miedo, impro…" aria-label="Buscar tema en los cursos">' +
      '<p class="muted" id="curso-q-info">Escribe un tema y se quedan solo los módulos y sesiones que lo tratan (sin acentos, en títulos y contenido). También tienes el buscador global con Ctrl/Cmd + K.</p>' +
      '</div></section>' +
      FASES.map(function (f) {
        var enFase = mods.filter(function (m) { return m.num >= f.desde && m.num <= f.hasta; });
        if (!enFase.length) return '';
        var pct = Math.round(enFase.reduce(function (a, m) { return a + pctModulo(m); }, 0) / enFase.length);
        return '<section class="section fase">' +
          '<div class="fase-head"><h3>' + f.nombre + '</h3><span class="fase-pct">' + pct + ' %</span></div>' +
          '<div class="progress-track fase-bar" role="progressbar" aria-valuenow="' + pct + '" aria-valuemin="0" aria-valuemax="100" aria-label="' + f.nombre + '"><div class="progress-fill" style="width:' + pct + '%"></div></div>' +
          '<p class="muted">' + f.desc + '</p>' +
          '<div class="module-list">' + enFase.map(function (m) {
            var pctM = pctModulo(m);
            return '<details class="module-card" id="mod-' + m.id + '">' +
              '<summary><span class="module-num" title="Módulo ' + parseInt(m.num, 10) + ' de ' + mods.length + '">' + UTIL.numModulo(m) + '</span>' +
              '<span class="module-titles"><strong>' + UTIL.esc(m.titulo) + '</strong><em>' + UTIL.esc(m.sub) + '</em></span>' +
              '<span class="module-pct">' + pctM + ' %</span></summary>' +
              '<div class="module-body"><p><strong>Objetivo:</strong> ' + autolinkRefs(m.objetivo) + '</p>' +
              '<p class="module-meta">' + m.secciones.length + ' secciones de teoría · ' + m.ejercicios.length + ' ejercicios interactivos</p>' +
              '<a class="btn" href="#/modulo/' + (m.slug || m.id) + '">Abrir el módulo</a></div></details>';
          }).join('') + '</div></section>';
      }).join('') +
      '<section class="section" id="curso-sesiones"><h3>Sesiones guiadas (' + ses.length + ')</h3>' +
      '<p class="muted">Recorridos secuenciales con teoría, ejercicios y autoevaluación. La sesión 1 es el taller completo (90–120 min); las demás son de consolidación.</p>' +
      '<div class="session-list">' + ses.map(function (s, i) {
        var hecha = STORE.isSesionDone(s.id);
        return '<details class="module-card session-card" data-ses-id="' + s.id + '"><summary>' +
          '<span class="module-num">' + (i + 1) + '</span>' +
          '<span class="module-titles"><strong>' + UTIL.esc(s.titulo) + '</strong><em>' + UTIL.esc(s.duracion) + ' · ' + s.ejercicios.length + ' ejercicios</em></span>' +
          '<span class="module-pct">' + (hecha ? '✓' : 'Pendiente') + '</span></summary>' +
          '<div class="module-body"><p>' + s.objetivos.map(function (o) { return '• ' + autolinkRefs(o); }).join('<br>') + '</p>' +
          '<a class="btn" href="#/sesion/' + s.id + '">Abrir la sesión</a></div></details>';
      }).join('') + '</div></section>';
    view.innerHTML = html;

    var input = view.querySelector('#curso-q');
    function filtrar() {
      var q = normTxt(input.value.trim());
      var visibles = 0;
      mods.forEach(function (m) {
        var hit = !q || blobModulo(m).indexOf(q) !== -1;
        var card = view.querySelector('#mod-' + m.id);
        if (card) { card.hidden = !hit; if (hit) visibles++; }
      });
      view.querySelectorAll('.section.fase').forEach(function (sec) {
        var abiertas = Array.prototype.filter.call(sec.querySelectorAll('.module-card'), function (c) { return !c.hidden; }).length;
        sec.hidden = q ? abiertas === 0 : false;
      });
      var visSes = 0;
      ses.forEach(function (s) {
        var blob = normTxt(s.titulo + ' ' + (s.descripcion || '') + ' ' + (s.objetivo || '') + ' ' + (s.resultado || ''));
        (s.ejercicios || []).forEach(function (ex) { blob += ' ' + normTxt(ex.titulo || ''); });
        (s.teoria || []).forEach(function (t) { blob += ' ' + normTxt(t.t + ' ' + String(t.h || '').replace(/<[^>]+>/g, ' ')); });
        var card = view.querySelector('[data-ses-id="' + s.id + '"]');
        if (card) { card.hidden = q && blob.indexOf(q) === -1; if (!card.hidden) visSes++; }
      });
      view.querySelector('#curso-sesiones').hidden = q ? visSes === 0 : false;
      view.querySelector('#curso-q-info').textContent = q
        ? 'Resultados para «' + input.value.trim() + '»: ' + visibles + ' módulo(s) y ' + visSes + ' sesión(es).'
        : 'Escribe un tema y se quedan solo los módulos y sesiones que lo tratan (sin acentos, en títulos y contenido). También tienes el buscador global con Ctrl/Cmd + K.';
    }
    input.addEventListener('input', UTIL.debounce(filtrar, 150));
  };

  /* ================= Módulo ================= */
  function tiempoNanard(m) {
    var minLecc = m.secciones.length * 4;
    var minEj = Math.max(5, m.ejercicios.length * 3);
    var total = minLecc + minEj;
    return 'Tiempo que te pido para este módulo: unos ' + total + ' min (' + minLecc + ' de lecciones + ' + minEj + ' de ejercicios). ' +
      'Si tienes menos, haz una lección y UN ejercicio. No cierres el taller sin haber escrito al menos tres frases: leer solo no escribe el monólogo por ti.';
  }
  function abrirTermPopup(g) {
    var viejo = document.getElementById('term-popup');
    if (viejo) viejo.remove();
    var ov = document.createElement('div');
    ov.id = 'term-popup';
    ov.className = 'term-popup-overlay';
    ov.innerHTML = '<div class="term-popup-card" role="dialog" aria-modal="true" aria-label="' + UTIL.esc(g.t) + '">' +
      '<p class="page-kicker">Término del módulo</p>' +
      '<h3>' + UTIL.esc(g.t) + '</h3>' +
      '<p class="term-def">' + UTIL.esc(g.def) + '</p>' +
      '<p class="muted">Categoría: ' + UTIL.esc(g.cat) + ' · también está en el <a href="#/glosario" data-term-ir>glosario completo</a>.</p>' +
      '<div class="nb-actions"><button type="button" class="btn" data-term-cerrar>Cerrar y volver al contenido</button></div>' +
      '</div>';
    document.body.appendChild(ov);
    ov.querySelector('[data-term-cerrar]').addEventListener('click', function () { ov.remove(); });
    ov.querySelector('[data-term-ir]').addEventListener('click', function () { ov.remove(); });
    ov.addEventListener('click', function (e) { if (e.target === ov) ov.remove(); });
  }

  C.renderModulo = function (id, view, actions) {
    var m = window.DATA.modulos.find(function (x) { return x.id === id; });
    if (!m) { view.innerHTML = '<p class="muted">Módulo no encontrado.</p>'; return; }

    var EJSEC = window.EJ_SECCION || {};
    var validadas = m.secciones.filter(function (s, i) { return STORE.isLeido(m.id + '-sec' + i); }).length;
    var todasValid = validadas === m.secciones.length;
    var primeraPend = m.secciones.findIndex(function (s, i) { return !STORE.isLeido(m.id + '-sec' + i); });
    var secsHTML = m.secciones.map(function (s, i) {
      var key = m.id + '-sec' + i;
      var ejs = m.ejercicios.filter(function (e) { return (EJSEC[e.id] || []).indexOf(i) >= 0; });
      var ejsHTML = ejs.length
        ? '<div class="lej-ejercicios"><span class="muted">Ejercicios de esta lección (despliega y hazlos aquí mismo, sin salir de la lección):</span>' +
          ejs.map(function (e) {
            return '<details class="lej-ej-inline"><summary>🎤 ' + UTIL.esc(e.titulo) + '<span class="lej-ej-hint">desplegar y hacer aquí</span></summary>' +
              '<div class="lej-ej-body" data-ej-inline="' + UTIL.esc(e.id) + '"></div></details>';
          }).join('') + '</div>'
        : '';
      var leida = STORE.isLeido(key);
      return '<details class="section theory leccion' + (leida ? ' leccion-ok' : '') + '" data-sec="' + key + '" id="sec-' + key + '"' + (i === primeraPend ? ' open' : '') + '>' +
        '<summary><span class="lej-num">Lección ' + (i + 1) + '</span><span class="lej-titulo">' + s.t + '</span>' +
        '<span class="lej-chip' + (leida ? ' ok' : '') + '">' + (leida ? '\u2713 estudiada' : 'pendiente') + '</span></summary>' +
        '<div class="section-body">' + autolinkRefs(s.h) + '</div>' +
        ejsHTML +
        '<label class="leido-check"><input type="checkbox" data-leido="' + key + '" ' + (leida ? 'checked' : '') + '> Lección estudiada (despliega, lee y marca: al validarlas todas, el módulo queda validado)</label>' +
        '</details>';
    }).join('');

    var GL = window.GLOSARIO || [];
    var modBlob = (m.titulo + ' ' + m.sub + ' ' + m.objetivo + ' ' + m.comoUsarlo + ' ' + m.resultado).toLowerCase();
    m.secciones.forEach(function (s) { modBlob += ' ' + s.t + ' ' + String(s.h || '').replace(/<[^>]+>/g, ' '); });
    var terminos = GL.filter(function (g) { return modBlob.indexOf(g.t.toLowerCase()) !== -1; });
    var termHTML = terminos.length ? '<section class="section glossary-box"><h3>T\u00e9rminos de este m\u00f3dulo</h3><div class="section-body"><p class="muted">Cada noci\u00f3n aparte: haz clic para leer su definici\u00f3n sin salir del m\u00f3dulo.</p><div class="term-nubes">' +
      terminos.map(function (g, i) { return '<button type="button" class="term-pastilla" data-term="' + i + '">' + UTIL.esc(g.t) + '</button>'; }).join('') + '</div></div></section>' : '';

    var rutasMod = (window.RUTAVIEW && typeof window.RUTAVIEW.rutasDeModulo === 'function')
      ? window.RUTAVIEW.rutasDeModulo(m.id) : [];
    var rutasHTML = rutasMod.length
      ? '<div class="mod-rutas"><span class="muted">Módulo incluido en los caminos:</span> ' +
        rutasMod.map(function (r) {
          var enCurso = (window.STORE.rutasActivas ? STORE.rutasActivas().indexOf(r.id) >= 0 : false);
          return '<a class="lej-ej mod-ruta-chip' + (enCurso ? ' mod-ruta-on" title="Estás siguiendo este camino: vuelve al sumario para ver tu avance"' : '"') + ' href="#/ruta/' + r.id + '">' + r.emoji + ' ' + UTIL.esc(r.titulo) + (enCurso ? ' · en curso' : '') + '</a>';
        }).join('') + '</div>'
      : '';

    view.innerHTML =
      head('Fase ' + (function (n) { var f = FASES.find(function (x) { return n >= x.desde && n <= x.hasta; }); return f ? f.nombre.split('·')[0].replace('Fase', '').trim() : 'I'; })(parseInt(m.num, 10)) + ' · Módulo ' + UTIL.numModulo(m) + ' (n.º ' + parseInt(m.num, 10) + ')', m.titulo, m.sub) +
      '<div class="page-intro"><p><strong>Objetivo del módulo:</strong> ' + autolinkRefs(m.objetivo) + '</p>' +
      (m.comoUsarlo ? '<p><strong>Cómo usarlo:</strong> ' + autolinkRefs(m.comoUsarlo) + '</p>' : '') +
      rutasHTML +
      '<button type="button" class="btn btn-ghost" data-mod-done>' + (STORE.isModuloDone(m.id) ? '✓ Módulo estudiado (clic para desmarcar)' : 'Marcar módulo completo') + '</button></div>' +
      (window.NANARD ? window.NANARD.box(tiempoNanard(m)) : '') +
      '<section class="teoria-bloque"><h3 class="teoria-titulo">Parte teórica · Lecciones (' + m.secciones.length + ')</h3>' +
      '<div class="lecciones-progreso"><span id="lecciones-count">' + validadas + ' de ' + m.secciones.length + ' lecciones estudiadas</span>' +
      '<span class="progress-track"><span class="progress-fill" style="width:' + Math.round((validadas / m.secciones.length) * 100) + '%"></span></span>' +
      (todasValid ? '<span class="chip chip-mod-ok" id="mod-validado">\u2713 Módulo validado: todas las lecciones estudiadas</span>' : '<span class="chip muted" id="mod-validado">Módulo validado cuando estudies todas las lecciones</span>') +
      '</div>' +
      '<p class="muted">Despliega cada lección, léela y márcala como estudiada; bajo cada una tienes sus ejercicios asociados. Lecciones + ejercicios = este módulo.</p>' +
      secsHTML + '</section>' +
      termHTML +
      (m.id === 'm03' ? '<section class="section"><h3>Laboratorio de asociaciones de ideas</h3><div class="section-body"><div id="mech-list" class="mech-list"></div></div></section>' : '') +
      '<section class="section exercises-section"><h3>Parte práctica · Ejercicios del módulo</h3>' +
      '<div id="mod-exercises" class="exercises"></div></section>' +
      (m.resultado ? '<section class="section resultado"><h3>Resultado esperado</h3><div class="section-body">' + autolinkRefs(m.resultado) + '</div></section>' : '');

    var botones = view.querySelectorAll('[data-leido]');
    function actualizarProgresoLecciones() {
      var vals = m.secciones.filter(function (s, i) { return STORE.isLeido(m.id + '-sec' + i); }).length;
      var cnt = view.querySelector('#lecciones-count');
      if (cnt) cnt.textContent = vals + ' de ' + m.secciones.length + ' lecciones estudiadas';
      var bar = view.querySelector('.lecciones-progreso .progress-fill');
      if (bar) bar.style.width = Math.round((vals / m.secciones.length) * 100) + '%';
      var badge = view.querySelector('#mod-validado');
      if (badge && vals === m.secciones.length) {
        badge.className = 'chip chip-mod-ok';
        badge.textContent = '\u2713 Módulo validado: todas las lecciones estudiadas';
        if (!STORE.isModuloDone(m.id)) {
          STORE.toggleModuloDone(m.id);
          var modBtn = view.querySelector('[data-mod-done]');
          if (modBtn) modBtn.textContent = '\u2713 Módulo estudiado (clic para desmarcar)';
          if (window.APP && window.APP.injectNavCaminos) window.APP.injectNavCaminos();
          UTIL.toast('\u2705 Módulo validado: todas las lecciones estudiadas. Tu camino y el menú ya muestran el paso con el \u2705 (haz también sus ejercicios).');
        }
      }
    }
    botones.forEach(function (cb) {
      cb.addEventListener('change', function () {
        STORE.markLeido(cb.getAttribute('data-leido'), cb.checked);
        var det = cb.closest('details.leccion');
        if (det) {
          det.classList.toggle('leccion-ok', cb.checked);
          var chip = det.querySelector('.lej-chip');
          if (chip) { chip.textContent = cb.checked ? '\u2713 estudiada' : 'pendiente'; chip.classList.toggle('ok', cb.checked); }
        }
        actualizarProgresoLecciones();
        if (window.APP) window.APP.refreshProgress();
        if (window.APP && window.APP.injectNavCaminos) window.APP.injectNavCaminos();
      });
    });
    var modDone = view.querySelector('[data-mod-done]');
    modDone.addEventListener('click', function () {
      STORE.toggleModuloDone(m.id);
      modDone.textContent = STORE.isModuloDone(m.id) ? '✓ Módulo estudiado (clic para desmarcar)' : 'Marcar módulo completo';
      if (window.APP) window.APP.refreshProgress();
    });

    if (m.id === 'm03') renderMechanisms(view.querySelector('#mech-list'));
    RENDER.renderInto(view.querySelector('#mod-exercises'), m.ejercicios, { meta: false, colapsable: true });
    view.querySelectorAll('[data-ej-inline]').forEach(function (host) {
      var ex = m.ejercicios.filter(function (e) { return e.id === host.getAttribute('data-ej-inline'); })[0];
      if (!ex) return;
      host.appendChild(RENDER.exCard(ex, { meta: false }));
      var card = host.querySelector('.exercise');
      if (card) card.id = 'exi-' + ex.id;
    });
    view.querySelectorAll('.term-pastilla').forEach(function (b) {
      b.addEventListener('click', function () {
        var g = terminos[parseInt(b.getAttribute('data-term'), 10)];
        if (g) abrirTermPopup(g);
      });
    });
    m.ejercicios.forEach(function (e) {
      var idxs = (EJSEC[e.id] || []);
      if (!idxs.length) return;
      var card = view.querySelector('#ex-' + e.id);
      if (!card) return;
      var primera = m.secciones[idxs[0]];
      var extras = idxs.slice(1).map(function (j) { return m.secciones[j] ? m.secciones[j].t : ''; }).filter(Boolean);
      var p = document.createElement('p');
      p.className = 'ex-leccion';
      p.innerHTML = '<span class="muted">Lección' + (idxs.length > 1 ? 'es' : '') + ' asociada' + (idxs.length > 1 ? 's' : '') + ':</span> ' +
        '<a href="#sec-' + m.id + '-sec' + idxs[0] + '">' + primera.t + '</a>' +
        (extras.length ? ' <span class="muted">+ ' + extras.map(UTIL.esc).join(' · ') + '</span>' : '');
      var headEl = card.querySelector('.ex-head');
      if (headEl) headEl.insertAdjacentElement('afterend', p);
    });
    if (m.id === 'm10') mountSets(view);

    if (window.EXPORTER) window.EXPORTER.mount(actions, { type: 'modulo', id: m.id, titulo: 'Módulo ' + UTIL.numModulo(m) + ' — ' + m.titulo + ' (n.º ' + parseInt(m.num, 10) + ')' });
  };

  function renderMechanisms(container) {
    if (!container) return;
    var html = '<p class="muted">Cada mecanismo es una herramienta de escritura, no una teoría. Despliega, estudia el ejemplo descompuesto y prueba el mini-ejercicio.</p>' +
      (window.MECHANISMS || []).map(function (me) {
        return '<details class="mech" id="mech-' + me.n + '"><summary><span class="mech-num">' + me.n + '</span> ' + UTIL.esc(me.nombre) + '</summary>' +
          '<div class="mech-body">' +
          '<p class="mech-resumen">' + me.resumen + '</p>' +
          '<h5>Explicación</h5><p>' + me.explicacion + '</p>' +
          '<h5>Ejemplo</h5><p class="mech-ejemplo">' + me.ejemplo + '</p>' +
          '<h5>Descomposición</h5><p>' + me.descomposicion + '</p>' +
          '<h5>Variaciones</h5><p>' + me.variaciones + '</p>' +
          '<h5>Mini-ejercicio</h5><p>' + me.ejercicio + '</p>' +
          '<h5>Error frecuente</h5><p class="mech-error">' + me.error + '</p>' +
          '</div></details>';
      }).join('');
    container.innerHTML = html;
  }

  /* ================= Organizador de sets (Módulo 10) ================= */
  function estimarMinutos(texto) {
    var palabras = UTIL.words(texto);
    return Math.round((palabras / 140) * 1.3 * 10) / 10;
  }

  function mountSets(view) {
    var host = view.querySelector('#mod-exercises');
    var box = document.createElement('section');
    box.className = 'sets-organizer';
    box.innerHTML = '<h3>Organizador de sets</h3>' +
      '<p class="muted">Estimación orientativa: ~140 palabras/minuto y un +30 % por risas, pausas e improvisación. El tiempo real lo decide el público.</p>' +
      '<div class="set-form"><h4>Nuevo set</h4>' +
      '<div class="form-grid">' +
      '<label>Título <input id="set-titulo" type="text" placeholder="Mi primer set de 5"></label>' +
      '<label>Duración objetivo (min) <input id="set-min" type="number" min="1" max="60" value="5"></label>' +
      '</div>' +
      '<button type="button" class="btn" data-set-create>Crear set</button></div>' +
      '<div id="sets-list" class="sets-list"></div>';
    host.parentNode.insertBefore(box, host.nextSibling);

    var list = box.querySelector('#sets-list');
    function refresh() {
      var sets = STORE.data.sets;
      if (!sets.length) { list.innerHTML = '<p class="muted">Aún no hay sets. Crea uno para organizar tus bits.</p>'; return; }
      list.innerHTML = sets.map(function (s) {
        var total = s.items.reduce(function (a, it) { return a + (parseFloat(it.min) || 0); }, 0);
        var items = s.items.map(function (it, i) {
          return '<li><span class="set-item-titulo">' + UTIL.esc(it.titulo) + '</span>' +
            '<span class="set-item-min">' + (parseFloat(it.min) || 0) + ' min</span>' +
            '<button type="button" class="btn btn-sm btn-ghost btn-danger" data-item-del="' + i + '">Quitar</button></li>';
        }).join('');
        var bits = STORE.data.bits.map(function (b) { return '<option value="' + b.id + '">' + UTIL.esc(b.titulo) + '</option>'; }).join('');
        return '<article class="set-card" data-set="' + s.id + '">' +
          '<header><h4>' + UTIL.esc(s.titulo) + '</h4><span class="set-total">' + total.toFixed(1) + ' min de ' + s.minutos + ' objetivo</span></header>' +
          '<div class="progress-track"><div class="progress-fill" style="width:' + Math.min(100, Math.round(total / (parseFloat(s.minutos) || 5) * 100)) + '%"></div></div>' +
          '<ol class="set-items">' + (items || '<li class="muted">Sin elementos todavía.</li>') + '</ol>' +
          '<div class="set-add"><select id="add-bit-' + s.id + '">' + bits + '</select>' +
          '<button type="button" class="btn btn-sm" data-bit-add>Añadir bit (duración estimada por su texto)</button>' +
          '<label class="set-custom">Elemento manual <input type="text" id="add-tit-' + s.id + '" placeholder="Apertura, callback…"></label>' +
          '<label class="set-custom">Min <input type="number" step="0.5" min="0" id="add-min-' + s.id + '" placeholder="1.5"></label>' +
          '<button type="button" class="btn btn-sm btn-ghost" data-manual-add>Añadir</button></div>' +
          '<div class="set-actions"><button type="button" class="btn btn-sm btn-ghost btn-danger" data-set-del>Eliminar set</button></div>' +
          '<p class="muted">Recuerda: la estimación es orientativa; las risas, pausas e improvisación modifican el tiempo real.</p>' +
          '</article>';
      }).join('');

      list.querySelectorAll('.set-card').forEach(function (card) {
        var sid = card.getAttribute('data-set');
        var set = STORE.data.sets.find(function (x) { return x.id === sid; });
        card.querySelectorAll('[data-item-del]').forEach(function (b) {
          b.addEventListener('click', function () {
            set.items.splice(parseInt(b.getAttribute('data-item-del'), 10), 1);
            STORE.updateSet(sid, { items: set.items });
            refresh();
          });
        });
        var addBit = card.querySelector('[data-bit-add]');
        addBit.addEventListener('click', function () {
          var sel = card.querySelector('#add-bit-' + sid);
          var bit = STORE.data.bits.find(function (b) { return b.id === sel.value; });
          if (!bit) { UTIL.toast('Aún no hay bits en tu biblioteca.', 'err'); return; }
          var min = parseFloat(bit.duracion) || estimarMinutos(bit.texto) || 1;
          set.items.push({ titulo: bit.titulo, min: Math.round(min * 10) / 10 });
          STORE.updateSet(sid, { items: set.items });
          refresh();
        });
        var addMan = card.querySelector('[data-manual-add]');
        addMan.addEventListener('click', function () {
          var tit = card.querySelector('#add-tit-' + sid).value.trim();
          var min = parseFloat(card.querySelector('#add-min-' + sid).value) || 0;
          if (!tit || min <= 0) { UTIL.toast('Indica título y minutos del elemento.', 'err'); return; }
          set.items.push({ titulo: tit, min: min });
          STORE.updateSet(sid, { items: set.items });
          refresh();
        });
        card.querySelector('[data-set-del]').addEventListener('click', function () {
          if (window.confirm('¿Eliminar este set?')) { STORE.deleteSet(sid); refresh(); }
        });
      });
    }

    box.querySelector('[data-set-create]').addEventListener('click', function () {
      var titulo = box.querySelector('#set-titulo').value.trim() || 'Set sin título';
      var minutos = parseInt(box.querySelector('#set-min').value, 10) || 5;
      STORE.addSet({ titulo: titulo, minutos: minutos, items: [] });
      box.querySelector('#set-titulo').value = '';
      refresh();
      UTIL.toast('Set creado.');
    });

    refresh();
  }

  /* ================= Sesiones ================= */
  C.renderSesiones = function (view) {
    view.innerHTML = '<header class="page-head"><p class="page-kicker">Programa guiado</p>' +
      '<h2>Ocho sesiones progresivas</h2>' +
      '<p class="page-sub">Un recorrido secuencial de descubrir material a preparar tu primera actuación. La sesión 1 es el taller completo (90–120 min); las demás son de consolidación.</p></header>' +
      '<div class="session-list">' + window.DATA.sesiones.map(function (s, i) {
        var hecha = STORE.isSesionDone(s.id);
        return '<details class="module-card session-card"><summary>' +
          '<span class="module-num">' + (i + 1) + '</span>' +
          '<span class="module-titles"><strong>' + UTIL.esc(s.titulo) + '</strong><em>' + UTIL.esc(s.duracion) + ' · ' + s.ejercicios.length + ' ejercicios</em></span>' +
          '<span class="module-pct">' + (hecha ? '✓' : 'Pendiente') + '</span></summary>' +
          '<div class="module-body"><p>' + s.objetivos.map(function (o) { return '• ' + autolinkRefs(o); }).join('<br>') + '</p>' +
          '<a class="btn" href="#/sesion/' + s.id + '">Abrir la sesión</a></div></details>';
      }).join('') + '</div>';
  };

  C.renderSesion = function (id, view, actions) {
    var s = window.DATA.sesiones.find(function (x) { return x.id === id; });
    if (!s) { view.innerHTML = '<p class="muted">Sesión no encontrada.</p>'; return; }

    var teoriaHTML = (s.teoria || []).map(function (t) {
      return '<section class="section theory"><h3>' + t.t + '</h3><div class="section-body">' + autolinkRefs(t.h) + '</div></section>';
    }).join('');

    var autoevalHTML = (s.autoeval || []).map(function (frase, i) {
      return '<div class="autoeval-item" data-autoeval="' + i + '">' +
        '<p>' + frase + '</p><div class="eval-stars" data-crit-current="s' + i + '">' +
        [1, 2, 3, 4, 5].map(function (v) {
          var val = sEval(id)[i];
          return '<button type="button" class="star' + (val >= v ? ' on' : '') + '" data-val="' + v + '" aria-label="' + v + ' de 5">' + (val >= v ? '★' : '☆') + '</button>';
        }).join('') + '</div></div>';
    }).join('');

    view.innerHTML =
      '<header class="page-head"><p class="page-kicker"><a href="#/sesiones">← Sesiones guiadas</a></p><h2>' + UTIL.esc(s.titulo) + '</h2>' +
      '<p class="page-sub">' + UTIL.esc(s.duracion) + '</p></header>' +
      '<div class="page-intro"><h3>Objetivos</h3><ul>' + s.objetivos.map(function (o) { return '<li>' + autolinkRefs(o) + '</li>'; }).join('') + '</ul>' +
      '<button type="button" class="btn btn-ghost" data-ses-done>' + (STORE.isSesionDone(s.id) ? '✓ Sesión realizada (clic para desmarcar)' : 'Marcar sesión como realizada') + '</button></div>' +
      teoriaHTML +
      '<section class="section exercises-section"><h3>Ejercicios de la sesión</h3><div id="ses-exercises" class="exercises"></div></section>' +
      (s.resultado ? '<section class="section resultado"><h3>Resultado esperado</h3><div class="section-body">' + autolinkRefs(s.resultado) + '</div></section>' : '') +
      (s.autoeval && s.autoeval.length ? '<section class="section autoeval"><h3>Autoevaluación de la sesión</h3><p class="muted">Valora cada afirmación del 1 (nada) al 5 (totalmente). Solo es una brújula, no una nota.</p>' + autoevalHTML + '</section>' : '') +
      (s.siguiente ? '<section class="section siguiente"><h3>Conclusión y siguientes pasos</h3><div class="section-body">' + autolinkRefs(s.siguiente) + '</div></section>' : '');

    RENDER.renderInto(view.querySelector('#ses-exercises'), s.ejercicios, { meta: false });

    var done = view.querySelector('[data-ses-done]');
    done.addEventListener('click', function () {
      var hecha = STORE.toggleSesionDone(s.id);
      done.textContent = hecha ? '✓ Sesión realizada (clic para desmarcar)' : 'Marcar sesión como realizada';
      if (window.APP) window.APP.refreshProgress();
    });

    view.querySelectorAll('.autoeval-item').forEach(function (item) {
      var i = parseInt(item.getAttribute('data-autoeval'), 10);
      item.querySelectorAll('.star').forEach(function (st) {
        st.addEventListener('click', function () {
          var val = parseInt(st.getAttribute('data-val'), 10);
          item.querySelectorAll('.star').forEach(function (s2) {
            var v2 = parseInt(s2.getAttribute('data-val'), 10);
            s2.classList.toggle('on', v2 <= val);
            s2.textContent = v2 <= val ? '★' : '☆';
          });
          var ev = sEval(id);
          ev[i] = val;
          STORE.data.progreso.sesiones[s.id].autoeval = ev;
          STORE.scheduleSave();
        });
      });
    });

    if (window.EXPORTER) window.EXPORTER.mount(actions, { type: 'sesion', id: s.id, titulo: 'Sesión — ' + s.titulo });
  };

  function sEval(sid) {
    var st = STORE.data.progreso.sesiones[sid] || { hecha: false, fecha: null };
    if (!st.autoeval) st.autoeval = [];
    STORE.data.progreso.sesiones[sid] = st;
    return st.autoeval;
  }

  /* ================= Bibliografía ================= */
  C.renderBibliografia = function (view, actions) {
    var b = window.DATA.biblio;
    view.innerHTML =
      '<header class="page-head"><p class="page-kicker">Fuentes</p><h2>Bibliografía y transparencia pedagógica</h2>' +
      '<p class="page-sub">Qué libros y páginas inspiraron este taller, y qué parte de cada contenido es original.</p></header>' +
      '<section class="section"><h3>Libros de referencia</h3><div class="section-body">' +
      b.libros.map(function (l) {
        return '<article class="libro"><h4>' + UTIL.esc(l.autor) + ' — <em>' + UTIL.esc(l.titulo) + '</em></h4>' +
          '<p>' + l.aportacion + '</p>' +
          '<p><a href="' + l.enlace + '" target="_blank" rel="noopener noreferrer">' + UTIL.esc(l.etiquetaEnlace) + ' ↗</a></p></article>';
      }).join('') + '</div></section>' +
      '<section class="section"><h3>Standup France — inspiración pedagógica</h3><div class="section-body"><p>' + b.standupFrance.intro + '</p>' +
      '<ul class="fuente-list">' + b.standupFrance.fuentes.map(function (f) {
        return '<li><a href="' + f.url + '" target="_blank" rel="noopener noreferrer">' + UTIL.esc(f.titulo) + ' ↗</a>' +
          (f.inspira ? '<span class="muted"> — inspiró: ' + f.inspira.join(', ') + '</span>' : '') + '</li>';
      }).join('') + '</ul>' +
      '<ul class="fuente-list">' + b.standupFrance.otros.map(function (o) {
        return '<li>' + o.tema + '<span class="muted"> — ' + o.nota + '</span></li>';
      }).join('') + '</ul></div></section>' +
      '<section class="section"><h3>Deviens-marrant (FR) — inspiración pedagógica</h3><div class="section-body"><p>' + b.deviensMarrant.intro + '</p>' +
      '<ul class="fuente-list">' + b.deviensMarrant.fuentes.map(function (f) {
        return '<li><a href="' + f.url + '" target="_blank" rel="noopener noreferrer">' + UTIL.esc(f.titulo) + ' ↗</a>' +
          (f.inspira ? '<span class="muted"> — inspiró: ' + f.inspira.join(', ') + '</span>' : '') + '</li>';
      }).join('') + '</ul></div></section>' +
      '<section class="section"><h3>La Llama School (ES) — cursos consultados</h3><div class="section-body"><p>' + b.lallamaSchool.intro + '</p>' +
      b.lallamaSchool.cursos.map(function (c) {
        return '<h4><a href="' + c.url + '" target="_blank" rel="noopener noreferrer">' + UTIL.esc(c.t) + ' ↗</a></h4>' +
          '<ul class="fuente-list">' + c.lecciones.map(function (l) { return '<li>' + UTIL.esc(l) + '</li>'; }).join('') + '</ul>';
      }).join('') +
      '<p class="aviso">' + b.lallamaSchool.inspiraNota + '</p></div></section>' +
      '<section class="section"><h3>Fundación SGAE — Escritura de monólogos cómicos (Pepe Macías)</h3><div class="section-body"><p>' + b.fundacionSgae.intro + '</p>' +
      '<ol class="fuente-list">' + b.fundacionSgae.programa.map(function (t) { return '<li>' + UTIL.esc(t) + '</li>'; }).join('') + '</ol>' +
      '<p><a href="' + b.fundacionSgae.pdf + '" target="_blank" rel="noopener noreferrer">Programa completo (PDF) ↗</a></p>' +
      '<p class="aviso">' + b.fundacionSgae.inspiraNota + '</p></div></section>' +
      '<section class="section"><h3>Cómo está construido este curso</h3><div class="section-body"><p>' + b.comoEstaConstruido.intro + '</p>' +
      b.comoEstaConstruido.capas.map(function (c) { return '<h4>' + c.t + '</h4><p>' + c.h + '</p>'; }).join('') +
      '<p class="aviso">' + b.comoEstaConstruido.advertencia + '</p></div></section>';

    if (window.EXPORTER) window.EXPORTER.mount(actions, { type: 'bibliografia', titulo: 'Bibliografía y transparencia' });
  };

  window.COURSE = C;
})();
