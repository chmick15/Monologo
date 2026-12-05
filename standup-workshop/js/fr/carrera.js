/* Carrera de comediante: XP, niveles, logros, nivel de formación y misión semanal.
   Todo se calcula localmente a partir de tus datos (STORE). Sin servidores. */
(function () {
  'use strict';

  /* ---------- Niveles de carrera (los del circuito real, ver Módulo 17) ---------- */
  var NIVELES = [
    { min: 0, nombre: 'Open mic', emoji: '🎤' },
    { min: 150, nombre: 'MC', emoji: '🎙️' },
    { min: 400, nombre: 'Showcase', emoji: '🌟' },
    { min: 800, nombre: 'Demi-affiche', emoji: '🎪' },
    { min: 1500, nombre: 'Headliner', emoji: '👑' }
  ];

  function nivelDe(xp) {
    var i = 0;
    for (var k = 0; k < NIVELES.length; k++) { if (xp >= NIVELES[k].min) i = k; }
    var n = NIVELES[i];
    var sig = NIVELES[i + 1] || null;
    var pct = sig ? Math.min(100, Math.round(((xp - n.min) / (sig.min - n.min)) * 100)) : 100;
    return { i: i, nombre: n.nombre, emoji: n.emoji, min: n.min, xp: xp, siguiente: sig, pct: pct };
  }

  /* ---------- Logros ---------- */
  var LOGROS = [
    { id: 'idea-1', emoji: '💡', titulo: 'Première idée', desc: 'Enregistre ta première idée dans la banque', cond: function (st) { return st.ideas >= 1; } },
    { id: 'idea-10', emoji: '🧠', titulo: 'Dix idées', desc: 'Dix idées dans la banque : la matière première ne se perd pas', cond: function (st) { return st.ideas >= 10; } },
    { id: 'chiste-1', emoji: '😂', titulo: 'Première blague', desc: 'Ta première blague avec prémisse, préparation et chute', cond: function (st) { return st.chistes >= 1; } },
    { id: 'chiste-10', emoji: '🤣', titulo: 'Arsenal de dix', desc: 'Dix blagues dans la banque', cond: function (st) { return st.chistes >= 10; } },
    { id: 'bit-1', emoji: '🎬', titulo: 'Premier bit', desc: 'Un bit développé dans ta bibliothèque', cond: function (st) { return st.bits >= 1; } },
    { id: 'texto-1', emoji: '📝', titulo: 'Premier texte', desc: 'Crée ton premier texte avec historique de versions', cond: function (st) { return st.textos >= 1; } },
    { id: 'reescritor', emoji: '🔁', titulo: 'Réécrivain', desc: 'Un texte avec 4 versions enregistrées ou plus', cond: function () { return (STORE.data.textos || []).some(function (t) { return (t.versiones || []).length >= 4; }); } },
    { id: 'ej-10', emoji: '✍️', titulo: 'Dix exercices', desc: 'Dix exercices avec réponse enregistrée', cond: function (st) { return st.ejercicios >= 10; } },
    { id: 'ej-30', emoji: '🏋️', titulo: 'Trente exercices', desc: 'Trente exercices travaillés : le muscle grandit', cond: function (st) { return st.ejercicios >= 30; } },
    { id: 'racha-7', emoji: '🔥', titulo: 'Série de 7', desc: 'Sept jours marqués dans la chaîne de pratique', cond: function (st) { return st.cadenaDias >= 7; } },
    { id: 'racha-30', emoji: '🌋', titulo: 'Série de 30', desc: 'Trente jours dans la chaîne : méthode Seinfeld consolidée', cond: function (st) { return st.cadenaDias >= 30; } },
    { id: 'analisis-1', emoji: '🔍', titulo: 'Œil d’analyste', desc: 'Ta première analyse avec pastilles structurelles', cond: function (st) { return st.analisis >= 1; } },
    { id: 'jokeweb-1', emoji: '🕸️', titulo: 'Maître de la toile', desc: 'Ta première Joke Web', cond: function (st) { return st.jokewebs >= 1; } },
    { id: 'modulo-1', emoji: '📚', titulo: 'Premier module', desc: 'Marque ton premier module comme étudié', cond: function (st) { return st.modulosLeidos >= 1; } },
    { id: 'sesion-1', emoji: '🎯', titulo: 'Première séance', desc: 'Termine ta première séance guidée', cond: function (st) { return st.sesionesHechas >= 1; } },
    { id: 'curso-100', emoji: '🎓', titulo: 'Cours complet', desc: 'Tous les modules du cours étudiés', cond: function (st) { return st.modulosLeidos >= (window.DATA.modulos || []).length && window.DATA.modulos.length > 0; } },
    { id: 'pdf-1', emoji: '🖨️', titulo: 'Premier PDF', desc: 'Exporte ton premier document', cond: function () { return !!STORE.data.exportadoPdf; } },
    { id: 'ruta-1', emoji: '🧭', titulo: 'En route', desc: 'Termine ton premier pas d’un Parcours', cond: function () { var r = STORE.data.rutas || {}; return Object.keys(r).some(function (k) { return (r[k] || []).length >= 1; }); } },
    { id: 'ruta-fin', emoji: '🏁', titulo: 'Parcours terminé', desc: 'Termine un Parcours d’apprentissage entier', cond: function () { var r = STORE.data.rutas || {}; return (window.RUTAS || []).some(function (ruta) { var arr = r[ruta.id] || []; return ruta.pasos.length && ruta.pasos.every(function (p) { return arr.indexOf(p.k) >= 0; }); }); } }
  ];

  function logroDe(id) {
    for (var i = 0; i < LOGROS.length; i++) { if (LOGROS[i].id === id) return LOGROS[i]; }
    return null;
  }

  function evaluar(store) {
    var st = store.stats();
    var ya = store.data.logros || {};
    return LOGROS.filter(function (l) { return !ya[l.id]; }).filter(function (l) {
      try { return l.cond(st); } catch (e) { return false; }
    }).map(function (l) { return l.id; });
  }

  /* ---------- Nivel global de formación ---------- */
  function nivelGlobal(st) {
    var totalMod = (window.DATA.modulos || []).length;
    var totalEj = window.RENDER && window.RENDER.allExercises ? window.RENDER.allExercises().length : 0;
    var pctMod = totalMod ? (st.modulosLeidos / totalMod) * 100 : 0;
    var pctEj = totalEj ? (st.ejercicios / totalEj) * 100 : 0;
    var pct = Math.round(pctMod * 0.6 + pctEj * 0.4);
    var nombre = pct >= 75 ? 'Avancé' : (pct >= 35 ? 'Intermédiaire' : 'Débutant');
    return { pct: Math.min(100, pct), nombre: nombre };
  }

  /* ---------- Misión semanal ---------- */
  function semanaActual() {
    var d = new Date();
    var inicio = new Date(d.getFullYear(), 0, 1);
    var sem = Math.ceil((((d - inicio) / 86400000) + inicio.getDay() + 1) / 7);
    return d.getFullYear() + '-S' + (sem < 10 ? '0' : '') + sem;
  }

  function temasDe(data) {
    var t = [];
    (data.ideas || []).forEach(function (x) { if (x.tema) t.push(x.tema); });
    (data.bits || []).forEach(function (x) { if (x.tema) t.push(x.tema); });
    (data.chistes || []).forEach(function (x) { if (x.premisa) t.push(x.premisa.slice(0, 60)); });
    (data.textos || []).forEach(function (x) { if (x.titulo) t.push(x.titulo); });
    return t;
  }

  var PLANTILLAS = [
    { t: function (tema) { return 'Écris 3 one liners (max. 15 mots) sur « ' + tema + ' ».'; }, pista: 'Mécanisme 21 : densité maximale et la chute au dernier mot.' },
    { t: function (tema) { return 'Génère 5 prémisses sur « ' + tema + ' » en utilisant les 8 attitudes du Module 02.'; }, pista: 'Chaîne sujet → attitude → prémisse.' },
    { t: function (tema) { return 'Remplis une fiche complète de la banque de blagues à partir de « ' + tema + ' ».'; }, pista: 'Prémisse, préparation, chute et tags.' },
    { t: function () { return 'Fais un exercice du laboratoire de créativité de la catégorie « Changements de perspective  ».'; }, pista: 'c49–c50 : stratégies obliques ou point de vue extraterrestre.' },
    { t: function (tema) { return 'Enregistre 2 minutes en racontant « ' + tema + ' » et note où tu as ri (même si c’est toi).'; }, pista: 'L’oreille ne ment pas : marque les silences qui fonctionnent.' },
    { t: function () { return 'Chasse la phrase star de l’un de tes textes et note-la pour les callbacks.'; }, pista: 'Celle qu’un spectateur répéterait en sortant (exercice c48).' },
    { t: function (tema) { return 'Écris le renversement d’une de tes blagues sur « ' + tema + ' » (mécanisme 24).'; }, pista: 'Change l’axe : la même scène, un autre point de vue.' },
    { t: function () { return 'Trois observations sociales qui commencent par « Personne n’admet que…  ».'; }, pista: 'Mécanisme 19 : nommer ce que tous font en silence.' },
    { t: function () { return 'Étends un de tes bits avec un tag nouveau et une version raccourcie.'; }, pista: 'D’abord coupe ce qui ne travaille pas pour la chute (Module 08).' },
    { t: function () { return 'Répète debout ton dernier texte, chronométré à voix haute.'; }, pista: 'Ouverture forte, clôture marquée.' }
  ];

  function generarMision(data) {
    var temas = temasDe(data);
    var s = semanaActual();
    var semilla = 0;
    for (var i = 0; i < s.length; i++) semilla = (semilla * 31 + s.charCodeAt(i)) % 99991;
    function pick(arr, off) { return arr[(semilla + off * 37) % arr.length]; }
    var elegidos = [];
    var k2 = semilla;
    while (elegidos.length < 3 && elegidos.length < PLANTILLAS.length) {
      var cand = PLANTILLAS[k2 % PLANTILLAS.length];
      if (elegidos.indexOf(cand) < 0) elegidos.push(cand);
      k2 += 53;
    }
    return elegidos.map(function (p, j) {
      var tema = temas.length ? pick(temas, j) : 'ton sujet en attente le plus urgent';
      return { t: p.t(tema), pista: p.pista, done: false };
    });
  }

  window.CARRERA = {
    NIVELES: NIVELES,
    nivelDe: nivelDe,
    LOGROS: LOGROS,
    logroDe: logroDe,
    evaluar: evaluar,
    nivelGlobal: nivelGlobal,
    semanaActual: semanaActual,
    generarMision: generarMision
  };

  if (window.STORE) {
    try { window.STORE.checkCarrera(); } catch (e) { /* el store aún no está listo: no pasa nada */ }
  }
})();
