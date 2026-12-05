/* Statistiques de l’atelier: producción, oficio, actividad diaria y material por estado. */
(function () {
  'use strict';

  function esc(s) { return window.UTIL ? window.UTIL.esc(s) : String(s == null ? '' : s); }

  function statCard(num, lab) {
    return '<div class="stat-card"><div class="stat-num">' + num + '</div><div class="stat-lab">' + lab + '</div></div>';
  }

  function etiquetasDe(x) {
    var e = x && x.etiquetas;
    if (Array.isArray(e)) return e.filter(Boolean);
    if (typeof e === 'string' && e.trim()) return e.split(',').map(function (s) { return s.trim(); }).filter(Boolean);
    return [];
  }

  function minutosTexto(txt) {
    var w = window.UTIL ? window.UTIL.words(txt || '') : String(txt || '').split(/\s+/).filter(Boolean).length;
    return w ? (w / 140) * 1.3 : 0;
  }

  function chartActividad(diario, dias) {
    var dias14 = [];
    var hoy = new Date();
    for (var i = 13; i >= 0; i--) {
      var d = new Date(hoy.getFullYear(), hoy.getMonth(), hoy.getDate() - i);
      var key = d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
      dias14.push({ key: key, min: (diario[key] || {}).min || 0, ej: (diario[key] || {}).ej || 0, label: String(d.getDate()) });
    }
    var max = Math.max.apply(null, dias14.map(function (x) { return x.min; }).concat([1]));
    var totalMin = dias14.reduce(function (a, x) { return a + x.min; }, 0);
    var diasActivos = dias14.filter(function (x) { return x.min > 0; }).length;
    var mejor = dias14.reduce(function (a, x) { return x.min > a.min ? x : a; }, { min: 0, label: '-' });
    var W = 700, H = 120, bw = W / 14;
    var bars = dias14.map(function (x, i) {
      var h = x.min ? Math.max(4, Math.round((x.min / max) * (H - 24))) : 2;
      var px = i * bw + 8, py = H - 18 - h;
      var color = x.min ? 'var(--accent)' : 'var(--line)';
      return '<rect x="' + px + '" y="' + py + '" width="' + (bw - 14) + '" height="' + h + '" rx="3" fill="' + color + '"><title>' + x.key + ': ' + x.min + ' min · ' + x.ej + ' ejercicios</title></rect>' +
        (i % 2 === 0 ? '<text x="' + (px + (bw - 14) / 2) + '" y="' + (H - 4) + '" font-size="10" text-anchor="middle" fill="currentColor" opacity=".55">' + x.label + '</text>' : '');
    }).join('');
    var svg = '<svg viewBox="0 0 ' + W + ' ' + H + '" style="width:100%;height:auto" role="img" aria-label="Activité des 14 derniers jours">' + bars + '</svg>';
    return { svg: svg, totalMin: totalMin, diasActivos: diasActivos, mejor: mejor };
  }

  function barraRow(lab, count, max) {
    var pct = max ? Math.round((count / max) * 100) : 0;
    return '<div class="barra-row"><span class="barra-label">' + esc(lab) + '</span>' +
      '<span class="barra-track"><span class="barra-fill" style="width:' + pct + '%"></span></span>' +
      '<span class="barra-val">' + count + '</span></div>';
  }

  window.STATS = {
    render: function (view) {
      var st = window.STORE.stats();
      var d = window.STORE.data;
      var nb = window.NOTEBOOK;
      var versiones = d.textos.reduce(function (a, t) { return a + t.versiones.length; }, 0);
      var palabras = d.textos.reduce(function (a, t) { return a + (window.UTIL.words(t.contenido || '') || 0); }, 0) +
        d.bits.reduce(function (a, b) { return a + (window.UTIL.words(b.contenido || '') || 0); }, 0);
      var xp = st.xp || 0;
      var nivel = window.CARRERA ? window.CARRERA.nivelDe(xp) : { nombre: '—', emoji: '' };
      var numLogros = Object.keys(d.logros || {}).filter(function (k) { return d.logros[k]; }).length;
      var totalLogros = window.CARRERA ? window.CARRERA.LOGROS.length : 20;
      var act = chartActividad(d.diario || {}, 14);

      var html = '<header class="page-head"><p class="page-kicker">Suivi</p><h2>Statistiques</h2>' +
        '<p class="page-sub">Ton atelier en chiffres : combien tu écris, comment tu progresses dans le métier et dans quel état est ton matériel. Les données viennent uniquement de ton activité locale.</p></header>';

      html += '<section class="section"><h3>Production</h3><div class="section-body"><div class="stat-grid">' +
        statCard(st.ideas, 'Idées dans la banque') +
        statCard(st.chistes, 'Blagues') +
        statCard(st.bits, 'Bits') +
        statCard(st.textos + '<small class="stat-sub"> (' + versiones + ' vers.)</small>', 'Textes') +
        statCard(st.sets, 'Sets') +
        statCard(st.analisis, 'Analyse de passages') +
        statCard(st.jokewebs, 'Joke webs') +
        statCard(palabras.toLocaleString('fr-FR'), 'Mots écrits') +
        '</div></div></section>';

      html += '<section class="section"><h3>Métier</h3><div class="section-body"><div class="stat-grid">' +
        statCard(xp, 'XP accumulés') +
        statCard((nivel.emoji || '') + ' ' + esc(nivel.nombre), 'Niveau de progression') +
        statCard(numLogros + ' / ' + totalLogros, 'Succès débloqués') +
        statCard(st.modulosLeidos + ' / ' + (window.DATA.modulos.length), 'Modules étudiés') +
        statCard(st.ejercicios, 'Exercices travaillés') +
        statCard(st.numRespuestas, 'Réponses enregistrées') +
        statCard(st.sesionesHechas.length + ' / ' + (window.DATA.sesiones ? window.DATA.sesiones.length : 8), 'Séances faites') +
        statCard(st.cadenaDias, 'Jours de série') +
        '</div></div></section>';

      html += '<section class="section"><h3>Activité — 14 derniers jours</h3><div class="section-body">' +
        '<p class="muted">' + act.totalMin + ' min au total · ' + act.diasActivos + ' jours actifs' +
        (act.mejor.min ? ' · meilleur jour : ' + act.mejor.key + ' (' + act.mejor.min + ' min)' : '') + '</p>' +
        act.svg + '</div></section>';

      var porEstado = {};
      (nb && nb.ESTADOS ? nb.ESTADOS : []).forEach(function (e) { porEstado[e] = 0; });
      d.chistes.concat(d.bits, d.textos).forEach(function (x) {
        var e = x.estado || 'Idée';
        porEstado[e] = (porEstado[e] || 0) + 1;
      });
      var maxEst = Math.max.apply(null, Object.keys(porEstado).map(function (k) { return porEstado[k]; }).concat([1]));
      html += '<section class="section"><h3>Matériel par état</h3><div class="section-body">' +
        Object.keys(porEstado).map(function (k) { return barraRow(k, porEstado[k], maxEst); }).join('') +
        '</div></section>';

      var conteo = {};
      d.ideas.concat(d.chistes, d.bits, d.textos).forEach(function (x) {
        etiquetasDe(x).forEach(function (e) {
          var k = e.toLowerCase();
          conteo[k] = (conteo[k] || 0) + 1;
        });
      });
      var top = Object.keys(conteo).sort(function (a, b) { return conteo[b] - conteo[a]; }).slice(0, 8);
      if (top.length) {
        var maxEt = conteo[top[0]];
        html += '<section class="section"><h3>Étiquettes les plus utilisées</h3><div class="section-body">' +
          top.map(function (k) { return barraRow(k, conteo[k], maxEt); }).join('') +
          '</div></section>';
      }

      var durTextos = d.textos.reduce(function (a, t) { return a + minutosTexto(t.contenido); }, 0);
      var durBits = d.bits.reduce(function (a, b) { return a + minutosTexto(b.contenido); }, 0);
      var totalMin = Math.round((durTextos + durBits) * 10) / 10;
      html += '<section class="section"><h3>Temps de matériel estimé</h3><div class="section-body"><div class="stat-grid">' +
        statCard(Math.round(durTextos * 10) / 10 + ' min', 'Textes') +
        statCard(Math.round(durBits * 10) / 10 + ' min', 'Bits') +
        statCard(totalMin + ' min', 'Total estimé') +
        '</div><p class="muted">Estimation à 140 mots par minute, le standard habituel du stand-up.</p></div></section>';

      view.innerHTML = html;
      if (window.EXPORTER) window.EXPORTER.mount(arguments[1], { type: 'estadisticas', titulo: 'Statistiques de l’atelier' });
      if (window.APP && window.APP.refreshProgress) window.APP.refreshProgress();
    }
  };
})();
