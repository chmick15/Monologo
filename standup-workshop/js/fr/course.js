/* Vistas del curso: módulos, mecanismos, sesiones y bibliografía. */
(function () {
  'use strict';

  var C = {};

  function head(kicker, titulo, sub) {
    return '<header class="page-head"><p class="page-kicker"><a href="#/curso">← Cours</a> · ' + kicker + '</p>' +
      '<h2>' + titulo + '</h2>' + (sub ? '<p class="page-sub">' + sub + '</p>' : '') + '</header>';
  }

  /* Turno 74: las referencias escritas como texto ("módulo 04", "sesión 03") se vuelven enlaces
     clicables (ctrl+clic abre en pestaña nueva). Solo nodos de texto: nunca dentro de atributos
     ni de <a> ya existentes. */
  function autolinkRefs(html) {
    var s = String(html || '');
    if (!/module|s[ée]ance|session/i.test(s)) return s;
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
        .replace(/modules?\s+(\d{1,2})(?![\d\p{L}])/giu, function (full, num) {
          var dest = mods[parseInt(num, 10)];
          return dest ? '<a href="#/modulo/' + dest + '">' + full + '</a>' : full;
        })
        .replace(/(?:s[ée]ances?|sessions?)\s+(\d{1,2})(?![\d\p{L}])/giu, function (full, num) {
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
    { nombre: 'Phase I · Fondations', desc: 'D’où vient le matériau et comment se construit une blague.', desde: 1, hasta: 4 },
    { nombre: 'Phase II · Écriture', desc: 'Personnage scénique, bits, style et réécriture.', desde: 5, hasta: 8 },
    { nombre: 'Phase III · Scène', desc: 'Interprétation, sets, impro, spécialisations et circuit.', desde: 9, hasta: 13 },
    { nombre: 'Phase IV · Carrière et métier', desc: 'Rythme, voix, vivre de cela, show complet, registre propre et maîtres.', desde: 14, hasta: 20 },
    { nombre: 'Phase V · Contexte et horizon', desc: 'Thème, thèse et point de vue, et une petite histoire du stand-up.', desde: 21, hasta: 99 }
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
    var html = '<header class="page-head"><p class="page-kicker">Apprendre · Cours</p>' +
      '<h2>' + mods.length + ' modules et ' + ses.length + ' séances, de la matière première à la scène</h2>' +
      '<p class="page-sub">Chaque module = leçons théoriques + exercices pratiques (chaque leçon apporte ses exercices à faire sur place et chaque exercice renvoie à sa leçon). Les modules se combinent dans les parcours d’apprentissage.</p></header>' +
      '<section class="section curso-buscar"><h3>Recherche de thèmes et de sujets</h3><div class="section-body">' +
      '<input id="curso-q" class="in" type="search" placeholder="Thème ou sujet : voisins, famille, travail, peur, impro…" aria-label="Rechercher un thème dans les cours">' +
      '<p class="muted" id="curso-q-info">Écris un thème et seuls restent les modules et séances qui le traitent (sans accents, dans les titres et le contenu). Tu as aussi la recherche globale avec Ctrl/Cmd + K.</p>' +
      '</div></section>' +
      FASES.map(function (f) {
        var enPhase = mods.filter(function (m) { return m.num >= f.desde && m.num <= f.hasta; });
        if (!enPhase.length) return '';
        var pct = Math.round(enPhase.reduce(function (a, m) { return a + pctModulo(m); }, 0) / enPhase.length);
        return '<section class="section fase">' +
          '<div class="fase-head"><h3>' + f.nombre + '</h3><span class="fase-pct">' + pct + ' %</span></div>' +
          '<div class="progress-track fase-bar" role="progressbar" aria-valuenow="' + pct + '" aria-valuemin="0" aria-valuemax="100" aria-label="' + f.nombre + '"><div class="progress-fill" style="width:' + pct + '%"></div></div>' +
          '<p class="muted">' + f.desc + '</p>' +
          '<div class="module-list">' + enPhase.map(function (m) {
            var pctM = pctModulo(m);
            return '<details class="module-card" id="mod-' + m.id + '">' +
              '<summary><span class="module-num" title="Module ' + parseInt(m.num, 10) + ' de ' + mods.length + '">' + UTIL.numModulo(m) + '</span>' +
              '<span class="module-titles"><strong>' + UTIL.esc(m.titulo) + '</strong><em>' + UTIL.esc(m.sub) + '</em></span>' +
              '<span class="module-pct">' + pctM + ' %</span></summary>' +
              '<div class="module-body"><p><strong>Objectif :</strong> ' + autolinkRefs(m.objetivo) + '</p>' +
              '<p class="module-meta">' + m.secciones.length + ' sections de théorie · ' + m.ejercicios.length + ' exercices interactifs</p>' +
              '<a class="btn" href="#/modulo/' + (m.slug || m.id) + '">Ouvrir le module</a></div></details>';
          }).join('') + '</div></section>';
      }).join('') +
      '<section class="section" id="curso-sesiones"><h3>Séances guidées (' + ses.length + ')</h3>' +
      '<p class="muted">Parcours séquentiels avec théorie, exercices et autoévaluation. La séance 1 est l’atelier complet (90–120 min) ; les autres sont des consolidations.</p>' +
      '<div class="session-list">' + ses.map(function (s, i) {
        var hecha = STORE.isSesionDone(s.id);
        return '<details class="module-card session-card" data-ses-id="' + s.id + '"><summary>' +
          '<span class="module-num">' + (i + 1) + '</span>' +
          '<span class="module-titles"><strong>' + UTIL.esc(s.titulo) + '</strong><em>' + UTIL.esc(s.duracion) + ' · ' + s.ejercicios.length + ' exercices</em></span>' +
          '<span class="module-pct">' + (hecha ? '✓' : 'À faire') + '</span></summary>' +
          '<div class="module-body"><p>' + s.objetivos.map(function (o) { return '• ' + autolinkRefs(o); }).join('<br>') + '</p>' +
          '<a class="btn" href="#/sesion/' + s.id + '">Ouvrir la séance</a></div></details>';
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
        ? 'Résultats pour « ' + input.value.trim() + '»: ' + visibles + ' module(s) et ' + visSes + ' séance(s).'
        : 'Écris un thème et seuls restent les modules et séances qui le traitent (sans accents, dans les titres et le contenu). Tu as aussi la recherche globale avec Ctrl/Cmd + K.';
    }
    input.addEventListener('input', UTIL.debounce(filtrar, 150));
  };

  /* ================= Module ================= */
  function tiempoNanard(m) {
    var minLecc = m.secciones.length * 4;
    var minEj = Math.max(5, m.ejercicios.length * 3);
    var total = minLecc + minEj;
    return 'Temps que je te demande pour ce module : environ ' + total + ' min (' + minLecc + ' de leçons + ' + minEj + ' d’exercices). ' +
      'Si tu as moins de temps, fais une leçon et UN exercice. Ne quitte pas l’atelier sans avoir écrit au moins trois phrases : lire seul n’écrit pas le monologue à ta place.';
  }
  function abrirTermPopup(g) {
    var viejo = document.getElementById('term-popup');
    if (viejo) viejo.remove();
    var ov = document.createElement('div');
    ov.id = 'term-popup';
    ov.className = 'term-popup-overlay';
    ov.innerHTML = '<div class="term-popup-card" role="dialog" aria-modal="true" aria-label="' + UTIL.esc(g.t) + '">' +
      '<p class="page-kicker">Terme du module</p>' +
      '<h3>' + UTIL.esc(g.t) + '</h3>' +
      '<p class="term-def">' + UTIL.esc(g.def) + '</p>' +
      '<p class="muted">Catégorie : ' + UTIL.esc(g.cat) + ' · il figure aussi dans le <a href="#/glosario" data-term-ir>glossaire complet</a>.</p>' +
      '<div class="nb-actions"><button type="button" class="btn" data-term-cerrar>Fermer et revenir au contenu</button></div>' +
      '</div>';
    document.body.appendChild(ov);
    ov.querySelector('[data-term-cerrar]').addEventListener('click', function () { ov.remove(); });
    ov.querySelector('[data-term-ir]').addEventListener('click', function () { ov.remove(); });
    ov.addEventListener('click', function (e) { if (e.target === ov) ov.remove(); });
  }

  C.renderModulo = function (id, view, actions) {
    var m = window.DATA.modulos.find(function (x) { return x.id === id; });
    if (!m) { view.innerHTML = '<p class="muted">Module introuvable.</p>'; return; }

    var EJSEC = window.EJ_SECCION || {};
    var validadas = m.secciones.filter(function (s, i) { return STORE.isLeido(m.id + '-sec' + i); }).length;
    var todasValid = validadas === m.secciones.length;
    var primeraPend = m.secciones.findIndex(function (s, i) { return !STORE.isLeido(m.id + '-sec' + i); });
    var secsHTML = m.secciones.map(function (s, i) {
      var key = m.id + '-sec' + i;
      var ejs = m.ejercicios.filter(function (e) { return (EJSEC[e.id] || []).indexOf(i) >= 0; });
      var ejsHTML = ejs.length
        ? '<div class="lej-ejercicios"><span class="muted">Exercices de cette leçon (déplie et fais-les sur place, sans quitter la leçon) :</span>' +
          ejs.map(function (e) {
            return '<details class="lej-ej-inline"><summary>🎤 ' + UTIL.esc(e.titulo) + '<span class="lej-ej-hint">déplier et faire ici</span></summary>' +
              '<div class="lej-ej-body" data-ej-inline="' + UTIL.esc(e.id) + '"></div></details>';
          }).join('') + '</div>'
        : '';
      var leida = STORE.isLeido(key);
      return '<details class="section theory leccion' + (leida ? ' leccion-ok' : '') + '" data-sec="' + key + '" id="sec-' + key + '"' + (i === primeraPend ? ' open' : '') + '>' +
        '<summary><span class="lej-num">Leçon ' + (i + 1) + '</span><span class="lej-titulo">' + s.t + '</span>' +
        '<span class="lej-chip' + (leida ? ' ok' : '') + '">' + (leida ? '✓ étudiée' : 'à étudier') + '</span></summary>' +
        '<div class="section-body">' + autolinkRefs(s.h) + '</div>' +
        ejsHTML +
        '<label class="leido-check"><input type="checkbox" data-leido="' + key + '" ' + (leida ? 'checked' : '') + '> Leçon étudiée (déplie, lis et coche : une fois toutes validées, le module est validé)</label>' +
        '</details>';
    }).join('');

    var GL = window.GLOSARIO || [];
    var modBlob = (m.titulo + ' ' + m.sub + ' ' + m.objetivo + ' ' + m.comoUsarlo + ' ' + m.resultado).toLowerCase();
    m.secciones.forEach(function (s) { modBlob += ' ' + s.t + ' ' + String(s.h || '').replace(/<[^>]+>/g, ' '); });
    var terminos = GL.filter(function (g) { return modBlob.indexOf(g.t.toLowerCase()) !== -1; });
    var termHTML = terminos.length ? '<section class="section glossary-box"><h3>Termes de ce module</h3><div class="section-body"><p class="muted">Chaque notion à part : clique pour lire sa définition sans quitter le module.</p><div class="term-nubes">' +
      terminos.map(function (g, i) { return '<button type="button" class="term-pastilla" data-term="' + i + '">' + UTIL.esc(g.t) + '</button>'; }).join('') + '</div></div></section>' : '';

    var rutasMod = (window.RUTAVIEW && typeof window.RUTAVIEW.rutasDeModulo === 'function')
      ? window.RUTAVIEW.rutasDeModulo(m.id) : [];
    var rutasHTML = rutasMod.length
      ? '<div class="mod-rutas"><span class="muted">Module inclus dans les parcours :</span> ' +
        rutasMod.map(function (r) {
          var enCurso = (window.STORE.rutasActivas ? STORE.rutasActivas().indexOf(r.id) >= 0 : false);
          return '<a class="lej-ej mod-ruta-chip' + (enCurso ? ' mod-ruta-on" title="Tu suis ce parcours : reviens au sommaire pour voir ta progression"' : '"') + ' href="#/ruta/' + r.id + '">' + r.emoji + ' ' + UTIL.esc(r.titulo) + (enCurso ? ' · en cours' : '') + '</a>';
        }).join('') + '</div>'
      : '';

    view.innerHTML =
      head('Phase ' + (function (n) { var f = FASES.find(function (x) { return n >= x.desde && n <= x.hasta; }); return f ? f.nombre.split('·')[0].replace('Phase', '').trim() : 'I'; })(parseInt(m.num, 10)) + ' · Module ' + UTIL.numModulo(m) + ' (n° ' + parseInt(m.num, 10) + ')', m.titulo, m.sub) +
      '<div class="page-intro"><p><strong>Objectif du module :</strong> ' + autolinkRefs(m.objetivo) + '</p>' +
      (m.comoUsarlo ? '<p><strong>Comment l’utiliser :</strong> ' + autolinkRefs(m.comoUsarlo) + '</p>' : '') +
      rutasHTML +
      '<button type="button" class="btn btn-ghost" data-mod-done>' + (STORE.isModuloDone(m.id) ? '✓ Module étudié (clic pour décocher)' : 'Marquer le module comme terminé') + '</button></div>' +
      (window.NANARD ? window.NANARD.box(tiempoNanard(m)) : '') +
      '<section class="teoria-bloque"><h3 class="teoria-titulo">Partie théorique · Leçons (' + m.secciones.length + ')</h3>' +
      '<div class="lecciones-progreso"><span id="lecciones-count">' + validadas + ' de ' + m.secciones.length + ' leçons étudiées</span>' +
      '<span class="progress-track"><span class="progress-fill" style="width:' + Math.round((validadas / m.secciones.length) * 100) + '%"></span></span>' +
      (todasValid ? '<span class="chip chip-mod-ok" id="mod-validado">\u2713 Module validé : toutes les leçons étudiées</span>' : '<span class="chip muted" id="mod-validado">Module validé quand tu auras étudié toutes les leçons</span>') +
      '</div>' +
      '<p class="muted">Déplie chaque leçon, lis-la et marque-la comme étudiée ; sous chacune se trouvent ses exercices associés. Leçons + exercices = ce module.</p>' +
      secsHTML + '</section>' +
      termHTML +
      (m.id === 'm03' ? '<section class="section"><h3>Laboratoire d’associations d’idées</h3><div class="section-body"><div id="mech-list" class="mech-list"></div></div></section>' : '') +
      '<section class="section exercises-section"><h3>Partie pratique · Exercices du module</h3>' +
      '<div id="mod-exercises" class="exercises"></div></section>' +
      (m.resultado ? '<section class="section resultado"><h3>Résultat attendu</h3><div class="section-body">' + autolinkRefs(m.resultado) + '</div></section>' : '');

    var botones = view.querySelectorAll('[data-leido]');
    function actualizarProgresoLecciones() {
      var vals = m.secciones.filter(function (s, i) { return STORE.isLeido(m.id + '-sec' + i); }).length;
      var cnt = view.querySelector('#lecciones-count');
      if (cnt) cnt.textContent = vals + ' de ' + m.secciones.length + ' leçons étudiées';
      var bar = view.querySelector('.lecciones-progreso .progress-fill');
      if (bar) bar.style.width = Math.round((vals / m.secciones.length) * 100) + '%';
      var badge = view.querySelector('#mod-validado');
      if (badge && vals === m.secciones.length) {
        badge.className = 'chip chip-mod-ok';
        badge.textContent = '\u2713 Module validé : toutes les leçons étudiées';
        if (!STORE.isModuloDone(m.id)) {
          STORE.toggleModuloDone(m.id);
          var modBtn = view.querySelector('[data-mod-done]');
          if (modBtn) modBtn.textContent = '\u2713 Module étudié (clic pour décocher)';
          if (window.APP && window.APP.injectNavCaminos) window.APP.injectNavCaminos();
          UTIL.toast('✅ Module validé : toutes les leçons étudiées. Ton parcours et le menu affichent déjà l’étape avec le ✅ (fais aussi ses exercices).');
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
          if (chip) { chip.textContent = cb.checked ? '✓ étudiée' : 'à étudier'; chip.classList.toggle('ok', cb.checked); }
        }
        actualizarProgresoLecciones();
        if (window.APP) window.APP.refreshProgress();
        if (window.APP && window.APP.injectNavCaminos) window.APP.injectNavCaminos();
      });
    });
    var modDone = view.querySelector('[data-mod-done]');
    modDone.addEventListener('click', function () {
      STORE.toggleModuloDone(m.id);
      modDone.textContent = STORE.isModuloDone(m.id) ? '✓ Module étudié (clic pour décocher)' : 'Marquer le module comme terminé';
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
      p.innerHTML = '<span class="muted">Lección' + (idxs.length > 1 ? 's' : '') + ' asociada' + (idxs.length > 1 ? 's' : '') + ':</span> ' +
        '<a href="#sec-' + m.id + '-sec' + idxs[0] + '">' + primera.t + '</a>' +
        (extras.length ? ' <span class="muted">+ ' + extras.map(UTIL.esc).join(' · ') + '</span>' : '');
      var headEl = card.querySelector('.ex-head');
      if (headEl) headEl.insertAdjacentElement('afterend', p);
    });
    if (m.id === 'm10') mountSets(view);

    if (window.EXPORTER) window.EXPORTER.mount(actions, { type: 'modulo', id: m.id, titulo: 'Module ' + UTIL.numModulo(m) + ' — ' + m.titulo + ' (n° ' + parseInt(m.num, 10) + ')' });
  };

  function renderMechanisms(container) {
    if (!container) return;
    var html = '<p class="muted">Chaque mécanisme est un outil d’écriture, pas une théorie. Déplie, étudie l’exemple décomposé et essaie le mini-exercice.</p>' +
      (window.MECHANISMS || []).map(function (me) {
        return '<details class="mech" id="mech-' + me.n + '"><summary><span class="mech-num">' + me.n + '</span> ' + UTIL.esc(me.nombre) + '</summary>' +
          '<div class="mech-body">' +
          '<p class="mech-resumen">' + me.resumen + '</p>' +
          '<h5>Explication</h5><p>' + me.explicacion + '</p>' +
          '<h5>Exemple</h5><p class="mech-ejemplo">' + me.ejemplo + '</p>' +
          '<h5>Décomposition</h5><p>' + me.descomposicion + '</p>' +
          '<h5>Variations</h5><p>' + me.variaciones + '</p>' +
          '<h5>Mini-exercice</h5><p>' + me.ejercicio + '</p>' +
          '<h5>Erreur fréquente</h5><p class="mech-error">' + me.error + '</p>' +
          '</div></details>';
      }).join('');
    container.innerHTML = html;
  }

  /* ================= Organizador de sets (Module 10) ================= */
  function estimarMinutos(texto) {
    var palabras = UTIL.words(texto);
    return Math.round((palabras / 140) * 1.3 * 10) / 10;
  }

  function mountSets(view) {
    var host = view.querySelector('#mod-exercises');
    var box = document.createElement('section');
    box.className = 'sets-organizer';
    box.innerHTML = '<h3>Organiseur de sets</h3>' +
      '<p class="muted">Estimation indicative : ~140 mots/minute et +30 % pour les rires, les pauses et l’improvisation. C’est le public qui décide du temps réel.</p>' +
      '<div class="set-form"><h4>Nouveau set</h4>' +
      '<div class="form-grid">' +
      '<label>Titre <input id="set-titulo" type="text" placeholder="Mon premier set sur 5"></label>' +
      '<label>Durée cible (min) <input id="set-min" type="number" min="1" max="60" value="5"></label>' +
      '</div>' +
      '<button type="button" class="btn" data-set-create>Créer le set</button></div>' +
      '<div id="sets-list" class="sets-list"></div>';
    host.parentNode.insertBefore(box, host.nextSibling);

    var list = box.querySelector('#sets-list');
    function refresh() {
      var sets = STORE.data.sets;
      if (!sets.length) { list.innerHTML = '<p class="muted">Il n’y a pas encore de sets. Crée-en un pour organiser tes bits.</p>'; return; }
      list.innerHTML = sets.map(function (s) {
        var total = s.items.reduce(function (a, it) { return a + (parseFloat(it.min) || 0); }, 0);
        var items = s.items.map(function (it, i) {
          return '<li><span class="set-item-titulo">' + UTIL.esc(it.titulo) + '</span>' +
            '<span class="set-item-min">' + (parseFloat(it.min) || 0) + ' min</span>' +
            '<button type="button" class="btn btn-sm btn-ghost btn-danger" data-item-del="' + i + '">Retirer</button></li>';
        }).join('');
        var bits = STORE.data.bits.map(function (b) { return '<option value="' + b.id + '">' + UTIL.esc(b.titulo) + '</option>'; }).join('');
        return '<article class="set-card" data-set="' + s.id + '">' +
          '<header><h4>' + UTIL.esc(s.titulo) + '</h4><span class="set-total">' + total.toFixed(1) + ' min sur un objectif de ' + s.minutos + '</span></header>' +
          '<div class="progress-track"><div class="progress-fill" style="width:' + Math.min(100, Math.round(total / (parseFloat(s.minutos) || 5) * 100)) + '%"></div></div>' +
          '<ol class="set-items">' + (items || '<li class="muted">Aucun élément pour l’instant.</li>') + '</ol>' +
          '<div class="set-add"><select id="add-bit-' + s.id + '">' + bits + '</select>' +
          '<button type="button" class="btn btn-sm" data-bit-add>Ajouter le bit (durée estimée d’après son texte)</button>' +
          '<label class="set-custom">Élément manuel <input type="text" id="add-tit-' + s.id + '" placeholder="Apertura, callback…"></label>' +
          '<label class="set-custom">Min <input type="number" step="0.5" min="0" id="add-min-' + s.id + '" placeholder="1.5"></label>' +
          '<button type="button" class="btn btn-sm btn-ghost" data-manual-add>Ajouter</button></div>' +
          '<div class="set-actions"><button type="button" class="btn btn-sm btn-ghost btn-danger" data-set-del>Supprimer le set</button></div>' +
          '<p class="muted">Rappel : l’estimation est indicative ; les rires, les pauses et l’improvisation modifient le temps réel.</p>' +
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
          if (!bit) { UTIL.toast('Il n’y a pas encore de bits dans ta bibliothèque.', 'err'); return; }
          var min = parseFloat(bit.duracion) || estimarMinutos(bit.texto) || 1;
          set.items.push({ titulo: bit.titulo, min: Math.round(min * 10) / 10 });
          STORE.updateSet(sid, { items: set.items });
          refresh();
        });
        var addMan = card.querySelector('[data-manual-add]');
        addMan.addEventListener('click', function () {
          var tit = card.querySelector('#add-tit-' + sid).value.trim();
          var min = parseFloat(card.querySelector('#add-min-' + sid).value) || 0;
          if (!tit || min <= 0) { UTIL.toast('Indique le titre et les minutes de l’élément.', 'err'); return; }
          set.items.push({ titulo: tit, min: min });
          STORE.updateSet(sid, { items: set.items });
          refresh();
        });
        card.querySelector('[data-set-del]').addEventListener('click', function () {
          if (window.confirm('Supprimer ce set ?')) { STORE.deleteSet(sid); refresh(); }
        });
      });
    }

    box.querySelector('[data-set-create]').addEventListener('click', function () {
      var titulo = box.querySelector('#set-titulo').value.trim() || 'Set sans titre';
      var minutos = parseInt(box.querySelector('#set-min').value, 10) || 5;
      STORE.addSet({ titulo: titulo, minutos: minutos, items: [] });
      box.querySelector('#set-titulo').value = '';
      refresh();
      UTIL.toast('Set créé.');
    });

    refresh();
  }

  /* ================= Sesiones ================= */
  C.renderSesiones = function (view) {
    view.innerHTML = '<header class="page-head"><p class="page-kicker">Programme guidé</p>' +
      '<h2>Huit séances progressives</h2>' +
      '<p class="page-sub">Un parcours séquentiel, de la découverte du matériau à la préparation de ta première scène. La séance 1 est l’atelier complet (90–120 min) ; les autres sont des consolidations.</p></header>' +
      '<div class="session-list">' + window.DATA.sesiones.map(function (s, i) {
        var hecha = STORE.isSesionDone(s.id);
        return '<details class="module-card session-card"><summary>' +
          '<span class="module-num">' + (i + 1) + '</span>' +
          '<span class="module-titles"><strong>' + UTIL.esc(s.titulo) + '</strong><em>' + UTIL.esc(s.duracion) + ' · ' + s.ejercicios.length + ' exercices</em></span>' +
          '<span class="module-pct">' + (hecha ? '✓' : 'À faire') + '</span></summary>' +
          '<div class="module-body"><p>' + s.objetivos.map(function (o) { return '• ' + autolinkRefs(o); }).join('<br>') + '</p>' +
          '<a class="btn" href="#/sesion/' + s.id + '">Ouvrir la séance</a></div></details>';
      }).join('') + '</div>';
  };

  C.renderSesion = function (id, view, actions) {
    var s = window.DATA.sesiones.find(function (x) { return x.id === id; });
    if (!s) { view.innerHTML = '<p class="muted">Séance introuvable.</p>'; return; }

    var teoriaHTML = (s.teoria || []).map(function (t) {
      return '<section class="section theory"><h3>' + t.t + '</h3><div class="section-body">' + autolinkRefs(t.h) + '</div></section>';
    }).join('');

    var autoevalHTML = (s.autoeval || []).map(function (frase, i) {
      return '<div class="autoeval-item" data-autoeval="' + i + '">' +
        '<p>' + frase + '</p><div class="eval-stars" data-crit-current="s' + i + '">' +
        [1, 2, 3, 4, 5].map(function (v) {
          var val = sEval(id)[i];
          return '<button type="button" class="star' + (val >= v ? ' on' : '') + '" data-val="' + v + '" aria-label="' + v + ' sur 5">' + (val >= v ? '★' : '☆') + '</button>';
        }).join('') + '</div></div>';
    }).join('');

    view.innerHTML =
      '<header class="page-head"><p class="page-kicker"><a href="#/sesiones">← Séances guidées</a></p><h2>' + UTIL.esc(s.titulo) + '</h2>' +
      '<p class="page-sub">' + UTIL.esc(s.duracion) + '</p></header>' +
      '<div class="page-intro"><h3>Objectifs</h3><ul>' + s.objetivos.map(function (o) { return '<li>' + autolinkRefs(o) + '</li>'; }).join('') + '</ul>' +
      '<button type="button" class="btn btn-ghost" data-ses-done>' + (STORE.isSesionDone(s.id) ? '✓ Séance réalisée (clic pour décocher)' : 'Marquer la séance comme réalisée') + '</button></div>' +
      teoriaHTML +
      '<section class="section exercises-section"><h3>Exercices de la séance</h3><div id="ses-exercises" class="exercises"></div></section>' +
      (s.resultado ? '<section class="section resultado"><h3>Résultat attendu</h3><div class="section-body">' + autolinkRefs(s.resultado) + '</div></section>' : '') +
      (s.autoeval && s.autoeval.length ? '<section class="section autoeval"><h3>Autoévaluation de la séance</h3><p class="muted">Évalue chaque affirmation de 1 (pas du tout) à 5 (totalement). Ce n’est qu’une boussole, pas une note.</p>' + autoevalHTML + '</section>' : '') +
      (s.siguiente ? '<section class="section siguiente"><h3>Conclusion et prochaines étapes</h3><div class="section-body">' + autolinkRefs(s.siguiente) + '</div></section>' : '');

    RENDER.renderInto(view.querySelector('#ses-exercises'), s.ejercicios, { meta: false });

    var done = view.querySelector('[data-ses-done]');
    done.addEventListener('click', function () {
      var hecha = STORE.toggleSesionDone(s.id);
      done.textContent = hecha ? '✓ Séance réalisée (clic pour décocher)' : 'Marquer la séance comme réalisée';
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

    if (window.EXPORTER) window.EXPORTER.mount(actions, { type: 'sesion', id: s.id, titulo: 'Séance — ' + s.titulo });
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
      '<header class="page-head"><p class="page-kicker">Sources</p><h2>Bibliographie et transparence pédagogique</h2>' +
      '<p class="page-sub">Quels livres et quelles pages ont inspiré cet atelier, et quelle part de chaque contenu est originale.</p></header>' +
      '<section class="section"><h3>Livres de référence</h3><div class="section-body">' +
      b.libros.map(function (l) {
        return '<article class="libro"><h4>' + UTIL.esc(l.autor) + ' — <em>' + UTIL.esc(l.titulo) + '</em></h4>' +
          '<p>' + l.aportacion + '</p>' +
          '<p><a href="' + l.enlace + '" target="_blank" rel="noopener noreferrer">' + UTIL.esc(l.etiquetaEnlace) + ' ↗</a></p></article>';
      }).join('') + '</div></section>' +
      '<section class="section"><h3>Standup France — inspiration pédagogique</h3><div class="section-body"><p>' + b.standupFrance.intro + '</p>' +
      '<ul class="fuente-list">' + b.standupFrance.fuentes.map(function (f) {
        return '<li><a href="' + f.url + '" target="_blank" rel="noopener noreferrer">' + UTIL.esc(f.titulo) + ' ↗</a>' +
          (f.inspira ? '<span class="muted"> — a inspiré : ' + f.inspira.join(', ') + '</span>' : '') + '</li>';
      }).join('') + '</ul>' +
      '<ul class="fuente-list">' + b.standupFrance.otros.map(function (o) {
        return '<li>' + o.tema + '<span class="muted"> — ' + o.nota + '</span></li>';
      }).join('') + '</ul></div></section>' +
      '<section class="section"><h3>Deviens-marrant (FR) — inspiration pédagogique</h3><div class="section-body"><p>' + b.deviensMarrant.intro + '</p>' +
      '<ul class="fuente-list">' + b.deviensMarrant.fuentes.map(function (f) {
        return '<li><a href="' + f.url + '" target="_blank" rel="noopener noreferrer">' + UTIL.esc(f.titulo) + ' ↗</a>' +
          (f.inspira ? '<span class="muted"> — a inspiré : ' + f.inspira.join(', ') + '</span>' : '') + '</li>';
      }).join('') + '</ul></div></section>' +
      '<section class="section"><h3>La Llama School (ES) — cours consultés</h3><div class="section-body"><p>' + b.lallamaSchool.intro + '</p>' +
      b.lallamaSchool.cursos.map(function (c) {
        return '<h4><a href="' + c.url + '" target="_blank" rel="noopener noreferrer">' + UTIL.esc(c.t) + ' ↗</a></h4>' +
          '<ul class="fuente-list">' + c.lecciones.map(function (l) { return '<li>' + UTIL.esc(l) + '</li>'; }).join('') + '</ul>';
      }).join('') +
      '<p class="aviso">' + b.lallamaSchool.inspiraNota + '</p></div></section>' +
      '<section class="section"><h3>Fondation SGAE — Écriture de monologues comiques (Pepe Macías)</h3><div class="section-body"><p>' + b.fundacionSgae.intro + '</p>' +
      '<ol class="fuente-list">' + b.fundacionSgae.programa.map(function (t) { return '<li>' + UTIL.esc(t) + '</li>'; }).join('') + '</ol>' +
      '<p><a href="' + b.fundacionSgae.pdf + '" target="_blank" rel="noopener noreferrer">Programme complet (PDF) ↗</a></p>' +
      '<p class="aviso">' + b.fundacionSgae.inspiraNota + '</p></div></section>' +
      '<section class="section"><h3>Comment ce cours est construit</h3><div class="section-body"><p>' + b.comoEstaConstruido.intro + '</p>' +
      b.comoEstaConstruido.capas.map(function (c) { return '<h4>' + c.t + '</h4><p>' + c.h + '</p>'; }).join('') +
      '<p class="aviso">' + b.comoEstaConstruido.advertencia + '</p></div></section>';

    if (window.EXPORTER) window.EXPORTER.mount(actions, { type: 'bibliografia', titulo: 'Bibliographie et transparence' });
  };

  window.COURSE = C;
})();
