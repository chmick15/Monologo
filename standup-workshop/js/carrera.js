/* Carrera de comediante: XP, niveles, logros, nivel de formación y misión semanal.
   Todo se calcula localmente a partir de tus datos (STORE). Sin servidores. */
(function () {
  'use strict';

  /* ---------- Niveles de carrera (los del circuito real, ver Módulo 17) ---------- */
  var NIVELES = [
    { min: 0, nombre: 'Open mic', emoji: '🎤' },
    { min: 150, nombre: 'MC', emoji: '🎙️' },
    { min: 400, nombre: 'Showcase', emoji: '🌟' },
    { min: 800, nombre: 'Medio cartel', emoji: '🎪' },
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
    { id: 'idea-1', emoji: '💡', titulo: 'Primera idea', desc: 'Guarda tu primera idea en el banco', cond: function (st) { return st.ideas >= 1; } },
    { id: 'idea-10', emoji: '🧠', titulo: 'Diez ideas', desc: 'Diez ideas en el banco: la materia prima no se pierde', cond: function (st) { return st.ideas >= 10; } },
    { id: 'chiste-1', emoji: '😂', titulo: 'Primer chiste', desc: 'Tu primer chiste con premisa, preparación y remate', cond: function (st) { return st.chistes >= 1; } },
    { id: 'chiste-10', emoji: '🤣', titulo: 'Arsenal de diez', desc: 'Diez chistes en el banco', cond: function (st) { return st.chistes >= 10; } },
    { id: 'bit-1', emoji: '🎬', titulo: 'Primer bit', desc: 'Un bit desarrollado en tu biblioteca', cond: function (st) { return st.bits >= 1; } },
    { id: 'texto-1', emoji: '📝', titulo: 'Primer texto', desc: 'Crea tu primer texto con historial de versiones', cond: function (st) { return st.textos >= 1; } },
    { id: 'reescritor', emoji: '🔁', titulo: 'Reescritor', desc: 'Un texto con 4 o más versiones guardadas', cond: function () { return (STORE.data.textos || []).some(function (t) { return (t.versiones || []).length >= 4; }); } },
    { id: 'ej-10', emoji: '✍️', titulo: 'Diez ejercicios', desc: 'Diez ejercicios con respuesta guardada', cond: function (st) { return st.ejercicios >= 10; } },
    { id: 'ej-30', emoji: '🏋️', titulo: 'Treinta ejercicios', desc: 'Treinta ejercicios trabajados: el músculo crece', cond: function (st) { return st.ejercicios >= 30; } },
    { id: 'racha-7', emoji: '🔥', titulo: 'Racha de 7', desc: 'Siete días marcados en la cadena de práctica', cond: function (st) { return st.cadenaDias >= 7; } },
    { id: 'racha-30', emoji: '🌋', titulo: 'Racha de 30', desc: 'Treinta días en la cadena: método Seinfeld consolidado', cond: function (st) { return st.cadenaDias >= 30; } },
    { id: 'analisis-1', emoji: '🔍', titulo: 'Ojo de analista', desc: 'Tu primer análisis con pastillas estructurales', cond: function (st) { return st.analisis >= 1; } },
    { id: 'setlist-1', emoji: '📋', titulo: 'Primera set list', desc: 'Ordena un show por primera vez', cond: function (st) { return st.setlists >= 1; } },
    { id: 'jokeweb-1', emoji: '🕸️', titulo: 'Telarañero', desc: 'Tu primera Joke Web', cond: function (st) { return st.jokewebs >= 1; } },
    { id: 'modulo-1', emoji: '📚', titulo: 'Primer módulo', desc: 'Marca tu primer módulo como estudiado', cond: function (st) { return st.modulosLeidos >= 1; } },
    { id: 'sesion-1', emoji: '🎯', titulo: 'Primera sesión', desc: 'Completa tu primera sesión guiada', cond: function (st) { return st.sesionesHechas >= 1; } },
    { id: 'curso-100', emoji: '🎓', titulo: 'Curso completo', desc: 'Todos los módulos del curso estudiados', cond: function (st) { return st.modulosLeidos >= (window.DATA.modulos || []).length && window.DATA.modulos.length > 0; } },
    { id: 'pdf-1', emoji: '🖨️', titulo: 'Primer PDF', desc: 'Exporta tu primer documento', cond: function () { return !!STORE.data.exportadoPdf; } },
    { id: 'ruta-1', emoji: '🧭', titulo: 'En marcha', desc: 'Completa tu primer paso de una ruta', cond: function () { var r = STORE.data.rutas || {}; return Object.keys(r).some(function (k) { return (r[k] || []).length >= 1; }); } },
    { id: 'ruta-fin', emoji: '🏁', titulo: 'Ruta completada', desc: 'Termina una ruta de aprendizaje entera', cond: function () { var r = STORE.data.rutas || {}; return (window.RUTAS || []).some(function (ruta) { var arr = r[ruta.id] || []; return ruta.pasos.length && ruta.pasos.every(function (p) { return arr.indexOf(p.k) >= 0; }); }); } }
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
    var nombre = pct >= 75 ? 'Avanzado' : (pct >= 35 ? 'Intermedio' : 'Principiante');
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
    { t: function (tema) { return 'Escribe 3 one liners (máx. 15 palabras) sobre «' + tema + '».'; }, pista: 'Mecanismo 21: densidad máxima y el remate en la última palabra.' },
    { t: function (tema) { return 'Genera 5 premisas sobre «' + tema + '» usando las 8 actitudes del Módulo 02.'; }, pista: 'Cadena tópico → actitud → premisa.' },
    { t: function (tema) { return 'Rellena una ficha completa del banco de chistes a partir de «' + tema + '».'; }, pista: 'Premisa, preparación, remate y tags.' },
    { t: function () { return 'Haz un ejercicio del laboratorio de creatividad de la categoría «Cambios de perspectiva».'; }, pista: 'c49–c50: estrategias oblicuas o punto de vista extraterrestre.' },
    { t: function (tema) { return 'Graba 2 minutos contando «' + tema + '» y anota dónde te reíste (aunque sea tú).'; }, pista: 'El oído no miente: marca los silencios que funcionan.' },
    { t: function () { return 'Caza la frase estrella de uno de tus textos y anótala para callbacks.'; }, pista: 'La que repetiría un espectador a la salida (ejercicio c48).' },
    { t: function (tema) { return 'Escribe el reverso de un chiste tuyo sobre «' + tema + '» (mecanismo 24).'; }, pista: 'Cambia el eje: la misma escena, otro punto de vista.' },
    { t: function () { return 'Tres observaciones sociales que empiecen por «Nadie admite que…».'; }, pista: 'Mecanismo 19: nombrar lo que todos hacen callado.' },
    { t: function () { return 'Amplía un bit tuyo con un tag nuevo y una versión recortada.'; }, pista: 'Primero corta lo que no trabaja para el remate (Módulo 08).' },
    { t: function () { return 'Monta o revisa una set list de 5 minutos con curva de energía.'; }, pista: 'Apertura fuerte, cierre marcado.' }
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
      var tema = temas.length ? pick(temas, j) : 'tu tema pendiente más urgente';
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
