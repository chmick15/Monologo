/* ============================================================
   RUTAS DE APRENDIZAJE — parcours alternativos con progresión
   Inspirado en los recorridos por módulo / por orden / por color
   del curso "El Libro del Stand Up — Nivel 1" de Martín Pugliese
   y Flor D'Agostino (Referentes del Stand Up), adaptados al mapa
   de módulos y herramientas de este taller.
   ============================================================ */
window.RUTAS = window.RUTAS || [];

window.RUTAS.push(
  {
    id: 'desde-cero',
    emoji: '🧭',
    titulo: 'Parcours depuis zéro',
    duracion: '16 semaines · 3–5 h/semaine',
    sub: 'Le parcours du cours en 16 semaines, de la matière première à l’histoire du stand-up, avec un jalon hebdomadaire.',
    paraQuien: 'Pour qui commence sans presse et veut une base solide : chaque semaine se clôt avec quelque chose d’écrit et de relu.',
    pasos: [
      { k: 's1', tipo: 'Module', ref: 'm01', titulo: 'Semaine 1 · Matière première : ta vie et ton raye', accion: 'Lis les sections et fais les exercices m01-temas et m01-raye.', hito: 'Inventaire de 10–15 sujets avec leur raye identifié.' },
      { k: 's2', tipo: 'Module', ref: 'm02', titulo: 'Semaine 2 · Ton regard et ton attitude', accion: 'Fais m02-mundo et m02-actitudes : prémisses à partir des huit attitudes de base.', hito: 'Cinq prémisses discutables avec attitude visible.' },
      { k: 's3', tipo: 'Module', ref: 'm03', titulo: 'Semaine 3 · Le catalogue de mécanismes', accion: 'Deux mécanismes par jour sur tes sujets. Clôture avec le laboratoire d’associations.', hito: 'Connexions enregistrées dans la bibliothèque de matériel.' },
      { k: 's4', tipo: 'Module', ref: 'm04', titulo: 'Semaine 4 · La machine à blagues', accion: 'm04-maquina, m04-chute et m04-regla3. Analyse deux de tes blagues avec l’Analyseur.', hito: 'Trois blagues complètes avec setup, chute et tags.' },
      { k: 's5', tipo: 'Module', ref: 'm05', titulo: 'Semaine 5 · Bits et transitions', accion: 'm05-cinco, m05-transiciones et m05-callbacks.', hito: 'Un bit de 2 minutes avec des transitions écrites.' },
      { k: 's6', tipo: 'Module', ref: 'm06', titulo: 'Semaine 6 · Personnage scénique', accion: 'm06-autorretrato et m06-nosoy (qui tu n’es pas).', hito: 'Ton personnage scénique décrit de l’intérieur et de l’extérieur.' },
      { k: 's7', tipo: 'Module', ref: 'm08', titulo: 'Semaine 7 · Réécriture', accion: 'm08-tres, m08-recorte et m08-peor. Répétition délibérée (m08-ensayo).', hito: 'Un texte passé par trois versions documentées.' },
      { k: 's8', tipo: 'Module', ref: 'm09', titulo: 'Semaine 8 · Interprétation', accion: 'm09-actitud, m09-silencios et m09-movimiento. Enregistre-toi.', hito: 'Une vidéo de ton bit et une liste de corrections.' },
      { k: 's9', tipo: 'Module', ref: 'm10', titulo: 'Semaine 9 · Ton premier set', accion: 'm10-set5 : monte le set en ordonnant tes bits et textes et chronomètre-le à voix haute.', hito: 'Set de 5 minutes monté et chronométré.' },
      { k: 's10', tipo: 'Module', ref: 'm15', titulo: 'Semaine 10 · Rythme et voix', accion: 'm15-beat et m15-dieta ; m16-grabacion pour comparer les prises.', hito: 'Le même bit, une version plus rapide et plus propre.' },
      { k: 's11', tipo: 'Module', ref: 'm11', titulo: 'Semaine 11 · Improvisation et catastrophes', accion: 'm11-siy, m11-tags et m11-desastres.', hito: 'Protocoles de sauvetage répétés à voix haute.' },
      { k: 's12', tipo: 'Module', ref: 'm14', titulo: 'Semaine 12 · Le circuit', accion: 'm14-plan, m14-set5 et m14-habito. Marque ton mic dans le calendrier.', hito: 'Premier mic programmé et habitude des deux minutes installée.' },
      { k: 's13', tipo: 'Module', ref: 'm19', titulo: 'Semaine 13 · Enregistrement et autoévaluation', accion: 'm19-protocolo et m19-escucha : enregistre ton prochain set et fais les trois écoutes avec méthode.', hito: 'Enregistrement archivé et diagnostiqué avec les trois écoutes.' },
      { k: 's14', tipo: 'Module', ref: 'm20', titulo: 'Semaine 14 · Apprendre des maîtres', accion: 'm20-ficha : visionnage actif d’un spécial classique avec fiche, crayon et questions.', hito: 'Une fiche d’analyse complète d’un spécial.' },
      { k: 's15', tipo: 'Module', ref: 'm21', titulo: 'Semaine 15 · Sujet, thèse et point de vue', accion: 'm21-tesis et m21-costumbre : convertis tes sujets en thèses qui prennent parti et choisis le calendrier de ton matériel.', hito: 'Trois thèses discutables avec ton point de vue explicité.' },
      { k: 's16', tipo: 'Module', ref: 'm22', titulo: 'Semaine 16 · L’histoire du stand-up', accion: 'Lis les cinq époques de m22 et fais m22-sinpalabras et m22-dialogo : essaie les exercices des origines.', hito: 'Deux exercices historiques faits et ta généalogie comique notée.' }
    ]
  },
  {
    id: 'primer-mic',
    emoji: '🎤',
    titulo: 'Parcours : premier mic en 30 jours',
    duracion: '4 semaines · 20 min/jour',
    sub: 'Le minimum vital pour monter sur un open mic avec du matériel à toi (méthode Nihill : l’histoire d’abord, l’habitude de deux minutes).',
    paraQuien: 'Pour qui a déjà une date (ou veut en avoir une) et doit prioriser sans abandonner la rigueur.',
    pasos: [
      { k: 'd1', tipo: 'Module', ref: 'm01', titulo: 'Jours 1–3 · Sujets avec raye', accion: 'm01-temas et m01-raye. Choisis un seul sujet protagoniste.', hito: 'Un sujet avec histoire (module 14 : l’histoire d’abord).' },
      { k: 'd2', tipo: 'Module', ref: 'm02', titulo: 'Jours 4–6 · Attitude et prémisse', accion: 'm02-actitudes : choisis LA attitude qui définit ton regard sur le sujet.', hito: 'Prémisse d’une phrase avec attitude.' },
      { k: 'd3', tipo: 'Module', ref: 'm03', titulo: 'Jours 7–10 · Mécanismes d’urgence', accion: 'Quatre seulement : attente et surprise, exagération, spécificité, règle de trois. Applique chacun au sujet.', hito: 'Quatre blagues candidates.' },
      { k: 'd4', tipo: 'Herramienta', ref: 'analisis', titulo: 'Jour 11 · Contrôle avec l’Analyseur', accion: 'Colle les blagues, étiquette setup/chute et relis le diagnostic.', hito: 'Blagues avec ratio et rythme mesurés, pas des sensations.' },
      { k: 'd5', tipo: 'Module', ref: 'm05', titulo: 'Jours 12–16 · Le bit de deux minutes', accion: 'm05-cinco sur ton sujet. Un callback planifié (m05-callbacks).', hito: 'Bit structuré de 2 minutes.' },
      { k: 'd6', tipo: 'Module', ref: 'm08', titulo: 'Jours 17–20 · Élagage et répétition', accion: 'm08-recorte et m08-ensayo (enregistré).', hito: 'Bit en 1:45 de texte, répété debout.' },
      { k: 'd7', tipo: 'Herramienta', ref: 'bits', titulo: 'Jours 21–23 · Monte le show', accion: 'Dans Mes bits : monte l’ensemble avec une ouverture fiable + ton bit + une clôture préparée, et écris les ponts entre les blagues.', hito: 'Bit de show complet avec clôture marquée.' },
      { k: 'd8', tipo: 'Module', ref: 'm14', titulo: 'Jours 24–30 · Le mic', accion: 'm14-plan (choisis le mic et demande ton tour), m14-diario pour après, m14-habito pour suivre.', hito: 'Mic fait et journal de mic rempli le même jour.' }
    ]
  },
  {
    id: 'hilos',
    emoji: '🎨',
    titulo: 'Parcours par fils thématiques (couleurs)',
    duracion: ' Flexible · un fil à la fois',
    sub: 'Les parcours par couleur de la méthode Pugliese/D\'Agostino appliqués à cet atelier : chaque fil développe UN axe de bout en bout, sans mélanger les concepts.',
    paraQuien: 'Pour qui a déjà parcouru le cours une fois et veut approfondir par axe, ou pour qui sent qu’un seul axe le freine.',
    pasos: [
      { k: 'h1', tipo: 'Fil vert · Attitude', ref: 'm02', titulo: 'Fil vert 1/4 · L’attitude', accion: 'm02-actitudes : les huit attitudes de base sur tes sujets.', hito: 'Ton attitude dominante identifiée.' },
      { k: 'h2', tipo: 'Fil vert · Attitude', ref: 'm06', titulo: 'Fil vert 2/4 · Personnage scénique', accion: 'm06-autorretrato et m06-nosoy.', hito: 'Personnage scénique cohérent avec ton attitude.' },
      { k: 'h3', tipo: 'Fil vert · Attitude', ref: 'm12', titulo: 'Fil vert 3/4 · Attitude et limites', accion: 'm12-distancia : l’attitude face au sujet sombre.', hito: 'Manifeste personnel de limites.' },
      { k: 'h3b', tipo: 'Fil vert · Attitude', ref: 'm21', titulo: 'Fil vert 4/4 · Sujet, thèse et point de vue', accion: 'm21-tesis et m21-costumbre : convertis tes sujets en thèses qui prennent parti et choisis le calendrier de ton matériel.', hito: 'Trois thèses discutables avec ton point de vue explicité.' },
      { k: 'h4', tipo: 'Fil bleu · La blague', ref: 'm03', titulo: 'Fil bleu 1/4 · Mécanismes', accion: 'Catalogue complet (31 mécanismes) testé sur tes sujets.', hito: 'Tes quatre mécanismes naturels identifiés.' },
      { k: 'h5', tipo: 'Fil bleu · La blague', ref: 'm04', titulo: 'Fil bleu 2/4 · La machine à blagues', accion: 'm04-maquina et m04-retournement.', hito: 'Blagues complètes avec les deux directions d’écriture.' },
      { k: 'h6', tipo: 'Fil bleu · La blague', ref: 'm15', titulo: 'Fil bleu 3/4 · Rythme', accion: 'm15-beat, m15-tres et m15-dieta.', hito: 'Blagues avec rythme mesuré (~92 bpm de référence).' },
      { k: 'h7', tipo: 'Fil bleu · La blague', ref: 'm08', titulo: 'Fil bleu 4/4 · Réécriture', accion: 'm08-tres et m08-peor.', hito: 'Trois versions comparées de ta meilleure blague.' },
      { k: 'h8', tipo: 'Fil violet · La scène', ref: 'm09', titulo: 'Fil violet 1/3 · Interprétation', accion: 'm09-actitud, m09-silencios, m09-movimiento.', hito: 'Ton bit interprété, pas récité.' },
      { k: 'h9', tipo: 'Fil violet · La scène', ref: 'm16', titulo: 'Fil violet 2/3 · Voix et corps', accion: 'm16-cuerpo et m16-grabacion.', hito: 'Corrections de voix/corps documentées en vidéo.' },
      { k: 'h10', tipo: 'Fil violet · La scène', ref: 'm11', titulo: 'Fil violet 3/3 · Improvisation', accion: 'm11-siy et m11-publico.', hito: 'Jeu avec le public répété.' },
      { k: 'h11', tipo: 'Fil orange · La progression', ref: 'm14', titulo: 'Fil orange 1/3 · Le circuit', accion: 'm14-red et m14-habito.', hito: 'Carte vivante des mics et habitude quotidienne.' },
      { k: 'h12', tipo: 'Fil orange · La progression', ref: 'm17', titulo: 'Fil orange 2/3 · Professionnalisation', accion: 'm17-pitch, m17-mc et m17-evento.', hito: 'Pitch de ton humour en trois formats.' },
      { k: 'h13', tipo: 'Fil orange · La progression', ref: 'm18', titulo: 'Fil orange 3/3 · Structure du show', accion: 'm18-arco, m18-opener, m18-bloques, m18-cierre.', hito: 'Arc complet de ton premier show de 15 minutes.' },
      { k: 'h14', tipo: 'Fil doré · Racines', ref: 'm22', titulo: 'Fil doré 1/1 · Racines du stand-up', accion: 'Lis les cinq époques de m22 et fais un de ses exercices : choisis l’époque qui te nourrit le plus.', hito: 'Ta généalogie comique écrite et un exercice historique fait.' }
    ]
  },
  {
    id: 'rescate',
    emoji: '🛠️',
    titulo: 'Parcours de sauvetage : matériel bloqué',
    duracion: '1 semaine · pour quand rien ne marche',
    sub: 'Le diagnostic avant le talent : utilise les outils pour trouver POURQUOI un matériel ne fait pas rire, et répare-le avec méthode.',
    paraQuien: 'Pour qui a du matériel testé qui tombe, ou un set qui ne grandit plus.',
    pasos: [
      { k: 'r1', tipo: 'Herramienta', ref: 'analisis', titulo: 'Jour 1 · Radiographie', accion: 'Colle le matériel dans l’Analyseur. Étiquette chaque phrase et lis le diagnostic : densité de chutes, ratio, callback absent.', hito: 'Carte des pastilles du matériel complet.' },
      { k: 'r2', tipo: 'Module', ref: 'm14', titulo: 'Jour 2 · Le journal de mic', accion: 'm14-diario sur le dernier set : des faits, pas des adjectifs. Diagnostic entre les quatre causes (matériel, ordre, temps de rire, salle).', hito: 'UNE cause identifiée.' },
      { k: 'r3', tipo: 'Module', ref: 'm08', titulo: 'Jours 3–4 · Réécriture chirurgicale', accion: 'm08-sketch (améliorer ce qui est établi) et m08-recorte. Si la cause est la préparation, m08-peor pour débloquer.', hito: 'Version nouvelle avec historique conservé.' },
      { k: 'r4', tipo: 'Module', ref: 'm15', titulo: 'Jour 5 · Rythme', accion: 'm15-beat et m15-dieta sur les chutes faibles détectées le jour 1.', hito: 'Chutes avant le dernier mot.' },
      { k: 'r5', tipo: 'Module', ref: 'm16', titulo: 'Jour 6 · Restitution', accion: 'm16-grabacion : la même prise, deux attitudes différentes. Compare les silences (m16-silencios).', hito: 'Un enregistrement avec la restitution corrigée.' },
      { k: 'r6', tipo: 'Herramienta', ref: 'analisis', titulo: 'Jour 7 · Réordonner et revenir', accion: 'Réanalyse le matériel réparé dans l’Analyseur et compare les métriques avec le jour 1. Marque ton prochain mic dans m14-plan.', hito: 'Matériel réparé et date de test.' }
    ]
  }
);

