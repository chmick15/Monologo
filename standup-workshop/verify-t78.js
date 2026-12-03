/* verify-t78.js — Turno 78: cambio de contraseña rediseñado (sección dedicada).
   1) "Tu perfil" guarda solo el nombre: cambiar el nombre ya no toca el candado.
   2) Nueva sección "Contraseña y candado": estado visible (cifrado / en claro),
      botón con etiqueta explícita según la acción real (Cambiar / Quitar / Activar),
      aviso en vivo de coincidencia, confirmación antes de quitar el candado.
   3) Se conservan los invariantes de seguridad (contrasenaOk, campos condicionales,
      toasts del Turno 69).
   Ejecutar: node verify-t78.js */
'use strict';

var fs = require('fs');
var path = require('path');

var DIR = __dirname;
var fallos = 0, okN = 0;

function check(nombre, cond) {
  if (cond) { okN++; console.log('OK    ' + nombre); }
  else { fallos++; console.log('FAIL  ' + nombre); }
}

var leer = function (f) { return fs.readFileSync(path.join(DIR, f), 'utf8'); };
var app = leer('js/app.js');

function handler(fnName) {
  var ini = app.indexOf(fnName);
  if (ini === -1) return '';
  var fin = app.indexOf('\n    });', ini);
  return app.slice(ini, fin);
}
var hPass = (function () {
  var ini = app.indexOf('var inpNueva');
  var reg = app.indexOf("viewEl.querySelector('[data-pass-save]').addEventListener");
  var fin = app.indexOf('\n    });', reg);
  return ini !== -1 && fin !== -1 ? app.slice(ini, fin) : '';
})();
var hPerfil = handler("viewEl.querySelector('[data-perfil-save]').addEventListener");

/* ---------- 1. Seccion dedicada ---------- */
check('T78-01 seccion "Contrase\u00f1a y candado" separada del perfil', app.indexOf('<h3>Contrase\u00f1a y candado</h3>') !== -1);
check('T78-02 estado visible: candado activo (cifrado AES) y sin candado (en claro)', app.indexOf('Candado activo: tus datos se guardan cifrados (AES-256-GCM)') !== -1 && app.indexOf('Sin candado: tus datos se guardan en claro') !== -1);
check('T78-03 "Guardar perfil" ya no contiene la logica del candado', hPerfil.indexOf('setContrasena') === -1 && hPerfil.indexOf('contrasenaOk') === -1);
check('T78-04 el perfil guarda el nombre y saluda, sin tocar el candado', hPerfil.indexOf('guardarPerfil(nom)') !== -1 && hPerfil.indexOf('msgCandado') === -1);

/* ---------- 2. Boton con accion explicita ---------- */
check('T78-05 boton con etiqueta segun la accion real (Cambiar / Quitar / Activar)', hPass.indexOf("'Cambiar contrase\u00f1a'") !== -1 && hPass.indexOf("'Quitar el candado'") !== -1 && hPass.indexOf("'Activar el candado'") !== -1);
check('T78-06 sin candado y sin nueva: boton desactivado', hPass.indexOf("btnPass.disabled = !hayCandado && !nueva;") !== -1);
check('T78-07 aviso en vivo de coincidencia (aria-live)', app.indexOf('id="pass-aviso" aria-live="polite"') !== -1 && hPass.indexOf('No coinciden') !== -1 && hPass.indexOf('Coinciden.') !== -1);

/* ---------- 3. Seguridad conservada ---------- */
check('T78-08 verificacion de la contrasena actual via contrasenaOk', hPass.indexOf('STORE.contrasenaOk(actual)') !== -1 && hPass.indexOf('La contrase\u00f1a actual no coincide') !== -1);
check('T78-09 confirmacion antes de quitar el candado (datos en claro)', hPass.indexOf("window.confirm('Vas a quitar el candado") !== -1);
check('T78-10 la vista se re-renderiza tras el cambio (estado y campos al dia)', hPass.indexOf('A.renderAjustes(viewEl, null)') !== -1);
check('T78-11 toasts del Turno 69 intactos', app.indexOf('Candado activado') !== -1 && app.indexOf('Contrase\u00f1a actualizada') !== -1 && app.indexOf('Candado quitado') !== -1);
check('T78-12 campo actual solo con candado activo (invariante T46-07)', app.indexOf("(STORE.data.perfil.passHash\n        ? '<label>Contrase\u00f1a actual") !== -1);
check('T78-13 sin candado no se pide la actual (invariante T46-09)', hPass.indexOf('var hayCandado = !!STORE.data.perfil.passHash;') !== -1);

console.log('');
console.log('VERIFY-T78: ' + okN + ' OK, ' + (fallos > 0 ? fallos + ' FAIL' : '0 FAIL'));
process.exit(fallos > 0 ? 1 : 0);
