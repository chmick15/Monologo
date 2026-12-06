/* Aplicación: enrutado por hash, temporizador, búsqueda, modos, inicio y ajustes. */
(function () {
  'use strict';

  var A = {};
  var view, actions;

  /* ================= Temporizador ================= */
  var timer = { total: 0, rest: 0, t: null, running: false };

  function timerWidget() { return document.getElementById('timer-widget'); }

  function timerPaint() {
    var m = Math.floor(timer.rest / 60), s = timer.rest % 60;
    document.getElementById('timer-time').textContent = (m < 10 ? '0' : '') + m + ':' + (s < 10 ? '0' : '') + s;
    var pct = timer.total ? ((timer.total - timer.rest) / timer.total) * 100 : 0;
    document.getElementById('timer-bar-fill').style.width = pct + '%';
  }

  window.TIMER = {
    start: function (seconds, label) {
      timer.total = seconds; timer.rest = seconds; timer.running = true;
      var lab = document.getElementById('timer-label');
      if (lab) { lab.textContent = label ? label : 'Temporizador de escritura'; lab.hidden = false; }
      if (window.STORE) STORE.addDiario(Math.round(seconds / 60), 0);
      clearInterval(timer.t);
      timerWidget().hidden = false;
      timerPaint();
      document.getElementById('timer-toggle').textContent = 'Pausar';
      timer.t = setInterval(function () {
        if (!timer.running) return;
        timer.rest--;
        timerPaint();
        if (timer.rest <= 0) {
          clearInterval(timer.t);
          timer.running = false;
          UTIL.toast('Tiempo terminado. Tu texto sigue intacto: revisa y reescribe cuando quieras.');
          document.getElementById('timer-time').textContent = '00:00';
        }
      }, 1000);
    }
  };

  function initTimerWidget() {
    document.getElementById('timer-toggle').addEventListener('click', function () {
      timer.running = !timer.running;
      this.textContent = timer.running ? 'Pausar' : 'Reanudar';
    });
    document.getElementById('timer-stop').addEventListener('click', function () {
      clearInterval(timer.t);
      timer.running = false;
      timerWidget().hidden = true;
      UTIL.toast('Temporizador cerrado. Los campos no se han tocado.');
    });
  }

  /* ================= Tema claro / modo escenario ================= */
  function applyTema() {
    var tema = STORE.data.ajustes.tema || 'claro';
    document.body.classList.toggle('tema-oscuro', tema === 'oscuro');
    var btn = document.getElementById('btn-tema');
    if (btn) {
      btn.textContent = tema === 'oscuro' ? '\u2600\uFE0F' : '\uD83C\uDFAD';
      btn.title = tema === 'oscuro' ? 'Volver al modo claro' : 'Modo escenario (tema oscuro)';
      btn.setAttribute('aria-pressed', tema === 'oscuro' ? 'true' : 'false');
    }
  }

  function initTemaToggle() {
    var btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'btn btn-ghost btn-sm';
    btn.id = 'btn-tema';
    btn.addEventListener('click', function () {
      STORE.data.ajustes.tema = STORE.data.ajustes.tema === 'oscuro' ? 'claro' : 'oscuro';
      STORE.scheduleSave();
      applyTema();
      UTIL.toast(STORE.data.ajustes.tema === 'oscuro' ? 'Modo escenario: luces bajadas.' : 'Modo claro: luces subidas.');
    });
    document.querySelector('.topbar-tools').insertBefore(btn, document.getElementById('save-indicator'));
    applyTema();
  }

  /* ================= Navegación ================= */
  var ROUTES = {
    'inicio': function (a) { A.renderInicio(view, a); },
    'recorrido': function (a) { COURSE.renderCurso(view); },
    'curso': function (a) { COURSE.renderCurso(view); },
    'glosario': function (a) { GLOSARIOVIEW.render(view, a); },
    'modulo': function (a, arg) { var mm = window.DATA.modulos.find(function (x) { return x.id === arg || x.slug === arg; }); COURSE.renderModulo(mm ? mm.id : arg, view, a); },
    'sesiones': function (a) { COURSE.renderCurso(view); },
    'sesion': function (a, arg) { COURSE.renderSesion(arg, view, a); },
    'creatividad': function (a) { CREATIVITY.render(view, a); },
    'ideas': function (a) { NOTEBOOK.renderIdeas(view, a); },
    'chistes': function (a, arg) { NOTEBOOK.renderChistes(view, a, arg); },
    'bits': function (a, arg) { NOTEBOOK.renderBits(view, a, arg); },
    'escritos': function (a) { ESCRITOS.render(view, a); },
    'buddy': function (a) { BUDDY.render(view, a); },
    'personaje': function (a) { NOTEBOOK.renderPersona(view, a); },
    'textos': function (a, arg) { NOTEBOOK.renderTextos(view, a, arg); },
    'texto': function (a, arg) { NOTEBOOK.renderTexto(arg, view, a); },
    'evolucion': function (a) { PROGRESS.renderEvolucion(view, a); },
    'estadisticas': function (a) { STATS.render(view, a); },
    'respuestas': function (a) { PROGRESS.renderRespuestas(view, a); },
    'analisis': function () {
        UTIL.toast('\uD83E\uDDBE Nanard: el analizador vive ahora dentro de Mis textos. Abre o crea un texto, selecciona lo que quieras y elige la pastilla.');
        window.location.hash = '#/textos';
      },
    'setlist': function () {
        UTIL.toast('\uD83E\uDDBE Nanard: las set lists se retiran del taller. Tu material ordenado vive ahora en Mis bits (escalera + puentes) y en Mis textos.');
        window.location.hash = '#/bits';
      },
    'jokeweb': function (a, arg) { JOKEWEB.render(view, a, arg); },
    'ensayo': function (a, arg) { if (window.ENSAYO) ENSAYO.renderSeccion(view, a, arg); },
    'rutas': function (a) { RUTAVIEW.render(view, a); },
    'caminos': function (a) { RUTAVIEW.render(view, a); },
    'camino': function (a, arg) { RUTAVIEW.renderRuta(arg, view, a); },
    'ruta': function (a, arg) { RUTAVIEW.renderRuta(arg, view, a); },
    'bibliografia': function (a) { COURSE.renderBibliografia(view, a); },
    'ajustes': function (a) { A.renderAjustes(view, a); }
  };

  var NAV_KEYS = ['inicio', 'recorrido', 'curso', 'glosario', 'sesiones', 'creatividad', 'ideas', 'chistes', 'bits', 'personaje', 'textos', 'escritos', 'buddy', 'analisis', 'jokeweb', 'rutas', 'caminos', 'evolucion', 'estadisticas', 'respuestas', 'bibliografia', 'ajustes'];

  /* Rutas interiores sin entrada propia en el menu: la seccion marcada es su padre. */
  var NAV_PADRE = { recorrido: 'curso', modulo: 'curso', sesion: 'curso', sesiones: 'curso', ruta: 'rutas', camino: 'rutas', caminos: 'rutas', texto: 'textos', analisis: 'textos' };

  var RUTAS_PROTEGIDAS = ['recorrido', 'curso', 'modulo', 'sesiones', 'sesion', 'creatividad', 'glosario', 'rutas', 'caminos', 'camino', 'ruta', 'bibliografia'];

  function route() {
    var hash = window.location.hash.replace(/^#\/?/, '') || 'inicio';
    var parts = hash.split('/');
    var name = parts[0] || 'inicio';
    var arg = parts[1] || '';
    var fn = ROUTES[name] || ROUTES['inicio'];
    var nameNav = ROUTES[name] ? (NAV_PADRE[name] || name) : 'inicio';
    document.body.classList.toggle('curso-protegido', RUTAS_PROTEGIDAS.indexOf(name) >= 0);
    actions.innerHTML = '';
    view.scrollTop = 0;
    window.scrollTo(0, 0);
    fn(actions, arg);
    document.querySelectorAll('[data-nav]').forEach(function (link) {
      var active = link.getAttribute('data-nav') === nameNav;
      link.classList.toggle('active', active);
      if (active) link.setAttribute('aria-current', 'page');
      else link.removeAttribute('aria-current');
    });
    var actLink = document.querySelector('[data-nav].active');
    if (actLink) {
      var grp = actLink.closest('details.nav-grupo');
      if (grp && !grp.open) grp.open = true;
    }
    closeSidebar();
    view.focus({ preventScroll: true });
    view.classList.remove('view-anim');
    void view.offsetWidth;
    view.classList.add('view-anim');
    if (name === 'texto' && arg) {
      var ta = view.querySelector('textarea');
      if (ta) ta.focus();
    }
    A.injectNavCaminos();
    A.toastNanardOcasional();
  }

  /* Grupo dinámico del menú: los pasos de cada camino activo. */
  A.injectNavCaminos = function () {
    var slot = document.getElementById('nav-camino-slot');
    if (!slot) return;
    var activas = (STORE.rutasActivas ? STORE.rutasActivas() : []).map(function (id) {
      return (window.RUTAS || []).find(function (r) { return r.id === id; });
    }).filter(Boolean);
    if (!activas.length) { slot.innerHTML = ''; return; }
    var hash = (window.location.hash || '').replace(/^#\/?/, '');
    var prevOpen = [];
    slot.querySelectorAll('details.nav-camino').forEach(function (d, i) { prevOpen[i] = d.open; });
    slot.innerHTML = activas.map(function (r, ri) {
      var done = (STORE.data.rutas && STORE.data.rutas[r.id]) || [];
      var hechos = r.pasos.filter(function (p) {
        return done.indexOf(p.k) >= 0 || (p.tipo !== 'Herramienta' && p.ref && STORE.isModuloDone(p.ref));
      }).length;
      var pct = r.pasos.length ? Math.round((hechos / r.pasos.length) * 100) : 0;
      var activoEn = r.pasos.some(function (p) {
        var link = p.tipo === 'Herramienta' ? '#/' + p.ref : '#/modulo/' + p.ref;
        return ('#/' + hash) === link || ('#' + hash) === link;
      });
      var enRuta = ('#/ruta/' + r.id) === ('#/' + hash) || ('#/ruta/' + r.id) === ('#' + hash);
      var abierto = prevOpen.hasOwnProperty(ri) ? prevOpen[ri] : (activoEn || enRuta);
      return '<details class="nav-grupo nav-camino"' + (abierto ? ' open' : '') + '><summary class="nav-sep"><a class="nav-camino-link" href="#/ruta/' + r.id + '" title="Ver el resumen del camino">' + r.emoji + ' Camino: ' + UTIL.esc(r.titulo) + '</a>' +
        ' <span class="chip nav-camino-pct">' + pct + ' %</span></summary><ul>' +
        r.pasos.map(function (p) {
          var link = p.tipo === 'Herramienta' ? '#/' + p.ref : '#/modulo/' + p.ref;
          var on = done.indexOf(p.k) >= 0 || (p.tipo !== 'Herramienta' && p.ref && STORE.isModuloDone(p.ref));
          var activo = ('#/' + hash) === link || ('#' + hash) === link;
          return '<li><a href="' + link + '"' + (activo ? ' class="active"' : '') + '>' + (on ? '<span class="nav-paso-tick">\u2713</span> ' : '<span class="nav-paso-dot">\u00b7</span> ') + UTIL.esc(p.titulo) + '</a></li>';
        }).join('') + '</ul></details>';
    }).join('');
  };

  /* Consejos de Nanard como notificación ocasional (máximo uno cada 4 min). */
  var ultimoToastNanard = 0;
  A.toastNanardOcasional = function () {
    if (!window.NANARD || (STORE.data.ajustes.nanard || 'on') === 'off') return;
    var ahora = Date.now();
    if (ahora - ultimoToastNanard < 4 * 60 * 1000) return;
    if (Math.random() > 0.4) return;
    var tips = NANARD.sugerencias();
    if (!tips.length) return;
    ultimoToastNanard = ahora;
    UTIL.toast('\uD83E\uDDBE Nanard: ' + tips[Math.floor(Math.random() * tips.length)]);
  };

  function closeSidebar() {
    document.getElementById('sidebar').classList.remove('open');
    document.getElementById('backdrop').hidden = true;
    document.getElementById('btn-menu').setAttribute('aria-expanded', 'false');
  }

  function initSidebar() {
    document.getElementById('btn-menu').addEventListener('click', function () {
      var sb = document.getElementById('sidebar');
      var open = !sb.classList.contains('open');
      sb.classList.toggle('open', open);
      document.getElementById('backdrop').hidden = !open;
      this.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    document.getElementById('backdrop').addEventListener('click', closeSidebar);
  }

  function refreshProgress() {
    var st = STORE.stats();
    var total = window.DATA.modulos.length + window.DATA.sesiones.length;
    var pct = Math.round(((st.modulosLeidos + st.sesionesHechas) / total) * 100);
    document.getElementById('nav-progress-fill').style.width = pct + '%';
    document.getElementById('nav-progress-num').textContent = pct + ' %';
    var track = document.querySelector('.sidebar-progress .progress-track');
    if (track) track.setAttribute('aria-valuenow', pct);
  }
  A.refreshProgress = refreshProgress;
  A.refreshTopbarUser = function () {
    var el = document.getElementById('topbar-user');
    if (!el) return;
    var nom = STORE.data.perfil.nombre;
    if (nom) { el.innerHTML = '🎤 ' + UTIL.esc(nom); el.hidden = false; }
    else { el.hidden = true; }
  };

  /* ================= Inicio ================= */
  var PLANES_TIEMPO = {
    5: { plan: [
      ['Elige una idea del <a href="#/ideas">banco de ideas</a> (o captura una nueva: tema + observación + opinión).'],
      ['Escribe UN remate para esa idea. Uno solo, pero concreto.'],
      ['Si te fluye, añade un tag (segundo remate).']
    ], aviso: '5 minutos no dan para estudiar un módulo: dan para capturar material. Escribir una línea honesta vale más que leer tres lecciones.' },
    10: { plan: [
      ['Un <a href="#/creatividad">ejercicio de creatividad</a> (o pulsa Sorpréndeme) con el temporizador de 5 min.'],
      ['Guarda lo mejor del ejercicio como idea o chiste en el cuaderno.'],
      ['Lee en voz alta lo que escribiste, dos veces.']
    ], aviso: '10 minutos alcanzan para un ejercicio completo, no para lección + ejercicio de módulo: elige uno de los dos.' },
    20: { plan: [
      ['Abre tu módulo del <a href="#/curso">curso</a> y estudia UNA lección (despliégala y márcala como estudiada).'],
      ['Haz UNO de sus ejercicios asociados (el enlace está justo bajo la lección).'],
      ['Guarda el resultado en el cuaderno con etiquetas.']
    ], aviso: '20 minutos: una lección y un ejercicio, no más. Los módulos se validan con constancia, no con maratones.' },
    30: { plan: [
      ['Escribe o reescribe un bit durante 15 min (uno de la <a href="#/bits">biblioteca</a> o uno nuevo).'],
      ['Léelo en voz alta con el temporizador: 10 min.'],
      ['5 min de notas: qué frase aterrizó, cuál sobra.']
    ], aviso: '30 minutos es el bloque mínimo para un bit de verdad. Si llevas días sin escribir, empieza aquí y no por leer teoría.' },
    60: { plan: [
      ['Haz una <a href="#/curso">sesión guiada</a> completa (o dos lecciones + ejercicios de tu módulo).'],
      ['Analiza lo que salió con el <a href="#/analisis">analizador de textos</a> (15 min).'],
      ['Cierra exportando una copia y marca tu día en la <a href="#/evolucion">cadena de práctica</a>.']
    ], aviso: 'Una hora es una sesión completa de taller: entra con agua y sal con material guardado. Nanard revisa tu cuaderno al final.' }
  };
  A.PLANES_TIEMPO = PLANES_TIEMPO;

  /* Barras de progreso del nivel: formacion completa y carrera (XP). */
  function barraNivelHTML(car, nivG) {
    var out = '';
    if (nivG && nivG.nombre) {
      out += '<div class="nivel-bar nivel-bar-form" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' + nivG.pct + '"><div class="nivel-bar-fill" style="width:' + nivG.pct + '%"></div></div>' +
        '<p class="muted nivel-bar-leyenda">Nivel de formación: <strong>' + UTIL.esc(nivG.nombre) + '</strong> · ' + nivG.pct + ' % del programa completado.</p>';
    }
    if (car && car.siguiente) {
      out += '<div class="nivel-bar" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' + car.pct + '"><div class="nivel-bar-fill" style="width:' + car.pct + '%"></div></div>' +
        '<p class="muted nivel-bar-leyenda">' + car.emoji + ' <strong>' + UTIL.esc(car.nombre) + '</strong>: ' + car.pct + ' % del camino hacia ' + UTIL.esc(car.siguiente.nombre) + ' (' + car.siguiente.min + ' XP · te faltan ' + (car.siguiente.min - car.xp) + ').</p>';
    }
    return out;
  }

  A.renderInicio = function (viewEl, actionsEl) {
    var st = STORE.stats();
    var totalEj = RENDER.allExercises().length;
    var sinResponder = window.DATA.creatividad.filter(function (ex) { return !(STORE.getEx(ex.id).respuestas || []).length; });
    var recomendado = sinResponder.length ? sinResponder[Math.floor(Math.random() * sinResponder.length)] : window.DATA.creatividad[Math.floor(Math.random() * window.DATA.creatividad.length)];
    var pct = Math.round(((st.modulosLeidos + st.sesionesHechas) / (window.DATA.modulos.length + window.DATA.sesiones.length)) * 100);
    var car = window.CARRERA ? window.CARRERA.nivelDe(st.xp || 0) : null;
    var nivG = window.CARRERA ? window.CARRERA.nivelGlobal(st) : { pct: pct, nombre: '' };
    var aj = STORE.data.ajustes;
    var cant = aj.objetivoCant || 10;
    var hecho = aj.objetivoTipo === 'ejercicios' ? (st.hoy.ej || 0) : (st.hoy.min || 0);
    var pctObj = Math.min(100, Math.round((hecho / cant) * 100));
    var ultimo = STORE.data.ultimo;

    viewEl.innerHTML =
      '<header class="page-head"><p class="page-kicker">Bienvenida' +
      (nivG.nombre ? ' \u00b7 Nivel de formación: <strong>' + nivG.nombre + '</strong>' : '') + '</p>' +
      '<h2>Tu laboratorio de escritura de stand-up</h2>' +
      (car ? '<p class="page-sub carrera-linea"><span class="carrera-emoji">' + car.emoji + '</span> <strong>' + car.nombre + '</strong> \u00b7 ' + car.xp + ' XP \u00b7 nivel ' + (car.i + 1) + ' de ' + window.CARRERA.NIVELES.length + ' de la carrera. Todo funciona en local, sin servidores: lo que escribas se queda en este navegador.</p>'
           : '<p class="page-sub">Todo funciona en local, sin servidores: lo que escribas se queda en este navegador y sobrevive al reinicio.</p>') +
      barraNivelHTML(car, nivG) + '</header>' +

      /* 1) Presentación de la aplicación y sus funcionalidades */
      (window.NANARD ? '<section class="section home-presentacion">' +
      '<details class="nav-guia-det"><summary>📁 Presentación y sumario del taller</summary>' +
      '<p>Nanard, tu compañero de taller (el del béret caqui), te presentó el taller a tu llegada con su visita guiada; puedes repetirla cuando quieras desde <a href="#/ajustes">Ajustes</a>.</p>' +
      '<div class="nb-actions"><a class="btn btn-ghost" href="#/curso">Hojea los cursos por mi cuenta</a></div>' +
      '<p class="muted">El taller tiene cuatro partes: <strong>Aprender</strong> (caminos y curso de 22 módulos con lecciones y ejercicios), <strong>Cuaderno</strong> (personas, ideas → chistes → bits → textos, con etiquetas reutilizables), <strong>Herramientas</strong> (analizador, Joke Web, Comedy Buddy y sala de <strong>Ensayo</strong> con teleprompter) y <strong>Seguimiento</strong> (evolución, estadísticas, carrera). Tus datos se guardan cifrados en este navegador; tu perfil y tu contraseña local se crean al llegar por primera vez o en Ajustes.</p>' +

      /* Sumario del taller dentro de la presentacion (sin duplicar seccion) */
      '<dl class="nav-guia-lista">' +
      '<dt><a href="#/rutas">Caminos (primera parada)</a></dt><dd>Recorridos con hitos: desde cero, primer mic, hilos de Pugliese, rescate. Sigue uno o varios a la vez; al seguir uno, su nombre aparece en el menú con sus pasos y Nanard te avisa.</dd>' +
      '<dt><a href="#/curso">Cursos: módulos + sesiones</a></dt><dd>Cada módulo = <strong>lecciones teóricas</strong> (desplegables, con sus ejercicios para hacer ahí mismo) + <strong>ejercicios prácticos</strong>. Arriba hay un <strong>buscador de temas</strong> para consultar cualquier sujeto; las sesiones guiadas viven aquí también.</dd>' +
      '<dt><a href="#/creatividad">Creatividad diaria</a></dt><dd>Ejercicios cortos en cards con buscador y filtros (pendientes, hechos, favoritos) para calentar o escribir sin plan.</dd>' +
      '<dt><a href="#/ideas">Cuaderno: ideas → chistes → bits → textos</a></dt><dd>La jerarquía de tu material. Cada nivel se alimenta del anterior y las etiquetas son reutilizables en todo el cuaderno.</dd>' +
      '<dt><a href="#/analisis">Herramientas</a></dt><dd>Analizador de textos, Joke Web (telaraña de Sally Holloway), Comedy Buddy, Buscar (Ctrl/Cmd + K) y exportación PDF de cada página.</dd>' +
      '<dt><a href="#/ensayo">Ensayo</a></dt><dd>Teleprompter con velocidad regulable y grabación directa, memorización por ocultación progresiva de palabras y tomas grabadas comparables (A/B).</dd>' +
      '<dt><a href="#/evolucion">Seguimiento</a></dt><dd>Mi evolución, estadísticas, XP con niveles y logros, bibliografía.</dd>' +
      '</dl>' +
      '<p class="muted">Regla de Nanard: para aprender, caminos o cursos; para escribir, un plan de tiempo aquí abajo o un ejercicio libre; para consultar, el buscador de temas de Cursos (o Ctrl/Cmd + K, frases completas).</p>' +
      '</details></section>' : '') +

      /* 3) Propuesta para empezar a escribir, según el tiempo disponible */
      '<section class="section escribir-hoy"><h3>\uD83C\uDFA4 ¿Cuánto tiempo tienes ahora mismo?</h3><div class="section-body">' +
      '<div class="tiempos-row no-print">' +
      [5, 10, 20, 30, 60].map(function (mm) {
        return '<button type="button" class="btn btn-ghost btn-tiempo" data-tiempo="' + mm + '">' + mm + ' min</button>';
      }).join('') +
      '</div>' +
      '<div id="plan-tiempo" class="plan-tiempo"><p class="muted">Elige tu tiempo y Nanard te propone un plan concreto (y te avisa si es poco para lo que quieres hacer).</p></div>' +
      '<div class="objetivo-row no-print">' +
      '<div class="objetivo-config">' +
      '<label>Objetivo diario <select id="obj-tipo"><option value="min"' + (aj.objetivoTipo === 'min' ? ' selected' : '') + '>minutos de escritura</option><option value="ejercicios"' + (aj.objetivoTipo === 'ejercicios' ? ' selected' : '') + '>ejercicios</option></select></label>' +
      '<label>cantidad <input id="obj-cant" type="number" min="1" max="500" value="' + cant + '"></label>' +
      '</div>' +
      '<span class="chip" id="obj-estado">' + (aj.objetivoTipo === 'ejercicios' ? hecho + ' de ' + cant + ' ejercicio(s) con respuesta hoy' : hecho + ' de ' + cant + ' min con temporizador hoy') + '</span>' +
      '</div>' +
      '<div class="progress-track"><div class="progress-fill" style="width:' + pctObj + '%"></div></div>' +
      '<div class="nb-actions no-print" style="margin-top:10px">' +
      '<button type="button" class="btn" data-sorprendeme>\uD83C\uDFA4 Sorpréndeme: ejercicio aleatorio + 5 min de reloj</button>' +
      '<span class="muted">La constancia vale más que la inspiración: marca tus días en la <a href="#/evolucion">cadena de práctica</a>.</span>' +
      '</div>' +
      '</div></section>' +

      /* 3) Tarjetas de continuación */
      '<div class="home-cards">' +
      (function () {
        var activa = (STORE.rutasActivas ? STORE.rutasActivas() : []).map(function (id2) {
          return (window.RUTAS || []).find(function (r) { return r.id === id2; });
        }).filter(Boolean)[0];
        if (activa) {
          var done = (STORE.data.rutas && STORE.data.rutas[activa.id]) || [];
          var np = activa.pasos.filter(function (p) { return done.indexOf(p.k) < 0; })[0];
          if (np) return '<article class="home-card"><h3>' + activa.emoji + ' Tu camino: ' + UTIL.esc(activa.titulo) + '</h3>' +
            '<p>Siguiente paso: <strong>' + UTIL.esc(np.titulo) + '</strong></p>' +
            '<a class="btn" href="' + (np.tipo === 'Herramienta' ? '#/' + np.ref : '#/modulo/' + np.ref) + '">Ir al paso</a></article>';
        }
        if (ultimo) return '<article class="home-card"><h3>Continúa donde lo dejaste</h3>' +
          '<p><strong>' + UTIL.esc(ultimo.titulo || '') + '</strong><br><span class="muted">' + UTIL.fmtDate(ultimo.fecha) + '</span></p>' +
          '<a class="btn" href="' + UTIL.esc(ultimo.ref || '#/inicio') + '">Abrir</a></article>';
        return '';
      })() +
      '<article class="home-card"><h3>Ejercicio recomendado</h3>' +
      '<p><strong>' + UTIL.esc(recomendado.titulo) + '</strong><br>' + UTIL.esc(recomendado.cat) + ' \u00b7 ' + UTIL.esc(recomendado.nivel) + ' \u00b7 ' + UTIL.esc(recomendado.duracion) + '</p>' +
      '<a class="btn btn-ghost" href="#/creatividad">Ir a creatividad</a></article>' +
      '<article class="home-card"><h3>Acceso rápido al cuaderno</h3>' +
      '<p>' + st.ideas + ' ideas \u00b7 ' + st.chistes + ' chistes \u00b7 ' + st.bits + ' bits<br>' + st.textos + ' textos \u00b7 ' + st.sets + ' sets</p>' +
      '<a class="btn btn-ghost" href="#/ideas">Abrir el cuaderno</a></article>' +
      '</div>' +


      /* 4) Sugerencias de Nanard sobre el material */
      (function () {
        var sugs = window.NANARD ? window.NANARD.sugerencias() : [];
        if (!sugs.length) return '';
        return '<section class="section nanard-sugerencias"><h3>\uD83E\uDDBE Sugerencias de Nanard: tu material, ahora mismo</h3><div class="section-body"><ul>' +
          sugs.map(function (s2) { return '<li>' + UTIL.esc(s2) + '</li>'; }).join('') + '</ul></div></section>';
      })() +
      '<section class="section home-progress-mini"><div class="progress-label"><span>Progreso general del programa</span><span>' + pct + ' %</span></div>' +
      '<div class="progress-track"><div class="progress-fill" style="width:' + pct + '%"></div></div>' +
      '<p class="muted">' + st.numRespuestas + ' respuestas guardadas \u00b7 ' + st.ejercicios + ' de ' + totalEj + ' ejercicios trabajados \u00b7 ' + st.sesionesHechas + '/' + window.DATA.sesiones.length + ' sesiones</p></section>';


    viewEl.querySelectorAll('[data-tiempo]').forEach(function (b) {
      b.addEventListener('click', function () {
        var mm = parseInt(this.getAttribute('data-tiempo'), 10);
        var plan = PLANES_TIEMPO[mm];
        viewEl.querySelectorAll('.btn-tiempo').forEach(function (x) { x.classList.remove('on'); });
        this.classList.add('on');
        viewEl.querySelector('#plan-tiempo').innerHTML =
          '<h4>Plan de ' + mm + ' minutos</h4><ol>' + plan.plan.map(function (paso) { return '<li>' + paso[0] + '</li>'; }).join('') + '</ol>' +
          '<p class="plan-aviso">' + plan.aviso + '</p>';
        UTIL.toast('\uD83E\uDDBE Nanard: ' + (mm <= 10 ? 'poco tiempo, captura material: idea o remate. Nada de leer teoría.' : mm <= 20 ? 'una lección y un ejercicio. Menos es más si escribes de verdad.' : 'buen bloque: empieza por escribir, termina guardando todo.'));
      });
    });

    viewEl.querySelector('#obj-tipo').value = aj.objetivoTipo;
    viewEl.querySelector('#obj-cant').value = cant;
    viewEl.querySelector('#obj-tipo').addEventListener('change', function () {
      STORE.data.ajustes.objetivoTipo = this.value === 'ejercicios' ? 'ejercicios' : 'min';
      STORE.scheduleSave();
      A.renderInicio(viewEl, actionsEl);
    });
    viewEl.querySelector('#obj-cant').addEventListener('change', function () {
      var v = parseInt(this.value, 10);
      if (v > 0 && v <= 500) { STORE.data.ajustes.objetivoCant = v; STORE.scheduleSave(); }
      A.renderInicio(viewEl, actionsEl);
    });
    var btnS = viewEl.querySelector('[data-sorprendeme]');
    if (btnS) btnS.addEventListener('click', function () {
      window.__sorprendeme = true;
      if (window.location.hash === '#/creatividad') CREATIVITY.render(viewEl, actionsEl);
      else window.location.hash = '#/creatividad';
    });

    EXPORTER.mount(actionsEl, { type: 'progreso', titulo: 'Resumen de progreso' });
  };
  /* ================= Ajustes y exportación ================= */
  A.renderAjustes = function (viewEl, actionsEl) {
    var ult = STORE.data.ajustes.ultimoExportNrd;
    var fechaCopia = ult
      ? new Date(ult).toLocaleDateString('es-ES', { day: 'numeric', month: 'long', year: 'numeric' }) + ', ' + new Date(ult).toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit' })
      : '';
    var rawDatos = '';
    try { rawDatos = localStorage.getItem('sw:data') || ''; } catch (e) {}
    var kbDatos = Math.max(1, Math.round(rawDatos.length / 1024)) + ' KB';
    var nPiezas = (STORE.data.ideas || []).length + (STORE.data.chistes || []).length + (STORE.data.bits || []).length + (STORE.data.textos || []).length;
    viewEl.innerHTML =
      '<header class="page-head"><p class="page-kicker">Datos</p><h2>Ajustes y exportación</h2>' +
      '<p class="page-sub">Tus datos viven solo en este navegador (clave "sw:data" de localStorage). Exporta copias .nrd con regularidad: si borras el historial del navegador, borras el taller.</p></header>' +
      '<section class="section"><h3>Mi perfil</h3><div class="section-body">' +
      '<p class="perfil-actual">' + (STORE.data.perfil.nombre ? 'Perfil actual: <strong>' + UTIL.esc(STORE.data.perfil.nombre) + '</strong>' + (STORE.data.perfil.passHash ? ' · <span class="chip">candado activo</span>' : ' · <span class="chip">sin candado</span>') : 'Aún no hay perfil: escribe tu nombre y guarda.') + '</p>' +
      '<div class="form-grid">' +
      '<label>Nombre de comediante<input id="perfil-nombre" type="text" maxlength="60" value="' + UTIL.esc(STORE.data.perfil.nombre || '') + '" placeholder="Tu nombre o nombre artístico"></label>' +
      '<label>Consejero Nanard<select id="nanard-select">' +
      '<option value="on"' + ((STORE.data.ajustes.nanard || 'on') !== 'off' ? ' selected' : '') + '>Activo (consejos por página)</option>' +
      '<option value="off"' + ((STORE.data.ajustes.nanard || 'on') === 'off' ? ' selected' : '') + '>Silenciado</option>' +
      '</select></label>' +
      '</div>' +
      '<div class="nb-actions"><button type="button" class="btn" data-perfil-save>Guardar perfil</button></div>' +
      '<p class="muted">El perfil viaja dentro de tus copias: al exportarlo como archivo .nrd puedes abrir el taller en otro navegador con tu nombre, tus textos y tu progreso.</p>' +
      '</div></section>' +
      '<section class="section"><h3>Contraseña y candado</h3><div class="section-body">' +
      '<p class="perfil-actual" id="pass-estado">' + (STORE.data.perfil.passHash
        ? '🔒 Candado activo: tus datos se guardan cifrados (AES-256-GCM) y te piden la contraseña al abrir el taller.'
        : '🔓 Sin candado: tus datos se guardan en claro en este navegador. Pon una contraseña para cifrarlos.') + '</p>' +
      '<div class="form-grid">' +
      (STORE.data.perfil.passHash
        ? '<label>Contraseña actual<span class="pass-wrap"><input id="perfil-pass-actual" type="password" autocomplete="current-password" placeholder="Tu contraseña de ahora (obligatoria para cambiar o quitar)"><button type="button" class="btn btn-sm btn-ghost" data-pass-ver3>Ver</button></span></label>'
        : '') +
      '<label>' + (STORE.data.perfil.passHash ? 'Nueva contraseña' : 'Contraseña nueva') + '<span class="pass-wrap"><input id="perfil-pass" type="password" placeholder="' + (STORE.data.perfil.passHash ? 'Nueva contraseña (vacía = se mantiene la actual)' : 'Sin candado: escribe una para activarlo') + '"><button type="button" class="btn btn-sm btn-ghost" data-pass-ver>Ver</button></span></label>' +
      '<label>Repite la contraseña<span class="pass-wrap"><input id="perfil-pass2" type="password" placeholder="Igual que arriba, o déjalo vacío"><button type="button" class="btn btn-sm btn-ghost" data-pass-ver2>Ver</button></span></label>' +
      '</div>' +
      '<p class="muted" id="pass-aviso" aria-live="polite"></p>' +
      '<div class="nb-actions"><button type="button" class="btn" data-pass-save disabled>' + (STORE.data.perfil.passHash ? 'Cambiar contraseña' : 'Activar el candado') + '</button></div>' +
      '<p class="muted">La contraseña local es solo de este navegador: se guarda como hash y, además de pedir el taller al abrirlo, cifra tus datos guardados — sin ella no se pueden leer. Con candado activo: para cambiarla escribe la actual y la nueva; para quitarla, escribe solo la actual y deja la nueva vacía; sin candado, escribe una para activarlo.</p>' +
      '</div></section>' +
      '<section class="section"><h3>Privacidad</h3><div class="section-body">' +
      '<label class="check-label"><input type="checkbox" id="aj-velo"' + (STORE.data.ajustes.veloPrivacidad !== false ? ' checked' : '') + '> Velo de privacidad: la app se tapa con un velo opaco cuando la ventana pierde el foco o cambias de pestaña</label>' +
      '<p class="muted">El contenido del curso (lecciones, ejercicios, glosario) está protegido contra copia: no se puede seleccionar, copiar ni abrir con clic derecho. Tu material del cuaderno y del editor no está afectado, y pegar siempre funciona. Sobre las capturas de pantalla: ninguna web puede impedir una captura del sistema; el velo opaco es la protección máxima posible desde el navegador (toda captura hecha con la app en segundo plano sale negra).</p>' +
      '</div></section>' +
      '<section class="section"><h3>Perfil portátil (.nrd)</h3><div class="section-body">' +
      '<p>Un archivo <code>.nrd</code> lleva TODO el taller dentro y puede ir protegido con una frase contraseña (cifrado real AES-256-GCM con clave derivada PBKDF2, ideal para compartirlo o guardarlo en la nube sin dejarlo en claro). Para abrirlo, impórtalo en cualquier navegador con esta misma app.</p>' +
      '<div class="nb-actions">' +
      '<button type="button" class="btn" data-export-nrd>⬇ Exportar perfil .nrd</button>' +
      '<label class="btn btn-ghost" style="cursor:pointer">⬆ Abrir perfil .nrd' +
      '<input type="file" id="import-nrd" accept=".nrd,.json,application/json" hidden></label>' +
      '</div>' +
      '<div class="form-grid" style="margin-top:8px">' +
      '<label>Modo de importación<select id="import-mode">' +
      '<option value="merge">Fusionar (añade lo nuevo, evita duplicados)</option>' +
      '<option value="replace">Reemplazar (borra lo actual)</option>' +
      '</select></label>' +
      '</div>' +
      '<p class="muted" id="import-info"></p>' +
      '<p class="muted">Si pusiste frase contraseña al exportar, te la pedirá al abrir. Sin frase, el archivo se abre sin pedir nada.</p>' +
      '<p class="muted" id="nrd-ultima">Última copia .nrd: ' + (fechaCopia ? fechaCopia + '.' : 'todavía ninguna — exporta una hoy: tu cuaderno vive solo en este navegador.') + '</p>' +
      '</div></section>' +
      '<section class="section"><h3>Apariencia</h3><div class="section-body">' +
      '<div class="form-grid">' +
      '<label>Tema<select id="tema-select">' +
      '<option value="claro"' + (STORE.data.ajustes.tema !== 'oscuro' ? ' selected' : '') + '>Claro (luz de día)</option>' +
      '<option value="oscuro"' + (STORE.data.ajustes.tema === 'oscuro' ? ' selected' : '') + '>Modo escenario (oscuro)</option>' +
      '</select></label>' +
      '</div>' +
      '<p class="muted">También puedes alternar con el botón 🎭 de la barra superior.</p>' +
      '</div></section>' +
      '<section class="section"><h3>Presentación del taller</h3><div class="section-body">' +
      '<p class="muted">La visita guiada de Nanard en 8 pasos (Bienvenida, Aprender, Cuaderno, Comedy Buddy, Herramientas, Ensayo, Seguimiento, Tus datos). Se vio sola a tu llegada; desde aquí puedes repetirla cuando quieras.</p>' +
      '<div class="nb-actions"><button type="button" class="btn btn-ghost" data-tour-ver>\uD83E\uDDFE Ver la presentación del taller</button></div>' +
      '</div></section>' +
      '<section class="section"><h3>Exportación PDF</h3><div class="section-body"><div class="nb-actions">' +
      '<button type="button" class="btn btn-ghost" data-pdf-cuaderno>PDF: cuaderno completo</button>' +
      '<button type="button" class="btn btn-ghost" data-pdf-sets>PDF: mis sets</button>' +
      '<button type="button" class="btn btn-ghost" data-pdf-creatividad>PDF: enunciados de creatividad</button>' +
      '</div>' +
      '<p class="muted">Cada módulo, sesión, ejercicio, texto y tu ficha de personaje tienen su propio botón "Exportar / Guardar como PDF" en la barra superior de su página.</p>' +
      '</div></section>' +
      '<section class="section"><h3>Cómo funciona el guardado</h3><div class="section-body">' +
      '<ul>' +
      '<li>Espacio usado: ' + kbDatos + ' en este navegador, con ' + nPiezas + ' piezas en el cuaderno (ideas, chistes, bits y textos).</li>' +
      '<li>Guardado automático con retardo de ~0,6 s después de cada cambio; el indicador de la barra superior muestra "Guardando…"/"Guardado".</li>' +
      '<li>Los borradores de ejercicios también se guardan: si cierras la página a mitad, el borrador reaparece.</li>' +
      '<li>Los datos sobreviven a recargar la página, cerrar el navegador y reiniciar el equipo (mientras no borres los datos del sitio).</li>' +
      '<li><strong>Limitación honesta:</strong> si abres la app por file://, algunos navegadores (Chrome/Edge) aíslan localStorage por archivo y pueden borrarlo al vaciar datos de navegación. Para máxima seguridad, sirve la carpeta con <code>python3 -m http.server</code> (ver README) y exporta copias .nrd con frecuencia.</li>' +
      '</ul></div></section>' +
      '<section class="section zona-peligro"><h3>Zona delicada</h3><div class="section-body">' +
      '<button type="button" class="btn btn-danger" data-reset>Borrar todos mis datos</button>' +
      '<p class="muted">Pide doble confirmación. Exporta antes si no estás seguro.</p>' +
      '</div></section>';

    viewEl.querySelectorAll('[data-pass-ver], [data-pass-ver2], [data-pass-ver3]').forEach(function (b) {
      b.addEventListener('click', function () {
        var inp = b.parentNode.querySelector('input');
        if (!inp) return;
        inp.type = inp.type === 'password' ? 'text' : 'password';
        b.textContent = inp.type === 'password' ? 'Ver' : 'Ocultar';
      });
    });
    viewEl.querySelector('[data-perfil-save]').addEventListener('click', function () {
      var nom = viewEl.querySelector('#perfil-nombre').value.trim();
      STORE.guardarPerfil(nom);
      A.refreshTopbarUser();
      UTIL.toast(nom ? 'Perfil guardado: hola, ' + nom + '.' : 'Perfil guardado.');
    });

    var inpNueva = viewEl.querySelector('#perfil-pass');
    var inpRepite = viewEl.querySelector('#perfil-pass2');
    var btnPass = viewEl.querySelector('[data-pass-save]');
    var aviso = viewEl.querySelector('#pass-aviso');
    function passLabels() {
      var hayCandado = !!STORE.data.perfil.passHash;
      var nueva = inpNueva.value;
      btnPass.textContent = hayCandado
        ? (nueva ? 'Cambiar contraseña' : 'Quitar el candado')
        : 'Activar el candado';
      btnPass.disabled = !hayCandado && !nueva;
      if (nueva && inpRepite.value && nueva !== inpRepite.value) aviso.textContent = '✗ No coinciden: repite la misma contraseña.';
      else if (nueva && inpRepite.value) aviso.textContent = '✓ Coinciden.';
      else aviso.textContent = '';
    }
    [inpNueva, inpRepite].forEach(function (inp) { inp.addEventListener('input', passLabels); });
    passLabels();

    viewEl.querySelector('[data-pass-save]').addEventListener('click', function () {
      var pass = inpNueva.value;
      var pass2 = inpRepite.value;
      var hayCandado = !!STORE.data.perfil.passHash;
      var actual = hayCandado ? ((viewEl.querySelector('#perfil-pass-actual') || {}).value || '') : '';
      if (pass && pass !== pass2) { UTIL.toast('Las contraseñas no coinciden: escríbelas iguales (o deja las dos vacías).', 'err'); return; }
      if (!pass && pass2) { UTIL.toast('Escribe la nueva contraseña o deja ambos campos vacíos.', 'err'); return; }
      if (hayCandado && !pass && !window.confirm('Vas a quitar el candado: los datos volverán a guardarse en claro en este navegador. ¿Continuar?')) return;
      btnPass.disabled = true;
      btnPass.textContent = 'Verificando…';
      var check = (hayCandado && (pass || pass2 || actual)) ? STORE.contrasenaOk(actual) : Promise.resolve(true);
      check.then(function (okActual) {
        if (!okActual) { btnPass.disabled = false; passLabels(); UTIL.toast('La contraseña actual no coincide: el candado no se toca.', 'err'); return; }
        STORE.setContrasena(pass || null).then(function () {
          A.refreshTopbarUser();
          var msgCandado = pass
            ? (hayCandado ? ' Contraseña actualizada; los datos siguen cifrados.' : ' Candado activado: los datos se guardan cifrados en este navegador.')
            : ' Candado quitado: los datos vuelven a guardarse en claro.';
          UTIL.toast((pass ? 'Contraseña guardada.' : 'Candado quitado.') + msgCandado);
          A.renderAjustes(viewEl, null);
        });
      });
    });
    viewEl.querySelector('#aj-velo').addEventListener('change', function (e) {
      STORE.data.ajustes.veloPrivacidad = !!e.target.checked;
      STORE.scheduleSave();
      UTIL.toast(e.target.checked ? 'Velo de privacidad activado.' : 'Velo de privacidad desactivado.');
    });
    viewEl.querySelector('#nanard-select').addEventListener('change', function (e) {
      STORE.data.ajustes.nanard = e.target.value;
      STORE.scheduleSave();
      var nr = document.getElementById('nanard-root');
      if (e.target.value === 'off') { if (nr) nr.remove(); }
      else if (window.NANARD) { window.NANARD.init(); }
      UTIL.toast(e.target.value === 'off' ? 'Nanard silenciado.' : 'Nanard vuelve al escenario.');
    });
    viewEl.querySelector('[data-export-nrd]').addEventListener('click', function () {
      var frase = window.prompt('Frase contraseña para el archivo .nrd (vacía = sin cifrar; compártela solo con quien quieras que lo abra):', '');
      if (frase === null) return;
      STORE.exportNRD(frase).then(function (json) {
      var blob = new Blob([json], { type: 'application/json' });
      var url = URL.createObjectURL(blob);
      var a = document.createElement('a');
      a.href = url;
      var fecha = new Date().toISOString().slice(0, 10);
      a.download = 'taller-de-nanard-' + fecha + '.nrd';
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(function () { URL.revokeObjectURL(url); }, 2000);
      UTIL.toast(frase ? 'Perfil .nrd cifrado (AES) descargado. No pierdas la frase.' : 'Perfil .nrd descargado.');
      STORE.data.ajustes.ultimoExportNrd = UTIL.nowISO();
      STORE.scheduleSave();
      });
    });

    var nrdInput = viewEl.querySelector('#import-nrd');
    nrdInput.addEventListener('change', function () {
      var file = nrdInput.files[0];
      if (!file) return;
      var reader = new FileReader();
      reader.onload = function () {
        var texto = String(reader.result);
        var info = viewEl.querySelector('#import-info');
        var r = { ok: false, error: '' };
        var esNRD = false;
        try { esNRD = JSON.parse(texto) && JSON.parse(texto).formato === 'nanard-perfil'; } catch (e) { esNRD = false; }
        if (esNRD) {
          var env = JSON.parse(texto);
          var frase = '';
          if (env.cifrado) {
            frase = window.prompt('Este perfil está cifrado. Frase contraseña:', '');
            if (frase === null) { info.textContent = 'Apertura cancelada.'; return; }
          }
          STORE.importNRD(texto, frase).then(function (r) {
            if (!r.ok) { info.textContent = r.error; UTIL.toast(r.error, 'err'); return; }
            var modo = viewEl.querySelector('#import-mode').value;
            aplicarImport(r.json, modo, info);
          });
        } else {
          var modo2 = viewEl.querySelector('#import-mode').value;
          aplicarImport(texto, modo2, info);
        }
      };
      reader.readAsText(file);
      nrdInput.value = '';
    });

    function aplicarImport(jsonTexto, modo, info) {
      var v = STORE.validateJSON(jsonTexto);
      if (!v.ok) {
        info.textContent = '❌ ' + v.error;
        UTIL.toast(v.error, 'err');
        return;
      }
      var r = v.resumen;
      var msg = 'Copia válida: ' + r.ideas + ' ideas, ' + r.chistes + ' chistes, ' + r.bits + ' bits, ' + r.textos + ' textos, ' + r.ejercicios + ' ejercicios con datos. ';
      if (modo === 'replace' && !window.confirm(msg + 'Se REEMPLAZARÁ todo tu contenido actual. ¿Continuar?')) return;
      if (modo === 'merge' && !window.confirm(msg + 'Se fusionará con tu contenido actual evitando duplicados. ¿Continuar?')) return;
      var res = STORE.importJSON(jsonTexto, modo);
      if (res.ok) {
        UTIL.toast('Importación completada.');
        info.textContent = '✅ Importación completada (' + (modo === 'replace' ? 'reemplazo' : 'fusión') + ').';
        refreshProgress();
      } else {
        UTIL.toast(res.error, 'err');
        info.textContent = '❌ ' + res.error;
      }
    }

    viewEl.querySelector('#tema-select').addEventListener('change', function () {
      STORE.data.ajustes.tema = this.value === 'oscuro' ? 'oscuro' : 'claro';
      STORE.scheduleSave();
      applyTema();
    });

    viewEl.querySelector('[data-tour-ver]').addEventListener('click', function () { showTourNanard(); });
    viewEl.querySelector('[data-pdf-cuaderno]').addEventListener('click', function () { EXPORTER.export({ type: 'cuaderno' }); });
    viewEl.querySelector('[data-pdf-sets]').addEventListener('click', function () { EXPORTER.export({ type: 'sets' }); });
    viewEl.querySelector('[data-pdf-creatividad]').addEventListener('click', function () { EXPORTER.export({ type: 'creatividad' }); });

    viewEl.querySelector('[data-reset]').addEventListener('click', function () {
      if (!window.confirm('Vas a borrar TODOS tus datos (respuestas, ideas, textos, versiones…). ¿Seguro?')) return;
      if (!window.confirm('Última confirmación: esta acción no se puede deshacer. ¿Borrar todo?')) return;
      STORE.resetData();
      refreshProgress();
      UTIL.toast('Datos borrados. Cuaderno nuevo.');
      route();
    });

    EXPORTER.mount(actionsEl, { type: 'progreso', titulo: 'Ajustes y datos' });
  };

  /* ================= Búsqueda ================= */
  function initSearch() {
    var panel = document.getElementById('search-panel');
    var input = document.getElementById('search-input');
    var results = document.getElementById('search-results');
    var filtroEl = document.getElementById('search-filtros');
    var filtro = 'todo';
    var items = [];
    var activo = -1;
    var lastQ = '';
    var INDICE = null;

    function norm(s) {
      return String(s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
    }
    function normMap(s) {
      var decomp = String(s || '').toLowerCase().normalize('NFD');
      var n = '', map = [], i, ch;
      for (i = 0; i < decomp.length; i++) {
        ch = decomp.charAt(i);
        if (ch >= '\u0300' && ch <= '\u036f') continue;
        n += ch; map.push(i);
      }
      return { norm: n, map: map };
    }
    function palabras(q) {
      return norm(q).split(/[^a-z0-9]+/).filter(function (w) { return w.length > 0; });
    }
    function lev(a, b) {
      var m = a.length, n = b.length, prev = [], cur = [], i, j;
      if (!m) return n;
      if (!n) return m;
      for (j = 0; j <= n; j++) prev[j] = j;
      for (i = 1; i <= m; i++) {
        cur = [i];
        for (j = 1; j <= n; j++) {
          cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a.charAt(i - 1) === b.charAt(j - 1) ? 0 : 1));
        }
        prev = cur;
      }
      return prev[n];
    }
    function hl(text, words) {
      var nm = normMap(text), ranges = [], start, idx, k, last;
      words.forEach(function (w) {
        start = 0;
        while ((idx = nm.norm.indexOf(w, start)) !== -1) {
          ranges.push([nm.map[idx], nm.map[idx + w.length - 1] + 1]);
          start = idx + w.length;
        }
      });
      if (!ranges.length) return UTIL.esc(text);
      ranges.sort(function (x, y) { return x[0] - y[0]; });
      var merged = [ranges[0]];
      for (k = 1; k < ranges.length; k++) {
        last = merged[merged.length - 1];
        if (ranges[k][0] <= last[1]) last[1] = Math.max(last[1], ranges[k][1]);
        else merged.push(ranges[k]);
      }
      var out = '', pos = 0;
      merged.forEach(function (r) {
        if (r[0] > pos) out += UTIL.esc(text.slice(pos, r[0]));
        out += '<mark>' + UTIL.esc(text.slice(r[0], r[1])) + '</mark>';
        pos = r[1];
      });
      if (pos < text.length) out += UTIL.esc(text.slice(pos));
      return out;
    }
    function snippet(text, words) {
      var s = String(text || '').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
      if (s.length <= 170) return s;
      var nm = normMap(s), first = -1, i;
      for (i = 0; i < words.length && first === -1; i++) first = nm.norm.indexOf(words[i]);
      var center = first === -1 ? 60 : nm.map[Math.max(0, first)];
      var from = Math.max(0, center - 50);
      return (from > 0 ? '…' : '') + s.slice(from, from + 170) + (from + 170 < s.length ? '…' : '');
    }
    function flatStrings(o, out) {
      if (o == null) return out;
      var t = typeof o;
      if (t === 'string') { out.push(o); return out; }
      if (t === 'number' || t === 'boolean') { out.push(String(o)); return out; }
      if (Array.isArray(o)) { o.forEach(function (x) { flatStrings(x, out); }); return out; }
      if (t === 'object') {
        Object.keys(o).forEach(function (k) {
          if (k === 'fields' || k === 'enlace' || k === 'etiquetaEnlace' || k === 'tipos') return;
          flatStrings(o[k], out);
        });
      }
      return out;
    }
    function blobDe(o, skip) {
      var parts = [];
      Object.keys(o || {}).forEach(function (k) {
        if ((skip || []).indexOf(k) < 0) flatStrings(o[k], parts);
      });
      return parts.join(' · ');
    }
    function matcher(blob, words) {
      if (!words.length) return false;
      var nb = norm(blob);
      for (var i = 0; i < words.length; i++) {
        if (nb.indexOf(words[i]) === -1) return false;
      }
      return true;
    }
    function matchBlob(blob, words) {
      if (!words.length) return false;
      return norm(blob).indexOf(words.join(' ')) !== -1;
    }
    var matchBlobPalabras = matcher;
    function indiceTerminos() {
      if (INDICE) return INDICE;
      var src = [], D = window.DATA || {};
      (D.modulos || []).forEach(function (m) { src.push(m.titulo + ' ' + (m.sub || '')); });
      (D.creatividad || []).forEach(function (c) { src.push(c.titulo + ' ' + (c.cat || '')); });
      (window.MECHANISMS || []).forEach(function (m) { src.push(m.nombre || ''); });
      var set = {}, out = [];
      norm(src.join(' ')).split(/[^a-z0-9]+/).forEach(function (w) {
        if (w.length >= 5 && !set[w]) { set[w] = 1; out.push(w); }
      });
      INDICE = out;
      return out;
    }

    function buscarCurso(words, hits, matcher) {
      var D = window.DATA || {};
      (D.modulos || []).forEach(function (m) {
        var blob = blobDe({ titulo: m.titulo, sub: m.sub, objetivo: m.objetivo, comoUsarlo: m.comoUsarlo, secciones: m.secciones, resultado: m.resultado });
        if (matcher(blob, words)) {
          hits.push({ tipo: 'Módulo ' + (UTIL.numModulo(m) || m.num), pagina: '#/modulo/' + (m.slug || m.id), anchor: '', titulo: m.titulo, texto: blob });
        }
        (m.ejercicios || []).forEach(function (ex) {
          var eb = blobDe(ex, ['fields']);
          if (matcher(eb, words)) {
            hits.push({ tipo: 'Ejercicio de módulo', pagina: '#/modulo/' + m.id, anchor: 'ex-' + ex.id, titulo: ex.titulo, texto: eb });
          }
        });
      });
      (D.sesiones || []).forEach(function (s) {
        var blob = blobDe(s, ['id']);
        if (matcher(blob, words)) {
          hits.push({ tipo: 'Sesión', pagina: '#/sesion/' + s.id, anchor: '', titulo: s.titulo, texto: blob });
        }
        (s.ejercicios || []).forEach(function (ex) {
          var eb = blobDe(ex, ['fields']);
          if (matcher(eb, words)) {
            hits.push({ tipo: 'Ejercicio de sesión', pagina: '#/sesion/' + s.id, anchor: 'ex-' + ex.id, titulo: ex.titulo, texto: eb });
          }
        });
      });
      (D.creatividad || []).forEach(function (c) {
        var blob = blobDe(c, ['fields']);
        if (matcher(blob, words)) {
          hits.push({ tipo: 'Ejercicio de creatividad', pagina: '#/creatividad', anchor: 'ex-' + c.id, titulo: c.titulo, texto: blob });
        }
      });
      (window.MECHANISMS || []).forEach(function (me) {
        var blob = String(me.resumen || '') + ' ' + String(me.ejemplo || '').replace(/<[^>]+>/g, ' ');
        if (matcher((me.nombre || '') + ' ' + blob, words)) {
          hits.push({ tipo: 'Mecanismo', pagina: '#/modulo/m03', anchor: 'mech-' + me.n, titulo: me.nombre, texto: blob });
        }
      });
      (window.GLOSARIO || []).forEach(function (g) {
        var blob = g.t + ' ' + g.def;
        if (matcher(blob, words)) {
          hits.push({ tipo: 'Glosario', pagina: '#/glosario', anchor: '', titulo: g.t, texto: blob });
        }
      });
      var b = D.biblio || {};
      var otros = (b.standupFrance && b.standupFrance.otros) || [];
      (b.libros || []).concat(otros).forEach(function (l) {
        var blob = blobDe(l);
        if (matcher(blob, words)) {
          hits.push({ tipo: 'Bibliografía', pagina: '#/bibliografia', anchor: '', titulo: (l.autor ? l.autor + ': ' : '') + (l.titulo || l.nombre || ''), texto: blob });
        }
      });
    }

    function buscarMio(words, hits, matcher) {
      STORE.data.ideas.forEach(function (it) {
        var blob = [it.titulo, it.tema, it.idea, it.observacion, it.opinion, it.angulo].join(' · ');
        if (matcher(blob, words)) hits.push({ tipo: 'Idea', pagina: '#/ideas', anchor: '', titulo: it.titulo, texto: blob });
      });
      STORE.data.chistes.forEach(function (it) {
        var blob = [it.premisa, it.setup, it.punchline, it.tags, it.tecnica].join(' · ');
        if (matcher(blob, words)) hits.push({ tipo: 'Chiste', pagina: '#/chistes', anchor: '', titulo: String(it.premisa || '').slice(0, 60), texto: blob });
      });
      STORE.data.bits.forEach(function (it) {
        var blob = [it.tema, it.premisa, it.texto, it.callbacks].join(' · ');
        if (matcher(blob, words)) hits.push({ tipo: 'Bit', pagina: '#/bits', anchor: '', titulo: it.titulo, texto: blob });
      });
      STORE.data.textos.forEach(function (it) {
        var blob = [it.titulo, it.contenido, it.notas].join(' · ');
        if (matcher(blob, words)) hits.push({ tipo: 'Texto', pagina: '#/texto/' + it.id, anchor: '', titulo: it.titulo, texto: blob });
      });
      STORE.data.analisis.forEach(function (it) {
        var blob = [it.titulo, it.texto].join(' · ');
        if (matcher(blob, words)) hits.push({ tipo: 'Análisis', pagina: '#/analisis', anchor: '', titulo: it.titulo, texto: blob });
      });
      STORE.data.jokewebs.forEach(function (it) {
        var blob = [it.tema].join(' · ') + ' ' + flatStrings(it.ramas, []).join(' · ') + ' ' + flatStrings(it.colisiones, []).join(' · ');
        if (matcher(blob, words)) hits.push({ tipo: 'Joke web', pagina: '#/jokeweb', anchor: '', titulo: it.tema, texto: blob });
      });
      (STORE.data.personas || []).forEach(function (per) {
        var blob = [per.nombre, per.notas].join(' · ');
        Object.keys(per.campos || {}).forEach(function (k) { blob += ' · ' + String(per.campos[k] || ''); });
        if (matcher(blob, words)) hits.push({ tipo: 'Persona', pagina: '#/personaje', anchor: '', titulo: 'Persona escénica: ' + per.nombre, texto: blob.slice(0, 240) });
      });
      Object.keys(STORE.data.ejercicios).forEach(function (id) {
        var ex = STORE.data.ejercicios[id];
        (ex.respuestas || []).forEach(function (r, i) {
          var txt = Object.keys(r.campos || {}).map(function (k) { return r.campos[k]; }).join(' ') + ' ' + (r.notas || '');
          if (matcher(txt, words)) {
            var ref = RENDER.byId(id);
            hits.push({
              tipo: 'Respuesta de ejercicio',
              pagina: (ref && ref.ctx === 'sesion' ? '#/sesion/' + ref.padre.id : (ref && ref.ctx === 'modulo' ? '#/modulo/' + ref.padre.id : '#/creatividad')),
              anchor: ref ? 'ex-' + ref.ex.id : '',
              titulo: (ref ? ref.ex.titulo : id) + ' · respuesta ' + (i + 1),
              texto: txt
            });
          }
        });
      });
    }

    function guardarReciente(q) {
      var rec = (STORE.data.busquedas || (STORE.data.busquedas = []));
      rec = rec.filter(function (r) { return r !== q; });
      STORE.data.busquedas = [q].concat(rec).slice(0, 8);
      STORE.scheduleSave();
    }
    function chipsDe(lista, attr) {
      return lista.map(function (s) {
        return '<button type="button" class="search-chip" data-' + attr + '="' + UTIL.esc(s) + '">' + UTIL.esc(s) + '</button>';
      }).join('');
    }
    function abrirHit(a) {
      panel.hidden = true;
      guardarReciente(input.value.trim());
      var anchor = a.getAttribute('data-anchor');
      if (anchor) {
        setTimeout(function () {
          var el = document.getElementById(anchor);
          if (el && el.scrollIntoView) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 250);
      }
    }
    function renderRecientes() {
      var rec = STORE.data.busquedas || [];
      if (!rec.length) {
        results.innerHTML = '<p class="muted">Escribe al menos 2 letras. Busca en tu contenido y en todo el curso. Atajo: Ctrl/Cmd + K.</p>';
        return;
      }
      results.innerHTML = '<p class="muted">Búsquedas recientes:</p><div class="search-rec">' + chipsDe(rec, 'rec') + '</div>';
      results.querySelectorAll('[data-rec]').forEach(function (b) {
        b.addEventListener('click', function () { input.value = b.getAttribute('data-rec'); run(); input.focus(); });
      });
    }
    function run() {
      var q = input.value.trim();
      lastQ = q;
      var words = palabras(q);
      if (q.length < 2 || !words.length) { items = []; activo = -1; renderRecientes(); return; }
      var hits = [];
      if (filtro !== 'curso') buscarMio(words, hits, matchBlob);
      if (filtro !== 'mio') buscarCurso(words, hits, matchBlob);
      var parcial = false;
      if (!hits.length && words.length > 1) {
        if (filtro !== 'curso') buscarMio(words, hits, matchBlobPalabras);
        if (filtro !== 'mio') buscarCurso(words, hits, matchBlobPalabras);
        parcial = hits.length > 0;
      }
      if (!hits.length) {
        items = []; activo = -1;
        var sug = [];
        indiceTerminos().forEach(function (w) {
          if (sug.length >= 5) return;
          for (var i = 0; i < words.length; i++) {
            if (words[i].length < 4) continue;
            if (w.slice(0, 4) === words[i].slice(0, 4) || (words[i].length >= 5 && lev(w, words[i]) <= 2)) { sug.push(w); break; }
          }
        });
        results.innerHTML = '<p class="muted">Sin resultados. Prueba otra palabra.</p>' +
          (sug.length ? '<p class="muted">Quizás buscabas:</p><div class="search-rec">' + chipsDe(sug, 'sug') + '</div>' : '');
        results.querySelectorAll('[data-sug]').forEach(function (b) {
          b.addEventListener('click', function () { input.value = b.getAttribute('data-sug'); run(); input.focus(); });
        });
        return;
      }
      var ambito = filtro === 'mio' ? ' en tu contenido' : filtro === 'curso' ? ' en el curso' : '';
      results.innerHTML = '<p class="muted">' + hits.length + ' resultado(s)' + ambito + (parcial ? ' (coincidencia por palabras: ninguna contiene la frase completa)' : '') + ':</p>' +
        '<ul class="search-hits">' + hits.map(function (h) {
          return '<li><a href="' + h.pagina + '" data-hit data-anchor="' + (h.anchor || '') + '"><strong>' + UTIL.esc(h.tipo) + ':</strong> ' + hl(h.titulo, words) + '</a>' +
            '<span class="hit-resumen">' + hl(snippet(h.texto, words), words) + '</span></li>';
        }).join('') + '</ul>';
      items = Array.prototype.slice.call(results.querySelectorAll('li'));
      activo = -1;
      results.querySelectorAll('[data-hit]').forEach(function (a) {
        a.addEventListener('click', function () { abrirHit(a); });
      });
    }

    function abrirPanel() {
      panel.hidden = false;
      if (!input.value.trim()) renderRecientes();
      input.focus();
    }
    document.getElementById('btn-buscar').addEventListener('click', function () {
      if (panel.hidden) abrirPanel(); else panel.hidden = true;
    });
    document.addEventListener('pointerdown', function (ev) {
      if (panel.hidden) return;
      var t = ev.target;
      if (panel.contains(t)) return;
      var btn = document.getElementById('btn-buscar');
      if (btn && (t === btn || btn.contains(t))) return;
      panel.hidden = true;
    });
    document.addEventListener('keydown', function (e) {
      if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        if (panel.hidden) abrirPanel(); else panel.hidden = true;
      }
      if ((e.ctrlKey || e.metaKey) && e.key === 'g') {
        e.preventDefault();
        document.body.classList.toggle('grille-8');
      }
      if (e.key === '/' && !e.ctrlKey && !e.metaKey && !e.altKey) {
        var ae = document.activeElement;
        var tg = ae ? ae.tagName : '';
        if (tg !== 'INPUT' && tg !== 'TEXTAREA' && tg !== 'SELECT' && !(ae && ae.isContentEditable)) {
          e.preventDefault();
          if (panel.hidden) abrirPanel();
        }
      }
      if (e.key === 'Escape' && !panel.hidden) { panel.hidden = true; }
      if (e.key === 'Escape') closeSidebar();
    });
    input.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
        if (!items.length) return;
        e.preventDefault();
        activo = e.key === 'ArrowDown' ? (activo + 1) % items.length : (activo <= 0 ? items.length - 1 : activo - 1);
        items.forEach(function (li, i) { li.classList.toggle('active', i === activo); });
        if (items[activo].scrollIntoView) items[activo].scrollIntoView({ block: 'nearest' });
      } else if (e.key === 'Enter') {
        var li = items[activo >= 0 ? activo : 0];
        var a = li && li.querySelector('a');
        if (a) abrirHit(a);
      }
    });
    input.addEventListener('input', UTIL.debounce(run, 250));
    if (filtroEl) filtroEl.addEventListener('click', function (e) {
      var b = e.target && e.target.closest ? e.target.closest('[data-sf]') : null;
      if (!b) return;
      filtro = b.getAttribute('data-sf');
      filtroEl.querySelectorAll('.sf-btn').forEach(function (x) { x.classList.toggle('on', x === b); });
      if (lastQ) run();
    });
  }

  /* ================= Arranque ================= */
  function ocultarSplash() {
    var splash = document.getElementById('splash');
    if (!splash) return;
    splash.classList.add('splash-out');
    setTimeout(function () { if (splash.parentNode) splash.parentNode.removeChild(splash); }, 450);
  }

  function iniciarTaller() {
    initSidebar();
    initTimerWidget();
    initTemaToggle();
    initSearch();
    var skip = document.querySelector('.skip-link');
    if (skip) skip.addEventListener('click', function (ev) {
      ev.preventDefault();
      var m = document.getElementById('main');
      if (m) m.focus();
    });
    window.addEventListener('hashchange', route);
    route();
    refreshProgress();
    A.refreshTopbarUser();
    ocultarSplash();
    if (window.NANARD && window.NANARD.init) window.NANARD.init();
    if (!STORE.data.tourVisto) showTourNanard();
    else if (!STORE.data.perfil.nombre && !hayContenido() && !STORE.data.perfil.vistoOnboarding) showOnboarding();
  }

  A.init = function () {
    view = document.getElementById('view');
    actions = document.getElementById('view-actions');
    STORE.load();
    initProteccionCurso();
    initVelo();
    if (STORE.encerrado() || STORE.data.perfil.passHash) { showLock(iniciarTaller); return; }
    iniciarTaller();
  };

  function showLock(alAbrir) {
    ocultarSplash();
    var viejo = document.getElementById('lock');
    if (viejo) viejo.remove();
    var ov = document.createElement('div');
    ov.id = 'lock';
    ov.className = 'onboarding-overlay';
    var beret = window.NANARD ? NANARD.beretSVG(56) : '';
    ov.innerHTML =
      '<div class="onboarding-card">' +
      '<div class="onb-logo">' + beret + '</div>' +
      '<p class="page-kicker">Taller con candado local</p>' +
      '<h2>¿Eres tú, ' + UTIL.esc((STORE.data && STORE.data.perfil.nombre) || 'comediante') + '?</h2>' +
      '<label>Contraseña local<input id="lock-pass" type="password"></label>' +
      '<p class="muted" id="lock-err"></p>' +
      '<button type="button" class="btn" id="lock-entrar">Abrir el taller</button>' +
      (STORE.encerrado()
        ? '<p class="muted">Sin la frase, el material cifrado de este navegador no se puede abrir. <a href="#" id="lock-olvidada">Borrarlo todo y empezar de cero</a> (si guardaste una copia .nrd, podrás importarla después).</p>'
        : '<p class="muted"><a href="#" id="lock-olvidada">Olvidé la contraseña</a> (quita el candado; no borra tu material). Ojo: cualquier persona con acceso a este navegador puede hacer lo mismo — el candado fuerte es tu cuenta de usuario del sistema.</p>') +
      '</div>';
    document.body.appendChild(ov);
    var inp = ov.querySelector('#lock-pass');
    inp.focus();
    function entrar() {
      var btn = ov.querySelector('#lock-entrar');
      btn.disabled = true;
      btn.textContent = 'Verificando…';
      STORE.abrir(inp.value).then(function (ok) {
        btn.disabled = false;
        btn.textContent = 'Abrir el taller';
        if (ok) { ov.remove(); alAbrir(); }
        else { ov.querySelector('#lock-err').textContent = 'No es la contraseña de este navegador. Prueba otra vez.'; inp.value = ''; inp.focus(); }
      });
    }
    ov.querySelector('#lock-entrar').addEventListener('click', entrar);
    inp.addEventListener('keydown', function (e) { if (e.key === 'Enter') entrar(); });
    ov.querySelector('#lock-olvidada').addEventListener('click', function (e) {
      e.preventDefault();
      if (STORE.encerrado()) {
        if (window.confirm('Sin la frase contraseña no se puede descifrar el material guardado en este navegador. ¿Borrarlo todo y empezar de cero?')) {
          localStorage.removeItem('sw:data');
          window.location.reload();
        }
        return;
      }
      if (window.confirm('¿Quitar el candado de este navegador? Tu material no se borra.')) {
        STORE.setContrasena(null).then(function () {
          ov.remove();
          alAbrir();
        });
      }
    });
  }

  var TOUR_PASOS = [
    { ico: '\uD83D\uDC4B', tit: 'Bienvenida', txt: 'Soy Nanard, tu compa\u00f1ero de taller (el del b\u00e9ret caqui). Todo lo que escribas se queda en este navegador: sin servidores, sin cuentas. Son 8 paradas r\u00e1pidas: navega con Anterior y Siguiente, o entra directo con el bot\u00f3n Abrir.', link: '', ver: '' },
    { ico: '\uD83C\uDFA4', tit: 'Aprender', txt: '<strong>Caminos</strong> con hitos (desde cero, primer mic\u2026), el <strong>curso</strong> de 22 m\u00f3dulos con lecciones, ejercicios y sesiones guiadas (las menciones \u00ab m\u00f3dulo N \u00bb son enlaces clicables), <strong>creatividad diaria</strong> con 73 ejercicios cortos y <strong>glosario</strong> de t\u00e9rminos del stand-up.', link: '#/rutas', ver: 'Abrir Caminos' },
    { ico: '\uD83D\uDCD3', tit: 'Cuaderno', txt: 'La jerarqu\u00eda de tu material: <strong>Ideas \u2192 Chistes \u2192 Bits \u2192 Textos</strong> — y <strong>Revisión y compartir</strong> para verlos y enviarlos todos juntos —, con <strong>personas</strong> (personajes) que narran \u2014 eliges qu\u00e9 rasgos de su personalidad usas \u2014 y <strong>etiquetas reutilizables</strong> que siguen al texto cuando lo editas. Cada nivel se alimenta del anterior.', link: '#/ideas', ver: 'Abrir el cuaderno' },
    { ico: '\uD83E\uDD1D', tit: 'Comedy Buddy', txt: 'El taller con un colega: comentas su material en <strong>5 etapas</strong> (Leer \u00b7 Comentar \u00b7 Corregir \u00b7 Verificar \u00b7 Enviar), le mandas un paquete .nrd y, cuando te devuelve el suyo, lo <strong>revisas con diff car\u00e1cter a car\u00e1cter</strong> y decides qu\u00e9 aceptas en tu cuaderno.', link: '#/buddy', ver: 'Abrir Comedy Buddy' },
    { ico: '\uD83D\uDD27', tit: 'Herramientas', txt: '<strong>Analizador</strong> de estructura con pastillas de colores, <strong>Joke Web</strong> (la telara\u00f1a de asociaciones de Sally Holloway) y <strong>Buscar</strong> (Ctrl/Cmd + K) para encontrar cualquier tema. Cada p\u00e1gina se exporta a <strong>PDF</strong> con una maqueta limpia. El editor de textos vive en el Cuaderno.', link: '#/analisis', ver: 'Abrir el analizador' },
    { ico: '\uD83C\uDFA4', tit: 'Ensayo', txt: 'Tu sala de ensayo: <strong>teleprompter</strong> a pantalla completa con velocidad regulable y grabaci\u00f3n directa, <strong>memorizaci\u00f3n</strong> por ocultaci\u00f3n progresiva de palabras (los remates se ocultan al final) y <strong>tomas grabadas</strong> comparables lado a lado. Prueba con cualquier texto del cuaderno.', link: '#/ensayo', ver: 'Abrir Ensayo' },
    { ico: '\uD83D\uDCC8', tit: 'Seguimiento', txt: 'Cadena de pr\u00e1ctica, <strong>evoluci\u00f3n</strong> gr\u00e1fica, estad\u00edsticas, XP con <strong>niveles y logros</strong> y un <strong>diploma</strong> imprimible al completar los m\u00f3dulos.', link: '#/evolucion', ver: 'Abrir Seguimiento' },
    { ico: '\u2699\uFE0F', tit: 'Tus datos', txt: 'Todo se guarda solo, en este navegador. Con contrase\u00f1a local, <strong>tus datos quedan cifrados</strong> (AES-256-GCM) y sin ella no se pueden leer; el <strong>perfil .nrd</strong> exportado viaja cifrado con frase contrase\u00f1a. Y el <strong>velo de privacidad</strong> tapa la app cuando cambias de ventana.', link: '#/ajustes', ver: 'Abrir Ajustes' }
  ];

  function showTourNanard() {
    var old = document.getElementById('tour-nanard');
    if (old) old.remove();
    STORE.data.tourVisto = true;
    STORE.scheduleSave();
    var ov = document.createElement('div');
    ov.id = 'tour-nanard';
    ov.className = 'onboarding-overlay';
    var beret = window.NANARD ? NANARD.beretSVG(64) : '';
    var paso = 0;
    function cerrar(irPerfil) {
      document.removeEventListener('keydown', tourKey, true);
      ov.remove();
      if (irPerfil === true) { if (!STORE.data.perfil.nombre) showOnboarding(); return; }
      if (!STORE.data.perfil.nombre && !hayContenido() && !STORE.data.perfil.vistoOnboarding) showOnboarding();
    }
    function tourKey(ev) {
      if (ev.key === 'Escape') cerrar();
      else if (ev.key === 'ArrowRight' && paso < TOUR_PASOS.length - 1) { paso++; render(); }
      else if (ev.key === 'ArrowLeft' && paso > 0) { paso--; render(); }
    }
    function render() {
      var p = TOUR_PASOS[paso];
      var ultimo = paso === TOUR_PASOS.length - 1;
      var puntos = TOUR_PASOS.map(function (_, i) {
        return '<button type="button" class="tour-punto' + (i === paso ? ' on' : '') + '" data-tour-punto="' + i + '" title="Paso ' + (i + 1) + ' de ' + TOUR_PASOS.length + '"></button>';
      }).join('');
      ov.innerHTML =
        '<div class="onboarding-card onboarding-tour">' +
        '<div class="onb-logo">' + beret + '</div>' +
        '<p class="page-kicker">Nanard te presenta el taller \u00b7 paso ' + (paso + 1) + ' de ' + TOUR_PASOS.length + '</p>' +
        '<h2>C\u00f3mo funciona todo esto</h2>' +
        '<div class="tour-puntos">' + puntos + '</div>' +
        '<div class="tour-paso"><p class="tour-tit"><span class="tour-ico">' + p.ico + '</span> ' + p.tit + '</p>' +
        '<p class="tour-txt">' + p.txt + '</p>' +
        (p.link ? '<a class="btn btn-ghost tour-abrir" href="' + p.link + '">' + p.ver + '</a>' : '') +
        '</div>' +
        '<div class="tour-pie">' +
        '<button type="button" class="btn btn-ghost" id="tour-prev"' + (paso === 0 ? ' disabled' : '') + '>\u2190 Anterior</button>' +
        '<button type="button" class="btn" id="tour-next">' + (ultimo ? 'Entendido: a escribir' : 'Siguiente \u2192') + '</button>' +
        (!STORE.data.perfil.nombre ? '<button type="button" class="btn btn-ghost" id="tour-perfil">Crear mi perfil ahora</button>' : '') +
        '</div>' +
        '</div>';
      ov.querySelector('#tour-prev').addEventListener('click', function () { if (paso > 0) { paso--; render(); } });
      ov.querySelector('#tour-next').addEventListener('click', function () {
        if (paso < TOUR_PASOS.length - 1) { paso++; render(); } else { cerrar(); }
      });
      var perfilBtn = ov.querySelector('#tour-perfil');
      if (perfilBtn) perfilBtn.addEventListener('click', function () { cerrar(true); });
      ov.querySelectorAll('[data-tour-punto]').forEach(function (b) {
        b.addEventListener('click', function () { paso = Number(b.getAttribute('data-tour-punto')); render(); });
      });
      var abrir = ov.querySelector('.tour-abrir');
      if (abrir) abrir.addEventListener('click', function () { cerrar(); });
    }
    document.addEventListener('keydown', tourKey, true);
    ov.addEventListener('pointerdown', function (ev) { if (ev.target === ov) cerrar(); });
    document.body.appendChild(ov);
    render();
  }

  function hayContenido() {
    var d = STORE.data;
    var conRespuestas = Object.keys(d.ejercicios).some(function (k) {
      var e = d.ejercicios[k] || {};
      return (e.respuestas && e.respuestas.length) ||
        (e.borrador && Object.keys(e.borrador).length);
    });
    return (d.ideas.length + d.chistes.length + d.bits.length + d.textos.length) > 0 ||
      conRespuestas;
  }

  function showOnboarding() {
    var old = document.getElementById('onboarding');
    if (old) old.remove();
    var ov = document.createElement('div');
    ov.id = 'onboarding';
    ov.className = 'onboarding-overlay';
    var beret = window.NANARD ? NANARD.beretSVG(64) : '';
    ov.innerHTML =
      '<div class="onboarding-card">' +
      '<div class="onb-logo">' + beret + '</div>' +
      '<p class="page-kicker">Bienvenida o bienvenido al</p>' +
      '<h2>Taller de Nanard</h2>' +
      '<p class="onb-txt">Un laboratorio local para escribir stand-up: 22 módulos, 8 sesiones guiadas, 102 ejercicios de curso, 73 del laboratorio de creatividad y un cuaderno con historial de versiones. Todo se guarda solo en este navegador.</p>' +
      '<div class="onb-eleccion" id="onb-eleccion">' +
      '<button type="button" class="btn" id="onb-crear">✍ Crear un perfil nuevo</button>' +
      '<button type="button" class="btn btn-ghost" id="onb-cargar">⬆ Abrir un perfil .nrd guardado</button>' +
      '</div>' +
      '<div id="onb-crear-form" hidden>' +
      '<label>¿Cómo te llama el escenario?<input id="onb-nombre" type="text" placeholder="Tu nombre o nombre artístico" maxlength="60"></label>' +
      '<label>Contraseña local (opcional)<span class="pass-wrap"><input id="onb-pass" type="password" placeholder="Deja vacío si no quieres candado en este navegador"><button type="button" class="btn btn-sm btn-ghost" id="onb-pass-ver">Ver</button></span></label>' +
      '<label>Repite la contraseña<span class="pass-wrap"><input id="onb-pass2" type="password" placeholder="La misma de arriba (o las dos vacías)"><button type="button" class="btn btn-sm btn-ghost" id="onb-pass-ver2">Ver</button></span></label>' +
      '<p class="muted">La contraseña vive solo en este navegador (se guarda como hash local, nunca en claro) y pide el taller al abrirlo. Si la olvidas podrás quitar el candado sin perder tu material. Puedes dejarlo todo vacío y cambiarlo después en Ajustes.</p>' +
      '<button type="button" class="btn" id="onb-empezar">Empezar a escribir</button>' +
      '</div>' +
      '<div id="onb-cargar-form" hidden>' +
      '<label class="btn btn-ghost onb-fichero">Elegir tu archivo .nrd<input type="file" id="onb-nrd" accept=".nrd,.json,application/json" hidden></label>' +
      '<label>Frase contraseña (solo si el archivo va cifrado)<input id="onb-nrd-pass" type="password"></label>' +
      '<p class="muted" id="onb-nrd-info">Un perfil .nrd lleva tu nombre, tu material y tu progreso dentro; lo generas con «Exportar perfil .nrd» en Ajustes del navegador donde ya trabajes.</p>' +
      '</div>' +
      '<p class="muted onb-volver" hidden><a href="#" id="onb-volver">← Volver a la elección</a></p><p class="muted onb-saltar"><a href="#" id="onb-saltar">Explorar el taller sin perfil por ahora</a></p>' +
      '</div>';
    document.body.appendChild(ov);
    var eleccion = ov.querySelector('#onb-eleccion');
    var volver = ov.querySelector('.onb-volver');
    function ver(bloque) {
      eleccion.hidden = true;
      ov.querySelector('#onb-crear-form').hidden = bloque !== 'crear';
      ov.querySelector('#onb-cargar-form').hidden = bloque !== 'cargar';
      volver.hidden = false;
      if (bloque === 'crear') ov.querySelector('#onb-nombre').focus();
    }
    ov.querySelector('#onb-crear').addEventListener('click', function () { ver('crear'); });
    ov.querySelector('#onb-cargar').addEventListener('click', function () { ver('cargar'); });
    volver.querySelector('#onb-volver').addEventListener('click', function (e) {
      e.preventDefault();
      eleccion.hidden = false;
      ov.querySelector('#onb-crear-form').hidden = true;
      ov.querySelector('#onb-cargar-form').hidden = true;
      volver.hidden = true;
    });
    var input = ov.querySelector('#onb-nombre');
    function empezar() {
      var pass = ov.querySelector('#onb-pass').value;
      var pass2 = ov.querySelector('#onb-pass2').value;
      if (pass && pass !== pass2) { UTIL.toast('Las contraseñas no coinciden: escríbelas iguales, o deja las dos vacías.', 'err'); return; }
      STORE.guardarPerfil(input.value.trim());
      var listo = pass ? STORE.setContrasena(pass) : Promise.resolve(true);
      listo.then(function () {
      A.refreshTopbarUser();
      ov.remove();
      UTIL.toast('Perfil creado' + (pass ? ' con candado local: tus datos se guardan cifrados.' : '') + ' Empieza por Caminos o pulsa 🎤 Sorpréndeme.');
      });
    }
    ov.querySelector('#onb-empezar').addEventListener('click', empezar);
    input.addEventListener('keydown', function (e) { if (e.key === 'Enter') empezar(); });
    ov.querySelectorAll('#onb-pass-ver, #onb-pass-ver2').forEach(function (b) {
      b.addEventListener('click', function () {
        var inp = b.parentNode.querySelector('input');
        if (!inp) return;
        inp.type = inp.type === 'password' ? 'text' : 'password';
        b.textContent = inp.type === 'password' ? 'Ver' : 'Ocultar';
      });
    });
    ov.querySelector('#onb-saltar').addEventListener('click', function (e) {
      e.preventDefault();
      STORE.data.perfil.vistoOnboarding = true;
      STORE.scheduleSave();
      ov.remove();
      UTIL.toast('Explorando sin perfil: podrás crearlo cuando quieras en Ajustes.');
    });
    var nrdInput = ov.querySelector('#onb-nrd');
    nrdInput.addEventListener('change', function () {
      var file = nrdInput.files[0];
      if (!file) return;
      var reader = new FileReader();
      reader.onload = function () {
        var info = ov.querySelector('#onb-nrd-info');
        var frase = ov.querySelector('#onb-nrd-pass').value;
        STORE.importNRD(String(reader.result), frase).then(function (r) {
          if (!r.ok) { info.textContent = '❌ ' + r.error; UTIL.toast(r.error, 'err'); return; }
          if (!window.confirm('Abrir este perfil reemplaza el contenido de este navegador. ¿Continuar?')) return;
          var res = STORE.importJSON(r.json, 'replace');
          if (!res.ok) { info.textContent = '❌ ' + res.error; UTIL.toast(res.error, 'err'); return; }
          ov.remove();
          UTIL.toast('Perfil cargado: hola de nuevo' + (r.nombre ? ', ' + r.nombre : '') + '.');
          window.location.reload();
        });
      };
      reader.readAsText(file);
      nrdInput.value = '';
    });
  }

  /* Infobulles: repositionnees au bord de la question, jamais coupees par le bord de l'ecran */
  A.positionarTips = function (tip) {
    var txt = tip.querySelector('.nanard-tip-txt');
    if (!txt) return;
    var displayAntes = txt.style.display;
    txt.style.display = 'block';
    txt.style.visibility = 'hidden';
    txt.style.left = '0px';
    txt.style.right = 'auto';
    var r = txt.getBoundingClientRect();
    var vw = document.documentElement.clientWidth;
    var vh = document.documentElement.clientHeight;
    var a = tip.getBoundingClientRect();
    var w = r.width, h = r.height || 90;
    var dx = 0, dy = a.height + 6;
    var derecha = a.width + 8;
    var izquierda = -w - 8;
    var bajo = Math.max(-a.left + 8, Math.min(a.width - w, vw - 8 - (a.left + w)));
    if (a.top + a.height + 6 + h <= vh - 8) { dx = bajo; dy = a.height + 6; }
    else if (a.left + derecha + w <= vw - 8) { dx = derecha; dy = 0; }
    else if (a.left + izquierda >= 8) { dx = izquierda; dy = 0; }
    else {
      dx = Math.max(-a.left + 8, Math.min(0, vw - 8 - (a.left + w)));
      dy = a.height + 6;
      if (a.top + dy + h > vh - 8 && a.top - h - 6 >= 8) dy = -h - 6;
    }
    txt.style.left = Math.round(dx) + 'px';
    txt.style.top = Math.round(dy) + 'px';
    txt.style.display = displayAntes;
    txt.style.visibility = '';
  };
  document.addEventListener('mouseover', function (e) {
    var t = e.target && e.target.closest ? e.target.closest('.nanard-ico') : null;
    if (t) A.positionarTips(t);
  });
  document.addEventListener('focusin', function (e) {
    var t = e.target && e.target.closest ? e.target.closest('.nanard-ico') : null;
    if (t) A.positionarTips(t);
  });

  /* ================= Privacidad: anti-copia del curso y velo al perder el foco ================= */
  function campoEditable(el) {
    while (el && el !== document) {
      var tag = (el.tagName || '').toLowerCase();
      if (tag === 'input' || tag === 'textarea' || el.isContentEditable) return true;
      el = el.parentNode;
    }
    return false;
  }
  function zonaProtegida(e) {
    if (!document.body.classList.contains('curso-protegido')) return false;
    if (campoEditable(e.target)) return false;
    return true;
  }
  function initProteccionCurso() {
    document.addEventListener('copy', function (e) {
      if (!zonaProtegida(e)) return;
      e.preventDefault();
      UTIL.toast('Contenido del taller protegido: no se puede copiar. Tu material del cuaderno no está afectado.', 'err');
    });
    document.addEventListener('cut', function (e) {
      if (!zonaProtegida(e)) return;
      e.preventDefault();
    });
    document.addEventListener('contextmenu', function (e) {
      if (!zonaProtegida(e)) return;
      e.preventDefault();
    });
    document.addEventListener('keydown', function (e) {
      if (!zonaProtegida(e)) return;
      if ((e.ctrlKey || e.metaKey) && (e.key === 'c' || e.key === 'C' || e.key === 'x' || e.key === 'X')) e.preventDefault();
    });
  }
  var veloEl = null;
  function veloActiva() { return STORE.data && STORE.data.ajustes.veloPrivacidad !== false; }
  function veloOn() {
    if (!veloActiva()) return;
    if (!veloEl) { veloEl = document.createElement('div'); veloEl.id = 'velo-privacidad'; document.body.appendChild(veloEl); }
    veloEl.classList.add('visible');
  }
  function veloOff() { if (veloEl) veloEl.classList.remove('visible'); }
  function initVelo() {
    window.addEventListener('blur', veloOn);
    window.addEventListener('focus', veloOff);
    document.addEventListener('visibilitychange', function () { if (document.hidden) veloOn(); else veloOff(); });
    document.addEventListener('keyup', function (e) {
      if (e.key !== 'PrintScreen' && e.key !== 'Print') return;
      veloOn();
      setTimeout(function () { if (document.hasFocus && document.hasFocus() && !document.hidden) veloOff(); }, 1200);
    });
  }

  window.APP = A;

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', A.init);
  } else {
    A.init();
  }
})();
