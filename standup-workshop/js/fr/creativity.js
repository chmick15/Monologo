/* Laboratorio de creatividad diaria: filtros (incluido estado hecho/pendiente),
   generador aleatorio y tarjetas. */
(function () {
  'use strict';

  var filtros = { cat: '', nivel: '', estado: '', q: '' };

  function categorias() {
    var set = [];
    window.DATA.creatividad.forEach(function (c) { if (set.indexOf(c.cat) === -1) set.push(c.cat); });
    return set;
  }
  function niveles() {
    var set = [];
    window.DATA.creatividad.forEach(function (c) { if (set.indexOf(c.nivel) === -1) set.push(c.nivel); });
    return set;
  }
  function hechasDe(ex) {
    try { return (STORE.getEx(ex.id).respuestas || []).length; } catch (e) { return 0; }
  }
  function totalPendientes() {
    return window.DATA.creatividad.filter(function (ex) { return !hechasDe(ex); }).length;
  }
  function recomendada() {
    var pend = window.DATA.creatividad.filter(function (ex) { return !hechasDe(ex); });
    var pozo = pend.length ? pend : window.DATA.creatividad;
    var favs = pozo.filter(function (ex) { return STORE.isFav(ex.id); });
    return (favs.length ? favs : pozo)[0];
  }

  function pasa(ex) {
    if (filtros.cat && ex.cat !== filtros.cat) return false;
    if (filtros.nivel && ex.nivel !== filtros.nivel) return false;
    var hechas = hechasDe(ex);
    if (filtros.estado === 'hechas' && !hechas) return false;
    if (filtros.estado === 'pendientes' && hechas) return false;
    if (filtros.estado === 'favoritos' && !STORE.isFav(ex.id)) return false;
    if (filtros.q) {
      var blob = normTxt((ex.titulo || '') + ' ' + (ex.objetivo || '') + ' ' + (ex.consigna || ''));
      if (blob.indexOf(filtros.q) === -1) return false;
    }
    return true;
  }

  function normTxt(t) {
    return String(t || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  }

  function renderLista(view) {
    var cont = view.querySelector('#crea-lista');
    var exs = window.DATA.creatividad.filter(pasa);
    var pend = exs.filter(function (ex) { return !hechasDe(ex); }).length;
    cont.innerHTML = '';
    if (!exs.length) {
      cont.innerHTML = 'Aucun exercice ne correspond à ces filtres. Essaie de changer l’état ou d’en retirer un.';
      return;
    }
    var head = document.createElement('p');
    head.className = 'muted';
    head.textContent = exs.length + ' exercice(s) affichés · ' + pend + ' en attente. Déplie chaque card pour le faire ici même.';
    cont.appendChild(head);
    RENDER.renderInto(cont, exs, { meta: true, colapsable: true });
  }

  window.CREATIVITY = {
    render: function (view, actions) {
      var cats = categorias();
      var nivs = niveles();
      var pendTotal = totalPendientes();
      var rec = recomendada();
      view.innerHTML =
        '<header class="page-head"><p class="page-kicker">Laboratoire quotidien</p>' +
        '<h2>Créativité quotidienne</h2>' +
        '<p class="page-sub">Exercices courts pour entretenir le muscle comique. Tu peux les répéter autant de fois que tu veux : chaque réponse est archivée dans ton historique, rien ne se perd.</p></header>' +
        (window.NANARD ? window.NANARD.box('Il te reste ' + pendTotal + ' exercices de créativité à faire. ' + (rec && rec.titulo ? 'Ma recommandation du jour : «' + rec.titulo + ' ». Dix minutes suffisent pour que tu revoies des blagues là où avant tu ne voyais que des problèmes.' : '')) : '') +
        '<div class="crea-toolbar no-print">' +
        '<button type="button" class="btn" data-random>🎲 Exercice aléatoire</button>' +
        '<label class="crea-buscar">Chercher <input id="crea-q" type="search" placeholder="sujet, mot de l’énoncé…" autocomplete="off"></label>' +
        '<label>Catégorie <select id="filtro-cat"><option value="">Toutes</option>' +
        cats.map(function (c) { return '<option value="' + UTIL.esc(c) + '">' + UTIL.esc(c) + '</option>'; }).join('') +
        '</select></label>' +
        '<label>Niveau <select id="filtro-nivel"><option value="">Tous</option>' +
        nivs.map(function (n) { return '<option value="' + UTIL.esc(n) + '">' + UTIL.esc(n) + '</option>'; }).join('') +
        '</select></label>' +
        '<label>État <select id="filtro-estado"><option value="">Tous</option>' +
        '<option value="pendientes"' + (filtros.estado === 'pendientes' ? ' selected' : '') + '>À faire</option>' +
        '<option value="hechas"' + (filtros.estado === 'hechas' ? ' selected' : '') + '>Faits</option>' +
        '<option value="favoritos"' + (filtros.estado === 'favoritos' ? ' selected' : '') + '>Favoris</option>' +
        '</select></label>' +
        '</div>' +
        '<div id="crea-lista" class="exercises"></div>';

      view.querySelector('#filtro-cat').value = filtros.cat;
      view.querySelector('#filtro-nivel').value = filtros.nivel;

      view.querySelector('#filtro-cat').addEventListener('change', function (e) { filtros.cat = e.target.value; renderLista(view); });
      view.querySelector('#filtro-nivel').addEventListener('change', function (e) { filtros.nivel = e.target.value; renderLista(view); });
      view.querySelector('#filtro-estado').addEventListener('change', function (e) { filtros.estado = e.target.value; renderLista(view); });

      view.querySelector('#crea-q').addEventListener('input', UTIL.debounce(function (e) {
        filtros.q = normTxt(e.target.value.trim());
        renderLista(view);
      }, 150));

      function azarConReloj() {
        var exs = window.DATA.creatividad.filter(pasa);
        if (!exs.length) exs = window.DATA.creatividad;
        var ex = exs[Math.floor(Math.random() * exs.length)];
        filtros = { cat: ex.cat, nivel: '', estado: '', q: '' };
        view.querySelector('#filtro-cat').value = filtros.cat;
        view.querySelector('#filtro-nivel').value = '';
        view.querySelector('#filtro-estado').value = '';
        renderLista(view);
        var card = document.getElementById('ex-' + ex.id);
        if (card) {
          card.scrollIntoView({ behavior: 'smooth', block: 'start' });
          card.classList.add('flash');
          setTimeout(function () { card.classList.remove('flash'); }, 1600);
          var primerCampo = card.querySelector('[data-fkey]');
          if (primerCampo) primerCampo.focus();
        }
        if (window.TIMER) window.TIMER.start(5 * 60, 'Exercice : ' + (ex.titulo || ''));
      }

      view.querySelector('[data-random]').addEventListener('click', azarConReloj);

      renderLista(view);

      if (window.__sorprendeme) {
        window.__sorprendeme = false;
        azarConReloj();
      }
    }
  };
})();
