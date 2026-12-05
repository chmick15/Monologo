/* Persistencia local: un único objeto de estado en localStorage ("sw:data").
   Todos los datos del usuario viven aquí. Nunca se sobrescribe silenciosamente
   un texto anterior: los textos guardan versiones en data.textos[n].versiones. */
(function () {
  'use strict';

  function hashLocal(txt) {
    var t = String(txt || '');
    var h = 5381;
    for (var i = 0; i < t.length; i++) h = ((h << 5) + h + t.charCodeAt(i)) >>> 0;
    var h2 = 52711;
    for (var j = t.length - 1; j >= 0; j--) h2 = ((h2 << 5) + h2 + t.charCodeAt(j)) >>> 0;
    return 'v1-' + h.toString(36) + '-' + h2.toString(36) + '-' + t.length;
  }

  /* ---------- Cripto (WebCrypto): .nrd con AES-GCM y contrasena con PBKDF2 ---------- */
  var PBKDF2_ITER = 150000;
  function subtleCrypto() {
    try { return (window.crypto && window.crypto.subtle) ? window.crypto.subtle : null; }
    catch (e) { return null; }
  }
  function u8ToB64(u8) {
    var out = '', CH = 8192;
    for (var i = 0; i < u8.length; i += CH) out += String.fromCharCode.apply(null, u8.subarray(i, i + CH));
    return btoa(out);
  }
  function b64ToU8(b64) {
    var s = atob(String(b64 || '').replace(/\s+/g, '')), u8 = new Uint8Array(s.length);
    for (var i = 0; i < s.length; i++) u8[i] = s.charCodeAt(i);
    return u8;
  }
  function strToU8(s) {
    var utf8 = unescape(encodeURIComponent(String(s))), u8 = new Uint8Array(utf8.length);
    for (var i = 0; i < utf8.length; i++) u8[i] = utf8.charCodeAt(i);
    return u8;
  }
  function u8ToStr(u8) {
    var out = '', CH = 8192;
    for (var i = 0; i < u8.length; i += CH) out += String.fromCharCode.apply(null, u8.subarray(i, i + CH));
    return decodeURIComponent(escape(out));
  }
  function aesKey(frase, salt, iter, usos) {
    var sub = subtleCrypto();
    return sub.importKey('raw', strToU8(frase), 'PBKDF2', false, ['deriveKey']).then(function (base) {
      return sub.deriveKey({ name: 'PBKDF2', salt: salt, iterations: iter, hash: 'SHA-256' }, base, { name: 'AES-GCM', length: 256 }, false, usos);
    });
  }
  function aesEncrypt(json, frase) {
    var salt = new Uint8Array(16), iv = new Uint8Array(12);
    window.crypto.getRandomValues(salt); window.crypto.getRandomValues(iv);
    return aesKey(frase, salt, PBKDF2_ITER, ['encrypt']).then(function (key) {
      return window.crypto.subtle.encrypt({ name: 'AES-GCM', iv: iv }, key, strToU8(json));
    }).then(function (ct) {
      return { kdf: 'pbkdf2-sha256', iter: PBKDF2_ITER, salt: u8ToB64(salt), iv: u8ToB64(iv), datos: u8ToB64(new Uint8Array(ct)) };
    });
  }
  function aesDecrypt(env, frase) {
    return aesKey(frase, b64ToU8(env.salt), env.iter || PBKDF2_ITER, ['decrypt']).then(function (key) {
      return window.crypto.subtle.decrypt({ name: 'AES-GCM', iv: b64ToU8(env.iv) }, key, b64ToU8(env.datos));
    }).then(function (pt) { return u8ToStr(new Uint8Array(pt)); });
  }
  function hashPassV2(pass) {
    var salt = new Uint8Array(16);
    window.crypto.getRandomValues(salt);
    var sub = subtleCrypto();
    return sub.importKey('raw', strToU8(pass), 'PBKDF2', false, ['deriveBits']).then(function (base) {
      return sub.deriveBits({ name: 'PBKDF2', salt: salt, iterations: PBKDF2_ITER, hash: 'SHA-256' }, base, 256);
    }).then(function (bits) {
      return 'v2-pbkdf2-' + PBKDF2_ITER + '-' + u8ToB64(salt) + '-' + u8ToB64(new Uint8Array(bits));
    });
  }
  function envolver(json, frase) {
    if (!frase) return Promise.resolve({ datos: b64u(json) });
    if (!subtleCrypto()) return Promise.resolve({ datos: b64u(xorCad(json, frase)) });
    return aesEncrypt(json, frase);
  }
  function desenvolver(env, frase) {
    if (env.kdf === 'pbkdf2-sha256') {
      if (!subtleCrypto()) return Promise.reject(new Error('Ce navigateur ne prend pas en charge le déchiffrement AES de ce fichier.'));
      return aesDecrypt(env, frase || '');
    }
    try { return Promise.resolve(xorCad(b64d(env.datos), frase || '')); }
    catch (e) { return Promise.reject(new Error('Déchiffrement impossible. Phrase secrète incorrecte ?')); }
  }

  var KEY = 'sw:data';
  var SAVE_DEBOUNCE = 600;

  /* ---------- Cifrado en reposo del cuaderno (cuando hay candado) ---------- */
  function envSobre(ct, salt, iv) {
    return { kdf: 'pbkdf2-sha256', iter: PBKDF2_ITER, salt: u8ToB64(salt), iv: u8ToB64(iv), datos: u8ToB64(new Uint8Array(ct)) };
  }
  function esSobreCerrado(o) {
    return !!o && o.kdf === 'pbkdf2-sha256' && typeof o.datos === 'string' && typeof o.salt === 'string' && typeof o.iv === 'string';
  }

  /* ---------- Utilidades compartidas (window.UTIL) ---------- */
  var UTIL = {
    uid: function (prefix) {
      var s = Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
      return (prefix ? prefix + '-' : '') + s;
    },
    nowISO: function () { return new Date().toISOString(); },
    numModulo: function (m) {
      if (!m || !m.num) return '';
      var n = parseInt(m.num, 10);
      var fase = n >= 14 ? 4 : n >= 9 ? 3 : n >= 5 ? 2 : 1;
      var base = [0, 0, 4, 8, 13][fase];
      return fase + '.' + (n - base);
    },
    fmtDate: function (iso) {
      if (!iso) return '—';
      try {
        var d = new Date(iso);
        if (isNaN(d.getTime())) return String(iso);
        return d.toLocaleDateString('fr-FR', { day: '2-digit', month: 'short', year: 'numeric' }) +
          ' ' + d.toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' });
      } catch (e) { return String(iso); }
    },
    esc: function (s) {
      return String(s == null ? '' : s)
        .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
    },
    words: function (s) {
      var t = String(s || '').trim().replace(/\s+/g, ' ');
      return t ? t.split(' ').length : 0;
    },
    debounce: function (fn, ms) {
      var t;
      return function () {
        var args = arguments, self = this;
        clearTimeout(t);
        t = setTimeout(function () { fn.apply(self, args); }, ms);
      };
    },
    toast: function (msg, type) {
      var el = document.getElementById('toast');
      if (!el) return;
      el.textContent = msg;
      el.className = 'toast show ' + (type === 'err' ? 'err' : 'ok');
      el.hidden = false;
      el.title = 'Clic pour fermer l’avis';
      clearTimeout(UTIL._toastT);
      UTIL._toastT = setTimeout(function () { el.className = 'toast'; el.hidden = true; }, 9000);
      if (!UTIL._toastClose) {
        UTIL._toastClose = true;
        el.addEventListener('click', function () {
          clearTimeout(UTIL._toastT);
          el.className = 'toast';
          el.hidden = true;
        });
      }
    }
  };
  window.UTIL = UTIL;

  /* ---------- Estado por defecto ---------- */
  function defaultData() {
    var data = {
      meta: { version: 1, creado: UTIL.nowISO(), modificado: UTIL.nowISO() },
      ejercicios: {},
      ideas: [],
      chistes: [],
      bits: [],
      textos: [],
      persona: { campos: {}, notas: '', actualizado: null },
      personas: [],
      personaActiva: null,
      perfil: { nombre: '', creado: null },
      tourVisto: false,
      sets: [],
      analisis: [],
      setlists: [],
      jokewebs: [],
      buddy: {},
      buddyRecibido: null,
      buddyContactos: {},
      buddyJournal: [],
      buddyBorrador: null,
      buddyLast: null,
      cadena: [],
      rutas: {},
      rutasActivas: [],
      xp: 0,
      logros: {},
      diario: {},
      mision: { semana: '', pasos: [] },
      ultimo: null,
      exportadoPdf: false,
      progreso: { leidos: {}, sesiones: {}, modulos: {} },
      favoritos: {},
      busquedas: [],
      ajustes: { tema: 'claro', objetivoTipo: 'min', objetivoCant: 10, veloPrivacidad: true }
    };
    migratePersonas(data);
    return data;
  }

  function looksValid(d) {
    return d && typeof d === 'object' &&
      typeof d.ejercicios === 'object' && Array.isArray(d.ideas) &&
      Array.isArray(d.chistes) && Array.isArray(d.bits) && Array.isArray(d.textos) &&
      typeof d.progreso === 'object' && typeof d.favoritos === 'object';
  }

  /* ---------- Archivo de perfil .nrd (JSON envuelto, opcionalmente cifrado) ---------- */
  function xorCad(s, key) {
    if (!key) return s;
    var out = '';
    for (var i = 0; i < s.length; i++) out += String.fromCharCode(s.charCodeAt(i) ^ key.charCodeAt(i % key.length));
    return out;
  }
  function b64u(s) { return btoa(unescape(encodeURIComponent(s))); }
  function b64d(s) { return decodeURIComponent(escape(atob(s.replace(/\s+/g, '')))); }
  function exportEnv(formato, nombre, json, frase) {
    var env = { formato: formato, v: 2, cifrado: !!frase, nombre: nombre, fecha: store.isoDayLocal() };
    return envolver(json, frase).then(function (c) {
      Object.keys(c).forEach(function (k) { env[k] = c[k]; });
      return JSON.stringify(env, null, 2);
    });
  }
  function exportNRD(frase) {
    return exportEnv('nanard-perfil', (store.data.perfil && store.data.perfil.nombre) || '', JSON.stringify(store.data), frase);
  }
  function exportBuddyZone(frase) {
    return exportEnv('nanard-buddy-zona', (store.data.perfil && store.data.perfil.nombre) || '', JSON.stringify({
      buddy: store.data.buddy || {},
      buddyRecibido: store.data.buddyRecibido || null,
      buddyJournal: store.data.buddyJournal || [],
      buddyContactos: store.data.buddyContactos || {},
      buddyBorrador: store.data.buddyBorrador || null,
      buddyLast: store.data.buddyLast || null
    }), frase);
  }
  function importBuddyZone(texto, frase) {
    return peekNRD(texto, frase).then(function (peek) {
      if (!peek.ok) return { ok: false, error: peek.error, fraseErr: !!peek.cifrado };
      if (peek.formato !== 'nanard-buddy-zona') return { ok: false, error: 'Ce fichier n’est pas une zone Buddy.' };
      var z;
      try { z = JSON.parse(peek.json); } catch (e) { return { ok: false, error: 'Zone Buddy illisible.' }; }
      if (!z || typeof z !== 'object') return { ok: false, error: 'Zone Buddy illisible.' };
    store.data.buddy = Object.assign({}, store.data.buddy || {}, z.buddy || {});
    if (z.buddyRecibido) store.data.buddyRecibido = z.buddyRecibido;
    if (Array.isArray(z.buddyJournal) && z.buddyJournal.length) {
      var vistas = {};
      (store.data.buddyJournal || []).forEach(function (j) { if (j) vistas[String(j.fecha) + '|' + String(j.dir)] = true; });
      var nuevas = z.buddyJournal.filter(function (j) { return j && !vistas[String(j.fecha) + '|' + String(j.dir)]; });
      store.data.buddyJournal = nuevas.concat(store.data.buddyJournal || []).slice(0, 100);
    }
    store.data.buddyContactos = Object.assign({}, z.buddyContactos || {}, store.data.buddyContactos || {});
    if (z.buddyBorrador) store.data.buddyBorrador = z.buddyBorrador;
    if (z.buddyLast) store.data.buddyLast = z.buddyLast;
    store.scheduleSave();
    return { ok: true, nBuddy: Object.keys(store.data.buddy).length, nJournal: (store.data.buddyJournal || []).length, nContactos: Object.keys(store.data.buddyContactos || {}).length };
    });
  }

  function importNRD(texto, frase) {
    var env;
    try { env = JSON.parse(texto); } catch (e) { return Promise.resolve({ ok: false, error: 'Ce fichier n’est pas un profil .nrd valide.' }); }
    if (!env || env.formato !== 'nanard-perfil' || typeof env.datos !== 'string') {
      return Promise.resolve({ ok: false, error: 'Ce fichier n’est pas un profil .nrd valide.' });
    }
    return desenvolver(env, frase).then(function (json) {
      var parsed;
      try { parsed = JSON.parse(json); } catch (e) { parsed = null; }
      if (!parsed || !looksValid(parsed)) {
        return { ok: false, error: env.cifrado
          ? 'Contenu illisible : la phrase secrète ne correspond pas (ou le fichier est endommagé).'
          : 'Contenu illisible : le fichier est endommagé.', fraseErr: !!env.cifrado };
      }
      return { ok: true, json: json, nombre: env.nombre || '' };
    }).catch(function () {
      return { ok: false, error: 'Déchiffrement impossible. Phrase secrète incorrecte ?', fraseErr: !!env.cifrado };
    });
  }

  /* Lee el envoltorio de un archivo .nrd sin validar su contenido: permite
     detectar si es un perfil (nanard-perfil) o un paquete de vuelta
     (nanard-devolucion) antes de decidir que hacer con el. */
  function peekNRD(texto, frase) {
    var env;
    try { env = JSON.parse(texto); } catch (e) { return Promise.resolve({ ok: false, error: 'Ce fichier n’est pas un JSON valide.' }); }
    if (!env || typeof env.formato !== 'string' || typeof env.datos !== 'string') {
      return Promise.resolve({ ok: false, error: 'Ce fichier n’est pas un paquet de cet atelier.' });
    }
    return desenvolver(env, frase).then(function (json) {
      return { ok: true, formato: env.formato, cifrado: !!env.cifrado, nombre: env.nombre || '', fecha: env.fecha || '', json: json };
    }).catch(function () {
      return { ok: false, error: 'Déchiffrement impossible. Phrase secrète incorrecte ?', cifrado: !!env.cifrado, fraseErr: !!env.cifrado };
    });
  }

  function deepMergeDefaults(d) {
    var def = defaultData();
    var out = def;
    Object.keys(def).forEach(function (k) {
      if (d[k] === undefined) return;
      if (k === 'persona' && typeof d[k] === 'object' && d[k] && !Array.isArray(d[k])) {
        out.persona = { campos: d[k].campos || {}, notas: d[k].notas || '', actualizado: d[k].actualizado || null };
      } else if (k === 'ajustes' && d[k] && typeof d[k] === 'object') {
        var cant = parseInt(d[k].objetivoCant, 10);
        out.ajustes = {
          tema: d[k].tema === 'oscuro' ? 'oscuro' : 'claro',
          objetivoTipo: d[k].objetivoTipo === 'ejercicios' ? 'ejercicios' : 'min',
          objetivoCant: (cant > 0 && cant <= 500) ? cant : 10,
          nanard: d[k].nanard === 'off' ? 'off' : 'on',
          veloPrivacidad: d[k].veloPrivacidad !== false
        };
      } else if (k === 'meta' && d[k] && typeof d[k] === 'object') {
        out.meta = d[k];
      } else {
        out[k] = d[k];
      }
    });
    if (!out.perfil || typeof out.perfil !== 'object') out.perfil = { nombre: '', creado: null };
    if (typeof out.perfil.nombre !== 'string') out.perfil.nombre = '';
    migratePersonas(out);
    return out;
  }
  function migratePersonas(d) {
    if (!Array.isArray(d.personas)) d.personas = [];
    if (!d.personas.length) {
      d.personas = [{
        id: 'per-1', nombre: 'Principal',
        campos: (d.persona && d.persona.campos) || {},
        notas: (d.persona && d.persona.notas) || '',
        actualizado: (d.persona && d.persona.actualizado) || null
      }];
    }
    if (!d.personas.some(function (p) { return p.id === d.personaActiva; })) d.personaActiva = d.personas[0].id;
    var act = d.personas.filter(function (p) { return p.id === d.personaActiva; })[0];
    d.persona = { campos: act.campos || {}, notas: act.notas || '', actualizado: act.actualizado || null };
  }


  /* ---------- Indicador de guardado ---------- */
  function setIndicator(state) {
    var el = document.getElementById('save-indicator');
    if (!el) return;
    el.className = 'save-indicator ' + state;
    if (state === 'saved') {
      el.textContent = 'Enregistré · ' + new Date().toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' });
    } else if (state === 'saving') {
      el.textContent = 'Enregistrement…';
    } else if (state === 'error') {
      el.textContent = 'Erreur d’enregistrement';
    }
  }

  /* ---------- Normalización de estados (datos compartidas ES/FR) ---------- */
  var TABLA_ESTADOS = { 'Idea': 'Idée', 'En desarrollo': 'En développement', 'Primera versión': 'Première version', 'En reescritura': 'En réécriture', 'Ensayado': 'Répété', 'Probado en público': 'Testé en public', 'Validado': 'Validé', 'Archivado': 'Archivé' };
  function normalizarEstados(data) {
    ['ideas', 'chistes', 'bits', 'textos'].forEach(function (k) {
      (data[k] || []).forEach(function (it) {
        if (it && it.estado && TABLA_ESTADOS[it.estado]) it.estado = TABLA_ESTADOS[it.estado];
      });
    });
    (data.textos || []).forEach(function (t) {
      (t.versiones || []).forEach(function (v) {
        if (v && v.estado && TABLA_ESTADOS[v.estado]) v.estado = TABLA_ESTADOS[v.estado];
      });
    });
  }

  /* ---------- API pública (window.STORE) ---------- */
  var store = {
    data: null,

    load: function () {
      try {
        var raw = localStorage.getItem(KEY);
        if (!raw) {
          store.data = defaultData();
          store.saveNow();
        } else {
          var parsed = JSON.parse(raw);
          if (esSobreCerrado(parsed)) {
            store._envCerrado = parsed;
            store._claveAes = null;
            store.data = null;
            return null;
          }
          if (!looksValid(parsed)) throw new Error('Structure inattendue');
          store.data = deepMergeDefaults(parsed);
          normalizarEstados(store.data);
        }
      } catch (e) {
        store.data = defaultData();
        setIndicator('error');
        setTimeout(function () {
          UTIL.toast('Impossible de lire les données enregistrées ; un nouveau cahier a été créé.', 'err');
        }, 400);
      }
      return store.data;
    },

    saveNow: function () {
      try {
        store.data.meta.modificado = UTIL.nowISO();
        if (store._claveAes) {
          var iv = new Uint8Array(12);
          window.crypto.getRandomValues(iv);
          return window.crypto.subtle.encrypt({ name: 'AES-GCM', iv: iv }, store._claveAes, strToU8(JSON.stringify(store.data))).then(function (ct) {
            localStorage.setItem(KEY, JSON.stringify(envSobre(ct, store._saltAlmacen, iv)));
            setIndicator('saved');
            return true;
          }).catch(function () {
            setIndicator('error');
            UTIL.toast('Enregistrement chiffré impossible (stockage plein ou restreint ?). Exporte une copie .nrd.', 'err');
            return false;
          });
        }
        localStorage.setItem(KEY, JSON.stringify(store.data));
        setIndicator('saved');
        return Promise.resolve(true);
      } catch (e) {
        setIndicator('error');
        UTIL.toast('Enregistrement impossible (stockage plein ou restreint ?). Exporte une copie .nrd.', 'err');
        return false;
      }
    },

    scheduleSave: function () {
      setIndicator('saving');
      store._debouncedSave();
    },

    _debouncedSave: null,

    /* ---------- Ejercicios: respuestas repetibles con historial ---------- */
    getEx: function (id) {
      if (!store.data.ejercicios[id]) {
        store.data.ejercicios[id] = { borrador: {}, respuestas: [], favorito: false, notas: '' };
      }
      return store.data.ejercicios[id];
    },

    setDraft: function (id, campos) {
      var ex = store.getEx(id);
      ex.borrador = campos;
      store.scheduleSave();
    },

    addAnswer: function (id, campos, evalRes, notas) {
      var ex = store.getEx(id);
      var entry = { fecha: UTIL.nowISO(), campos: campos, eval: evalRes || {}, notas: notas || '' };
      ex.respuestas.push(entry);
      ex.borrador = {};
      store._xp(15);
      store.addDiario(0, 1);
      var ref = window.RENDER && window.RENDER.byId ? window.RENDER.byId(id) : null;
      store.data.ultimo = {
        tipo: 'ejercicio',
        ref: (ref && ref.ctx === 'sesion' ? '#/sesion/' + ref.padre.id : (ref && ref.ctx === 'modulo' ? '#/modulo/' + ref.padre.id : '#/creatividad')),
        ancla: ref ? 'ex-' + ref.ex.id : '',
        titulo: ref && ref.ex ? ref.ex.titulo : id,
        fecha: UTIL.nowISO()
      };
      store.scheduleSave();
      return entry;
    },

    deleteAnswer: function (id, idx) {
      var ex = store.getEx(id);
      ex.respuestas.splice(idx, 1);
      store.scheduleSave();
    },

    restoreAnswer: function (id, idx) {
      var ex = store.getEx(id);
      var entry = ex.respuestas[idx];
      if (!entry) return null;
      ex.borrador = {
        campos: JSON.parse(JSON.stringify(entry.campos || {})),
        eval: entry.eval || {},
        notas: entry.notas || ''
      };
      store.scheduleSave();
      return ex.borrador;
    },

    setExNotas: function (id, notas) {
      var ex = store.getEx(id);
      ex.notas = notas;
      store.scheduleSave();
    },

    /* ---------- Favoritos ---------- */
    isFav: function (id) { return !!store.data.favoritos[id]; },
    toggleFav: function (id) {
      if (store.data.favoritos[id]) delete store.data.favoritos[id];
      else store.data.favoritos[id] = true;
      store.scheduleSave();
      return !!store.data.favoritos[id];
    },

    /* ---------- Progreso ---------- */
    isLeido: function (key) { return !!store.data.progreso.leidos[key]; },
    markLeido: function (key, val) {
      if (val === false) delete store.data.progreso.leidos[key];
      else {
        if (!store.data.progreso.leidos[key]) store._xp(5);
        store.data.progreso.leidos[key] = UTIL.nowISO();
      }
      store.scheduleSave();
    },
    isSesionDone: function (sid) { return !!(store.data.progreso.sesiones[sid] && store.data.progreso.sesiones[sid].hecha); },
    toggleSesionDone: function (sid) {
      var s = store.data.progreso.sesiones[sid];
      if (s && s.hecha) { s.hecha = false; s.fecha = null; }
      else { s = { hecha: true, fecha: UTIL.nowISO() }; store._xp(15); }
      store.data.progreso.sesiones[sid] = s;
      store.scheduleSave();
      return s.hecha;
    },
    isModuloDone: function (mid) { return !!store.data.progreso.modulos[mid]; },
    toggleModuloDone: function (mid) {
      if (store.data.progreso.modulos[mid]) delete store.data.progreso.modulos[mid];
      else { store.data.progreso.modulos[mid] = UTIL.nowISO(); store._xp(20); }
      store.scheduleSave();
    },

    /* ---------- Cuaderno: ideas ---------- */
    addIdea: function (obj) {
      var idea = {
        id: UTIL.uid('idea'), titulo: obj.titulo || 'Sans titre', tema: obj.tema || '',
        idea: obj.idea || '', observacion: obj.observacion || '', opinion: obj.opinion || '',
        angulo: obj.angulo || '', estado: obj.estado || 'Idée', etiquetas: obj.etiquetas || [],
        fecha: UTIL.nowISO(), modificado: UTIL.nowISO()
      };
      store.data.ideas.unshift(idea);
      store._xp(5);
      store.scheduleSave();
      return idea;
    },
    updateIdea: function (id, campos) {
      var it = store.data.ideas.find(function (x) { return x.id === id; });
      if (!it) return null;
      Object.keys(campos).forEach(function (k) { it[k] = campos[k]; });
      it.modificado = UTIL.nowISO();
      store.scheduleSave();
      return it;
    },
    deleteIdea: function (id) {
      store.data.ideas = store.data.ideas.filter(function (x) { return x.id !== id; });
      store.scheduleSave();
    },

    /* ---------- Cuaderno: chistes ---------- */
    addChiste: function (obj) {
      var c = {
        id: UTIL.uid('ch'), premisa: obj.premisa || '', setup: obj.setup || '',
        punchline: obj.punchline || '', tags: obj.tags || '', tecnica: obj.tecnica || '',
        etiquetas: obj.etiquetas || [],
        estado: obj.estado || 'Idée', notas: obj.notas || '',
        origenIdea: obj.origenIdea || '', personaId: obj.personaId || '',
        fecha: UTIL.nowISO(), modificado: UTIL.nowISO()
      };
      store.data.chistes.unshift(c);
      store._xp(5);
      store.scheduleSave();
      return c;
    },
    updateChiste: function (id, campos) {
      var it = store.data.chistes.find(function (x) { return x.id === id; });
      if (!it) return null;
      Object.keys(campos).forEach(function (k) { it[k] = campos[k]; });
      it.modificado = UTIL.nowISO();
      store.scheduleSave();
      return it;
    },
    deleteChiste: function (id) {
      store.data.chistes = store.data.chistes.filter(function (x) { return x.id !== id; });
      store.scheduleSave();
    },

    /* ---------- Cuaderno: bits ---------- */
    addBit: function (obj) {
      var b = {
        id: UTIL.uid('bit'), titulo: obj.titulo || 'Bit sans titre', tema: obj.tema || '',
        premisa: obj.premisa || '', texto: obj.texto || '', duracion: obj.duracion || '',
        punchlines: obj.punchlines || '', tags: obj.tags || '', callbacks: obj.callbacks || '', cierre: obj.cierre || '', transiciones: obj.transiciones || '', notas: obj.notas || '',
        etiquetas: obj.etiquetas || [],
        estado: obj.estado || 'Idée',
        origenChiste: obj.origenChiste || '', personaId: obj.personaId || '',
        escalera: obj.escalera || [], puentes: obj.puentes || [], ejerciciosBit: obj.ejerciciosBit || {},
        fecha: UTIL.nowISO(), modificado: UTIL.nowISO()
      };
      store.data.bits.unshift(b);
      store._xp(10);
      store.scheduleSave();
      return b;
    },
    updateBit: function (id, campos) {
      var it = store.data.bits.find(function (x) { return x.id === id; });
      if (!it) return null;
      Object.keys(campos).forEach(function (k) { it[k] = campos[k]; });
      it.modificado = UTIL.nowISO();
      store.scheduleSave();
      return it;
    },
    deleteBit: function (id) {
      store.data.bits = store.data.bits.filter(function (x) { return x.id !== id; });
      store.scheduleSave();
    },

    /* ---------- Cuaderno: textos con versiones ---------- */
    addTexto: function (obj) {
      var t = {
        id: UTIL.uid('tx'), titulo: obj.titulo || 'Texte sans titre', contenido: obj.contenido || '',
        estado: obj.estado || 'Idée', notas: obj.notas || '', versiones: [],
        etiquetas: obj.etiquetas || [],
        ideaId: obj.ideaId || '', bitId: obj.bitId || '', personaId: obj.personaId || '',
        estructura: obj.estructura || [], estructuraAnclada: obj.estructuraAnclada || [], materiales: obj.materiales || [],
        creado: UTIL.nowISO(), modificado: UTIL.nowISO()
      };
      store.data.textos.unshift(t);
      store._xp(10);
      store.setUltimo({ tipo: 'texto', ref: '#/texto/' + t.id, titulo: t.titulo, fecha: UTIL.nowISO() });
      store.scheduleSave();
      return t;
    },
    saveTexto: function (id, campos) {
      var t = store.data.textos.find(function (x) { return x.id === id; });
      if (!t) return null;
      if (campos.contenido !== undefined && campos.contenido !== t.contenido && t.contenido.trim() !== '') {
        t.versiones.push({ fecha: t.modificado, contenido: t.contenido, titulo: t.titulo, estado: t.estado });
        store._xp(10);
      }
      Object.keys(campos).forEach(function (k) { t[k] = campos[k]; });
      t.modificado = UTIL.nowISO();
      store.setUltimo({ tipo: 'texto', ref: '#/texto/' + id, titulo: t.titulo, fecha: UTIL.nowISO() });
      store.scheduleSave();
      return t;
    },
    restoreTextoVersion: function (id, idx) {
      var t = store.data.textos.find(function (x) { return x.id === id; });
      if (!t || !t.versiones[idx]) return null;
      var v = t.versiones[idx];
      var current = { fecha: t.modificado, contenido: t.contenido, titulo: t.titulo, estado: t.estado };
      t.versiones.push(current);
      t.contenido = v.contenido;
      t.titulo = v.titulo;
      t.estado = v.estado;
      t.modificado = UTIL.nowISO();
      store.scheduleSave();
      return t;
    },
    deleteTextoVersion: function (id, idx) {
      var t = store.data.textos.find(function (x) { return x.id === id; });
      if (!t) return false;
      t.versiones.splice(idx, 1);
      store.scheduleSave();
      return true;
    },
    deleteTexto: function (id) {
      store.data.textos = store.data.textos.filter(function (x) { return x.id !== id; });
      store.scheduleSave();
    },

    /* ---------- Rutas activas: seguir una o varias ---------- */
    seguirRuta: function (id, on) {
      if (!Array.isArray(store.data.rutasActivas)) store.data.rutasActivas = [];
      var arr = store.data.rutasActivas;
      var i = arr.indexOf(id);
      if (on && i < 0) { arr.push(id); store._xp(10); }
      if (!on && i >= 0) arr.splice(i, 1);
      store.scheduleSave();
      return arr.slice();
    },
    rutasActivas: function () {
      if (!Array.isArray(store.data.rutasActivas)) store.data.rutasActivas = [];
      return store.data.rutasActivas;
    },

    /* ---------- Reutilización de material entre elementos ---------- */
    usoDe: function (tipo, id) {
      var d = store.data, out = { enChistes: 0, enBits: 0, enSetlists: 0, enTextos: 0 };
      if (tipo === 'idea') {
        out.enChistes = (d.chistes || []).filter(function (c) { return c.origenIdea === id; }).length;
      }
      if (tipo === 'chiste') {
        out.enBits = (d.bits || []).filter(function (b) { return b.origenChiste === id; }).length;
      }
      out.enSetlists = (d.setlists || []).filter(function (s) {
        return (s.items || []).some(function (it) { return it.refId === id; });
      }).length;
      out.enTextos = (d.textos || []).filter(function (t) {
        if (tipo === 'idea') return t.ideaId === id || (t.materiales || []).some(function (m) { return m.tipo === 'idea' && m.id === id; });
        if (tipo === 'bit') return t.bitId === id || (t.materiales || []).some(function (m) { return m.tipo === 'bit' && m.id === id; });
        return (t.materiales || []).some(function (m) { return m.tipo === tipo && m.id === id; });
      }).length;
      return out;
    },
    registrarUsoTexto: function (textoId, tipo, id) {
      var t = store.data.textos.find(function (x) { return x.id === textoId; });
      if (!t || !id) return;
      t.materiales = t.materiales || [];
      var ya = t.materiales.some(function (m) { return m.tipo === tipo && m.id === id; });
      if (!ya) { t.materiales.push({ tipo: tipo, id: id }); t.modificado = UTIL.nowISO(); store.scheduleSave(); }
    },

    /* ---------- Persona escénica ---------- */
    savePersona: function (campos, notas) {
      var act = store.data.personas.filter(function (p) { return p.id === store.data.personaActiva; })[0] || store.data.personas[0];
      act.campos = campos;
      act.notas = notas;
      act.actualizado = UTIL.nowISO();
      store.data.persona = { campos: campos, notas: notas, actualizado: act.actualizado };
      store.scheduleSave();
    },

    getPersonas: function () {
      return store.data.personas.slice();
    },

    personaActivaObj: function () {
      return store.data.personas.filter(function (p) { return p.id === store.data.personaActiva; })[0] || store.data.personas[0];
    },

    addPersona: function (nombre) {
      var p = {
        id: UTIL.uid('per'), nombre: nombre || ('Persona ' + (store.data.personas.length + 1)),
        campos: {}, notas: '', actualizado: null
      };
      store.data.personas.push(p);
      store.data.personaActiva = p.id;
      store.data.persona = { campos: {}, notas: '', actualizado: null };
      store._xp(5);
      store.scheduleSave();
      return p;
    },

    deletePersona: function (id) {
      if (store.data.personas.length <= 1) return false;
      store.data.personas = store.data.personas.filter(function (p) { return p.id !== id; });
      if (store.data.personaActiva === id) store.data.personaActiva = store.data.personas[0].id;
      var act = store.personaActivaObj();
      store.data.persona = { campos: act.campos || {}, notas: act.notas || '', actualizado: act.actualizado || null };
      store.scheduleSave();
      return true;
    },

    setPersonaActiva: function (id) {
      var act = store.data.personas.filter(function (p) { return p.id === id; })[0];
      if (!act) return;
      store.data.personaActiva = id;
      store.data.persona = { campos: act.campos || {}, notas: act.notas || '', actualizado: act.actualizado || null };
      store.scheduleSave();
    },

    /* ---------- Sets (organizador del Módulo 10) ---------- */
    addSet: function (obj) {
      var s = {
        id: UTIL.uid('set'), titulo: obj.titulo || 'Set sans titre', minutos: obj.minutos || 5,
        items: obj.items || [], notas: obj.notas || '', fecha: UTIL.nowISO(), modificado: UTIL.nowISO()
      };
      store.data.sets.unshift(s);
      store._xp(10);
      store.scheduleSave();
      return s;
    },
    updateSet: function (id, campos) {
      var it = store.data.sets.find(function (x) { return x.id === id; });
      if (!it) return null;
      Object.keys(campos).forEach(function (k) { it[k] = campos[k]; });
      it.modificado = UTIL.nowISO();
      store.scheduleSave();
      return it;
    },
    deleteSet: function (id) {
      store.data.sets = store.data.sets.filter(function (x) { return x.id !== id; });
      store.scheduleSave();
    },

    /* ---------- Analizador de textos (pastillas estructurales) ---------- */
    addAnalisis: function (obj) {
      var a = {
        id: UTIL.uid('an'), titulo: obj.titulo || 'Analyse sans titre', texto: obj.texto || '',
        tipos: obj.tipos || {}, creado: UTIL.nowISO(), modificado: UTIL.nowISO()
      };
      store.data.analisis.unshift(a);
      store._xp(10);
      store.scheduleSave();
      return a;
    },
    updateAnalisis: function (id, campos) {
      var it = store.data.analisis.find(function (x) { return x.id === id; });
      if (!it) return null;
      Object.keys(campos).forEach(function (k) { it[k] = campos[k]; });
      it.modificado = UTIL.nowISO();
      store.scheduleSave();
      return it;
    },
    deleteAnalisis: function (id) {
      store.data.analisis = store.data.analisis.filter(function (x) { return x.id !== id; });
      store.scheduleSave();
    },

    /* ---------- Set lists (constructor de orden de show) ---------- */
    addSetlist: function (obj) {
      var s = {
        id: UTIL.uid('sl'), titulo: obj.titulo || 'Set list sans titre', objetivoMin: obj.objetivoMin || 10,
        items: obj.items || [], notas: obj.notas || '', creado: UTIL.nowISO(), modificado: UTIL.nowISO()
      };
      store.data.setlists.unshift(s);
      store._xp(20);
      store.scheduleSave();
      return s;
    },
    updateSetlist: function (id, campos) {
      var it = store.data.setlists.find(function (x) { return x.id === id; });
      if (!it) return null;
      Object.keys(campos).forEach(function (k) { it[k] = campos[k]; });
      it.modificado = UTIL.nowISO();
      store.scheduleSave();
      return it;
    },
    deleteSetlist: function (id) {
      store.data.setlists = store.data.setlists.filter(function (x) { return x.id !== id; });
      store.scheduleSave();
    },

    /* ---------- Joke Web (Sally Holloway) ---------- */
    addJokeweb: function (obj) {
      var w = {
        id: UTIL.uid('jw'), tema: obj.tema || 'Tema sin nombre', ramas: obj.ramas || [],
        colisiones: obj.colisiones || [], creado: UTIL.nowISO(), modificado: UTIL.nowISO()
      };
      store.data.jokewebs.unshift(w);
      store._xp(10);
      store.scheduleSave();
      return w;
    },
    updateJokeweb: function (id, campos) {
      var it = store.data.jokewebs.find(function (x) { return x.id === id; });
      if (!it) return null;
      Object.keys(campos).forEach(function (k) { it[k] = campos[k]; });
      it.modificado = UTIL.nowISO();
      store.scheduleSave();
      return it;
    },
    deleteJokeweb: function (id) {
      store.data.jokewebs = store.data.jokewebs.filter(function (x) { return x.id !== id; });
      store.scheduleSave();
    },

    toggleCadena: function (fecha) {
      var arr = store.data.cadena || (store.data.cadena = []);
      var i = arr.indexOf(fecha);
      if (i >= 0) arr.splice(i, 1); else { arr.push(fecha); store._xp(5); }
      arr.sort();
      store.scheduleSave();
      return i < 0;
    },
    rutaPaso: function (rutaId, pasoKey, done) {
      var r = store.data.rutas || (store.data.rutas = {});
      var arr = r[rutaId] || (r[rutaId] = []);
      var i = arr.indexOf(pasoKey);
      if (done && i < 0) { arr.push(pasoKey); store._xp(15); store.scheduleSave(); }
      if (!done && i >= 0) { arr.splice(i, 1); store.scheduleSave(); }
      return arr;
    },

    /* ---------- Carrera: XP, niveles, logros, diario, misión ---------- */
    _xp: function (n) {
      store.data.xp = (store.data.xp || 0) + n;
      store.scheduleSave();
      store.checkCarrera();
    },
    isoDayLocal: function () {
      var d = new Date();
      var p = function (n) { return (n < 10 ? '0' : '') + n; };
      return d.getFullYear() + '-' + p(d.getMonth() + 1) + '-' + p(d.getDate());
    },
    addDiario: function (min, ej) {
      var k = store.isoDayLocal();
      var dd = store.data.diario || (store.data.diario = {});
      var hoy = dd[k] || { min: 0, ej: 0 };
      hoy.min = (hoy.min || 0) + (min || 0);
      hoy.ej = (hoy.ej || 0) + (ej || 0);
      dd[k] = hoy;
      store.scheduleSave();
      return hoy;
    },
    nivel: function () {
      if (window.CARRERA) return window.CARRERA.nivelDe(store.data.xp || 0);
      return { i: 0, nombre: 'Open mic', emoji: '🎤', min: 0, xp: store.data.xp || 0, siguiente: null, pct: 0 };
    },
    checkCarrera: function () {
      if (!window.CARRERA) return;
      var nuevos = [];
      try { nuevos = window.CARRERA.evaluar(store) || []; } catch (e) { return; }
      var self = this;
      nuevos.forEach(function (id) { store.unlockLogro(id); });
    },
    unlockLogro: function (id) {
      store.data.logros = store.data.logros || {};
      if (store.data.logros[id]) return false;
      store.data.logros[id] = UTIL.nowISO();
      store.data.xp = (store.data.xp || 0) + 20;
      store.scheduleSave();
      var def = window.CARRERA && window.CARRERA.logroDe(id);
      UTIL.toast((def ? def.emoji + ' ' : '🏅 ') + 'Logro desbloqueado: ' + (def ? def.titulo : id) + ' (+20 XP)');
      return true;
    },
    getMision: function () {
      if (!window.CARRERA) return { semana: '', pasos: [] };
      var sem = window.CARRERA.semanaActual();
      var m = store.data.mision || { semana: '', pasos: [] };
      if (m.semana !== sem || !Array.isArray(m.pasos) || !m.pasos.length) {
        m = { semana: sem, pasos: window.CARRERA.generarMision(store.data) };
        store.data.mision = m;
        store.scheduleSave();
      }
      return m;
    },
    toggleMisionPaso: function (i) {
      var m = store.data.mision;
      if (!m || !m.pasos[i]) return null;
      m.pasos[i].done = !m.pasos[i].done;
      if (m.pasos[i].done) store._xp(10);
      store.scheduleSave();
      return m.pasos[i];
    },
    setUltimo: function (o) { store.data.ultimo = o; store.scheduleSave(); },

    /* ---------- Estadísticas ---------- */
    stats: function () {
      var d = store.data;
      var numRespuestas = 0;
      var ids = [];
      var suma = {}, cuenta = {};
      var criterios = { o: 'Originalité', c: 'Clarté', p: 'Potentiel comique', s: 'Surprise', d: 'Développement', pe: 'Personnalité', n: 'Naturalité orale' };
      Object.keys(d.ejercicios).forEach(function (k) {
        var rs = (d.ejercicios[k] || {}).respuestas || [];
        if (rs.length) { ids.push(k); numRespuestas += rs.length; }
        rs.forEach(function (r) {
          Object.keys(criterios).forEach(function (c) {
            var v = parseFloat(r.eval && r.eval[c]);
            if (!isNaN(v) && v >= 1 && v <= 5) {
              suma[c] = (suma[c] || 0) + v;
              cuenta[c] = (cuenta[c] || 0) + 1;
            }
          });
        });
      });
      var medias = {};
      Object.keys(criterios).forEach(function (c) {
        medias[c] = cuenta[c] ? Math.round((suma[c] / cuenta[c]) * 10) / 10 : 0;
      });
      var sesionesHechas = Object.keys(d.progreso.sesiones).filter(function (k) { return d.progreso.sesiones[k].hecha; });
      var leidos = Object.keys(d.progreso.leidos).length;
      var serie = [];
      Object.keys(d.ejercicios).forEach(function (k) {
        (d.ejercicios[k].respuestas || []).forEach(function (r) {
          var vals = Object.keys(criterios).map(function (c) { return parseFloat(r.eval && r.eval[c]); })
            .filter(function (v) { return !isNaN(v) && v >= 1 && v <= 5; });
          if (vals.length) serie.push({ fecha: r.fecha, media: Math.round((vals.reduce(function (a, b) { return a + b; }, 0) / vals.length) * 10) / 10 });
        });
      });
      serie.sort(function (a, b) { return new Date(a.fecha) - new Date(b.fecha); });
      return {
        ejercicios: ids.length,
        numRespuestas: numRespuestas,
        ideas: d.ideas.length,
        chistes: d.chistes.length,
        bits: d.bits.length,
        textos: d.textos.length,
        sets: d.sets.length,
        analisis: d.analisis.length,
        setlists: d.setlists.length,
        jokewebs: d.jokewebs.length,
        cadenaDias: (d.cadena || []).length,
        sesionesHechas: sesionesHechas.length,
        modulosLeidos: Object.keys(d.progreso.modulos).length,
        seccionesLeidas: leidos,
        medias: medias,
        serie: serie,
        favoritos: Object.keys(d.favoritos).length,
        xp: d.xp || 0,
        logros: Object.keys(d.logros || {}).length,
        hoy: (d.diario || {})[store.isoDayLocal()] || { min: 0, ej: 0 }
      };
    },

    /* ---------- Exportar / importar JSON ---------- */
    exportJSON: function () {
      return JSON.stringify(store.data, null, 2);
    },
    exportNRD: function (frase) { return exportNRD(frase); },
    exportEscritos: function (seleccion, frase) {
      var mapa = { texto: 'textos', bit: 'bits', chiste: 'chistes', idea: 'ideas' };
      var sub = { ejercicios: {}, ideas: [], chistes: [], bits: [], textos: [], progreso: {}, favoritos: {} };
      (seleccion || []).forEach(function (s) {
        var clave = mapa[s.tipo];
        var arr = clave ? store.data[clave] : null;
        if (!arr) return;
        var it = arr.find(function (x) { return x.id === s.id; });
        if (it) sub[clave].push(it);
      });
      return exportEnv('nanard-perfil', 'Escritos compartidos', JSON.stringify(sub), frase);
    },
    exportDevolucion: function (paquete, frase) {
      return exportEnv('nanard-devolucion', 'Paquet de retour', JSON.stringify(paquete || {}), frase);
    },
    peekNRD: function (texto, frase) { return peekNRD(texto, frase); },
    setBuddyRecibido: function (rec) { store.data.buddyRecibido = rec || null; store.scheduleSave(); },
    getBuddyRecibido: function () { return store.data.buddyRecibido || null; },
    clearBuddyRecibido: function () { store.data.buddyRecibido = null; store.scheduleSave(); },
    buddyJournalAdd: function (entrada) {
      if (!store.data.buddyJournal) store.data.buddyJournal = [];
      store.data.buddyJournal.unshift(entrada);
      if (store.data.buddyJournal.length > 100) store.data.buddyJournal.length = 100;
      store.scheduleSave();
    },
    buddyJournalList: function () { return (store.data.buddyJournal || []).slice(); },
    buddyContactSave: function (nombre, info) {
      var n = String(nombre || '').trim();
      if (!n) return null;
      if (!store.data.buddyContactos) store.data.buddyContactos = {};
      store.data.buddyContactos[n] = Object.assign({}, store.data.buddyContactos[n] || {}, info || {}, { nombre: n, actualizado: UTIL.nowISO() });
      store.scheduleSave();
      return store.data.buddyContactos[n];
    },
    buddyContactList: function () { var c = store.data.buddyContactos || {}; return Object.keys(c).map(function (k) { return c[k]; }); },
    exportBuddyZone: function (frase) { return exportBuddyZone(frase); },
    importBuddyZone: function (texto, frase) { return importBuddyZone(texto, frase); },
    setBuddyBorrador: function (b) { store.data.buddyBorrador = b || null; store.scheduleSave(); },
    getBuddyBorrador: function () { return store.data.buddyBorrador || null; },
    setBuddyLast: function (l) { store.data.buddyLast = l || null; store.scheduleSave(); },
    getBuddyLast: function () { return store.data.buddyLast || null; },
    importNRD: function (texto, frase) { return importNRD(texto, frase); },
    guardarPerfil: function (nombre) {
      var prev = store.data.perfil || {};
      store.data.perfil = { nombre: String(nombre || '').trim().slice(0, 60), creado: prev.creado ? prev.creado : UTIL.nowISO() };
      if (prev.passHash) store.data.perfil.passHash = prev.passHash;
      store.scheduleSave();
    },
    setContrasena: function (pass) {
      if (!pass) {
        delete store.data.perfil.passHash;
        store._claveAes = null;
        store._saltAlmacen = null;
        return store.saveNow().then(function () { return true; });
      }
      if (!subtleCrypto()) {
        store.data.perfil.passHash = hashLocal(pass);
        store.scheduleSave();
        return Promise.resolve(true);
      }
      return hashPassV2(pass).then(function (h) {
        store.data.perfil.passHash = h;
        return store.activarCifrado(pass);
      }).then(function () { return true; });
    },

    encerrado: function () { return store.data === null && !!store._envCerrado; },

    desbloquear: function (pass) {
      var env = store._envCerrado;
      var sub = subtleCrypto();
      if (!env || !sub) return Promise.resolve(false);
      var claveObtenida = null;
      return aesKey(pass || '', b64ToU8(env.salt), env.iter || PBKDF2_ITER, ['encrypt', 'decrypt']).then(function (key) {
        claveObtenida = key;
        return sub.decrypt({ name: 'AES-GCM', iv: b64ToU8(env.iv) }, key, b64ToU8(env.datos));
      }).then(function (pt) {
        var parsed = JSON.parse(u8ToStr(new Uint8Array(pt)));
        if (!looksValid(parsed)) throw new Error('estructura');
        store.data = deepMergeDefaults(parsed);
        normalizarEstados(store.data);
        store._claveAes = claveObtenida;
        store._saltAlmacen = b64ToU8(env.salt);
        store._envCerrado = null;
        return true;
      }).catch(function () { return false; });
    },

    activarCifrado: function (pass) {
      var sub = subtleCrypto();
      if (!sub || !pass || !store.data) return Promise.resolve(false);
      var salt = new Uint8Array(16);
      window.crypto.getRandomValues(salt);
      return aesKey(pass, salt, PBKDF2_ITER, ['encrypt', 'decrypt']).then(function (key) {
        store._claveAes = key;
        store._saltAlmacen = salt;
        return store.saveNow();
      }).then(function () { return true; });
    },

    abrir: function (pass) {
      if (store._envCerrado) return store.desbloquear(pass);
      return store.contrasenaOk(pass).then(function (ok) {
        if (!ok) return false;
        return store.activarCifrado(pass).then(function () { return true; });
      });
    },
    setCompartido: function (tipo, id, on) {
      var arr = { texto: store.data.textos, bit: store.data.bits, chiste: store.data.chistes, idea: store.data.ideas }[tipo];
      if (!arr) return null;
      var it = arr.find(function (x) { return x.id === id; });
      if (!it) return null;
      it.compartido = !!on;
      it.modificado = UTIL.nowISO();
      store.scheduleSave();
      return it;
    },
    buddySave: function (key, entry) {
      if (!store.data.buddy) store.data.buddy = {};
      store.data.buddy[key] = entry;
      store.scheduleSave();
    },
    buddyGet: function (key) { return (store.data.buddy || {})[key] || null; },
    buddyDelete: function (key) { if (store.data.buddy) { delete store.data.buddy[key]; store.scheduleSave(); } },
    contrasenaOk: function (pass) {
      var cur = store.data.perfil.passHash;
      if (!cur) return Promise.resolve(false);
      if (cur.indexOf('v2-pbkdf2-') === 0) {
        var parts = cur.split('-'), iter = parseInt(parts[2], 10) || PBKDF2_ITER;
        var sub = subtleCrypto();
        if (!sub) return Promise.resolve(false);
        return sub.importKey('raw', strToU8(String(pass || '')), 'PBKDF2', false, ['deriveBits']).then(function (base) {
          return sub.deriveBits({ name: 'PBKDF2', salt: b64ToU8(parts[3]), iterations: iter, hash: 'SHA-256' }, base, 256);
        }).then(function (bits) {
          return u8ToB64(new Uint8Array(bits)) === parts[4];
        }).catch(function () { return false; });
      }
      if (cur === hashLocal(pass) && subtleCrypto()) {
        return hashPassV2(pass).then(function (h) {
          store.data.perfil.passHash = h;
          store.scheduleSave();
          return true;
        });
      }
      return Promise.resolve(cur === hashLocal(pass));
    },
    validateJSON: function (text) {
      var d;
      try { d = JSON.parse(text); } catch (e) { return { ok: false, error: 'Ce fichier n’est pas un JSON valide.' }; }
      if (!looksValid(d)) return { ok: false, error: 'Ce fichier n’a pas la structure d’une copie de cet atelier.' };
      if (!d.meta || !d.meta.version) return { ok: false, error: 'Copie sans métadonnées de version ; importation impossible.' };
      return { ok: true, data: d, resumen: {
        ideas: (d.ideas || []).length, chistes: (d.chistes || []).length,
        bits: (d.bits || []).length, textos: (d.textos || []).length,
        ejercicios: Object.keys(d.ejercicios || {}).length
      } };
    },
    importJSON: function (text, mode) {
      var v = store.validateJSON(text);
      if (!v.ok) return v;
      if (mode === 'replace') {
        store.data = deepMergeDefaults(v.data);
      } else {
        var cur = store.data;
        var inc = v.data;
        ['ideas', 'chistes', 'bits', 'textos', 'sets', 'setlists', 'analisis', 'jokewebs', 'personas'].forEach(function (k) {
          var existentes = {};
          cur[k].forEach(function (x) { existentes[JSON.stringify(x)] = true; });
          (inc[k] || []).forEach(function (x) {
            if (!existentes[JSON.stringify(x)]) cur[k].push(x);
          });
        });
        Object.keys(inc.ejercicios || {}).forEach(function (k) {
          if (!cur.ejercicios[k]) { cur.ejercicios[k] = inc.ejercicios[k]; return; }
          var dest = cur.ejercicios[k];
          var firmas = {};
          (dest.respuestas || []).forEach(function (r) { firmas[JSON.stringify(r)] = true; });
          ((inc.ejercicios[k] || {}).respuestas || []).forEach(function (r) {
            if (!firmas[JSON.stringify(r)]) dest.respuestas.push(r);
          });
          if (!dest.notas && inc.ejercicios[k].notas) dest.notas = inc.ejercicios[k].notas;
          if (inc.ejercicios[k].favorito) dest.favorito = true;
        });
        ['leidos', 'sesiones', 'modulos'].forEach(function (k) {
          Object.keys((inc.progreso || {})[k] || {}).forEach(function (x) {
            cur.progreso[k][x] = inc.progreso[k][x];
          });
        });
        Object.keys(inc.favoritos || {}).forEach(function (x) { cur.favoritos[x] = true; });
        if (!cur.persona.actualizado && inc.persona && inc.persona.actualizado) cur.persona = inc.persona;
        if (inc.personaActiva && cur.personas.some(function (p) { return p.id === inc.personaActiva; })) store.setPersonaActiva(inc.personaActiva);
      }
      store.saveNow();
      return v;
    },
    resetData: function () {
      store.data = defaultData();
      store.saveNow();
    }
  };

  store._debouncedSave = UTIL.debounce(function () { store.saveNow(); }, SAVE_DEBOUNCE);

  window.STORE = store;
  window.EVAL_CRITERIOS = { o: 'Originalité', c: 'Clarté', p: 'Potentiel comique', s: 'Surprise', d: 'Développement', pe: 'Personnalité', n: 'Naturalité orale' };
})();
