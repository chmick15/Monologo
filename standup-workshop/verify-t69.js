/* Turno 69 (candado real): cifrado en reposo del localStorage + pulido UX de contrasenas.
   Uso: node verify-t69.js  — no forma parte de la aplicación. */
'use strict';
const fs = require('fs');
const vm = require('vm');

let pass = 0, fail = 0;
function T(nombre, cond) {
  if (cond) { pass++; console.log('OK    ' + nombre); }
  else { fail++; console.log('FALLO ' + nombre); }
}

function makeStorage(initial) {
  let m = initial ? Object.assign({}, initial) : {};
  return {
    getItem: (k) => (k in m ? m[k] : null),
    setItem: (k, v) => { m[k] = String(v); },
    removeItem: (k) => { delete m[k]; },
    clear: () => { m = {}; },
    key: (i) => Object.keys(m)[i] || null,
    get length() { return Object.keys(m).length; }
  };
}
const els = {};
function fakeEl(id) {
  if (!els[id]) {
    els[id] = {
      id, className: '', textContent: '', innerHTML: '', style: {}, hidden: false, value: '',
      classList: { add() {}, remove() {}, toggle() {}, contains() { return false; } },
      addEventListener() {}, removeEventListener() {},
      querySelector: () => null, querySelectorAll: () => [],
      setAttribute() {}, removeAttribute() {}, getAttribute: () => null,
      appendChild() {}, remove() {}, focus() {}
    };
  }
  return els[id];
}
const documentShim = {
  getElementById: fakeEl, createElement: (t) => fakeEl('dyn-' + t),
  querySelector: () => null, querySelectorAll: () => [],
  addEventListener() {}, removeEventListener() {}, body: fakeEl('body')
};

function nuevoContexto(storage) {
  const ctx = {
    localStorage: storage, document: documentShim, console,
    setTimeout: () => 0, clearTimeout() {}, navigator: { userAgent: 'node-shim' },
    crypto: globalThis.crypto, btoa: globalThis.btoa, atob: globalThis.atob,
    Promise, Uint8Array, JSON, Object, Error
  };
  ctx.window = ctx;
  vm.createContext(ctx);
  vm.runInContext(fs.readFileSync('js/store.js', 'utf8'), ctx, 'store.js');
  return ctx.window.STORE;
}

const FRASE = 'frase-secreta-2026';
const storage = makeStorage();

