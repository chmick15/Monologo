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
      cont.innerHTML = '<p class="muted">Ningún ejercicio coincide con estos filtros. Prueba a cambiar el estado o a quitar alguno.</p>';
      return;
    }
    var head = document.createElement('p');
    head.className = 'muted';
    head.textContent = exs.length + ' ejercicio(s) mostrados · ' + pend + ' pendiente(s) de hacer. Despliega cada card para hacerlo aquí mismo.';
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
        '<header class="page-head"><p class="page-kicker">Laboratorio diario</p>' +
        '<h2>Creatividad diaria</h2>' +
        '<p class="page-sub">Ejercicios cortos para mantener el músculo cómico. Puedes repetirlos tantas veces como quieras: cada respuesta se archiva en tu historial, nunca se pierde.</p></header>' +
        (window.NANARD ? window.NANARD.box('Te quedan ' + pendTotal + ' ejercicios de creatividad por hacer. ' + (rec && rec.titulo ? 'Mi recomendación de hoy: «' + rec.titulo + '». Diez minutos bastan para que vuelvas a ver chistes donde antes solo veías problemas.' : '')) : '') +
        '<div class="crea-toolbar no-print">' +
        '<button type="button" class="btn" data-random>🎲 Ejercicio aleatorio</button>' +
        '<label class="crea-buscar">Buscar <input id="crea-q" type="search" placeholder="tema, palabra del enunciado…" autocomplete="off"></label>' +
        '<label>Categoría <select id="filtro-cat"><option value="">Todas</option>' +
        cats.map(function (c) { return '<option value="' + UTIL.esc(c) + '">' + UTIL.esc(c) + '</option>'; }).join('') +
        '</select></label>' +
        '<label>Nivel <select id="filtro-nivel"><option value="">Todos</option>' +
        nivs.map(function (n) { return '<option value="' + UTIL.esc(n) + '">' + UTIL.esc(n) + '</option>'; }).join('') +
        '</select></label>' +
        '<label>Estado <select id="filtro-estado"><option value="">Todos</option>' +
        '<option value="pendientes"' + (filtros.estado === 'pendientes' ? ' selected' : '') + '>Pendientes</option>' +
        '<option value="hechas"' + (filtros.estado === 'hechas' ? ' selected' : '') + '>Hechos</option>' +
        '<option value="favoritos"' + (filtros.estado === 'favoritos' ? ' selected' : '') + '>Favoritos</option>' +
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
        if (window.TIMER) window.TIMER.start(5 * 60, 'Ejercicio: ' + (ex.titulo || ''));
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
