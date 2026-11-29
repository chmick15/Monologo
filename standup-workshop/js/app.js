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

  /* ================= Modos estudio / práctica ================= */
  function applyMode() {
    var modo = STORE.data.ajustes.modo;
    document.body.classList.toggle('mode-practice', modo === 'practica');
    document.body.classList.toggle('mode-study', modo !== 'practica');
    var btn = document.getElementById('btn-modo');
    if (btn) btn.textContent = modo === 'practica' ? '📖 Modo práctica (ver teoría)' : '✏️ Modo práctica';
  }

  function initModeToggle() {
    var btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'btn btn-ghost btn-sm';
    btn.id = 'btn-modo';
    btn.addEventListener('click', function () {
      STORE.data.ajustes.modo = STORE.data.ajustes.modo === 'practica' ? 'estudio' : 'practica';
      STORE.scheduleSave();
      applyMode();
      UTIL.toast(STORE.data.ajustes.modo === 'practica'
        ? 'Modo práctica: teoría y ejemplos ocultos, solo enunciado y campos.'
        : 'Modo estudio: teoría, ejemplos y consejos visibles.');
    });
    document.querySelector('.topbar-tools').insertBefore(btn, document.getElementById('save-indicator'));
    applyMode();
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
    'recorrido': function (a) { PROGRESS.renderRecorrido(view, a); },
    'curso': function (a) { COURSE.renderCurso(view); },
    'glosario': function (a) { GLOSARIOVIEW.render(view, a); },
    'modulo': function (a, arg) { var mm = window.DATA.modulos.find(function (x) { return x.id === arg || x.slug === arg; }); COURSE.renderModulo(mm ? mm.id : arg, view, a); },
    'sesiones': function (a) { COURSE.renderSesiones(view); },
    'sesion': function (a, arg) { COURSE.renderSesion(arg, view, a); },
    'creatividad': function (a) { CREATIVITY.render(view, a); },
    'ideas': function (a) { NOTEBOOK.renderIdeas(view, a); },
    'chistes': function (a) { NOTEBOOK.renderChistes(view, a); },
    'bits': function (a) { NOTEBOOK.renderBits(view, a); },
    'personaje': function (a) { NOTEBOOK.renderPersona(view, a); },
    'textos': function (a) { NOTEBOOK.renderTextos(view, a); },
    'texto': function (a, arg) { NOTEBOOK.renderTexto(arg, view, a); },
    'evolucion': function (a) { PROGRESS.renderEvolucion(view, a); },
    'estadisticas': function (a) { STATS.render(view, a); },
    'analisis': function (a, arg) { ANALYSIS.render(view, a, arg); },
    'setlist': function (a, arg) { SETLISTS.render(view, a, arg); },
    'jokeweb': function (a, arg) { JOKEWEB.render(view, a, arg); },
    'rutas': function (a) { RUTAVIEW.render(view, a); },
    'caminos': function (a) { RUTAVIEW.render(view, a); },
    'camino': function (a, arg) { RUTAVIEW.renderRuta(arg, view, a); },
    'ruta': function (a, arg) { RUTAVIEW.renderRuta(arg, view, a); },
    'bibliografia': function (a) { COURSE.renderBibliografia(view, a); },
    'ajustes': function (a) { A.renderAjustes(view, a); }
  };

  var NAV_KEYS = ['inicio', 'recorrido', 'curso', 'glosario', 'sesiones', 'creatividad', 'ideas', 'chistes', 'bits', 'personaje', 'textos', 'analisis', 'setlist', 'jokeweb', 'rutas', 'caminos', 'evolucion', 'estadisticas', 'bibliografia', 'ajustes'];

  function route() {
    var hash = window.location.hash.replace(/^#\/?/, '') || 'inicio';
    var parts = hash.split('/');
    var name = parts[0] || 'inicio';
    var arg = parts[1] || '';
    var fn = ROUTES[name] || ROUTES['inicio'];
    actions.innerHTML = '';
    view.scrollTop = 0;
    window.scrollTo(0, 0);
    fn(actions, arg);
    document.querySelectorAll('[data-nav]').forEach(function (link) {
      var active = link.getAttribute('data-nav') === name;
      link.classList.toggle('active', active);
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
  }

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

  /* ================= Inicio ================= */
  A.renderInicio = function (viewEl, actionsEl) {
    var st = STORE.stats();
    var totalEj = RENDER.allExercises().length;
    var siguiente = window.DATA.sesiones.find(function (s) { return !STORE.isSesionDone(s.id); }) || window.DATA.sesiones[0];
    var idx = window.DATA.sesiones.indexOf(siguiente);
    var sinResponder = window.DATA.creatividad.filter(function (ex) { return !(STORE.getEx(ex.id).respuestas || []).length; });
    var recomendado = sinResponder.length ? sinResponder[Math.floor(Math.random() * sinResponder.length)] : window.DATA.creatividad[Math.floor(Math.random() * window.DATA.creatividad.length)];
    var pct = Math.round(((st.modulosLeidos + st.sesionesHechas) / (window.DATA.modulos.length + window.DATA.sesiones.length)) * 100);
    var car = window.CARRERA ? window.CARRERA.nivelDe(st.xp || 0) : null;
    var nivG = window.CARRERA ? window.CARRERA.nivelGlobal(st) : { pct: pct, nombre: '' };
    var aj = STORE.data.ajustes;
    var cant = aj.objetivoCant || 10;
    var hecho = aj.objetivoTipo === 'ejercicios' ? (st.hoy.ej || 0) : (st.hoy.min || 0);
    var pctObj = Math.min(100, Math.round((hecho / cant) * 100));
    var mision = STORE.getMision();
    var ultimo = STORE.data.ultimo;
    var objetivoPista = aj.objetivoTipo === 'ejercicios'
      ? hecho + ' de ' + cant + ' ejercicio(s) con respuesta hoy'
      : hecho + ' de ' + cant + ' min con temporizador hoy';

    viewEl.innerHTML =
      '<header class="page-head"><p class="page-kicker">Bienvenida' +
      (nivG.nombre ? ' \u00b7 Nivel de formaci\u00f3n: <strong>' + nivG.nombre + '</strong> (' + nivG.pct + ' % del programa)' : '') + '</p>' +
      '<h2>Tu laboratorio de escritura de stand-up</h2>' +
      (car ? '<p class="page-sub carrera-linea"><span class="carrera-emoji">' + car.emoji + '</span> <strong>' + car.nombre + '</strong> \u00b7 ' + car.xp + ' XP \u00b7 nivel ' + (car.i + 1) + ' de ' + window.CARRERA.NIVELES.length + ' de la carrera. Todo funciona en local, sin cuentas ni servidores: lo que escribas se queda en este navegador y sobrevive al reinicio.</p>'
           : '<p class="page-sub">Todo funciona en local, sin cuentas ni servidores: lo que escribas se queda en este navegador y sobrevive al reinicio.</p>') + '</header>' +
      '<section class="home-progress"><div class="progress-label"><span>Progreso general del programa</span><span>' + pct + ' %</span></div>' +
      '<div class="progress-track"><div class="progress-fill" style="width:' + pct + '%"></div></div>' +
      '<p class="muted">' + st.numRespuestas + ' respuestas guardadas \u00b7 ' + st.ejercicios + ' de ' + totalEj + ' ejercicios trabajados \u00b7 ' + st.sesionesHechas + '/' + window.DATA.sesiones.length + ' sesiones</p></section>' +
      '<section class="section escribir-hoy"><h3>\uD83C\uDFA4 Escribe hoy</h3><div class="section-body">' +
      '<div class="objetivo-row">' +
      '<div class="objetivo-config no-print">' +
      '<label>Objetivo diario <select id="obj-tipo"><option value="min"' + (aj.objetivoTipo === 'min' ? ' selected' : '') + '>minutos de escritura</option><option value="ejercicios"' + (aj.objetivoTipo === 'ejercicios' ? ' selected' : '') + '>ejercicios</option></select></label>' +
      '<label>cantidad <input id="obj-cant" type="number" min="1" max="500" value="' + cant + '"></label>' +
      '</div>' +
      '<span class="chip" id="obj-estado">' + objetivoPista + '</span>' +
      '</div>' +
      '<div class="progress-track"><div class="progress-fill" style="width:' + pctObj + '%"></div></div>' +
      '<div class="nb-actions" style="margin-top:10px">' +
      '<button type="button" class="btn" data-sorprendeme>\uD83C\uDFA4 Sorpr\u00e9ndeme: ejercicio aleatorio + 5 min de reloj</button>' +
      '<span class="muted">La constancia vale m\u00e1s que la inspiraci\u00f3n: marca tus d\u00edas en la <a href="#/evolucion">cadena de pr\u00e1ctica</a>.</span>' +
      '</div>' +
      '</div></section>' +
      '<div class="home-cards">' +
      (ultimo ? '<article class="home-card"><h3>Contin\u00faa donde lo dejaste</h3>' +
      '<p><strong>' + UTIL.esc(ultimo.titulo || '') + '</strong><br><span class="muted">' + UTIL.fmtDate(ultimo.fecha) + '</span></p>' +
      '<a class="btn btn-ghost" href="' + UTIL.esc(ultimo.ref || '#/inicio') + '">Abrir</a></article>' : '') +
      '<article class="home-card"><h3>Continuar</h3>' +
      '<p>Sesi\u00f3n ' + (idx + 1) + ': <strong>' + UTIL.esc(siguiente.titulo) + '</strong> (' + UTIL.esc(siguiente.duracion) + ')</p>' +
      '<a class="btn" href="#/sesion/' + siguiente.id + '">Abrir la sesi\u00f3n</a></article>' +
      '<article class="home-card"><h3>Ejercicio recomendado</h3>' +
      '<p><strong>' + UTIL.esc(recomendado.titulo) + '</strong><br>' + UTIL.esc(recomendado.cat) + ' \u00b7 ' + UTIL.esc(recomendado.nivel) + ' \u00b7 ' + UTIL.esc(recomendado.duracion) + '</p>' +
      '<a class="btn btn-ghost" href="#/creatividad">Ir a creatividad</a></article>' +
      (function () {
        var activa = (STORE.rutasActivas ? STORE.rutasActivas() : []).map(function (id2) {
          return (window.RUTAS || []).find(function (r) { return r.id === id2; });
        }).filter(Boolean)[0];
        if (!activa) return '';
        var done = (STORE.data.rutas && STORE.data.rutas[activa.id]) || [];
        var np = activa.pasos.filter(function (p) { return done.indexOf(p.k) < 0; })[0];
        if (!np) return '';
        return '<article class="home-card"><h3>' + activa.emoji + ' Tu camino: ' + UTIL.esc(activa.titulo) + '</h3>' +
          '<p>Siguiente paso: <strong>' + UTIL.esc(np.titulo) + '</strong></p>' +
          '<a class="btn" href="' + (np.tipo === 'Herramienta' ? '#/' + np.ref : '#/modulo/' + np.ref) + '">Ir al paso</a></article>';
      })() +
      '<article class="home-card"><h3>Acceso r\u00e1pido al cuaderno</h3>' +
      '<p>' + st.ideas + ' ideas \u00b7 ' + st.chistes + ' chistes \u00b7 ' + st.bits + ' bits<br>' + st.textos + ' textos \u00b7 ' + st.sets + ' sets</p>' +
      '<a class="btn btn-ghost" href="#/ideas">Abrir banco de ideas</a></article>' +
      '</div>' +
      '<section class="section mision-semanal"><h3>\uD83C\uDFAF Misi\u00f3n semanal \u00b7 ' + UTIL.esc(mision.semana || '') + '</h3><div class="section-body">' +
      mision.pasos.map(function (p, i) {
        return '<label class="mision-paso' + (p.done ? ' done' : '') + '"><input type="checkbox" data-mision="' + i + '"' + (p.done ? ' checked' : '') + '> <span><strong>' + UTIL.esc(p.t) + '</strong> <em class="muted">' + UTIL.esc(p.pista || '') + '</em></span></label>';
      }).join('') +
      '<p class="muted">Se renuevan cada semana y se generan con tus propios temas. Cada paso completado: +10 XP.</p>' +
      '</div></section>' +
      (window.NANARD ? '<section class=\"section nav-guia\"><h3>\uD83E\uDDBE \u00bfC\u00f3mo se organiza el taller?</h3><div class=\"section-body\">' +
      '<button type=\"button\" class=\"btn btn-ghost\" data-tour-nanard>🧾 Presentación del taller por Nanard</button>' +
      '<details class=\"nav-guia-det\"><summary>Cuatro formas de trabajar (y cuándo usar cada una)</summary>' +
      '<dl class=\"nav-guia-lista\">' +
      '<dt><a href=\"#/curso\">Aprender con el curso (módulos → lecciones → ejercicios)</a></dt><dd>El programa completo en 20 módulos y 4 fases. Cada módulo se ve en dos partes: primero sus <strong>lecciones teóricas</strong> (lectura) y después sus <strong>ejercicios prácticos</strong>; cada lección enlaza sus ejercicios y cada ejercicio indica su lección. Es el camino para <strong>aprender un tema de fondo</strong>.</dd>' +
      '<dt><a href=\"#/rutas\">Caminos: seguir uno o varios recorridos</a></dt><dd>Los caminos combinan módulos y herramientas en recorridos con hitos (desde cero, primer mic, por hilos, rescate). Puedes <strong>seguir uno o varios a la vez</strong> con el botón «+ Seguir este camino»; su progreso aparece en <a href=\"#/recorrido\">Mi recorrido</a> y en la tarjeta «Tu camino» de arriba.</dd>' +
      '<dt><a href=\"#/creatividad\">Ejercicios libres</a></dt><dd>62 ejercicios cortos de creatividad sin orden obligatorio, con generador aleatorio (o el botón 🎤 Sorpréndeme de arriba). Es el camino para <strong>calentar o escribir sin plan</strong>.</dd>' +
      '<dt>Descubrimiento libre y buscador</dt><dd>Puedes leer el curso, el <a href=\"#/glosario\">glosario</a> o la <a href=\"#/bibliografia\">bibliografía</a> sin seguir ningún orden. Para un punto preciso, pulsa <strong>Ctrl/Cmd + K</strong> y escribe una <strong>frase completa</strong> (secuencia de palabras exacta): busca en tu material y en todo el curso, sin acentos.</dd>' +
      '</dl>' +
      '<p class=\"muted\">Regla de Nanard: si quieres aprender, curso o camino; si quieres escribir, ejercicio libre; si quieres consultar, el buscador. Todo lo que escribes acaba en el cuaderno, reutilizable en chistes, bits, textos y set lists.</p>' +
      '</details></div></section>' : '') +
      (function () {
        var sugs = window.NANARD ? window.NANARD.sugerencias() : [];
        if (!sugs.length) return '';
        return '<section class="section nanard-sugerencias"><h3>\uD83E\uDDBE Sugerencias de Nanard: tu material, ahora mismo</h3><div class="section-body"><ul>' +
          sugs.map(function (s) { return '<li>' + UTIL.esc(s) + '</li>'; }).join('') + '</ul></div></section>';
      })() +
      '<section class="section"><h3>Por d\u00f3nde empezar</h3><div class="section-body">' +
      '<ol><li>Lee <a href="#/recorrido">el recorrido</a> y elige si sigues el programa guiado o un <a href="#/rutas">camino</a> (puedes seguir varios).</li>' +
      '<li>Estudia los <a href="#/curso">m\u00f3dulos</a> a tu ritmo: cada lecci\u00f3n enlaza sus ejercicios asociados, y cada ejercicio indica su lecci\u00f3n.</li>' +
      '<li>Si prefieres calentar, haz un <a href="#/creatividad">ejercicio libre de creatividad</a> o pulsa Sorpr\u00e9ndeme.</li>' +
      '<li>Para consultar un tema concreto (un t\u00e9rmino, un m\u00f3dulo, un ejercicio), usa el <strong>buscador</strong> (Ctrl/Cmd + K).</li>' +
      '<li>Anota absolutamente todo en el <a href="#/ideas">banco de ideas</a>: la materia prima se pierde si no se captura.</li>' +
      '<li>Antes de escribir en serio, exporta una <a href="#/ajustes">copia JSON</a> de seguridad.</li></ol>' +
      '</div></section>';

    var tourBtn = viewEl.querySelector('[data-tour-nanard]');
    if (tourBtn) tourBtn.addEventListener('click', function () { showTourNanard(); });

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
    viewEl.querySelectorAll('[data-mision]').forEach(function (cb) {
      cb.addEventListener('change', function () {
        STORE.toggleMisionPaso(parseInt(this.getAttribute('data-mision'), 10));
        A.renderInicio(viewEl, actionsEl);
      });
    });

    EXPORTER.mount(actionsEl, { type: 'progreso', titulo: 'Resumen de progreso' });
  };
  /* ================= Ajustes y exportación ================= */
  A.renderAjustes = function (viewEl, actionsEl) {
    viewEl.innerHTML =
      '<header class="page-head"><p class="page-kicker">Datos</p><h2>Ajustes y exportación</h2>' +
      '<p class="page-sub">Tus datos viven solo en este navegador (clave "sw:data" de localStorage). Exporta copias JSON con regularidad: si borras el historial del navegador, borras el taller.</p></header>' +
      '<section class="section"><h3>Mi perfil</h3><div class="section-body">' +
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
      '<section class="section"><h3>Copias de seguridad JSON</h3><div class="section-body">' +
      '<p>La copia incluye todo: respuestas de ejercicios, ideas, chistes, bits, textos con sus versiones, personas escénicas, sets, progreso y favoritos.</p>' +
      '<div class="nb-actions">' +
      '<button type="button" class="btn" data-export-json>⬇ Exportar copia JSON</button>' +
      '<label class="btn btn-ghost" style="cursor:pointer">⬆ Importar copia JSON' +
      '<input type="file" id="import-file" accept=".json,application/json" hidden></label>' +
      '</div>' +
      '<div class="form-grid" style="margin-top:8px">' +
      '<label>Modo de importación<select id="import-mode">' +
      '<option value="merge">Fusionar (añade lo nuevo, evita duplicados)</option>' +
      '<option value="replace">Reemplazar (borra lo actual)</option>' +
      '</select></label>' +
      '</div>' +
      '<p class="muted" id="import-info"></p>' +
      '</div></section>' +
      '<section class="section"><h3>Perfil portátil (.nrd)</h3><div class="section-body">' +
      '<p>Un archivo <code>.nrd</code> lleva TODO el taller dentro y puede ir protegido con una frase contraseña (cifrado simple, ideal para compartirlo o guardarlo en la nube sin dejarlo en claro). Para abrirlo, impórtalo en cualquier navegador con esta misma app.</p>' +
      '<div class="nb-actions">' +
      '<button type="button" class="btn" data-export-nrd>⬇ Exportar perfil .nrd</button>' +
      '<label class="btn btn-ghost" style="cursor:pointer">⬆ Abrir perfil .nrd' +
      '<input type="file" id="import-nrd" accept=".nrd,.json,application/json" hidden></label>' +
      '</div>' +
      '<p class="muted">Si pusiste frase contraseña al exportar, te la pedirá al abrir. Sin frase, el archivo es legible como JSON normal.</p>' +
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
      '<section class="section"><h3>Exportación PDF</h3><div class="section-body"><div class="nb-actions">' +
      '<button type="button" class="btn btn-ghost" data-pdf-cuaderno>PDF: cuaderno completo</button>' +
      '<button type="button" class="btn btn-ghost" data-pdf-sets>PDF: mis sets</button>' +
      '<button type="button" class="btn btn-ghost" data-pdf-creatividad>PDF: enunciados de creatividad</button>' +
      '</div>' +
      '<p class="muted">Cada módulo, sesión, ejercicio, texto y tu ficha de personaje tienen su propio botón "Exportar / Guardar como PDF" en la barra superior de su página.</p>' +
      '</div></section>' +
      '<section class="section"><h3>Cómo funciona el guardado</h3><div class="section-body">' +
      '<ul>' +
      '<li>Guardado automático con retardo de ~0,6 s después de cada cambio; el indicador de la barra superior muestra "Guardando…"/"Guardado".</li>' +
      '<li>Los borradores de ejercicios también se guardan: si cierras la página a mitad, el borrador reaparece.</li>' +
      '<li>Los datos sobreviven a recargar la página, cerrar el navegador y reiniciar el equipo (mientras no borres los datos del sitio).</li>' +
      '<li><strong>Limitación honesta:</strong> si abres la app por file://, algunos navegadores (Chrome/Edge) aíslan localStorage por archivo y pueden borrarlo al vaciar datos de navegación. Para máxima seguridad, sirve la carpeta con <code>python3 -m http.server</code> (ver README) y exporta copias JSON con frecuencia.</li>' +
      '</ul></div></section>' +
      '<section class="section zona-peligro"><h3>Zona delicada</h3><div class="section-body">' +
      '<button type="button" class="btn btn-danger" data-reset>Borrar todos mis datos</button>' +
      '<p class="muted">Pide doble confirmación. Exporta antes si no estás seguro.</p>' +
      '</div></section>';

    viewEl.querySelector('[data-perfil-save]').addEventListener('click', function () {
      var nom = viewEl.querySelector('#perfil-nombre').value.trim();
      STORE.guardarPerfil(nom);
      UTIL.toast(nom ? 'Perfil guardado: hola, ' + nom + '.' : 'Perfil guardado.');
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
      var blob = new Blob([STORE.exportNRD(frase)], { type: 'application/json' });
      var url = URL.createObjectURL(blob);
      var a = document.createElement('a');
      a.href = url;
      var fecha = new Date().toISOString().slice(0, 10);
      a.download = 'taller-de-nanard-' + fecha + '.nrd';
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(function () { URL.revokeObjectURL(url); }, 2000);
      UTIL.toast(frase ? 'Perfil .nrd cifrado descargado. No pierdas la frase.' : 'Perfil .nrd descargado.');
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
          r = STORE.importNRD(texto, frase);
          if (!r.ok) { info.textContent = r.error; UTIL.toast(r.error, 'err'); return; }
          var modo = viewEl.querySelector('#import-mode').value;
          aplicarImport(r.json, modo, info);
        } else {
          var modo2 = viewEl.querySelector('#import-mode').value;
          aplicarImport(texto, modo2, info);
        }
      };
      reader.readAsText(file);
      nrdInput.value = '';
    });

    viewEl.querySelector('[data-export-json]').addEventListener('click', function () {
      var blob = new Blob([STORE.exportJSON()], { type: 'application/json' });
      var url = URL.createObjectURL(blob);
      var a = document.createElement('a');
      a.href = url;
      var fecha = new Date().toISOString().slice(0, 10);
      a.download = 'taller-standup-copia-' + fecha + '.json';
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(function () { URL.revokeObjectURL(url); }, 2000);
      UTIL.toast('Copia JSON descargada.');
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

    var fileInput = viewEl.querySelector('#import-file');
    fileInput.addEventListener('change', function () {
      var file = fileInput.files[0];
      if (!file) return;
      var reader = new FileReader();
      reader.onload = function () {
        var texto = String(reader.result);
        var v = STORE.validateJSON(texto);
        var info = viewEl.querySelector('#import-info');
        if (!v.ok) {
          info.textContent = '❌ ' + v.error;
          UTIL.toast(v.error, 'err');
          return;
        }
        var modo = viewEl.querySelector('#import-mode').value;
        var r = v.resumen;
        var msg = 'Copia válida: ' + r.ideas + ' ideas, ' + r.chistes + ' chistes, ' + r.bits + ' bits, ' + r.textos + ' textos, ' + r.ejercicios + ' ejercicios con datos. ';
        if (modo === 'replace' && !window.confirm(msg + 'Se REEMPLAZARÁ todo tu contenido actual. ¿Continuar?')) return;
        if (modo === 'merge' && !window.confirm(msg + 'Se fusionará con tu contenido actual evitando duplicados. ¿Continuar?')) return;
        var res = STORE.importJSON(texto, modo);
        if (res.ok) {
          UTIL.toast('Importación completada.');
          info.textContent = '✅ Importación completada (' + (modo === 'replace' ? 'reemplazo' : 'fusión') + ').';
          refreshProgress();
        } else {
          UTIL.toast(res.error, 'err');
          info.textContent = '❌ ' + res.error;
        }
      };
      reader.readAsText(file);
    });

    viewEl.querySelector('#tema-select').addEventListener('change', function () {
      STORE.data.ajustes.tema = this.value === 'oscuro' ? 'oscuro' : 'claro';
      STORE.scheduleSave();
      applyTema();
    });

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
      var s = String(text || '').replace(/\s+/g, ' ').trim();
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
      STORE.data.sets.forEach(function (it) {
        var blob = [it.titulo, it.notas].join(' · ') + ' ' + flatStrings(it.items, []).join(' · ');
        if (matcher(blob, words)) hits.push({ tipo: 'Set', pagina: '#/setlist', anchor: '', titulo: it.titulo, texto: blob });
      });
      STORE.data.setlists.forEach(function (it) {
        var blob = [it.titulo, it.notas].join(' · ') + ' ' + flatStrings(it.items, []).join(' · ');
        if (matcher(blob, words)) hits.push({ tipo: 'Set list', pagina: '#/setlist', anchor: '', titulo: it.titulo, texto: blob });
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
    document.addEventListener('keydown', function (e) {
      if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        if (panel.hidden) abrirPanel(); else panel.hidden = true;
      }
      if (e.key === 'Escape' && !panel.hidden) { panel.hidden = true; }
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
  A.init = function () {
    view = document.getElementById('view');
    actions = document.getElementById('view-actions');
    STORE.load();
    initSidebar();
    initTimerWidget();
    initModeToggle();
    initTemaToggle();
    initSearch();
    window.addEventListener('hashchange', route);
    route();
    refreshProgress();
    if (window.NANARD && window.NANARD.init) window.NANARD.init();
    if (!STORE.data.perfil.nombre && !hayContenido()) showOnboarding();
  };

  function showTourNanard() {
    var old = document.getElementById('tour-nanard');
    if (old) old.remove();
    var ov = document.createElement('div');
    ov.id = 'tour-nanard';
    ov.className = 'onboarding-overlay';
    var beret = window.NANARD ? NANARD.beretSVG(64) : '';
    ov.innerHTML =
      '<div class=\"onboarding-card onboarding-tour\">' +
      '<div class=\"onb-logo\">' + beret + '</div>' +
      '<p class=\"page-kicker\">Nanard te presenta el taller</p>' +
      '<h2>Cómo funciona todo esto</h2>' +
      '<dl class=\"tour-lista\">' +
      '<dt>📚 Aprender</dt><dd>El curso: 20 módulos en 4 fases. Cada módulo muestra sus <strong>lecciones teóricas</strong> y sus <strong>ejercicios</strong> (cada lección enlaza los suyos). Los módulos se combinan en <strong>caminos</strong> de aprendizaje; puedes seguir uno o varios a la vez.</dd>' +
      '<dt>📝 Cuaderno</dt><dd>La jerarquía de tu material: <strong>Idea → Chiste → Bit → Texto</strong>. Cada nivel se alimenta del anterior: en el editor de textos arrastras chistes y bits, eliges la persona escénica que narra y qué rasgos de su personalidad usas.</dd>' +
      '<dt>🔎 Herramientas</dt><dd><strong>Analizador</strong> (estructura con pastillas de colores; puedes importar textos de tu cuaderno), <strong>Set lists</strong> (orden del show con curva de energía y exportación con textos y remates en negrita), <strong>Joke Web</strong> (telaraña de asociaciones de Sally Holloway) y los <strong>caminos</strong>.</dd>' +
      '<dt>📈 Seguimiento</dt><dd>Mi recorrido, cadena de práctica, gráficas de evolución, estadísticas, XP con niveles y logros, diploma en PDF.</dd>' +
      '<dt>🔍 Buscador</dt><dd>Ctrl/Cmd + K: busca <strong>frases completas</strong> en tu material y en todo el curso, sin acentos. Cuanto más exacta la secuencia, mejores resultados.</dd>' +
      '</dl>' +
      '<p class=\"muted\">El menú lateral arranca cerrado y se despliega por secciones al entrar en cada parte. Todo se guarda en local: exporta copias en Ajustes.</p>' +
      '<button type=\"button\" class=\"btn\" id=\"tour-cerrar\">Entendido: a escribir</button>' +
      '</div>';
    document.body.appendChild(ov);
    ov.querySelector('#tour-cerrar').addEventListener('click', function () { ov.remove(); });
  }

  function hayContenido() {
    var d = STORE.data;
    return (d.ideas.length + d.chistes.length + d.bits.length + d.textos.length +
      Object.keys(d.ejercicios).length) > 0;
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
      '<p class="onb-txt">Un laboratorio local para escribir stand-up: 20 módulos, 8 sesiones guiadas, 90 ejercicios y un cuaderno con historial de versiones. Todo se guarda solo en este navegador.</p>' +
      '<label>¿Cómo te llama el escenario?<input id="onb-nombre" type="text" placeholder="Tu nombre o nombre artístico" maxlength="60"></label>' +
      '<p class="muted">Puedes dejarlo vacío y cambiarlo después en Ajustes. Nanard, tu compañero de taller, te irá dando consejos por el camino.</p>' +
      '<button type="button" class="btn" id="onb-empezar">Empezar a escribir</button>' +
      '</div>';
    document.body.appendChild(ov);
    var input = ov.querySelector('#onb-nombre');
    input.focus();
    function empezar() {
      STORE.guardarPerfil(input.value.trim());
      ov.remove();
      showTourNanard();
      UTIL.toast('Perfil creado. Bien al taller: empieza por Mi recorrido o pulsa 🎤 Sorpréndeme.');
    }
    ov.querySelector('#onb-empezar').addEventListener('click', empezar);
    input.addEventListener('keydown', function (e) { if (e.key === 'Enter') empezar(); });
  }

  window.APP = A;

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', A.init);
  } else {
    A.init();
  }
})();