(function () {
  'use strict';

  var V = {};

  /* Un paso esta hecho si lo marcaste a mano O si su modulo ya esta validado
     (todas las lecciones estudiadas): asi el % del camino y del menu crecen
     con el trabajo real de las lecciones. */
  function pasoHecho(rutaId, p) {
    var done = (STORE.data.rutas && STORE.data.rutas[rutaId]) || [];
    if (done.indexOf(p.k) >= 0) return true;
    if (p.tipo !== 'Herramienta' && p.ref && STORE.isModuloDone(p.ref)) return true;
    return false;
  }
  function progreso(rutaId, pasos) {
    var r = (window.RUTAS || []).filter(function (x) { return x.id === rutaId; })[0];
    var lista = pasos || (r && r.pasos) || [];
    var n = lista.filter(function (p) { return pasoHecho(rutaId, p); }).length;
    return { done: n, total: lista.length, pct: lista.length ? Math.round((n / lista.length) * 100) : 0 };
  }

  function linkDe(p) {
    return '#/' + (p.tipo === 'Herramienta' ? p.ref : 'modulo/' + p.ref);
  }

  function esActiva(id) {
    return STORE.rutasActivas().indexOf(id) >= 0;
  }

  function btnSeguir(r) {
    var on = esActiva(r.id);
    return '<button type="button" class="btn btn-sm' + (on ? '' : ' btn-ghost') + ' rt-seguir" data-seguir-ruta="' + r.id + '">' +
      (on ? '✓ Suivi (arrêter de suivre)' : '+ Suivre ce parcours') + '</button>';
  }

  function estadoModuloHTML(p) {
    if (p.tipo === 'Herramienta') return '';
    var m = (window.DATA.modulos || []).filter(function (x) { return x.id === p.ref; })[0];
    if (!m) return '';
    var leidas = m.secciones.filter(function (sx, i2) { return STORE.isLeido(m.id + '-sec' + i2); }).length;
    var ejs = m.ejercicios.filter(function (e) { return (STORE.getEx(e.id).respuestas || []).length; }).length;
    return '<p class="rt-mod-estado"><span class="chip' + (STORE.isModuloDone(m.id) ? ' chip-mod-ok' : '') + '">Leçons ' + leidas + '/' + m.secciones.length + '</span> ' +
      '<span class="chip">Exercices ' + ejs + '/' + m.ejercicios.length + '</span>' +
      (STORE.isModuloDone(m.id) ? ' <span class="chip chip-mod-ok">✓ module validé</span>' : '') + '</p>';
  }

  function siguientePaso(r) {
    return r.pasos.filter(function (x) { return !pasoHecho(r.id, x); })[0] || null;
  }

  function tarjetaActiva(r) {
    var pr = progreso(r.id, r.pasos);
    var np = siguientePaso(r);
    return '<div class="rt-activa">' +
      '<div class="rt-activa-head"><a href="#/ruta/' + r.id + '"><strong>' + r.emoji + ' ' + r.titulo + '</strong></a>' +
      '<span class="chip">' + pr.pct + ' %</span>' + btnSeguir(r) + '</div>' +
      '<div class="rt-bar" role="progressbar" aria-valuenow="' + pr.pct + '" aria-valuemin="0" aria-valuemax="100"><div class="rt-bar-in" style="width:' + pr.pct + '%"></div></div>' +
      (np ? '<p class="muted">Pas suivant : <a href="' + linkDe(np) + '">' + UTIL.esc(np.titulo) + '</a></p>' : '<p class="muted">Parcours complet !</p>') +
      '</div>';
  }

  function rutasDeModulo(mid) {
    return (window.RUTAS || []).filter(function (r) {
      return r.pasos.some(function (p) { return p.tipo !== 'Herramienta' && p.ref === mid; });
    });
  }

  V.render = function (view, actions) {
    var activas = STORE.rutasActivas().map(function (id) {
      return window.RUTAS.find(function (r) { return r.id === id; });
    }).filter(Boolean);
    var idsActivas = activas.map(function (r) { return r.id; });
    function cardDe(r) {
      var pr = progreso(r.id, r.pasos);
      return '<div class="card rt-card">' +
        '<a class="rt-card-link" href="#/ruta/' + r.id + '">' +
        '<div class="rt-card-head"><span class="rt-emoji">' + r.emoji + '</span>' +
        '<div><h3>' + r.titulo + '</h3><p class="muted">' + r.duracion + '</p></div></div>' +
        '<p>' + r.sub + '</p>' +
        '<div class="rt-bar" role="progressbar" aria-valuenow="' + pr.pct + '" aria-valuemin="0" aria-valuemax="100"><div class="rt-bar-in" style="width:' + pr.pct + '%"></div></div>' +
        '<p class="muted">' + pr.done + ' de ' + pr.total + ' pas terminés' + (pr.pct === 100 ? ' · parcours complet !' : '') + '</p>' +
        '</a>' + btnSeguir(r) + '</div>';
    }
    var resto = window.RUTAS.filter(function (r) { return idsActivas.indexOf(r.id) < 0; });
    var terminados = resto.filter(function (r) { return progreso(r.id, r.pasos).pct === 100; });
    var empezados = resto.filter(function (r) { var pr = progreso(r.id, r.pasos); return pr.pct > 0 && pr.pct < 100; });
    var nuevos = resto.filter(function (r) { return progreso(r.id, r.pasos).pct === 0; });
    function grupo(titulo, lista, desc) {
      if (!lista.length) return '';
      return '<section class="section rt-grupo"><h3>' + titulo + '</h3><p class="muted">' + desc + '</p>' +
        '<div class="grid-cards">' + lista.map(cardDe).join('') + '</div></section>';
    }
    var misCaminos = activas.length
      ? '<section class="section rt-activas"><h3>Mes parcours actifs (' + activas.length + ')</h3><div class="section-body">' +
        '<p class="muted">Tu peux en suivre plusieurs à la fois : la progression se met à jour ici et chaque parcours a sa propre section dans le menu latéral.</p>' +
        activas.map(tarjetaActiva).join('') + '</div></section>'
      : '';
    view.innerHTML =
      '<header class="page-head"><p class="page-kicker">Apprendre</p><h2>Parcours d’apprentissage</h2>' +
      '<p class="page-sub">Le même atelier, quatre façons de le parcourir : par module, par objectif, par fil thématique (les "couleurs" de la méthode de Pugliese et D\'Agostino) ou par besoin. Chaque parcours marque des jalons vérifiables : en fermant un pas, tu as déjà quelque chose de fait.</p></header>' +
      misCaminos +
      grupo('Commencés (à moitié)', empezados, 'Tu leur as déjà donné des pas : reprends-les où tu les as laissés.') +
      grupo('Terminés', terminados, 'Parcours complet : tu peux les refaire comme révision ou arrêter de les suivre.') +
      grupo('Pour commencer', nuevos, 'Sans aucun pas fait : choisis-en un et suis sa première semaine.') +
      '<div class="grid-cards" id="rt-resto" hidden></div>' +
      '<section class="section"><h3>La chaîne de pratique</h3><div class="section-body">' +
      '<p>Chaque parcours repose sur la même chose : ne pas rompre la chaîne. Marque tes jours de pratique (même les deux minutes de Nihill) dans <a href="#/evolucion">Mon évolution</a> ; la chaîne se dessine toute seule.</p>' +
      '</div></section>';

    view.querySelectorAll('[data-seguir-ruta]').forEach(function (b) {
      b.addEventListener('click', function () {
        var id = this.getAttribute('data-seguir-ruta');
        var on = STORE.rutasActivas().indexOf(id) < 0;
        STORE.seguirRuta(id, on);
        if (on) {
          var primera = window.RUTAS.filter(function (x) { return x.id === id; })[0];
          var p0 = primera && primera.pasos && primera.pasos[0];
          UTIL.toast('🧾 Nanard : parcours ajouté. Tu as déjà sa section dans le menu avec tous ses pas.' + (p0 ? ' Premier arrêt : ' + p0.titulo + '.' : ''));
        } else {
          UTIL.toast('Parcours retiré de tes parcours actifs.');
        }
        if (window.APP && window.APP.injectNavCaminos) window.APP.injectNavCaminos();
        V.render(view, actions);
      });
    });
  };

  V.renderRuta = function (arg, view, actions) {
    var r = window.RUTAS.find(function (x) { return x.id === arg; });
    if (!r) {
      view.innerHTML = '<header class="page-head"><h2>Parcours introuvable</h2><p class="page-sub"><a href="#/rutas">Retour aux parcours</a></p></header>';
      return;
    }
    if (window.EXPORTER && actions) window.EXPORTER.mount(actions, { type: 'camino', id: r.id, titulo: r.titulo });
    var pr = progreso(r.id, r.pasos);
    var filas = r.pasos.map(function (p) {
      var done = pasoHecho(r.id, p);
      return '<div class="rt-paso' + (done ? ' done' : '') + '" id="paso-' + r.id + '-' + p.k + '">' +
        '<button type="button" class="rt-check' + (done ? ' on' : '') + '" data-rpaso="' + r.id + '|' + p.k + '" aria-pressed="' + (done ? 'true' : 'false') + '" title="' + (done ? 'Pas terminé' : 'Marquer le pas terminé') + '">' + (done ? '\u2705' : '\u25CB') + '</button>' +
        '<div class="rt-paso-body">' +
        '<p class="rt-paso-kicker">' + p.tipo + '</p>' +
        '<h4><a href="' + linkDe(p) + '">' + p.titulo + '</a></h4>' +
        '<p>' + p.accion + '</p>' +
        '<p class="rt-hito"><strong>Jalon :</strong> ' + p.hito + '</p>' +
        estadoModuloHTML(p) +
        (function () {
          var nx = r.pasos[r.pasos.indexOf(p) + 1];
          return nx ? '<p class="rt-next"><button type="button" class="btn btn-sm btn-ghost" data-ir-paso="' + nx.k + '">Continuer avec le pas suivant : ' + UTIL.esc(nx.titulo) + ' \u2192</button></p>' : '';
        })() +
        '</div></div>';
    }).join('');
    view.innerHTML =
      '<header class="page-head"><p class="page-kicker"><a href="#/rutas">← Parcours</a></p>' +
      '<h2>' + r.emoji + ' ' + r.titulo + '</h2>' +
      '<p class="page-sub">' + r.sub + ' <em>' + r.duracion + '</em>. ' + r.paraQuien + '</p></header>' +
'<section class="section"><h3>Résumé du parcours <span class="chip">' + pr.done + ' de ' + pr.total + ' pas · ' + pr.pct + ' %</span></h3><div class="section-body">' +
      '<div class="rt-bar big" role="progressbar" aria-valuenow="' + pr.pct + '" aria-valuemin="0" aria-valuemax="100"><div class="rt-bar-in" style="width:' + pr.pct + '%"></div></div>' +
      '<div class="nb-actions rt-head-actions">' + btnSeguir(r) + (siguientePaso(r) ? '<span class="muted">Où tu en es, pas suivant : ' + UTIL.esc(siguientePaso(r).titulo) + '</span>' : '<span class="muted">Parcours complet, bravo !</span>') + '</div>' +
      '<p class="muted rt-sum-tit">Sommaire du parcours (clic pour sauter au pas) :</p>' +
      '<div class="rt-sumario">' + r.pasos.map(function (p2, i2) {
        var d2 = pasoHecho(r.id, p2);
        return '<a class="rt-sum-chip' + (d2 ? ' done' : '') + '" href="#paso-' + r.id + '-' + p2.k + '" title="' + UTIL.esc(p2.titulo) + '">' + (d2 ? '\u2705' : (i2 + 1)) + '</a>';
      }).join('') + '</div>' +
      (esActiva(r.id) ? '' : '<p class="muted">Ce parcours n’est pas dans tes parcours actifs : tu peux le consulter quand même, ou le suivre pour le voir dans le menu.</p>') +
      '</div></section>' +
      '<div class="rt-lista">' + filas + '</div>' +
      '<section class="section"><h3>Comment utiliser ce parcours</h3><div class="section-body">' +
      '<ul class="compact">' +
      '<li>Un pas se clôt quand son <strong>jalon est vérifiable</strong> (un document, un enregistrement, une date), pas quand "tu le ressens".</li>' +
      '<li>Les pas renvoient vers les modules et les outils : tu peux sauter à l’intérieur du pas sans perdre le fil.</li>' +
      '<li>Marque des jours de pratique dans la chaîne de <a href="#/evolucion">Mon évolution</a> : le parcours dit vers où ; la chaîne, combien.</li>' +
      '</ul></div></section>';

    view.querySelectorAll('[data-ir-paso]').forEach(function (b) {
      b.addEventListener('click', function () {
        var dst = document.getElementById('paso-' + r.id + '-' + b.getAttribute('data-ir-paso'));
        if (dst) dst.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    });

    view.querySelectorAll('[data-rpaso]').forEach(function (box) {
      box.addEventListener('click', function () {
        var parts = this.getAttribute('data-rpaso').split('|');
        var arr = (STORE.data.rutas && STORE.data.rutas[parts[0]]) || [];
        var y = window.scrollY || 0;
        var marcando = arr.indexOf(parts[1]) < 0;
        STORE.rutaPaso(parts[0], parts[1], marcando);
        if (marcando) {
          var paso = r.pasos.filter(function (x) { return x.k === parts[1]; })[0];
          var otros = paso && paso.tipo !== 'Herramienta' && paso.ref ? (window.RUTAS || []).filter(function (o) {
            if (o.id === r.id) return false;
            return o.pasos.some(function (q) { return q.tipo !== 'Herramienta' && q.ref === paso.ref && pasoHecho(o.id, q); });
          }) : [];
          if (otros.length) UTIL.toast('🧾 Nanard : ce pas est déjà validé dans « ' + otros[0].titulo + '». Tu peux le revalider ici : chaque parcours garde sa propre progression pour suivre sa chronologie.');
        }
        V.renderRuta(arg, view, actions);
        if (window.APP && window.APP.injectNavCaminos) window.APP.injectNavCaminos();
        window.scrollTo(0, y);
      });
    });

    view.querySelectorAll('[data-seguir-ruta]').forEach(function (b) {
      b.addEventListener('click', function () {
        var id = this.getAttribute('data-seguir-ruta');
        var on = STORE.rutasActivas().indexOf(id) < 0;
        STORE.seguirRuta(id, on);
        if (on) {
          var primera = window.RUTAS.filter(function (x) { return x.id === id; })[0];
          var p0 = primera && primera.pasos && primera.pasos[0];
          UTIL.toast('🧾 Nanard : parcours ajouté. Tu as déjà sa section dans le menu avec tous ses pas.' + (p0 ? ' Premier arrêt : ' + p0.titulo + '.' : ''));
        } else {
          UTIL.toast('Parcours retiré de tes parcours actifs.');
        }
        if (window.APP && window.APP.injectNavCaminos) window.APP.injectNavCaminos();
        V.renderRuta(arg, view, actions);
      });
    });
  };

  V.rutasDeModulo = rutasDeModulo;

  window.RUTAVIEW = V;
})();
