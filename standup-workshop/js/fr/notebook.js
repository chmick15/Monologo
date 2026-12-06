/* Cuaderno personal: banco de ideas, blagues, bits, persona escénica y textos con versiones. */
(function () {
  'use strict';

  var N = {};
  var ESTADOS = ['Idée', 'En développement', 'Première version', 'En réécriture', 'Répété', 'Testé en public', 'Validé', 'Archivé'];
  N.ESTADOS = ESTADOS;

  function selectEstados(sel) {
    return '<select>' + ESTADOS.map(function (e) {
      return '<option' + (e === sel ? ' selected' : '') + '>' + e + '</option>';
    }).join('') + '</select>';
  }

  function normTxt(t) {
    return String(t || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  }

  /* Orden y archivados de las listas del cuaderno (Turno 84) */
  var ORDENES = [['recientes', 'Récents'], ['titulo', 'Titre A-Z'], ['estado', 'État']];
  function ordenSelectHTML(id, modo) {
    return '<label class="nb-orden">Trier <select id="' + id + '">' + ORDENES.map(function (o) {
      return '<option value="' + o[0] + '"' + (o[0] === modo ? ' selected' : '') + '>' + o[1] + '</option>';
    }).join('') + '</select></label>';
  }
  function ordenarLista(arr, modo, titDe) {
    var copia = arr.slice();
    if (modo === 'titulo') {
      copia.sort(function (a, b) { return String(titDe(a) || '').localeCompare(String(titDe(b) || ''), 'es', { sensitivity: 'base' }); });
    } else if (modo === 'estado') {
      copia.sort(function (a, b) {
        var ia = ESTADOS.indexOf(a.estado); if (ia === -1) ia = ESTADOS.length;
        var ib = ESTADOS.indexOf(b.estado); if (ib === -1) ib = ESTADOS.length;
        return ia - ib;
      });
    }
    return copia;
  }
  function tapaArchivados(arr, ver, filtroEstado) {
    return arr.filter(function (x) { return ver || filtroEstado === 'Archivé' || x.estado !== 'Archivé'; });
  }
  function txtBtnArchivados(ver, n) {
    return ver ? 'Masquer les archivés' : 'Voir les archivés (' + n + ')';
  }

  function listaEstados(estado) {
    var cls = { 'Archivé': 'st-archivado', 'Validé': 'st-validado', 'Testé en public': 'st-probado' }[estado] || '';
    return '<span class="chip ' + cls + '">' + UTIL.esc(estado) + '</span>';
  }

  /* ================= Etiquetas reutilizables ================= */
  var BLOQUES_ACT = [];

  function etqDe(x) {
    if (!x) return [];
    if (Array.isArray(x.etiquetas)) return x.etiquetas.map(function (s) { return String(s).trim(); }).filter(Boolean);
    if (typeof x.etiquetas === 'string') return x.etiquetas.split(',').map(function (s) { return s.trim(); }).filter(Boolean);
    return [];
  }

  function unionEtiquetas() {
    var vistos = {}, out = [];
    ['ideas', 'chistes', 'bits', 'textos'].forEach(function (k) {
      (STORE.data[k] || []).forEach(function (x) {
        etqDe(x).forEach(function (e) {
          var clave = e.toLowerCase();
          if (!vistos[clave]) { vistos[clave] = true; out.push(e); }
        });
      });
    });
    return out.sort(function (a, b) { return a.localeCompare(b, 'es'); });
  }

  function pasaFiltro(arr, filtro) {
    if (!filtro) return arr.slice();
    var f = filtro.toLowerCase();
    return arr.filter(function (x) {
      return etqDe(x).some(function (e) { return e.toLowerCase() === f; });
    });
  }

  function chipsEtiquetas(filtro) {
    var todas = unionEtiquetas();
    if (!todas.length) return '<span class="muted">Pas encore d’étiquettes : elles se créent en enregistrant des blagues, bits, idées ou textes avec le champ Étiquettes.</span>';
    var html = '<span class="etq-clear">Filtrer par étiquette :</span> ';
    html += todas.map(function (e) {
      var on = filtro && filtro.toLowerCase() === e.toLowerCase();
      return '<button type="button" class="etq-chip' + (on ? ' on' : '') + '" data-etq="' + UTIL.esc(e) + '">' + UTIL.esc(e) + '</button>';
    }).join('');
    if (filtro) html += ' <button type="button" class="etq-chip etq-clear-btn" data-etq="">✕ Retirer le filtre</button>';
    return html;
  }

  function bindFiltroEtq(container, setFiltro, refreshFn) {
    container.querySelectorAll('.etq-chip').forEach(function (b) {
      b.addEventListener('click', function () { setFiltro(b.getAttribute('data-etq') || ''); refreshFn(); });
    });
  }

  function etqChipsDe(x, conBorrar) {
    var es = etqDe(x);
    if (!es.length) return '';
    return '<div class="card-etq">' + es.map(function (e) {
      var del = conBorrar ? ' <button type="button" class="etq-x" data-etq-del-item="' + UTIL.esc(e) + '" title="Retirer cette étiquette">×</button>' : '';
      return '<span class="chip-etq">' + UTIL.esc(e) + del + '</span>';
    }).join('') + '</div>';
  }

  function actualizarEtiquetas(tipo, id, nuevas) {
    if (tipo === 'idea') STORE.updateIdea(id, { etiquetas: nuevas });
    else if (tipo === 'chiste') STORE.updateChiste(id, { etiquetas: nuevas });
    else if (tipo === 'bit') STORE.updateBit(id, { etiquetas: nuevas });
    else STORE.saveTexto(id, { etiquetas: nuevas });
  }

  function bindEtqItem(list, refresh) {
    list.querySelectorAll('[data-etq-del-item]').forEach(function (b) {
      b.addEventListener('click', function () {
        var card = b.closest('.nb-card');
        if (!card) return;
        var tipo = card.getAttribute('data-tipo');
        var id = card.getAttribute('data-id');
        var col = { idea: 'ideas', blague: 'chistes', bit: 'bits', texto: 'textos' }[tipo];
        var it = (STORE.data[col] || []).filter(function (x) { return x.id === id; })[0];
        if (!it) return;
        var e = b.getAttribute('data-etq-del-item');
        var nuevas = etqDe(it).filter(function (t) { return t.toLowerCase() !== e.toLowerCase(); });
        if (nuevas.length === etqDe(it).length) return;
        actualizarEtiquetas(tipo, id, nuevas);
        refresh();
        UTIL.toast('Étiquette retirée : ' + e + '. La liste de la banque se met à jour.');
      });
    });
  }

  function sugerenciasEtq(inputId) {
    var todas = unionEtiquetas();
    if (!todas.length) return '<div class="etq-sug-wrap" data-sug-for="' + inputId + '"></div>';
    return '<div class="etq-sug-wrap" data-sug-for="' + inputId + '"><div class="etq-sugerencias"><span class="muted">Tes étiquettes (clic pour marquer ou démarquer) :</span> ' + todas.slice(0, 14).map(function (e) {
      return '<button type="button" class="etq-chip etq-add" data-etq-add="' + UTIL.esc(e) + '" data-target="' + inputId + '">+ ' + UTIL.esc(e) + '</button>';
    }).join('') + '</div></div>';
  }

  /* Actualiza en caliente datalists y chips de sugerencias (etiquetas en tiempo real). */
  function refrescarDatalists(scope) {
    (scope || document).querySelectorAll('datalist[id="etq-datalist"]').forEach(function (dl) {
      dl.innerHTML = unionEtiquetas().map(function (e) { return '<option value="' + UTIL.esc(e) + '">'; }).join('');
    });
  }
  function refrescarSugerencias(scope) {
    var v = scope || document;
    v.querySelectorAll('.etq-sug-wrap').forEach(function (w) {
      var id = w.getAttribute('data-sug-for');
      if (id) w.innerHTML = sugerenciasEtq(id);
    });
    bindSugerenciasEtq(v);
    refrescarDatalists(v);
  }

  function etqSyncChips(view) {
    view.querySelectorAll('[data-etq-add]').forEach(function (b) {
      var inp = view.querySelector('#' + b.getAttribute('data-target'));
      if (!inp) return;
      var e = (b.getAttribute('data-etq-add') || '').toLowerCase();
      var hay = inp.value.split(',').map(function (t) { return t.trim().toLowerCase(); }).indexOf(e) >= 0;
      b.classList.toggle('on', hay);
      b.textContent = (hay ? '\u2713 ' : '+ ') + b.getAttribute('data-etq-add');
    });
  }

  function bindSugerenciasEtq(scope) {
    var view = scope || document;
    var vistos = {};
    view.querySelectorAll('[data-etq-add]').forEach(function (b) {
      var t = b.getAttribute('data-target');
      if (t && !vistos[t]) vistos[t] = true;
      b.addEventListener('click', function () {
        var inp = view.querySelector('#' + b.getAttribute('data-target'));
        if (!inp) return;
        var e = b.getAttribute('data-etq-add');
        var actuales = inp.value.split(',').map(function (t) { return t.trim(); }).filter(Boolean);
        var idx = -1;
        for (var i = 0; i < actuales.length; i++) {
          if (actuales[i].toLowerCase() === e.toLowerCase()) { idx = i; break; }
        }
        if (idx >= 0) actuales.splice(idx, 1); else actuales.push(e);
        inp.value = actuales.join(', ');
        etqSyncChips(view);
      });
    });
    Object.keys(vistos).forEach(function (t) {
      var inp = view.querySelector('#' + t);
      if (inp && !inp.getAttribute('data-etq-sync')) {
        inp.setAttribute('data-etq-sync', '1');
        inp.addEventListener('input', function () { etqSyncChips(view); });
      }
    });
    etqSyncChips(view);
  }
  function gestionEtqHTML() {
    var todas = unionEtiquetas();
    if (!todas.length) return '<p class="muted">Pas encore d’étiquettes dans le cahier.</p>';
    return '<div class="etq-gestion">' + todas.map(function (e) {
      return '<span class="chip-etq">' + UTIL.esc(e) +
        ' <button type="button" class="etq-x" data-etq-ren="' + UTIL.esc(e) + '" title="Renommer dans tout le cahier">✎</button>' +
        ' <button type="button" class="etq-x etq-x-del" data-etq-delg="' + UTIL.esc(e) + '" title="Supprimer dans tout le cahier">×</button></span>';
    }).join('') + '</div><p class="muted">Renommer ou supprimer affecte toutes les idées, blagues, bits et textes qui l’utilisent.</p>';
  }

  function mapEtiquetas(fn) {
    ['ideas', 'chistes', 'bits', 'textos'].forEach(function (col) {
      (STORE.data[col] || []).forEach(function (x) {
        var es = etqDe(x);
        if (!es.length) return;
        var nuevas = fn(es);
        if (nuevas.join('§') !== es.join('§')) actualizarEtiquetas(col === 'ideas' ? 'idea' : col === 'chistes' ? 'chiste' : col === 'bits' ? 'bit' : 'texto', x.id, nuevas);
      });
    });
  }
  function renombrarEtiqueta(vieja, nueva) {
    mapEtiquetas(function (es) {
      return es.map(function (t) { return t.toLowerCase() === vieja.toLowerCase() ? nueva : t; });
    });
  }
  function eliminarEtiqueta(e) {
    mapEtiquetas(function (es) {
      return es.filter(function (t) { return t.toLowerCase() !== e.toLowerCase(); });
    });
  }
  function bindGestionEtq(view, refresh) {
    view.querySelectorAll('[data-etq-ren]').forEach(function (b) {
      b.addEventListener('click', function () {
        var vieja = b.getAttribute('data-etq-ren');
        var nueva = window.prompt('Nouveau nom pour l’étiquette "' + vieja + '" (modifié dans tout le cahier) :', vieja);
        if (!nueva || !nueva.trim() || nueva.trim() === vieja) return;
        renombrarEtiqueta(vieja, nueva.trim());
        refresh();
        UTIL.toast('Étiquette renommée dans tout le cahier.');
      });
    });
    view.querySelectorAll('[data-etq-delg]').forEach(function (b) {
      b.addEventListener('click', function () {
        var e = b.getAttribute('data-etq-delg');
        if (!window.confirm('Supprimer l’étiquette "' + e + '" de tous les éléments du cahier ?')) return;
        eliminarEtiqueta(e);
        refresh();
        UTIL.toast('Étiquette supprimée de tout le cahier.');
      });
    });
  }

  function selectEstadosId(idHtml, sel) {
    return '<select id="' + idHtml + '">' + ESTADOS.map(function (e) {
      return '<option' + (e === sel ? ' selected' : '') + '>' + e + '</option>';
    }).join('') + '</select>';
  }

  /* ---------- Modal ligero (pop-ups de tecnica y ejemplos) ---------- */
  function abrirModal(html) {
    cerrarModal();
    var ov = document.createElement('div');
    ov.className = 'modal-overlay';
    ov.innerHTML = '<div class="modal-box" role="dialog" aria-modal="true"><button type="button" class="modal-x" aria-label="Fermer">✕</button><div class="modal-cuerpo">' + html + '</div></div>';
    document.body.appendChild(ov);
    ov.querySelector('.modal-x').addEventListener('click', cerrarModal);
    ov.addEventListener('click', function (ev) { if (ev.target === ov) cerrarModal(); });
    document.addEventListener('keydown', modalEsc);
  }
  function modalEsc(ev) { if (ev.key === 'Escape') cerrarModal(); }
  function cerrarModal() {
    var ov = document.querySelector('.modal-overlay');
    if (ov) ov.remove();
    document.removeEventListener('keydown', modalEsc);
  }

  /* ---------- Helpers: ejemplos que YO escribi en ejercicios ---------- */
  function respuestasCon(termino) {
    var out = [];
    var term = String(termino || '').toLowerCase();
    if (!term) return out;
    try {
      (window.RENDER && window.RENDER.allExercises ? window.RENDER.allExercises() : []).forEach(function (slot) {
        var ex = STORE.getEx(slot.ex.id);
        (ex.respuestas || []).forEach(function (r) {
          var blob = Object.keys(r.campos || {}).map(function (k) { return r.campos[k]; }).concat([r.notas || '']).join(' ').toLowerCase();
          if (blob.indexOf(term) >= 0) out.push({ ex: slot.ex, r: r, padre: slot.padre, ctx: slot.ctx });
        });
      });
    } catch (e) { /* sin helpers si falla */ }
    return out;
  }
  function helperCardsHTML(hits) {
    if (!hits.length) return '';
    return '<div class="helpers-user"><p class="muted"><strong>Tes exemples écrits</strong> (de tes exercices, dans <a href="#/respuestas">Mes réponses</a>) :</p>' +
      hits.map(function (h) {
        var frag = Object.keys(h.r.campos || {}).map(function (k) { return (h.r.campos[k] || '').trim(); }).filter(Boolean)[0] || h.r.notas || '';
        var donde = h.ctx === 'sesion' ? 'Séance' : (h.ctx === 'creatividad' ? 'Créativité' : (h.padre ? h.padre.titulo : 'Module'));
        return '<div class="helper-card"><strong>' + UTIL.esc(h.ex.titulo || h.ex.id) + '</strong> <span class="muted">(' + UTIL.esc(donde) + ')</span>' +
          '<p>' + UTIL.esc(String(frag).slice(0, 220)) + (frag.length > 220 ? '\u2026' : '') + '</p></div>';
      }).join('') + '</div>';
  }
  function helpersUserHTML(termino) {
    return helperCardsHTML(respuestasCon(termino).slice(0, 3));
  }
  function helpersUserMulti(terminos) {
    var vistos = {};
    var hits = [];
    (terminos || []).forEach(function (t) {
      respuestasCon(t).forEach(function (h) {
        var k = h.ex.id + '|' + (h.r.fecha || '') + '|' + Object.keys(h.r.campos || {}).join(',');
        if (!vistos[k]) { vistos[k] = true; hits.push(h); }
      });
    });
    return helperCardsHTML(hits.slice(0, 3));
  }

  /* ---------- Ejemplos de Nanard para el campo Angulo ---------- */
  var ANGULO_EJEMPLOS = [
    { t: 'Exagération contrôlée', e: 'Porter le fait à l’extrême avec logique interne : « ma mère ne jette rien : le voisin du dessous nous poursuit en justice pour des parpaings d’ombre ».' },
    { t: 'Règle de 3', e: 'Deux exemples normaux et un troisième cassé : « chez nous, on garde : des photos, des lettres et des câbles qui ne se branchent à rien ».' },
    { t: 'Inverser le point de vue', e: 'Le raconter depuis l’autre côté : « ce n’est pas que ma mère garde des choses : c’est moi qui me débarrasse de son enfance sans permission ».' },
    { t: 'Changement de registre', e: 'Raconter quelque chose de minuscule sur un ton solennel : « la ligue des tickets de loto, journée 12 : ma mère toujours en tête ».' },
    { t: 'Comparaison absurde', e: 'Croiser avec un autre monde : « garder des tickets, c’est mon héritage familial : le bocal à biscuits, c’est notre banque suisse ».' },
    { t: 'Attitude dominante', e: 'Le raconter avec une seule émotion (colère, tendresse, arrogance) : l’attitude est l’angle (Kaplan). Choisis-en une et ne la lâche pas.' },
    { t: 'Chronologie à l’envers', e: 'Commencer par la fin : « on enterre ma mère avec un ticket gagnant. Je t’explique comment on est arrivés là ».' },
    { t: 'Personnage scénique', e: 'Le raconter comme le raconterait ton personnage : avec son attitude, son vocabulaire et sa contradiction centrale. Ce filtre est déjà un angle.' }
  ];
  /* ---------- Infobulle de Nanard: guide la question sans llenar el campo ---------- */
  function nanardTip(info, ej) {
    var b = window.NANARD ? NANARD.beretSVG(16) : '';
    var cuerpo = '<p class="tip-info">' + info + '</p>' + (ej ? '<p class="tip-ej"><strong>Ex. :</strong> ' + ej + '</p>' : '');
    return '<span class="nanard-ico" tabindex="0">' + b +
      '<span class="nanard-tip-txt" role="tooltip">' + cuerpo + '</span></span>';
  }
  function anguloEjemplosHTML(inputId) {
    return '<div class="angulo-ej"><p class="muted">Exemples de Nanard pour l’angle (clic pour le copier dans le champ) :</p><div class="tec-grid">' +
      ANGULO_EJEMPLOS.map(function (a, i) {
        return '<button type="button" class="tec-card ang-card" data-ang="' + i + '" data-ang-in="' + inputId + '"><strong>' + UTIL.esc(a.t) + '</strong><span class="muted">' + UTIL.esc(a.e) + '</span></button>';
      }).join('') + '</div>' + helpersUserHTML('\u00e1ngulo') + '</div>';
  }
  function bindAnguloEjemplos(scope) {
    (scope || document).querySelectorAll('[data-ang]').forEach(function (b) {
      b.addEventListener('click', function () {
        var a = ANGULO_EJEMPLOS[parseInt(b.getAttribute('data-ang'), 10)];
        var inp = (scope || document).querySelector('#' + b.getAttribute('data-ang-in'));
        if (!a || !inp) return;
        inp.value = (inp.value ? inp.value + ' ' : '') + a.t + ': ' + a.e;
        inp.dispatchEvent(new Event('input'));
        UTIL.toast('Exemple copié dans l’angle. Maintenant change-lui le sujet par le tien.');
      });
    });
  }

  /* ---------- Persona escénica: c\u00f3mo interpretar el material ---------- */
  function personaJuegoHTML(pid) {
    var p = (STORE.getPersonas() || []).filter(function (x) { return x.id === pid; })[0];
    if (!p) return '';
    var cp = (p.campos || {});
    var filas = [
      ['Attitude dominante', cp.actitud, 'Raconte TOUTE la blague avec cette attitude : c’est le moteur de la blague (Dean).'],
      ['Contradiction centrale', cp.contradiccionCentral, 'De dehors j’ai l’air... / au fond je suis... : cette fissure, c’est là que vit ton humour.'],
      ['Défaut comme superpouvoir', cp.defectoSuperpoder, 'Pousse ce défaut à l’extrême dans la blague : le public rit de la vérité amplifiée.'],
      ['Comment je veux qu’ils me voient', cp.comoMeVen, 'Le setup le dit ton image extérieure ; la chute révèle ta réalité intérieure.']
    ].filter(function (f) { return f[1] && String(f[1]).trim(); });
    if (!filas.length) {
      return window.NANARD.box('Ce personnage n’a pas encore de traits : avant d’écrire, remplis au moins attitude et contradiction centrale dans <a href="#/personaje">Mes personnages</a>. Sans personnage, la blague est une phrase ; avec personnage, c’est un numéro.');
    }
    return '<div class="persona-juego"><h4>Comment l’interprète ' + UTIL.esc(p.nombre) + '</h4>' +
      filas.map(function (f) { return '<p><strong>' + UTIL.esc(f[0]) + ':</strong> ' + UTIL.esc(f[1]) + '<br><span class="muted">' + UTIL.esc(f[2]) + '</span></p>'; }).join('') +
      window.NANARD.box('Écris prémisse, setup et chute avec ces traits devant toi : la prémisse, c’est ce que ' + UTIL.esc(p.nombre) + ' donne son opinion avec son attitude ; le setup, comment il se comporte ; la chute, comment sa contradiction casse l’attente. Act-out (Dean) : quand ' + UTIL.esc(p.nombre) + ' apparaît, fais-lui un instant de voix et de corps.') +
      '</div>';
  }

  function tecnicaDatalist() {
    return '<datalist id="tecnicas-dl">' + (window.MECHANISMS || []).map(function (m) {
      return '<option value="' + UTIL.esc(m.nombre) + '">';
    }).join('') + '</datalist>';
  }

  /* ---------- Selector de tecnica en tarjetas (mecanismos del humor) ---------- */
  function tecnicaPickerHTML(inputId, helpId) {
    if (!(window.MECHANISMS || []).length) return '';
    return '<div class="tec-picker-wrap"><button type="button" class="btn btn-sm btn-ghost" data-tec-open="' + inputId + '|' + helpId + '">🎯 Choisir une technique avec explication et exemple (' + window.MECHANISMS.length + ' mécanismes)</button><div id="' + helpId + '"></div></div>';
  }
  function tecnicaGridHTML(inputId, helpId) {
    var val = (document.getElementById(inputId) || {}).value || '';
    return '<h3 class="tec-modal-t">Choisis la technique de la blague</h3>' +
      '<p class="muted">Clic sur une carte : explication complète, idée de chute et conseil de Nanard. Un autre clic sur « Choisir cette technique » l’applique (ou la retire si elle est déjà posée).</p>' +
      '<div class="tec-grid">' + window.MECHANISMS.map(function (m, i) {
        var on = val.trim().toLowerCase() === m.nombre.toLowerCase();
        return '<button type="button" class="tec-card' + (on ? ' on' : '') + '" data-tec="' + i + '" data-tec-in="' + inputId + '" data-tec-help="' + helpId + '"><strong>' + UTIL.esc(m.nombre) + '</strong><span class="muted">' + UTIL.esc(m.resumen) + '</span></button>';
      }).join('') + '</div>';
  }
  function tecnicaAyudaHTML(m, inputId, helpId) {
    return '<div class="tec-ayuda"><h4>' + UTIL.esc(m.nombre) + '</h4>' +
      '<p>' + UTIL.esc(m.explicacion) + '</p>' +
      '<p class="tec-ej"><strong>Idée de chute avec cette technique :</strong> ' + UTIL.esc(m.ejemplo) + '</p>' +
      '<p><strong>Piste d’écriture :</strong> ' + UTIL.esc(m.variaciones) + '</p>' +
      helpersUserHTML(m.nombre) +
      window.NANARD.box('Avec «' + m.nombre + '» la chute sort de ceci : ' + m.resumen + ' Utilise l’exemple comme moule et change-lui le sujet ; l’erreur typique est : ' + m.error) +
      '</div>';
  }

  function bindTecnicaPicker(scope) {
    var view = scope || document;
    view.querySelectorAll('[data-tec-open]').forEach(function (b) {
      b.addEventListener('click', function () {
        var parts = b.getAttribute('data-tec-open').split('|');
        abrirModal(tecnicaGridHTML(parts[0], parts[1]));
        bindTecModal(document.querySelector('.modal-cuerpo'));
      });
    });
  }
  function bindTecModal(scope) {
    if (!scope) return;
    scope.querySelectorAll('[data-tec]').forEach(function (b) {
      b.addEventListener('click', function () {
        var m = (window.MECHANISMS || [])[parseInt(b.getAttribute('data-tec'), 10)];
        var inp = document.getElementById(b.getAttribute('data-tec-in'));
        var help = document.getElementById(b.getAttribute('data-tec-help'));
        if (!m || !inp) return;
        var ya = inp.value.trim().toLowerCase() === m.nombre.toLowerCase();
        inp.value = ya ? '' : m.nombre;
        inp.dispatchEvent(new Event('input'));
        if (help) help.innerHTML = tecnicaAyudaHTML(m, b.getAttribute('data-tec-in'), b.getAttribute('data-tec-help'));
        if (ya) { cerrarModal(); UTIL.toast('Technique retirée du champ.'); return; }
        abrirModal('<h3 class="tec-modal-t">' + UTIL.esc(m.nombre) + '</h3>' + tecnicaAyudaHTML(m, b.getAttribute('data-tec-in'), b.getAttribute('data-tec-help')) +
          '<div class="nb-actions"><button type="button" class="btn" data-tec-elegir>✓ Choisir cette technique</button>' +
          '<button type="button" class="btn btn-ghost" data-tec-volver>Revenir à la liste</button></div>');
        var cuerpo = document.querySelector('.modal-cuerpo');
        cuerpo.querySelector('[data-tec-elegir]').addEventListener('click', function () { cerrarModal(); UTIL.toast('Technique choisie : ' + m.nombre + '.'); });
        cuerpo.querySelector('[data-tec-volver]').addEventListener('click', function () {
          var parts2 = b.getAttribute('data-tec-in') + '|' + b.getAttribute('data-tec-help');
          abrirModal(tecnicaGridHTML(parts2.split('|')[0], parts2.split('|')[1]));
          bindTecModal(document.querySelector('.modal-cuerpo'));
        });
      });
    });
  }
  function personaInfoHTML(pid) {
    var p = (STORE.getPersonas() || []).filter(function (x) { return x.id === pid; })[0];
    if (!p) return '';
    var llenos = PERSONA_CAMPOS.filter(function (c) { var v = (p.campos || {})[c.key]; return v && String(v).trim(); });
    var rasgos = llenos.map(function (c) {
      var v = (p.campos || {})[c.key];
      return '<li><strong>' + UTIL.esc(c.label) + ':</strong> ' + UTIL.esc(v) + '</li>';
    }).join('');
    var consejo;
    if (!llenos.length) {
      consejo = window.NANARD.box('Ce personnage n’a pas encore de traits : avant de l’utiliser, remplis au moins sa contradiction centrale et son attitude dominante dans « Mes personnages ». Un personnage sans contradiction ne donne pas de blagues.');
    } else if (llenos.length < 4) {
      var vacios = PERSONA_CAMPOS.filter(function (c) { var v = (p.campos || {})[c.key]; return !v || !String(v).trim(); }).slice(0, 2).map(function (c) { return c.label; });
      consejo = window.NANARD.box('Fiche à moitié remplie (' + llenos.length + ' traits) : le vide, c’est là où est le matériel. Complète dans « Mes personnages » : ' + vacios.join(' \u00b7 ') + '.');
    } else {
      consejo = window.NANARD.box('Raconte ce matériel avec la voix de ' + UTIL.esc(p.nombre) + ' : son attitude dominante est le moteur et sa contradiction centrale est la mine d’humour. Si la chute ne sonne pas comme lui ou comme elle, ce n’est pas encore la sienne. Act-out (Dean) : quand ce personnage apparaît dans la blague, interprète un instant \u2014change de voix et de corps\u2014, paie la chute et reviens à toi.');
    }
    return '<div class="persona-info"><h4>' + UTIL.esc(p.nombre) + '</h4>' +
      (rasgos ? '<ul class="persona-rasgos">' + rasgos + '</ul>' : '') +
      consejo +
      '</div>';
  }
  function ideaInfoHTML(it) {
    return '<div class="persona-info"><h4>' + UTIL.esc(it.titulo) + '</h4><dl class="nb-dl">' +
      (it.tema ? '<div><dt>Sujet</dt><dd>' + UTIL.esc(it.tema) + '</dd></div>' : '') +
      (it.idea ? '<div><dt>Idée</dt><dd>' + UTIL.esc(it.idea) + '</dd></div>' : '') +
      (it.observacion ? '<div><dt>Observation</dt><dd>' + UTIL.esc(it.observacion) + '</dd></div>' : '') +
      (it.opinion ? '<div><dt>Opinion</dt><dd>' + UTIL.esc(it.opinion) + '</dd></div>' : '') +
      (it.angulo ? '<div><dt>Angle</dt><dd>' + UTIL.esc(it.angulo) + '</dd></div>' : '') +
      '</dl>' +
      window.NANARD.box('De cette idée à la blague, question par question : 1) qu’en penses-tu vraiment ? → prémisse. 2) comment racontes-tu la scène pour créer l’attente ? → setup. 3) quelle surprise casse cette attente ? → chute. 4) quelle seconde surprise tient ? → tag.') +
      '</div>';
  }

  function etqInput(id, val) {
    return '<input id="' + id + '" type="text" list="etq-datalist" placeholder="famille, travail, bureau… (séparées par virgules)" value="' + UTIL.esc(val || '') + '">';
  }

  function etqDatalist() {
    return '<datalist id="etq-datalist">' + unionEtiquetas().map(function (e) {
      return '<option value="' + UTIL.esc(e) + '">';
    }).join('') + '</datalist>';
  }

  function personaNombre(id) {
    if (!id) return '';
    var p = (STORE.getPersonas() || []).filter(function (x) { return x.id === id; })[0];
    return p ? p.nombre : '';
  }

  function selectPersonas(idHtml, sel) {
    var ps = STORE.getPersonas() || [];
    if (!ps.length) return '<select id="' + idHtml + '"><option value="">(sans personnage)</option></select>';
    return '<select id="' + idHtml + '"><option value="">(sans personnage)</option>' + ps.map(function (p) {
      return '<option value="' + UTIL.esc(p.id) + '"' + (p.id === sel ? ' selected' : '') + '>' + UTIL.esc(p.nombre) + '</option>';
    }).join('') + '</select>';
  }

  function chipUsos(tipo, id) {
    var u = STORE.usoDe(tipo, id);
    function parte(n, sing, plur, hash) {
      var txt = n + ' ' + (n > 1 ? plur : sing);
      return hash ? '<a href="' + hash + '" title="Voir dans sa liste">' + txt + '</a>' : txt;
    }
    var partes = [];
    if (u.enChistes) partes.push(parte(u.enChistes, 'chiste', 'chistes', '#/chistes/hijos-idea-' + id));
    if (u.enBits) partes.push(parte(u.enBits, 'bit', 'bits', '#/bits/hijos-ch-' + id));
    if (u.enTextos) partes.push(parte(u.enTextos, 'texto', 'textos', tipo === 'idea' ? '#/textos/hijos-idea-' + id : (tipo === 'chiste' ? '#/textos/hijos-ch-' + id : (tipo === 'bit' ? '#/textos/hijos-bit-' + id : ''))));
    if (!partes.length) return '<span class="chip chip-uso chip-uso-libre">Pas encore utilisé</span>';
    return '<span class="chip chip-uso">↪ utilisé dans : ' + partes.join(' \u00b7 ') + '</span>';
  }

  function chipHijos(id, tipoStore) {
    if (!id) return '';
    var it = (STORE.data[tipoStore] || []).filter(function (x) { return x.id === id; })[0];
    var nom = it ? (it.titulo || it.premisa || it.idea || 'sans titre') : id;
    return '<button type="button" class="chip chip-uso" data-quit-hijos title="Retirer ce filtre">↪ enfants de : ' + UTIL.esc(recorte(String(nom), 30)) + ' \u2715</button>';
  }

  function chipOrigen(tipo, id, etiqueta) {
    if (!id) return '';
    var titulo = '';
    if (tipo === 'idea') { var i2 = STORE.data.ideas.filter(function (x) { return x.id === id; })[0]; titulo = i2 ? i2.titulo : ''; }
    else if (tipo === 'chiste') { var c = STORE.data.chistes.filter(function (x) { return x.id === id; })[0]; titulo = c ? c.premisa : ''; }
    else if (tipo === 'bit') { var b = STORE.data.bits.filter(function (x) { return x.id === id; })[0]; titulo = b ? b.titulo : ''; }
    if (!titulo) return '';
    return '<span class="chip chip-uso chip-origen">⟪ ' + UTIL.esc(etiqueta || tipo) + ': ' + UTIL.esc(String(titulo).slice(0, 40)) + '</span>';
  }

  function chipPersona(pid) {
    var n = personaNombre(pid);
    if (!n) return '';
    return '<span class="chip chip-uso chip-persona">🎭 ' + UTIL.esc(n) + '</span>';
  }

  function selectOrigenIdeas(idHtml, sel) {
    var ideas = STORE.data.ideas || [];
    if (!ideas.length) return '<select id="' + idHtml + '"><option value="">(pas encore d’idées dans la banque)</option></select>';
    return '<select id="' + idHtml + '"><option value="">(aucune : blague nouvelle)</option>' + ideas.map(function (i2) {
      return '<option value="' + UTIL.esc(i2.id) + '"' + (i2.id === sel ? ' selected' : '') + '>' + UTIL.esc(i2.titulo) + '</option>';
    }).join('') + '</select>';
  }

  function selectOrigenChistes(idHtml, sel) {
    var cs = STORE.data.chistes || [];
    if (!cs.length) return '<select id="' + idHtml + '"><option value="">(pas encore de blagues)</option></select>';
    return '<select id="' + idHtml + '"><option value="">(aucun : bit nouveau)</option>' + cs.map(function (c) {
      return '<option value="' + UTIL.esc(c.id) + '"' + (c.id === sel ? ' selected' : '') + '>' + UTIL.esc((c.premisa || 'Blague').slice(0, 50)) + '</option>';
    }).join('') + '</select>';
  }

  function materialItems() {
    var items = [];
    (STORE.data.ideas || []).forEach(function (i2) {
      var txt = [i2.idea, i2.observacion, i2.opinion, i2.angulo].filter(Boolean).join('\n') || i2.titulo;
      items.push({ tipo: 'Idée', tipoId: 'idea', oid: i2.id, titulo: i2.titulo, txt: txt });
    });
    (STORE.data.chistes || []).forEach(function (c) {
      var txt = (c.setup ? c.setup + '\n' : '') + c.punchline + (c.tags ? '\nTag : ' + c.tags : '');
      items.push({ tipo: 'Blague', tipoId: 'chiste', oid: c.id, titulo: c.premisa, txt: txt });
    });
    (STORE.data.bits || []).forEach(function (bk) {
      items.push({ tipo: 'Bit', tipoId: 'bit', oid: bk.id, titulo: bk.titulo, txt: bk.texto });
    });
    return items;
  }
  function paresDeItem(it) {
    var pares = [];
    if (!it) return pares;
    if (it.tipoId === 'idea') {
      var i2 = STORE.data.ideas.filter(function (x) { return x.id === it.oid; })[0];
      if (!i2) return pares;
      if (i2.idea || i2.observacion) pares.push({ txt: i2.idea || i2.observacion, rol: 'Observation' });
      if (i2.opinion) pares.push({ txt: i2.opinion, rol: 'Prémisse' });
    } else if (it.tipoId === 'chiste') {
      var c = STORE.data.chistes.filter(function (x) { return x.id === it.oid; })[0];
      if (!c) return pares;
      if (c.punchline) pares.push({ txt: c.punchline, rol: 'Chute' });
      if (c.tags) pares.push({ txt: 'Tag : ' + c.tags, rol: 'Tag' });
      if (c.premisa) pares.push({ txt: c.premisa, rol: 'Prémisse' });
      if (c.setup) pares.push({ txt: c.setup, rol: 'Préparation' });
    } else if (it.tipoId === 'bit') {
      var b = STORE.data.bits.filter(function (x) { return x.id === it.oid; })[0];
      if (!b) return pares;
      var oc = STORE.data.chistes.filter(function (x) { return x.id === b.origenChiste; })[0];
      if (oc) {
        if (oc.punchline) pares.push({ txt: oc.punchline, rol: 'Chute' });
        if (oc.tags) pares.push({ txt: 'Tag : ' + oc.tags, rol: 'Tag' });
        if (oc.premisa) pares.push({ txt: oc.premisa, rol: 'Prémisse' });
        if (oc.setup) pares.push({ txt: oc.setup, rol: 'Préparation' });
      }
      String(b.punchlines || '').split('\n').forEach(function (l) {
        l = l.trim();
        if (l) pares.push({ txt: l, rol: 'Chute' });
      });
      String(b.tags || '').split('\n').forEach(function (l) {
        l = l.trim();
        if (l) pares.push({ txt: l, rol: 'Tag' });
      });
    }
    return pares;
  }
  function anclajeImportado(txtIns, pares) {
    var ps = String(txtIns || '').split(/\n\s*\n/).map(function (x) { return x.trim(); }).filter(Boolean);
    var mapa = { setup: 'Préparation', actout: 'Acting', pausa: 'Note de scène' };
    return ps.map(function (pp, i) {
      var np = normParrafo(pp);
      var rol = '';
      for (var k = 0; k < (pares || []).length; k++) {
        var nt = normParrafo(pares[k].txt);
        if (nt && (np === nt || np.indexOf(nt) !== -1 || nt.indexOf(np) !== -1)) { rol = pares[k].rol; break; }
      }
      if (!rol && window.ANALYSIS && window.ANALYSIS.sugerirTipo) {
        var key = window.ANALYSIS.sugerirTipo(pp, i, ps.length);
        rol = key ? (mapa[key] || ((window.ANALYSIS.TIPOS.filter(function (x) { return x.key === key; })[0] || {}).nombre || '')) : '';
      }
      return rol ? { t: pp, r: rol } : null;
    }).filter(Boolean);
  }
  N.anclajeImportado = anclajeImportado;

  function materialChipsHTML() {
    var items = materialItems();
    if (!items.length) return '<p class="muted">Pas encore de matériel dans le cahier (idées, blagues, bits) : il apparaîtra ici pour être inséré d’un clic là où tu as le curseur.</p>';
    return items.map(function (it, i) {
      return '<button type="button" class="bloque-chip" data-mat="' + i + '" title="' + UTIL.esc(it.titulo || '') + '">' +
        '<span class="bloque-tipo">' + it.tipo + '</span> ' + UTIL.esc(String(it.titulo || it.txt).slice(0, 70)) + '</button>';
    }).join('');
  }
  /* ================= Banque d’idées ================= */
  N.renderIdeas = function (view, actions) {
    view.classList.add('nb-flex');
    var filtroOrdenIdea = 'recientes';
    var verArchIdea = false;
    view.innerHTML = '<header class="page-head"><p class="page-kicker">Cahier</p><h2>Banque d’idées</h2>' +
      '<p class="page-sub">Capture sujets, observations, opinions et angles. Une idée bien notée aujourd’hui, c’est un bit dans trois mois.</p></header>' +
      '<section class="nb-list nb-list-top"><h3>Mes idées (<span id="idea-count">0</span>)</h3>' +
      '<div class="nb-toolbar no-print"><label class="nb-buscar">Chercher <input id="idea-q" type="search" placeholder="titre, sujet, observation…" autocomplete="off"></label>' +
      '<label class="nb-estado">État <select id="idea-f-estado"><option value="">Tous</option>' +
      ESTADOS.map(function (e) { return '<option>' + e + '</option>'; }).join('') +
      '</select></label>' + ordenSelectHTML('idea-orden', filtroOrdenIdea) +
      '<button type="button" class="btn btn-sm btn-ghost" id="idea-arch-btn"></button><div id="idea-filtro" class="filtro-etq"></div></div>' +
      '<details class="nb-form-crear nb-gestion"><summary>Gérer les étiquettes du cahier (renommer ou supprimer)</summary><div id="idea-gestion"></div></details>' +
      '<section class="nb-form"><details class="nb-form-crear"><summary>+ Ajouter une idée nouvelle</summary>' +
      '<details class="nb-ejemplos"><summary>Comment écrit-on une bonne idée ? Voir des exemples</summary><div class="section-body"><ul class="compact">' +
      '<li><strong>Observation (fait réel) :</strong> « Ma mère garde les tickets de loto dans un bocal à biscuits marqué « thé » ».</li>' +
      '<li><strong>Opinion avec tension :</strong> « Il n’épargne pas : il fait de la compétition, et son adversaire, c’est le hasard ».</li>' +
      '<li><strong>Angle inattendu :</strong> « Le raconter comme une retransmission sportive de la ligue des tickets ».</li>' +
      '<li>Règle (Carter) : matière première = fait réel + ta position. Sans opinion, il n’y a que de l’information.</li>' +
      '</ul></div></details>' +
      '<div class="form-grid"><label>Titre<input id="idea-titulo" type="text" placeholder="Ma mère et les tickets"></label></div>' +
      '<label>Idée originale' + nanardTip('Copie l’idée telle qu’elle t’est arrivée, sans la polir : ici tu captures la matière première.', 'Aujourd’hui j’ai vu un monsieur discuter avec un distributeur. À voix haute.') + '<textarea id="idea-idea" rows="3"></textarea></label>' +
      '<details class="nb-form-mas"><summary>Plus de champs (sujet, observation, opinion, angle, état, étiquettes, personnage)</summary>' +
      '<label>Sujet<input id="idea-tema" type="text" placeholder="Famille, argent, voisins…"></label>' +
      '<div class="form-grid">' +
      '<label>Observation' + nanardTip('Le fait réel et concret : qui, où, quoi (Carter).', 'Ma mère garde des tickets de loto depuis 1998.') + '<textarea id="idea-obs" rows="2"></textarea></label>' +
      '<label>Opinion' + nanardTip('Ta position avec tension : ce que tu défends même si ça dérange.', 'Garder des tickets n’est pas épargner : c’est refuser d’accepter que l’argent se termine.') + '<textarea id="idea-opinion" rows="2"></textarea></label>' +
      '</div>' +
      '<label>Angle' + nanardTip('La porte d’entrée inattendue : depuis où tu le raconteras.', 'Dans ma famille, on hérite… de tickets.') + '<textarea id="idea-angulo" rows="2"></textarea></label>' +
      anguloEjemplosHTML('idea-angulo') +
      '<div class="form-grid">' +
      '<label>État' + selectEstadosId('idea-estado', 'Idée') + '</label>' +
      '<label>Étiquettes (séparées par virgule)<input id="idea-etiquetas" type="text" list="etq-datalist" placeholder="famille, argent"></label>' +
      '</div>' +
      sugerenciasEtq('idea-etiquetas') + etqDatalist() +
      '<div class="form-grid">' +
      '<label>Personnage scénique qui la vivrait' + selectPersonas('idea-persona', '') + '</label>' +
      '</div>' +
      '<div id="idea-persona-info"></div>' +
      '</details>' +
      window.NANARD.box('Avant d’enregistrer : l’idée n’est pas jugée à l’entrée, elle est jugée à la réécriture. Et si tu sais déjà qui la racontera (ton personnage scénique), choisis-le : l’angle sort seul.') +
      '<button type="button" class="btn" data-idea-add data-principal>Enregistrer l’idée</button></details></section>' +
      '<div id="ideas-list"></div></section>';

    var list = view.querySelector('#ideas-list');
    var filtroIdea = '';
    var filtroQIdea = '';
    var filtroEstadoIdea = '';
    function refresh() {
      var todasIdea = pasaFiltro(STORE.data.ideas, filtroIdea).filter(function (it) {
        if (filtroEstadoIdea && it.estado !== filtroEstadoIdea) return false;
        if (filtroQIdea) {
          var blob = normTxt([it.titulo, it.tema, it.idea, it.observacion, it.opinion, it.angulo].join(' '));
          if (blob.indexOf(filtroQIdea) === -1) return false;
        }
        return true;
      });
      var archIdea = todasIdea.filter(function (it) { return it.estado === 'Archivé'; }).length;
      var ideas = ordenarLista(tapaArchivados(todasIdea, verArchIdea, filtroEstadoIdea), filtroOrdenIdea, function (x) { return x.titulo; });
      view.querySelector('#idea-count').textContent = ideas.length;
      view.querySelector('#idea-arch-btn').textContent = txtBtnArchivados(verArchIdea, archIdea);
      view.querySelector('#idea-gestion').innerHTML = gestionEtqHTML();
      bindGestionEtq(view, refresh);
      view.querySelector('#idea-filtro').innerHTML = chipsEtiquetas(filtroIdea);
      bindFiltroEtq(view.querySelector('#idea-filtro'), function (e) { filtroIdea = e; }, refresh);
      if (!ideas.length) { list.innerHTML = '<p class="muted">' + ((filtroIdea || filtroQIdea || filtroEstadoIdea) ? 'Aucune idée ne coïncide avec la recherche ou le filtre.' : 'Pas encore d’idées. Utilise « + Ajouter une idée nouvelle » en haut : c’est ton capteur.') + '</p>'; return; }
      list.innerHTML = ideas.map(function (it) {
        return '<details class="nb-card" data-tipo="idea" data-id="' + it.id + '" data-idea="' + it.id + '">' +
          '<summary><span class="sum-tit">' + UTIL.esc(it.titulo) + '</span><span class="sum-meta">' + listaEstados(it.estado) + ' <small class="muted">' + UTIL.fmtDate(it.modificado) + '</small></span></summary>' +
          '<div class="card-usos">' + chipUsos('idea', it.id) + chipPersona(it.personaId) + '</div>' +
          etqChipsDe(it, true) +
          '<dl class="nb-dl">' +
          (it.tema ? '<div><dt>Sujet</dt><dd>' + UTIL.esc(it.tema) + '</dd></div>' : '') +
          (it.idea ? '<div><dt>Idée</dt><dd>' + UTIL.esc(it.idea) + '</dd></div>' : '') +
          (it.observacion ? '<div><dt>Observation</dt><dd>' + UTIL.esc(it.observacion) + '</dd></div>' : '') +
          (it.opinion ? '<div><dt>Opinion</dt><dd>' + UTIL.esc(it.opinion) + '</dd></div>' : '') +
          (it.angulo ? '<div><dt>Angle</dt><dd>' + UTIL.esc(it.angulo) + '</dd></div>' : '') +
          '</dl>' +
          '<div class="nb-actions">' +
          '<button type="button" class="btn btn-sm btn-ghost" data-edit>Éditer</button>' +
          '<button type="button" class="btn btn-sm btn-ghost" data-evol-ch data-idea="' + it.id + '" title="Ouvrir Mes blagues avec cette idée comme origine (évolution idée → blague)">Faire évoluer en blague</button>' +
          '<button type="button" class="btn btn-sm btn-ghost" data-a-texto>Créer un texte à partir de cette idée</button>' +
          '<button type="button" class="btn btn-sm btn-danger" data-del>🗑 Supprimer</button>' +
          '</div>' +
          '<div class="edit-zone" hidden>' +
          '<h5>Édition rapide</h5>' +
          '<div class="form-grid">' +
          '<label>Titre<input data-f="titulo" type="text" value="' + UTIL.esc(it.titulo) + '"></label>' +
          '<label>Sujet<input data-f="tema" type="text" value="' + UTIL.esc(it.tema) + '"></label>' +
          '</div>' +
          '<label>Idée<textarea data-f="idea" rows="3">' + UTIL.esc(it.idea) + '</textarea></label>' +
          '<div class="form-grid">' +
          '<label>Observation<textarea data-f="observacion" rows="2">' + UTIL.esc(it.observacion) + '</textarea></label>' +
          '<label>Opinion<textarea data-f="opinion" rows="2">' + UTIL.esc(it.opinion) + '</textarea></label>' +
          '</div>' +
          '<label>Angle' + nanardTip('La porte d’entrée inattendue. Appuie sur un exemple en bas si tu bloques.') + '<textarea id="ang-ed-idea-' + it.id + '" data-f="angulo" rows="2">' + UTIL.esc(it.angulo) + '</textarea></label>' +
          anguloEjemplosHTML('ang-ed-idea-' + it.id) +
          '<div class="form-grid">' +
          '<label>État' + selectEstados(it.estado) + '</label>' +
          '<label>Étiquettes<input id="etq-ed-idea-' + it.id + '" data-f="etiquetas" type="text" list="etq-datalist" value="' + UTIL.esc((it.etiquetas || []).join(', ')) + '"></label>' +
          sugerenciasEtq('etq-ed-idea-' + it.id) +
          '</div>' +
          '<div class="form-grid"><label>Personnage scénique qui la vivrait' + nanardTip('Si l’idée sera racontée par ton personnage, choisis ici qui : angle et attitude sortent de sa fiche.') + '<select data-f="personaId">' + (STORE.getPersonas() || []).map(function (per) { return '<option value="' + UTIL.esc(per.id) + '"' + (per.id === it.personaId ? ' selected' : '') + '>' + UTIL.esc(per.nombre) + '</option>'; }).join('') + '</select></label></div>' +
          '<div class="pj-ed-idea-' + it.id + '">' + personaJuegoHTML(it.personaId) + '</div>' +
          '<button type="button" class="btn btn-sm" data-save-edit data-principal>Enregistrer les changements</button>' +
          '<button type="button" class="btn btn-sm btn-ghost" data-cancel-edit>Annuler</button>' +
          '</div></details>';
      }).join('');

      list.querySelectorAll('.nb-card').forEach(function (card) {
        var id = card.getAttribute('data-idea');
        var editZone = card.querySelector('.edit-zone');
        card.querySelector('[data-edit]').addEventListener('click', function () { editZone.hidden = !editZone.hidden; });
        card.querySelector('[data-cancel-edit]').addEventListener('click', function () { editZone.hidden = true; });
        card.querySelector('[data-f="personaId"]').addEventListener('change', function (e) {
          var pj = card.querySelector('[class*="pj-ed-idea-"]');
          if (pj) pj.innerHTML = personaJuegoHTML(e.target.value);
        });
        card.querySelector('[data-save-edit]').addEventListener('click', function () {
          var campos = {};
          card.querySelectorAll('[data-f]').forEach(function (el) {
            campos[el.getAttribute('data-f')] = el.value;
          });
          campos.etiquetas = campos.etiquetas.split(',').map(function (s) { return s.trim(); }).filter(Boolean);
          if (!campos.titulo.trim()) { UTIL.toast('Le titre ne peut pas être vide.', 'err'); return; }
          STORE.updateIdea(id, campos);
          refresh();
          UTIL.toast('Idée mise à jour.');
        });
        card.querySelector('[data-del]').addEventListener('click', function () {
          if (window.confirm('Supprimer cette idée définitivement ?')) { STORE.deleteIdea(id); refresh(); UTIL.toast('Idée supprimée.'); }
        });
        card.querySelector('[data-a-texto]').addEventListener('click', function () {
          var it = STORE.data.ideas.find(function (x) { return x.id === id; });
          if (!it) return;
          var partes = [];
          if (it.idea || it.observacion) partes.push({ txt: it.idea || it.observacion, rol: 'Observation' });
          if (it.opinion) partes.push({ txt: 'Mon opinion : ' + it.opinion, rol: 'Prémisse' });
          var t = STORE.addTexto({
            titulo: it.titulo,
            contenido: partes.map(function (p) { return p.txt; }).join('\n\n'),
            ideaId: id,
            estructuraAnclada: estructuraDesdePartes(partes)
          });
          window.location.hash = '#/texto/' + t.id;
        });
        card.querySelector('[data-evol-ch]').addEventListener('click', function () {
          window.location.hash = '#/chistes/origen-' + id;
        });
      });
      bindEtqItem(list, refresh);
      bindSugerenciasEtq(list);
      bindTecnicaPicker(list);
      bindAnguloEjemplos(list);
      refrescarSugerencias(view);
    }

    bindAnguloEjemplos(view);

    view.querySelector('#idea-persona').addEventListener('change', function (e) {
      view.querySelector('#idea-persona-info').innerHTML = e.target.value ? personaJuegoHTML(e.target.value) : '';
    });
    view.querySelector('[data-idea-add]').addEventListener('click', function () {
      var titulo = view.querySelector('#idea-titulo').value.trim();
      if (!titulo) { UTIL.toast('Mets au moins un titre à l’idée.', 'err'); return; }
      STORE.addIdea({
        titulo: titulo,
        tema: view.querySelector('#idea-tema').value,
        idea: view.querySelector('#idea-idea').value,
        observacion: view.querySelector('#idea-obs').value,
        opinion: view.querySelector('#idea-opinion').value,
        angulo: view.querySelector('#idea-angulo').value,
        estado: view.querySelector('#idea-estado').value,
        personaId: view.querySelector('#idea-persona').value,
        etiquetas: view.querySelector('#idea-etiquetas').value.split(',').map(function (s) { return s.trim(); }).filter(Boolean)
      });
      ['idea-titulo', 'idea-tema', 'idea-idea', 'idea-obs', 'idea-opinion', 'idea-angulo', 'idea-etiquetas'].forEach(function (i) { view.querySelector('#' + i).value = ''; });
      view.querySelector('#idea-persona-info').innerHTML = '';
      refresh();
      window.scrollTo(0, 0);
      UTIL.toast('Idée enregistrée dans la banque. Elle est en haut de la liste.');
      if (window.APP) window.APP.refreshProgress();
    });

    view.querySelector('#idea-q').addEventListener('input', UTIL.debounce(function (e) {
      filtroQIdea = normTxt(e.target.value.trim());
      refresh();
    }, 150));
    view.querySelector('#idea-f-estado').addEventListener('change', function (e) {
      filtroEstadoIdea = e.target.value;
      refresh();
    });
    view.querySelector('#idea-orden').addEventListener('change', function (e) {
      filtroOrdenIdea = e.target.value;
      refresh();
    });
    view.querySelector('#idea-arch-btn').addEventListener('click', function () {
      verArchIdea = !verArchIdea;
      refresh();
    });
    bindSugerenciasEtq(view);
    bindTecnicaPicker(view);
    refresh();
    if (window.EXPORTER) window.EXPORTER.mount(actions, { type: 'cuaderno-seccion', titulo: 'Banque d’idées' });
  };

  /* ================= Banco de blagues ================= */
  function refrescarEvolucion(view) {
    var box = view.querySelector('#ch-evolucion');
    if (!box || box.hidden) return;
    var campos = [
      { id: 'ch-premisa', nom: 'Prémisse' },
      { id: 'ch-setup', nom: 'Setup' },
      { id: 'ch-punch', nom: 'Chute' },
      { id: 'ch-tags', nom: 'Tags' },
      { id: 'ch-tecnica', nom: 'Technique' },
      { id: 'ch-persona', nom: 'Personnage' }
    ];
    var faltan = [];
    var items = campos.map(function (c) {
      var v = view.querySelector('#' + c.id).value.trim();
      if (!v) faltan.push(c.nom);
      return '<span class="chip ' + (v ? 'evol-ok' : 'evol-pend') + '">' + (v ? '✓ ' : '· ') + c.nom + '</span>';
    });
    box.innerHTML = '<p class="muted">Évolution de l’idée en blague :</p><div class="evolucion-chips">' + items.join('') + '</div>' +
      (faltan.length ? '<p class="muted">Reste à compléter : ' + faltan.join(', ') + '. Tu peux enregistrer quand même : la blague restera en développement et tu pourras la terminer après.</p>' : '<p class="muted">Blague complète : tout est prêt pour la scène.</p>');
  }

  N.renderChistes = function (view, actions, arg) {
    view.classList.add('nb-flex');
    var filtroOrdenCh = 'recientes';
    var verArchCh = false;
    view.innerHTML = '<header class="page-head"><p class="page-kicker">Cahier</p><h2>Mes blagues</h2>' +
      '<p class="page-sub">Structure chaque blague : prémisse, préparation (setup), chute (punchline) et tags. La technique choisie reste notée pour la réutiliser.</p></header>' +
      '<section class="nb-list"><h3>Mes blagues (<span id="ch-count">0</span>)</h3>' +
      '<div class="nb-toolbar no-print"><label class="nb-buscar">Chercher <input id="ch-q" type="search" placeholder="prémisse, chute, technique…" autocomplete="off"></label>' +
      '<label class="nb-estado">État <select id="ch-f-estado"><option value="">Tous</option>' +
      ESTADOS.map(function (e) { return '<option>' + e + '</option>'; }).join('') +
      '</select></label>' + ordenSelectHTML('ch-orden', filtroOrdenCh) +
      '<button type="button" class="btn btn-sm btn-ghost" id="ch-arch-btn"></button><div id="ch-filtro" class="filtro-etq"></div></div>' +
      '<section class="nb-form nb-form-top"><details class="nb-form-crear"><summary>+ Ajouter une blague</summary>' +
      '<h3 class="nb-crear-titulo">Nouvelle blague</h3>' +
      '<div id="ch-origen-aviso"></div>' +
      window.NANARD.box('Une blague est une idée qui a évolué. Choisis d’abord son origine : si elle naît d’une idée de ta banque, tu verras ce qu’il te manque pour compléter l’évolution idée → blague.') +
      '<fieldset class="origen-box" id="ch-origen-fs"><legend>0 · D’où vient cette blague ?</legend>' +
      '<div class="radio-row">' +
      '<label><input type="radio" name="ch-origen-tipo" value="existente"> D’une idée de ma banque</label>' +
      '<label><input type="radio" name="ch-origen-tipo" value="nueva"> D’une idée nouvelle (elle s’enregistre aussi dans la banque)</label>' +
      '<label><input type="radio" name="ch-origen-tipo" value="libre" checked> Blague libre</label>' +
      '</div>' +
      '<div id="ch-origen-existente" hidden><label>Idée origine' + selectOrigenIdeas('ch-origen', '') + '</label><div id="ch-idea-info"></div><div id="ch-evolucion" hidden></div></div>' +
      '<div id="ch-origen-nueva" hidden>' +
      '<div class="form-grid"><label>Titre de l’idée' + nanardTip('Vide = la prémisse sert de titre.') + '<input id="ch-idea-titulo" type="text"></label>' +
      '<label>Sujet' + nanardTip('Le tiroir de la banque : famille, travail, argent… Il sert à filtrer.', 'familia') + '<input id="ch-idea-tema" type="text"></label></div>' +
      '<label>L’idée' + nanardTip('Le fait tel qu’il t’est arrivé ; il s’enregistre aussi dans la banque, sans polir.') + '<textarea id="ch-idea-texto" rows="2"></textarea></label>' +
      '<label>Observation' + nanardTip('Ce que tu as vu exactement : qui, où, ce qu’il a fait.', 'Ma mère, dans la cuisine, en train de garder un ticket périmé.') + '<textarea id="ch-idea-obs" rows="2"></textarea></label>' +
      '<label>Opinion' + nanardTip('Ce que tu penses vraiment, avec tension. De là sort la prémisse.') + '<textarea id="ch-idea-opinion" rows="2"></textarea></label>' +
      '</div></fieldset>' +
      '<fieldset class="origen-box sub"><legend>1 · Le personnage scénique qui le dit</legend>' +
      '<div class="form-grid"><label>Personnage scénique qui le dit' + nanardTip('Choisis d’abord : son attitude décide COMMENT sont racontés le setup et la chute.', 'Attitude ironique : raconte la scène sans opiner jusqu’à la chute.') + selectPersonas('ch-persona', '') + '</label></div>' +
      '<div id="ch-persona-info"></div>' +
      '</fieldset>' +
      '<fieldset class="origen-box sub"><legend>2 · De l’idée à la blague</legend>' +
      '<label>Prémisse' + nanardTip('Ton opinion avec tension, tirée de l’Opinion de l’idée. Ce n’est pas la blague : c’est ce que tu défends.', 'Garder des choses périmées, c’est refuser de dire au revoir.') + '<textarea id="ch-premisa" rows="2"></textarea></label>' +
      '<label>Préparation (setup)' + nanardTip('Raconte la scène de l’Observation en créant l’attente ; chaque mot en plus avance la chute.', 'Ma mère garde des tickets depuis 1998. Elle les a classés par année.') + '<textarea id="ch-setup" rows="2"></textarea></label>' +
      '<label>Chute (punchline)' + nanardTip('La surprise qui casse l’attente ; son mot va à la fin.', '…et le jour où il a gagné, le ticket était périmé.') + '<textarea id="ch-punch" rows="2"></textarea></label>' +
      '</fieldset>' +
      '<fieldset class="origen-box sub"><legend>3 · Chutes supplémentaires et technique</legend>' +
      '<div class="form-grid">' +
      '<label>Tags (chutes supplémentaires)' + nanardTip('Plus de chutes sur la MÊME surprise : serre, ne change pas de sujet.', 'Et il a continué à les garder. « Au cas où ».') + '<textarea id="ch-tags" rows="2"></textarea></label>' +
      '<label>Technique utilisée<input id="ch-tecnica" type="text" list="tecnicas-dl" placeholder="Choisis dans la liste ou écris la tienne"></label>' +
      '</div>' + tecnicaDatalist() + tecnicaPickerHTML('ch-tecnica', 'ch-tec-help') +
      '</fieldset>' +
      '<fieldset class="origen-box sub"><legend>4 · État, notes et étiquettes</legend>' +
      '<div class="form-grid">' +
      '<label>État' + selectEstadosId('ch-estado', 'En développement') + '</label>' +
      '<label>Notes' + nanardTip('Lis-le à voix haute et note où tu bloques : là, tu bloques le public aussi.') + '<textarea id="ch-notas" rows="2"></textarea></label>' +
      '</div>' +
      '<div class="form-grid"><label>Étiquettes (réutilisables)' + etqInput('ch-etq', '') + '</label></div>' +
      sugerenciasEtq('ch-etq') + etqDatalist() +
      '<button type="button" class="btn" data-ch-add data-principal>Enregistrer la blague</button>' +
      '</fieldset>' +
      '</details></section>' +
      '<div id="chistes-list"></div></section>';

    var list = view.querySelector('#chistes-list');
    var filtroCh = '';
    var filtroQCh = '';
    var filtroEstadoCh = '';
    var mHijCh = /^hijos-idea-(.+)$/.exec(arg || '');
    var filtroHijosCh = mHijCh ? mHijCh[1] : '';
    function refresh() {
      var todasCh = pasaFiltro(STORE.data.chistes, filtroCh).filter(function (c) {
        if (filtroEstadoCh && c.estado !== filtroEstadoCh) return false;
        if (filtroHijosCh && c.origenIdea !== filtroHijosCh) return false;
        if (filtroQCh) {
          var blob = normTxt([c.premisa, c.setup, c.punchline, c.tags, c.tecnica, c.notas].join(' '));
          if (blob.indexOf(filtroQCh) === -1) return false;
        }
        return true;
      });
      var archCh = todasCh.filter(function (c) { return c.estado === 'Archivé'; }).length;
      var cs = ordenarLista(tapaArchivados(todasCh, verArchCh, filtroEstadoCh), filtroOrdenCh, function (x) { return x.premisa; });
      var hayFiltroCh = !!filtroCh || !!filtroQCh || !!filtroEstadoCh || !!filtroHijosCh;
      view.querySelector('#ch-filtro').innerHTML = chipHijos(filtroHijosCh, 'ideas') + chipsEtiquetas(filtroCh);
      bindFiltroEtq(view.querySelector('#ch-filtro'), function (e) { filtroCh = e; }, refresh);
      var qhCh = view.querySelector('#ch-filtro [data-quit-hijos]');
      if (qhCh) qhCh.addEventListener('click', function () { filtroHijosCh = ''; refresh(); });
      view.querySelector('#ch-count').textContent = cs.length;
      view.querySelector('#ch-arch-btn').textContent = txtBtnArchivados(verArchCh, archCh);
      if (!cs.length) { list.innerHTML = '<p class="muted">' + (hayFiltroCh ? 'Aucune blague ne coïncide avec la recherche ou le filtre.' : 'Rien d’enregistré encore. Ouvre « + Ajouter une blague » en haut, ou ramène ici les résultats du module de mécanismes.') + '</p>'; return; }
      list.innerHTML = cs.map(function (c) {
        return '<details class="nb-card" data-tipo="chiste" data-id="' + c.id + '" data-ch="' + c.id + '" data-origen="' + UTIL.esc(c.origenIdea || '') + '">' +
          '<summary><span class="sum-tit">' + (UTIL.esc(c.premisa.slice(0, 60)) || 'Blague') + (c.premisa.length > 60 ? '…' : '') + '</span><span class="sum-meta">' + listaEstados(c.estado) + ' <small class="muted">' + UTIL.fmtDate(c.modificado) + '</small></span></summary>' +
          '<div class="card-usos">' + chipOrigen('idea', c.origenIdea, 'idea') + chipPersona(c.personaId) + chipUsos('chiste', c.id) + '</div>' +
          etqChipsDe(c, true) +
          '<dl class="nb-dl">' +
          '<div><dt>Prémisse</dt><dd>' + UTIL.esc(c.premisa) + '</dd></div>' +
          '<div><dt>Setup</dt><dd>' + UTIL.esc(c.setup) + '</dd></div>' +
          '<div><dt>Punchline</dt><dd><strong>' + UTIL.esc(c.punchline) + '</strong></dd></div>' +
          (c.tags ? '<div><dt>Tags</dt><dd>' + UTIL.esc(c.tags) + '</dd></div>' : '') +
          (c.tecnica ? '<div><dt>Technique</dt><dd>' + UTIL.esc(c.tecnica) + '</dd></div>' : '') +
          (c.notas ? '<div><dt>Notes</dt><dd>' + UTIL.esc(c.notas) + '</dd></div>' : '') +
          '</dl>' +
          '<div class="nb-actions">' +
          '<button type="button" class="btn btn-sm btn-ghost" data-edit>Éditer</button>' +
          '<button type="button" class="btn btn-sm btn-ghost" data-evol-bit data-ch="' + c.id + '" title="Importer cette blague dans un bit nouveau (escalier et ponts)">Importer dans un bit nouveau</button>' +
          '<button type="button" class="btn btn-sm btn-ghost" data-a-texto>Ouvrir comme texte</button>' +
          '<button type="button" class="btn btn-sm btn-danger" data-del>🗑 Supprimer</button>' +
          '</div>' +
          '<div class="edit-zone" hidden>' +
          '<h5>Édition rapide</h5>' +
          '<div class="form-grid">' +
          '<label>État<select data-f="estado">' + ESTADOS.map(function (e) { return '<option' + (e === c.estado ? ' selected' : '') + '>' + e + '</option>'; }).join('') + '</select></label>' +
          '<label>Personnage scénique qui le dit' + nanardTip('Son attitude décide COMMENT sont racontés le setup et la chute.') + '<select data-f="personaId">' + (STORE.getPersonas() || []).map(function (per) { return '<option value="' + UTIL.esc(per.id) + '"' + (per.id === c.personaId ? ' selected' : '') + '>' + UTIL.esc(per.nombre) + '</option>'; }).join('') + '</select></label>' +
          '</div>' +
          '<label>Prémisse' + nanardTip('Ton opinion avec tension. Ce n’est pas la blague : c’est ce que tu défends.') + '<textarea data-f="premisa" rows="2">' + UTIL.esc(c.premisa) + '</textarea></label>' +
          '<label>Préparation (setup)' + nanardTip('Raconte la scène en créant l’attente ; chaque mot en plus avance la chute.') + '<textarea data-f="setup" rows="2">' + UTIL.esc(c.setup) + '</textarea></label>' +
          '<label>Chute (punchline)' + nanardTip('La surprise qui casse l’attente ; son mot va à la fin.') + '<textarea data-f="punchline" rows="2">' + UTIL.esc(c.punchline) + '</textarea></label>' +
          '<div class="form-grid">' +
          '<label>Tags (chutes supplémentaires)' + nanardTip('Plus de chutes sur la MÊME surprise : serre, ne change pas de sujet.') + '<textarea data-f="tags" rows="2">' + UTIL.esc(c.tags) + '</textarea></label>' +
          '<label>Technique utilisée<input data-f="tecnica" type="text" list="tecnicas-dl" value="' + UTIL.esc(c.tecnica) + '"></label>' +
          '</div>' +
          '<div class="form-grid">' +
          '<label>Notes' + nanardTip('Lis-le à voix haute et note où tu bloques : là, tu bloques le public aussi.') + '<textarea data-f="notas" rows="2">' + UTIL.esc(c.notas) + '</textarea></label>' +
          '</div>' +
          '<div class="form-grid"><label>Étiquettes<input id="etq-ed-ch-' + c.id + '" data-f="etiquetas" type="text" list="etq-datalist" value="' + UTIL.esc(etqDe(c).join(', ')) + '"></label>' +
          sugerenciasEtq('etq-ed-ch-' + c.id) +
          '</div>' +
          '<button type="button" class="btn btn-sm" data-save-edit data-principal>Enregistrer les changements</button>' +
          '<button type="button" class="btn btn-sm btn-ghost" data-save-new>Enregistrer comme nouvelle blague</button>' +
          '<button type="button" class="btn btn-sm btn-ghost" data-cancel-edit>Annuler</button>' +
          '</div></details>';
      }).join('');

      list.querySelectorAll('.nb-card').forEach(function (card) {
        var id = card.getAttribute('data-ch');
        var editZone = card.querySelector('.edit-zone');
        card.querySelector('[data-edit]').addEventListener('click', function () { editZone.hidden = !editZone.hidden; });
        card.querySelector('[data-cancel-edit]').addEventListener('click', function () { editZone.hidden = true; });
        card.querySelector('[data-save-edit]').addEventListener('click', function () {
          var campos = {};
          card.querySelectorAll('[data-f]').forEach(function (el) { campos[el.getAttribute('data-f')] = el.value; });
          if (!String(campos.premisa || '').trim() && !String(campos.setup || '').trim() && !String(campos.punchline || '').trim()) { UTIL.toast('Écris au moins la prémisse, le setup ou la chute.', 'err'); return; }
          campos.etiquetas = String(campos.etiquetas || '').split(',').map(function (s) { return s.trim(); }).filter(Boolean);
          STORE.updateChiste(id, campos);
          refresh();
          UTIL.toast('Blague mise à jour.');
        });
        card.querySelector('[data-save-new]').addEventListener('click', function () {
          var campos = {};
          card.querySelectorAll('[data-f]').forEach(function (el) { campos[el.getAttribute('data-f')] = el.value; });
          if (!String(campos.premisa || '').trim() && !String(campos.setup || '').trim() && !String(campos.punchline || '').trim()) { UTIL.toast('Écris au moins la prémisse, le setup ou la chute.', 'err'); return; }
          campos.etiquetas = String(campos.etiquetas || '').split(',').map(function (s) { return s.trim(); }).filter(Boolean);
          var original = STORE.data.chistes.filter(function (x) { return x.id === id; })[0];
          campos.origenIdea = original ? (original.origenIdea || '') : '';
          STORE.addChiste(campos);
          refresh();
          UTIL.toast('Enregistré comme blague nouvelle : l’originale ne change pas.');
          if (window.APP) window.APP.refreshProgress();
        });
        card.querySelector('[data-evol-bit]').addEventListener('click', function () {
          window.location.hash = '#/bits/origen-' + id;
        });
        card.querySelector('[data-del]').addEventListener('click', function () {
          if (window.confirm('Supprimer cette blague définitivement ?')) { STORE.deleteChiste(id); refresh(); }
        });
        card.querySelector('[data-a-texto]').addEventListener('click', function () {
          var c = STORE.data.chistes.find(function (x) { return x.id === id; });
          if (!c) return;
          var partes = [];
          if (c.premisa) partes.push({ txt: c.premisa, rol: 'Prémisse' });
          if (c.setup || c.punchline) partes.push({ txt: [c.setup, c.punchline].filter(Boolean).join('\n'), rol: c.punchline ? 'Chute' : 'Préparation' });
          if (c.tags) partes.push({ txt: 'Tag : ' + c.tags, rol: 'Tag' });
          if (c.notas) partes.push({ txt: c.notas, rol: 'Note de scène' });
          var t = STORE.addTexto({
            titulo: c.premisa ? c.premisa.slice(0, 60) : 'Blague',
            contenido: partes.map(function (p) { return p.txt; }).join('\n\n'),
            estado: c.estado,
            personaId: c.personaId || '',
            estructuraAnclada: estructuraDesdePartes(partes)
          });
          window.location.hash = '#/texto/' + t.id;
        });
      });
      bindEtqItem(list, refresh);
      bindSugerenciasEtq(list);
      bindTecnicaPicker(list);
      refrescarSugerencias(view);
    }

    view.querySelectorAll('[name="ch-origen-tipo"]').forEach(function (r) {
      r.addEventListener('change', function () {
        if (!r.checked) return;
        var v = r.value;
        view.querySelector('#ch-origen-existente').hidden = v !== 'existente';
        view.querySelector('#ch-origen-nueva').hidden = v !== 'nueva';
        var ev = view.querySelector('#ch-evolucion');
        if (ev) ev.hidden = v !== 'existente';
      });
    });
    view.querySelector('#ch-origen').addEventListener('change', function (e) {
      var id = e.target.value;
      var ev = view.querySelector('#ch-evolucion');
      if (!id) { ev.hidden = true; view.querySelector('#ch-idea-info').innerHTML = ''; return; }
      var it = STORE.data.ideas.filter(function (x) { return x.id === id; })[0];
      if (!it) return;
      var pr = view.querySelector('#ch-premisa');
      if (!pr.value.trim()) pr.value = it.opinion || it.idea || '';
      var etq = view.querySelector('#ch-etq');
      if (!etq.value.trim() && (it.etiquetas || []).length) etq.value = it.etiquetas.join(', ');
      view.querySelector('#ch-idea-info').innerHTML = ideaInfoHTML(it);
      ev.hidden = false;
      if (it.personaId && !view.querySelector('#ch-persona').value) {
        view.querySelector('#ch-persona').value = it.personaId;
        view.querySelector('#ch-persona-info').innerHTML = personaJuegoHTML(it.personaId);
      }
      refrescarEvolucion(view);
    });
    ['ch-premisa', 'ch-setup', 'ch-punch', 'ch-tags', 'ch-tecnica'].forEach(function (i) {
      view.querySelector('#' + i).addEventListener('input', function () { refrescarEvolucion(view); });
    });
    view.querySelector('#ch-q').addEventListener('input', UTIL.debounce(function (e) {
      filtroQCh = normTxt(e.target.value.trim());
      refresh();
    }, 150));
    view.querySelector('#ch-f-estado').addEventListener('change', function (e) {
      filtroEstadoCh = e.target.value;
      refresh();
    });
    view.querySelector('#ch-orden').addEventListener('change', function (e) {
      filtroOrdenCh = e.target.value;
      refresh();
    });
    view.querySelector('#ch-arch-btn').addEventListener('click', function () {
      verArchCh = !verArchCh;
      refresh();
    });
    bindSugerenciasEtq(view);
    bindTecnicaPicker(view);

    view.querySelector('#ch-persona').addEventListener('change', function (e) {
      view.querySelector('#ch-persona-info').innerHTML = e.target.value ? personaJuegoHTML(e.target.value) : '';
    });
    view.querySelector('[data-ch-add]').addEventListener('click', function () {
      var p = view.querySelector('#ch-premisa').value.trim();
      var s = view.querySelector('#ch-setup').value.trim();
      var pu = view.querySelector('#ch-punch').value.trim();
      if (!p && !s && !pu) { UTIL.toast('Écris au moins la prémisse, le setup ou la chute.', 'err'); return; }
      var tipoOr = (view.querySelector('[name="ch-origen-tipo"]:checked') || {}).value || 'libre';
      var origen = '';
      var etiquetas = etqDe({ etiquetas: view.querySelector('#ch-etq').value });
      if (tipoOr === 'nueva') {
        var nueva = STORE.addIdea({
          titulo: view.querySelector('#ch-idea-titulo').value.trim() || p || pu || 'Idée nouvelle',
          tema: view.querySelector('#ch-idea-tema').value,
          idea: view.querySelector('#ch-idea-texto').value,
          observacion: view.querySelector('#ch-idea-obs').value,
          opinion: p,
          angulo: '',
          etiquetas: etiquetas
        });
        origen = nueva.id;
      } else if (tipoOr === 'existente') {
        origen = view.querySelector('#ch-origen').value;
      }
      var faltan = [];
      if (!p) faltan.push('premisa');
      if (!s) faltan.push('setup');
      if (!pu) faltan.push('remate');
      if (!view.querySelector('#ch-tags').value.trim()) faltan.push('tags');
      STORE.addChiste({
        premisa: p, setup: view.querySelector('#ch-setup').value, punchline: pu,
        tags: view.querySelector('#ch-tags').value, tecnica: view.querySelector('#ch-tecnica').value,
        estado: view.querySelector('#ch-estado').value, notas: view.querySelector('#ch-notas').value,
        etiquetas: etiquetas, origenIdea: origen, personaId: view.querySelector('#ch-persona').value
      });
      ['ch-premisa', 'ch-setup', 'ch-punch', 'ch-tags', 'ch-tecnica', 'ch-notas', 'ch-etq', 'ch-idea-titulo', 'ch-idea-tema', 'ch-idea-texto', 'ch-idea-obs', 'ch-idea-opinion'].forEach(function (i) { view.querySelector('#' + i).value = ''; });
      refresh();
      window.scrollTo(0, 0);
      var msg = 'Blague enregistrée.';
      if (tipoOr === 'nueva') msg = 'Blague enregistrée et aussi l’idée nouvelle dans la banque.';
      if (faltan.length) msg += ' Reste à compléter : ' + faltan.join(', ') + '.';
      UTIL.toast(msg);
      if (window.APP) window.APP.refreshProgress();
    });

    var mOr = /^origen-(.+)$/.exec(arg || '');
    if (mOr) {
      var ideaOr = STORE.data.ideas.filter(function (x) { return x.id === mOr[1]; })[0];
      if (ideaOr) {
        var detOr = view.querySelector('.nb-form-crear');
        if (detOr) detOr.open = true;
        var rEx = view.querySelector('[name="ch-origen-tipo"][value="existente"]');
        if (rEx) { rEx.checked = true; rEx.dispatchEvent(new Event('change')); }
        var selOr = view.querySelector('#ch-origen');
        if (selOr) { selOr.value = ideaOr.id; selOr.dispatchEvent(new Event('change')); }
        var avOr = view.querySelector('#ch-origen-aviso');
        if (avOr) avOr.innerHTML = window.NANARD.box('Tu fais évoluer l’idée « ' + UTIL.esc(ideaOr.titulo || ideaOr.idea || 'sans titre') + '» : complète prémisse, setup et chute. Rien n’est enregistré avant d’appuyer sur Enregistrer la blague.');
        if (detOr && detOr.scrollIntoView) detOr.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }

    refresh();
    if (window.EXPORTER) window.EXPORTER.mount(actions, { type: 'cuaderno-seccion', titulo: 'Mes blagues' });
  };

  /* ================= Biblioteca de bits ================= */
  function bitFuentesHTML() {
    var cs = STORE.data.chistes || [];
    if (!cs.length) return '<p class="muted">Tu n’as pas encore de blagues : crée-en une dans Mes blagues et tu pourras l’importer ici.</p>';
    return cs.map(function (c) {
      return '<details class="bit-src"><summary>' + UTIL.esc((c.premisa || 'Blague').slice(0, 70)) + '</summary>' +
        '<div class="bit-src-body">' +
        '<dl class="nb-dl">' +
        (c.premisa ? '<div><dt>Prémisse</dt><dd>' + UTIL.esc(c.premisa) + '</dd></div>' : '') +
        (c.setup ? '<div><dt>Setup</dt><dd>' + UTIL.esc(c.setup) + '</dd></div>' : '') +
        (c.punchline ? '<div><dt>Punchline</dt><dd><strong>' + UTIL.esc(c.punchline) + '</strong></dd></div>' : '') +
        (c.tags ? '<div><dt>Tags</dt><dd>' + UTIL.esc(c.tags) + '</dd></div>' : '') +
        '</dl>' +
        '<div class="radio-row">' +
        '<label class="check-label"><input type="checkbox" class="bi-premisa" checked> Prémisse</label>' +
        '<label class="check-label"><input type="checkbox" class="bi-setup" checked> Setup + chute comme texte</label>' +
        '<label class="check-label"><input type="checkbox" class="bi-punch" checked> Punchlines</label>' +
        '<label class="check-label"><input type="checkbox" class="bi-tags" checked> Tags</label>' +
        '</div>' +
        '<button type="button" class="btn btn-sm" data-bit-src-copy="' + c.id + '">+ Ajouter à l’escalier du bit</button>' +
        '</div></details>';
    }).join('');
  }

  function recorte(s, n) {
    s = String(s || '').replace(/\s+/g, ' ').trim();
    return s.length > n ? s.slice(0, n - 1).replace(/[\s,;:.!?]+$/, '') + '\u2026' : s;
  }
  function palabrasDe(x) {
    return String(x || '').toLowerCase().replace(/[^a-z\u00e1\u00e9\u00ed\u00f3\u00fa\u00fc\u00f1]+/gi, ' ').split(/\s+/).filter(function (w) { return w.length > 3; });
  }
  function palabraPuente(txtA, txtB) {
    var enB = {};
    palabrasDe(txtB).forEach(function (w) { enB[w] = true; });
    return palabrasDe(txtA).filter(function (w) { return enB[w]; })[0] || '';
  }
  function blagueDeSlot(sl) {
    return sl ? (STORE.data.chistes.filter(function (x) { return x.id === sl.id; })[0] || null) : null;
  }
  function ayudaPuenteHTML(sl, sig, i) {
    var a = blagueDeSlot(sl);
    var b = blagueDeSlot(sig);
    var remA = (a && a.punchline) || String(sl.texto || '').split('\n').filter(Boolean).pop() || sl.label;
    var setupB = (b && b.setup) || '';
    var preB = (b && (b.setup || b.premisa)) || sig.label;
    var comun = palabraPuente(remA + ' ' + preB, setupB) || palabraPuente(remA, preB);
    var apertura = setupB ? recorte(setupB, 55) : recorte(preB, 55);
    var ej = 'Après «' + recorte(remA, 45) + '» essai : « Et en parlant de ' + (comun || 'eso') + (apertura ? ': ' + apertura.charAt(0).toLowerCase() + apertura.slice(1) : '') + '\u00bb.';
    var preguntas = [
      'Quel mot ou quelle image de la chute « ' + recorte(remA, 40) + '» tu peux recueillir (la répéter, la retourner) pour ouvrir la blague suivante ?',
      'Que partagent les deux blagues —objet, personnage, lieu, obsession— ? Si « ' + recorte(preB, 40) + '» ne se connecte pas avec ce qui précède, elle ne sert peut-être pas la prémisse.',
      'Peux-tu ouvrir par une action ou une question (« Et alors… », « Tu sais ce qui est le pire ? »), sans expliquer aucune des deux blagues ?'
    ];
    return '<p class="bit-puente-objetivo">Ce qui vient de sonner : « ' + UTIL.esc(recorte(remA, 60)) + '». Ce qui vient : « ' + UTIL.esc(recorte(preB, 60)) + '\u00bb.</p>' +
      window.NANARD.box('Pont ' + (i + 1) + ' \u2192 ' + (i + 2) + ' : il reprend la chute précédente et ouvre la scène suivante sans expliquer aucune des deux blagues. Trois questions d’écriture et un exemple avec TES blagues :') +
      '<ul class="bit-puente-pregs">' + preguntas.map(function (q) { return '<li>' + UTIL.esc(q) + '</li>'; }).join('') + '</ul>' +
      '<p class="bit-puente-ej">' + UTIL.esc(ej) + '</p>';
  }
  N.ayudaPuenteHTML = ayudaPuenteHTML;
  N.palabraPont = palabraPuente;
  function terminosDeSlots(slots) {
    var terms = [];
    (slots || []).forEach(function (sl) {
      var c = blagueDeSlot(sl);
      if (!c) return;
      palabrasDe((c.premisa || '') + ' ' + (c.setup || '')).forEach(function (w) { if (terms.indexOf(w) === -1) terms.push(w); });
    });
    return terms.slice(0, 6);
  }
  function ejemploOuverture(slots) {
    if (!slots || !slots.length) return '';
    var a = blagueDeSlot(slots[0]);
    var setupA = (a && a.setup) || (String(slots[0].texto || '').split('\n').filter(Boolean)[0] || '');
    if (!setupA) return '';
    return 'Entre direct dans la scène : « ' + recorte(setupA, 70) + '». Ne présente pas le bit : la première phrase est déjà la scène.';
  }
  function ejemploCierre(slots) {
    if (!slots || !slots.length) return '';
    var ult = blagueDeSlot(slots[slots.length - 1]);
    var pri = blagueDeSlot(slots[0]);
    var remUlt = (ult && ult.punchline) || (String(slots[slots.length - 1].texto || '').split('\n').filter(Boolean).pop() || '');
    var remPri = (pri && pri.punchline) || (String(slots[0].texto || '').split('\n').filter(Boolean).pop() || '');
    var out = 'Clôture avec ta dernière phrase : « ' + recorte(remUlt, 60) + '\u00bb.';
    if (remPri && remPri !== remUlt) out += ' Et si tu veux récompenser la mémoire du public, un callback au détail de « ' + recorte(remPri, 45) + '\u00bb.';
    return out;
  }
  function ejemploPremisa(slots) {
    var prems = [];
    (slots || []).forEach(function (sl) { var c = blagueDeSlot(sl); if (c && c.premisa && prems.indexOf(c.premisa) === -1) prems.push(c.premisa); });
    if (!prems.length) return '';
    return 'Tes blagues disent : « ' + recorte(prems[0], 45) + '\u00bb' + (prems[1] ? ' et « ' + recorte(prems[1], 45) + '\u00bb' : '') + '. La prémisse du bit est TON opinion commune en une seule phrase.';
  }
  function ejerciciosBitHTML(slots, valores, terminos) {
    var vals = valores || {};
    var ejs = [
      { k: 'apertura', t: 'Ouverture', s: 'la première phrase, avant la blague 1', ph: 'Comment tu entres : la scène, sans rien présenter…', ej: ejemploOuverture(slots) },
      { k: 'premisa', t: 'Le fil (prémisse)', s: 'l’opinion qui unit les blagues', ph: 'Une seule phrase : ton opinion, pas le sujet…', ej: ejemploPremisa(slots) },
      { k: 'cierre', t: 'Clôture', s: 'la phrase finale, après la dernière chute', ph: 'La phrase universelle qui clôture le sujet…', ej: ejemploCierre(slots) }
    ];
    return '<div class="bit-ejercicios"><h4>C · Exercices du bit : écris-les et le texte se met à jour</h4>' +
      window.NANARD.box('Trois écritures courtes qui transforment une somme de blagues en bit : l’ouverture, le fil conducteur et la clôture (les ponts ont déjà leurs questions en haut). Chaque exercice a un exemple avec TES blagues ; en écrivant, le texte du bit se met à jour seul au pas 3.') +
      '<div class="bit-ej-grid">' + ejs.map(function (e) {
        return '<label class="bit-ej"><strong>' + e.t + '</strong> <span class="muted">(' + e.s + ')</span>' +
          '<textarea data-bit-ej="' + e.k + '" rows="2" placeholder="' + e.ph + '">' + UTIL.esc(vals[e.k] || '') + '</textarea>' +
          (e.ej ? '<p class="bit-ej-ejemplo">' + UTIL.esc(e.ej) + '</p>' : '') +
          '</label>';
      }).join('') + '</div>' +
      helpersUserMulti(terminos) +
      '<span id="bit-ej-status" class="muted"></span></div>';
  }
  N.ejerciciosBitHTML = ejerciciosBitHTML;
  N.palabrasDe = palabrasDe;
  N.ejemploOuverture = ejemploOuverture;
  N.ejemploCierre = ejemploCierre;
  N.ejemploPremisa = ejemploPremisa;
  function rematesDeSlots(slots) {
    return (slots || []).map(function (sl) {
      var c = blagueDeSlot(sl);
      return (c && c.punchline) || (String(sl.texto || '').split('\n').filter(Boolean).pop() || '');
    }).filter(Boolean);
  }
  function duracionEstimada(txt) {
    var w = UTIL.words(txt);
    return w ? Math.max(1, Math.round((w / 140) * 1.3)) : 0;
  }

  function estadoEscalada(prev, actual) {
    return actual > prev ? 'sube' : (actual === prev ? 'igual' : 'baja');
  }
  function escaladaHTML(slots, conAviso) {
    if (!slots || !slots.length) return '<p class="muted">Ajoute des blagues à l’escalier (pas 1) et on voit ici l’escalade des chutes avec TES blagues.</p>';
    var rows = slots.map(function (sl, i) {
      var c = blagueDeSlot(sl);
      var rem = (c && c.punchline) || (String(sl.texto || '').split('\n').filter(Boolean).pop() || sl.label);
      var est = i === 0 ? 'arranque' : estadoEscalada(slots[i - 1].tension, sl.tension);
      var consejo = est === 'arranque' ? 'Démarrage : commence doux.' : est === 'sube' ? 'Monte : la tension grandit.' : est === 'igual' ? 'Même niveau : monte d’un point, ou c’est ta chute finale.' : 'Baisse : la chute la plus forte reste pour la fin.';
      var bar = '';
      for (var t = 1; t <= 5; t++) bar += '<span class="bit-esc-bar' + (t <= sl.tension ? ' on' : '') + '"></span>';
      return '<div class="bit-esc-row"><span class="bit-esc-num">' + (i + 1) + '</span>' +
        '<span class="bit-esc-bars" title="Tension ' + sl.tension + ' sur 5">' + bar + '</span>' +
        '<span class="bit-esc-lab">' + UTIL.esc(sl.label) + '</span>' +
        '<span class="bit-esc-rem">« ' + UTIL.esc(recorte(rem, 70)) + '\u00bb</span>' +
        '<span class="bit-esc-est' + (est === 'baja' ? ' baja' : (est === 'igual' ? ' igual' : '')) + '">' + consejo + '</span></div>';
    }).join('');
    var cab = conAviso ? '<h4 class="bit-esc-t">B · L’escalade des chutes, avec TES blagues</h4>' : '';
    if (!conAviso) return cab + '<div class="bit-esc-lista">' + rows + '</div>';
    var maxT = Math.max.apply(null, slots.map(function (sl) { return sl.tension; }));
    var aviso = slots[slots.length - 1].tension < maxT
      ? window.NANARD.box('⚠️ Ta chute avec tension ' + maxT + ' n’est pas à la fin : la clôture paie la meilleure chute. Réordonne avec « Trier par tension » ou révise les tensions.')
      : window.NANARD.box('Escalade vue avec TES blagues : chaque ligne est une blague avec sa tension et sa chute. Si une ligne descend ou reste égale, monte sa tension ou coupe-la ; la dernière chute est celle que le public emporte.');
    return cab + '<div class="bit-esc-lista">' + rows + '</div>' + aviso;
  }
  N.escaladaHTML = escaladaHTML;

  N.renderBits = function (view, actions, arg) {
    view.classList.add('nb-flex');
    var filtroOrdenBt = 'recientes';
    var verArchBt = false;
    view.innerHTML =
      '<header class="page-head"><p class="page-kicker">Cahier</p><h2>Mes bits</h2>' +
      '<p class="page-sub">Un bit est une suite de blagues qui fonctionnent bien ensemble : même fil conducteur, escalade des chutes et transitions travaillées. Écris l’idée, transforme-la en blagues, associe-les en bits.</p></header>' +
      '<section class="nb-list"><h3>Mes bits (<span id="bit-count">0</span>)</h3>' +
      '<div class="nb-toolbar no-print"><label class="nb-buscar">Chercher <input id="bit-q" type="search" placeholder="titre, texte, callbacks…" autocomplete="off"></label>' +
      '<label class="nb-estado">État <select id="bit-f-estado"><option value="">Tous</option>' +
      ESTADOS.map(function (e) { return '<option>' + e + '</option>'; }).join('') +
      '</select></label>' + ordenSelectHTML('bit-orden', filtroOrdenBt) +
      '<button type="button" class="btn btn-sm btn-ghost" id="bit-arch-btn"></button><div id="bit-filtro" class="filtro-etq"></div></div>' +
      '<section class="nb-form nb-form-top"><details class="nb-form-crear"><summary id="bit-resumen">+ Ajouter un bit</summary>' +
      '<h3 class="nb-crear-titulo">Nouveau bit</h3>' +
      '<div id="bit-edit-aviso"></div>' +
      window.NANARD.box('Un bit est une suite de blagues qui fonctionnent bien ensemble : même fil conducteur, chaque chute prépare la suivante et les transitions se travaillent autant que les chutes. Chemin : nomme le bit et sa prémisse (1), crée l’escalier avec tes blagues et tes ponts (2), monte et affine le texte (3), clôture avec callbacks et phrase finale (4) et enregistre (5).') +
      '<fieldset class="origen-box bit-paso"><legend>1 · Nomme le bit : personnage, titre et prémisse</legend>' +
      window.NANARD.box('D’abord le nom et le fil : un bit est UNE opinion avec des blagues derrière, pas une liste. La prémisse décide quelles blagues entrent : celle qui ne la sert pas est de trop.') +
      '<div class="form-grid"><label>Personnage scénique' + selectPersonas('bit-persona', '') + '</label></div>' +
      '<div id="bit-persona-info"></div>' +
      '<div class="form-grid">' +
      '<label>Titre<input id="bit-titulo" type="text" placeholder="Le déménagement"></label>' +
      '<label>Sujet central<input id="bit-tema" type="text" placeholder="Déménagements, détachement…"></label>' +
      '</div>' +
      '<label>Prémisse (le fil qui unit toutes les blagues)' + nanardTip('L’opinion unique qui unit toutes les blagues du bit : si une blague ne la sert pas, elle est de trop.', 'Ma famille ne jette rien : nous sommes un musée avec des portes.') + '<textarea id="bit-premisa" rows="2"></textarea></label>' +
      '</fieldset>' +
      '<fieldset class="origen-box bit-paso"><legend>2 · Crée l’escalier avec tes blagues</legend>' +
      window.NANARD.box('Importe tes blagues avec « + Ajouter à l’escalier » : donne-leur ordre et tension, regarde l’escalade des chutes avec Nanard, écris le pont entre chaque paire (section D du builder) et monte le texte. L’escalier, c’est le bit.') +
      bitFuentesHTML() +
      '<div id="bit-import-res" class="muted"></div>' +
      '<div id="bit-builder" class="bit-builder" hidden></div>' +
      '</fieldset>' +
      '<fieldset class="origen-box sub"><legend>3 · Le texte du bit, déjà monté</legend>' +
      '<label>Texte complet' + nanardTip('Écris-le tel que tu le dirais en scène : ouverture, construction, chutes.') + '<textarea id="bit-texto" rows="8" class="mono"></textarea></label>' +
      window.NANARD.box('Ce texte naît seul : « Monter le texte du bit » (pas 2) réunit ton ouverture, tes blagues, chaque pont et ta clôture. Les transitions s’écrivent là, pont par pont, avec les questions de Nanard et un exemple avec TES blagues ; ici tu affines l’ensemble : rythme, tics, notes de scène.') +
      '<label>Notes (mise en situation, rythme, objets…)' + nanardTip('Où tu es, quel objet tu as en main, à quel rythme tu vas : la mise en scène s’écrit aussi.', 'Debout près d’une chaise comme si c’était la porte de la maison.') + '<textarea id="bit-notas" rows="2"></textarea></label>' +
      '</fieldset>' +
      '<fieldset class="origen-box sub"><legend>4 · L’escalade de tes blagues et la clôture</legend>' +
      '<div id="bit-escalada-res"></div>' +
      window.NANARD.box('Ici tu clôtures le bit : l’escalade du haut te rappelle si la chute la plus forte est à la fin. Les transitions s’écrivent là même, dans chaque pont : elles reprennent la chute précédente et ouvrent la scène suivante sans expliquer la blague. La durée se calcule seule avec ton texte, les callbacks font écho à une blague antérieure et la phrase de clôture universelle est ton opinion sans expliquer la blague.') +
      '<div class="form-grid">' +
      '<label>Durée (min)' + nanardTip('Il se calcule seul avec ton texte (~140 mots/min + 30 % de rires). Si tu le chronomètres en scène, écris ici ton temps réel : ta mesure l’emporte sur l’estimation.') + '<input id="bit-duracion" type="number" step="1" min="0"><span id="bit-dur-est" class="muted"></span></label>' +
      '</div>' +
      '<label>Tags' + nanardTip('Chutes supplémentaires après la principale, sans changer de sujet. Si une blague du bit porte l’étiquette « tag », sa chute apparaît ici seule.', '« Et en plus il a payé pour excès de bagages : la valise opinait aussi. »') + '<textarea id="bit-tags" rows="2"></textarea></label>' +
      '<label>Callbacks' + nanardTip('Écho d’une blague antérieure à la clôture : le public récompense la mémoire partagée. Si une blague du bit porte l’étiquette « callback », elle apparaît ici seule.', '«…comme les tickets : au cas où ».') + '<textarea id="bit-callbacks" rows="2"></textarea></label>' +
      '</div>' +
      '<label>Phrase de clôture générale' + nanardTip('La phrase qui clôture et rend universel : ton opinion sans expliquer la blague. Si une blague du bit porte l’étiquette « cierre », elle est proposée ici seule.', 'Dans cette maison, jeter est une démarche, jamais un acte.') + '<textarea id="bit-cierre" rows="2"></textarea></label>' +
      '</fieldset>' +
      '<fieldset class="origen-box sub"><legend>5 · Enregistrer le bit</legend>' +
      window.NANARD.box('Dernière vérification : la chute la plus forte est-elle à la fin ? Chaque transition reprend-elle la chute précédente ? Si les deux réponses sont oui, le bit tient une scène.') +
      '<div class="form-grid">' +
      '<label>État' + selectEstadosId('bit-estado', 'Idée') + '</label>' +
      '<label>Étiquettes (réutilisables)' + etqInput('bit-etq', '') + '</label></div>' +
      sugerenciasEtq('bit-etq') + etqDatalist() +
      '<input type="hidden" id="bit-origen">' +
      '<button type="button" class="btn" data-bit-add data-principal>Enregistrer le bit</button>' +
      '</fieldset>' +
      '</details></section>' +
      '<div id="bits-list"></div></section>';

    var list = view.querySelector('#bits-list');
    var builder = view.querySelector('#bit-builder');
    var slots = [];
    var puentes = {};
    var ejerciciosBit = {};
    var bitEditId = '';

    function textoDeChiste(c, det) {
      var partes = [];
      if (det.querySelector('.bi-premisa').checked && c.premisa) partes.push(c.premisa);
      if (det.querySelector('.bi-setup').checked) {
        var txt = [c.setup, c.punchline].filter(Boolean).join('\n');
        if (txt) partes.push(txt);
      }
      if (det.querySelector('.bi-tags').checked && c.tags) partes.push('Tag : ' + c.tags);
      return partes.join('\n\n');
    }
    function renderBuilder() {
      var res = view.querySelector('#bit-import-res');
      if (res) res.textContent = slots.length ? slots.length + ' blague' + (slots.length > 1 ? 's' : '') + ' dans l’escalier.' : '';
      if (!slots.length) { builder.hidden = true; builder.innerHTML = ''; return; }
      builder.hidden = false;
      var html = '<h4 class="bit-b-titulo">A · L’escalier : tes blagues, en ordre et avec tension</h4>' +
        '<div class="bit-esc">' + slots.map(function (sl, i) {
          return '<div class="bit-slot"' + (sl.tension >= 4 ? ' data-alta="1"' : '') + '>' +
            '<span class="bit-slot-num">' + (i + 1) + '</span>' +
            '<div class="bit-slot-main"><strong>' + UTIL.esc(sl.label) + '</strong>' +
            '<span class="bit-slot-txt">' + UTIL.esc(String(sl.texto).slice(0, 140)) + (String(sl.texto).length > 140 ? '\u2026' : '') + '</span></div>' +
            '<label class="bit-slot-ten">Tension' + nanardTip('1 = démarre doux, 5 = ta chute la plus forte. L’escalade doit monter : le 5 va à la fin.', '') +
            '<select data-ten="' + i + '">' + [1, 2, 3, 4, 5].map(function (n) { return '<option value="' + n + '"' + (sl.tension === n ? ' selected' : '') + '>' + n + '</option>'; }).join('') + '</select></label>' +
            '<div class="bit-slot-btns">' +
            '<button type="button" class="btn btn-sm btn-ghost" data-bit-up="' + i + '" title="Monter" aria-label="Monter la blague ' + (i + 1) + '">\u2191</button>' +
            '<button type="button" class="btn btn-sm btn-ghost" data-bit-down="' + i + '" title="Descendre" aria-label="Descendre la blague ' + (i + 1) + '">\u2193</button>' +
            '<button type="button" class="btn btn-sm btn-ghost btn-danger" data-bit-del="' + i + '" title="Couper du bit" aria-label="Couper la blague ' + (i + 1) + '">\u2715</button>' +
            '</div></div>';
        }).join('') + '</div>' +
        '<div class="bit-builder-actions"><button type="button" class="btn btn-ghost btn-sm" data-bit-sort>Trier par tension (escalade)</button></div>' +
        '<div id="bit-escalada-bit"></div>' +
        ejerciciosBitHTML(slots, ejerciciosBit, terminosDeSlots(slots));
      if (slots.length > 1) {
        html += '<h4 class="bit-b-titulo">D · Les transitions : un pont entre chaque paire de blagues</h4>' +
          window.NANARD.box('Le pont, c’est la transition : il reprend la chute précédente et ouvre la scène suivante sans expliquer aucune des deux blagues. Chaque pont a ses questions d’écriture et un exemple avec TES blagues : fais que le public ne remarque pas la couture.') +
          '<div class="bit-puentes">' + slots.slice(0, -1).map(function (sl, i) {
          var sig = slots[i + 1];
          return '<div class="bit-puente"><h5>Pont ' + (i + 1) + ' \u2192 ' + (i + 2) + '</h5>' +
            '<p class="bit-puente-origen">Reprend <strong>« ' + UTIL.esc(String(sl.label).slice(0, 50)) + '»</strong> et ouvre <strong>« ' + UTIL.esc(String(sig.label).slice(0, 50)) + '\u00bb</strong>.</p>' +
            ayudaPuenteHTML(sl, sig, i) +
            '<textarea data-puente="' + i + '" rows="2" placeholder="Écris le pont entre ces deux blagues…">' + UTIL.esc(puentes[i] || '') + '</textarea></div>';
        }).join('') + '</div>';
      }
      html += '<div class="bit-builder-actions"><button type="button" class="btn" data-bit-montar>Monter le texte du bit</button>' +
        '<span class="muted">Le texte se monte au pas 3 et c’est là que tu l’affines : rythme, notes et clôture.</span></div>' +
        '<div id="bit-montado-msg"></div>';
      builder.innerHTML = html;
      refrescarEscalada();
    }
    function normalizaEtq(s) {
      return String(s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').trim();
    }
    function rematesEtiquetados(variantes) {
      var out = [];
      slots.forEach(function (sl) {
        var c = blagueDeSlot(sl);
        if (!c) return;
        var etqs = etqDe(c);
        var idea = c.origenIdea ? STORE.data.ideas.filter(function (it) { return it.id === c.origenIdea; })[0] : null;
        if (idea) etqs = etqs.concat(etqDe(idea));
        var marcado = etqs.some(function (e) { return variantes.indexOf(normalizaEtq(e)) !== -1; });
        if (!marcado) return;
        var rem = c.punchline || (String(sl.texto || '').split('\n').filter(Boolean).pop() || '');
        if (rem && out.indexOf(rem) < 0) out.push(rem);
      });
      return out;
    }
    function rellenarRecogidos() {
      var rec = { 'bit-tags': rematesEtiquetados(['tag', 'tags']), 'bit-callbacks': rematesEtiquetados(['callback', 'callbacks', 'call back']), 'bit-cierre': rematesEtiquetados(['cierre', 'cierre general', 'frase de cierre']) };
      Object.keys(rec).forEach(function (id) {
        var el = view.querySelector('#' + id);
        if (el && !el.value.trim() && rec[id].length) el.value = rec[id].join('\n');
      });
    }

    function textoBitCompuesto() {
      var partes = [];
      if ((ejerciciosBit.apertura || '').trim()) partes.push(ejerciciosBit.apertura.trim());
      slots.forEach(function (sl, i2) {
        partes.push(sl.texto);
        if (puentes[i2]) partes.push(puentes[i2]);
      });
      if ((ejerciciosBit.cierre || '').trim()) partes.push(ejerciciosBit.cierre.trim());
      return partes.filter(Boolean).join('\n\n');
    }
    function actualizarTextoBit() {
      var texto = textoBitCompuesto();
      var est = view.querySelector('#bit-dur-est');
      if (est) est.textContent = texto ? '~' + duracionEstimada(texto) + ' min estimados' : '';
      rellenarRecogidos();
      if (!texto) return;
      var ta = view.querySelector('#bit-texto');
      if (ta) ta.value = texto;
      var dur = view.querySelector('#bit-duracion');
      if (dur && !dur.value && texto) dur.value = duracionEstimada(texto) || '';
      var st = view.querySelector('#bit-ej-status');
      if (st) {
        var w = UTIL.words(texto);
        st.textContent = 'Texte du bit mis à jour : ' + w + ' mots · ~' + duracionEstimada(texto) + ' min estimées';
      }
    }
    function refrescarEscalada() {
      var inB = view.querySelector('#bit-escalada-bit');
      if (inB) inB.innerHTML = escaladaHTML(slots, true);
      var res = view.querySelector('#bit-escalada-res');
      if (res) res.innerHTML = escaladaHTML(slots, false);
    }
    function refrescarEditAviso() {
      var av = view.querySelector('#bit-edit-aviso');
      var sm = view.querySelector('#bit-resumen');
      var bt = view.querySelector('[data-bit-add]');
      if (!bitEditId) {
        if (av) av.innerHTML = '';
        if (sm) sm.textContent = '+ Ajouter un bit';
        if (bt) bt.textContent = 'Enregistrer le bit';
        return;
      }
      var b = STORE.data.bits.filter(function (x) { return x.id === bitEditId; })[0];
      if (av) av.innerHTML = window.NANARD.box('Tu édites le bit « ' + UTIL.esc((b && b.titulo) || '') + '» : à l’enregistrement, tout le bit enregistré est remplacé (nom, escalier, ponts et texte). <button type="button" class="btn btn-sm btn-ghost" data-bit-edit-cancel>Sortir sans enregistrer</button>');
      if (sm) sm.textContent = 'Modification du bit : ' + ((b && b.titulo) || '');
      if (bt) bt.textContent = 'Enregistrer les changements du bit';
      var cb = av ? av.querySelector('[data-bit-edit-cancel]') : null;
      if (cb) cb.addEventListener('click', function () { bitEditId = ''; slots = []; puentes = {}; ejerciciosBit = {}; renderBuilder(); refrescarEditAviso(); });
    }
    function editarBitCompleto(b) {
      bitEditId = b.id;
      var campos = { '#bit-titulo': b.titulo, '#bit-tema': b.tema, '#bit-premisa': b.premisa, '#bit-texto': b.texto, '#bit-duracion': b.duracion, '#bit-tags': b.tags, '#bit-callbacks': b.callbacks, '#bit-cierre': b.cierre, '#bit-notas': b.notas, '#bit-etq': etqDe(b).join(', ') };
      Object.keys(campos).forEach(function (k) { var el = view.querySelector(k); if (el) el.value = campos[k] || ''; });
      var st = view.querySelector('#bit-estado'); if (st) st.value = b.estado || 'Idée';
      var og = view.querySelector('#bit-origen'); if (og) og.value = b.origenBlague || '';
      var pr = view.querySelector('#bit-persona'); if (pr) pr.value = b.personaId || '';
      var pi = view.querySelector('#bit-persona-info'); if (pi) pi.innerHTML = b.personaId ? personaJuegoHTML(b.personaId) : '';
      slots = (b.escalera || []).map(function (x) { return { id: x.id, label: x.label, texto: x.texto, tension: x.tension || 3 }; });
      puentes = {};
      (b.puentes || []).forEach(function (p2, i3) { if (String(p2 || '').trim()) puentes[i3] = p2; });
      ejerciciosBit = {};
      Object.keys(b.ejerciciosBit || {}).forEach(function (k) { ejerciciosBit[k] = b.ejerciciosBit[k]; });
      var det = view.querySelector('.nb-form-crear');
      if (det) det.open = true;
      renderBuilder();
      refrescarEditAviso();
      var t1 = view.querySelector('#bit-titulo');
      if (t1) t1.scrollIntoView({ behavior: 'smooth', block: 'center' });
      UTIL.toast('Édition du bit complet : nom, escalier, transitions et clôture. Enregistre quand tu as fini.');
    }
    function chequeoEscalada() {
      if (slots.length < 2) return '';
      var maxT = Math.max.apply(null, slots.map(function (sl) { return sl.tension; }));
      if (slots[slots.length - 1].tension < maxT) {
        return window.NANARD.box('⚠️ Ta blague avec tension ' + maxT + ' n’est pas à la fin de l’escalier : la chute la plus forte reste pour la clôture, ou le public paie deux fois pour la même chose.');
      }
      return window.NANARD.box('Escalade correcte : chaque blague monte vers la fin. Lis le texte monté à voix haute : si un pont explique plus qu’il ne connecte, coupe-le.');
    }
    builder.addEventListener('click', function (ev) {
      var b = ev.target.closest('button');
      if (!b) return;
      if (b.hasAttribute('data-bit-up') || b.hasAttribute('data-bit-down')) {
        var i = parseInt(b.getAttribute('data-bit-up') || b.getAttribute('data-bit-down'), 10);
        var j = b.hasAttribute('data-bit-up') ? i - 1 : i + 1;
        if (j < 0 || j >= slots.length) return;
        var tmp = slots[i]; slots[i] = slots[j]; slots[j] = tmp;
        var tp = puentes[i]; puentes[i] = puentes[j]; puentes[j] = tp;
        renderBuilder();
      } else if (b.hasAttribute('data-bit-del')) {
        var d = parseInt(b.getAttribute('data-bit-del'), 10);
        slots.splice(d, 1);
        puentes = {};
        renderBuilder();
      } else if (b.hasAttribute('data-bit-sort')) {
        slots.sort(function (a, b2) { return a.tension - b2.tension; });
        puentes = {};
        renderBuilder();
        UTIL.toast('Escalier trié par tension : révise les ponts.');
      } else if (b.hasAttribute('data-bit-montar')) {
        var texto = textoBitCompuesto();
        view.querySelector('#bit-texto').value = texto;
        var durM = view.querySelector('#bit-duracion');
        if (durM && !durM.value && texto) durM.value = duracionEstimada(texto) || '';
        var estM = view.querySelector('#bit-dur-est');
        if (estM) estM.textContent = texto ? '~' + duracionEstimada(texto) + ' min estimados' : '';
        rellenarRecogidos();
        var w = UTIL.words(texto);
        var faltan = [];
        slots.slice(0, -1).forEach(function (sl2, k) { if (!(puentes[k] || '').trim()) faltan.push((k + 1) + ' \u2192 ' + (k + 2)); });
        var msg = view.querySelector('#bit-montado-msg');
        if (msg) msg.innerHTML = '<p class="muted">Texte monté : ' + w + ' mots · ~' + duracionEstimada(texto) + ' min estimées.</p>' +
          (faltan.length ? window.NANARD.box('⚠️ Il manque des ponts entre ' + faltan.join(', ') + ' : le public remarque le saut. En haut, chaque pont a ses questions d’écriture et un exemple avec tes propres blagues.') : '') +
          chequeoEscalada();
        view.querySelector('#bit-texto').scrollIntoView({ behavior: 'smooth', block: 'center' });
        UTIL.toast('Texte du bit monté : révise-le et affine les transitions.');
      }
    });
    builder.addEventListener('change', function (ev) {
      var sel = ev.target.closest('select[data-ten]');
      if (sel) { slots[parseInt(sel.getAttribute('data-ten'), 10)].tension = parseInt(sel.value, 10); refrescarEscalada(); }
    });
    builder.addEventListener('input', function (ev) {
      var ta = ev.target.closest('textarea[data-puente]');
      if (ta) { puentes[parseInt(ta.getAttribute('data-puente'), 10)] = ta.value; }
      var ej = ev.target.closest('textarea[data-bit-ej]');
      if (ej) {
        var k = ej.getAttribute('data-bit-ej');
        ejerciciosBit[k] = ej.value;
        if (k === 'premisa') {
          var pm = view.querySelector('#bit-premisa');
          if (pm) pm.value = ej.value;
        }
      }
      if (ta || ej) actualizarTextoBit();
    });
    refrescarEscalada();
    refrescarEditAviso();
    var filtroBt = '';
    var filtroQBt = '';
    var filtroEstadoBt = '';
    var mHijBt = /^hijos-ch-(.+)$/.exec(arg || '');
    var filtroHijosBt = mHijBt ? mHijBt[1] : '';
    function refresh() {
      var todasBt = pasaFiltro(STORE.data.bits, filtroBt).filter(function (b) {
        if (filtroEstadoBt && b.estado !== filtroEstadoBt) return false;
        if (filtroHijosBt && b.origenBlague !== filtroHijosBt) return false;
        if (filtroQBt) {
          var blob = normTxt([b.titulo, b.tema, b.premisa, b.texto, b.punchlines, b.tags, b.callbacks].join(' '));
          if (blob.indexOf(filtroQBt) === -1) return false;
        }
        return true;
      });
      var archBt = todasBt.filter(function (b) { return b.estado === 'Archivé'; }).length;
      var bs = ordenarLista(tapaArchivados(todasBt, verArchBt, filtroEstadoBt), filtroOrdenBt, function (x) { return x.titulo; });
      var hayFiltroBt = !!filtroBt || !!filtroQBt || !!filtroEstadoBt || !!filtroHijosBt;
      view.querySelector('#bit-filtro').innerHTML = chipHijos(filtroHijosBt, 'chistes') + chipsEtiquetas(filtroBt);
      bindFiltroEtq(view.querySelector('#bit-filtro'), function (e) { filtroBt = e; }, refresh);
      var qhBt = view.querySelector('#bit-filtro [data-quit-hijos]');
      if (qhBt) qhBt.addEventListener('click', function () { filtroHijosBt = ''; refresh(); });
      view.querySelector('#bit-count').textContent = bs.length;
      view.querySelector('#bit-arch-btn').textContent = txtBtnArchivados(verArchBt, archBt);
      if (!bs.length) { list.innerHTML = '<p class="muted">' + (hayFiltroBt ? 'Aucun bit ne coïncide avec la recherche ou le filtre.' : 'Aucun bit pour l’instant. Ouvre « + Ajouter un bit » en haut, ou importe des blagues et travaille-les en ensemble.') + '</p>'; return; }
      list.innerHTML = bs.map(function (b) {
          var est = parseFloat(b.duracion) || duracionEstimada(b.texto);
        return '<details class="nb-card" data-tipo="bit" data-id="' + b.id + '" data-bit="' + b.id + '">' +
          '<summary><span class="sum-tit">' + UTIL.esc(b.titulo) + '</span><span class="sum-meta">' + listaEstados(b.estado) + ' <span class="chip">' + est + ' min est.</span> <small class="muted">' + UTIL.fmtDate(b.modificado) + '</small></span></summary>' +
          '<div class="card-usos">' + chipOrigen('chiste', b.origenChiste, 'chiste') + chipPersona(b.personaId) + chipUsos('bit', b.id) + '</div>' +
          etqChipsDe(b, true) +
          '<dl class="nb-dl">' +
          (b.tema ? '<div><dt>Sujet</dt><dd>' + UTIL.esc(b.tema) + '</dd></div>' : '') +
          (b.premisa ? '<div><dt>Prémisse</dt><dd>' + UTIL.esc(b.premisa) + '</dd></div>' : '') +
          (!((b.escalera && b.escalera.length) || (b.puentes && b.puentes.length)) && b.transiciones ? '<div><dt>Transitions</dt><dd>' + UTIL.esc(b.transiciones) + '</dd></div>' : '') +
          (b.cierre ? '<div><dt>Clôture générale</dt><dd>' + UTIL.esc(b.cierre) + '</dd></div>' : '') +
          (b.notas ? '<div><dt>Notes</dt><dd>' + UTIL.esc(b.notas) + '</dd></div>' : '') +
          '</dl>' +
          '<pre class="bit-texto mono">' + UTIL.esc(b.texto) + '</pre>' +
          '<div class="nb-actions">' +
          '<button type="button" class="btn btn-sm" data-bit-full="1" title="Édition guidée : escalier, ponts et exercices">Éditer complet (escalier et ponts)</button>' +
          '<button type="button" class="btn btn-sm btn-ghost" data-edit title="Champs de la fiche : titre, texte, notes, étiquettes…">Édition rapide</button>' +
          '<button type="button" class="btn btn-sm btn-ghost" data-a-texto>Ouvrir comme texte</button>' +
          '<button type="button" class="btn btn-sm btn-danger" data-del>🗑 Supprimer</button>' +
          '</div>' +
          '<div class="edit-zone" hidden>' +
          '<h5>Édition rapide</h5>' +
          '<div class="form-grid">' +
          '<label>Titre<input data-f="titulo" type="text" value="' + UTIL.esc(b.titulo) + '"></label>' +
          '<label>Sujet<input data-f="tema" type="text" value="' + UTIL.esc(b.tema) + '"></label>' +
          '</div>' +
          '<label>Prémisse' + nanardTip('L’opinion unique qui unit les blagues du bit.', 'Ma famille ne jette rien : nous sommes un musée avec des portes.') + '<textarea data-f="premisa" rows="2">' + UTIL.esc(b.premisa) + '</textarea></label>' +
          '<label>Texte complet' + nanardTip('Tel que tu le dirais en scène : ouverture, construction, chutes.') + '<textarea data-f="texto" rows="8" class="mono">' + UTIL.esc(b.texto) + '</textarea></label>' +
          '<div class="puentes-recap"><h5>Ponts (transitions entre blagues)</h5>' + nanardTip('Elles reprennent la chute précédente et ouvrent la scène suivante sans expliquer la blague. Elles s’écrivent dans l’escalier de l’édition complète.', 'Et il ne fait pas que garder des tickets : il discute aussi avec la boîte aux lettres.') + puentesRecapHTML(b) + '<button type="button" class="btn btn-sm btn-ghost" data-goto-full>Éditer complet (escalier et ponts)</button></div>' +
          '<label>Notes' + nanardTip('Où tu es, quel objet tu as en main, à quel rythme tu vas : la mise en scène s’écrit aussi.', 'Debout près d’une chaise comme si c’était la porte de la maison.') + '<textarea data-f="notas" rows="2">' + UTIL.esc(b.notas || '') + '</textarea></label>' +
          '<div class="form-grid">' +
          '<label>Durée (min)<input data-f="duracion" type="number" step="1" min="0" value="' + UTIL.esc(b.duracion) + '"></label>' +
          '<label>État' + selectEstados(b.estado) + '</label>' +
          '</div>' +
          '<div class="form-grid">' +
          '<label>Punchlines<textarea data-f="punchlines" rows="2">' + UTIL.esc(b.punchlines) + '</textarea></label>' +
          '<label>Tags<textarea data-f="tags" rows="2">' + UTIL.esc(b.tags) + '</textarea></label>' +
          '</div>' +
          '<label>Callbacks' + nanardTip('Échos de blagues antérieures pour la clôture.', '«…comme les tickets : au cas où ».') + '<textarea data-f="callbacks" rows="2">' + UTIL.esc(b.callbacks) + '</textarea></label>' +
          '<label>Phrase de clôture générale' + nanardTip('La morale comique : ton opinion sans expliquer la blague.', 'Dans cette maison, jeter est une démarche, jamais un acte.') + '<textarea data-f="cierre" rows="2">' + UTIL.esc(b.cierre || '') + '</textarea></label>' +
          '<label>Personnage scénique qui le raconte' + nanardTip('Son attitude et sa voix doivent se remarquer dans la façon dont le texte est écrit.') + '<select data-f="personaId">' + (STORE.getPersonas() || []).map(function (per) { return '<option value="' + UTIL.esc(per.id) + '"' + (per.id === b.personaId ? ' selected' : '') + '>' + UTIL.esc(per.nombre) + '</option>'; }).join('') + '</select></label>' +
          '<label>Étiquettes<input id="etq-ed-bit-' + b.id + '" data-f="etiquetas" type="text" list="etq-datalist" value="' + UTIL.esc(etqDe(b).join(', ')) + '"></label>' +
          sugerenciasEtq('etq-ed-bit-' + b.id) +
          '<button type="button" class="btn btn-sm" data-save-edit data-principal>Enregistrer les changements</button>' +
          '<button type="button" class="btn btn-sm btn-ghost" data-cancel-edit>Annuler</button>' +
          '</div></details>';
      }).join('');

      list.querySelectorAll('.nb-card').forEach(function (card) {
        var id = card.getAttribute('data-bit');
        var editZone = card.querySelector('.edit-zone');
        card.querySelector('[data-bit-full]').addEventListener('click', function () {
          var bfull = STORE.data.bits.filter(function (x) { return x.id === id; })[0];
          if (bfull) editarBitCompleto(bfull);
        });
        card.querySelector('[data-goto-full]').addEventListener('click', function () {
          var bfull = STORE.data.bits.filter(function (x) { return x.id === id; })[0];
          if (bfull) editarBitCompleto(bfull);
        });
        card.querySelector('[data-edit]').addEventListener('click', function () { editZone.hidden = !editZone.hidden; });
        card.querySelector('[data-cancel-edit]').addEventListener('click', function () { editZone.hidden = true; });
        card.querySelector('[data-save-edit]').addEventListener('click', function () {
          var campos = {};
          card.querySelectorAll('[data-f]').forEach(function (el) { campos[el.getAttribute('data-f')] = el.value; });
          STORE.updateBit(id, campos);
          refresh();
          UTIL.toast('Bit mis à jour.');
        });
        card.querySelector('[data-del]').addEventListener('click', function () {
          if (window.confirm('Supprimer ce bit définitivement ?')) { STORE.deleteBit(id); refresh(); }
        });
        card.querySelector('[data-a-texto]').addEventListener('click', function () {
          var b = STORE.data.bits.find(function (x) { return x.id === id; });
          if (!b) return;
          var pares = [];
          var oc = STORE.data.chistes.filter(function (x) { return x.id === b.origenChiste; })[0];
          if (oc) {
            if (oc.punchline) pares.push({ txt: oc.punchline, rol: 'Chute' });
            if (oc.tags) pares.push({ txt: 'Tag : ' + oc.tags, rol: 'Tag' });
            if (oc.premisa) pares.push({ txt: oc.premisa, rol: 'Prémisse' });
            if (oc.setup) pares.push({ txt: oc.setup, rol: 'Préparation' });
          }
          String(b.punchlines || '').split('\n').forEach(function (l) {
            l = l.trim();
            if (l) pares.push({ txt: l, rol: 'Chute' });
          });
          String(b.tags || '').split('\n').forEach(function (l) {
            l = l.trim();
            if (l) pares.push({ txt: l, rol: 'Tag' });
          });
          var t = STORE.addTexto({
            titulo: b.titulo, contenido: b.texto, estado: b.estado, bitId: id, personaId: b.personaId || '',
            estructuraAnclada: estructuraDesdeTexto(b.texto, pares)
          });
          window.location.hash = '#/texto/' + t.id;
        });
      });
      bindEtqItem(list, refresh);
      bindSugerenciasEtq(list);
      bindTecnicaPicker(list);
      refrescarSugerencias(view);
    }

    view.querySelectorAll('[data-bit-src-copy]').forEach(function (b) {
      b.addEventListener('click', function () {
        var c = STORE.data.chistes.filter(function (x) { return x.id === b.getAttribute('data-bit-src-copy'); })[0];
        if (!c) return;
        var det = b.closest('.bit-src');
        var texto = textoDeChiste(c, det);
        if (!texto) { view.querySelector('#bit-import-res').textContent = 'Marque au moins une case pour ajouter cette blague.'; return; }
        if (slots.some(function (sl) { return sl.id === c.id; })) { UTIL.toast('Cette blague est déjà dans l’escalier.', 'err'); return; }
        slots.push({ id: c.id, label: c.premisa || c.setup || 'Blague', texto: texto, tension: 3 });
        if (!view.querySelector('#bit-origen').value) view.querySelector('#bit-origen').value = c.id;
        if (c.premisa && !view.querySelector('#bit-premisa').value) view.querySelector('#bit-premisa').value = c.premisa;
        rellenarRecogidos();
        renderBuilder();
        builder.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        UTIL.toast('Blague ajoutée à l’escalier (l’originale ne change pas). À elle un pont si elle a un voisin.');
      });
    });
    view.querySelector('#bit-persona').addEventListener('change', function (e) {
      view.querySelector('#bit-persona-info').innerHTML = e.target.value ? personaJuegoHTML(e.target.value) : '';
    });
    bindSugerenciasEtq(view);
    bindTecnicaPicker(view);

    view.querySelector('#bit-q').addEventListener('input', UTIL.debounce(function (e) {
      filtroQBt = normTxt(e.target.value.trim());
      refresh();
    }, 150));
    view.querySelector('#bit-f-estado').addEventListener('change', function (e) {
      filtroEstadoBt = e.target.value;
      refresh();
    });
    view.querySelector('#bit-orden').addEventListener('change', function (e) {
      filtroOrdenBt = e.target.value;
      refresh();
    });
    view.querySelector('#bit-arch-btn').addEventListener('click', function () {
      verArchBt = !verArchBt;
      refresh();
    });
    view.querySelector('[data-bit-add]').addEventListener('click', function () {
      var tit = view.querySelector('#bit-titulo').value.trim();
      var txt = view.querySelector('#bit-texto').value.trim();
      if (!tit || !txt) { UTIL.toast('Un bit a besoin d’un titre et d’un texte.', 'err'); return; }
      var eraEdicion = !!bitEditId;
      var campos = {
        titulo: tit, tema: view.querySelector('#bit-tema').value, premisa: view.querySelector('#bit-premisa').value,
        texto: txt, duracion: view.querySelector('#bit-duracion').value || duracionEstimada(txt), punchlines: rematesDeSlots(slots).join('\n'),
        tags: view.querySelector('#bit-tags').value || rematesEtiquetados(['tag', 'tags']).join('\n'), callbacks: view.querySelector('#bit-callbacks').value || rematesEtiquetados(['callback', 'callbacks', 'call back']).join('\n'),
        cierre: view.querySelector('#bit-cierre').value || rematesEtiquetados(['cierre', 'cierre general', 'frase de cierre']).join('\n'), notas: view.querySelector('#bit-notas').value,
        etiquetas: etqDe({ etiquetas: view.querySelector('#bit-etq').value }),
        estado: view.querySelector('#bit-estado').value,
        origenChiste: view.querySelector('#bit-origen').value, personaId: view.querySelector('#bit-persona').value,
        escalera: slots.map(function (sl) { return { id: sl.id, label: sl.label, texto: sl.texto, tension: sl.tension }; }),
        puentes: slots.slice(0, -1).map(function (sl, i2) { return puentes[i2] || ''; }),
        ejerciciosBit: ejerciciosBit
      };
      if (eraEdicion) { STORE.updateBit(bitEditId, campos); } else { STORE.addBit(campos); }
      ['bit-titulo', 'bit-tema', 'bit-premisa', 'bit-texto', 'bit-duracion', 'bit-tags', 'bit-callbacks', 'bit-cierre', 'bit-notas', 'bit-etq'].forEach(function (i) { view.querySelector('#' + i).value = ''; });
      slots = [];
      puentes = {};
      ejerciciosBit = {};
      bitEditId = '';
      renderBuilder();
      refrescarEditAviso();
      view.querySelector('#bit-origen').value = '';
      view.querySelector('#bit-persona-info').innerHTML = '';
      refresh();
      window.scrollTo(0, 0);
      UTIL.toast(eraEdicion ? 'Bit mis à jour : nom, escalier, transitions et texte enregistrés.' : 'Bit enregistré dans la bibliothèque. Il est en haut de la liste.');
      if (window.APP) window.APP.refreshProgress();
    });

    var mOrB = /^origen-(.+)$/.exec(arg || '');
    if (mOrB) {
      var chOr = STORE.data.chistes.filter(function (x) { return x.id === mOrB[1]; })[0];
      var btnOr = chOr ? view.querySelector('[data-bit-src-copy="' + mOrB[1] + '"]') : null;
      if (btnOr) {
        var detOrB = view.querySelector('.nb-form-crear');
        if (detOrB) detOrB.open = true;
        btnOr.click();
        var avOrB = view.querySelector('#bit-edit-aviso');
        if (avOrB) avOrB.innerHTML = window.NANARD.box('Tu crées un bit à partir de la blague « ' + UTIL.esc(recorte(chOr.premisa || chOr.setup || 'Blague', 60)) + '» : il est déjà dans l’escalier. Ajoute d’autres blagues, écris les ponts et clôture avec un callback. Rien n’est enregistré avant d’appuyer sur Enregistrer le bit.');
      }
    }

    refresh();
    if (window.EXPORTER) window.EXPORTER.mount(actions, { type: 'cuaderno-seccion', titulo: 'Mis bits' });
  };

  /* ================= Persona escénica ================= */
  var PERSONA_CAMPOS = [
    { key: 'comoMeVen', label: 'Comment je veux qu’ils me voient en scène', guia: 'Question : avec quels deux ou trois mots veux-tu qu’on se souvienne de toi ce soir ?' },
    { key: 'comoSoy', label: 'Comment je suis en vrai (selon les miens)', guia: 'Question : que dirait de toi ta famille, sans filtres et avec des exemples ?' },
    { key: 'quieroDominar', label: 'Ce que je veux dominer ou faire craindre et respecter', guia: 'Question : qu’aimerais-tu que le public te respecte, de force ?' },
    { key: 'meCuesta', label: 'Ce qui m’est difficile de reconnaître', guia: 'Question : qu’est-ce que tu préfères que personne ne remarque de toi ? Là se trouve d’habitude le matériel.' },
    { key: 'critico', label: 'Ce que je critique chez les autres (et que je fais aussi)', guia: 'Question : qu’est-ce qui te sort de tes gonds chez les autres ? Et quand c’est toi qui le fais ?' },
    { key: 'superior', label: 'De quoi je me sens supérieur', guia: 'Question : de quoi te sens-tu supérieur sans le dire à voix haute ?' },
    { key: 'inseguro', label: 'De quoi je me sens peu sûr', guia: 'Question : de quoi doutes-tu de ta compétence, encore aujourd’hui ?' },
    { key: 'contradiccionCentral', label: 'Ma contradiction centrale (image extérieure / réalité intérieure)', guia: 'Question : complète les deux parties — de dehors j’ai l’air… / au fond je suis…' },
    { key: 'defectoSuperpoder', label: 'Mon défaut transformé en superpouvoir comique', guia: 'Question : quel défaut à toi fait rire quand tu le racontes en détail ?' },
    { key: 'actitud', label: 'Mon attitude dominante en scène (nerfs, arrogance, tendresse, colère…)' , guia: 'Question : quelle émotion commande quand tu racontes quelque chose : colère, tendresse, arrogance, nerfs ?' }
  ];
  N.PERSONA_CAMPOS = PERSONA_CAMPOS;

  N.renderPersona = function (view, actions) {
    var editando = false;
    var dirty = false;
    function render() {
      var personas = STORE.getPersonas();
      var activa = STORE.personaActivaObj() || personas[0] || { id: '', nombre: '', campos: {}, notas: '' };
      var p = activa.campos || {};
      var head = '<header class="page-head"><p class="page-kicker">Cahier</p><h2>Mes personnages — personnages scéniques</h2>' +
        '<p class="page-sub">Chaque carte est un personnage avec sa propre fiche et ses notes ; celui qui est actif nourrit tes idées, blagues, bits et textes.</p></header>' +
        window.NANARD.box('Ne la remplis pas d’un coup : une question par jour. Le personnage scénique naît du choc entre comment tu veux qu’on te voie et comment tu es vraiment ; si ton personnage ne veut rien en scène, il ne fait que réciter. Les champs vides sont du matériel en attente, pas un échec.');
      var cards = '<section class="section"><h3>Mes personnages (' + personas.length + ')</h3><div class="section-body"><div class="per-grid">' +
        personas.map(function (per) {
          var cp = per.campos || {};
          var llenos = PERSONA_CAMPOS.filter(function (c) { return (cp[c.key] || '').trim(); }).length;
          var prev = [cp.actitud, cp.contradiccionCentral].filter(Boolean).map(function (x) { return String(x).slice(0, 90); }).join(' \u00b7 ');
          return '<article class="per-card' + (per.id === activa.id ? ' per-activa' : '') + '">' +
            '<h4>' + UTIL.esc(per.nombre) + (per.id === activa.id ? ' <span class="chip chip-mod-ok">actif</span>' : '') + '</h4>' +
            '<p class="muted">' + llenos + ' de ' + PERSONA_CAMPOS.length + ' champs remplis</p>' +
            (prev ? '<p class="per-prev">' + UTIL.esc(prev) + '\u2026</p>' : '<p class="muted">Sans attitude ni contradiction pour l’instant : commence par là.</p>') +
            '<div class="nb-actions">' +
            (per.id === activa.id ? '' : '<button type="button" class="btn btn-sm btn-ghost" data-per-usar="' + per.id + '">Utiliser ce personnage</button>') +
            '<button type="button" class="btn btn-sm" data-per-editar="' + per.id + '">Modifier</button>' +
            '</div></article>';
        }).join('') +
        '</div><div class="nb-actions"><button type="button" class="btn" data-per-nueva>+ Nouveau personnage</button></div></div></section>';
      var ficha = '<section class="nb-form">' +
        '<h3 class="nb-crear-titulo">Fiche de ' + UTIL.esc(activa.nombre) + '</h3>' +
        '<div class="form-grid">' +
        PERSONA_CAMPOS.map(function (c) {
          return '<label>' + UTIL.esc(c.label) + nanardTip(c.guia || 'Écris sans censure ; personne ne lit ceci à part toi.') + '<textarea id="per-' + c.key + '" rows="3">' + UTIL.esc(p[c.key] || '') + '</textarea></label>';
        }).join('') +
        '</div>' +
        '<label>Notes générales<textarea id="per-notas" rows="4">' + UTIL.esc(activa.notas || '') + '</textarea></label>' +
        '<div class="nb-actions">' +
        '<button type="button" class="btn" data-per-save>Enregistrer les changements</button>' +
        '<button type="button" class="btn btn-ghost" data-per-volver>Revenir aux cartes</button>' +
        '<button type="button" class="btn btn-ghost" data-per-nueva>+ Nouveau personnage</button>' +
        (personas.length > 1 ? '<button type="button" class="btn btn-ghost btn-danger" data-per-borrar>Supprimer ce personnage</button>' : '') +
        '</div>' +
        '<p class="muted" id="per-fecha">' + (activa.actualizado ? 'Dernière mise à jour : ' + UTIL.fmtDate(activa.actualizado) : 'Tu n’as pas encore enregistré cette fiche.') + '</p>' +
        '</section>' +
        '<section class="section"><h3>Conseils pour travailler cette fiche</h3><div class="section-body">' +
        '<ul><li>Ne la complète pas d’un coup : les modules 06 et 07 te donneront du matériel réel.</li>' +
        '<li>La « réalité intérieure » est la plus précieuse ; le public rit de la vérité.</li>' +
        '<li>Si une contradiction te fait un peu honte, c’est probablement ton meilleur matériel.</li>' +
        '<li>Relis la fiche après chaque open mic : la scène ajoute toujours de l’information.</li></ul></div></section>';
      view.innerHTML = head + (editando ? ficha : cards);

      view.querySelectorAll('[data-per-usar]').forEach(function (b) {
        b.addEventListener('click', function () {
          STORE.setPersonaActiva(b.getAttribute('data-per-usar'));
          render();
          if (window.APP && window.APP.refreshProgress) window.APP.refreshProgress();
          UTIL.toast('Personnage scénique activé.');
        });
      });
      view.querySelectorAll('[data-per-editar]').forEach(function (b) {
        b.addEventListener('click', function () {
          STORE.setPersonaActiva(b.getAttribute('data-per-editar'));
          editando = true;
          render();
        });
      });
      view.querySelector('[data-per-nueva]').addEventListener('click', function () {
        var nom = window.prompt('Nom du nouveau personnage scénique (par exemple : Alter ego, Moi de club) :', '');
        if (!nom || !nom.trim()) return;
        STORE.addPersona(nom.trim());
        editando = true;
        render();
        if (window.APP && window.APP.refreshProgress) window.APP.refreshProgress();
        UTIL.toast('Personnage scénique créé et activé.');
      });
      if (editando) {
        view.querySelectorAll('.nb-form textarea').forEach(function (t) {
          t.addEventListener('input', function () { dirty = true; });
        });
        view.querySelector('[data-per-save]').addEventListener('click', function () {
          var campos = {};
          PERSONA_CAMPOS.forEach(function (c) { campos[c.key] = view.querySelector('#per-' + c.key).value; });
          STORE.savePersona(campos, view.querySelector('#per-notas').value);
          dirty = false;
          view.querySelector('#per-fecha').textContent = 'Dernière mise à jour : ' + UTIL.fmtDate(STORE.personaActivaObj().actualizado);
          UTIL.toast('Personnage scénique enregistré.');
        });
        view.querySelector('[data-per-volver]').addEventListener('click', function () {
          if (dirty && !window.confirm('Il y a des changements non enregistrés dans cette fiche. Revenir et les perdre ?')) return;
          editando = false;
          render();
        });
        if (personas.length > 1) {
          view.querySelector('[data-per-borrar]').addEventListener('click', function () {
            if (!window.confirm('Supprimer le personnage scénique "' + activa.nombre + '" ? Ses notes seront perdues.')) return;
            STORE.deletePersona(activa.id);
            editando = false;
            render();
            if (window.APP && window.APP.refreshProgress) window.APP.refreshProgress();
            UTIL.toast('Personnage scénique supprimé.');
          });
        }
      }
    }
    render();
    if (window.EXPORTER) window.EXPORTER.mount(actions, { type: 'persona', titulo: 'Mon personnage scénique' });
  };

  /* ================= Biblioteca de textos ================= */
  function puentesRecapHTML(b) {
    var esc = (b.escalera || []).map(function (e) { return e.label; });
    var pu = b.puentes || [];
    if (!pu.length) return '<p class="muted">Sans ponts pour l’instant : ils s’écrivent dans l’escalier de l’édition complète.</p>';
    return '<ul class="compact">' + pu.map(function (p, i) {
      var de = esc[i] || 'Blague ' + (i + 1);
      var a = esc[i + 1] || 'Blague ' + (i + 2);
      return '<li><strong>' + UTIL.esc(de) + ' → ' + UTIL.esc(a) + '</strong>: ' + (p ? UTIL.esc(p) : '<span class="muted">pont vide</span>') + '</li>';
    }).join('') + '</ul>';
  }
  function bitsChecksHTML() {
    var bs = STORE.data.bits || [];
    if (!bs.length) return '<p class="muted">Tu n’as pas encore de bits : crée-en dans Mes bits pour pouvoir composer des textes à partir d’eux.</p>';
    return '<div class="bit-checks">' + bs.map(function (b) {
      var min = duracionEstimada(b.texto);
      var per = personaNombre(b.personaId);
      return '<label class="bit-check"><span class="bit-check-head"><input type="checkbox" value="' + b.id + '">' +
        '<strong>' + UTIL.esc(b.titulo) + '</strong>' +
        '<span class="chip">' + min + ' min est.</span>' +
        '<span class="chip">' + UTIL.esc(b.estado) + '</span>' +
        (per ? '<span class="chip chip-mod-ok">🎭 ' + UTIL.esc(per) + '</span>' : '') +
        '</span>' + (b.premisa ? '<span class="muted bit-check-prev">' + UTIL.esc(String(b.premisa).slice(0, 100)) + '</span>' : '<span class="muted bit-check-prev">' + UTIL.esc(String(b.texto || '').slice(0, 100)) + '</span>') +
        '<details class="bit-check-det"><summary>Voir le résumé rapide</summary><span class="bit-check-res">' +
        (per ? '<span><strong>Personnage :</strong> ' + UTIL.esc(per) + '</span>' : '') +
        (b.premisa ? '<span><strong>Narration :</strong> ' + UTIL.esc(String(b.premisa).slice(0, 140)) + '</span>' : '') +
        (b.punchlines ? '<span><strong>Chute :</strong> ' + UTIL.esc(String(b.punchlines).split('\n')[0].slice(0, 120)) + '</span>' : '') +
        (b.callbacks ? '<span><strong>Callbacks :</strong> ' + UTIL.esc(String(b.callbacks).slice(0, 100)) + '</span>' : '') +
        ' <a href="#/bits">Éditer ce bit dans Mes bits</a>' +
        '</span></details>' +
        '</label>';
    }).join('') + '</div>';
  }
  N.renderTextos = function (view, actions, arg) {
    view.classList.add('nb-flex');
    var filtroOrdenTx = 'recientes';
    var verArchTx = false;
    view.innerHTML = '<header class="page-head"><p class="page-kicker">Cahier</p><h2>Mes textes</h2>' +
      '<p class="page-sub">Documents indépendants avec historique de versions : chaque enregistrement garde la version précédente ; tu peux les comparer et les restaurer. On n’écrase jamais en silence.</p></header>' +
      '<section class="nb-form nb-form-top"><details class="nb-form-crear"><summary>+ Ajouter un texte</summary>' +
      '<h3 class="nb-crear-titulo">Nouveau texte</h3>' +
      window.NANARD.box('Un texte est un ensemble de bits avec un fil conducteur. Structure suggérée : 1) Ouverture — ton meilleur bit court ou la promesse du show. 2) Développement — enchaîne les bits par sujet ou par personnage : que chaque chute prépare la suivante. 3) Chute cumulée — garde la plus forte pour la fin. 4) Callback final — reprends une chute antérieure : le public récompense la mémoire partagée. Dans l’éditeur, tu sélectionneras chaque morceau de texte et tu lui mettras sa pastille (Préparation, Chute, Acting…).') +
      '<label>Titre<input id="tx-titulo" type="text" placeholder="Mon premier texte de 5 minutes"></label>' +
      '<label>Étiquettes (réutilisables)' + etqInput('tx-etq', '') + '</label>' +
      sugerenciasEtq('tx-etq') + etqDatalist() +
      '<div class="form-grid"><label>Personnage scénique qui raconte' + selectPersonas('tx-persona', '') + '</label></div>' +
      '<div id="tx-persona-info"></div>' +
      '<button type="button" class="btn" data-tx-add data-principal>Créer le texte</button></details></section>' +
      '<section class="nb-form nb-form-top"><details class="nb-form-crear tx-componer"><summary>Composer à partir de mes bits (copie unique)</summary>' +
      '<h3 class="nb-crear-titulo">Composer depuis des bits</h3>' +
      '<div id="tx-bits">' + bitsChecksHTML() + '</div>' +
      '<p class="muted">Un texte nouveau est créé avec le contenu des bits unis : les bits originaux ne sont pas modifiés et restent enregistrés comme matériel utilisé du texte.</p>' +
      '<button type="button" class="btn" data-tx-add data-principal>Créer le texte</button></details></section>' +
      '<section class="nb-list"><h3>Mes textes (<span id="tx-count">0</span>)</h3>' +
      '<div class="nb-toolbar no-print"><label class="nb-buscar">Chercher <input id="tx-q" type="search" placeholder="titre, contenu…" autocomplete="off"></label>' +
      '<label class="nb-estado">État <select id="tx-f-estado"><option value="">Tous</option>' +
      ESTADOS.map(function (e) { return '<option>' + e + '</option>'; }).join('') +
      '</select></label>' + ordenSelectHTML('tx-orden', filtroOrdenTx) +
      '<button type="button" class="btn btn-sm btn-ghost" id="tx-arch-btn"></button><div id="tx-filtro" class="filtro-etq"></div></div>' +
      '<div id="textos-list"></div></section>' +
      '<section class="section an-viejos" hidden><h3>Analyses antérieures (analyseur classique)</h3><div class="section-body an-viejos-lista"></div></section>';

    var list = view.querySelector('#textos-list');
    var filtroTx = '';
    var filtroQTx = '';
    var filtroEstadoTx = '';
    var mHijTx = /^hijos-(idea|ch|bit)-(.+)$/.exec(arg || '');
    var filtroHijosTx = mHijTx ? { tipo: mHijTx[1], id: mHijTx[2] } : null;
    function refresh() {
      var todasTx = pasaFiltro(STORE.data.textos, filtroTx).filter(function (t) {
        if (filtroEstadoTx && t.estado !== filtroEstadoTx) return false;
        if (filtroHijosTx) {
          var matsTx = t.materiales || [];
          if (filtroHijosTx.tipo === 'idea') { if (t.ideaId !== filtroHijosTx.id && !matsTx.some(function (m) { return m.tipo === 'idea' && m.id === filtroHijosTx.id; })) return false; }
          else if (filtroHijosTx.tipo === 'ch') { if (!matsTx.some(function (m) { return m.tipo === 'chiste' && m.id === filtroHijosTx.id; })) return false; }
          else if (t.bitId !== filtroHijosTx.id && !matsTx.some(function (m) { return m.tipo === 'bit' && m.id === filtroHijosTx.id; })) return false;
        }
        if (filtroQTx) {
          var blob = normTxt([t.titulo, t.contenido].join(' '));
          if (blob.indexOf(filtroQTx) === -1) return false;
        }
        return true;
      });
      var archTx = todasTx.filter(function (t) { return t.estado === 'Archivé'; }).length;
      var ts = ordenarLista(tapaArchivados(todasTx, verArchTx, filtroEstadoTx), filtroOrdenTx, function (x) { return x.titulo; });
      var hayFiltroTx = !!filtroTx || !!filtroQTx || !!filtroEstadoTx || !!filtroHijosTx;
      view.querySelector('#tx-filtro').innerHTML = (filtroHijosTx ? chipHijos(filtroHijosTx.id, filtroHijosTx.tipo === 'idea' ? 'ideas' : (filtroHijosTx.tipo === 'ch' ? 'chistes' : 'bits')) : '') + chipsEtiquetas(filtroTx);
      bindFiltroEtq(view.querySelector('#tx-filtro'), function (e) { filtroTx = e; }, refresh);
      var qhTx = view.querySelector('#tx-filtro [data-quit-hijos]');
      if (qhTx) qhTx.addEventListener('click', function () { filtroHijosTx = null; refresh(); });
      view.querySelector('#tx-count').textContent = ts.length;
      view.querySelector('#tx-arch-btn').textContent = txtBtnArchivados(verArchTx, archTx);
      if (!ts.length) { list.innerHTML = '<p class="muted">' + (hayFiltroTx ? 'Aucun texte ne coïncide avec la recherche ou le filtre.' : 'Aucun texte pour l’instant. Ouvre « + Ajouter un texte » en haut, ou transforme une idée ou un bit en texte.') + '</p>'; return; }
      list.innerHTML = ts.map(function (t) {
        var min = duracionEstimada(t.contenido);
        return '<details class="nb-card" data-tipo="texto" data-id="' + t.id + '"><summary><span class="sum-tit"><a href="#/texto/' + t.id + '">' + UTIL.esc(t.titulo) + '</a></span>' +
          '<span class="sum-meta">' + listaEstados(t.estado) + ' <span class="chip">' + min + ' min est.</span> <span class="chip">' + t.versiones.length + ' version(s)</span> <small class="muted">' + UTIL.fmtDate(t.modificado) + '</small></span></summary>' +
          '<div class="card-usos">' + (t.ideaId ? chipOrigen('idea', t.ideaId, 'idea') : '') + (t.bitId ? chipOrigen('bit', t.bitId, 'bit') : '') + chipPersona(t.personaId) + chipUsos('texto', t.id) + '</div>' +
          etqChipsDe(t, true) +
          '<p class="muted">Créé : ' + UTIL.fmtDate(t.creado) + ' · Dernière modification : ' + UTIL.fmtDate(t.modificado) + '</p>' +
          '<div class="nb-actions">' +
          '<a class="btn btn-sm btn-ghost" href="#/texto/' + t.id + '">Ouvrir l’éditeur</a>' +
          '<a class="btn btn-sm btn-ghost" href="#/ensayo/texto-' + t.id + '" title="Ouvrir cette pièce dans la vue de répétition">🎤 Répéter cette pièce</a>' +
          '<button type="button" class="btn btn-sm btn-danger" data-del="' + t.id + '">🗑 Supprimer</button>' +
          '</div></details>';
      }).join('');
      list.querySelectorAll('[data-del]').forEach(function (b) {
        b.addEventListener('click', function () {
          if (window.confirm('Supprimer ce texte et toutes ses versions ? Cette action est irréversible.')) {
            STORE.deleteTexto(b.getAttribute('data-del'));
            refresh();
            UTIL.toast('Texte supprimé.');
          }
        });
      });
      bindEtqItem(list, refresh);
      bindSugerenciasEtq(list);
      bindTecnicaPicker(list);
      refrescarSugerencias(view);
    }

    bindSugerenciasEtq(view);
    bindTecnicaPicker(view);
    view.querySelector('#tx-persona').addEventListener('change', function (e) {
      view.querySelector('#tx-persona-info').innerHTML = e.target.value ? personaJuegoHTML(e.target.value) : '';
    });
    view.querySelector('#tx-q').addEventListener('input', UTIL.debounce(function (e) {
      filtroQTx = normTxt(e.target.value.trim());
      refresh();
    }, 150));
    view.querySelector('#tx-f-estado').addEventListener('change', function (e) {
      filtroEstadoTx = e.target.value;
      refresh();
    });
    view.querySelector('#tx-orden').addEventListener('change', function (e) {
      filtroOrdenTx = e.target.value;
      refresh();
    });
    view.querySelector('#tx-arch-btn').addEventListener('click', function () {
      verArchTx = !verArchTx;
      refresh();
    });
    function txCrear() {
      var tit = view.querySelector('#tx-titulo').value.trim();
      if (!tit) { UTIL.toast('Donne un titre au texte.', 'err'); return; }
      var elegidos = Array.prototype.slice.call(view.querySelectorAll('#tx-bits input:checked')).map(function (i) { return i.value; });
      var partes = [];
      elegidos.forEach(function (bid) {
        var b = STORE.data.bits.filter(function (x) { return x.id === bid; })[0];
        if (b) partes.push(b.texto || '');
      });
      var t = STORE.addTexto({
        titulo: tit,
        contenido: partes.join('\n\n'),
        etiquetas: view.querySelector('#tx-etq').value.split(',').map(function (s) { return s.trim(); }).filter(Boolean),
        bitId: elegidos[0] || '',
        personaId: view.querySelector('#tx-persona').value,
        estado: elegidos.length ? 'Première version' : 'Idée'
      });
      elegidos.forEach(function (bid) { if (bid !== elegidos[0]) STORE.registrarUsoTexto(t.id, 'bit', bid); });
      view.querySelector('#tx-titulo').value = '';
      view.querySelector('#tx-etq').value = '';
      refresh();
      if (elegidos.length) UTIL.toast('Texte créé à partir de ' + elegidos.length + ' bit(s), comme copie unique.');
      window.location.hash = '#/texto/' + t.id;
    }
    Array.prototype.forEach.call(view.querySelectorAll('[data-tx-add]'), function (bAdd) { bAdd.addEventListener('click', txCrear); });

    (function () {
      var ans = STORE.data.analisis || [];
      if (!ans.length) return;
      var sec = view.querySelector('.an-viejos');
      sec.hidden = false;
      view.querySelector('.an-viejos-lista').innerHTML = ans.map(function (a) {
        return '<article class="item-row"><span class="item-main"><strong>' + UTIL.esc(a.titulo) + '</strong>' +
          '<span class="muted"> · ' + UTIL.words(a.texto) + ' palabras · ' + UTIL.fmtDate(a.modificado) + '</span></span>' +
          '<button type="button" class="btn btn-sm btn-ghost" data-an-a-texto="' + a.id + '">Transformer en texte</button></article>';
      }).join('');
      view.querySelectorAll('[data-an-a-texto]').forEach(function (b) {
        b.addEventListener('click', function () {
          var a = ans.filter(function (x) { return x.id === b.getAttribute('data-an-a-texto'); })[0];
          if (!a) return;
          var t2 = STORE.addTexto({ titulo: a.titulo.replace(/^Análisis: /, ''), contenido: a.texto, estado: 'Première version' });
          UTIL.toast('Analyse transformée en texte : maintenant tu le marques avec des pastilles dans l’éditeur.');
          window.location.hash = '#/texto/' + t2.id;
          window.dispatchEvent(new HashChangeEvent('hashchange'));
        });
      });
    })();

    refresh();
    if (window.EXPORTER) window.EXPORTER.mount(actions, { type: 'cuaderno-seccion', titulo: 'Mes textes' });
  };

  var ROLES = ['', 'Préparation', 'Chute', 'Acting', 'Note de scène', 'Observation', 'Contexte', 'Prémisse', 'Setup', 'Détour', 'Tag', 'Act-out', 'Pause', 'Callback', 'Chute émotionnelle'];

  function parrafosDe(txt) {
    var ps = String(txt || '').split(/\n\s*\n/).map(function (s) { return s.trim(); }).filter(Boolean);
    if (ps.length <= 1) ps = String(txt || '').split('\n').map(function (s) { return s.trim(); }).filter(Boolean);
    return ps;
  }

  /* Turno 27: las pastillas se anclan al TEXTO de cada párrafo (estructuraAnclada),
     no a su posición: editar, mover o añadir párrafos ya no desplaza las pastillas. */
  function estructuraDesdePartes(partes) {
    return (partes || []).filter(function (p) { return p && p.rol && p.txt; }).map(function (p) { return { t: p.txt, r: p.rol }; });
  }
  function estructuraDesdeTexto(contenido, pares) {
    return String(contenido || '').split(/\n\s*\n/).map(function (x) { return x.trim(); }).filter(Boolean).map(function (p) {
      var np = normParrafo(p);
      var rol = '';
      for (var i = 0; i < (pares || []).length; i++) {
        var nt = normParrafo(pares[i].txt);
        if (!nt) continue;
        if (np === nt || np.indexOf(nt) !== -1 || nt.indexOf(np) !== -1) { rol = pares[i].rol; break; }
      }
      return rol ? { t: p, r: rol } : null;
    }).filter(Boolean);
  }
  function normParrafo(s) {
    return String(s || '').replace(/\s+/g, ' ').trim().toLowerCase();
  }
  function palabrasClave(s) {
    return normParrafo(s).replace(/[^\p{L}\p{N}]+/gu, ' ').split(' ').filter(Boolean);
  }
  function parecido(a, b) {
    var A = palabrasClave(a), B = palabrasClave(b);
    if (!A.length || !B.length) return 0;
    var cuenta = {};
    A.forEach(function (w) { cuenta[w] = (cuenta[w] || 0) + 1; });
    var comunes = 0;
    B.forEach(function (w) { if (cuenta[w]) { comunes++; cuenta[w]--; } });
    return (2 * comunes) / (A.length + B.length);
  }
  var UMBRAL_ANCLA = 0.5;
  function estructuraAnclada(t) {
    if (!Array.isArray(t.estructuraAnclada)) {
      var vieja = Array.isArray(t.estructura) ? t.estructura : [];
      var ps = parrafosDe(t.contenido);
      t.estructuraAnclada = [];
      vieja.forEach(function (r, i) { if (r && ps[i]) t.estructuraAnclada.push({ t: ps[i], r: r }); });
      if (t.estructuraAnclada.length) STORE.saveTexto(t.id, { estructuraAnclada: t.estructuraAnclada });
    }
    return t.estructuraAnclada;
  }
  function rolesPorParrafo(t) {
    var ps = parrafosDe(t.contenido);
    var anch = estructuraAnclada(t).filter(function (a) { return a && a.r; });
    var out = ps.map(function () { return ''; });
    var usados = anch.map(function () { return false; });
    ps.forEach(function (p, i) {
      var np = normParrafo(p);
      for (var k = 0; k < anch.length; k++) {
        if (usados[k]) continue;
        if (normParrafo(anch[k].t) === np) { out[i] = anch[k].r; usados[k] = true; break; }
      }
    });
    var pares = [];
    anch.forEach(function (a, k) {
      if (usados[k]) return;
      if (!normParrafo(a.t)) return;
      ps.forEach(function (p, i) {
        if (out[i]) return;
        if (!normParrafo(p)) return;
        var s = parecido(a.t, p);
        if (s >= UMBRAL_ANCLA) pares.push({ k: k, i: i, s: s });
      });
    });
    pares.sort(function (x, y) { return y.s - x.s; });
    pares.forEach(function (p) {
      if (usados[p.k] || out[p.i]) return;
      out[p.i] = anch[p.k].r;
      usados[p.k] = true;
    });
    return out;
  }
  function anclarRol(t, i, rol) {
    var ps = parrafosDe(t.contenido);
    var anch = estructuraAnclada(t);
    var np = normParrafo(ps[i] || '');
    var a = anch.filter(function (x) { return normParrafo(x.t) === np; })[0];
    if (!a) {
      var exactos = {};
      ps.forEach(function (p) { exactos[normParrafo(p)] = true; });
      var mejor = -1, ms = 0;
      anch.forEach(function (x, k) {
        if (exactos[normParrafo(x.t)]) return;
        var s = parecido(x.t, ps[i] || '');
        if (s > ms) { ms = s; mejor = k; }
      });
      if (mejor >= 0 && ms >= UMBRAL_ANCLA) { a = anch[mejor]; a.t = ps[i] || ''; }
    }
    if (!a) { a = { t: ps[i] || '', r: '' }; anch.push(a); }
    a.r = rol;
    t.estructuraAnclada = anch;
    STORE.saveTexto(t.id, { estructuraAnclada: anch, estructura: rolesPorParrafo(t) });
  }
  N.rolesPorParrafo = rolesPorParrafo;
  N.normParrafo = normParrafo;
  N.estructuraDesdePartes = estructuraDesdePartes;
  N.estructuraDesdeTexto = estructuraDesdeTexto;
  N.paresDeItem = paresDeItem;

  function diffPalabras(viejo, nuevo) {
    var MAX = 2500;
    var a = String(viejo || '').trim().split(/\s+/).filter(Boolean);
    var b = String(nuevo || '').trim().split(/\s+/).filter(Boolean);
    if (!a.length && !b.length) return null;
    if (a.length > MAX || b.length > MAX) return null;
    var n = a.length, m = b.length, w = m + 1;
    var dp = new Int32Array((n + 1) * w);
    for (var i = n - 1; i >= 0; i--) {
      for (var j = m - 1; j >= 0; j--) {
        dp[i * w + j] = a[i] === b[j] ? dp[(i + 1) * w + j + 1] + 1 : Math.max(dp[(i + 1) * w + j], dp[i * w + j + 1]);
      }
    }
    var ops = [], x = 0, y = 0;
    while (x < n && y < m) {
      if (a[x] === b[y]) { ops.push(['=', a[x]]); x++; y++; }
      else if (dp[(x + 1) * w + y] >= dp[x * w + y + 1]) { ops.push(['-', a[x]]); x++; }
      else { ops.push(['+', b[y]]); y++; }
    }
    while (x < n) { ops.push(['-', a[x]]); x++; }
    while (y < m) { ops.push(['+', b[y]]); y++; }
    var html = '', k = 0, ins = 0, del = 0;
    while (k < ops.length) {
      var op = ops[k][0];
      if (op === '=') { html += UTIL.esc(ops[k][1]) + ' '; k++; continue; }
      var buf = [];
      while (k < ops.length && ops[k][0] === op) { buf.push(ops[k][1]); k++; }
      if (op === '-') { del++; html += '<del>' + UTIL.esc(buf.join(' ')) + '</del> '; }
      else { ins++; html += '<ins>' + UTIL.esc(buf.join(' ')) + '</ins> '; }
    }
    return { html: html, antes: n, despues: m, ins: ins, del: del };
  }

  function diffLadoALado(viejo, nuevo) {
    var d = diffPalabras(viejo, nuevo);
    if (d) {
      return '<div class="diff diff-words"><p class="diff-stats muted">Mots : avant ' + d.antes + ' · après ' + d.despues +
        ' · ajoutées ' + d.ins + ' · supprimées ' + d.del + '</p>' +
        '<div class="diff-inline mono">' + d.html + '</div></div>';
    }
    var lineasV = String(viejo || '').split('\n');
    var lineasN = String(nuevo || '').split('\n');
    var max = Math.max(lineasV.length, lineasN.length);
    var out = '<div class="diff"><div class="diff-col"><h5>Version antérieure</h5><div class="diff-old mono">';
    for (var i = 0; i < max; i++) out += (lineasV[i] || '') + '\n';
    out += '</div></div><div class="diff-col"><h5>Version actuelle</h5><div class="diff-new mono">';
    for (var j = 0; j < max; j++) out += (lineasN[j] || '') + '\n';
    out += '</div></div></div>';
    return out;
  }

  function rolColor(rol) {
    if (!rol || !window.ANALYSIS) return '';
    var key = { 'Préparation': 'setup', 'Acting': 'actout', 'Note de scène': 'pausa' }[rol];
    var tp = window.ANALYSIS.TIPOS.filter(function (x) { return key ? x.key === key : x.nombre === rol; })[0];
    return tp ? tp.color : '';
  }
  function rgba(hex, a) {
    var m = /^#([0-9a-f]{6})$/i.exec(hex || '');
    if (!m) return hex;
    var v = parseInt(m[1], 16);
    return 'rgba(' + ((v >> 16) & 255) + ',' + ((v >> 8) & 255) + ',' + (v & 255) + ',' + a + ')';
  }
  function hlHTML(texto, est) {
    var trozos = String(texto || '').split('\n');
    if (!trozos.length || (trozos.length === 1 && !trozos[0])) return '';
    var parrafos = [], porLinea = [], enPar = false, actual = -1;
    trozos.forEach(function (l) {
      if (l.trim()) {
        if (!enPar) { actual = parrafos.length; parrafos.push(l); enPar = true; }
        else parrafos[actual] += '\n' + l;
        porLinea.push(actual);
      } else { enPar = false; porLinea.push(-1); }
    });
    return trozos.map(function (l, k) {
      var pi = porLinea[k];
      if (pi < 0) return '';
      var col = rolColor((est || [])[pi] || '');
      if (!col) return UTIL.esc(l);
      var lead = l.match(/^\s*/)[0];
      var core = l.replace(/^\s+/, '').replace(/\s+$/, '');
      var trail = l.slice(lead.length + core.length);
      if (!core) return UTIL.esc(l);
      return UTIL.esc(lead) + '<mark style="background:' + rgba(col, 0.2) + '; box-shadow: inset 3px 0 0 ' + col + '">' + UTIL.esc(core) + '</mark>' + UTIL.esc(trail);
    }).join('\n');
  }

  function composicionHTML(t) {
    var ps = parrafosDe(t.contenido);
    var est = rolesPorParrafo(t);
    if (!ps.length) return '<p class="muted">Écris le contenu et tu verras ici sa composition, paragraphe par paragraphe : choisis la pastille de chacun dans son déroulant.</p>';
    return '<div class="comp-texto">' + ps.map(function (pp, i) {
      var rol = est[i] || '';
      var clsChip = rol === 'Chute' ? ' comp-remate' : rol === 'Acting' ? ' comp-acting' : rol === 'Note de scène' ? ' comp-nota' : rol ? ' comp-prep' : ' comp-nada';
      var clsP = rol === 'Chute' ? ' comp-p-remate' : rol === 'Acting' ? ' comp-p-acting' : rol === 'Note de scène' ? ' comp-p-nota' : '';
      var col = rolColor(rol);
      var chipSt = col ? ' style="background:' + col + '"' : '';
      var pSt = col ? ' style="border-left-color:' + col + '"' : '';
      var sel = '<select class="comp-select" data-est-i="' + i + '" aria-label="Pastille du paragraphe ' + (i + 1) + '">' + ROLES.map(function (r) {
        return '<option value="' + r + '"' + (rol === r ? ' selected' : '') + '>' + (r || 'Sans marque') + '</option>';
      }).join('') + '</select>';
      return '<div class="comp-p' + clsP + '"' + pSt + '><div class="comp-cab"><span class="estr-num">' + (i + 1) + '</span>' +
        '<span class="comp-chip pastilla-chip' + clsChip + '"' + chipSt + '>' + (rol || 'sans marque') + '</span>' + sel + '</div>' +
        '<span class="comp-txt">' + UTIL.esc(pp) + '</span></div>';
    }).join('') + '</div>';
  }

  function estructuraNanardHTML(t) {
    var ps = parrafosDe(t.contenido);
    var est = rolesPorParrafo(t);
    var nPrep = 0, nRem = 0, nAct = 0;
    ps.forEach(function (pp, i) {
      var rol = est[i] || '';
      if (rol === 'Préparation') nPrep++;
      if (rol === 'Chute') nRem++;
      if (rol === 'Acting') nAct++;
    });
    var faltan = [];
    if (!nPrep) faltan.push('marque au moins un paragraphe comme Préparation : ton ouverture crée l’attente');
    if (!nRem) faltan.push('marque les Chutes : sans elles, la version finale ne met pas en valeur les paiements');
    if (ps.length > 2 && !nAct) faltan.push('un Acting de temps en temps donne de l’air visuel (Dean)');
    var msg = 'Structure pour raconter : 1) Ouverture \u2014 ta préparation la plus forte ou la promesse du show. 2) Développement \u2014 chaque chute prépare la suivante. 3) Chute cumulée \u2014 la plus forte, vers la fin. 4) Callback final \u2014 reprends une chute antérieure : le public récompense la mémoire partagée.' +
      (faltan.length ? ' Manque : ' + faltan.join('; ') + '.' : ' Composition complète : lis-le à voix haute : l’épreuve réelle, c’est le mic.');
    return window.NANARD.box(msg);
  }
  N.renderTexto = function (id, view, actions) {
    var t = STORE.data.textos.find(function (x) { return x.id === id; });
    if (!t) { view.innerHTML = '<p class="muted">Texte introuvable. <a href="#/textos">Revenir à la bibliothèque</a>.</p>'; return; }

    view.innerHTML = '<header class="page-head"><p class="page-kicker"><a href="#/textos">← Mes textes</a></p><h2>' + UTIL.esc(t.titulo) + '</h2>' +
      '<p class="page-sub">Créé : ' + UTIL.fmtDate(t.creado) + ' · Modifié : ' + UTIL.fmtDate(t.modificado) + '</p></header>' +
      '<section class="nb-form">' +
      '<div class="form-grid">' +
      '<label>Titre<input id="ed-titulo" type="text" value="' + UTIL.esc(t.titulo) + '"></label>' +
      '<label>État' + selectEstados(t.estado) + '</label>' +
      '<label>Étiquettes (réutilisables)' + etqInput('ed-etq', etqDe(t).join(', ')) + '</label>' +
      '<label>Personnage scénique qui raconte' + selectPersonas('ed-persona', t.personaId) + '</label>' +
      etqDatalist() +
      '</div>' +
      '<label>Contenu (lis à voix haute pendant que tu écris : c’est l’épreuve définitive)<span class="hl-wrap"><pre id="ed-hl" class="hl-back mono" aria-hidden="true"></pre><textarea id="ed-contenido" class="mono" rows="18">' + UTIL.esc(t.contenido) + '</textarea></span></label>' +
      '<div class="an-toolbar no-print" id="ed-pastillas"><span class="muted">Place-toi dans un paragraphe du texte et appuie sur sa pastille (Nanard t’en suggère une) ; tu peux aussi la changer dans « Comment le texte est construit » :</span>' +
      '<div class="an-pastillas">' + (window.ANALYSIS ? window.ANALYSIS.TIPOS : []).map(function (tp) {
        return '<button type="button" class="pastilla an-pick" data-anpick="' + tp.key + '" style="background:' + tp.color + '">' + UTIL.esc(tp.nombre) + '</button>';
      }).join('') + '</div>' +
      '<p class="muted an-sug" id="ed-pastilla-sug"></p></div>' +
      '<div class="an-leyenda no-print"><dt></dt>' + (window.ANALYSIS ? window.ANALYSIS.TIPOS : []).map(function (tp) {
        return '<div><dt><span class="pastilla" style="background:' + tp.color + '">' + UTIL.esc(tp.nombre) + '</span></dt><dd>' + window.ANALYSIS.LEYENDA[tp.key] + '</dd></div>';
      }).join('') + '</div>' +
      '<details class="section tx-material no-print"><summary>Ajouter du matériel du cahier au curseur</summary><div class="section-body"><div id="tx-material-lista" class="mat-chips">' + materialChipsHTML() + '</div></div></details>' +
      '<p class="muted" id="ed-stats">' + UTIL.words(t.contenido) + ' mots · ~' + duracionEstimada(t.contenido) + ' min estimées (140 mots/min + 30 % pour les rires) <span id="ed-dirty" class="chip ed-dirty" hidden>Changements non enregistrés</span></p>' +
      '<label>Notes<textarea id="ed-notas" rows="3">' + UTIL.esc(t.notas || '') + '</textarea></label>' +
      '<div class="nb-actions">' +
      '<button type="button" class="btn" data-ed-save>Enregistrer une nouvelle version</button>' +
      '<button type="button" class="btn btn-ghost" data-ed-silencioso>Enregistrer sans créer de version (même contenu)</button>' +
      '</div></section>' +
      '<section class="section ensayo-seccion no-print"><h3>🎤 Répétition : lire, mémoriser, enregistrer</h3><div class="section-body" id="ensayo-wrap"></div></section>' +
      '<section class="section comp-seccion"><h3>Comment le texte est construit</h3><div class="section-body" id="comp-wrap">' +
      estructuraNanardHTML(t) +
      composicionHTML(t) +
      '</div></section>' +
      '<section class="section persona-rasgos"><h3>Personnalité du personnage scénique</h3><div class="section-body" id="rasgos-wrap">' +
      window.NANARD.box('Le personnage n’est pas de la décoration : l’attitude domine COMMENT tu dis chaque phrase ; la contradiction centrale est là où vit ton humour ; « comment tu veux qu’ils te voient » décide ce que ton setup cache et ce que ta chute révèle ; le défaut-superpouvoir donne le ton de l’acting. Ne choisis que les traits qui nourrissent CE texte : ce sont les mêmes qui guident déjà tes idées, blagues et bits.') +
      '<div id="rasgos-lista"></div></div></section>' +
      '<section class="section"><h3>Historique des versions (<span id="ver-count">' + t.versiones.length + '</span>)</h3>' +
      '<div id="versiones-list">' + (t.versiones.length
        ? t.versiones.map(function (v, i) {
          return '<article class="version-item" data-ver="' + i + '"><header>' +
            '<strong>Version de ' + UTIL.fmtDate(v.fecha) + '</strong>' +
            '<span>' + UTIL.words(v.contenido) + ' mots</span></header>' +
            '<div class="nb-actions">' +
            '<button type="button" class="btn btn-sm btn-ghost" data-ver-comparar>Comparer avec l’actuelle</button>' +
            '<button type="button" class="btn btn-sm btn-ghost" data-ver-restaurer>Restaurer cette version</button>' +
            '<button type="button" class="btn btn-sm btn-ghost btn-danger" data-ver-eliminar>Supprimer la version</button>' +
            '</div><div class="diff-zone" hidden></div></article>';
        }).join('')
        : '<p class="muted">Pas encore de versions antérieures. Quand tu enregistreras un changement de contenu, la version précédente sera archivée ici automatiquement.</p>') +
      '</div></section>';

    var contenido = view.querySelector('#ed-contenido');
    var hlBack = view.querySelector('#ed-hl');
    function textoVivo() {
      var t2 = STORE.data.textos.find(function (x) { return x.id === id; });
      if (!t2) return null;
      var live = {};
      for (var k in t2) { if (Object.prototype.hasOwnProperty.call(t2, k)) live[k] = t2[k]; }
      live.contenido = contenido.value;
      return live;
    }
    function estructuraActual() {
      var t2 = textoVivo();
      return t2 ? rolesPorParrafo(t2) : [];
    }
    function pintaHl() {
      if (!hlBack) return;
      hlBack.innerHTML = hlHTML(contenido.value, estructuraActual());
      hlBack.scrollTop = contenido.scrollTop;
      hlBack.scrollLeft = contenido.scrollLeft;
    }
    pintaHl();
    contenido.addEventListener('scroll', function () {
      hlBack.scrollTop = contenido.scrollTop;
      hlBack.scrollLeft = contenido.scrollLeft;
    });
    function refrescarConstruido() {
      var t2 = textoVivo();
      var wrap = view.querySelector('#comp-wrap');
      if (wrap && t2) wrap.innerHTML = estructuraNanardHTML(t2) + composicionHTML(t2);
    }
    (function () {
      var wrap = view.querySelector('#comp-wrap');
      if (!wrap) return;
      wrap.addEventListener('change', function (ev) {
        var sel = ev.target && ev.target.closest ? ev.target.closest('[data-est-i]') : null;
        if (!sel) return;
        var t2 = textoVivo();
        if (!t2) return;
        anclarRol(t2, parseInt(sel.getAttribute('data-est-i'), 10), sel.value);
        refrescarConstruido();
        pintaHl();
        UTIL.toast(sel.value ? 'Pastille posée : ' + sel.value : 'Pastille retirée.');
      });
    })();
    function bindMaterial() {
      var wrap = view.querySelector('#tx-material-lista');
      if (!wrap) return;
      wrap.querySelectorAll('[data-mat]').forEach(function (chip) {
        chip.addEventListener('click', function () {
          var it = materialItems()[parseInt(chip.getAttribute('data-mat'), 10)];
          if (!it) return;
          var txtIns = it.txt;
          if (it.tipoId !== 'bit') {
            txtIns = String(txtIns || '').split('\n').map(function (l) { return l.trim(); }).filter(Boolean).join('\n\n');
          }
          insertarEnCursor(txtIns);
          STORE.registrarUsoTexto(id, it.tipoId, it.oid);
          var t2 = textoVivo();
          if (!t2) return;
          var pares = paresDeItem(it);
          var anchos = anclajeImportado(txtIns, pares);
          if (anchos.length) {
            t2.estructuraAnclada = (t2.estructuraAnclada || []).concat(anchos);
            STORE.saveTexto(t2.id, { estructuraAnclada: t2.estructuraAnclada, estructura: rolesPorParrafo(t2) });
          }
          refrescarConstruido();
          pintaHl();
        });
      });
    }
    function insertarEnCursor(txt) {
      if (!txt) return;
      var ini = contenido.selectionStart != null ? contenido.selectionStart : contenido.value.length;
      var fin = contenido.selectionEnd != null ? contenido.selectionEnd : ini;
      var antes = contenido.value.slice(0, ini);
      var desp = contenido.value.slice(fin);
      var sep = antes && !/\n$/.test(antes) ? '\n\n' : (antes ? '\n' : '');
      contenido.value = antes + sep + txt + '\n\n' + desp.replace(/^\n+/, '');
      contenido.dispatchEvent(new Event('input'));
      UTIL.toast('Bloc inséré dans le texte.');
    }
    bindMaterial();
    if (window.ENSAYO && window.IDBTAKES) ENSAYO.render(view.querySelector('#ensayo-wrap'), textoVivo);
    contenido.addEventListener('input', UTIL.debounce(function () {
      var w = UTIL.words(contenido.value);
      view.querySelector('#ed-stats').childNodes[0].textContent = w + ' mots · ~' + (w ? Math.max(1, Math.round((w / 140) * 1.3)) : 0) + ' min estimées (140 mots/min + 30 % pour les rires) ';
      view.querySelector('#ed-dirty').hidden = contenido.value === STORE.data.textos.find(function (x) { return x.id === id; }).contenido;
      refrescarConstruido();
      pintaHl();
    }, 400));

    (function () {
      var parrafosActivos = [];
      function spanosDe(valor) {
        var spans = [], acum = 0, dentro = false, comienzo = 0;
        var total = String(valor || '').length;
        String(valor || '').split('\n').forEach(function (l) {
          var ini = acum; acum += l.length + 1;
          if (l.trim()) { if (!dentro) { dentro = true; comienzo = ini; } }
          else if (dentro) { dentro = false; spans.push([comienzo, ini]); }
        });
        if (dentro) spans.push([comienzo, total]);
        return spans;
      }
      function parrafosDeSeleccion() {
        var ini = contenido.selectionStart != null ? contenido.selectionStart : 0;
        var fin = contenido.selectionEnd != null ? contenido.selectionEnd : ini;
        if (fin < ini) { var tmp = ini; ini = fin; fin = tmp; }
        var spans = spanosDe(contenido.value);
        var res = [];
        if (ini === fin) {
          spans.forEach(function (sp, i) { if (ini >= sp[0] && ini <= sp[1]) res.push(i); });
        } else {
          spans.forEach(function (sp, i) { if (sp[0] < fin && sp[1] > ini) res.push(i); });
        }
        if (!res.length && spans.length) {
          var mejor = -1, dista = Infinity;
          spans.forEach(function (sp, i) {
            var d = ini <= sp[0] ? sp[0] - ini : (ini >= sp[1] ? ini - sp[1] : 0);
            if (d < dista) { dista = d; mejor = i; }
          });
          if (mejor >= 0) res.push(mejor);
        }
        return res;
      }
      function parrafoDeSeleccion() {
        var sel = parrafosDeSeleccion();
        return sel.length ? sel[0] : -1;
      }
      function textoParrafo(i) {
        var ps = String(contenido.value || '').split(/\n\s*\n/).map(function (s) { return s.trim(); }).filter(Boolean);
        if (ps.length <= 1) ps = String(contenido.value || '').split('\n').map(function (s) { return s.trim(); }).filter(Boolean);
        return ps[i] || '';
      }
      function actualizarEst(i) {
        var est = (STORE.data.textos.find(function (x) { return x.id === id; }).estructura || []).slice();
        return est[i] || '';
      }
      function pintarSugerencia() {
        var sug = view.querySelector('#ed-pastilla-sug');
        var i = parrafoDeSeleccion();
        if (i < 0 || !window.ANALYSIS) { if (sug) sug.textContent = ''; return; }
        var fs = textoParrafo(i);
        var key = window.ANALYSIS.sugerirTipo(fs, i, contenido.value.split(/\n\s*\n/).filter(function (s) { return s.trim(); }).length);
        var t = window.ANALYSIS.TIPOS.filter(function (x) { return x.key === key; })[0];
        view.querySelectorAll('.an-pick').forEach(function (b) { b.classList.toggle('sug', b.getAttribute('data-anpick') === key); });
        if (sug) sug.innerHTML = t ? 'Nanard suggère <span class="pastilla" style="background:' + t.color + '">' + UTIL.esc(t.nombre) + '</span> pour ce paragraphe (' + window.ANALYSIS.LEYENDA[key] + ')' : '';
      }
      function recordActivo() { parrafosActivos = parrafosDeSeleccion(); }
      contenido.addEventListener('mouseup', function () { recordActivo(); pintarSugerencia(); });
      contenido.addEventListener('keyup', function () { recordActivo(); pintarSugerencia(); });
      contenido.addEventListener('focus', recordActivo);
      contenido.addEventListener('click', recordActivo);
      contenido.addEventListener('input', recordActivo);
      view.querySelectorAll('[data-anpick]').forEach(function (b) {
        b.addEventListener('click', function () {
          var key = b.getAttribute('data-anpick');
          var t2 = window.ANALYSIS ? window.ANALYSIS.TIPOS.filter(function (x) { return x.key === key; })[0] : null;
          if (!t2) return;
          var rolNombre = { setup: 'Préparation', actout: 'Acting', pausa: 'Note de scène' }[key] || t2.nombre;
          var t2 = textoVivo();
          if (!t2) return;
          var est = rolesPorParrafo(t2);
          var sel = parrafosActivos.length ? parrafosActivos : parrafosDeSeleccion();
          if (!sel.length) { UTIL.toast('Place le curseur dans un paragraphe pour le marquer.', 'err'); return; }
          var ya = sel.every(function (i) { return est[i] === rolNombre; });
          sel.forEach(function (i) { anclarRol(t2, i, ya ? '' : rolNombre); });
          pintarSugerencia();
          refrescarConstruido();
          pintaHl();
          UTIL.toast((ya ? 'Pastille retirée' : 'Pastille posée : ' + rolNombre) + ' — ' + window.ANALYSIS.LEYENDA[key]);
        });
      });
    })();

    view.querySelector('[data-ed-save]').addEventListener('click', function () {
      var nuevoTitulo = view.querySelector('#ed-titulo').value.trim();
      if (!nuevoTitulo) { UTIL.toast('Le titre ne peut pas être vide.', 'err'); return; }
      var antes = t.contenido;
      STORE.saveTexto(id, {
        titulo: nuevoTitulo,
        contenido: contenido.value,
        estado: view.querySelector('.nb-form select').value,
        notas: view.querySelector('#ed-notas').value,
        personaId: view.querySelector('#ed-persona').value,
        etiquetas: view.querySelector('#ed-etq').value.split(',').map(function (s) { return s.trim(); }).filter(Boolean)
      });
      var despues = STORE.data.textos.find(function (x) { return x.id === id; });
      if (despues.versiones.length > t.versiones.length) {
        UTIL.toast('Version enregistrée. L’antérieure reste archivée dans l’historique.');
      } else {
        UTIL.toast('Enregistré (le contenu n’avait pas changé).');
      }
      N.renderTexto(id, view, actions);
    });

    view.querySelector('[data-ed-silencioso]').addEventListener('click', function () {
      var actual = STORE.data.textos.find(function (x) { return x.id === id; });
      var val = contenido.value;
      if (val !== actual.contenido) {
        UTIL.toast('Le contenu a changé : utilise « Enregistrer une nouvelle version » pour ne pas le perdre.', 'err');
        return;
      }
      STORE.saveTexto(id, {
        titulo: view.querySelector('#ed-titulo').value.trim(),
        estado: view.querySelector('.nb-form select').value,
        notas: view.querySelector('#ed-notas').value,
        personaId: view.querySelector('#ed-persona').value,
        etiquetas: view.querySelector('#ed-etq').value.split(',').map(function (s) { return s.trim(); }).filter(Boolean)
      });
      UTIL.toast('Enregistré sans nouvelle version.');
      N.renderTexto(id, view, actions);
    });

    (function () {
      var rasgosLista = view.querySelector('#rasgos-lista');
      function rasgosMarcados() {
        return Array.prototype.slice.call(rasgosLista.querySelectorAll('[data-rasgo]:checked')).map(function (x) { return x.getAttribute('data-rasgo'); });
      }
      function renderRasgos() {
        var pid = view.querySelector('#ed-persona').value;
        var p = (STORE.getPersonas() || []).filter(function (x) { return x.id === pid; })[0];
        if (!p) {
          rasgosLista.innerHTML = '<p class="muted">Sans personnage scénique assigné : choisis-en un en haut (ou crée-le dans « Mes personnages ») et ses traits apparaîtront ici pour choisir lesquels utiliser dans ce texte.</p>';
          return;
        }
        var sel = t.personaRasgos || [];
        rasgosLista.innerHTML = PERSONA_CAMPOS.filter(function (c) { return ['comoMeVen', 'contradiccionCentral', 'defectoSuperpoder', 'actitud'].indexOf(c.key) >= 0; }).map(function (c) {
          var v = (p.campos || {})[c.key] || '';
          return '<label class="rasgo-fila"><input type="checkbox" data-rasgo="' + c.key + '"' + (sel.indexOf(c.key) >= 0 ? ' checked' : '') + '' + '> <span><strong>' + UTIL.esc(c.label) + '</strong>' + (v ? '<em>' + UTIL.esc(v) + '</em>' : '<em class="muted">(sans remplir dans Mes personnages)</em>') + '</span></label>';
        }).join('') +
          '<div class="nb-actions"><button type="button" class="btn btn-sm" id="rasgos-insertar">Insérer les traits marqués dans le texte</button><span class="muted">La sélection s’enregistre seule à chaque trait marqué.</span></div>';
        rasgosLista.querySelectorAll('[data-rasgo]').forEach(function (cb) {
          cb.addEventListener('change', function () { STORE.saveTexto(id, { personaRasgos: rasgosMarcados() }); });
        });
        var ins = rasgosLista.querySelector('#rasgos-insertar');
        if (ins) ins.addEventListener('click', function () {
          var pid2 = view.querySelector('#ed-persona').value;
          var p2 = (STORE.getPersonas() || []).filter(function (x) { return x.id === pid2; })[0];
          var marcados = rasgosMarcados();
          if (!p2 || !marcados.length) { UTIL.toast('Marque au moins un trait rempli du personnage scénique.', 'err'); return; }
          var lineas = marcados.map(function (k) {
            var c = PERSONA_CAMPOS.filter(function (x) { return x.key === k; })[0];
            return '🎭 ' + p2.nombre + ' — ' + c.label + ': ' + ((p2.campos || {})[k] || '');
          }).join('\n');
          insertarEnCursor(lineas);
          UTIL.toast('Traits de «' + p2.nombre + '» insérés dans le texte.');
        });
      }
      renderRasgos();
      view.querySelector('#ed-persona').addEventListener('change', function () {
        STORE.saveTexto(id, { personaId: this.value, personaRasgos: [] });
        t = STORE.data.textos.find(function (x) { return x.id === id; });
        renderRasgos();
      });
    })();

    view.querySelectorAll('.version-item').forEach(function (item) {
      var i = parseInt(item.getAttribute('data-ver'), 10);
      var zone = item.querySelector('.diff-zone');
      item.querySelector('[data-ver-comparar]').addEventListener('click', function () {
        if (!zone.hidden) { zone.hidden = true; return; }
        zone.innerHTML = diffLadoALado(t.versiones[i].contenido, contenido.value);
        zone.hidden = false;
      });
      item.querySelector('[data-ver-restaurar]').addEventListener('click', function () {
        if (window.confirm('Cette version sera restaurée et l’actuelle sera archivée aussi dans l’historique. Continuer ?')) {
          STORE.restoreTextoVersion(id, i);
          UTIL.toast('Version restaurée ; l’antérieure reste archivée.');
          N.renderTexto(id, view, actions);
        }
      });
      item.querySelector('[data-ver-eliminar]').addEventListener('click', function () {
        if (window.confirm('Supprimer définitivement cette version de l’historique ?')) {
          STORE.deleteTextoVersion(id, i);
          N.renderTexto(id, view, actions);
        }
      });
    });

    if (window.EXPORTER) window.EXPORTER.mount(actions, {
      type: 'texto', id: id, titulo: t.titulo,
      beforeExport: function () {
        var guardado = STORE.data.textos.find(function (x) { return x.id === id; });
        if (guardado && contenido.value !== guardado.contenido) {
          UTIL.toast('🦫 Nanard : il y a des changements non enregistrés. Appuie sur « Enregistrer une nouvelle version » avant d’imprimer, sinon le PDF sortira avec la version antérieure.', 'err');
        }
      }
    });
  };

  if (document.addEventListener) document.addEventListener('keydown', function (ev) {
    if (!(ev.ctrlKey || ev.metaKey) || ev.key !== 'Enter') return;
    var el = document.activeElement;
    if (!el || !el.closest) return;
    var zona = el.closest('.nb-form-crear, .edit-zone');
    if (!zona) return;
    var btn = zona.querySelector('[data-principal]');
    if (!btn) return;
    ev.preventDefault();
    btn.click();
  });

  window.NOTEBOOK = N;
})();
