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
      if (lab) { lab.textContent = label ? label : 'Minuteur d’écriture'; lab.hidden = false; }
      if (window.STORE) STORE.addDiario(Math.round(seconds / 60), 0);
      clearInterval(timer.t);
      timerWidget().hidden = false;
      timerPaint();
      document.getElementById('timer-toggle').textContent = 'Pause';
      timer.t = setInterval(function () {
        if (!timer.running) return;
        timer.rest--;
        timerPaint();
        if (timer.rest <= 0) {
          clearInterval(timer.t);
          timer.running = false;
          UTIL.toast('Temps écoulé. Ton texte reste intact : révise et réécris quand tu veux.');
          document.getElementById('timer-time').textContent = '00:00';
        }
      }, 1000);
    }
  };

  function initTimerWidget() {
    document.getElementById('timer-toggle').addEventListener('click', function () {
      timer.running = !timer.running;
      this.textContent = timer.running ? 'Pause' : 'Reprendre';
    });
    document.getElementById('timer-stop').addEventListener('click', function () {
      clearInterval(timer.t);
      timer.running = false;
      timerWidget().hidden = true;
      UTIL.toast('Minuteur fermé. Les champs n’ont pas été modifiés.');
    });
  }

  /* ================= Tema claro / modo escenario ================= */
  function applyTema() {
    var tema = STORE.data.ajustes.tema || 'claro';
    document.body.classList.toggle('tema-oscuro', tema === 'oscuro');
    var btn = document.getElementById('btn-tema');
    if (btn) {
      btn.textContent = tema === 'oscuro' ? '\u2600\uFE0F' : '\uD83C\uDFAD';
      btn.title = tema === 'oscuro' ? 'Revenir au mode clair' : 'Mode scène (thème sombre)';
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
      UTIL.toast(STORE.data.ajustes.tema === 'oscuro' ? 'Mode scène : lumières baissées.' : 'Mode clair : lumières remontées.');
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
    'ideas': function (a) { NOTEBOOK.renderIdées(view, a); },
    'chistes': function (a, arg) { NOTEBOOK.renderBlagues(view, a, arg); },
    'bits': function (a, arg) { NOTEBOOK.renderBits(view, a, arg); },
    'escritos': function (a) { ESCRITOS.render(view, a); },
    'buddy': function (a) { BUDDY.render(view, a); },
    'personaje': function (a) { NOTEBOOK.renderPersonnage(view, a); },
    'textos': function (a, arg) { NOTEBOOK.renderTextes(view, a, arg); },
    'texto': function (a, arg) { NOTEBOOK.renderTexte(arg, view, a); },
    'evolucion': function (a) { PROGRESS.renderEvolucion(view, a); },
    'estadisticas': function (a) { STATS.render(view, a); },
    'respuestas': function (a) { PROGRESS.renderRespuestas(view, a); },
    'analisis': function () {
        UTIL.toast('🦫 Nanard : l’analyseur vit maintenant dans Mes textes. Ouvre ou crée un texte, sélectionne ce que tu veux et choisis la pastille.');
        window.location.hash = '#/textos';
      },
    'setlist': function () {
        UTIL.toast('🦫 Nanard : les set lists quittent l’atelier. Ton matériel rangé vit maintenant dans Mes bits (escalier + ponts) et dans Mes textes.');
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
      return '<details class="nav-grupo nav-camino"' + (abierto ? ' open' : '') + '><summary class="nav-sep"><a class="nav-camino-link" href="#/ruta/' + r.id + '" title="Voir le résumé du parcours">' + r.emoji + ' Camino: ' + UTIL.esc(r.titulo) + '</a>' +
        ' <span class="chip nav-camino-pct">' + pct + ' %</span></summary><ul>' +
        r.pasos.map(function (p) {
          var link = p.tipo === 'Herramienta' ? '#/' + p.ref : '#/modulo/' + p.ref;
          var on = done.indexOf(p.k) >= 0 || (p.tipo !== 'Herramienta' && p.ref && STORE.isModuloDone(p.ref));
          var activo = ('#/' + hash) === link || ('#' + hash) === link;
          return '<li><a href="' + link + '"' + (activo ? ' class="active"' : '') + '>' + (on ? '<span class="nav-paso-tick">✓</span> ' : '<span class="nav-paso-dot">·</span> ') + UTIL.esc(p.titulo) + '</a></li>';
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
    UTIL.toast('🦫 Nanard : ' + tips[Math.floor(Math.random() * tips.length)]);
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
      ['Choisis une idée du <a href="#/ideas">banc d’idées</a> (ou capture-en une nouvelle : sujet + observation + opinion).'],
      ['Écris UNE chute pour cette idée. Une seule, mais concrète.'],
      ['Si ça coule, ajoute un tag (deuxième chute).']
    ], aviso: '5 minutes ne suffisent pas pour étudier un module : elles servent à capturer du matériel. Écrire une ligne honnête vaut plus que lire trois leçons.' },
    10: { plan: [
      ['Un <a href="#/creatividad">exercice de créativité</a> (ou appuie sur Surprends-moi) avec le minuteur de 5 min.'],
      ['Garde le meilleur de l’exercice comme idée ou blague dans le cahier.'],
      ['Lis à voix haute ce que tu as écrit, deux fois.']
    ], aviso: '10 minutes suffisent pour un exercice complet, pas pour leçon + exercice de module : choisis l’un des deux.' },
    20: { plan: [
      ['Ouvre ton module du <a href="#/curso">cours</a> et étudie UNE leçon (déplie-la et marque-la comme étudiée).'],
      ['Fais UN de ses exercices associés (le lien est juste sous la leçon).'],
      ['Garde le résultat dans le cahier avec des étiquettes.']
    ], aviso: '20 minutes : une leçon et un exercice, pas plus. Les modules se valident avec de la constance, pas avec des marathons.' },
    30: { plan: [
      ['Écris ou réécris un bit pendant 15 min (un de la <a href="#/bits">bibliothèque</a> ou un nouveau).'],
      ['Lis-le à voix haute avec le minuteur : 10 min.'],
      ['5 min de notes : quelle phrase a atterri, laquelle est de trop.']
    ], aviso: '30 minutes, c’est le bloc minimal pour un vrai bit. Si tu n’as pas écrit depuis des jours, commence ici et pas par lire de la théorie.' },
    60: { plan: [
      ['Fais une <a href="#/curso">séance guidée</a> complète (ou deux leçons + exercices de ton module).'],
      ['Analyse ce qui s’est passé avec l’<a href="#/analisis">analyseur de textes</a> (15 min).'],
      ['Ferme en exportant une copie et marque ton jour dans la <a href="#/evolucion">chaîne de pratique</a>.']
    ], aviso: 'Une heure, c’est une séance complète d’atelier : entre avec de l’eau et sors avec du matériel gardé. Nanard relit ton cahier à la fin.' }
  };
  A.PLANES_TIEMPO = PLANES_TIEMPO;

  /* Barras de progreso del nivel: formacion completa y carrera (XP). */
  function barraNivelHTML(car, nivG) {
    var out = '';
    if (nivG && nivG.nombre) {
      out += '<div class="nivel-bar nivel-bar-form" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' + nivG.pct + '"><div class="nivel-bar-fill" style="width:' + nivG.pct + '%"></div></div>' +
        '<p class="muted nivel-bar-leyenda">Niveau de formation : <strong>' + UTIL.esc(nivG.nombre) + '</strong> · ' + nivG.pct + ' % du programme terminé.</p>';
    }
    if (car && car.siguiente) {
      out += '<div class="nivel-bar" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' + car.pct + '"><div class="nivel-bar-fill" style="width:' + car.pct + '%"></div></div>' +
        '<p class="muted nivel-bar-leyenda">' + car.emoji + ' <strong>' + UTIL.esc(car.nombre) + '</strong>: ' + car.pct + ' % du parcours vers ' + UTIL.esc(car.siguiente.nombre) + ' (' + car.siguiente.min + ' XP · il te manque ' + (car.siguiente.min - car.xp) + ').</p>';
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
      '<header class="page-head"><p class="page-kicker">Bienvenue' +
      (nivG.nombre ? ' · Niveau de formation : <strong>' + nivG.nombre + '</strong>' : '') + '</p>' +
      '<h2>Ton laboratoire d’écriture de stand-up</h2>' +
      (car ? '<p class="page-sub carrera-linea"><span class="carrera-emoji">' + car.emoji + '</span> <strong>' + car.nombre + '</strong> · ' + car.xp + ' XP · niveau ' + (car.i + 1) + ' de ' + window.CARRERA.NIVELES.length + ' de la progression. Tout fonctionne en local, sans serveurs : ce que tu écris reste dans ce navigateur.</p>'
           : '<p class="page-sub">Tout fonctionne en local, sans serveurs : ce que tu écris reste dans ce navigateur et survit au redémarrage.</p>') +
      barraNivelHTML(car, nivG) + '</header>' +

      /* 1) Presentación de la aplicación y sus funcionalidades */
      (window.NANARD ? '<section class="section home-presentacion">' +
      '<details class="nav-guia-det"><summary>📁 Présentation et résumé de l’atelier</summary>' +
      '<p>Nanard, ton camarade d’atelier (celui au béret kaki), t’a présenté l’atelier à ton arrivée avec sa visite guidée ; tu peux la refaire quand tu veux depuis <a href="#/ajustes">Réglages</a>.</p>' +
      '<div class="nb-actions"><a class="btn btn-ghost" href="#/curso">Feuillette les cours de ton côté</a></div>' +
      '<p class="muted">L’atelier a quatre parties : <strong>Apprendre</strong> (parcours et cours de 22 modules avec leçons et exercices), <strong>Cahier</strong> (personnages, idées → blagues → bits → textes, avec étiquettes réutilisables), <strong>Outils</strong> (analyseur, Joke Web, Comedy Buddy et salle de <strong>Répétition</strong> avec téléprompteur) et <strong>Suivi</strong> (évolution, statistiques, progression). Tes données sont enregistrées chiffrées dans ce navigateur ; ton profil et ton mot de passe local se créent à ta première arrivée ou dans Réglages.</p>' +

      /* Sumario del taller dentro de la presentacion (sin duplicar seccion) */
      '<dl class="nav-guia-lista">' +
      '<dt><a href="#/rutas">Parcours (première halte)</a></dt><dd>Des trajets avec jalons : depuis zéro, premier mic, fils de Pugliese, sauvetage. Suis-en un ou plusieurs à la fois ; quand tu en suis un, son nom apparaît dans le menu avec ses pas et Nanard te prévient.</dd>' +
      '<dt><a href="#/curso">Cours : modules + séances</a></dt><dd>Chaque module = <strong>leçons théoriques</strong> (dépliables, avec leurs exercices à faire sur place) + <strong>exercices pratiques</strong>. En haut se trouve une <strong>recherche de sujets</strong> pour consulter n’importe quel sujet ; les séances guidées vivent ici aussi.</dd>' +
      '<dt><a href="#/creatividad">Créativité quotidienne</a></dt><dd>Exercices courts en cards avec recherche et filtres (en attente, faits, favoris) pour t’échauffer ou écrire sans plan.</dd>' +
      '<dt><a href="#/ideas">Cahier : idées → blagues → bits → textes</a></dt><dd>La hiérarchie de ton matériel. Chaque niveau se nourrit du précédent et les étiquettes sont réutilisables dans tout le cahier.</dd>' +
      '<dt><a href="#/analisis">Outils</a></dt><dd>Analyseur de textes, Joke Web (toile de Sally Holloway), Comedy Buddy, Recherche (Ctrl/Cmd + K) et exportation PDF de chaque page.</dd>' +
      '<dt><a href="#/ensayo">Répétition</a></dt><dd>Téléprompteur avec vitesse réglable et enregistrement direct, mémorisation par masquage progressif des mots et prises enregistrées comparables (A/B).</dd>' +
      '<dt><a href="#/evolucion">Suivi</a></dt><dd>Mon évolution, statistiques, XP avec niveaux et succès, bibliographie.</dd>' +
      '</dl>' +
      '<p class="muted">Règle de Nanard : pour apprendre, parcours ou cours ; pour écrire, un plan de temps ci-dessous ou un exercice libre ; pour consulter, la recherche de sujets des Cours (ou Ctrl/Cmd + K, phrases complètes).</p>' +
      '</details></section>' : '') +

      /* 3) Propuesta para empezar a escribir, según el tiempo disponible */
      '<section class="section escribir-hoy"><h3>🎤 Combien de temps as-tu, là, maintenant ?</h3><div class="section-body">' +
      '<div class="tiempos-row no-print">' +
      [5, 10, 20, 30, 60].map(function (mm) {
        return '<button type="button" class="btn btn-ghost btn-tiempo" data-tiempo="' + mm + '">' + mm + ' min</button>';
      }).join('') +
      '</div>' +
      '<div id="plan-tiempo" class="plan-tiempo"><p class="muted">Choisis ton temps et Nanard te propose un plan concret (et te prévient si c’est trop peu pour ce que tu veux faire).</p></div>' +
      '<div class="objetivo-row no-print">' +
      '<div class="objetivo-config">' +
      '<label>Objectif quotidien <select id="obj-tipo"><option value="min"' + (aj.objetivoTipo === 'min' ? ' selected' : '') + '>minutes d’écriture</option><option value="ejercicios"' + (aj.objetivoTipo === 'ejercicios' ? ' selected' : '') + '>exercices</option></select></label>' +
      '<label>quantité <input id="obj-cant" type="number" min="1" max="500" value="' + cant + '"></label>' +
      '</div>' +
      '<span class="chip" id="obj-estado">' + (aj.objetivoTipo === 'ejercicios' ? hecho + ' de ' + cant + ' exercice(s) avec réponse aujourd’hui' : hecho + ' de ' + cant + ' min au minuteur aujourd’hui') + '</span>' +
      '</div>' +
      '<div class="progress-track"><div class="progress-fill" style="width:' + pctObj + '%"></div></div>' +
      '<div class="nb-actions no-print" style="margin-top:10px">' +
      '<button type="button" class="btn" data-sorprendeme>🎤 Surprends-moi : exercice aléatoire + 5 min de chrono</button>' +
      '<span class="muted">La constance vaut plus que l’inspiration : marque tes jours dans la <a href="#/evolucion">chaîne de pratique</a>.</span>' +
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
          if (np) return '<article class="home-card"><h3>' + activa.emoji + ' Ton parcours : ' + UTIL.esc(activa.titulo) + '</h3>' +
            '<p>Prochaine étape : <strong>' + UTIL.esc(np.titulo) + '</strong></p>' +
            '<a class="btn" href="' + (np.tipo === 'Herramienta' ? '#/' + np.ref : '#/modulo/' + np.ref) + '">Aller à l’étape</a></article>';
        }
        if (ultimo) return '<article class="home-card"><h3>Continue où tu t’es arrêté</h3>' +
          '<p><strong>' + UTIL.esc(ultimo.titulo || '') + '</strong><br><span class="muted">' + UTIL.fmtDate(ultimo.fecha) + '</span></p>' +
          '<a class="btn" href="' + UTIL.esc(ultimo.ref || '#/inicio') + '">Ouvrir</a></article>';
        return '';
      })() +
      '<article class="home-card"><h3>Exercice recommandé</h3>' +
      '<p><strong>' + UTIL.esc(recomendado.titulo) + '</strong><br>' + UTIL.esc(recomendado.cat) + ' \u00b7 ' + UTIL.esc(recomendado.nivel) + ' \u00b7 ' + UTIL.esc(recomendado.duracion) + '</p>' +
      '<a class="btn btn-ghost" href="#/creatividad">Aller à la créativité</a></article>' +
      '<article class="home-card"><h3>Accès rapide au cahier</h3>' +
      '<p>' + st.ideas + ' idées · ' + st.chistes + ' blagues · ' + st.bits + ' bits<br>' + st.textos + ' textes · ' + st.sets + ' sets</p>' +
      '<a class="btn btn-ghost" href="#/ideas">Ouvrir le cahier</a></article>' +
      '</div>' +


      /* 4) Sugerencias de Nanard sobre el material */
      (function () {
        var sugs = window.NANARD ? window.NANARD.sugerencias() : [];
        if (!sugs.length) return '';
        return '<section class="section nanard-sugerencias"><h3>🦫 Suggestions de Nanard : ton matériel, maintenant</h3><div class="section-body"><ul>' +
          sugs.map(function (s2) { return '<li>' + UTIL.esc(s2) + '</li>'; }).join('') + '</ul></div></section>';
      })() +
      '<section class="section home-progress-mini"><div class="progress-label"><span>Progression générale du programme</span><span>' + pct + ' %</span></div>' +
      '<div class="progress-track"><div class="progress-fill" style="width:' + pct + '%"></div></div>' +
      '<p class="muted">' + st.numRespuestas + ' réponses enregistrées · ' + st.ejercicios + ' de ' + totalEj + ' exercices travaillés · ' + st.sesionesHechas + '/' + window.DATA.sesiones.length + ' séances</p></section>';


    viewEl.querySelectorAll('[data-tiempo]').forEach(function (b) {
      b.addEventListener('click', function () {
        var mm = parseInt(this.getAttribute('data-tiempo'), 10);
        var plan = PLANES_TIEMPO[mm];
        viewEl.querySelectorAll('.btn-tiempo').forEach(function (x) { x.classList.remove('on'); });
        this.classList.add('on');
        viewEl.querySelector('#plan-tiempo').innerHTML =
          '<h4>Plan de ' + mm + ' minutes</h4><ol>' + plan.plan.map(function (paso) { return '<li>' + paso[0] + '</li>'; }).join('') + '</ol>' +
          '<p class="plan-aviso">' + plan.aviso + '</p>';
        UTIL.toast('🦫 Nanard : ' + (mm <= 10 ? 'peu de temps, capture du matériel : une idée ou une chute. Surtout pas de lecture de théorie.' : mm <= 20 ? 'une leçon et un exercice. Moins c’est plus si tu écris vraiment.' : 'bon bloc : commence par écrire, termine en gardant tout.'));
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

    EXPORTER.mount(actionsEl, { type: 'progreso', titulo: 'Résumé de progression' });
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
      '<header class="page-head"><p class="page-kicker">Données</p><h2>Réglages et exportation</h2>' +
      '<p class="page-sub">Tes données vivent seulement dans ce navigateur (clé « sw:data » du localStorage). Exporte des copies .nrd régulièrement : si tu supprimes l’historique du navigateur, tu supprimes l’atelier.</p></header>' +
      '<section class="section"><h3>Mon profil</h3><div class="section-body">' +
      '<p class="perfil-actual">' + (STORE.data.perfil.nombre ? 'Profil actuel : <strong>' + UTIL.esc(STORE.data.perfil.nombre) + '</strong>' + (STORE.data.perfil.passHash ? ' · <span class="chip">cadenas actif</span>' : ' · <span class="chip">sans cadenas</span>') : 'Pas encore de profil : écris ton nom et enregistre.') + '</p>' +
      '<div class="form-grid">' +
      '<label>Nom de comédien<input id="perfil-nombre" type="text" maxlength="60" value="' + UTIL.esc(STORE.data.perfil.nombre || '') + '" placeholder="Ton nom ou nom de scène"></label>' +
      '<label>Conseiller Nanard<select id="nanard-select">' +
      '<option value="on"' + ((STORE.data.ajustes.nanard || 'on') !== 'off' ? ' selected' : '') + '>Actif (conseils par page)</option>' +
      '<option value="off"' + ((STORE.data.ajustes.nanard || 'on') === 'off' ? ' selected' : '') + '>Silencieux</option>' +
      '</select></label>' +
      '</div>' +
      '<div class="nb-actions"><button type="button" class="btn" data-perfil-save>Enregistrer le profil</button></div>' +
      '<p class="muted">Le profil voyage dans tes copies : en l’exportant comme fichier .nrd, tu peux ouvrir l’atelier dans un autre navigateur avec ton nom, tes textes et ta progression.</p>' +
      '</div></section>' +
      '<section class="section"><h3>Mot de passe et cadenas</h3><div class="section-body">' +
      '<p class="perfil-actual" id="pass-estado">' + (STORE.data.perfil.passHash
        ? '🔒 Cadenas actif : tes données sont enregistrées chiffrées (AES-256-GCM) et demandent le mot de passe à l’ouverture de l’atelier.'
        : '🔓 Sans cadenas : tes données sont enregistrées en clair dans ce navigateur. Mets un mot de passe pour les chiffrer.') + '</p>' +
      '<div class="form-grid">' +
      (STORE.data.perfil.passHash
        ? '<label>Mot de passe actuel<span class="pass-wrap"><input id="perfil-pass-actual" type="password" autocomplete="current-password" placeholder="Ton mot de passe actuel (obligatoire pour changer ou retirer)"><button type="button" class="btn btn-sm btn-ghost" data-pass-ver3>Voir</button></span></label>'
        : '') +
      '<label>' + (STORE.data.perfil.passHash ? 'Nouveau mot de passe' : 'Nouveau mot de passe (actuel)') + '<span class="pass-wrap"><input id="perfil-pass" type="password" placeholder="' + (STORE.data.perfil.passHash ? 'Nouveau mot de passe (vide = l’actuel est conservé)' : 'Sans cadenas : écris-en un pour l’activer') + '"><button type="button" class="btn btn-sm btn-ghost" data-pass-ver>Voir</button></span></label>' +
      '<label>Répète le mot de passe<span class="pass-wrap"><input id="perfil-pass2" type="password" placeholder="Comme en haut, ou laisse vide"><button type="button" class="btn btn-sm btn-ghost" data-pass-ver2>Voir</button></span></label>' +
      '</div>' +
      '<p class="muted" id="pass-aviso" aria-live="polite"></p>' +
      '<div class="nb-actions"><button type="button" class="btn" data-pass-save disabled>' + (STORE.data.perfil.passHash ? 'Changer le mot de passe' : 'Activer le cadenas') + '</button></div>' +
      '<p class="muted">Le mot de passe local n’appartient qu’à ce navigateur : il est enregistré comme hash et, en plus de demander l’atelier à l’ouverture, il chiffre tes données enregistrées — sans lui, elles sont illisibles. Avec cadenas actif : pour le changer, écris l’actuel et le nouveau ; pour le retirer, écris seulement l’actuel et laisse le nouveau vide ; sans cadenas, écris-en un pour l’activer.</p>' +
      '</div></section>' +
      '<section class="section"><h3>Confidentialité</h3><div class="section-body">' +
      '<label class="check-label"><input type="checkbox" id="aj-velo"' + (STORE.data.ajustes.veloPrivacidad !== false ? ' checked' : '') + '> Voile de confidentialité : l’app se couvre d’un voile opaque quand la fenêtre perd le focus ou que tu changes d’onglet</label>' +
      '<p class="muted">Le contenu du cours (leçons, exercices, glossaire) est protégé contre la copie : impossible de le sélectionner, de le copier ou d’ouvrir avec un clic droit. Ton matériel du cahier et de l’éditeur n’est pas touché, et coller fonctionne toujours. À propos des captures d’écran : aucun site ne peut empêcher une capture système ; le voile opaque est la protection maximale possible depuis le navigateur (toute capture faite avec l’app en arrière-plan sort noire).</p>' +
      '</div></section>' +
      '<section class="section"><h3>Profil portable (.nrd)</h3><div class="section-body">' +
      '<p>Un fichier <code>.nrd</code> porte TOUT l’atelier dedans et peut être protégé par une phrase secrète (chiffrement réel AES-256-GCM avec clé dérivée PBKDF2, idéal pour le partager ou le garder dans le cloud sans le laisser en clair). Pour l’ouvrir, importe-le dans n’importe quel navigateur avec cette même app.</p>' +
      '<div class="nb-actions">' +
      '<button type="button" class="btn" data-export-nrd>⬇ Exporter le profil .nrd</button>' +
      '<label class="btn btn-ghost" style="cursor:pointer">⬆ Ouvrir un profil .nrd' +
      '<input type="file" id="import-nrd" accept=".nrd,.json,application/json" hidden></label>' +
      '</div>' +
      '<div class="form-grid" style="margin-top:8px">' +
      '<label>Mode d’importation<select id="import-mode">' +
      '<option value="merge">Fusionner (ajoute le nouveau, évite les doublons)</option>' +
      '<option value="replace">Remplacer (supprime l’actuel)</option>' +
      '</select></label>' +
      '</div>' +
      '<p class="muted" id="import-info"></p>' +
      '<p class="muted">Si tu as mis une phrase secrète à l’exportation, elle te sera demandée à l’ouverture. Sans phrase, le fichier s’ouvre sans rien demander.</p>' +
      '<p class="muted" id="nrd-ultima">Dernière copie .nrd : ' + (fechaCopia ? fechaCopia + '.' : 'toujours aucune — exporte-en une aujourd’hui : ton cahier vit seul dans ce navigateur.') + '</p>' +
      '</div></section>' +
      '<section class="section"><h3>Apparence</h3><div class="section-body">' +
      '<div class="form-grid">' +
      '<label>Sujet<select id="tema-select">' +
      '<option value="claro"' + (STORE.data.ajustes.tema !== 'oscuro' ? ' selected' : '') + '>Clair (lumière du jour)</option>' +
      '<option value="oscuro"' + (STORE.data.ajustes.tema === 'oscuro' ? ' selected' : '') + '>Mode scène (sombre)</option>' +
      '</select></label>' +
      '</div>' +
      '<p class="muted">Tu peux aussi basculer avec le bouton 🎭 de la barre supérieure.</p>' +
      '</div></section>' +
      '<section class="section"><h3>Présentation de l’atelier</h3><div class="section-body">' +
      '<p class="muted">La visite guidée de Nanard en 8 pas (Bienvenue, Apprendre, Cahier, Comedy Buddy, Outils, Répétition, Suivi, Tes données). Elle s’est lancée seule à ton arrivée ; d’ici tu peux la refaire quand tu veux.</p>' +
      '<div class="nb-actions"><button type="button" class="btn btn-ghost" data-tour-ver>🧾 Voir la présentation de l’atelier</button></div>' +
      '</div></section>' +
      '<section class="section"><h3>Exportation PDF</h3><div class="section-body"><div class="nb-actions">' +
      '<button type="button" class="btn btn-ghost" data-pdf-cuaderno>PDF : cahier complet</button>' +
      '<button type="button" class="btn btn-ghost" data-pdf-sets>PDF : mes sets</button>' +
      '<button type="button" class="btn btn-ghost" data-pdf-creatividad>PDF : énoncés de créativité</button>' +
      '</div>' +
      '<p class="muted">Chaque module, séance, exercice, texte et ta fiche de personnage ont leur propre bouton « Exporter / Enregistrer en PDF » dans la barre supérieure de leur page.</p>' +
      '</div></section>' +
      '<section class="section"><h3>Comment fonctionne l’enregistrement</h3><div class="section-body">' +
      '<ul>' +
      '<li>Espace utilisé : ' + kbDatos + ' dans ce navigateur, avec ' + nPiezas + ' pièces dans le cahier (idées, blagues, bits et textes).</li>' +
      '<li>Enregistrement automatique avec délai de ~0,6 s après chaque changement ; l’indicateur de la barre supérieure affiche « Enregistrement… »/« Enregistré ».</li>' +
      '<li>Les brouillons d’exercices sont aussi enregistrés : si tu fermes la page à moitié, le brouillon réapparaît.</li>' +
      '<li>Les données survivent au rechargement de la page, à la fermeture du navigateur et au redémarrage de l’ordinateur (tant que tu ne supprimes pas les données du site).</li>' +
      '<li><strong>Limite honnête :</strong> si tu ouvres l’app en file://, certains navigateurs (Chrome/Edge) isolent le localStorage par fichier et peuvent l’effacer en vidant les données de navigation. Pour une sécurité maximale, sers le dossier avec <code>python3 -m http.server</code> (voir README) et exporte des copies .nrd souvent.</li>' +
      '</ul></div></section>' +
      '<section class="section zona-peligro"><h3>Zone délicate</h3><div class="section-body">' +
      '<button type="button" class="btn btn-danger" data-reset>Supprimer toutes mes données</button>' +
      '<p class="muted">Demande une double confirmation. Exporte avant si tu n’es pas sûr.</p>' +
      '</div></section>';

    viewEl.querySelectorAll('[data-pass-ver], [data-pass-ver2], [data-pass-ver3]').forEach(function (b) {
      b.addEventListener('click', function () {
        var inp = b.parentNode.querySelector('input');
        if (!inp) return;
        inp.type = inp.type === 'password' ? 'text' : 'password';
        b.textContent = inp.type === 'password' ? 'Voir' : 'Masquer';
      });
    });
    viewEl.querySelector('[data-perfil-save]').addEventListener('click', function () {
      var nom = viewEl.querySelector('#perfil-nombre').value.trim();
      STORE.guardarPerfil(nom);
      A.refreshTopbarUser();
      UTIL.toast(nom ? 'Profil enregistré : bonjour, ' + nom + '.' : 'Profil enregistré.');
    });

    var inpNueva = viewEl.querySelector('#perfil-pass');
    var inpRepite = viewEl.querySelector('#perfil-pass2');
    var btnPass = viewEl.querySelector('[data-pass-save]');
    var aviso = viewEl.querySelector('#pass-aviso');
    function passLabels() {
      var hayCandado = !!STORE.data.perfil.passHash;
      var nueva = inpNueva.value;
      btnPass.textContent = hayCandado
        ? (nueva ? 'Changer le mot de passe' : 'Retirer le cadenas')
        : 'Activer le cadenas';
      btnPass.disabled = !hayCandado && !nueva;
      if (nueva && inpRepite.value && nueva !== inpRepite.value) aviso.textContent = '✗ Ça ne coïncide pas : répète le même mot de passe.';
      else if (nueva && inpRepite.value) aviso.textContent = '✓ Ils coïncident.';
      else aviso.textContent = '';
    }
    [inpNueva, inpRepite].forEach(function (inp) { inp.addEventListener('input', passLabels); });
    passLabels();

    viewEl.querySelector('[data-pass-save]').addEventListener('click', function () {
      var pass = inpNueva.value;
      var pass2 = inpRepite.value;
      var hayCandado = !!STORE.data.perfil.passHash;
      var actual = hayCandado ? ((viewEl.querySelector('#perfil-pass-actual') || {}).value || '') : '';
      if (pass && pass !== pass2) { UTIL.toast('Les mots de passe ne coïncident pas : écris-les identiques (ou laisse les deux vides).', 'err'); return; }
      if (!pass && pass2) { UTIL.toast('Écris le nouveau mot de passe ou laisse les deux champs vides.', 'err'); return; }
      if (hayCandado && !pass && !window.confirm('Tu vas retirer le cadenas : les données seront de nouveau enregistrées en clair dans ce navigateur. Continuer ?')) return;
      btnPass.disabled = true;
      btnPass.textContent = 'Vérification…';
      var check = (hayCandado && (pass || pass2 || actual)) ? STORE.contrasenaOk(actual) : Promise.resolve(true);
      check.then(function (okActual) {
        if (!okActual) { btnPass.disabled = false; passLabels(); UTIL.toast('Le mot de passe actuel ne coïncide pas : le cadenas n’est pas touché.', 'err'); return; }
        STORE.setContrasena(pass || null).then(function () {
          A.refreshTopbarUser();
          var msgCandado = pass
            ? (hayCandado ? ' Mot de passe mis à jour ; les données restent chiffrées.' : ' Cadenas activé : les données sont enregistrées chiffrées dans ce navigateur.')
            : ' Cadenas retiré : les données sont de nouveau enregistrées en clair.';
          UTIL.toast((pass ? 'Mot de passe enregistré.' : 'Cadenas retiré.') + msgCandado);
          A.renderAjustes(viewEl, null);
        });
      });
    });
    viewEl.querySelector('#aj-velo').addEventListener('change', function (e) {
      STORE.data.ajustes.veloPrivacidad = !!e.target.checked;
      STORE.scheduleSave();
      UTIL.toast(e.target.checked ? 'Voile de confidentialité activé.' : 'Voile de confidentialité désactivé.');
    });
    viewEl.querySelector('#nanard-select').addEventListener('change', function (e) {
      STORE.data.ajustes.nanard = e.target.value;
      STORE.scheduleSave();
      var nr = document.getElementById('nanard-root');
      if (e.target.value === 'off') { if (nr) nr.remove(); }
      else if (window.NANARD) { window.NANARD.init(); }
      UTIL.toast(e.target.value === 'off' ? 'Nanard est silencieux.' : 'Nanard retourne en scène.');
    });
    viewEl.querySelector('[data-export-nrd]').addEventListener('click', function () {
      var frase = window.prompt('Phrase secrète pour le fichier .nrd (vide = sans chiffrement ; partage-la seulement avec qui tu veux pouvoir l’ouvrir) :', '');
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
      UTIL.toast(frase ? 'Profil .nrd chiffré (AES) téléchargé. Ne perds pas la phrase secrète.' : 'Profil .nrd téléchargé.');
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
            frase = window.prompt('Ce profil est chiffré. Phrase secrète :', '');
            if (frase === null) { info.textContent = 'Ouverture annulée.'; return; }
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

    function aplicarImport(jsonTexte, modo, info) {
      var v = STORE.validateJSON(jsonTexte);
      if (!v.ok) {
        info.textContent = '❌ ' + v.error;
        UTIL.toast(v.error, 'err');
        return;
      }
      var r = v.resumen;
      var msg = 'Copie valide : ' + r.ideas + ' idées, ' + r.chistes + ' blagues, ' + r.bits + ' bits, ' + r.textos + ' textes, ' + r.ejercicios + ' exercices avec données. ';
      if (modo === 'replace' && !window.confirm(msg + 'TOUT ton contenu actuel sera REMPLACÉ. Continuer ?')) return;
      if (modo === 'merge' && !window.confirm(msg + 'Il sera fusionné avec ton contenu actuel en évitant les doublons. Continuer ?')) return;
      var res = STORE.importJSON(jsonTexte, modo);
      if (res.ok) {
        UTIL.toast('Importation terminée.');
        info.textContent = '✅ Importation terminée (' + (modo === 'replace' ? 'remplacement' : 'fusion') + ').';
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
      if (!window.confirm('Tu vas supprimer TOUTES tes données (réponses, idées, textes, versions…). Sûr ?')) return;
      if (!window.confirm('Dernière confirmation : cette action est irréversible. Tout supprimer ?')) return;
      STORE.resetData();
      refreshProgress();
      UTIL.toast('Données supprimées. Cahier neuf.');
      route();
    });

    EXPORTER.mount(actionsEl, { type: 'progreso', titulo: 'Réglages et données' });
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
          hits.push({ tipo: 'Module ' + (UTIL.numModulo(m) || m.num), pagina: '#/modulo/' + (m.slug || m.id), anchor: '', titulo: m.titulo, texto: blob });
        }
        (m.ejercicios || []).forEach(function (ex) {
          var eb = blobDe(ex, ['fields']);
          if (matcher(eb, words)) {
            hits.push({ tipo: 'Exercice de module', pagina: '#/modulo/' + m.id, anchor: 'ex-' + ex.id, titulo: ex.titulo, texto: eb });
          }
        });
      });
      (D.sesiones || []).forEach(function (s) {
        var blob = blobDe(s, ['id']);
        if (matcher(blob, words)) {
          hits.push({ tipo: 'Séance', pagina: '#/sesion/' + s.id, anchor: '', titulo: s.titulo, texto: blob });
        }
        (s.ejercicios || []).forEach(function (ex) {
          var eb = blobDe(ex, ['fields']);
          if (matcher(eb, words)) {
            hits.push({ tipo: 'Exercice de séance', pagina: '#/sesion/' + s.id, anchor: 'ex-' + ex.id, titulo: ex.titulo, texto: eb });
          }
        });
      });
      (D.creatividad || []).forEach(function (c) {
        var blob = blobDe(c, ['fields']);
        if (matcher(blob, words)) {
          hits.push({ tipo: 'Exercice de créativité', pagina: '#/creatividad', anchor: 'ex-' + c.id, titulo: c.titulo, texto: blob });
        }
      });
      (window.MECHANISMS || []).forEach(function (me) {
        var blob = String(me.resumen || '') + ' ' + String(me.ejemplo || '').replace(/<[^>]+>/g, ' ');
        if (matcher((me.nombre || '') + ' ' + blob, words)) {
          hits.push({ tipo: 'Mécanisme', pagina: '#/modulo/m03', anchor: 'mech-' + me.n, titulo: me.nombre, texto: blob });
        }
      });
      (window.GLOSARIO || []).forEach(function (g) {
        var blob = g.t + ' ' + g.def;
        if (matcher(blob, words)) {
          hits.push({ tipo: 'Glossaire', pagina: '#/glosario', anchor: '', titulo: g.t, texto: blob });
        }
      });
      var b = D.biblio || {};
      var otros = (b.standupFrance && b.standupFrance.otros) || [];
      (b.libros || []).concat(otros).forEach(function (l) {
        var blob = blobDe(l);
        if (matcher(blob, words)) {
          hits.push({ tipo: 'Bibliographie', pagina: '#/bibliografia', anchor: '', titulo: (l.autor ? l.autor + ': ' : '') + (l.titulo || l.nombre || ''), texto: blob });
        }
      });
    }

    function buscarMio(words, hits, matcher) {
      STORE.data.ideas.forEach(function (it) {
        var blob = [it.titulo, it.tema, it.idea, it.observacion, it.opinion, it.angulo].join(' · ');
        if (matcher(blob, words)) hits.push({ tipo: 'Idée', pagina: '#/ideas', anchor: '', titulo: it.titulo, texto: blob });
      });
      STORE.data.chistes.forEach(function (it) {
        var blob = [it.premisa, it.setup, it.punchline, it.tags, it.tecnica].join(' · ');
        if (matcher(blob, words)) hits.push({ tipo: 'Blague', pagina: '#/chistes', anchor: '', titulo: String(it.premisa || '').slice(0, 60), texto: blob });
      });
      STORE.data.bits.forEach(function (it) {
        var blob = [it.tema, it.premisa, it.texto, it.callbacks].join(' · ');
        if (matcher(blob, words)) hits.push({ tipo: 'Bit', pagina: '#/bits', anchor: '', titulo: it.titulo, texto: blob });
      });
      STORE.data.textos.forEach(function (it) {
        var blob = [it.titulo, it.contenido, it.notas].join(' · ');
        if (matcher(blob, words)) hits.push({ tipo: 'Texte', pagina: '#/texto/' + it.id, anchor: '', titulo: it.titulo, texto: blob });
      });
      STORE.data.analisis.forEach(function (it) {
        var blob = [it.titulo, it.texto].join(' · ');
        if (matcher(blob, words)) hits.push({ tipo: 'Analyse', pagina: '#/analisis', anchor: '', titulo: it.titulo, texto: blob });
      });
      STORE.data.jokewebs.forEach(function (it) {
        var blob = [it.tema].join(' · ') + ' ' + flatStrings(it.ramas, []).join(' · ') + ' ' + flatStrings(it.colisiones, []).join(' · ');
        if (matcher(blob, words)) hits.push({ tipo: 'Joke web', pagina: '#/jokeweb', anchor: '', titulo: it.tema, texto: blob });
      });
      (STORE.data.personas || []).forEach(function (per) {
        var blob = [per.nombre, per.notas].join(' · ');
        Object.keys(per.campos || {}).forEach(function (k) { blob += ' · ' + String(per.campos[k] || ''); });
        if (matcher(blob, words)) hits.push({ tipo: 'Personnage', pagina: '#/personaje', anchor: '', titulo: 'Personnage scénique : ' + per.nombre, texto: blob.slice(0, 240) });
      });
      Object.keys(STORE.data.ejercicios).forEach(function (id) {
        var ex = STORE.data.ejercicios[id];
        (ex.respuestas || []).forEach(function (r, i) {
          var txt = Object.keys(r.campos || {}).map(function (k) { return r.campos[k]; }).join(' ') + ' ' + (r.notas || '');
          if (matcher(txt, words)) {
            var ref = RENDER.byId(id);
            hits.push({
              tipo: 'Réponse d’exercice',
              pagina: (ref && ref.ctx === 'sesion' ? '#/sesion/' + ref.padre.id : (ref && ref.ctx === 'modulo' ? '#/modulo/' + ref.padre.id : '#/creatividad')),
              anchor: ref ? 'ex-' + ref.ex.id : '',
              titulo: (ref ? ref.ex.titulo : id) + ' · réponse ' + (i + 1),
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
        results.innerHTML = '<p class="muted">Écris au moins 2 lettres. Cherche dans ton contenu et dans tout le cours. Raccourci : Ctrl/Cmd + K.</p>';
        return;
      }
      results.innerHTML = '<p class="muted">Recherches récentes :</p><div class="search-rec">' + chipsDe(rec, 'rec') + '</div>';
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
        results.innerHTML = '<p class="muted">Aucun résultat. Essaie un autre mot.</p>' +
          (sug.length ? '<p class="muted">Peut-être cherchais-tu :</p><div class="search-rec">' + chipsDe(sug, 'sug') + '</div>' : '');
        results.querySelectorAll('[data-sug]').forEach(function (b) {
          b.addEventListener('click', function () { input.value = b.getAttribute('data-sug'); run(); input.focus(); });
        });
        return;
      }
      var ambito = filtro === 'mio' ? ' dans ton contenu' : filtro === 'curso' ? ' dans le cours' : '';
      results.innerHTML = '<p class="muted">' + hits.length + ' résultat(s)' + ambito + (parcial ? ' (correspondance par mots : aucun ne contient la phrase complète)' : '') + ':</p>' +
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
      '<p class="page-kicker">Atelier avec cadenas local</p>' +
      '<h2>Est-ce toi, ' + UTIL.esc((STORE.data && STORE.data.perfil.nombre) || 'comédien') + '?</h2>' +
      '<label>Mot de passe local<input id="lock-pass" type="password"></label>' +
      '<p class="muted" id="lock-err"></p>' +
      'Ouvrir l’atelier' +
      (STORE.encerrado()
        ? '<p class="muted">Sans la phrase, le matériel chiffré de ce navigateur ne peut pas s’ouvrir. <a href="#" id="lock-olvidada">Tout supprimer et repartir de zéro</a> (si tu as gardé une copie .nrd, tu pourras l’importer après).</p>'
        : '<p class="muted"><a href="#" id="lock-olvidada">Mot de passe oublié</a> (retire le cadenas ; ne supprime pas ton matériel). Attention : n’importe qui ayant accès à ce navigateur peut faire pareil — le cadenas fort, c’est ton compte utilisateur du système.</p>') +
      '</div>';
    document.body.appendChild(ov);
    var inp = ov.querySelector('#lock-pass');
    inp.focus();
    function entrar() {
      var btn = ov.querySelector('#lock-entrar');
      btn.disabled = true;
      btn.textContent = 'Vérification…';
      STORE.abrir(inp.value).then(function (ok) {
        btn.disabled = false;
        btn.textContent = 'Ouvrir l’atelier';
        if (ok) { ov.remove(); alAbrir(); }
        else { ov.querySelector('#lock-err').textContent = 'Ce n’est pas le mot de passe de ce navigateur. Essaie encore.'; inp.value = ''; inp.focus(); }
      });
    }
    ov.querySelector('#lock-entrar').addEventListener('click', entrar);
    inp.addEventListener('keydown', function (e) { if (e.key === 'Enter') entrar(); });
    ov.querySelector('#lock-olvidada').addEventListener('click', function (e) {
      e.preventDefault();
      if (STORE.encerrado()) {
        if (window.confirm('Sans la phrase secrète, le matériel enregistré dans ce navigateur ne peut pas être déchiffré. Tout supprimer et repartir de zéro ?')) {
          localStorage.removeItem('sw:data');
          window.location.reload();
        }
        return;
      }
      if (window.confirm('Retirer le cadenas de ce navigateur ? Ton matériel n’est pas supprimé.')) {
        STORE.setContrasena(null).then(function () {
          ov.remove();
          alAbrir();
        });
      }
    });
  }

  var TOUR_PASOS = [
    { ico: '\uD83D\uDC4B', tit: 'Bienvenue', txt: 'Je suis Nanard, ton camarade d’atelier (celui au béret kaki). Tout ce que tu écris reste dans ce navigateur : sans serveurs, sans comptes. Ce sont 8 haltes rapides : navigue avec Précédent et Suivant, ou entre directement avec le bouton Ouvrir.', link: '', ver: '' },
    { ico: '\uD83C\uDFA4', tit: 'Apprendre', txt: '<strong>Parcours</strong> avec jalons (depuis zéro, premier mic…), le <strong>cours</strong> de 22 modules avec leçons, exercices et séances guidées (les mentions « module N » sont des liens cliquables), <strong>créativité quotidienne</strong> avec 73 exercices courts et <strong>glossaire</strong> des termes du stand-up.', link: '#/rutas', ver: 'Ouvrir les Parcours' },
    { ico: '\uD83D\uDCD3', tit: 'Cahier', txt: 'La hiérarchie de ton matériel : <strong>Idées → Blagues → Bits → Textes</strong> — et <strong>Révision et partage</strong> pour les voir et les envoyer tous ensemble —, avec des <strong>personnages</strong> qui racontent — tu choisis quels traits de leur personnalité tu utilises — et des <strong>étiquettes réutilisables</strong> qui suivent le texte quand tu l’édites. Chaque niveau se nourrit du précédent.', link: '#/ideas', ver: 'Ouvrir le cahier' },
    { ico: '\uD83E\uDD1D', tit: 'Comedy Buddy', txt: 'L’atelier avec un camarade : tu commentes son matériel en <strong>5 étapes</strong> (Lire · Commenter · Corriger · Vérifier · Envoyer), tu lui envoies un paquet .nrd et, quand il te renvoie le sien, tu le <strong>révises avec un diff caractère par caractère</strong> et décides ce que tu acceptes dans ton cahier.', link: '#/buddy', ver: 'Ouvrir Comedy Buddy' },
    { ico: '\uD83D\uDD27', tit: 'Outils', txt: '<strong>Analyseur</strong> de structure avec pastilles de couleurs, <strong>Joke Web</strong> (la toile d’associations de Sally Holloway) et <strong>Recherche</strong> (Ctrl/Cmd + K) pour trouver n’importe quel sujet. Chaque page s’exporte en <strong>PDF</strong> avec une mise en page propre. L’éditeur de textes vit dans le Cahier.', link: '#/analisis', ver: 'Ouvrir l’analyseur' },
    { ico: '\uD83C\uDFA4', tit: 'Répétition', txt: 'Ta salle de répétition : <strong>téléprompteur</strong> plein écran avec vitesse réglable et enregistrement direct, <strong>mémorisation</strong> par masquage progressif des mots (les chutes se masquent à la fin) et <strong>prises enregistrées</strong> comparables côte à côte. Essaie avec n’importe quel texte du cahier.', link: '#/ensayo', ver: 'Ouvrir la Répétition' },
    { ico: '\uD83D\uDCC8', tit: 'Suivi', txt: 'Chaîne de pratique, <strong>évolution</strong> graphique, statistiques, XP avec <strong>niveaux et succès</strong> et un <strong>diplôme</strong> imprimable en finissant les modules.', link: '#/evolucion', ver: 'Ouvrir le Suivi' },
    { ico: '\u2699\uFE0F', tit: 'Tes données', txt: 'Tout s’enregistre seul, dans ce navigateur. Avec mot de passe local, <strong>tes données restent chiffrées</strong> (AES-256-GCM) et sans lui elles sont illisibles ; le <strong>profil .nrd</strong> exporté voyage chiffré avec phrase secrète. Et le <strong>voile de confidentialité</strong> couvre l’app quand tu changes de fenêtre.', link: '#/ajustes', ver: 'Ouvrir les Réglages' }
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
        return '<button type="button" class="tour-punto' + (i === paso ? ' on' : '') + '" data-tour-punto="' + i + '" title="Étape ' + (i + 1) + ' de ' + TOUR_PASOS.length + '"></button>';
      }).join('');
      ov.innerHTML =
        '<div class="onboarding-card onboarding-tour">' +
        '<div class="onb-logo">' + beret + '</div>' +
        '<p class="page-kicker">Nanard te présente l’atelier · pas ' + (paso + 1) + ' de ' + TOUR_PASOS.length + '</p>' +
        '<h2>Comment tout ça fonctionne</h2>' +
        '<div class="tour-puntos">' + puntos + '</div>' +
        '<div class="tour-paso"><p class="tour-tit"><span class="tour-ico">' + p.ico + '</span> ' + p.tit + '</p>' +
        '<p class="tour-txt">' + p.txt + '</p>' +
        (p.link ? '<a class="btn btn-ghost tour-abrir" href="' + p.link + '">' + p.ver + '</a>' : '') +
        '</div>' +
        '<div class="tour-pie">' +
        '<button type="button" class="btn btn-ghost" id="tour-prev"' + (paso === 0 ? ' disabled' : '') + '">← Précédent</button>' +
        '<button type="button" class="btn" id="tour-next">' + (ultimo ? 'Compris : on écrit' : 'Suivant →') + '</button>' +
        (!STORE.data.perfil.nombre ? '<button type="button" class="btn btn-ghost" id="tour-perfil">Créer mon profil maintenant</button>' : '') +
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
      '<p class="page-kicker">Bienvenue au</p>' +
      '<h2>L’atelier de Nanard</h2>' +
      '<p class="onb-txt">Un laboratoire local pour écrire du stand-up : 22 modules, 8 séances guidées, 102 exercices de cours, 73 du laboratoire de créativité et un cahier avec historique de versions. Tout s’enregistre seul dans ce navigateur.</p>' +
      '<div class="onb-eleccion" id="onb-eleccion">' +
      '<button type="button" class="btn" id="onb-crear">✍ Créer un nouveau profil</button>' +
      '<button type="button" class="btn btn-ghost" id="onb-cargar">⬆ Ouvrir un profil .nrd enregistré</button>' +
      '</div>' +
      '<div id="onb-crear-form" hidden>' +
      '<label>Comment t’appelle la scène ?<input id="onb-nombre" type="text" placeholder="Ton nom ou nom de scène" maxlength="60"></label>' +
      '<label>Mot de passe local (optionnel)<span class="pass-wrap"><input id="onb-pass" type="password" placeholder="Laisse vide si tu ne veux pas de cadenas dans ce navigateur"><button type="button" class="btn btn-sm btn-ghost" id="onb-pass-ver">Voir</button></span></label>' +
      '<label>Répète le mot de passe<span class="pass-wrap"><input id="onb-pass2" type="password" placeholder="Le même qu’en haut (ou les deux vides)"><button type="button" class="btn btn-sm btn-ghost" id="onb-pass-ver2">Voir</button></span></label>' +
      '<p class="muted">Le mot de passe vit seulement dans ce navigateur (il est gardé comme hash local, jamais en clair) et demande l’atelier à l’ouverture. Si tu l’oublies, tu pourras retirer le cadenas sans perdre ton matériel. Tu peux tout laisser vide et le changer après dans Réglages.</p>' +
      'Commencer à écrire' +
      '</div>' +
      '<div id="onb-cargar-form" hidden>' +
      '<label class="btn btn-ghost onb-fichero">Choisir ton fichier .nrd<input type="file" id="onb-nrd" accept=".nrd,.json,application/json" hidden></label>' +
      '<label>Phrase secrète (seulement si le fichier est chiffré)<input id="onb-nrd-pass" type="password"></label>' +
      '<p class="muted" id="onb-nrd-info">Un profil .nrd porte ton nom, ton matériel et ta progression dedans ; tu le génères avec « Exporter le profil .nrd » dans Réglages du navigateur où tu travailles déjà.</p>' +
      '</div>' +
      '<p class="muted onb-volver" hidden><a href="#" id="onb-volver">← Revenir au choix</a></p><p class="muted onb-saltar"><a href="#" id="onb-saltar">Explorer l’atelier sans profil pour l’instant</a></p>' +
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
      if (pass && pass !== pass2) { UTIL.toast('Les mots de passe ne coïncident pas : écris-les identiques, ou laisse les deux vides.', 'err'); return; }
      STORE.guardarPerfil(input.value.trim());
      var listo = pass ? STORE.setContrasena(pass) : Promise.resolve(true);
      listo.then(function () {
      A.refreshTopbarUser();
      ov.remove();
      UTIL.toast('Profil créé' + (pass ? ' avec cadenas local : tes données sont enregistrées chiffrées.' : '') + ' Commence par les Parcours ou appuie sur 🎤 Surprends-moi.');
      });
    }
    ov.querySelector('#onb-empezar').addEventListener('click', empezar);
    input.addEventListener('keydown', function (e) { if (e.key === 'Enter') empezar(); });
    ov.querySelectorAll('#onb-pass-ver, #onb-pass-ver2').forEach(function (b) {
      b.addEventListener('click', function () {
        var inp = b.parentNode.querySelector('input');
        if (!inp) return;
        inp.type = inp.type === 'password' ? 'text' : 'password';
        b.textContent = inp.type === 'password' ? 'Voir' : 'Masquer';
      });
    });
    ov.querySelector('#onb-saltar').addEventListener('click', function (e) {
      e.preventDefault();
      STORE.data.perfil.vistoOnboarding = true;
      STORE.scheduleSave();
      ov.remove();
      UTIL.toast('Exploration sans profil : tu pourras le créer quand tu veux dans Réglages.');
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
          if (!window.confirm('Ouvrir ce profil remplace le contenu de ce navigateur. Continuer ?')) return;
          var res = STORE.importJSON(r.json, 'replace');
          if (!res.ok) { info.textContent = '❌ ' + res.error; UTIL.toast(res.error, 'err'); return; }
          ov.remove();
          UTIL.toast('Profil chargé : re-bonjour' + (r.nombre ? ', ' + r.nombre : '') + '.');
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
      UTIL.toast('Contenu de l’atelier protégé : impossible de le copier. Ton matériel du cahier n’est pas touché.', 'err');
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
