/* ============================================================
   i18n del Taller de Nanard — español (base) y francés.

   - Chrome de la interfaz: elementos estáticos con data-i18n
     (menú, barra superior, pie, splash) + diccionario UI de abajo.
   - Contenido: js/data/fr-guia.js (generado por herramientas/aplicar.mjs
     desde la guía personalizada). Cada clave (m01.titulo, mech.4.ejemplo,
     c05.consigna, s01.teoria.1.h, glos.3.def, ruta.<id>.pasos.2.accion…)
     sustituye el texto en runtime; lo que no tenga traducción se queda
     en español. Los originales se guardan para poder volver a ES sin
     recargar.

   Selección: botón ES/FR de la barra superior, guardado en localStorage.
   ============================================================ */
(function () {
  'use strict';

  var LS_IDIOMA = 'idioma-taller-v1';
  var UI = {
    fr: {
      'ui.menu': 'Menu',
      'ui.buscar': 'Rechercher',
      'ui.guardado': 'Enregistré',
      'ui.inicio': 'Accueil',
      'ui.aprender': 'Apprendre',
      'ui.caminos': 'Parcours',
      'ui.cursos': 'Cours',
      'ui.creatividad': 'Créativité quotidienne',
      'ui.glosario': 'Glossaire',
      'ui.cuaderno': 'Carnet',
      'ui.personajes': 'Mes personnages',
      'ui.ideas': 'Banque d’idées',
      'ui.chistes': 'Mes blagues',
      'ui.bits': 'Mes bits',
      'ui.escritos': 'Révision et partage',
      'ui.buddy': 'Comedy Buddy',
      'ui.herramientas': 'Outils',
      'ui.textos': 'Mes textes',
      'ui.jokeweb': 'Joke Web',
      'ui.ensayo': 'Répétition',
      'ui.seguimiento': 'Suivi',
      'ui.respuestas': 'Mes réponses',
      'ui.evolucion': 'Mon évolution',
      'ui.estadisticas': 'Statistiques',
      'ui.bibliografia': 'Bibliographie',
      'ui.ajustes': 'Réglages et export',
      'ui.ajustes_grupo': 'Réglages',
      'ui.progreso': 'Progression générale',
      'ui.footer': 'Atelier Stand-Up · Application locale d’écriture comique. Tout ton travail est enregistré uniquement dans ton navigateur.',
      'ui.splash': 'Préparation de l’atelier : modules, carnet et outils…',
      'ui.timer_label': 'Minuteur d’écriture',
      'ui.timer_pausar': 'Pause',
      'ui.timer_terminar': 'Terminer',
      'ui.timer_nota': 'Ton texte n’est pas effacé à la fin.',
      'ui.buscar_ph': 'Cherche dans ton contenu et dans tout le cours (modules, exercices, mécanismes, bibliographie)…',
      'ui.atajos_ayuda': 'Raccourcis : Ctrl/Cmd + K ou / pour chercher · Ctrl + Entrée pour valider les formulaires · Échap pour fermer',
      'ui.sf_todo': 'Tout',
      'ui.sf_mio': 'Mon contenu',
      'ui.sf_curso': 'Le cours',
      'ui.skip': 'Aller au contenu',
      'ui.buscar_label': 'Chercher dans ton contenu et dans le cours',
      'ui.noscript': 'Cette application a besoin de JavaScript pour fonctionner. Active-le et recharge la page.',
      'ui.aria_menu': 'Ouvrir le menu de navigation',
      'ui.aria_nav': 'Navigation principale',
      'ui.aria_progreso': 'Progression générale du cours'
    }
  };

  var lang = 'es';
  try { lang = localStorage.getItem(LS_IDIOMA) === 'fr' ? 'fr' : 'es'; } catch (e) {}

  var originales = null; // Map clé -> { obj, prop, valor }

  function t(clave) {
    if (lang === 'fr' && UI.fr[clave]) return UI.fr[clave];
    return null;
  }

  function aplicaUI() {
    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      var clave = el.getAttribute('data-i18n');
      var txt = t(clave);
      if (txt === null) return;
      if (el.tagName === 'INPUT' && el.type === 'search') el.placeholder = txt;
      else el.textContent = txt;
    });
    document.querySelectorAll('[data-i18n-aria]').forEach(function (el) {
      var txt = t(el.getAttribute('data-i18n-aria'));
      if (txt !== null) el.setAttribute('aria-label', txt);
    });
    var sel = document.getElementById('btn-idioma');
    if (sel) sel.textContent = lang === 'es' ? 'FR' : 'ES';
  }

  function paginaActual() {
    var p = location.pathname.split('/').pop();
    return p === '' ? 'index.html' : p;
  }
  function paginaDe(l) { return l === 'fr' ? 'index-fr.html' : 'index.html'; }

  function resolver(clave) {
    var segs = clave.split('.');
    function porId(arr, id) {
      for (var i = 0; i < arr.length; i++) if (arr[i] && arr[i].id === id) return arr[i];
      return null;
    }
    function caminar(obj, segsRestantes) {
      var cur = obj;
      for (var i = 0; i < segsRestantes.length; i++) {
        if (cur == null) return null;
        var s = segsRestantes[i];
        cur = /^\d+$/.test(s) ? cur[parseInt(s, 10)] : cur[s];
      }
      return cur;
    }
    var m;
    if ((m = clave.match(/^m(\d+)\.(.+)$/))) {
      var mod = porId(window.DATA.modulos || [], 'm' + m[1]);
      return mod ? { obj: mod, segs: m[2].split('.') } : null;
    }
    if ((m = clave.match(/^mech\.(\d+)\.(.+)$/))) {
      var mech = (window.MECHANISMS || [])[parseInt(m[1], 10)];
      return mech ? { obj: mech, segs: m[2].split('.') } : null;
    }
    if ((m = clave.match(/^c(\d+)\.(.+)$/))) {
      var cre = porId(window.DATA.creatividad || [], 'c' + m[1]);
      return cre ? { obj: cre, segs: m[2].split('.') } : null;
    }
    if ((m = clave.match(/^s(\d+)\.(.+)$/))) {
      var ses = porId(window.DATA.sesiones || [], 's' + m[1]);
      return ses ? { obj: ses, segs: m[2].split('.') } : null;
    }
    if ((m = clave.match(/^ruta\.([a-z0-9-]+)\.(.+)$/))) {
      var ru = porId(window.RUTAS || [], m[1]);
      return ru ? { obj: ru, segs: m[2].split('.') } : null;
    }
    if ((m = clave.match(/^glos\.(\d+)\.(.+)$/))) {
      var g = (window.GLOSARIO || [])[parseInt(m[1], 10)];
      return g ? { obj: g, segs: m[2].split('.') } : null;
    }
    if ((m = clave.match(/^biblio\.(.+)$/))) {
      return { obj: window.DATA.biblio || {}, segs: m[1].split('.') };
    }
    return null;
  }

  function valorEn(obj, segs) {
    var cur = obj;
    for (var i = 0; i < segs.length - 1; i++) {
      if (cur == null) return { obj: null, prop: null };
      var s = segs[i];
      cur = /^\d+$/.test(s) ? cur[parseInt(s, 10)] : cur[s];
    }
    return { obj: cur, prop: segs[segs.length - 1] };
  }

  function originalesDe(clave) {
    if (!originales) originales = {};
    if (originales[clave]) return originales[clave];
    var r = resolver(clave);
    if (!r) return null;
    var v = valorEn(r.obj, r.segs);
    if (!v.obj || v.prop == null || typeof v.obj[v.prop] !== 'string') return null;
    originales[clave] = { obj: v.obj, prop: v.prop, valor: v.obj[v.prop] };
    return originales[clave];
  }

  function aplicarContenido() {
    var fr = (window.GUIA_FR && window.GUIA_FR.textos) || {};
    Object.keys(fr).forEach(function (clave) {
      var o = originalesDe(clave);
      if (o && lang === 'fr') o.obj[o.prop] = fr[clave];
    });
  }

  function restaurarContenido() {
    if (!originales) return;
    Object.keys(originales).forEach(function (clave) {
      var o = originales[clave];
      o.obj[o.prop] = o.valor;
    });
  }

  function aplicar() {
    aplicaUI();
    if (lang === 'fr') aplicarContenido();
    else restaurarContenido();
    // re-render de la vista actual con el idioma activo
    window.dispatchEvent(new Event('hashchange'));
  }

  window.I18N = {
    lang: function () { return lang; },
    t: t,
    aplicar: aplicar,
    setLang: function (nuevo) {
      lang = nuevo === 'fr' ? 'fr' : 'es';
      try { localStorage.setItem(LS_IDIOMA, lang); } catch (e) {}
      if (!window.I18N_NO_REDIRECT && paginaActual() !== paginaDe(lang)) {
        location.href = paginaDe(lang) + location.hash;
        return;
      }
      aplicar();
    }
  };

  function init() {
    if (!window.I18N_NO_REDIRECT && paginaActual() !== paginaDe(lang)) {
      location.replace(paginaDe(lang) + location.hash);
      return;
    }
    var btn = document.getElementById('btn-idioma');
    if (btn) {
      btn.addEventListener('click', function () {
        window.I18N.setLang(lang === 'es' ? 'fr' : 'es');
      });
    }
    if (lang === 'fr') {
      // aplicar tras el primer render de la app
      setTimeout(function () { aplicar(); }, 0);
    }
    aplicaUI();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
