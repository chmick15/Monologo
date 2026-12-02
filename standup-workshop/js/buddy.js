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
  var NANARD_LISTA = 'Este es tu taller de retrabajo: elige un elemento del perfil, compara su original con tu copia y deja comentarios anclados donde veas un problema. Nada entra en tu cuaderno sin tu decisi\u00f3n, y al terminar le devuelves a la persona un paquete con tus cambios y tus notas.';
  var NANARD_TALLER = 'El objetivo aqu\u00ed es retrabajar y comentar, en cinco etapas guiadas: lee el original, comenta los pasajes que fallen, corrige tu copia, verifica el diff car\u00e1cter a car\u00e1cter y env\u00eda. Yo te acompa\u00f1o en cada etapa y la persona recibir\u00e1 un paquete con tus cambios y tus notas para decidir qu\u00e9 aceptar.';
  var ETAPAS = [
    { k: 1, ico: '\uD83D\uDCD6', nom: 'Leer' },
    { k: 2, ico: '\uD83D\uDCAC', nom: 'Comentar' },
    { k: 3, ico: '\u270f\uFE0F', nom: 'Corregir' },
    { k: 4, ico: '\uD83D\uDD0D', nom: 'Verificar' },
    { k: 5, ico: '\uD83D\uDCE6', nom: 'Enviar' }
  ];
  var REPERES = ['[pausa]', '[pausa larga]', '[mirada al p\u00fablico]', '[subir ritmo]', '[bajar ritmo]', '[silencio]'];
  var NANARD_REC = 'Lee primero el mensaje y las observaciones del autor, mira el diff car\u00e1cter a car\u00e1cter con sus comentarios al lado. Acepta lo que te convence, descarta lo que no, y responde a cada comentario: tus respuestas viajan en el contra-paquete.';
  var SUGER = {
    idea: ['\u00bfY si el \u00e1ngulo fuera el contrario?', 'Concreta el momento: d\u00f3nde estabas y qui\u00e9n estaba', 'Busca el detalle que solo te pasa a ti', 'Prueba a exagerar el problema x10'],
    chiste: ['El remate llega tarde: recorta la mitad del setup', 'Una sola idea por chiste: quita lo que sobra', 'Termina en la palabra m\u00e1s fuerte', 'Prueba el remate con una pausa antes'],
    bit: ['Encadena el segundo chiste con una pregunta del p\u00fablico', 'Sube la escalera: cada remate debe doler m\u00e1s', 'El cierre puede ser un callback del primer chiste', 'Marca las pausas: el ritmo manda'],
    texto: ['El arranque tiene que enganchar en 10 segundos', 'Se\u00f1ala d\u00f3nde el p\u00fablico se distrae', 'Cierra el tema antes de abrir el siguiente', 'Reescribe el final en tres versiones']
  };
  var SUGER_MSJ = {
    idea: ['Buen material: te marco el \u00e1ngulo que m\u00e1s promete.'],
    chiste: ['He recortado el setup para que el remate caiga antes.'],
    bit: ['He reordenado los chistes para que la escalada suba.'],
    texto: ['He marcado d\u00f3nde el ritmo baja y d\u00f3nde falta un remate.']
  };

  B._data = null;
  B._sel = null;
  B._aviso = '';
  B._msg = '';
  B._view = null;
  B._ancla = null;
  B._rec = false;
  B._recSel = 0;
  B._recEtapa = 1;
  B._packSel = {};
  B._packMsg = '';
  B._packObs = '';
  B._packFrase = '';
  B._borrCargado = false;
  B._filtro = { q: '', estado: '', tipo: '' };
  B._jrnFiltro = '';
  B._correspondiente = '';
  B._etapa = 1;
  B._etapaMax = 1;
  B._chgIdx = 0;
  B._packAbierto = false;
  B._guardado = '';
  B._selPend = null;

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

  function recibidoPendientes() {
    var rec = window.STORE.getBuddyRecibido();
    if (!rec || !rec.paquete || !Array.isArray(rec.paquete.elementos)) return 0;
    var res = rec.resueltas || {};
    return rec.paquete.elementos.filter(function (_, i) { return !res[i]; }).length;
  }

  /* Construye el elemento exportable de un elemento del perfil (copia actual
     incluida) para el paquete de vuelta, sea del taller o de la seleccion. */
  function elementoDe(tipo, id) {
    var it = itemsDe(tipo, B._data).filter(function (x) { return x.id === id; })[0];
    if (!it) return null;
    var e = entrada(tipo, id);
    var el = { tipo: tipo, refId: id, titulo: tituloDe(tipo, it), original: {}, copia: copiaActual(tipo, it), comentarios: (e && e.comentarios) || [] };
    CAMPOS[tipo].forEach(function (c) { el.original[c.k] = textoCampo(it, c.k); });
    return el;
  }

  function descargarNRD(json, nombre) {
    var blob = new Blob([json], { type: 'application/json' });
    var url = URL.createObjectURL(blob);
    var a = document.createElement('a');
    a.href = url;
    a.download = nombre;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(function () { URL.revokeObjectURL(url); }, 2000);
  }

  /* Compte les mots realmente anadidos/quitados por campo (troc prefijo/sufijo,
     igual que el diff visual) y los comentarios pendientes del elemento. */
  function contarTrozos(orig, copia) {
    var add = 0, del = 0;
    var lineas = diffLineas(String(orig || ''), String(copia || ''));
    var i = 0;
    while (i < lineas.length) {
      if (lineas[i].t === ' ') { i++; continue; }
      var dels = [], inss = [];
      while (i < lineas.length && lineas[i].t === '-') { dels.push(lineas[i].s); i++; }
      while (i < lineas.length && lineas[i].t === '+') { inss.push(lineas[i].s); i++; }
      var n = Math.max(dels.length, inss.length);
      for (var j = 0; j < n; j++) {
        var t = trocHTML(dels[j] !== undefined ? dels[j] : '', inss[j] !== undefined ? inss[j] : '');
        if (t.ins) add += t.ins.split(/\s+/).filter(Boolean).length;
        if (t.del) del += t.del.split(/\s+/).filter(Boolean).length;
      }
    }
    return { add: add, del: del };
  }
  function resumenDe(el) {
    var add = 0, del = 0;
    (CAMPOS[el.tipo] || []).forEach(function (c) {
      var orig = el.original && el.original[c.k] !== undefined ? el.original[c.k] : '';
      var copia = el.copia && el.copia[c.k] !== undefined ? el.copia[c.k] : '';
      var t = contarTrozos(orig, copia);
      add += t.add; del += t.del;
    });
    var pend = (el.comentarios || []).filter(function (c) { return !c.hecho; }).length;
    return { add: add, del: del, pend: pend };
  }

  /* Brouillon auto : la selection du paquet et le message du taller survivent
     a un rechargement, sans aucune action de l'utilisateur. */
  function guardarBorradorPack() {
    var b = window.STORE.getBuddyBorrador() || {};
    b.packSel = B._packSel; b.packMsg = B._packMsg; b.packObs = B._packObs; b.packFrase = B._packFrase; b.packPara = B._correspondiente;
    window.STORE.setBuddyBorrador(b);
  }
  function guardarBorradorTaller() {
    if (!B._sel) return;
    var b = window.STORE.getBuddyBorrador() || {};
    b.tallerKey = entryKey(B._sel.tipo, B._sel.id);
    b.ancla = B._ancla;
    b.etapa = B._etapa;
    var v = B._view;
    if (v) {
      var m = v.querySelector('#buddy-dev-msg'); if (m) b.devMsg = m.value;
      var o = v.querySelector('#buddy-dev-obs'); if (o) b.devObs = o.value;
      var f = v.querySelector('#buddy-dev-frase'); if (f) b.devFrase = f.value;
    }
    window.STORE.setBuddyBorrador(b);
  }

  /* Genera y descarga el paquete de vuelta y marca las tarjetas como enviadas. */
  function generarDevolucion(elementos, mensaje, observaciones, frase, nombre, correspondiente) {
    var paquete = {
      generado: U.nowISO(),
      mensaje: String(mensaje || '').trim(),
      observaciones: String(observaciones || '').trim(),
      elementos: elementos
    };
    var json = window.STORE.exportDevolucion(paquete, frase || '');
    descargarNRD(json, (nombre || 'devolucion') + '-' + elementos.length + 'elem-' + (window.STORE.isoDayLocal ? window.STORE.isoDayLocal() : '') + '.nrd');
    elementos.forEach(function (el) {
      var e = entrada(el.tipo, el.refId) || { tipo: el.tipo, refId: el.refId, titulo: el.titulo, comentarios: [], creado: U.nowISO(), origen: {}, campos: {} };
      e.enviado = U.nowISO();
      window.STORE.buddySave(entryKey(el.tipo, el.refId), e);
    });
    U.toast('Paquete de vuelta generado (' + elementos.length + ' elemento' + (elementos.length === 1 ? '' : 's') + '): copia, comentarios anclados, mensaje y original. Env\u00edale el archivo .nrd a la persona.');
    window.STORE.buddyJournalAdd({ dir: 'enviado', fecha: U.nowISO(), n: elementos.length, elementos: elementos.map(function (el) { return { tipo: el.tipo, refId: el.refId, titulo: el.titulo }; }), mensaje: paquete.mensaje, observaciones: paquete.observaciones, cifrado: !!frase, correspondiente: String(correspondiente || '').trim() });
    var corr = String(correspondiente || '').trim();
    if (corr) window.STORE.buddyContactSave(corr);
    window.STORE.setBuddyBorrador(null);
    B._borrCargado = false;
  }

  B.importar = function (texto, frase) {
    var peek = window.STORE.peekNRD(texto, frase);
    if (peek.ok && peek.formato === 'nanard-buddy-zona') {
      var rz = window.STORE.importBuddyZone(texto, frase);
      if (!rz.ok) { B._data = null; B._sel = null; B._aviso = rz.error; return { ok: false, error: rz.error, fraseErr: rz.fraseErr }; }
      B._sel = null;
      B._aviso = '';
      B._borrCargado = false;
      B._msg = 'Zona Buddy restaurada: ' + rz.nBuddy + ' copia(s) de trabajo, ' + rz.nJournal + ' paquete(s) en el historial y ' + rz.nContactos + ' corresponsal(es).';
      return { ok: true, zona: true };
    }
    if (peek.ok && peek.formato === 'nanard-devolucion') {
      var p;
      try { p = JSON.parse(peek.json); } catch (e) { p = null; }
      if (!p || !Array.isArray(p.elementos) || !p.elementos.length) {
        B._aviso = peek.cifrado
          ? 'No se pudo descifrar el paquete de vuelta: la frase contrase\u00f1a no coincide (o el archivo est\u00e1 da\u00f1ado).'
          : 'Paquete de vuelta ilegible.';
        return { ok: false, error: B._aviso, fraseErr: !!peek.cifrado };
      }
      var validos = p.elementos.filter(function (el) { return el && el.tipo && PLURAL[el.tipo]; });
      var ilegibles = p.elementos.length - validos.length;
      if (!validos.length) {
        B._aviso = 'El paquete de vuelta no contiene ning\u00fan elemento reconocible.';
        return { ok: false, error: B._aviso };
      }
      p.elementos = validos;
      if (ilegibles) p.ilegibles = ilegibles;
      p.elementos.forEach(function (el) {
        var entry = entrada(el.tipo, el.refId);
        if (!entry || !entry.comentarios || !entry.comentarios.length) return;
        (el.comentarios || []).forEach(function (inc, i) {
          var c = entry.comentarios[i];
          if (c && c.texto === inc.texto && inc.respuesta && !c.respuesta) c.respuesta = inc.respuesta;
        });
        window.STORE.buddySave(entryKey(el.tipo, el.refId), entry);
      });
      window.STORE.setBuddyRecibido({ paquete: p, recibido: U.nowISO(), resueltas: {} });
      window.STORE.buddyJournalAdd({ dir: 'recibido', fecha: U.nowISO(), n: p.elementos.length, elementos: p.elementos.map(function (el) { return { tipo: el.tipo, refId: el.refId, titulo: el.titulo }; }), mensaje: p.mensaje, observaciones: p.observaciones, cifrado: !!frase, correspondiente: String(B._correspondiente || '').trim() });
      if (String(B._correspondiente || '').trim()) window.STORE.buddyContactSave(String(B._correspondiente).trim());
      B._rec = true;
      B._recSel = 0;
      B._recEtapa = 1;
      B._data = null;
      B._sel = null;
      B._aviso = '';
      return { ok: true, devolucion: true, n: p.elementos.length };
    }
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

  /* Troc caracter a caracter entre dos lineas emparejadas: el prefijo y el
     sufijo comunes quedan fuera, solo el trozo realmente cambiado se marca. */
  function trocHTML(del, ins) {
    var a = String(del), b = String(ins);
    var p = 0;
    while (p < a.length && p < b.length && a[p] === b[p]) p++;
    var s = 0;
    while (s < a.length - p && s < b.length - p && a[a.length - 1 - s] === b[b.length - 1 - s]) s++;
    return { pre: a.slice(0, p), suf: a.slice(p, a.length - s), del: a.slice(p, a.length - s), ins: b.slice(p, b.length - s) };
  }

  /* ---------- Diff caracter a caracter (LCS sobre el unico trozo cambiado) ---------- */
  function lcsRuns(a, b) {
    var n = a.length, m = b.length;
    if (!n) return b ? [{ t: '+', s: b }] : [];
    if (!m) return [{ t: '-', s: a }];
    if (n * m > 2000000) return [{ t: '-', s: a }, { t: '+', s: b }];
    var dp = [], i, j;
    for (i = 0; i <= n; i++) dp.push(new Int32Array(m + 1));
    for (i = n - 1; i >= 0; i--) {
      for (j = m - 1; j >= 0; j--) {
        dp[i][j] = a[i] === b[j] ? dp[i + 1][j + 1] + 1 : (dp[i + 1][j] >= dp[i][j + 1] ? dp[i + 1][j] : dp[i][j + 1]);
      }
    }
    var ops = [], x = 0, y = 0;
    function empujar(t, ch) {
      var last = ops[ops.length - 1];
      if (last && last.t === t) last.s += ch; else ops.push({ t: t, s: ch });
    }
    while (x < n && y < m) {
      if (a[x] === b[y]) { empujar('=', a[x]); x++; y++; }
      else if (dp[x + 1][y] >= dp[x][y + 1]) { empujar('-', a[x]); x++; }
      else { empujar('+', b[y]); y++; }
    }
    while (x < n) { empujar('-', a[x]); x++; }
    while (y < m) { empujar('+', b[y]); y++; }
    return ops;
  }
  /* Runs '=' / '-' / '+' sobre el texto entero: el prefijo y el sufijo comunes
     salen de oficio y el LCS solo trabaja sobre el trozo realmente modificado:
     "Salut c'est Miko" -> "Salut c'est Nico" marca solo Miko/Nico, nunca la
     frase entera. */
  function diffRuns(orig, copia) {
    var a = String(orig || ''), b = String(copia || '');
    if (a === b) return [];
    var p = 0;
    while (p < a.length && p < b.length && a[p] === b[p]) p++;
    var s = 0;
    while (s < a.length - p && s < b.length - p && a[a.length - 1 - s] === b[b.length - 1 - s]) s++;
    var ops = [];
    if (p) ops.push({ t: '=', s: a.slice(0, p) });
    lcsRuns(a.slice(p, a.length - s), b.slice(p, b.length - s)).forEach(function (o) { ops.push(o); });
    if (s) ops.push({ t: '=', s: a.slice(a.length - s) });
    /* Lissage: un micro-passage commun (<= 2 caracteres) coince entre deux
       changements rejoint la zone de changement, pour lire "Salut c'est
       ~~Miko~~Nico" au lieu d'un caméléon de micro-fragments. */
    var out = [], del = '', ins = '';
    function flush() {
      if (del) out.push({ t: '-', s: del });
      if (ins) out.push({ t: '+', s: ins });
      del = ''; ins = '';
    }
    for (var i = 0; i < ops.length; i++) {
      var o = ops[i];
      var prev = ops[i - 1], next = ops[i + 1];
      var entreCambios = o.t === '=' && o.s.length <= 2 && prev && next && prev.t !== '=' && next.t !== '=';
      if (o.t === '=' && !entreCambios) { flush(); out.push(o); }
      else if (o.t === '=') { del += o.s; ins += o.s; }
      else if (o.t === '-') del += o.s;
      else ins += o.s;
    }
    flush();
    return out;
  }

  function diffHTML(orig, copia) {
    var ops = diffRuns(orig, copia);
    if (!ops.length) return '<div class="buddy-diff buddy-diff-ok">Sin cambios \u2713</div>';
    var out = '';
    ops.forEach(function (o) {
      if (o.t === '=') out += marcarReperes(U.esc(o.s));
      else if (o.t === '-') out += '<del class="d-wdel">' + marcarReperes(U.esc(o.s)) + '</del>';
      else out += '<ins class="d-wins">' + marcarReperes(U.esc(o.s)) + '</ins>';
    });
    return '<div class="buddy-diff">' + out + '</div>';
  }

  /* Recalcula la posicion real de un ancla tras ediciones del texto: si el
     pasaje citado se ha movido se reubica buscando la cita, y si ya no existe
     se marca como perdida para avisar en lugar de resaltar el sitio equivocado. */
  function anclaViva(com, texto) {
    var s = String(texto || '');
    var d = typeof com.desde === 'number' ? com.desde : -1;
    var h = typeof com.hasta === 'number' ? com.hasta : -1;
    if (d < 0 || h < d) return { ok: false };
    if (s.slice(d, h) === com.cita) return { ok: true, desde: d, hasta: h, movida: false };
    var i = com.cita ? s.indexOf(com.cita) : -1;
    if (i >= 0) return { ok: true, desde: i, hasta: i + com.cita.length, movida: true };
    return { ok: false, perdida: true };
  }

  /* ---------- Atelier guide : reperes, analyse, diff cote a cote ---------- */
  function marcarReperes(escTxt) {
    return String(escTxt).replace(/(\[[^\]\n]{1,40}\])/g, '<span class="buddy-repere">$1</span>');
  }
  function contarReperes(txt) {
    var m = String(txt || '').match(/\[[^\]\n]{1,40}\]/g);
    return m ? m.length : 0;
  }
  function autoAltura(ta) {
    if (!ta || !ta.style) return;
    ta.style.height = 'auto';
    var h = ta.scrollHeight || 0;
    ta.style.height = (h > 40 ? h + 2 : 60) + 'px';
  }
  /* Nanard analiza un texto: frases largas para la oralidad y palabras repetidas. */
  function analizarTexto(txt) {
    var sr = String(txt || '').trim();
    if (!sr) return [];
    var avisos = [];
    var frases = [];
    sr.split(/\n+/).forEach(function (l) {
      l.split(/(?<=[.!?\u2026])\s+/).forEach(function (f) { if (f.trim()) frases.push(f.trim()); });
    });
    frases.forEach(function (f) {
      var n = f.split(/\s+/).length;
      if (n >= 22) avisos.push({ ico: '\uD83D\uDCCF', txt: 'Frase larga (' + n + ' palabras): al decirla en voz alta te quedas sin aire. R\u00f3mpela o rec\u00f3rtala.' });
    });
    var freq = {};
    norm(sr).split(/[^a-z0-9]+/).forEach(function (w) {
      if (w.length >= 5) freq[w] = (freq[w] || 0) + 1;
    });
    Object.keys(freq).forEach(function (w) {
      if (freq[w] >= 3) avisos.push({ ico: '\uD83D\uDD01', txt: 'Se repite mucho: \u00ab' + w + '\u00bb (' + freq[w] + ' veces). Varia el vocabulario o convi\u00e9rtelo en callback.' });
    });
    return avisos;
  }
  function avisosDe(tipo, campos) {
    var avisos = [];
    CAMPOS[tipo].forEach(function (c) {
      analizarTexto(campos[c.k]).forEach(function (a) { avisos.push({ ico: a.ico, campo: c.etiqueta, txt: a.txt }); });
    });
    if (tipo === 'chiste') {
      var n = String(campos.setup || '').trim().split(/\s+/).filter(Boolean).length;
      if (n > 30) avisos.push({ ico: '\uD83C\uDFAC', campo: 'Preparaci\u00f3n', txt: 'El setup arrastra (' + n + ' palabras): apunta directo al remate, el p\u00fablico se pierde antes del golpe.' });
    }
    return avisos;
  }
  /* Nanard reactivo: el consejo cambia segun lo que el usuario esta haciendo. */
  function nanardReactivo(tipo, it, campos, comentarios) {
    var pend = comentarios.filter(function (c) { return !c.hecho; }).length;
    var add = 0, del = 0;
    CAMPOS[tipo].forEach(function (c) {
      var r = contarTrozos(textoCampo(it, c.k), campos[c.k]);
      add += r.add; del += r.del;
    });
    if (B._ancla) return 'Pasaje anclado: escribe el comentario y pulsa A\u00f1adir (Enter lo guarda, Esc suelta el ancla).';
    if (pend) return 'Tienes ' + pend + ' comentario(s) a tratar. Pulsa \u25b8 en un comentario del panel: el pasaje se resalta en tu copia, y con \u270e saltas a corregirlo.';
    if (del > 20 && del >= add) return 'Est\u00e1s recortando (' + del + ' palabras fuera): buen instinto, en stand-up recortar es editar. Verifica que el remate siga siendo la \u00faltima palabra.';
    if (add) return 'Has a\u00f1adido ' + add + ' palabra(s). Lee tu copia en voz alta: donde tropieces es donde hay que cortar.';
    if (del) return 'Has quitado ' + del + ' palabra(s). Comprueba en Verificar que el chiste sigue funcionando sin eso.';
    return NANARD_TIP[tipo];
  }
  function contadorTxt(txt, orig) {
    var t = String(txt || '');
    var palabras = t.trim().split(/\s+/).filter(Boolean).length;
    var r = contarTrozos(orig, txt);
    var rep = contarReperes(t);
    return palabras + ' palabras \u00b7 ' + t.length + ' car. \u00b7 +' + r.add + ' \u2212' + r.del + (rep ? ' \u00b7 ' + rep + ' marca(s) de juego' : '');
  }
  function resumenCambios(tipo, it, campos) {
    var add = 0, del = 0;
    CAMPOS[tipo].forEach(function (c) {
      var r = contarTrozos(textoCampo(it, c.k), campos[c.k]);
      add += r.add; del += r.del;
    });
    return { add: add, del: del };
  }
  /* Texto con las citas de los comentarios resaltadas (pasajes anclados). */
  function textoConCitas(txt, campo, comentarios) {
    var s = String(txt || '');
    var rango = [];
    (comentarios || []).forEach(function (c) {
      if (c.campo !== campo || !c.cita) return;
      var a = anclaViva(c, s);
      if (!a.ok) return;
      rango.push({ d: a.desde, h: a.hasta, txt: c.texto });
    });
    rango.sort(function (x, y) { return x.d - y.d || x.h - y.h; });
    var limpio = [], last = -1;
    rango.forEach(function (r) { if (r.d >= last) { limpio.push(r); last = r.h; } });
    var out = '', pos = 0;
    limpio.forEach(function (r) {
      out += marcarReperes(U.esc(s.slice(pos, r.d))) + '<mark class="buddy-cita-rec" title="' + U.esc(r.txt) + '">' + marcarReperes(U.esc(s.slice(r.d, r.h))) + '</mark>';
      pos = r.h;
    });
    out += marcarReperes(U.esc(s.slice(pos)));
    return out;
  }

  /* Diff de verificacion en bloques superpuestos: Original arriba, tu copia
     debajo, mismo motor caracter a caracter que Corregir, cambios navegables
     (data-chg) y pasajes anclados a comentarios resaltados. */
  function diffPilaHTML(orig, copia, arranque, campo, comentarios) {
    var ops = diffRuns(orig, copia);
    if (!ops.length) return { html: '', n: 0 };
    var grupos = [], idg = arranque, anterior = '=';
    ops.forEach(function (o) {
      if (o.t !== '=' && anterior === '=') idg++;
      grupos.push(o.t === '=' ? 0 : idg);
      anterior = o.t;
    });
    var origHTML = '', copHTML = '';
    ops.forEach(function (o, i) {
      if (o.t === '=') {
        var txt = textoConCitas(o.s, campo, comentarios);
        origHTML += txt;
        copHTML += txt;
      } else if (o.t === '-') {
        origHTML += '<del class="d-wdel" data-chg="' + grupos[i] + '">' + marcarReperes(U.esc(o.s)) + '</del>';
      } else {
        copHTML += '<ins class="d-wins" data-chg="' + grupos[i] + '">' + marcarReperes(U.esc(o.s)) + '</ins>';
      }
    });
    var html = '<div class="buddy-pila">' +
      '<div class="buddy-pila-bloc orig"><span class="buddy-pila-tit">Original</span><div class="buddy-pila-texto">' + (origHTML || '<span class="muted">(vac\u00edo)</span>') + '</div></div>' +
      '<div class="buddy-pila-bloc copia"><span class="buddy-pila-tit">Tu copia</span><div class="buddy-pila-texto">' + (copHTML || '<span class="muted">(vac\u00edo)</span>') + '</div></div>' +
      '</div>';
    return { html: html, n: idg - arranque };
  }

  /* Bloque unico para un campo sin cambios: badge + texto completo mostrado. */
  function pilaSinCambios(txt, campo, comentarios) {
    return '<div class="buddy-pila"><div class="buddy-pila-bloc"><span class="buddy-pila-tit">Sin cambios respecto al original \u2713 · este es el texto</span><div class="buddy-pila-linea">' +
      (textoConCitas(txt, campo, comentarios) || '<span class="muted">(vac\u00edo)</span>') + '</div></div></div>';
  }

  /* Seleccion del usuario dentro de una vista de solo lectura (etapa Comentar):
     traduce la seleccion del DOM a offsets de caracter sobre el texto real. */
  function seleccionEnVista(view) {
    var sel = window.getSelection ? window.getSelection() : null;
    if (!sel || !sel.rangeCount || sel.isCollapsed) return null;
    var r = sel.getRangeAt(0);
    var nodo = r.commonAncestorContainer;
    var cont = null;
    while (nodo) {
      if (nodo.getAttribute && nodo.getAttribute('data-buddy-ro')) { cont = nodo; break; }
      nodo = nodo.parentNode;
    }
    if (!cont) return null;
    var campo = cont.getAttribute('data-buddy-ro');
    function offsetDe(objetivo, off) {
      var total = 0, hecho = false;
      function recorrer(n) {
        if (hecho) return;
        if (n === objetivo) { total += off; hecho = true; return; }
        if (n.nodeType === 3) { total += n.nodeValue ? n.nodeValue.length : 0; return; }
        for (var i2 = 0; i2 < n.childNodes.length; i2++) recorrer(n.childNodes[i2]);
      }
      recorrer(cont);
      return hecho ? total : -1;
    }
    var d = offsetDe(r.startContainer, r.startOffset);
    var h = offsetDe(r.endContainer, r.endOffset);
    if (d < 0 || h < 0 || h <= d) return null;
    var fuente = cont.textContent || '';
    return { campo: campo, desde: d, hasta: h, cita: fuente.slice(d, h) };
  }

  /* Coloca el boton flottante "Comentar" justo debajo del pasaje seleccionado. */
  function moverBotonSel(view) {
    var btn = view.querySelector('#buddy-sel-btn');
    if (!btn) return;
    var sel = window.getSelection ? window.getSelection() : null;
    var r = (sel && sel.rangeCount && !sel.isCollapsed) ? sel.getRangeAt(0).getBoundingClientRect() : null;
    if (!r || (!r.width && !r.height)) { btn.hidden = true; return; }
    btn.hidden = false;
    var alto = window.innerHeight || 800, ancho = window.innerWidth || 1200;
    btn.style.top = Math.min(Math.max(r.bottom + 6, 8), alto - 46) + 'px';
    btn.style.left = Math.min(Math.max(r.left, 8), ancho - 160) + 'px';
  }

  /* Vista de solo lectura de un campo con los comentarios anclados resaltados. */
  function previewHTML(txt, campo, comentarios) {
    var s = String(txt || '');
    var rango = [];
    (comentarios || []).forEach(function (c, idx) {
      if (c.campo !== campo || !c.cita) return;
      var a = anclaViva(c, s);
      if (!a.ok) return;
      rango.push({ d: a.desde, h: a.hasta, idx: idx, hecho: comentarios[idx].hecho });
    });
    rango.sort(function (a, b) { return a.d - b.d || a.h - b.h; });
    var limpio = [], last = -1;
    rango.forEach(function (r) { if (r.d >= last) { limpio.push(r); last = r.h; } });
    var out = '', pos = 0;
    limpio.forEach(function (r) {
      out += marcarReperes(U.esc(s.slice(pos, r.d))) + '<mark class="buddy-anchor' + (r.hecho ? ' buddy-anchor-hecho' : '') + '" data-buddy-ir="' + r.idx + '">' + marcarReperes(U.esc(s.slice(r.d, r.h))) + '</mark>';
      pos = r.h;
    });
    out += marcarReperes(U.esc(s.slice(pos)));
    return '<div class="buddy-preview">' + (out || '<span class="muted">(vac\u00edo)</span>') + '</div>';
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

  function enviarACuaderno(tipo, it, campos, estadoCreacion) {
    var existente = enCuaderno(tipo, it.id);
    var titulo = tituloDe(tipo, it);
    var nuevo = null;
    if (tipo === 'texto') {
      if (existente) { window.STORE.saveTexto(it.id, { contenido: campos.contenido }); return 'actualizado'; }
      nuevo = window.STORE.addTexto({ titulo: titulo, contenido: campos.contenido, estado: estadoCreacion || 'En desarrollo' });
    } else if (tipo === 'bit') {
      if (existente) { window.STORE.updateBit(it.id, { texto: campos.texto }); return 'actualizado'; }
      nuevo = window.STORE.addBit({ titulo: titulo, texto: campos.texto, estado: estadoCreacion || 'En desarrollo' });
    } else if (tipo === 'chiste') {
      if (existente) { window.STORE.updateChiste(it.id, { setup: campos.setup, punchline: campos.punchline }); return 'actualizado'; }
      nuevo = window.STORE.addChiste({ premisa: titulo, setup: campos.setup, punchline: campos.punchline, estado: estadoCreacion || 'En desarrollo' });
    } else {
      if (existente) { window.STORE.updateIdea(it.id, { idea: campos.idea }); return 'actualizado'; }
      nuevo = window.STORE.addIdea({ titulo: titulo, idea: campos.idea, estado: estadoCreacion || 'En desarrollo' });
    }
    if (nuevo && it.id && !enCuaderno(tipo, it.id)) {
      nuevo.id = it.id;
      window.STORE.scheduleSave();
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
    var rec = window.STORE.getBuddyRecibido();
    if (B._rec && rec) { renderRevision(view); return; }
    if (B._rec && !rec) B._rec = false;
    if (B._sel) { renderTaller(view); return; }
    var conteo = B.conteo();
    var hay = B._data && Object.keys(conteo).some(function (k) { return conteo[k] > 0; });

    var borr = window.STORE.getBuddyBorrador();
    if (borr && !B._borrCargado) {
      B._packSel = borr.packSel || {};
      B._packMsg = borr.packMsg || '';
      B._packObs = borr.packObs || '';
      B._packFrase = borr.packFrase || '';
      B._correspondiente = borr.packPara || '';
      B._borrCargado = true;
    }
    var last = window.STORE.getBuddyLast();
    var continuar = '';
    if (last && B._data) {
      var lastIt = itemsDe(last.tipo, B._data).filter(function (x) { return x.id === last.id; })[0];
      if (lastIt) continuar = '<button type="button" class="btn" data-buddy-continuar>' + EMOJI[last.tipo] + ' Continuar donde lo dejaste: ' + U.esc(tituloDe(last.tipo, lastIt)) + '</button><span class="muted">\u00faltimo taller: ' + U.esc(String(last.fecha || '').slice(0, 10)) + '</span>';
    }
    var jrn = window.STORE.buddyJournalList();
    var jrnF = B._jrnFiltro ? jrn.filter(function (j) { return j.correspondiente === B._jrnFiltro; }) : jrn;
    var jrnHTML = '';
    if (jrn.length) {
      jrnHTML = '<section class="section"><h3>\uD83D\uDCDC Historial de paquetes</h3><div class="section-body">' +
        (B._jrnFiltro ? '<div class="buddy-filtro-activo"><span>Filtrado por corresponsal: <strong>' + U.esc(B._jrnFiltro) + '</strong></span><button type="button" class="btn btn-sm btn-ghost" data-buddy-jrn-todos>Ver todos</button></div>' : '') +
        (jrnF.length ? jrnF.map(function (j, i) {
          return '<div class="buddy-jrn-item" data-buddy-jrn="' + i + '">' +
            '<span class="buddy-jrn-dir ' + (j.dir === 'enviado' ? 'out' : 'in') + '">' + (j.dir === 'enviado' ? '\u2197 enviado' : '\u2193 recibido') + '</span>' +
            '<span class="buddy-jrn-fecha">' + U.esc(String(j.fecha || '').slice(0, 10)) + '</span>' +
            '<span class="buddy-jrn-n">' + j.n + ' elemento' + (j.n === 1 ? '' : 's') + '</span>' +
            (j.correspondiente ? '<span class="chip">' + U.esc(j.correspondiente) + '</span>' : '') +
            (j.cifrado ? '<span class="chip">\uD83D\uDD10</span>' : '') +
            '</div>' +
            '<div class="buddy-jrn-det" id="buddy-jrn-det-' + i + '" hidden>' +
            '<p>' + (j.elementos || []).map(function (el) { return (EMOJI[el.tipo] || '') + ' ' + U.esc(el.titulo || el.refId); }).join(' \u00b7 ') + '</p>' +
            (j.correspondiente ? '<p class="muted">Corresponsal: ' + U.esc(j.correspondiente) + '</p>' : '') +
            (j.mensaje ? '<p class="muted">Mensaje: ' + U.esc(j.mensaje) + '</p>' : '') +
            (j.observaciones ? '<p class="muted">Observaciones: ' + U.esc(j.observaciones) + '</p>' : '') +
            '</div>';
        }).join('') : '<p class="muted">Sin paquetes de este corresponsal todav\u00eda.</p>') + '</div></section>';
    }
    var contactos = window.STORE.buddyContactList();
    var carnHTML = '';
    if (contactos.length) {
      carnHTML = '<section class="section"><h3>\uD83D\uDC65 Corresponsales</h3><div class="section-body">' +
        contactos.map(function (c) {
          var env = jrn.filter(function (j) { return j.dir === 'enviado' && j.correspondiente === c.nombre; }).length;
          var rec = jrn.filter(function (j) { return j.dir === 'recibido' && j.correspondiente === c.nombre; }).length;
          var ultima = jrn.filter(function (j) { return j.correspondiente === c.nombre; })[0];
          return '<div class="esc-fila buddy-contacto" data-buddy-contacto="' + U.esc(c.nombre) + '">' +
            '<span class="esc-tit">' + U.esc(c.nombre) + '</span>' +
            '<span class="chip">' + env + ' enviado' + (env === 1 ? '' : 's') + '</span>' +
            '<span class="chip">' + rec + ' recibido' + (rec === 1 ? '' : 's') + '</span>' +
            (ultima ? '<span class="muted">\u00faltimo: ' + U.esc(String(ultima.fecha || '').slice(0, 10)) + '</span>' : '') +
            '</div>';
        }).join('') +
        '<p class="muted">Clic en un corresponsal para filtrar el historial de paquetes.</p></div></section>';
    }

    var estadoCounts = { modificada: 0, enviada: 0, original: 0 };
    if (hay) {
      Object.keys(PLURAL).forEach(function (t) {
        itemsDe(t, B._data).forEach(function (it) {
          var e = entrada(t, it.id);
          var st = estadoDeCopia(t, it, e);
          if (e && e.enviado) estadoCounts.enviada++;
          else if (st && st.mod) estadoCounts.modificada++;
          else estadoCounts.original++;
        });
      });
    }
    var filtroHTML = hay ? '<div class="buddy-filtros">' +
      '<input id="buddy-buscar" type="search" placeholder="Buscar por t\u00edtulo..." value="' + U.esc(B._filtro.q) + '">' +
      '<span class="buddy-filtro-chips">' +
      [['', 'Todos'], ['modificada', '\u270f modificada (' + estadoCounts.modificada + ')'], ['enviada', '\u2197 enviada (' + estadoCounts.enviada + ')'], ['original', 'sin cambios (' + estadoCounts.original + ')']].map(function (p) {
        return '<button type="button" class="btn btn-sm' + (B._filtro.estado === p[0] ? ' activa' : '') + '" data-buddy-festado="' + p[0] + '">' + p[1] + '</button>';
      }).join('') + '</span>' +
      '<span class="buddy-filtro-chips">' +
      [['', 'Todos']].concat(Object.keys(PLURAL).filter(function (t) { return conteo[t]; }).map(function (t) { return [t, EMOJI[t] + ' ' + NOMBRE[t] + 's (' + conteo[t] + ')']; })).map(function (p) {
        return '<button type="button" class="btn btn-sm' + (B._filtro.tipo === p[0] ? ' activa' : '') + '" data-buddy-ftipo="' + p[0] + '">' + p[1] + '</button>';
      }).join('') + '</span>' +
      '</div>' : '';

    var grupos = '';
    if (hay) {
      var nSel = Object.keys(B._packSel).length;
      var barPack = '<div class="esc-actions buddy-pack-bar"><span id="buddy-pack-count">' + nSel + ' elemento(s) marcados para el paquete</span>' +
        '<input id="buddy-pack-para" type="text" placeholder="Para (corresponsal, opcional)" value="' + U.esc(B._correspondiente) + '">' +
        '<input id="buddy-pack-msg" type="text" placeholder="Mensaje para la persona (opcional)">' +
        '<input id="buddy-pack-obs" type="text" placeholder="Observaciones generales (opcional)">' +
        '<input id="buddy-pack-frase" type="password" placeholder="Frase contrase\u00f1a (opcional)">' +
        '<button type="button" class="btn" data-buddy-pack-gen' + (nSel ? '' : ' disabled') + '>\uD83D\uDCE6 Paquete de vuelta de la selecci\u00f3n (.nrd)</button>' +
        '<button type="button" class="btn btn-ghost" data-buddy-pack-limpiar' + (nSel ? '' : ' disabled') + '>Quitar selecci\u00f3n</button></div>';
      grupos = Object.keys(PLURAL).map(function (tipo) {
        var todos = itemsDe(tipo, B._data);
        if (!todos.length) return '';
        var q = norm(B._filtro.q);
        var items = todos.filter(function (it) {
          if (B._filtro.tipo && tipo !== B._filtro.tipo) return false;
          if (q && norm(tituloDe(tipo, it)).indexOf(q) === -1) return false;
          if (B._filtro.estado) {
            var e = entrada(tipo, it.id);
            var st = estadoDeCopia(tipo, it, e);
            var est = e && e.enviado ? 'enviada' : (st && st.mod ? 'modificada' : 'original');
            if (est !== B._filtro.estado) return false;
          }
          return true;
        });
        if (!items.length) return '';
        var tarjetas = items.map(function (it) {
          var enCarnet = !!enCuaderno(tipo, it.id);
          var e = entrada(tipo, it.id);
          var estadoCopia = estadoDeCopia(tipo, it, e);
          return '<div class="esc-fila">' +
            '<input type="checkbox" class="esc-check" data-buddy-pack="' + tipo + ':' + it.id + '"' + (B._packSel[tipo + ':' + it.id] ? ' checked' : '') + '>' +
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
      '<div class="buddy-nanard buddy-nanard-intro">\uD83E\uDDBE <strong>Nanard te presenta el taller:</strong> ' + NANARD_LISTA + '</div>' +
      (continuar ? '<div class="buddy-continuar">' + continuar + '</div>' : '') +
      (B._aviso ? '<div class="section"><div class="section-body"><p class="chip st-archivado">' + U.esc(B._aviso) + '</p></div></div>' : '') +
      (B._msg ? '<p class="muted" id="buddy-msg">' + U.esc(B._msg) + '</p>' : '') +
      (rec ? '<section class="section"><h3>\uD83D\uDCE5 Cambios recibidos</h3><div class="section-body"><p class="muted">Paquete recibido el ' + U.esc(String(rec.recibido || '').slice(0, 10)) + ' \u00b7 ' + recibidoPendientes() + ' elemento(s) con cambios propuestos por revisar.</p><button type="button" class="btn" data-buddy-rev-abrir>Revisar en el taller</button></div></section>' : '') +
      '<section class="section"><h3>1 \u00b7 Abrir un perfil .nrd</h3><div class="section-body">' +
      '<div class="form-grid">' +
      '<label>Archivo .nrd<input type="file" id="buddy-file" accept=".nrd,.json,application/json"></label>' +
      '<label>Frase contrase\u00f1a (solo si el archivo va cifrado)<input id="buddy-frase" type="password" placeholder="D\u00e9jalo vac\u00edo si no lleva cifrado"></label>' +
      '<label>Nombre de la persona (corresponsal, opcional)<input id="buddy-corresp" type="text" placeholder="Quien te envia este archivo" value="' + U.esc(B._correspondiente) + '"></label>' +
      '</div>' +
      (hay ? '<p class="muted">' + Object.keys(PLURAL).filter(function (t) { return conteo[t]; }).map(function (t) { return conteo[t] + ' ' + NOMBRE[t].toLowerCase() + (conteo[t] === 1 ? '' : 's'); }).join(' \u00b7 ') + ' detectados en el perfil.</p>' : '') +
      '<div class="nb-actions buddy-zona-actions">' +
      '<button type="button" class="btn btn-ghost" data-buddy-zona-exp>\uD83D\uDCE6 Exportar mi zona Buddy (.nrd)</button>' +
      '<span class="muted">Copias, comentarios, historial y corresponsales en un solo archivo. Usa la frase contrase\u00f1a de arriba si quieres cifrarlo.</span>' +
      '</div>' +
      '</div></section>' +
      (hay ? '<section class="section"><h3>2 \u00b7 Elige qu\u00e9 trabajar</h3><div class="section-body">' + filtroHTML + barPack + grupos + '</div></section>'
           : '<section class="section"><h3>2 \u00b7 Elige qu\u00e9 trabajar</h3><div class="section-body"><p class="muted">Importa un perfil .nrd para ver aqu\u00ed sus ideas, chistes, bits y textos, detectados autom\u00e1ticamente.</p></div></section>') +
      jrnHTML + carnHTML;

    var file = view.querySelector('#buddy-file');
    file.addEventListener('change', function () {
      var f = file.files[0];
      if (!f) return;
      var reader = new FileReader();
      reader.onload = function () {
        var frase = view.querySelector('#buddy-frase').value;
      var corrIn = view.querySelector('#buddy-corresp');
      if (corrIn) B._correspondiente = corrIn.value;
        var r = B.importar(String(reader.result), frase);
        if (r.fraseErr) { var fi = view.querySelector('#buddy-frase'); if (fi) fi.focus(); }
        B._msg = r.ok ? 'Perfil abierto: ' + (r.nombre ? '"' + r.nombre + '" \u00b7 ' : '') + Object.keys(r.conteo).filter(function (t) { return r.conteo[t]; }).map(function (t) { return r.conteo[t] + ' ' + NOMBRE[t].toLowerCase() + (r.conteo[t] === 1 ? '' : 's'); }).join(' \u00b7 ') + '.' : '';
        B.render(view);
      };
      reader.readAsText(f);
    });
    var recBtn = view.querySelector('[data-buddy-rev-abrir]');
    if (recBtn) recBtn.addEventListener('click', function () { B._rec = true; B._recSel = 0; B._recEtapa = 1; B.render(view); });
    var contBtn = view.querySelector('[data-buddy-continuar]');
    if (contBtn) contBtn.addEventListener('click', function () {
      B._sel = { tipo: last.tipo, id: last.id };
      B._etapa = 1; B._etapaMax = 1; B._chgIdx = 0; B._packAbierto = false;
      B.render(view);
    });
    view.querySelectorAll('[data-buddy-jrn]').forEach(function (row) {
      row.addEventListener('click', function () {
        var det = view.querySelector('#buddy-jrn-det-' + row.getAttribute('data-buddy-jrn'));
        if (det) det.hidden = !det.hidden;
      });
    });
    view.querySelectorAll('[data-buddy-pack]').forEach(function (cb) {
      cb.addEventListener('change', function () {
        var clave = cb.getAttribute('data-buddy-pack');
        if (cb.checked) B._packSel[clave] = true; else delete B._packSel[clave];
        guardarBorradorPack();
        B.render(view);
      });
    });
    [['#buddy-pack-msg', '_packMsg'], ['#buddy-pack-obs', '_packObs'], ['#buddy-pack-frase', '_packFrase'], ['#buddy-pack-para', '_correspondiente']].forEach(function (par) {
      var inp = view.querySelector(par[0]);
      if (!inp) return;
      inp.value = B[par[1]] || '';
      inp.addEventListener('input', function () { B[par[1]] = inp.value; guardarBorradorPack(); });
    });
    var buscar = view.querySelector('#buddy-buscar');
    if (buscar) buscar.addEventListener('input', function () {
      B._filtro.q = buscar.value;
      B.render(view);
      var nb = view.querySelector('#buddy-buscar');
      if (nb) { nb.focus(); try { nb.setSelectionRange(nb.value.length, nb.value.length); } catch (e) {} }
    });
    view.querySelectorAll('[data-buddy-festado]').forEach(function (b) {
      b.addEventListener('click', function () { B._filtro.estado = b.getAttribute('data-buddy-festado'); B.render(view); });
    });
    view.querySelectorAll('[data-buddy-ftipo]').forEach(function (b) {
      b.addEventListener('click', function () { B._filtro.tipo = b.getAttribute('data-buddy-ftipo'); B.render(view); });
    });
    view.querySelectorAll('[data-buddy-contacto]').forEach(function (row) {
      row.addEventListener('click', function () {
        var n = row.getAttribute('data-buddy-contacto');
        B._jrnFiltro = B._jrnFiltro === n ? '' : n;
        B.render(view);
      });
    });
    var jrnTodos = view.querySelector('[data-buddy-jrn-todos]');
    if (jrnTodos) jrnTodos.addEventListener('click', function () { B._jrnFiltro = ''; B.render(view); });
    var zonaBtn = view.querySelector('[data-buddy-zona-exp]');
    if (zonaBtn) zonaBtn.addEventListener('click', function () {
      var fraseZ = view.querySelector('#buddy-frase').value;
      descargarNRD(window.STORE.exportBuddyZone(fraseZ), 'zona-buddy-' + (window.STORE.isoDayLocal ? window.STORE.isoDayLocal() : '') + '.nrd');
      U.toast('Zona Buddy exportada: copias, comentarios, historial y corresponsales.');
    });
    var genBtn = view.querySelector('[data-buddy-pack-gen]');
    if (genBtn) genBtn.addEventListener('click', function () {
      var elementos = Object.keys(B._packSel).map(function (clave) {
        var parts = clave.split(':');
        return elementoDe(parts[0], parts[1]);
      }).filter(Boolean);
      if (!elementos.length) { U.toast('Marca al menos un elemento con su casilla.', 'err'); return; }
      var mIn = view.querySelector('#buddy-pack-msg');
      var oIn = view.querySelector('#buddy-pack-obs');
      var fIn = view.querySelector('#buddy-pack-frase');
      var pIn = view.querySelector('#buddy-pack-para');
      B._correspondiente = pIn ? pIn.value : B._correspondiente;
      generarDevolucion(elementos, mIn ? mIn.value : B._packMsg, oIn ? oIn.value : B._packObs, fIn ? fIn.value : B._packFrase, '', B._correspondiente);
      B._packSel = {}; B._packMsg = ''; B._packObs = ''; B._packFrase = '';
      B.render(view);
    });
    var limBtn = view.querySelector('[data-buddy-pack-limpiar]');
    if (limBtn) limBtn.addEventListener('click', function () { B._packSel = {}; guardarBorradorPack(); B.render(view); });
    view.querySelectorAll('[data-buddy-abrir]').forEach(function (b) {
      b.addEventListener('click', function () {
        var parts = b.getAttribute('data-buddy-abrir').split(':');
        B._sel = { tipo: parts[0], id: parts[1] };
        B._etapa = 1; B._etapaMax = 1; B._chgIdx = 0; B._packAbierto = false;
        window.STORE.setBuddyLast({ tipo: parts[0], id: parts[1], fecha: U.nowISO() });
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
    var borrT = window.STORE.getBuddyBorrador();
    if (borrT && borrT.tallerKey === entryKey(tipo, it.id)) {
      if (borrT.ancla) B._ancla = borrT.ancla;
      if (borrT.etapa) B._etapa = borrT.etapa;
    }
    if (B._etapa < 1 || B._etapa > 5) B._etapa = 1;
    if (B._etapa > B._etapaMax) B._etapaMax = B._etapa;
    B._selPend = null;
    var camposOrig = {};
    CAMPOS[tipo].forEach(function (c) { camposOrig[c.k] = textoCampo(it, c.k); });
    var pend = comentarios.filter(function (c) { return !c.hecho; }).length;
    var resumen = resumenCambios(tipo, it, campos);

    function camposDeVista() {
      var out = {};
      view.querySelectorAll('[data-buddy-campo]').forEach(function (ta) { out[ta.getAttribute('data-buddy-campo')] = ta.value; });
      return out;
    }
    function guardarSilencioso() {
      var tas = view.querySelectorAll('[data-buddy-campo]');
      if (!tas.length) return;
      var c2 = {};
      tas.forEach(function (ta) { c2[ta.getAttribute('data-buddy-campo')] = ta.value; });
      guardarCopia(tipo, it, c2);
      campos = c2;
    }
    function irEtapa(n) {
      if (n < 1 || n > 5 || n === B._etapa) return;
      guardarSilencioso();
      B._etapa = n;
      if (n > B._etapaMax) B._etapaMax = n;
      guardarBorradorTaller();
      B.render(view);
    }

    var comHTML = comentarios.length
      ? comentarios.map(function (c, idx) {
          return '<div class="buddy-com-item' + (c.hecho ? ' hecho' : '') + '" id="buddy-com-' + idx + '">' +
            '<button type="button" class="btn btn-sm btn-ghost" data-buddy-com-toggle="' + idx + '">' + (c.hecho ? '\u2713 tratado' : '\u25cb a tratar') + '</button>' +
            (c.cita && !c.hecho ? '<button type="button" class="btn btn-sm btn-ghost" data-buddy-com-ir="' + idx + '" title="Ir al pasaje en la copia">\u25b8</button>' : '') +
            (c.cita && !c.hecho ? '<button type="button" class="btn btn-sm btn-ghost" data-buddy-com-corr="' + idx + '" title="Corregir este pasaje">\u270e</button>' : '') +
            '<span class="buddy-com-txt">' + U.esc(c.texto) + ' <em class="muted">\u00b7 ' + U.esc(String(c.fecha || '').slice(0, 10)) + '</em>' +
            (c.cita ? '<em class="buddy-com-cita">\u00ab' + U.esc(String(c.cita).slice(0, 160)) + '\u00bb</em>' : '') +
            (c.cita && c.campo && campos[c.campo] !== undefined && !anclaViva(c, campos[c.campo]).ok ? '<em class="buddy-com-cita buddy-ancla-perdida">\u26a0 la cita ya no est\u00e1 en el texto (pasaje modificado o eliminado)</em>' : '') +
            (c.respuesta ? '<em class="buddy-com-resp">\u21a9 respuesta: ' + U.esc(c.respuesta) + '</em>' : '') +
            '</span>' +
            '</div>';
        }).join('')
      : '<p class="muted">Sin comentarios todav\u00eda: apunta lo que quieras corregir o probar.</p>';

    var comRoHTML = comentarios.length
      ? comentarios.map(function (c, idx) {
          return '<div class="buddy-com-item' + (c.hecho ? ' hecho' : '') + '">' +
            '<span class="buddy-com-txt">' + U.esc(c.texto) + ' <em class="muted">\u00b7 ' + U.esc(String(c.fecha || '').slice(0, 10)) + ' \u00b7 ' + (c.hecho ? '\u2713 tratado' : '\u25cb a tratar') + '</em>' +
            (c.cita ? '<em class="buddy-com-cita">\u00ab' + U.esc(String(c.cita).slice(0, 160)) + '\u00bb</em>' : '') +
            (c.respuesta ? '<em class="buddy-com-resp">\u21a9 respuesta: ' + U.esc(c.respuesta) + '</em>' : '') +
            '</span>' +
            '</div>';
        }).join('')
      : '<p class="muted">Sin comentarios: ancla los tuyos en la etapa Comentar.</p>';

    var barraEtapas = '<div class="buddy-etapas">' + ETAPAS.map(function (et) {
      var marca = et.k < B._etapaMax && et.k !== B._etapa ? '\u2713 ' : '';
      return '<button type="button" class="buddy-etapa' + (et.k === B._etapa ? ' activa' : '') + (et.k <= B._etapaMax ? ' vista' : '') + '" data-buddy-etapa-ir="' + et.k + '">' + marca + et.ico + ' ' + et.k + ' \u00b7 ' + et.nom + '</button>';
    }).join('') + '</div>';

    var barraAcc = '<div class="buddy-barra">' +
      '<button type="button" class="btn btn-sm btn-ghost" data-buddy-etapa-prev' + (B._etapa === 1 ? ' disabled' : '') + '>\u2190</button>' +
      '<span class="buddy-barra-etapa">Etapa ' + B._etapa + '/5 \u00b7 ' + ETAPAS[B._etapa - 1].nom + '</span>' +
      '<button type="button" class="btn btn-sm btn-ghost" data-buddy-etapa-next' + (B._etapa === 5 ? ' disabled' : '') + '>\u2192</button>' +
      '<span class="muted" id="buddy-guardado">' + (B._guardado ? '\u2713 guardado ' + B._guardado : '') + '</span>' +
      '<span class="buddy-barra-flex"></span>' +
      '<button type="button" class="btn btn-ghost" data-buddy-guardar>Guardar copia</button>' +
      '<button type="button" class="btn" data-buddy-enviar>\u21AA Enviar a mi cuaderno</button>' +
      '<button type="button" class="btn btn-ghost" data-buddy-volver>\u2190 Volver a la lista</button>' +
      '</div>';

    var nanoReac = '<div class="buddy-nanard" id="buddy-reactivo">\uD83E\uDDBE <strong>Nanard:</strong> ' + U.esc(nanardReactivo(tipo, it, campos, comentarios)) + '</div>';

    var cuerpo = '';
    if (B._etapa === 1) {
      var avisos = avisosDe(tipo, camposOrig);
      var avHTML = '<div class="buddy-nanard buddy-analisis">\uD83E\uDDBE <strong>Nanard analiza el original:</strong> ' +
        (avisos.length
          ? '</div><div class="buddy-avisos">' + avisos.map(function (a) {
              return '<p>' + a.ico + ' <strong>' + U.esc(a.campo) + ':</strong> ' + U.esc(a.txt) + '</p>';
            }).join('') + '</div>'
          : 'no veo problemas evidentes en el texto: juzga t\u00fa ley\u00e9ndolo en voz alta.</div>');
      var origenHTML1 = CAMPOS[tipo].map(function (c) {
        return '<div class="buddy-panel"><h4>' + U.esc(c.etiqueta) + ' (original)</h4><p class="buddy-origen-txt">' + U.esc(textoCampo(it, c.k) || '(vac\u00edo)') + '</p></div>';
      }).join('');
      cuerpo = origenHTML1 + avHTML +
        '<div class="buddy-panel"><h4>Comentarios (' + comentarios.length + ', ' + pend + ' a tratar)</h4><div class="buddy-com">' + comHTML + '</div></div>' +
        '<div class="nb-actions"><button type="button" class="btn" data-buddy-etapa-ir="2">\u2192 Comenzar a comentar</button></div>';
    } else if (B._etapa === 2) {
      var soloLectura = CAMPOS[tipo].map(function (c) {
        return '<div class="buddy-panel"><h4>' + U.esc(c.etiqueta) + ' (tu copia \u00b7 solo lectura) <span class="buddy-contador" data-buddy-cont="' + c.k + '">' + contadorTxt(campos[c.k], camposOrig[c.k]) + '</span></h4>' +
          '<div data-buddy-ro="' + c.k + '">' + previewHTML(campos[c.k], c.k, comentarios) + '</div>' +
          '</div>';
      }).join('');
      var panelCom = '<div class="buddy-panel buddy-panel-com buddy-panel-abajo"><h4>Comentarios (' + comentarios.length + ', ' + pend + ' a tratar)</h4>' +
        '<div class="buddy-com">' + comHTML +
        '<div class="buddy-com-ancla"' + (B._ancla ? '' : ' hidden') + '><span>\u270e anclado a: \u00ab' + U.esc(B._ancla ? String(B._ancla.cita).slice(0, 120) : '') + '\u00bb</span><button type="button" class="btn btn-sm btn-ghost" data-buddy-ancla-x>\u2715</button></div>' +
        '<div class="buddy-com-nueva"><input id="buddy-com-txt" type="text" placeholder="' + (B._ancla ? 'Comentario sobre el pasaje seleccionado...' : 'Selecciona un pasaje arriba y comenta') + '"><button type="button" class="btn" data-buddy-com-add>\uD83D\uDCAC Comentar</button></div>' +
        '<p class="buddy-hint">\uD83D\uDCA1 Selecciona un pasaje \u2192 pulsa el bot\u00f3n flottante \u00ab\uD83D\uDCAC Comentar\u00bb \u2192 escribe \u2192 Enter o el bot\u00f3n \u00abComentar\u00bb guarda. Esc suelta el ancla. El texto se corrige en la etapa Corregir.</p>' +
        '<div class="buddy-suger">' + SUGER[tipo].map(function (s) { return '<button type="button" class="btn btn-sm btn-ghost" data-buddy-suger="' + U.esc(s) + '">' + U.esc(s) + '</button>'; }).join('') + '</div>' +
        '</div></div>';
      cuerpo = soloLectura + panelCom + '<button type="button" class="btn btn-sm buddy-sel-btn" id="buddy-sel-btn" data-buddy-com-sel hidden>\uD83D\uDCAC Comentar</button>' + nanoReac;
    } else if (B._etapa === 3) {
      var colIzq = CAMPOS[tipo].map(function (c) {
        var cuerpoC = '<div class="buddy-copia"><textarea id="buddy-campo-' + c.k + '" data-buddy-campo="' + c.k + '">' + U.esc(campos[c.k]) + '</textarea></div>';
        var repHTML = '<div class="buddy-campo-toolbar">' + REPERES.map(function (r) {
            return '<button type="button" class="btn btn-sm btn-ghost" data-buddy-rep="' + U.esc(r) + '" data-buddy-rep-campo="' + c.k + '">' + U.esc(r) + '</button>';
          }).join('') + '</div>';
        return '<div class="buddy-panel"><h4>' + U.esc(c.etiqueta) + ' (tu copia) <span class="buddy-contador" data-buddy-cont="' + c.k + '">' + contadorTxt(campos[c.k], camposOrig[c.k]) + '</span></h4>' +
          repHTML + cuerpoC +
          '</div>';
      }).join('');
      var colDiff = CAMPOS[tipo].map(function (c) {
        return '<h5 class="buddy-diff-tit">' + U.esc(c.etiqueta) + '</h5><div data-buddy-diff="' + c.k + '">' + diffHTML(camposOrig[c.k], campos[c.k]) + '</div>';
      }).join('');
      var panelDiff = '<div class="buddy-panel buddy-panel-com"><h4>Cambios respecto al original \u00b7 car\u00e1cter a car\u00e1cter</h4>' + colDiff +
        '<div class="buddy-com-ro"><h5>Comentarios (' + comentarios.length + ', ' + pend + ' a tratar) \u00b7 solo lectura: se comentan en la etapa Comentar</h5>' +
        '<div class="buddy-com">' + comRoHTML + '</div></div>' +
        '</div>';
      cuerpo = '<div class="buddy-cols-edit"><div class="buddy-copia-col">' + colIzq + '</div><div class="buddy-com-col">' + panelDiff + '</div></div>' + nanoReac;
    } else if (B._etapa === 4) {
      var totalChg = 0;
      var verif = CAMPOS[tipo].map(function (c) {
        var d = diffPilaHTML(camposOrig[c.k], campos[c.k], totalChg, c.k, comentarios);
        totalChg += d.n;
        var badge = d.n
          ? '<span class="chip">' + d.n + ' cambio(s) de texto</span>'
          : '<span class="chip buddy-chip-ok">Sin cambios \u2713</span>';
        return '<div class="buddy-panel"><h4>' + U.esc(c.etiqueta) + ' ' + badge + '</h4>' +
          (d.n ? d.html : pilaSinCambios(campos[c.k], c.k, comentarios)) + '</div>';
      }).join('');
      if (B._chgIdx >= totalChg) B._chgIdx = 0;
      cuerpo = (totalChg
        ? '<div class="buddy-chg-nav"><button type="button" class="btn btn-sm btn-ghost" data-buddy-chg="prev">\u2191 Anterior</button><span id="buddy-chg-n">' + (totalChg ? '1/' + totalChg : '0/0') + '</span><button type="button" class="btn btn-sm btn-ghost" data-buddy-chg="next">Siguiente \u2193</button><span class="muted">' + totalChg + ' cambio(s) \u00b7 car\u00e1cter a car\u00e1cter</span></div>'
        : '<p class="muted">Sin cambios respecto al original: corrige algo en la etapa Corregir o pasa al env\u00edo.</p>') +
        verif + nanoReac;
    } else {
      var borr2 = window.STORE.getBuddyBorrador();
      var msgListo = borr2 && borr2.tallerKey === entryKey(tipo, it.id) && borr2.devMsg;
      var resTxt = resumen.add || resumen.del ? resumen.add + ' palabra(s) a\u00f1adida(s), ' + resumen.del + ' quitada(s)' : 'sin cambios de texto';
      var badgePack = '<span class="chip" id="buddy-pack-badge">' + U.esc(resTxt + ' \u00b7 ' + comentarios.length + ' comentario(s)' + (msgListo ? ' \u00b7 mensaje \u2713' : '')) + '</span>';
      var recap = '<div class="buddy-nanard buddy-analisis">\uD83E\uDDBE <strong>Antes de generar, esto es lo que recibir\u00e1 la persona:</strong></div>' +
        '<ul class="buddy-recap-list">' +
        CAMPOS[tipo].map(function (c) {
          var r = contarTrozos(camposOrig[c.k], campos[c.k]);
          return '<li>' + U.esc(c.etiqueta) + ': ' + (r.add || r.del ? '+' + r.add + ' palabra(s) a\u00f1adida(s), \u2212' + r.del + ' quitada(s), resaltadas car\u00e1cter a car\u00e1cter' : 'sin cambios de texto') + '</li>';
        }).join('') +
        '<li>' + comentarios.length + ' comentario(s) anclado(s) al texto (' + pend + ' sin tratar)</li>' +
        (msgListo ? '<li>Tu mensaje: \u00ab' + U.esc(String(msgListo).slice(0, 120)) + '\u00bb</li>' : '<li>Sin mensaje para la persona (opcional)</li>') +
        '</ul>' +
        '<div class="form-grid">' +
        '<label>Para (corresponsal, opcional)<input id="buddy-dev-para" type="text" value="' + U.esc(B._correspondiente) + '" placeholder="Nombre de la persona"></label>' +
        '<label>Mensaje para la persona<textarea id="buddy-dev-msg" rows="3" placeholder="Ej: te he recortado el arranque y marcado d\u00f3nde el remate llega tarde."></textarea></label>' +
        '<div class="buddy-suger">' + SUGER_MSJ[tipo].map(function (s) { return '<button type="button" class="btn btn-sm btn-ghost" data-buddy-suger-msj="' + U.esc(s) + '">' + U.esc(s) + '</button>'; }).join('') + '</div>' +
        '<label>Observaciones generales<textarea id="buddy-dev-obs" rows="3" placeholder="Ej: el ritmo sube bien, falta trabajar las pausas."></textarea></label>' +
        '<label>Frase contrase\u00f1a (opcional)<input id="buddy-dev-frase" type="password" placeholder="D\u00e9jalo vac\u00edo para enviarlo sin cifrar"></label>' +
        '</div>' +
        '<button type="button" class="btn" data-buddy-dev>\uD83D\uDCE1 Confirmar y generar paquete de vuelta (.nrd)</button>';
      cuerpo = '<div class="buddy-panel"><h4>Enviar a mi cuaderno</h4><p class="muted">El bot\u00f3n \u00ab\u21AA Enviar a mi cuaderno\u00bb vive en la barra inferior: actualiza el elemento en tu cuaderno sin duplicarlo nada.</p></div>' +
        '<section class="section buddy-dev"><h3>\uD83D\uDCE6 Paquete de vuelta ' + badgePack + '</h3><div class="section-body">' +
        '<button type="button" class="btn btn-ghost" data-buddy-pack-toggle>' + (B._packAbierto ? '\u25b4 Ocultar el resumen del paquete' : '\u25b8 Preparar y revisar el paquete de vuelta') + '</button>' +
        (B._packAbierto ? recap : '<p class="muted">Repli\u00e9: ' + U.esc(resTxt) + ' \u00b7 ' + comentarios.length + ' comentario(s). Despli\u00e9galo para revisar lo que recibir\u00e1 la persona antes de generar el archivo.</p>') +
        '</div></section>';
    }

    view.innerHTML =
      '<header class="page-head"><p class="page-kicker">Comedy Buddy</p><h2>' + EMOJI[tipo] + ' ' + U.esc(tituloDe(tipo, it)) + '</h2>' +
      '<p class="page-sub">Taller guiado en 5 etapas: lee el original, comenta los pasajes, corrige tu copia, verifica el diff car\u00e1cter a car\u00e1cter y env\u00eda. La copia vive en tu zona Buddy: tu cuaderno no se toca hasta que pulses \u00abEnviar a mi cuaderno\u00bb.</p></header>' +
      '<div class="buddy-nanard buddy-nanard-intro">\uD83E\uDDBE <strong>Nanard:</strong> ' + NANARD_TALLER + '</div>' +
      (enCuaderno(tipo, it.id) ? '<p class="muted">\u2713 Este elemento ya est\u00e1 en tu cuaderno: al enviar, se actualiza (el texto guarda una versi\u00f3n en su historial). Nunca se duplica.</p>' : '<p class="muted">Este elemento a\u00fan no est\u00e1 en tu cuaderno: al enviar se crear\u00e1 una sola vez.</p>') +
      '<div class="buddy-taller"><div class="buddy-taller-main">' + cuerpo + barraAcc + '</div>' +
      '<aside class="buddy-rail">' + barraEtapas + '</aside></div>';

    view.querySelectorAll('[data-buddy-etapa-ir]').forEach(function (b) {
      b.addEventListener('click', function () { irEtapa(Number(b.getAttribute('data-buddy-etapa-ir'))); });
    });
    var prevB = view.querySelector('[data-buddy-etapa-prev]');
    if (prevB) prevB.addEventListener('click', function () { irEtapa(B._etapa - 1); });
    var nextB = view.querySelector('[data-buddy-etapa-next]');
    if (nextB) nextB.addEventListener('click', function () { irEtapa(B._etapa + 1); });

    view.querySelectorAll('[data-buddy-campo]').forEach(function (ta) {
      autoAltura(ta);
      ta.addEventListener('focus', function () { B._campoActivo = ta.getAttribute('data-buddy-campo'); });
      ta.addEventListener('input', function () {
        var k = ta.getAttribute('data-buddy-campo');
        var zona = view.querySelector('[data-buddy-diff="' + k + '"]');
        if (zona) zona.innerHTML = diffHTML(textoCampo(it, k), ta.value);
        var cont = view.querySelector('[data-buddy-cont="' + k + '"]');
        if (cont) cont.textContent = contadorTxt(ta.value, textoCampo(it, k));
        autoAltura(ta);
      });
      ta.addEventListener('keydown', function (ev) {
        if ((ev.ctrlKey || ev.metaKey) && (ev.key === 's' || ev.key === 'S')) {
          ev.preventDefault();
          guardarCopia(tipo, it, camposDeVista());
          B._guardado = new Date().toTimeString().slice(0, 5);
          var g = view.querySelector('#buddy-guardado');
          if (g) g.textContent = '\u2713 guardado ' + B._guardado;
          U.toast('Copia guardada en tu zona Buddy (Ctrl+S, el cuaderno no cambia).');
        }
      });
    });
    view.querySelectorAll('[data-buddy-rep]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var rep = btn.getAttribute('data-buddy-rep');
        var ck = btn.getAttribute('data-buddy-rep-campo');
        var ta = view.querySelector('#buddy-campo-' + ck);
        if (!ta) return;
        var pos = typeof ta.selectionStart === 'number' ? ta.selectionStart : ta.value.length;
        var pre = ta.value.slice(0, pos), post = ta.value.slice(pos);
        var sep = pre && !/\s$/.test(pre) ? ' ' : '';
        var colar = post && !/^\s/.test(post) ? ' ' : '';
        ta.value = pre + sep + rep + colar + post;
        ta.dispatchEvent(new window.Event('input', { bubbles: true }));
        ta.focus();
        var np = (pre + sep + rep + colar).length;
        try { ta.setSelectionRange(np, np); } catch (err) {}
      });
    });
    view.querySelectorAll('mark.buddy-anchor[data-buddy-ir]').forEach(function (m) {
      m.addEventListener('click', function () {
        var objetivo = view.querySelector('#buddy-com-' + m.getAttribute('data-buddy-ir'));
        if (objetivo && objetivo.scrollIntoView) objetivo.scrollIntoView({ block: 'center' });
      });
    });
    view.querySelectorAll('[data-buddy-com-ir]').forEach(function (b) {
      b.addEventListener('click', function () {
        var c = comentarios[Number(b.getAttribute('data-buddy-com-ir'))];
        if (!c || !c.cita) return;
        var ta = view.querySelector('#buddy-campo-' + c.campo);
        if (!ta) {
          var mk = view.querySelector('mark.buddy-anchor[data-buddy-ir="' + b.getAttribute('data-buddy-com-ir') + '"]');
          if (mk && mk.scrollIntoView) { mk.scrollIntoView({ block: 'center' }); return; }
          U.toast('El pasaje se edita en la etapa Corregir.', 'err');
          return;
        }
        var a = anclaViva(c, ta.value);
        if (!a.ok) { U.toast('El pasaje ya no est\u00e1 en el texto: se ha modificado o eliminado.', 'err'); return; }
        ta.focus();
        try { ta.setSelectionRange(a.desde, a.hasta); } catch (err) {}
      });
    });
    view.querySelectorAll('[data-buddy-com-corr]').forEach(function (b) {
      b.addEventListener('click', function () {
        var c = comentarios[Number(b.getAttribute('data-buddy-com-corr'))];
        if (!c || !c.cita) return;
        guardarSilencioso();
        B._etapa = 3;
        if (B._etapaMax < 3) B._etapaMax = 3;
        guardarBorradorTaller();
        B.render(view);
        var ta2 = view.querySelector('#buddy-campo-' + c.campo);
        if (ta2) {
          var a2 = anclaViva(c, ta2.value);
          ta2.focus();
          if (a2.ok) { try { ta2.setSelectionRange(a2.desde, a2.hasta); } catch (err) {} }
        }
      });
    });
    view.querySelectorAll('[data-buddy-chg]').forEach(function (b) {
      b.addEventListener('click', function () {
        var ids = [];
        view.querySelectorAll('[data-chg]').forEach(function (el) {
          var v = Number(el.getAttribute('data-chg'));
          if (ids.indexOf(v) === -1) ids.push(v);
        });
        if (!ids.length) return;
        ids.sort(function (a, b2) { return a - b2; });
        B._chgIdx = b.getAttribute('data-buddy-chg') === 'prev'
          ? (B._chgIdx - 1 + ids.length) % ids.length
          : (B._chgIdx + 1) % ids.length;
        var idv = ids[B._chgIdx];
        view.querySelectorAll('.buddy-chg-activa').forEach(function (el) { el.classList.remove('buddy-chg-activa'); });
        view.querySelectorAll('[data-chg="' + idv + '"]').forEach(function (el) { el.classList.add('buddy-chg-activa'); });
        var n = view.querySelector('#buddy-chg-n');
        if (n) n.textContent = (B._chgIdx + 1) + '/' + ids.length;
        var el0 = view.querySelector('[data-chg="' + idv + '"]');
        if (el0 && el0.scrollIntoView) el0.scrollIntoView({ block: 'center' });
      });
    });
    var guardarBtn = view.querySelector('[data-buddy-guardar]');
    guardarBtn.addEventListener('click', function () {
      guardarCopia(tipo, it, view.querySelector('[data-buddy-campo]') ? camposDeVista() : copiaActual(tipo, it));
      B._guardado = new Date().toTimeString().slice(0, 5);
      U.toast('Copia guardada en tu zona Buddy (el cuaderno no cambia).');
      B.render(view);
    });
    view.querySelector('[data-buddy-enviar]').addEventListener('click', function () {
      var hayTA = view.querySelector('[data-buddy-campo]');
      var campos2 = hayTA ? camposDeVista() : copiaActual(tipo, it);
      var accion = enviarACuaderno(tipo, it, campos2);
      guardarCopia(tipo, it, campos2);
      B._msg = accion === 'actualizado'
        ? 'Elemento actualizado en tu cuaderno (sin duplicar: es el mismo elemento, con su historial).'
        : 'Elemento creado en tu cuaderno una sola vez.';
      B._sel = null;
      B.render(view);
    });
    view.querySelector('[data-buddy-volver]').addEventListener('click', function () {
      guardarSilencioso();
      B._sel = null;
      B._etapa = 1; B._etapaMax = 1; B._chgIdx = 0; B._packAbierto = false;
      B.render(view);
    });
    var packT = view.querySelector('[data-buddy-pack-toggle]');
    if (packT) packT.addEventListener('click', function () { B._packAbierto = !B._packAbierto; B.render(view); });
    var selBtn = view.querySelector('[data-buddy-com-sel]');
    if (selBtn) selBtn.addEventListener('click', function () {
      var inp0 = view.querySelector('#buddy-com-txt');
      var yaEscrito = inp0 && inp0.value.trim();
      var elegido = B._selPend || seleccionEnVista(view);
      B._selPend = null;
      if (elegido) {
        B._ancla = elegido;
        guardarBorradorTaller();
      }
      if (yaEscrito && B._ancla) { anadirComentario(); return; }
      if (!B._ancla) {
        U.toast('Selecciona primero un trozo de texto de tu copia (con el rat\u00f3n): te lo se\u00f1alo.', 'err');
        var campo0 = view.querySelector('[data-buddy-ro]') || view.querySelector('[data-buddy-campo]');
        if (campo0) campo0.focus();
        return;
      }
      B.render(view);
      var inp1 = view.querySelector('#buddy-com-txt');
      if (inp1) inp1.focus();
    });
    view.querySelectorAll('[data-buddy-ro]').forEach(function (cont) {
      cont.addEventListener('pointerup', function () {
        setTimeout(function () {
          B._selPend = seleccionEnVista(view);
          moverBotonSel(view);
        }, 0);
      });
    });
    var anclaX = view.querySelector('[data-buddy-ancla-x]');
    if (anclaX) anclaX.addEventListener('click', function () { B._ancla = null; guardarBorradorTaller(); B.render(view); });
    view.querySelectorAll('[data-buddy-suger]').forEach(function (b) {
      b.addEventListener('click', function () {
        var inp = view.querySelector('#buddy-com-txt');
        if (!inp) return;
        inp.value = inp.value ? inp.value + ' ' + b.getAttribute('data-buddy-suger') : b.getAttribute('data-buddy-suger');
        inp.focus();
      });
    });
    view.querySelectorAll('[data-buddy-suger-msj]').forEach(function (b) {
      b.addEventListener('click', function () {
        var inp = view.querySelector('#buddy-dev-msg');
        if (!inp) return;
        inp.value = inp.value ? inp.value + ' ' + b.getAttribute('data-buddy-suger-msj') : b.getAttribute('data-buddy-suger-msj');
        guardarBorradorTaller();
        inp.focus();
      });
    });
    function anadirComentario() {
      var inp = view.querySelector('#buddy-com-txt');
      if (!inp) return;
      var txt = inp.value.trim();
      if (!txt) { U.toast('Escribe el comentario antes de a\u00f1adirlo.', 'err'); inp.focus(); return; }
      var actual = entrada(tipo, it.id) || { tipo: tipo, refId: it.id, titulo: tituloDe(tipo, it), comentarios: [], creado: U.nowISO(), origen: {}, campos: camposDeVista() };
      actual.comentarios = actual.comentarios || [];
      var com = { texto: txt, hecho: false, fecha: U.nowISO() };
      if (B._ancla) {
        com.campo = B._ancla.campo;
        com.desde = B._ancla.desde;
        com.hasta = B._ancla.hasta;
        com.cita = B._ancla.cita;
        B._ancla = null;
        guardarBorradorTaller();
      }
      actual.comentarios.push(com);
      window.STORE.buddySave(entryKey(tipo, it.id), actual);
      inp.value = '';
      B.render(view);
      var inp2 = view.querySelector('#buddy-com-txt');
      if (inp2) inp2.focus();
    }
    var addBtn = view.querySelector('[data-buddy-com-add]');
    if (addBtn) addBtn.addEventListener('click', anadirComentario);
    var inpEnter = view.querySelector('#buddy-com-txt');
    if (inpEnter) inpEnter.addEventListener('keydown', function (ev) {
      if (ev.key === 'Enter') { ev.preventDefault(); view.querySelector('[data-buddy-com-add]').click(); }
      if (ev.key === 'Escape' && B._ancla) { B._ancla = null; guardarBorradorTaller(); B.render(view); var inp3 = view.querySelector('#buddy-com-txt'); if (inp3) inp3.focus(); }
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
    var devBtn = view.querySelector('[data-buddy-dev]');
    if (devBtn) devBtn.addEventListener('click', function () {
      var hayTA = view.querySelector('[data-buddy-campo]');
      var campos2 = hayTA ? camposDeVista() : copiaActual(tipo, it);
      guardarCopia(tipo, it, campos2);
      var e2 = entrada(tipo, it.id);
      var el = { tipo: tipo, refId: it.id, titulo: tituloDe(tipo, it), original: {}, copia: campos2, comentarios: (e2 && e2.comentarios) || [] };
      CAMPOS[tipo].forEach(function (c) { el.original[c.k] = textoCampo(it, c.k); });
      var msgIn = view.querySelector('#buddy-dev-msg');
      var obsIn = view.querySelector('#buddy-dev-obs');
      var frIn = view.querySelector('#buddy-dev-frase');
      var paIn = view.querySelector('#buddy-dev-para');
      if (paIn) B._correspondiente = paIn.value;
      generarDevolucion([el], msgIn ? msgIn.value : '', obsIn ? obsIn.value : '', frIn ? frIn.value : '', '', B._correspondiente);
      B.render(view);
    });
    ['#buddy-dev-msg', '#buddy-dev-obs', '#buddy-dev-frase'].forEach(function (sel) {
      var inp = view.querySelector(sel);
      if (inp) inp.addEventListener('input', guardarBorradorTaller);
    });
    var borrT2 = window.STORE.getBuddyBorrador();
    if (borrT2 && borrT2.tallerKey === entryKey(tipo, it.id)) {
      var dm = view.querySelector('#buddy-dev-msg'); if (dm) dm.value = borrT2.devMsg || '';
      var dbs = view.querySelector('#buddy-dev-obs'); if (dbs) dbs.value = borrT2.devObs || '';
      var dfz = view.querySelector('#buddy-dev-frase'); if (dfz) dfz.value = borrT2.devFrase || '';
    }
  }

  /* ---------- Paquete de vuelta recibido: modo revision en el taller ----------
     Mismo taller de 5 etapas, adaptado al retorno: Leer (original contra copia
     recibida), Comentar (responder y marcar tratados), Corregir (retocar la
     copia recibida), Verificar (decision campo por campo) y Enviar (validar en
     el cuaderno, contra-paquete, archivar). Las decisiones viven en rec.decs. */
  function renderRevision(view) {
    var rec = window.STORE.getBuddyRecibido();
    if (!rec || !rec.paquete || !Array.isArray(rec.paquete.elementos) || !rec.paquete.elementos.length) { B._rec = false; B.render(view); return; }
    var p = rec.paquete;
    if (B._recSel < 0 || B._recSel >= p.elementos.length) B._recSel = 0;
    var idx = B._recSel;
    var el = p.elementos[idx];
    var tipo = el.tipo;
    if (B._recEtapa < 1 || B._recEtapa > 5) B._recEtapa = 1;
    B._selPend = null;
    rec.decs = rec.decs || {};
    var dec = rec.decs[idx] = rec.decs[idx] || { campos: {}, coms: {} };
    var comentarios = el.comentarios || [];
    var copia = {}, camposOrig = {};
    CAMPOS[tipo].forEach(function (c) {
      camposOrig[c.k] = el.original && el.original[c.k] !== undefined ? String(el.original[c.k]) : '';
      copia[c.k] = el.copia && el.copia[c.k] !== undefined ? String(el.copia[c.k]) : camposOrig[c.k];
    });
    var resueltas = rec.resueltas || {};
    var decididos = p.elementos.filter(function (_, i2) { return resueltas[i2]; }).length;
    var resumenG = p.elementos.map(resumenDe).reduce(function (a, r) { return { add: a.add + r.add, del: a.del + r.del, pend: a.pend + r.pend }; }, { add: 0, del: 0, pend: 0 });
    var resumenHTML = '<p class="buddy-resumen">\uD83E\uDDBE <strong>Nanard resume:</strong> ' + p.elementos.length + ' elemento(s) \u00b7 ' +
      (resumenG.add || resumenG.del ? resumenG.add + ' palabra(s) a\u00f1adida(s), ' + resumenG.del + ' quitada(s) \u00b7 ' : 'sin cambios de texto \u00b7 ') +
      resumenG.pend + ' comentario(s) a tratar.</p>';
    var totalComs = 0, tratados = 0;
    p.elementos.forEach(function (e2, i2) {
      var d2 = (rec.decs || {})[i2] || {};
      (e2.comentarios || []).forEach(function (c2, j2) {
        totalComs++;
        if (d2.coms[j2] !== undefined ? d2.coms[j2] === 'ok' : !!c2.hecho) tratados++;
      });
    });

    function comTratada(c, j) { return dec.coms[j] !== undefined ? dec.coms[j] === 'ok' : !!c.hecho; }
    function decCampo(k) {
      if (dec.campos[k]) return dec.campos[k];
      return copia[k] !== camposOrig[k] ? 'ok' : 'no';
    }
    function guardarRetoques() {
      var tas = view.querySelectorAll('[data-buddy-campo]');
      if (!tas.length) return false;
      var r = window.STORE.getBuddyRecibido();
      if (!r || !r.paquete || !r.paquete.elementos[B._recSel]) return false;
      var e2 = r.paquete.elementos[B._recSel];
      e2.copia = e2.copia || {};
      tas.forEach(function (ta) { e2.copia[ta.getAttribute('data-buddy-campo')] = ta.value; });
      window.STORE.setBuddyRecibido(r);
      return true;
    }
    function irEtapa(n) {
      if (n < 1 || n > 5 || n === B._recEtapa) return;
      guardarRetoques();
      B._recEtapa = n;
      B.render(view);
    }

    var estado = resueltas[idx];
    var pend = comentarios.filter(function (c, j) { return !comTratada(c, j); }).length;
    var rs = resumenDe(el);
    rs.pend = pend;
    var resumenMini = '<p class="buddy-resumen-mini">' + (rs.add || rs.del ? '\u270d ' + rs.add + ' palabra(s) a\u00f1adida(s), ' + rs.del + ' quitada(s) \u00b7 ' : 'sin cambios de texto \u00b7 ') + rs.pend + ' comentario(s) a tratar</p>';

    var comsRoHTML = comentarios.length
      ? comentarios.map(function (c, j) {
          var tratada = comTratada(c, j);
          return '<div class="buddy-com-item' + (tratada ? ' hecho' : '') + '"><span class="buddy-com-txt">' + U.esc(c.texto) +
            ' <em class="muted">\u00b7 ' + (tratada ? '\u2713 tratada' : '\u25cb a tratar') + '</em>' +
            (c.cita ? '<em class="buddy-com-cita">\u00ab' + U.esc(String(c.cita).slice(0, 160)) + '\u00bb</em>' : '') +
            (c.respuesta ? '<em class="buddy-com-resp">\u21a9 respuesta: ' + U.esc(c.respuesta) + '</em>' : '') +
            '</span></div>';
        }).join('')
      : '<p class="muted">El autor no dejo comentarios en este elemento.</p>';

    var comsDecHTML = comentarios.length
      ? comentarios.map(function (c, j) {
          var tratada = comTratada(c, j);
          return '<div class="buddy-com-item' + (tratada ? ' hecho' : '') + '">' +
            '<button type="button" class="btn btn-sm btn-ghost" data-buddy-rev-com-toggle="' + j + '">' + (tratada ? '\u2713 tratada' : '\u25cb a tratar') + '</button>' +
            '<span class="buddy-com-txt">' + U.esc(c.texto) +
            (c.cita ? '<em class="buddy-com-cita">\u00ab' + U.esc(String(c.cita).slice(0, 160)) + '\u00bb</em>' : '') +
            '</span>' +
            '<div class="buddy-resp"><input type="text" placeholder="Responder a este comentario..." value="' + U.esc(c.respuesta || '') + '" data-buddy-rev-resp-in="' + j + '"><button type="button" class="btn btn-sm btn-ghost" data-buddy-rev-resp-save="' + j + '">Guardar respuesta</button></div>' +
            '</div>';
        }).join('')
      : '<p class="muted">El autor no dejo comentarios en este elemento.</p>';

    var barraEtapas = '<div class="buddy-etapas">' + ETAPAS.map(function (et) {
      var marca = et.k < B._recEtapa && et.k !== B._recEtapa ? '\u2713 ' : '';
      return '<button type="button" class="buddy-etapa' + (et.k === B._recEtapa ? ' activa' : '') + (et.k <= B._recEtapa ? ' vista' : '') + '" data-buddy-rev-etapa-ir="' + et.k + '">' + marca + et.ico + ' ' + et.k + ' \u00b7 ' + et.nom + '</button>';
    }).join('') + '</div>';

    var barraAcc = '<div class="buddy-barra">' +
      '<button type="button" class="btn btn-sm btn-ghost" data-buddy-rev-etapa-prev' + (B._recEtapa === 1 ? ' disabled' : '') + '>\u2190</button>' +
      '<span class="buddy-barra-etapa">Revisi\u00f3n ' + B._recEtapa + '/5 \u00b7 ' + ETAPAS[B._recEtapa - 1].nom + '</span>' +
      '<button type="button" class="btn btn-sm btn-ghost" data-buddy-rev-etapa-next' + (B._recEtapa === 5 ? ' disabled' : '') + '>\u2192</button>' +
      '<span class="buddy-barra-flex"></span>' +
      '<button type="button" class="btn btn-ghost" data-buddy-rev-guardar>Guardar retoques</button>' +
      '<button type="button" class="btn btn-ghost" data-buddy-rev-volver>\u2190 Volver a la lista</button>' +
      '</div>';

    var cuerpo = '';
    if (B._recEtapa === 1) {
      var leer = CAMPOS[tipo].map(function (c) {
        var d = diffPilaHTML(camposOrig[c.k], copia[c.k], 0, c.k, comentarios);
        var badge = d.n
          ? '<span class="chip">' + d.n + ' cambio(s) de texto</span>'
          : '<span class="chip buddy-chip-ok">Sin cambios \u2713</span>';
        return '<div class="buddy-panel"><h4>' + U.esc(c.etiqueta) + ' ' + badge + '</h4>' +
          (d.n ? d.html : pilaSinCambios(copia[c.k], c.k, comentarios)) + '</div>';
      }).join('');
      cuerpo = (p.mensaje ? '<blockquote class="buddy-rec-msg"><strong>Mensaje del autor:</strong> ' + U.esc(p.mensaje) + '</blockquote>' : '') +
        (p.observaciones ? '<blockquote class="buddy-rec-msg"><strong>Observaciones generales:</strong> ' + U.esc(p.observaciones) + '</blockquote>' : '') +
        resumenMini +
        leer +
        '<div class="buddy-panel"><h4>Comentarios del autor (' + (comentarios.length - pend) + '/' + comentarios.length + ' tratados)</h4><div class="buddy-com">' + comsRoHTML + '</div></div>' +
        '<div class="nb-actions"><button type="button" class="btn" data-buddy-rev-etapa-ir="2">\u2192 Responder a los comentarios</button></div>';
    } else if (B._recEtapa === 2) {
      cuerpo = '<div class="buddy-panel buddy-panel-com buddy-panel-abajo"><h4>Comentarios del autor (' + (comentarios.length - pend) + '/' + comentarios.length + ' tratados)</h4>' +
        '<div class="buddy-com">' + comsDecHTML + '</div>' +
        '<p class="buddy-hint">\uD83D\uDCA1 Marca cada comentario como tratada cuando hayas decidido qu\u00e9 hacer con \u00e9l, y escribe una respuesta si quieres: viajara en el contra-paquete.</p>' +
        '</div>';
    } else if (B._recEtapa === 3) {
      var colIzq = CAMPOS[tipo].map(function (c) {
        var repHTML = '<div class="buddy-campo-toolbar">' + REPERES.map(function (r) {
            return '<button type="button" class="btn btn-sm btn-ghost" data-buddy-rev-rep="' + U.esc(r) + '" data-buddy-rev-rep-campo="' + c.k + '">' + U.esc(r) + '</button>';
          }).join('') + '</div>';
        return '<div class="buddy-panel"><h4>' + U.esc(c.etiqueta) + ' (copia recibida \u00b7 retocable) <span class="buddy-contador" data-buddy-cont="' + c.k + '">' + contadorTxt(copia[c.k], camposOrig[c.k]) + '</span></h4>' +
          repHTML +
          '<div class="buddy-copia"><textarea id="buddy-campo-' + c.k + '" data-buddy-campo="' + c.k + '">' + U.esc(copia[c.k]) + '</textarea></div>' +
          '</div>';
      }).join('');
      var colDiff = CAMPOS[tipo].map(function (c) {
        return '<h5 class="buddy-diff-tit">' + U.esc(c.etiqueta) + '</h5><div data-buddy-diff="' + c.k + '">' + diffHTML(camposOrig[c.k], copia[c.k]) + '</div>';
      }).join('');
      cuerpo = '<div class="buddy-cols-edit"><div class="buddy-copia-col">' + colIzq + '</div><div class="buddy-com-col">' +
        '<div class="buddy-panel buddy-panel-com"><h4>Cambios respecto a tu original \u00b7 car\u00e1cter a car\u00e1cter</h4>' + colDiff +
        '<div class="buddy-com-ro"><h5>Comentarios del autor \u00b7 se responden en la etapa Comentar</h5><div class="buddy-com">' + comsRoHTML + '</div></div>' +
        '</div></div></div>';
    } else if (B._recEtapa === 4) {
      var verif = CAMPOS[tipo].map(function (c) {
        var aceptada = decCampo(c.k) === 'ok';
        var d = diffPilaHTML(camposOrig[c.k], copia[c.k], 0, c.k, comentarios);
        var contenido = aceptada
          ? (d.n ? d.html : pilaSinCambios(copia[c.k], c.k, comentarios))
          : pilaSinCambios(camposOrig[c.k], c.k, comentarios);
        return '<div class="buddy-panel"><h4>' + U.esc(c.etiqueta) + ' ' +
          (aceptada ? '<span class="chip st-probado">\u2705 copia revisada aceptada</span>' : '<span class="chip">\u2715 se mantiene tu original</span>') + '</h4>' +
          contenido +
          '<div class="nb-actions">' +
          '<button type="button" class="btn btn-sm' + (aceptada ? '' : ' btn-ghost') + '" data-buddy-rev-campo-ok="' + c.k + '">\u2705 Aceptar la copia revisada</button>' +
          '<button type="button" class="btn btn-sm' + (aceptada ? ' btn-ghost' : '') + '" data-buddy-rev-campo-no="' + c.k + '">\u2715 Quedarme el original</button>' +
          '</div></div>';
      }).join('');
      cuerpo = '<p class="buddy-hint">\uD83D\uDCA1 Decide campo por campo: lo que aceptes sera lo que entre en tu cuaderno al validar. El texto completo se muestra siempre.</p>' + verif;
    } else {
      var recapLi = CAMPOS[tipo].map(function (c) {
        if (decCampo(c.k) === 'no') return '<li>' + U.esc(c.etiqueta) + ': se mantiene tu original</li>';
        var r = contarTrozos(camposOrig[c.k], copia[c.k]);
        return '<li>' + U.esc(c.etiqueta) + ': ' + (r.add || r.del ? '+' + r.add + ' palabra(s) a\u00f1adida(s), \u2212' + r.del + ' quitada(s)' : 'sin cambios de texto') + ' \u00b7 copia revisada aceptada</li>';
      }).join('');
      cuerpo = '<div class="buddy-panel"><h4>' + (estado ? 'Elemento ya validado \u2713' : 'Validar en mi cuaderno') + '</h4>' +
        (estado ? '<p class="muted">\u2705 Este elemento ya esta validado: tu cuaderno tiene las decisiones de las etapas anteriores.</p>' : '') +
        '<ul class="buddy-recap-list">' + recapLi +
        '<li>' + (comentarios.length - pend) + '/' + comentarios.length + ' comentario(s) del autor tratados</li>' +
        '</ul>' +
        '<div class="nb-actions">' +
        (!estado ? '<button type="button" class="btn" data-buddy-rev-validar>\u2705 Validar en mi cuaderno</button>' : '') +
        (decididos < p.elementos.length ? '<button type="button" class="btn btn-ghost" data-buddy-rev-todo>\u2705 Aceptar todo lo restante (' + (p.elementos.length - decididos) + ')</button>' : '') +
        '<button type="button" class="btn btn-ghost" data-buddy-rev-contrap>\u21a9 Responder con un contra-paquete (.nrd)</button>' +
        (decididos >= p.elementos.length ? '<button type="button" class="btn btn-ghost" data-buddy-rev-limpiar>\uD83D\uDDD1 Archivar el paquete revisado</button>' : '') +
        '</div></div>';
    }

    var selector = p.elementos.length > 1
      ? '<div class="buddy-rec-sel">' + p.elementos.map(function (e2, i2) {
          var hecho = resueltas[i2];
          return '<button type="button" class="btn btn-sm' + (i2 === idx ? ' activa' : '') + '" data-buddy-rev-sel="' + i2 + '">' + (EMOJI[e2.tipo] || '') + ' ' + U.esc(e2.titulo || e2.refId || '') + (hecho ? ' \u2713' : '') + '</button>';
        }).join('') + '</div>'
      : '';

    view.innerHTML =
      '<header class="page-head"><p class="page-kicker">Comedy Buddy \u00b7 revisi\u00f3n</p><h2>\uD83D\uDCE5 Cambios recibidos \u00b7 ' + (EMOJI[tipo] || '') + ' ' + U.esc(el.titulo || el.refId || '') + '</h2>' +
      '<p class="page-sub">Paquete recibido el ' + U.esc(String(rec.recibido || '').slice(0, 10)) + '. Revisa el diff car\u00e1cter a car\u00e1cter, responde a los comentarios, retoca la copia recibida si quieres y decide campo por campo antes de validar en tu cuaderno.</p></header>' +
      '<div class="buddy-nanard buddy-nanard-intro">\uD83E\uDDBE <strong>Nanard:</strong> ' + NANARD_REC + '</div>' +
      (p.ilegibles ? '<p class="chip st-archivado">\u26a0 ' + p.ilegibles + ' elemento(s) del paquete no se pudieron leer y fueron descartados.</p>' : '') +
      resumenHTML +
      '<div class="buddy-rec-progress"><span class="chip">' + decididos + '/' + p.elementos.length + ' elemento(s) decididos</span><span class="chip">' + tratados + '/' + totalComs + ' comentario(s) tratados</span></div>' +
      selector +
      '<div class="buddy-taller"><div class="buddy-taller-main">' + cuerpo + barraAcc + '</div>' +
      '<aside class="buddy-rail">' + barraEtapas + '</aside></div>';

    view.querySelectorAll('[data-buddy-rev-etapa-ir]').forEach(function (b) {
      b.addEventListener('click', function () { irEtapa(Number(b.getAttribute('data-buddy-rev-etapa-ir'))); });
    });
    var rprev = view.querySelector('[data-buddy-rev-etapa-prev]');
    if (rprev) rprev.addEventListener('click', function () { irEtapa(B._recEtapa - 1); });
    var rnext = view.querySelector('[data-buddy-rev-etapa-next]');
    if (rnext) rnext.addEventListener('click', function () { irEtapa(B._recEtapa + 1); });
    view.querySelectorAll('[data-buddy-rev-sel]').forEach(function (b) {
      b.addEventListener('click', function () {
        guardarRetoques();
        B._recSel = Number(b.getAttribute('data-buddy-rev-sel'));
        B.render(view);
      });
    });
    view.querySelectorAll('[data-buddy-campo]').forEach(function (ta) {
      autoAltura(ta);
      ta.addEventListener('input', function () {
        var k = ta.getAttribute('data-buddy-campo');
        var zona = view.querySelector('[data-buddy-diff="' + k + '"]');
        if (zona) zona.innerHTML = diffHTML(camposOrig[k], ta.value);
        var cont = view.querySelector('[data-buddy-cont="' + k + '"]');
        if (cont) cont.textContent = contadorTxt(ta.value, camposOrig[k]);
        autoAltura(ta);
      });
    });
    view.querySelectorAll('[data-buddy-rev-rep]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var rep = btn.getAttribute('data-buddy-rev-rep');
        var ck = btn.getAttribute('data-buddy-rev-rep-campo');
        var ta = view.querySelector('#buddy-campo-' + ck);
        if (!ta) return;
        var pos = typeof ta.selectionStart === 'number' ? ta.selectionStart : ta.value.length;
        var pre = ta.value.slice(0, pos), post = ta.value.slice(pos);
        var sep = pre && !/\\s$/.test(pre) ? ' ' : '';
        var colar = post && !/^\\s/.test(post) ? ' ' : '';
        ta.value = pre + sep + rep + colar + post;
        ta.dispatchEvent(new window.Event('input', { bubbles: true }));
        ta.focus();
        var np = (pre + sep + rep + colar).length;
        try { ta.setSelectionRange(np, np); } catch (err) {}
      });
    });
    var rguardar = view.querySelector('[data-buddy-rev-guardar]');
    if (rguardar) rguardar.addEventListener('click', function () {
      guardarRetoques();
      U.toast('Retoques guardados en el paquete recibido (tu cuaderno no cambia).');
      B.render(view);
    });
    view.querySelectorAll('[data-buddy-rev-com-toggle]').forEach(function (b) {
      b.addEventListener('click', function () {
        var j = Number(b.getAttribute('data-buddy-rev-com-toggle'));
        dec.coms[j] = comTratada(comentarios[j], j) ? 'no' : 'ok';
        window.STORE.setBuddyRecibido(rec);
        B.render(view);
      });
    });
    view.querySelectorAll('[data-buddy-rev-resp-save]').forEach(function (b) {
      b.addEventListener('click', function () {
        var j = Number(b.getAttribute('data-buddy-rev-resp-save'));
        var com = comentarios[j];
        if (!com) return;
        var inp = view.querySelector('[data-buddy-rev-resp-in="' + j + '"]');
        com.respuesta = inp ? inp.value.trim() : '';
        window.STORE.setBuddyRecibido(rec);
        U.toast(com.respuesta ? 'Respuesta guardada: viajara en el contra-paquete.' : 'Respuesta borrada.');
        B.render(view);
      });
    });
    view.querySelectorAll('[data-buddy-rev-campo-ok]').forEach(function (b) {
      b.addEventListener('click', function () {
        dec.campos[b.getAttribute('data-buddy-rev-campo-ok')] = 'ok';
        window.STORE.setBuddyRecibido(rec);
        B.render(view);
      });
    });
    view.querySelectorAll('[data-buddy-rev-campo-no]').forEach(function (b) {
      b.addEventListener('click', function () {
        dec.campos[b.getAttribute('data-buddy-rev-campo-no')] = 'no';
        window.STORE.setBuddyRecibido(rec);
        B.render(view);
      });
    });
    var rvalidar = view.querySelector('[data-buddy-rev-validar]');
    if (rvalidar) rvalidar.addEventListener('click', function () {
      guardarRetoques();
      aplicarElemento(B._recSel);
      B.render(view);
    });
    var rtodo = view.querySelector('[data-buddy-rev-todo]');
    if (rtodo) rtodo.addEventListener('click', function () {
      guardarRetoques();
      for (var i2 = 0; i2 < p.elementos.length; i2++) {
        if (!resueltas[i2]) aplicarElemento(i2);
      }
      B.render(view);
    });
    var rcontrap = view.querySelector('[data-buddy-rev-contrap]');
    if (rcontrap) rcontrap.addEventListener('click', function () {
      var conResp = [];
      p.elementos.forEach(function (e2) {
        var coms = (e2.comentarios || []).filter(function (c) { return c.respuesta && c.respuesta.trim(); });
        if (!coms.length) return;
        conResp.push({ tipo: e2.tipo, refId: e2.refId, titulo: e2.titulo, original: e2.copia || e2.original || {}, copia: e2.copia || e2.original || {}, comentarios: coms });
      });
      if (!conResp.length) { U.toast('Escribe al menos una respuesta antes de generar el contra-paquete.', 'err'); return; }
      generarDevolucion(conResp, '', 'Contra-paquete: respuestas de la persona a tus comentarios.', '', 'contrapaquete');
    });
    var rlimpiar = view.querySelector('[data-buddy-rev-limpiar]');
    if (rlimpiar) rlimpiar.addEventListener('click', function () {
      window.STORE.clearBuddyRecibido();
      B._rec = false;
      B._recEtapa = 1;
      U.toast('Paquete archivado: tu cuaderno ya tiene los cambios que aceptaste.');
      B.render(view);
    });
    var rvolver = view.querySelector('[data-buddy-rev-volver]');
    if (rvolver) rvolver.addEventListener('click', function () {
      guardarRetoques();
      B._rec = false;
      B._recEtapa = 1;
      B.render(view);
    });
  }

  /* Aplica las decisiones de un elemento del paquete (campo por campo) al
     cuaderno: la copia revisada de los campos aceptados, el original del resto. */
  function aplicarElemento(i) {
    var r = window.STORE.getBuddyRecibido();
    if (!r || !r.paquete || !r.paquete.elementos[i]) return;
    var e2 = r.paquete.elementos[i];
    var d2 = (r.decs || {})[i] || {};
    var campos2 = {}, cambios = false;
    (CAMPOS[e2.tipo] || []).forEach(function (c) {
      var orig = e2.original && e2.original[c.k] !== undefined ? String(e2.original[c.k]) : '';
      var cop = e2.copia && e2.copia[c.k] !== undefined ? String(e2.copia[c.k]) : orig;
      campos2[c.k] = d2.campos && d2.campos[c.k] === 'no' ? orig : cop;
      if (campos2[c.k] !== orig) cambios = true;
    });
    if (cambios) {
      enviarACuaderno(e2.tipo, { id: e2.refId, titulo: e2.titulo, premisa: e2.titulo }, campos2, 'Propuesto por Buddy');
      U.toast('Cambios aplicados a tu cuaderno (sin duplicar).');
    } else {
      U.toast('Sin cambios que aplicar: se mantiene tu original.');
    }
    r.resueltas = r.resueltas || {};
    r.resueltas[i] = 'aceptado';
    window.STORE.setBuddyRecibido(r);
  }

  B.diffLineas = diffLineas;
  window.BUDDY = B;
})();
