/* Seguimiento: Mi recorrido (progreso del programa) y Mi evolución (gráficos locales). */
(function () {
  'use strict';

  var P = {};

  /* ================= Mi recorrido ================= */
  P.renderRecorrido = function (view, actions) {
    var mods = window.DATA.modulos;
    var ses = window.DATA.sesiones;
    var st = STORE.stats();

    var modsHTML = mods.map(function (m) {
      var leidas = m.secciones.filter(function (s, i) { return STORE.isLeido(m.id + '-sec' + i); }).length;
      var pct = Math.round((leidas / m.secciones.length) * 100);
      var hechas = m.ejercicios.filter(function (ex) { return (STORE.getEx(ex.id).respuestas || []).length; }).length;
      return '<article class="rec-row">' +
        '<span class="rec-mic' + (STORE.isModuloDone(m.id) ? ' on' : '') + '" aria-hidden="true">\uD83C\uDF99\uFE0F</span>' +
        '<span class="rec-titulo"><a href="#/modulo/' + (m.slug || m.id) + '" title="Módulo ' + parseInt(m.num, 10) + ' de 20">' + UTIL.numModulo(m) + ' · ' + UTIL.esc(m.titulo) + '</a></span>' +
        '<span class="rec-bar"><span class="progress-track"><span class="progress-fill" style="width:' + pct + '%"></span></span></span>' +
        '<span class="rec-dato">' + leidas + '/' + m.secciones.length + ' secciones · ' + hechas + '/' + m.ejercicios.length + ' ejercicios' + (STORE.isModuloDone(m.id) ? ' · ✓ estudiado' : '') + '</span>' +
        '</article>';
    }).join('');

    var cabecera = '<div class="rec-row rec-head" aria-hidden="true">' +
      '<span class="rec-mic">Estado</span>' +
      '<span class="rec-titulo">Módulo / sesión</span>' +
      '<span class="rec-bar">Secciones leídas</span>' +
      '<span class="rec-dato">Detalle: secciones y ejercicios con respuesta guardada</span>' +
      '</div>';

    var sesHTML = ses.map(function (s, i) {
      var hecha = STORE.isSesionDone(s.id);
      var resp = s.ejercicios.filter(function (ex) { return (STORE.getEx(ex.id).respuestas || []).length; }).length;
      return '<article class="rec-row">' +
        '<span class="rec-mic' + (hecha ? ' on' : '') + '" aria-hidden="true">\uD83C\uDF99\uFE0F</span>' +
        '<span class="rec-titulo"><a href="#/sesion/' + s.id + '">S' + (i + 1) + ' · ' + UTIL.esc(s.titulo) + '</a></span>' +
        '<span class="rec-bar"><span class="progress-track"><span class="progress-fill" style="width:' + (hecha ? 100 : 0) + '%"></span></span></span>' +
        '<span class="rec-dato">' + (hecha ? '✓ realizada' : 'pendiente') + ' · ' + resp + '/' + s.ejercicios.length + ' ejercicios</span>' +
        '</article>';
    }).join('');

    view.innerHTML =
      '<header class="page-head"><p class="page-kicker">Seguimiento</p><h2>Mi recorrido</h2>' +
      '<p class="page-sub">Dónde estás dentro del programa completo. Los porcentajes cuentan secciones marcadas como leídas; los ejercicios cuentan respuestas guardadas.</p></header>' +
      (window.NANARD ? window.NANARD.box('Cada fila es un módulo (o una sesión). El micrófono se enciende al completarlo, la barra cuenta secciones leídas y el texto de la derecha distingue secciones de ejercicios: leer no es practicar, haz ambos.') : '') +
      '<section class="section"><h3>Curso: ' + window.DATA.modulos.length + ' módulos</h3><div class="section-body">' + cabecera + modsHTML + '</div></section>' +
      '<section class="section"><h3>Programa guiado: ' + window.DATA.sesiones.length + ' sesiones</h3><div class="section-body">' + cabecera + sesHTML + '</div></section>' +
      (function () {
        var activas = (STORE.rutasActivas ? STORE.rutasActivas() : []).map(function (id) {
          return (window.RUTAS || []).find(function (r) { return r.id === id; });
        }).filter(Boolean);
        if (!activas.length) {
          return '<section class="section"><h3>Mis rutas</h3><div class="section-body"><p class="muted">No estás siguiendo ningún camino todavía. El curso de arriba es el programa completo; los <a href="#/rutas">caminos</a> son recorridos guiados (desde cero, primer mic, por hilos, rescate) que puedes seguir uno o varios a la vez.</p></div></section>';
        }
        function pctDe(r) {
          var done = (STORE.data.rutas && STORE.data.rutas[r.id]) || [];
          var n = r.pasos.filter(function (p) { return done.indexOf(p.k) >= 0; }).length;
          return { done: n, total: r.pasos.length, pct: Math.round((n / r.pasos.length) * 100) };
        }
        function sigDe(r) {
          var done = (STORE.data.rutas && STORE.data.rutas[r.id]) || [];
          return r.pasos.filter(function (p) { return done.indexOf(p.k) < 0; })[0] || null;
        }
        return '<section class="section"><h3>Mis caminos activos (' + activas.length + ')</h3><div class="section-body">' +
          activas.map(function (r) {
            var pr = pctDe(r);
            var np = sigDe(r);
            return '<div class="rt-activa"><div class="rt-activa-head">' +
              '<a href="#/ruta/' + r.id + '"><strong>' + r.emoji + ' ' + UTIL.esc(r.titulo) + '</strong></a>' +
              '<span class="chip">' + pr.done + '/' + pr.total + ' pasos · ' + pr.pct + ' %</span></div>' +
              '<div class="rt-bar" role="progressbar" aria-valuenow="' + pr.pct + '" aria-valuemin="0" aria-valuemax="100"><div class="rt-bar-in" style="width:' + pr.pct + '%"></div></div>' +
              (np ? '<p class="muted">Siguiente paso: <a href="' + (np.tipo === 'Herramienta' ? '#/' + np.ref : '#/modulo/' + np.ref) + '">' + UTIL.esc(np.titulo) + '</a></p>' : '<p class="muted">¡Camino completo!</p>') +
              '</div>';
          }).join('') + '</div></section>';
      })() +
      '<section class="section"><h3>Resumen</h3><div class="section-body"><ul>' +
      '<li>' + st.numRespuestas + ' respuestas de ejercicios guardadas (' + st.ejercicios + ' ejercicios trabajados)</li>' +
      '<li>' + st.seccionesLeidas + ' secciones marcadas como leídas</li>' +
      '<li>' + st.sesionesHechas + ' de ' + window.DATA.sesiones.length + ' sesiones realizadas · ' + st.modulosLeidos + ' de ' + window.DATA.modulos.length + ' módulos completos</li>' +
      '<li>Cuaderno: ' + st.ideas + ' ideas · ' + st.chistes + ' chistes · ' + st.bits + ' bits · ' + st.textos + ' textos · ' + st.sets + ' sets</li>' +
      '</ul></div></section>';

    if (window.EXPORTER) window.EXPORTER.mount(actions, { type: 'progreso', titulo: 'Mi recorrido — resumen de progreso' });
  };

  /* ================= Mi evolución ================= */
  function chartLinea(serie) {
    if (serie.length < 2) {
      return '<p class="muted">Con una o ninguna respuesta evaluada todavía no hay curva. Sigue haciendo ejercicios y puntuando tus respuestas: aquí verás tu tendencia.</p>';
    }
    var w = 560, h = 180, pad = 28;
    var pts = serie.slice(-40);
    var step = (w - pad * 2) / (pts.length - 1);
    var path = pts.map(function (p, i) {
      var x = pad + i * step;
      var y = h - pad - ((p.media - 1) / 4) * (h - pad * 2);
      return (i ? 'L' : 'M') + x.toFixed(1) + ',' + y.toFixed(1);
    }).join(' ');
    var labels = '<line x1="' + pad + '" y1="' + (h - pad) + '" x2="' + (w - pad) + '" y2="' + (h - pad) + '" stroke="#ccc"/>' +
      '<line x1="' + pad + '" y1="' + pad + '" x2="' + pad + '" y2="' + (h - pad) + '" stroke="#ccc"/>' +
      '<text x="' + (pad - 6) + '" y="' + (pad + 4) + '" text-anchor="end" font-size="10">5</text>' +
      '<text x="' + (pad - 6) + '" y="' + (h - pad + 4) + '" text-anchor="end" font-size="10">1</text>';
    return '<svg class="chart" viewBox="0 0 ' + w + ' ' + h + '" role="img" aria-label="Evolución de tu media de autoevaluación">' + labels +
      '<path d="' + path + '" fill="none" stroke="#663399" stroke-width="2.5"/></svg>' +
      '<p class="muted">Media de autoevaluación por respuesta guardada (últimas ' + pts.length + '). Es tu propia percepción, no una medida objetiva.</p>';
  }

  function chartBarras(medias) {
    var keys = Object.keys(window.EVAL_CRITERIOS);
    var vals = keys.map(function (k) { return medias[k] || 0; });
    var maxV = Math.max.apply(null, vals.concat([1]));
    return '<div class="barras">' + keys.map(function (k, i) {
      var pct = Math.round((vals[i] / 5) * 100);
      return '<div class="barra-row"><span class="barra-label">' + window.EVAL_CRITERIOS[k] + '</span>' +
        '<span class="barra-track"><span class="barra-fill" style="width:' + pct + '%"></span></span>' +
        '<span class="barra-val">' + (vals[i] ? vals[i].toFixed(1) : '—') + '</span></div>';
    }).join('') + '</div>' +
      '<p class="muted">Media por criterio en todas tus respuestas evaluadas. Los criterios más bajos son tus áreas de trabajo, no un veredicto.</p>';
  }

  function chartMensual(serie) {
    var meses = {};
    serie.forEach(function (p) {
      var d = new Date(p.fecha);
      if (isNaN(d.getTime())) return;
      var k = d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0');
      meses[k] = (meses[k] || 0) + 1;
    });
    var keys = Object.keys(meses).sort().slice(-12);
    if (!keys.length) return '<p class="muted">Sin respuestas evaluadas todavía: aquí verás tu actividad mensual.</p>';
    var w = 560, h = 160, pad = 28;
    var max = Math.max.apply(null, keys.map(function (k) { return meses[k]; }));
    var step = (w - pad * 2) / keys.length;
    var barras = keys.map(function (k, i) {
      var bh = Math.round((meses[k] / max) * (h - pad * 2));
      var x = pad + i * step + step * 0.15;
      var bw = step * 0.7;
      var etiqueta = k.slice(5) + '/' + k.slice(2, 4);
      return '<rect x="' + x.toFixed(1) + '" y="' + (h - pad - bh) + '" width="' + bw.toFixed(1) + '" height="' + bh + '" fill="#663399"/>' +
        '<text x="' + (x + bw / 2).toFixed(1) + '" y="' + (h - pad - bh - 4) + '" text-anchor="middle" font-size="10">' + meses[k] + '</text>' +
        '<text x="' + (x + bw / 2).toFixed(1) + '" y="' + (h - pad + 12) + '" text-anchor="middle" font-size="9">' + etiqueta + '</text>';
    }).join('');
    return '<svg class="chart" viewBox="0 0 ' + w + ' ' + h + '" role="img" aria-label="Respuestas evaluadas por mes">' +
      '<line x1="' + pad + '" y1="' + (h - pad) + '" x2="' + (w - pad) + '" y2="' + (h - pad) + '" stroke="#ccc"/>' + barras + '</svg>' +
      '<p class="muted">Respuestas de ejercicios evaluadas por mes (últimos ' + keys.length + ' meses). La constancia, no la intensidad, es lo que mueve esta barra.</p>';
  }

  function isoDay(d) {
    var p = function (n) { return (n < 10 ? '0' : '') + n; };
    return d.getFullYear() + '-' + p(d.getMonth() + 1) + '-' + p(d.getDate());
  }

  function cadenaHTML() {
    var dias = STORE.data.cadena || [];
    var hoy = new Date();
    var celdas = '', i, d, iso, on;
    for (i = 34; i >= 0; i--) {
      d = new Date(hoy.getFullYear(), hoy.getMonth(), hoy.getDate() - i);
      iso = isoDay(d);
      on = dias.indexOf(iso) >= 0;
      celdas += '<button type="button" class="chain-day' + (on ? ' on' : '') + '" data-cadena="' + iso + '" title="' + iso + '" aria-label="Marcar el ' + iso + '" aria-pressed="' + on + '"></button>';
    }
    var actual = 0, record = 0, run = 0;
    dias.forEach(function (iso, idx) {
      var prev = idx > 0 ? dias[idx - 1] : null;
      var contigua = prev && (new Date(iso) - new Date(prev)) === 86400000;
      run = contigua ? run + 1 : 1;
      if (run > record) record = run;
    });
    for (i = 0; i < 365; i++) {
      iso = isoDay(new Date(hoy.getFullYear(), hoy.getMonth(), hoy.getDate() - i));
      if (dias.indexOf(iso) >= 0) actual++; else if (i > 0) break;
    }
    return '<div class="chain-grid">' + celdas + '</div>' +
      '<p class="muted">Últimas 5 semanas: toca un día para marcarlo o desmarcarlo. Cadena actual: <strong>' + actual + ' día' + (actual === 1 ? '' : 's') + '</strong> · Récord: <strong>' + record + '</strong> · Total marcado: <strong>' + dias.length + '</strong>. Método de las cruces de Jerry Seinfeld: no rompas la cadena (ver ejercicio m14-habito).</p>';
  }

  function carreraHTML(st) {
    if (!window.CARRERA) return '';
    var car = window.CARRERA.nivelDe(st.xp || 0);
    var desbloqueados = STORE.data.logros || {};
    var total = window.CARRERA.LOGROS.length;
    var medallas = window.CARRERA.LOGROS.map(function (l) {
      var on = !!desbloqueados[l.id];
      return '<div class="logro' + (on ? ' on' : '') + '" title="' + UTIL.esc(l.desc) + (on ? '' : ' (bloqueado)') + '">' +
        '<span class="logro-emoji" aria-hidden="true">' + l.emoji + '</span>' +
        '<span class="logro-txt"><strong>' + UTIL.esc(l.titulo) + '</strong><em>' + UTIL.esc(l.desc) + '</em></span>' +
        '</div>';
    }).join('');
    return '<section class="section"><h3>Mi carrera</h3><div class="section-body">' +
      '<p class="carrera-nivel"><span class="carrera-emoji">' + car.emoji + '</span> <strong>' + car.nombre + '</strong> · nivel ' + (car.i + 1) + ' de ' + window.CARRERA.NIVELES.length + ' · ' + (st.xp || 0) + ' XP</p>' +
      (car.siguiente
        ? '<div class="xp-bar" role="progressbar" aria-valuenow="' + car.pct + '" aria-valuemin="0" aria-valuemax="100"><div class="xp-fill" style="width:' + car.pct + '%"></div></div>' +
          '<p class="muted">Te faltan ' + (car.siguiente.min - (st.xp || 0)) + ' XP para ' + car.siguiente.emoji + ' ' + car.siguiente.nombre + '.</p>'
        : '<p class="muted">Nivel máximo de la carrera: has recorrido todo el circuito.</p>') +
      '<p class="muted">Se gana XP escribiendo: ideas y chistes +5 · bits, textos, versiones y análisis +10 · respuestas de ejercicio +15 · secciones leídas +5 · módulos +20 · sesiones +15 · set lists +20 · pasos de ruta +15 · días de cadena +5 · misiones +10 · logros +20.</p>' +
      '<h4 class="logros-titulo">Logros (' + Object.keys(desbloqueados).length + ' de ' + total + ')</h4>' +
      '<div class="logros-grid">' + medallas + '</div>' +
      '</div></section>';
  }

  P.renderEvolucion = function (view, actions) {
    var st = STORE.stats();
    var pendientes = window.DATA.creatividad.length + 0;
    var totalEj = RENDER.allExercises().length;
    var nivG = window.CARRERA ? window.CARRERA.nivelGlobal(st) : null;
    view.innerHTML =
      '<header class="page-head"><p class="page-kicker">Seguimiento</p><h2>Mi evolución</h2>' +
      '<p class="page-sub">Estadísticas locales construidas con tus propias puntuaciones. Ninguna cifra mide tu talento: sirven para detectar áreas de trabajo.</p>' +
      (nivG ? '<p class="nivel-global">Nivel de formación: <strong>' + nivG.nombre + '</strong> · ' + nivG.pct + ' % del programa</p>' : '') + '</header>' +
      carreraHTML(st) +
      '<section class="section"><h3>Números</h3><div class="stat-grid">' +
      '<div class="stat"><strong>' + st.numRespuestas + '</strong><span>respuestas guardadas</span></div>' +
      '<div class="stat"><strong>' + st.ejercicios + '</strong><span>ejercicios trabajados</span></div>' +
      '<div class="stat"><strong>' + (totalEj - st.ejercicios) + '</strong><span>ejercicios pendientes</span></div>' +
      '<div class="stat"><strong>' + st.sesionesHechas + '/' + window.DATA.sesiones.length + '</strong><span>sesiones realizadas</span></div>' +
      '<div class="stat"><strong>' + st.textos + '</strong><span>textos creados</span></div>' +
      '<div class="stat"><strong>' + st.bits + '</strong><span>bits desarrollados</span></div>' +
      '<div class="stat"><strong>' + st.ideas + '</strong><span>ideas en el banco</span></div>' +
      '<div class="stat"><strong>' + st.favoritos + '</strong><span>favoritos marcados</span></div>' +
      '</div></section>' +
      '<section class="section"><h3>Autoevaluación media por criterio</h3><div class="section-body">' + chartBarras(st.medias) + '</div></section>' +
      '<section class="section"><h3>Curva de evolución</h3><div class="section-body">' + chartLinea(st.serie) + '</div></section>' +
      '<section class="section"><h3>Actividad por mes</h3><div class="section-body">' + chartMensual(st.serie) + '</div></section>' +
      '<section class="section"><h3>Cadena de práctica (Seinfeld)</h3><div class="section-body">' + cadenaHTML() + '</div></section>' +
      '<section class="section"><h3>Última actividad</h3><div class="section-body"><ul>' +
      '<li>Última modificación de tu cuaderno: ' + UTIL.fmtDate(STORE.data.meta.modificado) + '</li>' +
      '<li>Módulos completos: ' + st.modulosLeidos + ' de ' + window.DATA.modulos.length + '</li>' +
      '<li>Sets en preparación: ' + st.sets + '</li>' +
      '</ul></div></section>';

    if (window.EXPORTER) {
      window.EXPORTER.mount(actions, { type: 'progreso', titulo: 'Mi evolución — estadísticas' });
      var dip = document.createElement('button');
      dip.type = 'button';
      dip.className = 'btn btn-ghost';
      dip.textContent = '\uD83C\uDF93 Diploma (PDF)';
      dip.title = 'Certificado de progreso o de finalización, según tu avance';
      dip.addEventListener('click', function () { window.EXPORTER.export({ type: 'diploma' }); });
      actions.appendChild(dip);
    }
    view.querySelectorAll('[data-cadena]').forEach(function (b) {
      b.addEventListener('click', function () {
        STORE.toggleCadena(this.getAttribute('data-cadena'));
        P.renderEvolucion(view, actions);
      });
    });
  };

  window.PROGRESS = P;
})();
