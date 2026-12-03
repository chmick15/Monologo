/* Turno 68 (seguridad): cifrado AES-GCM del .nrd, contrase\u00f1a PBKDF2, anti-copia por ruta y velo.
   Uso: node verify-t68.js \u2014 no forma parte de la aplicaci\u00f3n. */
'use strict';
const fs = require('fs');
const vm = require('vm');

let pass = 0, fail = 0;
function T(nombre, cond) {
  if (cond) { pass++; console.log('OK    ' + nombre); }
  else { fail++; console.log('FALLO ' + nombre); }
}

function makeStorage() {
  let m = {};
  return {
    getItem: (k) => (k in m ? m[k] : null),
    setItem: (k, v) => { m[k] = String(v); },
    removeItem: (k) => { delete m[k]; },
    clear: () => { m = {}; },
    key: (i) => Object.keys(m)[i] || null,
    get length() { return Object.keys(m).length; }
  };
}
const storage = makeStorage();
const els = {};
function fakeEl(id) {
  if (!els[id]) {
    const listeners = {};
    els[id] = {
      id, className: '', textContent: '', innerHTML: '', style: {}, hidden: false, value: '',
      classList: { add() {}, remove() {}, toggle() {}, contains() { return false; } },
      addEventListener(ev, fn) { (listeners[ev] = listeners[ev] || []).push(fn); },
      removeEventListener() {},
      querySelector: () => null,
      querySelectorAll: () => [],
      setAttribute() {}, removeAttribute() {}, getAttribute: () => null,
      appendChild() {}, remove() {}, focus() {}
    };
    els[id]._listeners = listeners;
  }
  return els[id];
}
const documentShim = {
  getElementById: fakeEl,
  createElement: (t) => fakeEl('dyn-' + t),
  querySelector: () => null,
  querySelectorAll: () => [],
  addEventListener() {},
  removeEventListener() {},
  body: fakeEl('body')
};

function nuevoContexto() {
  const ctx = {
    window: {}, localStorage: storage, document: documentShim, console,
    setTimeout: () => 0, clearTimeout() {}, navigator: { userAgent: 'node-shim' },
    crypto: globalThis.crypto, btoa: globalThis.btoa, atob: globalThis.atob,
    Promise, Uint8Array, JSON, Object, Error
  };
  ctx.window = ctx;
  vm.createContext(ctx);
  vm.runInContext(fs.readFileSync('js/store.js', 'utf8'), ctx, 'store.js');
  return ctx;
}

const S = nuevoContexto().window.STORE;
S.load();

function legacyEnv(json, frase) {
  const xor = (s, key) => {
    let out = '';
    for (let i = 0; i < s.length; i++) out += String.fromCharCode(s.charCodeAt(i) ^ key.charCodeAt(i % key.length));
    return out;
  };
  return {
    formato: 'nanard-perfil', v: 1, cifrado: !!frase, nombre: 'Legacy', fecha: '2026-01-01',
    datos: Buffer.from(unescape(encodeURIComponent(xor(json, frase || ''))), 'binary').toString('base64')
  };
}