(async function () {
  /* T69-01 setContrasena cifra el storage: sobre AES sin JSON en claro */
  const S1 = nuevoContexto(storage);
  S1.load();
  S1.addIdea({ titulo: 'Idea secreta', idea: 'contenido privado', estado: 'Idea', etiquetas: [] });
  await S1.setContrasena(FRASE);
  const raw = storage.getItem('sw:data');
  const env = JSON.parse(raw);
  T('T69-01 storage cifrado: sobre kdf/salt/iv sin JSON en claro', env.kdf === 'pbkdf2-sha256' && !!env.salt && !!env.iv && !!env.datos && raw.indexOf('"ideas"') === -1 && raw.indexOf('Idea secreta') === -1);

  /* T69-02 recarga: taller cerrado, sin datos en memoria */
  const S2 = nuevoContexto(storage);
  const d2 = S2.load();
  T('T69-02 recarga cifrada: encerrado() y data null', S2.encerrado() === true && d2 === null);

  /* T69-03 frase incorrecta no abre */
  const mal = await S2.desbloquear('otra-frase');
  T('T69-03 desbloquear con frase incorrecta: false y sigue cerrado', mal === false && S2.encerrado() === true);

  /* T69-04 frase correcta abre y restaura los datos */
  const bien = await S2.desbloquear(FRASE);
  T('T69-04 desbloquear con frase correcta: true, datos completos', bien === true && !S2.encerrado() && S2.data.ideas.length === 1 && S2.data.ideas[0].titulo === 'Idea secreta');

  /* T69-05 los guardados tras desbloquear siguen cifrados */
  S2.data.perfil.nombre = 'Nano';
  await S2.saveNow();
  const raw2 = storage.getItem('sw:data');
  T('T69-05 saveNow tras desbloquear sigue cifrado', raw2.indexOf('"perfil"') === -1 && raw2.indexOf('Nano') === -1 && JSON.parse(raw2).kdf === 'pbkdf2-sha256');

  /* T69-06 quitar la contrasena vuelve a JSON en claro */
  await S2.setContrasena(null);
  const raw3 = storage.getItem('sw:data');
  const plain = JSON.parse(raw3);
  T('T69-06 setContrasena(null): JSON en claro y sin passHash', !plain.kdf && Array.isArray(plain.ideas) && !plain.perfil.passHash);

  /* T69-07 legacy: datos en claro con passHash v2 -> abrir() cifra */
  const S3 = nuevoContexto(storage);
  S3.load();
  await S3.setContrasena('clave-x');
  const hashV2 = S3.data.perfil.passHash;
  await S3.setContrasena(null);
  S3.data.perfil.passHash = hashV2;
  S3._claveAes = null; S3._saltAlmacen = null;
  await S3.saveNow();
  const rawLegacy = storage.getItem('sw:data');
  const S4 = nuevoContexto(storage);
  S4.load();
  const abrio = await S4.abrir('clave-x');
  const rawTrasAbrir = storage.getItem('sw:data');
  T('T69-07 datos claros con passHash: abrir() verifica y cifra en reposo', abrio === true && rawLegacy.indexOf('"ideas"') !== -1 && rawTrasAbrir.indexOf('"ideas"') === -1 && JSON.parse(rawTrasAbrir).kdf === 'pbkdf2-sha256');

  /* T69-08 recarga del legacy ya cifrado: desbloquear funciona */
  const S5 = nuevoContexto(storage);
  S5.load();
  const reabierto = await S5.desbloquear('clave-x');
  T('T69-08 tras abrir legacy, recarga y desbloquear ok', reabierto === true && S5.data.ideas.length === 1 && !S5.encerrado());

  /* T69-09 abrir con frase incorrecta no toca el storage */
  storage.clear();
  const S6 = nuevoContexto(storage);
  S6.load();
  await S6.setContrasena('buena-frase');
  const antes = storage.getItem('sw:data');
  const S7 = nuevoContexto(storage);
  S7.load();
  const fallo = await S7.abrir('mala-frase');
  T('T69-09 abrir con frase incorrecta: false y storage intacto', fallo === false && storage.getItem('sw:data') === antes && S7.encerrado() === true);

  /* ---- checks estaticos ---- */
  const app = fs.readFileSync('js/app.js', 'utf8');

  /* T69-10 arranque reestructurado: iniciarTaller tras el candado */
  T('T69-10 init pausa en el candado y continua con iniciarTaller', app.indexOf('function iniciarTaller()') !== -1 && app.indexOf('showLock(iniciarTaller)') !== -1 && app.indexOf('iniciarTaller();') !== -1 && app.indexOf('STORE.encerrado() || STORE.data.perfil.passHash') !== -1);

  /* T69-11 onboarding valida las contrasenas antes de guardar el perfil */
  const iEmpezar = app.indexOf('function empezar() {');
  const seg = app.slice(iEmpezar, iEmpezar + 500);
  const iVal = seg.indexOf('pass !== pass2');
  const iGuarda = seg.indexOf('STORE.guardarPerfil');
  T('T69-11 onboarding: validacion antes de guardarPerfil', iEmpezar !== -1 && iVal !== -1 && iGuarda !== -1 && iVal < iGuarda);

  /* T69-12 toasts diferenciados del candado */
  T('T69-12 toasts: candado activado / actualizado / quitado', app.indexOf('Candado activado') !== -1 && app.indexOf('Contraseña actualizada') !== -1 && app.indexOf('Candado quitado') !== -1);

  /* T69-13 texto honesto del olvidado */
  T('T69-13 candado: texto del olvidado honesto en ambos modos', app.indexOf('Borrarlo todo y empezar de cero') !== -1 && app.indexOf('cuenta de usuario del sistema') !== -1 && app.indexOf("localStorage.removeItem('sw:data')") !== -1);

  /* T69-14 Verificando en candado y perfil */
  T('T69-14 feedback Verificando en candado y Ajustes (boton btnPass desde Turno 78)', app.indexOf("'Verificando…'") !== -1 && app.indexOf("btnPass.textContent = 'Verificando…'") !== -1);

  /* T69-15 Ajustes explica el cifrado */
  T('T69-15 Ajustes: texto del candado menciona el cifrado', app.indexOf('cifra tus datos guardados') !== -1 && app.indexOf('no se pueden leer') !== -1);

  /* T69-16 bug de "solo repetir" corregido */
  T('T69-16 solo "Repite" relleno: error en vez de quitar el candado', app.indexOf("if (!pass && pass2) { UTIL.toast('Escribe la nueva contraseña o deja ambos campos vacíos.', 'err'); return; }") !== -1);

  /* T69-17 sintaxis */
  const { execSync } = require('child_process');
  let sintaxis = true;
  ['js/store.js', 'js/app.js'].forEach((f) => {
    try { execSync('node --check ' + f, { stdio: 'pipe' }); } catch (e) { sintaxis = false; }
  });
  T('T69-17 sintaxis correcta en store.js y app.js', sintaxis);

  console.log('VERIFY-T69: ' + pass + '/' + (pass + fail) + ' OK');
  process.exit(fail ? 1 : 0);
})().catch(function (e) {
  console.log('FALLO excepcion: ' + (e && e.message));
  console.log('VERIFY-T69: ' + pass + '/' + (pass + fail + 1) + ' OK');
  process.exit(1);
});
