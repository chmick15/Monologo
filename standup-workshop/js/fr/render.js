/* Motor de tarjetas de ejercicio, usado por curso, sesiones y creatividad.
   Crea DOM real (no innerHTML con datos del usuario sin escapar). */
(function () {
  'use strict';

  var R = {};

  /* Turno 74: enlaces automáticos en las referencias del curso (COURSE.autolinkRefs). */
  function AL(html) { return (window.COURSE && COURSE.autolinkRefs) ? COURSE.autolinkRefs(html) : html; }

  /* ---------- Índice de ejercicios: id -> {ex, ctx, padre} ---------- */
  var INDEX = null;
  R.buildIndex = function () {
    if (INDEX) return INDEX;
    INDEX = {};
    (window.DATA.modulos || []).forEach(function (m) {
      (m.ejercicios || []).forEach(function (ex) {
        INDEX[ex.id] = { ex: ex, ctx: 'modulo', padre: m };
      });
    });
    (window.DATA.sesiones || []).forEach(function (s) {
      (s.ejercicios || []).forEach(function (ex) {
        if (!INDEX[ex.id]) INDEX[ex.id] = { ex: ex, ctx: 'sesion', padre: s };
      });
    });
    (window.DATA.creatividad || []).forEach(function (ex) {
      if (!INDEX[ex.id]) INDEX[ex.id] = { ex: ex, ctx: 'creatividad', padre: null };
    });
    return INDEX;
  };

  R.byId = function (id) { R.buildIndex(); return INDEX[id] || null; };

  R.allExercises = function () {
    R.buildIndex();
    return Object.keys(INDEX).map(function (k) { return INDEX[k]; });
  };

  /* ---------- Fragmentos HTML ---------- */
  function chips(ex, extra) {
    var out = extra || [];
    if (ex.duracion) out.push('<span class="chip">' + UTIL.esc(ex.duracion) + '</span>');
    if (ex.nivel) out.push('<span class="chip chip-nivel">' + UTIL.esc(ex.nivel) + '</span>');
    if (ex.cat) out.push('<span class="chip chip-cat">' + UTIL.esc(ex.cat) + '</span>');
    if (ex.dificultad) out.push('<span class="chip chip-nivel">' + UTIL.esc(ex.dificultad) + '</span>');
    return out.length ? '<div class="ex-chips">' + out.join('') + '</div>' : '';
  }

  function lista(arr, cls) {
    if (!arr || !arr.length) return '';
    return '<ul class="' + cls + '">' + arr.map(function (x) {
      return '<li>' + (typeof x === 'string' ? x : UTIL.esc(x)) + '</li>';
    }).join('') + '</ul>';
  }

  function ejemplosHTML(ex) {
    if (!ex.ejemplo || !ex.ejemplo.length) return '';
    var items = (Array.isArray(ex.ejemplo) ? ex.ejemplo : [{ label: 'Exemple', text: ex.ejemplo }]).map(function (e) {
      if (typeof e === 'string') return '<li>' + UTIL.esc(e) + '</li>';
      return '<li><strong>' + UTIL.esc(e.label) + '</strong><div class="ejemplo-texto">' + e.text + '</div></li>';
    }).join('');
    return '<details class="ex-bloque"><summary>Exemples</summary><ul class="ex-ejemplo">' + items + '</ul></details>';
  }

  function camposHTML(ex, draftCampos) {
    if (!ex.fields || !ex.fields.length) return '';
    return '<div class="ex-fields">' + ex.fields.map(function (f) {
      var val = (draftCampos && draftCampos[f.key]) || '';
      var cls = f.tall === 'tall' ? ' field-tall' : (f.tall === 'huge' ? ' field-huge' : '');
      return '<div class="field">' +
        '<label for="f-' + UTIL.esc(ex.id) + '-' + UTIL.esc(f.key) + '">' + UTIL.esc(f.label) + '</label>' +
        '<textarea id="f-' + UTIL.esc(ex.id) + '-' + UTIL.esc(f.key) + '" data-fkey="' + UTIL.esc(f.key) + '" class="ex-input' + cls + '" placeholder="' + UTIL.esc(f.ph || '') + '">' + UTIL.esc(val) + '</textarea>' +
        '</div>';
    }).join('') + '</div>';
  }

  function evalHTML(draftEval) {
    var keys = Object.keys(window.EVAL_CRITERIOS);
    return '<div class="eval-bloque"><p class="eval-title">Autoévaluation (1–5, indicative, ne mesure pas le talent)</p>' +
      '<div class="eval-grid">' + keys.map(function (c) {
        var val = (draftEval && draftEval[c]) || 0;
        var stars = '';
        for (var i = 1; i <= 5; i++) {
          stars += '<button type="button" class="star' + (i <= val ? ' on' : '') + '" data-crit="' + c + '" data-val="' + i + '" aria-label="' + window.EVAL_CRITERIOS[c] + ': ' + i + '">' + (i <= val ? '★' : '☆') + '</button>';
        }
        return '<div class="eval-item"><span class="eval-nombre">' + window.EVAL_CRITERIOS[c] + '</span><span class="eval-stars" data-crit-current="' + c + '">' + stars + '</span></div>';
      }).join('') + '</div></div>';
  }

  function prevAnswersHTML(exId) {
    var ex = STORE.getEx(exId);
    var rs = ex.respuestas || [];
    if (!rs.length) {
      return '<details class="prev-answers"><summary>Réponses antérieures (0)</summary><p class="muted">Tu n’as pas encore enregistré de réponses pour cet exercice.</p></details>';
    }
    var items = rs.map(function (r, i) {
      var camposTxt = camposDe(r);
      var evalTxt = evalDe(r);
      return '<article class="prev-answer">' +
        '<header><span class="prev-fecha">' + UTIL.fmtDate(r.fecha) + '</span>' +
        '<span class="prev-btns">' +
        '<button type="button" class="btn btn-sm btn-ghost" data-restore="' + i + '">Restaurer dans le formulaire</button>' +
        '<button type="button" class="btn btn-sm btn-ghost btn-danger" data-del="' + i + '">Supprimer</button>' +
        '</span></header>' + camposTxt +
        (evalTxt ? '<p class="prev-eval">' + evalTxt + '</p>' : '') +
        (r.notas ? '<p class="prev-notas">' + UTIL.esc(r.notas) + '</p>' : '') +
        '</article>';
    }).join('');
    return '<details class="prev-answers"><summary>Réponses antérieures (' + rs.length + ')</summary>' + items + '</details>';
  }

  function camposDe(r) {
    return Object.keys(r.campos || {}).filter(function (k) { return (r.campos[k] || '').trim(); })
      .map(function (k) { return '<div class="prev-campo"><em>' + UTIL.esc(k) + ':</em> ' + UTIL.esc(r.campos[k]) + '</div>'; }).join('');
  }
  function evalDe(r) {
    return Object.keys(r.eval || {}).filter(function (c) { return r.eval[c]; })
      .map(function (c) { return UTIL.esc(window.EVAL_CRITERIOS[c]) + ' ' + r.eval[c] + '/5'; }).join(' \u00b7 ');
  }

  /* ---------- Tarjeta de ejercicio ---------- */
  R.exCard = function (ex, ctx) {
    ctx = ctx || {};
    var storeEx = STORE.getEx(ex.id);
    var draft = storeEx.borrador || {};
    var draftCampos = draft.campos || {};
    var card = document.createElement('article');
    card.className = 'exercise' + (ctx.meta ? ' exercise-compact' : '');
    card.id = 'ex-' + ex.id;
    card.innerHTML =
      '<div class="ex-head">' +
        '<h4 class="ex-title">' + (ex.titulo || '') + '</h4>' +
        '<button type="button" class="fav-btn' + (STORE.isFav(ex.id) ? ' on' : '') + '" data-fav aria-pressed="' + (STORE.isFav(ex.id) ? 'true' : 'false') + '" title="Marcar como favorito">' + (STORE.isFav(ex.id) ? '★' : '☆') + '</button>' +
      '</div>' +
      chips(ex) +
      (ex.objetivo ? '<p class="ex-objetivo"><strong>Objectif :</strong> ' + AL(ex.objetivo) + '</p>' : '') +
      (ex.explicacion ? '<div class="ex-explicacion">' + AL(ex.explicacion) + '</div>' : '') +
      (ex.consigna ? '<div class="ex-consigna"><strong>Consigne</strong><div>' + AL(ex.consigna) + '</div></div>' : '') +
      (ex.pasos ? '<div class="ex-bloque"><strong>Étapes</strong><ol class="ex-pasos">' + ex.pasos.map(function (p) { return '<li>' + AL(p) + '</li>'; }).join('') + '</ol></div>' : '') +
      ejemplosHTML(ex) +
      (ex.variantes && ex.variantes.length ? '<div class="ex-bloque"><strong>Variantes</strong>' + lista(ex.variantes, 'ex-variantes') + '</div>' : '') +
      (ex.consejos ? '<div class="ex-bloque ex-consejos"><strong>Conseils</strong>' + lista(ex.consejos, 'ex-lista') + '</div>' : '') +
      (ex.criterios ? '<div class="ex-bloque"><strong>Critères pour évaluer ton résultat</strong>' + lista(ex.criterios, 'ex-lista') + '</div>' : '') +
      (function () {
        var rs = (storeEx.respuestas || []);
        if (!rs.length) return '';
        var r = rs[rs.length - 1];
        return '<div class="prev-last"><p class="prev-last-t">Ta réponse antérieure (' + UTIL.fmtDate(r.fecha) + ') — remplis le formulaire ci-dessous pour en ajouter une nouvelle.</p>' +
          camposDe(r) +
          (evalDe(r) ? '<p class="prev-eval">' + evalDe(r) + '</p>' : '') +
          (r.notas ? '<p class="prev-notas">' + UTIL.esc(r.notas) + '</p>' : '') +
          '</div>';
      })() +
      camposHTML(ex, draftCampos) +
      (ex.fields && ex.fields.length ? R.timerButtonsHTML(ex.id) : '') +
      evalHTML(draft.eval) +
      '<div class="field notas"><label for="notas-' + UTIL.esc(ex.id) + '">Observations personnelles (optionnelles)</label>' +
      '<textarea id="notas-' + UTIL.esc(ex.id) + '" data-notas class="ex-input" placeholder="Ce qui t’a coûté, ce que tu as découvert, ce que tu réécrirais…">' + UTIL.esc(draft.notas || '') + '</textarea></div>' +
      '<div class="ex-actions">' +
        '<button type="button" class="btn" data-guardar>Enregistrer la réponse</button>' +
        '<button type="button" class="btn btn-ghost" data-repetir>Répéter l’exercice (efface le brouillon, pas l’historique)</button>' +
        '<button type="button" class="btn btn-ghost btn-sm" data-ex-pdf>Exporter cet exercice (PDF)</button>' +
      '</div>' +
      prevAnswersHTML(ex.id);

    bindCard(card, ex);
    return card;
  };

  R.timerButtonsHTML = function (exId) {
    return '<div class="ex-timer" data-timer-for="' + UTIL.esc(exId) + '">' +
      '<span class="timer-label">Minuteur d’écriture :</span>' +
      '<button type="button" class="btn btn-sm btn-ghost" data-min="3">3 min</button>' +
      '<button type="button" class="btn btn-sm btn-ghost" data-min="5">5 min</button>' +
      '<button type="button" class="btn btn-sm btn-ghost" data-min="10">10 min</button>' +
      '<button type="button" class="btn btn-sm btn-ghost" data-min="15">15 min</button>' +
      '<button type="button" class="btn btn-sm btn-ghost" data-min="custom">Personnalisé…</button>' +
      '</div>';
  };

  function readDraft(card, ex) {
    var campos = {}, evalRes = {}, notas = '';
    card.querySelectorAll('[data-fkey]').forEach(function (ta) {
      campos[ta.getAttribute('data-fkey')] = ta.value;
    });
    card.querySelectorAll('.eval-stars').forEach(function (span) {
      var crit = span.getAttribute('data-crit-current');
      var on = span.querySelectorAll('.star.on');
      if (on.length) evalRes[crit] = on.length;
    });
    var notasEl = card.querySelector('[data-notas]');
    if (notasEl) notas = notasEl.value;
    return { campos: campos, eval: evalRes, notas: notas };
  }

  function refreshPrev(card, ex) {
    var prev = card.querySelector('.prev-answers');
    if (!prev) return;
    var nuevo = document.createElement('div');
    nuevo.innerHTML = prevAnswersHTML(ex.id);
    prev.replaceWith(nuevo.firstElementChild);
  }

  var draftSaver = UTIL.debounce(function (exId, draft) {
    STORE.setDraft(exId, draft);
  }, 500);

  function bindCard(card, ex) {
    var favBtn = card.querySelector('[data-fav]');
    if (favBtn) {
      favBtn.addEventListener('click', function () {
        var on = STORE.toggleFav(ex.id);
        favBtn.classList.toggle('on', on);
        favBtn.textContent = on ? '★' : '☆';
        favBtn.setAttribute('aria-pressed', on ? 'true' : 'false');
        UTIL.toast(on ? 'Ajouté aux favoris.' : 'Retiré des favoris.');
      });
    }

    card.addEventListener('input', function () {
      draftSaver(ex.id, readDraft(card, ex));
    });

    card.querySelectorAll('.star').forEach(function (st) {
      st.addEventListener('click', function () {
        var crit = st.getAttribute('data-crit');
        var val = parseInt(st.getAttribute('data-val'), 10);
        card.querySelectorAll('.star[data-crit="' + crit + '"]').forEach(function (s2) {
          var v2 = parseInt(s2.getAttribute('data-val'), 10);
          s2.classList.toggle('on', v2 <= val);
          s2.textContent = v2 <= val ? '★' : '☆';
        });
      });
    });

    card.querySelectorAll('[data-min]').forEach(function (b) {
      b.addEventListener('click', function () {
        var m = b.getAttribute('data-min');
        var min;
        if (m === 'custom') {
          var input = window.prompt('Minutes d’écriture (1–120) :', '7');
          if (input === null) return;
          min = parseInt(input, 10);
          if (isNaN(min) || min < 1 || min > 120) { UTIL.toast('Durée non valide (1–120 minutes).', 'err'); return; }
        } else {
          min = parseInt(m, 10);
        }
        if (window.TIMER) window.TIMER.start(min * 60, 'Exercice : ' + (ex.titulo || ''));
      });
    });

    card.querySelectorAll('.prev-answers [data-restore], .prev-answers [data-del]').forEach(function (b) {
      b.addEventListener('click', function () {
        if (b.hasAttribute('data-restore')) {
          var idx = parseInt(b.getAttribute('data-restore'), 10);
          var draft = STORE.restoreAnswer(ex.id, idx);
          if (!draft) return;
          Object.keys(draft.campos).forEach(function (k) {
            var ta = card.querySelector('[data-fkey="' + k + '"]');
            if (ta) ta.value = draft.campos[k];
          });
          if (draft.eval) {
            Object.keys(draft.eval).forEach(function (crit) {
              var val = draft.eval[crit];
              card.querySelectorAll('.star[data-crit="' + crit + '"]').forEach(function (s2) {
                var v2 = parseInt(s2.getAttribute('data-val'), 10);
                s2.classList.toggle('on', v2 <= val);
                s2.textContent = v2 <= val ? '★' : '☆';
              });
            });
          }
          var notasEl = card.querySelector('[data-notas]');
          if (notasEl) notasEl.value = draft.notas || '';
          UTIL.toast('Réponse restaurée dans le formulaire.');
        } else if (b.hasAttribute('data-del')) {
          var i2 = parseInt(b.getAttribute('data-del'), 10);
          if (window.confirm('Supprimer cette réponse de l’historique ? Cette action est irréversible.')) {
            STORE.deleteAnswer(ex.id, i2);
            refreshPrev(card, ex);
            UTIL.toast('Réponse supprimée.');
          }
        }
      });
    });

    var guardar = card.querySelector('[data-guardar]');
    if (guardar) {
      guardar.addEventListener('click', function () {
        var draft = readDraft(card, ex);
        var hayTexto = Object.keys(draft.campos).some(function (k) { return (draft.campos[k] || '').trim(); });
        if (!hayTexto) { UTIL.toast('Écris quelque chose avant d’enregistrer la réponse.', 'err'); return; }
        STORE.addAnswer(ex.id, draft.campos, draft.eval, draft.notas);
        refreshPrev(card, ex);
        card.querySelectorAll('[data-fkey]').forEach(function (ta) { ta.value = ''; });
        UTIL.toast('Réponse enregistrée dans ton historique.');
        if (window.APP && window.APP.refreshProgress) window.APP.refreshProgress();
      });
    }

    var exPdf = card.querySelector('[data-ex-pdf]');
    if (exPdf) {
      exPdf.addEventListener('click', function () {
        if (window.EXPORTER) window.EXPORTER.exportEjercicio(ex.id);
        else UTIL.toast('L’exportateur est encore en cours de chargement.', 'err');
      });
    }

    var repetir = card.querySelector('[data-repetir]');
    if (repetir) {
      repetir.addEventListener('click', function () {
        if (window.confirm('Les champs de cet exercice seront vidés. Tes réponses antérieures restent dans l’historique. Continuer ?')) {
          card.querySelectorAll('[data-fkey]').forEach(function (ta) { ta.value = ''; });
          card.querySelectorAll('.star').forEach(function (s2) { s2.classList.remove('on'); s2.textContent = '☆'; });
          var notasEl = card.querySelector('[data-notas]');
          if (notasEl) notasEl.value = '';
          STORE.setDraft(ex.id, { campos: {}, eval: {}, notas: '' });
          UTIL.toast('Exercice prêt à refaire. L’historique est conservé.');
        }
      });
    }
  }

  R.renderInto = function (container, exercises, ctx) {
    exercises.forEach(function (ex) {
      var card = R.exCard(ex, ctx);
      if (ctx && ctx.colapsable) {
        var det = document.createElement('details');
        det.className = 'ex-collapse';
        det.innerHTML = '<summary><span class="ex-sum-num">' + (ex.duracion ? UTIL.esc(ex.duracion) + ' · ' : '') + UTIL.esc(ex.titulo || 'Exercice') + '</span>' +
          '<span class="ex-sum-hint">déplier pour faire</span></summary><div class="ex-collapse-body"></div>';
        det.querySelector('.ex-collapse-body').appendChild(card);
        container.appendChild(det);
      } else {
        container.appendChild(card);
      }
    });
  };

  window.RENDER = R;
})();
