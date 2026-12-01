/* Comedy Buddy: taller de trabajo sobre el contenido de un perfil .nrd importado.
   El cuaderno sigue siendo la unica fuente de verdad: el .nrd se lee en memoria,
   la copia de trabajo vive en la zona separada data.buddy (nunca duplicada en
   textos/bits/chistes) y "Enviar a mi cuaderno" actualiza el elemento si ya
   existe (misma id) o lo crea una sola vez. */
(function () {
  'use strict';
  if (!window.UTIL || !window.STORE) return;
  var U = window.UTIL;
  var B = {};

  var PLURAL = { idea: 'ideas', chiste: 'chistes', bit: 'bits', texto: 'textos' };
  var NOMBRE = { idea: 'Idea', chiste: 'Chiste', bit: 'Bit', texto: 'Texto' };
  var EMOJI = { idea: '\uD83D\uDCA1', chiste: '\uD83D\uDE02', bit: '\uD83C\uDFAC', texto: '\uD83D\uDCDD' };
  var CAMPOS = {
    texto: [{ k: 'contenido', etiqueta: 'Texto' }],
    bit: [{ k: 'texto', etiqueta: 'Texto del bit' }],
    chiste: [{ k: 'setup', etiqueta: 'Preparaci\u00f3n' }, { k: 'punchline', etiqueta: 'Remate' }],
    idea: [{ k: 'idea', etiqueta: 'Idea' }]
  };
  var NANARD_TIP = {
    texto: 'Lee tu texto en voz alta: lo que te haga dudar al decirlo, lo dudar\u00e1 el p\u00fablico. Recorta antes de a\u00f1adir.',
    bit: 'Un bit es una escalera, no un muro: cada p\u00e1rrafo debe subir la tensi\u00f3n hasta el remate final.',
    chiste: 'El remate vive en la \u00faltima palabra. Si hay una frase despu\u00e9s del golpe, m\u00fadela o c\u00f3rtala.',
    idea: 'Una idea buena es una opini\u00f3n con \u00e1ngulo: si no molesta un poco, probablemente no diga nada.'
  };

  B._data = null;
  B._sel = null;
  B._aviso = '';
  B._msg = '';
  B._view = null;

  function norm(t) {
    return String(t || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  }

  function itemsDe(tipo, data) {
    return (data && data[PLURAL[tipo]]) || [];
  }

  function tituloDe(tipo, it) {
    if (tipo === 'chiste') return it.premisa || 'Chiste sin premisa';
    return it.titulo || (NOMBRE[tipo] + ' sin t\u00edtulo');
  }

  function textoCampo(it, campo) { return String(it[campo] || ''); }

  B.conteo = function () {
    var out = {};
    if (!B._data) return out;
    Object.keys(PLURAL).forEach(function (tipo) { out[tipo] = itemsDe(tipo, B._data).length; });
    return out;
  };

  function enCuaderno(tipo, id) {
    var arr = window.STORE.data[PLURAL[tipo]] || [];
    return arr.filter(function (x) { return x.id === id; })[0] || null;
  }
  B.enCuaderno = enCuaderno;

  function entryKey(tipo, id) { return tipo + ':' + id; }

  function entrada(tipo, id) {
    return window.STORE.buddyGet(entryKey(tipo, id));
  }

  B.importar = function (texto, frase) {
    var r = window.STORE.importNRD(texto, frase);
    if (!r.ok) { B._data = null; B._sel = null; B._aviso = r.error; return r; }
    var d;
    try { d = JSON.parse(r.json); } catch (e) { B._data = null; B._aviso = 'Contenido ilegible.'; return { ok: false, error: B._aviso }; }
    B._data = d;
    B._sel = null;
    B._aviso = '';
    return { ok: true, conteo: B.conteo(), nombre: r.nombre || '' };
  };

  /* ---------- Diff linea a linea (LCS) ---------- */
  function diffLineas(orig, copia) {
    var a = String(orig || '').split('\n');
    var b = String(copia || '').split('\n');
    var n = a.length, m = b.length;
    var dp = [], i, j;
    for (i = 0; i <= n; i++) dp.push(new Array(m + 1).fill(0));
    for (i = n - 1; i >= 0; i--) {
      for (j = m - 1; j >= 0; j--) {
        dp[i][j] = a[i] === b[j] ? dp[i + 1][j + 1] + 1 : Math.max(dp[i + 1][j], dp[i][j + 1]);
      }
    }
    var out = [], x = 0, y = 0;
    while (x < n && y < m) {
      if (a[x] === b[y]) { out.push({ t: ' ', s: a[x] }); x++; y++; }
      else if (dp[x + 1][y] >= dp[x][y + 1]) { out.push({ t: '-', s: a[x] }); x++; }
      else { out.push({ t: '+', s: b[y] }); y++; }
    }
    while (x < n) { out.push({ t: '-', s: a[x] }); x++; }
    while (y < m) { out.push({ t: '+', s: b[y] }); y++; }
    return out;
  }

  function diffHTML(orig, copia) {
    var lineas = diffLineas(orig, copia);
    var cambios = lineas.filter(function (l) { return l.t !== ' '; }).length;
    if (!cambios) return '<div class="buddy-diff"><span class="d-eq">Sin cambios respecto al original.</span></div>';
    return '<div class="buddy-diff">' + lineas.map(function (l) {
      if (l.t === '+') return '<span class="d-ins">+ ' + U.esc(l.s) + '</span>';
      if (l.t === '-') return '<span class="d-del">\u2212 ' + U.esc(l.s) + '</span>';
      return '<span class="d-eq">  ' + U.esc(l.s) + '</span>';
    }).join('') + '</div>';
  }

  /* ---------- Copia de trabajo (zona buddy separada) ---------- */
  function copiaActual(tipo, it) {
    var e = entrada(tipo, it.id);
    var campos = {};
    CAMPOS[tipo].forEach(function (c) {
      campos[c.k] = e && e.campos && e.campos[c.k] !== undefined ? e.campos[c.k] : textoCampo(it, c.k);
    });
    return campos;
  }

  function guardarCopia(tipo, it, campos) {
    var e = entrada(tipo, it.id) || { tipo: tipo, refId: it.id, titulo: tituloDe(tipo, it), comentarios: [], creado: U.nowISO() };
    e.origen = {};
    CAMPOS[tipo].forEach(function (c) { e.origen[c.k] = textoCampo(it, c.k); });
    e.campos = campos;
    e.titulo = tituloDe(tipo, it);
    e.actualizado = U.nowISO();
    window.STORE.buddySave(entryKey(tipo, it.id), e);
    return e;
  }

  function enviarACuaderno(tipo, it, campos) {
    var existente = enCuaderno(tipo, it.id);
    var titulo = tituloDe(tipo, it);
    if (tipo === 'texto') {
      if (existente) { window.STORE.saveTexto(it.id, { contenido: campos.contenido }); return 'actualizado'; }
      window.STORE.addTexto({ titulo: titulo, contenido: campos.contenido, estado: 'En desarrollo' });
    } else if (tipo === 'bit') {
      if (existente) { window.STORE.updateBit(it.id, { texto: campos.texto }); return 'actualizado'; }
      window.STORE.addBit({ titulo: titulo, texto: campos.texto, estado: 'En desarrollo' });
    } else if (tipo === 'chiste') {
      if (existente) { window.STORE.updateChiste(it.id, { setup: campos.setup, punchline: campos.punchline }); return 'actualizado'; }
      window.STORE.addChiste({ premisa: titulo, setup: campos.setup, punchline: campos.punchline, estado: 'En desarrollo' });
    } else {
      if (existente) { window.STORE.updateIdea(it.id, { idea: campos.idea }); return 'actualizado'; }
      window.STORE.addIdea({ titulo: titulo, idea: campos.idea, estado: 'En desarrollo' });
    }
    return 'creado';
  }

  function estadoDeCopia(tipo, it, e) {
    if (!e || !e.campos) return null;
    var mod = CAMPOS[tipo].some(function (c) {
      if (e.campos[c.k] === undefined) return false;
      var orig = e.origen && e.origen[c.k] !== undefined ? e.origen[c.k] : textoCampo(it, c.k);
      return e.campos[c.k] !== orig;
    });
    return { mod: mod };
  }

  /* ---------- Render ---------- */
  B.render = function (view) {
    B._view = view;
    if (B._sel) { renderTaller(view); return; }
    var conteo = B.conteo();
    var hay = B._data && Object.keys(conteo).some(function (k) { return conteo[k] > 0; });

    var grupos = '';
    if (hay) {
      grupos = Object.keys(PLURAL).map(function (tipo) {
        var items = itemsDe(tipo, B._data);
        if (!items.length) return '';
        var tarjetas = items.map(function (it) {
          var enCarnet = !!enCuaderno(tipo, it.id);
          var e = entrada(tipo, it.id);
          var estadoCopia = estadoDeCopia(tipo, it, e);
          return '<div class="esc-fila">' +
            '<span aria-hidden="true">' + EMOJI[tipo] + '</span>' +
            '<span class="esc-tit">' + U.esc(tituloDe(tipo, it)) + '</span>' +
            (enCarnet ? '<span class="chip buddy-badge">\u2713 ya est\u00e1 en tu cuaderno</span>' : '<span class="chip">material del perfil</span>') +
            (estadoCopia ? '<span class="chip' + (estadoCopia.mod ? ' st-probado' : '') + '">' + (estadoCopia.mod ? '\u270f copia modificada' : 'copia sin cambios') + '</span>' : '') +
            (e && e.enviado ? '<span class="chip">\u2197 paquete enviado el ' + U.esc(String(e.enviado).slice(0, 10)) + '</span>' : '') +
            '<button type="button" class="btn btn-sm" data-buddy-abrir="' + tipo + ':' + it.id + '">Abrir taller de trabajo</button>' +
            '</div>';
        }).join('');
        return '<section class="section"><h3>' + EMOJI[tipo] + ' ' + NOMBRE[tipo] + 's (' + items.length + ')</h3><div class="section-body">' + tarjetas + '</div></section>';
      }).join('');
    }

    view.innerHTML =
      '<header class="page-head"><p class="page-kicker">Cuaderno</p><h2>Comedy Buddy</h2>' +
      '<p class="page-sub">Abre el perfil .nrd de otro comediante (o tu propia copia) y trabaja encima: el original queda a la izquierda, tu copia a la derecha con los cambios resaltados, y nada entra en tu cuaderno sin que lo decidas. Para probar, abre el archivo <code>perfil-ejemplo.nrd</code> incluido en el taller.</p></header>' +
      (B._aviso ? '<div class="section"><div class="section-body"><p class="chip st-archivado">' + U.esc(B._aviso) + '</p></div></div>' : '') +
      (B._msg ? '<p class="muted" id="buddy-msg">' + U.esc(B._msg) + '</p>' : '') +
      '<section class="section"><h3>1 \u00b7 Abrir un perfil .nrd</h3><div class="section-body">' +
      '<div class="form-grid">' +
      '<label>Archivo .nrd<input type="file" id="buddy-file" accept=".nrd,.json,application/json"></label>' +
      '<label>Frase contrase\u00f1a (solo si el archivo va cifrado)<input id="buddy-frase" type="password" placeholder="D\u00e9jalo vac\u00edo si no lleva cifrado"></label>' +
      '</div>' +
      (hay ? '<p class="muted">' + Object.keys(PLURAL).filter(function (t) { return conteo[t]; }).map(function (t) { return conteo[t] + ' ' + NOMBRE[t].toLowerCase() + (conteo[t] === 1 ? '' : 's'); }).join(' \u00b7 ') + ' detectados en el perfil.</p>' : '') +
      '</div></section>' +
      (hay ? '<section class="section"><h3>2 \u00b7 Elige qu\u00e9 trabajar</h3><div class="section-body">' + grupos + '</div></section>'
           : '<section class="section"><h3>2 \u00b7 Elige qu\u00e9 trabajar</h3><div class="section-body"><p class="muted">Importa un perfil .nrd para ver aqu\u00ed sus ideas, chistes, bits y textos, detectados autom\u00e1ticamente.</p></div></section>');

    var file = view.querySelector('#buddy-file');
    file.addEventListener('change', function () {
      var f = file.files[0];
      if (!f) return;
      var reader = new FileReader();
      reader.onload = function () {
        var frase = view.querySelector('#buddy-frase').value;
        var r = B.importar(String(reader.result), frase);
        B._msg = r.ok ? 'Perfil abierto: ' + (r.nombre ? '"' + r.nombre + '" \u00b7 ' : '') + Object.keys(r.conteo).filter(function (t) { return r.conteo[t]; }).map(function (t) { return r.conteo[t] + ' ' + NOMBRE[t].toLowerCase() + (r.conteo[t] === 1 ? '' : 's'); }).join(' \u00b7 ') + '.' : '';
        B.render(view);
      };
      reader.readAsText(f);
    });
    view.querySelectorAll('[data-buddy-abrir]').forEach(function (b) {
      b.addEventListener('click', function () {
        var parts = b.getAttribute('data-buddy-abrir').split(':');
        B._sel = { tipo: parts[0], id: parts[1] };
        B.render(view);
      });
    });
  };

  function renderTaller(view) {
    var tipo = B._sel.tipo;
    var it = itemsDe(tipo, B._data).filter(function (x) { return x.id === B._sel.id; })[0];
    if (!it) { B._sel = null; B.render(view); return; }
    var campos = copiaActual(tipo, it);
    var e = entrada(tipo, it.id);
    var comentarios = (e && e.comentarios) || [];

    var columnas = CAMPOS[tipo].map(function (c) {
      return '<div class="buddy-panel">' +
        '<h4>' + U.esc(c.etiqueta) + ' (tu copia)</h4>' +
        '<div class="buddy-copia"><textarea id="buddy-campo-' + c.k + '" data-buddy-campo="' + c.k + '">' + U.esc(campos[c.k]) + '</textarea></div>' +
        '<div data-buddy-diff="' + c.k + '">' + diffHTML(textoCampo(it, c.k), campos[c.k]) + '</div>' +
        '</div>';
    }).join('');

    var origenHTML = CAMPOS[tipo].map(function (c) {
      return '<div class="buddy-panel"><h4>' + U.esc(c.etiqueta) + ' (original)</h4><p class="buddy-origen-txt">' + U.esc(textoCampo(it, c.k) || '(vac\u00edo)') + '</p></div>';
    }).join('');

    var comHTML = comentarios.length
      ? comentarios.map(function (c, idx) {
          return '<div class="buddy-com-item' + (c.hecho ? ' hecho' : '') + '">' +
            '<button type="button" class="btn btn-sm btn-ghost" data-buddy-com-toggle="' + idx + '">' + (c.hecho ? '\u2713 tratado' : '\u25cb a tratar') + '</button>' +
            '<span class="buddy-com-txt">' + U.esc(c.texto) + ' <em class="muted">\u00b7 ' + U.esc(String(c.fecha || '').slice(0, 10)) + '</em></span>' +
            '</div>';
        }).join('')
      : '<p class="muted">Sin comentarios todav\u00eda: apunta lo que quieras corregir o probar.</p>';

    view.innerHTML =
      '<header class="page-head"><p class="page-kicker">Comedy Buddy</p><h2>' + EMOJI[tipo] + ' ' + U.esc(tituloDe(tipo, it)) + '</h2>' +
      '<p class="page-sub">Original a la izquierda (solo lectura), tu copia a la derecha con los cambios resaltados. La copia vive en tu zona Buddy: tu cuaderno no se toca hasta que pulses \u00abEnviar a mi cuaderno\u00bb.</p></header>' +
      (enCuaderno(tipo, it.id) ? '<p class="muted">\u2713 Este elemento ya est\u00e1 en tu cuaderno: al enviar, se actualiza (el texto guarda una versi\u00f3n en su historial). Nunca se duplica.</p>' : '<p class="muted">Este elemento a\u00fan no est\u00e1 en tu cuaderno: al enviar se crear\u00e1 una sola vez.</p>') +
      '<div class="buddy-cols">' +
      '<div class="buddy-origen">' + origenHTML + '</div>' +
      '<div class="buddy-copia-col">' + columnas +
        '<div class="buddy-nanard">\uD83E\uDDBE <strong>Nanard:</strong> ' + NANARD_TIP[tipo] + '</div>' +
        '<div class="buddy-com">' +
        '<h4>Comentarios</h4>' + comHTML +
        '<div class="form-grid"><label>Nuevo comentario<input id="buddy-com-txt" type="text" placeholder="\u00bfQu\u00e9 probar aqu\u00ed?"></label></div>' +
        '<div class="nb-actions">' +
        '<button type="button" class="btn btn-ghost" data-buddy-com-add>A\u00f1adir comentario</button>' +
        '<button type="button" class="btn" data-buddy-guardar>Guardar copia</button>' +
        '<button type="button" class="btn" data-buddy-enviar>\u21AA Enviar a mi cuaderno</button>' +
        '<button type="button" class="btn btn-ghost" data-buddy-volver>\u2190 Volver a la lista</button>' +
        '</div></div></div>' +
      '</div>';

    function camposDeVista() {
      var out = {};
      view.querySelectorAll('[data-buddy-campo]').forEach(function (ta) { out[ta.getAttribute('data-buddy-campo')] = ta.value; });
      return out;
    }
    view.querySelectorAll('[data-buddy-campo]').forEach(function (ta) {
      ta.addEventListener('input', function () {
        var k = ta.getAttribute('data-buddy-campo');
        var zona = view.querySelector('[data-buddy-diff="' + k + '"]');
        if (zona) zona.innerHTML = diffHTML(textoCampo(it, k), ta.value);
      });
    });
    view.querySelector('[data-buddy-guardar]').addEventListener('click', function () {
      guardarCopia(tipo, it, camposDeVista());
      U.toast('Copia guardada en tu zona Buddy (el cuaderno no cambia).');
    });
    view.querySelector('[data-buddy-com-add]').addEventListener('click', function () {
      var inp = view.querySelector('#buddy-com-txt');
      var txt = inp.value.trim();
      if (!txt) { U.toast('Escribe el comentario antes de a\u00f1adirlo.', 'err'); return; }
      var actual = entrada(tipo, it.id) || { tipo: tipo, refId: it.id, titulo: tituloDe(tipo, it), comentarios: [], creado: U.nowISO(), origen: {}, campos: camposDeVista() };
      actual.comentarios = actual.comentarios || [];
      actual.comentarios.push({ texto: txt, hecho: false, fecha: U.nowISO() });
      window.STORE.buddySave(entryKey(tipo, it.id), actual);
      inp.value = '';
      B.render(view);
    });
    view.querySelectorAll('[data-buddy-com-toggle]').forEach(function (b) {
      b.addEventListener('click', function () {
        var actual = entrada(tipo, it.id);
        if (!actual || !actual.comentarios[Number(b.getAttribute('data-buddy-com-toggle'))]) return;
        var c = actual.comentarios[Number(b.getAttribute('data-buddy-com-toggle'))];
        c.hecho = !c.hecho;
        window.STORE.buddySave(entryKey(tipo, it.id), actual);
        B.render(view);
      });
    });
    view.querySelector('[data-buddy-enviar]').addEventListener('click', function () {
      var campos2 = camposDeVista();
      var accion = enviarACuaderno(tipo, it, campos2);
      guardarCopia(tipo, it, campos2);
      B._msg = accion === 'actualizado'
        ? 'Elemento actualizado en tu cuaderno (sin duplicar: es el mismo elemento, con su historial).'
        : 'Elemento creado en tu cuaderno una sola vez.';
      B._sel = null;
      B.render(view);
    });
    view.querySelector('[data-buddy-volver]').addEventListener('click', function () {
      B._sel = null;
      B.render(view);
    });
  }

  B.diffLineas = diffLineas;
  window.BUDDY = B;
})();
