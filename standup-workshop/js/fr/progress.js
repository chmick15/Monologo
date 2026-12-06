/* Seguimiento: Mi evolución (gráficas locales). La consulta libre vive en Cursos. */
(function () {
  'use strict';

  var P = {};

  /* ================= Mi evolución ================= */
  function chartLinea(serie) {
    if (serie.length < 2) {
      return '<p class="muted">Avec une seule ou aucune réponse évaluée, pas encore de courbe. Continue à faire des exercices et à noter tes réponses : tu verras ici ta tendance.</p>';
    }
    var w = 560, h = 180, pad = 28;
    var pts = serie.slice(-40);
    var step = (w - pad * 2) / (pts.length - 1);
    var path = pts.map(function (p, i) {
      var x = pad + i * step;
      var y = h - pad - ((p.media - 1) / 4) * (h - pad * 2);
      return (i ? 'L' : 'M') + x.toFixed(1) + ',' + y.toFixed(1);
    }).join(' ');
    var labels = '<line x1="' + pad + '" y1="' + (h - pad) + '" x2="' + (w - pad) + '" y2="' + (h - pad) + '" stroke="#ccc"/>' +
      '<line x1="' + pad + '" y1="' + pad + '" x2="' + pad + '" y2="' + (h - pad) + '" stroke="#ccc"/>' +
      '<text x="' + (pad - 6) + '" y="' + (pad + 4) + '" text-anchor="end" font-size="10">5</text>' +
      '<text x="' + (pad - 6) + '" y="' + (h - pad + 4) + '" text-anchor="end" font-size="10">1</text>';
    return '<svg class="chart" viewBox="0 0 ' + w + ' ' + h + '" role="img" aria-label="Évolution de ta moyenne d’autoévaluation">' + labels +
      '<path d="' + path + '" fill="none" stroke="#663399" stroke-width="2.5"/></svg>' +
      '<p class="muted">Moyenne d’autoévaluation par réponse enregistrée (derniers ' + pts.length + '). C’est ta propre perception, pas une mesure objective.</p>';
  }

  function chartBarras(medias) {
    var keys = Object.keys(window.EVAL_CRITERIOS);
    var vals = keys.map(function (k) { return medias[k] || 0; });
    var maxV = Math.max.apply(null, vals.concat([1]));
    return '<div class="barras">' + keys.map(function (k, i) {
      var pct = Math.round((vals[i] / 5) * 100);
      return '<div class="barra-row"><span class="barra-label">' + window.EVAL_CRITERIOS[k] + '</span>' +
        '<span class="barra-track"><span class="barra-fill" style="width:' + pct + '%"></span></span>' +
        '<span class="barra-val">' + (vals[i] ? vals[i].toFixed(1) : '—') + '</span></div>';
    }).join('') + '</div>' +
      '<p class="muted">Moyenne par critère sur toutes tes réponses évaluées. Les critères les plus bas sont tes axes de travail, pas un verdict.</p>';
  }

  function chartMensual(serie) {
    var meses = {};
    serie.forEach(function (p) {
      var d = new Date(p.fecha);
      if (isNaN(d.getTime())) return;
      var k = d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0');
      meses[k] = (meses[k] || 0) + 1;
    });
    var keys = Object.keys(meses).sort().slice(-12);
    if (!keys.length) return '<p class="muted">Pas encore de réponses évaluées : tu verras ici ton activité mensuelle.</p>';
    var w = 560, h = 160, pad = 28;
    var max = Math.max.apply(null, keys.map(function (k) { return meses[k]; }));
    var step = (w - pad * 2) / keys.length;
    var barras = keys.map(function (k, i) {
      var bh = Math.round((meses[k] / max) * (h - pad * 2));
      var x = pad + i * step + step * 0.15;
      var bw = step * 0.7;
      var etiqueta = k.slice(5) + '/' + k.slice(2, 4);
      return '<rect x="' + x.toFixed(1) + '" y="' + (h - pad - bh) + '" width="' + bw.toFixed(1) + '" height="' + bh + '" fill="#663399"/>' +
        '<text x="' + (x + bw / 2).toFixed(1) + '" y="' + (h - pad - bh - 4) + '" text-anchor="middle" font-size="10">' + meses[k] + '</text>' +
        '<text x="' + (x + bw / 2).toFixed(1) + '" y="' + (h - pad + 12) + '" text-anchor="middle" font-size="9">' + etiqueta + '</text>';
    }).join('');
    return '<svg class="chart" viewBox="0 0 ' + w + ' ' + h + '" role="img" aria-label="Réponses évaluées par mois">' +
      '<line x1="' + pad + '" y1="' + (h - pad) + '" x2="' + (w - pad) + '" y2="' + (h - pad) + '" stroke="#ccc"/>' + barras + '</svg>' +
      '<p class="muted">Réponses d’exercices évaluées par mois (derniers ' + keys.length + ' mois). La constance, pas l’intensité, fait bouger cette barre.</p>';
  }

  function isoDay(d) {
    var p = function (n) { return (n < 10 ? '0' : '') + n; };
    return d.getFullYear() + '-' + p(d.getMonth() + 1) + '-' + p(d.getDate());
  }

  function cadenaHTML() {
    var dias = STORE.data.cadena || [];
    var hoy = new Date();
    var celdas = '', i, d, iso, on;
    for (i = 34; i >= 0; i--) {
      d = new Date(hoy.getFullYear(), hoy.getMonth(), hoy.getDate() - i);
      iso = isoDay(d);
      on = dias.indexOf(iso) >= 0;
      celdas += '<button type="button" class="chain-day' + (on ? ' on' : '') + '" data-cadena="' + iso + '" title="' + iso + '" aria-label="Marquer le ' + iso + '" aria-pressed="' + on + '"></button>';
    }
    var actuel = 0, record = 0, run = 0;
    dias.forEach(function (iso, idx) {
      var prev = idx > 0 ? dias[idx - 1] : null;
      var contigua = prev && (new Date(iso) - new Date(prev)) === 86400000;
      run = contigua ? run + 1 : 1;
      if (run > record) record = run;
    });
    for (i = 0; i < 365; i++) {
      iso = isoDay(new Date(hoy.getFullYear(), hoy.getMonth(), hoy.getDate() - i));
      if (dias.indexOf(iso) >= 0) actuel++; else if (i > 0) break;
    }
    return '<div class="chain-grid">' + celdas + '</div>' +
      '<p class="muted">5 dernières semaines : touche un jour pour le marquer ou le démarquer. Chaîne actuelle : <strong>' + actuel + ' jour' + (actual === 1 ? '' : 's') + '</strong> · Record : <strong>' + record + '</strong> · Total marqué : <strong>' + dias.length + '</strong>. Méthode des cases de Jerry Seinfeld : ne brise pas la chaîne (voir l’exercice m14-habito).</p>';
  }

  function carreraHTML(st) {
    if (!window.CARRERA) return '';
    var car = window.CARRERA.nivelDe(st.xp || 0);
    var desbloqueados = STORE.data.logros || {};
    var total = window.CARRERA.LOGROS.length;
    var xp = st.xp || 0;
    var desbloq = window.CARRERA.NIVELES.filter(function (n) { return xp >= n.min; }).length;
    var filasNivel = window.CARRERA.NIVELES.map(function (n, idx) {
      var ouvert = xp >= n.min;
      return '<div class="nivel-fila' + (idx === car.i ? ' actuel' : ouvert ? ' ouvert' : ' fermé') + '">' +
        '<span class="nivel-emoji" aria-hidden="true">' + n.emoji + '</span>' +
        '<span class="nivel-nom"><strong>' + UTIL.esc(n.nombre) + '</strong> · depuis ' + n.min + ' XP' + (idx === car.i ? ' · <em>niveau actuel</em>' : '') + '</span>' +
        '<span class="chip">' + (abierto ? '✓ débloqué' : '🔒 bloqué') + '</span>' +
        '</div>';
    }).join('');
    var medallas = window.CARRERA.LOGROS.map(function (l) {
      var on = !!desbloqueados[l.id];
      return '<div class="logro' + (on ? ' on' : '') + '" title="' + UTIL.esc(l.desc) + (on ? '' : ' (bloqué)') + '">' +
        '<span class="logro-emoji" aria-hidden="true">' + l.emoji + '</span>' +
        '<span class="logro-txt"><strong>' + UTIL.esc(l.titulo) + '</strong><em>' + UTIL.esc(l.desc) + '</em></span>' +
        '</div>';
    }).join('');
    return '<section class="section"><h3>Ma progression</h3><div class="section-body">' +
      '<p class="carrera-nivel"><span class="carrera-emoji">' + car.emoji + '</span> <strong>' + car.nombre + '</strong> · niveau ' + (car.i + 1) + ' de ' + window.CARRERA.NIVELES.length + ' · ' + (st.xp || 0) + ' XP</p>' +
      (car.siguiente
        ? '<div class="xp-bar" role="progressbar" aria-valuenow="' + car.pct + '" aria-valuemin="0" aria-valuemax="100"><div class="xp-fill" style="width:' + car.pct + '%"></div></div>' +
          '<p class="muted">Il te manque ' + (car.siguiente.min - (st.xp || 0)) + ' XP pour ' + car.siguiente.emoji + ' ' + car.siguiente.nombre + '.</p>'
        : '<p class="muted">Niveau maximum de la progression : tu as parcouru tout le circuit.</p>') +
      '<p class="muted nivel-anterior">' + (car.i > 0
        ? 'Niveau précédent atteint : ' + window.CARRERA.NIVELES[car.i - 1].emoji + ' ' + UTIL.esc(window.CARRERA.NIVELES[car.i - 1].nombre) + ' (' + window.CARRERA.NIVELES[car.i - 1].min + ' XP).'
        : 'C’est la première marche : tout le chemin commence ici.') + '</p>' +
      '<h4 class="logros-titulo">Niveaux de la progression (' + desbloq + ' de ' + window.CARRERA.NIVELES.length + ' débloqués)</h4>' +
      '<div class="niveles-lista">' + filasNivel + '</div>' +
      '<p class="muted">On gagne des XP en écrivant : idées et blagues +5 · bits, textes, versions et analyses +10 · réponses d’exercice +15 · sections lues +5 · modules +20 · séances +15 · pas de Parcours +15 · jours de chaîne +5 · succès +20.</p>' +
      '<h4 class="logros-titulo">Succès (' + Object.keys(desbloqueados).length + ' de ' + total + ')</h4>' +
      '<div class="logros-grid">' + medallas + '</div>' +
      '</div></section>';
  }

  P.renderEvolucion = function (view, actions) {
    var st = STORE.stats();
    var pendientes = window.DATA.creatividad.length + 0;
    var totalEj = RENDER.allExercises().length;
    var nivG = window.CARRERA ? window.CARRERA.nivelGlobal(st) : null;
    view.innerHTML =
      '<header class="page-head"><p class="page-kicker">Suivi</p><h2>Mon évolution</h2>' +
      '<p class="page-sub">Statistiques locales construites avec tes propres notations. Aucun chiffre ne mesure ton talent : ils servent à détecter des axes de travail.</p>' +
      (nivG ? '<p class="nivel-global">Niveau de formation : <strong>' + nivG.nombre + '</strong> · ' + nivG.pct + ' % du programme</p>' : '') + '</header>' +
      carreraHTML(st) +
      '<section class="section"><h3>Chiffres</h3><div class="stat-grid">' +
      '<div class="stat"><strong>' + st.numRespuestas + '</strong><span>réponses enregistrées</span></div>' +
      '<div class="stat"><strong>' + st.ejercicios + '</strong><span>exercices travaillés</span></div>' +
      '<div class="stat"><strong>' + (totalEj - st.ejercicios) + '</strong><span>exercices à faire</span></div>' +
      '<div class="stat"><strong>' + st.sesionesHechas + '/' + window.DATA.sesiones.length + '</strong><span>séances réalisées</span></div>' +
      '<div class="stat"><strong>' + st.textos + '</strong><span>textes créés</span></div>' +
      '<div class="stat"><strong>' + st.bits + '</strong><span>bits développés</span></div>' +
      '<div class="stat"><strong>' + st.ideas + '</strong><span>idées dans la banque</span></div>' +
      '<div class="stat"><strong>' + st.favoritos + '</strong><span>favoris marqués</span></div>' +
      '</div></section>' +
      '<section class="section"><h3>Autoévaluation moyenne par critère</h3><div class="section-body">' + chartBarras(st.medias) + '</div></section>' +
      '<section class="section"><h3>Courbe d’évolution</h3><div class="section-body">' + chartLinea(st.serie) + '</div></section>' +
      '<section class="section"><h3>Activité par mois</h3><div class="section-body">' + chartMensual(st.serie) + '</div></section>' +
      '<section class="section"><h3>Chaîne de pratique (Seinfeld)</h3><div class="section-body">' + cadenaHTML() + '</div></section>' +
      '<section class="section"><h3>Dernière activité</h3><div class="section-body"><ul>' +
      '<li>Dernière modification de ton cahier : ' + UTIL.fmtDate(STORE.data.meta.modificado) + '</li>' +
      '<li>Modules complets : ' + st.modulosLeidos + ' de ' + window.DATA.modulos.length + '</li>' +
      '<li>Sets en préparation : ' + st.sets + '</li>' +
      '</ul></div></section>';

    if (window.EXPORTER) {
      window.EXPORTER.mount(actions, { type: 'progreso', titulo: 'Mon évolution — statistiques' });
      var dip = document.createElement('button');
      dip.type = 'button';
      dip.className = 'btn btn-ghost';
      dip.textContent = '\uD83C\uDF93 Diplôme (PDF)';
      dip.title = 'Certificat de progression ou de fin, selon ton avancée';
      dip.addEventListener('click', function () { window.EXPORTER.export({ type: 'diploma' }); });
      actions.appendChild(dip);
    }
    view.querySelectorAll('[data-cadena]').forEach(function (b) {
      b.addEventListener('click', function () {
        STORE.toggleCadena(this.getAttribute('data-cadena'));
        P.renderEvolucion(view, actions);
      });
    });
  };

  /* ---------- Mes réponses d’exercices ---------- */
  P.renderRespuestas = function (view, actions) {
    var filas = [];
    (window.RENDER && window.RENDER.allExercises ? window.RENDER.allExercises() : []).forEach(function (slot) {
      var ex = STORE.getEx(slot.ex.id);
      (ex.respuestas || []).forEach(function (r, i) {
        filas.push({ ex: slot.ex, padre: slot.padre, ctx: slot.ctx, r: r, i: i });
      });
    });
    filas.sort(function (a, b) { return String(b.r.fecha || '').localeCompare(String(a.r.fecha || '')); });
    var st = P.renderRespuestas._st || { q: '', ctx: 'todos' };
    P.renderRespuestas._st = st;
    var vis = filas.filter(function (f) {
      if (st.ctx !== 'todos' && f.ctx !== st.ctx) return false;
      if (st.q) {
        var blob = JSON.stringify([f.ex.titulo, f.ex.consigna, f.r.campos, f.r.notas]) || '';
        if (blob.toLowerCase().indexOf(st.q.toLowerCase()) < 0) return false;
      }
      return true;
    });
    var html = '<header class="page-head"><p class="page-kicker">Suivi</p><h2>Mes réponses d’exercices</h2>' +
      '<p class="page-sub">Tout ce que tu as écrit dans les exercices du cours, des séances et de la créativité. Chaque réponse peut rejoindre la Banque d’idées en un clic : idée → blague → bit → texte.</p></header>';
    html += '<div class="toolbar resp-toolbar"><input class="in" id="resp-q" placeholder="Chercher dans mes réponses (titre, consigne, ton texte…)" value="' + UTIL.esc(st.q) + '">' +
      '<select class="in" id="resp-f-ctx">' +
      [['todos', 'Tout l’atelier'], ['modulo', 'Modules'], ['sesion', 'Séances'], ['creatividad', 'Créativité quotidienne']].map(function (o) {
        return '<option value="' + o[0] + '"' + (st.ctx === o[0] ? ' selected' : '') + '>' + o[1] + '</option>';
      }).join('') +
      '</select><span class="muted resp-count">' + vis.length + ' / ' + filas.length + ' réponse(s)</span></div>';
    function bindFiltros(vv) {
      vv.querySelector('#resp-q').addEventListener('input', function (e) {
        st.q = e.target.value;
        P.renderRespuestas(vv, actions);
        var q2 = vv.querySelector('#resp-q');
        if (q2) { q2.focus(); try { q2.setSelectionRange(q2.value.length, q2.value.length); } catch (err) { /* sin soporte */ } }
      });
      vv.querySelector('#resp-f-ctx').addEventListener('change', function (e) {
        st.ctx = e.target.value;
        P.renderRespuestas(vv, actions);
      });
    }
    if (!filas.length) {
      html += '<section class="section"><div class="section-body"><p class="muted">Tu n’as pas encore enregistré de réponses. Fais n’importe quel exercice (par exemple dans une leçon d’un module) et il apparaîtra ici.</p></div></section>';
      view.innerHTML = html;
      bindFiltros(view);
      return;
    }
    if (!vis.length) {
      html += '<section class="section"><div class="section-body"><p class="muted">Aucune réponse ne correspond à la recherche ou au filtre actuel.</p></div></section>';
      view.innerHTML = html;
      bindFiltros(view);
      return;
    }
    html += '<section class="section"><h3>' + vis.length + ' réponse(s)</h3><div class="section-body resp-lista">';
    filas.forEach(function (f) {
      var camposTxt = Object.keys(f.r.campos || {}).filter(function (k) { return (f.r.campos[k] || '').trim(); })
        .map(function (k) {
          var fld = (f.ex.fields || []).filter(function (ff) { return ff.key === k; })[0];
          return '<div class="prev-campo"><em>' + UTIL.esc(fld ? fld.label : k) + ':</em> ' + UTIL.esc(f.r.campos[k]) + '</div>';
        }).join('');
      var donde = f.ctx === 'sesion' ? 'Séance : ' + (f.padre ? (f.padre.titulo || f.padre.id) : '') : (f.ctx === 'creatividad' ? 'Créativité quotidienne' : 'Module : ' + (f.padre ? f.padre.titulo : ''));
      var href = f.ctx === 'sesion' ? '#/sesion/' + f.padre.id : (f.ctx === 'creatividad' ? '#/creatividad' : '#/modulo/' + f.padre.id);
      html += '<article class="resp-card" data-ex="' + UTIL.esc(f.ex.id) + '" data-i="' + f.i + '">' +
        '<header><h4>' + UTIL.esc(f.ex.titulo || f.ex.id) + '</h4><span class="muted">' + UTIL.fmtDate(f.r.fecha) + '</span></header>' +
        '<p class="muted">' + UTIL.esc(donde) + '</p>' +
        (f.ex.consigna ? '<p class="resp-consigna"><strong>Consigne :</strong> ' + f.ex.consigna + '</p>' : '') + camposTxt +
        (f.r.notas ? '<p class="prev-notas">' + UTIL.esc(f.r.notas) + '</p>' : '') +
        '<div class="nb-actions">' +
        '<a class="btn btn-sm btn-ghost" href="' + href + '">Ouvrir l’exercice</a>' +
        '<button type="button" class="btn btn-sm" data-a-idea>→ Banque d’idées</button>' +
        '</div></article>';
    });
    html += '</div></section>' +
      window.NANARD.box('Ces réponses sont de la matière première : ce que tu as déjà écrit avec honnêteté. Emporte-les vers la Banque d’idées et convertis-les : une observation devient idée, l’idée devient blague, la blague bit et le bit texte.');
    view.innerHTML = html;
    view.querySelectorAll('[data-a-idea]').forEach(function (b) {
      b.addEventListener('click', function () {
        var card = b.closest('.resp-card');
        var f2 = filas.filter(function (x) { return x.ex.id === card.getAttribute('data-ex') && String(x.i) === card.getAttribute('data-i'); })[0];
        if (!f2) return;
        var texto = Object.keys(f2.r.campos || {}).map(function (k) {
          var fld = (f2.ex.fields || []).filter(function (ff) { return ff.key === k; })[0];
          var v = (f2.r.campos[k] || '').trim();
          return v ? ((fld ? fld.label : k) + ': ' + v) : '';
        }).filter(Boolean).join('\n\n');
        if (!texto) texto = f2.r.notas || '';
        STORE.addIdea({ titulo: 'Réponse : ' + (f2.ex.titulo || f2.ex.id), tema: 'helpers', idea: texto, observacion: f2.r.notas || '', opinion: '', angulo: '', etiquetas: ['helpers'] });
        UTIL.toast('Idée enregistrée avec l’étiquette «helpers» : ta boîte d’inspiration personnelle. Nanard la recommande quand tu écriras des blagues ou des textes.');
        if (window.APP && window.APP.refreshProgress) window.APP.refreshProgress();
      });
    });
    if (window.EXPORTER) window.EXPORTER.mount(actions, { type: 'respuestas', titulo: 'Mes réponses d’exercices' });
    bindFiltros(view);
  };

  window.PROGRESS = P;
})();
