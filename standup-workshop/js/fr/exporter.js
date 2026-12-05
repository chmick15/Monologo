/* Exportación PDF: construye una vista editorial A4 en #print-root y llama a window.print().
   Usa la función "Guardar como PDF" del navegador. */
(function () {
  'use strict';

  var E = {};
  var root = function () { return document.getElementById('print-root'); };

  function cabecera(titulo, sub) {
    return '<p class="p-kicker"><svg class="p-logo" width="24" height="17" viewBox="0 0 64 46" aria-hidden="true"><path d="M7 34 C3 20 15 8 32 8 C49 8 61 20 57 34 Z" fill="#6b7a4f"/><path d="M7 34 C3 20 15 8 32 8 C22 12 12 22 10 34 Z" fill="#7d8b5a"/><rect x="4" y="32" width="56" height="7" rx="3.5" fill="#57643f"/><circle cx="32" cy="7" r="3.2" fill="#4a5535"/></svg>Atelier de Nanard · Laboratoire personnel d’écriture comique</p>' +
      '<h1>' + UTIL.esc(titulo) + '</h1>' +
      '<p class="p-meta">' + (sub ? UTIL.esc(sub) + ' · ' : '') +
      new Date().toLocaleDateString('fr-FR', { day: '2-digit', month: 'long', year: 'numeric' }) + '</p>';
  }
  function pie() {
    return '<p class="p-footer">Généré localement par l’Atelier de Nanard. Ton texte reste dans ton navigateur.</p>';
  }
  function bloque(label, contenidoHTML) {
    if (!contenidoHTML) return '';
    return '<div class="p-block"><span class="p-label">' + label + '</span><div>' + contenidoHTML + '</div></div>';
  }
  function lineasRespuesta() {
    return '<div class="p-notes" aria-hidden="true"></div>';
  }
  function ejPrint(ex, conRespuestas) {
    var out = '<h3>' + UTIL.esc(ex.titulo) + '</h3>';
    if (ex.objetivo) out += '<p><strong>Objectif :</strong> ' + ex.objetivo + '</p>';
    if (ex.explicacion) out += bloque('Explication', ex.explicacion);
    if (ex.consigna) out += bloque('Consigne', ex.consigna);
    if (ex.pasos) out += '<ol>' + ex.pasos.map(function (p) { return '<li>' + p + '</li>'; }).join('') + '</ol>';
    if (ex.ejemplo) {
      if (Array.isArray(ex.ejemplo)) out += bloque('Exemples', '<ul>' + ex.ejemplo.map(function (e) {
        return '<li><strong>' + UTIL.esc(e.label) + ':</strong> ' + e.text + '</li>';
      }).join('') + '</ul>');
      else out += bloque('Exemple', '<p>' + ex.ejemplo + '</p>');
    }
    if (ex.variantes) out += bloque('Variantes', '<ul>' + ex.variantes.map(function (v) { return '<li>' + v + '</li>'; }).join('') + '</ul>');
    if (ex.consejos) out += bloque('Conseils', '<ul>' + ex.consejos.map(function (c) { return '<li>' + c + '</li>'; }).join('') + '</ul>');
    if (ex.criterios) out += bloque('Critères', '<ul>' + ex.criterios.map(function (c) { return '<li>' + c + '</li>'; }).join('') + '</ul>');
    if (ex.fields) {
      out += '<table><thead><tr><th style="width:30%">Champ</th><th>Ta réponse</th></tr></thead><tbody>' +
        ex.fields.map(function (f) {
          return '<tr><td>' + UTIL.esc(f.label) + '</td><td>' + lineasRespuesta() + '</td></tr>';
        }).join('') + '</tbody></table>';
    }
    if (conRespuestas) {
      var exStore = STORE.getEx(ex.id);
      var rs = exStore.respuestas || [];
      if (rs.length) {
        out += '<h4>Tes réponses enregistrées</h4>' + rs.map(function (r) {
          var camposTxt = Object.keys(r.campos || {}).filter(function (k) { return (r.campos[k] || '').trim(); })
            .map(function (k) { return '<p><strong>' + UTIL.esc(k) + ':</strong></p><div class="p-answer">' + UTIL.esc(r.campos[k]) + '</div>'; }).join('');
          var evalTxt = Object.keys(r.eval || {}).filter(function (c) { return r.eval[c]; })
            .map(function (c) { return window.EVAL_CRITERIOS[c] + ' ' + r.eval[c] + '/5'; }).join(' · ');
          return '<div class="p-card"><p class="p-meta">' + UTIL.fmtDate(r.fecha) + (evalTxt ? ' · ' + evalTxt : '') + '</p>' + camposTxt +
            (r.notas ? '<p><em>Notes : ' + UTIL.esc(r.notas) + '</em></p>' : '') + '</div>';
        }).join('');
      }
      if (exStore.notas) out += bloque('Observations de l’exercice', UTIL.esc(exStore.notas));
    }
    return '<div class="p-card">' + out + '</div>';
  }

  function build(spec) {
    var html = '';
    if (spec.type === 'modulo') {
      var m = window.DATA.modulos.find(function (x) { return x.id === spec.id; });
      if (!m) return null;
      html = cabecera('Module ' + UTIL.numModulo(m) + ' (n.º ' + parseInt(m.num, 10) + ') — ' + m.titulo, m.sub);
      html += bloque('Objectif', m.objetivo);
      if (m.comoUsarlo) html += bloque('Comment l’utiliser', m.comoUsarlo);
      m.secciones.forEach(function (s) {
        html += '<h2>' + s.t + '</h2><div>' + s.h + '</div>';
      });
      if (m.id === 'm03') {
        html += '<h2>Laboratoire d’associations d’idées</h2>' + (window.MECHANISMS || []).map(function (me) {
          return '<h3>' + me.n + '. ' + UTIL.esc(me.nombre) + '</h3><p>' + me.resumen + '</p><p>' + me.explicacion + '</p><p><em>' + me.ejemplo + '</em></p>';
        }).join('');
      }
      html += '<h2>Exercices</h2>' + m.ejercicios.map(function (ex) { return ejPrint(ex, true); }).join('');
      if (m.resultado) html += bloque('Résultat attendu', m.resultado);
    } else if (spec.type === 'sesion') {
      var s = window.DATA.sesiones.find(function (x) { return x.id === spec.id; });
      if (!s) return null;
      html = cabecera('Séance — ' + s.titulo, s.duracion);
      html += bloque('Objectifs', '<ul>' + s.objetivos.map(function (o) { return '<li>' + o + '</li>'; }).join('') + '</ul>');
      (s.teoria || []).forEach(function (t) { html += '<h2>' + t.t + '</h2><div>' + t.h + '</div>'; });
      html += '<h2>Exercices</h2>' + s.ejercicios.map(function (ex) { return ejPrint(ex, true); }).join('');
      if (s.resultado) html += bloque('Résultat attendu', s.resultado);
      if (s.autoeval) html += bloque('Autoévaluation (1–5)', '<ol>' + s.autoeval.map(function (f) { return '<li>' + f + ' ____</li>'; }).join('') + '</ol>');
      if (s.siguiente) html += bloque('Prochaines étapes', s.siguiente);
    } else if (spec.type === 'ejercicio') {
      var ref = RENDER.byId(spec.id);
      if (!ref) return null;
      html = cabecera('Exercice — ' + ref.ex.titulo, (ref.padre ? ref.padre.titulo : 'Créativité quotidienne'));
      html += ejPrint(ref.ex, true);
    } else if (spec.type === 'persona') {
      var p = STORE.data.persona;
      var nomPer = (STORE.personaActivaObj && STORE.personaActivaObj().nombre) || '';
      html = cabecera('Mon personnage scénique' + (nomPer && nomPer !== 'Principal' ? ' — ' + UTIL.esc(nomPer) : ''), 'Fiche modifiable');
      var fields = [
        ['Comment je veux qu’on me voie', 'comoMeVen'], ['Comment je suis vraiment', 'comoSoy'],
        ['Ce que je veux dominer', 'quieroDominar'], ['Ce qui m’est difficile à reconnaître', 'meCuesta'],
        ['Ce que je critique chez les autres (et que je fais)', 'critico'], ['Sur quoi je me sens supérieur', 'superior'],
        ['De quoi je me sens incertain', 'inseguro'], ['Contradiction centrale', 'contradiccionCentral'],
        ['Défaut comme superpouvoir', 'defectoSuperpoder'], ['Attitude dominante', 'actitud']
      ];
      html += '<table><tbody>' + fields.map(function (f) {
        return '<tr><th>' + f[0] + '</th><td>' + UTIL.esc((p.campos || {})[f[1]] || '') + '</td></tr>';
      }).join('') + '</tbody></table>';
      if (p.notas) html += bloque('Notes', UTIL.esc(p.notas));
      if (p.actualizado) html += '<p class="p-meta">Dernière mise à jour : ' + UTIL.fmtDate(p.actualizado) + '</p>';
    } else if (spec.type === 'texto') {
      var t = STORE.data.textos.find(function (x) { return x.id === spec.id; });
      if (!t) return null;
      html = cabecera(t.titulo, 'Texte · état : ' + t.estado);
      html += '<p class="p-meta">Créé : ' + UTIL.fmtDate(t.creado) + ' · Modifié : ' + UTIL.fmtDate(t.modificado) + ' · ' + UTIL.words(t.contenido) + ' mots</p>';
      html += '<p class="p-meta">Guide de lecture : <strong>Chute</strong> en gras · <em>Acting</em> en italique · Note de scène en petit gris · chaque paragraphe porte sa pastille.</p>';
      var psE = String(t.contenido || '').split(/\n\s*\n/).map(function (s) { return s.trim(); }).filter(Boolean);
      if (psE.length <= 1) psE = String(t.contenido || '').split('\n').map(function (s) { return s.trim(); }).filter(Boolean);
      var estE = t.estructura || [];
      html += '<div class="p-texto">' + psE.map(function (pp, i) {
        var rol = estE[i] || '';
        var cuerpo = rol === 'Chute' ? '<strong>' + UTIL.esc(pp) + '</strong>'
          : rol === 'Acting' ? '<em>' + UTIL.esc(pp) + '</em>'
          : rol === 'Note de scène' ? '<span class="p-nota-esc">' + UTIL.esc(pp) + '</span>'
          : UTIL.esc(pp);
        return '<p class="p-parrafo">' + (rol ? '<span class="p-chip">' + UTIL.esc(rol) + '</span> ' : '') + cuerpo + '</p>';
      }).join('') + '</div>';
      if (t.notas) html += bloque('Notes', UTIL.esc(t.notas));
    } else if (spec.type === 'cuaderno-seccion') {
      html = cabecera(spec.titulo, 'Cahier personnel');
      if (spec.titulo === 'Banque d’idées') {
        html += (STORE.data.ideas.length ? STORE.data.ideas.map(function (it) {
          return '<div class="p-card"><h3>' + UTIL.esc(it.titulo) + ' (' + UTIL.esc(it.estado) + ')</h3>' +
            '<p>' + UTIL.esc(it.tema) + '</p>' + bloque('Idée', UTIL.esc(it.idea)) +
            bloque('Observation', UTIL.esc(it.observacion)) + bloque('Opinion', UTIL.esc(it.opinion)) +
            bloque('Angle', UTIL.esc(it.angulo)) + '</div>';
        }).join('') : '<p class="p-meta">Pas encore d’idées enregistrées.</p>');
      } else if (spec.titulo === 'Banque de blagues') {
        html += (STORE.data.chistes.length ? STORE.data.chistes.map(function (c) {
          return '<div class="p-card"><h3>' + UTIL.esc(c.premisa.slice(0, 70)) + '</h3>' +
            '<p><strong>Prémisse :</strong> ' + UTIL.esc(c.premisa) + '</p>' +
            '<p><strong>Setup :</strong> ' + UTIL.esc(c.setup) + '</p>' +
            '<p><strong>Punchline :</strong> ' + UTIL.esc(c.punchline) + '</p>' +
            (c.tags ? '<p><strong>Tags :</strong> ' + UTIL.esc(c.tags) + '</p>' : '') +
            (c.tecnica ? '<p><strong>Technique :</strong> ' + UTIL.esc(c.tecnica) + '</p>' : '') + '</div>';
        }).join('') : '<p class="p-meta">Pas encore de blagues enregistrées.</p>');
      } else if (spec.titulo === 'Bibliothèque de bits') {
        html += (STORE.data.bits.length ? STORE.data.bits.map(function (b) {
          return '<div class="p-card"><h3>' + UTIL.esc(b.titulo) + ' (' + UTIL.esc(b.estado) + ')</h3>' +
            (b.premisa ? '<p><strong>Prémisse :</strong> ' + UTIL.esc(b.premisa) + '</p>' : '') +
            '<div class="p-answer">' + UTIL.esc(b.texto) + '</div>' +
            (b.callbacks ? '<p><strong>Callbacks :</strong> ' + UTIL.esc(b.callbacks) + '</p>' : '') + '</div>';
        }).join('') : '<p class="p-meta">Pas encore de bits enregistrés.</p>');
      } else if (spec.titulo === 'Bibliothèque de textes') {
        html += (STORE.data.textos.length ? STORE.data.textos.map(function (t2) {
          return '<div class="p-card"><h3>' + UTIL.esc(t2.titulo) + ' (' + UTIL.esc(t2.estado) + ')</h3>' +
            '<div class="p-answer">' + UTIL.esc(t2.contenido) + '</div></div>';
        }).join('') : '<p class="p-meta">Pas encore de textes enregistrés.</p>');
      }
    } else if (spec.type === 'cuaderno') {
      html = cabecera('Mon cahier complet', 'Idées, blagues, bits, personnage et textes');
      html += '<h2>Personnage scénique</h2>';
      var pc = STORE.data.persona.campos || {};
      html += Object.keys(pc).filter(function (k) { return pc[k]; }).map(function (k) {
        return bloque(k, UTIL.esc(pc[k]));
      }).join('') || '<p class="p-meta">Fiche non remplie.</p>';
      ['ideas', 'chistes', 'bits'].forEach(function (k) {
        html += '<h2>' + k.charAt(0).toUpperCase() + k.slice(1) + '</h2>';
        html += STORE.data[k].map(function (x) {
          var lineas = Object.keys(x).filter(function (kk) {
            return typeof x[kk] === 'string' && x[kk].trim() && ['id', 'estado'].indexOf(kk) === -1;
          }).map(function (kk) { return '<p><strong>' + kk + ':</strong> ' + UTIL.esc(x[kk]) + '</p>'; }).join('');
          return '<div class="p-card">' + lineas + '</div>';
        }).join('') || '<p class="p-meta">Vide.</p>';
      });
      html += '<h2>Textes</h2>' + (STORE.data.textos.map(function (t3) {
        return '<div class="p-card"><h3>' + UTIL.esc(t3.titulo) + ' (' + UTIL.esc(t3.estado) + ')</h3>' +
          '<div class="p-answer">' + UTIL.esc(t3.contenido) + '</div></div>';
      }).join('') || '<p class="p-meta">Pas de textes.</p>');
    } else if (spec.type === 'progreso') {
      var st = STORE.stats();
      html = cabecera('Ma progression', 'Résumé local');
      html += '<table><tbody>' +
        '<tr><th>Réponses d’exercices</th><td>' + st.numRespuestas + ' (' + st.ejercicios + ' exercices travaillés)</td></tr>' +
        '<tr><th>Séances réalisées</th><td>' + st.sesionesHechas + ' de 8</td></tr>' +
        '<tr><th>Modules complets</th><td>' + st.modulosLeidos + ' de 10</td></tr>' +
        '<tr><th>Cahier</th><td>' + st.ideas + ' idées · ' + st.chistes + ' blagues · ' + st.bits + ' bits · ' + st.textos + ' textes · ' + st.sets + ' sets</td></tr>' +
        '<tr><th>Favoris</th><td>' + st.favoritos + '</td></tr>' +
        '</tbody></table>';
      html += '<h2>Moyenne par critère</h2><table><tbody>' + Object.keys(window.EVAL_CRITERIOS).map(function (c) {
        return '<tr><th>' + window.EVAL_CRITERIOS[c] + '</th><td>' + (st.medias[c] || '—') + ' / 5</td></tr>';
      }).join('') + '</tbody></table>';
      html += '<p class="p-meta">Ces chiffres reflètent ta propre autoévaluation, pas une mesure objective du talent.</p>';
    } else if (spec.type === 'respuestas') {
      var filasR = [];
      (window.RENDER && window.RENDER.allExercises ? window.RENDER.allExercises() : []).forEach(function (slotR) {
        var exR = STORE.getEx(slotR.ex.id);
        (exR.respuestas || []).forEach(function (r2, iR) {
          filasR.push({ ex: slotR.ex, padre: slotR.padre, ctx: slotR.ctx, r: r2, i: iR });
        });
      });
      filasR.sort(function (a, b) { return String(b.r.fecha || '').localeCompare(String(a.r.fecha || '')); });
      html = cabecera('Mes réponses d’exercices', filasR.length + ' réponses avec leurs questions');
      html += filasR.map(function (f) {
        var donde = f.ctx === 'sesion' ? 'Séance : ' + (f.padre ? (f.padre.titulo || f.padre.id) : '') : (f.ctx === 'creatividad' ? 'Créativité quotidienne' : 'Module : ' + (f.padre ? f.padre.titulo : ''));
        var camposTxt = Object.keys(f.r.campos || {}).filter(function (k) { return (f.r.campos[k] || '').trim(); }).map(function (k) {
          var fld = (f.ex.fields || []).filter(function (ff) { return ff.key === k; })[0];
          return '<p><strong>Question — ' + (fld ? fld.label : k) + ':</strong> ' + UTIL.esc(f.r.campos[k]) + '</p>';
        }).join('') || '<p class="p-meta">(sans champs)</p>';
        return '<div class="p-card"><h3>' + UTIL.esc(f.ex.titulo || f.ex.id) + '</h3>' +
          '<p class="p-meta">' + donde + ' · ' + UTIL.fmtDate(f.r.fecha) + '</p>' +
          (f.ex.consigna ? '<p><strong>Consigne de l’exercice :</strong> ' + f.ex.consigna + '</p>' : '') +
          camposTxt +
          (f.r.notas ? '<p><strong>Observations :</strong> ' + UTIL.esc(f.r.notas) + '</p>' : '') +
          '</div>';
      }).join('') || '<p class="p-meta">Pas encore de réponses.</p>';
    } else if (spec.type === 'creatividad') {
      html = cabecera('Laboratoire de créativité — énoncés', window.DATA.creatividad.length + ' exercices');
      html += window.DATA.creatividad.map(function (ex) { return ejPrint(ex, false); }).join('');
    } else if (spec.type === 'analisis') {
      var an = STORE.data.analisis.find(function (x) { return x.id === spec.id; });
      if (!an) return null;
      html = cabecera('Analyse — ' + an.titulo, 'Structure, métriques et diagnostic');
      html += window.ANALYSIS.buildPrint(an);
    } else if (spec.type === 'bibliografia') {
      var b = window.DATA.biblio;
      html = cabecera('Bibliographie et transparence pédagogique', '');
      html += '<h2>Livres de référence</h2>' + b.libros.map(function (l) {
        return '<p><strong>' + UTIL.esc(l.autor) + ' — ' + UTIL.esc(l.titulo) + '</strong><br>' + l.aportacion + '<br><em>' + l.enlace + '</em></p>';
      }).join('');
      html += '<h2>Standup France (inspiration, pas copie)</h2><ul>' + b.standupFrance.fuentes.map(function (f) {
        return '<li>' + UTIL.esc(f.titulo) + ' — ' + f.url + '</li>';
      }).join('') + '</ul>';
      html += '<h2>Comment ce cours est construit</h2><p>' + b.comoEstaConstruido.intro + '</p>' +
        b.comoEstaConstruido.capas.map(function (c) { return '<h3>' + c.t + '</h3><p>' + c.h + '</p>'; }).join('');
    } else if (spec.type === 'sets') {
      html = cabecera('Mis sets', 'Organisateur du Module 10');
      html += (STORE.data.sets.length ? STORE.data.sets.map(function (s2) {
        var total = s2.items.reduce(function (a, it) { return a + (parseFloat(it.min) || 0); }, 0);
        return '<div class="p-card"><h3>' + UTIL.esc(s2.titulo) + ' — ' + total.toFixed(1) + ' min de ' + s2.minutos + '</h3>' +
          '<ol>' + s2.items.map(function (it) { return '<li>' + UTIL.esc(it.titulo) + ' (' + (parseFloat(it.min) || 0) + ' min)</li>'; }).join('') + '</ol></div>';
      }).join('') : '<p class="p-meta">Pas encore de sets.</p>');
    } else if (spec.type === 'estadisticas') {
      var stE = STORE.stats();
      var dE = STORE.data;
      var versionesE = dE.textos.reduce(function (a, t) { return a + (t.versiones || []).length; }, 0);
      html = cabecera('Statistiques de l’atelier', 'Production, métier et activité');
      html += '<h2>Production</h2><table><tbody>' +
        '<tr><th>Idées</th><td>' + stE.ideas + '</td></tr>' +
        '<tr><th>Blagues</th><td>' + stE.chistes + '</td></tr>' +
        '<tr><th>Bits</th><td>' + stE.bits + '</td></tr>' +
        '<tr><th>Textes</th><td>' + stE.textos + ' (' + versionesE + ' versions)</td></tr>' +
        '<tr><th>Sets</th><td>' + stE.sets + '</td></tr>' +
        '<tr><th>Analyses / Joke webs</th><td>' + stE.analisis + ' / ' + stE.jokewebs + '</td></tr>' +
        '</tbody></table>';
      html += '<h2>Métier</h2><table><tbody>' +
        '<tr><th>XP</th><td>' + (stE.xp || 0) + (window.CARRERA ? ' — ' + window.CARRERA.nivelDe(stE.xp || 0).nombre : '') + '</td></tr>' +
        '<tr><th>Succès</th><td>' + Object.keys(dE.logros || {}).filter(function (k) { return dE.logros[k]; }).length + ' débloqués</td></tr>' +
        '<tr><th>Exercices travaillés</th><td>' + stE.ejercicios + ' (' + stE.numRespuestas + ' réponses)</td></tr>' +
        '<tr><th>Série</th><td>' + stE.cadenaDias + ' jours</td></tr>' +
        '</tbody></table>';
    } else if (spec.type === 'escritos') {
      var itemsW = [];
      (STORE.data.textos || []).forEach(function (t) {
        itemsW.push({ tipo: 'Texte', titulo: t.titulo || 'Texto sin titulo', estado: t.estado || 'Idée', texto: t.contenido || '' });
      });
      (STORE.data.bits || []).forEach(function (b) {
        itemsW.push({ tipo: 'Bit', titulo: b.titulo || 'Bit sin titulo', estado: b.estado || 'Idée', texto: b.texto || '' });
      });
      (STORE.data.chistes || []).forEach(function (c) {
        itemsW.push({ tipo: 'Blague', titulo: c.premisa || 'Blague sans prémisse', estado: c.estado || 'Idée', texto: [c.setup, c.punchline].filter(Boolean).join('\n\n') });
      });
      itemsW = itemsW.filter(function (x) { return String(x.texto || '').trim(); });
      if (!itemsW.length) return null;
      html = cabecera(spec.titulo || 'Révision et partage', itemsW.length + ' pièces du cahier (textes, bits et blagues)');
      html += itemsW.map(function (x) {
        return '<h2>' + UTIL.esc(x.titulo) + '</h2>' +
          '<p class="p-meta">' + x.tipo + ' \u00b7 ' + UTIL.esc(x.estado) + '</p>' +
          '<div class="p-texto">' + String(x.texto).split(/\n\s*\n/).map(function (pp) { return '<p class="p-parrafo">' + UTIL.esc(pp) + '</p>'; }).join('') + '</div>';
      }).join('');
    } else if (spec.type === 'glosario') {
      var termsG = window.GLOSARIO || [];
      if (!termsG.length) return null;
      var catsG = [];
      termsG.forEach(function (g) { if (catsG.indexOf(g.cat) < 0) catsG.push(g.cat); });
      html = cabecera(spec.titulo || 'Glossaire du stand-up', termsG.length + ' termes avec définition courte');
      html += catsG.map(function (cat) {
        return '<h2>' + UTIL.esc(cat) + '</h2><ul>' + termsG.filter(function (g) { return g.cat === cat; })
          .map(function (g) { return '<li><strong>' + UTIL.esc(g.t) + '</strong> \u2014 ' + UTIL.esc(g.def) + '</li>'; }).join('') + '</ul>';
      }).join('');
    } else if (spec.type === 'camino') {
      var rC = (window.RUTAS || []).filter(function (x) { return x.id === spec.id; })[0];
      if (!rC) return null;
      var doneC = (STORE.data.rutas && STORE.data.rutas[rC.id]) || [];
      html = cabecera(rC.titulo, 'Parcours d’apprentissage \u00b7 ' + (rC.duracion || ''));
      html += '<p class="p-meta">' + UTIL.esc(rC.sub || '') + ' ' + UTIL.esc(rC.paraQuien || '') + '</p>';
      html += '<p class="p-meta"><strong>' + doneC.length + ' de ' + rC.pasos.length + '</strong> pas terminés</p>';
      html += '<ul>' + rC.pasos.map(function (p) {
        return '<li><strong>' + (doneC.indexOf(p.k) >= 0 ? '\u2713 ' : '') + UTIL.esc(p.titulo) + '</strong>' +
          (p.accion ? '<br>' + UTIL.esc(p.accion) : '') +
          (p.hito ? '<br><em>Jalon : ' + UTIL.esc(p.hito) + '</em>' : '') + '</li>';
      }).join('') + '</ul>';
    } else if (spec.type === 'ensayo') {
      var selE = STORE.data.ensayoSel;
      if (!selE) return null;
      var srcE = { texto: (STORE.data.textos || []), bit: (STORE.data.bits || []), chiste: (STORE.data.chistes || []), idea: (STORE.data.ideas || []) }[selE.tipo] || [];
      var itE = srcE.filter(function (x) { return x.id === selE.id; })[0];
      if (!itE) return null;
      var titE = selE.tipo === 'chiste' ? (itE.premisa || itE.punchline || 'Blague') : (itE.titulo || 'Pièce');
      var contE = selE.tipo === 'texto' ? (itE.contenido || '') : selE.tipo === 'bit' ? (itE.texto || '') : selE.tipo === 'chiste' ? [itE.setup, itE.punchline].filter(Boolean).join('\n\n') : [itE.idea, itE.opinion].filter(Boolean).join('\n\n');
      if (!String(contE).trim()) return null;
      html = cabecera('Script de répétition \u2014 ' + titE, 'Pièce de ' + selE.tipo + ' du cahier \u00b7 pour répéter sans écran');
      var estS = selE.tipo === 'texto' ? (itE.estructura || []) : [];
      var psS = String(contE).split(/\n\s*\n/).map(function (s) { return s.trim(); }).filter(Boolean);
      if (psS.length <= 1) psS = String(contE).split('\n').map(function (s) { return s.trim(); }).filter(Boolean);
      html += '<div class="p-texto">' + psS.map(function (pp, i) {
        var rol = estS[i] || '';
        var cuerpo = rol === 'Chute' ? '<strong>' + UTIL.esc(pp) + '</strong>'
          : rol === 'Acting' ? '<em>' + UTIL.esc(pp) + '</em>'
          : rol === 'Note de sc\u00e9nique' ? '<span class="p-nota-esc">' + UTIL.esc(pp) + '</span>'
          : UTIL.esc(pp);
        return '<p class="p-parrafo">' + (rol ? '<span class="p-chip">' + UTIL.esc(rol) + '</span> ' : '') + cuerpo + '</p>';
      }).join('') + '</div>';
    } else if (spec.type === 'diploma') {
      var stD = STORE.stats();
      var totalM = (window.DATA.modulos || []).length;
      var pctMod = totalM ? Math.round((stD.modulosLeidos / totalM) * 100) : 0;
      var completo = pctMod >= 100;
      var nombre = window.prompt('Ton nom (ou nom d’artiste) pour le diplôme :', '');
      if (nombre === null) return null;
      var carD = window.CARRERA ? window.CARRERA.nivelDe(stD.xp || 0) : null;
      html = '<div class="p-diploma">' +
        '<p class="p-dip-kicker">Atelier de Nanard · Laboratoire personnel d’écriture comique</p>' +
        '<h1 class="p-dip-titulo">' + (completo ? 'Diplôme de fin' : 'Certificat de progression') + '</h1>' +
        '<p class="p-dip-nombre">' + UTIL.esc(nombre || 'Comédien en formation') + '</p>' +
        '<p class="p-dip-texto">' + (completo
          ? 'a terminé le programme complet de l’Atelier de Nanard (' + totalM + ' modules étudiés).'
          : 'ha completado el ' + pctMod + ' % du programme (modules étudiés) et continue sur sa lancée.') + '</p>' +
        '<table><tbody>' +
        '<tr><th>Date</th><td>' + new Date().toLocaleDateString('fr-FR', { day: '2-digit', month: 'long', year: 'numeric' }) + '</td></tr>' +
        (carD ? '<tr><th>Niveau de progression</th><td>' + carD.emoji + ' ' + carD.nombre + ' (' + (stD.xp || 0) + ' XP)</td></tr>' : '') +
        '<tr><th>Travail enregistré</th><td>' + stD.numRespuestas + ' réponses d’exercices (' + stD.ejercicios + ' exercices travaillés)</td></tr>' +
        '<tr><th>Séances guidées</th><td>' + stD.sesionesHechas + ' réalisées</td></tr>' +
        '<tr><th>Cahier</th><td>' + stD.ideas + ' idées · ' + stD.chistes + ' blagues · ' + stD.bits + ' bits · ' + stD.textos + ' textes</td></tr>' +
        '</tbody></table>' +
        '<p class="p-dip-foot">Document généré localement : il reflète le travail enregistré dans ce navigateur, pas une accréditation officielle.</p>' +
        '</div>';
    }
    return html ? '<div class="print-doc">' + html + pie() + '</div>' : null;
  }

  E.export = function (spec) {
    var html = build(spec);
    if (!html) { UTIL.toast('Il n’y a rien à exporter.', 'err'); return; }
    if (window.STORE) {
      STORE.data.exportadoPdf = true;
      STORE.scheduleSave();
    }
    root().innerHTML = html;
    root().removeAttribute('aria-hidden');
    setTimeout(function () {
      window.print();
      setTimeout(function () { root().setAttribute('aria-hidden', 'true'); }, 300);
    }, 80);
  };

  E.exportEjercicio = function (exId) {
    E.export({ type: 'ejercicio', id: exId });
  };

  E.mount = function (actionsEl, spec) {
    if (!actionsEl) return;
    actionsEl.innerHTML = '';
    var btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'btn btn-print';
    btn.textContent = '⌘ Exporter / Enregistrer en PDF';
    btn.addEventListener('click', function () { if (spec.beforeExport) { try { spec.beforeExport(); } catch (e) { /* nunca bloquear la impresion */ } } E.export(spec); });
    actionsEl.appendChild(btn);
  };

  window.EXPORTER = E;
})();
