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
      '<form id="jw-nueva" class="jw-nueva"><label class="jw-campo">Tema de la telaraña (un tema que te obsesione, no un tema "gracioso")' +
      '<input class="in" id="jw-tema" list="jw-temas-ej" placeholder="Ej.: el coche compartido con mi hermano" autocomplete="off">' +
      '</label>' +
      '<datalist id="jw-temas-ej">' +
      ['El coche compartido con mi hermano', 'Mi raye: lo que me critican siempre', 'Las reuniones de trabajo', 'Comprar con mi madre', 'El gimnasio en enero'].map(function (t) { return '<option value="' + t + '"></option>'; }).join('') +
      '</datalist>' +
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

  function canvasHTML(w) {
    var Wd = 760, Hd = 400, cx = Wd / 2, cy = Hd / 2;
    var n = w.ramas.length;
    var rx = 295, ry = 148;
    var pts = w.ramas.map(function (r, i) {
      var ang = (2 * Math.PI * i) / Math.max(n, 1) - Math.PI / 2;
      return { x: cx + rx * Math.cos(ang), y: cy + ry * Math.sin(ang), t: (r.texto || 'rama ' + (i + 1)).slice(0, 30) };
    });
    var lineas = pts.map(function (p) {
      var dx = cx - p.x, dy = cy - p.y, len = Math.sqrt(dx * dx + dy * dy) || 1;
      var ex = p.x + (dx / len) * 118, ey = p.y + (dy / len) * 40;
      return '<line x1="' + p.x.toFixed(1) + '" y1="' + p.y.toFixed(1) + '" x2="' + ex.toFixed(1) + '" y2="' + ey.toFixed(1) + '" stroke="#94a0b0" stroke-width="1.4" marker-end="url(#jw-arrow)"/>';
    }).join('');
    var nodos = pts.map(function (p, i) {
      return '<g><title>' + UTIL.esc((w.ramas[i] || {}).texto || '') + '</title><circle cx="' + p.x.toFixed(1) + '" cy="' + p.y.toFixed(1) + '" r="10" style="fill:var(--accent)"/>' +
        '<text x="' + p.x.toFixed(1) + '" y="' + (p.y - 18).toFixed(1) + '" text-anchor="middle" font-size="13" font-weight="600" fill="currentColor">' + UTIL.esc(p.t) + '</text></g>';
    }).join('');
    return '<svg class="jw-canvas" viewBox="0 0 ' + Wd + ' ' + Hd + '" role="img" aria-label="Telaraña: tema en el centro y ramas alrededor">' +
      '<defs><marker id="jw-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 Z" fill="#94a0b0"/></marker></defs>' +
      lineas + nodos +
      '<rect x="' + (cx - 115) + '" y="' + (cy - 24) + '" width="230" height="48" rx="24" style="fill:var(--accent-soft, #eee)" stroke="#94a0b0" stroke-width="1.5"/>' +
      '<text x="' + cx + '" y="' + (cy + 5) + '" text-anchor="middle" font-size="13" font-weight="700" fill="currentColor">' + UTIL.esc(w.tema.slice(0, 32)) + '</text>' +
      '</svg>';
  }

  function renderTelarana(view, actions, w) {
    var html =
      '<header class="page-head"><p class="page-kicker">Joke Web</p><h2>' + UTIL.esc(w.tema) + '</h2>' +
      '<p class="page-sub">Trabaja en orden: centro → ramas → profundidad → colisiones. El canvas muestra tu telaraña actual.</p></header>' +
      '<section class="section"><h3>Paso 1 · El centro</h3><div class="section-body">' +
      '<input class="in" id="jw-tema-edit" value="' + UTIL.esc(w.tema) + '">' +
      '<button type="button" class="btn btn-ghost" id="jw-guardar-tema">Renombrar tema</button></div></section>' +

      '<section class="section"><h3>Paso 2 · Ramas de asociación (' + w.ramas.length + '/10)</h3><div class="section-body">' +
      (w.ramas.length ? canvasHTML(w) : '') +
      '<div class="jw-web">' +
      '<div class="jw-centro">' + UTIL.esc(w.tema) + '</div>' +
      (w.ramas.length ? w.ramas.map(function (r, i) {
        return '<div class="jw-rama" data-i="' + i + '" draggable="true">' +
          '<div class="jw-rama-head"><span class="jw-rama-num">' + (i + 1) + '</span>' +
          '<span class="jw-rama-drag" title="Arrastra la tarjeta para reordenar">☰</span>' +
          '<button type="button" class="btn btn-ghost btn-sm jw-rama-del" data-borrar-rama="' + i + '" title="Eliminar rama">✕</button></div>' +
          '<input class="in jw-texto" data-i="' + i + '" value="' + UTIL.esc(r.texto) + '" placeholder="Asociación ' + (i + 1) + '">' +
          '<textarea class="in jw-sub" data-i="' + i + '" rows="3" placeholder="Profundiza (opcional): quiénes aparecen, qué va mal, qué se repite, qué te da vergüenza…">' + UTIL.esc(r.sub || '') + '</textarea>' +
          '</div>';
      }).join('') : '<p class="muted">Sin ramas todavía.</p>') +
      '</div>' +
      '<button type="button" class="btn" id="jw-add-rama" ' + (w.ramas.length >= 10 ? 'disabled' : '') + '>+ Añadir rama</button>' +
      '</div></section>' +
      '<section class="section"><h3>Paso 3 · Colisiones: el Hadron Joke Collider (' + w.colisiones.length + ')</h3><div class="section-body">' +

      '<div class="inset jw-ejemplo"><strong>Cómo colisionar (método Holloway):</strong> elige dos ramas y hazte estas cuatro preguntas, en orden:<br>' +
      '1) ¿Qué pasa cuando el mundo de la rama A invade el de la rama B? (imagina la escena, no la gracia)<br>' +
      '2) ¿Quién manda en esa colisión? El desequilibrio de poder es cómico: uno siempre sale perdiendo.<br>' +
      '3) ¿Cuál es la PEOR versión posible del cruce? (ejercicio "la peor versión" del módulo 08)<br>' +
      '4) ¿Qué exagero hasta el absurdo y qué dejo literal?<br>' +
      '<strong>Ejemplos de verdad</strong> (de la telaraña "el coche compartido con mi hermano"):<br>' +
      '«él llega tarde» × «yo pago las reparaciones» → «Mi hermano dice que compartimos todo: él comparte el coche, yo comparto los gastos, los seguros y la terapeuta.» (pregunta 1: el mundo de él invade mi cartera; pregunta 2: yo pierdo)<br>' +
      '«yo taxista gratis» × «el coche huele a kebab» → «Soy taxista sin tarifa: me pagan en envoltorios de kebab.» (pregunta 3: la peor versión de mi "trabajo")<br>' +
      'Si el cruce solo produce una observación todavía no graciosa, guárdala igual: una observación honesta es una premisa esperando su remate (módulo 08).</div>' +
      '<div class="jw-colision-form">' +
      '<label class="jw-campo">Rama A<select id="jw-col-a" class="in">' + w.ramas.map(function (r, i) { return '<option value="' + i + '">' + UTIL.esc(r.texto || 'rama ' + (i + 1)) + '</option>'; }).join('') + '</select></label>' +
      '<span class="jw-x">✕</span>' +
      '<label class="jw-campo">Rama B<select id="jw-col-b" class="in">' + w.ramas.map(function (r, i) { return '<option value="' + i + '"' + (i === 1 ? ' selected' : '') + '>' + UTIL.esc(r.texto || 'rama ' + (i + 1)) + '</option>'; }).join('') + '</select></label>' +
      '</div>' +
      '<label class="jw-campo">El chiste (o la observación todavía no graciosa) que nace del cruce<textarea id="jw-col-texto" class="in" rows="3" placeholder="Imagina la escena y escríbela tal cual; el remate se pule después…"></textarea></label>' +
      '<button type="button" class="btn" id="jw-add-col" ' + (w.ramas.length < 2 ? 'disabled' : '') + '>Guardar colisión</button>' +
      (w.colisiones.length ? '<div class="jw-colisiones">' + w.colisiones.map(function (c, i) {
        return '<div class="jw-colision"><header><span class="jw-col-cruce">' + UTIL.esc((w.ramas[c.a] || {}).texto || '?') + ' ✕ ' + UTIL.esc((w.ramas[c.b] || {}).texto || '?') + '</span>' +
          '<span class="jw-col-btns"><button type="button" class="btn btn-ghost btn-sm" data-col-idea="' + i + '" title="Enviar al banco de ideas">→ idea</button>' +
          '<button type="button" class="btn btn-ghost btn-sm" data-col-borrar="' + i + '" title="Eliminar colisión">✕</button></span></header>' +
          '<p class="jw-col-texto">' + UTIL.esc(c.texto) + '</p></div>';
      }).join('') + '</div>' : '<p class="muted">Sin colisiones todavía.</p>') +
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
    (function () {
      var origen = null;
      view.querySelectorAll('.jw-rama').forEach(function (r) {
        r.addEventListener('dragstart', function (e) {
          origen = parseInt(r.getAttribute('data-i'), 10);
          r.classList.add('jw-drag');
          e.dataTransfer.effectAllowed = 'move';
          try { e.dataTransfer.setData('text/plain', String(origen)); } catch (err) { }
        });
        r.addEventListener('dragend', function () { r.classList.remove('jw-drag'); });
        r.addEventListener('dragover', function (e) { e.preventDefault(); e.dataTransfer.dropEffect = 'move'; r.classList.add('jw-over'); });
        r.addEventListener('dragleave', function () { r.classList.remove('jw-over'); });
        r.addEventListener('drop', function (e) {
          e.preventDefault();
          r.classList.remove('jw-over');
          var d = parseInt(r.getAttribute('data-i'), 10);
          if (isNaN(origen) || isNaN(d) || origen === d) return;
          var arr = w.ramas.slice();
          var mov = arr.splice(origen, 1)[0];
          arr.splice(d, 0, mov);
          persistir({ ramas: arr });
          recargar();
        });
      });
    })();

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
