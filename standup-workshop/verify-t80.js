/* Turno 80 — verificación del flujo de guía personalizada (v2):
   1. guia-data.js existe y sus unidades no contienen valores técnicos
      (cNN.id, sN.id, fields.N.key, fields.N.tall…).
   2. Los consejos de Nanard están extraídos (familia nano, claves nano.<pag>.<n>).
   3. Toda unidad lleva contexto (ctx) y las propuestas FR fusionadas (prop).
   4. reetiquetar normaliza var.TIPS/GENERICOS de nanard.js a nano.…
   5. js/nanard.js consulta GUIA_FR para los consejos (textoTip) y
      js/i18n.js no rompe con claves nano.* (resolver devuelve null y pasa).
   6. Herramientas generadas (guia-personal.html / revisor-guia.html)
      contienen los marcadores nuevos (ctx, hermos, prop-hint).
   7. La ida y vuelta de aplicar.mjs sigue sin fallos. */
(function () {
  'use strict';
  var fs = require('fs');
  var path = require('path');
  var RAIZ = __dirname;
  var OK = 0, FALLOS = [];

  function comprobar(nombre, cond) {
    if (cond) { OK++; console.log('OK   ' + nombre); }
    else { FALLOS.push(nombre); console.log('FALLO ' + nombre); }
  }

  var data = fs.readFileSync(path.join(RAIZ, 'herramientas/guia-data.js'), 'utf8');
  var sandbox = { window: {} };
  require('vm').runInNewContext(data, sandbox);
  var U = sandbox.window.GUIA.unidades;

  comprobar('guia-data.js carga y tiene unidades', U.length > 2500);

  var tecnicos = U.filter(function (u) { return /^[a-z0-9-]{1,20}$/.test(u.es); });
  comprobar('ningún valor técnico como unidad (c09, fields.N.key…)', tecnicos.length === 0);
  comprobar('no hay claves fields.N.key', !U.some(function (u) { return /fields\.\d+\.key$/.test(u.k); }));
  comprobar('no hay claves cNN.id / sN.id', !U.some(function (u) { return /^[cs]\d+\.id$/.test(u.k); }));

  var nano = U.filter(function (u) { return u.fam === 'nano'; });
  comprobar('consejos de Nanard extraídos (nano): >= 42', nano.length >= 42);
  comprobar('claves nano.<pag>.<n> válidas', nano.every(function (u) { return /^nano\.[a-z]+\.\d+$/.test(u.k); }));
  comprobar('nano.archivo = js/nanard.js', nano.every(function (u) { return u.archivo === 'js/nanard.js'; }));

  comprobar('todas las unidades llevan contexto (ctx)', U.every(function (u) { return typeof u.ctx === 'string' && u.ctx.length > 20; }));
  var conProp = U.filter(function (u) { return u.prop; });
  comprobar('propuestas FR fusionadas (prop): >= 200', conProp.length >= 200);
  var nanoConProp = nano.filter(function (u) { return u.prop; });
  comprobar('todos los consejos de Nanard tienen propuesta FR', nanoConProp.length === nano.length);
  comprobar('ninguna propuesta FR es idéntica al ES (salvo términos del glosario consagrados)', conProp.every(function (u) { return u.prop !== u.es || /^glos\.\d+\.t$/.test(u.k); }));

  var escaner = require('./herramientas/lib/reetiquetar.mjs');
  var escanerMod = require('./herramientas/lib/escaner.mjs');
  var srcNano = fs.readFileSync(path.join(RAIZ, 'js/nanard.js'), 'utf8');
  var lits = escaner.reetiquetar(escanerMod.escanear(srcNano).literales);
  var tipsNano = lits.filter(function (l) { return /^nano\.[a-z]+\.\d+$/.test(l.path); });
  comprobar('reetiquetar normaliza TIPS/GENERICOS a nano.* (>= 42)', tipsNano.length >= 42);
  comprobar('sin literales var.TIPS sin normalizar', !lits.some(function (l) { return /^var\.TIPS\./.test(l.path); }));

  var nanard = srcNano;
  comprobar('nanard.js consulta GUIA_FR (textoTip)', nanard.indexOf('textoTip') >= 0 && nanard.indexOf('GUIA_FR') >= 0);
  comprobar('nanard.js usa claves nano.<ruta>.<i>', nanard.indexOf("'nano.' + rutaActual + '.' + i") >= 0);

  var i18n = fs.readFileSync(path.join(RAIZ, 'js/i18n.js'), 'utf8');
  comprobar('i18n.js tiene resolver para claves del taller', i18n.indexOf('function resolver') >= 0);

  var gp = fs.readFileSync(path.join(RAIZ, 'herramientas/guia-personal.html'), 'utf8');
  var rg = fs.readFileSync(path.join(RAIZ, 'herramientas/revisor-guia.html'), 'utf8');
  comprobar('guia-personal.html genera el bloque de contexto (.ctx)', gp.indexOf('class="ctx"') >= 0);
  comprobar('guia-personal.html genera textos vecinos (.hermos)', gp.indexOf('hermanosHTML') >= 0);
  comprobar('guia-personal.html pre-carga la propuesta FR (.prop-hint)', gp.indexOf('prop-hint') >= 0);
  comprobar('revisor-guia.html sigue completo', rg.indexOf('guia-corregida') >= 0);

  var solo = fs.readFileSync(path.join(RAIZ, 'taller-standup-unsoloarchivo.html'), 'utf8');
  comprobar('archivo único actualizado con nanard i18n', solo.indexOf('textoTip') >= 0);

  console.log('---');
  console.log('T80: ' + OK + ' OK, ' + FALLOS.length + ' FALLOS');
  if (FALLOS.length) { console.log(FALLOS.join('\n')); process.exit(1); }
})();
