/* Turno 99 (flux de révision ES/FR : reformulation → correction orthographique → application):
   - M1: trad-taller.src.html tiene un modo Révision ES con sesión, estados y export
   - M2: trad-taller.src.html importa la sesión corregida (retour du correcteur)
   - M3: trad-revisor.html: página autónoma con diff, spellcheck, filtro y export
   - M4: trad-revisar.mjs valida (lista, balizamiento, sintaxis) y respalda (.bak-revisar)
   - M5: construcción al día (trad-taller.html contiene el panel de revisión) */
var fs = require('fs');
var ok = 0, fail = 0;
function check(id, desc, cond) {
  if (cond) { ok++; console.log('OK    ' + id + ' ' + desc); }
  else { fail++; console.log('FAIL  ' + id + ' ' + desc); }
}
var src = fs.readFileSync('herramientas/trad-taller.src.html', 'utf8');
var rev = fs.readFileSync('herramientas/trad-revisor.html', 'utf8');
var aplicar = fs.readFileSync('herramientas/trad-revisar.mjs', 'utf8');
var built = fs.readFileSync('herramientas/trad-taller.html', 'utf8');
var readme = fs.readFileSync('herramientas/README.md', 'utf8');

/* A. M1: modo Révision ES */
check('T99-01', 'flujo guiado: el modo sigue la variante (ES \u2192 reformulación, FR \u2192 traducción), sin selector', src.indexOf('var MODO = VARIANTE') !== -1 && src.indexOf('id="trad-modo"') === -1 && src.indexOf('id="trad-etape"') !== -1);
check('T99-02', 'sesión de revisión ES con estados (reformulado / verificado)', src.indexOf('trad-taller-revision-v1') !== -1 && src.indexOf("'reformulado'") !== -1 && src.indexOf("'verificado'") !== -1);
check('T99-03', 'revisarLiteral: ES original + reformulación + nota + estado', src.indexOf('function revisarLiteral(it, c)') !== -1 && src.indexOf('ES original (littéral exact du source)') !== -1 && src.indexOf('Ta reformulation (tes mots, même sens)') !== -1);
check('T99-04', 'export sesion-revision.json + guardia de balizamiento', src.indexOf('sesion-revision.json') !== -1 && src.indexOf('balanza(esNuevo)') !== -1);
check('T99-05', 'flujo en 3 etapas en la pestaña Session', src.indexOf('Flux en 3 étapes') !== -1 && src.indexOf('Orthographe ES validée') !== -1 && src.indexOf('Reformulation FR') !== -1);

/* B. M2: import de la sesión corregida */
check('T99-06', 'import de la sesión corregida → estado verificado', src.indexOf('function importarCorregida(texto)') !== -1 && src.indexOf('révision(s) rechargée(s)') !== -1);

/* C. M3: trad-revisor */
check('T99-07', 'abre sesion-revision.json y valida el tipo', rev.indexOf('sesion-revision.json') !== -1 && rev.indexOf('revision-es') !== -1);
check('T99-08', 'diff palabra a palabra + spellcheck es', rev.indexOf('function diff(oldS, newS)') !== -1 && rev.indexOf('spellcheck="true" lang="es"') !== -1);
check('T99-09', 'export sesion-revision-corregida.json con verificada', rev.indexOf('sesion-revision-corregida.json') !== -1 && rev.indexOf('revision-es-corregida') !== -1 && rev.indexOf('verificada') !== -1);

/* D. M4: trad-revisar */
check('T99-10', 'validaciones: lista, balizamiento, sintaxis, .bak-revisar', aplicar.indexOf('ARCHIVOS.includes(archivo)') !== -1 && aplicar.indexOf('function balanza(') !== -1 && aplicar.indexOf('new Function(nuevo)') !== -1 && aplicar.indexOf('.bak-revisar') !== -1);
check('T99-11', 'aborta sin corrector salvo --sin-revisor', aplicar.indexOf('--sin-revisor') !== -1 && aplicar.indexOf('NO pasó por el corrector') !== -1);
check('T99-12', 're-clave de dicts conservando la FR + --generar regenera', aplicar.indexOf('dict.chunks[r.esFinal] = fr') !== -1 && aplicar.indexOf('--generar') !== -1 && aplicar.indexOf('generar-fr.mjs') !== -1 && aplicar.indexOf('construir.mjs') !== -1);

/* E. M5: construcción al día + doc */
check('T99-13', 'trad-taller.html generado contiene el flujo guiado', built.indexOf('id="trad-etape"') !== -1 && built.indexOf('revisarLiteral') !== -1);
check('T99-14', 'README documenta el flujo de revisión', readme.indexOf('trad-revisor.html') !== -1 && readme.indexOf('trad-revisar.mjs') !== -1);

console.log('\nTurno 99: ' + ok + ' OK, ' + fail + ' fallos');
process.exit(fail ? 1 : 0);
