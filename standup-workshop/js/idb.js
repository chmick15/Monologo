/* IDBTAKES — tomas de ensayo (audio) en IndexedDB, separadas de sw:data.
   Las tomas no viajan en los export .nrd: viven solo en este navegador. */
(function () {
  'use strict';
  var DB = 'sw-takes', TIENDA = 'takes', promesaDb = null;

  function abrir() {
    if (promesaDb) return promesaDb;
    promesaDb = new Promise(function (res, rej) {
      var rq = indexedDB.open(DB, 1);
      rq.onupgradeneeded = function () {
        rq.result.createObjectStore(TIENDA, { keyPath: 'id' });
      };
      rq.onsuccess = function () { res(rq.result); };
      rq.onerror = function () { rej(rq.error); };
    });
    return promesaDb;
  }

  function tienda(modo) {
    return abrir().then(function (db) {
      return db.transaction(TIENDA, modo).objectStore(TIENDA);
    });
  }

  function pedir(rq) {
    return new Promise(function (res, rej) {
      rq.onsuccess = function () { res(rq.result); };
      rq.onerror = function () { rej(rq.error); };
    });
  }

  window.IDBTAKES = {
    disponible: function () { return typeof indexedDB !== 'undefined' && !!indexedDB.open; },
    todas: function (textoId) {
      return tienda('readonly').then(function (st) {
        return pedir(st.getAll()).then(function (lista) {
          return (lista || []).filter(function (x) { return !textoId || x.textoId === textoId; })
            .sort(function (a, b) { return String(b.fecha).localeCompare(String(a.fecha)); });
        });
      });
    },
    guardar: function (toma) {
      return tienda('readwrite').then(function (st) { return pedir(st.put(toma)).then(function () { return toma; }); });
    },
    borrar: function (id) {
      return tienda('readwrite').then(function (st) { return pedir(st['delete'](id)); });
    }
  };
})();