(async function () {
  /* T68-01 export sin frase: envoltorio claro */
  const sinFrase = JSON.parse(await S.exportNRD(''));
  T('T68-01 export .nrd sin frase: cifrado false y datos legibles', sinFrase.cifrado === false && !sinFrase.kdf && !!sinFrase.datos);

  /* T68-02 export con frase: AES-GCM con PBKDF2 */
  const FRASE = 'mi-frase-secreta-2026';
  const conFrase = JSON.parse(await S.exportNRD(FRASE));
  T('T68-02 export con frase: kdf pbkdf2-sha256 con salt e iv', conFrase.cifrado === true && conFrase.kdf === 'pbkdf2-sha256' && conFrase.iter >= 100000 && !!conFrase.salt && !!conFrase.iv);

  /* T68-03 el cifrado no es XOR legacy */
  const xorIntento = (() => {
    try {
      const dec = decodeURIComponent(escape(Buffer.from(conFrase.datos, 'base64').toString('binary')));
      const out = [];
      for (let i = 0; i < dec.length; i++) out.push(String.fromCharCode(dec.charCodeAt(i) ^ FRASE.charCodeAt(i % FRASE.length)));
      return out.join('');
    } catch (e) { return ''; }
  })();
  T('T68-03 el cifrado AES no se descifra con el metodo legacy', xorIntento.indexOf('nanard') !== 0 && xorIntento.indexOf('"ideas"') === -1);

  /* T68-04 round-trip cifrado */
  const rt = await S.importNRD(JSON.stringify(conFrase), FRASE);
  T('T68-04 round-trip importNRD con frase correcta', rt.ok && rt.json.indexOf('"meta"') !== -1);

  /* T68-05 frase incorrecta rechazada */
  const mal = await S.importNRD(JSON.stringify(conFrase), 'otra-frase');
  T('T68-05 importNRD con frase incorrecta: ok false y fraseErr', !mal.ok && mal.fraseErr === true);

  /* T68-06 compatibilidad con .nrd legacy (XOR) */
  const leg = legacyEnv(S.exportJSON(), FRASE);
  const rtLeg = await S.importNRD(JSON.stringify(leg), FRASE);
  T('T68-06 .nrd legacy (XOR) sigue importando', rtLeg.ok && rtLeg.json.indexOf('"meta"') !== -1);

  /* T68-07 peekNRD async */
  const peek = await S.peekNRD(JSON.stringify(conFrase), FRASE);
  T('T68-07 peekNRD devuelve formato con AES', peek.ok && peek.formato === 'nanard-perfil' && peek.cifrado === true);

  /* T68-08 exportDevolucion round-trip via peekNRD */
  const dev = JSON.parse(await S.exportDevolucion({ generado: 'x', elementos: [{ tipo: 'chiste', refId: 'c1' }] }, FRASE));
  const peekDev = await S.peekNRD(JSON.stringify(dev), FRASE);
  T('T68-08 exportDevolucion cifrado round-trip', peekDev.ok && peekDev.formato === 'nanard-devolucion');

  /* T68-09 contrasena v2 PBKDF2 */
  await S.setContrasena('candado-123');
  S.saveNow();
  const h = storage.getItem('sw:data');
  const passHash = (JSON.parse(h).perfil || {}).passHash || '';
  T('T68-09 setContrasena guarda hash v2-pbkdf2 con salt', passHash.indexOf('v2-pbkdf2-') === 0 && passHash.split('-').length === 5 && S.data.perfil.passHash === passHash);

  /* T68-10 verificar contrasena correcta e incorrecta */
  const ok1 = await S.contrasenaOk('candado-123');
  const ok2 = await S.contrasenaOk('incorrecta');
  T('T68-10 contrasenaOk v2: acepta la buena y rechaza la mala', ok1 === true && ok2 === false);

  /* T68-11 migracion del hash legacy v1 al verificar */
  storage.setItem('sw:data', JSON.stringify({ ideas: [], chistes: [], bits: [], textos: [], ejercicios: {}, progreso: {}, favoritos: {}, perfil: { nombre: 'Legacy', passHash: null } }));
  const S2 = nuevoContexto().window.STORE;
  S2.load();
  S2.data.perfil.passHash = (() => {
    let t = 'clave-vieja', hh = 5381;
    for (let i = 0; i < t.length; i++) hh = ((hh << 5) + hh + t.charCodeAt(i)) >>> 0;
    let h2 = 52711;
    for (let j = t.length - 1; j >= 0; j--) h2 = ((h2 << 5) + h2 + t.charCodeAt(j)) >>> 0;
    return 'v1-' + hh.toString(36) + '-' + h2.toString(36) + '-' + t.length;
  })();
  const mig = await S2.contrasenaOk('clave-vieja');
  const nuevoHash = S2.data.perfil.passHash;
  T('T68-11 hash v1 aceptado y migrado a v2', mig === true && nuevoHash.indexOf('v2-pbkdf2-') === 0);

  /* T68-12 ajustes por defecto del velo */
  storage.clear();
  const S3 = nuevoContexto().window.STORE;
  S3.load();
  T('T68-12 ajustes.veloPrivacidad por defecto true', S3.data.ajustes.veloPrivacidad === true);

  /* ---- checks estaticos ---- */
  const app = fs.readFileSync('js/app.js', 'utf8');
  const buddy = fs.readFileSync('js/buddy.js', 'utf8');
  const escritos = fs.readFileSync('js/escritos.js', 'utf8');
  const css = fs.readFileSync('styles.css', 'utf8');

  /* T68-13 rutas protegidas + listeners anti-copia */
  T('T68-13 app.js: rutas protegidas y bloqueo de copy/cut/contextmenu/atajos',
    app.indexOf('RUTAS_PROTEGIDAS = [') !== -1 &&
    app.indexOf("classList.toggle('curso-protegido'") !== -1 &&
    app.indexOf("addEventListener('copy'") !== -1 &&
    app.indexOf("addEventListener('cut'") !== -1 &&
    app.indexOf("addEventListener('contextmenu'") !== -1 &&
    app.indexOf("e.key === 'x' || e.key === 'X'") !== -1);

  /* T68-14 pegar nunca bloqueado (ningun handler de paste) */
  T('T68-14 pegar no se bloquea en ninguna parte', app.indexOf("addEventListener('paste'") === -1 && buddy.indexOf("addEventListener('paste'") === -1);

  /* T68-15 velo: listeners blur/focus/visibilitychange/PrintScreen */
  T('T68-15 velo de privacidad instalado', app.indexOf("addEventListener('blur', veloOn)") !== -1 && app.indexOf("addEventListener('focus', veloOff)") !== -1 && app.indexOf("visibilitychange") !== -1 && app.indexOf("PrintScreen") !== -1 && app.indexOf("velo-privacidad") !== -1);

  /* T68-16 toggle del velo en Ajustes */
  T('T68-16 ajustes: checkbox del velo conectado a STORE', app.indexOf('#aj-velo') !== -1 && app.indexOf('ajustes.veloPrivacidad = !!e.target.checked') !== -1);

  /* T68-17 CSS: clases del velo y de proteccion */
  T('T68-17 styles.css: body.curso-protegido y #velo-privacidad definidos', css.indexOf('body.curso-protegido') !== -1 && css.indexOf('#velo-privacidad') !== -1 && css.indexOf('user-select: none') !== -1 && css.indexOf('background: #000') !== -1);

  /* T68-18 llamadas async actualizadas en buddy/escritos/app */
  T('T68-18 export/import async en buddy, escritos y app', buddy.indexOf('.exportDevolucion(paquete, frase || \'\').then') !== -1 && buddy.indexOf('return window.STORE.peekNRD(texto, frase).then') !== -1 && escritos.indexOf('.exportEscritos(sel, \'\').then') !== -1 && app.indexOf('STORE.exportNRD(frase).then') !== -1 && app.indexOf('STORE.importNRD(texto, frase).then') !== -1 && app.indexOf('STORE.contrasenaOk(inp.value).then') !== -1);

  /* T68-19 API store async */
  T('T68-19 store: setContrasena/contrasenaOk devuelven promesas', (await S.setContrasena(null)) === true && (await S.contrasenaOk('x')) === false);

  /* T68-20 sintaxis de los ficheros tocados */
  const { execSync } = require('child_process');
  let sintaxis = true;
  ['js/store.js', 'js/app.js', 'js/buddy.js', 'js/escritos.js'].forEach((f) => {
    try { execSync('node --check ' + f, { stdio: 'pipe' }); } catch (e) { sintaxis = false; }
  });
  T('T68-20 sintaxis correcta en los 4 ficheros editados', sintaxis);

  console.log('VERIFY-T68: ' + pass + '/' + (pass + fail) + ' OK');
  process.exit(fail ? 1 : 0);
})().catch(function (e) {
  console.log('FALLO excepcion: ' + (e && e.message));
  console.log('VERIFY-T68: ' + pass + '/' + (pass + fail + 1) + ' OK');
  process.exit(1);
});
