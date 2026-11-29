/* Laboratorio de creatividad diaria: filtros, generador aleatorio y tarjetas. */
(function () {
  'use strict';

  var filtros = { cat: '', nivel: '', soloFav: false };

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

  function pasa(ex) {
    if (filtros.cat && ex.cat !== filtros.cat) return false;
    if (filtros.nivel && ex.nivel !== filtros.nivel) return false;
    if (filtros.soloFav && !STORE.isFav(ex.id)) return false;
    return true;
  }

  function renderLista(view) {
    var cont = view.querySelector('#crea-lista');
    var exs = window.DATA.creatividad.filter(pasa);
    cont.innerHTML = '';
    if (!exs.length) {
      cont.innerHTML = '<p class="muted">Ningún ejercicio coincide con estos filtros. Prueba a quitar alguno.</p>';
      return;
    }
    var head = document.createElement('p');
    head.className = 'muted';
    head.textContent = exs.length + ' ejercicio(s) mostrados.';
    cont.appendChild(head);
    RENDER.renderInto(cont, exs, { meta: true });
  }

  window.CREATIVITY = {
    render: function (view, actions) {
      var cats = categorias();
      var nivs = niveles();
      view.innerHTML =
        '<header class="page-head"><p class="page-kicker">Laboratorio diario</p>' +
        '<h2>Creatividad diaria</h2>' +
        '<p class="page-sub">Ejercicios cortos para mantener el músculo cómico. Puedes repetirlos tantas veces como quieras: cada respuesta se archiva en tu historial, nunca se pierde.</p></header>' +
        '<div class="crea-toolbar no-print">' +
        '<button type="button" class="btn" data-random>🎲 Ejercicio aleatorio</button>' +
        '<label>Categoría <select id="filtro-cat"><option value="">Todas</option>' +
        cats.map(function (c) { return '<option value="' + UTIL.esc(c) + '">' + UTIL.esc(c) + '</option>'; }).join('') +
        '</select></label>' +
        '<label>Nivel <select id="filtro-nivel"><option value="">Todos</option>' +
        nivs.map(function (n) { return '<option value="' + UTIL.esc(n) + '">' + UTIL.esc(n) + '</option>'; }).join('') +
        '</select></label>' +
        '<label class="check-label"><input type="checkbox" id="filtro-fav"> Solo favoritos</label>' +
        '</div>' +
        '<div id="crea-lista" class="exercises"></div>';

      view.querySelector('#filtro-cat').value = filtros.cat;
      view.querySelector('#filtro-nivel').value = filtros.nivel;
      view.querySelector('#filtro-fav').checked = filtros.soloFav;

      view.querySelector('#filtro-cat').addEventListener('change', function (e) { filtros.cat = e.target.value; renderLista(view); });
      view.querySelector('#filtro-nivel').addEventListener('change', function (e) { filtros.nivel = e.target.value; renderLista(view); });
      view.querySelector('#filtro-fav').addEventListener('change', function (e) { filtros.soloFav = e.target.checked; renderLista(view); });

      function azarConReloj() {
        var exs = window.DATA.creatividad.filter(pasa);
        if (!exs.length) exs = window.DATA.creatividad;
        var ex = exs[Math.floor(Math.random() * exs.length)];
        filtros = { cat: ex.cat, nivel: '', soloFav: false };
        view.querySelector('#filtro-cat').value = filtros.cat;
        view.querySelector('#filtro-nivel').value = '';
        view.querySelector('#filtro-fav').checked = false;
        renderLista(view);
        var card = document.getElementById('ex-' + ex.id);
        if (card) {
          card.scrollIntoView({ behavior: 'smooth', block: 'start' });
          card.classList.add('flash');
          setTimeout(function () { card.classList.remove('flash'); }, 1600);
          var primerCampo = card.querySelector('[data-fkey]');
          if (primerCampo) primerCampo.focus();
        }
        if (window.TIMER) window.TIMER.start(5 * 60, 'Ejercicio: ' + (ex.titulo || ''));
      }

      view.querySelector('[data-random]').addEventListener('click', azarConReloj);

      renderLista(view);

      if (window.__sorprendeme) {
        window.__sorprendeme = false;
        azarConReloj();
      }

      if (window.EXPORTER) window.EXPORTER.mount(actions, { type: 'creatividad', titulo: 'Laboratorio de creatividad — enunciados' });
    }
  };
})();
