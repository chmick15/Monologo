/* Analizador de textos: etiqueta fragmentos con pastillas estructurales
   (observación, contexto, premisa, setup, desvío, remate, tag, act-out,
   pausa, callback, chuta emocional) y calcula métricas del texto.
   Persistencia: STORE.data.analisis[{ id, titulo, texto, tipos }] donde
   tipos es un mapa { índiceDeFrase: tipo }. */
(function () {
  'use strict';

  var A = {};

  var TIPOS = [
    { key: 'observacion',  nombre: 'Observation',      color: '#2c6fbb' },
    { key: 'contexto',     nombre: 'Contexte',         color: '#7a7a7a' },
    { key: 'premisa',      nombre: 'Prémisse',          color: '#663399' },
    { key: 'setup',        nombre: 'Setup',            color: '#2e7d32' },
    { key: 'desvio',       nombre: 'Détour',           color: '#ef6c00' },
    { key: 'remate',       nombre: 'Chute',           color: '#c62828' },
    { key: 'tag',          nombre: 'Tag',              color: '#00838f' },
    { key: 'actout',       nombre: 'Act-out',          color: '#b8860b' },
    { key: 'pausa',        nombre: 'Pause',            color: '#424242' },
    { key: 'callback',     nombre: 'Callback',         color: '#6a1b9a' },
    { key: 'chuta',        nombre: 'Chute émotionnelle',  color: '#1a237e' }
  ];

  var LEYENDA = {
    observacion: 'Quelque chose que tu as vraiment vu : le point de départ du matériel. À elle seule elle ne fait pas rire : elle fait croire.',
    contexto: 'Information dont le public a besoin pour comprendre la blague. Garde-la au minimum : chaque mot de contexte retarde le paiement.',
    premisa: 'L’opinion sérieuse avec tension : ce que tu défends vraiment. Sans prémisse forte, aucune blague ne tient.',
    setup: 'La construction de l’attente : ce que le public entend en premier et qui lui fait imaginer une fin.',
    desvio: 'Un virage qui change le sujet ou le point de vue sans payer encore : sert à recapter l’attention, n’en abuse pas.',
    remate: 'La surprise qui brise l’attente. Elle doit arriver le plus tard possible, avec les meilleurs mots.',
    tag: 'Deuxième ou troisième chute sur la même attente : rire presque gratuit, ne fait pas répéter le setup.',
    actout: 'Tu joues un personnage de la blague et tu le laisses parler. Ça casse le rythme exprès et donne de l’air visuel.',
    pausa: 'Silence marqué : le rire a besoin de place pour naître. Marque où se taire, pas seulement quoi dire.',
    callback: 'Référence à une blague antérieure déjà posée : chute gratuite qui récompense celui qui a suivi le show.',
    chuta: 'Chute émotionnelle qui ferme un bloc avec vérité ou tendresse : change le registre et donne de la profondeur.'
  };

  function tipoInfo(key) {
    return TIPOS.find(function (t) { return t.key === key; }) || null;
  }

  function sugerirTipo(frase, i, total) {
    var f = String(frase || '').trim();
    var palabras = f ? f.split(/\s+/).length : 0;
    if (i === total - 1 && palabras <= 12) return 'callback';
    if (/[¿?]/.test(f)) return 'desvio';
    if (palabras <= 8 && i > 0) return 'remate';
    if (palabras > 25) return 'contexto';
    if (i === 0) return 'observacion';
    if (/(^\(|\bdijo\b|\bgrita\b|\bresponde\b)/i.test(f)) return 'actout';
    return 'setup';
  }

  /* Elementos del cuaderno importables como texto a analizar. */
  function catalogoCuaderno() {
    var out = [];
    (STORE.data.textos || []).forEach(function (t) {
      out.push({ tipo: 'texto', id: t.id, label: 'Texte · ' + (t.titulo || 'sans titre'), texto: t.contenido, href: '#/texto/' + t.id });
    });
    (STORE.data.bits || []).forEach(function (b) {
      out.push({ tipo: 'bit', id: b.id, label: 'Bit · ' + (b.titulo || 'sans titre'), texto: b.texto, href: '#/bits' });
    });
    (STORE.data.chistes || []).forEach(function (c, i) {
      var txt = (c.setup ? c.setup + '\n' : '') + (c.punchline || '');
      out.push({ tipo: 'chiste', id: c.id, label: 'Blague · ' + String(c.premisa || ('chiste ' + (i + 1))).slice(0, 45), texto: txt, href: '#/chistes' });
    });
    (STORE.data.ideas || []).forEach(function (i2) {
      var txt = [i2.idea, i2.observacion, i2.opinion, i2.angulo].filter(Boolean).join('\n');
      out.push({ tipo: 'idea', id: i2.id, label: 'Idea · ' + (i2.titulo || 'sans titre'), texto: txt, href: '#/ideas' });
    });
    return out;
  }
  function origenHTML(a) {
    if (!a.origenTipo || !a.origenId) return '';
    var c = catalogoCuaderno().filter(function (x) { return x.tipo === a.origenTipo && x.id === a.origenId; })[0];
    if (!c) return '';
    return '<div class="an-origen"><span class="muted">Origine (cahier) :</span> <a class="lej-ej" href="' + c.href + '">' + UTIL.esc(c.label) + '</a></div>';
  }

  /* Divide el texto en phrases numeradas (por líneas y puntuación). */
  function phrases(texto) {
    var out = [];
    String(texto || '').split(/\n+/).forEach(function (linea) {
      var limpio = linea.trim();
      if (!limpio) return;
      var trozos = limpio.split(/(?<=[.!?…])\s+/);
      trozos.forEach(function (t) { if (t.trim()) out.push(t.trim()); });
    });
    return out;
  }

  function metricas(texto, tipos) {
    var fs = phrases(texto);
    var totalPalabras = UTIL.words(texto);
    var numRemates = 0, palabrasRemates = 0, numTags = 0, numPausas = 0;
    var tieneCallback = false, tieneChuta = false, numSetup = 0, palabrasSetup = 0;
    fs.forEach(function (f, i) {
      var t = tipos[i];
      if (t === 'remate') { numRemates++; palabrasRemates += UTIL.words(f); }
      if (t === 'tag') numTags++;
      if (t === 'pausa') numPausas++;
      if (t === 'callback') tieneCallback = true;
      if (t === 'chuta') tieneChuta = true;
      if (t === 'setup') { numSetup++; palabrasSetup += UTIL.words(f); }
    });
    var minutos = totalPalabras / 130;
    var densidad = minutos > 0 ? (numRemates + numTags) / minutos : 0;
    return {
      phrases: fs.length, totalPalabras: totalPalabras, numRemates: numRemates,
      palabrasRemates: palabrasRemates, mediaRemate: numRemates ? Math.round(palabrasRemates / numRemates * 10) / 10 : 0,
      numTags: numTags, numPausas: numPausas, numSetup: numSetup,
      mediaSetup: numSetup ? Math.round(palabrasSetup / numSetup * 10) / 10 : 0,
      ratio: numRemates ? Math.round((numSetup / numRemates) * 10) / 10 : 0,
      minutos: Math.round(minutos * 10) / 10, densidad: Math.round(densidad * 10) / 10,
      tieneCallback: tieneCallback, tieneChuta: tieneChuta
    };
  }

  function pastillasHTML(m) {
    return '<div class="pastillas">' +
      TIPOS.map(function (t) { return '<span class="pastilla" style="background:' + t.color + '">' + t.nombre + '</span>'; }).join('') +
      '</div>';
  }

  function textoAnotadoHTML(a) {
    var fs = phrases(a.texto);
    if (!fs.length) return '<p class="muted">Écris le texte pour commencer à l’étiqueter.</p>';
    return '<div class="an-texto">' + fs.map(function (f, i) {
      var t = tipoInfo(a.tipos[i]);
      var clase = t ? ' an-frase t-' + t.key : ' an-frase';
      return '<span class="' + clase.trim() + '" data-idx="' + i + '" data-idx-texto="' + i + '">' +
        (t ? '<span class="an-chip" style="background:' + t.color + '">' + t.nombre + '</span>' : '') +
        '<span class="an-frag">' + UTIL.esc(f) + '</span></span> ';
    }).join('') + '</div>';
  }

  function metricasHTML(m) {
    return '<div class="stat-grid">' +
      '<div class="stat"><strong>' + m.totalPalabras + '</strong><span>mots · ~' + m.minutos + ' min à 130 mpm</span></div>' +
      '<div class="stat"><strong>' + m.numRemates + '</strong><span>chutes · moyenne ' + m.mediaRemate + ' mots</span></div>' +
      '<div class="stat"><strong>' + m.numSetup + '</strong><span>setups · moyenne ' + m.mediaSetup + ' mots</span></div>' +
      '<div class="stat"><strong>' + m.numTags + '</strong><span>tags</span></div>' +
      '<div class="stat"><strong>' + m.numPausas + '</strong><span>pauses marquées</span></div>' +
      '<div class="stat"><strong>' + m.ratio + ':1</strong><span>ratio setup/chute</span></div>' +
      '<div class="stat"><strong>' + m.densidad + '</strong><span>chutes par minute</span></div>' +
      '<div class="stat"><strong>' + (m.tieneCallback ? 'sí' : 'no') + '</strong><span>callback présent</span></div>' +
      '</div>';
  }

  function diagnosticoHTML(m) {
    var notas = [];
    if (m.numRemates === 0) notas.push('Tu n’as encore marqué aucune chute : marque-en au moins une pour lire les métriques.');
    else {
      if (m.mediaRemate > 10) notas.push('Chutes longues (moyenne ' + m.mediaRemate + ' mots) : applique le régime de la blague (module 15), cherche la version avec 30 % de moins.');
      if (m.ratio > 3) notas.push('Beaucoup de setup par chute (' + m.ratio + ':1) : la salle attend beaucoup entre les paiements ; coupe du contexte ou ajoute des tags.');
      if (m.densidad < 2) notas.push('Densité basse (< 2 chutes/min) : matériel pour sets longs ou style narratif ; pour un set court, augmente le nombre de chutes.');
      if (!m.tieneCallback) notas.push('Pas de callback : passe en revue ta bibliothèque de bits, un écho bon marché peut valoir une chute (module 05).');
      if (!m.tieneChuta && m.numRemates >= 5) notas.push('Sans chute émotionnelle : une clôture qui résonne (module 16) transforme un bon texte en show.');
    }
    if (!notas.length) notas.push('Métriques dans la fourchette : le vrai test reste le mic.');
    return '<ul class="compact">' + notas.map(function (n) { return '<li>' + n + '</li>'; }).join('') + '</ul>';
  }

  A.render = function (view, actions, arg) {
    if (!arg) { renderLista(view, actions); return; }
    var a = STORE.data.analisis.find(function (x) { return x.id === arg; });
    if (!a) {
      view.innerHTML = '<header class="page-head"><h2>Analyse introuvable</h2></header>';
      return;
    }
    renderEditor(view, actions, a);
  };

  function renderLista(view, actions) {
    var lista = STORE.data.analisis;
    view.innerHTML =
      '<header class="page-head"><p class="page-kicker">Outils</p><h2>Analyseur de textes</h2>' +
      '<p class="page-sub">Colle ou écris un texte, découpe-le en phrases et étiquette chacune avec sa fonction (observation, setup, chute, tag, act-out…). Tu verras le texte avec des pastilles de couleur et des métriques : chutes par minute, mots par chute, ratio setup/chute et temps de récitation.</p></header>' +
      '<details class="section how-to"><summary>Comment fonctionne l’analyseur ? (à lire une fois, 2 minutes)</summary><div class="section-body an-como">' +
      '<ol>' +
      '<li><strong>Crée l’analyse</strong> : depuis « Nouvelle analyse » ou en important un texte, un bit, une blague ou une idée de ton cahier (elle reste liée à son origine).</li>' +
      '<li><strong>Marque les phrases</strong> : clique sur une phrase du texte puis sur le type qui lui correspond. Chaque phrase reçoit une pastille de couleur.</li>' +
      '<li><strong>Lis les métriques</strong> : chutes par minute (densité), mots par chute (régime de la blague), ratio setup/chute, pauses, callbacks et durée estimée à 130 mots par minute.</li>' +
      '<li><strong>Applique le diagnostic</strong> : sous les métriques il y a des suggestions concrètes (raccourcir les chutes, couper du contexte, ajouter des tags, glisser un callback). Réanalyse après réécriture et compare.</li>' +
      '</ol>' +
      '<h4>Légende des pastilles</h4>' +
      '<dl class="an-leyenda">' +
      TIPOS.map(function (t) { return '<div><dt><span class="pastilla" style="background:' + t.color + '">' + t.nombre + '</span></dt><dd>' + LEYENDA[t.key] + '</dd></div>'; }).join('') +
      '</dl>' +
      '</div></details>' +
      '<section class="section"><h3>Nouvelle analyse</h3><div class="section-body">' +
      '<form id="an-nueva"><input class="in" id="an-titulo" placeholder="Titre (ex. : Bit de la salle de sport — version 3)">' +
      '<button type="submit" class="btn">Créer l’analyse</button></form></div></section>' +
      '<section class="section"><h3>Analyser un élément de mon cahier</h3><div class="section-body">' +
      (function () {
        var cat = catalogoCuaderno();
        if (!cat.length) return '<p class="muted">Enregistre des textes, bits, blagues ou idées dans le cahier et tu pourras les analyser ici en un clic.</p>';
        return '<div class="an-import"><select id="an-cat" class="in">' +
          cat.map(function (c, i) { return '<option value="' + i + '">' + UTIL.esc(c.label) + '</option>'; }).join('') +
          '</select><button type="button" class="btn btn-ghost" id="an-importar">Analyser cet élément</button></div>' +
          '<p class="muted">Crée une analyse avec le texte de l’élément et il reste lié à son origine.</p>';
      })() +
      '</div></section>' +
      '<section class="section"><h3>Mis análisis (' + lista.length + ')</h3><div class="section-body">' +
      (lista.length ? lista.map(function (a) {
        return '<article class="item-row"><span class="item-main"><a href="#/analisis/' + a.id + '">' + UTIL.esc(a.titulo) + '</a>' +
          '<span class="muted"> · ' + UTIL.words(a.texto) + ' mots · ' + Object.keys(a.tipos).length + ' phrases étiquetées · ' + UTIL.fmtDate(a.modificado) + '</span></span>' +
          '<button type="button" class="btn btn-ghost btn-sm" data-del-an="' + a.id + '">Eliminar</button></article>';
      }).join('') : '<p class="muted">Pas encore d’analyses. Meilleur candidat : le texte d’un bit qui fonctionne déjà (module 05).</p>') +
      '</div></section>';

    var btnImp = view.querySelector('#an-importar');
    if (btnImp) btnImp.addEventListener('click', function () {
      var cat = catalogoCuaderno();
      var c = cat[parseInt(view.querySelector('#an-cat').value, 10)];
      if (!c || !String(c.texto || '').trim()) { UTIL.toast('Cet élément n’a pas encore de texte.', 'err'); return; }
      var a = STORE.addAnalisis({ titulo: 'Analyse : ' + (c.label.split('·')[1] || c.label).trim() });
      STORE.updateAnalisis(a.id, { texto: c.texto, origenTipo: c.tipo, origenId: c.id });
      window.location.hash = '#/analisis/' + a.id;
      window.dispatchEvent(new HashChangeEvent('hashchange'));
    });

    view.querySelector('#an-nueva').addEventListener('submit', function (e) {
      e.preventDefault();
      var titulo = view.querySelector('#an-titulo').value.trim();
      var a = STORE.addAnalisis({ titulo: titulo });
      window.location.hash = '#/analisis/' + a.id;
      window.dispatchEvent(new HashChangeEvent('hashchange'));
    });
    view.querySelectorAll('[data-del-an]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        if (!window.confirm('Supprimer cette analyse ?')) return;
        STORE.deleteAnalisis(btn.getAttribute('data-del-an'));
        A.render(view, actions, '');
      });
    });
  }

  function renderEditor(view, actions, a) {
    var modoEdicion = view.dataset.anEditar === a.id;
    var fs = phrases(a.texto);
    var m = metricas(a.texto, a.tipos);

    var html =
      '<header class="page-head"><p class="page-kicker">Analyseur de textes</p><h2>' + UTIL.esc(a.titulo) + '</h2>' +
      '<p class="page-sub">Clique sur une phrase et assigne-lui un type. Les pastilles de couleur montrent la structure ; le panneau de métriques se recalcule à l’enregistrement.</p>' +
      origenHTML(a) + '</header>' +
      '<section class="section"><h3>Texte</h3><div class="section-body">';
    if (modoEdicion || !a.texto.trim()) {
      html += '<textarea id="an-texto" class="in" rows="10" placeholder="Colle ici ton texte (blague, bit, monologue)…">' + UTIL.esc(a.texto) + '</textarea>' +
        '<div><button type="button" class="btn" id="an-guardar-texto">Enregistrer le texte (' + fs.length + ' phrases détectées)</button>' +
        (a.texto.trim() ? ' <button type="button" class="btn btn-ghost" id="an-cancelar">Annuler</button>' : '') + '</div>';
    } else {
      html += textoAnotadoHTML(a) +
        '<div><button type="button" class="btn btn-ghost" id="an-editar">✏️ Modifier le texte</button></div>';
    }
    html += '</div></section>' +
      '<section class="section"><h3>Importer du cahier</h3><div class="section-body">' +
      (function () {
        var cat = catalogoCuaderno();
        if (!cat.length) return '<p class="muted">Pas encore d’éléments avec du texte dans le cahier.</p>';
        return '<div class="an-import"><select id="an-cat-edit" class="in">' +
          cat.map(function (c, i) { return '<option value="' + i + '">' + UTIL.esc(c.label) + '</option>'; }).join('') +
          '</select><button type="button" class="btn btn-ghost" id="an-importar-edit">Charger ce texte (remplace l’actuel)</button></div>' +
          '<p class="muted">Si le nombre de phrases change, revérifie les étiquettes : les types enregistrés restent par position.</p>';
      })() +
      '</div></section>';

    if (a.texto.trim() && !modoEdicion) {
      html += '<section class="section"><h3>Étiqueter la phrase sélectionnée</h3><div class="section-body">' +
        '<p class="muted" id="an-sel-info">Phrase sélectionnée : aucune</p>' +
        '<div id="an-sel-sug"></div>' +
        '<div class="an-tipos">' + TIPOS.map(function (t) {
          return '<button type="button" class="btn btn-ghost btn-sm an-tipo" data-tipo="' + t.key + '" data-color="' + t.color + '">' + t.nombre + '</button>';
        }).join('') +
        '<button type="button" class="btn btn-ghost btn-sm an-tipo" data-tipo="">Retirer l’étiquette</button></div>' +
        '</div></section>' +
        '<section class="section"><h3>Métriques</h3><div class="section-body">' + metricasHTML(m) + '</div></section>' +
        '<section class="section"><h3>Diagnostic</h3><div class="section-body">' + diagnosticoHTML(m) + '</div></section>' +
        '<section class="section"><h3>Légende</h3><div class="section-body">' + pastillasHTML({}) + '</div></section>';
    }

    view.innerHTML = html;
    if (window.EXPORTER && a.texto.trim()) window.EXPORTER.mount(actions, { type: 'analisis', id: a.id });

    var seleccion = null;
    var selMulti = null;

    function refrescarSelInfo() {
      var info = view.querySelector('#an-sel-info');
      var sug = view.querySelector('#an-sel-sug');
      view.querySelectorAll('.an-tipo').forEach(function (b) { b.classList.remove('an-tipo-sug'); });
      if (sug) sug.innerHTML = '';
      var multi = selMulti && selMulti.length > 1 ? selMulti : null;
      if (info) info.textContent = seleccion == null ? 'Phrase sélectionnée : aucune'
        : multi ? 'Sélectionnées : ' + multi.length + ' phrases (du n° ' + (Math.min.apply(null, multi) + 1) + ' au n.\u00ba ' + (Math.max.apply(null, multi) + 1) + ')'
        : 'Phrase sélectionnée : n° ' + (seleccion + 1) + ' \u2014 \u00ab' + UTIL.esc(frases(a.texto)[seleccion] || '').slice(0, 60) + '\u2026\u00bb';
      if (seleccion == null || !sug) return;
      var fs = phrases(a.texto);
      var key = sugerirTipo(fs[seleccion] || '', seleccion, fs.length);
      var t = tipoInfo(key);
      if (!t) return;
      var btn = view.querySelector('.an-tipo[data-tipo="' + key + '"]');
      if (btn) btn.classList.add('an-tipo-sug');
      sug.innerHTML = window.NANARD.box('Je te propose la pastille <strong>' + t.nombre + '</strong> pour ' + (multi ? 'estas ' + multi.length + ' phrases' : 'esta frase') + '. ' + LEYENDA[key] + ' Ce n’est pas une règle : étiquette avec ce que tu entends en scène.');
    }
    var anTexto = view.querySelector('.an-texto');
    if (anTexto) anTexto.addEventListener('mouseup', function () {
      var s = window.getSelection ? String(window.getSelection()) : '';
      s = s.replace(/\s+/g, ' ').trim().toLowerCase();
      if (!s || s.length < 8) return;
      var fs = phrases(a.texto);
      var idxs = [];
      fs.forEach(function (f, i) {
        var fN = String(f).replace(/\s+/g, ' ').trim().toLowerCase();
        if (s.indexOf(fN) !== -1 || (fN.indexOf(s) !== -1 && s.length >= 8)) idxs.push(i);
      });
      if (!idxs.length) return;
      view.querySelectorAll('.an-frase.sel').forEach(function (x) { x.classList.remove('sel'); });
      idxs.forEach(function (i2) {
        var el2 = view.querySelector('.an-frase[data-idx="' + i2 + '"]');
        if (el2) el2.classList.add('sel');
      });
      seleccion = idxs[0];
      selMulti = idxs;
      refrescarSelInfo();
    });
    view.querySelectorAll('.an-frase').forEach(function (el) {
      el.addEventListener('click', function () {
        view.querySelectorAll('.an-frase.sel').forEach(function (x) { x.classList.remove('sel'); });
        el.classList.add('sel');
        seleccion = parseInt(el.getAttribute('data-idx'), 10);
        selMulti = null;
        refrescarSelInfo();
      });
    });
    function refrescarMetricas() {
      var m2 = metricas(a.texto, a.tipos);
      view.querySelectorAll('section').forEach(function (s) {
        var h = s.querySelector('h3');
        if (!h) return;
        var t3 = h.textContent || '';
        if (t3.indexOf('tricas') !== -1) s.querySelector('.section-body').innerHTML = metricasHTML(m2);
        else if (t3.indexOf('agn\u00f3stico') !== -1 || t3.indexOf('Diagn') !== -1) s.querySelector('.section-body').innerHTML = diagnosticoHTML(m2);
      });
    }

    view.querySelectorAll('.an-tipo').forEach(function (btn) {
      btn.addEventListener('click', function () {
        if (seleccion == null) { UTIL.toast('D’abord clique sur une phrase, ou sélectionne un morceau de texte à la souris.', 'err'); return; }
        var t = btn.getAttribute('data-tipo');
        var targets = (selMulti && selMulti.length) ? selMulti.slice() : [seleccion];
        targets.forEach(function (idx) {
          if (t) a.tipos[idx] = t; else delete a.tipos[idx];
          var el = view.querySelector('.an-frase[data-idx="' + idx + '"]');
          if (!el) return;
          var info = tipoInfo(t);
          var chip = el.querySelector('.an-chip');
          if (!info) { if (chip) chip.remove(); el.className = 'an-frase'; }
          else {
            if (!chip) { chip = document.createElement('span'); el.insertBefore(chip, el.firstChild); }
            chip.className = 'an-chip'; chip.style.background = info.color; chip.textContent = info.nombre;
            el.className = 'an-frase t-' + info.key;
          }
          el.classList.add('sel');
        });
        selMulti = null;
        STORE.updateAnalisis(a.id, { tipos: a.tipos });
        refrescarMetricas();
      });
    });
    var btnImpEd = view.querySelector('#an-importar-edit');
    if (btnImpEd) btnImpEd.addEventListener('click', function () {
      var cat = catalogoCuaderno();
      var c = cat[parseInt(view.querySelector('#an-cat-edit').value, 10)];
      if (!c || !String(c.texto || '').trim()) { UTIL.toast('Cet élément n’a pas encore de texte.', 'err'); return; }
      STORE.updateAnalisis(a.id, { texto: c.texto, origenTipo: c.tipo, origenId: c.id });
      view.dataset.anEditar = '';
      A.render(view, actions, a.id);
      UTIL.toast('Texte chargé du cahier : revérifie les étiquettes si le nombre de phrases a changé.');
    });

    var btnEditar = view.querySelector('#an-editar');
    if (btnEditar) btnEditar.addEventListener('click', function () {
      view.dataset.anEditar = a.id;
      A.render(view, actions, a.id);
    });
    var btnCancelar = view.querySelector('#an-cancelar');
    if (btnCancelar) btnCancelar.addEventListener('click', function () {
      view.dataset.anEditar = '';
      A.render(view, actions, a.id);
    });
    var btnGuardar = view.querySelector('#an-guardar-texto');
    if (btnGuardar) btnGuardar.addEventListener('click', function () {
      STORE.updateAnalisis(a.id, { texto: view.querySelector('#an-texto').value });
      view.dataset.anEditar = '';
      A.render(view, actions, a.id);
    });
  }

  /* Para el exportador PDF */
  A.buildPrint = function (a) {
    var fs = phrases(a.texto);
    var m = metricas(a.texto, a.tipos);
    var filas = fs.map(function (f, i) {
      var t = tipoInfo(a.tipos[i]);
      return '<tr><td>' + (t ? '<strong>' + t.nombre + '</strong>' : '—') + '</td><td>' + UTIL.esc(f) + '</td></tr>';
    }).join('');
    return '<h2>Structure du texte</h2><div class="table-scroll"><table><thead><tr><th style="width:22%">Type</th><th>Phrase</th></tr></thead><tbody>' + filas + '</tbody></table></div>' +
      '<h2>Métriques</h2>' + metricasHTML(m) + '<h2>Diagnostic</h2>' + diagnosticoHTML(m);
  };

  A.TIPOS = TIPOS;
  A.LEYENDA = LEYENDA;
  A.sugerirTipo = sugerirTipo;
  A.metricas = metricas;
  window.ANALYSIS = A;
})();
