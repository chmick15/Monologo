/* Joke Web: herramienta interactiva basada en el método de Sally Holloway
   (The Serious Guide to Joke Writing, 2010). Telaña de asociaciones sobre
   un tema, colisiones entre ramas (el "Hadron Joke Collider") y envío de
   resultados al banco de ideas. Redacción original en español.
   Persistencia: STORE.data.jokewebs[{ id, tema, ramas, colisiones }]. */
(function () {
  'use strict';

  var J = {};

  function renderLista(view, actions) {
    var lista = STORE.data.jokewebs;
    view.innerHTML =
      '<header class="page-head"><p class="page-kicker">Herramientas</p><h2>Joke Web</h2>' +
      '<p class="page-sub">El método de Sally Holloway (The Serious Guide to Joke Writing) para escribir chistes «a pedido» sobre cualquier tema: una telaraña de asociaciones alrededor de tu tema, y después colisiones entre ramas para encontrar el chiste. Todo se guarda y se puede enviar al banco de ideas.</p></header>' +
      '<section class="section"><h3>Nueva telaraña</h3><div class="section-body">' +
      '<form id="jw-nueva"><input class="in" id="jw-tema" placeholder="Tema (ej.: el coche compartido con mi hermano)">' +
      '<button type="submit" class="btn">Crear telaraña</button></form>' +
      '<div class="inset jw-ejemplo"><strong>Cómo funciona (4 pasos):</strong> 1) escribe tu tema en el centro; 2) llena las ramas con asociaciones <em>honestas</em> (aún no graciosas): quién aparece, qué va mal, qué se repite, qué temes, qué te da vergüenza; 3) profundiza cada rama con sus propias asociaciones en la nota de cada rama; 4) colisiona ramas: cruza dos asociaciones y busca el chiste en la zona de impacto. El chiste casi nunca está en una rama: aparece al estrellar dos contra otra.</div>' +
      '<div class="inset jw-ejemplo"><strong>Ejemplo trabajado — tema: «el coche compartido con mi hermano».</strong> Ramas honestas: <em>él</em> (llega tarde, pide favores, nunca pone gasolina), <em>yo</em> (taxista gratis, nervioso, pago las reparaciones), <em>el coche</em> (huele a kebab, radio secuestrada, repuesto en el asiento). Colisiono «él llega tarde» × «yo pago las reparaciones» y sale: «Mi hermano y yo compartimos coche: él comparte el coche, yo comparto los gastos, los seguros y la terapeuta.» Fíjate: ninguna rama era graciosa por sí sola; el chiste apareció al cruzar dos verdades aburridas.</div>' +
      '<button type="button" class="btn btn-ghost" data-jw-demo>Probar con este ejemplo</button></div></section>' +
      '<section class="section"><h3>Mis telarañas (' + lista.length + ')</h3><div class="section-body">' +
      (lista.length ? lista.map(function (w) {
        return '<article class="item-row"><span class="item-main"><a href="#/jokeweb/' + w.id + '">' + UTIL.esc(w.tema) + '</a>' +
          '<span class="muted"> · ' + w.ramas.length + ' ramas · ' + w.colisiones.length + ' colisiones · ' + UTIL.fmtDate(w.modificado) + '</span></span>' +
          '<button type="button" class="btn btn-ghost btn-sm" data-del-jw="' + w.id + '">Eliminar</button></article>';
      }).join('') : '<p class="muted">Aún no hay telarañas. Empieza por un tema que te obsesione (tu raye del módulo 01 funciona muy bien como centro).</p>') +
      '</div></section>';

    view.querySelector('#jw-nueva').addEventListener('submit', function (e) {
      e.preventDefault();
      var w = STORE.addJokeweb({ tema: view.querySelector('#jw-tema').value.trim() });
      window.location.hash = '#/jokeweb/' + w.id;
      window.dispatchEvent(new HashChangeEvent('hashchange'));
    });
    view.querySelector('[data-jw-demo]').addEventListener('click', function () {
      var w = STORE.addJokeweb({
        tema: 'El coche compartido con mi hermano',
        ramas: [
          { texto: 'Él: llega tarde siempre', sub: 'minutos, excusas, llamadas desde el portal' },
          { texto: 'Él: pide favores', sub: 'llevar muebles, recoger primos, mudanzas exprés' },
          { texto: 'Él: nunca pone gasolina', sub: 'deja el depósito en reserva sagrada' },
          { texto: 'Yo: taxista gratis', sub: 'turnos de conducción, propinas que nunca llegan' },
          { texto: 'Yo: pago las reparaciones', sub: 'facturas, neumáticos, el taller ya me saluda' },
          { texto: 'El coche: huele a kebab', sub: 'restos, envoltorios, arqueología urbana' },
          { texto: 'El coche: radio secuestrada', sub: 'una sola emisora, volumen pactado por él' }
        ],
        colisiones: [
          { a: 0, b: 4, texto: 'Mi hermano dice que compartimos todo: él comparte el coche, yo comparto los gastos, los seguros y la terapeuta.' },
          { a: 3, b: 5, texto: 'Soy taxista sin tarifa: me pagan en envoltorios de kebab.' }
        ]
      });
      window.location.hash = '#/jokeweb/' + w.id;
      window.dispatchEvent(new HashChangeEvent('hashchange'));
    });
    view.querySelectorAll('[data-del-jw]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        if (!window.confirm('¿Eliminar esta telaraña?')) return;
        STORE.deleteJokeweb(btn.getAttribute('data-del-jw'));
        J.render(view, actions, '');
      });
    });
  }

  J.render = function (view, actions, arg) {
    if (!arg) { renderLista(view, actions); return; }
    var w = STORE.data.jokewebs.find(function (x) { return x.id === arg; });
    if (!w) {
      view.innerHTML = '<header class="page-head"><h2>Telaraña no encontrada</h2></header>';
      return;
    }
    renderTelarana(view, actions, w);
  };

  function renderTelarana(view, actions, w) {
    var html =
      '<header class="page-head"><p class="page-kicker">Joke Web</p><h2>' + UTIL.esc(w.tema) + '</h2>' +
      '<p class="page-sub">Paso 1–2: ramas de asociación. Paso 3: profundidad (opcional, en la nota de cada rama). Paso 4: colisiones.</p></header>' +
      '<section class="section"><h3>Centro</h3><div class="section-body">' +
      '<input class="in" id="jw-tema-edit" value="' + UTIL.esc(w.tema) + '">' +
      '<button type="button" class="btn btn-ghost" id="jw-guardar-tema">Renombrar tema</button></div></section>' +

      '<section class="section"><h3>Ramas de asociación (' + w.ramas.length + '/10)</h3><div class="section-body">' +
      '<div class="jw-web">' +
      '<div class="jw-centro">' + UTIL.esc(w.tema) + '</div>' +
      (w.ramas.length ? w.ramas.map(function (r, i) {
        return '<div class="jw-rama" data-i="' + i + '">' +
          '<input class="in jw-texto" data-i="' + i + '" value="' + UTIL.esc(r.texto) + '" placeholder="Asociación ' + (i + 1) + '">' +
          '<textarea class="in jw-sub" data-i="' + i + '" rows="2" placeholder="Profundiza (opcional): quiénes, qué va mal, qué se repite…">' + UTIL.esc(r.sub || '') + '</textarea>' +
          '<button type="button" class="btn btn-ghost btn-sm" data-borrar-rama="' + i + '">✕ rama</button>' +
          '</div>';
      }).join('') : '<p class="muted">Sin ramas todavía.</p>') +
      '</div>' +
      '<button type="button" class="btn" id="jw-add-rama" ' + (w.ramas.length >= 10 ? 'disabled' : '') + '>+ Añadir rama</button>' +
      '</div></section>' +

      '<section class="section"><h3>Colisiones (' + w.colisiones.length + ')</h3><div class="section-body">' +
      '<p class="muted">Elige dos ramas y crúzalas: ¿qué pasa cuando el mundo de la rama A invade el de la rama B? Escribe el chiste que aparece (o la observación que todavía no lo es).</p>' +
      '<div class="jw-colision-form">' +
      '<select id="jw-col-a" class="in">' + w.ramas.map(function (r, i) { return '<option value="' + i + '">' + UTIL.esc(r.texto || 'rama ' + (i + 1)) + '</option>'; }).join('') + '</select>' +
      '<span class="jw-x">✕</span>' +
      '<select id="jw-col-b" class="in">' + w.ramas.map(function (r, i) { return '<option value="' + i + '"' + (i === 1 ? ' selected' : '') + '>' + UTIL.esc(r.texto || 'rama ' + (i + 1)) + '</option>'; }).join('') + '</select>' +
      '</div>' +
      '<textarea id="jw-col-texto" class="in" rows="3" placeholder="El chiste que nace de la colisión…"></textarea>' +
      '<button type="button" class="btn" id="jw-add-col" ' + (w.ramas.length < 2 ? 'disabled' : '') + '>Guardar colisión</button>' +
      (w.colisiones.length ? '<ul class="compact">' + w.colisiones.map(function (c, i) {
        return '<li><strong>' + UTIL.esc((w.ramas[c.a] || {}).texto || '?') + ' ✕ ' + UTIL.esc((w.ramas[c.b] || {}).texto || '?') + ':</strong> ' +
          UTIL.esc(c.texto) + ' <button type="button" class="btn btn-ghost btn-sm" data-col-idea="' + i + '">→ idea</button>' +
          ' <button type="button" class="btn btn-ghost btn-sm" data-col-borrar="' + i + '">✕</button></li>';
      }).join('') + '</ul>' : '<p class="muted">Sin colisiones todavía.</p>') +
      '</div></section>';

    view.innerHTML = html;

    function persistir(campos) {
      STORE.updateJokeweb(w.id, campos);
    }
    function recargar() { J.render(view, actions, w.id); }

    view.querySelector('#jw-guardar-tema').addEventListener('click', function () {
      persistir({ tema: view.querySelector('#jw-tema-edit').value.trim() || w.tema });
      recargar();
    });
    view.querySelector('#jw-add-rama').addEventListener('click', function () {
      var ramas = w.ramas.concat([{ texto: '', sub: '' }]);
      persistir({ ramas: ramas });
      recargar();
    });
    view.querySelectorAll('.jw-texto').forEach(function (inp) {
      inp.addEventListener('change', function () {
        var i = parseInt(inp.getAttribute('data-i'), 10);
        w.ramas[i].texto = inp.value;
        persistir({ ramas: w.ramas });
      });
    });
    view.querySelectorAll('.jw-sub').forEach(function (ta) {
      ta.addEventListener('change', function () {
        var i = parseInt(ta.getAttribute('data-i'), 10);
        w.ramas[i].sub = ta.value;
        persistir({ ramas: w.ramas });
      });
    });
    view.querySelectorAll('[data-borrar-rama]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        w.ramas.splice(parseInt(btn.getAttribute('data-borrar-rama'), 10), 1);
        persistir({ ramas: w.ramas });
        recargar();
      });
    });
    view.querySelector('#jw-add-col').addEventListener('click', function () {
      var a = parseInt(view.querySelector('#jw-col-a').value, 10);
      var b = parseInt(view.querySelector('#jw-col-b').value, 10);
      var texto = view.querySelector('#jw-col-texto').value.trim();
      if (isNaN(a) || isNaN(b) || !texto) { UTIL.toast('Elige dos ramas y escribe el chiste.', 'err'); return; }
      w.colisiones.push({ a: a, b: b, texto: texto, fecha: UTIL.nowISO() });
      persistir({ colisiones: w.colisiones });
      recargar();
    });
    view.querySelectorAll('[data-col-borrar]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        w.colisiones.splice(parseInt(btn.getAttribute('data-col-borrar'), 10), 1);
        persistir({ colisiones: w.colisiones });
        recargar();
      });
    });
    view.querySelectorAll('[data-col-idea]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var c = w.colisiones[parseInt(btn.getAttribute('data-col-idea'), 10)];
        if (!c) return;
        STORE.addIdea({
          titulo: 'Colisión: ' + ((w.ramas[c.a] || {}).texto || '?') + ' ✕ ' + ((w.ramas[c.b] || {}).texto || '?'),
          idea: c.texto,
          tema: w.tema,
          estado: 'Idea',
          etiquetas: ['joke-web']
        });
        UTIL.toast('Enviada al banco de ideas.');
      });
    });
  }

  window.JOKEWEB = J;
})();
